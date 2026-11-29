import React from 'react';
import { Award, ChevronRight } from 'lucide-react';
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
    section: 'pyqs' | 'syllabus' | 'history' | 'bookmarks' | 'tracker' | 'today' | 'settings'
  ) => void;
}

export const HomeDashboard: React.FC<HomeDashboardProps> = ({
  activeStream,
  planTier,
  bookmarkCount,
  onNavigateTab,
  onOpenPricing,
  onOpenSection,
}) => {
  const streamName =
    activeStream === 'NEET'
      ? 'NEET UG'
      : activeStream === 'JEE_MAIN'
        ? 'JEE Main'
        : 'JEE Advanced';

  return (
    <div className="space-y-6 pb-6">
      {/* Top Dashboard Strip (Screenshot 2) */}
      <button
        type="button"
        onClick={() => onOpenSection('today')}
        className="w-full py-2 px-1 flex items-center gap-4 text-left hover:bg-slate-100/60 dark:hover:bg-white/[0.03] rounded-xl transition-colors"
      >
        <img
          src="/feature_icons/dashboard.png"
          alt="Dashboard"
          className="w-12 h-12 rounded-2xl object-cover shadow-sm border border-slate-200/70 dark:border-white/10 shrink-0"
        />
        <div className="flex-1 min-w-0">
          <div className="font-display font-bold text-base">Dashboard</div>
          <p className="text-xs text-[#64748B] mt-0.5">Your practice at a glance</p>
        </div>
        <ChevronRight className="w-4 h-4 text-[#64748B]" />
      </button>

      {/* | Study Section */}
      <section className="space-y-2">
        <div className="flex items-center gap-2.5 px-1 mb-2">
          <span className="w-1 h-5 rounded-full bg-slate-900 dark:bg-white" />
          <h2 className="font-display font-bold text-lg">Study</h2>
        </div>

        <div className="space-y-1">
          {/* Past Years Questions */}
          <button
            type="button"
            onClick={() => onOpenSection('pyqs')}
            className="w-full py-3.5 px-2 flex items-center justify-between gap-3.5 rounded-2xl hover:bg-slate-100/70 dark:hover:bg-white/[0.03] active:scale-[0.99] transition-all text-left"
          >
            <div className="flex items-center gap-4 min-w-0">
              <img
                src="/feature_icons/pyqs.png"
                alt="Past Years Questions"
                className="w-12 h-12 rounded-2xl object-cover shadow-sm border border-slate-200/70 dark:border-white/10 shrink-0"
              />
              <div className="min-w-0">
                <div className="font-display font-bold text-sm sm:text-base">
                  Past Years Questions
                </div>
                <p className="text-xs text-[#64748B] mt-0.5 line-clamp-2">
                  {streamName} Past Years Questions chapter and year wise practice or take test
                </p>
              </div>
            </div>
            <ChevronRight className="w-4 h-4 text-[#64748B] shrink-0" />
          </button>

          {/* Exam Syllabus */}
          <button
            type="button"
            onClick={() => onOpenSection('syllabus')}
            className="w-full py-3.5 px-2 flex items-center justify-between gap-3.5 rounded-2xl hover:bg-slate-100/70 dark:hover:bg-white/[0.03] active:scale-[0.99] transition-all text-left"
          >
            <div className="flex items-center gap-4 min-w-0">
              <img
                src="/feature_icons/syllabus.png"
                alt="Exam Syllabus"
                className="w-12 h-12 rounded-2xl object-cover shadow-sm border border-slate-200/70 dark:border-white/10 shrink-0"
              />
              <div className="min-w-0">
                <div className="font-display font-bold text-sm sm:text-base">
                  Exam Syllabus
                </div>
                <p className="text-xs text-[#64748B] mt-0.5">
                  {streamName} Syllabus Subject and Chapter wise
                </p>
              </div>
            </div>
            <ChevronRight className="w-4 h-4 text-[#64748B] shrink-0" />
          </button>

          {/* My Tests History */}
          <button
            type="button"
            onClick={() => onOpenSection('history')}
            className="w-full py-3.5 px-2 flex items-center justify-between gap-3.5 rounded-2xl hover:bg-slate-100/70 dark:hover:bg-white/[0.03] active:scale-[0.99] transition-all text-left"
          >
            <div className="flex items-center gap-4 min-w-0">
              <img
                src="/feature_icons/history.png"
                alt="My Tests History"
                className="w-12 h-12 rounded-2xl object-cover shadow-sm border border-slate-200/70 dark:border-white/10 shrink-0"
              />
              <div className="min-w-0">
                <div className="font-display font-bold text-sm sm:text-base">
                  My Tests History
                </div>
                <p className="text-xs text-[#64748B] mt-0.5">
                  See Your Taken Tests History
                </p>
              </div>
            </div>
            <ChevronRight className="w-4 h-4 text-[#64748B] shrink-0" />
          </button>

          {/* Bookmark Questions */}
          <button
            type="button"
            onClick={() => onOpenSection('bookmarks')}
            className="w-full py-3.5 px-2 flex items-center justify-between gap-3.5 rounded-2xl hover:bg-slate-100/70 dark:hover:bg-white/[0.03] active:scale-[0.99] transition-all text-left"
          >
            <div className="flex items-center gap-4 min-w-0">
              <img
                src="/feature_icons/bookmarks.png"
                alt="Bookmark Questions"
                className="w-12 h-12 rounded-2xl object-cover shadow-sm border border-slate-200/70 dark:border-white/10 shrink-0"
              />
              <div className="min-w-0">
                <div className="font-display font-bold text-sm sm:text-base">
                  Bookmark Questions
                </div>
                <p className="text-xs text-[#64748B] mt-0.5">
                  Keep organized your favourite questions ({bookmarkCount})
                </p>
              </div>
            </div>
            <ChevronRight className="w-4 h-4 text-[#64748B] shrink-0" />
          </button>
        </div>
      </section>

      {/* | Tools Section */}
      <section className="space-y-2">
        <div className="flex items-center gap-2.5 px-1 mb-2">
          <span className="w-1 h-5 rounded-full bg-amber-400" />
          <h2 className="font-display font-bold text-lg">Tools</h2>
        </div>

        <div className="space-y-1">
          <button
            type="button"
            onClick={() => onOpenSection('tracker')}
            className="w-full py-3.5 px-2 flex items-center justify-between gap-3.5 rounded-2xl hover:bg-slate-100/70 dark:hover:bg-white/[0.03] active:scale-[0.99] transition-all text-left"
          >
            <div className="flex items-center gap-4 min-w-0">
              <img
                src="/feature_icons/tracker.png"
                alt="Preparation Tracker"
                className="w-12 h-12 rounded-2xl object-cover shadow-sm border border-slate-200/70 dark:border-white/10 shrink-0"
              />
              <div className="min-w-0">
                <div className="font-display font-bold text-sm sm:text-base">
                  Preparation Tracker
                </div>
                <p className="text-xs text-[#64748B] mt-0.5">
                  {streamName} Preparation Tracker will help you to prepare more efficiently
                </p>
              </div>
            </div>
            <ChevronRight className="w-4 h-4 text-[#64748B] shrink-0" />
          </button>

          <button
            type="button"
            onClick={() => onNavigateTab('exams')}
            className="w-full py-3.5 px-2 flex items-center justify-between gap-3.5 rounded-2xl hover:bg-slate-100/70 dark:hover:bg-white/[0.03] active:scale-[0.99] transition-all text-left"
          >
            <div className="flex items-center gap-4 min-w-0">
              <img
                src="/feature_icons/live-tests.png"
                alt="All-India Live Tests"
                className="w-12 h-12 rounded-2xl object-cover shadow-sm border border-slate-200/70 dark:border-white/10 shrink-0"
              />
              <div className="min-w-0">
                <div className="font-display font-bold text-sm sm:text-base">
                  All-India Live Tests
                </div>
                <p className="text-xs text-[#64748B] mt-0.5">
                  15 Real NTA Mock Tests with 24L / 14L Rank Predictor
                </p>
              </div>
            </div>
            <ChevronRight className="w-4 h-4 text-[#64748B] shrink-0" />
          </button>

          <button
            type="button"
            onClick={() => onNavigateTab('plan')}
            className="w-full py-3.5 px-2 flex items-center justify-between gap-3.5 rounded-2xl hover:bg-slate-100/70 dark:hover:bg-white/[0.03] active:scale-[0.99] transition-all text-left"
          >
            <div className="flex items-center gap-4 min-w-0">
              <img
                src="/feature_icons/ai-plan.png"
                alt="AI 3-Day Recovery Plan"
                className="w-12 h-12 rounded-2xl object-cover shadow-sm border border-slate-200/70 dark:border-white/10 shrink-0"
              />
              <div className="min-w-0">
                <div className="font-display font-bold text-sm sm:text-base">
                  AI 3-Day Recovery Plan
                </div>
                <p className="text-xs text-[#64748B] mt-0.5">
                  Weak chapter repair &amp; mistake fixer
                </p>
              </div>
            </div>
            <ChevronRight className="w-4 h-4 text-[#64748B] shrink-0" />
          </button>
        </div>
      </section>

      {/* | Help & Others Section (Screenshots 3–4) */}
      <section className="space-y-3">
        <div className="flex items-center gap-2.5 px-1">
          <span className="w-1 h-5 rounded-full bg-emerald-400" />
          <h2 className="font-display font-bold text-lg text-emerald-400">Help &amp; Others</h2>
        </div>

        <div className="p-4 rounded-2xl bg-slate-100/80 dark:bg-[#0A0C10] border border-slate-200 dark:border-white/10 flex items-center justify-between gap-4">
          <div className="space-y-1 min-w-0">
            <div className="flex items-center gap-2">
              <Award className="w-4 h-4 text-yellow-400 shrink-0" />
              <h3 className="font-display font-bold text-sm">
                {planTier === 'FREE' ? 'RankPulse Pass' : `Active: ${planTier}`}
              </h3>
            </div>
            <p className="text-xs text-[#64748B] leading-relaxed">
              Unlock every chapter PDF, all 15 live mocks &amp; AI analytics starting ₹49.
            </p>
          </div>
          <button
            type="button"
            onClick={onOpenPricing}
            className="px-4 py-3 rounded-xl bg-[#E0F2FE] hover:bg-white text-slate-900 text-xs font-bold shrink-0 transition-colors"
          >
            {planTier === 'FREE' ? 'Get Pass' : 'Manage'}
          </button>
        </div>
      </section>
    </div>
  );
};
