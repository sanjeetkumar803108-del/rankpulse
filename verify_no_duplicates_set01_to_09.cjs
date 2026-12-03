const fs = require('fs');

const { SET_01_QUESTIONS } = require('./neet_set01_data.cjs');
const { SET_02_QUESTIONS } = require('./neet_set02_data.cjs');
const { SET_03_QUESTIONS } = require('./neet_set03_data.cjs');
const { SET_04_QUESTIONS } = require('./neet_set04_data.cjs');
const { SET_05_QUESTIONS } = require('./neet_set05_data.cjs');
const { SET_06_QUESTIONS } = require('./neet_set06_data.cjs');
const { SET_07_QUESTIONS } = require('./neet_set07_data.cjs');
const { SET_08_QUESTIONS } = require('./neet_set08_data.cjs');
const { SET_09_QUESTIONS } = require('./neet_set09_data.cjs');

const sets = [
  { name: 'Set 01', list: SET_01_QUESTIONS },
  { name: 'Set 02', list: SET_02_QUESTIONS },
  { name: 'Set 03', list: SET_03_QUESTIONS },
  { name: 'Set 04', list: SET_04_QUESTIONS },
  { name: 'Set 05', list: SET_05_QUESTIONS },
  { name: 'Set 06', list: SET_06_QUESTIONS },
  { name: 'Set 07', list: SET_07_QUESTIONS },
  { name: 'Set 08', list: SET_08_QUESTIONS },
  { name: 'Set 09', list: SET_09_QUESTIONS }
];

console.log('Sets loaded:');
let totalQ = 0;
sets.forEach(s => {
  console.log(`- ${s.name}: ${s.list.length} questions`);
  totalQ += s.list.length;
});
console.log(`Total questions across 9 sets: ${totalQ}`);

function norm(s) {
  return (s || '').toLowerCase().replace(/[^a-z0-9]/g, '').trim();
}

let totalDupes = 0;
const collisions = [];

for (let i = 0; i < sets.length; i++) {
  for (let j = i + 1; j < sets.length; j++) {
    const mapJ = new Map();
    sets[j].list.forEach(q => mapJ.set(norm(q.prompt).substring(0, 35), q));

    let pairDupes = 0;
    sets[i].list.forEach(q => {
      const key = norm(q.prompt).substring(0, 35);
      if (mapJ.has(key)) {
        const other = mapJ.get(key);
        collisions.push({
          setA: sets[i].name,
          qA: q.id,
          promptA: q.prompt,
          setB: sets[j].name,
          qB: other.id,
          promptB: other.prompt
        });
        pairDupes++;
        totalDupes++;
      }
    });

    if (pairDupes === 0) {
      console.log(`PASS: Zero duplicates between ${sets[i].name} and ${sets[j].name}`);
    }
  }
}

// Check within Set 09 itself
const set9Keys = new Set();
let internalDupes = 0;
sets[8].list.forEach((q, idx) => {
  const k = norm(q.prompt).substring(0, 35);
  if (set9Keys.has(k)) {
    console.log(`Internal duplicate in Set 09 at Q${idx+1}: "${q.prompt.substring(0, 60)}"`);
    internalDupes++;
  }
  set9Keys.add(k);
});

console.log(`\n========================================`);
console.log(`Total Sets Tested: 9 (1,800 total questions)`);
console.log(`Total Cross-Set Collisions: ${totalDupes}`);
console.log(`Total Internal Set 09 Collisions: ${internalDupes}`);

if (collisions.length > 0) {
  console.log('\n--- COLLISION DETAILS ---');
  collisions.forEach((c, idx) => {
    console.log(`[#${idx + 1}] ${c.setA} (Q${c.qA}) vs ${c.setB} (Q${c.qB})`);
    console.log(`  ${c.setA}: "${c.promptA.slice(0, 90)}"`);
    console.log(`  ${c.setB}: "${c.promptB.slice(0, 90)}"`);
  });
  process.exit(1);
} else {
  console.log(`SUCCESS: 100% UNIQUE QUESTIONS ACROSS ALL 9 SETS!`);
  
  // Save combined used questions
  const allQuestions = [];
  sets.forEach(s => {
    s.list.forEach(q => {
      allQuestions.push({
        set: s.name,
        id: q.id,
        subject: q.subject,
        prompt: q.prompt,
        correctAnswer: q.correctAnswer
      });
    });
  });
  fs.writeFileSync('./used_questions_01_to_09.json', JSON.stringify(allQuestions, null, 2), 'utf-8');
  console.log(`Saved ${allQuestions.length} questions to used_questions_01_to_09.json`);
  process.exit(0);
}
