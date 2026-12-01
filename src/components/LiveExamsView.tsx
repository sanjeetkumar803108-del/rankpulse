import React, { useMemo, useState } from 'react';
import {
  ArrowLeft,
  ArrowRight,
  Calendar,
  CheckCircle2,
  ChevronDown,
  ChevronUp,
  Crown,
  Download,
  Lock,
  Play,
  RotateCcw,
  Trophy,
} from 'lucide-react';
import { formatIndianNumber, predictRank } from '../data/rankPredictor';
import { resolvePdfUrl } from '../utils/cdnUrl';
import { ExamAttempt, ExamTrack, LiveExamMeta, PlanTier } from '../types';
import { LeaderboardSheet } from './LeaderboardSheet';

interface LiveExamsViewProps {
  track: ExamTrack;
  exams: LiveExamMeta[];
  attempts: ExamAttempt[];
  planTier: PlanTier;
  userEmail?: string;
  onBack?: () => void;
  onStartExam: (exam: LiveExamMeta) => void;
  onOpenResult: (attempt: ExamAttempt) => void;
  onOpenPricing: () => void;
  onOpenOwnerPortal?: () => void;
}

type ExamFilter = 'ALL' | 'live' | 'completed' | 'upcoming';

export const LiveExamsView: React.FC<LiveExamsViewProps> = ({
  track,
  exams,
  attempts,
  planTier,
  userEmail,
  onBack,
  onStartExam,
  onOpenResult,
  onOpenPricing,
}) => {
  const [filter, setFilter] = useState<ExamFilter>('ALL');
  const [leaderboardExam, setLeaderboardExam] = useState<{
    id: string;
    title: string;
    maxScore: number;
  } | null>(null);
  const [expandedBriefingId, setExpandedBriefingId] = useState<string | null>(null);
  const isPro = planTier === 'PRO_499' || planTier === 'ULTRA_999';
  const isNeet = track === 'NEET';

  const handleBack =
    onBack ||
    (() => {
      if (typeof window !== 'undefined' && window.history.length > 1) {
        window.history.back();
      }
    });

  const allTrackExams = useMemo(() => {
    const attemptIds = new Set(attempts.map((a) => a.examId));
    return exams
      .filter((e) => e.track === track)
      .map((e) => ({
        ...e,
        effectiveStatus: attemptIds.has(e.id) ? ('completed' as const) : e.status,
      }));
  }, [exams, attempts, track]);

  const trackExams = useMemo(() => {
    return allTrackExams.filter((e) => (filter === 'ALL' ? true : e.effectiveStatus === filter));
  }, [allTrackExams, filter]);

  const completedCount = useMemo(() => {
    return allTrackExams.filter((e) => e.effectiveStatus === 'completed').length;
  }, [allTrackExams]);

  const summaryStats = useMemo(() => {
    const examIds = new Set(allTrackExams.map((e) => e.id));
    const relevantAttempts = attempts.filter((a) => examIds.has(a.examId));
    if (relevantAttempts.length === 0) return null;
    const avgScore = Math.round(
      relevantAttempts.reduce((sum, a) => sum + a.score, 0) / relevantAttempts.length
    );
    const bestRank = Math.min(
      ...relevantAttempts.map((a) => predictRank(track, a.score).estimatedRank)
    );
    const maxScore = relevantAttempts[0].maxScore || (isNeet ? 720 : 300);
    return { avgScore, bestRank, maxScore };
  }, [allTrackExams, attempts, track, isNeet]);

  const firstLiveExam = useMemo(
    () => allTrackExams.find((e) => e.effectiveStatus === 'live') ?? allTrackExams[0],
    [allTrackExams]
  );

  const totalCount = allTrackExams.length || 15;
  const progressPercent = Math.min(100, Math.round((completedCount / totalCount) * 100));

  return (
    <div className="space-y-4 pb-8">
      {/* Crisp Minimal Sticky Header */}
      <div className="sticky top-0 z-20 -mx-3.5 px-3.5 pt-3 pb-2.5 -mt-3 bg-[#FAFAFB]/95 dark:bg-[#000000]/95 backdrop-blur-md border-b border-slate-200/70 dark:border-white/[0.06] flex items-center justify-between gap-2">
        <div className="flex items-center gap-2 min-w-0">
          <button
            type="button"
            onClick={handleBack}
            className="p-1.5 -ml-1 rounded-xl text-slate-700 dark:text-slate-200 hover:bg-slate-200/70 dark:hover:bg-white/10 active:scale-95 transition-all shrink-0"
            aria-label="Back to Home"
            title="Back to Home"
          >
            <ArrowLeft className="w-5 h-5" />
          </button>
          <h1 className="font-display text-base font-extrabold text-[#0F172A] dark:text-white truncate">
            Live Mock Tests
          </h1>
          <span
            className={`px-2 py-0.5 rounded-full text-[10px] font-bold shrink-0 ${
              isNeet
                ? 'bg-emerald-500/10 text-emerald-600 dark:text-emerald-400 border border-emerald-500/20'
                : 'bg-indigo-500/10 text-indigo-600 dark:text-indigo-400 border border-indigo-500/20'
            }`}
          >
            {isNeet ? 'NEET UG' : 'JEE Main'}
          </span>
        </div>

        <div className="px-2.5 py-1 rounded-full bg-slate-100 dark:bg-white/[0.08] border border-slate-200/70 dark:border-white/[0.08] text-[11px] font-mono font-bold text-[#0F172A] dark:text-white tabular-nums shrink-0">
          {completedCount} / {totalCount}
        </div>
      </div>

      {/* Luxury Obsidian Hero Summary Card */}
      <section className="relative overflow-hidden rounded-[22px] bg-gradient-to-br from-[#0F172A] via-[#131C31] to-[#0B1120] text-white border border-slate-800/80 dark:border-white/10 shadow-lg p-4 space-y-3.5">
        <div
          aria-hidden="true"
          className={`pointer-events-none absolute -top-14 -right-14 w-44 h-44 rounded-full blur-2xl ${
            isNeet ? 'bg-emerald-500/20' : 'bg-indigo-500/25'
          }`}
        />

        <div className="relative flex items-center justify-between gap-2">
          <div className="inline-flex items-center gap-1.5 px-2.5 py-1 rounded-full bg-white/[0.08] border border-white/10 text-slate-200 text-[10px] font-bold whitespace-nowrap">
            <Calendar className="w-3 h-3 text-sky-300 shrink-0" />
            <span>2-Month Real Exam Series</span>
          </div>
          <span className="text-[11px] font-mono font-bold text-slate-300 tabular-nums">
            {progressPercent}% Done
          </span>
        </div>

        {summaryStats ? (
          <div className="relative grid grid-cols-2 divide-x divide-white/10 pt-0.5">
            <div className="pr-3">
              <div className="text-[10px] font-semibold uppercase tracking-wider text-slate-400">
                Avg Score
              </div>
              <div className="font-mono text-lg font-extrabold text-white tabular-nums mt-0.5">
                {summaryStats.avgScore}
                <span className="text-xs font-medium text-slate-400">
                  /{summaryStats.maxScore}
                </span>
              </div>
            </div>
            <div className="pl-4">
              <div className="text-[10px] font-semibold uppercase tracking-wider text-slate-400">
                Best Est. Rank
              </div>
              <div
                className={`font-mono text-lg font-extrabold tabular-nums mt-0.5 ${
                  summaryStats.avgScore <= 0
                    ? 'text-slate-300'
                    : isNeet
                      ? 'text-emerald-300'
                      : 'text-sky-300'
                }`}
              >
                ~{formatIndianNumber(summaryStats.bestRank)}
              </div>
            </div>
          </div>
        ) : (
          <p className="relative text-xs text-slate-300 font-medium leading-relaxed">
            180 Mins · {isNeet ? '720' : '300'} Marks · +4/-1 · Real NTA Pattern
          </p>
        )}

        {/* Sleek 5px Progress Bar */}
        <div className="relative h-[5px] w-full rounded-full bg-white/10 overflow-hidden">
          <div
            className={`h-full rounded-full transition-all duration-300 ${
              isNeet
                ? 'bg-gradient-to-r from-emerald-400 to-teal-300'
                : 'bg-gradient-to-r from-indigo-400 to-sky-300'
            }`}
            style={{ width: `${progressPercent}%` }}
          />
        </div>

        {!isPro && (
          <button
            type="button"
            onClick={onOpenPricing}
            className="relative w-full inline-flex items-center justify-center gap-1.5 py-2.5 px-3 rounded-xl bg-gradient-to-r from-amber-300 via-yellow-300 to-amber-400 hover:brightness-105 active:scale-[0.99] text-slate-950 text-xs font-display font-extrabold shadow-md shadow-amber-500/15 transition-all"
          >
            <Crown className="w-3.5 h-3.5 shrink-0" />
            <span>Unlock All {totalCount} Full Exams — ₹499</span>
          </button>
        )}
      </section>

      {/* Modern Segmented Filter Control */}
      <div className="grid grid-cols-4 gap-1 p-1 rounded-2xl bg-slate-200/70 dark:bg-white/[0.06] border border-slate-200/80 dark:border-white/[0.08]">
        {(
          [
            { id: 'ALL', label: `All (${allTrackExams.length})` },
            { id: 'live', label: 'Live' },
            { id: 'completed', label: 'Done' },
            { id: 'upcoming', label: 'Next' },
          ] as { id: ExamFilter; label: string }[]
        ).map((f) => {
          const active = filter === f.id;
          return (
            <button
              key={f.id}
              type="button"
              onClick={() => setFilter(f.id)}
              className={`py-2 px-1.5 rounded-xl text-[11px] font-bold whitespace-nowrap transition-all ${
                active
                  ? 'bg-white dark:bg-white text-[#0F172A] shadow-sm'
                  : 'text-[#64748B] dark:text-slate-400 hover:text-[#0F172A] dark:hover:text-white'
              }`}
            >
              {f.label}
            </button>
          );
        })}
      </div>

      {/* Empty State */}
      {trackExams.length === 0 ? (
        <div className="p-6 rounded-[20px] bg-white dark:bg-[#0D1017] border border-slate-200/85 dark:border-white/[0.09] text-center space-y-3 shadow-sm">
          <p className="text-xs font-semibold text-[#64748B]">No exams in this tab yet.</p>
          {filter === 'completed' && firstLiveExam ? (
            <button
              type="button"
              onClick={() => onStartExam(firstLiveExam)}
              className={`inline-flex items-center justify-center gap-1.5 px-4 py-2.5 rounded-xl text-white text-xs font-bold transition-all shadow-sm ${
                isNeet
                  ? 'bg-gradient-to-r from-emerald-600 to-teal-600'
                  : 'bg-gradient-to-r from-indigo-600 to-violet-600'
              }`}
            >
              <Play className="w-3.5 h-3.5 fill-current shrink-0" />
              <span>Start Free Exam #1</span>
            </button>
          ) : (
            <button
              type="button"
              onClick={() => setFilter('ALL')}
              className="inline-flex items-center justify-center px-4 py-2 rounded-xl bg-slate-900 dark:bg-white text-white dark:text-slate-900 text-xs font-bold transition-colors"
            >
              View All Exams
            </button>
          )}
        </div>
      ) : (
        /* De-Cluttered Ultra-Clean Exam Cards */
        <div className="space-y-3">
          {trackExams.map((exam) => {
            const attempt = attempts.find((a) => a.examId === exam.id);
            const status = attempt ? 'completed' : exam.status;
            const isLiveCard = status === 'live';
            const isLocked = !exam.isFreeDemo && !isPro && status !== 'completed';
            const canEnter = status === 'live' || isPro;
            const rankInfo = attempt ? predictRank(track, attempt.score) : null;
            const scorePct =
              attempt && attempt.maxScore > 0
                ? Math.min(100, Math.max(0, Math.round((attempt.score / attempt.maxScore) * 100)))
                : 0;
            const displayTitle = exam.title.replace(/^Real\s+/i, '').trim();
            const isBriefingOpen = expandedBriefingId === exam.id;

            return (
              <div
                key={exam.id}
                className={`relative overflow-hidden p-4 rounded-[20px] border transition-all space-y-3.5 ${
                  isLiveCard
                    ? isNeet
                      ? 'bg-gradient-to-br from-[#062B23] via-[#0B1F26] to-[#0F172A] border-emerald-400/45 ring-1 ring-emerald-400/20 text-white shadow-xl shadow-emerald-950/25'
                      : 'bg-gradient-to-br from-[#161844] via-[#131A36] to-[#0F172A] border-indigo-400/45 ring-1 ring-indigo-400/20 text-white shadow-xl shadow-indigo-950/25'
                    : 'bg-white dark:bg-[#0D1017] border-slate-200/85 dark:border-white/[0.09] shadow-[0_2px_10px_-2px_rgba(15,23,42,0.06)] dark:shadow-[inset_0_1px_0_rgba(255,255,255,0.06),0_6px_20px_-6px_rgba(0,0,0,0.75)]'
                }`}
              >
                {isLiveCard && (
                  <div
                    aria-hidden="true"
                    className={`pointer-events-none absolute -top-12 -right-12 w-36 h-36 rounded-full blur-2xl ${
                      isNeet ? 'bg-emerald-400/20' : 'bg-indigo-400/25'
                    }`}
                  />
                )}

                {/* Zone 1: Identity Row */}
                <div className="relative flex items-start gap-3">
                  <div
                    className={`w-10 h-10 rounded-2xl flex items-center justify-center font-mono text-xs font-extrabold shrink-0 ${
                      isLiveCard
                        ? isNeet
                          ? 'bg-emerald-400/20 text-emerald-200 border border-emerald-300/30'
                          : 'bg-indigo-400/20 text-indigo-200 border border-indigo-300/30'
                        : status === 'completed'
                          ? 'bg-slate-900 text-white dark:bg-white/10 dark:text-white'
                          : 'bg-slate-100 text-slate-600 dark:bg-white/[0.05] dark:text-slate-400'
                    }`}
                  >
                    {String(exam.number).padStart(2, '0')}
                  </div>

                  <div className="flex-1 min-w-0">
                    <div className="flex items-center justify-between gap-2">
                      <h3
                        className={`font-display font-bold text-[14px] leading-snug tracking-tight truncate ${
                          isLiveCard ? 'text-white' : 'text-[#0F172A] dark:text-white'
                        }`}
                        title={displayTitle}
                      >
                        {displayTitle}
                      </h3>

                      <div className="flex items-center gap-1.5 shrink-0">
                        {isLiveCard && (
                          <span
                            className={`inline-flex items-center gap-1 px-2 py-0.5 rounded-full text-[10px] font-bold whitespace-nowrap border ${
                              isNeet
                                ? 'bg-emerald-400/20 text-emerald-200 border-emerald-300/30'
                                : 'bg-indigo-400/20 text-indigo-200 border-indigo-300/30'
                            }`}
                          >
                            <span
                              className={`w-1.5 h-1.5 rounded-full animate-live-dot shrink-0 ${
                                isNeet ? 'bg-emerald-300' : 'bg-indigo-300'
                              }`}
                            />
                            Live
                          </span>
                        )}
                        {status === 'completed' && (
                          <span className="inline-flex items-center gap-1 px-2 py-0.5 rounded-full bg-emerald-500/10 text-emerald-600 dark:text-emerald-400 text-[10px] font-bold whitespace-nowrap">
                            <CheckCircle2 className="w-3 h-3 shrink-0" />
                            Evaluated
                          </span>
                        )}
                        {status === 'upcoming' && (
                          <span className="px-2 py-0.5 rounded-full bg-slate-100 dark:bg-white/[0.06] text-[10px] font-semibold text-[#64748B] whitespace-nowrap">
                            {isPro ? 'Unlocked' : 'Pro'}
                          </span>
                        )}

                        <button
                          type="button"
                          onClick={() =>
                            setLeaderboardExam({
                              id: exam.id,
                              title: exam.title,
                              maxScore: exam.totalMarks,
                            })
                          }
                          title="Leaderboard"
                          aria-label="Leaderboard"
                          className={`w-7 h-7 rounded-xl flex items-center justify-center transition-colors shrink-0 ${
                            isLiveCard
                              ? 'bg-amber-400/15 text-amber-300 hover:bg-amber-400/25 border border-amber-300/20'
                              : 'bg-amber-500/10 text-amber-500 hover:bg-amber-500/20'
                          }`}
                        >
                          <Trophy className="w-3.5 h-3.5" />
                        </button>
                      </div>
                    </div>

                    <div
                      className={`mt-1.5 flex flex-wrap items-center gap-x-1.5 gap-y-0.5 text-[11px] font-mono tabular-nums ${
                        isLiveCard ? 'text-slate-300/80' : 'text-slate-400 dark:text-slate-500'
                      }`}
                    >
                      <span>{exam.durationMin}m</span>
                      <span>·</span>
                      <span>{exam.totalMarks}M</span>
                      <span>·</span>
                      <span>+4/-1</span>
                      <span>·</span>
                      <span>{exam.dateLabel}</span>
                    </div>
                  </div>
                </div>

                {/* Zone 2: Sleek 3-Metric Score Strip */}
                {status === 'completed' && attempt && rankInfo && (
                  <div className="space-y-2 pt-0.5">
                    <div className="rounded-xl bg-slate-50/90 dark:bg-white/[0.03] border border-slate-200/60 dark:border-white/[0.06] px-2.5 py-2 grid grid-cols-3 divide-x divide-slate-200/70 dark:divide-white/[0.06] text-center">
                      <div className="px-1">
                        <div className="text-[10px] font-semibold uppercase tracking-wide text-[#64748B]">
                          Score
                        </div>
                        <div className="font-mono text-xs font-extrabold text-[#0F172A] dark:text-white tabular-nums mt-0.5">
                          {attempt.score}/{attempt.maxScore}
                        </div>
                      </div>
                      <div className="px-1">
                        <div className="text-[10px] font-semibold uppercase tracking-wide text-[#64748B]">
                          Accuracy
                        </div>
                        <div className="font-mono text-xs font-extrabold text-[#0F172A] dark:text-white tabular-nums mt-0.5">
                          {Math.round(attempt.accuracyPercent)}%
                        </div>
                      </div>
                      <div className="px-1">
                        <div className="text-[10px] font-semibold uppercase tracking-wide text-[#64748B]">
                          Est. Rank
                        </div>
                        <div
                          className={`font-mono text-xs font-extrabold tabular-nums mt-0.5 ${
                            attempt.score <= 0
                              ? 'text-slate-500 dark:text-slate-400'
                              : isNeet
                                ? 'text-emerald-600 dark:text-emerald-400'
                                : 'text-indigo-600 dark:text-indigo-400'
                          }`}
                        >
                          ~{formatIndianNumber(rankInfo.estimatedRank)}
                        </div>
                      </div>
                    </div>
                    <div className="h-1.5 w-full rounded-full bg-slate-100 dark:bg-white/[0.06] overflow-hidden">
                      <div
                        className={`h-full rounded-full transition-all duration-300 ${
                          attempt.score <= 0
                            ? 'bg-slate-300 dark:bg-slate-600'
                            : isNeet
                              ? 'bg-emerald-500'
                              : 'bg-indigo-500'
                        }`}
                        style={{ width: `${Math.max(4, scorePct)}%` }}
                      />
                    </div>
                  </div>
                )}

                {/* Zone 3: Clear Action Hierarchy */}
                <div className="relative">
                  {status === 'completed' && attempt ? (
                    <div className="grid grid-cols-2 gap-2.5">
                      <button
                        type="button"
                        onClick={() => onStartExam(exam)}
                        className="w-full inline-flex items-center justify-center gap-1.5 px-3 py-2.5 rounded-xl bg-slate-100 hover:bg-slate-200/70 dark:bg-white/[0.06] dark:hover:bg-white/[0.11] text-[#0F172A] dark:text-slate-200 text-xs font-semibold transition-colors whitespace-nowrap"
                      >
                        <RotateCcw className="w-3.5 h-3.5 shrink-0" />
                        <span>Re-Attempt</span>
                      </button>
                      <button
                        type="button"
                        onClick={() => onOpenResult(attempt)}
                        className="w-full inline-flex items-center justify-center gap-1.5 px-3 py-2.5 rounded-xl bg-slate-900 hover:bg-slate-800 dark:bg-white dark:hover:bg-slate-100 text-white dark:text-slate-900 text-xs font-bold shadow-sm transition-colors whitespace-nowrap"
                      >
                        <span>Analysis</span>
                        <ArrowRight className="w-3.5 h-3.5 shrink-0" />
                      </button>
                    </div>
                  ) : isLocked ? (
                    <button
                      type="button"
                      onClick={onOpenPricing}
                      className={`w-full inline-flex items-center justify-center gap-1.5 px-3 py-2.5 rounded-xl text-xs font-bold transition-colors whitespace-nowrap ${
                        isLiveCard
                          ? 'bg-white/10 hover:bg-white/15 text-white border border-white/15'
                          : 'bg-slate-100 hover:bg-slate-200/70 dark:bg-white/[0.06] dark:hover:bg-white/[0.11] text-slate-600 dark:text-slate-300'
                      }`}
                    >
                      <Lock className="w-3.5 h-3.5 shrink-0 text-amber-500" />
                      <span>Unlock Exam{exam.pdfUrl ? ' & PDF' : ''} — ₹499</span>
                    </button>
                  ) : canEnter ? (
                    <div className={exam.pdfUrl ? 'grid grid-cols-2 gap-2.5' : 'flex'}>
                      {exam.pdfUrl && (
                        <a
                          href={resolvePdfUrl(exam.pdfUrl)}
                          download={exam.pdfFileName || 'RankPulse_Practice_Set.pdf'}
                          className={`w-full inline-flex items-center justify-center gap-1.5 px-3 py-2.5 rounded-xl text-xs font-semibold transition-colors whitespace-nowrap ${
                            isLiveCard
                              ? 'bg-white/10 hover:bg-white/15 text-white border border-white/15'
                              : 'bg-slate-100 hover:bg-slate-200/70 dark:bg-white/[0.06] dark:hover:bg-white/[0.11] text-[#0F172A] dark:text-slate-200'
                          }`}
                          title="Download official branded PDF"
                        >
                          <Download className="w-3.5 h-3.5 shrink-0" />
                          <span>PDF</span>
                        </a>
                      )}
                      <button
                        type="button"
                        onClick={() => onStartExam(exam)}
                        className={`w-full inline-flex items-center justify-center gap-1.5 px-3 py-2.5 rounded-xl text-xs transition-all whitespace-nowrap ${
                          isLiveCard
                            ? isNeet
                              ? 'bg-gradient-to-r from-emerald-400 to-teal-300 hover:brightness-105 text-slate-950 font-extrabold shadow-md shadow-emerald-500/20'
                              : 'bg-gradient-to-r from-indigo-400 to-sky-300 hover:brightness-105 text-slate-950 font-extrabold shadow-md shadow-indigo-500/20'
                            : isNeet
                              ? 'bg-gradient-to-r from-emerald-600 to-teal-600 hover:brightness-105 text-white font-bold shadow-sm'
                              : 'bg-gradient-to-r from-indigo-600 to-violet-600 hover:brightness-105 text-white font-bold shadow-sm'
                        }`}
                      >
                        <Play className="w-3.5 h-3.5 fill-current shrink-0" />
                        <span>Enter Exam Hall</span>
                      </button>
                    </div>
                  ) : null}
                </div>

                {/* Collapsible 1-Line Post-Exam Mentor Briefing */}
                {status === 'completed' && exam.teacherNoteTitle && (
                  <div className="pt-2.5 border-t border-slate-100 dark:border-white/[0.06]">
                    <button
                      type="button"
                      onClick={() => setExpandedBriefingId((cur) => (cur === exam.id ? null : exam.id))}
                      className="w-full flex items-center justify-between gap-2 text-left text-xs group"
                    >
                      <span className="flex items-center gap-2 min-w-0">
                        <span
                          className={`w-1.5 h-1.5 rounded-full shrink-0 ${
                            isNeet ? 'bg-emerald-500' : 'bg-indigo-500'
                          }`}
                        />
                        <span className="font-semibold text-[#0F172A] dark:text-white truncate">
                          {exam.teacherNoteTitle}
                        </span>
                      </span>
                      {isBriefingOpen ? (
                        <ChevronUp className="w-3.5 h-3.5 text-slate-400 shrink-0" />
                      ) : (
                        <ChevronDown className="w-3.5 h-3.5 text-slate-400 shrink-0" />
                      )}
                    </button>
                    {isBriefingOpen && exam.teacherNoteSummary && (
                      <p className="mt-1.5 text-[11px] text-[#64748B] dark:text-slate-400 pl-3.5 leading-relaxed">
                        {exam.teacherNoteSummary}
                      </p>
                    )}
                  </div>
                )}
              </div>
            );
          })}
        </div>
      )}

      {leaderboardExam && (
        <LeaderboardSheet
          examId={leaderboardExam.id}
          examTitle={leaderboardExam.title}
          maxScore={leaderboardExam.maxScore}
          userEmail={userEmail}
          onClose={() => setLeaderboardExam(null)}
        />
      )}
    </div>
  );
};
