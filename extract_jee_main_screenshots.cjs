const fs = require('fs');
const path = require('path');
const { createCanvas, Path2D, DOMMatrix, ImageData } = require('@napi-rs/canvas');

global.Path2D = Path2D;
global.DOMMatrix = DOMMatrix;
global.ImageData = ImageData;

const PDF_DIR = 'C:\\Users\\VICTUS\\Downloads\\jee pyqs';
const JSON_DIR = path.join(__dirname, 'public', 'jee_main_pyqs_json');
const IMG_OUT_ROOT = path.join(__dirname, 'public', 'jee_main_pyqs_imgs');
if (!fs.existsSync(IMG_OUT_ROOT)) fs.mkdirSync(IMG_OUT_ROOT, { recursive: true });

const papersTs = fs.readFileSync('src/data/jeeMainPapers.ts', 'utf8');
const paperEntries = [...papersTs.matchAll(/\{\s*"id":\s*"([^"]+)",\s*"title":\s*"([^"]+)",\s*"year":\s*(\d+),[\s\S]*?"qCount":\s*(\d+),[\s\S]*?"fileName":\s*"([^"]+)"/g)].map(m => ({
  id: m[1],
  title: m[2],
  year: parseInt(m[3], 10),
  qCount: parseInt(m[4], 10),
  fileName: m[5],
}));

const VISUAL_REGEX = /figure|diagram|graph|circuit|table|match\s+list|list\s*-?\s*i|column\s*-?\s*i|as\s+shown|shown\s+below|given\s+below|following\s+reactions?|structure|compound|identify\s+[a-z]\b|product\s+[a-z]\b|major\s+product|reagent|plot|curve|logic\s+gate|truth\s+table|represented\s+by|correct\s+order\s+of|in\s+the\s+given/i;

function needsVisual(q) {
  if (!q) return false;
  if (VISUAL_REGEX.test(q.prompt || '')) return true;
  if (q.format === 'Numerical' && (!q.options || q.options.length === 0) && /given|shown|below|above|following/i.test(q.prompt || '')) return true;
  return false;
}

/**
 * Trim excess pure-white rows from top and bottom of a cropped canvas
 */
function trimWhiteSpace(srcCanvas, padding = 10) {
  const ctx = srcCanvas.getContext('2d');
  const w = srcCanvas.width;
  const h = srcCanvas.height;
  const data = ctx.getImageData(0, 0, w, h).data;

  let top = 0;
  let bottom = h - 1;

  const isRowBlank = (y) => {
    const rowStart = y * w * 4;
    for (let x = 0; x < w; x += 4) {
      const idx = rowStart + x * 4;
      if (data[idx] < 245 || data[idx + 1] < 245 || data[idx + 2] < 245) {
        return false;
      }
    }
    return true;
  };

  while (top < h - 1 && isRowBlank(top)) top++;
  while (bottom > top && isRowBlank(bottom)) bottom--;

  top = Math.max(0, top - padding);
  bottom = Math.min(h - 1, bottom + padding);
  const outH = Math.max(24, bottom - top + 1);

  const outCanvas = createCanvas(w, outH);
  const outCtx = outCanvas.getContext('2d');
  outCtx.fillStyle = '#ffffff';
  outCtx.fillRect(0, 0, w, outH);
  outCtx.drawImage(srcCanvas, 0, top, w, outH, 0, 0, w, outH);
  return outCanvas;
}

