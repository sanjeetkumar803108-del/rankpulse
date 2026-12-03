import React, { useState } from 'react';
import {
  ChevronRight,
  FileText,
  Flame,
  Moon,
  Pencil,
  RotateCcw,
  Settings,
  ShieldCheck,
  Sun,
  Target,
} from 'lucide-react';
import { AppState, ExamTrack } from '../types';
import { useBackHandler } from '../lib/backNavigation';

interface ProfileViewProps {
  state: AppState;
  onUpdateProfile: (
    updates: Partial<Pick<AppState, 'studentName' | 'targetYear' | 'targetScore' | 'track'>>
  ) => void;
  onToggleTheme: () => void;
  onSetTheme?: (theme: 'light' | 'dark') => void;
  onOpenPricing?: () => void;
  onOpenOwnerPortal?: () => void;
  onOpenSettings: () => void;
  onOpenPrivacy?: () => void;
  onOpenTerms?: () => void;
  onResetDemo: () => void;
  onShowToast: (msg: string) => void;
}

export const ProfileView: React.FC<ProfileViewProps> = ({
  state,
  onUpdateProfile,
  onToggleTheme,
  onOpenSettings,
  onOpenPrivacy,
  onOpenTerms,
  onResetDemo,
  onShowToast,
}) => {
  const [editing, setEditing] = useState(false);
  const [confirmReset, setConfirmReset] = useState(false);
  const [name, setName] = useState(state.studentName);

  useBackHandler(
    confirmReset || editing,
    () => {
      if (confirmReset) {
        setConfirmReset(false);
        return true;
      }
      if (editing) {
        setEditing(false);
        return true;
      }
      return false;
    },
    20
  );

  const initials = (state.studentName || 'S')
    .split(' ')
    .filter(Boolean)
    .map((p) => p[0])
    .join('')
    .slice(0, 2)
    .toUpperCase();

  const maxScore = state.track === 'NEET' ? 720 : 300;
  const minSlider = state.track === 'NEET' ? 400 : 120;
  const targetPct = Math.min(100, Math.max(8, Math.round((state.targetScore / maxScore) * 100)));
  const streamLogo = '/feature_icons/nta-logo.svg';
  const streamLabel = state.track === 'NEET' ? 'NEET UG' : 'JEE Main';

  const handleToggleEdit = () => {
    setEditing((prev) => {
      if (!prev) {
        setName(state.studentName);
      }
      return !prev;
    });
  };

  const handleSave = () => {
    const trimmed = name.trim() || 'Student';
    onUpdateProfile({ studentName: trimmed });
    setEditing(false);
    onShowToast(`Profile updated for ${trimmed}!`);
  };

  return (
    <div className="space-y-4 pb-8 pt-1">
      {/* 1. Minimal Premium Hero Identity Card */}
      <section className="relative overflow-hidden rounded-[20px] bg-white dark:bg-[#0D1017] border border-slate-200/85 dark:border-white/[0.09] shadow-[0_2px_10px_-2px_rgba(15,23,42,0.06),0_1px_2px_rgba(15,23,42,0.04)] dark:shadow-[inset_0_1px_0_rgba(255,255,255,0.06),0_6px_20px_-6px_rgba(0,0,0,0.75)] p-4 space-y-4">
        <div
          aria-hidden="true"
          className="pointer-events-none absolute -top-16 -right-16 w-44 h-44 rounded-full bg-gradient-to-br from-violet-500/12 via-sky-500/10 to-transparent blur-2xl"
        />

        <div className="relative flex items-start justify-between gap-3">
          <div className="flex items-center gap-3.5 min-w-0">
            <div className="relative shrink-0">
              <div className="w-15 h-15 w-[60px] h-[60px] rounded-2xl bg-gradient-to-br from-violet-500 via-purple-600 to-indigo-700 text-white font-display font-extrabold text-xl flex items-center justify-center shadow-md shadow-purple-500/20 ring-2 ring-purple-500/20">
                {initials}
              </div>
              <img
                src={streamLogo}
                alt={streamLabel}
                className="w-6 h-6 rounded-full object-cover absolute -bottom-1 -right-1 ring-2 ring-white dark:ring-[#0D1017] shadow-sm"
              />
            </div>

            <div className="min-w-0">
              <h1 className="font-display font-extrabold text-lg text-[#0F172A] dark:text-white truncate">
                {state.studentName}
              </h1>
              {state.userEmail && (
                <p className="text-[11px] text-[#64748B] truncate mt-0.5">{state.userEmail}</p>
              )}

              <div className="flex flex-wrap items-center gap-1.5 mt-2">
                <span className="inline-flex items-center gap-1 px-2 py-0.5 rounded-full bg-sky-500/10 text-sky-600 dark:text-sky-300 border border-sky-500/20 text-[10px] font-bold">
                  <img
                    src="/feature_icons/nta-logo.svg"
                    alt="NTA"
                    className="w-3.5 h-3.5 rounded-full object-cover shrink-0"
                  />
                  {streamLabel} · {state.targetYear}
                </span>
                <span className="inline-flex items-center gap-1 px-2 py-0.5 rounded-full bg-amber-500/10 text-amber-600 dark:text-amber-300 border border-amber-500/20 text-[10px] font-bold">
                  <Flame className="w-3 h-3" />
                  {state.streakDays}d Streak
                </span>
              </div>
            </div>
          </div>

          <button
            type="button"
            onClick={handleToggleEdit}
            className="inline-flex items-center gap-1 px-3 py-1.5 rounded-xl bg-slate-100 hover:bg-slate-200/80 dark:bg-white/[0.07] dark:hover:bg-white/[0.12] text-[#0F172A] dark:text-white text-xs font-bold shrink-0 transition-colors"
          >
            <Pencil className="w-3 h-3" />
            <span>{editing ? 'Close' : 'Edit'}</span>
          </button>
        </div>

        {/* Target Score Progress Strip */}
        <div className="relative pt-3 border-t border-slate-100 dark:border-white/[0.06] space-y-1.5">
          <div className="flex items-center justify-between text-xs">
            <span className="inline-flex items-center gap-1.5 font-semibold text-[#64748B]">
              <Target className="w-3.5 h-3.5 text-emerald-500" />
              Target Goal
            </span>
            <span className="font-mono font-extrabold text-[#0F172A] dark:text-white tabular-nums">
              {state.targetScore} <span className="text-[#64748B] font-normal">/ {maxScore}</span>
            </span>
          </div>
          <div className="h-2 w-full rounded-full bg-slate-100 dark:bg-white/[0.07] overflow-hidden">
            <div
              className="h-full rounded-full bg-gradient-to-r from-emerald-500 to-teal-400 transition-all duration-300"
              style={{ width: `${targetPct}%` }}
            />
          </div>
        </div>
      </section>

      {/* 2. Expandable Edit Profile Card (toggled by Hero Edit button) */}
      {editing && (
        <section className="rounded-[20px] bg-white dark:bg-[#0D1017] border border-indigo-500/30 shadow-sm p-4 space-y-3.5">
          <div className="flex items-center justify-between">
            <h2 className="font-display font-bold text-sm text-[#0F172A] dark:text-white">
              Edit Profile &amp; Target
            </h2>
            <span className="text-[10px] font-bold text-indigo-500 uppercase tracking-wider">
              Live Sync
            </span>
          </div>

          <div>
            <label className="text-[11px] font-semibold text-[#64748B] block mb-1">Full Name</label>
            <input
              type="text"
              value={name}
              onChange={(e) => setName(e.target.value)}
              className="w-full px-3 py-2.5 rounded-xl bg-slate-50 dark:bg-[#0B0E14] border border-slate-200 dark:border-white/10 text-sm font-medium focus:outline-none focus:border-indigo-500"
            />
          </div>

          <div className="space-y-1.5">
            <span className="text-[11px] font-semibold text-[#64748B] block">Exam Stream</span>
            <div className="grid grid-cols-2 gap-2">
              {(
                [
                  { id: 'NEET', label: 'NEET UG', icon: '/feature_icons/nta-logo.svg', defaultScore: 660 },
                  { id: 'JEE', label: 'JEE Main / Adv', icon: '/feature_icons/nta-logo.svg', defaultScore: 240 },
                ] as { id: ExamTrack; label: string; icon: string; defaultScore: number }[]
              ).map((item) => {
                const active = state.track === item.id;
                return (
                  <button
                    key={item.id}
                    type="button"
                    onClick={() =>
                      onUpdateProfile({
                        track: item.id,
                        targetScore: item.defaultScore,
                      })
                    }
                    className={`py-2 px-2.5 rounded-xl text-xs font-bold border inline-flex items-center justify-center gap-2 transition-all ${
                      active
                        ? 'bg-[#0F172A] text-white border-[#0F172A] dark:bg-white dark:text-[#0F172A] dark:border-white shadow-sm'
                        : 'border-slate-200 dark:border-white/15 text-[#64748B] hover:border-slate-300'
                    }`}
                  >
                    <img src={item.icon} alt={item.label} className="w-4 h-4 rounded-full object-cover" />
                    <span>{item.label}</span>
                  </button>
                );
              })}
            </div>
          </div>

          <div className="space-y-1.5">
            <span className="text-[11px] font-semibold text-[#64748B] block">Target Exam Year</span>
            <div className="grid grid-cols-2 gap-2">
              {(['2027', '2028'] as const).map((yr) => {
                const active = state.targetYear === yr;
                return (
                  <button
                    key={yr}
                    type="button"
                    onClick={() => onUpdateProfile({ targetYear: yr })}
                    className={`py-2 rounded-xl text-xs font-bold border transition-all ${
                      active
                        ? 'bg-indigo-600 text-white border-indigo-600 shadow-sm'
                        : 'border-slate-200 dark:border-white/15 text-[#64748B]'
                    }`}
                  >
                    Target {yr}
                  </button>
                );
              })}
            </div>
          </div>

          <div>
            <div className="flex justify-between text-xs mb-1">
              <span className="text-[#64748B] font-semibold">Target Score</span>
              <span className="font-mono font-bold text-[#0F172A] dark:text-white">
                {state.targetScore}/{maxScore}
              </span>
            </div>
            <input
              type="range"
              min={minSlider}
              max={maxScore}
              step={5}
              value={Math.min(maxScore, Math.max(minSlider, state.targetScore))}
              onChange={(e) => onUpdateProfile({ targetScore: Number(e.target.value) })}
              className="w-full accent-indigo-500"
            />
          </div>

          <button
            type="button"
            onClick={handleSave}
            className="w-full py-2.5 rounded-xl bg-emerald-500 hover:bg-emerald-600 text-white text-xs font-bold shadow-sm transition-colors"
          >
            Save Changes
          </button>
        </section>
      )}

      {/* 3. Clean Minimal Preferences Card */}
      <section className="rounded-[20px] bg-white dark:bg-[#0D1017] border border-slate-200/85 dark:border-white/[0.09] shadow-[0_2px_10px_-2px_rgba(15,23,42,0.06),0_1px_2px_rgba(15,23,42,0.04)] dark:shadow-[inset_0_1px_0_rgba(255,255,255,0.06),0_6px_20px_-6px_rgba(0,0,0,0.75)] divide-y divide-slate-100 dark:divide-white/[0.06] overflow-hidden">
        <button
          type="button"
          onClick={onToggleTheme}
          className="w-full py-3.5 px-4 flex items-center justify-between gap-3 text-left hover:bg-slate-50 dark:hover:bg-white/[0.03] transition-colors"
        >
          <div className="flex items-center gap-3 min-w-0">
            <div
              className={`w-9 h-9 rounded-xl flex items-center justify-center shrink-0 ${
                state.theme === 'dark'
                  ? 'bg-amber-500/10 text-amber-400'
                  : 'bg-indigo-500/10 text-indigo-500'
              }`}
            >
              {state.theme === 'dark' ? <Sun className="w-4 h-4" /> : <Moon className="w-4 h-4" />}
            </div>
            <div className="text-sm font-bold text-[#0F172A] dark:text-white">Appearance</div>
          </div>
          <span className="px-3 py-1 rounded-full bg-slate-100 dark:bg-white/[0.08] text-[11px] font-bold text-[#0F172A] dark:text-slate-200 shrink-0">
            {state.theme === 'dark' ? 'Dark' : 'Light'}
          </span>
        </button>

        <button
          type="button"
          onClick={onOpenSettings}
          className="w-full py-3.5 px-4 flex items-center justify-between gap-3 text-left hover:bg-slate-50 dark:hover:bg-white/[0.03] transition-colors"
        >
          <div className="flex items-center gap-3 min-w-0">
            <div className="w-9 h-9 rounded-xl bg-sky-500/10 text-sky-500 dark:text-sky-400 flex items-center justify-center shrink-0">
              <Settings className="w-4 h-4" />
            </div>
            <div className="text-sm font-bold text-[#0F172A] dark:text-white">Settings</div>
          </div>
          <ChevronRight className="w-4 h-4 text-[#64748B] shrink-0" />
        </button>

        {onOpenPrivacy && (
          <button
            type="button"
            onClick={onOpenPrivacy}
            className="w-full py-3.5 px-4 flex items-center justify-between gap-3 text-left hover:bg-slate-50 dark:hover:bg-white/[0.03] transition-colors"
          >
            <div className="flex items-center gap-3 min-w-0">
              <div className="w-9 h-9 rounded-xl bg-emerald-500/10 text-emerald-500 dark:text-emerald-400 flex items-center justify-center shrink-0">
                <ShieldCheck className="w-4 h-4" />
              </div>
              <div className="text-sm font-bold text-[#0F172A] dark:text-white">
                Privacy Policy
              </div>
            </div>
            <ChevronRight className="w-4 h-4 text-[#64748B] shrink-0" />
          </button>
        )}

        {onOpenTerms && (
          <button
            type="button"
            onClick={onOpenTerms}
            className="w-full py-3.5 px-4 flex items-center justify-between gap-3 text-left hover:bg-slate-50 dark:hover:bg-white/[0.03] transition-colors"
          >
            <div className="flex items-center gap-3 min-w-0">
              <div className="w-9 h-9 rounded-xl bg-violet-500/10 text-violet-500 dark:text-violet-400 flex items-center justify-center shrink-0">
                <FileText className="w-4 h-4" />
              </div>
              <div className="text-sm font-bold text-[#0F172A] dark:text-white">
                Terms of Service
              </div>
            </div>
            <ChevronRight className="w-4 h-4 text-[#64748B] shrink-0" />
          </button>
        )}
      </section>

      {/* 4. Safe Two-Step Reset Card */}
      <section className="rounded-[20px] bg-white dark:bg-[#0D1017] border border-rose-200/75 dark:border-rose-500/20 shadow-[0_2px_10px_-2px_rgba(15,23,42,0.04)] dark:shadow-[inset_0_1px_0_rgba(255,255,255,0.04)] overflow-hidden">
        {!confirmReset ? (
          <button
            type="button"
            onClick={() => setConfirmReset(true)}
            className="w-full py-3.5 px-4 flex items-center justify-between gap-3 text-left hover:bg-rose-50/60 dark:hover:bg-rose-500/[0.05] transition-colors"
          >
            <div className="flex items-center gap-3 min-w-0">
              <div className="w-9 h-9 rounded-xl bg-rose-500/10 text-rose-500 flex items-center justify-center shrink-0">
                <RotateCcw className="w-4 h-4" />
              </div>
              <div className="text-sm font-bold text-rose-600 dark:text-rose-400">
                Reset Local Progress
              </div>
            </div>
            <ChevronRight className="w-4 h-4 text-rose-400 shrink-0" />
          </button>
        ) : (
          <div className="p-3.5 flex items-center justify-between gap-2 bg-rose-50/60 dark:bg-rose-500/[0.06]">
            <span className="text-xs font-bold text-rose-700 dark:text-rose-300">
              Reset all local progress?
            </span>
            <div className="flex items-center gap-2 shrink-0">
              <button
                type="button"
                onClick={() => setConfirmReset(false)}
                className="px-3 py-1.5 rounded-xl bg-white dark:bg-white/10 border border-slate-200 dark:border-white/15 text-xs font-bold text-slate-700 dark:text-slate-200"
              >
                Cancel
              </button>
              <button
                type="button"
                onClick={() => {
                  onResetDemo();
                  setConfirmReset(false);
                  onShowToast('Local progress reset');
                }}
                className="px-3 py-1.5 rounded-xl bg-rose-600 hover:bg-rose-700 text-xs font-bold text-white shadow-sm"
              >
                Confirm Reset
              </button>
            </div>
          </div>
        )}
      </section>
    </div>
  );
};
