const fs = require('fs');

let code = fs.readFileSync('generate_neet_mock_set07.cjs', 'utf8');

// Replace all occurrences of 07 with 08
code = code.replace(/SET_07_QUESTIONS/g, 'SET_08_QUESTIONS');
code = code.replace(/neet_set07_data\.cjs/g, 'neet_set08_data.cjs');
code = code.replace(/buildSet07Pdf/g, 'buildSet08Pdf');
code = code.replace(/RP-NEET-07/g, 'RP-NEET-08');
code = code.replace(/Set 07/g, 'Set 08');
code = code.replace(/SET 07/g, 'SET 08');
code = code.replace(/Set-07/g, 'Set-08');
code = code.replace(/SET-07/g, 'SET-08');
code = code.replace(/Practice Set 07/g, 'Practice Set 08');
code = code.replace(/RankPulse_NEET_2026_All_India_Practice_Set_07\.pdf/g, 'RankPulse_NEET_2026_All_India_Practice_Set_08.pdf');

// Ensure answer display is uniformly A, B, C, D
code = code.replace(/const ans = SET_08_QUESTIONS\[qIndex\]\.correctAnswer;/g, `const rawAns = SET_08_QUESTIONS[qIndex].correctAnswer;
        const ans = ({'1':'A','2':'B','3':'C','4':'D'})[rawAns] || rawAns;`);

code = code.replace(/`Q\.\${qNum} \[Answer: Option \(\${q\.correctAnswer}\)\]`/g, `\`Q.\${qNum} [Answer: Option (\${({'1':'A','2':'B','3':'C','4':'D'})[q.correctAnswer] || q.correctAnswer})] \``);

fs.writeFileSync('generate_neet_mock_set08.cjs', code, 'utf8');
console.log('Successfully created generate_neet_mock_set08.cjs');
