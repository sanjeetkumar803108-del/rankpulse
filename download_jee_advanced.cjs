const fs = require('fs');
const path = require('path');
const https = require('https');

const OUT_DIR = 'C:\\Users\\VICTUS\\Downloads\\jee advanced pyqs';
if (!fs.existsSync(OUT_DIR)) {
  fs.mkdirSync(OUT_DIR, { recursive: true });
}

const PAPERS = [
  // 2007
  { title: "JEE Advanced 2007 Paper 1", url: "https://jeeadv.ac.in/past_qps/2007_1.pdf" },
  { title: "JEE Advanced 2007 Paper 2", url: "https://jeeadv.ac.in/past_qps/2007_2.pdf" },

  // 2008
  { title: "JEE Advanced 2008 Paper 1", url: "https://jeeadv.ac.in/past_qps/2008_1.pdf" },
  { title: "JEE Advanced 2008 Paper 2", url: "https://jeeadv.ac.in/past_qps/2008_2.pdf" },

  // 2009
  { title: "JEE Advanced 2009 Paper 1", url: "https://jeeadv.ac.in/past_qps/2009_1.pdf" },
  { title: "JEE Advanced 2009 Paper 2", url: "https://jeeadv.ac.in/past_qps/2009_2.pdf" },

  // 2010
  { title: "JEE Advanced 2010 Paper 1", url: "https://jeeadv.ac.in/past_qps/2010_1.pdf" },
  { title: "JEE Advanced 2010 Paper 2", url: "https://jeeadv.ac.in/past_qps/2010_2.pdf" },

  // 2011
  { title: "JEE Advanced 2011 Paper 1", url: "https://jeeadv.ac.in/past_qps/2011_1.pdf" },
  { title: "JEE Advanced 2011 Paper 2", url: "https://jeeadv.ac.in/past_qps/2011_2.pdf" },

  // 2012
  { title: "JEE Advanced 2012 Paper 1", url: "https://jeeadv.ac.in/past_qps/2012_1.pdf" },
  { title: "JEE Advanced 2012 Paper 2", url: "https://jeeadv.ac.in/past_qps/2012_2.pdf" },

  // 2013
  { title: "JEE Advanced 2013 Paper 1", url: "https://jeeadv.ac.in/past_qps/2013_1.pdf" },
  { title: "JEE Advanced 2013 Paper 2", url: "https://jeeadv.ac.in/past_qps/2013_2.pdf" },

  // 2014
  { title: "JEE Advanced 2014 Paper 1", url: "https://jeeadv.ac.in/past_qps/2014_1.pdf" },
  { title: "JEE Advanced 2014 Paper 2", url: "https://jeeadv.ac.in/past_qps/2014_2.pdf" },

  // 2015
  { title: "JEE Advanced 2015 Paper 1", url: "https://jeeadv.ac.in/past_qps/2015_1.pdf" },
  { title: "JEE Advanced 2015 Paper 2", url: "https://jeeadv.ac.in/past_qps/2015_2.pdf" },

  // 2016
  { title: "JEE Advanced 2016 Paper 1", url: "https://jeeadv.ac.in/past_qps/2016_1.pdf" },
  { title: "JEE Advanced 2016 Paper 2", url: "https://jeeadv.ac.in/past_qps/2016_2.pdf" },

  // 2017
  { title: "JEE Advanced 2017 Paper 1", url: "https://jeeadv.ac.in/past_qps/2017_1.pdf" },
  { title: "JEE Advanced 2017 Paper 2", url: "https://jeeadv.ac.in/past_qps/2017_2.pdf" },

  // 2018
  { title: "JEE Advanced 2018 Paper 1", url: "https://jeeadv.ac.in/past_qps/2018_1.pdf" },
  { title: "JEE Advanced 2018 Paper 2", url: "https://jeeadv.ac.in/past_qps/2018_2.pdf" },

  // 2019
  { title: "JEE Advanced 2019 Paper 1 (English)", url: "https://jeeadv.ac.in/past_qps/2019_1_English.pdf" },
  { title: "JEE Advanced 2019 Paper 2 (English)", url: "https://jeeadv.ac.in/past_qps/2019_2_English.pdf" },
  { title: "JEE Advanced 2019 Paper 1 (Hindi)", url: "https://jeeadv.ac.in/past_qps/2019_1_Hindi.pdf" },
  { title: "JEE Advanced 2019 Paper 2 (Hindi)", url: "https://jeeadv.ac.in/past_qps/2019_2_Hindi.pdf" },

  // 2020
  { title: "JEE Advanced 2020 Paper 1 (English)", url: "https://jeeadv.ac.in/past_qps/2020_1_English.pdf" },
  { title: "JEE Advanced 2020 Paper 2 (English)", url: "https://jeeadv.ac.in/past_qps/2020_2_English.pdf" },
  { title: "JEE Advanced 2020 Paper 1 (Hindi)", url: "https://jeeadv.ac.in/past_qps/2020_1_Hindi.pdf" },
  { title: "JEE Advanced 2020 Paper 2 (Hindi)", url: "https://jeeadv.ac.in/past_qps/2020_2_Hindi.pdf" },

  // 2021
  { title: "JEE Advanced 2021 Paper 1 (English)", url: "https://jeeadv.ac.in/past_qps/2021_1_English.pdf" },
  { title: "JEE Advanced 2021 Paper 2 (English)", url: "https://jeeadv.ac.in/past_qps/2021_2_English.pdf" },
  { title: "JEE Advanced 2021 Paper 1 (Hindi)", url: "https://jeeadv.ac.in/past_qps/2021_1_Hindi.pdf" },
  { title: "JEE Advanced 2021 Paper 2 (Hindi)", url: "https://jeeadv.ac.in/past_qps/2021_2_Hindi.pdf" },

  // 2022
  { title: "JEE Advanced 2022 Paper 1 (English)", url: "https://jeeadv.ac.in/past_qps/2022_1_English.pdf" },
  { title: "JEE Advanced 2022 Paper 2 (English)", url: "https://jeeadv.ac.in/past_qps/2022_2_English.pdf" },
  { title: "JEE Advanced 2022 Paper 1 (Hindi)", url: "https://jeeadv.ac.in/past_qps/2022_1_Hindi.pdf" },
  { title: "JEE Advanced 2022 Paper 2 (Hindi)", url: "https://jeeadv.ac.in/past_qps/2022_2_Hindi.pdf" },

  // 2023
  { title: "JEE Advanced 2023 Paper 1 (English)", url: "https://jeeadv.ac.in/past_qps/2023_1_English.pdf" },
  { title: "JEE Advanced 2023 Paper 2 (English)", url: "https://jeeadv.ac.in/past_qps/2023_2_English.pdf" },
  { title: "JEE Advanced 2023 Paper 1 (Hindi)", url: "https://jeeadv.ac.in/past_qps/2023_1_Hindi.pdf" },
  { title: "JEE Advanced 2023 Paper 2 (Hindi)", url: "https://jeeadv.ac.in/past_qps/2023_2_Hindi.pdf" },

  // 2024
  { title: "JEE Advanced 2024 Paper 1 (English)", url: "https://jeeadv.ac.in/past_qps/2024_1_English.pdf" },
  { title: "JEE Advanced 2024 Paper 2 (English)", url: "https://jeeadv.ac.in/past_qps/2024_2_English.pdf" },
  { title: "JEE Advanced 2024 Paper 1 (Hindi)", url: "https://jeeadv.ac.in/past_qps/2024_1_Hindi.pdf" },
  { title: "JEE Advanced 2024 Paper 2 (Hindi)", url: "https://jeeadv.ac.in/past_qps/2024_2_Hindi.pdf" },

  // 2025
  { title: "JEE Advanced 2025 Paper 1 (English)", url: "https://jeeadv.ac.in/past_qps/2025_1_English.pdf" },
  { title: "JEE Advanced 2025 Paper 2 (English)", url: "https://jeeadv.ac.in/past_qps/2025_2_English.pdf" },
  { title: "JEE Advanced 2025 Paper 1 (Hindi)", url: "https://jeeadv.ac.in/past_qps/2025_1_Hindi.pdf" },
  { title: "JEE Advanced 2025 Paper 2 (Hindi)", url: "https://jeeadv.ac.in/past_qps/2025_2_Hindi.pdf" },

  // Architecture Aptitude Test (AAT)
  { title: "JEE Advanced AAT 2023 Question Paper", url: "https://jeeadv.ac.in/past_qps/AAT-2023.pdf" },
  { title: "JEE Advanced AAT 2024 Question Paper", url: "https://jeeadv.ac.in/past_qps/AAT-2024.pdf" },
];

