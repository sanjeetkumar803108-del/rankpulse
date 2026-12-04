import { useCallback, useEffect, useRef, useState } from 'react';
import { onAuthStateChanged, signOut } from 'firebase/auth';
import { auth } from '../lib/firebase';
import {
  deleteCloudState,
  getCloudUserKey,
  loadCloudState,
  mergeCloudAndLocalState,
  saveCloudState,
} from '../lib/cloudSync';
import { submitLeaderboardEntry } from '../lib/leaderboard';
import { AntiCheatReport, evaluateAntiCheatFlags } from '../utils/antiCheat';
import {
  AppSettings,
  AppState,
  BookmarkTag,
  DailyGoalsConfig,
  DailyProgressStat,
  ExamAttempt,
  ExamTrack,
  LiveExamMeta,
  MistakeEntry,
  MistakeReason,
  MixedSet,
  OwnerContentState,
  PlanTier,
  Question,
  SubjectScore,
} from '../types';
import { checkNumericalAnswer } from '../utils/numericalAnswer';

const STORAGE_KEY = 'rankpulse_state_v2';
const OWNER_STORAGE_KEY = 'rankpulse_owner_v2';

const EPHEMERAL_CACHE_PREFIXES = [
  'rankpulse_recovery_notes_',
  'rankpulse_recovery_plan_',
  'rankpulse_quick_picks_v1',
  'rankpulse_revision_cards_',
];

function pruneEphemeralCaches(): void {
  try {
    const keysToRemove: string[] = [];
    for (let i = 0; i < localStorage.length; i++) {
      const k = localStorage.key(i);
      if (k && EPHEMERAL_CACHE_PREFIXES.some((prefix) => k.startsWith(prefix))) {
        keysToRemove.push(k);
      }
    }
    for (const k of keysToRemove) {
      localStorage.removeItem(k);
    }
  } catch {
    // Ignore storage enumeration errors
  }
}

function compactQuestion(q: Question): Question {
  const steps = Array.isArray(q.solutionSteps) ? q.solutionSteps.slice(0, 2).map((s) => s.slice(0, 200)) : [];
  return {
    ...q,
    solutionSteps: steps,
    hinglishMentorNote: q.hinglishMentorNote ? q.hinglishMentorNote.slice(0, 200) : '',
    shortcutTrick: q.shortcutTrick ? q.shortcutTrick.slice(0, 200) : '',
  };
}

function compactStateForQuota(state: AppState): AppState {
  const compactedAttempts = state.attempts.map((a, idx) =>
    idx >= 25 && a.mistakeSummaries ? { ...a, mistakeSummaries: undefined } : a
  );
  const compactedMistakes: Record<string, MistakeEntry> = {};
  for (const [id, entry] of Object.entries(state.mistakes)) {
    compactedMistakes[id] = entry.question
      ? { ...entry, question: compactQuestion(entry.question) }
      : entry;
  }
  const compactedBookmarkQuestions: Record<string, Question> = {};
  for (const [id, q] of Object.entries(state.bookmarkQuestions ?? {})) {
    compactedBookmarkQuestions[id] = compactQuestion(q);
  }
  return {
    ...state,
    attempts: compactedAttempts,
    mistakes: compactedMistakes,
    bookmarkQuestions: compactedBookmarkQuestions,
  };
}

function safePersistAppState(state: AppState): void {
  try {
    localStorage.setItem(STORAGE_KEY, JSON.stringify(state));
    localStorage.setItem(OWNER_STORAGE_KEY, JSON.stringify(state.ownerContent));
    return;
  } catch {
    // QuotaExceededError or transient storage error — prune ephemeral AI caches first
  }

  pruneEphemeralCaches();
  try {
    localStorage.setItem(STORAGE_KEY, JSON.stringify(state));
    localStorage.setItem(OWNER_STORAGE_KEY, JSON.stringify(state.ownerContent));
    return;
  } catch {
    // Still near quota — compact verbose explanations and old mistake summaries
  }

  try {
    const compacted = compactStateForQuota(state);
    localStorage.setItem(STORAGE_KEY, JSON.stringify(compacted));
    localStorage.setItem(OWNER_STORAGE_KEY, JSON.stringify(state.ownerContent));
  } catch {
    // Final fallback: localStorage completely full; cloudSync continues preserving user data
  }
}

