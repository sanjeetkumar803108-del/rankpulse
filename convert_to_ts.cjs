const fs = require('fs');
const { SET_01_QUESTIONS } = require('./neet_set01_data.cjs');

const appQuestions = SET_01_QUESTIONS.map((q, idx) => ({
  id: q.id,
  track: 'NEET',
  subject: q.subject === 'Botany' || q.subject === 'Zoology' ? 'Biology' : q.subject,
  chapterId: 'neet-set01-' + (idx + 1),
  chapterName: q.chapterName,
  ncertRef: 'NCERT 2026-27 (' + q.chapterName + ')',
  yearTag: q.yearTag,
  format: 'MCQ',
  difficulty: idx % 3 === 0 ? 'Easy' : idx % 3 === 1 ? 'Moderate' : 'Tough',
  prompt: q.prompt,
  options: q.options,
  correctIndex: parseInt(q.correctAnswer, 10) - 1,
  solutionSteps: q.solutionSteps,
  hinglishMentorNote: q.hinglishMentorNote,
  shortcutTrick: q.shortcutTrick
}));

const tsContent = `import { Question } from '../types';

export const NEET_SET_01_APP_QUESTIONS: Question[] = ${JSON.stringify(appQuestions, null, 2)};
`;

fs.writeFileSync('src/data/neetSet01AppQuestions.ts', tsContent, 'utf-8');
console.log(`Successfully generated src/data/neetSet01AppQuestions.ts with ${appQuestions.length} questions!`);
