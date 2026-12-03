import React, { useMemo, useState } from 'react';
import { MathText } from './MathText';
import { resolvePdfUrl } from '../utils/cdnUrl';
import {
  ArrowLeft,
  Bookmark,
  BookOpen,
  CheckSquare,
  ChevronRight,
  Clock,
  Download,
  FileText,
  History,
  Layers,
  MoreVertical,
  Play,
  Search,
  Square,
  X,
} from 'lucide-react';
import { CHAPTERS, MIXED_SETS } from '../data/chapters';
import { FEATURE_ICONS } from '../assets/featureIcons';
import { OFFICIAL_NEET_PAPERS, OfficialPaper } from '../data/officialPapers';
import { JEE_MAIN_PAPERS } from '../data/jeeMainPapers';
import { ExamStreamType } from './ExamGoalViews';
import { useBackHandler } from '../lib/backNavigation';
import {
  ChapterInfo,
  ExamTrack,
  MistakeEntry,
  MixedSet,
  Question,
  Subject,
} from '../types';

export type ExamStream = ExamStreamType;

interface ChapterwisePyqsViewProps {
  track: ExamTrack;
  activeStream?: ExamStreamType;
  questions?: Question[];
  solvedQuestionIds?: string[];
  mistakes?: Record<string, MistakeEntry>;
  bookmarks?: string[];
  onToggleBookmark?: (qId: string, question?: Question) => void;
  onLaunchPractice?: (title: string, questions: Question[], initialIndex?: number) => void;
  onTakeTest?: (title: string, questions: Question[], durationMin?: number) => void;
  onStartOfficialPaper?: (paper: OfficialPaper) => void;
  onStartJeePaper?: (paper: {
    id: string;
    title: string;
    year: number;
    qCount: number;
    marks: number;
    isAdvanced?: boolean;
  }) => void;
  onOpenHistory?: () => void;
  onBack: () => void;
}

interface SubjectMeta {
  subject: Subject;
  name: string;
  iconImg: string;
}

const getSubjectsForStream = (stream: ExamStreamType): SubjectMeta[] => {
  if (stream === 'NEET') {
    return [
      { subject: 'Physics', name: 'Physics', iconImg: FEATURE_ICONS.subjectPhysics },
      { subject: 'Chemistry', name: 'Chemistry', iconImg: FEATURE_ICONS.subjectChemistry },
      { subject: 'Biology', name: 'Biology', iconImg: FEATURE_ICONS.subjectBiology },
    ];
  }
  return [
    { subject: 'Physics', name: 'Physics', iconImg: FEATURE_ICONS.subjectPhysics },
    { subject: 'Chemistry', name: 'Chemistry', iconImg: FEATURE_ICONS.subjectChemistry },
    { subject: 'Mathematics', name: 'Mathematics', iconImg: FEATURE_ICONS.subjectMathematics },
  ];
};

