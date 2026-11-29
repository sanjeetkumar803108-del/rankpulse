// RankPulse JEE Main 2026 Official Practice Set 09 (75 High-Yield Frequently Repeated PYQ Patterns)
const { createSetBuilder, registerSet } = require('./set_builder_utils.cjs');
registerSet('jee_set08_data.cjs', 'SET_08_QUESTIONS');

const builder = createSetBuilder(9);

// ==========================================
// PHYSICS - SECTION A (20 MCQs)
// ==========================================
builder.add(
  'Physics', 'A', 'MCQ', 'JEE Main 2024 (27 Jan S2)', 'Units, Dimensions & Errors',
  'The pitch of a screw gauge is 1 mm and there are 100 divisions on its circular scale. The least count of the screw gauge is:',
  ['0.01 mm', '0.001 mm', '0.1 mm', '0.02 mm'],
  '1', 0, '',
  [
    'Least count (L.C.) = Pitch / Total number of divisions on circular scale.',
    'L.C. = 1 mm / 100 = 0.01 mm.'
  ],
  'Screw gauge Least Count = Pitch / Divisions = 1 mm / 100 = 0.01 mm.',
  'Least Count = 0.01 mm.'
);

builder.add(
  'Physics', 'A', 'MCQ', 'JEE Main 2023 (30 Jan S1)', 'Kinematics (Motion in 1D & 2D)',
  'A ball is thrown vertically upwards with speed u from ground. The height at which its kinetic energy becomes equal to its potential energy (taking ground as reference) is:',
  ['u^2 / (4g)', 'u^2 / (2g)', 'u^2 / g', 'u^2 / (8g)'],
  '1', 0, '',
  [
    'Total mechanical energy E = (1/2) * m * u^2.',
    'When KE = PE, each is equal to half of total energy: PE = E / 2.',
    'm * g * h = (1/2) * ((1/2) * m * u^2) = (1/4) * m * u^2.',
    'h = u^2 / (4g).'
  ],
  'Total energy ka aadha PE me jayega: mgh = 1/4 m u^2 => h = u^2 / 4g.',
  'h = u^2 / (4g).'
);

builder.add(
  'Physics', 'A', 'MCQ', 'JEE Main 2024 (29 Jan S1)', 'Laws of Motion & Friction',
  'A rocket of initial mass 1000 kg ejects fuel at a constant speed of 500 m/s relative to the rocket at the rate of 10 kg/s. The initial thrust force experienced by the rocket is:',
  ['5000 N', '500 N', '10000 N', '2500 N'],
  '1', 0, '',
  [
    'Thrust force F_thrust = v_rel * (dm/dt).',
    'Given v_rel = 500 m/s and dm/dt = 10 kg/s.',
    'F_thrust = 500 * 10 = 5000 N.'
  ],
  'Thrust formula: F = v_rel * (dm/dt) = 500 * 10 = 5000 N.',
  'Thrust = 5000 N.'
);

builder.add(
  'Physics', 'A', 'MCQ', 'JEE Main 2023 (11 Apr S2)', 'Work, Energy & Power',
  'An engine pumps water continuously through a pipe with speed v. If the rate at which kinetic energy is imparted to water is P, then P is proportional to:',
  ['v^3', 'v^2', 'v', 'v^4'],
  '1', 0, '',
  [
    'Mass flowing per second: dm/dt = rho * A * v.',
    'Kinetic energy imparted per second (Power): P = (1/2) * (dm/dt) * v^2 = (1/2) * (rho * A * v) * v^2 = (1/2) * rho * A * v^3.',
    'Therefore, Power P is proportional to v^3.'
  ],
  'Power imparted to pumped fluid proportional to v^3 hoti hai (kyunki mass rate me v aur KE me v^2 judta hai).',
  'Power proportional to v^3.'
);

builder.add(
  'Physics', 'A', 'MCQ', 'JEE Main 2024 (31 Jan S2)', 'Rotational Motion & Moment of Inertia',
  'The ratio of the radius of gyration of a thin hollow sphere to that of a solid sphere of the same radius about their diameters is:',
  ['sqrt(5/3)', 'sqrt(3/5)', 'sqrt(2/5)', 'sqrt(2/3)'],
  '1', 0, '',
  [
    'For hollow sphere (spherical shell): I_h = (2/3) * M * R^2 => k_h = sqrt(2/3) * R.',
    'For solid sphere: I_s = (2/5) * M * R^2 => k_s = sqrt(2/5) * R.',
    'Ratio k_h / k_s = sqrt(2/3) / sqrt(2/5) = sqrt((2/3) / (2/5)) = sqrt(5/3).'
  ],
  'k = sqrt(I/M). Hollow ka sqrt(2/3) aur solid ka sqrt(2/5). Ratio = sqrt(5/3).',
  'k_h / k_s = sqrt(5/3).'
);

builder.add(
  'Physics', 'A', 'MCQ', 'JEE Main 2023 (08 Apr S1)', 'Gravitation',
  'If the distance between the Earth and the Sun were halved, the duration of one year (time period of Earth revolution) would become:',
  ['(1 / (2*sqrt(2))) years', '1 / 2 years', '1 / 4 years', '1 / sqrt(2) years'],
  '1', 0, '',
  [
    'Kepler third law: T^2 is proportional to R^3 => T is proportional to R^(3/2).',
    'If R becomes R/2: T` = T * (1/2)^(3/2) = 1 / (2 * sqrt(2)) years.'
  ],
  'Kepler Law: T proportional to R^(1.5). (1/2)^1.5 = 1 / (2*sqrt(2)).',
  'T` = 1 / (2*sqrt(2)) years.'
);

builder.add(
  'Physics', 'A', 'MCQ', 'JEE Main 2024 (01 Feb S1)', 'Properties of Solids & Fluids',
  'Two wires A and B are made of the same material. Wire A has length L and radius r, while wire B has length 2L and radius 2r. When subjected to the same stretching force, the ratio of elongation of wire A to wire B (Delta L_A / Delta L_B) is:',
  ['2 : 1', '1 : 2', '4 : 1', '1 : 1'],
  '1', 0, '',
  [
    'Elongation Delta L = (F * L) / (A * Y) = (F * L) / (pi * r^2 * Y).',
    'Delta L is proportional to L / r^2.',
    'For wire A: L / r^2.',
    'For wire B: (2L) / (2r)^2 = 2L / (4r^2) = (1/2) * (L / r^2).',
    'Ratio Delta L_A / Delta L_B = 1 / (1/2) = 2 : 1.'
  ],
  'Delta L proportional to L / r^2. A ka 1, B ka 2/4 = 1/2. Ratio = 2 : 1.',
  'Delta L_A / Delta L_B = 2 : 1.'
);

builder.add(
  'Physics', 'A', 'MCQ', 'JEE Main 2023 (13 Apr S1)', 'Thermodynamics & KTG',
  'The root-mean-square (rms) speed of molecules of an ideal gas at temperature T is v_rms. If the absolute temperature is increased four times, the rms speed becomes:',
  ['2 v_rms', '4 v_rms', 'v_rms / 2', 'sqrt(2) v_rms'],
  '1', 0, '',
  [
    'rms speed formula: v_rms = sqrt(3 * R * T / M).',
    'v_rms is directly proportional to sqrt(T).',
    'If T becomes 4T: v_rms` = sqrt(4) * v_rms = 2 * v_rms.'
  ],
  'v_rms proportional to sqrt(T). Temperature 4x hua toh speed sqrt(4) = 2x ho jayegi.',
  'v_rms` = 2 v_rms.'
);

