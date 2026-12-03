import React, { useMemo, useState } from 'react';
import {
  ArrowLeft,
  Check,
  Clock,
  FileSpreadsheet,
  Flame,
  Layers,
  Play,
  Search,
  Shuffle,
  Sliders,
  Sparkles,
  X,
} from 'lucide-react';
import { CHAPTERS } from '../data/chapters';
import { ChapterInfo, ExamTrack, Question, Subject } from '../types';

interface CustomTestBuilderViewProps {
  track: ExamTrack;
  solvedQuestionIds: string[];
  fallbackQuestions: Question[];
  onStartTimedTest: (title: string, questions: Question[], durationMin: number) => void;
  onStartPracticeSet: (title: string, questions: Question[]) => void;
  onBack: () => void;
}

const QUESTION_PRESETS = [15, 30, 45, 60, 90];
const DURATION_PRESETS = [20, 30, 45, 60, 90, 120];

const SUBJECT_COLOR: Record<
  Subject,
  { tabActive: string; badge: string; dot: string; selectedCard: string; check: string }
> = {
  Physics: {
    tabActive: 'bg-gradient-to-r from-sky-500 to-blue-600 text-white border-transparent shadow-sm',
    badge: 'bg-sky-500/10 text-sky-700 dark:text-sky-300 border-sky-500/20',
    dot: 'bg-sky-500',
    selectedCard: 'bg-sky-50/70 dark:bg-sky-500/10 border-sky-500/60 ring-1 ring-sky-500/40',
    check: 'bg-sky-500 border-sky-500 text-white',
  },
  Chemistry: {
    tabActive: 'bg-gradient-to-r from-emerald-500 to-teal-600 text-white border-transparent shadow-sm',
    badge: 'bg-emerald-500/10 text-emerald-700 dark:text-emerald-300 border-emerald-500/20',
    dot: 'bg-emerald-500',
    selectedCard: 'bg-emerald-50/70 dark:bg-emerald-500/10 border-emerald-500/60 ring-1 ring-emerald-500/40',
    check: 'bg-emerald-500 border-emerald-500 text-white',
  },
  Mathematics: {
    tabActive: 'bg-gradient-to-r from-violet-500 to-purple-600 text-white border-transparent shadow-sm',
    badge: 'bg-violet-500/10 text-violet-700 dark:text-violet-300 border-violet-500/20',
    dot: 'bg-violet-500',
    selectedCard: 'bg-violet-50/70 dark:bg-violet-500/10 border-violet-500/60 ring-1 ring-violet-500/40',
    check: 'bg-violet-500 border-violet-500 text-white',
  },
  Biology: {
    tabActive: 'bg-gradient-to-r from-rose-500 to-pink-600 text-white border-transparent shadow-sm',
    badge: 'bg-rose-500/10 text-rose-700 dark:text-rose-300 border-rose-500/20',
    dot: 'bg-rose-500',
    selectedCard: 'bg-rose-50/70 dark:bg-rose-500/10 border-rose-500/60 ring-1 ring-rose-500/40',
    check: 'bg-rose-500 border-rose-500 text-white',
  },
};

function shuffleArray<T>(arr: T[]): T[] {
  const copy = [...arr];
  for (let i = copy.length - 1; i > 0; i--) {
    const j = Math.floor(Math.random() * (i + 1));
    [copy[i], copy[j]] = [copy[j], copy[i]];
  }
  return copy;
}

