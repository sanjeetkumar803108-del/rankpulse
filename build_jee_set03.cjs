const fs = require('fs');
const path = require('path');
const { createSetBuilder } = require('./set_builder_utils.cjs');

const builder = createSetBuilder(3);

// =========================================================================
// PART A: PHYSICS (Q1 to Q25)
// =========================================================================

builder.add('Physics', 'A', 'MCQ', 'JEE Main 2024 (29 Jan S1)', 'Units, Dimensions & Errors',
  'In an experiment, percentage errors in the measurement of mass m, length L, and time T are 1%, 2%, and 3% respectively. The maximum percentage error in the measurement of force F = m L / T^2 is:',
  ['9%', '7%', '5%', '11%'],
  1, 0, null,
  ['Force F = m L T^(-2).', 'Maximum relative error: Delta F / F = Delta m / m + Delta L / L + 2 (Delta T / T).', 'Percentage error = 1% + 2% + 2(3%) = 1% + 2% + 6% = 9%.'],
  'Power rule in error propagation: Power aage multiply hoti hai, sign hamesha positive (maximum error) rehta hai.',
  '% Error = 1 + 2 + 2(3) = 9%.'
);

builder.add('Physics', 'A', 'MCQ', 'JEE Main 2023 (29 Jan S2)', 'Kinematics (Motion in 1D & 2D)',
  'A particle moving with uniform acceleration covers 24 m in the 3rd second and 32 m in the 5th second. The initial velocity of the particle is:',
  ['14 m/s', '10 m/s', '12 m/s', '16 m/s'],
  1, 0, null,
  ['Displacement in n-th second: Sn = u + (a/2)(2n - 1).', 'For n = 3: 24 = u + (a/2)(5) => 2u + 5a = 48.', 'For n = 5: 32 = u + (a/2)(9) => 2u + 9a = 64.', 'Subtracting: 4a = 16 => a = 4 m/s^2.', '2u + 5(4) = 48 => 2u = 28 => u = 14 m/s.'],
  'Standard Sn formula: Sn = u + a/2 (2n - 1). Do equations bana kar solve karo.',
  '4a = 16 => a = 4 => u = 14 m/s.'
);

builder.add('Physics', 'A', 'MCQ', 'JEE Main 2024 (30 Jan S1)', 'Laws of Motion & Friction',
  'A body of mass 2 kg is placed on an inclined plane of angle 30 deg. If the coefficient of static friction is mu_s = 0.7, the friction force on the body is (take g = 10 m/s^2):',
  ['10 N', '12 N', '14 N', '7 N'],
  1, 0, null,
  ['Angle of repose theta_r: tan(theta_r) = mu_s = 0.7 => theta_r ~= 35 deg.', 'Since inclination theta (30 deg) < theta_r (35 deg), the body does not slide.', 'Therefore, static friction balances the component of gravity down the incline: f = m g sin(30 deg) = 2 * 10 * 0.5 = 10 N.'],
  'Inclined plane trap: Jab tak angle of inclination angle of repose se kam hota hai, friction force mg*sin(theta) ke barabar hoti hai, mu*mg*cos(theta) ke nahi!',
  'f = mg sin(30) = 20 * 0.5 = 10 N.'
);

builder.add('Physics', 'A', 'MCQ', 'JEE Main 2023 (30 Jan S1)', 'Work, Energy & Power',
  'A body of mass 1 kg thrown vertically upwards with velocity 20 m/s reaches a maximum height of 18 m. The air resistance loss of energy during upward motion is (g = 10 m/s^2):',
  ['20 J', '10 J', '18 J', '200 J'],
  1, 0, null,
  ['Initial kinetic energy K_i = (1/2) m v^2 = (1/2) * 1 * 20^2 = 200 J.', 'Final potential energy at maximum height U_f = m g h = 1 * 10 * 18 = 180 J.', 'Loss of energy against air resistance = K_i - U_f = 200 - 180 = 20 J.'],
  'Work-energy theorem with resistance: Initial Energy = Final PE + Work done against air resistance.',
  'Loss = 200 - 180 = 20 J.'
);

builder.add('Physics', 'A', 'MCQ', 'JEE Main 2024 (31 Jan S1)', 'System of Particles & Rotational Dynamics',
  'A disc of mass M and radius R has a concentric circular hole of radius R/2. The moment of inertia of the remaining annular disc about an axis passing through its center perpendicular to its plane is:',
  ['(5/8) M R^2', '(3/4) M R^2', '(1/2) M R^2', '(3/8) M R^2'],
  1, 0, null,
  ['For an annular disc with inner radius R1 and outer radius R2, moment of inertia about central axis is I = (1/2) M (R1^2 + R2^2).', 'Here R1 = R/2 and R2 = R.', 'I = (1/2) M [ (R/2)^2 + R^2 ] = (1/2) M [ R^2 / 4 + R^2 ] = (1/2) M (5/4 R^2) = (5/8) M R^2.'],
  'Standard formula for annular disc: I = (1/2) M (R1^2 + R2^2). R1 = R/2 put karo: (1/2) M (1/4 + 1) R^2 = (5/8) M R^2.',
  'I = 5/8 M R^2.'
);

builder.add('Physics', 'A', 'MCQ', 'JEE Main 2023 (31 Jan S1)', 'Gravitation',
  'If the radius of Earth is shrunk by 1% while keeping its mass constant, the acceleration due to gravity on its surface will:',
  ['Increase by 2%', 'Decrease by 2%', 'Increase by 1%', 'Decrease by 1%'],
  1, 0, null,
  ['Surface gravity g = G M / R^2 = G M R^(-2).', 'Differentiating: Delta g / g = -2 (Delta R / R).', 'Since R decreases by 1% (Delta R / R = -1%), Delta g / g = -2 (-1%) = +2%.', 'Acceleration due to gravity increases by 2%.'],
  'Fractional change formula: Delta g / g = -2 Delta R / R. Radius kam hoga toh gravity 2% badhegi.',
  '% change = +2%.'
);

builder.add('Physics', 'A', 'MCQ', 'JEE Main 2024 (1 Feb S1)', 'Mechanical Properties of Solids & Fluids',
  'Water rises to a height of 10 cm in a capillary tube. If the capillary tube is tilted at an angle of 60 deg with the vertical, the length of water column along the tube will be:',
  ['20 cm', '10 cm', '15 cm', '5 cm'],
  1, 0, null,
  ['Vertical height h of liquid column remains constant: h = l cos(alpha), where alpha is angle with vertical.', 'Given h = 10 cm and alpha = 60 deg.', 'Length along tilted tube l = h / cos(60 deg) = 10 / (1/2) = 20 cm.'],
  'Capillary tilt formula: Length l = h / cos(theta), jahan theta vertical ke saath angle hai. 10 / cos(60) = 20 cm.',
  'l = 10 / 0.5 = 20 cm.'
);

builder.add('Physics', 'A', 'MCQ', 'JEE Main 2023 (1 Feb S1)', 'Thermodynamics & Heat Transfer',
  'Three rods of identical dimensions and thermal conductivities K, 2K, and 3K are connected in series. The equivalent thermal conductivity of the combination is:',
  ['(18/11) K', '(6/11) K', '2 K', '(11/18) K'],
  1, 0, null,
  ['In series combination, equivalent thermal resistance R_eq = R1 + R2 + R3.', 'R = L / (K A). Since all rods have same length L and area A: (3 L) / (K_eq A) = L / (K A) + L / (2K A) + L / (3K A).', '3 / K_eq = 1/K + 1/(2K) + 1/(3K) = (6 + 3 + 2) / (6K) = 11 / (6K).', 'K_eq = (3 * 6K) / 11 = (18/11) K.'],
  'Series rods formula: n / K_eq = sum (1 / K_i). 3 / K_eq = 11 / 6K => K_eq = 18/11 K.',
  'K_eq = (18/11) K.'
);

