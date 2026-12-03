const fs = require('fs');
const data = JSON.parse(fs.readFileSync('batch15_final_result.json', 'utf8'));

const userKeys = [
  'forcoagulationofarsenioussulphidesolwhichofthefollowingsaltsolutionswillbemostef',
  'goodreducingnatureofh3po2isattributedtothepresenceof',
  'at300kand1atmosphericpressure10mlofahydrocarbonrequired55mlofo2forcompletecombus',
  'thecorrectorderofcatenationis',
  'theregionsoftheatmospherewherecloudsformandwhereweliverespectivelyare',
  'atroomtemperatureadilutesolutionofureaispreparedbydissolving060gofureain360gofwa',
  'increasingrateofsn1reactioninthefollowingcompoundsisiiiiiiiv',
  'theminimumamountofo2gconsumedpergramofreactantisforthereactiongivenatomicmassfe5',
  'thecorrectorderofthefirstionizationenthalpiesis',
  'pointsiiiandiiiinthefollowingplotrespectivelycorrespondtovmpmostprobablevelocity',
  'thedifferencebetweenhanduishuwhenthecombustionofonemoleofheptaneliscarriedoutata',
  'thephofa002mnh4clsolutionwillbegivenkbnh4oh10andlog20301',
  'thecorrectstatementsamongatodareasalinehydridesproduceh2gaswhenreactedwithh2obre',
  'ahydratedsolidxonheatinginitiallygivesamonohydratedcompoundyyuponheatingabove373',
  'airpollutionthatoccursinsunlightis',
  '1gofanonvolatilenonelectrolytesoluteisdissolvedin100goftwodifferentsolventsaandb',
  'whichofthegraphsshownbelowdoesnotrepresenttherelationshipbetweenincidentlightand',
  'whatarethevaluesofkforthefollowingreactionsat300krespectivelyc21at300krt2462dmat',
  'amixtureof100mmolofcaoh2and2gofsodiumsulphatewasdissolvedinwaterandthevolumewasm',
  'thetotalnumberofisotopesofhydrogenandnumberofradioactiveisotopesamongthemrespect',
  'themetalusedformakingxraytubewindowis',
  'whichhydrogenincompoundeiseasilyreplaceableduringbrominationreactioninpresenceof',
  'whichprimitiveunitcellhasunequaledgelengthsabcandallaxialanglesdifferentfrom90',
  'considerthefollowingreductionprocesses2zn2eznseo076v2ca2ecaseo287v2mg2emgseo236v',
  'whichofthefollowingisnotanexampleofheterogeneouscatalysisreaction',
  'hallheroultsprocessisgivenby',
  'thecorrectstructureoftheproductpinthefollowingreactionisnet3asnserch3co2opexcess',
  'thegroundstateenergyofahydrogenatomis136evtheenergyofsecondexcitedstateofheionin',
  '51gnh4shisintroducedin30levacuatedflaskat327c30ofthesolidnh4shisdecomposedtoonh3',
  'thenumberof2centre2electronand3centre2electronbondsinb2h6respectivelyare'
];

const officialAns = [
  'Option (C): AlCl 3',
  'Option (C): Two P - H bond',
  'Option (C): C 4 H 6',
  'Option (C): C > Si > Ge ~= Sn',
  'Option (A): Troposphere and Troposphere',
  'Option (D): 0.017 mm Hg',
  'Option (B): (II) < (I) < (III) < (IV)',
  'Option (C): 4 F e s + 3 O 2 g -> 2 F e 2 O 3 s',
  'Option (B): T i < M n < N i < Z n',
  'Option (C): V m p of N 2 300 K ; V m p of O 2 400 K ; V m p of H 2 300 K ;',
  'Option (A): - 4 R T',
  'Option (D): 5.35',
  'Option (D): a , b , c and d',
  'Option (A): washing soda and soda ash.',
  'Option (D): Oxidising smog',
  'Option (B): 1 : 5',
  'Option (A): Option (A)',
  'Option (C): 3 -1 1 ,24.62 dm atm mol -3 -6 1 .65 x10 dm -2 2 atm mol',
  'Option (C): 1 .9 g, 0 .28 mol L -1',
  'Option (C): 3 and 1',
  'Option (C): Be',
  'Option (D): gamma - hydrogen',
  'Option (C): Triclinic',
  'Option (C): Ni < Zn < Mg < Ca',
  'Option (A): Combustion of Coal',
  'Option (B): 2 Al 2 O 3 + 3 C -> 4 Al + 3 CO 2',
  'Option (A): Option (A)',
  'Option (B): -6.04',
  'Option (A): 0 .242 atm 2',
  'Option (A): 4 and 2'
];

let errors = [];

if (data.length !== 30) {
  errors.push('Expected 30 items, got ' + data.length);
}

data.forEach((item, idx) => {
  if (item.key !== userKeys[idx]) {
    errors.push('Key mismatch at ' + idx + ': expected ' + userKeys[idx] + ', got ' + item.key);
  }
  
  if (!Array.isArray(item.steps) || item.steps.length < 2 || item.steps.length > 3) {
    errors.push('Steps invalid length at ' + idx + ': ' + item.steps?.length);
  }
  
  const optMatch = officialAns[idx].match(/^Option \(([A-D])\)/);
  if (!optMatch) {
    errors.push('Cannot parse option letter from official ans at ' + idx + ': ' + officialAns[idx]);
  } else {
    const expectedEnd = 'Isliye Option (' + optMatch[1] + ') bilkul sahi hai.';
    if (!item.note.endsWith(expectedEnd)) {
      errors.push('Note does not end correctly at ' + idx + '. Expected end: ' + expectedEnd + ', Got: ' + item.note.slice(-40));
    }
  }

  // Check for raw LaTeX
  const allText = JSON.stringify(item);
  const forbidden = ['\\\\frac', '\\\\text', '\\\\sqrt', '\\\\times', '\\\\cdot', '$$', '\\\\pm'];
  forbidden.forEach(pat => {
    if (allText.includes(pat)) {
      errors.push('Forbidden pattern ' + pat + ' found at ' + idx);
    }
  });

  // Check for forbidden terms
  if (allText.toLowerCase().includes('semiconductor')) {
    errors.push('Forbidden semiconductor term found at ' + idx);
  }
});

if (errors.length === 0) {
  console.log('SUCCESS! All 30 items passed all strict validation criteria perfectly!');
} else {
  console.log('Validation ERRORS:', errors);
  process.exit(1);
}
