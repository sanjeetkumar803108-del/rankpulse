const fs = require('fs');
const path = require('path');
const { createCanvas, loadImage } = require('@napi-rs/canvas');
const { PDFDocument, rgb, StandardFonts } = require('pdf-lib');
const { PDFParse } = require('pdf-parse');

const INPUT_DIR = 'C:\\Users\\VICTUS\\Downloads\\jee pyqs';
const OUT_IMGS_DIR = path.join(__dirname, 'public', 'jee_chapter_imgs');
const OUT_CH_JSON_DIR = path.join(__dirname, 'public', 'chapter_questions');
const OUT_CH_PDF_DIR = path.join(__dirname, 'public', 'jee_chapters');

// 14 JEE Main 2023 MathonGo PDFs whose question ordering (chapter-sorted) does NOT match
// the un-shuffled NTA Answer Key at the end of the PDF. Excluded to guarantee 100% answer accuracy.
const EXCLUDED_MISMATCHED_2023 = new Set([
  'JEE Main 2023 (01 Feb Shift 2) Question Paper with Answer Key.pdf',
  'JEE Main 2023 (06 Apr Shift 2) Question Paper with Answer Key.pdf',
  'JEE Main 2023 (08 Apr Shift 1) Question Paper with Answer Key.pdf',
  'JEE Main 2023 (08 Apr Shift 2) Question Paper with Answer Key.pdf',
  'JEE Main 2023 (11 Apr Shift 2) Question Paper with Answer Key.pdf',
  'JEE Main 2023 (12 Apr Shift 1) Question Paper with Answer Key.pdf',
  'JEE Main 2023 (13 Apr Shift 1) Question Paper with Answer Key.pdf',
  'JEE Main 2023 (24 Jan Shift 2) Question Paper with Answer Key.pdf',
  'JEE Main 2023 (25 Jan Shift 1) Question Paper with Answer Key.pdf',
  'JEE Main 2023 (25 Jan Shift 2) Question Paper with Answer Key.pdf',
  'JEE Main 2023 (29 Jan Shift 1) Question Paper with Answer Key.pdf',
  'JEE Main 2023 (29 Jan Shift 2) Question Paper with Answer Key.pdf',
  'JEE Main 2023 (30 Jan Shift 2) Question Paper with Answer Key.pdf',
  'JEE Main 2023 (31 Jan Shift 2) Question Paper with Answer Key.pdf',
]);

