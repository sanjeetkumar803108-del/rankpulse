import React, { useEffect, useRef } from 'react';

interface RankPulseSplashProps {
  stage: 'active' | 'revealing';
  onStartReveal: () => void;
  onComplete: () => void;
}

const BRAND_LETTERS = [
  { char: 'R', delay: '0.04s' },
  { char: 'a', delay: '0.08s' },
  { char: 'n', delay: '0.12s' },
  { char: 'k', delay: '0.16s' },
  { char: 'P', delay: '0.21s' },
  { char: 'u', delay: '0.25s' },
  { char: 'l', delay: '0.29s' },
  { char: 's', delay: '0.33s' },
  { char: 'e', delay: '0.37s' },
];

const LINE_SPARKLES = [
  { left: '18%', delay: '0.68s', size: 10 },
  { left: '46%', delay: '0.82s', size: 12 },
  { left: '72%', delay: '0.96s', size: 10 },
  { left: '90%', delay: '1.08s', size: 11 },
];

const INFINITY_SPARKLES = [
  { top: '16%', left: '22%', delay: '1.46s', size: 12 },
  { top: '20%', left: '78%', delay: '1.54s', size: 13 },
  { top: '76%', left: '18%', delay: '1.60s', size: 11 },
  { top: '80%', left: '76%', delay: '1.66s', size: 12 },
  { top: '8%', left: '50%', delay: '1.56s', size: 14 },
  { top: '88%', left: '50%', delay: '1.70s', size: 11 },
];

const INFINITY_PATH =
  'M 120 60 C 145 20, 210 20, 210 60 C 210 100, 145 100, 120 60 C 95 20, 30 20, 30 60 C 30 100, 95 100, 120 60';

function FourPointStar({ size }: { size: number }) {
  return (
    <svg
      width={size}
      height={size}
      viewBox="0 0 24 24"
      fill="none"
      aria-hidden="true"
    >
      <path
        d="M12 1L14.3 9.7L23 12L14.3 14.3L12 23L9.7 14.3L1 12L9.7 9.7L12 1Z"
        fill="#e0f2fe"
      />
    </svg>
  );
}

/**
 * 60fps GPU-composited launch splash (zero blur/clip-path/feGaussianBlur repaints):
 * 1) Crisp "RankPulse" entrance
 * 2) Word-by-word "Learn to Infinity" + miracle line
 * 3) Neon glowing Infinity (∞) emblem with orbiting light pulse
 * 4) Smooth portal burst fading directly into the already-mounted Home screen
 */
