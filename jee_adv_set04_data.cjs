const { registerAdvSet, createAdvSetBuilder } = require('./adv_set_builder_utils.cjs');

registerAdvSet('jee_adv_set01_data.cjs', 'SET_01_ADV_QUESTIONS');
registerAdvSet('jee_adv_set02_data.cjs', 'SET_02_ADV_QUESTIONS');
registerAdvSet('jee_adv_set03_data.cjs', 'SET_03_ADV_QUESTIONS');

const builder = createAdvSetBuilder(4);

// ==========================================
// PHYSICS (18 Questions)
// ==========================================

// --- Section 1: Multi-Correct (Q1 - Q6) ---
builder.add(
  'Physics', 'Multi-Correct', 'MCQ', 'JEE Advanced 2023 Paper 2', 'Current Electricity & Circuit Devices',
  'A potentiometer wire AB of length 100 cm has a uniform resistance of 10 Ω. It is connected in series with a 5 V battery of negligible internal resistance and a series resistance R_s = 40 Ω. A secondary circuit containing a cell of emf E_1 and internal resistance r balances against a length l_1 = 60 cm. Which of the following is/are correct?',
  [
    'The potential gradient along the potentiometer wire is 0.01 V/cm.',
    'The emf of the unknown cell is E_1 = 0.60 V.',
    'If the series resistance R_s is decreased, the balancing length l_1 decreases.',
    'The balancing length is independent of the internal resistance r of the secondary cell.'
  ],
  '1, 2, 3, 4', 0, '',
  [
    'Primary circuit current: I_p = V / (R_wire + R_s) = 5 / (10 + 40) = 5 / 50 = 0.1 A.',
    'Potential drop across 100 cm wire: V_wire = I_p * R_wire = 0.1 * 10 = 1.0 V.',
    'Potential gradient k = V_wire / L = 1.0 V / 100 cm = 0.01 V/cm. (Option A is correct).',
    'At null point, no current flows through secondary cell: E_1 = k * l_1 = 0.01 * 60 = 0.60 V. (Option B is correct).',
    'Since no current flows through secondary cell at balance point, r causes no potential drop (independent of r). (Option D is correct).',
    'If R_s decreases, I_p increases => k increases => l_1 = E_1 / k decreases. (Option C is correct).'
  ],
  'Potentiometer gradient k = (I_p * R_wire)/L; balance condition E = k * l is independent of cell internal resistance.',
  'Options A, B, C, D are correct.'
);

builder.add(
  'Physics', 'Multi-Correct', 'MCQ', 'JEE Advanced 2022 Paper 1', 'Electrostatics & Capacitors',
  'Two parallel conducting plates separated by distance d are connected to a constant voltage battery V_0. A dielectric slab of dielectric constant K (K > 1) and thickness t (t < d) is inserted between the plates. Which of the following is/are correct?',
  [
    'The capacitance of the system increases.',
    'The electric field in the air gap remains equal to V_0 / d_eff where d_eff = d - t + t/K.',
    'The total energy stored in the capacitor increases.',
    'The battery does positive work on the system during insertion of the slab.'
  ],
  '1, 2, 3, 4', 0, '',
  [
    'Original capacitance C_0 = ε_0 A / d.',
    'With dielectric slab of thickness t: C = ε_0 A / (d - t + t/K). Since K > 1, d - t + t/K < d, so C > C_0. (Option A is correct).',
    'Since battery is connected, potential difference across plates remains V_0.',
    'Energy stored U = (1/2) C V_0^2 increases as C increases. (Option C is correct).',
    'Charge provided by battery Δq = (C - C_0) V_0 > 0. Work done by battery W_b = Δq V_0 = (C - C_0) V_0^2 > 0. (Option D is correct).',
    'Electric field in air gap is E_air = V_0 / (d - t + t/K). All options are correct.'
  ],
  'Capacitance increases to eps_0 A / (d - t + t/K); at constant V, energy and charge increase, battery does positive work.',
  'Options A, B, C, D are correct.'
);

builder.add(
  'Physics', 'Multi-Correct', 'MCQ', 'JEE Advanced 2024 Paper 2', 'System of Particles & Rotational Dynamics',
  'A solid cylinder of mass M and radius R rolls without slipping down an inclined plane of inclination angle θ. Which of the following statements is/are correct?',
  [
    'The linear acceleration of the center of mass is a = (2/3) g sin θ.',
    'The magnitude of static friction acting on the cylinder is f = (1/3) M g sin θ directed up the incline.',
    'The minimum coefficient of static friction required for pure rolling without slipping is μ_min = (1/3) tan θ.',
    'The mechanical energy of the cylinder is conserved because static friction does no net work.'
  ],
  '1, 2, 3, 4', 0, '',
  [
    'Equation of motion: Mg sin θ - f = M a.',
    'Torque about CM: f * R = I_cm α = (1/2 M R^2) (a / R) => f = 1/2 M a.',
    'Mg sin θ - 1/2 M a = M a => a = (2/3) g sin θ. (Option A is correct).',
    'Frictional force f = 1/2 M (2/3 g sin θ) = (1/3) M g sin θ up the incline. (Option B is correct).',
    'For pure rolling: f ≤ μ_s N = μ_s Mg cos θ => (1/3) Mg sin θ ≤ μ_s Mg cos θ => μ_s ≥ (1/3) tan θ. (Option C is correct).',
    'Since point of contact is instantaneously at rest, static friction does zero work: mechanical energy is conserved. (Option D is correct).'
  ],
  'Rolling cylinder: a = (2/3)g sin theta, friction f = (1/3)Mg sin theta, mu_min = (1/3)tan theta, energy conserved.',
  'Options A, B, C, D are correct.'
);

builder.add(
  'Physics', 'Multi-Correct', 'MCQ', 'JEE Advanced 2021 Paper 1', 'Electromagnetic Induction & Alternating Current',
  'In a series LCR alternating current circuit connected to an AC source of voltage V(t) = V_0 sin(ω t), at resonance:',
  [
    'The impedance of the circuit is purely resistive and reaches its minimum value Z = R.',
    'The current in the circuit is in phase with the source voltage.',
    'The resonant angular frequency is ω_0 = 1 / sqrt(L C).',
    'The quality factor Q of the circuit is given by (1/R) sqrt(L/C).'
  ],
  '1, 2, 3, 4', 0, '',
  [
    'At resonance: inductive reactance equals capacitive reactance: X_L = X_C => ω L = 1 / (ω C) => ω_0 = 1 / sqrt(LC).',
    'Impedance Z = sqrt(R^2 + (X_L - X_C)^2) = R (minimum impedance, maximum current).',
    'Phase angle tan φ = (X_L - X_C) / R = 0 => current is in phase with voltage (power factor cos φ = 1).',
    'Quality factor Q = ω_0 L / R = (1 / (R sqrt(LC))) * L = (1/R) sqrt(L/C). All options are correct.'
  ],
  'Series LCR resonance: Z_min = R, cos phi = 1, omega_0 = 1/sqrt(LC), Q = (1/R)sqrt(L/C).',
  'Options A, B, C, D are correct.'
);

