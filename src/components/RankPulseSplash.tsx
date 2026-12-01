import React, { useEffect, useRef } from 'react';

interface RankPulseSplashProps {
  stage: 'active' | 'revealing';
  onStartReveal: () => void;
  onComplete: () => void;
}

const BRAND_LETTERS = [
  { char: 'R', delay: '0.08s' },
  { char: 'a', delay: '0.145s' },
  { char: 'n', delay: '0.21s' },
  { char: 'k', delay: '0.275s' },
  { char: 'P', delay: '0.36s' },
  { char: 'u', delay: '0.425s' },
  { char: 'l', delay: '0.49s' },
  { char: 's', delay: '0.555s' },
  { char: 'e', delay: '0.62s' },
];

const LINE_SPARKLES = [
  { left: '16%', delay: '1.27s', size: 10 },
  { left: '42%', delay: '1.50s', size: 12 },
  { left: '68%', delay: '1.74s', size: 10 },
  { left: '89%', delay: '1.94s', size: 11 },
];

const INFINITY_SPARKLES = [
  { top: '16%', left: '22%', delay: '2.70s', size: 12 },
  { top: '20%', left: '78%', delay: '2.82s', size: 14 },
  { top: '76%', left: '18%', delay: '2.92s', size: 11 },
  { top: '80%', left: '76%', delay: '3.00s', size: 13 },
  { top: '8%', left: '50%', delay: '2.86s', size: 15 },
  { top: '88%', left: '50%', delay: '3.06s', size: 12 },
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
      className="drop-shadow-[0_0_6px_rgba(255,255,255,0.9)]"
    >
      <path
        d="M12 1L14.3 9.7L23 12L14.3 14.3L12 23L9.7 14.3L1 12L9.7 9.7L12 1Z"
        fill="url(#sparkStarGrad)"
      />
      <defs>
        <linearGradient id="sparkStarGrad" x1="1" y1="1" x2="23" y2="23" gradientUnits="userSpaceOnUse">
          <stop offset="0%" stopColor="#ffffff" />
          <stop offset="55%" stopColor="#7dd3fc" />
          <stop offset="100%" stopColor="#c4b5fd" />
        </linearGradient>
      </defs>
    </svg>
  );
}

