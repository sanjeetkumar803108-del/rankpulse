// RankPulse JEE Main 2026 Official Practice Set 07 (75 High-Yield Frequently Repeated PYQ Patterns)
const { createSetBuilder, registerSet } = require('./set_builder_utils.cjs');
registerSet('jee_set06_data.cjs', 'SET_06_QUESTIONS');

const builder = createSetBuilder(7);

// ==========================================
// PHYSICS - SECTION A (20 MCQs)
// ==========================================
builder.add(
  'Physics', 'A', 'MCQ', 'JEE Main 2024 (27 Jan S2)', 'Units, Dimensions & Errors',
  'A physical quantity X is given by X = (a^2 * b^3) / (c * sqrt(d)). If the percentage errors in a, b, c, and d are 1%, 2%, 3%, and 4% respectively, the maximum percentage error in X is:',
  ['13%', '10%', '12%', '14%'],
  '1', 0, '',
  [
    'Percentage error formula: % error in X = 2*(% in a) + 3*(% in b) + 1*(% in c) + (1/2)*(% in d).',
    '= 2*(1%) + 3*(2%) + 3% + (1/2)*(4%) = 2% + 6% + 3% + 2% = 13%.'
  ],
  'Powers aage aake multiply hoti hain aur errors hamesha add hoti hain! 2(1) + 3(2) + 3 + 0.5(4) = 13%.',
  '% Error = 2(1) + 3(2) + 3 + 2 = 13%.'
);

builder.add(
  'Physics', 'A', 'MCQ', 'JEE Main 2023 (29 Jan S1)', 'Kinematics (Motion in 1D & 2D)',
  'A particle moves along a straight line such that its displacement x at time t is given by x^2 = 1 + t^2. Its acceleration at any time t is:',
  ['1 / x^3', '-t / x^2', 't / x^3', '1 / x^2'],
  '1', 0, '',
  [
    'Differentiating x^2 = 1 + t^2 with respect to t: 2x * dx/dt = 2t => x * v = t => v = t / x.',
    'Differentiating again: a = dv/dt = d/dt(t / x) = (x * 1 - t * dx/dt) / x^2.',
    'Since dx/dt = t/x, a = (x - t^2 / x) / x^2 = (x^2 - t^2) / x^3.',
    'From original equation, x^2 - t^2 = 1 => a = 1 / x^3.'
  ],
  'Standard differentiation problem: x*v = t => a = (x - t*(t/x)) / x^2 = (x^2 - t^2)/x^3 = 1/x^3.',
  'a = (x^2 - t^2) / x^3 = 1 / x^3.'
);

builder.add(
  'Physics', 'A', 'MCQ', 'JEE Main 2024 (30 Jan S1)', 'Laws of Motion & Friction',
  'Two masses m1 = 4 kg and m2 = 6 kg are connected by a light string passing over a frictionless pulley (Atwood machine). The acceleration of the system is (take g = 10 m/s^2):',
  ['2 m/s^2', '4 m/s^2', '1 m/s^2', '5 m/s^2'],
  '1', 0, '',
  [
    'Atwood machine acceleration formula: a = ((m2 - m1) / (m1 + m2)) * g.',
    'Here m1 = 4 kg, m2 = 6 kg, g = 10 m/s^2.',
    'a = ((6 - 4) / (4 + 6)) * 10 = (2 / 10) * 10 = 2 m/s^2.'
  ],
  'Atwood machine: a = (m2 - m1)g / (m1 + m2) = 2*10 / 10 = 2 m/s^2.',
  'a = (6 - 4)*10 / 10 = 2 m/s^2.'
);

builder.add(
  'Physics', 'A', 'MCQ', 'JEE Main 2023 (31 Jan S1)', 'Work, Energy & Power',
  'A force F = (3x^2 + 2x - 1) N acts on a body of mass 2 kg, displacing it from x = 0 to x = 2 m. The work done by the force is:',
  ['10 J', '12 J', '8 J', '14 J'],
  '1', 0, '',
  [
    'Work done W = int_0^2 F dx = int_0^2 (3x^2 + 2x - 1) dx.',
    '= [ x^3 + x^2 - x ]_0^2 = (2^3 + 2^2 - 2) - 0 = (8 + 4 - 2) = 10 J.'
  ],
  'Variable force ka work integration se nikalta hai: int(3x^2 + 2x - 1)dx from 0 to 2 = 8 + 4 - 2 = 10 J.',
  'W = [x^3 + x^2 - x]_0^2 = 10 J.'
);

builder.add(
  'Physics', 'A', 'MCQ', 'JEE Main 2024 (01 Feb S1)', 'Rotational Motion & Moment of Inertia',
  'The moment of inertia of a uniform circular disc of mass M and radius R about a tangent in its plane is:',
  ['(5/4) M R^2', '(3/2) M R^2', '(1/2) M R^2', '(5/2) M R^2'],
  '1', 0, '',
  [
    'By perpendicular axis theorem, moment of inertia of disc about diameter in its plane is I_diam = (1/4) M R^2.',
    'By parallel axis theorem, about a tangent in the plane at distance R from diameter: I_tangent = I_diam + M R^2 = (1/4) M R^2 + M R^2 = (5/4) M R^2.'
  ],
  'Disc ke diameter ke about I = 1/4 MR^2 hota hai. Tangent in plane ke liye MR^2 add karo: 1/4 + 1 = 5/4 MR^2.',
  'I = 1/4 MR^2 + MR^2 = (5/4) MR^2.'
);

builder.add(
  'Physics', 'A', 'MCQ', 'JEE Main 2023 (25 Jan S2)', 'Gravitation',
  'The value of acceleration due to gravity at a depth d = R/2 below the surface of the Earth (where R is the radius of the Earth) is:',
  ['g / 2', 'g / 4', '3g / 4', 'g / sqrt(2)'],
  '1', 0, '',
  [
    'Acceleration due to gravity at depth d is g_d = g * (1 - d/R).',
    'Given d = R/2 => g_d = g * (1 - (R/2)/R) = g * (1 - 1/2) = g / 2.'
  ],
  'Depth par g linear decrease hota hai: g(1 - d/R). Halfway inside, g half ho jayega: g/2.',
  'g_depth = g * (1 - 1/2) = g / 2.'
);

builder.add(
  'Physics', 'A', 'MCQ', 'JEE Main 2024 (29 Jan S1)', 'Properties of Solids & Fluids',
  'A spherical ball of radius r is falling through a viscous liquid with terminal velocity v. The terminal velocity v is proportional to:',
  ['r^2', 'r', '1 / r', 'r^3'],
  '1', 0, '',
  [
    'By Stokes law, terminal velocity v_t = (2/9) * (r^2 * (rho - sigma) * g) / eta.',
    'Therefore, terminal velocity is directly proportional to the square of the radius: v_t proportional to r^2.'
  ],
  'Stokes law formula: v_t proportional to r^2. Ball ka radius double karne par terminal velocity 4x ho jati hai.',
  'v_terminal proportional to r^2.'
);

builder.add(
  'Physics', 'A', 'MCQ', 'JEE Main 2023 (10 Apr S1)', 'Thermodynamics & KTG',
  'For a monoatomic ideal gas, the ratio of molar specific heats gamma = Cp / Cv is:',
  ['5 / 3', '7 / 5', '4 / 3', '9 / 7'],
  '1', 0, '',
  [
    'Degrees of freedom for a monoatomic gas f = 3.',
    'Cv = (f/2)*R = (3/2)*R, and Cp = Cv + R = (5/2)*R.',
    'gamma = Cp / Cv = (5/2) / (3/2) = 5/3.'
  ],
  'Monoatomic gas ke 3 translational degrees of freedom hote hain. gamma = 1 + 2/f = 1 + 2/3 = 5/3.',
  'gamma = 1 + 2/3 = 5/3.'
);

