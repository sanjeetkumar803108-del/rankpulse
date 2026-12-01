import React, { useEffect, useState } from 'react';
import {
  ArrowLeft,
  ArrowRight,
  Award,
  CheckCircle2,
  Clock,
  FileText,
  Play,
  ShieldCheck,
  Shuffle,
  Trophy,
  X,
} from 'lucide-react';
import { getNextSundayTarget } from '../data/liveExams';
import { ExamAttempt, ExamTrack, LiveExamMeta } from '../types';
import { LeaderboardSheet } from './LeaderboardSheet';

interface SundayMegaTestViewProps {
  track: ExamTrack;
  exam: LiveExamMeta;
  attempt?: ExamAttempt;
  userEmail?: string;
  onBack: () => void;
  onStartExam: (exam: LiveExamMeta) => void;
  onOpenResult: (attempt: ExamAttempt) => void;
}

function getCountdownParts(targetMs: number, nowMs: number) {
  const diff = targetMs - nowMs;
  if (diff <= 0) {
    return { isLiveWindow: true, days: '00', hours: '00', mins: '00', secs: '00' };
  }
  const totalSec = Math.floor(diff / 1000);
  const d = Math.floor(totalSec / 86400);
  const h = Math.floor((totalSec % 86400) / 3600);
  const m = Math.floor((totalSec % 3600) / 60);
  const s = totalSec % 60;
  return {
    isLiveWindow: false,
    days: String(d).padStart(2, '0'),
    hours: String(h).padStart(2, '0'),
    mins: String(m).padStart(2, '0'),
    secs: String(s).padStart(2, '0'),
  };
}

