const fs = require('fs');

const inputQuestions = [
  { key: 'deltahdeltaufortheformationofcarbonmonoxidecofromitselementsat298kis11r8314jkmol', ans: 'Option (A): -1 -1238.78 J mol' },
  { key: 'refertotheofficialquestionabove', ans: 'Option (C): 3-bromo-1-chlorocyclohexene' },
  { key: 'giventhedataat25cagiagiee0152vagagee0800vwhatisthevalueoflogkspforagirt23030059v', ans: 'Option (D): -16.13' },
  { key: 'thefollowingmechanismhasbeenproposedforthereactionofnowithbr2toformnobrnogbr2gno', ans: 'Option (D): 2' },
  { key: 'inlangmuirsmodelofadsorptionofagasonasolidsurface', ans: 'Option (C): the mass of gas striking a given area of surface is proportional to the pressure of the gas' },
  { key: 'whichofthefollowingchemicalreactionsdepictstheoxidizingbehaviourofh2so4', ans: 'Option (A): 2HI + H 2 SO 4 I 2 + SO 2 + 2H 2 O' },
  { key: 'ifinapnjunctiondiodeasquareinputsignalof10visappliedasshownthentheoutputsignalac', ans: 'Option (D): Option (D)' },
  { key: 'thedensityingmlofa360msulphuricacidsolutionthatis29h2so4molarmass98gmolbymasswil', ans: 'Option (C): 1.22' },
  { key: 'thestabilityofdihalidesofsigesnandpbincreasessteadilyinthesequence', ans: 'Option (C): SiX 2 GeX 2 SnX 2 PbX 2' },
  { key: 'thechargesizeratioofacationdeterminesitspolarizingpowerwhichoneofthefollowingseq', ans: 'Option (C): 2+ 2+ K + 2+ , Ca , Mg , Be' },
  { key: 'a525solutionofasubstanceisisotonicwitha15solutionofureamolarmass60gmolinthesames', ans: 'Option (D): -1 210.0 g mol' },
  { key: 'inthereaction2als6hcls2alaq6claq3h2g', ans: 'Option (D): 11.2 H 2(g) at STP is produced for every mole HCl (aq) consumed' },
  { key: 'regularuseofwhichofthefollowingfertilizerincreasestheacidityofsoil', ans: 'Option (D): Ammonium sulphate' },
  { key: 'thefirstandseconddissociationconstantsofanacidh2aare10x10and50x10respectivelythe', ans: 'Option (C): -15 5.0 x 10' },
  { key: 'whichofthefollowingmoleculesisexpectedtorotatetheplaneofplanepolarizedlight', ans: 'Option (A): Option (A)' },
  { key: 'thecellznzn1mcu1mcue0cell110vwasallowedtobecompletelydischargedat298k22zn2therel', ans: 'Option (C): 10 37.3' },
  { key: 'whichofthefollowingnuclearreactionswillgenerateanisotope', ans: 'Option (A): neutron particle emission' },
  { key: 'fourspeciesarelistedbelowihco3iih3oiiihso4ivhso3fwhichoneofthefollowingisthecorr', ans: 'Option (C): i < iii < ii < iv' },
  { key: 'theabsoluteconfigurationofis', ans: 'Option (B): R, R' },
  { key: 'thetreatmentofch3mgxwithch3cchproduces', ans: 'Option (D): Option (D)' },
  { key: 'givene042vthepotentialforthecellcr3072vecrfe2fe32crcr01mfe001mfeis', ans: 'Option (A): 0.26 V' },
  { key: 'forareaction2a2brateofdisappearanceofaisrelatedtotherateofappearanceofbbytheexpr', ans: 'Option (B): d[A] 1 d[B] - dt = 4 dt' },
  { key: 'goldnumbersofprotectivecolloidsabcanddare050001010and0005respectivelythecorrecto', ans: 'Option (C): A < C < B < D' },
  { key: 'amountofoxalicacidpresentinasolutioncanbedeterminedbyitstitrationwithkmno4soluti', ans: 'Option (C): 2+ reduces permanganate to Mn' },
  { key: 'theorganicchlorocompoundwhichshowscompletestereochemicalinversionduringasn2react', ans: 'Option (D): CH 3 Cl' },
  { key: 'inanatomanelectronismovingwithaspeedof600mswithanaccuracyof0005certainitywithwhi', ans: 'Option (C): 1.92 x 10 -3 m' },
  { key: 'solidbano32isgraduallydissolvedina10x104mna2co3solutionatwhatconcentrationofba2w', ans: 'Option (B): 5.1 x 10 -5 M' },
  { key: 'thenumberofstereoisomerspossibleforacompoundofthemolecularformulach3chchchohmeis', ans: 'Option (C): 4' },
  { key: 'thecorrectsequencewhichshowsdecreasingorderoftheionicradiioftheelementsis3223', ans: 'Option (D): + 2+ 3+ O 2- > F > Na > Mg > Al' },
  { key: 'solubilityproductofsilverbromideis50x10thequantityofpotassiumbromidemolarmasspre', ans: 'Option (B): -9 1.2 x 10 g' }
];

const generated = JSON.parse(fs.readFileSync('batch4_generated.json', 'utf8'));

let errors = [];

if (generated.length !== inputQuestions.length) {
  errors.push('Length mismatch: expected ' + inputQuestions.length + ', got ' + generated.length);
}

inputQuestions.forEach((q, idx) => {
  const g = generated[idx];
  if (!g) {
    errors.push('Missing item at index ' + idx);
    return;
  }
  if (g.key !== q.key) {
    errors.push('Key mismatch at index ' + idx + ': expected ' + q.key + ', got ' + g.key);
  }
  
  if (!Array.isArray(g.steps) || g.steps.length < 2 || g.steps.length > 3) {
    errors.push('Steps count invalid for ' + g.key + ': ' + (g.steps ? g.steps.length : 'none'));
  }
  
  const latexRegex = /\\frac|\\text|\$|\\Delta|\\times|\\alpha|\\beta|\\circ/;
  g.steps.forEach((step, sIdx) => {
    if (latexRegex.test(step)) {
      errors.push('LaTeX detected in step ' + sIdx + ' of ' + g.key + ': ' + step);
    }
  });

  const optMatch = q.ans.match(/Option \(([A-D])\)/);
  if (optMatch) {
    const optLetter = optMatch[1];
    const expectedEnd = 'Isliye Option (' + optLetter + ') bilkul sahi hai.';
    if (!g.note.endsWith(expectedEnd)) {
      errors.push('Note ending mismatch for ' + g.key + ': expected end \'' + expectedEnd + '\', got \'' + g.note + '\'');
    }
  }

  if (g.note.includes('Emitter') || g.note.includes('Group III') || g.note.includes('iron formula')) {
    errors.push('Canned/generic text detected in note for ' + g.key);
  }

  if (!g.trick || g.trick.trim().length === 0 || g.trick.includes('\n')) {
    errors.push('Trick invalid for ' + g.key + ': ' + g.trick);
  }
});

console.log('Errors count:', errors.length);
if (errors.length > 0) {
  console.log(errors);
  process.exit(1);
} else {
  console.log('ALL 30 QUESTIONS FULLY VALIDATED! PERFECT MATCH!');
}