builder.add(
  'Physics', 'A', 'MCQ', 'JEE Main 2024 (31 Jan S1)', 'Oscillations & Simple Harmonic Motion',
  'The time period of a simple pendulum of length L inside a lift accelerating upwards with acceleration a is:',
  ['2 * pi * sqrt(L / (g + a))', '2 * pi * sqrt(L / (g - a))', '2 * pi * sqrt(L / g)', '2 * pi * sqrt(L / a)'],
  '1', 0, '',
  [
    'Inside a frame accelerating upwards with acceleration a, the effective pseudo-acceleration adds to gravity: g_eff = g + a.',
    'Time period T = 2 * pi * sqrt(L / g_eff) = 2 * pi * sqrt(L / (g + a)).'
  ],
  'Lift upward accelerate karegi toh pseudo force downward lagega, g_eff = g + a ho jayega.',
  'T = 2*pi*sqrt(L / (g + a)).'
);

builder.add(
  'Physics', 'A', 'MCQ', 'JEE Main 2023 (06 Apr S2)', 'Waves & Sound',
  'Two sound sources producing waves of frequencies 256 Hz and 260 Hz are sounded together. The number of beats heard per second is:',
  ['4', '2', '8', '1'],
  '1', 0, '',
  [
    'Beat frequency f_beat = |f1 - f2|.',
    'Here f1 = 260 Hz and f2 = 256 Hz.',
    'f_beat = 260 - 256 = 4 beats per second.'
  ],
  'Beats frequency = difference between frequencies = 260 - 256 = 4 beats/sec.',
  'Beats = |f1 - f2| = 4.'
);

builder.add(
  'Physics', 'A', 'MCQ', 'JEE Main 2024 (27 Jan S1)', 'Electrostatics & Capacitance',
  'An electric dipole of dipole moment p is placed in a uniform electric field E at an angle of 30 deg. The torque experienced by the dipole is:',
  ['(1/2) p E', 'p E', '(sqrt(3)/2) p E', '0'],
  '1', 0, '',
  [
    'Torque on an electric dipole in uniform electric field: tau = p x E = p * E * sin(theta).',
    'Here theta = 30 deg => sin(30 deg) = 1/2.',
    'tau = (1/2) * p * E.'
  ],
  'Torque formula tau = p E sin theta = p E sin 30 = 0.5 p E.',
  'tau = p E sin(30) = (1/2) p E.'
);

builder.add(
  'Physics', 'A', 'MCQ', 'JEE Main 2023 (13 Apr S2)', 'Current Electricity',
  'Twelve identical resistors, each of resistance R, are connected along the edges of a cube. The equivalent resistance across diagonally opposite corners of the cube is:',
  ['(5/6) R', '(3/4) R', '(7/12) R', 'R'],
  '1', 0, '',
  [
    'By symmetry across body diagonal, current entering a corner splits equally into 3 edges (i/3 each), then each splits into two (i/6 each), and rejoins as (i/3 each).',
    'Potential drop V = (i/3)*R + (i/6)*R + (i/3)*R = (5/6)*i*R.',
    'Equivalent resistance R_eq = V / i = (5/6) * R.'
  ],
  'Standard cube resistance across body diagonal hamesha (5/6)R hota hai! (Face diagonal: 3/4 R, Edge: 7/12 R).',
  'R_body_diag = (5/6) R.'
);

builder.add(
  'Physics', 'A', 'MCQ', 'JEE Main 2024 (29 Jan S2)', 'Magnetic Effects of Current & Magnetism',
  'The magnetic field at the center of a circular coil of radius R carrying current I is B0. The magnetic field on its axis at a distance x = R from the center is:',
  ['B0 / (2 * sqrt(2))', 'B0 / 2', 'B0 / 4', 'B0 / sqrt(2)'],
  '1', 0, '',
  [
    'B at center: B0 = (mu0 * I) / (2 * R).',
    'B on axis: B(x) = (mu0 * I * R^2) / (2 * (R^2 + x^2)^(3/2)).',
    'For x = R: B(R) = (mu0 * I * R^2) / (2 * (2*R^2)^(3/2)) = (mu0 * I) / (2 * R * 2^(3/2)) = B0 / (2 * sqrt(2)).'
  ],
  'Axis field formula: B0 * (R / sqrt(R^2 + x^2))^3. x = R par (1/sqrt(2))^3 = 1/(2*sqrt(2)). So B = B0 / (2*sqrt(2)).',
  'B(x=R) = B0 / (2*sqrt(2)).'
);

builder.add(
  'Physics', 'A', 'MCQ', 'JEE Main 2023 (24 Jan S1)', 'Electromagnetic Induction & Alternating Current',
  'A circular coil of 100 turns and area 0.05 m^2 is placed in a magnetic field changing at the rate of 4 T/s perpendicular to its plane. The induced EMF in the coil is:',
  ['20 V', '10 V', '40 V', '5 V'],
  '1', 0, '',
  [
    'Faraday law: Induced EMF |e| = N * dPhi/dt = N * A * (dB/dt).',
    'Given N = 100 turns, A = 0.05 m^2, dB/dt = 4 T/s.',
    '|e| = 100 * 0.05 * 4 = 20 V.'
  ],
  'EMF = N * A * (dB/dt) = 100 * 0.05 * 4 = 20 V.',
  'e = 100 * 0.05 * 4 = 20 V.'
);

builder.add(
  'Physics', 'A', 'MCQ', 'JEE Main 2024 (30 Jan S2)', 'Electromagnetic Waves',
  'Which of the following electromagnetic radiations has the shortest wavelength?',
  ['Gamma rays', 'X-rays', 'Ultraviolet rays', 'Microwaves'],
  '1', 0, '',
  [
    'In the electromagnetic spectrum, gamma rays have the highest frequency and therefore the shortest wavelength (lambda < 10^(-12) m).'
  ],
  'EM Spectrum order (highest frequency & shortest wavelength to lowest): Gamma > X-ray > UV > Visible > IR > Microwave > Radio.',
  'Shortest wavelength: Gamma rays.'
);

builder.add(
  'Physics', 'A', 'MCQ', 'JEE Main 2023 (31 Jan S2)', 'Ray & Wave Optics',
  'A convex lens of focal length 20 cm in air is immersed in water (refractive index of glass = 3/2, water = 4/3). The new focal length of the lens in water is:',
  ['80 cm', '40 cm', '10 cm', '20 cm'],
  '1', 0, '',
  [
    'Lens maker formula: 1/f = (mu_rel - 1) * (1/R1 - 1/R2).',
    'In air: 1/20 = (3/2 - 1) * K = (1/2) * K => K = 1/10.',
    'In water: mu_rel = (3/2) / (4/3) = 9/8.',
    '1/f_w = (9/8 - 1) * K = (1/8) * (1/10) = 1/80 => f_w = 80 cm.'
  ],
  'Glass lens (mu=1.5) ko water (mu=1.33) me dalne par focal length 4 guna ho jati hai: f_w = 4 * f_air = 4 * 20 = 80 cm.',
  'f_water = 4 * f_air = 80 cm.'
);

builder.add(
  'Physics', 'A', 'MCQ', 'JEE Main 2024 (01 Feb S2)', 'Dual Nature of Radiation & Matter',
  'The work function of a metal is 2.5 eV. If light of wavelength 4000 Angstrom is incident on it, the maximum kinetic energy of the emitted photoelectrons is (take hc ~= 12400 eV Angstrom):',
  ['0.6 eV', '3.1 eV', '1.2 eV', '0.1 eV'],
  '1', 0, '',
  [
    'Energy of incident photon E = hc / lambda = 12400 / 4000 = 3.1 eV.',
    'Einstein photoelectric equation: K_max = E - phi = 3.1 eV - 2.5 eV = 0.6 eV.'
  ],
  'Photon energy E = 12400 / 4000 = 3.1 eV. K_max = 3.1 - 2.5 = 0.6 eV.',
  'K_max = 3.1 - 2.5 = 0.6 eV.'
);

