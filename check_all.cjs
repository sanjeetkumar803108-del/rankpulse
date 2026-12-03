const fs = require('fs');

const p1 = JSON.parse(fs.readFileSync('public/neet_pyqs_json/paper-2026-NEET_2026_Question_Paper_with_Answer_Key_pdf.json', 'utf8'));
const p2 = JSON.parse(fs.readFileSync('public/neet_pyqs_json/paper-2026-RE_NEET_2026_Question_Paper_with_Answer_Key_pdf.json', 'utf8'));

const allQ = [...p1, ...p2];
const qById = {};
allQ.forEach(q => { qById[q.id] = q; });

const requestedIds = [
  'paper-2026-NEET_2026_Question_Paper_with_Answer_Key_pdf-q149',
  'paper-2026-NEET_2026_Question_Paper_with_Answer_Key_pdf-q150',
  'paper-2026-NEET_2026_Question_Paper_with_Answer_Key_pdf-q171',
  'paper-2026-NEET_2026_Question_Paper_with_Answer_Key_pdf-q173',
  'paper-2026-NEET_2026_Question_Paper_with_Answer_Key_pdf-q180',
  'paper-2026-RE_NEET_2026_Question_Paper_with_Answer_Key_pdf-q136',
  'paper-2026-RE_NEET_2026_Question_Paper_with_Answer_Key_pdf-q137',
  'paper-2026-RE_NEET_2026_Question_Paper_with_Answer_Key_pdf-q138',
  'paper-2026-RE_NEET_2026_Question_Paper_with_Answer_Key_pdf-q139',
  'paper-2026-RE_NEET_2026_Question_Paper_with_Answer_Key_pdf-q140',
  'paper-2026-RE_NEET_2026_Question_Paper_with_Answer_Key_pdf-q141',
  'paper-2026-RE_NEET_2026_Question_Paper_with_Answer_Key_pdf-q142',
  'paper-2026-RE_NEET_2026_Question_Paper_with_Answer_Key_pdf-q143',
  'paper-2026-RE_NEET_2026_Question_Paper_with_Answer_Key_pdf-q144',
  'paper-2026-RE_NEET_2026_Question_Paper_with_Answer_Key_pdf-q145',
  'paper-2026-RE_NEET_2026_Question_Paper_with_Answer_Key_pdf-q146',
  'paper-2026-RE_NEET_2026_Question_Paper_with_Answer_Key_pdf-q147',
  'paper-2026-RE_NEET_2026_Question_Paper_with_Answer_Key_pdf-q148',
  'paper-2026-RE_NEET_2026_Question_Paper_with_Answer_Key_pdf-q149',
  'paper-2026-RE_NEET_2026_Question_Paper_with_Answer_Key_pdf-q150',
  'paper-2026-RE_NEET_2026_Question_Paper_with_Answer_Key_pdf-q158',
  'paper-2026-RE_NEET_2026_Question_Paper_with_Answer_Key_pdf-q169',
  'paper-2026-RE_NEET_2026_Question_Paper_with_Answer_Key_pdf-q175',
  'paper-2026-RE_NEET_2026_Question_Paper_with_Answer_Key_pdf-q176',
  'paper-2026-RE_NEET_2026_Question_Paper_with_Answer_Key_pdf-q180'
];

let out = '';
requestedIds.forEach((id, idx) => {
  const item = qById[id] || {};
  out += `\n=== [${idx+1}] ID: ${id} ===\n`;
  out += `PROMPT: ${item.prompt}\n`;
  out += `OPTIONS: ${JSON.stringify(item.options)}\n`;
  out += `CORRECT INDEX: ${item.correctIndex}\n`;
  out += `STEPS: ${JSON.stringify(item.solutionSteps, null, 2)}\n`;
  out += `NOTE: ${item.hinglishMentorNote}\n`;
  out += `TRICK: ${item.shortcutTrick}\n`;
});
fs.writeFileSync('all_25_details.txt', out);
console.log('Saved to all_25_details.txt');
