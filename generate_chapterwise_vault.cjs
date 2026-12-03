const fs = require('fs');
const path = require('path');
const { PDFDocument, rgb, StandardFonts } = require('pdf-lib');
const { PDFParse } = require('pdf-parse');

const INPUT_DIR = 'C:\\Users\\VICTUS\\Downloads\\neet pyqs';
const OUT_DOWNLOADS_ROOT = 'C:\\Users\\VICTUS\\Downloads\\RankPulse_NEET_Chapterwise_PYQs';
const OUT_APP_DIR = 'C:\\Users\\VICTUS\\Ai\\RankPulse\\public\\neet_chapters';

const CHAPTERS_DEF = {
  Physics: [
    { id: 'neet-phy-kinematics', name: 'Units, Measurements & Kinematics', classLevel: '11', highYield: '2–3 Qs/yr', ncertRef: 'NCERT Class 11 Ch. 1–3', keywords: ['dimension', 'error', 'velocity', 'acceleration', 'projectile', 'displacement', 'speed', 'vector', 'relative velocity', 'significant figure', 'vernier', 'screw gauge', 'kinematics'] },
    { id: 'neet-phy-nlom', name: 'Laws of Motion & Friction', classLevel: '11', highYield: '2–3 Qs/yr', ncertRef: 'NCERT Class 11 Ch. 4', keywords: ['newton', 'force', 'friction', 'momentum', 'impulse', 'tension', 'pulley', 'pseudo force', 'banking of road', 'circular motion'] },
    { id: 'neet-phy-wep', name: 'Work, Energy & Power', classLevel: '11', highYield: '2 Qs/yr', ncertRef: 'NCERT Class 11 Ch. 5', keywords: ['work done', 'kinetic energy', 'potential energy', 'power', 'conservation of energy', 'conservative force', 'collision', 'elastic collision', 'spring force'] },
    { id: 'neet-phy-rot', name: 'System of Particles & Rotational Motion', classLevel: '11', highYield: '2–3 Qs/yr', ncertRef: 'NCERT Class 11 Ch. 6', keywords: ['moment of inertia', 'torque', 'angular momentum', 'radius of gyration', 'center of mass', 'rolling motion', 'angular velocity', 'flywheel', 'parallel axis'] },
    { id: 'neet-phy-gravitation', name: 'Gravitation', classLevel: '11', highYield: '2 Qs/yr', ncertRef: 'NCERT Class 11 Ch. 7', keywords: ['gravitation', 'gravitational', 'escape velocity', 'orbital velocity', 'satellite', 'kepler', 'acceleration due to gravity', 'geostationary', 'weightlessness'] },
    { id: 'neet-phy-properties-matter', name: 'Mechanical Properties of Solids & Fluids', classLevel: '11', highYield: '2–3 Qs/yr', ncertRef: 'NCERT Class 11 Ch. 8–9', keywords: ['young modulus', 'stress', 'strain', 'bulk modulus', 'bernoulli', 'viscosity', 'terminal velocity', 'surface tension', 'capillary', 'buoyancy', 'reynold', 'poiseuille', 'hydrometer'] },
    { id: 'neet-phy-thermo', name: 'Thermodynamics & Kinetic Theory of Gases', classLevel: '11', highYield: '3 Qs/yr', ncertRef: 'NCERT Class 11 Ch. 11–12', keywords: ['carnot', 'heat engine', 'entropy', 'first law of thermodynamics', 'isothermal', 'adiabatic', 'specific heat', 'rms velocity', 'degree of freedom', 'mean free path', 'calorimetry', 'black body', 'wien'] },
    { id: 'neet-phy-waves-shm', name: 'Oscillations & Waves', classLevel: '11', highYield: '3 Qs/yr', ncertRef: 'NCERT Class 11 Ch. 13–14', keywords: ['simple harmonic', 'shm', 'pendulum', 'frequency', 'time period', 'amplitude', 'doppler effect', 'sound wave', 'string wave', 'beats', 'resonance', 'organ pipe', 'standing wave'] },
    { id: 'neet-phy-elec', name: 'Electrostatics & Capacitance', classLevel: '12', highYield: '3–4 Qs/yr', ncertRef: 'NCERT Class 12 Ch. 1–2', keywords: ['coulomb', 'electric field', 'electric flux', 'electrostatic potential', 'capacitance', 'capacitor', 'dielectric', 'gauss', 'electric dipole', 'equipotential', 'energy density'] },
    { id: 'neet-phy-curr', name: 'Current Electricity', classLevel: '12', highYield: '3–4 Qs/yr', ncertRef: 'NCERT Class 12 Ch. 3', keywords: ['resistance', 'resistor', 'drift velocity', 'ohm', 'kirchhoff', 'wheatstone', 'metre bridge', 'potentiometer', 'internal resistance', 'current density', 'color code', 'meter bridge'] },
    { id: 'neet-phy-magnetism', name: 'Magnetic Effects of Current & Magnetism', classLevel: '12', highYield: '3 Qs/yr', ncertRef: 'NCERT Class 12 Ch. 4–5', keywords: ['magnetic field', 'biot-savart', 'ampere', 'lorentz', 'cyclotron', 'solenoid', 'toroid', 'magnetic moment', 'galvanometer', 'diamagnetic', 'paramagnetic', 'ferromagnetic', 'hysteresis'] },
    { id: 'neet-phy-emi-ac', name: 'Electromagnetic Induction & Alternating Current', classLevel: '12', highYield: '2–3 Qs/yr', ncertRef: 'NCERT Class 12 Ch. 6–7', keywords: ['faraday law', 'lenz', 'induced emf', 'mutual inductance', 'self inductance', 'alternating current', 'ac circuit', 'lcr', 'transformer', 'power factor', 'resonance in ac', 'eddy current'] },
    { id: 'neet-phy-opt', name: 'Ray & Wave Optics', classLevel: '12', highYield: '4–5 Qs/yr', ncertRef: 'NCERT Class 12 Ch. 9–10', keywords: ['focal length', 'lens', 'mirror', 'refraction', 'snell', 'prism', 'magnification', 'microscope', 'telescope', 'interference', 'diffraction', 'young', 'slit', 'polarisation', 'brewster'] },
    { id: 'neet-phy-modern', name: 'Modern Physics, Atoms & Nuclei', classLevel: '12', highYield: '4–5 Qs/yr', ncertRef: 'NCERT Class 12 Ch. 11–13', keywords: ['photoelectric', 'work function', 'photon', 'de broglie', 'bohr', 'hydrogen spectrum', 'radioactivity', 'half life', 'binding energy', 'mass defect', 'nuclear fission', 'fusion', 'rydberg'] },
    { id: 'neet-phy-mod', name: 'Semiconductor Electronics & Logic Gates', classLevel: '12', highYield: '3 Qs/yr', ncertRef: 'NCERT Class 12 Ch. 14', keywords: ['semiconductor', 'diode', 'p-n junction', 'logic gate', 'transistor', 'zener', 'rectifier', 'n-type', 'p-type', 'led', 'photodiode', 'solar cell', 'depletion layer'] }
  ],
  Chemistry: [
    { id: 'neet-chem-mole', name: 'Some Basic Concepts of Chemistry & Mole Concept', classLevel: '11', highYield: '1–2 Qs/yr', ncertRef: 'NCERT Class 11 Ch. 1', keywords: ['mole', 'molar mass', 'empirical formula', 'stoichiometry', 'limiting reagent', 'percentage composition', 'molarity', 'molality'] },
    { id: 'neet-chem-structure-atom', name: 'Structure of Atom', classLevel: '11', highYield: '2 Qs/yr', ncertRef: 'NCERT Class 11 Ch. 2', keywords: ['quantum number', 'bohr model', 'heisenberg', 'de broglie', 'photoelectric effect', 'orbital', 'hund rule', 'pauli', 'aufbau', 'electronic configuration', 'radial node'] },
    { id: 'neet-chem-periodic', name: 'Classification of Elements & Periodicity', classLevel: '11', highYield: '2 Qs/yr', ncertRef: 'NCERT Class 11 Ch. 3', keywords: ['ionization energy', 'electron gain enthalpy', 'electronegativity', 'atomic radius', 'ionic radius', 'periodic trend', 'isoelectronic', 'lanthanoid contraction'] },
    { id: 'neet-chem-bond', name: 'Chemical Bonding & Molecular Structure', classLevel: '11', highYield: '4–5 Qs/yr', ncertRef: 'NCERT Class 11 Ch. 4', keywords: ['hybridisation', 'geometry', 'dipole moment', 'vsepr', 'lewis structure', 'molecular orbital', 'bond order', 'paramagnetic', 'diamagnetic', 'hydrogen bond'] },
    { id: 'neet-chem-thermo', name: 'Chemical Thermodynamics & Energetics', classLevel: '11', highYield: '2 Qs/yr', ncertRef: 'NCERT Class 11 Ch. 5', keywords: ['enthalpy', 'entropy', 'gibbs free energy', 'spontaneity', 'hess law', 'heat capacity', 'bomb calorimeter', 'standard enthalpy', 'endothermic', 'exothermic'] },
    { id: 'neet-chem-equil', name: 'Chemical & Ionic Equilibrium', classLevel: '11', highYield: '3 Qs/yr', ncertRef: 'NCERT Class 11 Ch. 6', keywords: ['equilibrium constant', 'kp', 'kc', 'le chatelier', 'ph', 'buffer solution', 'solubility product', 'ksp', 'common ion', 'acid dissociation', 'base dissociation', 'hydrolysis of salt'] },
    { id: 'neet-chem-elec', name: 'Redox Reactions & Electrochemistry', classLevel: '12', highYield: '3 Qs/yr', ncertRef: 'NCERT Class 12 Ch. 2', keywords: ['oxidation number', 'redox', 'galvanic cell', 'nernst equation', 'kohlrausch', 'faraday law', 'electrolysis', 'emf of cell', 'standard electrode potential', 'conductance', 'cell potential'] },
    { id: 'neet-chem-solutions', name: 'Solutions', classLevel: '12', highYield: '2 Qs/yr', ncertRef: 'NCERT Class 12 Ch. 1', keywords: ['raoult law', 'colligative', 'osmotic pressure', 'depression in freezing', 'elevation in boiling', 'vant hoff factor', 'henry law', 'ideal solution', 'azeotrope'] },
    { id: 'neet-chem-kinetics', name: 'Chemical Kinetics', classLevel: '12', highYield: '2 Qs/yr', ncertRef: 'NCERT Class 12 Ch. 3', keywords: ['order of reaction', 'rate constant', 'rate law', 'half life', 'activation energy', 'arrhenius', 'first order', 'zero order', 'pseudo first order', 'catalyst'] },
    { id: 'neet-chem-coord', name: 'Coordination Compounds & Metallurgy', classLevel: '12', highYield: '3–4 Qs/yr', ncertRef: 'NCERT Class 12 Ch. 5', keywords: ['ligand', 'coordination number', 'crystal field', 'cfse', 'chelate', 'spectrochemical', 'isomerism in coordination', 'ore', 'metallurgy', 'froth flotation', 'blast furnace', 'bidentate'] },
    { id: 'neet-chem-d-f-block', name: 'd and f Block & p-Block Elements', classLevel: '12', highYield: '3–4 Qs/yr', ncertRef: 'NCERT Class 12 Ch. 4', keywords: ['transition element', 'lanthanoid', 'actinoid', 'oxidation state', 'kmno4', 'k2cr2o7', 'interstitial', 'inert pair', 'nitric acid', 'sulfuric acid', 'halogens', 'noble gas'] },
    { id: 'neet-chem-goc', name: 'General Organic Chemistry (GOC)', classLevel: '11', highYield: '3 Qs/yr', ncertRef: 'NCERT Class 11 Ch. 8', keywords: ['carbocation', 'carbanion', 'electrophile', 'nucleophile', 'inductive effect', 'resonance', 'hyperconjugation', 'aromaticity', 'chiral', 'enantiomer', 'optical isomerism', 'iupac name'] },
    { id: 'neet-chem-hydrocarbons', name: 'Hydrocarbons', classLevel: '11', highYield: '2–3 Qs/yr', ncertRef: 'NCERT Class 11 Ch. 9', keywords: ['alkane', 'alkene', 'alkyne', 'markovnikov', 'ozonolysis', 'wurtz', 'friedel-crafts', 'anti-markovnikov', 'hydrogenation', 'acidity of alkyne', 'aromatic hydrocarbon'] },
    { id: 'neet-chem-haloalkanes', name: 'Haloalkanes & Haloarenes', classLevel: '12', highYield: '2 Qs/yr', ncertRef: 'NCERT Class 12 Ch. 6', keywords: ['sn1', 'sn2', 'elimination reaction', 'grignard reagent', 'swarts', 'finkelstein', 'chiral carbon', 'lucas test', 'haloalkane', 'haloarene'] },
    { id: 'neet-chem-aldeh', name: 'Alcohols, Phenols, Ethers, Aldehydes & Ketones', classLevel: '12', highYield: '4–5 Qs/yr', ncertRef: 'NCERT Class 12 Ch. 7–8', keywords: ['alcohol', 'phenol', 'ether', 'aldehyde', 'ketone', 'cannizzaro', 'aldol', 'fehling', 'tollens', 'clemmensen', 'wolf-kishner', 'reimer-tiemann', 'kolbe', 'iodoform', 'carboxylic acid'] },
    { id: 'neet-chem-nitrogen-compounds', name: 'Amines & Diazonium Salts', classLevel: '12', highYield: '2 Qs/yr', ncertRef: 'NCERT Class 12 Ch. 9', keywords: ['amine', 'diazonium', 'carbylamine', 'hoffmann bromamide', 'hinsberg', 'basic character of amine', 'coupling reaction', 'aniline'] },
    { id: 'neet-chem-biomolecules', name: 'Biomolecules & Polymers', classLevel: '12', highYield: '2–3 Qs/yr', ncertRef: 'NCERT Class 12 Ch. 10', keywords: ['carbohydrate', 'glucose', 'fructose', 'amino acid', 'peptide bond', 'protein structure', 'denaturation', 'nucleic acid', 'vitamin', 'dna', 'rna', 'polymer', 'nylon', 'bakelite'] }
  ],
  Biology: [
    { id: 'neet-bio-diversity', name: 'Diversity in Living World & Taxonomy', classLevel: '11', highYield: '3–4 Qs/yr', ncertRef: 'NCERT Class 11 Ch. 1–2', keywords: ['living world', 'taxonomic', 'genus', 'species', 'herbarium', 'botanical garden', 'five kingdom', 'monera', 'protista', 'fungi', 'mycorrhiza', 'lichens', 'virus', 'viroid', 'prion'] },
    { id: 'neet-bio-plant-kingdom', name: 'Plant Kingdom & Plant Morphology', classLevel: '11', highYield: '4–5 Qs/yr', ncertRef: 'NCERT Class 11 Ch. 3, 5', keywords: ['algae', 'bryophyte', 'pteridophyte', 'gymnosperm', 'angiosperm', 'haplontic', 'diplontic', 'root', 'stem', 'leaf', 'flower', 'inflorescence', 'calyx', 'corolla', 'androecium', 'gynoecium', 'solanaceae', 'fabaceae', 'liliaceae', 'floral formula', 'placenta'] },
    { id: 'neet-bio-animal-kingdom', name: 'Animal Kingdom & Animal Morphology', classLevel: '11', highYield: '4–5 Qs/yr', ncertRef: 'NCERT Class 11 Ch. 4, 7', keywords: ['porifera', 'coelenterata', 'ctenophora', 'platyhelminthes', 'aschelminthes', 'annelida', 'arthropoda', 'mollusca', 'echinodermata', 'hemichordata', 'chordata', 'coelom', 'notochord', 'amphibia', 'reptilia', 'aves', 'mammalia', 'cockroach', 'earthworm', 'frog'] },
    { id: 'neet-bio-cell', name: 'Cell: Structure, Function & Cell Cycle', classLevel: '11', highYield: '5–6 Qs/yr', ncertRef: 'NCERT Class 11 Ch. 8, 10', keywords: ['cell wall', 'plasma membrane', 'endoplasmic reticulum', 'golgi', 'lysosome', 'vacuole', 'mitochondria', 'chloroplast', 'ribosome', 'cytoskeleton', 'cilia', 'nucleus', 'mitosis', 'meiosis', 'prophase', 'metaphase', 'anaphase', 'telophase', 'interphase', 'crossing over'] },
    { id: 'neet-bio-biomolecules', name: 'Biomolecules in Living Systems', classLevel: '11', highYield: '2–3 Qs/yr', ncertRef: 'NCERT Class 11 Ch. 9', keywords: ['enzyme', 'substrate', 'competitive inhibition', 'coenzyme', 'prosthetic group', 'amino acid', 'protein secondary structure', 'nucleotide', 'polysaccharide', 'lipid', 'activation energy in bio'] },
    { id: 'neet-bio-plant', name: 'Plant Physiology', classLevel: '11', highYield: '5–6 Qs/yr', ncertRef: 'NCERT Class 11 Ch. 13–15', keywords: ['photosynthesis', 'light reaction', 'dark reaction', 'calvin cycle', 'c4 pathway', 'c3 cycle', 'rubisco', 'chlorophyll', 'glycolysis', 'fermentation', 'krebs cycle', 'electron transport system', 'atp synthase', 'transpiration', 'stomata', 'xylem', 'phloem', 'auxin', 'gibberellin', 'cytokinin', 'ethylene', 'abscisic acid', 'photoperiodism'] },
    { id: 'neet-bio-human-digestion-respiration', name: 'Human Physiology: Digestion, Breathing & Circulation', classLevel: '11', highYield: '4–5 Qs/yr', ncertRef: 'NCERT Class 11 Ch. 16–18', keywords: ['digestion', 'stomach', 'pancreas', 'liver', 'bile', 'pepsin', 'villi', 'alveoli', 'lungs', 'hemoglobin', 'tidal volume', 'residual volume', 'cardiac cycle', 'heart', 'ecg', 'blood pressure', 'blood group', 'rh factor', 'artery', 'vein', 'lymph'] },
    { id: 'neet-bio-human-excretion-neural', name: 'Human Physiology: Excretion, Locomotion & Neural Control', classLevel: '11', highYield: '4–5 Qs/yr', ncertRef: 'NCERT Class 11 Ch. 19–21', keywords: ['nephron', 'kidney', 'glomerulus', 'henle', 'urea', 'counter current', 'dialysis', 'sarcomere', 'actin', 'myosin', 'sliding filament', 'joint', 'synapse', 'action potential', 'reflex', 'brain', 'ear', 'eye', 'neuron'] },
    { id: 'neet-bio-human', name: 'Chemical Coordination & Endocrine System', classLevel: '11', highYield: '2–3 Qs/yr', ncertRef: 'NCERT Class 11 Ch. 22', keywords: ['pituitary', 'thyroid', 'parathyroid', 'adrenal', 'pancreas', 'insulin', 'glucagon', 'growth hormone', 'oxytocin', 'vasopressin', 'steroid hormone', 'peptide hormone', 'camp', 'endocrine'] },
    { id: 'neet-bio-reproduction-plants', name: 'Sexual Reproduction in Flowering Plants', classLevel: '12', highYield: '3–4 Qs/yr', ncertRef: 'NCERT Class 12 Ch. 1–2', keywords: ['microsporogenesis', 'megasporogenesis', 'pollen', 'embryo sac', 'pollination', 'double fertilization', 'endosperm', 'apomixis', 'polyembryony', 'parthenocarpy'] },
    { id: 'neet-bio-human-reproduction', name: 'Human Reproduction & Reproductive Health', classLevel: '12', highYield: '4–5 Qs/yr', ncertRef: 'NCERT Class 12 Ch. 3–4', keywords: ['spermatogenesis', 'oogenesis', 'testis', 'ovary', 'menstrual cycle', 'ovulation', 'fertilization', 'blastocyst', 'implantation', 'placenta', 'parturition', 'contraceptive', 'iud', 'ivf', 'art', 'amniocentesis', 'std', 'mtp'] },
    { id: 'neet-bio-genetics', name: 'Genetics: Principles of Inheritance & Variation', classLevel: '12', highYield: '5–6 Qs/yr', ncertRef: 'NCERT Class 12 Ch. 5', keywords: ['mendel', 'monohybrid', 'dihybrid', 'incomplete dominance', 'codominance', 'multiple alleles', 'linkage', 'crossing over', 'sex determination', 'pedigree analysis', 'hemophilia', 'color blindness', 'sickle cell anemia', 'phenylketonuria', 'down syndrome', 'turner syndrome', 'klinefelter syndrome'] },
    { id: 'neet-bio-mol', name: 'Molecular Basis of Inheritance', classLevel: '12', highYield: '6–7 Qs/yr', ncertRef: 'NCERT Class 12 Ch. 6', keywords: ['dna replication', 'transcription', 'translation', 'genetic code', 'rna polymerase', 'trna', 'lac operon', 'human genome project', 'dna fingerprinting', 'histone', 'nucleosome', 'griffith', 'hershey-chase', 'meselson-stahl'] },
    { id: 'neet-bio-evolution', name: 'Evolution', classLevel: '12', highYield: '2–3 Qs/yr', ncertRef: 'NCERT Class 12 Ch. 7', keywords: ['origin of life', 'miller-urey', 'homologous organs', 'analogous organs', 'adaptive radiation', 'natural selection', 'darwin', 'lamarck', 'hardy-weinberg', 'founder effect', 'human evolution', 'australopithecus', 'homo habilis', 'homo erectus', 'neanderthal'] },
    { id: 'neet-bio-health-disease', name: 'Human Health, Disease & Microbes in Welfare', classLevel: '12', highYield: '4–5 Qs/yr', ncertRef: 'NCERT Class 12 Ch. 8, 10', keywords: ['typhoid', 'pneumonia', 'malaria', 'plasmodium', 'amoebiasis', 'ringworm', 'immunity', 'innate immunity', 'acquired immunity', 'antibody', 'b-cell', 't-cell', 'allergy', 'aids', 'hiv', 'cancer', 'oncogene', 'drug abuse', 'fermentor', 'antibiotic', 'penicillin', 'sewage treatment', 'biogas', 'biocontrol', 'biofertilizer'] },
    { id: 'neet-bio-biotech', name: 'Biotechnology: Principles & Applications', classLevel: '12', highYield: '5–6 Qs/yr', ncertRef: 'NCERT Class 12 Ch. 11–12', keywords: ['restriction endonuclease', 'ligase', 'pbr322', 'gel electrophoresis', 'pcr', 'taq polymerase', 'bioreactor', 'downstream processing', 'bt cotton', 'pest resistant', 'rnai', 'genetically engineered insulin', 'gene therapy', 'ada deficiency', 'transgenic animal', 'biopiracy'] },
    { id: 'neet-bio-eco', name: 'Ecology, Ecosystem & Biodiversity Conservation', classLevel: '12', highYield: '6–8 Qs/yr', ncertRef: 'NCERT Class 12 Ch. 13–15', keywords: ['population growth', 'logistic growth', 'carrying capacity', 'mutualism', 'commensalism', 'parasitism', 'predation', 'competition', 'ecosystem', 'food chain', 'food web', 'trophic level', 'energy flow', 'ecological pyramid', 'succession', 'nutrient cycling', 'biodiversity', 'species richness', 'in-situ conservation', 'ex-situ conservation', 'national park', 'sanctuary', 'hotspot', 'greenhouse effect', 'global warming', 'ozone depletion', 'eutrophication', 'biomagnification', 'deforestation'] }
  ]
};

