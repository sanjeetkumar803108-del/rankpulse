import React, { useEffect, useMemo, useState } from 'react';
import {
  AlertTriangle,
  ArrowLeft,
  BookOpen,
  ChevronDown,
  ChevronUp,
  Flame,
  Layers,
  Lightbulb,
  Play,
  RefreshCw,
  RotateCw,
  Search,
  Sparkles,
  X,
} from 'lucide-react';
import { FORMULA_SHEETS, FormulaSheet } from '../data/formulaSheets';
import { getPersonalizedRevisionCards, RevisionCard } from '../lib/revisionCards';
import { ExamAttempt, ExamTrack, MistakeEntry, Subject } from '../types';
import { MathText } from './MathText';

interface FormulaRevisionViewProps {
  track: ExamTrack;
  studentName?: string;
  mistakes: Record<string, MistakeEntry>;
  attempts: ExamAttempt[];
  onPracticeWeakChapters: (chapters: { chapterId?: string; chapterName: string }[]) => void;
  onPracticeSheetChapter: (chapterId: string, chapterName: string) => void;
  onGoToPyqs: () => void;
  onBack: () => void;
}

const SUBJECT_STYLES: Record<
  string,
  {
    pill: string;
    activeTab: string;
    stripe: string;
    label: string;
    cta: string;
  }
> = {
  Physics: {
    pill: 'bg-blue-500/12 text-blue-700 dark:text-blue-300 border-blue-500/25',
    activeTab: 'bg-gradient-to-r from-blue-600 to-cyan-500 text-white border-transparent shadow-md shadow-blue-500/25',
    stripe: 'border-l-blue-500',
    label: 'text-blue-600 dark:text-blue-400',
    cta: 'bg-gradient-to-r from-blue-600 to-cyan-500 text-white shadow-sm shadow-blue-500/25',
  },
  Chemistry: {
    pill: 'bg-emerald-500/12 text-emerald-700 dark:text-emerald-300 border-emerald-500/25',
    activeTab: 'bg-gradient-to-r from-emerald-600 to-teal-500 text-white border-transparent shadow-md shadow-emerald-500/25',
    stripe: 'border-l-emerald-500',
    label: 'text-emerald-600 dark:text-emerald-400',
    cta: 'bg-gradient-to-r from-emerald-600 to-teal-500 text-white shadow-sm shadow-emerald-500/25',
  },
  Mathematics: {
    pill: 'bg-violet-500/12 text-violet-700 dark:text-violet-300 border-violet-500/25',
    activeTab: 'bg-gradient-to-r from-violet-600 to-fuchsia-500 text-white border-transparent shadow-md shadow-violet-500/25',
    stripe: 'border-l-violet-500',
    label: 'text-violet-600 dark:text-violet-400',
    cta: 'bg-gradient-to-r from-violet-600 to-fuchsia-500 text-white shadow-sm shadow-violet-500/25',
  },
  Biology: {
    pill: 'bg-rose-500/12 text-rose-700 dark:text-rose-300 border-rose-500/25',
    activeTab: 'bg-gradient-to-r from-rose-600 to-pink-500 text-white border-transparent shadow-md shadow-rose-500/25',
    stripe: 'border-l-rose-500',
    label: 'text-rose-600 dark:text-rose-400',
    cta: 'bg-gradient-to-r from-rose-600 to-pink-500 text-white shadow-sm shadow-rose-500/25',
  },
};

const getSubjectStyle = (subject: string) =>
  SUBJECT_STYLES[subject] || SUBJECT_STYLES.Physics;

const REASON_STYLES: Record<string, string> = {
  'Silly Mistake': 'bg-amber-500/12 text-amber-700 dark:text-amber-300 border-amber-500/25',
  'Forgot Formula': 'bg-purple-500/12 text-purple-700 dark:text-purple-300 border-purple-500/25',
  'Weak Concept': 'bg-rose-500/12 text-rose-700 dark:text-rose-300 border-rose-500/25',
  'Time Pressure': 'bg-cyan-500/12 text-cyan-700 dark:text-cyan-300 border-cyan-500/25',
};

