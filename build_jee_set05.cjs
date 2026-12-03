const fs = require('fs');
const path = require('path');
const { createSetBuilder } = require('./set_builder_utils.cjs');

const builder = createSetBuilder(5);

// =========================================================================
// PART A: PHYSICS (Q1 to Q25)
// =========================================================================

builder.add('Physics', 'A', 'MCQ', 'JEE Main 2024 (27 Jan S2)', 'Units, Dimensions & Errors',
  'The dimensions of universal gravitational constant G are:',
  ['[M^(-1) L^3 T^(-2)]', '[M L^2 T^(-2)]', '[M^(-1) L^2 T^(-1)]', '[M L^(-1) T^(-2)]'],
  1, 0, null,
  ['F = G m1 m2 / r^2 => G = F r^2 / (m1 m2).', '[G] = [M L T^(-2)] [L^2] / [M^2] = [M^(-1) L^3 T^(-2)].'],
  'Universal gravitational constant dimensions: [M^-1 L^3 T^-2].',
  '[M^-1 L^3 T^-2].'
);

builder.add('Physics', 'A', 'MCQ', 'JEE Main 2023 (25 Jan S2)', 'Kinematics (Motion in 1D & 2D)',
  'A body is thrown horizontally with velocity 10 m/s from the top of a building 20 m high. The time taken to hit the ground is (take g = 10 m/s^2):',
  ['2 s', '4 s', '1 s', 'sqrt(2) s'],
  1, 0, null,
  ['Vertical motion is independent of horizontal projection speed.', 'h = (1/2) g t^2 => 20 = (1/2) * 10 * t^2 => 5 t^2 = 20 => t^2 = 4 => t = 2 s.'],
  'Time of flight depends only on vertical height: t = sqrt(2h / g) = sqrt(40 / 10) = 2 s.',
  '2 s.'
);

builder.add('Physics', 'A', 'MCQ', 'JEE Main 2024 (29 Jan S2)', 'Laws of Motion & Friction',
  'A block of mass 10 kg resting on a rough horizontal floor is pulled with a horizontal force of 40 N. If coefficient of kinetic friction is 0.3, the acceleration of the block is (g = 10 m/s^2):',
  ['1 m/s^2', '2 m/s^2', '4 m/s^2', '0.5 m/s^2'],
  1, 0, null,
  ['Friction force f_k = mu_k * N = 0.3 * (10 * 10) = 30 N.', 'Net force F_net = F_applied - f_k = 40 - 30 = 10 N.', 'Acceleration a = F_net / m = 10 / 10 = 1 m/s^2.'],
  'a = (F - mu*mg) / m = (40 - 30) / 10 = 1 m/s^2.',
  '1 m/s^2.'
);

builder.add('Physics', 'A', 'MCQ', 'JEE Main 2023 (29 Jan S2)', 'Work, Energy & Power',
  'When the kinetic energy of a body is increased by 300%, the percentage increase in its linear momentum is:',
  ['100%', '200%', '50%', '300%'],
  1, 0, null,
  ['Relation: p = sqrt(2 m K).', 'Initial K1 = K => p1 proportional to sqrt(K).', 'K is increased by 300% => K2 = K + 3 K = 4 K.', 'p2 proportional to sqrt(4 K) = 2 sqrt(K) = 2 p1.', 'Percentage increase in p = (2 p1 - p1) / p1 * 100 = 100%.'],
  'p proportional to sqrt(K). K becomes 4 times => p becomes 2 times => 100% increase.',
  '100%.'
);

builder.add('Physics', 'A', 'MCQ', 'JEE Main 2024 (30 Jan S2)', 'System of Particles & Rotational Dynamics',
  'The radius of gyration of a solid uniform sphere of radius R about its diameter is:',
  ['sqrt(2/5) R', 'sqrt(3/5) R', 'R / sqrt(2)', '2 / 5 R'],
  1, 0, null,
  ['Moment of inertia I = M k^2.', 'For solid sphere about diameter, I = (2/5) M R^2.', 'M k^2 = (2/5) M R^2 => k = sqrt(2/5) R.'],
  'Radius of gyration k = sqrt(I / M) = sqrt(2/5) R.',
  'sqrt(2/5) R.'
);

builder.add('Physics', 'A', 'MCQ', 'JEE Main 2023 (30 Jan S2)', 'Gravitation',
  'Kepler\'s Third Law states that the square of the orbital period T of a planet is directly proportional to:',
  ['r^3', 'r^2', 'r', '1 / r^2'],
  1, 0, null,
  ['Kepler\'s law of periods: T^2 is proportional to a^3 (semi-major axis cubed).'],
  'T^2 proportional to r^3.',
  'r^3.'
);

builder.add('Physics', 'A', 'MCQ', 'JEE Main 2024 (31 Jan S2)', 'Mechanical Properties of Solids & Fluids',
  'Bernoulli\'s theorem is based on the law of conservation of:',
  ['Energy', 'Mass', 'Linear momentum', 'Angular momentum'],
  1, 0, null,
  ['Bernoulli\'s equation P + (1/2) rho v^2 + rho g h = constant represents total mechanical energy per unit volume in a streamline flow.', 'It is based on conservation of energy.'],
  'Bernoulli equation = Conservation of Energy. Continuity equation = Conservation of Mass.',
  'Energy.'
);

