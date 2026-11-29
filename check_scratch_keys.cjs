const fs = require('fs');

const files = ['scratch_update_neet_2024.cjs', 'scratch_update_neet_2024_re.cjs', 'scratch_update_neet_2025.cjs'];

files.forEach(f => {
  if (fs.existsSync(f)) {
    const content = fs.readFileSync(f, 'utf8');
    console.log('=== ' + f + ' ===');
    const matches = content.match(/['"]paper-[^'"]+['"]\s*:/g);
    if (matches) {
      console.log(matches.map(m => m.replace(/['":\s]/g, '')));
    }
  }
});
