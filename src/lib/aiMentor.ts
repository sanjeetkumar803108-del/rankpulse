import { PlanTier, Question } from '../types';
import { getApiEndpoint } from './apiBase';

export interface DoubtChatTurn {
  role: 'user' | 'model';
  text: string;
}

function getTodayKey(): string {
  const now = new Date();
  const y = now.getFullYear();
  const m = String(now.getMonth() + 1).padStart(2, '0');
  const d = String(now.getDate()).padStart(2, '0');
  return `rp_ai_doubts_${y}-${m}-${d}`;
}

export function getDailyDoubtLimit(planTier: PlanTier): number {
  return planTier === 'PRO_499' || planTier === 'ULTRA_999' ? 40 : 3;
}

export function getRemainingDoubts(planTier: PlanTier): {
  used: number;
  limit: number;
  remaining: number;
} {
  const limit = getDailyDoubtLimit(planTier);
  let used = 0;
  try {
    const raw = localStorage.getItem(getTodayKey());
    used = raw ? Math.max(0, parseInt(raw, 10) || 0) : 0;
  } catch {
    used = 0;
  }
  return {
    used,
    limit,
    remaining: Math.max(0, limit - used),
  };
}

function incrementTodayDoubtCount(): void {
  try {
    const key = getTodayKey();
    const cur = Math.max(0, parseInt(localStorage.getItem(key) || '0', 10) || 0);
    localStorage.setItem(key, String(cur + 1));
  } catch {
    // Ignore storage quota errors
  }
}

function getCorrectAnswerLabel(q: Question): string {
  if (q.numericalAnswer !== undefined && q.numericalAnswer !== '') {
    return q.numericalAnswer;
  }
  if (q.format === 'MCQ Multiple' && Array.isArray(q.correctIndices)) {
    return q.correctIndices
      .map((i) => `(${String.fromCharCode(65 + i)}) ${q.options?.[i] ?? ''}`)
      .join(', ');
  }
  if (typeof q.correctIndex === 'number' && q.correctIndex >= 0) {
    return `(${String.fromCharCode(65 + q.correctIndex)}) ${q.options?.[q.correctIndex] ?? ''}`;
  }
  return 'Refer to solution steps';
}

export async function askAiDoubt(params: {
  question: Question;
  userDoubt: string;
  history: DoubtChatTurn[];
}): Promise<{ answer: string; model: string }> {
  const endpoint = getApiEndpoint('/api/ask-doubt');

  const res = await fetch(endpoint, {
    method: 'POST',
    headers: { 'Content-Type': 'application/json' },
    body: JSON.stringify({
      prompt: params.question.prompt,
      options: params.question.options ?? [],
      correctAnswer: getCorrectAnswerLabel(params.question),
      solutionSteps: params.question.solutionSteps ?? [],
      subject: params.question.subject,
      track: params.question.track,
      userDoubt: params.userDoubt.trim(),
      history: params.history,
    }),
  });

  const data = (await res.json().catch(() => ({}))) as {
    answer?: string;
    model?: string;
    error?: string;
  };

  if (!res.ok || !data.answer) {
    if (res.status === 401) {
      throw new Error(
        'Server auth blocked (401): Vercel Settings > Deployment Protection mein Vercel Authentication off karein.'
      );
    }
    throw new Error(data.error || 'Unable to get AI response right now.');
  }

  incrementTodayDoubtCount();
  return {
    answer: data.answer,
    model: data.model || 'gemini-3.5-flash-lite',
  };
}
