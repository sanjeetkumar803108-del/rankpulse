const fs = require('fs');
const mod = require('./set10_che.cjs');

mod.CHEMISTRY_QUESTIONS[17] = {
  qNum: 68,
  subject: "Chemistry",
  section: "A",
  chapterName: "Some Basic Concepts of Chemistry",
  yearTag: "NEET PYQ",
  prompt: "What is the mass of precipitate formed when 50 mL of 16.9% solution of AgNO₃ is mixed with 50 mL of 5.8% NaCl solution? (Ag = 107.8, N = 14, O = 16, Na = 23, Cl = 35.5)",
  options: [
    "7.1 g",
    "14.2 g",
    "3.5 g",
    "28.4 g"
  ],
  correctAnswer: "A",
  solutionSteps: [
    "Mass of AgNO₃ in 50 mL = (16.9 / 100) × 50 = 8.45 g.",
    "Molar mass of AgNO₃ = 107.8 + 14 + 48 = 169.8 g/mol.",
    "Moles of AgNO₃ = 8.45 / 169.8 ≈ 0.0497 mol.",
    "Mass of NaCl in 50 mL = (5.8 / 100) × 50 = 2.9 g.",
    "Molar mass of NaCl = 23 + 35.5 = 58.5 g/mol.",
    "Moles of NaCl = 2.9 / 58.5 ≈ 0.0496 mol.",
    "Reaction: AgNO₃ + NaCl → AgCl(s) + NaNO₃. Reactants are in 1:1 equimolar ratio (~0.0496 mol each).",
    "Moles of AgCl precipitate formed = 0.0496 mol.",
    "Mass of AgCl = 0.0496 mol × 143.3 g/mol ≈ 7.1 g."
  ],
  hinglishMentorNote: "Ye limiting reagent aur mass percent ka classic question hai! Dono ke moles nikalo (~0.05 mol each). 1:1 reaction me 0.0496 mol AgCl banega. 0.0496 × 143.3 ≈ 7.1 g!",
  shortcutTrick: "Moles dono ke ~0.05 mol hain => AgCl = 0.05 × 143.3 ≈ 7.16 g => closest option 7.1 g."
};

fs.writeFileSync('./set10_che.cjs', 'const CHEMISTRY_QUESTIONS = ' + JSON.stringify(mod.CHEMISTRY_QUESTIONS, null, 2) + ';\n\nmodule.exports = { CHEMISTRY_QUESTIONS };\n', 'utf8');
console.log('Successfully updated set10_che.cjs!');
