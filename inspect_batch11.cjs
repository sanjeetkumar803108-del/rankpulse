const fs = require('fs');
const data = JSON.parse(fs.readFileSync('batch11_raw_extracted.json', 'utf-8'));

data.forEach((item, i) => {
  console.log(`\n========================================`);
  console.log(`Q${i+1} [Key: ${item.key}] [ID: ${item.id}] [Ans: ${item.ans}]`);
  if (item.q) {
    console.log(`Question: ${item.q.question || item.q.prompt}`);
    console.log(`Options:`, item.q.options);
    if (item.q.image) console.log(`Image: ${item.q.image}`);
    if (item.q.explanation) console.log(`Existing Explanation: ${item.q.explanation}`);
  } else {
    console.log(`NOT FOUND`);
  }
});
