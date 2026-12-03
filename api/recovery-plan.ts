interface RecoveryPlanRequestBody {
  track?: 'NEET' | 'JEE';
  examId?: string;
  examTitle?: string;
  score?: number;
  maxScore?: number;
  accuracyPercent?: number;
  negativeMarksLost?: number;
  subjectBreakdown?: {
    subject: string;
    score: number;
    maxScore: number;
    correct: number;
    wrong: number;
    unattempted: number;
  }[];
  weakChapterIds?: string[];
  weakChapterNames?: string[];
  mistakeSummaries?: {
    subject: string;
    chapterId: string;
    chapterName: string;
    promptSnippet: string;
    status: 'wrong' | 'skipped';
  }[];
  savedMistakesCount?: number;
  nextExamTitle?: string;
}

function buildRecoveryPlanPayload(body: RecoveryPlanRequestBody) {
  const trackLabel = body.track === 'JEE' ? 'JEE Main & Advanced' : 'NEET UG';
  const examTitle = String(body.examTitle ?? 'Live Mock Test').trim();
  const score = Number(body.score ?? 0);
  const maxScore = Number(body.maxScore ?? (body.track === 'JEE' ? 300 : 720));
  const accuracy = Number(body.accuracyPercent ?? 0);
  const negLost = Number(body.negativeMarksLost ?? 0);
  const savedMistakesCount = Number(body.savedMistakesCount ?? 0);
  const nextExamTitle = String(body.nextExamTitle ?? `Next ${body.track ?? 'JEE'} Live Exam`).trim();

  const subjectsText = (body.subjectBreakdown ?? [])
    .map(
      (s) =>
        `- ${s.subject}: ${s.score}/${s.maxScore} (${s.correct} right, ${s.wrong} wrong, ${s.unattempted} skipped)`
    )
    .join('\n');

  const weakChaptersText = (body.weakChapterNames ?? [])
    .map((name, i) => `${i + 1}. ${name} (id: ${body.weakChapterIds?.[i] ?? ''})`)
    .join('\n');

  const mistakesText = (body.mistakeSummaries ?? [])
    .slice(0, 15)
    .map(
      (m, i) =>
        `${i + 1}. [${m.status.toUpperCase()}] ${m.subject} | ${m.chapterName} (id: ${m.chapterId}): "${m.promptSnippet}"`
    )
    .join('\n');

  const systemText = [
    `You are a senior 15-year experienced Kota ${trackLabel} teacher & academic mentor.`,
    `A student just finished a real mock test and sent you their REAL exam report and actual wrong/skipped questions.`,
    `Analyze the report deeply like a real teacher: pinpoint the EXACT weak sub-topics (never generic filler), explain why marks were lost, and create a concrete 3-Day Recovery Plan + Day 4 Mock target.`,
    `Write in crisp, practical Hinglish (easy Hindi in English letters + exact English scientific topic names).`,
    ``,
    `Return STRICTLY valid JSON matching this exact schema:`,
    `{`,
    `  "teacherSummary": "2-sentence specific teacher diagnosis referencing their real score, negatives, and exact weak subject/topics",`,
    `  "weakTopics": ["Exact Sub-topic 1", "Exact Sub-topic 2", "Exact Sub-topic 3", "Exact Sub-topic 4"],`,
    `  "days": [`,
    `    {`,
    `      "day": 1,`,
    `      "label": "Day 1 · Weak Fix",`,
    `      "headline": "Short clear headline for Day 1",`,
    `      "focusSummary": "1-sentence goal for Day 1 (e.g. what exact topics to study first & why)",`,
    `      "topicsToRevise": ["Sub-topic A", "Sub-topic B"],`,
    `      "tasks": [`,
    `        {`,
    `          "title": "Solve 20 Targeted PYQs: <ChapterName>",`,
    `          "subtitle": "Specific teacher instruction telling which sub-topics to read in AI Notes first, then solve 20 PYQs.",`,
    `          "tag": "Step 1 · Weak Chapter",`,
    `          "durationMin": 30,`,
    `          "actionType": "practice_weak",`,
    `          "chapterId": "<exact chapterId from input>",`,
    `          "chapterName": "<exact chapterName from input>"`,
    `        },`,
    `        {`,
    `          "title": "Re-solve 10 Saved Mistakes" (or "Solve 15 Timed Accuracy Questions" if savedMistakesCount is 0),`,
    `          "subtitle": "Specific negative-control instruction based on their wrong answers",`,
    `          "tag": "Step 2 · Mistake Fix",`,
    `          "durationMin": 15,`,
    `          "actionType": "mistake_drill" (or "booster_quiz" if savedMistakesCount is 0)`,
    `        }`,
    `      ]`,
    `    },`,
    `    { "day": 2, ... },`,
    `    { "day": 3, ... },`,
    `    { "day": 4, "label": "Mock Day", "headline": "Appear in ${nextExamTitle}", "focusSummary": "1-sentence target score & strategy", "topicsToRevise": [], "tasks": [] }`,
    `  ]`,
    `}`,
    ``,
    `Rules:`,
    `- actionType MUST be one of: "practice_weak", "mistake_drill", "booster_quiz".`,
    `- Always include the exact "chapterId" and "chapterName" from the student's weak chapters/mistakes for "practice_weak" tasks so the app opens the exact chapter drill.`,
    `- Day 1 MUST target the weakest chapter/most wrong questions. Day 2 targets the 2nd priority chapter + mixed subject switching ("booster_quiz"). Day 3 targets 3rd priority chapter + full-syllabus warmup ("booster_quiz").`,
    `- Keep every string clean plain text (no markdown **, no HTML, no code fences).`,
  ].join('\n');

  const userText = [
    `STUDENT REAL EXAM REPORT (${trackLabel}):`,
    `Exam: ${examTitle}`,
    `Score: ${score}/${maxScore} | Accuracy: ${accuracy}% | Negative Marks Lost: -${negLost}`,
    `Saved Mistakes in Mistake Bank: ${savedMistakesCount}`,
    ``,
    `Subject Breakdown:`,
    subjectsText || '(No subject breakdown)',
    ``,
    `Top Weak Chapters:`,
    weakChaptersText || '(None detected)',
    ``,
    `Actual Wrong & Skipped Questions from this Test:`,
    mistakesText || '(No question snippets recorded)',
  ].join('\n');

  return {
    systemInstruction: {
      parts: [{ text: systemText }],
    },
    contents: [
      {
        role: 'user',
        parts: [{ text: userText }],
      },
    ],
    generationConfig: {
      temperature: 0.25,
      maxOutputTokens: 1600,
      responseMimeType: 'application/json',
    },
  };
}