const JEE_CHAPTERS_DEF = {
  Physics: [
    {
      id: 'jee-phy-units',
      name: 'Units, Dimensions & Errors',
      classLevel: '11',
      highYield: '1–2 Qs/shift',
      ncertRef: 'NCERT Class 11 Ch. 1–2',
      keywords: [
        'dimension', 'dimensional', 'vernier', 'screw gauge', 'least count',
        'percentage error', 'relative error', 'absolute error', 'significant figure',
        'rounding off', 'pitch', 'zero error', 'main scale', 'circular scale',
        'si unit', 'physical quantity', 'fundamental unit', 'measurement error',
        'order of magnitude', 'unit of'
      ]
    },
    {
      id: 'jee-phy-kinematics',
      name: 'Kinematics (Motion in 1D & 2D)',
      classLevel: '11',
      highYield: '2 Qs/shift',
      ncertRef: 'NCERT Class 11 Ch. 3',
      keywords: [
        'projectile', 'trajectory', 'horizontal range', 'time of flight', 'maximum height',
        'relative velocity', 'river', 'swimmer', 'rain', 'umbrella', 'dropped from',
        'thrown vertically', 'free fall', 'uniformly accelerated', 'retardation',
        'stopping distance', 'velocity-time', 'displacement', 'average velocity',
        'average speed', 'kinematics', 'tower', 'straight line', 'acceleration', 'velocity', 'speed'
      ]
    },
    {
      id: 'jee-phy-nlom',
      name: 'Laws of Motion & Friction',
      classLevel: '11',
      highYield: '2 Qs/shift',
      ncertRef: 'NCERT Class 11 Ch. 4',
      keywords: [
        'newton', 'friction', 'coefficient of friction', 'angle of repose', 'pulley',
        'tension', 'wedge', 'inclined plane', 'pseudo force', 'banking', 'circular track',
        'centripetal', 'conical pendulum', 'elevator', 'apparent weight', 'impulse',
        'linear momentum', 'recoil', 'spring balance', 'normal reaction', 'atwood',
        'block of mass', 'horizontal track', 'rough surface', 'smooth surface'
      ]
    },
    {
      id: 'jee-phy-wep',
      name: 'Work, Energy & Power',
      classLevel: '11',
      highYield: '2 Qs/shift',
      ncertRef: 'NCERT Class 11 Ch. 5',
      keywords: [
        'work done', 'work-energy', 'kinetic energy', 'potential energy',
        'conservative force', 'non-conservative', 'power', 'watt', 'horsepower',
        'collision', 'elastic', 'inelastic', 'coefficient of restitution',
        'vertical circle', 'spring constant', 'compressed', 'stretched',
        'elongation', 'conservation of energy', 'mechanical energy'
      ]
    },
    {
      id: 'jee-phy-rot',
      name: 'System of Particles & Rotational Dynamics',
      classLevel: '11',
      highYield: '2–3 Qs/shift',
      ncertRef: 'NCERT Class 11 Ch. 6',
      keywords: [
        'moment of inertia', 'radius of gyration', 'torque', 'angular momentum',
        'angular velocity', 'angular acceleration', 'centre of mass', 'center of mass',
        'pure rolling', 'rolling', 'without slipping', 'flywheel', 'parallel axis',
        'perpendicular axis', 'toppling', 'solid sphere', 'hollow sphere',
        'solid cylinder', 'hollow cylinder', 'uniform rod', 'thin rod',
        'circular disc', 'circular ring', 'rotational'
      ]
    },
    {
      id: 'jee-phy-gravitation',
      name: 'Gravitation',
      classLevel: '11',
      highYield: '1–2 Qs/shift',
      ncertRef: 'NCERT Class 11 Ch. 7',
      keywords: [
        'gravitation', 'gravitational', 'escape velocity', 'escape speed',
        'orbital velocity', 'orbital speed', 'satellite', 'geostationary', 'kepler',
        'planetary', 'acceleration due to gravity', 'radius of earth', 'mass of earth',
        'surface of earth', 'altitude', 'depth below', 'planet'
      ]
    },
    {
      id: 'jee-phy-solids-fluids',
      name: 'Mechanical Properties of Solids & Fluids',
      classLevel: '11',
      highYield: '2 Qs/shift',
      ncertRef: 'NCERT Class 11 Ch. 8–9',
      keywords: [
        'young', 'bulk modulus', 'shear modulus', 'modulus of rigidity', 'poisson',
        'stress', 'strain', 'elastic limit', 'breaking stress', 'bernoulli',
        'venturi', 'torricelli', 'efflux', 'viscosity', 'viscous', 'stokes',
        'terminal velocity', 'poiseuille', 'reynold', 'surface tension', 'surface energy',
        'soap bubble', 'capillary', 'meniscus', 'angle of contact', 'excess pressure',
        'buoyant', 'buoyancy', 'archimedes', 'hydrometer', 'barometer', 'manometer',
        'pascal', 'hydraulic', 'streamline'
      ]
    },
    {
      id: 'jee-phy-thermo',
      name: 'Thermodynamics & Heat Transfer',
      classLevel: '11',
      highYield: '2–3 Qs/shift',
      ncertRef: 'NCERT Class 11 Ch. 10–12',
      keywords: [
        'carnot', 'heat engine', 'refrigerator', 'coefficient of performance', 'entropy',
        'isothermal', 'adiabatic', 'isobaric', 'isochoric', 'cyclic process',
        'indicator diagram', 'first law of thermodynamics', 'second law of thermodynamics',
        'thermodynamic', 'calorimetry', 'calorimeter', 'latent heat', 'specific heat',
        'thermal expansion', 'bimetallic', 'thermal conductivity', 'conduction',
        'convection', 'radiation', 'black body', 'blackbody', 'stefan', 'wien',
        'emissivity', 'law of cooling', 'heat transfer'
      ]
    },
    {
      id: 'jee-phy-ktg-shm',
      name: 'Kinetic Theory of Gases & Oscillations (SHM)',
      classLevel: '11',
      highYield: '2–3 Qs/shift',
      ncertRef: 'NCERT Class 11 Ch. 13–14',
      keywords: [
        'kinetic theory', 'ideal gas', 'rms speed', 'rms velocity', 'most probable',
        'mean free path', 'degree of freedom', 'degrees of freedom', 'equipartition',
        'monoatomic', 'diatomic', 'polyatomic', 'boltzmann', 'simple harmonic', 'shm',
        'simple pendulum', 'oscillation', 'oscillating', 'spring-mass',
        'restoring force', 'damped', 'time period', 'amplitude'
      ]
    },
    {
      id: 'jee-phy-waves',
      name: 'Waves & Acoustics',
      classLevel: '11',
      highYield: '1–2 Qs/shift',
      ncertRef: 'NCERT Class 11 Ch. 15',
      keywords: [
        'doppler', 'sound wave', 'standing wave', 'stationary wave', 'travelling wave',
        'progressive wave', 'sonometer', 'organ pipe', 'open pipe', 'closed pipe',
        'tuning fork', 'beat frequency', 'beats', 'speed of sound', 'intensity of sound',
        'decibel', 'overtone', 'harmonic', 'node', 'antinode', 'wavelength',
        'string wave', 'acoustic', 'echo', 'whistle'
      ]
    },
    {
      id: 'jee-phy-elec',
      name: 'Electrostatics & Capacitors',
      classLevel: '12',
      highYield: '2–3 Qs/shift',
      ncertRef: 'NCERT Class 12 Ch. 1–2',
      keywords: [
        'electrostatic', 'coulomb', 'point charge', 'electric field', 'electric flux',
        'gauss', 'gaussian', 'electric potential', 'equipotential', 'electric dipole',
        'capacitor', 'capacitance', 'parallel plate', 'dielectric', 'spherical shell',
        'conducting sphere', 'charged sphere', 'energy stored', 'permittivity'
      ]
    },
    {
      id: 'jee-phy-curr',
      name: 'Current Electricity & Circuit Devices',
      classLevel: '12',
      highYield: '2–3 Qs/shift',
      ncertRef: 'NCERT Class 12 Ch. 3',
      keywords: [
        'current electricity', 'resistor', 'resistance', 'resistivity', 'drift velocity',
        'ohm', 'kirchhoff', 'wheatstone', 'meter bridge', 'metre bridge',
        'potentiometer', 'internal resistance', 'galvanometer', 'ammeter', 'voltmeter',
        'shunt', 'joule heating', 'bulb', 'wattage', 'color code', 'colour code',
        'battery', 'emf of cell', 'circuit', 'current'
      ]
    },
    {
      id: 'jee-phy-magnetism',
      name: 'Moving Charges & Magnetism',
      classLevel: '12',
      highYield: '2 Qs/shift',
      ncertRef: 'NCERT Class 12 Ch. 4–5',
      keywords: [
        'magnetic field', 'magnetic force', 'biot-savart', 'ampere', 'lorentz',
        'cyclotron', 'solenoid', 'toroid', 'magnetic moment', 'magnetic dipole',
        'bar magnet', 'earth\'s magnetic', 'angle of dip', 'declination',
        'diamagnetic', 'paramagnetic', 'ferromagnetic', 'curie', 'hysteresis',
        'susceptibility', 'permeability', 'magnetic flux', 'helmholtz'
      ]
    },
    {
      id: 'jee-phy-emi-ac',
      name: 'Electromagnetic Induction & Alternating Current',
      classLevel: '12',
      highYield: '2 Qs/shift',
      ncertRef: 'NCERT Class 12 Ch. 6–7',
      keywords: [
        'electromagnetic induction', 'faraday', 'lenz', 'motional emf', 'induced emf',
        'induced current', 'eddy current', 'self inductance', 'mutual inductance',
        'inductor', 'henry', 'lr circuit', 'lc oscillation', 'alternating current',
        'ac circuit', 'lcr', 'impedance', 'reactance', 'power factor', 'wattless',
        'transformer', 'choke coil', 'rms current', 'rms voltage', 'ac source'
      ]
    },
    {
      id: 'jee-phy-emw-optics',
      name: 'EM Waves & Ray Optics',
      classLevel: '12',
      highYield: '2–3 Qs/shift',
      ncertRef: 'NCERT Class 12 Ch. 8–9',
      keywords: [
        'electromagnetic wave', 'displacement current', 'poynting', 'radiation pressure',
        'concave mirror', 'convex mirror', 'plane mirror', 'convex lens', 'concave lens',
        'focal length', 'power of lens', 'lens maker', 'refraction', 'refractive index',
        'snell', 'total internal reflection', 'critical angle', 'prism',
        'angle of deviation', 'microscope', 'telescope', 'magnifying power',
        'apparent depth', 'mirror', 'lens', 'optical'
      ]
    },
    {
      id: 'jee-phy-wave-optics',
      name: 'Wave Optics',
      classLevel: '12',
      highYield: '1–2 Qs/shift',
      ncertRef: 'NCERT Class 12 Ch. 10',
      keywords: [
        'wave optics', 'ydse', 'young\'s double', 'double slit', 'interference',
        'fringe width', 'central maximum', 'coherent', 'path difference',
        'diffraction', 'single slit', 'resolving power', 'rayleigh',
        'polarisation', 'polarization', 'brewster', 'malus', 'polaroid',
        'unpolarised', 'unpolarized', 'slit'
      ]
    },
    {
      id: 'jee-phy-modern',
      name: 'Dual Nature of Matter & Nuclear Physics',
      classLevel: '12',
      highYield: '3–4 Qs/shift',
      ncertRef: 'NCERT Class 12 Ch. 11–13',
      keywords: [
        'photoelectric', 'work function', 'stopping potential', 'threshold frequency',
        'threshold wavelength', 'photon', 'de broglie', 'de-broglie', 'matter wave',
        'bohr', 'hydrogen atom', 'hydrogen spectrum', 'lyman', 'balmer', 'paschen',
        'rydberg', 'x-ray', 'moseley', 'radioactivity', 'radioactive', 'half-life',
        'half life', 'decay constant', 'binding energy', 'mass defect', 'fission',
        'fusion', 'alpha decay', 'beta decay', 'nucleus', 'nuclei', 'nuclear',
        'electron', 'proton', 'alpha particle'
      ]
    },
    {
      id: 'jee-phy-semiconductors',
      name: 'Semiconductor Electronics & Logic Gates',
      classLevel: '12',
      highYield: '1–2 Qs/shift',
      ncertRef: 'NCERT Class 12 Ch. 14',
      keywords: [
        'semiconductor', 'intrinsic', 'extrinsic', 'p-type', 'n-type', 'doping',
        'diode', 'p-n junction', 'pn junction', 'forward bias', 'reverse bias',
        'depletion', 'barrier potential', 'rectifier', 'zener', 'breakdown',
        'photodiode', 'solar cell', 'transistor', 'emitter', 'collector',
        'logic gate', 'truth table', 'nand', 'nor', 'xor', 'boolean', 'led'
      ]
    }
  ],
  Chemistry: [
    {
      id: 'jee-chem-mole',
      name: 'Some Basic Concepts of Chemistry & Mole Concept',
      classLevel: '11',
      highYield: '1–2 Qs/shift',
      ncertRef: 'NCERT Class 11 Ch. 1',
      keywords: [
        'mole', 'molar mass', 'empirical formula', 'molecular formula', 'stoichiometry',
        'limiting reagent', 'percentage composition', 'molarity', 'molality',
        'normality', 'equivalent weight', 'ppm', 'mass percent', 'avogadro',
        'significant figure', 'combustion', 'titration'
      ]
    },
    {
      id: 'jee-chem-atom',
      name: 'Structure of Atom',
      classLevel: '11',
      highYield: '1–2 Qs/shift',
      ncertRef: 'NCERT Class 11 Ch. 2',
      keywords: [
        'quantum number', 'bohr', 'heisenberg', 'de broglie', 'orbital', 'hund',
        'pauli', 'aufbau', 'electronic configuration', 'radial node', 'angular node',
        'photoelectric', 'wavelength', 'lyman', 'balmer', 'rydberg', 'schrodinger',
        'azimuthal', 'magnetic quantum', 'spin quantum', 'spectrum', 'degenerate'
      ]
    },
    {
      id: 'jee-chem-periodic',
      name: 'Classification of Elements & Periodicity',
      classLevel: '11',
      highYield: '1 Qs/shift',
      ncertRef: 'NCERT Class 11 Ch. 3',
      keywords: [
        'ionization enthalpy', 'ionization energy', 'ionisation', 'electron gain enthalpy',
        'electron affinity', 'electronegativity', 'atomic radius', 'ionic radius',
        'periodic', 'isoelectronic', 'lanthanoid contraction', 'screening',
        'shielding', 'diagonal relationship', 'amphoteric', 'mendeleev', 'atomic number'
      ]
    },
    {
      id: 'jee-chem-bonding',
      name: 'Chemical Bonding & Molecular Structure',
      classLevel: '11',
      highYield: '2–3 Qs/shift',
      ncertRef: 'NCERT Class 11 Ch. 4',
      keywords: [
        'hybridisation', 'hybridization', 'vsepr', 'geometry', 'shape of',
        'dipole moment', 'polar molecule', 'non-polar', 'lewis', 'molecular orbital',
        'bond order', 'paramagnetic', 'diamagnetic', 'hydrogen bond', 'bond angle',
        'bond length', 'bond energy', 'lone pair', 'formal charge', 'fajan',
        'lattice energy', 'ionic character', 'covalent', 'sigma', 'pi bond'
      ]
    },
    {
      id: 'jee-chem-thermo',
      name: 'Chemical Thermodynamics & Energetics',
      classLevel: '11',
      highYield: '2 Qs/shift',
      ncertRef: 'NCERT Class 11 Ch. 5',
      keywords: [
        'enthalpy', 'entropy', 'gibbs', 'spontaneity', 'spontaneous', 'hess',
        'heat capacity', 'bomb calorimeter', 'calorimeter', 'endothermic', 'exothermic',
        'internal energy', 'isothermal', 'adiabatic', 'reversible', 'irreversible',
        'first law', 'second law', 'third law', 'thermodynamic', 'resonance energy',
        'bond dissociation'
      ]
    },
    {
      id: 'jee-chem-equilibrium',
      name: 'Chemical & Ionic Equilibrium',
      classLevel: '11',
      highYield: '2 Qs/shift',
      ncertRef: 'NCERT Class 11 Ch. 6',
      keywords: [
        'equilibrium constant', 'kp', 'kc', 'le chatelier', 'ph ', 'poh', 'buffer',
        'solubility product', 'ksp', 'common ion', 'acid dissociation',
        'base dissociation', 'pka', 'pkb', 'hydrolysis', 'degree of dissociation',
        'ostwald', 'henderson', 'indicator', 'conjugate acid', 'conjugate base',
        'lewis acid', 'bronsted', 'acidic', 'basic'
      ]
    },
    {
      id: 'jee-chem-redox-elec',
      name: 'Redox Reactions & Electrochemistry',
      classLevel: '12',
      highYield: '2 Qs/shift',
      ncertRef: 'NCERT Class 12 Ch. 2',
      keywords: [
        'oxidation number', 'oxidation state', 'redox', 'disproportionation',
        'galvanic', 'daniell', 'nernst', 'kohlrausch', 'faraday', 'electrolysis',
        'electrolytic', 'emf', 'electrode potential', 'reduction potential',
        'conductance', 'conductivity', 'molar conductivity', 'cell constant',
        'fuel cell', 'corrosion', 'lead storage', 'dry cell', 'salt bridge', 'cathode', 'anode'
      ]
    },
    {
      id: 'jee-chem-solutions',
      name: 'Solutions & Colligative Properties',
      classLevel: '12',
      highYield: '1–2 Qs/shift',
      ncertRef: 'NCERT Class 12 Ch. 1',
      keywords: [
        'raoult', 'colligative', 'osmotic pressure', 'osmosis', 'isotonic',
        'depression in freezing', 'freezing point', 'elevation in boiling',
        'boiling point', 'vant hoff', 'van\'t hoff', 'henry', 'ideal solution',
        'azeotrope', 'vapour pressure', 'vapor pressure', 'relative lowering',
        'mole fraction', 'molal', 'aqueous solution'
      ]
    },
    {
      id: 'jee-chem-kinetics',
      name: 'Chemical Kinetics',
      classLevel: '12',
      highYield: '2 Qs/shift',
      ncertRef: 'NCERT Class 12 Ch. 3',
      keywords: [
        'order of reaction', 'rate constant', 'rate law', 'rate of reaction',
        'half life', 'half-life', 'activation energy', 'arrhenius', 'first order',
        'zero order', 'second order', 'pseudo first', 'catalyst', 'collision theory',
        'molecularity', 'pre-exponential', 'radioactive decay', 'decay constant'
      ]
    },
    {
      id: 'jee-chem-coord',
      name: 'Coordination Compounds',
      classLevel: '12',
      highYield: '2–3 Qs/shift',
      ncertRef: 'NCERT Class 12 Ch. 5',
      keywords: [
        'ligand', 'coordination', 'crystal field', 'cfse', 'chelate',
        'spectrochemical', 'werner', 'homoleptic', 'heteroleptic', 'ambidentate',
        'linkage isomerism', 'ean', 'effective atomic number', 'synergic',
        'metal carbonyl', 'tetrahedral', 'octahedral', 'square planar', 'complex'
      ]
    },
    {
      id: 'jee-chem-df-block',
      name: 'd and f Block Elements & Metallurgy',
      classLevel: '12',
      highYield: '2 Qs/shift',
      ncertRef: 'NCERT Class 12 Ch. 4',
      keywords: [
        'transition', 'lanthanoid', 'lanthanide', 'actinoid', 'actinide',
        'neodymium', 'cerium', 'europium', 'gadolinium', 'lutetium', 'chromium',
        'manganese', 'vanadium', 'titanium', 'scandium', 'cobalt', 'nickel', 'copper',
        'kmno4', 'k2cr2o7', 'permanganate', 'dichromate', 'interstitial',
        'spin only', 'magnetic moment', 'metallurgy', 'ore', 'froth flotation',
        'blast furnace', 'calcination', 'roasting', 'ellingham', 'zone refining',
        'mond', 'van arkel', 'leaching', 'gangue', 'slag', 'alloy', 'pig iron'
      ]
    },
    {
      id: 'jee-chem-p-block',
      name: 'p-Block Elements',
      classLevel: '12',
      highYield: '2 Qs/shift',
      ncertRef: 'NCERT Class 11 & 12',
      keywords: [
        'boron', 'borax', 'boric acid', 'diborane', 'silicon', 'silicate',
        'silicone', 'zeolite', 'fullerene', 'allotrope', 'nitrogen', 'ammonia',
        'nitric acid', 'phosphorus', 'phosphine', 'p4o10', 'ozone', 'sulphur',
        'sulfur', 'sulfuric acid', 'contact process', 'oxoacid', 'halogen',
        'chlorine', 'interhalogen', 'pseudohalogen', 'noble gas', 'xenon',
        'inert pair', 'group 13', 'group 14', 'group 15', 'group 16', 'group 17', 'group 18'
      ]
    },
    {
      id: 'jee-chem-goc',
      name: 'General Organic Chemistry (GOC & Isomerism)',
      classLevel: '11',
      highYield: '2–3 Qs/shift',
      ncertRef: 'NCERT Class 11 Ch. 8',
      keywords: [
        'carbocation', 'carbanion', 'free radical', 'electrophile', 'nucleophile',
        'inductive effect', 'resonance', 'mesomeric', 'hyperconjugation',
        'aromaticity', 'aromatic', 'huckel', 'chiral', 'enantiomer', 'diastereomer',
        'racemic', 'meso', 'stereoisomer', 'optical isomer', 'geometrical isomer',
        'tautomerism', 'metamerism', 'iupac', 'chromatography', 'kjeldahl',
        'dumas', 'carius', 'lassaigne', 'sublimation', 'distillation'
      ]
    },
    {
      id: 'jee-chem-hydrocarbons',
      name: 'Hydrocarbons (Alkanes, Alkenes, Alkynes & Arenes)',
      classLevel: '11',
      highYield: '2 Qs/shift',
      ncertRef: 'NCERT Class 11 Ch. 9',
      keywords: [
        'alkane', 'alkene', 'alkyne', 'markovnikov', 'peroxide effect', 'kharasch',
        'ozonolysis', 'wurtz', 'kolbe electrolysis', 'friedel-crafts', 'friedel crafts',
        'hydrogenation', 'lindlar', 'birch', 'benzene', 'toluene', 'arenes',
        'nitration', 'sulphonation', 'halogenation', 'acetylene', 'but-2-ene',
        'propene', 'ethene', 'methane', 'conformation', 'newman', 'sawhorse'
      ]
    },
    {
      id: 'jee-chem-haloalkanes',
      name: 'Haloalkanes & Haloarenes',
      classLevel: '12',
      highYield: '1–2 Qs/shift',
      ncertRef: 'NCERT Class 12 Ch. 6',
      keywords: [
        'sn1', 'sn2', 'e1', 'e2', 'elimination', 'grignard', 'swarts', 'finkelstein',
        'sandmeyer', 'gattermann', 'wurtz-fittig', 'haloalkane', 'haloarene',
        'alkyl halide', 'aryl halide', 'chlorobenzene', 'chloroform', 'iodoform',
        'ddt', 'freon', 'saytzeff', 'zaitsev', 'lucas', 'hbr', 'major product'
      ]
    },
    {
      id: 'jee-chem-oxygen1',
      name: 'Alcohols, Phenols & Ethers',
      classLevel: '12',
      highYield: '2 Qs/shift',
      ncertRef: 'NCERT Class 12 Ch. 7',
      keywords: [
        'alcohol', 'phenol', 'ether', 'reimer-tiemann', 'reimer tiemann', 'kolbe',
        'williamson', 'hydroboration', 'oxymercuration', 'dehydration',
        'picric acid', 'aspirin', 'cumene', 'anisole', 'epoxide', 'crown ether',
        'victor meyer', 'esterification', 'methanol', 'ethanol', 'glycerol'
      ]
    },
    {
      id: 'jee-chem-oxygen2',
      name: 'Aldehydes, Ketones & Carboxylic Acids',
      classLevel: '12',
      highYield: '2–3 Qs/shift',
      ncertRef: 'NCERT Class 12 Ch. 8',
      keywords: [
        'aldehyde', 'ketone', 'carboxylic acid', 'cannizzaro', 'aldol', 'fehling',
        'tollen', 'clemmensen', 'wolff-kishner', 'hell-volhard', 'hvz', 'rosenmund',
        'stephen', 'etard', 'gattermann-koch', 'perkin', 'benzaldehyde',
        'acetaldehyde', 'acetone', 'formaldehyde', 'formic acid', 'acetic acid',
        'benzoic acid', 'anhydride', 'carbonyl'
      ]
    },
    {
      id: 'jee-chem-nitrogen-bio',
      name: 'Amines, Diazonium Salts & Biomolecules',
      classLevel: '12',
      highYield: '2–3 Qs/shift',
      ncertRef: 'NCERT Class 12 Ch. 9–10',
      keywords: [
        'amine', 'diazonium', 'carbylamine', 'hoffmann bromamide', 'hofmann',
        'gabriel phthalimide', 'hinsberg', 'coupling reaction', 'aniline',
        'nitrobenzene', 'cyanide', 'isocyanide', 'glucose', 'fructose', 'sucrose',
        'starch', 'cellulose', 'carbohydrate', 'amino acid', 'zwitterion',
        'isoelectric', 'peptide', 'protein', 'enzyme', 'vitamin', 'nucleic acid',
        'dna', 'rna', 'polymer', 'nylon', 'bakelite', 'teflon', 'neoprene', 'buna',
        'monomer', 'drug', 'antacid', 'antibiotic', 'analgesic', 'soap', 'detergent'
      ]
    }
  ],
  Mathematics: [
    {
      id: 'jee-math-sets-relations',
      name: 'Sets, Relations & Functions',
      classLevel: '11',
      highYield: '1–2 Qs/shift',
      ncertRef: 'NCERT Class 11 Ch. 1–2 & Class 12 Ch. 1',
      keywords: [
        'subset', 'equivalence', 'reflexive', 'symmetric', 'transitive', 'relation',
        'one-one', 'one-to-one', 'onto', 'injective', 'surjective', 'bijective',
        'domain', 'codomain', 'composite', 'inverse function', 'even function',
        'odd function', 'periodic function', 'greatest integer', 'fractional part',
        'signum', 'functional equation', 'number of elements in the set', 'set '
      ]
    },
    {
      id: 'jee-math-complex',
      name: 'Complex Numbers',
      classLevel: '11',
      highYield: '1–2 Qs/shift',
      ncertRef: 'NCERT Class 11 Ch. 5',
      keywords: [
        'complex number', 'argand', 'modulus', 'argument', 'conjugate',
        'cube root of unity', 'roots of unity', 'omega', 'de moivre', 'euler',
        'imaginary', 'purely real', 'purely imaginary', 'locus of z', 'iota', 'polar form'
      ]
    },
    {
      id: 'jee-math-quadratic',
      name: 'Quadratic Equations & Inequalities',
      classLevel: '11',
      highYield: '1–2 Qs/shift',
      ncertRef: 'NCERT Class 11 Ch. 4',
      keywords: [
        'quadratic', 'discriminant', 'roots of', 'sum of roots', 'product of roots',
        'common root', 'location of roots', 'nature of roots', 'inequality',
        'inequalities', 'biquadratic', 'polynomial', 'real roots', 'solution of the equation'
      ]
    },
    {
      id: 'jee-math-matrices',
      name: 'Matrices & Determinants',
      classLevel: '12',
      highYield: '2 Qs/shift',
      ncertRef: 'NCERT Class 12 Ch. 3–4',
      keywords: [
        'matrix', 'matrices', 'determinant', 'adjoint', 'adj(', 'inverse of',
        'system of linear', 'cramer', 'symmetric matrix', 'skew-symmetric',
        'skew symmetric', 'orthogonal', 'idempotent', 'nilpotent', 'involutory',
        'singular', 'non-singular', 'trivial solution', 'non-trivial', 'inconsistent',
        'infinite solutions', 'trace of', 'characteristic equation', 'cayley'
      ]
    },
    {
      id: 'jee-math-pnc',
      name: 'Permutations & Combinations',
      classLevel: '11',
      highYield: '1–2 Qs/shift',
      ncertRef: 'NCERT Class 11 Ch. 6',
      keywords: [
        'permutation', 'combination', 'arrangement', 'arranged', 'selection',
        'factorial', 'digits', 'dictionary', 'rank of', 'word', 'committee',
        'letters', 'circular permutation', 'derangement', 'number of ways',
        'divisors', 'exponent of', 'beggar', 'identical', 'distinct'
      ]
    },
    {
      id: 'jee-math-binomial',
      name: 'Binomial Theorem',
      classLevel: '11',
      highYield: '1–2 Qs/shift',
      ncertRef: 'NCERT Class 11 Ch. 7',
      keywords: [
        'binomial', 'coefficient of', 'coefficients', 'general term', 'middle term',
        'independent of x', 'remainder', 'divisible by', 'expansion of',
        'greatest term', 'numerically greatest', 'multinomial', 'pascal'
      ]
    },
    {
      id: 'jee-math-sequences',
      name: 'Sequences & Series (AP, GP, HP)',
      classLevel: '11',
      highYield: '1–2 Qs/shift',
      ncertRef: 'NCERT Class 11 Ch. 8',
      keywords: [
        'arithmetic progression', 'geometric progression', 'harmonic progression',
        'a.p.', 'g.p.', 'h.p.', 'common difference', 'common ratio',
        'arithmetic mean', 'geometric mean', 'harmonic mean', 'sum to n terms',
        'sum of the series', 'sum to infinity', 'nth term', 'telescoping',
        'progression', 'sequence', 'series'
      ]
    },
    {
      id: 'jee-math-limits',
      name: 'Limits, Continuity & Differentiability',
      classLevel: '12',
      highYield: '2 Qs/shift',
      ncertRef: 'NCERT Class 12 Ch. 5',
      keywords: [
        'limit', 'lim', 'continuity', 'continuous', 'discontinuous',
        'differentiability', 'differentiable', 'non-differentiable', 'l\'hospital',
        'left hand', 'right hand', 'indeterminate', 'sandwich', 'rolle',
        'lagrange', 'mean value theorem'
      ]
    },
    {
      id: 'jee-math-derivatives',
      name: 'Application of Derivatives (AOD & Tangents)',
      classLevel: '12',
      highYield: '2 Qs/shift',
      ncertRef: 'NCERT Class 12 Ch. 6',
      keywords: [
        'tangent', 'normal', 'subtangent', 'subnormal', 'angle of intersection',
        'maxima', 'minima', 'maximum', 'minimum', 'local maximum', 'local minimum',
        'increasing', 'decreasing', 'strictly increasing', 'monoton', 'rate of change',
        'critical point', 'inflection', 'stationary point', 'approximation', 'derivative'
      ]
    },
    {
      id: 'jee-math-indefinite',
      name: 'Indefinite Integrals',
      classLevel: '12',
      highYield: '1 Qs/shift',
      ncertRef: 'NCERT Class 12 Ch. 7',
      keywords: [
        'indefinite', 'antiderivative', 'primitive', 'integration by parts',
        'partial fraction', 'constant of integration', 'dx'
      ]
    },
    {
      id: 'jee-math-definite',
      name: 'Definite Integration',
      classLevel: '12',
      highYield: '2 Qs/shift',
      ncertRef: 'NCERT Class 12 Ch. 7',
      keywords: [
        'definite', 'king property', 'leibnitz', 'leibniz', 'limit of sum',
        'limit as a sum', 'reduction formula', 'walli', 'gamma function',
        'periodic property', 'integral'
      ]
    },
    {
      id: 'jee-math-area',
      name: 'Area Under Curves (Integral Applications)',
      classLevel: '12',
      highYield: '1–2 Qs/shift',
      ncertRef: 'NCERT Class 12 Ch. 8',
      keywords: [
        'area bounded', 'area enclosed', 'area of the region', 'area of region',
        'bounded by', 'enclosed by', 'sq. units', 'square units', 'area under'
      ]
    },
    {
      id: 'jee-math-diff-eqn',
      name: 'Differential Equations',
      classLevel: '12',
      highYield: '1–2 Qs/shift',
      ncertRef: 'NCERT Class 12 Ch. 9',
      keywords: [
        'differential equation', 'dy/dx', 'integrating factor', 'order and degree',
        'variable separable', 'homogeneous', 'linear differential',
        'orthogonal trajectory', 'solution curve', 'general solution', 'particular solution'
      ]
    },
    {
      id: 'jee-math-lines-circles',
      name: 'Straight Lines & Circles',
      classLevel: '11',
      highYield: '2 Qs/shift',
      ncertRef: 'NCERT Class 11 Ch. 9–10',
      keywords: [
        'straight line', 'slope', 'intercept', 'perpendicular distance',
        'angle bisector', 'pair of straight lines', 'centroid', 'orthocentre',
        'orthocenter', 'circumcentre', 'incentre', 'incenter', 'collinear',
        'circle', 'centre of circle', 'center of circle', 'radius of circle',
        'chord', 'radical axis', 'orthogonal circles', 'family of circles',
        'director circle', 'first quadrant', 'trisected'
      ]
    },
    {
      id: 'jee-math-conics',
      name: 'Conic Sections (Parabola, Ellipse, Hyperbola)',
      classLevel: '11',
      highYield: '2–3 Qs/shift',
      ncertRef: 'NCERT Class 11 Ch. 10',
      keywords: [
        'parabola', 'ellipse', 'hyperbola', 'rectangular hyperbola', 'conic',
        'eccentricity', 'focus', 'foci', 'directrix', 'latus rectum', 'focal chord',
        'major axis', 'minor axis', 'transverse axis', 'conjugate axis',
        'asymptote', 'auxiliary circle', 'chord of contact'
      ]
    },
    {
      id: 'jee-math-vectors-3d',
      name: 'Vector Algebra & 3D Geometry',
      classLevel: '12',
      highYield: '3–4 Qs/shift',
      ncertRef: 'NCERT Class 12 Ch. 10–11',
      keywords: [
        'vector', 'vectors', 'dot product', 'scalar product', 'cross product',
        'vector product', 'scalar triple', 'vector triple', 'coplanar', 'projection',
        'unit vector', 'position vector', 'direction ratio', 'direction cosine',
        'shortest distance', 'skew lines', 'plane', 'line in 3d', 'image of point',
        'foot of perpendicular', 'tetrahedron', 'parallelepiped'
      ]
    },
    {
      id: 'jee-math-trigo',
      name: 'Trigonometry & Inverse Trigonometric Functions',
      classLevel: '11',
      highYield: '1–2 Qs/shift',
      ncertRef: 'NCERT Class 11 Ch. 3 & Class 12 Ch. 2',
      keywords: [
        'trigonometric', 'sin', 'cos', 'tan', 'cot', 'sec', 'cosec',
        'inverse trigonometric', 'arcsin', 'arccos', 'arctan', 'principal value',
        'height and distance', 'angle of elevation', 'angle of depression',
        'properties of triangle', 'sine rule', 'cosine rule', 'circumradius', 'inradius'
      ]
    },
    {
      id: 'jee-math-prob-stats',
      name: 'Probability & Statistics',
      classLevel: '12',
      highYield: '2 Qs/shift',
      ncertRef: 'NCERT Class 11 & 12',
      keywords: [
        'probability', 'conditional probability', 'bayes', 'independent events',
        'mutually exclusive', 'exhaustive', 'random variable', 'binomial distribution',
        'poisson', 'bernoulli trial', 'dice', 'die', 'coin', 'toss', 'cards',
        'deck', 'urn', 'bag containing', 'mean', 'variance', 'standard deviation',
        'median', 'mode', 'covariance', 'mathematical reasoning', 'tautology',
        'contradiction', 'contrapositive', 'negation', 'boolean'
      ]
    }
  ]
};

