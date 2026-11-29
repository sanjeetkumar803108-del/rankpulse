const fs = require('fs');
const path = require('path');
const zlib = require('zlib');
const { createCanvas, loadImage } = require('@napi-rs/canvas');
const { PDFDocument, rgb, StandardFonts, PDFName } = require('pdf-lib');

const INPUT_DIR = 'C:\\Users\\VICTUS\\Downloads\\neet pyqs';
const OUT_DOWNLOADS_DIR = 'C:\\Users\\VICTUS\\Downloads\\RankPulse_NEET_PYQs';
const OUT_APP_DIR = 'C:\\Users\\VICTUS\\Ai\\RankPulse\\public\\neet_pyqs';

if (!fs.existsSync(OUT_DOWNLOADS_DIR)) fs.mkdirSync(OUT_DOWNLOADS_DIR, { recursive: true });
if (!fs.existsSync(OUT_APP_DIR)) fs.mkdirSync(OUT_APP_DIR, { recursive: true });

// 1. Generate 900x570 100% Transparent Watermark Tile Image (Pure White Clean Background)
function generateRankPulseWatermarkTile() {
  const canvas = createCanvas(900, 570);
  const ctx = canvas.getContext('2d');
  ctx.clearRect(0, 0, 900, 570);
  // Completely transparent tile - removes all background watermark text leaving pure white
  return canvas.toBuffer('image/png');
}

const watermarkPngBuf = generateRankPulseWatermarkTile();
console.log('Generated RankPulse watermark tile PNG:', watermarkPngBuf.length, 'bytes');

function parsePaperMeta(filename) {
  const cleanName = filename.replace('.pdf', '');
  const yearMatch = cleanName.match(/(20\d\d|19\d\d)/);
  const year = yearMatch ? parseInt(yearMatch[1], 10) : 2024;
  const isAipmt = cleanName.startsWith('AIPMT');
  const isReExam =
    cleanName.toLowerCase().includes('re-') ||
    cleanName.toLowerCase().includes('cancelled') ||
    cleanName.toLowerCase().includes('phase 2') ||
    cleanName.toLowerCase().includes('manipur');
  const qCount = year >= 2021 ? 200 : 180;
  const marks = 720;
  const duration =
    year >= 2022
      ? '200 Mins (02:00 PM to 05:20 PM)'
      : '180 Mins (02:00 PM to 05:00 PM)';

  return {
    rawName: filename,
    cleanTitle: cleanName.replace(' Question Paper with Answer Key', ''),
    year,
    isAipmt,
    isReExam,
    qCount,
    marks,
    duration,
  };
}

