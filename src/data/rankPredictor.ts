import { ExamAttempt, ExamTrack, MistakeEntry, StudyDayPlan } from '../types';

export interface RankPrediction {
  estimatedRank: number;
  totalCandidates: number;
  percentile: number;
  cutoffScore: number;
  cutoffLabel: string;
  gapToCutoff: number;
  statusText: string;
  projectedScoreAfterSprint: number;
  projectedRankAfterSprint: number;
}

const NEET_CURVE: [number, number][] = [
  [720, 1],
  [710, 240],
  [680, 8500],
  [655, 26000],
  [620, 58000],
  [580, 102000],
  [540, 158000],
  [500, 235000],
  [440, 390000],
  [360, 680000],
  [200, 1380000],
  [0, 2400000],
];

const JEE_CURVE: [number, number][] = [
  [300, 1],
  [280, 180],
  [250, 1800],
  [215, 8200],
  [195, 14000],
  [165, 32000],
  [140, 62000],
  [100, 165000],
  [60, 450000],
  [0, 1400000],
];

function interpolateCurve(curve: [number, number][], score: number): number {
  const clamped = Math.max(0, Math.min(curve[0][0], score));
  for (let i = 0; i < curve.length - 1; i++) {
    const [sHigh, rLow] = curve[i];
    const [sLow, rHigh] = curve[i + 1];
    if (clamped <= sHigh && clamped >= sLow) {
      const ratio = (sHigh - clamped) / Math.max(1, sHigh - sLow);
      return Math.round(rLow + ratio * (rHigh - rLow));
    }
  }
  return curve[curve.length - 1][1];
}

export function formatIndianNumber(num: number): string {
  return num.toLocaleString('en-IN');
}

export function predictRank(track: ExamTrack, score: number): RankPrediction {
  const isNeet = track === 'NEET';
  const totalCandidates = isNeet ? 2400000 : 1400000;
  const maxScore = isNeet ? 720 : 300;
  const cutoffScore = isNeet ? 655 : 195;
  const cutoffLabel = isNeet
    ? 'Govt MBBS Safe Zone (655+)'
    : 'NIT Top Branch / 99%ile (195+)';

  const curve = isNeet ? NEET_CURVE : JEE_CURVE;
  const estimatedRank = interpolateCurve(curve, score);
  const percentile = Number(
    Math.max(1, Math.min(99.99, ((totalCandidates - estimatedRank) / totalCandidates) * 100)).toFixed(2)
  );

  const sprintBoost = isNeet ? 44 : 24;
  const projectedScoreAfterSprint = Math.min(maxScore, score + sprintBoost);
  const projectedRankAfterSprint = interpolateCurve(curve, projectedScoreAfterSprint);
  const gapToCutoff = cutoffScore - score;

  let statusText = '';
  if (gapToCutoff <= 0) {
    statusText = isNeet
      ? 'Strong position! Tum abhi Govt MBBS safe zone mein ho — consistency rakho.'
      : 'Solid 99+ percentile trajectory! Top NIT / IIIT range pakki dikh rahi hai.';
  } else if (gapToCutoff <= (isNeet ? 120 : 40)) {
    statusText = isNeet
      ? `Cutoff se sirf ${gapToCutoff} marks door ho. 3-Day Recovery Plan aur negative control isko cover kar sakta hai.`
      : `99%ile cutoff se bas ${gapToCutoff} marks door ho. Weak chapters par 3-day sprint lagao!`;
  } else {
    statusText =
      'Foundation ban rahi hai! Pehle NCERT high-yield chapters aur silly mistakes fix karo for fast +40 jump.';
  }

  return {
    estimatedRank,
    totalCandidates,
    percentile,
    cutoffScore,
    cutoffLabel,
    gapToCutoff,
    statusText,
    projectedScoreAfterSprint,
    projectedRankAfterSprint,
  };
}

