const fs = require('fs');
const path = require('path');
const { PDFDocument, rgb, StandardFonts } = require('pdf-lib');

const OUT_APP_DIR = path.join(__dirname, 'public', 'jee_mocks');
const OUT_DOWNLOADS_DIR = 'C:\\Users\\VICTUS\\Downloads\\RankPulse_JEE_Main_Practice_Sets';

if (!fs.existsSync(OUT_APP_DIR)) fs.mkdirSync(OUT_APP_DIR, { recursive: true });
if (!fs.existsSync(OUT_DOWNLOADS_DIR)) fs.mkdirSync(OUT_DOWNLOADS_DIR, { recursive: true });

function sanitize(str) {
  if (!str) return '';
  return str
    .replace(/[→⇒]/g, '->')
    .replace(/[←⇐]/g, '<-')
    .replace(/[⇌⇄]/g, '<=>')
    .replace(/[−–—]/g, '-')
    .replace(/[′']/g, "'")
    .replace(/[""]/g, '"')
    .replace(/μ/g, 'u')
    .replace(/±/g, '+/-')
    .replace(/°/g, ' deg')
    .replace(/[Пπ]/g, 'pi')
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

function wrapLine(text, maxChars = 85) {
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

async function buildSingleMockPdf(setNum, questionsList) {
  const doc = await PDFDocument.create();
  const fontBold = await doc.embedFont(StandardFonts.HelveticaBold);
  const fontReg = await doc.embedFont(StandardFonts.Helvetica);
  const fontOblique = await doc.embedFont(StandardFonts.HelveticaOblique);

  const primaryNavy = rgb(0.05, 0.12, 0.28);
  const accentIndigo = rgb(0.18, 0.35, 0.90);
  const darkSlate = rgb(0.12, 0.16, 0.22);
  const softGray = rgb(0.40, 0.45, 0.52);
  const lineGray = rgb(0.88, 0.90, 0.93);
  const lightBg = rgb(0.96, 0.97, 0.99);
  const bannerBg = rgb(0.04, 0.09, 0.22);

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

  coverPage.drawText('RANKPULSE ALL-INDIA JEE MAIN PRE-TEST SERIES', {
    x: 45,
    y: height - 52,
    size: 14.5,
    font: fontBold,
    color: rgb(1, 1, 1),
  });

  coverPage.drawText('ACADEMIC SESSION 2026-2027 | 100% REVISED NTA SYLLABUS COMPLIANT', {
    x: 45,
    y: height - 70,
    size: 8.5,
    font: fontBold,
    color: rgb(0.70, 0.85, 1.0),
  });

  coverPage.drawText(`20-YEAR HIGH-YIELD PYQ MASTER CURATION · FULL SYLLABUS PRACTICE SET 0${setNum}`, {
    x: 45,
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

  coverPage.drawText(`BOOKLET CODE: RP-JEE-0${setNum}`, {
    x: 55,
    y: height - 152,
    size: 11,
    font: fontBold,
    color: accentIndigo,
  });
  coverPage.drawText('MAXIMUM MARKS: 300', {
    x: 235,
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

  coverPage.drawText('Total Questions: 75 | Structure: Physics (25 Qs), Chemistry (25 Qs), Mathematics (25 Qs)', {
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
  coverPage.drawText('IMPORTANT INSTRUCTIONS & OFFICIAL NTA MARKING SCHEME', {
    x: 45,
    y: instY,
    size: 10,
    font: fontBold,
    color: primaryNavy,
  });

  const instructions = [
    '1. The Test Booklet consists of 75 Questions divided into three parts: Physics, Chemistry, and Mathematics.',
    '2. Each Part has two sections: Section A (20 Multiple Choice Questions) and Section B (5 Numerical Value Questions).',
    '3. For Section A (MCQs): Each question carries 4 marks for correct response and -1 mark for incorrect response.',
    '4. For Section B (Numericals): Each question carries 4 marks for correct numerical answer and -1 mark for incorrect answer.',
    '5. Unattempted questions carry zero marks. There is no penalty for unattempted questions.',
    '6. Use blue or black ballpoint pen only for rough work in the provided rough sheets.',
    '7. Authentic questions curated from official 20-year JEE Main question papers (2002-2025). Zero repetition across sets.',
    '8. Detailed solutions with step-by-step mathematical working and answer keys are given at the end of the booklet.'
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

    // Header line
    curPage.drawText(sanitize(`RankPulse All-India JEE Main 2026 · Practice Set 0${setNum} · ${headerTitle}`), {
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
  let currentSection = '';

  for (let idx = 0; idx < questionsList.length; idx++) {
    const q = questionsList[idx];

    // Subject or Section change header
    if (q.subject !== currentSubject || q.section !== currentSection) {
      currentSubject = q.subject;
      currentSection = q.section;
      const secTitle = `PART: ${q.subject.toUpperCase()} (Section ${q.section}: ${q.format === 'MCQ' ? 'Multiple Choice Questions Q' + (idx+1) + '-' + (idx + (q.format === 'MCQ' ? 20 : 5)) : 'Numerical Value Questions Q' + (idx+1) + '-' + (idx+5)})`;

      if (!curPage || y < 140) {
        addNewPage(`${q.subject} - Section ${q.section}`);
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
        size: 8.5,
        font: fontBold,
        color: accentIndigo
      });
      y -= 30;
    }

    if (y < 90) {
      addNewPage(`${q.subject} - Section ${q.section}`);
    }

    // Question number & metadata
    const qBadge = sanitize(`Q${idx + 1}. [${q.yearTag}] [${q.chapterName}] (${q.format})`);
    curPage.drawText(qBadge, {
      x: MARGIN,
      y,
      size: 8.5,
      font: fontBold,
      color: primaryNavy
    });
    y -= 12;

    // Question Prompt
    const promptLines = wrapLine(q.prompt, 84);
    for (const pl of promptLines) {
      if (y < 45) { addNewPage(`${q.subject} - Section ${q.section}`); }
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
    if (q.format === 'MCQ' && q.options && q.options.length >= 4) {
      y -= 2;
      const optLabels = ['(1)', '(2)', '(3)', '(4)'];
      for (let oIdx = 0; oIdx < 4; oIdx++) {
        if (y < 45) { addNewPage(`${q.subject} - Section ${q.section}`); }
        const optText = `${optLabels[oIdx]} ${q.options[oIdx]}`;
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
      curPage.drawText('[Numerical Value Question: Enter the correct numerical integer in the answer box]', {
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
  // 3. ANSWER KEY & SOLUTIONS PAGE
  // ==========================================
  addNewPage('Official Answer Key Grid');
  curPage.drawText('OFFICIAL ANSWER KEY GRID · 75 QUESTIONS', {
    x: MARGIN,
    y,
    size: 11,
    font: fontBold,
    color: primaryNavy
  });
  y -= 20;

  // Grid of 75 answers (15 rows x 5 cols)
  const cols = 5;
  const rows = 15;
  const colWidth = CONTENT_WIDTH / cols;

  for (let r = 0; r < rows; r++) {
    for (let c = 0; c < cols; c++) {
      const qNum = c * rows + r + 1;
      if (qNum <= questionsList.length) {
        const qObj = questionsList[qNum - 1];
        const ansText = qObj.format === 'MCQ' ? `Opt (${qObj.correctAnswer})` : `Ans: ${qObj.correctAnswer}`;
        curPage.drawText(sanitize(`Q${qNum}: ${ansText}`), {
          x: MARGIN + c * colWidth,
          y,
          size: 7.5,
          font: fontBold,
          color: darkSlate
        });
      }
    }
    y -= 14;
  }

  y -= 15;
  curPage.drawLine({
    start: { x: MARGIN, y },
    end: { x: PAGE_WIDTH - MARGIN, y },
    thickness: 0.5,
    color: lineGray
  });
  y -= 15;

  curPage.drawText('STEP-BY-STEP SOLUTIONS & HINGLISH MENTOR HINTS (SAMPLE SELECTIONS)', {
    x: MARGIN,
    y,
    size: 10,
    font: fontBold,
    color: primaryNavy
  });
  y -= 15;

  // Render solutions for 15 representative questions
  const solIndices = [0, 1, 2, 20, 21, 25, 26, 27, 45, 46, 50, 51, 52, 70, 71];
  for (const sIdx of solIndices) {
    if (sIdx < questionsList.length) {
      const q = questionsList[sIdx];
      if (y < 80) { addNewPage('Solutions & Explanations'); }

      curPage.drawText(sanitize(`Q${sIdx + 1} Solution [${q.subject} - ${q.chapterName}] (Correct: ${q.correctAnswer}):`), {
        x: MARGIN,
        y,
        size: 8,
        font: fontBold,
        color: accentIndigo
      });
      y -= 11;

      for (const step of (q.solutionSteps || []).slice(0, 3)) {
        if (y < 45) { addNewPage('Solutions & Explanations'); }
        const sLines = wrapLine(`• ${step}`, 84);
        for (const sl of sLines) {
          curPage.drawText(sl, {
            x: MARGIN + 6,
            y,
            size: 7.5,
            font: fontReg,
            color: darkSlate
          });
          y -= 9.5;
        }
      }

      if (q.hinglishMentorNote) {
        if (y < 45) { addNewPage('Solutions & Explanations'); }
        const hLines = wrapLine(`Mentor Hint: ${q.hinglishMentorNote}`, 84);
        for (const hl of hLines) {
          curPage.drawText(hl, {
            x: MARGIN + 6,
            y,
            size: 7,
            font: fontOblique,
            color: rgb(0.2, 0.45, 0.2)
          });
          y -= 9;
        }
      }

      y -= 6;
    }
  }

  // Footer page numbers
  const totalPages = doc.getPageCount();
  for (let i = 0; i < totalPages; i++) {
    const p = doc.getPage(i);
    p.drawText(`Page ${i + 1} of ${totalPages} · RankPulse All-India JEE Main Practice Set 0${setNum}`, {
      x: PAGE_WIDTH / 2 - 90,
      y: 14,
      size: 7.5,
      font: fontReg,
      color: softGray
    });
  }

  const pdfBytes = await doc.save();
  return { pdfBytes, totalPages };
}

async function run() {
  const setsData = [
    { num: 1, file: './jee_set01_data.cjs', name: 'SET_01_QUESTIONS' },
    { num: 2, file: './jee_set02_data.cjs', name: 'SET_02_QUESTIONS' },
    { num: 3, file: './jee_set03_data.cjs', name: 'SET_03_QUESTIONS' },
    { num: 4, file: './jee_set04_data.cjs', name: 'SET_04_QUESTIONS' },
    { num: 5, file: './jee_set05_data.cjs', name: 'SET_05_QUESTIONS' }
  ];

  console.log('Generating 5 Official JEE Main Practice Set PDFs...\n');

  for (const s of setsData) {
    const mod = require(s.file);
    const qs = mod[s.name];
    const fileName = `RankPulse_JEE_Main_2026_All_India_Practice_Set_0${s.num}.pdf`;

    const { pdfBytes, totalPages } = await buildSingleMockPdf(s.num, qs);

    // Write to app public and downloads
    fs.writeFileSync(path.join(OUT_APP_DIR, fileName), pdfBytes);
    fs.writeFileSync(path.join(OUT_DOWNLOADS_DIR, fileName), pdfBytes);

    console.log(`✓ Generated ${fileName}: ${qs.length} Qs, ${totalPages} pages, ${(pdfBytes.length / 1024).toFixed(1)} KB`);
  }

  console.log('\nAll 5 PDFs generated successfully in public/jee_mocks/ and Downloads!');
}

run().catch(console.error);
