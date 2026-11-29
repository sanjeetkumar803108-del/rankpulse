const fs = require('fs');
const mapped = JSON.parse(fs.readFileSync('batch11_mapped_solutions.json', 'utf8'));
mapped.forEach(m => {
  if (!m.solution) {
    console.log(`Missing: Q${m.index} [${m.id}] [Ans: ${m.ans}] key: ${m.key}`);
  }
});
