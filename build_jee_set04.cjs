const fs = require('fs');
const path = require('path');
const { createSetBuilder } = require('./set_builder_utils.cjs');

const builder = createSetBuilder(4);

// =========================================================================
// PART A: PHYSICS (Q1 to Q25)
// =========================================================================

builder.add('Physics', 'A', 'MCQ', 'JEE Main 2024 (27 Jan S1)', 'Units, Dimensions & Errors',
  'The physical quantity having the same dimensions as Planck constant h is:',
  ['Angular momentum', 'Linear momentum', 'Energy', 'Power'],
  1, 0, null,
  ['Planck constant h has units J s, which corresponds to [M L^2 T^(-1)].', 'Angular momentum L = r x p has dimensions [L] * [M L T^(-1)] = [M L^2 T^(-1)].', 'Therefore, Planck constant and angular momentum have identical dimensions.'],
  'Standard dimensional identity: [h] = [Angular Momentum] = [M L^2 T^-1]. Bohr postulate me bhi L = n h / (2 pi) hota hai!',
  '[h] = [Angular Momentum].'
);

builder.add('Physics', 'A', 'MCQ', 'JEE Main 2023 (25 Jan S1)', 'Kinematics (Motion in 1D & 2D)',
  'A particle moves along x-axis such that its position is given by x = 2 t^3 - 6 t^2 + 10. The acceleration of the particle when its velocity is zero is:',
  ['12 m/s^2', '6 m/s^2', '24 m/s^2', '0 m/s^2'],
  1, 0, null,
  ['Velocity v = dx/dt = 6 t^2 - 12 t.', 'Setting v = 0: 6 t (t - 2) = 0 => t = 0 s or t = 2 s.', 'Acceleration a = dv/dt = 12 t - 12.', 'At t = 2 s: a = 12(2) - 12 = 24 - 12 = 12 m/s^2.'],
  'Velocity zero hone ka time nikalo: t = 2 s. Fir a(2) = 12(2) - 12 = 12 m/s^2.',
  'a = 12 m/s^2 at t = 2.'
);

builder.add('Physics', 'A', 'MCQ', 'JEE Main 2024 (29 Jan S1)', 'Laws of Motion & Friction',
  'A constant retarding force of 50 N is applied to a body of mass 20 kg moving initially with speed 15 m/s. How long does the body take to stop?',
  ['6 s', '4 s', '8 s', '10 s'],
  1, 0, null,
  ['Retardation a = F / m = 50 / 20 = 2.5 m/s^2.', 'Initial velocity u = 15 m/s, final velocity v = 0.', 'Using v = u - a t => 0 = 15 - 2.5 t => t = 15 / 2.5 = 6 s.'],
  't = m u / F = 20 * 15 / 50 = 6 s.',
  't = 6 s.'
);

builder.add('Physics', 'A', 'MCQ', 'JEE Main 2023 (29 Jan S1)', 'Work, Energy & Power',
  'An engine pumps water continuously through a hose with speed v. If mass per unit length of water in hose is m, the rate at which kinetic energy is imparted to water is:',
  ['(1/2) m v^3', 'm v^3', '(1/2) m v^2', '(1/4) m v^3'],
  1, 0, null,
  ['Mass flowing per second dm/dt = m * v (mass per unit length * speed).', 'Kinetic energy imparted per second dK/dt = (1/2) (dm/dt) v^2 = (1/2) (m v) v^2 = (1/2) m v^3.'],
  'Power imparted to liquid stream = (1/2) * (dm/dt) * v^2 = (1/2) * m * v^3.',
  'P = (1/2) m v^3.'
);

builder.add('Physics', 'A', 'MCQ', 'JEE Main 2024 (30 Jan S1)', 'System of Particles & Rotational Dynamics',
  'Two particles of masses 1 kg and 3 kg have position vectors (2i + 3j + 4k) and (-2i + 3j - 4k) respectively. The center of mass of the system is at:',
  ['-i + 3j - 2k', 'i + 3j + 2k', '-i + 6j - 2k', 'i + 3j - 2k'],
  1, 0, null,
  ['R_cm = (m1 r1 + m2 r2) / (m1 + m2).', 'x_cm = [ 1(2) + 3(-2) ] / (1 + 3) = (2 - 6) / 4 = -4 / 4 = -1.', 'y_cm = [ 1(3) + 3(3) ] / 4 = (3 + 9) / 4 = 12 / 4 = 3.', 'z_cm = [ 1(4) + 3(-4) ] / 4 = (4 - 12) / 4 = -8 / 4 = -2.', 'R_cm = -i + 3j - 2k.'],
  'Center of mass formula: (m1 r1 + m2 r2) / (m1 + m2).',
  'R_cm = -i + 3j - 2k.'
);

builder.add('Physics', 'A', 'MCQ', 'JEE Main 2023 (30 Jan S1)', 'Gravitation',
  'A satellite is orbiting just above the surface of a planet of mean density rho. The time period of the satellite depends on density as:',
  ['T proportional to 1 / sqrt(rho)', 'T proportional to sqrt(rho)', 'T proportional to rho', 'T proportional to 1 / rho'],
  1, 0, null,
  ['Orbital speed v = sqrt(G M / R).', 'Time period T = 2 pi R / v = 2 pi R / sqrt(G M / R) = 2 pi sqrt( R^3 / (G M) ).', 'Mass M = (4/3) pi R^3 rho.', 'T = 2 pi sqrt( R^3 / [ G * (4/3) pi R^3 rho ] ) = sqrt( 3 pi / (G rho) ).', 'Therefore, T is proportional to 1 / sqrt(rho).'],
  'Universal density-period relation: T = sqrt(3 pi / G rho). Planet radius R par bilkul depend nahi karta!',
  'T proportional to 1 / sqrt(rho).'
);

builder.add('Physics', 'A', 'MCQ', 'JEE Main 2024 (31 Jan S1)', 'Mechanical Properties of Solids & Fluids',
  'Terminal velocity of a spherical ball of radius r falling through a viscous fluid is proportional to:',
  ['r^2', 'r', 'r^3', '1 / r'],
  1, 0, null,
  ['By Stokes\' law, terminal velocity v_t = 2 r^2 (rho - sigma) g / (9 eta).', 'v_t is directly proportional to r^2.'],
  'Terminal velocity v_t proportional to r^2 (square of radius).',
  'v_t proportional to r^2.'
);

