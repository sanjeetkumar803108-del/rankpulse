const { SET_01_QUESTIONS } = require('./neet_set01_data.cjs');
const { SET_02_QUESTIONS } = require('./neet_set02_data.cjs');
const { SET_03_QUESTIONS } = require('./neet_set03_data.cjs');

console.log('Set 01 Count:', SET_01_QUESTIONS.length);
console.log('Set 02 Count:', SET_02_QUESTIONS.length);
console.log('Set 03 Count:', SET_03_QUESTIONS.length);

function normalize(str) {
  return str.toLowerCase().replace(/[^a-z0-9]/g, '').trim();
}

const map01 = new Map();
SET_01_QUESTIONS.forEach(q => map01.set(normalize(q.prompt).substring(0, 40), q));

const map02 = new Map();
SET_02_QUESTIONS.forEach(q => map02.set(normalize(q.prompt).substring(0, 40), q));

const map03 = new Map();
SET_03_QUESTIONS.forEach(q => map03.set(normalize(q.prompt).substring(0, 40), q));

let dupes01_02 = 0;
let dupes01_03 = 0;
let dupes02_03 = 0;

SET_02_QUESTIONS.forEach(q => {
  const key = normalize(q.prompt).substring(0, 40);
  if (map01.has(key)) {
    console.log('Duplicate between 01 and 02:', q.prompt.substring(0, 60));
    dupes01_02++;
  }
});

SET_03_QUESTIONS.forEach(q => {
  const key = normalize(q.prompt).substring(0, 40);
  if (map01.has(key)) {
    console.log('Duplicate between 01 and 03:', q.prompt.substring(0, 60));
    dupes01_03++;
  }
  if (map02.has(key)) {
    console.log('Duplicate between 02 and 03:', q.prompt.substring(0, 60));
    dupes02_03++;
  }
});

console.log(`Results:`);
console.log(`Duplicates between Set 01 & Set 02: ${dupes01_02}`);
console.log(`Duplicates between Set 01 & Set 03: ${dupes01_03}`);
console.log(`Duplicates between Set 02 & Set 03: ${dupes02_03}`);

if (dupes01_02 === 0 && dupes01_03 === 0 && dupes02_03 === 0) {
  console.log('SUCCESS: All 3 sets have 100% UNIQUE, NON-REPEATING QUESTIONS!');
} else {
  console.error('ERROR: Duplicates found!');
  process.exit(1);
}
