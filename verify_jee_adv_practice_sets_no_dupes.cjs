const s1 = require('./jee_adv_set01_data.cjs').SET_01_ADV_QUESTIONS;
const s2 = require('./jee_adv_set02_data.cjs').SET_02_ADV_QUESTIONS;
const s3 = require('./jee_adv_set03_data.cjs').SET_03_ADV_QUESTIONS;
const s4 = require('./jee_adv_set04_data.cjs').SET_04_ADV_QUESTIONS;
const s5 = require('./jee_adv_set05_data.cjs').SET_05_ADV_QUESTIONS;

const allSets = [
  { name: 'Set 01', list: s1 },
  { name: 'Set 02', list: s2 },
  { name: 'Set 03', list: s3 },
  { name: 'Set 04', list: s4 },
  { name: 'Set 05', list: s5 }
];

console.log('=== AUDITING 5 JEE ADVANCED MASTER PRACTICE SETS ===\n');

let grandTotal = 0;
const globalIdMap = new Map();
const globalPromptMap = new Map();

allSets.forEach(s => {
  const phy = s.list.filter(q => q.subject === 'Physics').length;
  const chem = s.list.filter(q => q.subject === 'Chemistry').length;
  const math = s.list.filter(q => q.subject === 'Mathematics').length;
  console.log(`[${s.name}] Total: ${s.list.length} | Physics: ${phy} | Chemistry: ${chem} | Mathematics: ${math}`);
  
  if (s.list.length !== 54 || phy !== 18 || chem !== 18 || math !== 18) {
    throw new Error(`Incomplete breakdown in ${s.name}`);
  }

  s.list.forEach((q, idx) => {
    grandTotal++;
    // Check ID uniqueness
    if (globalIdMap.has(q.id)) {
      throw new Error(`Duplicate Question ID ${q.id} found in ${s.name} and ${globalIdMap.get(q.id)}`);
    }
    globalIdMap.set(q.id, s.name);

    // Check Prompt Uniqueness
    const norm = q.prompt.trim().toLowerCase().replace(/[^a-z0-9]/g, '');
    if (globalPromptMap.has(norm)) {
      throw new Error(`Duplicate Question Prompt detected!\nSet: ${s.name} (Q${idx+1})\nPrevious Set: ${globalPromptMap.get(norm).set}\nPrompt: ${q.prompt}`);
    }
    globalPromptMap.set(norm, { set: s.name, qNum: idx + 1 });

    // Validate fields
    if (!q.correctAnswer || !q.solutionSteps || q.solutionSteps.length === 0 || !q.hinglishMentorNote) {
      throw new Error(`Incomplete metadata in ${s.name} Q${idx+1} (${q.id})`);
    }
  });
});

console.log(`\n✅ ZERO DUPLICATION AUDIT PASSED!`);
console.log(`Total Master Sets: 5`);
console.log(`Total Unique Questions: ${grandTotal}`);
console.log(`Zero Repeated Questions Guaranteed: 100%`);
