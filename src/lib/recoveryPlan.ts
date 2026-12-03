import { generateThreeDayPlan } from '../data/rankPredictor';
import { ExamAttempt, ExamTrack, MistakeEntry, StudyDayPlan, StudyTask } from '../types';
import { getApiEndpoint } from './apiBase';

export interface AiRecoveryPlanResult {
  teacherSummary: string;
  weakTopics: string[];
  days: StudyDayPlan[];
  isLiveAi: boolean;
  cached?: boolean;
}

function getPlanCacheKey(track: ExamTrack, attempt: ExamAttempt): string {
  return `rp_ai_plan_v1_${track}_${attempt.examId}_${attempt.score}_${attempt.wrongCount}`;
}

function normalizeAiDays(
  rawDays: any[],
  attempt: ExamAttempt,
  fallbackDays: StudyDayPlan[]
): StudyDayPlan[] {
  const idPrefix = `${attempt.examId}::`;
  const validActions = new Set(['practice_weak', 'concept_sheet', 'mistake_drill', 'booster_quiz']);

  return ([1, 2, 3, 4] as const).map((dayNum) => {
    const raw = rawDays.find((d) => Number(d?.day) === dayNum);
    const fb = fallbackDays.find((d) => d.day === dayNum) ?? fallbackDays[0];
    if (!raw) return fb;

    const tasks: StudyTask[] =
      dayNum === 4
        ? []
        : Array.isArray(raw.tasks) && raw.tasks.length > 0
          ? raw.tasks.map((t: any, idx: number) => {
              const fbTask = fb?.tasks?.[idx];
              const actionType = validActions.has(t?.actionType)
                ? t.actionType
                : fbTask?.actionType ?? 'practice_weak';
              return {
                id: `${idPrefix}d${dayNum}-t${idx + 1}`,
                title: String(t?.title ?? fbTask?.title ?? 'Targeted Practice').trim(),
                subtitle: String(t?.subtitle ?? fbTask?.subtitle ?? '').trim(),
                tag: String(t?.tag ?? fbTask?.tag ?? `Step ${idx + 1}`).trim(),
                durationMin: Number(t?.durationMin) > 0 ? Number(t.durationMin) : fbTask?.durationMin ?? 25,
                actionType,
                chapterId: t?.chapterId ? String(t.chapterId) : fbTask?.chapterId,
                chapterName: t?.chapterName ? String(t.chapterName) : fbTask?.chapterName,
              };
            })
          : fb?.tasks ?? [];

    const topicsToRevise = Array.isArray(raw.topicsToRevise)
      ? raw.topicsToRevise.map((x: any) => String(x).trim()).filter(Boolean).slice(0, 4)
      : [];

    return {
      day: dayNum,
      label: String(raw.label ?? fb?.label ?? `Day ${dayNum}`).trim(),
      headline: String(raw.headline ?? fb?.headline ?? '').trim(),
      focusSummary: String(raw.focusSummary ?? fb?.focusSummary ?? '').trim(),
      topicsToRevise,
      tasks,
    };
  });
}

export function buildRealFallbackPlan(
  track: ExamTrack,
  attempt: ExamAttempt,
  mistakes: Record<string, MistakeEntry>,
  nextExamTitle?: string
): AiRecoveryPlanResult {
  const days = generateThreeDayPlan(track, attempt, mistakes, nextExamTitle);
  const sortedSubs = [...attempt.subjectBreakdown].sort(
    (a, b) => a.score / Math.max(1, a.maxScore) - b.score / Math.max(1, b.maxScore)
  );
  const weakestSub = sortedSubs[0];
  const weakChaps = attempt.weakChapterNames.filter(Boolean);

  // Extract unique chapter/topic focus from real mistakes in this exam
  const topicsFromMistakes = Array.from(
    new Set(
      (attempt.mistakeSummaries ?? [])
        .filter((m) => m.status === 'wrong')
        .map((m) => `${m.subject}: ${m.chapterName}`)
    )
  ).slice(0, 4);

  const weakTopics =
    topicsFromMistakes.length > 0
      ? topicsFromMistakes
      : weakChaps.length > 0
        ? weakChaps
        : [`${weakestSub?.subject ?? track} Core Concepts`];

  const teacherSummary = weakestSub
    ? `${attempt.examTitle} mein aapka sabse weak area ${weakestSub.subject} (${weakestSub.score}/${weakestSub.maxScore}, ${weakestSub.wrong} wrong) raha aur total -${attempt.negativeMarksLost} marks negatives mein gaye. Day 1 par pehle ${weakChaps[0] ?? weakestSub.subject} ke concepts aur saved mistakes fix karo.`
    : `${attempt.examTitle} ke performance ke hisaab se pehle apne weak chapters aur saved mistakes ko Day 1 par target karo.`;

  // Attach day-level topicsToRevise from real weak chapters
  const enrichedDays = days.map((d, idx) => ({
    ...d,
    topicsToRevise:
      d.day <= 3 && weakChaps[idx]
        ? [weakChaps[idx]]
        : d.day === 1 && weakTopics.length > 0
          ? weakTopics.slice(0, 2)
          : [],
  }));

  return {
    teacherSummary,
    weakTopics,
    days: enrichedDays,
    isLiveAi: false,
  };
}

