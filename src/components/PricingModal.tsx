import React, { useState } from 'react';
import { Check, Crown, ShieldCheck, Smartphone, X } from 'lucide-react';
import { PlanTier } from '../types';
import { useBackHandler } from '../lib/backNavigation';

interface PricingModalProps {
  currentTier: PlanTier;
  onSelectTier: (tier: PlanTier) => void;
  onClose: () => void;
}

export const PricingModal: React.FC<PricingModalProps> = ({
  currentTier,
  onSelectTier,
  onClose,
}) => {
  const [checkoutTier, setCheckoutTier] = useState<'PYQ_49' | 'PRO_499' | 'ULTRA_999' | null>(null);
  const [upiApp, setUpiApp] = useState<'PhonePe' | 'GPay' | 'Paytm'>('PhonePe');

  useBackHandler(
    true,
    () => {
      if (checkoutTier) {
        setCheckoutTier(null);
        return true;
      }
      onClose();
      return true;
    },
    45
  );

  const handleConfirmDemoPay = () => {
    if (!checkoutTier) return;
    onSelectTier(checkoutTier);
    setCheckoutTier(null);
    onClose();
  };

  return (
    <div className="fixed inset-0 z-50 bg-black/55 backdrop-blur-sm flex items-center justify-center p-4">
      <div className="w-full max-w-2xl rounded-2xl bg-white dark:bg-[#14181F] border border-[#E5E7EB] dark:border-[#222834] p-6 sm:p-7 space-y-6 max-h-[90vh] overflow-y-auto">
        <div className="flex items-start justify-between gap-3">
          <div>
            <span className="text-xs font-semibold text-accent uppercase tracking-wider">
              Student-First Pricing
            </span>
            <h2 className="font-display text-xl sm:text-2xl font-bold mt-0.5">
              Zero Ads. Pure Exam Focus.
            </h2>
          </div>
          <button
            type="button"
            onClick={onClose}
            className="p-2 rounded-lg border border-[#E5E7EB] dark:border-[#222834] text-[#64748B]"
          >
            <X className="w-4 h-4" />
          </button>
        </div>

        {checkoutTier ? (
          <div className="p-5 rounded-2xl bg-[#FAFAFB] dark:bg-[#0B0D10] border border-[#E5E7EB] dark:border-[#222834] space-y-4">
            <div className="flex items-center justify-between">
              <div>
                <div className="text-xs text-[#64748B]">Frontend Demo UPI Checkout</div>
                <div className="font-display font-bold text-base">
                  {checkoutTier === 'PYQ_49'
                    ? 'PYQ Mastery Pass (3 Months) — ₹49'
                    : checkoutTier === 'PRO_499'
                      ? '15 Real Live Exams Pro — ₹499'
                      : 'NEET Ultra + Real Teacher Support (1 Year) — ₹999'}
                </div>
              </div>
              <button
                type="button"
                onClick={() => setCheckoutTier(null)}
                className="text-xs font-semibold text-[#64748B] underline"
              >
                Back
              </button>
            </div>

            <div className="grid grid-cols-3 gap-2.5">
              {(['PhonePe', 'GPay', 'Paytm'] as const).map((app) => (
                <button
                  key={app}
                  type="button"
                  onClick={() => setUpiApp(app)}
                  className={`py-2.5 px-3 rounded-xl border text-xs font-semibold flex items-center justify-center gap-1.5 ${
                    upiApp === app
                      ? 'bg-accent-soft border-accent text-accent'
                      : 'bg-white dark:bg-[#14181F] border-[#E5E7EB] dark:border-[#222834]'
                  }`}
                >
                  <Smartphone className="w-3.5 h-3.5" />
                  {app}
                </button>
              ))}
            </div>

            <button
              type="button"
              onClick={handleConfirmDemoPay}
              className="w-full py-3 rounded-xl bg-accent hover:bg-accent-hover text-white text-sm font-semibold flex items-center justify-center gap-2 transition-colors"
            >
              <ShieldCheck className="w-4 h-4" />
              Pay {checkoutTier === 'PYQ_49' ? '₹49' : checkoutTier === 'PRO_499' ? '₹499' : '₹999'} via {upiApp} (Instant Demo Unlock)
            </button>
            <p className="text-[11px] text-center text-[#64748B]">
              Yeh frontend preview mode hai — bina paisa kate saare locked features turant khul jayenge!
            </p>
          </div>
        ) : (
          <div className="grid grid-cols-1 sm:grid-cols-3 gap-3.5">
            {/* Plan 1: ₹49 */}
            <div className="p-4 rounded-2xl bg-[#FAFAFB] dark:bg-[#070B16] border border-[#E5E7EB] dark:border-[#17233B] flex flex-col justify-between gap-4">
              <div>
                <div className="text-[11px] font-semibold text-[#64748B]">PYQ MASTERY PASS</div>
                <div className="mt-1.5 flex items-baseline gap-1">
                  <span className="font-mono text-2xl font-bold tabular-nums">₹49</span>
                  <span className="text-[11px] text-[#64748B]">/ 3 Months</span>
                </div>
                <p className="text-[11px] text-[#64748B] mt-1.5 leading-relaxed">
                  Self-study ke liye best — 20 saal ke chapterwise PYQs aur PDFs.
                </p>

                <ul className="mt-3 space-y-1.5 text-[11px]">
                  {[
                    '20-Yr NEET & JEE Chapterwise PYQs',
                    'High-Yield Printable Chapter PDFs',
                    'Mistake Bank + Reason Tagging',
                    'AI Mentor Hints & Short Tricks',
                  ].map((f) => (
                    <li key={f} className="flex items-start gap-1.5">
                      <Check className="w-3.5 h-3.5 text-accent shrink-0 mt-0.5" />
                      <span>{f}</span>
                    </li>
                  ))}
                </ul>
              </div>

              <button
                type="button"
                disabled={currentTier === 'PYQ_49' || currentTier === 'PRO_499' || currentTier === 'ULTRA_999'}
                onClick={() => setCheckoutTier('PYQ_49')}
                className="w-full py-2.5 rounded-xl border border-[#E5E7EB] dark:border-[#17233B] bg-white dark:bg-[#0B1224] hover:border-accent disabled:opacity-50 text-xs font-semibold"
              >
                {currentTier === 'PYQ_49' || currentTier === 'PRO_499' || currentTier === 'ULTRA_999'
                  ? 'Already Unlocked'
                  : 'Get ₹49 Pass'}
              </button>
            </div>

            {/* Plan 2: ₹499 */}
            <div className="p-4 rounded-2xl bg-white dark:bg-[#0B1224] border-2 border-accent flex flex-col justify-between gap-4 relative shadow-sm">
              <div>
                <div className="flex items-center justify-between">
                  <span className="text-[11px] font-semibold text-accent inline-flex items-center gap-1">
                    <Crown className="w-3 h-3" /> REAL EXAM PRO
                  </span>
                  <span className="text-[9px] font-bold px-1.5 py-0.5 rounded-full bg-accent-soft text-accent">
                    Top Choice
                  </span>
                </div>
                <div className="mt-1.5 flex items-baseline gap-1">
                  <span className="font-mono text-2xl font-bold tabular-nums">₹499</span>
                  <span className="text-[11px] text-[#64748B]">/ 6 Months</span>
                </div>
                <p className="text-[11px] text-[#64748B] mt-1.5 leading-relaxed">
                  15 Real Live Exams + 24L Rank Predictor + 3-Day Plan.
                </p>

                <ul className="mt-3 space-y-1.5 text-[11px]">
                  {[
                    'Everything in ₹49 Pass included',
                    '15 Scheduled Real Live NTA Mocks',
                    '24L/14L Scale All-India Rank Curve',
                    'AI 3-Day Weakness Recovery Roadmap',
                  ].map((f) => (
                    <li key={f} className="flex items-start gap-1.5">
                      <Check className="w-3.5 h-3.5 text-accent shrink-0 mt-0.5" />
                      <span>{f}</span>
                    </li>
                  ))}
                </ul>
              </div>

              <button
                type="button"
                disabled={currentTier === 'PRO_499' || currentTier === 'ULTRA_999'}
                onClick={() => setCheckoutTier('PRO_499')}
                className="w-full py-2.5 rounded-xl bg-accent hover:bg-accent-hover disabled:opacity-50 text-white text-xs font-semibold transition-colors"
              >
                {currentTier === 'PRO_499' || currentTier === 'ULTRA_999' ? 'Active Plan ✓' : 'Get Pro — ₹499'}
              </button>
            </div>

            {/* Plan 3: ₹999 NEET Ultra + Teacher Support */}
            <div className="p-4 rounded-2xl bg-gradient-to-b from-amber-500/10 via-amber-500/5 to-transparent dark:bg-[#0B1224] border-2 border-amber-500/50 flex flex-col justify-between gap-4 relative shadow-sm">
              <div>
                <div className="flex items-center justify-between">
                  <span className="text-[11px] font-bold text-amber-500 inline-flex items-center gap-1">
                    👑 NEET ULTRA + MENTOR
                  </span>
                  <span className="text-[9px] font-bold px-1.5 py-0.5 rounded-full bg-amber-500/20 text-amber-400">
                    1-on-1 Faculty
                  </span>
                </div>
                <div className="mt-1.5 flex items-baseline gap-1">
                  <span className="font-mono text-2xl font-bold tabular-nums text-amber-500">₹999</span>
                  <span className="text-[11px] text-[#64748B]">/ 1 Full Year</span>
                </div>
                <p className="text-[11px] text-[#64748B] mt-1.5 leading-relaxed">
                  Real Doctor/Kota Faculty WhatsApp doubt support + Strategy calls.
                </p>

                <ul className="mt-3 space-y-1.5 text-[11px]">
                  {[
                    '1-on-1 Real Doctor/Faculty Doubt Desk',
                    'Dedicated WhatsApp Priority Support',
                    'Weekly 1-on-1 Performance Reviews',
                    'All 15 Live Tests + PYQ Vault (1 Year)',
                  ].map((f) => (
                    <li key={f} className="flex items-start gap-1.5">
                      <Check className="w-3.5 h-3.5 text-amber-500 shrink-0 mt-0.5" />
                      <span>{f}</span>
                    </li>
                  ))}
                </ul>
              </div>

              <button
                type="button"
                disabled={currentTier === 'ULTRA_999'}
                onClick={() => setCheckoutTier('ULTRA_999')}
                className="w-full py-2.5 rounded-xl bg-amber-500 hover:bg-amber-600 disabled:opacity-50 text-white text-xs font-bold transition-colors shadow-sm shadow-amber-500/20"
              >
                {currentTier === 'ULTRA_999' ? 'Ultra Active ✓' : 'Get Teacher Support — ₹999'}
              </button>
            </div>
          </div>
        )}
      </div>
    </div>
  );
};
