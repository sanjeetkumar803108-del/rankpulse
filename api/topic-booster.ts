import { applyApiSecurity } from './_security';

interface ChapterRef {
  id: string;
  name: string;
  subject: string;
}

interface QuickPickWrongItem {
  subject: string;
  chapterName: string;
  reason?: string;
  promptSnippet?: string;
}

interface TopicBoosterRequestBody {
  mode?: 'generate' | 'suggest_picks';
  track?: 'NEET' | 'JEE';
  studentName?: string;
  topic?: string;
  availableChapters?: ChapterRef[];
  mistakeContext?: string[];
  wrongItems?: QuickPickWrongItem[];
}

export function buildQuickPicksPayload(body: TopicBoosterRequestBody) {
  const track = body.track === 'JEE' ? 'JEE Main & Advanced' : 'NEET UG';
  const wrongItems = Array.isArray(body.wrongItems) ? body.wrongItems.slice(0, 15) : [];

  const summary = wrongItems
    .map(
      (item, idx) =>
        `${idx + 1}. [${item.subject}] ${item.chapterName}${
          item.reason ? ` (${item.reason})` : ''
        }${item.promptSnippet ? ` -> Q: "${item.promptSnippet}"` : ''}`
    )
    .join('\n');

  const systemText = [
    `You are an elite ${track} diagnostic AI mentor.`,
    `Analyze the student's actual wrong questions/mistakes below and identify 5 to 6 pinpoint, specific weak sub-topics the student should revise next.`,
    `Rules:`,
    `1. Write crisp 2-5 word sub-topic names (e.g., "Banking of Roads", "Frog Sexual Dimorphism", "SN1 vs SN2 Reaction", "Rolling on Incline") — NEVER broad generic chapter titles.`,
    `2. Reply STRICTLY as a plain bullet list starting with "- ", one sub-topic per line, no extra intro, no numbering, no **bold**.`,
  ].join('\n');

  return {
    systemInstruction: { parts: [{ text: systemText }] },
    contents: [
      {
        role: 'user',
        parts: [
          {
            text: `Student's recent mistakes & weak test items (${track}):\n${summary}\n\nList 5-6 specific weak sub-topics to revise.`,
          },
        ],
      },
    ],
    generationConfig: {
      temperature: 0.15,
      maxOutputTokens: 320,
    },
  };
}

