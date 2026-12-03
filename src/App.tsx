import React, { Suspense, useCallback, useEffect, useMemo, useRef, useState } from 'react';
import { AiStudyPlanView } from './components/AiStudyPlanView';
import { ChapterwisePyqsView } from './components/ChapterwisePyqsView';
import { CustomTestBuilderView } from './components/CustomTestBuilderView';
import { DailyGoalsView } from './components/DailyGoalsView';
import { ErrorBoundary } from './components/ErrorBoundary';
import type { ExamStreamType } from './components/ExamGoalViews';
import {
  BookmarksView,
  ExamSyllabusView,
  MyTestsHistoryView,
  PreparationTrackerView,
  SettingsView,
  TodaysProgressView,
} from './components/ExamGoalViews';
import { ExamHallView } from './components/ExamHallView';
import { ExamResultView } from './components/ExamResultView';
import { ExemplarHubView } from './components/ExemplarHubView';
import { FormulaRevisionView } from './components/FormulaRevisionView';
import { HomeDashboard } from './components/HomeDashboard';
import { LayoutShell } from './components/LayoutShell';
import { LegalDocsView } from './components/LegalDocsView';
import { LiveExamsView } from './components/LiveExamsView';
import { LoginRequiredView } from './components/LoginRequiredView';
import { LoginView } from './components/LoginView';
import { MistakeBankView } from './components/MistakeBankView';
import { OnboardingView } from './components/OnboardingView';
import { OwnerAdminPortal } from './components/OwnerAdminPortal';
import { PracticeSessionView } from './components/PracticeSessionView';
import { PricingModal } from './components/PricingModal';
import { ProfileDrawer } from './components/ProfileDrawer';
import { ProfileView } from './components/ProfileView';
import { PyqHubView } from './components/PyqHubView';
import { RankPulseLoader } from './components/RankPulseLoader';
import { RankPulseSplash } from './components/RankPulseSplash';
import { SundayMegaTestView } from './components/SundayMegaTestView';
import { MIXED_SETS } from './data/chapters';
import { getSundayMegaExamMeta, LIVE_EXAMS } from './data/liveExams';
import { OfficialPaper } from './data/officialPapers';
import { getQuestionsForExam, loadQuestionsForExamAsync } from './data/officialPaperQuestions';
import { loadFullQuestionBank, QUESTIONS } from './data/questions';
import { DEFAULT_SETTINGS, useAppStore } from './store/useAppStore';
import { ExamAttempt, LiveExamMeta, NavTab, Question, StudyTask } from './types';
import { getCloudUserKey } from './lib/cloudSync';
import { useBackHandler } from './lib/backNavigation';
import {
  extractUnitMap,
  shuffleExamQuestions,
  stripQuestionAnswers,
} from './utils/antiCheat';

