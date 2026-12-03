const fs = require('fs');
const path = require('path');
const https = require('https');
const http = require('http');

const OUT_DIR = 'C:\\Users\\VICTUS\\Downloads\\jee pyqs';
if (!fs.existsSync(OUT_DIR)) {
  fs.mkdirSync(OUT_DIR, { recursive: true });
}

const PAPERS = [
  // JEE Main 2025 (January)
  { title: "JEE Main 2025 (22 Jan Shift 1)", url: "https://links.mathongo.com/hFUS" },
  { title: "JEE Main 2025 (22 Jan Shift 2)", url: "https://links.mathongo.com/rFDq" },
  { title: "JEE Main 2025 (23 Jan Shift 1)", url: "https://links.mathongo.com/XFHh" },
  { title: "JEE Main 2025 (23 Jan Shift 2)", url: "https://links.mathongo.com/AFPX" },
  { title: "JEE Main 2025 (24 Jan Shift 1)", url: "https://links.mathongo.com/8FGH" },
  { title: "JEE Main 2025 (24 Jan Shift 2)", url: "https://links.mathongo.com/2FFa" },
  { title: "JEE Main 2025 (28 Jan Shift 1)", url: "https://links.mathongo.com/FFOm" },
  { title: "JEE Main 2025 (28 Jan Shift 2)", url: "https://links.mathongo.com/gFIw" },
  { title: "JEE Main 2025 (29 Jan Shift 1)", url: "https://links.mathongo.com/CFSe" },
  { title: "JEE Main 2025 (29 Jan Shift 2)", url: "https://links.mathongo.com/WFAQ" },

  // JEE Main 2024 (January)
  { title: "JEE Main 2024 (27 Jan Shift 1)", url: "https://links.mathongo.com/Qe0X" },
  { title: "JEE Main 2024 (27 Jan Shift 2)", url: "https://links.mathongo.com/2rtB" },
  { title: "JEE Main 2024 (29 Jan Shift 1)", url: "https://links.mathongo.com/Oe6L" },
  { title: "JEE Main 2024 (29 Jan Shift 2)", url: "https://links.mathongo.com/Be5F" },
  { title: "JEE Main 2024 (30 Jan Shift 1)", url: "https://links.mathongo.com/ZrrZ" },
  { title: "JEE Main 2024 (30 Jan Shift 2)", url: "https://links.mathongo.com/urqP" },
  { title: "JEE Main 2024 (31 Jan Shift 1)", url: "https://links.mathongo.com/0rqQ" },
  { title: "JEE Main 2024 (31 Jan Shift 2)", url: "https://links.mathongo.com/YreE" },
  { title: "JEE Main 2024 (01 Feb Shift 1)", url: "https://links.mathongo.com/JeHi" },
  { title: "JEE Main 2024 (01 Feb Shift 2)", url: "https://links.mathongo.com/EeXb" },

  // JEE Main 2024 (April)
  { title: "JEE Main 2024 (04 Apr Shift 1)", url: "https://links.mathongo.com/1eFi" },
  { title: "JEE Main 2024 (04 Apr Shift 2)", url: "https://links.mathongo.com/ke3T" },
  { title: "JEE Main 2024 (05 Apr Shift 1)", url: "https://links.mathongo.com/Qe4c" },
  { title: "JEE Main 2024 (05 Apr Shift 2)", url: "https://links.mathongo.com/ve7K" },
  { title: "JEE Main 2024 (06 Apr Shift 1)", url: "https://links.mathongo.com/be1q" },
  { title: "JEE Main 2024 (06 Apr Shift 2)", url: "https://links.mathongo.com/We8M" },
  { title: "JEE Main 2024 (08 Apr Shift 1)", url: "https://links.mathongo.com/Te2Q" },
  { title: "JEE Main 2024 (08 Apr Shift 2)", url: "https://links.mathongo.com/UeMQ" },
  { title: "JEE Main 2024 (09 Apr Shift 1)", url: "https://links.mathongo.com/QeNi" },
  { title: "JEE Main 2024 (09 Apr Shift 2)", url: "https://links.mathongo.com/Ee9x" },

  // JEE Main 2023 (January)
  { title: "JEE Main 2023 (24 Jan Shift 1)", url: "https://links.mathongo.com/FeSn" },
  { title: "JEE Main 2023 (24 Jan Shift 2)", url: "https://links.mathongo.com/0eGa" },
  { title: "JEE Main 2023 (25 Jan Shift 1)", url: "https://links.mathongo.com/reDl" },
  { title: "JEE Main 2023 (25 Jan Shift 2)", url: "https://links.mathongo.com/ueKo" },
  { title: "JEE Main 2023 (29 Jan Shift 1)", url: "https://links.mathongo.com/9eZR" },
  { title: "JEE Main 2023 (29 Jan Shift 2)", url: "https://links.mathongo.com/NeJV" },
  { title: "JEE Main 2023 (30 Jan Shift 1)", url: "https://links.mathongo.com/WeCF" },
  { title: "JEE Main 2023 (30 Jan Shift 2)", url: "https://links.mathongo.com/7eLF" },
  { title: "JEE Main 2023 (31 Jan Shift 1)", url: "https://links.mathongo.com/teB4" },
  { title: "JEE Main 2023 (31 Jan Shift 2)", url: "https://links.mathongo.com/teVX" },
  { title: "JEE Main 2023 (01 Feb Shift 1)", url: "https://links.mathongo.com/Wecg" },
  { title: "JEE Main 2023 (01 Feb Shift 2)", url: "https://links.mathongo.com/qevi" },

  // JEE Main 2023 (April)
  { title: "JEE Main 2023 (06 Apr Shift 1)", url: "https://links.mathongo.com/CemG" },
  { title: "JEE Main 2023 (06 Apr Shift 2)", url: "https://links.mathongo.com/VeIY" },
  { title: "JEE Main 2023 (08 Apr Shift 1)", url: "https://links.mathongo.com/AePp" },
  { title: "JEE Main 2023 (08 Apr Shift 2)", url: "https://links.mathongo.com/ueOJ" },
  { title: "JEE Main 2023 (10 Apr Shift 1)", url: "https://links.mathongo.com/peTO" },
  { title: "JEE Main 2023 (10 Apr Shift 2)", url: "https://links.mathongo.com/8eYy" },
  { title: "JEE Main 2023 (11 Apr Shift 1)", url: "https://links.mathongo.com/heA9" },
  { title: "JEE Main 2023 (11 Apr Shift 2)", url: "https://links.mathongo.com/peEc" },
  { title: "JEE Main 2023 (12 Apr Shift 1)", url: "https://links.mathongo.com/jeUu" },
  { title: "JEE Main 2023 (13 Apr Shift 1)", url: "https://links.mathongo.com/8eR2" },
  { title: "JEE Main 2023 (13 Apr Shift 2)", url: "https://links.mathongo.com/7eQ6" },
  { title: "JEE Main 2023 (15 Apr Shift 1)", url: "https://links.mathongo.com/veWO" },

  // JEE Main 2022 (June)
  { title: "JEE Main 2022 (24 Jun Shift 1)", url: "https://links.mathongo.com/6ews" },
  { title: "JEE Main 2022 (24 Jun Shift 2)", url: "https://links.mathongo.com/FeeC" },
  { title: "JEE Main 2022 (25 Jun Shift 1)", url: "https://links.mathongo.com/cw64" },
  { title: "JEE Main 2022 (25 Jun Shift 2)", url: "https://links.mathongo.com/UerM" },
  { title: "JEE Main 2022 (26 Jun Shift 1)", url: "https://links.mathongo.com/7eaY" },
  { title: "JEE Main 2022 (26 Jun Shift 2)", url: "https://links.mathongo.com/Oep9" },
  { title: "JEE Main 2022 (27 Jun Shift 1)", url: "https://links.mathongo.com/hege" },
  { title: "JEE Main 2022 (27 Jun Shift 2)", url: "https://links.mathongo.com/zefX" },
  { title: "JEE Main 2022 (28 Jun Shift 1)", url: "https://links.mathongo.com/sen0" },
  { title: "JEE Main 2022 (28 Jun Shift 2)", url: "https://links.mathongo.com/sexw" },
  { title: "JEE Main 2022 (29 Jun Shift 1)", url: "https://links.mathongo.com/gebc" },
  { title: "JEE Main 2022 (29 Jun Shift 2)", url: "https://links.mathongo.com/zezZ" },

  // JEE Main 2022 (July)
  { title: "JEE Main 2022 (25 Jul Shift 1)", url: "https://links.mathongo.com/keij" },
  { title: "JEE Main 2022 (25 Jul Shift 2)", url: "https://links.mathongo.com/Rw5W" },
  { title: "JEE Main 2022 (26 Jul Shift 1)", url: "https://links.mathongo.com/Heu7" },
  { title: "JEE Main 2022 (26 Jul Shift 2)", url: "https://links.mathongo.com/kedY" },
  { title: "JEE Main 2022 (27 Jul Shift 1)", url: "https://links.mathongo.com/wese" },
  { title: "JEE Main 2022 (27 Jul Shift 2)", url: "https://links.mathongo.com/qejq" },
  { title: "JEE Main 2022 (28 Jul Shift 1)", url: "https://links.mathongo.com/Geoa" },
  { title: "JEE Main 2022 (28 Jul Shift 2)", url: "https://links.mathongo.com/AehM" },
  { title: "JEE Main 2022 (29 Jul Shift 1)", url: "https://links.mathongo.com/Eels" },
  { title: "JEE Main 2022 (29 Jul Shift 2)", url: "https://links.mathongo.com/QekQ" },

  // JEE Main 2021 (February)
  { title: "JEE Main 2021 (24 Feb Shift 1)", url: "https://links.mathongo.com/PwHn" },
  { title: "JEE Main 2021 (24 Feb Shift 2)", url: "https://links.mathongo.com/HwVA" },
  { title: "JEE Main 2021 (25 Feb Shift 1)", url: "https://links.mathongo.com/XwLf" },
  { title: "JEE Main 2021 (25 Feb Shift 2)", url: "https://links.mathongo.com/PwXj" },
  { title: "JEE Main 2021 (26 Feb Shift 1)", url: "https://links.mathongo.com/cw1G" },
  { title: "JEE Main 2021 (26 Feb Shift 2)", url: "https://links.mathongo.com/bw2P" },

  // JEE Main 2021 (March)
  { title: "JEE Main 2021 (16 Mar Shift 1)", url: "https://links.mathongo.com/DwPt" },
  { title: "JEE Main 2021 (16 Mar Shift 2)", url: "https://links.mathongo.com/WwDK" },
  { title: "JEE Main 2021 (17 Mar Shift 1)", url: "https://links.mathongo.com/xwIV" },
  { title: "JEE Main 2021 (17 Mar Shift 2)", url: "https://links.mathongo.com/8wAv" },
  { title: "JEE Main 2021 (18 Mar Shift 1)", url: "https://links.mathongo.com/9wO3" },
  { title: "JEE Main 2021 (18 Mar Shift 2)", url: "https://links.mathongo.com/jwJH" },

  // JEE Main 2021 (July)
  { title: "JEE Main 2021 (20 Jul Shift 1)", url: "https://links.mathongo.com/jwK2" },
  { title: "JEE Main 2021 (20 Jul Shift 2)", url: "https://links.mathongo.com/ZwZI" },
  { title: "JEE Main 2021 (22 Jul Shift 1)", url: "https://links.mathongo.com/xwCd" },
  { title: "JEE Main 2021 (25 Jul Shift 1)", url: "https://links.mathongo.com/9w7k" },
  { title: "JEE Main 2021 (25 Jul Shift 2)", url: "https://links.mathongo.com/gwMp" },

  // JEE Main 2021 (August)
  { title: "JEE Main 2021 (26 Aug Shift 1)", url: "https://links.mathongo.com/Lw8t" },
  { title: "JEE Main 2021 (26 Aug Shift 2)", url: "https://links.mathongo.com/iw9h" },
  { title: "JEE Main 2021 (27 Aug Shift 1)", url: "https://links.mathongo.com/Zw45" },
  { title: "JEE Main 2021 (27 Aug Shift 2)", url: "https://links.mathongo.com/ow3J" },
  { title: "JEE Main 2021 (27 Jul Shift 1)", url: "https://links.mathongo.com/0w0J" },
  { title: "JEE Main 2021 (27 Jul Shift 2)", url: "https://links.mathongo.com/geyn" },
  { title: "JEE Main 2021 (31 Aug Shift 1)", url: "https://links.mathongo.com/MeqH" },
  { title: "JEE Main 2021 (31 Aug Shift 2)", url: "https://links.mathongo.com/9ets" },
  { title: "JEE Main 2021 (01 Sep Shift 2)", url: "https://links.mathongo.com/iwUM" },

  // JEE Main 2020 (January)
  { title: "JEE Main 2020 (07 Jan Shift 1)", url: "https://links.mathongo.com/GwE5" },
  { title: "JEE Main 2020 (07 Jan Shift 2)", url: "https://links.mathongo.com/4wmk" },
  { title: "JEE Main 2020 (08 Jan Shift 1)", url: "https://links.mathongo.com/DwY6" },
  { title: "JEE Main 2020 (08 Jan Shift 2)", url: "https://links.mathongo.com/XwSh" },
  { title: "JEE Main 2020 (09 Jan Shift 1)", url: "https://links.mathongo.com/RwGO" },
  { title: "JEE Main 2020 (09 Jan Shift 2)", url: "https://links.mathongo.com/SwFb" },

  // JEE Main 2020 (September)
  { title: "JEE Main 2020 (02 Sep Shift 1)", url: "https://links.mathongo.com/Vwjv" },
  { title: "JEE Main 2020 (02 Sep Shift 2)", url: "https://links.mathongo.com/Dwhp" },
  { title: "JEE Main 2020 (03 Sep Shift 1)", url: "https://links.mathongo.com/wwBF" },
  { title: "JEE Main 2020 (03 Sep Shift 2)", url: "https://links.mathongo.com/4wxE" },
  { title: "JEE Main 2020 (04 Sep Shift 1)", url: "https://links.mathongo.com/wwN3" },
  { title: "JEE Main 2020 (04 Sep Shift 2)", url: "https://links.mathongo.com/wwgV" },
  { title: "JEE Main 2020 (05 Sep Shift 1)", url: "https://links.mathongo.com/BwQF" },
  { title: "JEE Main 2020 (05 Sep Shift 2)", url: "https://links.mathongo.com/HwWG" },
  { title: "JEE Main 2020 (06 Sep Shift 1)", url: "https://links.mathongo.com/ywRw" },
  { title: "JEE Main 2020 (06 Sep Shift 2)", url: "https://links.mathongo.com/cwT1" },

  // JEE Main 2019 (January)
  { title: "JEE Main 2019 (09 Jan Shift 1)", url: "https://links.mathongo.com/nwal" },
  { title: "JEE Main 2019 (09 Jan Shift 2)", url: "https://links.mathongo.com/fwfI" },
  { title: "JEE Main 2019 (10 Jan Shift 1)", url: "https://links.mathongo.com/8wrM" },
  { title: "JEE Main 2019 (10 Jan Shift 2)", url: "https://links.mathongo.com/jwcF" },
  { title: "JEE Main 2019 (11 Jan Shift 1)", url: "https://links.mathongo.com/swbS" },
  { title: "JEE Main 2019 (11 Jan Shift 2)", url: "https://links.mathongo.com/1wz6" },
  { title: "JEE Main 2019 (12 Jan Shift 1)", url: "https://links.mathongo.com/ewnT" },
  { title: "JEE Main 2019 (12 Jan Shift 2)", url: "https://links.mathongo.com/5wvc" },

  // JEE Main 2019 (April)
  { title: "JEE Main 2019 (08 Apr Shift 1)", url: "https://links.mathongo.com/Qwta" },
  { title: "JEE Main 2019 (08 Apr Shift 2)", url: "https://links.mathongo.com/Mwpj" },
  { title: "JEE Main 2019 (09 Apr Shift 1)", url: "https://links.mathongo.com/cweI" },
  { title: "JEE Main 2019 (09 Apr Shift 2)", url: "https://links.mathongo.com/Zwuj" },
  { title: "JEE Main 2019 (10 Apr Shift 1)", url: "https://links.mathongo.com/cwyh" },
  { title: "JEE Main 2019 (10 Apr Shift 2)", url: "https://links.mathongo.com/ywoA" },
  { title: "JEE Main 2019 (12 Apr Shift 1)", url: "https://links.mathongo.com/Uwl9" },
  { title: "JEE Main 2019 (12 Apr Shift 2)", url: "https://links.mathongo.com/5wkc" },

  // JEE Main 2018
  { title: "JEE Main 2018 (08 Apr Offline)", url: "https://links.mathongo.com/QME" },
  { title: "JEE Main 2018 (15 Apr Shift 1 Online)", url: "https://links.mathongo.com/Z4E" },
  { title: "JEE Main 2018 (15 Apr Shift 2 Online)", url: "https://links.mathongo.com/Xwdf" },
  { title: "JEE Main 2018 (15 Apr)", url: "https://links.mathongo.com/Dwir" },
  { title: "JEE Main 2018 (16 Apr Online)", url: "https://links.mathongo.com/5wst" },

  // JEE Main 2017
  { title: "JEE Main 2017 (02 Apr Offline)", url: "https://links.mathongo.com/Fwwk" },
  { title: "JEE Main 2017 (08 Apr Online)", url: "https://links.mathongo.com/z2Y" },
  { title: "JEE Main 2017 (09 Apr Online)", url: "https://links.mathongo.com/Zwqy" },

  // JEE Main 2016
  { title: "JEE Main 2016 (03 Apr Offline)", url: "https://links.mathongo.com/YBo" },
  { title: "JEE Main 2016 (09 Apr Online)", url: "https://links.mathongo.com/hNa" },
  { title: "JEE Main 2016 (10 Apr Online)", url: "https://links.mathongo.com/j9e" },

  // JEE Main 2015
  { title: "JEE Main 2015 (04 Apr Offline)", url: "https://links.mathongo.com/60R" },
  { title: "JEE Main 2015 (10 Apr Online)", url: "https://links.mathongo.com/k8T" },
  { title: "JEE Main 2015 (11 Apr Online)", url: "https://links.mathongo.com/I1q" },

  // JEE Main 2014
  { title: "JEE Main 2014 (06 Apr Offline)", url: "https://links.mathongo.com/2Gu" },
  { title: "JEE Main 2014 (09 Apr Online)", url: "https://links.mathongo.com/d6I" },
  { title: "JEE Main 2014 (11 Apr Online)", url: "https://links.mathongo.com/f5D" },
  { title: "JEE Main 2014 (12 Apr Online)", url: "https://links.mathongo.com/A7P" },
  { title: "JEE Main 2014 (19 Apr Online)", url: "https://links.mathongo.com/T3r" },

  // JEE Main 2013
  { title: "JEE Main 2013 (07 Apr Offline)", url: "https://links.mathongo.com/tCq" },
  { title: "JEE Main 2013 (09 Apr Online)", url: "https://links.mathongo.com/cSN" },
  { title: "JEE Main 2013 (22 Apr Online)", url: "https://links.mathongo.com/xDM" },
  { title: "JEE Main 2013 (23 Apr Online)", url: "https://links.mathongo.com/nAL" },
  { title: "JEE Main 2013 (25 Apr Online)", url: "https://links.mathongo.com/SZ6" },

  // JEE Main 2012
  { title: "JEE Main 2012 (07 May Online)", url: "https://links.mathongo.com/zKw" },
  { title: "JEE Main 2012 (12 May Online)", url: "https://links.mathongo.com/aXB" },
  { title: "JEE Main 2012 (19 May Online)", url: "https://links.mathongo.com/KFg" },
  { title: "JEE Main 2012 (26 May Online)", url: "https://links.mathongo.com/HH6" },
  { title: "JEE Main 2012 (Offline)", url: "https://links.mathongo.com/yLa" },

  // JEE Main 2011 - 2002
  { title: "JEE Main 2011", url: "https://links.mathongo.com/ZVj" },
  { title: "JEE Main 2010", url: "https://links.mathongo.com/wJ4" },
  { title: "JEE Main 2009", url: "https://links.mathongo.com/1UX" },
  { title: "JEE Main 2008", url: "https://links.mathongo.com/OPO" },
  { title: "JEE Main 2007", url: "https://links.mathongo.com/kT2" },
  { title: "JEE Main 2006", url: "https://links.mathongo.com/hYQ" },
  { title: "JEE Main 2005", url: "https://links.mathongo.com/tRq" },
  { title: "JEE Main 2004", url: "https://links.mathongo.com/cOX" },
  { title: "JEE Main 2003", url: "https://links.mathongo.com/QIX" },
  { title: "JEE Main 2002", url: "https://links.mathongo.com/fEr" }
];