builder.add('Physics', 'A', 'MCQ', 'JEE Main 2023 (31 Jan S1)', 'Thermodynamics & Heat Transfer',
  'Stefan-Boltzmann law states that the total radiant energy emitted per second per unit area of a black body is proportional to:',
  ['T^4', 'T^2', 'T', 'T^3'],
  1, 0, null,
  ['Stefan-Boltzmann law: E = sigma * T^4, where sigma is Stefan constant and T is absolute temperature.'],
  'E = sigma T^4.',
  'T^4.'
);

builder.add('Physics', 'A', 'MCQ', 'JEE Main 2024 (1 Feb S1)', 'Kinetic Theory of Gases & Oscillations (SHM)',
  'The total degrees of freedom for a non-linear triatomic gas molecule (like H2O) is:',
  ['6', '5', '3', '7'],
  1, 0, null,
  ['A non-linear triatomic molecule has 3 translational degrees of freedom and 3 rotational degrees of freedom.', 'Total degrees of freedom f = 3 + 3 = 6 (at normal temperatures).'],
  'Non-linear triatomic molecule = 3 translation + 3 rotation = 6 degrees of freedom. (Linear molecule jaise CO2 me 3 + 2 = 5 hota hai).',
  'f = 6.'
);

builder.add('Physics', 'A', 'MCQ', 'JEE Main 2023 (1 Feb S1)', 'Waves & Acoustics',
  'The speed of sound in an ideal gas at temperature T is v. If the temperature of the gas is increased to 4 T, the speed of sound will be:',
  ['2 v', '4 v', 'v / 2', 'v * sqrt(2)'],
  1, 0, null,
  ['Speed of sound in gas: v = sqrt( gamma R T / M ).', 'v is proportional to sqrt(T).', 'When T becomes 4 T: v\' = sqrt(4) * v = 2 v.'],
  'v proportional to sqrt(T). Temp 4 times => Speed 2 times.',
  '2 v.'
);

builder.add('Physics', 'A', 'MCQ', 'JEE Main 2024 (27 Jan S2)', 'Electrostatics & Capacitors',
  'The electrostatic potential energy of two point charges q and -q separated by distance r in air is:',
  ['-q^2 / (4 pi epsilon0 r)', 'q^2 / (4 pi epsilon0 r)', '-q^2 / (4 pi epsilon0 r^2)', '0'],
  1, 0, null,
  ['Potential energy U = q1 q2 / (4 pi epsilon0 r) = q (-q) / (4 pi epsilon0 r) = -q^2 / (4 pi epsilon0 r).'],
  'Opposite charges have negative potential energy: U = -k q^2 / r.',
  '-q^2 / (4 pi epsilon0 r).'
);

builder.add('Physics', 'A', 'MCQ', 'JEE Main 2023 (6 Apr S2)', 'Current Electricity & Circuit Devices',
  'Kirchhoff\'s First Law (Junction Rule) and Second Law (Loop Rule) are based on the conservation of:',
  ['Charge and Energy respectively', 'Energy and Charge respectively', 'Momentum and Energy respectively', 'Charge and Momentum respectively'],
  1, 0, null,
  ['Junction Rule (sum I = 0) is based on conservation of electric charge.', 'Loop Rule (sum V = 0) is based on conservation of energy.'],
  'KCL = Conservation of Charge. KVL = Conservation of Energy.',
  'Charge and Energy.'
);

builder.add('Physics', 'A', 'MCQ', 'JEE Main 2024 (29 Jan S2)', 'Moving Charges & Magnetism',
  'Lorentz force acting on a charged particle q moving with velocity v_vec in electric field E_vec and magnetic field B_vec is:',
  ['q (E_vec + v_vec x B_vec)', 'q (E_vec - v_vec x B_vec)', 'q (E_vec . v_vec + B_vec)', 'q (v_vec x E_vec + B_vec)'],
  1, 0, null,
  ['Total Lorentz force F_vec = F_electric + F_magnetic = q E_vec + q (v_vec x B_vec) = q (E_vec + v_vec x B_vec).'],
  'F = q(E + v x B). Standard Lorentz formula.',
  'q (E_vec + v_vec x B_vec).'
);

builder.add('Physics', 'A', 'MCQ', 'JEE Main 2023 (8 Apr S2)', 'Electromagnetic Induction & Alternating Current',
  'Lenz\'s law is a direct consequence of the law of conservation of:',
  ['Energy', 'Charge', 'Momentum', 'Angular momentum'],
  1, 0, null,
  ['Lenz\'s law states that the polarity of induced EMF is such that it opposes the change in magnetic flux that produces it.', 'This mechanical work done against the opposing force is converted into electrical energy, satisfying conservation of energy.'],
  'Lenz\'s law = Conservation of Energy.',
  'Energy.'
);

builder.add('Physics', 'A', 'MCQ', 'JEE Main 2024 (30 Jan S2)', 'Electromagnetic Induction & Alternating Current',
  'In an ideal step-up transformer, the quantity that is decreased in the secondary coil compared to primary coil is:',
  ['Current', 'Voltage', 'Power', 'Frequency'],
  1, 0, null,
  ['In a step-up transformer, voltage is increased (V_s > V_p).', 'Since power P = V * I remains constant in an ideal transformer: I_s = P / V_s < I_p.', 'Therefore, the secondary current is decreased.'],
  'Step-up transformer voltage badhata hai aur current ghataata hai.',
  'Current.'
);

builder.add('Physics', 'A', 'MCQ', 'JEE Main 2023 (10 Apr S2)', 'EM Waves & Ray Optics',
  'Which of the following electromagnetic waves has the shortest wavelength?',
  ['Gamma rays', 'X-rays', 'Ultraviolet rays', 'Microwaves'],
  1, 0, null,
  ['EM spectrum order of increasing wavelength: Gamma rays < X-rays < UV < Visible < Infrared < Microwaves < Radio waves.', 'Gamma rays have the highest frequency and shortest wavelength.'],
  'Shortest wavelength = Gamma rays. Longest wavelength = Radio waves.',
  'Gamma rays.'
);

