import React, { useEffect, useMemo, useRef, useState } from 'react';
import { AiStudyPlanView } from './components/AiStudyPlanView';
import { ChapterwisePyqsView } from './components/ChapterwisePyqsView';
import {
  BookmarksView,
  ExamStreamType,
  ExamSyllabusView,
  MyTestsHistoryView,
  PreparationTrackerView,
  SettingsView,
  TodaysProgressView,
} from './components/ExamGoalViews';
import { ExamHallView } from './components/ExamHallView';
import { ExamResultView } from './components/ExamResultView';
import { HomeDashboard } from './components/HomeDashboard';
import { LayoutShell } from './components/LayoutShell';
import { LiveExamsView } from './components/LiveExamsView';
import { LoginRequiredView } from './components/LoginRequiredView';
import { LoginView } from './components/LoginView';
import { OnboardingView } from './components/OnboardingView';
import { OwnerAdminPortal } from './components/OwnerAdminPortal';
import { PracticeSessionView } from './components/PracticeSessionView';
import { PricingModal } from './components/PricingModal';
import { ProfileDrawer } from './components/ProfileDrawer';
import { ProfileView } from './components/ProfileView';
import { PyqHubView } from './components/PyqHubView';
import { RankPulseLoader } from './components/RankPulseLoader';
import { MIXED_SETS } from './data/chapters';
import { LIVE_EXAMS } from './data/liveExams';
import { OfficialPaper } from './data/officialPapers';
import { getQuestionsForExam } from './data/officialPaperQuestions';
import { QUESTIONS } from './data/questions';
import { useAppStore } from './store/useAppStore';
import { ExamAttempt, LiveExamMeta, NavTab, Question, StudyTask } from './types';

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
    submitLiveExam,
    toggleTaskComplete,
    updateProfile,
    resetAllDemoData,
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
  const [activeSection, setActiveSection] = useState<
    'pyqs' | 'syllabus' | 'history' | 'bookmarks' | 'tracker' | 'today' | 'settings' | null
  >(null);
  const [showSplash, setShowSplash] = useState(true);
  const [loginSkipped, setLoginSkipped] = useState(false);

  useEffect(() => {
    const id = window.setTimeout(() => setShowSplash(false), 1250);
    return () => window.clearTimeout(id);
  }, []);

  const [activePractice, setActivePractice] = useState<{
    title: string;
    questions: Question[];
    initialIndex?: number;
  } | null>(null);
  const [activeExam, setActiveExam] = useState<LiveExamMeta | null>(null);
  const [activeExamQuestionsOverride, setActiveExamQuestionsOverride] = useState<Question[] | null>(null);
  const [activeResult, setActiveResult] = useState<ExamAttempt | null>(null);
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
  const mainRef = useRef<HTMLElement>(null);
  const savedScrollRef = useRef<number>(0);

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

  const openPracticeSession = (title: string, questions: Question[], initialIndex = 0) => {
    if (mainRef.current) {
      savedScrollRef.current = mainRef.current.scrollTop;
      mainRef.current.scrollTop = 0;
    }
    setActivePractice({ title, questions, initialIndex });
  };

  const closePracticeSession = () => {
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

  // Merge base questions and owner custom uploaded questions
  const allQuestions = useMemo(
    () => [...(state.ownerContent?.customQuestions ?? []), ...QUESTIONS],
    [state.ownerContent?.customQuestions]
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

  const liveExam = useMemo(
    () =>
      allLiveExams.find((e) => e.track === state.track && e.status === 'live') ||
      allLiveExams.find((e) => e.track === state.track),
    [allLiveExams, state.track]
  );

  const trackQuestions = useMemo(
    () => allQuestions.filter((q) => q.track === state.track),
    [allQuestions, state.track]
  );

  if (showSplash) {
    return (
      <div className="min-h-[100dvh] w-full bg-[#000000] text-white flex items-center justify-center p-6 select-none overflow-hidden">
        <h1 className="flex items-center justify-center font-display font-black text-5xl sm:text-6xl tracking-tight">
          <span className="inline-block text-white animate-word-pop-1">
            Rank
          </span>
          <span className="inline-block text-white animate-word-pop-2">
            Pulse
          </span>
        </h1>
      </div>
    );
  }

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
          showToast(`Welcome ${name}! ${track} workspace ready.`);
        }}
      />
    );
  }

  const handleStartMixedDrill = () => {
    setActiveResult(null);
    const subjects =
      state.track === 'NEET'
        ? (['Physics', 'Chemistry', 'Biology'] as const)
        : (['Physics', 'Chemistry', 'Mathematics'] as const);
    const mixed: Question[] = [];
    for (const sub of subjects) {
      mixed.push(...trackQuestions.filter((q) => q.subject === sub).slice(0, 4));
    }
    runWithLoader('Launching Mixed PYQ Drill', 'Building 12-question all-subject test...', () => {
      openPracticeSession(
        `${state.track} 20-Yr High-Yield Mixed Drill`,
        mixed.length > 0 ? mixed : trackQuestions.slice(0, 12)
      );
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
      `Preparing ${paper.isAdvanced ? 'IIT JEE Advanced' : 'NTA JEE Main'} CBT Hall...`,
      async () => {
        let loadedQuestions: Question[] | null = null;
        try {
          const folder = paper.isAdvanced ? 'jee_adv_pyqs_json' : 'jee_main_pyqs_json';
          const res = await fetch(`/${folder}/${paper.id}.json`);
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

  const handleExecutePlanTask = (task: StudyTask) => {
    if (task.actionType === 'mistake_drill') {
      const mQs = Object.values(state.mistakes)
        .sort((a, b) => b.lastAttemptedAt - a.lastAttemptedAt)
        .map((m) => trackQuestions.find((q) => q.id === m.questionId) ?? m.question)
        .filter((q): q is Question => Boolean(q))
        .filter((q) => q.track === state.track);
      openPracticeSession('Mistake Bank Recovery Drill', mQs.length ? mQs : trackQuestions.slice(0, 4));
      return;
    }

    if (task.actionType === 'booster_quiz') {
      openPracticeSession(`${state.track} Pre-Exam Mixed Booster`, trackQuestions.slice(0, 10));
      return;
    }

    // Weak Chapter PYQs
    const chQs = trackQuestions.filter((q) => q.chapterId === task.chapterId);
    openPracticeSession(
      `Targeted Repair: ${task.chapterName ?? 'High-Yield PYQs'}`,
      chQs.length ? chQs : trackQuestions.slice(0, 6)
    );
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

  return (
    <>
      <LayoutShell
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
          showToast(
            `Switched to ${s === 'NEET' ? 'NEET' : s === 'JEE_MAIN' ? 'JEE Main' : 'JEE Advanced'}`
          );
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
          <ExamResultView
            studentName={state.studentName}
            attempt={activeResult}
            examMeta={allLiveExams.find((e) => e.id === activeResult.examId)}
            onBack={closeResultView}
            onOpenStudyPlan={() => {
              setActiveResult(null);
              setActiveSection(null);
              setActiveTab('plan');
            }}
            onShowToast={showToast}
          />
        )}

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
          ) : activeSection === 'settings' ? (
            <SettingsView
              theme={state.theme}
              onToggleTheme={toggleTheme}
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
                  onStartExam={(exam) =>
                    runWithLoader('Entering Exam Hall', `${exam.title} · ${exam.totalMarks} Marks`, () =>
                      setActiveExam(exam)
                    )
                  }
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
                  onBack={() => setActiveTab('home')}
                  onStartExam={(exam) =>
                    runWithLoader('Entering Exam Hall', `${exam.title} · ${exam.totalMarks} Marks`, () =>
                      setActiveExam(exam)
                    )
                  }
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
                  onToggleTask={toggleTaskComplete}
                  onExecuteTask={handleExecutePlanTask}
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
                  onResetDemo={resetAllDemoData}
                  onShowToast={showToast}
                />
              )}
            </>
          )}
        </div>
      </LayoutShell>

      {/* Full-Screen Distraction-Free Practice Session Overlay (Matching Screenshot 1 Layout) */}
      {activePractice && (
        <div className="fixed inset-0 z-[70] h-[100dvh] w-screen overflow-hidden bg-[#070A0F] flex items-center justify-center p-0 sm:p-3 select-none">
          <div className="w-full max-w-[420px] h-full sm:h-[844px] sm:max-h-[92vh] bg-[#FAFAFB] dark:bg-[#0B0D10] text-[#0F172A] dark:text-[#F8FAFC] flex flex-col relative overflow-hidden sm:rounded-[44px] sm:border-[8px] sm:border-[#1E2533] sm:shadow-[0_0_60px_-15px_rgba(0,0,0,0.85)]">
            <PracticeSessionView
              title={activePractice.title}
              questions={activePractice.questions}
              initialIndex={activePractice.initialIndex}
              bookmarks={state.bookmarks}
              mistakes={state.mistakes}
              onToggleBookmark={toggleBookmark}
              onRecordAnswer={recordAnswer}
              onTagMistakeReason={tagMistakeReason}
              onExit={closePracticeSession}
            />
          </div>
        </div>
      )}

      {/* Full-Screen Distraction-Free Exam Hall Overlay (Preserves underlying page & scroll!) */}
      {activeExam && (
        <div className="fixed inset-0 z-[70] h-[100dvh] w-screen overflow-hidden bg-[#070A0F] flex items-center justify-center p-0 sm:p-3 select-none">
          <div className="w-full max-w-[420px] h-full sm:h-[844px] sm:max-h-[92vh] bg-[#FAFAFB] dark:bg-[#0B0D10] text-[#0F172A] dark:text-[#F8FAFC] flex flex-col relative overflow-hidden sm:rounded-[44px] sm:border-[8px] sm:border-[#1E2533] sm:shadow-[0_0_60px_-15px_rgba(0,0,0,0.85)]">
            <ExamHallView
              exam={activeExam}
              questions={
                activeExamQuestionsOverride && activeExamQuestionsOverride.length > 0
                  ? activeExamQuestionsOverride
                  : getQuestionsForExam(activeExam, allQuestions)
              }
              onFinishExam={(responses, spentMin) => {
                const currentExamQuestions =
                  activeExamQuestionsOverride && activeExamQuestionsOverride.length > 0
                    ? activeExamQuestionsOverride
                    : getQuestionsForExam(activeExam, allQuestions);
                const newAttempt = submitLiveExam(
                  activeExam.id,
                  activeExam.title,
                  activeExam.track,
                  currentExamQuestions,
                  responses,
                  spentMin
                );
                setActiveExam(null);
                setActiveExamQuestionsOverride(null);
                openResultView(newAttempt);
                showToast('Copy evaluated! Rank & 3-Day Plan updated.');
              }}
              onExitExam={() => {
                setActiveExam(null);
                setActiveExamQuestionsOverride(null);
              }}
            />
          </div>
        </div>
      )}

      {/* Owner / Admin Portal Modal */}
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

      {pricingOpen && (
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
}

export default App;
