import { ExamAttempt, ExamTrack, LiveExamMeta } from '../types';

const NEET_TEACHER_NOTES = [
  {
    title: 'Post-Exam Mentor Briefing #1 — Speed & Silly Mistake Control',
    duration: '03:12',
    summary:
      'Biology accuracy par dhyan do aur Physics calculations mein negative marking roko. Agle 3 din AI Recovery Plan follow karo.',
  },
  {
    title: 'Post-Exam Mentor Briefing #2 — Assertion-Reason Accuracy',
    duration: '02:48',
    summary:
      'Option mark karne se pehle Statement I aur II ke beech "because" check karna seekho. Weak chapters ki NCERT read karo.',
  },
  {
    title: 'Post-Exam Mentor Briefing #3 — Closing the 600+ Cutoff Gap',
    duration: '03:35',
    summary:
      'Negative marks kam karne aur weak chapters patch karne se agle Live Mock mein score jump karega.',
  },
];

const JEE_TEACHER_NOTES = [
  {
    title: 'Post-Exam Mentor Briefing #1 — Numerical Section-B Strategy',
    duration: '03:05',
    summary:
      'Numerical Section-B mein calculation accuracy sabse important hai. 2 minute se zyada kisi single question par mat phanso.',
  },
  {
    title: 'Post-Exam Mentor Briefing #2 — Climbing Towards 99%ile',
    duration: '02:54',
    summary:
      'Silly errors roko. Weak chapters ko 3-day recovery sprint mein revise karke agle paper mein target badhao.',
  },
  {
    title: 'Post-Exam Mentor Briefing #3 — Breaking the 210 Barrier',
    duration: '03:20',
    summary:
      'High accuracy maintain karo aur AI weakness diagnostics se weak topics ko practice karo.',
  },
];

const FIFTEEN_SCHEDULE: {
  num: number;
  gap: string;
  date: string;
  neetSyl: string;
  jeeSyl: string;
}[] = [
  {
    num: 1,
    gap: 'Series Opener',
    date: 'LIVE NOW · Free Diagnostic',
    neetSyl: 'Full Syllabus NTA Simulation #1 (NCERT Line-by-Line & Digital OMR)',
    jeeSyl: 'Full Syllabus Shift Simulation #1 (NTA CBT Pattern & Numericals)',
  },
  {
    num: 2,
    gap: '+4 Days Gap',
    date: 'Nov 24, 2026 · 02:00 PM',
    neetSyl: 'Real Mock #2 (High-Yield Class 11 Core Chapters)',
    jeeSyl: 'Real Mock #2 (Mechanics, Physical Chem & Calculus Focus)',
  },
  {
    num: 3,
    gap: '+4 Days Gap',
    date: 'Nov 28, 2026 · 02:00 PM',
    neetSyl: 'Real Mock #3 (Class 12 High-Weightage Chapters)',
    jeeSyl: 'Real Mock #3 (Electrodynamics, Organic & Algebra Focus)',
  },
  {
    num: 4,
    gap: '+4 Days Gap',
    date: 'Dec 02, 2026 · 02:00 PM',
    neetSyl: 'Real Mock #4 (Assertion-Reason & NCERT Match Special)',
    jeeSyl: 'Real Mock #4 (Section-B Numerical Accuracy Special)',
  },
  {
    num: 5,
    gap: '+4 Days Gap',
    date: 'Dec 06, 2026 · 02:00 PM',
    neetSyl: 'Real Mock #5 (High-Yield NCERT Trap Edition)',
    jeeSyl: 'Real Mock #5 (NTA High Weightage Blueprint)',
  },
  {
    num: 6,
    gap: '+4 Days Gap',
    date: 'Dec 10, 2026 · 02:00 PM',
    neetSyl: 'Real Mock #6 (Heavy Assertion-Reason & Organic)',
    jeeSyl: 'Real Mock #6 (Calculus & Electrodynamics Focus)',
  },
  {
    num: 7,
    gap: '+4 Days Gap',
    date: 'Dec 14, 2026 · 02:00 PM',
    neetSyl: 'Real Mock #7 (Class 11 Dominated Paper)',
    jeeSyl: 'Real Mock #7 (Class 11 Heavy + Numericals)',
  },
  {
    num: 8,
    gap: '+4 Days Gap',
    date: 'Dec 18, 2026 · 02:00 PM',
    neetSyl: 'Real Mock #8 (Mid-Series Mega All-India Test)',
    jeeSyl: 'Real Mock #8 (Mid-Series 99%ile Challenge)',
  },
  {
    num: 9,
    gap: '+4 Days Gap',
    date: 'Dec 22, 2026 · 02:00 PM',
    neetSyl: 'Real Mock #9 (NCERT Line-by-Line Biology + Modern Physics)',
    jeeSyl: 'Real Mock #9 (Coordination + Vectors + Optics)',
  },
  {
    num: 10,
    gap: '+4 Days Gap',
    date: 'Dec 26, 2026 · 02:00 PM',
    neetSyl: 'Real Mock #10 (Speed Test — Lengthy Calculations)',
    jeeSyl: 'Real Mock #10 (Tricky Statement & Matrix Set)',
  },
  {
    num: 11,
    gap: '+4 Days Gap',
    date: 'Dec 30, 2026 · 02:00 PM',
    neetSyl: 'Real Mock #11 (Toppers Rank Booster Paper)',
    jeeSyl: 'Real Mock #11 (IIT-Level Physics Focus)',
  },
  {
    num: 12,
    gap: '+4 Days Gap',
    date: 'Jan 03, 2027 · 02:00 PM',
    neetSyl: 'Real Mock #12 (2024–26 Exact Replica Blueprint)',
    jeeSyl: 'Real Mock #12 (NTA Tough Shift Replica)',
  },
  {
    num: 13,
    gap: '+4 Days Gap',
    date: 'Jan 07, 2027 · 02:00 PM',
    neetSyl: 'Real Mock #13 (Zero-Negative Accuracy Challenge)',
    jeeSyl: 'Real Mock #13 (High Accuracy Numericals)',
  },
  {
    num: 14,
    gap: '+4 Days Gap',
    date: 'Jan 11, 2027 · 02:00 PM',
    neetSyl: 'Real Mock #14 (Pre-Finale Confidence Builder)',
    jeeSyl: 'Real Mock #14 (Pre-Finale Rank Predictor)',
  },
  {
    num: 15,
    gap: '+4 Days Gap',
    date: 'Jan 15, 2027 · 02:00 PM',
    neetSyl: 'Grand Finale Real Exam #15 (All-India Final Simulation)',
    jeeSyl: 'Grand Finale Real Exam #15 (All-India Final Shift Simulation)',
  },
];