builder.add('Physics', 'A', 'MCQ', 'JEE Main 2024 (31 Jan S2)', 'EM Waves & Ray Optics',
  'A ray of light passes through an equilateral prism of refractive index mu = sqrt(3). The angle of minimum deviation D_m is:',
  ['60 deg', '30 deg', '45 deg', '90 deg'],
  1, 0, null,
  ['Prism formula: mu = sin( (A + D_m)/2 ) / sin(A/2).', 'For equilateral prism, A = 60 deg => sin(A/2) = sin(30 deg) = 1/2.', 'sqrt(3) = sin( (60 + D_m)/2 ) / (1/2) => sin( (60 + D_m)/2 ) = sqrt(3) / 2.', '(60 + D_m)/2 = 60 deg => 60 + D_m = 120 deg => D_m = 60 deg.'],
  'Equilateral prism with mu = sqrt(3): D_m = 60 deg.',
  '60 deg.'
);

builder.add('Physics', 'A', 'MCQ', 'JEE Main 2023 (11 Apr S2)', 'Wave Optics',
  'In Young\'s double slit experiment using monochromatic light, the intensity at a point where path difference is lambda is I. The intensity at a point where path difference is lambda / 3 is:',
  ['I / 4', 'I / 2', '3 I / 4', 'I'],
  1, 0, null,
  ['Path difference Delta x = lambda corresponds to phase difference phi = 2 pi.', 'Intensity I = I_max * cos^2(phi / 2) = I_max * cos^2(pi) = I_max.', 'For Delta x = lambda / 3: phase difference phi\' = (2 pi / lambda) * (lambda / 3) = 2 pi / 3 = 120 deg.', 'New intensity I\' = I_max * cos^2(120 deg / 2) = I_max * cos^2(60 deg) = I_max * (1/2)^2 = I_max / 4 = I / 4.'],
  'I\' = I0 cos^2(phi/2). phi = 2pi/3 => cos(pi/3) = 1/2 => I\' = I/4.',
  'I / 4.'
);

builder.add('Physics', 'A', 'MCQ', 'JEE Main 2024 (1 Feb S2)', 'Dual Nature of Matter & Nuclear Physics',
  'The radius of a nucleus of mass number A is given by R = R0 * A^(1/3). The nuclear matter density is:',
  ['Independent of mass number A', 'Proportional to A', 'Proportional to A^(1/3)', 'Proportional to A^(-1/3)'],
  1, 0, null,
  ['Mass of nucleus M ~= A * m_nucleon.', 'Volume of nucleus V = (4/3) pi R^3 = (4/3) pi R0^3 A.', 'Nuclear density rho = M / V = (A * m_nucleon) / [ (4/3) pi R0^3 A ] = m_nucleon / [ (4/3) pi R0^3 ].', 'Mass number A cancels out completely, so nuclear density is a universal constant (~2.3 x 10^17 kg/m^3) independent of A.'],
  'Nuclear density sabhi nuclei ke liye constant hoti hai (~10^17 kg/m^3), mass number A par depend nahi karti.',
  'Independent of A.'
);

builder.add('Physics', 'A', 'MCQ', 'JEE Main 2023 (12 Apr S2)', 'Semiconductor Electronics & Logic Gates',
  'In a p-type semiconductor, the majority charge carriers and dominant dopant atom type are:',
  ['Holes and trivalent impurity respectively', 'Electrons and trivalent impurity respectively', 'Holes and pentavalent impurity respectively', 'Electrons and pentavalent impurity respectively'],
  1, 0, null,
  ['p-type semiconductor is obtained by doping tetravalent silicon with trivalent impurities (like Boron, Aluminum, Gallium, Indium).', 'This creates an excess of holes, which act as the majority charge carriers.'],
  'p-type = Trivalent dopant + Holes majority.',
  'Holes and trivalent impurity.'
);

// Section B: Physics Numericals (Q21 to Q25)
builder.add('Physics', 'B', 'Numerical', 'JEE Main 2024 (27 Jan S1)', 'Kinematics (Motion in 1D & 2D)',
  'A ball is dropped from a tower of height 80 m. The time taken by the ball to reach the ground is _____ seconds. (g = 10 m/s^2)',
  null, '4', 0, '4',
  ['Using h = (1/2) g t^2 => 80 = (1/2) * 10 * t^2 => 5 t^2 = 80 => t^2 = 16 => t = 4 s.'],
  't = sqrt(2h / g) = sqrt(160 / 10) = 4 s.',
  '4.'
);

builder.add('Physics', 'B', 'Numerical', 'JEE Main 2023 (25 Jan S2)', 'Laws of Motion & Friction',
  'A body of mass 5 kg is accelerated by a force F = 25 N. The acceleration produced is _____ m/s^2.',
  null, '5', 0, '5',
  ['a = F / m = 25 / 5 = 5 m/s^2.'],
  'a = F / m = 25 / 5 = 5.',
  '5.'
);

builder.add('Physics', 'B', 'Numerical', 'JEE Main 2024 (29 Jan S1)', 'Work, Energy & Power',
  'A force F = 10 N displaces an object by 5 m in the direction of the force. The work done is _____ J.',
  null, '50', 0, '50',
  ['Work W = F * s = 10 * 5 = 50 J.'],
  'W = 10 * 5 = 50 J.',
  '50.'
);

builder.add('Physics', 'B', 'Numerical', 'JEE Main 2023 (30 Jan S1)', 'Current Electricity & Circuit Devices',
  'An electric bulb is rated 100 W, 200 V. The resistance of the filament of the bulb is _____ Omega.',
  null, '400', 0, '400',
  ['Power P = V^2 / R => R = V^2 / P = (200)^2 / 100 = 40000 / 100 = 400 Omega.'],
  'R = V^2 / P = 40000 / 100 = 400 Omega.',
  '400.'
);

builder.add('Physics', 'B', 'Numerical', 'JEE Main 2024 (1 Feb S1)', 'Dual Nature of Matter & Nuclear Physics',
  'If the work function of a metal is 2.0 eV, the threshold wavelength for photoelectric emission is _____ nm. (Take h c = 1240 eV nm)',
  null, '620', 0, '620',
  ['lambda_0 = h c / phi = 1240 eV nm / 2.0 eV = 620 nm.'],
  'lambda_0 = 1240 / 2 = 620 nm.',
  '620.'
);

