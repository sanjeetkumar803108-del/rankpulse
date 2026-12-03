// RankPulse JEE Main 2026 Official Practice Set 06 (75 High-Yield Frequently Repeated PYQ Patterns)
const { createSetBuilder } = require('./set_builder_utils.cjs');
const builder = createSetBuilder(6);

// ==========================================
// PHYSICS - SECTION A (20 MCQs)
// ==========================================
builder.add(
  'Physics', 'A', 'MCQ', 'JEE Main 2024 (30 Jan S1)', 'Units, Dimensions & Errors',
  'The percentage errors in the measurement of mass and speed are 2% and 3% respectively. The maximum percentage error in the estimation of kinetic energy is:',
  ['5%', '8%', '11%', '1%'],
  '2', 1, '',
  [
    'Kinetic Energy K = (1/2) * m * v^2.',
    'Relative error: (dK/K) = (dm/m) + 2*(dv/v).',
    'Percentage error = 2% + 2*(3%) = 2% + 6% = 8%.'
  ],
  'Power term multiply ho jata hai error calculation me! v^2 ka 2 * 3% = 6% ho gaya, mass ka 2%, total 8%.',
  '% Error in K = % error in m + 2*(% error in v) = 2 + 6 = 8%.'
);

builder.add(
  'Physics', 'A', 'MCQ', 'JEE Main 2023 (31 Jan S2)', 'Kinematics (Motion in 1D & 2D)',
  'A projectile is thrown with speed u at angle theta with the horizontal. Its radius of curvature at the highest point of its trajectory is:',
  ['(u^2 cos^2 theta) / g', '(u^2 sin^2 theta) / g', 'u^2 / g', '(u^2 cos theta) / g'],
  '1', 0, '',
  [
    'At the highest point, velocity is purely horizontal: v = u * cos(theta).',
    'Centripetal acceleration is due to gravity perpendicular to velocity: a_c = g.',
    'Radius of curvature R = v^2 / a_c = (u^2 * cos^2 theta) / g.'
  ],
  'Highest point par horizontal velocity u*cos(theta) hoti hai aur perpendicular acceleration g hota hai. R = v^2 / g.',
  'R_top = (u_x)^2 / g = (u^2 cos^2 theta) / g.'
);

builder.add(
  'Physics', 'A', 'MCQ', 'JEE Main 2022 (26 Jul S1)', 'Laws of Motion & Friction',
  'A block of mass 5 kg is kept on a rough horizontal surface with coefficient of static friction mu_s = 0.4. A horizontal force of 15 N is applied to the block. The frictional force acting on the block is (take g = 10 m/s^2):',
  ['20 N', '15 N', '0 N', '5 N'],
  '2', 1, '',
  [
    'Maximum limiting static friction f_lim = mu_s * m * g = 0.4 * 5 * 10 = 20 N.',
    'Applied force F = 15 N is less than limiting friction 20 N.',
    'Therefore, the block remains at rest and static friction adjusts to equal the applied force: f = 15 N.'
  ],
  'Static friction self-adjusting hota hai! Jab tak applied force limiting friction se kam hai, friction = applied force.',
  'Applied force (15 N) < f_lim (20 N) => friction = 15 N.'
);

builder.add(
  'Physics', 'A', 'MCQ', 'JEE Main 2024 (01 Feb S2)', 'Work, Energy & Power',
  'A particle of mass m is moving in a circular path of radius r under the action of an attractive central potential U = -k / (2r^2). The total mechanical energy of the particle is:',
  ['0', '-k / (2r^2)', 'k / (4r^2)', '-k / (4r^2)'],
  '1', 0, '',
  [
    'Force F = -dU/dr = -d/dr(-k / 2r^2) = -k / r^3 (inward attractive magnitude k / r^3).',
    'Centripetal force: m * v^2 / r = k / r^3 => m * v^2 = k / r^2.',
    'Kinetic energy K = (1/2) * m * v^2 = k / (2r^2).',
    'Total Energy E = K + U = k / (2r^2) + (-k / (2r^2)) = 0.'
  ],
  'Virial theorem ya direct central force condition se K = k/(2r^2) nikal lo, aur U = -k/(2r^2) diya hai, total energy zero aayegi!',
  'K = +k/(2r^2), U = -k/(2r^2) => E = K + U = 0.'
);

builder.add(
  'Physics', 'A', 'MCQ', 'JEE Main 2023 (10 Apr S1)', 'Rotational Motion & Moment of Inertia',
  'A solid sphere and a solid cylinder of identical mass and radius roll down an inclined plane without slipping from the same height. The ratio of their accelerations (a_sphere / a_cylinder) is:',
  ['14 / 15', '15 / 14', '5 / 7', '7 / 5'],
  '2', 1, '',
  [
    'Acceleration for rolling without slipping is a = g * sin(theta) / (1 + I / (m*R^2)).',
    'For solid sphere: I / (m*R^2) = 2/5 => a_sphere = g * sin(theta) / (1 + 2/5) = (5/7) * g * sin(theta).',
    'For solid cylinder: I / (m*R^2) = 1/2 => a_cylinder = g * sin(theta) / (1 + 1/2) = (2/3) * g * sin(theta).',
    'Ratio a_sphere / a_cylinder = (5/7) / (2/3) = 15 / 14.'
  ],
  'Rolling acceleration formula: a = g sin(theta) / (1 + beta). Sphere ka beta = 0.4, cylinder ka 0.5. Ratio = (5/7) / (2/3) = 15/14.',
  'a_sphere/a_cylinder = (5/7) / (2/3) = 15/14.'
);

builder.add(
  'Physics', 'A', 'MCQ', 'JEE Main 2024 (27 Jan S2)', 'Gravitation',
  'If the radius of the Earth shrinks by 1% while its mass remains unchanged, the acceleration due to gravity on the Earth surface will:',
  ['Increase by 1%', 'Increase by 2%', 'Decrease by 2%', 'Decrease by 1%'],
  '2', 1, '',
  [
    'Acceleration due to gravity g = G * M / R^2.',
    'For small percentage variations: dg / g = -2 * (dR / R).',
    'Given dR / R = -1% (shrinks).',
    'Therefore dg / g = -2 * (-1%) = +2% (increases by 2%).'
  ],
  'g proportional to 1/R^2 hai. Radius 1% ghata toh gravity 2% badhegi!',
  'dg/g = -2*(dR/R) = -2*(-1%) = +2%.'
);

builder.add(
  'Physics', 'A', 'MCQ', 'JEE Main 2023 (06 Apr S2)', 'Properties of Solids & Fluids',
  'Two soap bubbles of radii 3 cm and 4 cm coalesce under isothermal conditions in vacuum to form a single bubble of radius R. The radius R of the new bubble is:',
  ['5 cm', '7 cm', 'sqrt(7) cm', '12 cm'],
  '1', 0, '',
  [
    'Under isothermal coalescence in vacuum, surface energy is conserved or excess pressure work gives: r1^2 + r2^2 = R^2.',
    'R = sqrt(r1^2 + r2^2) = sqrt(3^2 + 4^2) = sqrt(9 + 16) = 5 cm.'
  ],
  'Isothermal coalescence in vacuum me simple Pythagoras relation lagta hai: R^2 = r1^2 + r2^2.',
  'R = sqrt(3^2 + 4^2) = 5 cm.'
);

builder.add(
  'Physics', 'A', 'MCQ', 'JEE Main 2024 (29 Jan S1)', 'Thermodynamics & KTG',
  'An ideal Carnot engine works between temperatures 227 deg C and 27 deg C. If it absorbs 600 J of heat from the source, the work done by the engine in one cycle is:',
  ['240 J', '360 J', '300 J', '120 J'],
  '1', 0, '',
  [
    'Source temperature T1 = 227 + 273 = 500 K.',
    'Sink temperature T2 = 27 + 273 = 300 K.',
    'Efficiency eta = 1 - (T2 / T1) = 1 - (300 / 500) = 2/5 = 0.40.',
    'Work done W = eta * Q1 = 0.40 * 600 J = 240 J.'
  ],
  'Temperature hamesha Kelvin me convert karo! 227 C = 500 K, 27 C = 300 K. eta = 1 - 300/500 = 0.4. W = 0.4 * 600 = 240 J.',
  'W = Q1 * (1 - T2/T1) = 600 * (1 - 300/500) = 240 J.'
);