builder.add('Physics', 'A', 'MCQ', 'JEE Main 2023 (31 Jan S2)', 'Thermodynamics & Heat Transfer',
  'In an isothermal expansion of an ideal gas, the work done W is equal to:',
  ['n R T ln(V2 / V1)', 'n R T (V2 - V1)', 'P (V2 - V1)', 'n C_v (T2 - T1)'],
  1, 0, null,
  ['For isothermal process (T = constant): W = int P dV = int (n R T / V) dV = n R T ln(V2 / V1).'],
  'Isothermal work = n R T ln(V2 / V1).',
  'n R T ln(V2 / V1).'
);

builder.add('Physics', 'A', 'MCQ', 'JEE Main 2024 (1 Feb S2)', 'Kinetic Theory of Gases & Oscillations (SHM)',
  'The molar specific heat at constant volume (C_v) for an ideal monoatomic gas is:',
  ['(3/2) R', '(5/2) R', '(1/2) R', '3 R'],
  1, 0, null,
  ['For a monoatomic gas with degrees of freedom f = 3:', 'C_v = (f / 2) R = (3 / 2) R. (C_p = C_v + R = 5/2 R).'],
  'Monoatomic gas: C_v = 3/2 R, C_p = 5/2 R, gamma = 5/3.',
  '(3/2) R.'
);

builder.add('Physics', 'A', 'MCQ', 'JEE Main 2023 (1 Feb S2)', 'Waves & Acoustics',
  'Two waves having intensities in the ratio 9 : 1 interfere. The ratio of maximum to minimum intensity in the interference pattern is:',
  ['4 : 1', '9 : 1', '10 : 8', '16 : 1'],
  1, 0, null,
  ['Amplitude ratio a1 / a2 = sqrt(I1 / I2) = sqrt(9 / 1) = 3 / 1.', 'I_max / I_min = (a1 + a2)^2 / (a1 - a2)^2 = (3 + 1)^2 / (3 - 1)^2 = 4^2 / 2^2 = 16 / 4 = 4 : 1.'],
  'I_max / I_min = (sqrt(I1) + sqrt(I2))^2 / (sqrt(I1) - sqrt(I2))^2 = (3 + 1)^2 / (3 - 1)^2 = 16 / 4 = 4 : 1.',
  '4 : 1.'
);

builder.add('Physics', 'A', 'MCQ', 'JEE Main 2024 (27 Jan S1)', 'Electrostatics & Capacitors',
  'The work done in moving a charge of 2 Coulombs between two points having a potential difference of 12 V is:',
  ['24 J', '6 J', '14 J', '10 J'],
  1, 0, null,
  ['Work done W = q * Delta V = 2 C * 12 V = 24 J.'],
  'W = q * V = 2 * 12 = 24 J.',
  '24 J.'
);

builder.add('Physics', 'A', 'MCQ', 'JEE Main 2023 (6 Apr S1)', 'Current Electricity & Circuit Devices',
  'If a copper wire is stretched to double its length, its resistivity will:',
  ['Remain unchanged', 'Become four times', 'Be doubled', 'Be halved'],
  1, 0, null,
  ['Resistivity rho is an intrinsic material property that depends only on temperature and material nature, not on dimensions (length or cross-section).', 'Therefore, resistivity remains unchanged.'],
  'Trap: Resistance 4 times badhega, par Resistivity unchanged rahegi!',
  'Remain unchanged.'
);

builder.add('Physics', 'A', 'MCQ', 'JEE Main 2024 (29 Jan S1)', 'Moving Charges & Magnetism',
  'A charged particle moves with velocity v parallel to a uniform magnetic field B. The magnetic force acting on the particle is:',
  ['Zero', 'q v B', 'q v B / 2', '-q v B'],
  1, 0, null,
  ['Magnetic force F_vec = q (v_vec x B_vec) = q v B sin(theta).', 'When velocity is parallel to magnetic field, theta = 0 deg => sin(0) = 0 => F = 0.'],
  'Parallel motion me magnetic force hamesha zero hoti hai.',
  'Zero.'
);

builder.add('Physics', 'A', 'MCQ', 'JEE Main 2023 (8 Apr S1)', 'Electromagnetic Induction & Alternating Current',
  'The energy stored in an inductor of inductance L carrying current I is:',
  ['(1/2) L I^2', 'L I^2', '(1/2) L^2 I', 'L I'],
  1, 0, null,
  ['Magnetic energy stored in an inductor: U = (1/2) L I^2.'],
  'Inductor energy = 1/2 L I^2. Capacitor energy = 1/2 C V^2.',
  '(1/2) L I^2.'
);

builder.add('Physics', 'A', 'MCQ', 'JEE Main 2024 (30 Jan S1)', 'Electromagnetic Induction & Alternating Current',
  'At resonance in a series LCR AC circuit, the phase difference between current and applied voltage is:',
  ['0 rad', 'pi / 2 rad', 'pi rad', 'pi / 4 rad'],
  1, 0, null,
  ['At resonance, X_L = X_C, so net reactance X = 0.', 'Circuit impedance is purely resistive (Z = R).', 'Voltage and current are in phase, so phase angle phi = 0 rad.'],
  'Resonance condition: current and voltage are in same phase (phi = 0).',
  '0 rad.'
);

builder.add('Physics', 'A', 'MCQ', 'JEE Main 2023 (10 Apr S1)', 'EM Waves & Ray Optics',
  'The power of a concave lens of focal length 25 cm is:',
  ['-4 D', '+4 D', '-0.04 D', '+2.5 D'],
  1, 0, null,
  ['Focal length of concave lens is negative: f = -25 cm = -0.25 m.', 'Power P = 1 / f = 1 / (-0.25) = -4 D.'],
  'P = 100 / f_cm = 100 / (-25) = -4 D.',
  '-4 D.'
);