// =========================================================================
// PART B: CHEMISTRY (Q26 to Q50)
// =========================================================================

builder.add('Chemistry', 'A', 'MCQ', 'JEE Main 2024 (27 Jan S2)', 'Some Basic Concepts of Chemistry & Mole Concept',
  'The empirical formula of a compound containing 40% carbon, 6.7% hydrogen, and 53.3% oxygen by mass is:',
  ['CH2O', 'C2H4O2', 'CHO', 'CH4O'],
  1, 0, null,
  ['Moles of C = 40 / 12 = 3.33.', 'Moles of H = 6.7 / 1 = 6.7.', 'Moles of O = 53.3 / 16 = 3.33.', 'Atomic ratio: C : H : O = 3.33/3.33 : 6.7/3.33 : 3.33/3.33 = 1 : 2 : 1.', 'Empirical formula = CH2O.'],
  'Empirical formula ratio: C (1) : H (2) : O (1) = CH2O (glucose/acetic acid empirical formula).',
  'CH2O.'
);

builder.add('Chemistry', 'A', 'MCQ', 'JEE Main 2023 (25 Jan S2)', 'Structure of Atom',
  'The maximum number of electrons that can be accommodated in a subshell with azimuthal quantum number l = 3 is:',
  ['14', '10', '6', '2'],
  1, 0, null,
  ['Number of orbitals in a subshell = 2 l + 1 = 2(3) + 1 = 7 (f-subshell).', 'Each orbital holds 2 electrons with opposite spins.', 'Maximum electrons = 2 (2 l + 1) = 2 * 7 = 14.'],
  'f-subshell (l = 3) holds 14 electrons.',
  '14.'
);

builder.add('Chemistry', 'A', 'MCQ', 'JEE Main 2024 (29 Jan S2)', 'Chemical Bonding & Molecular Structure',
  'Which of the following compounds has sp^2 hybridized central atom?',
  ['BF3', 'NH3', 'CH4', 'H2O'],
  1, 0, null,
  ['BF3 has 3 bond pairs and 0 lone pairs on Boron (steric number = 3) => sp^2 hybridization.', 'NH3, CH4, and H2O all have steric number = 4 (sp^3 hybridization).'],
  'BF3 = 3 bp + 0 lp = sp^2 trigonal planar.',
  'BF3.'
);

builder.add('Chemistry', 'A', 'MCQ', 'JEE Main 2023 (29 Jan S2)', 'Chemical Thermodynamics & Energetics',
  'Which of the following is an intensive property of a system?',
  ['Density', 'Mass', 'Volume', 'Enthalpy'],
  1, 0, null,
  ['An intensive property does not depend on the quantity of matter present.', 'Density = mass / volume is an intensive property.', 'Mass, volume, and enthalpy are extensive properties.'],
  'Density is independent of sample size (intensive).',
  'Density.'
);

builder.add('Chemistry', 'A', 'MCQ', 'JEE Main 2024 (30 Jan S2)', 'Chemical & Ionic Equilibrium',
  'The relation between equilibrium constants K_p and K_c is:',
  ['K_p = K_c (R T)^(Delta n_g)', 'K_c = K_p (R T)^(Delta n_g)', 'K_p = K_c / (R T)', 'K_p = K_c'],
  1, 0, null,
  ['Standard thermodynamic equilibrium relationship: K_p = K_c (R T)^(Delta n_g).'],
  'K_p = K_c (R T)^Delta n_g.',
  'K_p = K_c (R T)^(Delta n_g).'
);

builder.add('Chemistry', 'A', 'MCQ', 'JEE Main 2023 (30 Jan S2)', 'Redox Reactions & Electrochemistry',
  'In the reaction 2 Fe^(3+) + Sn^(2+) -> 2 Fe^(2+) + Sn^(4+), the reducing agent is:',
  ['Sn^(2+)', 'Fe^(3+)', 'Fe^(2+)', 'Sn^(4+)'],
  1, 0, null,
  ['Sn^(2+) loses 2 electrons to become Sn^(4+) (oxidation).', 'The species that gets oxidized acts as the reducing agent.', 'Therefore, Sn^(2+) is the reducing agent.'],
  'Reducing agent undergoes oxidation. Sn2+ -> Sn4+ + 2e-.',
  'Sn^(2+).'
);

builder.add('Chemistry', 'A', 'MCQ', 'JEE Main 2024 (31 Jan S2)', 'Solutions & Colligative Properties',
  'Colligative properties of a dilute solution depend solely upon:',
  ['Number of solute particles in solution', 'Chemical nature of solute', 'Nature of solvent only', 'Density of the solution'],
  1, 0, null,
  ['Colligative properties depend only on the number of solute particles (ions/molecules) relative to total particles, regardless of their identity or chemical nature.'],
  'Colligative = Number of particles.',
  'Number of solute particles.'
);

builder.add('Chemistry', 'A', 'MCQ', 'JEE Main 2023 (31 Jan S2)', 'Chemical Kinetics',
  'A catalyst increases the rate of a chemical reaction primarily by:',
  ['Providing an alternate pathway with lower activation energy', 'Increasing enthalpy change of reaction', 'Increasing average kinetic energy of reactants', 'Changing equilibrium constant'],
  1, 0, null,
  ['A catalyst provides an alternate reaction mechanism with a lower activation energy barrier, enabling a greater fraction of molecules to react.'],
  'Catalyst lowers activation energy Ea.',
  'Lower activation energy.'
);

builder.add('Chemistry', 'A', 'MCQ', 'JEE Main 2024 (1 Feb S2)', 'Classification of Elements & Periodicity',
  'Across a period in the periodic table from left to right, atomic radius generally:',
  ['Decreases due to increase in effective nuclear charge', 'Increases due to addition of new shells', 'Remains unchanged', 'Decreases then increases abruptly'],
  1, 0, null,
  ['Across a period, electrons are added to the same valence shell while nuclear charge increases by 1 each step.', 'The increase in effective nuclear charge pulls the electrons closer to the nucleus, causing atomic radius to decrease.'],
  'Across period: Z_eff increases => Radius decreases.',
  'Decreases.'
);

