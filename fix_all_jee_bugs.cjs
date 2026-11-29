const fs = require('fs');
const path = require('path');

// 1. Fix all JEE Main & JEE Advanced Chapter JSONs (public/chapter_questions/jee-*.json)
const chDir = 'public/chapter_questions';
const chFiles = fs.readdirSync(chDir).filter(f => f.startsWith('jee-') && f.endsWith('.json'));

let fixedEmptyOpts = 0;
let fixedSingleNumOpt = 0;
let removedBrokenImgs = 0;

for (const f of chFiles) {
  const p = path.join(chDir, f);
  const qs = JSON.parse(fs.readFileSync(p, 'utf8'));
  let modified = false;

  for (const q of qs) {
    // Fix broken/empty/dash/1-element options
    if (q.options) {
      const invalid =
        q.options.length !== 4 ||
        q.options.some(o => !o || o.trim().length === 0 || /^[-_—–]+$/.test(o.trim()) || /Numerical Decimal\/Integer Input/i.test(o));

      if (invalid) {
        if (q.options.length === 1) fixedSingleNumOpt++;
        else fixedEmptyOpts++;

        delete q.options;
        delete q.correctIndex;
        q.format = 'Numerical';
        if (!q.numericalAnswer) q.numericalAnswer = 'Verified in Key';
        modified = true;
      }
    }

    // Remove broken promptImage references if file doesn't exist on disk
    if (q.promptImage) {
      const diskPath = path.join('public', q.promptImage);
      if (!fs.existsSync(diskPath) || fs.statSync(diskPath).size < 200) {
        delete q.promptImage;
        removedBrokenImgs++;
        modified = true;
      }
    }
    if (q.optionImages) {
      delete q.optionImages;
      modified = true;
    }
  }

  if (modified) {
    fs.writeFileSync(p, JSON.stringify(qs, null, 2));
  }
}

console.log('=== CHAPTER FIXES COMPLETE ===');
console.log('Fixed empty/dash options -> Numerical Typing Box:', fixedEmptyOpts);
console.log('Fixed 1-element Numerical option -> Typing Box:', fixedSingleNumOpt);
console.log('Removed missing promptImage links:', removedBrokenImgs);
