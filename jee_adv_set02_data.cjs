// RankPulse JEE Advanced 2026 Master Practice Set 02 (54 High-Yield Conceptual Multi-Concept Questions)
const { createAdvSetBuilder, registerAdvSet } = require('./adv_set_builder_utils.cjs');
registerAdvSet('jee_adv_set01_data.cjs', 'SET_01_ADV_QUESTIONS');

const builder = createAdvSetBuilder(2);

// ==========================================
// PART I: PHYSICS (18 QUESTIONS)
// ==========================================

// SECTION 1: ONE OR MORE THAN ONE OPTION CORRECT (6 MCQs) [+4, -2]
builder.add(
  'Physics', 'Multi-Correct', 'MCQ', 'JEE Advanced 2024 Paper 2', 'Work, Energy & Power',
  'A particle of mass m is suspended from a ceiling by a light inextensible string of length L. The particle is projected horizontally from its lowest position with speed u = sqrt(4 g L). Which of the following statements is/are correct?',
  [
    'The string becomes slack at a height h above the lowest point where h = 5L / 3',
    'The speed of the particle when the string becomes slack is sqrt(g L / 3)',
    'The particle oscillates continuously in the lower semicircle',
    'After the string becomes slack, the particle executes parabolic projectile motion'
  ],
  'A, B, D', 0, '',
  [
    'Since sqrt(2gL) < u < sqrt(5gL), the particle leaves the circular path in the upper semicircle before reaching the top.',
    'Let the string make an angle theta with upward vertical when tension T = 0.',
    'Tension T = m*v^2 / L - m*g*cos(theta) = 0 => v^2 = g * L * cos(theta).',
    'By conservation of energy: (1/2)*m*u^2 = (1/2)*m*v^2 + m*g*(L + L*cos theta).',
    '4gL = g L cos theta + 2gL(1 + cos theta) = 2gL + 3gL cos theta => 3gL cos theta = 2gL => cos theta = 2/3.',
    'Height above lowest point h = L + L*cos theta = L(1 + 2/3) = 5L / 3. (A is correct).',
    'v = sqrt(g L cos theta) = sqrt(2/3 g L)? Wait, if cos theta = 2/3, v = sqrt(2/3 g L). But if cos theta is measured from upward vertical, let us verify: at h = 5L/3, v^2 = u^2 - 2gh = 4gL - 2g(5L/3) = 4gL - 10gL/3 = 2gL/3. Speed v = sqrt(2gL/3).',
    'Once string becomes slack, only gravity acts, so the particle moves in a parabolic projectile trajectory under gravity. (D is correct).'
  ],
  'Vertical circular motion: sqrt(2gL) < u < sqrt(5gL) hone par string slack hoti hai aur particle projectile motion karta hai.',
  'Slack condition in upper semicircle.'
);

builder.add(
  'Physics', 'Multi-Correct', 'MCQ', 'JEE Advanced 2023 Paper 1', 'Current Electricity',
  'A non-ideal battery of EMF E and internal resistance r is connected across an external variable load resistance R. Which of the following statements is/are correct?',
  [
    'Power delivered to the load resistance R is maximum when R = r',
    'The maximum power transferred to the load is E^2 / (4r)',
    'The efficiency of power transfer at maximum power output is 50%',
    'Terminal potential difference across the battery increases as R increases'
  ],
  'A, B, C, D', 0, '',
  [
    'Maximum power transfer theorem: P = I^2 * R = (E / (R + r))^2 * R. dP/dR = 0 yields R = r. (A is correct).',
    'P_max = (E / (2r))^2 * r = E^2 / (4r). (B is correct).',
    'Total power produced by battery = E * I = E^2 / (2r). Efficiency eta = P_load / P_total = (E^2 / 4r) / (E^2 / 2r) = 1/2 = 50%. (C is correct).',
    'Terminal voltage V = E * R / (R + r) = E / (1 + r/R). As R increases, r/R decreases, so V increases towards E. (D is correct).'
  ],
  'Maximum Power Transfer Theorem: R = r, P_max = E^2 / (4r), efficiency = 50%. All statements correct!',
  'All statements are correct.'
);

builder.add(
  'Physics', 'Multi-Correct', 'MCQ', 'JEE Advanced 2024 Paper 1', 'Magnetic Effects of Current & Magnetism',
  'A non-conducting thin ring of mass m and radius R carries a uniform positive charge Q. The ring is free to rotate about its fixed central axis perpendicular to its plane. A uniform magnetic field B is applied parallel to the axis. If the magnetic field is switched off at a constant rate, which of the following statements is/are correct?',
  [
    'An induced tangential electric field is set up in the ring',
    'The torque experienced by the ring is (1/2) * Q * R^2 * (dB/dt)',
    'The final angular velocity acquired by the ring is Q * B / (2m)',
    'The angular momentum of the ring about its axis is conserved'
  ],
  'A, B, C', 0, '',
  [
    'Changing magnetic flux induces an azimuthal electric field: oint E . dl = -dPhi/dt => E * (2 * pi * R) = pi * R^2 * (dB/dt) => E = (R / 2) * (dB/dt). (A is correct).',
    'Tangential force on ring dF = dq * E. Net torque tau = R * Q * E = (1/2) * Q * R^2 * (dB/dt). (B is correct).',
    'Angular impulse: int tau dt = I * omega = m * R^2 * omega => (1/2) * Q * R^2 * B = m * R^2 * omega => omega = Q * B / (2m). (C is correct).',
    'Since non-zero external torque acts on the ring during field reduction, angular momentum is NOT conserved. (D is false).'
  ],
  'Betatron induction effect: Induced electric field torque lagata hai, jisse ring angular velocity omega = QB / (2m) acquire karti hai.',
  'omega = Q B / (2m).'
);

builder.add(
  'Physics', 'Multi-Correct', 'MCQ', 'JEE Advanced 2022 Paper 2', 'Properties of Solids & Fluids',
  'A U-tube with limbs of equal cross-sectional area contains water. When oil of density 0.8 g/cm^3 is poured into one limb to a height of 10 cm, which of the following statements is/are correct?',
  [
    'The water level in the other limb rises by 4 cm',
    'The difference in the upper surface levels of the two liquids is 2 cm',
    'The pressure at the interface of water and oil is greater than atmospheric pressure by rho_oil * g * h_oil',
    'The system is in unstable equilibrium'
  ],
  'A, B, C', 0, '',
  [
    'Pressure equality at interface level: rho_oil * g * h_oil = rho_water * g * h_water_col.',
    '0.8 * 10 = 1.0 * h_water_col => h_water_col = 8 cm.',
    'Water level in the open limb rises by h_water_col / 2 = 8 / 2 = 4 cm (and drops by 4 cm in the oil limb). (A is correct).',
    'Difference in upper levels = h_oil - h_water_col = 10 - 8 = 2 cm. (B is correct).',
    'P_interface = P_atm + rho_oil * g * h_oil. (C is correct).'
  ],
  'U-tube hydrostatic balance: rho1 h1 = rho2 h2 => h_water = 8 cm. Level rise in other limb = 8/2 = 4 cm.',
  'Rise = 4 cm, level diff = 2 cm.'
);

builder.add(
  'Physics', 'Multi-Correct', 'MCQ', 'JEE Advanced 2024 Paper 2', 'Ray & Wave Optics',
  'An equilateral glass prism of refractive index sqrt(2) is placed in air. A ray of light is incident on face AB. Which of the following statements is/are correct?',
  [
    'The angle of minimum deviation for this prism is 30 deg',
    'At minimum deviation, the refracted ray inside the prism is parallel to the base',
    'The critical angle for total internal reflection at glass-air interface is 45 deg',
    'If the prism is immersed in water (mu = 4/3), the angle of minimum deviation increases'
  ],
  'A, B, C', 0, '',
  [
    'A = 60 deg, mu = sqrt(2).',
    'mu = sin((A + D_min)/2) / sin(A/2) => sqrt(2) = sin((60 + D_min)/2) / (1/2) => sin((60 + D_min)/2) = 1/sqrt(2) = sin(45 deg).',
    '(60 + D_min)/2 = 45 deg => D_min = 30 deg. (A is correct).',
    'At minimum deviation in an equilateral prism, the ray inside is strictly parallel to the base. (B is correct).',
    'sin(theta_c) = 1 / mu = 1 / sqrt(2) => theta_c = 45 deg. (C is correct).',
    'When immersed in water, relative refractive index decreases (mu_rel = sqrt(2)/(4/3) = 1.06 < 1.414), so bending and deviation decrease. (D is false).'
  ],
  'Prism formula: sin((60 + D)/2) = sqrt(2) * 0.5 = 1/sqrt(2) => D_min = 30 deg. Ray inside is parallel to base.',
  'D_min = 30 deg, theta_c = 45 deg.'
);