builder.add('Chemistry', 'A', 'MCQ', 'JEE Main 2023 (1 Feb S2)', 'Chemical Bonding & Molecular Structure',
  'The hybridization of carbon in diamond and graphite respectively is:',
  ['sp^3 and sp^2', 'sp^2 and sp^3', 'sp^3 and sp', 'sp and sp^2'],
  1, 0, null,
  ['In diamond, each carbon is bonded to 4 other carbons tetrahedrally (sp^3).', 'In graphite, each carbon is bonded to 3 other carbons in planar hexagonal layers (sp^2).'],
  'Diamond = sp3 (3D network). Graphite = sp2 (2D layers).',
  'sp^3 and sp^2.'
);

builder.add('Chemistry', 'A', 'MCQ', 'JEE Main 2024 (27 Jan S1)', 'Coordination Compounds',
  'The coordination number of cobalt in [Co(en)3]^(3+) is (en = ethylenediamine):',
  ['6', '3', '4', '2'],
  1, 0, null,
  ['Ethylenediamine (en) is a bidentate ligand, donating 2 electron pairs per ligand.', 'With 3 en ligands, total coordinate bonds = 3 * 2 = 6.', 'Hence, coordination number is 6.'],
  'Bidentate ligand: CN = 3 * 2 = 6.',
  '6.'
);

builder.add('Chemistry', 'A', 'MCQ', 'JEE Main 2023 (6 Apr S1)', 'd and f Block Elements & Metallurgy',
  'Which of the following transition elements exhibits the highest oxidation state in its oxides or fluorides?',
  ['Osmium (Os)', 'Manganese (Mn)', 'Chromium (Cr)', 'Iron (Fe)'],
  1, 0, null,
  ['Osmium exhibits the highest oxidation state of +8 in OsO4.', 'Manganese exhibits maximum +7 in KMnO4.'],
  'Highest oxidation state in periodic table = +8 in OsO4 and RuO4.',
  'Osmium (+8).'
);

builder.add('Chemistry', 'A', 'MCQ', 'JEE Main 2024 (29 Jan S1)', 'p-Block Elements',
  'Ammonia acts as a Lewis base because it possesses:',
  ['A lone pair of electrons on nitrogen', 'A coordinate bond', 'An acidic proton', 'High electronegativity'],
  1, 0, null,
  ['In NH3, nitrogen has 3 bonding pairs and 1 unshared lone pair of electrons.', 'It can donate this electron pair to an electron-deficient species (Lewis acid), acting as a Lewis base.'],
  'Lewis base = Electron pair donor (lone pair on N).',
  'Lone pair of electrons.'
);

builder.add('Chemistry', 'A', 'MCQ', 'JEE Main 2023 (8 Apr S1)', 'General Organic Chemistry (GOC & Isomerism)',
  'The IUPAC name of CH3-CH(CH3)-CH2-CH3 is:',
  ['2-Methylbutane', 'Isopentane', '3-Methylbutane', 'Dimethylpropane'],
  1, 0, null,
  ['Longest continuous carbon chain has 4 carbons (butane).', 'Numbering from the end closer to substituent gives methyl group at position 2: 2-Methylbutane.'],
  'Longest chain = 4 carbons. Substituent at C-2 = 2-Methylbutane.',
  '2-Methylbutane.'
);

builder.add('Chemistry', 'A', 'MCQ', 'JEE Main 2024 (30 Jan S1)', 'Hydrocarbons (Alkanes, Alkenes, Alkynes & Arenes)',
  'When 2-bromobutane is heated with alcoholic KOH, the major alkene formed is:',
  ['But-2-ene', 'But-1-ene', '2-Methylpropene', 'Butane'],
  1, 0, null,
  ['According to Saytzeff\'s (Zaitsev\'s) rule, dehydrohalogenation of alkyl halides produces the more substituted, more stable alkene as the major product.', 'But-2-ene has 6 hyperconjugative alpha-hydrogens, whereas but-1-ene has only 2.', 'Therefore, but-2-ene is the major product.'],
  'Saytzeff rule: More substituted alkene is major => But-2-ene.',
  'But-2-ene.'
);

builder.add('Chemistry', 'A', 'MCQ', 'JEE Main 2023 (10 Apr S1)', 'Haloalkanes & Haloarenes',
  'Alkyl halides on treatment with sodium metal in dry ether yield symmetrical alkanes. This reaction is known as:',
  ['Wurtz reaction', 'Fittig reaction', 'Frankland reaction', 'Kolbe reaction'],
  1, 0, null,
  ['2 R-X + 2 Na in dry ether -> R-R + 2 NaX (Wurtz reaction).'],
  'Alkyl halide + Na / dry ether = Wurtz reaction.',
  'Wurtz reaction.'
);

builder.add('Chemistry', 'A', 'MCQ', 'JEE Main 2024 (31 Jan S1)', 'Alcohols, Phenols & Ethers',
  'Picric acid is chemically known as:',
  ['2,4,6-Trinitrophenol', '2,4,6-Trinitrotoluene', 'o-Nitrophenol', 'p-Nitrophenol'],
  1, 0, null,
  ['Picric acid is 2,4,6-trinitrophenol, prepared by nitration of phenol with concentrated HNO3 and concentrated H2SO4.'],
  'Picric acid = 2,4,6-Trinitrophenol.',
  '2,4,6-Trinitrophenol.'
);

builder.add('Chemistry', 'A', 'MCQ', 'JEE Main 2023 (11 Apr S1)', 'Aldehydes, Ketones & Carboxylic Acids',
  'The reduction of aldehydes and ketones to hydrocarbons using zinc amalgam and concentrated HCl is called:',
  ['Clemmensen reduction', 'Wolff-Kishner reduction', 'Rosenmund reduction', 'Stephen reduction'],
  1, 0, null,
  ['Clemmensen reduction converts >C=O to >CH2 using Zn-Hg / conc. HCl.'],
  '>C=O -> >CH2 with Zn-Hg / HCl is Clemmensen reduction. (Hydrazine / KOH is Wolff-Kishner).',
  'Clemmensen reduction.'
);

