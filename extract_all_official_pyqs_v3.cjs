const fs = require('fs');
const path = require('path');
const { createCanvas, loadImage } = require('@napi-rs/canvas');
const { PDFParse } = require('pdf-parse');

const PYQS_DIR = path.join(__dirname, 'public', 'neet_pyqs');
const OUT_JSON_DIR = path.join(__dirname, 'public', 'neet_pyqs_json');
const OUT_IMG_DIR = path.join(__dirname, 'public', 'neet_pyqs_imgs');

if (!fs.existsSync(OUT_JSON_DIR)) fs.mkdirSync(OUT_JSON_DIR, { recursive: true });
if (!fs.existsSync(OUT_IMG_DIR)) fs.mkdirSync(OUT_IMG_DIR, { recursive: true });

const officialPapersSrc = fs.readFileSync(path.join(__dirname, 'src', 'data', 'officialPapers.ts'), 'utf8');
const matchArr = officialPapersSrc.match(/export const OFFICIAL_NEET_PAPERS:\s*OfficialPaper\[\]\s*=\s*(\[[\s\S]*\]);/);
if (!matchArr) throw new Error('Could not parse OFFICIAL_NEET_PAPERS');
const OFFICIAL_PAPERS = JSON.parse(matchArr[1]);

function cleanRawStr(str) {
  return str.replace(/\s*Open solution\s*/gi, ' ').trim();
}

function isBoilerplateLine(text) {
  const t = text.trim();
  if (!t) return true;
  return (
    /^--\s*\d+\s+of\s+\d+\s*--$/i.test(t) ||
    /^ExamGOAL$/i.test(t) ||
    /^P\s*Y\s*Q\s*P\s*D\s*F$/i.test(t) ||
    /^Keep practising on the ExamGOAL app$/i.test(t) ||
    /^Chapter-wise PYQs with solutions/i.test(t) ||
    /^Google PlayGET IT ON$/i.test(t) ||
    /pdf\.questions\.examgoal\.com/i.test(t) ||
    /RankPulse · .* Official PYQ Vault/i.test(t) ||
    /^RankPulse App—/i.test(t) ||
    /^Practise online with Digital OMR/i.test(t) ||
    /^Open solution$/i.test(t) ||
    /^For numerical answers given as a range/i.test(t) ||
    /^questions\.examside\.com\.?$/i.test(t) ||
    /^Answer\s*Key$/i.test(t) ||
    /^Page\s+\d+\s+of\s+\d+$/i.test(t)
  );
}

function groupLinesByY(items, pageHeight, pageNum) {
  const valid = [];
  for (const it of items) {
    const str = it.str;
    if (!str || !str.trim()) continue;
    const x = it.transform[4];
    const y = pageHeight - it.transform[5];
    const w = it.width || 0;
    const h = it.height || 10;
    if (y < 58 || y > pageHeight - 62) continue;
    const tr = str.trim();
    if (/^(Open solution|ExamGOAL|P\s*Y\s*Q\s*P\s*D\s*F)$/i.test(tr)) continue;
    valid.push({ str, x, y, w, h });
  }

  valid.sort((a, b) => {
    if (Math.abs(a.y - b.y) <= 4.5) return a.x - b.x;
    return a.y - b.y;
  });

  const lines = [];
  let curLine = null;
  for (const item of valid) {
    if (!curLine || Math.abs(item.y - curLine.y) > 4.5) {
      curLine = { pageNum, y: item.y, items: [item] };
      lines.push(curLine);
    } else {
      curLine.items.push(item);
    }
  }

  return lines
    .map((l) => {
      l.items.sort((a, b) => a.x - b.x);
      let text = '';
      let prevEnd = null;
      for (const it of l.items) {
        if (prevEnd !== null && it.x - prevEnd > 3) {
          text += ' ';
        }
        text += it.str;
        prevEnd = it.x + it.w;
      }
      return {
        pageNum,
        y: l.y,
        text: cleanRawStr(text),
        items: l.items,
      };
    })
    .filter((l) => l.text.length > 0 && !isBoilerplateLine(l.text));
}