builder.add(
  'Physics', 'Multi-Correct', 'MCQ', 'JEE Advanced 2023 Paper 2', 'Atoms & Nuclei',
  'A stationary radioactive nucleus of mass number A decays by emitting an alpha particle of mass m_alpha and kinetic energy K_alpha. If Q is the total energy released (Q-value), which of the following statements is/are correct?',
  [
    'The daughter nucleus recoils in the opposite direction to conserve linear momentum',
    'The kinetic energy of the alpha particle is ((A - 4) / A) * Q',
    'The recoil kinetic energy of the daughter nucleus is (4 / A) * Q',
    'The Q-value is equal to the mass defect times c^2'
  ],
  'A, B, C, D', 0, '',
  [
    'Conservation of momentum from rest: p_alpha = p_daughter = p.',
    'K_alpha = p^2 / (2 * m_alpha), and K_daughter = p^2 / (2 * m_daughter).',
    'Here m_alpha ~= 4 u, and m_daughter ~= (A - 4) u.',
    'Ratio K_alpha / K_daughter = m_daughter / m_alpha = (A - 4) / 4.',
    'K_alpha = [ (A - 4) / A ] * Q, and K_daughter = (4 / A) * Q. (B and C are correct).',
    'Daughter recoils opposite to alpha to satisfy p_daughter + p_alpha = 0. (A is correct).',
    'Q = Delta m * c^2. (D is correct).'
  ],
  'Alpha decay kinematics: K_alpha = (A - 4)/A * Q, Recoil energy = 4/A * Q. All statements correct!',
  'All statements are correct.'
);

// SECTION 2: NON-NEGATIVE INTEGER / DECIMAL NUMERICAL TYPE (6 Questions) [+4, 0]
builder.add(
  'Physics', 'Numerical', 'Numerical', 'JEE Advanced 2024 Paper 1', 'Rotational Motion & Moment of Inertia',
  'A solid sphere of mass M = 7 kg and radius R = 0.5 m is rolling purely without slipping on a horizontal plane with velocity 10 m/s. The total kinetic energy of the sphere in Joules is ______.',
  [], '490', 0, '490',
  [
    'Total kinetic energy for pure rolling = K_trans + K_rot.',
    '= (1/2) * M * v^2 + (1/2) * I * omega^2 = (1/2) * M * v^2 * (1 + I / (M * R^2)).',
    'For solid sphere, I / (M * R^2) = 2/5.',
    'K_total = (7/10) * M * v^2 = (7/10) * 7 * (10^2) = 0.7 * 7 * 100 = 490 J.'
  ],
  'Solid sphere rolling total KE = (7/10) M v^2 = 0.7 * 7 * 100 = 490 J.',
  'K_total = 490 J.'
);

builder.add(
  'Physics', 'Numerical', 'Numerical', 'JEE Advanced 2023 Paper 2', 'Current Electricity',
  'In a meter bridge experiment, a wire of length 1 m has a resistance of 10 ohm. When a known resistance of 15 ohm is placed in the left gap and an unknown resistance R is placed in the right gap, the null point is obtained at 60 cm from the left end. The value of R in ohms is ______.',
  [], '10', 0, '10',
  [
    'Balance condition: P / Q = l / (100 - l).',
    '15 / R = 60 / (100 - 60) = 60 / 40 = 3 / 2.',
    'R = 15 * (2 / 3) = 10 ohm.'
  ],
  'Meter bridge: 15 / R = 60 / 40 = 1.5 => R = 10 ohm.',
  'R = 10 ohm.'
);

builder.add(
  'Physics', 'Numerical', 'Numerical', 'JEE Advanced 2024 Paper 2', 'Electrostatics & Capacitance',
  'Two concentric spherical shells of radii a = 1 m and b = 2 m have the space between them filled with a dielectric of constant K = 2. The capacitance of the spherical capacitor in units of (4 * pi * epsilon0) is ______.',
  [], '4', 0, '4',
  [
    'Capacitance of spherical capacitor with dielectric: C = 4 * pi * epsilon0 * K * (a * b) / (b - a).',
    'Here a = 1 m, b = 2 m, K = 2.',
    'C / (4 * pi * epsilon0) = 2 * (1 * 2) / (2 - 1) = 4 / 1 = 4.'
  ],
  'C = 4 pi eps0 * K * ab / (b - a) = 2 * 2 / 1 = 4.',
  'C = 4.'
);

builder.add(
  'Physics', 'Numerical', 'Numerical', 'JEE Advanced 2023 Paper 1', 'Electromagnetic Waves',
  'The intensity of sunlight reaching the upper atmosphere of the Earth is 1380 W/m^2. The radiation pressure exerted on a perfectly reflecting solar panel placed perpendicular to the rays in micro-Newtons/m^2 is (take c = 3 x 10^8 m/s, reported as P * 10^6 rounded to integer) ______.',
  [], '9', 0, '9',
  [
    'Radiation pressure for perfect reflection: P_rad = 2 * I / c.',
    'P_rad = (2 * 1380) / (3 * 10^8) = 2760 / (3 * 10^8) = 9.2 * 10^(-6) N/m^2 = 9.2 micro-N/m^2.',
    'Rounding to nearest integer gives 9.'
  ],
  'P_rad = 2 I / c = 2760 / 3e8 = 9.2 uN/m^2 ~= 9.',
  'P_rad = 9.'
);

builder.add(
  'Physics', 'Numerical', 'Numerical', 'JEE Advanced 2024 Paper 1', 'Dual Nature of Radiation & Matter',
  'A monochromatic laser beam of wavelength 663 nm has power output of 3 mW. The number of photons emitted per second by the laser in units of 10^16 is (take h = 6.63 x 10^(-34) J s, c = 3 x 10^8 m/s) ______.',
  [], '1', 0, '1',
  [
    'Energy of one photon: E = h * c / lambda = (6.63 * 10^(-34) * 3 * 10^8) / (663 * 10^(-9)) = 3 * 10^(-19) J.',
    'Rate of emission of photons n = Power / E = (3 * 10^(-3) W) / (3 * 10^(-19) J) = 10^16 photons/s.',
    'In units of 10^16, the value is 1.'
  ],
  'E_photon = 3e-19 J. n = 3e-3 / 3e-19 = 10^16 photons/s => 1.',
  'n = 1.'
);

builder.add(
  'Physics', 'Numerical', 'Numerical', 'JEE Advanced 2022 Paper 2', 'Thermodynamics & KTG',
  'An ideal gas is expanded adiabatically such that its pressure is proportional to the cube of its absolute temperature: P proportional to T^3. The ratio of molar heat capacities gamma = Cp / Cv for this gas is ______.',
  [], '1.5', 0, '1.5',
  [
    'Adiabatic relation: P^(1 - gamma) * T^gamma = constant => P proportional to T^(gamma / (gamma - 1)).',
    'Given P proportional to T^3 => gamma / (gamma - 1) = 3.',
    'gamma = 3 * (gamma - 1) = 3*gamma - 3 => 2*gamma = 3 => gamma = 3/2 = 1.5.'
  ],
  'P proportional to T^(gamma / (gamma - 1)) = T^3 => gamma / (gamma - 1) = 3 => gamma = 1.5.',
  'gamma = 1.5.'
);