// Deep Image & Mask Cleaning to remove any embedded watermarks (e.g. NEETCARE.COM, ExamGOAL.COM in diagrams)
async function cleanAllImagesInDoc(doc) {
  let cleanedCount = 0;
  for (const [ref, obj] of doc.context.enumerateIndirectObjects()) {
    if (!obj.dict) continue;
    const type = obj.dict.get(PDFName.of('Type'));
    const subtype = obj.dict.get(PDFName.of('Subtype'));
    if (type?.toString() !== '/XObject' || subtype?.toString() !== '/Image') continue;

    const filter = obj.dict.get(PDFName.of('Filter'));
    const cs = obj.dict.get(PDFName.of('ColorSpace'));
    const bpc = obj.dict.get(PDFName.of('BitsPerComponent'))?.asNumber();
    const width = obj.dict.get(PDFName.of('Width'))?.asNumber();
    const height = obj.dict.get(PDFName.of('Height'))?.asNumber();

    // 0. If image has an SMask (transparency mask), clean the mask directly
    const smaskRef = obj.dict.get(PDFName.of('SMask'));
    if (smaskRef) {
      const smaskObj = doc.context.lookup(smaskRef);
      if (smaskObj && smaskObj.contents) {
        try {
          const smaskBytes = zlib.inflateSync(smaskObj.contents);
          let smaskChanged = false;
          for (let i = 0; i < smaskBytes.length; i++) {
            if (smaskBytes[i] > 0 && smaskBytes[i] < 120) {
              smaskBytes[i] = 0;
              smaskChanged = true;
            }
          }
          if (smaskChanged) {
            const deflatedMask = zlib.deflateSync(smaskBytes);
            smaskObj.contents = deflatedMask;
            smaskObj.dict.set(PDFName.of('Length'), doc.context.flateStream(deflatedMask).dict.get(PDFName.of('Length')));
            cleanedCount++;
          }
        } catch (e) { }
      }
    }

    // 1. SMask / Grayscale Masks: faint watermark in mask is typically between 1 and 100
    if (cs?.toString() === '/DeviceGray' && (bpc === 8 || !bpc)) {
      try {
        const inflated = zlib.inflateSync(obj.contents);
        let changed = false;
        for (let i = 0; i < inflated.length; i++) {
          if (inflated[i] > 0 && inflated[i] < 120) {
            inflated[i] = 0;
            changed = true;
          }
        }
        if (changed) {
          const deflated = zlib.deflateSync(inflated);
          obj.contents = deflated;
          obj.dict.set(PDFName.of('Length'), doc.context.flateStream(deflated).dict.get(PDFName.of('Length')));
          cleanedCount++;
        }
      } catch (e) { }
    }

    // 2. JPEG Images (e.g. diagrams with NEETCARE.COM or other faint watermarks)
    else if (filter?.toString() === '/DCTDecode' && width && width >= 80 && height && height >= 40) {
      try {
        const img = await loadImage(Buffer.from(obj.contents));
        const canvas = createCanvas(img.width, img.height);
        const ctx = canvas.getContext('2d');
        ctx.drawImage(img, 0, 0);
        const imgData = ctx.getImageData(0, 0, img.width, img.height);
        const d = imgData.data;

        let lightPixels = 0;
        const totalPixels = img.width * img.height;
        for (let i = 0; i < d.length; i += 4) {
          if (d[i] > 225 && d[i + 1] > 225 && d[i + 2] > 225) lightPixels++;
        }

        if (lightPixels / totalPixels > 0.25) {
          let modified = false;
          for (let i = 0; i < d.length; i += 4) {
            const r = d[i], g = d[i + 1], b = d[i + 2];
            const lum = 0.299 * r + 0.587 * g + 0.114 * b;
            // Whiten faint colored/gray watermarks
            if (lum > 165 && (r < 252 || g < 252 || b < 252)) {
              d[i] = 255;
              d[i + 1] = 255;
              d[i + 2] = 255;
              modified = true;
            }
          }
          if (modified) {
            ctx.putImageData(imgData, 0, 0);
            const cleanedJpg = canvas.toBuffer('image/jpeg', { quality: 0.95 });
            obj.contents = cleanedJpg;
            obj.dict.set(PDFName.of('Length'), doc.context.flateStream(cleanedJpg).dict.get(PDFName.of('Length')));
            cleanedCount++;
          }
        }
      } catch (e) { }
    }

    // 3. FlateDecode RGB Images (raw raster without SMask)
    else if (filter?.toString() === '/FlateDecode' && width && width >= 80 && height && height >= 40) {
      try {
        const inflated = zlib.inflateSync(obj.contents);
        if (inflated.length === width * height * 3) {
          let lightPixels = 0;
          const totalPixels = width * height;
          for (let i = 0; i < inflated.length; i += 3) {
            if (inflated[i] > 225 && inflated[i + 1] > 225 && inflated[i + 2] > 225) lightPixels++;
          }
          if (lightPixels / totalPixels > 0.25) {
            let modified = false;
            for (let i = 0; i < inflated.length; i += 3) {
              const r = inflated[i], g = inflated[i + 1], b = inflated[i + 2];
              const lum = 0.299 * r + 0.587 * g + 0.114 * b;
              if (lum > 165 && (r < 252 || g < 252 || b < 252)) {
                inflated[i] = 255;
                inflated[i + 1] = 255;
                inflated[i + 2] = 255;
                modified = true;
              }
            }
            if (modified) {
              const deflated = zlib.deflateSync(inflated);
              obj.contents = deflated;
              obj.dict.set(PDFName.of('Length'), doc.context.flateStream(deflated).dict.get(PDFName.of('Length')));
              cleanedCount++;
            }
          }
        }
      } catch (e) { }
    }
  }
  return cleanedCount;
}

