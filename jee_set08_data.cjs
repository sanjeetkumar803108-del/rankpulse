// RankPulse JEE Main 2026 Official Practice Set 08 (75 High-Yield Frequently Repeated PYQ Patterns)
const { createSetBuilder, registerSet } = require('./set_builder_utils.cjs');
registerSet('jee_set07_data.cjs', 'SET_07_QUESTIONS');

const builder = createSetBuilder(8);

// ==========================================
// PHYSICS - SECTION A (20 MCQs)
// ==========================================
builder.add(
  'Physics', 'A', 'MCQ', 'JEE Main 2024 (27 Jan S1)', 'Units, Dimensions & Errors',
  'The dimensions of Planck constant (h) are the same as that of:',
  ['Angular momentum', 'Linear momentum', 'Energy', 'Power'],
  '1', 0, '',
  [
    'Planck constant h = E / nu = [M L^2 T^(-2)] / [T^(-1)] = [M L^2 T^(-1)].',
    'Angular momentum L = r x p = [L] * [M L T^(-1)] = [M L^2 T^(-1)].',
    'Both have the same dimensional formula [M L^2 T^(-1)].'
  ],
  'Standard NCERT fact: Planck constant aur Angular momentum dono ki dimension [M L^2 T^(-1)] hoti hai.',
  'Dimensions of h = Dimensions of Angular Momentum.'
);

builder.add(
  'Physics', 'A', 'MCQ', 'JEE Main 2023 (25 Jan S2)', 'Kinematics (Motion in 1D & 2D)',
  'A car travels first half of the total distance with speed 40 km/h and the remaining half distance with speed 60 km/h. The average speed of the car for the entire journey is:',
  ['48 km/h', '50 km/h', '45 km/h', '52 km/h'],
  '1', 0, '',
  [
    'When two equal distances are covered with speeds v1 and v2, the average speed is given by the harmonic mean: v_avg = (2 * v1 * v2) / (v1 + v2).',
    'v_avg = (2 * 40 * 60) / (40 + 60) = 4800 / 100 = 48 km/h.'
  ],
  'Equal distance hone par harmonic mean lagta hai: 2*v1*v2 / (v1 + v2) = 2*40*60 / 100 = 48 km/h. Kabhi direct 50 mat mark karna!',
  'v_avg = 2*v1*v2 / (v1 + v2) = 48 km/h.'
);

builder.add(
  'Physics', 'A', 'MCQ', 'JEE Main 2024 (30 Jan S2)', 'Laws of Motion & Friction',
  'A body of mass 10 kg is placed on an inclined plane of inclination 30 deg. If the coefficient of static friction is mu_s = 0.8, the frictional force acting on the body is (take g = 10 m/s^2):',
  ['50 N', '80 N', '40 N', '69.3 N'],
  '1', 0, '',
  [
    'Component of gravity down the incline F_down = m * g * sin(theta) = 10 * 10 * sin(30 deg) = 50 N.',
    'Limiting friction f_lim = mu_s * m * g * cos(theta) = 0.8 * 10 * 10 * cos(30 deg) = 80 * 0.866 = 69.3 N.',
    'Since F_down (50 N) < f_lim (69.3 N), the body does not slip, so static friction equals the driving force: f = 50 N.'
  ],
  'Agar angle of repose se angle of incline kam ho, toh block slip nahi karta aur static friction = mg sin(theta) hota hai!',
  'f = mg sin(30) = 50 N.'
);

builder.add(
  'Physics', 'A', 'MCQ', 'JEE Main 2023 (29 Jan S1)', 'Work, Energy & Power',
  'A spring of force constant k is cut into two equal halves. The spring constant of each half is:',
  ['2k', 'k / 2', 'k', '4k'],
  '1', 0, '',
  [
    'Spring constant is inversely proportional to natural length: k * L = constant.',
    'When length becomes L/2, the new spring constant becomes k` = 2k.'
  ],
  'Spring ko adha cut karne se stiffness double ho jati hai: k_half = 2k.',
  'k_half = 2k.'
);

builder.add(
  'Physics', 'A', 'MCQ', 'JEE Main 2024 (29 Jan S2)', 'Rotational Motion & Moment of Inertia',
  'A disc of mass M and radius R rotates about its central axis with angular velocity omega. Its rotational kinetic energy is:',
  ['(1/4) M R^2 omega^2', '(1/2) M R^2 omega^2', 'M R^2 omega^2', '(1/8) M R^2 omega^2'],
  '1', 0, '',
  [
    'Rotational kinetic energy K_rot = (1/2) * I * omega^2.',
    'For a disc about its central perpendicular axis, I = (1/2) * M * R^2.',
    'K_rot = (1/2) * ((1/2) * M * R^2) * omega^2 = (1/4) * M * R^2 * omega^2.'
  ],
  'K_rot = 1/2 * (1/2 MR^2) * omega^2 = (1/4) MR^2 omega^2.',
  'K_rot = (1/4) M R^2 omega^2.'
);

builder.add(
  'Physics', 'A', 'MCQ', 'JEE Main 2023 (31 Jan S2)', 'Gravitation',
  'The orbital velocity of an artificial satellite orbiting close to the surface of the Earth is v0. The escape velocity from the Earth is:',
  ['sqrt(2) * v0', 'v0 / sqrt(2)', '2 * v0', 'v0 / 2'],
  '1', 0, '',
  [
    'Orbital velocity near Earth surface: v0 = sqrt(G * M / R).',
    'Escape velocity from Earth surface: v_e = sqrt(2 * G * M / R) = sqrt(2) * v0.'
  ],
  'Escape velocity orbital velocity se sqrt(2) times (41.4% zyada) hoti hai: v_e = sqrt(2) * v0.',
  'v_e = sqrt(2) * v0.'
);

builder.add(
  'Physics', 'A', 'MCQ', 'JEE Main 2024 (31 Jan S1)', 'Properties of Solids & Fluids',
  'Water rises to a height h in a capillary tube of radius r. If the radius of the capillary tube is halved, water will rise to a height of:',
  ['2h', 'h / 2', '4h', 'h'],
  '1', 0, '',
  [
    'Jurin law for capillary rise: h = (2 * T * cos theta) / (r * rho * g).',
    'Therefore, capillary rise height is inversely proportional to radius: h * r = constant.',
    'If r becomes r/2, h becomes 2h.'
  ],
  'Jurin law: h proportional to 1/r. Radius adha hoga toh height double (2h) ho jayegi.',
  'h_new = 2h.'
);

builder.add(
  'Physics', 'A', 'MCQ', 'JEE Main 2023 (11 Apr S1)', 'Thermodynamics & KTG',
  'In an isobaric process, the ratio of heat supplied dQ to work done dW for a diatomic gas (gamma = 7/5) is:',
  ['7 / 2', '5 / 2', '7 / 5', '2 / 7'],
  '1', 0, '',
  [
    'At constant pressure, dQ = n * Cp * dT, and dW = P * dV = n * R * dT.',
    'Ratio dQ / dW = (n * Cp * dT) / (n * R * dT) = Cp / R.',
    'For a diatomic gas, Cp = (7/2)*R.',
    'Therefore dQ / dW = (7/2 * R) / R = 7/2.'
  ],
  'Isobaric process me dQ = n Cp dT aur dW = n R dT. Ratio = Cp / R = 7/2 for diatomic gas.',
  'dQ / dW = Cp / R = 7/2.'
);