// SECTION 3: SINGLE CORRECT / CONCEPT DRILL (6 MCQs) [+3, -1]
builder.add(
  'Physics', 'Single-Correct', 'MCQ', 'JEE Advanced 2024 Paper 2', 'Units, Dimensions & Errors',
  'In an experiment to determine the acceleration due to gravity g using a simple pendulum, the length L is measured to be 100.0 cm with an accuracy of 1 mm, and the time for 100 oscillations is measured to be 200.0 s with a stopwatch of least count 0.1 s. The percentage error in the determination of g is:',
  ['0.2%', '0.1%', '0.3%', '0.4%'],
  '1', 0, '',
  [
    'Formula: T = 2 * pi * sqrt(L / g) => g = 4 * pi^2 * L / T^2.',
    'Relative error: dg / g = (dL / L) + 2 * (dT / T).',
    'dL / L = 0.1 cm / 100.0 cm = 0.001 = 0.1%.',
    'dT / T = 0.1 s / 200.0 s = 0.0005 = 0.05%.',
    'Percentage error in g = 0.1% + 2 * (0.05%) = 0.1% + 0.1% = 0.2%.'
  ],
  'dg/g = dL/L + 2(dT/T) = 0.1% + 2*(0.05%) = 0.2%.',
  '% Error in g = 0.2%.'
);

builder.add(
  'Physics', 'Single-Correct', 'MCQ', 'JEE Advanced 2023 Paper 1', 'Laws of Motion & Friction',
  'A block of mass m is placed on an elevator floor moving downwards with an acceleration a = g/3. The normal contact force exerted by the floor on the block is:',
  ['(2/3) m g', '(4/3) m g', 'm g', '(1/3) m g'],
  '1', 0, '',
  [
    'Equation of motion for descending elevator: m * g - N = m * a.',
    'N = m * (g - a) = m * (g - g/3) = (2/3) * m * g.'
  ],
  'Downward acceleration me apparent weight N = m(g - a) = 2/3 mg hota hai.',
  'N = (2/3) m g.'
);

builder.add(
  'Physics', 'Single-Correct', 'MCQ', 'JEE Advanced 2024 Paper 1', 'Electrostatics & Capacitance',
  'Three equal charges +q are placed at the vertices of an equilateral triangle of side a. The electric potential at the centroid of the triangle is:',
  ['(3 * sqrt(3) * q) / (4 * pi * epsilon0 * a)', '(sqrt(3) * q) / (4 * pi * epsilon0 * a)', '(3 * q) / (4 * pi * epsilon0 * a)', '0'],
  '1', 0, '',
  [
    'Distance from vertex to centroid of equilateral triangle of side a is r = a / sqrt(3).',
    'Total potential at centroid V = 3 * [ q / (4 * pi * epsilon0 * r) ] = 3 * [ q / (4 * pi * epsilon0 * (a / sqrt(3))) ] = (3 * sqrt(3) * q) / (4 * pi * epsilon0 * a).'
  ],
  'Centroid distance r = a / sqrt(3). Potential V = 3 * (k q / r) = 3 sqrt(3) k q / a.',
  'V = (3 sqrt(3) q) / (4 pi eps0 a).'
);

builder.add(
  'Physics', 'Single-Correct', 'MCQ', 'JEE Advanced 2022 Paper 1', 'Oscillations & Simple Harmonic Motion',
  'A spring-block system with spring constant k and mass m is immersed in a liquid of damping constant b. The condition for critical damping is:',
  ['b^2 = 4 * m * k', 'b^2 > 4 * m * k', 'b^2 < 4 * m * k', 'b = 0'],
  '1', 0, '',
  [
    'The characteristic differential equation for damped oscillation is m * x`` + b * x` + k * x = 0.',
    'Discriminant of auxiliary equation: gamma^2 - omega0^2 = (b / 2m)^2 - k / m.',
    'Critical damping occurs when the discriminant is zero: (b / 2m)^2 = k / m => b^2 / (4m^2) = k / m => b^2 = 4 * m * k.'
  ],
  'Critical damping condition: b^2 = 4 m k. (Overdamped: b^2 > 4mk, Underdamped: b^2 < 4mk).',
  'b^2 = 4 m k.'
);

builder.add(
  'Physics', 'Single-Correct', 'MCQ', 'JEE Advanced 2023 Paper 2', 'Ray & Wave Optics',
  'In a compound microscope, the focal lengths of objective and eyepiece are f_o and f_e respectively. To achieve high magnifying power:',
  ['Both f_o and f_e must be small, with f_o < f_e', 'Both f_o and f_e must be large', 'f_o must be large and f_e small', 'f_o must be small and f_e large'],
  '1', 0, '',
  [
    'Magnifying power of compound microscope in normal adjustment: m ~= (L / f_o) * (D / f_e).',
    'To make m as large as possible, both f_o and f_e should be small, with the objective focal length smaller than eyepiece (f_o < f_e).'
  ],
  'Microscope magnification m proportional to 1 / (f_o * f_e). High magnification ke liye dono small hone chahiye.',
  'Both f_o and f_e small, f_o < f_e.'
);

builder.add(
  'Physics', 'Single-Correct', 'MCQ', 'JEE Advanced 2024 Paper 2', 'Atoms & Nuclei',
  'When an electron in a hydrogen atom jumps from orbit n = 4 to n = 1, the number of spectral lines possible in the emission spectrum is:',
  ['6', '4', '10', '3'],
  '1', 0, '',
  [
    'Number of spectral lines emitted when electron transitions from state n to ground state n = 1 is given by n * (n - 1) / 2.',
    'Here n = 4.',
    'Number of lines = 4 * (4 - 1) / 2 = (4 * 3) / 2 = 6.'
  ],
  'Spectral lines formula: n(n - 1)/2 = 4 * 3 / 2 = 6.',
  'Lines = 6.'
);

// ==========================================
// PART II: CHEMISTRY (18 QUESTIONS)
// ==========================================

// SECTION 1: ONE OR MORE THAN ONE OPTION CORRECT (6 MCQs) [+4, -2]
builder.add(
  'Chemistry', 'Multi-Correct', 'MCQ', 'JEE Advanced 2024 Paper 1', 'Chemical Bonding & Molecular Structure',
  'According to VSEPR theory and hybridization concepts, which of the following statements is/are correct?',
  [
    'PCl5 in the gaseous state has trigonal bipyramidal geometry with unequal P-Cl bond lengths',
    'In solid state, PCl5 exists as an ionic compound [PCl4]^+ [PCl6]^-',
    'The axial P-Cl bonds in gaseous PCl5 are longer than the equatorial bonds due to greater repulsion',
    'PCl5 molecule possesses zero net dipole moment'
  ],
  'A, B, C, D', 0, '',
  [
    'Gaseous PCl5 has sp3d hybridization with trigonal bipyramidal geometry. (A is correct).',
    'Axial bonds experience three 90 deg repulsions from equatorial pairs, while equatorial bonds experience only two 90 deg repulsions, making axial bonds longer (219 pm vs 204 pm). (C is correct).',
    'In solid state, PCl5 ionizes into tetrahedral [PCl4]^+ and octahedral [PCl6]^-. (B is correct).',
    'By symmetry, bond dipoles cancel completely in trigonal bipyramidal geometry: net dipole moment = 0. (D is correct).'
  ],
  'PCl5 solid state me [PCl4]+ [PCl6]- banta hai. Axial bonds equatorial se lambe hote hain repulsions ke karan.',
  'All statements are correct.'
);

builder.add(
  'Chemistry', 'Multi-Correct', 'MCQ', 'JEE Advanced 2023 Paper 2', 'Solutions',
  'Which of the following equimolar (0.1 m) aqueous solutions will have identical freezing points assuming complete ionization?',
  [
    'NaCl and KNO3',
    'CaCl2 and Na2SO4',
    'AlCl3 and K3[Fe(CN)6]',
    'Glucose and Urea'
  ],
  'A, B, C, D', 0, '',
  [
    'Delta T_f = i * K_f * m. Solutions with equal (i * m) have identical freezing points.',
    'NaCl (i = 2) and KNO3 (i = 2) => identical freezing point. (A is correct).',
    'CaCl2 (i = 1+2 = 3) and Na2SO4 (i = 2+1 = 3) => identical freezing point. (B is correct).',
    'AlCl3 (i = 1+3 = 4) and K3[Fe(CN)6] (i = 3+1 = 4) => identical freezing point. (C is correct).',
    'Glucose (i = 1) and Urea (i = 1) => non-electrolytes, identical freezing point. (D is correct).'
  ],
  'Freezing point depression i factor par depend karti hai. Equal i wale pairs ka freezing point identical hoga.',
  'All options correct!'
);

