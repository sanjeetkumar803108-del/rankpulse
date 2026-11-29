import React, { useState } from 'react';
import {
  Award,
  ChevronRight,
  Database,
  RotateCcw,
  Settings,
  UserCog,
} from 'lucide-react';
import { AppState, ExamTrack } from '../types';

interface ProfileViewProps {
  state: AppState;
  onUpdateProfile: (
    updates: Partial<Pick<AppState, 'studentName' | 'targetYear' | 'targetScore' | 'track'>>
  ) => void;
  onToggleTheme: () => void;
  onSetTheme?: (theme: 'light' | 'dark') => void;
  onOpenPricing: () => void;
  onOpenOwnerPortal: () => void;
  onOpenSettings: () => void;
  onResetDemo: () => void;
  onShowToast: (msg: string) => void;
}

export const ProfileView: React.FC<ProfileViewProps> = ({
  state,
  onUpdateProfile,
  onOpenPricing,
  onOpenOwnerPortal,
  onOpenSettings,
  onResetDemo,
  onShowToast,
}) => {
  const [editing, setEditing] = useState(false);
  const [name, setName] = useState(state.studentName);

  const initials = (state.studentName || 'S')
    .split(' ')
    .map((p) => p[0])
    .join('')
    .slice(0, 2)
    .toUpperCase();

  const maxScore = state.track === 'NEET' ? 720 : 300;
  const minSlider = state.track === 'NEET' ? 400 : 120;

  const handleSave = () => {
    const trimmed = name.trim() || 'Student';
    onUpdateProfile({ studentName: trimmed });
    setEditing(false);
    onShowToast(`Profile updated for ${trimmed}!`);
  };

  return (
    <div className="space-y-6 pb-8 pt-2">
      {/* Top Profile Header (Screenshot 35) */}
      <div className="flex items-center gap-4 px-1">
        <div className="w-16 h-16 rounded-full bg-purple-600 text-white font-bold text-2xl flex items-center justify-center ring-2 ring-purple-500 ring-offset-4 ring-offset-white dark:ring-offset-black shrink-0">
          {initials}
        </div>
        <div className="min-w-0">
          <h1 className="font-display font-bold text-lg truncate">{state.studentName}</h1>
          {state.userEmail && (
            <p className="text-[11px] text-[#64748B] truncate">{state.userEmail}</p>
          )}
          <p className="text-xs text-[#64748B] mt-0.5">
            {state.track === 'NEET' ? 'NEET UG' : 'JEE Main / Adv'} · Target {state.targetYear}
          </p>
          <p className="text-xs text-[#64748B] font-mono mt-0.5">
            Goal: {state.targetScore}/{maxScore} · {state.streakDays}d Streak
          </p>
        </div>
      </div>

      {/* View and edit profile row */}
      <div className="border-y border-slate-200 dark:border-white/10">
        <button
          type="button"
          onClick={() => setEditing((e) => !e)}
          className="w-full py-4 px-1 flex items-center justify-between text-left hover:bg-slate-100/60 dark:hover:bg-white/[0.03] transition-colors"
        >
          <div className="flex items-center gap-3 text-sm font-semibold">
            <UserCog className="w-4 h-4 text-[#64748B]" />
            <span>View and edit profile</span>
          </div>
          <ChevronRight className={`w-4 h-4 text-[#64748B] transition-transform ${editing ? 'rotate-90' : ''}`} />
        </button>

        {editing && (
          <div className="pb-4 px-1 space-y-3">
            <div>
              <label className="text-[11px] text-[#64748B] block mb-1">Full Name</label>
              <input
                type="text"
                value={name}
                onChange={(e) => setName(e.target.value)}
                className="w-full px-3 py-2 rounded-xl bg-slate-100 dark:bg-[#0D1117] border border-slate-200 dark:border-white/10 text-sm"
              />
            </div>

            <div className="grid grid-cols-2 gap-2">
              {(['NEET', 'JEE'] as ExamTrack[]).map((t) => (
                <button
                  key={t}
                  type="button"
                  onClick={() =>
                    onUpdateProfile({
                      track: t,
                      targetScore: t === 'NEET' ? 660 : 240,
                    })
                  }
                  className={`py-2 rounded-xl text-xs font-bold border ${
                    state.track === t
                      ? 'bg-white text-black border-white'
                      : 'border-slate-200 dark:border-white/15 text-[#64748B]'
                  }`}
                >
                  {t === 'NEET' ? 'NEET UG' : 'JEE Main / Adv'}
                </button>
              ))}
            </div>

            <div>
              <div className="flex justify-between text-xs mb-1">
                <span className="text-[#64748B]">Target Score</span>
                <span className="font-mono font-bold">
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
              className="w-full py-2.5 rounded-xl bg-emerald-500 text-black text-xs font-bold"
            >
              Save Changes
            </button>
          </div>
        )}
      </div>

      {/* RankPulse Pass Card (Screenshot 35) */}
      <div className="space-y-4 px-1">
        <div className="flex items-start gap-4">
          <div className="w-12 h-12 rounded-2xl bg-gradient-to-br from-yellow-300 to-amber-500 text-black flex items-center justify-center shrink-0 shadow-md">
            <Award className="w-6 h-6" />
          </div>
          <div>
            <h2 className="font-display font-bold text-base">RankPulse Pass</h2>
            <p className="text-xs text-[#64748B] mt-0.5">
              Unlock every question, test and analysis
            </p>
          </div>
        </div>

        <button
          type="button"
          onClick={onOpenPricing}
          className="w-full py-3.5 rounded-full bg-[#E0F2FE] hover:bg-white text-slate-900 text-sm font-bold transition-colors shadow-sm"
        >
          {state.planTier === 'FREE' ? 'Get RankPulse Pass' : `Active: ${state.planTier} (Manage)`}
        </button>
      </div>

      {/* Quick Utility Rows */}
      <div className="divide-y divide-slate-200 dark:divide-white/10 pt-2">
        <button
          type="button"
          onClick={onOpenSettings}
          className="w-full py-4 px-1 flex items-center justify-between text-left text-sm font-semibold"
        >
          <div className="flex items-center gap-3">
            <Settings className="w-4 h-4 text-sky-400" />
            <span>Settings</span>
          </div>
          <ChevronRight className="w-4 h-4 text-[#64748B]" />
        </button>

        <button
          type="button"
          onClick={onOpenOwnerPortal}
          className="w-full py-4 px-1 flex items-center justify-between text-left text-sm font-semibold"
        >
          <div className="flex items-center gap-3">
            <Database className="w-4 h-4 text-purple-400" />
            <span>Owner Content Studio</span>
          </div>
          <ChevronRight className="w-4 h-4 text-[#64748B]" />
        </button>

        <button
          type="button"
          onClick={onResetDemo}
          className="w-full py-4 px-1 flex items-center justify-between text-left text-sm font-semibold text-rose-500"
        >
          <div className="flex items-center gap-3">
            <RotateCcw className="w-4 h-4" />
            <span>Reset Local Progress</span>
          </div>
          <ChevronRight className="w-4 h-4" />
        </button>
      </div>
    </div>
  );
};