function getLocalDateKey(date = new Date()): string {
  const y = date.getFullYear();
  const m = String(date.getMonth() + 1).padStart(2, '0');
  const d = String(date.getDate()).padStart(2, '0');
  return `${y}-${m}-${d}`;
}

function accumulateDailyProgress(
  prevDaily: Record<string, DailyProgressStat> | undefined,
  correctDelta: number,
  wrongDelta: number,
  timeSpentSec: number,
  testsDelta = 0
): Record<string, DailyProgressStat> {
  const todayKey = getLocalDateKey();
  const base = prevDaily ?? {};
  const cur = base[todayKey] ?? {
    date: todayKey,
    correct: 0,
    wrong: 0,
    timeSpentSec: 0,
    testsTaken: 0,
  };
  const safeSec = Math.max(0, Math.round(timeSpentSec));
  return {
    ...base,
    [todayKey]: {
      date: todayKey,
      correct: cur.correct + correctDelta,
      wrong: cur.wrong + wrongDelta,
      timeSpentSec: cur.timeSpentSec + safeSec,
      testsTaken: (cur.testsTaken ?? 0) + testsDelta,
    },
  };
}

const DEFAULT_OWNER_CONTENT: OwnerContentState = {
  customQuestions: [],
  customLiveExams: [],
  customMixedSets: [],
};

export const DEFAULT_SETTINGS: AppSettings = {
  questionOrder: 'newest',
  timeFormat: 'hms',
  vibrationOnWrong: true,
  showPredictedPercentile: true,
  dailyReminderNotif: false,
};

const DEFAULT_STATE: AppState = {
  isAuthenticated: false,
  onboarded: false,
  studentName: 'Student',
  track: 'NEET',
  targetYear: '2027',
  targetScore: 655,
  theme: 'dark',
  planTier: 'FREE',
  streakDays: 0,
  bookmarks: [],
  bookmarkQuestions: {},
  bookmarkMeta: {},
  mistakes: {},
  solvedQuestionIds: [],
  attempts: [],
  completedTaskIds: [],
  ownerContent: DEFAULT_OWNER_CONTENT,
  dailyProgress: {},
  dailyGoals: { pyqTarget: 0, testTarget: 0 },
  settings: DEFAULT_SETTINGS,
};

function loadInitialState(): AppState {
  try {
    // Clear legacy v1 state if it contained fake 7 streak or fake attempts
    const legacyRaw = localStorage.getItem('rankpulse_state_v1');
    if (legacyRaw) {
      localStorage.removeItem('rankpulse_state_v1');
    }

    const raw = localStorage.getItem(STORAGE_KEY);
    let ownerRaw = localStorage.getItem(OWNER_STORAGE_KEY);
    let ownerContent: OwnerContentState = DEFAULT_OWNER_CONTENT;

    if (ownerRaw) {
      try {
        ownerContent = JSON.parse(ownerRaw);
      } catch {
        ownerContent = DEFAULT_OWNER_CONTENT;
      }
    }

    if (!raw) {
      return {
        ...DEFAULT_STATE,
        ownerContent,
      };
    }

    const parsed = JSON.parse(raw) as Partial<AppState>;

    // Filter out any legacy fake attempts with hardcoded scores 498/524/542
    const sanitizedAttempts = (parsed.attempts ?? []).filter(
      (a) => !['neet-mock-1', 'neet-mock-2', 'neet-mock-3'].includes(a.examId) || a.dateLabel.includes('Just Now')
    );

    // Default theme is 'dark' (blue-black mix) unless student explicitly chose light mode
    const explicitThemeSet = localStorage.getItem('rankpulse_theme_explicit');
    const finalTheme = explicitThemeSet ? (parsed.theme ?? 'dark') : 'dark';

    const normalizedTrack =
      (parsed.track as string) === 'JEE_ADV'
        ? 'JEE'
        : parsed.track === 'NEET' || parsed.track === 'JEE'
          ? parsed.track
          : DEFAULT_STATE.track;

    return {
      ...DEFAULT_STATE,
      ...parsed,
      isAuthenticated: parsed.isAuthenticated ?? true,
      track: normalizedTrack,
      theme: finalTheme,
      streakDays:
        typeof parsed.streakDays === 'number' && parsed.streakDays >= 0 ? parsed.streakDays : 0,
      mistakes: parsed.mistakes ?? {},
      attempts: sanitizedAttempts,
      bookmarks: (parsed.bookmarks ?? []).filter((b) => !['nq5', 'nq9'].includes(b)),
      bookmarkQuestions: parsed.bookmarkQuestions ?? {},
      bookmarkMeta: parsed.bookmarkMeta ?? {},
      solvedQuestionIds: (parsed.solvedQuestionIds ?? []).filter(
        (id) => !['nq2', 'nq3', 'nq7', 'nq10', 'nq11', 'jq1', 'jq3', 'jq5', 'jq12'].includes(id)
      ),
      completedTaskIds: parsed.completedTaskIds ?? [],
      ownerContent: parsed.ownerContent ?? ownerContent,
      dailyGoals: parsed.dailyGoals ?? DEFAULT_STATE.dailyGoals,
      settings: {
        ...DEFAULT_SETTINGS,
        ...(parsed.settings ?? {}),
      },
    };
  } catch {
    return DEFAULT_STATE;
  }
}

