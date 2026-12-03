import React, { useEffect, useMemo, useState } from 'react';
import {
  AlertTriangle,
  ArrowLeft,
  ArrowRight,
  Award,
  BookOpen,
  Check,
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
  predictRank,
} from '../data/rankPredictor';
import {
  AiRecoveryPlanResult,
  buildRealFallbackPlan,
  fetchAiRecoveryPlan,
  getCachedAiRecoveryPlan,
} from '../lib/recoveryPlan';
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

function getTaskActionLabel(task: StudyTask, done: boolean): string {
  if (done) return 'Practice Again';
  if (task.actionType === 'practice_weak') return 'Start 20 PYQs';
  if (task.actionType === 'mistake_drill') return 'Fix Mistakes';
  if (task.actionType === 'booster_quiz') return 'Start 15 Qs';
  return 'Start';
}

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

  const [selectedDay, setSelectedDay] = useState<1 | 2 | 3 | 4>(1);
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

  const [aiPlan, setAiPlan] = useState<AiRecoveryPlanResult | null>(() =>
    getCachedAiRecoveryPlan(track, latestAttempt)
  );
  const [planLoading, setPlanLoading] = useState(false);

  const loadAiPlan = async (forceRefresh = false) => {
    if (!latestAttempt) return;
    setPlanLoading(true);
    try {
      const res = await fetchAiRecoveryPlan({
        track,
        attempt: latestAttempt,
        mistakes,
        nextExamTitle: nextExam?.title,
        forceRefresh,
      });
      setAiPlan(res);
    } finally {
      setPlanLoading(false);
    }
  };

  useEffect(() => {
    if (!latestAttempt) {
      setAiPlan(null);
      return;
    }
    const cached = getCachedAiRecoveryPlan(track, latestAttempt);
    if (cached) {
      setAiPlan(cached);
      return;
    }
    void loadAiPlan(false);
  }, [track, latestAttempt?.examId, latestAttempt?.score, latestAttempt?.wrongCount]);

  const resolvedPlan = useMemo(() => {
    if (!latestAttempt) return null;
    return aiPlan ?? buildRealFallbackPlan(track, latestAttempt, mistakes, nextExam?.title);
  }, [aiPlan, track, latestAttempt, mistakes, nextExam?.title]);

  const planDays = resolvedPlan?.days ?? [];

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

          {/* Real AI Mentor Diagnosis & Weak Topics (from actual exam report) */}
          {resolvedPlan && (
            <section className="p-4 rounded-2xl bg-white dark:bg-[#131722] border border-slate-200/80 dark:border-white/[0.07] space-y-3">
              <div className="flex items-center justify-between gap-2">
                <div className="flex items-center gap-2 min-w-0">
                  <span className="w-6 h-6 rounded-lg bg-blue-500/10 text-blue-600 dark:text-blue-400 flex items-center justify-center shrink-0">
                    <Sparkles className="w-3.5 h-3.5" />
                  </span>
                  <span className="font-display font-bold text-xs text-slate-900 dark:text-white truncate">
                    AI Teacher Diagnosis
                  </span>
                  <span
                    className={`px-2 py-0.5 rounded-full text-[10px] font-semibold shrink-0 ${
                      planLoading
                        ? 'bg-amber-500/10 text-amber-600 dark:text-amber-400'
                        : resolvedPlan.isLiveAi
                          ? 'bg-emerald-500/10 text-emerald-600 dark:text-emerald-400'
                          : 'bg-slate-100 dark:bg-white/[0.06] text-slate-500 dark:text-slate-400'
                    }`}
                  >
                    {planLoading
                      ? 'Analyzing report...'
                      : resolvedPlan.isLiveAi
                        ? 'Live AI Mentor'
                        : 'Report Analysis'}
                  </span>
                </div>

                <button
                  type="button"
                  disabled={planLoading}
                  onClick={() => void loadAiPlan(true)}
                  title="Re-analyze real exam report with AI"
                  aria-label="Re-analyze exam report"
                  className="p-1.5 rounded-lg text-slate-400 hover:text-blue-600 dark:hover:text-blue-400 hover:bg-slate-100 dark:hover:bg-white/[0.06] disabled:opacity-40 transition-colors shrink-0"
                >
                  <RefreshCw className={`w-3.5 h-3.5 ${planLoading ? 'animate-spin' : ''}`} />
                </button>
              </div>

              {planLoading && !aiPlan ? (
                <div className="flex items-center gap-2.5 py-2 text-xs text-slate-500 dark:text-slate-400">
                  <span className="w-4 h-4 rounded-full border-2 border-blue-600 border-t-transparent animate-spin shrink-0" />
                  <span>
                    Analyzing your {latestAttempt.examTitle} report &amp; exact mistakes...
                  </span>
                </div>
              ) : (
                <>
                  <p className="text-xs leading-relaxed text-slate-700 dark:text-slate-200">
                    {resolvedPlan.teacherSummary}
                  </p>

                  {resolvedPlan.weakTopics.length > 0 && (
                    <div className="space-y-1.5 pt-1">
                      <div className="text-[10px] font-bold uppercase tracking-wider text-slate-400 dark:text-slate-500">
                        Detected Weak Topics
                      </div>
                      <div className="flex flex-wrap gap-1.5">
                        {resolvedPlan.weakTopics.map((topic) => (
                          <span
                            key={topic}
                            className="px-2.5 py-1 rounded-lg bg-amber-500/10 border border-amber-500/20 text-[11px] font-medium text-amber-700 dark:text-amber-300"
                          >
                            {topic}
                          </span>
                        ))}
                      </div>
                    </div>
                  )}
                </>
              )}
            </section>
          )}

          {/* Clean 3-Day + Mock Segmented Switcher */}
          <div className="p-1 rounded-xl bg-slate-200/70 dark:bg-[#131722] border border-slate-200/80 dark:border-white/[0.06] grid grid-cols-4 gap-1">
            {planDays.map((day) => {
              const active = selectedDay === day.day;
              const isDayDone =
                day.tasks.length > 0 &&
                day.tasks.every((t) => completedTaskIds.includes(t.id));
              return (
                <button
                  key={day.day}
                  type="button"
                  onClick={() => setSelectedDay(day.day)}
                  className={`py-2 px-1.5 rounded-lg text-xs font-semibold transition-all flex items-center justify-center gap-1 ${
                    active
                      ? 'bg-white dark:bg-[#1E2433] text-slate-900 dark:text-white shadow-sm'
                      : 'text-slate-500 dark:text-slate-400 hover:text-slate-800 dark:hover:text-slate-200'
                  }`}
                >
                  <span>{day.day === 4 ? 'Mock' : `Day ${day.day}`}</span>
                  {isDayDone && (
                    <Check className="w-3 h-3 text-emerald-500 shrink-0" />
                  )}
                </button>
              );
            })}
          </div>

          {/* Active Day Plan Panel */}
          {(() => {
            const activeDay =
              planDays.find((d) => d.day === selectedDay) ?? planDays[0];
            if (!activeDay) return null;
            const dayDone = activeDay.tasks.filter((t) =>
              completedTaskIds.includes(t.id)
            ).length;
            const dayTotalMin = activeDay.tasks.reduce(
              (acc, t) => acc + t.durationMin,
              0
            );
            const isMockDay = activeDay.day === 4 || activeDay.tasks.length === 0;

            return (
              <div className="rounded-2xl bg-white dark:bg-[#131722] border border-slate-200/80 dark:border-white/[0.07] p-4 space-y-4">
                {/* 1-Line Goal Header */}
                <div className="flex items-start justify-between gap-2 pb-3 border-b border-slate-100 dark:border-white/[0.06]">
                  <div className="min-w-0">
                    <div className="flex items-center gap-2">
                      <span className="text-[10px] font-bold uppercase tracking-wider text-blue-600 dark:text-blue-400">
                        {activeDay.label}
                      </span>
                      {!isMockDay && (
                        <span className="text-[10px] font-mono text-slate-400 dark:text-slate-500">
                          · ~{dayTotalMin} mins
                        </span>
                      )}
                    </div>
                    <h3 className="font-display font-bold text-sm text-slate-900 dark:text-white mt-1 leading-snug">
                      {activeDay.headline}
                    </h3>
                    <p className="text-xs text-slate-500 dark:text-slate-400 mt-0.5 leading-relaxed">
                      {activeDay.focusSummary}
                    </p>
                  </div>

                  {!isMockDay && (
                    <span className="shrink-0 px-2.5 py-1 rounded-full bg-slate-100 dark:bg-white/[0.06] text-[11px] font-mono font-bold text-slate-800 dark:text-slate-200 tabular-nums">
                      {dayDone}/{activeDay.tasks.length}
                    </span>
                  )}
                </div>

                {!isMockDay && activeDay.topicsToRevise && activeDay.topicsToRevise.length > 0 && (
                  <div className="p-3 rounded-xl bg-blue-500/[0.06] border border-blue-500/15 space-y-1.5">
                    <div className="text-[10px] font-bold uppercase tracking-wider text-blue-600 dark:text-blue-400">
                      Topics to Study on Day {activeDay.day}
                    </div>
                    <div className="flex flex-wrap gap-1.5">
                      {activeDay.topicsToRevise.map((t) => (
                        <span
                          key={t}
                          className="px-2 py-0.5 rounded-md bg-white dark:bg-[#131722] border border-blue-500/20 text-[11px] font-medium text-slate-800 dark:text-slate-200"
                        >
                          {t}
                        </span>
                      ))}
                    </div>
                  </div>
                )}

                {isMockDay ? (
                  nextExam && onStartNextExam ? (
                    <button
                      type="button"
                      onClick={() => onStartNextExam(nextExam)}
                      className="w-full py-3 px-4 rounded-xl bg-accent hover:bg-accent-hover text-white font-display font-bold text-xs inline-flex items-center justify-center gap-2 shadow-sm active:scale-[0.99] transition-all"
                    >
                      <Award className="w-4 h-4 shrink-0" />
                      <span className="truncate">Enter {nextExam.title}</span>
                      <ArrowRight className="w-4 h-4 shrink-0" />
                    </button>
                  ) : (
                    <div className="text-xs text-slate-500 dark:text-slate-400">
                      Complete Days 1–3, then take your next Live Mock Exam from the Exams tab.
                    </div>
                  )
                ) : (
                  <div className="space-y-3">
                    {activeDay.tasks.map((task, tIdx) => {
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
                                ? 'bg-emerald-500/[0.05] border-emerald-500/25'
                                : 'bg-slate-50 dark:bg-white/[0.02] border-slate-200/80 dark:border-white/[0.06]'
                            }`}
                          >
                            {/* Step Badge + Clear Actionable Title */}
                            <div className="flex items-start gap-3">
                              <button
                                type="button"
                                onClick={() => onToggleTask(task.id)}
                                aria-label={`Mark Step ${tIdx + 1} complete`}
                                title="Mark complete"
                                className={`w-6 h-6 rounded-full flex items-center justify-center shrink-0 mt-0.5 font-mono text-[11px] font-bold transition-colors ${
                                  done
                                    ? 'bg-emerald-500 text-white'
                                    : 'bg-blue-600/10 text-blue-600 dark:bg-blue-500/15 dark:text-blue-400 border border-blue-500/20'
                                }`}
                              >
                                {done ? <Check className="w-3.5 h-3.5" /> : tIdx + 1}
                              </button>

                              <div className="flex-1 min-w-0 space-y-1">
                                <div className="flex items-center justify-between gap-2">
                                  <span className="text-[10px] font-semibold uppercase tracking-wider text-slate-400 dark:text-slate-500">
                                    {task.tag} · {task.durationMin}m
                                  </span>
                                  {done && (
                                    <span className="text-[10px] font-bold text-emerald-600 dark:text-emerald-400">
                                      Done
                                    </span>
                                  )}
                                </div>
                                <div
                                  className={`text-xs font-bold leading-snug ${
                                    done
                                      ? 'line-through text-slate-400 dark:text-slate-500'
                                      : 'text-slate-900 dark:text-white'
                                  }`}
                                >
                                  {task.title}
                                </div>
                                <p className="text-[11px] text-slate-500 dark:text-slate-400 leading-relaxed">
                                  {task.subtitle}
                                </p>
                              </div>
                            </div>

                            {/* Action Buttons */}
                            <div className="pt-2 border-t border-slate-200/60 dark:border-white/[0.05] flex items-center justify-end gap-2">
                              {hasChapterNotes && (
                                <button
                                  type="button"
                                  onClick={() => void handleToggleAiNotes(task)}
                                  className={`inline-flex items-center gap-1.5 px-3 py-1.5 rounded-xl border text-[11px] font-semibold transition-all whitespace-nowrap ${
                                    isNotesOpen
                                      ? 'bg-slate-900 dark:bg-white text-white dark:text-slate-900 border-transparent'
                                      : 'bg-white dark:bg-[#131722] border-slate-200 dark:border-white/[0.12] text-slate-700 dark:text-slate-200 hover:border-slate-400'
                                  }`}
                                >
                                  <BookOpen className="w-3.5 h-3.5 shrink-0" />
                                  <span>AI Notes</span>
                                </button>
                              )}

                              <button
                                type="button"
                                onClick={() => onExecuteTask(task)}
                                className={`inline-flex items-center gap-1 px-3.5 py-1.5 rounded-xl text-[11px] font-bold active:scale-95 transition-all whitespace-nowrap ${
                                  done
                                    ? 'bg-slate-200/80 dark:bg-white/[0.08] text-slate-800 dark:text-slate-200'
                                    : 'bg-accent hover:bg-accent-hover text-white shadow-sm'
                                }`}
                              >
                                <span>{getTaskActionLabel(task, done)}</span>
                                <ArrowRight className="w-3.5 h-3.5 shrink-0" />
                              </button>
                            </div>
                          </div>

                          {/* Inline AI 2-Min NCERT Cheat-Sheet */}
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
            );
          })()}

          {/* Compact Error Diagnostics Breakdown (Below Today's Actionable Steps) */}
          <section className="p-4 rounded-2xl bg-white dark:bg-[#131722] border border-slate-200/80 dark:border-white/[0.07] space-y-3">
            <div className="flex items-center justify-between gap-2">
              <h3 className="font-display font-bold text-xs uppercase tracking-wider text-slate-400 dark:text-slate-500 flex items-center gap-1.5">
                <ShieldCheck className="w-3.5 h-3.5 text-accent shrink-0" />
                <span>Error Diagnostics ({track})</span>
              </h3>
              <span className="text-[11px] font-mono font-semibold text-slate-500 tabular-nums">
                {trackMistakes.length} saved
              </span>
            </div>

            <div className="grid grid-cols-2 gap-2">
              {[
                { label: 'Weak Concept', count: reasonCounts['Weak Concept'], num: 'text-rose-500' },
                { label: 'Forgot Formula', count: reasonCounts['Forgot Formula'], num: 'text-amber-500' },
                { label: 'Silly Mistake', count: reasonCounts['Silly Mistake'], num: 'text-sky-500' },
                { label: 'Time Pressure', count: reasonCounts['Time Pressure'], num: 'text-violet-500' },
              ].map((item) => (
                <div
                  key={item.label}
                  className="p-2.5 rounded-xl bg-slate-50 dark:bg-white/[0.03] flex items-center justify-between gap-2"
                >
                  <span className="text-[11px] text-slate-600 dark:text-slate-300 font-medium">
                    {item.label}
                  </span>
                  <span className={`font-mono text-sm font-bold tabular-nums ${item.num}`}>
                    {item.count}
                  </span>
                </div>
              ))}
            </div>

            {untaggedMistakesCount > 0 && (
              <p className="text-[11px] text-slate-400 dark:text-slate-500">
                {untaggedMistakesCount} saved {untaggedMistakesCount === 1 ? 'mistake' : 'mistakes'} untagged — tag reasons during practice to refine this.
              </p>
            )}
          </section>
        </>
      )}
    </div>
  );
};
