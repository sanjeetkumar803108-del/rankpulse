import React, { useMemo, useState } from 'react';
import {
  AlertTriangle,
  ArrowLeft,
  ArrowRight,
  Award,
  BookOpen,
  Check,
  Clock,
  Flame,
  Lightbulb,
  Play,
  RefreshCw,
  ShieldCheck,
  Sparkles,
  Target,
  X,
  Zap,
} from 'lucide-react';
import {
  formatIndianNumber,
  generateThreeDayPlan,
  predictRank,
} from '../data/rankPredictor';
import {
  fetchRecoveryNotes,
  getCachedRecoveryNotes,
  RecoveryNotesSheet,
} from '../lib/recoveryNotes';
import { ExamAttempt, ExamTrack, LiveExamMeta, MistakeEntry, StudyTask } from '../types';
import { useBackHandler } from '../lib/backNavigation';
import { MathText } from './MathText';

interface AiStudyPlanViewProps {
  track: ExamTrack;
  latestAttempt: ExamAttempt | undefined;
  mistakes: Record<string, MistakeEntry>;
  completedTaskIds: string[];
  nextExam?: LiveExamMeta;
  onToggleTask: (taskId: string) => void;
  onExecuteTask: (task: StudyTask) => void;
  onStartNextExam?: (exam: LiveExamMeta) => void;
  onBack?: () => void;
}

function inferSubjectFromChapterId(chapterId?: string): string | undefined {
  const id = (chapterId || '').toLowerCase();
  if (id.includes('-phy-')) return 'Physics';
  if (id.includes('-chem-')) return 'Chemistry';
  if (id.includes('-bio-')) return 'Biology';
  if (id.includes('-math-')) return 'Mathematics';
  return undefined;
}

const DAY_THEMES = [
  {
    badge: 'bg-rose-500/12 text-rose-600 dark:text-rose-300 border-rose-500/25',
    border: 'border-rose-500/30',
    btnGradient: 'linear-gradient(90deg, #F43F5E 0%, #F97316 100%)',
    tag: 'bg-rose-500/10 text-rose-600 dark:text-rose-300 border-rose-500/25',
  },
  {
    badge: 'bg-violet-500/12 text-violet-600 dark:text-violet-300 border-violet-500/25',
    border: 'border-violet-500/30',
    btnGradient: 'linear-gradient(90deg, #7C3AED 0%, #4F46E5 100%)',
    tag: 'bg-violet-500/10 text-violet-600 dark:text-violet-300 border-violet-500/25',
  },
  {
    badge: 'bg-sky-500/12 text-sky-600 dark:text-sky-300 border-sky-500/25',
    border: 'border-sky-500/30',
    btnGradient: 'linear-gradient(90deg, #0EA5E9 0%, #2563EB 100%)',
    tag: 'bg-sky-500/10 text-sky-600 dark:text-sky-300 border-sky-500/25',
  },
  {
    badge: 'bg-emerald-500/12 text-emerald-600 dark:text-emerald-300 border-emerald-500/25',
    border: 'border-emerald-500/35',
    btnGradient: 'linear-gradient(90deg, #10B981 0%, #0D9488 100%)',
    tag: 'bg-emerald-500/10 text-emerald-600 dark:text-emerald-300 border-emerald-500/25',
  },
];