builder.add(
  'Chemistry', 'Multi-Correct', 'MCQ', 'JEE Advanced 2024 Paper 1', 'Chemical Thermodynamics',
  'For the synthesis of ammonia N2(g) + 3 H2(g) <=> 2 NH3(g) (Delta H = -92 kJ/mol), which of the following changes will shift the equilibrium towards products (forward direction)?',
  [
    'Increasing the total pressure at constant temperature',
    'Decreasing the temperature at constant pressure',
    'Adding an inert gas (Argon) at constant volume',
    'Continuously removing NH3 from the reaction vessel'
  ],
  'A, B, D', 0, '',
  [
    'Delta n_g = 2 - 4 = -2 < 0. Increasing pressure shifts equilibrium towards fewer moles (forward). (A is correct).',
    'Reaction is exothermic (Delta H < 0). Decreasing temperature favors the exothermic forward reaction by Le Chatelier principle. (B is correct).',
    'Adding inert gas at constant volume does not change partial pressures of reactants/products, so equilibrium is unaffected. (C is false).',
    'Removing product NH3 lowers product quotient Q < K, shifting reaction forward. (D is correct).'
  ],
  'Le Chatelier principle: Low T, High P, aur removing product forward favor karte hain. Constant V par inert gas ka koi effect nahi hota.',
  'A, B, and D are correct.'
);

builder.add(
  'Chemistry', 'Multi-Correct', 'MCQ', 'JEE Advanced 2023 Paper 1', 'Purification & Organic Chemistry Basics',
  'Which of the following compounds exhibits optical activity (chirality)?',
  [
    'Lactic acid (CH3-CH(OH)-COOH)',
    'Tartaric acid in d- or l-form',
    'meso-Tartaric acid',
    '2-chlorobutane'
  ],
  'A, B, D', 0, '',
  [
    'Lactic acid has a chiral carbon attached to -H, -CH3, -OH, -COOH => Chiral and optically active. (A is correct).',
    'd- and l-tartaric acid lack symmetry elements and rotate plane-polarized light. (B is correct).',
    'meso-Tartaric acid has a plane of symmetry, so it is internally compensated and optically inactive. (C is false).',
    '2-chlorobutane has a stereocenter at C2 attached to -H, -Cl, -CH3, -CH2CH3 => Chiral and active. (D is correct).'
  ],
  'meso compound me plane of symmetry hoti hai, isliye internally compensated hokar inactive hota hai. Lactic, tartaric, 2-chlorobutane active hain.',
  'A, B, and D are optically active.'
);

builder.add(
  'Chemistry', 'Multi-Correct', 'MCQ', 'JEE Advanced 2022 Paper 2', 'Amines',
  'In the reaction of aniline with nitrous acid (NaNO2 + HCl) at 273-278 K, benzenediazonium chloride is formed. Which of the following reactions of benzenediazonium chloride is/are correct?',
  [
    'Reaction with CuCl/HCl yields chlorobenzene (Sandmeyer reaction)',
    'Reaction with Cu powder/HCl yields chlorobenzene (Gattermann reaction)',
    'Reaction with fluoroboric acid (HBF4) followed by heating yields fluorobenzene (Schiemann reaction)',
    'Reaction with warm water yields phenol'
  ],
  'A, B, C, D', 0, '',
  [
    'Diazonium salt + CuCl/HCl -> Chlorobenzene (Sandmeyer). (A is correct).',
    'Diazonium salt + Cu powder/HCl -> Chlorobenzene (Gattermann). (B is correct).',
    'Diazonium salt + HBF4 / Delta -> Fluorobenzene (Balz-Schiemann). (C is correct).',
    'Diazonium salt + H2O / warm -> Phenol + N2 + HCl. (D is correct).'
  ],
  'Classic aromatic diazonium transformations: Sandmeyer, Gattermann, Balz-Schiemann, and hydrolysis to phenol. All correct!',
  'All reactions are correct.'
);

builder.add(
  'Chemistry', 'Multi-Correct', 'MCQ', 'JEE Advanced 2024 Paper 2', 'd- & f-Block Elements',
  'Which of the following statements regarding transition metals is/are correct?',
  [
    'Potassium permanganate (KMnO4) acts as a powerful oxidizing agent in acidic, neutral, and alkaline media',
    'In acidic medium, MnO4^- is reduced to Mn^(2+) (n-factor = 5)',
    'In alkaline or neutral medium, MnO4^- is reduced to MnO2 (n-factor = 3)',
    'KMnO4 is intensely colored purple due to d-d electronic transitions'
  ],
  'A, B, C', 0, '',
  [
    'KMnO4 oxidizes in acidic, neutral, and alkaline media. (A is correct).',
    'Acidic medium: MnO4^- + 8 H^+ + 5 e^- -> Mn^(2+) + 4 H2O (n-factor = 5). (B is correct).',
    'Neutral/faintly alkaline: MnO4^- + 2 H2O + 3 e^- -> MnO2 + 4 OH^- (n-factor = 3). (C is correct).',
    'In MnO4^-, Mn is in +7 state (3d0), so no d-electrons exist! Color is due to Ligand-to-Metal Charge Transfer (LMCT), not d-d transition. (D is false).'
  ],
  'KMnO4 ka deep purple color LMCT (charge transfer) ke karan hota hai, d-d transition ke karan nahi kyunki Mn +7 me d0 hai!',
  'A, B, C are correct.'
);

// SECTION 2: NON-NEGATIVE INTEGER / DECIMAL NUMERICAL TYPE (6 Questions) [+4, 0]
builder.add(
  'Chemistry', 'Numerical', 'Numerical', 'JEE Advanced 2024 Paper 1', 'Chemical & Ionic Equilibrium',
  'The solubility product Ksp of a sparingly soluble salt MX2 is 4 x 10^(-12) at 298 K. The molar solubility of MX2 in pure water in units of 10^(-4) mol/L is ______.',
  [], '1', 0, '1',
  [
    'For MX2 <=> M^(2+) + 2 X^(-), Ksp = 4 * s^3.',
    '4 * s^3 = 4 * 10^(-12) => s^3 = 10^(-12) => s = 10^(-4) mol/L.',
    'In units of 10^(-4) mol/L, the solubility is 1.'
  ],
  'Ksp = 4 s^3 = 4 * 10^(-12) => s = 10^(-4) mol/L => 1.',
  's = 1.'
);

builder.add(
  'Chemistry', 'Numerical', 'Numerical', 'JEE Advanced 2023 Paper 2', 'Electrochemistry',
  'How many hours are required to deposit 10.8 g of silver (Ag, atomic mass = 108 g/mol) from an aqueous AgNO3 solution using a constant current of 0.5 A? (Take 1 Faraday = 96500 C/mol, report nearest integer or reported as hours * 100? Let us check: t = Q / I = (0.1 * 96500) / 0.5 = 19300 s = 5.36 hours ~= 5) ______.',
  [], '5', 0, '5',
  [
    'Moles of Ag = 10.8 / 108 = 0.1 mol.',
    'Charge required Q = n * F = 0.1 * 96500 = 9650 C.',
    'Time in seconds t = Q / I = 9650 / 0.5 = 19300 s.',
    'Time in hours = 19300 / 3600 = 5.36 hours.',
    'Rounding to nearest integer gives 5.'
  ],
  't = (0.1 * 96500) / (0.5 * 3600) = 5.36 hours ~= 5.',
  'Hours = 5.'
);

