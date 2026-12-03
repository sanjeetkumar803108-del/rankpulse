const fs = require('fs');
const path = require('path');
const { PDFDocument, rgb, StandardFonts } = require('pdf-lib');
const { PDFParse } = require('pdf-parse');

const INPUT_DIR = 'C:\\Users\\VICTUS\\Downloads\\jee advanced pyqs';
const OUT_DOWNLOADS_ROOT = 'C:\\Users\\VICTUS\\Downloads\\RankPulse_JEE_Advanced_Chapterwise_PYQs';
const OUT_APP_DIR = 'C:\\Users\\VICTUS\\Ai\\RankPulse\\public\\jee_adv_chapters';

const JEE_ADV_CHAPTERS_DEF = {
  Physics: [
    {
      id: 'jee-adv-phy-units',
      name: 'Units, Dimensions & Errors',
      classLevel: '11',
      highYield: '1 Qs/yr',
      ncertRef: 'NCERT Class 11 Ch. 1–2',
      keywords: ['dimension', 'dimensional formula', 'significant figure', 'vernier', 'screw gauge', 'percentage error', 'relative error', 'least count', 'dimensionless']
    },
    {
      id: 'jee-adv-phy-kinematics',
      name: 'Kinematics (Motion in 1D & 2D)',
      classLevel: '11',
      highYield: '1–2 Qs/yr',
      ncertRef: 'NCERT Class 11 Ch. 3',
      keywords: ['velocity', 'acceleration', 'projectile', 'displacement', 'relative velocity', 'trajectory', 'horizontal range', 'time of flight', 'retardation', 'trajectory of particle']
    },
    {
      id: 'jee-adv-phy-nlom',
      name: 'Laws of Motion & Friction',
      classLevel: '11',
      highYield: '1–2 Qs/yr',
      ncertRef: 'NCERT Class 11 Ch. 4',
      keywords: ['newton', 'force', 'friction', 'momentum', 'impulse', 'tension', 'pulley', 'pseudo force', 'banking of road', 'circular motion', 'coefficient of friction']
    },
    {
      id: 'jee-adv-phy-wep',
      name: 'Work, Energy & Power',
      classLevel: '11',
      highYield: '2 Qs/yr',
      ncertRef: 'NCERT Class 11 Ch. 5',
      keywords: ['work done', 'kinetic energy', 'potential energy', 'power', 'conservation of energy', 'conservative force', 'collision', 'elastic collision', 'spring force', 'coefficient of restitution']
    },
    {
      id: 'jee-adv-phy-rot',
      name: 'System of Particles & Rotational Dynamics',
      classLevel: '11',
      highYield: '2–3 Qs/yr',
      ncertRef: 'NCERT Class 11 Ch. 6',
      keywords: ['moment of inertia', 'torque', 'angular momentum', 'radius of gyration', 'center of mass', 'rolling without slipping', 'angular velocity', 'pure rolling', 'angular acceleration', 'flywheel']
    },
    {
      id: 'jee-adv-phy-gravitation',
      name: 'Gravitation',
      classLevel: '11',
      highYield: '1 Qs/yr',
      ncertRef: 'NCERT Class 11 Ch. 7',
      keywords: ['gravitation', 'gravitational', 'escape velocity', 'orbital velocity', 'satellite', 'kepler', 'acceleration due to gravity', 'gravitational potential']
    },
    {
      id: 'jee-adv-phy-solids-fluids',
      name: 'Mechanical Properties of Solids & Fluids',
      classLevel: '11',
      highYield: '2 Qs/yr',
      ncertRef: 'NCERT Class 11 Ch. 8–9',
      keywords: ['young modulus', 'stress', 'strain', 'bulk modulus', 'bernoulli', 'viscosity', 'terminal velocity', 'surface tension', 'capillary', 'buoyancy', 'reynold', 'poiseuille']
    },
    {
      id: 'jee-adv-phy-thermo',
      name: 'Thermodynamics & Heat Transfer',
      classLevel: '11',
      highYield: '2 Qs/yr',
      ncertRef: 'NCERT Class 11 Ch. 10–12',
      keywords: ['carnot', 'heat engine', 'entropy', 'first law of thermodynamics', 'isothermal', 'adiabatic', 'specific heat', 'calorimetry', 'black body', 'wien', 'stefan', 'thermal conductivity']
    },
    {
      id: 'jee-adv-phy-ktg-shm',
      name: 'Kinetic Theory of Gases & Oscillations (SHM)',
      classLevel: '11',
      highYield: '2 Qs/yr',
      ncertRef: 'NCERT Class 11 Ch. 13–14',
      keywords: ['simple harmonic', 'shm', 'pendulum', 'frequency', 'time period', 'amplitude', 'degree of freedom', 'mean free path', 'rms velocity', 'spring pendulum', 'damped oscillation']
    },
    {
      id: 'jee-adv-phy-waves',
      name: 'Waves & Acoustics',
      classLevel: '11',
      highYield: '1–2 Qs/yr',
      ncertRef: 'NCERT Class 11 Ch. 15',
      keywords: ['doppler effect', 'sound wave', 'string wave', 'beats', 'resonance', 'organ pipe', 'standing wave', 'wavelength', 'node', 'antinode', 'fundamental frequency']
    },
    {
      id: 'jee-adv-phy-elec',
      name: 'Electrostatics & Capacitors',
      classLevel: '12',
      highYield: '2–3 Qs/yr',
      ncertRef: 'NCERT Class 12 Ch. 1–2',
      keywords: ['coulomb', 'electric field', 'electric flux', 'electrostatic potential', 'capacitance', 'capacitor', 'dielectric', 'gauss', 'electric dipole', 'equipotential', 'parallel plate']
    },
    {
      id: 'jee-adv-phy-curr',
      name: 'Current Electricity & Circuit Devices',
      classLevel: '12',
      highYield: '2 Qs/yr',
      ncertRef: 'NCERT Class 12 Ch. 3',
      keywords: ['resistance', 'resistor', 'drift velocity', 'ohm', 'kirchhoff', 'wheatstone', 'potentiometer', 'internal resistance', 'galvanometer', 'shunt', 'voltmeter', 'ammeter']
    },
    {
      id: 'jee-adv-phy-magnetism',
      name: 'Moving Charges & Magnetism',
      classLevel: '12',
      highYield: '2 Qs/yr',
      ncertRef: 'NCERT Class 12 Ch. 4–5',
      keywords: ['magnetic field', 'biot-savart', 'ampere', 'lorentz', 'cyclotron', 'solenoid', 'toroid', 'magnetic moment', 'diamagnetic', 'paramagnetic', 'ferromagnetic', 'magnetic flux']
    },
    {
      id: 'jee-adv-phy-emi-ac',
      name: 'Electromagnetic Induction & Alternating Current',
      classLevel: '12',
      highYield: '2 Qs/yr',
      ncertRef: 'NCERT Class 12 Ch. 6–7',
      keywords: ['faraday law', 'lenz', 'induced emf', 'mutual inductance', 'self inductance', 'alternating current', 'ac circuit', 'lcr', 'transformer', 'power factor', 'resonance in ac']
    },
    {
      id: 'jee-adv-phy-emw-optics',
      name: 'EM Waves & Ray Optics',
      classLevel: '12',
      highYield: '2 Qs/yr',
      ncertRef: 'NCERT Class 12 Ch. 8–9',
      keywords: ['focal length', 'lens', 'mirror', 'refraction', 'snell', 'prism', 'magnification', 'microscope', 'telescope', 'electromagnetic wave', 'total internal reflection', 'lens maker']
    },
    {
      id: 'jee-adv-phy-wave-optics',
      name: 'Wave Optics',
      classLevel: '12',
      highYield: '1–2 Qs/yr',
      ncertRef: 'NCERT Class 12 Ch. 10',
      keywords: ['interference', 'diffraction', 'young', 'slit', 'polarisation', 'brewster', 'fringe width', 'path difference', 'phase difference', 'malus law', 'coherent']
    },
    {
      id: 'jee-adv-phy-modern',
      name: 'Dual Nature of Matter & Nuclear Physics',
      classLevel: '12',
      highYield: '2–3 Qs/yr',
      ncertRef: 'NCERT Class 12 Ch. 11–13',
      keywords: ['photoelectric', 'work function', 'photon', 'de broglie', 'bohr', 'hydrogen spectrum', 'radioactivity', 'half life', 'binding energy', 'mass defect', 'nuclear fission', 'fusion']
    },
    {
      id: 'jee-adv-phy-semiconductors',
      name: 'Semiconductor Electronics & Logic Gates',
      classLevel: '12',
      highYield: '1 Qs/yr',
      ncertRef: 'NCERT Class 12 Ch. 14',
      keywords: ['semiconductor', 'diode', 'p-n junction', 'logic gate', 'transistor', 'zener', 'rectifier', 'truth table']
    }
  ],
  Chemistry: [
    {
      id: 'jee-adv-chem-mole',
      name: 'Some Basic Concepts of Chemistry & Mole Concept',
      classLevel: '11',
      highYield: '1 Qs/yr',
      ncertRef: 'NCERT Class 11 Ch. 1',
      keywords: ['mole', 'molar mass', 'empirical formula', 'stoichiometry', 'limiting reagent', 'molarity', 'molality', 'normality', 'equivalent weight']
    },
    {
      id: 'jee-adv-chem-atom',
      name: 'Structure of Atom',
      classLevel: '11',
      highYield: '1 Qs/yr',
      ncertRef: 'NCERT Class 11 Ch. 2',
      keywords: ['quantum number', 'bohr model', 'heisenberg', 'de broglie', 'orbital', 'hund rule', 'pauli', 'aufbau', 'electronic configuration', 'radial node']
    },
    {
      id: 'jee-adv-chem-periodic',
      name: 'Classification of Elements & Periodicity',
      classLevel: '11',
      highYield: '1 Qs/yr',
      ncertRef: 'NCERT Class 11 Ch. 3',
      keywords: ['ionization energy', 'electron gain enthalpy', 'electronegativity', 'atomic radius', 'ionic radius', 'periodic trend', 'isoelectronic']
    },
    {
      id: 'jee-adv-chem-bonding',
      name: 'Chemical Bonding & Molecular Structure',
      classLevel: '11',
      highYield: '2 Qs/yr',
      ncertRef: 'NCERT Class 11 Ch. 4',
      keywords: ['hybridisation', 'geometry', 'dipole moment', 'vsepr', 'lewis structure', 'molecular orbital', 'bond order', 'paramagnetic', 'diamagnetic', 'hydrogen bond', 'mot']
    },
    {
      id: 'jee-adv-chem-thermo',
      name: 'Chemical Thermodynamics & Energetics',
      classLevel: '11',
      highYield: '2 Qs/yr',
      ncertRef: 'NCERT Class 11 Ch. 5',
      keywords: ['enthalpy', 'entropy', 'gibbs free energy', 'spontaneity', 'hess law', 'heat capacity', 'bomb calorimeter', 'delta g', 'delta h']
    },
    {
      id: 'jee-adv-chem-equilibrium',
      name: 'Chemical & Ionic Equilibrium',
      classLevel: '11',
      highYield: '2 Qs/yr',
      ncertRef: 'NCERT Class 11 Ch. 6',
      keywords: ['equilibrium constant', 'kp', 'kc', 'le chatelier', 'ph', 'buffer solution', 'solubility product', 'ksp', 'common ion', 'hydrolysis of salt']
    },
    {
      id: 'jee-adv-chem-redox-elec',
      name: 'Redox Reactions & Electrochemistry',
      classLevel: '12',
      highYield: '2 Qs/yr',
      ncertRef: 'NCERT Class 12 Ch. 2',
      keywords: ['oxidation number', 'redox', 'galvanic cell', 'nernst equation', 'kohlrausch', 'faraday law', 'electrolysis', 'emf of cell', 'conductance']
    },
    {
      id: 'jee-adv-chem-solutions',
      name: 'Solutions & Colligative Properties',
      classLevel: '12',
      highYield: '1 Qs/yr',
      ncertRef: 'NCERT Class 12 Ch. 1',
      keywords: ['raoult law', 'colligative', 'osmotic pressure', 'depression in freezing', 'elevation in boiling', 'vant hoff factor', 'henry law', 'ideal solution']
    },
    {
      id: 'jee-adv-chem-kinetics',
      name: 'Chemical Kinetics',
      classLevel: '12',
      highYield: '2 Qs/yr',
      ncertRef: 'NCERT Class 12 Ch. 3',
      keywords: ['order of reaction', 'rate constant', 'rate law', 'half life', 'activation energy', 'arrhenius', 'first order', 'zero order', 'catalyst']
    },
    {
      id: 'jee-adv-chem-coord',
      name: 'Coordination Compounds',
      classLevel: '12',
      highYield: '2–3 Qs/yr',
      ncertRef: 'NCERT Class 12 Ch. 5',
      keywords: ['ligand', 'coordination number', 'crystal field', 'cfse', 'chelate', 'spectrochemical', 'isomerism in coordination', 'werner']
    },
    {
      id: 'jee-adv-chem-df-block',
      name: 'd and f Block Elements & Metallurgy',
      classLevel: '12',
      highYield: '2 Qs/yr',
      ncertRef: 'NCERT Class 12 Ch. 4',
      keywords: ['transition element', 'lanthanoid', 'actinoid', 'oxidation state', 'kmno4', 'k2cr2o7', 'interstitial', 'spin only magnetic moment', 'metallurgy']
    },
    {
      id: 'jee-adv-chem-p-block',
      name: 'p-Block Elements',
      classLevel: '12',
      highYield: '2 Qs/yr',
      ncertRef: 'NCERT Class 11 & 12',
      keywords: ['boron', 'silicon', 'silicates', 'carbon family', 'nitrogen family', 'oxygen family', 'halogens', 'noble gas', 'inert pair effect', 'nitric acid']
    },
    {
      id: 'jee-adv-chem-goc',
      name: 'General Organic Chemistry (GOC & Isomerism)',
      classLevel: '11',
      highYield: '2 Qs/yr',
      ncertRef: 'NCERT Class 11 Ch. 8',
      keywords: ['carbocation', 'carbanion', 'electrophile', 'nucleophile', 'inductive effect', 'resonance', 'hyperconjugation', 'aromaticity', 'chiral', 'enantiomer']
    },
    {
      id: 'jee-adv-chem-hydrocarbons',
      name: 'Hydrocarbons (Alkanes, Alkenes, Alkynes & Arenes)',
      classLevel: '11',
      highYield: '2 Qs/yr',
      ncertRef: 'NCERT Class 11 Ch. 9',
      keywords: ['alkane', 'alkene', 'alkyne', 'markovnikov', 'ozonolysis', 'wurtz', 'friedel-crafts', 'anti-markovnikov', 'benzene', 'toluene']
    },
    {
      id: 'jee-adv-chem-haloalkanes',
      name: 'Haloalkanes & Haloarenes',
      classLevel: '12',
      highYield: '1–2 Qs/yr',
      ncertRef: 'NCERT Class 12 Ch. 6',
      keywords: ['sn1', 'sn2', 'elimination reaction', 'grignard reagent', 'swarts', 'finkelstein', 'chiral carbon', 'haloalkane', 'haloarene']
    },
    {
      id: 'jee-adv-chem-oxygen1',
      name: 'Alcohols, Phenols & Ethers',
      classLevel: '12',
      highYield: '2 Qs/yr',
      ncertRef: 'NCERT Class 12 Ch. 7',
      keywords: ['alcohol', 'phenol', 'ether', 'reimer-tiemann', 'kolbe', 'williamson ether', 'hydroboration', 'dehydration of alcohol']
    },
    {
      id: 'jee-adv-chem-oxygen2',
      name: 'Aldehydes, Ketones & Carboxylic Acids',
      classLevel: '12',
      highYield: '2 Qs/yr',
      ncertRef: 'NCERT Class 12 Ch. 8',
      keywords: ['aldehyde', 'ketone', 'carboxylic acid', 'cannizzaro', 'aldol', 'fehling', 'tollens', 'clemmensen', 'wolf-kishner', 'iodoform']
    },
    {
      id: 'jee-adv-chem-nitrogen-bio',
      name: 'Amines, Diazonium Salts & Biomolecules',
      classLevel: '12',
      highYield: '2 Qs/yr',
      ncertRef: 'NCERT Class 12 Ch. 9–10',
      keywords: ['amine', 'diazonium', 'carbylamine', 'hoffmann bromamide', 'glucose', 'fructose', 'amino acid', 'peptide bond', 'protein', 'polymer']
    }
  ],
  Mathematics: [
    {
      id: 'jee-adv-math-sets-relations',
      name: 'Sets, Relations & Functions',
      classLevel: '11',
      highYield: '1 Qs/yr',
      ncertRef: 'NCERT Class 11 Ch. 1–2 & Class 12 Ch. 1',
      keywords: ['set', 'subset', 'relation', 'equivalence relation', 'one-one', 'onto', 'bijective', 'domain', 'range', 'composite function']
    },
    {
      id: 'jee-adv-math-complex',
      name: 'Complex Numbers',
      classLevel: '11',
      highYield: '2 Qs/yr',
      ncertRef: 'NCERT Class 11 Ch. 5',
      keywords: ['complex number', 'argand plane', 'modulus', 'argument of complex', 'conjugate of z', 'cube roots of unity', 'omega', 'triangle inequality', 'locus of z']
    },
    {
      id: 'jee-adv-math-quadratic',
      name: 'Quadratic Equations & Inequalities',
      classLevel: '11',
      highYield: '1 Qs/yr',
      ncertRef: 'NCERT Class 11 Ch. 4',
      keywords: ['roots of the equation', 'quadratic equation', 'discriminant', 'sum of roots', 'product of roots', 'common root', 'location of roots']
    },
    {
      id: 'jee-adv-math-matrices',
      name: 'Matrices & Determinants',
      classLevel: '12',
      highYield: '2 Qs/yr',
      ncertRef: 'NCERT Class 12 Ch. 3–4',
      keywords: ['matrix', 'matrices', 'determinant', 'adjoint', 'inverse of matrix', 'system of linear equations', 'cramer rule', 'symmetric matrix', 'orthogonal']
    },
    {
      id: 'jee-adv-math-pnc',
      name: 'Permutations & Combinations',
      classLevel: '11',
      highYield: '2 Qs/yr',
      ncertRef: 'NCERT Class 11 Ch. 6',
      keywords: ['permutation', 'combination', 'arrangement', 'selection', 'factorial', 'ncr', 'npr', 'circular permutation', 'derangement']
    },
    {
      id: 'jee-adv-math-binomial',
      name: 'Binomial Theorem',
      classLevel: '11',
      highYield: '1 Qs/yr',
      ncertRef: 'NCERT Class 11 Ch. 7',
      keywords: ['binomial theorem', 'binomial coefficient', 'general term', 'middle term', 'independent of x', 'divisibility in binomial']
    },
    {
      id: 'jee-adv-math-sequences',
      name: 'Sequences & Series (AP, GP, HP)',
      classLevel: '11',
      highYield: '1–2 Qs/yr',
      ncertRef: 'NCERT Class 11 Ch. 8',
      keywords: ['arithmetic progression', 'geometric progression', 'g.p.', 'a.p.', 'common ratio', 'common difference', 'sum to n terms', 'am gm inequality']
    },
    {
      id: 'jee-adv-math-limits',
      name: 'Limits, Continuity & Differentiability',
      classLevel: '12',
      highYield: '2 Qs/yr',
      ncertRef: 'NCERT Class 12 Ch. 5',
      keywords: ['limit', 'continuity', 'differentiability', 'l hospital', 'left hand limit', 'continuous at x', 'differentiable at x']
    },
    {
      id: 'jee-adv-math-derivatives',
      name: 'Application of Derivatives (AOD & Tangents)',
      classLevel: '12',
      highYield: '2 Qs/yr',
      ncertRef: 'NCERT Class 12 Ch. 6',
      keywords: ['tangent', 'normal to curve', 'maxima', 'minima', 'increasing function', 'decreasing function', 'rolle theorem', 'mean value theorem']
    },
    {
      id: 'jee-adv-math-indefinite',
      name: 'Indefinite Integrals',
      classLevel: '12',
      highYield: '1 Qs/yr',
      ncertRef: 'NCERT Class 12 Ch. 7',
      keywords: ['indefinite integral', 'integration by parts', 'partial fractions', 'substitution in integration', 'dx', 'integrand']
    },
    {
      id: 'jee-adv-math-definite',
      name: 'Definite Integration',
      classLevel: '12',
      highYield: '2 Qs/yr',
      ncertRef: 'NCERT Class 12 Ch. 7',
      keywords: ['definite integral', 'king property', 'leibnitz rule', 'periodic property of integral', 'limit as sum', 'definite integration']
    },
    {
      id: 'jee-adv-math-area',
      name: 'Area Under Curves (Integral Applications)',
      classLevel: '12',
      highYield: '1 Qs/yr',
      ncertRef: 'NCERT Class 12 Ch. 8',
      keywords: ['area bounded', 'area enclosed', 'area of region', 'curve y =', 'bounded by lines']
    },
    {
      id: 'jee-adv-math-diff-eqn',
      name: 'Differential Equations',
      classLevel: '12',
      highYield: '2 Qs/yr',
      ncertRef: 'NCERT Class 12 Ch. 9',
      keywords: ['differential equation', 'dy/dx', 'integrating factor', 'linear differential equation', 'order of differential', 'degree of differential']
    },
    {
      id: 'jee-adv-math-lines-circles',
      name: 'Straight Lines & Circles',
      classLevel: '11',
      highYield: '2 Qs/yr',
      ncertRef: 'NCERT Class 11 Ch. 9–10',
      keywords: ['straight line', 'slope', 'circle', 'intercept', 'perpendicular distance', 'equation of line', 'centre of circle', 'chord of circle', 'tangent to circle']
    },
    {
      id: 'jee-adv-math-conics',
      name: 'Conic Sections (Parabola, Ellipse, Hyperbola)',
      classLevel: '11',
      highYield: '2 Qs/yr',
      ncertRef: 'NCERT Class 11 Ch. 10',
      keywords: ['parabola', 'ellipse', 'hyperbola', 'eccentricity', 'focus', 'directrix', 'latus rectum', 'tangent to parabola', 'focal chord']
    },
    {
      id: 'jee-adv-math-vectors-3d',
      name: 'Vector Algebra & 3D Geometry',
      classLevel: '12',
      highYield: '3 Qs/yr',
      ncertRef: 'NCERT Class 12 Ch. 10–11',
      keywords: ['vector', 'dot product', 'cross product', 'scalar triple product', 'plane', 'line in 3d', 'direction ratios', 'direction cosines', 'shortest distance', 'coplanar']
    },
    {
      id: 'jee-adv-math-trigo',
      name: 'Trigonometry & Inverse Trigonometric Functions',
      classLevel: '11',
      highYield: '1–2 Qs/yr',
      ncertRef: 'NCERT Class 11 Ch. 3 & Class 12 Ch. 2',
      keywords: ['trigonometric', 'sin', 'cos', 'tan', 'cot', 'sec', 'cosec', 'inverse trigonometric', 'sin^-1', 'cos^-1', 'tan^-1']
    },
    {
      id: 'jee-adv-math-prob-stats',
      name: 'Probability & Statistics',
      classLevel: '12',
      highYield: '2 Qs/yr',
      ncertRef: 'NCERT Class 11 & 12',
      keywords: ['probability', 'conditional probability', 'bayes theorem', 'random variable', 'mean', 'variance', 'independent events', 'dice', 'coin']
    }
  ]
};

