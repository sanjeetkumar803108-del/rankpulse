import React, { useMemo, useState } from 'react';
import {
  ArrowLeft,
  ArrowRight,
  Calendar,
  CheckCircle2,
  Crown,
  Download,
  Lock,
  Play,
  RotateCcw,
  Users,
} from 'lucide-react';
import { formatIndianNumber, predictRank } from '../data/rankPredictor';
import { ExamAttempt, ExamTrack, LiveExamMeta, PlanTier } from '../types';

interface LiveExamsViewProps {
  track: ExamTrack;
  exams: LiveExamMeta[];
  attempts: ExamAttempt[];
  planTier: PlanTier;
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
  onBack,
  onStartExam,
  onOpenResult,
  onOpenPricing,
}) => {
  const [filter, setFilter] = useState<ExamFilter>('ALL');
  const isPro = planTier === 'PRO_499';

  const handleBack = onBack || (() => {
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
    const maxScore = relevantAttempts[0].maxScore || (track === 'NEET' ? 720 : 300);
    return { avgScore, bestRank, maxScore };
  }, [allTrackExams, attempts, track]);

  const firstLiveExam = useMemo(
    () => allTrackExams.find((e) => e.effectiveStatus === 'live') ?? allTrackExams[0],
    [allTrackExams]
  );

  const totalCount = allTrackExams.length || 15;
  const progressPercent = Math.min(100, Math.round((completedCount / totalCount) * 100));

  return (
    <div className="space-y-3.5 pb-4">
      {/* Sticky Feature Heading Bar */}
      <div className="sticky top-0 z-20 -mx-3.5 px-3.5 pt-3 pb-2.5 -mt-3.5 bg-[#FAFAFB]/95 dark:bg-[#070B16]/95 backdrop-blur-md border-b border-slate-200/70 dark:border-[#17233B]/80 flex items-center justify-between gap-2">
        <div className="flex items-center gap-1.5 min-w-0">
          <button
            type="button"
            onClick={handleBack}
            className="p-1.5 -ml-1 rounded-xl text-slate-700 dark:text-slate-200 hover:bg-slate-200/70 dark:hover:bg-slate-800 active:scale-95 transition-all shrink-0"
            aria-label="Back to Home"
            title="Back to Home"
          >
            <ArrowLeft className="w-5 h-5" />
          </button>
          <h1 className="font-display text-base font-extrabold text-[#0F172A] dark:text-white truncate">
            {totalCount} Scheduled Real {track === 'JEE' ? 'JEE Main' : 'NEET UG'} Exams
          </h1>
        </div>
        <div className="text-[11px] font-mono text-[#64748B] tabular-nums whitespace-nowrap shrink-0">
          Done: <strong className="text-[#0F172A] dark:text-white font-bold">{completedCount}/{totalCount}</strong>
        </div>
      </div>

      {/* Mobile-Friendly Summary & Upgrade Banner */}
      <div className="p-4 rounded-2xl bg-white dark:bg-[#14181F] border border-slate-200/80 dark:border-slate-800/80 shadow-sm flex flex-col gap-3">
        <div className="flex items-center justify-between gap-2">
          <div className="inline-flex items-center gap-1.5 px-2.5 py-1 rounded-full bg-accent-soft text-accent text-[10px] font-bold whitespace-nowrap">
            <Calendar className="w-3 h-3 shrink-0" />
            <span>2-Month Real Exam Series</span>
          </div>
          <span className="text-[11px] font-mono text-[#64748B]">{progressPercent}% Done</span>
        </div>

        <p className="text-[11px] text-[#64748B] leading-relaxed">
          Every 3–4 days gap for targeted AI weakness recovery.
        </p>

        {/* Mini Progress Bar */}
        <div className="h-1.5 w-full rounded-full bg-slate-100 dark:bg-[#070B16] overflow-hidden">
          <div
            className="h-full rounded-full bg-accent transition-all duration-300"
            style={{ width: `${progressPercent}%` }}
          />
        </div>

        {summaryStats && (
          <div className="grid grid-cols-2 gap-2">
            <div className="px-3 py-2 rounded-xl bg-[#FAFAFB] dark:bg-[#0B0D10] border border-[#E5E7EB]/80 dark:border-[#222834]/80">
              <div className="text-[10px] font-semibold uppercase tracking-wider text-[#64748B]">
                Avg Score
              </div>
              <div className="font-mono text-sm font-bold text-[#0F172A] dark:text-white tabular-nums mt-0.5">
                {summaryStats.avgScore}/{summaryStats.maxScore}
              </div>
            </div>
            <div className="px-3 py-2 rounded-xl bg-[#FAFAFB] dark:bg-[#0B0D10] border border-[#E5E7EB]/80 dark:border-[#222834]/80">
              <div className="text-[10px] font-semibold uppercase tracking-wider text-[#64748B]">
                Best Est. Rank
              </div>
              <div className="font-mono text-sm font-bold text-accent tabular-nums mt-0.5">
                ~{formatIndianNumber(summaryStats.bestRank)}
              </div>
            </div>
          </div>
        )}

        {!isPro && (
          <button
            type="button"
            onClick={onOpenPricing}
            className="w-full inline-flex items-center justify-center gap-1.5 py-2.5 px-3 rounded-xl bg-accent hover:bg-accent-hover text-white text-xs font-bold shadow-sm shadow-accent/20 transition-colors"
          >
            <Crown className="w-3.5 h-3.5 shrink-0" />
            <span>Unlock All {totalCount} Full Exams — ₹499</span>
          </button>
        )}
      </div>

      {/* Filter Pills */}
      <div className="flex gap-1.5 overflow-x-auto pb-1 scrollbar-none">
        {(
          [
            { id: 'ALL', label: `All (${allTrackExams.length})` },
            { id: 'live', label: 'Live Now' },
            { id: 'completed', label: 'Completed' },
            { id: 'upcoming', label: 'Upcoming' },
          ] as { id: ExamFilter; label: string }[]
        ).map((f) => (
          <button
            key={f.id}
            type="button"
            onClick={() => setFilter(f.id)}
            className={`px-3 py-1.5 rounded-full text-[11px] font-bold border whitespace-nowrap shrink-0 transition-all ${
              filter === f.id
                ? 'bg-accent text-white border-transparent shadow-sm'
                : 'bg-white dark:bg-[#14181F] border-slate-200/80 dark:border-slate-800/80 text-[#64748B] hover:text-[#0F172A] dark:hover:text-white'
            }`}
          >
            {f.label}
          </button>
        ))}
      </div>

      {/* Empty State */}
      {trackExams.length === 0 ? (
        <div className="p-6 rounded-2xl bg-white dark:bg-[#14181F] border border-[#E5E7EB] dark:border-[#222834] text-center space-y-3">
          <p className="text-xs font-semibold text-[#64748B]">
            No exams in this tab yet.
          </p>
          {filter === 'completed' && firstLiveExam ? (
            <button
              type="button"
              onClick={() => onStartExam(firstLiveExam)}
              className="inline-flex items-center justify-center gap-1.5 px-4 py-2 rounded-xl bg-accent hover:bg-accent-hover text-white text-xs font-bold transition-colors"
            >
              <Play className="w-3.5 h-3.5 fill-current shrink-0" />
              <span>Start Free Exam #1</span>
            </button>
          ) : (
            <button
              type="button"
              onClick={() => setFilter('ALL')}
              className="inline-flex items-center justify-center px-4 py-2 rounded-xl bg-accent hover:bg-accent-hover text-white text-xs font-bold transition-colors"
            >
              View All Exams
            </button>
          )}
        </div>
      ) : (
        /* 15-Exam Timeline Cards (Strictly Mobile-First Vertical Layout) */
        <div className="space-y-3">
          {trackExams.map((exam) => {
            const attempt = attempts.find((a) => a.examId === exam.id);
            const status = attempt ? 'completed' : exam.status;
            const isLocked = !exam.isFreeDemo && !isPro && status !== 'completed';
            const canEnter = status === 'live' || isPro;
            const rankInfo = attempt ? predictRank(track, attempt.score) : null;

            return (
              <div
                key={exam.id}
                className={`p-4 rounded-2xl bg-white dark:bg-[#14181F] border transition-colors ${
                  status === 'live'
                    ? 'border-accent-solid shadow-sm shadow-accent/10'
                    : 'border-[#E5E7EB] dark:border-[#222834]'
                }`}
              >
                {/* Top Meta Row: Number + Status Badge + Date */}
                <div className="flex items-center justify-between gap-2 mb-2.5">
                  <div className="flex items-center gap-1.5 min-w-0">
                    <span className="font-mono text-[11px] font-bold px-2 py-0.5 rounded-md bg-[#FAFAFB] dark:bg-[#0B0D10] border border-[#E5E7EB] dark:border-[#222834] tabular-nums shrink-0">
                      #{String(exam.number).padStart(2, '0')}
                    </span>

                    {status === 'live' && (
                      <span className="inline-flex items-center gap-1.5 px-2.5 py-0.5 rounded-full bg-accent-soft text-accent text-[10px] font-bold whitespace-nowrap">
                        <span className="w-1.5 h-1.5 rounded-full bg-accent animate-live-dot shrink-0" />
                        LIVE NOW · Free
                      </span>
                    )}
                    {status === 'completed' && (
                      <span className="inline-flex items-center gap-1 px-2.5 py-0.5 rounded-full bg-emerald-500/10 text-emerald-600 dark:text-emerald-400 text-[10px] font-bold whitespace-nowrap">
                        <CheckCircle2 className="w-3 h-3 shrink-0" /> Evaluated
                      </span>
                    )}
                    {status === 'upcoming' && (
                      <span className="px-2 py-0.5 rounded-md bg-[#FAFAFB] dark:bg-[#0B0D10] text-[10px] font-semibold text-[#64748B] whitespace-nowrap">
                        {isPro ? 'Pro Unlocked' : exam.gapLabel}
                      </span>
                    )}
                  </div>

                  <span className="text-[11px] font-mono text-[#64748B] whitespace-nowrap shrink-0">
                    {exam.dateLabel}
                  </span>
                </div>

                {/* Title & Syllabus */}
                <div className="space-y-1">
                  <h3 className="font-display font-bold text-[15px] leading-snug text-[#0F172A] dark:text-white">
                    {exam.title}
                  </h3>
                  <p className="text-xs text-[#64748B] leading-relaxed">
                    {exam.syllabus}
                  </p>
                </div>

                {/* Compact Stats Strip */}
                <div className="mt-3 px-3 py-2 rounded-xl bg-[#FAFAFB] dark:bg-[#0B0D10] border border-[#E5E7EB]/80 dark:border-[#222834]/80 flex items-center justify-between gap-2 text-[11px] font-mono text-[#64748B] tabular-nums">
                  <span className="whitespace-nowrap">{exam.durationMin} Mins</span>
                  <span className="text-slate-300 dark:text-slate-700">•</span>
                  <span className="whitespace-nowrap">{exam.totalMarks} Marks</span>
                  <span className="text-slate-300 dark:text-slate-700">•</span>
                  <span className="whitespace-nowrap">+4/-1</span>
                  <span className="text-slate-300 dark:text-slate-700">•</span>
                  <span className="inline-flex items-center gap-1 whitespace-nowrap">
                    <Users className="w-3 h-3 shrink-0" /> {formatIndianNumber(exam.aspirantsLive)}
                  </span>
                </div>

                {/* Completed Score Summary Box */}
                {status === 'completed' && attempt && rankInfo && (
                  <div className="mt-3 px-3 py-2.5 rounded-xl bg-accent-soft/60 border border-accent/20 flex items-center justify-between gap-2">
                    <div>
                      <div className="text-[10px] font-semibold uppercase tracking-wider text-[#64748B]">
                        Your Score
                      </div>
                      <div className="font-mono text-sm font-bold text-[#0F172A] dark:text-white tabular-nums">
                        {attempt.score}/{attempt.maxScore}
                      </div>
                    </div>
                    <div className="text-right">
                      <div className="text-[10px] font-semibold uppercase tracking-wider text-[#64748B]">
                        Est. Rank
                      </div>
                      <div className="font-mono text-sm font-bold text-accent tabular-nums">
                        ~{formatIndianNumber(rankInfo.estimatedRank)}
                      </div>
                    </div>
                  </div>
                )}

                {/* Action Buttons Row */}
                <div className="mt-3">
                  {status === 'completed' && attempt ? (
                    <div className="grid grid-cols-2 gap-2">
                      <button
                        type="button"
                        onClick={() => onStartExam(exam)}
                        className="w-full inline-flex items-center justify-center gap-1.5 px-3 py-2.5 rounded-xl bg-white dark:bg-[#1A2029] border border-[#E5E7EB] dark:border-[#222834] text-[#0F172A] dark:text-white text-xs font-semibold hover:bg-slate-50 dark:hover:bg-white/5 transition-colors whitespace-nowrap"
                      >
                        <RotateCcw className="w-3.5 h-3.5 shrink-0" />
                        <span>Re-Attempt</span>
                      </button>
                      <button
                        type="button"
                        onClick={() => onOpenResult(attempt)}
                        className="w-full inline-flex items-center justify-center gap-1.5 px-3 py-2.5 rounded-xl bg-accent-soft border border-accent text-accent text-xs font-bold hover:bg-accent hover:text-white transition-colors whitespace-nowrap"
                      >
                        <span>Analysis</span>
                        <ArrowRight className="w-3.5 h-3.5 shrink-0" />
                      </button>
                    </div>
                  ) : isLocked ? (
                    <button
                      type="button"
                      onClick={onOpenPricing}
                      className="w-full inline-flex items-center justify-center gap-1.5 px-3 py-2.5 rounded-xl bg-[#FAFAFB] dark:bg-[#0B0D10] border border-[#E5E7EB] dark:border-[#222834] text-xs font-semibold text-[#64748B] hover:text-[#0F172A] dark:hover:text-white transition-colors whitespace-nowrap"
                    >
                      <Lock className="w-3.5 h-3.5 shrink-0" />
                      <span>Unlock Exam{exam.pdfUrl ? ' & PDF' : ''} — ₹499</span>
                    </button>
                  ) : canEnter ? (
                    <div className={exam.pdfUrl ? 'grid grid-cols-2 gap-2' : 'flex'}>
                      {exam.pdfUrl && (
                        <a
                          href={exam.pdfUrl}
                          download={exam.pdfFileName || 'RankPulse_Practice_Set.pdf'}
                          className="w-full inline-flex items-center justify-center gap-1.5 px-3 py-2.5 rounded-xl bg-white dark:bg-[#1A2029] border border-accent/40 text-accent text-xs font-semibold hover:bg-accent-soft transition-colors shadow-sm whitespace-nowrap"
                          title="Download official branded PDF"
                        >
                          <Download className="w-3.5 h-3.5 shrink-0" />
                          <span>Download PDF</span>
                        </a>
                      )}
                      <button
                        type="button"
                        onClick={() => onStartExam(exam)}
                        className="w-full inline-flex items-center justify-center gap-1.5 px-3 py-2.5 rounded-xl bg-accent hover:bg-accent-hover text-white text-xs font-bold transition-colors shadow-sm whitespace-nowrap"
                      >
                        <Play className="w-3.5 h-3.5 fill-current shrink-0" />
                        <span>Enter Exam Hall</span>
                      </button>
                    </div>
                  ) : null}
                </div>

                {/* Post-Exam Mentor Briefing (Shown after exam submission) */}
                {status === 'completed' && exam.teacherNoteTitle && (
                  <div className="mt-3.5 pt-3 border-t border-[#E5E7EB] dark:border-[#222834] space-y-1">
                    <div className="flex items-start gap-2 text-xs">
                      <span className="w-1.5 h-1.5 rounded-full bg-accent mt-1.5 shrink-0" />
                      <span className="font-semibold text-[#0F172A] dark:text-white leading-snug">
                        {exam.teacherNoteTitle}
                      </span>
                    </div>
                    {exam.teacherNoteSummary && (
                      <p className="text-[11px] text-[#64748B] pl-3.5 leading-relaxed">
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
    </div>
  );
};
