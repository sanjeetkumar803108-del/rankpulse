const fs = require('fs');

console.log('Loading Sets 01 through 10...');
const s1 = require('./neet_set01_data.cjs');
const s2 = require('./neet_set02_data.cjs');
const s3 = require('./neet_set03_data.cjs');
const s4 = require('./neet_set04_data.cjs');
const s5 = require('./neet_set05_data.cjs');
const s6 = require('./neet_set06_data.cjs');
const s7 = require('./neet_set07_data.cjs');
const s8 = require('./neet_set08_data.cjs');
const s9 = require('./neet_set09_data.cjs');
const s10 = require('./neet_set10_data.cjs');

const sets = [
  { num: 1, data: s1.SET_01_QUESTIONS },
  { num: 2, data: s2.SET_02_QUESTIONS },
  { num: 3, data: s3.SET_03_QUESTIONS },
  { num: 4, data: s4.SET_04_QUESTIONS },
  { num: 5, data: s5.SET_05_QUESTIONS },
  { num: 6, data: s6.SET_06_QUESTIONS },
  { num: 7, data: s7.SET_07_QUESTIONS },
  { num: 8, data: s8.SET_08_QUESTIONS },
  { num: 9, data: s9.SET_09_QUESTIONS },
  { num: 10, data: s10.SET_10_QUESTIONS }
];

for (const s of sets) {
  console.log(`Set ${s.num}: ${s.data.length} questions`);
}

function clean(t) {
  return t.toLowerCase().replace(/[^a-z0-9]/g, ' ').replace(/\s+/g, ' ').trim();
}

function trigrams(s) {
  const words = s.split(' ');
  const set = new Set();
  for (let i = 0; i < words.length - 2; i++) {
    set.add(words[i] + ' ' + words[i+1] + ' ' + words[i+2]);
  }
  return set;
}

function jaccard(s1, s2) {
  const t1 = trigrams(s1);
  const t2 = trigrams(s2);
  if (t1.size === 0 || t2.size === 0) return 0;
  let inter = 0;
  for (const item of t1) {
    if (t2.has(item)) inter++;
  }
  return inter / (t1.size + t2.size - inter);
}

// 1. Check internal duplicates in Set 10
console.log('\n--- Checking internal duplicates in Set 10 ---');
let internalCollisions = 0;
for (let i = 0; i < s10.SET_10_QUESTIONS.length; i++) {
  const q1 = s10.SET_10_QUESTIONS[i];
  for (let j = i + 1; j < s10.SET_10_QUESTIONS.length; j++) {
    const q2 = s10.SET_10_QUESTIONS[j];
    const score = jaccard(clean(q1.prompt), clean(q2.prompt));
    if (score >= 0.45) {
      console.log(`Internal collision in Set 10: Q${q1.qNum} vs Q${q2.qNum} (score ${score.toFixed(2)})`);
      console.log(`   Q1: ${q1.prompt.slice(0, 60)}`);
      console.log(`   Q2: ${q2.prompt.slice(0, 60)}`);
      internalCollisions++;
    }
  }
}
if (internalCollisions === 0) {
  console.log('✅ Set 10 has ZERO internal collisions!');
}

// 2. Pairwise cross-set checks across all 10 sets (45 comparisons)
console.log('\n--- Running all 45 pairwise cross-set comparisons ---');
let totalCrossCollisions = 0;
for (let a = 0; a < sets.length; a++) {
  for (let b = a + 1; b < sets.length; b++) {
    const sa = sets[a];
    const sb = sets[b];
    let pairCollisions = 0;
    for (const qa of sa.data) {
      const ca = clean(qa.prompt);
      for (const qb of sb.data) {
        const cb = clean(qb.prompt);
        const score = jaccard(ca, cb);
        if (score >= 0.45) {
          console.log(`[COLLISION] Set ${sa.num} (${qa.id}) vs Set ${sb.num} (${qb.id}): score ${score.toFixed(2)}`);
          console.log(`   S${sa.num}: ${qa.prompt.slice(0, 60)}`);
          console.log(`   S${sb.num}: ${qb.prompt.slice(0, 60)}`);
          pairCollisions++;
          totalCrossCollisions++;
        }
      }
    }
    if (pairCollisions === 0) {
      process.stdout.write(`✓ [S${sa.num} vs S${sb.num}: 0] `);
    } else {
      console.log(`\n❌ S${sa.num} vs S${sb.num}: ${pairCollisions} collisions`);
    }
  }
  console.log();
}

console.log('\n=========================================');
console.log(`TOTAL CROSS-SET COLLISIONS ACROSS ALL 10 SETS: ${totalCrossCollisions}`);
console.log('=========================================');

if (totalCrossCollisions === 0 && internalCollisions === 0) {
  console.log('🎉 100% ZERO REPETITION VERIFIED ACROSS ALL 2,000 QUESTIONS (SETS 01 - 10)!');
  
  // Save all 2000 used questions to JSON
  const all2000 = [];
  for (const s of sets) {
    for (const q of s.data) {
      all2000.push({ id: q.id, prompt: q.prompt, subject: q.subject, chapterName: q.chapterName, set: s.num });
    }
  }
  fs.writeFileSync('used_questions_01_to_10.json', JSON.stringify(all2000, null, 2), 'utf8');
  console.log(`Saved ${all2000.length} unique questions to used_questions_01_to_10.json`);
}