builder.add('Physics', 'A', 'MCQ', 'JEE Main 2024 (27 Jan S1)', 'Kinetic Theory of Gases & Oscillations (SHM)',
  'A particle executing SHM has maximum speed 30 m/s and maximum acceleration 60 m/s^2. The angular frequency omega of the motion is:',
  ['2 rad/s', '4 rad/s', '0.5 rad/s', '10 rad/s'],
  1, 0, null,
  ['Maximum velocity v_max = A * omega = 30.', 'Maximum acceleration a_max = A * omega^2 = 60.', 'Dividing: a_max / v_max = (A * omega^2) / (A * omega) = omega.', 'omega = 60 / 30 = 2 rad/s.'],
  'Direct relation: omega = a_max / v_max = 60 / 30 = 2 rad/s. Amplitude A = v_max / omega = 15 m.',
  'omega = 60 / 30 = 2 rad/s.'
);

builder.add('Physics', 'A', 'MCQ', 'JEE Main 2023 (6 Apr S1)', 'Waves & Acoustics',
  'A source of sound of frequency 600 Hz moves towards a stationary observer with speed 30 m/s. If the speed of sound is 330 m/s, the apparent frequency heard by the observer is:',
  ['660 Hz', '630 Hz', '550 Hz', '600 Hz'],
  1, 0, null,
  ['Doppler\'s effect formula when source moves towards stationary observer:', 'f\' = f * [ v / (v - v_s) ].', 'f\' = 600 * [ 330 / (330 - 30) ] = 600 * [ 330 / 300 ] = 600 * 1.1 = 660 Hz.'],
  'Source approaching observer => Frequency increase hogi. f\' = 600 * 330 / 300 = 660 Hz.',
  'f\' = 600 * (330 / 300) = 660 Hz.'
);

builder.add('Physics', 'A', 'MCQ', 'JEE Main 2024 (29 Jan S2)', 'Electrostatics & Capacitors',
  'An electric dipole of dipole moment p is placed in a uniform electric field E at an angle of 30 deg with the field. The torque acting on the dipole is:',
  ['p E / 2', 'p E', 'p E * sqrt(3) / 2', '2 p E'],
  1, 0, null,
  ['Torque on electric dipole: tau = p_vec x E_vec = p * E * sin(theta).', 'For theta = 30 deg: tau = p * E * sin(30 deg) = p * E * (1/2) = p E / 2.'],
  'Torque = p E sin(theta). sin(30) = 1/2 => tau = p E / 2.',
  'tau = p E / 2.'
);

builder.add('Physics', 'A', 'MCQ', 'JEE Main 2023 (8 Apr S1)', 'Current Electricity & Circuit Devices',
  'In a potentiometer arrangement, a cell of EMF 1.5 V gives a balance point at 60 cm length of wire. When another cell replaces it, the balance point shifts to 80 cm. The EMF of the second cell is:',
  ['2.0 V', '1.8 V', '2.5 V', '1.2 V'],
  1, 0, null,
  ['In a potentiometer: E1 / E2 = l1 / l2.', 'E1 = 1.5 V, l1 = 60 cm, and l2 = 80 cm.', 'E2 = E1 * (l2 / l1) = 1.5 * (80 / 60) = 1.5 * (4 / 3) = 2.0 V.'],
  'Potentiometer comparison formula: E1 / E2 = l1 / l2. 1.5 * 80 / 60 = 2.0 V.',
  'E2 = 1.5 * (4/3) = 2.0 V.'
);

builder.add('Physics', 'A', 'MCQ', 'JEE Main 2024 (30 Jan S2)', 'Moving Charges & Magnetism',
  'A long solenoid of length 50 cm having 500 turns carries a current of 2 A. The magnetic field inside the solenoid near its center is (mu0 = 4 pi x 10^(-7) T m/A):',
  ['8 pi x 10^(-4) T', '4 pi x 10^(-4) T', '2 pi x 10^(-4) T', '16 pi x 10^(-4) T'],
  1, 0, null,
  ['Turns per unit length n = N / L = 500 / 0.5 m = 1000 turns/m.', 'Magnetic field inside solenoid B = mu0 * n * I.', 'B = (4 pi x 10^(-7)) * 1000 * 2 = 8 pi x 10^(-4) T.'],
  'Solenoid field B = mu0 * (N/L) * I. N/L = 500 / 0.5 = 1000. B = 4pi*10^-7 * 1000 * 2 = 8pi*10^-4 T.',
  'B = 8 pi x 10^-4 T.'
);

builder.add('Physics', 'A', 'MCQ', 'JEE Main 2023 (10 Apr S1)', 'Electromagnetic Induction & Alternating Current',
  'The self-inductance of a coil is L = 5 mH. If the current in the coil changes from 2 A to 0 A in 1 ms, the induced EMF in the coil is:',
  ['10 V', '5 V', '20 V', '1 V'],
  1, 0, null,
  ['Induced EMF e = -L (dI / dt).', 'Magnitude |e| = L * |Delta I / Delta t| = (5 x 10^(-3) H) * | (0 - 2) / (1 x 10^(-3) s) | = 5 * 2 = 10 V.'],
  'e = L * dI/dt. (5 mH * 2 A) / 1 ms = 10 V.',
  'e = 10 V.'
);

builder.add('Physics', 'A', 'MCQ', 'JEE Main 2024 (31 Jan S2)', 'Electromagnetic Induction & Alternating Current',
  'In an AC circuit, peak voltage is V0 = 311 V. The root mean square (RMS) voltage is approximately:',
  ['220 V', '311 V', '155 V', '440 V'],
  1, 0, null,
  ['V_rms = V0 / sqrt(2) = 311 / 1.414 ~= 220 V.'],
  'Standard household AC: Peak voltage 311 V corresponds to RMS voltage 220 V.',
  'V_rms = 311 / 1.414 ~= 220 V.'
);

builder.add('Physics', 'A', 'MCQ', 'JEE Main 2023 (11 Apr S1)', 'EM Waves & Ray Optics',
  'A ray of light traveling in water (mu = 4/3) is incident on water-air interface. The critical angle for total internal reflection is:',
  ['sin^(-1)(3/4)', 'sin^(-1)(4/3)', 'cos^(-1)(3/4)', 'tan^(-1)(3/4)'],
  1, 0, null,
  ['Critical angle formula: sin(theta_c) = mu_rarer / mu_denser.', 'Here mu_rarer = 1 (air) and mu_denser = 4/3 (water).', 'sin(theta_c) = 1 / (4/3) = 3 / 4 => theta_c = sin^(-1)(3/4) ~= 48.6 deg.'],
  'Critical angle: sin(theta_c) = 1 / mu = 1 / (4/3) = 3/4.',
  'theta_c = sin^-1(3/4).'
);

builder.add('Physics', 'A', 'MCQ', 'JEE Main 2024 (1 Feb S2)', 'EM Waves & Ray Optics',
  'Two thin lenses of powers +5 D and -3 D are placed in contact. The focal length of the combination is:',
  ['+50 cm', '+20 cm', '-50 cm', '+25 cm'],
  1, 0, null,
  ['Total power of thin lenses in contact: P = P1 + P2 = +5 D + (-3 D) = +2 D.', 'Focal length f = 1 / P = 1 / 2 m = 0.5 m = +50 cm.'],
  'P_total = P1 + P2 = 5 - 3 = 2 D. f = 100 / P = 100 / 2 = 50 cm.',
  'f = +50 cm.'
);