function downloadFile(url, destPath) {
  return new Promise((resolve, reject) => {
    const options = {
      headers: {
        'User-Agent': 'Mozilla/5.0 (Windows NT 10.0; Win64; x64) AppleWebKit/537.36 (KHTML, like Gecko) Chrome/120.0.0.0 Safari/537.36',
        'Accept': 'application/pdf,text/html,*/*',
        'Referer': 'https://jeeadv.ac.in/archive.html'
      }
    };

    const req = https.get(url, options, (res) => {
      if (res.statusCode >= 300 && res.statusCode < 400 && res.headers.location) {
        // Handle redirect
        let redirectUrl = res.headers.location;
        if (!redirectUrl.startsWith('http')) {
          redirectUrl = new URL(redirectUrl, url).href;
        }
        return downloadFile(redirectUrl, destPath).then(resolve).catch(reject);
      }

      if (res.statusCode !== 200) {
        return reject(new Error(`HTTP ${res.statusCode}`));
      }

      const fileStream = fs.createWriteStream(destPath);
      res.pipe(fileStream);
      fileStream.on('finish', () => {
        fileStream.close(() => resolve(destPath));
      });
      fileStream.on('error', (err) => {
        if (fs.existsSync(destPath)) fs.unlinkSync(destPath);
        reject(err);
      });
    });

    req.on('error', reject);
    req.setTimeout(45000, () => {
      req.destroy();
      reject(new Error('Timeout'));
    });
  });
}

