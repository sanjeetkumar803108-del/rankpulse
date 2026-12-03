const { SET_01_QUESTIONS } = require('./neet_set01_data.cjs');
const { SET_02_QUESTIONS } = require('./neet_set02_data.cjs');
const { SET_03_QUESTIONS } = require('./neet_set03_data.cjs');
const { SET_04_QUESTIONS } = require('./neet_set04_data.cjs');

function normalize(s) {
  return s.toLowerCase().replace(/[^a-z0-9]/g, ' ').replace(/\s+/g, ' ').trim();
}

const existing = [...SET_01_QUESTIONS, ...SET_02_QUESTIONS, ...SET_03_QUESTIONS];

console.log('--- DUPLICATE AUDIT FOR SET 04 ---');
SET_04_QUESTIONS.forEach((q, idx) => {
  const qNorm = normalize(q.prompt);
  for (const prev of existing) {
    const pNorm = normalize(prev.prompt);
    // check if either contains the other or starts with same 35 chars
    const matchPrefix = qNorm.substring(0, 30) === pNorm.substring(0, 30);
    const keyMatch = qNorm.includes(pNorm.substring(0, 35)) || pNorm.includes(qNorm.substring(0, 35));
    if (matchPrefix || keyMatch) {
      console.log(`[Q${idx + 1}] (${q.subject} - ${q.chapterName})`);
      console.log(`  Set 04: "${q.prompt.substring(0, 70)}"`);
      console.log(`  Prev (${prev.subject} - ${prev.chapterName}): "${prev.prompt.substring(0, 70)}"`);
      break;
    }
  }
});
