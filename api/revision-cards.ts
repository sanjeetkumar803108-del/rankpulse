import { applyApiSecurity } from './_security';

interface MistakeSnapshotInput {
  questionId: string;
  subject: string;
  chapterId: string;
  chapterName: string;
  reason?: string;
  promptSnippet?: string;
  correctAnswer?: string;
}

interface RevisionCardsRequestBody {
  track?: 'NEET' | 'JEE';
  studentName?: string;
  mistakes?: MistakeSnapshotInput[];
}

export interface AiRevisionCard {
  id: string;
  subject: string;
  chapterName: string;
  reason: string;
  frontPrompt: string;
  formulaOrRule: string;
  trapAlert: string;
  memoryTrick: string;
}

function buildRevisionCardsPayload(body: RevisionCardsRequestBody) {
  const track = body.track === 'JEE' ? 'JEE Main & Advanced' : 'NEET UG';
  const studentName = String(body.studentName ?? 'Student').trim() || 'Student';
  const mistakes = Array.isArray(body.mistakes) ? body.mistakes.slice(0, 12) : [];

  const mistakeLines = mistakes
    .map(
      (m, i) =>
        `${i + 1}. [${m.subject} | ${m.chapterName} | Reason: ${m.reason || 'Weak Concept'}] ${
          m.promptSnippet ? `Q: "${m.promptSnippet}"` : ''
        }${m.correctAnswer ? ` | Ans: ${m.correctAnswer}` : ''}`
    )
    .join('\n');

  const systemText = [
    `You are an expert ${track} mentor building NON-REPETITIVE Concept & Formula Cheat-Sheet Cards for ${studentName} based on their weak chapters and mistake patterns.`,
    `CRITICAL RULE: NEVER copy or repeat the raw PYQ question text. The student already has a Mistake Bank for old questions. Instead, group mistakes by chapter/concept and create crisp 1-minute revision cheat-sheets.`,
    `Generate up to 6 high-impact concept cheat-sheet cards targeting the exact weak chapters and mistake reasons shown below.`,
    `Write in crisp, exam-focused Hinglish (easy Hindi in English script + standard English scientific terms).`,
    ``,
    `Format your reply STRICTLY as repeated [CARD] blocks with these exact field prefixes (no JSON, no markdown headings, no **bold**):`,
    `[CARD]`,
    `SUBJECT: Physics | Chemistry | Mathematics | Biology`,
    `CHAPTER: <exact chapter name>`,
    `REASON: <Silly Mistake | Forgot Formula | Weak Concept | Time Pressure>`,
    `FRONT: <short 3-7 word micro-concept title, e.g. Banking of Roads & Friction Limit>`,
    `FORMULA: <2-3 core formulas, reactions, or NCERT facts separated by " || " in clean $...$ LaTeX>`,
    `TRAP: <why students lose -1 mark here & what NCERT/NTA trap to watch out for>`,
    `TRICK: <1-line Hinglish memory trick or exam shortcut>`,
    ``,
    `Strict formatting rules:`,
    `1. ONLY use balanced inline single-dollar LaTeX ($...$) for math/chemical formulas (e.g., $v = \\sqrt{2gh}$, $\\mathrm{KMnO_4}$).`,
    `2. NEVER use **bold**, ## headings, markdown tables, code blocks, HTML tags, or $$...$$.`,
  ].join('\n');

  return {
    systemInstruction: { parts: [{ text: systemText }] },
    contents: [
      {
        role: 'user',
        parts: [
          {
            text: `Here are ${studentName}'s real recent mistakes for ${track}:\n${mistakeLines}\n\nGenerate personalized Rapid Revision Cards for these exact mistakes.`,
          },
        ],
      },
    ],
    generationConfig: {
      temperature: 0.3,
      maxOutputTokens: 1400,
    },
  };
}

function parseRevisionCards(rawText: string): AiRevisionCard[] {
  const cleaned = String(rawText ?? '')
    .replace(/```[a-zA-Z]*\r?\n?/g, '\n')
    .replace(/```/g, '')
    .trim();

  const blocks = cleaned.split(/\[CARD\]/i).map((b) => b.trim()).filter(Boolean);
  const cards: AiRevisionCard[] = [];

  blocks.forEach((block, idx) => {
    const getField = (name: string) => {
      const m = block.match(new RegExp(`^${name}\\s*:\\s*(.+)$`, 'im'));
      return m ? m[1].replace(/\*\*/g, '').trim() : '';
    };

    const subject = getField('SUBJECT') || 'Physics';
    const chapterName = getField('CHAPTER') || 'Core Revision';
    const reason = getField('REASON') || 'Weak Concept';
    const frontPrompt = getField('FRONT');
    const formulaOrRule = getField('FORMULA');
    const trapAlert = getField('TRAP');
    const memoryTrick = getField('TRICK');

    if (frontPrompt && (formulaOrRule || trapAlert)) {
      cards.push({
        id: `ai-card-${idx + 1}`,
        subject,
        chapterName,
        reason,
        frontPrompt,
        formulaOrRule: formulaOrRule || trapAlert,
        trapAlert: trapAlert || 'Double-check units, sign conventions, and boundary conditions.',
        memoryTrick: memoryTrick || 'Revise this card before every mock test!',
      });
    }
  });

  return cards;
}

export default async function handler(req: any, res: any) {
  if (applyApiSecurity(req, res)) return;

  const apiKey = process.env.GEMINI_API_KEY?.trim();
  const model = process.env.GEMINI_MODEL?.trim() || 'gemini-3.5-flash-lite';

  if (!apiKey) {
    return res.status(500).json({ error: 'GEMINI_API_KEY is not configured on the server.' });
  }

  try {
    const body: RevisionCardsRequestBody =
      typeof req.body === 'string' ? JSON.parse(req.body) : req.body || {};

    if (!Array.isArray(body.mistakes) || body.mistakes.length === 0) {
      return res.status(400).json({ error: 'At least one mistake entry is required.' });
    }

    const endpoint = `https://generativelanguage.googleapis.com/v1beta/models/${encodeURIComponent(
      model
    )}:generateContent?key=${encodeURIComponent(apiKey)}`;

    const upstream = await fetch(endpoint, {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify(buildRevisionCardsPayload(body)),
      signal: AbortSignal.timeout(15000),
    });

    const data = await upstream.json();
    if (!upstream.ok) {
      return res.status(upstream.status).json({ error: data?.error?.message || 'Gemini API error' });
    }

    const rawText = data?.candidates?.[0]?.content?.parts?.[0]?.text?.trim();
    if (!rawText) {
      return res.status(502).json({ error: 'Empty AI response' });
    }

    const cards = parseRevisionCards(rawText);
    if (cards.length === 0) {
      return res.status(502).json({ error: 'Could not parse AI revision cards' });
    }

    return res.status(200).json({ cards, model });
  } catch (err: any) {
    return res.status(500).json({ error: err?.message || 'Internal server error' });
  }
}
