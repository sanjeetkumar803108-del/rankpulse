const fs = require("fs");
const path = require("path");

const list = [
  {"key": "matchlistiwithlistiilistilistiispectrallinesofhydrogenfortransitionsfromwavelengthsnmatoi4102btoii4341ctoiii6563dtoiv4861choosethecorrectanswerfromtheoptionsgivenbelow", "id": "paper-2024-NEET_2024_Question_Paper_with_Answer_Key_pdf-q176", "paper": "paper-2024-NEET_2024_Question_Paper_with_Answer_Key_pdf.json", "ans": "B"},
  {"key": "matchlistiwithlistiilistilistiimaterialsusceptibilitychiadiamagneticibferromagneticiicparamagneticiiidnonmagneticivasmallpositivenumberchoosethecorrectanswerfromtheoptionsgivenbelow", "id": "paper-2024-NEET_2024_Question_Paper_with_Answer_Key_pdf-q178", "paper": "paper-2024-NEET_2024_Question_Paper_with_Answer_Key_pdf.json", "ans": "A"},
  {"key": "ifrepresentsthemotionofaparticleexecutingsimpleharmonicmotiontheamplitudeandtimeperiodofmotionrespectivelyare", "id": "paper-2024-NEET_2024_Question_Paper_with_Answer_Key_pdf-q181", "paper": "paper-2024-NEET_2024_Question_Paper_with_Answer_Key_pdf.json", "ans": "B"},
  {"key": "theoutputofthegivenlogicgateissimilartotheoutputofana", "id": "paper-2024-NEET_2024_Question_Paper_with_Answer_Key_pdf-q183", "paper": "paper-2024-NEET_2024_Question_Paper_with_Answer_Key_pdf.json", "ans": "D"},
  {"key": "theminimumenergyrequiredtolaunchasatelliteofmassfromthesurfaceofearthofmassandradiusinacircularorbitatanaltitudeoffromthesurfaceoftheearthis", "id": "paper-2024-NEET_2024_Question_Paper_with_Answer_Key_pdf-q194", "paper": "paper-2024-NEET_2024_Question_Paper_with_Answer_Key_pdf.json", "ans": "A"},
  {"key": "anironbaroflengthhasmagneticmomentitisbentatthemiddleofitslengthsuchthatthetwoarmsmakeananglewitheachotherthemagneticmomentofthisnewmagnetis", "id": "paper-2024-NEET_2024_Question_Paper_with_Answer_Key_pdf-q198", "paper": "paper-2024-NEET_2024_Question_Paper_with_Answer_Key_pdf.json", "ans": "B"},
  {"key": "aforcedefinedbyactsonaparticleatagiventimethefactorwhichisdimensionlessifandareconstantsis", "id": "paper-2024-NEET_2024_Question_Paper_with_Answer_Key_pdf-q200", "paper": "paper-2024-NEET_2024_Question_Paper_with_Answer_Key_pdf.json", "ans": "B"},
  {"key": "theincorrectrelationforadiamagneticmaterialallthesymbolscarrytheirusualmeaningandisasmallpositivenumberis", "id": "paper-2024-NEET_2024__Re_Examination__Question_Paper_with_Answer_Key_pdf-q154", "paper": "paper-2024-NEET_2024__Re_Examination__Question_Paper_with_Answer_Key_pdf.json", "ans": "D"},
  {"key": "anobjectfallsfromaheightofabovethegroundafterstrikingthegrounditlosesofitskineticenergytheheightuptowhichtheobjectcanreboundfromthegroundis", "id": "paper-2024-NEET_2024__Re_Examination__Question_Paper_with_Answer_Key_pdf-q159", "paper": "paper-2024-NEET_2024__Re_Examination__Question_Paper_with_Answer_Key_pdf.json", "ans": "D"},
  {"key": "astepuptransformerisconnectedtoanacmainssupplyoftooperateatwattthecurrentinthesecondarycircuitignoringthepowerlossinthetransformeris", "id": "paper-2024-NEET_2024__Re_Examination__Question_Paper_with_Answer_Key_pdf-q164", "paper": "paper-2024-NEET_2024__Re_Examination__Question_Paper_with_Answer_Key_pdf.json", "ans": "A"},
  {"key": "auniformmetalwireoflengthhasresistancenowthiswireisstretchedtoalengthandthenbenttoformaperfectcircletheequivalentresistanceacrossanyarbitrarydiameterofthatcircleis", "id": "paper-2024-NEET_2024__Re_Examination__Question_Paper_with_Answer_Key_pdf-q171", "paper": "paper-2024-NEET_2024__Re_Examination__Question_Paper_with_Answer_Key_pdf.json", "ans": "A"},
  {"key": "thepitchofanerrorfreescrewgaugeisandthereare100divisionsonthecircularscalewhilemeasuringthediameterofathickwirethepitchscalereadsandrddivisiononthecircularscalecoincideswiththereferencelinethediameterofthewireis", "id": "paper-2024-NEET_2024__Re_Examination__Question_Paper_with_Answer_Key_pdf-q177", "paper": "paper-2024-NEET_2024__Re_Examination__Question_Paper_with_Answer_Key_pdf.json", "ans": "B"},
  {"key": "iftheratioofrelativepermeabilityandrelativepermittivityofauniformmediumistheratioofthemagnitudesofelectricfieldintensitytothemagneticfieldintensityofanemwavepropagatinginthatmediumisgiventhat", "id": "paper-2024-NEET_2024__Re_Examination__Question_Paper_with_Answer_Key_pdf-q186", "paper": "paper-2024-NEET_2024__Re_Examination__Question_Paper_with_Answer_Key_pdf.json", "ans": "C"},
  {"key": "thevalueofelectricpotentialatadistanceoffromthepointchargeisgiven", "id": "paper-2024-NEET_2024__Re_Examination__Question_Paper_with_Answer_Key_pdf-q187", "paper": "paper-2024-NEET_2024__Re_Examination__Question_Paper_with_Answer_Key_pdf.json", "ans": "D"},
  {"key": "thepotentialenergyofaparticlemovingalongdirectionvariesasthedimensionsofare", "id": "paper-2024-NEET_2024__Re_Examination__Question_Paper_with_Answer_Key_pdf-q190", "paper": "paper-2024-NEET_2024__Re_Examination__Question_Paper_with_Answer_Key_pdf.json", "ans": "C"},
  {"key": "aparallelplatecapacitormadeofcircularplatesisbeingchargedsuchthatthesurfacechargedensityonitsplatesisincreasingataconstantratewithtimethemagneticfieldarisingduetodisplacementcurrentis", "id": "paper-2025-NEET_2025_Question_Paper_with_Answer_Key_pdf-q136", "paper": "paper-2025-NEET_2025_Question_Paper_with_Answer_Key_pdf.json", "ans": "A"},
  {"key": "anelectricdipolewithdipolemomentisalignedwiththedirectionofauniformelectricfieldofmagnitudethedipoleisthenrotatedthroughanangleofwithrespecttotheelectricfieldthechangeinthepotentialenergyofthedipoleis", "id": "paper-2025-NEET_2025_Question_Paper_with_Answer_Key_pdf-q137", "paper": "paper-2025-NEET_2025_Question_Paper_with_Answer_Key_pdf.json", "ans": "D"},
  {"key": "aballofmass05kgisdroppedfromaheightof40mtheballhitsthegroundandrisestoaheightof10mtheimpulseimpartedtotheballduringitscollisionwiththegroundistake", "id": "paper-2025-NEET_2025_Question_Paper_with_Answer_Key_pdf-q138", "paper": "paper-2025-NEET_2025_Question_Paper_with_Answer_Key_pdf.json", "ans": "C"},
  {"key": "theintensityoftransmittedlightwhenapolaroidsheetplacedbetweentwocrossedpolaroidsatfromthepolarizationaxisofoneofthepolaroidsisistheintensityofpolarisedlightafterpassingthroughthefirstpolaroid", "id": "paper-2025-NEET_2025_Question_Paper_with_Answer_Key_pdf-q139", "paper": "paper-2025-NEET_2025_Question_Paper_with_Answer_Key_pdf.json", "ans": "A"},
  {"key": "thekineticenergiesoftwosimilarcarsandare100jand225jrespectivelyonapplyingbrakescarstopsafter1000mandcarstopsafter1500mifandaretheforcesappliedbythebrakesoncarsandrespectivelythentheratioofis", "id": "paper-2025-NEET_2025_Question_Paper_with_Answer_Key_pdf-q140", "paper": "paper-2025-NEET_2025_Question_Paper_with_Answer_Key_pdf.json", "ans": "D"},
  {"key": "thecurrentpassingthroughthebatteryinthegivencircuitis", "id": "paper-2025-NEET_2025_Question_Paper_with_Answer_Key_pdf-q141", "paper": "paper-2025-NEET_2025_Question_Paper_with_Answer_Key_pdf.json", "ans": "D"},
  {"key": "threeidenticalheatconductingrodsareconnectedinseriesasshowninthefiguretherodsonthesideshavethermalconductivitywhilethatinthemiddlehasthermalconductivitytheleftendofthecombinationismaintainedattemperatureandtherightendattherodsarethermallyinsulatedfromoutsideinsteadystatetemperatureattheleftjunctionisandthatattherightjunctionistheratiois", "id": "paper-2025-NEET_2025_Question_Paper_with_Answer_Key_pdf-q142", "paper": "paper-2025-NEET_2025_Question_Paper_with_Answer_Key_pdf.json", "ans": "A"},
  {"key": "inanoscillatingspringmasssystemaspringisconnectedtoaboxfilledwithsandastheboxoscillatessandleaksslowlyoutoftheboxverticallysothattheaveragefrequencyandaverageamplitudeofthesystemchangewithtimewhichoneofthefollowingoptionsschematicallydepictsthesechangescorrectly", "id": "paper-2025-NEET_2025_Question_Paper_with_Answer_Key_pdf-q143", "paper": "paper-2025-NEET_2025_Question_Paper_with_Answer_Key_pdf.json", "ans": "D"},
  {"key": "isapartofanelectricalcircuitseefigurethepotentialdifferenceattheinstantwhencurrentandisincreasingatarateofsecondis", "id": "paper-2025-NEET_2025_Question_Paper_with_Answer_Key_pdf-q144", "paper": "paper-2025-NEET_2025_Question_Paper_with_Answer_Key_pdf.json", "ans": "B"},
  {"key": "aparticleofmassismovingaroundtheoriginwithaconstantforcepullingittowardstheoriginifbohrmodelisusedtodescribeitsmotiontheradiusofthethorbitandtheparticlesspeedintheorbitdependonas", "id": "paper-2025-NEET_2025_Question_Paper_with_Answer_Key_pdf-q145", "paper": "paper-2025-NEET_2025_Question_Paper_with_Answer_Key_pdf.json", "ans": "A"}
];

const results = [];
const cache = {};

for (const item of list) {
  if (!cache[item.paper]) {
    const p = path.join("public", "neet_pyqs_json", item.paper);
    cache[item.paper] = JSON.parse(fs.readFileSync(p, "utf-8"));
  }
  const paperData = cache[item.paper];
  const qNum = parseInt(item.id.split("-q")[1]);
  let q = null;
  const questionsList = paperData.questions || (Array.isArray(paperData) ? paperData : []);
  q = questionsList.find(x => x.question_number === qNum || x.id === item.id);
  
  results.push({
    key: item.key,
    id: item.id,
    ans: item.ans,
    q: q || null
  });
}

fs.writeFileSync("batch11_raw_extracted.json", JSON.stringify(results, null, 2));
console.log("Extracted " + results.length + " questions.");