builder.add(
  'Physics', 'A', 'MCQ', 'JEE Main 2024 (01 Feb S1)', 'Oscillations & Simple Harmonic Motion',
  'The total mechanical energy of a harmonic oscillator of mass m executing SHM with angular frequency omega and amplitude A is:',
  ['(1/2) m omega^2 A^2', 'm omega^2 A^2', '(1/4) m omega^2 A^2', '(1/2) m omega A^2'],
  '1', 0, '',
  [
    'Total energy in SHM is the sum of kinetic and potential energies: E = (1/2) * k * A^2.',
    'Since k = m * omega^2, E = (1/2) * m * omega^2 * A^2.'
  ],
  'SHM total energy formula: E = 1/2 m omega^2 A^2.',
  'E = (1/2) m omega^2 A^2.'
);

builder.add(
  'Physics', 'A', 'MCQ', 'JEE Main 2023 (06 Apr S1)', 'Waves & Sound',
  'A sound wave of frequency 500 Hz travels in air at a speed of 350 m/s. The phase difference between two points separated by a distance of 17.5 cm along the wave direction is:',
  ['pi / 2 rad', 'pi rad', 'pi / 4 rad', '2*pi rad'],
  '1', 0, '',
  [
    'Wavelength lambda = v / f = 350 / 500 = 0.7 m = 70 cm.',
    'Phase difference Delta phi = (2 * pi / lambda) * Delta x.',
    'Here Delta x = 17.5 cm = 70 / 4 = lambda / 4.',
    'Delta phi = (2 * pi / lambda) * (lambda / 4) = pi / 2 rad.'
  ],
  'lambda = 70 cm. Path difference 17.5 cm = lambda / 4. Phase difference = 2pi / 4 = pi / 2 rad.',
  'Delta phi = pi / 2.'
);

builder.add(
  'Physics', 'A', 'MCQ', 'JEE Main 2024 (27 Jan S2)', 'Electrostatics & Capacitance',
  'The work done in rotating an electric dipole of dipole moment p in a uniform electric field E from theta = 0 deg (stable equilibrium) to theta = 180 deg is:',
  ['2 p E', 'p E', '0', '-p E'],
  '1', 0, '',
  [
    'Potential energy of dipole: U(theta) = -p * E * cos(theta).',
    'Work done by external agent: W = U(180 deg) - U(0 deg) = (-pE cos 180) - (-pE cos 0) = (+pE) - (-pE) = 2 p E.'
  ],
  'W = pE(cos theta1 - cos theta2) = pE(1 - (-1)) = 2 pE.',
  'W = 2 p E.'
);

builder.add(
  'Physics', 'A', 'MCQ', 'JEE Main 2023 (10 Apr S2)', 'Current Electricity',
  'In a potentiometer arrangement, a cell of EMF 1.5 V gives a balance point at 60 cm. If another cell gives a balance point at 80 cm on the same wire, its EMF is:',
  ['2.0 V', '2.5 V', '1.8 V', '3.0 V'],
  '1', 0, '',
  [
    'Potentiometer principle: E1 / E2 = l1 / l2.',
    '1.5 / E2 = 60 / 80 = 3 / 4.',
    'E2 = 1.5 * (4 / 3) = 2.0 V.'
  ],
  'Direct proportionality: E2 = 1.5 * (80 / 60) = 2.0 V.',
  'E2 = 2.0 V.'
);

builder.add(
  'Physics', 'A', 'MCQ', 'JEE Main 2024 (30 Jan S1)', 'Magnetic Effects of Current & Magnetism',
  'A circular loop of radius R carries current I. The magnetic dipole moment associated with the loop is:',
  ['I * pi * R^2', '2 * pi * R * I', 'I / (pi * R^2)', 'mu0 * I * R'],
  '1', 0, '',
  [
    'Magnetic dipole moment of a current carrying planar loop is M = I * A.',
    'For a circular loop of radius R, Area A = pi * R^2.',
    'Therefore M = I * pi * R^2.'
  ],
  'Dipole moment M = I * Area = I * pi * R^2.',
  'M = I * pi * R^2.'
);

builder.add(
  'Physics', 'A', 'MCQ', 'JEE Main 2023 (13 Apr S1)', 'Electromagnetic Induction & Alternating Current',
  'In an AC circuit, the instantaneous voltage and current are V = 100 sin(100t) V and I = 100 sin(100t + pi/3) mA. The average power dissipated in the circuit is:',
  ['2.5 W', '5 W', '10 W', '0 W'],
  '1', 0, '',
  [
    'V_rms = 100 / sqrt(2) V.',
    'I_rms = (100 * 10^(-3)) / sqrt(2) A = 0.1 / sqrt(2) A.',
    'Phase angle phi = pi / 3 => cos(phi) = cos(60 deg) = 1/2.',
    'Average power P_avg = V_rms * I_rms * cos(phi) = (100 / sqrt(2)) * (0.1 / sqrt(2)) * (1/2) = (10 / 2) * (1/2) = 2.5 W.'
  ],
  'P_avg = (V0 * I0 / 2) * cos phi = (100 * 0.1 / 2) * cos 60 = 5 * 0.5 = 2.5 W.',
  'P_avg = 2.5 W.'
);

builder.add(
  'Physics', 'A', 'MCQ', 'JEE Main 2024 (01 Feb S2)', 'Electromagnetic Waves',
  'The electric field of an electromagnetic wave in free space is given by E_y = 30 cos(10^8 t - k*x) N/C. The speed of the wave in vacuum is 3 x 10^8 m/s. The wavenumber k is:',
  ['0.33 rad/m', '3 rad/m', '3 x 10^8 rad/m', '10^8 rad/m'],
  '1', 0, '',
  [
    'Speed of wave c = omega / k => k = omega / c.',
    'Given omega = 10^8 rad/s, c = 3 * 10^8 m/s.',
    'k = 10^8 / (3 * 10^8) = 1/3 rad/m ~= 0.33 rad/m.'
  ],
  'k = omega / c = 10^8 / (3 * 10^8) = 1/3 = 0.33 rad/m.',
  'k = 0.33 rad/m.'
);

builder.add(
  'Physics', 'A', 'MCQ', 'JEE Main 2023 (24 Jan S2)', 'Ray & Wave Optics',
  'A convex lens of focal length 15 cm forms a virtual image 3 times the size of the object. The distance of the object from the lens is:',
  ['10 cm', '20 cm', '5 cm', '15 cm'],
  '1', 0, '',
  [
    'For virtual image in convex lens, magnification m = +3.',
    'Magnification m = v / u => v = 3u.',
    'Lens formula: 1/f = 1/v - 1/u => 1/15 = 1/(3u) - 1/u = (1 - 3) / (3u) = -2 / (3u).',
    '3u = -30 => u = -10 cm. The object distance is 10 cm.'
  ],
  'Virtual image me magnification positive hota hai: m = 3 = f / (f + u) => 3 = 15 / (15 + u) => 45 + 3u = 15 => 3u = -30 => u = -10 cm.',
  'u = 10 cm.'
);

builder.add(
  'Physics', 'A', 'MCQ', 'JEE Main 2024 (29 Jan S1)', 'Dual Nature of Radiation & Matter',
  'When the frequency of incident light on a photosensitive metal plate is doubled, the stopping potential:',
  ['Becomes more than double', 'Doubles', 'Remains unchanged', 'Becomes halved'],
  '1', 0, '',
  [
    'Einstein photoelectric equation: e * V0 = h * nu - phi => V0 = (h/e)*nu - phi/e.',
    'When frequency is doubled: V0` = (h/e)*(2*nu) - phi/e = 2 * ((h/e)*nu - phi/e) + phi/e = 2 * V0 + phi/e.',
    'Since phi/e > 0, the new stopping potential V0` is strictly more than double of V0.'
  ],
  'V0` = 2*V0 + phi/e. Positive term add ho raha hai, so new stopping potential strictly more than double hoga.',
  'Stopping potential becomes more than double.'
);

