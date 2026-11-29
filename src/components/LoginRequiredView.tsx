import React from 'react';
import {
  BadgeCheck,
  Gift,
  Lock,
  Menu,
  Sparkles,
  Sun,
  Target,
  TrendingUp,
} from 'lucide-react';

interface LoginRequiredViewProps {
  onOpenLogin: () => void;
}

const BENEFITS = [
  {
    icon: BadgeCheck,
    bgClass: 'bg-[#162844]',
    textClass: 'text-[#60A5FA]',
    label: '20-Year verified NEET & JEE PYQs (Chapterwise & Official Papers)',
  },
  {
    icon: Sparkles,
    bgClass: 'bg-[#2E2414]',
    textClass: 'text-[#FBBF24]',
    label: 'Step-by-step solutions, exam shortcuts & Hinglish mentor notes',
  },
  {
    icon: Target,
    bgClass: 'bg-[#252447]',
    textClass: 'text-[#818CF8]',
    label: 'Real NTA CBT mock tests & All-India rank predictor',
  },
  {
    icon: TrendingUp,
    bgClass: 'bg-[#122B24]',
    textClass: 'text-[#34D399]',
    label: 'AI study plan, mistake bank & smart bookmark revision',
  },
] as const;

export const LoginRequiredView: React.FC<LoginRequiredViewProps> = ({ onOpenLogin }) => {
  return (
    <div className="min-h-[100dvh] w-full bg-[#0A0C10] text-white relative flex flex-col justify-end overflow-hidden select-none">
      {/* Dimmed App Header Backdrop peeking behind the modal sheet */}
      <div
        aria-hidden="true"
        className="absolute top-0 inset-x-0 px-4 pt-3 pb-8 pointer-events-none opacity-45"
      >
        <div className="max-w-md mx-auto space-y-3">
          <div className="flex items-center justify-between">
            <div className="flex items-center gap-3">
              <Menu className="w-5 h-5 text-white/80" />
              <span className="font-display font-bold text-lg tracking-tight text-white">
                RankPulse
              </span>
            </div>
            <div className="flex items-center gap-3.5 text-white/80">
              <Target className="w-5 h-5" />
              <Sun className="w-5 h-5" />
            </div>
          </div>

          <div className="flex items-center gap-2 overflow-hidden">
            <span className="px-3 py-1 rounded-lg bg-[#1A202C] text-[11px] font-semibold text-white/70 shrink-0">
              NEET
            </span>
            <span className="px-3 py-1 rounded-lg bg-white text-[#0F172A] text-[11px] font-bold shrink-0">
              JEE Main
            </span>
            <span className="px-3 py-1 rounded-lg bg-[#1A202C] text-[11px] font-semibold text-white/70 shrink-0">
              JEE Advanced
            </span>
          </div>
        </div>
      </div>

      {/* Subtle Dark Scrim */}
      <div aria-hidden="true" className="absolute inset-0 bg-black/45 pointer-events-none" />

      {/* Main Bottom Sheet */}
      <div className="relative z-10 w-full max-w-md mx-auto rounded-t-[28px] bg-[#12151C] overflow-hidden shadow-2xl border-t border-white/10 mt-16 flex-1 flex flex-col justify-between">
        {/* Top Curved Navy Banner with Warm Orange Corner Glow */}
        <div
          className="px-6 pt-7 pb-6 text-center relative overflow-hidden shrink-0"
          style={{
            backgroundColor: '#0B2259',
            backgroundImage:
              'radial-gradient(circle at 95% 96%, rgba(194, 112, 48, 0.58) 0%, rgba(194, 112, 48, 0.18) 28%, rgba(11, 34, 89, 0) 60%), linear-gradient(155deg, #0D2766 0%, #091B48 65%, #0E1D45 100%)',
          }}
        >
          <div className="w-14 h-14 rounded-full bg-white/15 flex items-center justify-center mx-auto mb-3.5">
            <Lock className="w-6 h-6 text-white" />
          </div>
          <p className="text-[13px] text-[#DCE4F5]/90 font-medium">Welcome to RankPulse</p>
          <h1 className="font-display text-[24px] font-bold tracking-tight text-white mt-1 leading-tight">
            Login required
          </h1>
          <p className="text-[13.5px] text-[#DCE4F5]/90 mt-2.5 leading-relaxed max-w-[300px] mx-auto">
            To access our app, please create an account or log in to an existing one.
          </p>
        </div>

        {/* Body Content */}
        <div className="px-5 pt-5 pb-6 flex-1 flex flex-col justify-between gap-5">
          <div className="space-y-4">
            <h2 className="text-[15px] font-semibold text-[#E2E8F0]">What you get</h2>

            <div className="space-y-3.5">
              {BENEFITS.map(({ icon: Icon, bgClass, textClass, label }) => (
                <div key={label} className="flex items-center gap-3.5">
                  <div
                    className={`w-9 h-9 rounded-xl ${bgClass} ${textClass} flex items-center justify-center shrink-0`}
                  >
                    <Icon className="w-4 h-4" />
                  </div>
                  <span className="text-[14px] text-[#E2E8F0] leading-snug">{label}</span>
                </div>
              ))}
            </div>

            {/* Free Trial Included Card */}
            <div className="rounded-2xl bg-[#11241E] border border-emerald-500/20 p-4 flex items-center gap-3.5">
              <div className="w-10 h-10 rounded-xl bg-emerald-500/15 text-emerald-400 flex items-center justify-center shrink-0">
                <Gift className="w-5 h-5" />
              </div>
              <div className="min-w-0">
                <div className="text-[13.5px] font-semibold text-emerald-400">
                  Free trial included
                </div>
                <p className="text-[12px] text-[#CBD5E1] mt-1 leading-relaxed">
                  If you are a new user then you are eligible for a one time free trial to check out
                  our app and then decide if our app is worth to you or not.
                </p>
              </div>
            </div>
          </div>

          {/* Bottom CTA & Security Note */}
          <div className="space-y-3 pt-1">
            <button
              type="button"
              onClick={onOpenLogin}
              style={{
                backgroundImage:
                  'linear-gradient(90deg, #2563EB 0%, #4F75E3 40%, #D9893C 78%, #F48C25 100%)',
              }}
              className="w-full h-[54px] rounded-2xl flex items-center justify-center gap-2.5 text-[15.5px] font-bold text-white shadow-lg active:scale-[0.99] transition-transform"
            >
              <BadgeCheck className="w-5 h-5 text-white shrink-0" />
              <span>Login or Create Account</span>
            </button>

            <div className="flex items-center justify-center gap-1.5 text-[12px] text-[#94A3B8]">
              <Lock className="w-3.5 h-3.5 shrink-0" />
              <span>Your data is safe and secure</span>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};