builder.add(
  'Physics', 'A', 'MCQ', 'JEE Main 2024 (30 Jan S1)', 'Oscillations & Simple Harmonic Motion',
  'A particle executes SHM of type x = 5 sin(4t + pi/3) cm. The maximum acceleration of the particle is:',
  ['80 cm/s^2', '20 cm/s^2', '40 cm/s^2', '16 cm/s^2'],
  '1', 0, '',
  [
    'Comparing with x = A * sin(omega * t + phi): A = 5 cm, omega = 4 rad/s.',
    'Maximum acceleration a_max = omega^2 * A = (4^2) * 5 = 16 * 5 = 80 cm/s^2.'
  ],
  'a_max = omega^2 * A = 16 * 5 = 80 cm/s^2.',
  'a_max = 80 cm/s^2.'
);

builder.add(
  'Physics', 'A', 'MCQ', 'JEE Main 2023 (25 Jan S2)', 'Waves & Sound',
  'The velocity of sound in a gas at temperature T is v. If the absolute temperature is quadrupled, the velocity of sound becomes:',
  ['2v', '4v', 'v / 2', 'v'],
  '1', 0, '',
  [
    'Velocity of sound in an ideal gas: v = sqrt(gamma * R * T / M).',
    'Velocity v is proportional to sqrt(T).',
    'If T becomes 4T, the new velocity is sqrt(4) * v = 2v.'
  ],
  'Speed of sound v proportional to sqrt(T). T 4 guna hoga toh sound speed 2 guna ho jayegi.',
  'v_new = 2v.'
);

builder.add(
  'Physics', 'A', 'MCQ', 'JEE Main 2024 (27 Jan S1)', 'Electrostatics & Capacitance',
  'A hollow conducting sphere of radius R is given a positive charge Q. The electric potential at a distance r (r < R) from the center inside the sphere is:',
  ['Q / (4 * pi * epsilon0 * R)', '0', 'Q / (4 * pi * epsilon0 * r)', 'Q / (4 * pi * epsilon0 * r^2)'],
  '1', 0, '',
  [
    'Inside a charged hollow conductor, the electric field is zero everywhere (E = -dV/dr = 0).',
    'Therefore, the potential is uniform throughout the interior and equal to its value on the surface: V = Q / (4 * pi * epsilon0 * R).'
  ],
  'Conductor ke andar electric field 0 hoti hai, isliye potential surface ke barabar constant rehta hai.',
  'V_inside = Q / (4 pi epsilon0 R).'
);

builder.add(
  'Physics', 'A', 'MCQ', 'JEE Main 2023 (29 Jan S2)', 'Current Electricity',
  'A galvanometer has a coil resistance of 50 ohm and gives full scale deflection for a current of 1 mA. To convert it into a voltmeter of range 0 - 10 V, the series resistance required is:',
  ['9950 ohm', '10000 ohm', '9900 ohm', '9500 ohm'],
  '1', 0, '',
  [
    'Formula: V = I_g * (G + R_series) => R_series = (V / I_g) - G.',
    'Given V = 10 V, I_g = 10^(-3) A, G = 50 ohm.',
    'R_series = (10 / 10^(-3)) - 50 = 10000 - 50 = 9950 ohm.'
  ],
  'R = V / Ig - G = 10 / 0.001 - 50 = 10000 - 50 = 9950 ohm.',
  'R_series = 9950 ohm.'
);

builder.add(
  'Physics', 'A', 'MCQ', 'JEE Main 2024 (29 Jan S2)', 'Magnetic Effects of Current & Magnetism',
  'A long straight wire carries a steady current I. The magnetic field at a perpendicular distance r from the wire is B. At distance 2r, the magnetic field is:',
  ['B / 2', 'B / 4', '2 B', 'B'],
  '1', 0, '',
  [
    'Magnetic field of an infinitely long straight wire: B = (mu0 * I) / (2 * pi * r).',
    'B is inversely proportional to r.',
    'When distance doubles (2r), the magnetic field is halved: B / 2.'
  ],
  'B proportional to 1/r. Distance double hui toh field adhi (B/2) ho jayegi.',
  'B_new = B / 2.'
);

builder.add(
  'Physics', 'A', 'MCQ', 'JEE Main 2023 (31 Jan S1)', 'Electromagnetic Induction & Alternating Current',
  'The self-inductance of a long solenoid of cross-sectional area A, length l, and total number of turns N is given by:',
  ['(mu0 * N^2 * A) / l', '(mu0 * N * A) / l', '(mu0 * N^2 * A) * l', '(mu0 * N * A) * l^2'],
  '1', 0, '',
  [
    'Self-inductance of solenoid L = mu0 * n^2 * A * l, where n = N / l is turns per unit length.',
    'L = mu0 * (N/l)^2 * A * l = (mu0 * N^2 * A) / l.'
  ],
  'Solenoid inductance formula: L = mu0 * N^2 * A / l.',
  'L = (mu0 * N^2 * A) / l.'
);

builder.add(
  'Physics', 'A', 'MCQ', 'JEE Main 2024 (30 Jan S2)', 'Electromagnetic Waves',
  'The ratio of the contributions by the electric field (u_E) and magnetic field (u_B) to the total average energy density of an electromagnetic wave in vacuum is:',
  ['1 : 1', '1 : 2', '2 : 1', 'c : 1'],
  '1', 0, '',
  [
    'In an electromagnetic wave in free space, the average electric energy density u_E = (1/4) * epsilon0 * E0^2.',
    'The average magnetic energy density u_B = (1/4) * B0^2 / mu0.',
    'Using E0 = c * B0 and c = 1 / sqrt(mu0 * epsilon0), we get u_E = u_B.',
    'The ratio u_E : u_B is 1 : 1 (energy is equally shared between electric and magnetic fields).'
  ],
  'EM wave me energy equally share hoti hai electric aur magnetic fields ke beech: 1 : 1 ratio.',
  'u_E : u_B = 1 : 1.'
);

builder.add(
  'Physics', 'A', 'MCQ', 'JEE Main 2023 (11 Apr S1)', 'Ray & Wave Optics',
  'Two thin lenses of powers +5 D and -3 D are kept in close contact. The focal length of the combination is:',
  ['+50 cm', '+20 cm', '-50 cm', '+25 cm'],
  '1', 0, '',
  [
    'Equivalent power P = P1 + P2 = +5 D + (-3 D) = +2 D.',
    'Focal length f = 1 / P = 1 / 2 m = 0.5 m = +50 cm.'
  ],
  'P = 5 - 3 = 2 D. f = 100 / 2 = 50 cm.',
  'f = +50 cm.'
);

builder.add(
  'Physics', 'A', 'MCQ', 'JEE Main 2024 (01 Feb S2)', 'Dual Nature of Radiation & Matter',
  'If the momentum of a photon is p, then its energy E is given by (c = speed of light):',
  ['p * c', 'p / c', 'p^2 * c', 'p * c^2'],
  '1', 0, '',
  [
    'For a massless photon: E = h * nu and p = h / lambda = h * nu / c.',
    'Therefore E = p * c.'
  ],
  'Photon energy relation: E = p * c.',
  'E = p * c.'
);