export function generateThreeDayPlan(
  track: ExamTrack,
  latestAttempt: ExamAttempt | undefined,
  mistakes: Record<string, MistakeEntry>
): StudyDayPlan[] {
  const isNeet = track === 'NEET';
  const defaultChapters = isNeet
    ? [
        { id: 'neet-phy-elec', name: 'Electrostatics & Capacitance' },
        { id: 'neet-chem-bond', name: 'Chemical Bonding & Molecular Structure' },
        { id: 'neet-bio-mol', name: 'Molecular Basis of Inheritance' },
      ]
    : [
        { id: 'jee-math-calc', name: 'Definite Integration & Area' },
        { id: 'jee-chem-coord', name: 'Coordination Compounds' },
        { id: 'jee-phy-mod', name: 'Modern Physics & Semiconductors' },
      ];

  const weakIds = latestAttempt?.weakChapterIds?.length
    ? latestAttempt.weakChapterIds
    : defaultChapters.map((c) => c.id);
  const weakNames = latestAttempt?.weakChapterNames?.length
    ? latestAttempt.weakChapterNames
    : defaultChapters.map((c) => c.name);

  const mistakeCount = Object.keys(mistakes).length;
  const negLost = latestAttempt?.negativeMarksLost ?? (isNeet ? 26 : 16);

  return [
    {
      day: 1,
      label: 'Day 1 · Recovery',
      headline: 'Stop Negative Marking & Fix Top Weak Chapter',
      focusSummary: `Pichle paper mein -${negLost} marks negatives mein gaye. Aaj sabse pehle ${weakNames[0]} aur Mistake Bank clean karo.`,
      tasks: [
        {
          id: `${track.toLowerCase()}-d1-t1`,
          title: `Solve Targeted PYQs: ${weakNames[0]}`,
          subtitle: 'High-weightage 20-Yr questions se apni speed aur concept pakka karo.',
          tag: '+16 Marks Potential',
          durationMin: 35,
          actionType: 'practice_weak',
          chapterId: weakIds[0],
          chapterName: weakNames[0],
        },
        {
          id: `${track.toLowerCase()}-d1-t2`,
          title: `Clear Mistake Bank (${Math.max(2, mistakeCount)} Saved Traps)`,
          subtitle: 'Jo questions pichle practice ya test mein galat hue, unhe dobara bina galti solve karo.',
          tag: 'Save Negatives',
          durationMin: 20,
          actionType: 'mistake_drill',
        },
      ],
    },
    {
      day: 2,
      label: 'Day 2 · Concept Patch',
      headline: `Deep NCERT Hinglish Patch: ${weakNames[1] ?? defaultChapters[1].name}`,
      focusSummary:
        'Aaj naye chapters ke bajaye weak formula traps aur statement questions ke quick NCERT Hinglish summaries revise karo.',
      tasks: [
        {
          id: `${track.toLowerCase()}-d2-t1`,
          title: `2-Min NCERT Hinglish Cheat-Sheet`,
          subtitle: isNeet
            ? 'Gaussian Shell E=0, MOT Paramagnetism & Pol III NCERT exceptions revise karo.'
            : 'King Property Definite Integral, MOT Bond Order Tricks & |adj(A)| formulas.',
          tag: 'AI Summary',
          durationMin: 15,
          actionType: 'concept_sheet',
          chapterId: weakIds[1] ?? defaultChapters[1].id,
          chapterName: weakNames[1] ?? defaultChapters[1].name,
        },
        {
          id: `${track.toLowerCase()}-d2-t2`,
          title: `Practice PYQs: ${weakNames[1] ?? defaultChapters[1].name}`,
          subtitle: 'Exam-level statement aur match questions par confidence lock karo.',
          tag: '+14 Marks Potential',
          durationMin: 30,
          actionType: 'practice_weak',
          chapterId: weakIds[1] ?? defaultChapters[1].id,
          chapterName: weakNames[1] ?? defaultChapters[1].name,
        },
      ],
    },
    {
      day: 3,
      label: 'Day 3 · Pre-Exam Sprint',
      headline: 'Mixed High-Yield Booster Drill Before Next Live Exam',
      focusSummary: `Kal Real ${track} Live Exam hai! Aaj mixed questions ka rapid booster set lagao taaki mind exam mode mein set ho jaye.`,
      tasks: [
        {
          id: `${track.toLowerCase()}-d3-t1`,
          title: `3rd Weak Chapter Drill: ${weakNames[2] ?? defaultChapters[2].name}`,
          subtitle: 'High-ROI chapter ke aakhri 20-year PYQ traps revise karo.',
          tag: '+14 Marks Potential',
          durationMin: 25,
          actionType: 'practice_weak',
          chapterId: weakIds[2] ?? defaultChapters[2].id,
          chapterName: weakNames[2] ?? defaultChapters[2].name,
        },
        {
          id: `${track.toLowerCase()}-d3-t2`,
          title: 'Mixed Syllabus Accuracy Booster (All Subjects)',
          subtitle: 'Subject switching ki practice — bina time waste kiye +4 nikalne ki aadat.',
          tag: 'Final Warmup',
          durationMin: 20,
          actionType: 'booster_quiz',
        },
      ],
    },
    {
      day: 4,
      label: 'Day 4 · Exam Day',
      headline: `Appear in Real ${track} Live Mock #4`,
      focusSummary: 'Target: Silly mistakes ko 50% kam karna aur apna score boost karke rank upar le jaana!',
      tasks: [],
    },
  ];
}
