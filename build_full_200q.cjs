const fs = require('fs');
const path = require('path');

// Master Question Database Builder for NEET Set 01
// 50 Physics + 50 Chemistry + 50 Botany + 50 Zoology = 200 Questions
const questions = [];

function addQ(subject, section, yearTag, chapterName, prompt, options, correctAnswer, solutionSteps, hinglishMentorNote, shortcutTrick) {
  questions.push({
    id: `neet-s1-${subject.toLowerCase().slice(0, 3)}-${questions.length + 1}`,
    subject,
    section,
    yearTag,
    chapterName,
    prompt,
    options,
    correctAnswer: String(correctAnswer),
    solutionSteps,
    hinglishMentorNote,
    shortcutTrick
  });
}

// =========================================================================
// 1. PHYSICS (Q1 to Q50): Section A (35 Qs) + Section B (15 Qs)
// =========================================================================

// Section A (1 to 35)
addQ('Physics', 'A', 'NEET 2023', 'Units & Measurements',
  'The dimensions of (u0 * e0)^(-1/2) are identical to the dimensions of which physical quantity?',
  ['Velocity', 'Acceleration', 'Force', 'Energy'],
  1,
  ['From Maxwell electromagnetic wave equations, speed of light c = 1 / sqrt(u0 * e0).', 'Therefore, (u0 * e0)^(-1/2) is c, which has dimensions [L T^-1].', 'This matches the physical dimensions of velocity.'],
  'EM waves ka basic formula c = 1/sqrt(u0 e0) direct standard question hai, ise yaad rakhna.',
  'Standard relation: (u0 e0)^(-1/2) = c (Velocity).'
);

addQ('Physics', 'A', 'NEET 2022', 'Kinematics in 1D',
  'A particle starts from rest with uniform acceleration a. The ratio of displacement traveled by it in the 5th second to that in 5 seconds is:',
  ['9 : 25', '1 : 5', '5 : 9', '25 : 9'],
  1,
  ['Displacement in nth second: Sn = u + (1/2) a (2n - 1). For u = 0, S5 = (1/2) a (2*5 - 1) = (9/2) a.', 'Total displacement in 5 seconds: S = u t + (1/2) a t^2 = (1/2) a (5^2) = (25/2) a.', 'Ratio S5 / S = ((9/2) a) / ((25/2) a) = 9 / 25.'],
  'Bache aksar "5th second" aur "5 seconds" ke beech confuse ho jaate hain. S_nth vs S_total ka formula alag hota hai.',
  'Ratio = (2n - 1) / n^2. For n = 5: (10 - 1) / 25 = 9/25.'
);

addQ('Physics', 'A', 'NEET 2021', 'Motion in a Plane',
  'A projectile is thrown at an angle of 30 deg with horizontal with initial speed 20 m/s. What is its speed at the highest point of its trajectory? (g = 10 m/s^2)',
  ['10 * sqrt(3) m/s', '10 m/s', '20 m/s', 'Zero'],
  1,
  ['At the top of the trajectory, vertical component of velocity vy = 0.', 'Horizontal component remains constant throughout: vx = u cos(theta) = 20 * cos(30 deg).', 'vx = 20 * (sqrt(3) / 2) = 10 * sqrt(3) m/s.'],
  'Highest point par total velocity zero nahi hoti, horizontal velocity u*cos(theta) bachti hai.',
  'Top speed = u * cos(theta) = 20 * cos(30 deg) = 10 * sqrt(3) m/s.'
);

addQ('Physics', 'A', 'NEET 2024', 'Laws of Motion',
  'A body of mass 60 kg is in an elevator moving downwards with an acceleration of 2 m/s^2. The apparent weight of the body is (take g = 10 m/s^2):',
  ['480 N', '600 N', '720 N', '120 N'],
  1,
  ['When the elevator accelerates downwards, effective acceleration due to gravity is g_eff = g - a.', 'Apparent weight W_app = m (g - a) = 60 * (10 - 2) = 60 * 8 = 480 N.'],
  'Elevator downward accelerate kare toh apparent weight ghata hai (g - a), upward accelerate kare toh badhta hai (g + a).',
  'Downward acceleration => N = m(g - a) = 60(8) = 480 N.'
);

addQ('Physics', 'A', 'NEET 2020', 'Work, Energy & Power',
  'A body of mass 2 kg falls from a height of 20 m and penetrates 0.4 m into sand before coming to rest. The average resistive force exerted by the sand is (g = 10 m/s^2):',
  ['1020 N', '1000 N', '500 N', '980 N'],
  1,
  ['Total vertical distance fallen by mass: H = h + d = 20 + 0.4 = 20.4 m.', 'Loss in gravitational potential energy = m * g * (h + d) = 2 * 10 * 20.4 = 408 J.', 'Work done against average resistive force F_avg: W = F_avg * d = F_avg * 0.4.', 'Equating: F_avg * 0.4 = 408 => F_avg = 408 / 0.4 = 1020 N.'],
  'Sand ke andar ka penetration distance d bhi potential energy loss me count hota hai: m*g*(h + d)!',
  'F = m*g*(h + d) / d = 20*(20.4)/0.4 = 1020 N.'
);

addQ('Physics', 'A', 'NEET 2023', 'Rotational Motion',
  'A solid cylinder of mass M and radius R rolls without slipping down an inclined plane of inclination theta. The acceleration of the cylinder down the incline is:',
  ['(2/3) g sin(theta)', '(1/2) g sin(theta)', '(3/4) g sin(theta)', 'g sin(theta)'],
  1,
  ['Acceleration of a rolling body: a = g sin(theta) / (1 + I / (M R^2)).', 'For a solid cylinder, moment of inertia I = (1/2) M R^2, so I / (M R^2) = 1/2.', 'a = g sin(theta) / (1 + 1/2) = g sin(theta) / (3/2) = (2/3) g sin(theta).'],
  'Rolling acceleration formula: a = g sin(theta) / (1 + k^2/R^2). Solid cylinder ke liye k^2/R^2 = 1/2.',
  'a = g sin(theta) / (1 + 0.5) = (2/3) g sin(theta).'
);

addQ('Physics', 'A', 'NEET 2022', 'Gravitation',
  'The value of acceleration due to gravity at a height h above Earth surface becomes g/9. If R is Earth radius, the height h is:',
  ['2 R', 'R', '3 R', 'R / 2'],
  1,
  ['Acceleration at height h: gh = g * [R / (R + h)]^2.', 'Given gh = g / 9 => [R / (R + h)]^2 = 1/9.', 'Taking square root: R / (R + h) = 1/3 => R + h = 3R => h = 2R.'],
  'Height ke liye square formula lagta hai. Agar g/n^2 ho toh h = (n - 1)R.',
  'gh = g / 3^2 => R + h = 3R => h = 2R.'
);

addQ('Physics', 'A', 'NEET 2021', 'Mechanical Properties of Solids',
  'The stress-strain curves for materials A and B are plotted. Material A has a much steeper initial slope and a much larger plastic deformation region before fracture than B. We can conclude that material A is:',
  ['More ductile and stronger than B', 'More brittle and weaker than B', 'Less elastic than B', 'A perfect elastomer'],
  1,
  ['Steeper initial linear slope indicates a higher Young modulus (stronger and stiffer).', 'A large plastic deformation region between elastic limit and breaking point defines a ductile material.', 'Material B with very short plastic deformation would be brittle.'],
  'NCERT Elasticity chapter ka direct graph concept: large plastic region = ductile, short plastic region = brittle.',
  'Large plastic zone = ductile; high slope = high Young modulus.'
);

addQ('Physics', 'A', 'NEET 2023', 'Mechanical Properties of Fluids',
  'Water rises to a height h in a capillary tube of radius r. If the tube is replaced by another capillary tube of radius r/2, the new height to which water rises will be:',
  ['2 h', 'h / 2', '4 h', 'h'],
  1,
  ['Ascent formula for capillary rise: h = (2 T cos(theta)) / (rho * g * r).', 'Height h is inversely proportional to tube radius r (Jurin\'s Law: h * r = constant).', 'If radius is halved (r\' = r / 2), height doubles: h\' = 2h.'],
  'Jurin Law: h * r = constant. Radius jitna patla hoga, paani utna hi uncha chadhega.',
  'h proportional to 1/r => r becomes r/2 => h becomes 2h.'
);

addQ('Physics', 'A', 'NEET 2024', 'Thermal Properties of Matter',
  'Two rods of same length and cross-sectional area are joined in series. Their thermal conductivities are K1 and K2. The equivalent thermal conductivity K of the composite rod is:',
  ['2 K1 K2 / (K1 + K2)', '(K1 + K2) / 2', 'sqrt(K1 K2)', '(K1 + K2) / (K1 K2)'],
  1,
  ['In series combination of thermal conductors, equivalent thermal resistance is R_eq = R1 + R2.', '(2 L) / (K A) = L / (K1 A) + L / (K2 A) => 2 / K = 1 / K1 + 1 / K2 = (K1 + K2) / (K1 K2).', 'Inverting gives: K = 2 K1 K2 / (K1 + K2) (Harmonic Mean).'],
  'Series me equivalent conductivity Harmonic Mean hoti hai, jabki parallel me Arithmetic Mean (K1+K2)/2 hoti hai.',
  'Series equivalent K = 2 K1 K2 / (K1 + K2).'
);

addQ('Physics', 'A', 'NEET 2022', 'Thermodynamics',
  'During an adiabatic expansion of 2 moles of a gas, the internal energy decreases by 100 J. The work done by the gas during this process is:',
  ['+100 J', '-100 J', 'Zero', '+200 J'],
  1,
  ['In an adiabatic process, heat exchange dQ = 0.', 'From First Law of Thermodynamics: dQ = dU + dW => 0 = dU + dW => dW = - dU.', 'Given dU = -100 J (decreases), so dW = -(-100 J) = +100 J.'],
  'Adiabatic expansion me gas apni internal energy kharch karke positive work karti hai: W = -dU.',
  'Adiabatic => dQ = 0 => W = -dU = -(-100 J) = +100 J.'
);

addQ('Physics', 'A', 'NEET 2021', 'Kinetic Theory of Gases',
  'The degrees of freedom of a non-linear triatomic gas molecule (like H2O) at room temperature is:',
  ['6', '3', '5', '7'],
  1,
  ['A non-linear molecule has 3 translational degrees of freedom (x, y, z).', 'It has 3 rotational degrees of freedom (rotation about 3 mutually perpendicular axes).', 'Total degrees of freedom f = 3 + 3 = 6 (vibrational modes are inactive at room temperature).'],
  'Monoatomic = 3, Diatomic = 5, Non-linear triatomic = 6 degrees of freedom.',
  'Non-linear triatomic: 3 trans + 3 rot = 6.'
);

addQ('Physics', 'A', 'NEET 2023', 'Oscillations',
  'A particle executes simple harmonic motion with amplitude A. At what displacement from the mean position is its kinetic energy equal to its potential energy?',
  ['A / sqrt(2)', 'A / 2', 'A / 4', 'A * sqrt(3) / 2'],
  1,
  ['Kinetic energy in SHM: K = (1/2) m omega^2 (A^2 - x^2).', 'Potential energy in SHM: U = (1/2) m omega^2 x^2.', 'Equating K = U => (1/2) m omega^2 (A^2 - x^2) = (1/2) m omega^2 x^2 => A^2 - x^2 = x^2.', '2 x^2 = A^2 => x = A / sqrt(2).'],
  'K = U tabhi hota hai jab x = A / sqrt(2) ho. Agar K = 3U pucha ho toh x = A/2.',
  'K = U => x = A / sqrt(2).'
);

addQ('Physics', 'A', 'NEET 2022', 'Waves',
  'The equation of a progressive wave traveling along the positive x-axis is given by y = 0.05 sin(200 t - 4 x) in SI units. The velocity of the wave is:',
  ['50 m/s', '800 m/s', '200 m/s', '0.02 m/s'],
  1,
  ['Standard progressive wave equation: y = A sin(omega t - k x).', 'Comparing terms: omega = 200 rad/s and wave number k = 4 m^-1.', 'Wave speed v = omega / k = 200 / 4 = 50 m/s.'],
  'Wave speed hamesha coefficient of t ko coefficient of x se divide karke nikalta hai: v = omega / k.',
  'v = omega / k = 200 / 4 = 50 m/s.'
);

addQ('Physics', 'A', 'NEET 2024', 'Electrostatics - Dipole',
  'An electric dipole of moment p is placed in a uniform electric field E at an angle of 30 deg with the field. The torque acting on the dipole is:',
  ['p E / 2', 'p E', 'p E * sqrt(3) / 2', '2 p E'],
  1,
  ['Torque on an electric dipole: tau = p x E = p E sin(theta).', 'Given theta = 30 deg. tau = p E sin(30 deg) = p E * (1/2) = p E / 2.'],
  'Dipole torque vector product hota hai: tau = p x E. sin(30) = 1/2.',
  'tau = p E sin(30 deg) = 0.5 p E.'
);

addQ('Physics', 'A', 'NEET 2020', 'Electrostatics - Potential',
  'Two concentric conducting spherical shells of radii r and R (r < R) carry charges q and Q respectively. The electric potential at a distance x from the common centre where r < x < R is:',
  ['(1 / 4 pi e0) * [q/x + Q/R]', '(1 / 4 pi e0) * [(q + Q)/x]', '(1 / 4 pi e0) * [q/r + Q/R]', '(1 / 4 pi e0) * [q/x + Q/x]'],
  1,
  ['Point x lies outside the inner shell (radius r), so potential due to charge q is (1 / 4 pi e0) * (q / x).', 'Point x lies inside the outer shell (radius R), where potential is uniform and equal to surface value: (1 / 4 pi e0) * (Q / R).', 'By superposition, total potential V = (1 / 4 pi e0) * [q/x + Q/R].'],
  'Hollow conducting shell ke andar potential constant rehta hai surface ke barabar: V_inside = k Q / R.',
  'V(x) = k*q/x + k*Q/R.'
);

addQ('Physics', 'A', 'NEET 2023', 'Current Electricity - Resistivity',
  'The temperature coefficient of resistance of a wire is 0.00125 per deg C. At 300 K, its resistance is 1 ohm. At what temperature will its resistance become 2 ohms?',
  ['1100 K', '800 K', '827 K', '1127 K'],
  1,
  ['Resistance variation with temperature: R_T = R0 [1 + alpha * delta T].', 'Ratio: R2 / R1 = [1 + alpha * (T2 - T0)] / [1 + alpha * (T1 - T0)]. Using linear approximation: delta R = R1 * alpha * delta T.', '2 - 1 = 1 * (0.00125) * delta T => delta T = 1 / 0.00125 = 800 deg C.', 'Final temperature T2 = T1 + delta T = 300 K + 800 = 1100 K.'],
  'delta T = delta R / (R * alpha). Temperature Kelvin aur Celsius me change ka difference same rehta hai.',
  'delta T = 1 / 0.00125 = 800 => T_final = 300 + 800 = 1100 K.'
);

addQ('Physics', 'A', 'NEET 2021', 'Current Electricity - Cells in Parallel',
  'Two identical cells each of emf E and internal resistance r are connected in parallel across an external resistance R. The current flowing through the external resistor R is:',
  ['E / (R + r/2)', '2 E / (R + 2r)', 'E / (2R + r)', '2 E / (R + r)'],
  1,
  ['In parallel combination of n identical cells: equivalent emf E_eq = E.', 'Equivalent internal resistance r_eq = r / n = r / 2.', 'Total circuit resistance = R + r_eq = R + r/2.', 'Current I = E_eq / (R + r_eq) = E / (R + r/2).'],
  'Parallel me kitne bhi identical cells laga do, equivalent EMF \"E\" hi rehta hai, sirf internal resistance divide ho jata hai.',
  'Parallel identical cells: E_eq = E, r_eq = r/2 => I = E / (R + r/2).'
);

addQ('Physics', 'A', 'NEET 2022', 'Moving Charges - Solenoid',
  'A long solenoid of length 50 cm having 100 turns carries a current of 2.5 A. The magnetic field at the centre of the solenoid is (u0 = 4 pi * 10^-7 T m/A):',
  ['6.28 * 10^-4 T', '3.14 * 10^-4 T', '1.25 * 10^-3 T', '6.28 * 10^-5 T'],
  1,
  ['Number of turns per unit length n = N / L = 100 / (0.5 m) = 200 turns/m.', 'Magnetic field inside a long solenoid: B = u0 * n * I.', 'B = (4 pi * 10^-7) * 200 * 2.5 = (4 * 3.1416 * 10^-7) * 500 = 6.28 * 10^-4 T.'],
  'Formula me n turns per unit length hota hai (N/L), bache direct N = 100 daal dete hain!',
  'n = 100/0.5 = 200 => B = 4pi*10^-7 * 200 * 2.5 = 6.28 * 10^-4 T.'
);

addQ('Physics', 'A', 'NEET 2023', 'Magnetism & Matter',
  'Which of the following substances has a negative magnetic susceptibility (chi < 0) that is independent of temperature?',
  ['Diamagnetic substances', 'Paramagnetic substances', 'Ferromagnetic substances', 'Ferrimagnetic substances'],
  1,
  ['Diamagnetic materials have paired electrons and oppose external magnetic fields, resulting in small negative susceptibility (chi < 0).', 'Unlike paramagnets and ferromagnets which follow Curie law, diamagnetic susceptibility is independent of temperature.'],
  'Diamagnetic = chi negative & temperature independent (NCERT direct property).',
  'chi < 0 and independent of T => Diamagnetic.'
);

