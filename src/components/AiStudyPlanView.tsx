import React, { useMemo, useState } from 'react';
import {
  ArrowRight,
  BookOpen,
  Check,
  Clock,
  Play,
  Sparkles,
  TrendingUp,
  X,
} from 'lucide-react';
import {
  formatIndianNumber,
  generateThreeDayPlan,
  predictRank,
} from '../data/rankPredictor';
import { ExamAttempt, ExamTrack, MistakeEntry, StudyTask } from '../types';

interface AiStudyPlanViewProps {
  track: ExamTrack;
  latestAttempt: ExamAttempt | undefined;
  mistakes: Record<string, MistakeEntry>;
  completedTaskIds: string[];
  onToggleTask: (taskId: string) => void;
  onExecuteTask: (task: StudyTask) => void;
}

const NCERT_NOTES_PREVIEW: Record<string, { title: string; bullets: string[] }> = {
  'neet-phy-elec': {
    title: 'Electrostatics & Gauss Law — 2-Min Hinglish Revision',
    bullets: [
      'Hollow spherical shell ke andar Electric Field E = 0 hota hai, lekin Potential V = kQ/R (constant) rehta hai.',
      'Solid non-conducting sphere ke andar E = kQr/R³ (r ke proportional) hota hai.',
      'Series capacitors mein charge Q same, voltage bat-ta hai (1/C_eq = 1/C₁ + 1/C₂).',
    ],
  },
  'neet-chem-bond': {
    title: 'Chemical Bonding & MOT — High-Yield NCERT Traps',
    bullets: [
      'O₂ (16 e⁻) aur B₂ (10 e⁻) PARAMAGNETIC hote hain; C₂ (12 e⁻, BO = 2) DIAMAGNETIC hai!',
      '14 e⁻ (N₂, CO, NO⁺, CN⁻) ka Bond Order 3.0 hota hai. Har ±1 electron par BO 0.5 kam hota hai.',
      'Hybridisation formula: H = ½ [Valence e⁻ + Monovalent atoms − Charge].',
    ],
  },
  'jee-chem-coord': {
    title: 'Coordination Compounds CFSE & Magnetism',
    bullets: [
      'Strong ligands (CN⁻, CO, en) d-electrons ki pairing karate hain (Δ₀ > P).',
      'CFSE = [−0.4 × n(t₂g) + 0.6 × n(eg)]Δ₀ + extra pairs × P (+P mat bhoolna!).',
      '[Ni(CN)₄]²⁻ dsp² square planar hai (diamagnetic), jabki [NiCl₄]²⁻ sp³ tetrahedral hai (n=2 unpaired).',
    ],
  },
};

