const fs = require('fs');
const path = require('path');

const s1 = require('./jee_set01_data.cjs').SET_01_QUESTIONS;
const s2 = require('./jee_set02_data.cjs').SET_02_QUESTIONS;
const s3 = require('./jee_set03_data.cjs').SET_03_QUESTIONS;
const s4 = require('./jee_set04_data.cjs').SET_04_QUESTIONS;
const s5 = require('./jee_set05_data.cjs').SET_05_QUESTIONS;
const s6 = require('./jee_set06_data.cjs').SET_06_QUESTIONS;
const s7 = require('./jee_set07_data.cjs').SET_07_QUESTIONS;
const s8 = require('./jee_set08_data.cjs').SET_08_QUESTIONS;
const s9 = require('./jee_set09_data.cjs').SET_09_QUESTIONS;
const s10 = require('./jee_set10_data.cjs').SET_10_QUESTIONS;

const allSets = [
  { name: 'Set 01', qs: s1 },
  { name: 'Set 02', qs: s2 },
  { name: 'Set 03', qs: s3 },
  { name: 'Set 04', qs: s4 },
  { name: 'Set 05', qs: s5 },
  { name: 'Set 06', qs: s6 },
  { name: 'Set 07', qs: s7 },
  { name: 'Set 08', qs: s8 },
  { name: 'Set 09', qs: s9 },
  { name: 'Set 10', qs: s10 }
];

console.log('========================================================');
console.log('VERIFYING ZERO DUPLICATES & REAL EXAM PATTERN ACROSS ALL 10 JEE SETS');
console.log('========================================================\n');

let totalQuestions = 0;
const seenIds = new Set();
const seenPrompts = new Map();
let duplicateFound = false;

allSets.forEach(({ name, qs }) => {
  console.log(`Checking ${name}: ${qs.length} questions`);
  totalQuestions += qs.length;

  // Pattern check
  const phy = qs.filter(q => q.subject === 'Physics');
  const chem = qs.filter(q => q.subject === 'Chemistry');
  const math = qs.filter(q => q.subject === 'Mathematics');

  const phyMcq = phy.filter(q => q.format === 'MCQ').length;
  const phyNum = phy.filter(q => q.format === 'Numerical').length;
  const chemMcq = chem.filter(q => q.format === 'MCQ').length;
  const chemNum = chem.filter(q => q.format === 'Numerical').length;
  const mathMcq = math.filter(q => q.format === 'MCQ').length;
  const mathNum = math.filter(q => q.format === 'Numerical').length;

  console.log(`  Physics: ${phy.length} (MCQ: ${phyMcq}, Num: ${phyNum})`);
  console.log(`  Chemistry: ${chem.length} (MCQ: ${chemMcq}, Num: ${chemNum})`);
  console.log(`  Mathematics: ${math.length} (MCQ: ${mathMcq}, Num: ${mathNum})`);

  if (phy.length !== 25 || chem.length !== 25 || math.length !== 25) {
    console.error(`  ERROR: Invalid subject count in ${name}!`);
    duplicateFound = true;
  }
  if (phyMcq !== 20 || phyNum !== 5 || chemMcq !== 20 || chemNum !== 5 || mathMcq !== 20 || mathNum !== 5) {
    console.error(`  ERROR: Invalid section structure in ${name}!`);
    duplicateFound = true;
  }

  qs.forEach(q => {
    // Check ID
    if (seenIds.has(q.id)) {
      console.error(`  DUPLICATE ID: ${q.id}`);
      duplicateFound = true;
    }
    seenIds.add(q.id);

    // Check Prompt
    const normPrompt = q.prompt.trim().toLowerCase().replace(/[^a-z0-9]/g, '');
    if (seenPrompts.has(normPrompt)) {
      console.error(`  DUPLICATE PROMPT found between ${seenPrompts.get(normPrompt)} and ${name}:`);
      console.error(`    "${q.prompt.slice(0, 60)}..."`);
      duplicateFound = true;
    } else {
      seenPrompts.set(normPrompt, `${name} (${q.id})`);
    }
  });
});

console.log('\n--------------------------------------------------------');
console.log(`Total questions analyzed: ${totalQuestions}`);
console.log(`Total unique IDs: ${seenIds.size}`);
console.log(`Total unique prompts: ${seenPrompts.size}`);

if (!duplicateFound && totalQuestions === 750 && seenPrompts.size === 750) {
  console.log('\n>>> AUDIT PASSED 100%! ZERO DUPLICATES FOUND ACROSS ALL 10 SETS! <<<');
  console.log('>>> 100% REAL NTA JEE MAIN EXAM BLUEPRINT VERIFIED! <<<');
} else {
  console.error('\n>>> AUDIT FAILED! DUPLICATES DETECTED! <<<');
  process.exit(1);
}
