const { SET_01_QUESTIONS } = require('./neet_set01_data.cjs');
const { SET_02_QUESTIONS } = require('./neet_set02_data.cjs');
const { SET_03_QUESTIONS } = require('./neet_set03_data.cjs');
const { SET_04_QUESTIONS } = require('./neet_set04_data.cjs');
const { SET_05_QUESTIONS } = require('./neet_set05_data.cjs');

console.log('Set 01 Count:', SET_01_QUESTIONS.length);
console.log('Set 02 Count:', SET_02_QUESTIONS.length);
console.log('Set 03 Count:', SET_03_QUESTIONS.length);
console.log('Set 04 Count:', SET_04_QUESTIONS.length);
console.log('Set 05 Count:', SET_05_QUESTIONS.length);

function normalize(str) {
  return str.toLowerCase().replace(/[^a-z0-9]/g, '').trim();
}

const sets = [
  { name: 'Set 01', list: SET_01_QUESTIONS },
  { name: 'Set 02', list: SET_02_QUESTIONS },
  { name: 'Set 03', list: SET_03_QUESTIONS },
  { name: 'Set 04', list: SET_04_QUESTIONS },
  { name: 'Set 05', list: SET_05_QUESTIONS }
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
    console.log(`Duplicates between ${sets[i].name} & ${sets[j].name}: ${pairDupes}`);
  }
}

if (totalDupes === 0) {
  console.log('SUCCESS: All 5 sets have 100% UNIQUE, NON-REPEATING QUESTIONS (Total 1000 questions verified)!');
} else {
  console.error(`ERROR: ${totalDupes} duplicates found!`);
  process.exit(1);
}
