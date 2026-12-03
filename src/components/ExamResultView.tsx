import React, { useMemo, useState } from 'react';
import {
  AlertCircle,
  ArrowLeft,
  ArrowRight,
  BookOpen,
  CheckCircle2,
  ChevronDown,
  ChevronRight,
  ChevronUp,
  Copy,
  Lightbulb,
  Share2,
  Sparkles,
  TrendingUp,
  Trophy,
  X,
  XCircle,
} from 'lucide-react';
import { formatIndianNumber, predictRank } from '../data/rankPredictor';
import { useBackHandler } from '../lib/backNavigation';
import { ExamAttempt, LiveExamMeta, Question } from '../types';
import { LeaderboardSheet } from './LeaderboardSheet';
import { MathText } from './MathText';

interface ExamResultViewProps {
  studentName: string;
  userEmail?: string;
  attempt: ExamAttempt;
  examMeta?: LiveExamMeta | undefined;
  showPredictedPercentile?: boolean;
  reviewQuestions?: Question[];
  reviewResponses?: Record<string, string | number>;
  onBack: () => void;
  onOpenStudyPlan: () => void;
  onPracticeChapter?: (chapterId: string, chapterName: string) => void;
  onShowToast: (msg: string) => void;
}

type ResultTab = 'overview' | 'rank' | 'solutions';
type SolutionFilter = 'all' | 'wrong' | 'skipped' | 'correct';

const SUBJECT_DOT: Record<string, string> = {
  Physics: 'bg-sky-500',
  Chemistry: 'bg-violet-500',
  Mathematics: 'bg-amber-500',
  Biology: 'bg-emerald-500',
};

const SUBJECT_BAR: Record<string, string> = {
  Physics: 'bg-sky-500',
  Chemistry: 'bg-violet-500',
  Mathematics: 'bg-amber-500',
  Biology: 'bg-emerald-500',
};

function evaluateQuestionStatus(
  q: Question,
  ans: string | number | undefined
): 'correct' | 'wrong' | 'skipped' {
  if (ans === undefined || ans === '') return 'skipped';
  if (q.format === 'Numerical') {
    const expected = (q.numericalAnswer ?? '').trim().toLowerCase();
    const actual = String(ans).trim().toLowerCase();
    return expected && actual === expected ? 'correct' : 'wrong';
  }
  return Number(ans) === q.correctIndex ? 'correct' : 'wrong';
}

