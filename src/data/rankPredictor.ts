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
  mistakes: Record<string, MistakeEntry>,
  nextExamTitle?: string
): StudyDayPlan[] {
  if (!latestAttempt) {
    return [];
  }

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

  const trackMistakes = Object.values(mistakes).filter(
    (m) =>
      m.question?.track === track ||
      m.chapterId.startsWith(track === 'NEET' ? 'neet-' : 'jee-')
  );
  const trackMistakeCount = trackMistakes.length;

  const hasWeak = Boolean(latestAttempt.weakChapterIds?.length);
  const weakIds = hasWeak
    ? latestAttempt.weakChapterIds
    : defaultChapters.map((c) => c.id);
  const weakNames =
    hasWeak && latestAttempt.weakChapterNames?.length
      ? latestAttempt.weakChapterNames
      : defaultChapters.map((c) => c.name);

  const idPrefix = `${latestAttempt.examId}::`;
  const negLost = Math.max(0, latestAttempt.negativeMarksLost ?? 0);
  const targetJump = Math.min(latestAttempt.maxScore, latestAttempt.score + (isNeet ? 40 : 24));
  const resolvedNextTitle = nextExamTitle?.trim() || `Next ${track} Live Exam`;

  return [
    {
      day: 1,
      label: 'Day 1 · Recovery',
      headline: hasWeak
        ? `Fix Top Weak Chapter: ${weakNames[0]}`
        : `High-Yield Accuracy Drill: ${weakNames[0]}`,
      focusSummary:
        negLost > 0
          ? `Pichle test (${latestAttempt.examTitle}) mein -${negLost} marks negatives mein gaye. Pehle ${weakNames[0]} aur saved mistakes fix karo.`
          : `Pichle test (${latestAttempt.examTitle}) mein 0 negative marks! Ab speed aur accuracy aur strong karo.`,
      tasks: [
        {
          id: `${idPrefix}d1-t1`,
          title: hasWeak
            ? `Solve Targeted PYQs: ${weakNames[0]}`
            : `High-Yield Practice: ${weakNames[0]}`,
          subtitle: 'Exact chapter PYQs solve karke weak concept aur speed lock karo.',
          tag: hasWeak ? 'Top Weak Chapter' : 'High-Yield PYQs',
          durationMin: 35,
          actionType: 'practice_weak',
          chapterId: weakIds[0],
          chapterName: weakNames[0],
        },
        trackMistakeCount > 0
          ? {
              id: `${idPrefix}d1-t2`,
              title: `Clear Mistake Bank (${trackMistakeCount} Saved)`,
              subtitle:
                'Jo questions ab tak galat hue hain, unhe dobara solve karke negative traps khatam karo.',
              tag: 'Negative Control',
              durationMin: 20,
              actionType: 'mistake_drill',
            }
          : {
              id: `${idPrefix}d1-t2`,
              title: `Accuracy & Speed Drill (${track})`,
              subtitle: 'Mixed timed questions solve karke question selection aur speed sharp karo.',
              tag: 'Speed Check',
              durationMin: 20,
              actionType: 'booster_quiz',
            },
      ],
    },
    {
      day: 2,
      label: 'Day 2 · Concept Patch',
      headline: `Concept Reinforcement: ${weakNames[1] ?? defaultChapters[1].name}`,
      focusSummary:
        'Aaj second priority chapter ke PYQs aur mixed subject transitions par focus karo taaki silly errors band hon.',
      tasks: [
        {
          id: `${idPrefix}d2-t1`,
          title: `Solve PYQs: ${weakNames[1] ?? defaultChapters[1].name}`,
          subtitle: 'Concept traps aur multi-step questions par pakad mazboot karo.',
          tag: 'Concept Patch',
          durationMin: 30,
          actionType: 'practice_weak',
          chapterId: weakIds[1] ?? defaultChapters[1].id,
          chapterName: weakNames[1] ?? defaultChapters[1].name,
        },
        {
          id: `${idPrefix}d2-t2`,
          title: `Mixed Subject Drill (${track})`,
          subtitle: 'Alag-alag subjects ke beech fast mental switch karne ki practice.',
          tag: 'Accuracy Builder',
          durationMin: 25,
          actionType: 'booster_quiz',
        },
      ],
    },
    {
      day: 3,
      label: 'Day 3 · Pre-Exam Sprint',
      headline: 'Final Revision & Exam-Mode Warmup',
      focusSummary:
        'Agle live exam se pehle aakhri priority chapter revise karo aur mixed full-syllabus warmup set lagao.',
      tasks: [
        {
          id: `${idPrefix}d3-t1`,
          title: `Final Revision: ${weakNames[2] ?? defaultChapters[2].name}`,
          subtitle: 'High-ROI PYQs solve karke exam se pehle confidence lock karo.',
          tag: 'Final Revision',
          durationMin: 25,
          actionType: 'practice_weak',
          chapterId: weakIds[2] ?? defaultChapters[2].id,
          chapterName: weakNames[2] ?? defaultChapters[2].name,
        },
        {
          id: `${idPrefix}d3-t2`,
          title: `Full-Syllabus Exam Warmup (${track})`,
          subtitle: 'Exam rhythm set karne ke liye 15 mixed high-yield questions solve karo.',
          tag: 'Exam Warmup',
          durationMin: 20,
          actionType: 'booster_quiz',
        },
      ],
    },
    {
      day: 4,
      label: 'Day 4 · Next Exam Day',
      headline: `Appear in ${resolvedNextTitle}`,
      focusSummary: `Target: ${latestAttempt.score}/${latestAttempt.maxScore} se badhkar ${targetJump}/${latestAttempt.maxScore}+ score karna aur silly mistakes rokna!`,
      tasks: [],
    },
  ];
}