export function App() {
  const {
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
    addCustomQuestion,
    addBulkQuestions,
    deleteCustomQuestion,
    addCustomLiveExam,
    deleteCustomLiveExam,
    toggleLiveExamStatus,
    addCustomMixedSet,
    deleteCustomMixedSet,
    resetOwnerContent,
  } = useAppStore();

  const [activeTab, setActiveTab] = useState<NavTab>('home');
  const [activeStream, setActiveStream] = useState<ExamStreamType>(() =>
    state.track === 'NEET' ? 'NEET' : 'JEE_MAIN'
  );

  useEffect(() => {
    setActiveStream(state.track === 'NEET' ? 'NEET' : 'JEE_MAIN');
  }, [state.track]);
  const [activeSection, setActiveSection] = useState<
    | 'pyqs'
    | 'exemplar'
    | 'syllabus'
    | 'history'
    | 'bookmarks'
    | 'mistakes'
    | 'formulas'
    | 'custom-test'
    | 'tracker'
    | 'today'
    | 'goals'
    | 'mega'
    | 'settings'
    | 'privacy'
    | 'terms'
    | null
  >(null);
  const [splashStage, setSplashStage] = useState<'active' | 'revealing' | 'done'>('active');
  const [loginSkipped, setLoginSkipped] = useState(false);

  const handleSplashStartReveal = useCallback(() => {
    setSplashStage('revealing');
  }, []);

  const handleSplashComplete = useCallback(() => {
    setSplashStage('done');
  }, []);

  const [activePractice, setActivePractice] = useState<{
    title: string;
    questions: Question[];
    initialIndex?: number;
    isExemplar?: boolean;
  } | null>(null);
  const [activeExam, setActiveExam] = useState<LiveExamMeta | null>(null);
  const [activeExamQuestionsOverride, setActiveExamQuestionsOverride] = useState<Question[] | null>(null);
  const [activeResult, setActiveResult] = useState<ExamAttempt | null>(null);
  const [activeResultReview, setActiveResultReview] = useState<{
    examId: string;
    questions: Question[];
    responses: Record<string, string | number>;
  } | null>(null);
  const [pricingOpen, setPricingOpen] = useState(false);
  const [profileOpen, setProfileOpen] = useState(false);
  const [ownerPortalOpen, setOwnerPortalOpen] = useState(false);
  const [chapterwiseOpen, setChapterwiseOpen] = useState(false);
  const [practiceSetsOpen, setPracticeSetsOpen] = useState(false);
  const [pyqTabRequest, setPyqTabRequest] = useState<{ tab: 'chapters' | 'mixed'; nonce: number }>({
    tab: 'chapters',
    nonce: 0,
  });
  const [toast, setToast] = useState<string | null>(null);
  const [loadingOverlay, setLoadingOverlay] = useState<{ label: string; sublabel?: string } | null>(null);
  const [activePlanTaskId, setActivePlanTaskId] = useState<string | null>(null);
  const planTaskSolvedRef = useRef(false);
  const mainRef = useRef<HTMLElement>(null);
  const savedScrollRef = useRef<number>(0);

  // Always scroll the main workspace to the top when opening any feature, tab, or result view
  useEffect(() => {
    const resetScroll = () => {
      if (mainRef.current) {
        mainRef.current.scrollTop = 0;
      }
      window.scrollTo(0, 0);
    };
    resetScroll();
    const rafId = window.requestAnimationFrame(resetScroll);
    return () => window.cancelAnimationFrame(rafId);
  }, [activeTab, activeSection, chapterwiseOpen, practiceSetsOpen, activeResult]);

  const runWithLoader = async (
    label: string,
    sublabel: string,
    action: () => void | Promise<void>,
    minMs = 0
  ) => {
    setLoadingOverlay({ label, sublabel });
    const start = Date.now();
    try {
      await action();
    } finally {
      const elapsed = Date.now() - start;
      const remaining = Math.max(0, minMs - elapsed);
      window.setTimeout(() => {
        setLoadingOverlay(null);
      }, remaining);
    }
  };

  const appSettings = useMemo(
    () => ({
      ...DEFAULT_SETTINGS,
      ...(state.settings ?? {}),
    }),
    [state.settings]
  );

  const openPracticeSession = (
    title: string,
    questions: Question[],
    initialIndex = 0,
    options?: { isExemplar?: boolean }
  ) => {
    if (mainRef.current) {
      savedScrollRef.current = mainRef.current.scrollTop;
      mainRef.current.scrollTop = 0;
    }
    let orderedQuestions = questions;
    if (initialIndex === 0 && questions.length > 1) {
      if (appSettings.questionOrder === 'oldest') {
        orderedQuestions = [...questions].reverse();
      } else if (appSettings.questionOrder === 'shuffled') {
        orderedQuestions = [...questions];
        for (let i = orderedQuestions.length - 1; i > 0; i--) {
          const j = Math.floor(Math.random() * (i + 1));
          [orderedQuestions[i], orderedQuestions[j]] = [orderedQuestions[j], orderedQuestions[i]];
        }
      }
    }
    const isExemplar = Boolean(options?.isExemplar || title.includes('(Exemplar)'));
    setActivePractice({ title, questions: orderedQuestions, initialIndex, isExemplar });
  };

  const closePracticeSession = () => {
    if (
      activePlanTaskId &&
      planTaskSolvedRef.current &&
      !state.completedTaskIds.includes(activePlanTaskId)
    ) {
      toggleTaskComplete(activePlanTaskId);
      showToast('Recovery task completed!');
    }
    setActivePlanTaskId(null);
    planTaskSolvedRef.current = false;
    setActivePractice(null);
    window.requestAnimationFrame(() => {
      if (mainRef.current) {
        mainRef.current.scrollTop = savedScrollRef.current;
      }
    });
  };

  const openResultView = (attempt: ExamAttempt) => {
    if (mainRef.current) {
      savedScrollRef.current = mainRef.current.scrollTop;
      mainRef.current.scrollTop = 0;
    }
    setActiveResult(attempt);
  };

  const closeResultView = () => {
    setActiveResult(null);
    window.requestAnimationFrame(() => {
      if (mainRef.current) {
        mainRef.current.scrollTop = savedScrollRef.current;
      }
    });
  };

  const showToast = (msg: string) => {
    setToast(msg);
    window.setTimeout(() => setToast(null), 2800);
  };

  const lastRootBackAtRef = useRef(0);

  // Global top-most overlays/modals (Priority 40)
  useBackHandler(
    pricingOpen || ownerPortalOpen || profileOpen,
    () => {
      if (pricingOpen) {
        setPricingOpen(false);
        return true;
      }
      if (ownerPortalOpen) {
        setOwnerPortalOpen(false);
        return true;
      }
      if (profileOpen) {
        setProfileOpen(false);
        return true;
      }
      return false;
    },
    40
  );

  // App-wide step-by-step back navigation & double-back root exit (Priority 10)
  useBackHandler(
    true,
    () => {
      if (splashStage !== 'done' || loadingOverlay) {
        return true;
      }

      if (!state.isAuthenticated) {
        if (loginSkipped) {
          setLoginSkipped(false);
          return true;
        }
      } else if (state.onboarded) {
        if (activeExam) {
          setActiveExam(null);
          setActiveExamQuestionsOverride(null);
          return true;
        }
        if (activePractice) {
          closePracticeSession();
          return true;
        }
        if (activeResult) {
          closeResultView();
          return true;
        }
        if (chapterwiseOpen) {
          setChapterwiseOpen(false);
          return true;
        }
        if (practiceSetsOpen) {
          setPracticeSetsOpen(false);
          return true;
        }
        if (activeSection !== null) {
          setActiveSection(null);
          return true;
        }
        if (activeTab !== 'home') {
          setActiveTab('home');
          return true;
        }
      }

      const now = Date.now();
      if (now - lastRootBackAtRef.current < 2000) {
        lastRootBackAtRef.current = 0;
        return false;
      }
      lastRootBackAtRef.current = now;
      showToast('App band karne ke liye ek baar aur Back dabayein');
      return true;
    },
    10
  );

  const [loadedBank, setLoadedBank] = useState<Question[]>(QUESTIONS);
  const bankLoadedRef = useRef(false);

  const ensureQuestionBankLoaded = useCallback(async (): Promise<Question[]> => {
    if (bankLoadedRef.current) return loadedBank;
    const bank = await loadFullQuestionBank();
    bankLoadedRef.current = true;
    setLoadedBank(bank);
    return bank;
  }, [loadedBank]);

  useEffect(() => {
    if (
      activeSection === 'pyqs' ||
      activeSection === 'bookmarks' ||
      chapterwiseOpen ||
      practiceSetsOpen ||
      activeTab === 'pyqs' ||
      activeTab === 'plan'
    ) {
      void ensureQuestionBankLoaded();
    }
  }, [activeSection, chapterwiseOpen, practiceSetsOpen, activeTab, ensureQuestionBankLoaded]);

  // Merge base/loaded questions and owner custom uploaded questions
  const allQuestions = useMemo(
    () => [...(state.ownerContent?.customQuestions ?? []), ...loadedBank],
    [state.ownerContent?.customQuestions, loadedBank]
  );

  // Merge base exams and owner custom scheduled exams
  const allLiveExams = useMemo(
    () => [...(state.ownerContent?.customLiveExams ?? []), ...LIVE_EXAMS],
    [state.ownerContent?.customLiveExams]
  );

  // Merge base mixed sets and owner custom created sets
  const allMixedSets = useMemo(
    () => [...(state.ownerContent?.customMixedSets ?? []), ...MIXED_SETS],
    [state.ownerContent?.customMixedSets]
  );

  const trackAttempts = useMemo(
    () => state.attempts.filter((a) => a.track === state.track),
    [state.attempts, state.track]
  );

  const latestAttempt = trackAttempts[trackAttempts.length - 1];

  const sundayMegaExam = useMemo(() => getSundayMegaExamMeta(state.track), [state.track]);
  const sundayMegaAttempt = useMemo(
    () => state.attempts.find((a) => a.examId === sundayMegaExam.id),
    [state.attempts, sundayMegaExam.id]
  );

  const activeExamRawQuestions = useMemo(() => {
    if (!activeExam) return [];
    return activeExamQuestionsOverride && activeExamQuestionsOverride.length > 0
      ? activeExamQuestionsOverride
      : getQuestionsForExam(activeExam, allQuestions);
  }, [activeExam, activeExamQuestionsOverride, allQuestions]);

  const activeExamShuffledQuestions = useMemo(() => {
    if (!activeExam || activeExamRawQuestions.length === 0) return [];
    const seed = `${activeExam.id}:${getCloudUserKey(state.userEmail) ?? 'guest'}`;
    return shuffleExamQuestions(activeExamRawQuestions, seed);
  }, [activeExam, activeExamRawQuestions, state.userEmail]);

  const activeExamStrippedQuestions = useMemo(
    () => stripQuestionAnswers(activeExamShuffledQuestions),
    [activeExamShuffledQuestions]
  );

  const activeExamUnitHints = useMemo(
    () => extractUnitMap(activeExamShuffledQuestions),
    [activeExamShuffledQuestions]
  );

  const liveExam = useMemo(
    () =>
      allLiveExams.find((e) => e.track === state.track && e.status === 'live') ||
      allLiveExams.find((e) => e.track === state.track),
    [allLiveExams, state.track]
  );

  const nextRecoveryExam = useMemo(
    () =>
      allLiveExams.find(
        (e) => e.track === state.track && !state.attempts.some((a) => a.examId === e.id)
      ) ?? liveExam,
    [allLiveExams, state.track, state.attempts, liveExam]
  );

  const trackQuestions = useMemo(
    () => allQuestions.filter((q) => q.track === state.track),
    [allQuestions, state.track]
  );

  const handleStartMixedDrill = async () => {
    setActiveResult(null);
    await runWithLoader('Launching Mixed PYQ Drill', 'Building 12-question all-subject test...', async () => {
      const bank = await ensureQuestionBankLoaded();
      const merged = [...(state.ownerContent?.customQuestions ?? []), ...bank];
      const trQs = merged.filter((q) => q.track === state.track);
      const subjects =
        state.track === 'NEET'
          ? (['Physics', 'Chemistry', 'Biology'] as const)
          : (['Physics', 'Chemistry', 'Mathematics'] as const);
      const mixed: Question[] = [];
      for (const sub of subjects) {
        mixed.push(...trQs.filter((q) => q.subject === sub).slice(0, 4));
      }
      openPracticeSession(
        `${state.track} 20-Yr High-Yield Mixed Drill`,
        mixed.length > 0 ? mixed : trQs.slice(0, 12)
      );
    });
  };

  const handleStartLiveExam = async (exam: LiveExamMeta) => {
    setActiveResult(null);
    await runWithLoader('Entering Exam Hall', `${exam.title} · ${exam.totalMarks} Marks`, async () => {
      const qs = await loadQuestionsForExamAsync(exam, allQuestions);
      setActiveExamQuestionsOverride(qs);
      setActiveExam(exam);
    });
  };

  const handleStartChapterwiseExam = (
    title: string,
    chapterQuestions: Question[],
    durationMinOverride?: number,
    gapLabel = 'Chapter CBT Mode'
  ) => {
    setActiveResult(null);
    const firstQ = chapterQuestions[0];
    const resolvedTrack = firstQ?.track === 'JEE' ? 'JEE' : 'NEET';
    const durationMin =
      durationMinOverride ?? Math.min(200, Math.max(30, Math.round(chapterQuestions.length * 1.5)));
    const totalMarks = chapterQuestions.length * 4;

    setActiveExamQuestionsOverride(chapterQuestions);
    setActiveExam({
      id: `ch-${Date.now()}`,
      track: resolvedTrack,
      number: 2026,
      title,
      dateLabel: gapLabel === 'Mixed Set CBT' ? 'Mixed Set Practice' : 'Chapter Wise 20-Yr PYQs',
      gapLabel,
      syllabus: `${title} (${chapterQuestions.length} Questions · ${totalMarks} Marks)`,
      durationMin,
      totalMarks,
      status: 'live',
      isFreeDemo: true,
      aspirantsLive: 18500,
      teacherNoteTitle: `Chapter Breakdown: ${title}`,
      teacherNoteDuration: '02:30',
      teacherNoteSummary: 'Official 20-Year Chapter PYQ evaluation with NTA Answer Key.',
    });
  };

  const handleStartOfficialPaper = async (paper: OfficialPaper) => {
    setActiveResult(null);
    await runWithLoader(
      `Loading ${paper.title}`,
      'Preparing Official CBT Simulation & Answer Key...',
      async () => {
        let loadedQuestions: Question[] | null = null;
        try {
          const res = await fetch(`/neet_pyqs_json/${paper.id}.json`);
          if (res.ok) {
            const data = await res.json();
            if (Array.isArray(data) && data.length > 0) {
              loadedQuestions = data;
            }
          }
        } catch (err) {
          console.error('Failed to load official paper JSON:', err);
        }

        setActiveExamQuestionsOverride(loadedQuestions);
        const qTotal = loadedQuestions ? loadedQuestions.length : paper.qCount;

        setActiveExam({
          id: paper.id,
          track: 'NEET',
          number: paper.year,
          title: `${paper.title} Official CBT Simulation`,
          dateLabel: `Official ${paper.year} Paper`,
          gapLabel: 'NTA Blueprint',
          syllabus: `Full Syllabus ${paper.title} (${qTotal} Questions · ${paper.marks} Marks)`,
          durationMin: paper.year >= 2022 && paper.year <= 2024 ? 200 : 180,
          totalMarks: paper.marks,
          status: 'live',
          isFreeDemo: true,
          aspirantsLive: 24000,
          teacherNoteTitle: `Official Post-Exam Breakdown (${paper.title})`,
          teacherNoteDuration: '03:15',
          teacherNoteSummary: 'Official NTA Answer Key evaluation with AI weak topic diagnostics.',
        });
      }
    );
  };

  const handleStartJeePaper = async (paper: {
    id: string;
    title: string;
    year: number;
    qCount: number;
    marks: number;
    isAdvanced?: boolean;
  }) => {
    setActiveResult(null);
    await runWithLoader(
      `Loading ${paper.title}`,
      'Preparing NTA JEE Main CBT Hall...',
      async () => {
        let loadedQuestions: Question[] | null = null;
        try {
          const res = await fetch(`/jee_main_pyqs_json/${paper.id}.json`);
          if (res.ok) {
            const data = await res.json();
            if (Array.isArray(data) && data.length > 0) {
              loadedQuestions = data;
            }
          }
        } catch (err) {
          console.error('Failed to load JEE paper JSON:', err);
        }

        setActiveExamQuestionsOverride(loadedQuestions);
        const qTotal = loadedQuestions ? loadedQuestions.length : paper.qCount;

        setActiveExam({
          id: paper.id,
          track: 'JEE',
          number: paper.year,
          title: `${paper.title} Official CBT Simulation`,
          dateLabel: paper.title,
          gapLabel: 'NTA CBT Blueprint',
          syllabus: `Full Syllabus ${paper.title} (${qTotal} Questions · ${paper.marks} Marks)`,
          durationMin: 180,
          totalMarks: paper.marks,
          status: 'live',
          isFreeDemo: true,
          aspirantsLive: 14000,
          teacherNoteTitle: `Official Post-Exam Breakdown (${paper.title})`,
          teacherNoteDuration: '03:15',
          teacherNoteSummary: 'Official NTA Answer Key evaluation with AI weak topic diagnostics.',
        });
      }
    );
  };

  const handleExecutePlanTask = async (task: StudyTask) => {
    setActivePlanTaskId(task.id);
    planTaskSolvedRef.current = false;

    await runWithLoader('Preparing Drill', task.title, async () => {
      const bank = await ensureQuestionBankLoaded();
      const merged = [...(state.ownerContent?.customQuestions ?? []), ...bank];
      const trQs = merged.filter((q) => q.track === state.track);

      if (task.actionType === 'mistake_drill') {
        const mQs = Object.values(state.mistakes)
          .sort((a, b) => b.lastAttemptedAt - a.lastAttemptedAt)
          .map((m) => trQs.find((q) => q.id === m.questionId) ?? m.question)
          .filter((q): q is Question => Boolean(q))
          .filter((q) => q.track === state.track);
        openPracticeSession('Mistake Bank Recovery Drill', mQs.length ? mQs : trQs.slice(0, 6));
        return;
      }

      if (task.actionType === 'booster_quiz') {
        const shuffled = [...trQs];
        for (let i = shuffled.length - 1; i > 0; i--) {
          const j = Math.floor(Math.random() * (i + 1));
          [shuffled[i], shuffled[j]] = [shuffled[j], shuffled[i]];
        }
        openPracticeSession(`${state.track} Mixed Booster Drill`, shuffled.slice(0, 15));
        return;
      }

      // Weak Chapter PYQs: load exact chapter JSON first
      let chapterQs: Question[] = [];
      if (task.chapterId) {
        try {
          const res = await fetch(`/chapter_questions/${task.chapterId}.json`);
          const isJson = res.headers.get('content-type')?.includes('application/json');
          if (res.ok && isJson) {
            const data = await res.json();
            if (Array.isArray(data) && data.length > 0) {
              chapterQs = data.slice(0, 20);
            }
          }
        } catch {
          // fallback to in-memory bank below
        }
      }
      if (chapterQs.length === 0) {
        chapterQs = trQs.filter((q) => q.chapterId === task.chapterId).slice(0, 20);
      }
      if (chapterQs.length === 0 && task.chapterName) {
        const targetName = task.chapterName.toLowerCase();
        chapterQs = trQs
          .filter((q) => q.chapterName?.toLowerCase() === targetName)
          .slice(0, 20);
      }

      openPracticeSession(
        `Targeted Repair: ${task.chapterName ?? 'High-Yield PYQs'}`,
        chapterQs.length ? chapterQs : trQs.slice(0, 6)
      );
    });
  };

  const isHomePage =
    activeTab === 'home' &&
    !activeSection &&
    !chapterwiseOpen &&
    !practiceSetsOpen &&
    !activePractice &&
    !activeResult &&
    !activeExam;

  const showBottomBar =
    (activeTab === 'home' || activeTab === 'profile') &&
    !activeSection &&
    !chapterwiseOpen &&
    !practiceSetsOpen &&
    !activePractice &&
    !activeResult &&
    !activeExam;

  const isOverlayOpen = Boolean(activePractice || activeResult);

  const renderAppContent = (): React.ReactNode => {
    if (!state.isAuthenticated) {
      if (loginSkipped) {
        return <LoginRequiredView onOpenLogin={() => setLoginSkipped(false)} />;
      }
      return (
        <LoginView
          onSkip={() => setLoginSkipped(true)}
          onAuthSuccess={(payload) => {
            setLoginSkipped(false);
            loginUser(payload);
            showToast(`Welcome to RankPulse, ${payload.name || payload.email.split('@')[0]}!`);
          }}
        />
      );
    }

    if (!state.onboarded) {
      return (
        <OnboardingView
          defaultName={state.studentName}
          onComplete={(track, name, year, score) => {
            completeOnboarding(track, name, year, score);
            setActiveStream(track === 'NEET' ? 'NEET' : 'JEE_MAIN');
            showToast(`Welcome ${name}! ${track} workspace ready.`);
          }}
        />
      );
    }

    return (
      <>
        <LayoutShell
        mainRef={mainRef}
        showHeader={isHomePage}
        showBottomNav={showBottomBar}
        activeTab={activeTab}
        onSelectTab={(tab) => {
          setActiveTab(tab);
          setActiveSection(null);
          setChapterwiseOpen(false);
          setPracticeSetsOpen(false);
          setActivePractice(null);
          setActiveResult(null);
        }}
        activeStream={activeStream}
        onChangeStream={(s) => {
          setActiveStream(s);
          setTrack(s === 'NEET' ? 'NEET' : 'JEE');
          setActiveSection(null);
          setChapterwiseOpen(false);
          setPracticeSetsOpen(false);
          setActivePractice(null);
          setActiveResult(null);
          showToast(`Switched to ${s === 'NEET' ? 'NEET' : 'JEE Main'}`);
        }}
        theme={state.theme}
        onToggleTheme={toggleTheme}
        streakDays={state.streakDays}
        studentName={state.studentName}
        planTier={state.planTier}
        onOpenPricing={() => setPricingOpen(true)}
        onOpenProfile={() => {
          setActiveSection(null);
          setActiveTab('profile');
        }}
        onOpenOwnerPortal={() => setOwnerPortalOpen(true)}
        onOpenSection={(sec) => {
          setChapterwiseOpen(false);
          setPracticeSetsOpen(false);
          setActivePractice(null);
          setActiveResult(null);
          setActiveSection(sec);
        }}
      >
        {activeResult && (
          <Suspense fallback={<RankPulseLoader visible label="Loading Result..." />}>
            <ExamResultView
              studentName={state.studentName}
              userEmail={state.userEmail}
              attempt={activeResult}
              examMeta={allLiveExams.find((e) => e.id === activeResult.examId)}
              showPredictedPercentile={appSettings.showPredictedPercentile}
              reviewQuestions={
                activeResultReview?.examId === activeResult.examId
                  ? activeResultReview.questions
                  : undefined
              }
              reviewResponses={
                activeResultReview?.examId === activeResult.examId
                  ? activeResultReview.responses
                  : undefined
              }
              onPracticeChapter={(chapterId, chapterName) => {
                setActiveResult(null);
                handleExecutePlanTask({
                  id: `weak-${chapterId}`,
                  title: `Practice ${chapterName}`,
                  subtitle: 'Targeted weak-chapter drill',
                  tag: 'Focus',
                  durationMin: 15,
                  actionType: 'practice_weak',
                  chapterId,
                  chapterName,
                });
              }}
              onBack={closeResultView}
              onOpenStudyPlan={() => {
                setActiveResult(null);
                setActiveSection(null);
                setActiveTab('plan');
              }}
              onShowToast={showToast}
            />
          </Suspense>
        )}

        <ErrorBoundary
          onReset={() => {
            setActiveSection(null);
            setChapterwiseOpen(false);
            setPracticeSetsOpen(false);
            setActiveTab('home');
          }}
        >
          <Suspense fallback={<RankPulseLoader visible label="Loading View..." />}>
          <div className={isOverlayOpen ? 'hidden' : 'space-y-3.5'}>
          {activeSection === 'pyqs' || chapterwiseOpen || activeTab === 'pyqs' ? (
            <ChapterwisePyqsView
              track={state.track}
              activeStream={activeStream}
              questions={allQuestions}
              solvedQuestionIds={state.solvedQuestionIds}
              mistakes={state.mistakes}
              bookmarks={state.bookmarks}
              onToggleBookmark={toggleBookmark}
              onLaunchPractice={(title, qs, initialIndex = 0) =>
                runWithLoader('Launching Practice', `${title} · ${qs.length} Questions`, () =>
                  openPracticeSession(title, qs, initialIndex)
                )
              }
              onTakeTest={handleStartChapterwiseExam}
              onStartOfficialPaper={handleStartOfficialPaper}
              onStartJeePaper={handleStartJeePaper}
              onOpenHistory={() => {
                setChapterwiseOpen(false);
                setActiveSection('history');
              }}
              onBack={() => {
                setChapterwiseOpen(false);
                setActiveSection(null);
                setActiveTab('home');
              }}
            />
          ) : activeSection === 'exemplar' ? (
            <ExemplarHubView
              onLaunchPractice={(title, qs, initialIndex = 0) =>
                runWithLoader('Launching Exemplar', `${title} · ${qs.length} Questions`, () =>
                  openPracticeSession(title, qs, initialIndex, { isExemplar: true })
                )
              }
              onBack={() => setActiveSection(null)}
            />
          ) : activeSection === 'mega' ? (
            <SundayMegaTestView
              track={state.track}
              exam={sundayMegaExam}
              attempt={sundayMegaAttempt}
              userEmail={state.userEmail}
              onBack={() => setActiveSection(null)}
              onStartExam={handleStartLiveExam}
              onOpenResult={openResultView}
            />
          ) : activeSection === 'syllabus' ? (
            <ExamSyllabusView
              stream={activeStream}
              onBack={() => setActiveSection(null)}
            />
          ) : activeSection === 'history' ? (
            <MyTestsHistoryView
              attempts={trackAttempts}
              onOpenResult={openResultView}
              onBack={() => setActiveSection(null)}
            />
          ) : activeSection === 'bookmarks' ? (
            <BookmarksView
              questions={trackQuestions}
              bookmarkedIds={state.bookmarks}
              bookmarkQuestions={state.bookmarkQuestions}
              bookmarkMeta={state.bookmarkMeta}
              onRemoveBookmark={toggleBookmark}
              onSetBookmarkTag={setBookmarkTag}
              onToggleMastered={toggleBookmarkMastered}
              onClearAllBookmarks={clearAllBookmarks}
              onPracticeBookmarks={(qs, initialIndex = 0) =>
                openPracticeSession('Bookmarked Questions', qs, initialIndex)
              }
              onBack={() => setActiveSection(null)}
            />
          ) : activeSection === 'mistakes' ? (
            <MistakeBankView
              mistakes={state.mistakes}
              questions={allQuestions}
              onTagMistakeReason={tagMistakeReason}
              onRemoveMistake={removeMistake}
              onClearAllMistakes={clearAllMistakes}
              onPracticeMistakes={(qs, initialIndex = 0) =>
                openPracticeSession('Mistake Bank Practice', qs, initialIndex)
              }
              onGoToPractice={() => setActiveSection('pyqs')}
              onBack={() => setActiveSection(null)}
            />
          ) : activeSection === 'formulas' ? (
            <FormulaRevisionView
              track={state.track}
              studentName={state.studentName}
              mistakes={state.mistakes}
              attempts={trackAttempts}
              onPracticeWeakChapters={async (chaps) => {
                await runWithLoader('Building Weak-Topic Drill', 'Picking 10 targeted PYQs...', async () => {
                  const collected: Question[] = [];
                  const seen = new Set<string>();
                  for (const ch of chaps.slice(0, 4)) {
                    if (ch.chapterId) {
                      try {
                        const res = await fetch(`/chapter_questions/${ch.chapterId}.json`);
                        if (res.ok) {
                          const data: Question[] = await res.json();
                          for (const q of data.slice(0, 4)) {
                            if (!seen.has(q.id)) {
                              seen.add(q.id);
                              collected.push(q);
                            }
                          }
                        }
                      } catch {
                        // fallback below
                      }
                    }
                  }
                  const fallback = Object.values(state.mistakes)
                    .map((m) => m.question)
                    .filter((q): q is Question => Boolean(q));
                  for (const q of fallback) {
                    if (collected.length >= 10) break;
                    if (!seen.has(q.id)) {
                      seen.add(q.id);
                      collected.push(q);
                    }
                  }
                  const finalQs = collected.slice(0, 10);
                  if (finalQs.length > 0) {
                    openPracticeSession('Weak-Topic Revision Drill', finalQs);
                  } else {
                    openPracticeSession(`${state.track} Formula Booster`, trackQuestions.slice(0, 10));
                  }
                });
              }}
              onPracticeSheetChapter={(chapterId, chapterName) => {
                const resolvedId =
                  state.track === 'NEET' && chapterId.startsWith('jee-')
                    ? chapterId.replace(/^jee-/, 'neet-')
                    : chapterId;
                handleExecutePlanTask({
                  id: `formula-${resolvedId}`,
                  title: chapterName,
                  subtitle: 'Formula sheet practice',
                  tag: 'Formula Drill',
                  durationMin: 15,
                  actionType: 'practice_weak',
                  chapterId: resolvedId,
                  chapterName,
                });
              }}
              onGoToPyqs={() => setActiveSection('pyqs')}
              onBack={() => setActiveSection(null)}
            />
          ) : activeSection === 'custom-test' ? (
            <CustomTestBuilderView
              track={state.track}
              solvedQuestionIds={state.solvedQuestionIds}
              fallbackQuestions={trackQuestions}
              onStartTimedTest={(title, qs, durationMin) =>
                handleStartChapterwiseExam(title, qs, durationMin, 'Custom Mini-Test CBT')
              }
              onStartPracticeSet={(title, qs) =>
                runWithLoader('Launching Practice', `${title} · ${qs.length} Questions`, () =>
                  openPracticeSession(title, qs)
                )
              }
              onBack={() => setActiveSection(null)}
            />
          ) : activeSection === 'tracker' ? (
            <PreparationTrackerView
              track={state.track}
              solvedQuestionIds={state.solvedQuestionIds}
              onBack={() => setActiveSection(null)}
            />
          ) : activeSection === 'today' ? (
            <TodaysProgressView
              dailyProgress={state.dailyProgress ?? {}}
              onBack={() => setActiveSection(null)}
            />
          ) : activeSection === 'goals' ? (
            <DailyGoalsView
              dailyProgress={state.dailyProgress ?? {}}
              dailyGoals={state.dailyGoals ?? { pyqTarget: 0, testTarget: 0 }}
              onUpdateGoals={(updates) => {
                setDailyGoals(updates);
                showToast('Daily goal updated!');
              }}
              onStartPractice={() => setActiveSection('pyqs')}
              onStartTest={() => {
                setActiveSection(null);
                setActiveTab('exams');
              }}
              onBack={() => setActiveSection(null)}
            />
          ) : activeSection === 'settings' ? (
            <SettingsView
              theme={state.theme}
              settings={appSettings}
              onToggleTheme={toggleTheme}
              onUpdateSettings={updateSettings}
              onDeleteAllData={async () => {
                await deleteAllUserData();
                setActiveSection(null);
                setActiveTab('home');
                setLoginSkipped(false);
                showToast('All your RankPulse data has been permanently deleted.');
              }}
              onShowToast={showToast}
              onBack={() => setActiveSection(null)}
            />
          ) : activeSection === 'privacy' || activeSection === 'terms' ? (
            <LegalDocsView
              doc={activeSection}
              onSwitchDoc={(doc) => setActiveSection(doc)}
              onBack={() => setActiveSection(null)}
            />
          ) : practiceSetsOpen ? (
            <PyqHubView
              track={state.track}
              planTier={state.planTier}
              solvedQuestionIds={state.solvedQuestionIds}
              bookmarks={state.bookmarks}
              mistakes={state.mistakes}
              questions={allQuestions}
              mixedSets={allMixedSets}
              practiceSetsOnly
              onLaunchPractice={openPracticeSession}
              onLaunchMixedSet={(title, qs, durationMin) =>
                handleStartChapterwiseExam(title, qs, durationMin, 'Mixed Set CBT')
              }
              onStartOfficialPaper={handleStartOfficialPaper}
              onStartJeePaper={handleStartJeePaper}
              onOpenPricing={() => setPricingOpen(true)}
              onOpenOwnerPortal={() => setOwnerPortalOpen(true)}
              onBack={() => setPracticeSetsOpen(false)}
            />
          ) : (
            <>
              {activeTab === 'home' && (
                <HomeDashboard
                  studentName={state.studentName}
                  track={state.track}
                  activeStream={activeStream}
                  targetScore={state.targetScore}
                  planTier={state.planTier}
                  latestAttempt={latestAttempt}
                  liveExam={liveExam}
                  mistakes={state.mistakes}
                  bookmarkCount={state.bookmarks.length}
                  completedTaskIds={state.completedTaskIds}
                  streakDays={state.streakDays}
                  onNavigateTab={setActiveTab}
                  onStartExam={handleStartLiveExam}
                  onOpenResult={openResultView}
                  onStartMixedDrill={handleStartMixedDrill}
                  onOpenPricing={() => setPricingOpen(true)}
                  onOpenProfile={() => setActiveTab('profile')}
                  onOpenChapterwise={() => setActiveSection('pyqs')}
                  onOpenSection={(sec) => setActiveSection(sec)}
                />
              )}

              {activeTab === 'exams' && (
                <LiveExamsView
                  track={state.track}
                  exams={allLiveExams}
                  attempts={trackAttempts}
                  planTier={state.planTier}
                  userEmail={state.userEmail}
                  onBack={() => setActiveTab('home')}
                  onStartExam={handleStartLiveExam}
                  onOpenResult={openResultView}
                  onOpenPricing={() => setPricingOpen(true)}
                  onOpenOwnerPortal={() => setOwnerPortalOpen(true)}
                />
              )}

              {activeTab === 'plan' && (
                <AiStudyPlanView
                  track={state.track}
                  latestAttempt={latestAttempt}
                  mistakes={state.mistakes}
                  completedTaskIds={state.completedTaskIds}
                  nextExam={nextRecoveryExam}
                  onToggleTask={toggleTaskComplete}
                  onExecuteTask={handleExecutePlanTask}
                  onStartNextExam={handleStartLiveExam}
                  onBack={() => setActiveTab('home')}
                />
              )}

              {activeTab === 'profile' && (
                <ProfileView
                  state={state}
                  onUpdateProfile={updateProfile}
                  onToggleTheme={toggleTheme}
                  onSetTheme={setTheme}
                  onOpenPricing={() => setPricingOpen(true)}
                  onOpenOwnerPortal={() => setOwnerPortalOpen(true)}
                  onOpenSettings={() => setActiveSection('settings')}
                  onOpenPrivacy={() => setActiveSection('privacy')}
                  onOpenTerms={() => setActiveSection('terms')}
                  onResetDemo={resetAllDemoData}
                  onShowToast={showToast}
                />
              )}
            </>
          )}
          </div>
        </Suspense>
        </ErrorBoundary>
      </LayoutShell>

      {/* Full-Screen Distraction-Free Practice Session Overlay (Matching Screenshot 1 Layout) */}
      {activePractice && (
        <div className="fixed inset-0 z-[70] h-[100dvh] w-screen overflow-hidden bg-[#070A0F] flex items-center justify-center p-0 sm:p-3 select-none">
          <div className="w-full max-w-[420px] h-full sm:h-[844px] sm:max-h-[92vh] bg-[#FAFAFB] dark:bg-[#0B0D10] text-[#0F172A] dark:text-[#F8FAFC] flex flex-col relative overflow-hidden sm:rounded-[44px] sm:border-[8px] sm:border-[#1E2533] sm:shadow-[0_0_60px_-15px_rgba(0,0,0,0.85)]">
            <Suspense fallback={<RankPulseLoader visible label="Opening Practice..." />}>
              <PracticeSessionView
                title={activePractice.title}
                questions={activePractice.questions}
                initialIndex={activePractice.initialIndex}
                isExemplar={activePractice.isExemplar}
                planTier={state.planTier}
                bookmarks={state.bookmarks}
                mistakes={state.mistakes}
                onToggleBookmark={toggleBookmark}
                onRecordAnswer={(q, isCorrect, timeSpentSec) => {
                  if (activePlanTaskId) {
                    planTaskSolvedRef.current = true;
                  }
                  recordAnswer(q, isCorrect, timeSpentSec);
                }}
                onTagMistakeReason={tagMistakeReason}
                onOpenPricing={() => setPricingOpen(true)}
                onExit={closePracticeSession}
              />
            </Suspense>
          </div>
        </div>
      )}

      {/* Full-Screen Distraction-Free Exam Hall Overlay (Preserves underlying page & scroll!) */}
      {activeExam && (
        <div className="fixed inset-0 z-[70] h-[100dvh] w-screen overflow-hidden bg-[#070A0F] flex items-center justify-center p-0 sm:p-3 select-none">
          <div className="w-full max-w-[420px] h-full sm:h-[844px] sm:max-h-[92vh] bg-[#FAFAFB] dark:bg-[#0B0D10] text-[#0F172A] dark:text-[#F8FAFC] flex flex-col relative overflow-hidden sm:rounded-[44px] sm:border-[8px] sm:border-[#1E2533] sm:shadow-[0_0_60px_-15px_rgba(0,0,0,0.85)]">
            <Suspense fallback={<RankPulseLoader visible label="Opening Exam Hall..." />}>
              <ExamHallView
                exam={activeExam}
                timeFormat={appSettings.timeFormat}
                proctored
                unitHints={activeExamUnitHints}
                questions={activeExamStrippedQuestions}
                onFinishExam={(responses, spentMin, antiCheat) => {
                  const newAttempt = submitLiveExam(
                    activeExam.id,
                    activeExam.title,
                    activeExam.track,
                    activeExamRawQuestions,
                    responses,
                    spentMin,
                    antiCheat
                  );
                  setActiveResultReview({
                    examId: activeExam.id,
                    questions: activeExamRawQuestions,
                    responses,
                  });
                  setActiveExam(null);
                  setActiveExamQuestionsOverride(null);
                  openResultView(newAttempt);
                  showToast(
                    antiCheat?.flagged
                      ? 'Submitted (flagged by proctor — excluded from prize leaderboard).'
                      : 'Copy evaluated! Rank & 3-Day Plan updated.'
                  );
                }}
                onExitExam={() => {
                  setActiveExam(null);
                  setActiveExamQuestionsOverride(null);
                }}
              />
            </Suspense>
          </div>
        </div>
      )}

      {/* Owner / Admin Portal Modal */}
      {ownerPortalOpen && (
        <Suspense fallback={<RankPulseLoader visible label="Loading Portal..." />}>
          <OwnerAdminPortal
            isOpen={ownerPortalOpen}
            onClose={() => setOwnerPortalOpen(false)}
            activeTrack={state.track}
            ownerContent={state.ownerContent ?? { customQuestions: [], customLiveExams: [], customMixedSets: [] }}
            onAddQuestion={addCustomQuestion}
            onAddBulkQuestions={addBulkQuestions}
            onDeleteQuestion={deleteCustomQuestion}
            onAddLiveExam={addCustomLiveExam}
            onDeleteLiveExam={deleteCustomLiveExam}
            onToggleExamStatus={toggleLiveExamStatus}
            onAddMixedSet={addCustomMixedSet}
            onDeleteMixedSet={deleteCustomMixedSet}
            onResetOwnerContent={resetOwnerContent}
            onToast={showToast}
          />
        </Suspense>
      )}

      {pricingOpen && (
        <Suspense fallback={<RankPulseLoader visible label="Loading Plans..." />}>
          <PricingModal
            currentTier={state.planTier}
            onSelectTier={(tier) => {
              setPlanTier(tier);
              showToast(
                tier === 'PRO_499'
                  ? 'All 15 Live Exams + AI Plan Unlocked! 🎉'
                  : '20-Yr PYQ Mastery Pass Unlocked! 🎉'
              );
            }}
            onClose={() => setPricingOpen(false)}
          />
        </Suspense>
      )}

      {profileOpen && (
        <ProfileDrawer
          state={state}
          onUpdateProfile={(updates) => {
            updateProfile(updates);
            showToast('Profile updated');
          }}
          onToggleTheme={toggleTheme}
          onOpenPricing={() => setPricingOpen(true)}
          onOpenOwnerPortal={() => {
            setProfileOpen(false);
            setOwnerPortalOpen(true);
          }}
          onResetDemo={() => {
            resetAllDemoData();
            setActivePractice(null);
            setActiveResult(null);
            setActiveTab('home');
          }}
          onClose={() => setProfileOpen(false)}
        />
      )}

      <RankPulseLoader
        visible={Boolean(loadingOverlay)}
        label={loadingOverlay?.label}
        sublabel={loadingOverlay?.sublabel}
      />

      {toast && (
        <div className="fixed bottom-20 md:bottom-6 left-1/2 -translate-x-1/2 z-50 px-4 py-2.5 rounded-full bg-[#0F172A] dark:bg-white text-white dark:text-[#0F172A] text-xs font-semibold shadow-sm whitespace-nowrap">
          {toast}
        </div>
      )}
    </>
    );
  };

  return (
    <>
      {renderAppContent()}
      {splashStage !== 'done' && (
        <RankPulseSplash
          stage={splashStage}
          onStartReveal={handleSplashStartReveal}
          onComplete={handleSplashComplete}
        />
      )}
    </>
  );
}

export default App;