builder.add(
  'Physics', 'A', 'MCQ', 'JEE Main 2023 (25 Jan S1)', 'Atoms & Nuclei',
  'The ratio of the longest wavelength in the Lyman series to the longest wavelength in the Balmer series of hydrogen atom is:',
  ['5 / 27', '27 / 5', '1 / 4', '4 / 9'],
  '1', 0, '',
  [
    'Longest wavelength corresponds to smallest transition energy.',
    'Lyman longest: n = 2 to n = 1: 1 / lambda_L = R * (1/1^2 - 1/2^2) = R * (3/4) => lambda_L = 4 / (3R).',
    'Balmer longest: n = 3 to n = 2: 1 / lambda_B = R * (1/2^2 - 1/3^2) = R * (1/4 - 1/9) = R * (5/36) => lambda_B = 36 / (5R).',
    'Ratio lambda_L / lambda_B = (4 / 3R) / (36 / 5R) = (4 / 3) * (5 / 36) = 5 / 27.'
  ],
  'lambda_Lyman_max / lambda_Balmer_max = (4/3) * (5/36) = 5 / 27. Repeated standard question!',
  'Ratio = 5 / 27.'
);

builder.add(
  'Physics', 'A', 'MCQ', 'JEE Main 2024 (27 Jan S1)', 'Electronic Devices (Semiconductors)',
  'In a common emitter configuration of an n-p-n transistor, the current gain beta is 49. The value of alpha (common base current gain) is:',
  ['0.98', '0.49', '0.99', '1.02'],
  '1', 0, '',
  [
    'Relation between alpha and beta: alpha = beta / (1 + beta).',
    'Given beta = 49.',
    'alpha = 49 / (1 + 49) = 49 / 50 = 0.98.'
  ],
  'alpha = beta / (1 + beta) = 49 / 50 = 0.98.',
  'alpha = 0.98.'
);

builder.add(
  'Physics', 'A', 'MCQ', 'JEE Main 2023 (31 Jan S1)', 'Rotational Motion & Moment of Inertia',
  'Two particles of masses 2 kg and 3 kg are placed on the x-axis at x = 0 and x = 5 m respectively. The center of mass of the system is located at x equal to:',
  ['3 m', '2.5 m', '2 m', '3.5 m'],
  '1', 0, '',
  [
    'x_cm = (m1 * x1 + m2 * x2) / (m1 + m2).',
    '= (2 * 0 + 3 * 5) / (2 + 3) = 15 / 5 = 3 m.'
  ],
  'Center of mass: (0 + 15)/5 = 3 m.',
  'x_cm = 3 m.'
);

// ==========================================
// PHYSICS - SECTION B (5 Numericals)
// ==========================================
builder.add(
  'Physics', 'B', 'Numerical', 'JEE Main 2024 (30 Jan S2)', 'Current Electricity',
  'Three resistors of resistances 4 ohm, 6 ohm, and 12 ohm are connected in parallel. The equivalent resistance in ohms is ______.',
  [], '2', 0, '2',
  [
    '1/R_eq = 1/4 + 1/6 + 1/12 = (3 + 2 + 1) / 12 = 6 / 12 = 1/2.',
    'R_eq = 2 ohm.'
  ],
  '1/4 + 1/6 + 1/12 = 6/12 = 1/2 => R_eq = 2 ohm.',
  'R_eq = 2 ohm.'
);

builder.add(
  'Physics', 'B', 'Numerical', 'JEE Main 2023 (25 Jan S2)', 'Oscillations & Simple Harmonic Motion',
  'A particle executing SHM has maximum speed 10 m/s and maximum acceleration 50 m/s^2. The angular frequency omega in rad/s is ______.',
  [], '5', 0, '5',
  [
    'v_max = omega * A = 10 m/s.',
    'a_max = omega^2 * A = 50 m/s^2.',
    'omega = a_max / v_max = 50 / 10 = 5 rad/s.'
  ],
  'omega = a_max / v_max = 50 / 10 = 5 rad/s.',
  'omega = 5 rad/s.'
);

builder.add(
  'Physics', 'B', 'Numerical', 'JEE Main 2024 (29 Jan S2)', 'Gravitation',
  'At what height h above the Earth surface does acceleration due to gravity become g/4? (Express h as a multiple of Earth radius R, i.e., h = n*R, report n) ______.',
  [], '1', 0, '1',
  [
    'g_h = g / (1 + h/R)^2.',
    'g/4 = g / (1 + h/R)^2 => (1 + h/R)^2 = 4 => 1 + h/R = 2 => h/R = 1 => h = R.',
    'Multiple n = 1.'
  ],
  'g proportional to 1/(R+h)^2. Gravity 1/4 hone ke liye distance 2R honi chahiye, so h = R.',
  'n = 1.'
);

builder.add(
  'Physics', 'B', 'Numerical', 'JEE Main 2023 (11 Apr S2)', 'Dual Nature of Radiation & Matter',
  'The threshold frequency of a metal is 5 x 10^14 Hz. If light of frequency 1.5 x 10^15 Hz is incident on it, the stopping potential in volts is (take h/e = 4.14 x 10^(-15) V s, rounded to nearest integer) ______.',
  [], '4', 0, '4',
  [
    'e * V0 = h * (nu - nu0) => V0 = (h/e) * (nu - nu0).',
    'nu - nu0 = 1.5 * 10^15 - 0.5 * 10^15 = 1.0 * 10^15 Hz.',
    'V0 = (4.14 * 10^(-15)) * (1.0 * 10^15) = 4.14 V.',
    'Rounding to nearest integer gives 4.'
  ],
  'V0 = (h/e) * Delta nu = 4.14e-15 * 1e15 = 4.14 V ~= 4 V.',
  'V0 = 4 V.'
);

builder.add(
  'Physics', 'B', 'Numerical', 'JEE Main 2024 (01 Feb S1)', 'Ray & Wave Optics',
  'A ray of light traveling from a denser medium of refractive index 2 into air suffers total internal reflection. The critical angle in degrees is ______.',
  [], '30', 0, '30',
  [
    'Critical angle formula: sin(theta_c) = 1 / mu = 1 / 2.',
    'theta_c = arcsin(1/2) = 30 deg.'
  ],
  'sin theta_c = 1 / mu = 1/2 => theta_c = 30 deg.',
  'theta_c = 30 deg.'
);

// ==========================================
// CHEMISTRY - SECTION A (20 MCQs)
// ==========================================
builder.add(
  'Chemistry', 'A', 'MCQ', 'JEE Main 2024 (27 Jan S1)', 'Some Basic Concepts of Chemistry',
  'How many atoms of oxygen are present in 4.4 g of CO2 gas? (Molar mass of CO2 = 44 g/mol, N_A = Avogadro number):',
  ['0.2 N_A', '0.1 N_A', '0.4 N_A', 'N_A'],
  '1', 0, '',
  [
    'Moles of CO2 = 4.4 / 44 = 0.1 mol.',
    'Each molecule of CO2 contains 2 oxygen atoms.',
    'Total oxygen atoms = 0.1 * 2 * N_A = 0.2 N_A.'
  ],
  '0.1 mol CO2 me 2 * 0.1 = 0.2 N_A oxygen atoms hote hain.',
  'Atoms = 0.2 N_A.'
);