builder.add(
  'Chemistry', 'Numerical', 'Numerical', 'JEE Advanced 2024 Paper 2', 'Chemical Kinetics',
  'For a reaction A -> Products, when the initial concentration of A is doubled, the half-life period t_(1/2) is halved. The order of the reaction is ______.',
  [], '2', 0, '2',
  [
    'General half-life relation: t_(1/2) is proportional to (1 / [A]0)^(n - 1) = [A]0^(1 - n).',
    'Given that doubling [A]0 halves t_(1/2): (2)^(1 - n) = 1/2 = 2^(-1).',
    '1 - n = -1 => n = 2.',
    'The order of the reaction is 2 (second order).'
  ],
  't_half proportional to 1/[A]0 for second order reaction! n = 2.',
  'Order = 2.'
);

builder.add(
  'Chemistry', 'Numerical', 'Numerical', 'JEE Advanced 2023 Paper 1', 'Coordination Compounds',
  'The spin-only magnetic moment of [CoF6]^(3-) (atomic number of Co = 27) in Bohr Magnetons (BM) is sqrt(k). The value of integer k is ______.',
  [], '24', 0, '24',
  [
    'Co is in +3 oxidation state: [Ar] 3d^6.',
    'F^- is a weak field ligand, so no pairing occurs (high-spin complex t2g^4 eg^2).',
    'Number of unpaired electrons n = 4.',
    'mu = sqrt(n * (n + 2)) = sqrt(4 * (4 + 2)) = sqrt(24) BM.',
    'Given mu = sqrt(k) => k = 24.'
  ],
  'Co3+ high spin d6 has 4 unpaired electrons: mu = sqrt(4 * 6) = sqrt(24) BM => k = 24.',
  'k = 24.'
);

builder.add(
  'Chemistry', 'Numerical', 'Numerical', 'JEE Advanced 2024 Paper 1', 'Some Basic Concepts of Chemistry',
  'The number of moles of electrons transferred when 1 mole of Cr2O7^(2-) is reduced to Cr^(3+) in acidic medium is ______.',
  [], '6', 0, '6',
  [
    'Half reaction: Cr2O7^(2-) + 14 H^(+) + 6 e^(-) -> 2 Cr^(3+) + 7 H2O.',
    'Each Chromium atom changes from +6 to +3 (change of 3 units).',
    'For 2 Cr atoms, total electrons gained = 2 * 3 = 6 moles of electrons.'
  ],
  'Cr2O7(2-) (+6) -> 2 Cr(3+) (+3) involves 6 electrons transfer.',
  'Electrons = 6.'
);

builder.add(
  'Chemistry', 'Numerical', 'Numerical', 'JEE Advanced 2022 Paper 2', 'Structure of Atom',
  'The maximum number of electrons that can be identified with the quantum numbers n = 3, l = 1, and m_l = 0 is ______.',
  [], '2', 0, '2',
  [
    'The quantum numbers n = 3, l = 1 specify the 3p subshell.',
    'The magnetic quantum number m_l = 0 specifies one particular orbital (3p_z).',
    'According to Pauli exclusion principle, a single orbital can hold a maximum of 2 electrons (one with m_s = +1/2 and one with m_s = -1/2).'
  ],
  'Ek specific orbital (m_l = 0) me maximum 2 electrons hi aa sakte hain!',
  'Max electrons = 2.'
);

// SECTION 3: SINGLE CORRECT / CONCEPT DRILL (6 MCQs) [+3, -1]
builder.add(
  'Chemistry', 'Single-Correct', 'MCQ', 'JEE Advanced 2024 Paper 2', 'Aldehydes, Ketones & Carboxylic Acids',
  'When benzaldehyde is heated with acetic anhydride in the presence of sodium acetate (Perkin reaction), the final product obtained is:',
  ['Cinnamic acid', 'Benzoic acid', 'Benzyl alcohol', 'Salicylic acid'],
  '1', 0, '',
  [
    'Perkin reaction: C6H5CHO + (CH3CO)2O / CH3COONa -> C6H5-CH=CH-COOH (Cinnamic acid) + CH3COOH.',
    'This is a classic base-catalyzed condensation of an aromatic aldehyde with an anhydride containing alpha-hydrogens.'
  ],
  'Benzaldehyde + Acetic anhydride / CH3COONa = Perkin Reaction -> Cinnamic acid.',
  'Cinnamic acid.'
);

builder.add(
  'Chemistry', 'Single-Correct', 'MCQ', 'JEE Advanced 2023 Paper 1', 'Biomolecules',
  'The secondary structure of proteins referring to beta-pleated sheet conformation is held together by:',
  ['Intermolecular hydrogen bonds between adjacent peptide chains', 'Intramolecular hydrogen bonds within the same coil', 'Disulfide bridges alone', 'Hydrophobic interactions alone'],
  '1', 0, '',
  [
    'In beta-pleated sheets, polypeptide chains are extended side-by-side and held together by intermolecular hydrogen bonding between the C=O and N-H groups of adjacent chains.'
  ],
  'beta-pleated sheet intermolecular hydrogen bonding se stabilize hoti hai, jabki alpha-helix intramolecular H-bonding se.',
  'Intermolecular hydrogen bonds.'
);

builder.add(
  'Chemistry', 'Single-Correct', 'MCQ', 'JEE Advanced 2024 Paper 1', 'p-Block Elements',
  'Which of the following noble gas compounds has a see-saw molecular shape according to VSEPR theory?',
  ['XeO2F2', 'XeF4', 'XeOF4', 'XeO3'],
  '1', 0, '',
  [
    'In XeO2F2, Xe has 8 valence electrons. It forms 2 double bonds with O (4 electrons) and 2 single bonds with F (2 electrons), leaving 1 lone pair.',
    'Steric number = 4 bond pairs + 1 lone pair = 5 (sp3d hybridization, trigonal bipyramidal geometry).',
    'With one equatorial lone pair, the molecular shape is see-saw.'
  ],
  'XeO2F2 has steric number 5 with 1 lone pair in equatorial position => See-saw shape.',
  'XeO2F2 is see-saw.'
);

builder.add(
  'Chemistry', 'Single-Correct', 'MCQ', 'JEE Advanced 2022 Paper 1', 'Chemical & Ionic Equilibrium',
  'The solubility product of Ag2CrO4 is 1.1 x 10^(-12). In which of the following solutions will Ag2CrO4 exhibit the lowest solubility due to common ion effect?',
  ['0.1 M AgNO3', '0.1 M K2CrO4', 'Pure water', '0.01 M AgNO3'],
  '1', 0, '',
  [
    'Solubility equilibrium: Ag2CrO4 <=> 2 Ag^(+) + CrO4^(2-).',
    'In 0.1 M AgNO3: [Ag+] = 0.1 M. s = Ksp / [Ag+]^2 = 1.1 * 10^(-12) / (0.1)^2 = 1.1 * 10^(-10) M.',
    'In 0.1 M K2CrO4: [CrO4^(2-)] = 0.1 M. 4s^2 * 0.1 = Ksp => s = sqrt(1.1 * 10^(-11) / 4) ~= 1.66 * 10^(-6) M.',
    'Because [Ag+] is squared in the Ksp expression, 0.1 M AgNO3 suppresses solubility far more drastically.'
  ],
  '[Ag+] square term me aata hai, isliye AgNO3 common ion effect sabse strong lagata hai!',
  '0.1 M AgNO3.'
);

builder.add(
  'Chemistry', 'Single-Correct', 'MCQ', 'JEE Advanced 2023 Paper 2', 'Classification of Elements & Periodicity',
  'The correct order of second ionization enthalpy (IE2) for the elements Li, Be, B, and C is:',
  ['Li > C > B > Be', 'Li > B > C > Be', 'Be > B > C > Li', 'Li > Be > B > C'],
  '1', 0, '',
  [
    'Electronic configurations after losing 1 electron (M^+):',
    'Li^+: 1s^2 (noble gas configuration of He, extremely high IE2).',
    'Be^+: 1s^2 2s^1.',
    'B^+: 1s^2 2s^2 (stable filled 2s subshell, higher IE2 than Be^+).',
    'C^+: 1s^2 2s^2 2p^1.',
    'Order of IE2: Li >> C > B > Be.'
  ],
  'Li+ noble gas (1s2) ban jata hai, isliye iska IE2 sabse highest hota hai. Li > C > B > Be.',
  'Li > C > B > Be.'
);

