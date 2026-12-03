export type ExamTrack = 'NEET' | 'JEE';

export type Subject = 'Physics' | 'Chemistry' | 'Biology' | 'Mathematics';

export type QuestionFormat =
  | 'MCQ'
  | 'MCQ Multiple'
  | 'Subjective'
  | 'Assertion-Reason'
  | 'Statement'
  | 'Match'
  | 'Numerical';

export type MistakeReason =
  | 'Silly Mistake'
  | 'Forgot Formula'
  | 'Weak Concept'
  | 'Time Pressure';

export type PlanTier = 'FREE' | 'PYQ_49' | 'PRO_499' | 'ULTRA_999';

export type NavTab = 'home' | 'pyqs' | 'exams' | 'plan' | 'profile';

export interface Question {
  id: string;
  track: ExamTrack;
  subject: Subject;
  chapterId: string;
  chapterName: string;
  ncertRef: string;
  yearTag: string;
  format: QuestionFormat;
  difficulty: 'Easy' | 'Moderate' | 'Tough';
  prompt: string;
  promptImage?: string;
  options?: string[];
  optionImages?: string[];
  correctIndex?: number;
  correctIndices?: number[];
  numericalAnswer?: string;
  solutionSteps: string[];
  hinglishMentorNote: string;
  shortcutTrick: string;
  solutionImage?: string;
  pdfUrl?: string;
  pdfPage?: number;
  hasDiagram?: boolean;
}

export interface ChapterInfo {
  id: string;
  track: ExamTrack;
  subject: Subject;
  name: string;
  classLevel: '11' | '12';
  ncertRef: string;
  pyqCount: number;
  highYield: string;
  initialSolved: number;
  pdfUrl?: string;
  pdfFileName?: string;
  pdfSizeBytes?: number;
  pageCount?: number;
  examType?: 'MAIN' | 'ADVANCED';
}

export interface MixedSet {
  id: string;
  track: ExamTrack;
  title: string;
  subtitle: string;
  badge: string;
  questionCount: number;
  durationMin: number;
  filterSubject?: Subject | 'ALL';
  filterFormat?: QuestionFormat | 'ALL';
  pdfUrl?: string;
  pdfFileName?: string;
  pdfSizeBytes?: number;
}

export interface LiveExamMeta {
  id: string;
  track: ExamTrack;
  number: number;
  title: string;
  dateLabel: string;
  gapLabel: string;
  syllabus: string;
  durationMin: number;
  totalMarks: number;
  status: 'completed' | 'live' | 'upcoming';
  isFreeDemo?: boolean;
  aspirantsLive: number;
  teacherNoteTitle: string;
  teacherNoteDuration: string;
  teacherNoteSummary: string;
  pdfUrl?: string;
  pdfFileName?: string;
  pdfSizeBytes?: number;
}

export interface SubjectScore {
  subject: Subject;
  score: number;
  maxScore: number;
  correct: number;
  wrong: number;
  unattempted: number;
}

export interface ExamAttempt {
  examId: string;
  track: ExamTrack;
  examTitle: string;
  dateLabel: string;
  score: number;
  maxScore: number;
  correctCount: number;
  wrongCount: number;
  unattemptedCount: number;
  negativeMarksLost: number;
  accuracyPercent: number;
  subjectBreakdown: SubjectScore[];
  weakChapterIds: string[];
  weakChapterNames: string[];
  mistakeSummaries?: {
    subject: Subject;
    chapterId: string;
    chapterName: string;
    promptSnippet: string;
    status: 'wrong' | 'skipped';
  }[];
  timeSpentMin: number;
}

export interface MistakeEntry {
  questionId: string;
  chapterId: string;
  chapterName: string;
  subject: Subject;
  reason?: MistakeReason;
  lastAttemptedAt: number;
  question?: Question;
}

export interface StudyTask {
  id: string;
  title: string;
  subtitle: string;
  tag: string;
  durationMin: number;
  actionType: 'practice_weak' | 'concept_sheet' | 'mistake_drill' | 'booster_quiz';
  chapterId?: string;
  chapterName?: string;
}

export interface StudyDayPlan {
  day: 1 | 2 | 3 | 4;
  label: string;
  headline: string;
  focusSummary: string;
  topicsToRevise?: string[];
  tasks: StudyTask[];
}

export interface OwnerContentState {
  customQuestions: Question[];
  customLiveExams: LiveExamMeta[];
  customMixedSets: MixedSet[];
}

export type BookmarkTag = 'Tricky' | 'Formula' | 'Must Revise' | 'Silly Trap';

export interface BookmarkMeta {
  tag?: BookmarkTag;
  mastered?: boolean;
}

export interface DailyProgressStat {
  date: string; // Local YYYY-MM-DD
  correct: number;
  wrong: number;
  timeSpentSec: number;
  testsTaken?: number;
}

export interface DailyGoalsConfig {
  pyqTarget: number;  // 0 means unset
  testTarget: number; // 0 means unset
}

export interface AppSettings {
  questionOrder: 'newest' | 'oldest' | 'shuffled';
  timeFormat: 'hms' | 'ms';
  vibrationOnWrong: boolean;
  showPredictedPercentile: boolean;
  dailyReminderNotif: boolean;
}

export interface AppState {
  isAuthenticated?: boolean;
  userEmail?: string;
  authProvider?: 'email' | 'google';
  onboarded: boolean;
  studentName: string;
  track: ExamTrack;
  targetYear: '2027' | '2028';
  targetScore: number;
  theme: 'light' | 'dark';
  planTier: PlanTier;
  streakDays: number;
  bookmarks: string[];
  bookmarkQuestions?: Record<string, Question>;
  bookmarkMeta?: Record<string, BookmarkMeta>;
  mistakes: Record<string, MistakeEntry>;
  solvedQuestionIds: string[];
  attempts: ExamAttempt[];
  completedTaskIds: string[];
  ownerContent: OwnerContentState;
  dailyProgress?: Record<string, DailyProgressStat>;
  dailyGoals?: DailyGoalsConfig;
  settings?: AppSettings;
}