function formatScheduledDate(daysFromNow: number): string {
  const d = new Date(Date.now() + daysFromNow * 86400000);
  const datePart = d.toLocaleDateString('en-US', {
    month: 'short',
    day: '2-digit',
    year: 'numeric',
  });
  return `${datePart} · 02:00 PM`;
}

function buildExamsForTrack(track: 'NEET' | 'JEE'): LiveExamMeta[] {
  const isNeet = track === 'NEET';
  const notes = isNeet ? NEET_TEACHER_NOTES : JEE_TEACHER_NOTES;
  const totalMarks = isNeet ? 720 : 300;
  const baseAspirants = isNeet ? 18420 : 12650;

  return FIFTEEN_SCHEDULE.map((item, idx) => {
    const isLive = item.num === 1;
    const note = notes[idx % notes.length];
    return {
      id: `${track.toLowerCase()}-mock-${item.num}`,
      track,
      number: item.num,
      title: `Real ${track} Live Exam #${item.num}`,
      dateLabel: isLive ? 'Open Anytime' : formatScheduledDate((item.num - 1) * 4),
      gapLabel: item.gap,
      syllabus: isNeet ? item.neetSyl : item.jeeSyl,
      durationMin: 180,
      totalMarks,
      status: isLive ? 'live' : 'upcoming',
      isFreeDemo: item.num === 1,
      aspirantsLive: baseAspirants + idx * 850,
      teacherNoteTitle: note.title,
      teacherNoteDuration: note.duration,
      teacherNoteSummary: note.summary,
      ...(isNeet && item.num === 1
        ? {
            pdfUrl: '/neet_mocks/RankPulse_NEET_2026_All_India_Practice_Set_01.pdf',
            pdfFileName: 'RankPulse_NEET_2026_All_India_Practice_Set_01.pdf',
            pdfSizeBytes: 178688,
          }
        : isNeet && item.num === 2
        ? {
            pdfUrl: '/neet_mocks/RankPulse_NEET_2026_All_India_Practice_Set_02.pdf',
            pdfFileName: 'RankPulse_NEET_2026_All_India_Practice_Set_02.pdf',
            pdfSizeBytes: 171110,
          }
        : isNeet && item.num === 3
        ? {
            pdfUrl: '/neet_mocks/RankPulse_NEET_2026_All_India_Practice_Set_03.pdf',
            pdfFileName: 'RankPulse_NEET_2026_All_India_Practice_Set_03.pdf',
            pdfSizeBytes: 173576,
          }
        : isNeet && item.num === 4
        ? {
            pdfUrl: '/neet_mocks/RankPulse_NEET_2026_All_India_Practice_Set_04.pdf',
            pdfFileName: 'RankPulse_NEET_2026_All_India_Practice_Set_04.pdf',
            pdfSizeBytes: 196138,
          }
        : isNeet && item.num === 5
        ? {
            pdfUrl: '/neet_mocks/RankPulse_NEET_2026_All_India_Practice_Set_05.pdf',
            pdfFileName: 'RankPulse_NEET_2026_All_India_Practice_Set_05.pdf',
            pdfSizeBytes: 203565,
          }
        : isNeet && item.num === 6
        ? {
            pdfUrl: '/neet_mocks/RankPulse_NEET_2026_All_India_Practice_Set_06.pdf',
            pdfFileName: 'RankPulse_NEET_2026_All_India_Practice_Set_06.pdf',
            pdfSizeBytes: 212449,
          }
        : isNeet && item.num === 7
        ? {
            pdfUrl: '/neet_mocks/RankPulse_NEET_2026_All_India_Practice_Set_07.pdf',
            pdfFileName: 'RankPulse_NEET_2026_All_India_Practice_Set_07.pdf',
            pdfSizeBytes: 220289,
          }
        : isNeet && item.num === 8
        ? {
            pdfUrl: '/neet_mocks/RankPulse_NEET_2026_All_India_Practice_Set_08.pdf',
            pdfFileName: 'RankPulse_NEET_2026_All_India_Practice_Set_08.pdf',
            pdfSizeBytes: 229742,
          }
        : isNeet && item.num === 9
        ? {
            pdfUrl: '/neet_mocks/RankPulse_NEET_2026_All_India_Practice_Set_09.pdf',
            pdfFileName: 'RankPulse_NEET_2026_All_India_Practice_Set_09.pdf',
            pdfSizeBytes: 224959,
          }
        : isNeet && item.num === 10
        ? {
            pdfUrl: '/neet_mocks/RankPulse_NEET_2026_All_India_Practice_Set_10.pdf',
            pdfFileName: 'RankPulse_NEET_2026_All_India_Practice_Set_10.pdf',
            pdfSizeBytes: 207062,
          }
        : {}),
    };
  });
}