builder.add(
  'Physics', 'A', 'MCQ', 'JEE Main 2023 (11 Apr S2)', 'Atoms & Nuclei',
  'The transition in hydrogen atom that produces a photon of maximum frequency in the Balmer series is:',
  ['n = infinity to n = 2', 'n = 3 to n = 2', 'n = 2 to n = 1', 'n = 4 to n = 2'],
  '1', 0, '',
  [
    'Balmer series corresponds to transitions ending at n = 2.',
    'Maximum frequency (and maximum energy) corresponds to the series limit, i.e., from n = infinity to n = 2.'
  ],
  'Balmer series me final state n = 2 hoti hai. Max energy / frequency infinity se 2 transition par aati hai.',
  'Max frequency Balmer: n = infinity -> n = 2.'
);

builder.add(
  'Physics', 'A', 'MCQ', 'JEE Main 2024 (27 Jan S2)', 'Electronic Devices (Semiconductors)',
  'A logic gate whose output is HIGH (1) only when all its inputs are LOW (0) is a:',
  ['NOR gate', 'NAND gate', 'AND gate', 'OR gate'],
  '1', 0, '',
  [
    'For NOR gate: Y = NOT(A + B). When A = 0 and B = 0, Y = NOT(0) = 1.',
    'If any input is 1, A + B = 1 => Y = 0.',
    'Hence output is 1 only when all inputs are 0.'
  ],
  'NOR gate truth table: (0,0) -> 1, baki sabhi me 0. Answer is NOR gate.',
  'NOR gate: 0,0 -> 1.'
);

builder.add(
  'Physics', 'A', 'MCQ', 'JEE Main 2023 (25 Jan S1)', 'Rotational Motion & Moment of Inertia',
  'A thin uniform rod of length L and mass M is pivoted at one end. The moment of inertia of the rod about this end perpendicular to its length is:',
  ['(1/3) M L^2', '(1/12) M L^2', '(1/2) M L^2', '(2/3) M L^2'],
  '1', 0, '',
  [
    'Moment of inertia about center of mass is I_cm = (1/12) M L^2.',
    'By parallel axis theorem, about one end (distance d = L/2): I_end = (1/12) M L^2 + M (L/2)^2 = (1/12 + 1/4) M L^2 = (1/3) M L^2.'
  ],
  'Rod about center: (1/12)ML^2. Rod about end: (1/3)ML^2.',
  'I_end = (1/3) M L^2.'
);

// ==========================================
// PHYSICS - SECTION B (5 Numericals)
// ==========================================
builder.add(
  'Physics', 'B', 'Numerical', 'JEE Main 2024 (30 Jan S1)', 'Current Electricity',
  'Two resistors of resistances 3 ohm and 6 ohm are connected in parallel across a 12 V battery. The current in amperes supplied by the battery is ______.',
  [], '6', 0, '6',
  [
    'Equivalent resistance of parallel combination: R_eq = (3 * 6) / (3 + 6) = 18 / 9 = 2 ohm.',
    'Current supplied by battery I = V / R_eq = 12 / 2 = 6 A.'
  ],
  'Parallel resistance = 2 ohm. I = 12 / 2 = 6 A.',
  'I = 12 / 2 = 6 A.'
);

builder.add(
  'Physics', 'B', 'Numerical', 'JEE Main 2023 (29 Jan S2)', 'Electrostatics & Capacitance',
  'The equivalent capacitance between terminals A and B of two identical capacitors of capacitance 6 microFarad connected in series in microFarad is ______.',
  [], '3', 0, '3',
  [
    'For two identical capacitors in series: C_eq = C / 2.',
    'C_eq = 6 / 2 = 3 microFarad.'
  ],
  'Series capacitance: 6*6 / (6+6) = 3 microFarad.',
  'C_eq = 3 microFarad.'
);

builder.add(
  'Physics', 'B', 'Numerical', 'JEE Main 2024 (29 Jan S1)', 'Atoms & Nuclei',
  'The binding energy per nucleon of a nucleus of mass number A = 4 (Helium) having total binding energy 28 MeV in MeV/nucleon is ______.',
  [], '7', 0, '7',
  [
    'Binding energy per nucleon = Total B.E. / Mass Number A.',
    '= 28 MeV / 4 = 7 MeV/nucleon.'
  ],
  'Helium nucleus (alpha particle) ka B.E./nucleon = 28 / 4 = 7 MeV.',
  'BE/A = 28 / 4 = 7.'
);

builder.add(
  'Physics', 'B', 'Numerical', 'JEE Main 2023 (31 Jan S1)', 'Ray & Wave Optics',
  'A ray of light strikes a glass slab of refractive index sqrt(3) at the Brewster angle of incidence. The angle of refraction in degrees is ______.',
  [], '30', 0, '30',
  [
    'Brewster law: tan(i_p) = mu = sqrt(3) => i_p = 60 deg.',
    'At Brewster angle, reflected and refracted rays are perpendicular: i_p + r = 90 deg.',
    'r = 90 deg - 60 deg = 30 deg.'
  ],
  'Brewster law: tan i = sqrt(3) => i = 60 deg. r = 90 - 60 = 30 deg.',
  'r = 30 deg.'
);

builder.add(
  'Physics', 'B', 'Numerical', 'JEE Main 2024 (01 Feb S1)', 'Thermodynamics & KTG',
  'An ideal gas undergoes an adiabatic expansion such that its volume doubles. If gamma = 1.5, the initial temperature is 400 K, the final temperature in Kelvin is (take 400 / sqrt(2) = 282.8, rounded to nearest integer) ______.',
  [], '283', 0, '283',
  [
    'Adiabatic relation: T * V^(gamma - 1) = constant.',
    'T2 = T1 * (V1 / V2)^(gamma - 1) = 400 * (1 / 2)^(1.5 - 1) = 400 * (1 / 2)^0.5 = 400 / sqrt(2) ~= 282.8 K.',
    'Rounding to nearest integer gives 283.'
  ],
  'T * V^(gamma - 1) = const. 400 / sqrt(2) = 282.84 => 283 K.',
  'T2 = 283 K.'
);

// ==========================================
// CHEMISTRY - SECTION A (20 MCQs)
// ==========================================
builder.add(
  'Chemistry', 'A', 'MCQ', 'JEE Main 2024 (27 Jan S2)', 'Some Basic Concepts of Chemistry',
  'The number of significant figures in the measured value 0.002050 is:',
  ['4', '6', '3', '7'],
  '1', 0, '',
  [
    'Leading zeros before the first non-zero digit are not significant.',
    'The non-zero digits 2 and 5, the trapped zero between them, and the trailing zero after decimal are significant.',
    'Significant digits are: 2, 0, 5, 0 (total 4).'
  ],
  'Leading zeros count nahi hote, but trailing zero decimal ke baad significant hota hai. 2,0,5,0 => 4 significant figures.',
  'Significant figures = 4.'
);

builder.add(
  'Chemistry', 'A', 'MCQ', 'JEE Main 2023 (24 Jan S2)', 'Structure of Atom',
  'Which of the following sets of quantum numbers (n, l, m_l, m_s) is NOT permissible for an electron in an atom?',
  ['n = 2, l = 2, m_l = 0, m_s = +1/2', 'n = 3, l = 1, m_l = -1, m_s = -1/2', 'n = 1, l = 0, m_l = 0, m_s = +1/2', 'n = 4, l = 3, m_l = -2, m_s = +1/2'],
  '1', 0, '',
  [
    'For a given principal quantum number n, the azimuthal quantum number l can only take values from 0 to n - 1.',
    'For n = 2, permissible values of l are 0 and 1 only (l cannot be 2).',
    'Therefore the set n = 2, l = 2 is impossible (2d orbital does not exist).'
  ],
  'l ki value 0 se n-1 tak hi ho sakti hai. n=2 ke liye l=2 kabhi nahi ho sakta!',
  'n = 2, l = 2 is invalid.'
);