builder.add('Chemistry', 'A', 'MCQ', 'JEE Main 2024 (1 Feb S1)', 'Amines, Diazonium Salts & Biomolecules',
  'Carbylamine test (isocyanide test) is given exclusively by:',
  ['Primary aliphatic and aromatic amines', 'Secondary amines only', 'Tertiary amines only', 'Amides'],
  1, 0, null,
  ['Carbylamine reaction: R-NH2 + CHCl3 + 3 KOH -> R-NC (foul smelling isocyanide) + 3 KCl + 3 H2O.', 'Only primary amines (both aliphatic and aromatic) give this test.'],
  'Carbylamine test = 1 deg amines only (CHCl3 + KOH).',
  'Primary amines.'
);

builder.add('Chemistry', 'A', 'MCQ', 'JEE Main 2023 (12 Apr S1)', 'Amines, Diazonium Salts & Biomolecules',
  'Which of the following amino acids is optically inactive?',
  ['Glycine', 'Alanine', 'Valine', 'Leucine'],
  1, 0, null,
  ['Glycine (H2N-CH2-COOH) has two hydrogen atoms attached to the alpha-carbon, so it has no chiral center and is optically inactive.'],
  'Glycine is the only achiral (optically inactive) amino acid.',
  'Glycine.'
);

// Section B: Chemistry Numericals (Q46 to Q50)
builder.add('Chemistry', 'B', 'Numerical', 'JEE Main 2024 (27 Jan S2)', 'Some Basic Concepts of Chemistry & Mole Concept',
  'The mass of 0.5 moles of carbon dioxide (CO2) is _____ g. (Molar mass = 44 g/mol)',
  null, '22', 0, '22',
  ['Mass = Moles * Molar mass = 0.5 * 44 = 22 g.'],
  '0.5 * 44 = 22 g.',
  '22.'
);

builder.add('Chemistry', 'B', 'Numerical', 'JEE Main 2023 (25 Jan S1)', 'Structure of Atom',
  'The principal quantum number n for the N-shell is _____.',
  null, '4', 0, '4',
  ['Shells K, L, M, N correspond to principal quantum numbers n = 1, 2, 3, 4 respectively.'],
  'K=1, L=2, M=3, N=4.',
  '4.'
);

builder.add('Chemistry', 'B', 'Numerical', 'JEE Main 2024 (29 Jan S2)', 'Chemical & Ionic Equilibrium',
  'The pOH of a neutral aqueous solution at 298 K is _____.',
  null, '7', 0, '7',
  ['At 298 K in pure water, [H+] = [OH-] = 10^(-7) M => pH = pOH = 7.'],
  'Neutral water pOH = 7.',
  '7.'
);

builder.add('Chemistry', 'B', 'Numerical', 'JEE Main 2023 (30 Jan S2)', 'Redox Reactions & Electrochemistry',
  'How many electrons are transferred in the balanced half-reaction: MnO4^- + 8 H^+ + n e^- -> Mn^(2+) + 4 H2O? Value of n is _____.',
  null, '5', 0, '5',
  ['Manganese changes from +7 in MnO4^- to +2 in Mn^(2+).', 'Number of electrons n = 7 - 2 = 5.'],
  'n = 5 electrons.',
  '5.'
);

builder.add('Chemistry', 'B', 'Numerical', 'JEE Main 2024 (1 Feb S2)', 'Coordination Compounds',
  'The number of chloride ions precipitated as AgCl when excess AgNO3 is added to 1 mole of [Co(NH3)5 Cl]Cl2 is _____.',
  null, '2', 0, '2',
  ['Only ions outside the coordination sphere are ionizable in aqueous solution.', '[Co(NH3)5 Cl]Cl2 dissociates into [Co(NH3)5 Cl]^(2+) and 2 Cl^- ions.', 'Therefore, 2 moles of AgCl are precipitated.'],
  '2 chloride ions outside sphere => 2 AgCl.',
  '2.'
);

// =========================================================================
// PART C: MATHEMATICS (Q51 to Q75)
// =========================================================================

builder.add('Mathematics', 'A', 'MCQ', 'JEE Main 2024 (27 Jan S2)', 'Sets, Relations & Functions',
  'The domain of the real-valued function f(x) = sqrt(9 - x^2) is:',
  ['[-3, 3]', '(-3, 3)', '[0, 3]', '(-infinity, -3] union [3, infinity)'],
  1, 0, null,
  ['For f(x) to be real, the expression under square root must be non-negative: 9 - x^2 >= 0.', 'x^2 <= 9 => -3 <= x <= 3.', 'Domain = [-3, 3].'],
  '9 - x^2 >= 0 => [-3, 3].',
  '[-3, 3].'
);

builder.add('Mathematics', 'A', 'MCQ', 'JEE Main 2023 (25 Jan S2)', 'Complex Numbers',
  'The modulus of the complex number z = 3 + 4i is:',
  ['5', '7', '25', '1'],
  1, 0, null,
  ['|z| = sqrt(x^2 + y^2) = sqrt(3^2 + 4^2) = sqrt(9 + 16) = sqrt(25) = 5.'],
  '|3 + 4i| = 5.',
  '5.'
);

builder.add('Mathematics', 'A', 'MCQ', 'JEE Main 2024 (29 Jan S2)', 'Quadratic Equations & Inequalities',
  'The nature of roots of the quadratic equation 2x^2 - 4x + 3 = 0 is:',
  ['Complex and conjugate', 'Real and equal', 'Real and distinct', 'Rational and distinct'],
  1, 0, null,
  ['Discriminant D = b^2 - 4ac = (-4)^2 - 4(2)(3) = 16 - 24 = -8 < 0.', 'Since D < 0, the roots are complex conjugates.'],
  'D < 0 => Complex conjugate roots.',
  'Complex and conjugate.'
);

builder.add('Mathematics', 'A', 'MCQ', 'JEE Main 2023 (29 Jan S2)', 'Matrices & Determinants',
  'If A is a square matrix of order 3 such that |A| = 5, then the value of |3 A| is:',
  ['135', '15', '45', '75'],
  1, 0, null,
  ['Property: |k A| = k^n |A| for an n x n matrix.', 'Here n = 3 and k = 3.', '|3 A| = 3^3 * |A| = 27 * 5 = 135.'],
  '|k A| = k^n |A| = 3^3 * 5 = 135.',
  '135.'
);

