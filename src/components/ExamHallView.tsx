import React, { useEffect, useMemo, useRef, useState } from 'react';
import {
  ArrowLeft,
  ArrowRight,
  Award,
  BookOpen,
  CheckCircle2,
  Clock,
  Delete,
  Eraser,
  FileSpreadsheet,
  Flag,
  LayoutGrid,
  ListChecks,
  Maximize2,
  Play,
  ShieldAlert,
  Sparkles,
  Target,
  X,
} from 'lucide-react';
import { LiveExamMeta, Question, Subject } from '../types';
import { AntiCheatReport, evaluateAntiCheatFlags } from '../utils/antiCheat';
import { extractExpectedUnit } from '../utils/numericalAnswer';
import { isOmrQuestion } from '../utils/omr';
import { useBackHandler } from '../lib/backNavigation';
import { MathText } from './MathText';

interface SyllabusSection {
  label?: string;
  topics: string[];
  rawLine: string;
}

function getSyllabusTheme(label?: string) {
  const key = (label || '').toLowerCase();
  if (key.includes('phy')) {
    return {
      card: 'bg-sky-500/[0.08] border-sky-500/20',
      badge: 'bg-sky-500/15 text-sky-700 dark:text-sky-300 border-sky-500/25',
      chip: 'bg-white/90 dark:bg-[#0B111C] text-sky-800 dark:text-sky-200 border-sky-500/25',
      dot: 'bg-sky-500',
    };
  }
  if (key.includes('chem')) {
    return {
      card: 'bg-violet-500/[0.08] border-violet-500/20',
      badge: 'bg-violet-500/15 text-violet-700 dark:text-violet-300 border-violet-500/25',
      chip: 'bg-white/90 dark:bg-[#0B111C] text-violet-800 dark:text-violet-200 border-violet-500/25',
      dot: 'bg-violet-500',
    };
  }
  if (key.includes('bio') || key.includes('bot') || key.includes('zoo')) {
    return {
      card: 'bg-emerald-500/[0.08] border-emerald-500/20',
      badge: 'bg-emerald-500/15 text-emerald-700 dark:text-emerald-300 border-emerald-500/25',
      chip: 'bg-white/90 dark:bg-[#0B111C] text-emerald-800 dark:text-emerald-200 border-emerald-500/25',
      dot: 'bg-emerald-500',
    };
  }
  if (key.includes('math')) {
    return {
      card: 'bg-amber-500/[0.08] border-amber-500/20',
      badge: 'bg-amber-500/15 text-amber-700 dark:text-amber-300 border-amber-500/25',
      chip: 'bg-white/90 dark:bg-[#0B111C] text-amber-800 dark:text-amber-200 border-amber-500/25',
      dot: 'bg-amber-500',
    };
  }
  return {
    card: 'bg-indigo-500/[0.07] border-indigo-500/20',
    badge: 'bg-indigo-500/15 text-indigo-700 dark:text-indigo-300 border-indigo-500/25',
    chip: 'bg-white/90 dark:bg-[#0B111C] text-indigo-800 dark:text-indigo-200 border-indigo-500/25',
    dot: 'bg-indigo-500',
  };
}

function parseExamSyllabus(raw?: string): SyllabusSection[] {
  const cleanRaw = String(raw || '').trim();
  if (!cleanRaw) return [];

  const splitLines = cleanRaw.includes('\n')
    ? cleanRaw.split(/\r?\n/)
    : cleanRaw.includes(';')
      ? cleanRaw.split(';')
      : [cleanRaw];

  const lines = splitLines
    .map((l) => l.replace(/^[-*•]\s+/, '').trim())
    .filter(Boolean);

  const labelRe =
    /^(Physics|Chemistry|Biology|Mathematics|Maths|Botany|Zoology|[A-Za-z][A-Za-z\s&-]{1,22})\s*[:\-–]\s*(.+)$/i;

  return lines.map((line) => {
    const m = line.match(labelRe);
    if (m) {
      const label = m[1].trim();
      const body = m[2].trim();
      const topics = body
        .split(',')
        .map((t) => t.trim())
        .filter(Boolean);
      return {
        label,
        topics: topics.length > 0 ? topics : [body],
        rawLine: line,
      };
    }

    const commaParts = line
      .split(',')
      .map((t) => t.trim())
      .filter(Boolean);
    if (lines.length === 1 && commaParts.length >= 3 && commaParts.every((p) => p.length <= 42)) {
      return {
        topics: commaParts,
        rawLine: line,
      };
    }

    return {
      topics: [],
      rawLine: line,
    };
  });
}

interface ExamHallViewProps {
  exam: LiveExamMeta;
  questions: Question[];
  timeFormat?: 'hms' | 'ms';
  proctored?: boolean;
  unitHints?: Record<string, string | null>;
  onFinishExam: (
    responses: Record<string, string | number>,
    timeSpentMin: number,
    antiCheat?: AntiCheatReport
  ) => void;
  onExitExam: () => void;
}

