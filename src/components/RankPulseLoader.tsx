import React from 'react';
import { Zap } from 'lucide-react';

interface RankPulseLoaderProps {
  visible: boolean;
  label?: string;
  sublabel?: string;
}

export const RankPulseLoader: React.FC<RankPulseLoaderProps> = ({ visible }) => {
  if (!visible) return null;

  return (
    <div
      role="status"
      aria-label="Loading"
      className="fixed inset-0 z-[120] h-[100dvh] w-screen flex items-center justify-center p-0 sm:p-3 pointer-events-auto"
    >
      {/* Strictly confined inside the mobile screen frame */}
      <div className="w-full max-w-[420px] h-full sm:h-[844px] sm:max-h-[92vh] sm:rounded-[44px] sm:border-[8px] sm:border-transparent bg-white/75 dark:bg-[#070B16]/80 backdrop-blur-md flex items-center justify-center overflow-hidden animate-loader-fade">
        {/* Pure Minimal Quantum Orbit & Pulse Animation (Zero Text) */}
        <div className="relative w-24 h-24 flex items-center justify-center">
          {/* Outer Expanding Pulse Ring */}
          <div className="absolute inset-0 rounded-full border-2 border-accent-solid/35 animate-pulse-ring" />

          {/* Outer Rotating Dashed Orbit */}
          <svg
            className="absolute inset-0 w-24 h-24 text-accent animate-spin-slow"
            viewBox="0 0 96 96"
            fill="none"
          >
            <circle
              cx="48"
              cy="48"
              r="43"
              stroke="currentColor"
              strokeWidth="3"
              strokeLinecap="round"
              strokeDasharray="52 22 14 22"
              opacity="0.9"
            />
          </svg>

          {/* Inner Counter-Rotating Arc */}
          <svg
            className="absolute inset-2.5 w-[76px] h-[76px] text-accent animate-spin-reverse"
            viewBox="0 0 76 76"
            fill="none"
          >
            <circle
              cx="38"
              cy="38"
              r="31"
              stroke="currentColor"
              strokeWidth="2.5"
              strokeLinecap="round"
              strokeDasharray="34 38"
              opacity="0.5"
            />
          </svg>

          {/* Center Glowing Core */}
          <div className="relative w-12 h-12 rounded-2xl bg-accent text-white flex items-center justify-center shadow-xl shadow-accent/35">
            <Zap className="w-6 h-6 fill-current animate-pulse" />
          </div>
        </div>
      </div>
    </div>
  );
};
