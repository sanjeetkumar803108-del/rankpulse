import React, { useMemo, useState } from 'react';
import { MathText } from './MathText';
import { resolvePdfUrl } from '../utils/cdnUrl';
import {
  AlertCircle,
  ArrowLeft,
  ArrowRight,
  Bookmark,
  BookOpen,
  CheckCircle2,
  Clock,
  Download,
  ExternalLink,
  FileText,
  Lock,
  Play,
  PlusCircle,
  Search,
  Sparkles,
} from 'lucide-react';
import { CHAPTERS } from '../data/chapters';
import { OFFICIAL_NEET_PAPERS, OfficialPaper } from '../data/officialPapers';
import { NEET_CHAPTER_PDFS, ChapterPdfMeta } from '../data/chapterPdfs';
import { JEE_CHAPTER_PDFS } from '../data/jeeChapterPdfs';
import { JEE_MAIN_PAPERS, JeeMainPaper } from '../data/jeeMainPapers';
import {
  ChapterInfo,
  ExamTrack,
  MistakeEntry,
  MixedSet,
  PlanTier,
  Question,
  QuestionFormat,
  Subject,
} from '../types';

interface PyqHubViewProps {
  track: ExamTrack;
  planTier: PlanTier;
  solvedQuestionIds: string[];
  bookmarks: string[];
  mistakes: Record<string, MistakeEntry>;
  questions: Question[];
  mixedSets: MixedSet[];
  onLaunchPractice: (title: string, questions: Question[], initialIndex?: number) => void;
  onLaunchMixedSet?: (title: string, questions: Question[], durationMin?: number) => void;
  onStartOfficialPaper?: (paper: OfficialPaper) => void;
  onStartJeePaper?: (paper: {
    id: string;
    title: string;
    year: number;
    qCount: number;
    marks: number;
    isAdvanced?: boolean;
  }) => void;
  onOpenPricing: () => void;
  onOpenOwnerPortal?: () => void;
  onBack?: () => void;
  requestedSubTab?: { tab: PyqSubTab; nonce: number };
  practiceSetsOnly?: boolean;
}

type PyqSubTab =
  | 'chapters'
  | 'exemplar'
  | 'chapter_vault'
  | 'official_papers'
  | 'jee_main'
  | 'mixed'
  | 'mistakes'
  | 'bookmarks';
type PaperEra = 'ALL' | 'NTA' | 'NEET' | 'AIPMT';

interface PastelPalette {
  id: string;
  name: string;
  cardBg: string;
  cardBorder: string;
  badge: string;
  accentText: string;
  progressFill: string;
  btnPrimary: string;
  btnSecondary: string;
}

