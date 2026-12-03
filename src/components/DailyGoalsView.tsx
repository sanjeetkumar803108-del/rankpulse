import React, { useMemo, useState } from 'react';
import {
  ArrowLeft,
  CheckCircle2,
  Pencil,
  Play,
  Plus,
  TrendingUp,
  X,
} from 'lucide-react';
import { DailyGoalsConfig, DailyProgressStat } from '../types';
import { useBackHandler } from '../lib/backNavigation';

interface DailyGoalsViewProps {
  dailyProgress: Record<string, DailyProgressStat>;
  dailyGoals: DailyGoalsConfig;
  onUpdateGoals: (updates: Partial<DailyGoalsConfig>) => void;
  onStartPractice: () => void;
  onStartTest: () => void;
  onBack: () => void;
}

function getLocalDateKey(date = new Date()): string {
  const y = date.getFullYear();
  const m = String(date.getMonth() + 1).padStart(2, '0');
  const d = String(date.getDate()).padStart(2, '0');
  return `${y}-${m}-${d}`;
}

export const DailyGoalsView: React.FC<DailyGoalsViewProps> = ({
  dailyProgress,
  dailyGoals,
  onUpdateGoals,
  onStartPractice,
  onStartTest,
  onBack,
}) => {
  const [editingType, setEditingType] = useState<'pyq' | 'test' | null>(null);
  const [draftValue, setDraftValue] = useState('');

  useBackHandler(
    true,
    () => {
      if (editingType) {
        setEditingType(null);
        return true;
      }
      onBack();
      return true;
    },
    20
  );

  const todayKey = getLocalDateKey();
  const todayLabel = useMemo(
    () =>
      new Date().toLocaleDateString('en-IN', {
        weekday: 'long',
        day: 'numeric',
        month: 'short',
      }),
    []
  );

  const todayStat = dailyProgress[todayKey];
  const todayCorrect = todayStat?.correct ?? 0;
  const todayWrong = todayStat?.wrong ?? 0;
  const todayPyqs = todayCorrect + todayWrong;
  const todayTests = todayStat?.testsTaken ?? 0;

  const pyqTarget = Math.max(0, dailyGoals.pyqTarget || 0);
  const testTarget = Math.max(0, dailyGoals.testTarget || 0);

  const pyqPct = pyqTarget > 0 ? Math.min(100, Math.round((todayPyqs / pyqTarget) * 100)) : 0;
  const testPct = testTarget > 0 ? Math.min(100, Math.round((todayTests / testTarget) * 100)) : 0;

  let overallPct = 0;
  if (pyqTarget > 0 && testTarget > 0) {
    const pyqRatio = Math.min(1, todayPyqs / pyqTarget);
    const testRatio = Math.min(1, todayTests / testTarget);
    overallPct = Math.round(((pyqRatio + testRatio) / 2) * 100);
  } else if (pyqTarget > 0) {
    overallPct = pyqPct;
  } else if (testTarget > 0) {
    overallPct = testPct;
  }

  const hasAnyTarget = pyqTarget > 0 || testTarget > 0;

  const heroSubtitle = !hasAnyTarget
    ? 'Set daily targets to start tracking'
    : overallPct >= 100
      ? 'All daily targets completed today!'
      : `${todayPyqs}${pyqTarget > 0 ? `/${pyqTarget}` : ''} PYQs · ${todayTests}${
          testTarget > 0 ? `/${testTarget}` : ''
        } Tests today`;

  const ringRadius = 34;
  const ringCircumference = 2 * Math.PI * ringRadius;
  const ringOffset = ringCircumference - (overallPct / 100) * ringCircumference;

  const openEditor = (type: 'pyq' | 'test') => {
    const current = type === 'pyq' ? pyqTarget : testTarget;
    setDraftValue(current > 0 ? String(current) : type === 'pyq' ? '30' : '1');
    setEditingType(type);
  };

  const handleSaveTarget = (e: React.FormEvent) => {
    e.preventDefault();
    if (!editingType) return;
    const parsed = Math.max(1, Math.min(editingType === 'pyq' ? 500 : 20, Math.round(Number(draftValue) || 0)));
    if (editingType === 'pyq') {
      onUpdateGoals({ pyqTarget: parsed });
    } else {
      onUpdateGoals({ testTarget: parsed });
    }
    setEditingType(null);
  };

  const handleClearTarget = () => {
    if (!editingType) return;
    if (editingType === 'pyq') {
      onUpdateGoals({ pyqTarget: 0 });
    } else {
      onUpdateGoals({ testTarget: 0 });
    }
    setEditingType(null);
  };

  const presets = editingType === 'pyq' ? [10, 25, 50, 75, 100] : [1, 2, 3, 5];

  return (
    <div className="space-y-4 pb-10">
      {/* Header */}
      <div className="flex items-center gap-3 pt-1">
        <button
          type="button"
          onClick={onBack}
          className="p-2 rounded-full hover:bg-slate-200/60 dark:hover:bg-white/10 transition-colors"
          aria-label="Back"
        >
          <ArrowLeft className="w-5 h-5" />
        </button>
        <h1 className="font-display text-lg font-bold">Daily Goals</h1>
      </div>

      {/* Today's Progress Hero Banner Card */}
      <div
        className="rounded-2xl p-5 text-white relative overflow-hidden shadow-md border border-white/10"
        style={{
          backgroundColor: '#0B2259',
          backgroundImage:
            'radial-gradient(circle at 96% 94%, rgba(194, 112, 48, 0.62) 0%, rgba(194, 112, 48, 0.18) 28%, rgba(11, 34, 89, 0) 58%), linear-gradient(155deg, #0D2766 0%, #091B48 65%, #0E1D45 100%)',
        }}
      >
        <div className="flex items-center gap-4">
          {/* Circular Ring */}
          <div className="relative w-[84px] h-[84px] shrink-0 flex items-center justify-center">
            <svg className="w-full h-full -rotate-90" viewBox="0 0 84 84">
              <circle
                cx="42"
                cy="42"
                r={ringRadius}
                fill="none"
                stroke="rgba(255,255,255,0.22)"
                strokeWidth="7"
              />
              {overallPct > 0 && (
                <circle
                  cx="42"
                  cy="42"
                  r={ringRadius}
                  fill="none"
                  stroke={overallPct >= 100 ? '#34D399' : '#60A5FA'}
                  strokeWidth="7"
                  strokeLinecap="round"
                  strokeDasharray={ringCircumference}
                  strokeDashoffset={ringOffset}
                  className="transition-all duration-500"
                />
              )}
            </svg>
            <span className="absolute font-mono text-base font-bold text-white tabular-nums">
              {overallPct}%
            </span>
          </div>

          <div className="min-w-0 flex-1">
            <h2 className="font-display font-bold text-lg leading-tight text-white">
              Today&apos;s Progress
            </h2>
            <p className="text-[13px] text-[#DCE4F5] mt-1 leading-snug">{heroSubtitle}</p>
            <p className="text-xs text-[#9DB4E3] mt-2 font-medium">{todayLabel}</p>
          </div>
        </div>
      </div>

      {/* Card 1: PYQ Goal */}
      <div className="rounded-2xl bg-white dark:bg-[#161922] border border-slate-200 dark:border-white/[0.08] p-4 space-y-4">
        <div className="flex items-start gap-3.5">
          <div className="w-11 h-11 rounded-xl bg-blue-500/15 text-blue-500 dark:text-[#3B82F6] flex items-center justify-center shrink-0 mt-0.5">
            <CheckCircle2 className="w-5 h-5" />
          </div>
          <div className="flex-1 min-w-0">
            <div className="flex items-center justify-between gap-2">
              <h3 className="font-display font-bold text-base text-[#0F172A] dark:text-white">
                PYQ
              </h3>
              <button
                type="button"
                onClick={() => openEditor('pyq')}
                className="p-1.5 rounded-lg text-blue-500 dark:text-[#3B82F6] hover:bg-blue-500/10 transition-colors"
                aria-label="Edit PYQ target"
              >
                <Pencil className="w-4 h-4" />
              </button>
            </div>
            <p className="text-xs text-[#64748B] dark:text-[#94A3B8] mt-1 leading-relaxed">
              Attempted previous year questions in any mode (test or practice)
            </p>
          </div>
        </div>

        {pyqTarget === 0 ? (
          <button
            type="button"
            onClick={() => openEditor('pyq')}
            className="w-full py-3 px-4 rounded-xl bg-blue-50 dark:bg-[#142038] hover:bg-blue-100 dark:hover:bg-[#192846] text-blue-600 dark:text-[#3B82F6] text-[13px] font-semibold flex items-center justify-center gap-2 transition-colors"
          >
            <Plus className="w-4 h-4 shrink-0" />
            <span>Set a daily target to start tracking</span>
          </button>
        ) : (
          <div className="space-y-2.5 pt-0.5">
            <div className="flex items-center justify-between text-xs">
              <span className="font-semibold text-[#0F172A] dark:text-slate-200 font-mono tabular-nums">
                {todayPyqs} / {pyqTarget} PYQs solved
              </span>
              <span className="font-mono font-bold text-blue-500 dark:text-[#3B82F6] tabular-nums">
                {pyqPct}%
              </span>
            </div>
            <div className="h-2 w-full rounded-full bg-slate-100 dark:bg-white/10 overflow-hidden">
              <div
                className="h-full rounded-full bg-blue-500 transition-all duration-500"
                style={{ width: `${pyqPct}%` }}
              />
            </div>
            <div className="flex items-center justify-between pt-1">
              <span className="text-[11px] text-[#64748B] dark:text-[#94A3B8] font-mono">
                Correct: {todayCorrect} · Wrong: {todayWrong}
              </span>
              {pyqPct >= 100 ? (
                <span className="px-2.5 py-1 rounded-lg bg-emerald-500/15 text-emerald-500 text-[11px] font-bold inline-flex items-center gap-1">
                  <CheckCircle2 className="w-3.5 h-3.5" />
                  Target Reached
                </span>
              ) : (
                <button
                  type="button"
                  onClick={onStartPractice}
                  className="px-3 py-1.5 rounded-lg bg-blue-500/15 hover:bg-blue-500/25 text-blue-600 dark:text-[#60A5FA] text-[11px] font-bold inline-flex items-center gap-1.5 transition-colors"
                >
                  <Play className="w-3 h-3 fill-current" />
                  <span>Practice Now</span>
                </button>
              )}
            </div>
          </div>
        )}
      </div>

      {/* Card 2: PYQ Test Goal */}
      <div className="rounded-2xl bg-white dark:bg-[#161922] border border-slate-200 dark:border-white/[0.08] p-4 space-y-4">
        <div className="flex items-start gap-3.5">
          <div className="w-11 h-11 rounded-xl bg-emerald-500/15 text-emerald-500 dark:text-[#22C55E] flex items-center justify-center shrink-0 mt-0.5">
            <TrendingUp className="w-5 h-5" />
          </div>
          <div className="flex-1 min-w-0">
            <div className="flex items-center justify-between gap-2">
              <h3 className="font-display font-bold text-base text-[#0F172A] dark:text-white">
                PYQ Test
              </h3>
              <button
                type="button"
                onClick={() => openEditor('test')}
                className="p-1.5 rounded-lg text-emerald-500 dark:text-[#22C55E] hover:bg-emerald-500/10 transition-colors"
                aria-label="Edit PYQ Test target"
              >
                <Pencil className="w-4 h-4" />
              </button>
            </div>
            <p className="text-xs text-[#64748B] dark:text-[#94A3B8] mt-1 leading-relaxed">
              Test taken based on previous year questions
            </p>
          </div>
        </div>

        {testTarget === 0 ? (
          <button
            type="button"
            onClick={() => openEditor('test')}
            className="w-full py-3 px-4 rounded-xl bg-emerald-50 dark:bg-[#12261F] hover:bg-emerald-100 dark:hover:bg-[#173028] text-emerald-600 dark:text-[#22C55E] text-[13px] font-semibold flex items-center justify-center gap-2 transition-colors"
          >
            <Plus className="w-4 h-4 shrink-0" />
            <span>Set a daily target to start tracking</span>
          </button>
        ) : (
          <div className="space-y-2.5 pt-0.5">
            <div className="flex items-center justify-between text-xs">
              <span className="font-semibold text-[#0F172A] dark:text-slate-200 font-mono tabular-nums">
                {todayTests} / {testTarget} Tests completed
              </span>
              <span className="font-mono font-bold text-emerald-500 dark:text-[#22C55E] tabular-nums">
                {testPct}%
              </span>
            </div>
            <div className="h-2 w-full rounded-full bg-slate-100 dark:bg-white/10 overflow-hidden">
              <div
                className="h-full rounded-full bg-emerald-500 transition-all duration-500"
                style={{ width: `${testPct}%` }}
              />
            </div>
            <div className="flex items-center justify-between pt-1">
              <span className="text-[11px] text-[#64748B] dark:text-[#94A3B8]">
                {todayTests > 0
                  ? `${todayTests} test${todayTests > 1 ? 's' : ''} submitted today`
                  : 'No test submitted today yet'}
              </span>
              {testPct >= 100 ? (
                <span className="px-2.5 py-1 rounded-lg bg-emerald-500/15 text-emerald-500 text-[11px] font-bold inline-flex items-center gap-1">
                  <CheckCircle2 className="w-3.5 h-3.5" />
                  Target Reached
                </span>
              ) : (
                <button
                  type="button"
                  onClick={onStartTest}
                  className="px-3 py-1.5 rounded-lg bg-emerald-500/15 hover:bg-emerald-500/25 text-emerald-600 dark:text-[#34D399] text-[11px] font-bold inline-flex items-center gap-1.5 transition-colors"
                >
                  <Play className="w-3 h-3 fill-current" />
                  <span>Take Test</span>
                </button>
              )}
            </div>
          </div>
        )}
      </div>

      {/* Target Editor Modal */}
      {editingType && (
        <div className="fixed inset-0 z-50 bg-black/70 backdrop-blur-sm flex items-center justify-center p-4">
          <div className="w-full max-w-sm rounded-2xl bg-white dark:bg-[#161922] border border-slate-200 dark:border-white/10 p-5 space-y-4 shadow-2xl">
            <div className="flex items-center justify-between">
              <div>
                <h2 className="font-display font-bold text-base text-[#0F172A] dark:text-white">
                  {editingType === 'pyq' ? 'Set Daily PYQ Target' : 'Set Daily PYQ Test Target'}
                </h2>
                <p className="text-xs text-[#64748B] dark:text-[#94A3B8] mt-0.5">
                  {editingType === 'pyq'
                    ? 'How many questions do you want to solve daily?'
                    : 'How many mock/PYQ tests do you want to finish daily?'}
                </p>
              </div>
              <button
                type="button"
                onClick={() => setEditingType(null)}
                className="p-1.5 rounded-lg text-[#64748B] hover:text-white hover:bg-white/10"
                aria-label="Close"
              >
                <X className="w-4 h-4" />
              </button>
            </div>

            <div className="flex flex-wrap gap-2">
              {presets.map((val) => {
                const active = Number(draftValue) === val;
                return (
                  <button
                    key={val}
                    type="button"
                    onClick={() => setDraftValue(String(val))}
                    className={`px-3 py-1.5 rounded-xl text-xs font-mono font-bold border transition-colors ${
                      active
                        ? editingType === 'pyq'
                          ? 'bg-blue-500 text-white border-blue-500'
                          : 'bg-emerald-500 text-black border-emerald-500'
                        : 'bg-slate-100 dark:bg-[#10131A] border-slate-200 dark:border-white/10 text-[#0F172A] dark:text-slate-200'
                    }`}
                  >
                    {val}
                  </button>
                );
              })}
            </div>

            <form onSubmit={handleSaveTarget} className="space-y-3">
              <div>
                <label className="block text-[11px] font-medium text-[#64748B] mb-1">
                  Custom Target ({editingType === 'pyq' ? '1–500 questions' : '1–20 tests'})
                </label>
                <input
                  type="number"
                  min={1}
                  max={editingType === 'pyq' ? 500 : 20}
                  value={draftValue}
                  onChange={(e) => setDraftValue(e.target.value)}
                  className="w-full h-11 px-3.5 rounded-xl bg-slate-100 dark:bg-[#10131A] border border-slate-200 dark:border-white/10 text-sm font-mono font-bold text-[#0F172A] dark:text-white focus:outline-none focus:border-blue-500"
                />
              </div>

              <div className="flex items-center gap-2 pt-1">
                {((editingType === 'pyq' && pyqTarget > 0) ||
                  (editingType === 'test' && testTarget > 0)) && (
                  <button
                    type="button"
                    onClick={handleClearTarget}
                    className="px-3.5 h-10 rounded-xl border border-rose-500/30 text-rose-500 text-xs font-semibold hover:bg-rose-500/10 transition-colors"
                  >
                    Clear
                  </button>
                )}
                <button
                  type="submit"
                  className={`flex-1 h-10 rounded-xl text-xs font-bold transition-colors ${
                    editingType === 'pyq'
                      ? 'bg-blue-500 hover:bg-blue-600 text-white'
                      : 'bg-emerald-500 hover:bg-emerald-400 text-black'
                  }`}
                >
                  Save Target
                </button>
              </div>
            </form>
          </div>
        </div>
      )}
    </div>
  );
};