export const FormulaRevisionView: React.FC<FormulaRevisionViewProps> = ({
  track,
  studentName,
  mistakes,
  attempts,
  onPracticeWeakChapters,
  onPracticeSheetChapter,
  onGoToPyqs,
  onBack,
}) => {
  const isNeet = track === 'NEET';
  const mistakeCount = Object.keys(mistakes).length;
  const [activeTab, setActiveTab] = useState<'ai' | 'sheets'>(
    mistakeCount > 0 || attempts.length > 0 ? 'ai' : 'sheets'
  );

  // Layer 2: AI Mistake-Aware Flashcards State
  const [cards, setCards] = useState<RevisionCard[]>([]);
  const [cardsSource, setCardsSource] = useState<'ai' | 'local'>('local');
  const [loadingCards, setLoadingCards] = useState(false);
  const [flippedMap, setFlippedMap] = useState<Record<string, boolean>>({});
  const [aiSubjectFilter, setAiSubjectFilter] = useState<string>('ALL');

  // Layer 1: Formula Sheets State
  const [sheetSubject, setSheetSubject] = useState<Subject | 'ALL'>('ALL');
  const [sheetSearch, setSheetSearch] = useState('');
  const [expandedSheets, setExpandedSheets] = useState<Record<string, boolean>>(() => {
    const first = FORMULA_SHEETS.find((s) => s.tracks.includes(track));
    return first ? { [first.id]: true } : {};
  });

  const loadCards = async (forceRefresh = false) => {
    setLoadingCards(true);
    try {
      const res = await getPersonalizedRevisionCards({
        track,
        studentName,
        mistakes,
        attempts,
        forceRefresh,
      });
      setCards(res.cards);
      setCardsSource(res.source);
    } finally {
      setLoadingCards(false);
    }
  };

  useEffect(() => {
    if (mistakeCount > 0 || attempts.length > 0) {
      loadCards(false);
    } else {
      setCards([]);
    }
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [track, mistakeCount, attempts.length]);

  const trackSheets = useMemo(
    () => FORMULA_SHEETS.filter((s) => s.tracks.includes(track)),
    [track]
  );

  const sheetSubjects: Subject[] = useMemo(
    () => (isNeet ? ['Physics', 'Chemistry', 'Biology'] : ['Physics', 'Chemistry', 'Mathematics']),
    [isNeet]
  );

  const filteredSheets = useMemo(() => {
    const q = sheetSearch.trim().toLowerCase();
    return trackSheets.filter((s) => {
      if (sheetSubject !== 'ALL' && s.subject !== sheetSubject) return false;
      if (q) {
        const hay = [
          s.chapterName,
          s.subject,
          ...s.formulas.map((f) => `${f.label} ${f.expr}`),
        ]
          .join(' ')
          .toLowerCase();
        if (!hay.includes(q)) return false;
      }
      return true;
    });
  }, [trackSheets, sheetSubject, sheetSearch]);

  const filteredCards = useMemo(() => {
    if (aiSubjectFilter === 'ALL') return cards;
    return cards.filter((c) => c.subject === aiSubjectFilter);
  }, [cards, aiSubjectFilter]);

  const aiSubjects = useMemo(() => {
    const set = new Set<string>();
    cards.forEach((c) => set.add(c.subject));
    return Array.from(set);
  }, [cards]);

  const weakChaptersForDrill = useMemo(() => {
    const seen = new Set<string>();
    const list: { chapterId?: string; chapterName: string }[] = [];
    Object.values(mistakes).forEach((m) => {
      const key = m.chapterId || m.chapterName;
      if (key && !seen.has(key)) {
        seen.add(key);
        list.push({ chapterId: m.chapterId, chapterName: m.chapterName });
      }
    });
    return list;
  }, [mistakes]);

  const toggleFlip = (id: string) => {
    setFlippedMap((prev) => ({ ...prev, [id]: !prev[id] }));
  };

  const toggleSheet = (id: string) => {
    setExpandedSheets((prev) => ({ ...prev, [id]: !prev[id] }));
  };

  return (
    <div className="space-y-4 pb-8">
      {/* Top Header */}
      <div className="flex items-center justify-between gap-2 px-1">
        <div className="flex items-center gap-3 min-w-0">
          <button
            type="button"
            onClick={onBack}
            className="w-9 h-9 rounded-xl bg-white dark:bg-[#14181F] border border-[#E5E7EB] dark:border-[#222834] flex items-center justify-center shrink-0 hover:bg-slate-50 dark:hover:bg-[#1A2029] active:scale-95 transition-all shadow-sm"
            aria-label="Back"
          >
            <ArrowLeft className="w-4 h-4" />
          </button>
          <h1 className="font-display font-bold text-lg sm:text-xl text-[#0F172A] dark:text-white">
            Formula &amp; Revision
          </h1>
        </div>

        <span className="px-3 py-1 rounded-full bg-gradient-to-r from-indigo-500/15 via-violet-500/15 to-fuchsia-500/15 border border-indigo-400/30 text-indigo-700 dark:text-indigo-300 text-[11px] font-bold shrink-0">
          {isNeet ? 'NEET UG' : 'JEE Main'}
        </span>
      </div>

      {/* 2-Layer Hybrid Mode Switcher */}
      <div className="grid grid-cols-2 gap-2 p-1.5 rounded-2xl bg-white dark:bg-[#14181F] border border-[#E5E7EB] dark:border-[#222834] shadow-sm">
        <button
          type="button"
          onClick={() => setActiveTab('ai')}
          className={`py-2.5 px-3 rounded-xl text-xs font-bold inline-flex items-center justify-center gap-1.5 transition-all ${
            activeTab === 'ai'
              ? 'bg-gradient-to-r from-violet-600 via-indigo-600 to-cyan-500 text-white shadow-md shadow-indigo-500/25'
              : 'text-[#64748B] hover:text-[#0F172A] dark:hover:text-white'
          }`}
        >
          <Sparkles className="w-3.5 h-3.5" />
          <span>AI Weak Cards ({cards.length})</span>
        </button>

        <button
          type="button"
          onClick={() => setActiveTab('sheets')}
          className={`py-2.5 px-3 rounded-xl text-xs font-bold inline-flex items-center justify-center gap-1.5 transition-all ${
            activeTab === 'sheets'
              ? 'bg-gradient-to-r from-emerald-500 via-teal-500 to-cyan-600 text-white shadow-md shadow-teal-500/25'
              : 'text-[#64748B] hover:text-[#0F172A] dark:hover:text-white'
          }`}
        >
          <Layers className="w-3.5 h-3.5" />
          <span>Formula Sheets ({trackSheets.length})</span>
        </button>
      </div>

      {/* TAB 1: AI WEAK-TOPIC REVISION FLASHCARDS */}
      {activeTab === 'ai' && (
        <div className="space-y-4">
          {/* Colorful Hero Banner */}
          <div className="relative overflow-hidden rounded-2xl bg-gradient-to-br from-indigo-50 via-violet-50/70 to-fuchsia-50/80 dark:from-[#161930] dark:via-[#151824] dark:to-[#1E142B] border border-indigo-200/80 dark:border-indigo-500/25 p-4 space-y-3 shadow-sm">
            <div className="flex items-center justify-between gap-2">
              <div className="flex items-center gap-2 flex-wrap">
                <span className="px-2.5 py-0.5 rounded-full bg-gradient-to-r from-violet-600 to-fuchsia-600 text-white text-[10px] font-bold uppercase tracking-wider whitespace-nowrap shadow-sm">
                  {cardsSource === 'ai' ? 'AI Personalized' : 'Mistake-Aware'}
                </span>
                <span className="px-2.5 py-0.5 rounded-full bg-rose-500/12 border border-rose-500/25 text-rose-600 dark:text-rose-300 text-[11px] font-bold whitespace-nowrap">
                  {mistakeCount} {mistakeCount === 1 ? 'mistake' : 'mistakes'}
                </span>
              </div>

              {mistakeCount > 0 && (
                <button
                  type="button"
                  disabled={loadingCards}
                  onClick={() => loadCards(true)}
                  className="px-2.5 py-1.5 rounded-xl bg-white/90 dark:bg-[#0B0D10]/90 border border-indigo-200/80 dark:border-[#262D3B] text-xs font-bold text-[#0F172A] dark:text-white inline-flex items-center gap-1.5 shrink-0 hover:border-indigo-400 active:scale-95 transition-all disabled:opacity-50 shadow-sm"
                  title="Regenerate cards"
                >
                  <RefreshCw className={`w-3.5 h-3.5 text-indigo-600 dark:text-indigo-400 ${loadingCards ? 'animate-spin' : ''}`} />
                  <span>Refresh</span>
                </button>
              )}
            </div>

            <div className="space-y-0.5">
              <h2 className="font-display font-bold text-base text-[#0F172A] dark:text-white">
                Rapid Revision Cards
              </h2>
              <p className="text-xs text-[#475569] dark:text-slate-300">
                Tap any card to flip for formula, trap &amp; trick.
              </p>
            </div>

            {weakChaptersForDrill.length > 0 && (
              <button
                type="button"
                onClick={() => onPracticeWeakChapters(weakChaptersForDrill)}
                className="w-full py-2.5 px-4 rounded-xl bg-gradient-to-r from-indigo-600 via-violet-600 to-fuchsia-600 hover:brightness-110 text-white text-xs font-bold inline-flex items-center justify-center gap-2 shadow-md shadow-violet-500/25 active:scale-[0.99] transition-all"
              >
                <Play className="w-3.5 h-3.5 fill-current" />
                <span>Practice Weak Topics (10 Qs)</span>
              </button>
            )}
          </div>

          {/* Empty Mistakes State */}
          {loadingCards && cards.length === 0 ? (
            <div className="rounded-2xl bg-white dark:bg-[#14181F] border border-[#E5E7EB] dark:border-[#222834] p-8 text-center space-y-3">
              <RefreshCw className="w-7 h-7 text-violet-500 animate-spin mx-auto" />
              <p className="text-xs font-semibold text-[#64748B]">
                Crafting personalized revision cards...
              </p>
            </div>
          ) : cards.length === 0 ? (
            <div className="rounded-2xl bg-gradient-to-br from-white via-indigo-50/40 to-cyan-50/40 dark:from-[#14181F] dark:via-[#141824] dark:to-[#111B24] border border-[#E5E7EB] dark:border-[#222834] p-7 text-center space-y-4 shadow-sm">
              <div className="w-12 h-12 rounded-2xl bg-gradient-to-br from-violet-500 to-cyan-500 text-white flex items-center justify-center mx-auto shadow-md shadow-indigo-500/25">
                <Sparkles className="w-6 h-6" />
              </div>
              <div className="space-y-1 max-w-xs mx-auto">
                <h3 className="font-display font-bold text-base text-[#0F172A] dark:text-white">
                  No Mistakes Logged Yet
                </h3>
                <p className="text-xs text-[#64748B]">
                  Solve PYQs or mocks to unlock AI weak-topic flashcards.
                </p>
              </div>
              <div className="flex items-center justify-center gap-2">
                <button
                  type="button"
                  onClick={() => setActiveTab('sheets')}
                  className="px-4 py-2 rounded-xl bg-white dark:bg-[#0B0D10] border border-[#E5E7EB] dark:border-[#222834] text-xs font-bold hover:border-teal-400 transition-colors"
                >
                  Formula Sheets
                </button>
                <button
                  type="button"
                  onClick={onGoToPyqs}
                  className="px-4 py-2 rounded-xl bg-gradient-to-r from-indigo-600 to-violet-600 text-white text-xs font-bold inline-flex items-center gap-1.5 shadow-sm shadow-indigo-500/25"
                >
                  <BookOpen className="w-3.5 h-3.5" />
                  <span>Practice PYQs</span>
                </button>
              </div>
            </div>
          ) : (
            <>
              {/* Subject Filter for AI Cards */}
              {aiSubjects.length > 1 && (
                <div className="flex items-center gap-1.5 overflow-x-auto no-scrollbar pb-0.5">
                  <button
                    type="button"
                    onClick={() => setAiSubjectFilter('ALL')}
                    className={`px-3 py-1.5 rounded-xl text-xs font-bold border whitespace-nowrap transition-all ${
                      aiSubjectFilter === 'ALL'
                        ? 'bg-gradient-to-r from-slate-900 to-slate-700 dark:from-white dark:to-slate-200 text-white dark:text-[#0F172A] border-transparent shadow-sm'
                        : 'bg-white dark:bg-[#14181F] border-[#E5E7EB] dark:border-[#222834] text-[#64748B]'
                    }`}
                  >
                    All ({cards.length})
                  </button>
                  {aiSubjects.map((sub) => {
                    const st = getSubjectStyle(sub);
                    const isActive = aiSubjectFilter === sub;
                    return (
                      <button
                        key={sub}
                        type="button"
                        onClick={() => setAiSubjectFilter(sub)}
                        className={`px-3 py-1.5 rounded-xl text-xs font-bold border whitespace-nowrap transition-all ${
                          isActive
                            ? st.activeTab
                            : 'bg-white dark:bg-[#14181F] border-[#E5E7EB] dark:border-[#222834] text-[#64748B]'
                        }`}
                      >
                        {sub}
                      </button>
                    );
                  })}
                </div>
              )}

              {/* Interactive Tap-to-Flip Flashcards */}
              <div className="space-y-3">
                {filteredCards.map((card, idx) => {
                  const isFlipped = Boolean(flippedMap[card.id]);
                  const subStyle = getSubjectStyle(card.subject);
                  const reasonClass =
                    REASON_STYLES[card.reason] ||
                    'bg-rose-500/12 text-rose-600 dark:text-rose-400 border-rose-500/25';

                  return (
                    <div
                      key={card.id}
                      onClick={() => toggleFlip(card.id)}
                      role="button"
                      tabIndex={0}
                      onKeyDown={(e) => {
                        if (e.key === 'Enter' || e.key === ' ') {
                          e.preventDefault();
                          toggleFlip(card.id);
                        }
                      }}
                      className={`cursor-pointer rounded-2xl border border-l-4 ${subStyle.stripe} p-4 space-y-2.5 transition-all shadow-sm active:scale-[0.99] ${
                        isFlipped
                          ? 'bg-gradient-to-br from-emerald-50/80 via-white to-teal-50/70 dark:from-[#0C1D18] dark:via-[#12191E] dark:to-[#0D1A1E] border-emerald-400/50 dark:border-emerald-500/35'
                          : 'bg-white dark:bg-[#14181F] border-[#E5E7EB] dark:border-[#222834] hover:border-indigo-300 dark:hover:border-indigo-500/40'
                      }`}
                    >
                      {/* Card Header */}
                      <div className="flex items-start justify-between gap-2">
                        <div className="space-y-1 min-w-0">
                          <div className="flex items-center gap-1.5 flex-wrap">
                            <span className="px-1.5 py-0.5 rounded-md bg-gradient-to-r from-indigo-500/15 to-violet-500/15 font-mono text-[11px] font-bold text-indigo-700 dark:text-indigo-300">
                              #{idx + 1}
                            </span>
                            <span className={`px-2 py-0.5 rounded-md border text-[11px] font-bold ${subStyle.pill}`}>
                              {card.subject}
                            </span>
                            <span className={`px-2 py-0.5 rounded-md border text-[10px] font-bold ${reasonClass}`}>
                              {card.reason}
                            </span>
                          </div>
                          <div className="text-[11px] font-medium text-[#64748B] truncate">
                            {card.chapterName}
                          </div>
                        </div>

                        <span
                          className={`inline-flex items-center gap-1 px-2 py-1 rounded-lg text-[10px] font-bold shrink-0 ${
                            isFlipped
                              ? 'bg-emerald-500/15 text-emerald-700 dark:text-emerald-300'
                              : 'bg-indigo-500/10 text-indigo-600 dark:text-indigo-300'
                          }`}
                        >
                          <RotateCw className="w-3 h-3" />
                          {isFlipped ? 'Front' : 'Flip'}
                        </span>
                      </div>

                      {!isFlipped ? (
                        <div className="pt-0.5 space-y-1">
                          <div className={`text-[10px] font-bold uppercase tracking-wider ${subStyle.label}`}>
                            Recall Prompt
                          </div>
                          <div className="text-sm font-medium text-[#0F172A] dark:text-white leading-relaxed">
                            <MathText text={card.frontPrompt} />
                          </div>
                        </div>
                      ) : (
                        <div className="space-y-2.5 pt-1">
                          <div className="p-3 rounded-xl bg-white/95 dark:bg-[#0B0D10] border border-emerald-500/30 space-y-1 shadow-xs">
                            <div className="text-[10px] font-bold uppercase tracking-wider text-emerald-600 dark:text-emerald-400">
                              Key Formula / Rule
                            </div>
                            <div className="text-xs sm:text-sm font-medium text-[#0F172A] dark:text-white leading-relaxed">
                              <MathText text={card.formulaOrRule} />
                            </div>
                          </div>

                          <div className="p-2.5 rounded-xl bg-amber-500/12 border border-amber-500/30 flex items-start gap-2">
                            <AlertTriangle className="w-3.5 h-3.5 text-amber-600 dark:text-amber-400 shrink-0 mt-0.5" />
                            <div className="text-xs text-amber-900 dark:text-amber-200 leading-relaxed">
                              <span className="font-bold">Trap Alert: </span>
                              <MathText text={card.trapAlert} />
                            </div>
                          </div>

                          <div className="p-2.5 rounded-xl bg-violet-500/12 border border-violet-500/30 flex items-start gap-2">
                            <Lightbulb className="w-3.5 h-3.5 text-violet-600 dark:text-violet-400 shrink-0 mt-0.5" />
                            <div className="text-xs text-violet-900 dark:text-violet-200 leading-relaxed">
                              <span className="font-bold">Trick: </span>
                              <MathText text={card.memoryTrick} />
                            </div>
                          </div>
                        </div>
                      )}
                    </div>
                  );
                })}
              </div>
            </>
          )}
        </div>
      )}

      {/* TAB 2: LAYER 1 VERIFIED FORMULA SHEETS */}
      {activeTab === 'sheets' && (
        <div className="space-y-3.5">
          {/* Colorful Subject Filter */}
          <div className="flex items-center gap-1.5 overflow-x-auto no-scrollbar pb-0.5">
            <button
              type="button"
              onClick={() => setSheetSubject('ALL')}
              className={`px-3 py-1.5 rounded-xl text-xs font-bold border whitespace-nowrap transition-all ${
                sheetSubject === 'ALL'
                  ? 'bg-gradient-to-r from-slate-900 to-slate-700 dark:from-white dark:to-slate-200 text-white dark:text-[#0F172A] border-transparent shadow-sm'
                  : 'bg-white dark:bg-[#14181F] border-[#E5E7EB] dark:border-[#222834] text-[#64748B]'
              }`}
            >
              All ({trackSheets.length})
            </button>
            {sheetSubjects.map((sub) => {
              const st = getSubjectStyle(sub);
              const isActive = sheetSubject === sub;
              return (
                <button
                  key={sub}
                  type="button"
                  onClick={() => setSheetSubject(sub)}
                  className={`px-3 py-1.5 rounded-xl text-xs font-bold border whitespace-nowrap transition-all ${
                    isActive
                      ? st.activeTab
                      : 'bg-white dark:bg-[#14181F] border-[#E5E7EB] dark:border-[#222834] text-[#64748B]'
                  }`}
                >
                  {sub} ({trackSheets.filter((s) => s.subject === sub).length})
                </button>
              );
            })}
          </div>

          {/* Search */}
          <div className="relative">
            <Search className="w-4 h-4 text-teal-600 dark:text-teal-400 absolute left-3.5 top-1/2 -translate-y-1/2" />
            <input
              type="text"
              value={sheetSearch}
              onChange={(e) => setSheetSearch(e.target.value)}
              placeholder="Search formulas or chapters..."
              className="w-full pl-10 pr-9 py-2.5 rounded-xl bg-white dark:bg-[#14181F] border border-[#E5E7EB] dark:border-[#222834] text-xs focus:outline-none focus:border-teal-500 shadow-xs"
            />
            {sheetSearch && (
              <button
                type="button"
                onClick={() => setSheetSearch('')}
                className="absolute right-3 top-1/2 -translate-y-1/2 text-[#64748B]"
                aria-label="Clear search"
              >
                <X className="w-3.5 h-3.5" />
              </button>
            )}
          </div>

          {/* Formula Sheet Cards */}
          <div className="space-y-3">
            {filteredSheets.map((sheet: FormulaSheet) => {
              const isOpen = Boolean(expandedSheets[sheet.id]);
              const subStyle = getSubjectStyle(sheet.subject);
              return (
                <div
                  key={sheet.id}
                  className={`rounded-2xl bg-white dark:bg-[#14181F] border border-[#E5E7EB] dark:border-[#222834] border-l-4 ${subStyle.stripe} overflow-hidden shadow-sm`}
                >
                  <button
                    type="button"
                    onClick={() => toggleSheet(sheet.id)}
                    className="w-full p-4 flex items-center justify-between gap-3 text-left hover:bg-slate-50/70 dark:hover:bg-[#181D26] transition-colors"
                  >
                    <div className="min-w-0 space-y-1.5">
                      <div className="flex items-center gap-1.5 flex-wrap">
                        <span className={`px-2 py-0.5 rounded-md border text-[10px] font-bold ${subStyle.pill}`}>
                          {sheet.subject}
                        </span>
                        <span className="px-2 py-0.5 rounded-md bg-slate-100 dark:bg-[#1E293B] text-[10px] font-bold text-[#475569] dark:text-slate-300">
                          Class {sheet.classLevel}
                        </span>
                        <span className="px-2 py-0.5 rounded-md bg-gradient-to-r from-amber-500/15 to-orange-500/15 border border-amber-500/25 text-amber-700 dark:text-amber-300 text-[10px] font-bold inline-flex items-center gap-1">
                          <Flame className="w-3 h-3 text-orange-500" />
                          {sheet.highYieldTag}
                        </span>
                      </div>
                      <h3 className="font-display font-bold text-sm text-[#0F172A] dark:text-white truncate">
                        {sheet.chapterName}
                      </h3>
                    </div>

                    {isOpen ? (
                      <ChevronUp className="w-4 h-4 text-[#64748B] shrink-0" />
                    ) : (
                      <ChevronDown className="w-4 h-4 text-[#64748B] shrink-0" />
                    )}
                  </button>

                  {isOpen && (
                    <div className="px-4 pb-4 pt-1 border-t border-[#E5E7EB]/70 dark:border-[#222834] space-y-3">
                      <div className="space-y-2 pt-2">
                        {sheet.formulas.map((item, idx) => (
                          <div
                            key={idx}
                            className="p-3 rounded-xl bg-gradient-to-br from-slate-50/90 to-white dark:from-[#0B0D10] dark:to-[#10141C] border border-[#E5E7EB]/90 dark:border-[#222834] space-y-1"
                          >
                            <div className={`text-[11px] font-bold ${subStyle.label}`}>
                              {item.label}
                            </div>
                            <div className="text-xs sm:text-sm text-[#0F172A] dark:text-slate-100 leading-relaxed">
                              <MathText text={item.expr} />
                            </div>
                          </div>
                        ))}
                      </div>

                      {sheet.examTraps.length > 0 && (
                        <div className="p-3 rounded-xl bg-amber-500/12 border border-amber-500/30 space-y-1.5">
                          <div className="text-[11px] font-bold text-amber-700 dark:text-amber-300 flex items-center gap-1.5">
                            <AlertTriangle className="w-3.5 h-3.5" />
                            <span>Exam Traps</span>
                          </div>
                          {sheet.examTraps.map((trap, i) => (
                            <div
                              key={i}
                              className="text-xs text-amber-900 dark:text-amber-200 leading-relaxed"
                            >
                              • <MathText text={trap} />
                            </div>
                          ))}
                        </div>
                      )}

                      <button
                        type="button"
                        onClick={() => onPracticeSheetChapter(sheet.chapterId, sheet.chapterName)}
                        className={`w-full py-2.5 rounded-xl text-xs font-bold inline-flex items-center justify-center gap-1.5 hover:brightness-110 active:scale-[0.99] transition-all ${subStyle.cta}`}
                      >
                        <Play className="w-3.5 h-3.5 fill-current" />
                        <span>Practice {sheet.chapterName}</span>
                      </button>
                    </div>
                  )}
                </div>
              );
            })}
          </div>
        </div>
      )}
    </div>
  );
};
