const fs = require('fs');
const fp = 'C:/Users/VICTUS/Ai/RankPulse/src/data/jeeInteractiveQuestions.ts';
let content = fs.readFileSync(fp, 'utf8');
content = content.replaceAll('"difficulty": "Medium"', '"difficulty": "Moderate"');
content = content.replaceAll('"difficulty": "Hard"', '"difficulty": "Tough"');
fs.writeFileSync(fp, content, 'utf8');
console.log('Fixed difficulty enum values in jeeInteractiveQuestions.ts');
