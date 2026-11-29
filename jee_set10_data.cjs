// RankPulse JEE Main 2026 Official Practice Set 10 (75 High-Yield Frequently Repeated PYQ Patterns)
const { createSetBuilder, registerSet } = require('./set_builder_utils.cjs');
registerSet('jee_set09_data.cjs', 'SET_09_QUESTIONS');

const builder = createSetBuilder(10);

// ==========================================
// PHYSICS - SECTION A (20 MCQs)
// ==========================================
builder.add(
  'Physics', 'A', 'MCQ', 'JEE Main 2024 (27 Jan S1)', 'Units, Dimensions & Errors',
  'Which of the following pairs of physical quantities have different dimensional formulas?',
  ['Electric potential and Electric flux', 'Work and Torque', 'Stress and Pressure', 'Impulse and Momentum'],
  '1', 0, '',
  [
    'Work and Torque both have dimensions [M L^2 T^(-2)].',
    'Stress and Pressure both have dimensions [M L^(-1) T^(-2)].',
    'Impulse and Momentum both have dimensions [M L T^(-1)].',
    'Electric potential has dimensions [M L^2 T^(-3) I^(-1)], while Electric flux has dimensions [M L^3 T^(-3) I^(-1)]. They have different dimensions.'
  ],
  'Work & Torque, Stress & Pressure, Impulse & Momentum same hote hain. Electric potential aur Electric flux ki dimension different hoti hai.',
  'Electric potential and Electric flux have different dimensions.'
);

builder.add(
  'Physics', 'A', 'MCQ', 'JEE Main 2023 (25 Jan S2)', 'Kinematics (Motion in 1D & 2D)',
  'A body is projected with initial speed u at an angle theta to the horizontal. If the horizontal range is equal to the maximum height, the angle of projection theta is:',
  ['arctan(4)', 'arctan(2)', 'arctan(1/4)', '45 deg'],
  '1', 0, '',
  [
    'Range R = (u^2 * 2 sin theta cos theta) / g.',
    'Maximum height H = (u^2 * sin^2 theta) / (2g).',
    'Given R = H => (u^2 * 2 sin theta cos theta) / g = (u^2 * sin^2 theta) / (2g).',
    '4 * cos theta = sin theta => tan theta = 4 => theta = arctan(4).'
  ],
  'Standard relation: R = 4 H cot theta. R = H hone par tan theta = 4 => theta = arctan(4).',
  'theta = arctan(4).'
);

builder.add(
  'Physics', 'A', 'MCQ', 'JEE Main 2024 (30 Jan S1)', 'Laws of Motion & Friction',
  'A block of mass 2 kg rests on a rough horizontal surface with coefficient of friction mu = 0.5. A force of 8 N acts horizontally on the block. The acceleration of the block is (take g = 10 m/s^2):',
  ['0 m/s^2', '4 m/s^2', '1 m/s^2', '2 m/s^2'],
  '1', 0, '',
  [
    'Limiting friction f_lim = mu * m * g = 0.5 * 2 * 10 = 10 N.',
    'The applied horizontal force is 8 N, which is less than the limiting friction (10 N).',
    'The block does not move at all, so its acceleration is 0 m/s^2.'
  ],
  'Applied force 8 N limiting friction 10 N se chota hai, so block rest par rahega => acceleration = 0.',
  'a = 0 m/s^2.'
);

builder.add(
  'Physics', 'A', 'MCQ', 'JEE Main 2023 (31 Jan S1)', 'Work, Energy & Power',
  'In an elastic one-dimensional collision between two bodies of equal mass, where one body is initially at rest, after the collision:',
  ['The bodies exchange their velocities', 'Both bodies move together with half the initial speed', 'The moving body bounces back with same speed', 'Both bodies come to rest'],
  '1', 0, '',
  [
    'In a perfectly elastic collision of two equal masses (m1 = m2 = m):',
    'v1 = ((m1 - m2)/(m1 + m2))*u1 + (2*m2/(m1 + m2))*u2 = 0 + u2 = 0.',
    'v2 = (2*m1/(m1 + m2))*u1 + ((m2 - m1)/(m1 + m2))*u2 = u1 + 0 = u1.',
    'The two bodies completely exchange their velocities.'
  ],
  'Equal mass elastic collision me velocities exchange ho jati hain (moving stops, target moves with u).',
  'Bodies exchange their velocities.'
);

builder.add(
  'Physics', 'A', 'MCQ', 'JEE Main 2024 (29 Jan S2)', 'Rotational Motion & Moment of Inertia',
  'A solid sphere of mass M and radius R rolls without slipping down an incline. The ratio of its rotational kinetic energy to its total kinetic energy is:',
  ['2 / 7', '5 / 7', '2 / 5', '1 / 2'],
  '1', 0, '',
  [
    'K_rot = (1/2) * I * omega^2 = (1/2) * (2/5 * M * R^2) * (v/R)^2 = (1/5) * M * v^2.',
    'K_trans = (1/2) * M * v^2.',
    'Total KE = K_trans + K_rot = (1/2 + 1/5) * M * v^2 = (7/10) * M * v^2.',
    'Ratio K_rot / K_total = (1/5) / (7/10) = (2/10) / (7/10) = 2/7.'
  ],
  'Sphere rolling me K_rot / K_total = beta / (1 + beta) = (2/5) / (7/5) = 2/7.',
  'K_rot / K_total = 2 / 7.'
);

builder.add(
  'Physics', 'A', 'MCQ', 'JEE Main 2023 (10 Apr S1)', 'Gravitation',
  'A geostationary satellite orbits the Earth at a height of approximately 36,000 km. Its time period of revolution is:',
  ['24 hours', '12 hours', '365 days', '84 minutes'],
  '1', 0, '',
  [
    'A geostationary satellite appears stationary relative to the surface of the Earth.',
    'Therefore, its orbital period must match the Earth rotation period about its axis, which is 24 hours.'
  ],
  'Geostationary satellite ka time period Earth ke rotation period ke barabar (24 hours) hota hai.',
  'Time period = 24 hours.'
);

builder.add(
  'Physics', 'A', 'MCQ', 'JEE Main 2024 (31 Jan S1)', 'Properties of Solids & Fluids',
  'Bernoulli principle is based on the law of conservation of:',
  ['Energy', 'Linear momentum', 'Angular momentum', 'Mass'],
  '1', 0, '',
  [
    'Bernoulli equation states that for streamline flow of an incompressible, non-viscous fluid, P + (1/2)*rho*v^2 + rho*g*h = constant.',
    'This is a direct mathematical statement of the conservation of mechanical energy for flowing fluids.'
  ],
  'Bernoulli theorem mechanical energy conservation par based hoti hai.',
  'Conservation of Energy.'
);

builder.add(
  'Physics', 'A', 'MCQ', 'JEE Main 2023 (13 Apr S2)', 'Thermodynamics & KTG',
  'The average translational kinetic energy of an ideal gas molecule at temperature T is:',
  ['(3/2) k_B T', '(1/2) k_B T', '(5/2) k_B T', '3 k_B T'],
  '1', 0, '',
  [
    'By the equipartition of energy, each translational degree of freedom contributes (1/2) * k_B * T.',
    'For 3 translational degrees of freedom, the average translational kinetic energy per molecule is (3/2) * k_B * T.'
  ],
  'Translational KE per molecule = 3 * (1/2 kB T) = 3/2 kB T.',
  'Translational KE = (3/2) k_B T.'
);