const PASTEL_PALETTES: PastelPalette[] = [
  {
    id: 'lavender',
    name: 'Pastel Lavender',
    cardBg: 'bg-[#F5F3FF] dark:bg-[#181424]',
    cardBorder: 'border-[#DDD6FE] dark:border-[#5B21B6]/40',
    badge: 'bg-[#EDE9FE] dark:bg-[#3B1569]/50 text-[#6D28D9] dark:text-[#C4B5FD] border-[#DDD6FE] dark:border-[#6D28D9]/40',
    accentText: 'text-[#7C3AED] dark:text-[#A78BFA]',
    progressFill: 'bg-[#8B5CF6]',
    btnPrimary: 'bg-[#7C3AED] hover:bg-[#6D28D9] text-white shadow-sm shadow-[#7C3AED]/25',
    btnSecondary: 'bg-white/90 dark:bg-[#13111C] text-[#6D28D9] dark:text-[#C4B5FD] border-[#DDD6FE] dark:border-[#5B21B6]/40 hover:bg-[#EDE9FE]/50',
  },
  {
    id: 'sky',
    name: 'Pastel Sky',
    cardBg: 'bg-[#F0F9FF] dark:bg-[#0D1826]',
    cardBorder: 'border-[#BAE6FD] dark:border-[#0369A1]/40',
    badge: 'bg-[#E0F2FE] dark:bg-[#083344]/60 text-[#0284C7] dark:text-[#7DD3FC] border-[#BAE6FD] dark:border-[#0284C7]/40',
    accentText: 'text-[#0284C7] dark:text-[#38BDF8]',
    progressFill: 'bg-[#0EA5E9]',
    btnPrimary: 'bg-[#0284C7] hover:bg-[#0369A1] text-white shadow-sm shadow-[#0284C7]/25',
    btnSecondary: 'bg-white/90 dark:bg-[#0B121C] text-[#0284C7] dark:text-[#7DD3FC] border-[#BAE6FD] dark:border-[#0369A1]/40 hover:bg-[#E0F2FE]/50',
  },
  {
    id: 'mint',
    name: 'Pastel Mint',
    cardBg: 'bg-[#F0FDF4] dark:bg-[#0D1C14]',
    cardBorder: 'border-[#BBF7D0] dark:border-[#15803D]/40',
    badge: 'bg-[#DCFCE7] dark:bg-[#14532D]/50 text-[#15803D] dark:text-[#86EFAC] border-[#BBF7D0] dark:border-[#16A34A]/40',
    accentText: 'text-[#16A34A] dark:text-[#4ADE80]',
    progressFill: 'bg-[#22C55E]',
    btnPrimary: 'bg-[#16A34A] hover:bg-[#15803D] text-white shadow-sm shadow-[#16A34A]/25',
    btnSecondary: 'bg-white/90 dark:bg-[#0B150F] text-[#15803D] dark:text-[#86EFAC] border-[#BBF7D0] dark:border-[#15803D]/40 hover:bg-[#DCFCE7]/50',
  },
  {
    id: 'peach',
    name: 'Pastel Peach',
    cardBg: 'bg-[#FFF7ED] dark:bg-[#211510]',
    cardBorder: 'border-[#FED7AA] dark:border-[#C2410C]/40',
    badge: 'bg-[#FFEDD5] dark:bg-[#431407]/60 text-[#C2410C] dark:text-[#FDBA74] border-[#FED7AA] dark:border-[#EA580C]/40',
    accentText: 'text-[#EA580C] dark:text-[#FB923C]',
    progressFill: 'bg-[#F97316]',
    btnPrimary: 'bg-[#EA580C] hover:bg-[#C2410C] text-white shadow-sm shadow-[#EA580C]/25',
    btnSecondary: 'bg-white/90 dark:bg-[#19100C] text-[#C2410C] dark:text-[#FDBA74] border-[#FED7AA] dark:border-[#C2410C]/40 hover:bg-[#FFEDD5]/50',
  },
  {
    id: 'rose',
    name: 'Pastel Rose',
    cardBg: 'bg-[#FFF1F2] dark:bg-[#221217]',
    cardBorder: 'border-[#FECDD3] dark:border-[#BE123C]/40',
    badge: 'bg-[#FFE4E6] dark:bg-[#4C0519]/60 text-[#BE123C] dark:text-[#FDA4AF] border-[#FECDD3] dark:border-[#E11D48]/40',
    accentText: 'text-[#E11D48] dark:text-[#FB7185]',
    progressFill: 'bg-[#F43F5E]',
    btnPrimary: 'bg-[#E11D48] hover:bg-[#BE123C] text-white shadow-sm shadow-[#E11D48]/25',
    btnSecondary: 'bg-white/90 dark:bg-[#190D11] text-[#BE123C] dark:text-[#FDA4AF] border-[#FECDD3] dark:border-[#BE123C]/40 hover:bg-[#FFE4E6]/50',
  },
  {
    id: 'butter',
    name: 'Pastel Butter',
    cardBg: 'bg-[#FEFCE8] dark:bg-[#201B0E]',
    cardBorder: 'border-[#FEF08A] dark:border-[#B45309]/40',
    badge: 'bg-[#FEF9C3] dark:bg-[#451A03]/60 text-[#B45309] dark:text-[#FDE047] border-[#FEF08A] dark:border-[#D97706]/40',
    accentText: 'text-[#D97706] dark:text-[#FACC15]',
    progressFill: 'bg-[#EAB308]',
    btnPrimary: 'bg-[#D97706] hover:bg-[#B45309] text-white shadow-sm shadow-[#D97706]/25',
    btnSecondary: 'bg-white/90 dark:bg-[#17130A] text-[#B45309] dark:text-[#FDE047] border-[#FEF08A] dark:border-[#B45309]/40 hover:bg-[#FEF9C3]/50',
  },
  {
    id: 'teal',
    name: 'Pastel Teal',
    cardBg: 'bg-[#F0FDFA] dark:bg-[#0D1C1B]',
    cardBorder: 'border-[#99F6E4] dark:border-[#0F766E]/40',
    badge: 'bg-[#CCFBF1] dark:bg-[#042F2E]/60 text-[#0F766E] dark:text-[#5EEAD4] border-[#99F6E4] dark:border-[#0D9488]/40',
    accentText: 'text-[#0D9488] dark:text-[#2DD4BF]',
    progressFill: 'bg-[#14B8A6]',
    btnPrimary: 'bg-[#0D9488] hover:bg-[#0F766E] text-white shadow-sm shadow-[#0D9488]/25',
    btnSecondary: 'bg-white/90 dark:bg-[#0A1514] text-[#0F766E] dark:text-[#5EEAD4] border-[#99F6E4] dark:border-[#0F766E]/40 hover:bg-[#CCFBF1]/50',
  },
  {
    id: 'periwinkle',
    name: 'Pastel Periwinkle',
    cardBg: 'bg-[#EEF2FF] dark:bg-[#121626]',
    cardBorder: 'border-[#C7D2FE] dark:border-[#4338CA]/40',
    badge: 'bg-[#E0E7FF] dark:bg-[#1E1B4B]/60 text-[#4338CA] dark:text-[#A5B4FC] border-[#C7D2FE] dark:border-[#4F46E5]/40',
    accentText: 'text-[#4F46E5] dark:text-[#818CF8]',
    progressFill: 'bg-[#6366F1]',
    btnPrimary: 'bg-[#4F46E5] hover:bg-[#4338CA] text-white shadow-sm shadow-[#4F46E5]/25',
    btnSecondary: 'bg-white/90 dark:bg-[#0D101C] text-[#4338CA] dark:text-[#A5B4FC] border-[#C7D2FE] dark:border-[#4338CA]/40 hover:bg-[#E0E7FF]/50',
  },
  {
    id: 'pink',
    name: 'Pastel Pink',
    cardBg: 'bg-[#FDF2F8] dark:bg-[#20111A]',
    cardBorder: 'border-[#FBCFE8] dark:border-[#BE185D]/40',
    badge: 'bg-[#FCE7F3] dark:bg-[#500724]/60 text-[#BE185D] dark:text-[#F472B6] border-[#FBCFE8] dark:border-[#DB2777]/40',
    accentText: 'text-[#DB2777] dark:text-[#F472B6]',
    progressFill: 'bg-[#EC4899]',
    btnPrimary: 'bg-[#DB2777] hover:bg-[#BE185D] text-white shadow-sm shadow-[#DB2777]/25',
    btnSecondary: 'bg-white/90 dark:bg-[#170C13] text-[#BE185D] dark:text-[#F472B6] border-[#FBCFE8] dark:border-[#BE185D]/40 hover:bg-[#FCE7F3]/50',
  },
  {
    id: 'cyan',
    name: 'Pastel Cyan',
    cardBg: 'bg-[#ECFEFF] dark:bg-[#0A1B21]',
    cardBorder: 'border-[#A5F3FC] dark:border-[#0E7490]/40',
    badge: 'bg-[#CFFAFE] dark:bg-[#083344]/60 text-[#0E7490] dark:text-[#67E8F9] border-[#A5F3FC] dark:border-[#0891B2]/40',
    accentText: 'text-[#0891B2] dark:text-[#22D3EE]',
    progressFill: 'bg-[#06B6D4]',
    btnPrimary: 'bg-[#0891B2] hover:bg-[#0E7490] text-white shadow-sm shadow-[#0891B2]/25',
    btnSecondary: 'bg-white/90 dark:bg-[#081418] text-[#0E7490] dark:text-[#67E8F9] border-[#A5F3FC] dark:border-[#0E7490]/40 hover:bg-[#CFFAFE]/50',
  },
  {
    id: 'lime',
    name: 'Pastel Lime',
    cardBg: 'bg-[#F7FEE7] dark:bg-[#141C0C]',
    cardBorder: 'border-[#D9F99D] dark:border-[#4D7C0F]/40',
    badge: 'bg-[#ECFCCB] dark:bg-[#1A2E05]/60 text-[#4D7C0F] dark:text-[#BEF264] border-[#D9F99D] dark:border-[#65A30D]/40',
    accentText: 'text-[#65A30D] dark:text-[#A3E635]',
    progressFill: 'bg-[#84CC16]',
    btnPrimary: 'bg-[#65A30D] hover:bg-[#4D7C0F] text-white shadow-sm shadow-[#65A30D]/25',
    btnSecondary: 'bg-white/90 dark:bg-[#0F1509] text-[#4D7C0F] dark:text-[#BEF264] border-[#D9F99D] dark:border-[#4D7C0F]/40 hover:bg-[#ECFCCB]/50',
  },
  {
    id: 'melon',
    name: 'Pastel Melon',
    cardBg: 'bg-[#FFF5F5] dark:bg-[#221313]',
    cardBorder: 'border-[#FECACA] dark:border-[#B91C1C]/40',
    badge: 'bg-[#FEE2E2] dark:bg-[#450A0A]/60 text-[#B91C1C] dark:text-[#FCA5A5] border-[#FECACA] dark:border-[#DC2626]/40',
    accentText: 'text-[#DC2626] dark:text-[#F87171]',
    progressFill: 'bg-[#EF4444]',
    btnPrimary: 'bg-[#DC2626] hover:bg-[#B91C1C] text-white shadow-sm shadow-[#DC2626]/25',
    btnSecondary: 'bg-white/90 dark:bg-[#180E0E] text-[#B91C1C] dark:text-[#FCA5A5] border-[#FECACA] dark:border-[#B91C1C]/40 hover:bg-[#FEE2E2]/50',
  },
];

