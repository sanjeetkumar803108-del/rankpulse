const fs = require('fs');
const path = require('path');

const CH_DIR = path.join(__dirname, 'public', 'chapter_questions');

// Chapter keywords for picking the best home chapter when a question appears in multiple chapters
const CHAPTER_KEYWORDS = {
  'neet-phy-kinematics': ['dimension', 'error', 'velocity', 'acceleration', 'projectile', 'displacement', 'speed', 'vector', 'relative velocity', 'significant figure', 'vernier', 'screw gauge', 'kinematics'],
  'neet-phy-nlom': ['newton', 'force', 'friction', 'momentum', 'impulse', 'tension', 'pulley', 'pseudo force', 'banking of road', 'circular motion'],
  'neet-phy-wep': ['work done', 'kinetic energy', 'potential energy', 'power', 'conservation of energy', 'conservative force', 'collision', 'elastic collision', 'spring force'],
  'neet-phy-rot': ['moment of inertia', 'torque', 'angular momentum', 'radius of gyration', 'center of mass', 'centre of mass', 'rolling', 'angular velocity', 'flywheel', 'parallel axis'],
  'neet-phy-gravitation': ['gravitation', 'gravitational', 'escape velocity', 'orbital velocity', 'satellite', 'kepler', 'acceleration due to gravity', 'geostationary', 'weightlessness'],
  'neet-phy-properties-matter': ['young modulus', 'stress', 'strain', 'bulk modulus', 'bernoulli', 'viscosity', 'terminal velocity', 'surface tension', 'capillary', 'buoyancy', 'reynold', 'poiseuille', 'hydrometer'],
  'neet-phy-thermo': ['carnot', 'heat engine', 'entropy', 'first law of thermodynamics', 'isothermal', 'adiabatic', 'specific heat', 'rms velocity', 'degree of freedom', 'mean free path', 'calorimetry', 'black body', 'wien'],
  'neet-phy-waves-shm': ['simple harmonic', 'shm', 'pendulum', 'frequency', 'time period', 'amplitude', 'doppler effect', 'sound wave', 'string wave', 'beats', 'resonance', 'organ pipe', 'standing wave'],
  'neet-phy-elec': ['coulomb', 'electric field', 'electric flux', 'electrostatic potential', 'capacitance', 'capacitor', 'dielectric', 'gauss', 'electric dipole', 'equipotential', 'energy density'],
  'neet-phy-curr': ['resistance', 'resistor', 'drift velocity', 'ohm', 'kirchhoff', 'wheatstone', 'metre bridge', 'potentiometer', 'internal resistance', 'current density', 'color code', 'meter bridge'],
  'neet-phy-magnetism': ['magnetic field', 'biot-savart', 'ampere', 'lorentz', 'cyclotron', 'solenoid', 'toroid', 'magnetic moment', 'galvanometer', 'diamagnetic', 'paramagnetic', 'ferromagnetic', 'hysteresis'],
  'neet-phy-emi-ac': ['faraday law', 'lenz', 'induced emf', 'mutual inductance', 'self inductance', 'alternating current', 'ac circuit', 'lcr', 'transformer', 'power factor', 'resonance in ac', 'eddy current'],
  'neet-phy-opt': ['focal length', 'lens', 'mirror', 'refraction', 'snell', 'prism', 'magnification', 'microscope', 'telescope', 'interference', 'diffraction', 'young', 'slit', 'polarisation', 'brewster'],
  'neet-phy-modern': ['photoelectric', 'work function', 'photon', 'de broglie', 'bohr', 'hydrogen spectrum', 'radioactivity', 'half life', 'binding energy', 'mass defect', 'nuclear fission', 'fusion', 'rydberg'],
  'neet-phy-mod': ['semiconductor', 'diode', 'p-n junction', 'logic gate', 'transistor', 'zener', 'rectifier', 'n-type', 'p-type', 'led', 'photodiode', 'solar cell', 'depletion layer'],
  'neet-chem-mole': ['mole', 'molar mass', 'empirical formula', 'stoichiometry', 'limiting reagent', 'percentage composition', 'molarity', 'molality'],
  'neet-chem-structure-atom': ['quantum number', 'bohr model', 'heisenberg', 'de broglie', 'orbital', 'hund rule', 'pauli', 'aufbau', 'electronic configuration', 'radial node'],
  'neet-chem-periodic': ['ionization energy', 'ionization enthalpy', 'electron gain enthalpy', 'electronegativity', 'atomic radius', 'ionic radius', 'periodic trend', 'isoelectronic', 'lanthanoid contraction'],
  'neet-chem-bond': ['hybridisation', 'hybridization', 'geometry', 'dipole moment', 'vsepr', 'lewis structure', 'molecular orbital', 'bond order', 'paramagnetic', 'diamagnetic', 'hydrogen bond'],
  'neet-chem-thermo': ['enthalpy', 'entropy', 'gibbs free energy', 'spontaneity', 'hess law', 'heat capacity', 'bomb calorimeter', 'standard enthalpy', 'endothermic', 'exothermic'],
  'neet-chem-equil': ['equilibrium constant', 'kp', 'kc', 'le chatelier', 'ph ', 'buffer solution', 'solubility product', 'ksp', 'common ion', 'acid dissociation', 'base dissociation', 'hydrolysis of salt'],
  'neet-chem-elec': ['oxidation number', 'redox', 'galvanic cell', 'nernst equation', 'kohlrausch', 'faraday law', 'electrolysis', 'emf of cell', 'standard electrode potential', 'conductance', 'cell potential'],
  'neet-chem-solutions': ['raoult law', 'colligative', 'osmotic pressure', 'depression in freezing', 'elevation in boiling', 'vant hoff factor', 'henry law', 'ideal solution', 'azeotrope'],
  'neet-chem-kinetics': ['order of reaction', 'rate constant', 'rate law', 'half life', 'activation energy', 'arrhenius', 'first order', 'zero order', 'pseudo first order', 'catalyst'],
  'neet-chem-coord': ['ligand', 'coordination number', 'crystal field', 'cfse', 'chelate', 'spectrochemical', 'isomerism in coordination', 'ore', 'metallurgy', 'sulphide ore', 'froth flotation', 'blast furnace', 'bidentate'],
  'neet-chem-d-f-block': ['transition element', 'lanthanoid', 'actinoid', 'oxidation state', 'kmno4', 'k2cr2o7', 'interstitial', 'inert pair', 'nitric acid', 'sulfuric acid', 'halogens', 'noble gas'],
  'neet-chem-goc': ['carbocation', 'carbanion', 'electrophile', 'nucleophile', 'inductive effect', 'resonance', 'hyperconjugation', 'aromaticity', 'chiral', 'enantiomer', 'optical isomerism', 'iupac'],
  'neet-chem-hydrocarbons': ['alkane', 'alkene', 'alkyne', 'markovnikov', 'ozonolysis', 'wurtz', 'friedel-crafts', 'anti-markovnikov', 'hydrogenation', 'acidity of alkyne', 'aromatic hydrocarbon'],
  'neet-chem-haloalkanes': ['sn1', 'sn2', 'elimination reaction', 'grignard reagent', 'swarts', 'finkelstein', 'chiral carbon', 'lucas test', 'haloalkane', 'haloarene'],
  'neet-chem-aldeh': ['alcohol', 'phenol', 'ether', 'aldehyde', 'ketone', 'cannizzaro', 'aldol', 'fehling', 'tollens', 'clemmensen', 'wolf-kishner', 'reimer-tiemann', 'kolbe', 'iodoform', 'carboxylic acid'],
  'neet-chem-nitrogen-compounds': ['amine', 'diazonium', 'carbylamine', 'hoffmann bromamide', 'hinsberg', 'basic character of amine', 'coupling reaction', 'aniline'],
  'neet-chem-biomolecules': ['carbohydrate', 'glucose', 'fructose', 'amino acid', 'peptide bond', 'protein structure', 'denaturation', 'nucleic acid', 'vitamin', 'polymer', 'nylon', 'bakelite'],
  'neet-bio-diversity': ['living world', 'taxonomic', 'genus', 'species', 'herbarium', 'botanical garden', 'five kingdom', 'monera', 'protista', 'fungi', 'mycorrhiza', 'lichens', 'virus', 'viroid', 'prion'],
  'neet-bio-plant-kingdom': ['algae', 'bryophyte', 'pteridophyte', 'gymnosperm', 'angiosperm', 'haplontic', 'diplontic', 'root', 'stem', 'leaf', 'flower', 'inflorescence', 'calyx', 'corolla', 'androecium', 'gynoecium', 'solanaceae', 'fabaceae', 'liliaceae', 'floral formula', 'placenta'],
  'neet-bio-animal-kingdom': ['porifera', 'coelenterata', 'ctenophora', 'platyhelminthes', 'aschelminthes', 'annelida', 'arthropoda', 'mollusca', 'echinodermata', 'hemichordata', 'chordata', 'coelom', 'notochord', 'amphibia', 'reptilia', 'aves', 'mammalia', 'cockroach', 'earthworm', 'frog'],
  'neet-bio-cell': ['cell wall', 'plasma membrane', 'endoplasmic reticulum', 'golgi', 'lysosome', 'vacuole', 'mitochondria', 'chloroplast', 'ribosome', 'cytoskeleton', 'cilia', 'nucleus', 'mitosis', 'meiosis', 'prophase', 'metaphase', 'anaphase', 'telophase', 'interphase', 'crossing over'],
  'neet-bio-biomolecules': ['enzyme', 'substrate', 'competitive inhibition', 'coenzyme', 'prosthetic group', 'amino acid', 'protein secondary structure', 'nucleotide', 'polysaccharide', 'lipid'],
  'neet-bio-plant': ['photosynthesis', 'light reaction', 'dark reaction', 'calvin cycle', 'c4 pathway', 'c3 cycle', 'rubisco', 'chlorophyll', 'glycolysis', 'fermentation', 'krebs cycle', 'electron transport system', 'atp synthase', 'transpiration', 'stomata', 'xylem', 'phloem', 'auxin', 'gibberellin', 'cytokinin', 'ethylene', 'abscisic acid', 'photoperiodism'],
  'neet-bio-human-digestion-respiration': ['digestion', 'stomach', 'pancreas', 'liver', 'bile', 'pepsin', 'villi', 'alveoli', 'lungs', 'hemoglobin', 'tidal volume', 'residual volume', 'cardiac cycle', 'heart', 'ecg', 'blood pressure', 'blood group', 'rh factor', 'artery', 'vein', 'lymph'],
  'neet-bio-human-excretion-neural': ['nephron', 'kidney', 'glomerulus', 'henle', 'urea', 'counter current', 'dialysis', 'sarcomere', 'actin', 'myosin', 'sliding filament', 'joint', 'synapse', 'action potential', 'reflex', 'brain', 'ear', 'eye', 'neuron'],
  'neet-bio-human': ['pituitary', 'thyroid', 'parathyroid', 'adrenal', 'pancreas', 'insulin', 'glucagon', 'growth hormone', 'oxytocin', 'vasopressin', 'steroid hormone', 'peptide hormone', 'camp', 'endocrine'],
  'neet-bio-reproduction-plants': ['microsporogenesis', 'megasporogenesis', 'pollen', 'embryo sac', 'pollination', 'double fertilization', 'endosperm', 'apomixis', 'polyembryony', 'parthenocarpy'],
  'neet-bio-human-reproduction': ['spermatogenesis', 'oogenesis', 'testis', 'ovary', 'menstrual cycle', 'ovulation', 'fertilization', 'blastocyst', 'implantation', 'placenta', 'parturition', 'contraceptive', 'iud', 'ivf', 'art', 'amniocentesis', 'std', 'mtp'],
  'neet-bio-genetics': ['mendel', 'monohybrid', 'dihybrid', 'incomplete dominance', 'codominance', 'multiple alleles', 'linkage', 'crossing over', 'sex determination', 'pedigree analysis', 'hemophilia', 'color blindness', 'sickle cell anemia', 'phenylketonuria', 'down syndrome', 'turner syndrome', 'klinefelter syndrome'],
  'neet-bio-mol': ['dna replication', 'transcription', 'translation', 'genetic code', 'rna polymerase', 'trna', 'lac operon', 'human genome project', 'dna fingerprinting', 'histone', 'nucleosome', 'griffith', 'hershey-chase', 'meselson-stahl'],
  'neet-bio-evolution': ['origin of life', 'miller-urey', 'homologous organs', 'analogous organs', 'adaptive radiation', 'natural selection', 'darwin', 'lamarck', 'hardy-weinberg', 'founder effect', 'human evolution', 'australopithecus', 'homo habilis', 'homo erectus', 'neanderthal'],
  'neet-bio-health-disease': ['typhoid', 'pneumonia', 'malaria', 'plasmodium', 'amoebiasis', 'ringworm', 'immunity', 'innate immunity', 'acquired immunity', 'antibody', 'b-cell', 't-cell', 'allergy', 'aids', 'hiv', 'cancer', 'oncogene', 'drug abuse', 'fermentor', 'antibiotic', 'penicillin', 'sewage treatment', 'biogas', 'biocontrol', 'biofertilizer'],
  'neet-bio-biotech': ['restriction endonuclease', 'ligase', 'pbr322', 'gel electrophoresis', 'pcr', 'taq polymerase', 'bioreactor', 'downstream processing', 'bt cotton', 'pest resistant', 'rnai', 'genetically engineered insulin', 'gene therapy', 'ada deficiency', 'transgenic animal', 'biopiracy'],
  'neet-bio-eco': ['population growth', 'logistic growth', 'carrying capacity', 'mutualism', 'commensalism', 'parasitism', 'predation', 'competition', 'ecosystem', 'food chain', 'food web', 'trophic level', 'energy flow', 'ecological pyramid', 'succession', 'nutrient cycling', 'biodiversity', 'species richness', 'in-situ conservation', 'ex-situ conservation', 'national park', 'sanctuary', 'hotspot', 'greenhouse effect', 'global warming', 'ozone depletion', 'eutrophication', 'biomagnification', 'deforestation'],
};