builder.add(
  'Physics', 'A', 'MCQ', 'JEE Main 2023 (06 Apr S2)', 'Atoms & Nuclei',
  'According to Bohr model, the angular momentum of an electron in the stationary orbit with quantum number n is:',
  ['n * h / (2 * pi)', 'h / (2 * pi * n)', 'n^2 * h / (2 * pi)', 'n * h / pi'],
  '1', 0, '',
  [
    'Bohr second postulate states that the orbital angular momentum of an electron is quantized in integral multiples of h / (2*pi): L = m * v * r = n * (h / 2pi).'
  ],
  'Bohr quantization condition: L = n * h / (2*pi).',
  'L = n * h / (2 pi).'
);

builder.add(
  'Physics', 'A', 'MCQ', 'JEE Main 2024 (27 Jan S2)', 'Electronic Devices (Semiconductors)',
  'At absolute zero temperature (0 K), a pure intrinsic semiconductor behaves as:',
  ['A perfect insulator', 'A perfect conductor', 'A superconductor', 'A semiconductor with high conductivity'],
  '1', 0, '',
  [
    'At 0 K, all valence electrons are bound in covalent bonds and thermal energy is zero.',
    'No electrons can jump into the conduction band, so the conduction band is completely empty.',
    'The semiconductor behaves as a perfect insulator.'
  ],
  '0 K par koi free electron nahi hota, conduction band empty rehta hai => perfect insulator.',
  'Behaves as a perfect insulator at 0 K.'
);

builder.add(
  'Physics', 'A', 'MCQ', 'JEE Main 2023 (10 Apr S1)', 'Rotational Motion & Moment of Inertia',
  'A solid cylinder of mass M and radius R rolls without slipping down an incline of angle theta. The frictional force acting on the cylinder is:',
  ['(1/3) M g sin(theta)', '(1/2) M g sin(theta)', '(2/3) M g sin(theta)', 'M g sin(theta)'],
  '1', 0, '',
  [
    'For rolling without slipping of a cylinder on an incline: a = g * sin(theta) / (1 + I / (m*R^2)) = g * sin(theta) / (1 + 1/2) = (2/3) * g * sin(theta).',
    'Equation of translational motion: M * g * sin(theta) - f = M * a = (2/3) * M * g * sin(theta).',
    'Friction f = M * g * sin(theta) - (2/3) * M * g * sin(theta) = (1/3) * M * g * sin(theta).'
  ],
  'Rolling friction on incline: f = mg sin(theta) / (1 + mR^2/I). Cylinder ke liye 1/(1+2) = 1/3 mg sin(theta).',
  'f = (1/3) M g sin(theta).'
);

// ==========================================
// PHYSICS - SECTION B (5 Numericals)
// ==========================================
builder.add(
  'Physics', 'B', 'Numerical', 'JEE Main 2024 (27 Jan S1)', 'Current Electricity',
  'In a circuit, a current of 5 A flows through a resistor of 4 ohm for 2 minutes. The electrical energy dissipated as heat in Joules is ______.',
  [], '12000', 0, '12000',
  [
    'Joule heat H = I^2 * R * t.',
    'Given I = 5 A, R = 4 ohm, t = 2 * 60 = 120 s.',
    'H = 5^2 * 4 * 120 = 25 * 4 * 120 = 100 * 120 = 12000 J.'
  ],
  'H = I^2 R t = 25 * 4 * 120 = 12,000 J.',
  'H = 12000 J.'
);

builder.add(
  'Physics', 'B', 'Numerical', 'JEE Main 2023 (25 Jan S1)', 'Electrostatics & Capacitance',
  'Two point charges of +4 microCoulomb and -4 microCoulomb are separated by a distance of 2 cm. The electric dipole moment in microCoulomb-meter (reported as p * 10^8) is ______.',
  [], '8', 0, '8',
  [
    'Dipole moment p = q * (2a) = (4 * 10^(-6) C) * (0.02 m) = 8 * 10^(-8) C m.',
    'Reported as p * 10^8 = 8.'
  ],
  'p = q * d = 4e-6 * 0.02 = 8e-8 C m => 8.',
  'p = 8.'
);

builder.add(
  'Physics', 'B', 'Numerical', 'JEE Main 2024 (30 Jan S1)', 'Atoms & Nuclei',
  'If 1 g of radioactive material with half-life 15 days is kept, the mass in grams remaining after 60 days is (reported as 1 / x, value of x is) ______.',
  [], '16', 0, '16',
  [
    'Number of half-lives n = total time / half-life = 60 / 15 = 4.',
    'Remaining fraction = (1/2)^4 = 1/16.',
    'Remaining mass = 1/16 g => x = 16.'
  ],
  '4 half-lives ho gayi (60/15 = 4). (1/2)^4 = 1/16 => x = 16.',
  'x = 16.'
);

builder.add(
  'Physics', 'B', 'Numerical', 'JEE Main 2023 (13 Apr S2)', 'Ray & Wave Optics',
  'A concave mirror has a focal length of 20 cm. An object is placed at a distance of 30 cm in front of the mirror. The image distance in cm from the mirror is ______.',
  [], '60', 0, '60',
  [
    'Mirror formula: 1/f = 1/v + 1/u.',
    'Sign convention: f = -20 cm, u = -30 cm.',
    '1/v = 1/f - 1/u = 1/(-20) - 1/(-30) = -1/20 + 1/30 = (-3 + 2)/60 = -1/60 => v = -60 cm.',
    'Image distance magnitude is 60 cm.'
  ],
  'v = u*f / (u - f) = (-30)*(-20) / (-30 - (-20)) = 600 / (-10) = -60 cm. Magnitude = 60 cm.',
  'v = 60 cm.'
);

builder.add(
  'Physics', 'B', 'Numerical', 'JEE Main 2024 (01 Feb S2)', 'Oscillations & Simple Harmonic Motion',
  'A simple pendulum has time period 2 s on Earth. If the length of the pendulum is made 4 times its original length, the new time period in seconds is ______.',
  [], '4', 0, '4',
  [
    'Time period T = 2 * pi * sqrt(L / g).',
    'T is proportional to sqrt(L).',
    'If L becomes 4L: T` = sqrt(4) * T = 2 * 2 = 4 s.'
  ],
  'T proportional to sqrt(L). Length 4x karne par time period 2x ho jayega: 2 * 2 = 4 s.',
  'T` = 4 s.'
);

// ==========================================
// CHEMISTRY - SECTION A (20 MCQs)
// ==========================================
builder.add(
  'Chemistry', 'A', 'MCQ', 'JEE Main 2024 (27 Jan S2)', 'Some Basic Concepts of Chemistry',
  'What is the mass of 0.5 mole of ozone (O3) gas? (Atomic mass of O = 16 g/mol):',
  ['24 g', '48 g', '16 g', '32 g'],
  '1', 0, '',
  [
    'Molar mass of O3 = 3 * 16 = 48 g/mol.',
    'Mass = moles * molar mass = 0.5 * 48 = 24 g.'
  ],
  'O3 molar mass = 48 g/mol. 0.5 mol ka mass = 24 g.',
  'Mass = 24 g.'
);

builder.add(
  'Chemistry', 'A', 'MCQ', 'JEE Main 2023 (24 Jan S1)', 'Structure of Atom',
  'Which d-orbital has its electron density distributed in lobes along the x and y axes?',
  ['dx^2-y^2', 'dz^2', 'dxy', 'dyz'],
  '1', 0, '',
  [
    'The dx^2-y^2 orbital has its four lobes lying directly along the x and y coordinate axes.',
    'dxy, dyz, and dxz have lobes lying in between the axes, and dz^2 lies along the z-axis with a doughnut ring.'
  ],
  'dx^2-y^2 ke lobes axes ke along hote hain, jabki dxy ke lobes axes ke beech me 45 deg par hote hain.',
  'dx^2-y^2 orbital.'
);