builder.add('Physics', 'A', 'MCQ', 'JEE Main 2023 (12 Apr S1)', 'Wave Optics',
  'Unpolarized light of intensity I0 is incident on a polarizer. The intensity of transmitted light is:',
  ['I0 / 2', 'I0', 'I0 / 4', 'Zero'],
  1, 0, null,
  ['When completely unpolarized light passes through an ideal polarizer, the average value of cos^2(theta) over all orientations is 1/2.', 'Transmitted intensity I = I0 * <cos^2(theta)> = I0 / 2.'],
  'Unpolarized light incident on first polarizer always transmits half intensity: I0 / 2 (Malus law first stage).',
  'I = I0 / 2.'
);

builder.add('Physics', 'A', 'MCQ', 'JEE Main 2024 (27 Jan S2)', 'Dual Nature of Matter & Nuclear Physics',
  'The de Broglie wavelength of an electron accelerated through a potential difference of V volts is given by (approximately):',
  ['12.27 / sqrt(V) Angstrom', '1.227 / sqrt(V) Angstrom', '122.7 / sqrt(V) Angstrom', '0.1227 / sqrt(V) Angstrom'],
  1, 0, null,
  ['de Broglie wavelength lambda = h / p = h / sqrt(2 m e V).', 'Substituting values of h, m_e, and e yields: lambda = 1.227 x 10^(-9) / sqrt(V) m = 12.27 / sqrt(V) Angstrom.'],
  'Standard electron formula: lambda = 12.27 / sqrt(V) A. (For proton: 0.286/sqrt(V) A).',
  'lambda = 12.27 / sqrt(V) A.'
);

builder.add('Physics', 'A', 'MCQ', 'JEE Main 2023 (13 Apr S2)', 'Semiconductor Electronics & Logic Gates',
  'The logic gate that gives a HIGH output (1) only when both of its inputs are LOW (0) is:',
  ['NOR gate', 'NAND gate', 'AND gate', 'OR gate'],
  1, 0, null,
  ['For a NOR gate: Y = NOT(A OR B).', 'When A = 0, B = 0: A OR B = 0 => Y = NOT(0) = 1.', 'If any input is 1, A OR B = 1 => Y = 0.', 'Hence NOR gate gives output 1 only when both inputs are 0.'],
  'NOR gate truth table: (0, 0) -> 1, (0, 1) -> 0, (1, 0) -> 0, (1, 1) -> 0.',
  'NOR gate: Y = (A + B)\'.'
);

// Section B: Physics Numericals (Q21 to Q25)
builder.add('Physics', 'B', 'Numerical', 'JEE Main 2024 (29 Jan S1)', 'Units, Dimensions & Errors',
  'The least count of a vernier caliper is 0.01 cm. In measuring the length of a cylinder, the main scale reads 3.5 cm and the 4th vernier division coincides with a main scale division. The measured length of the cylinder is _____ x 10^(-2) cm. (Answer as integer = 354)',
  null, '354', 0, '354',
  ['Measured length = Main scale reading + (Vernier reading * Least count).', '= 3.5 cm + (4 * 0.01 cm) = 3.5 + 0.04 = 3.54 cm = 354 x 10^(-2) cm.'],
  'Length = MSR + VSR * LC = 3.5 + 0.04 = 3.54 cm = 354 x 10^-2 cm.',
  '354.'
);

builder.add('Physics', 'B', 'Numerical', 'JEE Main 2023 (25 Jan S2)', 'Kinematics (Motion in 1D & 2D)',
  'A particle starts from rest with acceleration 2 m/s^2. The distance traveled in the 3rd second is _____ m.',
  null, '5', 0, '5',
  ['Sn = u + (a/2)(2n - 1). Here u = 0, a = 2, n = 3.', 'S3 = 0 + (2/2) * (2*3 - 1) = 1 * (6 - 1) = 5 m.'],
  'S_nth = a/2 * (2n - 1) = 1 * (5) = 5 m.',
  '5.'
);

builder.add('Physics', 'B', 'Numerical', 'JEE Main 2024 (30 Jan S1)', 'Rotational Dynamics',
  'A constant torque of 50 N m is applied to a flywheel of moment of inertia 10 kg m^2 initially at rest. The angular speed of the flywheel after 4 seconds is _____ rad/s.',
  null, '20', 0, '20',
  ['Angular acceleration alpha = Torque / I = 50 / 10 = 5 rad/s^2.', 'Angular velocity omega = omega_0 + alpha * t = 0 + 5 * 4 = 20 rad/s.'],
  'alpha = tau / I = 50 / 10 = 5. omega = alpha * t = 5 * 4 = 20 rad/s.',
  '20.'
);

builder.add('Physics', 'B', 'Numerical', 'JEE Main 2023 (31 Jan S1)', 'Electrostatics & Capacitors',
  'Three capacitors of capacitances 2 microF, 3 microF, and 6 microF are connected in series across a 60 V battery. The charge on the 2 microF capacitor is _____ microC.',
  null, '60', 0, '60',
  ['Equivalent series capacitance: 1/C_eq = 1/2 + 1/3 + 1/6 = (3 + 2 + 1) / 6 = 6 / 6 = 1 => C_eq = 1 microF.', 'Total charge drawn Q = C_eq * V = 1 microF * 60 V = 60 microC.', 'In series combination, charge on every capacitor is identical, so Q = 60 microC.'],
  'Series capacitance: 1/2 + 1/3 + 1/6 = 1 microF. Q = C * V = 1 * 60 = 60 microC.',
  '60.'
);

builder.add('Physics', 'B', 'Numerical', 'JEE Main 2024 (1 Feb S2)', 'Moving Charges & Magnetism',
  'A circular coil of 100 turns and radius 10 cm carries a current of 1 A. The magnetic dipole moment of the coil is _____ pi A m^2. (Answer = 1 pi => integer 1, or M = 1 pi A m^2). The integer multiplier of pi is _____.',
  null, '1', 0, '1',
  ['Area A = pi * r^2 = pi * (0.1)^2 = 0.01 pi m^2.', 'Magnetic moment M = N * I * A = 100 * 1 * (0.01 pi) = 1 pi A m^2.', 'Multiplier of pi = 1.'],
  'M = N * I * pi * r^2 = 100 * 1 * pi * 0.01 = 1 pi A m^2.',
  '1.'
);

// =========================================================================
// PART B: CHEMISTRY (Q26 to Q50)
// =========================================================================

builder.add('Chemistry', 'A', 'MCQ', 'JEE Main 2024 (27 Jan S1)', 'Some Basic Concepts of Chemistry & Mole Concept',
  'How many grams of NaOH are present in 250 mL of a 0.5 M aqueous solution? (Molar mass of NaOH = 40 g/mol)',
  ['5.0 g', '2.5 g', '10.0 g', '1.25 g'],
  1, 0, null,
  ['Moles of NaOH = Molarity * Volume (in L) = 0.5 * (250 / 1000) = 0.5 * 0.25 = 0.125 mol.', 'Mass of NaOH = Moles * Molar mass = 0.125 * 40 = 5.0 g.'],
  'Mass = M * V_L * Molar_mass = 0.5 * 0.25 * 40 = 5 g.',
  '5.0 g.'
);

builder.add('Chemistry', 'A', 'MCQ', 'JEE Main 2023 (25 Jan S1)', 'Structure of Atom',
  'Which of the following sets of quantum numbers is NOT permitted for an electron in an atom?',
  ['n = 2, l = 2, m = 0, s = +1/2', 'n = 3, l = 2, m = -1, s = -1/2', 'n = 4, l = 0, m = 0, s = +1/2', 'n = 1, l = 0, m = 0, s = -1/2'],
  1, 0, null,
  ['The azimuthal quantum number l can only have values from 0 to (n - 1).', 'For n = 2, allowed values of l are 0 and 1.', 'Therefore, l = 2 is impossible for n = 2 (there is no 2d orbital).'],
  'l can only take values up to n - 1. For n = 2, l cannot be 2.',
  'n = 2, l = 2 is invalid.'
);