function norm(s) {
  return (s || '').toLowerCase().replace(/[^a-z0-9]/g, '');
}

function getDedupeKey(q) {
  if (q.promptImage) {
    return 'IMG:' + q.promptImage;
  }
  const np = norm(q.prompt);
  const no = norm((q.options || []).join('|'));
  return 'TXT:' + np + '::' + no;
}

function scoreChapterFit(chId, q) {
  const txt = `${q.prompt || ''} ${(q.options || []).join(' ')}`.toLowerCase();
  const kws = CHAPTER_KEYWORDS[chId] || [];
  let sc = 0;
  for (const kw of kws) {
    if (txt.includes(kw)) sc += kw.length > 8 ? 3 : 2;
  }
  // Subject prefix bonus
  if (/^\s*chemistry\b/i.test(q.prompt || '') && chId.startsWith('neet-chem-')) sc += 10;
  if (/^\s*physics\b/i.test(q.prompt || '') && chId.startsWith('neet-phy-')) sc += 10;
  if (/^\s*biology\b/i.test(q.prompt || '') && chId.startsWith('neet-bio-')) sc += 10;
  return sc;
}

function getYear(q) {
  const m = (q.yearTag || '').match(/(19\d\d|20\d\d)/);
  return m ? parseInt(m[1], 10) : 0;
}