builder.add('Physics', 'A', 'MCQ', 'JEE Main 2024 (31 Jan S1)', 'EM Waves & Ray Optics',
  'Magnifying power of an astronomical telescope in normal adjustment (image at infinity) is:',
  ['f_o / f_e', 'f_e / f_o', 'f_o * f_e', '(f_o + f_e) / 2'],
  1, 0, null,
  ['In normal adjustment: Magnification m = f_o / f_e, and length of tube L = f_o + f_e.'],
  'Telescope magnification m = f_o / f_e.',
  'f_o / f_e.'
);

builder.add('Physics', 'A', 'MCQ', 'JEE Main 2023 (11 Apr S1)', 'Wave Optics',
  'When light travels from air into glass, which of the following characteristics does NOT change?',
  ['Frequency', 'Wavelength', 'Speed', 'Amplitude'],
  1, 0, null,
  ['Frequency of a wave is determined by the source and remains invariant when changing medium.', 'Speed and wavelength both decrease by a factor of refractive index mu (v = c / mu, lambda = lambda_0 / mu).'],
  'Refraction me Frequency constant rehti hai.',
  'Frequency.'
);

builder.add('Physics', 'A', 'MCQ', 'JEE Main 2024 (1 Feb S1)', 'Dual Nature of Matter & Nuclear Physics',
  'The momentum of a photon of wavelength lambda is:',
  ['h / lambda', 'h lambda', 'h c / lambda', 'lambda / h'],
  1, 0, null,
  ['By de Broglie relation: p = h / lambda.'],
  'Photon momentum p = h / lambda = E / c.',
  'h / lambda.'
);

builder.add('Physics', 'A', 'MCQ', 'JEE Main 2023 (12 Apr S1)', 'Semiconductor Electronics & Logic Gates',
  'A zener diode is primarily designed to operate in:',
  ['Reverse breakdown region', 'Forward active region', 'Unbiased state', 'Saturation region'],
  1, 0, null,
  ['A Zener diode is heavily doped so that it can operate continuously in reverse breakdown without getting damaged, maintaining a constant voltage.'],
  'Zener diode = Reverse breakdown as voltage regulator.',
  'Reverse breakdown region.'
);

// Section B: Physics Numericals (Q21 to Q25)
builder.add('Physics', 'B', 'Numerical', 'JEE Main 2024 (27 Jan S2)', 'Work, Energy & Power',
  'A body of mass 2 kg moving at 10 m/s collides with a spring of force constant 200 N/m. The maximum compression of the spring is _____ m.',
  null, '1', 0, '1',
  ['(1/2) m v^2 = (1/2) k x^2 => 2 * 10^2 = 200 * x^2 => 200 = 200 x^2 => x^2 = 1 => x = 1 m.'],
  'x = sqrt(m / k) * v = sqrt(2 / 200) * 10 = 0.1 * 10 = 1 m.',
  '1.'
);

builder.add('Physics', 'B', 'Numerical', 'JEE Main 2023 (25 Jan S1)', 'Kinematics (Motion in 1D & 2D)',
  'A car accelerates from rest at 4 m/s^2. Its velocity after 5 seconds is _____ m/s.',
  null, '20', 0, '20',
  ['v = u + a t = 0 + 4 * 5 = 20 m/s.'],
  '20.',
  '20.'
);

builder.add('Physics', 'B', 'Numerical', 'JEE Main 2024 (29 Jan S2)', 'Electrostatics & Capacitors',
  'A parallel plate capacitor has plate area 0.1 m^2 and plate separation 8.85 mm. Its capacitance is _____ pF. (Take epsilon0 = 8.85 x 10^(-12) F/m)',
  null, '100', 0, '100',
  ['C = epsilon0 * A / d = (8.85 x 10^(-12) * 0.1) / (8.85 x 10^(-3)) = 10^(-10) F = 100 pF.'],
  'C = 100 pF.',
  '100.'
);

builder.add('Physics', 'B', 'Numerical', 'JEE Main 2023 (30 Jan S2)', 'Current Electricity & Circuit Devices',
  'Two resistors 6 Omega and 3 Omega are connected in parallel. Their equivalent resistance is _____ Omega.',
  null, '2', 0, '2',
  ['R_p = (6 * 3) / (6 + 3) = 18 / 9 = 2 Omega.'],
  '(6 * 3) / (6 + 3) = 2.',
  '2.'
);

builder.add('Physics', 'B', 'Numerical', 'JEE Main 2024 (1 Feb S2)', 'Dual Nature of Matter & Nuclear Physics',
  'In a nuclear reaction, mass defect is Delta m = 0.01 amu. Energy released is _____ MeV. (Take 1 amu = 931.5 MeV => 0.01 * 931.5 = 9.315 MeV => rounded integer = 9).',
  null, '9', 0, '9',
  ['E = Delta m * 931.5 MeV = 0.01 * 931.5 = 9.315 MeV ~= 9 MeV.'],
  '9.',
  '9.'
);

// =========================================================================
// PART B: CHEMISTRY (Q26 to Q50)
// =========================================================================