builder.add(
  'Physics', 'Multi-Correct', 'MCQ', 'JEE Advanced 2020 Paper 2', 'Thermodynamics & Heat Transfer',
  'A Carnot engine operates between a hot reservoir at absolute temperature T_H and a cold reservoir at absolute temperature T_C. Which of the following statements is/are correct?',
  [
    'The thermal efficiency is η = 1 - T_C / T_H.',
    'If both T_H and T_C are increased by the same amount ΔT, the efficiency decreases.',
    'The efficiency depends only on the reservoir temperatures, independent of the working substance.',
    'If T_C = 0 K, the theoretical efficiency becomes 100%.'
  ],
  '1, 2, 3, 4', 0, '',
  [
    'Carnot efficiency is defined as η = 1 - T_C / T_H.',
    'If both increase by ΔT: η\' = 1 - (T_C + ΔT) / (T_H + ΔT).',
    'Since T_C < T_H, the ratio (T_C + ΔT)/(T_H + ΔT) > T_C/T_H, so 1 - ratio becomes smaller (efficiency decreases).',
    'Carnot cycle theorem proves η depends strictly on temperatures, not working gas.',
    'If T_C = 0 K, η = 1 - 0 = 1 (100%). All four options are correct.'
  ],
  'Carnot efficiency eta = 1 - T_C/T_H; increasing both temperatures by Delta T lowers efficiency.',
  'Options A, B, C, D are correct.'
);

builder.add(
  'Physics', 'Multi-Correct', 'MCQ', 'JEE Advanced 2019 Paper 1', 'Dual Nature of Matter & Nuclear Physics',
  'In the Bohr model of the hydrogen atom, which of the following quantities is/are proportional to the principal quantum number n?',
  [
    'The orbital angular momentum of the electron',
    'The radius of the orbit',
    'The time period of revolution of the electron',
    'The orbital magnetic dipole moment'
  ],
  '1, 4', 0, '',
  [
    'Orbital angular momentum: L = n (h / 2π) ∝ n. (Option A is correct).',
    'Radius of orbit: r_n = 0.529 (n^2 / Z) ∝ n^2 (proportional to n^2, NOT n).',
    'Orbital velocity: v_n ∝ 1/n. Time period T_n = 2πr / v ∝ n^2 / (1/n) = n^3 (proportional to n^3).',
    'Magnetic moment: M = I * A = (e / T) * (π r^2) ∝ (1 / n^3) * (n^4) = n. (Option D is correct).'
  ],
  'Angular momentum L ~ n, magnetic moment M ~ n; radius ~ n^2, time period ~ n^3.',
  'Options A, D are correct.'
);

// --- Section 2: Numerical (Q7 - Q12) ---
builder.add(
  'Physics', 'Numerical', 'Numerical', 'JEE Advanced 2023 Paper 1', 'Gravitation',
  'The acceleration due to gravity on the surface of a spherical planet of mass M and radius R is g_0. If a tunnel is drilled through the center of the planet, the time period of simple harmonic oscillation of a small particle dropped into the tunnel is T = 2π sqrt(R / g_0). If R = 6400 km and g_0 = 10 m/s^2, the time period T (in minutes, rounded to the nearest minute) is:',
  [],
  '84', 0, '84',
  [
    'Inside a uniform sphere, gravitational force is linear: F(r) = - (G M m / R^3) r = - (m g_0 / R) r.',
    'This is SHM with spring constant k_eff = m g_0 / R.',
    'Angular frequency ω = sqrt(k_eff / m) = sqrt(g_0 / R).',
    'Time period T = 2π sqrt(R / g_0).',
    'Given R = 6.4 × 10^6 m, g_0 = 10 m/s^2.',
    'T = 2 * 3.1416 * sqrt(6.4 × 10^5) = 6.283 * 800 = 5026.5 seconds.',
    'In minutes: 5026.5 / 60 ≈ 83.78 ≈ 84 minutes.'
  ],
  'SHM in Earth tunnel: T = 2 pi sqrt(R/g) = 2 * pi * 800 s = 5026 s ≈ 84 minutes.',
  '84'
);

builder.add(
  'Physics', 'Numerical', 'Numerical', 'JEE Advanced 2022 Paper 2', 'Mechanical Properties of Solids & Fluids',
  'Water flows through a horizontal pipe of non-uniform cross-section. At point A, the diameter of the pipe is 4 cm and speed of flow is 2 m/s. At point B, the diameter of the pipe is 2 cm. The speed of water (in m/s) at point B is:',
  [],
  '8', 0, '8',
  [
    'Equation of continuity for incompressible liquid: A_1 v_1 = A_2 v_2.',
    'A = π d^2 / 4, so d_1^2 v_1 = d_2^2 v_2.',
    '(4)^2 * 2 = (2)^2 * v_2 => 16 * 2 = 4 * v_2 => v_2 = 32 / 4 = 8 m/s.'
  ],
  'Continuity equation: v_2 = v_1 * (d_1 / d_2)^2 = 2 * (4/2)^2 = 2 * 4 = 8 m/s.',
  '8'
);

builder.add(
  'Physics', 'Numerical', 'Numerical', 'JEE Advanced 2021 Paper 2', 'Moving Charges & Magnetism',
  'A circular coil of radius R = 10 cm having N = 50 turns carries a current of 2 A. Taking μ_0 = 4π × 10^-7 T·m/A, the magnetic field B at the center of the coil (in units of 10^-4 T, rounded to two decimal places) is:',
  [],
  '6.28', 0, '6.28',
  [
    'Magnetic field at center of a circular coil: B = (μ_0 N I) / (2 R).',
    'Given N = 50, I = 2 A, R = 0.10 m.',
    'B = (4π × 10^-7 * 50 * 2) / (2 * 0.10) = (4π × 10^-7 * 100) / 0.20 = (4π × 10^-5) / 0.20 = 2π × 10^-4 T.',
    '2π = 2 * 3.1416 = 6.2832 ≈ 6.28 × 10^-4 T.'
  ],
  'B = (mu_0 N I) / (2 R) = (4 pi * 1e-7 * 50 * 2) / 0.2 = 2 pi * 10^-4 T = 6.28.',
  '6.28'
);

builder.add(
  'Physics', 'Numerical', 'Numerical', 'JEE Advanced 2020 Paper 1', 'Kinematics (Motion in 1D & 2D)',
  'A car accelerates from rest at a constant rate α = 2 m/s^2 for some time, after which it decelerates at a constant rate β = 4 m/s^2 to come to rest. If the total time elapsed is t = 15 seconds, the total distance traveled by the car (in meters) is:',
  [],
  '150', 0, '150',
  [
    'Let maximum velocity attained be v_max.',
    'Acceleration time: t_1 = v_max / α. Deceleration time: t_2 = v_max / β.',
    'Total time: t = t_1 + t_2 = v_max (1/α + 1/β) = v_max ((α + β) / (α β)).',
    'v_max = (α β / (α + β)) * t = (2 * 4 / (2 + 4)) * 15 = (8 / 6) * 15 = (4/3) * 15 = 20 m/s.',
    'Total distance S = (1/2) * (base) * (height) = (1/2) * t * v_max = (1/2) * 15 * 20 = 150 meters.'
  ],
  'Distance = (1/2) * [ (alpha * beta)/(alpha + beta) ] * t^2 = 0.5 * (8/6) * 225 = 150 m.',
  '150'
);

builder.add(
  'Physics', 'Numerical', 'Numerical', 'JEE Advanced 2024 Paper 1', 'Kinetic Theory of Gases & Oscillations (SHM)',
  'One mole of an ideal monatomic gas (C_v = 3R/2) is heated at constant pressure from 300 K to 400 K. The amount of heat absorbed by the gas (in terms of R, where answer is the coefficient of R) is:',
  [],
  '250', 0, '250',
  [
    'Heat absorbed at constant pressure: Q = n C_p ΔT.',
    'For monatomic gas: C_p = C_v + R = 3R/2 + R = 5R/2.',
    'Here n = 1 mole, ΔT = 400 - 300 = 100 K.',
    'Q = 1 * (5R/2) * 100 = 250 R.',
    'The coefficient of R is 250.'
  ],
  'Q = n C_p Delta T = 1 * (5/2 R) * 100 = 250 R.',
  '250'
);