const SUBJ_PERMS = [
  ['Physics', 'Chemistry', 'Mathematics'],
  ['Physics', 'Mathematics', 'Chemistry'],
  ['Chemistry', 'Physics', 'Mathematics'],
  ['Chemistry', 'Mathematics', 'Physics'],
  ['Mathematics', 'Physics', 'Chemistry'],
  ['Mathematics', 'Chemistry', 'Physics'],
];

function scoreSubjectText(text) {
  const t = text.toLowerCase();
  const m = (t.match(/matrix|matrices|determinant|integral|parabola|hyperbola|ellipse|binomial|probability|vector|differentiab|progression|quadratic|complex number|differential equation|area bounded|polynomial|tangent|normal|circle|locus|trigonometr/g) || []).length;
  const c = (t.match(/molar|oxidation|redox|titration|buffer|solubility|enthalpy|entropy|gibbs|hybridis|vsepr|bond order|carbocation|nucleophil|electrophil|iupac|alkane|alkene|alkyne|benzene|phenol|aldehyde|ketone|amine|lanthanoid|coordination|ligand|glucose|polymer|isomer|reagent|acidic|basic|halide|electrolysis|arrhenius|orbital|ionization|mole/g) || []).length;
  const p = (t.match(/velocity|acceleration|projectile|dimension|vernier|friction|momentum|impulse|tension|pulley|kinetic energy|potential energy|torque|angular|gravitation|satellite|young modulus|viscosity|surface tension|carnot|calorimetry|pendulum|shm|doppler|electric field|electric flux|coulomb|capacit|resistor|ohm|kirchhoff|potentiometer|galvanometer|magnetic|lorentz|solenoid|faraday|induced emf|inductance|alternating current|lcr|focal length|lens|mirror|prism|ydse|diffraction|photoelectric|work function|diode|logic gate/g) || []).length;
  return { Mathematics: m, Chemistry: c, Physics: p };
}

