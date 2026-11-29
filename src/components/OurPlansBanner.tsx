import React, { useEffect, useRef, useState } from 'react';
import { ChevronLeft, ChevronRight } from 'lucide-react';
import { PlanTier } from '../types';

interface PlanBannerItem {
  id: string;
  name: string;
  price: string;
  badge: string;
  image: string;
  tier: PlanTier;
}

const PLANS: PlanBannerItem[] = [
  {
    id: 'plan-49',
    name: 'PYQ Mastery Pass',
    price: '₹49',
    badge: '⚡ Best for Self-Study',
    image: '/plans/plan-49.svg',
    tier: 'PYQ_49',
  },
  {
    id: 'plan-499-neet',
    name: 'NEET Pro Live Exam Series',
    price: '₹499',
    badge: '🎯 24L All-India Rank',
    image: '/plans/plan-499-neet.svg',
    tier: 'PRO_499',
  },
  {
    id: 'plan-499-jee',
    name: 'JEE Main Pro CBT Series',
    price: '₹499',
    badge: '🚀 14L Scale CRL',
    image: '/plans/plan-499-jee.svg',
    tier: 'PRO_499',
  },
  {
    id: 'plan-999-neet',
    name: 'NEET Ultra + Real Teacher Support',
    price: '₹999',
    badge: '👑 1-on-1 Kota Faculty',
    image: '/plans/plan-999-neet.svg',
    tier: 'ULTRA_999',
  },
];

interface OurPlansBannerProps {
  onOpenPricing: () => void;
}