builder.add(
  'Physics', 'Numerical', 'Numerical', 'JEE Advanced 2019 Paper 2', 'Units, Dimensions & Errors',
  'In an experiment to measure the internal diameter of a tube using a Vernier calliper, the main scale reads in millimeters with 1 MSD = 1 mm. 10 Vernier scale divisions (VSD) coincide with 9 MSD. The least count (in mm) of the instrument is:',
  [],
  '0.1', 0, '0.1',
  [
    'Least count LC = 1 MSD - 1 VSD.',
    'Given 10 VSD = 9 MSD => 1 VSD = 0.9 MSD.',
    'LC = 1 MSD - 0.9 MSD = 0.1 MSD.',
    'Since 1 MSD = 1 mm, LC = 0.1 mm.'
  ],
  'Least count = 1 MSD - 1 VSD = 1 mm - 0.9 mm = 0.1 mm.',
  '0.1'
);

// --- Section 3: Single-Correct (Q13 - Q18) ---
builder.add(
  'Physics', 'Single-Correct', 'MCQ', 'JEE Advanced 2023 Paper 2', 'Wave Optics',
  'In a single slit Fraunhofer diffraction pattern, the slit width is a and light of wavelength λ is incident normally. The angular width of the central diffraction maximum is:',
  ['2 λ / a', 'λ / a', 'λ / (2 a)', '4 λ / a'],
  '1', 0, '',
  [
    'First minima on either side of central maximum occur at sin θ ≈ θ = ± λ / a.',
    'The total angular spread (width) between the first minima is 2θ = 2 λ / a.'
  ],
  'Central diffraction maximum extends from -lambda/a to +lambda/a: angular width = 2 lambda / a.',
  '2 λ / a'
);

builder.add(
  'Physics', 'Single-Correct', 'MCQ', 'JEE Advanced 2022 Paper 1', 'Laws of Motion & Friction',
  'A body of mass 2 kg is suspended by a light string from the ceiling of an elevator. If the elevator accelerates downwards with an acceleration of a = 2 m/s^2, the tension T in the string (taking g = 10 m/s^2) is:',
  ['16 N', '20 N', '24 N', '12 N'],
  '1', 0, '',
  [
    'Equation of motion: mg - T = m a.',
    'T = m (g - a) = 2 * (10 - 2) = 2 * 8 = 16 N.'
  ],
  'Downwards acceleration: T = m(g - a) = 2 * 8 = 16 N.',
  '16 N'
);

builder.add(
  'Physics', 'Single-Correct', 'MCQ', 'JEE Advanced 2021 Paper 1', 'Work, Energy & Power',
  'A force F(x) = (2x + 3) N acts on a particle of mass 1 kg, displacing it from x = 1 m to x = 3 m along the x-axis. The work done by this force is:',
  ['14 J', '12 J', '16 J', '10 J'],
  '1', 0, '',
  [
    'Work done W = ∫_1^3 F(x) dx = ∫_1^3 (2x + 3) dx = [ x^2 + 3x ]_1^3.',
    'W = (3^2 + 3*3) - (1^2 + 3*1) = (9 + 9) - (1 + 3) = 18 - 4 = 14 Joules.'
  ],
  'W = [x^2 + 3x]_1^3 = 18 - 4 = 14 J.',
  '14 J'
);

builder.add(
  'Physics', 'Single-Correct', 'MCQ', 'JEE Advanced 2020 Paper 2', 'EM Waves & Ray Optics',
  'A light ray traveling in a medium of refractive index μ_1 = 1.6 strikes the interface with another medium of refractive index μ_2 = 1.2. The critical angle θ_c for total internal reflection is:',
  ['sin^-1(0.75)', 'sin^-1(0.80)', 'sin^-1(0.60)', 'sin^-1(0.50)'],
  '1', 0, '',
  [
    'Critical angle formula: sin θ_c = μ_rarer / μ_denser = μ_2 / μ_1.',
    'sin θ_c = 1.2 / 1.6 = 3/4 = 0.75 => θ_c = sin^-1(0.75).'
  ],
  'sin theta_c = mu_2 / mu_1 = 1.2 / 1.6 = 0.75.',
  'sin^-1(0.75)'
);

builder.add(
  'Physics', 'Single-Correct', 'MCQ', 'JEE Advanced 2024 Paper 2', 'Waves & Acoustics',
  'A string of length L clamped at both ends vibrates in its fundamental mode. If the tension in the string is quadrupled (multiplied by 4) keeping its mass and length constant, the fundamental frequency will:',
  ['Double (become 2 times)', 'Become 4 times', 'Halve (become 0.5 times)', 'Remain unchanged'],
  '1', 0, '',
  [
    'Fundamental frequency of stretched string: f_0 = (1 / (2L)) * sqrt(T / μ).',
    'Since f_0 ∝ sqrt(T), quadrupling tension: T\' = 4T gives f_0\' = sqrt(4) * f_0 = 2 f_0 (doubles).'
  ],
  'Frequency is proportional to sqrt(Tension); quadrupling tension doubles frequency.',
  'Double (become 2 times)'
);

builder.add(
  'Physics', 'Single-Correct', 'MCQ', 'JEE Advanced 2019 Paper 1', 'Semiconductor Electronics & Logic Gates',
  'A Zener diode is primarily designed and operated in:',
  ['Reverse breakdown region as a voltage regulator', 'Forward bias region as a rectifier', 'Reverse bias region below breakdown as an insulator', 'Photovoltaic mode'],
  '1', 0, '',
  [
    'A Zener diode is heavily doped so that it has a sharp reverse breakdown voltage (V_Z).',
    'In the reverse breakdown region, the voltage across it remains essentially constant despite large changes in current, making it ideal as a voltage regulator.'
  ],
  'Zener diode operates in reverse breakdown region to maintain constant voltage.',
  'Reverse breakdown region as a voltage regulator'
);

// ==========================================
// CHEMISTRY (18 Questions)
// ==========================================

// --- Section 1: Multi-Correct (Q19 - Q24) ---
builder.add(
  'Chemistry', 'Multi-Correct', 'MCQ', 'JEE Advanced 2023 Paper 2', 'Coordination Compounds',
  'Which of the following coordination entities is/are expected to exhibit optical isomerism (chirality)?',
  [
    'cis-[Pt(en)_2 Cl_2]^2+',
    '[Cr(ox)_3]^3- (where ox = oxalate ion)',
    '[Co(en)_3]^3+',
    'trans-[Pt(en)_2 Cl_2]^2+'
  ],
  '1, 2, 3', 0, '',
  [
    'A molecule is chiral and optically active if it lacks both a plane of symmetry and a center of inversion.',
    '[Co(en)_3]^3+ and [Cr(ox)_3]^3- belong to point group D_3, having chiral propeller-like helical shapes (d and l forms). (Options B and C are correct).',
    'cis-[Pt(en)_2 Cl_2]^2+ lacks any plane or inversion center, hence it is chiral and optically active. (Option A is correct).',
    'trans-[Pt(en)_2 Cl_2]^2+ has both a horizontal mirror plane and a center of inversion, so it is achiral and optically inactive. (Option D is incorrect).'
  ],
  'Tris-chelate complexes [M(AA)_3] and cis-[M(AA)_2 X_2] are chiral; trans isomers have inversion symmetry and are achiral.',
  'Options A, B, C are correct.'
);

