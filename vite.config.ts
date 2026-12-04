import { defineConfig } from 'vite';
import react from '@vitejs/plugin-react';
import fs from 'fs';
import path from 'path';
import {
  buildQuickPicksPayload,
  buildTopicBoosterPayload,
  parseQuickPicks,
  parseTopicBooster,
} from './api/topic-booster';

function serveJeePdfsPlugin() {
  return {
    name: 'serve-jee-pdfs',
    configureServer(server: any) {
      server.middlewares.use((req: any, res: any, next: any) => {
        const decodedUrl = decodeURIComponent(req.url || '');
        if (decodedUrl.startsWith('/jee_main_pyqs/')) {
          const fileName = decodedUrl.replace('/jee_main_pyqs/', '');
          const filePath = path.join('C:\\Users\\VICTUS\\Downloads\\jee pyqs', fileName);
          if (fs.existsSync(filePath)) {
            res.writeHead(200, {
              'Content-Type': 'application/pdf',
              'Content-Disposition': `inline; filename="${encodeURIComponent(fileName)}"`,
            });
            fs.createReadStream(filePath).pipe(res);
            return;
          }
        }
        if (decodedUrl.startsWith('/jee_adv_pyqs/')) {
          const fileName = decodedUrl.replace('/jee_adv_pyqs/', '');
          const filePath = path.join('C:\\Users\\VICTUS\\Downloads\\jee advanced pyqs', fileName);
          if (fs.existsSync(filePath)) {
            res.writeHead(200, {
              'Content-Type': 'application/pdf',
              'Content-Disposition': `inline; filename="${encodeURIComponent(fileName)}"`,
            });
            fs.createReadStream(filePath).pipe(res);
            return;
          }
        }
        for (const prefix of ['/neet_pyqs/', '/neet_chapters/', '/jee_chapters/', '/neet_mocks/', '/jee_mocks/']) {
          if (decodedUrl.startsWith(prefix)) {
            const rel = decodedUrl.replace(/^\//, '');
            const filePath = path.join(process.cwd(), 'cdn_pdfs', rel);
            if (fs.existsSync(filePath)) {
              res.writeHead(200, {
                'Content-Type': 'application/pdf',
                'Content-Disposition': `inline; filename="${encodeURIComponent(path.basename(filePath))}"`,
              });
              fs.createReadStream(filePath).pipe(res);
              return;
            }
          }
        }
        next();
      });
    },
  };
}

function loadLocalEnvVars(): Record<string, string> {
  const vars: Record<string, string> = {};
  for (const name of ['.env', '.env.local']) {
    const p = path.join(process.cwd(), name);
    if (!fs.existsSync(p)) continue;
    for (const line of fs.readFileSync(p, 'utf-8').split(/\r?\n/)) {
      const trimmed = line.trim();
      if (!trimmed || trimmed.startsWith('#')) continue;
      const eq = trimmed.indexOf('=');
      if (eq <= 0) continue;
      const k = trimmed.slice(0, eq).trim();
      const v = trimmed.slice(eq + 1).trim().replace(/^["']|["']$/g, '');
      vars[k] = v;
    }
  }
  return vars;
}

function apiAskDoubtPlugin() {
  return {
    name: 'api-ask-doubt-dev',
    configureServer(server: any) {
      server.middlewares.use('/api/ask-doubt', async (req: any, res: any, next: any) => {
        if (req.method === 'OPTIONS') {
          res.writeHead(204, {
            'Access-Control-Allow-Origin': '*',
            'Access-Control-Allow-Methods': 'POST, OPTIONS',
            'Access-Control-Allow-Headers': 'Content-Type',
          });
          res.end();
          return;
        }
        if (req.method !== 'POST') {
          next();
          return;
        }

        const envVars = loadLocalEnvVars();
        const apiKey = (process.env.GEMINI_API_KEY || envVars.GEMINI_API_KEY || '').trim();
        const model = (process.env.GEMINI_MODEL || envVars.GEMINI_MODEL || 'gemini-3.5-flash-lite').trim();

        const sendJson = (status: number, obj: unknown) => {
          res.writeHead(status, { 'Content-Type': 'application/json' });
          res.end(JSON.stringify(obj));
        };

        if (!apiKey) {
          sendJson(500, { error: 'GEMINI_API_KEY is missing in .env.local' });
          return;
        }

        try {
          const rawBody = await new Promise<string>((resolve, reject) => {
            let buf = '';
            req.on('data', (chunk: Buffer) => {
              buf += chunk.toString('utf-8');
            });
            req.on('end', () => resolve(buf));
            req.on('error', reject);
          });

          const body = JSON.parse(rawBody || '{}');
          const promptText = String(body.prompt ?? '').trim();
          const userDoubt = String(body.userDoubt ?? '').trim();
          if (!promptText || !userDoubt) {
            sendJson(400, { error: 'Question context and user doubt are required.' });
            return;
          }

          const optionsList: string[] = Array.isArray(body.options) ? body.options : [];
          const solutionSteps: string[] = Array.isArray(body.solutionSteps) ? body.solutionSteps : [];
          const history: Array<{ role: string; text: string }> = Array.isArray(body.history)
            ? body.history.slice(-6)
            : [];

          const formattedOptions =
            optionsList.length > 0
              ? optionsList.map((o, i) => `(${String.fromCharCode(65 + i)}) ${o}`).join('\n')
              : 'None (Subjective / Numerical)';
          const formattedSteps =
            solutionSteps.length > 0
              ? solutionSteps.map((s, i) => `${i + 1}. ${s}`).join('\n')
              : 'Not provided';

          const systemText = [
            `You are an expert ${body.track || 'NEET'} ${body.subject || 'Science'} teacher helping an Indian student in friendly, crystal-clear Hinglish (easy Hindi written in English letters + standard English scientific terms).`,
            `Strict rules:`,
            `1. Stick 100% to the verified answer and official solution steps provided below. Never contradict the verified answer.`,
            `2. Always format your explanation cleanly as numbered steps on separate lines: "Step 1: ...", "Step 2: ...", "Step 3: ..." (3 to 5 concise steps max). End with one optional line starting with "Final Answer:" or "Exam Tip:" if helpful. No greeting fluff.`,
            `3. Math & Chemistry formatting: ONLY use clean, balanced inline single-dollar LaTeX ($...$) for formulas, powers, fractions, and subscripts (example: $v^2 - u^2 = 2as$, $s = \\frac{1}{2}at^2$, $10^{-3}$, $\\mathrm{H_2O}$).`,
            `4. NEVER use Markdown tables (|...|), Markdown headings (#, ##), code blocks (\`\`\`), HTML tags (<sup>, <sub>, <br>), display math ($$...$$), \\(...\\), \\[...\\], \\ce{...}, or \\begin{array}/\\begin{tabular}.`,
            ``,
            `Question: ${promptText}`,
            `Options:\n${formattedOptions}`,
            `Verified Answer: ${String(body.correctAnswer || 'See steps below')}`,
            `Official Solution Steps:\n${formattedSteps}`,
          ].join('\n');

          const contents = [
            ...history.map((turn) => ({
              role: turn.role === 'model' ? 'model' : 'user',
              parts: [{ text: String(turn.text ?? '') }],
            })),
            { role: 'user', parts: [{ text: userDoubt }] },
          ];

          const endpoint = `https://generativelanguage.googleapis.com/v1beta/models/${encodeURIComponent(model)}:generateContent?key=${encodeURIComponent(apiKey)}`;
          const upstream = await fetch(endpoint, {
            method: 'POST',
            headers: { 'Content-Type': 'application/json' },
            body: JSON.stringify({
              systemInstruction: { parts: [{ text: systemText }] },
              contents,
              generationConfig: { temperature: 0.35, maxOutputTokens: 750 },
            }),
          });

          const data: any = await upstream.json();
          if (!upstream.ok) {
            sendJson(upstream.status, { error: data?.error?.message || 'Gemini API request failed.' });
            return;
          }

          const answer = data?.candidates?.[0]?.content?.parts?.[0]?.text?.trim();
          if (!answer) {
            sendJson(502, { error: 'Empty response from AI Mentor.' });
            return;
          }

          sendJson(200, { answer, model });
        } catch (err: any) {
          sendJson(500, { error: err?.message || 'Internal server error' });
        }
      });

      server.middlewares.use('/api/recovery-notes', async (req: any, res: any, next: any) => {
        if (req.method === 'OPTIONS') {
          res.writeHead(204, {
            'Access-Control-Allow-Origin': '*',
            'Access-Control-Allow-Methods': 'POST, OPTIONS',
            'Access-Control-Allow-Headers': 'Content-Type',
          });
          res.end();
          return;
        }
        if (req.method !== 'POST') {
          next();
          return;
        }

        const envVars = loadLocalEnvVars();
        const apiKey = (process.env.GEMINI_API_KEY || envVars.GEMINI_API_KEY || '').trim();
        const model = (process.env.GEMINI_MODEL || envVars.GEMINI_MODEL || 'gemini-3.5-flash-lite').trim();

        const sendJson = (status: number, obj: unknown) => {
          res.writeHead(status, { 'Content-Type': 'application/json' });
          res.end(JSON.stringify(obj));
        };

        if (!apiKey) {
          sendJson(500, { error: 'GEMINI_API_KEY is missing in .env.local' });
          return;
        }

        try {
          const rawBody = await new Promise<string>((resolve, reject) => {
            let buf = '';
            req.on('data', (chunk: Buffer) => {
              buf += chunk.toString('utf-8');
            });
            req.on('end', () => resolve(buf));
            req.on('error', reject);
          });

          const body = JSON.parse(rawBody || '{}');
          const chapterName = String(body.chapterName ?? '').trim();
          const subject = String(body.subject ?? '').trim();
          const track = body.track === 'JEE' ? 'JEE Main & Advanced' : 'NEET UG';

          if (!chapterName) {
            sendJson(400, { error: 'chapterName is required.' });
            return;
          }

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

          const endpoint = `https://generativelanguage.googleapis.com/v1beta/models/${encodeURIComponent(model)}:generateContent?key=${encodeURIComponent(apiKey)}`;
          const payloadStr = JSON.stringify({
            systemInstruction: { parts: [{ text: systemText }] },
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
          });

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

          const data: any = await upstream.json();
          if (!upstream.ok) {
            sendJson(upstream.status, { error: data?.error?.message || 'Gemini API request failed.' });
            return;
          }

          const rawText = data?.candidates?.[0]?.content?.parts?.[0]?.text?.trim();
          if (!rawText) {
            sendJson(502, { error: 'Empty response from AI Notes generator.' });
            return;
          }

          const cleanedText = String(rawText)
            .replace(/```[a-zA-Z]*\r?\n?/g, '\n')
            .replace(/```/g, '')
            .trim();
          const lines = cleanedText.split(/\r?\n/).map((l) => l.trim()).filter(Boolean);
          const keyConcepts: string[] = [];
          const formulas: string[] = [];
          const examTraps: string[] = [];
          const trickLines: string[] = [];
          let current: 'concepts' | 'formulas' | 'traps' | 'trick' = 'concepts';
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
            const inlineTag = line.match(
              /^\[?(CONCEPTS|KEY CONCEPTS|FORMULAS|TRAPS|EXAM TRAPS|TRICK|QUICK TRICK)\]?\s*[:\-–]\s*(.+)$/i
            );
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

          const notes = {
            title: `${chapterName} — 2-Min NCERT Hinglish Sheet`,
            keyConcepts,
            formulas,
            examTraps,
            quickTrick: trickLines.join(' ').trim(),
          };

          if (notes.keyConcepts.length === 0 && notes.formulas.length === 0 && notes.examTraps.length === 0) {
            sendJson(502, { error: 'Unable to parse AI Notes response.' });
            return;
          }

          sendJson(200, { notes, model });
        } catch (err: any) {
          sendJson(500, { error: err?.message || 'Internal server error' });
        }
      });

      server.middlewares.use('/api/topic-booster', async (req: any, res: any, next: any) => {
        if (req.method === 'OPTIONS') {
          res.writeHead(204, {
            'Access-Control-Allow-Origin': '*',
            'Access-Control-Allow-Methods': 'POST, OPTIONS',
            'Access-Control-Allow-Headers': 'Content-Type',
          });
          res.end();
          return;
        }
        if (req.method !== 'POST') {
          next();
          return;
        }

        const envVars = loadLocalEnvVars();
        const apiKey = (process.env.GEMINI_API_KEY || envVars.GEMINI_API_KEY || '').trim();
        const model = (process.env.GEMINI_MODEL || envVars.GEMINI_MODEL || 'gemini-3.5-flash-lite').trim();

        const sendJson = (status: number, obj: unknown) => {
          res.writeHead(status, { 'Content-Type': 'application/json' });
          res.end(JSON.stringify(obj));
        };

        if (!apiKey) {
          sendJson(500, { error: 'GEMINI_API_KEY is missing in .env.local' });
          return;
        }

        try {
          const rawBody = await new Promise<string>((resolve, reject) => {
            let buf = '';
            req.on('data', (chunk: Buffer) => {
              buf += chunk.toString('utf-8');
            });
            req.on('end', () => resolve(buf));
            req.on('error', reject);
          });

          const body = JSON.parse(rawBody || '{}');
          const endpoint = `https://generativelanguage.googleapis.com/v1beta/models/${encodeURIComponent(model)}:generateContent?key=${encodeURIComponent(apiKey)}`;

          if (body.mode === 'suggest_picks') {
            if (!Array.isArray(body.wrongItems) || body.wrongItems.length === 0) {
              sendJson(200, { picks: [], model });
              return;
            }
            const upstream = await fetch(endpoint, {
              method: 'POST',
              headers: { 'Content-Type': 'application/json' },
              body: JSON.stringify(buildQuickPicksPayload(body)),
              signal: AbortSignal.timeout(15000),
            });
            const data: any = await upstream.json();
            if (!upstream.ok) {
              sendJson(upstream.status, { error: data?.error?.message || 'Gemini API request failed.' });
              return;
            }
            const rawText = data?.candidates?.[0]?.content?.parts?.[0]?.text?.trim() || '';
            sendJson(200, { picks: parseQuickPicks(rawText), model });
            return;
          }

          const topic = String(body.topic ?? '').trim();
          if (topic.length < 2) {
            sendJson(400, { error: 'Please enter a topic or chapter name.' });
            return;
          }

          const validChapterIds = new Set<string>(
            Array.isArray(body.availableChapters) ? body.availableChapters.map((c: any) => c.id) : []
          );

          const upstream = await fetch(endpoint, {
            method: 'POST',
            headers: { 'Content-Type': 'application/json' },
            body: JSON.stringify(buildTopicBoosterPayload(body)),
            signal: AbortSignal.timeout(22000),
          });

          const data: any = await upstream.json();
          if (!upstream.ok) {
            sendJson(upstream.status, { error: data?.error?.message || 'Gemini API request failed.' });
            return;
          }

          const rawText = data?.candidates?.[0]?.content?.parts?.[0]?.text?.trim();
          if (!rawText) {
            sendJson(502, { error: 'Empty AI response' });
            return;
          }

          const parsed = parseTopicBooster(rawText, topic, validChapterIds);
          if (!parsed) {
            sendJson(502, { error: 'Could not parse AI topic pack. Please retry.' });
            return;
          }

          sendJson(200, { ...parsed, model });
        } catch (err: any) {
          sendJson(500, { error: err?.message || 'Internal server error' });
        }
      });
    },
  };
}

export default defineConfig(({ command }) => ({
  plugins: [react(), serveJeePdfsPlugin(), apiAskDoubtPlugin()],
  esbuild:
    command === 'build'
      ? {
          drop: ['console', 'debugger'],
          legalComments: 'none',
        }
      : undefined,
  build: {
    emptyOutDir: true,
    sourcemap: false,
    chunkSizeWarningLimit: 2500,
  },
  server: {
    port: 5175,
    strictPort: false,
    watch: {
      ignored: [
        '**/dist/**',
        '**/android/**',
        '**/scratch/**',
        '**/.git/**',
        '**/.system_generated/**',
        '**/public/chapter_questions/**',
      ],
    },
  },
}));