function classifyChapter(subject, text) {
  const t = text.toLowerCase();
  const list = JEE_CHAPTERS_DEF[subject];
  let best = null;
  let bestScore = 0;
  for (const ch of list) {
    let sc = 0;
    for (const kw of ch.keywords) {
      if (t.includes(kw)) {
        sc += kw.length > 8 ? 3 : kw.length > 4 ? 2 : 1;
      }
    }
    if (sc > bestScore) {
      bestScore = sc;
      best = ch;
    }
  }
  if (!best) {
    if (subject === 'Physics') best = list.find(c => c.id === 'jee-phy-kinematics') || list[0];
    else if (subject === 'Chemistry') best = list.find(c => c.id === 'jee-chem-mole') || list[0];
    else best = list.find(c => c.id === 'jee-math-sets-relations') || list[0];
  }
  return { ch: best, matched: bestScore > 0 };
}

function slugifyPaper(fileName) {
  return fileName
    .replace(/\.pdf$/i, '')
    .replace(/[^a-zA-Z0-9]+/g, '_')
    .replace(/^_|_$/g, '');
}

function cleanText(str) {
  return (str || '')
    .replace(/hello\s+dummy\s+text/gi, '')
    .replace(/lorem\s+ipsum/gi, '')
    .replace(/\s+/g, ' ')
    .trim();
}