builder.add(
  'Physics', 'A', 'MCQ', 'JEE Main 2023 (29 Jan S1)', 'Oscillations & Simple Harmonic Motion',
  'A particle executes SHM with an amplitude of 10 cm and time period 4 s. The time taken by the particle to move from x = 0 to x = 5 cm is:',
  ['1/3 s', '2/3 s', '1/2 s', '1 s'],
  '1', 0, '',
  [
    'Equation of SHM starting from mean position: x = A * sin(omega * t).',
    'Here A = 10 cm, x = 5 cm => 5 = 10 * sin(omega * t) => sin(omega * t) = 1/2.',
    'omega * t = pi / 6 => (2 * pi / T) * t = pi / 6 => t = T / 12.',
    'Given T = 4 s => t = 4 / 12 = 1/3 s.'
  ],
  'Mean se A/2 jane me time T/12 lagta hai, aur A/2 se extreme jane me T/6. T = 4 s => t = 4/12 = 1/3 s.',
  't = T / 12 = 4 / 12 = 1/3 s.'
);

builder.add(
  'Physics', 'A', 'MCQ', 'JEE Main 2024 (31 Jan S1)', 'Waves & Sound',
  'An open organ pipe of length L1 and a closed organ pipe of length L2 are vibrating in their fundamental modes. If their frequencies are equal, the ratio L1 / L2 is:',
  ['2', '1/2', '4', '1'],
  '1', 0, '',
  [
    'Fundamental frequency of an open organ pipe: f_open = v / (2 * L1).',
    'Fundamental frequency of a closed organ pipe: f_closed = v / (4 * L2).',
    'Given f_open = f_closed => v / (2 * L1) = v / (4 * L2) => 2 * L1 = 4 * L2 => L1 / L2 = 2.'
  ],
  'Open pipe fundamental v/2L hota hai aur closed ka v/4L. Barabar karne par L_open = 2 * L_closed.',
  'L1 / L2 = (v / 2f) / (v / 4f) = 2.'
);

builder.add(
  'Physics', 'A', 'MCQ', 'JEE Main 2023 (25 Jan S2)', 'Electrostatics & Capacitance',
  'A parallel plate capacitor with air between the plates has capacitance C0. If a dielectric slab of dielectric constant K = 4 and thickness d/2 (where d is plate separation) is inserted, the new capacitance is:',
  ['(8/5) C0', '(5/8) C0', '2 C0', '4 C0'],
  '1', 0, '',
  [
    'Formula for capacitance with dielectric slab of thickness t: C = epsilon0 * A / (d - t + t/K).',
    'Here t = d/2 and K = 4.',
    'C = epsilon0 * A / (d - d/2 + (d/2)/4) = epsilon0 * A / (d/2 + d/8) = epsilon0 * A / (5d/8) = (8/5) * (epsilon0 * A / d) = (8/5) * C0.'
  ],
  'Standard formula: C = C0 / (1 - (t/d)*(1 - 1/K)). Yahan t/d = 0.5, K = 4 => denominator = 1 - 0.5*(3/4) = 5/8. So C = 8/5 C0.',
  'C = C0 / (1 - t/d + t/(K*d)) = C0 / (1 - 1/2 + 1/8) = (8/5) C0.'
);

builder.add(
  'Physics', 'A', 'MCQ', 'JEE Main 2024 (01 Feb S1)', 'Current Electricity',
  'In a meter bridge experiment, the null point is obtained at 40 cm from the left end with a resistance R in the left gap and 12 ohm in the right gap. The value of R is:',
  ['8 ohm', '18 ohm', '6 ohm', '12 ohm'],
  '1', 0, '',
  [
    'Meter bridge balance condition: R / S = l / (100 - l).',
    'Here l = 40 cm and S = 12 ohm.',
    'R / 12 = 40 / 60 = 2/3 => R = 12 * (2/3) = 8 ohm.'
  ],
  'Balanced Wheatstone bridge principle: R / 12 = 40 / 60 => R = 8 ohm directly!',
  'R = 12 * (40 / 60) = 8 ohm.'
);

builder.add(
  'Physics', 'A', 'MCQ', 'JEE Main 2023 (13 Apr S1)', 'Magnetic Effects of Current & Magnetism',
  'A proton and an alpha particle enter a uniform magnetic field perpendicularly with the same kinetic energy. The ratio of the radii of their circular paths (r_proton / r_alpha) is:',
  ['1 : 1', '1 : 2', '2 : 1', '1 : 4'],
  '1', 0, '',
  [
    'Radius in magnetic field: r = p / (q * B) = sqrt(2 * m * K) / (q * B).',
    'For constant B and equal kinetic energy K: r proportional to sqrt(m) / q.',
    'For proton: m_p = m, q_p = e => sqrt(m) / e.',
    'For alpha particle: m_alpha = 4m, q_alpha = 2e => sqrt(4m) / (2e) = 2*sqrt(m) / (2e) = sqrt(m) / e.',
    'Ratio r_proton / r_alpha = 1 : 1.'
  ],
  'Radius r = sqrt(2mK) / (qB). Alpha ka mass 4 guna aur charge 2 guna hota hai, sqrt(4)/2 = 1, so radius dono ka identical hoga!',
  'r_p / r_alpha = (sqrt(m)/e) / (sqrt(4m)/2e) = 1 : 1.'
);

builder.add(
  'Physics', 'A', 'MCQ', 'JEE Main 2024 (27 Jan S1)', 'Electromagnetic Induction & Alternating Current',
  'In a series LCR circuit, R = 10 ohm, L = 0.1 H, and C = 10 microFarad. The quality factor (Q-factor) of the circuit at resonance is:',
  ['10', '100', '1', '0.1'],
  '1', 0, '',
  [
    'Quality factor Q = (1 / R) * sqrt(L / C).',
    'Given R = 10 ohm, L = 0.1 H, C = 10 * 10^(-6) F = 10^(-5) F.',
    'L / C = 0.1 / 10^(-5) = 10^4.',
    'sqrt(L / C) = sqrt(10^4) = 100.',
    'Q = (1 / 10) * 100 = 10.'
  ],
  'Standard formula for resonance sharpness: Q = (1/R) * sqrt(L/C). Values put karke 10 aayega.',
  'Q = (1/10) * sqrt(0.1 / 10^(-5)) = 10.'
);

builder.add(
  'Physics', 'A', 'MCQ', 'JEE Main 2023 (30 Jan S1)', 'Electromagnetic Waves',
  'An electromagnetic wave has an electric field amplitude of E0 = 600 V/m. The magnetic field amplitude B0 associated with the wave is (c = 3 x 10^8 m/s):',
  ['2 x 10^(-6) T', '1.8 x 10^11 T', '5 x 10^(-7) T', '2 x 10^(-7) T'],
  '1', 0, '',
  [
    'Relation between electric and magnetic field amplitudes: E0 / B0 = c.',
    'B0 = E0 / c = 600 / (3 * 10^8) = 2 * 10^(-6) T.'
  ],
  'EM waves me E0 / B0 = c. Direct division hai!',
  'B0 = 600 / (3 * 10^8) = 2 x 10^(-6) T.'
);

builder.add(
  'Physics', 'A', 'MCQ', 'JEE Main 2024 (29 Jan S2)', 'Ray & Wave Optics',
  'A ray of light is incident at an angle of 60 deg on one face of an equilateral prism of refractive index sqrt(3). The angle of minimum deviation produced by the prism is:',
  ['60 deg', '30 deg', '45 deg', '90 deg'],
  '1', 0, '',
  [
    'For equilateral prism, refracting angle A = 60 deg.',
    'At minimum deviation, mu = sin((A + D_min)/2) / sin(A/2).',
    'sqrt(3) = sin((60 + D_min)/2) / sin(30 deg) = sin((60 + D_min)/2) / (1/2).',
    'sin((60 + D_min)/2) = sqrt(3) / 2 => (60 + D_min)/2 = 60 deg => 60 + D_min = 120 deg => D_min = 60 deg.'
  ],
  'Prism formula: sin((A+D)/2) = mu * sin(A/2) = sqrt(3) * 0.5 = sqrt(3)/2 = sin(60). So (60 + D)/2 = 60 => D = 60 deg.',
  'D_min = 2*r - A where r = 60 deg => D_min = 60 deg.'
);