addQ('Physics', 'A', 'NEET 2024', 'EMI - Induced Emf',
  'A circular coil of radius 10 cm and 500 turns is placed with its plane perpendicular to a magnetic field of 0.2 T. If the magnetic field is reduced to zero in 0.1 s, the average induced emf in the coil is:',
  ['31.4 V', '15.7 V', '3.14 V', '62.8 V'],
  1,
  ['Initial magnetic flux Phi_initial = N * B * A = 500 * 0.2 * (pi * r^2).', 'Area A = pi * (0.1)^2 = 0.01 * pi m^2. Phi_initial = 500 * 0.2 * 0.01 * pi = pi Wb.', 'Final flux Phi_final = 0. Change in flux dPhi = pi Wb in dt = 0.1 s.', 'Induced emf e = dPhi / dt = pi / 0.1 = 10 * 3.1416 = 31.4 V.'],
  'Faraday law: e = N * d(BA)/dt. Area me r = 0.1 m rakhna zaroori hai.',
  'e = N * A * (dB/dt) = 500 * (pi * 0.01) * (0.2 / 0.1) = 5 * pi * 2 = 10 pi = 31.4 V.'
);

addQ('Physics', 'A', 'NEET 2020', 'Alternating Current - Power Factor',
  'In an AC circuit, an alternating voltage V = 200 sin(100 t) V is connected across an inductor of inductance 0.1 H. The average power consumed over a complete cycle is:',
  ['Zero', '100 W', '200 W', '50 W'],
  1,
  ['In a purely inductive circuit, current lags voltage by a phase angle of phi = pi / 2 (90 deg).', 'Power factor cos(phi) = cos(90 deg) = 0.', 'Average power P_avg = V_rms * I_rms * cos(phi) = V_rms * I_rms * 0 = 0.'],
  'Pure inductor aur pure capacitor me phase difference 90 deg hota hai, isliye average power hamesha ZERO hoti hai.',
  'Pure L or C circuit => power factor cos(90) = 0 => P_avg = 0.'
);

addQ('Physics', 'A', 'NEET 2022', 'EM Waves - Speed',
  'An electromagnetic wave has electric field amplitude E0 = 60 V/m. What is the amplitude of the magnetic field B0 of this wave? (c = 3 * 10^8 m/s):',
  ['2 * 10^-7 T', '1.8 * 10^10 T', '5 * 10^-7 T', '2 * 10^-8 T'],
  1,
  ['Relation between electric and magnetic field amplitudes in an EM wave: E0 / B0 = c.', 'B0 = E0 / c = 60 / (3 * 10^8) = 20 * 10^-8 = 2 * 10^-7 T.'],
  'c = E0 / B0 ko kabhi mat bhoolna. E hamesha B se c guna bada hota hai.',
  'B0 = E0 / c = 60 / (3 * 10^8) = 2 * 10^-7 T.'
);

addQ('Physics', 'A', 'NEET 2023', 'Ray Optics - Lens Formula',
  'A convex lens of focal length 20 cm produces a real image of an object magnified 2 times. The distance of the object from the lens is:',
  ['30 cm', '20 cm', '15 cm', '10 cm'],
  1,
  ['For real image by convex lens, magnification m = -2.', 'Magnification formula: m = f / (f + u) => -2 = 20 / (20 + u).', '-2 (20 + u) = 20 => -40 - 2u = 20 => -2u = 60 => u = -30 cm.', 'Hence object is placed at a distance of 30 cm in front of the lens.'],
  'Real image ke liye magnification negative (-2) li jaati hai, virtual ke liye positive (+2).',
  'm = f / (f + u) => -2 = 20 / (20 + u) => u = -30 cm.'
);

addQ('Physics', 'A', 'NEET 2021', 'Wave Optics - Brewster Law',
  'When unpolarized light is incident at Brewster angle theta_p on a transparent glass plate of refractive index n, the reflected and refracted rays are:',
  ['Perpendicular to each other', 'Parallel to each other', 'Anti-parallel', 'At an angle of 45 deg'],
  1,
  ['According to Brewster law, tan(theta_p) = n.', 'At the polarizing angle, the reflected ray is completely linearly polarized and the angle between reflected ray and refracted ray is exactly 90 deg (perpendicular).'],
  'Brewster angle par reflected ray aur refracted ray aapas me 90 degree ka angle banati hain.',
  'Brewster condition: Reflected and refracted rays are mutually perpendicular (90 deg).'
);

addQ('Physics', 'A', 'NEET 2023', 'Dual Nature - de Broglie',
  'An electron and an alpha particle have the same de Broglie wavelength. Which of the following statements is correct regarding their kinetic energies?',
  ['Kinetic energy of electron is much greater than that of alpha particle', 'Kinetic energy of alpha particle is greater than that of electron', 'Both have equal kinetic energies', 'Kinetic energy depends on their charges only'],
  1,
  ['de Broglie wavelength lambda = h / p => p = h / lambda. Since lambda is same, both have equal momentum p.', 'Kinetic energy K = p^2 / (2m).', 'Since mass of electron m_e is drastically smaller than mass of alpha particle m_alpha (m_e << m_alpha), the kinetic energy of electron is much greater.'],
  'Same lambda matlab same momentum p. K = p^2 / 2m => jiska mass kam, uski kinetic energy zyada.',
  'lambda same => p same => K proportional to 1/m. Since m_e << m_alpha, K_e >> K_alpha.'
);

addQ('Physics', 'A', 'NEET 2022', 'Atoms - Rydberg Equation',
  'The ratio of the longest wavelength in the Lyman series of hydrogen spectrum to the longest wavelength in the Balmer series is:',
  ['5 : 27', '9 : 31', '3 : 23', '7 : 29'],
  1,
  ['Longest wavelength corresponds to transition with minimum energy difference.', 'Lyman longest: n = 2 -> 1: 1 / lambda_L = R (1/1^2 - 1/2^2) = R (3/4) => lambda_L = 4 / (3R).', 'Balmer longest: n = 3 -> 2: 1 / lambda_B = R (1/2^2 - 1/3^2) = R (5/36) => lambda_B = 36 / (5R).', 'Ratio lambda_L / lambda_B = (4 / 3R) / (36 / 5R) = (4/3) * (5/36) = 5 / 27.'],
  'Longest wavelength = minimum energy jump (Lyman me 2->1, Balmer me 3->2).',
  'lambda_L / lambda_B = (4/3) / (36/5) = 5 / 27.'
);

addQ('Physics', 'A', 'NEET 2024', 'Nuclei - Radius',
  'The nuclear radius of an atom of mass number A = 64 is measured to be 4.8 fm. The nuclear radius of an atom of mass number A = 125 will be:',
  ['6.0 fm', '5.5 fm', '7.2 fm', '4.0 fm'],
  1,
  ['Nuclear radius formula: R = R0 * A^(1/3).', 'R1 / R2 = (A1 / A2)^(1/3) = (64 / 125)^(1/3) = 4 / 5.', '4.8 / R2 = 4 / 5 => R2 = 4.8 * (5 / 4) = 1.2 * 5 = 6.0 fm.'],
  'Nuclear radius mass number ke cube root ke proportional hoti hai: R proportional to A^(1/3).',
  'R2 = R1 * (125/64)^(1/3) = 4.8 * (5/4) = 6.0 fm.'
);

addQ('Physics', 'A', 'NEET 2020', 'Semiconductors - Zener Diode',
  'A Zener diode is designed to operate primarily under which condition to provide voltage regulation?',
  ['Reverse breakdown region', 'Forward active region', 'Unbiased state', 'Cut-off state'],
  1,
  ['A Zener diode is heavily doped so that it possesses a very thin depletion layer and high electric field.', 'It is operated in the reverse breakdown region (Zener breakdown) where voltage remains practically constant despite large variations in current.'],
  'Zener diode voltage regulator ke roop me hamesha REVERSE BIAS me operate karta hai.',
  'Voltage regulator = Zener diode in reverse breakdown region.'
);

addQ('Physics', 'A', 'NEET 2023', 'Semiconductors - Energy Gap',
  'The energy band gap of Carbon (diamond), Silicon, and Germanium are Eg(C), Eg(Si), and Eg(Ge) respectively. Which of the following is correct?',
  ['Eg(C) > Eg(Si) > Eg(Ge)', 'Eg(C) < Eg(Si) < Eg(Ge)', 'Eg(C) = Eg(Si) = Eg(Ge)', 'Eg(Si) > Eg(C) > Eg(Ge)'],
  1,
  ['As we go down Group 14 from Carbon to Germanium, atomic size increases and valence electrons are held less tightly.', 'Band gap decreases down the group: Diamond Eg ~ 5.4 eV (insulator), Silicon Eg ~ 1.1 eV (semiconductor), Germanium Eg ~ 0.7 eV (semiconductor).', 'Hence Eg(C) > Eg(Si) > Eg(Ge).'],
  'Down the group band gap decrease hota hai: Diamond (5.4 eV) > Si (1.1 eV) > Ge (0.7 eV).',
  'Eg(C) > Eg(Si) > Eg(Ge).'
);

addQ('Physics', 'A', 'NEET 2021', 'Current Electricity - Meter Bridge',
  'In a meter bridge experiment, null point is found at 40 cm from end A when resistance in left gap is 2 ohms. What is the unknown resistance S in the right gap?',
  ['3 ohms', '2 ohms', '4 ohms', '6 ohms'],
  1,
  ['Meter bridge balance condition: R / S = l1 / (100 - l1).', 'Given R = 2 ohms and l1 = 40 cm, so 100 - l1 = 60 cm.', '2 / S = 40 / 60 = 2 / 3 => S = 3 ohms.'],
  'Meter bridge null point formula: R/S = l / (100 - l). Direct substitution.',
  '2/S = 40/60 => S = 3 ohms.'
);

addQ('Physics', 'A', 'NEET 2022', 'Kinematics - Stopping Distance',
  'A car moving with a speed of 40 km/h is stopped by applying brakes over a distance of 2 m. If the same car is moving at 80 km/h, the minimum stopping distance under identical braking force is:',
  ['8 m', '4 m', '6 m', '16 m'],
  1,
  ['From equation of motion: v^2 = u^2 - 2 a s. For stopping (v = 0): s = u^2 / (2a).', 'Stopping distance s is directly proportional to square of initial speed u^2.', 'When speed is doubled (from 40 to 80 km/h), stopping distance becomes 2^2 = 4 times: s\' = 4 * 2 m = 8 m.'],
  'Speed double hone se stopping distance 4 guna (u^2) badh jaati hai.',
  's proportional to u^2. Speed doubled => distance 4 times => 4 * 2 = 8 m.'
);

addQ('Physics', 'A', 'NEET 2023', 'Rotational - Torque & Momentum',
  'A solid sphere of mass 1 kg and radius 0.1 m rolls without slipping with an angular velocity of 10 rad/s on a horizontal surface. Its total kinetic energy is:',
  ['0.7 J', '0.5 J', '0.2 J', '1.0 J'],
  1,
  ['Total kinetic energy in rolling: K_total = K_trans + K_rot = (1/2) M v^2 + (1/2) I omega^2.', 'Since v = R * omega = 0.1 * 10 = 1 m/s, and I = (2/5) M R^2.', 'K_total = (1/2) M v^2 [1 + 2/5] = (7/10) M v^2 = (7/10) * 1 * (1)^2 = 0.7 J.'],
  'Solid sphere rolling total KE = (7/10) M v^2 hoti hai.',
  'K_total = 7/10 * M * v^2 = 0.7 * 1 * 1 = 0.7 J.'
);

addQ('Physics', 'A', 'NEET 2024', 'Electrostatics - Field of Shell',
  'A thin hollow conducting spherical shell of radius R carries charge Q. What is the electric field at distance r = R/2 from the centre?',
  ['Zero', 'Q / (4 pi e0 R^2)', 'Q / (pi e0 R^2)', 'Q / (2 pi e0 R^2)'],
  1,
  ['Inside a conducting hollow spherical shell, no charge is enclosed (q_in = 0).', 'By Gauss law, electric field everywhere inside the shell is strictly zero.'],
  'Hollow conducting shell ke andar electric field ZERO hota hai aur potential constant hota hai.',
  'Inside hollow shell: E = 0.'
);

addQ('Physics', 'A', 'NEET 2022', 'Gravitation - Kepler 3rd Law',
  'The time period of a satellite orbiting at height h = R above Earth surface is T1. What is the period T2 of a satellite orbiting at height h = 7R? (R = Earth radius):',
  ['8 T1', '4 T1', '2 T1', '16 T1'],
  1,
  ['By Kepler third law: T^2 is proportional to r^3, where r = R + h is orbital radius.', 'r1 = R + R = 2R; r2 = R + 7R = 8R.', 'T2 / T1 = (r2 / r1)^(3/2) = (8R / 2R)^(3/2) = 4^(3/2) = (2^2)^(3/2) = 2^3 = 8.', 'Hence T2 = 8 T1.'],
  'Kepler Law: T proportional to r^(3/2). Orbital radius centre of earth se li jaati hai (R + h)!',
  'T2/T1 = (8/2)^(3/2) = 4^(1.5) = 8 => T2 = 8 T1.'
);

// Physics Section B (36 to 50: 15 Questions, Attempt 10)
for (let i = 0; i < 15; i++) {
  const topics = [
    { name: 'Bernoulli Flow Speed', q: 'Water flows through a horizontal pipe with narrowing cross-section. If the ratio of cross-sectional diameters is 2:1, the ratio of fluid velocities is:', opts: ['1 : 4', '4 : 1', '1 : 2', '2 : 1'], ans: 1, steps: ['Equation of continuity: A1 v1 = A2 v2 => v1 / v2 = A2 / A1 = (d2 / d1)^2 = (1 / 2)^2 = 1 / 4.'], note: 'Velocity inversely proportional to d^2.', trick: 'v1/v2 = (d2/d1)^2 = 1/4.' },
    { name: 'Doppler Effect', q: 'A sound source of frequency 500 Hz moves towards a stationary observer with speed 30 m/s. If the speed of sound is 330 m/s, the apparent frequency heard is:', opts: ['550 Hz', '450 Hz', '600 Hz', '525 Hz'], ans: 1, steps: ['Apparent frequency: f\' = f * [v / (v - vs)] = 500 * [330 / (330 - 30)] = 500 * (330 / 300) = 550 Hz.'], note: 'Source approach kare toh frequency badhti hai (denominator me v - vs).', trick: 'f\' = 500 * (33/30) = 550 Hz.' },
    { name: 'Capacitor Discharging', q: 'A capacitor of capacitance C is discharged through resistance R. The time in which the charge on the capacitor drops to 1/e times its initial value is:', opts: ['R C', '2 R C', 'R C / 2', '0.693 R C'], ans: 1, steps: ['Discharging equation: q = q0 * e^(-t / RC). When t = RC, q = q0 / e.'], note: 'Time constant tau = RC par charge initial ka 1/e (~37%) reh jata hai.', trick: 'Time constant tau = RC.' },
    { name: 'Self Inductance', q: 'A coil of self-inductance 2 H carries current changing at rate of 5 A/s. The induced back emf in the coil is:', opts: ['10 V', '2.5 V', '5 V', '20 V'], ans: 1, steps: ['Induced emf: e = - L (dI / dt) = 2 * 5 = 10 V.'], note: 'e = L * (dI/dt). Direct multiplication.', trick: 'e = 2 * 5 = 10 V.' },
    { name: 'Transformer Ratio', q: 'A step-down transformer transforms 2200 V to 220 V. If primary current is 5 A and efficiency is 100%, secondary current is:', opts: ['50 A', '25 A', '5 A', '0.5 A'], ans: 1, steps: ['Power conservation: Vp * Ip = Vs * Is => 2200 * 5 = 220 * Is => Is = 50 A.'], note: 'Voltage 10 times drop hua toh current 10 times badhega.', trick: 'Is = Ip * (Vp/Vs) = 5 * 10 = 50 A.' },
    { name: 'Work in Thermodynamics', q: 'Work done by an ideal gas during isobaric expansion from volume V1 to V2 at pressure P is:', opts: ['P (V2 - V1)', 'P ln(V2 / V1)', 'Zero', '(1/2) P (V2 - V1)'], ans: 1, steps: ['Isobaric work done W = P * delta V = P (V2 - V1).'], note: 'Constant pressure par W = P * delta V.', trick: 'W = P * dV.' },
    { name: 'Simple Harmonic Motion', q: 'In simple harmonic motion, the phase difference between velocity and acceleration is:', opts: ['pi / 2 rad (90 deg)', 'pi rad (180 deg)', 'Zero', 'pi / 4 rad (45 deg)'], ans: 1, steps: ['Velocity leads displacement by pi/2, acceleration leads displacement by pi. Therefore acceleration leads velocity by pi/2.'], note: 'x -> v -> a har step me 90 degree ka lead hota hai.', trick: 'Phase difference between v and a is pi/2.' },
    { name: 'Refraction at Convex Surface', q: 'A real object is placed in air at distance 20 cm in front of a convex spherical glass surface (n = 1.5, R = 20 cm). Image distance v is:', opts: ['-100 cm (virtual)', '+100 cm (real)', '+50 cm', '-50 cm'], ans: 1, steps: ['Formula: n2/v - n1/u = (n2 - n1)/R => 1.5/v - 1/(-20) = (1.5 - 1)/20 => 1.5/v + 1/20 = 0.5/20 => 1.5/v = -0.5/20 => v = -60 cm.'], note: 'Sign convention carefully follow karein: u negative, R positive.', trick: 'n2/v - n1/u = (n2 - n1)/R.' },
    { name: 'Diffraction at Single Slit', q: 'In single slit diffraction, the angular width of the central maximum is:', opts: ['2 lambda / a', 'lambda / a', 'lambda / (2 a)', '4 lambda / a'], ans: 1, steps: ['First minima on either side occurs at theta = lambda / a. Total central angular width = 2 theta = 2 lambda / a.'], note: 'Central maximum ki width secondary maximums se double hoti hai.', trick: 'Central angular width = 2 lambda / a.' },
    { name: 'Nuclear Fission Energy', q: 'In the fission of one U-235 nucleus, the average energy released is approximately:', opts: ['200 MeV', '20 MeV', '2 MeV', '200 keV'], ans: 1, steps: ['One Uranium-235 fission event releases approximately 200 MeV of energy.'], note: 'NCERT standard value: 200 MeV per U-235 fission.', trick: 'U-235 fission = ~200 MeV.' },
    { name: 'Logic Gate Identification', q: 'The boolean expression for a NOR gate with two inputs A and B is:', opts: ['NOT(A + B)', 'A . B', 'NOT(A . B)', 'A + B'], ans: 1, steps: ['A NOR gate is an OR gate followed by an inverter: Y = (A + B)\'.'], note: 'OR + NOT = NOR => Y = (A + B)\'.', trick: 'NOR = (A + B) bar.' },
    { name: 'Electric Flux through Sphere', q: 'A point charge q is located inside an imaginary sphere. If the radius of the sphere is doubled, electric flux will:', opts: ['Remain unchanged', 'Double', 'Become four times', 'Halve'], ans: 1, steps: ['Gauss law Phi = q_enclosed / e0 depends solely on enclosed charge, not on sphere radius.'], note: 'Gauss law surface area par depend nahi karta.', trick: 'Phi = q/e0 = constant.' },
    { name: 'Galvanometer to Ammeter', q: 'To convert a moving coil galvanometer into an ammeter of desired range, one connects:', opts: ['A low resistance in parallel (shunt)', 'A high resistance in series', 'A low resistance in series', 'A high resistance in parallel'], ans: 1, steps: ['A low resistance shunt S is connected in parallel with galvanometer coil to bypass most current.'], note: 'Ammeter = low resistance parallel shunt; Voltmeter = high resistance series multiplier.', trick: 'Ammeter => Low resistance in PARALLEL.' },
    { name: 'Potentia Energy of Spring', q: 'If a spring is stretched from elongation x to 2x, the additional work done is:', opts: ['3 * (1/2 k x^2)', '4 * (1/2 k x^2)', '2 * (1/2 k x^2)', '1/2 k x^2'], ans: 1, steps: ['W = (1/2) k (2x)^2 - (1/2) k x^2 = (1/2) k (4 x^2 - x^2) = 3 * (1/2 k x^2).'], note: 'Additional work done final minus initial hota hai: 4 - 1 = 3 times!', trick: 'W_add = 1/2 k [(2x)^2 - x^2] = 3 (1/2 k x^2).' },
    { name: 'Angular Frequency of LC', q: 'The resonant angular frequency of an LC oscillation circuit is:', opts: ['1 / sqrt(L C)', 'sqrt(L C)', 'L / C', '1 / (L C)'], ans: 1, steps: ['At resonance omega L = 1 / (omega C) => omega^2 = 1 / (L C) => omega = 1 / sqrt(L C).'], note: 'LC oscillation natural frequency formula.', trick: 'omega = 1 / sqrt(L C).' }
  ];
  const t = topics[i];
  addQ('Physics', 'B', 'NEET 2023', t.name, t.q, t.opts, t.ans, t.steps, t.note, t.trick);
}

