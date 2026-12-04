import React, { useEffect, useMemo, useRef, useState } from 'react';
import { MathText } from './MathText';
import {
  ArrowLeft,
  ArrowRight,
  Bookmark,
  CheckCircle2,
  ChevronDown,
  ChevronUp,
  Clock,
  Delete,
  Eraser,
  FileSpreadsheet,
  Flag,
  LayoutGrid,
  Lightbulb,
  Maximize2,
  Sparkles,
  X,
  XCircle,
  Zap,
} from 'lucide-react';
import { MistakeEntry, MistakeReason, PlanTier, Question } from '../types';
import { checkNumericalAnswer, extractExpectedUnit } from '../utils/numericalAnswer';
import { isOmrQuestion } from '../utils/omr';
import { useBackHandler } from '../lib/backNavigation';
import { AskAiMentorSheet } from './AskAiMentorSheet';

interface PracticeSessionViewProps {
  title: string;
  questions: Question[];
  initialIndex?: number;
  isExemplar?: boolean;
  planTier?: PlanTier;
  bookmarks: string[];
  mistakes: Record<string, MistakeEntry>;
  onToggleBookmark: (qId: string, question?: Question) => void;
  onRecordAnswer: (q: Question, isCorrect: boolean, timeSpentSec?: number) => void;
  onTagMistakeReason: (q: Question, reason: MistakeReason) => void;
  onOpenPricing?: () => void;
  onExit: () => void;
}

const REASONS: MistakeReason[] = [
  'Silly Mistake',
  'Forgot Formula',
  'Weak Concept',
  'Time Pressure',
];