export const OurPlansBanner: React.FC<OurPlansBannerProps> = ({ onOpenPricing }) => {
  const [currentIndex, setCurrentIndex] = useState(0);
  const [isPaused, setIsPaused] = useState(false);
  const touchStartX = useRef<number | null>(null);
  const touchEndX = useRef<number | null>(null);

  // Auto horizontal scroll every 5 seconds in an infinite loop
  useEffect(() => {
    if (isPaused) return;

    const timer = setInterval(() => {
      setCurrentIndex((prev) => (prev + 1) % PLANS.length);
    }, 5000);

    return () => clearInterval(timer);
  }, [isPaused]);

  const handleNext = () => {
    setCurrentIndex((prev) => (prev + 1) % PLANS.length);
  };

  const handlePrev = () => {
    setCurrentIndex((prev) => (prev - 1 + PLANS.length) % PLANS.length);
  };

  // Touch Swipe Handlers for mobile gestures
  const onTouchStart = (e: React.TouchEvent) => {
    touchStartX.current = e.targetTouches[0].clientX;
  };

  const onTouchMove = (e: React.TouchEvent) => {
    touchEndX.current = e.targetTouches[0].clientX;
  };

  const onTouchEnd = () => {
    if (!touchStartX.current || !touchEndX.current) return;
    const distance = touchStartX.current - touchEndX.current;
    if (distance > 35) {
      handleNext();
    } else if (distance < -35) {
      handlePrev();
    }
    touchStartX.current = null;
    touchEndX.current = null;
  };

  // Clean Single-Card Carousel Styles (No peeking background cards)
  const getCardStyle = (index: number) => {
    const diff = (index - currentIndex + PLANS.length) % PLANS.length;

    if (diff === 0) {
      return {
        transform: 'translateX(0%) scale(1)',
        zIndex: 5,
        opacity: 1,
        pointerEvents: 'auto' as const,
        cursor: 'pointer',
      };
    }

    if (diff === 1) {
      return {
        transform: 'translateX(100%) scale(0.95)',
        zIndex: 1,
        opacity: 0,
        pointerEvents: 'none' as const,
        cursor: 'default',
      };
    }

    if (diff === PLANS.length - 1) {
      return {
        transform: 'translateX(-100%) scale(0.95)',
        zIndex: 1,
        opacity: 0,
        pointerEvents: 'none' as const,
        cursor: 'default',
      };
    }

    return {
      transform: 'translateX(0%) scale(0.9)',
      zIndex: 0,
      opacity: 0,
      pointerEvents: 'none' as const,
      cursor: 'default',
    };
  };

  const handleCardClick = (index: number) => {
    const diff = (index - currentIndex + PLANS.length) % PLANS.length;
    if (diff === 0) {
      onOpenPricing();
    } else if (diff === 1) {
      handleNext();
    } else if (diff === PLANS.length - 1) {
      handlePrev();
    }
  };

  return (
    <section className="relative pt-0">
      {/* Top Middle Semicircle Curved Handwriting Heading (Positioned close right above the card) */}
      <div className="flex items-center justify-center select-none -mb-3 sm:-mb-4 relative z-10">
        <svg
          viewBox="0 0 260 42"
          className="w-56 h-10 overflow-visible"
          aria-label="Our Plans"
        >
          <defs>
            {/* Gentle semicircle arch */}
            <path
              id="ourPlansCurve"
              d="M 15 38 Q 130 8 245 38"
              fill="transparent"
            />
          </defs>
          <text
            className="font-handwriting font-bold tracking-wide fill-accent dark:fill-[#34D399]"
            style={{
              fontFamily: "'Caveat', 'Kalam', cursive",
              fontSize: '30px',
              filter: 'drop-shadow(0 2px 10px rgba(16, 185, 129, 0.35))',
            }}
          >
            <textPath
              href="#ourPlansCurve"
              xlinkHref="#ourPlansCurve"
              startOffset="50%"
              textAnchor="middle"
            >
              ✦ Our Plans ✦
            </textPath>
          </text>
        </svg>
      </div>

      {/* Full-Width Mobile Carousel Stage */}
      <div
        className="relative w-full aspect-[16/9] flex items-center justify-center overflow-hidden rounded-2xl select-none"
        onMouseEnter={() => setIsPaused(true)}
        onMouseLeave={() => setIsPaused(false)}
        onTouchStart={onTouchStart}
        onTouchMove={onTouchMove}
        onTouchEnd={onTouchEnd}
      >
        {PLANS.map((plan, idx) => {
          const style = getCardStyle(idx);
          const isCenter = (idx - currentIndex + PLANS.length) % PLANS.length === 0;

          return (
            <div
              key={plan.id}
              onClick={() => handleCardClick(idx)}
              style={style}
              className={`absolute inset-0 w-full h-full rounded-2xl transition-all duration-500 ease-out origin-center ${
                isCenter
                  ? 'shadow-[0_10px_28px_rgba(0,0,0,0.65)] ring-1 ring-accent/30'
                  : 'pointer-events-none'
              }`}
            >
              <img
                src={plan.image}
                alt={plan.name}
                loading="eager"
                className="w-full h-full object-cover rounded-2xl select-none"
                draggable={false}
              />
            </div>
          );
        })}

        {/* Left Arrow Button */}
        <button
          type="button"
          onClick={(e) => {
            e.stopPropagation();
            handlePrev();
          }}
          aria-label="Previous Plan"
          className="absolute left-1 top-1/2 -translate-y-1/2 w-7 h-7 rounded-full bg-black/65 hover:bg-black/85 backdrop-blur-md text-white flex items-center justify-center transition-all z-10 shadow-md shadow-black/40"
        >
          <ChevronLeft className="w-4 h-4" />
        </button>

        {/* Right Arrow Button */}
        <button
          type="button"
          onClick={(e) => {
            e.stopPropagation();
            handleNext();
          }}
          aria-label="Next Plan"
          className="absolute right-1 top-1/2 -translate-y-1/2 w-7 h-7 rounded-full bg-black/65 hover:bg-black/85 backdrop-blur-md text-white flex items-center justify-center transition-all z-10 shadow-md shadow-black/40"
        >
          <ChevronRight className="w-4 h-4" />
        </button>
      </div>

      {/* 4 Navigation Dots / Indicator Pills */}
      <div className="flex items-center justify-center gap-1.5 pt-0.5">
        {PLANS.map((plan, idx) => (
          <button
            key={plan.id}
            type="button"
            onClick={() => setCurrentIndex(idx)}
            aria-label={`Show ${plan.name}`}
            className={`h-1.5 rounded-full transition-all duration-300 ${
              currentIndex === idx
                ? 'w-6 bg-accent shadow-sm shadow-accent/50'
                : 'w-1.5 bg-slate-300 dark:bg-slate-700 hover:bg-accent/40'
            }`}
          />
        ))}
      </div>
    </section>
  );
};
