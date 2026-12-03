import { FORMULA_SHEETS } from '../data/formulaSheets';
import { ExamAttempt, ExamTrack, MistakeEntry } from '../types';

export interface RevisionCard {
  id: string;
  subject: string;
  chapterName: string;
  chapterId?: string;
  reason: string;
  frontPrompt: string;
  formulaOrRule: string;
  trapAlert: string;
  memoryTrick: string;
  source: 'ai' | 'local';
}

const CACHE_KEY = 'rankpulse_ai_revision_cards_v1';

export function buildMistakeSignature(
  track: ExamTrack,
  mistakes: Record<string, MistakeEntry>
): string {
  const keys = Object.values(mistakes)
    .sort((a, b) => (b.lastAttemptedAt || 0) - (a.lastAttemptedAt || 0))
    .slice(0, 12)
    .map((m) => `${m.questionId}:${m.reason || 'none'}`)
    .join('|');
  return `${track}::${Object.keys(mistakes).length}::${keys}`;
}

function buildDeterministicCardsFromMistakes(
  track: ExamTrack,
  mistakes: Record<string, MistakeEntry>,
  attempts: ExamAttempt[]
): RevisionCard[] {
  const entries = Object.values(mistakes).sort(
    (a, b) => (b.lastAttemptedAt || 0) - (a.lastAttemptedAt || 0)
  );
  const trackSheets = FORMULA_SHEETS.filter((s) => s.tracks.includes(track));

  const cards: RevisionCard[] = entries.slice(0, 6).map((m, idx) => {
    const q = m.question;
    const matchedSheet =
      trackSheets.find(
        (s) =>
          s.chapterId === m.chapterId ||
          s.chapterName.toLowerCase().includes((m.chapterName || '').toLowerCase().slice(0, 8)) ||
          s.subject === m.subject
      ) ?? trackSheets[0];

    const correctAns =
      q?.options && typeof q.correctIndex === 'number'
        ? q.options[q.correctIndex]
        : q?.numericalAnswer ?? '';
    const firstStep = q?.solutionSteps?.[0] ?? matchedSheet?.formulas[0]?.expr ?? '';
    const trap =
      matchedSheet?.examTraps[0] ??
      'Units, sign conventions aur boundary conditions ko solve karne se pehle ek baar verify karo.';

    const reasonLabel = m.reason || 'Weak Concept';
    const trickByReason: Record<string, string> = {
      'Forgot Formula': `Is formula ko 3 baar likh kar yaad karo (${m.chapterName}) — direct +4 marks milega!`,
      'Silly Mistake': 'Final option tick karne se pehle unit conversion aur negative sign check karna mat bhulo.',
      'Weak Concept': 'Concept clear karne ke liye pehle base law likho, phir values substitute karo.',
      'Time Pressure': 'Pehle 15 seconds mein formula decide karo; calculation lengthy lage toh mark-for-review karke aage badho.',
    };

    return {
      id: `local-card-${idx + 1}-${m.questionId}`,
      subject: m.subject,
      chapterName: m.chapterName,
      chapterId: m.chapterId,
      reason: reasonLabel,
      frontPrompt: q?.prompt
        ? q.prompt.replace(/\s+/g, ' ').trim().slice(0, 140) +
          (q.prompt.length > 140 ? '...' : '')
        : `Revise key concept & formula from ${m.chapterName}`,
      formulaOrRule: firstStep
        ? `${firstStep}${correctAns ? ` (Ans: ${correctAns})` : ''}`
        : matchedSheet?.formulas[0]?.expr ?? `Core ${m.chapterName} principle`,
      trapAlert: trap,
      memoryTrick: trickByReason[reasonLabel] ?? trickByReason['Weak Concept'],
      source: 'local',
    };
  });

  // If user has 0 saved mistakes but has mock attempt mistakeSummaries, use those!
  if (cards.length === 0 && attempts.length > 0) {
    const latest = attempts[0];
    (latest.mistakeSummaries ?? []).slice(0, 4).forEach((ms, i) => {
      const sheet =
        trackSheets.find((s) => s.subject === ms.subject) ?? trackSheets[0];
      cards.push({
        id: `attempt-card-${i + 1}`,
        subject: ms.subject,
        chapterName: ms.chapterName,
        chapterId: ms.chapterId,
        reason: ms.status === 'wrong' ? 'Weak Concept' : 'Time Pressure',
        frontPrompt: ms.promptSnippet,
        formulaOrRule: sheet?.formulas[0]?.expr ?? `Review ${ms.chapterName}`,
        trapAlert: sheet?.examTraps[0] ?? 'Check NCERT concept & units carefully.',
        memoryTrick: `From ${latest.examTitle}: is chapter ke 5 PYQs turant revise karo.`,
        source: 'local',
      });
    });
  }

  return cards;
}