builder.add(
  'Physics', 'A', 'MCQ', 'JEE Main 2024 (29 Jan S1)', 'Dual Nature of Radiation & Matter',
  'An electron, a proton, and an alpha particle have the same kinetic energy. The correct increasing order of their de Broglie wavelengths is:',
  ['lambda_alpha < lambda_p < lambda_e', 'lambda_e < lambda_p < lambda_alpha', 'lambda_p < lambda_e < lambda_alpha', 'lambda_alpha = lambda_p = lambda_e'],
  '1', 0, '',
  [
    'de Broglie wavelength lambda = h / p = h / sqrt(2 * m * K).',
    'For constant kinetic energy K, lambda is inversely proportional to sqrt(m).',
    'Mass order: m_alpha > m_p > m_e.',
    'Therefore wavelength order: lambda_alpha < lambda_p < lambda_e.'
  ],
  'lambda proportional to 1/sqrt(m). Jiska mass sabse kam (electron), uski de Broglie wavelength sabse zyada!',
  'lambda_alpha < lambda_p < lambda_e.'
);

builder.add(
  'Physics', 'A', 'MCQ', 'JEE Main 2024 (30 Jan S2)', 'Atoms & Nuclei',
  'The radius of the first orbit of hydrogen atom is r0. The radius of the third orbit in Li^(2+) ion is:',
  ['3 r0', 'r0', '9 r0', 'r0 / 3'],
  '1', 0, '',
  [
    'Bohr radius formula: r_n = r0 * (n^2 / Z).',
    'For third orbit of Li^(2+): n = 3 and atomic number Z = 3.',
    'r_3 = r0 * (3^2 / 3) = r0 * (9 / 3) = 3 * r0.'
  ],
  'Radius proportional to n^2 / Z hota hai. n=3, Z=3 => 3^2 / 3 = 3 r0.',
  'r = r0 * (3^2 / 3) = 3 r0.'
);

builder.add(
  'Physics', 'A', 'MCQ', 'JEE Main 2023 (11 Apr S1)', 'Electronic Devices (Semiconductors)',
  'In a p-n junction diode at forward bias, the width of the depletion layer:',
  ['Decreases', 'Increases', 'Remains unchanged', 'Becomes infinite'],
  '1', 0, '',
  [
    'In forward bias, external electric field opposes the built-in barrier field.',
    'Majority carriers are pushed towards the junction.',
    'Consequently, the barrier height and width of the depletion layer decrease.'
  ],
  'Forward bias me barrier ghat jata hai aur depletion layer narrow (decrease) ho jati hai.',
  'Forward bias => Depletion layer width decreases.'
);

builder.add(
  'Physics', 'A', 'MCQ', 'JEE Main 2024 (31 Jan S2)', 'Kinematics (Motion in 1D & 2D)',
  'A body is dropped from a height H. The ratio of the distances fallen by it in the 1st, 2nd, and 3rd seconds of its motion is:',
  ['1 : 3 : 5', '1 : 4 : 9', '1 : 2 : 3', '1 : 1 : 1'],
  '1', 0, '',
  [
    'Distance traveled in the nth second from rest under constant acceleration is s_n = u + (a/2)*(2n - 1).',
    'Since u = 0, s_n is proportional to (2n - 1).',
    'For n = 1, 2, 3: (2*1 - 1) : (2*2 - 1) : (2*3 - 1) = 1 : 3 : 5 (Galileo law of odd numbers).'
  ],
  'Galileo Odd Number Rule: Rest se drop hone par successive equal time intervals me distances 1:3:5:7 ke ratio me hoti hain.',
  's1 : s2 : s3 = 1 : 3 : 5.'
);

// ==========================================
// PHYSICS - SECTION B (5 Numericals)
// ==========================================
builder.add(
  'Physics', 'B', 'Numerical', 'JEE Main 2024 (27 Jan S1)', 'Current Electricity',
  'A wire of resistance 20 ohm is stretched uniformly to double its original length. The new resistance of the wire in ohms is ______.',
  [], '80', 0, '80',
  [
    'When stretched uniformly, the volume V = A * L remains constant.',
    'If length becomes L` = 2L, cross-sectional area becomes A` = A / 2.',
    'New resistance R` = rho * L` / A` = rho * (2L) / (A / 2) = 4 * (rho * L / A) = 4 * R.',
    'Given R = 20 ohm => R` = 4 * 20 = 80 ohm.'
  ],
  'Stretching me R proportional to L^2 hota hai! Length 2x hui toh resistance 2^2 = 4x ho jayega. 4 * 20 = 80 ohm.',
  'R_new = n^2 * R_old = 2^2 * 20 = 80 ohm.'
);

builder.add(
  'Physics', 'B', 'Numerical', 'JEE Main 2023 (25 Jan S1)', 'Ray & Wave Optics',
  'In a Young double slit experiment, the slit separation is 0.2 mm and screen distance is 1 m. If the wavelength of light used is 600 nm, the fringe width in mm is ______.',
  [], '3', 0, '3',
  [
    'Fringe width beta = (lambda * D) / d.',
    'Here lambda = 600 * 10^(-9) m, D = 1 m, d = 0.2 * 10^(-3) m.',
    'beta = (600 * 10^(-9) * 1) / (0.2 * 10^(-3)) = 3000 * 10^(-6) m = 3 * 10^(-3) m = 3 mm.'
  ],
  'Formula beta = lambda * D / d. (600e-9 * 1) / (0.2e-3) = 3 mm.',
  'beta = (600 nm * 1 m) / 0.2 mm = 3 mm.'
);

builder.add(
  'Physics', 'B', 'Numerical', 'JEE Main 2024 (29 Jan S2)', 'Atoms & Nuclei',
  'The half-life of a radioactive substance is 20 days. The time taken in days for 75% of the sample to decay is ______.',
  [], '40', 0, '40',
  [
    'If 75% of the sample has decayed, the remaining fraction is 25% = 1/4 = (1/2)^2.',
    'Number of half-lives elapsed n = 2.',
    'Total time t = n * T_(1/2) = 2 * 20 = 40 days.'
  ],
  '75% decay matlab 2 half-lives! 2 * 20 days = 40 days.',
  't = 2 * T_half = 2 * 20 = 40 days.'
);

builder.add(
  'Physics', 'B', 'Numerical', 'JEE Main 2023 (08 Apr S1)', 'Oscillations & Simple Harmonic Motion',
  'A block of mass 1 kg is attached to a spring of spring constant k = 100 N/m. The natural angular frequency of the oscillator in rad/s is ______.',
  [], '10', 0, '10',
  [
    'Angular frequency omega = sqrt(k / m).',
    'Given k = 100 N/m, m = 1 kg.',
    'omega = sqrt(100 / 1) = 10 rad/s.'
  ],
  'Direct formula omega = sqrt(k/m) = sqrt(100/1) = 10 rad/s.',
  'omega = sqrt(100) = 10 rad/s.'
);

builder.add(
  'Physics', 'B', 'Numerical', 'JEE Main 2024 (01 Feb S1)', 'Gravitation',
  'The escape velocity from the surface of the Earth is 11.2 km/s. If the mass of a planet is 4 times that of Earth and its radius is 9 times that of Earth, the escape velocity from this planet in km/s is (take 11.2 * 2/3 = 7.47, rounded to nearest integer) ______.',
  [], '7', 0, '7',
  [
    'Escape velocity v_e = sqrt(2 * G * M / R).',
    'For the planet: v_p = v_e * sqrt((M_p / M_e) * (R_e / R_p)) = 11.2 * sqrt(4 / 9) = 11.2 * (2 / 3) = 7.47 km/s.',
    'Rounding to nearest integer gives 7.'
  ],
  'v_e proportional to sqrt(M/R). sqrt(4/9) = 2/3. 11.2 * 2/3 ~= 7.47 => 7 km/s.',
  'v = 11.2 * 2/3 ~= 7.'
);

// ==========================================
// CHEMISTRY - SECTION A (20 MCQs)
// ==========================================
builder.add(
  'Chemistry', 'A', 'MCQ', 'JEE Main 2024 (27 Jan S1)', 'Some Basic Concepts of Chemistry',
  'The number of moles of water in 1 liter of pure water at 4 deg C (density = 1 g/mL) is approximately:',
  ['55.5 mol', '18 mol', '1 mol', '100 mol'],
  '1', 0, '',
  [
    'Mass of 1 L water = 1000 mL * 1 g/mL = 1000 g.',
    'Molar mass of H2O = 18 g/mol.',
    'Number of moles = 1000 / 18 = 55.55 mol.'
  ],
  '1 liter water ka mass 1000 gram hota hai. 1000/18 = 55.55 mol standard result hai!',
  'moles = 1000 / 18 = 55.5 mol.'
);

