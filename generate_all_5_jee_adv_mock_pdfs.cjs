const fs = require('fs');
const path = require('path');
const { PDFDocument, rgb, StandardFonts } = require('pdf-lib');

const s1 = require('./jee_adv_set01_data.cjs').SET_01_ADV_QUESTIONS;
const s2 = require('./jee_adv_set02_data.cjs').SET_02_ADV_QUESTIONS;
const s3 = require('./jee_adv_set03_data.cjs').SET_03_ADV_QUESTIONS;
const s4 = require('./jee_adv_set04_data.cjs').SET_04_ADV_QUESTIONS;
const s5 = require('./jee_adv_set05_data.cjs').SET_05_ADV_QUESTIONS;

const OUT_APP_DIR = path.join(__dirname, 'public', 'jee_adv_mocks');
const OUT_DOWNLOADS_DIR = 'C:\\Users\\VICTUS\\Downloads\\RankPulse_JEE_Advanced_Practice_Sets';

if (!fs.existsSync(OUT_APP_DIR)) fs.mkdirSync(OUT_APP_DIR, { recursive: true });
if (!fs.existsSync(OUT_DOWNLOADS_DIR)) fs.mkdirSync(OUT_DOWNLOADS_DIR, { recursive: true });

function sanitize(str) {
  if (!str) return '';
  return str
    .replace(/[→⇒]/g, '->')
    .replace(/[←⇐]/g, '<-')
    .replace(/[⇄⇌]/g, '<=>')
    .replace(/[−–—]/g, '-')
    .replace(/[′']/g, "'")
    .replace(/[""]/g, '"')
    .replace(/μ/g, 'u')
    .replace(/±/g, '+/-')
    .replace(/°/g, ' deg')
    .replace(/[Ππ]/g, 'pi')
    .replace(/[α]/g, 'alpha')
    .replace(/[β]/g, 'beta')
    .replace(/[γ]/g, 'gamma')
    .replace(/[λ]/g, 'lambda')
    .replace(/[θ]/g, 'theta')
    .replace(/[Δ]/g, 'delta')
    .replace(/[×]/g, 'x')
    .replace(/[÷]/g, '/')
    .replace(/[≥]/g, '>=')
    .replace(/[≤]/g, '<=')
    .replace(/[≠]/g, '!=')
    .replace(/[≈]/g, '~=')
    .replace(/[•]/g, '-')
    .replace(/[^\x00-\x7F]/g, ' ');
}

function wrapLine(text, maxChars = 84) {
  const clean = sanitize(text);
  const words = clean.split(' ').filter(w => w.length > 0);
  const lines = [];
  let cur = '';
  for (const w of words) {
    if (!cur) {
      cur = w;
    } else if ((cur + ' ' + w).length <= maxChars) {
      cur += ' ' + w;
    } else {
      lines.push(cur);
      cur = w;
    }
  }
  if (cur) lines.push(cur);
  return lines;
}

async function buildAdvMockPdf(setNum, questionsList) {
  const doc = await PDFDocument.create();
  const fontBold = await doc.embedFont(StandardFonts.HelveticaBold);
  const fontReg = await doc.embedFont(StandardFonts.Helvetica);
  const fontOblique = await doc.embedFont(StandardFonts.HelveticaOblique);

  const primaryNavy = rgb(0.04, 0.10, 0.25);
  const accentIndigo = rgb(0.20, 0.38, 0.95);
  const darkSlate = rgb(0.12, 0.16, 0.22);
  const softGray = rgb(0.40, 0.45, 0.52);
  const lineGray = rgb(0.86, 0.88, 0.92);
  const lightBg = rgb(0.95, 0.97, 1.0);
  const bannerBg = rgb(0.03, 0.08, 0.20);
  const noteBg = rgb(0.97, 0.95, 1.0);

  const PAGE_WIDTH = 595.28;
  const PAGE_HEIGHT = 841.89;
  const MARGIN = 40;
  const CONTENT_WIDTH = PAGE_WIDTH - 2 * MARGIN;

  // ==========================================
  // 1. COVER PAGE
  // ==========================================
  const coverPage = doc.addPage([PAGE_WIDTH, PAGE_HEIGHT]);
  const width = PAGE_WIDTH;
  const height = PAGE_HEIGHT;

  coverPage.drawRectangle({
    x: 20,
    y: 20,
    width: width - 40,
    height: height - 40,
    borderWidth: 1.5,
    borderColor: primaryNavy,
    color: rgb(1, 1, 1),
  });

  coverPage.drawRectangle({
    x: 22,
    y: height - 120,
    width: width - 44,
    height: 98,
    color: bannerBg,
  });

  coverPage.drawText('RANKPULSE ALL-INDIA JEE ADVANCED MASTER PRE-TEST SERIES', {
    x: 42,
    y: height - 52,
    size: 13.5,
    font: fontBold,
    color: rgb(1, 1, 1),
  });

  coverPage.drawText('ACADEMIC SESSION 2026-2027 | STRICT 100% REVISED JEE ADVANCED SYLLABUS COMPLIANT', {
    x: 42,
    y: height - 70,
    size: 8,
    font: fontBold,
    color: rgb(0.70, 0.85, 1.0),
  });

  coverPage.drawText(`20-YEAR HIGH-YIELD PYQ MASTER CURATION * FULL SYLLABUS PRACTICE SET 0${setNum}`, {
    x: 42,
    y: height - 88,
    size: 8.5,
    font: fontReg,
    color: rgb(0.85, 0.90, 0.96),
  });

  // Booklet Details
  coverPage.drawRectangle({
    x: 40,
    y: height - 180,
    width: width - 80,
    height: 48,
    color: lightBg,
    borderColor: lineGray,
    borderWidth: 1,
  });

  coverPage.drawText(`BOOKLET CODE: RP-JEE-ADV-0${setNum}`, {
    x: 55,
    y: height - 152,
    size: 11,
    font: fontBold,
    color: accentIndigo,
  });
  coverPage.drawText('MAXIMUM MARKS: 198', {
    x: 245,
    y: height - 152,
    size: 10.5,
    font: fontBold,
    color: darkSlate,
  });
  coverPage.drawText('TIME: 180 MINUTES (3 HOURS)', {
    x: 385,
    y: height - 152,
    size: 9.5,
    font: fontBold,
    color: darkSlate,
  });

  coverPage.drawText('Total Questions: 54 | Structure: Physics (18 Qs), Chemistry (18 Qs), Mathematics (18 Qs)', {
    x: 55,
    y: height - 170,
    size: 8,
    font: fontReg,
    color: softGray,
  });

  // Candidate Details Box
  const candBoxY = height - 310;
  coverPage.drawRectangle({
    x: 40,
    y: candBoxY,
    width: width - 80,
    height: 115,
    borderColor: lineGray,
    borderWidth: 1,
    color: rgb(1, 1, 1),
  });

  coverPage.drawRectangle({
    x: 40,
    y: candBoxY + 92,
    width: width - 80,
    height: 23,
    color: lightBg,
  });
  coverPage.drawText('CANDIDATE INFORMATION (Fill in Capital Letters using Blue/Black Pen)', {
    x: 50,
    y: candBoxY + 99,
    size: 8.5,
    font: fontBold,
    color: primaryNavy,
  });

  coverPage.drawText('Candidate\'s Name   : __________________________________________________________________', {
    x: 50,
    y: candBoxY + 70,
    size: 8.5,
    font: fontReg,
    color: darkSlate,
  });
  coverPage.drawText('Roll Number (Digits): |___|___|___|___|___|___|___|___|___|___|___|___|', {
    x: 50,
    y: candBoxY + 45,
    size: 8.5,
    font: fontReg,
    color: darkSlate,
  });
  coverPage.drawText('Candidate\'s Signature: ______________________    Invigilator\'s Signature: ______________________', {
    x: 50,
    y: candBoxY + 20,
    size: 8.5,
    font: fontReg,
    color: darkSlate,
  });

  // Instructions
  const instY = candBoxY - 20;
  coverPage.drawText('IMPORTANT INSTRUCTIONS & OFFICIAL JEE ADVANCED MARKING SCHEME', {
    x: 45,
    y: instY,
    size: 10,
    font: fontBold,
    color: primaryNavy,
  });

  const instructions = [
    '1. The Test Booklet consists of 54 Questions divided into three parts: Physics, Chemistry, and Mathematics.',
    '2. Each Part is divided into three sections: Section 1 (Multi-Correct), Section 2 (Numerical), Section 3 (Single-Correct).',
    '3. Section 1 (Multi-Correct, 6 Qs): +4 full marks if all correct options chosen; partial marks (+3, +2, +1); -2 for incorrect answer.',
    '4. Section 2 (Numerical/Decimal, 6 Qs): +4 for correct numerical value; NO negative marking (0 marks for incorrect or unattempted).',
    '5. Section 3 (Single-Correct, 6 Qs): +3 marks for correct option; -1 mark for incorrect option; 0 for unattempted.',
    '6. Authentic questions strictly curated from official 20-year JEE Advanced papers (2005-2025). Zero repetition across sets.',
    '7. Bubble answers neatly on OMR or enter decimals rounded as specified in the question text.',
    '8. Complete official answer keys and step-by-step solutions with Hinglish mentor hints are given at the back of this booklet.'
  ];

  let curInstY = instY - 22;
  instructions.forEach(inst => {
    coverPage.drawText(inst, {
      x: 45,
      y: curInstY,
      size: 8,
      font: fontReg,
      color: darkSlate,
    });
    curInstY -= 17;
  });

  // ==========================================
  // 2. QUESTION PAGES
  // ==========================================
  let curPage = null;
  let y = 0;
  let pageNum = 1;

  function addNewPage(headerTitle) {
    curPage = doc.addPage([PAGE_WIDTH, PAGE_HEIGHT]);
    pageNum++;
    y = PAGE_HEIGHT - 35;

    curPage.drawText(sanitize(`RankPulse All-India JEE Advanced 2026 * Practice Set 0${setNum} * ${headerTitle}`), {
      x: MARGIN,
      y,
      size: 8,
      font: fontReg,
      color: softGray
    });
    curPage.drawLine({
      start: { x: MARGIN, y: y - 5 },
      end: { x: PAGE_WIDTH - MARGIN, y: y - 5 },
      thickness: 0.5,
      color: lineGray
    });
    y -= 25;
  }

  let currentSubject = '';
  let currentSecType = '';

  for (let idx = 0; idx < questionsList.length; idx++) {
    const q = questionsList[idx];

    if (q.subject !== currentSubject || q.sectionType !== currentSecType) {
      currentSubject = q.subject;
      currentSecType = q.sectionType;
      
      let markingRule = '';
      if (q.sectionType === 'Multi-Correct') markingRule = 'One or More Than One Option Correct [+4, -2]';
      else if (q.sectionType === 'Numerical') markingRule = 'Non-Negative Numerical/Decimal [+4, 0]';
      else markingRule = 'Single Correct Option [+3, -1]';

      const secTitle = `PART: ${q.subject.toUpperCase()} - SECTION: ${q.sectionType.toUpperCase()} (${markingRule})`;

      if (!curPage || y < 140) {
        addNewPage(`${q.subject} - ${q.sectionType}`);
      }

      curPage.drawRectangle({
        x: MARGIN,
        y: y - 18,
        width: CONTENT_WIDTH,
        height: 20,
        color: lightBg,
        borderColor: lineGray,
        borderWidth: 0.5
      });
      curPage.drawText(secTitle, {
        x: MARGIN + 8,
        y: y - 13,
        size: 8,
        font: fontBold,
        color: accentIndigo
      });
      y -= 30;
    }

    if (y < 90) {
      addNewPage(`${q.subject} - ${q.sectionType}`);
    }

    // Question number & metadata
    const qBadge = sanitize(`Q${idx + 1}. [${q.yearTag}] [${q.chapterName}] (${q.sectionType})`);
    curPage.drawText(qBadge, {
      x: MARGIN,
      y,
      size: 8.5,
      font: fontBold,
      color: primaryNavy
    });
    y -= 12;

    // Prompt
    const promptLines = wrapLine(q.prompt, 84);
    for (const pl of promptLines) {
      if (y < 45) { addNewPage(`${q.subject} - ${q.sectionType}`); }
      curPage.drawText(pl, {
        x: MARGIN,
        y,
        size: 8,
        font: fontReg,
        color: darkSlate
      });
      y -= 10.5;
    }

    // Options or Numerical indicator
    if (q.sectionType === 'Multi-Correct' || q.sectionType === 'Single-Correct') {
      y -= 2;
      const optLabels = ['(A)', '(B)', '(C)', '(D)'];
      const opts = q.options && q.options.length >= 4 ? q.options : ['A', 'B', 'C', 'D'];
      for (let oIdx = 0; oIdx < 4; oIdx++) {
        if (y < 45) { addNewPage(`${q.subject} - ${q.sectionType}`); }
        const optText = `${optLabels[oIdx]} ${opts[oIdx]}`;
        const optLines = wrapLine(optText, 80);
        for (const ol of optLines) {
          curPage.drawText(ol, {
            x: MARGIN + 12,
            y,
            size: 7.5,
            font: fontReg,
            color: darkSlate
          });
          y -= 9.5;
        }
      }
    } else {
      y -= 2;
      curPage.drawText('[Numerical Value Question: Enter the correct numerical integer or decimal in the answer box]', {
        x: MARGIN + 12,
        y,
        size: 7.5,
        font: fontOblique,
        color: softGray
      });
      y -= 10;
    }

    y -= 5;
    curPage.drawLine({
      start: { x: MARGIN, y },
      end: { x: PAGE_WIDTH - MARGIN, y },
      thickness: 0.3,
      color: lineGray
    });
    y -= 10;
  }

  // ==========================================
  // 3. ANSWER KEY & SOLUTIONS
  // ==========================================
  addNewPage('Official Answer Key Grid');
  curPage.drawText('OFFICIAL JEE ADVANCED ANSWER KEY GRID * 54 QUESTIONS', {
    x: MARGIN,
    y,
    size: 11,
    font: fontBold,
    color: primaryNavy
  });
  y -= 20;

  // 3 columns x 18 rows
  const cols = 3;
  const rows = 18;
  const colWidth = CONTENT_WIDTH / cols;

  for (let r = 0; r < rows; r++) {
    for (let c = 0; c < cols; c++) {
      const qNum = c * rows + r + 1;
      if (qNum <= questionsList.length) {
        const qObj = questionsList[qNum - 1];
        const ansText = sanitize(`Q${qNum}: Ans: ${qObj.correctAnswer}`);
        curPage.drawText(ansText, {
          x: MARGIN + c * colWidth,
          y,
          size: 7.5,
          font: fontBold,
          color: darkSlate
        });
      }
    }
    y -= 13;
  }

  y -= 15;
  curPage.drawLine({
    start: { x: MARGIN, y },
    end: { x: PAGE_WIDTH - MARGIN, y },
    thickness: 0.5,
    color: lineGray
  });
  y -= 15;

  curPage.drawText('DETAILED STEP-BY-STEP SOLUTIONS & HINGLISH MENTOR NOTES', {
    x: MARGIN,
    y,
    size: 10,
    font: fontBold,
    color: primaryNavy
  });
  y -= 15;

  for (let idx = 0; idx < questionsList.length; idx++) {
    const q = questionsList[idx];

    if (y < 90) { addNewPage('Step-by-Step Solutions'); }

    curPage.drawText(sanitize(`Q${idx + 1}. [${q.subject}] [${q.chapterName}] - Correct Answer: ${q.correctAnswer}`), {
      x: MARGIN,
      y,
      size: 8,
      font: fontBold,
      color: accentIndigo
    });
    y -= 11;

    // Steps
    if (q.solutionSteps && q.solutionSteps.length > 0) {
      for (const step of q.solutionSteps) {
        const stepLines = wrapLine(`* ${step}`, 84);
        for (const sl of stepLines) {
          if (y < 45) { addNewPage('Step-by-Step Solutions'); }
          curPage.drawText(sl, {
            x: MARGIN + 8,
            y,
            size: 7.5,
            font: fontReg,
            color: darkSlate
          });
          y -= 9.5;
        }
      }
    }

    // Hinglish mentor note
    if (q.hinglishMentorNote) {
      if (y < 45) { addNewPage('Step-by-Step Solutions'); }
      const noteLines = wrapLine(`[Mentor Tip]: ${q.hinglishMentorNote}`, 84);
      for (const nl of noteLines) {
        if (y < 45) { addNewPage('Step-by-Step Solutions'); }
        curPage.drawText(nl, {
          x: MARGIN + 8,
          y,
          size: 7.5,
          font: fontOblique,
          color: primaryNavy
        });
        y -= 9.5;
      }
    }

    y -= 4;
    curPage.drawLine({
      start: { x: MARGIN, y },
      end: { x: PAGE_WIDTH - MARGIN, y },
      thickness: 0.3,
      color: lineGray
    });
    y -= 8;
  }

  const pdfBytes = await doc.save();
  const fileName = `RankPulse_JEE_Advanced_Practice_Set_0${setNum}_Official_Booklet.pdf`;
  const appPath = path.join(OUT_APP_DIR, fileName);
  const dlPath = path.join(OUT_DOWNLOADS_DIR, fileName);

  fs.writeFileSync(appPath, pdfBytes);
  fs.writeFileSync(dlPath, pdfBytes);
  console.log(`Generated Set 0${setNum} PDF: ${pdfBytes.length} bytes -> ${fileName}`);
}

async function run() {
  console.log('Generating 5 JEE Advanced Official Practice Set PDFs with pdf-lib...');
  const sets = [
    { num: 1, qs: s1 },
    { num: 2, qs: s2 },
    { num: 3, qs: s3 },
    { num: 4, qs: s4 },
    { num: 5, qs: s5 }
  ];

  for (const s of sets) {
    await buildAdvMockPdf(s.num, s.qs);
  }

  console.log('\nALL 5 JEE ADVANCED MOCK PDFS SUCCESSFULLY GENERATED!');
}

run().catch(err => {
  console.error('Error generating PDFs:', err);
  process.exit(1);
});