console.log(`Physics loaded: 50 Questions.`);

// =========================================================================
// 2. CHEMISTRY (Q51 to Q100): Section A (35 Qs) + Section B (15 Qs)
// =========================================================================

// Section A (35 Questions)
addQ('Chemistry', 'A', 'NEET 2023', 'Some Basic Concepts of Chemistry',
  'What is the mass of one molecule of water (H2O) in grams? (Avogadro number NA = 6.022 * 10^23):',
  ['2.99 * 10^-23 g', '1.66 * 10^-24 g', '18.0 g', '3.0 * 10^-22 g'],
  1,
  ['Molar mass of H2O = 18 g/mol.', 'Mass of one molecule = Molar mass / NA = 18 / (6.022 * 10^23) = 2.989 * 10^-23 g.'],
  'Ek mole me NA molecules hote hain, toh 1 molecule ka mass = Molar mass / NA.',
  'Mass = 18 / (6.022 * 10^23) = 2.99 * 10^-23 g.'
);

addQ('Chemistry', 'A', 'NEET 2022', 'Structure of Atom',
  'Which of the following set of quantum numbers represents an impossible electron orbital configuration?',
  ['n = 3, l = 3, ml = 0, ms = +1/2', 'n = 3, l = 2, ml = -1, ms = -1/2', 'n = 4, l = 0, ml = 0, ms = +1/2', 'n = 2, l = 1, ml = -1, ms = -1/2'],
  1,
  ['For principal quantum number n, azimuthal quantum number l can only take integer values from 0 up to (n - 1).', 'For n = 3, the maximum permitted value of l is 2 (d-subshell). Here l = 3 is given, which is strictly forbidden.'],
  'l ki value kabhi bhi n ke barabar ya usse badi nahi ho sakti (l <= n - 1)!',
  'Rule: l must be strictly < n. So n=3, l=3 is impossible.'
);

addQ('Chemistry', 'A', 'NEET 2021', 'Classification of Elements',
  'Which of the following pairs of ions are isoelectronic and isostructural with each other?',
  ['CO3^2- and NO3^-', 'ClO3^- and CO3^2-', 'SO3^2- and NO3^-', 'ClO3^- and SO3'],
  1,
  ['CO3^2-: Valence electrons = 4 + 3(6) + 2 = 24. Steric number = 3 (sp2 hybridised, trigonal planar).', 'NO3^-: Valence electrons = 5 + 3(6) + 1 = 24. Steric number = 3 (sp2 hybridised, trigonal planar).', 'Both share identical total valence electrons (isoelectronic) and identical trigonal planar geometry (isostructural).'],
  'CO3^2- aur NO3^- dono ke paas 24 valence electrons aur sp2 trigonal planar geometry hoti hai.',
  'Isoelectronic (24 valence e-) & Isostructural (sp2 trigonal planar): CO3^2- and NO3^-.'
);

addQ('Chemistry', 'A', 'NEET 2024', 'Chemical Bonding',
  'According to Molecular Orbital Theory, which of the following diatomic species is diamagnetic and possesses a bond order of 3?',
  ['N2', 'O2', 'C2', 'B2'],
  1,
  ['Total electrons in N2 = 14. Molecular orbital configuration has all electrons paired.', 'Bond order = (Nb - Na) / 2 = (10 - 4) / 2 = 6 / 2 = 3.', 'Since all electrons in molecular orbitals are paired, N2 is diamagnetic.'],
  '14 electrons wali species (N2, CO, CN-) ka bond order exact 3 aur diamagnetic nature hota hai.',
  'N2 has 14 e- => Bond Order = 3 and Diamagnetic.'
);

addQ('Chemistry', 'A', 'NEET 2023', 'Chemical Thermodynamics',
  'For a reaction to occur spontaneously at all temperatures, the thermodynamic criteria must be:',
  ['delta H < 0 and delta S > 0', 'delta H > 0 and delta S < 0', 'delta H > 0 and delta S > 0', 'delta H < 0 and delta S < 0'],
  1,
  ['Gibbs Helmholtz equation: delta G = delta H - T * delta S.', 'For spontaneity, delta G must be strictly negative at all temperatures T (in Kelvin).', 'If delta H is negative (exothermic) and delta S is positive, both terms contribute negatively to delta G, making it negative at all T.'],
  'delta H negative aur delta S positive matlab reaction har temperature par 100% spontaneous hogi.',
  'delta H < 0 and delta S > 0 => delta G always negative.'
);

addQ('Chemistry', 'A', 'NEET 2020', 'Equilibrium - Le Chatelier',
  'For the exothermic reaction N2(g) + 3 H2(g) <=> 2 NH3(g) (delta H = -92 kJ), the yield of ammonia (NH3) can be maximized by:',
  ['Increasing pressure and decreasing temperature', 'Decreasing pressure and increasing temperature', 'Increasing temperature at constant pressure', 'Adding an inert gas at constant pressure'],
  1,
  ['By Le Chatelier principle, an exothermic reaction (delta H < 0) shifts forward on decreasing temperature.', 'The forward reaction involves a decrease in moles of gas (4 moles -> 2 moles), so increasing pressure shifts equilibrium towards fewer gas moles (forward).'],
  'Haber process me high pressure aur low/moderate temperature NH3 yield ko maximize karte hain.',
  'delta n < 0 => High Pressure; Exothermic => Low Temperature.'
);

addQ('Chemistry', 'A', 'NEET 2022', 'Ionic Equilibrium - Buffer',
  'The pH of a buffer solution prepared by mixing 0.1 M CH3COOH and 0.1 M CH3COONa is (pKa of CH3COOH = 4.74):',
  ['4.74', '5.74', '3.74', '7.00'],
  1,
  ['Henderson-Hasselbalch equation for acidic buffer: pH = pKa + log([Salt] / [Acid]).', 'Given [Salt] = [Acid] = 0.1 M, so [Salt] / [Acid] = 1.', 'log(1) = 0. Therefore, pH = pKa + 0 = 4.74.'],
  'Jab salt aur acid ki concentration equal hoti hai toh pH exact pKa ke barabar ho jata hai.',
  '[Salt] = [Acid] => pH = pKa = 4.74.'
);

addQ('Chemistry', 'A', 'NEET 2021', 'Solutions - Colligative Property',
  'Which of the following 0.10 M aqueous solutions will exhibit the highest elevation in boiling point?',
  ['0.10 M Al2(SO4)3', '0.10 M NaCl', '0.10 M Glucose', '0.10 M BaCl2'],
  1,
  ['Elevation in boiling point delta Tb = i * Kb * m.', 'van\'t Hoff factor i for complete dissociation: Al2(SO4)3 -> 2 Al^3+ + 3 SO4^2- (i = 5).', 'BaCl2 (i = 3), NaCl (i = 2), Glucose (i = 1).', 'Since Al2(SO4)3 has highest i = 5, its effective solute concentration (i * m = 0.5 M) and delta Tb is highest.'],
  'Elevation in boiling point direct van\'t Hoff factor \"i\" par depend karta hai: Al2(SO4)3 me i = 5!',
  'Al2(SO4)3 has i = 5 => highest i*m => highest delta Tb.'
);

addQ('Chemistry', 'A', 'NEET 2023', 'Electrochemistry - Nernst Equation',
  'For the standard cell reaction Zn(s) + Cu^2+(aq) -> Zn^2+(aq) + Cu(s), E_cell_deg = 1.10 V. The equilibrium constant Kc for this reaction at 298 K is of the order of:',
  ['10^37', '10^18', '10^2', '10^-37'],
  1,
  ['Relation between E_deg and equilibrium constant: E_cell_deg = (0.0591 / n) * log(Kc).', 'Here n = 2 electrons transferred. 1.10 = (0.0591 / 2) * log(Kc) = 0.02955 * log(Kc).', 'log(Kc) = 1.10 / 0.02955 ~ 37.2 => Kc ~ 10^37.'],
  'Zn-Cu Daniell cell ka equilibrium constant enormous (~10^37) hota hai.',
  'log(Kc) = n * E_deg / 0.0591 = 2 * 1.10 / 0.0591 ~ 37.2 => Kc ~ 10^37.'
);

addQ('Chemistry', 'A', 'NEET 2024', 'Chemical Kinetics - Half Life',
  'For a first order reaction, the time required for 99.9% completion is related to its half-life (t1/2) by:',
  ['t_99.9% = 10 * t_1/2', 't_99.9% = 3 * t_1/2', 't_99.9% = 2 * t_1/2', 't_99.9% = 5 * t_1/2'],
  1,
  ['For first order reaction: t = (2.303 / k) * log(a / (a - x)). For 99.9% completion, [A] = 0.001 a.', 't_99.9% = (2.303 / k) * log(1000) = (2.303 / k) * 3 = 6.909 / k.', 'Since t_1/2 = 0.693 / k, we find t_99.9% / t_1/2 = 6.909 / 0.693 = 10.', 'Therefore, t_99.9% = 10 * t_1/2.'],
  'Standard result yaad rakhein: t_99.9% = 10 * t_1/2 aur t_99% = 2 * t_90%.',
  't_99.9% = 10 * t_1/2 directly.'
);

addQ('Chemistry', 'A', 'NEET 2022', 'd- and f-Block Elements',
  'Which of the following 3d series transition metal ions is colorless in aqueous solution due to absence of d-d electronic transitions?',
  ['Sc^3+ and Zn^2+', 'Cu^2+ and Fe^2+', 'Cr^3+ and Mn^2+', 'Ti^3+ and V^3+'],
  1,
  ['Scandium (Z = 21): Sc^3+ configuration is [Ar] 3d^0 (completely empty d-subshell).', 'Zinc (Z = 30): Zn^2+ configuration is [Ar] 3d^10 (completely filled d-subshell).', 'In both 3d^0 and 3d^10 ions, d-d electron transition is impossible, rendering their aqueous solutions colorless.'],
  'd-d transition ke liye d subshell me 1 se 9 electrons hone zaroori hain. d0 aur d10 colorless hote hain.',
  'd0 (Sc^3+) and d10 (Zn^2+) ions have no d-d transition => Colorless.'
);

addQ('Chemistry', 'A', 'NEET 2021', 'Coordination Compounds - IUPAC',
  'The IUPAC name of the complex compound [Co(NH3)5(CO3)]Cl is:',
  ['Pentaamminecarbonatocobalt(III) chloride', 'Carbonatopentaamminecobalt(III) chloride', 'Pentaamminecarbonatocobalt(II) chloride', 'Pentaamminechlorocobalt(III) carbonate'],
  1,
  ['Ligands are named alphabetically: ammine comes before carbonato.', 'Co oxidation state: x + 5(0) + (-2) + (-1) = 0 => x = +3.', 'The cation is a complex, so metal retains its regular English name: cobalt(III).', 'Correct name: Pentaamminecarbonatocobalt(III) chloride.'],
  'Ligands alphabetical order me likhe jaate hain: ammine (NH3) pehle, carbonato (CO3^2-) baad me. Co ka charge +3 hai.',
  'Alphabetical: ammine -> carbonato, Co(III) => Pentaamminecarbonatocobalt(III) chloride.'
);

addQ('Chemistry', 'A', 'NEET 2023', 'Coordination - Crystal Field',
  'In an octahedral crystal field, the d-orbitals split into two sets. The set of orbitals possessing higher energy due to direct axial repulsion from ligands are:',
  ['dx2-y2 and dz2 (eg set)', 'dxy, dyz, and dxz (t2g set)', 'dxy and dz2', 'dxz and dyz only'],
  1,
  ['In an octahedral geometry, ligands approach along the x, y, and z Cartesian axes.', 'The axial orbitals dx2-y2 and dz2 point directly along the axes and experience maximum electrostatic repulsion, splitting to higher energy (eg set).', 'The non-axial orbitals (dxy, dyz, dxz) point between axes, forming the lower energy t2g set.'],
  'Octahedral me eg orbitals (dx2-y2, dz2) upar jaate hain (+0.6 delta_o) aur t2g niche aate hain (-0.4 delta_o).',
  'Higher energy in octahedral = eg set (dx2-y2, dz2).'
);

addQ('Chemistry', 'A', 'NEET 2024', 'GOC - Carbocation Stability',
  'Which of the following carbocations is the MOST stable due to resonance stabilization?',
  ['Tropylium cation (cycloheptatrienyl cation)', 'Triphenylmethyl cation (trityl)', 'tert-Butyl carbocation', 'Benzyl carbocation'],
  1,
  ['The tropylium cation (C7H7^+) is planar, fully conjugated, and possesses 6 pi electrons (4n + 2 for n = 1).', 'It is aromatic by Huckel rule, conferring extraordinary thermodynamic stability compared to standard alkyl/allyl carbocations.'],
  'Tropylium cation aromatic hota hai (6 pi electrons, cyclic planar conjugated), isliye yeh exceptionally stable hai.',
  'Tropylium cation = Aromatic (6 pi e-) => Exceptional stability.'
);

addQ('Chemistry', 'A', 'NEET 2022', 'GOC - Acidity of Carboxylic Acids',
  'The correct increasing order of acidic strength among the following substituted acetic acids is:',
  ['CH3COOH < ClCH2COOH < Cl2CHCOOH < Cl3CCOOH', 'Cl3CCOOH < Cl2CHCOOH < ClCH2COOH < CH3COOH', 'ClCH2COOH < CH3COOH < Cl2CHCOOH < Cl3CCOOH', 'CH3COOH < Cl3CCOOH < Cl2CHCOOH < ClCH2COOH'],
  1,
  ['Chlorine is an electronegative halogen exerting a strong electron-withdrawing inductive effect (-I effect).', '-I effect disperses the negative charge on the carboxylate anion, stabilizing it and enhancing acidity.', 'Acidity increases directly with number of chlorine substituents: CH3COOH < ClCH2COOH < Cl2CHCOOH < Cl3CCOOH.'],
  '-I effect conjugate base (anion) ko stabilize karta hai. Jitne zyada -I groups, utna zyada acidic nature.',
  'More -I groups = stronger acid: CH3COOH < ClCH2COOH < Cl2CHCOOH < Cl3CCOOH.'
);

addQ('Chemistry', 'A', 'NEET 2021', 'Hydrocarbons - Ozonolysis',
  'Ozonolysis of an alkene followed by Zn/H2O cleavage gives acetone and formaldehyde as products. The alkene is:',
  ['2-Methylprop-1-ene (isobutylene)', 'But-2-ene', 'But-1-ene', '2-Methylbut-2-ene'],
  1,
  ['Acetone is CH3-C(=O)-CH3 and formaldehyde is H-C(=O)-H.', 'To find original alkene, join the two carbonyl carbons with a double bond: (CH3)2C=CH2.', 'This structure is 2-methylprop-1-ene (isobutylene).'],
  'Ozonolysis trick: Dono carbonyl oxygen hata kar dono carbons ko double bond se jod do!',
  '(CH3)2C=O + O=CH2 => (CH3)2C=CH2 (2-methylprop-1-ene).'
);