export function parseQuickPicks(rawText: string): string[] {
  const seen = new Set<string>();
  const picks: string[] = [];
  for (const line of String(rawText ?? '').split(/\r?\n/)) {
    const clean = line
      .replace(/^[-•*\d.)\s]+/, '')
      .replace(/\*\*/g, '')
      .replace(/[`"]/g, '')
      .trim();
    if (clean.length < 3 || clean.length > 52) continue;
    const key = clean.toLowerCase();
    if (!seen.has(key)) {
      seen.add(key);
      picks.push(clean);
    }
    if (picks.length >= 6) break;
  }
  return picks;
}

export interface TopicBoosterResponseData {
  topicTitle: string;
  subject: string;
  matchedChapterIds: string[];
  searchKeywords: string[];
  shortNotes: {
    overview: string;
    importantPoints: string[];
    keyFormulas: { label: string; expr: string }[];
    examTraps: string[];
  };
  flashcards: {
    id: string;
    front: string;
    back: string;
    memoryHook: string;
  }[];
}

export function buildTopicBoosterPayload(body: TopicBoosterRequestBody) {
  const track = body.track === 'JEE' ? 'JEE Main & Advanced' : 'NEET UG';
  const studentName = String(body.studentName ?? 'Student').trim() || 'Student';
  const topic = String(body.topic ?? '').trim();
  const chapters = Array.isArray(body.availableChapters) ? body.availableChapters.slice(0, 80) : [];
  const mistakeContext = Array.isArray(body.mistakeContext) ? body.mistakeContext.slice(0, 8) : [];

  const chapterCatalogText = chapters
    .map((c) => `${c.id} => ${c.name} (${c.subject})`)
    .join('\n');

  const mistakeText =
    mistakeContext.length > 0
      ? `Student's recent weak chapters/mistakes: ${mistakeContext.join(', ')}.`
      : '';

  const systemText = [
    `You are an elite ${track} mentor creating a personalized 3-part Mastery Pack for ${studentName} on their chosen weak topic.`,
    `Everything you write MUST be 100% factually accurate, NCERT/NTA aligned, exam-focused, and written in crisp Hinglish + standard English scientific terms.`,
    ``,
    `Respond STRICTLY using these exact tagged sections (NO JSON, NO markdown headings like ##, NO **bold**, NO code blocks):`,
    ``,
    `TITLE: <clean 3-8 word topic title>`,
    `SUBJECT: <Physics | Chemistry | Mathematics | Biology>`,
    `CHAPTER_IDS: <1 to 2 EXACT chapter IDs from the provided catalog that best match this topic, comma-separated; leave blank if none match>`,
    `KEYWORDS: <4 to 6 short search keywords/terms to find matching PYQs for this topic, comma-separated>`,
    `OVERVIEW: <1-2 crisp sentences explaining what this topic tests in ${track}>`,
    ``,
    `[POINTS]`,
    `Write like a Kota/Topper Short-Notes Handbook (ZERO long paragraphs!). Include as many points as the topic truly needs (typically 6 to 12 crisp points — do NOT stop at 4-5 if the topic has more key concepts).`,
    `Every bullet MUST follow: - <2-4 Word Sub-Topic> :: <Ultra-crisp 1-line topper fact/rule (8-18 words max, use arrows/symbols like ->, >, =, NO 3-4 line sentences)>`,
    `- <2-4 Word Sub-Topic> :: <Crisp 1-2 line topper point in clean $...$ LaTeX>`,
    `- <2-4 Word Sub-Topic> :: <Crisp 1-2 line topper point in clean $...$ LaTeX>`,
    ``,
    `[FORMULAS]`,
    `Include EVERY important exam-relevant formula, equation, law, reactivity/stability order, or named reaction for this topic (do NOT stop at 3 — list 4 to 12 complete ones if the topic has them!).`,
    `- <Short Formula/Rule Name> :: <Clean $...$ LaTeX equation, order, or reaction (e.g., $\\text{Rate} = k[\\text{Substrate}][\\text{Nucleophile}]$)>`,
    `- <Short Formula/Rule Name> :: <Clean $...$ LaTeX equation, order, or reaction>`,
    `- <Short Formula/Rule Name> :: <Clean $...$ LaTeX equation, order, or reaction>`,
    ``,
    `[TRAPS]`,
    `- <Crisp 1-line NTA/NEET exam trap 1>`,
    `- <Crisp 1-line NTA/NEET exam trap 2>`,
    ``,
    `[FLASHCARDS]`,
    `Adapt the number of flashcards dynamically to the topic breadth (NEVER force a fixed count of 4!):`,
    `- Narrow/small micro-topic -> 3 to 5 crisp flashcards.`,
    `- Medium topic -> 6 to 8 flashcards.`,
    `- Broad topic or full chapter (e.g., Animal Kingdom, Chemical Bonding, Electrostatics) -> 8 to 12 flashcards covering every key sub-concept without filler.`,
    `CARD_FRONT: <Sharp active-recall question testing a core concept/formula>`,
    `CARD_BACK: <Direct, concise answer/formula in clean $...$ LaTeX>`,
    `CARD_HOOK: <1-line Hinglish memory trick or exam shortcut>`,
    `CARD_FRONT: <Sharp active-recall question 2>`,
    `CARD_BACK: <Direct, concise answer/formula>`,
    `CARD_HOOK: <1-line Hinglish memory trick>`,
    `(Continue adding CARD_FRONT / CARD_BACK / CARD_HOOK triplets as needed for full topic coverage.)`,
    ``,
    `Strict rules:`,
    `1. ONLY wrap mathematical symbols, equations, or chemical formulas inside inline single-dollar LaTeX ($...$) — NEVER wrap full English sentences or explanations inside $...$ or \\text{...} (write "Both $\\mathrm{S_N1}$ and $\\mathrm{S_N2}$ are fast due to resonance", NEVER "$Both\\ S_N1\\ and\\ S_N2\\ are\\ fast$").`,
    `2. NEVER use **bold**, ## headings, $$...$$, markdown tables, or HTML tags.`,
    `3. CHAPTER_IDS MUST be copied verbatim from the provided catalog if a matching chapter exists.`,
    `4. CRITICAL SCIENTIFIC ACCURACY CHECK: Before writing any vector direction, force direction, sign convention, inequality, or NCERT exception (e.g., on a banked road, friction acts UP the incline when $v < v_0$ and DOWN the incline when $v > v_0$), double-check the exact physics/chemistry/biology derivation. NEVER state a reversed direction or wrong sign.`,
  ].join('\n');

  const userPrompt = [
    `Weak Topic / Chapter requested by ${studentName} (${track}): "${topic}"`,
    mistakeText,
    chapterCatalogText ? `\nAvailable verified chapter catalog:\n${chapterCatalogText}` : '',
    `\nGenerate complete Topper Short Notes, Key Formulas, Exam Traps, and an appropriate number of Active-Recall Flashcards (3-12 depending on topic breadth) for "${topic}".`,
  ]
    .filter(Boolean)
    .join('\n');

  return {
    systemInstruction: { parts: [{ text: systemText }] },
    contents: [{ role: 'user', parts: [{ text: userPrompt }] }],
    generationConfig: {
      temperature: 0.1,
      maxOutputTokens: 3400,
    },
  };
}

export function parseTopicBooster(
  rawText: string,
  fallbackTopic: string,
  validChapterIds: Set<string>
): TopicBoosterResponseData | null {
  const cleaned = String(rawText ?? '')
    .replace(/```[a-zA-Z]*\r?\n?/g, '\n')
    .replace(/```/g, '')
    .trim();

  const getHeader = (name: string) => {
    const m = cleaned.match(new RegExp(`^${name}\\s*:\\s*(.+)$`, 'im'));
    return m ? m[1].replace(/\*\*/g, '').trim() : '';
  };

  const getSection = (tag: string) => {
    const re = new RegExp(`\\[${tag}\\]([\\s\\S]*?)(?=\\n\\[[A-Z_]+\\]|$)`, 'i');
    const m = cleaned.match(re);
    return m ? m[1].trim() : '';
  };

  const topicTitle = getHeader('TITLE') || fallbackTopic;
  const rawSubject = getHeader('SUBJECT');
  const subject = ['Physics', 'Chemistry', 'Mathematics', 'Biology'].includes(rawSubject)
    ? rawSubject
    : 'Physics';

  const matchedChapterIds = getHeader('CHAPTER_IDS')
    .split(/[,;]+/)
    .map((s) => s.trim())
    .filter((id) => id && (validChapterIds.size === 0 || validChapterIds.has(id)))
    .slice(0, 2);

  const searchKeywords = getHeader('KEYWORDS')
    .split(/[,;]+/)
    .map((s) => s.trim())
    .filter((s) => s.length >= 2)
    .slice(0, 8);

  const overview = getHeader('OVERVIEW');

  const importantPoints = getSection('POINTS')
    .split(/\r?\n/)
    .map((l) => l.replace(/^[-•*\d.)\s]+/, '').replace(/\*\*/g, '').trim())
    .filter((l) => l.length > 4)
    .slice(0, 14);

  const keyFormulas = getSection('FORMULAS')
    .split(/\r?\n/)
    .map((l) => l.replace(/^[-•*\d.)\s]+/, '').replace(/\*\*/g, '').trim())
    .filter(Boolean)
    .map((line) => {
      const parts = line.split(/\s*::\s*/);
      if (parts.length >= 2) {
        return { label: parts[0].trim(), expr: parts.slice(1).join(' :: ').trim() };
      }
      const colonIdx = line.indexOf(':');
      if (colonIdx > 2 && colonIdx < 48) {
        return { label: line.slice(0, colonIdx).trim(), expr: line.slice(colonIdx + 1).trim() };
      }
      return { label: 'Key Rule', expr: line };
    })
    .filter((f) => f.expr.length > 1)
    .slice(0, 14);

  const examTraps = getSection('TRAPS')
    .split(/\r?\n/)
    .map((l) => l.replace(/^[-•*\d.)\s]+/, '').replace(/\*\*/g, '').trim())
    .filter((l) => l.length > 4)
    .slice(0, 5);

  const flashSection = getSection('FLASHCARDS');
  const flashBlocks = flashSection
    .split(/(?=CARD_FRONT\s*:)/i)
    .map((b) => b.trim())
    .filter(Boolean);

  const flashcards = flashBlocks
    .map((block, idx) => {
      const pick = (k: string) => {
        const m = block.match(new RegExp(`^${k}\\s*:\\s*(.+)$`, 'im'));
        return m ? m[1].replace(/\*\*/g, '').trim() : '';
      };
      const front = pick('CARD_FRONT');
      const back = pick('CARD_BACK');
      const memoryHook = pick('CARD_HOOK');
      if (!front || !back) return null;
      return {
        id: `fc-${idx + 1}`,
        front,
        back,
        memoryHook: memoryHook || 'Recall the key formula/NCERT line before checking.',
      };
    })
    .filter((c): c is NonNullable<typeof c> => Boolean(c))
    .slice(0, 14);

  if (importantPoints.length === 0 && keyFormulas.length === 0 && flashcards.length === 0) {
    return null;
  }

  return {
    topicTitle,
    subject,
    matchedChapterIds,
    searchKeywords,
    shortNotes: {
      overview: overview || `High-yield revision notes for ${topicTitle}.`,
      importantPoints,
      keyFormulas,
      examTraps,
    },
    flashcards,
  };
}

