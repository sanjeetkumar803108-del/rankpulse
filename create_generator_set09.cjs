const fs = require('fs');

let code = fs.readFileSync('generate_neet_mock_set08.cjs', 'utf8');

// Replace all occurrences of 08 with 09
code = code.replace(/SET_08_QUESTIONS/g, 'SET_09_QUESTIONS');
code = code.replace(/neet_set08_data\.cjs/g, 'neet_set09_data.cjs');
code = code.replace(/buildSet08Pdf/g, 'buildSet09Pdf');
code = code.replace(/RP-NEET-08/g, 'RP-NEET-09');
code = code.replace(/Set 08/g, 'Set 09');
code = code.replace(/SET 08/g, 'SET 09');
code = code.replace(/Set-08/g, 'Set-09');
code = code.replace(/SET-08/g, 'SET-09');
code = code.replace(/Practice Set 08/g, 'Practice Set 09');
code = code.replace(/RankPulse_NEET_2026_All_India_Practice_Set_08\.pdf/g, 'RankPulse_NEET_2026_All_India_Practice_Set_09.pdf');

fs.writeFileSync('generate_neet_mock_set09.cjs', code, 'utf8');
console.log('Successfully created generate_neet_mock_set09.cjs');
