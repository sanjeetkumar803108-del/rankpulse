const fs = require('fs');
require('./validate_batch6.cjs');
const batch6 = JSON.parse(fs.readFileSync('batch6_result.json', 'utf8'));

const userQuestions = [
  { key: 'theescapevelocityfromtheearthssurfaceisvtheescapevelocityfromthesurfaceofanotherplanethavingaradiusfourtimesthatofearthandsamemassdensityis', ans: 'A' },
  { key: 'anelectromagneticwaveofwavelengthisincidentonaphotosensitivesurfaceofnegligibleworkfunctionifmmassisofphotoelectronemittedfromthesurfacehasdebrogliewavelengthdthen', ans: 'D' },
  { key: 'alensoflargefocallengthandlargeapertureisbestsuitedasanobjectiveofanastronomicaltelescopesince', ans: 'D' },
  { key: 'twochargedsphericalconductorsofradiusr1andr2areconnectedbyawirethentheratioofsurfacechargedensitiesofthespheres12is', ans: 'C' },
  { key: 'foraplaneelectromagneticwavepropagatinginxdirectionwhichoneofthefollowingcombinationgivesthecorrectpossibledirectionsforelectricfieldeandmagneticfieldbrespectively', ans: 'C' },
  { key: 'acupofcoffeecoolsfrom90cto80cintminuteswhentheroomtemperatureis20cthetimetakenbyasimilarcupofcoffeetocoolfrom80cto60cataroomtemperaturesameat20cis', ans: 'C' },
  { key: 'theequivalentcapacitanceofthecombinationshowninthefigureis', ans: 'C' },
  { key: 'ifforcefaccelerationaandtimetarechosenasthefundamentalphysicalquantitiesfindthedimensionsofenergy', ans: 'C' },
  { key: 'asmallblockslidesdownonasmoothinclinedplanestartingfromrestattimet0letsnbethedistancetravelledbytheblockintheintervaltn1totnthentheratiois', ans: 'C' },
  { key: 'fromacircularringofmassmandradiusranarccorrespondingtoa90sectorisremovedthemomentofinertiaoftheremainingpartoftheringaboutanaxispassingthroughthecenteroftheringandperpendiculartotheplaneoftheringisktimesmr2thenthevalueofkis', ans: 'B' },
  { key: 'threeresistorshavingresistancesr1r2andr3areconnectedasshowninthegivencircuittheratioofcurrentsintermsofresistancesusedinthecircuitis', ans: 'C' },
  { key: 'aballofmass015kgisdroppedfromaheight10mstrikesthegroundandreboundstothesameheightthemagnitudeofimpulseimpartedtotheballisg10ms2nearly', ans: 'C' },
  { key: 'aparticleofmassmisprojectedwithavelocitykvek1fromthesurfaceoftheearthveescapevelocitythemaximumheightabovethesurfacereachedbytheparticleis', ans: 'A' },
  { key: 'matchlistiwithlistiilistilistiielectromagneticwaveswavelengthaamradiowavesimbmicrowavesiimcinfraredradiationsiiimdxraysivmchoosethecorrectanswerfromtheoptionsgivenbelow', ans: 'D' },
  { key: 'anidealgasundergoesfourdifferentprocessesfromthesameinitialstateasshowninthefigurebelowthoseprocessesareadiabaticisothermalisobaricandisochoricthecurvewhichrepresentstheadiabaticprocessamong123and4is', ans: 'B' },
  { key: 'theangularspeedofaflywheelmovingwithuniformangularaccelerationchangesfrom1200rpmto3120rpmin16secondstheangularaccelerationinrads2is', ans: 'B' },
  { key: 'inthegivencircuitsabandcthepotentialdropacrossthetwopnjunctionsareequalin', ans: 'D' },
  { key: 'abiconvexlenshasradiiofcurvature20cmeachiftherefractiveindexofthematerialofthelensis15thepowerofthelensis', ans: 'C' },
  { key: 'asthetemperatureincreasestheelectricalresistance', ans: 'C' },
  { key: 'asphericalballisdroppedinalongcolumnofahighlyviscousliquidthecurveinthegraphshownwhichrepresentsthespeedoftheballvasafunctionoftimetis', ans: 'B' },
  { key: 'thedimensionsmlt2a2belongtothe', ans: 'C' },
  { key: 'inhalfwaverectificationiftheinputfrequencyis60hzthentheoutputfrequencywouldbe', ans: 'C' },
  { key: 'iftheinitialtensiononastretchedstringisdoubledthentheratiooftheinitialandfinalspeedsofatransversewavealongthestringis', ans: 'C' },
  { key: 'ashellofmassmisatrestinitiallyitexplodesintothreefragmentshavingmassintheratio221ifthefragmentshavingequalmassflyoffalongmutuallyperpendiculardirectionswithspeedvthespeedofthethirdlighterfragmentis', ans: 'C' },
  { key: 'twoobjectsofmass10kgand20kgrespectivelyareconnectedtothetwoendsofarigidrodoflength10mwithnegligiblemassthedistanceofthecenterofmassofthesystemfromthe10kgmassis', ans: 'B' }
];

console.log('Batch count:', batch6.length);
if (batch6.length !== 25) {
  console.error('ERROR: count is not 25');
  process.exit(1);
}

let errors = 0;
batch6.forEach((item, idx) => {
  const expected = userQuestions[idx];
  if (item.key !== expected.key) {
    console.error(`Mismatch key at idx ${idx}: ${item.key} vs ${expected.key}`);
    errors++;
  }
  if (!item.steps || item.steps.length < 2 || item.steps.length > 3) {
    console.error(`Invalid steps length at ${item.key}: ${item.steps ? item.steps.length : 'none'}`);
    errors++;
  }
  const noteExpectedPhrase = `Option (${expected.ans}) bilkul sahi hai`;
  if (!item.note.includes(noteExpectedPhrase)) {
    console.error(`Missing note phrase at ${item.key}: expected "${noteExpectedPhrase}", got: "${item.note}"`);
    errors++;
  }
  if (!item.trick || typeof item.trick !== 'string' || item.trick.trim() === '') {
    console.error(`Invalid trick at ${item.key}`);
    errors++;
  }

  // Check for LaTeX
  const allText = JSON.stringify(item);
  const latexRegex = /(\\frac|\\text|\$\$|\\sqrt)/;
  if (latexRegex.test(allText)) {
    console.error(`Potential LaTeX detected in ${item.key}: ${allText.match(latexRegex)[0]}`);
    errors++;
  }
});

if (errors === 0) {
  console.log('ALL 25 QUESTIONS VALIDATED PERFECTLY! ZERO ERRORS!');
} else {
  console.error('Total errors:', errors);
}
