const http = require('http');
const fs = require('fs');
const path = require('path');
const { spawn } = require('child_process');

const PDF_DIR = 'C:\\Users\\VICTUS\\Downloads\\jee advanced pyqs';
const JSON_DIR = path.join(__dirname, 'public', 'jee_adv_pyqs_json');
const IMG_OUT_ROOT = path.join(__dirname, 'public', 'jee_adv_pyqs_imgs');
const EDGE_EXE = 'C:\\Program Files (x86)\\Microsoft\\Edge\\Application\\msedge.exe';
const PORT = 5180;

if (!fs.existsSync(IMG_OUT_ROOT)) fs.mkdirSync(IMG_OUT_ROOT, { recursive: true });

const papersTs = fs.readFileSync('src/data/jeeAdvancedPapers.ts', 'utf8');
const allPapers = [...papersTs.matchAll(/\{\s*"id":\s*"([^"]+)",\s*"title":\s*"([^"]+)",\s*"year":\s*(\d+),[\s\S]*?"qCount":\s*(\d+),[\s\S]*?"fileName":\s*"([^"]+)"/g)].map(m => ({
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

const targetPapers = allPapers.map(p => {
  const jsonPath = path.join(JSON_DIR, `${p.id}.json`);
  if (!fs.existsSync(jsonPath)) return null;
  const qs = JSON.parse(fs.readFileSync(jsonPath, 'utf8'));
  const visualNums = [];
  const hasOptsMap = {};
  for (let i = 0; i < qs.length; i++) {
    const q = qs[i];
    if (needsVisual(q)) {
      const m = q.id.match(/-q(\d+)$/);
      if (m) {
        const qNum = parseInt(m[1], 10);
        visualNums.push(qNum);
        hasOptsMap[qNum] = Boolean(q.options && q.options.length === 4);
      }
    }
  }
  if (visualNums.length === 0) return null;
  return { id: p.id, fileName: p.fileName, visualNums, hasOptsMap };
}).filter(Boolean);

console.log(`Queued ${targetPapers.length} JEE Advanced papers with visual questions.`);

const runnerHtml = `<!DOCTYPE html>
<html>
<head><meta charset="utf-8"><title>JEE Adv PDF Cropper</title></head>
<body>
<script type="module">
import * as pdfjsLib from '/pdfjs/pdf.mjs';
pdfjsLib.GlobalWorkerOptions.workerSrc = '/pdfjs/pdf.worker.mjs';

function trimWhiteSpace(srcCanvas, padding = 10) {
  const ctx = srcCanvas.getContext('2d', { willReadFrequently: true });
  const w = srcCanvas.width;
  const h = srcCanvas.height;
  const data = ctx.getImageData(0, 0, w, h).data;
  let top = 0, bottom = h - 1;
  const isBlank = (y) => {
    const rowStart = y * w * 4;
    for (let x = 0; x < w; x += 4) {
      const idx = rowStart + x * 4;
      if (data[idx] < 245 || data[idx + 1] < 245 || data[idx + 2] < 245) return false;
    }
    return true;
  };
  while (top < h - 1 && isBlank(top)) top++;
  while (bottom > top && isBlank(bottom)) bottom--;
  top = Math.max(0, top - padding);
  bottom = Math.min(h - 1, bottom + padding);
  const outH = Math.max(24, bottom - top + 1);
  const out = document.createElement('canvas');
  out.width = w;
  out.height = outH;
  const oCtx = out.getContext('2d');
  oCtx.fillStyle = '#ffffff';
  oCtx.fillRect(0, 0, w, outH);
  oCtx.drawImage(srcCanvas, 0, top, w, outH, 0, 0, w, outH);
  return out;
}

async function run() {
  const tasks = await (await fetch('/tasks')).json();
  for (let t = 0; t < tasks.length; t++) {
    const task = tasks[t];
    const visualSet = new Set(task.visualNums);
    const pdfData = new Uint8Array(await (await fetch('/pdf?file=' + encodeURIComponent(task.fileName))).arrayBuffer());
    const doc = await pdfjsLib.getDocument({ data: pdfData, verbosity: 0 }).promise;
    const scale = 1.6;
    const savedMap = {};
    let seqOffset = 0;

    for (let p = 1; p <= doc.numPages; p++) {
      const page = await doc.getPage(p);
      const content = await page.getTextContent();

      const qItems = content.items
        .filter(it => /^Q\\.?\\s*(\\d+)\\.?$/.test(it.str.trim()) && it.transform[4] < 110)
        .map(it => {
          const m = it.str.trim().match(/^Q\\.?\\s*(\\d+)\\.?$/);
          return { qNum: parseInt(m[1], 10), y: it.transform[5] };
        })
        .sort((a, b) => b.y - a.y);

      if (qItems.length === 0) continue;

      const optAItems = content.items
        .filter(it => /^\\(A\\)$/.test(it.str.trim()) && it.transform[4] < 120)
        .map(it => it.transform[5]);

      let hasTargetOnPage = false;
      for (let i = 0; i < qItems.length; i++) {
        const seq = seqOffset + i + 1;
        if (visualSet.has(seq) || visualSet.has(qItems[i].qNum)) {
          hasTargetOnPage = true;
          break;
        }
      }

      if (!hasTargetOnPage) {
        seqOffset += qItems.length;
        continue;
      }

      const viewport = page.getViewport({ scale });
      const pageHeightPdf = viewport.height / scale;
      const canvas = document.createElement('canvas');
      canvas.width = Math.ceil(viewport.width);
      canvas.height = Math.ceil(viewport.height);
      const ctx = canvas.getContext('2d', { willReadFrequently: true });
      ctx.fillStyle = '#ffffff';
      ctx.fillRect(0, 0, canvas.width, canvas.height);
      await page.render({ canvasContext: ctx, viewport }).promise;

      for (let i = 0; i < qItems.length; i++) {
        const qi = qItems[i];
        const seq = seqOffset + i + 1;
        const targetKey = visualSet.has(seq) ? seq : visualSet.has(qi.qNum) ? qi.qNum : null;
        if (!targetKey) continue;

        const qTopPdf = qi.y + 15;
        const nextQPdf = i + 1 < qItems.length ? qItems[i + 1].y + 12 : 55;
        let qBotPdf = nextQPdf;
        if (task.hasOptsMap[targetKey]) {
          const optAInBand = optAItems.find(oy => oy < qi.y && oy > nextQPdf);
          if (optAInBand) qBotPdf = optAInBand + 13;
        }
        if (qTopPdf - qBotPdf < 18) qBotPdf = nextQPdf;
        if (qTopPdf - qBotPdf < 18) continue;

        const topPx = Math.max(0, Math.floor((pageHeightPdf - qTopPdf) * scale));
        const botPx = Math.min(canvas.height, Math.ceil((pageHeightPdf - qBotPdf) * scale));
        const cropH = botPx - topPx;
        if (cropH < 24) continue;

        const cropW = canvas.width - 36;
        const rawCrop = document.createElement('canvas');
        rawCrop.width = cropW;
        rawCrop.height = cropH;
        const rCtx = rawCrop.getContext('2d', { willReadFrequently: true });
        rCtx.fillStyle = '#ffffff';
        rCtx.fillRect(0, 0, cropW, cropH);
        rCtx.drawImage(canvas, 18, topPx, cropW, cropH, 0, 0, cropW, cropH);

        const finalCrop = trimWhiteSpace(rawCrop, 10);
        savedMap[targetKey] = finalCrop.toDataURL('image/png');
      }

      seqOffset += qItems.length;
    }

    await fetch('/save', {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify({ paperId: task.id, images: savedMap })
    });
  }
  await fetch('/done');
}
run().catch(async (err) => {
  await fetch('/error', { method: 'POST', body: String(err && err.stack || err) });
});
</script>
</body>
</html>`;

let totalImages = 0;
let papersDone = 0;
let edgeProc = null;

const server = http.createServer((req, res) => {
  const urlObj = new URL(req.url, `http://localhost:${PORT}`);
  if (urlObj.pathname === '/runner.html') {
    res.writeHead(200, { 'Content-Type': 'text/html' });
    res.end(runnerHtml);
  } else if (urlObj.pathname === '/pdfjs/pdf.mjs') {
    res.writeHead(200, { 'Content-Type': 'application/javascript' });
    res.end(fs.readFileSync(path.join(__dirname, 'node_modules/pdfjs-dist/legacy/build/pdf.mjs')));
  } else if (urlObj.pathname === '/pdfjs/pdf.worker.mjs') {
    res.writeHead(200, { 'Content-Type': 'application/javascript' });
    res.end(fs.readFileSync(path.join(__dirname, 'node_modules/pdfjs-dist/legacy/build/pdf.worker.mjs')));
  } else if (urlObj.pathname === '/tasks') {
    res.writeHead(200, { 'Content-Type': 'application/json' });
    res.end(JSON.stringify(targetPapers));
  } else if (urlObj.pathname === '/pdf') {
    const file = urlObj.searchParams.get('file');
    res.writeHead(200, { 'Content-Type': 'application/pdf' });
    fs.createReadStream(path.join(PDF_DIR, file)).pipe(res);
  } else if (urlObj.pathname === '/save' && req.method === 'POST') {
    let body = '';
    req.on('data', chunk => { body += chunk; });
    req.on('end', () => {
      const { paperId, images } = JSON.parse(body);
      const jsonPath = path.join(JSON_DIR, `${paperId}.json`);
      const qs = JSON.parse(fs.readFileSync(jsonPath, 'utf8'));
      const paperImgDir = path.join(IMG_OUT_ROOT, paperId);
      const keys = Object.keys(images);
      if (keys.length > 0 && !fs.existsSync(paperImgDir)) {
        fs.mkdirSync(paperImgDir, { recursive: true });
      }
      for (const qNumStr of keys) {
        const qNum = parseInt(qNumStr, 10);
        const base64 = images[qNumStr].replace(/^data:image\/png;base64,/, '');
        const imgFile = `q${String(qNum).padStart(3, '0')}_prompt.png`;
        fs.writeFileSync(path.join(paperImgDir, imgFile), Buffer.from(base64, 'base64'));
        const qObj = qs.find(q => q.id.endsWith(`-q${qNum}`));
        if (qObj) qObj.promptImage = `/jee_adv_pyqs_imgs/${paperId}/${imgFile}`;
      }
      fs.writeFileSync(jsonPath, JSON.stringify(qs, null, 2));
      totalImages += keys.length;
      papersDone++;
      console.log(`Saved ${papersDone}/${targetPapers.length} (${paperId}): +${keys.length} screenshots (total: ${totalImages})`);
      res.writeHead(200);
      res.end('ok');
    });
  } else if (urlObj.pathname === '/done') {
    res.writeHead(200);
    res.end('done');
    console.log(`\nFINISHED: Attached ${totalImages} screenshots across ${papersDone} JEE Advanced papers!`);
    if (edgeProc) edgeProc.kill();
    server.close();
    process.exit(0);
  } else if (urlObj.pathname === '/error') {
    let body = '';
    req.on('data', c => { body += c; });
    req.on('end', () => {
      console.error('Browser error:', body);
      res.writeHead(200);
      res.end('err');
      if (edgeProc) edgeProc.kill();
      server.close();
      process.exit(1);
    });
  } else {
    res.writeHead(404);
    res.end('not found');
  }
});

server.listen(PORT, () => {
  console.log(`Server listening on ${PORT}, launching headless Edge...`);
  const tmpProfile = path.join(process.env.TEMP || 'C:\\Windows\\Temp', 'edge_adv_cropper_' + Date.now());
  edgeProc = spawn(EDGE_EXE, [
    '--headless=new',
    '--disable-gpu',
    '--no-sandbox',
    `--user-data-dir=${tmpProfile}`,
    `http://localhost:${PORT}/runner.html`
  ], { stdio: 'ignore' });
});