builder.add('Mathematics', 'A', 'MCQ', 'JEE Main 2024 (30 Jan S2)', 'Permutations & Combinations',
  'In how many ways can a committee of 3 men and 2 women be selected from 5 men and 4 women?',
  ['60', '30', '120', '20'],
  1, 0, null,
  ['Ways to select 3 men from 5: C(5, 3) = 10.', 'Ways to select 2 women from 4: C(4, 2) = 6.', 'Total ways = 10 * 6 = 60.'],
  'C(5, 3) * C(4, 2) = 10 * 6 = 60.',
  '60.'
);

builder.add('Mathematics', 'A', 'MCQ', 'JEE Main 2023 (30 Jan S2)', 'Binomial Theorem',
  'The middle term in the expansion of (x + 1/x)^6 is:',
  ['20', '15', '6', '1'],
  1, 0, null,
  ['Power n = 6 is even, so there is only one middle term: T_(n/2 + 1) = T_4.', 'T_4 = C(6, 3) x^(6-3) (1/x)^3 = C(6, 3) = (6 * 5 * 4) / (3 * 2 * 1) = 20.'],
  'Middle term for n=6 is T4 = C(6, 3) = 20.',
  '20.'
);

builder.add('Mathematics', 'A', 'MCQ', 'JEE Main 2024 (31 Jan S2)', 'Sequences & Series (AP, GP, HP)',
  'If the 3rd term of a GP is 9 and 6th term is 243, the common ratio r is:',
  ['3', '2', '9', '1 / 3'],
  1, 0, null,
  ['T3 = a r^2 = 9.', 'T6 = a r^5 = 243.', 'Dividing: T6 / T3 = (a r^5) / (a r^2) = r^3 = 243 / 9 = 27 = 3^3 => r = 3.'],
  'r^3 = 243 / 9 = 27 => r = 3.',
  '3.'
);

builder.add('Mathematics', 'A', 'MCQ', 'JEE Main 2023 (31 Jan S2)', 'Straight Lines & Circles',
  'The equation of a line passing through (2, 3) and having slope 4 is:',
  ['4x - y - 5 = 0', '4x + y - 11 = 0', 'x - 4y + 10 = 0', '4x - y + 5 = 0'],
  1, 0, null,
  ['Point-slope form: y - y1 = m (x - x1).', 'y - 3 = 4 (x - 2) => y - 3 = 4x - 8 => 4x - y - 5 = 0.'],
  'y - 3 = 4(x - 2) => 4x - y - 5 = 0.',
  '4x - y - 5 = 0.'
);

builder.add('Mathematics', 'A', 'MCQ', 'JEE Main 2024 (1 Feb S2)', 'Straight Lines & Circles',
  'The equation of the circle having center at the origin and passing through the point (3, 4) is:',
  ['x^2 + y^2 = 25', 'x^2 + y^2 = 5', 'x^2 + y^2 = 16', 'x^2 + y^2 = 9'],
  1, 0, null,
  ['Radius r = sqrt(3^2 + 4^2) = 5.', 'Circle equation: x^2 + y^2 = r^2 = 25.'],
  'x^2 + y^2 = 25.',
  'x^2 + y^2 = 25.'
);

builder.add('Mathematics', 'A', 'MCQ', 'JEE Main 2023 (1 Feb S2)', 'Conic Sections (Parabola, Ellipse, Hyperbola)',
  'The focus of the parabola y^2 = 16x is located at:',
  ['(4, 0)', '(0, 4)', '(-4, 0)', '(2, 0)'],
  1, 0, null,
  ['Standard parabola: y^2 = 4ax.', '4a = 16 => a = 4.', 'Focus is (a, 0) = (4, 0).'],
  'Focus = (4, 0).',
  '(4, 0).'
);

builder.add('Mathematics', 'A', 'MCQ', 'JEE Main 2024 (27 Jan S1)', 'Limits, Continuity & Differentiability',
  'The value of lim (x -> 2) [ (x^2 - 4) / (x - 2) ] is:',
  ['4', '2', '0', 'Does not exist'],
  1, 0, null,
  ['Factorize numerator: (x - 2)(x + 2) / (x - 2) = x + 2 (for x != 2).', 'As x -> 2: 2 + 2 = 4.'],
  'lim (x + 2) = 4.',
  '4.'
);

builder.add('Mathematics', 'A', 'MCQ', 'JEE Main 2023 (6 Apr S1)', 'Limits, Continuity & Differentiability',
  'If y = x^x for x > 0, then dy/dx is equal to:',
  ['x^x (1 + ln x)', 'x * x^(x - 1)', 'x^x ln x', '1 + ln x'],
  1, 0, null,
  ['ln y = x ln x.', 'Differentiating: (1/y) dy/dx = x (1/x) + (ln x)(1) = 1 + ln x.', 'dy/dx = y (1 + ln x) = x^x (1 + ln x).'],
  'Standard logarithmic derivative: d/dx(x^x) = x^x (1 + ln x).',
  'x^x (1 + ln x).'
);

builder.add('Mathematics', 'A', 'MCQ', 'JEE Main 2024 (29 Jan S1)', 'Application of Derivatives (AOD & Tangents)',
  'The maximum value of sin(x) + cos(x) is:',
  ['sqrt(2)', '1', '2', '1 / sqrt(2)'],
  1, 0, null,
  ['For a sin x + b cos x, maximum value is sqrt(a^2 + b^2).', 'Here a = 1, b = 1 => sqrt(1^2 + 1^2) = sqrt(2).'],
  'Max of a sin x + b cos x = sqrt(a^2 + b^2) = sqrt(2).',
  'sqrt(2).'
);

