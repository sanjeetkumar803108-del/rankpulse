const fs = require("fs");
const dir15 = "public/neet_pyqs_imgs/paper-2015-AIPMT_2015_Question_Paper_with_Answer_Key_pdf";
const dir16 = "public/neet_pyqs_imgs/paper-2016-NEET_2016_Phase_1_Question_Paper_with_Answer_Key_pdf";

if (fs.existsSync(dir15)) {
  console.log("2015 images:", fs.readdirSync(dir15).filter(f => f.startsWith("q116") || f.startsWith("q119") || f.startsWith("q120") || f.startsWith("q122") || f.startsWith("q125") || f.startsWith("q130") || f.startsWith("q131") || f.startsWith("q134") || f.startsWith("q135") || f.startsWith("q147") || f.startsWith("q150")));
}
if (fs.existsSync(dir16)) {
  console.log("2016 images:", fs.readdirSync(dir16).filter(f => f.startsWith("q116") || f.startsWith("q118") || f.startsWith("q119") || f.startsWith("q121")));
}
