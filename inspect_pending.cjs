const fs = require('fs');
const path = require('path');

const files = [
    'public/neet_pyqs_json/paper-2018-NEET_2018_Question_Paper_with_Answer_Key_pdf.json',
    'public/neet_pyqs_json/paper-2017-NEET_2017_Question_Paper_with_Answer_Key_pdf.json',
    'public/neet_pyqs_json/paper-2016-NEET_2016_Phase_1_Question_Paper_with_Answer_Key_pdf.json',
    'public/neet_pyqs_json/paper-2016-NEET_2016_Phase_2_Question_Paper_with_Answer_Key_pdf.json',
    'public/neet_pyqs_json/paper-2015-AIPMT_2015_Question_Paper_with_Answer_Key_pdf.json',
    'public/neet_pyqs_json/paper-2015-AIPMT_2015_Cancelled_Paper_Question_Paper_with_Answer_Key_pdf.json'
];

function isPending(q) {
    const steps = q.solutionSteps || [];
    if (!steps.length) return true;
    if (steps.some(s => s.includes('Official') || s.includes('verifies Option'))) return true;
    if (steps.every(s => /official|verified answer key/i.test(s))) return true;
    return false;
}

const fileIdx = parseInt(process.argv[2] || '0', 10);
const targetFile = files[fileIdx];
console.log('Inspecting file:', targetFile);

const data = JSON.parse(fs.readFileSync(targetFile, 'utf8'));
const qs = Array.isArray(data) ? data : data.questions;

const pending = qs.map((q, idx) => ({ idx, q })).filter(x => isPending(x.q));
console.log('Pending count in this file:', pending.length);

pending.forEach(({ idx, q }) => {
    const qNum = q.id.split('-q')[1] || idx;
    const correctLetter = ['A', 'B', 'C', 'D'][q.correctIndex];
    console.log(`\n========================================`);
    console.log(`Index: ${idx} | ID: ${q.id} | Subject: ${q.subject} | Correct: ${q.correctIndex} (${correctLetter})`);
    console.log(`Prompt: ${q.prompt}`);
    console.log(`Options:`, q.options);
    if (q.promptImage) console.log(`PromptImage: ${q.promptImage}`);
    if (q.optionImages) console.log(`OptionImages:`, q.optionImages);
});