async function processPdf(file) {
  const meta = parsePaperMeta(file);
  const inputFilePath = path.join(INPUT_DIR, file);

  const buf = fs.readFileSync(inputFilePath);
  const doc = await PDFDocument.load(buf);

  const fontBold = await doc.embedFont(StandardFonts.HelveticaBold);
  const fontReg = await doc.embedFont(StandardFonts.Helvetica);

  // Embed the new RankPulse watermark image
  const embeddedWatermark = await doc.embedPng(watermarkPngBuf);

  // Replace all background Pattern XObjects across the PDF with RankPulse watermark
  for (const [ref, obj] of doc.context.enumerateIndirectObjects()) {
    if (obj.dict) {
      const type = obj.dict.get(PDFName.of('Type'));
      if (type && type.toString() === '/Pattern') {
        const res = obj.dict.get(PDFName.of('Resources'));
        const resObj = res ? doc.context.lookup(res) : null;
        if (resObj && resObj.get) {
          const xobj = resObj.get(PDFName.of('XObject'));
          const xobjDict = xobj ? doc.context.lookup(xobj) : null;
          if (xobjDict && xobjDict.set) {
            for (let [xk] of xobjDict.entries()) {
              xobjDict.set(xk, embeddedWatermark.ref);
            }
          }
        }
      }
    }
  }

  // Clean all embedded diagram images, figures, and SMasks of any watermarks (NEETCARE.COM, ExamGOAL.COM, etc.)
  await cleanAllImagesInDoc(doc);

  const pageCount = doc.getPageCount();

  // 1. Overlay Header & Footer on all inner content pages
  for (let i = 1; i < pageCount - 1; i++) {
    const page = doc.getPage(i);
    const { width, height } = page.getSize();

    // Top Header Overlay (covers old logo)
    page.drawRectangle({
      x: 0,
      y: height - 60,
      width: width,
      height: 60,
      color: rgb(1, 1, 1),
    });
    page.drawLine({
      start: { x: 25, y: height - 58 },
      end: { x: width - 25, y: height - 58 },
      thickness: 1,
      color: rgb(0.88, 0.90, 0.93),
    });
    page.drawText('RankPulse', {
      x: 25,
      y: height - 42,
      size: 13,
      font: fontBold,
      color: rgb(0.08, 0.38, 0.95),
    });
    page.drawText(`·  ${meta.cleanTitle} Official PYQ Vault`, {
      x: 95,
      y: height - 41,
      size: 9,
      font: fontBold,
      color: rgb(0.2, 0.25, 0.32),
    });
    page.drawText('Official Paper · Verified Answer Key', {
      x: width - 195,
      y: height - 41,
      size: 8.5,
      font: fontReg,
      color: rgb(0.45, 0.52, 0.60),
    });

    // Bottom Footer Overlay (covers old app ad banner & links)
    page.drawRectangle({
      x: 0,
      y: 0,
      width: width,
      height: 75,
      color: rgb(1, 1, 1),
    });
    page.drawLine({
      start: { x: 25, y: 65 },
      end: { x: width - 25, y: 65 },
      thickness: 1,
      color: rgb(0.88, 0.90, 0.93),
    });
    page.drawRectangle({
      x: 25,
      y: 18,
      width: width - 50,
      height: 38,
      color: rgb(0.96, 0.97, 0.99),
      borderColor: rgb(0.88, 0.90, 0.94),
      borderWidth: 0.8,
    });
    page.drawText('RankPulse App', {
      x: 38,
      y: 38,
      size: 9.5,
      font: fontBold,
      color: rgb(0.08, 0.38, 0.95),
    });
    page.drawText(
      '— 20-Year Chapterwise PYQs · 15 Real Live Mocks · 3-Day AI Recovery Sprint',
      {
        x: 108,
        y: 38,
        size: 8.5,
        font: fontReg,
        color: rgb(0.25, 0.30, 0.38),
      }
    );
    page.drawText(
      'Practise online with Digital OMR & 24 Lakh All-India Rank Predictor on www.rankpulse.in',
      {
        x: 38,
        y: 26,
        size: 7.5,
        font: fontReg,
        color: rgb(0.45, 0.52, 0.60),
      }
    );
    page.drawText(`Page ${i} of ${pageCount - 2}`, {
      x: width - 110,
      y: 26,
      size: 8,
      font: fontBold,
      color: rgb(0.45, 0.52, 0.60),
    });

    // 3. Remove all QR codes, 'Open solution' links, and competitor link annotations
    const annots = page.node.Annots();
    if (annots) {
      for (let j = 0; j < annots.size(); j++) {
        const a = doc.context.lookup(annots.get(j));
        if (!a || !a.dict) continue;
        const rect = a.dict.get(PDFName.of('Rect'));
        if (rect && rect.size && rect.size() === 4) {
          const x1 = rect.get(0).asNumber();
          const y1 = rect.get(1).asNumber();
          const x2 = rect.get(2).asNumber();
          const y2 = rect.get(3).asNumber();

          // If annot is on the right side (x1 > 480) and in question area
          if (x1 > 480 && y1 >= 65 && y2 <= height - 55) {
            page.drawRectangle({
              x: x1 - 6,
              y: y1 - 4,
              width: (x2 - x1) + 12,
              height: (y2 - y1) + 8,
              color: rgb(1, 1, 1),
            });
          }
        }
      }
      // Completely delete all link annotations so no competitor URL can ever be clicked
      page.node.delete(PDFName.of('Annots'));
    }
  }

  // 2. Replace Front Cover Page (Index 0)
  doc.removePage(0);
  const cover = doc.insertPage(0, [595, 842]);
  cover.drawRectangle({
    x: 0,
    y: 0,
    width: 595,
    height: 842,
    color: rgb(0.05, 0.07, 0.11),
  });
  cover.drawRectangle({
    x: 45,
    y: 842 - 70,
    width: 60,
    height: 4,
    color: rgb(0.18, 0.52, 0.98),
  });
  cover.drawText('RankPulse', {
    x: 45,
    y: 842 - 115,
    size: 28,
    font: fontBold,
    color: rgb(1, 1, 1),
  });
  cover.drawText('NEET UG 20-YEAR OFFICIAL PYQ ARCHIVE', {
    x: 45,
    y: 842 - 138,
    size: 10,
    font: fontBold,
    color: rgb(0.18, 0.52, 0.98),
  });
  cover.drawText(meta.cleanTitle, {
    x: 45,
    y: 842 - 200,
    size: 24,
    font: fontBold,
    color: rgb(1, 1, 1),
  });
  cover.drawText('Official Question Paper with Complete Verified Answer Key', {
    x: 45,
    y: 842 - 225,
    size: 12,
    font: fontReg,
    color: rgb(0.7, 0.75, 0.82),
  });

  // Specs Cards
  cover.drawRectangle({
    x: 45,
    y: 842 - 330,
    width: 155,
    height: 75,
    color: rgb(0.09, 0.12, 0.18),
    borderColor: rgb(0.16, 0.22, 0.32),
    borderWidth: 1,
  });
  cover.drawText(`${meta.qCount} QUESTIONS`, {
    x: 58,
    y: 842 - 285,
    size: 13,
    font: fontBold,
    color: rgb(1, 1, 1),
  });
  cover.drawText('Official Exam Format', {
    x: 58,
    y: 842 - 305,
    size: 9,
    font: fontReg,
    color: rgb(0.6, 0.65, 0.72),
  });

  cover.drawRectangle({
    x: 215,
    y: 842 - 330,
    width: 155,
    height: 75,
    color: rgb(0.09, 0.12, 0.18),
    borderColor: rgb(0.16, 0.22, 0.32),
    borderWidth: 1,
  });
  cover.drawText(`${meta.marks} MARKS`, {
    x: 228,
    y: 842 - 285,
    size: 13,
    font: fontBold,
    color: rgb(1, 1, 1),
  });
  cover.drawText('+4 / -1 Marking Scheme', {
    x: 228,
    y: 842 - 305,
    size: 9,
    font: fontReg,
    color: rgb(0.6, 0.65, 0.72),
  });

  cover.drawRectangle({
    x: 385,
    y: 842 - 330,
    width: 155,
    height: 75,
    color: rgb(0.09, 0.12, 0.18),
    borderColor: rgb(0.16, 0.22, 0.32),
    borderWidth: 1,
  });
  cover.drawText('TIMED EXAM', {
    x: 398,
    y: 842 - 285,
    size: 13,
    font: fontBold,
    color: rgb(1, 1, 1),
  });
  cover.drawText(meta.duration.split('(')[0].trim(), {
    x: 398,
    y: 842 - 305,
    size: 9,
    font: fontReg,
    color: rgb(0.6, 0.65, 0.72),
  });

  // Breakdown Card
  cover.drawRectangle({
    x: 45,
    y: 842 - 530,
    width: 505,
    height: 165,
    color: rgb(0.09, 0.12, 0.18),
    borderColor: rgb(0.16, 0.22, 0.32),
    borderWidth: 1,
  });
  cover.drawText('SECTION-WISE BLUEPRINT', {
    x: 65,
    y: 842 - 390,
    size: 11,
    font: fontBold,
    color: rgb(0.18, 0.52, 0.98),
  });
  cover.drawText(
    `• Biology (Botany + Zoology): ${meta.qCount === 200 ? '100' : '90'} Questions (360 Marks)`,
    { x: 65, y: 842 - 425, size: 11, font: fontReg, color: rgb(0.9, 0.92, 0.95) }
  );
  cover.drawText(
    `• Chemistry: ${meta.qCount === 200 ? '50' : '45'} Questions (180 Marks)`,
    { x: 65, y: 842 - 455, size: 11, font: fontReg, color: rgb(0.9, 0.92, 0.95) }
  );
  cover.drawText(
    `• Physics: ${meta.qCount === 200 ? '50' : '45'} Questions (180 Marks)`,
    { x: 65, y: 842 - 485, size: 11, font: fontReg, color: rgb(0.9, 0.92, 0.95) }
  );
  cover.drawText('• Official Final Answer Key included at the end of paper', {
    x: 65,
    y: 842 - 515,
    size: 10,
    font: fontBold,
    color: rgb(0.3, 0.85, 0.55),
  });

  // Bottom Notice
  cover.drawText('Published by RankPulse — For Genuine NEET Aspirants', {
    x: 45,
    y: 70,
    size: 9.5,
    font: fontBold,
    color: rgb(0.5, 0.55, 0.62),
  });
  cover.drawText(
    'Visit www.rankpulse.in to solve with instant Digital OMR & 3-Day AI Recovery Roadmap',
    {
      x: 45,
      y: 52,
      size: 8.5,
      font: fontReg,
      color: rgb(0.4, 0.45, 0.52),
    }
  );

  // 3. Remove old advertisement back page
  doc.removePage(doc.getPageCount() - 1);

  const outBytes = await doc.save();
  const outFileName = `RankPulse_${file.replace(/ /g, '_')}`;

  // Save to Downloads folder for owner
  fs.writeFileSync(path.join(OUT_DOWNLOADS_DIR, outFileName), outBytes);
  // Save to App public folder for in-app download
  fs.writeFileSync(path.join(OUT_APP_DIR, outFileName), outBytes);

  return {
    id: `paper-${meta.year}-${file.replace(/[^a-zA-Z0-9]/g, '_')}`,
    fileName: outFileName,
    title: meta.cleanTitle,
    year: meta.year,
    qCount: meta.qCount,
    marks: meta.marks,
    isReExam: meta.isReExam,
    isAipmt: meta.isAipmt,
    url: `/neet_pyqs/${outFileName}`,
    fileSizeBytes: outBytes.length,
    pageCount: doc.getPageCount(),
  };
}