export const CustomTestBuilderView: React.FC<CustomTestBuilderViewProps> = ({
  track,
  solvedQuestionIds,
  fallbackQuestions,
  onStartTimedTest,
  onStartPracticeSet,
  onBack,
}) => {
  const isNeet = track === 'NEET';
  const subjects: Subject[] = useMemo(
    () => (isNeet ? ['Physics', 'Chemistry', 'Biology'] : ['Physics', 'Chemistry', 'Mathematics']),
    [isNeet]
  );

  const trackChapters = useMemo(
    () => CHAPTERS.filter((c) => c.track === track),
    [track]
  );

  const [selectedSubject, setSelectedSubject] = useState<Subject | 'ALL'>('ALL');
  const [classFilter, setClassFilter] = useState<'ALL' | '11' | '12'>('ALL');
  const [searchQuery, setSearchQuery] = useState('');
  const [selectedIds, setSelectedIds] = useState<string[]>([]);
  const [questionCountInput, setQuestionCountInput] = useState<string>('30');
  const [durationInput, setDurationInput] = useState<string>('45');
  const [launchMode, setLaunchMode] = useState<'exam' | 'practice'>('exam');
  const [shuffleOn, setShuffleOn] = useState(true);
  const [unsolvedFirst, setUnsolvedFirst] = useState(true);
  const [mcqOnly, setMcqOnly] = useState(false);
  const [customTitle, setCustomTitle] = useState('');
  const [building, setBuilding] = useState(false);
  const [errorMsg, setErrorMsg] = useState<string | null>(null);

  const solvedSet = useMemo(() => new Set(solvedQuestionIds), [solvedQuestionIds]);

  const selectedChapters = useMemo(
    () => trackChapters.filter((c) => selectedIds.includes(c.id)),
    [trackChapters, selectedIds]
  );

  const totalAvailablePool = useMemo(
    () => selectedChapters.reduce((acc, c) => acc + (c.pyqCount || 0), 0),
    [selectedChapters]
  );

  const selectedBySubject = useMemo(() => {
    const map: Record<string, number> = {};
    selectedChapters.forEach((c) => {
      map[c.subject] = (map[c.subject] || 0) + 1;
    });
    return map;
  }, [selectedChapters]);

  const filteredChapters = useMemo(() => {
    const q = searchQuery.trim().toLowerCase();
    return trackChapters.filter((c) => {
      if (selectedSubject !== 'ALL' && c.subject !== selectedSubject) return false;
      if (classFilter !== 'ALL' && c.classLevel !== classFilter) return false;
      if (q && !c.name.toLowerCase().includes(q) && !c.subject.toLowerCase().includes(q)) {
        return false;
      }
      return true;
    });
  }, [trackChapters, selectedSubject, classFilter, searchQuery]);

  const toggleChapter = (id: string) => {
    setErrorMsg(null);
    setSelectedIds((prev) =>
      prev.includes(id) ? prev.filter((x) => x !== id) : [...prev, id]
    );
  };

  const selectVisibleChapters = () => {
    setErrorMsg(null);
    const visibleIds = filteredChapters.map((c) => c.id);
    setSelectedIds((prev) => Array.from(new Set([...prev, ...visibleIds])));
  };

  const clearSelection = () => {
    setErrorMsg(null);
    setSelectedIds([]);
  };

  const parsedCount = Math.max(1, Math.min(180, parseInt(questionCountInput || '30', 10) || 30));
  const parsedDuration = Math.max(5, Math.min(240, parseInt(durationInput || '45', 10) || 45));

  const handleSelectCountPreset = (cnt: number) => {
    setQuestionCountInput(String(cnt));
    const suggested = Math.max(10, Math.round(cnt * (isNeet ? 1.0 : 1.5)));
    setDurationInput(String(suggested));
  };

  const handleGenerateAndLaunch = async () => {
    if (selectedChapters.length === 0 || building) {
      setErrorMsg('Pick at least 1 chapter.');
      return;
    }
    setBuilding(true);
    setErrorMsg(null);

    try {
      const pools = await Promise.all(
        selectedChapters.map(async (chap: ChapterInfo): Promise<Question[]> => {
          try {
            const res = await fetch(`/chapter_questions/${chap.id}.json`);
            if (res.ok) {
              const data = await res.json();
              if (Array.isArray(data) && data.length > 0) return data;
            }
          } catch {
            // fallback below
          }
          return fallbackQuestions.filter((q) => q.chapterId === chap.id);
        })
      );

      const preparedPools = pools
        .map((list) => {
          let filtered = mcqOnly
            ? list.filter((q) => q.format === 'MCQ' || q.format === 'MCQ Multiple')
            : list;
          if (filtered.length === 0) filtered = list;

          if (unsolvedFirst) {
            const unsolved = filtered.filter((q) => !solvedSet.has(q.id));
            const solved = filtered.filter((q) => solvedSet.has(q.id));
            return [
              ...(shuffleOn ? shuffleArray(unsolved) : unsolved),
              ...(shuffleOn ? shuffleArray(solved) : solved),
            ];
          }
          return shuffleOn ? shuffleArray(filtered) : filtered;
        })
        .filter((list) => list.length > 0);

      if (preparedPools.length === 0) {
        setErrorMsg('Could not load questions. Try again.');
        setBuilding(false);
        return;
      }

      const picked: Question[] = [];
      const seenIds = new Set<string>();
      const cursors = preparedPools.map(() => 0);

      while (picked.length < parsedCount) {
        let addedInPass = false;
        for (let i = 0; i < preparedPools.length && picked.length < parsedCount; i++) {
          const pool = preparedPools[i];
          while (cursors[i] < pool.length && seenIds.has(pool[cursors[i]].id)) {
            cursors[i]++;
          }
          if (cursors[i] < pool.length) {
            const q = pool[cursors[i]];
            cursors[i]++;
            seenIds.add(q.id);
            picked.push(q);
            addedInPass = true;
          }
        }
        if (!addedInPass) break;
      }

      if (picked.length === 0) {
        setErrorMsg('No questions available.');
        setBuilding(false);
        return;
      }

      const finalQuestions = shuffleOn ? shuffleArray(picked) : picked;
      const defaultTitle =
        selectedChapters.length === 1
          ? `${selectedChapters[0].name} · ${finalQuestions.length} Qs`
          : `${selectedChapters[0].name} + ${selectedChapters.length - 1} more (${finalQuestions.length} Qs)`;
      const finalTitle = customTitle.trim() || defaultTitle;

      if (launchMode === 'exam') {
        onStartTimedTest(finalTitle, finalQuestions, parsedDuration);
      } else {
        onStartPracticeSet(finalTitle, finalQuestions);
      }
    } catch {
      setErrorMsg('Failed to build test. Try again.');
    } finally {
      setBuilding(false);
    }
  };

  return (
    <div className="space-y-4 pb-28">
      {/* Clean Header (No Subtitle Clutter) */}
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
          <h1 className="font-display font-bold text-lg sm:text-xl text-[#0F172A] dark:text-white truncate">
            Custom Test Builder
          </h1>
        </div>

        <span
          className={`px-3 py-1 rounded-full text-[11px] font-bold shrink-0 text-white shadow-sm ${
            isNeet
              ? 'bg-gradient-to-r from-emerald-500 to-teal-600'
              : 'bg-gradient-to-r from-indigo-500 to-violet-600'
          }`}
        >
          {isNeet ? 'NEET UG' : 'JEE Main'}
        </span>
      </div>

      {/* Ultra-Premium Gradient Config Card */}
      <div className="rounded-3xl bg-gradient-to-br from-indigo-50/80 via-white to-fuchsia-50/60 dark:from-[#14182D] dark:via-[#121620] dark:to-[#1E1328] border border-indigo-200/70 dark:border-indigo-500/25 p-4 space-y-4 shadow-md">
        {/* Mode Switcher */}
        <div className="grid grid-cols-2 gap-2 p-1 rounded-2xl bg-white/80 dark:bg-[#0B0D10]/80 border border-indigo-100 dark:border-white/[0.08]">
          <button
            type="button"
            onClick={() => setLaunchMode('exam')}
            className={`py-2 px-3 rounded-xl text-xs font-bold inline-flex items-center justify-center gap-1.5 transition-all ${
              launchMode === 'exam'
                ? 'bg-gradient-to-r from-indigo-600 to-violet-600 text-white shadow-md'
                : 'text-[#64748B] hover:text-[#0F172A] dark:hover:text-white'
            }`}
          >
            <FileSpreadsheet className="w-3.5 h-3.5" />
            <span>Timed Test</span>
          </button>
          <button
            type="button"
            onClick={() => setLaunchMode('practice')}
            className={`py-2 px-3 rounded-xl text-xs font-bold inline-flex items-center justify-center gap-1.5 transition-all ${
              launchMode === 'practice'
                ? 'bg-gradient-to-r from-emerald-500 to-teal-600 text-white shadow-md'
                : 'text-[#64748B] hover:text-[#0F172A] dark:hover:text-white'
            }`}
          >
            <Sparkles className="w-3.5 h-3.5" />
            <span>Practice</span>
          </button>
        </div>

        {/* Questions Selector */}
        <div className="space-y-2">
          <div className="flex items-center justify-between">
            <label className="text-xs font-bold text-[#0F172A] dark:text-white flex items-center gap-1.5">
              <span className="w-5 h-5 rounded-lg bg-indigo-500/15 text-indigo-600 dark:text-indigo-400 flex items-center justify-center">
                <Layers className="w-3 h-3" />
              </span>
              <span>Questions</span>
            </label>
            <span className="text-[11px] font-mono font-semibold text-indigo-600 dark:text-indigo-300">
              {selectedChapters.length > 0 ? `Pool: ${totalAvailablePool}` : 'Max 180'}
            </span>
          </div>

          <div className="flex items-center gap-1.5 flex-wrap">
            {QUESTION_PRESETS.map((cnt) => {
              const active = parsedCount === cnt;
              return (
                <button
                  key={cnt}
                  type="button"
                  onClick={() => handleSelectCountPreset(cnt)}
                  className={`px-3 py-1.5 rounded-xl font-mono text-xs font-bold border transition-all ${
                    active
                      ? 'bg-gradient-to-r from-indigo-600 to-blue-600 text-white border-transparent shadow-sm'
                      : 'bg-white/90 dark:bg-[#0B0D10]/90 border-indigo-100 dark:border-[#222834] text-[#64748B] hover:border-indigo-400'
                  }`}
                >
                  {cnt}
                </button>
              );
            })}
            <div className="flex items-center gap-1 ml-auto">
              <input
                type="number"
                min={1}
                max={180}
                value={questionCountInput}
                onChange={(e) => setQuestionCountInput(e.target.value)}
                aria-label="Custom question count"
                className="w-14 px-2 py-1.5 rounded-xl bg-white dark:bg-[#0B0D10] border border-indigo-200 dark:border-indigo-500/30 font-mono text-xs font-bold text-center text-indigo-700 dark:text-indigo-300 focus:outline-none focus:border-indigo-500"
              />
              <span className="text-[11px] font-bold text-[#64748B]">Qs</span>
            </div>
          </div>
        </div>

        {/* Duration Selector */}
        {launchMode === 'exam' && (
          <div className="space-y-2">
            <div className="flex items-center justify-between">
              <label className="text-xs font-bold text-[#0F172A] dark:text-white flex items-center gap-1.5">
                <span className="w-5 h-5 rounded-lg bg-amber-500/15 text-amber-600 dark:text-amber-400 flex items-center justify-center">
                  <Clock className="w-3 h-3" />
                </span>
                <span>Duration</span>
              </label>
              <span className="text-[11px] font-mono font-semibold text-amber-600 dark:text-amber-300">
                {(parsedDuration / Math.max(1, parsedCount)).toFixed(1)} min/Q
              </span>
            </div>

            <div className="flex items-center gap-1.5 flex-wrap">
              {DURATION_PRESETS.map((mins) => {
                const active = parsedDuration === mins;
                return (
                  <button
                    key={mins}
                    type="button"
                    onClick={() => setDurationInput(String(mins))}
                    className={`px-2.5 py-1.5 rounded-xl font-mono text-xs font-bold border transition-all ${
                      active
                        ? 'bg-gradient-to-r from-amber-500 to-orange-500 text-white border-transparent shadow-sm'
                        : 'bg-white/90 dark:bg-[#0B0D10]/90 border-amber-100 dark:border-[#222834] text-[#64748B] hover:border-amber-400'
                    }`}
                  >
                    {mins}m
                  </button>
                );
              })}
              <div className="flex items-center gap-1 ml-auto">
                <input
                  type="number"
                  min={5}
                  max={240}
                  value={durationInput}
                  onChange={(e) => setDurationInput(e.target.value)}
                  aria-label="Custom duration in minutes"
                  className="w-14 px-2 py-1.5 rounded-xl bg-white dark:bg-[#0B0D10] border border-amber-200 dark:border-amber-500/30 font-mono text-xs font-bold text-center text-amber-700 dark:text-amber-300 focus:outline-none focus:border-amber-500"
                />
                <span className="text-[11px] font-bold text-[#64748B]">min</span>
              </div>
            </div>
          </div>
        )}

        {/* Smart Toggles & Compact Title */}
        <div className="pt-2 border-t border-indigo-100 dark:border-white/[0.08] space-y-2.5">
          <div className="flex items-center gap-1.5 flex-wrap">
            <button
              type="button"
              onClick={() => setShuffleOn((v) => !v)}
              className={`px-2.5 py-1.5 rounded-xl text-[11px] font-bold border inline-flex items-center gap-1 transition-all ${
                shuffleOn
                  ? 'bg-sky-500/15 border-sky-500/40 text-sky-700 dark:text-sky-300'
                  : 'bg-white/80 dark:bg-[#0B0D10] border-[#E5E7EB] dark:border-[#222834] text-[#64748B]'
              }`}
            >
              <Shuffle className="w-3 h-3" />
              <span>Shuffle</span>
            </button>

            <button
              type="button"
              onClick={() => setUnsolvedFirst((v) => !v)}
              className={`px-2.5 py-1.5 rounded-xl text-[11px] font-bold border inline-flex items-center gap-1 transition-all ${
                unsolvedFirst
                  ? 'bg-emerald-500/15 border-emerald-500/40 text-emerald-700 dark:text-emerald-300'
                  : 'bg-white/80 dark:bg-[#0B0D10] border-[#E5E7EB] dark:border-[#222834] text-[#64748B]'
              }`}
            >
              <Flame className="w-3 h-3" />
              <span>Unsolved</span>
            </button>

            {!isNeet && (
              <button
                type="button"
                onClick={() => setMcqOnly((v) => !v)}
                className={`px-2.5 py-1.5 rounded-xl text-[11px] font-bold border inline-flex items-center gap-1 transition-all ${
                  mcqOnly
                    ? 'bg-violet-500/15 border-violet-500/40 text-violet-700 dark:text-violet-300'
                    : 'bg-white/80 dark:bg-[#0B0D10] border-[#E5E7EB] dark:border-[#222834] text-[#64748B]'
                }`}
              >
                <Sliders className="w-3 h-3" />
                <span>MCQs Only</span>
              </button>
            )}
          </div>

          <input
            type="text"
            value={customTitle}
            onChange={(e) => setCustomTitle(e.target.value)}
            placeholder="Test name (optional)"
            className="w-full px-3 py-2 rounded-xl bg-white/90 dark:bg-[#0B0D10] border border-indigo-100 dark:border-[#222834] text-xs focus:outline-none focus:border-indigo-500"
          />
        </div>
      </div>

      {/* Chapter Selection */}
      <div className="space-y-3">
        <div className="flex items-center justify-between px-1">
          <h2 className="font-display font-bold text-sm text-[#0F172A] dark:text-white">
            Chapters ({selectedChapters.length})
          </h2>
          <div className="flex items-center gap-2.5">
            <button
              type="button"
              onClick={selectVisibleChapters}
              className="text-[11px] font-bold text-indigo-600 dark:text-indigo-400 hover:underline"
            >
              Select All
            </button>
            {selectedIds.length > 0 && (
              <button
                type="button"
                onClick={clearSelection}
                className="text-[11px] font-bold text-rose-500 hover:underline"
              >
                Clear
              </button>
            )}
          </div>
        </div>

        {/* Colorful Subject Tabs */}
        <div className="flex items-center gap-1.5 overflow-x-auto no-scrollbar">
          <button
            type="button"
            onClick={() => setSelectedSubject('ALL')}
            className={`px-3 py-1.5 rounded-xl text-xs font-bold whitespace-nowrap border transition-all ${
              selectedSubject === 'ALL'
                ? 'bg-gradient-to-r from-slate-900 to-slate-700 dark:from-white dark:to-slate-200 text-white dark:text-slate-900 border-transparent shadow-sm'
                : 'bg-white dark:bg-[#14181F] border-[#E5E7EB] dark:border-[#222834] text-[#64748B]'
            }`}
          >
            All ({trackChapters.length})
          </button>
          {subjects.map((sub) => {
            const selCnt = selectedBySubject[sub] || 0;
            const style = SUBJECT_COLOR[sub];
            return (
              <button
                key={sub}
                type="button"
                onClick={() => setSelectedSubject(sub)}
                className={`px-3 py-1.5 rounded-xl text-xs font-bold whitespace-nowrap border inline-flex items-center gap-1.5 transition-all ${
                  selectedSubject === sub
                    ? style.tabActive
                    : 'bg-white dark:bg-[#14181F] border-[#E5E7EB] dark:border-[#222834] text-[#64748B]'
                }`}
              >
                {selectedSubject !== sub && (
                  <span className={`w-1.5 h-1.5 rounded-full ${style.dot}`} />
                )}
                <span>
                  {sub}
                  {selCnt > 0 ? ` (${selCnt})` : ''}
                </span>
              </button>
            );
          })}
        </div>

        {/* Compact Search & Class Filter */}
        <div className="flex items-center gap-2">
          <div className="relative flex-1">
            <Search className="w-4 h-4 text-[#64748B] absolute left-3 top-1/2 -translate-y-1/2" />
            <input
              type="text"
              value={searchQuery}
              onChange={(e) => setSearchQuery(e.target.value)}
              placeholder="Search chapters..."
              className="w-full pl-9 pr-8 py-2 rounded-xl bg-white dark:bg-[#14181F] border border-[#E5E7EB] dark:border-[#222834] text-xs focus:outline-none focus:border-indigo-500"
            />
            {searchQuery && (
              <button
                type="button"
                onClick={() => setSearchQuery('')}
                className="absolute right-2.5 top-1/2 -translate-y-1/2 text-[#64748B]"
                aria-label="Clear search"
              >
                <X className="w-3.5 h-3.5" />
              </button>
            )}
          </div>

          <div className="flex items-center gap-1 bg-white dark:bg-[#14181F] border border-[#E5E7EB] dark:border-[#222834] rounded-xl p-0.5 shrink-0">
            {(['ALL', '11', '12'] as const).map((cls) => (
              <button
                key={cls}
                type="button"
                onClick={() => setClassFilter(cls)}
                className={`px-2.5 py-1.5 rounded-lg text-[11px] font-bold transition-colors ${
                  classFilter === cls
                    ? 'bg-gradient-to-r from-indigo-600 to-violet-600 text-white'
                    : 'text-[#64748B]'
                }`}
              >
                {cls === 'ALL' ? 'All' : `XI${cls === '12' ? 'I' : ''}`}
              </button>
            ))}
          </div>
        </div>

        {/* Colorful Chapter Checklist */}
        <div className="space-y-2">
          {filteredChapters.map((chap) => {
            const isSelected = selectedIds.includes(chap.id);
            const subStyle = SUBJECT_COLOR[chap.subject];
            return (
              <button
                key={chap.id}
                type="button"
                onClick={() => toggleChapter(chap.id)}
                className={`w-full p-3.5 rounded-2xl border flex items-center justify-between gap-3 text-left transition-all active:scale-[0.99] ${
                  isSelected
                    ? subStyle.selectedCard
                    : 'bg-white dark:bg-[#14181F] border-[#E5E7EB] dark:border-[#222834] hover:border-slate-300 dark:hover:border-slate-700'
                }`}
              >
                <div className="flex items-center gap-3 min-w-0">
                  <div
                    className={`w-5 h-5 rounded-md border flex items-center justify-center shrink-0 transition-colors ${
                      isSelected
                        ? subStyle.check
                        : 'border-slate-300 dark:border-slate-600 bg-[#FAFAFB] dark:bg-[#0B0D10]'
                    }`}
                  >
                    {isSelected && <Check className="w-3.5 h-3.5 stroke-[3]" />}
                  </div>

                  <div className="min-w-0">
                    <div className="font-display font-bold text-sm text-[#0F172A] dark:text-white truncate">
                      {chap.name}
                    </div>
                    <div className="flex items-center gap-1.5 mt-1 text-[11px] text-[#64748B]">
                      <span
                        className={`px-1.5 py-0.2 rounded border text-[10px] font-bold ${subStyle.badge}`}
                      >
                        {chap.subject}
                      </span>
                      <span>Cl {chap.classLevel}</span>
                      <span>·</span>
                      <span className="font-mono">{chap.pyqCount} Qs</span>
                    </div>
                  </div>
                </div>

                {chap.highYield && (
                  <span className="px-2 py-0.5 rounded-md bg-amber-500/15 text-amber-700 dark:text-amber-300 text-[10px] font-bold shrink-0">
                    {chap.highYield}
                  </span>
                )}
              </button>
            );
          })}
        </div>
      </div>

      {/* Bottom Sticky Launch Bar */}
      <div className="fixed bottom-0 inset-x-0 z-30 flex justify-center pointer-events-none">
        <div className="w-full max-w-[420px] px-3.5 pb-3 pt-4 bg-gradient-to-t from-[#FAFAFB] via-[#FAFAFB]/95 to-transparent dark:from-[#0B0D10] dark:via-[#0B0D10]/95 pointer-events-auto">
          {errorMsg && (
            <div className="mb-2 px-3 py-1.5 rounded-xl bg-rose-500/10 border border-rose-500/30 text-rose-600 dark:text-rose-400 text-xs font-semibold text-center">
              {errorMsg}
            </div>
          )}

          <button
            type="button"
            disabled={selectedChapters.length === 0 || building}
            onClick={handleGenerateAndLaunch}
            className={`w-full py-3.5 px-4 rounded-2xl text-white text-sm font-bold flex items-center justify-between shadow-lg active:scale-[0.99] transition-all ${
              selectedChapters.length === 0 || building
                ? 'bg-slate-400 dark:bg-slate-700 opacity-85 cursor-not-allowed'
                : launchMode === 'exam'
                  ? 'bg-gradient-to-r from-indigo-600 via-violet-600 to-fuchsia-600 hover:brightness-110'
                  : 'bg-gradient-to-r from-emerald-500 via-teal-500 to-cyan-600 hover:brightness-110'
            }`}
          >
            <div className="text-left">
              <div className="leading-tight">
                {building
                  ? 'Building Test...'
                  : launchMode === 'exam'
                    ? 'Start Custom Test'
                    : 'Start Practice'}
              </div>
              <div className="text-[11px] font-medium text-white/85">
                {selectedChapters.length === 0
                  ? 'Pick chapters to start'
                  : `${selectedChapters.length} ${
                      selectedChapters.length === 1 ? 'chapter' : 'chapters'
                    } · ${Math.min(parsedCount, totalAvailablePool || parsedCount)} Qs${
                      launchMode === 'exam' ? ` · ${parsedDuration}m` : ''
                    }`}
              </div>
            </div>

            <div className="w-9 h-9 rounded-xl bg-white/20 flex items-center justify-center shrink-0">
              <Play className="w-4 h-4 fill-current" />
            </div>
          </button>
        </div>
      </div>
    </div>
  );
};
