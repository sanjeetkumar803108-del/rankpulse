import React from 'react';
import { Award, ChevronRight } from 'lucide-react';
import { FEATURE_ICONS } from '../assets/featureIcons';
import { ExamStreamType } from './ExamGoalViews';
import { ExamAttempt, ExamTrack, LiveExamMeta, MistakeEntry, NavTab, PlanTier } from '../types';

interface HomeDashboardProps {
  studentName?: string;
  track: ExamTrack;
  activeStream: ExamStreamType;
  targetScore?: number;
  planTier: PlanTier;
  latestAttempt?: ExamAttempt;
  liveExam?: LiveExamMeta;
  mistakes: Record<string, MistakeEntry>;
  bookmarkCount: number;
  completedTaskIds: string[];
  streakDays?: number;
  onNavigateTab: (tab: NavTab) => void;
  onStartExam: (exam: LiveExamMeta) => void;
  onOpenResult: (attempt: ExamAttempt) => void;
  onStartMixedDrill: () => void;
  onOpenPricing: () => void;
  onOpenProfile?: () => void;
  onOpenChapterwise?: () => void;
  onOpenSection: (
    section: 'pyqs' | 'exemplar' | 'syllabus' | 'history' | 'bookmarks' | 'mistakes' | 'formulas' | 'custom-test' | 'tracker' | 'today' | 'goals' | 'settings' | 'mega'
  ) => void;
}

interface FeatureCardProps {
  title: string;
  subtitle: string;
  iconSrc?: string;
  iconAlt?: string;
  iconNode?: React.ReactNode;
  onClick: () => void;
  featured?: boolean;
}

/**
 * Tactile, elevated card box for each Home feature in both Light and AMOLED Dark mode.
 */
const FeatureCard: React.FC<FeatureCardProps> = ({
  title,
  subtitle,
  iconSrc,
  iconAlt = '',
  iconNode,
  onClick,
  featured = false,
}) => {
  const surfaceClasses = featured
    ? 'bg-gradient-to-br from-white via-white to-slate-50/90 dark:from-[#111622] dark:via-[#0D1017] dark:to-[#0A0D14] border-slate-200/95 dark:border-white/[0.12]'
    : 'bg-white dark:bg-[#0D1017] border-slate-200/85 dark:border-white/[0.09] dark:hover:bg-[#121722]';

  return (
    <button
      type="button"
      onClick={onClick}
      className={`group relative w-full p-3.5 sm:p-4 rounded-[20px] border flex items-center justify-between gap-3.5 text-left transition-all duration-200 active:scale-[0.985] shadow-[0_2px_10px_-2px_rgba(15,23,42,0.06),0_1px_2px_rgba(15,23,42,0.04)] dark:shadow-[inset_0_1px_0_rgba(255,255,255,0.06),0_6px_20px_-6px_rgba(0,0,0,0.75)] hover:border-slate-300 dark:hover:border-white/[0.16] hover:shadow-[0_6px_18px_-4px_rgba(15,23,42,0.10)] ${surfaceClasses}`}
    >
      <div className="w-[52px] h-[52px] rounded-2xl bg-slate-50 dark:bg-white/[0.04] p-0.5 ring-1 ring-slate-200/80 dark:ring-white/[0.10] shadow-sm shrink-0 overflow-hidden">
        {iconNode ? (
          iconNode
        ) : (
          <img
            src={iconSrc}
            alt={iconAlt}
            className="w-full h-full rounded-[14px] object-cover group-hover:scale-105 transition-transform duration-200"
          />
        )}
      </div>

      <div className="flex-1 min-w-0">
        <div className="font-display font-bold text-[15px] leading-snug text-slate-900 dark:text-white truncate">
          {title}
        </div>
        <p className="text-xs text-slate-500 dark:text-slate-400 mt-0.5 leading-relaxed line-clamp-2">
          {subtitle}
        </p>
      </div>

      <div className="w-7 h-7 rounded-full bg-slate-100/90 dark:bg-white/[0.05] border border-slate-200/60 dark:border-white/[0.06] flex items-center justify-center text-slate-400 dark:text-slate-500 group-hover:text-slate-700 dark:group-hover:text-white group-hover:bg-slate-200/80 dark:group-hover:bg-white/[0.12] group-hover:translate-x-0.5 transition-all shrink-0">
        <ChevronRight className="w-4 h-4" />
      </div>
    </button>
  );
};