builder.add(
  'Chemistry', 'A', 'MCQ', 'JEE Main 2023 (29 Jan S2)', 'Structure of Atom',
  'The wavelength of light emitted during the transition of electron from n = 2 to n = 1 in He+ ion is (R = Rydberg constant):',
  ['4 / (3R)', '3R / 4', '1 / (3R)', '3 / (4R)'],
  '1', 0, '',
  [
    'Rydberg formula for hydrogen-like species: 1 / lambda = R * Z^2 * (1/n1^2 - 1/n2^2).',
    'For He+, Z = 2, so Z^2 = 4.',
    '1 / lambda = R * 4 * (1/1^2 - 1/2^2) = R * 4 * (3/4) = 3R.',
    'lambda = 1 / (3R).'
  ],
  '1/lambda = R * Z^2 * (3/4) = R * 4 * (3/4) = 3R => lambda = 1/(3R).',
  'lambda = 1 / (3R).'
);

builder.add(
  'Chemistry', 'A', 'MCQ', 'JEE Main 2024 (30 Jan S1)', 'Classification of Elements & Periodicity',
  'Which of the following is the correct order of increasing ionic radii for the isoelectronic species N^(3-), O^(2-), F^(-), Na^(+)?',
  ['Na^(+) < F^(-) < O^(2-) < N^(3-)', 'N^(3-) < O^(2-) < F^(-) < Na^(+)', 'F^(-) < Na^(+) < O^(2-) < N^(3-)', 'Na^(+) < N^(3-) < O^(2-) < F^(-)'],
  '1', 0, '',
  [
    'All are isoelectronic species with 10 electrons.',
    'As the nuclear charge (atomic number Z) increases, the electrons are pulled tighter, decreasing ionic radius: Na+(Z=11) < F-(Z=9) < O2-(Z=8) < N3-(Z=7).'
  ],
  'Isoelectronic ions me jaise-jaise positive charge badhta hai (ya Z badhta hai), radius kam ho jata hai.',
  'Order: Na+ < F- < O2- < N3-.'
);

builder.add(
  'Chemistry', 'A', 'MCQ', 'JEE Main 2023 (10 Apr S1)', 'Chemical Bonding & Molecular Structure',
  'Which of the following molecules has zero dipole moment due to symmetric molecular geometry?',
  ['BF3', 'NH3', 'NF3', 'H2O'],
  '1', 0, '',
  [
    'BF3 has a trigonal planar geometry (sp2 hybridization, bond angle 120 deg).',
    'The three B-F bond dipole vectors are equal in magnitude and directed symmetrically at 120 deg, canceling each other out completely: mu = 0.',
    'NH3, NF3, and H2O all have lone pairs and asymmetric geometries with non-zero dipole moments.'
  ],
  'BF3 trigonal planar symmetrical molecule hai, iska net dipole moment zero hota hai.',
  'BF3: Net dipole moment = 0.'
);

builder.add(
  'Chemistry', 'A', 'MCQ', 'JEE Main 2024 (27 Jan S2)', 'Chemical Thermodynamics',
  'For an isolated system, the change in entropy Delta S during a spontaneous process is:',
  ['Always positive (> 0)', 'Always negative (< 0)', 'Zero', 'Depends on temperature'],
  '1', 0, '',
  [
    'According to the Second Law of Thermodynamics, any spontaneous process occurring in an isolated system leads to an increase in total entropy: Delta S_isolated > 0.'
  ],
  'Second Law: Isolated system me spontaneous process se entropy hamesha badhti hai (Delta S > 0).',
  'Delta S_isolated > 0.'
);

builder.add(
  'Chemistry', 'A', 'MCQ', 'JEE Main 2023 (25 Jan S1)', 'Chemical & Ionic Equilibrium',
  'The conjugate base of HSO4^(-) is:',
  ['SO4^(2-)', 'H2SO4', 'H3SO4^(+)', 'SO3'],
  '1', 0, '',
  [
    'A conjugate base is formed when an acid loses a proton (H+).',
    'HSO4^(-) - H^(+) -> SO4^(2-).'
  ],
  'H+ remove karne par conjugate base milta hai: HSO4- - H+ = SO4(2-).',
  'Conjugate base = SO4^(2-).'
);

builder.add(
  'Chemistry', 'A', 'MCQ', 'JEE Main 2024 (31 Jan S1)', 'Solutions',
  'Two liquids A and B form an ideal solution. If the vapor pressures of pure A and pure B are 100 mm Hg and 200 mm Hg respectively, the total vapor pressure of an equimolar solution of A and B is:',
  ['150 mm Hg', '120 mm Hg', '180 mm Hg', '300 mm Hg'],
  '1', 0, '',
  [
    'By Raoult law: P_total = x_A * P_A_0 + x_B * P_B_0.',
    'For equimolar solution: x_A = x_B = 0.5.',
    'P_total = 0.5 * 100 + 0.5 * 200 = 50 + 100 = 150 mm Hg.'
  ],
  'Equimolar ideal solution me average vapor pressure hota hai: (100 + 200) / 2 = 150 mm Hg.',
  'P_total = 150 mm Hg.'
);

builder.add(
  'Chemistry', 'A', 'MCQ', 'JEE Main 2023 (11 Apr S1)', 'Electrochemistry',
  'During charging of a lead storage battery:',
  ['PbSO4 at anode is oxidized to PbO2 and at cathode is reduced to Pb', 'Pb is converted to PbSO4', 'Sulfuric acid is consumed', 'Water is produced'],
  '1', 0, '',
  [
    'During recharging, the cell reactions are reversed by applying external electrical energy: PbSO4 is converted back to Pb at cathode (negative plate) and PbO2 at anode (positive plate), regenerating H2SO4.'
  ],
  'Recharging me PbSO4 regenerate hoke Pb aur PbO2 banata hai aur H2SO4 ki density badhti hai.',
  'PbSO4 is converted back to Pb and PbO2.'
);

builder.add(
  'Chemistry', 'A', 'MCQ', 'JEE Main 2024 (29 Jan S2)', 'Chemical Kinetics',
  'The half-life period of a first order reaction is independent of:',
  ['Initial concentration of reactants', 'Temperature', 'Rate constant k', 'Nature of reactants'],
  '1', 0, '',
  [
    'For a first order reaction, t_(1/2) = 0.693 / k.',
    'It depends only on the rate constant k and temperature, but is completely independent of the initial concentration of reactants.'
  ],
  'First order reaction ki half life initial concentration par bilkul depend nahi karti: t1/2 = 0.693/k.',
  'Independent of initial concentration.'
);

builder.add(
  'Chemistry', 'A', 'MCQ', 'JEE Main 2023 (31 Jan S2)', 'Coordination Compounds',
  'Which of the following complexes shows optical isomerism (chirality)?',
  ['cis-[Pt(en)2Cl2]^(2+)', 'trans-[Pt(en)2Cl2]^(2+)', '[Co(NH3)5Cl]^(2+)', 'trans-[Co(NH3)4Cl2]^(+)'],
  '1', 0, '',
  [
    'cis-[Pt(en)2Cl2]^(2+) is asymmetric (lacks a plane of symmetry and center of inversion) and is non-superimposable on its mirror image, showing optical activity.',
    'trans isomers have a plane of symmetry and center of inversion, hence are optically inactive.'
  ],
  'cis-[M(aa)2b2] asymmetric hota hai aur optical isomerism show karta hai. trans isomer symmetrical hone se inactive hota hai.',
  'cis-[Pt(en)2Cl2]^(2+) is optically active.'
);