export const ExamResultView: React.FC<ExamResultViewProps> = ({
  studentName,
  userEmail,
  attempt,
  showPredictedPercentile = true,
  reviewQuestions,
  reviewResponses,
  onBack,
  onOpenStudyPlan,
  onPracticeChapter,
  onShowToast,
}) => {
  const [activeTab, setActiveTab] = useState<ResultTab>('overview');
  const [solFilter, setSolFilter] = useState<SolutionFilter>('all');
  const [expandedSolIds, setExpandedSolIds] = useState<Record<string, boolean>>({});
  const [shareModalOpen, setShareModalOpen] = useState(false);
  const [leaderboardOpen, setLeaderboardOpen] = useState(false);
  const [extraBoost, setExtraBoost] = useState(attempt.track === 'NEET' ? 44 : 24);

  useBackHandler(
    true,
    () => {
      if (leaderboardOpen) {
        setLeaderboardOpen(false);
        return true;
      }
      if (shareModalOpen) {
        setShareModalOpen(false);
        return true;
      }
      if (activeTab !== 'overview') {
        setActiveTab('overview');
        return true;
      }
      onBack();
      return true;
    },
    30
  );

  const rankInfo = predictRank(attempt.track, attempt.score);
  const simulatedScore = Math.min(attempt.maxScore, attempt.score + extraBoost);
  const simulatedRank = predictRank(attempt.track, simulatedScore);

  const totalQuestions =
    attempt.correctCount + attempt.wrongCount + attempt.unattemptedCount;
  const attemptedCount = attempt.correctCount + attempt.wrongCount;

  const scorePct = Math.max(
    0,
    Math.min(100, Math.round((attempt.score / Math.max(1, attempt.maxScore)) * 100))
  );
  const radius = 44;
  const circumference = 2 * Math.PI * radius;
  const strokeDashoffset = circumference - (scorePct / 100) * circumference;

  const cutoffPct = Math.min(
    100,
    Math.max(0, Math.round((rankInfo.cutoffScore / Math.max(1, attempt.maxScore)) * 100))
  );
  const userPosPct = Math.min(100, Math.max(2, scorePct));

  const reviewItems = useMemo(() => {
    if (!reviewQuestions || reviewQuestions.length === 0) return [];
    const resp = reviewResponses ?? {};
    return reviewQuestions.map((q, idx) => ({
      index: idx + 1,
      question: q,
      userAnswer: resp[q.id],
      status: evaluateQuestionStatus(q, resp[q.id]),
    }));
  }, [reviewQuestions, reviewResponses]);

  const filteredReviewItems = useMemo(() => {
    if (solFilter === 'all') return reviewItems;
    return reviewItems.filter((item) => item.status === solFilter);
  }, [reviewItems, solFilter]);

  const reviewCounts = useMemo(() => {
    let wrong = 0;
    let skipped = 0;
    let correct = 0;
    for (const it of reviewItems) {
      if (it.status === 'wrong') wrong++;
      else if (it.status === 'skipped') skipped++;
      else correct++;
    }
    return { all: reviewItems.length, wrong, skipped, correct };
  }, [reviewItems]);

  const handleCopyShare = async () => {
    const msg = `🔥 My ${attempt.examTitle} Result on RankPulse:\nScore: ${attempt.score}/${attempt.maxScore} (${attempt.accuracyPercent}% Accuracy)\nEst. All-India Rank: ~${formatIndianNumber(rankInfo.estimatedRank)} out of ${attempt.track === 'NEET' ? '24 Lakh' : '14 Lakh'}\nNext Target after 3-Day AI Plan: ${simulatedScore}/${attempt.maxScore}! 💪`;
    try {
      await navigator.clipboard.writeText(msg);
      onShowToast('Result summary copied!');
    } catch {
      onShowToast('Ready to share your rank!');
    }
  };

  const handleReviewMistakesClick = () => {
    setSolFilter(reviewCounts.wrong > 0 ? 'wrong' : 'all');
    setActiveTab('solutions');
  };

  const toggleSolution = (qid: string) => {
    setExpandedSolIds((prev) => ({ ...prev, [qid]: !prev[qid] }));
  };

  const tabs: { id: ResultTab; label: string }[] = [
    { id: 'overview', label: 'Overview' },
    ...(showPredictedPercentile ? [{ id: 'rank' as const, label: 'Rank & Sim' }] : []),
    { id: 'solutions', label: 'Solutions' },
  ];

  return (
    <div className="pb-24 space-y-4">
      {/* 1. Sleek Minimal Top Header */}
      <div className="sticky top-0 z-20 -mx-3.5 px-3.5 pt-3 pb-2.5 -mt-3.5 bg-[#F8FAFC]/95 dark:bg-[#0B0E14]/95 backdrop-blur-md border-b border-slate-200/70 dark:border-white/[0.06] flex items-center justify-between gap-2">
        <button
          type="button"
          onClick={onBack}
          className="inline-flex items-center gap-1.5 px-2 py-1.5 -ml-2 rounded-lg text-xs font-semibold text-slate-600 dark:text-slate-300 hover:text-slate-900 dark:hover:text-white transition-colors"
        >
          <ArrowLeft className="w-4 h-4" />
          <span>Back</span>
        </button>

        <span className="font-display text-xs font-semibold tracking-wide text-slate-500 dark:text-slate-400">
          Test Report
        </span>

        <div className="flex items-center gap-1.5">
          <button
            type="button"
            onClick={() => setLeaderboardOpen(true)}
            aria-label="Leaderboard"
            title="Leaderboard"
            className="w-8 h-8 rounded-xl bg-amber-500/10 border border-amber-500/20 text-amber-500 flex items-center justify-center hover:bg-amber-500/20 transition-colors"
          >
            <Trophy className="w-3.5 h-3.5" />
          </button>

          <button
            type="button"
            onClick={() => setShareModalOpen(true)}
            aria-label="Share Result"
            title="Share Result"
            className="w-8 h-8 rounded-xl bg-white dark:bg-[#131722] border border-slate-200 dark:border-white/[0.08] text-slate-600 dark:text-slate-300 flex items-center justify-center hover:text-blue-600 dark:hover:text-blue-400 transition-colors"
          >
            <Share2 className="w-3.5 h-3.5" />
          </button>
        </div>
      </div>

      {/* 2. Unified Hero Card */}
      <div className="p-5 rounded-2xl bg-white dark:bg-[#131722] border border-slate-200/80 dark:border-white/[0.07] space-y-5">
        <div className="flex items-start justify-between gap-3">
          <div className="min-w-0">
            <h1 className="font-display text-[15px] font-bold leading-snug text-slate-900 dark:text-white truncate">
              {attempt.examTitle}
            </h1>
            <p className="text-[11px] text-slate-500 dark:text-slate-400 mt-0.5">
              {attempt.dateLabel} · {attempt.timeSpentMin}m spent
            </p>
          </div>
          {showPredictedPercentile && (
            <button
              type="button"
              onClick={() => setActiveTab('rank')}
              className="shrink-0 px-2.5 py-1 rounded-full bg-blue-500/10 border border-blue-500/20 text-[11px] font-mono font-semibold text-blue-600 dark:text-blue-400 tabular-nums hover:bg-blue-500/15 transition-colors"
            >
              {rankInfo.percentile}%ile
            </button>
          )}
        </div>

        {/* Score Ring + Rank Side-by-Side */}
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
                stroke="var(--accent)"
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
                {attempt.score}
              </span>
              <span className="text-[11px] font-mono text-slate-400 dark:text-slate-500 mt-0.5 tabular-nums">
                /{attempt.maxScore}
              </span>
            </div>
          </div>

          <div className="flex-1 min-w-0 space-y-1">
            {showPredictedPercentile ? (
              <>
                <div className="text-[10px] font-medium uppercase tracking-wider text-slate-400 dark:text-slate-500">
                  Est. All-India Rank
                </div>
                <div className="font-mono text-lg font-bold text-slate-900 dark:text-white tabular-nums">
                  ~{formatIndianNumber(rankInfo.estimatedRank)}
                </div>
                <div className="text-[11px] text-slate-500 dark:text-slate-400">
                  out of {attempt.track === 'NEET' ? '24 Lakh' : '14 Lakh'} aspirants
                </div>
              </>
            ) : (
              <>
                <div className="text-[10px] font-medium uppercase tracking-wider text-slate-400 dark:text-slate-500">
                  Overall Score
                </div>
                <div className="font-mono text-lg font-bold text-slate-900 dark:text-white tabular-nums">
                  {scorePct}%
                </div>
                <div className="text-[11px] text-slate-500 dark:text-slate-400">
                  {attemptedCount} of {totalQuestions} attempted
                </div>
              </>
            )}
          </div>
        </div>

        {/* 3 Clean Unambiguous Stat Tiles */}
        <div className="grid grid-cols-3 gap-2 pt-3 border-t border-slate-100 dark:border-white/[0.06]">
          <div className="p-2.5 rounded-xl bg-slate-50 dark:bg-white/[0.03] text-center">
            <div className="font-mono text-base font-bold text-emerald-600 dark:text-emerald-400 tabular-nums">
              {attempt.correctCount}
            </div>
            <div className="text-[10px] font-medium text-slate-500 dark:text-slate-400">
              Correct
            </div>
            <div className="text-[10px] font-mono text-emerald-600/80 dark:text-emerald-400/80 tabular-nums mt-0.5">
              +{attempt.correctCount * 4} marks
            </div>
          </div>

          <div className="p-2.5 rounded-xl bg-slate-50 dark:bg-white/[0.03] text-center">
            <div
              className={`font-mono text-base font-bold tabular-nums ${
                attempt.wrongCount > 0
                  ? 'text-rose-600 dark:text-rose-400'
                  : 'text-slate-700 dark:text-slate-300'
              }`}
            >
              {attempt.wrongCount}
            </div>
            <div className="text-[10px] font-medium text-slate-500 dark:text-slate-400">
              Wrong
            </div>
            <div
              className={`text-[10px] font-mono tabular-nums mt-0.5 ${
                attempt.negativeMarksLost > 0
                  ? 'text-rose-600/80 dark:text-rose-400/80'
                  : 'text-slate-400 dark:text-slate-500'
              }`}
            >
              -{attempt.negativeMarksLost} marks
            </div>
          </div>

          <div className="p-2.5 rounded-xl bg-slate-50 dark:bg-white/[0.03] text-center">
            <div className="font-mono text-base font-bold text-slate-900 dark:text-white tabular-nums">
              {attempt.accuracyPercent}%
            </div>
            <div className="text-[10px] font-medium text-slate-500 dark:text-slate-400">
              Accuracy
            </div>
            <div className="text-[10px] font-mono text-slate-400 dark:text-slate-500 tabular-nums mt-0.5">
              {attemptedCount}/{totalQuestions} att
            </div>
          </div>
        </div>
      </div>

      {/* 3. Segmented Tab Bar */}
      <div
        className={`p-1 rounded-xl bg-slate-200/70 dark:bg-[#131722] border border-slate-200/80 dark:border-white/[0.06] grid gap-1 ${
          tabs.length === 3 ? 'grid-cols-3' : 'grid-cols-2'
        }`}
      >
        {tabs.map((tab) => {
          const active = activeTab === tab.id;
          return (
            <button
              key={tab.id}
              type="button"
              onClick={() => setActiveTab(tab.id)}
              className={`py-2 px-2 rounded-lg text-xs font-semibold transition-all ${
                active
                  ? 'bg-white dark:bg-[#1E2433] text-slate-900 dark:text-white shadow-sm'
                  : 'text-slate-500 dark:text-slate-400 hover:text-slate-800 dark:hover:text-slate-200'
              }`}
            >
              {tab.label}
            </button>
          );
        })}
      </div>

      {/* TAB 1: OVERVIEW */}
      {activeTab === 'overview' && (
        <div className="space-y-4">
          {/* Subject Breakdown */}
          <div className="p-4 rounded-2xl bg-white dark:bg-[#131722] border border-slate-200/80 dark:border-white/[0.07] space-y-4">
            <h2 className="font-display text-xs font-bold uppercase tracking-wider text-slate-400 dark:text-slate-500">
              Subject Breakdown
            </h2>

            <div className="space-y-3.5">
              {attempt.subjectBreakdown.map((sub) => {
                const pct = Math.max(
                  0,
                  Math.min(100, Math.round((sub.score / Math.max(1, sub.maxScore)) * 100))
                );
                const dotCls = SUBJECT_DOT[sub.subject] ?? 'bg-blue-500';
                const barCls = SUBJECT_BAR[sub.subject] ?? 'bg-blue-500';
                return (
                  <div key={sub.subject} className="space-y-1.5">
                    <div className="flex items-center justify-between gap-2 text-xs">
                      <div className="flex items-center gap-2 min-w-0">
                        <span className={`w-2 h-2 rounded-full shrink-0 ${dotCls}`} />
                        <span className="font-semibold text-slate-800 dark:text-slate-100 truncate">
                          {sub.subject}
                        </span>
                      </div>
                      <div className="flex items-center gap-2 font-mono tabular-nums whitespace-nowrap">
                        <span className="text-slate-900 dark:text-white font-bold">
                          {sub.score}
                          <span className="text-slate-400 dark:text-slate-500 font-normal">
                            /{sub.maxScore}
                          </span>
                        </span>
                        <span className="text-slate-300 dark:text-slate-700">·</span>
                        <span
                          className={
                            sub.wrong > 0
                              ? 'text-rose-500 font-medium'
                              : 'text-slate-400 dark:text-slate-500'
                          }
                        >
                          {sub.wrong} wrong
                        </span>
                      </div>
                    </div>
                    <div className="h-1.5 rounded-full bg-slate-100 dark:bg-white/[0.06] overflow-hidden">
                      <div
                        className={`h-full rounded-full transition-all duration-500 ${barCls}`}
                        style={{ width: `${pct}%` }}
                      />
                    </div>
                  </div>
                );
              })}
            </div>
          </div>

          {/* 4. Actionable Focus Chapters */}
          {attempt.weakChapterNames.length > 0 && (
            <div className="p-4 rounded-2xl bg-white dark:bg-[#131722] border border-slate-200/80 dark:border-white/[0.07] space-y-3">
              <div className="flex items-center justify-between">
                <h2 className="font-display text-xs font-bold uppercase tracking-wider text-slate-400 dark:text-slate-500">
                  Focus Chapters
                </h2>
                <span className="text-[10px] font-medium text-amber-600 dark:text-amber-400">
                  Needs revision
                </span>
              </div>

              <div className="divide-y divide-slate-100 dark:divide-white/[0.05]">
                {attempt.weakChapterNames.map((name, idx) => {
                  const chId = attempt.weakChapterIds[idx] ?? '';
                  return (
                    <button
                      key={`${name}-${idx}`}
                      type="button"
                      onClick={() => {
                        if (onPracticeChapter && chId) {
                          onPracticeChapter(chId, name);
                        } else {
                          onOpenStudyPlan();
                        }
                      }}
                      className="w-full py-2.5 first:pt-0.5 last:pb-0.5 flex items-center justify-between gap-3 text-left group"
                    >
                      <div className="flex items-center gap-2.5 min-w-0">
                        <span className="w-1.5 h-1.5 rounded-full bg-amber-500 shrink-0" />
                        <span className="text-xs font-medium text-slate-800 dark:text-slate-200 group-hover:text-blue-600 dark:group-hover:text-blue-400 transition-colors truncate">
                          {name}
                        </span>
                      </div>
                      <span className="shrink-0 inline-flex items-center gap-0.5 text-[11px] font-semibold text-blue-600 dark:text-blue-400">
                        Practice
                        <ChevronRight className="w-3.5 h-3.5" />
                      </span>
                    </button>
                  );
                })}
              </div>
            </div>
          )}
        </div>
      )}

      {/* TAB 2: RANK & SIMULATOR */}
      {activeTab === 'rank' && showPredictedPercentile && (
        <div className="space-y-4">
          <div className="p-4 rounded-2xl bg-white dark:bg-[#131722] border border-slate-200/80 dark:border-white/[0.07] space-y-4">
            <div className="flex items-start justify-between gap-2">
              <div>
                <h2 className="font-display text-xs font-bold uppercase tracking-wider text-slate-400 dark:text-slate-500">
                  Cutoff Benchmark
                </h2>
                <p className="text-xs font-semibold text-slate-800 dark:text-slate-100 mt-1">
                  {rankInfo.cutoffLabel}
                </p>
              </div>
              <div className="text-right font-mono tabular-nums">
                <div className="text-base font-bold text-blue-600 dark:text-blue-400">
                  {rankInfo.percentile}%ile
                </div>
                <div className="text-[10px] text-slate-500 dark:text-slate-400">
                  ~{formatIndianNumber(rankInfo.estimatedRank)}
                </div>
              </div>
            </div>

            <div className="space-y-2 pt-1">
              <div className="relative h-2 rounded-full bg-slate-100 dark:bg-white/[0.07] overflow-visible">
                <div
                  className="h-full rounded-full bg-blue-600 dark:bg-blue-500 transition-all"
                  style={{ width: `${userPosPct}%` }}
                />
                <div
                  title={rankInfo.cutoffLabel}
                  className="absolute -top-1.5 w-0.5 h-5 bg-amber-500 rounded-full"
                  style={{ left: `${cutoffPct}%` }}
                />
              </div>
              <div className="flex items-center justify-between text-[10px] font-mono text-slate-400 dark:text-slate-500 tabular-nums">
                <span>0</span>
                <span className="text-amber-600 dark:text-amber-400 font-semibold">
                  Cutoff: {rankInfo.cutoffScore}
                </span>
                <span>{attempt.maxScore}</span>
              </div>
            </div>
          </div>

          <div className="p-4 rounded-2xl bg-white dark:bg-[#131722] border border-slate-200/80 dark:border-white/[0.07] space-y-4">
            <div className="flex items-center justify-between gap-2">
              <span className="inline-flex items-center gap-1.5 text-xs font-bold text-slate-900 dark:text-white">
                <TrendingUp className="w-4 h-4 text-blue-600 dark:text-blue-400" />
                Score Jump Simulator
              </span>
              <span className="px-2 py-0.5 rounded-md bg-blue-500/10 text-blue-600 dark:text-blue-400 font-mono text-[11px] font-bold tabular-nums">
                +{extraBoost} marks
              </span>
            </div>

            <input
              type="range"
              min={0}
              max={attempt.track === 'NEET' ? 120 : 60}
              step={4}
              value={extraBoost}
              onChange={(e) => setExtraBoost(Number(e.target.value))}
              className="w-full accent-blue-600 cursor-pointer"
            />

            <div className="grid grid-cols-2 gap-2.5 pt-1">
              <div className="p-3 rounded-xl bg-slate-50 dark:bg-white/[0.03]">
                <div className="text-[10px] text-slate-500 dark:text-slate-400">
                  Simulated Score
                </div>
                <div className="font-mono text-base font-bold text-slate-900 dark:text-white tabular-nums mt-0.5">
                  {simulatedScore}
                  <span className="text-xs font-normal text-slate-400">/{attempt.maxScore}</span>
                </div>
              </div>
              <div className="p-3 rounded-xl bg-slate-50 dark:bg-white/[0.03]">
                <div className="text-[10px] text-slate-500 dark:text-slate-400">
                  Projected Rank
                </div>
                <div className="font-mono text-base font-bold text-emerald-600 dark:text-emerald-400 tabular-nums mt-0.5">
                  ~{formatIndianNumber(simulatedRank.estimatedRank)}
                </div>
              </div>
            </div>
          </div>
        </div>
      )}

      {/* TAB 3: SOLUTIONS & MISTAKE REVIEW */}
      {activeTab === 'solutions' && (
        <div className="space-y-3">
          {reviewItems.length === 0 ? (
            <div className="p-6 rounded-2xl bg-white dark:bg-[#131722] border border-slate-200/80 dark:border-white/[0.07] text-center space-y-2.5">
              <div className="w-10 h-10 rounded-full bg-slate-100 dark:bg-white/[0.05] text-slate-400 flex items-center justify-center mx-auto">
                <BookOpen className="w-5 h-5" />
              </div>
              <div className="text-sm font-semibold text-slate-800 dark:text-slate-200">
                Question review available right after test submission
              </div>
              <p className="text-xs text-slate-500 dark:text-slate-400">
                You can target your weak chapters from the Overview tab or open your 3-Day AI Plan.
              </p>
            </div>
          ) : (
            <>
              <div className="flex items-center gap-1.5 overflow-x-auto pb-0.5">
                {(
                  [
                    { id: 'all', label: `All (${reviewCounts.all})` },
                    { id: 'wrong', label: `Wrong (${reviewCounts.wrong})` },
                    { id: 'skipped', label: `Skipped (${reviewCounts.skipped})` },
                    { id: 'correct', label: `Correct (${reviewCounts.correct})` },
                  ] as { id: SolutionFilter; label: string }[]
                ).map((f) => {
                  const active = solFilter === f.id;
                  return (
                    <button
                      key={f.id}
                      type="button"
                      onClick={() => setSolFilter(f.id)}
                      className={`shrink-0 px-3 py-1.5 rounded-full text-[11px] font-semibold transition-colors ${
                        active
                          ? 'bg-slate-900 dark:bg-white text-white dark:text-slate-900'
                          : 'bg-white dark:bg-[#131722] border border-slate-200 dark:border-white/[0.07] text-slate-600 dark:text-slate-300'
                      }`}
                    >
                      {f.label}
                    </button>
                  );
                })}
              </div>

              {filteredReviewItems.length === 0 ? (
                <div className="p-6 rounded-2xl bg-white dark:bg-[#131722] border border-slate-200/80 dark:border-white/[0.07] text-center text-xs text-slate-500 dark:text-slate-400">
                  No questions match this filter.
                </div>
              ) : (
                <div className="space-y-3">
                  {filteredReviewItems.map(({ index, question: q, userAnswer, status }) => {
                    const isOpen = !!expandedSolIds[q.id];
                    const correctLabel =
                      q.format === 'Numerical'
                        ? q.numericalAnswer ?? '—'
                        : q.correctIndex !== undefined
                          ? `(${String.fromCharCode(65 + q.correctIndex)}) ${
                              q.options?.[q.correctIndex] ?? ''
                            }`
                          : '—';
                    const userLabel =
                      status === 'skipped'
                        ? 'Not attempted'
                        : q.format === 'Numerical'
                          ? String(userAnswer)
                          : `(${String.fromCharCode(65 + Number(userAnswer))}) ${
                              q.options?.[Number(userAnswer)] ?? ''
                            }`;

                    return (
                      <div
                        key={q.id}
                        className="p-4 rounded-2xl bg-white dark:bg-[#131722] border border-slate-200/80 dark:border-white/[0.07] space-y-3"
                      >
                        <div className="flex items-center justify-between gap-2">
                          <div className="flex items-center gap-2">
                            <span className="font-mono text-xs font-bold text-slate-900 dark:text-white">
                              Q{index}
                            </span>
                            <span className="text-[10px] font-medium px-2 py-0.5 rounded-md bg-slate-100 dark:bg-white/[0.05] text-slate-500 dark:text-slate-400">
                              {q.subject}
                            </span>
                          </div>
                          {status === 'correct' && (
                            <span className="inline-flex items-center gap-1 text-[11px] font-semibold text-emerald-600 dark:text-emerald-400">
                              <CheckCircle2 className="w-3.5 h-3.5" /> +4
                            </span>
                          )}
                          {status === 'wrong' && (
                            <span className="inline-flex items-center gap-1 text-[11px] font-semibold text-rose-500">
                              <XCircle className="w-3.5 h-3.5" /> -1
                            </span>
                          )}
                          {status === 'skipped' && (
                            <span className="inline-flex items-center gap-1 text-[11px] font-medium text-slate-400">
                              <AlertCircle className="w-3.5 h-3.5" /> Skipped
                            </span>
                          )}
                        </div>

                        <div className="text-xs leading-relaxed text-slate-800 dark:text-slate-200">
                          <MathText text={q.prompt} />
                        </div>

                        <div className="grid grid-cols-1 gap-1.5 text-[11px] pt-1">
                          <div className="px-3 py-2 rounded-xl bg-slate-50 dark:bg-white/[0.03] flex items-start gap-2">
                            <span className="text-slate-400 shrink-0">Your answer:</span>
                            <span
                              className={
                                status === 'correct'
                                  ? 'text-emerald-600 dark:text-emerald-400 font-medium'
                                  : status === 'wrong'
                                    ? 'text-rose-500 font-medium'
                                    : 'text-slate-400'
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
                              onClick={() => toggleSolution(q.id)}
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
                  })}
                </div>
              )}
            </>
          )}
        </div>
      )}

      {/* 5. Sticky Bottom Action Bar */}
      <div className="fixed bottom-0 left-0 right-0 z-30 flex justify-center pointer-events-none">
        <div className="w-full max-w-[420px] px-3.5 py-3 bg-[#F8FAFC]/95 dark:bg-[#0B0E14]/95 backdrop-blur-md border-t border-slate-200/80 dark:border-white/[0.07] flex items-center gap-2.5 pointer-events-auto">
          <button
            type="button"
            onClick={handleReviewMistakesClick}
            className="flex-1 py-3 px-3 rounded-xl bg-white dark:bg-[#131722] border border-slate-200 dark:border-white/[0.1] text-slate-800 dark:text-slate-100 font-semibold text-xs flex items-center justify-center gap-1.5 hover:bg-slate-50 dark:hover:bg-white/[0.05] transition-colors"
          >
            <BookOpen className="w-3.5 h-3.5 shrink-0" />
            <span>Review Mistakes</span>
          </button>

          <button
            type="button"
            onClick={onOpenStudyPlan}
            className="flex-[1.2] py-3 px-3.5 rounded-xl bg-accent hover:bg-accent-hover text-white font-semibold text-xs flex items-center justify-center gap-1.5 shadow-sm transition-colors"
          >
            <Sparkles className="w-3.5 h-3.5 shrink-0" />
            <span>3-Day AI Plan</span>
            <ArrowRight className="w-3.5 h-3.5 shrink-0" />
          </button>
        </div>
      </div>

      {/* Shareable Rank Card Modal */}
      {shareModalOpen && (
        <div className="fixed inset-0 z-50 bg-black/60 backdrop-blur-sm flex items-center justify-center p-4">
          <div className="w-full max-w-sm rounded-2xl overflow-hidden bg-[#0F1219] text-white border border-white/[0.08] p-6 space-y-5">
            <div className="flex items-center justify-between">
              <span className="font-display font-bold text-sm text-blue-400">
                RankPulse · Scorecard
              </span>
              <button type="button" onClick={() => setShareModalOpen(false)}>
                <X className="w-4 h-4 text-slate-400" />
              </button>
            </div>

            <div>
              <div className="text-xs text-slate-400">
                {studentName} · {attempt.examTitle}
              </div>
              <div className="font-mono text-4xl font-bold mt-2 tabular-nums">
                {attempt.score}
                <span className="text-base text-slate-400 font-normal">/{attempt.maxScore}</span>
              </div>
              <div className="mt-2 inline-flex items-center gap-2 px-3 py-1 rounded-full bg-emerald-500/15 text-emerald-400 text-xs font-mono">
                Est. Rank: ~{formatIndianNumber(rankInfo.estimatedRank)} ({rankInfo.percentile}%ile)
              </div>
            </div>

            <div className="p-3.5 rounded-xl bg-white/[0.04] border border-white/[0.06] text-xs space-y-1">
              <div className="text-slate-400">Next 3-Day Sprint Target:</div>
              <div className="font-mono font-bold text-sm tabular-nums">
                {simulatedScore}/{attempt.maxScore} (Rank ~
                {formatIndianNumber(simulatedRank.estimatedRank)})
              </div>
            </div>

            <button
              type="button"
              onClick={handleCopyShare}
              className="w-full py-2.5 rounded-xl bg-accent text-white text-xs font-semibold flex items-center justify-center gap-2"
            >
              <Copy className="w-3.5 h-3.5" /> Copy Result Summary
            </button>
          </div>
        </div>
      )}

      {leaderboardOpen && (
        <LeaderboardSheet
          examId={attempt.examId}
          examTitle={attempt.examTitle}
          maxScore={attempt.maxScore}
          userEmail={userEmail}
          onClose={() => setLeaderboardOpen(false)}
        />
      )}
    </div>
  );
};
