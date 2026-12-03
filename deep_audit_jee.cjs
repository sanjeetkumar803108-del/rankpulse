const fs = require('fs');
const path = require('path');

function auditFolder(label, folder, filterFn = () => true) {
  if (!fs.existsSync(folder)) {
    console.log(`[${label}] FOLDER MISSING: ${folder}`);
    return;
  }
  const files = fs.readdirSync(folder).filter(f => f.endsWith('.json') && filterFn(f));
  let totalQs = 0;
  let mcqCount = 0;
  let numCount = 0;
  let emptyPrompts = 0;
  let brokenOpts = 0;
  let dashOpts = 0;
  let missingNumAns = 0;
  let missingImgFile = 0;
  let validImgs = 0;
  let mergedQ = 0;
  let samples = [];

  for (const f of files) {
    const qs = JSON.parse(fs.readFileSync(path.join(folder, f), 'utf8'));
    totalQs += qs.length;
    for (const q of qs) {
      if (q.format === 'Numerical') numCount++;
      else mcqCount++;

      if (!q.prompt || q.prompt.trim().length < 10) {
        emptyPrompts++;
        if (samples.length < 5) samples.push({ f, id: q.id, issue: 'short_prompt', val: q.prompt });
      }
      if (/\bQ\d+\.\s*(?:\[|MCQ)/i.test(q.prompt || '')) {
        mergedQ++;
        if (samples.length < 5) samples.push({ f, id: q.id, issue: 'merged_prompt', val: q.prompt.slice(0, 80) });
      }
      if (q.options && q.options.length > 0) {
        if (q.options.length !== 4 || q.options.some(o => !o || !o.trim())) {
          brokenOpts++;
          if (samples.length < 5) samples.push({ f, id: q.id, issue: 'broken_opts', val: q.options });
        }
        if (q.options.some(o => /^[-_—–]+$/.test(o.trim()))) {
          dashOpts++;
        }
        if (q.options.some(o => /JEE\s*(?:Main|Advanced)\s*(?:19|20)\d\d/i.test(o))) {
          mergedQ++;
          if (samples.length < 5) samples.push({ f, id: q.id, issue: 'leaked_opt', val: q.options[3]?.slice(0, 80) });
        }
      } else {
        if (!q.numericalAnswer || String(q.numericalAnswer).trim() === '') {
          missingNumAns++;
        }
      }
      if (q.promptImage) {
        const disk = path.join('public', q.promptImage);
        if (!fs.existsSync(disk) || fs.statSync(disk).size < 200) {
          missingImgFile++;
          if (samples.length < 5) samples.push({ f, id: q.id, issue: 'missing_img', val: q.promptImage });
        } else {
          validImgs++;
        }
      }
    }
  }

  console.log(`\n=== ${label} ===`);
  console.log(`Files: ${files.length} | Total Qs: ${totalQs} (MCQ: ${mcqCount}, Numerical/Typing: ${numCount})`);
  console.log(`Valid promptImages: ${validImgs} | Missing/Broken Imgs: ${missingImgFile}`);
  console.log(`Empty Prompts: ${emptyPrompts} | Merged/Leaked Qs: ${mergedQ} | Broken Opts: ${brokenOpts} | Dash Opts: ${dashOpts} | Missing NumAns: ${missingNumAns}`);
  if (samples.length > 0) console.log('Samples:', samples);
}

auditFolder('JEE MAIN OFFICIAL PAPERS (173)', 'public/jee_main_pyqs_json');
auditFolder('JEE ADV OFFICIAL PAPERS', 'public/jee_adv_pyqs_json');
auditFolder('JEE MAIN CHAPTERS (54)', 'public/chapter_questions', f => f.startsWith('jee-') && !f.startsWith('jee-adv-'));
auditFolder('JEE ADV CHAPTERS (54)', 'public/chapter_questions', f => f.startsWith('jee-adv-'));