builder.add(
  'Chemistry', 'Multi-Correct', 'MCQ', 'JEE Advanced 2022 Paper 1', 'Chemical Kinetics',
  'For a first-order chemical reaction A -> Products, which of the following statements is/are correct?',
  [
    'A plot of ln[A] versus time t is a straight line with slope equal to -k.',
    'The time required for 99.9% completion is approximately 10 times the half-life t_1/2.',
    'The rate constant k has dimensions of time^-1 (s^-1), independent of concentration units.',
    'The rate of reaction is directly proportional to the remaining concentration of A.'
  ],
  '1, 2, 3, 4', 0, '',
  [
    'Integrated rate equation: ln[A]_t = ln[A]_0 - k t. Slope = -k. (Option A is correct).',
    't_99.9% = (2.303 / k) log(100 / 0.1) = (2.303 / k) * 3 = 6.909 / k.',
    't_1/2 = 0.693 / k. Ratio: t_99.9% / t_1/2 = 6.909 / 0.693 = 9.97 ≈ 10. (Option B is correct).',
    'Unit of first order k: s^-1 (no concentration dependence). (Option C is correct).',
    'Differential rate law: Rate = k [A]^1. (Option D is correct).'
  ],
  'First order hallmarks: linear ln[A] vs t, t_99.9% = 10 * t_1/2, unit s^-1.',
  'Options A, B, C, D are correct.'
);

builder.add(
  'Chemistry', 'Multi-Correct', 'MCQ', 'JEE Advanced 2024 Paper 2', 'Chemical Thermodynamics & Energetics',
  'For an ideal gas undergoing an isothermal expansion at temperature T, which of the following is/are correct?',
  [
    'ΔU = 0 and ΔH = 0',
    'For a reversible isothermal expansion, work done by the gas is w = - n R T ln(V_2 / V_1).',
    'q_rev = - w_rev = n R T ln(V_2 / V_1)',
    'ΔS_system = n R ln(V_2 / V_1)'
  ],
  '1, 2, 3, 4', 0, '',
  [
    'For ideal gas, internal energy and enthalpy depend only on temperature: at constant T, ΔU = 0 and ΔH = 0. (Option A is correct).',
    'Reversible work: w = - ∫ p dV = - n R T ∫ dV/V = - n R T ln(V_2 / V_1). (Option B is correct).',
    'First law: ΔU = q + w = 0 => q_rev = - w = n R T ln(V_2 / V_1). (Option C is correct).',
    'Entropy change: ΔS_sys = q_rev / T = n R ln(V_2 / V_1). (Option D is correct).'
  ],
  'Isothermal expansion: Delta U = Delta H = 0, q = -w = nRT ln(V_2/V_1), Delta S = nR ln(V_2/V_1).',
  'Options A, B, C, D are correct.'
);

builder.add(
  'Chemistry', 'Multi-Correct', 'MCQ', 'JEE Advanced 2021 Paper 1', 'General Organic Chemistry (GOC)',
  'Which of the following carbocations is/are stabilized by resonance or aromaticity?',
  [
    'Tropylium cation (cycloheptatrienyl cation)',
    'Triphenylmethyl carbocation (trityl cation)',
    'Allyl cation (CH_2=CH-CH_2^+)',
    'tert-Butyl carbocation'
  ],
  '1, 2, 3', 0, '',
  [
    'Tropylium cation has 6 π electrons in a 7-membered conjugated ring, stabilized by aromaticity. (Option A is correct).',
    'Trityl cation (Ph_3C^+) is stabilized by extensive resonance delocalization across 3 phenyl rings. (Option B is correct).',
    'Allyl cation is stabilized by 2 equivalent resonance structures CH_2=CH-CH_2^+ <-> ^+CH_2-CH=CH_2. (Option C is correct).',
    'tert-Butyl carbocation (CH_3)_3C^+ is stabilized by hyperconjugation (9 α-hydrogens) and inductive effect, NOT resonance. (Option D is incorrect).'
  ],
  'Tropylium (aromatic), trityl and allyl are stabilized by resonance/aromaticity; tert-butyl by hyperconjugation.',
  'Options A, B, C are correct.'
);

builder.add(
  'Chemistry', 'Multi-Correct', 'MCQ', 'JEE Advanced 2020 Paper 2', 'Chemical & Ionic Equilibrium',
  'For the gaseous equilibrium N_2(g) + 3 H_2(g) <=> 2 NH_3(g) with ΔH° = -92 kJ/mol, which of the following changes will shift the equilibrium towards the forward direction (increasing yield of NH_3)?',
  [
    'Increasing the total pressure at constant temperature',
    'Decreasing the temperature',
    'Adding an inert gas at constant pressure',
    'Continuously removing NH_3 gas from the reaction chamber'
  ],
  '1, 2, 4', 0, '',
  [
    'Δn_g = 2 - (1 + 3) = -2 < 0. Increasing pressure shifts equilibrium towards side with fewer moles of gas (forward direction). (Option A is correct).',
    'Reaction is exothermic (ΔH° < 0). Lowering temperature favors exothermic forward reaction according to Le Chatelier\'s principle. (Option B is correct).',
    'Adding inert gas at constant pressure increases volume, which favors the side with more moles of gas (backward direction). (Option C is incorrect!).',
    'Removing product NH_3 decreases [NH_3], shifting equilibrium forward. (Option D is correct).'
  ],
  'Exothermic reaction with Delta n_g < 0: higher pressure, lower temp, and removing NH_3 drive reaction forward.',
  'Options A, B, D are correct.'
);

builder.add(
  'Chemistry', 'Multi-Correct', 'MCQ', 'JEE Advanced 2019 Paper 2', 'd and f Block Elements & Metallurgy',
  'Which of the following statements is/are correct regarding lanthanide elements and the lanthanide contraction?',
  [
    'Lanthanide contraction is due to poor shielding of nuclear charge by 4f electrons.',
    'Due to lanthanide contraction, Zr (4d) and Hf (5d) have almost identical atomic radii (~160 pm).',
    'The most common and stable oxidation state of lanthanides is +3.',
    'Ce^4+ acts as a strong reducing agent in aqueous solution.'
  ],
  '1, 2, 3', 0, '',
  [
    '4f electrons have diffuse shapes and provide poor shielding against increasing nuclear charge, causing smooth decrease in radius (lanthanide contraction). (Option A is correct).',
    'Zr and Hf have nearly identical covalent/atomic radii (Zr = 160 pm, Hf = 159 pm) and occur together in minerals. (Option B is correct).',
    '+3 is universally the most characteristic and stable oxidation state across all lanthanoids. (Option C is correct).',
    'Ce^4+ is a powerful OXIDIZING agent (readily reduced to stable Ce^3+), NOT a reducing agent! (Option D is incorrect).'
  ],
  'Lanthanide contraction: poor 4f shielding, Zr ≈ Hf radius, Ln(III) common; Ce(IV) is a strong oxidant.',
  'Options A, B, C are correct.'
);