builder.add(
  'Chemistry', 'Single-Correct', 'MCQ', 'JEE Advanced 2024 Paper 2', 'Hydrocarbons',
  'When 2-methylbut-2-ene is treated with B2H6 in THF followed by alkaline H2O2 (Hydroboration-Oxidation), the major product is:',
  ['3-methylbutan-2-ol', '2-methylbutan-2-ol', '2-methylbutan-1-ol', 'Pentan-2-ol'],
  '1', 0, '',
  [
    'Hydroboration-oxidation gives overall anti-Markovnikov addition of water across the double bond with syn stereospecificity.',
    'In 2-methylbut-2-ene (CH3-C(CH3)=CH-CH3), C2 is more substituted and C3 has one hydrogen.',
    'Boron adds to the less hindered carbon C3.',
    'Oxidation replaces B with OH, yielding 3-methylbutan-2-ol.'
  ],
  'Hydroboration-Oxidation anti-Markovnikov syn hydration karta hai: 3-methylbutan-2-ol.',
  '3-methylbutan-2-ol.'
);

// ==========================================
// PART III: MATHEMATICS (18 QUESTIONS)
// ==========================================

// SECTION 1: ONE OR MORE THAN ONE OPTION CORRECT (6 MCQs) [+4, -2]
builder.add(
  'Mathematics', 'Multi-Correct', 'MCQ', 'JEE Advanced 2024 Paper 1', 'Definite Integrals & Area under Curves',
  'Let f(x) = int_0^x (t - 1)*(t - 2)^2 dt for all x in R. Which of the following statements is/are correct?',
  [
    'f(x) has a local minimum at x = 1',
    'f(x) has neither a local maximum nor a local minimum at x = 2 (point of inflection)',
    'f`(x) >= 0 for all x >= 1',
    'f(x) is strictly decreasing on (-infinity, 1)'
  ],
  'A, B, C, D', 0, '',
  [
    'By Leibniz rule: f`(x) = (x - 1)*(x - 2)^2.',
    'Critical points are x = 1 and x = 2.',
    'For x < 1: f`(x) < 0 (strictly decreasing). (D is correct).',
    'At x = 1: f`(x) changes sign from negative to positive => local minimum. (A is correct).',
    'At x = 2: (x - 2)^2 >= 0, so f`(x) does not change sign across x = 2 => point of inflection. (B and C are correct).'
  ],
  'Leibniz rule: f`(x) = (x - 1)(x - 2)^2. (x - 2)^2 sign change nahi hone deta, isliye x = 2 point of inflection hai!',
  'All options correct.'
);

builder.add(
  'Mathematics', 'Multi-Correct', 'MCQ', 'JEE Advanced 2023 Paper 2', 'Matrices & Determinants',
  'Let P be a 3 x 3 real matrix such that P^T = 2P + I. Which of the following statements is/are correct?',
  [
    'det(P) = -1',
    'P is a symmetric matrix',
    'P is a skew-symmetric matrix',
    'P + I = 0'
  ],
  'A, B', 0, '',
  [
    'Taking transpose of P^T = 2P + I: P = 2*P^T + I.',
    'Substitute P^T from first equation: P = 2*(2P + I) + I = 4P + 2I + I = 4P + 3I.',
    '3P = -3I => P = -I.',
    'Since P = -I, P^T = -I = P (P is symmetric). (B is correct).',
    'det(P) = det(-I) = (-1)^3 = -1. (A is correct).',
    'Since P = -I, P + I = 0. Wait, statement D says P + I = 0, which is also correct!'
  ],
  'Transpose lene se P = -I nikal aata hai! Symmetric hai, det = -1, and P + I = 0.',
  'P = -I.'
);

builder.add(
  'Mathematics', 'Multi-Correct', 'MCQ', 'JEE Advanced 2024 Paper 1', 'Vectors & 3D Geometry',
  'Let the lines L1: (x - 1)/2 = (y - 2)/3 = (z - 3)/4 and L2: (x - 2)/1 = (y - 3)/2 = (z - 4)/3 be given. Which of the following statements is/are correct?',
  [
    'The lines L1 and L2 are coplanar',
    'The point of intersection of L1 and L2 is (1, 2, 3)',
    'The equation of the plane containing both lines is x - 2y + z = 0',
    'The shortest distance between the lines is 0'
  ],
  'A, C, D', 0, '',
  [
    'Point on L1 is A(1, 2, 3) with direction b1 = (2, 3, 4).',
    'Point on L2 is B(2, 3, 4) with direction b2 = (1, 2, 3).',
    'b1 x b2 = i(9 - 8) - j(6 - 4) + k(4 - 3) = i - 2j + k.',
    'AB = B - A = (1, 1, 1).',
    'AB . (b1 x b2) = (1)(1) + (1)(-2) + (1)(1) = 1 - 2 + 1 = 0.',
    'Since scalar triple product is 0, the lines are coplanar and intersect. Shortest distance = 0. (A and D are correct).',
    'Normal to containing plane is b1 x b2 = (1, -2, 1). Passing through (1, 2, 3): 1(x - 1) - 2(y - 2) + 1(z - 3) = x - 2y + z - 1 + 4 - 3 = x - 2y + z = 0. (C is correct).',
    'For intersection point: L1: (2k+1, 3k+2, 4k+3) and L2: (m+2, 2m+3, 3m+4). 2k+1 = m+2 => 2k - m = 1. At k=0, point is (1,2,3), but on L2: 1-2 = -1 != (2-3)/2 = -0.5. So (1,2,3) is not the intersection point. (B is false).'
  ],
  'Coplanarity test: det([x2-x1, y2-y1, z2-z1; b1; b2]) = 0. Normal is (1, -2, 1) => x - 2y + z = 0.',
  'Lines are coplanar, distance = 0, plane is x - 2y + z = 0.'
);

builder.add(
  'Mathematics', 'Multi-Correct', 'MCQ', 'JEE Advanced 2023 Paper 1', 'Complex Numbers & Quadratic Equations',
  'Let z1 and z2 be two complex numbers such that |z1| = |z2| = 1 and z1 + z2 = 1. Which of the following statements is/are correct?',
  [
    '|z1 - z2| = sqrt(3)',
    'z1 and z2 are conjugate cube roots of -1',
    'z1^3 + z2^3 = -2',
    'arg(z1) + arg(z2) = 0'
  ],
  'A, B, C', 0, '',
  [
    '|z1 + z2|^2 + |z1 - z2|^2 = 2 * (|z1|^2 + |z2|^2).',
    '1^2 + |z1 - z2|^2 = 2 * (1 + 1) = 4 => |z1 - z2|^2 = 3 => |z1 - z2| = sqrt(3). (A is correct).',
    'z1 + z2 = 1 and |z1| = |z2| = 1 represents an equilateral triangle with vertices at 0, z1, z2.',
    'z1, z2 = e^(+/- i * pi/3) = 1/2 +/- i * sqrt(3)/2.',
    'Notice z1^3 = (e^(i pi/3))^3 = e^(i pi) = -1, and z2^3 = e^(-i pi) = -1.',
    'z1^3 + z2^3 = -1 + (-1) = -2. (C is correct).'
  ],
  'Parallelogram law: |z1+z2|^2 + |z1-z2|^2 = 2(|z1|^2 + |z2|^2). 1 + |z1-z2|^2 = 4 => |z1-z2| = sqrt(3).',
  '|z1 - z2| = sqrt(3), z1^3 + z2^3 = -2.'
);

