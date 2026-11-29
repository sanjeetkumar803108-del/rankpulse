const fs = require('fs');
const path = require('path');
const { createCanvas, loadImage } = require('@napi-rs/canvas');
const { PDFParse } = require('pdf-parse');

const ADV_PDF_DIR = 'C:\\Users\\VICTUS\\Downloads\\jee advanced pyqs';
const ADV_IMGS_DIR = path.join(__dirname, 'public', 'jee_adv_pyqs_imgs');

const SCALE = 2.5;
const WEBP_QUALITY = 92;

function trimAndSaveWebp(crops, outPath) {
  const prepared = [];
  for (const c of crops) {
    const x0 = Math.max(0, Math.floor(c.sx));
    const y0 = Math.max(0, Math.floor(c.sy));
    const w0 = Math.min(c.srcCanvas.width - x0, Math.ceil(c.sw));
    const h0 = Math.min(c.srcCanvas.height - y0, Math.ceil(c.sh));
    if (w0 <= 4 || h0 <= 4) continue;

    const tmp = createCanvas(w0, h0);
    const tctx = tmp.getContext('2d');
    tctx.fillStyle = '#FFFFFF';
    tctx.fillRect(0, 0, w0, h0);
    tctx.drawImage(c.srcCanvas, x0, y0, w0, h0, 0, 0, w0, h0);

    if (c.maskBoxes) {
      tctx.fillStyle = '#FFFFFF';
      for (const bx of c.maskBoxes) {
        tctx.fillRect(Math.floor(bx.x - x0), Math.floor(bx.y - y0), Math.ceil(bx.w), Math.ceil(bx.h));
      }
    }

    const data = tctx.getImageData(0, 0, w0, h0).data;
    let minX = w0, minY = h0, maxX = -1, maxY = -1;
    for (let py = 0; py < h0; py++) {
      for (let px = 0; px < w0; px++) {
        const idx = (py * w0 + px) * 4;
        if (data[idx + 3] > 10 && (data[idx] < 228 || data[idx + 1] < 228 || data[idx + 2] < 228)) {
          if (px < minX) minX = px;
          if (px > maxX) maxX = px;
          if (py < minY) minY = py;
          if (py > maxY) maxY = py;
        }
      }
    }
    if (maxX >= minX && maxY >= minY) {
      prepared.push({ tmp, minX, minY, maxX, maxY, w0, h0 });
    }
  }
  if (prepared.length === 0) return false;

  const pad = 10;
  let totalW = 0, totalH = 0;
  const boxes = prepared.map((p, idx) => {
    const fx = Math.max(0, p.minX - pad);
    const fy = Math.max(0, p.minY - pad);
    const fw = Math.min(p.w0 - fx, (p.maxX - p.minX + 1) + pad * 2);
    const fh = Math.min(p.h0 - fy, (p.maxY - p.minY + 1) + pad * 2);
    if (fw > totalW) totalW = fw;
    totalH += fh + (idx > 0 ? 8 : 0);
    return { tmp: p.tmp, fx, fy, fw, fh };
  });

  const out = createCanvas(totalW, totalH);
  const octx = out.getContext('2d');
  octx.fillStyle = '#FFFFFF';
  octx.fillRect(0, 0, totalW, totalH);
  let cy = 0;
  for (const b of boxes) {
    octx.drawImage(b.tmp, b.fx, b.fy, b.fw, b.fh, 0, cy, b.fw, b.fh);
    cy += b.fh + 8;
  }

  fs.mkdirSync(path.dirname(outPath), { recursive: true });
  fs.writeFileSync(outPath, out.toBuffer('image/webp', WEBP_QUALITY));
  return true;
}

function isNoiseLine(text, y, pageH) {
  if (y < 42 || y > pageH - 42) return true;
  const t = text.trim();
  if (!t) return true;
  if (/^JEE\s*\(?Advanced\)?\s*[-–]?\s*\d{4}/i.test(t) && t.length < 55) return true;
  if (/^PAPER\s*[-–]?\s*[12]/i.test(t) && t.length < 30) return true;
  if (/^Questions with Answers$/i.test(t)) return true;
  if (/^\d+\s*\/\s*\d+$/.test(t)) return true;
  return false;
}

