import React, { useEffect, useMemo, useState } from 'react';
import { CLOUD_EXTRAS_SYNCED_EVENT, triggerExtrasCloudSync } from '../lib/cloudSync';
import { MathText } from './MathText';
import {
  AlertTriangle,
  ArrowLeft,
  ArrowRight,
  Bookmark,
  BookOpen,
  Check,
  CheckCircle2,
  ChevronDown,
  ChevronRight,
  ChevronUp,
  Clock,
  Eye,
  EyeOff,
  Filter,
  Folder,
  Info,
  Layers,
  Lightbulb,
  Moon,
  Play,
  Search,
  Sparkles,
  Sun,
  Tag,
  Target,
  Trash2,
  X,
  XCircle,
} from 'lucide-react';
import { CHAPTERS } from '../data/chapters';
import { useBackHandler } from '../lib/backNavigation';
import { FEATURE_ICONS } from '../assets/featureIcons';
import { OFFICIAL_SYLLABUS_2027, SyllabusUnit } from '../data/officialSyllabus2027';
import {
  AppSettings,
  BookmarkMeta,
  BookmarkTag,
  DailyProgressStat,
  ExamAttempt,
  ExamTrack,
  Question,
  Subject,
} from '../types';

export type ExamStreamType = 'NEET' | 'JEE_MAIN';

/* ============================================================================
 * 1. EXAM SYLLABUS VIEW (Official 2027 Rationalized NTA / NMC Chapter-Wise)
 * ============================================================================ */
type SyllabusClassFilter = 'ALL' | '11' | '12' | 'Practical';

const SUBJECT_ICON_IMAGES: Record<Subject, string> = {
  Chemistry: FEATURE_ICONS.subjectChemistry,
  Physics: FEATURE_ICONS.subjectPhysics,
  Biology: FEATURE_ICONS.subjectBiology,
  Mathematics: FEATURE_ICONS.subjectMathematics,
};

export const ExamSyllabusView: React.FC<{
  stream: ExamStreamType;
  onBack: () => void;
}> = ({ stream, onBack }) => {
  const [selectedSubject, setSelectedSubject] = useState<Subject | null>(null);
  const [classFilter, setClassFilter] = useState<SyllabusClassFilter>('ALL');
  const [search, setSearch] = useState('');
  const [expandedIds, setExpandedIds] = useState<Record<string, boolean>>({});

  useBackHandler(
    true,
    () => {
      if (selectedSubject) {
        setSelectedSubject(null);
        return true;
      }
      onBack();
      return true;
    },
    20
  );

  const streamSubjects = OFFICIAL_SYLLABUS_2027[stream];

  const subjectData = useMemo(
    () => streamSubjects.find((s) => s.subject === selectedSubject) ?? null,
    [streamSubjects, selectedSubject]
  );

  const hasPractical = useMemo(
    () => Boolean(subjectData?.units.some((u) => u.classLevel === 'Practical')),
    [subjectData]
  );

  const filteredChapters = useMemo(() => {
    if (!subjectData) return [];
    const q = search.trim().toLowerCase();
    return subjectData.units.filter((u) => {
      if (classFilter !== 'ALL' && u.classLevel !== classFilter) return false;
      if (!q) return true;
      return (
        u.title.toLowerCase().includes(q) ||
        u.topics.some((t) => t.toLowerCase().includes(q)) ||
        (u.section && u.section.toLowerCase().includes(q)) ||
        (u.unitRef && u.unitRef.toLowerCase().includes(q))
      );
    });
  }, [subjectData, classFilter, search]);

  const groupedSections = useMemo(() => {
    const groups: { key: '11' | '12' | 'Practical'; label: string; badge: string; items: SyllabusUnit[] }[] = [
      { key: '11', label: 'Class 11 Syllabus', badge: 'XI', items: [] },
      { key: '12', label: 'Class 12 Syllabus', badge: 'XII', items: [] },
      { key: 'Practical', label: 'Practical & Experimental Skills', badge: 'LAB', items: [] },
    ];
    for (const ch of filteredChapters) {
      const grp = groups.find((g) => g.key === ch.classLevel);
      if (grp) grp.items.push(ch);
    }
    return groups.filter((g) => g.items.length > 0);
  }, [filteredChapters]);

  const toggleChapter = (id: string) => {
    setExpandedIds((prev) => ({ ...prev, [id]: !prev[id] }));
  };

  if (!selectedSubject || !subjectData) {
    return (
      <div className="space-y-4 pb-8">
        <div className="flex items-center gap-3 pt-1">
          <button
            type="button"
            onClick={onBack}
            className="p-2 rounded-full hover:bg-slate-200/60 dark:hover:bg-white/10 transition-colors"
            aria-label="Back"
          >
            <ArrowLeft className="w-5 h-5" />
          </button>
          <h1 className="font-display text-lg font-bold">Exam Syllabus</h1>
        </div>

        <div className="space-y-3">
          {streamSubjects.map((sub) => {
            const totalTopics = sub.units.reduce((sum, u) => sum + u.topics.length, 0);
            return (
              <button
                key={sub.subject}
                type="button"
                onClick={() => {
                  setSelectedSubject(sub.subject);
                  setClassFilter('ALL');
                  setSearch('');
                  setExpandedIds({});
                }}
                className="group w-full p-3.5 sm:p-4 rounded-[20px] bg-white dark:bg-[#0D1017] border border-slate-200/90 dark:border-white/[0.09] hover:border-slate-300 dark:hover:border-white/[0.16] shadow-[0_2px_10px_-2px_rgba(15,23,42,0.06)] dark:shadow-[inset_0_1px_0_rgba(255,255,255,0.06),0_6px_20px_-6px_rgba(0,0,0,0.75)] flex items-center justify-between gap-3.5 text-left transition-all active:scale-[0.985]"
              >
                <div className="flex items-center gap-3.5 min-w-0">
                  <div className="w-12 h-12 rounded-2xl bg-slate-50 dark:bg-white/[0.04] p-0.5 ring-1 ring-slate-200/80 dark:ring-white/[0.10] shadow-sm shrink-0 overflow-hidden">
                    <img
                      src={SUBJECT_ICON_IMAGES[sub.subject]}
                      alt={sub.subject}
                      className="w-full h-full rounded-[14px] object-cover group-hover:scale-105 transition-transform duration-200"
                    />
                  </div>
                  <div className="min-w-0">
                    <div className="font-display font-bold text-[15px] text-slate-900 dark:text-white">
                      {sub.subject}
                    </div>
                    <div className="text-xs text-slate-500 dark:text-slate-400 mt-0.5">
                      {sub.units.length} Chapters · {totalTopics} Official Topics
                    </div>
                  </div>
                </div>
                <div className="w-7 h-7 rounded-full bg-slate-100 dark:bg-white/[0.05] flex items-center justify-center text-slate-400 group-hover:text-slate-700 dark:group-hover:text-white shrink-0">
                  <ChevronRight className="w-4 h-4" />
                </div>
              </button>
            );
          })}
        </div>
      </div>
    );
  }

  const filterOptions: { id: SyllabusClassFilter; label: string }[] = [
    { id: 'ALL', label: 'All' },
    { id: '11', label: 'Class 11' },
    { id: '12', label: 'Class 12' },
    ...(hasPractical ? [{ id: 'Practical' as const, label: 'Practical' }] : []),
  ];

  const activeQuery = search.trim().toLowerCase();

  return (
    <div className="space-y-3.5 pb-8">
      <div className="flex items-center gap-3 pt-1">
        <button
          type="button"
          onClick={() => setSelectedSubject(null)}
          className="p-2 rounded-full hover:bg-slate-200/60 dark:hover:bg-white/10 transition-colors shrink-0"
          aria-label="Back to Subjects"
        >
          <ArrowLeft className="w-5 h-5" />
        </button>
        <h1 className="font-display text-lg font-bold truncate">{selectedSubject}</h1>
      </div>

      {/* Search */}
      <div className="relative">
        <Search className="w-4 h-4 text-[#64748B] absolute left-3.5 top-1/2 -translate-y-1/2" />
        <input
          type="text"
          value={search}
          onChange={(e) => setSearch(e.target.value)}
          placeholder="Search chapter or topic..."
          className="w-full pl-9 pr-8 py-2.5 rounded-xl bg-white dark:bg-[#0D1017] border border-slate-200 dark:border-white/15 text-xs focus:outline-none focus:border-accent"
        />
        {search && (
          <button
            type="button"
            onClick={() => setSearch('')}
            className="absolute right-2.5 top-1/2 -translate-y-1/2 p-1 text-[#64748B] hover:text-slate-900 dark:hover:text-white"
            aria-label="Clear search"
          >
            <X className="w-3.5 h-3.5" />
          </button>
        )}
      </div>

      {/* Filter Pills */}
      <div className="flex items-center gap-2 overflow-x-auto pb-1">
        {filterOptions.map((lvl) => (
          <button
            key={lvl.id}
            type="button"
            onClick={() => setClassFilter(lvl.id)}
            className={`px-3.5 py-1.5 rounded-xl text-xs font-semibold border whitespace-nowrap transition-colors ${
              classFilter === lvl.id
                ? 'bg-slate-900 text-white border-slate-900 dark:bg-white dark:text-black dark:border-white'
                : 'bg-transparent border-slate-300 dark:border-white/20 text-[#64748B] dark:text-slate-300'
            }`}
          >
            {lvl.label}
          </button>
        ))}
      </div>

      {/* Grouped Chapter-Wise Syllabus */}
      {groupedSections.length === 0 ? (
        <div className="p-8 rounded-2xl bg-white dark:bg-[#0D1017] border border-slate-200 dark:border-white/15 text-center space-y-2">
          <p className="text-sm font-semibold text-slate-600 dark:text-slate-300">No chapters found</p>
          <button
            type="button"
            onClick={() => {
              setClassFilter('ALL');
              setSearch('');
            }}
            className="px-3.5 py-1.5 rounded-full bg-accent text-white text-xs font-semibold"
          >
            Reset
          </button>
        </div>
      ) : (
        <div className="space-y-5">
          {groupedSections.map((group) => (
            <section key={group.key} className="space-y-2.5">
              <div className="flex items-center justify-between px-1">
                <div className="flex items-center gap-2">
                  <span className="px-2 py-0.5 rounded-md bg-sky-500/15 text-sky-600 dark:text-sky-400 font-mono text-[10px] font-bold">
                    {group.badge}
                  </span>
                  <h2 className="font-display font-bold text-xs uppercase tracking-wider text-slate-500 dark:text-slate-400">
                    {group.label}
                  </h2>
                </div>
                <span className="text-[11px] font-semibold text-slate-400 dark:text-slate-500">
                  {group.items.length} {group.items.length === 1 ? 'Chapter' : 'Chapters'}
                </span>
              </div>

              <div className="space-y-2.5">
                {group.items.map((chapter) => {
                  const hasTopicMatch =
                    Boolean(activeQuery) &&
                    chapter.topics.some((t) => t.toLowerCase().includes(activeQuery));
                  const isOpen = Boolean(expandedIds[chapter.id]) || hasTopicMatch;

                  return (
                    <div
                      key={chapter.id}
                      className={`rounded-2xl border transition-colors ${
                        isOpen
                          ? 'bg-white dark:bg-[#0D1017] border-sky-200 dark:border-sky-500/30 shadow-sm'
                          : 'bg-white dark:bg-[#0D1017] border-slate-200/85 dark:border-white/[0.08]'
                      }`}
                    >
                      <button
                        type="button"
                        onClick={() => toggleChapter(chapter.id)}
                        className="w-full p-3.5 flex items-center justify-between gap-3 text-left"
                      >
                        <div className="flex items-center gap-3 min-w-0">
                          <span
                            className={`w-8 h-8 rounded-xl flex items-center justify-center font-mono text-xs font-bold shrink-0 ${
                              isOpen
                                ? 'bg-sky-600 text-white dark:bg-sky-400 dark:text-slate-950'
                                : 'bg-slate-100 text-slate-700 dark:bg-white/[0.06] dark:text-sky-400'
                            }`}
                          >
                            {String(chapter.unitNumber).padStart(2, '0')}
                          </span>
                          <div className="min-w-0">
                            <div className="font-display font-bold text-[13.5px] leading-snug text-slate-900 dark:text-white">
                              {chapter.title}
                            </div>
                            <div className="flex flex-wrap items-center gap-1.5 mt-1">
                              {chapter.unitRef && (
                                <span className="px-1.5 py-0.5 rounded bg-slate-100 dark:bg-white/[0.06] text-[10px] font-semibold text-slate-600 dark:text-slate-300">
                                  {chapter.unitRef}
                                </span>
                              )}
                              {chapter.section && (
                                <span className="text-[10.5px] font-medium text-slate-500 dark:text-slate-400">
                                  {chapter.section}
                                </span>
                              )}
                              <span className="text-[10.5px] text-slate-400 dark:text-slate-500">
                                · {chapter.topics.length} topics
                              </span>
                            </div>
                          </div>
                        </div>
                        {isOpen ? (
                          <ChevronUp className="w-4 h-4 text-sky-500 shrink-0" />
                        ) : (
                          <ChevronDown className="w-4 h-4 text-slate-400 shrink-0" />
                        )}
                      </button>

                      {isOpen && (
                        <div className="px-3.5 pb-3.5 pt-2.5 border-t border-slate-100 dark:border-white/[0.06]">
                          <div className="flex flex-wrap gap-1.5">
                            {chapter.topics.map((topic, tIdx) => {
                              const isHighlighted =
                                Boolean(activeQuery) && topic.toLowerCase().includes(activeQuery);
                              return (
                                <span
                                  key={tIdx}
                                  className={`inline-flex items-center gap-1.5 px-2.5 py-1.5 rounded-xl text-[11.5px] font-medium leading-snug border ${
                                    isHighlighted
                                      ? 'bg-sky-50 border-sky-300 text-sky-900 dark:bg-sky-500/20 dark:border-sky-400/50 dark:text-sky-200'
                                      : 'bg-slate-50/90 border-slate-200/80 text-slate-700 dark:bg-white/[0.04] dark:border-white/[0.08] dark:text-slate-200'
                                  }`}
                                >
                                  <span className="w-1.5 h-1.5 rounded-full bg-sky-500 dark:bg-sky-400 shrink-0" />
                                  <span>{topic}</span>
                                </span>
                              );
                            })}
                          </div>
                        </div>
                      )}
                    </div>
                  );
                })}
              </div>
            </section>
          ))}
        </div>
      )}
    </div>
  );
};

