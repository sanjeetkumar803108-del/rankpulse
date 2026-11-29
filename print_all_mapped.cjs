const fs = require('fs');
const mapped = JSON.parse(fs.readFileSync('batch11_mapped_solutions.json', 'utf8'));

mapped.forEach((m, idx) => {
  console.log(`\n========================================`);
  console.log(`Q${m.index}: [${m.id}] [Ans: ${m.ans}]`);
  console.log(`Key: ${m.key}`);
  if (m.solution) {
    console.log(`STEPS:`, m.solution.steps);
    console.log(`NOTE:`, m.solution.note);
    console.log(`TRICK:`, m.solution.trick);
  } else {
    console.log(`NO SOLUTION YET`);
  }
});