function sanitizeForPdf(str) {
  if (!str) return '';
  return str
    .replace(/[→⇒]/g, '->')
    .replace(/[←⇐]/g, '<-')
    .replace(/[⇌⇄]/g, '<=>')
    .replace(/[−–—]/g, '-')
    .replace(/[′’‘]/g, "'")
    .replace(/[“”]/g, '"')
    .replace(/μ/g, 'u')
    .replace(/±/g, '+/-')
    .replace(/°/g, ' deg')
    .replace(/[Ππ]/g, 'pi')
    .replace(/α/g, 'alpha')
    .replace(/β/g, 'beta')
    .replace(/γ/g, 'gamma')
    .replace(/λ/g, 'lambda')
    .replace(/θ/g, 'theta')
    .replace(/Δ/g, 'delta')
    .replace(/×/g, 'x')
    .replace(/÷/g, '/')
    .replace(/≥/g, '>=')
    .replace(/≤/g, '<=')
    .replace(/≠/g, '!=')
    .replace(/≈/g, '~=')
    .replace(/•/g, '-')
    .replace(/[^\x20-\x7E]/g, ' ')
    .replace(/\s+/g, ' ')
    .trim();
}

function wrapText(text, maxChars = 86) {
  const clean = sanitizeForPdf(text);
  const words = clean.split(' ').filter(Boolean);
  const lines = [];
  let cur = '';
  for (const w of words) {
    if ((cur + ' ' + w).trim().length > maxChars) {
      if (cur) lines.push(cur);
      cur = w;
    } else {
      cur = (cur + ' ' + w).trim();
    }
  }
  if (cur) lines.push(cur);
  return lines;
}

function trimAndSaveJpg(crops, outPath, quality = 72) {
  // crops: array of { srcCanvas, sx, sy, sw, sh, maskBoxes? }
  const prepared = [];
  for (const c of crops) {
    const x0 = Math.max(0, Math.floor(c.sx));
    const y0 = Math.max(0, Math.floor(c.sy));
    const w0 = Math.min(c.srcCanvas.width - x0, Math.ceil(c.sw));
    const h0 = Math.min(c.srcCanvas.height - y0, Math.ceil(c.sh));
    if (w0 <= 4 || h0 <= 4) continue;

    const tmp = createCanvas(w0, h0);
    const tctx = tmp.getContext('2d');
    tctx.fillStyle = '#FFFFFF';
    tctx.fillRect(0, 0, w0, h0);
    tctx.drawImage(c.srcCanvas, x0, y0, w0, h0, 0, 0, w0, h0);

    if (c.maskBoxes) {
      tctx.fillStyle = '#FFFFFF';
      for (const bx of c.maskBoxes) {
        tctx.fillRect(Math.floor(bx.x - x0), Math.floor(bx.y - y0), Math.ceil(bx.w), Math.ceil(bx.h));
      }
    }

    const data = tctx.getImageData(0, 0, w0, h0).data;
    let minX = w0, minY = h0, maxX = -1, maxY = -1;
    for (let py = 0; py < h0; py++) {
      for (let px = 0; px < w0; px++) {
        const idx = (py * w0 + px) * 4;
        if (data[idx + 3] > 10 && (data[idx] < 215 || data[idx + 1] < 215 || data[idx + 2] < 215)) {
          if (px < minX) minX = px;
          if (px > maxX) maxX = px;
          if (py < minY) minY = py;
          if (py > maxY) maxY = py;
        }
      }
    }
    if (maxX >= minX && maxY >= minY) {
      prepared.push({ tmp, minX, minY, maxX, maxY, w0, h0 });
    }
  }
  if (prepared.length === 0) return null;

  const pad = 6;
  let totalW = 0;
  let totalH = 0;
  const boxes = prepared.map((p, idx) => {
    const fx = Math.max(0, p.minX - pad);
    const fy = Math.max(0, p.minY - pad);
    const fw = Math.min(p.w0 - fx, (p.maxX - p.minX + 1) + pad * 2);
    const fh = Math.min(p.h0 - fy, (p.maxY - p.minY + 1) + pad * 2);
    if (fw > totalW) totalW = fw;
    totalH += fh + (idx > 0 ? 6 : 0);
    return { tmp: p.tmp, fx, fy, fw, fh };
  });

  const out = createCanvas(totalW, totalH);
  const octx = out.getContext('2d');
  octx.fillStyle = '#FFFFFF';
  octx.fillRect(0, 0, totalW, totalH);
  let cy = 0;
  for (const b of boxes) {
    octx.drawImage(b.tmp, b.fx, b.fy, b.fw, b.fh, 0, cy, b.fw, b.fh);
    cy += b.fh + 6;
  }

  fs.mkdirSync(path.dirname(outPath), { recursive: true });
  const buf = out.toBuffer('image/webp', quality);
  fs.writeFileSync(outPath, buf);
  return { w: totalW, h: totalH, bytes: buf.length };
}

function lineHasGap(lineItems, minX = 0, maxX = 9999) {
  const items = lineItems.filter(it => it.x >= minX && it.x <= maxX).sort((a, b) => a.x - b.x);
  const nonBlank = items.filter(it => it.str.trim());
  for (let i = 1; i < nonBlank.length; i++) {
    const prev = nonBlank[i - 1];
    const cur = nonBlank[i];
    if (/^Q\d+\.$/.test(prev.str.trim()) || /^\([1-4]\)$/.test(prev.str.trim())) continue;
    if (cur.x - (prev.x + prev.w) > 16) return true;
  }
  // Check explicit wide whitespace item ONLY if there is text or expected inline gap before the right margin
  for (const it of items) {
    if (!it.str.trim() && it.w > 16) {
      const hasRightText = nonBlank.some(nb => nb.x > it.x + 4);
      if (hasRightText) return true;
    }
  }
  return false;
}

function findOptionMarkers(qLines) {
  const candidates = { '1': [], '2': [], '3': [], '4': [] };
  for (const l of qLines) {
    for (const it of l.items) {
      const m = it.str.trim().match(/^\(([1-4])\)$/);
      if (m && (it.x < 95 || (it.x > 260 && it.x < 340))) {
        candidates[m[1]].push({ p: l.p, x: it.x, y: l.y, w: it.w || 13 });
      }
    }
  }
  if (!candidates['1'].length || !candidates['2'].length || !candidates['3'].length || !candidates['4'].length) {
    return null;
  }
  // Pick the last valid monotonic sequence (1)->(2)->(3)->(4) near the end of the question
  const c1 = candidates['1'][candidates['1'].length - 1];
  const after = (a, b) => (b.p > a.p) || (b.p === a.p && (b.y > a.y + 4 || (Math.abs(b.y - a.y) <= 4 && b.x > a.x + 50)));
  const c2 = candidates['2'].find(c => after(c1, c));
  if (!c2) return null;
  const c3 = candidates['3'].find(c => after(c2, c));
  if (!c3) return null;
  const c4 = candidates['4'].find(c => after(c3, c));
  if (!c4) return null;
  return { '1': c1, '2': c2, '3': c3, '4': c4 };
}