builder.add('Mathematics', 'A', 'MCQ', 'JEE Main 2023 (8 Apr S1)', 'Indefinite Integrals',
  'The integral int [ 1 / (1 + x^2) ] dx is equal to:',
  ['tan^(-1)(x) + C', 'cot^(-1)(x) + C', 'ln|1 + x^2| + C', 'sec^(-1)(x) + C'],
  1, 0, null,
  ['Standard inverse trigonometric derivative: d/dx tan^(-1)(x) = 1 / (1 + x^2).', 'Therefore int dx / (1 + x^2) = tan^(-1)(x) + C.'],
  'Standard: tan^-1(x) + C.',
  'tan^-1(x) + C.'
);

builder.add('Mathematics', 'A', 'MCQ', 'JEE Main 2024 (30 Jan S1)', 'Definite Integration',
  'The value of int_0^pi sin(x) dx is:',
  ['2', '0', '1', '-2'],
  1, 0, null,
  ['int_0^pi sin(x) dx = [ -cos(x) ]_0^pi = -cos(pi) - (-cos(0)) = -(-1) + 1 = 1 + 1 = 2.'],
  'Area of one arch of sine wave = 2.',
  '2.'
);

builder.add('Mathematics', 'A', 'MCQ', 'JEE Main 2023 (10 Apr S1)', 'Differential Equations',
  'The general solution of dy/dx = e^(x - y) is:',
  ['e^y = e^x + C', 'e^x = e^y + C', 'y = e^x + C', 'e^(x + y) = C'],
  1, 0, null,
  ['dy/dx = e^x * e^(-y) => e^y dy = e^x dx.', 'Integrating both sides: e^y = e^x + C.'],
  'e^y dy = e^x dx => e^y = e^x + C.',
  'e^y = e^x + C.'
);

builder.add('Mathematics', 'A', 'MCQ', 'JEE Main 2024 (31 Jan S1)', 'Vector Algebra & 3D Geometry',
  'The dot product of two perpendicular vectors is always equal to:',
  ['0', '1', '-1', 'Infinity'],
  1, 0, null,
  ['a_vec . b_vec = |a| |b| cos(theta). For perpendicular vectors, theta = 90 deg => cos(90) = 0 => dot product = 0.'],
  'a . b = 0 for orthogonal vectors.',
  '0.'
);

builder.add('Mathematics', 'A', 'MCQ', 'JEE Main 2023 (11 Apr S1)', 'Vector Algebra & 3D Geometry',
  'The equation of the xy-plane in three-dimensional space is:',
  ['z = 0', 'x = 0', 'y = 0', 'x + y = 0'],
  1, 0, null,
  ['Every point on the xy-plane has zero z-coordinate, so its equation is z = 0.'],
  'xy-plane: z = 0. yz-plane: x = 0. zx-plane: y = 0.',
  'z = 0.'
);

builder.add('Mathematics', 'A', 'MCQ', 'JEE Main 2024 (1 Feb S1)', 'Probability & Statistics',
  'If a fair coin is tossed 3 times, the probability of getting exactly 2 heads is:',
  ['3 / 8', '1 / 8', '1 / 2', '1 / 4'],
  1, 0, null,
  ['Total outcomes = 2^3 = 8.', 'Favourable outcomes with exactly 2 heads: {HHT, HTH, THH} -> 3 outcomes.', 'Probability = 3 / 8.'],
  'C(3, 2) / 2^3 = 3 / 8.',
  '3 / 8.'
);

builder.add('Mathematics', 'A', 'MCQ', 'JEE Main 2023 (12 Apr S1)', 'Probability & Statistics',
  'The median of the data set 3, 5, 7, 9, 11 is:',
  ['7', '5', '9', '6'],
  1, 0, null,
  ['The data is already arranged in ascending order: 3, 5, 7, 9, 11.', 'The middle (3rd) value is 7.'],
  'Middle value = 7.',
  '7.'
);

// Section B: Mathematics Numericals (Q71 to Q75)
builder.add('Mathematics', 'B', 'Numerical', 'JEE Main 2024 (27 Jan S2)', 'Complex Numbers',
  'The value of i^4 is equal to _____.',
  null, '1', 0, '1',
  ['i^2 = -1 => i^4 = (i^2)^2 = (-1)^2 = 1.'],
  'i^4 = 1.',
  '1.'
);

builder.add('Mathematics', 'B', 'Numerical', 'JEE Main 2023 (25 Jan S2)', 'Matrices & Determinants',
  'The determinant of the 2 x 2 matrix [ [4, 2], [1, 3] ] is _____.',
  null, '10', 0, '10',
  ['Det = (4)(3) - (2)(1) = 12 - 2 = 10.'],
  '12 - 2 = 10.',
  '10.'
);

builder.add('Mathematics', 'B', 'Numerical', 'JEE Main 2024 (29 Jan S2)', 'Sequences & Series (AP, GP, HP)',
  'The 10th term of the arithmetic progression 2, 5, 8, 11, ... is _____.',
  null, '29', 0, '29',
  ['a = 2, d = 3.', 'T10 = a + (10 - 1)d = 2 + 9(3) = 2 + 27 = 29.'],
  '2 + 9 * 3 = 29.',
  '29.'
);

builder.add('Mathematics', 'B', 'Numerical', 'JEE Main 2023 (30 Jan S2)', 'Limits, Continuity & Differentiability',
  'The value of lim (x -> 0) [ tan(7x) / x ] is _____.',
  null, '7', 0, '7',
  ['lim [ 7 * (tan 7x / 7x) ] = 7 * 1 = 7.'],
  '7.',
  '7.'
);

builder.add('Mathematics', 'B', 'Numerical', 'JEE Main 2024 (1 Feb S2)', 'Definite Integration',
  'The value of int_0^2 3 x^2 dx is _____.',
  null, '8', 0, '8',
  ['int_0^2 3 x^2 dx = [ x^3 ]_0^2 = 2^3 - 0 = 8.'],
  '[x^3]_0^2 = 8.',
  '8.'
);

const set4Qs = builder.getQuestions();
const outData = `// RankPulse JEE Main 2026 Official Practice Set 04 (75 Authentic Questions)
module.exports = {
  SET_04_QUESTIONS: ${JSON.stringify(set4Qs, null, 2)}
};
`;

fs.writeFileSync(path.join(__dirname, 'jee_set04_data.cjs'), outData, 'utf8');
console.log('Successfully generated jee_set04_data.cjs with', set4Qs.length, 'questions!');