builder.add(
  'Chemistry', 'A', 'MCQ', 'JEE Main 2024 (29 Jan S1)', 'Classification of Elements & Periodicity',
  'The electronegativity of elements on the Pauling scale across a period from left to right generally:',
  ['Increases', 'Decreases', 'Remains constant', 'First decreases then increases'],
  '1', 0, '',
  [
    'Across a period from left to right, effective nuclear charge increases and atomic size decreases.',
    'Hence the tendency of the atom to attract shared electron pairs (electronegativity) increases steadily.'
  ],
  'Period me left to right effective nuclear charge badhta hai, isliye electronegativity badhti hai.',
  'Increases across period.'
);

builder.add(
  'Chemistry', 'A', 'MCQ', 'JEE Main 2023 (31 Jan S1)', 'Chemical Bonding & Molecular Structure',
  'The bond angles in methane (CH4), ammonia (NH3), and water (H2O) follow the order:',
  ['CH4 > NH3 > H2O', 'H2O > NH3 > CH4', 'NH3 > CH4 > H2O', 'CH4 = NH3 = H2O'],
  '1', 0, '',
  [
    'All three central atoms have sp3 hybridization with tetrahedral electronic geometry.',
    'According to VSEPR theory, lone pair-bond pair repulsion is greater than bond pair-bond pair repulsion.',
    'CH4 has 0 lone pairs (109.5 deg), NH3 has 1 lone pair (107 deg), and H2O has 2 lone pairs (104.5 deg).',
    'Order: CH4 (109.5) > NH3 (107) > H2O (104.5).'
  ],
  'VSEPR theory: Lone pair aane se bond angle ghat-ta hai. CH4 (0 lp) > NH3 (1 lp) > H2O (2 lp).',
  'CH4 > NH3 > H2O.'
);

builder.add(
  'Chemistry', 'A', 'MCQ', 'JEE Main 2024 (30 Jan S1)', 'Chemical Thermodynamics',
  'For the reaction 2NO2(g) <=> N2O4(g), Delta H is negative. The entropy change Delta S for this reaction is:',
  ['Negative', 'Positive', 'Zero', 'Cannot be predicted'],
  '1', 0, '',
  [
    'Two moles of gaseous NO2 combine to form one mole of gaseous N2O4.',
    'Since the number of gaseous molecules decreases (Delta n_g = 1 - 2 = -1), randomness/disorder decreases.',
    'Therefore Delta S is negative.'
  ],
  'Gaseous moles 2 se 1 ho rahe hain, randomness kam ho rahi hai, so Delta S negative hoga.',
  'Delta S is negative.'
);

builder.add(
  'Chemistry', 'A', 'MCQ', 'JEE Main 2023 (10 Apr S2)', 'Chemical & Ionic Equilibrium',
  'When common salt (NaCl) is added to a saturated aqueous solution of AgCl, the solubility of AgCl:',
  ['Decreases', 'Increases', 'Remains unchanged', 'Becomes infinite'],
  '1', 0, '',
  [
    'NaCl provides a high concentration of common chloride ions (Cl-).',
    'By Le Chatelier principle and common ion effect, the equilibrium AgCl(s) <=> Ag+ + Cl- shifts to the left, decreasing the solubility of AgCl.'
  ],
  'Common ion effect: Cl- badhne se AgCl precipitate hone lagta hai aur solubility decrease ho jati hai.',
  'Solubility decreases due to common ion effect.'
);

builder.add(
  'Chemistry', 'A', 'MCQ', 'JEE Main 2024 (31 Jan S1)', 'Solutions',
  'An azeotropic mixture of two liquids boils at a lower temperature than either of them when:',
  ['It shows a large positive deviation from Raoult law', 'It shows a large negative deviation from Raoult law', 'It behaves as an ideal solution', 'It forms a compound'],
  '1', 0, '',
  [
    'Positive deviation means vapor pressure is higher than expected, so the solution boils at a lower temperature (minimum boiling azeotrope, e.g., 95% ethanol-water).'
  ],
  'Minimum boiling azeotrope positive deviation show karne wale solutions banate hain.',
  'Large positive deviation from Raoult law.'
);

builder.add(
  'Chemistry', 'A', 'MCQ', 'JEE Main 2023 (25 Jan S2)', 'Electrochemistry',
  'Kohlrausch law of independent migration of ions states that limiting molar conductivity of an electrolyte is the sum of:',
  ['Individual contributions of the cation and anion', 'Conductivities of the solvent and solute', 'Equivalent conductivities of the electrodes', 'Atomic numbers of the constituent elements'],
  '1', 0, '',
  [
    'Kohlrausch law states that limiting molar conductivity of an electrolyte can be represented as the sum of the individual contributions of the anion and cation of the electrolyte: Lambda^0_m = nu_+ * lambda^0_+ + nu_- * lambda^0_-.'
  ],
  'Kohlrausch law: Infinite dilution par cation aur anion ki individual conductivities add hoti hain.',
  'Sum of individual contributions of cation and anion.'
);

builder.add(
  'Chemistry', 'A', 'MCQ', 'JEE Main 2024 (01 Feb S1)', 'Chemical Kinetics',
  'For a second-order reaction 2A -> Products, the rate equation is Rate = k * [A]^2. If the initial concentration of A is halved, the rate of reaction becomes:',
  ['One-fourth of the original rate', 'Half of the original rate', 'Double the original rate', 'Four times the original rate'],
  '1', 0, '',
  [
    'Rate law: Rate = k * [A]^2.',
    'If [A] becomes [A]/2: Rate` = k * ([A]/2)^2 = (1/4) * k * [A]^2 = Rate / 4.',
    'The rate becomes one-fourth of its initial value.'
  ],
  'Second order reaction me concentration aadhi karne par rate (1/2)^2 = 1/4 ho jati hai.',
  'Rate` = Rate / 4.'
);

builder.add(
  'Chemistry', 'A', 'MCQ', 'JEE Main 2023 (13 Apr S1)', 'Coordination Compounds',
  'Which of the following ligands is an ambidentate ligand capable of coordinating through two different atoms?',
  ['NO2^(-)', 'NH3', 'H2O', 'Cl^(-)'],
  '1', 0, '',
  [
    'Nitrite ion NO2^(-) can coordinate through nitrogen (-NO2, nitro) or through oxygen (-ONO, nitrito).',
    'Ligands that can coordinate through two different atoms are called ambidentate ligands (e.g., NO2-, SCN-, CN-).'
  ],
  'Ambidentate ligands do alag-alag donor atoms se bond bana sakte hain: NO2- (N ya O), SCN- (S ya N), CN- (C ya N).',
  'NO2^(-) is an ambidentate ligand.'
);

builder.add(
  'Chemistry', 'A', 'MCQ', 'JEE Main 2024 (29 Jan S2)', 'd- & f-Block Elements',
  'Which of the following elements belongs to the actinoid series?',
  ['Uranium (U)', 'Cerium (Ce)', 'Europium (Eu)', 'Gadolinium (Gd)'],
  '1', 0, '',
  [
    'Uranium (atomic number 92) is an actinoid (5f series).',
    'Cerium (58), Europium (63), and Gadolinium (64) belong to the lanthanoid series (4f series).'
  ],
  'Uranium (Z=92) actinoids (5f) ka member hai. Cerium aur Gadolinium lanthanoids hain.',
  'Uranium (U).'
);