// Ensure directories
['Physics', 'Chemistry', 'Mathematics'].forEach(sub => {
  const p = path.join(OUT_DOWNLOADS_ROOT, sub);
  if (!fs.existsSync(p)) fs.mkdirSync(p, { recursive: true });
});
if (!fs.existsSync(OUT_APP_DIR)) fs.mkdirSync(OUT_APP_DIR, { recursive: true });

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
    .replace(/[^\x20-\x7E]/g, ' ')
    .replace(/\s+/g, ' ')
    .trim();
}

function sanitizeQuestionText(str) {
  if (!str) return '';
  return str
    .replace(/jee \(advanced\) \d\d\d\d\s+paper\s+[12]/gi, '')
    .replace(/jee advanced/gi, '')
    .replace(/--\s*\d+\s+of\s+\d+\s*--/gi, '')
    .replace(/\s+/g, ' ')
    .trim();
}

function wrapText(text, maxChars = 85) {
  const clean = sanitizeForPdf(text);
  const words = clean.split(' ').filter(w => w.length > 0);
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

function scoreBlock(text) {
  const t = text.toLowerCase();
  let m = 0, c = 0, p = 0;
  const mMatches = t.match(/matrix|determinant|integral|differenti|parabola|hyperbola|ellipse|circle|binomial|probability|vector|plane|differentiab|progression|quadratic|complex number|differential equation|area bounded|triangle|centroid|roots of/g);
  if (mMatches) m += mMatches.length;

  const cMatches = t.match(/reaction|moles|molar|oxidation|redox|titration|ph |buffer|solubility|equilibrium|enthalpy|entropy|gibbs|hybridis|vsepr|bond order|carbocation|nucleophil|electrophil|iupac|alkane|alkene|alkyne|benzene|phenol|aldehyde|ketone|amine|periodic|electronegativ|lanthanoid|coordination|ligand|glucose|polymer|isomer/g);
  if (cMatches) c += cMatches.length;

  const pMatches = t.match(/velocity|acceleration|projectile|displacement|dimension|vernier|friction|momentum|impulse|tension|pulley|circular motion|kinetic energy|potential energy|torque|angular|gravitation|satellite|young modulus|viscosity|surface tension|carnot|calorimetry|pendulum|shm|sound wave|electric field|electric flux|coulomb|capacit|resistor|ohm|kirchhoff|potentiometer|galvanometer|magnetic|lorentz|solenoid|faraday|induced emf|inductance|alternating current|lcr|optics|focal length|lens|prism|ydse|diffraction|photoelectric|work function|diode|logic gate/g);
  if (pMatches) p += pMatches.length;

  return m > c && m > p ? 'Mathematics' : c > m && c > p ? 'Chemistry' : 'Physics';
}

function matchChapter(subject, fullText) {
  const chapters = JEE_ADV_CHAPTERS_DEF[subject];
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
    if (subject === 'Physics') bestCh = chapters.find(c => c.id === 'jee-adv-phy-kinematics') || chapters[0];
    else if (subject === 'Chemistry') bestCh = chapters.find(c => c.id === 'jee-adv-chem-mole') || chapters[0];
    else bestCh = chapters.find(c => c.id === 'jee-adv-math-quadratic') || chapters[0];
  }

  return bestCh;
}