export const AiStudyPlanView: React.FC<AiStudyPlanViewProps> = ({
  track,
  latestAttempt,
  mistakes,
  completedTaskIds,
  onToggleTask,
  onExecuteTask,
}) => {
  const [notesModal, setNotesModal] = useState<{ title: string; bullets: string[] } | null>(
    null
  );

  const hasAttempt = Boolean(latestAttempt);
  const planDays = useMemo(
    () => generateThreeDayPlan(track, latestAttempt, mistakes),
    [track, latestAttempt, mistakes]
  );

  const allTasks = planDays.flatMap((d) => d.tasks);
  const doneCount = allTasks.filter((t) => completedTaskIds.includes(t.id)).length;
  const pct = allTasks.length ? Math.round((doneCount / allTasks.length) * 100) : 0;

  const baseScore = latestAttempt ? latestAttempt.score : 0;
  const rankData = hasAttempt ? predictRank(track, baseScore) : null;

  const reasonCounts = useMemo(() => {
    const counts = {
      'Silly Mistake': 0,
      'Forgot Formula': 0,
      'Weak Concept': 0,
      'Time Pressure': 0,
    };
    Object.values(mistakes)
      .filter((m) =>
        track === 'NEET' ? m.chapterId.startsWith('neet-') : m.chapterId.startsWith('jee-')
      )
      .forEach((m) => {
        if (m.reason && m.reason in counts) {
          counts[m.reason]++;
        }
      });
    return counts;
  }, [mistakes]);

  const handleTaskButton = (task: StudyTask) => {
    if (task.actionType === 'concept_sheet') {
      const sheet =
        (task.chapterId && NCERT_NOTES_PREVIEW[task.chapterId]) ||
        (track === 'NEET'
          ? NCERT_NOTES_PREVIEW['neet-chem-bond']
          : NCERT_NOTES_PREVIEW['jee-chem-coord']);
      setNotesModal(sheet);
    } else {
      onExecuteTask(task);
    }
  };

  return (
    <div className="space-y-3.5">
      {/* Projected Score Jump Banner */}
      <div className="p-4 rounded-2xl bg-white dark:bg-[#14181F] border border-slate-200/80 dark:border-slate-800/80 shadow-sm space-y-3">
        <div className="flex flex-col gap-2">
          <div>
            <span className="inline-flex items-center gap-1.5 text-[10px] font-bold text-accent uppercase tracking-wide">
              <Sparkles className="w-3 h-3" /> 3-Day Exam Gap Plan
            </span>
            <h1 className="font-display text-base font-bold text-[#0F172A] dark:text-white mt-0.5">
              Target Weakness Recovery
            </h1>
            <p className="text-[11px] text-[#64748B] mt-0.5">
              AI maps mistakes from your live tests to boost next rank.
            </p>
          </div>

          {hasAttempt && rankData ? (
            <div className="p-2.5 rounded-xl bg-accent-soft border border-accent">
              <div className="text-[10px] font-bold text-accent flex items-center gap-1">
                <TrendingUp className="w-3 h-3" /> Projected Jump
              </div>
              <div className="font-mono text-sm font-bold text-accent tabular-nums">
                {baseScore} ➔ {rankData.projectedScoreAfterSprint}{' '}
                <span className="text-[10px] font-normal">
                  (~{formatIndianNumber(rankData.projectedRankAfterSprint)})
                </span>
              </div>
            </div>
          ) : (
            <div className="p-2.5 rounded-xl bg-slate-50 dark:bg-[#0B0D10] border border-slate-200/60 dark:border-slate-800/60 text-[11px] font-mono text-[#64748B]">
              Status: <span className="text-accent font-semibold">Ready for Exam #1</span>
            </div>
          )}
        </div>

        {/* Checklist Progress */}
        <div>
          <div className="flex items-center justify-between text-[11px] font-mono text-[#64748B] mb-1 tabular-nums">
            <span>Progress: {doneCount}/{allTasks.length}</span>
            <span>{pct}%</span>
          </div>
          <div className="h-1.5 w-full rounded-full bg-slate-100 dark:bg-slate-800 overflow-hidden">
            <div
              className="h-full bg-accent transition-all duration-300"
              style={{ width: `${pct}%` }}
            />
          </div>
        </div>
      </div>

      {/* Mistake Diagnostics Breakdown */}
      <div className="p-4 sm:p-5 rounded-2xl bg-white dark:bg-[#14181F] border border-[#E5E7EB] dark:border-[#222834]">
        <h3 className="font-display font-semibold text-sm mb-3">
          Error Diagnostics Breakdown (Negative Marks Control)
        </h3>

        <div className="grid grid-cols-2 sm:grid-cols-4 gap-3">
          {[
            {
              label: 'Weak Concept',
              count: reasonCounts['Weak Concept'],
              color: 'text-rose-500',
              bg: 'bg-rose-500/10',
            },
            {
              label: 'Forgot Formula',
              count: reasonCounts['Forgot Formula'],
              color: 'text-amber-500',
              bg: 'bg-amber-500/10',
            },
            {
              label: 'Silly Mistake',
              count: reasonCounts['Silly Mistake'],
              color: 'text-sky-500',
              bg: 'bg-sky-500/10',
            },
            {
              label: 'Time Pressure',
              count: reasonCounts['Time Pressure'],
              color: 'text-indigo-500',
              bg: 'bg-indigo-500/10',
            },
          ].map((item) => (
            <div
              key={item.label}
              className="p-3 rounded-xl bg-[#FAFAFB] dark:bg-[#0B0D10] border border-[#E5E7EB] dark:border-[#222834]"
            >
              <div className="text-[11px] text-[#64748B] font-medium">{item.label}</div>
              <div className="mt-1 flex items-baseline gap-1.5">
                <span className={`font-mono text-lg font-bold tabular-nums ${item.color}`}>
                  {item.count}
                </span>
                <span className="text-[10px] text-[#64748B]">mistakes</span>
              </div>
            </div>
          ))}
        </div>
      </div>

      {/* 3-Day Sequential Roadmap Cards */}
      <div className="space-y-4">
        {planDays.map((day) => {
          const dayDone = day.tasks.filter((t) => completedTaskIds.includes(t.id)).length;
          const isDayComplete = dayDone === day.tasks.length;

          return (
            <div
              key={day.day}
              className="p-5 sm:p-6 rounded-2xl bg-white dark:bg-[#14181F] border border-[#E5E7EB] dark:border-[#222834] space-y-4"
            >
              <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-2 border-b border-[#E5E7EB] dark:border-[#222834] pb-3">
                <div>
                  <div className="inline-flex items-center gap-2 text-xs font-mono font-semibold text-accent">
                    <span>{day.label}</span>
                    <span>·</span>
                    <span className="text-[#64748B] font-normal">{day.headline}</span>
                  </div>
                  <p className="text-xs text-[#64748B] mt-1">{day.focusSummary}</p>
                </div>

                <div className="shrink-0 text-xs font-mono text-[#64748B] tabular-nums">
                  {dayDone}/{day.tasks.length} Completed
                </div>
              </div>

              {/* Tasks List */}
              <div className="space-y-2.5">
                {day.tasks.map((task) => {
                  const done = completedTaskIds.includes(task.id);

                  return (
                    <div
                      key={task.id}
                      className={`p-3.5 rounded-xl border transition-colors flex items-center justify-between gap-3 ${
                        done
                          ? 'bg-emerald-500/5 border-emerald-500/20 text-[#64748B]'
                          : 'bg-[#FAFAFB] dark:bg-[#0B0D10] border-[#E5E7EB] dark:border-[#222834]'
                      }`}
                    >
                      <div className="flex items-start gap-3 min-w-0">
                        <button
                          type="button"
                          onClick={() => onToggleTask(task.id)}
                          aria-label="Toggle task"
                          className={`w-5 h-5 rounded-md border flex items-center justify-center shrink-0 mt-0.5 transition-colors ${
                            done
                              ? 'bg-emerald-500 border-emerald-500 text-white'
                              : 'border-[#E5E7EB] dark:border-[#222834] bg-white dark:bg-[#14181F]'
                          }`}
                        >
                          {done && <Check className="w-3.5 h-3.5" />}
                        </button>

                        <div className="min-w-0">
                          <div className="flex items-center gap-2 flex-wrap">
                            <span
                              className={`text-xs font-semibold ${
                                done ? 'line-through text-[#64748B]' : ''
                              }`}
                            >
                              {task.title}
                            </span>
                            <span className="text-[10px] font-mono px-1.5 py-0.5 rounded bg-white dark:bg-[#14181F] border border-[#E5E7EB] dark:border-[#222834]">
                              {task.tag}
                            </span>
                          </div>
                          <p className="text-[11px] text-[#64748B] mt-0.5 truncate">
                            {task.subtitle}
                          </p>
                        </div>
                      </div>

                      <div className="shrink-0 flex items-center gap-2">
                        <span className="hidden sm:inline-flex items-center gap-1 text-[11px] font-mono text-[#64748B]">
                          <Clock className="w-3 h-3" /> {task.durationMin}m
                        </span>

                        <button
                          type="button"
                          onClick={() => handleTaskButton(task)}
                          className="px-3 py-1.5 rounded-lg bg-accent-soft border border-accent text-accent text-xs font-semibold hover:bg-accent hover:text-white transition-colors"
                        >
                          {task.actionType === 'concept_sheet' ? 'Open Notes' : 'Solve Drill'}
                        </button>
                      </div>
                    </div>
                  );
                })}
              </div>
            </div>
          );
        })}
      </div>

      {/* NCERT Concept Sheet Modal */}
      {notesModal && (
        <div className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-black/60 backdrop-blur-sm">
          <div className="w-full max-w-lg rounded-2xl bg-white dark:bg-[#14181F] border border-[#E5E7EB] dark:border-[#222834] p-6 space-y-4 shadow-xl">
            <div className="flex items-center justify-between">
              <div className="flex items-center gap-2 text-accent">
                <BookOpen className="w-4 h-4" />
                <span className="text-xs font-semibold uppercase tracking-wider">
                  2-Min NCERT Sheet
                </span>
              </div>
              <button
                type="button"
                onClick={() => setNotesModal(null)}
                className="text-[#64748B] hover:text-[#0F172A] dark:hover:text-white"
              >
                <X className="w-5 h-5" />
              </button>
            </div>

            <h3 className="font-display font-bold text-base">{notesModal.title}</h3>

            <div className="space-y-2.5 text-xs text-[#0F172A] dark:text-[#E2E8F0] leading-relaxed">
              {notesModal.bullets.map((b, i) => (
                <div key={i} className="flex items-start gap-2">
                  <span className="text-accent font-bold mt-0.5">•</span>
                  <span>{b}</span>
                </div>
              ))}
            </div>

            <button
              type="button"
              onClick={() => setNotesModal(null)}
              className="w-full py-2.5 rounded-xl bg-accent text-white text-xs font-semibold"
            >
              Got it, Continue Practice
            </button>
          </div>
        </div>
      )}
    </div>
  );
};
