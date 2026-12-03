const fs = require('fs');

let code = fs.readFileSync('generate_neet_mock_set06.cjs', 'utf8');

// Replace all occurrences of 06 with 07 in names, codes and titles
code = code.replace(/SET_06_QUESTIONS/g, 'SET_07_QUESTIONS');
code = code.replace(/neet_set06_data\.cjs/g, 'neet_set07_data.cjs');
code = code.replace(/buildSet06Pdf/g, 'buildSet07Pdf');
code = code.replace(/RP-NEET-06/g, 'RP-NEET-07');
code = code.replace(/Set 06/g, 'Set 07');
code = code.replace(/SET 06/g, 'SET 07');
code = code.replace(/Set-06/g, 'Set-07');
code = code.replace(/SET-06/g, 'SET-07');
code = code.replace(/Practice Set 06/g, 'Practice Set 07');
code = code.replace(/RankPulse_NEET_2026_All_India_Practice_Set_06\.pdf/g, 'RankPulse_NEET_2026_All_India_Practice_Set_07.pdf');

fs.writeFileSync('generate_neet_mock_set07.cjs', code, 'utf8');
console.log('Successfully created generate_neet_mock_set07.cjs');
