import { Question, Subject } from '../types';
import { extractExpectedUnit } from './numericalAnswer';

export interface AntiCheatReport {
  tabSwitches: number;
  devtoolsAttempts: number;
  autoSubmitted: boolean;
  flagged: boolean;
  flagReason?: string;
}

/**
 * Strips answer keys, explanations, mentor notes, and solution images from questions
 * before passing them into ExamHallView so DevTools/React state inspection cannot leak answers.
 */
export function stripQuestionAnswers(questions: Question[]): Question[] {
  return questions.map((q) => ({
    ...q,
    correctIndex: -1,
    correctIndices: undefined,
    numericalAnswer: undefined,
    solutionSteps: [],
    solutionImage: undefined,
    hinglishMentorNote: '',
    shortcutTrick: '',
  }));
}

/**
 * Pre-extracts expected display units for Numerical questions before stripping numericalAnswer.
 */
export function extractUnitMap(questions: Question[]): Record<string, string | null> {
  const map: Record<string, string | null> = {};
  for (const q of questions) {
    if (q.numericalAnswer !== undefined) {
      map[q.id] = extractExpectedUnit(q.numericalAnswer);
    }
  }
  return map;
}

function hashSeed(seed: string): number {
  let h = 2166136261;
  for (let i = 0; i < seed.length; i++) {
    h ^= seed.charCodeAt(i);
    h = Math.imul(h, 16777619);
  }
  return h >>> 0;
}

function mulberry32(a: number) {
  return function () {
    let t = (a += 0x6d2b79f5);
    t = Math.imul(t ^ (t >>> 15), t | 1);
    t ^= t + Math.imul(t ^ (t >>> 7), t | 61);
    return ((t ^ (t >>> 14)) >>> 0) / 4294967296;
  };
}

/**
 * Deterministically shuffles questions within each subject group using a student+exam seed,
 * preserving subject ordering while preventing answer-key sharing across students.
 */
export function shuffleExamQuestions(questions: Question[], seed: string): Question[] {
  const rng = mulberry32(hashSeed(seed));
  const subjectOrder: Subject[] = [];
  const buckets = new Map<Subject, Question[]>();

  for (const q of questions) {
    if (!buckets.has(q.subject)) {
      subjectOrder.push(q.subject);
      buckets.set(q.subject, []);
    }
    buckets.get(q.subject)!.push(q);
  }

  const result: Question[] = [];
  for (const subj of subjectOrder) {
    const arr = [...(buckets.get(subj) ?? [])];
    for (let i = arr.length - 1; i > 0; i--) {
      const j = Math.floor(rng() * (i + 1));
      [arr[i], arr[j]] = [arr[j], arr[i]];
    }
    result.push(...arr);
  }
  return result;
}

/**
 * Evaluates proctoring telemetry & speed heuristics to flag suspicious attempts.
 */
export function evaluateAntiCheatFlags(
  tabSwitches: number,
  devtoolsAttempts: number,
  questionCount: number,
  timeSpentMin: number,
  accuracyPercent: number,
  autoSubmitted = false
): AntiCheatReport {
  let flagReason: string | undefined;

  if (tabSwitches >= 3) {
    flagReason = 'Exceeded tab switch limit (3/3)';
  } else if (devtoolsAttempts >= 2) {
    flagReason = 'Blocked developer/copy actions repeated';
  } else if (questionCount >= 45 && timeSpentMin < 10 && accuracyPercent >= 85) {
    flagReason = 'Unrealistically fast high-accuracy completion';
  }

  return {
    tabSwitches,
    devtoolsAttempts,
    autoSubmitted,
    flagged: Boolean(flagReason),
    flagReason,
  };
}
