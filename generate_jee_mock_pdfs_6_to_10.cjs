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
    .replace(/[⇌⇋]/g, '<=>')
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

  const setStr = setNum < 10 ? `0${setNum}` : `${setNum}`;

  // ==========================================
  // PAGE 1: COVER PAGE
  // ==========================================
  let page = doc.addPage([595.28, 841.89]); // A4
  const { width, height } = page.getSize();

  // Header Bar
  page.drawRectangle({
    x: 0,
    y: height - 130,
    width: width,
    height: 130,
    color: primaryNavy
  });

  page.drawText('RANKPULSE AI · OFFICIAL ALL-INDIA MASTER TEST SERIES', {
    x: 40,
    y: height - 42,
    size: 11,
    font: fontBold,
    color: rgb(0.90, 0.70, 0.25)
  });

  page.drawText(`JEE (MAIN) 2026 PRACTICE SET ${setStr}`, {
    x: 40,
    y: height - 76,
    size: 24,
    font: fontBold,
    color: rgb(1, 1, 1)
  });

  page.drawText('FULL SYLLABUS HIGH-YIELD CURATED MASTER MOCK · ZERO REPETITION GUARANTEED', {
    x: 40,
    y: height - 102,
    size: 10,
    font: fontReg,
    color: rgb(0.85, 0.90, 0.98)
  });

  // Candidate Box
  let y = height - 170;
  page.drawRectangle({
    x: 40,
    y: y - 110,
    width: width - 80,
    height: 110,
    color: lightBg,
    borderColor: lineGray,
    borderWidth: 1
  });

  page.drawText('CANDIDATE INFORMATION & TEST SPECIFICATIONS', {
    x: 55,
    y: y - 24,
    size: 10,
    font: fontBold,
    color: accentIndigo
  });

  const candLines = [
    'Candidate Name: ___________________________________      Roll No: ______________________',
    'Test Date: ________________________                     Test Time: 180 Minutes (3.00 Hours)',
    'Total Questions: 75 Questions (Physics: 25, Chemistry: 25, Mathematics: 25)',
    'Maximum Marks: 300 Marks (+4 for correct, -1 for incorrect in MCQs & Numericals)'
  ];

  let cy = y - 44;
  candLines.forEach(l => {
    page.drawText(l, { x: 55, y: cy, size: 8.5, font: fontReg, color: darkSlate });
    cy -= 18;
  });

  // General Instructions
  y = y - 145;
  page.drawText('IMPORTANT EXAM INSTRUCTIONS (NTA BLUEPRINT)', {
    x: 40,
    y: y,
    size: 11,
    font: fontBold,
    color: primaryNavy
  });

  const instructions = [
    '1. This test booklet contains exactly 75 questions divided into Three Parts: Part I (Physics), Part II (Chemistry), Part III (Mathematics).',
    '2. Each Part consists of two sections: Section A (Questions 01 to 20) and Section B (Questions 21 to 25).',
    '3. Section A contains 20 Multiple Choice Questions (MCQs) with four options and single correct answer.',
    '4. Section B contains 5 Numerical Value Questions where the answer is a numeric integer or decimal value.',
    '5. Marking Scheme: For each correct answer, you get +4 marks. For each incorrect answer, -1 mark is deducted (applicable to both Section A and Section B). Unattempted questions receive 0 marks.',
    '6. Use blue/black ballpoint pen for rough calculations on the blank sheets provided at the end of the booklet.',
    '7. Authentic Step-by-Step Solutions, Answer Keys, and Hinglish AI Mentor Notes are printed at the end of this booklet.'
  ];

  y -= 18;
  instructions.forEach(ins => {
    const wrapped = wrapLine(ins, 95);
    wrapped.forEach(wl => {
      page.drawText(wl, { x: 45, y: y, size: 8.5, font: fontReg, color: darkSlate });
      y -= 14;
    });
    y -= 3;
  });

  // Test Structure Table
  y -= 15;
  page.drawRectangle({
    x: 40,
    y: y - 120,
    width: width - 80,
    height: 120,
    color: rgb(0.98, 0.99, 1),
    borderColor: lineGray,
    borderWidth: 1
  });

  page.drawText('EXAM PATTERN & SECTION BREAKDOWN', { x: 55, y: y - 22, size: 10, font: fontBold, color: primaryNavy });

  const tableRows = [
    'Part I: Physics            | Section A: 20 MCQs (80 Marks)  | Section B: 5 Numericals (20 Marks)  | Total: 100 Marks',
    'Part II: Chemistry          | Section A: 20 MCQs (80 Marks)  | Section B: 5 Numericals (20 Marks)  | Total: 100 Marks',
    'Part III: Mathematics      | Section A: 20 MCQs (80 Marks)  | Section B: 5 Numericals (20 Marks)  | Total: 100 Marks',
    'TOTAL EXAM SUMMARY         | 60 MCQs (240 Marks)            | 15 Numericals (60 Marks)            | Grand Total: 300 Marks'
  ];

  let ty = y - 44;
  tableRows.forEach(row => {
    page.drawText(row, { x: 55, y: ty, size: 8.5, font: fontReg, color: darkSlate });
    ty -= 20;
  });

  // Footer Cover
  page.drawText('DO NOT OPEN OR PROCEED UNTIL INSTRUCTED TO DO SO BY THE INVIGILATOR', {
    x: 80,
    y: 45,
    size: 9,
    font: fontBold,
    color: rgb(0.8, 0.1, 0.1)
  });

  // ==========================================
  // QUESTIONS PAGES (PART I, II, III)
  // ==========================================
  const subjects = ['Physics', 'Chemistry', 'Mathematics'];
  let currentSubject = '';

  function startNewPage(headerTitle) {
    page = doc.addPage([595.28, 841.89]);
    page.drawRectangle({ x: 0, y: height - 40, width, height: 40, color: primaryNavy });
    page.drawText(`RANKPULSE JEE (MAIN) 2026 · PRACTICE SET ${setStr} · ${headerTitle.toUpperCase()}`, {
      x: 35,
      y: height - 25,
      size: 9,
      font: fontBold,
      color: rgb(1, 1, 1)
    });
    page.drawText(`Page ${doc.getPageCount()}`, {
      x: width - 75,
      y: height - 25,
      size: 8.5,
      font: fontReg,
      color: rgb(0.9, 0.9, 0.9)
    });
    y = height - 60;
  }

  questionsList.forEach((q, index) => {
    if (q.subject !== currentSubject) {
      currentSubject = q.subject;
      startNewPage(currentSubject);

      page.drawRectangle({ x: 35, y: y - 22, width: width - 70, height: 22, color: accentIndigo });
      page.drawText(`PART: ${currentSubject.toUpperCase()} (25 QUESTIONS · 100 MARKS)`, {
        x: 45,
        y: y - 16,
        size: 10,
        font: fontBold,
        color: rgb(1, 1, 1)
      });
      y -= 38;
    }

    if (q.section === 'B' && (index === 20 || index === 45 || index === 70)) {
      if (y < 160) startNewPage(currentSubject);
      page.drawRectangle({ x: 35, y: y - 18, width: width - 70, height: 18, color: lightBg, borderColor: lineGray, borderWidth: 1 });
      page.drawText('SECTION B (NUMERICAL VALUE QUESTIONS · ATTEMPT ALL 5 QUESTIONS)', {
        x: 45,
        y: y - 13,
        size: 8.5,
        font: fontBold,
        color: primaryNavy
      });
      y -= 28;
    }

    // Estimate height needed
    const promptLines = wrapLine(q.prompt, 85);
    const needed = 35 + promptLines.length * 13 + (q.format === 'MCQ' ? 4 * 14 : 18);
    if (y - needed < 50) {
      startNewPage(currentSubject);
    }

    // Question Box Header
    const qNum = index + 1;
    page.drawText(`Q.${qNum} [${q.yearTag} · ${q.chapterName}]`, {
      x: 35,
      y: y,
      size: 9,
      font: fontBold,
      color: primaryNavy
    });

    const formatBadge = q.format === 'MCQ' ? '[Single Correct MCQ · +4, -1]' : '[Numerical Integer · +4, -1]';
    page.drawText(formatBadge, {
      x: width - 210,
      y: y,
      size: 8,
      font: fontOblique,
      color: softGray
    });

    y -= 15;
    promptLines.forEach(pl => {
      page.drawText(pl, { x: 42, y: y, size: 8.5, font: fontReg, color: darkSlate });
      y -= 12;
    });

    if (q.format === 'MCQ') {
      y -= 3;
      const optLabels = ['(1)', '(2)', '(3)', '(4)'];
      q.options.forEach((opt, optIdx) => {
        const optText = `${optLabels[optIdx]} ${sanitize(opt)}`;
        const optLines = wrapLine(optText, 80);
        optLines.forEach(ol => {
          page.drawText(ol, { x: 50, y: y, size: 8, font: fontReg, color: darkSlate });
          y -= 12;
        });
      });
    } else {
      y -= 3;
      page.drawText('Answer: [ ____________________ ] (Enter Integer/Decimal value)', {
        x: 50,
        y: y,
        size: 8,
        font: fontOblique,
        color: softGray
      });
      y -= 14;
    }

    y -= 8;
    page.drawLine({
      start: { x: 35, y },
      end: { x: width - 35, y },
      thickness: 0.5,
      color: lineGray
    });
    y -= 12;
  });

  // ==========================================
  // OFFICIAL ANSWER KEY TABLE (PAGE)
  // ==========================================
  startNewPage('Official Answer Key');

  page.drawText('OFFICIAL ANSWER KEY GRID (75 QUESTIONS)', {
    x: 35,
    y: y,
    size: 13,
    font: fontBold,
    color: primaryNavy
  });

  page.drawText('Verify your responses against verified NTA official answers (+4 for correct, -1 for incorrect):', {
    x: 35,
    y: y - 16,
    size: 9,
    font: fontReg,
    color: softGray
  });

  y -= 35;

  // Grid of 75 answers in 3 columns
  const cols = [
    { title: 'PART I: PHYSICS', start: 0, end: 25, x: 35 },
    { title: 'PART II: CHEMISTRY', start: 25, end: 50, x: 215 },
    { title: 'PART III: MATHEMATICS', start: 50, end: 75, x: 395 }
  ];

  cols.forEach(c => {
    let gy = y;
    page.drawRectangle({ x: c.x, y: gy - 16, width: 165, height: 16, color: primaryNavy });
    page.drawText(c.title, { x: c.x + 8, y: gy - 12, size: 8, font: fontBold, color: rgb(1, 1, 1) });
    gy -= 22;

    for (let i = c.start; i < c.end; i++) {
      const q = questionsList[i];
      const ansDisplay = q.format === 'MCQ' ? `Opt (${q.correctAnswer})` : `Val: ${q.correctAnswer}`;
      const bg = (i % 2 === 0) ? lightBg : rgb(1, 1, 1);
      page.drawRectangle({ x: c.x, y: gy - 12, width: 165, height: 12, color: bg });
      page.drawText(`Q.${i + 1}`, { x: c.x + 8, y: gy - 9, size: 7.5, font: fontBold, color: darkSlate });
      page.drawText(ansDisplay, { x: c.x + 55, y: gy - 9, size: 7.5, font: fontBold, color: accentIndigo });
      page.drawText(`[${q.format === 'MCQ' ? 'MCQ' : 'Num'}]`, { x: c.x + 120, y: gy - 9, size: 7, font: fontReg, color: softGray });
      gy -= 13;
    }
  });

  y -= 380;

  // ==========================================
  // DETAILED STEP-BY-STEP SOLUTIONS
  // ==========================================
  startNewPage('Step-by-Step Solutions');
  page.drawText('DETAILED SOLUTIONS WITH AI HINGLISH MENTOR NOTES', {
    x: 35,
    y: y,
    size: 13,
    font: fontBold,
    color: primaryNavy
  });
  y -= 25;

  questionsList.forEach((q, index) => {
    const qNum = index + 1;
    const ansText = q.format === 'MCQ' ? `Correct Option: (${q.correctAnswer})` : `Correct Answer: ${q.correctAnswer}`;

    const stepLines = [];
    (q.solutionSteps || []).forEach(step => {
      wrapLine(step, 85).forEach(sl => stepLines.push(sl));
    });

    const mentorLines = wrapLine(`AI Hinglish Hint: ${q.hinglishMentorNote || ''}`, 85);
    const shortcutLines = q.shortcutTrick ? wrapLine(`Shortcut Trick: ${q.shortcutTrick}`, 85) : [];

    const needed = 25 + (stepLines.length + mentorLines.length + shortcutLines.length) * 11 + 25;
    if (y - needed < 40) {
      startNewPage('Step-by-Step Solutions');
    }

    page.drawText(`Q.${qNum} [${q.subject}] - ${ansText}`, {
      x: 35,
      y: y,
      size: 9,
      font: fontBold,
      color: accentIndigo
    });
    y -= 13;

    stepLines.forEach(sl => {
      page.drawText(sl, { x: 42, y: y, size: 7.5, font: fontReg, color: darkSlate });
      y -= 10.5;
    });

    if (mentorLines.length > 0) {
      y -= 2;
      mentorLines.forEach(ml => {
        page.drawText(ml, { x: 42, y: y, size: 7.5, font: fontOblique, color: rgb(0.2, 0.45, 0.2) });
        y -= 10.5;
      });
    }

    if (shortcutLines.length > 0) {
      shortcutLines.forEach(scl => {
        page.drawText(scl, { x: 42, y: y, size: 7.5, font: fontBold, color: rgb(0.65, 0.35, 0.05) });
        y -= 10.5;
      });
    }

    y -= 8;
    page.drawLine({ start: { x: 35, y }, end: { x: width - 35, y }, thickness: 0.5, color: lineGray });
    y -= 12;
  });

  const pdfBytes = await doc.save();
  const totalPages = doc.getPageCount();
  return { pdfBytes, totalPages };
}