builder.add(
  'Physics', 'A', 'MCQ', 'JEE Main 2024 (01 Feb S1)', 'Oscillations & Simple Harmonic Motion',
  'A simple harmonic oscillator has amplitude A. At what displacement from the mean position does its kinetic energy equal its potential energy?',
  ['A / sqrt(2)', 'A / 2', 'A / sqrt(3)', 'A / 4'],
  '1', 0, '',
  [
    'Kinetic energy K = (1/2) * k * (A^2 - x^2).',
    'Potential energy U = (1/2) * k * x^2.',
    'Setting K = U => (1/2)*k*(A^2 - x^2) = (1/2)*k*x^2 => A^2 - x^2 = x^2 => 2*x^2 = A^2 => x = A / sqrt(2).'
  ],
  'KE = PE at x = A / sqrt(2). Bohot repeated formula!',
  'x = A / sqrt(2).'
);

builder.add(
  'Physics', 'A', 'MCQ', 'JEE Main 2023 (08 Apr S1)', 'Waves & Sound',
  'When a sound wave travels from air into water, which of the following quantities remains unchanged?',
  ['Frequency', 'Wavelength', 'Velocity', 'Amplitude'],
  '1', 0, '',
  [
    'Frequency of a wave is determined solely by the vibrating source and does not change when the wave transitions between different media.',
    'Velocity and wavelength change according to v = f * lambda.'
  ],
  'Frequency source ki property hoti hai, medium badalne par frequency hamesha constant rehti hai.',
  'Frequency remains unchanged.'
);

builder.add(
  'Physics', 'A', 'MCQ', 'JEE Main 2024 (27 Jan S2)', 'Electrostatics & Capacitance',
  'The electric field at a distance r from an infinitely long straight wire carrying uniform linear charge density lambda is:',
  ['lambda / (2 * pi * epsilon0 * r)', 'lambda / (4 * pi * epsilon0 * r^2)', 'lambda / (2 * pi * epsilon0 * r^2)', 'lambda / (epsilon0 * r)'],
  '1', 0, '',
  [
    'By applying Gauss law to a coaxial cylindrical Gaussian surface: E * (2 * pi * r * L) = (lambda * L) / epsilon0.',
    'E = lambda / (2 * pi * epsilon0 * r).'
  ],
  'Infinite straight wire field: E = lambda / (2 pi epsilon0 r) = 2 k lambda / r.',
  'E = lambda / (2 pi epsilon0 r).'
);

builder.add(
  'Physics', 'A', 'MCQ', 'JEE Main 2023 (24 Jan S1)', 'Current Electricity',
  'The drift velocity v_d of free electrons in a copper conductor is related to the electric field E by (where mu is electron mobility):',
  ['v_d = mu * E', 'v_d = E / mu', 'v_d = mu * E^2', 'v_d = mu / E'],
  '1', 0, '',
  [
    'Mobility mu is defined as the magnitude of drift velocity per unit electric field: mu = v_d / E.',
    'Therefore, v_d = mu * E.'
  ],
  'Mobility definition: v_d = mu * E.',
  'v_d = mu * E.'
);

builder.add(
  'Physics', 'A', 'MCQ', 'JEE Main 2024 (29 Jan S1)', 'Magnetic Effects of Current & Magnetism',
  'A charged particle moving with velocity v enters a region of perpendicular electric field E and magnetic field B without suffering any deflection. The velocity v of the particle is:',
  ['E / B', 'B / E', 'E * B', 'sqrt(E / B)'],
  '1', 0, '',
  [
    'For undeflected motion (velocity selector): Electric force = Magnetic force.',
    'q * E = q * v * B => v = E / B.'
  ],
  'Velocity selector condition: qE = qvB => v = E / B.',
  'v = E / B.'
);

builder.add(
  'Physics', 'A', 'MCQ', 'JEE Main 2023 (11 Apr S1)', 'Electromagnetic Induction & Alternating Current',
  'In a step-up transformer, the primary coil has 100 turns and secondary coil has 500 turns. If the input voltage is 20 V, the output voltage is:',
  ['100 V', '4 V', '50 V', '200 V'],
  '1', 0, '',
  [
    'Transformer turns ratio relation: V_s / V_p = N_s / N_p.',
    'V_s / 20 = 500 / 100 = 5.',
    'V_s = 5 * 20 = 100 V.'
  ],
  'V_s = V_p * (Ns / Np) = 20 * 5 = 100 V.',
  'V_s = 100 V.'
);

builder.add(
  'Physics', 'A', 'MCQ', 'JEE Main 2024 (30 Jan S2)', 'Electromagnetic Waves',
  'The Poynting vector S representing the energy flux density of an electromagnetic wave is given by:',
  ['(1 / mu0) * (E x B)', '(1 / epsilon0) * (E x B)', 'mu0 * (E x B)', 'E x B'],
  '1', 0, '',
  [
    'The Poynting vector S represents the directional energy flux density (rate of energy transfer per unit area) of an EM field: S = (1 / mu0) * (E x B).'
  ],
  'Poynting vector S = (E x B) / mu0.',
  'S = (1 / mu0) * (E x B).'
);

builder.add(
  'Physics', 'A', 'MCQ', 'JEE Main 2023 (25 Jan S2)', 'Ray & Wave Optics',
  'An astronomical telescope has an objective of focal length 100 cm and an eyepiece of focal length 5 cm. In normal adjustment, the magnifying power of the telescope is:',
  ['20', '500', '105', '95'],
  '1', 0, '',
  [
    'In normal adjustment (relaxed eye), magnifying power of telescope: m = f_o / f_e.',
    'Here f_o = 100 cm and f_e = 5 cm.',
    'm = 100 / 5 = 20.'
  ],
  'Telescope magnification m = f_o / f_e = 100 / 5 = 20.',
  'm = 20.'
);

builder.add(
  'Physics', 'A', 'MCQ', 'JEE Main 2024 (01 Feb S2)', 'Dual Nature of Radiation & Matter',
  'If the kinetic energy of a free electron is increased by 4 times, its de Broglie wavelength becomes:',
  ['Halved', 'Doubled', 'Four times', 'Unchanged'],
  '1', 0, '',
  [
    'de Broglie wavelength lambda = h / sqrt(2 * m * K).',
    'lambda is inversely proportional to sqrt(K).',
    'When K increases by 4 times, lambda becomes 1 / sqrt(4) = 1/2 of original wavelength (halved).'
  ],
  'lambda proportional to 1 / sqrt(K). K 4x hone par wavelength aadhi (halved) ho jayegi.',
  'lambda is halved.'
);