builder.add(
  'Chemistry', 'A', 'MCQ', 'JEE Main 2024 (29 Jan S2)', 'Classification of Elements & Periodicity',
  'Which of the following elements has the most negative (highest exothermic) electron gain enthalpy?',
  ['Chlorine', 'Fluorine', 'Bromine', 'Iodine'],
  '1', 0, '',
  [
    'Chlorine has a more negative electron gain enthalpy than Fluorine (-349 kJ/mol vs -328 kJ/mol).',
    'This is because the 2p subshell in fluorine is very compact, causing strong inter-electronic repulsions that hinder addition of an incoming electron.'
  ],
  'Fluorine ka size bohot compact hone se 2p me strong electron-electron repulsion hota hai. Isliye Chlorine ki electron gain enthalpy sabse zyada negative hoti hai.',
  'Highest negative electron gain enthalpy: Chlorine.'
);

builder.add(
  'Chemistry', 'A', 'MCQ', 'JEE Main 2023 (29 Jan S1)', 'Chemical Bonding & Molecular Structure',
  'The geometry and hybridization of the central atom in SF6 molecule are:',
  ['Octahedral, sp3d2', 'Trigonal bipyramidal, sp3d', 'Square planar, dsp2', 'Tetrahedral, sp3'],
  '1', 0, '',
  [
    'In SF6, sulfur has 6 valence electrons and forms 6 single bonds with fluorine atoms with zero lone pairs.',
    'Steric number = 6 => sp3d2 hybridization.',
    'Geometry is regular octahedral.'
  ],
  '6 bond pairs + 0 lone pair = steric number 6 => sp3d2, Octahedral.',
  'SF6: Octahedral, sp3d2.'
);

builder.add(
  'Chemistry', 'A', 'MCQ', 'JEE Main 2024 (30 Jan S1)', 'Chemical Thermodynamics',
  'The work done during isothermal reversible expansion of an ideal gas from volume V1 to V2 is given by:',
  ['-n R T ln(V2 / V1)', '-n R T (V2 - V1)', '-P_ext (V2 - V1)', '-n R T ln(P2 / P1)'],
  '1', 0, '',
  [
    'For isothermal reversible expansion: W = -int P dV = -int (nRT / V) dV = -n R T ln(V2 / V1).'
  ],
  'Isothermal reversible work done formula: W = -nRT ln(V2/V1).',
  'W = -n R T ln(V2 / V1).'
);

builder.add(
  'Chemistry', 'A', 'MCQ', 'JEE Main 2023 (10 Apr S2)', 'Chemical & Ionic Equilibrium',
  'Which of the following mixtures acts as a basic buffer solution?',
  ['NH4OH + NH4Cl', 'CH3COOH + CH3COONa', 'HCl + NaCl', 'NaOH + CH3COONa'],
  '1', 0, '',
  [
    'A basic buffer is a mixture of a weak base and its salt with a strong acid.',
    'NH4OH (weak base) and NH4Cl (its salt with strong acid HCl) form a basic buffer.'
  ],
  'Weak base (NH4OH) + its conjugate acid salt (NH4Cl) = Basic buffer.',
  'Basic buffer: NH4OH + NH4Cl.'
);

builder.add(
  'Chemistry', 'A', 'MCQ', 'JEE Main 2024 (31 Jan S1)', 'Solutions',
  'According to Henry law, the solubility of a gas in a liquid is directly proportional to:',
  ['Partial pressure of the gas above the liquid', 'Temperature of the solution', 'Volume of the liquid', 'Molar mass of the gas'],
  '1', 0, '',
  [
    'Henry law states that at a constant temperature, the solubility (or mole fraction) of a gas in a liquid is directly proportional to the partial pressure of the gas over the solution: p = K_H * x.'
  ],
  'Henry law: p = K_H * x. Gas ki solubility uske partial pressure ke directly proportional hoti hai.',
  'Directly proportional to partial pressure.'
);

builder.add(
  'Chemistry', 'A', 'MCQ', 'JEE Main 2023 (11 Apr S1)', 'Electrochemistry',
  'The standard reduction potentials of Zn^(2+)/Zn and Cu^(2+)/Cu are -0.76 V and +0.34 V respectively. The standard EMF of the Daniel cell (Zn | Zn^(2+) || Cu^(2+) | Cu) is:',
  ['+1.10 V', '-1.10 V', '+0.42 V', '-0.42 V'],
  '1', 0, '',
  [
    'E_cell_0 = E_cathode_0 - E_anode_0.',
    'Cathode is Cu (E_0 = +0.34 V), Anode is Zn (E_0 = -0.76 V).',
    'E_cell_0 = +0.34 - (-0.76) = +1.10 V.'
  ],
  'Daniel cell EMF standard formula: 0.34 - (-0.76) = +1.10 V.',
  'E_cell = +1.10 V.'
);

builder.add(
  'Chemistry', 'A', 'MCQ', 'JEE Main 2024 (01 Feb S2)', 'Chemical Kinetics',
  'The rate constant k of a reaction is doubled when the temperature is raised from 300 K to 310 K. The activation energy Ea in kJ/mol is approximately (take R = 8.314 J/mol K, ln 2 = 0.693):',
  ['53.6 kJ/mol', '104.2 kJ/mol', '26.8 kJ/mol', '15.4 kJ/mol'],
  '1', 0, '',
  [
    'Arrhenius equation: ln(k2 / k1) = (Ea / R) * (1/T1 - 1/T2).',
    'ln 2 = (Ea / 8.314) * (10 / (300 * 310)).',
    '0.693 = Ea * 10 / (8.314 * 93000) => Ea = 0.693 * 8.314 * 9300 = 53582 J/mol ~= 53.6 kJ/mol.'
  ],
  'Standard 10 deg rise calculation: Ea ~= 53.6 kJ/mol.',
  'Ea = 53.6 kJ/mol.'
);

builder.add(
  'Chemistry', 'A', 'MCQ', 'JEE Main 2023 (25 Jan S2)', 'Coordination Compounds',
  'The IUPAC name of the complex [Co(NH3)5Cl]Cl2 is:',
  ['Pentaamminechloridocobalt(III) chloride', 'Pentaamminechlorocobalt(II) chloride', 'Chloropentaamminecobalt(III) dichloride', 'Pentaamminechlorocobaltate(III) chloride'],
  '1', 0, '',
  [
    'Oxidation state of Co: x + 5(0) + (-1) + 2(-1) = 0 => x = +3.',
    'Ligands alphabetically: pentaammine (ammonia) before chlorido (chloride).',
    'Cationic complex retains the metal name cobalt: pentaamminechloridocobalt(III) chloride.'
  ],
  'Co ki oxidation state +3 hai. Ligand naming alphabetically: ammine before chlorido. Pentaamminechloridocobalt(III) chloride.',
  'Pentaamminechloridocobalt(III) chloride.'
);

builder.add(
  'Chemistry', 'A', 'MCQ', 'JEE Main 2024 (27 Jan S1)', 'd- & f-Block Elements',
  'Which of the following transition metal ions is colorless in aqueous solution?',
  ['Sc^(3+)', 'Ti^(3+)', 'Cu^(2+)', 'Fe^(2+)'],
  '1', 0, '',
  [
    'Color in transition metal ions arises from d-d transitions.',
    'Sc^(3+) has atomic number 21: [Ar] 3d^0 4s^0.',
    'Since there are no d-electrons (d^0 configuration), d-d transitions cannot occur, making Sc^(3+) colorless.'
  ],
  'd0 aur d10 ions colorless hote hain kyunki d-d transition possible nahi hota. Sc3+ (3d0) is colorless.',
  'Sc^(3+) has d0 configuration => Colorless.'
);

builder.add(
  'Chemistry', 'A', 'MCQ', 'JEE Main 2023 (30 Jan S1)', 'p-Block Elements',
  'In the reaction of concentrated HNO3 with copper, the brown gas evolved is:',
  ['NO2', 'N2O', 'NO', 'N2O5'],
  '1', 0, '',
  [
    'Reaction: Cu + 4 HNO3 (conc.) -> Cu(NO3)2 + 2 NO2 + 2 H2O.',
    'The dense brown gas evolved is nitrogen dioxide (NO2). (With dilute HNO3, colorless NO is evolved).'
  ],
  'Conc. HNO3 ke sath hamesha brown gas NO2 banti hai! Dilute HNO3 ke sath NO banta hai.',
  'Conc. HNO3 + Cu -> NO2 (brown gas).'
);