builder.add(
  'Chemistry', 'A', 'MCQ', 'JEE Main 2024 (01 Feb S1)', 'd- & f-Block Elements',
  'In the reaction of acidified potassium dichromate (K2Cr2O7) with ferrous sulfate (FeSO4), the oxidation state of Chromium changes from:',
  ['+6 to +3', '+7 to +2', '+6 to +4', '+6 to +2'],
  '1', 0, '',
  [
    'Dichromate ion Cr2O7^(2-) contains Cr in +6 oxidation state.',
    'In acidic medium, it is reduced to green chromium(III) ion Cr^(3+): Cr2O7^(2-) + 14 H^(+) + 6 e^(-) -> 2 Cr^(3+) + 7 H2O.',
    'Change in oxidation state is from +6 to +3.'
  ],
  'Cr2O7(2-) (+6) acidic medium me reduce hoke green Cr(3+) (+3) banta hai.',
  '+6 to +3.'
);

builder.add(
  'Chemistry', 'A', 'MCQ', 'JEE Main 2023 (13 Apr S2)', 'p-Block Elements',
  'Among the group 15 hydrides (NH3, PH3, AsH3, SbH3, BiH3), the strongest reducing agent is:',
  ['BiH3', 'NH3', 'PH3', 'AsH3'],
  '1', 0, '',
  [
    'Down the group, the central atom size increases, resulting in longer and weaker E-H bonds.',
    'Bi-H bond is the weakest and easily cleaves to release hydrogen.',
    'Hence BiH3 is the strongest reducing agent in group 15.'
  ],
  'Down the group E-H bond stability ghati hai. Bi-H sabse weak bond hai, isliye BiH3 sabse strong reducing agent hai.',
  'Strongest reducing agent: BiH3.'
);

builder.add(
  'Chemistry', 'A', 'MCQ', 'JEE Main 2024 (30 Jan S2)', 'Purification & Organic Chemistry Basics',
  'Which of the following techniques is most suitable for separating a mixture of two miscible liquids having boiling points that differ by less than 25 deg C?',
  ['Fractional distillation', 'Simple distillation', 'Steam distillation', 'Crystallization'],
  '1', 0, '',
  [
    'Fractional distillation uses a fractionating column that provides multiple condensation-vaporization cycles.',
    'It is specifically used when the boiling point difference between two liquids is small (< 25 deg C).'
  ],
  'Boiling point difference < 25 C hone par Fractional distillation use hota hai.',
  'Fractional distillation.'
);

builder.add(
  'Chemistry', 'A', 'MCQ', 'JEE Main 2023 (06 Apr S2)', 'Hydrocarbons',
  'The ozonolysis of an alkene produces two moles of acetaldehyde (CH3CHO). The original alkene is:',
  ['But-2-ene', 'But-1-ene', 'Ethene', '2-methylpropene'],
  '1', 0, '',
  [
    'Acetaldehyde structure is CH3-CH=O.',
    'Joining the two fragments at the carbonyl double bond: CH3-CH=CH-CH3.',
    'This is symmetrical but-2-ene.'
  ],
  'Do molecules CH3CHO ke carbonyl carbons ko double bond se jodo: CH3-CH=CH-CH3 = But-2-ene.',
  'Alkene = But-2-ene.'
);

builder.add(
  'Chemistry', 'A', 'MCQ', 'JEE Main 2024 (27 Jan S2)', 'Haloalkanes & Haloarenes',
  'In the reaction of ethyl bromide with alcoholic KOH and heat, the mechanism involved and major product formed are:',
  ['E2 mechanism, Ethene', 'E1 mechanism, Ethane', 'SN2 mechanism, Ethanol', 'SN1 mechanism, Ethanol'],
  '1', 0, '',
  [
    'Alcoholic KOH is a strong, bulky base and promotes dehydrohalogenation via a bimolecular elimination (E2) pathway.',
    'CH3-CH2-Br + alc. KOH / Delta -> CH2=CH2 + KBr + H2O.'
  ],
  'Alc. KOH strong base hai jo beta-elimination (E2) karwake ethene banata hai.',
  'E2 mechanism, Ethene.'
);

builder.add(
  'Chemistry', 'A', 'MCQ', 'JEE Main 2023 (24 Jan S1)', 'Alcohols, Phenols & Ethers',
  'The Lucas test is used for distinguishing primary, secondary, and tertiary alcohols based on cloudiness (turbidity) formation with conc. HCl + anhyd. ZnCl2. Tertiary alcohols produce turbidity:',
  ['Immediately', 'Within 5 minutes', 'Only on heating', 'Do not react at all'],
  '1', 0, '',
  [
    'Tertiary alcohols form very stable 3 degree carbocations, reacting instantly with Lucas reagent (conc. HCl + ZnCl2) to form insoluble alkyl chlorides, producing turbidity immediately.'
  ],
  'Lucas test: 3 degree alcohol turant (immediately) turbidity deta hai, 2 degree 5 min me, 1 degree sirf heat karne par.',
  'Immediately.'
);

builder.add(
  'Chemistry', 'A', 'MCQ', 'JEE Main 2024 (31 Jan S2)', 'Aldehydes, Ketones & Carboxylic Acids',
  'The reduction of aldehydes and ketones to corresponding alkanes using zinc amalgam and concentrated HCl is called:',
  ['Clemmensen reduction', 'Wolff-Kishner reduction', 'Rosenmund reduction', 'Stephen reaction'],
  '1', 0, '',
  [
    'Clemmensen reduction converts >C=O groups directly into -CH2- using Zn-Hg and concentrated HCl.',
    'Wolff-Kishner uses hydrazine (NH2NH2) and KOH in basic medium.'
  ],
  'Zn-Hg / conc. HCl reagent ko Clemmensen reduction kehte hain. (Basic medium me Wolff-Kishner hota hai).',
  'Clemmensen reduction.'
);

builder.add(
  'Chemistry', 'A', 'MCQ', 'JEE Main 2023 (10 Apr S2)', 'Amines',
  'The reaction of aniline with nitrous acid (NaNO2 + dil. HCl) at 0 to 5 deg C produces:',
  ['Benzenediazonium chloride', 'Phenol', 'Nitrobenzene', 'Chlorobenzene'],
  '1', 0, '',
  [
    'Primary aromatic amines react with NaNO2 + HCl at 273-278 K (0-5 deg C) to undergo diazotization, forming stable benzenediazonium chloride (C6H5N2+ Cl-).'
  ],
  'Aniline + NaNO2 + HCl at 0-5 C = Diazotization -> Benzenediazonium chloride.',
  'Benzenediazonium chloride.'
);

builder.add(
  'Chemistry', 'A', 'MCQ', 'JEE Main 2024 (29 Jan S1)', 'Biomolecules',
  'Which of the following alpha-amino acids contains a sulfur atom in its side chain?',
  ['Methionine', 'Alanine', 'Glycine', 'Leucine'],
  '1', 0, '',
  [
    'Among the standard proteinogenic amino acids, cysteine and methionine contain a sulfur atom.',
    'Methionine has the side chain -CH2-CH2-S-CH3.',
    'Alanine, glycine, and leucine have hydrocarbon side chains without sulfur.'
  ],
  'Sulfur-containing amino acids sirf do hote hain: Cysteine aur Methionine.',
  'Sulfur-containing amino acid: Methionine.'
);

builder.add(
  'Chemistry', 'A', 'MCQ', 'JEE Main 2023 (25 Jan S2)', 'Some Basic Concepts of Chemistry',
  'The molarity of a solution obtained by mixing 200 mL of 0.5 M HCl with 300 mL of 0.1 M HCl is:',
  ['0.26 M', '0.30 M', '0.40 M', '0.20 M'],
  '1', 0, '',
  [
    'Total millimoles of HCl = M1*V1 + M2*V2 = (0.5 * 200) + (0.1 * 300) = 100 + 30 = 130 mmol.',
    'Total volume V_total = 200 + 300 = 500 mL.',
    'Molarity M_final = 130 / 500 = 0.26 M.'
  ],
  'M_mix = (M1V1 + M2V2) / (V1 + V2) = (100 + 30) / 500 = 130 / 500 = 0.26 M.',
  'M = 0.26 M.'
);

