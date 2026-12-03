const fs = require('fs');
const mod = require('./set10_bot.cjs');

// Replace Q126 (index 25)
mod.BOTANY_QUESTIONS[25] = {
  qNum: 126,
  subject: "Botany",
  section: "A",
  chapterName: "Organisms and Populations",
  yearTag: "NEET PYQ",
  prompt: "The Abingdon tortoise in Galapagos Islands became extinct within a decade after goats were introduced on the island, mainly due to:",
  options: [
    "The greater browsing efficiency of the goats",
    "Direct predation of adult tortoises by goats",
    "Novel viral diseases introduced by goats",
    "Intense physical trampling of vegetation"
  ],
  correctAnswer: "A",
  solutionSteps: [
    "Gause's principle of competitive exclusion is exemplified by the extinction of the Abingdon tortoise in Galapagos Islands.",
    "Goats had greater browsing efficiency and consumed vegetation much faster, depriving the slow-moving tortoises of their food."
  ],
  hinglishMentorNote: "Galapagos me goats aate hi Abingdon tortoise extinct ho gaye kyunki goats ki browsing efficiency tortoises se kahin zyada thi!",
  shortcutTrick: "Abingdon tortoise extinction = Greater browsing efficiency of goats."
};

// Replace Q127 (index 26)
mod.BOTANY_QUESTIONS[26] = {
  qNum: 127,
  subject: "Botany",
  section: "A",
  chapterName: "Ecosystem",
  yearTag: "NEET PYQ",
  prompt: "In the phosphorus biogeochemical cycle, the major natural reservoir of phosphorus is:",
  options: [
    "Sedimentary rock deposits",
    "Atmospheric gaseous pools",
    "Deep oceanic hydrothermal vents",
    "Agricultural soil fertilizers"
  ],
  correctAnswer: "A",
  solutionSteps: [
    "Unlike carbon and nitrogen which have atmospheric reservoirs, the natural reservoir of phosphorus is rock, which contains phosphorus in the form of phosphates.",
    "When rocks are weathered, minute amounts of these phosphates dissolve in soil solution and are absorbed by plant roots."
  ],
  hinglishMentorNote: "Phosphorus cycle ek sedimentary cycle hai jiska natural reservoir rocks (chattane) hain jo phosphates ke form me store karti hain!",
  shortcutTrick: "Natural reservoir of phosphorus = Sedimentary rock deposits."
};

// Replace Q148 (index 47)
mod.BOTANY_QUESTIONS[47] = {
  qNum: 148,
  subject: "Botany",
  section: "B",
  chapterName: "Biotechnology: Principles and Processes",
  yearTag: "NEET PYQ",
  prompt: "The restriction endonuclease EcoRI specifically recognizes which six base-pair palindromic nucleotide sequence?",
  options: [
    "5'-GAATTC-3' and 3'-CTTAAG-5'",
    "5'-GGATCC-3' and 3'-CCTAGG-5'",
    "5'-AAGCTT-3' and 3'-TTCGAA-5'",
    "5'-AGCT-3' and 3'-TCGA-5'"
  ],
  correctAnswer: "A",
  solutionSteps: [
    "EcoRI recognizes the palindromic sequence 5'-GAATTC-3' (and 3'-CTTAAG-5') and cleaves both strands between the G and A bases, producing sticky single-stranded overhangs."
  ],
  hinglishMentorNote: "EcoRI ka palindromic sequence yaad rakho: 5'-GAATTC-3'! Ye G aur A ke beech me cut karta hai aur sticky ends banata hai.",
  shortcutTrick: "EcoRI recognition sequence = 5'-GAATTC-3'."
};

fs.writeFileSync('./set10_bot.cjs', 'const BOTANY_QUESTIONS = ' + JSON.stringify(mod.BOTANY_QUESTIONS, null, 2) + ';\n\nmodule.exports = { BOTANY_QUESTIONS };\n', 'utf8');
console.log('Successfully patched set10_bot.cjs!');