builder.add(
  'Chemistry', 'A', 'MCQ', 'JEE Main 2024 (29 Jan S1)', 'Purification & Organic Chemistry Basics',
  'The number of hyperconjugative structures possible for ethyl carbocation (CH3-CH2+) is:',
  ['3', '6', '1', '9'],
  '1', 0, '',
  [
    'Hyperconjugation involves the overlap of sigma C-H bonds of alpha-carbons with the empty p-orbital of the carbocation.',
    'The methyl group (-CH3) has 3 alpha-hydrogens.',
    'Number of hyperconjugative structures = number of alpha-hydrogens = 3.'
  ],
  'Hyperconjugative structures = alpha C-H bonds count = 3.',
  'Structures = 3.'
);

builder.add(
  'Chemistry', 'A', 'MCQ', 'JEE Main 2023 (08 Apr S1)', 'Hydrocarbons',
  'Which of the following species obeys Huckel rule and is aromatic?',
  ['Benzene', 'Cyclooctatetraene', 'Cyclobutadiene', 'Cycloheptatriene'],
  '1', 0, '',
  [
    'Huckel rule requires a planar, completely conjugated ring with (4n + 2) pi electrons.',
    'Benzene is planar, cyclic, completely conjugated with 6 pi electrons (n = 1), hence aromatic.'
  ],
  'Huckel Rule: (4n + 2) pi electrons. Benzene me 6 pi electrons hote hain (n=1) => Aromatic.',
  'Benzene obeys (4n + 2) pi rule.'
);

builder.add(
  'Chemistry', 'A', 'MCQ', 'JEE Main 2024 (30 Jan S2)', 'Haloalkanes & Haloarenes',
  'Reaction of chlorobenzene with chloromethane in the presence of anhydrous AlCl3 (Friedel-Crafts alkylation) yields predominantly:',
  ['1-chloro-4-methylbenzene (p-chlorotoluene)', '1-chloro-2-methylbenzene (o-chlorotoluene)', '1-chloro-3-methylbenzene (m-chlorotoluene)', 'Toluene'],
  '1', 0, '',
  [
    'Chlorine atom on benzene is ortho/para directing due to +M resonance effect.',
    'The para isomer is less sterically hindered and more symmetrical, hence p-chlorotoluene is the major product.'
  ],
  'Halogen ortho/para directing hota hai aur steric hindrance kam hone ki wajah se para isomer major banta hai.',
  'Major product: p-chlorotoluene.'
);

builder.add(
  'Chemistry', 'A', 'MCQ', 'JEE Main 2023 (13 Apr S1)', 'Alcohols, Phenols & Ethers',
  'When anisole (methoxybenzene) is heated with excess concentrated HI, the products formed are:',
  ['Phenol and iodomethane', 'Iodobenzene and methanol', 'Phenol and methanol', 'Iodobenzene and iodomethane'],
  '1', 0, '',
  [
    'In anisole (C6H5-O-CH3), the C(aryl)-O bond has partial double bond character due to resonance and is very strong.',
    'The nucleophile I- attacks the smaller methyl group (via SN2), breaking the weaker C(alkyl)-O bond.',
    'Products formed are phenol (C6H5OH) and methyl iodide (CH3I).'
  ],
  'Anisole me phenyl-oxygen bond double bond character ke karan break nahi hota! Isliye phenol + CH3I banta hai.',
  'Anisole + HI -> Phenol + CH3I.'
);

builder.add(
  'Chemistry', 'A', 'MCQ', 'JEE Main 2024 (31 Jan S2)', 'Aldehydes, Ketones & Carboxylic Acids',
  'Benzaldehyde on reaction with 50% aqueous NaOH solution undergoes self oxidation-reduction to give benzyl alcohol and sodium benzoate. This reaction is known as:',
  ['Cannizzaro reaction', 'Aldol condensation', 'Clemmensen reduction', 'Wolff-Kishner reduction'],
  '1', 0, '',
  [
    'Aldehydes lacking an alpha-hydrogen (like benzaldehyde C6H5CHO) undergo disproportionation in concentrated alkali to form an alcohol and a carboxylate salt.',
    'This is the Cannizzaro reaction.'
  ],
  'Alpha hydrogen absent hone par 50% NaOH me Cannizzaro reaction hoti hai (one molecule oxidizes, one reduces).',
  'Cannizzaro reaction.'
);

builder.add(
  'Chemistry', 'A', 'MCQ', 'JEE Main 2023 (24 Jan S1)', 'Amines',
  'The reagent used to distinguish between primary, secondary, and tertiary amines is:',
  ['Hinsberg reagent (Benzenesulfonyl chloride)', 'Lucas reagent', 'Tollens reagent', 'Fehling reagent'],
  '1', 0, '',
  [
    'Hinsberg reagent (C6H5SO2Cl) reacts with 1 degree amines to form sulfonamides soluble in alkali, with 2 degree amines to form sulfonamides insoluble in alkali, and does not react with 3 degree amines.'
  ],
  '1, 2, 3 degree amines ko distinguish karne ke liye Hinsberg reagent (Benzenesulfonyl chloride) use hota hai.',
  'Hinsberg reagent distinguishes 1, 2, 3 amines.'
);

builder.add(
  'Chemistry', 'A', 'MCQ', 'JEE Main 2024 (01 Feb S1)', 'Biomolecules',
  'The peptide linkage connecting amino acids in proteins is represented as:',
  ['-CO-NH-', '-COO-', '-CO-O-CO-', '-NH-CO-NH-'],
  '1', 0, '',
  [
    'A peptide bond is an amide covalent chemical bond (-CO-NH-) formed between the carboxyl group of one amino acid and the amino group of another with loss of a water molecule.'
  ],
  'Proteins me amino acids -CO-NH- (peptide linkage) se jude hote hain.',
  'Peptide bond = -CO-NH-.'
);

builder.add(
  'Chemistry', 'A', 'MCQ', 'JEE Main 2023 (31 Jan S1)', 'Some Basic Concepts of Chemistry',
  'The empirical formula of a compound having 40% Carbon, 6.7% Hydrogen, and 53.3% Oxygen by mass is:',
  ['CH2O', 'C2H4O', 'CH4O', 'CHO2'],
  '1', 0, '',
  [
    'Moles of C = 40 / 12 = 3.33.',
    'Moles of H = 6.7 / 1 = 6.70.',
    'Moles of O = 53.3 / 16 = 3.33.',
    'Molar ratio C : H : O = 3.33/3.33 : 6.70/3.33 : 3.33/3.33 = 1 : 2 : 1.',
    'Empirical formula = CH2O.'
  ],
  'Atomic masses se divide karo: C=3.33, H=6.67, O=3.33. Ratio = 1:2:1 => CH2O.',
  'Empirical formula = CH2O.'
);

// ==========================================
// CHEMISTRY - SECTION B (5 Numericals)
// ==========================================
builder.add(
  'Chemistry', 'B', 'Numerical', 'JEE Main 2024 (27 Jan S2)', 'Chemical & Ionic Equilibrium',
  'The pH of a 0.05 M Ba(OH)2 solution completely dissociated in water at 25 deg C is ______.',
  [], '13', 0, '13',
  [
    'Ba(OH)2 -> Ba^(2+) + 2 OH^-.',
    '[OH^-] = 2 * 0.05 M = 0.1 M = 10^(-1) M.',
    'pOH = -log[OH^-] = -log(10^(-1)) = 1.',
    'pH = 14 - pOH = 14 - 1 = 13.'
  ],
  'Ba(OH)2 do OH- ions deta hai! [OH-] = 0.1 M => pOH = 1 => pH = 13.',
  'pH = 14 - 1 = 13.'
);