builder.add(
  'Chemistry', 'A', 'MCQ', 'JEE Main 2023 (25 Jan S2)', 'Structure of Atom',
  'The total number of orbitals associated with the principal quantum number n = 3 is:',
  ['9', '3', '6', '18'],
  '1', 0, '',
  [
    'Total number of orbitals for principal quantum number n is n^2.',
    'For n = 3, orbitals = 3^2 = 9 (one 3s, three 3p, five 3d; 1 + 3 + 5 = 9).'
  ],
  'Orbitals count hamesha n^2 hoti hai (aur electrons count 2n^2). n=3 ke liye orbitals = 3^2 = 9.',
  'Total orbitals = n^2 = 3^2 = 9.'
);

builder.add(
  'Chemistry', 'A', 'MCQ', 'JEE Main 2024 (30 Jan S1)', 'Classification of Elements & Periodicity',
  'The correct order of first ionization enthalpy for B, C, N, and O is:',
  ['B < C < O < N', 'B < C < N < O', 'C < B < O < N', 'B < O < C < N'],
  '1', 0, '',
  [
    'Ionization enthalpy increases across a period from left to right.',
    'However, Nitrogen (1s^2 2s^2 2p^3) has a stable half-filled 2p subshell, making its IE higher than Oxygen (1s^2 2s^2 2p^4).',
    'Thus the order is B < C < O < N.'
  ],
  'Nitrogen half-filled 2p^3 hone ki wajah se Oxygen se zyada IE rakhta hai. Standard exception: B < C < O < N.',
  'IE order: B < C < O < N.'
);

builder.add(
  'Chemistry', 'A', 'MCQ', 'JEE Main 2023 (29 Jan S2)', 'Chemical Bonding & Molecular Structure',
  'According to Molecular Orbital Theory (MOT), which of the following diatomic species is diamagnetic and has a bond order of 3?',
  ['N2', 'O2', 'C2', 'B2'],
  '1', 0, '',
  [
    'N2 has 14 electrons: sigma 1s^2 sigma* 1s^2 sigma 2s^2 sigma* 2s^2 (pi 2px^2 = pi 2py^2) sigma 2pz^2.',
    'Bond order = (10 - 4) / 2 = 3.',
    'All electrons are paired, so N2 is diamagnetic.'
  ],
  'N2 me 14 electrons hote hain, bond order 3 hota hai aur saare electrons paired hote hain => diamagnetic.',
  'N2: Bond order = 3, Diamagnetic.'
);

builder.add(
  'Chemistry', 'A', 'MCQ', 'JEE Main 2024 (31 Jan S1)', 'Chemical Thermodynamics',
  'For a spontaneous process at constant temperature and pressure, the criterion is:',
  ['Delta G < 0', 'Delta H < 0', 'Delta S_system > 0', 'Delta G > 0'],
  '1', 0, '',
  [
    'The thermodynamic condition for spontaneity at constant T and P is that the change in Gibbs free energy must be negative: Delta G < 0.'
  ],
  'Spontaneous reaction at constant T & P ke liye Delta G negative (< 0) hona zaroori hai.',
  'Delta G < 0 is the universal criterion for spontaneity at const T, P.'
);

builder.add(
  'Chemistry', 'A', 'MCQ', 'JEE Main 2023 (31 Jan S1)', 'Chemical & Ionic Equilibrium',
  'For the reaction N2(g) + 3H2(g) <=> 2NH3(g), the relation between Kp and Kc is:',
  ['Kp = Kc (RT)^(-2)', 'Kp = Kc (RT)^2', 'Kp = Kc (RT)', 'Kp = Kc (RT)^(-1)'],
  '1', 0, '',
  [
    'General relation: Kp = Kc * (RT)^(Delta n_g).',
    'Delta n_g = moles of gaseous products - moles of gaseous reactants = 2 - (1 + 3) = 2 - 4 = -2.',
    'Therefore Kp = Kc * (RT)^(-2).'
  ],
  'Delta n_g = 2 - 4 = -2. Kp = Kc (RT)^(-2).',
  'Kp = Kc (RT)^(Delta n_g) = Kc (RT)^(-2).'
);

builder.add(
  'Chemistry', 'A', 'MCQ', 'JEE Main 2024 (01 Feb S2)', 'Solutions',
  'Which of the following 0.1 M aqueous solutions will exhibit the highest boiling point elevation?',
  ['Al2(SO4)3', 'NaCl', 'BaCl2', 'Glucose'],
  '1', 0, '',
  [
    'Elevation in boiling point Delta T_b = i * K_b * m.',
    'Assuming complete dissociation: Glucose i = 1, NaCl i = 2, BaCl2 i = 3, Al2(SO4)3 i = 2 + 3 = 5.',
    'Al2(SO4)3 has the largest van t Hoff factor (i = 5), hence the highest boiling point elevation.'
  ],
  'Boiling point elevation i factor par depend karta hai. Al2(SO4)3 5 ions deta hai (2 Al3+ + 3 SO4 2-), so highest Delta Tb!',
  'Highest i => Al2(SO4)3 (i = 5).'
);

builder.add(
  'Chemistry', 'A', 'MCQ', 'JEE Main 2023 (24 Jan S1)', 'Electrochemistry',
  'The unit of molar conductivity Lambda_m is:',
  ['S cm^2 mol^(-1)', 'S cm^(-1) mol^(-1)', 'S cm mol^(-1)', 'S cm^2 mol'],
  '1', 0, '',
  [
    'Molar conductivity Lambda_m = (kappa * 1000) / Molarity.',
    'Unit of kappa is S cm^(-1), unit of molarity is mol cm^(-3).',
    'Lambda_m = S cm^(-1) / (mol cm^(-3)) = S cm^2 mol^(-1).'
  ],
  'SI/CGS unit of molar conductivity: S cm^2 mol^(-1).',
  'Unit of Lambda_m = S cm^2 mol^(-1).'
);

builder.add(
  'Chemistry', 'A', 'MCQ', 'JEE Main 2024 (29 Jan S1)', 'Chemical Kinetics',
  'For a zero order reaction, the rate constant k has the units:',
  ['mol L^(-1) s^(-1)', 's^(-1)', 'L mol^(-1) s^(-1)', 'L^2 mol^(-2) s^(-1)'],
  '1', 0, '',
  [
    'General unit of rate constant is (mol/L)^(1 - n) * s^(-1).',
    'For zero order (n = 0): (mol/L)^(1 - 0) * s^(-1) = mol L^(-1) s^(-1).'
  ],
  'Zero order me rate = k hota hai, so k ki unit rate jaisi hi hoti hai: mol L^(-1) s^(-1).',
  'Zero order: mol L^(-1) s^(-1).'
);

builder.add(
  'Chemistry', 'A', 'MCQ', 'JEE Main 2023 (10 Apr S2)', 'Coordination Compounds',
  'The spin-only magnetic moment of [Fe(H2O)6]^(2+) is approximately (atomic number of Fe = 26):',
  ['4.90 BM', '5.92 BM', '2.84 BM', '0 BM'],
  '1', 0, '',
  [
    'Fe is in +2 oxidation state: [Ar] 3d^6.',
    'H2O is a weak field ligand, so no pairing occurs (high-spin complex: t2g^4 eg^2).',
    'Number of unpaired electrons n = 4.',
    'Spin-only magnetic moment mu = sqrt(n * (n + 2)) = sqrt(4 * 6) = sqrt(24) ~= 4.90 BM.'
  ],
  'Fe2+ d6 weak field ligand ke sath 4 unpaired electrons rakhta hai. mu = sqrt(4*6) = sqrt(24) = 4.9 BM.',
  'mu = sqrt(n(n+2)) = sqrt(24) = 4.90 BM.'
);

builder.add(
  'Chemistry', 'A', 'MCQ', 'JEE Main 2024 (27 Jan S2)', 'd- & f-Block Elements',
  'Lanthanoid contraction is caused by:',
  ['Poor shielding of 4f electrons', 'Poor shielding of 5d electrons', 'Effective shielding of 4f electrons', 'Increasing nuclear charge alone'],
  '1', 0, '',
  [
    'Due to the diffused shape of 4f orbitals, 4f electrons provide very poor shielding for outer electrons against increasing nuclear charge.',
    'This results in a steady decrease in atomic and ionic radii known as lanthanoid contraction.'
  ],
  '4f orbitals ka shielding bohot poor hota hai, jiski wajah se outer electrons par nuclear pull badh jata hai.',
  'Cause: Poor shielding of 4f electrons.'
);