/* ============================================================================
 * 2. MY TESTS HISTORY VIEW (Screenshots 32–33)
 * ============================================================================ */
export const MyTestsHistoryView: React.FC<{
  attempts: ExamAttempt[];
  onOpenResult: (attempt: ExamAttempt) => void;
  onBack: () => void;
}> = ({ attempts, onOpenResult, onBack }) => {
  const [tab, setTab] = useState<'pyq' | 'mock'>('pyq');

  const filtered = useMemo(() => {
    return [...attempts]
      .reverse()
      .filter((a) => {
        const isPyq =
          a.examId.startsWith('ch-') ||
          a.examId.startsWith('paper-') ||
          a.examId.startsWith('jee-main-') ||
          a.examId.startsWith('jee-adv-');
        return tab === 'pyq' ? isPyq : !isPyq;
      });
  }, [attempts, tab]);

  return (
    <div className="space-y-4 pb-8">
      <div className="flex items-center gap-3 pt-1">
        <button
          type="button"
          onClick={onBack}
          className="p-2 rounded-full hover:bg-slate-200/60 dark:hover:bg-white/10 transition-colors"
          aria-label="Back"
        >
          <ArrowLeft className="w-5 h-5" />
        </button>
        <h1 className="font-display text-lg font-bold">My Tests</h1>
      </div>

      {/* Underline Tabs */}
      <div className="grid grid-cols-2 border-b border-slate-200 dark:border-white/10">
        <button
          type="button"
          onClick={() => setTab('pyq')}
          className={`pb-2.5 text-sm font-semibold relative transition-colors ${
            tab === 'pyq' ? 'text-[#0F172A] dark:text-white' : 'text-[#64748B]'
          }`}
        >
          PYQ Tests
          {tab === 'pyq' && (
            <span className="absolute bottom-0 left-1/4 right-1/4 h-0.5 rounded-full bg-white" />
          )}
        </button>
        <button
          type="button"
          onClick={() => setTab('mock')}
          className={`pb-2.5 text-sm font-semibold relative transition-colors ${
            tab === 'mock' ? 'text-[#0F172A] dark:text-white' : 'text-[#64748B]'
          }`}
        >
          Mock Tests
          {tab === 'mock' && (
            <span className="absolute bottom-0 left-1/4 right-1/4 h-0.5 rounded-full bg-white" />
          )}
        </button>
      </div>

      {filtered.length === 0 ? (
        <div className="py-20 text-center space-y-3">
          <div className="w-16 h-16 rounded-2xl bg-slate-100 dark:bg-white/[0.05] flex items-center justify-center mx-auto text-amber-400">
            <Clock className="w-8 h-8" />
          </div>
          <h2 className="font-display font-bold text-base">No Tests Available</h2>
          <p className="text-xs text-[#64748B]">
            You have not given a single {tab === 'pyq' ? 'PYQ' : 'Mock'} test yet!
          </p>
        </div>
      ) : (
        <div className="space-y-2.5">
          {filtered.map((att, idx) => (
            <button
              key={`${att.examId}-${idx}`}
              type="button"
              onClick={() => onOpenResult(att)}
              className="w-full text-left p-4 rounded-2xl bg-white dark:bg-[#0A0C10] border border-slate-200 dark:border-white/10 hover:border-accent transition-all flex items-center justify-between gap-3"
            >
              <div className="min-w-0">
                <div className="font-display font-bold text-sm truncate">{att.examTitle}</div>
                <div className="text-[11px] text-[#64748B] mt-1 font-mono tabular-nums">
                  Score: <strong className="text-emerald-400">{att.score}/{att.maxScore}</strong> · Accuracy: {att.accuracyPercent}% · {att.timeSpentMin}m
                </div>
              </div>
              <ArrowRight className="w-4 h-4 text-[#64748B] shrink-0" />
            </button>
          ))}
        </div>
      )}
    </div>
  );
};

/* ============================================================================
 * 3. PREPARATION TRACKER VIEW (Interactive Chapter-Wise Rank Tracker)
 * ============================================================================ */
type PrepStage = 'theory' | 'practice' | 'pyq' | 'revision';
type TrackerStore = Record<string, Partial<Record<PrepStage, boolean>>>;
type TrackerFilter = 'ALL' | '11' | '12' | 'HIGH_YIELD' | 'PENDING_REV';

const PREP_TRACKER_KEY = 'rp_prep_tracker_v1';

const PREP_STAGES: {
  key: PrepStage;
  label: string;
  shortLabel: string;
  dotClass: string;
  countClass: string;
  activeClass: string;
}[] = [
  {
    key: 'theory',
    label: 'Lecture & Theory',
    shortLabel: 'Theory',
    dotClass: 'bg-emerald-500',
    countClass: 'text-emerald-600 dark:text-emerald-400',
    activeClass:
      'bg-emerald-50 dark:bg-emerald-500/15 border-emerald-300 dark:border-emerald-500/40 text-emerald-700 dark:text-emerald-300',
  },
  {
    key: 'practice',
    label: 'Practice',
    shortLabel: 'Practice',
    dotClass: 'bg-rose-500',
    countClass: 'text-rose-600 dark:text-rose-400',
    activeClass:
      'bg-rose-50 dark:bg-rose-500/15 border-rose-300 dark:border-rose-500/40 text-rose-700 dark:text-rose-300',
  },
  {
    key: 'pyq',
    label: 'PYQ Practice',
    shortLabel: 'PYQ',
    dotClass: 'bg-amber-400',
    countClass: 'text-amber-600 dark:text-amber-400',
    activeClass:
      'bg-amber-50 dark:bg-amber-500/15 border-amber-300 dark:border-amber-500/40 text-amber-700 dark:text-amber-300',
  },
  {
    key: 'revision',
    label: 'Revision',
    shortLabel: 'Revision',
    dotClass: 'bg-sky-500',
    countClass: 'text-sky-600 dark:text-sky-400',
    activeClass:
      'bg-sky-50 dark:bg-sky-500/15 border-sky-300 dark:border-sky-500/40 text-sky-700 dark:text-sky-300',
  },
];

const SUBJECT_META: Record<
  Subject,
  {
    iconImg: string;
  }
> = {
  Physics: {
    iconImg: FEATURE_ICONS.subjectPhysics,
  },
  Chemistry: {
    iconImg: FEATURE_ICONS.subjectChemistry,
  },
  Biology: {
    iconImg: FEATURE_ICONS.subjectBiology,
  },
  Mathematics: {
    iconImg: FEATURE_ICONS.subjectMathematics,
  },
};