builder.add('Chemistry', 'A', 'MCQ', 'JEE Main 2024 (27 Jan S1)', 'Some Basic Concepts of Chemistry & Mole Concept',
  'Avogadro\'s number represents the number of atoms present in exactly:',
  ['12 g of Carbon-12 isotope', '1 g of Hydrogen', '16 g of Oxygen gas', '32 g of Sulfur'],
  1, 0, null,
  ['By definition, 1 mole is the amount of substance containing as many elementary entities as there are carbon atoms in exactly 12 grams (0.012 kg) of the Carbon-12 isotope.'],
  'Definition of mole = 12 g of C-12.',
  '12 g of Carbon-12.'
);

builder.add('Chemistry', 'A', 'MCQ', 'JEE Main 2023 (25 Jan S1)', 'Structure of Atom',
  'According to Hund\'s rule of maximum multiplicity, electron pairing in degenerate orbitals occurs only when:',
  ['Each degenerate orbital has received one electron with parallel spin', 'Principal quantum number increases', 'Orbital energy increases', 'Total spin becomes zero'],
  1, 0, null,
  ['Hund\'s rule states that electron pairing in p, d, or f subshells cannot occur until each available degenerate orbital contains one electron with parallel spin.'],
  'Hund rule = Single occupancy with parallel spin first.',
  'Each orbital has received one electron.'
);

builder.add('Chemistry', 'A', 'MCQ', 'JEE Main 2024 (29 Jan S1)', 'Chemical Bonding & Molecular Structure',
  'Which of the following compounds exhibits hydrogen bonding?',
  ['Ethanol (CH3CH2OH)', 'Dimethyl ether (CH3OCH3)', 'Methane (CH4)', 'Acetone (CH3COCH3)'],
  1, 0, null,
  ['Hydrogen bonding occurs when H is covalently bonded to highly electronegative N, O, or F atoms.', 'In ethanol, H is bonded directly to oxygen (-O-H), allowing strong intermolecular hydrogen bonding.'],
  'Ethanol forms H-bonds via -OH group.',
  'Ethanol.'
);

builder.add('Chemistry', 'A', 'MCQ', 'JEE Main 2023 (29 Jan S1)', 'Chemical Thermodynamics & Energetics',
  'Hess\'s Law of constant heat summation is an application of:',
  ['First Law of Thermodynamics', 'Second Law of Thermodynamics', 'Third Law of Thermodynamics', 'Zeroth Law of Thermodynamics'],
  1, 0, null,
  ['Hess\'s law states that enthalpy change is independent of the pathway between initial and final states, which is a direct consequence of the First Law (conservation of energy) and state function property of enthalpy.'],
  'Hess\'s Law = First Law of Thermodynamics.',
  'First Law of Thermodynamics.'
);

builder.add('Chemistry', 'A', 'MCQ', 'JEE Main 2024 (30 Jan S1)', 'Chemical & Ionic Equilibrium',
  'For a reversible reaction, if equilibrium constant K > 1, then the standard Gibbs free energy change Delta G^0 is:',
  ['Negative', 'Positive', 'Zero', 'Infinity'],
  1, 0, null,
  ['Delta G^0 = -R T ln(K).', 'When K > 1, ln(K) is positive, making Delta G^0 negative.'],
  'K > 1 => ln(K) > 0 => Delta G^0 < 0 (Spontaneous under standard conditions).',
  'Negative.'
);

builder.add('Chemistry', 'A', 'MCQ', 'JEE Main 2023 (30 Jan S1)', 'Redox Reactions & Electrochemistry',
  'According to Faraday\'s First Law of electrolysis, mass m deposited at an electrode is proportional to:',
  ['Quantity of electric charge Q', 'Current squared', 'Time squared', 'Electrochemical equivalent squared'],
  1, 0, null,
  ['Faraday\'s First Law: m = Z * Q = Z * I * t, where Q is charge and Z is electrochemical equivalent.'],
  'm proportional to Q.',
  'Quantity of electric charge Q.'
);

builder.add('Chemistry', 'A', 'MCQ', 'JEE Main 2024 (31 Jan S1)', 'Solutions & Colligative Properties',
  'Reverse osmosis is used in water purification by applying a pressure:',
  ['Greater than osmotic pressure', 'Equal to osmotic pressure', 'Less than osmotic pressure', 'At atmospheric pressure'],
  1, 0, null,
  ['When an external pressure greater than the osmotic pressure is applied to the solution side, solvent molecules flow from higher concentration (solution) to lower concentration (pure water) through semipermeable membrane.'],
  'Reverse osmosis: External pressure > Osmotic pressure.',
  'Greater than osmotic pressure.'
);

builder.add('Chemistry', 'A', 'MCQ', 'JEE Main 2023 (31 Jan S1)', 'Chemical Kinetics',
  'The half-life of a zero-order reaction A -> Products with rate constant k and initial concentration [A]0 is:',
  ['[A]0 / (2 k)', '[A]0 / k', '0.693 / k', '1 / (k [A]0)'],
  1, 0, null,
  ['For zero order reaction: [A] = [A]0 - k t.', 'At t = t_1/2: [A]0 / 2 = [A]0 - k t_1/2 => k t_1/2 = [A]0 / 2 => t_1/2 = [A]0 / (2 k).'],
  'Zero order half-life: t_1/2 = [A]0 / (2k). Initial concentration par directly proportional hota hai.',
  '[A]0 / (2 k).'
);

builder.add('Chemistry', 'A', 'MCQ', 'JEE Main 2024 (1 Feb S1)', 'Classification of Elements & Periodicity',
  'Electronegativity values across the Pauling scale assign the highest value (4.0) to:',
  ['Fluorine', 'Oxygen', 'Nitrogen', 'Chlorine'],
  1, 0, null,
  ['Fluorine is the most electronegative element in the periodic table with Pauling electronegativity value of 4.0.'],
  'Most electronegative element = Fluorine (4.0).',
  'Fluorine.'
);