// --- Section 2: Numerical (Q25 - Q30) ---
builder.add(
  'Chemistry', 'Numerical', 'Numerical', 'JEE Advanced 2023 Paper 1', 'Solutions & Colligative Properties',
  'The osmotic pressure of an aqueous solution containing 18.0 g of glucose (C_6H_12O_6, molar mass = 180 g/mol) in 1.0 liter of solution at 300 K (taking R = 0.0821 L·atm/(mol·K)) in atmospheres is:',
  [],
  '2.46', 0, '2.46',
  [
    'Moles of glucose = 18.0 / 180 = 0.10 mol.',
    'Molarity C = 0.10 mol / 1.0 L = 0.10 M.',
    'Osmotic pressure π = C R T = 0.10 * 0.0821 * 300 = 2.463 ≈ 2.46 atm.'
  ],
  'pi = C R T = 0.10 * 0.0821 * 300 = 2.46 atm.',
  '2.46'
);

builder.add(
  'Chemistry', 'Numerical', 'Numerical', 'JEE Advanced 2022 Paper 2', 'Redox Reactions & Electrochemistry',
  'For the reaction Cu(s) + 2 Ag^+(aq) <=> Cu^2+(aq) + 2 Ag(s), the standard cell potential is E°_cell = +0.46 V at 298 K. Taking (2.303 R T / F) = 0.059 V, the value of log_10(K_eq) for this equilibrium is:',
  [],
  '15.6', 0, '15.6',
  [
    'Number of electrons transferred: n = 2.',
    'E°_cell = (0.059 / n) * log_10(K_eq).',
    '0.46 = (0.059 / 2) * log_10(K_eq) = 0.0295 * log_10(K_eq).',
    'log_10(K_eq) = 0.46 / 0.0295 = 15.59 ≈ 15.6.'
  ],
  'log_10(K) = n * E° / 0.059 = 2 * 0.46 / 0.059 = 0.92 / 0.059 = 15.6.',
  '15.6'
);

builder.add(
  'Chemistry', 'Numerical', 'Numerical', 'JEE Advanced 2021 Paper 2', 'Structure of Atom',
  'The maximum number of electrons that can be accommodated in all orbitals having principal quantum number n = 4 and magnetic quantum number m_l = 0 is:',
  [],
  '8', 0, '8',
  [
    'For n = 4, the possible values of azimuthal quantum number l are 0, 1, 2, 3 (4s, 4p, 4d, 4f).',
    'Each subshell has exactly ONE orbital with m_l = 0:',
    '- 4s: l = 0, m_l = 0 (1 orbital)',
    '- 4p: l = 1, m_l = 0 (1 orbital, 4p_z)',
    '- 4d: l = 2, m_l = 0 (1 orbital, 4d_z^2)',
    '- 4f: l = 3, m_l = 0 (1 orbital, 4f_z^3)',
    'Total orbitals with m_l = 0 = 4 orbitals.',
    'Each orbital can hold a maximum of 2 electrons with opposite spins: 4 * 2 = 8 electrons.'
  ],
  'n=4 has 4 subshells (s, p, d, f). Each subshell has exactly one m_l=0 orbital => 4 orbitals * 2 e- = 8 e-.',
  '8'
);

builder.add(
  'Chemistry', 'Numerical', 'Numerical', 'JEE Advanced 2020 Paper 1', 'Some Basic Concepts of Chemistry (Mole Concept)',
  'A gaseous hydrocarbon contains 85.7% carbon by mass. If its empirical formula is CH_2 and its vapour density is 28, the molecular formula is C_n H_2n where n is:',
  [],
  '4', 0, '4',
  [
    'Vapour density VD = 28 => Molecular mass M = 2 * VD = 2 * 28 = 56 g/mol.',
    'Empirical formula mass of CH_2 = 12 + 2 = 14 g/mol.',
    'Ratio n = Molecular mass / Empirical formula mass = 56 / 14 = 4.',
    'Molecular formula is C_4H_8 (n = 4).'
  ],
  'Molar mass = 2 * VD = 56. Empirical unit mass CH_2 = 14 => n = 56 / 14 = 4.',
  '4'
);

builder.add(
  'Chemistry', 'Numerical', 'Numerical', 'JEE Advanced 2024 Paper 1', 'Chemical Bonding & Molecular Structure',
  'According to Molecular Orbital Theory (MOT), the bond order of the peroxide ion (O_2^2-) is:',
  [],
  '1', 0, '1',
  [
    'Total number of electrons in O_2^2- = 8 + 8 + 2 = 18 electrons.',
    'MO electronic configuration: σ1s^2 σ*1s^2 σ2s^2 σ*2s^2 σ2p_z^2 π2p_x^2 π2p_y^2 π*2p_x^2 π*2p_y^2.',
    'Bonding electrons N_b = 2 (σ1s) + 2 (σ2s) + 2 (σ2p_z) + 4 (π2p) = 10.',
    'Antibonding electrons N_a = 2 (σ*1s) + 2 (σ*2s) + 4 (π*2p) = 8.',
    'Bond Order = (N_b - N_a) / 2 = (10 - 8) / 2 = 2 / 2 = 1.'
  ],
  'O_2^2- has 18 e- (isoelectronic with F_2): Bond Order = (10 - 8)/2 = 1.',
  '1'
);

builder.add(
  'Chemistry', 'Numerical', 'Numerical', 'JEE Advanced 2019 Paper 1', 'Haloalkanes & Haloarenes',
  'When 1-bromobutane is treated with alcoholic KOH, it undergoes dehydrohalogenation to form but-1-ene. The number of stereoisomers possible for but-1-ene is:',
  [],
  '1', 0, '1',
  [
    'Structure of but-1-ene: CH_2=CH-CH_2-CH_3.',
    'The terminal carbon =CH_2 has two identical hydrogen atoms attached to it.',
    'Because of identical substituents on C1, but-1-ene CANNOT exhibit geometrical (cis-trans) isomerism.',
    'It also has no chiral stereocenter, so it has only 1 isomer (itself).'
  ],
  'Terminal alkene CH_2=CH-Et lacks geometric isomerism and chirality: exactly 1 isomer.',
  '1'
);

// --- Section 3: Single-Correct (Q31 - Q36) ---
builder.add(
  'Chemistry', 'Single-Correct', 'MCQ', 'JEE Advanced 2023 Paper 2', 'Aldehydes, Ketones & Carboxylic Acids',
  'Acetophenone (C_6H_5COCH_3) on treatment with I_2 in aqueous NaOH (iodoform test) gives a yellow precipitate of:',
  ['Iodoform (CHI_3)', 'Carbon tetraiodide (CI_4)', 'Diiodomethane (CH_2I_2)', 'Iodobenzene (C_6H_5I)'],
  '1', 0, '',
  [
    'Acetophenone has a methyl ketone group (-COCH_3).',
    'Under haloform conditions: C_6H_5COCH_3 + 3 I_2 + 4 NaOH -> CHI_3 (yellow ppt of iodoform) + C_6H_5COONa + 3 NaI + 3 H_2O.'
  ],
  'Methyl ketones undergo haloform reaction to produce yellow precipitate of CHI_3.',
  'Iodoform (CHI_3)'
);

builder.add(
  'Chemistry', 'Single-Correct', 'MCQ', 'JEE Advanced 2022 Paper 1', 'p Block Elements',
  'The hybridization and geometry of the interhalogen molecule IF_7 are:',
  ['sp^3d^3 and Pentagonal bipyramidal', 'sp^3d^2 and Octahedral', 'sp^3d and Trigonal bipyramidal', 'sp^3d^3 and Capped octahedral'],
  '1', 0, '',
  [
    'Central atom iodine has 7 valence electrons.',
    'It forms 7 single bonds with 7 fluorine atoms and has zero lone pairs.',
    'Steric number = 7 => sp^3d^3 hybridization, pentagonal bipyramidal geometry.'
  ],
  'IF_7: 7 bond pairs, 0 lone pairs => sp^3d^3, pentagonal bipyramidal.',
  'sp^3d^3 and Pentagonal bipyramidal'
);