export const PreparationTrackerView: React.FC<{
  track: ExamTrack;
  solvedQuestionIds?: string[];
  onBack: () => void;
}> = ({ track, solvedQuestionIds = [], onBack }) => {
  const [tracker, setTracker] = useState<TrackerStore>(() => {
    try {
      const raw = localStorage.getItem(PREP_TRACKER_KEY);
      return raw ? (JSON.parse(raw) as TrackerStore) : {};
    } catch {
      return {};
    }
  });
  const [selectedSubject, setSelectedSubject] = useState<Subject | null>(null);
  const [filter, setFilter] = useState<TrackerFilter>('ALL');
  const [search, setSearch] = useState('');

  useEffect(() => {
    const onCloudExtrasSynced = () => {
      try {
        const raw = localStorage.getItem(PREP_TRACKER_KEY);
        if (raw) setTracker(JSON.parse(raw) as TrackerStore);
      } catch {
        // Ignore parse error
      }
    };
    window.addEventListener(CLOUD_EXTRAS_SYNCED_EVENT, onCloudExtrasSynced);
    return () => window.removeEventListener(CLOUD_EXTRAS_SYNCED_EVENT, onCloudExtrasSynced);
  }, []);

  useBackHandler(
    true,
    () => {
      if (selectedSubject) {
        setSelectedSubject(null);
        return true;
      }
      onBack();
      return true;
    },
    20
  );

  const subjects: Subject[] =
    track === 'NEET' ? ['Physics', 'Chemistry', 'Biology'] : ['Physics', 'Chemistry', 'Mathematics'];

  const trackChapters = useMemo(() => {
    return CHAPTERS.filter((c) => {
      if (track === 'NEET') return c.track === 'NEET';
      return c.track === 'JEE' && c.examType !== 'ADVANCED';
    });
  }, [track]);

  const solvedCountByChapter = useMemo(() => {
    const counts: Record<string, number> = {};
    if (solvedQuestionIds.length === 0) return counts;
    for (const ch of trackChapters) {
      const prefix = `${ch.id}-`;
      let count = 0;
      for (const qid of solvedQuestionIds) {
        if (qid.startsWith(prefix)) count++;
      }
      if (count > 0) counts[ch.id] = count;
    }
    return counts;
  }, [trackChapters, solvedQuestionIds]);

  const getChapterState = (chapterId: string): Record<PrepStage, boolean> => {
    const entry = tracker[chapterId];
    return {
      theory: Boolean(entry?.theory),
      practice: Boolean(entry?.practice),
      pyq: entry?.pyq !== undefined ? Boolean(entry.pyq) : (solvedCountByChapter[chapterId] || 0) > 0,
      revision: Boolean(entry?.revision),
    };
  };

  const toggleStage = (chapterId: string, stage: PrepStage, currentValue: boolean) => {
    setTracker((prev) => {
      const next: TrackerStore = {
        ...prev,
        [chapterId]: {
          ...(prev[chapterId] || {}),
          [stage]: !currentValue,
        },
      };
      try {
        localStorage.setItem(PREP_TRACKER_KEY, JSON.stringify(next));
      } catch {
        // ignore storage quota errors
      }
      return next;
    });
    triggerExtrasCloudSync();
  };

  const computeStats = (chapters: typeof trackChapters) => {
    let theoryDone = 0;
    let practiceDone = 0;
    let pyqDone = 0;
    let revisionDone = 0;
    let mastered = 0;
    let completedSlots = 0;

    for (const ch of chapters) {
      const s = getChapterState(ch.id);
      if (s.theory) theoryDone++;
      if (s.practice) practiceDone++;
      if (s.pyq) pyqDone++;
      if (s.revision) revisionDone++;
      const doneCount = Number(s.theory) + Number(s.practice) + Number(s.pyq) + Number(s.revision);
      completedSlots += doneCount;
      if (doneCount === 4) mastered++;
    }

    const totalSlots = chapters.length * 4;
    const pct = totalSlots === 0 ? 0 : Math.round((completedSlots / totalSlots) * 100);
    return { theoryDone, practiceDone, pyqDone, revisionDone, mastered, pct, total: chapters.length };
  };

  const overall = computeStats(trackChapters);

  if (selectedSubject) {
    const subChapters = trackChapters.filter((c) => c.subject === selectedSubject);
    const subStats = computeStats(subChapters);
    const q = search.trim().toLowerCase();

    const filteredChapters = subChapters.filter((c) => {
      if (q && !c.name.toLowerCase().includes(q)) return false;
      if (filter === '11') return c.classLevel === '11';
      if (filter === '12') return c.classLevel === '12';
      if (filter === 'HIGH_YIELD') return /[3-9]/.test(c.highYield || '');
      if (filter === 'PENDING_REV') return !getChapterState(c.id).revision;
      return true;
    });

    return (
      <div className="space-y-3.5 pb-8">
        <div className="pt-1 space-y-2.5">
          <div className="flex items-center justify-between gap-3">
            <div className="flex items-center gap-2.5">
              <button
                type="button"
                onClick={() => setSelectedSubject(null)}
                className="p-2 rounded-full hover:bg-slate-200/60 dark:hover:bg-white/10 transition-colors"
                aria-label="Back to subjects"
              >
                <ArrowLeft className="w-5 h-5" />
              </button>
              <div>
                <h1 className="font-display text-lg font-bold leading-tight">{selectedSubject}</h1>
                <p className="text-[11px] text-[#64748B]">
                  {subStats.mastered}/{subStats.total} Mastered
                </p>
              </div>
            </div>
            <span className="px-2.5 py-1 rounded-full bg-sky-50 text-sky-700 dark:bg-sky-500/15 dark:text-sky-400 text-xs font-mono font-bold">
              {subStats.pct}%
            </span>
          </div>

          <div className="h-1.5 w-full rounded-full bg-slate-100 dark:bg-white/10 overflow-hidden">
            <div
              className="h-full bg-accent rounded-full transition-all duration-300"
              style={{ width: `${subStats.pct}%` }}
            />
          </div>
        </div>

        {/* Search */}
        <div className="relative">
          <Search className="w-4 h-4 text-[#64748B] absolute left-3.5 top-1/2 -translate-y-1/2" />
          <input
            type="text"
            value={search}
            onChange={(e) => setSearch(e.target.value)}
            placeholder="Search chapter..."
            className="w-full pl-9 pr-8 py-2.5 rounded-xl bg-white dark:bg-[#0A0C10] border border-slate-200 dark:border-white/15 text-xs focus:outline-none focus:border-accent"
          />
          {search && (
            <button
              type="button"
              onClick={() => setSearch('')}
              className="absolute right-2.5 top-1/2 -translate-y-1/2 p-1 text-[#64748B] hover:text-slate-900 dark:hover:text-white"
              aria-label="Clear search"
            >
              <X className="w-3.5 h-3.5" />
            </button>
          )}
        </div>

        {/* Filter Pills */}
        <div className="flex items-center gap-1.5 overflow-x-auto pb-0.5 no-scrollbar">
          {(
            [
              { id: 'ALL', label: 'All' },
              { id: '11', label: 'Class 11' },
              { id: '12', label: 'Class 12' },
              { id: 'HIGH_YIELD', label: 'High-Yield' },
              { id: 'PENDING_REV', label: 'Pending Rev' },
            ] as { id: TrackerFilter; label: string }[]
          ).map((pill) => {
            const active = filter === pill.id;
            return (
              <button
                key={pill.id}
                type="button"
                onClick={() => setFilter(pill.id)}
                className={`px-3 py-1.5 rounded-full text-[11px] font-semibold whitespace-nowrap border transition-colors ${
                  active
                    ? 'bg-accent text-white border-transparent'
                    : 'bg-white dark:bg-[#0A0C10] text-slate-600 dark:text-slate-300 border-slate-200 dark:border-white/15'
                }`}
              >
                {pill.label}
              </button>
            );
          })}
        </div>

        {/* Chapter Checklist */}
        {filteredChapters.length === 0 ? (
          <div className="p-8 rounded-2xl bg-white dark:bg-[#0A0C10] border border-slate-200 dark:border-white/15 text-center space-y-2">
            <p className="text-sm font-semibold text-slate-600 dark:text-slate-300">No chapters found</p>
            <button
              type="button"
              onClick={() => {
                setFilter('ALL');
                setSearch('');
              }}
              className="px-3.5 py-1.5 rounded-full bg-accent text-white text-xs font-semibold"
            >
              Reset
            </button>
          </div>
        ) : (
          <div className="space-y-2.5">
            {filteredChapters.map((ch) => {
              const st = getChapterState(ch.id);
              const allDone = st.theory && st.practice && st.pyq && st.revision;
              const solvedHere = solvedCountByChapter[ch.id] || 0;

              return (
                <div
                  key={ch.id}
                  className="p-3.5 rounded-2xl bg-white dark:bg-[#0A0C10] border border-slate-200 dark:border-white/15 space-y-2.5"
                >
                  <div className="flex items-start justify-between gap-2">
                    <div className="min-w-0 space-y-1">
                      <h3 className="font-display font-semibold text-[13.5px] leading-snug">{ch.name}</h3>
                      <div className="flex flex-wrap items-center gap-1.5">
                        <span className="px-1.5 py-0.5 rounded bg-slate-100 dark:bg-white/10 text-slate-600 dark:text-slate-300 text-[10px] font-semibold">
                          {ch.classLevel}th
                        </span>
                        {/[3-9]/.test(ch.highYield || '') && (
                          <span className="px-1.5 py-0.5 rounded bg-amber-50 dark:bg-amber-500/15 text-amber-700 dark:text-amber-300 text-[10px] font-semibold">
                            {ch.highYield}
                          </span>
                        )}
                        {solvedHere > 0 && (
                          <span className="px-1.5 py-0.5 rounded bg-emerald-50 dark:bg-emerald-500/15 text-emerald-700 dark:text-emerald-300 text-[10px] font-mono font-semibold">
                            {solvedHere} PYQ
                          </span>
                        )}
                      </div>
                    </div>
                    {allDone && <CheckCircle2 className="w-4 h-4 text-emerald-500 shrink-0 mt-0.5" />}
                  </div>

                  <div className="grid grid-cols-4 gap-1.5">
                    {PREP_STAGES.map((stage) => {
                      const checked = st[stage.key];
                      return (
                        <button
                          key={stage.key}
                          type="button"
                          onClick={() => toggleStage(ch.id, stage.key, checked)}
                          className={`py-1.5 px-1 rounded-xl border text-[11px] font-semibold inline-flex items-center justify-center gap-1 transition-colors ${
                            checked
                              ? stage.activeClass
                              : 'bg-slate-50 dark:bg-white/[0.04] border-slate-200/80 dark:border-white/10 text-slate-500 dark:text-slate-400'
                          }`}
                        >
                          {checked && <Check className="w-3 h-3 shrink-0" />}
                          <span>{stage.shortLabel}</span>
                        </button>
                      );
                    })}
                  </div>
                </div>
              );
            })}
          </div>
        )}
      </div>
    );
  }

  return (
    <div className="space-y-4 pb-8">
      <div className="flex items-center justify-between pt-1">
        <div className="flex items-center gap-3">
          <button
            type="button"
            onClick={onBack}
            className="p-2 rounded-full hover:bg-slate-200/60 dark:hover:bg-white/10 transition-colors"
            aria-label="Back"
          >
            <ArrowLeft className="w-5 h-5" />
          </button>
          <h1 className="font-display text-lg font-bold">Preparation Tracker</h1>
        </div>
        <span className="px-2.5 py-1 rounded-full bg-slate-100 dark:bg-white/10 text-[11px] font-bold text-slate-700 dark:text-slate-200">
          {track}
        </span>
      </div>

      {/* Overall Syllabus Card */}
      <div className="p-4 rounded-2xl bg-white dark:bg-[#0A0C10] border border-slate-200 dark:border-white/15 space-y-3">
        <div className="flex items-center justify-between">
          <div>
            <div className="font-display font-bold text-sm">Overall Syllabus</div>
            <div className="text-xs text-[#64748B] mt-0.5">
              {overall.mastered}/{overall.total} Chapters Mastered
            </div>
          </div>
          <span className="font-mono font-bold text-xl text-accent">{overall.pct}%</span>
        </div>
        <div className="h-2 w-full rounded-full bg-slate-100 dark:bg-white/10 overflow-hidden">
          <div
            className="h-full bg-accent rounded-full transition-all duration-300"
            style={{ width: `${overall.pct}%` }}
          />
        </div>
      </div>

      {/* Legend Bar */}
      <div className="flex flex-wrap items-center gap-3 text-[11px] text-[#64748B] px-1">
        {PREP_STAGES.map((stage) => (
          <span key={stage.key} className="inline-flex items-center gap-1.5">
            <span className={`w-2.5 h-2.5 rounded-full ${stage.dotClass}`} />
            {stage.label}
          </span>
        ))}
      </div>

      {/* Subject Cards */}
      <div className="space-y-3">
        {subjects.map((sub) => {
          const subChapters = trackChapters.filter((c) => c.subject === sub);
          const stats = computeStats(subChapters);
          const meta = SUBJECT_META[sub];

          return (
            <button
              key={sub}
              type="button"
              onClick={() => {
                setSelectedSubject(sub);
                setFilter('ALL');
                setSearch('');
              }}
              className="w-full text-left p-4 rounded-2xl bg-white dark:bg-[#0A0C10] border border-slate-200 dark:border-white/15 hover:border-slate-300 dark:hover:border-white/25 transition-colors space-y-3.5"
            >
              <div className="flex items-center justify-between gap-3">
                <div className="flex items-center gap-3">
                  <img
                    src={meta.iconImg}
                    alt={sub}
                    className="w-10 h-10 rounded-xl object-cover shadow-sm border border-slate-200/70 dark:border-white/10 shrink-0"
                  />
                  <div>
                    <h2 className="font-display font-bold text-base leading-tight">{sub}</h2>
                    <p className="text-[11px] text-[#64748B] mt-0.5">{stats.total} Chapters</p>
                  </div>
                </div>
                <div className="flex items-center gap-2">
                  <span className="px-2.5 py-0.5 rounded-full bg-sky-50 text-sky-700 dark:bg-sky-500/15 dark:text-sky-400 text-[11px] font-mono font-bold">
                    {stats.pct}%
                  </span>
                  <ChevronRight className="w-4 h-4 text-[#64748B]" />
                </div>
              </div>

              <div className="h-1.5 w-full rounded-full bg-slate-100 dark:bg-white/10 overflow-hidden">
                <div
                  className="h-full bg-accent rounded-full transition-all duration-300"
                  style={{ width: `${stats.pct}%` }}
                />
              </div>

              <div className="grid grid-cols-4 text-center pt-0.5">
                <div>
                  <div className="font-mono text-sm font-bold text-emerald-600 dark:text-emerald-400">
                    {stats.theoryDone}
                  </div>
                  <div className="text-[10px] font-medium text-[#64748B] mt-0.5">Theory</div>
                </div>
                <div>
                  <div className="font-mono text-sm font-bold text-rose-600 dark:text-rose-400">
                    {stats.practiceDone}
                  </div>
                  <div className="text-[10px] font-medium text-[#64748B] mt-0.5">Practice</div>
                </div>
                <div>
                  <div className="font-mono text-sm font-bold text-amber-600 dark:text-amber-400">
                    {stats.pyqDone}
                  </div>
                  <div className="text-[10px] font-medium text-[#64748B] mt-0.5">PYQ</div>
                </div>
                <div>
                  <div className="font-mono text-sm font-bold text-sky-600 dark:text-sky-400">
                    {stats.revisionDone}
                  </div>
                  <div className="text-[10px] font-medium text-[#64748B] mt-0.5">Revision</div>
                </div>
              </div>
            </button>
          );
        })}
      </div>
    </div>
  );
};