export const ExamHallView: React.FC<ExamHallViewProps> = ({
  exam,
  questions,
  timeFormat = 'hms',
  proctored = true,
  unitHints,
  onFinishExam,
  onExitExam,
}) => {
  const [currentIdx, setCurrentIdx] = useState(0);
  const [responses, setResponses] = useState<Record<string, string | number>>({});
  const [markedReview, setMarkedReview] = useState<Record<string, boolean>>({});
  const [visited, setVisited] = useState<Record<string, boolean>>(() =>
    questions[0] ? { [questions[0].id]: true } : {}
  );
  const [paletteOpen, setPaletteOpen] = useState(false);
  const [omrOpen, setOmrOpen] = useState(false);
  const [confirmOpen, setConfirmOpen] = useState(false);
  const [exitConfirmOpen, setExitConfirmOpen] = useState(false);
  const [evaluating, setEvaluating] = useState(false);
  const [evalStep, setEvalStep] = useState(1);
  const [fullscreenImg, setFullscreenImg] = useState<string | null>(null);
  const [failedImgs, setFailedImgs] = useState<Record<string, boolean>>({});
  const [hasStarted, setHasStarted] = useState(false);
  const hasStartedRef = useRef(false);
  const [tabSwitches, setTabSwitches] = useState(0);
  const [violationModalMsg, setViolationModalMsg] = useState<string | null>(null);
  const isExitingRef = useRef(false);
  const tabSwitchesRef = useRef(0);
  const devtoolsAttemptsRef = useRef(0);
  const autoSubmittedRef = useRef(false);
  const lastSwitchAtRef = useRef(0);
  const submittedOnceRef = useRef(false);

  useEffect(() => {
    window.history.pushState({ examHallGuard: true }, '');

    const handlePopState = () => {
      if (isExitingRef.current) return;
      if (!hasStartedRef.current) {
        isExitingRef.current = true;
        onExitExam();
        return;
      }
      setFullscreenImg((prev) => {
        window.history.pushState({ examHallGuard: true }, '');
        if (prev) return null;
        setExitConfirmOpen(true);
        return null;
      });
    };

    const handleHardwareBack = (e: Event) => {
      e.preventDefault();
      if (isExitingRef.current) return;
      if (!hasStartedRef.current) {
        isExitingRef.current = true;
        onExitExam();
        return;
      }
      setExitConfirmOpen(true);
    };

    window.addEventListener('popstate', handlePopState);
    document.addEventListener('backbutton', handleHardwareBack);

    return () => {
      window.removeEventListener('popstate', handlePopState);
      document.removeEventListener('backbutton', handleHardwareBack);
    };
  }, []);

  const handleConfirmedExit = () => {
    isExitingRef.current = true;
    setExitConfirmOpen(false);
    onExitExam();
  };

  useBackHandler(
    true,
    () => {
      if (isExitingRef.current) return false;
      if (fullscreenImg) {
        setFullscreenImg(null);
        return true;
      }
      if (violationModalMsg) {
        setViolationModalMsg(null);
        return true;
      }
      if (exitConfirmOpen) {
        setExitConfirmOpen(false);
        return true;
      }
      if (confirmOpen) {
        setConfirmOpen(false);
        return true;
      }
      if (paletteOpen) {
        setPaletteOpen(false);
        return true;
      }
      if (omrOpen) {
        setOmrOpen(false);
        return true;
      }
      if (!hasStartedRef.current) {
        handleConfirmedExit();
        return true;
      }
      setExitConfirmOpen(true);
      return true;
    },
    30
  );

  const totalSeconds = exam.durationMin * 60;
  const [secondsLeft, setSecondsLeft] = useState(totalSeconds);

  useEffect(() => {
    if (!hasStarted || evaluating) return;
    const id = window.setInterval(() => {
      setSecondsLeft((s) => (s > 0 ? s - 1 : 0));
    }, 1000);
    return () => window.clearInterval(id);
  }, [hasStarted, evaluating]);

  useEffect(() => {
    const q = questions[currentIdx];
    if (q) {
      setVisited((v) => (v[q.id] ? v : { ...v, [q.id]: true }));
    }
  }, [currentIdx, questions]);

  const subjects = useMemo<Subject[]>(() => {
    const present = Array.from(new Set(questions.map((q) => q.subject)));
    if (present.length === 1) return present;
    return exam.track === 'NEET'
      ? ['Physics', 'Chemistry', 'Biology']
      : ['Physics', 'Chemistry', 'Mathematics'];
  }, [exam.track, questions]);

  const subjectCounts = useMemo(() => {
    const map = new Map<Subject, number>();
    for (const q of questions) {
      map.set(q.subject, (map.get(q.subject) ?? 0) + 1);
    }
    return Array.from(map.entries()).map(([subject, count]) => ({ subject, count }));
  }, [questions]);

  const resolvedFullMarks = exam.totalMarks || questions.length * 4;

  const currentQ = questions[currentIdx];
  const expectedUnit = currentQ
    ? unitHints && currentQ.id in unitHints
      ? unitHints[currentQ.id]
      : extractExpectedUnit(currentQ.numericalAnswer)
    : null;
  const hrs = String(Math.floor(secondsLeft / 3600)).padStart(2, '0');
  const mins = String(Math.floor((secondsLeft % 3600) / 60)).padStart(2, '0');
  const secs = String(secondsLeft % 60).padStart(2, '0');

  const answeredCount = useMemo(
    () => questions.filter((q) => responses[q.id] !== undefined && responses[q.id] !== '').length,
    [questions, responses]
  );
  const reviewCount = useMemo(
    () => questions.filter((q) => markedReview[q.id]).length,
    [questions, markedReview]
  );

  const jumpToSubject = (subj: Subject) => {
    const idx = questions.findIndex((q) => q.subject === subj);
    if (idx !== -1) setCurrentIdx(idx);
  };

  const handleSelectOption = (qId: string, optIdx: number) => {
    setResponses((prev) => ({ ...prev, [qId]: optIdx }));
  };

  const handleClear = () => {
    if (!currentQ) return;
    setResponses((prev) => {
      const copy = { ...prev };
      delete copy[currentQ.id];
      return copy;
    });
  };

  const handleToggleMark = () => {
    if (!currentQ) return;
    setMarkedReview((prev) => ({ ...prev, [currentQ.id]: !prev[currentQ.id] }));
  };

  const handleSaveAndNext = () => {
    if (currentIdx < questions.length - 1) {
      setCurrentIdx((i) => i + 1);
    } else {
      setConfirmOpen(true);
    }
  };

  const handleConfirmSubmit = () => {
    if (submittedOnceRef.current) return;
    submittedOnceRef.current = true;
    setConfirmOpen(false);
    setViolationModalMsg(null);
    setEvaluating(true);
    setEvalStep(1);
  };

  useEffect(() => {
    if (!evaluating) return;
    const t1 = window.setTimeout(() => setEvalStep(2), 650);
    const t2 = window.setTimeout(() => handleViewResultNow(), 1100);
    return () => {
      window.clearTimeout(t1);
      window.clearTimeout(t2);
    };
  }, [evaluating]);

  useEffect(() => {
    if (hasStarted && secondsLeft === 0 && !evaluating) {
      autoSubmittedRef.current = true;
      handleConfirmSubmit();
    }
  }, [hasStarted, secondsLeft, evaluating]);

  useEffect(() => {
    if (!hasStarted || !proctored || evaluating) return;

    const recordTabSwitch = () => {
      if (isExitingRef.current || submittedOnceRef.current) return;
      const now = Date.now();
      if (now - lastSwitchAtRef.current < 1500) return;
      lastSwitchAtRef.current = now;
      const next = tabSwitchesRef.current + 1;
      tabSwitchesRef.current = next;
      setTabSwitches(next);
      if (next >= 3) {
        autoSubmittedRef.current = true;
        handleConfirmSubmit();
      } else {
        setViolationModalMsg(`Tab switch detected (${next}/3)`);
      }
    };

    const handleVisibility = () => {
      if (document.hidden) recordTabSwitch();
    };

    const handleBlur = () => {
      recordTabSwitch();
    };

    const blockClipboardOrMenu = (e: Event) => {
      e.preventDefault();
    };

    const handleKeyDown = (e: KeyboardEvent) => {
      const k = e.key.toLowerCase();
      const mod = e.ctrlKey || e.metaKey;
      const isDevShortcut =
        e.key === 'F12' ||
        e.key === 'PrintScreen' ||
        (mod && e.shiftKey && (k === 'i' || k === 'j' || k === 'c')) ||
        (mod && (k === 'u' || k === 'c' || k === 'p'));
      if (isDevShortcut) {
        e.preventDefault();
        devtoolsAttemptsRef.current += 1;
        setViolationModalMsg('Action blocked during exam');
      }
    };

    document.addEventListener('visibilitychange', handleVisibility);
    window.addEventListener('blur', handleBlur);
    document.addEventListener('copy', blockClipboardOrMenu);
    document.addEventListener('cut', blockClipboardOrMenu);
    document.addEventListener('contextmenu', blockClipboardOrMenu);
    document.addEventListener('keydown', handleKeyDown);

    return () => {
      document.removeEventListener('visibilitychange', handleVisibility);
      window.removeEventListener('blur', handleBlur);
      document.removeEventListener('copy', blockClipboardOrMenu);
      document.removeEventListener('cut', blockClipboardOrMenu);
      document.removeEventListener('contextmenu', blockClipboardOrMenu);
      document.removeEventListener('keydown', handleKeyDown);
    };
  }, [hasStarted, proctored, evaluating]);

  const handleViewResultNow = () => {
    const spentMin = Math.max(1, Math.round((totalSeconds - secondsLeft) / 60));
    const report = evaluateAntiCheatFlags(
      tabSwitchesRef.current,
      devtoolsAttemptsRef.current,
      questions.length,
      spentMin,
      0,
      autoSubmittedRef.current
    );
    onFinishExam(responses, spentMin, report);
  };

  // Post-Submit Clean Auto-Transition Screen
  if (evaluating) {
    const isReady = evalStep >= 2;
    const answeredCount = Object.keys(responses).length;
    return (
      <div className="min-h-screen bg-[#F8FAFC] dark:bg-[#0B0D10] text-[#0F172A] dark:text-[#F8FAFC] flex items-center justify-center p-6">
        <div className="w-full max-w-xs flex flex-col items-center text-center space-y-5">
          <div className="relative w-16 h-16 flex items-center justify-center">
            {isReady ? (
              <div className="w-16 h-16 rounded-full bg-emerald-500 text-white flex items-center justify-center shadow-lg shadow-emerald-500/25 transition-all duration-300 scale-100">
                <CheckCircle2 className="w-8 h-8" />
              </div>
            ) : (
              <>
                <div className="w-16 h-16 rounded-full border-[3px] border-blue-600/15 dark:border-blue-400/20 border-t-blue-600 dark:border-t-blue-400 animate-spin" />
                <div className="absolute inset-2 rounded-full bg-blue-50 dark:bg-blue-500/10 flex items-center justify-center">
                  <Sparkles className="w-5 h-5 text-blue-600 dark:text-blue-400" />
                </div>
              </>
            )}
          </div>

          <div className="space-y-1.5">
            <h2 className="font-display text-lg font-semibold tracking-tight text-slate-900 dark:text-white">
              {isReady ? 'Analysis ready!' : 'Preparing your analysis...'}
            </h2>
            <p className="text-xs text-slate-500 dark:text-slate-400">
              {answeredCount} of {questions.length} answered
            </p>
          </div>
        </div>
      </div>
    );
  }

  // Colourful Pre-Exam Instructions & Syllabus Briefing Screen
  if (!hasStarted) {
    const isNeetTrack = exam.track === 'NEET';
    const subjectPillStyle = (subj: Subject) => {
      if (subj === 'Physics') {
        return 'bg-sky-500/12 text-sky-700 dark:text-sky-300 border-sky-500/25';
      }
      if (subj === 'Chemistry') {
        return 'bg-violet-500/12 text-violet-700 dark:text-violet-300 border-violet-500/25';
      }
      if (subj === 'Biology') {
        return 'bg-emerald-500/12 text-emerald-700 dark:text-emerald-300 border-emerald-500/25';
      }
      return 'bg-amber-500/12 text-amber-700 dark:text-amber-300 border-amber-500/25';
    };

    return (
      <div className="h-full w-full bg-[#F8FAFC] dark:bg-[#090B10] text-[#0F172A] dark:text-[#F8FAFC] flex flex-col overflow-hidden select-none">
        {/* Sticky Glass Header */}
        <header className="shrink-0 h-14 px-3.5 bg-white/90 dark:bg-[#111622]/90 backdrop-blur-md border-b border-slate-200/80 dark:border-white/[0.08] flex items-center justify-between gap-2 z-20">
          <div className="flex items-center gap-2 min-w-0">
            <button
              type="button"
              onClick={handleConfirmedExit}
              aria-label="Back"
              className="p-1.5 -ml-1 rounded-xl text-slate-700 dark:text-slate-200 hover:bg-slate-200/70 dark:hover:bg-white/10 active:scale-95 transition-all shrink-0"
            >
              <ArrowLeft className="w-5 h-5" />
            </button>
            <h1 className="font-display font-extrabold text-sm sm:text-base truncate">
              Exam Instructions
            </h1>
          </div>

          <span
            className={`px-2.5 py-1 rounded-full text-[11px] font-bold shrink-0 border ${
              isNeetTrack
                ? 'bg-emerald-500/10 text-emerald-600 dark:text-emerald-300 border-emerald-500/25'
                : 'bg-indigo-500/10 text-indigo-600 dark:text-indigo-300 border-indigo-500/25'
            }`}
          >
            {isNeetTrack ? 'NEET UG' : 'JEE Main'}
          </span>
        </header>

        {/* Scrollable Content */}
        <div className="flex-1 overflow-y-auto px-3.5 py-4 pb-6">
          <div className="w-full space-y-4">
            {/* 1. Colourful Jewel Hero Card */}
            <section
              className={`relative overflow-hidden rounded-[22px] p-5 text-white border border-white/15 shadow-xl space-y-2.5 ${
                isNeetTrack
                  ? 'bg-gradient-to-br from-[#062B23] via-[#0B2230] to-[#0F172A] shadow-emerald-950/25'
                  : 'bg-gradient-to-br from-[#1E1B4B] via-[#172554] to-[#0F172A] shadow-indigo-950/25'
              }`}
            >
              <div
                aria-hidden="true"
                className={`pointer-events-none absolute -top-12 -right-12 w-40 h-40 rounded-full blur-2xl ${
                  isNeetTrack ? 'bg-emerald-400/25' : 'bg-violet-400/30'
                }`}
              />
              <div
                aria-hidden="true"
                className={`pointer-events-none absolute -bottom-14 -left-10 w-36 h-36 rounded-full blur-2xl ${
                  isNeetTrack ? 'bg-cyan-400/20' : 'bg-sky-400/20'
                }`}
              />

              <div className="relative inline-flex items-center gap-1.5 px-2.5 py-1 rounded-full bg-white/10 border border-white/15 text-[10px] font-bold text-slate-100">
                <Sparkles className="w-3 h-3 text-amber-300 shrink-0" />
                <span>{exam.dateLabel || exam.gapLabel || 'CBT Live Mode'}</span>
              </div>

              <h2 className="relative font-display font-extrabold text-lg sm:text-xl leading-snug text-white">
                {exam.title}
              </h2>

              <p className="relative text-xs text-slate-300 font-medium">
                Official NTA CBT Pattern · Instant Rank &amp; Analysis
              </p>
            </section>

            {/* 2. 4 Colourful Stat Tiles */}
            <section className="grid grid-cols-2 gap-2.5">
              <div className="p-3.5 rounded-2xl bg-sky-500/10 dark:bg-sky-500/15 border border-sky-500/25 space-y-1">
                <div className="inline-flex items-center gap-1.5 text-[11px] font-bold text-sky-700 dark:text-sky-300">
                  <Clock className="w-3.5 h-3.5 shrink-0" />
                  <span>Time</span>
                </div>
                <div className="font-mono font-extrabold text-base text-[#0F172A] dark:text-white tabular-nums">
                  {exam.durationMin} Mins
                </div>
              </div>

              <div className="p-3.5 rounded-2xl bg-amber-500/10 dark:bg-amber-500/15 border border-amber-500/25 space-y-1">
                <div className="inline-flex items-center gap-1.5 text-[11px] font-bold text-amber-700 dark:text-amber-300">
                  <Award className="w-3.5 h-3.5 shrink-0" />
                  <span>Full Marks</span>
                </div>
                <div className="font-mono font-extrabold text-base text-[#0F172A] dark:text-white tabular-nums">
                  {resolvedFullMarks} Marks
                </div>
              </div>

              <div className="p-3.5 rounded-2xl bg-violet-500/10 dark:bg-violet-500/15 border border-violet-500/25 space-y-1">
                <div className="inline-flex items-center gap-1.5 text-[11px] font-bold text-violet-700 dark:text-violet-300">
                  <ListChecks className="w-3.5 h-3.5 shrink-0" />
                  <span>Total Qs</span>
                </div>
                <div className="font-mono font-extrabold text-base text-[#0F172A] dark:text-white tabular-nums">
                  {questions.length} Qs
                </div>
              </div>

              <div className="p-3.5 rounded-2xl bg-emerald-500/10 dark:bg-emerald-500/15 border border-emerald-500/25 space-y-1">
                <div className="inline-flex items-center gap-1.5 text-[11px] font-bold text-emerald-700 dark:text-emerald-300">
                  <Target className="w-3.5 h-3.5 shrink-0" />
                  <span>Marking</span>
                </div>
                <div className="font-mono font-extrabold text-base text-[#0F172A] dark:text-white tabular-nums">
                  +4 / -1
                </div>
              </div>
            </section>

            {/* 3. Subject-Wise Breakdown Pills */}
            {subjectCounts.length > 0 && (
              <section className="p-3.5 rounded-2xl bg-white dark:bg-[#121620] border border-slate-200/80 dark:border-white/[0.08] shadow-sm space-y-2">
                <div className="text-[11px] font-bold uppercase tracking-wider text-[#64748B] dark:text-slate-400">
                  Subject Distribution
                </div>
                <div className="flex flex-wrap gap-2">
                  {subjectCounts.map((item) => (
                    <span
                      key={item.subject}
                      className={`px-3 py-1.5 rounded-xl border text-xs font-bold ${subjectPillStyle(item.subject)}`}
                    >
                      {item.subject} · {item.count} Qs
                    </span>
                  ))}
                </div>
              </section>
            )}

            {/* 4. Exam Instructions Card */}
            <section className="p-4 rounded-2xl bg-white dark:bg-[#121620] border border-slate-200/80 dark:border-white/[0.08] shadow-sm space-y-3">
              <div className="flex items-center gap-2">
                <div className="w-7 h-7 rounded-lg bg-indigo-500/10 text-indigo-600 dark:text-indigo-400 flex items-center justify-center shrink-0">
                  <ListChecks className="w-4 h-4" />
                </div>
                <h3 className="font-display font-bold text-sm text-[#0F172A] dark:text-white">
                  Important Exam Instructions
                </h3>
              </div>

              <div className="space-y-2.5 text-xs leading-relaxed text-[#334155] dark:text-slate-300">
                <div className="flex items-start gap-2.5 p-2.5 rounded-xl bg-emerald-500/[0.07] border border-emerald-500/15">
                  <Target className="w-4 h-4 text-emerald-500 shrink-0 mt-0.5" />
                  <span>
                    <strong className="text-[#0F172A] dark:text-white">Marking Scheme:</strong>{' '}
                    Correct answer gets <strong className="text-emerald-600 dark:text-emerald-400">+4 marks</strong>,
                    wrong MCQ gets <strong className="text-rose-500">-1 mark</strong>, and unattempted carries{' '}
                    <strong>0 marks</strong>.
                  </span>
                </div>

                <div className="flex items-start gap-2.5 p-2.5 rounded-xl bg-sky-500/[0.07] border border-sky-500/15">
                  <Clock className="w-4 h-4 text-sky-500 shrink-0 mt-0.5" />
                  <span>
                    <strong className="text-[#0F172A] dark:text-white">Timer &amp; Auto-Submit:</strong>{' '}
                    Countdown ({exam.durationMin} mins) starts only after tapping <strong>Start Exam Now</strong> and
                    auto-submits when it hits <span className="font-mono font-bold">00:00:00</span>.
                  </span>
                </div>

                <div className="flex items-start gap-2.5 p-2.5 rounded-xl bg-violet-500/[0.07] border border-violet-500/15">
                  <LayoutGrid className="w-4 h-4 text-violet-500 shrink-0 mt-0.5" />
                  <div className="space-y-1">
                    <div>
                      <strong className="text-[#0F172A] dark:text-white">Question Palette Guide:</strong>
                    </div>
                    <div className="flex flex-wrap items-center gap-x-3 gap-y-1 text-[11px] font-semibold">
                      <span className="inline-flex items-center gap-1.5">
                        <span className="w-2.5 h-2.5 rounded-full bg-emerald-500" />
                        Answered
                      </span>
                      <span className="inline-flex items-center gap-1.5">
                        <span className="w-2.5 h-2.5 rounded-full bg-violet-500" />
                        Marked for Review
                      </span>
                      <span className="inline-flex items-center gap-1.5">
                        <span className="w-2.5 h-2.5 rounded-full bg-slate-400" />
                        Not Visited
                      </span>
                    </div>
                  </div>
                </div>

                {proctored && (
                  <div className="flex items-start gap-2.5 p-2.5 rounded-xl bg-rose-500/[0.08] border border-rose-500/20">
                    <ShieldAlert className="w-4 h-4 text-rose-500 shrink-0 mt-0.5" />
                    <span>
                      <strong className="text-[#0F172A] dark:text-white">Fair-Play Proctoring Active:</strong>{' '}
                      Tab-switching &amp; DevTools are monitored during the exam. 3 tab switches will auto-submit your paper.
                    </span>
                  </div>
                )}
              </div>
            </section>

            {/* 5. Exam Syllabus Card (Bottom Section right above Start CTA) */}
            <section className="p-4 rounded-2xl bg-gradient-to-br from-amber-500/[0.08] via-white to-orange-500/[0.06] dark:from-amber-500/10 dark:via-[#121620] dark:to-orange-500/10 border border-amber-500/25 shadow-sm space-y-3">
              <div className="flex items-center justify-between gap-2">
                <div className="flex items-center gap-2">
                  <div className="w-7 h-7 rounded-lg bg-amber-500/15 text-amber-600 dark:text-amber-400 flex items-center justify-center shrink-0">
                    <BookOpen className="w-4 h-4" />
                  </div>
                  <h3 className="font-display font-bold text-sm text-[#0F172A] dark:text-white">
                    Exam Syllabus
                  </h3>
                </div>
                <span className="px-2 py-0.5 rounded-full bg-amber-500/15 text-amber-700 dark:text-amber-300 border border-amber-500/25 text-[10px] font-bold">
                  {exam.track === 'NEET' ? 'NCERT Blueprint' : 'NTA Syllabus'}
                </span>
              </div>

              {(() => {
                const sections = parseExamSyllabus(exam.syllabus);
                if (sections.length === 0) {
                  return (
                    <div className="p-3 rounded-xl bg-white/80 dark:bg-[#0D111A] border border-amber-500/20 text-xs font-medium text-[#334155] dark:text-slate-200">
                      Full Syllabus · NTA Pattern
                    </div>
                  );
                }
                return (
                  <div className="space-y-2.5">
                    {sections.map((sec, sIdx) => {
                      const theme = getSyllabusTheme(sec.label);
                      if (sec.label) {
                        return (
                          <div
                            key={sIdx}
                            className={`p-3 rounded-xl border space-y-2 ${theme.card}`}
                          >
                            <span
                              className={`inline-flex items-center gap-1.5 px-2.5 py-0.5 rounded-lg border text-[11px] font-bold ${theme.badge}`}
                            >
                              <span className={`w-1.5 h-1.5 rounded-full ${theme.dot}`} />
                              {sec.label}
                            </span>
                            <div className="flex flex-wrap gap-1.5">
                              {sec.topics.map((topic, tIdx) => (
                                <span
                                  key={tIdx}
                                  className={`px-2.5 py-1 rounded-lg border text-[11px] font-semibold leading-snug ${theme.chip}`}
                                >
                                  {topic}
                                </span>
                              ))}
                            </div>
                          </div>
                        );
                      }

                      if (sec.topics.length >= 3) {
                        return (
                          <div key={sIdx} className="flex flex-wrap gap-1.5">
                            {sec.topics.map((topic, tIdx) => (
                              <span
                                key={tIdx}
                                className="px-2.5 py-1 rounded-lg bg-white/90 dark:bg-[#0B111C] border border-amber-500/25 text-[11px] font-semibold text-[#1E293B] dark:text-slate-200"
                              >
                                {topic}
                              </span>
                            ))}
                          </div>
                        );
                      }

                      return (
                        <div
                          key={sIdx}
                          className="flex items-start gap-2.5 p-2.5 rounded-xl bg-white/80 dark:bg-[#0D111A] border border-amber-500/20 text-xs text-[#334155] dark:text-slate-200 font-medium leading-relaxed"
                        >
                          <span className="w-2 h-2 rounded-full bg-amber-500 shrink-0 mt-1.5" />
                          <span>{sec.rawLine}</span>
                        </div>
                      );
                    })}
                  </div>
                );
              })()}
            </section>
          </div>
        </div>

        {/* Sticky Bottom Start CTA Bar */}
        <div className="shrink-0 px-4 py-3 bg-white/95 dark:bg-[#111622]/95 backdrop-blur-md border-t border-slate-200/80 dark:border-white/[0.08] z-20">
          <div className="max-w-xl mx-auto">
            <button
              type="button"
              disabled={questions.length === 0}
              onClick={() => {
                hasStartedRef.current = true;
                setHasStarted(true);
              }}
              className={`w-full h-12 rounded-2xl text-white font-display font-extrabold text-sm inline-flex items-center justify-center gap-2 shadow-lg active:scale-[0.99] transition-all disabled:opacity-50 ${
                isNeetTrack
                  ? 'bg-gradient-to-r from-emerald-500 via-teal-500 to-cyan-500 shadow-emerald-500/25 hover:brightness-105'
                  : 'bg-gradient-to-r from-indigo-600 via-violet-600 to-blue-600 shadow-indigo-500/25 hover:brightness-105'
              }`}
            >
              <Play className="w-4 h-4 fill-current shrink-0" />
              <span>Start Exam Now</span>
              <ArrowRight className="w-4 h-4 shrink-0" />
            </button>
          </div>
        </div>
      </div>
    );
  }

  if (!currentQ) return null;

  return (
    <div className="h-full w-full bg-[#FAFAFB] dark:bg-[#0B0D10] text-[#0F172A] dark:text-[#F8FAFC] flex flex-col relative overflow-hidden select-none">
      {/* Slim Exam Hall Top Bar */}
      <header className="shrink-0 h-14 px-3 sm:px-5 bg-white dark:bg-[#14181F] border-b border-[#E5E7EB] dark:border-[#222834] flex items-center justify-between gap-2 z-20">
        <div className="flex items-center gap-1.5 shrink-0">
          <div className="inline-flex items-center gap-1.5 px-2.5 py-1 rounded-lg bg-[#FAFAFB] dark:bg-[#0B0D10] border border-[#E5E7EB] dark:border-[#222834] font-mono text-xs font-bold tabular-nums shrink-0">
            <Clock className="w-3.5 h-3.5 text-accent" />
            <span>
              {timeFormat === 'ms'
                ? `${String(Math.floor(secondsLeft / 60)).padStart(2, '0')}:${secs}`
                : `${hrs}:${mins}:${secs}`}
            </span>
          </div>
          {proctored && tabSwitches > 0 && (
            <span
              className={`inline-flex items-center gap-1 px-2 py-1 rounded-lg text-[11px] font-mono font-bold border ${
                tabSwitches >= 2
                  ? 'bg-rose-500/15 border-rose-500/40 text-rose-500'
                  : 'bg-amber-500/15 border-amber-500/40 text-amber-500'
              }`}
            >
              <ShieldAlert className="w-3 h-3" />
              {tabSwitches}/3
            </span>
          )}
        </div>

        <div className="flex items-center gap-1.5 sm:gap-2 shrink-0">
          {exam.track === 'NEET' && (
            <button
              type="button"
              onClick={() => setOmrOpen(true)}
              className="inline-flex items-center gap-1 px-2.5 py-1.5 rounded-lg border border-accent bg-accent-soft text-accent text-xs font-semibold whitespace-nowrap"
            >
              <FileSpreadsheet className="w-3.5 h-3.5 shrink-0" />
              <span>OMR</span>
            </button>
          )}

          <button
            type="button"
            onClick={() => setPaletteOpen(true)}
            className="inline-flex items-center gap-1 px-2.5 py-1.5 rounded-lg border border-[#E5E7EB] dark:border-[#222834] text-xs font-semibold whitespace-nowrap"
          >
            <LayoutGrid className="w-3.5 h-3.5 shrink-0" />
            <span className="font-mono tabular-nums">
              {currentIdx + 1}/{questions.length}
            </span>
          </button>

          <button
            type="button"
            onClick={() => setConfirmOpen(true)}
            className="px-3 py-1.5 rounded-lg bg-accent hover:bg-accent-hover text-white text-xs font-semibold whitespace-nowrap"
          >
            Submit
          </button>
        </div>
      </header>

      {/* Main Question Area */}
      <main className="flex-1 w-full overflow-y-auto overscroll-contain px-3.5 py-4 pb-24">
        <div className="p-5 sm:p-7 rounded-2xl bg-white dark:bg-[#14181F] border border-[#E5E7EB] dark:border-[#222834] space-y-5">
          <div className="flex items-center justify-between text-xs text-[#64748B]">
            <div className="flex items-center gap-2 flex-wrap">
              <span className="font-mono font-bold text-[#0F172A] dark:text-white">
                Question {currentIdx + 1}
              </span>
              <span className="px-2 py-0.5 rounded bg-slate-100 dark:bg-[#1E293B] text-[#0F172A] dark:text-slate-200 font-semibold text-[11px]">
                {currentQ.subject === 'Chemistry'
                  ? 'Chem'
                  : currentQ.subject === 'Physics'
                    ? 'Phy'
                    : currentQ.subject === 'Biology'
                      ? 'Bio'
                      : 'Math'}
              </span>
              <span>· {currentQ.format}</span>
              {currentQ.yearTag && (
                <span className="px-2 py-0.5 rounded bg-accent-soft text-accent font-mono text-[10px] font-bold">
                  {currentQ.yearTag}
                </span>
              )}
            </div>
            <button
              type="button"
              onClick={handleToggleMark}
              aria-label={markedReview[currentQ.id] ? 'Unmark for review' : 'Mark for review'}
              title={markedReview[currentQ.id] ? 'Marked for Review' : 'Mark for Review'}
              className={`w-8 h-8 rounded-lg border flex items-center justify-center transition-all shrink-0 ${
                markedReview[currentQ.id]
                  ? 'bg-violet-500/15 border-violet-500/40 text-violet-600 dark:text-violet-400'
                  : 'border-[#E5E7EB] dark:border-[#222834] text-[#64748B] hover:text-violet-500 hover:border-violet-500/30'
              }`}
            >
              <Flag className={`w-4 h-4 ${markedReview[currentQ.id] ? 'fill-current' : ''}`} />
            </button>
          </div>

          {currentQ.promptImage && !failedImgs[currentQ.promptImage] ? (
            <div className="relative rounded-xl overflow-hidden bg-white p-3 pb-10 border border-[#E5E7EB] dark:border-[#222834] shadow-sm group">
              <img
                src={encodeURI(currentQ.promptImage)}
                alt={`Question ${currentIdx + 1}`}
                onClick={() => setFullscreenImg(encodeURI(currentQ.promptImage!))}
                onError={() => setFailedImgs((prev) => ({ ...prev, [currentQ.promptImage!]: true }))}
                className="w-full h-auto max-h-[360px] object-contain mx-auto select-none cursor-zoom-in"
                draggable={false}
              />
              <button
                type="button"
                onClick={() => setFullscreenImg(encodeURI(currentQ.promptImage!))}
                aria-label="Open image in full screen"
                title="Full Screen Zoom"
                className="absolute bottom-2 right-2 w-8 h-8 rounded-lg bg-slate-900/80 hover:bg-slate-900 text-white backdrop-blur-sm flex items-center justify-center shadow-md ring-1 ring-white/20 active:scale-95 transition-all"
              >
                <Maximize2 className="w-4 h-4" />
              </button>
            </div>
          ) : (
            <div className="text-[16px] sm:text-[17px] leading-[1.65] font-medium whitespace-pre-line">
              <MathText text={currentQ.prompt} />
            </div>
          )}

          {currentQ.format === 'Numerical' || !currentQ.options || currentQ.options.length === 0 ? (
            <div className="space-y-2.5 pt-2">
              <label
                htmlFor="exam-answer-typing-box"
                className="block text-xs font-semibold text-[#64748B]"
              >
                Apna Answer Type Karein:
              </label>
              <div className="relative">
                <input
                  id="exam-answer-typing-box"
                  type="text"
                  value={String(responses[currentQ.id] ?? '')}
                  onChange={(e) => {
                    const val = e.target.value;
                    if (val === '') {
                      handleClear();
                    } else {
                      setResponses((r) => ({ ...r, [currentQ.id]: val }));
                    }
                  }}
                  placeholder="Type your answer here..."
                  className={`w-full px-4 py-3.5 ${
                    expectedUnit ? 'pr-28' : 'pr-16'
                  } rounded-xl bg-[#FAFAFB] dark:bg-[#0B0D10] border-2 border-[#E5E7EB] dark:border-[#222834] focus:border-accent focus:outline-none font-mono text-base font-bold tracking-wide text-[#0F172A] dark:text-white placeholder:font-sans placeholder:font-normal placeholder:text-sm placeholder:text-[#64748B] transition-colors`}
                  autoComplete="off"
                />
                <div className="absolute right-2.5 top-1/2 -translate-y-1/2 flex items-center gap-1.5">
                  {responses[currentQ.id] !== undefined && responses[currentQ.id] !== '' && (
                    <button
                      type="button"
                      onClick={handleClear}
                      className="px-2 py-1 rounded-md border border-[#E5E7EB] dark:border-[#222834] text-[11px] font-semibold text-[#64748B] hover:text-rose-500"
                    >
                      Clear
                    </button>
                  )}
                  {expectedUnit && (
                    <span className="px-2.5 py-1 rounded-lg bg-slate-100 dark:bg-white/10 border border-slate-200 dark:border-white/15 font-mono text-xs font-bold text-slate-600 dark:text-slate-300 select-none">
                      {expectedUnit}
                    </span>
                  )}
                </div>
              </div>
            </div>
          ) : (
            <div className="space-y-2.5">
              {(['A', 'B', 'C', 'D'] as const).map((letter, idx) => {
                const optText = currentQ.options?.[idx] || '';
                const optImg = currentQ.optionImages?.[idx];
                const selected = responses[currentQ.id] === idx;
                return (
                  <div
                    key={letter}
                    role="button"
                    tabIndex={0}
                    onClick={() => handleSelectOption(currentQ.id, idx)}
                    onKeyDown={(e) => {
                      if (e.key === 'Enter' || e.key === ' ') {
                        e.preventDefault();
                        handleSelectOption(currentQ.id, idx);
                      }
                    }}
                    className={`w-full text-left p-3.5 sm:p-4 rounded-xl border flex items-center gap-3.5 transition-all cursor-pointer ${
                      selected
                        ? 'border-accent-solid bg-accent-soft'
                        : 'border-[#E5E7EB] dark:border-[#222834] bg-[#FAFAFB] dark:bg-[#0B0D10] hover:border-accent-solid'
                    }`}
                  >
                    <span
                      className={`w-7 h-7 rounded-lg font-mono text-xs font-bold flex items-center justify-center shrink-0 border ${
                        selected
                          ? 'bg-accent text-white border-transparent'
                          : 'bg-white dark:bg-[#14181F] border-[#E5E7EB] dark:border-[#222834]'
                      }`}
                    >
                      {letter}
                    </span>
                    {optImg && !failedImgs[optImg] ? (
                      <div className="flex-1 min-w-0 bg-white rounded-lg px-2.5 py-1.5 border border-slate-200/80 flex items-center justify-between gap-2">
                        <img
                          src={encodeURI(optImg)}
                          alt={`Option ${letter}`}
                          onError={() => setFailedImgs((prev) => ({ ...prev, [optImg]: true }))}
                          className="max-h-20 min-w-0 w-auto object-contain select-none"
                          draggable={false}
                        />
                        <button
                          type="button"
                          onClick={(e) => {
                            e.stopPropagation();
                            setFullscreenImg(encodeURI(optImg));
                          }}
                          aria-label={`Open Option ${letter} in full screen`}
                          title="Full Screen Zoom"
                          className="shrink-0 w-8 h-8 rounded-lg bg-slate-900/80 hover:bg-slate-900 text-white flex items-center justify-center shadow-sm active:scale-95 transition-all"
                        >
                          <Maximize2 className="w-3.5 h-3.5" />
                        </button>
                      </div>
                    ) : (
                      <span className="text-[15px] leading-relaxed">
                        <MathText text={optText} />
                      </span>
                    )}
                  </div>
                );
              })}
            </div>
          )}
        </div>
      </main>

      {/* Bottom Sticky Exam Bar */}
      <footer className="absolute bottom-0 inset-x-0 z-20 h-16 px-3.5 bg-white dark:bg-[#14181F] border-t border-[#E5E7EB] dark:border-[#222834] flex items-center justify-between gap-2.5">
        <button
          type="button"
          onClick={handleClear}
          aria-label="Clear Response"
          title="Clear Response"
          className="w-10 h-10 rounded-xl border border-[#E5E7EB] dark:border-[#222834] text-[#64748B] hover:text-[#0F172A] dark:hover:text-white flex items-center justify-center shrink-0 transition-colors"
        >
          <Eraser className="w-4 h-4" />
        </button>

        <div className="flex items-center gap-2 flex-1 justify-end">
          <button
            type="button"
            disabled={currentIdx === 0}
            onClick={() => setCurrentIdx((i) => Math.max(0, i - 1))}
            className="h-10 px-4 rounded-xl border border-[#E5E7EB] dark:border-[#222834] text-xs font-semibold whitespace-nowrap shrink-0 disabled:opacity-40 hover:bg-slate-50 dark:hover:bg-[#1A2029] transition-colors"
          >
            Prev
          </button>
          <button
            type="button"
            onClick={handleSaveAndNext}
            className="h-10 px-5 rounded-xl bg-accent hover:bg-accent-hover text-white text-xs sm:text-sm font-semibold whitespace-nowrap inline-flex items-center justify-center flex-1 sm:flex-initial transition-colors shadow-sm"
          >
            {currentIdx < questions.length - 1 ? 'Save & Next →' : 'Review & Submit →'}
          </button>
        </div>
      </footer>

      {/* NTA Palette Drawer */}
      {paletteOpen && (
        <div
          className="fixed inset-0 z-40 bg-black/50 flex justify-end"
          onClick={() => setPaletteOpen(false)}
        >
          <div
            className="w-80 max-w-full bg-white dark:bg-[#14181F] h-full p-5 flex flex-col border-l border-[#E5E7EB] dark:border-[#222834] overflow-hidden"
            onClick={(e) => e.stopPropagation()}
          >
            <div className="shrink-0">
              <div className="flex items-center justify-between mb-4">
                <h3 className="font-display font-bold text-base">NTA Question Palette</h3>
                <button type="button" onClick={() => setPaletteOpen(false)}>
                  <X className="w-5 h-5 text-[#64748B]" />
                </button>
              </div>

              {/* Legend */}
              <div className="grid grid-cols-2 gap-2 text-[11px] mb-4">
                <div className="flex items-center gap-1.5">
                  <span className="w-3 h-3 rounded bg-emerald-500" /> Answered ({answeredCount})
                </div>
                <div className="flex items-center gap-1.5">
                  <span className="w-3 h-3 rounded bg-violet-500" /> Review ({reviewCount})
                </div>
                <div className="flex items-center gap-1.5">
                  <span className="w-3 h-3 rounded bg-rose-500" /> Not Answered
                </div>
                <div className="flex items-center gap-1.5">
                  <span className="w-3 h-3 rounded bg-[#E5E7EB] dark:bg-[#222834]" /> Not Visited
                </div>
              </div>
            </div>

            <div className="flex-1 min-h-0 overflow-y-auto overscroll-contain pr-1 py-1">
              <div className="grid grid-cols-4 gap-2.5">
                {questions.map((q, idx) => {
                  const hasAns = responses[q.id] !== undefined && responses[q.id] !== '';
                  const isRev = markedReview[q.id];
                  const isVis = visited[q.id];

                  let cls = 'bg-[#FAFAFB] dark:bg-[#0B0D10] text-[#64748B] border-[#E5E7EB] dark:border-[#222834]';
                  if (isRev) cls = 'bg-violet-500 text-white border-transparent';
                  else if (hasAns) cls = 'bg-emerald-500 text-white border-transparent';
                  else if (isVis) cls = 'bg-rose-500 text-white border-transparent';

                  return (
                    <button
                      key={q.id}
                      type="button"
                      onClick={() => {
                        setCurrentIdx(idx);
                        setPaletteOpen(false);
                      }}
                      className={`h-10 rounded-xl border font-mono text-xs font-bold ${cls} ${
                        currentIdx === idx ? 'ring-2 ring-offset-2 ring-accent' : ''
                      }`}
                    >
                      {idx + 1}
                    </button>
                  );
                })}
              </div>
            </div>

            <button
              type="button"
              onClick={() => {
                setPaletteOpen(false);
                setConfirmOpen(true);
              }}
              className="shrink-0 mt-4 w-full py-3 rounded-xl bg-accent hover:bg-accent-hover text-white text-sm font-semibold transition-colors"
            >
              Submit Exam
            </button>
          </div>
        </div>
      )}

      {/* Interactive Digital OMR Bubble Sheet Drawer (NEET Track) */}
      {omrOpen && (
        <div className="fixed inset-0 z-40 bg-black/50 flex justify-end">
          <div className="w-80 max-w-full bg-white dark:bg-[#14181F] h-full p-5 flex flex-col border-l border-[#E5E7EB] dark:border-[#222834]">
            <div className="flex items-center justify-between mb-2">
              <div>
                <h3 className="font-display font-bold text-base">Digital OMR Sheet</h3>
                <p className="text-[11px] text-[#64748B]">Real NEET bubble filling simulator</p>
              </div>
              <button type="button" onClick={() => setOmrOpen(false)}>
                <X className="w-5 h-5 text-[#64748B]" />
              </button>
            </div>

            <div className="flex-1 overflow-y-auto divide-y divide-[#E5E7EB] dark:divide-[#222834] mt-3">
              {questions.some(isOmrQuestion) ? (
                questions.map((q, idx) => {
                  if (!isOmrQuestion(q)) return null;
                  const chosen = responses[q.id];
                  return (
                    <div key={q.id} className="py-2.5 flex items-center justify-between">
                      <button
                        type="button"
                        onClick={() => {
                          setCurrentIdx(idx);
                          setOmrOpen(false);
                        }}
                        className="font-mono text-xs font-bold w-8 text-left hover:text-accent"
                      >
                        Q.{idx + 1}
                      </button>
                      <div className="flex items-center gap-2.5">
                        {['A', 'B', 'C', 'D'].map((lbl, optIdx) => {
                          const filled = chosen === optIdx;
                          return (
                            <button
                              key={lbl}
                              type="button"
                              onClick={() => handleSelectOption(q.id, optIdx)}
                              className={`w-8 h-8 rounded-full font-mono text-xs font-bold border-2 transition-all ${
                                filled
                                  ? 'bg-[#0F172A] dark:bg-emerald-500 text-white border-[#0F172A] dark:border-emerald-500'
                                  : 'border-[#CBD5E1] dark:border-[#334155] text-[#64748B] hover:border-accent-solid'
                              }`}
                            >
                              {lbl}
                            </button>
                          );
                        })}
                      </div>
                    </div>
                  );
                })
              ) : (
                <div className="py-10 text-center text-xs text-[#64748B]">
                  Is exam mein koi MCQ option-based question nahi hai.
                </div>
              )}
            </div>
          </div>
        </div>
      )}

      {/* Submit Confirmation Modal */}
      {confirmOpen && (
        <div className="fixed inset-0 z-50 bg-black/50 flex items-center justify-center p-4">
          <div className="w-full max-w-sm p-6 rounded-2xl bg-white dark:bg-[#14181F] border border-[#E5E7EB] dark:border-[#222834] space-y-5">
            <div>
              <h3 className="font-display font-bold text-lg">Final Exam Submit Karein?</h3>
              <p className="text-xs text-[#64748B] mt-1">
                Submit ke baad AI aur Mentor tumhara All-India Rank aur 3-Day Study Plan generate karenge.
              </p>
            </div>

            <div className="grid grid-cols-3 gap-2 text-center text-xs">
              <div className="p-2.5 rounded-xl bg-[#FAFAFB] dark:bg-[#0B0D10]">
                <div className="text-[#64748B]">Total Qs</div>
                <div className="font-mono font-bold text-sm">{questions.length}</div>
              </div>
              <div className="p-2.5 rounded-xl bg-emerald-500/10 text-emerald-600 dark:text-emerald-400">
                <div>Answered</div>
                <div className="font-mono font-bold text-sm">{answeredCount}</div>
              </div>
              <div className="p-2.5 rounded-xl bg-amber-500/10 text-amber-600 dark:text-amber-400">
                <div>Remaining</div>
                <div className="font-mono font-bold text-sm">
                  {questions.length - answeredCount}
                </div>
              </div>
            </div>

            <div className="flex gap-3">
              <button
                type="button"
                onClick={() => setConfirmOpen(false)}
                className="flex-1 py-2.5 rounded-xl border border-[#E5E7EB] dark:border-[#222834] text-xs font-semibold"
              >
                Wapas Jao
              </button>
              <button
                type="button"
                onClick={handleConfirmSubmit}
                className="flex-1 py-2.5 rounded-xl bg-accent hover:bg-accent-hover text-white text-xs font-semibold"
              >
                Confirm Submit
              </button>
            </div>
          </div>
        </div>
      )}

      {/* Mobile Back Button Exit Confirmation Modal */}
      {exitConfirmOpen && (
        <div className="fixed inset-0 z-[90] bg-black/65 backdrop-blur-sm flex items-center justify-center p-4">
          <div className="w-full max-w-sm rounded-2xl bg-white dark:bg-[#14181F] border border-[#E5E7EB] dark:border-[#222834] p-6 space-y-4 shadow-2xl">
            <div className="space-y-1.5">
              <h3 className="font-display font-bold text-base text-[#0F172A] dark:text-white">
                Are you really want to exit?
              </h3>
              <p className="text-xs text-[#64748B] dark:text-[#94A3B8] leading-relaxed">
                Your current exam session will end and unsaved progress will be lost.
              </p>
            </div>
            <div className="flex gap-3 pt-1">
              <button
                type="button"
                onClick={() => setExitConfirmOpen(false)}
                className="flex-1 py-2.5 rounded-xl border border-[#E5E7EB] dark:border-[#222834] text-xs font-semibold text-[#0F172A] dark:text-white hover:bg-slate-50 dark:hover:bg-[#1A2029] transition-colors"
              >
                Cancel
              </button>
              <button
                type="button"
                onClick={handleConfirmedExit}
                className="flex-1 py-2.5 rounded-xl bg-rose-600 hover:bg-rose-700 text-white text-xs font-semibold transition-colors shadow-sm"
              >
                Exit
              </button>
            </div>
          </div>
        </div>
      )}

      {/* Anti-Cheat Violation Warning Modal */}
      {violationModalMsg && (
        <div className="fixed inset-0 z-[95] bg-black/70 backdrop-blur-sm flex items-center justify-center p-4">
          <div className="w-full max-w-xs rounded-2xl bg-white dark:bg-[#14181F] border border-rose-500/40 p-5 text-center space-y-4 shadow-2xl">
            <div className="w-11 h-11 rounded-full bg-rose-500/15 text-rose-500 flex items-center justify-center mx-auto">
              <ShieldAlert className="w-5 h-5" />
            </div>
            <div className="text-sm font-bold text-[#0F172A] dark:text-white">
              {violationModalMsg}
            </div>
            <button
              type="button"
              onClick={() => setViolationModalMsg(null)}
              className="w-full py-2.5 rounded-xl bg-accent hover:bg-accent-hover text-white text-xs font-bold transition-colors"
            >
              Resume Exam
            </button>
          </div>
        </div>
      )}

      {/* Full-Screen Question Figure / Table Lightbox */}
      {fullscreenImg && (
        <div
          className="fixed inset-0 z-[100] bg-black/90 backdrop-blur-md flex flex-col items-center justify-center p-3 sm:p-6"
          onClick={() => setFullscreenImg(null)}
        >
          <div
            className="w-full max-w-4xl flex items-center justify-between mb-3 px-1"
            onClick={(e) => e.stopPropagation()}
          >
            <div className="text-white text-xs sm:text-sm font-semibold flex items-center gap-2">
              <span className="font-mono font-bold">Question {currentIdx + 1}</span>
              {currentQ.yearTag && (
                <span className="px-2 py-0.5 rounded bg-accent/20 text-accent font-mono text-[10px]">
                  {currentQ.yearTag}
                </span>
              )}
            </div>
            <button
              type="button"
              onClick={() => setFullscreenImg(null)}
              aria-label="Close full screen image"
              className="w-9 h-9 rounded-full bg-white/15 hover:bg-white/25 text-white flex items-center justify-center transition-colors"
            >
              <X className="w-5 h-5" />
            </button>
          </div>
          <div
            className="w-full max-w-4xl max-h-[82vh] bg-white rounded-2xl p-3 sm:p-5 overflow-auto shadow-2xl"
            onClick={(e) => e.stopPropagation()}
          >
            <img
              src={fullscreenImg}
              alt={`Question ${currentIdx + 1} Full Screen`}
              className="w-full h-auto object-contain mx-auto select-none"
              draggable={false}
            />
          </div>
        </div>
      )}
    </div>
  );
};
