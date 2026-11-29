import React, { useState } from 'react';
import { Database, RotateCcw, X } from 'lucide-react';
import { AppState, ExamTrack } from '../types';

interface ProfileDrawerProps {
  state: AppState;
  onUpdateProfile: (
    updates: Partial<Pick<AppState, 'studentName' | 'targetYear' | 'targetScore' | 'track'>>
  ) => void;
  onToggleTheme: () => void;
  onOpenPricing: () => void;
  onOpenOwnerPortal: () => void;
  onResetDemo: () => void;
  onClose: () => void;
}

export const ProfileDrawer: React.FC<ProfileDrawerProps> = ({
  state,
  onUpdateProfile,
  onToggleTheme,
  onOpenPricing,
  onOpenOwnerPortal,
  onResetDemo,
  onClose,
}) => {
  const [name, setName] = useState(state.studentName);
  const maxScore = state.track === 'NEET' ? 720 : 300;
  const minSlider = state.track === 'NEET' ? 400 : 120;

  return (
    <div className="fixed inset-0 z-50 bg-black/50 flex justify-end">
      <div className="w-80 max-w-full bg-white dark:bg-[#14181F] h-full p-6 flex flex-col justify-between border-l border-[#E5E7EB] dark:border-[#222834] overflow-y-auto">
        <div className="space-y-6">
          <div className="flex items-center justify-between">
            <h2 className="font-display font-bold text-lg">Student Profile</h2>
            <button type="button" onClick={onClose}>
              <X className="w-5 h-5 text-[#64748B]" />
            </button>
          </div>

          {/* Name */}
          <div>
            <label className="block text-xs font-medium text-[#64748B] mb-1.5">Name</label>
            <div className="flex gap-2">
              <input
                type="text"
                value={name}
                onChange={(e) => setName(e.target.value)}
                className="flex-1 px-3 py-2 rounded-xl bg-[#FAFAFB] dark:bg-[#0B0D10] border border-[#E5E7EB] dark:border-[#222834] text-sm"
              />
              <button
                type="button"
                onClick={() => onUpdateProfile({ studentName: name.trim() || 'Student' })}
                className="px-3 py-2 rounded-xl bg-accent text-white text-xs font-semibold"
              >
                Save
              </button>
            </div>
          </div>

          {/* Exam Track */}
          <div>
            <label className="block text-xs font-medium text-[#64748B] mb-1.5">
              Active Exam Track
            </label>
            <div className="grid grid-cols-2 gap-1.5">
              {(['NEET', 'JEE'] as ExamTrack[]).map((t) => (
                <button
                  key={t}
                  type="button"
                  onClick={() =>
                    onUpdateProfile({
                      track: t,
                      targetScore: t === 'NEET' ? 655 : 210,
                    })
                  }
                  className={`py-2 rounded-xl text-[11px] font-semibold border ${
                    state.track === t
                      ? 'bg-accent-soft border-accent text-accent'
                      : 'border-[#E5E7EB] dark:border-[#222834] text-[#64748B]'
                  }`}
                >
                  {t === 'NEET' ? 'NEET UG' : 'JEE Main'}
                </button>
              ))}
            </div>
          </div>

          {/* Target Score */}
          <div>
            <div className="flex justify-between text-xs mb-1.5">
              <span className="text-[#64748B] font-medium">Target Score</span>
              <span className="font-mono font-bold text-accent tabular-nums">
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
              className="w-full accent-[var(--accent)]"
            />
          </div>

          {/* Theme Toggle */}
          <div className="flex items-center justify-between p-3.5 rounded-xl bg-[#FAFAFB] dark:bg-[#070B16] border border-[#E5E7EB] dark:border-[#17233B]">
            <span className="text-xs font-semibold">
              {state.theme === 'dark' ? 'Night Mode (Blue-Black Mix)' : 'Light Day Mode'}
            </span>
            <button
              type="button"
              onClick={onToggleTheme}
              className="px-3 py-1.5 rounded-lg bg-white dark:bg-[#0B1224] border border-[#E5E7EB] dark:border-[#17233B] text-xs font-semibold"
            >
              Switch
            </button>
          </div>

          {/* Plan Info */}
          <div className="p-4 rounded-xl bg-[#FAFAFB] dark:bg-[#0B0D10] border border-[#E5E7EB] dark:border-[#222834] space-y-2">
            <div className="text-xs text-[#64748B]">Active Subscription</div>
            <div className="font-semibold text-sm">
              {state.planTier === 'PRO_499'
                ? 'Real Exam Series Pro (₹499)'
                : state.planTier === 'PYQ_49'
                  ? 'PYQ Mastery Pass (₹49)'
                  : 'Free Starter Plan'}
            </div>
            <button
              type="button"
              onClick={() => {
                onClose();
                onOpenPricing();
              }}
              className="text-xs font-semibold text-accent hover:underline"
            >
              Manage / Upgrade Plan →
            </button>
          </div>
        </div>

        <button
          type="button"
          onClick={() => {
            onResetDemo();
            onClose();
          }}
          className="mt-6 w-full py-2.5 rounded-xl border border-[#E5E7EB] dark:border-[#222834] text-xs font-semibold text-[#64748B] hover:text-rose-500 flex items-center justify-center gap-1.5"
        >
          <RotateCcw className="w-3.5 h-3.5" /> Reset All App Data
        </button>
      </div>
    </div>
  );
};
