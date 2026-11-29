const fs = require('fs');

let code = fs.readFileSync('generate_neet_mock_set05.cjs', 'utf8');

// Replace all occurrences of 05 with 06 in names, codes and titles
code = code.replace(/SET_05_QUESTIONS/g, 'SET_06_QUESTIONS');
code = code.replace(/neet_set05_data\.cjs/g, 'neet_set06_data.cjs');
code = code.replace(/buildSet05Pdf/g, 'buildSet06Pdf');
code = code.replace(/RP-NEET-05/g, 'RP-NEET-06');
code = code.replace(/Set 05/g, 'Set 06');
code = code.replace(/SET 05/g, 'SET 06');
code = code.replace(/Set-05/g, 'Set-06');
code = code.replace(/SET-05/g, 'SET-06');
code = code.replace(/Practice Set 05/g, 'Practice Set 06');
code = code.replace(/RankPulse_NEET_2026_All_India_Practice_Set_05\.pdf/g, 'RankPulse_NEET_2026_All_India_Practice_Set_06.pdf');

fs.writeFileSync('generate_neet_mock_set06.cjs', code, 'utf8');
console.log('Successfully created generate_neet_mock_set06.cjs');