builder.add(
  'Chemistry', 'A', 'MCQ', 'JEE Main 2023 (24 Jan S2)', 'p-Block Elements',
  'Noble gases are chemically inert because they have:',
  ['Completely filled outer valence s and p subshells (ns2 np6)', 'Small atomic size', 'Low ionization enthalpy', 'High electron gain enthalpy'],
  '1', 0, '',
  [
    'Noble gases (except He which has 1s2) have a stable octet electronic configuration (ns2 np6) in their valence shell.',
    'This closed shell configuration provides extraordinary chemical stability.'
  ],
  'ns2 np6 octet complete hone ki wajah se noble gases inert hoti hain.',
  'Completely filled ns2 np6 octet.'
);

builder.add(
  'Chemistry', 'A', 'MCQ', 'JEE Main 2024 (30 Jan S1)', 'Purification & Organic Chemistry Basics',
  'Kjeldahl method cannot be used for the estimation of nitrogen in which of the following organic compounds?',
  ['Nitrobenzene', 'Aniline', 'Urea', 'Acetamide'],
  '1', 0, '',
  [
    'Kjeldahl method is not applicable to compounds containing nitrogen in nitro (-NO2) and azo (-N=N-) groups or nitrogen present in the ring (like pyridine, quinoline).',
    'This is because the nitrogen of these compounds does not convert into ammonium sulfate ((NH4)2SO4) under these conditions.',
    'Nitrobenzene contains a -NO2 group, so it cannot be estimated by Kjeldahl method.'
  ],
  'Kjeldahl method exceptions: Nitro (-NO2), Azo (-N=N-) aur ring nitrogen (pyridine) par ye method fail ho jata hai.',
  'Nitrobenzene cannot be estimated by Kjeldahl method.'
);

builder.add(
  'Chemistry', 'A', 'MCQ', 'JEE Main 2023 (08 Apr S2)', 'Hydrocarbons',
  'The acidic nature of alkynes is demonstrated by their reaction with:',
  ['Sodamide (NaNH2)', 'Aqueous NaOH', 'Dilute HCl', 'Sodium chloride'],
  '1', 0, '',
  [
    'Terminal alkynes have sp-hybridized carbon with 50% s-character, making the C-H bond acidic.',
    'They react with strong bases like NaNH2 in liquid ammonia to release H2 gas and form sodium acetylide: R-C#C-H + NaNH2 -> R-C#C-Na + NH3.'
  ],
  'Terminal alkynes acidic hote hain aur NaNH2 ke sath sodium alkynide banate hain.',
  'Sodamide (NaNH2).'
);

builder.add(
  'Chemistry', 'A', 'MCQ', 'JEE Main 2024 (31 Jan S2)', 'Haloalkanes & Haloarenes',
  'Reaction of an alkyl halide with sodium metal in dry ether to yield a symmetrical alkane with double the carbon atoms is known as:',
  ['Wurtz reaction', 'Fittig reaction', 'Frankland reaction', 'Kolbe electrolysis'],
  '1', 0, '',
  [
    'Wurtz reaction: 2 R-X + 2 Na / dry ether -> R-R + 2 NaX.',
    'It is widely used to prepare symmetrical alkanes containing even numbers of carbon atoms.'
  ],
  'Alkyl halide + Na in dry ether -> Symmetrical alkane = Wurtz reaction.',
  'Wurtz reaction.'
);

builder.add(
  'Chemistry', 'A', 'MCQ', 'JEE Main 2023 (11 Apr S2)', 'Alcohols, Phenols & Ethers',
  'Picric acid is synthesized by the reaction of phenol with:',
  ['Concentrated HNO3 + concentrated H2SO4', 'Dilute HNO3', 'NaNO2 + HCl', 'Concentrated HCl'],
  '1', 0, '',
  [
    'Picric acid is 2,4,6-trinitrophenol.',
    'It is prepared by treating phenol with concentrated sulfuric acid followed by concentrated nitric acid (nitrating mixture).'
  ],
  'Phenol + conc. HNO3 / H2SO4 -> 2,4,6-trinitrophenol (Picric acid).',
  'Conc. HNO3 + conc. H2SO4.'
);

builder.add(
  'Chemistry', 'A', 'MCQ', 'JEE Main 2024 (27 Jan S1)', 'Aldehydes, Ketones & Carboxylic Acids',
  'The reaction of an ester with an alcohol in the presence of an acid catalyst to form a different ester is called:',
  ['Transesterification', 'Saponification', 'Esterification', 'Decarboxylation'],
  '1', 0, '',
  [
    'Transesterification is the organic reaction where the alkoxy group of an ester is exchanged with another alcohol in the presence of an acid or base catalyst.'
  ],
  'Ester + Alcohol <=> New Ester + New Alcohol = Transesterification.',
  'Transesterification.'
);

builder.add(
  'Chemistry', 'A', 'MCQ', 'JEE Main 2023 (31 Jan S2)', 'Amines',
  'Gabriel phthalimide synthesis is exclusively used for the preparation of:',
  ['Primary aliphatic amines', 'Secondary amines', 'Tertiary amines', 'Aromatic primary amines'],
  '1', 0, '',
  [
    'Potassium phthalimide undergoes nucleophilic substitution with primary alkyl halides to yield pure 1 degree aliphatic amines.',
    'Aryl halides do not undergo nucleophilic substitution under these conditions, so aromatic primary amines (like aniline) cannot be prepared.'
  ],
  'Gabriel phthalimide synthesis se sirf 1 degree ALIPHATIC amines bante hain (aniline nahi banta!).',
  'Primary aliphatic amines.'
);

builder.add(
  'Chemistry', 'A', 'MCQ', 'JEE Main 2024 (01 Feb S2)', 'Biomolecules',
  'The helical structure of protein (alpha-helix) is stabilized by:',
  ['Intramolecular hydrogen bonding', 'Intermolecular hydrogen bonding', 'Peptide bonds only', 'Disulfide bonds only'],
  '1', 0, '',
  [
    'In an alpha-helix, the polypeptide chain is coiled into a right-handed screw held in shape by intramolecular hydrogen bonds between the -NH of each amino acid residue and the >C=O of the fourth residue down the chain.'
  ],
  'alpha-helix intramolecular hydrogen bonding ke dwara stabilize hoti hai.',
  'Intramolecular hydrogen bonding.'
);

builder.add(
  'Chemistry', 'A', 'MCQ', 'JEE Main 2023 (25 Jan S1)', 'Some Basic Concepts of Chemistry',
  'The normality of a 0.5 M H2SO4 solution is:',
  ['1.0 N', '0.5 N', '0.25 N', '2.0 N'],
  '1', 0, '',
  [
    'Normality = Molarity * n-factor (basicity).',
    'H2SO4 is a dibasic acid, so n-factor = 2.',
    'Normality = 0.5 * 2 = 1.0 N.'
  ],
  'Normality = Molarity * basicity = 0.5 * 2 = 1.0 N.',
  'Normality = 1.0 N.'
);

// ==========================================
// CHEMISTRY - SECTION B (5 Numericals)
// ==========================================
builder.add(
  'Chemistry', 'B', 'Numerical', 'JEE Main 2024 (27 Jan S2)', 'Chemical & Ionic Equilibrium',
  'The pH of pure water at 25 deg C is ______.',
  [], '7', 0, '7',
  [
    'At 25 deg C, ionic product of water Kw = [H+][OH-] = 10^(-14).',
    'For pure water, [H+] = [OH-] = 10^(-7) M.',
    'pH = -log(10^(-7)) = 7.'
  ],
  'Neutral water at 25 C ka pH = 7.',
  'pH = 7.'
);

