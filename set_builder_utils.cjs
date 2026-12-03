const fs = require('fs');
const path = require('path');

const usedPrompts = new Set();

function registerSet(setFile, exportName) {
  const fullPath = path.join(__dirname, setFile);
  if (fs.existsSync(fullPath)) {
    const mod = require(fullPath);
    const qs = mod[exportName] || [];
    qs.forEach(q => {
      const key = q.prompt.trim().toLowerCase();
      usedPrompts.add(key);
    });
    console.log(`Registered ${qs.length} questions from ${setFile}. Total pool: ${usedPrompts.size}`);
  }
}

registerSet('jee_set01_data.cjs', 'SET_01_QUESTIONS');
registerSet('jee_set02_data.cjs', 'SET_02_QUESTIONS');
registerSet('jee_set03_data.cjs', 'SET_03_QUESTIONS');
registerSet('jee_set04_data.cjs', 'SET_04_QUESTIONS');
registerSet('jee_set05_data.cjs', 'SET_05_QUESTIONS');

function createSetBuilder(setNumber) {
  const setQuestions = [];

  return {
    add: function(subject, section, format, yearTag, chapterName, prompt, options, correctAnswer, correctIndex, numericalAnswer, solutionSteps, hinglishMentorNote, shortcutTrick) {
      const pKey = prompt.trim().toLowerCase();
      if (usedPrompts.has(pKey)) {
        throw new Error(`DUPLICATE DETECTED in Set ${setNumber}: "${prompt.slice(0, 50)}..."`);
      }
      usedPrompts.add(pKey);

      setQuestions.push({
        id: `jee-ps${setNumber}-q${setQuestions.length + 1}`,
        subject,
        section,
        format,
        yearTag,
        chapterName,
        prompt,
        options: options || ['Numerical Integer Input'],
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
  createSetBuilder,
  registerSet,
  usedPrompts
};