async function processPaper(pdfjs, paper, onlyTest = false) {
  const jsonPath = path.join(JSON_DIR, `${paper.id}.json`);
  const pdfPath = path.join(PDF_DIR, paper.fileName);
  console.log('Checking:', paper.id, fs.existsSync(jsonPath), fs.existsSync(pdfPath));
  if (!fs.existsSync(jsonPath) || !fs.existsSync(pdfPath)) return 0;

  const qs = JSON.parse(fs.readFileSync(jsonPath, 'utf8'));
  const qMap = new Map();
  for (const q of qs) {
    const m = q.id.match(/-q(\d+)$/);
    if (m) qMap.set(parseInt(m[1], 10), q);
  }

  // Quick check: does any question in this paper need visual?
  const anyVisual = qs.some(q => needsVisual(q));
  if (!anyVisual && !onlyTest) return 0;

  const data = new Uint8Array(fs.readFileSync(pdfPath));
  const doc = await pdfjs.getDocument({ data, verbosity: 0 }).promise;
  const scale = 1.65;
  let croppedCount = 0;

  const paperImgDir = path.join(IMG_OUT_ROOT, paper.id);

  for (let p = 1; p <= doc.numPages; p++) {
    const page = await doc.getPage(p);
    const content = await page.getTextContent();
    const viewport = page.getViewport({ scale });
    const pageHeightPdf = viewport.height / scale;

    // Stop if this page is just ANSWER KEYS
    const pageStr = content.items.map(i => i.str).join(' ');
    if (/ANSWER KEYS/i.test(pageStr) && !/\bQ\d+\./.test(pageStr)) continue;

    // Locate Q1., Q2., ... items on left margin
    const qItems = content.items
      .filter(it => /^Q(\d+)\./.test(it.str.trim()) && it.transform[4] < 95)
      .map(it => {
        const m = it.str.trim().match(/^Q(\d+)\./);
        return { qNum: parseInt(m[1], 10), y: it.transform[5] };
      })
      .sort((a, b) => b.y - a.y);

    if (qItems.length === 0) continue;

    // Check which questions on this page need screenshots
    const targetsOnPage = qItems.filter(qi => needsVisual(qMap.get(qi.qNum)));
    if (targetsOnPage.length === 0) continue;

    // Also locate "(1)" option markers to crop above options when options are clean text
    const opt1Items = content.items
      .filter(it => /^\(1\)$/.test(it.str.trim()) && it.transform[4] < 120)
      .map(it => it.transform[5]);

    const akItem = content.items.find(it => /ANSWER KEYS/i.test(it.str));
    const akY = akItem ? akItem.transform[5] : 55;

    // Render page once
    const canvas = createCanvas(Math.ceil(viewport.width), Math.ceil(viewport.height));
    const ctx = canvas.getContext('2d');
    ctx.fillStyle = '#ffffff';
    ctx.fillRect(0, 0, canvas.width, canvas.height);
    await page.render({ canvasContext: ctx, viewport }).promise;

    if (!fs.existsSync(paperImgDir)) fs.mkdirSync(paperImgDir, { recursive: true });

    for (let i = 0; i < qItems.length; i++) {
      const qi = qItems[i];
      const qObj = qMap.get(qi.qNum);
      if (!needsVisual(qObj)) continue;

      const qTopPdf = qi.y + 15;
      const nextQPdf = i + 1 < qItems.length ? qItems[i + 1].y + 12 : Math.max(58, akY + 12);

      // If qObj has 4 clean text options, try stopping above "(1)" so options stay crisp native buttons
      let qBotPdf = nextQPdf;
      if (qObj.options && qObj.options.length === 4) {
        const opt1InBand = opt1Items.find(oy => oy < qi.y && oy > nextQPdf);
        if (opt1InBand) {
          qBotPdf = opt1InBand + 13;
        }
      }

      if (qTopPdf - qBotPdf < 18) qBotPdf = nextQPdf;
      if (qTopPdf - qBotPdf < 18) continue;

      const topPx = Math.max(0, Math.floor((pageHeightPdf - qTopPdf) * scale));
      const botPx = Math.min(canvas.height, Math.ceil((pageHeightPdf - qBotPdf) * scale));
      const cropH = botPx - topPx;
      if (cropH < 24) continue;

      const cropW = canvas.width - 36;
      const rawCrop = createCanvas(cropW, cropH);
      const rCtx = rawCrop.getContext('2d');
      rCtx.fillStyle = '#ffffff';
      rCtx.fillRect(0, 0, cropW, cropH);
      rCtx.drawImage(canvas, 18, topPx, cropW, cropH, 0, 0, cropW, cropH);

      const finalCrop = trimWhiteSpace(rawCrop, 10);
      const imgFile = `q${String(qi.qNum).padStart(3, '0')}_prompt.png`;
      fs.writeFileSync(path.join(paperImgDir, imgFile), finalCrop.toBuffer('image/png'));

      qObj.promptImage = `/jee_main_pyqs_imgs/${paper.id}/${imgFile}`;
      croppedCount++;
    }
  }

  if (croppedCount > 0) {
    fs.writeFileSync(jsonPath, JSON.stringify(qs, null, 2));
  }
  return croppedCount;
}

async function run() {
  console.log('Loading pdfjs...');
  const pdfjs = await import('pdfjs-dist/legacy/build/pdf.mjs');
  const limitArg = process.argv.includes('--test') ? 3 : paperEntries.length;
  console.log('Entries:', paperEntries.length, 'Limit:', limitArg);
  let totalCropped = 0;

  for (let i = 0; i < limitArg; i++) {
    const paper = paperEntries[i];
    const count = await processPaper(pdfjs, paper);
    totalCropped += count;
    if ((i + 1) % 20 === 0 || limitArg <= 5) {
      console.log(`Processed ${i + 1}/${limitArg} (${paper.id}): ${count} visual screenshots (total: ${totalCropped})`);
    }
  }

  console.log(`\nFINISHED: Attached ${totalCropped} visual screenshots across ${limitArg} JEE Main papers!`);
}

run().catch(err => {
  console.error(err);
  process.exit(1);
});