builder.add(
  'Chemistry', 'B', 'Numerical', 'JEE Main 2023 (25 Jan S1)', 'Electrochemistry',
  'How many Faradays of electricity are required to reduce 1 mole of MnO4^(-) to Mn^(2+) in acidic medium? ______',
  [], '5', 0, '5',
  [
    'Half reaction: MnO4^(-) + 8 H^(+) + 5 e^(-) -> Mn^(2+) + 4 H2O.',
    'Reduction of 1 mole of MnO4^(-) requires 5 moles of electrons = 5 Faradays of electricity.'
  ],
  'Mn +7 oxidation state se +2 me jata hai, yani 5 electrons gain karta hai. Faradays required = 5.',
  'Faradays = 5.'
);

builder.add(
  'Chemistry', 'B', 'Numerical', 'JEE Main 2024 (30 Jan S1)', 'Solutions',
  'The osmotic pressure of an aqueous solution of glucose (molar mass = 180 g/mol) containing 18 g glucose in 1 liter solution at 300 K in atm is (take R = 0.0821 L atm/mol K, rounded to nearest integer) ______.',
  [], '2', 0, '2',
  [
    'Moles of glucose = 18 / 180 = 0.1 mol.',
    'Concentration C = 0.1 mol / 1 L = 0.1 M.',
    'Osmotic pressure pi = C * R * T = 0.1 * 0.0821 * 300 = 2.463 atm.',
    'Rounded to nearest integer gives 2.'
  ],
  'pi = CRT = 0.1 * 0.0821 * 300 = 2.46 atm ~= 2 atm.',
  'pi = 2 atm.'
);

builder.add(
  'Chemistry', 'B', 'Numerical', 'JEE Main 2023 (11 Apr S1)', 'Chemical Kinetics',
  'The rate of a reaction triples when the concentration of reactant A is increased by 3 times. The order of the reaction with respect to A is ______.',
  [], '1', 0, '1',
  [
    'Rate law: Rate = k * [A]^n.',
    '3 * Rate = k * (3[A])^n = 3^n * k * [A]^n.',
    '3 = 3^n => n = 1.',
    'Therefore the order of the reaction is 1.'
  ],
  'Conc 3x karne par rate 3x hui => linear dependency => Order = 1.',
  'Order = 1.'
);

builder.add(
  'Chemistry', 'B', 'Numerical', 'JEE Main 2024 (01 Feb S1)', 'Coordination Compounds',
  'The coordination number of Cobalt in the complex ion [Co(en)3]^(3+) (where en is ethylenediamine) is ______.',
  [], '6', 0, '6',
  [
    'Ethylenediamine (en) is a bidentate ligand having two donor nitrogen atoms.',
    'Three bidentate ligands form 3 * 2 = 6 coordinate bonds with the central cobalt ion.',
    'Coordination number = 6.'
  ],
  'en bidentate ligand hota hai! 3 * 2 = 6 coordinate bonds.',
  'Coordination number = 6.'
);

// ==========================================
// MATHEMATICS - SECTION A (20 MCQs)
// ==========================================
builder.add(
  'Mathematics', 'A', 'MCQ', 'JEE Main 2024 (27 Jan S2)', 'Matrices & Determinants',
  'If A is an invertible matrix of order 3 and |A| = 5, then the value of |A^(-1)| is:',
  ['1 / 5', '5', '1 / 25', '25'],
  '1', 0, '',
  [
    'Property: |A * A^(-1)| = |I| = 1 => |A| * |A^(-1)| = 1.',
    'Therefore |A^(-1)| = 1 / |A| = 1 / 5.'
  ],
  'Inverse matrix ka determinant 1/|A| hota hai. 1/5.',
  '|A^(-1)| = 1/5.'
);

builder.add(
  'Mathematics', 'A', 'MCQ', 'JEE Main 2023 (25 Jan S2)', 'Vectors & 3D Geometry',
  'The shortest distance between the lines (x - 1)/2 = (y - 2)/3 = (z - 3)/4 and (x - 2)/3 = (y - 4)/4 = (z - 5)/5 is:',
  ['1 / sqrt(6)', '0', '1 / 6', 'sqrt(6)'],
  '1', 0, '',
  [
    'Lines pass through a1 = (1, 2, 3) and a2 = (2, 4, 5) with directions b1 = (2, 3, 4) and b2 = (3, 4, 5).',
    'a2 - a1 = (1, 2, 2).',
    'b1 x b2 = i(15 - 16) - j(10 - 12) + k(8 - 9) = -i + 2j - k.',
    '|b1 x b2| = sqrt((-1)^2 + 2^2 + (-1)^2) = sqrt(1 + 4 + 1) = sqrt(6).',
    '(a2 - a1) . (b1 x b2) = (1)(-1) + (2)(2) + (2)(-1) = -1 + 4 - 2 = 1.',
    'Shortest distance d = |(a2 - a1) . (b1 x b2)| / |b1 x b2| = 1 / sqrt(6).'
  ],
  'Skew lines formula: d = |(a2 - a1) . (b1 x b2)| / |b1 x b2| = 1 / sqrt(6).',
  'd = 1 / sqrt(6).'
);

builder.add(
  'Mathematics', 'A', 'MCQ', 'JEE Main 2024 (29 Jan S1)', 'Definite Integrals & Area under Curves',
  'The value of the definite integral I = int_(-1)^1 x^3 * sqrt(1 - x^2) dx is:',
  ['0', 'pi / 4', '1', '2'],
  '1', 0, '',
  [
    'Let f(x) = x^3 * sqrt(1 - x^2).',
    'f(-x) = (-x)^3 * sqrt(1 - (-x)^2) = -x^3 * sqrt(1 - x^2) = -f(x).',
    'Since f(x) is an odd function, its integral over symmetric limits [-a, a] is zero: I = 0.'
  ],
  'Odd function property: int_{-a}^a (odd function) dx = 0. x^3 odd hai, so integral directly 0!',
  'Odd function => Integral = 0.'
);

builder.add(
  'Mathematics', 'A', 'MCQ', 'JEE Main 2024 (29 Jan S2)', 'Differential Equations',
  'The differential equation of the family of all circles touching the x-axis at the origin (0, 0) is of order:',
  ['1', '2', '3', 'Not defined'],
  '1', 0, '',
  [
    'The equation of circles touching the x-axis at the origin is x^2 + (y - a)^2 = a^2 => x^2 + y^2 - 2ay = 0.',
    'There is only one essential arbitrary constant a.',
    'Differentiating once: 2x + 2y*(dy/dx) - 2a*(dy/dx) = 0 => a = (x + y*dy/dx) / (dy/dx).',
    'Substituting a back yields a first-order differential equation. Hence order = 1.'
  ],
  'Family me sirf 1 arbitrary constant (a) hai, isliye iska differential equation order 1 ka hoga.',
  'Order = 1.'
);

builder.add(
  'Mathematics', 'A', 'MCQ', 'JEE Main 2024 (30 Jan S1)', 'Sequences & Series',
  'If the sum of first n terms of an arithmetic progression is Sn = 3n^2 + 5n, then its common difference d is:',
  ['6', '3', '5', '2'],
  '1', 0, '',
  [
    'For any AP, Sn = (d/2) * n^2 + (a - d/2) * n.',
    'Comparing coefficient of n^2: d / 2 = 3 => d = 6.',
    'Alternatively: S1 = 3(1) + 5(1) = 8 = T1. S2 = 3(4) + 5(2) = 12 + 10 = 22 => T2 = S2 - S1 = 22 - 8 = 14.',
    'Common difference d = T2 - T1 = 14 - 8 = 6.'
  ],
  'Sn quadratic in n hone par n^2 ka coefficient d/2 hota hai! d/2 = 3 => d = 6.',
  'd = 2 * (coefficient of n^2) = 2 * 3 = 6.'
);