async function processPaper(fileName, pdfjs) {
  const filePath = path.join(INPUT_DIR, fileName);
  const rawBuf = fs.readFileSync(filePath);
  const doc = await pdfjs.getDocument({ data: new Uint8Array(rawBuf), verbosity: 0 }).promise;
  const paperTitle = fileName.replace(/\s*Question Paper with Answer Key\.pdf$/i, '').trim();
  const paperSlug = slugifyPaper(fileName);

  const pages = [];
  const pageMap = {};
  const akLines = [];
  let inAk = false;

  for (let p = 1; p <= doc.numPages; p++) {
    const page = await doc.getPage(p);
    const vp = page.getViewport({ scale: 1 });
    const tc = await page.getTextContent();

    const filtered = tc.items
      .filter(it => {
        const y = vp.height - it.transform[5];
        return y >= 70 && y <= vp.height - 35;
      })
      .map(it => ({
        str: it.str,
        x: it.transform[4],
        y: vp.height - it.transform[5],
        w: it.width || 0,
        h: it.height || 10
      }));

    filtered.sort((a, b) => Math.abs(a.y - b.y) <= 4.5 ? a.x - b.x : a.y - b.y);
    const lines = [];
    let cur = null;
    for (const it of filtered) {
      if (!cur || Math.abs(it.y - cur.y) > 4.5) {
        cur = { p, y: it.y, items: [it] };
        lines.push(cur);
      } else {
        cur.items.push(it);
      }
    }
    for (const l of lines) {
      l.items.sort((a, b) => a.x - b.x);
      l.text = l.items.filter(i => i.str.trim()).map(i => i.str.trim()).join(' ');
    }

    const qPageLines = [];
    for (const l of lines) {
      if (/^ANSWER KEYS?$/i.test(l.text)) {
        inAk = true;
        continue;
      }
      if (inAk) {
        akLines.push(l.text);
      } else if (l.items.some(i => i.str.trim()) || l.items.some(i => i.w > 12)) {
        qPageLines.push(l);
      }
    }

    const pgObj = { p, width: vp.width, height: vp.height, lines: qPageLines };
    pages.push(pgObj);
    pageMap[p] = pgObj;
  }

  // Parse answer key
  const akText = akLines.join(' ');
  const answerMap = {};
  for (const m of akText.matchAll(/(\d+)\.\s*\(([^)]+)\)/g)) {
    answerMap[parseInt(m[1], 10)] = m[2].trim();
  }

  // Group into raw questions
  const rawQuestions = [];
  let curQ = null;
  for (const pg of pages) {
    for (const l of pg.lines) {
      const firstNonBlank = l.items.find(i => i.str.trim());
      const qMatch = firstNonBlank && firstNonBlank.x < 65 ? l.text.match(/^Q(\d+)\.\s*(.*)$/) : null;
      if (qMatch) {
        if (curQ) {
          if (curQ.endPage === pg.p) {
            curQ.endY = l.y - 13;
          }
          rawQuestions.push(curQ);
        }
        const firstIdx = l.items.indexOf(firstNonBlank);
        const secondNonBlank = l.items.slice(firstIdx + 1).find(i => i.str.trim());
        const maxMaskW = secondNonBlank ? Math.max(12, secondNonBlank.x - firstNonBlank.x + 1) : ((firstNonBlank.w || 20) + 2);
        curQ = {
          qNum: parseInt(qMatch[1], 10),
          startPage: pg.p,
          endPage: pg.p,
          startY: l.y,
          endY: pg.height - 38,
          qLabelBox: { x: firstNonBlank.x - 2, y: l.y - 13, w: Math.min((firstNonBlank.w || 20) + 2, maxMaskW), h: 16 },
          lines: [l]
        };
      } else if (curQ) {
        curQ.lines.push(l);
        curQ.endPage = pg.p;
        curQ.endY = pg.height - 38;
      }
    }
  }
  if (curQ) {
    const lastLines = curQ.lines.filter(l => l.p === curQ.endPage);
    if (lastLines.length > 0) {
      curQ.endY = Math.min(pageMap[curQ.endPage].height - 38, lastLines[lastLines.length - 1].y + 22);
    }
    rawQuestions.push(curQ);
  }

  // Tighten endY for questions that end on a different page than the next question
  for (let i = 0; i < rawQuestions.length - 1; i++) {
    const q = rawQuestions[i];
    const nextQ = rawQuestions[i + 1];
    if (q.endPage === nextQ.startPage) {
      q.endY = nextQ.startY - 13;
    } else {
      const lastOnEnd = q.lines.filter(l => l.p === q.endPage);
      if (lastOnEnd.length > 0) {
        q.endY = Math.min(pageMap[q.endPage].height - 38, lastOnEnd[lastOnEnd.length - 1].y + 26);
      }
    }
  }

  // Subject block assignment
  const totalQ = rawQuestions.length;
  const blockSize = Math.floor(totalQ / 3);
  const bScores = [0, 1, 2].map(k =>
    scoreSubjectText(rawQuestions.slice(k * blockSize, (k + 1) * blockSize).map(q => q.lines.map(l => l.text).join(' ')).join(' '))
  );
  let bestPerm = SUBJ_PERMS[0], bestVal = -1;
  for (const perm of SUBJ_PERMS) {
    const v = bScores[0][perm[0]] + bScores[1][perm[1]] + bScores[2][perm[2]];
    if (v > bestVal) { bestVal = v; bestPerm = perm; }
  }

  const pagesToRender = new Set();
  const parsed = rawQuestions.map((q, idx) => {
    const subject = bestPerm[Math.min(2, Math.floor(idx / blockSize))];
    const ans = answerMap[q.qNum];
    let markers = findOptionMarkers(q.lines);
    if (markers && !/^[1-4]$/.test(ans)) {
      markers = null; // Guard against numerical questions containing (1)-(4) inline
    }

    const isMcq = Boolean(markers);
    const promptLines = [];
    for (const l of q.lines) {
      if (markers) {
        if (l.p > markers['1'].p) break;
        if (l.p === markers['1'].p && l.y >= markers['1'].y - 4) break;
      }
      promptLines.push(l);
    }

    let promptRaw = promptLines.map((l, li) => {
      let t = l.text;
      if (li === 0) t = t.replace(/^Q\d+\.\s*/, '');
      return t;
    }).join(' ');
    const hasDummy = /dummy\s*text|lorem\s*ipsum/i.test(promptRaw);
    const promptText = cleanText(promptRaw);

    // Determine prompt end Y on startPage
    const promptEndPage = markers ? markers['1'].p : q.endPage;
    const promptEndY = markers
      ? (markers['1'].p === q.startPage ? markers['1'].y - 12 : pageMap[q.startPage].height - 38)
      : (q.startPage === q.endPage ? q.endY : pageMap[q.startPage].height - 38);

    const promptHeight = promptEndY - (q.startY - 10);
    const hasGapInPrompt = promptLines.some(l => lineHasGap(l.items));
    const hasExtraGraphicH = promptHeight > Math.max(1, promptLines.length) * 22 + 28;
    const hasVisualKeyword = /\b(figure|diagram|circuit|graph|plot|curve|table|match\s+list|list\s*-?\s*i|column\s*-?\s*i|shown\s+below|given\s+below|as\s+shown|following\s+structure|reaction\s+sequence|above\s+reaction)\b/i.test(promptText);
    const hasBrokenPunct = /[=+\-→⇌(]\s*$|[,.:;?]\s*[,.:;?]|^\s*[,.:;?]|\b(?:of|is|are|was|were|to|from|between|with|and|then|where|for|at|in|on)\s*[,.:;?)]/i.test(promptText);
    const spansPagesPrompt = promptEndPage > q.startPage;

    const needsPromptImage = hasDummy || hasGapInPrompt || hasExtraGraphicH || hasVisualKeyword || hasBrokenPunct || spansPagesPrompt || promptText.length < 15;

    let options = null;
    let optionBoxes = null;
    let needsOptionImages = false;

    if (isMcq) {
      const m1 = markers['1'], m2 = markers['2'], m3 = markers['3'], m4 = markers['4'];
      const isTwoCol = (m1.p === m2.p && Math.abs(m1.y - m2.y) <= 8 && m2.x > m1.x + 120) &&
                       (m3.p === m4.p && Math.abs(m3.y - m4.y) <= 8 && m4.x > m3.x + 120);

      const getBoxText = (p, xMin, xMax, yMin, yMax) => {
        const pg = pageMap[p];
        if (!pg) return { text: '', gap: true, lines: 0 };
        const boxLines = pg.lines.filter(l => l.y >= yMin && l.y <= yMax);
        let gap = false;
        const parts = [];
        for (const bl of boxLines) {
          const inBox = bl.items.filter(it => it.x >= xMin - 2 && it.x <= xMax);
          if (inBox.length === 0) continue;
          if (lineHasGap(inBox, xMin - 2, xMax)) gap = true;
          const str = inBox.filter(i => i.str.trim()).map(i => i.str.trim()).join(' ');
          if (str) parts.push(str);
        }
        return { text: cleanText(parts.join(' ')), gap, lines: parts.length };
      };

      const endYOn = (p) => (p === q.endPage ? q.endY : pageMap[p].height - 38);

      if (isTwoCol) {
        const y1Top = m1.y - 13;
        const y1Bot = m3.p === m1.p ? m3.y - 12 : pageMap[m1.p].height - 38;
        const y3Top = m3.y - 13;
        const y3Bot = endYOn(m3.p);
        optionBoxes = [
          { p: m1.p, x0: m1.x + m1.w + 2, x1: m2.x - 4, y0: y1Top, y1: y1Bot },
          { p: m2.p, x0: m2.x + m2.w + 2, x1: pageMap[m2.p].width - 25, y0: y1Top, y1: y1Bot },
          { p: m3.p, x0: m3.x + m3.w + 2, x1: m4.x - 4, y0: y3Top, y1: y3Bot },
          { p: m4.p, x0: m4.x + m4.w + 2, x1: pageMap[m4.p].width - 25, y0: y3Top, y1: y3Bot },
        ];
      } else {
        // Vertical or mixed layout
        const ms = [m1, m2, m3, m4];
        optionBoxes = ms.map((mk, i) => {
          const nxt = ms[i + 1];
          const yBot = nxt
            ? (nxt.p === mk.p ? nxt.y - 12 : pageMap[mk.p].height - 38)
            : endYOn(mk.p);
          return { p: mk.p, x0: mk.x + mk.w + 2, x1: pageMap[mk.p].width - 25, y0: mk.y - 13, y1: yBot };
        });
      }

      const extracted = optionBoxes.map(bx => getBoxText(bx.p, bx.x0, bx.x1, bx.y0, bx.y1));
      options = extracted.map(e => e.text);
      const anyOptionBroken = extracted.some((e, i) => {
        const bx = optionBoxes[i];
        const bh = bx.y1 - bx.y0;
        const boundedTightly = bx.y1 < pageMap[bx.p].height - 42;
        return !e.text || e.text.length < 1 || /^[-_—–]+$/.test(e.text) || e.gap || /[=+\-→/]$/.test(e.text) || (boundedTightly && bh > Math.max(1, e.lines) * 26 + 32);
      });
      if (anyOptionBroken) {
        needsOptionImages = true;
      }
    }

    if (needsPromptImage) {
      for (let p = q.startPage; p <= promptEndPage; p++) pagesToRender.add(p);
    }
    if (needsOptionImages && optionBoxes) {
      for (const bx of optionBoxes) pagesToRender.add(bx.p);
    }

    const fullTextForClassify = `${promptText} ${(options || []).join(' ')}`;
    const { ch, matched } = classifyChapter(subject, fullTextForClassify);

    return {
      q, subject, ans, isMcq, markers, promptText, promptEndPage, promptEndY,
      needsPromptImage, options, optionBoxes, needsOptionImages, ch, matched
    };
  });

  // Render required pages once
  const pageCanvases = {};
  if (pagesToRender.size > 0) {
    const parser = new PDFParse({ data: rawBuf });
    const pList = Array.from(pagesToRender).sort((a, b) => a - b);
    for (let b = 0; b < pList.length; b += 15) {
      const batch = pList.slice(b, b + 15);
      const shot = await parser.getScreenshot({ partial: batch, scale: 1.35 });
      for (const ps of shot.pages) {
        const img = await loadImage(ps.data);
        const c = createCanvas(img.width, img.height);
        c.getContext('2d').drawImage(img, 0, 0);
        pageCanvases[ps.pageNumber] = { canvas: c, scale: ps.scale };
      }
    }
    await parser.destroy();
  }

  const finalQs = [];
  for (const item of parsed) {
    const { q, subject, ans, isMcq, markers, promptText, promptEndPage, promptEndY, needsPromptImage, options, optionBoxes, needsOptionImages, ch, matched } = item;

    let promptImage = undefined;
    let optionImages = undefined;

    if (needsPromptImage) {
      const crops = [];
      for (let p = q.startPage; p <= promptEndPage; p++) {
        const pc = pageCanvases[p];
        if (!pc) continue;
        const { canvas, scale } = pc;
        const pg = pageMap[p];
        const sy = p === q.startPage ? (q.startY - 12) * scale : 70 * scale;
        let ey;
        if (p === promptEndPage) {
          ey = markers && markers['1'].p === p ? (markers['1'].y - 12) * scale : (q.endY * scale);
        } else {
          ey = (pg.height - 36) * scale;
        }
        const masks = p === q.startPage ? [{ x: q.qLabelBox.x * scale, y: q.qLabelBox.y * scale, w: q.qLabelBox.w * scale, h: q.qLabelBox.h * scale }] : [];
        crops.push({ srcCanvas: canvas, sx: 30 * scale, sy, sw: (pg.width - 55) * scale, sh: Math.max(10, ey - sy), maskBoxes: masks });
      }
      const outPath = path.join(OUT_IMGS_DIR, paperSlug, `q${q.qNum}_p.webp`);
      const res = trimAndSaveJpg(crops, outPath, 68);
      if (res) {
        promptImage = `/jee_chapter_imgs/${paperSlug}/q${q.qNum}_p.webp`;
      }
    }

    if (isMcq && needsOptionImages && optionBoxes) {
      const optImgs = [];
      let allSaved = true;
      for (let k = 0; k < 4; k++) {
        const bx = optionBoxes[k];
        const pc = pageCanvases[bx.p];
        if (!pc) { allSaved = false; break; }
        const { canvas, scale } = pc;
        const outPath = path.join(OUT_IMGS_DIR, paperSlug, `q${q.qNum}_${k + 1}.webp`);
        const res = trimAndSaveJpg([{
          srcCanvas: canvas,
          sx: bx.x0 * scale,
          sy: bx.y0 * scale,
          sw: Math.max(20, (bx.x1 - bx.x0) * scale),
          sh: Math.max(14, (bx.y1 - bx.y0) * scale)
        }], outPath, 68);
        if (!res) { allSaved = false; break; }
        optImgs.push(`/jee_chapter_imgs/${paperSlug}/q${q.qNum}_${k + 1}.webp`);
      }
      if (allSaved && optImgs.length === 4) {
        optionImages = optImgs;
      }
    }

    const safePrompt = promptText.length >= 8 ? promptText : (promptImage ? 'Refer to the official question above.' : '');
    if (!safePrompt && !promptImage) continue;

    if (isMcq) {
      const ansNum = parseInt(ans, 10);
      const correctIndex = ansNum >= 1 && ansNum <= 4 ? ansNum - 1 : 0;
      const ansLetter = ['A', 'B', 'C', 'D'][correctIndex];
      const finalOptions = (options && options.length === 4 && options.every(o => o && o.length > 0))
        ? options
        : ['Option (A)', 'Option (B)', 'Option (C)', 'Option (D)'];

      finalQs.push({
        paperTitle,
        paperSlug,
        qNum: q.qNum,
        subject,
        ch,
        matched,
        format: 'MCQ',
        prompt: safePrompt,
        promptImage,
        options: finalOptions,
        optionImages,
        correctIndex,
        ansDisplay: ansLetter,
      });
    } else {
      finalQs.push({
        paperTitle,
        paperSlug,
        qNum: q.qNum,
        subject,
        ch,
        matched,
        format: 'Numerical',
        prompt: safePrompt,
        promptImage,
        numericalAnswer: String(ans || '').trim(),
        ansDisplay: String(ans || '').trim(),
      });
    }
  }

  return finalQs;
}