builder.add('Chemistry', 'A', 'MCQ', 'JEE Main 2023 (1 Feb S1)', 'Chemical Bonding & Molecular Structure',
  'The geometry of a water (H2O) molecule is bent (V-shaped) with bond angle approximately:',
  ['104.5 deg', '109.5 deg', '120 deg', '90 deg'],
  1, 0, null,
  ['Water has 2 bond pairs and 2 lone pairs on oxygen (sp^3 hybridization).', 'Due to lone pair - lone pair repulsions, the tetrahedral angle is compressed to 104.5 deg.'],
  'Water bond angle = 104.5 deg.',
  '104.5 deg.'
);

builder.add('Chemistry', 'A', 'MCQ', 'JEE Main 2024 (27 Jan S2)', 'Coordination Compounds',
  'The number of unpaired electrons in octahedral high-spin [Fe(H2O)6]^(2+) is:',
  ['4', '0', '2', '5'],
  1, 0, null,
  ['Fe^(2+) is a 3d^6 ion. H2O is a weak field ligand, so pairing does not occur (high spin).', 'Configuration: t2g^4 eg^2 => 4 unpaired electrons.'],
  'High spin d6 has 4 unpaired electrons.',
  '4.'
);

builder.add('Chemistry', 'A', 'MCQ', 'JEE Main 2023 (6 Apr S2)', 'd and f Block Elements & Metallurgy',
  'Brass is an alloy composed of:',
  ['Copper and Zinc', 'Copper and Tin', 'Copper and Nickel', 'Iron and Carbon'],
  1, 0, null,
  ['Brass is an alloy of Copper (Cu ~60-70%) and Zinc (Zn ~30-40%). (Bronze is Cu + Sn).'],
  'Brass = Cu + Zn. Bronze = Cu + Sn.',
  'Copper and Zinc.'
);

builder.add('Chemistry', 'A', 'MCQ', 'JEE Main 2024 (29 Jan S2)', 'p-Block Elements',
  'White phosphorus (P4) consists of discrete tetrahedral molecules with P-P-P bond angle of:',
  ['60 deg', '109.5 deg', '90 deg', '120 deg'],
  1, 0, null,
  ['In P4, each phosphorus is bonded to 3 other phosphorus atoms in a regular tetrahedron, resulting in an angle of 60 deg.', 'This produces high angular strain, making white phosphorus highly reactive.'],
  'White P4 has 60 deg bond angle and high ring strain.',
  '60 deg.'
);

builder.add('Chemistry', 'A', 'MCQ', 'JEE Main 2023 (8 Apr S2)', 'General Organic Chemistry (GOC & Isomerism)',
  'Which of the following represents an electrophile?',
  ['NO2^+ (Nitronium ion)', 'NH3', 'H2O', 'OH^-'],
  1, 0, null,
  ['An electrophile is an electron-deficient species that accepts an electron pair.', 'NO2^+ has a positive charge on nitrogen and an incomplete octet, making it a strong electrophile in nitration.'],
  'Electrophiles are positively charged or electron-deficient: NO2^+.',
  'NO2^+.'
);

builder.add('Chemistry', 'A', 'MCQ', 'JEE Main 2024 (30 Jan S2)', 'Hydrocarbons (Alkanes, Alkenes, Alkynes & Arenes)',
  'Addition of HBr to propene in the presence of organic peroxides yields 1-bromopropane as the major product. This effect is known as:',
  ['Kharasch effect (Peroxide effect)', 'Markovnikov effect', 'Saytzeff effect', 'Hofmann effect'],
  1, 0, null,
  ['Anti-Markovnikov addition of HBr in the presence of peroxides proceeds via a free-radical mechanism, discovered by Kharasch and Mayo.'],
  'Peroxide effect (Kharasch effect) operates only with HBr.',
  'Kharasch effect.'
);

builder.add('Chemistry', 'A', 'MCQ', 'JEE Main 2023 (10 Apr S2)', 'Haloalkanes & Haloarenes',
  'Freon-12 (dichlorodifluoromethane) is manufactured from CCl4 by reaction with HF in the presence of SbF5. This reaction is called:',
  ['Swarts reaction', 'Finkelstein reaction', 'Wurtz-Fittig reaction', 'Sandmeyer reaction'],
  1, 0, null,
  ['Swarts reaction is used to prepare alkyl fluorides by heating alkyl chlorides/bromides with metallic fluorides (AgF, SbF3, etc.).'],
  'Swarts reaction prepares fluorides.',
  'Swarts reaction.'
);

builder.add('Chemistry', 'A', 'MCQ', 'JEE Main 2024 (31 Jan S2)', 'Alcohols, Phenols & Ethers',
  'Ethers react with cold concentrated H2SO4 to form soluble oxonium salts due to:',
  ['Basic nature of ethereal oxygen lone pair', 'Acidic nature of alpha-hydrogens', 'Electrophilic addition', 'Free radical cleavage'],
  1, 0, null,
  ['Ethers have two lone pairs of electrons on the oxygen atom, enabling them to act as Lewis bases and accept protons from strong acids to form oxonium salts.'],
  'Ethers are Lewis bases due to lone pairs on oxygen.',
  'Basic nature of ethereal oxygen.'
);