builder.add(
  'Chemistry', 'Single-Correct', 'MCQ', 'JEE Advanced 2021 Paper 2', 'Alcohols, Phenols & Ethers',
  'When anisole (methoxybenzene) is heated with excess concentrated HI, the products obtained are:',
  ['Phenol and iodomethane', 'Iodobenzene and methanol', 'Iodobenzene and iodomethane', 'Phenol and methyl alcohol'],
  '1', 0, '',
  [
    'Structure: C_6H_5-O-CH_3.',
    'Protonation gives C_6H_5-O^+(H)-CH_3.',
    'The C_phenyl-O bond has partial double bond character due to resonance with benzene ring and is very strong.',
    'Nucleophilic iodide ion attacks the less hindered aliphatic methyl group via S_N2 mechanism, cleaving the O-CH_3 bond.',
    'Products formed: Phenol (C_6H_5OH) and Iodomethane (CH_3I).'
  ],
  'Cleavage of alkyl aryl ether with HI: Ar-O bond has partial double bond character, yields ArOH + MeI.',
  'Phenol and iodomethane'
);

builder.add(
  'Chemistry', 'Single-Correct', 'MCQ', 'JEE Advanced 2020 Paper 1', 'Amines, Diazonium Salts & Biomolecules',
  'Which of the following nitrogenous bases is present in RNA but NOT in DNA?',
  ['Uracil', 'Thymine', 'Cytosine', 'Adenine'],
  '1', 0, '',
  [
    'DNA contains the four nitrogenous bases: Adenine (A), Guanine (G), Cytosine (C), and Thymine (T).',
    'In RNA, Uracil (U) replaces Thymine (T).'
  ],
  'RNA contains Uracil instead of Thymine.',
  'Uracil'
);

builder.add(
  'Chemistry', 'Single-Correct', 'MCQ', 'JEE Advanced 2024 Paper 2', 'Classification of Elements & Periodic Properties',
  'Which of the following species is isoelectronic with CO?',
  ['CN^-', 'O_2', 'NO', 'N_2^+'],
  '1', 0, '',
  [
    'Number of electrons in CO = 6 (C) + 8 (O) = 14 electrons.',
    'In CN^-: 6 (C) + 7 (N) + 1 = 14 electrons. Isoelectronic!',
    'In O_2: 16 electrons; NO: 15 electrons; N_2^+: 13 electrons.'
  ],
  'CO has 14 electrons. CN^- has 6 + 7 + 1 = 14 electrons.',
  'CN^-'
);

builder.add(
  'Chemistry', 'Single-Correct', 'MCQ', 'JEE Advanced 2019 Paper 2', 'Hydrocarbons (Alkanes, Alkenes & Alkynes)',
  'Anti-Markovnikov addition of HBr to propene in the presence of organic peroxides proceeds via:',
  ['Free radical mechanism', 'Carbocation intermediate', 'Carbanion intermediate', 'Carbene addition'],
  '1', 0, '',
  [
    'In the presence of peroxide (Kharasch effect), HBr undergoes homolytic cleavage.',
    'Bromine free radical (Br·) adds to terminal carbon to form the more stable secondary free radical intermediate.',
    'This is a classic free-radical addition mechanism.'
  ],
  'Peroxide effect with HBr proceeds through a free radical chain mechanism.',
  'Free radical mechanism'
);

// ==========================================
// MATHEMATICS (18 Questions)
// ==========================================

// --- Section 1: Multi-Correct (Q37 - Q42) ---
builder.add(
  'Mathematics', 'Multi-Correct', 'MCQ', 'JEE Advanced 2023 Paper 2', 'Definite Integration',
  'Let I = ∫_0^(π/2) (sin^4 x) / (sin^4 x + cos^4 x) dx. Which of the following statements is/are correct?',
  [
    'The value of I is π/4.',
    'Under King\'s property x -> π/2 - x, I = ∫_0^(π/2) (cos^4 x) / (sin^4 x + cos^4 x) dx.',
    '2I = ∫_0^(π/2) 1 dx = π/2.',
    'The integrand is symmetric about x = π/4.'
  ],
  '1, 2, 3, 4', 0, '',
  [
    'Using King\'s property: I = ∫_0^(π/2) [sin^4(π/2 - x)] / [sin^4(π/2 - x) + cos^4(π/2 - x)] dx.',
    'I = ∫_0^(π/2) (cos^4 x) / (cos^4 x + sin^4 x) dx. (Option B is correct).',
    'Adding both: 2I = ∫_0^(π/2) [ (sin^4 x + cos^4 x) / (sin^4 x + cos^4 x) ] dx = ∫_0^(π/2) dx = π/2. (Option C is correct).',
    'I = π/4. (Option A is correct).',
    'Symmetry about π/4 holds since f(π/2 - x) + f(x) = 1. (Option D is correct).'
  ],
  'King property: I = integral_0^(pi/2) sin^4 / (sin^4 + cos^4) = pi/4.',
  'Options A, B, C, D are correct.'
);

builder.add(
  'Mathematics', 'Multi-Correct', 'MCQ', 'JEE Advanced 2022 Paper 1', 'Matrices & Determinants',
  'Let A be a 3 × 3 invertible real matrix. Which of the following statements is/are ALWAYS correct?',
  [
    'det(adj(A)) = (det A)^2',
    'adj(adj(A)) = (det A) * A',
    'det(A^-1) = 1 / det(A)',
    'If A is orthogonal (A^T A = I), then det(A) = ± 1.'
  ],
  '1, 2, 3, 4', 0, '',
  [
    'For any n × n matrix: det(adj A) = (det A)^(n-1). For n = 3, det(adj A) = (det A)^2. (Option A is correct).',
    'Formula: adj(adj A) = (det A)^(n-2) * A. For n = 3, adj(adj A) = (det A)^1 * A. (Option B is correct).',
    'A * A^-1 = I => det(A) * det(A^-1) = 1 => det(A^-1) = 1 / det(A). (Option C is correct).',
    'If A is orthogonal: det(A^T A) = det(I) = 1 => (det A)^2 = 1 => det A = ±1. (Option D is correct).'
  ],
  'Properties of adjugate: det(adj A) = |A|^(n-1), adj(adj A) = |A|^(n-2) A; orthogonal has |A| = +-1.',
  'Options A, B, C, D are correct.'
);

builder.add(
  'Mathematics', 'Multi-Correct', 'MCQ', 'JEE Advanced 2024 Paper 2', 'Vector Algebra & 3D Geometry',
  'Let u_vec and v_vec be two unit vectors and θ be the angle between them. Which of the following statements is/are correct?',
  [
    '|u_vec - v_vec| = 2 sin(θ/2)',
    '|u_vec + v_vec| = 2 cos(θ/2)',
    'If u_vec and v_vec are perpendicular, then |u_vec - v_vec| = sqrt(2).',
    '|u_vec × v_vec|^2 + (u_vec · v_vec)^2 = 1'
  ],
  '1, 2, 3, 4', 0, '',
  [
    '|u - v|^2 = |u|^2 + |v|^2 - 2(u·v) = 1 + 1 - 2 cos θ = 2(1 - cos θ) = 4 sin^2(θ/2).',
    'Taking square root gives |u - v| = 2 sin(θ/2). (Option A is correct).',
    '|u + v|^2 = 1 + 1 + 2 cos θ = 2(1 + cos θ) = 4 cos^2(θ/2) => |u + v| = 2 cos(θ/2). (Option B is correct).',
    'If θ = π/2, |u - v| = 2 sin(π/4) = 2 / sqrt(2) = sqrt(2). (Option C is correct).',
    'Lagrange identity: |u × v|^2 + (u · v)^2 = |u|^2 |v|^2 = 1. (Option D is correct).'
  ],
  'Unit vectors: |u - v| = 2 sin(theta/2), |u + v| = 2 cos(theta/2); Lagrange identity holds.',
  'Options A, B, C, D are correct.'
);

