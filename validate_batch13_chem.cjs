const fs = require('fs');
const results = JSON.parse(fs.readFileSync('batch13_validated_results.json', 'utf8'));

const promptKeys = [
  'ifxgramofgasisadsorbedbymgramofadsorbentatpressureptheplotoflogmversuslogpisline',
  'thenumberofpobondsinp4o6is',
  'thetotalnumberofpossibleisomersforsquareplanarptclno2no3scnis',
  'theincreasingorderofdiazotisationofthefollowingcompoundsisabcd',
  'anidealgasundergoesacyclicprocessasshowninthefigure11deltaubc5kjmolqab2kjmol11wa',
  'anunknownchlorohydrocarbonhas355ofchlorineifeachmoleculeofthehydrocarbonhasonech',
  'themostpolarcompoundamongthefollowingis',
  'forstandardizingnaohsolutionwhichofthefollowingisusedasaprimarystandard',
  'themassofanonvolatilenonelectrolytesolutemolarmass50gmolneededtobedissolvedin114',
  'if50ofareactionoccursin100secondand75ofthereactionoccursin200secondtheorderofthi',
  'productsaandbformedinthefollowingreactionsarerespectively',
  'forsilvercpjk1mol123001tifthetemperaturetof3molesofsilverisraisedfrom300kto1000k',
  'giventhateoo123v2h2ooes2o28so2205v4oebr2br109voeau314vauthestrongestoxidizingage',
  '100mlofawatersamplecontains081gofcalciumbicarbonateand073gofmagnesiumbicarbonate',
  'thecorrectorderofhydrationenthalpiesofalkalimetalionsis1nalikrb2nacslikcs3lribna',
  'theiupacnameofthefollowingcompoundis14methyl3hydrox2ypn44tanodicimaceidthyl3hy3d',
  'whichiswrongwithrespecttoourresponsibilityasahumanbeingtoprotectourenvironment1u',
  'adsorptionofagasfollowsfreundlichadsorptionisothermxisthemassofthegasadsorbedonm',
  'anorganiccompoundxshowingthefollowingsolubilityprofileis1mcresol2otoluidine3olei',
  'thepercentagecompositionofcarbonbymoleinmethaneis',
  '027gofalongchainfattyacidwasdissolvedin100cm3ofhexane10mlofthissolutionwasaddedd',
  'thestrengthof112volumesolutionofh2o2is11giventhatthemolarmassofh1gmolando16gmol',
  'whichofthefollowingcompoundswillshowthemaximumenolcontent',
  'calculatethestandardcellpotentialinvofthecellinwhichthefollowingreactiontakespla',
  '12forareactionschemeabcifthenetrateofformationofbissettobezerothentheconcentrati',
  'thecompoundthatinhibitsthegrowthoftumorsis',
  'thestructureofnylon6is',
  'forareactionn2g3h2g2nh3gidentifydihydrogenh2asalimitingreagentinthefollowingreac',
  'theelementhavingthegreatestdifferencebetweenitsfirstandsecondionizationenergiesi',
  'amongthefollowingthemoleculeexpectedtobestabilizedbyanionformationisc2o2nof2'
];

const answers = [
  'Option (B)', 'Option (C)', 'Option (B)', 'Option (B)', 'Option (B)',
  'Option (D)', 'Option (C)', 'Option (C)', 'Option (C)', 'Option (D)',
  'Option (A)', 'Answer 2', 'Answer 2', 'Answer 4', 'Answer 3',
  'Answer 4', 'Answer 1', 'Answer 3', 'Answer 1', 'Option (B)',
  'Option (B)', 'Option (D)', 'Option (B)', 'Option (A)', 'Option (C)',
  'Option (B)', 'Option (B)', 'Option (C)', 'Option (B)', 'Option (B)'
];

let errors = [];

if (results.length !== 30) {
  errors.push('Expected 30 results, got ' + results.length);
}

results.forEach((r, idx) => {
  const expectedKey = promptKeys[idx];
  const expectedAns = answers[idx];

  if (r.key !== expectedKey) {
    errors.push(`Item ${idx}: expected key ${expectedKey}, got ${r.key}`);
  }

  if (!Array.isArray(r.steps) || r.steps.length < 2 || r.steps.length > 3) {
    errors.push(`Item ${idx}: steps count should be 2 or 3, got ${r.steps ? r.steps.length : 0}`);
  }

  r.steps.forEach((s, sIdx) => {
    if (/\\[a-zA-Z]+/.test(s) || /\$\$/.test(s)) {
      errors.push(`Item ${idx} step ${sIdx} has raw LaTeX: ${s}`);
    }
  });

  const expectedEnding = `Isliye ${expectedAns} bilkul sahi hai.`;
  if (!r.note.endsWith(expectedEnding)) {
    errors.push(`Item ${idx}: note does not end with '${expectedEnding}'. Got note ending: '${r.note.slice(-35)}'`);
  }

  if (/semiconductor/i.test(r.note) || /majority carrier/i.test(r.note) || /emitter/i.test(r.note)) {
    errors.push(`Item ${idx}: note contains semiconductor text!`);
  }

  if (!r.trick || r.trick.length < 10) {
    errors.push(`Item ${idx}: trick missing or too short`);
  }
});

if (errors.length === 0) {
  console.log('ALL 30 QUESTIONS PERFECTLY VALIDATED! NO ERRORS!');
} else {
  console.log('Validation errors found:');
  errors.forEach(e => console.log('-', e));
}