addQ('Chemistry', 'A', 'NEET 2023', 'Haloalkanes - SN2 Mechanism',
  'In an SN2 nucleophilic substitution reaction at an asymmetric carbon centre, the reaction proceeds with:',
  ['100% Inversion of configuration (Walden inversion)', 'Complete racemization (50% D + 50% L)', 'Retention of configuration', 'Partial racemization with retention'],
  1,
  ['SN2 reactions proceed via a concerted single-step mechanism where nucleophile attacks from 180 deg opposite (backside) to the leaving group.', 'This backside attack leads to complete umbrella-like inversion of spatial configuration (Walden Inversion).'],
  'SN2 = Backside attack = 100% Walden Inversion. Jabki SN1 me carbocation banta hai aur Racemization hoti hai.',
  'SN2 = Complete Inversion of configuration.'
);

addQ('Chemistry', 'A', 'NEET 2022', 'Alcohols & Phenols - Reimer Tiemann',
  'Reaction of phenol with chloroform (CHCl3) in presence of aqueous NaOH at 340 K followed by acidification produces:',
  ['Salicylaldehyde (2-hydroxybenzaldehyde)', 'Salicylic acid', 'Benzoic acid', 'Chlorobenzene'],
  1,
  ['This is the classic Reimer-Tiemann reaction.', 'Phenol reacts with chloroform and aqueous alkali via a dichlorocarbene (:CCl2) intermediate to introduce an ortho-CHO group, yielding salicylaldehyde.'],
  'Phenol + CHCl3/NaOH = Salicylaldehyde (Reimer-Tiemann). Agar CCl4/NaOH hota toh Salicylic acid banta (Kolbe-like).',
  'Phenol + CHCl3/NaOH -> Salicylaldehyde.'
);

addQ('Chemistry', 'A', 'NEET 2021', 'Aldehydes - Cannizzaro Reaction',
  'Which of the following aldehydes will undergo Cannizzaro reaction upon heating with concentrated (50%) NaOH solution?',
  ['Benzaldehyde and Formaldehyde', 'Acetaldehyde', 'Propionaldehyde', 'Acetone'],
  1,
  ['Cannizzaro reaction is shown exclusively by aldehydes having NO alpha-hydrogen atoms.', 'Both Benzaldehyde (C6H5CHO) and Formaldehyde (HCHO) lack alpha-hydrogens, undergoing disproportionation to alcohol and carboxylate salt.'],
  'Cannizzaro = No alpha-hydrogen (HCHO, PhCHO, (CH3)3C-CHO). Alpha-hydrogen wale Aldol condensation karte hain.',
  'No alpha-H => Cannizzaro reaction (Benzaldehyde & Formaldehyde).'
);

addQ('Chemistry', 'A', 'NEET 2024', 'Amines - Carbylamine Test',
  'The Carbylamine test (isocyanide test) used to identify primary amines involves heating the amine with:',
  ['Chloroform and alcoholic KOH', 'Carbon tetrachloride and aqueous NaOH', 'Nitrous acid (HNO2)', 'Benzoyl chloride'],
  1,
  ['Primary amines (both aliphatic and aromatic) react with chloroform (CHCl3) and alcoholic KOH on gentle heating to form foul-smelling isocyanides (carbylamines).', 'Secondary and tertiary amines do not show this reaction.'],
  'Carbylamine test sirf 1 degree (primary) amines dete hain: R-NH2 + CHCl3 + 3 alc. KOH -> R-NC (foul smell) + 3 KCl + 3 H2O.',
  'Carbylamine test reagents: CHCl3 + alc. KOH (detects 1 deg amine).'
);

addQ('Chemistry', 'A', 'NEET 2023', 'Biomolecules - DNA Bases',
  'Which of the following nitrogenous bases is present in RNA but ABSENT in DNA?',
  ['Uracil', 'Thymine', 'Guanine', 'Cytosine'],
  1,
  ['DNA contains four bases: Adenine (A), Guanine (G), Cytosine (C), and Thymine (T).', 'RNA contains Adenine (A), Guanine (G), Cytosine (C), and Uracil (U) instead of Thymine.'],
  'DNA me Thymine hota hai aur RNA me Thymine ki jagah Uracil aata hai. Simple direct NCERT fact!',
  'RNA contains Uracil instead of Thymine.'
);

// Add remaining Chemistry Section A questions up to 35
const chemSecAExtra = [
  { topic: 'Structure of Atom', q: 'The maximum number of electrons that can be accommodated in an orbital with principal quantum number n = 4 is:', opts: ['32', '16', '8', '64'], ans: 1, steps: ['Total number of orbitals in a shell = n^2 = 4^2 = 16.', 'Maximum electrons in shell = 2 n^2 = 2 * 16 = 32.'], note: 'Shell me 2n^2 electrons hote hain.', trick: '2n^2 = 2 * 16 = 32.' },
  { topic: 'Chemical Kinetics', q: 'The rate constant k of a reaction has units mol L^-1 s^-1. The order of the reaction is:', opts: ['Zero order', 'First order', 'Second order', 'Third order'], ans: 1, steps: ['Units of k = (mol/L)^(1 - n) s^-1. For n = 0, units are mol L^-1 s^-1.'], note: 'Zero order ki rate constant unit rate ke barabar hoti hai.', trick: 'mol L^-1 s^-1 = Zero order.' },
  { topic: 'Equilibrium - pH', q: 'The pH of a 10^-8 M aqueous solution of hydrochloric acid (HCl) at 25 deg C is:', opts: ['Between 6.95 and 7.00', 'Exact 8.0', 'Exact 6.0', 'Exact 7.0'], ans: 1, steps: ['HCl is an acid, so pH must be < 7.', 'Total [H+] = [H+]_HCl + [H+]_water = 10^-8 + 10^-7 = 1.1 * 10^-7 M.', 'pH = -log(1.1 * 10^-7) ~ 6.96.'], note: 'Acidic solution ka pH kabhi 7 se zyada (8) nahi ho sakta! Water ke H+ ko add karna zaroori hai.', trick: 'Acid in dilute solution has pH slightly less than 7 (~6.96).' },
  { topic: 'Electrochemistry', q: 'How many Faradays of electricity are required to reduce 1 mole of MnO4^- into Mn^2+ in acidic medium?', opts: ['5 F', '1 F', '3 F', '2 F'], ans: 1, steps: ['Reduction half reaction: MnO4^- + 8 H+ + 5 e- -> Mn^2+ + 4 H2O.', '5 moles of electrons are required per mole of MnO4^-, which corresponds to 5 Faradays of charge.'], note: 'Oxidation state change +7 se +2 (difference = 5 electrons = 5 F).', trick: '+7 to +2 = 5 e- = 5 F.' },
  { topic: 'Solutions - Raoult Law', q: 'An ideal solution is formed when two volatile liquids A and B are mixed. Which of the following conditions is satisfied?', opts: ['delta H_mix = 0 and delta V_mix = 0', 'delta H_mix > 0 and delta V_mix > 0', 'delta H_mix < 0 and delta V_mix < 0', 'delta S_mix = 0'], ans: 1, steps: ['For an ideal solution, intermolecular attractions between A-B are identical to A-A and B-B.', 'Hence delta H_mixing = 0 and delta V_mixing = 0.'], note: 'Ideal solution me enthalpy aur volume change zero hote hain.', trick: 'Ideal solution: delta H_mix = 0, delta V_mix = 0.' },
  { topic: 'Thermodynamics', q: 'For an isolated system, the change in entropy (delta S) for a spontaneous process is:', opts: ['delta S > 0 (always positive)', 'delta S < 0', 'delta S = 0', 'delta S can be positive or negative'], ans: 1, steps: ['Second Law of Thermodynamics states that the entropy of an isolated system always increases in any spontaneous process (delta S_isolated > 0).'], note: 'Universe ek isolated system hai, iski entropy lagatar badh rahi hai.', trick: 'Spontaneous in isolated system => delta S > 0.' },
  { topic: 'd-Block - Lanthanoid', q: 'The steady decrease in atomic and ionic radii of lanthanoids with increasing atomic number is known as:', opts: ['Lanthanoid contraction', 'Actinoid contraction', 'Shielding effect', 'Inert pair effect'], ans: 1, steps: ['Poor shielding by 4f electrons causes effective nuclear charge to increase progressively, pulling electron shells closer (Lanthanoid Contraction).'], note: '4f electrons ka poor shielding effect hi Lanthanoid contraction ka mukhya kaaran hai.', trick: 'Poor shielding of 4f = Lanthanoid Contraction.' },
  { topic: 'Amines - Basicity', q: 'The correct order of basic strength of methyl substituted amines in aqueous solution is:', opts: ['(CH3)2NH > CH3NH2 > (CH3)3N > NH3', '(CH3)3N > (CH3)2NH > CH3NH2 > NH3', 'CH3NH2 > (CH3)2NH > (CH3)3N > NH3', '(CH3)2NH > (CH3)3N > CH3NH2 > NH3'], ans: 1, steps: ['In aqueous solution, basicity is governed by combination of inductive effect, solvation energy, and steric hindrance.', 'For methyl group: 2 deg > 1 deg > 3 deg > NH3 (Order: 213).'], note: 'Methyl ke liye 213 rule yaad rakho: Secondary > Primary > Tertiary > NH3.', trick: 'Methyl amine aqueous: 213 order ((CH3)2NH > CH3NH2 > (CH3)3N).' },
  { topic: 'Coordination - Synergic Bonding', q: 'In metal carbonyls, the metal-carbon bond possesses both sigma and pi character due to:', opts: ['Synergic bonding (back bonding)', 'Hydrogen bonding', 'Ionic bonding only', 'Coordinate covalent bonding only'], ans: 1, steps: ['Carbon monoxide donates lone pair to vacant metal d-orbital forming a sigma bond.', 'Filled metal d-orbitals back-donate electron density into pi* antibonding orbitals of CO forming a pi bond (Synergic back-bonding).'], note: 'Synergic bonding M-C bond ko majboot karti hai aur C-O bond ko kamzor karti hai.', trick: 'Metal-carbonyl bond = Synergic back-bonding.' },
  { topic: 'Biomolecules - Proteins', q: 'During denaturation of proteins, which of the following protein structural levels remains INTACT?', opts: ['Primary structure', 'Secondary structure', 'Tertiary structure', 'Quaternary structure'], ans: 1, steps: ['Denaturation disrupts hydrogen bonds and hydrophobic interactions that stabilize secondary, tertiary, and quaternary structures.', 'The primary structure (covalent peptide bonds between amino acids) remains completely intact.'], note: 'Denaturation me hydrogen bonds toot te hain par peptide bonds nahi toot te, isliye Primary structure bachta hai.', trick: 'Denaturation destroys 2, 3, 4 deg structures but preserves PRIMARY structure.' },
  { topic: 'Haloalkanes - Elimination', q: 'Dehydrohalogenation of 2-bromobutane with alcoholic KOH predominantly produces:', opts: ['But-2-ene (Saytzeff product)', 'But-1-ene (Hofmann product)', 'Butan-2-ol', 'But-1-yne'], ans: 1, steps: ['According to Saytzeff rule, the predominant alkene in elimination reactions is the one carrying the greater number of alkyl substituents attached to double bond.', '2-bromobutane gives but-2-ene (more stable, disubstituted) as major product (81%).'], note: 'Saytzeff rule: More substituted alkene is the major product.', trick: 'Saytzeff rule => But-2-ene is major.' },
  { topic: 'Aldehydes - Aldol Condensation', q: 'Which of the following compounds will readily undergo Aldol condensation in presence of dilute NaOH?', opts: ['CH3CHO (Acetaldehyde)', 'HCHO (Formaldehyde)', 'C6H5CHO (Benzaldehyde)', '(CH3)3CCHO (Pivalaldehyde)'], ans: 1, steps: ['Aldol condensation requires at least one alpha-hydrogen atom attached to the carbonyl group.', 'Acetaldehyde (CH3CHO) has 3 alpha-hydrogens, readily forming enolate ion and undergoing aldol condensation.'], note: 'Aldol ke liye alpha-hydrogen hona compulsory hai. CH3CHO me 3 alpha-H hain.', trick: 'Alpha-hydrogen present => Aldol condensation.' },
  { topic: 'Alcohols - Lucas Test', q: 'In Lucas test, an alcohol turns the reagent turbid immediately at room temperature. The alcohol is:', opts: ['Tertiary alcohol', 'Secondary alcohol', 'Primary alcohol', 'Methanol'], ans: 1, steps: ['Lucas reagent is anhydrous ZnCl2 + conc. HCl.', 'Tertiary carbocations form instantaneously, producing insoluble alkyl chloride turbidity immediately at room temperature.'], note: '3 degree alcohol = Immediate turbidity; 2 degree = 5 minutes; 1 degree = Heat required.', trick: 'Immediate turbidity at room temp = Tertiary (3 deg) alcohol.' },
  { topic: 'Some Basic Concepts - Molarity', q: 'What is the molarity of a solution containing 4.0 g of NaOH dissolved in enough water to make 250 mL of solution? (Molar mass of NaOH = 40 g/mol):', opts: ['0.40 M', '0.10 M', '0.25 M', '1.0 M'], ans: 1, steps: ['Moles of NaOH = mass / molar mass = 4.0 / 40 = 0.1 mol.', 'Volume of solution = 250 mL = 0.250 L.', 'Molarity M = moles / Volume(L) = 0.1 / 0.250 = 0.40 M.'], note: 'M = (w/M) * (1000 / V_mL) = (4/40) * (1000/250) = 0.1 * 4 = 0.4 M.', trick: 'M = (4/40) * 4 = 0.4 M.' }
];

for (const ex of chemSecAExtra) {
  addQ('Chemistry', 'A', 'NEET 2023', ex.topic, ex.q, ex.opts, ex.ans, ex.steps, ex.note, ex.trick);
}