builder.add(
  'Mathematics', 'Multi-Correct', 'MCQ', 'JEE Advanced 2021 Paper 1', 'Complex Numbers',
  'Let z = x + i y be a complex number. If |z - 1| = |z + 1|, which of the following is/are correct?',
  [
    'The locus of z is the imaginary axis (y-axis).',
    'The real part of z is strictly zero (Re(z) = 0).',
    'z + z_bar = 0',
    'z is a purely imaginary number or zero.'
  ],
  '1, 2, 3, 4', 0, '',
  [
    '|z - 1| represents distance from (1, 0) and |z + 1| represents distance from (-1, 0).',
    'The locus of points equidistant from (1, 0) and (-1, 0) is the perpendicular bisector of the segment connecting them, which is the y-axis (x = 0).',
    'Therefore Re(z) = x = 0, meaning z is purely imaginary (or zero).',
    'Since x = 0, z + z_bar = (0 + iy) + (0 - iy) = 0. All options are correct.'
  ],
  '|z - 1| = |z + 1| represents perpendicular bisector: x = Re(z) = 0, purely imaginary axis.',
  'Options A, B, C, D are correct.'
);

builder.add(
  'Mathematics', 'Multi-Correct', 'MCQ', 'JEE Advanced 2020 Paper 2', 'Probability & Statistics',
  'A biased coin has probability of heads p = 2/3. The coin is tossed 4 times independently. Let X be the number of heads obtained. Which of the following is/are correct?',
  [
    'The distribution of X is Binomial B(n = 4, p = 2/3).',
    'The mean of X is E(X) = 8/3.',
    'The variance of X is Var(X) = 8/9.',
    'The probability of getting exactly 3 heads is 32/81.'
  ],
  '1, 2, 3, 4', 0, '',
  [
    'X follows Binomial(n = 4, p = 2/3, q = 1/3). (Option A is correct).',
    'Mean E(X) = n p = 4 * (2/3) = 8/3. (Option B is correct).',
    'Variance Var(X) = n p q = 4 * (2/3) * (1/3) = 8/9. (Option C is correct).',
    'P(X = 3) = 4C3 * (2/3)^3 * (1/3)^1 = 4 * (8/27) * (1/3) = 32/81. (Option D is correct).'
  ],
  'Binomial distribution: E(X) = np = 8/3, Var(X) = npq = 8/9, P(X=3) = 32/81.',
  'Options A, B, C, D are correct.'
);

builder.add(
  'Mathematics', 'Multi-Correct', 'MCQ', 'JEE Advanced 2019 Paper 1', 'Application of Derivatives (AOD)',
  'Let f(x) = x / (1 + x^2) for all x in R. Which of the following statements is/are correct?',
  [
    'The maximum value of f(x) is 1/2 occurring at x = 1.',
    'The minimum value of f(x) is -1/2 occurring at x = -1.',
    'f(x) is an odd function.',
    'f(x) is strictly increasing on the interval (-1, 1).'
  ],
  '1, 2, 3, 4', 0, '',
  [
    'f(-x) = (-x) / (1 + (-x)^2) = - f(x), so f is an odd function. (Option C is correct).',
    'f\'(x) = [ (1 + x^2)(1) - x(2x) ] / (1 + x^2)^2 = (1 - x^2) / (1 + x^2)^2.',
    'For x in (-1, 1), 1 - x^2 > 0, so f\'(x) > 0 (strictly increasing). (Option D is correct).',
    'Critical points: x = -1, 1.',
    'At x = 1: f(1) = 1 / (1 + 1) = 1/2 (Global maximum). (Option A is correct).',
    'At x = -1: f(-1) = -1 / (1 + 1) = -1/2 (Global minimum). (Option B is correct).'
  ],
  'f` = (1-x^2)/(1+x^2)^2: max f(1) = 1/2, min f(-1) = -1/2, increasing on (-1,1).',
  'Options A, B, C, D are correct.'
);

// --- Section 2: Numerical (Q43 - Q48) ---
builder.add(
  'Mathematics', 'Numerical', 'Numerical', 'JEE Advanced 2023 Paper 1', 'Conic Sections (Parabola, Ellipse, Hyperbola)',
  'The slope of the focal chord of the parabola y^2 = 16x that is tangent to the circle (x - 6)^2 + y^2 = 2 is m. The value of m^2 is:',
  [],
  '1', 0, '1',
  [
    'For parabola y^2 = 16x: 4a = 16 => a = 4. The focus S is (4, 0).',
    'Any focal chord passing through (4, 0) with slope m has equation: y - 0 = m(x - 4) => m x - y - 4m = 0.',
    'This chord is tangent to the circle with center (6, 0) and radius r = sqrt(2).',
    'Perpendicular distance from center (6, 0) to line equals radius:',
    '|m(6) - 0 - 4m| / sqrt(m^2 + 1) = sqrt(2).',
    '|2m| / sqrt(m^2 + 1) = sqrt(2) => 4 m^2 / (m^2 + 1) = 2.',
    '4 m^2 = 2 m^2 + 2 => 2 m^2 = 2 => m^2 = 1.'
  ],
  'Focal chord line mx - y - 4m = 0 tangent to circle: |2m|/sqrt(m^2+1) = sqrt(2) => 4m^2 = 2m^2 + 2 => m^2 = 1.',
  '1'
);

builder.add(
  'Mathematics', 'Numerical', 'Numerical', 'JEE Advanced 2022 Paper 2', 'Permutations & Combinations',
  'The number of ways in which 8 different books can be distributed equally among 4 students is:',
  [],
  '2520', 0, '2520',
  [
    'Each student receives 8 / 4 = 2 books.',
    'Number of ways to distribute 8 distinct objects into 4 distinct recipients with 2 books each:',
    '8! / (2! * 2! * 2! * 2!) = 40320 / (2 * 2 * 2 * 2) = 40320 / 16 = 2520.'
  ],
  'Distributing 8 distinct books to 4 distinct people with 2 each: 8! / (2!)^4 = 2520.',
  '2520'
);

builder.add(
  'Mathematics', 'Numerical', 'Numerical', 'JEE Advanced 2021 Paper 2', 'Binomial Theorem',
  'If the sum of all coefficients in the expansion of (2x - 1)^8 is S, then the value of S is:',
  [],
  '1', 0, '1',
  [
    'The sum of coefficients of a polynomial P(x) is obtained by substituting x = 1.',
    'Here P(x) = (2x - 1)^8.',
    'At x = 1: P(1) = (2(1) - 1)^8 = (1)^8 = 1.'
  ],
  'Sum of coefficients = P(1) = (2(1) - 1)^8 = 1^8 = 1.',
  '1'
);