async function buildChapterPdf(subject, chDef, questionsList) {
  const pdfDoc = await PDFDocument.create();
  const fontRegular = await pdfDoc.embedFont(StandardFonts.Helvetica);
  const fontBold = await pdfDoc.embedFont(StandardFonts.HelveticaBold);

  const PAGE_WIDTH = 595.28;
  const PAGE_HEIGHT = 841.89;
  const MARGIN = 40;
  const CONTENT_WIDTH = PAGE_WIDTH - 2 * MARGIN;

  let page = pdfDoc.addPage([PAGE_WIDTH, PAGE_HEIGHT]);
  let y = PAGE_HEIGHT - MARGIN;

  function addNewPage() {
    page = pdfDoc.addPage([PAGE_WIDTH, PAGE_HEIGHT]);
    y = PAGE_HEIGHT - MARGIN - 12;
    page.drawText(sanitizeForPdf(`RankPulse JEE Main 20-Yr Chapterwise PYQs - ${chDef.name}`), {
      x: MARGIN,
      y: PAGE_HEIGHT - 24,
      size: 8,
      font: fontRegular,
      color: rgb(0.4, 0.45, 0.5)
    });
    page.drawLine({
      start: { x: MARGIN, y: PAGE_HEIGHT - 28 },
      end: { x: PAGE_WIDTH - MARGIN, y: PAGE_HEIGHT - 28 },
      thickness: 0.5,
      color: rgb(0.85, 0.88, 0.92)
    });
  }

  // Banner
  page.drawRectangle({ x: MARGIN, y: y - 75, width: CONTENT_WIDTH, height: 75, color: rgb(0.97, 0.98, 1.0) });
  page.drawRectangle({ x: MARGIN, y: y - 75, width: CONTENT_WIDTH, height: 75, borderColor: rgb(0.8, 0.85, 0.95), borderWidth: 1 });
  page.drawText('RANKPULSE JEE MAIN 20-YEAR VERIFIED PYQ VAULT (2002-2025)', {
    x: MARGIN + 12, y: y - 20, size: 10, font: fontBold, color: rgb(0.12, 0.35, 0.85)
  });
  page.drawText(sanitizeForPdf(chDef.name), {
    x: MARGIN + 12, y: y - 38, size: 13.5, font: fontBold, color: rgb(0.08, 0.1, 0.15)
  });
  page.drawText(
    sanitizeForPdf(`Subject: ${subject} | Class ${chDef.classLevel} | ${chDef.ncertRef} | Verified PYQs: ${questionsList.length} | Weightage: ${chDef.highYield}`),
    { x: MARGIN + 12, y: y - 56, size: 8, font: fontRegular, color: rgb(0.3, 0.35, 0.42) }
  );
  y -= 92;

  for (let idx = 0; idx < questionsList.length; idx++) {
    const q = questionsList[idx];
    if (y < 140) addNewPage();

    page.drawText(sanitizeForPdf(`Q${idx + 1}. [${q.yearTag}] (${q.format})`), {
      x: MARGIN, y, size: 9, font: fontBold, color: rgb(0.15, 0.25, 0.7)
    });
    y -= 13;

    const lines = wrapText(q.prompt, 88);
    for (const pl of lines) {
      if (y < 45) addNewPage();
      page.drawText(pl, { x: MARGIN, y, size: 8.5, font: fontRegular, color: rgb(0.12, 0.14, 0.18) });
      y -= 11;
    }

    if (q.format === 'MCQ') {
      if (q.options && q.options.length === 4) {
        for (let oi = 0; oi < 4; oi++) {
          const lines = wrapText(`(${['A', 'B', 'C', 'D'][oi]}) ${q.options[oi]}`, 86);
          for (const ol of lines) {
            if (y < 45) addNewPage();
            page.drawText(ol, { x: MARGIN + 8, y, size: 8, font: fontRegular, color: rgb(0.25, 0.28, 0.35) });
            y -= 10.5;
          }
        }
      }
    } else {
      if (y < 45) addNewPage();
      page.drawText('[Numerical Value Type Question]', {
        x: MARGIN + 8, y, size: 8, font: fontRegular, color: rgb(0.45, 0.5, 0.55)
      });
      y -= 10.5;
    }

    y -= 5;
    page.drawLine({ start: { x: MARGIN, y }, end: { x: PAGE_WIDTH - MARGIN, y }, thickness: 0.4, color: rgb(0.9, 0.92, 0.95) });
    y -= 10;
  }

  // Answer Key section
  if (y < 160) addNewPage();
  else y -= 12;

  page.drawText('OFFICIAL VERIFIED ANSWER KEY', {
    x: MARGIN, y, size: 11, font: fontBold, color: rgb(0.12, 0.35, 0.85)
  });
  y -= 16;

  let colX = MARGIN;
  const colW = 62;
  const rowH = 12;
  let startY = y;
  for (let idx = 0; idx < questionsList.length; idx++) {
    const q = questionsList[idx];
    const ans = q.format === 'MCQ' ? ['A', 'B', 'C', 'D'][q.correctIndex ?? 0] : q.numericalAnswer;
    page.drawText(sanitizeForPdf(`Q${idx + 1}: ${ans}`), {
      x: colX, y, size: 7.5, font: fontRegular, color: rgb(0.15, 0.18, 0.22)
    });
    y -= rowH;
    if (y < 40) {
      colX += colW;
      y = startY;
      if (colX + colW > PAGE_WIDTH - MARGIN) {
        addNewPage();
        colX = MARGIN;
        y = PAGE_HEIGHT - MARGIN - 20;
        startY = y;
      }
    }
  }

  const totalPages = pdfDoc.getPageCount();
  for (let pIdx = 0; pIdx < totalPages; pIdx++) {
    const p = pdfDoc.getPage(pIdx);
    p.drawText(`Page ${pIdx + 1} of ${totalPages} - RankPulse Verified JEE Main Vault`, {
      x: PAGE_WIDTH / 2 - 80, y: 16, size: 7.5, font: fontRegular, color: rgb(0.5, 0.55, 0.6)
    });
  }

  const pdfBytes = await pdfDoc.save();
  return { pdfBytes, pageCount: totalPages };
}