export default async function handler(req: any, res: any) {
  res.setHeader('Access-Control-Allow-Origin', '*');
  res.setHeader('Access-Control-Allow-Methods', 'POST, OPTIONS');
  res.setHeader('Access-Control-Allow-Headers', 'Content-Type');

  if (req.method === 'OPTIONS') {
    return res.status(204).end();
  }

  if (req.method !== 'POST') {
    return res.status(405).json({ error: 'Method not allowed' });
  }

  const apiKey = process.env.GEMINI_API_KEY?.trim();
  const model = process.env.GEMINI_MODEL?.trim() || 'gemini-3.5-flash-lite';

  if (!apiKey) {
    return res.status(500).json({ error: 'GEMINI_API_KEY is not configured on the server.' });
  }

  try {
    const body: RecoveryPlanRequestBody =
      typeof req.body === 'string' ? JSON.parse(req.body) : req.body || {};

    if (!body.examTitle) {
      return res.status(400).json({ error: 'examTitle is required.' });
    }

    const endpoint = `https://generativelanguage.googleapis.com/v1beta/models/${encodeURIComponent(
      model
    )}:generateContent?key=${encodeURIComponent(apiKey)}`;
    const payloadStr = JSON.stringify(buildRecoveryPlanPayload(body));

    let upstream: Response | null = null;
    let lastErr: any = null;
    for (let attempt = 0; attempt < 2; attempt++) {
      try {
        upstream = await fetch(endpoint, {
          method: 'POST',
          headers: { 'Content-Type': 'application/json' },
          body: payloadStr,
          signal: AbortSignal.timeout(18000),
        });
        break;
      } catch (err: any) {
        lastErr = err;
      }
    }

    if (!upstream) {
      throw lastErr || new Error('Gemini API network request failed.');
    }

    const data = await upstream.json();
    if (!upstream.ok) {
      const msg = data?.error?.message || 'Gemini API request failed.';
      return res.status(upstream.status).json({ error: msg });
    }

    const rawText = data?.candidates?.[0]?.content?.parts?.[0]?.text?.trim();
    if (!rawText) {
      return res.status(502).json({ error: 'Empty response from AI Recovery Plan generator.' });
    }

    const cleanedJson = rawText
      .replace(/^```(?:json)?\s*/i, '')
      .replace(/\s*```$/i, '')
      .trim();
    const parsed = JSON.parse(cleanedJson);

    if (!parsed || !Array.isArray(parsed.days) || parsed.days.length === 0) {
      return res.status(502).json({ error: 'Invalid AI Recovery Plan structure.' });
    }

    return res.status(200).json({ plan: parsed, model });
  } catch (err: any) {
    return res.status(500).json({ error: err?.message || 'Internal server error' });
  }
}
