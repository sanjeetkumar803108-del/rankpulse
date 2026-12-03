import React, { useEffect, useMemo, useState } from 'react';
import {
  AlertTriangle,
  ArrowLeft,
  BookOpen,
  CheckCircle2,
  ChevronDown,
  ChevronUp,
  Clock,
  FolderOpen,
  Layers,
  List,
  Play,
  RotateCcw,
  Search,
  Sparkles,
  Tag,
  Trash2,
  X,
} from 'lucide-react';
import { MathText } from './MathText';
import { MistakeEntry, MistakeReason, Question } from '../types';

interface MistakeBankViewProps {
  mistakes: Record<string, MistakeEntry>;
  questions: Question[];
  onTagMistakeReason: (question: Question, reason: MistakeReason) => void;
  onRemoveMistake: (questionId: string) => void;
  onClearAllMistakes: () => void;
  onPracticeMistakes: (qs: Question[], initialIndex?: number) => void;
  onGoToPractice: () => void;
  onBack: () => void;
}

const REASONS: MistakeReason[] = [
  'Silly Mistake',
  'Forgot Formula',
  'Weak Concept',
  'Time Pressure',
];

const REASON_STYLES: Record<
  MistakeReason,
  { badge: string; active: string; dot: string }
> = {
  'Silly Mistake': {
    badge: 'bg-amber-500/10 text-amber-700 dark:text-amber-300 border-amber-500/25',
    active: 'bg-amber-500 text-white border-transparent shadow-sm',
    dot: 'bg-amber-500',
  },
  'Forgot Formula': {
    badge: 'bg-violet-500/10 text-violet-700 dark:text-violet-300 border-violet-500/25',
    active: 'bg-violet-600 text-white border-transparent shadow-sm',
    dot: 'bg-violet-500',
  },
  'Weak Concept': {
    badge: 'bg-rose-500/10 text-rose-700 dark:text-rose-300 border-rose-500/25',
    active: 'bg-rose-600 text-white border-transparent shadow-sm',
    dot: 'bg-rose-500',
  },
  'Time Pressure': {
    badge: 'bg-sky-500/10 text-sky-700 dark:text-sky-300 border-sky-500/25',
    active: 'bg-sky-600 text-white border-transparent shadow-sm',
    dot: 'bg-sky-500',
  },
};

interface ResolvedMistake {
  entry: MistakeEntry;
  question: Question | null;
}

