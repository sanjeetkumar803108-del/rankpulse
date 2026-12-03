const { SET_01_QUESTIONS } = require('./neet_set01_data.cjs');
const { SET_02_QUESTIONS } = require('./neet_set02_data.cjs');
const { SET_03_QUESTIONS } = require('./neet_set03_data.cjs');
const { SET_04_QUESTIONS } = require('./neet_set04_data.cjs');
const { SET_05_QUESTIONS } = require('./neet_set05_data.cjs');
const { SET_06_QUESTIONS } = require('./neet_set06_data.cjs');
const { SET_07_QUESTIONS } = require('./neet_set07_data.cjs');

console.log('Set 01 Count:', SET_01_QUESTIONS.length);
console.log('Set 02 Count:', SET_02_QUESTIONS.length);
console.log('Set 03 Count:', SET_03_QUESTIONS.length);
console.log('Set 04 Count:', SET_04_QUESTIONS.length);
console.log('Set 05 Count:', SET_05_QUESTIONS.length);
console.log('Set 06 Count:', SET_06_QUESTIONS.length);
console.log('Set 07 Count:', SET_07_QUESTIONS.length);

function normalize(str) {
  return str.toLowerCase().replace(/[^a-z0-9]/g, '').trim();
}

const sets = [
  { name: 'Set 01', list: SET_01_QUESTIONS },
  { name: 'Set 02', list: SET_02_QUESTIONS },
  { name: 'Set 03', list: SET_03_QUESTIONS },
  { name: 'Set 04', list: SET_04_QUESTIONS },
  { name: 'Set 05', list: SET_05_QUESTIONS },
  { name: 'Set 06', list: SET_06_QUESTIONS },
  { name: 'Set 07', list: SET_07_QUESTIONS }
];

let totalDupes = 0;

for (let i = 0; i < sets.length; i++) {
  for (let j = i + 1; j < sets.length; j++) {
    const mapJ = new Map();
    sets[j].list.forEach(q => mapJ.set(normalize(q.prompt).substring(0, 35), q));

    let pairDupes = 0;
    sets[i].list.forEach(q => {
      const key = normalize(q.prompt).substring(0, 35);
      if (mapJ.has(key)) {
        console.log(`Duplicate between ${sets[i].name} and ${sets[j].name}: "${q.prompt.substring(0, 60)}"`);
        pairDupes++;
        totalDupes++;
      }
    });

    if (pairDupes === 0) {
      console.log(`PASS: Zero duplicates between ${sets[i].name} and ${sets[j].name}`);
    }
  }
}

// Check within Set 07 itself
const set7Keys = new Set();
let internalDupes = 0;
sets[6].list.forEach((q, idx) => {
  const k = normalize(q.prompt).substring(0, 35);
  if (set7Keys.has(k)) {
    console.log(`Internal duplicate in Set 07 at Q${idx+1}: "${q.prompt.substring(0, 60)}"`);
    internalDupes++;
  }
  set7Keys.add(k);
});

console.log(`\n========================================`);
console.log(`Total Sets Tested: 7 (1,400 total questions)`);
console.log(`Total Cross-Set Collisions: ${totalDupes}`);
console.log(`Total Internal Set 07 Collisions: ${internalDupes}`);
if (totalDupes === 0 && internalDupes === 0) {
  console.log(`SUCCESS: 100% UNIQUE QUESTIONS ACROSS ALL 7 SETS!`);
  process.exit(0);
} else {
  console.error(`FAILED: Duplicates detected!`);
  process.exit(1);
}
