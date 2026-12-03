const fs = require('fs');
const mod = require('./set10_phy.cjs');

// Replace Q19 (index 18)
mod.PHYSICS_QUESTIONS[18] = {
  qNum: 19,
  subject: "Physics",
  section: "A",
  chapterName: "Moving Charges and Magnetism",
  yearTag: "NEET PYQ",
  prompt: "A circular current-carrying coil of radius R produces a magnetic field B₀ at its center. At what distance along the axis of the coil from its center will the magnetic field become B₀ / 8?",
  options: [
    "√3 R",
    "2 R",
    "R / √3",
    "3 R"
  ],
  correctAnswer: "A",
  solutionSteps: [
    "Magnetic field at the center of a circular coil: B₀ = (μ₀ I) / (2R).",
    "Magnetic field on the axis at distance x from the center: B_axis = (μ₀ I R²) / [2 (R² + x²)^(3/2)].",
    "Given B_axis = B₀ / 8: (μ₀ I R²) / [2 (R² + x²)^(3/2)] = (1/8) × (μ₀ I) / (2R).",
    "R³ / (R² + x²)^(3/2) = 1/8.",
    "Taking power (2/3) on both sides: R² / (R² + x²) = (1/8)^(2/3) = (1/2)² = 1/4.",
    "R² + x² = 4R² ⇒ x² = 3R² ⇒ x = √3 R."
  ],
  hinglishMentorNote: "Standard formula: B_axis / B_center = R³ / (R² + x²)^(3/2) = 1/8. Dono side power 2/3 lo: R²/(R²+x²) = 1/4 => x = √3 R!",
  shortcutTrick: "Agar field (1/n) ho jahan n = 2³ = 8, toh x = R √(n^(2/3) - 1) = R √(4 - 1) = √3 R."
};

fs.writeFileSync('./set10_phy.cjs', 'const PHYSICS_QUESTIONS = ' + JSON.stringify(mod.PHYSICS_QUESTIONS, null, 2) + ';\n\nmodule.exports = { PHYSICS_QUESTIONS };\n', 'utf8');
console.log('Successfully patched set10_phy.cjs!');