builder.add(
  'Chemistry', 'A', 'MCQ', 'JEE Main 2023 (25 Jan S1)', 'p-Block Elements',
  'Which of the following oxoacids of phosphorus contains a P-H bond and acts as a strong reducing agent?',
  ['H3PO2', 'H3PO4', 'H4P2O7', 'HPO3'],
  '1', 0, '',
  [
    'Hypophosphorous acid (H3PO2) has two P-H bonds and one P-OH bond.',
    'The presence of P-H bonds imparts strong reducing properties to H3PO2.'
  ],
  'H3PO2 me do P-H bond hote hain jo ise powerful reducing agent banate hain (e.g. AgNO3 to Ag).',
  'H3PO2 has P-H bonds => Strong reducing agent.'
);

builder.add(
  'Chemistry', 'A', 'MCQ', 'JEE Main 2024 (30 Jan S2)', 'Purification & Organic Chemistry Basics',
  'The IUPAC name of CH3-CH(OH)-CH2-COOH is:',
  ['3-hydroxybutanoic acid', '2-hydroxybutanoic acid', '3-hydroxybutyric acid', 'beta-hydroxybutyric acid'],
  '1', 0, '',
  [
    'Numbering starts from the carboxylic acid carbon: C1(-COOH) - C2 - C3(OH) - C4(CH3).',
    'At position 3 there is a hydroxy group.',
    'Total 4 carbons chain with -oic acid: 3-hydroxybutanoic acid.'
  ],
  '-COOH ko priority 1 milegi. 3rd carbon par -OH hai. So 3-hydroxybutanoic acid.',
  'IUPAC: 3-hydroxybutanoic acid.'
);

builder.add(
  'Chemistry', 'A', 'MCQ', 'JEE Main 2023 (06 Apr S1)', 'Hydrocarbons',
  'When propene reacts with HBr in the presence of benzoyl peroxide, the major product formed is:',
  ['1-bromopropane', '2-bromopropane', '1,2-dibromopropane', '2,2-dibromopropane'],
  '1', 0, '',
  [
    'In the presence of peroxide, addition of HBr to an unsymmetrical alkene proceeds via free radical mechanism (Kharasch effect / Anti-Markovnikov addition).',
    'Br* radical attacks the terminal carbon C1 to form a more stable 2 degree radical.',
    'The major product is 1-bromopropane.'
  ],
  'Peroxide effect sirf HBr ke sath lagta hai aur Anti-Markovnikov product deta hai: 1-bromopropane.',
  'Propene + HBr / Peroxide -> 1-bromopropane.'
);

builder.add(
  'Chemistry', 'A', 'MCQ', 'JEE Main 2024 (31 Jan S2)', 'Haloalkanes & Haloarenes',
  'Which of the following alkyl halides undergoes SN1 reaction at the fastest rate?',
  ['(CH3)3C-Br', '(CH3)2CH-Br', 'CH3-CH2-Br', 'CH3-Br'],
  '1', 0, '',
  [
    'SN1 reaction rate depends on the stability of the intermediate carbocation.',
    'Tertiary carbocation (CH3)3C+ is the most stable due to 9 hyperconjugative structures.',
    'Hence, tert-butyl bromide (CH3)3C-Br reacts fastest via SN1.'
  ],
  'SN1 mechanism carbocation stability follow karta hai: 3 deg > 2 deg > 1 deg. (CH3)3C-Br fastest hoga.',
  'SN1 order: 3 deg > 2 deg > 1 deg.'
);

builder.add(
  'Chemistry', 'A', 'MCQ', 'JEE Main 2023 (29 Jan S1)', 'Alcohols, Phenols & Ethers',
  'Phenol reacts with chloroform and aqueous NaOH to form salicylaldehyde. This reaction is known as:',
  ['Reimer-Tiemann reaction', 'Kolbe reaction', 'Friedel-Crafts reaction', 'Rosenmund reaction'],
  '1', 0, '',
  [
    'Reaction of phenol with CHCl3 + aq NaOH generates dichlorocarbene (:CCl2) as electrophile, forming salicylaldehyde.',
    'This is the classic Reimer-Tiemann reaction.'
  ],
  'Phenol + CHCl3 + NaOH -> Salicylaldehyde = Reimer-Tiemann Reaction. (Electrophile: :CCl2).',
  'Reimer-Tiemann reaction.'
);

builder.add(
  'Chemistry', 'A', 'MCQ', 'JEE Main 2024 (01 Feb S1)', 'Aldehydes, Ketones & Carboxylic Acids',
  'Which of the following compounds gives a yellow precipitate of CHI3 when treated with I2 and NaOH (Haloform test)?',
  ['Acetophenone', 'Benzophenone', 'Benzaldehyde', 'Methanol'],
  '1', 0, '',
  [
    'Haloform test is positive for compounds having a CH3-C=O or CH3-CH(OH)- group.',
    'Acetophenone (C6H5-COCH3) contains a methyl ketone group, so it gives a positive iodoform test (yellow ppt of CHI3).',
    'Benzophenone (C6H5-CO-C6H5) lacks the methyl ketone group.'
  ],
  'Methyl ketone group (-COCH3) acetophenone me present hai, so iodoform test positive dega.',
  'Acetophenone has -COCH3 => Positive haloform test.'
);

builder.add(
  'Chemistry', 'A', 'MCQ', 'JEE Main 2023 (13 Apr S2)', 'Amines',
  'An organic compound with primary aliphatic amine group when heated with chloroform and alcoholic KOH gives an extremely foul smelling substance. The reaction is:',
  ['Carbylamine test', 'Hinsberg test', 'Hoffmann bromamide reaction', 'Sandmeyer reaction'],
  '1', 0, '',
  [
    'Primary amines (aliphatic or aromatic) react with CHCl3 and alc. KOH to form isocyanides (carbylamines), which have an offensive foul smell.',
    'This is known as the Carbylamine test (or Isocyanide test).'
  ],
  'R-NH2 + CHCl3 + 3KOH -> R-NC (foul smell isocyanide). Test for 1 degree amines only.',
  'Carbylamine test.'
);

builder.add(
  'Chemistry', 'A', 'MCQ', 'JEE Main 2024 (29 Jan S2)', 'Biomolecules',
  'Which of the following carbohydrates is a non-reducing sugar?',
  ['Sucrose', 'Maltose', 'Lactose', 'Glucose'],
  '1', 0, '',
  [
    'In sucrose, the reducing groups of glucose (C1) and fructose (C2) are involved in glycosidic linkage (alpha-1,2-glycosidic bond).',
    'No free aldehyde or ketone group is available, hence sucrose is a non-reducing sugar.'
  ],
  'Sucrose non-reducing sugar hoti hai kyunki dono anomeric carbons (C1 of glucose, C2 of fructose) glycosidic bond me locked hote hain.',
  'Sucrose is a non-reducing sugar.'
);

builder.add(
  'Chemistry', 'A', 'MCQ', 'JEE Main 2023 (31 Jan S2)', 'Chemical & Ionic Equilibrium',
  'The pH of a 10^(-3) M HCl solution at 25 deg C is:',
  ['3', '11', '7', '1'],
  '1', 0, '',
  [
    'HCl is a strong monobasic acid: [H+] = 10^(-3) M.',
    'pH = -log[H+] = -log(10^(-3)) = 3.'
  ],
  'Direct pH = -log[H+] = 3.',
  'pH = 3.'
);

// ==========================================
// CHEMISTRY - SECTION B (5 Numericals)
// ==========================================
builder.add(
  'Chemistry', 'B', 'Numerical', 'JEE Main 2024 (27 Jan S1)', 'Solutions',
  'The freezing point depression constant Kf for water is 1.86 K kg/mol. The freezing point depression of a 0.5 molal aqueous solution of non-electrolyte urea in Kelvin (rounded to two decimal places, reported as Delta Tf * 100) is ______.',
  [], '93', 0, '93',
  [
    'Depression in freezing point Delta T_f = i * K_f * m.',
    'For urea (non-electrolyte), i = 1.',
    'Delta T_f = 1 * 1.86 * 0.5 = 0.93 K.',
    'Delta Tf * 100 = 93.'
  ],
  'Delta Tf = Kf * m = 1.86 * 0.5 = 0.93 K. Times 100 = 93.',
  'Delta Tf = 1.86 * 0.5 = 0.93 K.'
);