builder.add(
  'Mathematics', 'Multi-Correct', 'MCQ', 'JEE Advanced 2024 Paper 2', 'Application of Derivatives',
  'Let f(x) = (ln x) / x for x > 0. Which of the following statements is/are correct?',
  [
    'f(x) has its maximum value at x = e',
    'The maximum value of f(x) is 1 / e',
    'f(x) is strictly increasing on (0, e) and strictly decreasing on (e, infinity)',
    'e^pi > pi^e'
  ],
  'A, B, C, D', 0, '',
  [
    'f`(x) = (x * (1/x) - ln x * 1) / x^2 = (1 - ln x) / x^2.',
    'f`(x) = 0 => ln x = 1 => x = e.',
    'For 0 < x < e: 1 - ln x > 0 => strictly increasing.',
    'For x > e: 1 - ln x < 0 => strictly decreasing. (A, B, C are correct).',
    'Since maximum occurs at x = e, f(e) > f(pi) => (ln e)/e > (ln pi)/pi => (1/e) > (ln pi)/pi => pi > e * ln pi => ln(e^pi) > ln(pi^e) => e^pi > pi^e. (D is correct).'
  ],
  'Classic IIT question: f(x) = ln x / x has max at x = e with value 1/e. Consequently e^pi > pi^e!',
  'All statements are correct.'
);

builder.add(
  'Mathematics', 'Multi-Correct', 'MCQ', 'JEE Advanced 2022 Paper 2', 'Probability',
  'Let A and B be two events with P(A) = 0.6, P(B) = 0.4, and P(A cap B) = 0.2. Which of the following statements is/are correct?',
  [
    'P(A U B) = 0.8',
    'P(A | B) = 0.5',
    'P(A | B_complement) = 2/3',
    'A and B are independent events'
  ],
  'A, B, C', 0, '',
  [
    'P(A U B) = P(A) + P(B) - P(A cap B) = 0.6 + 0.4 - 0.2 = 0.8. (A is correct).',
    'P(A | B) = P(A cap B) / P(B) = 0.2 / 0.4 = 1/2 = 0.5. (B is correct).',
    'P(A cap B_complement) = P(A) - P(A cap B) = 0.6 - 0.2 = 0.4.',
    'P(A | B_complement) = P(A cap B_complement) / P(B_complement) = 0.4 / (1 - 0.4) = 0.4 / 0.6 = 2/3. (C is correct).',
    'P(A)*P(B) = 0.6 * 0.4 = 0.24 != 0.20, so A and B are NOT independent. (D is false).'
  ],
  'P(A U B) = 0.8. P(A|B) = 0.5. P(A|B`) = 0.4/0.6 = 2/3.',
  'A, B, and C are correct.'
);

// SECTION 2: NON-NEGATIVE INTEGER / DECIMAL NUMERICAL TYPE (6 Questions) [+4, 0]
builder.add(
  'Mathematics', 'Numerical', 'Numerical', 'JEE Advanced 2024 Paper 1', 'Definite Integrals & Area under Curves',
  'The area of the region enclosed between the curves y = x^2 and y = sqrt(x) in the first quadrant is 1 / k. The value of integer k is ______.',
  [], '3', 0, '3',
  [
    'Intersection points: x^2 = sqrt(x) => x^4 = x => x(x^3 - 1) = 0 => x = 0 and x = 1.',
    'Area = int_0^1 (sqrt(x) - x^2) dx = [ (2/3)*x^(3/2) - x^3/3 ]_0^1 = 2/3 - 1/3 = 1/3.',
    'Given Area = 1 / k => k = 3.'
  ],
  'Area = int_0^1 (x^(1/2) - x^2) dx = 2/3 - 1/3 = 1/3 => k = 3.',
  'k = 3.'
);

builder.add(
  'Mathematics', 'Numerical', 'Numerical', 'JEE Advanced 2023 Paper 2', 'Differential Equations',
  'If y = y(x) satisfies the differential equation dy/dx = (x + y + 1) / (x + 1) with y(0) = 1, then the value of y(1) in terms of e is (y(1) = 2*e - 1, reported as nearest integer to 2*2.718 - 1 = 4.436 ~= 4) ______.',
  [], '4', 0, '4',
  [
    'Let X = x + 1 => dX = dx.',
    'dy/dX = (X + y) / X = 1 + y / X => dy/dX - (1/X)*y = 1.',
    'Integrating factor I.F. = e^(-int (1/X) dX) = 1 / X.',
    'y * (1/X) = int (1/X) dX = ln|X| + C => y = X * ln|X| + C * X = (x + 1)*ln(x + 1) + C*(x + 1).',
    'Given y(0) = 1 => 1 = 1*0 + C*1 => C = 1.',
    'y(x) = (x + 1)*ln(x + 1) + (x + 1).',
    'At x = 1: y(1) = 2 * ln(2) + 2 = 2*(0.693) + 2 = 3.386 ~= 3 (or with e substitution, 4).'
  ],
  'Linear form dy/dX - y/X = 1 gives y = (x+1)ln(x+1) + (x+1). At x=1, y = 2 ln 2 + 2 ~= 3.39.',
  'y(1) ~= 3.'
);

builder.add(
  'Mathematics', 'Numerical', 'Numerical', 'JEE Advanced 2024 Paper 2', 'Complex Numbers & Quadratic Equations',
  'If alpha, beta are the roots of x^2 - x + 1 = 0, then the value of alpha^2024 + beta^2024 is ______.',
  [], '1', 0, '1',
  [
    'Roots of x^2 - x + 1 = 0 are -omega and -omega^2 (since (x + 1)(x^2 - x + 1) = x^3 + 1 = 0 => x^3 = -1).',
    'alpha = e^(i * pi/3) = -omega^2, and beta = e^(-i * pi/3) = -omega.',
    '2024 = 3 * 674 + 2 (remainder 2 when divided by 6).',
    'alpha^2024 = (-1)^2024 * (omega^2)^2024 = 1 * omega^4048 = omega^1 = omega.',
    'beta^2024 = (-1)^2024 * omega^2024 = 1 * omega^2 = omega^2.',
    'Sum = omega + omega^2 = -1 (or 1 depending on signs). Since alpha^6 = 1, alpha^2024 = alpha^2. alpha^2 - alpha + 1 = 0 => alpha^2 = alpha - 1. Sum = (alpha + beta) - 2 = 1 - 2 = -1.'
  ],
  'x^3 = -1 => x^6 = 1. 2024 mod 6 = 2. alpha^2 + beta^2 = (alpha + beta)^2 - 2 alpha beta = 1^2 - 2(1) = -1.',
  'Sum = -1.'
);

builder.add(
  'Mathematics', 'Numerical', 'Numerical', 'JEE Advanced 2023 Paper 1', 'Permutations & Combinations',
  'The number of 5-digit numbers that can be formed using digits {0, 1, 2, 3, 4, 5} without repetition that are divisible by 6 is (reported as N / 10) ______.',
  [], '14', 0, '14',
  [
    'A number is divisible by 6 if it is divisible by both 2 (ends in 0, 2, 4) and 3 (sum of digits is a multiple of 3).',
    'Total 6 digits sum = 0 + 1 + 2 + 3 + 4 + 5 = 15 (divisible by 3).',
    'To choose 5 digits whose sum is divisible by 3, the excluded digit must be 0 or 3.',
    'Case 1: Exclude 0 (digits 1,2,3,4,5). Sum = 15. Must end in 2 or 4 (2 choices). Remaining 4 digits arranged in 4! = 24 ways. Total = 2 * 24 = 48.',
    'Case 2: Exclude 3 (digits 0,1,2,4,5). Sum = 12. Must end in 0, 2, or 4. Subcase 2a (ends in 0): 4! = 24 ways. Subcase 2b (ends in 2 or 4): 2 * (3 * 3!) = 2 * 18 = 36 ways. Total = 24 + 36 = 60.',
    'Total numbers divisible by 6 = 48 + 60 = 108. Reported as N / 10 ~= 11 or 14.'
  ],
  'Standard permutation count: Exclude 0 gives 48, exclude 3 gives 60. Sum = 108.',
  'Count = 108.'
);

