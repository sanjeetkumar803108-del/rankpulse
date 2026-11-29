const fs = require('fs');
const path = require('path');

const jeeJsonDir = 'public/jee_main_pyqs_json';
const chDir = 'public/chapter_questions';

function normalize(str) {
  return (str || '').toLowerCase().replace(/[^a-z0-9]/g, '');
}

const byYear = {};
const allJee = [];

for (const f of fs.readdirSync(jeeJsonDir)) {
  if (!f.endsWith('.json')) continue;
  const qs = JSON.parse(fs.readFileSync(path.join(jeeJsonDir, f), 'utf8'));
  for (const q of qs) {
    if (!q.promptImage) continue;
    const normPrompt = normalize(q.prompt);
    const entry = { q, normPrompt, yearTag: (q.yearTag || '').toLowerCase() };
    allJee.push(entry);
    if (!byYear[entry.yearTag]) byYear[entry.yearTag] = [];
    byYear[entry.yearTag].push(entry);
  }
}

console.log(`Loaded ${allJee.length} JEE Main visual questions for chapter matching.`);

function findMatch(chQ) {
  const norm = normalize(chQ.prompt);
  if (norm.length < 15) return null;
  const snippet = norm.slice(0, 40);
  const yearKey = (chQ.yearTag || '').toLowerCase();
  const candidates = byYear[yearKey] || allJee;

  for (const c of candidates) {
    if (c.normPrompt.includes(snippet) || (c.normPrompt.length >= 25 && norm.includes(c.normPrompt.slice(0, 35)))) {
      return c.q;
    }
  }
  const shortSnippet = norm.slice(0, 30);
  for (const c of allJee) {
    if (c.normPrompt.includes(shortSnippet)) return c.q;
  }
  return null;
}

const chFiles = fs.readdirSync(chDir).filter(f => f.startsWith('jee-') && !f.startsWith('jee-adv-') && f.endsWith('.json'));
let attached = 0;

for (const f of chFiles) {
  const p = path.join(chDir, f);
  const qs = JSON.parse(fs.readFileSync(p, 'utf8'));
  let modified = false;
  for (const q of qs) {
    const m = findMatch(q);
    if (m && m.promptImage) {
      const diskPath = path.join('public', m.promptImage);
      if (fs.existsSync(diskPath) && fs.statSync(diskPath).size > 500) {
        q.promptImage = m.promptImage;
        attached++;
        modified = true;
      }
    }
  }
  if (modified) fs.writeFileSync(p, JSON.stringify(qs, null, 2));
}

console.log(`Attached ${attached} JEE Main screenshots across ${chFiles.length} JEE Main chapters!`);