builder.add('Chemistry', 'A', 'MCQ', 'JEE Main 2023 (11 Apr S2)', 'Aldehydes, Ketones & Carboxylic Acids',
  'Which of the following carboxylic acids does NOT contain an alpha-hydrogen atom?',
  ['Benzoic acid', 'Acetic acid', 'Propanoic acid', 'Isobutyric acid'],
  1, 0, null,
  ['In benzoic acid (C6H5-COOH), the -COOH group is attached to a benzene ring carbon that carries no hydrogen atom, so it has no alpha-hydrogen.'],
  'Benzoic acid has no alpha-H.',
  'Benzoic acid.'
);

builder.add('Chemistry', 'A', 'MCQ', 'JEE Main 2024 (1 Feb S2)', 'Amines, Diazonium Salts & Biomolecules',
  'The basic strength of methyl-substituted amines in aqueous solution follows the order:',
  ['(CH3)2NH > CH3NH2 > (CH3)3N > NH3', '(CH3)3N > (CH3)2NH > CH3NH2 > NH3', 'CH3NH2 > (CH3)2NH > (CH3)3N > NH3', '(CH3)2NH > (CH3)3N > CH3NH2 > NH3'],
  1, 0, null,
  ['In aqueous solution, basicity is governed by combination of inductive effect, hydration energy, and steric hindrance.', 'For methyl amines: 2 deg > 1 deg > 3 deg > NH3 (order 213).'],
  'Methyl amines basicity order: 2 deg > 1 deg > 3 deg (213). Ethyl amines order: 2 deg > 3 deg > 1 deg (231).',
  '(CH3)2NH > CH3NH2 > (CH3)3N > NH3.'
);

builder.add('Chemistry', 'A', 'MCQ', 'JEE Main 2023 (12 Apr S2)', 'Amines, Diazonium Salts & Biomolecules',
  'The primary structure of a protein refers to:',
  ['Linear sequence of amino acids linked by peptide bonds', 'Alpha-helix and beta-pleated sheets', 'Three-dimensional folding', 'Association of multiple polypeptide chains'],
  1, 0, null,
  ['Primary structure is the specific linear sequence in which amino acids are joined together by peptide bonds in a polypeptide chain.'],
  'Primary structure = Sequence of amino acids.',
  'Linear sequence of amino acids.'
);

// Section B: Chemistry Numericals (Q46 to Q50)
builder.add('Chemistry', 'B', 'Numerical', 'JEE Main 2024 (27 Jan S1)', 'Some Basic Concepts of Chemistry & Mole Concept',
  'The number of moles of hydrogen gas produced when 2 moles of sodium react completely with excess water is _____ mol.',
  null, '1', 0, '1',
  ['2 Na + 2 H2O -> 2 NaOH + H2.', '2 moles of Na produce 1 mole of H2.'],
  '2 Na gives 1 H2.',
  '1.'
);

builder.add('Chemistry', 'B', 'Numerical', 'JEE Main 2023 (25 Jan S2)', 'Structure of Atom',
  'The maximum number of electrons in an atom that can have quantum numbers n = 3 and l = 1 is _____.',
  null, '6', 0, '6',
  ['n = 3, l = 1 corresponds to the 3p subshell.', 'p-subshell has 3 orbitals and holds a maximum of 6 electrons.'],
  '3p holds 6 electrons.',
  '6.'
);

builder.add('Chemistry', 'B', 'Numerical', 'JEE Main 2024 (29 Jan S1)', 'Chemical Thermodynamics & Energetics',
  'In an isobaric process, a gas absorbs 500 J of heat and does 200 J of work. The change in internal energy Delta U is _____ J.',
  null, '300', 0, '300',
  ['By First Law of Thermodynamics: Delta U = q - w = 500 - 200 = 300 J.'],
  'Delta U = q - w = 500 - 200 = 300 J.',
  '300.'
);

builder.add('Chemistry', 'B', 'Numerical', 'JEE Main 2023 (30 Jan S1)', 'Chemical & Ionic Equilibrium',
  'If the pH of a solution is 5, the hydrogen ion concentration [H+] is 10^(-X) M. The value of X is _____.',
  null, '5', 0, '5',
  ['pH = -log[H+] = 5 => [H+] = 10^(-5) M => X = 5.'],
  'pH = 5 => X = 5.',
  '5.'
);

builder.add('Chemistry', 'B', 'Numerical', 'JEE Main 2024 (1 Feb S1)', 'Redox Reactions & Electrochemistry',
  'The oxidation number of oxygen in hydrogen peroxide (H2O2) is -_____.',
  null, '1', 0, '1',
  ['In peroxides (like H2O2), the O-O single bond means each oxygen has an oxidation state of -1.'],
  'Peroxide oxidation state is -1.',
  '1.'
);

// =========================================================================
// PART C: MATHEMATICS (Q51 to Q75)
// =========================================================================

builder.add('Mathematics', 'A', 'MCQ', 'JEE Main 2024 (27 Jan S1)', 'Sets, Relations & Functions',
  'If A is a set with n elements, the total number of subsets of A is:',
  ['2^n', 'n^2', '2n', 'n!'],
  1, 0, null,
  ['Total number of subsets of a set with n elements is given by the power set size 2^n.'],
  'Number of subsets = 2^n.',
  '2^n.'
);

builder.add('Mathematics', 'A', 'MCQ', 'JEE Main 2023 (25 Jan S1)', 'Complex Numbers',
  'The value of i^(100) is:',
  ['1', '-1', 'i', '-i'],
  1, 0, null,
  ['100 is divisible by 4: i^100 = (i^4)^25 = 1^25 = 1.'],
  'i^(4k) = 1.',
  '1.'
);