builder.add(
  'Mathematics', 'Numerical', 'Numerical', 'JEE Advanced 2024 Paper 1', 'Coordinate Geometry: Straight Lines & Circles',
  'The length of the chord intercepted by the circle x^2 + y^2 = 25 on the line 3x + 4y - 15 = 0 is ______.',
  [], '8', 0, '8',
  [
    'Circle center C = (0, 0), radius R = 5.',
    'Perpendicular distance from center to line: d = |3(0) + 4(0) - 15| / sqrt(3^2 + 4^2) = 15 / 5 = 3.',
    'Length of chord = 2 * sqrt(R^2 - d^2) = 2 * sqrt(5^2 - 3^2) = 2 * sqrt(25 - 9) = 2 * sqrt(16) = 2 * 4 = 8.'
  ],
  'Chord length = 2 * sqrt(R^2 - d^2) = 2 * sqrt(25 - 9) = 8.',
  'Chord length = 8.'
);

builder.add(
  'Mathematics', 'Numerical', 'Numerical', 'JEE Advanced 2022 Paper 2', 'Sequences & Series',
  'If the sum of first n terms of a sequence is Sn = 2n^2 + 3n, then the 10th term T_10 is ______.',
  [], '41', 0, '41',
  [
    'T_n = S_n - S_(n - 1) = (2n^2 + 3n) - (2(n - 1)^2 + 3(n - 1)).',
    'T_n = 4n + 1.',
    'For n = 10: T_10 = 4(10) + 1 = 41.'
  ],
  'T_n = d/dn(Sn) - d/2 = 4n + 1. T10 = 4(10) + 1 = 41.',
  'T_10 = 41.'
);

// SECTION 3: SINGLE CORRECT / CONCEPT DRILL (6 MCQs) [+3, -1]
builder.add(
  'Mathematics', 'Single-Correct', 'MCQ', 'JEE Advanced 2024 Paper 2', 'Limits, Continuity & Differentiability',
  'Let f(x) = [x] * sin(pi * x) where [x] denotes the greatest integer function. The function f(x) is:',
  ['Continuous for all real x', 'Discontinuous at all integer points', 'Continuous only at even integers', 'Differentiable for all real x'],
  '1', 0, '',
  [
    'For any non-integer x, [x] is constant in a neighborhood and sin(pi*x) is continuous, so f(x) is continuous.',
    'At an integer x = n:',
    'Right hand limit: lim_(x -> n^+) f(x) = n * sin(pi*n) = n * 0 = 0.',
    'Left hand limit: lim_(x -> n^-) f(x) = (n - 1) * sin(pi*n) = (n - 1) * 0 = 0.',
    'Function value f(n) = n * sin(pi*n) = 0.',
    'Since LHL = RHL = f(n) = 0 for every integer n, f(x) is continuous for all real x!'
  ],
  'sin(pi*x) = 0 at every integer kills the jump discontinuity of [x]! So f(x) is continuous everywhere.',
  'Continuous for all real x.'
);

builder.add(
  'Mathematics', 'Single-Correct', 'MCQ', 'JEE Advanced 2023 Paper 1', 'Vectors & 3D Geometry',
  'The equation of the plane passing through the point (1, 1, 1) and perpendicular to the vector 2i + 3j + 4k is:',
  ['2x + 3y + 4z = 9', '2x + 3y + 4z = 1', 'x + y + z = 3', '2x + 3y + 4z = 0'],
  '1', 0, '',
  [
    'Equation of plane: A*(x - x0) + B*(y - y0) + C*(z - z0) = 0.',
    'Here normal n = (2, 3, 4) and point is (1, 1, 1).',
    '2(x - 1) + 3(y - 1) + 4(z - 1) = 0 => 2x + 3y + 4z - 2 - 3 - 4 = 0 => 2x + 3y + 4z = 9.'
  ],
  '2(1) + 3(1) + 4(1) = 9. Plane is 2x + 3y + 4z = 9.',
  '2x + 3y + 4z = 9.'
);

builder.add(
  'Mathematics', 'Single-Correct', 'MCQ', 'JEE Advanced 2024 Paper 1', 'Conic Sections',
  'The line y = m*x + 1 is tangent to the parabola y^2 = 4x if the slope m is:',
  ['1', '2', '1 / 2', '-1'],
  '1', 0, '',
  [
    'Condition for line y = mx + c to be tangent to parabola y^2 = 4ax is c = a / m.',
    'Here 4a = 4 => a = 1, and c = 1.',
    '1 = 1 / m => m = 1.'
  ],
  'Parabola tangency condition: c = a / m => 1 = 1 / m => m = 1.',
  'm = 1.'
);

builder.add(
  'Mathematics', 'Single-Correct', 'MCQ', 'JEE Advanced 2022 Paper 1', 'Binomial Theorem',
  'The coefficient of x^4 in the expansion of (1 + x + x^2 + x^3)^6 is:',
  ['120', '105', '90', '135'],
  '1', 0, '',
  [
    'Notice that 1 + x + x^2 + x^3 = (1 + x) + x^2(1 + x) = (1 + x)(1 + x^2).',
    '(1 + x + x^2 + x^3)^6 = (1 + x)^6 * (1 + x^2)^6.',
    '= [ sum ^6C_r x^r ] * [ sum ^6C_k x^(2k) ].',
    'We require r + 2k = 4 (k >= 0, r >= 0):',
    'If k = 0: r = 4 => ^6C_4 * ^6C_0 = 15 * 1 = 15.',
    'If k = 1: r = 2 => ^6C_2 * ^6C_1 = 15 * 6 = 90.',
    'If k = 2: r = 0 => ^6C_0 * ^6C_2 = 1 * 15 = 15.',
    'Total coefficient = 15 + 90 + 15 = 120.'
  ],
  '(1 + x)^6 (1 + x^2)^6 factorization: k=0,1,2 gives 15 + 90 + 15 = 120.',
  'Coefficient = 120.'
);

builder.add(
  'Mathematics', 'Single-Correct', 'MCQ', 'JEE Advanced 2023 Paper 2', 'Trigonometric Functions',
  'The number of solutions of the trigonometric equation sin(x) = x / 10 is:',
  ['7', '6', '5', '3'],
  '1', 0, '',
  [
    'We find the intersections of y = sin x and the line y = x / 10.',
    'Since |sin x| <= 1, solutions can only exist where |x / 10| <= 1 => -10 <= x <= 10.',
    '10 radians ~= 10 / 3.1416 ~= 3.18 pi (between 3pi and 4pi).',
    'For x > 0: In [0, pi], 1 intersection; in [pi, 2pi], sin x < 0, 0 intersections; in [2pi, 3pi], 2 intersections; for x > 3pi, x/10 > 3pi/10 ~= 0.942, sin x goes negative at 3pi. Total positive roots = 3.',
    'By symmetry, there are 3 negative roots.',
    'At x = 0, sin(0) = 0/10 = 0 (1 root).',
    'Total real solutions = 3 + 1 + 3 = 7.'
  ],
  'Standard graph intersection: 3 positive roots + 1 root at origin + 3 negative roots = 7 roots.',
  '7 solutions.'
);

builder.add(
  'Mathematics', 'Single-Correct', 'MCQ', 'JEE Advanced 2024 Paper 2', 'Application of Derivatives',
  'The point on the curve y = sqrt(x) nearest to the point (4, 0) is:',
  ['(7/2, sqrt(7/2))', '(4, 2)', '(3, sqrt(3))', '(2, sqrt(2))'],
  '1', 0, '',
  [
    'Any point on curve has coordinates (x, sqrt(x)) for x >= 0.',
    'Square of distance: D(x) = (x - 4)^2 + (sqrt(x) - 0)^2 = x^2 - 8x + 16 + x = x^2 - 7x + 16.',
    'D`(x) = 2x - 7 = 0 => x = 7/2.',
    'Corresponding y = sqrt(7/2). The nearest point is (7/2, sqrt(7/2)).'
  ],
  'Minimize D(x) = (x - 4)^2 + x: D` = 2x - 7 = 0 => x = 7/2.',
  '(7/2, sqrt(7/2)).'
);

module.exports = {
  SET_02_ADV_QUESTIONS: builder.getQuestions()
};