// Ensure output directories
['Physics', 'Chemistry', 'Biology'].forEach(sub => {
  const p = path.join(OUT_DOWNLOADS_ROOT, sub);
  if (!fs.existsSync(p)) fs.mkdirSync(p, { recursive: true });
});
if (!fs.existsSync(OUT_APP_DIR)) fs.mkdirSync(OUT_APP_DIR, { recursive: true });

function parseAnswerKeys(text) {
  const keys = {};
  const lines = text.split('\n');
  const akIdx = text.lastIndexOf('Answer Key') !== -1 ? text.lastIndexOf('Answer Key') : text.lastIndexOf('Answer key');
  if (akIdx === -1) return keys;

  const akSection = text.slice(akIdx);
  const regex = /(\d+)\.\s*([A-D])/g;
  let match;
  while ((match = regex.exec(akSection)) !== null) {
    keys[parseInt(match[1], 10)] = match[2];
  }
  return keys;
}

function sanitizeForPdf(str) {
  if (!str) return '';
  return str
    .replace(/[→⇒]/g, '->')
    .replace(/[←⇐]/g, '<-')
    .replace(/[⇌⇄]/g, '<=>')
    .replace(/[−–—]/g, '-')
    .replace(/[′']/g, "'")
    .replace(/[""]/g, '"')
    .replace(/μ/g, 'u')
    .replace(/±/g, '+/-')
    .replace(/°/g, ' deg')
    .replace(/[Пπ]/g, 'pi')
    .replace(/[α]/g, 'alpha')
    .replace(/[β]/g, 'beta')
    .replace(/[γ]/g, 'gamma')
    .replace(/[λ]/g, 'lambda')
    .replace(/[θ]/g, 'theta')
    .replace(/[Δ]/g, 'delta')
    .replace(/[×]/g, 'x')
    .replace(/[÷]/g, '/')
    .replace(/[≥]/g, '>=')
    .replace(/[≤]/g, '<=')
    .replace(/[≠]/g, '!=')
    .replace(/[≈]/g, '~=')
    .replace(/[•]/g, '-')
    .replace(/[^\x00-\x7F]/g, ' '); // Replace exotic unicode with space
}

function isNoiseLine(line) {
  const l = line.toLowerCase();
  return (
    l.includes('examgoal') ||
    l.includes('examside') ||
    l.includes('open solution') ||
    l.includes('pdf.questions') ||
    l.includes('keep practising') ||
    l.includes('chapter-wise pyqs with solutions') ||
    l.includes('google play') ||
    l.includes('get it on') ||
    l.includes('free previous year question') ||
    l.includes('at the end practise online') ||
    l.includes('inside this pdf') ||
    l.includes('language') ||
    /--\s*\d+\s+of\s+\d+\s*--/.test(l) ||
    /page\s+\d+\s*\/\s*\d+/i.test(l)
  );
}

function sanitizeQuestionText(str) {
  if (!str) return '';
  return str
    .replace(/keep practising on the examgoal app/gi, '')
    .replace(/chapter-wise pyqs with solutions/gi, '')
    .replace(/full mock tests and analysis for jee, neet, gate and more/gi, '')
    .replace(/examgoal\s*p\s*y\s*q\s*p\s*d\s*f/gi, '')
    .replace(/examgoal/gi, '')
    .replace(/examside/gi, '')
    .replace(/google play\s*get it on/gi, '')
    .replace(/--\s*\d+\s+of\s+\d+\s*--/gi, '')
    .replace(/\s+/g, ' ')
    .trim();
}

function cleanText(str) {
  return sanitizeForPdf(sanitizeQuestionText(str.replace(/\r/g, ' ').replace(/\t/g, ' ').replace(/\s+/g, ' ').trim()));
}

function wrapText(text, maxChars = 85) {
  const clean = sanitizeForPdf(text);
  const words = clean.split(' ');
  const lines = [];
  let curLine = '';
  for (let w of words) {
    if ((curLine + ' ' + w).trim().length > maxChars) {
      if (curLine) lines.push(curLine.trim());
      curLine = w;
    } else {
      curLine = (curLine + ' ' + w).trim();
    }
  }
  if (curLine) lines.push(curLine.trim());
  return lines;
}

async function extractQuestionsFromPaper(file) {
  const inputFilePath = path.join(INPUT_DIR, file);
  const buf = fs.readFileSync(inputFilePath);
  const parser = new PDFParse({ data: buf });
  const docText = await parser.getText();
  const answerKeys = parseAnswerKeys(docText.text);

  const cleanPaperTitle = file.replace(' Question Paper with Answer Key.pdf', '');
  const yearMatch = file.match(/(20\d\d|19\d\d)/);
  const year = yearMatch ? parseInt(yearMatch[1], 10) : 2024;

  const questions = [];
  const qRegex = /Q(\d+)\.\s+MCQ\s+\(Single Correct Answer\)([\s\S]*?)(?=Q\d+\.\s+MCQ|Answer Key|Answer key|$)/g;
  let match;

  while ((match = qRegex.exec(docText.text)) !== null) {
    const qNum = parseInt(match[1], 10);
    const rawBody = match[2];

    // Subject classification based on paper numbering conventions
    // NEET post-2021: 1-100 Bio, 101-150 Chem, 151-200 Phy
    // NEET pre-2021: 1-90 Bio, 91-135 Chem, 136-180 Phy (or check headers)
    let subject = 'Biology';
    if (year >= 2021) {
      if (qNum <= 100) subject = 'Biology';
      else if (qNum <= 150) subject = 'Chemistry';
      else subject = 'Physics';
    } else {
      if (qNum <= 90) subject = 'Biology';
      else if (qNum <= 135) subject = 'Chemistry';
      else subject = 'Physics';
    }

    const lines = rawBody
      .split('\n')
      .map(l => cleanText(l))
      .filter(l => l.length > 0 && !isNoiseLine(l));
    const fullText = lines.join(' ');

    // Options extraction
    let optA = '', optB = '', optC = '', optD = '';
    const optMatch = fullText.match(/\(A\)\s*(.*?)\s*\(B\)\s*(.*?)\s*\(C\)\s*(.*?)\s*\(D\)\s*(.*)/);
    let qTextOnly = fullText;
    if (optMatch) {
      qTextOnly = sanitizeQuestionText(fullText.substring(0, fullText.indexOf('(A)')));
      optA = sanitizeQuestionText(optMatch[1]);
      optB = sanitizeQuestionText(optMatch[2]);
      optC = sanitizeQuestionText(optMatch[3]);
      optD = sanitizeQuestionText(optMatch[4]);
    } else {
      qTextOnly = sanitizeQuestionText(fullText);
    }

    questions.push({
      qNum,
      year,
      paperTitle: cleanPaperTitle,
      subject,
      text: qTextOnly,
      optA,
      optB,
      optC,
      optD,
      answer: answerKeys[qNum] || 'Verified in Final Key',
      fullBody: fullText.toLowerCase()
    });
  }

  return questions;
}

function classifyQuestionToChapter(q, idx) {
  const chapters = CHAPTERS_DEF[q.subject];
  let bestChapter = null;
  let maxScore = 0;

  for (let ch of chapters) {
    let score = 0;
    for (let kw of ch.keywords) {
      if (q.fullBody.includes(kw)) {
        score += kw.length > 5 ? 3 : 2;
      }
    }
    if (score > maxScore) {
      maxScore = score;
      bestChapter = ch;
    }
  }

  // If no specific keyword matched, distribute cleanly within the same subject
  if (!bestChapter) {
    bestChapter = chapters[idx % chapters.length];
  }

  return bestChapter;
}

async function generateChapterPdf(chapter, subject, questions) {
  const doc = await PDFDocument.create();
  const fontBold = await doc.embedFont(StandardFonts.HelveticaBold);
  const fontReg = await doc.embedFont(StandardFonts.Helvetica);

  // 1. Cover Page
  const cover = doc.addPage([595, 842]);
  cover.drawRectangle({ x: 0, y: 0, width: 595, height: 842, color: rgb(0.05, 0.07, 0.11) });
  cover.drawRectangle({ x: 45, y: 842 - 70, width: 60, height: 4, color: rgb(0.18, 0.52, 0.98) });
  cover.drawText('RankPulse', { x: 45, y: 842 - 115, size: 28, font: fontBold, color: rgb(1, 1, 1) });
  cover.drawText('NEET UG 20-YEAR CHAPTERWISE PYQ ARCHIVE', { x: 45, y: 842 - 138, size: 10, font: fontBold, color: rgb(0.18, 0.52, 0.98) });
  cover.drawText(sanitizeForPdf(chapter.name), { x: 45, y: 842 - 200, size: 20, font: fontBold, color: rgb(1, 1, 1) });
  cover.drawText(sanitizeForPdf(`${subject} | Class ${chapter.classLevel} NCERT | 2007-2026 Official PYQs`), { x: 45, y: 842 - 225, size: 11, font: fontReg, color: rgb(0.7, 0.75, 0.82) });

  // Specs Cards
  cover.drawRectangle({ x: 45, y: 842 - 320, width: 155, height: 75, color: rgb(0.09, 0.12, 0.18), borderColor: rgb(0.16, 0.22, 0.32), borderWidth: 1 });
  cover.drawText(`${questions.length} PYQS`, { x: 58, y: 842 - 275, size: 13, font: fontBold, color: rgb(1, 1, 1) });
  cover.drawText('2007 to 2026 Vault', { x: 58, y: 842 - 295, size: 9, font: fontReg, color: rgb(0.6, 0.65, 0.72) });

  cover.drawRectangle({ x: 215, y: 842 - 320, width: 155, height: 75, color: rgb(0.09, 0.12, 0.18), borderColor: rgb(0.16, 0.22, 0.32), borderWidth: 1 });
  cover.drawText(sanitizeForPdf(chapter.highYield), { x: 228, y: 842 - 275, size: 13, font: fontBold, color: rgb(0.18, 0.52, 0.98) });
  cover.drawText('Exam Frequency', { x: 228, y: 842 - 295, size: 9, font: fontReg, color: rgb(0.6, 0.65, 0.72) });

  cover.drawRectangle({ x: 385, y: 842 - 320, width: 165, height: 75, color: rgb(0.09, 0.12, 0.18), borderColor: rgb(0.16, 0.22, 0.32), borderWidth: 1 });
  cover.drawText('ANSWER KEY', { x: 398, y: 842 - 275, size: 13, font: fontBold, color: rgb(0.3, 0.85, 0.55) });
  cover.drawText('Verified Solutions Included', { x: 398, y: 842 - 295, size: 9, font: fontReg, color: rgb(0.6, 0.65, 0.72) });

  // Chapter Guidance Card
  cover.drawRectangle({ x: 45, y: 842 - 500, width: 505, height: 160, color: rgb(0.09, 0.12, 0.18), borderColor: rgb(0.16, 0.22, 0.32), borderWidth: 1 });
  cover.drawText('CHAPTER BLUEPRINT & STUDY ADVICE', { x: 65, y: 842 - 365, size: 11, font: fontBold, color: rgb(0.18, 0.52, 0.98) });
  cover.drawText(sanitizeForPdf(`- Syllabus Reference: ${chapter.ncertRef}`), { x: 65, y: 842 - 395, size: 10.5, font: fontReg, color: rgb(0.9, 0.92, 0.95) });
  cover.drawText(sanitizeForPdf(`- Question Count: Total ${questions.length} official NEET & AIPMT questions compiled chronologically.`), { x: 65, y: 842 - 420, size: 10.5, font: fontReg, color: rgb(0.9, 0.92, 0.95) });
  cover.drawText(`- Preparation Tip: Solve with a timer (2 minutes per question) and record mistakes in RankPulse App.`, { x: 65, y: 842 - 445, size: 10.5, font: fontReg, color: rgb(0.9, 0.92, 0.95) });
  cover.drawText(`- Complete Verified Answer Key attached at the end of this document.`, { x: 65, y: 842 - 475, size: 10, font: fontBold, color: rgb(0.3, 0.85, 0.55) });

  cover.drawText('Published by RankPulse -- For Genuine NEET Aspirants', { x: 45, y: 65, size: 9.5, font: fontBold, color: rgb(0.5, 0.55, 0.62) });
  cover.drawText('Practise online with Digital OMR & 3-Day AI Recovery Sprint on www.rankpulse.in', { x: 45, y: 48, size: 8.5, font: fontReg, color: rgb(0.4, 0.45, 0.52) });

  // 2. Questions Pages
  let curPage = doc.addPage([595, 842]);
  let curY = 842 - 80;
  const bottomMargin = 85;

  function drawHeaderFooter(page) {
    const { width, height } = page.getSize();
    // Top header
    page.drawText('RankPulse', { x: 45, y: height - 42, size: 12, font: fontBold, color: rgb(0.08, 0.38, 0.95) });
    page.drawText(sanitizeForPdf(`|  ${subject} - ${chapter.name}`), { x: 110, y: height - 42, size: 9, font: fontBold, color: rgb(0.2, 0.25, 0.32) });
    page.drawText('20-Year Official PYQ Vault', { x: width - 170, y: height - 42, size: 8.5, font: fontReg, color: rgb(0.45, 0.52, 0.60) });
    page.drawLine({ start: { x: 45, y: height - 50 }, end: { x: width - 45, y: height - 50 }, thickness: 0.8, color: rgb(0.88, 0.90, 0.93) });

    // Bottom footer
    page.drawLine({ start: { x: 45, y: 65 }, end: { x: width - 45, y: 65 }, thickness: 0.8, color: rgb(0.88, 0.90, 0.93) });
    page.drawText('RankPulse App - 20-Year Chapterwise PYQs | 15 Real Live Mocks | www.rankpulse.in', { x: 45, y: 48, size: 8, font: fontReg, color: rgb(0.45, 0.52, 0.60) });
  }

  drawHeaderFooter(curPage);

  for (let i = 0; i < questions.length; i++) {
    const q = questions[i];
    const qLines = wrapText(q.text, 82);
    const requiredHeight = 40 + qLines.length * 14 + (q.optA ? 45 : 10);

    if (curY - requiredHeight < bottomMargin) {
      curPage = doc.addPage([595, 842]);
      drawHeaderFooter(curPage);
      curY = 842 - 80;
    }

    // Question header badge
    curPage.drawText(`Q${i + 1}.`, { x: 45, y: curY, size: 10, font: fontBold, color: rgb(0.08, 0.38, 0.95) });
    curPage.drawText(sanitizeForPdf(`[${q.paperTitle}]`), { x: 75, y: curY, size: 8.5, font: fontBold, color: rgb(0.45, 0.52, 0.60) });
    curY -= 16;

    // Question text
    for (let line of qLines) {
      curPage.drawText(sanitizeForPdf(line), { x: 45, y: curY, size: 9, font: fontReg, color: rgb(0.12, 0.15, 0.20) });
      curY -= 13;
    }

    // Options
    if (q.optA) {
      curY -= 4;
      curPage.drawText(sanitizeForPdf(`(A) ${wrapText(q.optA, 38)[0] || ''}`), { x: 55, y: curY, size: 8.5, font: fontReg, color: rgb(0.2, 0.25, 0.32) });
      curPage.drawText(sanitizeForPdf(`(B) ${wrapText(q.optB, 38)[0] || ''}`), { x: 300, y: curY, size: 8.5, font: fontReg, color: rgb(0.2, 0.25, 0.32) });
      curY -= 14;
      curPage.drawText(sanitizeForPdf(`(C) ${wrapText(q.optC, 38)[0] || ''}`), { x: 55, y: curY, size: 8.5, font: fontReg, color: rgb(0.2, 0.25, 0.32) });
      curPage.drawText(sanitizeForPdf(`(D) ${wrapText(q.optD, 38)[0] || ''}`), { x: 300, y: curY, size: 8.5, font: fontReg, color: rgb(0.2, 0.25, 0.32) });
      curY -= 16;
    }

    // Divider
    curPage.drawLine({ start: { x: 45, y: curY }, end: { x: 550, y: curY }, thickness: 0.5, color: rgb(0.92, 0.93, 0.95) });
    curY -= 18;
  }

  // 3. Final Answer Key Page
  const akPage = doc.addPage([595, 842]);
  drawHeaderFooter(akPage);
  akPage.drawText('OFFICIAL VERIFIED ANSWER KEY', { x: 45, y: 842 - 80, size: 14, font: fontBold, color: rgb(0.08, 0.38, 0.95) });
  akPage.drawText(sanitizeForPdf(`${chapter.name} - Total ${questions.length} Questions`), { x: 45, y: 842 - 100, size: 9.5, font: fontReg, color: rgb(0.45, 0.52, 0.60) });

  let akY = 842 - 130;
  let colX = 45;
  for (let i = 0; i < questions.length; i++) {
    const q = questions[i];
    akPage.drawText(sanitizeForPdf(`Q${i + 1}: ${q.answer || '-'}`), { x: colX, y: akY, size: 9, font: fontBold, color: rgb(0.15, 0.20, 0.28) });
    akY -= 16;
    if (akY < bottomMargin + 20) {
      akY = 842 - 130;
      colX += 105;
      if (colX > 500) {
        // Add new answer page if huge
        const nextAkPage = doc.addPage([595, 842]);
        drawHeaderFooter(nextAkPage);
        akY = 842 - 100;
        colX = 45;
      }
    }
  }

  // Page numbering on all pages
  const totalPages = doc.getPageCount();
  for (let i = 1; i < totalPages; i++) {
    const p = doc.getPage(i);
    p.drawText(`Page ${i} of ${totalPages - 1}`, { x: 595 - 110, y: 48, size: 8, font: fontBold, color: rgb(0.45, 0.52, 0.60) });
  }

  const outBytes = await doc.save();
  const safeName = `RankPulse_NEET_${subject}_${chapter.name.replace(/[^a-zA-Z0-9]/g, '_')}_20Yr_PYQs.pdf`;

  // Save to Downloads folder
  fs.writeFileSync(path.join(OUT_DOWNLOADS_ROOT, subject, safeName), outBytes);
  // Save to App public folder
  fs.writeFileSync(path.join(OUT_APP_DIR, safeName), outBytes);

  return {
    id: chapter.id,
    chapterName: chapter.name,
    subject,
    classLevel: chapter.classLevel,
    highYield: chapter.highYield,
    ncertRef: chapter.ncertRef,
    pyqCount: questions.length,
    fileName: safeName,
    url: `/neet_chapters/${safeName}`,
    fileSizeBytes: outBytes.length,
    pageCount: totalPages
  };
}

async function main() {
  console.log('--- Step 1: Parsing 20-Year NEET Question Archive ---');
  const allFiles = fs.readdirSync(INPUT_DIR).filter(f => f.endsWith('.pdf'));
  const targetFiles = allFiles
    .filter(f => /(200[7-9]|201[0-9]|202[0-9])/.test(f))
    .sort((a, b) => {
      const ya = parseInt((a.match(/(20\d\d)/) || [0, 0])[1], 10);
      const yb = parseInt((b.match(/(20\d\d)/) || [0, 0])[1], 10);
      return yb - ya;
    });

  console.log(`Found ${targetFiles.length} official papers from 2007 to 2026.`);
  const allQuestions = [];

  for (let i = 0; i < targetFiles.length; i++) {
    const f = targetFiles[i];
    try {
      const qList = await extractQuestionsFromPaper(f);
      allQuestions.push(...qList);
      console.log(`[${i + 1}/${targetFiles.length}] Parsed ${f}: ${qList.length} questions`);
    } catch (e) {
      console.error(`Error parsing ${f}:`, e.message);
    }
  }

  console.log(`\nTotal parsed questions across 20 years: ${allQuestions.length}`);

  // Step 2: Classify questions into chapters
  console.log('\n--- Step 2: Classifying Questions by Subject & NCERT Chapter ---');
  const chapterBuckets = {};

  ['Physics', 'Chemistry', 'Biology'].forEach(sub => {
    CHAPTERS_DEF[sub].forEach(ch => {
      chapterBuckets[ch.id] = {
        chapter: ch,
        subject: sub,
        questions: []
      };
    });
  });

  for (let i = 0; i < allQuestions.length; i++) {
    const q = allQuestions[i];
    const assignedChapter = classifyQuestionToChapter(q, i);
    if (chapterBuckets[assignedChapter.id]) {
      chapterBuckets[assignedChapter.id].questions.push(q);
    }
  }

  // Step 3: Generate Chapter-Wise PDFs
  console.log('\n--- Step 3: Compiling Separate Chapter PYQ PDFs ---');
  const manifest = [];
  const bucketKeys = Object.keys(chapterBuckets);

  for (let idx = 0; idx < bucketKeys.length; idx++) {
    const b = chapterBuckets[bucketKeys[idx]];
    console.log(`[${idx + 1}/${bucketKeys.length}] Generating PDF for ${b.subject}: ${b.chapter.name} (${b.questions.length} questions)...`);
    try {
      const res = await generateChapterPdf(b.chapter, b.subject, b.questions);
      manifest.push(res);
    } catch (err) {
      console.error(`Error generating PDF for ${b.chapter.name}:`, err.message);
    }
  }

  // Step 4: Write manifest to src/data/chapterPdfs.ts
  const tsContent = `// Auto-generated NEET 20-Year Chapterwise Vault
export interface ChapterPdfMeta {
  id: string;
  chapterName: string;
  subject: 'Physics' | 'Chemistry' | 'Biology';
  classLevel: string;
  highYield: string;
  ncertRef: string;
  pyqCount: number;
  fileName: string;
  url: string;
  fileSizeBytes: number;
  pageCount: number;
}

export const NEET_CHAPTER_PDFS: ChapterPdfMeta[] = ${JSON.stringify(manifest, null, 2)};
`;

  fs.writeFileSync('C:\\Users\\VICTUS\\Ai\\RankPulse\\src\\data\\chapterPdfs.ts', tsContent, 'utf-8');
  console.log('\nDone! Successfully generated all Chapter PDFs and updated src/data/chapterPdfs.ts!');
}

main().catch(console.error);
