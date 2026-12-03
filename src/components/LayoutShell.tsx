import React, { useState } from 'react';
import {
  ArrowRight,
  Award,
  Bookmark,
  BookMarked,
  BookOpen,
  ClipboardList,
  Database,
  FileText,
  Home,
  LayoutDashboard,
  Menu,
  Moon,
  Plus,
  Settings,
  Sparkles,
  TrendingUp,
  Trophy,
  User,
  X,
} from 'lucide-react';
import { FEATURE_ICONS } from '../assets/featureIcons';
import { useBackHandler } from '../lib/backNavigation';
import { ExamStreamType } from './ExamGoalViews';
import { ExamTrack, NavTab, PlanTier } from '../types';

interface LayoutShellProps {
  activeTab: NavTab;
  onSelectTab: (tab: NavTab) => void;
  activeStream: ExamStreamType;
  onChangeStream: (stream: ExamStreamType) => void;
  theme: 'light' | 'dark';
  onToggleTheme: () => void;
  streakDays: number;
  studentName: string;
  planTier: PlanTier;
  onOpenPricing: () => void;
  onOpenProfile: () => void;
  onOpenOwnerPortal: () => void;
  onOpenSection: (
    section: 'pyqs' | 'exemplar' | 'syllabus' | 'history' | 'bookmarks' | 'mistakes' | 'formulas' | 'custom-test' | 'tracker' | 'today' | 'goals' | 'settings'
  ) => void;
  showHeader?: boolean;
  showBottomNav?: boolean;
  mainRef?: React.RefObject<HTMLElement>;
  children: React.ReactNode;
}