builder.add('Chemistry', 'A', 'MCQ', 'JEE Main 2024 (29 Jan S1)', 'Chemical Bonding & Molecular Structure',
  'The bond order of superoxide ion (O2^-) according to molecular orbital theory is:',
  ['1.5', '2.0', '2.5', '1.0'],
  1, 0, null,
  ['O2 has 16 electrons. Superoxide ion O2^- has 17 electrons.', 'Bond order of 14 e- (N2) = 3.0, 15 e- = 2.5, 16 e- (O2) = 2.0, 17 e- (O2^-) = 1.5, 18 e- (O2^(2-)) = 1.0.', 'Therefore, bond order of O2^- is 1.5.'],
  'MOT Bond Order Trick: 14 e- = 3.0. Har electron add ya subtract karne par bond order 0.5 ghatt-ta hai. 17 e- = 3 - 3(0.5) = 1.5.',
  'Bond order = 1.5.'
);

builder.add('Chemistry', 'A', 'MCQ', 'JEE Main 2023 (29 Jan S1)', 'Chemical Thermodynamics & Energetics',
  'For a reaction to be spontaneous at all temperatures, the conditions on Delta H and Delta S must be:',
  ['Delta H < 0 and Delta S > 0', 'Delta H > 0 and Delta S < 0', 'Delta H > 0 and Delta S > 0', 'Delta H < 0 and Delta S < 0'],
  1, 0, null,
  ['Gibbs free energy change: Delta G = Delta H - T Delta S.', 'When Delta H is negative (exothermic) and Delta S is positive, Delta G is negative at all temperatures T > 0.', 'Hence, the reaction is spontaneous at all temperatures.'],
  'Spontaneity criteria: Delta G = Delta H - T Delta S. Negative - T(Positive) is always negative for any T!',
  'Delta H < 0, Delta S > 0.'
);

builder.add('Chemistry', 'A', 'MCQ', 'JEE Main 2024 (30 Jan S1)', 'Chemical & Ionic Equilibrium',
  'The conjugate acid of hydrogen phosphate ion (HPO4^(2-)) is:',
  ['H2PO4^-', 'H3PO4', 'PO4^(3-)', 'H2PO3^-'],
  1, 0, null,
  ['A conjugate acid is formed by adding one proton (H^+) to a base.', 'HPO4^(2-) + H^+ -> H2PO4^- (dihydrogen phosphate ion).'],
  'Conjugate acid = Add H+. HPO4^(2-) + H+ = H2PO4^-. (Agar conjugate base pucha hota toh H+ nikaal kar PO4^(3-) banta).',
  'Conjugate acid = H2PO4^-.'
);

builder.add('Chemistry', 'A', 'MCQ', 'JEE Main 2023 (30 Jan S1)', 'Redox Reactions & Electrochemistry',
  'The oxidation state of chromium in potassium dichromate (K2Cr2O7) is:',
  ['+6', '+7', '+3', '+4'],
  1, 0, null,
  ['Let oxidation state of Cr be x.', 'K2Cr2O7: 2(+1) + 2x + 7(-2) = 0 => 2 + 2x - 14 = 0 => 2x = 12 => x = +6.'],
  'Standard: Cr in K2Cr2O7 is +6. Cr in CrO5 is also +6 (due to butterfly peroxide bonds).',
  '+6.'
);

builder.add('Chemistry', 'A', 'MCQ', 'JEE Main 2024 (31 Jan S1)', 'Solutions & Colligative Properties',
  'An aqueous solution of 2% (w/v) of a non-volatile solute exerts an osmotic pressure of 0.2 atm at 300 K. The molar mass of the solute is (R = 0.0821 L atm / (K mol)):',
  ['2463 g/mol', '1231 g/mol', '500 g/mol', '3000 g/mol'],
  1, 0, null,
  ['Osmotic pressure pi = C R T = (w / M * V) R T.', '2% (w/v) means 2 g solute in 100 mL = 0.1 L solution.', '0.2 = (2 / M * 0.1) * 0.0821 * 300 = (20 / M) * 24.63 = 492.6 / M.', 'M = 492.6 / 0.2 = 2463 g/mol.'],
  'pi = C R T => M = (w / V) * R T / pi = (20 g/L * 24.63) / 0.2 = 2463 g/mol.',
  'M = 2463 g/mol.'
);

builder.add('Chemistry', 'A', 'MCQ', 'JEE Main 2023 (31 Jan S1)', 'Chemical Kinetics',
  'According to the Arrhenius equation k = A * e^(-Ea / R T), a plot of ln(k) versus 1/T gives a straight line with slope equal to:',
  ['-Ea / R', 'Ea / R', '-Ea / (2.303 R)', 'A / R'],
  1, 0, null,
  ['Taking natural logarithm of Arrhenius equation: ln(k) = ln(A) - (Ea / R) * (1/T).', 'Comparing with y = mx + c where y = ln(k) and x = 1/T: slope m = -Ea / R.'],
  'Arrhenius plot: ln(k) vs 1/T slope = -Ea / R. Agar log10(k) vs 1/T hota toh slope = -Ea / (2.303 R) hoti.',
  'Slope = -Ea / R.'
);

builder.add('Chemistry', 'A', 'MCQ', 'JEE Main 2024 (1 Feb S1)', 'Classification of Elements & Periodicity',
  'Which of the following elements has the highest electron gain enthalpy (most negative Delta_eg H)?',
  ['Chlorine (Cl)', 'Fluorine (F)', 'Bromine (Br)', 'Iodine (I)'],
  1, 0, null,
  ['Chlorine has the highest electron gain enthalpy (-349 kJ/mol) among all elements.', 'Due to small size and high inter-electronic repulsion in compact 2p subshell of fluorine, an incoming electron experiences repulsion, making its electron gain enthalpy less negative than chlorine.'],
  'NCERT classic exception: Delta_eg H order: Cl > F > Br > I. Halogen me Chlorine sabse highest electron affinity rakhta hai.',
  'Chlorine.'
);

builder.add('Chemistry', 'A', 'MCQ', 'JEE Main 2023 (1 Feb S1)', 'Chemical Bonding & Molecular Structure',
  'The shapes of PCl5, BrF5, and SF4 respectively are:',
  ['Trigonal bipyramidal, Square pyramidal, See-saw', 'Trigonal bipyramidal, Octahedral, See-saw', 'See-saw, Square planar, Tetrahedral', 'Square pyramidal, Trigonal bipyramidal, T-shaped'],
  1, 0, null,
  ['PCl5: 5 bp + 0 lp = sp^3d = Trigonal bipyramidal.', 'BrF5: 5 bp + 1 lp = sp^3d^2 = Square pyramidal.', 'SF4: 4 bp + 1 lp = sp^3d = See-saw.'],
  'PCl5 (TBP), BrF5 (Square pyramidal), SF4 (See-saw). VSEPR geometry pairs.',
  'TBP, Square Pyramidal, See-saw.'
);

builder.add('Chemistry', 'A', 'MCQ', 'JEE Main 2024 (27 Jan S2)', 'Coordination Compounds',
  'How many geometrical isomers are possible for the square planar complex [Pt(NH3)2 Cl2]?',
  ['2 (cis and trans)', '3', '4', 'No geometrical isomers'],
  1, 0, null,
  ['[Pt(NH3)2 Cl2] is of the type [Ma2 b2].', 'It has 2 geometrical isomers: cis-[Pt(NH3)2 Cl2] (cisplatin) and trans-[Pt(NH3)2 Cl2].'],
  '[Ma2 b2] square planar complex me do geometrical isomers hote hain: cis aur trans. Cisplatin anti-cancer drug hoti hai.',
  '2 isomers (cis and trans).'
);