export const ChapterwisePyqsView: React.FC<ChapterwisePyqsViewProps> = ({
  track,
  activeStream: propStream,
  questions = [],
  solvedQuestionIds = [],
  mistakes = {},
  bookmarks = [],
  onToggleBookmark,
  onLaunchPractice,
  onTakeTest,
  onStartOfficialPaper,
  onStartJeePaper,
  onOpenHistory,
  onBack,
}) => {
  const activeStream: ExamStreamType =
    propStream || (track === 'NEET' ? 'NEET' : 'JEE_MAIN');

  const [mainTab, setMainTab] = useState<'subjects' | 'papers' | 'mocks'>('subjects');
  const [selectedSubject, setSelectedSubject] = useState<Subject | null>(null);
  const [selectedChapter, setSelectedChapter] = useState<ChapterInfo | null>(null);
  const [chapterTab, setChapterTab] = useState<'overview' | 'all' | 'mistakes' | 'more'>('overview');

  const [searchOpen, setSearchOpen] = useState(false);
  const [searchQuery, setSearchQuery] = useState('');
  const [classFilter, setClassFilter] = useState<'ALL' | '11' | '12'>('ALL');
  const [yearFilter, setYearFilter] = useState<string>('ALL');

  const [selectMode, setSelectMode] = useState(false);
  const [selectedChapterIds, setSelectedChapterIds] = useState<string[]>([]);
  const [loadingId, setLoadingId] = useState<string | null>(null);
  const [loadedPreviewQs, setLoadedPreviewQs] = useState<Question[] | null>(null);
  const [visibleAllCount, setVisibleAllCount] = useState(50);

  useBackHandler(
    true,
    () => {
      if (searchOpen) {
        setSearchOpen(false);
        return true;
      }
      if (selectedChapter) {
        setSelectedChapter(null);
        setLoadedPreviewQs(null);
        return true;
      }
      if (selectedSubject) {
        setSelectedSubject(null);
        setSelectMode(false);
        setSelectedChapterIds([]);
        return true;
      }
      onBack();
      return true;
    },
    20
  );

  const subjectList = useMemo(() => getSubjectsForStream(activeStream), [activeStream]);

  const streamChapters = useMemo(() => {
    return CHAPTERS.filter((c) => {
      if (activeStream === 'NEET') return c.track === 'NEET';
      return c.track === 'JEE' && c.examType !== 'ADVANCED';
    });
  }, [activeStream]);

  const subjectChapters = useMemo(() => {
    if (!selectedSubject) return [];
    return streamChapters
      .filter((c) => c.subject === selectedSubject)
      .filter((c) => (classFilter === 'ALL' ? true : c.classLevel === classFilter))
      .filter((c) => {
        if (!searchQuery.trim()) return true;
        const q = searchQuery.toLowerCase().trim();
        return c.name.toLowerCase().includes(q) || c.ncertRef.toLowerCase().includes(q);
      });
  }, [streamChapters, selectedSubject, classFilter, searchQuery]);

  // Fetch exact PDF questions JSON for any chapter
  const fetchChapterQs = async (ch: ChapterInfo): Promise<Question[]> => {
    try {
      const res = await fetch(`/chapter_questions/${ch.id}.json`);
      if (res.ok) {
        const data = await res.json();
        if (Array.isArray(data) && data.length > 0) return data;
      }
    } catch {
      // ignore
    }
    return questions.filter((q) => q.chapterId === ch.id || q.subject === ch.subject).slice(0, 20);
  };

  const handleOpenChapterDetail = async (ch: ChapterInfo) => {
    setSelectedChapter(ch);
    setChapterTab('overview');
    setVisibleAllCount(50);
    setLoadedPreviewQs(null);
    const qs = await fetchChapterQs(ch);
    setLoadedPreviewQs(qs);
  };

  const handleChapterAction = async (ch: ChapterInfo, mode: 'practice' | 'test', startIndex = 0) => {
    setLoadingId(`${ch.id}-${mode}`);
    const qs = loadedPreviewQs && selectedChapter?.id === ch.id ? loadedPreviewQs : await fetchChapterQs(ch);
    setLoadingId(null);
    if (mode === 'test' && onTakeTest) {
      onTakeTest(`${ch.name} · 20-Yr PYQs (${qs.length} Qs)`, qs);
    } else if (onLaunchPractice) {
      onLaunchPractice(`${ch.name} · 20-Yr PYQs (${qs.length} Qs)`, qs, startIndex);
    }
  };

  const handleCustomMultiChapterTest = async () => {
    if (selectedChapterIds.length === 0) return;
    setLoadingId('custom-test');
    const chosen = streamChapters.filter((c) => selectedChapterIds.includes(c.id));
    const combined: Question[] = [];
    for (const ch of chosen) {
      const qs = await fetchChapterQs(ch);
      combined.push(...qs.slice(0, 15));
    }
    setLoadingId(null);
    setSelectMode(false);
    setSelectedChapterIds([]);
    if (combined.length > 0 && onTakeTest) {
      onTakeTest(`Custom Test (${chosen.length} Chapters)`, combined);
    }
  };

  // Papers data for current stream
  const streamPapers = useMemo(() => {
    if (activeStream === 'NEET') {
      return OFFICIAL_NEET_PAPERS.map((p) => ({
        id: p.id,
        title: p.title,
        year: p.year,
        qCount: p.qCount,
        marks: p.marks,
        url: p.url,
        fileName: p.fileName,
        rawNeet: p,
      }));
    }
    if (activeStream === 'JEE_MAIN') {
      return JEE_MAIN_PAPERS.map((p) => ({
        id: p.id,
        title: p.title,
        year: p.year,
        qCount: p.qCount,
        marks: p.marks,
        url: p.url,
        fileName: p.fileName,
        isAdvanced: false,
      }));
    }
    const advPapers = JEE_MAIN_PAPERS.filter((p) => p.exam?.toLowerCase().includes('adv'));
    return (advPapers.length > 0 ? advPapers : JEE_MAIN_PAPERS).map((p) => ({
      id: p.id,
      title: p.title,
      year: p.year,
      qCount: p.qCount,
      marks: p.marks,
      url: p.url,
      fileName: p.fileName,
      isAdvanced: false,
    }));
  }, [activeStream]);

  const paperYears = useMemo(() => {
    const yrs = Array.from(new Set(streamPapers.map((p) => p.year))).sort((a, b) => b - a);
    return ['ALL', ...yrs.map(String)];
  }, [streamPapers]);

  const filteredPapers = useMemo(() => {
    return streamPapers.filter((p) => (yearFilter === 'ALL' ? true : String(p.year) === yearFilter));
  }, [streamPapers, yearFilter]);

  const handlePaperAction = async (
    paper: (typeof streamPapers)[number],
    mode: 'test' | 'practice'
  ) => {
    if (mode === 'test') {
      if (activeStream === 'NEET' && 'rawNeet' in paper && paper.rawNeet && onStartOfficialPaper) {
        onStartOfficialPaper(paper.rawNeet);
        return;
      }
      if (onStartJeePaper) {
        onStartJeePaper({
          id: paper.id,
          title: paper.title,
          year: paper.year,
          qCount: paper.qCount,
          marks: paper.marks,
          isAdvanced: false,
        });
        return;
      }
    }

    // Practice Mode: load paper JSON directly
    setLoadingId(`${paper.id}-practice`);
    let qs: Question[] = [];
    try {
      const folder = activeStream === 'NEET' ? 'neet_pyqs_json' : 'jee_main_pyqs_json';
      const res = await fetch(`/${folder}/${paper.id}.json`);
      if (res.ok) {
        const data = await res.json();
        if (Array.isArray(data) && data.length > 0) qs = data;
      }
    } catch {
      // ignore
    }
    setLoadingId(null);
    if (qs.length === 0) {
      qs = questions.filter((q) => q.track === (activeStream === 'NEET' ? 'NEET' : 'JEE')).slice(0, 30);
    }
    if (onLaunchPractice) {
      onLaunchPractice(`${paper.title} · Practice`, qs);
    }
  };

  // Mock Tests (MIXED_SETS) for current stream
  const streamMocks = useMemo(() => {
    return MIXED_SETS.filter((m) => {
      if (activeStream === 'NEET') return m.track === 'NEET';
      return m.track === 'JEE' && !m.id.includes('adv');
    });
  }, [activeStream]);

  const resolveMockSetQuestions = (set: MixedSet): Question[] => {
    const trackQs = questions.filter((q) => q.track === set.track);
    if (set.id.startsWith('jee-practice-set-')) {
      const num = parseInt(set.id.replace('jee-practice-set-', ''), 10);
      const match = trackQs.filter((q) => q.id.startsWith(`jee-ps${num}-`));
      if (match.length) return match;
    } else if (set.id.startsWith('neet-practice-set-')) {
      const num = parseInt(set.id.replace('neet-practice-set-', ''), 10);
      const match = trackQs.filter(
        (q) => q.id.startsWith(`neet-s${num}-`) || q.id.startsWith(`neet-ps${num}-`)
      );
      if (match.length) return match;
    }

    let qs = trackQs;
    if (set.filterSubject && set.filterSubject !== 'ALL') {
      qs = qs.filter((q) => q.subject === set.filterSubject);
    }
    if (set.filterFormat && set.filterFormat !== 'ALL') {
      qs = qs.filter((q) => q.format === set.filterFormat);
    }
    if (qs.length === 0) {
      qs = trackQs;
    }
    if (set.questionCount > 0 && qs.length > set.questionCount) {
      qs = qs.slice(0, set.questionCount);
    }
    return qs;
  };

  const handleMockAction = (set: MixedSet, mode: 'test' | 'practice') => {
    const qs = resolveMockSetQuestions(set);
    if (mode === 'test') {
      onTakeTest?.(set.title, qs, set.durationMin);
    } else {
      onLaunchPractice?.(`${set.title} · Practice`, qs);
    }
  };

  /* ============================================================================
   * SCREEN 3: CHAPTER OVERVIEW DASHBOARD (Screenshots 10–13)
   * ============================================================================ */
  if (selectedChapter) {
    const chQs = loadedPreviewQs || [];
    const totalCount = chQs.length || selectedChapter.pyqCount;
    const solvedInCh = chQs.filter((q) => solvedQuestionIds.includes(q.id)).length;
    const chapterMistakes = Object.values(mistakes).filter((m) => m.chapterId === selectedChapter.id);

    return (
      <div className="space-y-4 pb-10 select-none">
        {/* Top Bar */}
        <div className="flex items-center gap-3 pt-1">
          <button
            type="button"
            onClick={() => setSelectedChapter(null)}
            className="p-2 rounded-full hover:bg-slate-200/60 dark:hover:bg-white/10 transition-colors"
            aria-label="Back to Chapters"
          >
            <ArrowLeft className="w-5 h-5" />
          </button>
          <h1 className="font-display text-base sm:text-lg font-bold truncate">
            {selectedChapter.name}
          </h1>
        </div>

        {/* Underline Tabs */}
        <div className="grid grid-cols-4 border-b border-slate-200 dark:border-white/10 text-xs sm:text-sm font-semibold">
          {(
            [
              { id: 'overview', label: 'Overview' },
              { id: 'all', label: 'All Questions' },
              { id: 'mistakes', label: 'Mistakes' },
              { id: 'more', label: 'More' },
            ] as const
          ).map((t) => (
            <button
              key={t.id}
              type="button"
              onClick={() => setChapterTab(t.id)}
              className={`pb-2.5 relative transition-colors ${
                chapterTab === t.id ? 'text-[#0F172A] dark:text-white' : 'text-[#64748B]'
              }`}
            >
              {t.label}
              {chapterTab === t.id && (
                <span className="absolute bottom-0 left-3 right-3 h-0.5 rounded-full bg-white" />
              )}
            </button>
          ))}
        </div>

        {chapterTab === 'overview' && (
          <div className="space-y-6 pt-1">
            {/* Progress Row */}
            <div className="space-y-4">
              <div className="flex items-center justify-between">
                <div>
                  <div className="font-display font-bold text-base">Progress</div>
                  <div className="text-xs text-[#64748B] mt-0.5">
                    {solvedInCh} / {totalCount} Questions Attempted
                  </div>
                </div>
                <span className="inline-flex items-center gap-1 text-xs font-mono text-sky-400">
                  <Clock className="w-3.5 h-3.5" />
                  <span>{selectedChapter.highYield}</span>
                </span>
              </div>

              {/* 4 Stat Columns */}
              <div className="grid grid-cols-4 text-center py-2">
                <div>
                  <div className="font-mono font-bold text-base">{totalCount}</div>
                  <div className="text-[11px] text-[#64748B] mt-0.5">Qs</div>
                </div>
                <div>
                  <div className="font-mono font-bold text-base text-emerald-400">
                    {Math.max(0, solvedInCh - chapterMistakes.length)}
                  </div>
                  <div className="text-[11px] text-[#64748B] mt-0.5">Correct</div>
                </div>
                <div>
                  <div className="font-mono font-bold text-base text-rose-400">
                    {chapterMistakes.length}
                  </div>
                  <div className="text-[11px] text-[#64748B] mt-0.5">Wrong</div>
                </div>
                <div>
                  <div className="font-mono font-bold text-base">
                    {solvedInCh > 0
                      ? `${Math.round(((solvedInCh - chapterMistakes.length) / solvedInCh) * 100)}%`
                      : '0%'}
                  </div>
                  <div className="text-[11px] text-[#64748B] mt-0.5">Accuracy</div>
                </div>
              </div>

              {/* Practice (Red Outline) + Take Test (Bright Green) */}
              <div className="grid grid-cols-2 gap-3">
                <button
                  type="button"
                  disabled={loadingId === `${selectedChapter.id}-practice`}
                  onClick={() => handleChapterAction(selectedChapter, 'practice')}
                  className="py-3 rounded-xl border border-rose-500/80 text-rose-400 hover:bg-rose-500/10 font-bold text-sm transition-colors"
                >
                  {loadingId === `${selectedChapter.id}-practice` ? 'Loading...' : 'Practice'}
                </button>
                <button
                  type="button"
                  disabled={loadingId === `${selectedChapter.id}-test`}
                  onClick={() => handleChapterAction(selectedChapter, 'test')}
                  className="py-3 rounded-xl bg-[#00E676] hover:bg-[#00C853] text-black font-bold text-sm transition-colors"
                >
                  {loadingId === `${selectedChapter.id}-test` ? 'Loading...' : 'Take Test'}
                </button>
              </div>
            </div>

            {/* Explore Sections Grid (Screenshot 10) */}
            <div className="space-y-3">
              <div className="flex items-center gap-2.5">
                <span className="w-7 h-7 rounded-lg bg-indigo-600 text-white flex items-center justify-center">
                  <Layers className="w-4 h-4" />
                </span>
                <h2 className="font-display font-bold text-base">Explore Sections</h2>
              </div>

              <div className="grid grid-cols-2 gap-2.5">
                <button
                  type="button"
                  onClick={() => setChapterTab('all')}
                  className="p-3.5 rounded-2xl border border-slate-200 dark:border-white/15 flex items-center justify-between text-left hover:border-sky-400 transition-colors"
                >
                  <span className="text-xs font-semibold">All Questions</span>
                  <ChevronRight className="w-4 h-4 text-[#64748B]" />
                </button>
                <button
                  type="button"
                  onClick={() => setChapterTab('mistakes')}
                  className="p-3.5 rounded-2xl border border-slate-200 dark:border-white/15 flex items-center justify-between text-left hover:border-rose-400 transition-colors"
                >
                  <span className="text-xs font-semibold">Mistakes ({chapterMistakes.length})</span>
                  <ChevronRight className="w-4 h-4 text-[#64748B]" />
                </button>
                {selectedChapter.pdfUrl && (
                  <a
                    href={resolvePdfUrl(selectedChapter.pdfUrl)}
                    download={selectedChapter.pdfFileName}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="p-3.5 rounded-2xl border border-slate-200 dark:border-white/15 flex items-center justify-between text-left hover:border-emerald-400 transition-colors"
                  >
                    <span className="text-xs font-semibold">20-Yr PDF</span>
                    <Download className="w-4 h-4 text-emerald-400" />
                  </a>
                )}
                <button
                  type="button"
                  onClick={() => setChapterTab('more')}
                  className="p-3.5 rounded-2xl border border-slate-200 dark:border-white/15 flex items-center justify-between text-left hover:border-amber-400 transition-colors"
                >
                  <span className="text-xs font-semibold">More</span>
                  <ChevronRight className="w-4 h-4 text-[#64748B]" />
                </button>
              </div>
            </div>
          </div>
        )}

        {chapterTab === 'all' && (
          <div className="space-y-2.5 pt-1">
            {chQs.length === 0 ? (
              <div className="py-12 text-center text-xs text-[#64748B]">Loading chapter questions...</div>
            ) : (
              <>
                {chQs.slice(0, visibleAllCount).map((q, idx) => (
                  <div
                    key={q.id}
                    onClick={() => handleChapterAction(selectedChapter, 'practice', idx)}
                    className="w-full text-left p-3.5 rounded-2xl bg-white dark:bg-[#0A0C10] border border-slate-200 dark:border-white/10 hover:border-sky-400 transition-colors space-y-1.5 cursor-pointer relative group"
                  >
                    <div className="flex items-center justify-between text-[11px] font-mono text-sky-400">
                      <span>Q{idx + 1} · {q.yearTag}</span>
                      <div className="flex items-center gap-2">
                        <span>{q.format}</span>
                        {onToggleBookmark && (
                          <button
                            type="button"
                            onClick={(e) => {
                              e.stopPropagation();
                              onToggleBookmark(q.id, q);
                            }}
                            className={`p-1 rounded-lg transition-colors ${
                              bookmarks?.includes(q.id)
                                ? 'text-amber-500 fill-amber-500'
                                : 'text-[#64748B] hover:text-amber-500'
                            }`}
                            title={bookmarks?.includes(q.id) ? 'Bookmarked' : 'Bookmark Question'}
                            aria-label="Bookmark Question"
                          >
                            <Bookmark className={`w-3.5 h-3.5 ${bookmarks?.includes(q.id) ? 'fill-current' : ''}`} />
                          </button>
                        )}
                      </div>
                    </div>
                    <p className="text-xs leading-relaxed break-words"><MathText text={q.prompt} /></p>
                  </div>
                ))}
                {visibleAllCount < chQs.length && (
                  <div className="pt-2 pb-4 flex flex-col items-center gap-2">
                    <span className="text-[11px] text-[#64748B]">
                      Showing {Math.min(visibleAllCount, chQs.length)} of {chQs.length} Questions
                    </span>
                    <div className="flex items-center gap-2">
                      <button
                        type="button"
                        onClick={() => setVisibleAllCount((c) => Math.min(chQs.length, c + 100))}
                        className="px-4 py-2 rounded-xl bg-sky-500 text-white text-xs font-semibold hover:bg-sky-600 transition-colors"
                      >
                        Load 100 More
                      </button>
                      <button
                        type="button"
                        onClick={() => setVisibleAllCount(chQs.length)}
                        className="px-4 py-2 rounded-xl border border-slate-200 dark:border-white/15 text-xs font-semibold hover:border-sky-400 transition-colors"
                      >
                        Show All ({chQs.length})
                      </button>
                    </div>
                  </div>
                )}
              </>
            )}
          </div>
        )}

        {chapterTab === 'mistakes' && (
          <div className="space-y-2.5 pt-1">
            {chapterMistakes.length === 0 ? (
              <div className="py-14 text-center text-xs text-[#64748B]">
                Is chapter mein abhi koi mistake record nahi hai!
              </div>
            ) : (
              chapterMistakes.map((m) => {
                const qIdx = chQs.findIndex((q) => q.id === m.questionId);
                const matchedQ = qIdx >= 0 ? chQs[qIdx] : questions.find((q) => q.id === m.questionId);
                return (
                  <button
                    key={m.questionId}
                    type="button"
                    onClick={() => {
                      if (qIdx >= 0) {
                        handleChapterAction(selectedChapter, 'practice', qIdx);
                      } else if (matchedQ && onLaunchPractice) {
                        onLaunchPractice(`${selectedChapter.name} · Mistake`, [matchedQ], 0);
                      }
                    }}
                    className="w-full text-left p-3.5 rounded-2xl bg-white dark:bg-[#0A0C10] border border-rose-500/30 hover:border-rose-400 transition-colors text-xs space-y-1"
                  >
                    <div className="flex items-center justify-between">
                      <span className="font-bold text-rose-400">{m.reason}</span>
                      {qIdx >= 0 && (
                        <span className="text-[11px] font-mono text-sky-400">Q{qIdx + 1} →</span>
                      )}
                    </div>
                    {matchedQ ? (
                      <p className="text-xs leading-relaxed break-words">{matchedQ.prompt}</p>
                    ) : (
                      <div className="text-[#64748B] mt-0.5">Question ID: {m.questionId}</div>
                    )}
                  </button>
                );
              })
            )}
          </div>
        )}

        {chapterTab === 'more' && (
          <div className="divide-y divide-slate-200 dark:divide-white/10 pt-1">
            {selectedChapter.pdfUrl && (
              <a
                href={resolvePdfUrl(selectedChapter.pdfUrl)}
                download={selectedChapter.pdfFileName}
                target="_blank"
                rel="noopener noreferrer"
                className="py-4 px-1 flex items-center justify-between"
              >
                <div className="flex items-center gap-3.5">
                  <Download className="w-5 h-5 text-emerald-400" />
                  <div>
                    <div className="font-display font-bold text-sm">Download Official 20-Yr PDF</div>
                    <div className="text-xs text-[#64748B]">
                      {selectedChapter.pageCount || 20} Pages · Answer Key Included
                    </div>
                  </div>
                </div>
                <ChevronRight className="w-4 h-4 text-[#64748B]" />
              </a>
            )}
            <div className="py-4 px-1 flex items-center justify-between">
              <div className="flex items-center gap-3.5">
                <Bookmark className="w-5 h-5 text-sky-400" />
                <div>
                  <div className="font-display font-bold text-sm">NCERT Reference</div>
                  <div className="text-xs text-[#64748B]">{selectedChapter.ncertRef}</div>
                </div>
              </div>
            </div>
          </div>
        )}
      </div>
    );
  }

  /* ============================================================================
   * SCREEN 2: SUBJECT CHAPTERS LIST (Screenshots 6–9)
   * ============================================================================ */
  if (selectedSubject) {
    return (
      <div className="space-y-4 pb-20 relative select-none">
        {/* Top Bar */}
        <div className="flex items-center justify-between pt-1">
          <div className="flex items-center gap-3">
            <button
              type="button"
              onClick={() => {
                setSelectedSubject(null);
                setSelectMode(false);
                setSelectedChapterIds([]);
              }}
              className="p-2 rounded-full hover:bg-slate-200/60 dark:hover:bg-white/10 transition-colors"
              aria-label="Back to Subjects"
            >
              <ArrowLeft className="w-5 h-5" />
            </button>
            <h1 className="font-display text-lg font-bold">{selectedSubject}</h1>
          </div>

          <div className="flex items-center gap-1">
            <button
              type="button"
              onClick={() => setSearchOpen((s) => !s)}
              className="p-2 rounded-full hover:bg-slate-200/60 dark:hover:bg-white/10"
              aria-label="Search Chapters"
            >
              <Search className="w-5 h-5" />
            </button>
          </div>
        </div>

        {searchOpen && (
          <div className="relative">
            <Search className="w-4 h-4 text-[#64748B] absolute left-3 top-1/2 -translate-y-1/2" />
            <input
              type="text"
              value={searchQuery}
              onChange={(e) => setSearchQuery(e.target.value)}
              placeholder="Search chapter name..."
              className="w-full pl-9 pr-8 py-2 rounded-xl bg-slate-100 dark:bg-[#0D1117] border border-slate-200 dark:border-white/15 text-xs focus:outline-none focus:border-sky-400"
            />
            {searchQuery && (
              <button
                type="button"
                onClick={() => setSearchQuery('')}
                className="p-1 absolute right-2 top-1/2 -translate-y-1/2 text-[#64748B]"
              >
                <X className="w-3.5 h-3.5" />
              </button>
            )}
          </div>
        )}

        {/* Filter Chips */}
        <div className="flex items-center gap-2 overflow-x-auto pb-1">
          {(['ALL', '11', '12'] as const).map((lvl) => (
            <button
              key={lvl}
              type="button"
              onClick={() => setClassFilter(lvl)}
              className={`px-3.5 py-1.5 rounded-xl text-xs font-bold whitespace-nowrap border transition-colors ${
                classFilter === lvl
                  ? 'bg-slate-900 text-white border-slate-900 dark:bg-white dark:text-black dark:border-white'
                  : 'bg-white dark:bg-[#0D1117] border-slate-200 dark:border-white/15 text-[#64748B] dark:text-slate-300'
              }`}
            >
              {lvl === 'ALL' ? `All ${subjectChapters.length}` : `Class ${lvl}`}
            </button>
          ))}
        </div>

        {/* Clean Chapter Rows */}
        <div className="divide-y divide-slate-200/70 dark:divide-white/[0.07]">
          {subjectChapters.map((ch) => {
            const isChecked = selectedChapterIds.includes(ch.id);
            return (
              <div
                key={ch.id}
                onClick={() => {
                  if (selectMode) {
                    setSelectedChapterIds((prev) =>
                      prev.includes(ch.id) ? prev.filter((id) => id !== ch.id) : [...prev, ch.id]
                    );
                  } else {
                    handleOpenChapterDetail(ch);
                  }
                }}
                className="py-4 px-1 flex items-center justify-between gap-3 cursor-pointer hover:bg-slate-100/60 dark:hover:bg-white/[0.03] transition-colors"
              >
                <div className="flex items-start gap-3 min-w-0">
                  {selectMode && (
                    <span className="pt-0.5 text-sky-400">
                      {isChecked ? <CheckSquare className="w-5 h-5" /> : <Square className="w-5 h-5" />}
                    </span>
                  )}
                  <div className="space-y-2 min-w-0">
                    <h2 className="font-display font-semibold text-sm sm:text-base leading-snug">
                      {ch.name}
                    </h2>
                    <span className="inline-flex items-center gap-1.5 px-2.5 py-1 rounded-lg bg-slate-100 dark:bg-[#0D1322] text-[11px] font-semibold text-sky-400">
                      <span>Class {ch.classLevel} · {ch.highYield}</span>
                    </span>
                  </div>
                </div>

                <div className="flex items-center gap-2 shrink-0 text-xs font-mono text-[#64748B] dark:text-slate-300">
                  <span>{ch.pyqCount} Qs</span>
                  <ChevronRight className="w-4 h-4" />
                </div>
              </div>
            );
          })}
        </div>

        {/* Floating Blue Select Chapters / Start Custom Test Button (Screenshots 6–9) */}
        <div className="fixed bottom-6 right-5 z-30 flex items-center gap-2">
          {selectMode && selectedChapterIds.length > 0 && (
            <button
              type="button"
              onClick={handleCustomMultiChapterTest}
              className="px-4 py-3 rounded-2xl bg-[#00E676] text-black text-xs font-bold shadow-lg"
            >
              {loadingId === 'custom-test'
                ? 'Loading...'
                : `Start (${selectedChapterIds.length})`}
            </button>
          )}
          <button
            type="button"
            onClick={() => {
              setSelectMode((s) => !s);
              setSelectedChapterIds([]);
            }}
            className="px-4 py-3 rounded-2xl bg-[#38BDF8] hover:bg-sky-300 text-slate-950 text-xs font-bold shadow-lg inline-flex items-center gap-2"
          >
            <CheckSquare className="w-4 h-4" />
            <span>{selectMode ? 'Cancel' : 'Select chapters'}</span>
          </button>
        </div>
      </div>
    );
  }

  /* ============================================================================
   * SCREEN 1: PREVIOUS YEAR QUESTION 3-TAB HUB (Screenshots 5, 14–17)
   * ============================================================================ */
  return (
    <div className="space-y-4 pb-20 relative select-none">
      {/* Top Bar */}
      <div className="flex items-center gap-3 pt-1">
        <button
          type="button"
          onClick={onBack}
          className="p-2 rounded-full hover:bg-slate-200/60 dark:hover:bg-white/10 transition-colors"
          aria-label="Back to Homepage"
        >
          <ArrowLeft className="w-5 h-5" />
        </button>
        <h1 className="font-display text-lg font-bold">Previous Year Question</h1>
      </div>

      {/* 3 Underline Tabs: Subjects | Papers | Mock Tests */}
      <div className="grid grid-cols-3 border-b border-slate-200 dark:border-white/10 text-xs sm:text-sm font-semibold">
        {(
          [
            { id: 'subjects', label: 'Subjects' },
            { id: 'papers', label: 'Papers' },
            { id: 'mocks', label: 'Mock Tests' },
          ] as const
        ).map((t) => (
          <button
            key={t.id}
            type="button"
            onClick={() => setMainTab(t.id)}
            className={`pb-2.5 relative transition-colors ${
              mainTab === t.id ? 'text-[#0F172A] dark:text-white' : 'text-[#64748B]'
            }`}
          >
            {t.label}
            {mainTab === t.id && (
              <span className="absolute bottom-0 left-4 right-4 h-0.5 rounded-full bg-white" />
            )}
          </button>
        ))}
      </div>

      {/* TAB 1: SUBJECTS (Screenshot 5) */}
      {mainTab === 'subjects' && (
        <div className="space-y-2 pt-1">
          {subjectList.map((sub) => {
            const chCount = streamChapters.filter((c) => c.subject === sub.subject).length;
            return (
              <button
                key={sub.subject}
                type="button"
                onClick={() => {
                  setSelectedSubject(sub.subject);
                  setClassFilter('ALL');
                  setSearchQuery('');
                }}
                className="w-full py-4 px-2 flex items-center justify-between gap-3 rounded-2xl hover:bg-slate-100/70 dark:hover:bg-white/[0.03] transition-colors text-left"
              >
                <div className="flex items-center gap-4">
                  <img
                    src={sub.iconImg}
                    alt={sub.name}
                    className="w-12 h-12 rounded-2xl object-cover shadow-sm border border-slate-200/70 dark:border-white/10 shrink-0"
                  />
                  <div>
                    <h2 className="font-display font-bold text-base">{sub.name}</h2>
                    <p className="text-xs text-[#64748B] mt-0.5">
                      Chapter wise Questions with Solutions ({chCount} Ch)
                    </p>
                  </div>
                </div>
                <MoreVertical className="w-4 h-4 text-[#64748B]" />
              </button>
            );
          })}

          {/* Floating Bottom-Right Buttons: Custom test + History (Screenshot 5) */}
          <div className="fixed bottom-6 right-5 z-30 flex items-center gap-2.5">
            <button
              type="button"
              onClick={() => {
                setSelectedSubject(subjectList[0].subject);
                setSelectMode(true);
              }}
              className="px-5 py-3.5 rounded-2xl bg-[#38BDF8] hover:bg-sky-300 text-slate-950 text-xs font-bold shadow-lg"
            >
              Custom test
            </button>
            {onOpenHistory && (
              <button
                type="button"
                onClick={onOpenHistory}
                className="p-3.5 rounded-2xl bg-[#38BDF8] hover:bg-sky-300 text-slate-950 shadow-lg"
                aria-label="Test History"
              >
                <History className="w-4 h-4" />
              </button>
            )}
          </div>
        </div>
      )}

      {/* TAB 2: PAPERS (Screenshots 14–15) */}
      {mainTab === 'papers' && (
        <div className="space-y-4">
          {/* Year Filter Chips */}
          <div className="flex items-center gap-2 overflow-x-auto scrollbar-none pb-1">
            {paperYears.slice(0, 12).map((yr) => (
              <button
                key={yr}
                type="button"
                onClick={() => setYearFilter(yr)}
                className={`px-3.5 py-1.5 rounded-xl text-xs font-bold whitespace-nowrap border transition-colors ${
                  yearFilter === yr
                    ? 'bg-[#EA580C] text-white border-[#EA580C]'
                    : 'bg-white dark:bg-[#0A0C10] border-slate-200 dark:border-white/15 text-[#64748B] dark:text-slate-300'
                }`}
              >
                {yr === 'ALL' ? 'All Years' : yr}
              </button>
            ))}
          </div>

          <div className="space-y-4">
            {filteredPapers.map((paper, idx) => {
              const showYearHeader =
                idx === 0 || filteredPapers[idx - 1].year !== paper.year;
              return (
                <React.Fragment key={paper.id}>
                  {showYearHeader && (
                    <div className="flex items-center gap-2.5 pt-2">
                      <span className="w-1 h-4 rounded-full bg-slate-900 dark:bg-white" />
                      <h2 className="font-display font-bold text-base">{paper.year}</h2>
                    </div>
                  )}

                  <div className="py-3 px-1 space-y-3 border-b border-slate-200/70 dark:border-white/[0.07]">
                    <div className="flex items-start justify-between gap-2">
                      <div>
                        <h3 className="font-display font-bold text-sm">{paper.title}</h3>
                        <div className="flex items-center gap-3 text-[11px] text-[#64748B] mt-1 font-mono">
                          <span>{paper.qCount} Qs · {paper.marks} Marks</span>
                          <span className="text-emerald-400 font-sans font-semibold">English</span>
                        </div>
                      </div>
                      <a
                        href={resolvePdfUrl(paper.url)}
                        download={paper.fileName}
                        target="_blank"
                        rel="noopener noreferrer"
                        className="p-2 rounded-lg hover:bg-slate-100 dark:hover:bg-white/10 text-[#64748B] hover:text-sky-400"
                        title="Download Official PDF"
                      >
                        <Download className="w-4 h-4" />
                      </a>
                    </div>

                    <div className="grid grid-cols-2 gap-3">
                      <button
                        type="button"
                        onClick={() => handlePaperAction(paper, 'test')}
                        className="py-2.5 rounded-xl bg-[#00E676] hover:bg-[#00C853] text-black font-bold text-xs transition-colors"
                      >
                        Take Test
                      </button>
                      <button
                        type="button"
                        disabled={loadingId === `${paper.id}-practice`}
                        onClick={() => handlePaperAction(paper, 'practice')}
                        className="py-2.5 rounded-xl border border-rose-500/80 text-rose-400 hover:bg-rose-500/10 font-bold text-xs transition-colors"
                      >
                        {loadingId === `${paper.id}-practice` ? 'Loading...' : 'Practice'}
                      </button>
                    </div>
                  </div>
                </React.Fragment>
              );
            })}
          </div>
        </div>
      )}

      {/* TAB 3: MOCK TESTS (Screenshots 16–17) */}
      {mainTab === 'mocks' && (
        <div className="space-y-4 pt-1">
          {streamMocks.map((set) => {
            const durationText =
              set.durationMin >= 60
                ? `${set.durationMin % 60 === 0 ? set.durationMin / 60 : (set.durationMin / 60).toFixed(1)} hrs`
                : `${set.durationMin} mins`;
            return (
              <div
                key={set.id}
                className="py-4 px-1 border-b border-slate-200/70 dark:border-white/[0.07] space-y-3"
              >
                <div className="flex items-start justify-between gap-2">
                  <div>
                    <h3 className="font-display font-bold text-sm">{set.title}</h3>
                    <p className="text-xs text-[#64748B] mt-1">
                      {set.questionCount} questions · {durationText} ·{' '}
                      <span className="text-emerald-400 font-semibold">English</span>
                    </p>
                  </div>
                  {set.pdfUrl && (
                    <a
                      href={resolvePdfUrl(set.pdfUrl)}
                      download={set.pdfFileName}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="p-2 rounded-lg hover:bg-slate-100 dark:hover:bg-white/10 text-[#64748B]"
                      title="Download Mock PDF"
                    >
                      <Download className="w-4 h-4" />
                    </a>
                  )}
                </div>

                <div className="grid grid-cols-2 gap-3">
                  <button
                    type="button"
                    onClick={() => handleMockAction(set, 'test')}
                    className="py-2.5 rounded-xl bg-[#00E676] hover:bg-[#00C853] text-black font-bold text-xs transition-colors"
                  >
                    Take Test
                  </button>
                  <button
                    type="button"
                    onClick={() => handleMockAction(set, 'practice')}
                    className="py-2.5 rounded-xl border border-rose-500/80 text-rose-400 hover:bg-rose-500/10 font-bold text-xs transition-colors"
                  >
                    Practice
                  </button>
                </div>
              </div>
            );
          })}
        </div>
      )}
    </div>
  );
};