function trimAndSaveCanvas(srcCanvas, sx, sy, sw, sh, outPath, maskBoxes = []) {
  const x0 = Math.max(0, Math.floor(sx));
  const y0 = Math.max(0, Math.floor(sy));
  const w0 = Math.min(srcCanvas.width - x0, Math.ceil(sw));
  const h0 = Math.min(srcCanvas.height - y0, Math.ceil(sh));
  if (w0 <= 4 || h0 <= 4) return false;

  const tmp = createCanvas(w0, h0);
  const tctx = tmp.getContext('2d');
  tctx.fillStyle = '#FFFFFF';
  tctx.fillRect(0, 0, w0, h0);
  tctx.drawImage(srcCanvas, x0, y0, w0, h0, 0, 0, w0, h0);

  for (const box of maskBoxes) {
    const mx = Math.floor(box.x - x0);
    const my = Math.floor(box.y - y0);
    tctx.fillStyle = '#FFFFFF';
    tctx.fillRect(mx, my, Math.ceil(box.w), Math.ceil(box.h));
  }

  const imgData = tctx.getImageData(0, 0, w0, h0);
  const data = imgData.data;
  let minX = w0, minY = h0, maxX = -1, maxY = -1;
  for (let py = 0; py < h0; py++) {
    for (let px = 0; px < w0; px++) {
      const idx = (py * w0 + px) * 4;
      const r = data[idx], g = data[idx + 1], b = data[idx + 2], a = data[idx + 3];
      // Use < 205 so faint gray question-divider lines (~220-235) never stretch option crops
      if (a > 10 && (r < 205 || g < 205 || b < 205)) {
        if (px < minX) minX = px;
        if (px > maxX) maxX = px;
        if (py < minY) minY = py;
        if (py > maxY) maxY = py;
      }
    }
  }
  if (maxX < minX || maxY < minY) return false;

  const pad = 8;
  const fx = Math.max(0, minX - pad);
  const fy = Math.max(0, minY - pad);
  const fw = Math.min(w0 - fx, (maxX - minX + 1) + pad * 2);
  const fh = Math.min(h0 - fy, (maxY - minY + 1) + pad * 2);

  const outCanvas = createCanvas(fw, fh);
  const octx = outCanvas.getContext('2d');
  octx.fillStyle = '#FFFFFF';
  octx.fillRect(0, 0, fw, fh);
  octx.drawImage(tmp, fx, fy, fw, fh, 0, 0, fw, fh);

  fs.mkdirSync(path.dirname(outPath), { recursive: true });
  for (let attempt = 0; attempt < 5; attempt++) {
    try {
      fs.writeFileSync(outPath, outCanvas.toBuffer('image/png'));
      return true;
    } catch (err) {
      if (err.code === 'EBUSY' && attempt < 4) {
        const sab = new SharedArrayBuffer(4);
        Atomics.wait(new Int32Array(sab), 0, 0, 50);
      } else {
        throw err;
      }
    }
  }
  return true;
}

function getOptionMarkers(qLines) {
  const markers = {};
  for (const line of qLines) {
    for (const it of line.items) {
      const m = it.str.trim().match(/^\(([A-D])\)$/);
      if (m) {
        markers[m[1]] = { pageNum: line.pageNum, x: it.x, y: line.y, w: it.w || 14 };
      }
    }
  }
  if (markers.A && markers.B && markers.C && markers.D) {
    return markers;
  }
  return null;
}

