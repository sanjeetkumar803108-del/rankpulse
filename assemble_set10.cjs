const fs = require('fs');

const { PHYSICS_QUESTIONS } = require('./set10_phy.cjs');
const { CHEMISTRY_QUESTIONS } = require('./set10_che.cjs');
const { BOTANY_QUESTIONS } = require('./set10_bot.cjs');
const { ZOOLOGY_QUESTIONS } = require('./set10_zoo.cjs');

console.log('Phy count:', PHYSICS_QUESTIONS.length);
console.log('Che count:', CHEMISTRY_QUESTIONS.length);
console.log('Bot count:', BOTANY_QUESTIONS.length);
console.log('Zoo count:', ZOOLOGY_QUESTIONS.length);

const allQuestions = [];

function mapQuestions(arr, subPrefix, startNum) {
  arr.forEach((q, idx) => {
    const qNum = startNum + idx;
    const padNum = String(qNum).padStart(3, '0');
    allQuestions.push({
      id: `rp-neet10-q${padNum}`,
      qNum: qNum,
      subject: q.subject,
      section: q.section,
      chapterName: q.chapterName,
      yearTag: q.yearTag || 'NEET PYQ',
      prompt: q.prompt,
      options: q.options,
      correctAnswer: q.correctAnswer,
      solutionSteps: q.solutionSteps,
      hinglishMentorNote: q.hinglishMentorNote,
      shortcutTrick: q.shortcutTrick
    });
  });
}

mapQuestions(PHYSICS_QUESTIONS, 'phy', 1);
mapQuestions(CHEMISTRY_QUESTIONS, 'che', 51);
mapQuestions(BOTANY_QUESTIONS, 'bot', 101);
mapQuestions(ZOOLOGY_QUESTIONS, 'zoo', 151);

console.log('Total Set 10 Questions:', allQuestions.length);

const outContent = `// RankPulse NEET 2026 All India Practice Set 10 Data
// Booklet Code: RP-NEET-10
// 200 Questions (Physics: 1-50, Chemistry: 51-100, Botany: 101-150, Zoology: 151-200)

const SET_10_METADATA = {
  title: "NEET 2026 All India Grand Practice Test 10",
  shortTitle: "NEET Mock Set 10",
  code: "RP-NEET-10",
  durationMinutes: 200,
  totalMarks: 720,
  totalQuestions: 200,
  markingScheme: {
    correct: 4,
    incorrect: -1,
    unattempted: 0
  },
  structure: {
    physics: { sectionA: 35, sectionB: 15, sectionBToAttempt: 10, marks: 180 },
    chemistry: { sectionA: 35, sectionB: 15, sectionBToAttempt: 10, marks: 180 },
    botany: { sectionA: 35, sectionB: 15, sectionBToAttempt: 10, marks: 180 },
    zoology: { sectionA: 35, sectionB: 15, sectionBToAttempt: 10, marks: 180 }
  }
};

const SET_10_QUESTIONS = ${JSON.stringify(allQuestions, null, 2)};

module.exports = {
  SET_10_METADATA,
  SET_10_QUESTIONS
};
`;

fs.writeFileSync('./neet_set10_data.cjs', outContent, 'utf8');
console.log('Successfully written neet_set10_data.cjs!');