export const SundayMegaTestView: React.FC<SundayMegaTestViewProps> = ({
  track,
  exam,
  attempt,
  userEmail,
  onBack,
  onStartExam,
  onOpenResult,
}) => {
  const [nowMs, setNowMs] = useState(() => Date.now());
  const [leaderboardOpen, setLeaderboardOpen] = useState(false);
  const [termsOpen, setTermsOpen] = useState(false);

  useEffect(() => {
    const id = window.setInterval(() => setNowMs(Date.now()), 1000);
    return () => window.clearInterval(id);
  }, []);

  const targetMs = getNextSundayTarget(new Date(nowMs)).getTime();
  const countdown = getCountdownParts(targetMs, nowMs);

  return (
    <div className="space-y-5 pb-10">
      {/* Sticky Top Bar */}
      <div className="sticky top-0 z-20 -mx-3.5 px-3.5 pt-3 pb-2.5 -mt-3.5 bg-[#FAFAFB]/95 dark:bg-[#070B16]/95 backdrop-blur-md border-b border-slate-200/70 dark:border-[#17233B]/80 flex items-center justify-between gap-2">
        <div className="flex items-center gap-2.5 min-w-0">
          <button
            type="button"
            onClick={onBack}
            aria-label="Back"
            className="w-8 h-8 rounded-full bg-white dark:bg-[#14181F] border border-[#E5E7EB] dark:border-[#222834] flex items-center justify-center text-[#0F172A] dark:text-white shrink-0"
          >
            <ArrowLeft className="w-4 h-4" />
          </button>
          <h1 className="font-display font-bold text-base text-[#0F172A] dark:text-white truncate">
            Sunday Mega Test
          </h1>
        </div>

        <button
          type="button"
          onClick={() => setLeaderboardOpen(true)}
          aria-label="Leaderboard"
          title="Leaderboard"
          className="inline-flex items-center gap-1.5 px-3 py-1.5 rounded-xl bg-amber-500/10 border border-amber-500/30 text-amber-500 text-xs font-semibold shrink-0"
        >
          <Trophy className="w-3.5 h-3.5" />
          <span>Ranks</span>
        </button>
      </div>

      {/* Hero Event Card */}
      <div className="p-5 rounded-2xl bg-gradient-to-br from-[#0F265C] via-[#0B1736] to-[#080C18] border border-white/10 text-white space-y-4 shadow-xl relative overflow-hidden">
        <div className="flex items-center justify-between gap-2">
          <span className="px-2.5 py-1 rounded-full bg-white/10 text-[11px] font-bold tracking-wide">
            {track === 'NEET' ? 'NEET UG' : 'JEE Main'}
          </span>
          <span className="px-2.5 py-1 rounded-full bg-emerald-500/20 border border-emerald-400/30 text-emerald-300 text-[11px] font-bold">
            FREE ENTRY
          </span>
        </div>

        <div className="space-y-1">
          <div className="text-[11px] text-slate-300 flex items-center gap-1.5">
            <Clock className="w-3.5 h-3.5 text-amber-400" />
            <span>{exam.dateLabel}</span>
          </div>
          {countdown.isLiveWindow ? (
            <div className="inline-flex items-center gap-2 text-lg font-display font-bold text-emerald-400">
              <span className="w-2 h-2 rounded-full bg-emerald-400 animate-pulse" />
              LIVE NOW
            </div>
          ) : (
            <div className="grid grid-cols-4 gap-2 pt-1">
              {[
                { val: countdown.days, lbl: 'Days' },
                { val: countdown.hours, lbl: 'Hrs' },
                { val: countdown.mins, lbl: 'Min' },
                { val: countdown.secs, lbl: 'Sec' },
              ].map((item) => (
                <div
                  key={item.lbl}
                  className="py-2 rounded-xl bg-white/[0.06] border border-white/10 text-center"
                >
                  <div className="font-mono text-lg font-bold tabular-nums">{item.val}</div>
                  <div className="text-[10px] text-slate-400">{item.lbl}</div>
                </div>
              ))}
            </div>
          )}
        </div>

        {/* Compact Stats Strip */}
        <div className="px-3 py-2 rounded-xl bg-white/[0.05] border border-white/10 flex items-center justify-between text-xs font-mono text-slate-200 tabular-nums">
          <span>{track === 'NEET' ? 180 : 75} Qs</span>
          <span className="text-white/25">•</span>
          <span>{exam.totalMarks} Marks</span>
          <span className="text-white/25">•</span>
          <span>{exam.durationMin}m</span>
          <span className="text-white/25">•</span>
          <span>+4/-1</span>
        </div>

        {/* Single Primary Action */}
        {attempt ? (
          <div className="grid grid-cols-2 gap-2.5">
            <button
              type="button"
              onClick={() => onOpenResult(attempt)}
              className="py-3 rounded-xl bg-white text-slate-900 text-xs font-bold inline-flex items-center justify-center gap-1.5"
            >
              <span>View Result</span>
              <ArrowRight className="w-3.5 h-3.5" />
            </button>
            <button
              type="button"
              onClick={() => setLeaderboardOpen(true)}
              className="py-3 rounded-xl bg-amber-500 hover:bg-amber-400 text-slate-950 text-xs font-bold inline-flex items-center justify-center gap-1.5"
            >
              <Trophy className="w-3.5 h-3.5" />
              <span>Leaderboard</span>
            </button>
          </div>
        ) : (
          <button
            type="button"
            onClick={() => onStartExam(exam)}
            className="w-full py-3 rounded-xl bg-gradient-to-r from-[#2563EB] to-[#F97316] text-white text-sm font-bold inline-flex items-center justify-center gap-2 shadow-lg active:scale-[0.99] transition-transform"
          >
            <Play className="w-4 h-4 fill-current" />
            <span>Enter Mega Test</span>
          </button>
        )}
      </div>

      {/* Top 3 Rewards Strip */}
      <div className="p-4 rounded-2xl bg-white dark:bg-[#14181F] border border-[#E5E7EB] dark:border-[#222834] space-y-3">
        <div className="flex items-center gap-2 text-xs font-bold text-[#0F172A] dark:text-white">
          <Award className="w-4 h-4 text-amber-500" />
          <span>Top 3 Rewards</span>
        </div>
        <div className="grid grid-cols-3 gap-2">
          {[
            { rank: '#1', prize: '₹2,000 Voucher', cls: 'border-amber-400/40 bg-amber-500/10 text-amber-500' },
            { rank: '#2', prize: '₹1,000 Voucher', cls: 'border-slate-400/30 bg-slate-400/10 text-slate-400' },
            { rank: '#3', prize: '₹500 Voucher', cls: 'border-orange-400/30 bg-orange-500/10 text-orange-400' },
          ].map((r) => (
            <div key={r.rank} className={`p-2.5 rounded-xl border text-center ${r.cls}`}>
              <div className="font-mono text-xs font-bold">{r.rank}</div>
              <div className="text-[11px] font-semibold text-[#0F172A] dark:text-white mt-0.5">
                {r.prize}
              </div>
            </div>
          ))}
        </div>
        <div className="text-[11px] text-[#64748B] text-center">
          Amazon/Flipkart Gift Card · Video verification required
        </div>
      </div>

      {/* Fair Play Strip */}
      <div className="p-4 rounded-2xl bg-white dark:bg-[#14181F] border border-[#E5E7EB] dark:border-[#222834] space-y-2.5">
        <div className="flex items-center gap-2.5 text-xs text-[#0F172A] dark:text-slate-200">
          <CheckCircle2 className="w-4 h-4 text-emerald-500 shrink-0" />
          <span>First attempt counts for rank</span>
        </div>
        <div className="flex items-center gap-2.5 text-xs text-[#0F172A] dark:text-slate-200">
          <ShieldCheck className="w-4 h-4 text-accent shrink-0" />
          <span>Tab-switch &amp; DevTools blocked</span>
        </div>
        <div className="flex items-center gap-2.5 text-xs text-[#0F172A] dark:text-slate-200">
          <Shuffle className="w-4 h-4 text-violet-500 shrink-0" />
          <span>Questions shuffled per student</span>
        </div>
      </div>

      {/* Minimal Terms Link */}
      <div className="text-center pt-1">
        <button
          type="button"
          onClick={() => setTermsOpen(true)}
          className="inline-flex items-center gap-1.5 text-xs font-medium text-[#64748B] hover:text-[#0F172A] dark:hover:text-white underline underline-offset-4 transition-colors"
        >
          <FileText className="w-3.5 h-3.5" />
          <span>Mega Test Rules &amp; Terms</span>
        </button>
      </div>

      {termsOpen && (
        <div
          className="fixed inset-0 z-50 bg-black/60 backdrop-blur-sm flex items-end sm:items-center justify-center sm:p-4"
          onClick={() => setTermsOpen(false)}
        >
          <div
            className="w-full max-w-md rounded-t-3xl sm:rounded-3xl bg-white dark:bg-[#14181F] border border-[#E5E7EB] dark:border-[#222834] p-5 space-y-4 shadow-2xl"
            onClick={(e) => e.stopPropagation()}
          >
            <div className="flex items-center justify-between gap-2">
              <h2 className="font-display font-bold text-sm text-[#0F172A] dark:text-white">
                Mega Test Rules &amp; Terms
              </h2>
              <button
                type="button"
                onClick={() => setTermsOpen(false)}
                aria-label="Close"
                className="p-1.5 rounded-lg text-[#64748B] hover:text-[#0F172A] dark:hover:text-white hover:bg-slate-100 dark:hover:bg-white/10"
              >
                <X className="w-4 h-4" />
              </button>
            </div>

            <ol className="space-y-2.5 text-xs text-[#64748B] dark:text-slate-300 leading-relaxed list-decimal pl-4">
              <li>
                <strong className="text-[#0F172A] dark:text-white">Free Skill-Based Entry:</strong>{' '}
                100% free merit-based academic contest with no entry fee or lottery.
              </li>
              <li>
                <strong className="text-[#0F172A] dark:text-white">Minimum Entries Rule:</strong>{' '}
                Gift vouchers unlock at 1,000+ real participants; below that, Top 3 receive a free RankPulse Ultra Pass.
              </li>
              <li>
                <strong className="text-[#0F172A] dark:text-white">Tie-Breaker:</strong>{' '}
                Tied scores are ranked by higher accuracy first, then shorter completion time.
              </li>
              <li>
                <strong className="text-[#0F172A] dark:text-white">Anti-Cheat Policy:</strong>{' '}
                3+ tab switches, blocked shortcuts, multiple accounts, or suspicious speed disqualify the attempt. Min. 20 Qs &amp; 10 mins required; 1 entry per device.
              </li>
              <li>
                <strong className="text-[#0F172A] dark:text-white">Winner Verification:</strong>{' '}
                Top 3 winners must complete Student ID and a 5-min video call; vouchers ship within 7 working days.
              </li>
              <li>
                <strong className="text-[#0F172A] dark:text-white">Final Authority:</strong>{' '}
                RankPulse holds final decision rights in case of technical errors or unfair means.
              </li>
            </ol>

            <button
              type="button"
              onClick={() => setTermsOpen(false)}
              className="w-full py-2.5 rounded-xl bg-accent hover:bg-accent-hover text-white text-xs font-bold transition-colors"
            >
              Got it
            </button>
          </div>
        </div>
      )}

      {leaderboardOpen && (
        <LeaderboardSheet
          examId={exam.id}
          examTitle={exam.title}
          maxScore={exam.totalMarks}
          userEmail={userEmail}
          onClose={() => setLeaderboardOpen(false)}
        />
      )}
    </div>
  );
};
