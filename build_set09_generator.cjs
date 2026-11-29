// Script to generate 200 authentic questions for NEET Practice Set 09
// Booklet Code: RP-NEET-09
const fs = require('fs');

const usedList = JSON.parse(fs.readFileSync('./used_questions_01_to_08.json', 'utf-8'));
function norm(s) { return (s || '').toLowerCase().replace(/[^a-z0-9]/g, '').trim(); }

const usedPrefixes = new Set();
usedList.forEach(q => {
  const p = norm(q.prompt || q.question);
  if (p.length >= 25) usedPrefixes.add(p.substring(0, 30));
});

console.log(`Loaded ${usedList.length} previous questions. Unique 30-char prefixes: ${usedPrefixes.size}`);

// We will construct the 200 questions
// We'll write them in 4 distinct blocks: Physics (50), Chemistry (50), Botany (50), Zoology (50).
