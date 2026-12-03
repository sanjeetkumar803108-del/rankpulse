const fs = require('fs');
const mod = require('./set10_zoo.cjs');

// Replace Q164 (index 13)
mod.ZOOLOGY_QUESTIONS[13] = {
  qNum: 164,
  subject: "Zoology",
  section: "A",
  chapterName: "Locomotion and Movement",
  yearTag: "NEET PYQ",
  prompt: "In the human pelvic girdle, the deep cup-shaped socket formed at the point of fusion of the ilium, ischium, and pubis that articulates with the head of the femur is known as the:",
  options: [
    "Acetabulum",
    "Glenoid cavity",
    "Obturator foramen",
    "Acromion process"
  ],
  correctAnswer: "A",
  solutionSteps: [
    "Each half of the pelvic girdle consists of a coxal bone formed by the fusion of three bones: ilium, ischium, and pubis.",
    "At the point of fusion of these three bones is a deep socket called the acetabulum, to which the head of the thigh bone (femur) articulates to form the hip joint."
  ],
  hinglishMentorNote: "Pectoral girdle me head of humerus ke liye Glenoid cavity hoti hai, jabki Pelvic girdle me head of femur ke liye Acetabulum hota hai!",
  shortcutTrick: "Pelvic girdle + Head of femur = Acetabulum."
};

// Replace Q196 (index 45)
mod.ZOOLOGY_QUESTIONS[45] = {
  qNum: 196,
  subject: "Zoology",
  section: "B",
  chapterName: "Evolution",
  yearTag: "NEET PYQ",
  prompt: "In 1938, a fish caught in South Africa was identified as a Coelacanth (lobefin), which was thought to be extinct. These lobefins are significant in evolutionary history because they evolved into the first:",
  options: [
    "Amphibians that lived on both land and in water",
    "Terrestrial reptiles laying shelled eggs",
    "Mammals with mammary glands",
    "Primitive avian ancestors"
  ],
  correctAnswer: "A",
  solutionSteps: [
    "In 1938, a fish caught in South Africa happened to be a Coelacanth which was thought to be extinct.",
    "These animals were called lobefins, and they evolved into the first amphibians that lived on both land and water."
  ],
  hinglishMentorNote: "Coelacanth (lobefin) fish thi jo dry land par chal sakti thi aur paani me laut sakti thi, yahi aage chalkar pehle Amphibians bane!",
  shortcutTrick: "Coelacanth (lobefin) evolved into = First amphibians."
};

fs.writeFileSync('./set10_zoo.cjs', 'const ZOOLOGY_QUESTIONS = ' + JSON.stringify(mod.ZOOLOGY_QUESTIONS, null, 2) + ';\n\nmodule.exports = { ZOOLOGY_QUESTIONS };\n', 'utf8');
console.log('Successfully patched set10_zoo.cjs!');