function isStopLine(text) {
  const t = text.trim();
  return (
    /^(?:Answer|Ans\.?|Sol\.?|Solution)\s*:/i.test(t) ||
    /^(?:SECTION|PART)\s*[-–]?\s*[0-9A-Z]+/i.test(t) ||
    /^END OF THE QUESTION PAPER/i.test(t)
  );
}

function findOptionMarkers(qLines) {
  const candidates = { A: [], B: [], C: [], D: [] };
  const mapNumToLet = { '1': 'A', '2': 'B', '3': 'C', '4': 'D' };
  for (const l of qLines) {
    for (const it of l.items) {
      const m = it.str.trim().match(/^\(([A-D1-4])\)$/);
      if (m && (it.x < 120 || (it.x > 250 && it.x < 360))) {
        const key = mapNumToLet[m[1]] || m[1];
        candidates[key].push({ p: l.p, x: it.x, y: l.y, w: it.w || 14 });
      }
    }
  }
  if (!candidates.A.length || !candidates.B.length || !candidates.C.length || !candidates.D.length) {
    return null;
  }
  const cA = candidates.A[candidates.A.length - 1];
  const after = (a, b) => (b.p > a.p) || (b.p === a.p && (b.y > a.y + 4 || (Math.abs(b.y - a.y) <= 4 && b.x > a.x + 50)));
  const cB = candidates.B.find(c => after(cA, c));
  if (!cB) return null;
  const cC = candidates.C.find(c => after(cB, c));
  if (!cC) return null;
  const cD = candidates.D.find(c => after(cC, c));
  if (!cD) return null;
  return { A: cA, B: cB, C: cC, D: cD };
}