export default async function handler(req: any, res: any) {
  if (applyApiSecurity(req, res)) return;

  const apiKey = process.env.GEMINI_API_KEY?.trim();
  const model = process.env.GEMINI_MODEL?.trim() || 'gemini-3.5-flash-lite';

  if (!apiKey) {
    return res.status(500).json({ error: 'GEMINI_API_KEY is not configured on the server.' });
  }

  try {
    const body: TopicBoosterRequestBody =
      typeof req.body === 'string' ? JSON.parse(req.body) : req.body || {};

    const endpoint = `https://generativelanguage.googleapis.com/v1beta/models/${encodeURIComponent(
      model
    )}:generateContent?key=${encodeURIComponent(apiKey)}`;

    if (body.mode === 'suggest_picks') {
      if (!Array.isArray(body.wrongItems) || body.wrongItems.length === 0) {
        return res.status(200).json({ picks: [], model });
      }
      const upstream = await fetch(endpoint, {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify(buildQuickPicksPayload(body)),
        signal: AbortSignal.timeout(15000),
      });
      const data = await upstream.json();
      if (!upstream.ok) {
        return res.status(upstream.status).json({ error: data?.error?.message || 'Gemini API error' });
      }
      const rawText = data?.candidates?.[0]?.content?.parts?.[0]?.text?.trim() || '';
      return res.status(200).json({ picks: parseQuickPicks(rawText), model });
    }

    const topic = String(body.topic ?? '').trim();
    if (topic.length < 2) {
      return res.status(400).json({ error: 'Please enter a topic or chapter name.' });
    }

    const validChapterIds = new Set(
      Array.isArray(body.availableChapters) ? body.availableChapters.map((c) => c.id) : []
    );

    const upstream = await fetch(endpoint, {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify(buildTopicBoosterPayload(body)),
      signal: AbortSignal.timeout(22000),
    });

    const data = await upstream.json();
    if (!upstream.ok) {
      return res.status(upstream.status).json({ error: data?.error?.message || 'Gemini API error' });
    }

    const rawText = data?.candidates?.[0]?.content?.parts?.[0]?.text?.trim();
    if (!rawText) {
      return res.status(502).json({ error: 'Empty AI response' });
    }

    const parsed = parseTopicBooster(rawText, topic, validChapterIds);
    if (!parsed) {
      return res.status(502).json({ error: 'Could not parse AI topic pack. Please retry.' });
    }

    return res.status(200).json({ ...parsed, model });
  } catch (err: any) {
    return res.status(500).json({ error: err?.message || 'Internal server error' });
  }
}