export const PracticeSessionView: React.FC<PracticeSessionViewProps> = ({
  title,
  questions,
  initialIndex = 0,
  isExemplar = false,
  planTier = 'FREE',
  bookmarks,
  mistakes,
  onToggleBookmark,
  onRecordAnswer,
  onTagMistakeReason,
  onOpenPricing,
  onExit,
}) => {
  const [index, setIndex] = useState(() =>
    Math.min(Math.max(0, initialIndex), Math.max(0, questions.length - 1))
  );
  const [selectedOption, setSelectedOption] = useState<number | null>(null);
  const [selectedOptions, setSelectedOptions] = useState<number[]>([]);
  const [numericInput, setNumericInput] = useState('');
  const [responses, setResponses] = useState<Record<string, string | number | number[]>>({});
  const [submittedMap, setSubmittedMap] = useState<Record<string, boolean>>({});
  const [resultMap, setResultMap] = useState<Record<string, boolean>>({});
  const [revealedSolutionMap, setRevealedSolutionMap] = useState<Record<string, boolean>>({});
  const [markedReview, setMarkedReview] = useState<Record<string, boolean>>({});
  const [visited, setVisited] = useState<Record<string, boolean>>(() =>
    questions[0] ? { [questions[0].id]: true } : {}
  );
  const [showMentor, setShowMentor] = useState(false);
  const [aiSheetOpen, setAiSheetOpen] = useState(false);
  const [finished, setFinished] = useState(false);
  const finishedRef = useRef(false);
  finishedRef.current = finished;
  const [summaryTab, setSummaryTab] = useState<'summary' | 'mistakes'>('summary');
  const [expandedSummarySolIds, setExpandedSummarySolIds] = useState<Record<string, boolean>>({});
  const [paletteOpen, setPaletteOpen] = useState(false);
  const [omrOpen, setOmrOpen] = useState(false);
  const [exitConfirmOpen, setExitConfirmOpen] = useState(false);
  const [confirmSubmitOpen, setConfirmSubmitOpen] = useState(false);
  const [zoomedImage, setZoomedImage] = useState<string | null>(null);
  const [failedImgs, setFailedImgs] = useState<Record<string, boolean>>({});
  const isExitingRef = useRef(false);

  // Practice session countdown timer: 2 min per question (min 2 min), pauses when summary opens
  const initialTotalSeconds = useMemo(
    () => Math.max(120, questions.length * 120),
    [questions.length]
  );
  const [secondsLeft, setSecondsLeft] = useState(initialTotalSeconds);

  useEffect(() => {
    setSecondsLeft(initialTotalSeconds);
  }, [initialTotalSeconds]);

  useEffect(() => {
    if (finished) return;
    const timerId = window.setInterval(() => {
      setSecondsLeft((s) => (s > 0 ? s - 1 : 0));
    }, 1000);
    return () => window.clearInterval(timerId);
  }, [finished]);

  const hrs = String(Math.floor(secondsLeft / 3600)).padStart(2, '0');
  const mins = String(Math.floor((secondsLeft % 3600) / 60)).padStart(2, '0');
  const secs = String(secondsLeft % 60).padStart(2, '0');

  useEffect(() => {
    window.history.pushState({ practiceGuard: true }, '');
    const handlePopState = () => {
      if (isExitingRef.current) return;
      if (finishedRef.current) {
        isExitingRef.current = true;
        onExit();
        return;
      }
      window.history.pushState({ practiceGuard: true }, '');
      setExitConfirmOpen(true);
    };
    const handleHardwareBack = (e: Event) => {
      e.preventDefault();
      if (isExitingRef.current) return;
      if (finishedRef.current) {
        isExitingRef.current = true;
        onExit();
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
    onExit();
  };

  useBackHandler(
    true,
    () => {
      if (isExitingRef.current) return false;
      if (zoomedImage) {
        setZoomedImage(null);
        return true;
      }
      if (aiSheetOpen) {
        setAiSheetOpen(false);
        return true;
      }
      if (exitConfirmOpen) {
        setExitConfirmOpen(false);
        return true;
      }
      if (confirmSubmitOpen) {
        setConfirmSubmitOpen(false);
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
      if (finished) {
        handleConfirmedExit();
        return true;
      }
      setExitConfirmOpen(true);
      return true;
    },
    30
  );

  const currentQ = questions[index];
  const questionStartRef = useRef<number>(Date.now());

  useEffect(() => {
    questionStartRef.current = Date.now();
    setAiSheetOpen(false);
  }, [currentQ?.id]);

  useEffect(() => {
    if (currentQ) {
      setVisited((v) => (v[currentQ.id] ? v : { ...v, [currentQ.id]: true }));
      // Restore previous response if exists
      const existing = responses[currentQ.id];
      if (Array.isArray(existing)) {
        setSelectedOptions(existing);
        setSelectedOption(null);
      } else if (typeof existing === 'number') {
        setSelectedOption(existing);
        setSelectedOptions([]);
      } else if (typeof existing === 'string') {
        setNumericInput(existing);
        setSelectedOption(null);
        setSelectedOptions([]);
      } else {
        setSelectedOption(null);
        setSelectedOptions([]);
        setNumericInput('');
      }
    }
  }, [index, currentQ, responses]);

  if (!currentQ) {
    return (
      <div className="p-8 rounded-2xl bg-white dark:bg-[#14181F] border border-[#E5E7EB] dark:border-[#222834] text-center">
        <p className="text-sm font-semibold">Is selection mein koi question nahi mila.</p>
        <button
          type="button"
          onClick={onExit}
          className="mt-4 px-4 py-2 rounded-xl bg-accent text-white text-xs font-semibold"
        >
          Go Back
        </button>
      </div>
    );
  }

  const isSubmitted = Boolean(submittedMap[currentQ.id]);
  const isCorrect = Boolean(resultMap[currentQ.id]);
  const isMarked = Boolean(markedReview[currentQ.id]);
  const isSolutionRevealed = Boolean(revealedSolutionMap[currentQ.id]);
  const taggedReason = mistakes[currentQ.id]?.reason;

  const isMultipleChoice = currentQ.format === 'MCQ Multiple';
  const isSubjective = currentQ.format === 'Subjective';
  const isTypingMode =
    currentQ.format === 'Numerical' ||
    (!isSubjective && (!currentQ.options || currentQ.options.length === 0));
  const expectedUnit = isTypingMode ? extractExpectedUnit(currentQ.numericalAnswer) : null;

  const canCheck = isSubjective
    ? false
    : isTypingMode
      ? numericInput.trim().length > 0
      : isMultipleChoice
        ? selectedOptions.length > 0
        : selectedOption !== null;

  const handleSelectOption = (idx: number) => {
    if (isMultipleChoice) {
      const next = selectedOptions.includes(idx)
        ? selectedOptions.filter((i) => i !== idx)
        : [...selectedOptions, idx].sort((a, b) => a - b);
      setSelectedOptions(next);
      setResponses((prev) => {
        if (next.length === 0) {
          const copy = { ...prev };
          delete copy[currentQ.id];
          return copy;
        }
        return { ...prev, [currentQ.id]: next };
      });
      return;
    }
    setSelectedOption(idx);
    setResponses((prev) => ({ ...prev, [currentQ.id]: idx }));
  };

  const handleCheckOrSaveNext = () => {
    // Check answer if not submitted yet
    if (canCheck && !isSubmitted) {
      let right = false;
      if (isTypingMode) {
        right = checkNumericalAnswer(numericInput, currentQ.numericalAnswer);
      } else if (isMultipleChoice) {
        const expected = [...(currentQ.correctIndices ?? [])].sort((a, b) => a - b);
        const chosen = [...selectedOptions].sort((a, b) => a - b);
        right =
          expected.length > 0 &&
          expected.length === chosen.length &&
          expected.every((v, i) => v === chosen[i]);
      } else {
        right = selectedOption === currentQ.correctIndex;
      }
      const elapsedSec = Math.max(
        1,
        Math.min(600, Math.round((Date.now() - questionStartRef.current) / 1000))
      );
      setSubmittedMap((m) => ({ ...m, [currentQ.id]: true }));
      setResultMap((m) => ({ ...m, [currentQ.id]: right }));
      onRecordAnswer(currentQ, right, elapsedSec);
      setShowMentor(true);
    } else {
      // If already submitted or just moving to next question
      goNext();
    }
  };

  const goNext = () => {
    if (index < questions.length - 1) {
      setIndex((i) => i + 1);
      setShowMentor(false);
    } else {
      setFinished(true);
    }
  };

  const goPrev = () => {
    if (index > 0) {
      setIndex((i) => i - 1);
      setShowMentor(false);
    }
  };

  const handleClear = () => {
    setSelectedOption(null);
    setSelectedOptions([]);
    setNumericInput('');
    setResponses((prev) => {
      const copy = { ...prev };
      delete copy[currentQ.id];
      return copy;
    });
  };

  const isBookmarked = bookmarks.includes(currentQ?.id ?? '');

  const handleToggleMark = () => {
    setMarkedReview((prev) => ({ ...prev, [currentQ.id]: !prev[currentQ.id] }));
  };

  const handleToggleBookmark = () => {
    onToggleBookmark(currentQ.id, currentQ);
  };

  const answeredCount = Object.keys(responses).length;
  const reviewCount = Object.values(markedReview).filter(Boolean).length;

  if (finished) {
    const totalAttempted = Object.keys(submittedMap).length;
    const correctNum = Object.values(resultMap).filter(Boolean).length;
    const wrongNum = Math.max(0, totalAttempted - correctNum);
    const netScore = correctNum * 4 - wrongNum;
    const accuracyPct =
      totalAttempted > 0 ? Math.round((correctNum / totalAttempted) * 100) : 0;

    const elapsedSec = Math.max(1, initialTotalSeconds - secondsLeft);
    const elapsedMinPart = Math.floor(elapsedSec / 60);
    const elapsedSecPart = elapsedSec % 60;
    const elapsedLabel =
      elapsedMinPart > 0 ? `${elapsedMinPart}m ${elapsedSecPart}s` : `${elapsedSecPart}s`;
    const avgSecPerQ = totalAttempted > 0 ? Math.round(elapsedSec / totalAttempted) : 0;
    const progressPct =
      questions.length > 0 ? Math.round((totalAttempted / questions.length) * 100) : 0;

    const radius = 44;
    const circumference = 2 * Math.PI * radius;
    const strokeDashoffset = circumference - (accuracyPct / 100) * circumference;
    const ringStrokeColor =
      accuracyPct >= 70 ? '#10B981' : accuracyPct >= 40 ? '#2563EB' : '#F59E0B';

    const difficultyStats = (['Easy', 'Moderate', 'Tough'] as const).map((diff) => {
      let att = 0;
      let cor = 0;
      for (const q of questions) {
        if (!submittedMap[q.id]) continue;
        if ((q.difficulty ?? 'Moderate') === diff) {
          att += 1;
          if (resultMap[q.id]) cor += 1;
        }
      }
      return {
        diff,
        att,
        cor,
        pct: att > 0 ? Math.round((cor / att) * 100) : 0,
      };
    });

    const attemptedItems = questions
      .map((q, origIdx) => ({
        origIdx,
        q,
        isSubmittedQ: Boolean(submittedMap[q.id]),
        isCorrectQ: Boolean(resultMap[q.id]),
        userResp: responses[q.id],
      }))
      .filter((item) => item.isSubmittedQ);

    const reviewList =
      wrongNum > 0 ? attemptedItems.filter((item) => !item.isCorrectQ) : attemptedItems;

    const formatUserAnswer = (
      q: Question,
      resp: string | number | number[] | undefined
    ): string => {
      if (resp === undefined || resp === '') return 'Not answered';
      if (q.format === 'Subjective') return 'Self-reviewed';
      if (q.format === 'Numerical') return String(resp);
      if (Array.isArray(resp)) {
        if (resp.length === 0) return 'Not answered';
        return resp
          .map((i) => `(${String.fromCharCode(65 + i)}) ${q.options?.[i] ?? ''}`)
          .join(', ');
      }
      const idx = Number(resp);
      return `(${String.fromCharCode(65 + idx)}) ${q.options?.[idx] ?? ''}`;
    };

    const formatCorrectAnswer = (q: Question): string => {
      if (q.format === 'Numerical' || q.format === 'Subjective') {
        return q.numericalAnswer ?? q.solutionSteps?.[q.solutionSteps.length - 1] ?? '—';
      }
      if (q.format === 'MCQ Multiple' && q.correctIndices && q.correctIndices.length > 0) {
        return q.correctIndices
          .map((i) => `(${String.fromCharCode(65 + i)}) ${q.options?.[i] ?? ''}`)
          .join(', ');
      }
      if (q.correctIndex !== undefined) {
        return `(${String.fromCharCode(65 + q.correctIndex)}) ${q.options?.[q.correctIndex] ?? ''}`;
      }
      return '—';
    };

    const handleContinuePractice = () => {
      const nextUnattemptedIdx = questions.findIndex((q) => !submittedMap[q.id]);
      setFinished(false);
      if (nextUnattemptedIdx >= 0) {
        setIndex(nextUnattemptedIdx);
      }
    };

    const toggleSummarySolution = (qId: string) => {
      setExpandedSummarySolIds((prev) => ({ ...prev, [qId]: !prev[qId] }));
    };

    return (
      <div className="h-full w-full bg-[#F8FAFC] dark:bg-[#0B0E14] text-slate-900 dark:text-slate-100 flex flex-col overflow-hidden">
        {/* 1. Minimal Top Header */}
        <header className="shrink-0 h-13 px-4 py-2.5 bg-[#F8FAFC]/95 dark:bg-[#0B0E14]/95 backdrop-blur-md border-b border-slate-200/70 dark:border-white/[0.06] flex items-center justify-between">
          <button
            type="button"
            onClick={handleConfirmedExit}
            className="inline-flex items-center gap-1.5 px-2 py-1 -ml-2 rounded-lg text-xs font-semibold text-slate-600 dark:text-slate-300 hover:text-slate-900 dark:hover:text-white transition-colors"
          >
            <ArrowLeft className="w-4 h-4" />
            <span>Back</span>
          </button>

          <span className="font-display text-xs font-semibold tracking-wide text-slate-500 dark:text-slate-400">
            Practice Summary
          </span>

          <div className="w-14" />
        </header>

        {/* 2. Scrollable Summary Body */}
        <div className="flex-1 overflow-y-auto px-4 pt-4 pb-6">
          <div className="max-w-md mx-auto w-full space-y-4">
            {/* Compact Hero Card */}
            <div className="p-5 rounded-2xl bg-white dark:bg-[#131722] border border-slate-200/80 dark:border-white/[0.07] space-y-4">
              <div>
                <h1 className="font-display text-[15px] font-bold leading-snug text-slate-900 dark:text-white">
                  {title}
                </h1>
                <p className="text-[11px] text-slate-500 dark:text-slate-400 mt-1">
                  {totalAttempted} of {questions.length} practiced · {elapsedLabel}
                </p>
              </div>

              {/* Accuracy Ring + Session Net Score Side-by-Side */}
              <div className="flex items-center gap-5">
                <div className="relative w-24 h-24 shrink-0 flex items-center justify-center">
                  <svg className="w-24 h-24 -rotate-90" viewBox="0 0 100 100">
                    <circle
                      cx="50"
                      cy="50"
                      r={radius}
                      stroke="currentColor"
                      strokeWidth="7.5"
                      fill="none"
                      className="text-slate-100 dark:text-white/[0.07]"
                    />
                    <circle
                      cx="50"
                      cy="50"
                      r={radius}
                      stroke={ringStrokeColor}
                      strokeWidth="7.5"
                      strokeLinecap="round"
                      fill="none"
                      strokeDasharray={circumference}
                      strokeDashoffset={strokeDashoffset}
                      className="transition-all duration-500"
                    />
                  </svg>
                  <div className="absolute inset-0 flex flex-col items-center justify-center">
                    <span className="font-mono text-2xl font-bold text-slate-900 dark:text-white tabular-nums leading-none">
                      {accuracyPct}%
                    </span>
                    <span className="text-[10px] font-medium text-slate-400 dark:text-slate-500 mt-1">
                      Accuracy
                    </span>
                  </div>
                </div>

                <div className="flex-1 min-w-0 space-y-1">
                  <div className="text-[10px] font-medium uppercase tracking-wider text-slate-400 dark:text-slate-500">
                    Session Score
                  </div>
                  <div
                    className={`font-mono text-xl font-bold tabular-nums ${
                      netScore >= 0
                        ? 'text-emerald-600 dark:text-emerald-400'
                        : 'text-rose-500'
                    }`}
                  >
                    {netScore >= 0 ? `+${netScore}` : netScore}{' '}
                    <span className="text-xs font-normal text-slate-400">pts</span>
                  </div>
                  <div className="text-[11px] text-slate-500 dark:text-slate-400">
                    {totalAttempted} question{totalAttempted === 1 ? '' : 's'} checked
                  </div>
                </div>
              </div>

              {/* 3 Crisp Tiles */}
              <div className="grid grid-cols-3 gap-2 pt-3 border-t border-slate-100 dark:border-white/[0.06]">
                <div className="p-2.5 rounded-xl bg-slate-50 dark:bg-white/[0.03] text-center">
                  <div className="font-mono text-base font-bold text-emerald-600 dark:text-emerald-400 tabular-nums">
                    {correctNum}
                  </div>
                  <div className="text-[10px] font-medium text-slate-500 dark:text-slate-400">
                    Correct
                  </div>
                  <div className="text-[10px] font-mono text-emerald-600/80 dark:text-emerald-400/80 tabular-nums mt-0.5">
                    +{correctNum * 4} marks
                  </div>
                </div>

                <div className="p-2.5 rounded-xl bg-slate-50 dark:bg-white/[0.03] text-center">
                  <div
                    className={`font-mono text-base font-bold tabular-nums ${
                      wrongNum > 0
                        ? 'text-rose-600 dark:text-rose-400'
                        : 'text-slate-700 dark:text-slate-300'
                    }`}
                  >
                    {wrongNum}
                  </div>
                  <div className="text-[10px] font-medium text-slate-500 dark:text-slate-400">
                    Wrong
                  </div>
                  <div
                    className={`text-[10px] font-mono tabular-nums mt-0.5 ${
                      wrongNum > 0
                        ? 'text-rose-600/80 dark:text-rose-400/80'
                        : 'text-slate-400 dark:text-slate-500'
                    }`}
                  >
                    {wrongNum > 0 ? `-${wrongNum} marks` : '0 lost'}
                  </div>
                </div>

                <div className="p-2.5 rounded-xl bg-slate-50 dark:bg-white/[0.03] text-center">
                  <div className="font-mono text-base font-bold text-slate-900 dark:text-white tabular-nums">
                    {totalAttempted > 0 ? `${avgSecPerQ}s` : '—'}
                  </div>
                  <div className="text-[10px] font-medium text-slate-500 dark:text-slate-400">
                    Avg Speed
                  </div>
                  <div className="text-[10px] font-mono text-slate-400 dark:text-slate-500 mt-0.5">
                    per Q
                  </div>
                </div>
              </div>
            </div>

            {/* Lightweight 2-Tab Control */}
            <div className="p-1 rounded-xl bg-slate-200/70 dark:bg-[#131722] border border-slate-200/80 dark:border-white/[0.06] grid grid-cols-2 gap-1">
              <button
                type="button"
                onClick={() => setSummaryTab('summary')}
                className={`py-2 px-3 rounded-lg text-xs font-semibold transition-all ${
                  summaryTab === 'summary'
                    ? 'bg-white dark:bg-[#1E2433] text-slate-900 dark:text-white shadow-sm'
                    : 'text-slate-500 dark:text-slate-400 hover:text-slate-800 dark:hover:text-slate-200'
                }`}
              >
                Summary
              </button>
              <button
                type="button"
                onClick={() => setSummaryTab('mistakes')}
                className={`py-2 px-3 rounded-lg text-xs font-semibold transition-all ${
                  summaryTab === 'mistakes'
                    ? 'bg-white dark:bg-[#1E2433] text-slate-900 dark:text-white shadow-sm'
                    : 'text-slate-500 dark:text-slate-400 hover:text-slate-800 dark:hover:text-slate-200'
                }`}
              >
                {wrongNum > 0 ? `Mistakes (${wrongNum})` : `Attempted (${totalAttempted})`}
              </button>
            </div>

            {summaryTab === 'summary' ? (
              <div className="space-y-4">
                {/* Chapter Completion Progress */}
                <div className="p-4 rounded-2xl bg-white dark:bg-[#131722] border border-slate-200/80 dark:border-white/[0.07] space-y-2.5">
                  <div className="flex items-center justify-between text-xs">
                    <span className="font-display font-bold uppercase tracking-wider text-slate-400 dark:text-slate-500">
                      Chapter Progress
                    </span>
                    <span className="font-mono font-semibold text-slate-700 dark:text-slate-200 tabular-nums">
                      {totalAttempted}/{questions.length} ({progressPct}%)
                    </span>
                  </div>
                  <div className="h-2 rounded-full bg-slate-100 dark:bg-white/[0.06] overflow-hidden">
                    <div
                      className="h-full rounded-full bg-blue-600 dark:bg-blue-500 transition-all duration-500"
                      style={{ width: `${progressPct}%` }}
                    />
                  </div>
                </div>

                {/* Difficulty Breakdown */}
                <div className="p-4 rounded-2xl bg-white dark:bg-[#131722] border border-slate-200/80 dark:border-white/[0.07] space-y-3.5">
                  <h2 className="font-display text-xs font-bold uppercase tracking-wider text-slate-400 dark:text-slate-500">
                    Difficulty Breakdown
                  </h2>
                  <div className="space-y-3">
                    {difficultyStats.map((d) => {
                      const dotCls =
                        d.diff === 'Easy'
                          ? 'bg-emerald-500'
                          : d.diff === 'Moderate'
                            ? 'bg-amber-500'
                            : 'bg-rose-500';
                      const barCls =
                        d.diff === 'Easy'
                          ? 'bg-emerald-500'
                          : d.diff === 'Moderate'
                            ? 'bg-amber-500'
                            : 'bg-rose-500';
                      return (
                        <div key={d.diff} className="space-y-1.5">
                          <div className="flex items-center justify-between text-xs">
                            <div className="flex items-center gap-2">
                              <span className={`w-2 h-2 rounded-full ${dotCls}`} />
                              <span className="font-semibold text-slate-800 dark:text-slate-100">
                                {d.diff}
                              </span>
                            </div>
                            <span className="font-mono tabular-nums text-slate-500 dark:text-slate-400">
                              {d.att > 0 ? (
                                <>
                                  <strong className="text-slate-900 dark:text-white">{d.cor}</strong>/
                                  {d.att} correct
                                </>
                              ) : (
                                '0 attempted'
                              )}
                            </span>
                          </div>
                          <div className="h-1.5 rounded-full bg-slate-100 dark:bg-white/[0.06] overflow-hidden">
                            <div
                              className={`h-full rounded-full transition-all duration-500 ${barCls}`}
                              style={{ width: `${d.pct}%` }}
                            />
                          </div>
                        </div>
                      );
                    })}
                  </div>
                </div>
              </div>
            ) : (
              <div className="space-y-3">
                {reviewList.length === 0 ? (
                  <div className="p-6 rounded-2xl bg-white dark:bg-[#131722] border border-slate-200/80 dark:border-white/[0.07] text-center space-y-2">
                    <div className="text-sm font-semibold text-slate-800 dark:text-slate-200">
                      No questions attempted yet
                    </div>
                    <p className="text-xs text-slate-500 dark:text-slate-400">
                      Tap Continue Practice below to solve questions and see instant step-by-step solutions.
                    </p>
                  </div>
                ) : (
                  reviewList.map(({ origIdx, q, isCorrectQ, userResp }) => {
                    const isOpen = Boolean(expandedSummarySolIds[q.id]);
                    const userLabel = formatUserAnswer(q, userResp);
                    const correctLabel = formatCorrectAnswer(q);
                    return (
                      <div
                        key={q.id}
                        className="p-4 rounded-2xl bg-white dark:bg-[#131722] border border-slate-200/80 dark:border-white/[0.07] space-y-3"
                      >
                        <div className="flex items-center justify-between gap-2">
                          <div className="flex items-center gap-2">
                            <span className="font-mono text-xs font-bold text-slate-900 dark:text-white">
                              Q{origIdx + 1}
                            </span>
                            {q.difficulty && (
                              <span className="text-[10px] font-medium px-2 py-0.5 rounded-md bg-slate-100 dark:bg-white/[0.05] text-slate-500 dark:text-slate-400">
                                {q.difficulty}
                              </span>
                            )}
                          </div>
                          {isCorrectQ ? (
                            <span className="inline-flex items-center gap-1 text-[11px] font-semibold text-emerald-600 dark:text-emerald-400">
                              <CheckCircle2 className="w-3.5 h-3.5" /> +4
                            </span>
                          ) : (
                            <span className="inline-flex items-center gap-1 text-[11px] font-semibold text-rose-500">
                              <XCircle className="w-3.5 h-3.5" /> -1
                            </span>
                          )}
                        </div>

                        <div className="text-xs leading-relaxed text-slate-800 dark:text-slate-200">
                          <MathText text={q.prompt} />
                        </div>

                        <div className="grid grid-cols-1 gap-1.5 text-[11px]">
                          <div className="px-3 py-2 rounded-xl bg-slate-50 dark:bg-white/[0.03] flex items-start gap-2">
                            <span className="text-slate-400 shrink-0">Your answer:</span>
                            <span
                              className={
                                isCorrectQ
                                  ? 'text-emerald-600 dark:text-emerald-400 font-medium'
                                  : 'text-rose-500 font-medium'
                              }
                            >
                              <MathText text={userLabel} />
                            </span>
                          </div>
                          <div className="px-3 py-2 rounded-xl bg-emerald-500/[0.07] flex items-start gap-2">
                            <span className="text-emerald-700 dark:text-emerald-400 shrink-0 font-medium">
                              Correct:
                            </span>
                            <span className="text-emerald-800 dark:text-emerald-300 font-medium">
                              <MathText text={correctLabel} />
                            </span>
                          </div>
                        </div>

                        {q.solutionSteps && q.solutionSteps.length > 0 && (
                          <div>
                            <button
                              type="button"
                              onClick={() => toggleSummarySolution(q.id)}
                              className="inline-flex items-center gap-1.5 text-[11px] font-semibold text-blue-600 dark:text-blue-400 hover:underline"
                            >
                              <Lightbulb className="w-3.5 h-3.5" />
                              <span>{isOpen ? 'Hide Solution' : 'View Solution'}</span>
                              {isOpen ? (
                                <ChevronUp className="w-3.5 h-3.5" />
                              ) : (
                                <ChevronDown className="w-3.5 h-3.5" />
                              )}
                            </button>

                            {isOpen && (
                              <div className="mt-2.5 p-3 rounded-xl bg-slate-50 dark:bg-white/[0.03] border border-slate-100 dark:border-white/[0.06] space-y-2">
                                {q.solutionImage && (
                                  <img
                                    src={q.solutionImage}
                                    alt="Solution diagram"
                                    className="max-h-48 w-auto mx-auto rounded-lg border border-slate-200 dark:border-white/10"
                                  />
                                )}
                                {q.solutionSteps.map((step, sIdx) => (
                                  <div
                                    key={sIdx}
                                    className="flex items-start gap-2 text-xs leading-relaxed text-slate-700 dark:text-slate-300"
                                  >
                                    <span className="shrink-0 w-4 h-4 rounded-full bg-blue-500/15 text-blue-600 dark:text-blue-400 font-mono text-[10px] font-bold flex items-center justify-center mt-0.5">
                                      {sIdx + 1}
                                    </span>
                                    <div className="flex-1 min-w-0">
                                      <MathText text={step} />
                                    </div>
                                  </div>
                                ))}
                              </div>
                            )}
                          </div>
                        )}
                      </div>
                    );
                  })
                )}
              </div>
            )}
          </div>
        </div>

        {/* 3. Sticky Bottom Action Bar */}
        <div className="shrink-0 px-4 py-3 bg-[#F8FAFC]/95 dark:bg-[#0B0E14]/95 backdrop-blur-md border-t border-slate-200/80 dark:border-white/[0.07]">
          <div className="max-w-md mx-auto flex items-center gap-2.5">
            <button
              type="button"
              onClick={handleConfirmedExit}
              className="flex-1 py-3 px-3 rounded-xl bg-white dark:bg-[#131722] border border-slate-200 dark:border-white/[0.1] text-slate-800 dark:text-slate-100 font-semibold text-xs hover:bg-slate-50 dark:hover:bg-white/[0.05] transition-colors"
            >
              Done
            </button>

            {wrongNum > 0 && summaryTab !== 'mistakes' ? (
              <button
                type="button"
                onClick={() => setSummaryTab('mistakes')}
                className="flex-[1.35] py-3 px-3.5 rounded-xl bg-accent hover:bg-accent-hover text-white font-semibold text-xs flex items-center justify-center gap-1.5 shadow-sm transition-colors"
              >
                <span>Review {wrongNum} Mistakes</span>
                <ArrowRight className="w-3.5 h-3.5 shrink-0" />
              </button>
            ) : totalAttempted < questions.length ? (
              <button
                type="button"
                onClick={handleContinuePractice}
                className="flex-[1.35] py-3 px-3.5 rounded-xl bg-accent hover:bg-accent-hover text-white font-semibold text-xs flex items-center justify-center gap-1.5 shadow-sm transition-colors"
              >
                <span>Continue Practice</span>
                <ArrowRight className="w-3.5 h-3.5 shrink-0" />
              </button>
            ) : (
              <button
                type="button"
                onClick={handleConfirmedExit}
                className="flex-[1.35] py-3 px-3.5 rounded-xl bg-accent hover:bg-accent-hover text-white font-semibold text-xs flex items-center justify-center gap-1.5 shadow-sm transition-colors"
              >
                <span>Back to Chapters</span>
                <ArrowRight className="w-3.5 h-3.5 shrink-0" />
              </button>
            )}
          </div>
        </div>
      </div>
    );
  }

  return (
    <div className="h-full w-full bg-[#FAFAFB] dark:bg-[#0B0D10] text-[#0F172A] dark:text-[#F8FAFC] flex flex-col relative overflow-hidden">
      {/* 1. Header (Screenshot 1 Authentic Top Bar) */}
      <header className="shrink-0 h-14 px-3 sm:px-4 bg-white dark:bg-[#14181F] border-b border-[#E5E7EB] dark:border-[#222834] flex items-center justify-between gap-2 z-20">
        {/* Timer Box */}
        <div className="inline-flex items-center gap-1.5 px-3 py-1.5 rounded-xl bg-[#FAFAFB] dark:bg-[#0B0D10] border border-[#E5E7EB] dark:border-[#222834] font-mono text-xs font-bold tabular-nums shrink-0">
          <Clock className="w-3.5 h-3.5 text-accent" />
          <span>
            {hrs}:{mins}:{secs}
          </span>
        </div>

        {/* Right Action Buttons: OMR, Palette (1/138), Submit */}
        <div className="flex items-center gap-1.5 sm:gap-2 shrink-0">
          {!isExemplar && (
            <button
              type="button"
              onClick={() => setOmrOpen(true)}
              className="inline-flex items-center gap-1.5 px-3 py-1.5 rounded-xl border border-accent/40 bg-accent/10 text-accent text-xs font-bold whitespace-nowrap active:scale-95 transition-all"
            >
              <FileSpreadsheet className="w-3.5 h-3.5 shrink-0" />
              <span>OMR</span>
            </button>
          )}

          <button
            type="button"
            onClick={() => setPaletteOpen(true)}
            className="inline-flex items-center gap-1.5 px-3 py-1.5 rounded-xl border border-[#E5E7EB] dark:border-[#222834] bg-white dark:bg-[#14181F] text-xs font-bold whitespace-nowrap active:scale-95 transition-all"
          >
            <LayoutGrid className="w-3.5 h-3.5 shrink-0 text-[#64748B]" />
            <span className="font-mono tabular-nums">
              {index + 1}/{questions.length}
            </span>
          </button>

          {!isExemplar && (
            <button
              type="button"
              onClick={() => setConfirmSubmitOpen(true)}
              className="px-3.5 py-1.5 rounded-xl bg-accent hover:bg-accent-hover text-white text-xs font-bold whitespace-nowrap shadow-sm active:scale-95 transition-all"
            >
              Submit
            </button>
          )}
        </div>
      </header>

      {/* 2. Scrollable Question Content Area */}
      <main className="flex-1 w-full overflow-y-auto overscroll-contain px-3 sm:px-4 py-4 pb-28">
        <div className="p-4 sm:p-6 rounded-2xl bg-white dark:bg-[#14181F] border border-[#E5E7EB] dark:border-[#222834] space-y-5 shadow-sm">
          {/* Metadata Row */}
          <div className="flex items-center justify-between text-xs text-[#64748B]">
            <div className="flex items-center gap-2 flex-wrap">
              <span className="font-mono font-bold text-[#0F172A] dark:text-white text-sm">
                Question {index + 1}
              </span>
              <span className="px-2 py-0.5 rounded-md bg-slate-100 dark:bg-[#1E293B] text-[#0F172A] dark:text-slate-200 font-semibold text-[11px]">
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
                <span className="px-2 py-0.5 rounded-md bg-emerald-500/10 text-emerald-600 dark:text-emerald-400 font-mono text-[10px] font-bold">
                  {currentQ.yearTag}
                </span>
              )}
            </div>

            {/* Action Buttons: Bookmark & Review Flag */}
            <div className="flex items-center gap-1.5 shrink-0">
              <button
                type="button"
                onClick={handleToggleBookmark}
                aria-label={isBookmarked ? 'Remove Bookmark' : 'Bookmark Question'}
                title={isBookmarked ? 'Bookmarked (Saved in Favourites)' : 'Bookmark Question'}
                className={`w-9 h-9 rounded-xl border flex items-center justify-center transition-all shrink-0 active:scale-95 ${
                  isBookmarked
                    ? 'bg-amber-500/15 border-amber-500/40 text-amber-500 shadow-sm shadow-amber-500/20'
                    : 'border-[#E5E7EB] dark:border-[#222834] text-[#64748B] hover:text-amber-500 hover:border-amber-500/30'
                }`}
              >
                <Bookmark className={`w-4 h-4 ${isBookmarked ? 'fill-current' : ''}`} />
              </button>

              <button
                type="button"
                onClick={handleToggleMark}
                aria-label={isMarked ? 'Unmark for review' : 'Mark for review'}
                title={isMarked ? 'Marked for Review' : 'Mark for Review'}
                className={`w-9 h-9 rounded-xl border flex items-center justify-center transition-all shrink-0 active:scale-95 ${
                  isMarked
                    ? 'bg-violet-500/15 border-violet-500/40 text-violet-600 dark:text-violet-400'
                    : 'border-[#E5E7EB] dark:border-[#222834] text-[#64748B] hover:text-violet-500 hover:border-violet-500/30'
                }`}
              >
                <Flag className={`w-4 h-4 ${isMarked ? 'fill-current' : ''}`} />
              </button>
            </div>
          </div>

          {/* Question Text / Prompt + Optional Cropped Diagram */}
          {currentQ.prompt && !currentQ.prompt.startsWith('Refer to the official question') && (
            <div className="text-[16px] sm:text-[17px] leading-[1.65] font-medium whitespace-pre-line text-[#0F172A] dark:text-white">
              <MathText text={currentQ.prompt} />
            </div>
          )}

          {currentQ.promptImage && !failedImgs[currentQ.promptImage] && (
            <div className="relative rounded-xl overflow-hidden bg-white p-3 border border-[#E5E7EB] dark:border-[#222834] shadow-sm group">
              <img
                src={encodeURI(currentQ.promptImage)}
                alt={`Question ${index + 1} figure`}
                onClick={() => setZoomedImage(encodeURI(currentQ.promptImage!))}
                onError={() => setFailedImgs((prev) => ({ ...prev, [currentQ.promptImage!]: true }))}
                className="w-full h-auto max-h-[340px] object-contain mx-auto select-none cursor-zoom-in"
                decoding="async"
                draggable={false}
              />
              <button
                type="button"
                onClick={() => setZoomedImage(encodeURI(currentQ.promptImage!))}
                aria-label="Open image in full screen"
                title="Full Screen Zoom"
                className="absolute bottom-2 right-2 w-8 h-8 rounded-lg bg-slate-900/80 hover:bg-slate-900 text-white backdrop-blur-sm flex items-center justify-center shadow-md active:scale-95 transition-all"
              >
                <Maximize2 className="w-4 h-4" />
              </button>
            </div>
          )}

          {/* Options / Numerical Input / Subjective Area */}
          {isSubjective ? null : isTypingMode ? (
            <div className="space-y-2.5 pt-2">
              <label
                htmlFor="practice-answer-typing-box"
                className="block text-xs font-semibold text-[#64748B]"
              >
                Apna Answer Type Karein:
              </label>
              <div className="relative">
                <input
                  id="practice-answer-typing-box"
                  type="text"
                  value={numericInput}
                  disabled={isSubmitted}
                  onChange={(e) => {
                    const val = e.target.value;
                    setNumericInput(val);
                    setResponses((prev) => ({ ...prev, [currentQ.id]: val }));
                  }}
                  onKeyDown={(e) => {
                    if (e.key === 'Enter') {
                      handleCheckOrSaveNext();
                    }
                  }}
                  placeholder="Type your answer here..."
                  className={`w-full px-4 py-3.5 ${
                    expectedUnit ? 'pr-28' : 'pr-16'
                  } rounded-xl bg-[#FAFAFB] dark:bg-[#0B0D10] border-2 border-[#E5E7EB] dark:border-[#222834] focus:border-accent focus:outline-none font-mono text-base font-bold tracking-wide text-[#0F172A] dark:text-white placeholder:font-sans placeholder:font-normal placeholder:text-sm placeholder:text-[#64748B] disabled:opacity-75 transition-colors`}
                  autoComplete="off"
                />
                <div className="absolute right-2.5 top-1/2 -translate-y-1/2 flex items-center gap-1.5">
                  {!isSubmitted && numericInput && (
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
            <div className="space-y-3">
              {(currentQ.options && currentQ.options.length > 0
                ? currentQ.options
                : ['', '', '', '']
              ).map((optText, idx) => {
                const letter = String.fromCharCode(65 + idx);
                const optImg = currentQ.optionImages?.[idx];
                const isSelected = isMultipleChoice
                  ? selectedOptions.includes(idx)
                  : selectedOption === idx;
                const isCorrectOption = isMultipleChoice
                  ? Boolean(currentQ.correctIndices?.includes(idx))
                  : currentQ.correctIndex === idx;
                const revealAnswers = isSubmitted || isSolutionRevealed;

                let cardCls =
                  'border-[#E5E7EB] dark:border-[#222834] bg-white dark:bg-[#14181F] hover:border-accent/60';
                if (revealAnswers) {
                  if (isCorrectOption) {
                    cardCls = 'border-emerald-500 bg-emerald-500/10 text-emerald-700 dark:text-emerald-300';
                  } else if (isSelected && !isCorrectOption) {
                    cardCls = 'border-rose-500 bg-rose-500/10 text-rose-700 dark:text-rose-300';
                  } else {
                    cardCls = 'border-[#E5E7EB] dark:border-[#222834] opacity-60';
                  }
                } else if (isSelected) {
                  cardCls = 'border-accent bg-accent/5 ring-1 ring-accent';
                }

                return (
                  <div
                    key={letter}
                    role="button"
                    tabIndex={isSubmitted ? -1 : 0}
                    aria-disabled={isSubmitted}
                    onClick={() => {
                      if (!isSubmitted) handleSelectOption(idx);
                    }}
                    onKeyDown={(e) => {
                      if (!isSubmitted && (e.key === 'Enter' || e.key === ' ')) {
                        e.preventDefault();
                        handleSelectOption(idx);
                      }
                    }}
                    className={`w-full text-left p-3.5 sm:p-4 rounded-2xl border flex items-center gap-3.5 transition-all shadow-sm ${
                      isSubmitted ? 'cursor-default' : 'cursor-pointer active:scale-[0.99]'
                    } ${cardCls}`}
                  >
                    {/* Rounded Square Letter Box (Screenshot 1 Style) */}
                    <span
                      className={`w-8 h-8 rounded-xl font-mono text-xs font-bold flex items-center justify-center shrink-0 border transition-colors ${
                        isSelected
                          ? 'bg-accent text-white border-transparent'
                          : 'bg-[#FAFAFB] dark:bg-[#0B0D10] border-[#E5E7EB] dark:border-[#222834] text-[#0F172A] dark:text-slate-200'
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
                            setZoomedImage(encodeURI(optImg));
                          }}
                          aria-label={`Open Option ${letter} in full screen`}
                          title="Full Screen Zoom"
                          className="shrink-0 w-8 h-8 rounded-lg bg-slate-900/80 hover:bg-slate-900 text-white flex items-center justify-center shadow-sm active:scale-95 transition-all"
                        >
                          <Maximize2 className="w-3.5 h-3.5" />
                        </button>
                      </div>
                    ) : (
                      <span className="text-[15px] sm:text-[16px] leading-relaxed font-medium">
                        <MathText text={optText} />
                      </span>
                    )}
                  </div>
                );
              })}
            </div>
          )}

          {/* View Solution Button (Answers & Solution Hidden Until Tapped) */}
          {!isSubmitted && !isSolutionRevealed && (
            <div className="pt-2 space-y-2">
              <button
                type="button"
                onClick={() => {
                  setRevealedSolutionMap((m) => ({ ...m, [currentQ.id]: true }));
                  setShowMentor(true);
                }}
                className="w-full py-3 rounded-2xl border-2 border-accent/70 bg-accent/5 hover:bg-accent/10 text-accent text-sm font-bold inline-flex items-center justify-center gap-2 transition-all active:scale-[0.99]"
              >
                <Lightbulb className="w-4 h-4" />
                <span>View Solution</span>
              </button>
              {!isSubjective && (
                <p className="text-center text-[11px] text-[#64748B]">
                  {isMultipleChoice
                    ? 'Select one or more options, or tap View Solution to check the explanation.'
                    : 'Select an option to check your answer, or tap View Solution.'}
                </p>
              )}
            </div>
          )}

          {/* Post-Submit / Revealed Review & Explanations Strip */}
          {(isSubmitted || isSolutionRevealed) && (
            <div className="w-full space-y-4 pt-2">
              {/* Verdict Strip (only when user actually submitted an MCQ/Numerical) */}
              {isSubmitted && (
                <div
                  className={`p-3.5 rounded-xl border flex items-center justify-between ${
                    isCorrect
                      ? 'bg-emerald-500/10 border-emerald-500/30 text-emerald-700 dark:text-emerald-300'
                      : 'bg-rose-500/10 border-rose-500/30 text-rose-700 dark:text-rose-300'
                  }`}
                >
                  <div className="flex items-center gap-2 text-sm font-semibold">
                    {isCorrect ? (
                      <>
                        <CheckCircle2 className="w-4 h-4 text-emerald-500" />
                        <span>Sahi Jawaab! (+4 Marks)</span>
                      </>
                    ) : (
                      <>
                        <XCircle className="w-4 h-4 text-rose-500" />
                        <span>
                          Galat (-1 Mark) · Correct:{' '}
                          {isTypingMode
                            ? currentQ.numericalAnswer
                            : isMultipleChoice
                              ? (currentQ.correctIndices ?? [])
                                  .map((i) => String.fromCharCode(65 + i))
                                  .join(', ')
                              : String.fromCharCode(65 + (currentQ.correctIndex ?? 0))}
                        </span>
                      </>
                    )}
                  </div>
                </div>
              )}

              {/* Official Final Answer Strip (MCQs & Numerical only — hidden for Subjective) */}
              {!isSubmitted && isSolutionRevealed && !isSubjective && (
                <div className="p-3.5 rounded-xl border bg-emerald-500/10 border-emerald-500/30 text-emerald-700 dark:text-emerald-300 flex items-start gap-2 text-sm font-semibold">
                  <CheckCircle2 className="w-4 h-4 text-emerald-500 shrink-0 mt-0.5" />
                  <span>
                    Answer:{' '}
                    {currentQ.numericalAnswer ? (
                      <MathText text={currentQ.numericalAnswer} />
                    ) : isMultipleChoice ? (
                      (currentQ.correctIndices ?? [])
                        .map((i) => String.fromCharCode(65 + i))
                        .join(', ')
                    ) : (
                      String.fromCharCode(65 + (currentQ.correctIndex ?? 0))
                    )}
                  </span>
                </div>
              )}

              {/* Mistake Tagger if Wrong */}
              {isSubmitted && !isCorrect && (
                <div className="p-4 rounded-xl bg-[#FAFAFB] dark:bg-[#0B0D10] border border-[#E5E7EB] dark:border-[#222834]">
                  <div className="text-xs font-semibold mb-2">
                    Galti kyun hui? (AI Plan isko track karega):
                  </div>
                  <div className="flex flex-wrap gap-2">
                    {REASONS.map((r) => (
                      <button
                        key={r}
                        type="button"
                        onClick={() => onTagMistakeReason(currentQ, r)}
                        className={`px-3 py-1.5 rounded-lg text-xs font-medium border transition-colors ${
                          taggedReason === r
                            ? 'bg-rose-500 text-white border-transparent'
                            : 'bg-white dark:bg-[#14181F] border-[#E5E7EB] dark:border-[#222834] text-[#64748B]'
                        }`}
                      >
                        {r}
                      </button>
                    ))}
                  </div>
                </div>
              )}

              {/* Step-by-step Solution */}
              <div className="p-4 rounded-xl bg-[#FAFAFB] dark:bg-[#0B0D10] border border-[#E5E7EB] dark:border-[#222834] space-y-3">
                <div className="text-xs font-semibold uppercase tracking-wider text-[#64748B]">
                  Step-by-Step Solution
                </div>
                {currentQ.solutionImage && !failedImgs[currentQ.solutionImage] && (
                  <div className="relative rounded-xl overflow-hidden bg-white p-2.5 border border-[#E5E7EB] dark:border-[#222834]">
                    <img
                      src={encodeURI(currentQ.solutionImage)}
                      alt={`Solution diagram for Question ${index + 1}`}
                      onClick={() => setZoomedImage(encodeURI(currentQ.solutionImage!))}
                      onError={() =>
                        setFailedImgs((prev) => ({ ...prev, [currentQ.solutionImage!]: true }))
                      }
                      className="w-full h-auto max-h-[280px] object-contain mx-auto select-none cursor-zoom-in"
                      draggable={false}
                    />
                    <button
                      type="button"
                      onClick={() => setZoomedImage(encodeURI(currentQ.solutionImage!))}
                      aria-label="Open solution diagram in full screen"
                      title="Full Screen Zoom"
                      className="absolute bottom-2 right-2 w-8 h-8 rounded-lg bg-slate-900/80 hover:bg-slate-900 text-white backdrop-blur-sm flex items-center justify-center shadow-md active:scale-95 transition-all"
                    >
                      <Maximize2 className="w-4 h-4" />
                    </button>
                  </div>
                )}
                <div className="space-y-3">
                  {currentQ.solutionSteps.map((step, i) => (
                    <div key={i} className="flex items-start gap-3">
                      <span className="w-6 h-6 rounded-lg bg-accent/10 text-accent font-mono text-xs font-bold flex items-center justify-center shrink-0 mt-0.5">
                        {i + 1}
                      </span>
                      <div className="flex-1 text-sm leading-[1.7] text-[#1E293B] dark:text-slate-200">
                        <MathText text={step} />
                      </div>
                    </div>
                  ))}
                </div>
              </div>

              {/* Expandable AI Hinglish Mentor */}
              <div className="rounded-xl border border-accent overflow-hidden">
                <button
                  type="button"
                  onClick={() => setShowMentor((s) => !s)}
                  className="w-full px-4 py-3 bg-accent-soft text-accent flex items-center justify-between text-xs font-semibold"
                >
                  <span className="inline-flex items-center gap-2">
                    <Sparkles className="w-4 h-4" /> AI Mentor — Desi Hinglish Explanation &amp; Trick
                  </span>
                  {showMentor ? (
                    <ChevronUp className="w-4 h-4" />
                  ) : (
                    <ChevronDown className="w-4 h-4" />
                  )}
                </button>
                {showMentor && (
                  <div className="p-4 bg-white dark:bg-[#14181F] space-y-3 text-sm leading-relaxed">
                    <p>
                      <MathText text={currentQ.hinglishMentorNote} />
                    </p>
                    <div className="p-3 rounded-lg bg-amber-500/10 border border-amber-500/25 flex items-start gap-2 text-xs">
                      <Zap className="w-4 h-4 text-amber-500 shrink-0 mt-0.5" />
                      <span>
                        <strong className="font-semibold">Exam Shortcut:</strong>{' '}
                        <MathText text={currentQ.shortcutTrick} />
                      </span>
                    </div>
                  </div>
                )}
              </div>

              {/* Interactive Gemini AI Doubt Solver Button & Inline Output */}
              <button
                type="button"
                onClick={() => setAiSheetOpen((o) => !o)}
                className="w-full py-3 px-4 rounded-xl bg-gradient-to-r from-[#2563EB] to-[#7C3AED] hover:opacity-95 text-white text-xs font-bold inline-flex items-center justify-between shadow-md active:scale-[0.99] transition-all"
              >
                <span className="inline-flex items-center gap-2">
                  <Sparkles className="w-4 h-4" />
                  <span>Ask Doubt in Hinglish</span>
                </span>
                {aiSheetOpen ? (
                  <ChevronUp className="w-4 h-4" />
                ) : (
                  <ChevronDown className="w-4 h-4" />
                )}
              </button>

              {aiSheetOpen && currentQ && (
                <AskAiMentorSheet
                  key={currentQ.id}
                  question={currentQ}
                  planTier={planTier}
                  onOpenPricing={onOpenPricing}
                  onClose={() => setAiSheetOpen(false)}
                />
              )}
            </div>
          )}
        </div>
      </main>

      {/* 3. Bottom Sticky Bar (Screenshot 1 Authentic Bottom Navigation) */}
      <footer className="absolute bottom-0 inset-x-0 z-20 h-16 px-3 sm:px-4 bg-white dark:bg-[#14181F] border-t border-[#E5E7EB] dark:border-[#222834] flex items-center justify-between gap-2.5 shadow-lg">
        {/* Eraser / Clear Button */}
        <button
          type="button"
          onClick={handleClear}
          aria-label="Clear Response"
          title="Clear Response"
          className="w-10 h-10 rounded-xl border border-[#E5E7EB] dark:border-[#222834] text-[#64748B] hover:text-[#0F172A] dark:hover:text-white flex items-center justify-center shrink-0 active:scale-95 transition-all"
        >
          <Eraser className="w-4 h-4" />
        </button>

        {/* Prev & Save & Next Buttons */}
        <div className="flex items-center gap-2 flex-1 justify-end">
          <button
            type="button"
            disabled={index === 0}
            onClick={goPrev}
            className="h-10 px-4 rounded-xl border border-[#E5E7EB] dark:border-[#222834] text-xs font-semibold whitespace-nowrap shrink-0 disabled:opacity-40 hover:bg-slate-50 dark:hover:bg-[#1A2029] active:scale-95 transition-all"
          >
            Prev
          </button>

          <button
            type="button"
            onClick={handleCheckOrSaveNext}
            className="h-10 px-5 rounded-xl bg-accent hover:bg-accent-hover text-white text-xs sm:text-sm font-bold whitespace-nowrap inline-flex items-center justify-center flex-1 sm:flex-initial transition-all shadow-md active:scale-95"
          >
            {index < questions.length - 1
              ? 'Save & Next →'
              : isExemplar
                ? 'Finish →'
                : 'Review & Submit →'}
          </button>
        </div>
      </footer>

      {/* Question Palette Drawer */}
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
                <h3 className="font-display font-bold text-base">Question Palette</h3>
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
                        setIndex(idx);
                        setPaletteOpen(false);
                      }}
                      className={`h-10 rounded-xl border font-mono text-xs font-bold ${cls} ${
                        index === idx ? 'ring-2 ring-offset-2 ring-accent' : ''
                      }`}
                    >
                      {idx + 1}
                    </button>
                  );
                })}
              </div>
            </div>

            {!isExemplar && (
              <button
                type="button"
                onClick={() => {
                  setPaletteOpen(false);
                  setConfirmSubmitOpen(true);
                }}
                className="shrink-0 mt-4 w-full py-3 rounded-xl bg-accent hover:bg-accent-hover text-white text-sm font-semibold transition-colors"
              >
                Submit Practice
              </button>
            )}
          </div>
        </div>
      )}

      {/* Interactive Digital OMR Sheet Drawer */}
      {!isExemplar && omrOpen && (
        <div className="fixed inset-0 z-40 bg-black/50 flex justify-end">
          <div className="w-80 max-w-full bg-white dark:bg-[#14181F] h-full p-5 flex flex-col border-l border-[#E5E7EB] dark:border-[#222834]">
            <div className="flex items-center justify-between mb-2">
              <div>
                <h3 className="font-display font-bold text-base">Digital OMR Sheet</h3>
                <p className="text-[11px] text-[#64748B]">Real bubble filling simulator</p>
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
                          setIndex(idx);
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
                              onClick={() => {
                                handleSelectOption(optIdx);
                                setResponses((prev) => ({ ...prev, [q.id]: optIdx }));
                              }}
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
                  Is set mein koi MCQ option-based question nahi hai.
                </div>
              )}
            </div>
          </div>
        </div>
      )}

      {/* Final Submit Confirmation Modal */}
      {!isExemplar && confirmSubmitOpen && (
        <div className="fixed inset-0 z-50 bg-black/60 backdrop-blur-sm flex items-center justify-center p-4">
          <div className="w-full max-w-sm p-6 rounded-3xl bg-white dark:bg-[#14181F] border border-[#E5E7EB] dark:border-[#222834] space-y-5 shadow-2xl">
            <div>
              <h3 className="font-display font-bold text-lg">Final Submit Karein?</h3>
              <p className="text-xs text-[#64748B] mt-1 leading-relaxed">
                Aapka practice session complete ho jayega aur accurate result display hoga.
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
                onClick={() => setConfirmSubmitOpen(false)}
                className="flex-1 py-2.5 rounded-xl border border-[#E5E7EB] dark:border-[#222834] text-xs font-semibold hover:bg-slate-50 dark:hover:bg-[#1A2029]"
              >
                Wapas Jao
              </button>
              <button
                type="button"
                onClick={() => {
                  setConfirmSubmitOpen(false);
                  setFinished(true);
                }}
                className="flex-1 py-2.5 rounded-xl bg-accent hover:bg-accent-hover text-white text-xs font-bold transition-all shadow-md"
              >
                Confirm Submit
              </button>
            </div>
          </div>
        </div>
      )}

      {/* Exit Confirmation Modal */}
      {exitConfirmOpen && (
        <div className="fixed inset-0 z-[90] bg-black/65 backdrop-blur-sm flex items-center justify-center p-4">
          <div className="w-full max-w-sm rounded-3xl bg-white dark:bg-[#14181F] border border-[#E5E7EB] dark:border-[#222834] p-6 space-y-4 shadow-2xl">
            <div className="space-y-1.5">
              <h3 className="font-display font-bold text-base text-[#0F172A] dark:text-white">
                Are you really want to exit?
              </h3>
              <p className="text-xs text-[#64748B] dark:text-[#94A3B8] leading-relaxed">
                Your current practice session will end.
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

      {/* Fullscreen Image Zoom Lightbox */}
      {zoomedImage && (
        <div
          onClick={() => setZoomedImage(null)}
          className="fixed inset-0 z-[100] bg-black/90 backdrop-blur-sm flex items-center justify-center p-3 sm:p-6"
        >
          <button
            type="button"
            onClick={() => setZoomedImage(null)}
            aria-label="Close zoom"
            className="absolute top-4 right-4 w-10 h-10 rounded-full bg-white/15 hover:bg-white/25 text-white flex items-center justify-center transition-colors"
          >
            <X className="w-5 h-5" />
          </button>
          <div
            onClick={(e) => e.stopPropagation()}
            className="w-full max-w-4xl max-h-[90vh] overflow-auto rounded-2xl bg-white p-3 sm:p-5 shadow-2xl"
          >
            <img
              src={zoomedImage}
              alt="Question Full View"
              className="w-full h-auto object-contain mx-auto"
            />
          </div>
        </div>
      )}
    </div>
  );
};