export const AiStudyPlanView: React.FC<AiStudyPlanViewProps> = ({
  track,
  latestAttempt,
  mistakes,
  completedTaskIds,
  nextExam,
  onToggleTask,
  onExecuteTask,
  onStartNextExam,
  onBack,
}) => {
  const isNeet = track === 'NEET';
  const hasAttempt = Boolean(latestAttempt);

  const heroGradient = isNeet
    ? 'linear-gradient(135deg, #062B23 0%, #0B2230 55%, #0F172A 100%)'
    : 'linear-gradient(135deg, #1E1B4B 0%, #172554 55%, #0F172A 100%)';

  const heroCtaGradient = isNeet
    ? 'linear-gradient(90deg, #34D399 0%, #2DD4BF 100%)'
    : 'linear-gradient(90deg, #818CF8 0%, #38BDF8 100%)';

  const progressGradient = isNeet
    ? 'linear-gradient(90deg, #34D399 0%, #22D3EE 100%)'
    : 'linear-gradient(90deg, #818CF8 0%, #38BDF8 100%)';

  const [openNoteTaskId, setOpenNoteTaskId] = useState<string | null>(null);
  const [notesByTaskId, setNotesByTaskId] = useState<Record<string, RecoveryNotesSheet>>({});
  const [loadingTaskId, setLoadingTaskId] = useState<string | null>(null);
  const [noteErrorByTaskId, setNoteErrorByTaskId] = useState<Record<string, string>>({});
  const [cachedFlagByTaskId, setCachedFlagByTaskId] = useState<Record<string, boolean>>({});
  const [offlineFlagByTaskId, setOfflineFlagByTaskId] = useState<Record<string, boolean>>({});

  useBackHandler(
    openNoteTaskId !== null,
    () => {
      setOpenNoteTaskId(null);
      return true;
    },
    20
  );

  const handleToggleAiNotes = async (task: StudyTask, forceRefresh = false) => {
    const chapterName = task.chapterName?.trim();
    if (!chapterName) return;

    if (!forceRefresh && openNoteTaskId === task.id) {
      setOpenNoteTaskId(null);
      return;
    }

    setOpenNoteTaskId(task.id);

    if (!forceRefresh && notesByTaskId[task.id]) {
      return;
    }

    if (!forceRefresh) {
      const cached = getCachedRecoveryNotes(track, task.chapterId, chapterName);
      if (cached) {
        setNotesByTaskId((prev) => ({ ...prev, [task.id]: cached }));
        setCachedFlagByTaskId((prev) => ({ ...prev, [task.id]: true }));
        setOfflineFlagByTaskId((prev) => ({ ...prev, [task.id]: false }));
        return;
      }
    }

    setLoadingTaskId(task.id);
    setNoteErrorByTaskId((prev) => {
      const next = { ...prev };
      delete next[task.id];
      return next;
    });

    try {
      const { notes, cached, offlineFallback } = await fetchRecoveryNotes({
        track,
        chapterId: task.chapterId,
        chapterName,
        subject: inferSubjectFromChapterId(task.chapterId),
        forceRefresh,
      });
      setNotesByTaskId((prev) => ({ ...prev, [task.id]: notes }));
      setCachedFlagByTaskId((prev) => ({ ...prev, [task.id]: cached }));
      setOfflineFlagByTaskId((prev) => ({ ...prev, [task.id]: Boolean(offlineFallback) }));
    } catch (err: any) {
      setNoteErrorByTaskId((prev) => ({
        ...prev,
        [task.id]: err?.message || 'Unable to generate AI Notes right now.',
      }));
    } finally {
      setLoadingTaskId((cur) => (cur === task.id ? null : cur));
    }
  };

  const planDays = useMemo(
    () => generateThreeDayPlan(track, latestAttempt, mistakes, nextExam?.title),
    [track, latestAttempt, mistakes, nextExam?.title]
  );

  const allTasks = planDays.flatMap((d) => d.tasks);
  const doneCount = allTasks.filter((t) => completedTaskIds.includes(t.id)).length;
  const pct = allTasks.length ? Math.round((doneCount / allTasks.length) * 100) : 0;

  const baseScore = latestAttempt ? latestAttempt.score : 0;
  const rankData = hasAttempt ? predictRank(track, baseScore) : null;

  const trackMistakes = useMemo(
    () =>
      Object.values(mistakes).filter(
        (m) => m.question?.track === track || m.chapterId.startsWith(isNeet ? 'neet-' : 'jee-')
      ),
    [mistakes, track, isNeet]
  );

  const reasonCounts = useMemo(() => {
    const counts = {
      'Weak Concept': 0,
      'Forgot Formula': 0,
      'Silly Mistake': 0,
      'Time Pressure': 0,
    };
    trackMistakes.forEach((m) => {
      if (m.reason && m.reason in counts) {
        counts[m.reason]++;
      }
    });
    return counts;
  }, [trackMistakes]);

  const untaggedMistakesCount =
    trackMistakes.length -
    (reasonCounts['Weak Concept'] +
      reasonCounts['Forgot Formula'] +
      reasonCounts['Silly Mistake'] +
      reasonCounts['Time Pressure']);

  return (
    <div className="space-y-4 pb-10">
      {/* Crisp Sticky Glass Header */}
      <div className="sticky top-0 z-30 -mx-3.5 px-3.5 pt-3 pb-2.5 -mt-3 bg-[#FAFAFB] dark:bg-[#000000] border-b border-slate-200/70 dark:border-white/[0.06] flex items-center justify-between gap-2">
        <div className="flex items-center gap-2 min-w-0">
          {onBack && (
            <button
              type="button"
              onClick={onBack}
              aria-label="Back to Home"
              className="p-1.5 -ml-1 rounded-xl text-slate-700 dark:text-slate-200 hover:bg-slate-200/70 dark:hover:bg-white/10 active:scale-95 transition-all shrink-0"
            >
              <ArrowLeft className="w-5 h-5" />
            </button>
          )}
          <h1 className="font-display text-base font-extrabold text-[#0F172A] dark:text-white truncate">
            AI 3-Day Recovery Plan
          </h1>
          <span
            className={`px-2 py-0.5 rounded-full text-[10px] font-bold shrink-0 border ${
              isNeet
                ? 'bg-emerald-500/10 text-emerald-600 dark:text-emerald-300 border-emerald-500/20'
                : 'bg-indigo-500/10 text-indigo-600 dark:text-indigo-300 border-indigo-500/20'
            }`}
          >
            {isNeet ? 'NEET UG' : 'JEE Main'}
          </span>
        </div>

        {hasAttempt && allTasks.length > 0 && (
          <div className="px-2.5 py-1 rounded-full bg-slate-100 dark:bg-white/[0.08] border border-slate-200/70 dark:border-white/[0.08] text-[11px] font-mono font-bold text-[#0F172A] dark:text-white tabular-nums shrink-0 whitespace-nowrap">
            {doneCount}/{allTasks.length} Done
          </div>
        )}
      </div>

      {/* Honest 0-Attempt Pre-Exam State */}
      {!hasAttempt && (
        <div className="space-y-4">
          <section
            className="relative overflow-hidden rounded-[22px] p-5 bg-[#0F172A] text-white border border-white/15 shadow-xl space-y-3"
            style={{ background: heroGradient }}
          >
            <div
              aria-hidden="true"
              className={`pointer-events-none absolute -top-12 -right-12 w-40 h-40 rounded-full blur-2xl ${
                isNeet ? 'bg-emerald-400/25' : 'bg-violet-400/30'
              }`}
            />
            <div className="relative inline-flex items-center gap-1.5 px-2.5 py-1 rounded-full bg-white/10 border border-white/15 text-[10px] font-bold text-slate-100">
              <Sparkles className="w-3 h-3 text-amber-300 shrink-0" />
              <span>Personalized After Your 1st Live Mock</span>
            </div>
            <h2 className="relative font-display font-extrabold text-lg leading-snug text-white">
              Pehla Live Mock Test Do &amp; Apna Real 3-Day Plan Pao
            </h2>
            <p className="relative text-xs text-slate-200 leading-relaxed">
              Hum koi fake numbers nahi dikhate — jaise hi aap apna pehla {track} Live Mock submit karoge, AI aapke real weak chapters aur negative marks ke hisaab se custom 3-day repair roadmap generate kar dega.
            </p>
            {nextExam && onStartNextExam && (
              <button
                type="button"
                onClick={() => onStartNextExam(nextExam)}
                style={{ background: heroCtaGradient }}
                className="relative w-full h-11 rounded-xl bg-emerald-400 text-slate-950 font-display font-extrabold text-xs inline-flex items-center justify-center gap-2 shadow-lg active:scale-[0.99] transition-all"
              >
                <Play className="w-4 h-4 fill-current shrink-0" />
                <span>Start First Live Exam</span>
                <ArrowRight className="w-4 h-4 shrink-0" />
              </button>
            )}
          </section>

          <div className="grid grid-cols-1 gap-2.5">
            {[
              {
                title: '1. Take Live Mock',
                desc: 'Real NTA pattern CBT exam attempt karo with +4/-1 marking.',
                style: 'bg-sky-500/10 border-sky-500/25 text-sky-700 dark:text-sky-300',
                icon: <Play className="w-4 h-4 text-sky-500 shrink-0" />,
              },
              {
                title: '2. Real Mistake Scan',
                desc: 'Exact weak chapters aur negative marks automatically detect honge.',
                style: 'bg-violet-500/10 border-violet-500/25 text-violet-700 dark:text-violet-300',
                icon: <Target className="w-4 h-4 text-violet-500 shrink-0" />,
              },
              {
                title: '3. 3-Day Repair Drills + AI Notes',
                desc: 'Weak chapters ke real PYQ drills aur Hinglish 2-Min NCERT Cheat-Sheets pao.',
                style: 'bg-emerald-500/10 border-emerald-500/25 text-emerald-700 dark:text-emerald-300',
                icon: <Zap className="w-4 h-4 text-emerald-500 shrink-0" />,
              },
            ].map((card) => (
              <div
                key={card.title}
                className={`p-3.5 rounded-2xl border space-y-1.5 ${card.style}`}
              >
                <div className="flex items-center gap-2 font-display font-bold text-xs">
                  {card.icon}
                  <span>{card.title}</span>
                </div>
                <p className="text-[11px] text-[#475569] dark:text-slate-300 leading-relaxed">
                  {card.desc}
                </p>
              </div>
            ))}
          </div>
        </div>
      )}

      {/* Active Recovery Roadmap (After First Real Exam Attempt) */}
      {hasAttempt && latestAttempt && rankData && (
        <>
          {/* Colourful Jewel Hero Card (Guaranteed Contrast) */}
          <section
            className="relative overflow-hidden rounded-[22px] p-4 bg-[#0F172A] text-white border border-white/15 shadow-xl space-y-3.5"
            style={{ background: heroGradient }}
          >
            <div
              aria-hidden="true"
              className={`pointer-events-none absolute -top-12 -right-12 w-44 h-44 rounded-full blur-2xl ${
                isNeet ? 'bg-emerald-400/25' : 'bg-violet-400/30'
              }`}
            />

            <div className="relative flex items-start justify-between gap-2">
              <div className="min-w-0">
                <div className="inline-flex items-center gap-1.5 px-2.5 py-0.5 rounded-full bg-white/10 border border-white/15 text-[10px] font-bold text-slate-100 max-w-full">
                  <Sparkles className="w-3 h-3 text-amber-300 shrink-0" />
                  <span className="truncate">{latestAttempt.examTitle}</span>
                </div>
                <h2 className="font-display font-extrabold text-base mt-2 leading-snug text-white">
                  Weak Chapter &amp; Mistake Recovery Sprint
                </h2>
              </div>
              <span className="px-2.5 py-1 rounded-xl bg-white/12 border border-white/15 font-mono text-[11px] font-bold text-white tabular-nums shrink-0">
                {pct}%
              </span>
            </div>

            {/* 3 Real Stats Grid */}
            <div className="relative grid grid-cols-3 divide-x divide-white/15 rounded-2xl bg-white/[0.08] border border-white/12 py-2.5 px-2 text-center">
              <div className="px-1">
                <div className="text-[10px] font-semibold uppercase tracking-wider text-slate-300">
                  Score
                </div>
                <div className="font-mono text-sm font-extrabold text-white tabular-nums mt-0.5">
                  {latestAttempt.score}/{latestAttempt.maxScore}
                </div>
              </div>
              <div className="px-1">
                <div className="text-[10px] font-semibold uppercase tracking-wider text-slate-300">
                  Accuracy
                </div>
                <div className="font-mono text-sm font-extrabold text-emerald-300 tabular-nums mt-0.5">
                  {latestAttempt.accuracyPercent}%
                </div>
              </div>
              <div className="px-1">
                <div className="text-[10px] font-semibold uppercase tracking-wider text-slate-300">
                  Negatives
                </div>
                <div className="font-mono text-sm font-extrabold text-rose-300 tabular-nums mt-0.5">
                  -{latestAttempt.negativeMarksLost}
                </div>
              </div>
            </div>

            {/* Real Est Rank + Progress Bar */}
            <div className="relative space-y-1.5">
              <div className="flex items-center justify-between text-[11px] font-mono text-slate-200 tabular-nums">
                <span>Est. Rank ~{formatIndianNumber(rankData.estimatedRank)}</span>
                <span>
                  {doneCount}/{allTasks.length} Tasks Completed
                </span>
              </div>
              <div className="h-2 w-full rounded-full bg-white/15 overflow-hidden">
                <div
                  className="h-full rounded-full transition-all duration-300"
                  style={{ width: `${pct}%`, background: progressGradient }}
                />
              </div>
            </div>
          </section>

          {/* Real Error Diagnostics Breakdown (2x2 crisp mobile grid) */}
          <section className="p-4 rounded-2xl bg-white dark:bg-[#121620] border border-slate-200/80 dark:border-white/[0.08] shadow-sm space-y-3">
            <div className="flex items-center justify-between gap-2">
              <h3 className="font-display font-bold text-sm text-[#0F172A] dark:text-white flex items-center gap-2">
                <ShieldCheck className="w-4 h-4 text-accent shrink-0" />
                <span>Error Diagnostics ({track})</span>
              </h3>
              <span className="text-[11px] font-mono font-semibold text-[#64748B] tabular-nums">
                {trackMistakes.length} saved
              </span>
            </div>

            <div className="grid grid-cols-2 gap-2.5">
              {[
                {
                  label: 'Weak Concept',
                  count: reasonCounts['Weak Concept'],
                  box: 'bg-rose-500/[0.08] border-rose-500/20',
                  num: 'text-rose-500',
                },
                {
                  label: 'Forgot Formula',
                  count: reasonCounts['Forgot Formula'],
                  box: 'bg-amber-500/[0.08] border-amber-500/20',
                  num: 'text-amber-500',
                },
                {
                  label: 'Silly Mistake',
                  count: reasonCounts['Silly Mistake'],
                  box: 'bg-sky-500/[0.08] border-sky-500/20',
                  num: 'text-sky-500',
                },
                {
                  label: 'Time Pressure',
                  count: reasonCounts['Time Pressure'],
                  box: 'bg-violet-500/[0.08] border-violet-500/20',
                  num: 'text-violet-500',
                },
              ].map((item) => (
                <div key={item.label} className={`p-3 rounded-xl border ${item.box}`}>
                  <div className="text-[11px] text-[#475569] dark:text-slate-300 font-semibold">
                    {item.label}
                  </div>
                  <div className={`font-mono text-lg font-extrabold tabular-nums mt-0.5 ${item.num}`}>
                    {item.count}
                  </div>
                </div>
              ))}
            </div>

            {untaggedMistakesCount > 0 && (
              <p className="text-[11px] text-[#64748B] leading-relaxed">
                Note: {untaggedMistakesCount} saved {untaggedMistakesCount === 1 ? 'mistake abhi untagged hai' : 'mistakes abhi untagged hain'} — practice mode mein mistake reason tag karne par yeh breakdown live update hota hai.
              </p>
            )}
          </section>

          {/* Colour-Coded Day 1 / Day 2 / Day 3 / Day 4 Roadmap Cards */}
          <div className="space-y-3.5">
            {planDays.map((day, idx) => {
              const theme = DAY_THEMES[idx % DAY_THEMES.length];
              const dayDone = day.tasks.filter((t) => completedTaskIds.includes(t.id)).length;
              const isDay4 = day.day === 4 || day.tasks.length === 0;

              return (
                <div
                  key={day.day}
                  className={`rounded-2xl bg-white dark:bg-[#121620] border shadow-sm overflow-hidden ${theme.border}`}
                >
                  {/* Vibrant Top Colour Accent Strip */}
                  <div className="h-1.5 w-full" style={{ background: theme.btnGradient }} />

                  <div className="p-4 space-y-3.5">
                    <div className="flex items-start justify-between gap-2 pb-3 border-b border-slate-100 dark:border-white/[0.06]">
                      <div className="min-w-0">
                        <span
                          className={`inline-flex items-center gap-1.5 px-2.5 py-0.5 rounded-full border text-[10px] font-bold ${theme.badge}`}
                        >
                          <Flame className="w-3 h-3 shrink-0" />
                          {day.label}
                        </span>
                        <h3 className="font-display font-bold text-sm text-[#0F172A] dark:text-white mt-1.5 leading-snug">
                          {day.headline}
                        </h3>
                        <p className="text-xs text-[#64748B] dark:text-slate-400 mt-1 leading-relaxed">
                          {day.focusSummary}
                        </p>
                      </div>

                      {!isDay4 && (
                        <span className="shrink-0 px-2.5 py-1 rounded-xl bg-slate-100 dark:bg-white/[0.06] text-[11px] font-mono font-bold text-[#0F172A] dark:text-white tabular-nums whitespace-nowrap">
                          {dayDone}/{day.tasks.length}
                        </span>
                      )}
                    </div>

                    {isDay4 ? (
                      nextExam &&
                      onStartNextExam && (
                        <button
                          type="button"
                          onClick={() => onStartNextExam(nextExam)}
                          style={{ background: theme.btnGradient }}
                          className="w-full h-11 rounded-xl bg-emerald-600 text-white font-display font-extrabold text-xs inline-flex items-center justify-center gap-2 shadow-md active:scale-[0.99] transition-all"
                        >
                          <Award className="w-4 h-4 shrink-0" />
                          <span className="truncate">Enter {nextExam.title}</span>
                          <ArrowRight className="w-4 h-4 shrink-0" />
                        </button>
                      )
                    ) : (
                      <div className="space-y-3">
                        {day.tasks.map((task) => {
                          const done = completedTaskIds.includes(task.id);
                          const hasChapterNotes = Boolean(task.chapterName?.trim());
                          const isNotesOpen = openNoteTaskId === task.id;
                          const isLoadingNotes = loadingTaskId === task.id;
                          const noteError = noteErrorByTaskId[task.id];
                          const sheet = notesByTaskId[task.id];
                          const isCached = Boolean(cachedFlagByTaskId[task.id]);
                          const isOfflineFallback = Boolean(offlineFlagByTaskId[task.id]);

                          return (
                            <div key={task.id} className="space-y-2">
                              <div
                                className={`p-3.5 rounded-xl border transition-all flex flex-col gap-3 ${
                                  done
                                    ? 'bg-emerald-500/[0.06] border-emerald-500/25'
                                    : 'bg-[#F8FAFC] dark:bg-[#0B0E14] border-slate-200/75 dark:border-white/[0.07]'
                                }`}
                              >
                                {/* Top Row: Checkbox + Full-Width Title, Badge, Subtitle */}
                                <div className="flex items-start gap-2.5">
                                  <button
                                    type="button"
                                    onClick={() => onToggleTask(task.id)}
                                    aria-label="Toggle task complete"
                                    className={`w-5 h-5 rounded-md border flex items-center justify-center shrink-0 mt-0.5 transition-colors ${
                                      done
                                        ? 'bg-emerald-500 border-emerald-500 text-white'
                                        : 'border-slate-300 dark:border-slate-600 bg-white dark:bg-[#14181F]'
                                    }`}
                                  >
                                    {done && <Check className="w-3.5 h-3.5" />}
                                  </button>

                                  <div className="flex-1 min-w-0 space-y-1">
                                    <div className="flex items-start justify-between gap-2 flex-wrap">
                                      <span
                                        className={`text-xs font-bold leading-snug ${
                                          done
                                            ? 'line-through text-[#64748B]'
                                            : 'text-[#0F172A] dark:text-white'
                                        }`}
                                      >
                                        {task.title}
                                      </span>
                                      <span
                                        className={`inline-flex items-center px-2 py-0.5 rounded-lg border text-[10px] font-bold whitespace-nowrap shrink-0 ${theme.tag}`}
                                      >
                                        {task.tag}
                                      </span>
                                    </div>
                                    <p className="text-[11px] text-[#64748B] dark:text-slate-400 leading-relaxed">
                                      {task.subtitle}
                                    </p>
                                  </div>
                                </div>

                                {/* Bottom Bar: Duration + AI Notes + Solve Drill */}
                                <div className="pt-2 border-t border-slate-200/60 dark:border-white/[0.06] flex items-center justify-between gap-2">
                                  <span className="inline-flex items-center gap-1 text-[11px] font-mono font-semibold text-[#64748B] tabular-nums">
                                    <Clock className="w-3.5 h-3.5 shrink-0" />
                                    {task.durationMin}m
                                  </span>

                                  <div className="flex items-center gap-2 shrink-0">
                                    {hasChapterNotes && (
                                      <button
                                        type="button"
                                        onClick={() => void handleToggleAiNotes(task)}
                                        className={`inline-flex items-center gap-1.5 px-3 py-1.5 rounded-xl border text-[11px] font-bold transition-all whitespace-nowrap ${
                                          isNotesOpen
                                            ? 'bg-slate-900 dark:bg-white text-white dark:text-slate-900 border-transparent'
                                            : 'bg-white dark:bg-[#14181F] border-slate-200 dark:border-white/15 text-[#0F172A] dark:text-slate-200 hover:border-slate-400'
                                        }`}
                                      >
                                        <BookOpen className="w-3.5 h-3.5 shrink-0" />
                                        <span>AI Notes</span>
                                      </button>
                                    )}

                                    <button
                                      type="button"
                                      onClick={() => onExecuteTask(task)}
                                      style={{ background: theme.btnGradient }}
                                      className="inline-flex items-center gap-1 px-3.5 py-1.5 rounded-xl bg-slate-900 text-white text-[11px] font-bold shadow-sm active:scale-95 transition-all whitespace-nowrap"
                                    >
                                      <span>{done ? 'Redo' : 'Solve Drill'}</span>
                                      <ArrowRight className="w-3.5 h-3.5 shrink-0" />
                                    </button>
                                  </div>
                                </div>
                              </div>

                              {/* Inline Colourful AI 2-Min NCERT Cheat-Sheet */}
                              {isNotesOpen && hasChapterNotes && (
                                <div className="rounded-2xl bg-white dark:bg-[#14181F] border border-accent/30 shadow-sm overflow-hidden">
                                  <div className="px-3.5 py-2.5 bg-slate-50 dark:bg-[#0D111A] border-b border-slate-200/70 dark:border-white/[0.06] flex items-center justify-between gap-2">
                                    <div className="flex items-center gap-2 min-w-0">
                                      <span className="w-6 h-6 rounded-lg bg-accent-soft text-accent flex items-center justify-center shrink-0">
                                        <Sparkles className="w-3.5 h-3.5" />
                                      </span>
                                      <span className="font-display font-bold text-xs text-[#0F172A] dark:text-white truncate">
                                        {sheet?.title || `${task.chapterName} — 2-Min NCERT Hinglish Sheet`}
                                      </span>
                                    </div>

                                    <div className="flex items-center gap-1.5 shrink-0">
                                      {sheet && (
                                        <span
                                          className={`px-2 py-0.5 rounded-full text-[10px] font-bold whitespace-nowrap ${
                                            isOfflineFallback
                                              ? 'bg-amber-500/15 text-amber-700 dark:text-amber-300'
                                              : isCached
                                                ? 'bg-sky-500/10 text-sky-600 dark:text-sky-300'
                                                : 'bg-emerald-500/10 text-emerald-600 dark:text-emerald-300'
                                          }`}
                                        >
                                          {isOfflineFallback ? 'Offline Notes' : isCached ? 'Cached' : 'Live AI'}
                                        </span>
                                      )}
                                      <button
                                        type="button"
                                        disabled={isLoadingNotes}
                                        onClick={() => void handleToggleAiNotes(task, true)}
                                        title="Regenerate fresh AI notes"
                                        aria-label="Regenerate"
                                        className="p-1 rounded-lg text-[#64748B] hover:text-accent hover:bg-slate-200/60 dark:hover:bg-white/10 disabled:opacity-40"
                                      >
                                        <RefreshCw
                                          className={`w-3.5 h-3.5 ${isLoadingNotes ? 'animate-spin' : ''}`}
                                        />
                                      </button>
                                      <button
                                        type="button"
                                        onClick={() => setOpenNoteTaskId(null)}
                                        aria-label="Close AI Notes"
                                        className="p-1 rounded-lg text-[#64748B] hover:text-[#0F172A] dark:hover:text-white hover:bg-slate-200/60 dark:hover:bg-white/10"
                                      >
                                        <X className="w-3.5 h-3.5" />
                                      </button>
                                    </div>
                                  </div>

                                  <div className="p-3.5 space-y-3">
                                    {isLoadingNotes && (
                                      <div className="flex items-center gap-2 text-xs text-[#64748B] py-2">
                                        <span className="w-4 h-4 rounded-full border-2 border-accent border-t-transparent animate-spin shrink-0" />
                                        <span>Generating 2-Min Hinglish NCERT Sheet...</span>
                                      </div>
                                    )}

                                    {!isLoadingNotes && noteError && (
                                      <div className="p-3 rounded-xl bg-rose-500/10 border border-rose-500/25 flex items-center justify-between gap-2 text-xs text-rose-500">
                                        <span>{noteError}</span>
                                        <button
                                          type="button"
                                          onClick={() => void handleToggleAiNotes(task, true)}
                                          className="px-2.5 py-1 rounded-lg bg-rose-500 text-white font-bold shrink-0"
                                        >
                                          Retry
                                        </button>
                                      </div>
                                    )}

                                    {!isLoadingNotes && !noteError && sheet && (
                                      <div className="space-y-3 overflow-x-auto">
                                        {/* 1. Key NCERT Concepts (Sky) */}
                                        {sheet.keyConcepts.length > 0 && (
                                          <div className="p-3 rounded-xl bg-sky-500/[0.06] border border-sky-500/20 space-y-2">
                                            <div className="text-[11px] font-bold uppercase tracking-wider text-sky-700 dark:text-sky-300">
                                              Key NCERT Concepts
                                            </div>
                                            <div className="space-y-2">
                                              {sheet.keyConcepts.map((concept, cIdx) => (
                                                <div key={cIdx} className="flex items-start gap-2">
                                                  <span className="w-5 h-5 rounded-md bg-sky-500/15 text-sky-600 dark:text-sky-300 font-mono text-[11px] font-bold flex items-center justify-center shrink-0 mt-0.5">
                                                    {cIdx + 1}
                                                  </span>
                                                  <div className="flex-1 min-w-0 text-xs leading-relaxed text-[#1E293B] dark:text-slate-200 break-words">
                                                    <MathText text={concept} />
                                                  </div>
                                                </div>
                                              ))}
                                            </div>
                                          </div>
                                        )}

                                        {/* 2. Must-Know Formulas & Facts (Violet) */}
                                        {sheet.formulas.length > 0 && (
                                          <div className="p-3 rounded-xl bg-violet-500/[0.06] border border-violet-500/20 space-y-2">
                                            <div className="text-[11px] font-bold uppercase tracking-wider text-violet-700 dark:text-violet-300">
                                              Must-Know Formulas &amp; Facts
                                            </div>
                                            <div className="space-y-1.5">
                                              {sheet.formulas.map((f, fIdx) => (
                                                <div
                                                  key={fIdx}
                                                  className="p-2 rounded-lg bg-white/90 dark:bg-[#0D111A] border border-violet-500/20 text-xs leading-relaxed text-[#0F172A] dark:text-slate-100 overflow-x-auto break-words"
                                                >
                                                  <MathText text={f} />
                                                </div>
                                              ))}
                                            </div>
                                          </div>
                                        )}

                                        {/* 3. Top 3 NTA Exam Traps (Rose/Amber) */}
                                        {sheet.examTraps.length > 0 && (
                                          <div className="p-3 rounded-xl bg-rose-500/[0.07] border border-rose-500/20 space-y-2">
                                            <div className="flex items-center gap-1.5 text-[11px] font-bold uppercase tracking-wider text-rose-600 dark:text-rose-300">
                                              <AlertTriangle className="w-3.5 h-3.5 shrink-0" />
                                              <span>Top 3 NTA Exam Traps (-1 Save Karo)</span>
                                            </div>
                                            <div className="space-y-1.5">
                                              {sheet.examTraps.map((trap, tIdx) => (
                                                <div
                                                  key={tIdx}
                                                  className="flex items-start gap-2 text-xs leading-relaxed text-[#1E293B] dark:text-slate-200"
                                                >
                                                  <span className="w-1.5 h-1.5 rounded-full bg-rose-500 shrink-0 mt-1.5" />
                                                  <div className="flex-1 min-w-0 break-words">
                                                    <MathText text={trap} />
                                                  </div>
                                                </div>
                                              ))}
                                            </div>
                                          </div>
                                        )}

                                        {/* 4. Quick Memory Trick (Emerald) */}
                                        {sheet.quickTrick && (
                                          <div className="p-2.5 rounded-xl bg-emerald-500/10 border border-emerald-500/25 flex items-start gap-2 text-xs text-[#0F172A] dark:text-slate-100">
                                            <Lightbulb className="w-4 h-4 text-emerald-500 shrink-0 mt-0.5" />
                                            <div className="flex-1 min-w-0 leading-relaxed break-words">
                                              <strong className="text-emerald-700 dark:text-emerald-300">
                                                Quick Memory Trick:{' '}
                                              </strong>
                                              <MathText text={sheet.quickTrick} />
                                            </div>
                                          </div>
                                        )}
                                      </div>
                                    )}
                                  </div>
                                </div>
                              )}
                            </div>
                          );
                        })}
                      </div>
                    )}
                  </div>
                </div>
              );
            })}
          </div>
        </>
      )}
    </div>
  );
};