builder.add(
  'Physics', 'A', 'MCQ', 'JEE Main 2023 (31 Jan S2)', 'Atoms & Nuclei',
  'Nuclear forces are:',
  ['Short range, attractive, and charge independent', 'Long range and charge dependent', 'Short range and repulsive always', 'Inverse square law forces'],
  '1', 0, '',
  [
    'Nuclear forces act between nucleons over very short distances (~1-2 fm), are predominantly attractive, and act equally between p-p, n-n, and p-n (charge independent).'
  ],
  'Nuclear forces short-range, charge independent aur strongly attractive hote hain.',
  'Short range, attractive, and charge independent.'
);

builder.add(
  'Physics', 'A', 'MCQ', 'JEE Main 2024 (27 Jan S1)', 'Electronic Devices (Semiconductors)',
  'A Zener diode is designed to operate primarily in the:',
  ['Reverse breakdown region', 'Forward bias region', 'Cut-off region', 'Saturation region'],
  '1', 0, '',
  [
    'A Zener diode is heavily doped so that it exhibits a sharp breakdown voltage in reverse bias, allowing it to maintain a constant voltage across its terminals as a voltage regulator.'
  ],
  'Zener diode reverse breakdown region me constant voltage regulator ki tarah kaam karta hai.',
  'Reverse breakdown region.'
);

builder.add(
  'Physics', 'A', 'MCQ', 'JEE Main 2023 (10 Apr S2)', 'Rotational Motion & Moment of Inertia',
  'Torque tau is related to angular momentum L by:',
  ['tau = dL / dt', 'tau = L * dt', 'tau = d^2L / dt^2', 'tau = L / t^2'],
  '1', 0, '',
  [
    'Newton second law for rotation: The net external torque acting on a system equals the time rate of change of its angular momentum: tau = dL / dt.'
  ],
  'Rotational analog of F = dp/dt is tau = dL/dt.',
  'tau = dL / dt.'
);

// ==========================================
// PHYSICS - SECTION B (5 Numericals)
// ==========================================
builder.add(
  'Physics', 'B', 'Numerical', 'JEE Main 2024 (30 Jan S1)', 'Current Electricity',
  'A carbon resistor has color bands in order: Yellow, Violet, Brown, and Gold. The resistance in ohms is (47 x 10^1 = 470). The value of R in ohms is ______.',
  [], '470', 0, '470',
  [
    'Color code values: Yellow = 4, Violet = 7, Brown multiplier = 10^1.',
    'Resistance R = 47 * 10^1 = 470 ohm (with +/- 5% tolerance for Gold).'
  ],
  'BBROYGBVGW code: Yellow = 4, Violet = 7, Brown = 10^1 => 470 ohm.',
  'R = 470 ohm.'
);

builder.add(
  'Physics', 'B', 'Numerical', 'JEE Main 2023 (29 Jan S1)', 'Ray & Wave Optics',
  'A double convex lens has both surfaces of radius of curvature 20 cm. If the refractive index of the lens material is 1.5, its focal length in cm is ______.',
  [], '20', 0, '20',
  [
    'Lens maker formula: 1/f = (mu - 1) * (1/R1 - 1/R2).',
    'For equi-convex lens: R1 = +20 cm, R2 = -20 cm, mu = 1.5.',
    '1/f = (1.5 - 1) * (1/20 - (-1/20)) = 0.5 * (2/20) = 0.5 * (1/10) = 1/20 => f = 20 cm.'
  ],
  'Equi-convex lens with mu = 1.5 has f = R = 20 cm.',
  'f = 20 cm.'
);

builder.add(
  'Physics', 'B', 'Numerical', 'JEE Main 2024 (29 Jan S2)', 'Atoms & Nuclei',
  'The energy of an electron in the ground state of hydrogen atom is -13.6 eV. The energy of the electron in its first excited state (n = 2) in eV is (reported as magnitude |E| * 10) ______.',
  [], '34', 0, '34',
  [
    'Bohr energy level formula: E_n = -13.6 / n^2 eV.',
    'First excited state corresponds to n = 2: E_2 = -13.6 / 2^2 = -13.6 / 4 = -3.4 eV.',
    'Reported as |E| * 10 = 3.4 * 10 = 34.'
  ],
  'E2 = -13.6 / 4 = -3.4 eV => 34.',
  '|E|*10 = 34.'
);

builder.add(
  'Physics', 'B', 'Numerical', 'JEE Main 2023 (11 Apr S2)', 'Electrostatics & Capacitance',
  'Three identical capacitors each of capacitance 9 microFarad are connected in series. The equivalent capacitance in microFarad is ______.',
  [], '3', 0, '3',
  [
    'For three identical capacitors in series: C_eq = C / 3.',
    'C_eq = 9 / 3 = 3 microFarad.'
  ],
  'Series: 9 / 3 = 3 microFarad.',
  'C_eq = 3 microFarad.'
);

builder.add(
  'Physics', 'B', 'Numerical', 'JEE Main 2024 (01 Feb S1)', 'Kinematics (Motion in 1D & 2D)',
  'A ball dropped from a tower reaches the ground in 3 seconds. The height of the tower in meters is (take g = 10 m/s^2) ______.',
  [], '45', 0, '45',
  [
    'Equation of motion from rest: h = (1/2) * g * t^2.',
    'h = (1/2) * 10 * (3^2) = 5 * 9 = 45 m.'
  ],
  'h = 1/2 g t^2 = 5 * 9 = 45 m.',
  'h = 45 m.'
);

// ==========================================
// CHEMISTRY - SECTION A (20 MCQs)
// ==========================================
builder.add(
  'Chemistry', 'A', 'MCQ', 'JEE Main 2024 (27 Jan S1)', 'Some Basic Concepts of Chemistry',
  'The mass percentage of carbon in glucose (C6H12O6, molar mass = 180 g/mol) is:',
  ['40%', '50%', '30%', '60%'],
  '1', 0, '',
  [
    'In glucose, there are 6 carbon atoms: mass of C = 6 * 12 = 72 g.',
    'Mass percentage of C = (72 / 180) * 100% = 0.40 * 100% = 40%.'
  ],
  'Mass % of C = (72 / 180) * 100 = 40%.',
  'Carbon % = 40%.'
);

builder.add(
  'Chemistry', 'A', 'MCQ', 'JEE Main 2023 (29 Jan S1)', 'Structure of Atom',
  'The maximum number of electrons in an atom with quantum numbers n = 4 and m_s = +1/2 is:',
  ['16', '32', '8', '4'],
  '1', 0, '',
  [
    'Total number of electrons in shell n = 4 is 2 * n^2 = 2 * 4^2 = 32 electrons.',
    'Exactly half of these electrons have spin m_s = +1/2.',
    'Number of electrons = 32 / 2 = 16.'
  ],
  'Shell n=4 me total 32 electrons hote hain, jinme se 16 ka spin +1/2 aur 16 ka -1/2 hota hai.',
  'Electrons with m_s = +1/2 is 16.'
);

builder.add(
  'Chemistry', 'A', 'MCQ', 'JEE Main 2024 (30 Jan S2)', 'Classification of Elements & Periodicity',
  'Which of the following elements has the highest first ionization enthalpy?',
  ['Helium (He)', 'Neon (Ne)', 'Argon (Ar)', 'Fluorine (F)'],
  '1', 0, '',
  [
    'Helium has the smallest atomic radius and a completely filled 1s2 subshell very close to the nucleus.',
    'It possesses the highest first ionization enthalpy (2372 kJ/mol) of all elements in the periodic table.'
  ],
  'Periodic table me sabse highest first ionization enthalpy Helium (He) ki hoti hai.',
  'Highest IE: Helium (He).'
);

