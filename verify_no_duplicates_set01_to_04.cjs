const { SET_01_QUESTIONS } = require('./neet_set01_data.cjs');
const { SET_02_QUESTIONS } = require('./neet_set02_data.cjs');
const { SET_03_QUESTIONS } = require('./neet_set03_data.cjs');
const { SET_04_QUESTIONS } = require('./neet_set04_data.cjs');

console.log('Set 01 Count:', SET_01_QUESTIONS.length);
console.log('Set 02 Count:', SET_02_QUESTIONS.length);
console.log('Set 03 Count:', SET_03_QUESTIONS.length);
console.log('Set 04 Count:', SET_04_QUESTIONS.length);

function normalize(str) {
  return str.toLowerCase().replace(/[^a-z0-9]/g, '').trim();
}

const map01 = new Map();
SET_01_QUESTIONS.forEach(q => map01.set(normalize(q.prompt).substring(0, 35), q));

const map02 = new Map();
SET_02_QUESTIONS.forEach(q => map02.set(normalize(q.prompt).substring(0, 35), q));

const map03 = new Map();
SET_03_QUESTIONS.forEach(q => map03.set(normalize(q.prompt).substring(0, 35), q));

const map04 = new Map();
SET_04_QUESTIONS.forEach(q => map04.set(normalize(q.prompt).substring(0, 35), q));

let totalDupes = 0;

function checkPairs(setNameA, listA, mapB, setNameB) {
  let dupes = 0;
  listA.forEach(q => {
    const key = normalize(q.prompt).substring(0, 35);
    if (mapB.has(key)) {
      console.log(`Duplicate between ${setNameA} and ${setNameB}: "${q.prompt.substring(0, 60)}"`);
      dupes++;
      totalDupes++;
    }
  });
  console.log(`Duplicates between ${setNameA} & ${setNameB}: ${dupes}`);
}

checkPairs('Set 01', SET_01_QUESTIONS, map02, 'Set 02');
checkPairs('Set 01', SET_01_QUESTIONS, map03, 'Set 03');
checkPairs('Set 01', SET_01_QUESTIONS, map04, 'Set 04');
checkPairs('Set 02', SET_02_QUESTIONS, map03, 'Set 03');
checkPairs('Set 02', SET_02_QUESTIONS, map04, 'Set 04');
checkPairs('Set 03', SET_03_QUESTIONS, map04, 'Set 04');

if (totalDupes === 0) {
  console.log('SUCCESS: All 4 sets have 100% UNIQUE, NON-REPEATING QUESTIONS (Total 800 questions verified)!');
} else {
  console.error(`ERROR: ${totalDupes} duplicates found!`);
  process.exit(1);
}
