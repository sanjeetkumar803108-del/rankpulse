const fs = require('fs');
const path = require('path');

const pyqDir = 'public/neet_pyqs_json';
const chDir = 'public/chapter_questions';

// Load all 29 official NEET papers
const officialByYear = {};
const allOfficial = [];

for (const f of fs.readdirSync(pyqDir)) {
  if (!f.endsWith('.json')) continue;
  const qs = JSON.parse(fs.readFileSync(path.join(pyqDir, f), 'utf8'));
  for (const q of qs) {
    const normPrompt = normalize(q.prompt || '');
    const entry = { q, normPrompt, yearTag: (q.yearTag || '').toLowerCase() };
    allOfficial.push(entry);
    if (!officialByYear[entry.yearTag]) officialByYear[entry.yearTag] = [];
    officialByYear[entry.yearTag].push(entry);
  }
}

function normalize(str) {
  return str
    .toLowerCase()
    .replace(/[^a-z0-9]/g, '');
}

function needsVisualScreenshot(q, officialQ) {
  if (!officialQ.promptImage) return false;

  const p = (q.prompt || '').toLowerCase();
  // Check if prompt references figure, diagram, table, match list, graph, structure, or has stripped math blanks
  const visualKeywords = /figure|diagram|graph|circuit|table|match\s+list|list\s*-?\s*i|column\s*-?\s*i|as\s+shown|shown\s+below|given\s+below|following\s+reactions?|structure|compound|identify\s+[a-z]\b|product\s+[a-z]\b|reagent|equation|plot|curve|spectrum|image|pictorial/i;
  if (visualKeywords.test(p)) return true;

  // Check if PDF text had stripped math symbols (e.g. "is ,", "of is:", "= ,", "to .")
  const strippedMath = /\b(?:is|are|was|were|be|of|by|at|to|from|in|with|between|and|where)\s*[,.:;]\s*(?:is|are|the|and|or|in|of|to|$)/i;
  if (strippedMath.test(p)) return true;

  return false;
}

function findOfficialMatch(chQ) {
  const norm = normalize(chQ.prompt || '');
  if (norm.length < 15) return null;

  const snippet = norm.slice(0, 45);
  const yearKey = (chQ.yearTag || '').toLowerCase();

  // 1. Search within same yearTag first
  const candidates = officialByYear[yearKey] || allOfficial;
  for (const c of candidates) {
    if (c.normPrompt.includes(snippet) || (c.normPrompt.length >= 25 && norm.includes(c.normPrompt.slice(0, 40)))) {
      return c.q;
    }
  }

  // 2. Fallback: search across all years using shorter snippet
  const shortSnippet = norm.slice(0, 35);
  for (const c of allOfficial) {
    if (c.normPrompt.includes(shortSnippet)) {
      return c.q;
    }
  }

  return null;
}

let totalMatched = 0;
let promptImgsAttached = 0;
let optionImgsAttached = 0;

const chFiles = fs.readdirSync(chDir).filter(f => f.startsWith('neet-') && f.endsWith('.json'));

for (const file of chFiles) {
  const filePath = path.join(chDir, file);
  const qs = JSON.parse(fs.readFileSync(filePath, 'utf8'));
  let modified = false;

  for (const q of qs) {
    // Clean any previously attached optionImages so text options / typing box stay clean
    if (q.optionImages) {
      delete q.optionImages;
      modified = true;
    }

    const match = findOfficialMatch(q);
    if (match) {
      totalMatched++;
      if (needsVisualScreenshot(q, match)) {
        if (match.promptImage) {
          const imgDiskPath = path.join('public', match.promptImage);
          if (fs.existsSync(imgDiskPath) && fs.statSync(imgDiskPath).size > 500) {
            q.promptImage = match.promptImage;
            promptImgsAttached++;
            modified = true;
          }
        }
      }
    }
  }

  if (modified) {
    fs.writeFileSync(filePath, JSON.stringify(qs, null, 2));
  }
}

console.log('=== SCREENSHOT MATCHING COMPLETE ===');
console.log('NEET chapter files checked:', chFiles.length);
console.log('Questions matched with official papers:', totalMatched);
console.log('Questions with promptImage attached:', promptImgsAttached);
console.log('Questions with optionImages attached:', optionImgsAttached);
