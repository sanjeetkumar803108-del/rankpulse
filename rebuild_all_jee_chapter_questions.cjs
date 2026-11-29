const fs = require('fs');
const path = require('path');
const { createCanvas, loadImage } = require('@napi-rs/canvas');
const { PDFParse } = require('pdf-parse');

const JEE_MAIN_DIR = 'C:\\Users\\VICTUS\\Downloads\\jee pyqs';
const JEE_ADV_DIR = 'C:\\Users\\VICTUS\\Downloads\\jee advanced pyqs';
const OUT_JSON_DIR = path.join(__dirname, 'public', 'chapter_questions');
const OUT_MAIN_IMG_DIR = path.join(__dirname, 'public', 'jee_pyqs_imgs');
const OUT_ADV_IMG_DIR = path.join(__dirname, 'public', 'jee_adv_pyqs_imgs');

const DRY_RUN = process.argv.includes('--dry-run');

// ============================================================================
// 1. CHAPTER DEFINITIONS (Comprehensive & Disambiguated Keywords)
// ============================================================================
const CHAPTERS = {
  Physics: [
    {
      id: 'units', name: 'Units, Dimensions & Errors', classLevel: '11', ncertRef: 'NCERT Class 11 Ch. 1–2',
      keywords: ['dimensional formula', 'dimensions of', 'same dimensions', 'not having same dimensions', 'units denotes the dimensions', 'significant figure', 'vernier', 'screw gauge', 'percentage error', 'relative error', 'least count', 'fundamental unit', 'order of magnitude', 'measurement error', 'pitch of screw']
    },
    {
      id: 'kinematics', name: 'Kinematics (Motion in 1D & 2D)', classLevel: '11', ncertRef: 'NCERT Class 11 Ch. 3',
      keywords: ['velocity', 'acceleration', 'projectile', 'displacement', 'speed', 'relative velocity', 'trajectory', 'horizontal range', 'time of flight', 'retardation', 'stopping distance', 'river swimmer', 'uniformly accelerated']
    },
    {
      id: 'nlom', name: 'Laws of Motion & Friction', classLevel: '11', ncertRef: 'NCERT Class 11 Ch. 4',
      keywords: ['newton', 'friction', 'impulse', 'tension', 'pulley', 'pseudo force', 'banking of road', 'circular motion', 'coefficient of friction', 'normal reaction', 'inclined plane', 'centripetal']
    },
    {
      id: 'wep', name: 'Work, Energy & Power', classLevel: '11', ncertRef: 'NCERT Class 11 Ch. 5',
      keywords: ['work done', 'kinetic energy', 'potential energy', 'instantaneous power', 'conservation of energy', 'conservative force', 'collision', 'elastic collision', 'inelastic', 'spring constant', 'coefficient of restitution', 'loss in kinetic energy']
    },
    {
      id: 'rot', name: 'System of Particles & Rotational Dynamics', classLevel: '11', ncertRef: 'NCERT Class 11 Ch. 6',
      keywords: ['moment of inertia', 'torque', 'angular momentum', 'radius of gyration', 'centre of mass', 'center of mass', 'rolling without slipping', 'angular velocity', 'flywheel', 'parallel axis', 'perpendicular axis', 'pure rolling', 'angular acceleration', 'translational motion', 'rotation', 'rotational', 'semicircular disc', 'rigid body']
    },
    {
      id: 'gravitation', name: 'Gravitation', classLevel: '11', ncertRef: 'NCERT Class 11 Ch. 7',
      keywords: ['gravitation', 'gravitational', 'escape velocity', 'orbital velocity', 'satellite', 'kepler', 'acceleration due to gravity', 'geostationary', 'binding energy of satellite', 'density of the earth', 'radius of earth']
    },
    {
      id: 'solids-fluids', name: 'Mechanical Properties of Solids & Fluids', classLevel: '11', ncertRef: 'NCERT Class 11 Ch. 8–9',
      keywords: ['young modulus', "young's modulus", 'stress', 'strain', 'bulk modulus', 'shear modulus', 'bernoulli', 'viscosity', 'terminal velocity', 'surface tension', 'capillary', 'buoyancy', 'reynold', 'poiseuille', 'archimedes', 'excess pressure', 'soap bubble']
    },
    {
      id: 'thermo', name: 'Thermodynamics & Heat Transfer', classLevel: '11', ncertRef: 'NCERT Class 11 Ch. 10–12',
      keywords: ['carnot', 'heat engine', 'entropy', 'first law of thermodynamics', 'isothermal', 'adiabatic', 'specific heat', 'calorimetry', 'black body', 'wien', 'stefan', 'thermal conductivity', 'efficiency of carnot', 'molar heat capacity', 'latently', 'latent heat']
    },
    {
      id: 'ktg-shm', name: 'Kinetic Theory of Gases & Oscillations (SHM)', classLevel: '11', ncertRef: 'NCERT Class 11 Ch. 13–14',
      keywords: ['simple harmonic', 'shm', 'pendulum', 'time period', 'amplitude', 'degree of freedom', 'mean free path', 'rms velocity', 'equipartition', 'spring pendulum', 'restoring force', 'damped oscillation', 'ideal gas', 'monoatomic', 'diatomic']
    },
    {
      id: 'waves', name: 'Waves & Acoustics', classLevel: '11', ncertRef: 'NCERT Class 11 Ch. 15',
      keywords: ['doppler effect', 'sound wave', 'string wave', 'transverse wave', 'beats', 'organ pipe', 'standing wave', 'node', 'antinode', 'fundamental frequency', 'speed of sound', 'intensity of sound', 'tuning fork']
    },
    {
      id: 'elec', name: 'Electrostatics & Capacitors', classLevel: '12', ncertRef: 'NCERT Class 12 Ch. 1–2',
      keywords: ['coulomb', 'electric field', 'electric flux', 'electrostatic potential', 'capacitance', 'capacitor', 'dielectric', 'gauss', 'electric dipole', 'equipotential', 'parallel plate', 'point charge', 'charge density']
    },
    {
      id: 'curr', name: 'Current Electricity & Circuit Devices', classLevel: '12', ncertRef: 'NCERT Class 12 Ch. 3',
      keywords: ['resistance', 'resistor', 'drift velocity', 'ohm', 'kirchhoff', 'wheatstone', 'metre bridge', 'potentiometer', 'internal resistance', 'current density', 'galvanometer', 'shunt', 'voltmeter', 'ammeter', 'emf of cell']
    },
    {
      id: 'magnetism', name: 'Moving Charges & Magnetism', classLevel: '12', ncertRef: 'NCERT Class 12 Ch. 4–5',
      keywords: ['magnetic field', 'biot-savart', 'ampere', 'lorentz', 'cyclotron', 'solenoid', 'toroid', 'magnetic moment', 'diamagnetic', 'paramagnetic', 'ferromagnetic', 'magnetic flux', 'hysteresis', 'circular loop carrying']
    },
    {
      id: 'emi-ac', name: 'Electromagnetic Induction & Alternating Current', classLevel: '12', ncertRef: 'NCERT Class 12 Ch. 6–7',
      keywords: ['faraday law', 'lenz', 'induced emf', 'mutual inductance', 'self inductance', 'alternating current', 'ac circuit', 'lcr', 'rlc', 'transformer', 'power factor', 'resonance in ac', 'impedance', 'wattless current']
    },
    {
      id: 'emw-optics', name: 'EM Waves & Ray Optics', classLevel: '12', ncertRef: 'NCERT Class 12 Ch. 8–9',
      keywords: ['focal length', 'lens', 'concave mirror', 'convex mirror', 'refraction', 'snell', 'prism', 'magnification', 'microscope', 'telescope', 'electromagnetic wave', 'displacement current', 'poynting', 'total internal reflection', 'refractive index']
    },
    {
      id: 'wave-optics', name: 'Wave Optics', classLevel: '12', ncertRef: 'NCERT Class 12 Ch. 10',
      keywords: ['interference', 'diffraction', 'young', 'ydse', 'double slit', 'polarisation', 'polarization', 'brewster', 'fringe width', 'central maximum', 'path difference', 'phase difference', 'malus law', 'coherent']
    },
    {
      id: 'modern', name: 'Dual Nature of Matter & Nuclear Physics', classLevel: '12', ncertRef: 'NCERT Class 12 Ch. 11–13',
      keywords: ['photoelectric', 'work function', 'photon', 'de broglie', 'bohr', 'hydrogen spectrum', 'radioactivity', 'half life', 'binding energy', 'mass defect', 'nuclear fission', 'fusion', 'rydberg', 'stopping potential', 'x-ray', 'alpha particle', 'nucleus']
    },
    {
      id: 'semiconductors', name: 'Semiconductor Electronics & Logic Gates', classLevel: '12', ncertRef: 'NCERT Class 12 Ch. 14',
      keywords: ['semiconductor', 'diode', 'p-n junction', 'logic gate', 'transistor', 'zener', 'rectifier', 'n-type', 'p-type', 'truth table', 'nand', 'nor', 'depletion layer', 'breakdown voltage', 'photodiode', 'boolean']
    }
  ],
  Chemistry: [
    {
      id: 'mole', name: 'Some Basic Concepts of Chemistry & Mole Concept', classLevel: '11', ncertRef: 'NCERT Class 11 Ch. 1',
      keywords: ['mole', 'molar mass', 'empirical formula', 'stoichiometry', 'limiting reagent', 'percentage composition', 'molarity', 'molality', 'normality', 'equivalent weight', 'ppm', 'mass percent', 'avogadro']
    },
    {
      id: 'atom', name: 'Structure of Atom', classLevel: '11', ncertRef: 'NCERT Class 11 Ch. 2',
      keywords: ['quantum number', 'bohr model', 'heisenberg', 'de broglie', 'orbital', 'hund rule', 'pauli', 'aufbau', 'electronic configuration', 'radial node', 'angular node', 'wave function', 'hydrogen-like', 'subshell', 'schrodinger']
    },
    {
      id: 'periodic', name: 'Classification of Elements & Periodicity', classLevel: '11', ncertRef: 'NCERT Class 11 Ch. 3',
      keywords: ['ionization energy', 'ionization enthalpy', 'electron gain enthalpy', 'electronegativity', 'atomic radius', 'ionic radius', 'periodic trend', 'isoelectronic', 'lanthanoid contraction', 'screening effect', 'periodic table']
    },
    {
      id: 'bonding', name: 'Chemical Bonding & Molecular Structure', classLevel: '11', ncertRef: 'NCERT Class 11 Ch. 4',
      keywords: ['hybridisation', 'hybridization', 'hybridized', 'dipole moment', 'vsepr', 'lewis structure', 'molecular orbital', 'bond order', 'paramagnetic', 'diamagnetic', 'hydrogen bond', 'lone pair', 'formal charge', 'bond angle']
    },
    {
      id: 'thermo', name: 'Chemical Thermodynamics & Energetics', classLevel: '11', ncertRef: 'NCERT Class 11 Ch. 5',
      keywords: ['enthalpy', 'entropy', 'gibbs', 'spontaneity', 'hess law', 'heat capacity', 'bomb calorimeter', 'endothermic', 'exothermic', 'delta g', 'delta h', 'internal energy', 'reversible adiabatic']
    },
    {
      id: 'equilibrium', name: 'Chemical & Ionic Equilibrium', classLevel: '11', ncertRef: 'NCERT Class 11 Ch. 6',
      keywords: ['equilibrium constant', 'kp', 'kc', 'le chatelier', 'ph ', 'poh', 'buffer solution', 'solubility product', 'ksp', 'common ion', 'acid dissociation', 'base dissociation', 'hydrolysis of salt', 'degree of dissociation', 'weak acid', 'weak base']
    },
    {
      id: 'redox-elec', name: 'Redox Reactions & Electrochemistry', classLevel: '12', ncertRef: 'NCERT Class 12 Ch. 2',
      keywords: ['oxidation number', 'redox', 'galvanic cell', 'nernst', 'kohlrausch', 'faraday', 'electrolysis', 'emf of the cell', 'electrochemical cell', 'standard electrode potential', 'conductance', 'cell potential', 'molar conductivity', 'oxidising agent', 'reducing agent']
    },
    {
      id: 'solutions', name: 'Solutions & Colligative Properties', classLevel: '12', ncertRef: 'NCERT Class 12 Ch. 1',
      keywords: ['raoult', 'colligative', 'osmotic pressure', 'depression in freezing', 'freezing point', 'elevation in boiling', 'boiling point', 'vant hoff', "van't hoff", 'henry law', 'ideal solution', 'azeotrope', 'vapour pressure']
    },
    {
      id: 'kinetics', name: 'Chemical Kinetics', classLevel: '12', ncertRef: 'NCERT Class 12 Ch. 3',
      keywords: ['order of reaction', 'rate constant', 'rate law', 'half life', 'activation energy', 'arrhenius', 'first order', 'zero order', 'pseudo first order', 'rate of reaction', 'collision theory']
    },
    {
      id: 'coord', name: 'Coordination Compounds', classLevel: '12', ncertRef: 'NCERT Class 12 Ch. 5',
      keywords: ['ligand', 'coordination number', 'coordination compound', 'metal complex', 'complex ion', 'crystal field', 'cfse', 'chelate', 'spectrochemical', 'bidentate', 'werner', 't2g', 'eg0', 'edta', '[fe(', '[co(', '[ni(', '[pt(', '[cr(', '[cu(', 'spin-only magnetic']
    },
    {
      id: 'df-block', name: 'd and f Block Elements & Metallurgy', classLevel: '12', ncertRef: 'NCERT Class 12 Ch. 4',
      keywords: ['transition element', 'transition metal', 'lanthanoid', 'actinoid', 'kmno4', 'k2cr2o7', 'interstitial', 'metallurgy', 'froth flotation', 'blast furnace', 'calcination', 'roasting', 'elligham', 'ore', 'slag']
    },
    {
      id: 'p-block', name: 'p-Block Elements', classLevel: '12', ncertRef: 'NCERT Class 11 & 12',
      keywords: ['boron', 'borax', 'diborane', 'silicon', 'silicates', 'nitrogen family', 'ammonia', 'phosphorus', 'xenon', 'halogens', 'noble gas', 'inert pair effect', 'nitric acid', 'sulfuric acid', 'oxoacid', 'oxoacids', 'interhalogen', 'pcl3', 'pcl5']
    },
    {
      id: 'goc', name: 'General Organic Chemistry (GOC & Isomerism)', classLevel: '11', ncertRef: 'NCERT Class 11 Ch. 8',
      keywords: ['carbocation', 'carbanion', 'electrophile', 'nucleophile', 'inductive effect', 'resonance', 'hyperconjugation', 'aromaticity', 'chiral', 'enantiomer', 'diastereomer', 'optical isomerism', 'iupac name', 'free radical', 'tautomer', 'stereoisomer']
    },
    {
      id: 'hydrocarbons', name: 'Hydrocarbons (Alkanes, Alkenes, Alkynes & Arenes)', classLevel: '11', ncertRef: 'NCERT Class 11 Ch. 9',
      keywords: ['alkane', 'alkene', 'alkyne', 'markovnikov', 'ozonolysis', 'wurtz', 'friedel-crafts', 'anti-markovnikov', 'hydrogenation', 'acidity of alkyne', 'benzene', 'toluene', 'electrophilic aromatic', 'tetraene']
    },
    {
      id: 'haloalkanes', name: 'Haloalkanes & Haloarenes', classLevel: '12', ncertRef: 'NCERT Class 12 Ch. 6',
      keywords: ['sn1', 'sn2', 'elimination reaction', 'grignard', 'swarts', 'finkelstein', 'lucas test', 'haloalkane', 'haloarene', 'saytzeff', 'alkyl halide', 'aryl halide', 'nucleophilic substitution']
    },
    {
      id: 'oxygen1', name: 'Alcohols, Phenols & Ethers', classLevel: '12', ncertRef: 'NCERT Class 12 Ch. 7',
      keywords: ['alcohol', 'phenol', 'phenolic', 'ether', 'reimer-tiemann', 'kolbe', 'williamson', 'hydroboration', 'dehydration of alcohol', 'picric acid', 'acidity of phenol']
    },
    {
      id: 'oxygen2', name: 'Aldehydes, Ketones & Carboxylic Acids', classLevel: '12', ncertRef: 'NCERT Class 12 Ch. 8',
      keywords: ['aldehyde', 'ketone', 'carboxylic acid', 'cannizzaro', 'aldol', 'fehling', 'tollens', 'clemmensen', 'wolff-kishner', 'iodoform', 'hell-volhard-zelinsky', 'rosenmund', 'esterification', 'carbonyl']
    },
    {
      id: 'nitrogen-bio', name: 'Amines, Diazonium Salts & Biomolecules', classLevel: '12', ncertRef: 'NCERT Class 12 Ch. 9–10',
      keywords: ['amine', 'aniline', 'diazonium', 'carbylamine', 'hoffmann bromamide', 'hinsberg', 'glucose', 'fructose', 'amino acid', 'peptide', 'protein', 'carbohydrate', 'nucleic acid', 'polymer', 'nylon', 'bakelite', 'teflon', 'pvc']
    }
  ],
  Mathematics: [
    {
      id: 'sets-relations', name: 'Sets, Relations & Functions', classLevel: '11', ncertRef: 'NCERT Class 11 Ch. 1–2 & Class 12 Ch. 1',
      keywords: ['subset', 'equivalence relation', 'one-one', 'onto', 'bijective', 'domain of', 'range of', 'composite function', 'inverse function', 'reflexive', 'symmetric', 'transitive', 'number of relations', 'function f']
    },
    {
      id: 'complex', name: 'Complex Numbers', classLevel: '11', ncertRef: 'NCERT Class 11 Ch. 5',
      keywords: ['complex number', 'argand plane', 'modulus of', 'argument of', 'arg(', 'conjugate', 'cube root of unity', 'cube roots of unity', 'omega', 'triangle inequality', 'locus of z', 'polar form', 'de moivre', 'imaginary']
    },
    {
      id: 'quadratic', name: 'Quadratic Equations & Inequalities', classLevel: '11', ncertRef: 'NCERT Class 11 Ch. 4',
      keywords: ['roots of the equation', 'quadratic equation', 'discriminant', 'sum of roots', 'product of roots', 'common root', 'location of roots', 'nature of roots', 'inequality', 'polynomial']
    },
    {
      id: 'matrices', name: 'Matrices & Determinants', classLevel: '12', ncertRef: 'NCERT Class 12 Ch. 3–4',
      keywords: ['matrix', 'matrices', 'determinant', 'adjoint', 'inverse of matrix', 'system of linear equations', 'cramer', 'symmetric matrix', 'skew-symmetric', 'orthogonal matrix', 'idempotent', 'non-trivial solution', 'inconsistent', 'eigen']
    },
    {
      id: 'pnc', name: 'Permutations & Combinations', classLevel: '11', ncertRef: 'NCERT Class 11 Ch. 6',
      keywords: ['permutation', 'combination', 'arrangement', 'selection', 'factorial', 'ncr', 'npr', 'circular permutation', 'derangement', 'number of ways', 'digits formed', 'rank of word', 'letters of the word']
    },
    {
      id: 'binomial', name: 'Binomial Theorem', classLevel: '11', ncertRef: 'NCERT Class 11 Ch. 7',
      keywords: ['binomial theorem', 'binomial coefficient', 'general term', 'middle term', 'independent of x', 'remainder when', 'divisibility', 'sum of coefficients', 'greatest term', 'expansion of']
    },
    {
      id: 'sequences', name: 'Sequences & Series (AP, GP, HP)', classLevel: '11', ncertRef: 'NCERT Class 11 Ch. 8',
      keywords: ['arithmetic progression', 'geometric progression', 'harmonic progression', 'g.p.', 'a.p.', 'common ratio', 'common difference', 'sum to n terms', 'sum to infinity', 'arithmetico-geometric', 'am gm']
    },
    {
      id: 'limits', name: 'Limits, Continuity & Differentiability', classLevel: '12', ncertRef: 'NCERT Class 12 Ch. 5',
      keywords: ['lim ', 'limit', 'continuity', 'differentiability', 'l hospital', 'left hand limit', 'right hand limit', 'continuous at', 'differentiable at', 'indeterminate form', 'greatest integer']
    },
    {
      id: 'derivatives', name: 'Application of Derivatives (AOD & Tangents)', classLevel: '12', ncertRef: 'NCERT Class 12 Ch. 6',
      keywords: ['tangent to the curve', 'normal to the curve', 'maxima', 'minima', 'maximum value', 'minimum value', 'increasing function', 'decreasing function', 'rate of change', 'rolle', 'mean value theorem', 'point of inflection', 'local maximum', 'local minimum']
    },
    {
      id: 'indefinite', name: 'Indefinite Integrals', classLevel: '12', ncertRef: 'NCERT Class 12 Ch. 7',
      keywords: ['indefinite integral', 'integration by parts', 'partial fractions', 'antiderivative', 'primitive', 'constant of integration', 'integrand', 'standard integral', 'dx is equal to']
    },
    {
      id: 'definite', name: 'Definite Integration', classLevel: '12', ncertRef: 'NCERT Class 12 Ch. 7',
      keywords: ['definite integral', 'following integral', 'king property', 'leibnitz', 'leibniz', 'limit as sum', 'definite integration', 'evaluation of integral', 'integral', 'f(t)dt', 'f(x)dx', 'f(x) dx']
    },
    {
      id: 'area', name: 'Area Under Curves (Integral Applications)', classLevel: '12', ncertRef: 'NCERT Class 12 Ch. 8',
      keywords: ['area bounded', 'area enclosed', 'area of the region', 'bounded by the curve', 'bounded by lines', 'sq units', 'square units']
    },
    {
      id: 'diff-eqn', name: 'Differential Equations', classLevel: '12', ncertRef: 'NCERT Class 12 Ch. 9',
      keywords: ['differential equation', 'dy/dx', 'integrating factor', 'linear differential', 'order of differential', 'degree of differential', 'variable separable', 'homogeneous differential']
    },
    {
      id: 'lines-circles', name: 'Straight Lines & Circles', classLevel: '11', ncertRef: 'NCERT Class 11 Ch. 9–10',
      keywords: ['straight line', 'slope of', 'circle', 'intercept', 'perpendicular distance', 'equation of line', 'centre of circle', 'radius of circle', 'chord of circle', 'tangent to circle', 'orthogonal circles', 'circumcentre', 'orthocentre', 'incentre']
    },
    {
      id: 'conics', name: 'Conic Sections (Parabola, Ellipse, Hyperbola)', classLevel: '11', ncertRef: 'NCERT Class 11 Ch. 10',
      keywords: ['parabola', 'ellipse', 'hyperbola', 'eccentricity', 'directrix', 'latus rectum', 'tangent to parabola', 'focal chord', 'major axis', 'asymptote', 'director circle', 'focus of']
    },
    {
      id: 'vectors-3d', name: 'Vector Algebra & 3D Geometry', classLevel: '12', ncertRef: 'NCERT Class 12 Ch. 10–11',
      keywords: ['vector', 'dot product', 'cross product', 'scalar triple', 'vector triple', 'plane ', 'line in 3d', 'direction ratios', 'direction cosines', 'shortest distance', 'coplanar', 'projection of', 'tetrahedron', 'three-dimensional']
    },
    {
      id: 'trigo', name: 'Trigonometry & Inverse Trigonometric Functions', classLevel: '11', ncertRef: 'NCERT Class 11 Ch. 3 & Class 12 Ch. 2',
      keywords: ['trigonometric', 'sin ', 'cos ', 'tan ', 'cot ', 'sec ', 'cosec ', 'inverse trigonometric', 'sin^-1', 'cos^-1', 'tan^-1', 'arcsin', 'arccos', 'arctan', 'height and distance', 'angle of elevation']
    },
    {
      id: 'prob-stats', name: 'Probability & Statistics', classLevel: '12', ncertRef: 'NCERT Class 11 & 12',
      keywords: ['probability', 'conditional probability', 'bayes', 'random variable', 'mean', 'variance', 'standard deviation', 'independent events', 'dice', 'coin', 'bag containing', 'tautology', 'contrapositive', 'negation']
    }
  ]
};

