import React, { useEffect, useMemo, useState } from 'react';
import {
  AlertTriangle,
  ArrowLeft,
  BookOpen,
  CheckCircle2,
  ChevronDown,
  ChevronUp,
  Eye,
  EyeOff,
  Flame,
  Layers,
  Lightbulb,
  Play,
  RefreshCw,
  RotateCcw,
  RotateCw,
  Search,
  Sparkles,
  Star,
  Target,
  X,
} from 'lucide-react';
import { FORMULA_SHEETS, FormulaItem, FormulaSheet } from '../data/formulaSheets';
import { CLOUD_EXTRAS_SYNCED_EVENT, triggerExtrasCloudSync } from '../lib/cloudSync';
import {
  deleteSavedTopicPack,
  fetchAiWeakQuickPicks,
  generateTopicBoosterPack,
  getRandomHardTopics,
  loadSavedTopicPacks,
  matchVerifiedPyqsForTopic,
  saveTopicPack,
  TopicBoosterPack,
} from '../lib/topicBooster';
import { ExamAttempt, ExamTrack, MistakeEntry, Question, Subject } from '../types';
import { MathText } from './MathText';

interface FormulaRevisionViewProps {
  track: ExamTrack;
  studentName?: string;
  mistakes: Record<string, MistakeEntry>;
  attempts: ExamAttempt[];
  solvedQuestionIds: string[];
  onPracticeTopicQuestions: (title: string, questions: Question[]) => void;
  onPracticeSheetChapter: (chapterId: string, chapterName: string) => void;
  onGoToPyqs: () => void;
  onBack: () => void;
}

function splitFormulaLines(expr: string): string[] {
  const parts: string[] = [];
  let current = '';
  let inMath = false;
  for (let i = 0; i < expr.length; i++) {
    const ch = expr[i];
    if (ch === '$' && expr[i - 1] !== '\\') {
      inMath = !inMath;
      current += ch;
    } else if (ch === ';' && !inMath) {
      const trimmed = current.trim();
      if (trimmed) parts.push(trimmed);
      current = '';
    } else {
      current += ch;
    }
  }
  const last = current.trim();
  if (last) parts.push(last);
  return parts.length > 0 ? parts : [expr];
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
    activeTab:
      'bg-gradient-to-r from-blue-600 to-cyan-500 text-white border-transparent shadow-md shadow-blue-500/25',
    stripe: 'border-l-blue-500',
    label: 'text-blue-600 dark:text-blue-400',
    cta: 'bg-gradient-to-r from-blue-600 to-cyan-500 text-white shadow-sm shadow-blue-500/25',
  },
  Chemistry: {
    pill: 'bg-emerald-500/12 text-emerald-700 dark:text-emerald-300 border-emerald-500/25',
    activeTab:
      'bg-gradient-to-r from-emerald-600 to-teal-500 text-white border-transparent shadow-md shadow-emerald-500/25',
    stripe: 'border-l-emerald-500',
    label: 'text-emerald-600 dark:text-emerald-400',
    cta: 'bg-gradient-to-r from-emerald-600 to-teal-500 text-white shadow-sm shadow-emerald-500/25',
  },
  Mathematics: {
    pill: 'bg-violet-500/12 text-violet-700 dark:text-violet-300 border-violet-500/25',
    activeTab:
      'bg-gradient-to-r from-violet-600 to-fuchsia-500 text-white border-transparent shadow-md shadow-violet-500/25',
    stripe: 'border-l-violet-500',
    label: 'text-violet-600 dark:text-violet-400',
    cta: 'bg-gradient-to-r from-violet-600 to-fuchsia-500 text-white shadow-sm shadow-violet-500/25',
  },
  Biology: {
    pill: 'bg-rose-500/12 text-rose-700 dark:text-rose-300 border-rose-500/25',
    activeTab:
      'bg-gradient-to-r from-rose-600 to-pink-500 text-white border-transparent shadow-md shadow-rose-500/25',
    stripe: 'border-l-rose-500',
    label: 'text-rose-600 dark:text-rose-400',
    cta: 'bg-gradient-to-r from-rose-600 to-pink-500 text-white shadow-sm shadow-rose-500/25',
  },
};

const getSubjectStyle = (subject: string) =>
  SUBJECT_STYLES[subject] || SUBJECT_STYLES.Physics;

