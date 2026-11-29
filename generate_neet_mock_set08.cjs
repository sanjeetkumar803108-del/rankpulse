const fs = require('fs');
const path = require('path');
const { PDFDocument, rgb, StandardFonts } = require('pdf-lib');

const OUT_APP_DIR = path.join(__dirname, 'public', 'neet_mocks');
const OUT_DOWNLOADS_DIR = 'C:\\Users\\VICTUS\\Downloads\\RankPulse_NEET_Practice_Sets';

if (!fs.existsSync(OUT_APP_DIR)) fs.mkdirSync(OUT_APP_DIR, { recursive: true });
if (!fs.existsSync(OUT_DOWNLOADS_DIR)) fs.mkdirSync(OUT_DOWNLOADS_DIR, { recursive: true });

// Load questions module
const { SET_08_QUESTIONS } = require('./neet_set08_data.cjs');

console.log(`Loaded ${SET_08_QUESTIONS.length} authentic questions for Set 08.`);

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

function wrapLine(text, maxChars = 52) {
  const clean = sanitize(text);
  const words = clean.split(' ');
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

async function buildSet08Pdf() {
  const doc = await PDFDocument.create();
  const fontBold = await doc.embedFont(StandardFonts.HelveticaBold);
  const fontReg = await doc.embedFont(StandardFonts.Helvetica);
  const fontOblique = await doc.embedFont(StandardFonts.HelveticaOblique);

  const primaryNavy = rgb(0.06, 0.15, 0.32);     // #0F2652
  const accentBlue = rgb(0.08, 0.38, 0.95);      // #1461F3
  const darkSlate = rgb(0.12, 0.16, 0.22);       // #1F2937
  const softGray = rgb(0.40, 0.45, 0.52);        // #667385
  const lineGray = rgb(0.88, 0.90, 0.93);        // #E1E6ED
  const lightBg = rgb(0.96, 0.97, 0.99);         // #F5F8FC
  const bannerBg = rgb(0.04, 0.10, 0.22);        // Deep Royal Navy

  // ==========================================
  // 1. COVER PAGE (Test Booklet Front Page)
  // ==========================================
  const coverPage = doc.addPage([595.28, 841.89]);
  const { width, height } = coverPage.getSize();

  // Outer Border
  coverPage.drawRectangle({
    x: 20,
    y: 20,
    width: width - 40,
    height: height - 40,
    borderWidth: 1.5,
    borderColor: primaryNavy,
    color: rgb(1, 1, 1),
  });

  // Top Header Banner
  coverPage.drawRectangle({
    x: 22,
    y: height - 120,
    width: width - 44,
    height: 98,
    color: bannerBg,
  });

  coverPage.drawText('RANKPULSE ALL-INDIA NEET (UG) PRE-TEST SERIES', {
    x: 45,
    y: height - 52,
    size: 15,
    font: fontBold,
    color: rgb(1, 1, 1),
  });

  coverPage.drawText('ACADEMIC SESSION 2026-2027 | 100% REVISED NMC SYLLABUS COMPLIANT', {
    x: 45,
    y: height - 70,
    size: 9,
    font: fontBold,
    color: rgb(0.70, 0.85, 1.0),
  });

  coverPage.drawText('20-YEAR HIGH-YIELD PYQ MASTER CURATION · FULL SYLLABUS PRACTICE SET 08', {
    x: 45,
    y: height - 88,
    size: 8.5,
    font: fontReg,
    color: rgb(0.85, 0.90, 0.96),
  });

  // Booklet Code & Details Grid
  coverPage.drawRectangle({
    x: 40,
    y: height - 180,
    width: width - 80,
    height: 48,
    color: lightBg,
    borderColor: lineGray,
    borderWidth: 1,
  });

  coverPage.drawText('BOOKLET CODE: RP-NEET-08', {
    x: 55,
    y: height - 152,
    size: 12,
    font: fontBold,
    color: accentBlue,
  });
  coverPage.drawText('MAXIMUM MARKS: 720', {
    x: 235,
    y: height - 152,
    size: 11,
    font: fontBold,
    color: darkSlate,
  });
  coverPage.drawText('TIME: 200 MINUTES (02:00 PM TO 05:20 PM)', {
    x: 375,
    y: height - 152,
    size: 9.5,
    font: fontBold,
    color: darkSlate,
  });

  coverPage.drawText('Total Questions: 200 (Attempt 180 Questions) | Sections: Physics, Chemistry, Botany, Zoology', {
    x: 55,
    y: height - 170,
    size: 8.5,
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
    size: 9,
    font: fontBold,
    color: primaryNavy,
  });

  coverPage.drawText('Candidate\'s Name   : __________________________________________________________________', {
    x: 50,
    y: candBoxY + 70,
    size: 9,
    font: fontReg,
    color: darkSlate,
  });
  coverPage.drawText('Roll Number (Digit): _______________________ Center Code: _________________________', {
    x: 50,
    y: candBoxY + 44,
    size: 9,
    font: fontReg,
    color: darkSlate,
  });
  coverPage.drawText('Candidate\'s Sign   : _______________________ Invigilator\'s Sign: _____________________', {
    x: 50,
    y: candBoxY + 18,
    size: 9,
    font: fontReg,
    color: darkSlate,
  });

  // Important Instructions
  const instY = candBoxY - 20;
  coverPage.drawText('IMPORTANT INSTRUCTIONS FOR CANDIDATES (STRICT NTA GUIDELINES)', {
    x: 40,
    y: instY,
    size: 10.5,
    font: fontBold,
    color: primaryNavy,
  });
  coverPage.drawLine({
    start: { x: 40, y: instY - 4 },
    end: { x: width - 40, y: instY - 4 },
    thickness: 1.2,
    color: primaryNavy,
  });

  const instructions = [
    '1. The test paper consists of 200 Multiple Choice Questions (Four Options each with a single correct choice).',
    '2. Each of the 4 Subjects (Physics, Chemistry, Botany, and Zoology) contains two sections:',
    '    - Section A contains 35 Mandatory Questions (Q. 1 to 35).',
    '    - Section B contains 15 Questions (Q. 36 to 50). Candidates can attempt any 10 questions.',
    '3. Marking Scheme: For each correct response, +4 marks will be awarded. For each incorrect response, -1 mark',
    '    will be deducted. Unattempted questions will receive 0 marks.',
    '4. Syllabus Verification: This mock paper is strictly aligned with the revised NMC/NTA curriculum for NEET 2026-2027.',
    '    All rationalized/deleted topics (e.g., Solid State, Digestion, Potentiometer, Metallurgy, etc.) have been removed.',
    '5. Duration: Exactly 3 hours 20 minutes (200 minutes). Do not spend more than 1 minute per Biology question.',
    '6. Rough Work: Rough space is provided at the bottom of question pages. Use plain pencil or ballpoint pen.',
    '7. Answers: Official verified answers & step-by-step solutions are appended at the end of this test booklet.'
  ];

  let curInstY = instY - 22;
  for (const inst of instructions) {
    coverPage.drawText(inst, {
      x: 45,
      y: curInstY,
      size: 8.5,
      font: inst.startsWith('    -') ? fontOblique : fontReg,
      color: darkSlate,
    });
    curInstY -= 15;
  }

  // RankPulse Bottom Seal / Guarantee
  coverPage.drawRectangle({
    x: 40,
    y: 40,
    width: width - 80,
    height: 52,
    color: lightBg,
    borderColor: accentBlue,
    borderWidth: 1,
  });
  coverPage.drawText('RANKPULSE AI MENTORSHIP & ACCURACY GUARANTEE', {
    x: 55,
    y: 72,
    size: 9.5,
    font: fontBold,
    color: accentBlue,
  });
  coverPage.drawText('Scan or sync your OMR on the RankPulse App for Instant AIR Prediction, Silly Error Tagging & 3-Day Plan.', {
    x: 55,
    y: 56,
    size: 8,
    font: fontReg,
    color: softGray,
  });

  // ==========================================
  // 2. INNER QUESTION PAGES (2-COLUMN FORMAT)
  // ==========================================
  let curPage = null;
  let curColumn = 0; // 0 = Left, 1 = Right
  let curY = 0;

  const topY = 770;
  const bottomY = 55;
  const colLeftX = [36, 306];
  const colWidth = 254;

  function addNewQuestionPage(sectionHeader) {
    curPage = doc.addPage([595.28, 841.89]);
    curColumn = 0;
    curY = topY;

    // Header Bar
    curPage.drawRectangle({
      x: 25,
      y: 792,
      width: width - 50,
      height: 32,
      color: bannerBg,
    });
    curPage.drawText('RankPulse NEET 2026-27 Practice Mock Series', {
      x: 35,
      y: 808,
      size: 9,
      font: fontBold,
      color: rgb(1, 1, 1),
    });
    curPage.drawText('SET 08 (CODE: RP-05)', {
      x: 240,
      y: 808,
      size: 8.5,
      font: fontBold,
      color: rgb(0.75, 0.88, 1),
    });
    curPage.drawText(sectionHeader || 'FULL SYLLABUS MOCK', {
      x: 370,
      y: 808,
      size: 8.5,
      font: fontBold,
      color: rgb(1, 0.9, 0.4),
    });

    // Center divider vertical line
    curPage.drawLine({
      start: { x: 298, y: bottomY },
      end: { x: 298, y: 785 },
      thickness: 0.6,
      color: lineGray,
    });

    // Running Footer
    curPage.drawLine({
      start: { x: 25, y: 44 },
      end: { x: width - 25, y: 44 },
      thickness: 0.8,
      color: lineGray,
    });
    curPage.drawText('SPACE FOR ROUGH WORK', {
      x: 35,
      y: 32,
      size: 7,
      font: fontOblique,
      color: softGray,
    });
    curPage.drawText('RankPulse - Target 720/720 • India\'s Smartest NEET Mentorship', {
      x: 185,
      y: 32,
      size: 7.5,
      font: fontReg,
      color: softGray,
    });
  }

  let activeSubject = '';
  let activeSection = '';

  for (let idx = 0; idx < SET_08_QUESTIONS.length; idx++) {
    const q = SET_08_QUESTIONS[idx];
    const qNum = idx + 1;

    // Detect subject / section switch
    const subjectChanged = q.subject !== activeSubject;
    const sectionChanged = q.section !== activeSection;

    if (!curPage || subjectChanged) {
      activeSubject = q.subject;
      activeSection = q.section;
      addNewQuestionPage(`${activeSubject.toUpperCase()} - SECTION ${activeSection}`);
    }

    // Section Header banner when entering Section A or Section B
    if (sectionChanged && !subjectChanged) {
      activeSection = q.section;
      if (curY < bottomY + 70) {
        if (curColumn === 0) {
          curColumn = 1;
          curY = topY;
        } else {
          addNewQuestionPage(`${activeSubject.toUpperCase()} - SECTION ${activeSection}`);
        }
      }
      curPage.drawRectangle({
        x: colLeftX[curColumn],
        y: curY - 18,
        width: colWidth,
        height: 18,
        color: lightBg,
        borderColor: accentBlue,
        borderWidth: 0.8,
      });
      curPage.drawText(`${activeSubject.toUpperCase()} : SECTION - ${activeSection} (${activeSection === 'A' ? '35 Questions' : '15 Questions - Attempt any 10'})`, {
        x: colLeftX[curColumn] + 6,
        y: curY - 12,
        size: 7.5,
        font: fontBold,
        color: primaryNavy,
      });
      curY -= 26;
    }

    // Calculate question height needed
    const promptLines = wrapLine(q.prompt, 48);
    const optALines = wrapLine(`(1) ${q.options[0]}`, 46);
    const optBLines = wrapLine(`(2) ${q.options[1]}`, 46);
    const optCLines = wrapLine(`(3) ${q.options[2]}`, 46);
    const optDLines = wrapLine(`(4) ${q.options[3]}`, 46);

    const neededHeight =
      14 + // header & tag
      promptLines.length * 9.5 +
      optALines.length * 9 +
      optBLines.length * 9 +
      optCLines.length * 9 +
      optDLines.length * 9 +
      16; // spacing & divider

    if (curY - neededHeight < bottomY) {
      if (curColumn === 0) {
        curColumn = 1;
        curY = topY;
      } else {
        addNewQuestionPage(`${activeSubject.toUpperCase()} - SECTION ${activeSection}`);
      }
    }

    const startX = colLeftX[curColumn];

    // Question Header line with Year Tag & NCERT Reference
    curPage.drawText(`Q.${qNum}`, {
      x: startX,
      y: curY,
      size: 8.5,
      font: fontBold,
      color: primaryNavy,
    });

    curPage.drawText(`[${sanitize(q.yearTag)}]`, {
      x: startX + 26,
      y: curY,
      size: 7,
      font: fontBold,
      color: accentBlue,
    });

    curPage.drawText(sanitize(q.chapterName.slice(0, 24)), {
      x: startX + 90,
      y: curY,
      size: 6.8,
      font: fontOblique,
      color: softGray,
    });

    curY -= 11;

    // Prompt Lines
    for (const pl of promptLines) {
      curPage.drawText(pl, {
        x: startX,
        y: curY,
        size: 8,
        font: fontReg,
        color: darkSlate,
      });
      curY -= 9.5;
    }

    curY -= 2;

    // Options Lines
    const drawOpt = (lines) => {
      for (const ol of lines) {
        curPage.drawText(ol, {
          x: startX + 6,
          y: curY,
          size: 7.8,
          font: fontReg,
          color: darkSlate,
        });
        curY -= 9;
      }
    };

    drawOpt(optALines);
    drawOpt(optBLines);
    drawOpt(optCLines);
    drawOpt(optDLines);

    curY -= 4;
    // Question separator dotted line
    curPage.drawLine({
      start: { x: startX, y: curY },
      end: { x: startX + colWidth, y: curY },
      thickness: 0.4,
      color: lineGray,
    });
    curY -= 8;
  }

  // ==========================================
  // 3. OFFICIAL ANSWER KEY & SCORE MATRIX
  // ==========================================
  const akPage = doc.addPage([595.28, 841.89]);
  const akHeaderY = 842 - 50;

  akPage.drawRectangle({
    x: 25,
    y: akHeaderY - 24,
    width: width - 50,
    height: 38,
    color: bannerBg,
  });

  akPage.drawText('RANKPULSE OFFICIAL VERIFIED ANSWER KEY', {
    x: 35,
    y: akHeaderY - 2,
    size: 13,
    font: fontBold,
    color: rgb(1, 1, 1),
  });
  akPage.drawText('NEET 2026-27 PRACTICE SET 08 (CODE: RP-05) | FULL 200 QUESTIONS', {
    x: 35,
    y: akHeaderY - 18,
    size: 8,
    font: fontBold,
    color: rgb(0.75, 0.88, 1),
  });

  // Table grid of answers: 5 columns of 40 questions each
  let akGridY = akHeaderY - 50;
  const colSpacing = 104;
  const baseColX = 35;

  akPage.drawText('Q#  Ans      Q#  Ans      Q#  Ans      Q#  Ans      Q#  Ans', {
    x: baseColX,
    y: akGridY,
    size: 8.5,
    font: fontBold,
    color: primaryNavy,
  });
  akPage.drawLine({
    start: { x: 25, y: akGridY - 4 },
    end: { x: width - 25, y: akGridY - 4 },
    thickness: 1,
    color: primaryNavy,
  });

  akGridY -= 14;

  for (let row = 0; row < 40; row++) {
    for (let c = 0; c < 5; c++) {
      const qIndex = c * 40 + row;
      if (qIndex < SET_08_QUESTIONS.length) {
        const qNum = qIndex + 1;
        const rawAns = SET_08_QUESTIONS[qIndex].correctAnswer;
        const ans = ({'1':'A','2':'B','3':'C','4':'D'})[rawAns] || rawAns;
        const cellX = baseColX + c * colSpacing;
        akPage.drawText(`${String(qNum).padStart(3, ' ')}. [ ${ans} ]`, {
          x: cellX,
          y: akGridY,
          size: 7.8,
          font: fontBold,
          color: darkSlate,
        });
      }
    }
    akGridY -= 15.5;
  }

  // Answer key bottom summary
  akPage.drawRectangle({
    x: 35,
    y: 50,
    width: width - 70,
    height: 48,
    color: lightBg,
    borderColor: lineGray,
    borderWidth: 1,
  });
  akPage.drawText('SCORING FORMULA: Total Score = (Correct Attempts × 4) - (Incorrect Attempts × 1)', {
    x: 48,
    y: 78,
    size: 9,
    font: fontBold,
    color: accentBlue,
  });
  akPage.drawText('Cutoff Benchmarks: AIIMS Delhi (710+), Top GMCs (655+), Qualifying Cutoff (140+ for General)', {
    x: 48,
    y: 62,
    size: 8,
    font: fontReg,
    color: softGray,
  });

  // ==========================================
  // 4. DETAILED SOLUTIONS & HINGLISH MENTOR NOTES
  // ==========================================
  let solPage = null;
  let solY = 0;

  function addNewSolutionPage() {
    solPage = doc.addPage([595.28, 841.89]);
    solY = 780;

    solPage.drawRectangle({
      x: 25,
      y: 795,
      width: width - 50,
      height: 30,
      color: bannerBg,
    });
    solPage.drawText('RankPulse Step-by-Step Solutions & Hinglish Mentor Notes', {
      x: 35,
      y: 810,
      size: 9.5,
      font: fontBold,
      color: rgb(1, 1, 1),
    });
    solPage.drawText('NEET 2026-27 PRACTICE SET 08 — DETAILED ANALYSIS', {
      x: 350,
      y: 810,
      size: 8,
      font: fontBold,
      color: rgb(1, 0.9, 0.4),
    });

    solPage.drawLine({
      start: { x: 25, y: 40 },
      end: { x: width - 25, y: 40 },
      thickness: 0.8,
      color: lineGray,
    });
    solPage.drawText('RankPulse App — Detailed Video Solutions, Instant Doubt Clearing & AI Study Sprint', {
      x: 35,
      y: 28,
      size: 7.5,
      font: fontReg,
      color: softGray,
    });
  }

  addNewSolutionPage();

  for (let i = 0; i < SET_08_QUESTIONS.length; i++) {
    const q = SET_08_QUESTIONS[i];
    const qNum = i + 1;

    const solLines = q.solutionSteps.flatMap((s) => wrapLine(`• ${s}`, 105));
    const mentorLines = q.hinglishMentorNote ? wrapLine(`Bade Bhai Note: "${q.hinglishMentorNote}"`, 102) : [];
    const trickLines = q.shortcutTrick ? wrapLine(`Shortcut Trick: ${q.shortcutTrick}`, 102) : [];

    const needed = 16 + solLines.length * 9.5 + mentorLines.length * 9 + trickLines.length * 9 + 14;

    if (solY - needed < 50) {
      addNewSolutionPage();
    }

    // Question Solution Banner
    solPage.drawRectangle({
      x: 35,
      y: solY - 14,
      width: width - 70,
      height: 16,
      color: lightBg,
      borderColor: lineGray,
      borderWidth: 0.8,
    });

    solPage.drawText(`Q.${qNum} [Answer: Option (${({'1':'A','2':'B','3':'C','4':'D'})[q.correctAnswer] || q.correctAnswer})] `, {
      x: 42,
      y: solY - 9,
      size: 8.5,
      font: fontBold,
      color: primaryNavy,
    });

    solPage.drawText(`${q.subject} | ${q.chapterName} (${q.yearTag})`, {
      x: 180,
      y: solY - 9,
      size: 8,
      font: fontOblique,
      color: softGray,
    });

    solY -= 22;

    // Solution steps
    for (const sl of solLines) {
      solPage.drawText(sl, {
        x: 42,
        y: solY,
        size: 7.8,
        font: fontReg,
        color: darkSlate,
      });
      solY -= 9.5;
    }

    // Mentor Note
    if (mentorLines.length > 0) {
      solY -= 2;
      for (const ml of mentorLines) {
        solPage.drawText(ml, {
          x: 46,
          y: solY,
          size: 7.5,
          font: fontOblique,
          color: rgb(0.72, 0.28, 0.05), // warm amber/orange
        });
        solY -= 9;
      }
    }

    // Shortcut Trick
    if (trickLines.length > 0) {
      solY -= 2;
      for (const tl of trickLines) {
        solPage.drawText(tl, {
          x: 46,
          y: solY,
          size: 7.5,
          font: fontBold,
          color: accentBlue,
        });
        solY -= 9;
      }
    }

    solY -= 8;
  }

  // Number all pages
  const totalPages = doc.getPageCount();
  for (let p = 1; p < totalPages; p++) {
    const pageObj = doc.getPage(p);
    pageObj.drawText(`Page ${p + 1} of ${totalPages}`, {
      x: width - 95,
      y: 30,
      size: 7.5,
      font: fontBold,
      color: softGray,
    });
  }

  const pdfBytes = await doc.save();
  const pdfFileName = 'RankPulse_NEET_2026_All_India_Practice_Set_08.pdf';

  // Save to public/neet_mocks
  fs.writeFileSync(path.join(OUT_APP_DIR, pdfFileName), pdfBytes);
  // Save to user downloads
  fs.writeFileSync(path.join(OUT_DOWNLOADS_DIR, pdfFileName), pdfBytes);

  console.log(`Successfully generated ultra-premium PDF: ${pdfFileName}`);
  console.log(`Total Pages: ${totalPages}, Size: ${(pdfBytes.length / 1024).toFixed(1)} KB`);
}

buildSet08Pdf().catch(console.error);