builder.add(
  'Chemistry', 'A', 'MCQ', 'JEE Main 2023 (10 Apr S1)', 'Chemical Bonding & Molecular Structure',
  'Which of the following molecules has a square planar shape according to VSEPR theory?',
  ['XeF4', 'SF4', 'SiF4', 'BF4^(-)'],
  '1', 0, '',
  [
    'In XeF4, xenon has 8 valence electrons. It forms 4 single bonds with fluorine and has 2 lone pairs.',
    'Steric number = 4 bond pairs + 2 lone pairs = 6 (sp3d2 hybridization).',
    'With 2 axial lone pairs, the molecular geometry is square planar.'
  ],
  'XeF4 me 4 bond pairs + 2 lone pairs hote hain => sp3d2, Square planar geometry.',
  'XeF4 is square planar.'
);

builder.add(
  'Chemistry', 'A', 'MCQ', 'JEE Main 2024 (31 Jan S1)', 'Chemical Thermodynamics',
  'For an endothermic reaction (Delta H > 0) to be spontaneous at all temperatures, the entropy change Delta S must be:',
  ['Positive and T * Delta S > Delta H', 'Negative', 'Zero', 'Cannot be spontaneous at all temperatures'],
  '1', 0, '',
  [
    'Delta G = Delta H - T * Delta S.',
    'If Delta H > 0, Delta G can only be negative (< 0) if Delta S is positive (> 0) and the temperature T is high enough such that T * Delta S > Delta H.'
  ],
  'Endothermic reaction sirf high temperature par spontaneous ho sakti hai jab Delta S positive ho aur T*Delta S > Delta H ho.',
  'Positive and T*Delta S > Delta H.'
);

builder.add(
  'Chemistry', 'A', 'MCQ', 'JEE Main 2023 (11 Apr S1)', 'Chemical & Ionic Equilibrium',
  'The pH of a buffer solution prepared by mixing equal volumes of 0.1 M CH3COOH (pKa = 4.74) and 0.1 M CH3COONa is:',
  ['4.74', '7.00', '5.74', '3.74'],
  '1', 0, '',
  [
    'Henderson-Hasselbalch equation: pH = pKa + log([Salt] / [Acid]).',
    'Since [Salt] = [Acid] = 0.1 M, log(1) = 0.',
    'Therefore pH = pKa = 4.74.'
  ],
  'Equal concentration of salt and acid hone par log(1) = 0, so pH = pKa = 4.74.',
  'pH = 4.74.'
);

builder.add(
  'Chemistry', 'A', 'MCQ', 'JEE Main 2024 (27 Jan S2)', 'Solutions',
  'The unit of molal depression constant (cryoscopic constant Kf) is:',
  ['K kg mol^(-1)', 'K mol kg^(-1)', 'kg mol^(-1) K^(-1)', 'K kg^(-1) mol'],
  '1', 0, '',
  [
    'Delta T_f = K_f * m => K_f = Delta T_f / m.',
    'Unit of Delta T_f is K, and unit of molality m is mol/kg.',
    'Unit of K_f = K / (mol/kg) = K kg mol^(-1).'
  ],
  'Kf unit = K / (mol/kg) = K kg mol^(-1).',
  'Unit of Kf = K kg mol^(-1).'
);

builder.add(
  'Chemistry', 'A', 'MCQ', 'JEE Main 2023 (25 Jan S1)', 'Electrochemistry',
  'In the electrochemical cell Zn | Zn^(2+) || Cu^(2+) | Cu, the salt bridge maintains electrical neutrality by allowing the flow of:',
  ['Ions between the two half-cells', 'Electrons from cathode to anode', 'Electrons from anode to cathode', 'Metallic atoms'],
  '1', 0, '',
  [
    'The salt bridge contains an inert electrolyte (like KCl or KNO3 in agar-agar).',
    'It allows migration of anions towards the anode compartment and cations towards the cathode compartment, preventing charge accumulation and maintaining electrical neutrality.'
  ],
  'Salt bridge ions ke movement se internal circuit complete karta hai aur neutrality maintain karta hai.',
  'Flow of ions between the two half-cells.'
);

builder.add(
  'Chemistry', 'A', 'MCQ', 'JEE Main 2024 (01 Feb S1)', 'Chemical Kinetics',
  'For a reaction, the plot of ln(k) versus 1/T gives a straight line with a slope equal to:',
  ['-Ea / R', 'Ea / R', '-Ea / (2.303 R)', 'Ea * R'],
  '1', 0, '',
  [
    'Arrhenius equation in logarithmic form: ln(k) = ln(A) - (Ea / R) * (1/T).',
    'Plotting ln(k) (y-axis) against 1/T (x-axis) yields a straight line with slope m = -Ea / R.'
  ],
  'ln k vs 1/T slope = -Ea / R. (Agar log10 k ho toh -Ea / 2.303R hota hai).',
  'Slope = -Ea / R.'
);

builder.add(
  'Chemistry', 'A', 'MCQ', 'JEE Main 2023 (13 Apr S1)', 'Coordination Compounds',
  'Which of the following ligands is a strong field ligand according to the spectrochemical series?',
  ['CN^(-)', 'Cl^(-)', 'F^(-)', 'H2O'],
  '1', 0, '',
  [
    'According to the spectrochemical series: I- < Br- < SCN- < Cl- < F- < OH- < C2O4(2-) < H2O < NCS- < edta4- < NH3 < en < CN- < CO.',
    'Cyanide ion (CN-) is a very strong field ligand producing large crystal field splitting.'
  ],
  'Spectrochemical series me CN- aur CO sabse strong field ligands hote hain.',
  'CN^(-) is a strong field ligand.'
);

builder.add(
  'Chemistry', 'A', 'MCQ', 'JEE Main 2024 (29 Jan S1)', 'd- & f-Block Elements',
  'Transition metals and their compounds exhibit remarkable catalytic properties primarily because of their ability to:',
  ['Adopt multiple variable oxidation states and form complexes', 'Have high melting points', 'Have low ionization enthalpies', 'Possess diamagnetic character'],
  '1', 0, '',
  [
    'Transition elements have partially filled (n-1)d orbitals that allow them to easily switch between variable oxidation states, form unstable intermediates, and provide reaction pathways with lower activation energies.'
  ],
  'Variable oxidation states aur complexes banane ki ability transition metals ko best catalysts banati hai.',
  'Adopt multiple oxidation states.'
);

builder.add(
  'Chemistry', 'A', 'MCQ', 'JEE Main 2023 (08 Apr S2)', 'p-Block Elements',
  'Which halogen shows only one oxidation state (-1) in its compounds?',
  ['Fluorine', 'Chlorine', 'Bromine', 'Iodine'],
  '1', 0, '',
  [
    'Fluorine is the most electronegative element and lacks d-orbitals in its valence shell (n = 2).',
    'Hence it cannot expand its octet and shows only a -1 oxidation state in its compounds.'
  ],
  'Fluorine sabse electronegative hai aur d-orbitals absent hote hain, isliye sirf -1 oxidation state show karta hai.',
  'Fluorine shows only -1.'
);