export function RankPulseSplash({ stage, onStartReveal, onComplete }: RankPulseSplashProps) {
  const onStartRevealRef = useRef(onStartReveal);
  const onCompleteRef = useRef(onComplete);
  onStartRevealRef.current = onStartReveal;
  onCompleteRef.current = onComplete;

  useEffect(() => {
    const prefersReduced =
      typeof window !== 'undefined' &&
      window.matchMedia('(prefers-reduced-motion: reduce)').matches;

    const revealDelay = prefersReduced ? 320 : 1880;
    const completeDelay = prefersReduced ? 560 : 2320;

    const revealTimer = window.setTimeout(() => {
      onStartRevealRef.current();
    }, revealDelay);

    const completeTimer = window.setTimeout(() => {
      onCompleteRef.current();
    }, completeDelay);

    return () => {
      window.clearTimeout(revealTimer);
      window.clearTimeout(completeTimer);
    };
  }, []);

  return (
    <div
      className={`fixed inset-0 z-[120] flex items-center justify-center overflow-hidden select-none p-6 ${
        stage === 'revealing'
          ? 'pointer-events-none animate-splash-fade-out'
          : 'pointer-events-auto'
      }`}
      style={{
        backgroundColor: '#000000',
        contain: 'layout style paint',
        willChange: 'opacity',
      }}
      aria-label="RankPulse launching"
    >
      {/* Lightweight Static Ambient Cosmic Radial Glow (zero blur filter) */}
      <div
        className="absolute inset-0 pointer-events-none"
        style={{
          background:
            'radial-gradient(circle at 50% 50%, rgba(56, 189, 248, 0.14) 0%, rgba(139, 92, 246, 0.09) 26%, rgba(0, 0, 0, 0) 60%)',
        }}
        aria-hidden="true"
      />

      {/* Act 1 & Act 2: RankPulse + "Learn to Infinity" + Miracle Line */}
      <div className="relative z-10 flex flex-col items-center justify-center animate-brand-dissolve">
        <h1
          className="flex items-center justify-center font-display font-black text-[50px] sm:text-6xl tracking-[0.02em]"
          aria-label="RankPulse"
        >
          {BRAND_LETTERS.map((item, idx) => (
            <span
              key={idx}
              className="inline-block text-white animate-letter-emerge"
              style={{ animationDelay: item.delay }}
            >
              {item.char}
            </span>
          ))}
        </h1>

        <p className="mt-3 flex items-center justify-center gap-2.5 text-sm sm:text-base font-semibold tracking-[0.26em] uppercase">
          <span className="inline-block text-slate-200 animate-tagline-word-1">Learn</span>
          <span className="inline-block text-slate-300 animate-tagline-word-2">to</span>
          <span className="inline-block bg-gradient-to-r from-cyan-300 via-white to-violet-300 bg-clip-text text-transparent animate-tagline-word-3">
            Infinity
          </span>
        </p>

        {/* Miracle Line with GPU-translated Spark & Stardust */}
        <div className="mt-3 relative w-56 sm:w-64 h-5 flex items-center justify-center">
          <div className="h-[2px] w-full rounded-full bg-gradient-to-r from-transparent via-cyan-300 to-violet-400 animate-miracle-line" />

          <div className="absolute inset-y-0 left-0 w-full flex items-center pointer-events-none">
            <div className="animate-miracle-spark flex items-center justify-center">
              <span className="block w-2 h-2 rounded-full bg-white" />
              <span className="absolute">
                <FourPointStar size={14} />
              </span>
            </div>
          </div>

          {LINE_SPARKLES.map((sp, i) => (
            <span
              key={i}
              className="absolute top-1/2 -translate-x-1/2 -translate-y-1/2 animate-miracle-twinkle"
              style={{ left: sp.left, animationDelay: sp.delay }}
            >
              <FourPointStar size={sp.size} />
            </span>
          ))}
        </div>
      </div>

      {/* Act 3 & Act 4: Center Neon Infinity Sign (∞) — layered strokes instead of heavy feGaussianBlur */}
      <div className="absolute inset-0 flex items-center justify-center z-20 pointer-events-none">
        <div
          className={
            stage === 'revealing'
              ? 'relative flex items-center justify-center animate-infinity-burst'
              : 'relative flex items-center justify-center animate-infinity-container'
          }
        >
          <div className={stage === 'active' ? 'relative animate-infinity-pulse' : 'relative'}>
            {/* Soft Static Radial Halo behind ∞ (no CSS blur filter) */}
            <div
              className="absolute -inset-12 rounded-full pointer-events-none"
              style={{
                background:
                  'radial-gradient(circle, rgba(56,189,248,0.28) 0%, rgba(167,139,250,0.16) 42%, rgba(0,0,0,0) 70%)',
              }}
              aria-hidden="true"
            />

            <svg
              width="220"
              height="110"
              viewBox="0 0 240 120"
              fill="none"
              xmlns="http://www.w3.org/2000/svg"
              className="relative overflow-visible"
              aria-hidden="true"
            >
              <defs>
                <linearGradient id="infinityStrokeGrad" x1="20" y1="60" x2="220" y2="60" gradientUnits="userSpaceOnUse">
                  <stop offset="0%" stopColor="#38bdf8" />
                  <stop offset="30%" stopColor="#e0f2fe" />
                  <stop offset="55%" stopColor="#a78bfa" />
                  <stop offset="80%" stopColor="#34d399" />
                  <stop offset="100%" stopColor="#38bdf8" />
                </linearGradient>
              </defs>

              {/* Layer A: Wide Soft Outer Neon Glow (no feGaussianBlur!) */}
              <path
                d={INFINITY_PATH}
                pathLength={100}
                strokeDasharray="100"
                stroke="url(#infinityStrokeGrad)"
                strokeWidth="16"
                strokeLinecap="round"
                opacity="0.16"
                className="animate-infinity-draw"
              />

              {/* Layer B: Mid Neon Bloom */}
              <path
                d={INFINITY_PATH}
                pathLength={100}
                strokeDasharray="100"
                stroke="url(#infinityStrokeGrad)"
                strokeWidth="8.5"
                strokeLinecap="round"
                opacity="0.34"
                className="animate-infinity-draw"
              />

              {/* Layer C: Crisp Luminous Primary Stroke */}
              <path
                d={INFINITY_PATH}
                pathLength={100}
                strokeDasharray="100"
                stroke="url(#infinityStrokeGrad)"
                strokeWidth="3.8"
                strokeLinecap="round"
                className="animate-infinity-draw"
              />

              {/* Layer D: Orbiting White Light-Pulse */}
              <path
                d={INFINITY_PATH}
                pathLength={100}
                strokeDasharray="16 84"
                stroke="#ffffff"
                strokeWidth="4.2"
                strokeLinecap="round"
                className="animate-infinity-orbit"
              />
            </svg>

            {/* Twinkling 4-Point Sparkles around the Infinity Lobes */}
            {INFINITY_SPARKLES.map((sp, i) => (
              <span
                key={i}
                className="absolute -translate-x-1/2 -translate-y-1/2 animate-miracle-twinkle"
                style={{ top: sp.top, left: sp.left, animationDelay: sp.delay }}
              >
                <FourPointStar size={sp.size} />
              </span>
            ))}
          </div>
        </div>
      </div>

      {/* Act 4: GPU-composited Portal Ring */}
      {stage === 'revealing' && (
        <div
          className="absolute w-36 h-36 rounded-full border-2 border-cyan-300/75 animate-portal-ring pointer-events-none"
          aria-hidden="true"
        />
      )}
    </div>
  );
}