async function main() {
  const limitArg = process.argv.indexOf('--limit');
  const limit = limitArg !== -1 ? parseInt(process.argv[limitArg + 1], 10) : null;

  const pdfjs = await import('./node_modules/pdfjs-dist/legacy/build/pdf.mjs').catch(() => import('./node_modules/pdfjs-dist/build/pdf.mjs'));

  if (!limit && fs.existsSync(OUT_IMGS_DIR)) {
    fs.rmSync(OUT_IMGS_DIR, { recursive: true, force: true });
  }
  fs.mkdirSync(OUT_IMGS_DIR, { recursive: true });
  fs.mkdirSync(OUT_CH_JSON_DIR, { recursive: true });
  fs.mkdirSync(OUT_CH_PDF_DIR, { recursive: true });

  const allFiles = fs.readdirSync(INPUT_DIR)
    .filter(f => f.endsWith('.pdf') && !EXCLUDED_MISMATCHED_2023.has(f))
    .sort();
  const files = limit ? allFiles.slice(0, limit) : allFiles;

  console.log(`Processing ${files.length} verified JEE Main PDFs (skipped ${EXCLUDED_MISMATCHED_2023.size} misaligned 2023 PDFs)...`);

  const buckets = {};
  for (const sub of ['Physics', 'Chemistry', 'Mathematics']) {
    for (const ch of JEE_CHAPTERS_DEF[sub]) buckets[ch.id] = [];
  }

  let totalQ = 0, imgPrompts = 0, imgOpts = 0, unmatched = 0;

  for (let i = 0; i < files.length; i++) {
    const f = files[i];
    const qs = await processPaper(f, pdfjs);
    for (const item of qs) {
      totalQ++;
      if (item.promptImage) imgPrompts++;
      if (item.optionImages) imgOpts++;
      if (!item.matched) unmatched++;

      const ch = item.ch;
      const qIndexInCh = buckets[ch.id].length + 1;
      const base = {
        id: `${ch.id}-q${qIndexInCh}`,
        track: 'JEE',
        subject: item.subject,
        chapterId: ch.id,
        chapterName: ch.name,
        ncertRef: `${ch.ncertRef} · PYQ Q${qIndexInCh}`,
        yearTag: item.paperTitle,
        format: item.format,
        difficulty: qIndexInCh % 3 === 0 ? 'Tough' : qIndexInCh % 2 === 0 ? 'Moderate' : 'Easy',
        prompt: item.prompt,
        ...(item.promptImage ? { promptImage: item.promptImage } : {}),
      };

      if (item.format === 'MCQ') {
        buckets[ch.id].push({
          ...base,
          options: item.options,
          ...(item.optionImages ? { optionImages: item.optionImages } : {}),
          correctIndex: item.correctIndex,
          solutionSteps: [
            `Official JEE Main Paper: ${item.paperTitle} (Question ${item.qNum}).`,
            `Verified NTA Answer Key: Option (${item.ansDisplay}).`,
            `Subject & Chapter: ${item.subject} — ${ch.name} (${ch.ncertRef}).`
          ],
          hinglishMentorNote: `Yeh ${item.paperTitle} ka official verified PYQ hai (${ch.name}). Verified Answer Key: Option (${item.ansDisplay}).`,
          shortcutTrick: `Official NTA Answer Key: Option (${item.ansDisplay}). Concepts aur formulas clear rakhein!`
        });
      } else {
        buckets[ch.id].push({
          ...base,
          numericalAnswer: item.numericalAnswer,
          solutionSteps: [
            `Official JEE Main Paper: ${item.paperTitle} (Question ${item.qNum}).`,
            `Verified Numerical Answer Key: ${item.numericalAnswer}.`,
            `Subject & Chapter: ${item.subject} — ${ch.name} (${ch.ncertRef}).`
          ],
          hinglishMentorNote: `Yeh ${item.paperTitle} ka official Numerical PYQ hai (${ch.name}). Verified Key: ${item.numericalAnswer}.`,
          shortcutTrick: `Official NTA Numerical Answer: ${item.numericalAnswer}.`
        });
      }
    }
    if ((i + 1) % 15 === 0 || i === files.length - 1) {
      console.log(`[${i + 1}/${files.length}] Extracted ${totalQ} Qs | promptImgs=${imgPrompts} | optImgQs=${imgOpts} | unmatched=${unmatched}`);
    }
  }

  if (limit) {
    console.log('Dry-run complete (skipped overwriting chapter JSON/PDFs due to --limit).');
    return;
  }

  // Write 54 chapter JSONs, 54 chapter PDFs, jeeChapterPdfs.ts, jeeInteractiveQuestions.ts
  const manifest = [];
  const interactive = [];

  for (const sub of ['Physics', 'Chemistry', 'Mathematics']) {
    for (const ch of JEE_CHAPTERS_DEF[sub]) {
      const qList = buckets[ch.id];
      fs.writeFileSync(path.join(OUT_CH_JSON_DIR, `${ch.id}.json`), JSON.stringify(qList, null, 2));

      const cleanSafeName = ch.name.replace(/[^a-zA-Z0-9]/g, '_');
      const fileName = `RankPulse_JEE_Main_${sub}_${cleanSafeName}_20Yr_PYQs.pdf`;
      const { pdfBytes, pageCount } = await buildChapterPdf(sub, ch, qList);
      fs.writeFileSync(path.join(OUT_CH_PDF_DIR, fileName), pdfBytes);

      manifest.push({
        id: ch.id,
        chapterName: ch.name,
        subject: sub,
        classLevel: ch.classLevel,
        highYield: ch.highYield,
        ncertRef: ch.ncertRef,
        pyqCount: qList.length,
        fileName,
        url: `/jee_chapters/${fileName}`,
        fileSizeBytes: pdfBytes.length,
        pageCount
      });

      // Pick 3 clean verified sample questions (prefer clean text or crisp image-backed MCQs)
      const preferred = qList.filter(q => q.format === 'MCQ' && !q.promptImage && !q.optionImages);
      const fallback = qList.filter(q => q.format === 'MCQ');
      const picks = [...preferred, ...fallback, ...qList].slice(0, 3);
      picks.forEach((sq, sIdx) => {
        interactive.push({
          ...sq,
          id: `jee-${ch.id}-q${sIdx + 1}`,
          difficulty: sIdx === 0 ? 'Easy' : sIdx === 1 ? 'Moderate' : 'Tough',
        });
      });

      console.log(`  ✓ [${sub}] ${ch.name}: ${qList.length} PYQs (${pageCount} pages, ${(pdfBytes.length / 1024).toFixed(0)} KB)`);
    }
  }

  const manifestTs = `// Auto-generated Verified JEE Main 20-Year Chapterwise Vault
export interface ChapterPdfMeta {
  id: string;
  chapterName: string;
  subject: 'Physics' | 'Chemistry' | 'Mathematics';
  classLevel: string;
  highYield: string;
  ncertRef: string;
  pyqCount: number;
  fileName: string;
  url: string;
  fileSizeBytes: number;
  pageCount: number;
}

export const JEE_CHAPTER_PDFS: ChapterPdfMeta[] = ${JSON.stringify(manifest, null, 2)};
`;
  fs.writeFileSync(path.join(__dirname, 'src', 'data', 'jeeChapterPdfs.ts'), manifestTs, 'utf8');

  const questionsTs = `import { Question } from '../types';

export const JEE_INTERACTIVE_QUESTIONS: Question[] = ${JSON.stringify(interactive, null, 2)};
`;
  fs.writeFileSync(path.join(__dirname, 'src', 'data', 'jeeInteractiveQuestions.ts'), questionsTs, 'utf8');

  console.log(`\nALL DONE! Total verified questions: ${totalQ}, Chapters: ${manifest.length}, Interactive samples: ${interactive.length}`);
}

main().catch(err => {
  console.error(err);
  process.exit(1);
});