builder.add(
  'Chemistry', 'A', 'MCQ', 'JEE Main 2024 (30 Jan S1)', 'Purification & Organic Chemistry Basics',
  'The Lassaigne extract of an organic compound containing nitrogen and sulfur gives a blood-red color with FeCl3 due to the formation of:',
  ['[Fe(SCN)]^(2+)', '[Fe(CN)6]^(4-)', 'Fe4[Fe(CN)6]3', 'FeS'],
  '1', 0, '',
  [
    'When both N and S are present, sodium fusion forms sodium thiocyanate: Na + C + N + S -> NaSCN.',
    'Upon addition of Fe^(3+), a deep blood-red complex ion [Fe(SCN)]^(2+) (ferric thiocyanate) is formed.'
  ],
  'N aur S dono present hone par NaSCN banta hai jo Fe3+ ke sath blood-red [Fe(SCN)]2+ banata hai.',
  '[Fe(SCN)]^(2+) causes blood-red color.'
);

builder.add(
  'Chemistry', 'A', 'MCQ', 'JEE Main 2023 (24 Jan S2)', 'Hydrocarbons',
  'Hydration of propyne in the presence of dilute H2SO4 and HgSO4 at 60 deg C yields:',
  ['Acetone (Propanone)', 'Propanal', 'Propanoic acid', 'Propan-2-ol'],
  '1', 0, '',
  [
    'Kucherov reaction: Addition of water to propyne (CH3-C#CH) follows Markovnikov rule.',
    'Forms an unstable enol intermediate: CH3-C(OH)=CH2.',
    'Tautomerization rapidly converts the enol into stable acetone: CH3-CO-CH3.'
  ],
  'Propyne + H2O / HgSO4 + H2SO4 -> Acetone (Kucherov reaction).',
  'Acetone (Propanone).'
);

builder.add(
  'Chemistry', 'A', 'MCQ', 'JEE Main 2024 (31 Jan S2)', 'Haloalkanes & Haloarenes',
  'In the SN2 mechanism, the reaction proceeds with:',
  ['Complete inversion of configuration (Walden inversion)', 'Complete retention of configuration', 'Racemization', 'Formation of free carbocation'],
  '1', 0, '',
  [
    'SN2 involves backside attack of the nucleophile on the carbon atom while the leaving group departs from the opposite face in a concerted step.',
    'This results in 100% inversion of stereochemical configuration, known as Walden inversion.'
  ],
  'SN2 mechanism concerted backside attack se hota hai jisse 100% Walden inversion milta hai.',
  'Walden inversion of configuration.'
);

builder.add(
  'Chemistry', 'A', 'MCQ', 'JEE Main 2023 (25 Jan S2)', 'Alcohols, Phenols & Ethers',
  'When phenol is treated with bromine water (aqueous Br2), the white precipitate formed is:',
  ['2,4,6-tribromophenol', '2-bromophenol', '4-bromophenol', '2,6-dibromophenol'],
  '1', 0, '',
  [
    'In aqueous solution, phenol ionizes to form phenoxide ion, which powerfully activates the benzene ring at ortho and para positions.',
    'Bromination occurs at all available activated positions (2, 4, and 6) to yield a white precipitate of 2,4,6-tribromophenol.'
  ],
  'Bromine water ke sath phenol white ppt of 2,4,6-tribromophenol banata hai.',
  '2,4,6-tribromophenol.'
);

builder.add(
  'Chemistry', 'A', 'MCQ', 'JEE Main 2024 (01 Feb S2)', 'Aldehydes, Ketones & Carboxylic Acids',
  'The reaction of an aldehyde with Tollens reagent produces a shining silver mirror due to the formation of:',
  ['Elemental Silver (Ag)', 'Silver oxide (Ag2O)', 'Silver chloride (AgCl)', 'Silver nitrate (AgNO3)'],
  '1', 0, '',
  [
    'Tollens reagent contains ammoniacal silver nitrate [Ag(NH3)2]^+.',
    'Aldehydes reduce Ag^(+) to metallic silver (Ag), which coats the inner walls of the test tube as a brilliant silver mirror: RCHO + 2[Ag(NH3)2]^+ + 3OH^- -> RCOO^- + 2Ag + 4NH3 + 2H2O.'
  ],
  'Silver mirror test me Ag+ reduce hoke metallic Ag banata hai.',
  'Metallic Silver (Ag).'
);

builder.add(
  'Chemistry', 'A', 'MCQ', 'JEE Main 2023 (11 Apr S2)', 'Amines',
  'Hoffmann bromamide degradation reaction converts an amide into a primary amine containing:',
  ['One carbon atom less than the original amide', 'One carbon atom more than the original amide', 'Same number of carbon atoms', 'Double the carbon atoms'],
  '1', 0, '',
  [
    'Hoffmann bromamide degradation: R-CONH2 + Br2 + 4 NaOH -> R-NH2 + Na2CO3 + 2 NaBr + 2 H2O.',
    'The carbonyl carbon is eliminated as carbonate, yielding an amine with one less carbon atom.'
  ],
  'Hoffmann bromamide reaction me carbonyl carbon nikal jata hai, amine me 1 carbon less hota hai.',
  'One carbon atom less than the amide.'
);

builder.add(
  'Chemistry', 'A', 'MCQ', 'JEE Main 2024 (27 Jan S1)', 'Biomolecules',
  'Which of the following nitrogenous bases is present in RNA but absent in DNA?',
  ['Uracil', 'Thymine', 'Cytosine', 'Guanine'],
  '1', 0, '',
  [
    'DNA contains adenine (A), guanine (G), cytosine (C), and thymine (T).',
    'In RNA, thymine is replaced by uracil (U).'
  ],
  'RNA me Thymine ki jagah Uracil hota hai.',
  'Uracil is present in RNA.'
);

builder.add(
  'Chemistry', 'A', 'MCQ', 'JEE Main 2023 (30 Jan S1)', 'Chemical & Ionic Equilibrium',
  'For a sparingly soluble salt of type AB2, the relationship between solubility product Ksp and molar solubility s is:',
  ['Ksp = 4 * s^3', 'Ksp = s^2', 'Ksp = 27 * s^4', 'Ksp = 2 * s^2'],
  '1', 0, '',
  [
    'Dissociation: AB2 <=> A^(2+) + 2 B^(-).',
    '[A^(2+)] = s, [B^(-)] = 2s.',
    'Ksp = [A^(2+)] * [B^(-)]^2 = s * (2s)^2 = s * 4s^2 = 4s^3.'
  ],
  'AB2 salt ke liye Ksp = s * (2s)^2 = 4 s^3.',
  'Ksp = 4 * s^3.'
);

