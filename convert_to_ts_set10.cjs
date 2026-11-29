const fs = require('fs');
const { SET_10_QUESTIONS } = require('./neet_set10_data.cjs');

function getCorrectIndex(ans) {
  if (typeof ans === 'number') return ans - 1;
  const s = String(ans).trim().toUpperCase();
  if (s === 'A' || s === '1') return 0;
  if (s === 'B' || s === '2') return 1;
  if (s === 'C' || s === '3') return 2;
  if (s === 'D' || s === '4') return 3;
  return 0;
}

const appQuestions = SET_10_QUESTIONS.map((q, idx) => ({
  id: q.id,
  track: 'NEET',
  subject: q.subject === 'Botany' || q.subject === 'Zoology' ? 'Biology' : q.subject,
  chapterId: 'neet-set10-' + (idx + 1),
  chapterName: q.chapterName,
  ncertRef: 'NCERT 2026-27 (' + q.chapterName + ')',
  yearTag: q.yearTag || 'NEET PYQ',
  format: 'MCQ',
  difficulty: idx % 3 === 0 ? 'Easy' : idx % 3 === 1 ? 'Moderate' : 'Tough',
  prompt: q.prompt,
  options: q.options,
  correctIndex: getCorrectIndex(q.correctAnswer),
  solutionSteps: q.solutionSteps,
  hinglishMentorNote: q.hinglishMentorNote,
  shortcutTrick: q.shortcutTrick
}));

const tsContent = `import { Question } from '../types';

export const NEET_SET_10_APP_QUESTIONS: Question[] = ${JSON.stringify(appQuestions, null, 2)};
`;

fs.writeFileSync('src/data/neetSet10AppQuestions.ts', tsContent, 'utf8');
console.log('Successfully re-generated src/data/neetSet10AppQuestions.ts with correct schema!');