const files = fs.readdirSync(CH_DIR).filter(f => f.startsWith('neet-') && f.endsWith('.json')).sort();
const allEntries = [];

for (const f of files) {
  const chId = f.replace(/\.json$/, '');
  const qs = JSON.parse(fs.readFileSync(path.join(CH_DIR, f), 'utf8'));
  qs.forEach((q, idx) => {
    allEntries.push({ chId, file: f, idx, q, key: getDedupeKey(q), promptOnlyKey: norm(q.prompt) });
  });
}

// Group by exact dedupeKey (or identical promptOnlyKey when neither has promptImage and prompt >= 35 chars)
const groups = new Map();
for (const e of allEntries) {
  const effectiveKey = e.q.promptImage
    ? e.key
    : (e.promptOnlyKey.length >= 35 ? 'P:' + e.promptOnlyKey : e.key);
  if (!groups.has(effectiveKey)) groups.set(effectiveKey, []);
  groups.get(effectiveKey).push(e);
}

const keptByChapter = {};
for (const f of files) keptByChapter[f.replace(/\.json$/, '')] = [];

let removedSameChapter = 0;
let removedCrossChapter = 0;

for (const [, list] of groups) {
  if (list.length === 1) {
    keptByChapter[list[0].chId].push(list[0].q);
    continue;
  }
  // Pick the single best entry: highest chapter-fit score, then promptImage present, then newest year
  list.sort((a, b) => {
    const sa = scoreChapterFit(a.chId, a.q);
    const sb = scoreChapterFit(b.chId, b.q);
    if (sb !== sa) return sb - sa;
    const ia = a.q.promptImage ? 1 : 0;
    const ib = b.q.promptImage ? 1 : 0;
    if (ib !== ia) return ib - ia;
    return getYear(b.q) - getYear(a.q);
  });

  const winner = list[0];
  keptByChapter[winner.chId].push(winner.q);

  for (let i = 1; i < list.length; i++) {
    if (list[i].chId === winner.chId) removedSameChapter++;
    else removedCrossChapter++;
  }
}

let totalBefore = allEntries.length;
let totalAfter = 0;

for (const f of files) {
  const chId = f.replace(/\.json$/, '');
  const list = keptByChapter[chId];
  totalAfter += list.length;
  fs.writeFileSync(path.join(CH_DIR, f), JSON.stringify(list, null, 2));
}

console.log({
  files: files.length,
  totalBefore,
  totalAfter,
  removedSameChapter,
  removedCrossChapter,
  totalRemoved: removedSameChapter + removedCrossChapter
});