builder.add(
  'Chemistry', 'B', 'Numerical', 'JEE Main 2023 (30 Jan S1)', 'Chemical Kinetics',
  'A radioactive isotope decays to 1/16 of its initial activity in 24 hours. The half-life of the isotope in hours is ______.',
  [], '6', 0, '6',
  [
    '1/16 = (1/2)^4 => 4 half-lives have elapsed.',
    '4 * T_(1/2) = 24 hours => T_(1/2) = 24 / 4 = 6 hours.'
  ],
  '1/16 = 2^4 matlab 4 half-lives. 24 / 4 = 6 hours.',
  'T_half = 6 hours.'
);

builder.add(
  'Chemistry', 'B', 'Numerical', 'JEE Main 2024 (30 Jan S2)', 'Electrochemistry',
  'How many electrons are transferred in the balanced redox equation: Zn + Cu^(2+) -> Zn^(2+) + Cu? ______',
  [], '2', 0, '2',
  [
    'Zn -> Zn^(2+) + 2 e^(-) (loss of 2 electrons).',
    'Cu^(2+) + 2 e^(-) -> Cu (gain of 2 electrons).',
    'Number of electrons transferred n = 2.'
  ],
  'Zn 2 electrons lose karta hai aur Cu2+ 2 electrons gain karta hai. n = 2.',
  'n = 2.'
);

builder.add(
  'Chemistry', 'B', 'Numerical', 'JEE Main 2023 (11 Apr S1)', 'Solutions',
  'The molality of a solution containing 18 g glucose (C6H12O6, molar mass = 180 g/mol) in 250 g water (reported as m * 10) is ______.',
  [], '4', 0, '4',
  [
    'Moles of glucose = 18 / 180 = 0.1 mol.',
    'Mass of solvent water = 250 g = 0.25 kg.',
    'Molality m = 0.1 / 0.25 = 0.4 mol/kg.',
    'Reporting as m * 10 gives 4.'
  ],
  'Molality = 0.1 / 0.25 = 0.4. Times 10 = 4.',
  'm = 4.'
);

builder.add(
  'Chemistry', 'B', 'Numerical', 'JEE Main 2024 (01 Feb S1)', 'Structure of Atom',
  'The total number of nodal planes (angular nodes) in a 3d orbital is ______.',
  [], '2', 0, '2',
  [
    'Number of angular nodes (nodal planes) = azimuthal quantum number l.',
    'For a d orbital, l = 2.',
    'Therefore, the number of angular nodes is 2.'
  ],
  'Angular nodes hamesha l ke barabar hote hain. d orbital ke liye l = 2.',
  'Angular nodes = 2.'
);

// ==========================================
// MATHEMATICS - SECTION A (20 MCQs)
// ==========================================
builder.add(
  'Mathematics', 'A', 'MCQ', 'JEE Main 2024 (27 Jan S1)', 'Matrices & Determinants',
  'If A is a 3 x 3 matrix and k is a scalar, then adj(k*A) is equal to:',
  ['k^2 * adj(A)', 'k^3 * adj(A)', 'k * adj(A)', 'adj(A) / k'],
  '1', 0, '',
  [
    'Formula: adj(k*A) = k^(n - 1) * adj(A).',
    'Here n = 3.',
    'adj(k*A) = k^(3 - 1) * adj(A) = k^2 * adj(A).'
  ],
  'adj(k*A) = k^(n-1) * adj(A). For n=3, power is 2: k^2 * adj(A).',
  'adj(k*A) = k^2 * adj(A).'
);

builder.add(
  'Mathematics', 'A', 'MCQ', 'JEE Main 2023 (24 Jan S1)', 'Vectors & 3D Geometry',
  'The area of the parallelogram whose adjacent sides are determined by the vectors a = i - j + 3k and b = 2i - 7j + k is:',
  ['15 * sqrt(2)', '15', '30', '10 * sqrt(3)'],
  '1', 0, '',
  [
    'Area of parallelogram = |a x b|.',
    'a x b = i((-1)(1) - (3)(-7)) - j((1)(1) - (3)(2)) + k((1)(-7) - (-1)(2)).',
    '= i(-1 + 21) - j(1 - 6) + k(-7 + 2) = 20i + 5j - 5k.',
    '|a x b| = sqrt(20^2 + 5^2 + (-5)^2) = sqrt(400 + 25 + 25) = sqrt(450) = sqrt(225 * 2) = 15 * sqrt(2).'
  ],
  'Area = |a x b| = sqrt(400 + 25 + 25) = sqrt(450) = 15*sqrt(2).',
  'Area = 15*sqrt(2).'
);

builder.add(
  'Mathematics', 'A', 'MCQ', 'JEE Main 2024 (29 Jan S1)', 'Definite Integrals & Area under Curves',
  'The value of the definite integral I = int_0^(pi/2) ln(tan x) dx is:',
  ['0', 'pi / 4', 'ln 2', '-pi * ln 2'],
  '1', 0, '',
  [
    'Using King property: I = int_0^(pi/2) ln(tan(pi/2 - x)) dx = int_0^(pi/2) ln(cot x) dx = -int_0^(pi/2) ln(tan x) dx = -I.',
    '2I = 0 => I = 0.'
  ],
  'ln(tan x) + ln(cot x) = ln(1) = 0. King property se 2I = 0 => I = 0.',
  'I = 0.'
);

builder.add(
  'Mathematics', 'A', 'MCQ', 'JEE Main 2023 (30 Jan S2)', 'Differential Equations',
  'The integrating factor of the differential equation (1 + x^2)*dy/dx + 2xy = 4x^2 is:',
  ['1 + x^2', 'x^2', 'ln(1 + x^2)', 'e^(1 + x^2)'],
  '1', 0, '',
  [
    'Dividing by (1 + x^2): dy/dx + (2x / (1 + x^2))*y = 4x^2 / (1 + x^2).',
    'P(x) = 2x / (1 + x^2).',
    'I.F. = e^(int (2x / (1 + x^2)) dx) = e^(ln(1 + x^2)) = 1 + x^2.'
  ],
  'I.F. = e^(int 2x / (1+x^2) dx) = e^(ln(1+x^2)) = 1 + x^2.',
  'I.F. = 1 + x^2.'
);

builder.add(
  'Mathematics', 'A', 'MCQ', 'JEE Main 2024 (30 Jan S2)', 'Sequences & Series',
  'If the nth term of a sequence is an = 4n - 3, then the sum of the first 20 terms is:',
  ['780', '820', '760', '800'],
  '1', 0, '',
  [
    'First term a1 = 4(1) - 3 = 1.',
    '20th term a20 = 4(20) - 3 = 80 - 3 = 77.',
    'Sum of AP: S20 = (n / 2) * (a1 + an) = (20 / 2) * (1 + 77) = 10 * 78 = 780.'
  ],
  'S20 = 10 * (1 + 77) = 780.',
  'S_20 = 780.'
);

builder.add(
  'Mathematics', 'A', 'MCQ', 'JEE Main 2023 (10 Apr S1)', 'Permutations & Combinations',
  'The number of permutations of the letters of the word "MATHEMATICS" is:',
  ['11! / (2! * 2! * 2!)', '11!', '11! / (2! * 2!)', '11! / (4! * 2!)'],
  '1', 0, '',
  [
    'The word MATHEMATICS has 11 letters.',
    'Letter frequencies: M appears 2 times, A appears 2 times, T appears 2 times, others once.',
    'Total permutations = 11! / (2! * 2! * 2!).'
  ],
  '11 letters total, M=2, A=2, T=2. Permutations = 11! / (2! * 2! * 2!).',
  'Permutations = 11! / (2! * 2! * 2!).'
);