builder.add(
  'Mathematics', 'A', 'MCQ', 'JEE Main 2023 (10 Apr S1)', 'Permutations & Combinations',
  'The number of ways in which 5 boys and 5 girls can sit in a row such that no two girls sit together is:',
  ['5! * 6!', '5! * 5!', '10!', '6! * 6!'],
  '1', 0, '',
  [
    'First arrange the 5 boys in a row: 5! ways.',
    'This creates 6 gaps (including ends): _ B1 _ B2 _ B3 _ B4 _ B5 _.',
    'Number of ways to choose and arrange 5 girls in these 6 gaps is ^6P_5 = 6! / (6 - 5)! = 6!.',
    'Total ways = 5! * 6!.'
  ],
  'Gap method: 5 boys arrange in 5! ways. Unke beech 6 gaps bante hain, 5 girls arrange karne ke tarike = ^6P_5 = 6!. Total = 5! * 6!.',
  'Ways = 5! * 6!.'
);

builder.add(
  'Mathematics', 'A', 'MCQ', 'JEE Main 2024 (31 Jan S1)', 'Binomial Theorem',
  'The number of terms in the expansion of (x + y + z)^10 is:',
  ['66', '55', '78', '11'],
  '1', 0, '',
  [
    'Number of terms in the multinomial expansion of (x1 + x2 + ... + xr)^n is ^(n + r - 1)C_(r - 1).',
    'Here n = 10, r = 3 variables.',
    'Number of terms = ^(10 + 3 - 1)C_(3 - 1) = ^12C_2 = (12 * 11) / 2 = 66.'
  ],
  'Multinomial terms formula: ^(n + r - 1)C_(r - 1) = ^12C_2 = 66.',
  'Terms = ^12C_2 = 66.'
);

builder.add(
  'Mathematics', 'A', 'MCQ', 'JEE Main 2023 (13 Apr S2)', 'Complex Numbers & Quadratic Equations',
  'If |z - 3 + 4i| = 5, then the locus of z in the Argand plane is a:',
  ['Circle with center (3, -4) and radius 5', 'Circle with center (-3, 4) and radius 5', 'Circle with center (3, 4) and radius 25', 'Straight line'],
  '1', 0, '',
  [
    'The equation |z - z0| = r represents a circle centered at z0 with radius r.',
    'Here z - (3 - 4i) => center z0 = 3 - 4i = (3, -4) and radius r = 5.'
  ],
  '|z - z0| = r circle ki standard equation hoti hai. Center (3, -4), radius = 5.',
  'Circle centered at (3, -4) with radius 5.'
);

builder.add(
  'Mathematics', 'A', 'MCQ', 'JEE Main 2024 (01 Feb S1)', 'Limits, Continuity & Differentiability',
  'The value of lim_(x -> 0) [ (e^(2x) - 1) / x ] is:',
  ['2', '1', '1 / 2', '0'],
  '1', 0, '',
  [
    'Standard limit: lim_(t -> 0) (e^t - 1) / t = 1.',
    'Here t = 2x: lim_(x -> 0) [ (e^(2x) - 1) / (2x) ] * 2 = 1 * 2 = 2.'
  ],
  'Standard exponential limit: lim (e^(kx) - 1)/x = k = 2.',
  'Limit = 2.'
);

builder.add(
  'Mathematics', 'A', 'MCQ', 'JEE Main 2024 (27 Jan S2)', 'Application of Derivatives',
  'The equation of the normal to the curve y = x^2 - 4x + 3 at the point (2, -1) is:',
  ['x = 2', 'y = -1', 'x + y = 1', '2x - y = 5'],
  '1', 0, '',
  [
    'dy/dx = 2x - 4.',
    'At x = 2: dy/dx = 2(2) - 4 = 0.',
    'Since the tangent at (2, -1) has slope 0 (horizontal line y = -1), the normal is perpendicular to it and vertical.',
    'The equation of the normal passing through (2, -1) is x = 2.'
  ],
  'Tangent horizontal (slope 0) hai, toh normal vertical line hogi passing through x = 2.',
  'Normal: x = 2.'
);

builder.add(
  'Mathematics', 'A', 'MCQ', 'JEE Main 2024 (27 Jan S1)', 'Coordinate Geometry: Straight Lines & Circles',
  'The perpendicular distance from the point (1, 2) to the line 3x + 4y - 6 = 0 is:',
  ['1', '2', '5', '1 / 5'],
  '1', 0, '',
  [
    'Perpendicular distance d = |A*x1 + B*y1 + C| / sqrt(A^2 + B^2).',
    'd = |3(1) + 4(2) - 6| / sqrt(3^2 + 4^2) = |3 + 8 - 6| / sqrt(25) = |5| / 5 = 1.'
  ],
  'Point to line distance: |3(1) + 4(2) - 6| / 5 = 5 / 5 = 1.',
  'd = 1.'
);

builder.add(
  'Mathematics', 'A', 'MCQ', 'JEE Main 2023 (24 Jan S1)', 'Conic Sections',
  'The focus of the parabola y^2 = -8x is located at:',
  ['(-2, 0)', '(2, 0)', '(0, -2)', '(0, 2)'],
  '1', 0, '',
  [
    'Comparing with standard form y^2 = -4ax: 4a = 8 => a = 2.',
    'Focus is at (-a, 0) = (-2, 0).'
  ],
  'y^2 = -4ax parabola ka focus (-a, 0) hota hai. 4a = 8 => a = 2 => Focus (-2, 0).',
  'Focus = (-2, 0).'
);

builder.add(
  'Mathematics', 'A', 'MCQ', 'JEE Main 2024 (30 Jan S2)', 'Probability',
  'If P(A) = 0.4, P(B) = 0.5, and P(A U B) = 0.7, then P(A | B) is:',
  ['0.4', '0.2', '0.5', '0.8'],
  '1', 0, '',
  [
    'P(A U B) = P(A) + P(B) - P(A cap B).',
    '0.7 = 0.4 + 0.5 - P(A cap B) => P(A cap B) = 0.9 - 0.7 = 0.2.',
    'Conditional probability: P(A | B) = P(A cap B) / P(B) = 0.2 / 0.5 = 2/5 = 0.4.'
  ],
  'P(A cap B) = 0.4 + 0.5 - 0.7 = 0.2. P(A|B) = 0.2 / 0.5 = 0.4.',
  'P(A|B) = 0.4.'
);

builder.add(
  'Mathematics', 'A', 'MCQ', 'JEE Main 2023 (06 Apr S1)', 'Trigonometric Functions',
  'The maximum value of 3 sin x + 4 cos x + 7 is:',
  ['12', '14', '7', '5'],
  '1', 0, '',
  [
    'Maximum value of a sin x + b cos x is sqrt(a^2 + b^2).',
    'Here sqrt(3^2 + 4^2) = sqrt(9 + 16) = 5.',
    'Maximum value of expression = 5 + 7 = 12.'
  ],
  'a sin x + b cos x ka maximum sqrt(3^2 + 4^2) = 5 hota hai. 5 + 7 = 12.',
  'Max = 5 + 7 = 12.'
);

builder.add(
  'Mathematics', 'A', 'MCQ', 'JEE Main 2024 (29 Jan S2)', 'Sets, Relations & Functions',
  'The domain of the function f(x) = 1 / sqrt(9 - x^2) is:',
  ['(-3, 3)', '[-3, 3]', '(-infinity, -3) U (3, infinity)', '(-3, 3]'],
  '1', 0, '',
  [
    'For f(x) to be real and defined, the term under square root in denominator must be strictly positive: 9 - x^2 > 0.',
    'x^2 < 9 => -3 < x < 3, which is the open interval (-3, 3).'
  ],
  'Denominator me root hai, isliye strictly positive: 9 - x^2 > 0 => x in (-3, 3).',
  'Domain = (-3, 3).'
);