export const MistakeBankView: React.FC<MistakeBankViewProps> = ({
  mistakes,
  questions,
  onTagMistakeReason,
  onRemoveMistake,
  onClearAllMistakes,
  onPracticeMistakes,
  onGoToPractice,
  onBack,
}) => {
  const [selectedSubject, setSelectedSubject] = useState<string>('ALL');
  const [selectedReason, setSelectedReason] = useState<MistakeReason | 'ALL' | 'UNTAGGED'>('ALL');
  const [searchQuery, setSearchQuery] = useState('');
  const [viewMode, setViewMode] = useState<'grouped' | 'list'>('grouped');
  const [expandedSolutions, setExpandedSolutions] = useState<Record<string, boolean>>({});
  const [clearConfirmOpen, setClearConfirmOpen] = useState(false);
  const [dynamicQs, setDynamicQs] = useState<Record<string, Question>>({});

  const mistakeEntries = useMemo(
    () =>
      Object.values(mistakes).sort(
        (a, b) => (b.lastAttemptedAt || 0) - (a.lastAttemptedAt || 0)
      ),
    [mistakes]
  );

  // Auto-resolve any older MistakeEntry that lacks an inline question snapshot
  useEffect(() => {
    const missing = mistakeEntries.filter(
      (m) => !m.question && !questions.some((q) => q.id === m.questionId) && !dynamicQs[m.questionId]
    );
    if (missing.length === 0) return;

    const byChapter = new Map<string, string[]>();
    missing.forEach((m) => {
      const chap = m.chapterId || '';
      if (!chap) return;
      const list = byChapter.get(chap) ?? [];
      list.push(m.questionId);
      byChapter.set(chap, list);
    });

    byChapter.forEach(async (ids, chap) => {
      const url = chap.startsWith('exemplar-')
        ? `/exemplar_questions/${chap.replace(/^exemplar-(\d+)-([a-z]+)-(\d+)$/, 'class$1-$2-ch$3')}.json`
        : `/chapter_questions/${chap}.json`;
      try {
        const res = await fetch(url);
        if (!res.ok) return;
        const list: Question[] = await res.json();
        const found: Record<string, Question> = {};
        list.forEach((q) => {
          if (ids.includes(q.id)) found[q.id] = q;
        });
        if (Object.keys(found).length > 0) {
          setDynamicQs((prev) => ({ ...prev, ...found }));
        }
      } catch {
        // Ignore network errors for missing chapter JSON
      }
    });
  }, [mistakeEntries, questions, dynamicQs]);

  const resolvedList: ResolvedMistake[] = useMemo(() => {
    const inMemoryMap = new Map<string, Question>();
    questions.forEach((q) => inMemoryMap.set(q.id, q));

    return mistakeEntries.map((entry) => ({
      entry,
      question:
        entry.question ?? inMemoryMap.get(entry.questionId) ?? dynamicQs[entry.questionId] ?? null,
    }));
  }, [mistakeEntries, questions, dynamicQs]);

  const reasonCounts = useMemo(() => {
    const counts: Record<string, number> = {
      ALL: resolvedList.length,
      UNTAGGED: 0,
    };
    REASONS.forEach((r) => {
      counts[r] = 0;
    });
    resolvedList.forEach(({ entry }) => {
      if (entry.reason && counts[entry.reason] !== undefined) {
        counts[entry.reason] += 1;
      } else {
        counts.UNTAGGED += 1;
      }
    });
    return counts;
  }, [resolvedList]);

  const subjectList = useMemo(() => {
    const set = new Set<string>();
    resolvedList.forEach(({ entry }) => {
      if (entry.subject) set.add(entry.subject);
    });
    return Array.from(set);
  }, [resolvedList]);

  const subjectCounts = useMemo(() => {
    const counts: Record<string, number> = { ALL: resolvedList.length };
    resolvedList.forEach(({ entry }) => {
      counts[entry.subject] = (counts[entry.subject] || 0) + 1;
    });
    return counts;
  }, [resolvedList]);

  const topTrapReason = useMemo(() => {
    let best: MistakeReason | null = null;
    let bestCount = 0;
    REASONS.forEach((r) => {
      if ((reasonCounts[r] || 0) > bestCount) {
        best = r;
        bestCount = reasonCounts[r] || 0;
      }
    });
    return best;
  }, [reasonCounts]);

  const filteredList = useMemo(() => {
    const qLower = searchQuery.trim().toLowerCase();
    return resolvedList.filter(({ entry, question }) => {
      if (selectedSubject !== 'ALL' && entry.subject !== selectedSubject) return false;
      if (selectedReason === 'UNTAGGED' && entry.reason) return false;
      if (
        selectedReason !== 'ALL' &&
        selectedReason !== 'UNTAGGED' &&
        entry.reason !== selectedReason
      ) {
        return false;
      }
      if (qLower) {
        const hay = [
          entry.chapterName,
          entry.subject,
          entry.reason ?? '',
          question?.prompt ?? '',
          question?.yearTag ?? '',
        ]
          .join(' ')
          .toLowerCase();
        if (!hay.includes(qLower)) return false;
      }
      return true;
    });
  }, [resolvedList, selectedSubject, selectedReason, searchQuery]);

  const practiceableQuestions = useMemo(
    () => filteredList.map((r) => r.question).filter((q): q is Question => q !== null),
    [filteredList]
  );

  const groupedByChapter = useMemo(() => {
    const groups = new Map<
      string,
      { chapterId: string; chapterName: string; subject: string; items: ResolvedMistake[] }
    >();
    filteredList.forEach((item) => {
      const key = `${item.entry.subject}::${item.entry.chapterName || 'General'}`;
      const existing = groups.get(key);
      if (existing) {
        existing.items.push(item);
      } else {
        groups.set(key, {
          chapterId: item.entry.chapterId,
          chapterName: item.entry.chapterName || 'General Practice',
          subject: item.entry.subject,
          items: [item],
        });
      }
    });
    return Array.from(groups.values()).sort((a, b) => b.items.length - a.items.length);
  }, [filteredList]);

  const toggleSolution = (id: string) => {
    setExpandedSolutions((prev) => ({ ...prev, [id]: !prev[id] }));
  };

  const renderCard = ({ entry, question }: ResolvedMistake) => {
    const qId = entry.questionId;
    const isExpanded = Boolean(expandedSolutions[qId]);
    const reasonStyle = entry.reason ? REASON_STYLES[entry.reason] : null;
    const correctAnswerText =
      question?.options && typeof question.correctIndex === 'number'
        ? question.options[question.correctIndex]
        : question?.options && question.correctIndices && question.correctIndices.length > 0
          ? question.correctIndices.map((i) => question.options?.[i]).filter(Boolean).join(', ')
          : question?.numericalAnswer ?? '';

    return (
      <div
        key={qId}
        className="rounded-2xl bg-white dark:bg-[#14181F] border border-[#E5E7EB] dark:border-[#222834] p-4 space-y-3 shadow-sm"
      >
        {/* Top Metadata + Actions */}
        <div className="flex items-start justify-between gap-2">
          <div className="flex items-center gap-1.5 flex-wrap">
            <span className="px-2 py-0.5 rounded-md bg-slate-100 dark:bg-[#1E293B] text-slate-700 dark:text-slate-200 text-[11px] font-bold">
              {entry.subject}
            </span>
            <span className="px-2 py-0.5 rounded-md bg-slate-50 dark:bg-[#0B0D10] border border-[#E5E7EB] dark:border-[#222834] text-[#64748B] text-[11px] font-medium truncate max-w-[175px]">
              {entry.chapterName}
            </span>
            {question?.yearTag && (
              <span className="px-2 py-0.5 rounded-md bg-emerald-500/10 text-emerald-700 dark:text-emerald-300 text-[10px] font-bold">
                {question.yearTag}
              </span>
            )}
            {reasonStyle && entry.reason && (
              <span
                className={`px-2 py-0.5 rounded-md border text-[10px] font-bold ${reasonStyle.badge}`}
              >
                {entry.reason}
              </span>
            )}
          </div>

          <div className="flex items-center gap-1.5 shrink-0">
            {question && (
              <button
                type="button"
                onClick={() => {
                  const idx = practiceableQuestions.findIndex((p) => p.id === question.id);
                  if (idx >= 0) {
                    onPracticeMistakes(practiceableQuestions, idx);
                  } else {
                    onPracticeMistakes([question], 0);
                  }
                }}
                className="px-2.5 py-1.5 rounded-lg bg-accent/10 hover:bg-accent/20 text-accent text-[11px] font-bold inline-flex items-center gap-1 transition-colors"
                title="Re-attempt this question"
              >
                <RotateCcw className="w-3 h-3" />
                <span>Retry</span>
              </button>
            )}
            <button
              type="button"
              onClick={() => onRemoveMistake(qId)}
              className="px-2.5 py-1.5 rounded-lg bg-emerald-500/10 hover:bg-emerald-500/20 text-emerald-600 dark:text-emerald-400 text-[11px] font-bold inline-flex items-center gap-1 transition-colors"
              title="Mark as fixed & remove from Mistake Bank"
            >
              <CheckCircle2 className="w-3 h-3" />
              <span>Fixed</span>
            </button>
          </div>
        </div>

        {/* Question Prompt & Optional Image */}
        {question ? (
          <div className="space-y-2.5">
            <div className="text-[14px] leading-relaxed text-[#0F172A] dark:text-slate-100 font-medium">
              <MathText text={question.prompt} />
            </div>
            {question.promptImage && (
              <div className="rounded-xl bg-white p-2 border border-slate-200 dark:border-slate-700 overflow-hidden">
                <img
                  src={encodeURI(question.promptImage)}
                  alt="Question diagram"
                  className="max-h-52 w-auto mx-auto object-contain"
                />
              </div>
            )}
          </div>
        ) : (
          <p className="text-xs text-[#64748B] italic">
            Loading question details ({entry.chapterName})...
          </p>
        )}

        {/* Reason Tagging Strip */}
        {question && (
          <div className="flex items-center gap-1.5 flex-wrap pt-1">
            <span className="text-[10px] font-semibold text-[#64748B] inline-flex items-center gap-1 mr-0.5">
              <Tag className="w-3 h-3" />
              Tag:
            </span>
            {REASONS.map((r) => {
              const active = entry.reason === r;
              return (
                <button
                  key={r}
                  type="button"
                  onClick={() => onTagMistakeReason(question, r)}
                  className={`px-2 py-1 rounded-lg text-[10px] font-semibold border transition-all ${
                    active
                      ? REASON_STYLES[r].active
                      : 'bg-[#FAFAFB] dark:bg-[#0B0D10] border-[#E5E7EB] dark:border-[#222834] text-[#64748B] hover:text-[#0F172A] dark:hover:text-white'
                  }`}
                >
                  {r}
                </button>
              );
            })}
          </div>
        )}

        {/* Expandable Answer & Solution */}
        {question && (
          <div className="pt-1 border-t border-[#E5E7EB]/70 dark:border-[#222834]">
            <button
              type="button"
              onClick={() => toggleSolution(qId)}
              className="w-full py-1.5 flex items-center justify-between text-xs font-bold text-accent hover:opacity-80 transition-opacity"
            >
              <span className="inline-flex items-center gap-1.5">
                <Sparkles className="w-3.5 h-3.5" />
                {isExpanded ? 'Hide Answer & Solution' : 'View Answer & Solution'}
              </span>
              {isExpanded ? <ChevronUp className="w-4 h-4" /> : <ChevronDown className="w-4 h-4" />}
            </button>

            {isExpanded && (
              <div className="mt-2 p-3 rounded-xl bg-emerald-500/5 border border-emerald-500/20 space-y-2">
                {correctAnswerText && (
                  <div className="text-xs font-bold text-emerald-700 dark:text-emerald-300">
                    Correct Answer:{' '}
                    <span className="font-semibold">
                      <MathText text={correctAnswerText} />
                    </span>
                  </div>
                )}
                {question.solutionSteps && question.solutionSteps.length > 0 && (
                  <div className="space-y-1.5 text-xs text-slate-700 dark:text-slate-300 leading-relaxed">
                    {question.solutionSteps.map((step, i) => (
                      <div key={i} className="flex items-start gap-1.5">
                        <span className="font-mono text-[10px] font-bold text-emerald-600 dark:text-emerald-400 mt-0.5">
                          {i + 1}.
                        </span>
                        <div className="flex-1">
                          <MathText text={step} />
                        </div>
                      </div>
                    ))}
                  </div>
                )}
              </div>
            )}
          </div>
        )}
      </div>
    );
  };

  return (
    <div className="space-y-4 pb-8">
      {/* Top Bar */}
      <div className="flex items-center justify-between gap-2 px-1">
        <div className="flex items-center gap-3 min-w-0">
          <button
            type="button"
            onClick={onBack}
            className="w-9 h-9 rounded-xl bg-white dark:bg-[#14181F] border border-[#E5E7EB] dark:border-[#222834] flex items-center justify-center shrink-0 hover:bg-slate-50 dark:hover:bg-[#1A2029] active:scale-95 transition-all"
            aria-label="Back"
          >
            <ArrowLeft className="w-4 h-4" />
          </button>
          <div className="min-w-0">
            <h1 className="font-display font-bold text-lg sm:text-xl text-[#0F172A] dark:text-white truncate">
              Mistake Bank
            </h1>
            <p className="text-xs text-[#64748B] truncate">
              Review, tag &amp; re-attempt your wrong questions
            </p>
          </div>
        </div>

        {mistakeEntries.length > 0 && (
          <div className="flex items-center gap-1.5 shrink-0">
            <button
              type="button"
              onClick={() => setClearConfirmOpen(true)}
              className="w-9 h-9 rounded-xl bg-white dark:bg-[#14181F] border border-[#E5E7EB] dark:border-[#222834] text-rose-500 hover:bg-rose-50 dark:hover:bg-rose-500/10 flex items-center justify-center active:scale-95 transition-all"
              title="Clear all mistakes"
              aria-label="Clear all mistakes"
            >
              <Trash2 className="w-4 h-4" />
            </button>
            {practiceableQuestions.length > 0 && (
              <button
                type="button"
                onClick={() => onPracticeMistakes(practiceableQuestions, 0)}
                className="px-3.5 py-2 rounded-xl bg-accent hover:bg-accent-hover text-white text-xs font-bold inline-flex items-center gap-1.5 shadow-sm active:scale-95 transition-all"
              >
                <Play className="w-3.5 h-3.5 fill-current" />
                <span>Retry ({practiceableQuestions.length})</span>
              </button>
            )}
          </div>
        )}
      </div>

      {/* Empty State */}
      {mistakeEntries.length === 0 ? (
        <div className="rounded-3xl bg-white dark:bg-[#14181F] border border-[#E5E7EB] dark:border-[#222834] p-7 text-center space-y-4 shadow-sm">
          <div className="w-14 h-14 rounded-2xl bg-emerald-500/10 border border-emerald-500/20 text-emerald-500 flex items-center justify-center mx-auto">
            <CheckCircle2 className="w-7 h-7" />
          </div>
          <div className="space-y-1.5 max-w-xs mx-auto">
            <h2 className="font-display font-bold text-base text-[#0F172A] dark:text-white">
              Zero Saved Mistakes Yet!
            </h2>
            <p className="text-xs text-[#64748B] leading-relaxed">
              Whenever you get a question wrong in PYQs, Exemplar, or Mock Tests, it is
              automatically saved here so you can fix your weak spots and stop negative marks.
            </p>
          </div>
          <button
            type="button"
            onClick={onGoToPractice}
            className="px-5 py-2.5 rounded-xl bg-accent hover:bg-accent-hover text-white text-xs font-bold inline-flex items-center gap-2 shadow-sm active:scale-95 transition-all"
          >
            <BookOpen className="w-4 h-4" />
            <span>Start Practicing PYQs</span>
          </button>
        </div>
      ) : (
        <>
          {/* Premium Analytics Summary Card */}
          <div className="rounded-2xl bg-gradient-to-br from-rose-50/90 via-white to-amber-50/70 dark:from-[#1A1218] dark:via-[#14181F] dark:to-[#181510] border border-rose-200/70 dark:border-rose-500/20 p-4 space-y-3 shadow-sm">
            <div className="grid grid-cols-3 gap-2.5 text-center">
              <div className="p-2.5 rounded-xl bg-white/85 dark:bg-[#0B0D10]/80 border border-slate-200/70 dark:border-white/[0.06]">
                <div className="text-[10px] font-semibold text-[#64748B]">Saved Mistakes</div>
                <div className="font-mono font-bold text-lg text-rose-600 dark:text-rose-400 tabular-nums">
                  {mistakeEntries.length}
                </div>
              </div>
              <div className="p-2.5 rounded-xl bg-white/85 dark:bg-[#0B0D10]/80 border border-slate-200/70 dark:border-white/[0.06]">
                <div className="text-[10px] font-semibold text-[#64748B]">Chapters</div>
                <div className="font-mono font-bold text-lg text-[#0F172A] dark:text-white tabular-nums">
                  {new Set(mistakeEntries.map((m) => m.chapterName)).size}
                </div>
              </div>
              <div className="p-2.5 rounded-xl bg-white/85 dark:bg-[#0B0D10]/80 border border-slate-200/70 dark:border-white/[0.06]">
                <div className="text-[10px] font-semibold text-[#64748B]">Top Trap</div>
                <div className="font-display font-bold text-xs text-amber-600 dark:text-amber-400 mt-1 truncate">
                  {topTrapReason ?? 'Untagged'}
                </div>
              </div>
            </div>
          </div>

          {/* Reason-wise Filter Chips */}
          <div className="flex items-center gap-1.5 overflow-x-auto pb-1 no-scrollbar">
            <button
              type="button"
              onClick={() => setSelectedReason('ALL')}
              className={`px-3 py-1.5 rounded-xl text-xs font-bold whitespace-nowrap border transition-all ${
                selectedReason === 'ALL'
                  ? 'bg-[#0F172A] dark:bg-white text-white dark:text-[#0F172A] border-transparent'
                  : 'bg-white dark:bg-[#14181F] border-[#E5E7EB] dark:border-[#222834] text-[#64748B]'
              }`}
            >
              All ({reasonCounts.ALL})
            </button>

            {REASONS.map((reason) => {
              const active = selectedReason === reason;
              return (
                <button
                  key={reason}
                  type="button"
                  onClick={() => setSelectedReason(reason)}
                  className={`px-3 py-1.5 rounded-xl text-xs font-bold whitespace-nowrap border inline-flex items-center gap-1.5 transition-all ${
                    active
                      ? REASON_STYLES[reason].active
                      : 'bg-white dark:bg-[#14181F] border-[#E5E7EB] dark:border-[#222834] text-[#64748B]'
                  }`}
                >
                  <span
                    className={`w-1.5 h-1.5 rounded-full ${
                      active ? 'bg-white' : REASON_STYLES[reason].dot
                    }`}
                  />
                  <span>
                    {reason} ({reasonCounts[reason] || 0})
                  </span>
                </button>
              );
            })}

            {reasonCounts.UNTAGGED > 0 && (
              <button
                type="button"
                onClick={() => setSelectedReason('UNTAGGED')}
                className={`px-3 py-1.5 rounded-xl text-xs font-bold whitespace-nowrap border transition-all ${
                  selectedReason === 'UNTAGGED'
                    ? 'bg-slate-700 text-white border-transparent'
                    : 'bg-white dark:bg-[#14181F] border-[#E5E7EB] dark:border-[#222834] text-[#64748B]'
                }`}
              >
                Untagged ({reasonCounts.UNTAGGED})
              </button>
            )}
          </div>

          {/* Subject Pills + View Toggle */}
          <div className="flex items-center justify-between gap-2">
            <div className="flex items-center gap-1.5 overflow-x-auto no-scrollbar">
              <button
                type="button"
                onClick={() => setSelectedSubject('ALL')}
                className={`px-3 py-1.5 rounded-xl text-xs font-semibold whitespace-nowrap border transition-colors ${
                  selectedSubject === 'ALL'
                    ? 'bg-accent text-white border-transparent'
                    : 'bg-white dark:bg-[#14181F] border-[#E5E7EB] dark:border-[#222834] text-[#64748B]'
                }`}
              >
                All Subjects ({subjectCounts.ALL})
              </button>
              {subjectList.map((subj) => (
                <button
                  key={subj}
                  type="button"
                  onClick={() => setSelectedSubject(subj)}
                  className={`px-3 py-1.5 rounded-xl text-xs font-semibold whitespace-nowrap border transition-colors ${
                    selectedSubject === subj
                      ? 'bg-accent text-white border-transparent'
                      : 'bg-white dark:bg-[#14181F] border-[#E5E7EB] dark:border-[#222834] text-[#64748B]'
                  }`}
                >
                  {subj} ({subjectCounts[subj] || 0})
                </button>
              ))}
            </div>

            <div className="flex items-center gap-1 bg-white dark:bg-[#14181F] border border-[#E5E7EB] dark:border-[#222834] rounded-xl p-0.5 shrink-0">
              <button
                type="button"
                onClick={() => setViewMode('grouped')}
                className={`p-1.5 rounded-lg transition-colors ${
                  viewMode === 'grouped'
                    ? 'bg-accent text-white'
                    : 'text-[#64748B] hover:text-[#0F172A] dark:hover:text-white'
                }`}
                title="Group by Chapter"
                aria-label="Group by Chapter"
              >
                <Layers className="w-3.5 h-3.5" />
              </button>
              <button
                type="button"
                onClick={() => setViewMode('list')}
                className={`p-1.5 rounded-lg transition-colors ${
                  viewMode === 'list'
                    ? 'bg-accent text-white'
                    : 'text-[#64748B] hover:text-[#0F172A] dark:hover:text-white'
                }`}
                title="Flat List"
                aria-label="Flat List"
              >
                <List className="w-3.5 h-3.5" />
              </button>
            </div>
          </div>

          {/* Search Input */}
          <div className="relative">
            <Search className="w-4 h-4 text-[#64748B] absolute left-3.5 top-1/2 -translate-y-1/2" />
            <input
              type="text"
              value={searchQuery}
              onChange={(e) => setSearchQuery(e.target.value)}
              placeholder="Search mistakes by chapter, topic, or question..."
              className="w-full pl-10 pr-9 py-2.5 rounded-xl bg-white dark:bg-[#14181F] border border-[#E5E7EB] dark:border-[#222834] text-xs focus:outline-none focus:border-accent"
            />
            {searchQuery && (
              <button
                type="button"
                onClick={() => setSearchQuery('')}
                className="absolute right-3 top-1/2 -translate-y-1/2 text-[#64748B] hover:text-[#0F172A]"
                aria-label="Clear search"
              >
                <X className="w-3.5 h-3.5" />
              </button>
            )}
          </div>

          {/* Filtered Results */}
          {filteredList.length === 0 ? (
            <div className="rounded-2xl bg-white dark:bg-[#14181F] border border-[#E5E7EB] dark:border-[#222834] p-6 text-center space-y-2">
              <AlertTriangle className="w-6 h-6 text-amber-500 mx-auto" />
              <p className="text-sm font-bold text-[#0F172A] dark:text-white">
                No matching mistakes found
              </p>
              <p className="text-xs text-[#64748B]">
                Try clearing your search or switching the reason/subject filter.
              </p>
            </div>
          ) : viewMode === 'grouped' ? (
            <div className="space-y-5">
              {groupedByChapter.map((grp) => {
                const grpQuestions = grp.items
                  .map((it) => it.question)
                  .filter((q): q is Question => q !== null);
                return (
                  <section key={`${grp.subject}-${grp.chapterName}`} className="space-y-2.5">
                    <div className="flex items-center justify-between gap-2 px-1">
                      <div className="flex items-center gap-2 min-w-0">
                        <FolderOpen className="w-4 h-4 text-accent shrink-0" />
                        <h2 className="font-display font-bold text-sm text-[#0F172A] dark:text-white truncate">
                          {grp.chapterName}
                        </h2>
                        <span className="px-2 py-0.5 rounded-full bg-rose-500/10 text-rose-600 dark:text-rose-400 text-[10px] font-bold shrink-0">
                          {grp.items.length}
                        </span>
                      </div>

                      {grpQuestions.length > 0 && (
                        <button
                          type="button"
                          onClick={() => onPracticeMistakes(grpQuestions, 0)}
                          className="px-3 py-1 rounded-lg bg-accent/10 hover:bg-accent/20 text-accent text-[11px] font-bold inline-flex items-center gap-1 shrink-0 transition-colors"
                        >
                          <Play className="w-3 h-3 fill-current" />
                          <span>Retry Chapter</span>
                        </button>
                      )}
                    </div>

                    <div className="space-y-3">{grp.items.map(renderCard)}</div>
                  </section>
                );
              })}
            </div>
          ) : (
            <div className="space-y-3">{filteredList.map(renderCard)}</div>
          )}
        </>
      )}

      {/* Clear All Confirmation Modal */}
      {clearConfirmOpen && (
        <div className="fixed inset-0 z-50 bg-black/60 backdrop-blur-sm flex items-center justify-center p-4">
          <div className="w-full max-w-sm rounded-3xl bg-white dark:bg-[#14181F] border border-[#E5E7EB] dark:border-[#222834] p-6 space-y-4 shadow-2xl">
            <div className="space-y-1.5">
              <h3 className="font-display font-bold text-base text-[#0F172A] dark:text-white">
                Clear all saved mistakes?
              </h3>
              <p className="text-xs text-[#64748B] leading-relaxed">
                This will remove all {mistakeEntries.length} saved mistake records from your Mistake
                Bank.
              </p>
            </div>
            <div className="flex gap-3">
              <button
                type="button"
                onClick={() => setClearConfirmOpen(false)}
                className="flex-1 py-2.5 rounded-xl border border-[#E5E7EB] dark:border-[#222834] text-xs font-semibold hover:bg-slate-50 dark:hover:bg-[#1A2029]"
              >
                Cancel
              </button>
              <button
                type="button"
                onClick={() => {
                  onClearAllMistakes();
                  setClearConfirmOpen(false);
                }}
                className="flex-1 py-2.5 rounded-xl bg-rose-600 hover:bg-rose-700 text-white text-xs font-bold shadow-sm"
              >
                Clear All
              </button>
            </div>
          </div>
        </div>
      )}
    </div>
  );
};