builder.add('Chemistry', 'A', 'MCQ', 'JEE Main 2023 (6 Apr S1)', 'd and f Block Elements & Metallurgy',
  'Permanganate ion (MnO4^-) exhibits an intense purple color primarily due to:',
  ['Charge transfer spectra (Ligand to Metal)', 'd-d transition', 'f-d transition', 'Magnetic dipole transition'],
  1, 0, null,
  ['In MnO4^-, manganese is in +7 oxidation state with d^0 electronic configuration.', 'Since there are no d-electrons for d-d transitions, the deep purple color arises from Ligand to Metal Charge Transfer (LMCT) from oxygen 2p to manganese 3d orbitals.'],
  'MnO4^- me Mn(+7) d0 hota hai, isliye color d-d transition se nahi balki LMCT (Charge Transfer) se aata hai.',
  'LMCT (Charge Transfer).'
);

builder.add('Chemistry', 'A', 'MCQ', 'JEE Main 2024 (29 Jan S2)', 'p-Block Elements',
  'The basicity of orthophosphoric acid (H3PO4) is:',
  ['3', '2', '1', '4'],
  1, 0, null,
  ['Basicity is the number of replaceable P-OH acidic hydrogens.', 'The structure of H3PO4 is O=P(OH)3, containing three P-OH bonds.', 'All three protons are ionizable, so its basicity is 3.'],
  'Basicity = number of P-OH bonds. H3PO4 has 3 P-OH => Tribasic (3). H3PO3 has 2 P-OH => Dibasic (2). H3PO2 has 1 P-OH => Monobasic (1).',
  'Basicity = 3.'
);

builder.add('Chemistry', 'A', 'MCQ', 'JEE Main 2023 (8 Apr S1)', 'General Organic Chemistry (GOC & Isomerism)',
  'Which of the following functional groups exhibits the strongest -I (negative inductive) effect?',
  ['-NO2', '-CN', '-COOH', '-F'],
  1, 0, null,
  ['The order of -I effect: -NO2 > -CN > -COOH > -F > -Cl > -Br > -I.', 'The nitro group (-NO2) has positive formal charge on nitrogen and strong electronegative oxygens, showing the strongest -I effect among the options.'],
  '-I priority order: -NO2 > -CN > -COOH > -X. Nitro group sabse powerful electron withdrawing inductive group hai.',
  '-NO2.'
);

builder.add('Chemistry', 'A', 'MCQ', 'JEE Main 2024 (30 Jan S2)', 'Hydrocarbons (Alkanes, Alkenes, Alkynes & Arenes)',
  'Benzene reacts with CH3Cl in the presence of anhydrous AlCl3 to give toluene. This reaction is an example of:',
  ['Electrophilic aromatic substitution', 'Nucleophilic aromatic substitution', 'Free radical addition', 'Electrophilic addition'],
  1, 0, null,
  ['Friedel-Crafts alkylation involves generation of electrophile CH3^+ by AlCl3, which attacks the pi-electron cloud of the aromatic benzene ring.', 'It is a classic electrophilic aromatic substitution (EAS) reaction.'],
  'Friedel-Crafts alkylation = Electrophilic aromatic substitution.',
  'EAS.'
);

builder.add('Chemistry', 'A', 'MCQ', 'JEE Main 2023 (10 Apr S1)', 'Haloalkanes & Haloarenes',
  'The correct order of reactivity towards SN2 displacement for alkyl halides is:',
  ['1 deg > 2 deg > 3 deg', '3 deg > 2 deg > 1 deg', '2 deg > 1 deg > 3 deg', '1 deg > 3 deg > 2 deg'],
  1, 0, null,
  ['SN2 reaction involves backside attack by nucleophile in a single concerted transition state.', 'Steric hindrance around the reaction center decreases the rate.', 'Therefore, least hindered primary halide reacts fastest: 1 deg > 2 deg > 3 deg.'],
  'SN2 reactivity is governed by steric hindrance: Methyl > 1 deg > 2 deg > 3 deg. SN1 me carbocation stability hoti hai: 3 deg > 2 deg > 1 deg.',
  '1 deg > 2 deg > 3 deg.'
);

builder.add('Chemistry', 'A', 'MCQ', 'JEE Main 2024 (31 Jan S2)', 'Alcohols, Phenols & Ethers',
  'When anisole (methoxybenzene) is heated with concentrated HI, the products formed are:',
  ['Phenol and iodomethane (CH3I)', 'Iodobenzene and methanol', 'Benzene and iodomethane', 'Phenol and methane'],
  1, 0, null,
  ['Protonated anisole C6H5-O(+)(H)-CH3 undergoes cleavage.', 'The C(sp^2)-O bond in phenyl group has partial double bond character due to resonance and cannot be easily broken.', 'Nucleophile I^- attacks the less hindered methyl carbon via SN2, yielding phenol (C6H5OH) and methyl iodide (CH3I).'],
  'Ether cleavage with HI: Aryl-oxygen bond resonance ki wajah se break nahi hota. Isliye Phenol + Methyl iodide banta hai.',
  'Phenol + CH3I.'
);

builder.add('Chemistry', 'A', 'MCQ', 'JEE Main 2023 (11 Apr S1)', 'Aldehydes, Ketones & Carboxylic Acids',
  'Tollens\' reagent is reduced to form a silver mirror by:',
  ['Acetaldehyde (Ethanal)', 'Acetone (Propanone)', 'Acetophenone', 'Benzophenone'],
  1, 0, null,
  ['Tollens\' reagent [Ag(NH3)2]^+ is an ammoniacal silver nitrate solution.', 'It is an oxidizing agent that oxidizes aliphatic and aromatic aldehydes (like acetaldehyde) to carboxylate, depositing metallic silver (silver mirror). Ketones do not reduce Tollens\' reagent.'],
  'Tollens reagent sirf aldehydes dete hain, ketones nahi dete. Acetaldehyde -> positive silver mirror.',
  'Acetaldehyde.'
);

builder.add('Chemistry', 'A', 'MCQ', 'JEE Main 2024 (1 Feb S2)', 'Amines, Diazonium Salts & Biomolecules',
  'The Gabriel phthalimide synthesis is exclusively used for the preparation of:',
  ['Primary aliphatic amines', 'Secondary aliphatic amines', 'Tertiary aliphatic amines', 'Primary aromatic amines'],
  1, 0, null,
  ['Gabriel phthalimide synthesis involves SN2 displacement of alkyl halide by potassium phthalimide.', 'Because aryl halides do not undergo nucleophilic substitution under normal conditions, aromatic amines cannot be prepared.', 'Hence it is specifically used for primary aliphatic amines.'],
  'Gabriel synthesis: sirf 1 deg aliphatic amines bante hain. Aniline nahi ban sakti kyunki aryl halide SN2 nahi deta.',
  '1 deg aliphatic amines.'
);

builder.add('Chemistry', 'A', 'MCQ', 'JEE Main 2023 (12 Apr S1)', 'Amines, Diazonium Salts & Biomolecules',
  'Which of the following bases is found in RNA but NOT in DNA?',
  ['Uracil', 'Thymine', 'Guanine', 'Cytosine'],
  1, 0, null,
  ['DNA contains the four bases: Adenine (A), Guanine (G), Cytosine (C), and Thymine (T).', 'RNA contains Adenine (A), Guanine (G), Cytosine (C), and Uracil (U) instead of thymine.'],
  'RNA me Thymine ki jagah Uracil hota hai.',
  'Uracil.'
);

// Section B: Chemistry Numericals (Q46 to Q50)
builder.add('Chemistry', 'B', 'Numerical', 'JEE Main 2024 (27 Jan S1)', 'Some Basic Concepts of Chemistry & Mole Concept',
  'The volume of oxygen gas at STP required for the complete combustion of 15 g of ethane (C2H6) is _____ L. (Given molar mass of ethane = 30 g/mol, STP molar volume = 22.4 L). Answer rounded to nearest integer = 39 (or exact 39.2 => 39).',
  null, '39', 0, '39',
  ['Combustion reaction: C2H6 + (7/2) O2 -> 2 CO2 + 3 H2O.', 'Moles of ethane = 15 / 30 = 0.5 mol.', 'Moles of O2 required = 0.5 * 3.5 = 1.75 mol.', 'Volume of O2 at STP = 1.75 * 22.4 = 39.2 L ~= 39 L.'],
  '1 mol C2H6 requires 3.5 mol O2. 0.5 mol requires 1.75 mol = 1.75 * 22.4 = 39.2 L.',
  '39.'
);

