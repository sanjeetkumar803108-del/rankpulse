interface DoubtHistoryTurn {
  role: 'user' | 'model';
  text: string;
}

interface AskDoubtBody {
  prompt?: string;
  options?: string[];
  correctAnswer?: string;
  solutionSteps?: string[];
  userDoubt?: string;
  subject?: string;
  track?: string;
  history?: DoubtHistoryTurn[];
}

function buildGeminiPayload(body: AskDoubtBody) {
  const promptText = String(body.prompt ?? '').trim();
  const optionsList = Array.isArray(body.options) ? body.options : [];
  const correctAnswer = String(body.correctAnswer ?? '').trim();
  const solutionSteps = Array.isArray(body.solutionSteps) ? body.solutionSteps : [];
  const userDoubt = String(body.userDoubt ?? '').trim();
  const subject = String(body.subject ?? '').trim();
  const track = String(body.track ?? 'NEET').trim();
  const history = Array.isArray(body.history) ? body.history.slice(-6) : [];

  const formattedOptions =
    optionsList.length > 0
      ? optionsList.map((o, i) => `(${String.fromCharCode(65 + i)}) ${o}`).join('\n')
      : 'None (Subjective / Numerical)';

  const formattedSteps =
    solutionSteps.length > 0
      ? solutionSteps.map((s, i) => `${i + 1}. ${s}`).join('\n')
      : 'Not provided';

  const systemText = [
    `You are an expert ${track} ${subject || 'Science'} teacher helping an Indian student in friendly, crystal-clear Hinglish (easy Hindi written in English letters + standard English scientific terms).`,
    `Strict rules:`,
    `1. Stick 100% to the verified answer and official solution steps provided below. Never contradict the verified answer.`,
    `2. Always format your explanation cleanly as numbered steps on separate lines: "Step 1: ...", "Step 2: ...", "Step 3: ..." (3 to 5 concise steps max). End with one optional line starting with "Final Answer:" or "Exam Tip:" if helpful. No greeting fluff.`,
    `3. Math & Chemistry formatting: ONLY use clean, balanced inline single-dollar LaTeX ($...$) for formulas, powers, fractions, and subscripts (example: $v^2 - u^2 = 2as$, $s = \\frac{1}{2}at^2$, $10^{-3}$, $\\mathrm{H_2O}$).`,
    `4. NEVER use Markdown tables (|...|), Markdown headings (#, ##), code blocks (\`\`\`), HTML tags (<sup>, <sub>, <br>), display math ($$...$$), \\(...\\), \\[...\\], \\ce{...}, or \\begin{array}/\\begin{tabular}.`,
    ``,
    `Question: ${promptText}`,
    `Options:\n${formattedOptions}`,
    `Verified Answer: ${correctAnswer || 'See steps below'}`,
    `Official Solution Steps:\n${formattedSteps}`,
  ].join('\n');

  const contents = [
    ...history.map((turn) => ({
      role: turn.role === 'model' ? 'model' : 'user',
      parts: [{ text: String(turn.text ?? '') }],
    })),
    {
      role: 'user',
      parts: [{ text: userDoubt }],
    },
  ];

  return {
    systemInstruction: {
      parts: [{ text: systemText }],
    },
    contents,
    generationConfig: {
      temperature: 0.35,
      maxOutputTokens: 750,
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
    const body: AskDoubtBody =
      typeof req.body === 'string' ? JSON.parse(req.body) : req.body || {};

    if (!body.prompt?.trim() || !body.userDoubt?.trim()) {
      return res.status(400).json({ error: 'Question context and user doubt are required.' });
    }

    const endpoint = `https://generativelanguage.googleapis.com/v1beta/models/${encodeURIComponent(model)}:generateContent?key=${encodeURIComponent(apiKey)}`;
    const upstream = await fetch(endpoint, {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify(buildGeminiPayload(body)),
    });

    const data = await upstream.json();
    if (!upstream.ok) {
      const msg = data?.error?.message || 'Gemini API request failed.';
      return res.status(upstream.status).json({ error: msg });
    }

    const answer = data?.candidates?.[0]?.content?.parts?.[0]?.text?.trim();
    if (!answer) {
      return res.status(502).json({ error: 'Empty response from AI Mentor.' });
    }

    return res.status(200).json({ answer, model });
  } catch (err: any) {
    return res.status(500).json({ error: err?.message || 'Internal server error' });
  }
}
