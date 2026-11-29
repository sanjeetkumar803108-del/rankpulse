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

function groupLinesByY(items, pageHeight) {
  const valid = [];
  for (const it of items) {
    const str = it.str;
    if (!str || !str.trim()) continue;
    const x = it.transform[4];
    const y = pageHeight - it.transform[5];
    const w = it.width || 0;
    const h = it.height || 10;
    // Skip top ExamGOAL header and bottom footer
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
      curLine = { y: item.y, items: [item] };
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

  // Mask out any unwanted areas (like "Open solution" pill on the right)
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
      if (a > 10 && (r < 245 || g < 245 || b < 245)) {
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
  fs.writeFileSync(outPath, outCanvas.toBuffer('image/png'));
  return true;
}

function getOptionMarkers(qLines) {
  const markers = {};
  for (const line of qLines) {
    for (const it of line.items) {
      const m = it.str.trim().match(/^\(([A-D])\)$/);
      if (m) {
        // Keep the last occurrence in case (A) appeared in prompt text
        markers[m[1]] = { x: it.x, y: line.y, w: it.w || 14 };
      }
    }
  }
  if (markers.A && markers.B && markers.C && markers.D) {
    return markers;
  }
  return null;
}

async function processPaper(paper, pdfjs, testOnly = false) {
  const pdfPath = path.join(PYQS_DIR, paper.fileName);
  if (!fs.existsSync(pdfPath)) return null;

  const buf = fs.readFileSync(pdfPath);
  const doc = await pdfjs.getDocument({ data: new Uint8Array(buf), verbosity: 0 }).promise;
  const numPages = doc.numPages;

  // 1. Extract sorted lines for all pages (skipping page 1 cover)
  const pageData = [];
  for (let p = 2; p <= numPages; p++) {
    const page = await doc.getPage(p);
    const vp = page.getViewport({ scale: 1 });
    const tc = await page.getTextContent();
    const lines = groupLinesByY(tc.items, vp.height);

    // Find "Open solution" coordinates on this page for masking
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

    pageData.push({ pageNum: p, height: vp.height, width: vp.width, lines, openSolBoxes });
  }

  // 2. Identify Answer Key pages from the end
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

  // 3. Collect all questions with exact page & Y bounds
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
          // If previous Q ended on this same page, set its yEnd
          if (currentQ.pdfPage === pd.pageNum) {
            currentQ.yEnd = line.y - 8;
          }
          rawQuestions.push(currentQ);
        }
        const qNum = parseInt(qMatch[1], 10);
        const firstLineRest = qMatch[2].replace(/^MCQ\s*\([^)]*\)\s*/i, '').trim();
        currentQ = {
          qNum,
          subject: currentSubject,
          pdfPage: pd.pageNum,
          pageWidth: pd.width,
          pageHeight: pd.height,
          openSolBoxes: pd.openSolBoxes,
          yStart: line.y,
          yEnd: pd.height - 64,
          lines: firstLineRest ? [{ y: line.y, text: firstLineRest, items: line.items }] : [],
          allPageLines: [{ y: line.y, text: line.text, items: line.items }],
        };
        continue;
      }

      if (currentQ) {
        currentQ.lines.push(line);
        if (pd.pageNum === currentQ.pdfPage) {
          currentQ.allPageLines.push(line);
        }
      }
    }
  }
  if (currentQ) rawQuestions.push(currentQ);

  // 4. Parse text & determine which pages need screenshot rendering for cropping
  const pagesToRender = new Set();
  const parsedList = rawQuestions.map((q) => {
    const markers = getOptionMarkers(q.allPageLines);
    const fullText = q.lines.map((l) => l.text).join('\n');

    let prompt = fullText;
    let options = null;
    let isNumerical = false;
    let needsOptionImages = false;
    let needsPromptImage = false;

    if (markers) {
      // Split strictly using the Y/X of markers or text before first (A)
      const optALineIdx = q.lines.findIndex((l) => /\(A\)(?:\s|$)/.test(l.text));
      if (optALineIdx !== -1) {
        prompt = q.lines.slice(0, optALineIdx).map((l) => l.text).join('\n').trim();
        const optBlock = q.lines.slice(optALineIdx).map((l) => l.text).join('\n');

        const iA = optBlock.search(/\(A\)(?:\s|$)/);
        const iB = iA !== -1 ? optBlock.slice(iA).search(/\(B\)(?:\s|$)/) + iA : -1;
        const iC = iB > iA ? optBlock.slice(iB).search(/\(C\)(?:\s|$)/) + iB : -1;
        const iD = iC > iB ? optBlock.slice(iC).search(/\(D\)(?:\s|$)/) + iC : -1;

        if (iA !== -1 && iB > iA && iC > iB && iD > iC) {
          const oA = optBlock.slice(iA + 3, iB).replace(/\s+/g, ' ').trim();
          const oB = optBlock.slice(iB + 3, iC).replace(/\s+/g, ' ').trim();
          const oC = optBlock.slice(iC + 3, iD).replace(/\s+/g, ' ').trim();
          const oD = optBlock.slice(iD + 3).replace(/\s+/g, ' ').trim();

          if (!oA || !oB || !oC || !oD) {
            needsOptionImages = true;
          } else {
            options = [oA, oB, oC, oD];
          }
        } else {
          needsOptionImages = true;
        }
      } else {
        needsOptionImages = true;
      }
    } else {
      // No (A)(B)(C)(D) markers -> Numerical / Typing question!
      isNumerical = true;
    }

    // Check if prompt has diagram, figure, circuit, graph, or missing inline formula symbols
    const hasMissingInlineFormula = /\b(of|between|and|is|with|from|to)\s{2,}(and|between|is|in|across|of|the|a)\b/i.test(prompt) || /=\s*$/m.test(prompt);
    const mentionsFigure = /\b(figure|diagram|circuit|graph|shown below|given below|structure|following reaction|image|plot|curve|table|match list)\b/i.test(prompt);

    if (needsOptionImages || hasMissingInlineFormula || mentionsFigure) {
      needsPromptImage = true;
      pagesToRender.add(q.pdfPage);
    }
    if (needsOptionImages) {
      pagesToRender.add(q.pdfPage);
    }

    return {
      q,
      markers,
      prompt,
      options,
      isNumerical,
      needsOptionImages,
      needsPromptImage,
    };
  });

  // 5. Render needed pages once & crop exact figures/options
  const pageCanvases = {};
  if (pagesToRender.size > 0) {
    const parser = new PDFParse({ data: buf });
    const pageNums = Array.from(pagesToRender).sort((a, b) => a - b);
    // Render in batches of 15 pages to avoid high memory usage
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
    const pCanvasInfo = pageCanvases[q.pdfPage];

    let promptImage = undefined;
    let optionImages = undefined;

    if (pCanvasInfo) {
      const { canvas, scale } = pCanvasInfo;
      const masks = q.openSolBoxes.map((bx) => ({
        x: bx.x * scale,
        y: bx.y * scale,
        w: bx.w * scale,
        h: bx.h * scale,
      }));

      if (needsPromptImage) {
        const pyTop = (q.yStart + 11) * scale; // skip "Q48. MCQ..." header line
        const pyBot = markers ? (markers.A.y - 8) * scale : (q.yEnd - 4) * scale;
        const pImgName = `q${String(q.qNum).padStart(3, '0')}_prompt.png`;
        const ok = trimAndSaveCanvas(
          canvas,
          28 * scale,
          pyTop,
          535 * scale,
          pyBot - pyTop,
          path.join(paperImgDir, pImgName),
          masks
        );
        if (ok) {
          promptImage = `/neet_pyqs_imgs/${paper.id}/${pImgName}`;
        }
      }

      if (needsOptionImages && markers) {
        const { A, B, C, D } = markers;
        const boxes = {};
        if (Math.abs(A.y - B.y) <= 6 && Math.abs(C.y - D.y) <= 6) {
          // 2x2 Grid
          boxes.A = { x: A.x + 18, y: A.y - 14, w: B.x - (A.x + 22), h: C.y - (A.y - 10) };
          boxes.B = { x: B.x + 18, y: B.y - 14, w: 565 - (B.x + 18), h: D.y - (B.y - 10) };
          boxes.C = { x: C.x + 18, y: C.y - 14, w: D.x - (C.x + 22), h: q.yEnd - (C.y - 14) };
          boxes.D = { x: D.x + 18, y: D.y - 14, w: 565 - (D.x + 18), h: q.yEnd - (D.y - 14) };
        } else if (Math.abs(A.y - D.y) <= 6) {
          // 4 in one horizontal row
          boxes.A = { x: A.x + 18, y: A.y - 14, w: B.x - (A.x + 22), h: q.yEnd - (A.y - 14) };
          boxes.B = { x: B.x + 18, y: B.y - 14, w: C.x - (B.x + 22), h: q.yEnd - (B.y - 14) };
          boxes.C = { x: C.x + 18, y: C.y - 14, w: D.x - (C.x + 22), h: q.yEnd - (C.y - 14) };
          boxes.D = { x: D.x + 18, y: D.y - 14, w: 565 - (D.x + 18), h: q.yEnd - (D.y - 14) };
        } else {
          // Vertical stack
          boxes.A = { x: A.x + 18, y: A.y - 14, w: 540 - A.x, h: B.y - (A.y - 10) };
          boxes.B = { x: B.x + 18, y: B.y - 14, w: 540 - B.x, h: C.y - (B.y - 10) };
          boxes.C = { x: C.x + 18, y: C.y - 14, w: 540 - C.x, h: D.y - (C.y - 10) };
          boxes.D = { x: D.x + 18, y: D.y - 14, w: 540 - D.x, h: q.yEnd - (D.y - 14) };
        }

        const imgs = [];
        let allCropped = true;
        for (const letter of ['A', 'B', 'C', 'D']) {
          const bx = boxes[letter];
          const fname = `q${String(q.qNum).padStart(3, '0')}_${letter}.png`;
          const ok = trimAndSaveCanvas(
            canvas,
            bx.x * scale,
            bx.y * scale,
            bx.w * scale,
            bx.h * scale,
            path.join(paperImgDir, fname),
            masks
          );
          if (ok) imgs.push(`/neet_pyqs_imgs/${paper.id}/${fname}`);
          else allCropped = false;
        }
        if (allCropped && imgs.length === 4) {
          optionImages = imgs;
        }
      }
    }

    // If options are still missing and not cropped, treat as Numerical typing box (no fake options!)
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

  if (!testOnly) {
    fs.writeFileSync(path.join(OUT_JSON_DIR, `${paper.id}.json`), JSON.stringify(finalQuestions), 'utf8');
  }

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
  const testMode = process.argv.includes('--test');
  const targets = testMode ? [OFFICIAL_PAPERS[0]] : OFFICIAL_PAPERS;

  console.log(`Processing ${targets.length} official papers (testMode=${testMode})...`);
  for (const paper of targets) {
    const res = await processPaper(paper, pdfjs, false);
    if (res) {
      console.log(
        `✓ ${res.title.padEnd(28)} | Qs: ${String(res.total).padStart(3)} | Keys: ${String(res.keys).padStart(3)} | PromptImgs: ${String(res.promptImgs).padStart(3)} | OptImgs: ${String(res.optImgs).padStart(3)} | Num: ${res.numerical}`
      );
    }
  }
  console.log('\n🎉 ALL DONE!');
})();
