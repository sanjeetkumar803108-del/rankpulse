const fs = require('fs');

const f2024 = fs.readFileSync('scratch_update_neet_2024.cjs', 'utf8');
const f2024_re = fs.readFileSync('scratch_update_neet_2024_re.cjs', 'utf8');
const f2025 = fs.readFileSync('scratch_update_neet_2025.cjs', 'utf8');

function getSolutions(fileContent) {
  // eval the solutions object safely or extract it
  const start = fileContent.indexOf('const solutions = {');
  if (start === -1) return {};
  const end = fileContent.lastIndexOf('};');
  const code = fileContent.substring(start, end + 2) + '\nmodule.exports = solutions;';
  const tmpFile = 'tmp_solutions_' + Math.random().toString(36).substring(7) + '.cjs';
  fs.writeFileSync(tmpFile, code);
  const sol = require('./' + tmpFile);
  fs.unlinkSync(tmpFile);
  return sol;
}

const sol2024 = getSolutions(f2024);
const sol2024_re = getSolutions(f2024_re);
const sol2025 = getSolutions(f2025);

const allSols = Object.assign({}, sol2024, sol2024_re, sol2025);

const list = [
  {"key": "matchlistiwithlistiilistilistiispectrallinesofhydrogenfortransitionsfromwavelengthsnmatoi4102btoii4341ctoiii6563dtoiv4861choosethecorrectanswerfromtheoptionsgivenbelow", "id": "paper-2024-NEET_2024_Question_Paper_with_Answer_Key_pdf-q176", "ans": "B"},
  {"key": "matchlistiwithlistiilistilistiimaterialsusceptibilitychiadiamagneticibferromagneticiicparamagneticiiidnonmagneticivasmallpositivenumberchoosethecorrectanswerfromtheoptionsgivenbelow", "id": "paper-2024-NEET_2024_Question_Paper_with_Answer_Key_pdf-q178", "ans": "A"},
  {"key": "ifrepresentsthemotionofaparticleexecutingsimpleharmonicmotiontheamplitudeandtimeperiodofmotionrespectivelyare", "id": "paper-2024-NEET_2024_Question_Paper_with_Answer_Key_pdf-q181", "ans": "B"},
  {"key": "theoutputofthegivenlogicgateissimilartotheoutputofana", "id": "paper-2024-NEET_2024_Question_Paper_with_Answer_Key_pdf-q183", "ans": "D"},
  {"key": "theminimumenergyrequiredtolaunchasatelliteofmassfromthesurfaceofearthofmassandradiusinacircularorbitatanaltitudeoffromthesurfaceoftheearthis", "id": "paper-2024-NEET_2024_Question_Paper_with_Answer_Key_pdf-q194", "ans": "A"},
  {"key": "anironbaroflengthhasmagneticmomentitisbentatthemiddleofitslengthsuchthatthetwoarmsmakeananglewitheachotherthemagneticmomentofthisnewmagnetis", "id": "paper-2024-NEET_2024_Question_Paper_with_Answer_Key_pdf-q198", "ans": "B"},
  {"key": "aforcedefinedbyactsonaparticleatagiventimethefactorwhichisdimensionlessifandareconstantsis", "id": "paper-2024-NEET_2024_Question_Paper_with_Answer_Key_pdf-q200", "ans": "B"},
  {"key": "theincorrectrelationforadiamagneticmaterialallthesymbolscarrytheirusualmeaningandisasmallpositivenumberis", "id": "paper-2024-NEET_2024__Re_Examination__Question_Paper_with_Answer_Key_pdf-q154", "ans": "D"},
  {"key": "anobjectfallsfromaheightofabovethegroundafterstrikingthegrounditlosesofitskineticenergytheheightuptowhichtheobjectcanreboundfromthegroundis", "id": "paper-2024-NEET_2024__Re_Examination__Question_Paper_with_Answer_Key_pdf-q159", "ans": "D"},
  {"key": "astepuptransformerisconnectedtoanacmainssupplyoftooperateatwattthecurrentinthesecondarycircuitignoringthepowerlossinthetransformeris", "id": "paper-2024-NEET_2024__Re_Examination__Question_Paper_with_Answer_Key_pdf-q164", "ans": "A"},
  {"key": "auniformmetalwireoflengthhasresistancenowthiswireisstretchedtoalengthandthenbenttoformaperfectcircletheequivalentresistanceacrossanyarbitrarydiameterofthatcircleis", "id": "paper-2024-NEET_2024__Re_Examination__Question_Paper_with_Answer_Key_pdf-q171", "ans": "A"},
  {"key": "thepitchofanerrorfreescrewgaugeisandthereare100divisionsonthecircularscalewhilemeasuringthediameterofathickwirethepitchscalereadsandrddivisiononthecircularscalecoincideswiththereferencelinethediameterofthewireis", "id": "paper-2024-NEET_2024__Re_Examination__Question_Paper_with_Answer_Key_pdf-q177", "ans": "B"},
  {"key": "iftheratioofrelativepermeabilityandrelativepermittivityofauniformmediumistheratioofthemagnitudesofelectricfieldintensitytothemagneticfieldintensityofanemwavepropagatinginthatmediumisgiventhat", "id": "paper-2024-NEET_2024__Re_Examination__Question_Paper_with_Answer_Key_pdf-q186", "ans": "C"},
  {"key": "thevalueofelectricpotentialatadistanceoffromthepointchargeisgiven", "id": "paper-2024-NEET_2024__Re_Examination__Question_Paper_with_Answer_Key_pdf-q187", "ans": "D"},
  {"key": "thepotentialenergyofaparticlemovingalongdirectionvariesasthedimensionsofare", "id": "paper-2024-NEET_2024__Re_Examination__Question_Paper_with_Answer_Key_pdf-q190", "ans": "C"},
  {"key": "aparallelplatecapacitormadeofcircularplatesisbeingchargedsuchthatthesurfacechargedensityonitsplatesisincreasingataconstantratewithtimethemagneticfieldarisingduetodisplacementcurrentis", "id": "paper-2025-NEET_2025_Question_Paper_with_Answer_Key_pdf-q136", "ans": "A"},
  {"key": "anelectricdipolewithdipolemomentisalignedwiththedirectionofauniformelectricfieldofmagnitudethedipoleisthenrotatedthroughanangleofwithrespecttotheelectricfieldthechangeinthepotentialenergyofthedipoleis", "id": "paper-2025-NEET_2025_Question_Paper_with_Answer_Key_pdf-q137", "ans": "D"},
  {"key": "aballofmass05kgisdroppedfromaheightof40mtheballhitsthegroundandrisestoaheightof10mtheimpulseimpartedtotheballduringitscollisionwiththegroundistake", "id": "paper-2025-NEET_2025_Question_Paper_with_Answer_Key_pdf-q138", "ans": "C"},
  {"key": "theintensityoftransmittedlightwhenapolaroidsheetplacedbetweentwocrossedpolaroidsatfromthepolarizationaxisofoneofthepolaroidsisistheintensityofpolarisedlightafterpassingthroughthefirstpolaroid", "id": "paper-2025-NEET_2025_Question_Paper_with_Answer_Key_pdf-q139", "ans": "A"},
  {"key": "thekineticenergiesoftwosimilarcarsandare100jand225jrespectivelyonapplyingbrakescarstopsafter1000mandcarstopsafter1500mifandaretheforcesappliedbythebrakesoncarsandrespectivelythentheratioofis", "id": "paper-2025-NEET_2025_Question_Paper_with_Answer_Key_pdf-q140", "ans": "D"},
  {"key": "thecurrentpassingthroughthebatteryinthegivencircuitis", "id": "paper-2025-NEET_2025_Question_Paper_with_Answer_Key_pdf-q141", "ans": "D"},
  {"key": "threeidenticalheatconductingrodsareconnectedinseriesasshowninthefiguretherodsonthesideshavethermalconductivitywhilethatinthemiddlehasthermalconductivitytheleftendofthecombinationismaintainedattemperatureandtherightendattherodsarethermallyinsulatedfromoutsideinsteadystatetemperatureattheleftjunctionisandthatattherightjunctionistheratiois", "id": "paper-2025-NEET_2025_Question_Paper_with_Answer_Key_pdf-q142", "ans": "A"},
  {"key": "inanoscillatingspringmasssystemaspringisconnectedtoaboxfilledwithsandastheboxoscillatessandleaksslowlyoutoftheboxverticallysothattheaveragefrequencyandaverageamplitudeofthesystemchangewithtimewhichoneofthefollowingoptionsschematicallydepictsthesechangescorrectly", "id": "paper-2025-NEET_2025_Question_Paper_with_Answer_Key_pdf-q143", "ans": "D"},
  {"key": "isapartofanelectricalcircuitseefigurethepotentialdifferenceattheinstantwhencurrentandisincreasingatarateofsecondis", "id": "paper-2025-NEET_2025_Question_Paper_with_Answer_Key_pdf-q144", "ans": "B"},
  {"key": "aparticleofmassismovingaroundtheoriginwithaconstantforcepullingittowardstheoriginifbohrmodelisusedtodescribeitsmotiontheradiusofthethorbitandtheparticlesspeedintheorbitdependonas", "id": "paper-2025-NEET_2025_Question_Paper_with_Answer_Key_pdf-q145", "ans": "A"}
];

const mapped = list.map((item, i) => {
  return {
    index: i + 1,
    key: item.key,
    id: item.id,
    ans: item.ans,
    solution: allSols[item.id] || null
  };
});

fs.writeFileSync('batch11_mapped_solutions.json', JSON.stringify(mapped, null, 2));
console.log('Mapped count:', mapped.filter(x => x.solution !== null).length, 'out of', mapped.length);