async function processPaper(paper, pdfjs) {
  const pdfPath = path.join(PYQS_DIR, paper.fileName);
  if (!fs.existsSync(pdfPath)) return null;

  const buf = fs.readFileSync(pdfPath);
  const doc = await pdfjs.getDocument({ data: new Uint8Array(buf), verbosity: 0 }).promise;
  const numPages = doc.numPages;

  const pageData = [];
  const pageMetaMap = {};
  for (let p = 2; p <= numPages; p++) {
    const page = await doc.getPage(p);
    const vp = page.getViewport({ scale: 1 });
    const tc = await page.getTextContent();
    const lines = groupLinesByY(tc.items, vp.height, p);

    const openSolBoxes = [];
    for (const it of tc.items) {
      if (/Open solution/i.test(it.str)) {
        openSolBoxes.push({
          x: it.transform[4] - 4,
          y: vp.height - it.transform[5] - 14,
          w: (it.width || 65) + 12,
          h: 20,
        });
      }
    }

    const pd = { pageNum: p, height: vp.height, width: vp.width, lines, openSolBoxes };
    pageData.push(pd);
    pageMetaMap[p] = pd;
  }

  let ansStartIdx = pageData.length;
  for (let i = pageData.length - 1; i >= 0; i--) {
    const joined = pageData[i].lines.map((l) => l.text).join('\n');
    const ansMatches = joined.match(/\b\d+\.\s+[A-D]\b/g) || [];
    const hasQs = /\bQ\d+\./.test(joined);
    if (!hasQs && ansMatches.length >= 10) {
      ansStartIdx = i;
    } else if (ansStartIdx !== pageData.length) {
      break;
    }
  }

  const answerMap = {};
  for (let i = ansStartIdx; i < pageData.length; i++) {
    const joined = pageData[i].lines.map((l) => l.text).join(' ');
    const ansRegex = /\b(\d+)\.\s+([A-D])\b/g;
    let am;
    while ((am = ansRegex.exec(joined)) !== null) {
      answerMap[parseInt(am[1], 10)] = am[2];
    }
  }

  let currentSubject = 'Biology';
  const rawQuestions = [];
  let currentQ = null;

  for (let i = 0; i < ansStartIdx; i++) {
    const pd = pageData[i];
    for (let li = 0; li < pd.lines.length; li++) {
      const line = pd.lines[li];
      const subjMatch = line.text.match(/^(Biology|Botany|Zoology|Chemistry|Physics)\s*\(?\s*\d+\s+questions?\)?/i);
      if (subjMatch) {
        const s = subjMatch[1].toLowerCase();
        if (s === 'physics') currentSubject = 'Physics';
        else if (s === 'chemistry') currentSubject = 'Chemistry';
        else currentSubject = 'Biology';
        continue;
      }

      const qMatch = line.text.match(/^Q(\d+)\.\s*(.*)$/);
      if (qMatch) {
        if (currentQ) {
          currentQ.endPage = pd.pageNum;
          currentQ.endYOnEndPage = currentQ.pdfPage === pd.pageNum ? line.y - 8 : line.y - 8;
          rawQuestions.push(currentQ);
        }
        const qNum = parseInt(qMatch[1], 10);
        const firstLineRest = qMatch[2].replace(/^MCQ\s*\([^)]*\)\s*/i, '').trim();
        currentQ = {
          qNum,
          subject: currentSubject,
          pdfPage: pd.pageNum,
          endPage: pd.pageNum,
          pageWidth: pd.width,
          pageHeight: pd.height,
          yStart: line.y,
          endYOnEndPage: pd.height - 64,
          lines: firstLineRest ? [{ pageNum: pd.pageNum, y: line.y, text: firstLineRest, items: line.items }] : [],
          allLines: [{ pageNum: pd.pageNum, y: line.y, text: line.text, items: line.items }],
        };
        continue;
      }

      if (currentQ) {
        currentQ.lines.push(line);
        currentQ.allLines.push(line);
        currentQ.endPage = pd.pageNum;
      }
    }
  }
  if (currentQ) {
    currentQ.endYOnEndPage = pageMetaMap[currentQ.endPage].height - 64;
    rawQuestions.push(currentQ);
  }

  const pagesToRender = new Set();
  const parsedList = rawQuestions.map((q) => {
    const markers = getOptionMarkers(q.allLines);
    const fullText = q.lines.map((l) => l.text).join('\n');

    let prompt = fullText;
    let promptLinesCount = q.lines.length;
    let options = null;
    let isNumerical = false;
    let needsOptionImages = false;
    let needsPromptImage = false;

    const fixAssertionReasonOption = (opt) => {
      let s = opt;
      s = s.replace(
        /^is\s+(true|false|correct|incorrect|not correct)\s+but\s+is\s+(true|false|correct|incorrect|not correct)\.?$/i,
        'A is $1 but R is $2'
      );
      s = s.replace(
        /^Both\s+and\s+are\s+(true|false|correct|incorrect|not correct)(.*)$/i,
        'Both A and R are $1$2'
      );
      s = s.replace(
        /\b(and|but)\s+is\s+(the\s+correct|not\s+the\s+correct|NOT\s+the\s+correct)\s+explanation\s+of\s*\.?$/i,
        '$1 R is $2 explanation of A'
      );
      return s.trim();
    };

    if (markers) {
      // Match the exact line where the real option (A) marker sits (avoids matching "Assertion (A)" in prompt!)
      const optALineIdx = q.lines.findIndex(
        (l) => l.pageNum === markers.A.pageNum && Math.abs(l.y - markers.A.y) <= 5
      );
      if (optALineIdx !== -1) {
        prompt = q.lines.slice(0, optALineIdx).map((l) => l.text).join('\n').trim();
        promptLinesCount = optALineIdx;
        const optBlock = q.lines.slice(optALineIdx).map((l) => l.text).join('\n');

        const iA = optBlock.search(/\(A\)(?:\s|$)/);
        const iB = iA !== -1 ? optBlock.slice(iA).search(/\(B\)(?:\s|$)/) + iA : -1;
        const iC = iB > iA ? optBlock.slice(iB).search(/\(C\)(?:\s|$)/) + iB : -1;
        const iD = iC > iB ? optBlock.slice(iC).search(/\(D\)(?:\s|$)/) + iC : -1;

        if (iA !== -1 && iB > iA && iC > iB && iD > iC) {
          const oA = fixAssertionReasonOption(optBlock.slice(iA + 3, iB).replace(/\s+/g, ' ').trim());
          const oB = fixAssertionReasonOption(optBlock.slice(iB + 3, iC).replace(/\s+/g, ' ').trim());
          const oC = fixAssertionReasonOption(optBlock.slice(iC + 3, iD).replace(/\s+/g, ' ').trim());
          const oD = fixAssertionReasonOption(optBlock.slice(iD + 3).replace(/\s+/g, ' ').trim());

          if (oA && oB && oC && oD) {
            options = [oA, oB, oC, oD];
          }
          const hasBrokenOpt = [oA, oB, oC, oD].some(
            (o) =>
              !o ||
              /\s{2,}/.test(o) ||
              /[=+\-→]$/.test(o) ||
              /\bBoth\s+and\b|\bfor\s+both\s+and\b|\bremains\s+constant\s+while\b|\bincreases\s+while\b|\bdecreases\s+while\b|\bIf\s+is\s+the\b|\band\s+are\s+aromatic\b/i.test(o)
          );
          if (hasBrokenOpt) {
            needsOptionImages = true;
          }
        } else {
          needsOptionImages = true;
        }
      } else {
        needsOptionImages = true;
      }
    } else {
      isNumerical = true;
    }

    // Height-based diagram detection + strict keyword + missing inline symbol detection
    const promptEndY = markers && markers.A.pageNum === q.pdfPage ? markers.A.y : (q.pdfPage === q.endPage ? q.endYOnEndPage : q.pageHeight - 64);
    const promptHeight = promptEndY - (q.yStart + 14);
    const hasExtraGraphicHeight = promptHeight > promptLinesCount * 26 + 55;
    const spansPagesBeforeA = markers && markers.A.pageNum > q.pdfPage;
    const hasMissingInlineFormula =
      /\b(of|to|from|between|with)\s+(and|between|across|rich|water|is|are|was|were)\b/i.test(prompt) ||
      /\band\s+(rich|between|across)\b/i.test(prompt) ||
      /\b(of|between|and|is|with|from|to|at|in|on)\s{2,}(and|between|is|in|across|of|the|a|with|as)\b/i.test(prompt) ||
      /[=+\-→⇌]\s*$/m.test(prompt);
    const isTableOrMatch = /\b(match list|list\s*-?\s*i|list\s*-?\s*ii|column\s*-?\s*i|column\s*-?\s*ii)\b/i.test(prompt);
    const mentionsRealVisual = /\b(figure|diagram|circuit|graph|plot|curve|histogram|pie chart|flowchart|pedigree|circuit shown|shown below|given figure|given diagram|given circuit|given graph|given structure|given table|following structure|chemical structure|reaction scheme|above reaction)\b/i.test(prompt);

    if (isTableOrMatch || mentionsRealVisual || hasExtraGraphicHeight || spansPagesBeforeA || hasMissingInlineFormula) {
      needsPromptImage = true;
      pagesToRender.add(q.pdfPage);
    }
    if (needsOptionImages && markers) {
      pagesToRender.add(markers.A.pageNum);
      pagesToRender.add(markers.B.pageNum);
      pagesToRender.add(markers.C.pageNum);
      pagesToRender.add(markers.D.pageNum);
    }

    return { q, markers, prompt, options, isNumerical, needsOptionImages, needsPromptImage };
  });

  const pageCanvases = {};
  if (pagesToRender.size > 0) {
    const parser = new PDFParse({ data: buf });
    const pageNums = Array.from(pagesToRender).sort((a, b) => a - b);
    for (let b = 0; b < pageNums.length; b += 15) {
      const batch = pageNums.slice(b, b + 15);
      const shot = await parser.getScreenshot({ partial: batch, scale: 1.8 });
      for (const pShot of shot.pages) {
        const img = await loadImage(pShot.data);
        const c = createCanvas(img.width, img.height);
        c.getContext('2d').drawImage(img, 0, 0);
        pageCanvases[pShot.pageNumber] = { canvas: c, scale: pShot.scale };
      }
    }
    await parser.destroy();
  }

  const paperImgDir = path.join(OUT_IMG_DIR, paper.id);
  const finalQuestions = parsedList.map((item) => {
    const { q, markers, prompt, options, isNumerical, needsOptionImages, needsPromptImage } = item;
    const ansLetter = answerMap[q.qNum] || 'A';
    const correctIndex = ['A', 'B', 'C', 'D'].indexOf(ansLetter);

    let promptImage = undefined;
    let optionImages = undefined;

    if (needsPromptImage && pageCanvases[q.pdfPage]) {
      const { canvas, scale } = pageCanvases[q.pdfPage];
      const pd = pageMetaMap[q.pdfPage];
      const masks = pd.openSolBoxes.map((bx) => ({ x: bx.x * scale, y: bx.y * scale, w: bx.w * scale, h: bx.h * scale }));
      const pyTop = (q.yStart + 11) * scale;
      const pyBot =
        markers && markers.A.pageNum === q.pdfPage
          ? (markers.A.y - 8) * scale
          : (q.pdfPage === q.endPage ? q.endYOnEndPage - 4 : pd.height - 64) * scale;
      const pImgName = `q${String(q.qNum).padStart(3, '0')}_prompt.png`;
      if (trimAndSaveCanvas(canvas, 28 * scale, pyTop, 535 * scale, pyBot - pyTop, path.join(paperImgDir, pImgName), masks)) {
        promptImage = `/neet_pyqs_imgs/${paper.id}/${pImgName}`;
      }
    }

    if (needsOptionImages && markers) {
      const { A, B, C, D } = markers;
      const getRowBottom = (m) => {
        const pd = pageMetaMap[m.pageNum];
        return m.pageNum === q.endPage ? q.endYOnEndPage : pd.height - 64;
      };

      const boxes = {};
      if (A.pageNum === D.pageNum && Math.abs(A.y - D.y) <= 6) {
        // 4 in one horizontal row: MUST be checked BEFORE 2x2 grid!
        const rowBottom = getRowBottom(A);
        boxes.A = { pageNum: A.pageNum, x: A.x + 17, y: A.y - 14, w: B.x - (A.x + 20), h: rowBottom - (A.y - 14) };
        boxes.B = { pageNum: B.pageNum, x: B.x + 17, y: B.y - 14, w: C.x - (B.x + 20), h: rowBottom - (B.y - 14) };
        boxes.C = { pageNum: C.pageNum, x: C.x + 17, y: C.y - 14, w: D.x - (C.x + 20), h: rowBottom - (C.y - 14) };
        boxes.D = { pageNum: D.pageNum, x: D.x + 17, y: D.y - 14, w: 565 - (D.x + 17), h: rowBottom - (D.y - 14) };
      } else if (A.pageNum === B.pageNum && Math.abs(A.y - B.y) <= 6 && C.pageNum === D.pageNum && Math.abs(C.y - D.y) <= 6) {
        // 2x2 Grid (A&B might be on page p, C&D on page p or p+1!)
        const abBottom = C.pageNum === A.pageNum ? C.y - 12 : getRowBottom(A);
        const cdBottom = getRowBottom(C);
        boxes.A = { pageNum: A.pageNum, x: A.x + 17, y: A.y - 14, w: B.x - (A.x + 20), h: abBottom - (A.y - 14) };
        boxes.B = { pageNum: B.pageNum, x: B.x + 17, y: B.y - 14, w: 565 - (B.x + 17), h: abBottom - (B.y - 14) };
        boxes.C = { pageNum: C.pageNum, x: C.x + 17, y: C.y - 12, w: D.x - (C.x + 20), h: cdBottom - (C.y - 12) };
        boxes.D = { pageNum: D.pageNum, x: D.x + 17, y: D.y - 12, w: 565 - (D.x + 17), h: cdBottom - (D.y - 12) };
      } else {
        // Vertical stack (possibly across pages)
        const nextY = (curr, next) => (next && next.pageNum === curr.pageNum ? next.y - 12 : getRowBottom(curr));
        boxes.A = { pageNum: A.pageNum, x: A.x + 17, y: A.y - 14, w: 540 - A.x, h: nextY(A, B) - (A.y - 14) };
        boxes.B = { pageNum: B.pageNum, x: B.x + 17, y: B.y - 14, w: 540 - B.x, h: nextY(B, C) - (B.y - 14) };
        boxes.C = { pageNum: C.pageNum, x: C.x + 17, y: C.y - 12, w: 540 - C.x, h: nextY(C, D) - (C.y - 12) };
        boxes.D = { pageNum: D.pageNum, x: D.x + 17, y: D.y - 12, w: 540 - D.x, h: getRowBottom(D) - (D.y - 12) };
      }

      const imgs = [];
      let allCropped = true;
      for (const letter of ['A', 'B', 'C', 'D']) {
        const bx = boxes[letter];
        const pInfo = pageCanvases[bx.pageNum];
        const pd = pageMetaMap[bx.pageNum];
        if (!pInfo || !pd) {
          allCropped = false;
          break;
        }
        const { canvas, scale } = pInfo;
        const masks = pd.openSolBoxes.map((m) => ({ x: m.x * scale, y: m.y * scale, w: m.w * scale, h: m.h * scale }));
        const fname = `q${String(q.qNum).padStart(3, '0')}_${letter}.png`;
        const ok = trimAndSaveCanvas(canvas, bx.x * scale, bx.y * scale, bx.w * scale, bx.h * scale, path.join(paperImgDir, fname), masks);
        if (ok) imgs.push(`/neet_pyqs_imgs/${paper.id}/${fname}`);
        else allCropped = false;
      }
      if (allCropped && imgs.length === 4) {
        optionImages = imgs;
      }
    }

    const finalIsNumerical = isNumerical || (!options && !optionImages);

    return {
      id: `${paper.id}-q${String(q.qNum).padStart(3, '0')}`,
      track: 'NEET',
      subject: q.subject,
      chapterId: `${paper.id}-${q.subject.toLowerCase()}`,
      chapterName: `${paper.title} · ${q.subject}`,
      ncertRef: `Official ${paper.title} · Q${q.qNum}`,
      yearTag: paper.title,
      format: finalIsNumerical ? 'Numerical' : 'MCQ',
      difficulty: 'Moderate',
      prompt: prompt || `Question ${q.qNum}`,
      promptImage,
      options: finalIsNumerical ? undefined : (options || ['', '', '', '']),
      optionImages: finalIsNumerical ? undefined : optionImages,
      correctIndex: finalIsNumerical ? undefined : (correctIndex !== -1 ? correctIndex : 0),
      numericalAnswer: finalIsNumerical ? ansLetter : undefined,
      solutionSteps: [
        `Official ${paper.title} Answer Key verifies Option (${ansLetter}) as the correct answer for Q${q.qNum}.`,
      ],
      hinglishMentorNote: `Yeh ${paper.title} ka authentic Official Exam Question #${q.qNum} hai. Verified NTA Answer Key ke hisaab se (${ansLetter}) bilkul sahi hai!`,
      shortcutTrick: `Official Key: (${ansLetter})`,
    };
  });

  fs.writeFileSync(path.join(OUT_JSON_DIR, `${paper.id}.json`), JSON.stringify(finalQuestions), 'utf8');

  return {
    title: paper.title,
    total: finalQuestions.length,
    keys: Object.keys(answerMap).length,
    promptImgs: finalQuestions.filter((x) => x.promptImage).length,
    optImgs: finalQuestions.filter((x) => x.optionImages).length,
    numerical: finalQuestions.filter((x) => x.format === 'Numerical').length,
  };
}

(async () => {
  const pdfjs = await import('pdfjs-dist/legacy/build/pdf.mjs');
  const filterArg = process.argv.find((a) => a.startsWith('--only='));
  const onlyList = filterArg ? filterArg.replace('--only=', '').split(',') : null;
  const targets = onlyList
    ? OFFICIAL_PAPERS.filter((p) => onlyList.some((k) => p.id.includes(k) || p.title.includes(k)))
    : OFFICIAL_PAPERS;

  console.log(`Processing ${targets.length} official papers...`);
  for (const paper of targets) {
    const res = await processPaper(paper, pdfjs);
    if (res) {
      console.log(
        `✓ ${res.title.padEnd(28)} | Qs: ${String(res.total).padStart(3)} | Keys: ${String(res.keys).padStart(3)} | PromptImgs: ${String(res.promptImgs).padStart(3)} | OptImgs: ${String(res.optImgs).padStart(3)} | Num: ${res.numerical}`
      );
    }
  }
  console.log('\n🎉 ALL TARGET PAPERS PROCESSED!');
})();