// ==========================================
// CHEMISTRY - SECTION B (5 Numericals)
// ==========================================
builder.add(
  'Chemistry', 'B', 'Numerical', 'JEE Main 2024 (27 Jan S2)', 'Solutions',
  'A solution contains 1 mole of ethanol and 4 moles of water. The mole fraction of ethanol in the solution (reported as x * 10) is ______.',
  [], '2', 0, '2',
  [
    'Total moles = 1 + 4 = 5 moles.',
    'Mole fraction of ethanol = 1 / 5 = 0.20.',
    'Reported as x * 10 = 0.20 * 10 = 2.'
  ],
  'Mole fraction = 1 / 5 = 0.2. Times 10 = 2.',
  'Mole fraction = 2.'
);

builder.add(
  'Chemistry', 'B', 'Numerical', 'JEE Main 2024 (29 Jan S1)', 'Electrochemistry',
  'The oxidation state of sulfur in Caro acid (peroxomonosulfuric acid, H2SO5) is ______.',
  [], '6', 0, '6',
  [
    'Caro acid structure contains one peroxo linkage (-O-O-).',
    'Oxidation states: 2 H (+1), 3 regular O (-2), 2 peroxo O (-1).',
    '2(+1) + x + 3(-2) + 2(-1) = 0 => 2 + x - 6 - 2 = 0 => x - 6 = 0 => x = +6.',
    'Maximum covalency/oxidation state of sulfur is +6.'
  ],
  'Caro acid (H2SO5) me ek peroxy bond hota hai! Direct formula se 8 lagta hai, par maximum oxidation state +6 hi hoti hai.',
  'Oxidation state = 6.'
);

builder.add(
  'Chemistry', 'B', 'Numerical', 'JEE Main 2024 (29 Jan S1)', 'Chemical Kinetics',
  'The half-life of a radioactive sample is 10 days. The percentage of initial activity remaining after 30 days is ______.',
  [], '12', 0, '12',
  [
    'Number of half-lives n = 30 / 10 = 3.',
    'Remaining fraction = (1/2)^3 = 1/8 = 12.5%.',
    'Rounding to nearest integer gives 12 (or 13; 12.5).'
  ],
  '3 half-lives baad 1/8 = 12.5% bachta hai => 12.',
  'Remaining % = 12.'
);

builder.add(
  'Chemistry', 'B', 'Numerical', 'JEE Main 2023 (10 Apr S1)', 'Structure of Atom',
  'The number of radial nodes in a 4p orbital is ______.',
  [], '2', 0, '2',
  [
    'Formula for radial nodes = n - l - 1.',
    'For 4p orbital: n = 4 and l = 1.',
    'Radial nodes = 4 - 1 - 1 = 2.'
  ],
  'Radial nodes = n - l - 1 = 4 - 1 - 1 = 2.',
  'Radial nodes = 2.'
);

builder.add(
  'Chemistry', 'B', 'Numerical', 'JEE Main 2024 (01 Feb S1)', 'Coordination Compounds',
  'The number of unpaired electrons in high-spin octahedral complex [Mn(H2O)6]^(2+) (atomic number of Mn = 25) is ______.',
  [], '5', 0, '5',
  [
    'Mn^(2+) has configuration [Ar] 3d^5.',
    'H2O is a weak field ligand, so no pairing occurs (high-spin complex t2g^3 eg^2).',
    'All 5 electrons in the 3d subshell remain unpaired.'
  ],
  'Mn2+ d5 weak field ligand me 5 unpaired electrons rakhta hai.',
  'Unpaired electrons = 5.'
);

// ==========================================
// MATHEMATICS - SECTION A (20 MCQs)
// ==========================================
builder.add(
  'Mathematics', 'A', 'MCQ', 'JEE Main 2024 (27 Jan S1)', 'Matrices & Determinants',
  'If A is an orthogonal matrix, then the determinant value |A| can only be:',
  ['+1 or -1', '0', 'Any positive real number', 'Only +1'],
  '1', 0, '',
  [
    'For an orthogonal matrix, A * A^T = I.',
    'Taking determinant: |A * A^T| = |A| * |A^T| = |A|^2 = |I| = 1.',
    'Therefore |A| = +1 or -1.'
  ],
  'Orthogonal matrix: A * A^T = I => |A|^2 = 1 => |A| = +1 or -1.',
  '|A| = +1 or -1.'
);

builder.add(
  'Mathematics', 'A', 'MCQ', 'JEE Main 2023 (25 Jan S2)', 'Vectors & 3D Geometry',
  'The distance of the point (2, 3, 4) from the xy-plane is:',
  ['4 units', '2 units', '3 units', 'sqrt(29) units'],
  '1', 0, '',
  [
    'Equation of xy-plane is z = 0.',
    'The perpendicular distance of a point (x, y, z) from the xy-plane is |z|.',
    'Here z = 4, so distance = 4 units.'
  ],
  'xy-plane se distance |z| coordinate hota hai: |4| = 4.',
  'Distance = 4 units.'
);

builder.add(
  'Mathematics', 'A', 'MCQ', 'JEE Main 2024 (30 Jan S1)', 'Definite Integrals & Area under Curves',
  'The value of the definite integral I = int_0^(pi/4) ln(1 + tan x) dx is:',
  ['(pi / 8) * ln 2', '(pi / 4) * ln 2', 'pi * ln 2', '0'],
  '1', 0, '',
  [
    'Using King property int_0^a f(x) dx = int_0^a f(a - x) dx with a = pi/4.',
    'tan(pi/4 - x) = (1 - tan x) / (1 + tan x).',
    '1 + tan(pi/4 - x) = 1 + (1 - tan x)/(1 + tan x) = 2 / (1 + tan x).',
    'I = int_0^(pi/4) ln(2 / (1 + tan x)) dx = int_0^(pi/4) [ ln 2 - ln(1 + tan x) ] dx = (pi/4)*ln 2 - I.',
    '2I = (pi/4) * ln 2 => I = (pi / 8) * ln 2.'
  ],
  'Standard King property result: int_0^(pi/4) ln(1 + tan x) dx = (pi/8) ln 2.',
  'I = (pi / 8) * ln 2.'
);

builder.add(
  'Mathematics', 'A', 'MCQ', 'JEE Main 2023 (29 Jan S1)', 'Differential Equations',
  'The degree of the differential equation d^2y/dx^2 + sin(dy/dx) = 0 is:',
  ['Not defined', '1', '2', '0'],
  '1', 0, '',
  [
    'Degree of a differential equation is the power of the highest order derivative when the equation is a polynomial in its derivatives.',
    'Since sin(dy/dx) involves a transcendental function of derivative dy/dx, the equation cannot be expressed as a polynomial in derivatives.',
    'Hence the degree is not defined.'
  ],
  'Derivatives trigonometric function ke andar hone par degree NOT DEFINED hoti hai.',
  'Degree is not defined.'
);

builder.add(
  'Mathematics', 'A', 'MCQ', 'JEE Main 2024 (29 Jan S2)', 'Sequences & Series',
  'If the arithmetic mean of two numbers a and b is 9 and their geometric mean is 4, then a and b are roots of:',
  ['x^2 - 18x + 16 = 0', 'x^2 - 9x + 16 = 0', 'x^2 - 18x + 4 = 0', 'x^2 - 9x + 4 = 0'],
  '1', 0, '',
  [
    'AM = (a + b) / 2 = 9 => a + b = 18 (sum of roots).',
    'GM = sqrt(a * b) = 4 => a * b = 16 (product of roots).',
    'Quadratic equation is x^2 - (sum)x + (product) = x^2 - 18x + 16 = 0.'
  ],
  'Sum = 2 * AM = 18, Product = GM^2 = 16. Equation: x^2 - 18x + 16 = 0.',
  'x^2 - 18x + 16 = 0.'
);

