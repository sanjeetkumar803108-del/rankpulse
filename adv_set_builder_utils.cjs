const fs = require('fs');
const path = require('path');

const usedPrompts = new Set();

function registerAdvSet(setFile, exportName) {
  const fullPath = path.join(__dirname, setFile);
  if (fs.existsSync(fullPath)) {
    const mod = require(fullPath);
    const qs = mod[exportName] || [];
    qs.forEach(q => {
      const key = q.prompt.trim().toLowerCase().replace(/[^a-z0-9]/g, '');
      usedPrompts.add(key);
    });
    console.log(`Registered ${qs.length} questions from ${setFile}. Total pool: ${usedPrompts.size}`);
  }
}

function createAdvSetBuilder(setNumber) {
  const setQuestions = [];

  return {
    add: function(subject, sectionType, format, yearTag, chapterName, prompt, options, correctAnswer, correctIndex, numericalAnswer, solutionSteps, hinglishMentorNote, shortcutTrick) {
      const pKey = prompt.trim().toLowerCase().replace(/[^a-z0-9]/g, '');
      if (usedPrompts.has(pKey)) {
        throw new Error(`DUPLICATE DETECTED in Advanced Set ${setNumber}: "${prompt.slice(0, 50)}..."`);
      }
      usedPrompts.add(pKey);

      setQuestions.push({
        id: `jee-adv-ps${setNumber}-q${setQuestions.length + 1}`,
        subject,
        sectionType, // 'Multi-Correct', 'Numerical', 'Single-Correct/Match'
        format, // 'MCQ' or 'Numerical' or 'Match'
        yearTag,
        chapterName,
        prompt,
        options: options || ['Numerical Decimal/Integer Input'],
        correctAnswer: String(correctAnswer),
        correctIndex: correctIndex !== undefined ? correctIndex : 0,
        numericalAnswer: numericalAnswer || '',
        solutionSteps,
        hinglishMentorNote,
        shortcutTrick
      });
    },
    getQuestions: () => setQuestions
  };
}

module.exports = {
  createAdvSetBuilder,
  registerAdvSet,
  usedPrompts
};