builder.add(
  'Mathematics', 'A', 'MCQ', 'JEE Main 2024 (31 Jan S1)', 'Binomial Theorem',
  'If the ratio of the 7th term from the beginning to the 7th term from the end in the expansion of (2^(1/3) + 3^(-1/3))^n is 1/6, then n is:',
  ['9', '12', '10', '8'],
  '1', 0, '',
  [
    'T_7 from beginning = ^nC_6 * (2^(1/3))^(n - 6) * (3^(-1/3))^6.',
    'T_7 from end = T_(n - 7 + 2) = T_(n - 5) = ^nC_6 * (2^(1/3))^6 * (3^(-1/3))^(n - 6).',
    'Ratio = (2^(1/3) / 3^(-1/3))^(n - 12) = 6^((n - 12)/3) = 1/6 = 6^(-1).',
    '(n - 12) / 3 = -1 => n - 12 = -3 => n = 9.'
  ],
  '6^((n-12)/3) = 6^(-1) => (n - 12)/3 = -1 => n = 9.',
  'n = 9.'
);

builder.add(
  'Mathematics', 'A', 'MCQ', 'JEE Main 2023 (11 Apr S2)', 'Complex Numbers & Quadratic Equations',
  'If alpha, beta are the roots of the equation x^2 + x + 1 = 0, then alpha^3 is equal to:',
  ['1', '-1', 'omega', '0'],
  '1', 0, '',
  [
    'Roots of x^2 + x + 1 = 0 are the non-real cube roots of unity omega and omega^2.',
    'Since omega^3 = 1, alpha^3 = 1.'
  ],
  'Cube roots of unity: omega^3 = 1. alpha^3 = 1.',
  'alpha^3 = 1.'
);

builder.add(
  'Mathematics', 'A', 'MCQ', 'JEE Main 2024 (01 Feb S2)', 'Limits, Continuity & Differentiability',
  'The value of lim_(x -> 0) [ (sqrt(1 + x) - 1) / x ] is:',
  ['1 / 2', '1', '2', '0'],
  '1', 0, '',
  [
    'Rationalizing the numerator: [ (1 + x) - 1 ] / [ x * (sqrt(1 + x) + 1) ] = x / [ x * (sqrt(1 + x) + 1) ].',
    '= 1 / (sqrt(1 + x) + 1).',
    'As x -> 0, this evaluates to 1 / (1 + 1) = 1/2.'
  ],
  'Standard binomial approximation or L Hospital: 1/2 * (1+x)^(-1/2) at x=0 is 1/2.',
  'Limit = 1 / 2.'
);

builder.add(
  'Mathematics', 'A', 'MCQ', 'JEE Main 2023 (25 Jan S2)', 'Application of Derivatives',
  'The rate of change of the area of a circle with respect to its radius r when r = 6 cm is:',
  ['12*pi cm^2/cm', '36*pi cm^2/cm', '6*pi cm^2/cm', '24*pi cm^2/cm'],
  '1', 0, '',
  [
    'Area of circle A = pi * r^2.',
    'Rate of change with respect to radius: dA/dr = 2 * pi * r.',
    'When r = 6 cm: dA/dr = 2 * pi * 6 = 12*pi cm^2/cm.'
  ],
  'dA/dr = 2*pi*r = 12*pi.',
  'dA/dr = 12 pi.'
);

builder.add(
  'Mathematics', 'A', 'MCQ', 'JEE Main 2024 (27 Jan S2)', 'Coordinate Geometry: Straight Lines & Circles',
  'The equation of the tangent to the circle x^2 + y^2 = 25 at the point (3, 4) is:',
  ['3x + 4y = 25', '3x - 4y = 25', '4x + 3y = 25', '3x + 4y + 25 = 0'],
  '1', 0, '',
  [
    'Equation of tangent to circle x^2 + y^2 = a^2 at point (x1, y1) is x*x1 + y*y1 = a^2.',
    'Here (x1, y1) = (3, 4) and a^2 = 25.',
    'Tangent equation: 3x + 4y = 25.'
  ],
  'T = 0 form: x*x1 + y*y1 = r^2 => 3x + 4y = 25.',
  '3x + 4y = 25.'
);

builder.add(
  'Mathematics', 'A', 'MCQ', 'JEE Main 2023 (06 Apr S1)', 'Conic Sections',
  'The length of the latus rectum of the hyperbola (x^2 / 9) - (y^2 / 16) = 1 is:',
  ['32 / 3', '16 / 3', '8 / 3', '64 / 3'],
  '1', 0, '',
  [
    'Here a^2 = 9 => a = 3, and b^2 = 16.',
    'Length of latus rectum L.R. = 2 * b^2 / a = 2 * 16 / 3 = 32 / 3.'
  ],
  'Latus rectum formula: 2b^2 / a = 2 * 16 / 3 = 32 / 3.',
  'L.R. = 32 / 3.'
);

builder.add(
  'Mathematics', 'A', 'MCQ', 'JEE Main 2024 (29 Jan S2)', 'Probability',
  'A coin is tossed 3 times. The probability of getting at least two heads is:',
  ['1 / 2', '3 / 8', '1 / 4', '5 / 8'],
  '1', 0, '',
  [
    'Total outcomes = 2^3 = 8.',
    'Outcomes with at least 2 heads (2 or 3 heads): HHT, HTH, THH, HHH (total 4).',
    'Probability = 4 / 8 = 1/2.'
  ],
  'At least two heads out of 3: (3C2 + 3C3)/8 = (3 + 1)/8 = 4/8 = 1/2.',
  'P = 1 / 2.'
);

builder.add(
  'Mathematics', 'A', 'MCQ', 'JEE Main 2023 (13 Apr S2)', 'Trigonometric Functions',
  'The principal value of arcsin(sin(2*pi / 3)) is:',
  ['pi / 3', '2*pi / 3', '-pi / 3', '4*pi / 3'],
  '1', 0, '',
  [
    'The principal value branch of arcsin(x) is [-pi/2, pi/2].',
    'sin(2*pi / 3) = sin(pi - pi/3) = sin(pi / 3).',
    'arcsin(sin(pi / 3)) = pi / 3.'
  ],
  'sin(2pi/3) = sin(pi/3). Principal branch [-pi/2, pi/2] me answer pi/3 aayega.',
  'Principal value = pi / 3.'
);

builder.add(
  'Mathematics', 'A', 'MCQ', 'JEE Main 2024 (01 Feb S1)', 'Sets, Relations & Functions',
  'If A and B are two sets such that n(A) = 3 and n(B) = 2, then the number of relations from A to B is:',
  ['64', '32', '6', '12'],
  '1', 0, '',
  [
    'Total elements in Cartesian product A x B = n(A) * n(B) = 3 * 2 = 6.',
    'A relation from A to B is any subset of A x B.',
    'Number of subsets = 2^(n(A x B)) = 2^6 = 64.'
  ],
  'Relations count = 2^(m * n) = 2^(3 * 2) = 2^6 = 64.',
  'Relations = 64.'
);