// ==========================================
// CHEMISTRY - SECTION B (5 Numericals)
// ==========================================
builder.add(
  'Chemistry', 'B', 'Numerical', 'JEE Main 2024 (27 Jan S1)', 'Chemical Bonding & Molecular Structure',
  'The bond order of carbon monoxide (CO) molecule according to molecular orbital theory is ______.',
  [], '3', 0, '3',
  [
    'CO has 14 electrons (isoelectronic with N2).',
    'Bond order = (N_b - N_a) / 2 = (10 - 4) / 2 = 3.'
  ],
  'CO 14 electrons rakhta hai, N2 jaisa configuration, bond order = 3.',
  'Bond order = 3.'
);

builder.add(
  'Chemistry', 'B', 'Numerical', 'JEE Main 2023 (29 Jan S1)', 'Chemical Thermodynamics',
  'At what temperature in Kelvin will a reaction become spontaneous if Delta H = 30 kJ/mol and Delta S = 100 J/K mol? ______',
  [], '300', 0, '300',
  [
    'At equilibrium (spontaneity boundary): Delta G = Delta H - T * Delta S = 0.',
    'T = Delta H / Delta S = (30 * 1000 J/mol) / (100 J/K mol) = 300 K.'
  ],
  'T = Delta H / Delta S = 30000 / 100 = 300 K.',
  'T = 300 K.'
);

builder.add(
  'Chemistry', 'B', 'Numerical', 'JEE Main 2024 (30 Jan S1)', 'Solutions',
  'The van t Hoff factor i for complete dissociation of BaCl2 in dilute aqueous solution is ______.',
  [], '3', 0, '3',
  [
    'BaCl2 dissociates as: BaCl2 -> Ba^(2+) + 2 Cl^- (1 + 2 = 3 ions).',
    'For complete dissociation (alpha = 1): i = 1 + (n - 1)*alpha = 1 + (3 - 1)*1 = 3.'
  ],
  'BaCl2 complete dissociation me 3 ions deta hai (1 Ba2+ + 2 Cl-). i = 3.',
  'i = 3.'
);

builder.add(
  'Chemistry', 'B', 'Numerical', 'JEE Main 2023 (11 Apr S2)', 'Coordination Compounds',
  'The oxidation state of nickel in the tetracarbonyl complex [Ni(CO)4] is ______.',
  [], '0', 0, '0',
  [
    'CO (carbonyl) is a neutral ligand with charge 0.',
    'Oxidation state of Ni: x + 4(0) = 0 => x = 0.'
  ],
  'CO neutral ligand hai, so Ni ki oxidation state zero hoti hai.',
  'Oxidation state = 0.'
);

builder.add(
  'Chemistry', 'B', 'Numerical', 'JEE Main 2024 (01 Feb S2)', 'Chemical Kinetics',
  'If the rate constant of a reaction is k = 2.303 x 10^(-3) s^(-1), the time in seconds required for 50% completion of the reaction is (take ln 2 = 0.693, 0.693 / 0.002303 = 300.9, rounded to nearest integer) ______.',
  [], '301', 0, '301',
  [
    'For a first order reaction: t_(1/2) = ln(2) / k = 0.693 / (2.303 * 10^(-3)) = (2.303 * 0.3010) / (2.303 * 10^(-3)) = 301 seconds.'
  ],
  't_half = ln 2 / k = 301 seconds.',
  't_half = 301 s.'
);

// ==========================================
// MATHEMATICS - SECTION A (20 MCQs)
// ==========================================
builder.add(
  'Mathematics', 'A', 'MCQ', 'JEE Main 2024 (27 Jan S1)', 'Matrices & Determinants',
  'If A is a symmetric matrix and B is a skew-symmetric matrix of the same order, then the matrix (A*B - B*A) is always:',
  ['Symmetric matrix', 'Skew-symmetric matrix', 'Null matrix', 'Identity matrix'],
  '1', 0, '',
  [
    'Given A^T = A and B^T = -B.',
    'Let C = AB - BA. Taking transpose:',
    'C^T = (AB - BA)^T = (AB)^T - (BA)^T = B^T * A^T - A^T * B^T.',
    '= (-B)*(A) - (A)*(-B) = -BA + AB = AB - BA = C.',
    'Since C^T = C, the matrix is symmetric.'
  ],
  '(AB - BA)^T = B^T A^T - A^T B^T = (-B)A - A(-B) = -BA + AB = AB - BA. Hence symmetric!',
  'AB - BA is a symmetric matrix.'
);

builder.add(
  'Mathematics', 'A', 'MCQ', 'JEE Main 2023 (25 Jan S1)', 'Vectors & 3D Geometry',
  'If the vectors a = i + 2j + 3k, b = 2i + 4j + 6k, and c = i - j + k are given, the vectors a and b are:',
  ['Collinear (parallel)', 'Perpendicular', 'Coplanar with c only', 'Unit vectors'],
  '1', 0, '',
  [
    'Notice that b = 2*(i + 2j + 3k) = 2*a.',
    'Since b is a scalar multiple of a (b = 2a), the vectors a and b are collinear (parallel).'
  ],
  'b = 2a => proportional direction ratios => parallel / collinear vectors.',
  'Collinear (parallel).'
);

builder.add(
  'Mathematics', 'A', 'MCQ', 'JEE Main 2024 (30 Jan S1)', 'Definite Integrals & Area under Curves',
  'The value of the definite integral I = int_0^1 [ x * (1 - x)^5 ] dx is:',
  ['1 / 42', '1 / 30', '1 / 36', '1 / 20'],
  '1', 0, '',
  [
    'Using King property int_0^1 f(x) dx = int_0^1 f(1 - x) dx.',
    'I = int_0^1 (1 - x) * x^5 dx = int_0^1 (x^5 - x^6) dx = [ x^6/6 - x^7/7 ]_0^1 = 1/6 - 1/7 = 1/42.'
  ],
  'King property lagate hi expression simple polynomial ban jata hai: int(x^5 - x^6) = 1/6 - 1/7 = 1/42.',
  'I = 1 / 42.'
);

builder.add(
  'Mathematics', 'A', 'MCQ', 'JEE Main 2023 (29 Jan S2)', 'Differential Equations',
  'The general solution of the differential equation dy/dx + y = e^(-x) is:',
  ['y * e^x = x + C', 'y = x * e^x + C', 'y * e^(-x) = x + C', 'y = e^x + C'],
  '1', 0, '',
  [
    'Linear differential equation with P = 1, Q = e^(-x).',
    'Integrating factor I.F. = e^(int 1 dx) = e^x.',
    'Solution: y * (I.F.) = int [ Q * (I.F.) ] dx = int [ e^(-x) * e^x ] dx = int 1 dx = x + C.',
    'Therefore y * e^x = x + C.'
  ],
  'I.F. = e^x. y * e^x = int e^(-x) * e^x dx = int 1 dx = x + C.',
  'y * e^x = x + C.'
);

builder.add(
  'Mathematics', 'A', 'MCQ', 'JEE Main 2024 (31 Jan S1)', 'Sequences & Series',
  'If a, b, c are in arithmetic progression (AP), then 2^a, 2^b, 2^c are in:',
  ['Geometric Progression (GP)', 'Arithmetic Progression (AP)', 'Harmonic Progression (HP)', 'Arithmetico-Geometric Progression'],
  '1', 0, '',
  [
    'Since a, b, c are in AP, 2b = a + c.',
    'Consider 2^b / 2^a = 2^(b - a) and 2^c / 2^b = 2^(c - b).',
    'Since b - a = c - b = d, the ratio is constant (2^d).',
    'Hence 2^a, 2^b, 2^c are in Geometric Progression (GP).'
  ],
  'Exponent of AP terms hamesha GP banata hai! Common ratio = 2^d.',
  'Geometric Progression (GP).'
);