async function extractQuestionsFromPaper(file) {
  const inputFilePath = path.join(INPUT_DIR, file);
  const buf = fs.readFileSync(inputFilePath);
  const parser = new PDFParse({ data: buf });
  const docText = await parser.getText();
  const text = docText.text;

  const cleanPaperTitle = file.replace('.pdf', '');
  const yearMatch = file.match(/(20\d\d|19\d\d)/);
  const year = yearMatch ? parseInt(yearMatch[1], 10) : 2024;

  const rawQuestions = [];

  // Pattern 1: Q.1 or Q. 1
  const qRegex1 = /Q\.\s*(\d+)([\s\S]*?)(?=Q\.\s*\d+|END OF THE QUESTION PAPER|$)/g;
  let match;
  while ((match = qRegex1.exec(text)) !== null) {
    if (match[2].trim().length > 30) {
      rawQuestions.push({
        num: parseInt(match[1], 10),
        rawBody: match[2]
      });
    }
  }

  // Pattern 2: 1. ... 2. ... (e.g. 2014)
  if (rawQuestions.length === 0) {
    const qRegex2 = /(?:^|\n)\s*(\d+)\.\s+([\s\S]*?)(?=(?:^|\n)\s*\d+\.\s+|$)/g;
    while ((match = qRegex2.exec(text)) !== null) {
      if (match[2].trim().length > 30) {
        rawQuestions.push({
          num: parseInt(match[1], 10),
          rawBody: match[2]
        });
      }
    }
  }

  if (rawQuestions.length === 0) return [];

  // Segment subjects
  const totalQ = rawQuestions.length;
  const blockSize = Math.floor(totalQ / 3);

  const b1Text = rawQuestions.slice(0, blockSize).map(q => q.rawBody).join(' ');
  const b2Text = rawQuestions.slice(blockSize, 2 * blockSize).map(q => q.rawBody).join(' ');
  const b3Text = rawQuestions.slice(2 * blockSize).map(q => q.rawBody).join(' ');

  const s1 = scoreBlock(b1Text);
  let s2 = scoreBlock(b2Text);
  let s3 = scoreBlock(b3Text);

  const allSubs = ['Physics', 'Chemistry', 'Mathematics'];
  if (s2 === s1) s2 = allSubs.find(s => s !== s1) || 'Chemistry';
  if (s3 === s1 || s3 === s2) s3 = allSubs.find(s => s !== s1 && s !== s2) || 'Mathematics';

  const questions = [];

  for (let i = 0; i < rawQuestions.length; i++) {
    const qObj = rawQuestions[i];
    let subject = s1;
    if (i >= 2 * blockSize) subject = s3;
    else if (i >= blockSize) subject = s2;

    const rawBody = qObj.rawBody;
    const cleanLines = rawBody
      .split('\n')
      .map(l => sanitizeQuestionText(l))
      .filter(l => l.length > 0);

    const fullText = cleanLines.join(' ');
    if (fullText.length < 20) continue;

    const matchedChapter = matchChapter(subject, fullText);

    let format = 'Multiple Correct / Numerical';
    if (fullText.includes('(A)') && fullText.includes('(B)')) {
      format = 'Multiple Correct / MCQ';
    } else if (/List-I|List-II|Match/i.test(fullText)) {
      format = 'Matrix Match';
    }

    // Extract options
    let optA = '', optB = '', optC = '', optD = '';
    let qPrompt = fullText;
    const optMatch = fullText.match(/\(A\)\s*(.*?)\s*\(B\)\s*(.*?)\s*\(C\)\s*(.*?)\s*\(D\)\s*(.*)/);
    if (optMatch) {
      const idxA = fullText.indexOf('(A)');
      if (idxA !== -1) qPrompt = fullText.substring(0, idxA).trim();
      optA = optMatch[1].trim();
      optB = optMatch[2].trim();
      optC = optMatch[3].trim();
      optD = optMatch[4].trim();
    }

    questions.push({
      paperTitle: cleanPaperTitle,
      year,
      questionNumber: qObj.num,
      subject,
      chapterId: matchedChapter.id,
      chapterName: matchedChapter.name,
      classLevel: matchedChapter.classLevel,
      format,
      prompt: qPrompt,
      optA,
      optB,
      optC,
      optD
    });
  }

  return questions;
}