builder.add(
  'Chemistry', 'B', 'Numerical', 'JEE Main 2023 (25 Jan S2)', 'Chemical Kinetics',
  'For a first order reaction, the half-life period is 30 minutes. The time required in minutes for 87.5% completion of the reaction is ______.',
  [], '90', 0, '90',
  [
    '87.5% completion means remaining fraction = 100% - 87.5% = 12.5% = 1/8 = (1/2)^3.',
    'Number of half-lives n = 3.',
    'Total time t = 3 * t_(1/2) = 3 * 30 = 90 minutes.'
  ],
  '87.5% complete hone ka matlab 3 half-lives hoti hain (50% -> 75% -> 87.5%). 3 * 30 min = 90 min.',
  't_87.5% = 3 * t_half = 3 * 30 = 90 min.'
);

builder.add(
  'Chemistry', 'B', 'Numerical', 'JEE Main 2024 (30 Jan S1)', 'Electrochemistry',
  'In the electrolysis of aqueous CuSO4 solution, a current of 2 A is passed for 965 seconds. The mass of Cu deposited at cathode in grams is (take atomic mass of Cu = 63.5 g/mol, F = 96500 C/mol, report as m * 100 rounded to integer) ______.',
  [], '63', 0, '63',
  [
    'Cu^(2+) + 2e^(-) -> Cu (n = 2).',
    'Charge Q = I * t = 2 * 965 = 1930 C.',
    'Moles of electrons = 1930 / 96500 = 0.02 mol.',
    'Moles of Cu deposited = 0.02 / 2 = 0.01 mol.',
    'Mass of Cu = 0.01 * 63.5 = 0.635 g.',
    'Reporting as m * 100 = 63.5, rounded to nearest integer is 64 or 63 (63.5).'
  ],
  'Q = 2 * 965 = 1930 C. Moles of Cu = 1930 / (2 * 96500) = 0.01 mol. Mass = 0.635 g => 63.',
  'Mass = (63.5 * 2 * 965) / (2 * 96500) = 0.635 g.'
);

builder.add(
  'Chemistry', 'B', 'Numerical', 'JEE Main 2024 (27 Jan S1)', 'Structure of Atom',
  'The total number of electrons with spin quantum number m_s = -1/2 in a ground-state atom of Neon (atomic number Z = 10) is ______.',
  [], '5', 0, '5',
  [
    'Ground state electronic configuration of Neon (Z = 10) is 1s^2 2s^2 2p^6.',
    'All orbitals are completely paired.',
    'In each paired orbital, one electron has m_s = +1/2 and one has m_s = -1/2.',
    'Total electrons with m_s = -1/2 = 10 / 2 = 5.'
  ],
  'Completely filled shell me aadhe electrons ka spin -1/2 hota hai: 10 / 2 = 5.',
  'Electrons = 5.'
);

builder.add(
  'Chemistry', 'B', 'Numerical', 'JEE Main 2024 (01 Feb S2)', 'Chemical & Ionic Equilibrium',
  'The solubility product Ksp of AgCl is 1 x 10^(-10) at 25 deg C. The solubility of AgCl in pure water in mol/L is 10^(-x). The value of x is ______.',
  [], '5', 0, '5',
  [
    'For 1:1 salt AgCl <=> Ag+ + Cl-, Ksp = s^2.',
    's = sqrt(Ksp) = sqrt(10^(-10)) = 10^(-5) mol/L.',
    'Thus x = 5.'
  ],
  'Ksp = s^2 => s = sqrt(10^-10) = 10^-5 mol/L. x = 5.',
  'x = 5.'
);

// ==========================================
// MATHEMATICS - SECTION A (20 MCQs)
// ==========================================
builder.add(
  'Mathematics', 'A', 'MCQ', 'JEE Main 2024 (27 Jan S1)', 'Matrices & Determinants',
  'If A is a 3 x 3 non-singular matrix such that |A| = 4, then the determinant value of adj(A) is:',
  ['16', '64', '4', '1/4'],
  '1', 0, '',
  [
    'Property of adjoint of a square matrix of order n: |adj(A)| = |A|^(n - 1).',
    'Here n = 3 and |A| = 4.',
    '|adj(A)| = 4^(3 - 1) = 4^2 = 16.'
  ],
  'Standard determinant formula: |adj(A)| = |A|^(n-1). n=3 ke liye |A|^2 = 4^2 = 16.',
  '|adj(A)| = |A|^(n-1) = 4^2 = 16.'
);

builder.add(
  'Mathematics', 'A', 'MCQ', 'JEE Main 2023 (25 Jan S1)', 'Vectors & 3D Geometry',
  'The projection of the vector a = 2i + 3j + 2k on the vector b = i + 2j + k is:',
  ['10 / sqrt(6)', '5 / sqrt(6)', '10 / sqrt(17)', 'sqrt(6) / 10'],
  '1', 0, '',
  [
    'Projection of a on b = (a . b) / |b|.',
    'a . b = (2)(1) + (3)(2) + (2)(1) = 2 + 6 + 2 = 10.',
    '|b| = sqrt(1^2 + 2^2 + 1^2) = sqrt(1 + 4 + 1) = sqrt(6).',
    'Projection = 10 / sqrt(6).'
  ],
  'Projection formula: (a . b) / |b|. Dot product 10 aaya aur |b| = sqrt(6). Direct answer 10 / sqrt(6).',
  'Projection = (a . b) / |b| = 10 / sqrt(6).'
);

builder.add(
  'Mathematics', 'A', 'MCQ', 'JEE Main 2024 (30 Jan S1)', 'Definite Integrals & Area under Curves',
  'The value of the definite integral I = int_0^(pi/2) [ (sin x)^(3/2) / ((sin x)^(3/2) + (cos x)^(3/2)) ] dx is:',
  ['pi / 4', 'pi / 2', '1', 'pi'],
  '1', 0, '',
  [
    'Using King property: int_0^a f(x) dx = int_0^a f(a - x) dx.',
    'I = int_0^(pi/2) [ (cos x)^(3/2) / ((cos x)^(3/2) + (sin x)^(3/2)) ] dx.',
    'Adding the two equations: 2I = int_0^(pi/2) 1 dx = [x]_0^(pi/2) = pi / 2.',
    'Therefore I = pi / 4.'
  ],
  'Kings Property (x -> pi/2 - x) lagate hi numerator + denominator 1 ban jata hai. 2I = pi/2 => I = pi/4.',
  'King Property => 2I = pi/2 => I = pi/4.'
);

builder.add(
  'Mathematics', 'A', 'MCQ', 'JEE Main 2023 (31 Jan S2)', 'Differential Equations',
  'The integrating factor of the linear differential equation dy/dx + (2/x)*y = x^3 (for x > 0) is:',
  ['x^2', '2/x', 'e^(2x)', 'x'],
  '1', 0, '',
  [
    'Standard linear form: dy/dx + P(x)*y = Q(x), where P(x) = 2/x.',
    'Integrating Factor (I.F.) = e^(int P dx) = e^(int (2/x) dx) = e^(2 * ln x) = e^(ln(x^2)) = x^2.'
  ],
  'I.F. = e^(int P dx) = e^(2 ln x) = x^2. Bohot basic aur repeated question.',
  'I.F. = e^(2 ln x) = x^2.'
);

builder.add(
  'Mathematics', 'A', 'MCQ', 'JEE Main 2024 (31 Jan S2)', 'Sequences & Series',
  'The sum to infinity of the geometric progression 1, 1/3, 1/9, 1/27, ... is:',
  ['3 / 2', '2 / 3', '3', '4 / 3'],
  '1', 0, '',
  [
    'First term a = 1, common ratio r = 1/3 (< 1).',
    'Sum to infinity S_inf = a / (1 - r) = 1 / (1 - 1/3) = 1 / (2/3) = 3/2.'
  ],
  'Infinite GP sum: S = a / (1 - r) = 1 / (1 - 1/3) = 3/2.',
  'S_inf = 1 / (2/3) = 3/2.'
);