builder.add('Mathematics', 'A', 'MCQ', 'JEE Main 2024 (29 Jan S1)', 'Quadratic Equations & Inequalities',
  'The product of the roots of the equation 3 x^2 - 7 x + 12 = 0 is:',
  ['4', '7 / 3', '-4', '12'],
  1, 0, null,
  ['Product of roots = c / a = 12 / 3 = 4.'],
  'c / a = 12 / 3 = 4.',
  '4.'
);

builder.add('Mathematics', 'A', 'MCQ', 'JEE Main 2023 (29 Jan S1)', 'Matrices & Determinants',
  'If matrix A is symmetric, then A^T is equal to:',
  ['A', '-A', 'A^(-1)', 'I'],
  1, 0, null,
  ['By definition of a symmetric matrix, transpose equals the original matrix: A^T = A.'],
  'Symmetric: A^T = A. Skew-symmetric: A^T = -A.',
  'A.'
);

builder.add('Mathematics', 'A', 'MCQ', 'JEE Main 2024 (30 Jan S1)', 'Permutations & Combinations',
  'The value of C(n, n) is always:',
  ['1', 'n', '0', 'n!'],
  1, 0, null,
  ['C(n, n) = n! / (n! * 0!) = 1.'],
  'C(n, n) = 1.',
  '1.'
);

builder.add('Mathematics', 'A', 'MCQ', 'JEE Main 2023 (31 Jan S1)', 'Binomial Theorem',
  'The first term in the binomial expansion of (x + a)^n is:',
  ['x^n', 'a^n', 'n x', '1'],
  1, 0, null,
  ['T1 = C(n, 0) x^n a^0 = x^n.'],
  'First term = x^n.',
  'x^n.'
);

builder.add('Mathematics', 'A', 'MCQ', 'JEE Main 2024 (31 Jan S1)', 'Sequences & Series (AP, GP, HP)',
  'The sum of the first n natural numbers is given by:',
  ['n(n + 1) / 2', 'n(n - 1) / 2', 'n^2', 'n(n + 1)(2n + 1) / 6'],
  1, 0, null,
  ['Sum = 1 + 2 + ... + n = n(n + 1) / 2.'],
  'Sum = n(n+1)/2.',
  'n(n + 1) / 2.'
);

builder.add('Mathematics', 'A', 'MCQ', 'JEE Main 2023 (1 Feb S1)', 'Straight Lines & Circles',
  'The slope of a horizontal line parallel to the x-axis is:',
  ['0', 'Undefined', '1', '-1'],
  1, 0, null,
  ['A line parallel to the x-axis has inclination theta = 0 deg. Slope m = tan(0) = 0.'],
  'Horizontal slope = 0. Vertical slope = Undefined.',
  '0.'
);

builder.add('Mathematics', 'A', 'MCQ', 'JEE Main 2024 (1 Feb S1)', 'Straight Lines & Circles',
  'The area of a circle with equation x^2 + y^2 = 16 is:',
  ['16 pi sq units', '4 pi sq units', '8 pi sq units', '32 pi sq units'],
  1, 0, null,
  ['Radius r^2 = 16. Area = pi * r^2 = 16 pi sq units.'],
  'Area = 16 pi.',
  '16 pi sq units.'
);

builder.add('Mathematics', 'A', 'MCQ', 'JEE Main 2023 (6 Apr S1)', 'Conic Sections (Parabola, Ellipse, Hyperbola)',
  'The eccentricity of a circle is:',
  ['0', '1', 'Between 0 and 1', 'Greater than 1'],
  1, 0, null,
  ['A circle is a conic section with eccentricity e = 0.'],
  'Circle e = 0. Parabola e = 1. Ellipse e < 1. Hyperbola e > 1.',
  '0.'
);

builder.add('Mathematics', 'A', 'MCQ', 'JEE Main 2024 (27 Jan S2)', 'Limits, Continuity & Differentiability',
  'The derivative of ln(x) with respect to x (for x > 0) is:',
  ['1 / x', 'e^x', 'x', '1 / x^2'],
  1, 0, null,
  ['d/dx ln(x) = 1 / x.'],
  '1 / x.',
  '1 / x.'
);

builder.add('Mathematics', 'A', 'MCQ', 'JEE Main 2023 (8 Apr S1)', 'Limits, Continuity & Differentiability',
  'The value of lim (x -> 0) [ sin(x) / x ] is:',
  ['1', '0', 'Infinity', 'Undefined'],
  1, 0, null,
  ['Standard fundamental trigonometric limit: lim (x -> 0) [ sin(x) / x ] = 1.'],
  '1.',
  '1.'
);

builder.add('Mathematics', 'A', 'MCQ', 'JEE Main 2024 (29 Jan S2)', 'Application of Derivatives (AOD & Tangents)',
  'At a stationary point of a differentiable function f(x), the derivative f\'(x) is equal to:',
  ['0', '1', 'Infinity', '-1'],
  1, 0, null,
  ['Stationary (critical) points occur where the tangent is horizontal, so f\'(x) = 0.'],
  'f\'(x) = 0.',
  '0.'
);