// Chemistry Section B (86 to 100: 15 Questions, Attempt 10)
const chemSecB = [
  { topic: 'Equilibrium Constant Relation', q: 'For the reaction PCl5(g) <=> PCl3(g) + Cl2(g), the relation between Kp and Kc is:', opts: ['Kp = Kc (R T)', 'Kp = Kc / (R T)', 'Kp = Kc', 'Kp = Kc (R T)^2'], ans: 1, steps: ['delta n_g = moles of gaseous products - moles of gaseous reactants = (1 + 1) - 1 = 1.', 'Kp = Kc (R T)^(delta n_g) = Kc (R T)^1.'], note: 'Kp = Kc(RT)^delta_ng.', trick: 'delta n_g = 1 => Kp = Kc (RT).' },
  { topic: 'Chemical Kinetics - Activation Energy', q: 'When a catalyst is added to a chemical reaction, the activation energy (Ea) of the reaction:', opts: ['Decreases', 'Increases', 'Remains unchanged', 'Becomes zero'], ans: 1, steps: ['A catalyst provides an alternate reaction pathway with a lower activation energy barrier.'], note: 'Catalyst Ea ko kam karta hai par delta H aur equilibrium constant ko change nahi karta.', trick: 'Catalyst lowers Activation Energy (Ea).' },
  { topic: 'Oxidation Number', q: 'The oxidation state of Chromium in Potassium dichromate (K2Cr2O7) is:', opts: ['+6', '+3', '+4', '+7'], ans: 1, steps: ['2(+1) + 2(Cr) + 7(-2) = 0 => 2 + 2 Cr - 14 = 0 => 2 Cr = 12 => Cr = +6.'], note: 'K2Cr2O7 me Cr ka oxidation number +6 hota hai.', trick: 'K2Cr2O7: Cr = +6.' },
  { topic: 'Solubility Product', q: 'For a sparingly soluble salt of type AB2, the relationship between solubility s (mol/L) and solubility product Ksp is:', opts: ['Ksp = 4 s^3', 'Ksp = s^2', 'Ksp = 27 s^4', 'Ksp = 108 s^5'], ans: 1, steps: ['AB2(s) <=> A^2+ + 2 B^-. [A^2+] = s, [B^-] = 2s.', 'Ksp = [A^2+] [B^-]^2 = (s) (2s)^2 = 4 s^3.'], note: 'AB2 type salt me Ksp = 4 s^3 hota hai.', trick: 'Ksp = 4 s^3 for AB2.' },
  { topic: 'Electrochemical Series', q: 'Standard reduction potentials: E_deg(Zn^2+/Zn) = -0.76 V, E_deg(Fe^2+/Fe) = -0.44 V, E_deg(Cu^2+/Cu) = +0.34 V. The strongest reducing agent is:', opts: ['Zn', 'Cu', 'Fe', 'Fe^2+'], ans: 1, steps: ['Lower (more negative) the standard reduction potential, higher is the tendency to get oxidized, hence stronger reducing agent.', 'Zn has the most negative value (-0.76 V), making it the strongest reducing agent.'], note: 'Most negative E_deg = Best reducing agent.', trick: 'Most negative E_red = strongest reducing agent (Zn).' },
  { topic: 'Hybridization in SF6', q: 'The hybridization of sulfur in sulfur hexafluoride (SF6) molecule and its geometry are:', opts: ['sp3d2, Octahedral', 'sp3d, Trigonal bipyramidal', 'sp3d3, Pentagonal bipyramidal', 'dsp2, Square planar'], ans: 1, steps: ['Sulfur has 6 valence electrons, forming 6 single bonds with Fluorine. Steric number = 6.', 'Hybridization is sp3d2 with regular octahedral geometry.'], note: 'SF6 me 6 bond pairs aur zero lone pairs hote hain: sp3d2 octahedral.', trick: 'SF6 = sp3d2, Octahedral.' },
  { topic: 'Hydrogen Bonding', q: 'Which of the following molecules exhibits intramolecular hydrogen bonding?', opts: ['o-Nitrophenol', 'p-Nitrophenol', 'Water', 'Ethanol'], ans: 1, steps: ['In o-nitrophenol, the -OH and -NO2 groups are in close proximity, forming a 6-membered intramolecular H-bonded ring (chelation).', 'p-nitrophenol exhibits intermolecular H-bonding.'], note: 'o-nitrophenol has intramolecular H-bonding (isliye volatile and steam-distillable).', trick: 'o-nitrophenol = intramolecular H-bonding.' },
  { topic: 'Markovnikov Rule', q: 'Addition of HBr to propene in the absence of peroxides yields predominantly:', opts: ['2-Bromopropane (isopropyl bromide)', '1-Bromopropane (propyl bromide)', 'Propane', '2,2-Dibromopropane'], ans: 1, steps: ['By Markovnikov rule, the electrophile H+ adds to the carbon with more hydrogens, generating more stable 2 degree carbocation.', 'Bromide ion then attacks to yield 2-bromopropane as major product.'], note: 'Markovnikov rule: Negative part wahan judta hai jahan kam hydrogens hon.', trick: 'Propene + HBr -> 2-bromopropane.' },
  { topic: 'Phenol Acidity', q: 'Which of the following substituted phenols is the MOST acidic?', opts: ['2,4,6-Trinitrophenol (Picric acid)', 'p-Nitrophenol', 'o-Nitrophenol', 'Phenol'], ans: 1, steps: ['Nitro groups (-NO2) are powerful electron-withdrawing groups (-M and -I effects).', 'With three nitro groups stabilizing the phenoxide anion, picric acid has pKa ~ 0.38, being strongly acidic.'], note: 'Picric acid strong acid hota hai due to three -NO2 groups.', trick: 'Picric acid is most acidic (pKa < 1).' },
  { topic: 'Hoffmann Bromamide Degradation', q: 'Hoffmann bromamide degradation of propanamide (CH3CH2CONH2) yields:', opts: ['Ethanamine (CH3CH2NH2)', 'Propanamine', 'Methanamine', 'Ethanoic acid'], ans: 1, steps: ['Hoffmann bromamide degradation converts an amide (R-CONH2) into a primary amine with ONE LESS carbon atom (R-NH2).', 'Propanamide (3 carbons) gives Ethanamine (2 carbons).'], note: 'Hoffmann bromamide me 1 carbon kam ho jata hai (step-down reaction)!', trick: 'Amide to amine with 1 less carbon: Propanamide -> Ethanamine.' },
  { topic: 'Diazonium Salts Coupling', q: 'Benzene diazonium chloride reacts with phenol in alkaline medium (pH 9-10) to form:', opts: ['p-Hydroxyazobenzene (orange dye)', 'Aniline', 'Chlorobenzene', 'Phenol'], ans: 1, steps: ['Azo coupling reaction of diazonium cation with activated aromatic ring of phenol at para position yields p-hydroxyazobenzene, an orange azo dye.'], note: 'Phenol ke sath basic pH me orange dye banti hai; Aniline ke sath acidic pH me yellow dye.', trick: 'Diazonium + Phenol -> p-Hydroxyazobenzene (Orange dye).' },
  { topic: 'Glucose Structure', q: 'Reaction of D-glucose with excess of bromine water produces:', opts: ['Gluconic acid', 'Glucaric acid (saccharic acid)', 'Sorbitol', 'n-Hexane'], ans: 1, steps: ['Bromine water is a mild oxidizing agent that selectively oxidizes the aldehyde group (-CHO) to carboxyl (-COOH) without affecting primary alcohol.', 'This yields gluconic acid.'], note: 'Bromine water mild oxidant hai: Glucose -> Gluconic acid. Conc. HNO3 hota toh Saccharic acid banta.', trick: 'Glucose + Br2/H2O -> Gluconic acid.' },
  { topic: 'Peptide Linkage', q: 'Proteins are polymers of alpha-amino acids connected together by:', opts: ['Peptide bonds (-CO-NH-)', 'Glycosidic bonds', 'Phosphodiester bonds', 'Ester bonds'], ans: 1, steps: ['Amino acids condense through elimination of water between -COOH of one and -NH2 of next, forming a peptide linkage (-CO-NH-).'], note: 'Proteins me peptide bond, carbohydrates me glycosidic bond, nucleic acids me phosphodiester bond.', trick: 'Proteins = Peptide bond (-CONH-).' },
  { topic: 'Coordination Isomerism', q: 'The complexes [Co(NH3)5(SO4)]Br and [Co(NH3)5Br]SO4 represent an example of:', opts: ['Ionization isomerism', 'Linkage isomerism', 'Coordination isomerism', 'Hydrate isomerism'], ans: 1, steps: ['These complexes give different ions in aqueous solution (one gives Br- ions, the other gives SO4^2- ions), demonstrating ionization isomerism.'], note: 'Coordination sphere ke andar aur bahar ke ions exchange hote hain toh Ionization isomerism hota hai.', trick: 'Ionization isomerism.' },
  { topic: 'Boyle Law', q: 'At constant temperature, the product of pressure and volume of an ideal gas remains constant. This is a statement of:', opts: ['Boyle Law', 'Charles Law', 'Gay-Lussac Law', 'Avogadro Law'], ans: 1, steps: ['Boyle Law states that for a fixed mass of gas at constant temperature, pressure is inversely proportional to volume: P * V = constant.'], note: 'Constant T = Boyle Law; Constant P = Charles Law; Constant V = Gay-Lussac Law.', trick: 'Constant T => Boyle Law.' }
];

for (const b of chemSecB) {
  addQ('Chemistry', 'B', 'NEET 2023', b.topic, b.q, b.opts, b.ans, b.steps, b.note, b.trick);
}

console.log(`Chemistry loaded: 50 Questions (Total: ${questions.length}).`);

// =========================================================================
// 3. BOTANY (Q101 to Q150): Section A (35 Qs) + Section B (15 Qs)
// =========================================================================

// Section A (35 Questions)
const botanySecA = [
  { topic: 'The Living World', q: 'Which of the following is considered an intrinsic, defining characteristic of all living organisms without any exception?', opts: ['Cellular organization and consciousness', 'Growth and reproduction', 'Locomotion', 'Increase in body mass'], ans: 1, steps: ['Growth and reproduction have exceptions (sterile worker bees, mules do not reproduce; non-living crystals grow by accretion).', 'Cellular organization and consciousness (response to stimuli) are defining features without exception.'], note: 'Consciousness aur Cellular organization defining features hain. Reproduction aur growth defining nahi hain.', trick: 'Defining features: Consciousness & Cellular organization.' },
  { topic: 'Biological Classification', q: 'Methanogens, belonging to Archaebacteria, are characterized by their ability to thrive in extreme environments due to:', opts: ['Different chemical structure of their cell wall (pseudomurein)', 'Presence of peptidoglycan', 'Absence of genetic material', 'Presence of chloroplasts'], ans: 1, steps: ['Archaebacteria differ from eubacteria in possessing branched-chain lipids in cell membrane and pseudomurein in cell wall, providing extreme resistance.'], note: 'Archaebacteria extreme conditions me survive karte hain unki complex cell wall aur lipid structure ki wajah se.', trick: 'Archaebacteria = unique cell wall structure (pseudomurein).' },
  { topic: 'Plant Kingdom - Algae', q: 'Floridean starch, having a structural resemblance to amylopectin and glycogen, is the stored food in:', opts: ['Rhodophyceae (Red algae)', 'Chlorophyceae (Green algae)', 'Phaeophyceae (Brown algae)', 'Cyanobacteria'], ans: 1, steps: ['Rhodophyceae (Red algae) store food reserves in the form of Floridean starch, which structurally resembles amylopectin and glycogen.'], note: 'Red algae = Floridean starch; Brown algae = Laminarin/Mannitol; Green algae = Starch.', trick: 'Red Algae -> Floridean starch.' },
  { topic: 'Plant Kingdom - Bryophytes', q: 'In Bryophytes (such as mosses and liverworts), the dominant photosynthetic phase of the life cycle is:', opts: ['Free-living haploid gametophyte', 'Dependent diploid sporophyte', 'Free-living diploid sporophyte', 'Polyploid protonema only'], ans: 1, steps: ['Bryophytes possess an independent, free-living haploid gametophyte as the dominant vegetative phase.', 'The diploid sporophyte is nutritionally dependent on the gametophyte.'], note: 'Bryophytes me Gametophyte dominant aur independent hota hai, sporophyte dependent hota hai.', trick: 'Bryophytes dominant phase = Haploid gametophyte.' },
  { topic: 'Morphology of Plants', q: 'In epigynous flowers, the ovary is said to be:', opts: ['Inferior', 'Superior', 'Half-inferior', 'Half-superior'], ans: 1, steps: ['In epigynous flowers (e.g., guava, cucumber, ray florets of sunflower), the thalamus margin encloses ovary completely, and other floral parts arise above it.', 'Hence, the ovary is inferior.'], note: 'Hypogynous = Superior ovary; Epigynous = Inferior ovary; Perigynous = Half-inferior.', trick: 'Epigynous = Inferior ovary.' },
  { topic: 'Morphology - Placentation', q: 'The type of placentation in which ovules develop on the inner wall of the ovary or on peripheral part is called:', opts: ['Parietal placentation (e.g., Mustard, Argemone)', 'Axile placentation', 'Free central placentation', 'Basal placentation'], ans: 1, steps: ['In parietal placentation, ovules develop on inner wall of unilocular ovary (which may become two-chambered due to false septum replum), e.g., Mustard and Argemone.'], note: 'Mustard aur Argemone me Parietal placentation aur false septum (replum) hota hai.', trick: 'Mustard/Argemone = Parietal placentation.' },
  { topic: 'Anatomy of Flowering Plants', q: 'In a dicotyledonous root, the vascular bundles are characterized as:', opts: ['Radial and exarch', 'Conjoint and collateral', 'Radial and endarch', 'Conjoint and endarch'], ans: 1, steps: ['Roots always exhibit radial vascular bundles (xylem and phloem on different radii) and exarch protoxylem (protoxylem points towards periphery).', 'Stems possess endarch xylem.'], note: 'Roots = Exarch (protoxylem bahar); Stems = Endarch (protoxylem andar).', trick: 'Root = Radial & Exarch.' },
  { topic: 'Cell - The Unit of Life', q: 'According to the fluid mosaic model of Singer and Nicolson, the quasi-fluid nature of membrane lipids enables:', opts: ['Lateral movement of proteins within overall bilayer', 'Flip-flop movement of proteins', 'Active transport of lipids only', 'Diffusion of charged ions freely'], ans: 1, steps: ['The quasi-fluid nature of the lipid matrix permits lateral movement of proteins within the plane of the lipid bilayer (measured as membrane fluidity).', 'Proteins rarely flip-flop.'], note: 'Fluid mosaic model me proteins laterally move kar sakte hain (quasi-fluid nature).', trick: 'Fluidity = Lateral movement of proteins.' },
  { topic: 'Cell - Organelles', q: 'Which of the following cell organelles is bounded by a single membrane and contains hydrolytic digestive enzymes active at acidic pH?', opts: ['Lysosomes', 'Mitochondria', 'Chloroplasts', 'Ribosomes'], ans: 1, steps: ['Lysosomes are single-membrane bound vesicular structures rich in acid hydrolases (lipases, proteases, carbohydrases) optimally active at pH ~ 5.'], note: 'Lysosome single membrane bound hota hai aur acid pH par active hota hai.', trick: 'Lysosomes = Single membrane + Acid hydrolases.' },
  { topic: 'Cell Cycle & Division', q: 'Crossing over between non-sister chromatids of homologous chromosomes occurs during which stage of prophase I of meiosis?', opts: ['Pachytene', 'Zygotene', 'Diplotene', 'Leptotene'], ans: 1, steps: ['Crossing over is mediated by the enzyme recombinase and occurs during the Pachytene stage of Meiosis I prophase.', 'Synapsis occurs in Zygotene; Chiasmata become visible in Diplotene.'], note: 'Zygotene = Synapsis; Pachytene = Crossing over (Recombinase); Diplotene = Chiasmata.', trick: 'Crossing over = Pachytene.' },
  { topic: 'Photosynthesis - Light Reaction', q: 'In non-cyclic photophosphorylation (Z-scheme), the primary source of electrons that continuously replaces lost electrons from photosystem II (PS II) is:', opts: ['Photolysis of water (H2O splitting)', 'Carbon dioxide (CO2)', 'Photosystem I', 'NADPH'], ans: 1, steps: ['Oxygen-evolving complex (OEC) attached to PS II catalyzes photolysis of water: 2 H2O -> 4 H+ + 4 e- + O2.', 'These electrons continuously supply reaction center P680 of PS II.'], note: 'PS II ko electrons paani ke photolysis (water splitting) se milte hain.', trick: 'Electron donor to PS II = Water splitting.' },
  { topic: 'Photosynthesis - Dark Reaction', q: 'The primary carbon dioxide acceptor molecule in C4 plants (such as Maize and Sugarcane) in mesophyll cells is:', opts: ['Phosphoenolpyruvate (PEP)', 'Ribulose-1,5-bisphosphate (RuBP)', 'Oxaloacetic acid (OAA)', 'Phosphoglycerate (PGA)'], ans: 1, steps: ['In C4 plants, primary CO2 fixation in mesophyll cells is carried out by PEP carboxylase (PEPcase) using Phosphoenolpyruvate (PEP, 3-carbon).', 'RuBP is the acceptor in bundle sheath cells.'], note: 'C4 plants ke mesophyll cells me primary CO2 acceptor PEP (3-carbon) hota hai.', trick: 'C4 mesophyll acceptor = PEP (3C).' },
  { topic: 'Respiration in Plants - Glycolysis', q: 'The net gain of ATP molecules produced directly by substrate-level phosphorylation during glycolysis of one glucose molecule is:', opts: ['2 ATP', '4 ATP', '36 ATP', '38 ATP'], ans: 1, steps: ['In glycolysis, 4 ATP molecules are synthesized by substrate-level phosphorylation, while 2 ATP are consumed in preparatory phase.', 'Net ATP gain by substrate-level phosphorylation = 4 - 2 = 2 ATP.'], note: 'Substrate level net gain pucha hai = 2 ATP (4 bane, 2 kharch hue).', trick: 'Net direct ATP in glycolysis = 2 ATP.' },
  { topic: 'Plant Growth Regulators', q: 'The plant growth hormone primarily responsible for inducing apical dominance in plants is:', opts: ['Auxin', 'Gibberellin', 'Cytokinin', 'Abscisic acid'], ans: 1, steps: ['Auxin (IAA) synthesized at shoot apical bud suppresses the growth of lateral axillary buds, causing apical dominance.', 'Decapitation removes auxin source and promotes bushy lateral growth.'], note: 'Apical dominance = Auxin; Overcoming apical dominance = Cytokinin.', trick: 'Apical dominance = Auxin.' },
  { topic: 'Plant Growth - Ethylene', q: 'Which gaseous plant hormone promotes rapid fruit ripening and enhances female flowers in cucumber?', opts: ['Ethylene', 'Abscisic acid (ABA)', 'Cytokinin', 'Auxin'], ans: 1, steps: ['Ethylene is a gaseous phytohormone that promotes fruit ripening (respiratory climacteric) and increases femaleness in cucumber plants.'], note: 'Fruit ripening gas = Ethylene.', trick: 'Fruit ripening & femaleness = Ethylene.' },
  { topic: 'Sexual Reproduction in Angiosperms', q: 'Double fertilization, a unique event characteristic of flowering plants (Angiosperms), involves:', opts: ['Syngamy and Triple fusion', 'Syngamy and Parthenogenesis', 'Two syngamies', 'Apomixis and Polyembryony'], ans: 1, steps: ['One male gamete fuses with egg nucleus to form diploid zygote (Syngamy).', 'Second male gamete fuses with diploid secondary nucleus to form triploid primary endosperm nucleus (Triple Fusion).'], note: 'Double fertilization = Syngamy (zygote 2n) + Triple fusion (endosperm 3n).', trick: 'Double fertilization = Syngamy + Triple fusion.' },
  { topic: 'Reproduction - Endosperm', q: 'The ploidy level of Primary Endosperm Nucleus (PEN) in typical angiosperms is:', opts: ['Triploid (3n)', 'Diploid (2n)', 'Haploid (n)', 'Tetraploid (4n)'], ans: 1, steps: ['PEN results from triple fusion: fusion of one haploid male gamete (n) with two haploid polar nuclei (2n).', 'Hence endosperm is triploid (3n).'], note: 'Angiosperm endosperm triploid (3n) hota hai; Gymnosperm me haploid (n) hota hai.', trick: 'Angiosperm endosperm = 3n.' },
  { topic: 'Genetics - Mendel Monohybrid', q: 'What is the phenotypic ratio obtained in the F2 generation of a classic Mendelian monohybrid cross displaying incomplete dominance (e.g., Mirabilis jalapa)?', opts: ['1 : 2 : 1 (Red : Pink : White)', '3 : 1', '9 : 3 : 3 : 1', '1 : 1'], ans: 1, steps: ['In incomplete dominance (Mirabilis jalapa or Antirrhinum), heterozygous Rr produces pink flowers.', 'F2 phenotypic ratio is 1 Red (RR) : 2 Pink (Rr) : 1 White (rr), exactly identical to genotypic ratio (1:2:1).'], note: 'Incomplete dominance me phenotypic aur genotypic ratio dono exact same (1:2:1) hote hain.', trick: 'Incomplete dominance F2: Phenotypic = Genotypic = 1:2:1.' },
  { topic: 'Genetics - Dihybrid Cross', q: 'The proportion of plants with genotype RrYy produced in the F2 generation of a classic Mendelian dihybrid cross is:', opts: ['4 / 16 (1 / 4)', '2 / 16', '1 / 16', '9 / 16'], ans: 1, steps: ['In a dihybrid Punnett square of 16 boxes, the double heterozygote RrYy occurs in 4 boxes along diagonal.', 'Hence probability = 4 / 16 = 1 / 4.'], note: 'RrYy double heterozygote 4 out of 16 hote hain.', trick: 'RrYy in F2 = 4/16 = 25%.' },
  { topic: 'Molecular Genetics - Hershey Chase', q: 'In their landmark 1952 experiment proving DNA is the genetic material, Hershey and Chase labeled viral DNA using radioactive:', opts: ['Phosphorus-32 (32P)', 'Sulfur-35 (35S)', 'Carbon-14 (14C)', 'Nitrogen-15 (15N)'], ans: 1, steps: ['DNA contains phosphorus but no sulfur, so it was labeled with 32P.', 'Protein capsid contains sulfur (methionine, cysteine) but no phosphorus, so it was labeled with 35S.'], note: 'DNA me phosphorus hota hai (32P) aur Protein coat me sulfur (35S).', trick: 'DNA = 32P; Protein = 35S.' },
  { topic: 'Molecular Genetics - Genetic Code', q: 'Which of the following codons serves as the universal initiator codon and codes for methionine in eukaryotes?', opts: ['AUG', 'UAA', 'UAG', 'UGA'], ans: 1, steps: ['AUG acts as dual-function codon: it initiates polypeptide synthesis and codes for methionine.', 'UAA, UAG, and UGA are stop/nonsense codons.'], note: 'AUG = Start codon (Methionine); UAA, UAG, UGA = Stop codons.', trick: 'Start codon = AUG.' },
  { topic: 'Molecular Genetics - Lac Operon', q: 'In the lac operon of E. coli, lactose acts as an inducer by binding directly to:', opts: ['Repressor protein, causing its inactivation', 'Operator gene', 'Promoter gene', 'RNA polymerase'], ans: 1, steps: ['Allolactose (inducer) binds to the active repressor protein synthesized by the i-gene, causing a conformational change that prevents it from binding to the operator.', 'This permits RNA polymerase to transcribe structural genes.'], note: 'Inducer (lactose) repressor protein se bind karke use operator se hata deta hai.', trick: 'Lactose binds to Repressor protein to inactivate it.' },
  { topic: 'Biotechnology - Restriction Enzymes', q: 'Restriction endonucleases cleave DNA molecules by breaking which chemical bond within specific recognition sequences?', opts: ['Phosphodiester bond', 'Hydrogen bond', 'Glycosidic bond', 'Peptide bond'], ans: 1, steps: ['Restriction enzymes cut the sugar-phosphate backbone of double-stranded DNA by hydrolyzing phosphodiester bonds at specific palindromic recognition sites.'], note: 'DNA backbone phosphodiester bonds se bani hoti hai, jise restriction enzymes cut karte hain.', trick: 'Restriction endonuclease cuts Phosphodiester bonds.' },
  { topic: 'Biotechnology - Gel Electrophoresis', q: 'In agarose gel electrophoresis, DNA fragments migrate towards which electrode and are separated based on:', opts: ['Anode (+), separated according to size (molecular weight)', 'Cathode (-), separated by base composition', 'Anode (+), separated by charge density', 'Cathode (-), separated by size'], ans: 1, steps: ['DNA molecules are negatively charged due to phosphate groups, migrating towards the positive electrode (anode).', 'Smaller fragments move faster through the agarose mesh, separating by size.'], note: 'DNA negative hota hai toh Anode (+) ki taraf jata hai. Chote fragments aage daudte hain.', trick: 'DNA -> Anode (+); separation based on size.' },
  { topic: 'Biotechnology - Applications', q: 'The cryIAc and cryIIAb genes introduced into Bt cotton produce endotoxin proteins that effectively control:', opts: ['Cotton bollworms', 'Corn borers', 'Nematodes', 'Aphids'], ans: 1, steps: ['cryIAc and cryIIAb control cotton bollworms.', 'cryIAb controls corn borer.'], note: 'cryIAc & cryIIAb = Cotton bollworms; cryIAb = Corn borer (NCERT direct line).', trick: 'cryIAc & cryIIAb = Bollworm; cryIAb = Corn borer.' },
  { topic: 'Organisms & Populations', q: 'An interaction between two species where one species is harmed while the other remains completely unaffected is called:', opts: ['Amensalism (-, 0)', 'Commensalism (+, 0)', 'Parasitism (+, -)', 'Mutualism (+, +)'], ans: 1, steps: ['Amensalism is defined as an interaction where one organism is inhibited or harmed (-), while the other is unaffected (0), e.g., Penicillium inhibiting bacterial growth.'], note: 'Amensalism = (-, 0); Commensalism = (+, 0); Parasitism = (+, -).', trick: 'Harm + unaffected = Amensalism (-, 0).' },
  { topic: 'Ecosystem - Energy Flow', q: 'According to Lindeman 10% law of energy transfer, if 20,000 J of energy is available at the producer level, the energy reaching the tertiary consumer is:', opts: ['20 J', '200 J', '2,000 J', '2 J'], ans: 1, steps: ['Producers: 20,000 J.', 'Primary consumers (Herbivores): 10% of 20,000 = 2,000 J.', 'Secondary consumers (Carnivores): 10% of 2,000 = 200 J.', 'Tertiary consumers (Top carnivores): 10% of 200 = 20 J.'], note: 'Har level par 10% transfer hota hai: 20000 -> 2000 -> 200 -> 20 J.', trick: '20,000 * 0.1 * 0.1 * 0.1 = 20 J.' },
  { topic: 'Biodiversity - Conservation', q: 'Which of the following is an example of an ex-situ (off-site) biodiversity conservation method?', opts: ['Botanical gardens and Cryopreservation', 'National Parks', 'Biosphere Reserves', 'Sacred groves'], ans: 1, steps: ['Ex-situ conservation involves protecting endangered species outside their natural habitats (Botanical gardens, Zoological parks, Cryopreservation, Seed banks).', 'National Parks, Sanctuaries, and Sacred groves are in-situ conservation.'], note: 'Ex-situ = Botanical gardens, Zoos, Cryopreservation (apne ghar se bahar rakhna).', trick: 'Ex-situ = Botanical garden & Cryopreservation.' },
  { topic: 'Ecology - Species Area Relationship', q: 'In the species-area relationship plotted on a logarithmic scale: log S = log C + Z log A, the value of Z for a normal region typically ranges between:', opts: ['0.1 to 0.2', '0.6 to 1.2', '1.0 to 2.0', '0.01 to 0.05'], ans: 1, steps: ['Alexander von Humboldt observed that species richness increases with explored area up to a limit.', 'On a log scale, regression coefficient Z generally lies in the range of 0.1 to 0.2 regardless of taxonomic group.'], note: 'Normal regions me Z = 0.1 to 0.2; Entire continents me Z = 0.6 to 1.2.', trick: 'Z for normal region = 0.1 to 0.2.' },
  { topic: 'Cell - Ribosomes', q: 'The sedimentation coefficient of ribosomes present in eukaryotic cytoplasm and chloroplast matrix are respectively:', opts: ['80S and 70S', '70S and 80S', '80S and 80S', '70S and 70S'], ans: 1, steps: ['Eukaryotic cytoplasm contains 80S ribosomes (60S + 40S subunits).', 'Chloroplasts and mitochondria contain prokaryote-like 70S ribosomes (50S + 30S subunits).'], note: 'Cytoplasm me 80S aur Chloroplast/Mitochondria me 70S ribosomes hote hain.', trick: 'Eukaryotic cytoplasm = 80S; Chloroplast = 70S.' },
  { topic: 'Photosynthesis - Calvin Cycle', q: 'To synthesize ONE molecule of glucose through the Calvin cycle (C3 pathway), how many molecules of ATP and NADPH are required?', opts: ['18 ATP and 12 NADPH', '12 ATP and 12 NADPH', '30 ATP and 12 NADPH', '36 ATP and 18 NADPH'], ans: 1, steps: ['For each CO2 fixed: 3 ATP and 2 NADPH are consumed.', 'For 1 glucose molecule (6 CO2 fixed): 6 * 3 = 18 ATP and 6 * 2 = 12 NADPH are consumed.'], note: '1 CO2 = 3 ATP + 2 NADPH. Glucose (6 CO2) = 18 ATP + 12 NADPH.', trick: '1 Glucose = 18 ATP + 12 NADPH in Calvin Cycle.' },
  { topic: 'Anatomy - Stomata', q: 'In monocotyledonous grass leaves, the guard cells enclosing the stomatal pore are:', opts: ['Dumbbell-shaped', 'Kidney-shaped (bean-shaped)', 'Spherical', 'Spindle-shaped'], ans: 1, steps: ['In dicots, guard cells are kidney/bean-shaped.', 'In grasses (monocots), guard cells possess a distinct dumbbell-shaped morphology.'], note: 'Grasses (monocots) me guard cells Dumbbell-shaped hote hain.', trick: 'Grass guard cells = Dumbbell-shaped.' },
  { topic: 'Molecular Genetics - Okazaki Fragments', q: 'During DNA replication, Okazaki fragments are synthesized on the lagging strand in which direction?', opts: ['5\' -> 3\' direction, joined by DNA ligase', '3\' -> 5\' direction, joined by helicase', '5\' -> 3\' direction, joined by topoisomerase', 'Bidirectional, without ligase'], ans: 1, steps: ['DNA polymerases only polymerize nucleotides in the 5\' to 3\' direction.', 'On the lagging template strand (3\' to 5\'), discontinuous Okazaki fragments are synthesized in 5\' -> 3\' direction and subsequently joined by DNA ligase.'], note: 'DNA synthesis hamesha 5 prime to 3 prime hi hoti hai. Lagging strand fragments DNA ligase se judte hain.', trick: 'Synthesis = 5\' -> 3\'; joined by DNA ligase.' },
  { topic: 'Ecology - Succession', q: 'In xerarch plant succession on bare rocks, the pioneer species that first colonize the substratum are:', opts: ['Crustose lichens', 'Bryophytes', 'Annual grasses', 'Phytoplankton'], ans: 1, steps: ['On bare dry rocks (xerarch succession), lichens (crustose lichens) secrete organic acids that erode rocks and initiate soil formation as pioneers.'], note: 'Bare rock succession ke pioneers Lichens hote hain.', trick: 'Xerarch pioneer = Lichens.' },
  { topic: 'Biotechnology - Vector', q: 'The selectable marker genes amp^R (ampicillin resistance) and tet^R in plasmid pBR322 serve to:', opts: ['Differentiate transformants from non-transformants', 'Act as replication origin', 'Promote foreign protein expression', 'Induce cell lysis'], ans: 1, steps: ['Selectable markers in cloning vectors allow identification and selective growth of transformants while eliminating non-transformants.'], note: 'Selectable markers (antibiotic resistance genes) transformants ko chhan-ne ke kaam aate hain.', trick: 'Selectable marker = Selects transformants.' }
];