async function runDownloadOneByOne() {
  console.log(`Starting sequential download of ${PAPERS.length} JEE Advanced official papers...\n`);

  let success = 0;
  let skipped = 0;
  let failed = 0;

  for (let i = 0; i < PAPERS.length; i++) {
    const item = PAPERS[i];
    const fileName = item.title + '.pdf';
    const dest = path.join(OUT_DIR, fileName);

    if (fs.existsSync(dest) && fs.statSync(dest).size > 20000) {
      console.log(`[${i + 1}/${PAPERS.length}] [SKIPPED - Already Exists] ${fileName}`);
      skipped++;
      continue;
    }

    console.log(`[${i + 1}/${PAPERS.length}] Downloading: ${fileName}...`);
    let downloaded = false;
    let attempts = 0;

    while (attempts < 3 && !downloaded) {
      attempts++;
      try {
        await downloadFile(item.url, dest);
        const sizeKb = Math.round(fs.statSync(dest).size / 1024);
        console.log(`[${i + 1}/${PAPERS.length}] [OK] Saved: ${fileName} (${sizeKb} KB)`);
        success++;
        downloaded = true;
      } catch (err) {
        console.error(`[${i + 1}/${PAPERS.length}] [Attempt ${attempts} Failed] ${err.message}`);
        if (fs.existsSync(dest)) fs.unlinkSync(dest);
        await new Promise((r) => setTimeout(r, 1500));
      }
    }

    if (!downloaded) {
      failed++;
      console.error(`[${i + 1}/${PAPERS.length}] [FAILED COMPLETELY] ${fileName}`);
    }

    // Gentle delay between downloads
    await new Promise((r) => setTimeout(r, 500));
  }

  console.log('\n==========================================');
  console.log(`JEE ADVANCED DOWNLOAD COMPLETE!`);
  console.log(`Total: ${PAPERS.length}`);
  console.log(`Success: ${success}`);
  console.log(`Skipped: ${skipped}`);
  console.log(`Failed: ${failed}`);
  console.log(`Folder: ${OUT_DIR}`);
  console.log('==========================================\n');
}

runDownloadOneByOne();