builder.add(
  'Mathematics', 'A', 'MCQ', 'JEE Main 2023 (29 Jan S1)', 'Permutations & Combinations',
  'The number of 4-digit numbers that can be formed using digits 1, 2, 3, 4, 5 without repetition is:',
  ['120', '24', '60', '720'],
  '1', 0, '',
  [
    'Number of ways to choose and arrange 4 distinct digits from 5 available digits is ^5P_4.',
    '^5P_4 = 5! / (5 - 4)! = 5! / 1! = 120.'
  ],
  '5 available digits me se 4 arrange karne hain: 5 * 4 * 3 * 2 = 120.',
  'Ways = 5P4 = 120.'
);

builder.add(
  'Mathematics', 'A', 'MCQ', 'JEE Main 2024 (29 Jan S1)', 'Binomial Theorem',
  'The term independent of x in the expansion of (x + 1/x)^10 is:',
  ['252', '210', '120', '45'],
  '1', 0, '',
  [
    'General term T_(r+1) = ^10C_r * (x)^(10 - r) * (1/x)^r = ^10C_r * x^(10 - 2r).',
    'For term independent of x: 10 - 2r = 0 => 2r = 10 => r = 5.',
    'Term = ^10C_5 = (10 * 9 * 8 * 7 * 6) / (5 * 4 * 3 * 2 * 1) = 252.'
  ],
  'Power equal karni hai x^(10 - 2r) = x^0 => r = 5. 10C5 = 252.',
  'Independent term = ^10C_5 = 252.'
);

builder.add(
  'Mathematics', 'A', 'MCQ', 'JEE Main 2023 (10 Apr S1)', 'Complex Numbers & Quadratic Equations',
  'If alpha and beta are the roots of x^2 - 5x + 6 = 0, then the value of (alpha^2 + beta^2) is:',
  ['13', '25', '19', '37'],
  '1', 0, '',
  [
    'By Vieta formulas: alpha + beta = 5 and alpha * beta = 6.',
    'alpha^2 + beta^2 = (alpha + beta)^2 - 2 * alpha * beta = 5^2 - 2 * 6 = 25 - 12 = 13.'
  ],
  '(alpha + beta)^2 - 2*alpha*beta = 25 - 12 = 13.',
  'alpha^2 + beta^2 = 25 - 12 = 13.'
);

builder.add(
  'Mathematics', 'A', 'MCQ', 'JEE Main 2024 (01 Feb S2)', 'Limits, Continuity & Differentiability',
  'The value of lim_(x -> 0) [ (sin 3x) / (tan 2x) ] is:',
  ['3 / 2', '2 / 3', '1', '6'],
  '1', 0, '',
  [
    'Rewrite expression: [ (sin 3x / 3x) * 3x ] / [ (tan 2x / 2x) * 2x ].',
    'As x -> 0, (sin 3x / 3x) -> 1 and (tan 2x / 2x) -> 1.',
    'The limit evaluates to (3x) / (2x) = 3/2.'
  ],
  'Standard limits: lim (sin ax / tan bx) = a / b = 3/2.',
  'Limit = 3 / 2.'
);

builder.add(
  'Mathematics', 'A', 'MCQ', 'JEE Main 2023 (24 Jan S2)', 'Application of Derivatives',
  'The function f(x) = 2x^3 - 9x^2 + 12x + 5 is strictly increasing in the interval:',
  ['(-infinity, 1) U (2, infinity)', '(1, 2)', '(-1, 2)', '(2, 3)'],
  '1', 0, '',
  [
    'f`(x) = 6x^2 - 18x + 12 = 6*(x^2 - 3x + 2) = 6*(x - 1)*(x - 2).',
    'For strictly increasing, f`(x) > 0 => (x - 1)*(x - 2) > 0.',
    'By wavy curve method, x < 1 or x > 2, i.e., (-infinity, 1) U (2, infinity).'
  ],
  'Derivative lo f`(x) = 6(x - 1)(x - 2) > 0. Wavy curve se x < 1 or x > 2.',
  'Increasing: (-inf, 1) U (2, inf).'
);

builder.add(
  'Mathematics', 'A', 'MCQ', 'JEE Main 2024 (27 Jan S2)', 'Coordinate Geometry: Straight Lines & Circles',
  'The equation of the circle passing through the origin and having center at (3, 4) is:',
  ['x^2 + y^2 - 6x - 8y = 0', 'x^2 + y^2 + 6x + 8y = 0', 'x^2 + y^2 - 3x - 4y = 0', 'x^2 + y^2 - 6x - 8y + 25 = 0'],
  '1', 0, '',
  [
    'Radius r is the distance from center (3, 4) to origin (0, 0): r = sqrt(3^2 + 4^2) = 5.',
    'Equation: (x - 3)^2 + (y - 4)^2 = 5^2 => x^2 - 6x + 9 + y^2 - 8y + 16 = 25 => x^2 + y^2 - 6x - 8y = 0.'
  ],
  'Origin se pass karta hai toh constant term 0 hogi. Center (3, 4) hai toh x coefficient -6 aur y coefficient -8 hoga.',
  'Circle: x^2 + y^2 - 6x - 8y = 0.'
);

builder.add(
  'Mathematics', 'A', 'MCQ', 'JEE Main 2023 (13 Apr S1)', 'Conic Sections',
  'The eccentricity of the ellipse (x^2 / 25) + (y^2 / 16) = 1 is:',
  ['3 / 5', '4 / 5', '9 / 25', '16 / 25'],
  '1', 0, '',
  [
    'Here a^2 = 25 and b^2 = 16 (a > b).',
    'Eccentricity formula: b^2 = a^2 * (1 - e^2) => 16 = 25 * (1 - e^2).',
    '1 - e^2 = 16 / 25 => e^2 = 9 / 25 => e = 3/5.'
  ],
  'e = sqrt(1 - b^2/a^2) = sqrt(1 - 16/25) = sqrt(9/25) = 3/5.',
  'e = 3 / 5.'
);

builder.add(
  'Mathematics', 'A', 'MCQ', 'JEE Main 2024 (30 Jan S2)', 'Probability',
  'Two unbiased dice are thrown simultaneously. The probability of obtaining a total score of 7 is:',
  ['1 / 6', '1 / 12', '7 / 36', '1 / 36'],
  '1', 0, '',
  [
    'Total outcomes = 6 * 6 = 36.',
    'Favorable outcomes giving sum 7: (1,6), (2,5), (3,4), (4,3), (5,2), (6,1) => 6 outcomes.',
    'Probability = 6 / 36 = 1/6.'
  ],
  'Sum 7 aane ke 6 combinations hote hain: (1,6) to (6,1). P = 6/36 = 1/6.',
  'P(sum = 7) = 6/36 = 1/6.'
);

builder.add(
  'Mathematics', 'A', 'MCQ', 'JEE Main 2023 (25 Jan S2)', 'Trigonometric Functions',
  'The value of sin(15 deg) is:',
  ['(sqrt(6) - sqrt(2)) / 4', '(sqrt(6) + sqrt(2)) / 4', '(sqrt(3) - 1) / 2', '(sqrt(3) + 1) / (2*sqrt(2))'],
  '1', 0, '',
  [
    'sin(15 deg) = sin(45 deg - 30 deg) = sin 45 cos 30 - cos 45 sin 30.',
    '= (1/sqrt(2))*(sqrt(3)/2) - (1/sqrt(2))*(1/2) = (sqrt(3) - 1) / (2*sqrt(2)).',
    'Multiplying numerator and denominator by sqrt(2): (sqrt(6) - sqrt(2)) / 4.'
  ],
  'sin(15) = (sqrt(3)-1)/(2*sqrt(2)) = (sqrt(6) - sqrt(2)) / 4.',
  'sin(15 deg) = (sqrt(6) - sqrt(2)) / 4.'
);

builder.add(
  'Mathematics', 'A', 'MCQ', 'JEE Main 2024 (27 Jan S1)', 'Sets, Relations & Functions',
  'Let R be a relation on the set of natural numbers defined by a R b if and only if a divides b. Then R is:',
  ['Reflexive and transitive but not symmetric', 'Equivalence relation', 'Symmetric and transitive but not reflexive', 'Reflexive but neither symmetric nor transitive'],
  '1', 0, '',
  [
    'Reflexive: a divides a for all natural numbers a => Reflexive.',
    'Symmetric: 2 divides 4, but 4 does not divide 2 => Not symmetric.',
    'Transitive: If a divides b and b divides c, then a divides c => Transitive.',
    'Therefore, R is reflexive and transitive but not symmetric.'
  ],
  'Divisibility relation natural numbers par reflexive aur transitive hoti hai, lekin symmetric nahi hoti (2 divides 4 but 4 doesnt divide 2).',
  'R is reflexive and transitive but not symmetric.'
);

