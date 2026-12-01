interface RecoveryNotesRequestBody {
  track?: 'NEET' | 'JEE';
  chapterId?: string;
  chapterName?: string;
  subject?: string;
}

interface RecoveryNotesResponse {
  title: string;
  keyConcepts: string[];
  formulas: string[];
  examTraps: string[];
  quickTrick: string;
}

function buildRecoveryNotesPayload(body: RecoveryNotesRequestBody) {
  const track = body.track === 'JEE' ? 'JEE Main & Advanced' : 'NEET UG';
  const chapterName = String(body.chapterName ?? '').trim();
  const subject = String(body.subject ?? '').trim();

  const systemText = [
    `You are an expert Indian ${track} ${subject || 'Science'} mentor creating a 2-Minute NCERT Hinglish Revision Cheat-Sheet for "${chapterName}".`,
    `Write in crisp, exam-focused Hinglish (easy Hindi written in English letters + standard English scientific terms).`,
    ``,
    `Format your reply STRICTLY using these exact 4 section tags (no JSON, no extra intro or outro):`,
    ``,
    `[CONCEPTS]`,
    `- 4 concise high-yield NCERT concept bullets in Hinglish`,
    `[FORMULAS]`,
    `- 3 must-know formulas, equations, or key NCERT facts`,
    `[TRAPS]`,
    `- 3 top NTA exam traps where students lose -1 negative marks`,
    `[TRICK]`,
    `1 short memorable exam shortcut or mnemonic in Hinglish`,
    ``,
    `Strict math & formatting rules:`,
    `1. ONLY use clean, balanced inline single-dollar LaTeX ($...$) for formulas, powers, fractions, roots, Greek letters, and subscripts (example: $v = \\sqrt{rg \\tan\\theta}$, $10^{-3}$, $\\mathrm{H_2O}$).`,
    `2. NEVER use Markdown tables (|...|), Markdown headings (#, ##), **bold** asterisks, code blocks (\`\`\`), HTML tags (<sup>, <sub>, <br>), display math ($$...$$), \\(...\\), \\[...\\], \\ce{...}, or \\begin{array}/\\begin{tabular}.`,
    `3. Keep every bullet crisp (1-2 lines max) and 100% accurate according to NCERT/NTA.`,
  ].join('\n');

  return {
    systemInstruction: {
      parts: [{ text: systemText }],
    },
    contents: [
      {
        role: 'user',
        parts: [
          {
            text: `Create the 2-Min NCERT Hinglish Cheat-Sheet for ${track} chapter: "${chapterName}"${subject ? ` (${subject})` : ''}.`,
          },
        ],
      },
    ],
    generationConfig: {
      temperature: 0.3,
      maxOutputTokens: 900,
    },
  };
}

function parseTaggedRecoveryNotes(rawText: string, chapterName: string): RecoveryNotesResponse {
  const cleaned = String(rawText ?? '')
    .replace(/```[a-zA-Z]*\r?\n?/g, '\n')
    .replace(/```/g, '')
    .trim();

  const lines = cleaned.split(/\r?\n/).map((l) => l.trim()).filter(Boolean);
  const keyConcepts: string[] = [];
  const formulas: string[] = [];
  const examTraps: string[] = [];
  const trickLines: string[] = [];

  type Section = 'concepts' | 'formulas' | 'traps' | 'trick';
  let current: Section = 'concepts';

  const headerRe =
    /^(?:#+\s*)?\[?\s*(CONCEPTS|KEY CONCEPTS|FORMULAS|TRAPS|EXAM TRAPS|TRICK|QUICK TRICK|MEMORY TRICK)\s*\]?\s*:?\s*$/i;
  const bulletRe = /^(?:[-*•]+|\d+\s*[.)])\s+/;

  for (const line of lines) {
    const hm = line.match(headerRe);
    if (hm) {
      const tag = hm[1].toUpperCase();
      if (tag.includes('CONCEPT')) current = 'concepts';
      else if (tag.includes('FORMULA')) current = 'formulas';
      else if (tag.includes('TRAP')) current = 'traps';
      else if (tag.includes('TRICK')) current = 'trick';
      continue;
    }

    // Handle inline "[TRICK] something..." on the same line
    const inlineTag = line.match(/^\[?(CONCEPTS|KEY CONCEPTS|FORMULAS|TRAPS|EXAM TRAPS|TRICK|QUICK TRICK)\]?\s*[:\-–]\s*(.+)$/i);
    if (inlineTag) {
      const tag = inlineTag[1].toUpperCase();
      const rest = inlineTag[2].replace(bulletRe, '').trim();
      if (tag.includes('CONCEPT')) {
        current = 'concepts';
        if (rest) keyConcepts.push(rest);
      } else if (tag.includes('FORMULA')) {
        current = 'formulas';
        if (rest) formulas.push(rest);
      } else if (tag.includes('TRAP')) {
        current = 'traps';
        if (rest) examTraps.push(rest);
      } else {
        current = 'trick';
        if (rest) trickLines.push(rest);
      }
      continue;
    }

    const item = line.replace(bulletRe, '').trim();
    if (!item) continue;

    if (current === 'concepts') keyConcepts.push(item);
    else if (current === 'formulas') formulas.push(item);
    else if (current === 'traps') examTraps.push(item);
    else trickLines.push(item);
  }

  return {
    title: `${chapterName} — 2-Min NCERT Hinglish Sheet`,
    keyConcepts,
    formulas,
    examTraps,
    quickTrick: trickLines.join(' ').trim(),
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
    const body: RecoveryNotesRequestBody =
      typeof req.body === 'string' ? JSON.parse(req.body) : req.body || {};

    const chapterName = String(body.chapterName ?? '').trim();
    if (!chapterName) {
      return res.status(400).json({ error: 'chapterName is required.' });
    }

    const endpoint = `https://generativelanguage.googleapis.com/v1beta/models/${encodeURIComponent(model)}:generateContent?key=${encodeURIComponent(apiKey)}`;
    const payloadStr = JSON.stringify(buildRecoveryNotesPayload(body));
    let upstream: Response | null = null;
    let lastFetchErr: any = null;
    for (let attempt = 0; attempt < 2; attempt++) {
      try {
        upstream = await fetch(endpoint, {
          method: 'POST',
          headers: { 'Content-Type': 'application/json' },
          body: payloadStr,
          signal: AbortSignal.timeout(15000),
        });
        break;
      } catch (err: any) {
        lastFetchErr = err;
      }
    }
    if (!upstream) {
      throw lastFetchErr || new Error('Gemini API network request failed.');
    }

    const data = await upstream.json();
    if (!upstream.ok) {
      const msg = data?.error?.message || 'Gemini API request failed.';
      return res.status(upstream.status).json({ error: msg });
    }

    const rawText = data?.candidates?.[0]?.content?.parts?.[0]?.text?.trim();
    if (!rawText) {
      return res.status(502).json({ error: 'Empty response from AI Notes generator.' });
    }

    const notes = parseTaggedRecoveryNotes(rawText, chapterName);
    if (notes.keyConcepts.length === 0 && notes.formulas.length === 0 && notes.examTraps.length === 0) {
      return res.status(502).json({ error: 'Unable to parse AI Notes response.' });
    }

    return res.status(200).json({ notes, model });
  } catch (err: any) {
    return res.status(500).json({ error: err?.message || 'Internal server error' });
  }
}