builder.add(
  'Mathematics', 'A', 'MCQ', 'JEE Main 2023 (11 Apr S1)', 'Permutations & Combinations',
  'The value of ^nC_r + ^nC_(r - 1) is equal to:',
  ['^(n + 1)C_r', '^(n + 1)C_(r - 1)', '^nC_(r + 1)', '^(n - 1)C_r'],
  '1', 0, '',
  [
    'Pascal identity for combinations: ^nC_r + ^nC_(r - 1) = ^(n + 1)C_r.'
  ],
  'Pascal rule: nCr + nC(r-1) = (n+1)Cr.',
  '^(n + 1)C_r.'
);

builder.add(
  'Mathematics', 'A', 'MCQ', 'JEE Main 2024 (31 Jan S1)', 'Binomial Theorem',
  'The number of terms in the expansion of (x + a)^n + (x - a)^n is (when n is odd):',
  ['(n + 1) / 2', 'n / 2', 'n + 1', 'n'],
  '1', 0, '',
  [
    'When n is odd, the expansion has (n + 1) terms.',
    'Odd powers of a cancel out, leaving exactly half of the total terms: (n + 1) / 2 terms.'
  ],
  'When n is odd, (x+a)^n + (x-a)^n has (n + 1) / 2 terms.',
  '(n + 1) / 2.'
);

builder.add(
  'Mathematics', 'A', 'MCQ', 'JEE Main 2023 (24 Jan S1)', 'Complex Numbers & Quadratic Equations',
  'If z = x + i*y and |z| = 1, then the complex number (z - 1) / (z + 1) (for z != -1) is:',
  ['Purely imaginary', 'Purely real', 'Zero', 'Has modulus 2'],
  '1', 0, '',
  [
    'Let z = e^(i*theta).',
    '(z - 1) / (z + 1) = (e^(i*theta) - 1) / (e^(i*theta) + 1) = (2i * sin(theta/2) * e^(i*theta/2)) / (2 * cos(theta/2) * e^(i*theta/2)) = i * tan(theta/2).',
    'Since the real part is zero, (z - 1)/(z + 1) is purely imaginary.'
  ],
  'z = e^(i theta) put karne par i * tan(theta/2) banta hai, jo purely imaginary hai.',
  'Purely imaginary.'
);

builder.add(
  'Mathematics', 'A', 'MCQ', 'JEE Main 2024 (01 Feb S1)', 'Limits, Continuity & Differentiability',
  'The value of lim_(x -> 0) [ (a^x - 1) / x ] is:',
  ['ln a', 'a', '1', '1 / ln a'],
  '1', 0, '',
  [
    'Standard limit formula: lim_(x -> 0) (a^x - 1) / x = ln a (for a > 0).'
  ],
  'Standard formula: lim (a^x - 1)/x = ln a.',
  'Limit = ln a.'
);

builder.add(
  'Mathematics', 'A', 'MCQ', 'JEE Main 2023 (10 Apr S2)', 'Application of Derivatives',
  'The slope of the tangent to the curve y = e^(2x) at the point where x = 0 is:',
  ['2', '1', 'e', '0'],
  '1', 0, '',
  [
    'dy/dx = 2 * e^(2x).',
    'At x = 0: dy/dx = 2 * e^0 = 2 * 1 = 2.'
  ],
  'dy/dx = 2 e^(2x). At x=0, slope = 2.',
  'Slope = 2.'
);

builder.add(
  'Mathematics', 'A', 'MCQ', 'JEE Main 2024 (27 Jan S2)', 'Coordinate Geometry: Straight Lines & Circles',
  'The condition for two lines y = m1*x + c1 and y = m2*x + c2 to be perpendicular to each other is:',
  ['m1 * m2 = -1', 'm1 = m2', 'm1 * m2 = 1', 'm1 + m2 = 0'],
  '1', 0, '',
  [
    'Two non-vertical lines are perpendicular if and only if the product of their slopes is -1: m1 * m2 = -1.'
  ],
  'Perpendicular lines: m1 * m2 = -1.',
  'm1 * m2 = -1.'
);

builder.add(
  'Mathematics', 'A', 'MCQ', 'JEE Main 2023 (31 Jan S1)', 'Conic Sections',
  'The eccentricity of a rectangular hyperbola is always equal to:',
  ['sqrt(2)', '2', '1', '1 / sqrt(2)'],
  '1', 0, '',
  [
    'In a rectangular (equilateral) hyperbola, the lengths of transverse and conjugate axes are equal: a = b.',
    'Eccentricity e = sqrt(1 + b^2 / a^2) = sqrt(1 + 1) = sqrt(2).'
  ],
  'Rectangular hyperbola (x^2 - y^2 = a^2) ki eccentricity hamesha sqrt(2) hoti hai.',
  'e = sqrt(2).'
);

builder.add(
  'Mathematics', 'A', 'MCQ', 'JEE Main 2024 (30 Jan S2)', 'Probability',
  'If A and B are independent events with P(A) = 0.3 and P(B) = 0.4, then P(A cap B) is:',
  ['0.12', '0.70', '0.10', '0.50'],
  '1', 0, '',
  [
    'For independent events: P(A cap B) = P(A) * P(B).',
    'P(A cap B) = 0.3 * 0.4 = 0.12.'
  ],
  'Independent events: P(A cap B) = P(A) * P(B) = 0.12.',
  'P(A cap B) = 0.12.'
);

builder.add(
  'Mathematics', 'A', 'MCQ', 'JEE Main 2023 (08 Apr S1)', 'Trigonometric Functions',
  'The value of tan(75 deg) is:',
  ['2 + sqrt(3)', '2 - sqrt(3)', 'sqrt(3) + 1', 'sqrt(3) - 1'],
  '1', 0, '',
  [
    'tan(75 deg) = tan(45 deg + 30 deg) = (tan 45 + tan 30) / (1 - tan 45 * tan 30).',
    '= (1 + 1/sqrt(3)) / (1 - 1/sqrt(3)) = (sqrt(3) + 1) / (sqrt(3) - 1).',
    'Rationalizing: (sqrt(3) + 1)^2 / (3 - 1) = (3 + 1 + 2*sqrt(3)) / 2 = 2 + sqrt(3).'
  ],
  'tan(75) = (sqrt(3)+1)/(sqrt(3)-1) = 2 + sqrt(3).',
  'tan(75 deg) = 2 + sqrt(3).'
);

builder.add(
  'Mathematics', 'A', 'MCQ', 'JEE Main 2024 (01 Feb S2)', 'Sets, Relations & Functions',
  'A function f: A -> B is said to be bijective if it is:',
  ['Both one-one (injective) and onto (surjective)', 'Only one-one', 'Only onto', 'Neither one-one nor onto'],
  '1', 0, '',
  [
    'By definition, a bijective function (or one-to-one correspondence) is a mapping that is both injective (one-to-one) and surjective (onto).'
  ],
  'Bijective = Injective (one-one) + Surjective (onto).',
  'Both one-one and onto.'
);