export const LayoutShell: React.FC<LayoutShellProps> = ({
  activeTab,
  onSelectTab,
  activeStream,
  onChangeStream,
  theme,
  onToggleTheme,
  studentName,
  planTier,
  onOpenPricing,
  onOpenOwnerPortal,
  onOpenSection,
  showHeader = true,
  showBottomNav = true,
  mainRef,
  children,
}) => {
  const [drawerOpen, setDrawerOpen] = useState(false);
  const [streamPickerOpen, setStreamPickerOpen] = useState(false);

  useBackHandler(
    drawerOpen || streamPickerOpen,
    () => {
      if (streamPickerOpen) {
        setStreamPickerOpen(false);
        return true;
      }
      if (drawerOpen) {
        setDrawerOpen(false);
        return true;
      }
      return false;
    },
    40
  );

  const allStreams: { id: ExamStreamType; label: string; subtitle: string }[] = [
    { id: 'NEET', label: 'NEET UG', subtitle: 'Medical · Physics, Chemistry, Biology' },
    { id: 'JEE_MAIN', label: 'JEE Main', subtitle: 'Engineering · Physics, Chemistry, Maths' },
  ];
  const otherStreams = allStreams.filter((s) => s.id !== activeStream);

  const initials = (studentName || 'S')
    .split(' ')
    .map((p) => p[0])
    .join('')
    .slice(0, 2)
    .toUpperCase();

  const streamLabel = activeStream === 'NEET' ? 'NEET UG' : 'JEE Main';

  return (
    <div className="fixed inset-0 h-[100dvh] w-screen overflow-hidden bg-[#000000] flex items-center justify-center p-0 sm:p-3 select-none">
      {/* Fixed Mobile App Frame */}
      <div className="w-full max-w-[420px] h-full sm:h-[844px] sm:max-h-[92vh] bg-[#FAFAFB] dark:bg-[#000000] text-[#0F172A] dark:text-[#F8FAFC] flex flex-col relative overflow-hidden sm:rounded-[44px] sm:border-[8px] sm:border-[#181B22] sm:shadow-[0_0_80px_-15px_rgba(255,255,255,0.08)]">
        {/* Top App Bar + 3-Stream Pills (Homepage / Main Profile) */}
        {showHeader && (
          <header className="shrink-0 bg-[#FAFAFB] dark:bg-[#000000] z-20 pt-2 pb-2.5 px-3.5 space-y-3 border-b border-slate-200/70 dark:border-white/[0.06]">
            {/* Row 1: Hamburger + Brand + Action Icons */}
            <div className="flex items-center justify-between">
              <div className="flex items-center gap-3">
                <button
                  type="button"
                  onClick={() => setDrawerOpen(true)}
                  aria-label="Open Navigation Menu"
                  className="p-1.5 -ml-1.5 rounded-lg hover:bg-slate-200/60 dark:hover:bg-white/10 transition-colors"
                >
                  <Menu className="w-5 h-5" />
                </button>
                <span className="font-display font-extrabold text-xl tracking-tight">
                  RankPulse
                </span>
              </div>

              <div className="flex items-center gap-2">
                <button
                  type="button"
                  onClick={() => onOpenSection('goals')}
                  title="Daily Goals"
                  aria-label="Daily Goals"
                  className="rounded-xl overflow-hidden active:scale-95 transition-transform shadow-sm border border-slate-200/80 dark:border-white/10"
                >
                  <img
                    src={FEATURE_ICONS.topbarTarget}
                    alt="Daily Goals"
                    className="w-8 h-8 object-cover block"
                  />
                </button>

                <button
                  type="button"
                  onClick={onToggleTheme}
                  title={theme === 'dark' ? 'Switch to Light Mode' : 'Switch to Dark Mode'}
                  aria-label="Toggle Theme"
                  className="w-8 h-8 rounded-xl flex items-center justify-center active:scale-95 transition-transform shadow-sm border border-slate-200/80 dark:border-white/10 bg-slate-100/70 dark:bg-white/[0.06]"
                >
                  <span className="text-base select-none leading-none">
                    {theme === 'dark' ? '☀️' : '🌙'}
                  </span>
                </button>

                <button
                  type="button"
                  onClick={() => onSelectTab('profile')}
                  aria-label="Open Profile"
                  className="w-8 h-8 rounded-full bg-gradient-to-br from-violet-500 to-purple-700 text-white text-xs font-bold flex items-center justify-center shadow-sm ring-2 ring-purple-500/50 ring-offset-2 ring-offset-white dark:ring-offset-black"
                >
                  {initials}
                </button>
              </div>
            </div>

            {/* Row 2: Active Selected Stream Pill + Plus Switcher Button */}
            <div className="flex items-center gap-2 pb-0.5 relative">
              <div className="inline-flex items-center gap-2 pl-2 pr-3.5 py-1.5 rounded-xl text-xs font-bold whitespace-nowrap bg-[#0F172A] text-white border border-[#0F172A] dark:bg-white dark:text-[#1E3A8A] dark:border-white shadow-sm">
                <img
                  src={FEATURE_ICONS.ntaLogo}
                  alt={streamLabel}
                  className="w-5 h-5 rounded-full object-cover shrink-0 shadow-sm ring-1 ring-black/10 dark:ring-white/20"
                />
                <span>{streamLabel}</span>
              </div>

              <button
                type="button"
                onClick={() => setStreamPickerOpen((prev) => !prev)}
                aria-label="Switch Exam Stream"
                title="Switch Exam Stream"
                className={`w-8 h-8 rounded-xl border flex items-center justify-center transition-all active:scale-95 shadow-sm ${
                  streamPickerOpen
                    ? 'bg-[#0F172A] text-white border-[#0F172A] dark:bg-white dark:text-[#0F172A] dark:border-white'
                    : 'bg-white dark:bg-[#111622] text-slate-700 dark:text-slate-200 border-slate-200 dark:border-white/15 hover:bg-slate-100 dark:hover:bg-white/10'
                }`}
              >
                <Plus
                  className={`w-4 h-4 transition-transform duration-200 ${
                    streamPickerOpen ? 'rotate-45' : ''
                  }`}
                />
              </button>

              {streamPickerOpen && (
                <>
                  <div
                    className="fixed inset-0 z-20"
                    onClick={() => setStreamPickerOpen(false)}
                  />
                  <div className="absolute left-0 top-full mt-2 z-30 w-64 rounded-2xl bg-white dark:bg-[#111622] border border-slate-200 dark:border-white/15 shadow-xl p-2 space-y-1">
                    <div className="px-2.5 py-1 text-[10px] font-bold uppercase tracking-wider text-slate-400 dark:text-slate-500">
                      Switch Exam Stream
                    </div>
                    {otherStreams.map((stream) => (
                      <button
                        key={stream.id}
                        type="button"
                        onClick={() => {
                          setStreamPickerOpen(false);
                          onChangeStream(stream.id);
                        }}
                        className="w-full px-2.5 py-2 rounded-xl hover:bg-slate-100 dark:hover:bg-white/[0.06] flex items-center gap-2.5 text-left transition-colors"
                      >
                        <img
                          src={FEATURE_ICONS.ntaLogo}
                          alt={stream.label}
                          className="w-6 h-6 rounded-full object-cover shrink-0 ring-1 ring-black/10 dark:ring-white/20"
                        />
                        <div className="min-w-0 flex-1">
                          <div className="font-display font-bold text-xs text-slate-900 dark:text-white">
                            {stream.label}
                          </div>
                          <div className="text-[10px] text-slate-500 dark:text-slate-400 truncate">
                            {stream.subtitle}
                          </div>
                        </div>
                        <ArrowRight className="w-3.5 h-3.5 text-slate-400 shrink-0" />
                      </button>
                    ))}
                  </div>
                </>
              )}
            </div>
          </header>
        )}

        {/* Scrollable Content Workspace */}
        <main
          ref={mainRef}
          className={`flex-1 w-full overflow-y-auto overscroll-contain px-3.5 ${
            showHeader ? 'pt-3' : 'pt-3'
          } ${showBottomNav ? 'pb-24' : 'pb-8'}`}
        >
          {children}
        </main>

        {/* Minimal 2-Tab Bottom Bar (Home + Profile) */}
        {showBottomNav && (
          <nav className="absolute bottom-0 inset-x-0 z-30 h-16 bg-white/95 dark:bg-[#000000]/95 backdrop-blur-lg border-t border-slate-200 dark:border-white/[0.08] grid grid-cols-2 px-6">
            <button
              type="button"
              onClick={() => onSelectTab('home')}
              className="flex flex-col items-center justify-center gap-1"
            >
              <div
                className={`px-5 py-1 rounded-full transition-all ${
                  activeTab === 'home'
                    ? 'bg-[#EA580C] text-white'
                    : 'text-[#64748B] dark:text-slate-400'
                }`}
              >
                <Home className="w-4 h-4" />
              </div>
              <span
                className={`text-[11px] font-semibold ${
                  activeTab === 'home'
                    ? 'text-[#EA580C]'
                    : 'text-[#64748B] dark:text-slate-400'
                }`}
              >
                Home
              </span>
            </button>

            <button
              type="button"
              onClick={() => onSelectTab('profile')}
              className="flex flex-col items-center justify-center gap-1"
            >
              <div
                className={`px-5 py-1 rounded-full transition-all ${
                  activeTab === 'profile'
                    ? 'bg-[#EA580C] text-white'
                    : 'text-[#64748B] dark:text-slate-400'
                }`}
              >
                <User className="w-4 h-4" />
              </div>
              <span
                className={`text-[11px] font-semibold ${
                  activeTab === 'profile'
                    ? 'text-[#EA580C]'
                    : 'text-[#64748B] dark:text-slate-400'
                }`}
              >
                Profile
              </span>
            </button>
          </nav>
        )}
      </div>

      {/* Left Side Drawer (Screenshots 36–38) */}
      {drawerOpen && (
        <div className="fixed inset-0 z-50 bg-black/70 backdrop-blur-sm flex justify-start">
          <div className="w-80 max-w-[85vw] bg-white dark:bg-[#000000] h-full flex flex-col justify-between border-r border-slate-200 dark:border-white/10 shadow-2xl overflow-y-auto">
            <div>
              {/* Purple Gradient Top Card */}
              <div className="p-5 bg-gradient-to-br from-[#2E2759] via-[#221D42] to-[#131126] text-white space-y-4">
                <div className="flex items-start justify-between">
                  <div className="w-12 h-12 rounded-full bg-purple-600 text-white text-lg font-bold flex items-center justify-center ring-2 ring-white/40">
                    {initials}
                  </div>
                  <button
                    type="button"
                    onClick={() => setDrawerOpen(false)}
                    className="p-1.5 rounded-lg bg-white/10 hover:bg-white/20"
                    aria-label="Close Menu"
                  >
                    <X className="w-4 h-4" />
                  </button>
                </div>

                <div>
                  <div className="font-display font-bold text-lg leading-tight">
                    {studentName}
                  </div>
                  <div className="text-xs text-purple-200/80 mt-0.5">
                    RankPulse Aspirant · {planTier === 'FREE' ? 'Free Plan' : planTier}
                  </div>
                </div>

                <button
                  type="button"
                  onClick={() => {
                    setDrawerOpen(false);
                    onSelectTab('home');
                  }}
                  className="w-full p-3 rounded-xl bg-white/10 hover:bg-white/15 flex items-center justify-between text-left transition-colors"
                >
                  <div>
                    <div className="text-[10px] text-purple-200/80">Your Exam</div>
                    <div className="font-display font-bold text-sm">{streamLabel}</div>
                  </div>
                  <ArrowRight className="w-4 h-4" />
                </button>
              </div>

              {/* Study & Tools Menu Items */}
              <div className="p-3 space-y-1">
                <button
                  type="button"
                  onClick={() => {
                    setDrawerOpen(false);
                    onOpenSection('today');
                  }}
                  className="w-full px-3 py-2.5 rounded-xl hover:bg-slate-100 dark:hover:bg-white/[0.05] flex items-center gap-3.5 text-sm font-semibold"
                >
                  <LayoutDashboard className="w-4 h-4 text-indigo-400" />
                  <span>Dashboard</span>
                </button>

                <button
                  type="button"
                  onClick={() => {
                    setDrawerOpen(false);
                    onOpenSection('pyqs');
                  }}
                  className="w-full px-3 py-2.5 rounded-xl hover:bg-slate-100 dark:hover:bg-white/[0.05] flex items-center gap-3.5 text-sm font-semibold"
                >
                  <BookOpen className="w-4 h-4 text-sky-400" />
                  <span>Past Years Questions</span>
                </button>

                <button
                  type="button"
                  onClick={() => {
                    setDrawerOpen(false);
                    onOpenSection('exemplar');
                  }}
                  className="w-full px-3 py-2.5 rounded-xl hover:bg-slate-100 dark:hover:bg-white/[0.05] flex items-center gap-3.5 text-sm font-semibold"
                >
                  <BookMarked className="w-4 h-4 text-violet-400" />
                  <span>NCERT Exemplar</span>
                </button>

                <button
                  type="button"
                  onClick={() => {
                    setDrawerOpen(false);
                    onOpenSection('syllabus');
                  }}
                  className="w-full px-3 py-2.5 rounded-xl hover:bg-slate-100 dark:hover:bg-white/[0.05] flex items-center gap-3.5 text-sm font-semibold"
                >
                  <ClipboardList className="w-4 h-4 text-amber-400" />
                  <span>Exam Syllabus</span>
                </button>

                <button
                  type="button"
                  onClick={() => {
                    setDrawerOpen(false);
                    onOpenSection('history');
                  }}
                  className="w-full px-3 py-2.5 rounded-xl hover:bg-slate-100 dark:hover:bg-white/[0.05] flex items-center gap-3.5 text-sm font-semibold"
                >
                  <FileText className="w-4 h-4 text-emerald-400" />
                  <span>My Tests History</span>
                </button>

                <button
                  type="button"
                  onClick={() => {
                    setDrawerOpen(false);
                    onOpenSection('bookmarks');
                  }}
                  className="w-full px-3 py-2.5 rounded-xl hover:bg-slate-100 dark:hover:bg-white/[0.05] flex items-center gap-3.5 text-sm font-semibold"
                >
                  <Bookmark className="w-4 h-4 text-sky-400" />
                  <span>Bookmark Questions</span>
                </button>

                <button
                  type="button"
                  onClick={() => {
                    setDrawerOpen(false);
                    onOpenSection('mistakes');
                  }}
                  className="w-full px-3 py-2.5 rounded-xl hover:bg-slate-100 dark:hover:bg-white/[0.05] flex items-center gap-3.5 text-sm font-semibold"
                >
                  <ClipboardList className="w-4 h-4 text-rose-400" />
                  <span>Mistake Bank</span>
                </button>

                <button
                  type="button"
                  onClick={() => {
                    setDrawerOpen(false);
                    onOpenSection('formulas');
                  }}
                  className="w-full px-3 py-2.5 rounded-xl hover:bg-slate-100 dark:hover:bg-white/[0.05] flex items-center gap-3.5 text-sm font-semibold"
                >
                  <BookMarked className="w-4 h-4 text-emerald-400" />
                  <span>Formula &amp; Revision Sheets</span>
                </button>

                <div className="my-2 border-t border-slate-200 dark:border-white/10" />

                <button
                  type="button"
                  onClick={() => {
                    setDrawerOpen(false);
                    onOpenSection('custom-test');
                  }}
                  className="w-full px-3 py-2.5 rounded-xl hover:bg-slate-100 dark:hover:bg-white/[0.05] flex items-center gap-3.5 text-sm font-semibold"
                >
                  <Sparkles className="w-4 h-4 text-indigo-400" />
                  <span>Custom Test Builder</span>
                </button>

                <button
                  type="button"
                  onClick={() => {
                    setDrawerOpen(false);
                    onOpenSection('tracker');
                  }}
                  className="w-full px-3 py-2.5 rounded-xl hover:bg-slate-100 dark:hover:bg-white/[0.05] flex items-center gap-3.5 text-sm font-semibold"
                >
                  <TrendingUp className="w-4 h-4 text-teal-400" />
                  <span>Preparation Tracker</span>
                </button>

                <button
                  type="button"
                  onClick={() => {
                    setDrawerOpen(false);
                    onSelectTab('exams');
                  }}
                  className="w-full px-3 py-2.5 rounded-xl hover:bg-slate-100 dark:hover:bg-white/[0.05] flex items-center gap-3.5 text-sm font-semibold"
                >
                  <Trophy className="w-4 h-4 text-orange-400" />
                  <span>All-India Live Tests</span>
                </button>

                <button
                  type="button"
                  onClick={() => {
                    setDrawerOpen(false);
                    onSelectTab('plan');
                  }}
                  className="w-full px-3 py-2.5 rounded-xl hover:bg-slate-100 dark:hover:bg-white/[0.05] flex items-center gap-3.5 text-sm font-semibold"
                >
                  <Sparkles className="w-4 h-4 text-pink-400" />
                  <span>AI 3-Day Recovery Plan</span>
                </button>

                <div className="my-2 border-t border-slate-200 dark:border-white/10" />

                <button
                  type="button"
                  onClick={() => {
                    setDrawerOpen(false);
                    onOpenPricing();
                  }}
                  className="w-full px-3 py-2.5 rounded-xl hover:bg-slate-100 dark:hover:bg-white/[0.05] flex items-center gap-3.5 text-sm font-semibold"
                >
                  <Award className="w-4 h-4 text-yellow-400" />
                  <span>RankPulse Pass</span>
                </button>

                <button
                  type="button"
                  onClick={() => {
                    setDrawerOpen(false);
                    onOpenSection('settings');
                  }}
                  className="w-full px-3 py-2.5 rounded-xl hover:bg-slate-100 dark:hover:bg-white/[0.05] flex items-center gap-3.5 text-sm font-semibold"
                >
                  <Settings className="w-4 h-4 text-sky-400" />
                  <span>Settings</span>
                </button>

                <button
                  type="button"
                  onClick={() => {
                    setDrawerOpen(false);
                    onOpenOwnerPortal();
                  }}
                  className="w-full px-3 py-2.5 rounded-xl hover:bg-slate-100 dark:hover:bg-white/[0.05] flex items-center gap-3.5 text-sm font-semibold"
                >
                  <Database className="w-4 h-4 text-purple-400" />
                  <span>Owner Content Studio</span>
                </button>
              </div>
            </div>

            {/* Bottom Dark Mode Toggle + Version */}
            <div className="p-4 border-t border-slate-200 dark:border-white/10 space-y-3">
              <div className="flex items-center justify-between">
                <div className="flex items-center gap-3 text-sm font-semibold">
                  <Moon className="w-4 h-4" />
                  <span>Dark Mode</span>
                </div>
                <button
                  type="button"
                  onClick={onToggleTheme}
                  className={`w-11 h-6 rounded-full p-0.5 transition-colors ${
                    theme === 'dark' ? 'bg-indigo-600' : 'bg-slate-400'
                  }`}
                >
                  <div
                    className={`w-5 h-5 rounded-full bg-white transition-transform ${
                      theme === 'dark' ? 'translate-x-5' : 'translate-x-0'
                    }`}
                  />
                </button>
              </div>
              <div className="text-[11px] text-[#64748B]">RankPulse · v5.0.702</div>
            </div>
          </div>

          <div className="flex-1" onClick={() => setDrawerOpen(false)} />
        </div>
      )}
    </div>
  );
};