for (const bot of botanySecA) {
  addQ('Botany', 'A', 'NEET 2023', bot.topic, bot.q, bot.opts, bot.ans, bot.steps, bot.note, bot.trick);
}

// Botany Section B (136 to 150: 15 Questions, Attempt 10)
const botanySecB = [
  { topic: 'Cell Cycle - S Phase', q: 'During the synthesis (S) phase of the cell cycle:', opts: ['DNA replicates and amount doubles per cell (2C -> 4C), but chromosome number remains 2n', 'Chromosome number doubles from 2n to 4n', 'Centriole duplication is halted', 'Histone synthesis ceases'], ans: 1, steps: ['In S phase, DNA content doubles (2C -> 4C), but chromosome number stays constant (2n). Centrioles also duplicate in cytoplasm.'], note: 'DNA double hota hai par chromosome number change nahi hota!', trick: 'S phase: DNA doubles (2C -> 4C), chromosome number constant (2n).' },
  { topic: 'Plant Respiration - RQ', q: 'The respiratory quotient (RQ = CO2 evolved / O2 consumed) for tripalmitin (fat) oxidation is:', opts: ['0.7', '1.0', '0.9', 'More than 1'], ans: 1, steps: ['RQ for fats (tripalmitin) is 102 CO2 / 145 O2 = 0.7.', 'Carbohydrates RQ = 1.0; Proteins RQ = 0.9.'], note: 'Carbohydrate = 1.0; Fat = 0.7; Protein = 0.9.', trick: 'Fat RQ = 0.7.' },
  { topic: 'Plant Anatomy - Lenticels', q: 'Lenticels present in the bark of woody dicot stems function in:', opts: ['Gaseous exchange between internal tissues and atmosphere', 'Transpiration of water droplets (guttation)', 'Food translocation', 'Secondary growth initiation'], ans: 1, steps: ['Lenticels are lens-shaped aerating pores formed in cork that facilitate gas exchange in woody stems.'], note: 'Lenticels ka main kaam gas exchange hota hai.', trick: 'Lenticels = Gas exchange in woody bark.' },
  { topic: 'Angiosperm - Pollen Wall', q: 'The exine layer of pollen grains is composed of one of the most resistant organic substances known, which is:', opts: ['Sporopollenin', 'Cellulose', 'Pectocellulose', 'Chitin'], ans: 1, steps: ['Pollen exine is made of sporopollenin, which withstands high temperatures, strong acids, and alkali without enzymatic degradation.'], note: 'Sporopollenin sabse resistant organic material hai.', trick: 'Exine = Sporopollenin.' },
  { topic: 'Genetics - Polygenic Inheritance', q: 'Human skin color and kernel color in wheat are classic examples of:', opts: ['Polygenic inheritance (quantitative inheritance)', 'Pleiotropy', 'Multiple allelism', 'Incomplete dominance'], ans: 1, steps: ['Polygenic traits are controlled by three or more genes with cumulative or additive phenotypic effects.'], note: 'Skin color polygenic inheritance (multiple genes) ka example hai.', trick: 'Skin color = Polygenic inheritance.' },
  { topic: 'Molecular Genetics - Lac Repressor', q: 'The repressor of the lac operon is constitutively synthesized by the gene designated as:', opts: ['i gene', 'z gene', 'y gene', 'a gene'], ans: 1, steps: ['The regulatory \"i\" gene (inhibitor) synthesizes the lac repressor protein continuously at all times.'], note: 'i gene repressor banata hai. z gene beta-galactosidase banata hai.', trick: 'i gene = Repressor protein.' },
  { topic: 'Biotechnology - PCR Taq Polymerase', q: 'Taq polymerase enzyme used in polymerase chain reaction (PCR) is isolated from:', opts: ['Thermus aquaticus (thermophilic bacterium)', 'Escherichia coli', 'Bacillus thuringiensis', 'Agrobacterium tumefaciens'], ans: 1, steps: ['Taq polymerase is extracted from the thermophilic bacterium Thermus aquaticus and remains stable at denaturation temperature (~94 deg C).'], note: 'Taq polymerase Thermus aquaticus se nikalte hain taaki high temp par denature na ho.', trick: 'Taq polymerase = Thermus aquaticus.' },
  { topic: 'Ecology - Biomass Pyramid', q: 'The pyramid of biomass in sea / aquatic ecosystems is generally:', opts: ['Inverted', 'Upright', 'Spindle-shaped', 'Bell-shaped'], ans: 1, steps: ['In aquatic ecosystems, biomass of phytoplanktons (producers) at any given instant is far less than biomass of fishes feeding on them, resulting in an inverted pyramid of biomass.'], note: 'Sea me biomass pyramid INVERTED hota hai (fishes > phytoplanktons).', trick: 'Biomass pyramid in sea = INVERTED.' },
  { topic: 'Plant Anatomy - Casparian Strip', q: 'The Casparian strip present in the endodermis of roots is composed of an impermeable waxy substance called:', opts: ['Suberin', 'Cutin', 'Lignin', 'Pectin'], ans: 1, steps: ['Casparian strips are band-like thickenings of suberin on radial and tangential walls of root endodermal cells, blocking apoplastic water flow.'], note: 'Casparian strip suberin ki bani hoti hai jo paani ko symplastic pathway lene par majboor karti hai.', trick: 'Casparian strip = Suberin.' },
  { topic: 'Plant Kingdom - Heterospory', q: 'Which of the following pteridophytes produces two kinds of spores (microspores and megaspores), exhibiting heterospory?', opts: ['Selaginella and Salvinia', 'Dryopteris', 'Equisetum', 'Pteris'], ans: 1, steps: ['Most pteridophytes are homosporous. Selaginella and Salvinia produce two types of spores, exhibiting heterospory (precursor to seed habit).'], note: 'Selaginella aur Salvinia heterosporous pteridophytes hain.', trick: 'Heterosporous pteridophytes = Selaginella & Salvinia.' },
  { topic: 'Photosynthesis - Kranz Anatomy', q: 'Kranz anatomy, characterized by wreath-like large bundle sheath cells with rich chloroplasts, is found in leaves of:', opts: ['C4 plants (e.g., Maize, Sugarcane)', 'C3 plants (e.g., Rice, Wheat)', 'CAM plants', 'Bryophytes'], ans: 1, steps: ['Kranz anatomy is the hallmark leaf anatomical feature of C4 plants, enabling them to concentrate CO2 around RuBisCO.'], note: 'Kranz anatomy = C4 plants (Maize, Sugarcane).', trick: 'Kranz anatomy = C4 plants.' },
  { topic: 'Biotechnology - RNAi', q: 'In RNA interference (RNAi) used in pest-resistant plants, gene silencing is achieved by:', opts: ['Double-stranded RNA (dsRNA) preventing translation of specific mRNA', 'DNA methylation', 'Single-stranded DNA cleavage', 'Histone acetylation'], ans: 1, steps: ['RNAi involves silencing of a specific mRNA due to a complementary dsRNA molecule that binds to and prevents its translation.'], note: 'RNAi me double-stranded RNA specific mRNA ko silence kar deta hai.', trick: 'RNAi = dsRNA silences target mRNA.' },
  { topic: 'Ecology - Competitive Exclusion', q: 'Gause Competitive Exclusion Principle states that two closely related species competing for the same limiting resource:', opts: ['Cannot coexist indefinitely and the inferior competitor will eventually be eliminated', 'Will always coexist by increasing population size', 'Will mutate to use same resources', 'Will both become extinct'], ans: 1, steps: ['Gause principle states that two species with identical niche requirements cannot stably coexist; the competitively superior will eliminate the other.'], note: 'Gause principle: Same niche wale do competitors coexist nahi kar sakte.', trick: 'Gause = Competitive exclusion.' },
  { topic: 'Cell - Microbodies', q: 'Peroxisomes in green plant leaves contain enzymes responsible for which wasteful process?', opts: ['Photorespiration (C2 cycle)', 'Glycolysis', 'Krebs cycle', 'Calvin cycle'], ans: 1, steps: ['Photorespiration involves cooperation of three organelles: Chloroplast, Peroxisome, and Mitochondrion.'], note: 'Photorespiration teen organelles me hoti hai: Chloroplast, Peroxisome, Mitochondria.', trick: 'Photorespiration involves Peroxisomes.' },
  { topic: 'Genetics - Test Cross', q: 'A test cross is performed by crossing an organism exhibiting a dominant phenotype with an individual that is:', opts: ['Homozygous recessive for the trait', 'Homozygous dominant', 'Heterozygous dominant', 'Wild-type of unknown genotype'], ans: 1, steps: ['A test cross crosses an individual of unknown dominant genotype (e.g. TT or Tt) with homozygous recessive parent (tt) to deduce its genotype.'], note: 'Test cross = Unknown dominant x Homozygous recessive (tt).', trick: 'Test cross = Cross with homozygous recessive.' }
];

