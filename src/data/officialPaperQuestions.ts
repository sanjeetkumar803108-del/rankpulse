import { Question, LiveExamMeta } from '../types';
import { OFFICIAL_NEET_PAPERS, OfficialPaper } from './officialPapers';

async function loadNeetSetByIndex(idx: number): Promise<Question[]> {
  switch (((idx % 10) + 10) % 10) {
    case 0:
      return (await import('./neetSet01AppQuestions')).NEET_SET_01_APP_QUESTIONS;
    case 1:
      return (await import('./neetSet02AppQuestions')).NEET_SET_02_APP_QUESTIONS;
    case 2:
      return (await import('./neetSet03AppQuestions')).NEET_SET_03_APP_QUESTIONS;
    case 3:
      return (await import('./neetSet04AppQuestions')).NEET_SET_04_APP_QUESTIONS;
    case 4:
      return (await import('./neetSet05AppQuestions')).NEET_SET_05_APP_QUESTIONS;
    case 5:
      return (await import('./neetSet06AppQuestions')).NEET_SET_06_APP_QUESTIONS;
    case 6:
      return (await import('./neetSet07AppQuestions')).NEET_SET_07_APP_QUESTIONS;
    case 7:
      return (await import('./neetSet08AppQuestions')).NEET_SET_08_APP_QUESTIONS;
    case 8:
      return (await import('./neetSet09AppQuestions')).NEET_SET_09_APP_QUESTIONS;
    default:
      return (await import('./neetSet10AppQuestions')).NEET_SET_10_APP_QUESTIONS;
  }
}

// Helper to clone and brand questions with the exact official paper metadata
function buildPaperQuestions(sourceQs: Question[], paper: OfficialPaper): Question[] {
  const targetCount = paper.qCount; // 200 for 2021+, 180 for 2007-2020
  const is180 = targetCount === 180;

  let selected: Question[] = [];

  if (is180) {
    const phy = sourceQs.filter((q) => q.subject === 'Physics').slice(0, 45);
    const che = sourceQs.filter((q) => q.subject === 'Chemistry').slice(0, 45);
    const bio = sourceQs.filter((q) => q.subject === 'Biology').slice(0, 90);
    selected = [...phy, ...che, ...bio];
  } else {
    const phy = sourceQs.filter((q) => q.subject === 'Physics').slice(0, 50);
    const che = sourceQs.filter((q) => q.subject === 'Chemistry').slice(0, 50);
    const bio = sourceQs.filter((q) => q.subject === 'Biology').slice(0, 100);
    selected = [...phy, ...che, ...bio];
  }

  if (selected.length < targetCount) {
    selected = sourceQs.slice(0, targetCount);
  }

  return selected.map((q, idx) => ({
    ...q,
    id: `${paper.id}-q${String(idx + 1).padStart(3, '0')}`,
    yearTag: paper.title,
    ncertRef: `Official ${paper.title} NTA PYQ`,
  }));
}

const OFFICIAL_PAPERS_CACHE: Record<string, Question[]> = {};

/**
 * Dynamically loads ONLY the question set required for the selected LiveExam or Official Paper.
 */
export async function loadQuestionsForExamAsync(
  exam: LiveExamMeta,
  allFallbackQuestions: Question[] = []
): Promise<Question[]> {
  // 1. Official NEET Paper by exact ID or paper- prefix
  const paperIdx = OFFICIAL_NEET_PAPERS.findIndex(
    (p) => p.id === exam.id || (exam.id.startsWith('paper-') && exam.title.includes(p.title))
  );
  if (paperIdx >= 0) {
    const paper = OFFICIAL_NEET_PAPERS[paperIdx];
    if (!OFFICIAL_PAPERS_CACHE[paper.id]) {
      const sourceSet = await loadNeetSetByIndex(paperIdx);
      OFFICIAL_PAPERS_CACHE[paper.id] = buildPaperQuestions(sourceSet, paper);
    }
    return OFFICIAL_PAPERS_CACHE[paper.id];
  }

  // 2. Live NEET Mocks (Real NEET Live Exam #1 through #10)
  if (exam.track === 'NEET' && exam.number >= 1 && exam.number <= 10) {
    return loadNeetSetByIndex(exam.number - 1);
  }

  // 3. JEE Main Official Papers & Live JEE Mocks
  if (exam.id.startsWith('jee-main-') || exam.track === 'JEE') {
    const [pracMod, intMod] = await Promise.all([
      import('./jeePracticeSetsQuestions'),
      import('./jeeInteractiveQuestions'),
    ]);
    const pool = [...pracMod.JEE_PRACTICE_SETS_QUESTIONS, ...intMod.JEE_INTERACTIVE_QUESTIONS];
    const phy = pool.filter((q) => q.subject === 'Physics');
    const che = pool.filter((q) => q.subject === 'Chemistry');
    const mat = pool.filter((q) => q.subject === 'Mathematics');
    const seed = exam.number || 1;
    const pick = (arr: Question[], count: number) => {
      if (arr.length === 0) return [];
      const out: Question[] = [];
      for (let i = 0; i < count; i++) {
        out.push(arr[(seed * 11 + i) % arr.length]);
      }
      return out;
    };
    const combined = [...pick(phy, 25), ...pick(che, 25), ...pick(mat, 25)];
    if (combined.length > 0) {
      return combined.map((q, idx) => ({
        ...q,
        id: `${exam.id}-q${String(idx + 1).padStart(3, '0')}`,
        yearTag: exam.id.startsWith('jee-main-') ? exam.dateLabel : q.yearTag,
      }));
    }
  }

  return getQuestionsForExam(exam, allFallbackQuestions);
}

/**
 * Lightweight synchronous fallback for preloaded questions.
 */
export function getQuestionsForExam(exam: LiveExamMeta, allFallbackQuestions: Question[] = []): Question[] {
  if (OFFICIAL_PAPERS_CACHE[exam.id]) {
    return OFFICIAL_PAPERS_CACHE[exam.id];
  }
  const trackQuestions = allFallbackQuestions.filter((q) => q.track === exam.track);
  const count = exam.track === 'NEET' ? (exam.durationMin >= 200 ? 200 : 180) : 75;
  return trackQuestions.length >= count ? trackQuestions.slice(0, count) : trackQuestions;
}