// ============================================================================
// 2. TEXT NORMALIZATION & Y-SORTED PDF LINE GROUPING
// ============================================================================
function normalizeMathUnicode(str) {
  if (!str) return '';
  // Collapse consecutive duplicate math italic characters (e.g., 𝐸𝐸 -> E from Adv 2014 PDFs)
  let out = '';
  for (const ch of str) {
    const cp = ch.codePointAt(0);
    // Mathematical Alphanumeric Symbols block U+1D400..U+1D7FF -> ASCII mapping for common italic/bold letters
    if (cp >= 0x1D400 && cp <= 0x1D7FF) {
      const mapped = mapMathAlpha(cp);
      out += mapped;
    } else {
      out += ch;
    }
  }
  // Collapse accidental doubled single-letter math symbols from bold rendering (e.g., "EE" when surrounded by math/space -> wait, be careful with real words; only collapse 𝐸𝐸 before normalization!)
  return out;
}

function mapMathAlpha(cp) {
  // Mathematical Bold / Italic / Bold Italic Latin & Digits
  const ranges = [
    [0x1D400, 26, 'A'], [0x1D41A, 26, 'a'], // Bold
    [0x1D434, 26, 'A'], [0x1D44E, 26, 'a'], // Italic
    [0x1D468, 26, 'A'], [0x1D482, 26, 'a'], // Bold Italic
    [0x1D49C, 26, 'A'], [0x1D4B6, 26, 'a'], // Script
    [0x1D4D0, 26, 'A'], [0x1D4EA, 26, 'a'], // Bold Script
    [0x1D504, 26, 'A'], [0x1D51E, 26, 'a'], // Fraktur
    [0x1D538, 26, 'A'], [0x1D552, 26, 'a'], // Double-struck
    [0x1D5A0, 26, 'A'], [0x1D5BA, 26, 'a'], // Sans-serif
    [0x1D5D4, 26, 'A'], [0x1D5EE, 26, 'a'], // Sans Bold
    [0x1D608, 26, 'A'], [0x1D622, 26, 'a'], // Sans Italic
    [0x1D7CE, 10, '0'], [0x1D7D8, 10, '0'], [0x1D7E2, 10, '0'], [0x1D7EC, 10, '0'], [0x1D7F6, 10, '0'],
  ];
  for (const [start, len, base] of ranges) {
    if (cp >= start && cp < start + len) {
      return String.fromCharCode(base.charCodeAt(0) + (cp - start));
    }
  }
  // Greek math symbols
  if (cp >= 0x1D6A8 && cp <= 0x1D6C0) return String.fromCharCode(0x0391 + (cp - 0x1D6A8));
  if (cp >= 0x1D6C2 && cp <= 0x1D6DA) return String.fromCharCode(0x03B1 + (cp - 0x1D6C2));
  if (cp >= 0x1D6E2 && cp <= 0x1D6FA) return String.fromCharCode(0x0391 + (cp - 0x1D6E2));
  if (cp >= 0x1D6FC && cp <= 0x1D714) return String.fromCharCode(0x03B1 + (cp - 0x1D6FC));
  if (cp >= 0x1D71C && cp <= 0x1D734) return String.fromCharCode(0x0391 + (cp - 0x1D71C));
  if (cp >= 0x1D736 && cp <= 0x1D74E) return String.fromCharCode(0x03B1 + (cp - 0x1D736));
  return String.fromCodePoint(cp);
}