function sanitizeFilename(title) {
  return title.replace(/[/\\?%*:|"<>]/g, '_') + ' Question Paper with Answer Key.pdf';
}

function resolveRedirect(shortUrl) {
  return new Promise((resolve, reject) => {
    https.get(shortUrl, (res) => {
      const loc = res.headers.location;
      if (!loc) {
        return reject(new Error('No location header found on ' + shortUrl));
      }
      const match = loc.match(/id=([a-zA-Z0-9_-]+)/);
      if (match) {
        resolve(match[1]);
      } else {
        // Maybe direct redirect to drive URL: /d/<id>/
        const match2 = loc.match(/\/d\/([a-zA-Z0-9_-]+)/);
        if (match2) {
          resolve(match2[1]);
        } else {
          reject(new Error('Could not parse file id from: ' + loc));
        }
      }
    }).on('error', reject);
  });
}

function downloadDriveFile(fileId, destPath) {
  return new Promise((resolve, reject) => {
    const downloadUrl = `https://drive.usercontent.google.com/download?id=${fileId}&export=download&authuser=0&confirm=t`;
    
    const request = https.get(downloadUrl, (res) => {
      // If 302/303 redirect
      if (res.statusCode >= 300 && res.statusCode < 400 && res.headers.location) {
        const client = res.headers.location.startsWith('https') ? https : http;
        client.get(res.headers.location, (redirectRes) => {
          if (redirectRes.statusCode !== 200) {
            return reject(new Error(`Failed to download, status: ${redirectRes.statusCode}`));
          }
          const fileStream = fs.createWriteStream(destPath);
          redirectRes.pipe(fileStream);
          fileStream.on('finish', () => {
            fileStream.close(() => resolve(destPath));
          });
        }).on('error', reject);
        return;
      }

      if (res.statusCode !== 200) {
        return reject(new Error(`Failed to download, status: ${res.statusCode}`));
      }

      const fileStream = fs.createWriteStream(destPath);
      res.pipe(fileStream);
      fileStream.on('finish', () => {
        fileStream.close(() => resolve(destPath));
      });
    });

    request.on('error', reject);
    request.setTimeout(30000, () => {
      request.destroy();
      reject(new Error('Download timeout'));
    });
  });
}

async function processQueue(items, concurrency = 4) {
  let index = 0;
  let successCount = 0;
  let skipCount = 0;
  let errorCount = 0;

  async function worker() {
    while (index < items.length) {
      const current = items[index++];
      const filename = sanitizeFilename(current.title);
      const dest = path.join(OUT_DIR, filename);

      if (fs.existsSync(dest) && fs.statSync(dest).size > 20000) {
        skipCount++;
        console.log(`[SKIP ${index}/${items.length}] Already downloaded: ${filename}`);
        continue;
      }

      console.log(`[DOWNLOADING ${index}/${items.length}] ${current.title}...`);
      let attempts = 0;
      let ok = false;

      while (attempts < 3 && !ok) {
        attempts++;
        try {
          const fileId = await resolveRedirect(current.url);
          await downloadDriveFile(fileId, dest);
          const size = fs.statSync(dest).size;
          if (size < 5000) {
            throw new Error(`File too small: ${size} bytes`);
          }
          console.log(`[OK ${index}/${items.length}] Saved: ${filename} (${(size / 1024).toFixed(0)} KB)`);
          successCount++;
          ok = true;
        } catch (err) {
          console.error(`[RETRY ${attempts}/3] Error on ${current.title}:`, err.message);
          if (fs.existsSync(dest)) fs.unlinkSync(dest);
          await new Promise((r) => setTimeout(r, 1500));
        }
      }

      if (!ok) {
        errorCount++;
        console.error(`[FAILED] Could not download: ${current.title}`);
      }

      // Small throttle between downloads
      await new Promise((r) => setTimeout(r, 300));
    }
  }

  const workers = Array.from({ length: concurrency }, () => worker());
  await Promise.all(workers);

  console.log('\n==========================================');
  console.log(`COMPLETE! Total: ${items.length}`);
  console.log(`Newly Downloaded: ${successCount}`);
  console.log(`Already Present (Skipped): ${skipCount}`);
  console.log(`Failed: ${errorCount}`);
  console.log(`Output Directory: ${OUT_DIR}`);
  console.log('==========================================\n');
}

console.log(`Starting Batch Download for ${PAPERS.length} JEE PYQ Papers...`);
processQueue(PAPERS, 4);