builder.add(
  'Mathematics', 'A', 'MCQ', 'JEE Main 2023 (11 Apr S2)', 'Vectors & 3D Geometry',
  'The angle between the lines with direction ratios (1, 1, 2) and (sqrt(3) - 1, -sqrt(3) - 1, 4) is:',
  ['pi / 3 (60 deg)', 'pi / 4 (45 deg)', 'pi / 2 (90 deg)', 'pi / 6 (30 deg)'],
  '1', 0, '',
  [
    'cos theta = (a1*a2 + b1*b2 + c1*c2) / (sqrt(a1^2 + b1^2 + c1^2) * sqrt(a2^2 + b2^2 + c2^2)).',
    'Numerator = 1*(sqrt(3) - 1) + 1*(-sqrt(3) - 1) + 2*(4) = sqrt(3) - 1 - sqrt(3) - 1 + 8 = 6.',
    'Denominator = sqrt(1 + 1 + 4) * sqrt((sqrt(3)-1)^2 + (-sqrt(3)-1)^2 + 16) = sqrt(6) * sqrt(4 - 2*sqrt(3) + 4 + 2*sqrt(3) + 16) = sqrt(6) * sqrt(24) = sqrt(144) = 12.',
    'cos theta = 6 / 12 = 1/2 => theta = pi / 3 = 60 deg.'
  ],
  'cos theta = 6 / 12 = 1/2 => theta = 60 deg = pi/3.',
  'theta = pi / 3.'
);

builder.add(
  'Mathematics', 'A', 'MCQ', 'JEE Main 2024 (01 Feb S2)', 'Definite Integrals & Area under Curves',
  'The area enclosed by the curve y = sin x and the x-axis between x = 0 and x = 2*pi is:',
  ['4', '2', '0', '1'],
  '1', 0, '',
  [
    'Area cannot be negative. The curve has one positive lobe in [0, pi] and one negative lobe in [pi, 2*pi].',
    'Total area = int_0^pi sin x dx + |int_pi^(2pi) sin x dx| = [-cos x]_0^pi + |[-cos x]_pi^(2pi)| = (1 - (-1)) + |(-1 - 1)| = 2 + 2 = 4.'
  ],
  'Area hamesha positive hota hai! sin x ka ek loop 2 area deta hai. 0 se 2pi me 2 loops hote hain: 2 + 2 = 4.',
  'Area = 2 + 2 = 4.'
);

builder.add(
  'Mathematics', 'A', 'MCQ', 'JEE Main 2023 (25 Jan S1)', 'Differential Equations',
  'The solution of the differential equation x dy + y dx = 0 is:',
  ['x * y = C', 'x / y = C', 'x + y = C', 'x^2 + y^2 = C'],
  '1', 0, '',
  [
    'Notice that x dy + y dx = d(x * y).',
    'Integrating both sides: int d(x * y) = int 0 => x * y = C.'
  ],
  'Exact differential: d(xy) = 0 integrates to xy = C.',
  'x * y = C.'
);

builder.add(
  'Mathematics', 'A', 'MCQ', 'JEE Main 2024 (27 Jan S2)', 'Complex Numbers & Quadratic Equations',
  'The argument of the complex number z = -1 - i is:',
  ['-3*pi / 4', '3*pi / 4', '-pi / 4', '5*pi / 4'],
  '1', 0, '',
  [
    'z = -1 - i lies in the third quadrant of the Argand plane.',
    'Basic angle alpha = arctan(|-1 / -1|) = pi / 4.',
    'In third quadrant, principal argument is theta = -(pi - alpha) = -(pi - pi/4) = -3*pi / 4.'
  ],
  'Third quadrant me principal argument -(pi - alpha) hota hai. -(pi - pi/4) = -3pi/4.',
  'arg(z) = -3pi / 4.'
);

builder.add(
  'Mathematics', 'A', 'MCQ', 'JEE Main 2023 (10 Apr S2)', 'Limits, Continuity & Differentiability',
  'If f(x) = |x - 2|, then at x = 2, f(x) is:',
  ['Continuous but not differentiable', 'Differentiable but not continuous', 'Neither continuous nor differentiable', 'Both continuous and differentiable'],
  '1', 0, '',
  [
    'lim_(x -> 2) |x - 2| = 0 = f(2), so f(x) is continuous at x = 2.',
    'Left hand derivative LHD = lim_(h -> 0) (|2-h-2| - 0)/(-h) = h / (-h) = -1.',
    'Right hand derivative RHD = lim_(h -> 0) (|2+h-2| - 0)/h = h / h = +1.',
    'Since LHD != RHD, f(x) has a sharp corner and is not differentiable at x = 2.'
  ],
  'Modulus function corner points par continuous hota hai lekin sharp turn hone ki wajah se non-differentiable hota hai.',
  'Continuous but not differentiable at x = 2.'
);

// ==========================================
// MATHEMATICS - SECTION B (5 Numericals)
// ==========================================
builder.add(
  'Mathematics', 'B', 'Numerical', 'JEE Main 2024 (30 Jan S2)', 'Matrices & Determinants',
  'If A is a 3 x 3 matrix such that |A| = 3, then the value of |2A| is ______.',
  [], '24', 0, '24',
  [
    'Property: For a matrix of order n and scalar k, |k*A| = k^n * |A|.',
    'Here n = 3, k = 2, and |A| = 3.',
    '|2A| = 2^3 * 3 = 8 * 3 = 24.'
  ],
  '|k*A| = k^n * |A|. n=3 order hai, toh 2^3 * 3 = 8 * 3 = 24.',
  '|2A| = 2^3 * 3 = 24.'
);

builder.add(
  'Mathematics', 'B', 'Numerical', 'JEE Main 2023 (31 Jan S1)', 'Vectors & 3D Geometry',
  'If vectors a = 2i + j + k and b = i - 2j + lambda*k are perpendicular to each other, the value of lambda is ______.',
  [], '0', 0, '0',
  [
    'Two non-zero vectors are perpendicular if and only if their dot product is zero: a . b = 0.',
    'a . b = (2)(1) + (1)(-2) + (1)(lambda) = 2 - 2 + lambda = lambda.',
    'Therefore lambda = 0.'
  ],
  'Perpendicular condition: a . b = 0. 2 - 2 + lambda = 0 => lambda = 0.',
  'lambda = 0.'
);

builder.add(
  'Mathematics', 'B', 'Numerical', 'JEE Main 2024 (29 Jan S1)', 'Sequences & Series',
  'The sum of all two-digit odd natural numbers (11 + 13 + 15 + ... + 99) is ______.',
  [], '2475', 0, '2475',
  [
    'The series is an AP: a = 11, d = 2, last term l = 99.',
    'Number of terms n = (99 - 11) / 2 + 1 = 88 / 2 + 1 = 44 + 1 = 45 terms.',
    'Sum S_n = (n / 2) * (a + l) = (45 / 2) * (11 + 99) = (45 / 2) * 110 = 45 * 55 = 2475.'
  ],
  'AP sum: n = 45 terms. Sum = 45 * 55 = 2475.',
  'Sum = 2475.'
);

builder.add(
  'Mathematics', 'B', 'Numerical', 'JEE Main 2023 (24 Jan S2)', 'Coordinate Geometry: Straight Lines & Circles',
  'The radius of the circle x^2 + y^2 - 6x + 8y = 0 is ______.',
  [], '5', 0, '5',
  [
    'Comparing with x^2 + y^2 + 2gx + 2fy + c = 0: 2g = -6 => g = -3; 2f = 8 => f = 4; c = 0.',
    'Radius r = sqrt(g^2 + f^2 - c) = sqrt((-3)^2 + 4^2 - 0) = sqrt(9 + 16) = sqrt(25) = 5.'
  ],
  'Radius = sqrt(g^2 + f^2 - c) = sqrt(9 + 16 - 0) = 5.',
  'r = 5.'
);

builder.add(
  'Mathematics', 'B', 'Numerical', 'JEE Main 2024 (01 Feb S2)', 'Application of Derivatives',
  'The point on the curve y = x^2 at which the tangent is parallel to the line y = 4x + 1 has x-coordinate equal to ______.',
  [], '2', 0, '2',
  [
    'Slope of tangent dy/dx = 2x.',
    'Slope of given line y = 4x + 1 is 4.',
    'Setting slopes equal: 2x = 4 => x = 2.'
  ],
  'dy/dx = 2x = 4 => x = 2.',
  'x = 2.'
);

module.exports = {
  SET_07_QUESTIONS: builder.getQuestions()
};
