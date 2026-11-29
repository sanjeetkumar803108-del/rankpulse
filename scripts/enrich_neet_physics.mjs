import fs from 'node:fs';
import path from 'node:path';

const ROOT = path.resolve(import.meta.dirname, '..');
const CQ_DIR = path.join(ROOT, 'public', 'chapter_questions');

function loadApiKey() {
  if (process.env.GEMINI_API_KEY) return process.env.GEMINI_API_KEY.trim();
  for (const envFile of ['.env', '.env.local']) {
    const p = path.join(ROOT, envFile);
    if (!fs.existsSync(p)) continue;
    const lines = fs.readFileSync(p, 'utf8').split(/\r?\n/);
    for (const line of lines) {
      const m = line.match(/^\s*GEMINI_API_KEY\s*=\s*(.+?)\s*$/);
      if (m) return m[1].replace(/^['"]|['"]$/g, '').trim();
    }
  }
  return '';
}

const API_KEY = loadApiKey();
if (!API_KEY) {
  console.error('Missing GEMINI_API_KEY. Add GEMINI_API_KEY=your_key to .env and re-run.');
  process.exit(1);
}

const MODEL = process.env.GEMINI_MODEL || 'gemini-2.5-flash';
const BATCH_SIZE = 12;

function isPlaceholder(q) {
  const sol = (q.solutionSteps || []).join(' ');
  return (
    !q.solutionSteps ||
    q.solutionSteps.length === 0 ||
    /official .*answer key|official paper:|verified nta answer key/i.test(sol)
  );
}

async function generateBatch(items) {
  const payload = items.map((q) => ({
    id: q.id,
    chapter: q.chapterName,
    prompt: q.prompt,
    options: q.options || [],
    correctOption:
      typeof q.correctIndex === 'number' && q.options?.[q.correctIndex]
        ? `(${String.fromCharCode(65 + q.correctIndex)}) ${q.options[q.correctIndex]}`
        : q.numericalAnswer || 'See answer key',
  }));

  const systemInstruction = `You are a friendly Indian NEET Physics teacher.
For each question, return JSON array items with:
- "id": exact question id
- "solutionSteps": 2 to 4 VERY SHORT, simple, crystal-clear bullet points (plain text/simple math, NO long paragraphs, NO hard jargon). Show formula -> values -> final answer.
- "hinglishMentorNote": 1-2 short, warm Hinglish lines explaining the core concept simply.
- "shortcutTrick": 1 short exam shortcut or memory tip.
Return ONLY valid JSON array.`;

  const res = await fetch(
    `https://generativelanguage.googleapis.com/v1beta/models/${MODEL}:generateContent?key=${API_KEY}`,
    {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify({
        system_instruction: { parts: [{ text: systemInstruction }] },
        contents: [{ role: 'user', parts: [{ text: JSON.stringify(payload) }] }],
        generationConfig: {
          responseMimeType: 'application/json',
          temperature: 0.2,
        },
      }),
    }
  );

  if (!res.ok) {
    const errText = await res.text();
    throw new Error(`Gemini API error ${res.status}: ${errText.slice(0, 300)}`);
  }

  const data = await res.json();
  const text = data.candidates?.[0]?.content?.parts?.[0]?.text || '[]';
  return JSON.parse(text);
}

async function main() {
  const files = fs
    .readdirSync(CQ_DIR)
    .filter((f) => f.startsWith('neet-phy-') && f.endsWith('.json'))
    .sort();

  let totalUpdated = 0;
  for (const f of files) {
    const fullPath = path.join(CQ_DIR, f);
    const arr = JSON.parse(fs.readFileSync(fullPath, 'utf8'));
    const pending = arr.filter(isPlaceholder);
    console.log(`[${f}] total=${arr.length}, pending=${pending.length}`);

    for (let i = 0; i < pending.length; i += BATCH_SIZE) {
      const batch = pending.slice(i, i + BATCH_SIZE);
      const results = await generateBatch(batch);
      const byId = new Map(results.map((r) => [r.id, r]));

      let batchChanged = false;
      for (const q of batch) {
        const r = byId.get(q.id);
        if (!r || !Array.isArray(r.solutionSteps) || r.solutionSteps.length === 0) continue;
        q.solutionSteps = r.solutionSteps.map((s) => String(s).trim()).filter(Boolean);
        if (r.hinglishMentorNote) q.hinglishMentorNote = String(r.hinglishMentorNote).trim();
        if (r.shortcutTrick) q.shortcutTrick = String(r.shortcutTrick).trim();
        totalUpdated++;
        batchChanged = true;
      }

      if (batchChanged) {
        fs.writeFileSync(fullPath, JSON.stringify(arr, null, 2), 'utf8');
      }
      console.log(`  -> processed ${Math.min(i + BATCH_SIZE, pending.length)}/${pending.length}`);
    }
  }
  console.log(`Done! Enriched ${totalUpdated} NEET Physics questions.`);
}

main().catch((err) => {
  console.error(err);
  process.exit(1);
});