async function run() {
  const setsData = [
    { num: 6, file: './jee_set06_data.cjs', name: 'SET_06_QUESTIONS' },
    { num: 7, file: './jee_set07_data.cjs', name: 'SET_07_QUESTIONS' },
    { num: 8, file: './jee_set08_data.cjs', name: 'SET_08_QUESTIONS' },
    { num: 9, file: './jee_set09_data.cjs', name: 'SET_09_QUESTIONS' },
    { num: 10, file: './jee_set10_data.cjs', name: 'SET_10_QUESTIONS' }
  ];

  console.log('Generating 5 New Official JEE Main Practice Set PDFs (Sets 06 to 10)...\n');

  for (const s of setsData) {
    const mod = require(s.file);
    const qs = mod[s.name];
    const setTag = s.num < 10 ? `0${s.num}` : `${s.num}`;
    const fileName = `RankPulse_JEE_Main_2026_All_India_Practice_Set_${setTag}.pdf`;

    const { pdfBytes, totalPages } = await buildSingleMockPdf(s.num, qs);

    // Write to app public and downloads
    fs.writeFileSync(path.join(OUT_APP_DIR, fileName), pdfBytes);
    fs.writeFileSync(path.join(OUT_DOWNLOADS_DIR, fileName), pdfBytes);

    console.log(`✓ Generated ${fileName}: ${qs.length} Qs, ${totalPages} pages, ${(pdfBytes.length / 1024).toFixed(1)} KB`);
  }

  console.log('\nAll Sets 06-10 PDFs generated successfully in public/jee_mocks/ and Downloads!');
}

run().catch(console.error);