builder.add(
  'Mathematics', 'Numerical', 'Numerical', 'JEE Advanced 2020 Paper 1', 'Area Under Curves (Integral Applications)',
  'The area (in square units) bounded by the curve y = sin x, the x-axis, and the vertical lines x = 0 to x = π is:',
  [],
  '2', 0, '2',
  [
    'For x in [0, π], sin x ≥ 0.',
    'Area = ∫_0^π sin x dx = [ - cos x ]_0^π = - cos(π) - (- cos 0) = - (-1) - (-1) = 1 + 1 = 2.'
  ],
  'Area = integral_0^pi sin x dx = [-cos x]_0^pi = 2.',
  '2'
);

builder.add(
  'Mathematics', 'Numerical', 'Numerical', 'JEE Advanced 2024 Paper 1', 'Differential Equations',
  'The degree of the differential equation (d^2y/dx^2)^3 + (dy/dx)^4 + y = 0 is:',
  [],
  '3', 0, '3',
  [
    'Highest order derivative in the equation is d^2y/dx^2 (order = 2).',
    'The power (exponent) of the highest order derivative when the equation is expressed as a polynomial in derivatives is 3.',
    'Therefore the degree is 3.'
  ],
  'Degree is exponent of highest order derivative (d^2y/dx^2)^3 => degree = 3.',
  '3'
);

builder.add(
  'Mathematics', 'Numerical', 'Numerical', 'JEE Advanced 2019 Paper 2', 'Sequences & Series (AP, GP, HP)',
  'If the 3rd term of an arithmetic progression is 7 and the 7th term is 3, the 10th term of the AP is:',
  [],
  '0', 0, '0',
  [
    'Let first term be a and common difference be d.',
    'T_3 = a + 2d = 7.',
    'T_7 = a + 6d = 3.',
    'Subtracting: 4d = -4 => d = -1.',
    'Then a + 2(-1) = 7 => a - 2 = 7 => a = 9.',
    'The 10th term T_10 = a + 9d = 9 + 9(-1) = 9 - 9 = 0.'
  ],
  'T_3 = a + 2d = 7, T_7 = a + 6d = 3 => d = -1, a = 9 => T_10 = 9 + 9(-1) = 0.',
  '0'
);

// --- Section 3: Single-Correct (Q49 - Q54) ---
builder.add(
  'Mathematics', 'Single-Correct', 'MCQ', 'JEE Advanced 2023 Paper 2', 'Quadratic Equations & Inequalities',
  'The number of real solutions of the equation e^x + e^(-x) = 2 cos x is:',
  ['1 (x = 0 only)', '2', '0 (no real solution)', 'Infinitely many'],
  '1', 0, '',
  [
    'By AM-GM inequality, for all real x: (e^x + e^(-x)) / 2 ≥ sqrt(e^x * e^(-x)) = 1 => e^x + e^(-x) ≥ 2.',
    'Equality holds if and only if e^x = e^(-x) => e^(2x) = 1 => x = 0.',
    'On the right hand side: 2 cos x ≤ 2 for all real x, with equality 2 cos x = 2 when cos x = 1 (i.e. x = 2kπ).',
    'Thus LHS ≥ 2 and RHS ≤ 2. The only possible solution is where both equal 2.',
    'At x = 0: LHS = 1 + 1 = 2, and RHS = 2 cos 0 = 2.',
    'For any non-zero x = 2kπ (k ≠ 0), LHS > 2 while RHS = 2.',
    'Hence x = 0 is the UNIQUE real solution.'
  ],
  'LHS >= 2 with equality only at x=0; RHS <= 2 with max 2 at x=2k pi. Unique intersection at x=0.',
  '1 (x = 0 only)'
);

builder.add(
  'Mathematics', 'Single-Correct', 'MCQ', 'JEE Advanced 2022 Paper 1', 'Straight Lines & Circles',
  'The distance between the parallel lines 3x + 4y = 9 and 6x + 8y = 28 is:',
  ['1.0', '2.0', '1.5', '0.5'],
  '1', 0, '',
  [
    'Divide second equation by 2: 3x + 4y = 14.',
    'Distance between parallel lines ax + by = c_1 and ax + by = c_2 is d = |c_1 - c_2| / sqrt(a^2 + b^2).',
    'd = |9 - 14| / sqrt(3^2 + 4^2) = 5 / sqrt(25) = 5 / 5 = 1.0.'
  ],
  'Parallel lines: 3x + 4y = 9 and 3x + 4y = 14 => d = |14 - 9| / 5 = 1.0.',
  '1.0'
);

builder.add(
  'Mathematics', 'Single-Correct', 'MCQ', 'JEE Advanced 2021 Paper 2', 'Trigonometry & Inverse Trigonometric Functions',
  'The value of sin(sin^-1(3/5) + cos^-1(3/5)) is:',
  ['1', '0', '4/5', '7/25'],
  '1', 0, '',
  [
    'Identity: sin^-1(x) + cos^-1(x) = π/2 for all x in [-1, 1].',
    'Here x = 3/5, so sin^-1(3/5) + cos^-1(3/5) = π/2.',
    'Value = sin(π/2) = 1.'
  ],
  'sin^-1(x) + cos^-1(x) = pi/2 => sin(pi/2) = 1.',
  '1'
);

builder.add(
  'Mathematics', 'Single-Correct', 'MCQ', 'JEE Advanced 2020 Paper 1', 'Limits, Continuity & Differentiability',
  'The value of lim_(x -> ∞) (1 + 2/x)^x is:',
  ['e^2', 'e', '2e', 'e^(1/2)'],
  '1', 0, '',
  [
    'Standard limit formula: lim_(x -> ∞) (1 + k/x)^x = e^k.',
    'Here k = 2, so the limit is e^2.'
  ],
  'lim (1 + k/x)^x = e^k with k = 2 => e^2.',
  'e^2'
);

builder.add(
  'Mathematics', 'Single-Correct', 'MCQ', 'JEE Advanced 2024 Paper 2', 'Sets, Relations & Functions',
  'Let R be a relation on the set of integers Z defined by (a, b) in R if and only if (a - b) is divisible by 5. The relation R is:',
  ['An equivalence relation', 'Symmetric but not transitive', 'Reflexive and transitive but not symmetric', 'Not reflexive'],
  '1', 0, '',
  [
    'Reflexive: a - a = 0 is divisible by 5 for all a in Z. (Reflexive holds).',
    'Symmetric: If a - b = 5k, then b - a = -5k = 5(-k), also divisible by 5. (Symmetric holds).',
    'Transitive: If a - b = 5k and b - c = 5m, then a - c = (a - b) + (b - c) = 5(k + m), divisible by 5. (Transitive holds).',
    'Therefore R is reflexive, symmetric, and transitive, i.e., an equivalence relation.'
  ],
  'Congruence modulo 5 is reflexive, symmetric, and transitive, hence an equivalence relation.',
  'An equivalence relation'
);

builder.add(
  'Mathematics', 'Single-Correct', 'MCQ', 'JEE Advanced 2019 Paper 1', 'Indefinite Integrals',
  'The integral ∫ x * e^x dx is equal to:',
  ['(x - 1) e^x + C', '(x + 1) e^x + C', 'x^2 e^x / 2 + C', 'e^x - x + C'],
  '1', 0, '',
  [
    'Integration by parts: ∫ u v\' dx = u v - ∫ u\' v dx.',
    'Let u = x => u\' = 1; v\' = e^x => v = e^x.',
    '∫ x e^x dx = x e^x - ∫ e^x dx = x e^x - e^x + C = (x - 1) e^x + C.'
  ],
  'Integration by parts: x e^x - e^x + C = (x - 1) e^x + C.',
  '(x - 1) e^x + C'
);

module.exports = {
  SET_04_ADV_QUESTIONS: builder.getQuestions()
};