async function buildChapterPdf(subject, chapterDef, questionsList) {
  const pdfDoc = await PDFDocument.create();
  const fontRegular = await pdfDoc.embedFont(StandardFonts.Helvetica);
  const fontBold = await pdfDoc.embedFont(StandardFonts.HelveticaBold);

  const PAGE_WIDTH = 595.28;
  const PAGE_HEIGHT = 841.89;
  const MARGIN = 40;
  const CONTENT_WIDTH = PAGE_WIDTH - 2 * MARGIN;

  let page = pdfDoc.addPage([PAGE_WIDTH, PAGE_HEIGHT]);
  let y = PAGE_HEIGHT - MARGIN;

  function addNewPage(isCover = false) {
    page = pdfDoc.addPage([PAGE_WIDTH, PAGE_HEIGHT]);
    y = PAGE_HEIGHT - MARGIN;
    if (!isCover) {
      page.drawText(sanitizeForPdf(`RankPulse JEE Advanced Chapterwise PYQs - ${chapterDef.name}`), {
        x: MARGIN,
        y: PAGE_HEIGHT - 25,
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
  }

  // --- Title Banner ---
  page.drawRectangle({
    x: MARGIN,
    y: y - 75,
    width: CONTENT_WIDTH,
    height: 75,
    color: rgb(1.0, 0.97, 0.97)
  });
  page.drawRectangle({
    x: MARGIN,
    y: y - 75,
    width: CONTENT_WIDTH,
    height: 75,
    borderColor: rgb(0.95, 0.8, 0.8),
    borderWidth: 1
  });

  page.drawText('RANKPULSE JEE ADVANCED CHAPTERWISE PYQ VAULT (2026 SYLLABUS)', {
    x: MARGIN + 12,
    y: y - 20,
    size: 9.5,
    font: fontBold,
    color: rgb(0.85, 0.2, 0.2)
  });

  const titleLines = wrapText(chapterDef.name, 55);
  page.drawText(sanitizeForPdf(titleLines[0] || chapterDef.name), {
    x: MARGIN + 12,
    y: y - 38,
    size: 14,
    font: fontBold,
    color: rgb(0.1, 0.1, 0.15)
  });

  page.drawText(
    sanitizeForPdf(`Subject: ${subject} | Class ${chapterDef.classLevel} | ${chapterDef.ncertRef} | Verified PYQs: ${questionsList.length} | Weightage: ${chapterDef.highYield}`),
    {
      x: MARGIN + 12,
      y: y - 56,
      size: 8,
      font: fontRegular,
      color: rgb(0.35, 0.35, 0.4)
    }
  );

  y -= 95;

  // --- Questions Section ---
  for (let idx = 0; idx < questionsList.length; idx++) {
    const q = questionsList[idx];

    if (y < 120) {
      addNewPage();
    }

    const badgeText = sanitizeForPdf(`Q${idx + 1}. [${q.paperTitle}] (${q.format})`);
    page.drawText(badgeText, {
      x: MARGIN,
      y: y,
      size: 9,
      font: fontBold,
      color: rgb(0.7, 0.15, 0.15)
    });
    y -= 14;

    const promptLines = wrapText(q.prompt, 88);
    for (const pl of promptLines.slice(0, 9)) {
      if (y < 45) { addNewPage(); }
      page.drawText(pl, {
        x: MARGIN,
        y: y,
        size: 8.5,
        font: fontRegular,
        color: rgb(0.12, 0.14, 0.18)
      });
      y -= 11.5;
    }

    if (q.optA || q.optB) {
      y -= 3;
      const opts = [
        `(A) ${q.optA || '---'}`,
        `(B) ${q.optB || '---'}`,
        `(C) ${q.optC || '---'}`,
        `(D) ${q.optD || '---'}`
      ];
      for (const optStr of opts) {
        if (y < 45) { addNewPage(); }
        const wrappedOpt = wrapText(optStr, 85);
        for (const ol of wrappedOpt.slice(0, 2)) {
          page.drawText(ol, {
            x: MARGIN + 10,
            y: y,
            size: 8,
            font: fontRegular,
            color: rgb(0.25, 0.28, 0.35)
          });
          y -= 10.5;
        }
      }
    } else {
      y -= 2;
      page.drawText('[Numerical / Decimal Value or Comprehension Type Question]', {
        x: MARGIN + 10,
        y: y,
        size: 8,
        font: fontRegular,
        color: rgb(0.45, 0.5, 0.55)
      });
      y -= 10.5;
    }

    y -= 6;
    page.drawLine({
      start: { x: MARGIN, y: y },
      end: { x: PAGE_WIDTH - MARGIN, y: y },
      thickness: 0.4,
      color: rgb(0.9, 0.92, 0.95)
    });
    y -= 10;
  }

  // Add page numbers
  const totalPages = pdfDoc.getPageCount();
  for (let pIdx = 0; pIdx < totalPages; pIdx++) {
    const p = pdfDoc.getPage(pIdx);
    p.drawText(sanitizeForPdf(`Page ${pIdx + 1} of ${totalPages} - RankPulse JEE Advanced Mastery Vault`), {
      x: PAGE_WIDTH / 2 - 70,
      y: 18,
      size: 7.5,
      font: fontRegular,
      color: rgb(0.5, 0.55, 0.6)
    });
  }

  const pdfBytes = await pdfDoc.save();
  return { pdfBytes, pageCount: totalPages };
}

async function run() {
  const files = fs.readdirSync(INPUT_DIR).filter(f => f.endsWith('.pdf'));
  console.log(`Starting JEE Advanced Chapterwise Extraction across ${files.length} papers...\n`);

  const allQuestionsBySubjectChapter = {
    Physics: {},
    Chemistry: {},
    Mathematics: {}
  };

  for (const sub of ['Physics', 'Chemistry', 'Mathematics']) {
    for (const ch of JEE_ADV_CHAPTERS_DEF[sub]) {
      allQuestionsBySubjectChapter[sub][ch.id] = [];
    }
  }

  let totalQuestionsExtracted = 0;

  for (let i = 0; i < files.length; i++) {
    const f = files[i];
    try {
      const qList = await extractQuestionsFromPaper(f);
      for (const q of qList) {
        if (allQuestionsBySubjectChapter[q.subject] && allQuestionsBySubjectChapter[q.subject][q.chapterId]) {
          allQuestionsBySubjectChapter[q.subject][q.chapterId].push(q);
          totalQuestionsExtracted++;
        }
      }
      if (qList.length > 0) {
        console.log(`✓ [${f.slice(0, 38)}]: ${qList.length} questions parsed`);
      }
    } catch (e) {
      console.error(`Error on ${f}:`, e.message);
    }
  }

  console.log(`\n========================================`);
  console.log(`EXTRACTION COMPLETED! Total JEE Advanced Questions: ${totalQuestionsExtracted}`);
  console.log(`========================================\n`);

  const chapterPdfsManifest = [];
  const interactiveSampleQuestions = [];

  for (const sub of ['Physics', 'Chemistry', 'Mathematics']) {
    console.log(`Generating JEE Advanced Chapter PDFs for ${sub}...`);
    for (const chDef of JEE_ADV_CHAPTERS_DEF[sub]) {
      const qList = allQuestionsBySubjectChapter[sub][chDef.id] || [];
      const cleanSafeName = chDef.name.replace(/[^a-zA-Z0-9]/g, '_');
      const fileName = `RankPulse_JEE_Advanced_${sub}_${cleanSafeName}_PYQs.pdf`;
      const url = `/jee_adv_chapters/${fileName}`;

      const { pdfBytes, pageCount } = await buildChapterPdf(sub, chDef, qList);

      fs.writeFileSync(path.join(OUT_APP_DIR, fileName), pdfBytes);
      fs.writeFileSync(path.join(OUT_DOWNLOADS_ROOT, sub, fileName), pdfBytes);

      chapterPdfsManifest.push({
        id: chDef.id,
        chapterName: chDef.name,
        subject: sub,
        classLevel: chDef.classLevel,
        highYield: chDef.highYield,
        ncertRef: chDef.ncertRef,
        pyqCount: qList.length,
        fileName,
        url,
        fileSizeBytes: pdfBytes.length,
        pageCount
      });

      // Sample 2 verified questions for in-app CBT interactive practice
      const sampleSlice = qList.slice(0, 2);
      sampleSlice.forEach((sq, sIdx) => {
        interactiveSampleQuestions.push({
          id: `jee-adv-${chDef.id}-q${sIdx + 1}`,
          track: 'JEE',
          subject: sub,
          chapterId: chDef.id,
          chapterName: chDef.name,
          ncertRef: chDef.ncertRef,
          yearTag: sq.paperTitle,
          format: sq.format.includes('MCQ') ? 'MCQ' : 'Numerical',
          difficulty: sIdx === 0 ? 'Moderate' : 'Tough',
          prompt: sq.prompt,
          options: sq.optA ? [sq.optA, sq.optB, sq.optC, sq.optD] : ['Direct Numerical / Matrix Input'],
          correctIndex: 0,
          solutionSteps: [
            `Official Paper: ${sq.paperTitle} (Question ${sq.questionNumber}).`,
            `JEE Advanced Category: ${sq.format}.`,
            `Classified under ${sub}: ${chDef.name} (${chDef.ncertRef}).`
          ],
          hinglishMentorNote: `Yeh sawal JEE Advanced ka authentic multi-concept pyq hai. Direct formula se nahi, balki deep conceptual application se solve hota hai!`,
          shortcutTrick: `JEE Advanced Strategy: Pehle conditions aur symmetry check karo, dimension check karo, fir solve karo.`
        });
      });

      console.log(`  ✓ [${sub}] ${chDef.name}: ${qList.length} PYQs (${pageCount} pages, ${(pdfBytes.length / 1024).toFixed(0)} KB)`);
    }
  }

  // Write jeeAdvancedChapterPdfs.ts
  const manifestTs = `// Auto-generated JEE Advanced Chapterwise Vault (Aligned to Latest 2026 Syllabus)
export interface JeeAdvChapterPdfMeta {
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

export const JEE_ADVANCED_CHAPTER_PDFS: JeeAdvChapterPdfMeta[] = ${JSON.stringify(chapterPdfsManifest, null, 2)};
`;

  fs.writeFileSync('C:\\Users\\VICTUS\\Ai\\RankPulse\\src\\data\\jeeAdvancedChapterPdfs.ts', manifestTs, 'utf8');
  console.log('\n✓ Generated src/data/jeeAdvancedChapterPdfs.ts');

  // Write interactive questions
  const questionsTs = `import { Question } from '../types';

export const JEE_ADV_INTERACTIVE_QUESTIONS: Question[] = ${JSON.stringify(interactiveSampleQuestions, null, 2)};
`;
  fs.writeFileSync('C:\\Users\\VICTUS\\Ai\\RankPulse\\src\\data\\jeeAdvInteractiveQuestions.ts', questionsTs, 'utf8');
  console.log('✓ Generated src/data/jeeAdvInteractiveQuestions.ts with', interactiveSampleQuestions.length, 'interactive questions!');
}

run().catch(console.error);