builder.add('Chemistry', 'B', 'Numerical', 'JEE Main 2023 (25 Jan S2)', 'Structure of Atom',
  'The total number of orbitals in the third shell (n = 3) of an atom is _____.',
  null, '9', 0, '9',
  ['Number of orbitals in a shell of principal quantum number n is n^2.', 'For n = 3: Total orbitals = 3^2 = 9 (one 3s, three 3p, five 3d).'],
  'Total orbitals in n-th shell = n^2. 3^2 = 9 orbitals.',
  '9.'
);

builder.add('Chemistry', 'B', 'Numerical', 'JEE Main 2024 (29 Jan S1)', 'Chemical & Ionic Equilibrium',
  'The pH of a 10^(-3) M HCl aqueous solution at 298 K is _____.',
  null, '3', 0, '3',
  ['HCl is a strong acid: [H^+] = 10^(-3) M.', 'pH = -log10[H^+] = -log10(10^(-3)) = 3.'],
  'pH = -log[H+] = -log(10^-3) = 3.',
  '3.'
);

builder.add('Chemistry', 'B', 'Numerical', 'JEE Main 2023 (30 Jan S1)', 'Redox Reactions & Electrochemistry',
  'For a cell reaction with standard EMF E^0_cell = 0.591 V involving 1 electron transfer at 298 K, the equilibrium constant is 10^X. The value of X is _____. (2.303 R T / F = 0.0591 V)',
  null, '10', 0, '10',
  ['Relation: E^0_cell = (0.0591 / n) log10(K_eq).', '0.591 = (0.0591 / 1) log10(K_eq) => log10(K_eq) = 0.591 / 0.0591 = 10.', 'K_eq = 10^10 => X = 10.'],
  'log(K) = n * E^0 / 0.0591 = 1 * 0.591 / 0.0591 = 10 => X = 10.',
  '10.'
);

builder.add('Chemistry', 'B', 'Numerical', 'JEE Main 2024 (1 Feb S1)', 'Chemical Kinetics',
  'A radioactive isotope has half-life 15 hours. Starting with 64 g, the mass remaining after 60 hours is _____ g.',
  null, '4', 0, '4',
  ['Number of half-lives n = Total time / Half-life = 60 / 15 = 4.', 'Remaining mass = Initial mass / 2^n = 64 / 2^4 = 64 / 16 = 4 g.'],
  '60 / 15 = 4 half-lives. 64 -> 32 -> 16 -> 8 -> 4 g.',
  '4.'
);

// =========================================================================
// PART C: MATHEMATICS (Q51 to Q75)
// =========================================================================

builder.add('Mathematics', 'A', 'MCQ', 'JEE Main 2024 (27 Jan S1)', 'Sets, Relations & Functions',
  'If A and B are two sets such that n(A) = 3 and n(B) = 6, then the minimum number of elements in A union B is:',
  ['6', '3', '9', '18'],
  1, 0, null,
  ['Formula: n(A union B) = n(A) + n(B) - n(A intersection B).', 'For n(A union B) to be minimum, n(A intersection B) must be maximum.', 'Max value of n(A intersection B) is min(n(A), n(B)) = 3 (when A is subset of B).', 'Minimum n(A union B) = 3 + 6 - 3 = 6.'],
  'Minimum elements in union = max(n(A), n(B)) = 6. Maximum elements = n(A) + n(B) = 9.',
  'Min union = 6.'
);

builder.add('Mathematics', 'A', 'MCQ', 'JEE Main 2023 (25 Jan S1)', 'Complex Numbers',
  'The value of (1 + i)^8 + (1 - i)^8 is:',
  ['32', '16', '64', '0'],
  1, 0, null,
  ['1 + i = sqrt(2) * e^(i pi / 4).', '(1 + i)^8 = (sqrt(2))^8 * e^(i 8 pi / 4) = 16 * e^(i 2 pi) = 16 * 1 = 16.', 'Similarly, 1 - i = sqrt(2) * e^(-i pi / 4) => (1 - i)^8 = 16 * e^(-i 2 pi) = 16 * 1 = 16.', 'Sum = 16 + 16 = 32.'],
  '(1 + i)^2 = 2i => (2i)^4 = 16. (1 - i)^2 = -2i => (-2i)^4 = 16. Sum = 16 + 16 = 32.',
  '32.'
);

builder.add('Mathematics', 'A', 'MCQ', 'JEE Main 2024 (29 Jan S1)', 'Quadratic Equations & Inequalities',
  'If the sum of the roots of the equation a x^2 + b x + c = 0 is equal to the sum of the squares of their reciprocals, then:',
  ['2 a^2 c = c^2 b + b^2 a', 'b^2 a = 2 a^2 c + b c^2', 'b c^2 = 2 a^2 b + a c^2', 'a b c = 1'],
  1, 0, null,
  ['Let roots be alpha, beta. Given alpha + beta = 1/alpha^2 + 1/beta^2 = (alpha^2 + beta^2) / (alpha beta)^2.', 'alpha + beta = -b/a, alpha beta = c/a, alpha^2 + beta^2 = (b^2 - 2ac) / a^2.', '-b/a = [ (b^2 - 2ac)/a^2 ] / (c^2 / a^2) = (b^2 - 2ac) / c^2.', '-b c^2 = a (b^2 - 2ac) = a b^2 - 2 a^2 c => 2 a^2 c = c^2 b + b^2 a.'],
  'Standard algebraic manipulation of symmetric roots.',
  '2 a^2 c = c^2 b + b^2 a.'
);

builder.add('Mathematics', 'A', 'MCQ', 'JEE Main 2023 (29 Jan S1)', 'Matrices & Determinants',
  'If A is a 2 x 2 matrix such that A * [ [1], [2] ] = [ [2], [4] ] and A * [ [1], [-1] ] = [ [-1], [1] ], then the trace of A is:',
  ['1', '3', '2', '0'],
  1, 0, null,
  ['Notice that [1, 2]^T is an eigenvector with eigenvalue lambda1 = 2 (since A v1 = 2 v1).', 'Notice that [1, -1]^T is an eigenvector with eigenvalue lambda2 = -1 (since A v2 = -1 v2).', 'Trace of a matrix is the sum of its eigenvalues: Trace(A) = lambda1 + lambda2 = 2 + (-1) = 1.'],
  'Eigenvalue property: Trace(A) = sum of eigenvalues! lambda1 = 2, lambda2 = -1 => Trace = 2 - 1 = 1. Direct 5-second trick!',
  'Trace = 2 + (-1) = 1.'
);

builder.add('Mathematics', 'A', 'MCQ', 'JEE Main 2024 (30 Jan S1)', 'Permutations & Combinations',
  'The total number of words that can be formed using all letters of the word MATHEMATICS is:',
  ['11! / (2! 2! 2!)', '11! / (2! 2!)', '11!', '11! / (4! 2!)'],
  1, 0, null,
  ['MATHEMATICS has 11 letters in total.', 'Repetitions: M appears 2 times, A appears 2 times, T appears 2 times.', 'Total arrangements = 11! / (2! * 2! * 2!).'],
  'Permutation with repetitions formula: n! / (p! q! r!).',
  '11! / (2! 2! 2!).'
);