/* ============================================================================
 * 4. TODAY'S PROGRESS VIEW (Real-Time Progress Report Dashboard)
 * ============================================================================ */
type ProgressRangeDays = 7 | 14 | 30;
type ProgressMetricKey = 'correct' | 'wrong' | 'accuracy' | 'time';
type ProgressViewMode = 'chart' | 'table';

function toLocalDateKey(date: Date): string {
  const y = date.getFullYear();
  const m = String(date.getMonth() + 1).padStart(2, '0');
  const d = String(date.getDate()).padStart(2, '0');
  return `${y}-${m}-${d}`;
}

function formatTimeSpent(totalSec: number): string {
  const s = Math.max(0, Math.round(totalSec));
  if (s < 60) return `${s} s`;
  if (s < 3600) {
    const m = Math.floor(s / 60);
    const rem = s % 60;
    return rem > 0 ? `${m} m ${rem} s` : `${m} m`;
  }
  const h = Math.floor(s / 3600);
  const m = Math.floor((s % 3600) / 60);
  return m > 0 ? `${h} h ${m} m` : `${h} h`;
}

export const TodaysProgressView: React.FC<{
  dailyProgress: Record<string, DailyProgressStat>;
  onBack: () => void;
}> = ({ dailyProgress, onBack }) => {
  const [rangeDays, setRangeDays] = useState<ProgressRangeDays>(7);
  const [selectedMetric, setSelectedMetric] = useState<ProgressMetricKey>('correct');
  const [viewMode, setViewMode] = useState<ProgressViewMode>('chart');

  const days = useMemo(() => {
    const result: {
      key: string;
      shortLabel: string;
      tableLabel: string;
      correct: number;
      wrong: number;
      timeSpentSec: number;
      accuracy: number | null;
    }[] = [];

    const now = new Date();
    for (let offset = rangeDays - 1; offset >= 0; offset--) {
      const d = new Date(now.getFullYear(), now.getMonth(), now.getDate() - offset);
      const key = toLocalDateKey(d);
      const stat = dailyProgress[key];
      const correct = stat?.correct ?? 0;
      const wrong = stat?.wrong ?? 0;
      const timeSpentSec = stat?.timeSpentSec ?? 0;
      const attempted = correct + wrong;
      result.push({
        key,
        shortLabel: d.toLocaleDateString('en-GB', { day: 'numeric', month: 'short' }),
        tableLabel: d.toLocaleDateString('en-US', {
          weekday: 'short',
          day: 'numeric',
          month: 'short',
        }),
        correct,
        wrong,
        timeSpentSec,
        accuracy: attempted > 0 ? Math.round((correct / attempted) * 100) : null,
      });
    }
    return result;
  }, [dailyProgress, rangeDays]);

  const totals = useMemo(() => {
    let correct = 0;
    let wrong = 0;
    let timeSpentSec = 0;
    for (const day of days) {
      correct += day.correct;
      wrong += day.wrong;
      timeSpentSec += day.timeSpentSec;
    }
    const attempted = correct + wrong;
    const accuracyPct = attempted > 0 ? Math.round((correct / attempted) * 100) : 0;
    return { correct, wrong, attempted, accuracyPct, timeSpentSec };
  }, [days]);

  const startLabel = days[0]?.shortLabel ?? '';
  const endLabel = days[days.length - 1]?.shortLabel ?? '';
  const dateRangeLabel = `${startLabel} – ${endLabel}`;
  const dateRangeUpper = `LAST ${rangeDays} DAYS · ${startLabel.toUpperCase()} – ${endLabel.toUpperCase()}`;

  // SVG Ring geometry
  const ringRadius = 56;
  const ringCircumference = 2 * Math.PI * ringRadius;
  const ringOffset = ringCircumference * (1 - totals.accuracyPct / 100);

  // Day-by-day chart series
  const maxTimeSec = Math.max(0, ...days.map((d) => d.timeSpentSec));
  const useMinutesOnChart = maxTimeSec >= 120;
  const chartValues = days.map((d) => {
    if (selectedMetric === 'correct') return d.correct;
    if (selectedMetric === 'wrong') return d.wrong;
    if (selectedMetric === 'accuracy') return d.accuracy ?? 0;
    return useMinutesOnChart ? Math.round((d.timeSpentSec / 60) * 10) / 10 : d.timeSpentSec;
  });
  const chartMaxVal =
    selectedMetric === 'accuracy' ? 100 : Math.max(1, Math.ceil(Math.max(...chartValues)));
  const chartMaxLabel =
    selectedMetric === 'accuracy'
      ? '100%'
      : selectedMetric === 'time'
      ? `${chartMaxVal}${useMinutesOnChart ? 'm' : 's'}`
      : String(chartMaxVal);

  const svgW = 320;
  const svgH = 152;
  const padL = 32;
  const padR = 14;
  const padT = 14;
  const padB = 26;
  const plotW = svgW - padL - padR;
  const plotH = svgH - padT - padB;

  const chartPoints = days.map((day, idx) => {
    const val = chartValues[idx];
    const x = days.length === 1 ? padL + plotW / 2 : padL + (idx / (days.length - 1)) * plotW;
    const y = padT + plotH - (val / chartMaxVal) * plotH;
    return { x, y, day, val };
  });

  const polylinePoints = chartPoints.map((p) => `${p.x.toFixed(1)},${p.y.toFixed(1)}`).join(' ');
  const xLabelIndices =
    rangeDays === 7 ? [0, 2, 4, 6] : rangeDays === 14 ? [0, 4, 9, 13] : [0, 10, 20, 29];

  const chartTitles: Record<ProgressMetricKey, string> = {
    correct: 'Correct answers, day by day',
    wrong: 'Wrong answers, day by day',
    accuracy: 'Accuracy, day by day',
    time: 'Time spent, day by day',
  };

  const metricCards: {
    key: ProgressMetricKey;
    label: string;
    value: string;
    icon: React.ComponentType<{ className?: string }>;
    iconBoxClass: string;
  }[] = [
    {
      key: 'correct',
      label: 'Correct',
      value: String(totals.correct),
      icon: CheckCircle2,
      iconBoxClass: 'bg-emerald-500/15 text-emerald-500',
    },
    {
      key: 'wrong',
      label: 'Wrong',
      value: String(totals.wrong),
      icon: XCircle,
      iconBoxClass: 'bg-rose-500/15 text-rose-500',
    },
    {
      key: 'accuracy',
      label: 'Accuracy',
      value: `${totals.accuracyPct}%`,
      icon: Target,
      iconBoxClass: 'bg-indigo-500/15 text-indigo-500 dark:text-indigo-400',
    },
    {
      key: 'time',
      label: 'Time spent',
      value: formatTimeSpent(totals.timeSpentSec),
      icon: Clock,
      iconBoxClass: 'bg-sky-500/15 text-sky-500 dark:text-sky-400',
    },
  ];

  const reversedDays = [...days].reverse();

  return (
    <div className="space-y-4 pb-8">
      {/* Header */}
      <div className="flex items-center gap-3 pt-1">
        <button
          type="button"
          onClick={onBack}
          className="p-2 rounded-full hover:bg-slate-200/60 dark:hover:bg-white/10 transition-colors"
          aria-label="Back"
        >
          <ArrowLeft className="w-5 h-5" />
        </button>
        <h1 className="font-display text-lg font-bold">Dashboard</h1>
      </div>

      {/* Period Selector Row */}
      <div className="flex items-center justify-between gap-2">
        <h2 className="font-display text-sm font-bold text-slate-900 dark:text-white">
          Your progress
        </h2>
        <div className="inline-flex items-center p-1 rounded-xl bg-slate-100 dark:bg-[#121622] border border-slate-200 dark:border-white/10">
          {([7, 14, 30] as ProgressRangeDays[]).map((d) => {
            const active = rangeDays === d;
            return (
              <button
                key={d}
                type="button"
                onClick={() => setRangeDays(d)}
                className={`px-2.5 py-1 rounded-lg text-[11px] font-semibold transition-colors ${
                  active
                    ? 'bg-white dark:bg-[#1E2538] text-indigo-600 dark:text-indigo-300 shadow-sm'
                    : 'text-[#64748B] hover:text-slate-900 dark:hover:text-white'
                }`}
              >
                {d} days
              </button>
            );
          })}
        </div>
      </div>

      {/* Hero Accuracy Ring Card */}
      <div className="p-5 rounded-2xl bg-white dark:bg-[#121622] border border-slate-200 dark:border-white/10 flex flex-col items-center text-center space-y-3.5">
        <div className="relative w-[136px] h-[136px] flex items-center justify-center">
          <svg className="w-full h-full -rotate-90" viewBox="0 0 136 136">
            <circle
              cx="68"
              cy="68"
              r={ringRadius}
              fill="none"
              stroke="currentColor"
              strokeWidth="11"
              className="text-slate-200 dark:text-[#232938]"
            />
            {totals.attempted > 0 && (
              <circle
                cx="68"
                cy="68"
                r={ringRadius}
                fill="none"
                stroke="currentColor"
                strokeWidth="11"
                strokeLinecap="round"
                strokeDasharray={ringCircumference}
                strokeDashoffset={ringOffset}
                className="text-indigo-500 dark:text-indigo-400 transition-all duration-500"
              />
            )}
          </svg>
          <div className="absolute inset-0 flex flex-col items-center justify-center">
            <span className="font-mono text-2xl font-bold text-slate-900 dark:text-white">
              {totals.attempted > 0 ? `${totals.accuracyPct}%` : '—'}
            </span>
            <span className="text-[10px] font-semibold uppercase tracking-widest text-[#64748B] mt-0.5">
              ACCURACY
            </span>
          </div>
        </div>

        <div className="text-[11px] font-semibold uppercase tracking-wider text-indigo-600 dark:text-indigo-400">
          {dateRangeUpper}
        </div>

        {totals.attempted === 0 ? (
          <div className="space-y-1 max-w-[260px]">
            <h3 className="font-display font-bold text-base text-slate-900 dark:text-white">
              No practice in this period
            </h3>
            <p className="text-xs text-[#64748B] leading-relaxed">
              Solve a few questions and your progress will show up here.
            </p>
          </div>
        ) : (
          <div className="space-y-1 max-w-[280px]">
            <h3 className="font-display font-bold text-base text-slate-900 dark:text-white">
              {totals.attempted} questions solved
            </h3>
            <p className="text-xs text-[#64748B]">
              {totals.correct} correct · {totals.wrong} wrong · {formatTimeSpent(totals.timeSpentSec)} spent
            </p>
          </div>
        )}

        <div className="flex items-center gap-1.5 text-[11px] text-[#64748B] pt-0.5">
          <Info className="w-3.5 h-3.5 shrink-0" />
          <span>Updates live as you solve questions &amp; tests.</span>
        </div>
      </div>

      {/* Interactive 2x2 Metric Cards */}
      <div className="grid grid-cols-2 gap-2.5">
        {metricCards.map((card) => {
          const Icon = card.icon;
          const active = selectedMetric === card.key;
          return (
            <button
              key={card.key}
              type="button"
              onClick={() => setSelectedMetric(card.key)}
              className={`p-3.5 rounded-2xl border text-left flex items-center gap-3 transition-colors ${
                active
                  ? 'bg-indigo-50/50 dark:bg-indigo-500/[0.08] border-indigo-400 dark:border-indigo-400/70'
                  : 'bg-white dark:bg-[#121622] border-slate-200 dark:border-white/10 hover:border-slate-300 dark:hover:border-white/20'
              }`}
            >
              <div
                className={`w-9 h-9 rounded-xl flex items-center justify-center shrink-0 ${card.iconBoxClass}`}
              >
                <Icon className="w-4 h-4" />
              </div>
              <div className="min-w-0">
                <div
                  className={`text-xs font-medium ${
                    active ? 'text-indigo-600 dark:text-indigo-300' : 'text-[#64748B]'
                  }`}
                >
                  {card.label}
                </div>
                <div className="font-mono font-bold text-base text-slate-900 dark:text-white mt-0.5 truncate">
                  {card.value}
                </div>
              </div>
            </button>
          );
        })}
      </div>

      {/* Day-by-Day Chart / Table Card */}
      <div className="p-4 rounded-2xl bg-white dark:bg-[#121622] border border-slate-200 dark:border-white/10 space-y-3.5">
        <div className="flex items-start justify-between gap-2">
          <div>
            <h3 className="font-display font-bold text-sm text-slate-900 dark:text-white">
              {chartTitles[selectedMetric]}
            </h3>
            <p className="text-[11px] text-[#64748B] mt-0.5">{dateRangeLabel}</p>
          </div>

          <div className="inline-flex items-center p-0.5 rounded-xl bg-slate-100 dark:bg-[#0B0E17] border border-slate-200 dark:border-white/10 shrink-0">
            {(['chart', 'table'] as ProgressViewMode[]).map((mode) => {
              const active = viewMode === mode;
              return (
                <button
                  key={mode}
                  type="button"
                  onClick={() => setViewMode(mode)}
                  className={`px-2.5 py-1 rounded-lg text-[11px] font-semibold capitalize transition-colors ${
                    active
                      ? 'bg-white dark:bg-[#1E2538] text-indigo-600 dark:text-indigo-300 shadow-sm'
                      : 'text-[#64748B] hover:text-slate-900 dark:hover:text-white'
                  }`}
                >
                  {mode === 'chart' ? 'Chart' : 'Table'}
                </button>
              );
            })}
          </div>
        </div>

        {viewMode === 'chart' ? (
          <div className="w-full pt-1">
            <svg viewBox={`0 0 ${svgW} ${svgH}`} className="w-full h-auto overflow-visible">
              {/* Top & Bottom Gridlines */}
              <line
                x1={padL}
                y1={padT}
                x2={svgW - padR}
                y2={padT}
                stroke="currentColor"
                strokeWidth="1"
                className="text-slate-200 dark:text-white/10"
              />
              <line
                x1={padL}
                y1={padT + plotH}
                x2={svgW - padR}
                y2={padT + plotH}
                stroke="currentColor"
                strokeWidth="1"
                className="text-slate-200 dark:text-white/15"
              />

              {/* Y-Axis Labels */}
              <text
                x={padL - 6}
                y={padT + 4}
                textAnchor="end"
                className="fill-[#64748B] text-[9px] font-mono"
              >
                {chartMaxLabel}
              </text>
              <text
                x={padL - 6}
                y={padT + plotH + 3}
                textAnchor="end"
                className="fill-[#64748B] text-[9px] font-mono"
              >
                0
              </text>

              {/* Line Path */}
              <polyline
                fill="none"
                stroke="currentColor"
                strokeWidth="2"
                strokeLinejoin="round"
                strokeLinecap="round"
                points={polylinePoints}
                className="text-indigo-500 dark:text-indigo-400"
              />

              {/* Data Points */}
              {chartPoints.map((p) => (
                <circle
                  key={p.day.key}
                  cx={p.x}
                  cy={p.y}
                  r={rangeDays === 7 ? 3.5 : 2.5}
                  fill="currentColor"
                  className="text-indigo-500 dark:text-indigo-300"
                >
                  <title>{`${p.day.shortLabel}: ${p.val}`}</title>
                </circle>
              ))}

              {/* X-Axis Labels */}
              {xLabelIndices.map((idx) => {
                const pt = chartPoints[idx];
                if (!pt) return null;
                return (
                  <text
                    key={pt.day.key}
                    x={pt.x}
                    y={svgH - 6}
                    textAnchor={idx === 0 ? 'start' : idx === days.length - 1 ? 'end' : 'middle'}
                    className="fill-[#64748B] text-[9px] font-mono"
                  >
                    {pt.day.shortLabel}
                  </text>
                );
              })}
            </svg>
          </div>
        ) : (
          <div className="overflow-x-auto">
            <table className="w-full text-xs">
              <thead>
                <tr className="text-[10px] font-semibold uppercase tracking-wider text-[#64748B] border-b border-slate-200 dark:border-white/10">
                  <th className="py-2 text-left font-semibold">DATE</th>
                  {selectedMetric === 'time' ? (
                    <>
                      <th className="py-2 text-right font-semibold">TIME</th>
                      <th className="py-2 text-right font-semibold">CORRECT</th>
                      <th className="py-2 text-right font-semibold">ACCURACY</th>
                    </>
                  ) : (
                    <>
                      <th className="py-2 text-right font-semibold">CORRECT</th>
                      <th className="py-2 text-right font-semibold">WRONG</th>
                      <th className="py-2 text-right font-semibold">ACCURACY</th>
                    </>
                  )}
                </tr>
              </thead>
              <tbody className="divide-y divide-slate-100 dark:divide-white/5">
                {reversedDays.map((day) => (
                  <tr key={day.key} className="text-slate-800 dark:text-slate-200">
                    <td className="py-2.5 text-left font-medium">{day.tableLabel}</td>
                    {selectedMetric === 'time' ? (
                      <>
                        <td className="py-2.5 text-right font-mono">{formatTimeSpent(day.timeSpentSec)}</td>
                        <td className="py-2.5 text-right font-mono">{day.correct}</td>
                        <td className="py-2.5 text-right font-mono text-[#64748B]">
                          {day.accuracy !== null ? `${day.accuracy}%` : '—'}
                        </td>
                      </>
                    ) : (
                      <>
                        <td className="py-2.5 text-right font-mono">{day.correct}</td>
                        <td className="py-2.5 text-right font-mono">{day.wrong}</td>
                        <td className="py-2.5 text-right font-mono text-[#64748B]">
                          {day.accuracy !== null ? `${day.accuracy}%` : '—'}
                        </td>
                      </>
                    )}
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        )}
      </div>
    </div>
  );
};

/* ============================================================================
 * 5. BOOKMARKS VIEW (Organized by Subject, Chapter & Fully Interactive)
 * ============================================================================ */
export const BookmarksView: React.FC<{
  bookmarkedIds: string[];
  questions: Question[];
  bookmarkQuestions?: Record<string, Question>;
  bookmarkMeta?: Record<string, BookmarkMeta>;
  onPracticeBookmarks: (qs: Question[], initialIndex?: number) => void;
  onRemoveBookmark: (id: string) => void;
  onSetBookmarkTag?: (id: string, tag?: BookmarkTag) => void;
  onToggleMastered?: (id: string) => void;
  onClearAllBookmarks?: () => void;
  onBack: () => void;
}> = ({
  bookmarkedIds,
  questions,
  bookmarkQuestions = {},
  bookmarkMeta = {},
  onPracticeBookmarks,
  onRemoveBookmark,
  onSetBookmarkTag,
  onToggleMastered,
  onClearAllBookmarks,
  onBack,
}) => {
  const [selectedSubject, setSelectedSubject] = useState<string>('ALL');
  const [statusFilter, setStatusFilter] = useState<'ALL' | 'PENDING' | 'MASTERED'>('ALL');
  const [selectedTag, setSelectedTag] = useState<BookmarkTag | 'ALL'>('ALL');
  const [searchQuery, setSearchQuery] = useState<string>('');
  const [viewMode, setViewMode] = useState<'grouped' | 'list'>('grouped');
  const [expandedSolutions, setExpandedSolutions] = useState<Record<string, boolean>>({});
  const [dynamicQs, setDynamicQs] = useState<Record<string, Question>>({});

  // Auto-resolve any question IDs from dynamic chapter JSONs if not yet in memory
  useEffect(() => {
    const missingIds = bookmarkedIds.filter(
      (id) => !bookmarkQuestions[id] && !questions.some((q) => q.id === id) && !dynamicQs[id]
    );

    if (missingIds.length === 0) return;

    const chapterMap: Record<string, string[]> = {};
    missingIds.forEach((id) => {
      const m = id.match(/^((?:jee|neet)-[a-z0-9-]+)-q\d+/);
      if (m) {
        const chap = m[1];
        if (!chapterMap[chap]) chapterMap[chap] = [];
        chapterMap[chap].push(id);
      }
    });

    Object.entries(chapterMap).forEach(async ([chap, ids]) => {
      try {
        const res = await fetch(`/chapter_questions/${chap}.json`);
        if (res.ok) {
          const list: Question[] = await res.json();
          const found: Record<string, Question> = {};
          list.forEach((q) => {
            if (ids.includes(q.id)) {
              found[q.id] = q;
            }
          });
          if (Object.keys(found).length > 0) {
            setDynamicQs((prev) => ({ ...prev, ...found }));
          }
        }
      } catch {
        // Silently continue
      }
    });
  }, [bookmarkedIds, bookmarkQuestions, questions, dynamicQs]);

  // Full list of resolved bookmarked questions
  const allBookmarkedQuestions = useMemo(() => {
    const questionsMap = new Map<string, Question>();
    questions.forEach((q) => questionsMap.set(q.id, q));

    const list: Question[] = [];
    bookmarkedIds.forEach((id) => {
      if (bookmarkQuestions[id]) {
        list.push(bookmarkQuestions[id]);
      } else if (questionsMap.has(id)) {
        list.push(questionsMap.get(id)!);
      } else if (dynamicQs[id]) {
        list.push(dynamicQs[id]);
      }
    });
    return list;
  }, [bookmarkedIds, bookmarkQuestions, questions, dynamicQs]);

  // Subject breakdown for tabs
  const subjectList = useMemo(() => {
    const set = new Set<string>();
    allBookmarkedQuestions.forEach((q) => {
      if (q.subject) set.add(q.subject);
    });
    return Array.from(set);
  }, [allBookmarkedQuestions]);

  const subjectCounts = useMemo(() => {
    const counts: Record<string, number> = { ALL: allBookmarkedQuestions.length };
    allBookmarkedQuestions.forEach((q) => {
      counts[q.subject] = (counts[q.subject] || 0) + 1;
    });
    return counts;
  }, [allBookmarkedQuestions]);

  // Filtered list
  const filteredQuestions = useMemo(() => {
    let list = allBookmarkedQuestions;
    if (selectedSubject !== 'ALL') {
      list = list.filter((q) => q.subject === selectedSubject);
    }
    if (statusFilter === 'MASTERED') {
      list = list.filter((q) => !!bookmarkMeta[q.id]?.mastered);
    } else if (statusFilter === 'PENDING') {
      list = list.filter((q) => !bookmarkMeta[q.id]?.mastered);
    }
    if (selectedTag !== 'ALL') {
      list = list.filter((q) => bookmarkMeta[q.id]?.tag === selectedTag);
    }
    if (searchQuery.trim()) {
      const qLower = searchQuery.toLowerCase().trim();
      list = list.filter(
        (q) =>
          q.prompt.toLowerCase().includes(qLower) ||
          q.chapterName?.toLowerCase().includes(qLower) ||
          q.yearTag?.toLowerCase().includes(qLower)
      );
    }
    return list;
  }, [allBookmarkedQuestions, selectedSubject, statusFilter, selectedTag, bookmarkMeta, searchQuery]);

  // Grouped by chapter
  const groupedByChapter = useMemo(() => {
    const groups: { chapterName: string; subject: string; questions: Question[] }[] = [];
    const map = new Map<string, Question[]>();
    filteredQuestions.forEach((q) => {
      const chName = q.chapterName || 'General Practice Questions';
      if (!map.has(chName)) {
        map.set(chName, []);
      }
      map.get(chName)!.push(q);
    });

    map.forEach((qs, chapterName) => {
      groups.push({
        chapterName,
        subject: qs[0]?.subject || 'General',
        questions: qs,
      });
    });
    return groups;
  }, [filteredQuestions]);

  const toggleSolution = (id: string, e: React.MouseEvent) => {
    e.stopPropagation();
    setExpandedSolutions((prev) => ({ ...prev, [id]: !prev[id] }));
  };

  const getSubjectColor = (sub: string) => {
    switch (sub) {
      case 'Physics':
        return 'bg-sky-500/10 text-sky-400 border-sky-500/25';
      case 'Chemistry':
        return 'bg-emerald-500/10 text-emerald-400 border-emerald-500/25';
      case 'Mathematics':
        return 'bg-violet-500/10 text-violet-400 border-violet-500/25';
      case 'Biology':
      case 'Botany':
      case 'Zoology':
        return 'bg-amber-500/10 text-amber-400 border-amber-500/25';
      default:
        return 'bg-slate-500/10 text-slate-400 border-slate-500/25';
    }
  };

  return (
    <div className="space-y-4 pb-12">
      {/* Top Header */}
      <div className="flex items-center justify-between pt-1">
        <div className="flex items-center gap-3">
          <button
            type="button"
            onClick={onBack}
            className="p-2 rounded-full hover:bg-slate-200/60 dark:hover:bg-white/10 transition-colors"
            aria-label="Back"
          >
            <ArrowLeft className="w-5 h-5" />
          </button>
          <div>
            <h1 className="font-display text-lg font-bold flex items-center gap-2">
              <Bookmark className="w-5 h-5 text-amber-500 fill-amber-500" />
              <span>Bookmark Questions</span>
            </h1>
          </div>
        </div>
      </div>

      {allBookmarkedQuestions.length === 0 ? (
        <div className="py-20 text-center space-y-3">
          <div className="w-16 h-16 rounded-2xl bg-amber-500/10 flex items-center justify-center mx-auto text-amber-500">
            <Bookmark className="w-8 h-8 fill-amber-500/30" />
          </div>
          <h2 className="font-display font-bold text-base">No Bookmarked Questions Yet</h2>
        </div>
      ) : (
        <>
          {/* Subject Filter Pills */}
          <div className="flex items-center gap-1.5 overflow-x-auto pb-1 scrollbar-none">
            <button
              type="button"
              onClick={() => setSelectedSubject('ALL')}
              className={`px-3 py-1.5 rounded-xl text-xs font-bold transition-all shrink-0 ${
                selectedSubject === 'ALL'
                  ? 'bg-amber-500 text-black shadow-sm'
                  : 'bg-white dark:bg-[#14181F] text-[#64748B] border border-[#E5E7EB] dark:border-[#222834] hover:text-white'
              }`}
            >
              All ({subjectCounts['ALL'] || 0})
            </button>
            {subjectList.map((sub) => (
              <button
                key={sub}
                type="button"
                onClick={() => setSelectedSubject(sub)}
                className={`px-3 py-1.5 rounded-xl text-xs font-bold transition-all shrink-0 ${
                  selectedSubject === sub
                    ? 'bg-amber-500 text-black shadow-sm'
                    : 'bg-white dark:bg-[#14181F] text-[#64748B] border border-[#E5E7EB] dark:border-[#222834] hover:text-white'
                }`}
              >
                {sub} ({subjectCounts[sub] || 0})
              </button>
            ))}
          </div>

          {/* Status & Tag Filter Strip */}
          <div className="flex items-center gap-1.5 overflow-x-auto pb-1 scrollbar-none">
            {(['ALL', 'PENDING', 'MASTERED'] as const).map((st) => {
              const label = st === 'ALL' ? 'All Status' : st === 'PENDING' ? 'To Revise' : 'Mastered';
              const active = statusFilter === st;
              return (
                <button
                  key={st}
                  type="button"
                  onClick={() => setStatusFilter(st)}
                  className={`px-2.5 py-1 rounded-lg text-[11px] font-semibold transition-all shrink-0 border ${
                    active
                      ? st === 'MASTERED'
                        ? 'bg-emerald-500/15 border-emerald-500/40 text-emerald-500'
                        : 'bg-slate-900 dark:bg-white text-white dark:text-black border-transparent'
                      : 'bg-white dark:bg-[#14181F] text-[#64748B] border-[#E5E7EB] dark:border-[#222834] hover:text-white'
                  }`}
                >
                  {label}
                </button>
              );
            })}
            <span className="h-4 w-px bg-slate-200 dark:bg-white/10 shrink-0 mx-0.5" />
            {(['Tricky', 'Formula', 'Must Revise', 'Silly Trap'] as BookmarkTag[]).map((tg) => {
              const active = selectedTag === tg;
              return (
                <button
                  key={tg}
                  type="button"
                  onClick={() => setSelectedTag(active ? 'ALL' : tg)}
                  className={`px-2.5 py-1 rounded-lg text-[11px] font-semibold inline-flex items-center gap-1 transition-all shrink-0 border ${
                    active
                      ? 'bg-amber-500/20 border-amber-500/40 text-amber-500'
                      : 'bg-white dark:bg-[#14181F] text-[#64748B] border-[#E5E7EB] dark:border-[#222834] hover:text-white'
                  }`}
                >
                  <Tag className="w-3 h-3" />
                  <span>{tg}</span>
                </button>
              );
            })}
          </div>

          {/* Search Bar & View Mode Toggle */}
          <div className="flex items-center gap-2">
            <div className="relative flex-1">
              <Search className="w-4 h-4 text-[#64748B] absolute left-3 top-1/2 -translate-y-1/2" />
              <input
                type="text"
                value={searchQuery}
                onChange={(e) => setSearchQuery(e.target.value)}
                placeholder="Search question or chapter..."
                className="w-full pl-9 pr-8 py-2 rounded-xl text-xs bg-white dark:bg-[#14181F] border border-[#E5E7EB] dark:border-[#222834] focus:outline-none focus:border-amber-500 transition-colors"
              />
              {searchQuery && (
                <button
                  type="button"
                  onClick={() => setSearchQuery('')}
                  className="absolute right-2.5 top-1/2 -translate-y-1/2 text-[#64748B] hover:text-white"
                >
                  <X className="w-3.5 h-3.5" />
                </button>
              )}
            </div>

            {/* View Mode Toggle: Grouped by Chapter vs Flat List */}
            <div className="flex items-center p-0.5 rounded-xl bg-white dark:bg-[#14181F] border border-[#E5E7EB] dark:border-[#222834] shrink-0">
              <button
                type="button"
                onClick={() => setViewMode('grouped')}
                title="Group by Chapter"
                className={`p-1.5 rounded-lg text-xs transition-all ${
                  viewMode === 'grouped'
                    ? 'bg-amber-500/20 text-amber-400 font-bold'
                    : 'text-[#64748B] hover:text-white'
                }`}
              >
                <Layers className="w-4 h-4" />
              </button>
              <button
                type="button"
                onClick={() => setViewMode('list')}
                title="List View"
                className={`p-1.5 rounded-lg text-xs transition-all ${
                  viewMode === 'list'
                    ? 'bg-amber-500/20 text-amber-400 font-bold'
                    : 'text-[#64748B] hover:text-white'
                }`}
              >
                <BookOpen className="w-4 h-4" />
              </button>
            </div>
          </div>

          {filteredQuestions.length === 0 ? (
            <div className="py-12 text-center space-y-2">
              <p className="text-xs text-[#64748B]">Is filter ya search ke according koi bookmark nahi mila.</p>
              <button
                type="button"
                onClick={() => {
                  setSelectedSubject('ALL');
                  setStatusFilter('ALL');
                  setSelectedTag('ALL');
                  setSearchQuery('');
                }}
                className="text-xs text-amber-500 font-bold hover:underline"
              >
                Reset Filter
              </button>
            </div>
          ) : viewMode === 'grouped' ? (
            /* ================= Grouped by Chapter ================= */
            <div className="space-y-4">
              {groupedByChapter.map((group) => (
                <div
                  key={group.chapterName}
                  className="rounded-2xl border border-slate-200 dark:border-white/10 bg-white/50 dark:bg-[#0A0C10]/60 p-3.5 space-y-3"
                >
                  {/* Chapter Header */}
                  <div className="flex items-center justify-between border-b border-slate-200/60 dark:border-white/5 pb-2.5">
                    <div className="flex items-center gap-2">
                      <Folder className="w-4 h-4 text-amber-500" />
                      <h3 className="font-display font-bold text-xs text-[#0F172A] dark:text-white">
                        {group.chapterName}
                      </h3>
                    </div>

                    <button
                      type="button"
                      onClick={() => onPracticeBookmarks(group.questions)}
                      className="px-2.5 py-1 rounded-lg bg-amber-500/15 border border-amber-500/30 text-amber-500 hover:bg-amber-500 hover:text-black text-[11px] font-bold inline-flex items-center gap-1 transition-all active:scale-95"
                    >
                      <Play className="w-3 h-3 fill-current" />
                      <span>Practice ({group.questions.length})</span>
                    </button>
                  </div>

                  {/* Chapter Questions List */}
                  <div className="space-y-2.5">
                    {group.questions.map((q, idx) => (
                      <BookmarkQuestionCard
                        key={q.id}
                        q={q}
                        idx={idx}
                        subjectColor={getSubjectColor(q.subject)}
                        meta={bookmarkMeta[q.id]}
                        isExpanded={!!expandedSolutions[q.id]}
                        onToggleSolution={(e) => toggleSolution(q.id, e)}
                        onSetTag={(tag) => onSetBookmarkTag?.(q.id, tag)}
                        onToggleMastered={() => onToggleMastered?.(q.id)}
                        onPracticeSingle={() => onPracticeBookmarks([q], 0)}
                        onRemove={() => onRemoveBookmark(q.id)}
                      />
                    ))}
                  </div>
                </div>
              ))}
            </div>
          ) : (
            /* ================= Flat List View ================= */
            <div className="space-y-2.5">
              {filteredQuestions.map((q, idx) => (
                <BookmarkQuestionCard
                  key={q.id}
                  q={q}
                  idx={idx}
                  subjectColor={getSubjectColor(q.subject)}
                  meta={bookmarkMeta[q.id]}
                  isExpanded={!!expandedSolutions[q.id]}
                  onToggleSolution={(e) => toggleSolution(q.id, e)}
                  onSetTag={(tag) => onSetBookmarkTag?.(q.id, tag)}
                  onToggleMastered={() => onToggleMastered?.(q.id)}
                  onPracticeSingle={() => onPracticeBookmarks(filteredQuestions, idx)}
                  onRemove={() => onRemoveBookmark(q.id)}
                />
              ))}
            </div>
          )}
        </>
      )}
    </div>
  );
};

const BOOKMARK_TAGS: { label: BookmarkTag; activeClass: string }[] = [
  { label: 'Tricky', activeClass: 'bg-violet-500/15 border-violet-500/40 text-violet-500' },
  { label: 'Formula', activeClass: 'bg-sky-500/15 border-sky-500/40 text-sky-500' },
  { label: 'Must Revise', activeClass: 'bg-amber-500/15 border-amber-500/40 text-amber-500' },
  { label: 'Silly Trap', activeClass: 'bg-rose-500/15 border-rose-500/40 text-rose-500' },
];

/* Sub-component: Individual Question Card in Bookmarks */
const BookmarkQuestionCard: React.FC<{
  q: Question;
  idx: number;
  subjectColor: string;
  meta?: BookmarkMeta;
  isExpanded: boolean;
  onToggleSolution: (e: React.MouseEvent) => void;
  onSetTag: (tag?: BookmarkTag) => void;
  onToggleMastered: () => void;
  onPracticeSingle: () => void;
  onRemove: () => void;
}> = ({
  q,
  subjectColor,
  meta,
  isExpanded,
  onToggleSolution,
  onSetTag,
  onToggleMastered,
  onPracticeSingle,
  onRemove,
}) => {
  const [pickedOption, setPickedOption] = useState<number | null>(null);
  const isMastered = !!meta?.mastered;
  const isRevealed = isExpanded || pickedOption !== null;

  const handleToggleReveal = (e: React.MouseEvent) => {
    if (isExpanded) {
      setPickedOption(null);
    }
    onToggleSolution(e);
  };

  return (
    <div
      className={`p-4 rounded-2xl bg-white dark:bg-[#0E121A] border space-y-3 transition-colors shadow-sm ${
        isMastered
          ? 'border-slate-200 dark:border-white/10 border-l-4 border-l-emerald-500'
          : 'border-slate-200 dark:border-white/10 hover:border-amber-500/50'
      }`}
    >
      {/* Top Badges */}
      <div className="flex items-center justify-between text-[11px] gap-2 flex-wrap">
        <div className="flex items-center gap-1.5 flex-wrap">
          <span className={`px-2 py-0.5 rounded-md font-bold text-[10px] border ${subjectColor}`}>
            {q.subject}
          </span>
          {q.yearTag && (
            <span className="px-2 py-0.5 rounded-md bg-slate-100 dark:bg-white/5 text-[#64748B] dark:text-[#94A3B8] font-mono text-[10px]">
              {q.yearTag}
            </span>
          )}
          <span className="px-1.5 py-0.5 rounded-md bg-slate-100 dark:bg-white/5 text-[#64748B] text-[10px] font-mono">
            {q.format}
          </span>
          {isMastered && (
            <span className="px-2 py-0.5 rounded-md bg-emerald-500/15 border border-emerald-500/30 text-emerald-500 text-[10px] font-bold inline-flex items-center gap-1">
              <CheckCircle2 className="w-3 h-3" />
              <span>Mastered</span>
            </span>
          )}
        </div>

        <button
          type="button"
          onClick={(e) => {
            e.stopPropagation();
            onRemove();
          }}
          className="p-1.5 rounded-lg bg-amber-500/10 hover:bg-amber-500/20 text-amber-500 transition-colors"
          title="Remove Bookmark"
          aria-label="Remove Bookmark"
        >
          <Bookmark className="w-4 h-4 fill-amber-500 text-amber-500" />
        </button>
      </div>

      {/* Prompt */}
      <div className="text-xs leading-relaxed text-[#0F172A] dark:text-[#F8FAFC]">
        <MathText text={q.prompt} />
      </div>

      {/* Prompt Image if present */}
      {q.promptImage && (
        <div className="rounded-xl overflow-hidden border border-slate-200 dark:border-white/10 max-w-sm">
          <img src={q.promptImage} alt="Question Diagram" className="w-full h-auto object-contain" />
        </div>
      )}

      {/* Options Preview for MCQs (Interactive Self-Test, Hidden Answer Until Revealed) */}
      {q.options && q.options.length > 0 && (
        <div className="grid grid-cols-1 sm:grid-cols-2 gap-1.5 pt-1">
          {q.options.map((opt, optIdx) => {
            const isCorrect = q.correctIndex === optIdx;
            const isWrongPick = isRevealed && pickedOption === optIdx && !isCorrect;
            const showCorrect = isRevealed && isCorrect;
            return (
              <button
                key={optIdx}
                type="button"
                onClick={(e) => {
                  e.stopPropagation();
                  setPickedOption(optIdx);
                }}
                className={`p-2 rounded-xl text-[11px] flex items-center gap-2 border text-left transition-all ${
                  showCorrect
                    ? 'bg-emerald-500/10 border-emerald-500/40 text-emerald-600 dark:text-emerald-400 font-medium'
                    : isWrongPick
                    ? 'bg-rose-500/10 border-rose-500/40 text-rose-500 font-medium'
                    : 'bg-slate-50 dark:bg-white/[0.02] border-slate-200/60 dark:border-white/5 text-[#334155] dark:text-[#CBD5E1] hover:border-amber-500/40'
                }`}
              >
                <span
                  className={`w-4 h-4 rounded-full flex items-center justify-center text-[9px] font-bold shrink-0 ${
                    showCorrect
                      ? 'bg-emerald-500 text-black'
                      : isWrongPick
                      ? 'bg-rose-500 text-white'
                      : 'bg-slate-200 dark:bg-white/10 text-[#64748B]'
                  }`}
                >
                  {['A', 'B', 'C', 'D'][optIdx] || optIdx + 1}
                </span>
                <span className="truncate">
                  <MathText text={opt} />
                </span>
                {showCorrect && <Check className="w-3 h-3 text-emerald-500 ml-auto shrink-0" />}
                {isWrongPick && <X className="w-3 h-3 text-rose-500 ml-auto shrink-0" />}
              </button>
            );
          })}
        </div>
      )}

      {/* Numerical Answer Badge (Revealed only when unlocked) */}
      {q.format === 'Numerical' && q.numericalAnswer !== undefined && isRevealed && (
        <div className="inline-flex items-center gap-1.5 px-2.5 py-1 rounded-lg bg-emerald-500/10 border border-emerald-500/30 text-emerald-500 text-[11px] font-mono font-bold">
          <Check className="w-3.5 h-3.5" />
          <span>Correct Answer: {q.numericalAnswer}</span>
        </div>
      )}

      {/* Why Bookmarked? Tag Strip */}
      <div className="flex items-center gap-1.5 flex-wrap pt-0.5">
        <span className="text-[10px] font-semibold text-[#64748B] inline-flex items-center gap-1 mr-0.5">
          <Tag className="w-3 h-3" />
          <span>Tag:</span>
        </span>
        {BOOKMARK_TAGS.map(({ label, activeClass }) => {
          const isActive = meta?.tag === label;
          return (
            <button
              key={label}
              type="button"
              onClick={(e) => {
                e.stopPropagation();
                onSetTag(isActive ? undefined : label);
              }}
              className={`px-2 py-0.5 rounded-md text-[10px] font-semibold border transition-all ${
                isActive
                  ? activeClass
                  : 'bg-slate-50 dark:bg-white/[0.03] border-slate-200/70 dark:border-white/10 text-[#64748B] hover:border-amber-500/40'
              }`}
            >
              {label}
            </button>
          );
        })}
      </div>

      {/* Solution Accordion & Action Footer */}
      <div className="pt-2 border-t border-slate-200/60 dark:border-white/5 flex items-center justify-between gap-2 flex-wrap">
        <button
          type="button"
          onClick={handleToggleReveal}
          className="text-[11px] font-bold text-amber-500 hover:text-amber-400 inline-flex items-center gap-1.5 transition-colors"
        >
          {isExpanded ? (
            <>
              <EyeOff className="w-3.5 h-3.5" />
              <span>Hide Answer & Solution</span>
              <ChevronUp className="w-3.5 h-3.5" />
            </>
          ) : (
            <>
              <Eye className="w-3.5 h-3.5" />
              <span>Show Answer & Solution</span>
              <ChevronDown className="w-3.5 h-3.5" />
            </>
          )}
        </button>

        <div className="flex items-center gap-1.5">
          <button
            type="button"
            onClick={(e) => {
              e.stopPropagation();
              onToggleMastered();
            }}
            className={`px-2.5 py-1 rounded-xl text-[11px] font-bold inline-flex items-center gap-1 border transition-all active:scale-95 ${
              isMastered
                ? 'bg-emerald-500/15 border-emerald-500/40 text-emerald-500'
                : 'bg-transparent border-slate-200 dark:border-white/15 text-[#64748B] hover:text-emerald-500 hover:border-emerald-500/40'
            }`}
          >
            <CheckCircle2 className={`w-3.5 h-3.5 ${isMastered ? 'fill-emerald-500/20' : ''}`} />
            <span>{isMastered ? 'Mastered' : 'Mark Mastered'}</span>
          </button>

          <button
            type="button"
            onClick={(e) => {
              e.stopPropagation();
              onPracticeSingle();
            }}
            className="px-3 py-1 rounded-xl bg-slate-100 dark:bg-white/10 hover:bg-emerald-500 hover:text-black text-xs font-bold inline-flex items-center gap-1 transition-all active:scale-95"
          >
            <Play className="w-3 h-3 fill-current" />
            <span>Practice Now</span>
          </button>
        </div>
      </div>

      {/* Expanded Solution Drawer */}
      {isExpanded && (
        <div className="mt-3 p-3.5 rounded-xl bg-slate-50 dark:bg-[#14181F] border border-amber-500/20 space-y-3 text-xs">
          {/* Solution Steps */}
          {q.solutionSteps && q.solutionSteps.length > 0 && (
            <div className="space-y-1.5">
              <div className="font-bold text-[11px] text-amber-500 flex items-center gap-1">
                <CheckCircle2 className="w-3.5 h-3.5" />
                <span>Step-by-Step Solution:</span>
              </div>
              <div className="space-y-2.5 pt-0.5">
                {q.solutionSteps.map((s, sIdx) => (
                  <div key={sIdx} className="flex items-start gap-2.5">
                    <span className="w-5 h-5 rounded-md bg-amber-500/15 text-amber-600 dark:text-amber-400 font-mono text-[11px] font-bold flex items-center justify-center shrink-0 mt-0.5">
                      {sIdx + 1}
                    </span>
                    <div className="flex-1 text-xs leading-[1.65] text-[#334155] dark:text-[#CBD5E1]">
                      <MathText text={s} />
                    </div>
                  </div>
                ))}
              </div>
            </div>
          )}

          {/* Hinglish Mentor Note */}
          {q.hinglishMentorNote && (
            <div className="p-2.5 rounded-lg bg-sky-500/10 border border-sky-500/20 text-[11px] text-sky-400 space-y-1">
              <div className="font-bold flex items-center gap-1">
                <span>💡 Bade Bhai Mentor Note:</span>
              </div>
              <p className="leading-relaxed text-[#0F172A] dark:text-sky-200">
                {q.hinglishMentorNote}
              </p>
            </div>
          )}

          {/* Shortcut Trick */}
          {q.shortcutTrick && (
            <div className="p-2.5 rounded-lg bg-amber-500/10 border border-amber-500/25 text-[11px] text-amber-400 flex items-start gap-1.5">
              <Lightbulb className="w-4 h-4 shrink-0 text-amber-400 mt-0.5" />
              <div>
                <span className="font-bold">Shortcut Trick: </span>
                <span className="text-[#0F172A] dark:text-amber-200">{q.shortcutTrick}</span>
              </div>
            </div>
          )}
        </div>
      )}
    </div>
  );
};

/* ============================================================================
 * 6. SETTINGS VIEW (Screenshots 39–40)
 * ============================================================================ */
export const SettingsView: React.FC<{
  theme: 'light' | 'dark';
  settings: AppSettings;
  onToggleTheme: () => void;
  onUpdateSettings: (updates: Partial<AppSettings>) => void;
  onDeleteAllData?: () => Promise<void> | void;
  onShowToast?: (msg: string) => void;
  onBack: () => void;
}> = ({
  theme,
  settings,
  onToggleTheme,
  onUpdateSettings,
  onDeleteAllData,
  onShowToast,
  onBack,
}) => {
  const [confirmDeleteOpen, setConfirmDeleteOpen] = useState(false);
  const [deletingData, setDeletingData] = useState(false);

  useBackHandler(
    true,
    () => {
      if (confirmDeleteOpen) {
        setConfirmDeleteOpen(false);
        return true;
      }
      onBack();
      return true;
    },
    20
  );

  const handleConfirmDelete = async () => {
    if (deletingData) return;
    setDeletingData(true);
    try {
      await onDeleteAllData?.();
    } finally {
      setDeletingData(false);
      setConfirmDeleteOpen(false);
    }
  };
  const handleToggleNotification = async () => {
    const next = !settings.dailyReminderNotif;
    if (!next) {
      onUpdateSettings({ dailyReminderNotif: false });
      onShowToast?.('Study reminders turned off');
      return;
    }

    if (typeof window !== 'undefined' && 'Notification' in window) {
      if (Notification.permission === 'granted') {
        onUpdateSettings({ dailyReminderNotif: true });
        onShowToast?.('Study reminders enabled!');
      } else if (Notification.permission === 'denied') {
        onUpdateSettings({ dailyReminderNotif: false });
        onShowToast?.('Browser notifications are blocked in site settings');
      } else {
        try {
          const perm = await Notification.requestPermission();
          if (perm === 'granted') {
            onUpdateSettings({ dailyReminderNotif: true });
            onShowToast?.('Study reminders enabled!');
          } else {
            onUpdateSettings({ dailyReminderNotif: false });
            onShowToast?.('Notification permission not granted');
          }
        } catch {
          onUpdateSettings({ dailyReminderNotif: false });
          onShowToast?.('Could not enable notifications on this device');
        }
      }
    } else {
      onUpdateSettings({ dailyReminderNotif: true });
      onShowToast?.('In-app study reminder preference saved');
    }
  };

  return (
    <div className="space-y-4 pb-8">
      <div className="flex items-center gap-3 pt-1">
        <button
          type="button"
          onClick={onBack}
          className="p-2 rounded-full hover:bg-slate-200/60 dark:hover:bg-white/10 transition-colors"
          aria-label="Back"
        >
          <ArrowLeft className="w-5 h-5" />
        </button>
        <h1 className="font-display text-lg font-bold text-[#0F172A] dark:text-white">Settings</h1>
      </div>

      {/* App Card */}
      <section className="rounded-[20px] bg-white dark:bg-[#0D1017] border border-slate-200/85 dark:border-white/[0.09] shadow-[0_2px_10px_-2px_rgba(15,23,42,0.06)] dark:shadow-[inset_0_1px_0_rgba(255,255,255,0.06),0_6px_20px_-6px_rgba(0,0,0,0.75)] p-4 space-y-4">
        <div className="text-[11px] font-bold text-[#64748B] uppercase tracking-wider">App</div>

        <div className="flex items-center justify-between gap-3">
          <div className="flex items-center gap-2.5 min-w-0">
            {theme === 'dark' ? (
              <Moon className="w-4 h-4 text-sky-400 shrink-0" />
            ) : (
              <Sun className="w-4 h-4 text-amber-500 shrink-0" />
            )}
            <div className="min-w-0">
              <div className="text-sm font-semibold text-[#0F172A] dark:text-white">Theme</div>
              <div className="text-xs text-[#64748B]">
                {theme === 'dark' ? 'Dark (AMOLED)' : 'Light'}
              </div>
            </div>
          </div>
          <button
            type="button"
            onClick={onToggleTheme}
            className="px-3.5 py-1.5 rounded-xl bg-slate-100 hover:bg-slate-200/80 dark:bg-white/[0.08] dark:hover:bg-white/[0.14] text-xs font-bold text-[#0F172A] dark:text-white transition-colors shrink-0"
          >
            Switch
          </button>
        </div>
      </section>

      {/* Practice & Exam Card */}
      <section className="rounded-[20px] bg-white dark:bg-[#0D1017] border border-slate-200/85 dark:border-white/[0.09] shadow-[0_2px_10px_-2px_rgba(15,23,42,0.06)] dark:shadow-[inset_0_1px_0_rgba(255,255,255,0.06),0_6px_20px_-6px_rgba(0,0,0,0.75)] p-4 space-y-4">
        <div className="text-[11px] font-bold text-[#64748B] uppercase tracking-wider">
          Practice &amp; Exam
        </div>

        <div className="space-y-2">
          <div className="text-sm font-semibold text-[#0F172A] dark:text-white">
            Chapter Question Order
          </div>
          <div className="grid grid-cols-3 gap-1.5 p-1 rounded-xl bg-slate-100 dark:bg-white/[0.06] border border-slate-200/70 dark:border-white/[0.08]">
            {(
              [
                { id: 'newest', label: 'New → Old' },
                { id: 'oldest', label: 'Old → New' },
                { id: 'shuffled', label: 'Shuffled' },
              ] as const
            ).map((opt) => {
              const active = settings.questionOrder === opt.id;
              return (
                <button
                  key={opt.id}
                  type="button"
                  onClick={() => {
                    onUpdateSettings({ questionOrder: opt.id });
                    onShowToast?.(`Question order: ${opt.label}`);
                  }}
                  className={`py-1.5 px-2 rounded-lg text-[11px] font-bold transition-all ${
                    active
                      ? 'bg-white dark:bg-white text-[#0F172A] shadow-sm'
                      : 'text-[#64748B] dark:text-slate-400'
                  }`}
                >
                  {opt.label}
                </button>
              );
            })}
          </div>
        </div>

        <div className="border-t border-slate-100 dark:border-white/[0.06] pt-3.5 flex items-center justify-between gap-3">
          <div className="text-sm font-semibold text-[#0F172A] dark:text-white">
            Test Time Format
          </div>
          <div className="inline-flex p-1 rounded-xl bg-slate-100 dark:bg-white/[0.06] border border-slate-200/70 dark:border-white/[0.08]">
            {(
              [
                { id: 'hms', label: 'HH:MM:SS' },
                { id: 'ms', label: 'MM:SS' },
              ] as const
            ).map((opt) => {
              const active = settings.timeFormat === opt.id;
              return (
                <button
                  key={opt.id}
                  type="button"
                  onClick={() => {
                    onUpdateSettings({ timeFormat: opt.id });
                    onShowToast?.(`Timer format: ${opt.label}`);
                  }}
                  className={`px-2.5 py-1 rounded-lg text-[11px] font-bold transition-all ${
                    active
                      ? 'bg-white dark:bg-white text-[#0F172A] shadow-sm'
                      : 'text-[#64748B] dark:text-slate-400'
                  }`}
                >
                  {opt.label}
                </button>
              );
            })}
          </div>
        </div>
      </section>

      {/* Smart Controls Card */}
      <section className="rounded-[20px] bg-white dark:bg-[#0D1017] border border-slate-200/85 dark:border-white/[0.09] shadow-[0_2px_10px_-2px_rgba(15,23,42,0.06)] dark:shadow-[inset_0_1px_0_rgba(255,255,255,0.06),0_6px_20px_-6px_rgba(0,0,0,0.75)] p-4 space-y-4">
        <div className="text-[11px] font-bold text-[#64748B] uppercase tracking-wider">
          Controls &amp; Feedback
        </div>

        <div className="divide-y divide-slate-100 dark:divide-white/[0.06] space-y-3.5">
          {[
            {
              label: 'Vibration on Wrong Answer',
              sub: 'Haptic pulse if your answer is wrong',
              val: settings.vibrationOnWrong,
              toggle: () => {
                const next = !settings.vibrationOnWrong;
                if (next && typeof navigator !== 'undefined' && typeof navigator.vibrate === 'function') {
                  navigator.vibrate(40);
                }
                onUpdateSettings({ vibrationOnWrong: next });
                onShowToast?.(`Wrong-answer vibration ${next ? 'ON' : 'OFF'}`);
              },
            },
            {
              label: 'Predicted Percentile & Rank',
              sub: 'Show estimated AIR and percentile in test results',
              val: settings.showPredictedPercentile,
              toggle: () => {
                const next = !settings.showPredictedPercentile;
                onUpdateSettings({ showPredictedPercentile: next });
                onShowToast?.(`Rank & percentile predictor ${next ? 'shown' : 'hidden'}`);
              },
            },
            {
              label: 'Study Reminders',
              sub: 'Browser notification permission for daily reminders',
              val: settings.dailyReminderNotif,
              toggle: handleToggleNotification,
            },
          ].map((item, idx) => (
            <div
              key={item.label}
              className={`flex items-center justify-between gap-4 ${idx > 0 ? 'pt-3.5' : ''}`}
            >
              <div className="min-w-0">
                <div className="text-sm font-semibold text-[#0F172A] dark:text-white">
                  {item.label}
                </div>
                <div className="text-xs text-[#64748B] mt-0.5">{item.sub}</div>
              </div>
              <button
                type="button"
                role="switch"
                aria-checked={item.val}
                aria-label={item.label}
                onClick={item.toggle}
                className={`w-11 h-6 rounded-full p-0.5 transition-colors shrink-0 ${
                  item.val ? 'bg-indigo-600' : 'bg-slate-300 dark:bg-slate-600'
                }`}
              >
                <div
                  className={`w-5 h-5 rounded-full bg-white shadow-sm transition-transform ${
                    item.val ? 'translate-x-5' : 'translate-x-0'
                  }`}
                />
              </button>
            </div>
          ))}
        </div>
      </section>

      {/* Data & Privacy (Permanent Deletion) */}
      {onDeleteAllData && (
        <section className="rounded-[20px] bg-white dark:bg-[#0D1017] border border-rose-200/80 dark:border-rose-500/25 shadow-[0_2px_10px_-2px_rgba(15,23,42,0.06)] dark:shadow-[inset_0_1px_0_rgba(255,255,255,0.06),0_6px_20px_-6px_rgba(0,0,0,0.75)] p-4 space-y-3">
          <div className="text-[11px] font-bold text-rose-600 dark:text-rose-400 uppercase tracking-wider">
            Data &amp; Privacy
          </div>
          <div className="flex items-center justify-between gap-3">
            <div className="min-w-0">
              <div className="text-sm font-semibold text-[#0F172A] dark:text-white">
                Delete All Data
              </div>
              <div className="text-xs text-[#64748B] mt-0.5">
                Permanently erase your account, solved PYQs, test history, bookmarks &amp; settings
              </div>
            </div>
            <button
              type="button"
              onClick={() => setConfirmDeleteOpen(true)}
              className="inline-flex items-center gap-1.5 px-3.5 py-2 rounded-xl bg-rose-50 hover:bg-rose-100 dark:bg-rose-500/15 dark:hover:bg-rose-500/25 border border-rose-200 dark:border-rose-500/30 text-xs font-bold text-rose-600 dark:text-rose-400 transition-colors shrink-0"
            >
              <Trash2 className="w-3.5 h-3.5" />
              <span>Delete Data</span>
            </button>
          </div>
        </section>
      )}

      {/* Permanent Delete Confirmation Modal */}
      {confirmDeleteOpen && (
        <div className="fixed inset-0 z-50 bg-black/75 backdrop-blur-sm flex items-center justify-center p-4">
          <div className="w-full max-w-sm rounded-2xl bg-white dark:bg-[#151820] border border-slate-200 dark:border-[#2C313D] p-5 space-y-4 shadow-2xl">
            <div className="flex items-start gap-3">
              <div className="w-10 h-10 rounded-xl bg-rose-100 dark:bg-rose-500/20 text-rose-600 dark:text-rose-400 flex items-center justify-center shrink-0">
                <AlertTriangle className="w-5 h-5" />
              </div>
              <div className="min-w-0">
                <h2 className="font-display font-bold text-base text-[#0F172A] dark:text-white">
                  Delete all app data?
                </h2>
                <p className="text-xs text-[#64748B] dark:text-slate-300 mt-1 leading-relaxed">
                  Are you sure you want to permanently delete all your RankPulse data? This will erase your saved account, consent record, solved PYQs, mock test history, bookmarks, mistakes, AI study plan, and settings. This action cannot be undone.
                </p>
              </div>
            </div>

            <div className="grid grid-cols-2 gap-2.5 pt-1">
              <button
                type="button"
                disabled={deletingData}
                onClick={() => setConfirmDeleteOpen(false)}
                className="h-10 rounded-xl bg-slate-100 hover:bg-slate-200 dark:bg-white/[0.08] dark:hover:bg-white/[0.14] text-xs font-bold text-[#0F172A] dark:text-white transition-colors disabled:opacity-50"
              >
                Cancel
              </button>
              <button
                type="button"
                disabled={deletingData}
                onClick={handleConfirmDelete}
                className="h-10 rounded-xl bg-rose-600 hover:bg-rose-700 text-xs font-bold text-white transition-colors disabled:opacity-60"
              >
                {deletingData ? 'Deleting...' : 'Yes, Delete Permanently'}
              </button>
            </div>
          </div>
        </div>
      )}
    </div>
  );
};