export const PyqHubView: React.FC<PyqHubViewProps> = ({
  track,
  planTier,
  solvedQuestionIds,
  bookmarks,
  mistakes,
  questions,
  mixedSets,
  onLaunchPractice,
  onLaunchMixedSet,
  onStartOfficialPaper,
  onStartJeePaper,
  onOpenPricing,
  onOpenOwnerPortal,
  onBack,
  requestedSubTab,
  practiceSetsOnly = false,
}) => {
  const [subTab, setSubTab] = useState<PyqSubTab>(practiceSetsOnly ? 'mixed' : (requestedSubTab?.tab ?? 'chapters'));

  React.useEffect(() => {
    if (practiceSetsOnly) {
      setSubTab('mixed');
    } else if (requestedSubTab) {
      setSubTab(requestedSubTab.tab);
    }
  }, [requestedSubTab, practiceSetsOnly]);
  const [subjectFilter, setSubjectFilter] = useState<'ALL' | Subject>('ALL');

  React.useEffect(() => {
    setSubTab(practiceSetsOnly ? 'mixed' : (requestedSubTab?.tab ?? 'chapters'));
    setSubjectFilter('ALL');
  }, [track, practiceSetsOnly]);
  const [formatFilter, setFormatFilter] = useState<'ALL' | QuestionFormat>('ALL');
  const [searchQuery, setSearchQuery] = useState('');

  // Official Papers Filters
  const [paperEra, setPaperEra] = useState<PaperEra>('ALL');
  const [paperSearch, setPaperSearch] = useState('');

  // JEE Main State
  const [jeeMainYear, setJeeMainYear] = useState<string>('ALL');
  const [jeeMainSearch, setJeeMainSearch] = useState('');

  const subjects: ('ALL' | Subject)[] =
    track === 'NEET'
      ? ['ALL', 'Biology', 'Chemistry', 'Physics']
      : ['ALL', 'Physics', 'Chemistry', 'Mathematics'];

  const formats: ('ALL' | QuestionFormat)[] =
    track === 'NEET'
      ? ['ALL', 'MCQ', 'Assertion-Reason', 'Statement', 'Match']
      : ['ALL', 'MCQ', 'Statement', 'Numerical'];

  const trackChapters = useMemo(
    () => {
      if (practiceSetsOnly) return [];
      return CHAPTERS.filter((c) => c.track === track).filter((c) => {
        if (subjectFilter !== 'ALL' && c.subject !== subjectFilter) return false;
        if (searchQuery.trim()) {
          const q = searchQuery.toLowerCase();
          return (
            c.name.toLowerCase().includes(q) || c.ncertRef.toLowerCase().includes(q)
          );
        }
        return true;
      });
    },
    [practiceSetsOnly, track, subjectFilter, searchQuery]
  );

  const trackQuestions = useMemo(
    () => questions.filter((q) => q.track === track),
    [questions, track]
  );

  const setQuestionMap = useMemo(() => {
    const map = new Map<string, Question[]>();
    for (const q of trackQuestions) {
      const m = q.id.match(/^((?:jee-ps|neet-s|neet-ps)\d+)-/);
      if (m) {
        const key = m[1];
        const bucket = map.get(key);
        if (bucket) bucket.push(q);
        else map.set(key, [q]);
      }
    }
    return map;
  }, [trackQuestions]);

  const trackMixedSets = useMemo(
    () => mixedSets.filter((m) => m.track === track),
    [mixedSets, track]
  );

  const mistakeQuestions = useMemo(() => {
    if (practiceSetsOnly) return [];
    const byId = new Map(trackQuestions.map((q) => [q.id, q]));
    return Object.values(mistakes)
      .sort((a, b) => b.lastAttemptedAt - a.lastAttemptedAt)
      .map((m) => byId.get(m.questionId) ?? m.question)
      .filter((q): q is Question => Boolean(q))
      .filter((q) => q.track === track);
  }, [practiceSetsOnly, mistakes, trackQuestions, track]);

  const bookmarkedQuestions = useMemo(() => {
    if (practiceSetsOnly) return [];
    const byId = new Map(trackQuestions.map((q) => [q.id, q]));
    return bookmarks
      .map((id) => byId.get(id))
      .filter((q): q is Question => Boolean(q));
  }, [practiceSetsOnly, bookmarks, trackQuestions]);

  const filteredOfficialPapers = useMemo(() => {
    if (practiceSetsOnly || track !== 'NEET') return [];
    return OFFICIAL_NEET_PAPERS.filter((p) => {
      if (paperEra === 'NTA' && p.year < 2019) return false;
      if (paperEra === 'NEET' && (p.year < 2013 || p.year >= 2019)) return false;
      if (paperEra === 'AIPMT' && p.year >= 2013) return false;

      if (paperSearch.trim()) {
        const s = paperSearch.toLowerCase();
        return (
          p.title.toLowerCase().includes(s) ||
          String(p.year).includes(s) ||
          (p.isReExam && 're-exam'.includes(s))
        );
      }
      return true;
    });
  }, [track, paperEra, paperSearch]);

  const currentChapterPdfs = useMemo(() => {
    return track === 'NEET' ? NEET_CHAPTER_PDFS : (JEE_CHAPTER_PDFS as any[]);
  }, [track]);

  const filteredChapterPdfs = useMemo(() => {
    return currentChapterPdfs.filter((p: any) => {
      if (subjectFilter !== 'ALL' && p.subject !== subjectFilter) return false;
      if (searchQuery.trim()) {
        const q = searchQuery.toLowerCase();
        return (
          p.chapterName.toLowerCase().includes(q) ||
          p.ncertRef.toLowerCase().includes(q) ||
          p.subject.toLowerCase().includes(q)
        );
      }
      return true;
    });
  }, [currentChapterPdfs, subjectFilter, searchQuery]);

  const filteredJeeMainPapers = useMemo(() => {
    if (track !== 'JEE') return [];
    return JEE_MAIN_PAPERS.filter((p) => {
      if (jeeMainYear !== 'ALL') {
        if (jeeMainYear === 'OLD') {
          if (p.year > 2018) return false;
        } else {
          if (String(p.year) !== jeeMainYear) return false;
        }
      }
      if (jeeMainSearch.trim()) {
        const s = jeeMainSearch.toLowerCase();
        return (
          p.title.toLowerCase().includes(s) ||
          p.session.toLowerCase().includes(s) ||
          p.shift.toLowerCase().includes(s) ||
          String(p.year).includes(s)
        );
      }
      return true;
    });
  }, [track, jeeMainYear, jeeMainSearch]);

  const handleOpenChapter = async (ch: ChapterInfo) => {
    let qs: Question[] = [];
    try {
      const res = await fetch(`/chapter_questions/${ch.id}.json`);
      if (res.ok) {
        const data: Question[] = await res.json();
        if (Array.isArray(data) && data.length > 0) {
          qs = data;
        }
      }
    } catch {
      // Fallback to in-memory sample bank
    }
    if (qs.length === 0) {
      qs = trackQuestions.filter((q) => q.chapterId === ch.id);
    }
    if (formatFilter !== 'ALL') {
      const filtered = qs.filter((q) => q.format === formatFilter);
      if (filtered.length) qs = filtered;
    }
    if (qs.length === 0) {
      qs = trackQuestions.filter((q) => q.subject === ch.subject);
    }
    onLaunchPractice(`${ch.name} (20-Yr PYQs)`, qs);
  };

  const launchMixed = (title: string, qs: Question[], durationMin?: number) => {
    if (onLaunchMixedSet) {
      onLaunchMixedSet(title, qs, durationMin);
    } else {
      onLaunchPractice(title, qs);
    }
  };

  const handleOpenMixedSet = (set: MixedSet) => {
    if (set.id.startsWith('jee-practice-set-')) {
      const setNum = parseInt(set.id.replace('jee-practice-set-', ''), 10);
      const setQs = setQuestionMap.get(`jee-ps${setNum}`);
      if (setQs && setQs.length) {
        launchMixed(set.title, setQs, set.durationMin);
        return;
      }
    }
    if (set.id.startsWith('neet-practice-set-')) {
      const setNum = parseInt(set.id.replace('neet-practice-set-', ''), 10);
      const sQs = setQuestionMap.get(`neet-s${setNum}`);
      const psQs = setQuestionMap.get(`neet-ps${setNum}`);
      const setQs = sQs && psQs ? [...sQs, ...psQs] : (sQs || psQs);
      if (setQs && setQs.length) {
        launchMixed(set.title, setQs, set.durationMin);
        return;
      }
    }
    let qs = [...trackQuestions];
    if (set.filterSubject && set.filterSubject !== 'ALL') {
      qs = qs.filter((q) => q.subject === set.filterSubject);
    }
    if (set.filterFormat && set.filterFormat !== 'ALL') {
      qs = qs.filter((q) => q.format === set.filterFormat);
    }
    if (!qs.length) qs = trackQuestions;
    launchMixed(set.title, qs, set.durationMin);
  };

  return (
    <div className="space-y-3.5">
      {practiceSetsOnly ? (
        <div className="sticky top-0 z-20 -mx-3.5 px-3.5 pt-3 pb-2.5 -mt-3 bg-[#FAFAFB]/95 dark:bg-[#070B16]/95 backdrop-blur-md border-b border-slate-200/70 dark:border-[#17233B]/80">
          <div className="flex items-center gap-3 p-3 rounded-2xl bg-white dark:bg-[#0B1224] border border-slate-200/80 dark:border-[#17233B] shadow-sm">
            {onBack && (
              <button
                type="button"
                onClick={onBack}
                className="p-1.5 rounded-xl bg-slate-100 dark:bg-[#070B16] border border-slate-200 dark:border-[#17233B] text-[#64748B] hover:text-[#0F172A] dark:hover:text-white transition-colors shrink-0"
                aria-label="Back"
              >
                <ArrowLeft className="w-4 h-4" />
              </button>
            )}
            <h1 className="font-display font-extrabold text-base text-[#0F172A] dark:text-white">
              Practice Sets
            </h1>
          </div>
        </div>
      ) : (
        <>
          {/* Sticky Mobile-Friendly Header */}
          <div className="sticky top-0 z-20 -mx-3.5 px-3.5 pt-3 pb-2 -mt-3 bg-[#FAFAFB]/95 dark:bg-[#070B16]/95 backdrop-blur-md border-b border-slate-200/60 dark:border-[#17233B]/70 flex flex-col gap-2">
            <div className="flex items-center justify-between gap-2">
              <div className="flex items-center gap-2.5">
                {onBack && (
                  <button
                    type="button"
                    onClick={onBack}
                    className="p-1.5 rounded-xl bg-slate-100 dark:bg-[#070B16] border border-slate-200 dark:border-[#17233B] text-[#64748B] hover:text-[#0F172A] dark:hover:text-white transition-colors"
                    aria-label="Back"
                  >
                    <ArrowLeft className="w-4 h-4" />
                  </button>
                )}
                <div>
                  <span className="text-[10px] font-bold text-accent uppercase tracking-wider">
                    20-Yr PYQ Vault · {track}
                  </span>
                  <h1 className="font-display text-lg font-bold mt-0.5 text-[#0F172A] dark:text-white">
                    PYQs &amp; Official Papers
                  </h1>
                </div>
              </div>

              {planTier === 'FREE' && (
                <button
                  type="button"
                  onClick={onOpenPricing}
                  className="inline-flex items-center gap-1 px-2.5 py-1.5 rounded-full bg-accent-soft border border-accent text-accent text-[11px] font-bold shrink-0"
                >
                  <Sparkles className="w-3 h-3" />
                  <span>₹49 Pass</span>
                </button>
              )}
            </div>
          </div>

          {/* Smooth Horizontal Chip Scroller for Subtabs */}
          <div className="-mx-3.5 px-3.5 flex gap-1.5 overflow-x-auto pb-1 scrollbar-none">
        {(
          [
            { id: 'chapters', label: 'Chapter Practice' },
            { id: 'exemplar', label: 'NCERT Exemplar (Beta)' },
            ...(track === 'NEET'
              ? [
                  {
                    id: 'chapter_vault' as const,
                    label: `Chapter PDFs (49)`,
                  },
                  {
                    id: 'official_papers' as const,
                    label: `Official Papers (${OFFICIAL_NEET_PAPERS.length})`,
                  },
                ]
              : [
                    {
                      id: 'chapter_vault' as const,
                      label: `Main PDFs (54)`,
                    },
                    {
                      id: 'jee_main' as const,
                      label: `Main Papers (${JEE_MAIN_PAPERS.length})`,
                    },
                  ]),
            { id: 'mixed', label: `Mixed Sets (${trackMixedSets.length})` },
            { id: 'mistakes', label: `Mistake Bank (${mistakeQuestions.length})` },
            { id: 'bookmarks', label: `Bookmarks (${bookmarkedQuestions.length})` },
          ] as { id: PyqSubTab; label: string }[]
        ).map((tab) => (
          <button
            key={tab.id}
            type="button"
            onClick={() => setSubTab(tab.id)}
            className={`px-3 py-1.5 rounded-full text-[11px] font-bold whitespace-nowrap border transition-all ${
              subTab === tab.id
                ? 'bg-accent text-white border-transparent shadow-sm shadow-accent/20'
                : 'bg-white dark:bg-[#14181F] border-slate-200/80 dark:border-slate-800/80 text-[#64748B] hover:text-[#0F172A] dark:hover:text-white'
            }`}
          >
            {tab.label}
          </button>
        ))}
          </div>
        </>
      )}

      {/* TAB 1: CHAPTER PYQS */}
      {subTab === 'chapters' && (
        <>
          {/* Filters & Search */}
          <div className="flex flex-col sm:flex-row gap-3">
            <div className="relative flex-1">
              <Search className="w-4 h-4 text-[#64748B] absolute left-3.5 top-1/2 -translate-y-1/2" />
              <input
                type="text"
                value={searchQuery}
                onChange={(e) => setSearchQuery(e.target.value)}
                placeholder="Search chapter or NCERT topic..."
                className="w-full pl-10 pr-4 py-2 rounded-xl bg-white dark:bg-[#14181F] border border-[#E5E7EB] dark:border-[#222834] text-sm focus:outline-none focus:border-accent-solid"
              />
            </div>

            <div className="flex items-center gap-1.5 overflow-x-auto">
              {subjects.map((sub) => (
                <button
                  key={sub}
                  type="button"
                  onClick={() => setSubjectFilter(sub)}
                  className={`px-3 py-2 rounded-xl text-xs font-semibold border whitespace-nowrap transition-colors ${
                    subjectFilter === sub
                      ? 'bg-accent-soft border-accent text-accent'
                      : 'bg-white dark:bg-[#14181F] border-[#E5E7EB] dark:border-[#222834] text-[#64748B]'
                  }`}
                >
                  {sub === 'ALL' ? 'All Subjects' : sub}
                </button>
              ))}
            </div>
          </div>

          {/* Question Format Filter Pills */}
          <div className="flex items-center gap-2 overflow-x-auto pb-1">
            <span className="text-[11px] font-medium text-[#64748B] shrink-0">Pattern:</span>
            {formats.map((f) => (
              <button
                key={f}
                type="button"
                onClick={() => setFormatFilter(f)}
                className={`px-2.5 py-1 rounded-lg text-[11px] font-medium border whitespace-nowrap ${
                  formatFilter === f
                    ? 'border-accent bg-accent-soft text-accent font-semibold'
                    : 'border-[#E5E7EB] dark:border-[#222834] text-[#64748B]'
                }`}
              >
                {f === 'ALL' ? 'All Patterns' : f}
              </button>
            ))}
          </div>

          {/* Chapters List (Mobile-Optimized Horizontal Layout with Unique Pastel Colors) */}
          <div className="grid grid-cols-1 gap-3.5">
            {trackChapters.map((ch, idx) => {
              const pastel = PASTEL_PALETTES[idx % PASTEL_PALETTES.length];
              const questionsInChapter = trackQuestions.filter((q) => q.chapterId === ch.id);
              const realSolved = questionsInChapter.filter((q) =>
                solvedQuestionIds.includes(q.id)
              ).length;
              const hasSampleInBank = questionsInChapter.length > 0;
              const targetCount = ch.pyqCount || questionsInChapter.length || 50;
              const pct = Math.round((realSolved / targetCount) * 100);
              const isLocked = planTier === 'FREE' && idx >= 6 && !hasSampleInBank;

              return (
                <div
                  key={ch.id}
                  className={`p-4 rounded-2xl border transition-all ${pastel.cardBg} ${pastel.cardBorder} hover:shadow-md hover:-translate-y-0.5 flex flex-col gap-3`}
                >
                  {/* Top Row: Subject + Class + PYQ Count */}
                  <div className="flex items-center justify-between gap-2">
                    <div className="flex items-center gap-2 min-w-0">
                      <span className={`inline-flex items-center gap-1.5 text-[11px] font-bold px-2.5 py-0.5 rounded-full border ${pastel.badge}`}>
                        <span className={`w-1.5 h-1.5 rounded-full ${pastel.progressFill}`} />
                        {ch.subject}
                      </span>
                      <span className="text-[11px] font-medium text-slate-500 dark:text-slate-400 whitespace-nowrap">
                        Class {ch.classLevel}
                      </span>
                    </div>
                    <span className="text-[11px] font-mono font-bold px-2.5 py-0.5 rounded-full bg-white/80 dark:bg-black/25 border border-black/5 dark:border-white/10 text-slate-700 dark:text-slate-300 tabular-nums whitespace-nowrap shrink-0">
                      {targetCount} PYQs
                    </span>
                  </div>

                  {/* Title & Clean NCERT Ref */}
                  <div>
                    <h3 className="font-display font-bold text-[15px] leading-snug text-slate-900 dark:text-white">
                      {ch.name}
                    </h3>
                    <p className="text-[11px] text-slate-500 dark:text-slate-400 mt-0.5">
                      {ch.ncertRef}
                    </p>
                  </div>

                  {/* Sleek Progress Strip */}
                  <div className="space-y-1.5">
                    <div className="flex items-center justify-between text-[11px] font-mono text-slate-500 dark:text-slate-400 tabular-nums">
                      <span>
                        <strong className="text-slate-900 dark:text-white font-semibold">{realSolved}</strong> / {targetCount} Solved
                      </span>
                      {pct > 0 && (
                        <span className={`font-bold ${pastel.accentText}`}>{pct}%</span>
                      )}
                    </div>
                    <div className="h-1 w-full rounded-full bg-black/5 dark:bg-white/10 overflow-hidden">
                      <div
                        className={`h-full ${pastel.progressFill} transition-all duration-300 rounded-full`}
                        style={{ width: `${Math.min(100, pct)}%` }}
                      />
                    </div>
                  </div>

                  {/* Balanced Action Row (No Dead Space) */}
                  <div className="flex items-center gap-2.5 pt-0.5">
                    {ch.pdfUrl && (
                      <a
                        href={resolvePdfUrl(ch.pdfUrl)}
                        download={ch.pdfFileName || `${ch.name.replace(/\s+/g, '_')}_20Yr_PYQs.pdf`}
                        target="_blank"
                        rel="noopener noreferrer"
                        className={`inline-flex items-center justify-center gap-1.5 px-3.5 py-2 rounded-xl border text-xs font-semibold transition-colors shrink-0 ${pastel.btnSecondary}`}
                        title={`Download ${ch.name} 20-Year PYQ PDF with Answer Key`}
                      >
                        <Download className="w-3.5 h-3.5" />
                        <span>PDF</span>
                      </a>
                    )}

                    {isLocked ? (
                      <button
                        type="button"
                        onClick={onOpenPricing}
                        className="flex-1 inline-flex items-center justify-center gap-1.5 px-4 py-2 rounded-xl bg-white/90 dark:bg-[#0B0D10]/80 border border-slate-200 dark:border-slate-800 text-xs font-semibold text-slate-600 dark:text-slate-300"
                      >
                        <Lock className="w-3.5 h-3.5" />
                        <span>Unlock ₹49</span>
                      </button>
                    ) : (
                      <button
                        type="button"
                        onClick={() => handleOpenChapter(ch)}
                        className={`flex-1 inline-flex items-center justify-center gap-1.5 px-4 py-2 rounded-xl text-xs font-bold transition-all shadow-sm ${pastel.btnPrimary}`}
                      >
                        <span>Start Practice</span>
                        <ArrowRight className="w-3.5 h-3.5" />
                      </button>
                    )}
                  </div>
                </div>
              );
            })}
          </div>
        </>
      )}

      {/* TAB: CHAPTER 20-YR PDF VAULT (49 CHAPTERS) */}
      {subTab === 'chapter_vault' && (
        <div className="space-y-3.5">
          {/* Search & Subject Filters */}
          <div className="flex flex-col sm:flex-row gap-2.5">
            <div className="relative flex-1">
              <Search className="w-4 h-4 text-[#64748B] absolute left-3.5 top-1/2 -translate-y-1/2" />
              <input
                type="text"
                value={searchQuery}
                onChange={(e) => setSearchQuery(e.target.value)}
                placeholder="Search chapter..."
                className="w-full pl-10 pr-4 py-2 rounded-xl bg-white dark:bg-[#14181F] border border-[#E5E7EB] dark:border-[#222834] text-xs focus:outline-none focus:border-accent"
              />
            </div>

            <div className="flex items-center gap-1.5 overflow-x-auto">
              {subjects.map((sub) => (
                <button
                  key={sub}
                  type="button"
                  onClick={() => setSubjectFilter(sub)}
                  className={`px-3 py-2 rounded-xl text-xs font-semibold whitespace-nowrap border transition-colors ${
                    subjectFilter === sub
                      ? 'bg-accent text-white border-transparent'
                      : 'bg-white dark:bg-[#14181F] border-[#E5E7EB] dark:border-[#222834] text-[#64748B]'
                  }`}
                >
                  {sub === 'ALL'
                    ? `All (${currentChapterPdfs.length})`
                    : `${sub} (${currentChapterPdfs.filter((p: any) => p.subject === sub).length})`}
                </button>
              ))}
            </div>
          </div>

          {/* Chapter PDF Cards List (Mobile-Optimized Horizontal Layout with Unique Pastel Colors) */}
          <div className="grid grid-cols-1 gap-3.5">
            {filteredChapterPdfs.map((ch, idx) => {
              const pastel = PASTEL_PALETTES[idx % PASTEL_PALETTES.length];
              const kb = Math.round(ch.fileSizeBytes / 1024);

              return (
                <div
                  key={ch.id}
                  className={`p-3.5 sm:p-4 rounded-2xl border transition-all ${pastel.cardBg} ${pastel.cardBorder} hover:shadow-md flex flex-col gap-2.5`}
                >
                  <div className="flex items-center justify-between gap-2">
                    <div className="flex items-center gap-1.5 flex-wrap">
                      <span className={`text-[11px] font-bold px-2 py-0.5 rounded-md border ${pastel.badge}`}>
                        {ch.subject}
                      </span>
                      <span className="text-[11px] font-mono text-slate-500 dark:text-slate-400">
                        Class {ch.classLevel}
                      </span>
                    </div>
                    <span className="text-[11px] font-mono font-bold text-amber-600 dark:text-amber-400 bg-amber-500/10 dark:bg-amber-500/20 px-2 py-0.5 rounded-md border border-amber-500/20">
                      ⚡ {ch.highYield}
                    </span>
                  </div>

                  <div>
                    <h3 className="font-display font-bold text-sm sm:text-base leading-snug text-slate-900 dark:text-white">
                      {ch.chapterName}
                    </h3>
                    <div className="flex flex-wrap items-center gap-2 text-[11px] font-mono text-slate-500 dark:text-slate-400 tabular-nums mt-0.5">
                      <span className={`font-bold ${pastel.accentText}`}>{ch.pyqCount} Questions</span>
                      <span>•</span>
                      <span>{ch.pageCount} Pages</span>
                      <span>•</span>
                      <span>{kb} KB</span>
                    </div>
                    <p className="text-[11px] text-slate-500 dark:text-slate-400 mt-0.5">
                      {ch.ncertRef}
                    </p>
                  </div>

                  <div className="flex items-center justify-between gap-2 pt-2 border-t border-black/5 dark:border-white/5">
                    <a
                      href={resolvePdfUrl(ch.url)}
                      download={ch.fileName}
                      target="_blank"
                      rel="noopener noreferrer"
                      className={`inline-flex items-center gap-1.5 px-3 py-1.5 rounded-xl text-xs font-bold transition-all shadow-sm ${pastel.btnPrimary}`}
                    >
                      <Download className="w-3.5 h-3.5" />
                      <span>Download PDF</span>
                    </a>

                    <button
                      type="button"
                      onClick={() => {
                        const matched = CHAPTERS.find((c) => c.id === ch.id);
                        if (matched) {
                          handleOpenChapter(matched);
                        } else {
                          onLaunchPractice(
                            `${ch.chapterName} (20-Yr PYQs)`,
                            trackQuestions.filter((q) => q.subject === ch.subject)
                          );
                        }
                      }}
                      className={`inline-flex items-center gap-1 px-3 py-1.5 rounded-xl border text-xs font-semibold transition-colors ${pastel.btnSecondary}`}
                    >
                      <span>Practice Online</span>
                      <ArrowRight className="w-3.5 h-3.5" />
                    </button>
                  </div>
                </div>
              );
            })}
          </div>
        </div>
      )}

      {/* TAB 2: OFFICIAL 20-YEAR PAPERS & REBRANDED PDFS */}
      {subTab === 'official_papers' && (
        <div className="space-y-3.5">
          {/* Search & Era Filters */}
          <div className="flex flex-col sm:flex-row gap-2.5">
            <div className="relative flex-1">
              <Search className="w-4 h-4 text-[#64748B] absolute left-3.5 top-1/2 -translate-y-1/2" />
              <input
                type="text"
                value={paperSearch}
                onChange={(e) => setPaperSearch(e.target.value)}
                placeholder="Search by year or paper..."
                className="w-full pl-10 pr-4 py-2 rounded-xl bg-white dark:bg-[#14181F] border border-[#E5E7EB] dark:border-[#222834] text-xs focus:outline-none focus:border-accent"
              />
            </div>

            <div className="flex items-center gap-1.5 overflow-x-auto">
              {[
                { id: 'ALL', label: 'All (29)' },
                { id: 'NTA', label: '2019–2026' },
                { id: 'NEET', label: '2013–2018' },
                { id: 'AIPMT', label: '2007–2012' },
              ].map((era) => (
                <button
                  key={era.id}
                  type="button"
                  onClick={() => setPaperEra(era.id as PaperEra)}
                  className={`px-3 py-2 rounded-xl text-xs font-semibold whitespace-nowrap border transition-colors ${
                    paperEra === era.id
                      ? 'bg-accent text-white border-transparent'
                      : 'bg-white dark:bg-[#14181F] border-[#E5E7EB] dark:border-[#222834] text-[#64748B]'
                  }`}
                >
                  {era.label}
                </button>
              ))}
            </div>
          </div>

          {/* Papers Cards List (Mobile-Optimized Horizontal Layout with Unique Pastel Colors) */}
          <div className="grid grid-cols-1 gap-3.5">
            {filteredOfficialPapers.map((paper, idx) => {
              const pastel = PASTEL_PALETTES[idx % PASTEL_PALETTES.length];
              const mb = (paper.fileSizeBytes / (1024 * 1024)).toFixed(1);

              return (
                <div
                  key={paper.id}
                  className={`p-3.5 sm:p-4 rounded-2xl border transition-all ${pastel.cardBg} ${pastel.cardBorder} hover:shadow-md flex flex-col gap-2.5`}
                >
                  <div>
                    <div className="flex items-center justify-between gap-2 mb-1.5">
                      <div className="flex items-center gap-1.5 flex-wrap">
                        <span className={`font-mono text-xs font-bold px-2 py-0.5 rounded border ${pastel.badge}`}>
                          {paper.year}
                        </span>
                        {paper.isReExam && (
                          <span className="text-[10px] font-bold px-2 py-0.5 rounded-full bg-amber-500/10 text-amber-600 dark:text-amber-400 border border-amber-500/20">
                            SPECIAL SESSION
                          </span>
                        )}
                        <span className="text-[11px] font-mono text-slate-500 dark:text-slate-400">
                          {paper.isAipmt ? 'CBSE AIPMT' : 'NTA NEET UG'}
                        </span>
                      </div>

                      <span className="text-[11px] font-mono font-semibold text-emerald-600 dark:text-emerald-400">
                        {paper.marks} Marks
                      </span>
                    </div>

                    <h3 className="font-display font-bold text-sm sm:text-base leading-snug text-slate-900 dark:text-white">
                      {paper.title}
                    </h3>

                    <div className="flex flex-wrap items-center gap-2 text-[11px] font-mono text-slate-500 dark:text-slate-400 tabular-nums mt-0.5">
                      <span>{paper.qCount} Questions</span>
                      <span>•</span>
                      <span>{paper.pageCount} Pages</span>
                      <span>•</span>
                      <span>PDF Size: {mb} MB</span>
                      <span>•</span>
                      <span className="text-emerald-600 dark:text-emerald-400 font-medium">
                        Answer Key Included
                      </span>
                    </div>
                  </div>

                  {/* Actions: Download PDF & Attempt Live Mock */}
                  <div className="flex items-center justify-between gap-2 pt-2 border-t border-black/5 dark:border-white/5">
                    <a
                      href={resolvePdfUrl(paper.url)}
                      download={`RankPulse_${paper.title.replace(/ /g, '_')}_with_Answer_Key.pdf`}
                      target="_blank"
                      rel="noopener noreferrer"
                      className={`inline-flex items-center gap-1.5 px-3 py-1.5 rounded-xl border text-xs font-semibold transition-colors ${pastel.btnSecondary}`}
                    >
                      <Download className="w-3.5 h-3.5" />
                      <span>Download PDF</span>
                    </a>

                    <button
                      type="button"
                      onClick={() => {
                        if (onStartOfficialPaper) {
                          onStartOfficialPaper(paper);
                        } else {
                          onLaunchPractice(`${paper.title} Full Paper Mock`, trackQuestions);
                        }
                      }}
                      className={`inline-flex items-center gap-1.5 px-3.5 py-1.5 rounded-xl text-xs font-bold transition-all shadow-sm ${pastel.btnPrimary}`}
                    >
                      <Play className="w-3.5 h-3.5 fill-current" />
                      <span>Attempt CBT Mock</span>
                    </button>
                  </div>
                </div>
              );
            })}
          </div>
        </div>
      )}

      {/* TAB: JEE MAIN 20-YEAR PAPERS (173 SHIFTS) */}
      {subTab === 'jee_main' && (
        <div className="space-y-3.5">
          {/* Search & Year Filters */}
          <div className="flex flex-col sm:flex-row gap-2.5">
            <div className="relative flex-1">
              <Search className="w-4 h-4 text-[#64748B] absolute left-3.5 top-1/2 -translate-y-1/2" />
              <input
                type="text"
                value={jeeMainSearch}
                onChange={(e) => setJeeMainSearch(e.target.value)}
                placeholder="Search by year or shift..."
                className="w-full pl-10 pr-4 py-2 rounded-xl bg-white dark:bg-[#14181F] border border-[#E5E7EB] dark:border-[#222834] text-xs focus:outline-none focus:border-accent"
              />
            </div>

            <div className="flex items-center gap-1.5 overflow-x-auto">
              {[
                { id: 'ALL', label: 'All (173)' },
                { id: '2025', label: '2025' },
                { id: '2024', label: '2024' },
                { id: '2023', label: '2023' },
                { id: '2022', label: '2022' },
                { id: '2021', label: '2021' },
                { id: '2020', label: '2020' },
                { id: '2019', label: '2019' },
                { id: 'OLD', label: '2002–2018' },
              ].map((yr) => (
                <button
                  key={yr.id}
                  type="button"
                  onClick={() => setJeeMainYear(yr.id)}
                  className={`px-3 py-2 rounded-xl text-xs font-semibold whitespace-nowrap border transition-colors ${
                    jeeMainYear === yr.id
                      ? 'bg-accent text-white border-transparent'
                      : 'bg-white dark:bg-[#14181F] border-[#E5E7EB] dark:border-[#222834] text-[#64748B]'
                  }`}
                >
                  {yr.label}
                </button>
              ))}
            </div>
          </div>

          {/* Cards List (Mobile-Optimized Horizontal Layout with Unique Pastel Colors) */}
          <div className="grid grid-cols-1 gap-3.5">
            {filteredJeeMainPapers.map((paper, idx) => {
              const pastel = PASTEL_PALETTES[idx % PASTEL_PALETTES.length];
              const mb = (paper.fileSizeBytes / (1024 * 1024)).toFixed(1);

              return (
                <div
                  key={paper.id}
                  className={`p-3.5 sm:p-4 rounded-2xl border transition-all ${pastel.cardBg} ${pastel.cardBorder} hover:shadow-md flex flex-col gap-2.5`}
                >
                  <div>
                    <div className="flex items-center justify-between gap-2 mb-1.5">
                      <div className="flex items-center gap-1.5 flex-wrap">
                        <span className={`font-mono text-xs font-bold px-2 py-0.5 rounded border ${pastel.badge}`}>
                          {paper.year}
                        </span>
                        <span className="text-[10px] font-semibold px-2 py-0.5 rounded-md bg-sky-500/10 text-sky-600 dark:text-sky-400 border border-sky-500/20">
                          {paper.session}
                        </span>
                        {paper.shift !== 'Regular' && (
                          <span className="text-[10px] font-mono text-slate-500 dark:text-slate-400">
                            {paper.shift}
                          </span>
                        )}
                      </div>

                      <span className="text-[11px] font-mono font-semibold text-emerald-600 dark:text-emerald-400">
                        {paper.marks} Marks
                      </span>
                    </div>

                    <h3 className="font-display font-bold text-sm sm:text-base leading-snug text-slate-900 dark:text-white">
                      {paper.title}
                    </h3>

                    <div className="flex flex-wrap items-center gap-2 text-[11px] font-mono text-slate-500 dark:text-slate-400 tabular-nums mt-0.5">
                      <span>{paper.qCount} Questions</span>
                      <span>•</span>
                      <span>PDF Size: {mb} MB</span>
                      <span>•</span>
                      <span className="text-emerald-600 dark:text-emerald-400 font-medium">
                        Official Answer Key Included
                      </span>
                    </div>
                  </div>

                  <div className="flex items-center justify-between gap-2 pt-2 border-t border-black/5 dark:border-white/5">
                    <a
                      href={resolvePdfUrl(paper.url)}
                      download={paper.fileName}
                      target="_blank"
                      rel="noopener noreferrer"
                      className={`inline-flex items-center gap-1.5 px-3 py-1.5 rounded-xl text-xs font-bold transition-all shadow-sm ${pastel.btnPrimary}`}
                    >
                      <Download className="w-3.5 h-3.5" />
                      <span>Download PDF</span>
                    </a>

                    <button
                      type="button"
                      onClick={() => {
                        if (onStartJeePaper) {
                          onStartJeePaper({
                            id: paper.id,
                            title: paper.title,
                            year: paper.year,
                            qCount: paper.qCount,
                            marks: paper.marks,
                            isAdvanced: false,
                          });
                        } else {
                          onLaunchPractice(`${paper.title} CBT Mock`, trackQuestions);
                        }
                      }}
                      className={`inline-flex items-center gap-1.5 px-3 py-1.5 rounded-xl border text-xs font-semibold transition-colors ${pastel.btnSecondary}`}
                    >
                      <Play className="w-3.5 h-3.5 fill-current" />
                      <span>Attempt CBT Mock</span>
                    </button>
                  </div>
                </div>
              );
            })}
          </div>
        </div>
      )}

      {/* TAB 3: MIXED SETS (Mobile-Optimized Horizontal Layout with Unique Pastel Colors) */}
      {subTab === 'mixed' && (
        <div className="grid grid-cols-1 gap-3.5">
          {trackMixedSets.map((set, idx) => {
            const pastel = PASTEL_PALETTES[idx % PASTEL_PALETTES.length];

            return (
              <div
                key={set.id}
                className={`p-3.5 sm:p-4 rounded-2xl border transition-all ${pastel.cardBg} ${pastel.cardBorder} hover:shadow-md flex flex-col gap-2.5`}
              >
                <div>
                  <div className="flex items-center justify-between gap-2 mb-1.5">
                    <span className={`text-[10px] font-bold px-2 py-0.5 rounded border ${pastel.badge}`}>
                      {set.badge}
                    </span>
                    <div className="flex items-center gap-1 text-xs font-mono text-slate-500 dark:text-slate-400">
                      <Clock className="w-3.5 h-3.5" />
                      <span>{set.durationMin} Mins</span>
                    </div>
                  </div>
                  <h3 className="font-display font-bold text-sm sm:text-base leading-snug text-slate-900 dark:text-white">
                    {set.title}
                  </h3>
                  <p className="text-[11px] text-slate-500 dark:text-slate-400 mt-0.5">{set.subtitle}</p>
                </div>

                <div className="flex items-center justify-between gap-2 pt-2 border-t border-black/5 dark:border-white/5">
                  <span className="text-xs font-mono text-slate-600 dark:text-slate-400 font-medium">
                    {set.questionCount} Questions
                  </span>
                  <div className="flex items-center gap-2">
                    {set.pdfUrl && (
                      <a
                        href={resolvePdfUrl(set.pdfUrl)}
                        download={set.pdfFileName || 'RankPulse_Practice_Set.pdf'}
                        className={`inline-flex items-center gap-1.5 px-3 py-1.5 rounded-xl border text-xs font-semibold transition-colors ${pastel.btnSecondary}`}
                        title="Download official branded PDF"
                      >
                        <Download className="w-3.5 h-3.5" />
                        <span>PDF</span>
                      </a>
                    )}
                    <button
                      type="button"
                      onClick={() => handleOpenMixedSet(set)}
                      className={`inline-flex items-center gap-1.5 px-3.5 py-1.5 rounded-xl text-xs font-bold transition-all shadow-sm ${pastel.btnPrimary}`}
                    >
                      <span>Launch Drill</span>
                      <ArrowRight className="w-3.5 h-3.5" />
                    </button>
                  </div>
                </div>
              </div>
            );
          })}
        </div>
      )}

      {/* TAB 4: MISTAKE BANK */}
      {subTab === 'mistakes' && (
        <div className="space-y-4">
          {mistakeQuestions.length === 0 ? (
            <div className="p-8 text-center rounded-2xl bg-white dark:bg-[#14181F] border border-[#E5E7EB] dark:border-[#222834]">
              <div className="w-12 h-12 rounded-full bg-emerald-500/10 text-emerald-500 flex items-center justify-center mx-auto mb-3">
                <Sparkles className="w-6 h-6" />
              </div>
              <h3 className="font-display font-bold text-base">Mistake Bank is Clean!</h3>
              <p className="text-xs text-[#64748B] max-w-md mx-auto mt-1">
                Questions answered incorrectly during practice or mocks will appear here for revision.
              </p>
            </div>
          ) : (
            <div className="space-y-3">
              <div className="flex items-center justify-between">
                <span className="text-xs text-[#64748B]">
                  Showing {mistakeQuestions.length} questions where marks were lost
                </span>
                <button
                  type="button"
                  onClick={() =>
                    onLaunchPractice('Mistake Bank Remedial Drill', mistakeQuestions)
                  }
                  className="inline-flex items-center gap-1.5 px-4 py-2 rounded-xl bg-accent text-white text-xs font-semibold"
                >
                  <span>Re-Attempt All Mistakes</span>
                  <ArrowRight className="w-3.5 h-3.5" />
                </button>
              </div>

              <div className="grid grid-cols-1 gap-3">
                {mistakeQuestions.map((q, idx) => (
                  <div
                    key={q.id}
                    onClick={() => onLaunchPractice('Mistake Bank Remedial Drill', mistakeQuestions, idx)}
                    className="p-3.5 sm:p-4 rounded-2xl bg-rose-50/70 dark:bg-[#201217] border border-rose-200/80 dark:border-rose-900/40 space-y-2 shadow-sm cursor-pointer hover:border-rose-400 transition-colors"
                  >
                    <div className="flex items-center justify-between text-xs">
                      <span className="font-bold text-rose-600 dark:text-rose-400 bg-rose-100 dark:bg-rose-950/60 px-2 py-0.5 rounded border border-rose-200 dark:border-rose-800/40">{q.subject}</span>
                      <span className="text-[11px] font-mono text-slate-500 dark:text-slate-400">{q.chapterName}</span>
                    </div>
                    <p className="text-xs font-medium text-slate-800 dark:text-slate-200 line-clamp-2"><MathText text={q.prompt} /></p>
                    {q.promptImage && (
                      <img
                        src={q.promptImage}
                        alt="Question preview"
                        loading="lazy"
                        className="max-h-28 w-auto rounded-lg border border-rose-200/70 dark:border-rose-900/40 bg-white object-contain"
                      />
                    )}
                    <div className="pt-1 border-t border-rose-100 dark:border-rose-950/40 flex justify-end">
                      <button
                        type="button"
                        onClick={(e) => {
                          e.stopPropagation();
                          onLaunchPractice('Mistake Bank Remedial Drill', mistakeQuestions, idx);
                        }}
                        className="text-xs font-bold text-rose-600 dark:text-rose-400 hover:underline"
                      >
                        Solve Again →
                      </button>
                    </div>
                  </div>
                ))}
              </div>
            </div>
          )}
        </div>
      )}

      {/* TAB 5: BOOKMARKS */}
      {subTab === 'bookmarks' && (
        <div className="space-y-4">
          {bookmarkedQuestions.length === 0 ? (
            <div className="p-8 text-center rounded-2xl bg-white dark:bg-[#14181F] border border-[#E5E7EB] dark:border-[#222834]">
              <div className="w-12 h-12 rounded-full bg-accent-soft text-accent flex items-center justify-center mx-auto mb-3">
                <Bookmark className="w-6 h-6" />
              </div>
              <h3 className="font-display font-bold text-base">No Bookmarks Yet</h3>
              <p className="text-xs text-[#64748B] max-w-md mx-auto mt-1">
                Bookmark important questions during practice to revise them anytime.
              </p>
            </div>
          ) : (
            <div className="space-y-3">
              <div className="flex items-center justify-between">
                <span className="text-xs text-[#64748B]">
                  {bookmarkedQuestions.length} Saved Questions for Last-Minute Revision
                </span>
                <button
                  type="button"
                  onClick={() =>
                    onLaunchPractice('Bookmarked Revision Drill', bookmarkedQuestions)
                  }
                  className="inline-flex items-center gap-1.5 px-4 py-2 rounded-xl bg-accent text-white text-xs font-semibold"
                >
                  <span>Practice Bookmarks</span>
                  <ArrowRight className="w-3.5 h-3.5" />
                </button>
              </div>

              <div className="grid grid-cols-1 gap-3">
                {bookmarkedQuestions.map((q, idx) => (
                  <div
                    key={q.id}
                    onClick={() => onLaunchPractice('Bookmarked Revision Drill', bookmarkedQuestions, idx)}
                    className="p-3.5 sm:p-4 rounded-2xl bg-violet-50/70 dark:bg-[#181424] border border-violet-200/80 dark:border-violet-900/40 space-y-2 shadow-sm cursor-pointer hover:border-violet-400 transition-colors"
                  >
                    <div className="flex items-center justify-between text-xs">
                      <span className="font-bold text-violet-600 dark:text-violet-400 bg-violet-100 dark:bg-violet-950/60 px-2 py-0.5 rounded border border-violet-200 dark:border-violet-800/40">{q.subject}</span>
                      <span className="text-[11px] font-mono text-slate-500 dark:text-slate-400">{q.chapterName}</span>
                    </div>
                    <p className="text-xs font-medium text-slate-800 dark:text-slate-200 line-clamp-2"><MathText text={q.prompt} /></p>
                    {q.promptImage && (
                      <img
                        src={q.promptImage}
                        alt="Question preview"
                        loading="lazy"
                        className="max-h-28 w-auto rounded-lg border border-rose-200/70 dark:border-rose-900/40 bg-white object-contain"
                      />
                    )}
                    <div className="pt-1 border-t border-violet-100 dark:border-violet-950/40 flex justify-end">
                      <button
                        type="button"
                        onClick={(e) => {
                          e.stopPropagation();
                          onLaunchPractice('Bookmarked Revision Drill', bookmarkedQuestions, idx);
                        }}
                        className="text-xs font-bold text-violet-600 dark:text-violet-400 hover:underline"
                      >
                        Review &amp; Solve →
                      </button>
                    </div>
                  </div>
                ))}
              </div>
            </div>
          )}
        </div>
      )}

      {/* TAB: NCERT EXEMPLAR (PROTOTYPE) */}
      {subTab === 'exemplar' && (
        <div className="space-y-3.5">
          <div className="p-4 rounded-2xl bg-sky-50/80 dark:bg-[#0D1826] border border-sky-200 dark:border-sky-800/40 space-y-1">
            <div className="flex items-center gap-2">
              <span className="px-2 py-0.5 rounded-md bg-sky-500/15 text-sky-700 dark:text-sky-300 text-[10px] font-bold uppercase tracking-wider">
                Prototype · Class 11 Physics
              </span>
              <span className="text-[11px] font-mono text-[#64748B]">35 Questions · 8 Figures</span>
            </div>
            <h3 className="font-display font-bold text-base text-[#0F172A] dark:text-white">
              NCERT Exemplar Interactive Practice
            </h3>
            <p className="text-xs text-[#64748B]">
              Includes MCQ (Single), MCQ Multiple, and Subjective questions with cropped diagrams and hidden &ldquo;View Solution&rdquo; toggle.
            </p>
          </div>

          <div className="p-4 rounded-2xl bg-white dark:bg-[#14181F] border border-[#E5E7EB] dark:border-[#222834] shadow-sm space-y-3">
            <div className="flex items-center justify-between gap-2">
              <span className="px-2.5 py-0.5 rounded-full bg-indigo-500/10 text-indigo-600 dark:text-indigo-400 border border-indigo-500/20 text-[11px] font-bold">
                Physics · Class 11 · Ch 4
              </span>
              <span className="text-[11px] font-mono text-[#64748B]">35 Qs</span>
            </div>
            <div>
              <h4 className="font-display font-bold text-base text-[#0F172A] dark:text-white">
                Motion in a Plane (Exemplar)
              </h4>
              <p className="text-xs text-[#64748B] mt-0.5">
                10 MCQ · 5 MCQ Multiple · 20 Subjective (VSA / SA / LA) · 8 Cropped Diagrams
              </p>
            </div>
            <button
              type="button"
              onClick={async () => {
                try {
                  const res = await fetch('/exemplar_questions/class11-phy-ch04.json');
                  if (res.ok) {
                    const data: Question[] = await res.json();
                    if (Array.isArray(data) && data.length > 0) {
                      onLaunchPractice('Motion in a Plane (Exemplar)', data);
                    }
                  }
                } catch {
                  // ignore fetch error
                }
              }}
              className="w-full py-2.5 px-4 rounded-xl bg-accent hover:bg-accent-hover text-white text-xs font-bold inline-flex items-center justify-center gap-2 shadow-sm active:scale-[0.99] transition-all"
            >
              <Play className="w-3.5 h-3.5 fill-current" />
              <span>Start Exemplar Practice (35 Qs)</span>
            </button>
          </div>
        </div>
      )}
    </div>
  );
};