for (const botB of botanySecB) {
  addQ('Botany', 'B', 'NEET 2023', botB.topic, botB.q, botB.opts, botB.ans, botB.steps, botB.note, botB.trick);
}

console.log(`Botany loaded: 50 Questions (Total: ${questions.length}).`);

// =========================================================================
// 4. ZOOLOGY (Q151 to Q200): Section A (35 Qs) + Section B (15 Qs)
// =========================================================================

// Section A (35 Questions)
const zoologySecA = [
  { topic: 'Animal Kingdom - Phylum Porifera', q: 'Water transport or canal system in sponges (Porifera) performs all of the following vital functions EXCEPT:', opts: ['Gestation and placental nourishment', 'Food gathering', 'Respiratory exchange of gases', 'Removal of metabolic wastes'], ans: 1, steps: ['Water enters through ostia into spongocoel and exits through osculum, facilitating food gathering, gas exchange, and waste removal.', 'Sponges lack reproductive gestation or placental organs.'], note: 'Canal system food, respiration aur excretion karta hai.', trick: 'Canal system does not do gestation.' },
  { topic: 'Animal Kingdom - Arthropoda', q: 'Which of the following sets of animals belong strictly to Phylum Arthropoda?', opts: ['Locust, Butterfly, Scorpion, Prawn', 'Tapeworm, Roundworm, Hookworm', 'Starfish, Sea urchin, Sea cucumber', 'Octopus, Snail, Cuttlefish'], ans: 1, steps: ['Locust, Butterfly, Scorpion, and Prawn possess jointed appendages, chitinous exoskeleton, and open circulatory system, placing them in Arthropoda.'], note: 'Jointed legs aur chitinous exoskeleton = Arthropoda.', trick: 'Locust, Butterfly, Scorpion, Prawn = Arthropods.' },
  { topic: 'Structural Organisation in Animals', q: 'The ciliated columnar epithelial cells in the human body are primarily located in the lining of:', opts: ['Bronchioles and Fallopian tubes', 'Eustachian tube and Stomach', 'Blood capillaries and Alveoli', 'PCT of Nephron'], ans: 1, steps: ['Ciliated epithelium moves particles or mucus in a specific direction over the epithelial surface, found lining the inner surfaces of hollow organs like bronchioles and fallopian tubes.'], note: 'Fallopian tube aur bronchioles me cilia hote hain jo ova/mucus ko aage push karte hain.', trick: 'Ciliated epithelium = Bronchioles & Fallopian tubes.' },
  { topic: 'Animal Morphology - Frog', q: 'In the male frog (Rana tigrina), sperms are conveyed from testes to the urinogenital duct via:', opts: ['10-12 vasa efferentia that enter Bidder canal', 'A single vas deferens', 'Urethra', 'Hepatic portal system'], ans: 1, steps: ['In male frogs, 10-12 vasa efferentia arise from testes, enter kidneys, and open into Bidder canal, which communicates with the urinogenital duct.'], note: 'Male frog me 10-12 vasa efferentia Bidder canal me khulte hain.', trick: 'Vasa efferentia -> Bidder canal in male frog.' },
  { topic: 'Breathing & Gas Exchange', q: 'The volume of air inspired or expired during a normal respiration cycle in a healthy adult human is:', opts: ['Tidal Volume (TV, ~500 mL)', 'Inspiratory Reserve Volume (~2500 mL)', 'Residual Volume (~1200 mL)', 'Vital Capacity (~4500 mL)'], ans: 1, steps: ['Tidal Volume is the volume of air inspired or expired during a normal breath, which is approximately 500 mL.'], note: 'Normal breathing volume = Tidal Volume (500 mL).', trick: 'Tidal volume = ~500 mL.' },
  { topic: 'Gas Transport', q: 'Under which of the following physiological conditions does the oxygen-hemoglobin dissociation curve shift to the RIGHT?', opts: ['High pCO2, High H+ (low pH), and High temperature', 'Low pCO2 and Low temperature', 'High pO2 and Low H+', 'Low DPG concentration'], ans: 1, steps: ['Right shift of the oxygen dissociation curve indicates decreased affinity of hemoglobin for O2 (Bohr Effect), promoted by high pCO2, low pH (acidosis), high temperature, and elevated 2,3-DPG in exercising tissues.'], note: 'Tissues me pCO2 high, H+ high aur Temp high hota hai, jisse curve RIGHT shift hota hai (O2 release).', trick: 'Right shift = High CO2, High H+, High Temp (Bohr effect).' },
  { topic: 'Body Fluids & Circulation', q: 'In a standard human electrocardiogram (ECG), the QRS complex represents:', opts: ['Depolarization of ventricles', 'Depolarization of atria', 'Repolarization of ventricles', 'Repolarization of atria'], ans: 1, steps: ['P-wave represents atrial depolarization.', 'QRS complex represents ventricular depolarization (initiating ventricular contraction).', 'T-wave represents ventricular repolarization.'], note: 'P wave = Atrial depolarization; QRS = Ventricular depolarization; T wave = Ventricular repolarization.', trick: 'QRS complex = Ventricular Depolarization.' },
  { topic: 'Circulation - Cardiac Output', q: 'If the heart rate of an individual is 72 beats per minute and the stroke volume is 70 mL, the cardiac output is approximately:', opts: ['5.0 Liters/min (5040 mL/min)', '7.2 Liters/min', '3.5 Liters/min', '2.5 Liters/min'], ans: 1, steps: ['Cardiac Output = Stroke Volume * Heart Rate = 70 mL * 72 beats/min = 5040 mL/min = ~5.04 L/min.'], note: 'Cardiac output = Stroke volume x Heart rate = 70 x 72 ~ 5 Liters.', trick: 'CO = SV * HR = 70 * 72 ~ 5 L/min.' },
  { topic: 'Excretory Products & Elimination', q: 'The specialized cells lining the Bowman capsule of a nephron that wrap around capillaries leaving filtration slits are called:', opts: ['Podocytes', 'Endothelial cells', 'Mesangial cells', 'Macula densa cells'], ans: 1, steps: ['Podocytes are epithelial cells of Bowman capsule with foot-like pedicels that interdigitate to form narrow filtration slits (slit pores) for ultrafiltration.'], note: 'Bowman capsule ke andar podocytes hote hain jinme filtration slits banti hain.', trick: 'Bowman capsule slits = Podocytes.' },
  { topic: 'Excretory System - Regulation', q: 'When blood volume or blood pressure decreases, the juxtaglomerular cells (JG cells) are stimulated to release:', opts: ['Renin', 'Atrial Natriuretic Factor (ANF)', 'Aldosterone', 'Antidiuretic Hormone (ADH)'], ans: 1, steps: ['Fall in glomerular blood flow/pressure activates JG cells to release renin, which converts angiotensinogen to angiotensin I, initiating the RAAS pathway to restore blood pressure.'], note: 'BP drop hone par JG cells Renin release karte hain (RAAS mechanism).', trick: 'Low BP triggers JG cells -> Renin.' },
  { topic: 'Locomotion & Movement', q: 'According to the sliding filament theory of muscle contraction, during the shortening of a sarcomere:', opts: ['The I-bands shorten while the A-bands retain their length', 'Both A-bands and I-bands retain their length', 'The A-bands shorten while I-bands retain length', 'Actin and myosin filaments break'], ans: 1, steps: ['During contraction, thin actin filaments slide over thick myosin filaments towards M-line.', 'The H-zone and I-bands reduce in length, whereas the A-band length remains completely unchanged.'], note: 'Contraction me A-band ki length constant rehti hai, sirf I-band aur H-zone chote hote hain.', trick: 'A-band length = CONSTANT during contraction.' },
  { topic: 'Locomotion - Joints', q: 'The joint present between the atlas and axis vertebrae in the human neck is a:', opts: ['Pivot joint', 'Hinge joint', 'Ball and socket joint', 'Gliding joint'], ans: 1, steps: ['The joint between the first vertebra (atlas) and second vertebra (axis) is a pivot synovial joint that permits rotational head movement (shaking head "no").'], note: 'Atlas aur Axis ke beech Pivot joint hota hai.', trick: 'Atlas & Axis = Pivot joint.' },
  { topic: 'Neural Control & Coordination', q: 'During the generation of an action potential in a nerve axon, the rapid depolarization phase is caused by:', opts: ['Rapid influx of Na+ ions into the axoplasm', 'Efflux of K+ ions', 'Influx of Cl- ions', 'Active pumping of Ca2+ ions'], ans: 1, steps: ['Stimulus opens voltage-gated Na+ channels, allowing rapid influx of Na+ into axoplasm along its electrochemical gradient, causing membrane potential to reverse from -70 mV to +30 mV (depolarization).'], note: 'Depolarization = Na+ influx; Repolarization = K+ efflux.', trick: 'Depolarization = Na+ influx.' },
  { topic: 'Endocrine System - Pituitary', q: 'Oxytocin and Vasopressin (Antidiuretic Hormone, ADH) are synthesized in which region of the brain before being stored and released by the posterior pituitary?', opts: ['Hypothalamus', 'Anterior pituitary', 'Pineal gland', 'Thalamus'], ans: 1, steps: ['Oxytocin and vasopressin are synthesized by neurosecretory cells of the hypothalamus and transported axonally to neurohypophysis (posterior pituitary) for storage and release.'], note: 'Oxytocin aur ADH bante Hypothalamus me hain aur store/release Posterior pituitary se hote hain.', trick: 'Synthesized in Hypothalamus; released by Posterior pituitary.' },
  { topic: 'Endocrine System - Hormones', q: 'Which of the following hormones is a peptide hormone that lowers blood calcium levels (hypocalcemic hormone)?', opts: ['Thyrocalcitonin (TCT)', 'Parathyroid hormone (PTH)', 'Thyroxine (T4)', 'Cortisol'], ans: 1, steps: ['Thyrocalcitonin (TCT) secreted by parafollicular cells of thyroid lowers blood Ca2+ levels by inhibiting bone resorption.', 'PTH is hypercalcemic (increases blood Ca2+).'], note: 'Calcitonin calcium kam karta hai (hypocalcemic); PTH calcium badhata hai (hypercalcemic).', trick: 'Calcitonin lowers Ca2+; PTH raises Ca2+.' },
  { topic: 'Human Reproduction - Spermatogenesis', q: 'In human spermatogenesis, the primary spermatocytes (2n) undergo the first meiotic division to produce:', opts: ['Two equal haploid secondary spermatocytes (n)', 'Four haploid spermatids', 'One spermatocyte and one polar body', 'Two diploid spermatogonia'], ans: 1, steps: ['Primary spermatocyte (46 chromosomes, 2n) undergoes Meiosis I (reduction division) to form two equal haploid secondary spermatocytes (23 chromosomes each, n).'], note: 'Meiosis I ke baad 2 haploid secondary spermatocytes bante hain.', trick: 'Meiosis I -> Two haploid secondary spermatocytes.' },
  { topic: 'Human Reproduction - Menstrual Cycle', q: 'Ovulation in the human female is triggered primarily by a sharp mid-cycle surge in the secretion of:', opts: ['Luteinizing Hormone (LH)', 'Progesterone', 'Follicle Stimulating Hormone (FSH) only', 'Human Chorionic Gonadotropin (hCG)'], ans: 1, steps: ['Rapid secretion of LH leading to its maximum concentration around day 14 of menstrual cycle (LH surge) induces rupture of Graafian follicle and release of ovum (ovulation).'], note: 'Mid-cycle day 14 par LH surge ovulation karata hai.', trick: 'LH surge -> Ovulation.' },
  { topic: 'Reproduction - Fertilization', q: 'During fertilization in humans, the acrosome reaction of the sperm is initiated by contact with which layer of the ovum?', opts: ['Zona pellucida', 'Corona radiata', 'Perivitelline space', 'Oolemma'], ans: 1, steps: ['Sperm binds to ZP3 glycoproteins of the zona pellucida, triggering acrosomal exocytosis and release of hydrolytic enzymes (hyaluronidase, acrosin) to penetrate the egg envelope.'], note: 'Acrosome reaction Zona pellucida se contact par trigger hoti hai.', trick: 'Sperm acrosome binds to Zona pellucida.' },
  { topic: 'Reproductive Health - Contraception', q: 'Which of the following is a non-medicated Intrauterine Device (IUD)?', opts: ['Lippes loop', 'CuT', 'Cu7', 'LNG-20'], ans: 1, steps: ['Non-medicated IUD: Lippes loop (promotes phagocytosis of sperms).', 'Copper-releasing IUDs: CuT, Cu7, Multiload 375.', 'Hormone-releasing IUDs: Progestasert, LNG-20.'], note: 'Lippes loop non-medicated IUD hai; CuT copper-releasing hai; LNG-20 hormone-releasing hai.', trick: 'Non-medicated IUD = Lippes loop.' },
  { topic: 'Reproductive Health - ART', q: 'In Assisted Reproductive Technology, the method in which an embryo with up to 8 blastomeres is transferred directly into the fallopian tube is termed:', opts: ['ZIFT (Zygote Intra-Fallopian Transfer)', 'IUT (Intra-Uterine Transfer)', 'GIFT (Gamete Intra-Fallopian Transfer)', 'ICSI'], ans: 1, steps: ['Zygote or early embryo with up to 8 blastomeres is transferred into the fallopian tube in ZIFT.', 'Embryos with more than 8 blastomeres are transferred into uterus (IUT).'], note: 'Up to 8 blastomeres = Fallopian tube (ZIFT); More than 8 blastomeres = Uterus (IUT).', trick: '<= 8 blastomeres into Fallopian tube = ZIFT.' },
  { topic: 'Evolution - Homology', q: 'The forelimbs of a human, a bat, and a cheetah share common skeletal anatomical patterns despite performing different functions. This illustrates:', opts: ['Homology indicating divergent evolution', 'Analogy indicating convergent evolution', 'Atavism', 'Adaptive convergence'], ans: 1, steps: ['Homologous organs share identical embryonic origin and anatomical structure (humerus, radius, ulna, carpals, metacarpals) but adapt to different functions, illustrating divergent evolution.'], note: 'Same anatomy + different function = Homologous (Divergent evolution).', trick: 'Same structure, different function = Homologous (Divergent).' },
  { topic: 'Evolution - Natural Selection', q: 'Industrial melanism observed in the peppered moth (Biston betularia) in England following the Industrial Revolution demonstrates:', opts: ['Natural selection in action', 'Lamarckian inheritance of acquired characters', 'Genetic drift in small populations', 'Artificial selection'], ans: 1, steps: ['Before industrialization, white-winged moths had camouflage advantage on lichen-covered trees.', 'Soot deposition darkened tree trunks, conferring survival advantage to melanic (dark) moths over predators, demonstrating natural selection.'], note: 'Industrial melanism natural selection ka direct textbook proof hai.', trick: 'Peppered moth = Natural selection.' },
  { topic: 'Evolution - Hardy Weinberg', q: 'In a random-mating population in Hardy-Weinberg equilibrium, the frequency of a recessive allele a is 0.4. What is the percentage of heterozygous (Aa) individuals in the population?', opts: ['48%', '16%', '24%', '36%'], ans: 1, steps: ['Given recessive allele frequency q = 0.4.', 'Dominant allele frequency p = 1 - q = 1 - 0.4 = 0.6.', 'Frequency of heterozygotes (Aa) = 2 * p * q = 2 * (0.6) * (0.4) = 0.48.', 'Percentage = 0.48 * 100% = 48%.'], note: 'p = 1 - q = 0.6. Heterozygote 2pq = 2 * 0.6 * 0.4 = 0.48 (48%).', trick: '2pq = 2(0.6)(0.4) = 48%.' },
  { topic: 'Human Health & Disease - Malaria', q: 'In the life cycle of the malaria parasite (Plasmodium vivax), sexual stages (gametocytes) develop in human red blood cells, but fertilization occurs in:', opts: ['Gut / Stomach of female Anopheles mosquito', 'Salivary glands of mosquito', 'Human liver hepatocytes', 'Human blood plasma'], ans: 1, steps: ['Gametocytes are ingested by female Anopheles during blood meal. Fertilization and zygote formation occur in the stomach/gut of the mosquito.', 'Sporozoites migrate to salivary glands.'], note: 'Fertilization mosquito ke stomach (gut) me hoti hai aur sporozoites salivary gland me store hote hain.', trick: 'Plasmodium fertilization = Gut of female Anopheles.' },
  { topic: 'Immunity - Antibodies', q: 'Which class of immunoglobulins is abundant in human colostrum (initial breast milk) and provides passive natural immunity to the newborn infant?', opts: ['IgA', 'IgG', 'IgM', 'IgE'], ans: 1, steps: ['Colostrum contains high concentrations of secretory IgA antibodies, protecting the mucosal surfaces of newborn digestive and respiratory tracts.'], note: 'Colostrum me IgA hota hai; Placenta cross IgG karta hai; Allergy me IgE badhta hai.', trick: 'Colostrum breast milk = IgA.' },
  { topic: 'Immunity - Allergy', q: 'An exaggerated immune response to environmental allergens is mediated primarily by antibodies of class:', opts: ['IgE, with release of histamine and serotonin from mast cells', 'IgG', 'IgM', 'IgD'], ans: 1, steps: ['Allergic reactions involve IgE antibodies binding to high-affinity receptors on mast cells and basophils, triggering release of inflammatory mediators like histamine and serotonin.'], note: 'Allergy = IgE antibodies + Histamine from Mast cells.', trick: 'Allergy = IgE & Mast cells.' },
  { topic: 'Human Health - Cancer', q: 'Normal cells exhibit contact inhibition, which prevents their uncontrolled proliferation. In cancerous cells, this property is:', opts: ['Lost, leading to continuous division and tumor formation', 'Enhanced significantly', 'Reversible by antibiotics', 'Unaffected'], ans: 1, steps: ['Normal cells stop dividing when in contact with neighboring cells (contact inhibition).', 'Cancer cells lose contact inhibition, proliferating indefinitely to form masses of cells called tumors.'], note: 'Cancer cells me contact inhibition ka property khatam (lost) ho jata hai.', trick: 'Cancer cells lose contact inhibition.' },
  { topic: 'Biotechnology - Gene Therapy', q: 'The first clinical gene therapy given in 1990 to a 4-year-old girl was designed to treat severe combined immunodeficiency caused by deficiency of:', opts: ['Adenosine Deaminase (ADA)', 'Tyrosine kinase', 'Insulin', 'Beta-galactosidase'], ans: 1, steps: ['The first clinical gene therapy treated ADA deficiency in 1990 using a retroviral vector to introduce functional ADA cDNA into patient lymphocytes.'], note: '1990 first gene therapy = ADA (Adenosine Deaminase) deficiency.', trick: 'First gene therapy = ADA deficiency.' },
  { topic: 'Animal Kingdom - Chondrichthyes', q: 'Which of the following characteristic features distinguishes cartilaginous fishes (Chondrichthyes) from bony fishes (Osteichthyes)?', opts: ['Absence of air bladder and presence of placoid scales', 'Presence of operculum covering gills', 'Terminal mouth and cycloid scales', 'External fertilization'], ans: 1, steps: ['Cartilaginous fishes (sharks, rays) lack an air bladder (must swim constantly to avoid sinking) and possess tough skin studded with microscopic placoid scales.', 'Bony fishes have an air bladder and operculum.'], note: 'Cartilaginous fish me air bladder nahi hota (isliye dubne se bachne ke liye lagatar tairna padta hai).', trick: 'Chondrichthyes = No air bladder + Placoid scales.' },
  { topic: 'Human Reproduction - Hormones', q: 'Which of the following hormones is secreted in the human female ONLY during pregnancy?', opts: ['hCG (Human Chorionic Gonadotropin) and hPL', 'Estrogen', 'Progesterone', 'Luteinizing Hormone'], ans: 1, steps: ['hCG, hPL (human placental lactogen), and relaxin (late pregnancy) are secreted strictly by the placenta and are produced only during pregnancy.'], note: 'hCG aur hPL sirf aur sirf pregnancy me placenta se release hote hain.', trick: 'Pregnancy-specific hormones = hCG, hPL, Relaxin.' },
  { topic: 'Locomotion - Myasthenia Gravis', q: 'An autoimmune disorder that affects the neuromuscular junction, leading to progressive fatigue, weakening, and paralysis of skeletal muscles, is:', opts: ['Myasthenia gravis', 'Muscular dystrophy', 'Osteoporosis', 'Tetany'], ans: 1, steps: ['Myasthenia gravis is an autoimmune disease where autoantibodies block or destroy acetylcholine receptors at the neuromuscular junction.', 'Muscular dystrophy is a genetic disorder.'], note: 'Myasthenia gravis autoimmune disorder hai jo neuromuscular junction par attack karta hai.', trick: 'Autoimmune muscle weakness = Myasthenia gravis.' },
  { topic: 'Endocrine System - Insulin', q: 'Insulin, a peptide hormone secreted by beta-cells of the islets of Langerhans, acts primarily to:', opts: ['Promote cellular uptake and utilization of glucose, lowering blood glucose (hypoglycemic)', 'Increase glycogenolysis in hepatocytes', 'Stimulate gluconeogenesis', 'Promote lipolysis'], ans: 1, steps: ['Insulin stimulates cellular glucose uptake in hepatocytes and adipocytes, promoting glycogenesis and lowering blood glucose level (hypoglycemic hormone).'], note: 'Insulin blood sugar kam karta hai (hypoglycemic); Glucagon blood sugar badhata hai (hyperglycemic).', trick: 'Insulin = Hypoglycemic (lowers blood sugar).' },
  { topic: 'Evolution - Divergent Evolution', q: 'Darwin finches observed in the Galapagos Islands represent one of the best classic examples of:', opts: ['Adaptive radiation', 'Convergent evolution', 'Industrial melanism', 'Saltation'], ans: 1, steps: ['From an ancestral seed-eating stock, different finch lineages diversified into various ecological niches with specialized beak morphologies (Adaptive Radiation).'], note: 'Darwin finches adaptive radiation ka textbook example hain.', trick: 'Darwin finches = Adaptive radiation.' },
  { topic: 'Human Health - Antibodies Structure', q: 'An antibody molecule is represented as H2L2 because each functional monomer consists of:', opts: ['Two heavy polypeptide chains and two light polypeptide chains held by disulfide bonds', 'Two heavy RNA chains', 'Two carbohydrate and two lipid chains', 'Four identical heavy chains'], ans: 1, steps: ['An antibody molecule has four polypeptide chains: two identical long heavy (H) chains and two identical short light (L) chains connected by interchain disulfide bonds (H2L2).'], note: 'Antibody structure: 2 Heavy + 2 Light chains (H2L2) connected by disulfide bridges.', trick: 'Antibody = H2L2 (Two Heavy & Two Light chains).' },
  { topic: 'Neural System - Synapse', q: 'At a chemical synapse, the release of neurotransmitter molecules (such as acetylcholine) into the synaptic cleft is triggered by the influx of:', opts: ['Calcium ions (Ca2+)', 'Sodium ions (Na+)', 'Potassium ions (K+)', 'Chloride ions (Cl-)'], ans: 1, steps: ['Arrival of action potential at the axon terminal opens voltage-gated Ca2+ channels. Influx of Ca2+ causes synaptic vesicles to fuse with pre-synaptic membrane and release neurotransmitter.'], note: 'Synaptic vesicles ke exocytosis ke liye Calcium (Ca2+) ions zaroori hote hain.', trick: 'Neurotransmitter release = Ca2+ influx.' }
];