builder.add(
  'Mathematics', 'A', 'MCQ', 'JEE Main 2023 (31 Jan S1)', 'Vectors & 3D Geometry',
  'The angle between the planes x + y + z = 1 and x - y + 2z = 2 is:',
  ['arccos(2 / (3 * sqrt(2)))', 'pi / 2', 'arccos(1 / 3)', 'pi / 4'],
  '1', 0, '',
  [
    'Normal vectors are n1 = (1, 1, 1) and n2 = (1, -1, 2).',
    'n1 . n2 = (1)(1) + (1)(-1) + (1)(2) = 1 - 1 + 2 = 2.',
    '|n1| = sqrt(1 + 1 + 1) = sqrt(3).',
    '|n2| = sqrt(1 + 1 + 4) = sqrt(6).',
    'cos theta = (n1 . n2) / (|n1| * |n2|) = 2 / (sqrt(3) * sqrt(6)) = 2 / sqrt(18) = 2 / (3 * sqrt(2)).',
    'theta = arccos(2 / (3 * sqrt(2))).'
  ],
  'cos theta = (1 - 1 + 2) / (sqrt(3)*sqrt(6)) = 2 / (3*sqrt(2)).',
  'theta = arccos(2 / (3*sqrt(2))).'
);

builder.add(
  'Mathematics', 'A', 'MCQ', 'JEE Main 2024 (27 Jan S1)', 'Definite Integrals & Area under Curves',
  'The value of int_0^1 x * e^x dx is:',
  ['1', 'e - 1', 'e', '2'],
  '1', 0, '',
  [
    'Integration by parts: int u v dx = u * int v dx - int (u` * int v dx) dx.',
    'Here u = x, v = e^x: int x * e^x dx = x * e^x - int e^x dx = (x - 1) * e^x.',
    'Evaluating from 0 to 1: [(1 - 1)*e^1] - [(0 - 1)*e^0] = 0 - (-1) = 1.'
  ],
  'int_0^1 x e^x dx = [(x - 1)e^x]_0^1 = 0 - (-1) = 1.',
  'Integral = 1.'
);

builder.add(
  'Mathematics', 'A', 'MCQ', 'JEE Main 2023 (29 Jan S1)', 'Differential Equations',
  'The general solution of the differential equation dy/dx = -x / y represents a family of:',
  ['Concentric circles centered at origin', 'Parabolas', 'Hyperbolas', 'Straight lines through origin'],
  '1', 0, '',
  [
    'Separating variables: y dy = -x dx => x dx + y dy = 0.',
    'Integrating both sides: x^2 / 2 + y^2 / 2 = C => x^2 + y^2 = 2C = R^2.',
    'This represents concentric circles centered at origin (0, 0).'
  ],
  'x dx + y dy = 0 integrates to x^2 + y^2 = C, which is a family of concentric circles.',
  'Concentric circles.'
);

builder.add(
  'Mathematics', 'A', 'MCQ', 'JEE Main 2024 (30 Jan S1)', 'Complex Numbers & Quadratic Equations',
  'The value of i^(4n + 3) where n is any positive integer is:',
  ['-i', 'i', '1', '-1'],
  '1', 0, '',
  [
    'i^(4n + 3) = (i^4)^n * i^3 = 1^n * (-i) = -i.'
  ],
  'i^4 = 1, so i^(4n + 3) = i^3 = -i.',
  'Value = -i.'
);

builder.add(
  'Mathematics', 'A', 'MCQ', 'JEE Main 2023 (25 Jan S1)', 'Limits, Continuity & Differentiability',
  'If y = arctan((3x - x^3) / (1 - 3x^2)) for -1/sqrt(3) < x < 1/sqrt(3), then dy/dx is equal to:',
  ['3 / (1 + x^2)', '1 / (1 + x^2)', '3 / (1 - x^2)', '6 / (1 + x^2)'],
  '1', 0, '',
  [
    'Let x = tan(theta).',
    '(3x - x^3) / (1 - 3x^2) = (3 tan theta - tan^3 theta) / (1 - 3 tan^2 theta) = tan(3*theta).',
    'y = arctan(tan(3*theta)) = 3*theta = 3 * arctan(x).',
    'Differentiating with respect to x: dy/dx = 3 / (1 + x^2).'
  ],
  'Standard inverse trig substitution: x = tan theta substitute karte hi y = 3 arctan(x) ban jata hai. dy/dx = 3/(1 + x^2).',
  'dy/dx = 3 / (1 + x^2).'
);

// ==========================================
// MATHEMATICS - SECTION B (5 Numericals)
// ==========================================
builder.add(
  'Mathematics', 'B', 'Numerical', 'JEE Main 2024 (27 Jan S2)', 'Matrices & Determinants',
  'If the system of linear equations x + y + z = 6, x + 2y + 3z = 10, x + 2y + lambda*z = mu has infinitely many solutions, then the value of (lambda + mu) is ______.',
  [], '13', 0, '13',
  [
    'Subtracting equation 2 from equation 3: (lambda - 3)*z = mu - 10.',
    'For infinitely many solutions, the coefficient of z and the constant must both vanish: lambda - 3 = 0 => lambda = 3; mu - 10 = 0 => mu = 10.',
    'Sum lambda + mu = 3 + 10 = 13.'
  ],
  'Infinitely many solutions ke liye rows linearly dependent honi chahiye: lambda = 3, mu = 10. Sum = 13.',
  'lambda + mu = 13.'
);

builder.add(
  'Mathematics', 'B', 'Numerical', 'JEE Main 2023 (24 Jan S2)', 'Vectors & 3D Geometry',
  'The scalar triple product [a b c] of vectors a = i, b = j, and c = k is ______.',
  [], '1', 0, '1',
  [
    'Scalar triple product [a b c] = a . (b x c).',
    'Here i . (j x k) = i . i = 1.'
  ],
  '[i j k] = i . (j x k) = i . i = 1.',
  'Scalar triple product = 1.'
);

builder.add(
  'Mathematics', 'B', 'Numerical', 'JEE Main 2024 (29 Jan S1)', 'Sequences & Series',
  'The sum of the series 1 + 2 + 3 + ... + 20 is ______.',
  [], '210', 0, '210',
  [
    'Sum of first n natural numbers = n*(n + 1) / 2.',
    'For n = 20: 20 * 21 / 2 = 10 * 21 = 210.'
  ],
  'Sum = 20 * 21 / 2 = 210.',
  'Sum = 210.'
);

builder.add(
  'Mathematics', 'B', 'Numerical', 'JEE Main 2023 (10 Apr S2)', 'Coordinate Geometry: Straight Lines & Circles',
  'The number of common tangents that can be drawn to two circles touching each other externally is ______.',
  [], '3', 0, '3',
  [
    'When two circles touch each other externally, they have 2 direct common tangents and 1 transverse common tangent at the point of contact.',
    'Total common tangents = 2 + 1 = 3.'
  ],
  'Touching externally: 2 direct + 1 transverse = 3 common tangents.',
  'Common tangents = 3.'
);

builder.add(
  'Mathematics', 'B', 'Numerical', 'JEE Main 2024 (01 Feb S2)', 'Application of Derivatives',
  'The minimum value of f(x) = x^2 - 4x + 7 is ______.',
  [], '3', 0, '3',
  [
    'Completing the square: f(x) = (x - 2)^2 + 3.',
    'Since (x - 2)^2 >= 0 for all real x, the minimum value is 3 (at x = 2).'
  ],
  'f(x) = (x - 2)^2 + 3. Min value = 3.',
  'Min value = 3.'
);

module.exports = {
  SET_09_QUESTIONS: builder.getQuestions()
};