async function processFolder(folderName, pdfFileName, pdfjs) {
  const folderPath = path.join(ADV_IMGS_DIR, folderName);
  const existingFiles = fs.readdirSync(folderPath).filter(f => f.endsWith('.webp'));
  if (existingFiles.length === 0) return 0;

  // Group existing targets by qNum / seq
  const targetsByKey = new Map();
  for (const f of existingFiles) {
    const m = f.match(/^p(\d+)_q(\d+)_(prompt|A|B|C|D)\.webp$/);
    if (!m) continue;
    const seq = parseInt(m[1], 10);
    const qNum = parseInt(m[2], 10);
    const kind = m[3];
    const key = `${seq}_${qNum}`;
    if (!targetsByKey.has(key)) targetsByKey.set(key, { seq, qNum, files: {} });
    targetsByKey.get(key).files[kind] = f;
  }

  const rawBuf = fs.readFileSync(path.join(ADV_PDF_DIR, pdfFileName));
  const doc = await pdfjs.getDocument({ data: new Uint8Array(rawBuf), verbosity: 0 }).promise;

  const pages = [];
  const pageMap = {};
  for (let p = 1; p <= doc.numPages; p++) {
    const page = await doc.getPage(p);
    const vp = page.getViewport({ scale: 1 });
    const tc = await page.getTextContent();
    const filtered = tc.items
      .filter(it => {
        const y = vp.height - it.transform[5];
        return y >= 42 && y <= vp.height - 42;
      })
      .map(it => ({
        str: it.str,
        x: it.transform[4],
        y: vp.height - it.transform[5],
        w: it.width || 0,
        h: it.height || 10
      }));
    filtered.sort((a, b) => Math.abs(a.y - b.y) <= 4.5 ? a.x - b.x : a.y - b.y);
    const lines = [];
    let cur = null;
    for (const it of filtered) {
      if (!cur || Math.abs(it.y - cur.y) > 4.5) {
        cur = { p, y: it.y, items: [it] };
        lines.push(cur);
      } else {
        cur.items.push(it);
      }
    }
    const cleanLines = [];
    for (const l of lines) {
      l.items.sort((a, b) => a.x - b.x);
      l.text = l.items.filter(i => i.str.trim()).map(i => i.str.trim()).join(' ');
      if (!isNoiseLine(l.text, l.y, vp.height)) {
        cleanLines.push(l);
      }
    }
    const pgObj = { p, width: vp.width, height: vp.height, lines: cleanLines };
    pages.push(pgObj);
    pageMap[p] = pgObj;
  }

  // Parse questions
  const rawQuestions = [];
  let curQ = null;
  let inAk = false;
  for (const pg of pages) {
    for (const l of pg.lines) {
      if (pg.p >= doc.numPages - 3 && /^(?:ANSWER KEYS?|Answer Key)$/i.test(l.text)) {
        inAk = true;
        break;
      }
      if (inAk) continue;
      if (isStopLine(l.text)) {
        if (curQ) {
          if (curQ.endPage === pg.p) {
            curQ.endY = Math.min(curQ.endY, l.y - 14);
          }
          rawQuestions.push(curQ);
          curQ = null;
        }
        continue;
      }
      const firstNonBlank = l.items.find(i => i.str.trim());
      const qMatch = firstNonBlank && firstNonBlank.x < 105
        ? firstNonBlank.str.trim().match(/^(?:Q\.?\s*(\d+)\.?|(\d+)\.)$/) || l.text.match(/^(?:Q\.?\s*(\d+)\.?|(\d+)\.)(?:\s|$)/)
        : null;
      const parsedNum = qMatch ? parseInt(qMatch[1] || qMatch[2], 10) : 0;
      if (qMatch && parsedNum >= 1 && parsedNum <= 90) {
        if (curQ) {
          if (curQ.endPage === pg.p) {
            curQ.endY = Math.min(curQ.endY, l.y - 14);
          }
          rawQuestions.push(curQ);
        }
        curQ = {
          qNum: parsedNum,
          startPage: pg.p,
          endPage: pg.p,
          startY: l.y,
          endY: pg.height - 44,
          lines: [l],
          stopLineY: null
        };
      } else if (curQ) {
        curQ.lines.push(l);
        curQ.endPage = pg.p;
        curQ.endY = pg.height - 44;
      }
    }
    if (inAk) break;
  }
  if (curQ) {
    const lastOnEnd = curQ.lines.filter(l => l.p === curQ.endPage);
    if (lastOnEnd.length > 0) {
      curQ.endY = Math.min(pageMap[curQ.endPage].height - 44, lastOnEnd[lastOnEnd.length - 1].y + 22);
    }
    rawQuestions.push(curQ);
  }

  // Match target files to parsed questions
  const pagesToRender = new Set();
  const jobs = [];

  for (const [, target] of targetsByKey) {
    // Match by seq first, fallback to qNum
    let q = rawQuestions[target.seq - 1];
    if (!q || q.qNum !== target.qNum) {
      q = rawQuestions.find((rq, idx) => rq.qNum === target.qNum && Math.abs(idx + 1 - target.seq) <= 3) ||
          rawQuestions.find(rq => rq.qNum === target.qNum);
    }
    if (!q) continue;

    const markers = findOptionMarkers(q.lines);
    const promptEndPage = markers ? markers.A.p : q.endPage;
    for (let p = q.startPage; p <= q.endPage; p++) pagesToRender.add(p);

    jobs.push({ target, q, markers, promptEndPage });
  }

  if (pagesToRender.size === 0) return 0;

  // Render required pages at 2.5x retina scale
  const pageCanvases = {};
  const parser = new PDFParse({ data: rawBuf });
  const pList = Array.from(pagesToRender).sort((a, b) => a - b);
  for (let b = 0; b < pList.length; b += 12) {
    const batch = pList.slice(b, b + 12);
    const shot = await parser.getScreenshot({ partial: batch, scale: SCALE });
    for (const ps of shot.pages) {
      const img = await loadImage(ps.data);
      const c = createCanvas(img.width, img.height);
      c.getContext('2d').drawImage(img, 0, 0);
      pageCanvases[ps.pageNumber] = { canvas: c, scale: ps.scale };
    }
  }
  await parser.destroy();

  let updated = 0;
  for (const { target, q, markers, promptEndPage } of jobs) {
    if (target.files.prompt) {
      const crops = [];
      for (let p = q.startPage; p <= promptEndPage; p++) {
        const pc = pageCanvases[p];
        if (!pc) continue;
        const { canvas, scale } = pc;
        const pg = pageMap[p];
        const sy = p === q.startPage ? (q.startY - 14) * scale : 44 * scale;
        let ey;
        if (p === promptEndPage) {
          ey = markers && markers.A.p === p ? (markers.A.y - 14) * scale : (q.endY * scale);
        } else {
          ey = (pg.height - 42) * scale;
        }
        crops.push({
          srcCanvas: canvas,
          sx: 30 * scale,
          sy,
          sw: (pg.width - 55) * scale,
          sh: Math.max(10, ey - sy)
        });
      }
      if (trimAndSaveWebp(crops, path.join(folderPath, target.files.prompt))) {
        updated++;
      }
    }

    if (markers && (target.files.A || target.files.B || target.files.C || target.files.D)) {
      const mA = markers.A, mB = markers.B, mC = markers.C, mD = markers.D;
      const isTwoCol = (mA.p === mB.p && Math.abs(mA.y - mB.y) <= 8 && mB.x > mA.x + 120) &&
                       (mC.p === mD.p && Math.abs(mC.y - mD.y) <= 8 && mD.x > mC.x + 120);
      const endYOn = (p) => (p === q.endPage ? q.endY : pageMap[p].height - 44);
      let boxes;
      if (isTwoCol) {
        const y1Top = mA.y - 14;
        const y1Bot = mC.p === mA.p ? mC.y - 14 : pageMap[mA.p].height - 44;
        const y3Top = mC.y - 14;
        const y3Bot = endYOn(mC.p);
        boxes = {
          A: { p: mA.p, x0: mA.x + mA.w + 2, x1: mB.x - 4, y0: y1Top, y1: y1Bot },
          B: { p: mB.p, x0: mB.x + mB.w + 2, x1: pageMap[mB.p].width - 25, y0: y1Top, y1: y1Bot },
          C: { p: mC.p, x0: mC.x + mC.w + 2, x1: mD.x - 4, y0: y3Top, y1: y3Bot },
          D: { p: mD.p, x0: mD.x + mD.w + 2, x1: pageMap[mD.p].width - 25, y0: y3Top, y1: y3Bot },
        };
      } else {
        const keys = ['A', 'B', 'C', 'D'];
        boxes = {};
        keys.forEach((k, idx) => {
          const mk = markers[k];
          const nxt = idx < 3 ? markers[keys[idx + 1]] : null;
          const yBot = nxt
            ? (nxt.p === mk.p ? nxt.y - 14 : pageMap[mk.p].height - 44)
            : endYOn(mk.p);
          boxes[k] = { p: mk.p, x0: mk.x + mk.w + 2, x1: pageMap[mk.p].width - 25, y0: mk.y - 14, y1: yBot };
        });
      }

      for (const k of ['A', 'B', 'C', 'D']) {
        if (!target.files[k]) continue;
        const bx = boxes[k];
        const pc = pageCanvases[bx.p];
        if (!pc) continue;
        const { canvas, scale } = pc;
        if (trimAndSaveWebp([{
          srcCanvas: canvas,
          sx: bx.x0 * scale,
          sy: bx.y0 * scale,
          sw: Math.max(20, (bx.x1 - bx.x0) * scale),
          sh: Math.max(14, (bx.y1 - bx.y0) * scale)
        }], path.join(folderPath, target.files[k]))) {
          updated++;
        }
      }
    }
  }
  return updated;
}

async function main() {
  const pdfjs = await import('./node_modules/pdfjs-dist/legacy/build/pdf.mjs').catch(() => import('./node_modules/pdfjs-dist/build/pdf.mjs'));
  const folders = fs.readdirSync(ADV_IMGS_DIR).sort();
  const pdfs = fs.readdirSync(ADV_PDF_DIR);

  let totalUpdated = 0;
  for (let i = 0; i < folders.length; i++) {
    const f = folders[i];
    const normF = f.toLowerCase().replace(/[^a-z0-9]/g, '');
    const matchPdf = pdfs.find(p => p.replace(/\.pdf$/i, '').toLowerCase().replace(/[^a-z0-9]/g, '') === normF);
    if (!matchPdf) {
      console.warn('Skipping (no PDF):', f);
      continue;
    }
    const count = await processFolder(f, matchPdf, pdfjs);
    totalUpdated += count;
    console.log(`[${i + 1}/${folders.length}] ${f}: upgraded ${count} high-res crops`);
  }
  console.log(`\nALL DONE! Upgraded ${totalUpdated} JEE Advanced screenshots to 2.5x retina WebP.`);
}

main().catch(err => {
  console.error(err);
  process.exit(1);
});