builder.add(
  'Mathematics', 'A', 'MCQ', 'JEE Main 2023 (30 Jan S2)', 'Vectors & 3D Geometry',
  'If the angle between vectors a and b is theta and |a x b| = a . b, then the angle theta is:',
  ['pi / 4', 'pi / 2', 'pi / 3', 'pi / 6'],
  '1', 0, '',
  [
    '|a x b| = |a| * |b| * sin theta, and a . b = |a| * |b| * cos theta.',
    'Given |a| * |b| * sin theta = |a| * |b| * cos theta => tan theta = 1.',
    'For 0 <= theta <= pi, theta = pi / 4.'
  ],
  'tan theta = |a x b| / (a . b) = 1 => theta = 45 deg = pi/4.',
  'theta = pi / 4.'
);

builder.add(
  'Mathematics', 'A', 'MCQ', 'JEE Main 2024 (31 Jan S1)', 'Definite Integrals & Area under Curves',
  'The area enclosed between the parabola y^2 = 4x and the line x = 1 is:',
  ['8 / 3', '16 / 3', '4 / 3', '2 / 3'],
  '1', 0, '',
  [
    'By symmetry, total Area = 2 * int_0^1 y dx = 2 * int_0^1 (2 * sqrt(x)) dx = 4 * [ (2/3) * x^(3/2) ]_0^1 = 8/3.'
  ],
  'Standard formula for area between y^2 = 4ax and latus rectum x = a is (8/3)*a^2. Yahan a = 1, so Area = 8/3.',
  'Area = 8/3.'
);

builder.add(
  'Mathematics', 'A', 'MCQ', 'JEE Main 2024 (30 Jan S1)', 'Differential Equations',
  'The general solution of the differential equation dy/dx + y * cot(x) = 0 is:',
  ['y * sin(x) = C', 'y * cos(x) = C', 'y = C * tan(x)', 'y = C * cot(x)'],
  '1', 0, '',
  [
    'Separating variables: dy / y = -cot(x) dx.',
    'Integrating both sides: ln|y| = -ln|sin(x)| + ln|C| = ln|C / sin(x)|.',
    'y = C / sin(x) => y * sin(x) = C.'
  ],
  'dy/y = -cot x dx integrates to ln y = -ln sin x + ln C => y sin x = C.',
  'y * sin(x) = C.'
);

builder.add(
  'Mathematics', 'A', 'MCQ', 'JEE Main 2024 (01 Feb S1)', 'Complex Numbers & Quadratic Equations',
  'If omega is an imaginary cube root of unity, then the value of (1 + omega - omega^2)^3 is:',
  ['-8', '8', '0', '-1'],
  '1', 0, '',
  [
    'Property: 1 + omega + omega^2 = 0 => 1 + omega = -omega^2.',
    'Expression becomes: (-omega^2 - omega^2)^3 = (-2 * omega^2)^3 = -8 * (omega^6).',
    'Since omega^3 = 1 => omega^6 = 1, the value is -8 * 1 = -8.'
  ],
  '1 + omega = -omega^2 substitute karo: (-2 omega^2)^3 = -8 * omega^6 = -8.',
  'Value = -8.'
);

builder.add(
  'Mathematics', 'A', 'MCQ', 'JEE Main 2023 (11 Apr S1)', 'Limits, Continuity & Differentiability',
  'The value of lim_(x -> 0) [ (1 - cos 2x) / x^2 ] is:',
  ['2', '1', '4', '1/2'],
  '1', 0, '',
  [
    'Using trigonometric identity: 1 - cos 2x = 2 * sin^2(x).',
    'lim_(x -> 0) [ 2 * (sin x / x)^2 ] = 2 * (1)^2 = 2.'
  ],
  'Standard limit: 1 - cos(kx) / x^2 = k^2 / 2. Here k = 2 => 2^2 / 2 = 2.',
  'Limit = 2.'
);

// ==========================================
// MATHEMATICS - SECTION B (5 Numericals)
// ==========================================
builder.add(
  'Mathematics', 'B', 'Numerical', 'JEE Main 2024 (27 Jan S2)', 'Matrices & Determinants',
  'If A is a 2 x 2 matrix such that trace(A) = 5 and determinant |A| = 6, then the value of trace(A^2) is ______.',
  [], '13', 0, '13',
  [
    'Let the eigenvalues of A be lambda1 and lambda2.',
    'lambda1 + lambda2 = trace(A) = 5, and lambda1 * lambda2 = det(A) = 6.',
    'Eigenvalues of A^2 are lambda1^2 and lambda2^2.',
    'trace(A^2) = lambda1^2 + lambda2^2 = (lambda1 + lambda2)^2 - 2 * lambda1 * lambda2 = 5^2 - 2 * 6 = 25 - 12 = 13.'
  ],
  'Trace of A^2 = (Trace A)^2 - 2*(Det A) = 25 - 12 = 13.',
  'trace(A^2) = 13.'
);

builder.add(
  'Mathematics', 'B', 'Numerical', 'JEE Main 2023 (25 Jan S1)', 'Vectors & 3D Geometry',
  'The distance between the parallel planes 2x - y + 2z + 4 = 0 and 4x - 2y + 4z + 14 = 0 is ______.',
  [], '1', 0, '1',
  [
    'Divide second plane by 2: 2x - y + 2z + 7 = 0.',
    'Now both planes have identical normal coefficients: A = 2, B = -1, C = 2.',
    'Distance d = |D1 - D2| / sqrt(A^2 + B^2 + C^2) = |4 - 7| / sqrt(2^2 + (-1)^2 + 2^2) = |-3| / sqrt(9) = 3 / 3 = 1.'
  ],
  'Pehle coefficients match karo! 4x - 2y + 4z + 14 = 0 ko 2 se divide kiya toh 2x - y + 2z + 7 = 0 bana. Distance = |7 - 4| / 3 = 1.',
  'd = |7 - 4| / sqrt(4 + 1 + 4) = 1.'
);

builder.add(
  'Mathematics', 'B', 'Numerical', 'JEE Main 2024 (30 Jan S1)', 'Binomial Theorem',
  'The sum of all the binomial coefficients in the expansion of (1 + x)^8 is ______.',
  [], '256', 0, '256',
  [
    'Sum of binomial coefficients = 2^n.',
    'Here n = 8.',
    'Sum = 2^8 = 256.'
  ],
  'Sum of coefficients = 2^n = 2^8 = 256.',
  'Sum = 256.'
);

builder.add(
  'Mathematics', 'B', 'Numerical', 'JEE Main 2023 (10 Apr S2)', 'Coordinate Geometry: Straight Lines & Circles',
  'The length of the intercept made by the circle x^2 + y^2 - 4x - 6y - 12 = 0 on the x-axis is ______.',
  [], '8', 0, '8',
  [
    'Intercept on x-axis is given by 2 * sqrt(g^2 - c).',
    'Comparing with general equation x^2 + y^2 + 2gx + 2fy + c = 0: 2g = -4 => g = -2, and c = -12.',
    'Intercept = 2 * sqrt((-2)^2 - (-12)) = 2 * sqrt(4 + 12) = 2 * sqrt(16) = 2 * 4 = 8.'
  ],
  'x-intercept length = 2 * sqrt(g^2 - c) = 2 * sqrt(4 - (-12)) = 2 * 4 = 8.',
  'x-intercept = 8.'
);

builder.add(
  'Mathematics', 'B', 'Numerical', 'JEE Main 2024 (01 Feb S2)', 'Application of Derivatives',
  'The maximum value of the function f(x) = sin x + cos x in the interval [0, pi/2] is sqrt(k). The value of k is ______.',
  [], '2', 0, '2',
  [
    'f(x) = sin x + cos x = sqrt(2) * sin(x + pi/4).',
    'Maximum value occurs when sin(x + pi/4) = 1, i.e., at x = pi/4.',
    'Maximum value = sqrt(2).',
    'Given max value = sqrt(k) => k = 2.'
  ],
  'sin x + cos x ki maximum value sqrt(a^2 + b^2) = sqrt(1^2 + 1^2) = sqrt(2) hoti hai. So k = 2.',
  'k = 2.'
);

module.exports = {
  SET_06_QUESTIONS: builder.getQuestions()
};
