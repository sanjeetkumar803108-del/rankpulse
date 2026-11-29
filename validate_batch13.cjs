const fs = require('fs');

const userKeysAndAns = [
  {key: 'eachsideofametalliccubeofmass5580kgismeasuredtothe90cmkeepingthesignificantfiguresinviewthedensityofthematerialofthecubecanbebestexpressedaswherethevalueofis', ans: 'D'},
  {key: 'thefollowingplotsshowvariationofvelocitywithtimeofaballthrownverticallyupwardandfallingbackwhichofthefollowingplotsisarecorrect', ans: 'A'},
  {key: 'agalvanometerofresistancegivesfullscaledeflectionforacurrentof1maitisconvertedintoanammeterofrangetheshuntrequiredis', ans: 'A'},
  {key: 'thepeakvalueofanalternatingcurrentis5aandfrequencyis60hzhowlongwillthecurrentstartingfromzerotaketoreachthepeakvalue', ans: 'D'},
  {key: 'matchlistiwithlistiilistilistiielectromagneticproductionwaveamicrowaveielectronsinatomsemitlightwhentheymovefromahigherenergyleveltoalowerenergylevelbvisiblelightiiradioactivedecayofnucleuscgammaraysiiivibrationofatomsandmoleculesdinfraredraysivklystronvalveormagnetronvalvechoosethecorrectanswerfromtheoptionsgivenbelow', ans: 'C'},
  {key: 'aphotonandanelectroneachof20evenergymoveinfreespacetheratiooflinearmomentumofelectrontothatofphotonistakespeedoflightchargeofelectronandmassofelectron', ans: 'D'},
  {key: 'waterflowsinastreamlinemotionthroughahorizontalpipeofcircularcrosssectionasshowninthefigurethepressuredifferenceofwaterbetweenandistheareaofcrosssectionatandareandrespectivelytherateofflowofwaterthroughthepipeinistakedensityofwater', ans: 'A'},
  {key: 'athinhorizontaldiscisrotatingaboutaverticalaxispassingthroughitsfixedcentreitsangularmomentumisandcomputedaboutpointsandrespectivelywiththevalueofis', ans: 'D'},
  {key: 'consideralongsolenoidoflengthandradiusifisthenumberofturnsperunitlengthandisthepermeabilityoffreespacetheinductanceofthesolenoidis', ans: 'B'},
  {key: 'thetemperatureofametallicsphereofradiusisincreasedbyasmallamountifthelinearcoefficientofthermalexpansionofthemetalistheapproximateincreaseinthevolumeofthesphereis', ans: 'D'},
  {key: 'considertwocircuitsaandbeachhavingtworesistorsoneofthemhasapositivetemperaturecoefficientofresistancewhiletheotheronehasanegativetemperaturecoefficientasshowninthefigurethecurrentsthroughthesecircuitsaredenotedbyandatinitialtemperaturetheresistanceofthetworesistorsisasthetemperatureisincreasedthecorrectoptionthatdescribesthevariationofcurrentinthesecircuitsis', ans: 'B'},
  {key: 'abeamoflightfallsonametalsurfacesuchthatphotoelectronsaregeneratedifpowerofthelightsourcestartstodecreaselinearlywithtimethenvariationofthephotocurrentandmagnitudeofthestoppingpotentialwithtimeisbestrepresentedby', ans: 'B'},
  {key: 'anidealzenerdiodewithbreakdownvoltageof3visreversebiasedwithanegativeinputvoltagethemagnitudeofvoltagedifferencebetweenpointandis', ans: 'C'},
  {key: 'inthemeasurementofviscosityofliquidsusingterminalvelocityexperimentsphericalballsofsameradiusbuthavingdifferentdensitiesareusedthevariationoftheterminalvelocitywiththeratioofdensityofsphericalballtodensityoftheliquidisbestrepresentedby', ans: 'B'},
  {key: 'twoplanetsandwithequalmasshaveradiiandrespectivelywheretheescapespeedsofandareandrespectivelythenis', ans: 'D'},
  {key: 'anacvoltagevoltisappliedtoaserieslcrcircuitthenthecurrentamplitudeinthiscircuitisgiven', ans: 'B'},
  {key: 'twoidenticalinductorsareconnectedintwodifferentconfigurationsandwhereatimevaryingcurrentisflowingasshowninthefiguretheinducedemfbetweenpointsandforconfigurationisandthatforconfigurationistheratioisneglecttheeffectofmutualinductance', ans: 'A'},
  {key: 'threeidenticalcapacitorsandeachofthecapacitanceareconnectedtoabatteryofvoltageasshowninthefigureiftheenergystoredinthecapacitorandtotalenergystoredinthesystemareandrespectivelythentheratiois', ans: 'A'},
  {key: 'aconductingloopoffiniteresistanceliesontheplanethereisaconstantmagneticfieldinthedirectiontheareaoftheloopvarieswithtimeasinappropriateunitsthefigurethatcorrectlyindicatesthequalitativebehaviourofthepowerdissipatedintheloopasafunctionoftimeis', ans: 'C'},
  {key: 'inanadiabaticexpansionthetemperatureofonemoleofanidealmonatomicgasdecreasesfrom60kto50ktheworkdonebythegasintheprocessistaketheuniversalgasconstantas', ans: 'D'},
  {key: 'aparticleofmassmovesalongahorizontalaxisfromtothecoefficientofkineticfrictionvariesasafunctionofaswhereareconstantsofappropriatedimensionssothatthetotalworkdonebythefrictionalforceduringthemotioniswhereistheaccelerationduetogravitythevalueofis', ans: 'A'},
  {key: 'forsoundwavesifthenumberofnodesforthethharmonicofanopenendedpipeisandthatforthethharmonicofthesamepipewithoneofitsendsclosedistheratiois', ans: 'D'},
  {key: 'onemainscaledivisionofaverniercalliperisequalto1mmandthenumberofdivisionsonthevernierscaleis10whenboththejawstoucheachotherthevernierscaleshiftstotheleftofzeroofthemainscaleinsuchawaythatthvernierdivisioncoincideswithadivisionofthemainscaleifthisverniercallipermeasuresthelengthofthewiretobe1cmtheactuallengthofthewireis', ans: 'A'},
  {key: 'apointchargeisplacedinsideacavitywithinasolidisolatedconductingsphereconsiderpointsandasshowninthefigurewherethemagnitudesoftheelectricfieldsarerespectivelythepointsandareatthesamedistancefromthecenterofthesolidspherethecorrectoptionis', ans: 'C'},
  {key: 'consideraspringmasssimpleharmonicoscillatorinonedimensionthemassoftheparticleisandthespringconstantisatagiveninstanttheextensionofthespringismeterandthespeedoftheparticleisontheplaneifthegraphofasafunctionofisacirclethenthecorrectoptionis', ans: 'C'}
];