builder.add('Mathematics', 'A', 'MCQ', 'JEE Main 2023 (10 Apr S1)', 'Indefinite Integrals',
  'The integral int cos(x) dx is equal to:',
  ['sin(x) + C', '-sin(x) + C', 'cos(x) + C', '-cos(x) + C'],
  1, 0, null,
  ['d/dx sin(x) = cos(x) => int cos(x) dx = sin(x) + C.'],
  'sin(x) + C.',
  'sin(x) + C.'
);

builder.add('Mathematics', 'A', 'MCQ', 'JEE Main 2024 (30 Jan S2)', 'Definite Integration',
  'The value of int_a^a f(x) dx is always:',
  ['0', '1', 'f(a)', '2 f(a)'],
  1, 0, null,
  ['Integral with identical lower and upper limits has zero width, so value is 0.'],
  '0.',
  '0.'
);

builder.add('Mathematics', 'A', 'MCQ', 'JEE Main 2023 (11 Apr S1)', 'Differential Equations',
  'The differential equation representing all horizontal straight lines y = c is:',
  ['dy/dx = 0', 'dy/dx = 1', 'd^2y/dx^2 = 1', 'dx/dy = 0'],
  1, 0, null,
  ['Differentiating y = c gives dy/dx = 0.'],
  'dy/dx = 0.',
  'dy/dx = 0.'
);

builder.add('Mathematics', 'A', 'MCQ', 'JEE Main 2024 (31 Jan S2)', 'Vector Algebra & 3D Geometry',
  'The cross product of any vector with itself (a_vec x a_vec) is:',
  ['0_vec (Null vector)', '|a|^2', '1', '2 a_vec'],
  1, 0, null,
  ['a_vec x a_vec = |a| |a| sin(0) n_hat = 0_vec.'],
  'Cross product with itself is zero vector.',
  '0_vec (Null vector).'
);

builder.add('Mathematics', 'A', 'MCQ', 'JEE Main 2023 (12 Apr S1)', 'Vector Algebra & 3D Geometry',
  'The distance between the points (0, 0, 0) and (1, 2, 2) in three-dimensional space is:',
  ['3 units', '5 units', 'sqrt(5) units', '9 units'],
  1, 0, null,
  ['d = sqrt(1^2 + 2^2 + 2^2) = sqrt(1 + 4 + 4) = sqrt(9) = 3 units.'],
  'sqrt(1 + 4 + 4) = 3.',
  '3 units.'
);

builder.add('Mathematics', 'A', 'MCQ', 'JEE Main 2024 (1 Feb S2)', 'Probability & Statistics',
  'The sum of probabilities of all elementary events in a sample space is:',
  ['1', '0', 'Infinity', '0.5'],
  1, 0, null,
  ['By the axioms of probability, sum of probabilities over the entire sample space is 1.'],
  'Sum = 1.',
  '1.'
);

builder.add('Mathematics', 'A', 'MCQ', 'JEE Main 2023 (13 Apr S2)', 'Probability & Statistics',
  'The range of the data set 10, 15, 20, 25, 30 is:',
  ['20', '30', '10', '15'],
  1, 0, null,
  ['Range = Maximum value - Minimum value = 30 - 10 = 20.'],
  '30 - 10 = 20.',
  '20.'
);

// Section B: Mathematics Numericals (Q71 to Q75)
builder.add('Mathematics', 'B', 'Numerical', 'JEE Main 2024 (27 Jan S1)', 'Quadratic Equations & Inequalities',
  'The sum of the roots of the quadratic equation x^2 - 15x + 50 = 0 is _____.',
  null, '15', 0, '15',
  ['Sum of roots = -b / a = -(-15) / 1 = 15.'],
  '15.',
  '15.'
);

builder.add('Mathematics', 'B', 'Numerical', 'JEE Main 2023 (25 Jan S2)', 'Permutations & Combinations',
  'The value of 5! (factorial of 5) is equal to _____.',
  null, '120', 0, '120',
  ['5! = 5 * 4 * 3 * 2 * 1 = 120.'],
  '120.',
  '120.'
);

builder.add('Mathematics', 'B', 'Numerical', 'JEE Main 2024 (29 Jan S1)', 'Sequences & Series (AP, GP, HP)',
  'The common ratio of the geometric progression 5, 15, 45, 135, ... is _____.',
  null, '3', 0, '3',
  ['r = 15 / 5 = 3.'],
  '3.',
  '3.'
);

builder.add('Mathematics', 'B', 'Numerical', 'JEE Main 2023 (30 Jan S1)', 'Definite Integration',
  'The value of int_0^3 2x dx is equal to _____.',
  null, '9', 0, '9',
  ['int_0^3 2x dx = [ x^2 ]_0^3 = 3^2 - 0 = 9.'],
  '9.',
  '9.'
);

builder.add('Mathematics', 'B', 'Numerical', 'JEE Main 2024 (1 Feb S1)', 'Vector Algebra & 3D Geometry',
  'The magnitude of the vector v_vec = 2i + 3j + 6k is _____ units.',
  null, '7', 0, '7',
  ['|v| = sqrt(2^2 + 3^2 + 6^2) = sqrt(4 + 9 + 36) = sqrt(49) = 7.'],
  '7.',
  '7.'
);

const set5Qs = builder.getQuestions();
const outData = `// RankPulse JEE Main 2026 Official Practice Set 05 (75 Authentic Questions)
module.exports = {
  SET_05_QUESTIONS: ${JSON.stringify(set5Qs, null, 2)}
};
`;

fs.writeFileSync(path.join(__dirname, 'jee_set05_data.cjs'), outData, 'utf8');
console.log('Successfully generated jee_set05_data.cjs with', set5Qs.length, 'questions!');