export const LIVE_EXAMS: LiveExamMeta[] = [
  ...buildExamsForTrack('NEET'),
  ...buildExamsForTrack('JEE'),
];

/**
 * Computes the upcoming Sunday 2:00 PM target date for the Sunday Mega Test countdown.
 */
export function getNextSundayTarget(now = new Date()): Date {
  const target = new Date(now);
  const day = target.getDay(); // 0 = Sunday
  const daysUntilSunday = day === 0 && target.getHours() < 17 ? 0 : (7 - day) % 7 || 7;
  target.setDate(target.getDate() + daysUntilSunday);
  target.setHours(14, 0, 0, 0);
  return target;
}

/**
 * Returns metadata for the free Sunday Mega Test (tracked separately from the 15 paid mocks).
 */
export function getSundayMegaExamMeta(track: ExamTrack): LiveExamMeta {
  const isNeet = track === 'NEET';
  const nextSun = getNextSundayTarget();
  const dateStr = nextSun.toLocaleDateString('en-IN', {
    day: '2-digit',
    month: 'short',
  });

  const note = isNeet ? NEET_TEACHER_NOTES[0] : JEE_TEACHER_NOTES[0];

  return {
    id: isNeet ? 'neet-sunday-mega' : 'jee-sunday-mega',
    track,
    number: 10,
    title: isNeet ? 'Sunday Mega Test · NEET UG' : 'Sunday Mega Test · JEE Main',
    dateLabel: `Sunday · ${dateStr} · 2:00 PM`,
    gapLabel: 'Weekly Mega Event',
    durationMin: isNeet ? 200 : 180,
    totalMarks: isNeet ? 720 : 300,
    status: 'live',
    aspirantsLive: 0,
    teacherNoteTitle: note.title,
    teacherNoteDuration: note.duration,
    teacherNoteSummary: note.summary,
    syllabus: isNeet
      ? 'Full Syllabus · Physics, Chemistry & Biology'
      : 'Full Syllabus · Physics, Chemistry & Mathematics',
  };
}

// Pure zero attempts initial state - Real attempts only created when student actually takes the test!
export const INITIAL_ATTEMPTS: ExamAttempt[] = [];