export function useAppStore() {
  const [state, setState] = useState<AppState>(loadInitialState);
  const vibrationRef = useRef(state.settings?.vibrationOnWrong ?? DEFAULT_SETTINGS.vibrationOnWrong);
  vibrationRef.current = state.settings?.vibrationOnWrong ?? DEFAULT_SETTINGS.vibrationOnWrong;
  const studentNameRef = useRef(state.studentName);
  studentNameRef.current = state.studentName;
  const userEmailRef = useRef(state.userEmail);
  userEmailRef.current = state.userEmail;
  const skipNextPersistRef = useRef(false);
  const cloudHydratedForRef = useRef<string | null>(null);
  const cloudSaveTimerRef = useRef<number | null>(null);

  useEffect(() => {
    const unsub = onAuthStateChanged(auth, (fbUser) => {
      if (!fbUser?.email) return;
      const key = getCloudUserKey(fbUser.email);
      if (!key || cloudHydratedForRef.current === key) return;
      cloudHydratedForRef.current = key;
      loadCloudState(key, fbUser.email).then((remote) => {
        if (!remote) return;
        setState((prev) => mergeCloudAndLocalState(prev, remote));
      });
    });
    return () => unsub();
  }, []);

  useEffect(() => {
    if (!state.isAuthenticated || !state.userEmail) return;
    const key = getCloudUserKey(state.userEmail);
    if (!key) return;
    if (cloudHydratedForRef.current !== key) {
      cloudHydratedForRef.current = key;
      loadCloudState(key, state.userEmail).then((remote) => {
        if (remote) {
          setState((prev) => mergeCloudAndLocalState(prev, remote));
        } else {
          saveCloudState(key, state);
        }
      });
      return;
    }
    if (cloudSaveTimerRef.current) {
      window.clearTimeout(cloudSaveTimerRef.current);
    }
    cloudSaveTimerRef.current = window.setTimeout(() => {
      saveCloudState(key, state);
    }, 1200);
    return () => {
      if (cloudSaveTimerRef.current) {
        window.clearTimeout(cloudSaveTimerRef.current);
      }
    };
  }, [state]);

  useEffect(() => {
    if (skipNextPersistRef.current) {
      skipNextPersistRef.current = false;
      return;
    }
    safePersistAppState(state);
  }, [state]);

  useEffect(() => {
    const root = document.documentElement;
    root.classList.toggle('dark', state.theme === 'dark');
    root.dataset.track = state.track;
  }, [state.theme, state.track]);

  const loginUser = useCallback(
    (payload: { email: string; name?: string; provider: 'email' | 'google' }) => {
      setState((prev) => {
        const derivedName =
          payload.name?.trim() ||
          (prev.studentName && prev.studentName !== 'Student'
            ? prev.studentName
            : payload.email.split('@')[0] || 'Student');
        return {
          ...prev,
          isAuthenticated: true,
          userEmail: payload.email.trim(),
          authProvider: payload.provider,
          studentName: derivedName,
        };
      });
    },
    []
  );

  const completeOnboarding = useCallback(
    (track: ExamTrack, studentName: string, targetYear: '2027' | '2028', targetScore: number) => {
      setState((prev) => ({
        ...prev,
        onboarded: true,
        track,
        studentName: studentName.trim() || 'Student',
        targetYear,
        targetScore,
      }));
    },
    []
  );

  const setTrack = useCallback((track: ExamTrack) => {
    setState((prev) => ({
      ...prev,
      track,
      targetScore:
        track === 'NEET'
          ? prev.targetScore <= 300
            ? 655
            : prev.targetScore
          : prev.targetScore > 300
            ? 210
            : prev.targetScore,
    }));
  }, []);

  const setTheme = useCallback((theme: 'light' | 'dark') => {
    try {
      localStorage.setItem('rankpulse_theme_explicit', 'true');
    } catch {
      // Ignore
    }
    setState((prev) => ({
      ...prev,
      theme,
    }));
  }, []);

  const toggleTheme = useCallback(() => {
    try {
      localStorage.setItem('rankpulse_theme_explicit', 'true');
    } catch {
      // Ignore
    }
    setState((prev) => ({
      ...prev,
      theme: prev.theme === 'light' ? 'dark' : 'light',
    }));
  }, []);

  const setPlanTier = useCallback((tier: PlanTier) => {
    setState((prev) => ({
      ...prev,
      planTier: tier,
    }));
  }, []);

  const toggleBookmark = useCallback((questionId: string, question?: Question) => {
    setState((prev) => {
      const exists = prev.bookmarks.includes(questionId);
      const nextBookmarks = exists
        ? prev.bookmarks.filter((id) => id !== questionId)
        : [questionId, ...prev.bookmarks];

      const nextBookmarkQuestions = { ...(prev.bookmarkQuestions ?? {}) };
      const nextBookmarkMeta = { ...(prev.bookmarkMeta ?? {}) };
      if (exists) {
        delete nextBookmarkQuestions[questionId];
        delete nextBookmarkMeta[questionId];
      } else if (question) {
        nextBookmarkQuestions[questionId] = question;
      }

      return {
        ...prev,
        bookmarks: nextBookmarks,
        bookmarkQuestions: nextBookmarkQuestions,
        bookmarkMeta: nextBookmarkMeta,
      };
    });
  }, []);

  const clearAllBookmarks = useCallback(() => {
    setState((prev) => ({
      ...prev,
      bookmarks: [],
      bookmarkQuestions: {},
      bookmarkMeta: {},
    }));
  }, []);

  const setBookmarkTag = useCallback((questionId: string, tag?: BookmarkTag) => {
    setState((prev) => {
      const current = prev.bookmarkMeta?.[questionId] ?? {};
      const nextMeta = { ...(prev.bookmarkMeta ?? {}) };
      nextMeta[questionId] = { ...current, tag };
      return {
        ...prev,
        bookmarkMeta: nextMeta,
      };
    });
  }, []);

  const toggleBookmarkMastered = useCallback((questionId: string) => {
    setState((prev) => {
      const current = prev.bookmarkMeta?.[questionId] ?? {};
      const nextMeta = { ...(prev.bookmarkMeta ?? {}) };
      nextMeta[questionId] = { ...current, mastered: !current.mastered };
      return {
        ...prev,
        bookmarkMeta: nextMeta,
      };
    });
  }, []);

  const recordAnswer = useCallback((question: Question, isCorrect: boolean, timeSpentSec = 0) => {
    if (
      !isCorrect &&
      vibrationRef.current &&
      typeof navigator !== 'undefined' &&
      typeof navigator.vibrate === 'function'
    ) {
      navigator.vibrate([70, 40, 70]);
    }
    setState((prev) => {
      const nextSolved = prev.solvedQuestionIds.includes(question.id)
        ? prev.solvedQuestionIds
        : [...prev.solvedQuestionIds, question.id];

      const nextMistakes = { ...prev.mistakes };
      if (!isCorrect) {
        nextMistakes[question.id] = {
          questionId: question.id,
          chapterId: question.chapterId,
          chapterName: question.chapterName,
          subject: question.subject,
          reason: prev.mistakes[question.id]?.reason,
          lastAttemptedAt: Date.now(),
          question,
        };
      }

      // Real streak increments when user solves questions
      const nextStreak = prev.streakDays === 0 ? 1 : prev.streakDays;
      const safeSec = Math.max(0, Math.min(600, Math.round(timeSpentSec)));

      return {
        ...prev,
        solvedQuestionIds: nextSolved,
        mistakes: nextMistakes,
        streakDays: nextStreak,
        dailyProgress: accumulateDailyProgress(
          prev.dailyProgress,
          isCorrect ? 1 : 0,
          isCorrect ? 0 : 1,
          safeSec
        ),
      };
    });
  }, []);

  const tagMistakeReason = useCallback((question: Question, reason: MistakeReason) => {
    setState((prev) => ({
      ...prev,
      mistakes: {
        ...prev.mistakes,
        [question.id]: {
          questionId: question.id,
          chapterId: question.chapterId,
          chapterName: question.chapterName,
          subject: question.subject,
          reason,
          lastAttemptedAt: Date.now(),
          question: prev.mistakes[question.id]?.question ?? question,
        },
      },
    }));
  }, []);

  const removeMistake = useCallback((questionId: string) => {
    setState((prev) => {
      if (!prev.mistakes[questionId]) return prev;
      const nextMistakes = { ...prev.mistakes };
      delete nextMistakes[questionId];
      return {
        ...prev,
        mistakes: nextMistakes,
      };
    });
  }, []);

  const clearAllMistakes = useCallback((track?: ExamTrack) => {
    setState((prev) => {
      if (!track) {
        return {
          ...prev,
          mistakes: {},
        };
      }
      const remaining: AppState['mistakes'] = {};
      Object.entries(prev.mistakes).forEach(([qId, entry]) => {
        const belongsToTrack = entry.question?.track
          ? entry.question.track === track
          : track === 'NEET'
            ? entry.subject !== 'Mathematics' && !entry.chapterId?.startsWith('jee-')
            : entry.subject !== 'Biology' && !entry.chapterId?.startsWith('neet-');
        if (!belongsToTrack) {
          remaining[qId] = entry;
        }
      });
      return {
        ...prev,
        mistakes: remaining,
      };
    });
  }, []);

  const submitLiveExam = useCallback(
    (
      examId: string,
      examTitle: string,
      track: ExamTrack,
      questions: Question[],
      responses: Record<string, string | number>,
      timeSpentMin: number,
      antiCheat?: AntiCheatReport
    ): ExamAttempt => {
      const isNeet = track === 'NEET';
      const maxScore = isNeet ? 720 : 300;
      const fullQCount = isNeet ? 180 : 75;
      const scaleFactor = fullQCount / Math.max(1, questions.length);

      let correct = 0;
      let wrong = 0;
      let unattempted = 0;
      const weakChapterMap = new Map<string, { name: string; misses: number }>();

      const subjectOrder = isNeet
        ? (['Biology', 'Chemistry', 'Physics'] as const)
        : (['Physics', 'Chemistry', 'Mathematics'] as const);

      const subjStats: Record<string, { c: number; w: number; u: number; maxQ: number }> = {};
      for (const s of subjectOrder) {
        subjStats[s] = { c: 0, w: 0, u: 0, maxQ: isNeet ? (s === 'Biology' ? 90 : 45) : 25 };
      }

      const newMistakes: Record<string, AppState['mistakes'][string]> = {};
      const newSolved: string[] = [];
      const mistakeSummaries: NonNullable<ExamAttempt['mistakeSummaries']> = [];

      questions.forEach((q) => {
        const resp = responses[q.id];
        const hasResp = resp !== undefined && resp !== '';
        if (!hasResp) {
          unattempted++;
          if (subjStats[q.subject]) subjStats[q.subject].u++;
          const prevW = weakChapterMap.get(q.chapterId);
          weakChapterMap.set(q.chapterId, {
            name: q.chapterName,
            misses: (prevW?.misses ?? 0) + 1,
          });
          if (mistakeSummaries.length < 18) {
            mistakeSummaries.push({
              subject: q.subject,
              chapterId: q.chapterId,
              chapterName: q.chapterName,
              promptSnippet: q.prompt.replace(/\s+/g, ' ').trim().slice(0, 140),
              status: 'skipped',
            });
          }
          return;
        }

        let isRight = false;
        if (q.format === 'Numerical') {
          isRight = checkNumericalAnswer(resp, q.numericalAnswer);
        } else {
          isRight = Number(resp) === q.correctIndex;
        }

        newSolved.push(q.id);
        if (isRight) {
          correct++;
          if (subjStats[q.subject]) subjStats[q.subject].c++;
        } else {
          wrong++;
          if (subjStats[q.subject]) subjStats[q.subject].w++;
          const prevW = weakChapterMap.get(q.chapterId);
          weakChapterMap.set(q.chapterId, {
            name: q.chapterName,
            misses: (prevW?.misses ?? 0) + 2,
          });
          // Prioritize actual wrong answers at the front of mistakeSummaries
          mistakeSummaries.unshift({
            subject: q.subject,
            chapterId: q.chapterId,
            chapterName: q.chapterName,
            promptSnippet: q.prompt.replace(/\s+/g, ' ').trim().slice(0, 140),
            status: 'wrong',
          });
          newMistakes[q.id] = {
            questionId: q.id,
            chapterId: q.chapterId,
            chapterName: q.chapterName,
            subject: q.subject,
            reason: 'Weak Concept',
            lastAttemptedAt: Date.now(),
            question: q,
          };
        }
      });

      // Scaled calculation for realistic 24L / 14L rank projection
      const scaledCorrect = Math.round(correct * scaleFactor);
      const scaledWrong = Math.round(wrong * scaleFactor);
      const scaledUnattempted = Math.max(0, fullQCount - scaledCorrect - scaledWrong);
      const rawScore = scaledCorrect * 4 - scaledWrong;
      const finalScore = Math.max(0, Math.min(maxScore, rawScore));

      const subjectBreakdown: SubjectScore[] = subjectOrder.map((subj) => {
        const st = subjStats[subj];
        const qCountInSample = st.c + st.w + st.u || 1;
        const factor = st.maxQ / qCountInSample;
        const sc = Math.round(st.c * factor);
        const sw = Math.round(st.w * factor);
        const su = Math.max(0, st.maxQ - sc - sw);
        return {
          subject: subj,
          score: Math.max(0, sc * 4 - sw),
          maxScore: st.maxQ * 4,
          correct: sc,
          wrong: sw,
          unattempted: su,
        };
      });

      const weakSorted = Array.from(weakChapterMap.entries())
        .sort((a, b) => b[1].misses - a[1].misses)
        .slice(0, 3);

      const attempt: ExamAttempt = {
        examId,
        track,
        examTitle,
        dateLabel: 'Just Now · Nov 20, 2026',
        score: finalScore,
        maxScore,
        correctCount: scaledCorrect,
        wrongCount: scaledWrong,
        unattemptedCount: scaledUnattempted,
        negativeMarksLost: scaledWrong,
        accuracyPercent:
          scaledCorrect + scaledWrong > 0
            ? Math.round((scaledCorrect / (scaledCorrect + scaledWrong)) * 100)
            : 0,
        subjectBreakdown,
        weakChapterIds: weakSorted.map(([id]) => id),
        weakChapterNames: weakSorted.map(([, val]) => val.name),
        mistakeSummaries: mistakeSummaries.slice(0, 18),
        timeSpentMin: Math.max(1, timeSpentMin),
      };

      setState((prev) => ({
        ...prev,
        streakDays: prev.streakDays === 0 ? 1 : prev.streakDays,
        mistakes: { ...prev.mistakes, ...newMistakes },
        solvedQuestionIds: Array.from(new Set([...prev.solvedQuestionIds, ...newSolved])),
        attempts: [...prev.attempts.filter((a) => a.examId !== examId), attempt],
        completedTaskIds: prev.completedTaskIds.filter(
          (id) => !id.startsWith(`${track.toLowerCase()}-d`) && !id.startsWith(`${examId}::`)
        ),
        dailyProgress: accumulateDailyProgress(
          prev.dailyProgress,
          correct,
          wrong,
          Math.max(0, Math.round(timeSpentMin * 60)),
          1
        ),
      }));

      const finalAntiCheat = evaluateAntiCheatFlags(
        antiCheat?.tabSwitches ?? 0,
        antiCheat?.devtoolsAttempts ?? 0,
        questions.length,
        Math.max(1, timeSpentMin),
        attempt.accuracyPercent,
        antiCheat?.autoSubmitted ?? false
      );

      const userKey = getCloudUserKey(userEmailRef.current);
      if (userKey) {
        void submitLeaderboardEntry(
          examId,
          userKey,
          studentNameRef.current,
          attempt,
          finalAntiCheat
        );
      }

      return attempt;
    },
    []
  );

  const toggleTaskComplete = useCallback((taskId: string) => {
    setState((prev) => {
      const done = prev.completedTaskIds.includes(taskId);
      return {
        ...prev,
        completedTaskIds: done
          ? prev.completedTaskIds.filter((id) => id !== taskId)
          : [...prev.completedTaskIds, taskId],
      };
    });
  }, []);

  const updateProfile = useCallback(
    (updates: Partial<Pick<AppState, 'studentName' | 'targetYear' | 'targetScore' | 'track'>>) => {
      setState((prev) => ({
        ...prev,
        ...updates,
      }));
    },
    []
  );

  // ================= OWNER / ADMIN ACTIONS =================
  const addCustomQuestion = useCallback((input: Omit<Question, 'id'>): Question => {
    const newQuestion: Question = {
      ...input,
      id: `owner-q-${Date.now()}-${Math.floor(Math.random() * 1000)}`,
    };
    setState((prev) => ({
      ...prev,
      ownerContent: {
        ...prev.ownerContent,
        customQuestions: [newQuestion, ...prev.ownerContent.customQuestions],
      },
    }));
    return newQuestion;
  }, []);

  const addBulkQuestions = useCallback((inputs: Omit<Question, 'id'>[]): number => {
    const newQuestions: Question[] = inputs.map((input, idx) => ({
      ...input,
      id: `owner-q-${Date.now()}-${idx}-${Math.floor(Math.random() * 1000)}`,
    }));
    setState((prev) => ({
      ...prev,
      ownerContent: {
        ...prev.ownerContent,
        customQuestions: [...newQuestions, ...prev.ownerContent.customQuestions],
      },
    }));
    return newQuestions.length;
  }, []);

  const deleteCustomQuestion = useCallback((id: string) => {
    setState((prev) => ({
      ...prev,
      ownerContent: {
        ...prev.ownerContent,
        customQuestions: prev.ownerContent.customQuestions.filter((q) => q.id !== id),
      },
    }));
  }, []);

  const addCustomLiveExam = useCallback((input: Omit<LiveExamMeta, 'id'>): LiveExamMeta => {
    const newExam: LiveExamMeta = {
      ...input,
      id: `owner-exam-${Date.now()}`,
    };
    setState((prev) => ({
      ...prev,
      ownerContent: {
        ...prev.ownerContent,
        customLiveExams: [newExam, ...prev.ownerContent.customLiveExams],
      },
    }));
    return newExam;
  }, []);

  const deleteCustomLiveExam = useCallback((id: string) => {
    setState((prev) => ({
      ...prev,
      ownerContent: {
        ...prev.ownerContent,
        customLiveExams: prev.ownerContent.customLiveExams.filter((e) => e.id !== id),
      },
    }));
  }, []);

  const toggleLiveExamStatus = useCallback((id: string, status: 'live' | 'upcoming' | 'completed') => {
    setState((prev) => ({
      ...prev,
      ownerContent: {
        ...prev.ownerContent,
        customLiveExams: prev.ownerContent.customLiveExams.map((e) =>
          e.id === id ? { ...e, status } : e
        ),
      },
    }));
  }, []);

  const addCustomMixedSet = useCallback((input: Omit<MixedSet, 'id'>): MixedSet => {
    const newSet: MixedSet = {
      ...input,
      id: `owner-set-${Date.now()}`,
    };
    setState((prev) => ({
      ...prev,
      ownerContent: {
        ...prev.ownerContent,
        customMixedSets: [newSet, ...prev.ownerContent.customMixedSets],
      },
    }));
    return newSet;
  }, []);

  const deleteCustomMixedSet = useCallback((id: string) => {
    setState((prev) => ({
      ...prev,
      ownerContent: {
        ...prev.ownerContent,
        customMixedSets: prev.ownerContent.customMixedSets.filter((s) => s.id !== id),
      },
    }));
  }, []);

  const resetOwnerContent = useCallback(() => {
    localStorage.removeItem(OWNER_STORAGE_KEY);
    setState((prev) => ({
      ...prev,
      ownerContent: DEFAULT_OWNER_CONTENT,
    }));
  }, []);

  const setDailyGoals = useCallback((updates: Partial<DailyGoalsConfig>) => {
    setState((prev) => ({
      ...prev,
      dailyGoals: {
        pyqTarget: prev.dailyGoals?.pyqTarget ?? 0,
        testTarget: prev.dailyGoals?.testTarget ?? 0,
        ...updates,
      },
    }));
  }, []);

  const updateSettings = useCallback((updates: Partial<AppSettings>) => {
    setState((prev) => ({
      ...prev,
      settings: {
        ...DEFAULT_SETTINGS,
        ...(prev.settings ?? {}),
        ...updates,
      },
    }));
  }, []);

  const resetAllDemoData = useCallback(() => {
    localStorage.removeItem(STORAGE_KEY);
    localStorage.removeItem(OWNER_STORAGE_KEY);
    setState(DEFAULT_STATE);
  }, [state.userEmail]);

  const deleteAllUserData = useCallback(async () => {
    skipNextPersistRef.current = true;
    const cloudKey = getCloudUserKey(state.userEmail);
    if (cloudKey) {
      await deleteCloudState(cloudKey);
    }
    try {
      await signOut(auth);
    } catch {
      // Ignore signOut errors
    }
    cloudHydratedForRef.current = null;
    try {
      localStorage.clear();
    } catch {
      // Ignore storage errors
    }
    try {
      sessionStorage.clear();
    } catch {
      // Ignore session storage errors
    }
    try {
      if (typeof window !== 'undefined' && 'indexedDB' in window) {
        const idbWithDatabases = window.indexedDB as IDBFactory & {
          databases?: () => Promise<Array<{ name?: string }>>;
        };
        if (typeof idbWithDatabases.databases === 'function') {
          const dbs = await idbWithDatabases.databases();
          await Promise.all(
            dbs
              .map((db) => db.name)
              .filter((name): name is string => Boolean(name))
              .map(
                (name) =>
                  new Promise<void>((resolve) => {
                    const req = window.indexedDB.deleteDatabase(name);
                    req.onsuccess = () => resolve();
                    req.onerror = () => resolve();
                    req.onblocked = () => resolve();
                  })
              )
          );
        }
      }
    } catch {
      // Ignore IndexedDB cleanup errors
    }
    try {
      if (typeof window !== 'undefined' && 'caches' in window) {
        const keys = await window.caches.keys();
        await Promise.all(keys.map((key) => window.caches.delete(key)));
      }
    } catch {
      // Ignore Cache Storage cleanup errors
    }
    setState(DEFAULT_STATE);
  }, [state.userEmail]);

  return {
    state,
    loginUser,
    completeOnboarding,
    setTrack,
    setTheme,
    toggleTheme,
    setPlanTier,
    toggleBookmark,
    clearAllBookmarks,
    setBookmarkTag,
    toggleBookmarkMastered,
    recordAnswer,
    tagMistakeReason,
    removeMistake,
    clearAllMistakes,
    submitLiveExam,
    toggleTaskComplete,
    updateProfile,
    setDailyGoals,
    updateSettings,
    resetAllDemoData,
    deleteAllUserData,
    // Owner Actions
    addCustomQuestion,
    addBulkQuestions,
    deleteCustomQuestion,
    addCustomLiveExam,
    deleteCustomLiveExam,
    toggleLiveExamStatus,
    addCustomMixedSet,
    deleteCustomMixedSet,
    resetOwnerContent,
  };
}
