const fs = require('fs');
const path = require('path');
const zlib = require('zlib');
const { PDFDocument, PDFName, PDFNumber, PDFDict } = require('C:/Users/VICTUS/Ai/RankPulse/node_modules/pdf-lib');

const DIR = 'C:/Users/VICTUS/Downloads/jee pyqs';

async function cleanPdf(filePath) {
  const origBuf = fs.readFileSync(filePath);
  const origSize = origBuf.length;

  const doc = await PDFDocument.load(origBuf, { ignoreEncryption: true });
  const pageCount = doc.getPageCount();

  let totalEmptiedXObjs = 0;
  let totalModifiedStreams = 0;
  let neededCleaning = false;

  for (let i = 0; i < pageCount; i++) {
    const page = doc.getPage(i);
    const res = page.node.Resources();
    if (!res) continue;

    const watermarkGsNames = new Set();
    const watermarkXObjNames = new Set();

    // 1. Scan and zero out low-alpha ExtGState
    const extDict = res.lookup(PDFName.of('ExtGState'));
    if (extDict instanceof PDFDict) {
      for (const k of extDict.keys()) {
        const gs = extDict.lookup(k);
        if (gs instanceof PDFDict) {
          const ca = gs.get(PDFName.of('ca'));
          const CA = gs.get(PDFName.of('CA'));
          const caVal = parseFloat(ca?.toString() || '1');
          const CAVal = parseFloat(CA?.toString() || '1');
          if ((caVal > 0 && caVal <= 0.15) || (CAVal > 0 && CAVal <= 0.15)) {
            neededCleaning = true;
            watermarkGsNames.add(k.toString().replace(/^\//, ''));
            gs.set(PDFName.of('ca'), PDFNumber.of(0));
            gs.set(PDFName.of('CA'), PDFNumber.of(0));
          }
        }
      }
    }

    // 2. Scan and empty watermark Form XObjects
    const xoDict = res.lookup(PDFName.of('XObject'));
    if (xoDict instanceof PDFDict) {
      for (const k of xoDict.keys()) {
        const xo = xoDict.lookup(k);
        if (xo && xo.contents) {
          let text = '';
          try {
            text = zlib.inflateSync(xo.contents).toString('latin1');
          } catch (e) {
            text = xo.contents.toString('latin1');
          }
          if (
            text.includes('0.082') ||
            text.includes('.0824') ||
            text.includes('mathongo') ||
            text.includes('marks.app') ||
            text.includes('links.mathongo') ||
            text.includes('Most Relevant Test Series')
          ) {
            neededCleaning = true;
            watermarkXObjNames.add(k.toString().replace(/^\//, ''));
            xo.dict.delete(PDFName.of('Filter'));
            xo.contents = Buffer.from('q Q\n');
            xo.dict.set(PDFName.of('Length'), PDFNumber.of(4));
            totalEmptiedXObjs++;
          }
        }
      }
    }

    // 3. Clean page Contents stream
    const contentsRef = page.node.get(PDFName.of('Contents'));
    if (contentsRef) {
      const contentsObj = doc.context.lookup(contentsRef);
      if (contentsObj && contentsObj.contents) {
        let decomp;
        let wasCompressed = true;
        try {
          decomp = zlib.inflateSync(contentsObj.contents).toString('latin1');
        } catch (e) {
          decomp = contentsObj.contents.toString('latin1');
          wasCompressed = false;
        }

        let cleaned = decomp;
        // Generic watermark invocation
        cleaned = cleaned.replace(/\/(?:GS\d+|G\d+)\s+gs(?:\s+EMC)?\s*\/(?:Fm\d+|X\d+)\s+Do/g, '');
        // Named watermark objects
        for (const xoName of watermarkXObjNames) {
          const reg = new RegExp(`/[a-zA-Z0-9_-]+\\s+gs(?:\\s+EMC)?\\s*/${xoName}\\s+Do`, 'g');
          cleaned = cleaned.replace(reg, '');
        }

        if (cleaned !== decomp) {
          neededCleaning = true;
          totalModifiedStreams++;
          if (wasCompressed) {
            const comp = zlib.deflateSync(Buffer.from(cleaned, 'latin1'));
            contentsObj.contents = comp;
            contentsObj.dict.set(PDFName.of('Length'), PDFNumber.of(comp.length));
          } else {
            contentsObj.contents = Buffer.from(cleaned, 'latin1');
            contentsObj.dict.set(PDFName.of('Length'), PDFNumber.of(contentsObj.contents.length));
          }
        }
      }
    }
  }

  if (!neededCleaning) {
    return { alreadyClean: true, origSize, newSize: origSize };
  }

  const cleanedBytes = await doc.save();
  if (cleanedBytes.length < 5000) {
    throw new Error(`Output file unexpectedly small: ${cleanedBytes.length} bytes`);
  }

  fs.writeFileSync(filePath, cleanedBytes);

  return {
    alreadyClean: false,
    origSize,
    newSize: cleanedBytes.length,
    pages: pageCount,
    emptiedXObjs: totalEmptiedXObjs,
    modifiedStreams: totalModifiedStreams
  };
}

async function run() {
  const files = fs.readdirSync(DIR).filter(f => f.endsWith('.pdf'));
  console.log(`Checking / cleaning ${files.length} JEE Main PYQ PDFs in ${DIR}...`);

  let alreadyCleanCount = 0;
  let newlyCleanedCount = 0;
  let errorCount = 0;

  for (let i = 0; i < files.length; i++) {
    const fn = files[i];
    const fp = path.join(DIR, fn);
    try {
      const stats = await cleanPdf(fp);
      if (stats.alreadyClean) {
        alreadyCleanCount++;
      } else {
        newlyCleanedCount++;
        console.log(`[CLEANED] ${fn} (${(stats.origSize / 1024 / 1024).toFixed(2)}MB -> ${(stats.newSize / 1024 / 1024).toFixed(2)}MB)`);
      }
    } catch (err) {
      errorCount++;
      console.error(`[ERROR] Failed on "${fn}":`, err.message);
    }
  }

  console.log('\n========================================');
  console.log(`Summary: Already clean: ${alreadyCleanCount}, Newly cleaned: ${newlyCleanedCount}, Errors: ${errorCount}`);
  console.log('========================================');
}

run().catch(console.error);