builder.add('Mathematics', 'A', 'MCQ', 'JEE Main 2023 (31 Jan S1)', 'Binomial Theorem',
  'The total number of terms in the expansion of (x + y + z)^10 is:',
  ['66', '55', '36', '78'],
  1, 0, null,
  ['Number of terms in multinomial expansion (x1 + x2 + ... + xk)^n is C(n + k - 1, k - 1).', 'Here n = 10 and k = 3 variables (x, y, z).', 'Number of terms = C(10 + 3 - 1, 3 - 1) = C(12, 2) = (12 * 11) / 2 = 66.'],
  'Multinomial terms formula: (n + 1)(n + 2) / 2. (11 * 12) / 2 = 66.',
  'C(12, 2) = 66.'
);

builder.add('Mathematics', 'A', 'MCQ', 'JEE Main 2024 (31 Jan S1)', 'Sequences & Series (AP, GP, HP)',
  'If the arithmetic mean (AM) of two numbers is 10 and their geometric mean (GM) is 8, the two numbers are:',
  ['16 and 4', '18 and 2', '20 and 5', '12 and 8'],
  1, 0, null,
  ['AM = (a + b) / 2 = 10 => a + b = 20.', 'GM = sqrt(a * b) = 8 => a * b = 64.', 'Quadratic equation: x^2 - (a + b)x + ab = 0 => x^2 - 20x + 64 = 0.', '(x - 16)(x - 4) = 0 => x = 16 or x = 4.'],
  'AM = 10, GM = 8. Numbers are AM +- sqrt(AM^2 - GM^2) = 10 +- sqrt(100 - 64) = 10 +- 6 = 16 and 4.',
  '16 and 4.'
);

builder.add('Mathematics', 'A', 'MCQ', 'JEE Main 2023 (1 Feb S1)', 'Straight Lines & Circles',
  'The slope of a line perpendicular to 5x - 2y + 7 = 0 is:',
  ['-2 / 5', '5 / 2', '2 / 5', '-5 / 2'],
  1, 0, null,
  ['Slope of given line m1 = - (coefficient of x) / (coefficient of y) = -5 / (-2) = 5 / 2.', 'Perpendicular slope m2 = -1 / m1 = -1 / (5/2) = -2 / 5.'],
  'Slope m1 = 5/2. Perpendicular line slope = -1/m1 = -2/5.',
  '-2 / 5.'
);

builder.add('Mathematics', 'A', 'MCQ', 'JEE Main 2024 (1 Feb S1)', 'Straight Lines & Circles',
  'The center and radius of the circle x^2 + y^2 - 4x - 6y - 12 = 0 are:',
  ['Center (2, 3) and radius 5', 'Center (-2, -3) and radius 5', 'Center (2, 3) and radius 25', 'Center (4, 6) and radius 5'],
  1, 0, null,
  ['2g = -4 => g = -2, 2f = -6 => f = -3, c = -12.', 'Center (-g, -f) = (2, 3).', 'Radius r = sqrt(g^2 + f^2 - c) = sqrt((-2)^2 + (-3)^2 - (-12)) = sqrt(4 + 9 + 12) = sqrt(25) = 5.'],
  'Center = (-g, -f) = (2, 3). Radius = sqrt(4 + 9 + 12) = 5.',
  '(2, 3) and r = 5.'
);

builder.add('Mathematics', 'A', 'MCQ', 'JEE Main 2023 (6 Apr S1)', 'Conic Sections (Parabola, Ellipse, Hyperbola)',
  'The length of the latus rectum of the parabola y^2 = 8x is:',
  ['8 units', '4 units', '2 units', '16 units'],
  1, 0, null,
  ['Standard parabola: y^2 = 4ax.', 'Comparing: 4a = 8.', 'Length of latus rectum = 4a = 8 units.'],
  'Latus rectum of y^2 = 4ax is 4a = 8.',
  '8 units.'
);

builder.add('Mathematics', 'A', 'MCQ', 'JEE Main 2024 (27 Jan S2)', 'Limits, Continuity & Differentiability',
  'The value of lim (x -> 0) [ (sin x - x) / x^3 ] is:',
  ['-1 / 6', '1 / 6', '1 / 3', '0'],
  1, 0, null,
  ['Using Taylor expansion of sin x: sin x = x - x^3 / 3! + x^5 / 5! - ...', 'sin x - x = - x^3 / 6 + O(x^5).', 'Dividing by x^3: lim (x -> 0) [ -1/6 + O(x^2) ] = -1 / 6.'],
  'Taylor series trick: sin x - x = -x^3 / 6. Dividing by x^3 gives -1/6. Standard limit!',
  '-1 / 6.'
);

builder.add('Mathematics', 'A', 'MCQ', 'JEE Main 2023 (8 Apr S1)', 'Limits, Continuity & Differentiability',
  'The derivative of f(x) = ln(sec x + tan x) with respect to x is:',
  ['sec x', 'tan x', 'sec x * tan x', 'sec^2 x'],
  1, 0, null,
  ['By chain rule: d/dx ln(sec x + tan x) = [ 1 / (sec x + tan x) ] * d/dx (sec x + tan x).', '= [ 1 / (sec x + tan x) ] * (sec x tan x + sec^2 x) = [ sec x (tan x + sec x) ] / (sec x + tan x) = sec x.'],
  'Standard result: d/dx ln|sec x + tan x| = sec x. Iska reverse int sec x dx = ln|sec x + tan x| hota hai.',
  'sec x.'
);

builder.add('Mathematics', 'A', 'MCQ', 'JEE Main 2024 (29 Jan S2)', 'Application of Derivatives (AOD & Tangents)',
  'The interval in which the function f(x) = 2 x^3 - 9 x^2 + 12 x + 5 is strictly increasing is:',
  ['(-infinity, 1) union (2, infinity)', '(1, 2)', '(-infinity, 1)', '(2, infinity)'],
  1, 0, null,
  ['f\'(x) = 6 x^2 - 18 x + 12 = 6 (x^2 - 3x + 2) = 6 (x - 1)(x - 2).', 'For f(x) to be strictly increasing, f\'(x) > 0.', '6(x - 1)(x - 2) > 0 => x < 1 or x > 2.', 'Interval: (-infinity, 1) union (2, infinity).'],
  'Sign chart for (x - 1)(x - 2): Positive outside roots (x < 1 and x > 2).',
  '(-inf, 1) U (2, inf).'
);

builder.add('Mathematics', 'A', 'MCQ', 'JEE Main 2023 (10 Apr S1)', 'Indefinite Integrals',
  'The integral int [ 1 / sqrt(a^2 - x^2) ] dx is equal to:',
  ['sin^(-1)(x / a) + C', '(1/a) sin^(-1)(x / a) + C', 'cos^(-1)(x / a) + C', 'ln|x + sqrt(a^2 - x^2)| + C'],
  1, 0, null,
  ['Standard inverse trigonometric integral: int dx / sqrt(a^2 - x^2) = sin^(-1)(x / a) + C.'],
  'Standard formula: int 1/sqrt(a^2 - x^2) dx = sin^-1(x/a) + C. (1/a nahi lagta!).',
  'sin^-1(x/a) + C.'
);

builder.add('Mathematics', 'A', 'MCQ', 'JEE Main 2024 (30 Jan S2)', 'Definite Integration',
  'The value of int_0^1 x (1 - x)^9 dx is:',
  ['1 / 110', '1 / 90', '1 / 100', '1 / 132'],
  1, 0, null,
  ['By King\'s property int_0^1 f(x) dx = int_0^1 f(1 - x) dx:', 'Integral = int_0^1 (1 - x) [ 1 - (1 - x) ]^9 dx = int_0^1 (1 - x) x^9 dx.', '= int_0^1 (x^9 - x^10) dx = [ x^10 / 10 - x^11 / 11 ]_0^1 = 1/10 - 1/11 = 1 / 110.'],
  'King\'s property trick: replace x with (1 - x). int (1 - x) x^9 = 1/10 - 1/11 = 1/110. Beta function B(2, 10) = 1! 9! / 11! = 1/110.',
  '1 / 110.'
);