export function getCachedAiRecoveryPlan(
  track: ExamTrack,
  attempt: ExamAttempt | undefined
): AiRecoveryPlanResult | null {
  if (!attempt) return null;
  try {
    const raw = localStorage.getItem(getPlanCacheKey(track, attempt));
    if (!raw) return null;
    const parsed = JSON.parse(raw) as AiRecoveryPlanResult;
    if (!parsed || !Array.isArray(parsed.days) || parsed.days.length === 0) return null;
    return { ...parsed, cached: true };
  } catch {
    return null;
  }
}

export async function fetchAiRecoveryPlan(params: {
  track: ExamTrack;
  attempt: ExamAttempt;
  mistakes: Record<string, MistakeEntry>;
  nextExamTitle?: string;
  forceRefresh?: boolean;
}): Promise<AiRecoveryPlanResult> {
  const { track, attempt, mistakes, nextExamTitle, forceRefresh = false } = params;

  if (!forceRefresh) {
    const cached = getCachedAiRecoveryPlan(track, attempt);
    if (cached) return cached;
  }

  const fallback = buildRealFallbackPlan(track, attempt, mistakes, nextExamTitle);
  const trackMistakes = Object.values(mistakes).filter(
    (m) => m.question?.track === track || m.chapterId.startsWith(track === 'NEET' ? 'neet-' : 'jee-')
  );

  // Also synthesize mistakeSummaries from mistakes bank if attempt predates mistakeSummaries
  const summaries =
    attempt.mistakeSummaries && attempt.mistakeSummaries.length > 0
      ? attempt.mistakeSummaries
      : trackMistakes.slice(0, 12).map((m) => ({
          subject: m.subject,
          chapterId: m.chapterId,
          chapterName: m.chapterName,
          promptSnippet: (m.question?.prompt ?? m.chapterName).replace(/\s+/g, ' ').trim().slice(0, 140),
          status: 'wrong' as const,
        }));

  const endpoint = getApiEndpoint('/api/recovery-plan');
  const controller = new AbortController();
  const timerId = window.setTimeout(() => controller.abort(), 18000);

  try {
    const res = await fetch(endpoint, {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify({
        track,
        examId: attempt.examId,
        examTitle: attempt.examTitle,
        score: attempt.score,
        maxScore: attempt.maxScore,
        accuracyPercent: attempt.accuracyPercent,
        negativeMarksLost: attempt.negativeMarksLost,
        subjectBreakdown: attempt.subjectBreakdown,
        weakChapterIds: attempt.weakChapterIds,
        weakChapterNames: attempt.weakChapterNames,
        mistakeSummaries: summaries,
        savedMistakesCount: trackMistakes.length,
        nextExamTitle,
      }),
      signal: controller.signal,
    });

    const data = (await res.json().catch(() => ({}))) as {
      plan?: {
        teacherSummary?: string;
        weakTopics?: string[];
        days?: any[];
      };
      error?: string;
    };

    if (!res.ok || !data.plan || !Array.isArray(data.plan.days)) {
      throw new Error(data.error || 'AI Recovery Plan unavailable');
    }

    const result: AiRecoveryPlanResult = {
      teacherSummary: String(data.plan.teacherSummary ?? fallback.teacherSummary).trim(),
      weakTopics:
        Array.isArray(data.plan.weakTopics) && data.plan.weakTopics.length > 0
          ? data.plan.weakTopics.map((x) => String(x).trim()).filter(Boolean).slice(0, 6)
          : fallback.weakTopics,
      days: normalizeAiDays(data.plan.days, attempt, fallback.days),
      isLiveAi: true,
      cached: false,
    };

    try {
      localStorage.setItem(getPlanCacheKey(track, attempt), JSON.stringify(result));
    } catch {
      // Ignore storage quota errors
    }

    return result;
  } catch {
    return fallback;
  } finally {
    window.clearTimeout(timerId);
  }
}
