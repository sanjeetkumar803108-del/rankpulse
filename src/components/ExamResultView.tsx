import React, { useState } from 'react';
import {
  AlertTriangle,
  ArrowLeft,
  ArrowRight,
  Copy,
  Share2,
  Sparkles,
  TrendingUp,
  Trophy,
  X,
} from 'lucide-react';
import { formatIndianNumber, predictRank } from '../data/rankPredictor';
import { useBackHandler } from '../lib/backNavigation';
import { ExamAttempt, LiveExamMeta } from '../types';
import { LeaderboardSheet } from './LeaderboardSheet';

interface ExamResultViewProps {
  studentName: string;
  userEmail?: string;
  attempt: ExamAttempt;
  examMeta?: LiveExamMeta | undefined;
  showPredictedPercentile?: boolean;
  onBack: () => void;
  onOpenStudyPlan: () => void;
  onShowToast: (msg: string) => void;
}

export const ExamResultView: React.FC<ExamResultViewProps> = ({
  studentName,
  userEmail,
  attempt,
  showPredictedPercentile = true,
  onBack,
  onOpenStudyPlan,
  onShowToast,
}) => {
  const [shareModalOpen, setShareModalOpen] = useState(false);
  const [leaderboardOpen, setLeaderboardOpen] = useState(false);
  const [extraBoost, setExtraBoost] = useState(
    attempt.track === 'NEET' ? 44 : 24
  );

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
      onBack();
      return true;
    },
    30
  );

  const rankInfo = predictRank(attempt.track, attempt.score);
  const simulatedScore = Math.min(attempt.maxScore, attempt.score + extraBoost);
  const simulatedRank = predictRank(attempt.track, simulatedScore);

  const scorePct = Math.round((attempt.score / attempt.maxScore) * 100);
  const radius = 52;
  const circumference = 2 * Math.PI * radius;
  const strokeDashoffset = circumference - (scorePct / 100) * circumference;

  const cutoffPct = Math.round((rankInfo.cutoffScore / attempt.maxScore) * 100);
  const userPosPct = Math.min(100, Math.max(2, scorePct));

  const handleCopyShare = async () => {
    const msg = `🔥 My ${attempt.examTitle} Result on RankPulse:\nScore: ${attempt.score}/${attempt.maxScore} (${attempt.accuracyPercent}% Accuracy)\nEst. All-India Rank: ~${formatIndianNumber(rankInfo.estimatedRank)} out of ${attempt.track === 'NEET' ? '24 Lakh' : '14 Lakh'}\nNext Target after 3-Day AI Plan: ${simulatedScore}/${attempt.maxScore}! 💪`;
    try {
      await navigator.clipboard.writeText(msg);
      onShowToast('WhatsApp Status summary copied!');
    } catch {
      onShowToast('Ready to share your rank!');
    }
  };

  return (
    <div className="space-y-5">
      {/* Top Bar */}
      <div className="sticky top-0 z-20 -mx-3.5 px-3.5 pt-3 pb-2.5 -mt-3.5 bg-[#FAFAFB]/95 dark:bg-[#070B16]/95 backdrop-blur-md border-b border-slate-200/70 dark:border-[#17233B]/80 flex items-center justify-between gap-3">
        <button
          type="button"
          onClick={onBack}
          className="inline-flex items-center gap-1.5 text-xs font-semibold text-[#64748B] hover:text-[#0F172A] dark:hover:text-white"
        >
          <ArrowLeft className="w-4 h-4" /> Back
        </button>

        <div className="flex items-center gap-2">
          <button
            type="button"
            onClick={() => setLeaderboardOpen(true)}
            className="inline-flex items-center gap-1.5 px-3 py-2 rounded-xl bg-amber-500/10 border border-amber-500/30 text-amber-500 text-xs font-semibold hover:bg-amber-500/15"
          >
            <Trophy className="w-3.5 h-3.5" />
            Leaderboard
          </button>

          <button
            type="button"
            onClick={() => setShareModalOpen(true)}
            className="inline-flex items-center gap-1.5 px-3 py-2 rounded-xl bg-white dark:bg-[#14181F] border border-[#E5E7EB] dark:border-[#222834] text-xs font-semibold hover:border-accent-solid"
          >
            <Share2 className="w-3.5 h-3.5 text-accent" />
            Share
          </button>
        </div>
      </div>

      {/* Hero Score Ring Card (Mobile-First Stack) */}
      <div className="p-5 rounded-2xl bg-white dark:bg-[#14181F] border border-[#E5E7EB] dark:border-[#222834] flex flex-col items-center gap-4 text-center">
        <div className="space-y-1">
          <span className="text-[10px] font-bold text-accent uppercase tracking-wider">
            {attempt.dateLabel}
          </span>
          <h1 className="font-display text-base font-bold leading-snug text-[#0F172A] dark:text-white">
            {attempt.examTitle}
          </h1>
        </div>

        <div className="relative w-28 h-28 shrink-0 flex items-center justify-center">
          <svg className="w-28 h-28 -rotate-90" viewBox="0 0 120 120">
            <circle
              cx="60"
              cy="60"
              r={radius}
              stroke="currentColor"
              strokeWidth="9"
              fill="none"
              className="text-[#E5E7EB] dark:text-[#222834]"
            />
            <circle
              cx="60"
              cy="60"
              r={radius}
              stroke="var(--accent)"
              strokeWidth="9"
              strokeLinecap="round"
              fill="none"
              strokeDasharray={circumference}
              strokeDashoffset={strokeDashoffset}
            />
          </svg>
          <div className="absolute inset-0 flex flex-col items-center justify-center">
            <span className="font-mono text-2xl font-bold tabular-nums">{attempt.score}</span>
            <span className="text-[11px] font-mono text-[#64748B]">/{attempt.maxScore}</span>
          </div>
        </div>

        <div className="w-full grid grid-cols-3 gap-2">
          <div className="p-2.5 rounded-xl bg-[#FAFAFB] dark:bg-[#0B0D10] border border-[#E5E7EB] dark:border-[#222834]">
            <div className="text-[10px] font-medium text-[#64748B]">Accuracy</div>
            <div className="font-mono text-sm font-bold tabular-nums mt-0.5">
              {attempt.accuracyPercent}%
            </div>
          </div>
          <div className="p-2.5 rounded-xl bg-[#FAFAFB] dark:bg-[#0B0D10] border border-[#E5E7EB] dark:border-[#222834]">
            <div className="text-[10px] font-medium text-[#64748B]">Correct</div>
            <div className="font-mono text-sm font-bold text-emerald-500 tabular-nums mt-0.5">
              +{attempt.correctCount * 4}
            </div>
          </div>
          <div className="p-2.5 rounded-xl bg-rose-500/10 border border-rose-500/25">
            <div className="text-[10px] font-medium text-rose-600 dark:text-rose-400">Negatives</div>
            <div className="font-mono text-sm font-bold text-rose-500 tabular-nums mt-0.5">
              -{attempt.negativeMarksLost}
            </div>
          </div>
        </div>
      </div>

      {/* Rank Predictor + Score Jump Simulator */}
      {showPredictedPercentile && (
      <div className="p-4 rounded-2xl bg-white dark:bg-[#14181F] border border-[#E5E7EB] dark:border-[#222834] space-y-4">
        <div className="flex items-start justify-between gap-2">
          <div className="min-w-0">
            <h2 className="font-display font-bold text-sm text-[#0F172A] dark:text-white">
              Rank Predictor
            </h2>
            <p className="text-[11px] text-[#64748B] mt-0.5">
              Out of {attempt.track === 'NEET' ? '24L' : '14L'} Aspirants
            </p>
          </div>
          <div className="text-right shrink-0">
            <div className="font-mono text-lg font-bold text-accent tabular-nums">
              ~{formatIndianNumber(rankInfo.estimatedRank)}
            </div>
            <div className="text-[10px] font-mono text-[#64748B] tabular-nums">
              {rankInfo.percentile}%ile
            </div>
          </div>
        </div>

        {/* Cutoff Scale */}
        <div className="space-y-1.5">
          <div className="relative h-2.5 rounded-full bg-[#FAFAFB] dark:bg-[#0B0D10] border border-[#E5E7EB] dark:border-[#222834] overflow-visible">
            <div
              className="h-full rounded-full bg-accent transition-all"
              style={{ width: `${userPosPct}%` }}
            />
            <div
              title={rankInfo.cutoffLabel}
              className="absolute -top-1.5 w-0.5 h-5 bg-amber-500"
              style={{ left: `${cutoffPct}%` }}
            />
          </div>
          <div className="flex items-center justify-between gap-2 text-[10px] font-mono text-[#64748B] tabular-nums">
            <span>0</span>
            <span className="text-amber-600 dark:text-amber-400 font-semibold truncate">
              Cutoff: {rankInfo.cutoffLabel}
            </span>
            <span>{attempt.maxScore}</span>
          </div>
        </div>

        {/* Interactive Score Jump Simulator */}
        <div className="p-3.5 rounded-xl bg-accent-soft border border-accent space-y-2.5">
          <div className="flex items-center justify-between gap-2">
            <span className="inline-flex items-center gap-1 text-[11px] font-bold text-accent">
              <TrendingUp className="w-3.5 h-3.5 shrink-0" /> Score Jump Simulator
            </span>
            <span className="font-mono text-[11px] font-bold text-accent tabular-nums">
              +{extraBoost} ➔ {simulatedScore} (Rank ~{formatIndianNumber(simulatedRank.estimatedRank)})
            </span>
          </div>
          <input
            type="range"
            min={0}
            max={attempt.track === 'NEET' ? 120 : 60}
            step={4}
            value={extraBoost}
            onChange={(e) => setExtraBoost(Number(e.target.value))}
            className="w-full accent-[var(--accent)] cursor-pointer"
          />
        </div>
      </div>
      )}

      {/* Subject Breakdown (Single-Column Mobile Stack) */}
      <div className="p-4 rounded-2xl bg-white dark:bg-[#14181F] border border-[#E5E7EB] dark:border-[#222834] space-y-3.5">
        <h3 className="font-display font-bold text-sm">Subject-Wise Score</h3>
        <div className="space-y-3">
          {attempt.subjectBreakdown.map((sub) => {
            const pct = Math.max(0, Math.round((sub.score / sub.maxScore) * 100));
            return (
              <div key={sub.subject} className="space-y-1.5">
                <div className="flex items-center justify-between text-xs gap-2">
                  <span className="font-semibold">{sub.subject}</span>
                  <span className="font-mono tabular-nums whitespace-nowrap">
                    <strong>{sub.score}</strong>/{sub.maxScore} ·{' '}
                    <span className="text-rose-500">{sub.wrong} wrong</span>
                  </span>
                </div>
                <div className="h-2 rounded-full bg-[#FAFAFB] dark:bg-[#0B0D10] overflow-hidden">
                  <div className="h-full bg-accent rounded-full" style={{ width: `${pct}%` }} />
                </div>
              </div>
            );
          })}
        </div>
      </div>

      {/* Weak Chapters */}
      <div className="p-4 rounded-2xl bg-white dark:bg-[#14181F] border border-[#E5E7EB] dark:border-[#222834] space-y-2.5">
        <div className="flex items-center gap-2 text-amber-500">
          <AlertTriangle className="w-4 h-4 shrink-0" />
          <h3 className="font-display font-bold text-sm text-[#0F172A] dark:text-white">
            Weak Chapters
          </h3>
        </div>
        <div className="flex flex-wrap gap-2">
          {attempt.weakChapterNames.map((name) => (
            <span
              key={name}
              className="px-3 py-1.5 rounded-lg bg-amber-500/10 border border-amber-500/25 text-xs font-medium"
            >
              {name}
            </span>
          ))}
        </div>
      </div>

      {/* Main CTA to 3-Day Plan */}
      <button
        type="button"
        onClick={onOpenStudyPlan}
        className="w-full py-3.5 px-5 rounded-2xl bg-accent hover:bg-accent-hover text-white font-bold text-sm flex items-center justify-center gap-2 transition-colors"
      >
        <Sparkles className="w-4 h-4 shrink-0" />
        <span>Open 3-Day AI Study Plan</span>
        <ArrowRight className="w-4 h-4 shrink-0" />
      </button>

      {/* Shareable Rank Card Modal */}
      {shareModalOpen && (
        <div className="fixed inset-0 z-50 bg-black/60 flex items-center justify-center p-4">
          <div className="w-full max-w-sm rounded-2xl overflow-hidden bg-[#0B0D10] text-white border border-[#222834] p-6 space-y-5">
            <div className="flex items-center justify-between">
              <span className="font-display font-bold text-sm text-accent">
                RankPulse · Scorecard
              </span>
              <button type="button" onClick={() => setShareModalOpen(false)}>
                <X className="w-4 h-4 text-[#94A3B8]" />
              </button>
            </div>

            <div>
              <div className="text-xs text-[#94A3B8]">{studentName} · {attempt.examTitle}</div>
              <div className="font-mono text-4xl font-bold mt-2 tabular-nums">
                {attempt.score}
                <span className="text-base text-[#94A3B8] font-normal">/{attempt.maxScore}</span>
              </div>
              <div className="mt-2 inline-flex items-center gap-2 px-3 py-1 rounded-full bg-emerald-500/15 text-emerald-400 text-xs font-mono">
                Est. Rank: ~{formatIndianNumber(rankInfo.estimatedRank)} ({rankInfo.percentile}%ile)
              </div>
            </div>

            <div className="p-3.5 rounded-xl bg-[#14181F] border border-[#222834] text-xs space-y-1">
              <div className="text-[#94A3B8]">Next 3-Day Sprint Target:</div>
              <div className="font-mono font-bold text-sm">
                {simulatedScore}/{attempt.maxScore} (Rank ~
                {formatIndianNumber(simulatedRank.estimatedRank)})
              </div>
            </div>

            <button
              type="button"
              onClick={handleCopyShare}
              className="w-full py-2.5 rounded-xl bg-accent text-white text-xs font-semibold flex items-center justify-center gap-2"
            >
              <Copy className="w-3.5 h-3.5" /> Copy Summary for WhatsApp Status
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