builder.add(
  'Mathematics', 'A', 'MCQ', 'JEE Main 2023 (10 Apr S2)', 'Permutations & Combinations',
  'The number of diagonals in a regular polygon with 10 sides (decagon) is:',
  ['35', '45', '20', '25'],
  '1', 0, '',
  [
    'Number of diagonals in an n-sided polygon is given by ^nC_2 - n = n*(n - 3) / 2.',
    'For n = 10: 10 * (10 - 3) / 2 = (10 * 7) / 2 = 35.'
  ],
  'Formula: n(n - 3)/2. 10 * 7 / 2 = 35 diagonals.',
  'Diagonals = 35.'
);

builder.add(
  'Mathematics', 'A', 'MCQ', 'JEE Main 2024 (29 Jan S2)', 'Binomial Theorem',
  'The coefficient of x^3 in the expansion of (1 - 2x)^5 is:',
  ['-80', '80', '-40', '40'],
  '1', 0, '',
  [
    'General term T_(r+1) = ^5C_r * (1)^(5 - r) * (-2x)^r = ^5C_r * (-2)^r * x^r.',
    'For x^3: r = 3.',
    'Coefficient = ^5C_3 * (-2)^3 = 10 * (-8) = -80.'
  ],
  'r = 3 term: 5C3 * (-2)^3 = 10 * (-8) = -80.',
  'Coefficient = -80.'
);

builder.add(
  'Mathematics', 'A', 'MCQ', 'JEE Main 2023 (13 Apr S1)', 'Complex Numbers & Quadratic Equations',
  'If the equation x^2 - 2px + q = 0 has equal roots, then the relation between p and q is:',
  ['p^2 = q', 'p = q^2', 'p^2 = 4q', '4p^2 = q'],
  '1', 0, '',
  [
    'For equal roots, discriminant D = 0.',
    'D = (-2p)^2 - 4 * (1) * q = 4p^2 - 4q = 0 => 4p^2 = 4q => p^2 = q.'
  ],
  'D = b^2 - 4ac = 4p^2 - 4q = 0 => p^2 = q.',
  'p^2 = q.'
);

builder.add(
  'Mathematics', 'A', 'MCQ', 'JEE Main 2024 (01 Feb S2)', 'Limits, Continuity & Differentiability',
  'The value of lim_(x -> 0) [ (ln(1 + 5x)) / x ] is:',
  ['5', '1', '1 / 5', '0'],
  '1', 0, '',
  [
    'Standard logarithmic limit: lim_(t -> 0) ln(1 + t) / t = 1.',
    'Here lim_(x -> 0) [ ln(1 + 5x) / (5x) ] * 5 = 1 * 5 = 5.'
  ],
  'Standard limit: lim ln(1 + kx) / x = k = 5.',
  'Limit = 5.'
);

builder.add(
  'Mathematics', 'A', 'MCQ', 'JEE Main 2023 (24 Jan S1)', 'Application of Derivatives',
  'The local minimum value of the function f(x) = x + 1/x for x > 0 occurs at x equal to:',
  ['1', '2', '1 / 2', 'e'],
  '1', 0, '',
  [
    'f`(x) = 1 - 1/x^2 = 0 => x^2 = 1 => x = 1 (for x > 0).',
    'f``(x) = 2 / x^3. At x = 1, f``(1) = 2 > 0 (local minimum).',
    'Minimum value occurs at x = 1.'
  ],
  'By AM >= GM, x + 1/x >= 2, equality holds when x = 1/x => x = 1.',
  'x = 1.'
);

builder.add(
  'Mathematics', 'A', 'MCQ', 'JEE Main 2024 (27 Jan S2)', 'Coordinate Geometry: Straight Lines & Circles',
  'The angle between the lines represented by 2x^2 + 5xy + 2y^2 = 0 is:',
  ['arctan(3/4)', 'pi / 2', 'arctan(4/3)', 'pi / 4'],
  '1', 0, '',
  [
    'For pair of straight lines ax^2 + 2hxy + by^2 = 0: a = 2, 2h = 5 => h = 5/2, b = 2.',
    'tan theta = 2 * sqrt(h^2 - a*b) / |a + b|.',
    'h^2 - ab = (25/4) - 4 = 9/4 => sqrt(h^2 - ab) = 3/2.',
    'tan theta = 2 * (3/2) / (2 + 2) = 3 / 4 => theta = arctan(3/4).'
  ],
  'Formula: tan theta = 2*sqrt(h^2 - ab) / |a+b| = 3 / 4.',
  'theta = arctan(3/4).'
);

builder.add(
  'Mathematics', 'A', 'MCQ', 'JEE Main 2024 (27 Jan S1)', 'Conic Sections',
  'The equation of the directrix of the parabola x^2 = -16y is:',
  ['y = 4', 'y = -4', 'x = 4', 'x = -4'],
  '1', 0, '',
  [
    'Standard downward parabola equation: x^2 = -4ay.',
    'Comparing: 4a = 16 => a = 4.',
    'The equation of the directrix is y = a => y = 4.'
  ],
  'x^2 = -4ay parabola ka directrix y = a hota hai. 4a = 16 => a = 4 => y = 4.',
  'Directrix: y = 4.'
);

builder.add(
  'Mathematics', 'A', 'MCQ', 'JEE Main 2024 (30 Jan S1)', 'Probability',
  'A card is drawn from a well-shuffled pack of 52 playing cards. The probability that the card is either a King or a Heart is:',
  ['4 / 13', '1 / 13', '17 / 52', '16 / 52'],
  '1', 0, '',
  [
    'Total cards = 52.',
    'Number of Kings = 4, Number of Hearts = 13.',
    'King of Hearts is counted in both sets (overlap = 1).',
    'P(King U Heart) = P(King) + P(Heart) - P(King cap Heart) = (4 + 13 - 1) / 52 = 16 / 52 = 4 / 13.'
  ],
  'Total favorable cards = 4 Kings + 13 Hearts - 1 (King of Hearts) = 16. P = 16/52 = 4/13.',
  'P = 4 / 13.'
);

builder.add(
  'Mathematics', 'A', 'MCQ', 'JEE Main 2023 (06 Apr S1)', 'Trigonometric Functions',
  'The value of cos(20 deg) * cos(40 deg) * cos(80 deg) is:',
  ['1 / 8', '1 / 4', '1 / 16', 'sqrt(3) / 8'],
  '1', 0, '',
  [
    'Standard trigonometric identity: cos(theta) * cos(60 - theta) * cos(60 + theta) = (1/4) * cos(3*theta).',
    'Here theta = 20 deg: cos(20) * cos(40) * cos(80) = (1/4) * cos(60 deg) = (1/4) * (1/2) = 1/8.'
  ],
  'Direct formula: 1/4 * cos(3*20) = 1/4 * cos(60) = 1/8.',
  'Value = 1 / 8.'
);

builder.add(
  'Mathematics', 'A', 'MCQ', 'JEE Main 2024 (01 Feb S1)', 'Sets, Relations & Functions',
  'If f: R -> R is defined by f(x) = 3x - 4, then the inverse function f^(-1)(x) is:',
  ['(x + 4) / 3', '(x - 4) / 3', '3x + 4', '1 / (3x - 4)'],
  '1', 0, '',
  [
    'Let y = 3x - 4.',
    'Solving for x in terms of y: 3x = y + 4 => x = (y + 4) / 3.',
    'Therefore f^(-1)(x) = (x + 4) / 3.'
  ],
  'y = 3x - 4 => x = (y + 4)/3. Inverse f^(-1)(x) = (x + 4)/3.',
  'f^(-1)(x) = (x + 4) / 3.'
);