export async function getPersonalizedRevisionCards(params: {
  track: ExamTrack;
  studentName?: string;
  mistakes: Record<string, MistakeEntry>;
  attempts: ExamAttempt[];
  forceRefresh?: boolean;
}): Promise<{ cards: RevisionCard[]; source: 'ai' | 'local' }> {
  const { track, studentName, mistakes, attempts, forceRefresh = false } = params;
  const sig = buildMistakeSignature(track, mistakes);

  if (!forceRefresh && typeof window !== 'undefined') {
    try {
      const raw = localStorage.getItem(CACHE_KEY);
      if (raw) {
        const parsed = JSON.parse(raw);
        if (parsed?.sig === sig && Array.isArray(parsed?.cards) && parsed.cards.length > 0) {
          return { cards: parsed.cards, source: parsed.source || 'ai' };
        }
      }
    } catch {
      // Ignore cache read error
    }
  }

  const entries = Object.values(mistakes)
    .sort((a, b) => (b.lastAttemptedAt || 0) - (a.lastAttemptedAt || 0))
    .slice(0, 12);

  if (entries.length === 0) {
    const localOnly = buildDeterministicCardsFromMistakes(track, mistakes, attempts);
    return { cards: localOnly, source: 'local' };
  }

  try {
    const payload = {
      track,
      studentName: studentName || 'Student',
      mistakes: entries.map((m) => {
        const q = m.question;
        const correctAns =
          q?.options && typeof q.correctIndex === 'number'
            ? q.options[q.correctIndex]
            : q?.numericalAnswer ?? '';
        return {
          questionId: m.questionId,
          subject: m.subject,
          chapterId: m.chapterId,
          chapterName: m.chapterName,
          reason: m.reason,
          promptSnippet: q?.prompt ? q.prompt.replace(/\s+/g, ' ').trim().slice(0, 180) : '',
          correctAnswer: correctAns,
        };
      }),
    };

    const res = await fetch('/api/revision-cards', {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify(payload),
      signal: AbortSignal.timeout(16000),
    });

    if (res.ok) {
      const data = await res.json();
      if (Array.isArray(data?.cards) && data.cards.length > 0) {
        const aiCards: RevisionCard[] = data.cards.map((c: any) => ({
          ...c,
          source: 'ai' as const,
        }));
        try {
          localStorage.setItem(
            CACHE_KEY,
            JSON.stringify({ sig, cards: aiCards, source: 'ai', updatedAt: Date.now() })
          );
        } catch {
          // Ignore quota errors
        }
        return { cards: aiCards, source: 'ai' };
      }
    }
  } catch {
    // Fallback cleanly below
  }

  const fallback = buildDeterministicCardsFromMistakes(track, mistakes, attempts);
  try {
    if (fallback.length > 0) {
      localStorage.setItem(
        CACHE_KEY,
        JSON.stringify({ sig, cards: fallback, source: 'local', updatedAt: Date.now() })
      );
    }
  } catch {
    // Ignore
  }
  return { cards: fallback, source: 'local' };
}