async function main() {
  const allFiles = fs.readdirSync(INPUT_DIR).filter((f) => f.endsWith('.pdf'));
  const targetFiles = allFiles
    .filter((f) => {
      const match = f.match(/(200[7-9]|201[0-9]|202[0-9])/);
      return Boolean(match);
    })
    .sort((a, b) => {
      const ya = parseInt((a.match(/(20\d\d)/) || [0, 0])[1], 10);
      const yb = parseInt((b.match(/(20\d\d)/) || [0, 0])[1], 10);
      return yb - ya;
    });

  console.log(`Processing ${targetFiles.length} 20-Year NEET official papers with RankPulse watermark...`);
  const manifest = [];

  for (let idx = 0; idx < targetFiles.length; idx++) {
    const f = targetFiles[idx];
    const t0 = Date.now();
    try {
      const res = await processPdf(f);
      manifest.push(res);
      console.log(
        `[${idx + 1}/${targetFiles.length}] Rebranded & Replaced Watermark: ${f} -> ${res.fileName} (${Date.now() - t0}ms)`
      );
    } catch (err) {
      console.error(`Error on ${f}:`, err.message);
    }
  }

  // Save manifest into src/data/officialPapers.ts
  const manifestTs = `// Auto-generated 20-Year Official NEET Question Paper Archive
export interface OfficialPaper {
  id: string;
  fileName: string;
  title: string;
  year: number;
  qCount: number;
  marks: number;
  isReExam: boolean;
  isAipmt: boolean;
  url: string;
  fileSizeBytes: number;
  pageCount: number;
}

export const OFFICIAL_NEET_PAPERS: OfficialPaper[] = ${JSON.stringify(manifest, null, 2)};
`;

  fs.writeFileSync(
    'C:\\Users\\VICTUS\\Ai\\RankPulse\\src\\data\\officialPapers.ts',
    manifestTs,
    'utf-8'
  );
  console.log(
    `Done! Rebranded ${manifest.length} PDFs with RankPulse watermark and updated src/data/officialPapers.ts!`
  );
}

main().catch(console.error);