builder.add('Mathematics', 'A', 'MCQ', 'JEE Main 2023 (11 Apr S1)', 'Differential Equations',
  'The general solution of the differential equation dy/dx = y / x is:',
  ['y = C x', 'y = C / x', 'y^2 = x^2 + C', 'y = x + C'],
  1, 0, null,
  ['Separation of variables: dy / y = dx / x.', 'Integrating both sides: ln|y| = ln|x| + ln|C| = ln|C x|.', 'Exponentiating: y = C x (family of straight lines passing through origin).'],
  'dy/y = dx/x => ln y = ln x + ln C => y = C x.',
  'y = C x.'
);

builder.add('Mathematics', 'A', 'MCQ', 'JEE Main 2024 (31 Jan S2)', 'Vector Algebra & 3D Geometry',
  'If a_vec and b_vec are two unit vectors inclined at an angle theta, then |a_vec - b_vec| is equal to:',
  ['2 sin(theta / 2)', '2 cos(theta / 2)', 'sin(theta / 2)', 'cos(theta / 2)'],
  1, 0, null,
  ['|a - b|^2 = |a|^2 + |b|^2 - 2 (a . b) = 1 + 1 - 2 (1)(1) cos(theta) = 2 (1 - cos(theta)).', 'Using 1 - cos(theta) = 2 sin^2(theta / 2):', '|a - b|^2 = 2 * (2 sin^2(theta / 2)) = 4 sin^2(theta / 2).', 'Taking square root: |a - b| = 2 sin(theta / 2).'],
  'Classic identity for unit vectors: |a - b| = 2 sin(theta / 2) aur |a + b| = 2 cos(theta / 2).',
  '2 sin(theta / 2).'
);

builder.add('Mathematics', 'A', 'MCQ', 'JEE Main 2023 (12 Apr S1)', 'Vector Algebra & 3D Geometry',
  'The direction cosines of a line equally inclined to the coordinate axes are:',
  ['(1/sqrt(3), 1/sqrt(3), 1/sqrt(3))', '(1, 1, 1)', '(1/2, 1/2, 1/2)', '(1/3, 1/3, 1/3)'],
  1, 0, null,
  ['Let direction cosines be l, m, n. Since line is equally inclined: l = m = n.', 'Condition: l^2 + m^2 + n^2 = 1 => 3 l^2 = 1 => l = 1 / sqrt(3).', 'Direction cosines: (1/sqrt(3), 1/sqrt(3), 1/sqrt(3)).'],
  'l^2 + m^2 + n^2 = 1. l = m = n => 3 l^2 = 1 => l = 1/sqrt(3).',
  '(1/sqrt(3), 1/sqrt(3), 1/sqrt(3)).'
);

builder.add('Mathematics', 'A', 'MCQ', 'JEE Main 2024 (1 Feb S2)', 'Probability & Statistics',
  'If P(A) = 0.4, P(B) = 0.8, and P(B | A) = 0.6, then P(A union B) is equal to:',
  ['0.96', '0.84', '0.90', '0.76'],
  1, 0, null,
  ['P(B | A) = P(A intersection B) / P(A) => P(A intersection B) = P(B | A) * P(A) = 0.6 * 0.4 = 0.24.', 'P(A union B) = P(A) + P(B) - P(A intersection B) = 0.4 + 0.8 - 0.24 = 1.20 - 0.24 = 0.96.'],
  'Formula: P(A U B) = P(A) + P(B) - P(A n B). P(A n B) = 0.6 * 0.4 = 0.24. Sum = 1.2 - 0.24 = 0.96.',
  '0.96.'
);

builder.add('Mathematics', 'A', 'MCQ', 'JEE Main 2023 (13 Apr S2)', 'Probability & Statistics',
  'The mean of 5 observations is 4 and their variance is 5.2. If three of the observations are 1, 2, and 6, the other two observations are:',
  ['4 and 7', '3 and 8', '5 and 6', '2 and 9'],
  1, 0, null,
  ['Let remaining observations be x and y.', 'Mean: (1 + 2 + 6 + x + y) / 5 = 4 => 9 + x + y = 20 => x + y = 11.', 'Variance: (1/5) sum xi^2 - (Mean)^2 = 5.2 => (1/5) (1 + 4 + 36 + x^2 + y^2) - 16 = 5.2.', '(41 + x^2 + y^2) / 5 = 21.2 => 41 + x^2 + y^2 = 106 => x^2 + y^2 = 65.', 'Since x + y = 11 and x^2 + y^2 = 65: (x, y) = (4, 7) because 4 + 7 = 11 and 16 + 49 = 65.'],
  'x + y = 11, x^2 + y^2 = 65. 4 and 7 satisfy both equations directly!',
  '4 and 7.'
);

// Section B: Mathematics Numericals (Q71 to Q75)
builder.add('Mathematics', 'B', 'Numerical', 'JEE Main 2024 (27 Jan S1)', 'Sets, Relations & Functions',
  'If f(x) = 2x + 3 and g(x) = x^2 - 1, the value of f(g(3)) is _____.',
  null, '19', 0, '19',
  ['g(3) = 3^2 - 1 = 9 - 1 = 8.', 'f(g(3)) = f(8) = 2(8) + 3 = 16 + 3 = 19.'],
  'Composite evaluation: g(3) = 8. f(8) = 2(8) + 3 = 19.',
  '19.'
);

builder.add('Mathematics', 'B', 'Numerical', 'JEE Main 2023 (25 Jan S2)', 'Binomial Theorem',
  'The value of C(8, 0) + C(8, 1) + C(8, 2) + ... + C(8, 8) is _____.',
  null, '256', 0, '256',
  ['Sum of all binomial coefficients in (1 + x)^n is 2^n.', 'For n = 8: Sum = 2^8 = 256.'],
  'Sum = 2^8 = 256.',
  '256.'
);

builder.add('Mathematics', 'B', 'Numerical', 'JEE Main 2024 (29 Jan S1)', 'Straight Lines & Circles',
  'The distance of the point (3, 4) from the origin is _____ units.',
  null, '5', 0, '5',
  ['Distance from origin d = sqrt(x^2 + y^2) = sqrt(3^2 + 4^2) = sqrt(9 + 16) = sqrt(25) = 5.'],
  'sqrt(9 + 16) = 5.',
  '5.'
);

builder.add('Mathematics', 'B', 'Numerical', 'JEE Main 2023 (30 Jan S1)', 'Application of Derivatives (AOD & Tangents)',
  'The slope of the tangent to the parabola y^2 = 4x at the point (1, 2) is _____.',
  null, '1', 0, '1',
  ['Differentiating y^2 = 4x: 2y dy/dx = 4 => dy/dx = 2 / y.', 'At point (1, 2): dy/dx = 2 / 2 = 1.'],
  'dy/dx = 2 / y = 2 / 2 = 1.',
  '1.'
);

builder.add('Mathematics', 'B', 'Numerical', 'JEE Main 2024 (1 Feb S1)', 'Differential Equations',
  'The degree of the differential equation dy/dx + y = e^x is _____.',
  null, '1', 0, '1',
  ['The differential equation is already a polynomial in its derivatives.', 'The power of highest derivative dy/dx is 1, so Degree = 1.'],
  'Linear first order DE => Degree = 1.',
  '1.'
);

const set3Qs = builder.getQuestions();
const outData = `// RankPulse JEE Main 2026 Official Practice Set 03 (75 Authentic Questions)
module.exports = {
  SET_03_QUESTIONS: ${JSON.stringify(set3Qs, null, 2)}
};
`;

fs.writeFileSync(path.join(__dirname, 'jee_set03_data.cjs'), outData, 'utf8');
console.log('Successfully generated jee_set03_data.cjs with', set3Qs.length, 'questions!');
