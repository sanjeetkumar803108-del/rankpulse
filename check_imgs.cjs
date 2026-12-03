const fs = require('fs');
const path = require('path');

const qList = [
  { id: 'q142', paper: 'paper-2020-NEET_2020_Phase_1_Question_Paper_with_Answer_Key_pdf' },
  { id: 'q144', paper: 'paper-2020-NEET_2020_Phase_1_Question_Paper_with_Answer_Key_pdf' },
  { id: 'q151', paper: 'paper-2020-NEET_2020_Phase_1_Question_Paper_with_Answer_Key_pdf' },
  { id: 'q178', paper: 'paper-2020-NEET_2020_Phase_1_Question_Paper_with_Answer_Key_pdf' },
  { id: 'q114', paper: 'paper-2020-NEET_2020_Phase_2_Question_Paper_with_Answer_Key_pdf' },
  { id: 'q115', paper: 'paper-2020-NEET_2020_Phase_2_Question_Paper_with_Answer_Key_pdf' },
  { id: 'q116', paper: 'paper-2020-NEET_2020_Phase_2_Question_Paper_with_Answer_Key_pdf' },
  { id: 'q117', paper: 'paper-2020-NEET_2020_Phase_2_Question_Paper_with_Answer_Key_pdf' },
  { id: 'q118', paper: 'paper-2020-NEET_2020_Phase_2_Question_Paper_with_Answer_Key_pdf' },
  { id: 'q119', paper: 'paper-2020-NEET_2020_Phase_2_Question_Paper_with_Answer_Key_pdf' },
  { id: 'q120', paper: 'paper-2020-NEET_2020_Phase_2_Question_Paper_with_Answer_Key_pdf' },
  { id: 'q121', paper: 'paper-2020-NEET_2020_Phase_2_Question_Paper_with_Answer_Key_pdf' },
  { id: 'q122', paper: 'paper-2020-NEET_2020_Phase_2_Question_Paper_with_Answer_Key_pdf' },
  { id: 'q123', paper: 'paper-2020-NEET_2020_Phase_2_Question_Paper_with_Answer_Key_pdf' },
  { id: 'q124', paper: 'paper-2020-NEET_2020_Phase_2_Question_Paper_with_Answer_Key_pdf' },
  { id: 'q125', paper: 'paper-2020-NEET_2020_Phase_2_Question_Paper_with_Answer_Key_pdf' },
  { id: 'q126', paper: 'paper-2020-NEET_2020_Phase_2_Question_Paper_with_Answer_Key_pdf' },
  { id: 'q127', paper: 'paper-2020-NEET_2020_Phase_2_Question_Paper_with_Answer_Key_pdf' },
  { id: 'q128', paper: 'paper-2020-NEET_2020_Phase_2_Question_Paper_with_Answer_Key_pdf' },
  { id: 'q129', paper: 'paper-2020-NEET_2020_Phase_2_Question_Paper_with_Answer_Key_pdf' },
  { id: 'q130', paper: 'paper-2020-NEET_2020_Phase_2_Question_Paper_with_Answer_Key_pdf' },
  { id: 'q131', paper: 'paper-2020-NEET_2020_Phase_2_Question_Paper_with_Answer_Key_pdf' },
  { id: 'q132', paper: 'paper-2020-NEET_2020_Phase_2_Question_Paper_with_Answer_Key_pdf' },
  { id: 'q133', paper: 'paper-2020-NEET_2020_Phase_2_Question_Paper_with_Answer_Key_pdf' },
  { id: 'q134', paper: 'paper-2020-NEET_2020_Phase_2_Question_Paper_with_Answer_Key_pdf' },
];

for (const item of qList) {
  const dir = path.join('dist', 'neet_pyqs_imgs', item.paper);
  if (fs.existsSync(dir)) {
    const files = fs.readdirSync(dir).filter(f => f.includes(item.id));
    console.log(item.paper, item.id, 'files:', files);
  } else {
    console.log('Dir does not exist:', dir);
  }
}
