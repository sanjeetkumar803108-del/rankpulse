const fs = require('fs');

const questions = [
  {"key": "insomeappropriateunitstimeandpositionrelationofamovingparticleisgivenbytheaccelerationoftheparticleis", "id": "paper-2025-NEET_2025_Question_Paper_with_Answer_Key_pdf-q146", "paper": "paper-2025-NEET_2025_Question_Paper_with_Answer_Key_pdf.json", "ans": "D"},
  {"key": "amodelforquantizedmotionofanelectroninauniformmagneticfieldstatesthatthefluxpassingthroughtheorbitoftheelectroniswhereisanintegerisplancksconstantandisthemagnitudeofelectronschargeaccordingtothemodelthemagneticmomentofanelectroninitslowestenergystatewillbeisthemassoftheelectron", "id": "paper-2025-NEET_2025_Question_Paper_with_Answer_Key_pdf-q147", "paper": "paper-2025-NEET_2025_Question_Paper_with_Answer_Key_pdf.json", "ans": "D"},
  {"key": "amicroscopehasanobjectiveoffocallength2cmeyepieceoffocallength4cmandthetubelengthof40cmifthedistanceofdistinctvisionofeyeis25cmthemagnificationinthemicroscopeis", "id": "paper-2025-NEET_2025_Question_Paper_with_Answer_Key_pdf-q148", "paper": "paper-2025-NEET_2025_Question_Paper_with_Answer_Key_pdf.json", "ans": "D"},
  {"key": "therearetwoinclinedsurfacesofequallengthandsameangleofinclinationwiththehorizontaloneofthemisroughandtheotherisperfectlysmoothagivenbodytakes2timesasmuchtimetoslidedownonroughsurfacethanonthesmoothsurfacethecoefficientofkineticfrictionbetweentheobjectandtheroughsurfaceiscloseto", "id": "paper-2025-NEET_2025_Question_Paper_with_Answer_Key_pdf-q149", "paper": "paper-2025-NEET_2025_Question_Paper_with_Answer_Key_pdf.json", "ans": "B"},
  {"key": "afullwaverectifiercircuitwithdiodesandisshowninthefigureifinputsupplyvoltageinvoltthenat", "id": "paper-2025-NEET_2025_Question_Paper_with_Answer_Key_pdf-q150", "paper": "paper-2025-NEET_2025_Question_Paper_with_Answer_Key_pdf.json", "ans": "D"},
  {"key": "twoidenticalchargedconductingspheresandhavetheircentresseparatedbyacertaindistancechargeoneachsphereisandtheforceofrepulsionbetweenthemisathirdidenticalunchargedconductingsphereisbroughtincontactwithspherefirstandthenwithandfinallyremovedfrombothnewforceofrepulsionbetweenspheresandradiiofandarenegligiblecomparedtothedistanceofseparationsothatforcalculatingforcebetweenthemtheycanbeconsideredaspointchargesisbestgivenas", "id": "paper-2025-NEET_2025_Question_Paper_with_Answer_Key_pdf-q152", "paper": "paper-2025-NEET_2025_Question_Paper_with_Answer_Key_pdf.json", "ans": "B"},
  {"key": "whichofthefollowingoptionsrepresentthevariationofphotoelectriccurrentwithpropertyoflightshownonthexaxis", "id": "paper-2025-NEET_2025_Question_Paper_with_Answer_Key_pdf-q157", "paper": "paper-2025-NEET_2025_Question_Paper_with_Answer_Key_pdf.json", "ans": "C"},
  {"key": "twoidenticalpointmassesandsuspendedfromtwoseparatemasslessspringsofspringconstantsandrespectivelyoscillateverticallyiftheirmaximumspeedsarethesametheratiooftheamplitudeofmasstotheamplitudeofmassis", "id": "paper-2025-NEET_2025_Question_Paper_with_Answer_Key_pdf-q159", "paper": "paper-2025-NEET_2025_Question_Paper_with_Answer_Key_pdf.json", "ans": "B"},
  {"key": "twogasesandarefilledatthesamepressureinseparatecylinderswithmovablepistonsofradiusandrespectivelyonsupplyinganequalamountofheattoboththesystemsreversiblyunderconstantpressurethepistonsofgasandaredisplacedby16cmand9cmrespectivelyifthechangeintheirinternalenergyisthesamethentheratioisequalto", "id": "paper-2025-NEET_2025_Question_Paper_with_Answer_Key_pdf-q163", "paper": "paper-2025-NEET_2025_Question_Paper_with_Answer_Key_pdf.json", "ans": "D"},
  {"key": "theradiusofmartianorbitaroundthesunisabout4timestheradiusoftheorbitofmercurythemartianyearis687earthdaysthenwhichofthefollowingisthelengthof1yearonmercury", "id": "paper-2025-NEET_2025_Question_Paper_with_Answer_Key_pdf-q168", "paper": "paper-2025-NEET_2025_Question_Paper_with_Answer_Key_pdf.json", "ans": "C"},
  {"key": "aphotonandanelectronmasshavethesameenergytheratiophotonelectronoftheirdebrogliewavelengthsisisthespeedoflight", "id": "paper-2025-NEET_2025_Question_Paper_with_Answer_Key_pdf-q170", "paper": "paper-2025-NEET_2025_Question_Paper_with_Answer_Key_pdf.json", "ans": "A"},
  {"key": "considerawatertankshowninthefigureithasonewallatandcanbetakentobeverywideinthedirectionwhenfilledwithaliquidofsurfacetensionanddensitytheliquidsurfacemakesanglewiththeaxisatifistheheightofthesurfacethentheequationforistakeistheaccelerationduetogravity", "id": "paper-2025-NEET_2025_Question_Paper_with_Answer_Key_pdf-q180", "paper": "paper-2025-NEET_2025_Question_Paper_with_Answer_Key_pdf.json", "ans": "D"},
  {"key": "thespeedoflightinvacuumistakenasunityiflighttakes6min40storeachtheearthfromthesunthedistancebetweenthesunandtheearthinnewunitis", "id": "paper-2026-NEET_2026_Question_Paper_with_Answer_Key_pdf-q136", "paper": "paper-2026-NEET_2026_Question_Paper_with_Answer_Key_pdf.json", "ans": "D"},
  {"key": "matchlistiwithlistiilistilistiiayoungsmodulusibcompressibilityiicbulkmodulusiiidpoissonsratioivchoosethecorrectanswerfromtheoptionsgivenbelow", "id": "paper-2026-NEET_2026_Question_Paper_with_Answer_Key_pdf-q137", "paper": "paper-2026-NEET_2026_Question_Paper_with_Answer_Key_pdf.json", "ans": "D"},
  {"key": "thecurrentinthecircuitshownbelowisalldiodesareidealandidentical", "id": "paper-2026-NEET_2026_Question_Paper_with_Answer_Key_pdf-q138", "paper": "paper-2026-NEET_2026_Question_Paper_with_Answer_Key_pdf.json", "ans": "D"},
  {"key": "theangularspeedofaflywheelisincreasedfrom600rpmto1200rpmin10sthenumberofrevolutionscompletedbytheflywheelduringthistimeis", "id": "paper-2026-NEET_2026_Question_Paper_with_Answer_Key_pdf-q139", "paper": "paper-2026-NEET_2026_Question_Paper_with_Answer_Key_pdf.json", "ans": "C"},
  {"key": "forasimplependulumhavingtimeperiodthevariationofkineticenergykewithtimeisrepresentedby", "id": "paper-2026-NEET_2026_Question_Paper_with_Answer_Key_pdf-q140", "paper": "paper-2026-NEET_2026_Question_Paper_with_Answer_Key_pdf.json", "ans": "C"},
  {"key": "aresistorisconnectedtoabatteryof12vemfandinternalresistanceifthecurrentinthecircuitis06atheterminalvoltageofthebatteryis", "id": "paper-2026-NEET_2026_Question_Paper_with_Answer_Key_pdf-q141", "paper": "paper-2026-NEET_2026_Question_Paper_with_Answer_Key_pdf.json", "ans": "D"},
  {"key": "aflaskcontainsargonandchlorineintheratioofbymassthetemperatureofthemixtureistheratioofrootmeansquarespeedofthemoleculesofthetwogasesisatomicmassofargonandmolecularmassofchlorine", "id": "paper-2026-NEET_2026_Question_Paper_with_Answer_Key_pdf-q142", "paper": "paper-2026-NEET_2026_Question_Paper_with_Answer_Key_pdf.json", "ans": "A"},
  {"key": "arayofmonochromaticlightispassingthroughanequilateralprismasshowninthefiguretherefractedrayisparalleltoitsbaseandtheangleofincidenceisthentheangleofdeviationis", "id": "paper-2026-NEET_2026_Question_Paper_with_Answer_Key_pdf-q143", "paper": "paper-2026-NEET_2026_Question_Paper_with_Answer_Key_pdf.json", "ans": "C"},
  {"key": "matchlistiwithlistiilistilistiiaidebrogliewavelengthbdiffractionandinterferenceiiparticlenatureoflightciiiwavenatureoflightdcomptoneffectivenergyofphoton", "id": "paper-2026-NEET_2026_Question_Paper_with_Answer_Key_pdf-q144", "paper": "paper-2026-NEET_2026_Question_Paper_with_Answer_Key_pdf.json", "ans": "D"},
  {"key": "inthefirstexcitedstateofhydrogenatomtheenergyofitselectronis34evtheradialdistanceoftheelectronfromthehydrogennucleusinthiscaseisapproximatelytakeand", "id": "paper-2026-NEET_2026_Question_Paper_with_Answer_Key_pdf-q145", "paper": "paper-2026-NEET_2026_Question_Paper_with_Answer_Key_pdf.json", "ans": "C"},
  {"key": "aboxofmass15kgiskeptonthefloorofastationarytrolleythecoefficientofstaticfrictionbetweentheboxandthetrolleyis012keepingtheboxinstationarystateoverthetrolleythemaximumaccelerationwithwhichthetrolleycanbemovedhorizontallyinis", "id": "paper-2026-NEET_2026_Question_Paper_with_Answer_Key_pdf-q146", "paper": "paper-2026-NEET_2026_Question_Paper_with_Answer_Key_pdf.json", "ans": "D"},
  {"key": "fivecapacitorsofcapacitancesandareconnectedasshownalongwithabatteryof50vtheequivalentcapacitanceandthechargesoneachcapacitorrespectivelyare", "id": "paper-2026-NEET_2026_Question_Paper_with_Answer_Key_pdf-q147", "paper": "paper-2026-NEET_2026_Question_Paper_with_Answer_Key_pdf.json", "ans": "B"},
  {"key": "theamountofworkdonetoraiseamassfromthesurfaceoftheearthtoaheightequaltotheradiusoftheearthwillbe", "id": "paper-2026-NEET_2026_Question_Paper_with_Answer_Key_pdf-q148", "paper": "paper-2026-NEET_2026_Question_Paper_with_Answer_Key_pdf.json", "ans": "D"}
];

const paperCache = {};
function getPaper(p) {
  if (!paperCache[p]) {
    paperCache[p] = JSON.parse(fs.readFileSync('public/neet_pyqs_json/' + p, 'utf8'));
  }
  return paperCache[p];
}

const detailed = questions.map((q, idx) => {
  const paperData = getPaper(q.paper);
  const found = paperData.find(item => item.id === q.id);
  return {
    index: idx + 1,
    key: q.key,
    id: q.id,
    ans: q.ans,
    paper: q.paper,
    prompt: found ? found.prompt : null,
    options: found ? found.options : null,
    solution: found ? found.solution : null,
    images: found ? found.images : null
  };
});

fs.writeFileSync('batch12_raw_extracted.json', JSON.stringify(detailed, null, 2));
console.log('Extracted ' + detailed.length + ' questions successfully.');