const res = JSON.parse(fs.readFileSync('batch13_final_result.json', 'utf8'));

if (res.length !== 25) {
  console.error('Length mismatch:', res.length);
  process.exit(1);
}

let allOk = true;
res.forEach((item, i) => {
  const target = userKeysAndAns[i];
  if (item.key !== target.key) {
    console.error('Key mismatch at ' + i + ': expected ' + target.key + ', got ' + item.key);
    allOk = false;
  }
  if (!Array.isArray(item.steps) || item.steps.length < 2 || item.steps.length > 3) {
    console.error('Steps length invalid at ' + i + ': ' + (item.steps ? item.steps.length : 'none'));
    allOk = false;
  }
  const expectedNoteMatch = 'Option (' + target.ans + ') bilkul sahi hai';
  if (!item.note || !item.note.includes(expectedNoteMatch)) {
    console.error('Note missing expected string ' + expectedNoteMatch + ' at ' + i + ': got ' + item.note);
    allOk = false;
  }
  const latexRegex = /\\frac|\\text|\\sqrt|\\times|\$|\\pm|\\alpha|\\beta|\\gamma|\\theta|\\pi|\\mu|\\sigma|\\omega|\\Delta/;
  const contentText = item.steps.join(' ') + ' ' + item.note + ' ' + item.trick;
  if (latexRegex.test(contentText)) {
    console.error('Possible LaTeX detected at ' + i + ': ' + contentText);
    allOk = false;
  }
  if (!item.trick || typeof item.trick !== 'string' || item.trick.trim().length === 0) {
    console.error('Invalid trick at ' + i);
    allOk = false;
  }
});

if (allOk) {
  console.log('ALL 25 QUESTIONS VALIDATED PERFECTLY! 100% COMPLIANT.');
} else {
  console.error('VALIDATION FAILED.');
  process.exit(1);
}