builder.add(
  'Mathematics', 'A', 'MCQ', 'JEE Main 2023 (25 Jan S2)', 'Vectors & 3D Geometry',
  'The direction cosines of a line making equal acute angles with the positive coordinate axes are:',
  ['(1/sqrt(3), 1/sqrt(3), 1/sqrt(3))', '(1/3, 1/3, 1/3)', '(1/sqrt(2), 1/sqrt(2), 0)', '(1, 1, 1)'],
  '1', 0, '',
  [
    'Let the angles be alpha = beta = gamma.',
    'cos^2(alpha) + cos^2(beta) + cos^2(gamma) = 1 => 3 * cos^2(alpha) = 1.',
    'cos(alpha) = 1 / sqrt(3).',
    'Direction cosines are (1/sqrt(3), 1/sqrt(3), 1/sqrt(3)).'
  ],
  'l^2 + m^2 + n^2 = 1. Equal angles hone par 3l^2 = 1 => l = 1/sqrt(3).',
  'DC = (1/sqrt(3), 1/sqrt(3), 1/sqrt(3)).'
);

builder.add(
  'Mathematics', 'A', 'MCQ', 'JEE Main 2024 (29 Jan S1)', 'Definite Integrals & Area under Curves',
  'The value of int_0^2 |x - 1| dx is:',
  ['1', '2', '1 / 2', '0'],
  '1', 0, '',
  [
    'Splitting integral at x = 1: int_0^1 -(x - 1) dx + int_1^2 (x - 1) dx.',
    '= [ x - x^2/2 ]_0^1 + [ x^2/2 - x ]_1^2 = (1 - 1/2) + ((2 - 2) - (1/2 - 1)) = 1/2 + 1/2 = 1.'
  ],
  'Area of two identical triangles of base 1 and height 1: 2 * (1/2 * 1 * 1) = 1.',
  'Integral = 1.'
);

builder.add(
  'Mathematics', 'A', 'MCQ', 'JEE Main 2023 (11 Apr S1)', 'Differential Equations',
  'The general solution of the differential equation dy/dx = e^(x + y) is:',
  ['-e^(-y) = e^x + C', 'e^y = e^x + C', 'e^(-y) = e^(-x) + C', 'y = e^x + C'],
  '1', 0, '',
  [
    'Rewrite equation: dy/dx = e^x * e^y.',
    'Separating variables: e^(-y) dy = e^x dx.',
    'Integrating both sides: -e^(-y) = e^x + C.'
  ],
  'e^(-y) dy = e^x dx integrates to -e^(-y) = e^x + C.',
  '-e^(-y) = e^x + C.'
);

builder.add(
  'Mathematics', 'A', 'MCQ', 'JEE Main 2024 (31 Jan S2)', 'Complex Numbers & Quadratic Equations',
  'The modulus of the complex number z = (1 + i) / (1 - i) is:',
  ['1', 'sqrt(2)', '2', '0'],
  '1', 0, '',
  [
    'Property of modulus: |z1 / z2| = |z1| / |z2|.',
    '|1 + i| = sqrt(1^2 + 1^2) = sqrt(2).',
    '|1 - i| = sqrt(1^2 + (-1)^2) = sqrt(2).',
    '|z| = sqrt(2) / sqrt(2) = 1. (Alternatively, (1+i)/(1-i) = i, and |i| = 1).'
  ],
  '(1+i)/(1-i) = i hota hai. |i| = 1.',
  '|z| = 1.'
);

builder.add(
  'Mathematics', 'A', 'MCQ', 'JEE Main 2023 (24 Jan S2)', 'Limits, Continuity & Differentiability',
  'The derivative of f(x) = x^x with respect to x for x > 0 is:',
  ['x^x * (1 + ln x)', 'x * x^(x - 1)', 'x^x * ln x', 'x^x * (1 - ln x)'],
  '1', 0, '',
  [
    'Let y = x^x => ln y = x * ln x.',
    'Differentiating: (1/y) * dy/dx = 1 * ln x + x * (1/x) = 1 + ln x.',
    'dy/dx = y * (1 + ln x) = x^x * (1 + ln x).'
  ],
  'Standard logarithmic differentiation: d/dx(x^x) = x^x (1 + ln x).',
  'd/dx(x^x) = x^x (1 + ln x).'
);

// ==========================================
// MATHEMATICS - SECTION B (5 Numericals)
// ==========================================
builder.add(
  'Mathematics', 'B', 'Numerical', 'JEE Main 2024 (27 Jan S1)', 'Matrices & Determinants',
  'If A is an involuntary matrix such that A^2 = I, then the determinant value |A| is +1 or -1. If |A| > 0, the value of |A| is ______.',
  [], '1', 0, '1',
  [
    '|A^2| = |I| = 1 => |A|^2 = 1.',
    'Since |A| > 0, |A| = 1.'
  ],
  '|A|^2 = 1 aur positive diya hai => |A| = 1.',
  '|A| = 1.'
);

builder.add(
  'Mathematics', 'B', 'Numerical', 'JEE Main 2023 (29 Jan S1)', 'Vectors & 3D Geometry',
  'The magnitude of the vector product of vectors a = 2i + 3j and b = 3i - 2j is ______.',
  [], '13', 0, '13',
  [
    'a x b = (2i + 3j) x (3i - 2j) = -4(i x j) + 9(j x i) = -4k - 9k = -13k.',
    '|a x b| = |-13| = 13.'
  ],
  'Cross product magnitude = |2*(-2) - 3*3| = |-4 - 9| = 13.',
  '|a x b| = 13.'
);

builder.add(
  'Mathematics', 'B', 'Numerical', 'JEE Main 2024 (30 Jan S2)', 'Sequences & Series',
  'The geometric mean of two numbers 4 and 16 is ______.',
  [], '8', 0, '8',
  [
    'Geometric mean GM = sqrt(a * b).',
    'GM = sqrt(4 * 16) = sqrt(64) = 8.'
  ],
  'GM = sqrt(4 * 16) = 8.',
  'GM = 8.'
);

builder.add(
  'Mathematics', 'B', 'Numerical', 'JEE Main 2023 (10 Apr S1)', 'Coordinate Geometry: Straight Lines & Circles',
  'The distance between the parallel lines 3x + 4y - 5 = 0 and 3x + 4y + 10 = 0 is ______.',
  [], '3', 0, '3',
  [
    'Distance d = |C1 - C2| / sqrt(A^2 + B^2).',
    'd = |-5 - 10| / sqrt(3^2 + 4^2) = |-15| / 5 = 15 / 5 = 3.'
  ],
  'd = |10 - (-5)| / 5 = 15 / 5 = 3.',
  'd = 3.'
);

builder.add(
  'Mathematics', 'B', 'Numerical', 'JEE Main 2024 (01 Feb S1)', 'Application of Derivatives',
  'The slope of the tangent to the curve y = x^3 - 3x + 2 at x = 2 is ______.',
  [], '9', 0, '9',
  [
    'dy/dx = 3x^2 - 3.',
    'At x = 2: dy/dx = 3*(2^2) - 3 = 3*4 - 3 = 12 - 3 = 9.'
  ],
  'dy/dx = 3(4) - 3 = 9.',
  'Slope = 9.'
);

module.exports = {
  SET_08_QUESTIONS: builder.getQuestions()
};