export const FormulaRevisionView: React.FC<FormulaRevisionViewProps> = ({
  track,
  studentName,
  mistakes,
  attempts,
  solvedQuestionIds,
  onPracticeTopicQuestions,
  onPracticeSheetChapter,
  onGoToPyqs,
  onBack,
}) => {
  const isNeet = track === 'NEET';
  const [activeTab, setActiveTab] = useState<'studio' | 'sheets'>('studio');

  // Blur / Test Recall state
  const [blurRecall, setBlurRecall] = useState(false);
  const [revealedFormulaMap, setRevealedFormulaMap] = useState<Record<string, boolean>>({});
  const [revealedSheets, setRevealedSheets] = useState<Record<string, boolean>>({});

  // AI Topic Studio State
  const [topicInput, setTopicInput] = useState('');
  const [savedPacks, setSavedPacks] = useState<TopicBoosterPack[]>(() =>
    loadSavedTopicPacks(track)
  );
  const [activePack, setActivePack] = useState<TopicBoosterPack | null>(() => {
    const existing = loadSavedTopicPacks(track);
    return existing[0] ?? null;
  });
  const [generating, setGenerating] = useState(false);
  const [errorMsg, setErrorMsg] = useState<string | null>(null);
  const [studioSection, setStudioSection] = useState<'notes' | 'cards' | 'pyqs'>('notes');
  const [flippedCards, setFlippedCards] = useState<Record<string, boolean>>({});
  const [cardRatings, setCardRatings] = useState<Record<string, 'got_it' | 'revise'>>(() => {
    try {
      const raw = localStorage.getItem('rankpulse_topic_studio_card_status_v1');
      return raw ? JSON.parse(raw) : {};
    } catch {
      return {};
    }
  });
  const [matchedPyqs, setMatchedPyqs] = useState<Question[]>([]);
  const [matchedChapterNames, setMatchedChapterNames] = useState<string[]>([]);
  const [pyqMatchType, setPyqMatchType] = useState<'exact' | 'chapter'>('exact');
  const [loadingPyqs, setLoadingPyqs] = useState(false);

  // Background AI Weak Quick Picks (or Random Hard Topics if user has zero mistakes/practice)
  const [aiQuickPicks, setAiQuickPicks] = useState<string[]>([]);
  const [loadingPicks, setLoadingPicks] = useState(false);
  const [randomHardTopics, setRandomHardTopics] = useState<string[]>(() =>
    getRandomHardTopics(track, 5)
  );

  // Formula Sheets State
  const [sheetSubject, setSheetSubject] = useState<Subject | 'ALL' | 'STARRED'>('ALL');
  const [sheetClassLevel, setSheetClassLevel] = useState<'ALL' | '11' | '12'>('ALL');
  const [sheetSearch, setSheetSearch] = useState('');
  const [expandedSheets, setExpandedSheets] = useState<Record<string, boolean>>(() => {
    const first = FORMULA_SHEETS.find((s) => s.tracks.includes(track));
    return first ? { [first.id]: true } : {};
  });
  const [starredFormulas, setStarredFormulas] = useState<Record<string, boolean>>(() => {
    try {
      const raw = localStorage.getItem('rankpulse_starred_formulas_v1');
      return raw ? JSON.parse(raw) : {};
    } catch {
      return {};
    }
  });
  const [revisedSheets, setRevisedSheets] = useState<Record<string, boolean>>(() => {
    try {
      const raw = localStorage.getItem('rankpulse_revised_sheets_v1');
      return raw ? JSON.parse(raw) : {};
    } catch {
      return {};
    }
  });

  // Reload saved packs when track switches
  useEffect(() => {
    const list = loadSavedTopicPacks(track);
    setSavedPacks(list);
    setActivePack(list[0] ?? null);
    setErrorMsg(null);
    setStudioSection('notes');
    setSheetSubject((prev) =>
      (prev === 'Mathematics' && track === 'NEET') || (prev === 'Biology' && track === 'JEE')
        ? 'ALL'
        : prev
    );
  }, [track]);

  // Refresh local extras automatically if cloud hydration finishes after mount
  useEffect(() => {
    const onCloudExtrasSynced = () => {
      try {
        const sRaw = localStorage.getItem('rankpulse_starred_formulas_v1');
        if (sRaw) setStarredFormulas(JSON.parse(sRaw));
      } catch {
        // Ignore parse error
      }
      try {
        const rRaw = localStorage.getItem('rankpulse_revised_sheets_v1');
        if (rRaw) setRevisedSheets(JSON.parse(rRaw));
      } catch {
        // Ignore parse error
      }
      try {
        const cRaw = localStorage.getItem('rankpulse_topic_studio_card_status_v1');
        if (cRaw) setCardRatings(JSON.parse(cRaw));
      } catch {
        // Ignore parse error
      }
      const packs = loadSavedTopicPacks(track);
      setSavedPacks(packs);
      setActivePack((prev) => prev ?? packs[0] ?? null);
    };
    window.addEventListener(CLOUD_EXTRAS_SYNCED_EVENT, onCloudExtrasSynced);
    return () => window.removeEventListener(CLOUD_EXTRAS_SYNCED_EVENT, onCloudExtrasSynced);
  }, [track]);

  // Match real verified PYQs whenever activePack changes
  useEffect(() => {
    let cancelled = false;
    if (!activePack) {
      setMatchedPyqs([]);
      setMatchedChapterNames([]);
      return;
    }
    setLoadingPyqs(true);
    matchVerifiedPyqsForTopic({
      track,
      requestedTopic: activePack.requestedTopic,
      topic: activePack.topicTitle || activePack.requestedTopic,
      subject: activePack.subject,
      matchedChapterIds: activePack.matchedChapterIds,
      searchKeywords: activePack.searchKeywords,
      solvedQuestionIds,
      maxCount: 10,
    })
      .then((res) => {
        if (!cancelled) {
          setMatchedPyqs(res.questions);
          setMatchedChapterNames(res.matchedChapterNames);
          setPyqMatchType(res.matchType);
        }
      })
      .finally(() => {
        if (!cancelled) setLoadingPyqs(false);
      });

    return () => {
      cancelled = true;
    };
  }, [activePack, track, solvedQuestionIds]);

  const hasWrongHistory = useMemo(() => {
    if (Object.keys(mistakes).length > 0) return true;
    return attempts.some(
      (a) =>
        (a.wrongCount || 0) > 0 ||
        (a.mistakeSummaries?.length || 0) > 0 ||
        (a.weakChapterNames?.length || 0) > 0
    );
  }, [mistakes, attempts]);

  // Analyze mistakes in background to populate AI Weak Picks, or shuffle Hard Topics if new user
  useEffect(() => {
    let cancelled = false;
    if (!hasWrongHistory) {
      setAiQuickPicks([]);
      setLoadingPicks(false);
      setRandomHardTopics(getRandomHardTopics(track, 5));
      return;
    }

    setLoadingPicks(true);
    fetchAiWeakQuickPicks({ track, mistakes, attempts })
      .then((res) => {
        if (!cancelled) {
          setAiQuickPicks(res.picks);
        }
      })
      .finally(() => {
        if (!cancelled) setLoadingPicks(false);
      });

    return () => {
      cancelled = true;
    };
  }, [track, hasWrongHistory, mistakes, attempts]);

  const handleGenerateTopic = async (overrideTopic?: string) => {
    const query = (overrideTopic ?? topicInput).trim();
    if (query.length < 2) {
      setErrorMsg('Please enter a topic or chapter name (at least 2 characters).');
      return;
    }
    if (overrideTopic) setTopicInput(overrideTopic);

    setGenerating(true);
    setErrorMsg(null);
    setFlippedCards({});
    setRevealedFormulaMap({});

    try {
      const pack = await generateTopicBoosterPack({
        track,
        studentName,
        topic: query,
        mistakes,
      });
      const updated = saveTopicPack(track, pack);
      setSavedPacks(updated);
      setActivePack(pack);
      setStudioSection('notes');
      triggerExtrasCloudSync();
    } catch (err: any) {
      setErrorMsg(err?.message || 'Unable to generate AI notes right now. Please try again.');
    } finally {
      setGenerating(false);
    }
  };

  const handleDeletePack = (packId: string, e: React.MouseEvent) => {
    e.stopPropagation();
    const next = deleteSavedTopicPack(track, packId);
    setSavedPacks(next);
    if (activePack?.id === packId) {
      setActivePack(next[0] ?? null);
    }
    triggerExtrasCloudSync();
  };

  const rateFlashcard = (packId: string, cardId: string, status: 'got_it' | 'revise') => {
    const key = `${packId}::${cardId}`;
    setCardRatings((prev) => {
      const next = { ...prev, [key]: status };
      try {
        localStorage.setItem('rankpulse_topic_studio_card_status_v1', JSON.stringify(next));
      } catch {
        // Ignore storage error
      }
      return next;
    });
    triggerExtrasCloudSync();
    setFlippedCards((prev) => ({ ...prev, [key]: false }));
  };

  const toggleBlurMode = () => {
    setBlurRecall((prev) => !prev);
    setRevealedFormulaMap({});
    setRevealedSheets({});
  };

  // Formula Sheets memoized lists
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
      if (sheetSubject !== 'ALL' && sheetSubject !== 'STARRED' && s.subject !== sheetSubject) {
        return false;
      }
      if (sheetClassLevel !== 'ALL' && s.classLevel !== sheetClassLevel) {
        return false;
      }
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
  }, [trackSheets, sheetSubject, sheetClassLevel, sheetSearch]);

  const toggleSheet = (id: string) => {
    setExpandedSheets((prev) => ({ ...prev, [id]: !prev[id] }));
  };

  const toggleStarFormula = (sheetId: string, idx: number, e: React.MouseEvent) => {
    e.stopPropagation();
    const key = `${sheetId}::${idx}`;
    setStarredFormulas((prev) => {
      const next = { ...prev };
      if (next[key]) {
        delete next[key];
      } else {
        next[key] = true;
      }
      try {
        localStorage.setItem('rankpulse_starred_formulas_v1', JSON.stringify(next));
      } catch {
        // Ignore storage error
      }
      return next;
    });
    triggerExtrasCloudSync();
  };

  const toggleRevisedSheet = (sheetId: string, e: React.MouseEvent) => {
    e.stopPropagation();
    setRevisedSheets((prev) => {
      const next = { ...prev };
      if (next[sheetId]) {
        delete next[sheetId];
      } else {
        next[sheetId] = true;
      }
      try {
        localStorage.setItem('rankpulse_revised_sheets_v1', JSON.stringify(next));
      } catch {
        // Ignore storage error
      }
      return next;
    });
    triggerExtrasCloudSync();
  };

  const revisedCount = useMemo(
    () => trackSheets.filter((s) => Boolean(revisedSheets[s.id])).length,
    [trackSheets, revisedSheets]
  );

  const totalTrackStarredCount = useMemo(() => {
    let count = 0;
    for (const s of trackSheets) {
      for (let i = 0; i < s.formulas.length; i++) {
        if (starredFormulas[`${s.id}::${i}`]) count++;
      }
    }
    return count;
  }, [trackSheets, starredFormulas]);

  const starredEntries = useMemo(() => {
    const q = sheetSearch.trim().toLowerCase();
    const entries: { sheet: FormulaSheet; item: FormulaItem; idx: number; key: string }[] = [];
    for (const s of trackSheets) {
      if (sheetClassLevel !== 'ALL' && s.classLevel !== sheetClassLevel) continue;
      s.formulas.forEach((item, idx) => {
        const key = `${s.id}::${idx}`;
        if (!starredFormulas[key]) return;
        if (q) {
          const hay = `${s.chapterName} ${s.subject} ${item.label} ${item.expr}`.toLowerCase();
          if (!hay.includes(q)) return;
        }
        entries.push({ sheet: s, item, idx, key });
      });
    }
    return entries;
  }, [trackSheets, starredFormulas, sheetClassLevel, sheetSearch]);

  const activeSubjectStyle = getSubjectStyle(activePack?.subject || 'Physics');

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

        <button
          type="button"
          onClick={toggleBlurMode}
          className={`px-3 py-1.5 rounded-full text-[11px] font-bold inline-flex items-center gap-1.5 border transition-all active:scale-95 shrink-0 ${
            blurRecall
              ? 'bg-gradient-to-r from-amber-500 to-orange-500 text-white border-transparent shadow-sm shadow-amber-500/25'
              : 'bg-white dark:bg-[#14181F] border-[#E5E7EB] dark:border-[#222834] text-[#475569] dark:text-slate-300'
          }`}
          title="Blur formulas to test your memory"
        >
          {blurRecall ? <EyeOff className="w-3.5 h-3.5" /> : <Eye className="w-3.5 h-3.5" />}
          <span>{blurRecall ? 'Blur: ON' : 'Test Recall'}</span>
        </button>
      </div>

      {/* 2-Tab Mode Switcher */}
      <div className="grid grid-cols-2 gap-2 p-1.5 rounded-2xl bg-white dark:bg-[#14181F] border border-[#E5E7EB] dark:border-[#222834] shadow-sm">
        <button
          type="button"
          onClick={() => setActiveTab('studio')}
          className={`py-2.5 px-3 rounded-xl text-xs font-bold inline-flex items-center justify-center gap-1.5 transition-all ${
            activeTab === 'studio'
              ? 'bg-gradient-to-r from-violet-600 via-indigo-600 to-cyan-500 text-white shadow-md shadow-indigo-500/25'
              : 'text-[#64748B] hover:text-[#0F172A] dark:hover:text-white'
          }`}
        >
          <Sparkles className="w-3.5 h-3.5" />
          <span>AI Topic Studio</span>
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

      {/* TAB 1: AI WEAK-TOPIC STUDIO (SHORT NOTES + FLASHCARDS + TARGETED PYQS) */}
      {activeTab === 'studio' && (
        <div className="space-y-4">
          {/* Topic Input & Quick-Pick Generator Card */}
          <div className="rounded-2xl bg-gradient-to-br from-indigo-50 via-violet-50/70 to-fuchsia-50/80 dark:from-[#161930] dark:via-[#151824] dark:to-[#1E142B] border border-indigo-200/80 dark:border-indigo-500/25 p-3.5 space-y-2.5 shadow-sm">
            <label
              htmlFor="weak-topic-input"
              className="block text-xs font-bold text-[#0F172A] dark:text-white tracking-tight"
            >
              Master Any Weak Topic
            </label>
            <form
              onSubmit={(e) => {
                e.preventDefault();
                handleGenerateTopic();
              }}
              className="flex items-center gap-2"
            >
              <div className="relative flex-1 min-w-0">
                <Search className="w-4 h-4 text-indigo-500 absolute left-3 top-1/2 -translate-y-1/2" />
                <input
                  id="weak-topic-input"
                  type="text"
                  value={topicInput}
                  onChange={(e) => setTopicInput(e.target.value)}
                  placeholder="e.g., SN1 vs SN2, Banking of Roads..."
                  className="w-full pl-9 pr-8 py-2.5 rounded-xl bg-white dark:bg-[#0B0D10] border border-indigo-200/80 dark:border-[#2A3244] text-xs font-medium text-[#0F172A] dark:text-white focus:outline-none focus:border-violet-500 shadow-xs"
                />
                {topicInput && (
                  <button
                    type="button"
                    onClick={() => setTopicInput('')}
                    className="absolute right-2.5 top-1/2 -translate-y-1/2 text-[#64748B]"
                    aria-label="Clear topic"
                  >
                    <X className="w-3.5 h-3.5" />
                  </button>
                )}
              </div>

              <button
                type="submit"
                disabled={generating}
                className="px-4 py-2.5 rounded-xl bg-gradient-to-r from-indigo-600 via-violet-600 to-fuchsia-600 hover:brightness-110 text-white text-xs font-bold inline-flex items-center gap-1.5 shrink-0 shadow-md shadow-violet-500/25 active:scale-95 transition-all disabled:opacity-60"
              >
                {generating ? (
                  <RefreshCw className="w-3.5 h-3.5 animate-spin" />
                ) : (
                  <Sparkles className="w-3.5 h-3.5" />
                )}
                <span>{generating ? 'Building...' : 'Generate'}</span>
              </button>
            </form>

            {/* Background AI Weak Picks OR Quick Picks fallback (never disappears) */}
            {loadingPicks ? (
              <div className="flex items-center gap-1.5 text-[11px] font-semibold text-indigo-600 dark:text-indigo-300">
                <RefreshCw className="w-3 h-3 animate-spin" />
                <span>AI finding your weak topics...</span>
              </div>
            ) : hasWrongHistory && aiQuickPicks.length > 0 ? (
              <div className="space-y-1.5">
                <div className="text-[10px] font-bold uppercase tracking-wider text-[#64748B]">
                  Quick Picks
                </div>
                <div className="flex items-center gap-1.5 overflow-x-auto no-scrollbar pb-0.5">
                  {aiQuickPicks.map((topicName) => (
                    <button
                      key={topicName}
                      type="button"
                      disabled={generating}
                      onClick={() => handleGenerateTopic(topicName)}
                      className="px-2.5 py-1 rounded-lg text-[11px] font-semibold border whitespace-nowrap inline-flex items-center gap-1.5 transition-all active:scale-95 bg-rose-500/10 border-rose-500/25 text-rose-700 dark:text-rose-300 hover:bg-rose-500/20"
                    >
                      <span className="w-1.5 h-1.5 rounded-full bg-rose-500" />
                      <span>{topicName}</span>
                    </button>
                  ))}
                </div>
              </div>
            ) : randomHardTopics.length > 0 ? (
              <div className="space-y-1.5">
                <div className="text-[10px] font-bold uppercase tracking-wider text-[#64748B]">
                  Quick Picks
                </div>
                <div className="flex items-center gap-1.5 overflow-x-auto no-scrollbar pb-0.5">
                  {randomHardTopics.map((topicName) => (
                    <button
                      key={topicName}
                      type="button"
                      disabled={generating}
                      onClick={() => handleGenerateTopic(topicName)}
                      className="px-2.5 py-1 rounded-lg text-[11px] font-semibold border whitespace-nowrap inline-flex items-center gap-1.5 transition-all active:scale-95 bg-white/90 dark:bg-[#0B0D10]/80 border-[#E5E7EB] dark:border-[#262D3B] text-[#334155] dark:text-slate-200 hover:border-indigo-400"
                    >
                      <Flame className="w-3 h-3 text-orange-500" />
                      <span>{topicName}</span>
                    </button>
                  ))}
                </div>
              </div>
            ) : null}
          </div>

          {/* Saved Topic Packs Strip */}
          {savedPacks.length > 0 && (
            <div className="flex items-center gap-1.5 overflow-x-auto no-scrollbar pb-0.5">
                {savedPacks.map((p) => {
                  const isSelected = activePack?.id === p.id;
                  return (
                    <div
                      key={p.id}
                      onClick={() => {
                        setActivePack(p);
                        setRevealedFormulaMap({});
                        setErrorMsg(null);
                      }}
                      role="button"
                      tabIndex={0}
                      onKeyDown={(e) => {
                        if (e.key === 'Enter' || e.key === ' ') {
                          e.preventDefault();
                          setActivePack(p);
                          setRevealedFormulaMap({});
                          setErrorMsg(null);
                        }
                      }}
                      className={`cursor-pointer pl-3 pr-1.5 py-1.5 rounded-xl text-xs font-bold border whitespace-nowrap inline-flex items-center gap-1.5 transition-all ${
                        isSelected
                          ? 'bg-gradient-to-r from-indigo-600 to-violet-600 text-white border-transparent shadow-sm'
                          : 'bg-white dark:bg-[#14181F] border-[#E5E7EB] dark:border-[#222834] text-[#475569] dark:text-slate-300'
                      }`}
                    >
                      <span>{p.topicTitle}</span>
                      <button
                        type="button"
                        onClick={(e) => handleDeletePack(p.id, e)}
                        className={`p-0.5 rounded-full hover:bg-black/15 ${
                          isSelected ? 'text-white/80' : 'text-[#94A3B8]'
                        }`}
                        aria-label={`Remove ${p.topicTitle}`}
                      >
                        <X className="w-3 h-3" />
                      </button>
                    </div>
                  );
                })}
            </div>
          )}

          {/* Honest Error Banner (Zero fake data) */}
          {errorMsg && (
            <div className="rounded-2xl bg-rose-500/10 border border-rose-500/30 p-4 flex items-start justify-between gap-3">
              <div className="flex items-start gap-2.5">
                <AlertTriangle className="w-4 h-4 text-rose-600 dark:text-rose-400 shrink-0 mt-0.5" />
                <div className="space-y-1">
                  <div className="text-xs font-bold text-rose-800 dark:text-rose-200">
                    Generation Failed
                  </div>
                  <p className="text-xs text-rose-700 dark:text-rose-300 leading-relaxed">
                    {errorMsg}
                  </p>
                </div>
              </div>
              <button
                type="button"
                onClick={() => handleGenerateTopic()}
                className="px-3 py-1.5 rounded-lg bg-rose-600 text-white text-[11px] font-bold shrink-0"
              >
                Retry
              </button>
            </div>
          )}

          {/* Generating Loader */}
          {generating && (
            <div className="rounded-2xl bg-white dark:bg-[#14181F] border border-indigo-200 dark:border-indigo-500/30 p-7 text-center space-y-3 shadow-sm">
              <div className="w-11 h-11 rounded-2xl bg-gradient-to-br from-violet-600 to-cyan-500 text-white flex items-center justify-center mx-auto shadow-md shadow-indigo-500/25">
                <RefreshCw className="w-5 h-5 animate-spin" />
              </div>
              <div className="space-y-1">
                <p className="font-display font-bold text-sm text-[#0F172A] dark:text-white">
                  Crafting Mastery Pack...
                </p>
                <p className="text-xs text-[#64748B]">
                  Generating notes, cards &amp; PYQs...
                </p>
              </div>
            </div>
          )}

          {/* Empty State before first generation */}
          {!generating && !activePack && !errorMsg && (
            <div className="rounded-2xl bg-white dark:bg-[#14181F] border border-[#E5E7EB] dark:border-[#222834] p-7 text-center space-y-4 shadow-sm">
              <div className="w-12 h-12 rounded-2xl bg-gradient-to-br from-indigo-600 via-violet-600 to-fuchsia-600 text-white flex items-center justify-center mx-auto shadow-md shadow-violet-500/25">
                <Target className="w-6 h-6" />
              </div>
              <div className="space-y-1 max-w-xs mx-auto">
                <h3 className="font-display font-bold text-base text-[#0F172A] dark:text-white">
                  Pick a Weak Topic
                </h3>
                <p className="text-xs text-[#64748B]">
                  Get crisp notes, flashcards &amp; PYQs in seconds.
                </p>
              </div>
            </div>
          )}

          {/* Active 3-Step Mastery Pack */}
          {!generating && activePack && (
            <div className="space-y-3.5">
              {/* Active Topic Title Card */}
              <div
                className={`rounded-2xl bg-white dark:bg-[#14181F] border border-[#E5E7EB] dark:border-[#222834] border-l-4 ${activeSubjectStyle.stripe} p-4 space-y-2 shadow-sm`}
              >
                <div className="flex items-center justify-between gap-2">
                  <span
                    className={`px-2 py-0.5 rounded-md border text-[11px] font-bold ${activeSubjectStyle.pill}`}
                  >
                    {activePack.subject}
                  </span>
                  <button
                    type="button"
                    onClick={() => handleGenerateTopic(activePack.requestedTopic)}
                    className="inline-flex items-center gap-1 text-[11px] font-bold text-indigo-600 dark:text-indigo-300 hover:underline"
                  >
                    <RefreshCw className="w-3 h-3" />
                    <span>Regenerate</span>
                  </button>
                </div>
                <h2 className="font-display font-bold text-base text-[#0F172A] dark:text-white">
                  {activePack.topicTitle}
                </h2>
              </div>

              {/* 3-Step Navigation Pills */}
              <div className="grid grid-cols-3 gap-1.5 p-1 rounded-2xl bg-white dark:bg-[#14181F] border border-[#E5E7EB] dark:border-[#222834] shadow-xs">
                <button
                  type="button"
                  onClick={() => setStudioSection('notes')}
                  className={`py-2 px-2 rounded-xl text-[11px] font-bold transition-all ${
                    studioSection === 'notes'
                      ? 'bg-gradient-to-r from-blue-600 to-cyan-500 text-white shadow-sm'
                      : 'text-[#64748B]'
                  }`}
                >
                  1. Short Notes
                </button>
                <button
                  type="button"
                  onClick={() => setStudioSection('cards')}
                  className={`py-2 px-2 rounded-xl text-[11px] font-bold transition-all ${
                    studioSection === 'cards'
                      ? 'bg-gradient-to-r from-violet-600 to-fuchsia-500 text-white shadow-sm'
                      : 'text-[#64748B]'
                  }`}
                >
                  2. Cards ({activePack.flashcards.length})
                </button>
                <button
                  type="button"
                  onClick={() => setStudioSection('pyqs')}
                  className={`py-2 px-2 rounded-xl text-[11px] font-bold transition-all ${
                    studioSection === 'pyqs'
                      ? 'bg-gradient-to-r from-emerald-600 to-teal-500 text-white shadow-sm'
                      : 'text-[#64748B]'
                  }`}
                >
                  3. PYQs ({matchedPyqs.length})
                </button>
              </div>

              {/* STEP 1: SHORT NOTES + FORMULAS + TRAPS */}
              {studioSection === 'notes' && (
                <div className="space-y-3">
                  {activePack.shortNotes.importantPoints.length > 0 && (
                    <div className="rounded-2xl bg-white dark:bg-[#14181F] border border-[#E5E7EB] dark:border-[#222834] p-4 space-y-2.5 shadow-sm">
                      <div className="flex items-center justify-between gap-2">
                        <span className="text-[11px] font-bold uppercase tracking-wider text-blue-600 dark:text-blue-400">
                          Topper Short Notes
                        </span>
                        <span className="px-2 py-0.5 rounded-full bg-blue-500/10 text-blue-600 dark:text-blue-300 font-mono text-[10px] font-bold">
                          {activePack.shortNotes.importantPoints.length} pts
                        </span>
                      </div>
                      <div className="divide-y divide-[#E5E7EB]/60 dark:divide-[#222834]/80">
                        {activePack.shortNotes.importantPoints.map((pt, idx) => {
                          const sepIdx = pt.indexOf('::');
                          const hasHeading = sepIdx > 1 && sepIdx < 45;
                          const heading = hasHeading ? pt.slice(0, sepIdx).trim() : '';
                          const body = hasHeading ? pt.slice(sepIdx + 2).trim() : pt;
                          return (
                            <div
                              key={idx}
                              className="py-2 first:pt-0.5 last:pb-0 flex items-start gap-2.5 text-xs text-[#334155] dark:text-slate-200 leading-snug"
                            >
                              <span className="w-5 h-5 rounded-md bg-blue-500/12 text-blue-700 dark:text-blue-300 font-mono text-[10px] font-bold flex items-center justify-center shrink-0 mt-0.5">
                                {idx + 1}
                              </span>
                              <div className="flex-1 min-w-0 max-w-full overflow-x-auto no-scrollbar">
                                {hasHeading ? (
                                  <>
                                    <span className="font-bold text-[#0F172A] dark:text-white">
                                      <MathText text={heading} />
                                    </span>{' '}
                                    <span className="text-blue-600 dark:text-blue-400 font-bold">
                                      →
                                    </span>{' '}
                                    <MathText text={body} />
                                  </>
                                ) : (
                                  <MathText text={body} />
                                )}
                              </div>
                            </div>
                          );
                        })}
                      </div>
                    </div>
                  )}

                  {activePack.shortNotes.keyFormulas.length > 0 && (
                    <div className="rounded-2xl bg-white dark:bg-[#14181F] border border-[#E5E7EB] dark:border-[#222834] p-4 space-y-2.5 shadow-sm">
                      <div className="flex items-center justify-between gap-2">
                        <span className="text-[11px] font-bold uppercase tracking-wider text-emerald-600 dark:text-emerald-400">
                          Key Formulas &amp; Rules
                        </span>
                        <div className="flex items-center gap-2">
                          {blurRecall && (
                            <span className="text-[10px] font-semibold text-amber-600 dark:text-amber-400">
                              Tap to reveal
                            </span>
                          )}
                          <span className="px-2 py-0.5 rounded-full bg-emerald-500/10 text-emerald-600 dark:text-emerald-300 font-mono text-[10px] font-bold">
                            {activePack.shortNotes.keyFormulas.length}{' '}
                            {activePack.shortNotes.keyFormulas.length === 1 ? 'formula' : 'formulas'}
                          </span>
                        </div>
                      </div>
                      <div className="space-y-2">
                        {activePack.shortNotes.keyFormulas.map((f, idx) => {
                          const fKey = `${activePack.id}::${idx}`;
                          const isHidden = blurRecall && !revealedFormulaMap[fKey];
                          return (
                            <div
                              key={idx}
                              onClick={() => {
                                if (blurRecall) {
                                  setRevealedFormulaMap((prev) => ({
                                    ...prev,
                                    [fKey]: !prev[fKey],
                                  }));
                                }
                              }}
                              className={`p-3 rounded-xl overflow-hidden bg-gradient-to-br from-slate-50/90 to-white dark:from-[#0B0D10] dark:to-[#10141C] border border-[#E5E7EB]/90 dark:border-[#222834] space-y-1 ${
                                blurRecall ? 'cursor-pointer' : ''
                              }`}
                            >
                              <div className={`text-[11px] font-bold ${activeSubjectStyle.label}`}>
                                <MathText text={f.label} />
                              </div>
                              <div
                                className={`max-w-full overflow-x-auto no-scrollbar text-xs sm:text-sm font-medium text-[#0F172A] dark:text-slate-100 leading-relaxed transition-all duration-200 ${
                                  isHidden ? 'blur-[6px] select-none opacity-60' : ''
                                }`}
                              >
                                <MathText text={f.expr} />
                              </div>
                            </div>
                          );
                        })}
                      </div>
                    </div>
                  )}

                  {activePack.shortNotes.examTraps.length > 0 && (
                    <div className="rounded-2xl bg-amber-500/12 border border-amber-500/30 p-4 space-y-2">
                      <div className="text-[11px] font-bold text-amber-700 dark:text-amber-300 flex items-center gap-1.5">
                        <AlertTriangle className="w-3.5 h-3.5" />
                        <span>NTA Exam Traps</span>
                      </div>
                      {activePack.shortNotes.examTraps.map((trap, idx) => (
                        <div
                          key={idx}
                          className="text-xs text-amber-900 dark:text-amber-200 leading-relaxed"
                        >
                          • <MathText text={trap} />
                        </div>
                      ))}
                    </div>
                  )}

                  <button
                    type="button"
                    onClick={() => setStudioSection('cards')}
                    className="w-full py-2.5 rounded-xl bg-gradient-to-r from-violet-600 to-fuchsia-600 text-white text-xs font-bold inline-flex items-center justify-center gap-1.5 shadow-sm active:scale-[0.99] transition-all"
                  >
                    <RotateCw className="w-3.5 h-3.5" />
                    <span>Flashcards ({activePack.flashcards.length}) →</span>
                  </button>
                </div>
              )}

              {/* STEP 2: AI ACTIVE-RECALL FLASHCARDS */}
              {studioSection === 'cards' && (
                <div className="space-y-3">
                  {activePack.flashcards.length > 0 &&
                    (() => {
                      const mastered = activePack.flashcards.filter(
                        (c) => cardRatings[`${activePack.id}::${c.id}`] === 'got_it'
                      ).length;
                      const pct = Math.round((mastered / activePack.flashcards.length) * 100);
                      return (
                        <div className="rounded-xl bg-white dark:bg-[#14181F] border border-[#E5E7EB] dark:border-[#222834] px-3.5 py-2.5 space-y-1.5 shadow-xs">
                          <div className="flex items-center justify-between text-[11px] font-bold">
                            <span className="text-[#475569] dark:text-slate-300">
                              Recall Mastery
                            </span>
                            <span className="text-emerald-600 dark:text-emerald-400">
                              {mastered}/{activePack.flashcards.length} Mastered
                            </span>
                          </div>
                          <div className="h-1.5 w-full rounded-full bg-slate-100 dark:bg-[#1E293B] overflow-hidden">
                            <div
                              className="h-full rounded-full bg-gradient-to-r from-emerald-500 to-teal-500 transition-all duration-300"
                              style={{ width: `${pct}%` }}
                            />
                          </div>
                        </div>
                      );
                    })()}

                  {activePack.flashcards.map((fc, idx) => {
                    const key = `${activePack.id}::${fc.id}`;
                    const isFlipped = Boolean(flippedCards[key]);
                    const status = cardRatings[key];

                    return (
                      <div
                        key={fc.id}
                        onClick={() =>
                          setFlippedCards((prev) => ({ ...prev, [key]: !prev[key] }))
                        }
                        role="button"
                        tabIndex={0}
                        onKeyDown={(e) => {
                          if (e.key === 'Enter' || e.key === ' ') {
                            e.preventDefault();
                            setFlippedCards((prev) => ({ ...prev, [key]: !prev[key] }));
                          }
                        }}
                        className={`cursor-pointer rounded-2xl border border-l-4 ${activeSubjectStyle.stripe} p-4 space-y-2.5 transition-all shadow-sm active:scale-[0.99] ${
                          isFlipped
                            ? 'bg-gradient-to-br from-emerald-50/80 via-white to-teal-50/70 dark:from-[#0C1D18] dark:via-[#12191E] dark:to-[#0D1A1E] border-emerald-400/50 dark:border-emerald-500/35'
                            : 'bg-white dark:bg-[#14181F] border-[#E5E7EB] dark:border-[#222834] hover:border-violet-300'
                        }`}
                      >
                        <div className="flex items-center justify-between gap-2">
                          <div className="flex items-center gap-1.5 flex-wrap">
                            <span className="px-1.5 py-0.5 rounded-md bg-violet-500/15 font-mono text-[11px] font-bold text-violet-700 dark:text-violet-300">
                              Card #{idx + 1}
                            </span>
                            {status === 'got_it' && (
                              <span className="px-2 py-0.5 rounded-md bg-emerald-500/12 border border-emerald-500/25 text-emerald-700 dark:text-emerald-300 text-[10px] font-bold">
                                Got It ✓
                              </span>
                            )}
                            {status === 'revise' && (
                              <span className="px-2 py-0.5 rounded-md bg-amber-500/12 border border-amber-500/25 text-amber-700 dark:text-amber-300 text-[10px] font-bold">
                                Revise Again
                              </span>
                            )}
                          </div>
                          <span className="inline-flex items-center gap-1 px-2 py-1 rounded-lg bg-indigo-500/10 text-indigo-600 dark:text-indigo-300 text-[10px] font-bold">
                            <RotateCw className="w-3 h-3" />
                            {isFlipped ? 'Front' : 'Flip'}
                          </span>
                        </div>

                        {!isFlipped ? (
                          <div className="text-sm font-medium text-[#0F172A] dark:text-white leading-relaxed pt-0.5">
                            <MathText text={fc.front} />
                          </div>
                        ) : (
                          <div className="space-y-2.5 pt-1">
                            <div className="p-3 rounded-xl bg-white dark:bg-[#0B0D10] border border-emerald-500/30 space-y-1">
                              <div className="text-[10px] font-bold uppercase tracking-wider text-emerald-600 dark:text-emerald-400">
                                Answer / Formula
                              </div>
                              <div className="text-xs sm:text-sm font-medium text-[#0F172A] dark:text-white leading-relaxed">
                                <MathText text={fc.back} />
                              </div>
                            </div>

                            <div className="p-2.5 rounded-xl bg-violet-500/12 border border-violet-500/30 flex items-start gap-2">
                              <Lightbulb className="w-3.5 h-3.5 text-violet-600 dark:text-violet-400 shrink-0 mt-0.5" />
                              <div className="text-xs text-violet-900 dark:text-violet-200 leading-relaxed">
                                <span className="font-bold">Hook: </span>
                                <MathText text={fc.memoryHook} />
                              </div>
                            </div>

                            <div
                              className="grid grid-cols-2 gap-2"
                              onClick={(e) => e.stopPropagation()}
                            >
                              <button
                                type="button"
                                onClick={() => rateFlashcard(activePack.id, fc.id, 'revise')}
                                className="py-2 rounded-xl bg-amber-500/12 border border-amber-500/30 text-amber-700 dark:text-amber-300 text-xs font-bold inline-flex items-center justify-center gap-1"
                              >
                                <RotateCcw className="w-3 h-3" />
                                <span>Revise Again</span>
                              </button>
                              <button
                                type="button"
                                onClick={() => rateFlashcard(activePack.id, fc.id, 'got_it')}
                                className="py-2 rounded-xl bg-emerald-600 text-white text-xs font-bold inline-flex items-center justify-center gap-1 shadow-sm"
                              >
                                <CheckCircle2 className="w-3 h-3" />
                                <span>Got It</span>
                              </button>
                            </div>
                          </div>
                        )}
                      </div>
                    );
                  })}

                  <button
                    type="button"
                    onClick={() => setStudioSection('pyqs')}
                    className="w-full py-2.5 rounded-xl bg-gradient-to-r from-emerald-600 to-teal-500 text-white text-xs font-bold inline-flex items-center justify-center gap-1.5 shadow-sm active:scale-[0.99] transition-all"
                  >
                    <Play className="w-3.5 h-3.5 fill-current" />
                    <span>Solve PYQs ({matchedPyqs.length}) →</span>
                  </button>
                </div>
              )}

              {/* STEP 3: TARGETED VERIFIED PYQS */}
              {studioSection === 'pyqs' && (
                <div className="space-y-3">
                  {loadingPyqs ? (
                    <div className="rounded-2xl bg-white dark:bg-[#14181F] border border-[#E5E7EB] dark:border-[#222834] p-7 text-center space-y-2">
                      <RefreshCw className="w-6 h-6 text-emerald-500 animate-spin mx-auto" />
                      <p className="text-xs font-semibold text-[#64748B]">
                        Matching verified PYQs...
                      </p>
                    </div>
                  ) : matchedPyqs.length > 0 ? (
                    <div className="rounded-2xl bg-white dark:bg-[#14181F] border border-emerald-500/30 p-4 space-y-3 shadow-sm">
                      <div className="flex items-center justify-between gap-2">
                        <span
                          className={`px-2.5 py-0.5 rounded-full text-[10px] font-bold uppercase tracking-wider ${
                            pyqMatchType === 'exact'
                              ? 'bg-emerald-500/12 text-emerald-700 dark:text-emerald-300'
                              : 'bg-amber-500/12 text-amber-700 dark:text-amber-300'
                          }`}
                        >
                          {pyqMatchType === 'exact' ? 'Exact Topic PYQs' : 'Related Chapter PYQs'}
                        </span>
                        <span className="font-mono text-xs font-bold text-emerald-600 dark:text-emerald-400">
                          {matchedPyqs.length} Qs
                        </span>
                      </div>

                      {matchedChapterNames.length > 0 && (
                        <div className="text-[11px] font-medium text-[#64748B] truncate">
                          {matchedChapterNames[0]}
                          {matchedChapterNames.length > 1
                            ? ` +${matchedChapterNames.length - 1} more`
                            : ''}
                        </div>
                      )}

                      <div className="space-y-2">
                        {matchedPyqs.slice(0, 3).map((q, i) => (
                          <div
                            key={q.id}
                            className="p-2.5 rounded-xl bg-[#FAFAFB] dark:bg-[#0B0D10] border border-[#E5E7EB]/80 dark:border-[#222834] space-y-1"
                          >
                            <div className="flex items-center justify-between text-[10px] font-bold text-[#64748B]">
                              <span>Q{i + 1}</span>
                              {q.yearTag && (
                                <span className="text-emerald-600 dark:text-emerald-400">
                                  {q.yearTag}
                                </span>
                              )}
                            </div>
                            <div className="text-xs text-[#0F172A] dark:text-slate-200 line-clamp-2">
                              <MathText text={q.prompt} />
                            </div>
                          </div>
                        ))}
                      </div>

                      <button
                        type="button"
                        onClick={() =>
                          onPracticeTopicQuestions(
                            `${activePack.topicTitle} Drill`,
                            matchedPyqs
                          )
                        }
                        className="w-full py-3 px-4 rounded-xl bg-gradient-to-r from-emerald-600 via-teal-500 to-cyan-600 hover:brightness-110 text-white text-xs font-bold inline-flex items-center justify-center gap-2 shadow-md shadow-teal-500/25 active:scale-[0.99] transition-all"
                      >
                        <Play className="w-4 h-4 fill-current" />
                        <span>Practice {matchedPyqs.length} PYQs</span>
                      </button>
                    </div>
                  ) : (
                    <div className="rounded-2xl bg-white dark:bg-[#14181F] border border-[#E5E7EB] dark:border-[#222834] p-6 text-center space-y-3">
                      <BookOpen className="w-7 h-7 text-[#64748B] mx-auto" />
                      <p className="text-xs font-semibold text-[#64748B]">
                        No exact PYQ match found for this topic.
                      </p>
                      <button
                        type="button"
                        onClick={onGoToPyqs}
                        className="px-4 py-2 rounded-xl bg-accent text-white text-xs font-bold inline-flex items-center gap-1.5"
                      >
                        <BookOpen className="w-3.5 h-3.5" />
                        <span>Browse PYQs</span>
                      </button>
                    </div>
                  )}
                </div>
              )}
            </div>
          )}
        </div>
      )}

      {/* TAB 2: VERIFIED FORMULA SHEETS */}
      {activeTab === 'sheets' && (
        <div className="space-y-3.5">
          {/* Syllabus Revision Progress Tracker */}
          <div className="rounded-2xl bg-white dark:bg-[#14181F] border border-[#E5E7EB] dark:border-[#222834] p-3.5 space-y-2 shadow-sm">
            <div className="flex items-center justify-between gap-2 text-xs">
              <span className="font-bold text-[#0F172A] dark:text-white inline-flex items-center gap-1.5">
                <CheckCircle2 className="w-4 h-4 text-emerald-500" />
                <span>Syllabus Revised</span>
              </span>
              <span className="font-mono font-bold text-emerald-600 dark:text-emerald-400">
                {revisedCount} / {trackSheets.length} Chapters (
                {Math.round((revisedCount / Math.max(1, trackSheets.length)) * 100)}%)
              </span>
            </div>
            <div className="h-2 rounded-full bg-slate-100 dark:bg-[#0B0D10] overflow-hidden">
              <div
                className="h-full rounded-full bg-gradient-to-r from-emerald-500 to-teal-500 transition-all duration-300"
                style={{
                  width: `${Math.round((revisedCount / Math.max(1, trackSheets.length)) * 100)}%`,
                }}
              />
            </div>
          </div>

          {/* Subject & Starred Pocket Filter */}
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
            <button
              type="button"
              onClick={() => setSheetSubject('STARRED')}
              className={`px-3 py-1.5 rounded-xl text-xs font-bold border whitespace-nowrap inline-flex items-center gap-1 transition-all ${
                sheetSubject === 'STARRED'
                  ? 'bg-gradient-to-r from-amber-500 to-orange-500 text-white border-transparent shadow-md shadow-amber-500/25'
                  : 'bg-amber-500/10 border-amber-500/25 text-amber-700 dark:text-amber-300'
              }`}
            >
              <Star
                className={`w-3.5 h-3.5 ${
                  sheetSubject === 'STARRED' ? 'fill-white text-white' : 'fill-amber-500 text-amber-500'
                }`}
              />
              <span>Starred ({totalTrackStarredCount})</span>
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

          {/* Class XI / XII Filter + Search */}
          <div className="flex items-center gap-2">
            <div className="flex items-center p-1 rounded-xl bg-white dark:bg-[#14181F] border border-[#E5E7EB] dark:border-[#222834] shrink-0 shadow-xs">
              {(['ALL', '11', '12'] as const).map((lvl) => (
                <button
                  key={lvl}
                  type="button"
                  onClick={() => setSheetClassLevel(lvl)}
                  className={`px-2.5 py-1.5 rounded-lg text-[11px] font-bold transition-all ${
                    sheetClassLevel === lvl
                      ? 'bg-slate-900 dark:bg-white text-white dark:text-[#0F172A]'
                      : 'text-[#64748B]'
                  }`}
                >
                  {lvl === 'ALL' ? 'All' : lvl === '11' ? 'XI' : 'XII'}
                </button>
              ))}
            </div>

            <div className="relative flex-1 min-w-0">
              <Search className="w-4 h-4 text-teal-600 dark:text-teal-400 absolute left-3 top-1/2 -translate-y-1/2" />
              <input
                type="text"
                value={sheetSearch}
                onChange={(e) => setSheetSearch(e.target.value)}
                placeholder="Search chapters or formulas..."
                className="w-full pl-9 pr-8 py-2 rounded-xl bg-white dark:bg-[#14181F] border border-[#E5E7EB] dark:border-[#222834] text-xs focus:outline-none focus:border-teal-500 shadow-xs"
              />
              {sheetSearch && (
                <button
                  type="button"
                  onClick={() => setSheetSearch('')}
                  className="absolute right-2.5 top-1/2 -translate-y-1/2 text-[#64748B]"
                  aria-label="Clear search"
                >
                  <X className="w-3.5 h-3.5" />
                </button>
              )}
            </div>
          </div>

          {/* Starred Pocket Formula Book View */}
          {sheetSubject === 'STARRED' ? (
            starredEntries.length === 0 ? (
              <div className="rounded-2xl bg-white dark:bg-[#14181F] border border-[#E5E7EB] dark:border-[#222834] p-7 text-center space-y-3 shadow-sm">
                <div className="w-11 h-11 rounded-2xl bg-amber-500/15 text-amber-500 flex items-center justify-center mx-auto">
                  <Star className="w-5 h-5" />
                </div>
                <div className="space-y-1">
                  <h3 className="font-display font-bold text-sm text-[#0F172A] dark:text-white">
                    Your Pocket Formula Book is Empty
                  </h3>
                  <p className="text-xs text-[#64748B]">
                    Tap ★ on tricky formulas inside any chapter to save them for exam-morning revision.
                  </p>
                </div>
                <button
                  type="button"
                  onClick={() => setSheetSubject('ALL')}
                  className="px-4 py-2 rounded-xl bg-gradient-to-r from-amber-500 to-orange-500 text-white text-xs font-bold shadow-sm"
                >
                  Browse Formula Sheets
                </button>
              </div>
            ) : (
              <div className="space-y-2.5">
                {starredEntries.map(({ sheet, item, idx, key }) => {
                  const subStyle = getSubjectStyle(sheet.subject);
                  const isHidden = blurRecall && !revealedFormulaMap[key];
                  return (
                    <div
                      key={key}
                      onClick={() => {
                        if (blurRecall) {
                          setRevealedFormulaMap((prev) => ({
                            ...prev,
                            [key]: !prev[key],
                          }));
                        }
                      }}
                      className={`p-3.5 rounded-2xl overflow-hidden bg-white dark:bg-[#14181F] border border-[#E5E7EB] dark:border-[#222834] border-l-4 ${subStyle.stripe} space-y-1.5 shadow-sm ${
                        blurRecall ? 'cursor-pointer' : ''
                      }`}
                    >
                      <div className="flex items-start justify-between gap-2">
                        <div className="min-w-0 space-y-1">
                          <div className="flex items-center gap-1.5 flex-wrap">
                            <span
                              className={`px-2 py-0.5 rounded-md border text-[10px] font-bold ${subStyle.pill}`}
                            >
                              {sheet.subject} · XI{sheet.classLevel === '12' ? 'I' : ''}
                            </span>
                            <span className="text-[10px] font-semibold text-[#64748B] truncate">
                              {sheet.chapterName}
                            </span>
                          </div>
                          <div className={`text-[11px] font-bold ${subStyle.label}`}>
                            <MathText text={item.label} />
                          </div>
                        </div>
                        <button
                          type="button"
                          onClick={(e) => toggleStarFormula(sheet.id, idx, e)}
                          className="p-1.5 rounded-lg text-amber-500 hover:bg-amber-500/10 shrink-0"
                          aria-label="Remove from Starred"
                        >
                          <Star className="w-4 h-4 fill-amber-500" />
                        </button>
                      </div>
                      <div
                        className={`max-w-full overflow-x-auto no-scrollbar text-xs sm:text-sm text-[#0F172A] dark:text-slate-100 leading-relaxed transition-all duration-200 ${
                          isHidden ? 'blur-[6px] select-none opacity-60' : ''
                        }`}
                      >
                        <MathText text={item.expr} />
                      </div>
                    </div>
                  );
                })}
              </div>
            )
          ) : (
            /* Formula Sheet Cards */
            <div className="space-y-3">
              {filteredSheets.length === 0 ? (
                <div className="rounded-2xl bg-white dark:bg-[#14181F] border border-[#E5E7EB] dark:border-[#222834] p-6 text-center space-y-2">
                  <p className="text-xs font-semibold text-[#64748B]">
                    No matching chapters found.
                  </p>
                  <button
                    type="button"
                    onClick={() => {
                      setSheetSubject('ALL');
                      setSheetClassLevel('ALL');
                      setSheetSearch('');
                    }}
                    className="px-3 py-1.5 rounded-lg bg-slate-900 dark:bg-white text-white dark:text-[#0F172A] text-[11px] font-bold"
                  >
                    Reset Filters
                  </button>
                </div>
              ) : (
                filteredSheets.map((sheet: FormulaSheet) => {
                  const isOpen = Boolean(expandedSheets[sheet.id]);
                  const isRevised = Boolean(revisedSheets[sheet.id]);
                  const subStyle = getSubjectStyle(sheet.subject);
                  const isSheetHidden = blurRecall && !revealedSheets[sheet.id];
                  const targetChapterId =
                    isNeet && sheet.neetChapterId ? sheet.neetChapterId : sheet.chapterId;

                  return (
                    <div
                      key={sheet.id}
                      className={`rounded-2xl bg-white dark:bg-[#14181F] border border-[#E5E7EB] dark:border-[#222834] border-l-4 ${subStyle.stripe} overflow-hidden shadow-sm`}
                    >
                      <div
                        onClick={() => toggleSheet(sheet.id)}
                        role="button"
                        tabIndex={0}
                        onKeyDown={(e) => {
                          if (e.key === 'Enter' || e.key === ' ') {
                            e.preventDefault();
                            toggleSheet(sheet.id);
                          }
                        }}
                        className="w-full p-4 flex items-center justify-between gap-2.5 text-left hover:bg-slate-50/70 dark:hover:bg-[#181D26] transition-colors cursor-pointer"
                      >
                        <div className="min-w-0 space-y-1.5 flex-1">
                          <div className="flex items-center gap-1.5 flex-wrap">
                            <span
                              className={`px-2 py-0.5 rounded-md border text-[10px] font-bold ${subStyle.pill}`}
                            >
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

                        <div className="flex items-center gap-1.5 shrink-0">
                          <button
                            type="button"
                            onClick={(e) => toggleRevisedSheet(sheet.id, e)}
                            className={`px-2 py-1 rounded-lg text-[10px] font-bold border inline-flex items-center gap-1 transition-all ${
                              isRevised
                                ? 'bg-emerald-500/15 border-emerald-500/30 text-emerald-700 dark:text-emerald-300'
                                : 'bg-slate-100/80 dark:bg-[#1A2029] border-transparent text-[#64748B] hover:text-emerald-600'
                            }`}
                            aria-label={isRevised ? 'Unmark revised' : 'Mark chapter revised'}
                          >
                            <CheckCircle2 className="w-3 h-3" />
                            <span>{isRevised ? 'Revised' : 'Mark'}</span>
                          </button>

                          {isOpen ? (
                            <ChevronUp className="w-4 h-4 text-[#64748B]" />
                          ) : (
                            <ChevronDown className="w-4 h-4 text-[#64748B]" />
                          )}
                        </div>
                      </div>

                      {isOpen && (
                        <div className="px-4 pb-4 pt-1 border-t border-[#E5E7EB]/70 dark:border-[#222834] space-y-3">
                          {blurRecall && (
                            <div className="flex justify-end pt-2">
                              <button
                                type="button"
                                onClick={() =>
                                  setRevealedSheets((prev) => ({
                                    ...prev,
                                    [sheet.id]: !prev[sheet.id],
                                  }))
                                }
                                className={`px-2.5 py-1 rounded-lg text-[11px] font-bold inline-flex items-center gap-1 ${
                                  isSheetHidden
                                    ? 'bg-amber-500/15 text-amber-700 dark:text-amber-300'
                                    : 'bg-emerald-500/15 text-emerald-700 dark:text-emerald-300'
                                }`}
                              >
                                {isSheetHidden ? (
                                  <Eye className="w-3 h-3" />
                                ) : (
                                  <EyeOff className="w-3 h-3" />
                                )}
                                <span>{isSheetHidden ? 'Reveal Formulas' : 'Hide Formulas'}</span>
                              </button>
                            </div>
                          )}

                          <div className="space-y-3 pt-1.5">
                            {sheet.formulas.map((item, idx) => {
                              const starKey = `${sheet.id}::${idx}`;
                              const isStarred = Boolean(starredFormulas[starKey]);
                              const formulaLines = splitFormulaLines(item.expr);
                              return (
                                <div
                                  key={idx}
                                  onClick={() => {
                                    if (blurRecall) {
                                      setRevealedSheets((prev) => ({
                                        ...prev,
                                        [sheet.id]: !prev[sheet.id],
                                      }));
                                    }
                                  }}
                                  className={`p-4 rounded-2xl overflow-hidden bg-gradient-to-br from-slate-50/95 via-white to-slate-50/60 dark:from-[#0B0E14] dark:via-[#10141D] dark:to-[#0D1118] border border-slate-200/90 dark:border-[#222938] shadow-sm space-y-2.5 ${
                                    blurRecall ? 'cursor-pointer' : ''
                                  }`}
                                >
                                  <div className="flex items-start justify-between gap-2.5">
                                    <div className="flex items-center gap-2 min-w-0">
                                      <span className="inline-flex items-center justify-center px-1.5 py-0.5 rounded-md text-[10px] font-mono font-bold bg-slate-200/70 dark:bg-white/10 text-slate-600 dark:text-slate-300 shrink-0">
                                        {String(idx + 1).padStart(2, '0')}
                                      </span>
                                      <div className={`text-xs font-bold leading-snug ${subStyle.label}`}>
                                        <MathText text={item.label} />
                                      </div>
                                    </div>
                                    <button
                                      type="button"
                                      onClick={(e) => toggleStarFormula(sheet.id, idx, e)}
                                      className={`p-1 rounded-lg transition-colors shrink-0 ${
                                        isStarred
                                          ? 'text-amber-500 bg-amber-500/10'
                                          : 'text-slate-400 hover:text-amber-500 hover:bg-slate-100 dark:hover:bg-white/5'
                                      }`}
                                      aria-label={isStarred ? 'Unstar formula' : 'Star formula'}
                                    >
                                      <Star
                                        className={`w-3.5 h-3.5 ${
                                          isStarred ? 'fill-amber-500' : ''
                                        }`}
                                      />
                                    </button>
                                  </div>
                                  <div
                                    className={`max-w-full overflow-x-auto no-scrollbar text-[13px] sm:text-sm text-[#0F172A] dark:text-slate-100 leading-7 transition-all duration-200 ${
                                      isSheetHidden ? 'blur-[6px] select-none opacity-60' : ''
                                    }`}
                                  >
                                    {formulaLines.length > 1 ? (
                                      <div className="space-y-2 pt-0.5">
                                        {formulaLines.map((line, li) => (
                                          <div
                                            key={li}
                                            className="flex items-start gap-2.5 px-2.5 py-1.5 rounded-xl bg-white/80 dark:bg-white/[0.03] border border-slate-200/60 dark:border-white/[0.06]"
                                          >
                                            <span className="w-1.5 h-1.5 rounded-full bg-slate-400/70 dark:bg-slate-500 mt-2.5 shrink-0" />
                                            <div className="min-w-0 flex-1 break-words">
                                              <MathText text={line} />
                                            </div>
                                          </div>
                                        ))}
                                      </div>
                                    ) : (
                                      <div className="px-2.5 py-1.5 rounded-xl bg-white/80 dark:bg-white/[0.03] border border-slate-200/60 dark:border-white/[0.06] break-words">
                                        <MathText text={formulaLines[0]} />
                                      </div>
                                    )}
                                  </div>
                                </div>
                              );
                            })}
                          </div>

                          {sheet.examTraps.length > 0 && (
                            <div className="p-4 rounded-2xl bg-amber-500/10 border border-amber-500/30 space-y-2.5">
                              <div className="text-xs font-bold text-amber-700 dark:text-amber-300 flex items-center gap-1.5">
                                <AlertTriangle className="w-3.5 h-3.5" />
                                <span>High-Yield Exam Traps</span>
                              </div>
                              <div className="space-y-2">
                                {sheet.examTraps.map((trap, i) => (
                                  <div
                                    key={i}
                                    className="flex items-start gap-2 text-xs text-amber-900 dark:text-amber-200 leading-relaxed"
                                  >
                                    <span className="text-amber-500 font-bold mt-0.5">•</span>
                                    <div className="min-w-0 flex-1">
                                      <MathText text={trap} />
                                    </div>
                                  </div>
                                ))}
                              </div>
                            </div>
                          )}

                          <div className="grid grid-cols-2 gap-2">
                            <button
                              type="button"
                              onClick={() =>
                                onPracticeSheetChapter(targetChapterId, sheet.chapterName)
                              }
                              className={`py-2.5 px-3 rounded-xl text-xs font-bold inline-flex items-center justify-center gap-1.5 hover:brightness-110 active:scale-[0.99] transition-all ${subStyle.cta}`}
                            >
                              <Play className="w-3.5 h-3.5 fill-current" />
                              <span>Practice PYQs</span>
                            </button>

                            <button
                              type="button"
                              onClick={() => {
                                setActiveTab('studio');
                                handleGenerateTopic(sheet.chapterName);
                              }}
                              className="py-2.5 px-3 rounded-xl text-xs font-bold inline-flex items-center justify-center gap-1.5 bg-indigo-500/12 border border-indigo-500/25 text-indigo-700 dark:text-indigo-300 hover:bg-indigo-500/20 active:scale-[0.99] transition-all"
                            >
                              <Sparkles className="w-3.5 h-3.5" />
                              <span>AI Notes &amp; Cards</span>
                            </button>
                          </div>
                        </div>
                      )}
                    </div>
                  );
                })
              )}
            </div>
          )}
        </div>
      )}
    </div>
  );
};
