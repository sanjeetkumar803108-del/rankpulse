const fs = require('fs');
const { SET_01_QUESTIONS } = require('./neet_set01_data.cjs');
const { SET_02_QUESTIONS } = require('./neet_set02_data.cjs');
const { SET_03_QUESTIONS } = require('./neet_set03_data.cjs');

const allUsed = [];
[...SET_01_QUESTIONS, ...SET_02_QUESTIONS, ...SET_03_QUESTIONS].forEach((q, idx) => {
  allUsed.push({
    set: idx < 200 ? 'Set 01' : idx < 400 ? 'Set 02' : 'Set 03',
    subject: q.subject,
    chapter: q.chapterName,
    prompt: q.prompt
  });
});

console.log('Total used questions in Sets 01, 02, 03:', allUsed.length);

fs.writeFileSync('used_questions_01_02_03.json', JSON.stringify(allUsed, null, 2));
console.log('Saved to used_questions_01_02_03.json');