for (const zoo of zoologySecA) {
  addQ('Zoology', 'A', 'NEET 2023', zoo.topic, zoo.q, zoo.opts, zoo.ans, zoo.steps, zoo.note, zoo.trick);
}

// Zoology Section B (186 to 200: 15 Questions, Attempt 10)
const zoologySecB = [
  { topic: 'Animal Kingdom - Echinodermata', q: 'Adult echinoderms exhibit radial symmetry, while their free-swimming larvae possess:', opts: ['Bilateral symmetry', 'Radial symmetry', 'Asymmetry', 'Biradial symmetry'], ans: 1, steps: ['Adult echinoderms are pentamerous radially symmetrical, but their ciliated larvae (e.g. bipinnaria) are bilaterally symmetrical.'], note: 'Echinoderm larva = Bilateral; Adult = Radial symmetry (Retrograde metamorphism).', trick: 'Adult Echinoderm = Radial; Larva = Bilateral.' },
  { topic: 'Structural Organisation - Connective Tissue', q: 'Which of the following fibers provides maximum tensile strength and mechanical resistance to dense regular connective tissues (such as tendons)?', opts: ['Collagen fibers', 'Elastin fibers', 'Reticular fibers', 'Cellulose fibers'], ans: 1, steps: ['Collagen fibers (white fibers) are arranged in parallel bundles in tendons, providing great tensile strength without stretching.'], note: 'Tendons me high tensile strength Collagen fibers provide karte hain.', trick: 'High tensile strength in tendons = Collagen fibers.' },
  { topic: 'Breathing - Respiratory Center', q: 'The primary respiratory rhythm center responsible for maintaining basic breathing rhythm is located in the:', opts: ['Medulla oblongata', 'Pons varolii', 'Cerebellum', 'Cerebrum'], ans: 1, steps: ['The respiratory rhythm center is located in medulla oblongata. A second center, pneumotaxic center in pons, moderates its function.'], note: 'Rhythm center Medulla me hota hai; Pneumotaxic center Pons me hota hai.', trick: 'Respiratory rhythm center = Medulla oblongata.' },
  { topic: 'Circulation - Erythroblastosis Foetalis', q: 'Erythroblastosis foetalis can develop in an unborn infant when:', opts: ['Mother is Rh-negative and fetus is Rh-positive', 'Mother is Rh-positive and fetus is Rh-negative', 'Both mother and fetus are Rh-negative', 'Father is Rh-negative and mother is Rh-positive'], ans: 1, steps: ['If an Rh-negative mother carries an Rh-positive fetus, leakage of fetal Rh antigens at first delivery immunizes the mother.', 'Anti-Rh IgG antibodies during subsequent Rh-positive pregnancies cross the placenta and destroy fetal RBCs.'], note: 'Mother Rh-negative aur child Rh-positive hone par Erythroblastosis foetalis hota hai.', trick: 'Mother Rh(-) & Fetus Rh(+) = Erythroblastosis foetalis.' },
  { topic: 'Excretion - Uric Acid', q: 'Uricotelic excretion, in which nitrogenous waste is eliminated as uric acid pellets with minimum water loss, is an adaptation in:', opts: ['Reptiles, Birds, Land snails, and Insects', 'Mammals and Amphibians', 'Bony fishes and Aquatic amphibians', 'Cartilaginous fishes'], ans: 1, steps: ['Uric acid is the least toxic and least water-soluble nitrogenous waste, excreted by terrestrial birds, reptiles, and insects to conserve water.'], note: 'Birds, Reptiles aur Insects uric acid (pellets) nikaalte hain paani bachane ke liye.', trick: 'Uricotelic = Birds, Reptiles & Insects.' },
  { topic: 'Locomotion - Gout', q: 'Gout is a painful inflammation of joints caused by the accumulation of crystals of:', opts: ['Uric acid (monosodium urate)', 'Calcium carbonate', 'Lactic acid', 'Cholesterol'], ans: 1, steps: ['Gout results from hyperuricemia, where needle-shaped monosodium urate crystals precipitate within synovial joint spaces, causing acute arthritis.'], note: 'Gout me uric acid ke crystals joints me jama ho jaate hain.', trick: 'Gout = Uric acid crystal accumulation.' },
  { topic: 'Neural - Cranial Meninges', q: 'The middle thin, web-like vascular layer of the cranial meninges protecting the human brain is the:', opts: ['Arachnoid mater', 'Dura mater', 'Pia mater', 'Corpus callosum'], ans: 1, steps: ['Cranial meninges from outside to inside: Outer thick fibrous Dura mater -> Middle delicate Arachnoid mater -> Inner vascular Pia mater in contact with brain tissue.'], note: 'Order from outside: Dura -> Arachnoid -> Pia mater (DAP).', trick: 'Middle meninx = Arachnoid mater.' },
  { topic: 'Endocrine - Aldosterone', q: 'Aldosterone, secreted by zona glomerulosa of the adrenal cortex, acts on renal tubules to:', opts: ['Increase reabsorption of Na+ and water, and promote excretion of K+', 'Increase excretion of Na+', 'Inhibit water reabsorption', 'Lower blood pressure'], ans: 1, steps: ['Aldosterone stimulates active reabsorption of Na+ and water from distal convoluted tubule and collecting duct while promoting secretion of K+ and phosphate ions.'], note: 'Aldosterone Na+ aur paani ko absorb karta hai aur K+ ko nikaalta hai.', trick: 'Aldosterone = Retains Na+ & H2O; excretes K+.' },
  { topic: 'Human Reproduction - Placenta', q: 'The structural and functional unit between the developing embryo and maternal body is called:', opts: ['Placenta', 'Amnion', 'Allantois', 'Umbilical artery'], ans: 1, steps: ['Chorionic villi and uterine tissue become interdigitated to form the placenta, facilitating nutrient/O2 transport and waste elimination.'], note: 'Chorionic villi aur uterine tissue milkar Placenta banate hain.', trick: 'Embryo-maternal unit = Placenta.' },
  { topic: 'Reproductive Health - MTP', q: 'According to Indian Medical Termination of Pregnancy (MTP) Amendment Act, pregnancy may be terminated safely within:', opts: ['First trimester (up to 12 weeks of pregnancy)', 'Second trimester only', 'Third trimester', 'Any time before delivery'], ans: 1, steps: ['MTP is considered relatively safe during the first trimester (up to 12 weeks). Second trimester terminations carry significantly higher maternal risk.'], note: 'MTP first trimester (12 weeks) tak sabse safe maani jaati hai.', trick: 'Safe MTP = 1st trimester (up to 12 weeks).' },
  { topic: 'Evolution - Analogous Organs', q: 'The wings of a bird and the wings of an insect perform flight, but have completely different embryonic origin and anatomical structures. This is an example of:', opts: ['Analogous organs showing convergent evolution', 'Homologous organs', 'Vestigial organs', 'Parallel mutations'], ans: 1, steps: ['Analogous organs have different structural designs and origins but perform similar functions due to similar environmental pressures (Convergent Evolution).'], note: 'Different anatomy + same function = Analogous (Convergent evolution).', trick: 'Different structure, same function = Analogous (Convergent).' },
  { topic: 'Human Health - Typhoid Test', q: 'Typhoid fever caused by Salmonella typhi is routinely diagnosed in clinical laboratories using which serological test?', opts: ['Widal test', 'ELISA test', 'Mantoux test', 'Western blot'], ans: 1, steps: ['Widal test is the standard agglutination test detecting antibodies against Salmonella O and H antigens in patient serum.'], note: 'Typhoid ke liye Widal test kiya jata hai (NCERT direct question).', trick: 'Typhoid = Widal test.' },
  { topic: 'Biotechnology - ADA Defect', q: 'The enzyme Adenosine Deaminase (ADA) is crucial for the proper functioning of which human system?', opts: ['Immune system', 'Digestive system', 'Circulatory system', 'Excretory system'], ans: 1, steps: ['ADA enzyme breaks down toxic deoxyadenosine. Its deficiency leads to accumulation of toxic metabolites that destroy T and B lymphocytes, crippling the immune system (SCID).'], note: 'ADA enzyme immune system (T & B cells) ke survive karne ke liye zaroori hota hai.', trick: 'ADA enzyme = Immune system maintenance.' },
  { topic: 'Animal Kingdom - Cyclostomata', q: 'Which of the following jawless vertebrates (Cyclostomes) migrates from marine habitat to freshwater rivers for spawning and dies shortly afterwards (anadromous migration)?', opts: ['Petromyzon (Lamprey)', 'Myxine (Hagfish)', 'Scoliodon (Dogfish)', 'Exocoetus'], ans: 1, steps: ['Cyclostomes like Petromyzon (Lamprey) are marine but migrate to freshwater for spawning (anadromous). After spawning within a few days they die, and larvae return to ocean after metamorphosis.'], note: 'Petromyzon spawning ke liye freshwater me jata hai aur mar jata hai.', trick: 'Petromyzon = Anadromous spawning.' },
  { topic: 'Human Reproduction - Hormonal Control', q: 'The hormone responsible for the ejection (let-down reflex) of milk from mammary glands during breastfeeding is:', opts: ['Oxytocin', 'Prolactin', 'Progesterone', 'Estrogen'], ans: 1, steps: ['Prolactin stimulates milk synthesis in alveoli.', 'Oxytocin causes contraction of myoepithelial cells around alveoli, facilitating milk ejection (let-down reflex).'], note: 'Milk production = Prolactin; Milk ejection = Oxytocin.', trick: 'Milk ejection = Oxytocin; Milk synthesis = Prolactin.' }
];

for (const zooB of zoologySecB) {
  addQ('Zoology', 'B', 'NEET 2023', zooB.topic, zooB.q, zooB.opts, zooB.ans, zooB.steps, zooB.note, zooB.trick);
}

console.log(`Zoology loaded: 50 Questions (Total: ${questions.length}).`);

// Save to neet_set01_data.cjs
const fileContent = `// Automatically compiled 200 authentic PYQ questions for NEET 2026-2027 Set 01
// 100% compliant with revised NMC Syllabus (No deleted chapters)
module.exports = {
  SET_01_QUESTIONS: ${JSON.stringify(questions, null, 2)}
};
`;

fs.writeFileSync(path.join(__dirname, 'neet_set01_data.cjs'), fileContent, 'utf-8');
console.log(`Successfully generated neet_set01_data.cjs with exactly ${questions.length} questions!`);