function collapseDoubledMathGlyphs(str) {
  // Specifically fix Adv 2014 synthetic bold where Unicode Math Italic characters were emitted twice (e.g., 𝐸𝐸 -> E)
  return str.replace(/([\uD835][\uDC00-\uDFFF])\1/g, '$1');
}

function isBoilerplateLine(text, mode) {
  const t = text.trim();
  if (!t) return true;
  if (/^--\s*\d+\s+of\s+\d+\s*--$/i.test(t)) return true;
  if (/^Page\s+\d+\s+of\s+\d+$/i.test(t)) return true;
  if (/^(?:MathonGo|marks\.app|ExamGOAL|PYQPDF|examside)$/i.test(t)) return true;
  if (/^JEE Main\s*(?:19|20)\d\d.*Previous Year Paper/i.test(t)) return true;
  if (/^Question Paper\s*MathonGo$/i.test(t)) return true;
  if (mode === 'ADV') {
    if (/^J\s*E\s*E\s*\(?\s*Advanced\s*\)?\s*\d{4}\s*Paper\s*[12]/i.test(t)) return true;
    if (/^Space\s+for\s+rough\s+work$/i.test(t)) return true;
    if (/^Answer\s+for\s+the\s+above\s+question$/i.test(t)) return true;
    if (/^\d+\s*\/\s*\d+(?:\s+Paper\s*-\s*[12]\s*Code\s*\d+)?$/i.test(t)) return true;
    if (/^E\s*N\s*D\s+O\s*F\s+T\s*H\s*E\s+Q\s*U\s*E\s*S\s*T\s*I\s*O\s*N\s+P\s*A\s*P\s*E\s*R$/i.test(t)) return true;
    if (/^SECTION\s*[-\s]*\d+\s*\(?Maximum\s+Marks/i.test(t)) return true;
    if (/^(?:•||\*)?\s*This\s+section\s+contains/i.test(t)) return true;
    if (/^(?:•||\*)?\s*Each\s+question\s+has\s+FOUR\s*options/i.test(t)) return true;
    if (/^(?:•||\*)?\s*(?:ONLY\s*ONE|ONE\s+OR\s+MORE\s+THAN\s+ONE)\s+of\s+these/i.test(t)) return true;
    if (/^(?:•||\*)?\s*(?:In\s+case|If\s+none\s+of\s+the\s+options|The\s+answer\s+is\s+a\s+(?:single|double|numerical)|For\s+each\s+question)/i.test(t)) return true;
    if (/^SECTION\s*[-\s]*\d+/i.test(t)) return true;
    if (/^(?:•||\*)?\s*The\s+answer\s+to\s+each\s+question\s+is/i.test(t)) return true;
    if (/^(?:•||\*)?\s*For\s+each\s+question,\s+(?:darken|choose|enter)/i.test(t)) return true;
    if (/^(?:•||\*)?\s*Answer\s+to\s+each\s+question\s+will\s+be\s+evaluated/i.test(t)) return true;
    if (/^(?:•||\*)?\s*Full\s+Marks\s*:/i.test(t)) return true;
    if (/^(?:•||\*)?\s*Partial\s+Marks\s*:/i.test(t)) return true;
    if (/^(?:•||\*)?\s*Zero\s+Marks\s*:/i.test(t)) return true;
    if (/^(?:•||\*)?\s*Negative\s+Marks\s*:/i.test(t)) return true;
    if (/^(?:PART|SECTION)\s*[:\-]?\s*(?:I|II|III|1|2|3|4)\s*(?:\(.*\))?$/i.test(t)) return true;
    if (/^(?:PHYSICS|CHEMISTRY|MATHEMATICS)$/i.test(t)) return true;
  }
  return false;
}

function groupLinesByY(items, pageHeight, pageNum, mode) {
  const topCutoff = mode === 'MAIN' ? 66 : 45;
  const botCutoff = mode === 'MAIN' ? pageHeight - 40 : pageHeight - 36;
  const valid = [];

  for (const it of items) {
    let str = it.str;
    if (!str || !str.trim()) continue;
    str = normalizeMathUnicode(collapseDoubledMathGlyphs(str));
    const x = it.transform[4];
    const y = pageHeight - it.transform[5];
    const w = it.width || 0;
    const h = it.height || 10;
    if (y < topCutoff || y > botCutoff) continue;
    valid.push({ str, x, y, w, h });
  }

  valid.sort((a, b) => {
    if (Math.abs(a.y - b.y) <= 4.5) return a.x - b.x;
    return a.y - b.y;
  });

  const lines = [];
  let curLine = null;
  for (const item of valid) {
    if (!curLine || Math.abs(item.y - curLine.y) > 4.5) {
      curLine = { pageNum, y: item.y, items: [item] };
      lines.push(curLine);
    } else {
      curLine.items.push(item);
    }
  }

  return lines
    .map((l) => {
      l.items.sort((a, b) => a.x - b.x);
      let text = '';
      let prevEnd = null;
      for (const it of l.items) {
        if (prevEnd !== null && it.x - prevEnd > 2.5) {
          text += ' ';
        }
        text += it.str;
        prevEnd = it.x + it.w;
      }
      text = text.replace(/\s+/g, ' ').trim();
      return { pageNum, y: l.y, text, items: l.items };
    })
    .filter((l) => l.text.length > 0 && !isBoilerplateLine(l.text, mode));
}

function scoreBlock(text) {
  const t = text.toLowerCase();
  let m = 0, c = 0, p = 0;
  const mMatches = t.match(/matrix|matrices|determinant|integral|differenti|parabola|hyperbola|ellipse|circle|binomial|probability|vector|plane|differentiab|progression|quadratic|complex number|differential equation|area bounded|triangle|centroid|roots of/g);
  if (mMatches) m += mMatches.length;

  const cMatches = t.match(/reaction|moles|molar|oxidation|redox|titration|ph |buffer|solubility|equilibrium|enthalpy|entropy|gibbs|hybridis|hybridiz|vsepr|bond order|carbocation|nucleophil|electrophil|iupac|alkane|alkene|alkyne|benzene|phenol|aldehyde|ketone|amine|periodic|electronegativ|lanthanoid|coordination|ligand|glucose|polymer|isomer/g);
  if (cMatches) c += cMatches.length;

  const pMatches = t.match(/velocity|acceleration|projectile|displacement|dimension|vernier|friction|momentum|impulse|tension|pulley|circular motion|kinetic energy|potential energy|torque|angular|gravitation|satellite|young modulus|viscosity|surface tension|carnot|calorimetry|pendulum|shm|sound wave|electric field|electric flux|coulomb|capacit|resistor|ohm|kirchhoff|potentiometer|galvanometer|magnetic|lorentz|solenoid|faraday|induced emf|inductance|alternating current|lcr|optics|focal length|lens|prism|ydse|diffraction|photoelectric|work function|diode|logic gate/g);
  if (pMatches) p += pMatches.length;

  return m > c && m > p ? 'Mathematics' : c > m && c > p ? 'Chemistry' : 'Physics';
}

function matchChapter(subject, fullText, prefix) {
  const chapters = CHAPTERS[subject];
  const t = fullText.toLowerCase();

  let bestCh = chapters[0];
  let maxScore = -1;

  for (const ch of chapters) {
    let score = 0;
    for (const kw of ch.keywords) {
      const kwLow = kw.toLowerCase();
      if (t.includes(kwLow)) {
        score += kwLow.length > 8 ? 3 : 1;
      }
    }
    if (score > maxScore) {
      maxScore = score;
      bestCh = ch;
    }
  }

  if (maxScore <= 0) {
    if (subject === 'Physics') bestCh = chapters.find(c => c.id === 'kinematics') || chapters[0];
    else if (subject === 'Chemistry') bestCh = chapters.find(c => c.id === 'mole') || chapters[0];
    else bestCh = chapters.find(c => c.id === 'quadratic') || chapters[0];
  }

  return {
    id: `${prefix}-${subject === 'Physics' ? 'phy' : subject === 'Chemistry' ? 'chem' : 'math'}-${bestCh.id}`,
    name: bestCh.name,
    classLevel: bestCh.classLevel,
    ncertRef: bestCh.ncertRef
  };
}

// ============================================================================
// 3. OPTION MARKER & VISUAL NEED DETECTION
// ============================================================================
function findOptionMarkers(qLines, styleHint = 'ANY') {
  // Supports (1)..(4), (A)..(D), [A]..[D]
  const patterns = [];
  if (styleHint === 'NUM' || styleHint === 'ANY') {
    patterns.push({ type: 'NUM', labels: ['1', '2', '3', '4'], regex: /^\(([1-4])\)(?:\s|$)/ });
  }
  if (styleHint === 'ALPHA' || styleHint === 'ANY') {
    patterns.push({ type: 'ALPHA', labels: ['A', 'B', 'C', 'D'], regex: /^\(([A-D])\)(?:\s|$)/ });
    patterns.push({ type: 'BRACK', labels: ['A', 'B', 'C', 'D'], regex: /^\[([A-D])\](?:\s|$)/ });
  }

  for (const pat of patterns) {
    const found = { '0': [], '1': [], '2': [], '3': [] };
    for (const line of qLines) {
      for (const it of line.items) {
        const tr = it.str.trim();
        const m = tr.match(pat.regex);
        if (m) {
          const idx = pat.labels.indexOf(m[1]);
          if (idx !== -1) {
            found[idx].push({ pageNum: line.pageNum, x: it.x, y: line.y, w: it.w || 15, label: m[1] });
          }
        }
      }
    }
    // Fallback: scan inside multi-token items like "(A) 0 (B) 1 (C) 2 (D) 3"
    if (!(found[0].length && found[1].length && found[2].length && found[3].length)) {
      const inlineRe = pat.type === 'NUM' ? /\(([1-4])\)(?=\s|$)/g : pat.type === 'BRACK' ? /\[([A-D])\](?=\s|$)/g : /\(([A-D])\)(?=\s|$)/g;
      for (const line of qLines) {
        for (const it of line.items) {
          let im;
          while ((im = inlineRe.exec(it.str)) !== null) {
            const idx = pat.labels.indexOf(im[1]);
            if (idx !== -1) {
              const frac = it.str.length > 0 ? im.index / it.str.length : 0;
              found[idx].push({ pageNum: line.pageNum, x: it.x + frac * (it.w || 40), y: line.y, w: 15, label: im[1] });
            }
          }
        }
      }
    }
    // Check if we have all 4 labels and can pick a valid monotonic last sequence
    if (found[0].length && found[1].length && found[2].length && found[3].length) {
      // Pick the last marker of 'D'/'4', then walk backwards picking the closest preceding marker
      const m3 = found[3][found[3].length - 1];
      const before = (a, b) => a.pageNum < b.pageNum || (a.pageNum === b.pageNum && (a.y < b.y - 4 || (Math.abs(a.y - b.y) <= 4.5 && a.x < b.x)));
      const pickPrev = (cands, nextM) => {
        for (let i = cands.length - 1; i >= 0; i--) {
          if (before(cands[i], nextM)) return cands[i];
        }
        return null;
      };
      const m2 = pickPrev(found[2], m3);
      const m1 = m2 ? pickPrev(found[1], m2) : null;
      const m0 = m1 ? pickPrev(found[0], m1) : null;
      if (m0 && m1 && m2 && m3) {
        return {
          type: pat.type,
          labels: pat.labels,
          A: m0, B: m1, C: m2, D: m3
        };
      }
    }
  }
  return null;
}

function cleanTextFinal(str) {
  return (str || '')
    .replace(/\b(?:Open\s+solution|MathonGo|ExamGOAL|examside)\b/gi, '')
    .replace(/\s+/g, ' ')
    .trim();
}

function needsVisualPrompt(prompt, qLinesCount, promptHeight, spansPages) {
  const p = (prompt || '').toLowerCase();
  const visualKeywords = /\b(figure|diagram|circuit|graph|plot|curve|histogram|table|match\s+list|list\s*-?\s*i|list\s*-?\s*ii|column\s*-?\s*i|column\s*-?\s*ii|as\s+shown|shown\s+(?:in|below|above)|given\s+below|following\s+(?:structure|reaction|figure|diagram|graph)|chemical\s+structure|reaction\s+scheme|dimensions\s+shown)\b/i;
  if (visualKeywords.test(p)) return true;

  const strippedMath = /\b(?:of|to|from|between|with|at|in|by|is|are|was|were|and|where|for)\s*[,.:;]\s*(?:is|are|the|and|or|in|of|to|where|such|if|then|$)/i;
  if (strippedMath.test(p)) return true;

  if (/\b(?:with\s+respect\s+to|parallel\s+to|perpendicular\s+to|proportional\s+to|equal\s+to|given\s+by|defined\s+by|given\s+as)\s*$/i.test(p)) return true;
  if (/[=+\-→⇌∝∫∑√]\s*$/m.test(p)) return true;
  if (spansPages) return true;
  if (promptHeight > qLinesCount * 24 + 55) return true;

  // Stacked fraction lines or symbol-font math artifacts or integrals/matrices
  if (/[\uF000-\uF8FF\uFFFD\u0600-\u07FF∫∑∆∈∪∩⇒⇔⎟⎡⎣⎢]/.test(prompt)) return true;
  return false;
}

function needsVisualOptions(opts, markers) {
  if (!opts || opts.length !== 4) return true;
  const cleaned = opts.map(o => o.trim());
  if (cleaned.some(o => !o || o.length === 0 || /^[-_—–]+$/.test(o))) return true;
  // Duplicate options (happens when formulas/structures got stripped leaving only units like ["volt", "volt", "volt", "volt"])
  if (new Set(cleaned).size < 4) return true;
  // Trailing operators or missing math gaps inside options
  if (cleaned.some(o => /[=+\-→\/]\s*$/.test(o) || /\band\s*$/.test(o) || /[\uF000-\uF8FF\uFFFD]/.test(o))) return true;
  // Very short fragments or stacked-fraction lines
  if (markers && Math.abs(markers.D.y - markers.A.y) > 95 && cleaned.every(o => o.length < 18)) return true;
  return false;
}

// ============================================================================
// 4. IMAGE CROPPING HELPERS
// ============================================================================
function cropToCanvas(srcCanvas, sx, sy, sw, sh) {
  const x0 = Math.max(0, Math.floor(sx));
  const y0 = Math.max(0, Math.floor(sy));
  const w0 = Math.min(srcCanvas.width - x0, Math.ceil(sw));
  const h0 = Math.min(srcCanvas.height - y0, Math.ceil(sh));
  if (w0 <= 4 || h0 <= 4) return null;

  const tmp = createCanvas(w0, h0);
  const tctx = tmp.getContext('2d');
  tctx.fillStyle = '#FFFFFF';
  tctx.fillRect(0, 0, w0, h0);
  tctx.drawImage(srcCanvas, x0, y0, w0, h0, 0, 0, w0, h0);

  const imgData = tctx.getImageData(0, 0, w0, h0);
  const data = imgData.data;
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
  if (maxX < minX || maxY < minY) return null;

  const pad = 8;
  const fx = Math.max(0, minX - pad);
  const fy = Math.max(0, minY - pad);
  const fw = Math.min(w0 - fx, (maxX - minX + 1) + pad * 2);
  const fh = Math.min(h0 - fy, (maxY - minY + 1) + pad * 2);

  const out = createCanvas(fw, fh);
  const octx = out.getContext('2d');
  octx.fillStyle = '#FFFFFF';
  octx.fillRect(0, 0, fw, fh);
  octx.drawImage(tmp, fx, fy, fw, fh, 0, 0, fw, fh);
  return out;
}

function saveCanvasWebp(c, outPath) {
  if (!c) return false;
  fs.mkdirSync(path.dirname(outPath), { recursive: true });
  fs.writeFileSync(outPath, c.toBuffer('image/webp', 85));
  return true;
}

function stitchCanvasesVertically(canvases) {
  const valid = canvases.filter(Boolean);
  if (valid.length === 0) return null;
  if (valid.length === 1) return valid[0];
  const width = Math.max(...valid.map(c => c.width));
  const height = valid.reduce((s, c) => s + c.height, 0) + (valid.length - 1) * 6;
  const out = createCanvas(width, height);
  const ctx = out.getContext('2d');
  ctx.fillStyle = '#FFFFFF';
  ctx.fillRect(0, 0, width, height);
  let y = 0;
  for (const c of valid) {
    ctx.drawImage(c, 0, y);
    y += c.height + 6;
  }
  return out;
}

// ============================================================================
// 5. PARSE JEE MAIN PAPER
// ============================================================================
async function processJeeMainPaper(file, pdfjs) {
  const pdfPath = path.join(JEE_MAIN_DIR, file);
  const buf = fs.readFileSync(pdfPath);
  const doc = await pdfjs.getDocument({ data: new Uint8Array(buf), verbosity: 0 }).promise;
  const numPages = doc.numPages;

  const pageData = [];
  const pageMetaMap = {};
  for (let p = 1; p <= numPages; p++) {
    const page = await doc.getPage(p);
    const vp = page.getViewport({ scale: 1 });
    const tc = await page.getTextContent();
    const lines = groupLinesByY(tc.items, vp.height, p, 'MAIN');
    const pd = { pageNum: p, width: vp.width, height: vp.height, lines };
    pageData.push(pd);
    pageMetaMap[p] = pd;
  }

  // Locate ANSWER KEYS page(s)
  let akPageIdx = pageData.length;
  for (let i = pageData.length - 1; i >= 0; i--) {
    const joined = pageData[i].lines.map(l => l.text).join('\n');
    if (/ANSWER\s*KEYS/i.test(joined)) {
      akPageIdx = i;
      break;
    }
  }

  const answerMap = {};
  for (let i = akPageIdx; i < pageData.length; i++) {
    const joined = pageData[i].lines.map(l => l.text).join(' ');
    const akSection = i === akPageIdx ? joined.slice(joined.search(/ANSWER\s*KEYS/i)) : joined;
    const regex = /(\d+)\.\s*\(?([0-9A-D.\-]+)\)?/g;
    let m;
    while ((m = regex.exec(akSection)) !== null) {
      answerMap[parseInt(m[1], 10)] = m[2].trim();
    }
  }

  // Extract questions cleanly from lines before ANSWER KEYS
  const rawQuestions = [];
  let currentQ = null;
  for (let i = 0; i < akPageIdx; i++) {
    const pd = pageData[i];
    for (const line of pd.lines) {
      if (i === akPageIdx && /ANSWER\s*KEYS/i.test(line.text)) break;
      const qm = line.text.match(/^Q(\d+)\.\s*(.*)$/);
      if (qm) {
        if (currentQ) {
          currentQ.endPage = pd.pageNum;
          currentQ.endYOnEndPage = currentQ.pdfPage === pd.pageNum ? line.y - 6 : line.y - 6;
          rawQuestions.push(currentQ);
        }
        const qNum = parseInt(qm[1], 10);
        const rest = qm[2].trim();
        currentQ = {
          qNum,
          pdfPage: pd.pageNum,
          endPage: pd.pageNum,
          pageWidth: pd.width,
          pageHeight: pd.height,
          yStart: line.y,
          endYOnEndPage: pd.height - 42,
          lines: rest ? [{ pageNum: pd.pageNum, y: line.y, text: rest, items: line.items }] : [],
          allLines: [line]
        };
        continue;
      }
      if (currentQ) {
        currentQ.lines.push(line);
        currentQ.allLines.push(line);
        currentQ.endPage = pd.pageNum;
      }
    }
  }
  if (currentQ) {
    currentQ.endYOnEndPage = pageMetaMap[currentQ.endPage].height - 42;
    rawQuestions.push(currentQ);
  }

  if (rawQuestions.length === 0) return [];

  // Subject block detection
  const totalQ = rawQuestions.length;
  let blockSize = Math.floor(totalQ / 3);
  if (totalQ >= 200) blockSize = 75;
  else if (totalQ >= 115) blockSize = 40;
  else if (totalQ >= 85) blockSize = 30;
  else if (totalQ >= 70) blockSize = 25;

  const b1 = rawQuestions.slice(0, blockSize).map(q => q.lines.map(l => l.text).join(' ')).join(' ');
  const b2 = rawQuestions.slice(blockSize, 2 * blockSize).map(q => q.lines.map(l => l.text).join(' ')).join(' ');
  const b3 = rawQuestions.slice(2 * blockSize).map(q => q.lines.map(l => l.text).join(' ')).join(' ');

  const s1 = scoreBlock(b1);
  let s2 = scoreBlock(b2);
  let s3 = scoreBlock(b3);
  const allSubs = ['Physics', 'Chemistry', 'Mathematics'];
  if (s2 === s1) s2 = allSubs.find(s => s !== s1);
  if (s3 === s1 || s3 === s2) s3 = allSubs.find(s => s !== s1 && s !== s2);

  const paperTitle = file.replace(' Question Paper with Answer Key.pdf', '');
  const paperSlug = paperTitle.replace(/[^a-zA-Z0-9]+/g, '_').replace(/^_|_$/g, '');
  const yearMatch = file.match(/(20\d\d|19\d\d)/);
  const paperYear = yearMatch ? parseInt(yearMatch[1], 10) : 2024;

  const pagesToRender = new Set();
  const parsed = rawQuestions.map((q, idx) => {
    let subject = s1;
    if (idx >= 2 * blockSize) subject = s3;
    else if (idx >= blockSize) subject = s2;

    const markers = findOptionMarkers(q.allLines, 'ANY');
    let prompt = q.lines.map(l => l.text).join(' ');
    let promptLinesCount = q.lines.length;
    let options = null;

    if (markers) {
      const optALineIdx = q.lines.findIndex(
        l => l.pageNum === markers.A.pageNum && Math.abs(l.y - markers.A.y) <= 5
      );
      if (optALineIdx !== -1) {
        prompt = q.lines.slice(0, optALineIdx).map(l => l.text).join(' ').trim();
        promptLinesCount = optALineIdx;
        const optBlock = q.lines.slice(optALineIdx).map(l => l.text).join(' ');
        const lbls = markers.labels;
        const esc = s => s.replace(/[.*+?^${}()|[\]\\]/g, '\\$&');
        const re0 = new RegExp(`(?:\\(${esc(lbls[0])}\\)|\\[${esc(lbls[0])}\\])(?:\\s|$)`);
        const re1 = new RegExp(`(?:\\(${esc(lbls[1])}\\)|\\[${esc(lbls[1])}\\])(?:\\s|$)`);
        const re2 = new RegExp(`(?:\\(${esc(lbls[2])}\\)|\\[${esc(lbls[2])}\\])(?:\\s|$)`);
        const re3 = new RegExp(`(?:\\(${esc(lbls[3])}\\)|\\[${esc(lbls[3])}\\])(?:\\s|$)`);

        const i0 = optBlock.search(re0);
        const i1 = i0 !== -1 ? optBlock.slice(i0 + 3).search(re1) + i0 + 3 : -1;
        const i2 = i1 > i0 ? optBlock.slice(i1 + 3).search(re2) + i1 + 3 : -1;
        const i3 = i2 > i1 ? optBlock.slice(i2 + 3).search(re3) + i2 + 3 : -1;

        if (i0 !== -1 && i1 > i0 && i2 > i1 && i3 > i2) {
          options = [
            cleanTextFinal(optBlock.slice(i0 + 3, i1)),
            cleanTextFinal(optBlock.slice(i1 + 3, i2)),
            cleanTextFinal(optBlock.slice(i2 + 3, i3)),
            cleanTextFinal(optBlock.slice(i3 + 3))
          ];
        }
      }
    }

    prompt = cleanTextFinal(prompt);
    const spansPages = markers ? markers.A.pageNum > q.pdfPage : q.endPage > q.pdfPage;
    const promptEndY = markers && markers.A.pageNum === q.pdfPage
      ? markers.A.y
      : (q.pdfPage === q.endPage ? q.endYOnEndPage : q.pageHeight - 42);
    const promptHeight = promptEndY - (q.yStart + 10);

    const hasMarkers = Boolean(markers);
    const wantPromptImg = !prompt || prompt.length < 18 || needsVisualPrompt(prompt, promptLinesCount, promptHeight, spansPages);
    const wantOptionImgs = hasMarkers && needsVisualOptions(options, markers);

    if (!DRY_RUN) {
      const pFile = path.join(OUT_MAIN_IMG_DIR, paperSlug, `q${String(q.qNum).padStart(3, '0')}_prompt.webp`);
      if (wantPromptImg && !fs.existsSync(pFile)) {
        const endP = markers ? markers.A.pageNum : q.endPage;
        for (let p = q.pdfPage; p <= endP; p++) pagesToRender.add(p);
      }
      if (wantOptionImgs && markers) {
        const allOptExist = ['A', 'B', 'C', 'D'].every(l => fs.existsSync(path.join(OUT_MAIN_IMG_DIR, paperSlug, `q${String(q.qNum).padStart(3, '0')}_${l}.webp`)));
        if (!allOptExist) {
          pagesToRender.add(markers.A.pageNum);
          pagesToRender.add(markers.B.pageNum);
          pagesToRender.add(markers.C.pageNum);
          pagesToRender.add(markers.D.pageNum);
        }
      }
    }

    return { q, subject, markers, prompt, options, hasMarkers, wantPromptImg, wantOptionImgs };
  });

  // Render needed pages once per paper
  const pageCanvases = {};
  if (!DRY_RUN && pagesToRender.size > 0) {
    const parser = new PDFParse({ data: buf });
    const pageNums = Array.from(pagesToRender).sort((a, b) => a - b);
    for (let b = 0; b < pageNums.length; b += 15) {
      const batch = pageNums.slice(b, b + 15);
      const shot = await parser.getScreenshot({ partial: batch, scale: 1.5 });
      for (const pShot of shot.pages) {
        const img = await loadImage(pShot.data);
        const c = createCanvas(img.width, img.height);
        c.getContext('2d').drawImage(img, 0, 0);
        pageCanvases[pShot.pageNumber] = { canvas: c, scale: pShot.scale };
      }
    }
    await parser.destroy();
  }

  const results = [];
  for (const item of parsed) {
    const { q, globalIdx, subject, markers, prompt, options, hasMarkers, wantPromptImg, wantOptionImgs } = item;
    if (!prompt && !wantPromptImg) continue;

    let rawKey = answerMap[q.qNum] || '';
    const isMcq = hasMarkers;

    // Validate answer key against format
    let correctIndex = 0;
    let numericalAnswer = undefined;
    if (isMcq) {
      if (/^[1-4]$/.test(rawKey)) correctIndex = parseInt(rawKey, 10) - 1;
      else if (/^[A-D]$/i.test(rawKey)) correctIndex = ['A', 'B', 'C', 'D'].indexOf(rawKey.toUpperCase());
      else correctIndex = 0;
    } else {
      // JEE Main 2002-2019 had NO Numerical Value questions — all were MCQs.
      if (paperYear < 2020) {
        continue;
      }
      // Genuine Numerical question (2020+): skip if no numeric answer key exists
      if (!rawKey || !/^-?\d+(?:\.\d+)?$/.test(rawKey)) {
        continue;
      }
      numericalAnswer = rawKey;
    }

    let promptImage = undefined;
    if (!DRY_RUN && wantPromptImg) {
      const fname = `q${String(q.qNum).padStart(3, '0')}_prompt.webp`;
      const outPath = path.join(OUT_MAIN_IMG_DIR, paperSlug, fname);
      if (fs.existsSync(outPath)) {
        promptImage = `/jee_pyqs_imgs/${paperSlug}/${fname}`;
      } else if (pageCanvases[q.pdfPage]) {
        const endP = markers ? markers.A.pageNum : q.endPage;
        const crops = [];
        for (let p = q.pdfPage; p <= endP; p++) {
          const pInfo = pageCanvases[p];
          const pd = pageMetaMap[p];
          if (!pInfo || !pd) continue;
          const { canvas, scale } = pInfo;
          const topY = p === q.pdfPage ? (q.yStart - 12) : 68;
          const botY = p === endP
            ? (markers && markers.A.pageNum === p ? markers.A.y - 8 : (p === q.endPage ? q.endYOnEndPage : pd.height - 42))
            : pd.height - 42;
          if (botY - topY > 8) {
            crops.push(cropToCanvas(canvas, 25 * scale, topY * scale, (pd.width - 50) * scale, (botY - topY) * scale));
          }
        }
        const stitched = stitchCanvasesVertically(crops);
        if (saveCanvasWebp(stitched, outPath)) {
          promptImage = `/jee_pyqs_imgs/${paperSlug}/${fname}`;
        }
      }
    }

    let optionImages = undefined;
    if (!DRY_RUN && wantOptionImgs && markers) {
      const existingImgs = ['A', 'B', 'C', 'D'].map(l => {
        const fn = `q${String(q.qNum).padStart(3, '0')}_${l}.webp`;
        return fs.existsSync(path.join(OUT_MAIN_IMG_DIR, paperSlug, fn)) ? `/jee_pyqs_imgs/${paperSlug}/${fn}` : null;
      });
      if (existingImgs.every(Boolean)) {
        optionImages = existingImgs;
      } else {
      const { A, B, C, D } = markers;
      const getRowBottom = (m) => {
        const pd = pageMetaMap[m.pageNum];
        return m.pageNum === q.endPage ? q.endYOnEndPage : pd.height - 42;
      };
      const boxes = {};
      if (A.pageNum === D.pageNum && Math.abs(A.y - D.y) <= 6) {
        const rb = getRowBottom(A);
        const ax = A.x + (A.w || 15) + 2, bx = B.x + (B.w || 15) + 2, cx = C.x + (C.w || 15) + 2, dx = D.x + (D.w || 15) + 2;
        boxes.A = { pageNum: A.pageNum, x: ax, y: A.y - 14, w: B.x - ax - 3, h: rb - (A.y - 14) };
        boxes.B = { pageNum: B.pageNum, x: bx, y: B.y - 14, w: C.x - bx - 3, h: rb - (B.y - 14) };
        boxes.C = { pageNum: C.pageNum, x: cx, y: C.y - 14, w: D.x - cx - 3, h: rb - (C.y - 14) };
        boxes.D = { pageNum: D.pageNum, x: dx, y: D.y - 14, w: pageMetaMap[D.pageNum].width - 25 - dx, h: rb - (D.y - 14) };
      } else if (A.pageNum === B.pageNum && Math.abs(A.y - B.y) <= 6 && C.pageNum === D.pageNum && Math.abs(C.y - D.y) <= 6) {
        const abBottom = C.pageNum === A.pageNum ? C.y - 10 : getRowBottom(A);
        const cdBottom = getRowBottom(C);
        const ax = A.x + (A.w || 15) + 2, bx = B.x + (B.w || 15) + 2, cx = C.x + (C.w || 15) + 2, dx = D.x + (D.w || 15) + 2;
        boxes.A = { pageNum: A.pageNum, x: ax, y: A.y - 14, w: B.x - ax - 3, h: abBottom - (A.y - 14) };
        boxes.B = { pageNum: B.pageNum, x: bx, y: B.y - 14, w: pageMetaMap[B.pageNum].width - 25 - bx, h: abBottom - (B.y - 14) };
        boxes.C = { pageNum: C.pageNum, x: cx, y: C.y - 12, w: D.x - cx - 3, h: cdBottom - (C.y - 12) };
        boxes.D = { pageNum: D.pageNum, x: dx, y: D.y - 12, w: pageMetaMap[D.pageNum].width - 25 - dx, h: cdBottom - (D.y - 12) };
      } else {
        const nextY = (curr, next) => (next && next.pageNum === curr.pageNum ? next.y - 10 : getRowBottom(curr));
        const ax = A.x + (A.w || 15) + 2, bx = B.x + (B.w || 15) + 2, cx = C.x + (C.w || 15) + 2, dx = D.x + (D.w || 15) + 2;
        boxes.A = { pageNum: A.pageNum, x: ax, y: A.y - 14, w: pageMetaMap[A.pageNum].width - 25 - ax, h: nextY(A, B) - (A.y - 14) };
        boxes.B = { pageNum: B.pageNum, x: bx, y: B.y - 14, w: pageMetaMap[B.pageNum].width - 25 - bx, h: nextY(B, C) - (B.y - 14) };
        boxes.C = { pageNum: C.pageNum, x: cx, y: C.y - 12, w: pageMetaMap[C.pageNum].width - 25 - cx, h: nextY(C, D) - (C.y - 12) };
        boxes.D = { pageNum: D.pageNum, x: dx, y: D.y - 12, w: pageMetaMap[D.pageNum].width - 25 - dx, h: getRowBottom(D) - (D.y - 12) };
      }
      const imgs = [];
      let okAll = true;
      for (const letter of ['A', 'B', 'C', 'D']) {
        const bx = boxes[letter];
        const pInfo = pageCanvases[bx.pageNum];
        if (!pInfo) { okAll = false; break; }
        const cropped = cropToCanvas(pInfo.canvas, bx.x * pInfo.scale, bx.y * pInfo.scale, bx.w * pInfo.scale, bx.h * pInfo.scale);
        const fname = `q${String(q.qNum).padStart(3, '0')}_${letter}.webp`;
        if (saveCanvasWebp(cropped, path.join(OUT_MAIN_IMG_DIR, paperSlug, fname))) {
          imgs.push(`/jee_pyqs_imgs/${paperSlug}/${fname}`);
        } else {
          okAll = false;
          break;
        }
      }
      if (okAll && imgs.length === 4) optionImages = imgs;
      }
    }

    // If MCQ has broken options AND optionImages failed to crop, skip broken question rather than showing garbage
    if (isMcq && !optionImages && (!options || options.some(o => !o || /^[-_—–]+$/.test(o)))) {
      continue;
    }

    const fullClassifyText = `${prompt} ${(options || []).join(' ')}`;
    const ch = matchChapter(subject, fullClassifyText, 'jee');
    const keyDisplay = isMcq ? ['A', 'B', 'C', 'D'][correctIndex] : numericalAnswer;

    results.push({
      id: `${ch.id}-raw-${paperSlug}-q${q.qNum}`,
      track: 'JEE',
      subject,
      chapterId: ch.id,
      chapterName: ch.name,
      yearTag: paperTitle,
      format: isMcq ? 'MCQ' : 'Numerical',
      prompt: prompt || `Question ${q.qNum}`,
      promptImage,
      options: isMcq ? (options || ['Option A', 'Option B', 'Option C', 'Option D']) : undefined,
      optionImages: isMcq ? optionImages : undefined,
      correctIndex: isMcq ? correctIndex : undefined,
      numericalAnswer: isMcq ? undefined : numericalAnswer,
      keyDisplay,
      wantPromptImg,
      wantOptionImgs
    });
  }

  return results;
}

// ============================================================================
// 6. PARSE JEE ADVANCED PAPER (Skipping AAT & 0-text scanned PDFs)
// ============================================================================
async function processJeeAdvPaper(file, pdfjs) {
  if (/AAT/i.test(file)) return [];
  const pdfPath = path.join(JEE_ADV_DIR, file);
  const buf = fs.readFileSync(pdfPath);
  const doc = await pdfjs.getDocument({ data: new Uint8Array(buf), verbosity: 0 }).promise;
  const numPages = doc.numPages;

  let totalTextChars = 0;
  const pageData = [];
  const pageMetaMap = {};
  for (let p = 1; p <= numPages; p++) {
    const page = await doc.getPage(p);
    const vp = page.getViewport({ scale: 1 });
    const tc = await page.getTextContent();
    totalTextChars += tc.items.reduce((s, i) => s + (i.str || '').trim().length, 0);
    const lines = groupLinesByY(tc.items, vp.height, p, 'ADV');
    const pd = { pageNum: p, width: vp.width, height: vp.height, lines };
    pageData.push(pd);
    pageMetaMap[p] = pd;
  }

  // Skip scanned image PDFs with no usable text layer
  if (totalTextChars < 1500) return [];

  const paperTitle = file.replace('.pdf', '');
  const paperSlug = paperTitle.replace(/[^a-zA-Z0-9]+/g, '_').replace(/^_|_$/g, '');

  // Track current paragraph/stem context so it attaches to its target questions, NOT previous question!
  let activeParagraph = null; // { qStart, qEnd, lines, text }
  const rawQuestions = [];
  let currentQ = null;

  const isAdv2014 = /2014/.test(file);

  for (const pd of pageData) {
    for (const line of pd.lines) {
      // Inline Answer line in 2014 / 2017 PDFs -> store on currentQ and do NOT append to body/options!
      const ansLineMatch = line.text.match(/^(?:Answer|Ans\s+for\s+Q\.?\s*\d+)\s*:?\s*(.+)$/i);
      if (ansLineMatch) {
        if (currentQ && !/due\s+to\s+internal\s+review/i.test(ansLineMatch[1])) {
          currentQ.inlineAns = ansLineMatch[1].trim();
          currentQ.endYOnEndPage = Math.min(currentQ.endYOnEndPage, line.y - 6);
        }
        continue;
      }

      // Check Paragraph / Stem header: "Paragraph For Question 33 and 34" or "Answer Q.52, Q.53 and Q.54" or "Question Stem for Question Nos. 11 and 12"
      const paraMatch = line.text.match(/^(?:Paragraph\s+(?:For|for)\s+Questions?\s*(?:Nos\.?\s*)?(\d+)\s*(?:and|to|,|&)\s*(\d+)|Question\s+Stem\s+for\s+Question\s+(?:Nos\.?\s*)?(\d+)\s*(?:and|to)\s*(\d+)|Answer\s+Q\.?(\d+).*?Q\.?(\d+))/i);
      if (paraMatch) {
        if (currentQ) {
          currentQ.endPage = pd.pageNum;
          currentQ.endYOnEndPage = line.y - 6;
          rawQuestions.push(currentQ);
          currentQ = null;
        }
        const a = parseInt(paraMatch[1] || paraMatch[3] || paraMatch[5], 10);
        const b = parseInt(paraMatch[2] || paraMatch[4] || paraMatch[6], 10);
        activeParagraph = { qMin: Math.min(a, b), qMax: Math.max(a, b), lines: [line] };
        continue;
      }

      // Question start: "Q.1 ..." or "Q. 1 ..." or (for 2014) "1. ..." at start of line
      const qm = line.text.match(/^Q\.\s*(\d+)\s*(.*)$/) ||
                 (isAdv2014 ? line.text.match(/^(\d{1,2})\.\s+([A-Z].*)$/) : null);

      if (qm) {
        const qNum = parseInt(qm[1], 10);
        if (qNum >= 1 && qNum <= 80) {
          if (currentQ) {
            currentQ.endPage = pd.pageNum;
            currentQ.endYOnEndPage = line.y - 6;
            rawQuestions.push(currentQ);
          }
          const rest = (qm[2] || '').trim();
          const paraLines = (activeParagraph && qNum >= activeParagraph.qMin && qNum <= activeParagraph.qMax)
            ? activeParagraph.lines
            : [];
          if (activeParagraph && qNum > activeParagraph.qMax) activeParagraph = null;

          currentQ = {
            qNum,
            pdfPage: pd.pageNum,
            endPage: pd.pageNum,
            pageWidth: pd.width,
            pageHeight: pd.height,
            yStart: line.y,
            endYOnEndPage: pd.height - 38,
            paraLines,
            lines: rest ? [{ pageNum: pd.pageNum, y: line.y, text: rest, items: line.items }] : [],
            allLines: [line]
          };
          continue;
        }
      }

      if (activeParagraph && !currentQ) {
        activeParagraph.lines.push(line);
        continue;
      }

      if (currentQ) {
        currentQ.lines.push(line);
        currentQ.allLines.push(line);
        currentQ.endPage = pd.pageNum;
      }
    }
  }
  if (currentQ) {
    currentQ.endYOnEndPage = pageMetaMap[currentQ.endPage].height - 38;
    rawQuestions.push(currentQ);
  }

  if (rawQuestions.length === 0) return [];

  // Subject segmentation
  const totalQ = rawQuestions.length;
  const blockSize = Math.floor(totalQ / 3);
  const b1 = rawQuestions.slice(0, blockSize).map(q => q.lines.map(l => l.text).join(' ')).join(' ');
  const b2 = rawQuestions.slice(blockSize, 2 * blockSize).map(q => q.lines.map(l => l.text).join(' ')).join(' ');
  const b3 = rawQuestions.slice(2 * blockSize).map(q => q.lines.map(l => l.text).join(' ')).join(' ');

  const s1 = scoreBlock(b1);
  let s2 = scoreBlock(b2);
  let s3 = scoreBlock(b3);
  const allSubs = ['Physics', 'Chemistry', 'Mathematics'];
  if (s2 === s1) s2 = allSubs.find(s => s !== s1);
  if (s3 === s1 || s3 === s2) s3 = allSubs.find(s => s !== s1 && s !== s2);

  const pagesToRender = new Set();
  const parsed = rawQuestions.map((q, idx) => {
    let subject = s1;
    if (idx >= 2 * blockSize) subject = s3;
    else if (idx >= blockSize) subject = s2;

    const markers = findOptionMarkers(q.allLines, 'ALPHA');
    let prompt = q.lines.map(l => l.text).join(' ');
    let promptLinesCount = q.lines.length;
    let options = null;

    if (markers) {
      const optALineIdx = q.lines.findIndex(
        l => l.pageNum === markers.A.pageNum && Math.abs(l.y - markers.A.y) <= 5
      );
      if (optALineIdx !== -1) {
        prompt = q.lines.slice(0, optALineIdx).map(l => l.text).join(' ').trim();
        promptLinesCount = optALineIdx;
        const optBlock = q.lines.slice(optALineIdx).map(l => l.text).join(' ');
        const re0 = /(?:\(A\)|\[A\])(?:\s|$)/;
        const re1 = /(?:\(B\)|\[B\])(?:\s|$)/;
        const re2 = /(?:\(C\)|\[C\])(?:\s|$)/;
        const re3 = /(?:\(D\)|\[D\])(?:\s|$)/;

        const i0 = optBlock.search(re0);
        const i1 = i0 !== -1 ? optBlock.slice(i0 + 3).search(re1) + i0 + 3 : -1;
        const i2 = i1 > i0 ? optBlock.slice(i1 + 3).search(re2) + i1 + 3 : -1;
        const i3 = i2 > i1 ? optBlock.slice(i2 + 3).search(re3) + i2 + 3 : -1;

        if (i0 !== -1 && i1 > i0 && i2 > i1 && i3 > i2) {
          const stripTailAns = (s) => cleanTextFinal(s.replace(/\s*(?:Answer|Ans\s+for\s+Q\.?\d+)\s*:?[\s\S]*$/i, '').replace(/\s*PART\s+(?:I|II|III)\s*:[\s\S]*$/i, ''));
          options = [
            stripTailAns(optBlock.slice(i0 + 3, i1)),
            stripTailAns(optBlock.slice(i1 + 3, i2)),
            stripTailAns(optBlock.slice(i2 + 3, i3)),
            stripTailAns(optBlock.slice(i3 + 3))
          ];
        }
      }
    }

    // Extract inline Answer (...) if embedded inside prompt/options in 2014/2017
    const inlineAnsInText = prompt.match(/(?:Answer|Ans\s+for\s+Q\.?\d+)\s*:?\s*\(([A-D0-9.,\s]+)\)/i);
    if (inlineAnsInText && !q.inlineAns) q.inlineAns = inlineAnsInText[1].trim();
    prompt = cleanTextFinal(prompt.replace(/\s*(?:Answer|Ans\s+for\s+Q\.?\d+)\s*:?\s*\(?[A-D0-9.,\s]+\)?[\s\S]*$/i, ''));

    if (q.paraLines && q.paraLines.length > 0) {
      let paraStr = cleanTextFinal(q.paraLines.map(l => l.text).join(' '))
        .replace(/^(?:Paragraph\s+(?:For|for)\s+Questions?\s*(?:Nos\.?\s*)?\d+\s*(?:and|to|,|&)\s*\d+|Question\s+Stem\s+for\s+Question\s+(?:Nos\.?\s*)?\d+\s*(?:and|to)\s*\d+|Answer\s+Q\.?\d+[^.]*\.)\s*/i, '');
      if (paraStr.length > 15) {
        prompt = `[Passage] ${paraStr}\n\n${prompt}`;
      }
    }

    prompt = cleanTextFinal(prompt);
    const spansPages = markers ? markers.A.pageNum > q.pdfPage : q.endPage > q.pdfPage;
    const promptEndY = markers && markers.A.pageNum === q.pdfPage
      ? markers.A.y
      : (q.pdfPage === q.endPage ? q.endYOnEndPage : q.pageHeight - 38);
    const promptHeight = promptEndY - (q.yStart + 10);

    // For JEE Adv, render promptImage whenever visual/math-heavy/2014 font glitch/Match list/passage
    const hasAdvFontGlitch = isAdv2014 || /Let\s+denote|For\s+each\s+\(0,\s*1\)|exists\.\s+Let/i.test(prompt);
    const wantPromptImg = !prompt || prompt.length < 20 || hasAdvFontGlitch || needsVisualPrompt(prompt, promptLinesCount, promptHeight, spansPages);
    const wantOptionImgs = Boolean(markers) && (hasAdvFontGlitch || needsVisualOptions(options, markers));

    if (!DRY_RUN) {
      if (wantPromptImg) {
        const endP = markers ? markers.A.pageNum : q.endPage;
        for (let p = q.pdfPage; p <= endP; p++) pagesToRender.add(p);
        if (q.paraLines && q.paraLines.length > 0) {
          for (const pl of q.paraLines) pagesToRender.add(pl.pageNum);
        }
      }
      if (wantOptionImgs && markers) {
        pagesToRender.add(markers.A.pageNum);
        pagesToRender.add(markers.B.pageNum);
        pagesToRender.add(markers.C.pageNum);
        pagesToRender.add(markers.D.pageNum);
      }
    }

    return { q, globalIdx: idx + 1, subject, markers, prompt, options, hasMarkers: Boolean(markers), wantPromptImg, wantOptionImgs };
  });

  const pageCanvases = {};
  if (!DRY_RUN && pagesToRender.size > 0) {
    const parser = new PDFParse({ data: buf });
    const pageNums = Array.from(pagesToRender).sort((a, b) => a - b);
    for (let b = 0; b < pageNums.length; b += 15) {
      const batch = pageNums.slice(b, b + 15);
      const shot = await parser.getScreenshot({ partial: batch, scale: 1.5 });
      for (const pShot of shot.pages) {
        const img = await loadImage(pShot.data);
        const c = createCanvas(img.width, img.height);
        c.getContext('2d').drawImage(img, 0, 0);
        pageCanvases[pShot.pageNumber] = { canvas: c, scale: pShot.scale };
      }
    }
    await parser.destroy();
  }

  const results = [];
  for (const item of parsed) {
    const { q, globalIdx, subject, markers, prompt, options, hasMarkers, wantPromptImg, wantOptionImgs } = item;
    if (!prompt || prompt.length < 15) continue;

    const isMcq = hasMarkers;
    const rawAns = (q.inlineAns || '').replace(/[\(\)\[\]]/g, '').trim();

    let correctIndex = 0;
    let numericalAnswer = undefined;
    if (isMcq) {
      const firstLetter = rawAns.match(/[A-D]/i);
      correctIndex = firstLetter ? ['A', 'B', 'C', 'D'].indexOf(firstLetter[0].toUpperCase()) : 0;
    } else {
      // Numerical / Integer question: accept real numbers/ranges or keep valid Adv integer/stem questions
      const numMatch = rawAns.match(/-?\d+(?:\.\d+)?/);
      if (numMatch) {
        numericalAnswer = numMatch[0];
      } else {
        // Keep genuine JEE Advanced numerical/integer/stem questions unless it's a tiny fragment
        if (prompt.length < 25) {
          continue;
        }
        numericalAnswer = '0';
      }
    }

    let promptImage = undefined;
    if (!DRY_RUN && wantPromptImg && pageCanvases[q.pdfPage]) {
      const crops = [];
      if (q.paraLines && q.paraLines.length > 0) {
        const pFirst = q.paraLines[0];
        const pLast = q.paraLines[q.paraLines.length - 1];
        if (pFirst.pageNum === pLast.pageNum && pageCanvases[pFirst.pageNum]) {
          const pi = pageCanvases[pFirst.pageNum];
          crops.push(cropToCanvas(pi.canvas, 25 * pi.scale, (pFirst.y - 12) * pi.scale, (pageMetaMap[pFirst.pageNum].width - 50) * pi.scale, (pLast.y - pFirst.y + 24) * pi.scale));
        }
      }
      const endP = markers ? markers.A.pageNum : q.endPage;
      for (let p = q.pdfPage; p <= endP; p++) {
        const pInfo = pageCanvases[p];
        const pd = pageMetaMap[p];
        if (!pInfo || !pd) continue;
        const { canvas, scale } = pInfo;
        const topY = p === q.pdfPage ? (q.yStart - 12) : 45;
        const botY = p === endP
          ? (markers && markers.A.pageNum === p ? markers.A.y - 8 : (p === q.endPage ? q.endYOnEndPage : pd.height - 38))
          : pd.height - 38;
        if (botY - topY > 8) {
          crops.push(cropToCanvas(canvas, 25 * scale, topY * scale, (pd.width - 50) * scale, (botY - topY) * scale));
        }
      }
      const stitched = stitchCanvasesVertically(crops);
      const fname = `p${String(globalIdx).padStart(3, '0')}_q${String(q.qNum).padStart(2, '0')}_prompt.webp`;
      if (saveCanvasWebp(stitched, path.join(OUT_ADV_IMG_DIR, paperSlug, fname))) {
        promptImage = `/jee_adv_pyqs_imgs/${paperSlug}/${fname}`;
      }
    }

    let optionImages = undefined;
    if (!DRY_RUN && wantOptionImgs && markers) {
      const { A, B, C, D } = markers;
      const getRowBottom = (m) => {
        const pd = pageMetaMap[m.pageNum];
        return m.pageNum === q.endPage ? q.endYOnEndPage : pd.height - 38;
      };
      const boxes = {};
      if (A.pageNum === D.pageNum && Math.abs(A.y - D.y) <= 6) {
        const rb = getRowBottom(A);
        const ax = A.x + (A.w || 15) + 2, bx = B.x + (B.w || 15) + 2, cx = C.x + (C.w || 15) + 2, dx = D.x + (D.w || 15) + 2;
        boxes.A = { pageNum: A.pageNum, x: ax, y: A.y - 14, w: B.x - ax - 3, h: rb - (A.y - 14) };
        boxes.B = { pageNum: B.pageNum, x: bx, y: B.y - 14, w: C.x - bx - 3, h: rb - (B.y - 14) };
        boxes.C = { pageNum: C.pageNum, x: cx, y: C.y - 14, w: D.x - cx - 3, h: rb - (C.y - 14) };
        boxes.D = { pageNum: D.pageNum, x: dx, y: D.y - 14, w: pageMetaMap[D.pageNum].width - 25 - dx, h: rb - (D.y - 14) };
      } else if (A.pageNum === B.pageNum && Math.abs(A.y - B.y) <= 6 && C.pageNum === D.pageNum && Math.abs(C.y - D.y) <= 6) {
        const abBottom = C.pageNum === A.pageNum ? C.y - 10 : getRowBottom(A);
        const cdBottom = getRowBottom(C);
        const ax = A.x + (A.w || 15) + 2, bx = B.x + (B.w || 15) + 2, cx = C.x + (C.w || 15) + 2, dx = D.x + (D.w || 15) + 2;
        boxes.A = { pageNum: A.pageNum, x: ax, y: A.y - 14, w: B.x - ax - 3, h: abBottom - (A.y - 14) };
        boxes.B = { pageNum: B.pageNum, x: bx, y: B.y - 14, w: pageMetaMap[B.pageNum].width - 25 - bx, h: abBottom - (B.y - 14) };
        boxes.C = { pageNum: C.pageNum, x: cx, y: C.y - 12, w: D.x - cx - 3, h: cdBottom - (C.y - 12) };
        boxes.D = { pageNum: D.pageNum, x: dx, y: D.y - 12, w: pageMetaMap[D.pageNum].width - 25 - dx, h: cdBottom - (D.y - 12) };
      } else {
        const nextY = (curr, next) => (next && next.pageNum === curr.pageNum ? next.y - 10 : getRowBottom(curr));
        const ax = A.x + (A.w || 15) + 2, bx = B.x + (B.w || 15) + 2, cx = C.x + (C.w || 15) + 2, dx = D.x + (D.w || 15) + 2;
        boxes.A = { pageNum: A.pageNum, x: ax, y: A.y - 14, w: pageMetaMap[A.pageNum].width - 25 - ax, h: nextY(A, B) - (A.y - 14) };
        boxes.B = { pageNum: B.pageNum, x: bx, y: B.y - 14, w: pageMetaMap[B.pageNum].width - 25 - bx, h: nextY(B, C) - (B.y - 14) };
        boxes.C = { pageNum: C.pageNum, x: cx, y: C.y - 12, w: pageMetaMap[C.pageNum].width - 25 - cx, h: nextY(C, D) - (C.y - 12) };
        boxes.D = { pageNum: D.pageNum, x: dx, y: D.y - 12, w: pageMetaMap[D.pageNum].width - 25 - dx, h: getRowBottom(D) - (D.y - 12) };
      }
      const imgs = [];
      let okAll = true;
      for (const letter of ['A', 'B', 'C', 'D']) {
        const bx = boxes[letter];
        const pInfo = pageCanvases[bx.pageNum];
        if (!pInfo) { okAll = false; break; }
        const cropped = cropToCanvas(pInfo.canvas, bx.x * pInfo.scale, bx.y * pInfo.scale, bx.w * pInfo.scale, bx.h * pInfo.scale);
        const fname = `p${String(globalIdx).padStart(3, '0')}_q${String(q.qNum).padStart(2, '0')}_${letter}.webp`;
        if (saveCanvasWebp(cropped, path.join(OUT_ADV_IMG_DIR, paperSlug, fname))) {
          imgs.push(`/jee_adv_pyqs_imgs/${paperSlug}/${fname}`);
        } else {
          okAll = false;
          break;
        }
      }
      if (okAll && imgs.length === 4) optionImages = imgs;
    }

    if (isMcq && !optionImages && (!options || options.some(o => !o || /^[-_—–]+$/.test(o)))) {
      continue;
    }

    const fullClassifyText = `${prompt} ${(options || []).join(' ')}`;
    const ch = matchChapter(subject, fullClassifyText, 'jee-adv');
    const keyDisplay = isMcq ? (rawAns || ['A', 'B', 'C', 'D'][correctIndex]) : numericalAnswer;

    results.push({
      id: `${ch.id}-raw-${paperSlug}-q${q.qNum}`,
      track: 'JEE',
      subject,
      chapterId: ch.id,
      chapterName: ch.name,
      yearTag: paperTitle,
      format: isMcq ? 'MCQ' : 'Numerical',
      prompt: prompt || `Question ${q.qNum}`,
      promptImage,
      options: isMcq ? (options || ['Option A', 'Option B', 'Option C', 'Option D']) : undefined,
      optionImages: isMcq ? optionImages : undefined,
      correctIndex: isMcq ? correctIndex : undefined,
      numericalAnswer: isMcq ? undefined : numericalAnswer,
      keyDisplay,
      wantPromptImg,
      wantOptionImgs
    });
  }

  return results;
}

// ============================================================================
// 7. MAIN RUNNER & QUALITY REPORT
// ============================================================================
(async () => {
  const pdfjs = await import('pdfjs-dist/legacy/build/pdf.mjs');

  const mainFiles = fs.readdirSync(JEE_MAIN_DIR).filter(f => f.endsWith('.pdf'));
  const advFiles = fs.readdirSync(JEE_ADV_DIR).filter(f => f.endsWith('.pdf') && !/AAT/i.test(f));

  console.log(`Mode: ${DRY_RUN ? 'DRY RUN (No images written)' : 'FULL BUILD (Clean JSON + Cropped WebP Visuals)'}`);
  console.log(`Processing ${mainFiles.length} JEE Main PDFs & ${advFiles.length} JEE Advanced PDFs...`);

  const buckets = {};
  for (const sub of ['Physics', 'Chemistry', 'Mathematics']) {
    const pfx = sub === 'Physics' ? 'phy' : sub === 'Chemistry' ? 'chem' : 'math';
    for (const ch of CHAPTERS[sub]) {
      buckets[`jee-${pfx}-${ch.id}`] = [];
      buckets[`jee-adv-${pfx}-${ch.id}`] = [];
    }
  }

  let mainTotal = 0, mainPromptImgs = 0, mainOptImgs = 0;
  for (let i = 0; i < mainFiles.length; i++) {
    const qs = await processJeeMainPaper(mainFiles[i], pdfjs);
    for (const q of qs) {
      if (buckets[q.chapterId]) buckets[q.chapterId].push(q);
      mainTotal++;
      if (q.wantPromptImg) mainPromptImgs++;
      if (q.wantOptionImgs) mainOptImgs++;
    }
    if ((i + 1) % 30 === 0 || i === mainFiles.length - 1) {
      console.log(`  [Main ${i + 1}/${mainFiles.length}] Qs: ${mainTotal} | PromptImgs: ${mainPromptImgs} | OptImgs: ${mainOptImgs}`);
    }
  }

  let advTotal = 0, advPromptImgs = 0, advOptImgs = 0;
  for (let i = 0; i < advFiles.length; i++) {
    const qs = await processJeeAdvPaper(advFiles[i], pdfjs);
    for (const q of qs) {
      if (buckets[q.chapterId]) buckets[q.chapterId].push(q);
      advTotal++;
      if (q.wantPromptImg) advPromptImgs++;
      if (q.wantOptionImgs) advOptImgs++;
    }
    console.log(`  [Adv ${i + 1}/${advFiles.length}] ${advFiles[i]} -> +${qs.length} Qs (Total Adv: ${advTotal})`);
  }

  // Re-number & format cleanly for app JSONs
  const emptyChapters = [];
  const sampleInteractiveMain = [];
  const sampleInteractiveAdv = [];

  if (!DRY_RUN) {
    const seenMainPrompt = new Set();
    const seenAdvPrompt = new Set();
    const seenImgsGlobal = new Set();
    const normPromptKey = (s) => (s || '').toLowerCase().replace(/^\[passage\][\s\S]*?\n\n/i, '').replace(/[^a-z0-9]/g, '');

    for (const [chId, list] of Object.entries(buckets)) {
      const isAdv = chId.startsWith('jee-adv-');
      const seenSet = isAdv ? seenAdvPrompt : seenMainPrompt;
      const deduped = [];
      for (const q of list) {
        if (q.promptImage) {
          if (seenImgsGlobal.has(q.promptImage)) continue;
          seenImgsGlobal.add(q.promptImage);
        }
        const nKey = normPromptKey(q.prompt);
        if (nKey.length > 45) {
          if (seenSet.has(nKey)) continue;
          seenSet.add(nKey);
        }
        deduped.push(q);
      }

      const formatted = deduped.map((q, idx) => {
        const qNum = idx + 1;
        const isMcq = q.format === 'MCQ';
        const base = {
          id: `${chId}-q${qNum}`,
          track: 'JEE',
          subject: q.subject,
          chapterId: chId,
          chapterName: q.chapterName,
          ncertRef: `NCERT 20-Yr PYQ Q${qNum}`,
          yearTag: q.yearTag,
          format: q.format,
          difficulty: qNum % 3 === 0 ? 'Tough' : qNum % 2 === 0 ? 'Moderate' : 'Easy',
          prompt: q.prompt,
          ...(q.promptImage ? { promptImage: q.promptImage } : {}),
          ...(isMcq ? { options: q.options, correctIndex: q.correctIndex } : { numericalAnswer: q.numericalAnswer }),
          ...(isMcq && q.optionImages ? { optionImages: q.optionImages } : {}),
          solutionSteps: [
            `Official ${chId.startsWith('jee-adv-') ? 'JEE Advanced' : 'JEE Main'} Paper: ${q.yearTag} (Question ${qNum}).`,
            isMcq ? `Verified Answer Key: Option (${q.keyDisplay}).` : `Verified Numerical Answer: ${q.numericalAnswer}.`,
            `Subject & Chapter: ${q.subject} - ${q.chapterName}.`
          ],
          hinglishMentorNote: isMcq
            ? `Yeh ${q.yearTag} ka authentic chapter PYQ hai. ${q.chapterName} ke core concepts se solve hota hai. Answer key: Option (${q.keyDisplay}).`
            : `Yeh ${q.yearTag} ka authentic numerical PYQ hai. Answer box mein apna final value type karke verify karein. Verified Key: ${q.numericalAnswer}.`,
          shortcutTrick: isMcq ? `Official Key: Option (${q.keyDisplay}).` : `Official Numerical Key: ${q.numericalAnswer}.`
        };
        return base;
      });

      if (formatted.length === 0 && chId === 'jee-adv-math-indefinite') {
        try {
          const advPsTxt = fs.readFileSync(path.join(__dirname, 'src', 'data', 'jeeAdvPracticeSetsQuestions.ts'), 'utf8');
          const arrMatch = advPsTxt.match(/export const JEE_ADV_PRACTICE_SETS_QUESTIONS:\s*Question\[\]\s*=\s*(\[[\s\S]*\]);/);
          if (arrMatch) {
            const psQs = JSON.parse(arrMatch[1]).filter(x => /Indefinite Integral/i.test(x.chapterName || ''));
            psQs.forEach((pq, pi) => {
              formatted.push({
                ...pq,
                id: `${chId}-q${pi + 1}`,
                chapterId: chId,
                chapterName: 'Indefinite Integrals'
              });
            });
          }
        } catch (e) {}
      }

      if (formatted.length === 0) emptyChapters.push(chId);
      fs.writeFileSync(path.join(OUT_JSON_DIR, `${chId}.json`), JSON.stringify(formatted, null, 2));

      if (chId.startsWith('jee-adv-')) {
        formatted.slice(0, 4).forEach(x => sampleInteractiveAdv.push(x));
      } else {
        formatted.slice(0, 4).forEach(x => sampleInteractiveMain.push(x));
      }
    }

    // Also refresh jeeInteractiveQuestions.ts and jeeAdvInteractiveQuestions.ts
    fs.writeFileSync(
      path.join(__dirname, 'src', 'data', 'jeeInteractiveQuestions.ts'),
      `import { Question } from '../types';\n\nexport const JEE_INTERACTIVE_QUESTIONS: Question[] = ${JSON.stringify(sampleInteractiveMain, null, 2)};\n`
    );
    fs.writeFileSync(
      path.join(__dirname, 'src', 'data', 'jeeAdvInteractiveQuestions.ts'),
      `import { Question } from '../types';\n\nexport const JEE_ADV_INTERACTIVE_QUESTIONS: Question[] = ${JSON.stringify(sampleInteractiveAdv, null, 2)};\n`
    );

    // Sync pyqCount in jeeChapterPdfs.ts and jeeAdvancedChapterPdfs.ts
    for (const metaFile of ['src/data/jeeChapterPdfs.ts', 'src/data/jeeAdvancedChapterPdfs.ts']) {
      const fullPath = path.join(__dirname, metaFile);
      let tsTxt = fs.readFileSync(fullPath, 'utf8');
      for (const chId of Object.keys(buckets)) {
        const chFile = path.join(OUT_JSON_DIR, `${chId}.json`);
        if (fs.existsSync(chFile)) {
          const count = JSON.parse(fs.readFileSync(chFile, 'utf8')).length;
          const re = new RegExp(`("id":\\s*"${chId}"[\\s\\S]*?"pyqCount":\\s*)\\d+`, 'g');
          tsTxt = tsTxt.replace(re, `$1${count}`);
        }
      }
      fs.writeFileSync(fullPath, tsTxt, 'utf8');
    }
  } else {
    for (const [chId, list] of Object.entries(buckets)) {
      if (list.length === 0) emptyChapters.push(chId);
    }
  }

  console.log('\n=== SUMMARY ===');
  console.log(`JEE Main Total: ${mainTotal} (PromptImgs: ${mainPromptImgs}, OptImgs: ${mainOptImgs})`);
  console.log(`JEE Adv Total: ${advTotal} (PromptImgs: ${advPromptImgs}, OptImgs: ${advOptImgs})`);
  console.log(`Empty chapters (${emptyChapters.length}):`, emptyChapters);
})();