export const HomeDashboard: React.FC<HomeDashboardProps> = ({
  activeStream,
  planTier,
  mistakes,
  bookmarkCount,
  onNavigateTab,
  onOpenPricing,
  onOpenSection,
}) => {
  const streamName = activeStream === 'NEET' ? 'NEET UG' : 'JEE Main';
  const mistakeCount = Object.keys(mistakes).length;

  return (
    <div className="space-y-6 pb-8">
      {/* Top Featured Dashboard Card */}
      <FeatureCard
        title="Dashboard"
        subtitle="Your practice at a glance"
        iconSrc={FEATURE_ICONS.dashboard}
        iconAlt="Dashboard"
        featured
        onClick={() => onOpenSection('today')}
      />

      {/* Study Section */}
      <section className="space-y-3">
        <div className="flex items-center justify-between px-1">
          <div className="flex items-center gap-2.5">
            <span className="w-1 h-5 rounded-full bg-slate-900 dark:bg-white" />
            <h2 className="font-display font-bold text-lg text-slate-900 dark:text-white">Study</h2>
          </div>
          <span className="text-[11px] font-semibold text-slate-400 dark:text-slate-500">
            7 Features
          </span>
        </div>

        <div className="space-y-3">
          <FeatureCard
            title="Past Years Questions"
            subtitle={`${streamName} chapter & year-wise PYQs`}
            iconSrc={FEATURE_ICONS.pyqs}
            iconAlt="Past Years Questions"
            onClick={() => onOpenSection('pyqs')}
          />

          <FeatureCard
            title="NCERT Exemplar"
            subtitle="Class 11 & 12 MCQs & Subjective"
            iconSrc={FEATURE_ICONS.exemplar}
            iconAlt="NCERT Exemplar"
            onClick={() => onOpenSection('exemplar')}
          />

          <FeatureCard
            title="Exam Syllabus"
            subtitle={`${streamName} chapter-wise syllabus`}
            iconSrc={FEATURE_ICONS.syllabus}
            iconAlt="Exam Syllabus"
            onClick={() => onOpenSection('syllabus')}
          />

          <FeatureCard
            title="My Tests History"
            subtitle="View your past test results"
            iconSrc={FEATURE_ICONS.history}
            iconAlt="My Tests History"
            onClick={() => onOpenSection('history')}
          />

          <FeatureCard
            title="Bookmark Questions"
            subtitle={`Saved favourite questions (${bookmarkCount})`}
            iconSrc={FEATURE_ICONS.bookmarks}
            iconAlt="Bookmark Questions"
            onClick={() => onOpenSection('bookmarks')}
          />

          <FeatureCard
            title="Mistake Bank (Error Log)"
            subtitle={
              mistakeCount > 0
                ? `${mistakeCount} wrong ${mistakeCount === 1 ? 'question' : 'questions'} · Reason-wise retry`
                : 'Auto-saved wrong questions & retry'
            }
            iconSrc={FEATURE_ICONS.mistakeBank}
            iconAlt="Mistake Bank"
            onClick={() => onOpenSection('mistakes')}
          />

          <FeatureCard
            title="Formula & Revision Sheets"
            subtitle="Verified 1-page formulas + AI mistake flashcards"
            iconSrc={FEATURE_ICONS.formulaSheets}
            iconAlt="Formula & Revision Sheets"
            onClick={() => onOpenSection('formulas')}
          />
        </div>
      </section>

      {/* Tools Section */}
      <section className="space-y-3">
        <div className="flex items-center justify-between px-1">
          <div className="flex items-center gap-2.5">
            <span className="w-1 h-5 rounded-full bg-amber-400" />
            <h2 className="font-display font-bold text-lg text-slate-900 dark:text-white">Tools</h2>
          </div>
          <span className="text-[11px] font-semibold text-slate-400 dark:text-slate-500">
            5 Tools
          </span>
        </div>

        <div className="space-y-3">
          <FeatureCard
            title="Custom Test Builder"
            subtitle={`Mix any ${streamName} chapters · Set Qs & timer`}
            iconSrc={FEATURE_ICONS.customTest}
            iconAlt="Custom Test Builder"
            onClick={() => onOpenSection('custom-test')}
          />

          <FeatureCard
            title="Sunday Mega Test"
            subtitle="Free All-India test & prizes"
            iconSrc={FEATURE_ICONS.sundayMegaTest}
            iconAlt="Sunday Mega Test"
            onClick={() => onOpenSection('mega')}
          />

          <FeatureCard
            title="Preparation Tracker"
            subtitle={`${streamName} chapter progress tracker`}
            iconSrc={FEATURE_ICONS.tracker}
            iconAlt="Preparation Tracker"
            onClick={() => onOpenSection('tracker')}
          />

          <FeatureCard
            title="All-India Live Tests"
            subtitle="15 NTA mocks & rank predictor"
            iconSrc={FEATURE_ICONS.liveTests}
            iconAlt="All-India Live Tests"
            onClick={() => onNavigateTab('exams')}
          />

          <FeatureCard
            title="AI 3-Day Recovery Plan"
            subtitle="Weak chapter & mistake fixer"
            iconSrc={FEATURE_ICONS.aiPlan}
            iconAlt="AI 3-Day Recovery Plan"
            onClick={() => onNavigateTab('plan')}
          />
        </div>
      </section>

      {/* Help & Others Section */}
      <section className="space-y-3">
        <div className="flex items-center gap-2.5 px-1">
          <span className="w-1 h-5 rounded-full bg-emerald-400" />
          <h2 className="font-display font-bold text-lg text-emerald-600 dark:text-emerald-400">
            Help &amp; Others
          </h2>
        </div>

        <div className="rounded-[20px] p-4 bg-gradient-to-br from-white via-amber-50/40 to-sky-50/40 dark:from-[#12151E] dark:via-[#0E1118] dark:to-[#0A0D14] border border-slate-200/90 dark:border-amber-400/20 shadow-[0_2px_12px_-2px_rgba(15,23,42,0.06)] dark:shadow-[inset_0_1px_0_rgba(255,255,255,0.07),0_8px_24px_-6px_rgba(0,0,0,0.8)] flex items-center justify-between gap-3.5">
          <div className="flex items-center gap-3.5 min-w-0">
            <div className="w-12 h-12 rounded-2xl bg-amber-500/10 dark:bg-amber-400/15 border border-amber-500/25 dark:border-amber-400/30 flex items-center justify-center shrink-0 shadow-sm">
              <Award className="w-6 h-6 text-amber-500 dark:text-amber-400" />
            </div>
            <div className="space-y-0.5 min-w-0">
              <h3 className="font-display font-bold text-[15px] text-slate-900 dark:text-white truncate">
                {planTier === 'FREE' ? 'RankPulse Pass' : `Active: ${planTier}`}
              </h3>
              <p className="text-xs text-slate-500 dark:text-slate-400 leading-relaxed line-clamp-2">
                All PDFs, 15 mocks &amp; AI analytics
              </p>
            </div>
          </div>

          <button
            type="button"
            onClick={onOpenPricing}
            className="px-4 py-2.5 rounded-xl bg-slate-900 hover:bg-slate-800 dark:bg-[#E0F2FE] dark:hover:bg-white text-white dark:text-slate-900 text-xs font-bold shrink-0 shadow-sm transition-colors"
          >
            {planTier === 'FREE' ? 'Get Pass' : 'Manage'}
          </button>
        </div>
      </section>
    </div>
  );
};