/**
 * Full-screen premium launch splash:
 * 1) Bold "RankPulse" entrance
 * 2) Word-by-word "Learn to Infinity" + traveling magic miracle line
 * 3) Symmetrical glowing Infinity (∞) emblem with orbiting light pulse
 * 4) Radiant portal burst synchronizing with center-out home page reveal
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

    const revealDelay = prefersReduced ? 400 : 3380;
    const completeDelay = prefersReduced ? 700 : 4180;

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
      className="fixed inset-0 z-[120] pointer-events-none flex items-center justify-center overflow-hidden select-none p-6"
      aria-label="RankPulse launching"
    >
      {/* Subtle Ambient Cosmic Aura (pure AMOLED black around outer edges) */}
      <div
        className={`absolute inset-0 transition-opacity duration-500 ${
          stage === 'revealing' ? 'opacity-0' : 'opacity-100'
        }`}
        style={{
          background:
            'radial-gradient(circle at 50% 50%, rgba(56, 189, 248, 0.13) 0%, rgba(139, 92, 246, 0.09) 26%, rgba(0, 0, 0, 0) 62%)',
        }}
        aria-hidden="true"
      />

      {/* Act 1 & Act 2: 3D Letter-by-Letter RankPulse + "Learn to Infinity" + Magic Miracle Line */}
      <div className="relative z-10 flex flex-col items-center justify-center animate-brand-dissolve">
        <div style={{ perspective: '900px', transformStyle: 'preserve-3d' }}>
          <h1
            className="flex items-center justify-center font-display font-black text-[52px] sm:text-6xl tracking-[0.02em]"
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
        </div>

        <p className="mt-3.5 flex items-center justify-center gap-2.5 text-sm sm:text-base font-semibold tracking-[0.26em] uppercase">
          <span className="inline-block text-slate-200 animate-tagline-word-1">Learn</span>
          <span className="inline-block text-slate-300 animate-tagline-word-2">to</span>
          <span className="inline-block bg-gradient-to-r from-cyan-300 via-white to-violet-300 bg-clip-text text-transparent drop-shadow-[0_0_12px_rgba(56,189,248,0.55)] animate-tagline-word-3">
            Infinity
          </span>
        </p>

        {/* Magic Miracle Line with Comet Spark & Stardust */}
        <div className="mt-3 relative w-56 sm:w-64 h-5 flex items-center justify-center">
          <div className="h-[2px] w-full rounded-full bg-gradient-to-r from-transparent via-cyan-300 to-violet-400 shadow-[0_0_12px_rgba(56,189,248,0.85),0_0_24px_rgba(168,85,247,0.5)] animate-miracle-line" />

          {/* Traveling Comet Spark Head */}
          <div className="absolute top-1/2 left-0 animate-miracle-spark flex items-center justify-center">
            <span className="block w-2.5 h-2.5 rounded-full bg-white shadow-[0_0_10px_#ffffff,0_0_22px_#38bdf8,0_0_36px_#a855f7]" />
            <span className="absolute">
              <FourPointStar size={14} />
            </span>
          </div>

          {/* Subtle Stardust Twinkles Along Line */}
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

      {/* Act 3 & Act 4: Center Miracle Infinity Sign (∞) */}
      <div className="absolute inset-0 flex items-center justify-center z-20">
        <div
          className={
            stage === 'revealing'
              ? 'relative flex items-center justify-center animate-infinity-burst'
              : 'relative flex items-center justify-center animate-infinity-container'
          }
        >
          <div className={stage === 'active' ? 'relative animate-infinity-pulse' : 'relative'}>
            {/* Soft Centered Halo behind ∞ */}
            <div
              className="absolute inset-0 -m-6 rounded-full blur-2xl opacity-75"
              style={{
                background:
                  'radial-gradient(circle, rgba(56,189,248,0.32) 0%, rgba(167,139,250,0.22) 45%, rgba(0,0,0,0) 75%)',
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

                <filter id="infinityGlow" x="-40%" y="-40%" width="180%" height="180%">
                  <feGaussianBlur stdDeviation="5" result="blur" />
                  <feMerge>
                    <feMergeNode in="blur" />
                    <feMergeNode in="SourceGraphic" />
                  </feMerge>
                </filter>

                <filter id="infinityAura" x="-50%" y="-50%" width="200%" height="200%">
                  <feGaussianBlur stdDeviation="10" />
                </filter>
              </defs>

              {/* Layer A: Ethereal Outer Aura */}
              <path
                d={INFINITY_PATH}
                pathLength={100}
                strokeDasharray="100"
                stroke="url(#infinityStrokeGrad)"
                strokeWidth="10"
                strokeLinecap="round"
                opacity="0.55"
                filter="url(#infinityAura)"
                className="animate-infinity-draw"
              />

              {/* Layer B: Crisp Luminous Primary Stroke */}
              <path
                d={INFINITY_PATH}
                pathLength={100}
                strokeDasharray="100"
                stroke="url(#infinityStrokeGrad)"
                strokeWidth="3.5"
                strokeLinecap="round"
                filter="url(#infinityGlow)"
                className="animate-infinity-draw"
              />

              {/* Layer C: Living Orbiting Light-Pulse */}
              <path
                d={INFINITY_PATH}
                pathLength={100}
                strokeDasharray="16 84"
                stroke="#ffffff"
                strokeWidth="4.5"
                strokeLinecap="round"
                filter="url(#infinityGlow)"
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

      {/* Act 4: Radiant Center-Out Portal Shockwave Ring */}
      {stage === 'revealing' && (
        <div
          className="absolute w-40 h-40 rounded-full border-2 border-cyan-300/80 shadow-[0_0_40px_rgba(56,189,248,0.75),inset_0_0_30px_rgba(168,85,247,0.5)] animate-portal-ring"
          aria-hidden="true"
        />
      )}
    </div>
  );
}