builder.add(
  'Mathematics', 'A', 'MCQ', 'JEE Main 2023 (13 Apr S1)', 'Vectors & 3D Geometry',
  'If a . b = 0 and a x b = 0 for two vectors a and b, then:',
  ['At least one of the vectors a or b is the zero vector', 'a is perpendicular to b', 'a is parallel to b', 'a and b are unit vectors'],
  '1', 0, '',
  [
    'a . b = 0 implies either a = 0, b = 0, or theta = 90 deg.',
    'a x b = 0 implies either a = 0, b = 0, or theta = 0 deg / 180 deg.',
    'Since theta cannot simultaneously be 90 deg and 0 deg, at least one of the vectors must be the zero vector.'
  ],
  'Dot aur Cross dono ek sath 0 sirf tab ho sakte hain jab kam se kam ek vector null vector ho.',
  'At least one vector is zero.'
);

builder.add(
  'Mathematics', 'A', 'MCQ', 'JEE Main 2024 (27 Jan S1)', 'Definite Integrals & Area under Curves',
  'The area of the region bounded by the curve y = x^2 and the line y = 4 is:',
  ['32 / 3', '16 / 3', '8 / 3', '64 / 3'],
  '1', 0, '',
  [
    'By symmetry about y-axis: Area = 2 * int_0^4 sqrt(y) dy = 2 * [ (2/3) * y^(3/2) ]_0^4 = (4/3) * (4^(3/2)) = (4/3) * 8 = 32/3.'
  ],
  'Area = 2 * int_0^4 sqrt(y) dy = 4/3 * 8 = 32 / 3.',
  'Area = 32 / 3.'
);

builder.add(
  'Mathematics', 'A', 'MCQ', 'JEE Main 2023 (25 Jan S1)', 'Differential Equations',
  'The differential equation representing all non-vertical straight lines passing through the origin y = m*x is:',
  ['x * (dy/dx) - y = 0', 'dy/dx + y = 0', 'y * (dy/dx) - x = 0', 'd^2y/dx^2 = 1'],
  '1', 0, '',
  [
    'Given family y = m * x.',
    'Differentiating: dy/dx = m.',
    'Substituting m = y / x into derivative: dy/dx = y / x => x * (dy/dx) - y = 0.'
  ],
  'y = m x => m = dy/dx. Substituting gives x dy/dx - y = 0.',
  'x dy/dx - y = 0.'
);

builder.add(
  'Mathematics', 'A', 'MCQ', 'JEE Main 2024 (30 Jan S1)', 'Complex Numbers & Quadratic Equations',
  'The value of (1 + i)^4 is:',
  ['-4', '4', '-4i', '4i'],
  '1', 0, '',
  [
    '(1 + i)^2 = 1 + 2i + i^2 = 2i.',
    '(1 + i)^4 = ((1 + i)^2)^2 = (2i)^2 = 4 * i^2 = -4.'
  ],
  '(1 + i)^2 = 2i. (2i)^2 = -4.',
  'Value = -4.'
);

builder.add(
  'Mathematics', 'A', 'MCQ', 'JEE Main 2023 (24 Jan S2)', 'Limits, Continuity & Differentiability',
  'The derivative of sin(x^2) with respect to x is:',
  ['2x * cos(x^2)', 'cos(x^2)', 'x^2 * cos(x^2)', '2 * sin x * cos x'],
  '1', 0, '',
  [
    'Using chain rule: d/dx [ sin(x^2) ] = cos(x^2) * d/dx(x^2) = 2x * cos(x^2).'
  ],
  'Chain rule: cos(x^2) * 2x = 2x cos(x^2).',
  'Derivative = 2x cos(x^2).'
);

// ==========================================
// MATHEMATICS - SECTION B (5 Numericals)
// ==========================================
builder.add(
  'Mathematics', 'B', 'Numerical', 'JEE Main 2024 (27 Jan S2)', 'Matrices & Determinants',
  'If A is a 2 x 2 matrix such that A^2 = 0 (nilpotent of index 2), then the determinant |A| is ______.',
  [], '0', 0, '0',
  [
    '|A^2| = |A|^2 = |0| = 0 => |A| = 0.'
  ],
  'Nilpotent matrix ka determinant hamesha 0 hota hai.',
  '|A| = 0.'
);

builder.add(
  'Mathematics', 'B', 'Numerical', 'JEE Main 2023 (30 Jan S1)', 'Vectors & 3D Geometry',
  'The length of the vector a = 2i + 3j + 6k is ______.',
  [], '7', 0, '7',
  [
    '|a| = sqrt(2^2 + 3^2 + 6^2) = sqrt(4 + 9 + 36) = sqrt(49) = 7.'
  ],
  'Magnitude = sqrt(4 + 9 + 36) = sqrt(49) = 7.',
  '|a| = 7.'
);

builder.add(
  'Mathematics', 'B', 'Numerical', 'JEE Main 2024 (29 Jan S1)', 'Sequences & Series',
  'If the 3rd term of a GP is 4, then the product of its first 5 terms is 4^k. The value of k is ______.',
  [], '5', 0, '5',
  [
    'Let the 5 terms of GP be a/r^2, a/r, a, a*r, a*r^2.',
    'Product = (a/r^2) * (a/r) * a * (a*r) * (a*r^2) = a^5.',
    'Given 3rd term is a = 4.',
    'Product = 4^5 => k = 5.'
  ],
  'First 5 terms product = (3rd term)^5 = 4^5 => k = 5.',
  'k = 5.'
);

builder.add(
  'Mathematics', 'B', 'Numerical', 'JEE Main 2023 (11 Apr S2)', 'Coordinate Geometry: Straight Lines & Circles',
  'The center of the circle x^2 + y^2 - 8x - 10y + 16 = 0 is (h, k). The value of (h + k) is ______.',
  [], '9', 0, '9',
  [
    'General form x^2 + y^2 + 2gx + 2fy + c = 0 has center (-g, -f).',
    'Here 2g = -8 => g = -4 => -g = 4.',
    '2f = -10 => f = -5 => -f = 5.',
    'Center is (4, 5). Sum h + k = 4 + 5 = 9.'
  ],
  'Center = (4, 5). h + k = 9.',
  'h + k = 9.'
);

builder.add(
  'Mathematics', 'B', 'Numerical', 'JEE Main 2024 (01 Feb S2)', 'Application of Derivatives',
  'The maximum value of f(x) = -x^2 + 6x - 4 is ______.',
  [], '5', 0, '5',
  [
    'Completing square: f(x) = -(x^2 - 6x + 9) - 4 + 9 = -(x - 3)^2 + 5.',
    'Maximum value occurs at x = 3, which is 5.'
  ],
  'f(x) = -(x - 3)^2 + 5. Max value = 5.',
  'Max value = 5.'
);

module.exports = {
  SET_10_QUESTIONS: builder.getQuestions()
};
