const fs = require('fs');

const p2025 = JSON.parse(fs.readFileSync('public/neet_pyqs_json/paper-2025-NEET_2025_Question_Paper_with_Answer_Key_pdf.json', 'utf8'));
const qs = p2025.questions || p2025;

const targetNums = [136, 137, 138, 139, 140, 141, 142, 143, 144, 145];
targetNums.forEach(num => {
  const q = qs.find(x => x.question_number === num || x.id && x.id.endsWith('-q' + num));
  console.log(`\n=== 2025 Q${num} ===`);
  if (q) {
    console.log('ID:', q.id);
    console.log('Question:', q.question || q.prompt);
    console.log('Options:', q.options);
    console.log('Answer:', q.answer || q.ans);
    console.log('Image:', q.image);
    console.log('Explanation:', q.explanation);
  } else {
    console.log('Not found');
  }
});
