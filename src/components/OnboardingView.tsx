import React, { useState } from 'react';
import { ArrowRight, Check, GraduationCap, Sparkles, Stethoscope, Cpu } from 'lucide-react';
import { ExamTrack } from '../types';

interface OnboardingViewProps {
  defaultName: string;
  onComplete: (
    track: ExamTrack,
    studentName: string,
    targetYear: '2027' | '2028',
    targetScore: number
  ) => void;
}

export const OnboardingView: React.FC<OnboardingViewProps> = ({ defaultName, onComplete }) => {
  const [step, setStep] = useState<1 | 2>(1);
  const [track, setTrack] = useState<ExamTrack>('NEET');
  const [name, setName] = useState(defaultName || 'Sumit');
  const [targetYear, setTargetYear] = useState<'2027' | '2028'>('2027');
  const [targetScore, setTargetScore] = useState<number>(655);

  const handleTrackPick = (picked: ExamTrack) => {
    setTrack(picked);
    setTargetScore(picked === 'NEET' ? 655 : 210);
    setStep(2);
  };

  const maxScore = track === 'NEET' ? 720 : 300;
  const minSlider = track === 'NEET' ? 400 : 120;

  return (
    <div
      data-track={track}
      className="min-h-screen bg-[#FAFAFB] dark:bg-[#0B0D10] text-[#0F172A] dark:text-[#F8FAFC] flex flex-col items-center justify-center px-4 py-10"
    >
      <div className="w-full max-w-xl">
        {/* Clean Brand Header */}
        <div className="flex items-center justify-between mb-8">
          <div className="flex items-center gap-2.5">
            <div className="w-9 h-9 rounded-xl bg-accent text-white flex items-center justify-center">
              <GraduationCap className="w-5 h-5" />
            </div>
            <div>
              <span className="font-display font-bold text-lg tracking-tight">RankPulse</span>
              <span className="ml-2 text-xs font-medium px-2 py-0.5 rounded-full bg-accent-soft text-accent">
                India
              </span>
            </div>
          </div>
          <span className="text-xs font-mono text-[#64748B] tabular-nums">Step {step} / 2</span>
        </div>

        {step === 1 ? (
          <div className="space-y-6">
            <div>
              <h1 className="font-display text-2xl sm:text-3xl font-bold tracking-tight">
                Kaun sa exam target kar rahe ho?
              </h1>
              <p className="mt-2 text-sm text-[#64748B]">
                Sirf 1 tap — hum poora syllabus, 20-Yr PYQs, aur Live Mock schedule tumhare exam ke hisaab se set kar denge.
              </p>
            </div>

            <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
              {/* NEET Card */}
              <button
                type="button"
                onClick={() => handleTrackPick('NEET')}
                className="group text-left p-6 rounded-2xl bg-white dark:bg-[#14181F] border border-[#E5E7EB] dark:border-[#222834] hover:border-[#059669] dark:hover:border-[#10B981] transition-all"
              >
                <div className="flex items-center justify-between mb-5">
                  <div className="w-11 h-11 rounded-xl bg-emerald-500/10 text-[#059669] dark:text-[#10B981] flex items-center justify-center">
                    <Stethoscope className="w-5 h-5" />
                  </div>
                  <span className="text-xs font-mono font-medium px-2.5 py-1 rounded-full bg-emerald-500/10 text-[#059669] dark:text-[#10B981]">
                    720 Marks
                  </span>
                </div>
                <h2 className="font-display text-lg font-bold">NEET UG</h2>
                <p className="mt-1 text-xs text-[#64748B] leading-relaxed">
                  Physics · Chemistry · Biology (24L Rank Predictor + Digital OMR Feel)
                </p>
                <div className="mt-5 inline-flex items-center gap-1.5 text-xs font-semibold text-[#059669] dark:text-[#10B981] group-hover:translate-x-0.5 transition-transform">
                  Choose NEET <ArrowRight className="w-3.5 h-3.5" />
                </div>
              </button>

              {/* JEE Card */}
              <button
                type="button"
                onClick={() => handleTrackPick('JEE')}
                className="group text-left p-6 rounded-2xl bg-white dark:bg-[#14181F] border border-[#E5E7EB] dark:border-[#222834] hover:border-[#4F46E5] dark:hover:border-[#6366F1] transition-all"
              >
                <div className="flex items-center justify-between mb-5">
                  <div className="w-11 h-11 rounded-xl bg-indigo-500/10 text-[#4F46E5] dark:text-[#6366F1] flex items-center justify-center">
                    <Cpu className="w-5 h-5" />
                  </div>
                  <span className="text-xs font-mono font-medium px-2.5 py-1 rounded-full bg-indigo-500/10 text-[#4F46E5] dark:text-[#6366F1]">
                    300 Marks
                  </span>
                </div>
                <h2 className="font-display text-lg font-bold">JEE Main</h2>
                <p className="mt-1 text-xs text-[#64748B] leading-relaxed">
                  Physics · Chemistry · Maths (14L Rank Predictor + Section-B Numericals)
                </p>
                <div className="mt-5 inline-flex items-center gap-1.5 text-xs font-semibold text-[#4F46E5] dark:text-[#6366F1] group-hover:translate-x-0.5 transition-transform">
                  Choose JEE Main <ArrowRight className="w-3.5 h-3.5" />
                </div>
              </button>
            </div>

            <div className="flex items-center justify-center gap-2 pt-2 text-xs text-[#64748B]">
              <Sparkles className="w-3.5 h-3.5 text-accent" />
              <span>Bad mein kabhi bhi top header se NEET ⇄ JEE switch kar sakte ho.</span>
            </div>
          </div>
        ) : (
          <div className="p-6 sm:p-8 rounded-2xl bg-white dark:bg-[#14181F] border border-[#E5E7EB] dark:border-[#222834] space-y-6">
            <div className="flex items-center justify-between">
              <div>
                <span className="text-xs font-semibold text-accent uppercase tracking-wider">
                  {track === 'NEET' ? 'NEET UG 720' : 'JEE Main 300'}
                </span>
                <h1 className="font-display text-2xl font-bold mt-1">Apna Target Set Karo</h1>
              </div>
              <button
                type="button"
                onClick={() => setStep(1)}
                className="text-xs font-medium text-[#64748B] hover:text-[#0F172A] dark:hover:text-white px-3 py-1.5 rounded-lg border border-[#E5E7EB] dark:border-[#222834]"
              >
                Change Exam
              </button>
            </div>

            {/* Name */}
            <div>
              <label className="block text-xs font-medium text-[#64748B] mb-2">
                Tumhara Naam
              </label>
              <input
                type="text"
                value={name}
                onChange={(e) => setName(e.target.value)}
                placeholder="Apna naam likho..."
                className="w-full px-4 py-2.5 rounded-xl bg-[#FAFAFB] dark:bg-[#0B0D10] border border-[#E5E7EB] dark:border-[#222834] text-sm focus:outline-none focus:border-accent-solid"
              />
            </div>

            {/* Attempt Year */}
            <div>
              <label className="block text-xs font-medium text-[#64748B] mb-2">
                Target Exam Year
              </label>
              <div className="grid grid-cols-2 gap-3">
                {(['2027', '2028'] as const).map((yr) => (
                  <button
                    key={yr}
                    type="button"
                    onClick={() => setTargetYear(yr)}
                    className={`py-2.5 px-4 rounded-xl border text-sm font-semibold flex items-center justify-center gap-2 transition-colors ${
                      targetYear === yr
                        ? 'bg-accent-soft border-accent text-accent'
                        : 'bg-[#FAFAFB] dark:bg-[#0B0D10] border-[#E5E7EB] dark:border-[#222834] text-[#64748B]'
                    }`}
                  >
                    {targetYear === yr && <Check className="w-4 h-4" />}
                    {track} {yr}
                  </button>
                ))}
              </div>
            </div>

            {/* Target Score Slider */}
            <div>
              <div className="flex items-center justify-between mb-2">
                <label className="text-xs font-medium text-[#64748B]">Dream Target Score</label>
                <span className="font-mono text-base font-bold text-accent tabular-nums">
                  {targetScore} / {maxScore}
                </span>
              </div>
              <input
                type="range"
                min={minSlider}
                max={maxScore}
                step={track === 'NEET' ? 5 : 5}
                value={targetScore}
                onChange={(e) => setTargetScore(Number(e.target.value))}
                className="w-full accent-[var(--accent)] cursor-pointer"
              />
              <div className="flex justify-between text-[11px] font-mono text-[#64748B] mt-1 tabular-nums">
                <span>{minSlider}</span>
                <span>
                  {track === 'NEET' ? 'Safe Govt MBBS: 655+' : '99%ile NIT: 195+'}
                </span>
                <span>{maxScore}</span>
              </div>
            </div>

            <button
              type="button"
              onClick={() => onComplete(track, name, targetYear, targetScore)}
              className="w-full py-3.5 px-5 rounded-xl bg-accent hover:bg-accent-hover text-white font-semibold text-sm flex items-center justify-center gap-2 transition-colors"
            >
              Start Preparing <ArrowRight className="w-4 h-4" />
            </button>
          </div>
        )}
      </div>
    </div>
  );
};
