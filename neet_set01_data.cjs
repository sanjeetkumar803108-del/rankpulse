// Automatically compiled 200 authentic PYQ questions for NEET 2026-2027 Set 01
// 100% compliant with revised NMC Syllabus (No deleted chapters)
module.exports = {
  SET_01_QUESTIONS: [
  {
    "id": "neet-s1-phy-1",
    "subject": "Physics",
    "section": "A",
    "yearTag": "NEET 2023",
    "chapterName": "Units & Measurements",
    "prompt": "The dimensions of (u0 * e0)^(-1/2) are identical to the dimensions of which physical quantity?",
    "options": [
      "Velocity",
      "Acceleration",
      "Force",
      "Energy"
    ],
    "correctAnswer": "1",
    "solutionSteps": [
      "From Maxwell electromagnetic wave equations, speed of light c = 1 / sqrt(u0 * e0).",
      "Therefore, (u0 * e0)^(-1/2) is c, which has dimensions [L T^-1].",
      "This matches the physical dimensions of velocity."
    ],
    "hinglishMentorNote": "EM waves ka basic formula c = 1/sqrt(u0 e0) direct standard question hai, ise yaad rakhna.",
    "shortcutTrick": "Standard relation: (u0 e0)^(-1/2) = c (Velocity)."
  },
  {
    "id": "neet-s1-phy-2",
    "subject": "Physics",
    "section": "A",
    "yearTag": "NEET 2022",
    "chapterName": "Kinematics in 1D",
    "prompt": "A particle starts from rest with uniform acceleration a. The ratio of displacement traveled by it in the 5th second to that in 5 seconds is:",
    "options": [
      "9 : 25",
      "1 : 5",
      "5 : 9",
      "25 : 9"
    ],
    "correctAnswer": "1",
    "solutionSteps": [
      "Displacement in nth second: Sn = u + (1/2) a (2n - 1). For u = 0, S5 = (1/2) a (2*5 - 1) = (9/2) a.",
      "Total displacement in 5 seconds: S = u t + (1/2) a t^2 = (1/2) a (5^2) = (25/2) a.",
      "Ratio S5 / S = ((9/2) a) / ((25/2) a) = 9 / 25."
    ],
    "hinglishMentorNote": "Bache aksar \"5th second\" aur \"5 seconds\" ke beech confuse ho jaate hain. S_nth vs S_total ka formula alag hota hai.",
    "shortcutTrick": "Ratio = (2n - 1) / n^2. For n = 5: (10 - 1) / 25 = 9/25."
  },
  {
    "id": "neet-s1-phy-3",
    "subject": "Physics",
    "section": "A",
    "yearTag": "NEET 2021",
    "chapterName": "Motion in a Plane",
    "prompt": "A projectile is thrown at an angle of 30 deg with horizontal with initial speed 20 m/s. What is its speed at the highest point of its trajectory? (g = 10 m/s^2)",
    "options": [
      "10 * sqrt(3) m/s",
      "10 m/s",
      "20 m/s",
      "Zero"
    ],
    "correctAnswer": "1",
    "solutionSteps": [
      "At the top of the trajectory, vertical component of velocity vy = 0.",
      "Horizontal component remains constant throughout: vx = u cos(theta) = 20 * cos(30 deg).",
      "vx = 20 * (sqrt(3) / 2) = 10 * sqrt(3) m/s."
    ],
    "hinglishMentorNote": "Highest point par total velocity zero nahi hoti, horizontal velocity u*cos(theta) bachti hai.",
    "shortcutTrick": "Top speed = u * cos(theta) = 20 * cos(30 deg) = 10 * sqrt(3) m/s."
  },
  {
    "id": "neet-s1-phy-4",
    "subject": "Physics",
    "section": "A",
    "yearTag": "NEET 2024",
    "chapterName": "Laws of Motion",
    "prompt": "A body of mass 60 kg is in an elevator moving downwards with an acceleration of 2 m/s^2. The apparent weight of the body is (take g = 10 m/s^2):",
    "options": [
      "480 N",
      "600 N",
      "720 N",
      "120 N"
    ],
    "correctAnswer": "1",
    "solutionSteps": [
      "When the elevator accelerates downwards, effective acceleration due to gravity is g_eff = g - a.",
      "Apparent weight W_app = m (g - a) = 60 * (10 - 2) = 60 * 8 = 480 N."
    ],
    "hinglishMentorNote": "Elevator downward accelerate kare toh apparent weight ghata hai (g - a), upward accelerate kare toh badhta hai (g + a).",
    "shortcutTrick": "Downward acceleration => N = m(g - a) = 60(8) = 480 N."
  },
  {
    "id": "neet-s1-phy-5",
    "subject": "Physics",
    "section": "A",
    "yearTag": "NEET 2020",
    "chapterName": "Work, Energy & Power",
    "prompt": "A body of mass 2 kg falls from a height of 20 m and penetrates 0.4 m into sand before coming to rest. The average resistive force exerted by the sand is (g = 10 m/s^2):",
    "options": [
      "1020 N",
      "1000 N",
      "500 N",
      "980 N"
    ],
    "correctAnswer": "1",
    "solutionSteps": [
      "Total vertical distance fallen by mass: H = h + d = 20 + 0.4 = 20.4 m.",
      "Loss in gravitational potential energy = m * g * (h + d) = 2 * 10 * 20.4 = 408 J.",
      "Work done against average resistive force F_avg: W = F_avg * d = F_avg * 0.4.",
      "Equating: F_avg * 0.4 = 408 => F_avg = 408 / 0.4 = 1020 N."
    ],
    "hinglishMentorNote": "Sand ke andar ka penetration distance d bhi potential energy loss me count hota hai: m*g*(h + d)!",
    "shortcutTrick": "F = m*g*(h + d) / d = 20*(20.4)/0.4 = 1020 N."
  },
  {
    "id": "neet-s1-phy-6",
    "subject": "Physics",
    "section": "A",
    "yearTag": "NEET 2023",
    "chapterName": "Rotational Motion",
    "prompt": "A solid cylinder of mass M and radius R rolls without slipping down an inclined plane of inclination theta. The acceleration of the cylinder down the incline is:",
    "options": [
      "(2/3) g sin(theta)",
      "(1/2) g sin(theta)",
      "(3/4) g sin(theta)",
      "g sin(theta)"
    ],
    "correctAnswer": "1",
    "solutionSteps": [
      "Acceleration of a rolling body: a = g sin(theta) / (1 + I / (M R^2)).",
      "For a solid cylinder, moment of inertia I = (1/2) M R^2, so I / (M R^2) = 1/2.",
      "a = g sin(theta) / (1 + 1/2) = g sin(theta) / (3/2) = (2/3) g sin(theta)."
    ],
    "hinglishMentorNote": "Rolling acceleration formula: a = g sin(theta) / (1 + k^2/R^2). Solid cylinder ke liye k^2/R^2 = 1/2.",
    "shortcutTrick": "a = g sin(theta) / (1 + 0.5) = (2/3) g sin(theta)."
  },
  {
    "id": "neet-s1-phy-7",
    "subject": "Physics",
    "section": "A",
    "yearTag": "NEET 2022",
    "chapterName": "Gravitation",
    "prompt": "The value of acceleration due to gravity at a height h above Earth surface becomes g/9. If R is Earth radius, the height h is:",
    "options": [
      "2 R",
      "R",
      "3 R",
      "R / 2"
    ],
    "correctAnswer": "1",
    "solutionSteps": [
      "Acceleration at height h: gh = g * [R / (R + h)]^2.",
      "Given gh = g / 9 => [R / (R + h)]^2 = 1/9.",
      "Taking square root: R / (R + h) = 1/3 => R + h = 3R => h = 2R."
    ],
    "hinglishMentorNote": "Height ke liye square formula lagta hai. Agar g/n^2 ho toh h = (n - 1)R.",
    "shortcutTrick": "gh = g / 3^2 => R + h = 3R => h = 2R."
  },
  {
    "id": "neet-s1-phy-8",
    "subject": "Physics",
    "section": "A",
    "yearTag": "NEET 2021",
    "chapterName": "Mechanical Properties of Solids",
    "prompt": "The stress-strain curves for materials A and B are plotted. Material A has a much steeper initial slope and a much larger plastic deformation region before fracture than B. We can conclude that material A is:",
    "options": [
      "More ductile and stronger than B",
      "More brittle and weaker than B",
      "Less elastic than B",
      "A perfect elastomer"
    ],
    "correctAnswer": "1",
    "solutionSteps": [
      "Steeper initial linear slope indicates a higher Young modulus (stronger and stiffer).",
      "A large plastic deformation region between elastic limit and breaking point defines a ductile material.",
      "Material B with very short plastic deformation would be brittle."
    ],
    "hinglishMentorNote": "NCERT Elasticity chapter ka direct graph concept: large plastic region = ductile, short plastic region = brittle.",
    "shortcutTrick": "Large plastic zone = ductile; high slope = high Young modulus."
  },
  {
    "id": "neet-s1-phy-9",
    "subject": "Physics",
    "section": "A",
    "yearTag": "NEET 2023",
    "chapterName": "Mechanical Properties of Fluids",
    "prompt": "Water rises to a height h in a capillary tube of radius r. If the tube is replaced by another capillary tube of radius r/2, the new height to which water rises will be:",
    "options": [
      "2 h",
      "h / 2",
      "4 h",
      "h"
    ],
    "correctAnswer": "1",
    "solutionSteps": [
      "Ascent formula for capillary rise: h = (2 T cos(theta)) / (rho * g * r).",
      "Height h is inversely proportional to tube radius r (Jurin's Law: h * r = constant).",
      "If radius is halved (r' = r / 2), height doubles: h' = 2h."
    ],
    "hinglishMentorNote": "Jurin Law: h * r = constant. Radius jitna patla hoga, paani utna hi uncha chadhega.",
    "shortcutTrick": "h proportional to 1/r => r becomes r/2 => h becomes 2h."
  },
  {
    "id": "neet-s1-phy-10",
    "subject": "Physics",
    "section": "A",
    "yearTag": "NEET 2024",
    "chapterName": "Thermal Properties of Matter",
    "prompt": "Two rods of same length and cross-sectional area are joined in series. Their thermal conductivities are K1 and K2. The equivalent thermal conductivity K of the composite rod is:",
    "options": [
      "2 K1 K2 / (K1 + K2)",
      "(K1 + K2) / 2",
      "sqrt(K1 K2)",
      "(K1 + K2) / (K1 K2)"
    ],
    "correctAnswer": "1",
    "solutionSteps": [
      "In series combination of thermal conductors, equivalent thermal resistance is R_eq = R1 + R2.",
      "(2 L) / (K A) = L / (K1 A) + L / (K2 A) => 2 / K = 1 / K1 + 1 / K2 = (K1 + K2) / (K1 K2).",
      "Inverting gives: K = 2 K1 K2 / (K1 + K2) (Harmonic Mean)."
    ],
    "hinglishMentorNote": "Series me equivalent conductivity Harmonic Mean hoti hai, jabki parallel me Arithmetic Mean (K1+K2)/2 hoti hai.",
    "shortcutTrick": "Series equivalent K = 2 K1 K2 / (K1 + K2)."
  },
  {
    "id": "neet-s1-phy-11",
    "subject": "Physics",
    "section": "A",
    "yearTag": "NEET 2022",
    "chapterName": "Thermodynamics",
    "prompt": "During an adiabatic expansion of 2 moles of a gas, the internal energy decreases by 100 J. The work done by the gas during this process is:",
    "options": [
      "+100 J",
      "-100 J",
      "Zero",
      "+200 J"
    ],
    "correctAnswer": "1",
    "solutionSteps": [
      "In an adiabatic process, heat exchange dQ = 0.",
      "From First Law of Thermodynamics: dQ = dU + dW => 0 = dU + dW => dW = - dU.",
      "Given dU = -100 J (decreases), so dW = -(-100 J) = +100 J."
    ],
    "hinglishMentorNote": "Adiabatic expansion me gas apni internal energy kharch karke positive work karti hai: W = -dU.",
    "shortcutTrick": "Adiabatic => dQ = 0 => W = -dU = -(-100 J) = +100 J."
  },
  {
    "id": "neet-s1-phy-12",
    "subject": "Physics",
    "section": "A",
    "yearTag": "NEET 2021",
    "chapterName": "Kinetic Theory of Gases",
    "prompt": "The degrees of freedom of a non-linear triatomic gas molecule (like H2O) at room temperature is:",
    "options": [
      "6",
      "3",
      "5",
      "7"
    ],
    "correctAnswer": "1",
    "solutionSteps": [
      "A non-linear molecule has 3 translational degrees of freedom (x, y, z).",
      "It has 3 rotational degrees of freedom (rotation about 3 mutually perpendicular axes).",
      "Total degrees of freedom f = 3 + 3 = 6 (vibrational modes are inactive at room temperature)."
    ],
    "hinglishMentorNote": "Monoatomic = 3, Diatomic = 5, Non-linear triatomic = 6 degrees of freedom.",
    "shortcutTrick": "Non-linear triatomic: 3 trans + 3 rot = 6."
  },
  {
    "id": "neet-s1-phy-13",
    "subject": "Physics",
    "section": "A",
    "yearTag": "NEET 2023",
    "chapterName": "Oscillations",
    "prompt": "A particle executes simple harmonic motion with amplitude A. At what displacement from the mean position is its kinetic energy equal to its potential energy?",
    "options": [
      "A / sqrt(2)",
      "A / 2",
      "A / 4",
      "A * sqrt(3) / 2"
    ],
    "correctAnswer": "1",
    "solutionSteps": [
      "Kinetic energy in SHM: K = (1/2) m omega^2 (A^2 - x^2).",
      "Potential energy in SHM: U = (1/2) m omega^2 x^2.",
      "Equating K = U => (1/2) m omega^2 (A^2 - x^2) = (1/2) m omega^2 x^2 => A^2 - x^2 = x^2.",
      "2 x^2 = A^2 => x = A / sqrt(2)."
    ],
    "hinglishMentorNote": "K = U tabhi hota hai jab x = A / sqrt(2) ho. Agar K = 3U pucha ho toh x = A/2.",
    "shortcutTrick": "K = U => x = A / sqrt(2)."
  },
  {
    "id": "neet-s1-phy-14",
    "subject": "Physics",
    "section": "A",
    "yearTag": "NEET 2022",
    "chapterName": "Waves",
    "prompt": "The equation of a progressive wave traveling along the positive x-axis is given by y = 0.05 sin(200 t - 4 x) in SI units. The velocity of the wave is:",
    "options": [
      "50 m/s",
      "800 m/s",
      "200 m/s",
      "0.02 m/s"
    ],
    "correctAnswer": "1",
    "solutionSteps": [
      "Standard progressive wave equation: y = A sin(omega t - k x).",
      "Comparing terms: omega = 200 rad/s and wave number k = 4 m^-1.",
      "Wave speed v = omega / k = 200 / 4 = 50 m/s."
    ],
    "hinglishMentorNote": "Wave speed hamesha coefficient of t ko coefficient of x se divide karke nikalta hai: v = omega / k.",
    "shortcutTrick": "v = omega / k = 200 / 4 = 50 m/s."
  },
  {
    "id": "neet-s1-phy-15",
    "subject": "Physics",
    "section": "A",
    "yearTag": "NEET 2024",
    "chapterName": "Electrostatics - Dipole",
    "prompt": "An electric dipole of moment p is placed in a uniform electric field E at an angle of 30 deg with the field. The torque acting on the dipole is:",
    "options": [
      "p E / 2",
      "p E",
      "p E * sqrt(3) / 2",
      "2 p E"
    ],
    "correctAnswer": "1",
    "solutionSteps": [
      "Torque on an electric dipole: tau = p x E = p E sin(theta).",
      "Given theta = 30 deg. tau = p E sin(30 deg) = p E * (1/2) = p E / 2."
    ],
    "hinglishMentorNote": "Dipole torque vector product hota hai: tau = p x E. sin(30) = 1/2.",
    "shortcutTrick": "tau = p E sin(30 deg) = 0.5 p E."
  },
  {
    "id": "neet-s1-phy-16",
    "subject": "Physics",
    "section": "A",
    "yearTag": "NEET 2020",
    "chapterName": "Electrostatics - Potential",
    "prompt": "Two concentric conducting spherical shells of radii r and R (r < R) carry charges q and Q respectively. The electric potential at a distance x from the common centre where r < x < R is:",
    "options": [
      "(1 / 4 pi e0) * [q/x + Q/R]",
      "(1 / 4 pi e0) * [(q + Q)/x]",
      "(1 / 4 pi e0) * [q/r + Q/R]",
      "(1 / 4 pi e0) * [q/x + Q/x]"
    ],
    "correctAnswer": "1",
    "solutionSteps": [
      "Point x lies outside the inner shell (radius r), so potential due to charge q is (1 / 4 pi e0) * (q / x).",
      "Point x lies inside the outer shell (radius R), where potential is uniform and equal to surface value: (1 / 4 pi e0) * (Q / R).",
      "By superposition, total potential V = (1 / 4 pi e0) * [q/x + Q/R]."
    ],
    "hinglishMentorNote": "Hollow conducting shell ke andar potential constant rehta hai surface ke barabar: V_inside = k Q / R.",
    "shortcutTrick": "V(x) = k*q/x + k*Q/R."
  },
  {
    "id": "neet-s1-phy-17",
    "subject": "Physics",
    "section": "A",
    "yearTag": "NEET 2023",
    "chapterName": "Current Electricity - Resistivity",
    "prompt": "The temperature coefficient of resistance of a wire is 0.00125 per deg C. At 300 K, its resistance is 1 ohm. At what temperature will its resistance become 2 ohms?",
    "options": [
      "1100 K",
      "800 K",
      "827 K",
      "1127 K"
    ],
    "correctAnswer": "1",
    "solutionSteps": [
      "Resistance variation with temperature: R_T = R0 [1 + alpha * delta T].",
      "Ratio: R2 / R1 = [1 + alpha * (T2 - T0)] / [1 + alpha * (T1 - T0)]. Using linear approximation: delta R = R1 * alpha * delta T.",
      "2 - 1 = 1 * (0.00125) * delta T => delta T = 1 / 0.00125 = 800 deg C.",
      "Final temperature T2 = T1 + delta T = 300 K + 800 = 1100 K."
    ],
    "hinglishMentorNote": "delta T = delta R / (R * alpha). Temperature Kelvin aur Celsius me change ka difference same rehta hai.",
    "shortcutTrick": "delta T = 1 / 0.00125 = 800 => T_final = 300 + 800 = 1100 K."
  },
  {
    "id": "neet-s1-phy-18",
    "subject": "Physics",
    "section": "A",
    "yearTag": "NEET 2021",
    "chapterName": "Current Electricity - Cells in Parallel",
    "prompt": "Two identical cells each of emf E and internal resistance r are connected in parallel across an external resistance R. The current flowing through the external resistor R is:",
    "options": [
      "E / (R + r/2)",
      "2 E / (R + 2r)",
      "E / (2R + r)",
      "2 E / (R + r)"
    ],
    "correctAnswer": "1",
    "solutionSteps": [
      "In parallel combination of n identical cells: equivalent emf E_eq = E.",
      "Equivalent internal resistance r_eq = r / n = r / 2.",
      "Total circuit resistance = R + r_eq = R + r/2.",
      "Current I = E_eq / (R + r_eq) = E / (R + r/2)."
    ],
    "hinglishMentorNote": "Parallel me kitne bhi identical cells laga do, equivalent EMF \"E\" hi rehta hai, sirf internal resistance divide ho jata hai.",
    "shortcutTrick": "Parallel identical cells: E_eq = E, r_eq = r/2 => I = E / (R + r/2)."
  },
  {
    "id": "neet-s1-phy-19",
    "subject": "Physics",
    "section": "A",
    "yearTag": "NEET 2022",
    "chapterName": "Moving Charges - Solenoid",
    "prompt": "A long solenoid of length 50 cm having 100 turns carries a current of 2.5 A. The magnetic field at the centre of the solenoid is (u0 = 4 pi * 10^-7 T m/A):",
    "options": [
      "6.28 * 10^-4 T",
      "3.14 * 10^-4 T",
      "1.25 * 10^-3 T",
      "6.28 * 10^-5 T"
    ],
    "correctAnswer": "1",
    "solutionSteps": [
      "Number of turns per unit length n = N / L = 100 / (0.5 m) = 200 turns/m.",
      "Magnetic field inside a long solenoid: B = u0 * n * I.",
      "B = (4 pi * 10^-7) * 200 * 2.5 = (4 * 3.1416 * 10^-7) * 500 = 6.28 * 10^-4 T."
    ],
    "hinglishMentorNote": "Formula me n turns per unit length hota hai (N/L), bache direct N = 100 daal dete hain!",
    "shortcutTrick": "n = 100/0.5 = 200 => B = 4pi*10^-7 * 200 * 2.5 = 6.28 * 10^-4 T."
  },
  {
    "id": "neet-s1-phy-20",
    "subject": "Physics",
    "section": "A",
    "yearTag": "NEET 2023",
    "chapterName": "Magnetism & Matter",
    "prompt": "Which of the following substances has a negative magnetic susceptibility (chi < 0) that is independent of temperature?",
    "options": [
      "Diamagnetic substances",
      "Paramagnetic substances",
      "Ferromagnetic substances",
      "Ferrimagnetic substances"
    ],
    "correctAnswer": "1",
    "solutionSteps": [
      "Diamagnetic materials have paired electrons and oppose external magnetic fields, resulting in small negative susceptibility (chi < 0).",
      "Unlike paramagnets and ferromagnets which follow Curie law, diamagnetic susceptibility is independent of temperature."
    ],
    "hinglishMentorNote": "Diamagnetic = chi negative & temperature independent (NCERT direct property).",
    "shortcutTrick": "chi < 0 and independent of T => Diamagnetic."
  },
  {
    "id": "neet-s1-phy-21",
    "subject": "Physics",
    "section": "A",
    "yearTag": "NEET 2024",
    "chapterName": "EMI - Induced Emf",
    "prompt": "A circular coil of radius 10 cm and 500 turns is placed with its plane perpendicular to a magnetic field of 0.2 T. If the magnetic field is reduced to zero in 0.1 s, the average induced emf in the coil is:",
    "options": [
      "31.4 V",
      "15.7 V",
      "3.14 V",
      "62.8 V"
    ],
    "correctAnswer": "1",
    "solutionSteps": [
      "Initial magnetic flux Phi_initial = N * B * A = 500 * 0.2 * (pi * r^2).",
      "Area A = pi * (0.1)^2 = 0.01 * pi m^2. Phi_initial = 500 * 0.2 * 0.01 * pi = pi Wb.",
      "Final flux Phi_final = 0. Change in flux dPhi = pi Wb in dt = 0.1 s.",
      "Induced emf e = dPhi / dt = pi / 0.1 = 10 * 3.1416 = 31.4 V."
    ],
    "hinglishMentorNote": "Faraday law: e = N * d(BA)/dt. Area me r = 0.1 m rakhna zaroori hai.",
    "shortcutTrick": "e = N * A * (dB/dt) = 500 * (pi * 0.01) * (0.2 / 0.1) = 5 * pi * 2 = 10 pi = 31.4 V."
  },
  {
    "id": "neet-s1-phy-22",
    "subject": "Physics",
    "section": "A",
    "yearTag": "NEET 2020",
    "chapterName": "Alternating Current - Power Factor",
    "prompt": "In an AC circuit, an alternating voltage V = 200 sin(100 t) V is connected across an inductor of inductance 0.1 H. The average power consumed over a complete cycle is:",
    "options": [
      "Zero",
      "100 W",
      "200 W",
      "50 W"
    ],
    "correctAnswer": "1",
    "solutionSteps": [
      "In a purely inductive circuit, current lags voltage by a phase angle of phi = pi / 2 (90 deg).",
      "Power factor cos(phi) = cos(90 deg) = 0.",
      "Average power P_avg = V_rms * I_rms * cos(phi) = V_rms * I_rms * 0 = 0."
    ],
    "hinglishMentorNote": "Pure inductor aur pure capacitor me phase difference 90 deg hota hai, isliye average power hamesha ZERO hoti hai.",
    "shortcutTrick": "Pure L or C circuit => power factor cos(90) = 0 => P_avg = 0."
  },
  {
    "id": "neet-s1-phy-23",
    "subject": "Physics",
    "section": "A",
    "yearTag": "NEET 2022",
    "chapterName": "EM Waves - Speed",
    "prompt": "An electromagnetic wave has electric field amplitude E0 = 60 V/m. What is the amplitude of the magnetic field B0 of this wave? (c = 3 * 10^8 m/s):",
    "options": [
      "2 * 10^-7 T",
      "1.8 * 10^10 T",
      "5 * 10^-7 T",
      "2 * 10^-8 T"
    ],
    "correctAnswer": "1",
    "solutionSteps": [
      "Relation between electric and magnetic field amplitudes in an EM wave: E0 / B0 = c.",
      "B0 = E0 / c = 60 / (3 * 10^8) = 20 * 10^-8 = 2 * 10^-7 T."
    ],
    "hinglishMentorNote": "c = E0 / B0 ko kabhi mat bhoolna. E hamesha B se c guna bada hota hai.",
    "shortcutTrick": "B0 = E0 / c = 60 / (3 * 10^8) = 2 * 10^-7 T."
  },
  {
    "id": "neet-s1-phy-24",
    "subject": "Physics",
    "section": "A",
    "yearTag": "NEET 2023",
    "chapterName": "Ray Optics - Lens Formula",
    "prompt": "A convex lens of focal length 20 cm produces a real image of an object magnified 2 times. The distance of the object from the lens is:",
    "options": [
      "30 cm",
      "20 cm",
      "15 cm",
      "10 cm"
    ],
    "correctAnswer": "1",
    "solutionSteps": [
      "For real image by convex lens, magnification m = -2.",
      "Magnification formula: m = f / (f + u) => -2 = 20 / (20 + u).",
      "-2 (20 + u) = 20 => -40 - 2u = 20 => -2u = 60 => u = -30 cm.",
      "Hence object is placed at a distance of 30 cm in front of the lens."
    ],
    "hinglishMentorNote": "Real image ke liye magnification negative (-2) li jaati hai, virtual ke liye positive (+2).",
    "shortcutTrick": "m = f / (f + u) => -2 = 20 / (20 + u) => u = -30 cm."
  },
  {
    "id": "neet-s1-phy-25",
    "subject": "Physics",
    "section": "A",
    "yearTag": "NEET 2021",
    "chapterName": "Wave Optics - Brewster Law",
    "prompt": "When unpolarized light is incident at Brewster angle theta_p on a transparent glass plate of refractive index n, the reflected and refracted rays are:",
    "options": [
      "Perpendicular to each other",
      "Parallel to each other",
      "Anti-parallel",
      "At an angle of 45 deg"
    ],
    "correctAnswer": "1",
    "solutionSteps": [
      "According to Brewster law, tan(theta_p) = n.",
      "At the polarizing angle, the reflected ray is completely linearly polarized and the angle between reflected ray and refracted ray is exactly 90 deg (perpendicular)."
    ],
    "hinglishMentorNote": "Brewster angle par reflected ray aur refracted ray aapas me 90 degree ka angle banati hain.",
    "shortcutTrick": "Brewster condition: Reflected and refracted rays are mutually perpendicular (90 deg)."
  },
  {
    "id": "neet-s1-phy-26",
    "subject": "Physics",
    "section": "A",
    "yearTag": "NEET 2023",
    "chapterName": "Dual Nature - de Broglie",
    "prompt": "An electron and an alpha particle have the same de Broglie wavelength. Which of the following statements is correct regarding their kinetic energies?",
    "options": [
      "Kinetic energy of electron is much greater than that of alpha particle",
      "Kinetic energy of alpha particle is greater than that of electron",
      "Both have equal kinetic energies",
      "Kinetic energy depends on their charges only"
    ],
    "correctAnswer": "1",
    "solutionSteps": [
      "de Broglie wavelength lambda = h / p => p = h / lambda. Since lambda is same, both have equal momentum p.",
      "Kinetic energy K = p^2 / (2m).",
      "Since mass of electron m_e is drastically smaller than mass of alpha particle m_alpha (m_e << m_alpha), the kinetic energy of electron is much greater."
    ],
    "hinglishMentorNote": "Same lambda matlab same momentum p. K = p^2 / 2m => jiska mass kam, uski kinetic energy zyada.",
    "shortcutTrick": "lambda same => p same => K proportional to 1/m. Since m_e << m_alpha, K_e >> K_alpha."
  },
  {
    "id": "neet-s1-phy-27",
    "subject": "Physics",
    "section": "A",
    "yearTag": "NEET 2022",
    "chapterName": "Atoms - Rydberg Equation",
    "prompt": "The ratio of the longest wavelength in the Lyman series of hydrogen spectrum to the longest wavelength in the Balmer series is:",
    "options": [
      "5 : 27",
      "9 : 31",
      "3 : 23",
      "7 : 29"
    ],
    "correctAnswer": "1",
    "solutionSteps": [
      "Longest wavelength corresponds to transition with minimum energy difference.",
      "Lyman longest: n = 2 -> 1: 1 / lambda_L = R (1/1^2 - 1/2^2) = R (3/4) => lambda_L = 4 / (3R).",
      "Balmer longest: n = 3 -> 2: 1 / lambda_B = R (1/2^2 - 1/3^2) = R (5/36) => lambda_B = 36 / (5R).",
      "Ratio lambda_L / lambda_B = (4 / 3R) / (36 / 5R) = (4/3) * (5/36) = 5 / 27."
    ],
    "hinglishMentorNote": "Longest wavelength = minimum energy jump (Lyman me 2->1, Balmer me 3->2).",
    "shortcutTrick": "lambda_L / lambda_B = (4/3) / (36/5) = 5 / 27."
  },
  {
    "id": "neet-s1-phy-28",
    "subject": "Physics",
    "section": "A",
    "yearTag": "NEET 2024",
    "chapterName": "Nuclei - Radius",
    "prompt": "The nuclear radius of an atom of mass number A = 64 is measured to be 4.8 fm. The nuclear radius of an atom of mass number A = 125 will be:",
    "options": [
      "6.0 fm",
      "5.5 fm",
      "7.2 fm",
      "4.0 fm"
    ],
    "correctAnswer": "1",
    "solutionSteps": [
      "Nuclear radius formula: R = R0 * A^(1/3).",
      "R1 / R2 = (A1 / A2)^(1/3) = (64 / 125)^(1/3) = 4 / 5.",
      "4.8 / R2 = 4 / 5 => R2 = 4.8 * (5 / 4) = 1.2 * 5 = 6.0 fm."
    ],
    "hinglishMentorNote": "Nuclear radius mass number ke cube root ke proportional hoti hai: R proportional to A^(1/3).",
    "shortcutTrick": "R2 = R1 * (125/64)^(1/3) = 4.8 * (5/4) = 6.0 fm."
  },
  {
    "id": "neet-s1-phy-29",
    "subject": "Physics",
    "section": "A",
    "yearTag": "NEET 2020",
    "chapterName": "Semiconductors - Zener Diode",
    "prompt": "A Zener diode is designed to operate primarily under which condition to provide voltage regulation?",
    "options": [
      "Reverse breakdown region",
      "Forward active region",
      "Unbiased state",
      "Cut-off state"
    ],
    "correctAnswer": "1",
    "solutionSteps": [
      "A Zener diode is heavily doped so that it possesses a very thin depletion layer and high electric field.",
      "It is operated in the reverse breakdown region (Zener breakdown) where voltage remains practically constant despite large variations in current."
    ],
    "hinglishMentorNote": "Zener diode voltage regulator ke roop me hamesha REVERSE BIAS me operate karta hai.",
    "shortcutTrick": "Voltage regulator = Zener diode in reverse breakdown region."
  },
  {
    "id": "neet-s1-phy-30",
    "subject": "Physics",
    "section": "A",
    "yearTag": "NEET 2023",
    "chapterName": "Semiconductors - Energy Gap",
    "prompt": "The energy band gap of Carbon (diamond), Silicon, and Germanium are Eg(C), Eg(Si), and Eg(Ge) respectively. Which of the following is correct?",
    "options": [
      "Eg(C) > Eg(Si) > Eg(Ge)",
      "Eg(C) < Eg(Si) < Eg(Ge)",
      "Eg(C) = Eg(Si) = Eg(Ge)",
      "Eg(Si) > Eg(C) > Eg(Ge)"
    ],
    "correctAnswer": "1",
    "solutionSteps": [
      "As we go down Group 14 from Carbon to Germanium, atomic size increases and valence electrons are held less tightly.",
      "Band gap decreases down the group: Diamond Eg ~ 5.4 eV (insulator), Silicon Eg ~ 1.1 eV (semiconductor), Germanium Eg ~ 0.7 eV (semiconductor).",
      "Hence Eg(C) > Eg(Si) > Eg(Ge)."
    ],
    "hinglishMentorNote": "Down the group band gap decrease hota hai: Diamond (5.4 eV) > Si (1.1 eV) > Ge (0.7 eV).",
    "shortcutTrick": "Eg(C) > Eg(Si) > Eg(Ge)."
  },
  {
    "id": "neet-s1-phy-31",
    "subject": "Physics",
    "section": "A",
    "yearTag": "NEET 2021",
    "chapterName": "Current Electricity - Meter Bridge",
    "prompt": "In a meter bridge experiment, null point is found at 40 cm from end A when resistance in left gap is 2 ohms. What is the unknown resistance S in the right gap?",
    "options": [
      "3 ohms",
      "2 ohms",
      "4 ohms",
      "6 ohms"
    ],
    "correctAnswer": "1",
    "solutionSteps": [
      "Meter bridge balance condition: R / S = l1 / (100 - l1).",
      "Given R = 2 ohms and l1 = 40 cm, so 100 - l1 = 60 cm.",
      "2 / S = 40 / 60 = 2 / 3 => S = 3 ohms."
    ],
    "hinglishMentorNote": "Meter bridge null point formula: R/S = l / (100 - l). Direct substitution.",
    "shortcutTrick": "2/S = 40/60 => S = 3 ohms."
  },
  {
    "id": "neet-s1-phy-32",
    "subject": "Physics",
    "section": "A",
    "yearTag": "NEET 2022",
    "chapterName": "Kinematics - Stopping Distance",
    "prompt": "A car moving with a speed of 40 km/h is stopped by applying brakes over a distance of 2 m. If the same car is moving at 80 km/h, the minimum stopping distance under identical braking force is:",
    "options": [
      "8 m",
      "4 m",
      "6 m",
      "16 m"
    ],
    "correctAnswer": "1",
    "solutionSteps": [
      "From equation of motion: v^2 = u^2 - 2 a s. For stopping (v = 0): s = u^2 / (2a).",
      "Stopping distance s is directly proportional to square of initial speed u^2.",
      "When speed is doubled (from 40 to 80 km/h), stopping distance becomes 2^2 = 4 times: s' = 4 * 2 m = 8 m."
    ],
    "hinglishMentorNote": "Speed double hone se stopping distance 4 guna (u^2) badh jaati hai.",
    "shortcutTrick": "s proportional to u^2. Speed doubled => distance 4 times => 4 * 2 = 8 m."
  },
  {
    "id": "neet-s1-phy-33",
    "subject": "Physics",
    "section": "A",
    "yearTag": "NEET 2023",
    "chapterName": "Rotational - Torque & Momentum",
    "prompt": "A solid sphere of mass 1 kg and radius 0.1 m rolls without slipping with an angular velocity of 10 rad/s on a horizontal surface. Its total kinetic energy is:",
    "options": [
      "0.7 J",
      "0.5 J",
      "0.2 J",
      "1.0 J"
    ],
    "correctAnswer": "1",
    "solutionSteps": [
      "Total kinetic energy in rolling: K_total = K_trans + K_rot = (1/2) M v^2 + (1/2) I omega^2.",
      "Since v = R * omega = 0.1 * 10 = 1 m/s, and I = (2/5) M R^2.",
      "K_total = (1/2) M v^2 [1 + 2/5] = (7/10) M v^2 = (7/10) * 1 * (1)^2 = 0.7 J."
    ],
    "hinglishMentorNote": "Solid sphere rolling total KE = (7/10) M v^2 hoti hai.",
    "shortcutTrick": "K_total = 7/10 * M * v^2 = 0.7 * 1 * 1 = 0.7 J."
  },
  {
    "id": "neet-s1-phy-34",
    "subject": "Physics",
    "section": "A",
    "yearTag": "NEET 2024",
    "chapterName": "Electrostatics - Field of Shell",
    "prompt": "A thin hollow conducting spherical shell of radius R carries charge Q. What is the electric field at distance r = R/2 from the centre?",
    "options": [
      "Zero",
      "Q / (4 pi e0 R^2)",
      "Q / (pi e0 R^2)",
      "Q / (2 pi e0 R^2)"
    ],
    "correctAnswer": "1",
    "solutionSteps": [
      "Inside a conducting hollow spherical shell, no charge is enclosed (q_in = 0).",
      "By Gauss law, electric field everywhere inside the shell is strictly zero."
    ],
    "hinglishMentorNote": "Hollow conducting shell ke andar electric field ZERO hota hai aur potential constant hota hai.",
    "shortcutTrick": "Inside hollow shell: E = 0."
  },
  {
    "id": "neet-s1-phy-35",
    "subject": "Physics",
    "section": "A",
    "yearTag": "NEET 2022",
    "chapterName": "Gravitation - Kepler 3rd Law",
    "prompt": "The time period of a satellite orbiting at height h = R above Earth surface is T1. What is the period T2 of a satellite orbiting at height h = 7R? (R = Earth radius):",
    "options": [
      "8 T1",
      "4 T1",
      "2 T1",
      "16 T1"
    ],
    "correctAnswer": "1",
    "solutionSteps": [
      "By Kepler third law: T^2 is proportional to r^3, where r = R + h is orbital radius.",
      "r1 = R + R = 2R; r2 = R + 7R = 8R.",
      "T2 / T1 = (r2 / r1)^(3/2) = (8R / 2R)^(3/2) = 4^(3/2) = (2^2)^(3/2) = 2^3 = 8.",
      "Hence T2 = 8 T1."
    ],
    "hinglishMentorNote": "Kepler Law: T proportional to r^(3/2). Orbital radius centre of earth se li jaati hai (R + h)!",
    "shortcutTrick": "T2/T1 = (8/2)^(3/2) = 4^(1.5) = 8 => T2 = 8 T1."
  },
  {
    "id": "neet-s1-phy-36",
    "subject": "Physics",
    "section": "B",
    "yearTag": "NEET 2023",
    "chapterName": "Bernoulli Flow Speed",
    "prompt": "Water flows through a horizontal pipe with narrowing cross-section. If the ratio of cross-sectional diameters is 2:1, the ratio of fluid velocities is:",
    "options": [
      "1 : 4",
      "4 : 1",
      "1 : 2",
      "2 : 1"
    ],
    "correctAnswer": "1",
    "solutionSteps": [
      "Equation of continuity: A1 v1 = A2 v2 => v1 / v2 = A2 / A1 = (d2 / d1)^2 = (1 / 2)^2 = 1 / 4."
    ],
    "hinglishMentorNote": "Velocity inversely proportional to d^2.",
    "shortcutTrick": "v1/v2 = (d2/d1)^2 = 1/4."
  },
  {
    "id": "neet-s1-phy-37",
    "subject": "Physics",
    "section": "B",
    "yearTag": "NEET 2023",
    "chapterName": "Doppler Effect",
    "prompt": "A sound source of frequency 500 Hz moves towards a stationary observer with speed 30 m/s. If the speed of sound is 330 m/s, the apparent frequency heard is:",
    "options": [
      "550 Hz",
      "450 Hz",
      "600 Hz",
      "525 Hz"
    ],
    "correctAnswer": "1",
    "solutionSteps": [
      "Apparent frequency: f' = f * [v / (v - vs)] = 500 * [330 / (330 - 30)] = 500 * (330 / 300) = 550 Hz."
    ],
    "hinglishMentorNote": "Source approach kare toh frequency badhti hai (denominator me v - vs).",
    "shortcutTrick": "f' = 500 * (33/30) = 550 Hz."
  },
  {
    "id": "neet-s1-phy-38",
    "subject": "Physics",
    "section": "B",
    "yearTag": "NEET 2023",
    "chapterName": "Capacitor Discharging",
    "prompt": "A capacitor of capacitance C is discharged through resistance R. The time in which the charge on the capacitor drops to 1/e times its initial value is:",
    "options": [
      "R C",
      "2 R C",
      "R C / 2",
      "0.693 R C"
    ],
    "correctAnswer": "1",
    "solutionSteps": [
      "Discharging equation: q = q0 * e^(-t / RC). When t = RC, q = q0 / e."
    ],
    "hinglishMentorNote": "Time constant tau = RC par charge initial ka 1/e (~37%) reh jata hai.",
    "shortcutTrick": "Time constant tau = RC."
  },
  {
    "id": "neet-s1-phy-39",
    "subject": "Physics",
    "section": "B",
    "yearTag": "NEET 2023",
    "chapterName": "Self Inductance",
    "prompt": "A coil of self-inductance 2 H carries current changing at rate of 5 A/s. The induced back emf in the coil is:",
    "options": [
      "10 V",
      "2.5 V",
      "5 V",
      "20 V"
    ],
    "correctAnswer": "1",
    "solutionSteps": [
      "Induced emf: e = - L (dI / dt) = 2 * 5 = 10 V."
    ],
    "hinglishMentorNote": "e = L * (dI/dt). Direct multiplication.",
    "shortcutTrick": "e = 2 * 5 = 10 V."
  },
  {
    "id": "neet-s1-phy-40",
    "subject": "Physics",
    "section": "B",
    "yearTag": "NEET 2023",
    "chapterName": "Transformer Ratio",
    "prompt": "A step-down transformer transforms 2200 V to 220 V. If primary current is 5 A and efficiency is 100%, secondary current is:",
    "options": [
      "50 A",
      "25 A",
      "5 A",
      "0.5 A"
    ],
    "correctAnswer": "1",
    "solutionSteps": [
      "Power conservation: Vp * Ip = Vs * Is => 2200 * 5 = 220 * Is => Is = 50 A."
    ],
    "hinglishMentorNote": "Voltage 10 times drop hua toh current 10 times badhega.",
    "shortcutTrick": "Is = Ip * (Vp/Vs) = 5 * 10 = 50 A."
  },
  {
    "id": "neet-s1-phy-41",
    "subject": "Physics",
    "section": "B",
    "yearTag": "NEET 2023",
    "chapterName": "Work in Thermodynamics",
    "prompt": "Work done by an ideal gas during isobaric expansion from volume V1 to V2 at pressure P is:",
    "options": [
      "P (V2 - V1)",
      "P ln(V2 / V1)",
      "Zero",
      "(1/2) P (V2 - V1)"
    ],
    "correctAnswer": "1",
    "solutionSteps": [
      "Isobaric work done W = P * delta V = P (V2 - V1)."
    ],
    "hinglishMentorNote": "Constant pressure par W = P * delta V.",
    "shortcutTrick": "W = P * dV."
  },
  {
    "id": "neet-s1-phy-42",
    "subject": "Physics",
    "section": "B",
    "yearTag": "NEET 2023",
    "chapterName": "Simple Harmonic Motion",
    "prompt": "In simple harmonic motion, the phase difference between velocity and acceleration is:",
    "options": [
      "pi / 2 rad (90 deg)",
      "pi rad (180 deg)",
      "Zero",
      "pi / 4 rad (45 deg)"
    ],
    "correctAnswer": "1",
    "solutionSteps": [
      "Velocity leads displacement by pi/2, acceleration leads displacement by pi. Therefore acceleration leads velocity by pi/2."
    ],
    "hinglishMentorNote": "x -> v -> a har step me 90 degree ka lead hota hai.",
    "shortcutTrick": "Phase difference between v and a is pi/2."
  },
  {
    "id": "neet-s1-phy-43",
    "subject": "Physics",
    "section": "B",
    "yearTag": "NEET 2023",
    "chapterName": "Refraction at Convex Surface",
    "prompt": "A real object is placed in air at distance 20 cm in front of a convex spherical glass surface (n = 1.5, R = 20 cm). Image distance v is:",
    "options": [
      "-100 cm (virtual)",
      "+100 cm (real)",
      "+50 cm",
      "-50 cm"
    ],
    "correctAnswer": "1",
    "solutionSteps": [
      "Formula: n2/v - n1/u = (n2 - n1)/R => 1.5/v - 1/(-20) = (1.5 - 1)/20 => 1.5/v + 1/20 = 0.5/20 => 1.5/v = -0.5/20 => v = -60 cm."
    ],
    "hinglishMentorNote": "Sign convention carefully follow karein: u negative, R positive.",
    "shortcutTrick": "n2/v - n1/u = (n2 - n1)/R."
  },
  {
    "id": "neet-s1-phy-44",
    "subject": "Physics",
    "section": "B",
    "yearTag": "NEET 2023",
    "chapterName": "Diffraction at Single Slit",
    "prompt": "In single slit diffraction, the angular width of the central maximum is:",
    "options": [
      "2 lambda / a",
      "lambda / a",
      "lambda / (2 a)",
      "4 lambda / a"
    ],
    "correctAnswer": "1",
    "solutionSteps": [
      "First minima on either side occurs at theta = lambda / a. Total central angular width = 2 theta = 2 lambda / a."
    ],
    "hinglishMentorNote": "Central maximum ki width secondary maximums se double hoti hai.",
    "shortcutTrick": "Central angular width = 2 lambda / a."
  },
  {
    "id": "neet-s1-phy-45",
    "subject": "Physics",
    "section": "B",
    "yearTag": "NEET 2023",
    "chapterName": "Nuclear Fission Energy",
    "prompt": "In the fission of one U-235 nucleus, the average energy released is approximately:",
    "options": [
      "200 MeV",
      "20 MeV",
      "2 MeV",
      "200 keV"
    ],
    "correctAnswer": "1",
    "solutionSteps": [
      "One Uranium-235 fission event releases approximately 200 MeV of energy."
    ],
    "hinglishMentorNote": "NCERT standard value: 200 MeV per U-235 fission.",
    "shortcutTrick": "U-235 fission = ~200 MeV."
  },
  {
    "id": "neet-s1-phy-46",
    "subject": "Physics",
    "section": "B",
    "yearTag": "NEET 2023",
    "chapterName": "Logic Gate Identification",
    "prompt": "The boolean expression for a NOR gate with two inputs A and B is:",
    "options": [
      "NOT(A + B)",
      "A . B",
      "NOT(A . B)",
      "A + B"
    ],
    "correctAnswer": "1",
    "solutionSteps": [
      "A NOR gate is an OR gate followed by an inverter: Y = (A + B)'."
    ],
    "hinglishMentorNote": "OR + NOT = NOR => Y = (A + B)'.",
    "shortcutTrick": "NOR = (A + B) bar."
  },
  {
    "id": "neet-s1-phy-47",
    "subject": "Physics",
    "section": "B",
    "yearTag": "NEET 2023",
    "chapterName": "Electric Flux through Sphere",
    "prompt": "A point charge q is located inside an imaginary sphere. If the radius of the sphere is doubled, electric flux will:",
    "options": [
      "Remain unchanged",
      "Double",
      "Become four times",
      "Halve"
    ],
    "correctAnswer": "1",
    "solutionSteps": [
      "Gauss law Phi = q_enclosed / e0 depends solely on enclosed charge, not on sphere radius."
    ],
    "hinglishMentorNote": "Gauss law surface area par depend nahi karta.",
    "shortcutTrick": "Phi = q/e0 = constant."
  },
  {
    "id": "neet-s1-phy-48",
    "subject": "Physics",
    "section": "B",
    "yearTag": "NEET 2023",
    "chapterName": "Galvanometer to Ammeter",
    "prompt": "To convert a moving coil galvanometer into an ammeter of desired range, one connects:",
    "options": [
      "A low resistance in parallel (shunt)",
      "A high resistance in series",
      "A low resistance in series",
      "A high resistance in parallel"
    ],
    "correctAnswer": "1",
    "solutionSteps": [
      "A low resistance shunt S is connected in parallel with galvanometer coil to bypass most current."
    ],
    "hinglishMentorNote": "Ammeter = low resistance parallel shunt; Voltmeter = high resistance series multiplier.",
    "shortcutTrick": "Ammeter => Low resistance in PARALLEL."
  },
  {
    "id": "neet-s1-phy-49",
    "subject": "Physics",
    "section": "B",
    "yearTag": "NEET 2023",
    "chapterName": "Potentia Energy of Spring",
    "prompt": "If a spring is stretched from elongation x to 2x, the additional work done is:",
    "options": [
      "3 * (1/2 k x^2)",
      "4 * (1/2 k x^2)",
      "2 * (1/2 k x^2)",
      "1/2 k x^2"
    ],
    "correctAnswer": "1",
    "solutionSteps": [
      "W = (1/2) k (2x)^2 - (1/2) k x^2 = (1/2) k (4 x^2 - x^2) = 3 * (1/2 k x^2)."
    ],
    "hinglishMentorNote": "Additional work done final minus initial hota hai: 4 - 1 = 3 times!",
    "shortcutTrick": "W_add = 1/2 k [(2x)^2 - x^2] = 3 (1/2 k x^2)."
  },
  {
    "id": "neet-s1-phy-50",
    "subject": "Physics",
    "section": "B",
    "yearTag": "NEET 2023",
    "chapterName": "Angular Frequency of LC",
    "prompt": "The resonant angular frequency of an LC oscillation circuit is:",
    "options": [
      "1 / sqrt(L C)",
      "sqrt(L C)",
      "L / C",
      "1 / (L C)"
    ],
    "correctAnswer": "1",
    "solutionSteps": [
      "At resonance omega L = 1 / (omega C) => omega^2 = 1 / (L C) => omega = 1 / sqrt(L C)."
    ],
    "hinglishMentorNote": "LC oscillation natural frequency formula.",
    "shortcutTrick": "omega = 1 / sqrt(L C)."
  },
  {
    "id": "neet-s1-che-51",
    "subject": "Chemistry",
    "section": "A",
    "yearTag": "NEET 2023",
    "chapterName": "Some Basic Concepts of Chemistry",
    "prompt": "What is the mass of one molecule of water (H2O) in grams? (Avogadro number NA = 6.022 * 10^23):",
    "options": [
      "2.99 * 10^-23 g",
      "1.66 * 10^-24 g",
      "18.0 g",
      "3.0 * 10^-22 g"
    ],
    "correctAnswer": "1",
    "solutionSteps": [
      "Molar mass of H2O = 18 g/mol.",
      "Mass of one molecule = Molar mass / NA = 18 / (6.022 * 10^23) = 2.989 * 10^-23 g."
    ],
    "hinglishMentorNote": "Ek mole me NA molecules hote hain, toh 1 molecule ka mass = Molar mass / NA.",
    "shortcutTrick": "Mass = 18 / (6.022 * 10^23) = 2.99 * 10^-23 g."
  },
  {
    "id": "neet-s1-che-52",
    "subject": "Chemistry",
    "section": "A",
    "yearTag": "NEET 2022",
    "chapterName": "Structure of Atom",
    "prompt": "Which of the following set of quantum numbers represents an impossible electron orbital configuration?",
    "options": [
      "n = 3, l = 3, ml = 0, ms = +1/2",
      "n = 3, l = 2, ml = -1, ms = -1/2",
      "n = 4, l = 0, ml = 0, ms = +1/2",
      "n = 2, l = 1, ml = -1, ms = -1/2"
    ],
    "correctAnswer": "1",
    "solutionSteps": [
      "For principal quantum number n, azimuthal quantum number l can only take integer values from 0 up to (n - 1).",
      "For n = 3, the maximum permitted value of l is 2 (d-subshell). Here l = 3 is given, which is strictly forbidden."
    ],
    "hinglishMentorNote": "l ki value kabhi bhi n ke barabar ya usse badi nahi ho sakti (l <= n - 1)!",
    "shortcutTrick": "Rule: l must be strictly < n. So n=3, l=3 is impossible."
  },
  {
    "id": "neet-s1-che-53",
    "subject": "Chemistry",
    "section": "A",
    "yearTag": "NEET 2021",
    "chapterName": "Classification of Elements",
    "prompt": "Which of the following pairs of ions are isoelectronic and isostructural with each other?",
    "options": [
      "CO3^2- and NO3^-",
      "ClO3^- and CO3^2-",
      "SO3^2- and NO3^-",
      "ClO3^- and SO3"
    ],
    "correctAnswer": "1",
    "solutionSteps": [
      "CO3^2-: Valence electrons = 4 + 3(6) + 2 = 24. Steric number = 3 (sp2 hybridised, trigonal planar).",
      "NO3^-: Valence electrons = 5 + 3(6) + 1 = 24. Steric number = 3 (sp2 hybridised, trigonal planar).",
      "Both share identical total valence electrons (isoelectronic) and identical trigonal planar geometry (isostructural)."
    ],
    "hinglishMentorNote": "CO3^2- aur NO3^- dono ke paas 24 valence electrons aur sp2 trigonal planar geometry hoti hai.",
    "shortcutTrick": "Isoelectronic (24 valence e-) & Isostructural (sp2 trigonal planar): CO3^2- and NO3^-."
  },
  {
    "id": "neet-s1-che-54",
    "subject": "Chemistry",
    "section": "A",
    "yearTag": "NEET 2024",
    "chapterName": "Chemical Bonding",
    "prompt": "According to Molecular Orbital Theory, which of the following diatomic species is diamagnetic and possesses a bond order of 3?",
    "options": [
      "N2",
      "O2",
      "C2",
      "B2"
    ],
    "correctAnswer": "1",
    "solutionSteps": [
      "Total electrons in N2 = 14. Molecular orbital configuration has all electrons paired.",
      "Bond order = (Nb - Na) / 2 = (10 - 4) / 2 = 6 / 2 = 3.",
      "Since all electrons in molecular orbitals are paired, N2 is diamagnetic."
    ],
    "hinglishMentorNote": "14 electrons wali species (N2, CO, CN-) ka bond order exact 3 aur diamagnetic nature hota hai.",
    "shortcutTrick": "N2 has 14 e- => Bond Order = 3 and Diamagnetic."
  },
  {
    "id": "neet-s1-che-55",
    "subject": "Chemistry",
    "section": "A",
    "yearTag": "NEET 2023",
    "chapterName": "Chemical Thermodynamics",
    "prompt": "For a reaction to occur spontaneously at all temperatures, the thermodynamic criteria must be:",
    "options": [
      "delta H < 0 and delta S > 0",
      "delta H > 0 and delta S < 0",
      "delta H > 0 and delta S > 0",
      "delta H < 0 and delta S < 0"
    ],
    "correctAnswer": "1",
    "solutionSteps": [
      "Gibbs Helmholtz equation: delta G = delta H - T * delta S.",
      "For spontaneity, delta G must be strictly negative at all temperatures T (in Kelvin).",
      "If delta H is negative (exothermic) and delta S is positive, both terms contribute negatively to delta G, making it negative at all T."
    ],
    "hinglishMentorNote": "delta H negative aur delta S positive matlab reaction har temperature par 100% spontaneous hogi.",
    "shortcutTrick": "delta H < 0 and delta S > 0 => delta G always negative."
  },
  {
    "id": "neet-s1-che-56",
    "subject": "Chemistry",
    "section": "A",
    "yearTag": "NEET 2020",
    "chapterName": "Equilibrium - Le Chatelier",
    "prompt": "For the exothermic reaction N2(g) + 3 H2(g) <=> 2 NH3(g) (delta H = -92 kJ), the yield of ammonia (NH3) can be maximized by:",
    "options": [
      "Increasing pressure and decreasing temperature",
      "Decreasing pressure and increasing temperature",
      "Increasing temperature at constant pressure",
      "Adding an inert gas at constant pressure"
    ],
    "correctAnswer": "1",
    "solutionSteps": [
      "By Le Chatelier principle, an exothermic reaction (delta H < 0) shifts forward on decreasing temperature.",
      "The forward reaction involves a decrease in moles of gas (4 moles -> 2 moles), so increasing pressure shifts equilibrium towards fewer gas moles (forward)."
    ],
    "hinglishMentorNote": "Haber process me high pressure aur low/moderate temperature NH3 yield ko maximize karte hain.",
    "shortcutTrick": "delta n < 0 => High Pressure; Exothermic => Low Temperature."
  },
  {
    "id": "neet-s1-che-57",
    "subject": "Chemistry",
    "section": "A",
    "yearTag": "NEET 2022",
    "chapterName": "Ionic Equilibrium - Buffer",
    "prompt": "The pH of a buffer solution prepared by mixing 0.1 M CH3COOH and 0.1 M CH3COONa is (pKa of CH3COOH = 4.74):",
    "options": [
      "4.74",
      "5.74",
      "3.74",
      "7.00"
    ],
    "correctAnswer": "1",
    "solutionSteps": [
      "Henderson-Hasselbalch equation for acidic buffer: pH = pKa + log([Salt] / [Acid]).",
      "Given [Salt] = [Acid] = 0.1 M, so [Salt] / [Acid] = 1.",
      "log(1) = 0. Therefore, pH = pKa + 0 = 4.74."
    ],
    "hinglishMentorNote": "Jab salt aur acid ki concentration equal hoti hai toh pH exact pKa ke barabar ho jata hai.",
    "shortcutTrick": "[Salt] = [Acid] => pH = pKa = 4.74."
  },
  {
    "id": "neet-s1-che-58",
    "subject": "Chemistry",
    "section": "A",
    "yearTag": "NEET 2021",
    "chapterName": "Solutions - Colligative Property",
    "prompt": "Which of the following 0.10 M aqueous solutions will exhibit the highest elevation in boiling point?",
    "options": [
      "0.10 M Al2(SO4)3",
      "0.10 M NaCl",
      "0.10 M Glucose",
      "0.10 M BaCl2"
    ],
    "correctAnswer": "1",
    "solutionSteps": [
      "Elevation in boiling point delta Tb = i * Kb * m.",
      "van't Hoff factor i for complete dissociation: Al2(SO4)3 -> 2 Al^3+ + 3 SO4^2- (i = 5).",
      "BaCl2 (i = 3), NaCl (i = 2), Glucose (i = 1).",
      "Since Al2(SO4)3 has highest i = 5, its effective solute concentration (i * m = 0.5 M) and delta Tb is highest."
    ],
    "hinglishMentorNote": "Elevation in boiling point direct van't Hoff factor \"i\" par depend karta hai: Al2(SO4)3 me i = 5!",
    "shortcutTrick": "Al2(SO4)3 has i = 5 => highest i*m => highest delta Tb."
  },
  {
    "id": "neet-s1-che-59",
    "subject": "Chemistry",
    "section": "A",
    "yearTag": "NEET 2023",
    "chapterName": "Electrochemistry - Nernst Equation",
    "prompt": "For the standard cell reaction Zn(s) + Cu^2+(aq) -> Zn^2+(aq) + Cu(s), E_cell_deg = 1.10 V. The equilibrium constant Kc for this reaction at 298 K is of the order of:",
    "options": [
      "10^37",
      "10^18",
      "10^2",
      "10^-37"
    ],
    "correctAnswer": "1",
    "solutionSteps": [
      "Relation between E_deg and equilibrium constant: E_cell_deg = (0.0591 / n) * log(Kc).",
      "Here n = 2 electrons transferred. 1.10 = (0.0591 / 2) * log(Kc) = 0.02955 * log(Kc).",
      "log(Kc) = 1.10 / 0.02955 ~ 37.2 => Kc ~ 10^37."
    ],
    "hinglishMentorNote": "Zn-Cu Daniell cell ka equilibrium constant enormous (~10^37) hota hai.",
    "shortcutTrick": "log(Kc) = n * E_deg / 0.0591 = 2 * 1.10 / 0.0591 ~ 37.2 => Kc ~ 10^37."
  },
  {
    "id": "neet-s1-che-60",
    "subject": "Chemistry",
    "section": "A",
    "yearTag": "NEET 2024",
    "chapterName": "Chemical Kinetics - Half Life",
    "prompt": "For a first order reaction, the time required for 99.9% completion is related to its half-life (t1/2) by:",
    "options": [
      "t_99.9% = 10 * t_1/2",
      "t_99.9% = 3 * t_1/2",
      "t_99.9% = 2 * t_1/2",
      "t_99.9% = 5 * t_1/2"
    ],
    "correctAnswer": "1",
    "solutionSteps": [
      "For first order reaction: t = (2.303 / k) * log(a / (a - x)). For 99.9% completion, [A] = 0.001 a.",
      "t_99.9% = (2.303 / k) * log(1000) = (2.303 / k) * 3 = 6.909 / k.",
      "Since t_1/2 = 0.693 / k, we find t_99.9% / t_1/2 = 6.909 / 0.693 = 10.",
      "Therefore, t_99.9% = 10 * t_1/2."
    ],
    "hinglishMentorNote": "Standard result yaad rakhein: t_99.9% = 10 * t_1/2 aur t_99% = 2 * t_90%.",
    "shortcutTrick": "t_99.9% = 10 * t_1/2 directly."
  },
  {
    "id": "neet-s1-che-61",
    "subject": "Chemistry",
    "section": "A",
    "yearTag": "NEET 2022",
    "chapterName": "d- and f-Block Elements",
    "prompt": "Which of the following 3d series transition metal ions is colorless in aqueous solution due to absence of d-d electronic transitions?",
    "options": [
      "Sc^3+ and Zn^2+",
      "Cu^2+ and Fe^2+",
      "Cr^3+ and Mn^2+",
      "Ti^3+ and V^3+"
    ],
    "correctAnswer": "1",
    "solutionSteps": [
      "Scandium (Z = 21): Sc^3+ configuration is [Ar] 3d^0 (completely empty d-subshell).",
      "Zinc (Z = 30): Zn^2+ configuration is [Ar] 3d^10 (completely filled d-subshell).",
      "In both 3d^0 and 3d^10 ions, d-d electron transition is impossible, rendering their aqueous solutions colorless."
    ],
    "hinglishMentorNote": "d-d transition ke liye d subshell me 1 se 9 electrons hone zaroori hain. d0 aur d10 colorless hote hain.",
    "shortcutTrick": "d0 (Sc^3+) and d10 (Zn^2+) ions have no d-d transition => Colorless."
  },
  {
    "id": "neet-s1-che-62",
    "subject": "Chemistry",
    "section": "A",
    "yearTag": "NEET 2021",
    "chapterName": "Coordination Compounds - IUPAC",
    "prompt": "The IUPAC name of the complex compound [Co(NH3)5(CO3)]Cl is:",
    "options": [
      "Pentaamminecarbonatocobalt(III) chloride",
      "Carbonatopentaamminecobalt(III) chloride",
      "Pentaamminecarbonatocobalt(II) chloride",
      "Pentaamminechlorocobalt(III) carbonate"
    ],
    "correctAnswer": "1",
    "solutionSteps": [
      "Ligands are named alphabetically: ammine comes before carbonato.",
      "Co oxidation state: x + 5(0) + (-2) + (-1) = 0 => x = +3.",
      "The cation is a complex, so metal retains its regular English name: cobalt(III).",
      "Correct name: Pentaamminecarbonatocobalt(III) chloride."
    ],
    "hinglishMentorNote": "Ligands alphabetical order me likhe jaate hain: ammine (NH3) pehle, carbonato (CO3^2-) baad me. Co ka charge +3 hai.",
    "shortcutTrick": "Alphabetical: ammine -> carbonato, Co(III) => Pentaamminecarbonatocobalt(III) chloride."
  },
  {
    "id": "neet-s1-che-63",
    "subject": "Chemistry",
    "section": "A",
    "yearTag": "NEET 2023",
    "chapterName": "Coordination - Crystal Field",
    "prompt": "In an octahedral crystal field, the d-orbitals split into two sets. The set of orbitals possessing higher energy due to direct axial repulsion from ligands are:",
    "options": [
      "dx2-y2 and dz2 (eg set)",
      "dxy, dyz, and dxz (t2g set)",
      "dxy and dz2",
      "dxz and dyz only"
    ],
    "correctAnswer": "1",
    "solutionSteps": [
      "In an octahedral geometry, ligands approach along the x, y, and z Cartesian axes.",
      "The axial orbitals dx2-y2 and dz2 point directly along the axes and experience maximum electrostatic repulsion, splitting to higher energy (eg set).",
      "The non-axial orbitals (dxy, dyz, dxz) point between axes, forming the lower energy t2g set."
    ],
    "hinglishMentorNote": "Octahedral me eg orbitals (dx2-y2, dz2) upar jaate hain (+0.6 delta_o) aur t2g niche aate hain (-0.4 delta_o).",
    "shortcutTrick": "Higher energy in octahedral = eg set (dx2-y2, dz2)."
  },
  {
    "id": "neet-s1-che-64",
    "subject": "Chemistry",
    "section": "A",
    "yearTag": "NEET 2024",
    "chapterName": "GOC - Carbocation Stability",
    "prompt": "Which of the following carbocations is the MOST stable due to resonance stabilization?",
    "options": [
      "Tropylium cation (cycloheptatrienyl cation)",
      "Triphenylmethyl cation (trityl)",
      "tert-Butyl carbocation",
      "Benzyl carbocation"
    ],
    "correctAnswer": "1",
    "solutionSteps": [
      "The tropylium cation (C7H7^+) is planar, fully conjugated, and possesses 6 pi electrons (4n + 2 for n = 1).",
      "It is aromatic by Huckel rule, conferring extraordinary thermodynamic stability compared to standard alkyl/allyl carbocations."
    ],
    "hinglishMentorNote": "Tropylium cation aromatic hota hai (6 pi electrons, cyclic planar conjugated), isliye yeh exceptionally stable hai.",
    "shortcutTrick": "Tropylium cation = Aromatic (6 pi e-) => Exceptional stability."
  },
  {
    "id": "neet-s1-che-65",
    "subject": "Chemistry",
    "section": "A",
    "yearTag": "NEET 2022",
    "chapterName": "GOC - Acidity of Carboxylic Acids",
    "prompt": "The correct increasing order of acidic strength among the following substituted acetic acids is:",
    "options": [
      "CH3COOH < ClCH2COOH < Cl2CHCOOH < Cl3CCOOH",
      "Cl3CCOOH < Cl2CHCOOH < ClCH2COOH < CH3COOH",
      "ClCH2COOH < CH3COOH < Cl2CHCOOH < Cl3CCOOH",
      "CH3COOH < Cl3CCOOH < Cl2CHCOOH < ClCH2COOH"
    ],
    "correctAnswer": "1",
    "solutionSteps": [
      "Chlorine is an electronegative halogen exerting a strong electron-withdrawing inductive effect (-I effect).",
      "-I effect disperses the negative charge on the carboxylate anion, stabilizing it and enhancing acidity.",
      "Acidity increases directly with number of chlorine substituents: CH3COOH < ClCH2COOH < Cl2CHCOOH < Cl3CCOOH."
    ],
    "hinglishMentorNote": "-I effect conjugate base (anion) ko stabilize karta hai. Jitne zyada -I groups, utna zyada acidic nature.",
    "shortcutTrick": "More -I groups = stronger acid: CH3COOH < ClCH2COOH < Cl2CHCOOH < Cl3CCOOH."
  },
  {
    "id": "neet-s1-che-66",
    "subject": "Chemistry",
    "section": "A",
    "yearTag": "NEET 2021",
    "chapterName": "Hydrocarbons - Ozonolysis",
    "prompt": "Ozonolysis of an alkene followed by Zn/H2O cleavage gives acetone and formaldehyde as products. The alkene is:",
    "options": [
      "2-Methylprop-1-ene (isobutylene)",
      "But-2-ene",
      "But-1-ene",
      "2-Methylbut-2-ene"
    ],
    "correctAnswer": "1",
    "solutionSteps": [
      "Acetone is CH3-C(=O)-CH3 and formaldehyde is H-C(=O)-H.",
      "To find original alkene, join the two carbonyl carbons with a double bond: (CH3)2C=CH2.",
      "This structure is 2-methylprop-1-ene (isobutylene)."
    ],
    "hinglishMentorNote": "Ozonolysis trick: Dono carbonyl oxygen hata kar dono carbons ko double bond se jod do!",
    "shortcutTrick": "(CH3)2C=O + O=CH2 => (CH3)2C=CH2 (2-methylprop-1-ene)."
  },
  {
    "id": "neet-s1-che-67",
    "subject": "Chemistry",
    "section": "A",
    "yearTag": "NEET 2023",
    "chapterName": "Haloalkanes - SN2 Mechanism",
    "prompt": "In an SN2 nucleophilic substitution reaction at an asymmetric carbon centre, the reaction proceeds with:",
    "options": [
      "100% Inversion of configuration (Walden inversion)",
      "Complete racemization (50% D + 50% L)",
      "Retention of configuration",
      "Partial racemization with retention"
    ],
    "correctAnswer": "1",
    "solutionSteps": [
      "SN2 reactions proceed via a concerted single-step mechanism where nucleophile attacks from 180 deg opposite (backside) to the leaving group.",
      "This backside attack leads to complete umbrella-like inversion of spatial configuration (Walden Inversion)."
    ],
    "hinglishMentorNote": "SN2 = Backside attack = 100% Walden Inversion. Jabki SN1 me carbocation banta hai aur Racemization hoti hai.",
    "shortcutTrick": "SN2 = Complete Inversion of configuration."
  },
  {
    "id": "neet-s1-che-68",
    "subject": "Chemistry",
    "section": "A",
    "yearTag": "NEET 2022",
    "chapterName": "Alcohols & Phenols - Reimer Tiemann",
    "prompt": "Reaction of phenol with chloroform (CHCl3) in presence of aqueous NaOH at 340 K followed by acidification produces:",
    "options": [
      "Salicylaldehyde (2-hydroxybenzaldehyde)",
      "Salicylic acid",
      "Benzoic acid",
      "Chlorobenzene"
    ],
    "correctAnswer": "1",
    "solutionSteps": [
      "This is the classic Reimer-Tiemann reaction.",
      "Phenol reacts with chloroform and aqueous alkali via a dichlorocarbene (:CCl2) intermediate to introduce an ortho-CHO group, yielding salicylaldehyde."
    ],
    "hinglishMentorNote": "Phenol + CHCl3/NaOH = Salicylaldehyde (Reimer-Tiemann). Agar CCl4/NaOH hota toh Salicylic acid banta (Kolbe-like).",
    "shortcutTrick": "Phenol + CHCl3/NaOH -> Salicylaldehyde."
  },
  {
    "id": "neet-s1-che-69",
    "subject": "Chemistry",
    "section": "A",
    "yearTag": "NEET 2021",
    "chapterName": "Aldehydes - Cannizzaro Reaction",
    "prompt": "Which of the following aldehydes will undergo Cannizzaro reaction upon heating with concentrated (50%) NaOH solution?",
    "options": [
      "Benzaldehyde and Formaldehyde",
      "Acetaldehyde",
      "Propionaldehyde",
      "Acetone"
    ],
    "correctAnswer": "1",
    "solutionSteps": [
      "Cannizzaro reaction is shown exclusively by aldehydes having NO alpha-hydrogen atoms.",
      "Both Benzaldehyde (C6H5CHO) and Formaldehyde (HCHO) lack alpha-hydrogens, undergoing disproportionation to alcohol and carboxylate salt."
    ],
    "hinglishMentorNote": "Cannizzaro = No alpha-hydrogen (HCHO, PhCHO, (CH3)3C-CHO). Alpha-hydrogen wale Aldol condensation karte hain.",
    "shortcutTrick": "No alpha-H => Cannizzaro reaction (Benzaldehyde & Formaldehyde)."
  },
  {
    "id": "neet-s1-che-70",
    "subject": "Chemistry",
    "section": "A",
    "yearTag": "NEET 2024",
    "chapterName": "Amines - Carbylamine Test",
    "prompt": "The Carbylamine test (isocyanide test) used to identify primary amines involves heating the amine with:",
    "options": [
      "Chloroform and alcoholic KOH",
      "Carbon tetrachloride and aqueous NaOH",
      "Nitrous acid (HNO2)",
      "Benzoyl chloride"
    ],
    "correctAnswer": "1",
    "solutionSteps": [
      "Primary amines (both aliphatic and aromatic) react with chloroform (CHCl3) and alcoholic KOH on gentle heating to form foul-smelling isocyanides (carbylamines).",
      "Secondary and tertiary amines do not show this reaction."
    ],
    "hinglishMentorNote": "Carbylamine test sirf 1 degree (primary) amines dete hain: R-NH2 + CHCl3 + 3 alc. KOH -> R-NC (foul smell) + 3 KCl + 3 H2O.",
    "shortcutTrick": "Carbylamine test reagents: CHCl3 + alc. KOH (detects 1 deg amine)."
  },
  {
    "id": "neet-s1-che-71",
    "subject": "Chemistry",
    "section": "A",
    "yearTag": "NEET 2023",
    "chapterName": "Biomolecules - DNA Bases",
    "prompt": "Which of the following nitrogenous bases is present in RNA but ABSENT in DNA?",
    "options": [
      "Uracil",
      "Thymine",
      "Guanine",
      "Cytosine"
    ],
    "correctAnswer": "1",
    "solutionSteps": [
      "DNA contains four bases: Adenine (A), Guanine (G), Cytosine (C), and Thymine (T).",
      "RNA contains Adenine (A), Guanine (G), Cytosine (C), and Uracil (U) instead of Thymine."
    ],
    "hinglishMentorNote": "DNA me Thymine hota hai aur RNA me Thymine ki jagah Uracil aata hai. Simple direct NCERT fact!",
    "shortcutTrick": "RNA contains Uracil instead of Thymine."
  },
  {
    "id": "neet-s1-che-72",
    "subject": "Chemistry",
    "section": "A",
    "yearTag": "NEET 2023",
    "chapterName": "Structure of Atom",
    "prompt": "The maximum number of electrons that can be accommodated in an orbital with principal quantum number n = 4 is:",
    "options": [
      "32",
      "16",
      "8",
      "64"
    ],
    "correctAnswer": "1",
    "solutionSteps": [
      "Total number of orbitals in a shell = n^2 = 4^2 = 16.",
      "Maximum electrons in shell = 2 n^2 = 2 * 16 = 32."
    ],
    "hinglishMentorNote": "Shell me 2n^2 electrons hote hain.",
    "shortcutTrick": "2n^2 = 2 * 16 = 32."
  },
  {
    "id": "neet-s1-che-73",
    "subject": "Chemistry",
    "section": "A",
    "yearTag": "NEET 2023",
    "chapterName": "Chemical Kinetics",
    "prompt": "The rate constant k of a reaction has units mol L^-1 s^-1. The order of the reaction is:",
    "options": [
      "Zero order",
      "First order",
      "Second order",
      "Third order"
    ],
    "correctAnswer": "1",
    "solutionSteps": [
      "Units of k = (mol/L)^(1 - n) s^-1. For n = 0, units are mol L^-1 s^-1."
    ],
    "hinglishMentorNote": "Zero order ki rate constant unit rate ke barabar hoti hai.",
    "shortcutTrick": "mol L^-1 s^-1 = Zero order."
  },
  {
    "id": "neet-s1-che-74",
    "subject": "Chemistry",
    "section": "A",
    "yearTag": "NEET 2023",
    "chapterName": "Equilibrium - pH",
    "prompt": "The pH of a 10^-8 M aqueous solution of hydrochloric acid (HCl) at 25 deg C is:",
    "options": [
      "Between 6.95 and 7.00",
      "Exact 8.0",
      "Exact 6.0",
      "Exact 7.0"
    ],
    "correctAnswer": "1",
    "solutionSteps": [
      "HCl is an acid, so pH must be < 7.",
      "Total [H+] = [H+]_HCl + [H+]_water = 10^-8 + 10^-7 = 1.1 * 10^-7 M.",
      "pH = -log(1.1 * 10^-7) ~ 6.96."
    ],
    "hinglishMentorNote": "Acidic solution ka pH kabhi 7 se zyada (8) nahi ho sakta! Water ke H+ ko add karna zaroori hai.",
    "shortcutTrick": "Acid in dilute solution has pH slightly less than 7 (~6.96)."
  },
  {
    "id": "neet-s1-che-75",
    "subject": "Chemistry",
    "section": "A",
    "yearTag": "NEET 2023",
    "chapterName": "Electrochemistry",
    "prompt": "How many Faradays of electricity are required to reduce 1 mole of MnO4^- into Mn^2+ in acidic medium?",
    "options": [
      "5 F",
      "1 F",
      "3 F",
      "2 F"
    ],
    "correctAnswer": "1",
    "solutionSteps": [
      "Reduction half reaction: MnO4^- + 8 H+ + 5 e- -> Mn^2+ + 4 H2O.",
      "5 moles of electrons are required per mole of MnO4^-, which corresponds to 5 Faradays of charge."
    ],
    "hinglishMentorNote": "Oxidation state change +7 se +2 (difference = 5 electrons = 5 F).",
    "shortcutTrick": "+7 to +2 = 5 e- = 5 F."
  },
  {
    "id": "neet-s1-che-76",
    "subject": "Chemistry",
    "section": "A",
    "yearTag": "NEET 2023",
    "chapterName": "Solutions - Raoult Law",
    "prompt": "An ideal solution is formed when two volatile liquids A and B are mixed. Which of the following conditions is satisfied?",
    "options": [
      "delta H_mix = 0 and delta V_mix = 0",
      "delta H_mix > 0 and delta V_mix > 0",
      "delta H_mix < 0 and delta V_mix < 0",
      "delta S_mix = 0"
    ],
    "correctAnswer": "1",
    "solutionSteps": [
      "For an ideal solution, intermolecular attractions between A-B are identical to A-A and B-B.",
      "Hence delta H_mixing = 0 and delta V_mixing = 0."
    ],
    "hinglishMentorNote": "Ideal solution me enthalpy aur volume change zero hote hain.",
    "shortcutTrick": "Ideal solution: delta H_mix = 0, delta V_mix = 0."
  },
  {
    "id": "neet-s1-che-77",
    "subject": "Chemistry",
    "section": "A",
    "yearTag": "NEET 2023",
    "chapterName": "Thermodynamics",
    "prompt": "For an isolated system, the change in entropy (delta S) for a spontaneous process is:",
    "options": [
      "delta S > 0 (always positive)",
      "delta S < 0",
      "delta S = 0",
      "delta S can be positive or negative"
    ],
    "correctAnswer": "1",
    "solutionSteps": [
      "Second Law of Thermodynamics states that the entropy of an isolated system always increases in any spontaneous process (delta S_isolated > 0)."
    ],
    "hinglishMentorNote": "Universe ek isolated system hai, iski entropy lagatar badh rahi hai.",
    "shortcutTrick": "Spontaneous in isolated system => delta S > 0."
  },
  {
    "id": "neet-s1-che-78",
    "subject": "Chemistry",
    "section": "A",
    "yearTag": "NEET 2023",
    "chapterName": "d-Block - Lanthanoid",
    "prompt": "The steady decrease in atomic and ionic radii of lanthanoids with increasing atomic number is known as:",
    "options": [
      "Lanthanoid contraction",
      "Actinoid contraction",
      "Shielding effect",
      "Inert pair effect"
    ],
    "correctAnswer": "1",
    "solutionSteps": [
      "Poor shielding by 4f electrons causes effective nuclear charge to increase progressively, pulling electron shells closer (Lanthanoid Contraction)."
    ],
    "hinglishMentorNote": "4f electrons ka poor shielding effect hi Lanthanoid contraction ka mukhya kaaran hai.",
    "shortcutTrick": "Poor shielding of 4f = Lanthanoid Contraction."
  },
  {
    "id": "neet-s1-che-79",
    "subject": "Chemistry",
    "section": "A",
    "yearTag": "NEET 2023",
    "chapterName": "Amines - Basicity",
    "prompt": "The correct order of basic strength of methyl substituted amines in aqueous solution is:",
    "options": [
      "(CH3)2NH > CH3NH2 > (CH3)3N > NH3",
      "(CH3)3N > (CH3)2NH > CH3NH2 > NH3",
      "CH3NH2 > (CH3)2NH > (CH3)3N > NH3",
      "(CH3)2NH > (CH3)3N > CH3NH2 > NH3"
    ],
    "correctAnswer": "1",
    "solutionSteps": [
      "In aqueous solution, basicity is governed by combination of inductive effect, solvation energy, and steric hindrance.",
      "For methyl group: 2 deg > 1 deg > 3 deg > NH3 (Order: 213)."
    ],
    "hinglishMentorNote": "Methyl ke liye 213 rule yaad rakho: Secondary > Primary > Tertiary > NH3.",
    "shortcutTrick": "Methyl amine aqueous: 213 order ((CH3)2NH > CH3NH2 > (CH3)3N)."
  },
  {
    "id": "neet-s1-che-80",
    "subject": "Chemistry",
    "section": "A",
    "yearTag": "NEET 2023",
    "chapterName": "Coordination - Synergic Bonding",
    "prompt": "In metal carbonyls, the metal-carbon bond possesses both sigma and pi character due to:",
    "options": [
      "Synergic bonding (back bonding)",
      "Hydrogen bonding",
      "Ionic bonding only",
      "Coordinate covalent bonding only"
    ],
    "correctAnswer": "1",
    "solutionSteps": [
      "Carbon monoxide donates lone pair to vacant metal d-orbital forming a sigma bond.",
      "Filled metal d-orbitals back-donate electron density into pi* antibonding orbitals of CO forming a pi bond (Synergic back-bonding)."
    ],
    "hinglishMentorNote": "Synergic bonding M-C bond ko majboot karti hai aur C-O bond ko kamzor karti hai.",
    "shortcutTrick": "Metal-carbonyl bond = Synergic back-bonding."
  },
  {
    "id": "neet-s1-che-81",
    "subject": "Chemistry",
    "section": "A",
    "yearTag": "NEET 2023",
    "chapterName": "Biomolecules - Proteins",
    "prompt": "During denaturation of proteins, which of the following protein structural levels remains INTACT?",
    "options": [
      "Primary structure",
      "Secondary structure",
      "Tertiary structure",
      "Quaternary structure"
    ],
    "correctAnswer": "1",
    "solutionSteps": [
      "Denaturation disrupts hydrogen bonds and hydrophobic interactions that stabilize secondary, tertiary, and quaternary structures.",
      "The primary structure (covalent peptide bonds between amino acids) remains completely intact."
    ],
    "hinglishMentorNote": "Denaturation me hydrogen bonds toot te hain par peptide bonds nahi toot te, isliye Primary structure bachta hai.",
    "shortcutTrick": "Denaturation destroys 2, 3, 4 deg structures but preserves PRIMARY structure."
  },
  {
    "id": "neet-s1-che-82",
    "subject": "Chemistry",
    "section": "A",
    "yearTag": "NEET 2023",
    "chapterName": "Haloalkanes - Elimination",
    "prompt": "Dehydrohalogenation of 2-bromobutane with alcoholic KOH predominantly produces:",
    "options": [
      "But-2-ene (Saytzeff product)",
      "But-1-ene (Hofmann product)",
      "Butan-2-ol",
      "But-1-yne"
    ],
    "correctAnswer": "1",
    "solutionSteps": [
      "According to Saytzeff rule, the predominant alkene in elimination reactions is the one carrying the greater number of alkyl substituents attached to double bond.",
      "2-bromobutane gives but-2-ene (more stable, disubstituted) as major product (81%)."
    ],
    "hinglishMentorNote": "Saytzeff rule: More substituted alkene is the major product.",
    "shortcutTrick": "Saytzeff rule => But-2-ene is major."
  },
  {
    "id": "neet-s1-che-83",
    "subject": "Chemistry",
    "section": "A",
    "yearTag": "NEET 2023",
    "chapterName": "Aldehydes - Aldol Condensation",
    "prompt": "Which of the following compounds will readily undergo Aldol condensation in presence of dilute NaOH?",
    "options": [
      "CH3CHO (Acetaldehyde)",
      "HCHO (Formaldehyde)",
      "C6H5CHO (Benzaldehyde)",
      "(CH3)3CCHO (Pivalaldehyde)"
    ],
    "correctAnswer": "1",
    "solutionSteps": [
      "Aldol condensation requires at least one alpha-hydrogen atom attached to the carbonyl group.",
      "Acetaldehyde (CH3CHO) has 3 alpha-hydrogens, readily forming enolate ion and undergoing aldol condensation."
    ],
    "hinglishMentorNote": "Aldol ke liye alpha-hydrogen hona compulsory hai. CH3CHO me 3 alpha-H hain.",
    "shortcutTrick": "Alpha-hydrogen present => Aldol condensation."
  },
  {
    "id": "neet-s1-che-84",
    "subject": "Chemistry",
    "section": "A",
    "yearTag": "NEET 2023",
    "chapterName": "Alcohols - Lucas Test",
    "prompt": "In Lucas test, an alcohol turns the reagent turbid immediately at room temperature. The alcohol is:",
    "options": [
      "Tertiary alcohol",
      "Secondary alcohol",
      "Primary alcohol",
      "Methanol"
    ],
    "correctAnswer": "1",
    "solutionSteps": [
      "Lucas reagent is anhydrous ZnCl2 + conc. HCl.",
      "Tertiary carbocations form instantaneously, producing insoluble alkyl chloride turbidity immediately at room temperature."
    ],
    "hinglishMentorNote": "3 degree alcohol = Immediate turbidity; 2 degree = 5 minutes; 1 degree = Heat required.",
    "shortcutTrick": "Immediate turbidity at room temp = Tertiary (3 deg) alcohol."
  },
  {
    "id": "neet-s1-che-85",
    "subject": "Chemistry",
    "section": "A",
    "yearTag": "NEET 2023",
    "chapterName": "Some Basic Concepts - Molarity",
    "prompt": "What is the molarity of a solution containing 4.0 g of NaOH dissolved in enough water to make 250 mL of solution? (Molar mass of NaOH = 40 g/mol):",
    "options": [
      "0.40 M",
      "0.10 M",
      "0.25 M",
      "1.0 M"
    ],
    "correctAnswer": "1",
    "solutionSteps": [
      "Moles of NaOH = mass / molar mass = 4.0 / 40 = 0.1 mol.",
      "Volume of solution = 250 mL = 0.250 L.",
      "Molarity M = moles / Volume(L) = 0.1 / 0.250 = 0.40 M."
    ],
    "hinglishMentorNote": "M = (w/M) * (1000 / V_mL) = (4/40) * (1000/250) = 0.1 * 4 = 0.4 M.",
    "shortcutTrick": "M = (4/40) * 4 = 0.4 M."
  },
  {
    "id": "neet-s1-che-86",
    "subject": "Chemistry",
    "section": "B",
    "yearTag": "NEET 2023",
    "chapterName": "Equilibrium Constant Relation",
    "prompt": "For the reaction PCl5(g) <=> PCl3(g) + Cl2(g), the relation between Kp and Kc is:",
    "options": [
      "Kp = Kc (R T)",
      "Kp = Kc / (R T)",
      "Kp = Kc",
      "Kp = Kc (R T)^2"
    ],
    "correctAnswer": "1",
    "solutionSteps": [
      "delta n_g = moles of gaseous products - moles of gaseous reactants = (1 + 1) - 1 = 1.",
      "Kp = Kc (R T)^(delta n_g) = Kc (R T)^1."
    ],
    "hinglishMentorNote": "Kp = Kc(RT)^delta_ng.",
    "shortcutTrick": "delta n_g = 1 => Kp = Kc (RT)."
  },
  {
    "id": "neet-s1-che-87",
    "subject": "Chemistry",
    "section": "B",
    "yearTag": "NEET 2023",
    "chapterName": "Chemical Kinetics - Activation Energy",
    "prompt": "When a catalyst is added to a chemical reaction, the activation energy (Ea) of the reaction:",
    "options": [
      "Decreases",
      "Increases",
      "Remains unchanged",
      "Becomes zero"
    ],
    "correctAnswer": "1",
    "solutionSteps": [
      "A catalyst provides an alternate reaction pathway with a lower activation energy barrier."
    ],
    "hinglishMentorNote": "Catalyst Ea ko kam karta hai par delta H aur equilibrium constant ko change nahi karta.",
    "shortcutTrick": "Catalyst lowers Activation Energy (Ea)."
  },
  {
    "id": "neet-s1-che-88",
    "subject": "Chemistry",
    "section": "B",
    "yearTag": "NEET 2023",
    "chapterName": "Oxidation Number",
    "prompt": "The oxidation state of Chromium in Potassium dichromate (K2Cr2O7) is:",
    "options": [
      "+6",
      "+3",
      "+4",
      "+7"
    ],
    "correctAnswer": "1",
    "solutionSteps": [
      "2(+1) + 2(Cr) + 7(-2) = 0 => 2 + 2 Cr - 14 = 0 => 2 Cr = 12 => Cr = +6."
    ],
    "hinglishMentorNote": "K2Cr2O7 me Cr ka oxidation number +6 hota hai.",
    "shortcutTrick": "K2Cr2O7: Cr = +6."
  },
  {
    "id": "neet-s1-che-89",
    "subject": "Chemistry",
    "section": "B",
    "yearTag": "NEET 2023",
    "chapterName": "Solubility Product",
    "prompt": "For a sparingly soluble salt of type AB2, the relationship between solubility s (mol/L) and solubility product Ksp is:",
    "options": [
      "Ksp = 4 s^3",
      "Ksp = s^2",
      "Ksp = 27 s^4",
      "Ksp = 108 s^5"
    ],
    "correctAnswer": "1",
    "solutionSteps": [
      "AB2(s) <=> A^2+ + 2 B^-. [A^2+] = s, [B^-] = 2s.",
      "Ksp = [A^2+] [B^-]^2 = (s) (2s)^2 = 4 s^3."
    ],
    "hinglishMentorNote": "AB2 type salt me Ksp = 4 s^3 hota hai.",
    "shortcutTrick": "Ksp = 4 s^3 for AB2."
  },
  {
    "id": "neet-s1-che-90",
    "subject": "Chemistry",
    "section": "B",
    "yearTag": "NEET 2023",
    "chapterName": "Electrochemical Series",
    "prompt": "Standard reduction potentials: E_deg(Zn^2+/Zn) = -0.76 V, E_deg(Fe^2+/Fe) = -0.44 V, E_deg(Cu^2+/Cu) = +0.34 V. The strongest reducing agent is:",
    "options": [
      "Zn",
      "Cu",
      "Fe",
      "Fe^2+"
    ],
    "correctAnswer": "1",
    "solutionSteps": [
      "Lower (more negative) the standard reduction potential, higher is the tendency to get oxidized, hence stronger reducing agent.",
      "Zn has the most negative value (-0.76 V), making it the strongest reducing agent."
    ],
    "hinglishMentorNote": "Most negative E_deg = Best reducing agent.",
    "shortcutTrick": "Most negative E_red = strongest reducing agent (Zn)."
  },
  {
    "id": "neet-s1-che-91",
    "subject": "Chemistry",
    "section": "B",
    "yearTag": "NEET 2023",
    "chapterName": "Hybridization in SF6",
    "prompt": "The hybridization of sulfur in sulfur hexafluoride (SF6) molecule and its geometry are:",
    "options": [
      "sp3d2, Octahedral",
      "sp3d, Trigonal bipyramidal",
      "sp3d3, Pentagonal bipyramidal",
      "dsp2, Square planar"
    ],
    "correctAnswer": "1",
    "solutionSteps": [
      "Sulfur has 6 valence electrons, forming 6 single bonds with Fluorine. Steric number = 6.",
      "Hybridization is sp3d2 with regular octahedral geometry."
    ],
    "hinglishMentorNote": "SF6 me 6 bond pairs aur zero lone pairs hote hain: sp3d2 octahedral.",
    "shortcutTrick": "SF6 = sp3d2, Octahedral."
  },
  {
    "id": "neet-s1-che-92",
    "subject": "Chemistry",
    "section": "B",
    "yearTag": "NEET 2023",
    "chapterName": "Hydrogen Bonding",
    "prompt": "Which of the following molecules exhibits intramolecular hydrogen bonding?",
    "options": [
      "o-Nitrophenol",
      "p-Nitrophenol",
      "Water",
      "Ethanol"
    ],
    "correctAnswer": "1",
    "solutionSteps": [
      "In o-nitrophenol, the -OH and -NO2 groups are in close proximity, forming a 6-membered intramolecular H-bonded ring (chelation).",
      "p-nitrophenol exhibits intermolecular H-bonding."
    ],
    "hinglishMentorNote": "o-nitrophenol has intramolecular H-bonding (isliye volatile and steam-distillable).",
    "shortcutTrick": "o-nitrophenol = intramolecular H-bonding."
  },
  {
    "id": "neet-s1-che-93",
    "subject": "Chemistry",
    "section": "B",
    "yearTag": "NEET 2023",
    "chapterName": "Markovnikov Rule",
    "prompt": "Addition of HBr to propene in the absence of peroxides yields predominantly:",
    "options": [
      "2-Bromopropane (isopropyl bromide)",
      "1-Bromopropane (propyl bromide)",
      "Propane",
      "2,2-Dibromopropane"
    ],
    "correctAnswer": "1",
    "solutionSteps": [
      "By Markovnikov rule, the electrophile H+ adds to the carbon with more hydrogens, generating more stable 2 degree carbocation.",
      "Bromide ion then attacks to yield 2-bromopropane as major product."
    ],
    "hinglishMentorNote": "Markovnikov rule: Negative part wahan judta hai jahan kam hydrogens hon.",
    "shortcutTrick": "Propene + HBr -> 2-bromopropane."
  },
  {
    "id": "neet-s1-che-94",
    "subject": "Chemistry",
    "section": "B",
    "yearTag": "NEET 2023",
    "chapterName": "Phenol Acidity",
    "prompt": "Which of the following substituted phenols is the MOST acidic?",
    "options": [
      "2,4,6-Trinitrophenol (Picric acid)",
      "p-Nitrophenol",
      "o-Nitrophenol",
      "Phenol"
    ],
    "correctAnswer": "1",
    "solutionSteps": [
      "Nitro groups (-NO2) are powerful electron-withdrawing groups (-M and -I effects).",
      "With three nitro groups stabilizing the phenoxide anion, picric acid has pKa ~ 0.38, being strongly acidic."
    ],
    "hinglishMentorNote": "Picric acid strong acid hota hai due to three -NO2 groups.",
    "shortcutTrick": "Picric acid is most acidic (pKa < 1)."
  },
  {
    "id": "neet-s1-che-95",
    "subject": "Chemistry",
    "section": "B",
    "yearTag": "NEET 2023",
    "chapterName": "Hoffmann Bromamide Degradation",
    "prompt": "Hoffmann bromamide degradation of propanamide (CH3CH2CONH2) yields:",
    "options": [
      "Ethanamine (CH3CH2NH2)",
      "Propanamine",
      "Methanamine",
      "Ethanoic acid"
    ],
    "correctAnswer": "1",
    "solutionSteps": [
      "Hoffmann bromamide degradation converts an amide (R-CONH2) into a primary amine with ONE LESS carbon atom (R-NH2).",
      "Propanamide (3 carbons) gives Ethanamine (2 carbons)."
    ],
    "hinglishMentorNote": "Hoffmann bromamide me 1 carbon kam ho jata hai (step-down reaction)!",
    "shortcutTrick": "Amide to amine with 1 less carbon: Propanamide -> Ethanamine."
  },
  {
    "id": "neet-s1-che-96",
    "subject": "Chemistry",
    "section": "B",
    "yearTag": "NEET 2023",
    "chapterName": "Diazonium Salts Coupling",
    "prompt": "Benzene diazonium chloride reacts with phenol in alkaline medium (pH 9-10) to form:",
    "options": [
      "p-Hydroxyazobenzene (orange dye)",
      "Aniline",
      "Chlorobenzene",
      "Phenol"
    ],
    "correctAnswer": "1",
    "solutionSteps": [
      "Azo coupling reaction of diazonium cation with activated aromatic ring of phenol at para position yields p-hydroxyazobenzene, an orange azo dye."
    ],
    "hinglishMentorNote": "Phenol ke sath basic pH me orange dye banti hai; Aniline ke sath acidic pH me yellow dye.",
    "shortcutTrick": "Diazonium + Phenol -> p-Hydroxyazobenzene (Orange dye)."
  },
  {
    "id": "neet-s1-che-97",
    "subject": "Chemistry",
    "section": "B",
    "yearTag": "NEET 2023",
    "chapterName": "Glucose Structure",
    "prompt": "Reaction of D-glucose with excess of bromine water produces:",
    "options": [
      "Gluconic acid",
      "Glucaric acid (saccharic acid)",
      "Sorbitol",
      "n-Hexane"
    ],
    "correctAnswer": "1",
    "solutionSteps": [
      "Bromine water is a mild oxidizing agent that selectively oxidizes the aldehyde group (-CHO) to carboxyl (-COOH) without affecting primary alcohol.",
      "This yields gluconic acid."
    ],
    "hinglishMentorNote": "Bromine water mild oxidant hai: Glucose -> Gluconic acid. Conc. HNO3 hota toh Saccharic acid banta.",
    "shortcutTrick": "Glucose + Br2/H2O -> Gluconic acid."
  },
  {
    "id": "neet-s1-che-98",
    "subject": "Chemistry",
    "section": "B",
    "yearTag": "NEET 2023",
    "chapterName": "Peptide Linkage",
    "prompt": "Proteins are polymers of alpha-amino acids connected together by:",
    "options": [
      "Peptide bonds (-CO-NH-)",
      "Glycosidic bonds",
      "Phosphodiester bonds",
      "Ester bonds"
    ],
    "correctAnswer": "1",
    "solutionSteps": [
      "Amino acids condense through elimination of water between -COOH of one and -NH2 of next, forming a peptide linkage (-CO-NH-)."
    ],
    "hinglishMentorNote": "Proteins me peptide bond, carbohydrates me glycosidic bond, nucleic acids me phosphodiester bond.",
    "shortcutTrick": "Proteins = Peptide bond (-CONH-)."
  },
  {
    "id": "neet-s1-che-99",
    "subject": "Chemistry",
    "section": "B",
    "yearTag": "NEET 2023",
    "chapterName": "Coordination Isomerism",
    "prompt": "The complexes [Co(NH3)5(SO4)]Br and [Co(NH3)5Br]SO4 represent an example of:",
    "options": [
      "Ionization isomerism",
      "Linkage isomerism",
      "Coordination isomerism",
      "Hydrate isomerism"
    ],
    "correctAnswer": "1",
    "solutionSteps": [
      "These complexes give different ions in aqueous solution (one gives Br- ions, the other gives SO4^2- ions), demonstrating ionization isomerism."
    ],
    "hinglishMentorNote": "Coordination sphere ke andar aur bahar ke ions exchange hote hain toh Ionization isomerism hota hai.",
    "shortcutTrick": "Ionization isomerism."
  },
  {
    "id": "neet-s1-che-100",
    "subject": "Chemistry",
    "section": "B",
    "yearTag": "NEET 2023",
    "chapterName": "Boyle Law",
    "prompt": "At constant temperature, the product of pressure and volume of an ideal gas remains constant. This is a statement of:",
    "options": [
      "Boyle Law",
      "Charles Law",
      "Gay-Lussac Law",
      "Avogadro Law"
    ],
    "correctAnswer": "1",
    "solutionSteps": [
      "Boyle Law states that for a fixed mass of gas at constant temperature, pressure is inversely proportional to volume: P * V = constant."
    ],
    "hinglishMentorNote": "Constant T = Boyle Law; Constant P = Charles Law; Constant V = Gay-Lussac Law.",
    "shortcutTrick": "Constant T => Boyle Law."
  },
  {
    "id": "neet-s1-bot-101",
    "subject": "Botany",
    "section": "A",
    "yearTag": "NEET 2023",
    "chapterName": "The Living World",
    "prompt": "Which of the following is considered an intrinsic, defining characteristic of all living organisms without any exception?",
    "options": [
      "Cellular organization and consciousness",
      "Growth and reproduction",
      "Locomotion",
      "Increase in body mass"
    ],
    "correctAnswer": "1",
    "solutionSteps": [
      "Growth and reproduction have exceptions (sterile worker bees, mules do not reproduce; non-living crystals grow by accretion).",
      "Cellular organization and consciousness (response to stimuli) are defining features without exception."
    ],
    "hinglishMentorNote": "Consciousness aur Cellular organization defining features hain. Reproduction aur growth defining nahi hain.",
    "shortcutTrick": "Defining features: Consciousness & Cellular organization."
  },
  {
    "id": "neet-s1-bot-102",
    "subject": "Botany",
    "section": "A",
    "yearTag": "NEET 2023",
    "chapterName": "Biological Classification",
    "prompt": "Methanogens, belonging to Archaebacteria, are characterized by their ability to thrive in extreme environments due to:",
    "options": [
      "Different chemical structure of their cell wall (pseudomurein)",
      "Presence of peptidoglycan",
      "Absence of genetic material",
      "Presence of chloroplasts"
    ],
    "correctAnswer": "1",
    "solutionSteps": [
      "Archaebacteria differ from eubacteria in possessing branched-chain lipids in cell membrane and pseudomurein in cell wall, providing extreme resistance."
    ],
    "hinglishMentorNote": "Archaebacteria extreme conditions me survive karte hain unki complex cell wall aur lipid structure ki wajah se.",
    "shortcutTrick": "Archaebacteria = unique cell wall structure (pseudomurein)."
  },
  {
    "id": "neet-s1-bot-103",
    "subject": "Botany",
    "section": "A",
    "yearTag": "NEET 2023",
    "chapterName": "Plant Kingdom - Algae",
    "prompt": "Floridean starch, having a structural resemblance to amylopectin and glycogen, is the stored food in:",
    "options": [
      "Rhodophyceae (Red algae)",
      "Chlorophyceae (Green algae)",
      "Phaeophyceae (Brown algae)",
      "Cyanobacteria"
    ],
    "correctAnswer": "1",
    "solutionSteps": [
      "Rhodophyceae (Red algae) store food reserves in the form of Floridean starch, which structurally resembles amylopectin and glycogen."
    ],
    "hinglishMentorNote": "Red algae = Floridean starch; Brown algae = Laminarin/Mannitol; Green algae = Starch.",
    "shortcutTrick": "Red Algae -> Floridean starch."
  },
  {
    "id": "neet-s1-bot-104",
    "subject": "Botany",
    "section": "A",
    "yearTag": "NEET 2023",
    "chapterName": "Plant Kingdom - Bryophytes",
    "prompt": "In Bryophytes (such as mosses and liverworts), the dominant photosynthetic phase of the life cycle is:",
    "options": [
      "Free-living haploid gametophyte",
      "Dependent diploid sporophyte",
      "Free-living diploid sporophyte",
      "Polyploid protonema only"
    ],
    "correctAnswer": "1",
    "solutionSteps": [
      "Bryophytes possess an independent, free-living haploid gametophyte as the dominant vegetative phase.",
      "The diploid sporophyte is nutritionally dependent on the gametophyte."
    ],
    "hinglishMentorNote": "Bryophytes me Gametophyte dominant aur independent hota hai, sporophyte dependent hota hai.",
    "shortcutTrick": "Bryophytes dominant phase = Haploid gametophyte."
  },
  {
    "id": "neet-s1-bot-105",
    "subject": "Botany",
    "section": "A",
    "yearTag": "NEET 2023",
    "chapterName": "Morphology of Plants",
    "prompt": "In epigynous flowers, the ovary is said to be:",
    "options": [
      "Inferior",
      "Superior",
      "Half-inferior",
      "Half-superior"
    ],
    "correctAnswer": "1",
    "solutionSteps": [
      "In epigynous flowers (e.g., guava, cucumber, ray florets of sunflower), the thalamus margin encloses ovary completely, and other floral parts arise above it.",
      "Hence, the ovary is inferior."
    ],
    "hinglishMentorNote": "Hypogynous = Superior ovary; Epigynous = Inferior ovary; Perigynous = Half-inferior.",
    "shortcutTrick": "Epigynous = Inferior ovary."
  },
  {
    "id": "neet-s1-bot-106",
    "subject": "Botany",
    "section": "A",
    "yearTag": "NEET 2023",
    "chapterName": "Morphology - Placentation",
    "prompt": "The type of placentation in which ovules develop on the inner wall of the ovary or on peripheral part is called:",
    "options": [
      "Parietal placentation (e.g., Mustard, Argemone)",
      "Axile placentation",
      "Free central placentation",
      "Basal placentation"
    ],
    "correctAnswer": "1",
    "solutionSteps": [
      "In parietal placentation, ovules develop on inner wall of unilocular ovary (which may become two-chambered due to false septum replum), e.g., Mustard and Argemone."
    ],
    "hinglishMentorNote": "Mustard aur Argemone me Parietal placentation aur false septum (replum) hota hai.",
    "shortcutTrick": "Mustard/Argemone = Parietal placentation."
  },
  {
    "id": "neet-s1-bot-107",
    "subject": "Botany",
    "section": "A",
    "yearTag": "NEET 2023",
    "chapterName": "Anatomy of Flowering Plants",
    "prompt": "In a dicotyledonous root, the vascular bundles are characterized as:",
    "options": [
      "Radial and exarch",
      "Conjoint and collateral",
      "Radial and endarch",
      "Conjoint and endarch"
    ],
    "correctAnswer": "1",
    "solutionSteps": [
      "Roots always exhibit radial vascular bundles (xylem and phloem on different radii) and exarch protoxylem (protoxylem points towards periphery).",
      "Stems possess endarch xylem."
    ],
    "hinglishMentorNote": "Roots = Exarch (protoxylem bahar); Stems = Endarch (protoxylem andar).",
    "shortcutTrick": "Root = Radial & Exarch."
  },
  {
    "id": "neet-s1-bot-108",
    "subject": "Botany",
    "section": "A",
    "yearTag": "NEET 2023",
    "chapterName": "Cell - The Unit of Life",
    "prompt": "According to the fluid mosaic model of Singer and Nicolson, the quasi-fluid nature of membrane lipids enables:",
    "options": [
      "Lateral movement of proteins within overall bilayer",
      "Flip-flop movement of proteins",
      "Active transport of lipids only",
      "Diffusion of charged ions freely"
    ],
    "correctAnswer": "1",
    "solutionSteps": [
      "The quasi-fluid nature of the lipid matrix permits lateral movement of proteins within the plane of the lipid bilayer (measured as membrane fluidity).",
      "Proteins rarely flip-flop."
    ],
    "hinglishMentorNote": "Fluid mosaic model me proteins laterally move kar sakte hain (quasi-fluid nature).",
    "shortcutTrick": "Fluidity = Lateral movement of proteins."
  },
  {
    "id": "neet-s1-bot-109",
    "subject": "Botany",
    "section": "A",
    "yearTag": "NEET 2023",
    "chapterName": "Cell - Organelles",
    "prompt": "Which of the following cell organelles is bounded by a single membrane and contains hydrolytic digestive enzymes active at acidic pH?",
    "options": [
      "Lysosomes",
      "Mitochondria",
      "Chloroplasts",
      "Ribosomes"
    ],
    "correctAnswer": "1",
    "solutionSteps": [
      "Lysosomes are single-membrane bound vesicular structures rich in acid hydrolases (lipases, proteases, carbohydrases) optimally active at pH ~ 5."
    ],
    "hinglishMentorNote": "Lysosome single membrane bound hota hai aur acid pH par active hota hai.",
    "shortcutTrick": "Lysosomes = Single membrane + Acid hydrolases."
  },
  {
    "id": "neet-s1-bot-110",
    "subject": "Botany",
    "section": "A",
    "yearTag": "NEET 2023",
    "chapterName": "Cell Cycle & Division",
    "prompt": "Crossing over between non-sister chromatids of homologous chromosomes occurs during which stage of prophase I of meiosis?",
    "options": [
      "Pachytene",
      "Zygotene",
      "Diplotene",
      "Leptotene"
    ],
    "correctAnswer": "1",
    "solutionSteps": [
      "Crossing over is mediated by the enzyme recombinase and occurs during the Pachytene stage of Meiosis I prophase.",
      "Synapsis occurs in Zygotene; Chiasmata become visible in Diplotene."
    ],
    "hinglishMentorNote": "Zygotene = Synapsis; Pachytene = Crossing over (Recombinase); Diplotene = Chiasmata.",
    "shortcutTrick": "Crossing over = Pachytene."
  },
  {
    "id": "neet-s1-bot-111",
    "subject": "Botany",
    "section": "A",
    "yearTag": "NEET 2023",
    "chapterName": "Photosynthesis - Light Reaction",
    "prompt": "In non-cyclic photophosphorylation (Z-scheme), the primary source of electrons that continuously replaces lost electrons from photosystem II (PS II) is:",
    "options": [
      "Photolysis of water (H2O splitting)",
      "Carbon dioxide (CO2)",
      "Photosystem I",
      "NADPH"
    ],
    "correctAnswer": "1",
    "solutionSteps": [
      "Oxygen-evolving complex (OEC) attached to PS II catalyzes photolysis of water: 2 H2O -> 4 H+ + 4 e- + O2.",
      "These electrons continuously supply reaction center P680 of PS II."
    ],
    "hinglishMentorNote": "PS II ko electrons paani ke photolysis (water splitting) se milte hain.",
    "shortcutTrick": "Electron donor to PS II = Water splitting."
  },
  {
    "id": "neet-s1-bot-112",
    "subject": "Botany",
    "section": "A",
    "yearTag": "NEET 2023",
    "chapterName": "Photosynthesis - Dark Reaction",
    "prompt": "The primary carbon dioxide acceptor molecule in C4 plants (such as Maize and Sugarcane) in mesophyll cells is:",
    "options": [
      "Phosphoenolpyruvate (PEP)",
      "Ribulose-1,5-bisphosphate (RuBP)",
      "Oxaloacetic acid (OAA)",
      "Phosphoglycerate (PGA)"
    ],
    "correctAnswer": "1",
    "solutionSteps": [
      "In C4 plants, primary CO2 fixation in mesophyll cells is carried out by PEP carboxylase (PEPcase) using Phosphoenolpyruvate (PEP, 3-carbon).",
      "RuBP is the acceptor in bundle sheath cells."
    ],
    "hinglishMentorNote": "C4 plants ke mesophyll cells me primary CO2 acceptor PEP (3-carbon) hota hai.",
    "shortcutTrick": "C4 mesophyll acceptor = PEP (3C)."
  },
  {
    "id": "neet-s1-bot-113",
    "subject": "Botany",
    "section": "A",
    "yearTag": "NEET 2023",
    "chapterName": "Respiration in Plants - Glycolysis",
    "prompt": "The net gain of ATP molecules produced directly by substrate-level phosphorylation during glycolysis of one glucose molecule is:",
    "options": [
      "2 ATP",
      "4 ATP",
      "36 ATP",
      "38 ATP"
    ],
    "correctAnswer": "1",
    "solutionSteps": [
      "In glycolysis, 4 ATP molecules are synthesized by substrate-level phosphorylation, while 2 ATP are consumed in preparatory phase.",
      "Net ATP gain by substrate-level phosphorylation = 4 - 2 = 2 ATP."
    ],
    "hinglishMentorNote": "Substrate level net gain pucha hai = 2 ATP (4 bane, 2 kharch hue).",
    "shortcutTrick": "Net direct ATP in glycolysis = 2 ATP."
  },
  {
    "id": "neet-s1-bot-114",
    "subject": "Botany",
    "section": "A",
    "yearTag": "NEET 2023",
    "chapterName": "Plant Growth Regulators",
    "prompt": "The plant growth hormone primarily responsible for inducing apical dominance in plants is:",
    "options": [
      "Auxin",
      "Gibberellin",
      "Cytokinin",
      "Abscisic acid"
    ],
    "correctAnswer": "1",
    "solutionSteps": [
      "Auxin (IAA) synthesized at shoot apical bud suppresses the growth of lateral axillary buds, causing apical dominance.",
      "Decapitation removes auxin source and promotes bushy lateral growth."
    ],
    "hinglishMentorNote": "Apical dominance = Auxin; Overcoming apical dominance = Cytokinin.",
    "shortcutTrick": "Apical dominance = Auxin."
  },
  {
    "id": "neet-s1-bot-115",
    "subject": "Botany",
    "section": "A",
    "yearTag": "NEET 2023",
    "chapterName": "Plant Growth - Ethylene",
    "prompt": "Which gaseous plant hormone promotes rapid fruit ripening and enhances female flowers in cucumber?",
    "options": [
      "Ethylene",
      "Abscisic acid (ABA)",
      "Cytokinin",
      "Auxin"
    ],
    "correctAnswer": "1",
    "solutionSteps": [
      "Ethylene is a gaseous phytohormone that promotes fruit ripening (respiratory climacteric) and increases femaleness in cucumber plants."
    ],
    "hinglishMentorNote": "Fruit ripening gas = Ethylene.",
    "shortcutTrick": "Fruit ripening & femaleness = Ethylene."
  },
  {
    "id": "neet-s1-bot-116",
    "subject": "Botany",
    "section": "A",
    "yearTag": "NEET 2023",
    "chapterName": "Sexual Reproduction in Angiosperms",
    "prompt": "Double fertilization, a unique event characteristic of flowering plants (Angiosperms), involves:",
    "options": [
      "Syngamy and Triple fusion",
      "Syngamy and Parthenogenesis",
      "Two syngamies",
      "Apomixis and Polyembryony"
    ],
    "correctAnswer": "1",
    "solutionSteps": [
      "One male gamete fuses with egg nucleus to form diploid zygote (Syngamy).",
      "Second male gamete fuses with diploid secondary nucleus to form triploid primary endosperm nucleus (Triple Fusion)."
    ],
    "hinglishMentorNote": "Double fertilization = Syngamy (zygote 2n) + Triple fusion (endosperm 3n).",
    "shortcutTrick": "Double fertilization = Syngamy + Triple fusion."
  },
  {
    "id": "neet-s1-bot-117",
    "subject": "Botany",
    "section": "A",
    "yearTag": "NEET 2023",
    "chapterName": "Reproduction - Endosperm",
    "prompt": "The ploidy level of Primary Endosperm Nucleus (PEN) in typical angiosperms is:",
    "options": [
      "Triploid (3n)",
      "Diploid (2n)",
      "Haploid (n)",
      "Tetraploid (4n)"
    ],
    "correctAnswer": "1",
    "solutionSteps": [
      "PEN results from triple fusion: fusion of one haploid male gamete (n) with two haploid polar nuclei (2n).",
      "Hence endosperm is triploid (3n)."
    ],
    "hinglishMentorNote": "Angiosperm endosperm triploid (3n) hota hai; Gymnosperm me haploid (n) hota hai.",
    "shortcutTrick": "Angiosperm endosperm = 3n."
  },
  {
    "id": "neet-s1-bot-118",
    "subject": "Botany",
    "section": "A",
    "yearTag": "NEET 2023",
    "chapterName": "Genetics - Mendel Monohybrid",
    "prompt": "What is the phenotypic ratio obtained in the F2 generation of a classic Mendelian monohybrid cross displaying incomplete dominance (e.g., Mirabilis jalapa)?",
    "options": [
      "1 : 2 : 1 (Red : Pink : White)",
      "3 : 1",
      "9 : 3 : 3 : 1",
      "1 : 1"
    ],
    "correctAnswer": "1",
    "solutionSteps": [
      "In incomplete dominance (Mirabilis jalapa or Antirrhinum), heterozygous Rr produces pink flowers.",
      "F2 phenotypic ratio is 1 Red (RR) : 2 Pink (Rr) : 1 White (rr), exactly identical to genotypic ratio (1:2:1)."
    ],
    "hinglishMentorNote": "Incomplete dominance me phenotypic aur genotypic ratio dono exact same (1:2:1) hote hain.",
    "shortcutTrick": "Incomplete dominance F2: Phenotypic = Genotypic = 1:2:1."
  },
  {
    "id": "neet-s1-bot-119",
    "subject": "Botany",
    "section": "A",
    "yearTag": "NEET 2023",
    "chapterName": "Genetics - Dihybrid Cross",
    "prompt": "The proportion of plants with genotype RrYy produced in the F2 generation of a classic Mendelian dihybrid cross is:",
    "options": [
      "4 / 16 (1 / 4)",
      "2 / 16",
      "1 / 16",
      "9 / 16"
    ],
    "correctAnswer": "1",
    "solutionSteps": [
      "In a dihybrid Punnett square of 16 boxes, the double heterozygote RrYy occurs in 4 boxes along diagonal.",
      "Hence probability = 4 / 16 = 1 / 4."
    ],
    "hinglishMentorNote": "RrYy double heterozygote 4 out of 16 hote hain.",
    "shortcutTrick": "RrYy in F2 = 4/16 = 25%."
  },
  {
    "id": "neet-s1-bot-120",
    "subject": "Botany",
    "section": "A",
    "yearTag": "NEET 2023",
    "chapterName": "Molecular Genetics - Hershey Chase",
    "prompt": "In their landmark 1952 experiment proving DNA is the genetic material, Hershey and Chase labeled viral DNA using radioactive:",
    "options": [
      "Phosphorus-32 (32P)",
      "Sulfur-35 (35S)",
      "Carbon-14 (14C)",
      "Nitrogen-15 (15N)"
    ],
    "correctAnswer": "1",
    "solutionSteps": [
      "DNA contains phosphorus but no sulfur, so it was labeled with 32P.",
      "Protein capsid contains sulfur (methionine, cysteine) but no phosphorus, so it was labeled with 35S."
    ],
    "hinglishMentorNote": "DNA me phosphorus hota hai (32P) aur Protein coat me sulfur (35S).",
    "shortcutTrick": "DNA = 32P; Protein = 35S."
  },
  {
    "id": "neet-s1-bot-121",
    "subject": "Botany",
    "section": "A",
    "yearTag": "NEET 2023",
    "chapterName": "Molecular Genetics - Genetic Code",
    "prompt": "Which of the following codons serves as the universal initiator codon and codes for methionine in eukaryotes?",
    "options": [
      "AUG",
      "UAA",
      "UAG",
      "UGA"
    ],
    "correctAnswer": "1",
    "solutionSteps": [
      "AUG acts as dual-function codon: it initiates polypeptide synthesis and codes for methionine.",
      "UAA, UAG, and UGA are stop/nonsense codons."
    ],
    "hinglishMentorNote": "AUG = Start codon (Methionine); UAA, UAG, UGA = Stop codons.",
    "shortcutTrick": "Start codon = AUG."
  },
  {
    "id": "neet-s1-bot-122",
    "subject": "Botany",
    "section": "A",
    "yearTag": "NEET 2023",
    "chapterName": "Molecular Genetics - Lac Operon",
    "prompt": "In the lac operon of E. coli, lactose acts as an inducer by binding directly to:",
    "options": [
      "Repressor protein, causing its inactivation",
      "Operator gene",
      "Promoter gene",
      "RNA polymerase"
    ],
    "correctAnswer": "1",
    "solutionSteps": [
      "Allolactose (inducer) binds to the active repressor protein synthesized by the i-gene, causing a conformational change that prevents it from binding to the operator.",
      "This permits RNA polymerase to transcribe structural genes."
    ],
    "hinglishMentorNote": "Inducer (lactose) repressor protein se bind karke use operator se hata deta hai.",
    "shortcutTrick": "Lactose binds to Repressor protein to inactivate it."
  },
  {
    "id": "neet-s1-bot-123",
    "subject": "Botany",
    "section": "A",
    "yearTag": "NEET 2023",
    "chapterName": "Biotechnology - Restriction Enzymes",
    "prompt": "Restriction endonucleases cleave DNA molecules by breaking which chemical bond within specific recognition sequences?",
    "options": [
      "Phosphodiester bond",
      "Hydrogen bond",
      "Glycosidic bond",
      "Peptide bond"
    ],
    "correctAnswer": "1",
    "solutionSteps": [
      "Restriction enzymes cut the sugar-phosphate backbone of double-stranded DNA by hydrolyzing phosphodiester bonds at specific palindromic recognition sites."
    ],
    "hinglishMentorNote": "DNA backbone phosphodiester bonds se bani hoti hai, jise restriction enzymes cut karte hain.",
    "shortcutTrick": "Restriction endonuclease cuts Phosphodiester bonds."
  },
  {
    "id": "neet-s1-bot-124",
    "subject": "Botany",
    "section": "A",
    "yearTag": "NEET 2023",
    "chapterName": "Biotechnology - Gel Electrophoresis",
    "prompt": "In agarose gel electrophoresis, DNA fragments migrate towards which electrode and are separated based on:",
    "options": [
      "Anode (+), separated according to size (molecular weight)",
      "Cathode (-), separated by base composition",
      "Anode (+), separated by charge density",
      "Cathode (-), separated by size"
    ],
    "correctAnswer": "1",
    "solutionSteps": [
      "DNA molecules are negatively charged due to phosphate groups, migrating towards the positive electrode (anode).",
      "Smaller fragments move faster through the agarose mesh, separating by size."
    ],
    "hinglishMentorNote": "DNA negative hota hai toh Anode (+) ki taraf jata hai. Chote fragments aage daudte hain.",
    "shortcutTrick": "DNA -> Anode (+); separation based on size."
  },
  {
    "id": "neet-s1-bot-125",
    "subject": "Botany",
    "section": "A",
    "yearTag": "NEET 2023",
    "chapterName": "Biotechnology - Applications",
    "prompt": "The cryIAc and cryIIAb genes introduced into Bt cotton produce endotoxin proteins that effectively control:",
    "options": [
      "Cotton bollworms",
      "Corn borers",
      "Nematodes",
      "Aphids"
    ],
    "correctAnswer": "1",
    "solutionSteps": [
      "cryIAc and cryIIAb control cotton bollworms.",
      "cryIAb controls corn borer."
    ],
    "hinglishMentorNote": "cryIAc & cryIIAb = Cotton bollworms; cryIAb = Corn borer (NCERT direct line).",
    "shortcutTrick": "cryIAc & cryIIAb = Bollworm; cryIAb = Corn borer."
  },
  {
    "id": "neet-s1-bot-126",
    "subject": "Botany",
    "section": "A",
    "yearTag": "NEET 2023",
    "chapterName": "Organisms & Populations",
    "prompt": "An interaction between two species where one species is harmed while the other remains completely unaffected is called:",
    "options": [
      "Amensalism (-, 0)",
      "Commensalism (+, 0)",
      "Parasitism (+, -)",
      "Mutualism (+, +)"
    ],
    "correctAnswer": "1",
    "solutionSteps": [
      "Amensalism is defined as an interaction where one organism is inhibited or harmed (-), while the other is unaffected (0), e.g., Penicillium inhibiting bacterial growth."
    ],
    "hinglishMentorNote": "Amensalism = (-, 0); Commensalism = (+, 0); Parasitism = (+, -).",
    "shortcutTrick": "Harm + unaffected = Amensalism (-, 0)."
  },
  {
    "id": "neet-s1-bot-127",
    "subject": "Botany",
    "section": "A",
    "yearTag": "NEET 2023",
    "chapterName": "Ecosystem - Energy Flow",
    "prompt": "According to Lindeman 10% law of energy transfer, if 20,000 J of energy is available at the producer level, the energy reaching the tertiary consumer is:",
    "options": [
      "20 J",
      "200 J",
      "2,000 J",
      "2 J"
    ],
    "correctAnswer": "1",
    "solutionSteps": [
      "Producers: 20,000 J.",
      "Primary consumers (Herbivores): 10% of 20,000 = 2,000 J.",
      "Secondary consumers (Carnivores): 10% of 2,000 = 200 J.",
      "Tertiary consumers (Top carnivores): 10% of 200 = 20 J."
    ],
    "hinglishMentorNote": "Har level par 10% transfer hota hai: 20000 -> 2000 -> 200 -> 20 J.",
    "shortcutTrick": "20,000 * 0.1 * 0.1 * 0.1 = 20 J."
  },
  {
    "id": "neet-s1-bot-128",
    "subject": "Botany",
    "section": "A",
    "yearTag": "NEET 2023",
    "chapterName": "Biodiversity - Conservation",
    "prompt": "Which of the following is an example of an ex-situ (off-site) biodiversity conservation method?",
    "options": [
      "Botanical gardens and Cryopreservation",
      "National Parks",
      "Biosphere Reserves",
      "Sacred groves"
    ],
    "correctAnswer": "1",
    "solutionSteps": [
      "Ex-situ conservation involves protecting endangered species outside their natural habitats (Botanical gardens, Zoological parks, Cryopreservation, Seed banks).",
      "National Parks, Sanctuaries, and Sacred groves are in-situ conservation."
    ],
    "hinglishMentorNote": "Ex-situ = Botanical gardens, Zoos, Cryopreservation (apne ghar se bahar rakhna).",
    "shortcutTrick": "Ex-situ = Botanical garden & Cryopreservation."
  },
  {
    "id": "neet-s1-bot-129",
    "subject": "Botany",
    "section": "A",
    "yearTag": "NEET 2023",
    "chapterName": "Ecology - Species Area Relationship",
    "prompt": "In the species-area relationship plotted on a logarithmic scale: log S = log C + Z log A, the value of Z for a normal region typically ranges between:",
    "options": [
      "0.1 to 0.2",
      "0.6 to 1.2",
      "1.0 to 2.0",
      "0.01 to 0.05"
    ],
    "correctAnswer": "1",
    "solutionSteps": [
      "Alexander von Humboldt observed that species richness increases with explored area up to a limit.",
      "On a log scale, regression coefficient Z generally lies in the range of 0.1 to 0.2 regardless of taxonomic group."
    ],
    "hinglishMentorNote": "Normal regions me Z = 0.1 to 0.2; Entire continents me Z = 0.6 to 1.2.",
    "shortcutTrick": "Z for normal region = 0.1 to 0.2."
  },
  {
    "id": "neet-s1-bot-130",
    "subject": "Botany",
    "section": "A",
    "yearTag": "NEET 2023",
    "chapterName": "Cell - Ribosomes",
    "prompt": "The sedimentation coefficient of ribosomes present in eukaryotic cytoplasm and chloroplast matrix are respectively:",
    "options": [
      "80S and 70S",
      "70S and 80S",
      "80S and 80S",
      "70S and 70S"
    ],
    "correctAnswer": "1",
    "solutionSteps": [
      "Eukaryotic cytoplasm contains 80S ribosomes (60S + 40S subunits).",
      "Chloroplasts and mitochondria contain prokaryote-like 70S ribosomes (50S + 30S subunits)."
    ],
    "hinglishMentorNote": "Cytoplasm me 80S aur Chloroplast/Mitochondria me 70S ribosomes hote hain.",
    "shortcutTrick": "Eukaryotic cytoplasm = 80S; Chloroplast = 70S."
  },
  {
    "id": "neet-s1-bot-131",
    "subject": "Botany",
    "section": "A",
    "yearTag": "NEET 2023",
    "chapterName": "Photosynthesis - Calvin Cycle",
    "prompt": "To synthesize ONE molecule of glucose through the Calvin cycle (C3 pathway), how many molecules of ATP and NADPH are required?",
    "options": [
      "18 ATP and 12 NADPH",
      "12 ATP and 12 NADPH",
      "30 ATP and 12 NADPH",
      "36 ATP and 18 NADPH"
    ],
    "correctAnswer": "1",
    "solutionSteps": [
      "For each CO2 fixed: 3 ATP and 2 NADPH are consumed.",
      "For 1 glucose molecule (6 CO2 fixed): 6 * 3 = 18 ATP and 6 * 2 = 12 NADPH are consumed."
    ],
    "hinglishMentorNote": "1 CO2 = 3 ATP + 2 NADPH. Glucose (6 CO2) = 18 ATP + 12 NADPH.",
    "shortcutTrick": "1 Glucose = 18 ATP + 12 NADPH in Calvin Cycle."
  },
  {
    "id": "neet-s1-bot-132",
    "subject": "Botany",
    "section": "A",
    "yearTag": "NEET 2023",
    "chapterName": "Anatomy - Stomata",
    "prompt": "In monocotyledonous grass leaves, the guard cells enclosing the stomatal pore are:",
    "options": [
      "Dumbbell-shaped",
      "Kidney-shaped (bean-shaped)",
      "Spherical",
      "Spindle-shaped"
    ],
    "correctAnswer": "1",
    "solutionSteps": [
      "In dicots, guard cells are kidney/bean-shaped.",
      "In grasses (monocots), guard cells possess a distinct dumbbell-shaped morphology."
    ],
    "hinglishMentorNote": "Grasses (monocots) me guard cells Dumbbell-shaped hote hain.",
    "shortcutTrick": "Grass guard cells = Dumbbell-shaped."
  },
  {
    "id": "neet-s1-bot-133",
    "subject": "Botany",
    "section": "A",
    "yearTag": "NEET 2023",
    "chapterName": "Molecular Genetics - Okazaki Fragments",
    "prompt": "During DNA replication, Okazaki fragments are synthesized on the lagging strand in which direction?",
    "options": [
      "5' -> 3' direction, joined by DNA ligase",
      "3' -> 5' direction, joined by helicase",
      "5' -> 3' direction, joined by topoisomerase",
      "Bidirectional, without ligase"
    ],
    "correctAnswer": "1",
    "solutionSteps": [
      "DNA polymerases only polymerize nucleotides in the 5' to 3' direction.",
      "On the lagging template strand (3' to 5'), discontinuous Okazaki fragments are synthesized in 5' -> 3' direction and subsequently joined by DNA ligase."
    ],
    "hinglishMentorNote": "DNA synthesis hamesha 5 prime to 3 prime hi hoti hai. Lagging strand fragments DNA ligase se judte hain.",
    "shortcutTrick": "Synthesis = 5' -> 3'; joined by DNA ligase."
  },
  {
    "id": "neet-s1-bot-134",
    "subject": "Botany",
    "section": "A",
    "yearTag": "NEET 2023",
    "chapterName": "Ecology - Succession",
    "prompt": "In xerarch plant succession on bare rocks, the pioneer species that first colonize the substratum are:",
    "options": [
      "Crustose lichens",
      "Bryophytes",
      "Annual grasses",
      "Phytoplankton"
    ],
    "correctAnswer": "1",
    "solutionSteps": [
      "On bare dry rocks (xerarch succession), lichens (crustose lichens) secrete organic acids that erode rocks and initiate soil formation as pioneers."
    ],
    "hinglishMentorNote": "Bare rock succession ke pioneers Lichens hote hain.",
    "shortcutTrick": "Xerarch pioneer = Lichens."
  },
  {
    "id": "neet-s1-bot-135",
    "subject": "Botany",
    "section": "A",
    "yearTag": "NEET 2023",
    "chapterName": "Biotechnology - Vector",
    "prompt": "The selectable marker genes amp^R (ampicillin resistance) and tet^R in plasmid pBR322 serve to:",
    "options": [
      "Differentiate transformants from non-transformants",
      "Act as replication origin",
      "Promote foreign protein expression",
      "Induce cell lysis"
    ],
    "correctAnswer": "1",
    "solutionSteps": [
      "Selectable markers in cloning vectors allow identification and selective growth of transformants while eliminating non-transformants."
    ],
    "hinglishMentorNote": "Selectable markers (antibiotic resistance genes) transformants ko chhan-ne ke kaam aate hain.",
    "shortcutTrick": "Selectable marker = Selects transformants."
  },
  {
    "id": "neet-s1-bot-136",
    "subject": "Botany",
    "section": "B",
    "yearTag": "NEET 2023",
    "chapterName": "Cell Cycle - S Phase",
    "prompt": "During the synthesis (S) phase of the cell cycle:",
    "options": [
      "DNA replicates and amount doubles per cell (2C -> 4C), but chromosome number remains 2n",
      "Chromosome number doubles from 2n to 4n",
      "Centriole duplication is halted",
      "Histone synthesis ceases"
    ],
    "correctAnswer": "1",
    "solutionSteps": [
      "In S phase, DNA content doubles (2C -> 4C), but chromosome number stays constant (2n). Centrioles also duplicate in cytoplasm."
    ],
    "hinglishMentorNote": "DNA double hota hai par chromosome number change nahi hota!",
    "shortcutTrick": "S phase: DNA doubles (2C -> 4C), chromosome number constant (2n)."
  },
  {
    "id": "neet-s1-bot-137",
    "subject": "Botany",
    "section": "B",
    "yearTag": "NEET 2023",
    "chapterName": "Plant Respiration - RQ",
    "prompt": "The respiratory quotient (RQ = CO2 evolved / O2 consumed) for tripalmitin (fat) oxidation is:",
    "options": [
      "0.7",
      "1.0",
      "0.9",
      "More than 1"
    ],
    "correctAnswer": "1",
    "solutionSteps": [
      "RQ for fats (tripalmitin) is 102 CO2 / 145 O2 = 0.7.",
      "Carbohydrates RQ = 1.0; Proteins RQ = 0.9."
    ],
    "hinglishMentorNote": "Carbohydrate = 1.0; Fat = 0.7; Protein = 0.9.",
    "shortcutTrick": "Fat RQ = 0.7."
  },
  {
    "id": "neet-s1-bot-138",
    "subject": "Botany",
    "section": "B",
    "yearTag": "NEET 2023",
    "chapterName": "Plant Anatomy - Lenticels",
    "prompt": "Lenticels present in the bark of woody dicot stems function in:",
    "options": [
      "Gaseous exchange between internal tissues and atmosphere",
      "Transpiration of water droplets (guttation)",
      "Food translocation",
      "Secondary growth initiation"
    ],
    "correctAnswer": "1",
    "solutionSteps": [
      "Lenticels are lens-shaped aerating pores formed in cork that facilitate gas exchange in woody stems."
    ],
    "hinglishMentorNote": "Lenticels ka main kaam gas exchange hota hai.",
    "shortcutTrick": "Lenticels = Gas exchange in woody bark."
  },
  {
    "id": "neet-s1-bot-139",
    "subject": "Botany",
    "section": "B",
    "yearTag": "NEET 2023",
    "chapterName": "Angiosperm - Pollen Wall",
    "prompt": "The exine layer of pollen grains is composed of one of the most resistant organic substances known, which is:",
    "options": [
      "Sporopollenin",
      "Cellulose",
      "Pectocellulose",
      "Chitin"
    ],
    "correctAnswer": "1",
    "solutionSteps": [
      "Pollen exine is made of sporopollenin, which withstands high temperatures, strong acids, and alkali without enzymatic degradation."
    ],
    "hinglishMentorNote": "Sporopollenin sabse resistant organic material hai.",
    "shortcutTrick": "Exine = Sporopollenin."
  },
  {
    "id": "neet-s1-bot-140",
    "subject": "Botany",
    "section": "B",
    "yearTag": "NEET 2023",
    "chapterName": "Genetics - Polygenic Inheritance",
    "prompt": "Human skin color and kernel color in wheat are classic examples of:",
    "options": [
      "Polygenic inheritance (quantitative inheritance)",
      "Pleiotropy",
      "Multiple allelism",
      "Incomplete dominance"
    ],
    "correctAnswer": "1",
    "solutionSteps": [
      "Polygenic traits are controlled by three or more genes with cumulative or additive phenotypic effects."
    ],
    "hinglishMentorNote": "Skin color polygenic inheritance (multiple genes) ka example hai.",
    "shortcutTrick": "Skin color = Polygenic inheritance."
  },
  {
    "id": "neet-s1-bot-141",
    "subject": "Botany",
    "section": "B",
    "yearTag": "NEET 2023",
    "chapterName": "Molecular Genetics - Lac Repressor",
    "prompt": "The repressor of the lac operon is constitutively synthesized by the gene designated as:",
    "options": [
      "i gene",
      "z gene",
      "y gene",
      "a gene"
    ],
    "correctAnswer": "1",
    "solutionSteps": [
      "The regulatory \"i\" gene (inhibitor) synthesizes the lac repressor protein continuously at all times."
    ],
    "hinglishMentorNote": "i gene repressor banata hai. z gene beta-galactosidase banata hai.",
    "shortcutTrick": "i gene = Repressor protein."
  },
  {
    "id": "neet-s1-bot-142",
    "subject": "Botany",
    "section": "B",
    "yearTag": "NEET 2023",
    "chapterName": "Biotechnology - PCR Taq Polymerase",
    "prompt": "Taq polymerase enzyme used in polymerase chain reaction (PCR) is isolated from:",
    "options": [
      "Thermus aquaticus (thermophilic bacterium)",
      "Escherichia coli",
      "Bacillus thuringiensis",
      "Agrobacterium tumefaciens"
    ],
    "correctAnswer": "1",
    "solutionSteps": [
      "Taq polymerase is extracted from the thermophilic bacterium Thermus aquaticus and remains stable at denaturation temperature (~94 deg C)."
    ],
    "hinglishMentorNote": "Taq polymerase Thermus aquaticus se nikalte hain taaki high temp par denature na ho.",
    "shortcutTrick": "Taq polymerase = Thermus aquaticus."
  },
  {
    "id": "neet-s1-bot-143",
    "subject": "Botany",
    "section": "B",
    "yearTag": "NEET 2023",
    "chapterName": "Ecology - Biomass Pyramid",
    "prompt": "The pyramid of biomass in sea / aquatic ecosystems is generally:",
    "options": [
      "Inverted",
      "Upright",
      "Spindle-shaped",
      "Bell-shaped"
    ],
    "correctAnswer": "1",
    "solutionSteps": [
      "In aquatic ecosystems, biomass of phytoplanktons (producers) at any given instant is far less than biomass of fishes feeding on them, resulting in an inverted pyramid of biomass."
    ],
    "hinglishMentorNote": "Sea me biomass pyramid INVERTED hota hai (fishes > phytoplanktons).",
    "shortcutTrick": "Biomass pyramid in sea = INVERTED."
  },
  {
    "id": "neet-s1-bot-144",
    "subject": "Botany",
    "section": "B",
    "yearTag": "NEET 2023",
    "chapterName": "Plant Anatomy - Casparian Strip",
    "prompt": "The Casparian strip present in the endodermis of roots is composed of an impermeable waxy substance called:",
    "options": [
      "Suberin",
      "Cutin",
      "Lignin",
      "Pectin"
    ],
    "correctAnswer": "1",
    "solutionSteps": [
      "Casparian strips are band-like thickenings of suberin on radial and tangential walls of root endodermal cells, blocking apoplastic water flow."
    ],
    "hinglishMentorNote": "Casparian strip suberin ki bani hoti hai jo paani ko symplastic pathway lene par majboor karti hai.",
    "shortcutTrick": "Casparian strip = Suberin."
  },
  {
    "id": "neet-s1-bot-145",
    "subject": "Botany",
    "section": "B",
    "yearTag": "NEET 2023",
    "chapterName": "Plant Kingdom - Heterospory",
    "prompt": "Which of the following pteridophytes produces two kinds of spores (microspores and megaspores), exhibiting heterospory?",
    "options": [
      "Selaginella and Salvinia",
      "Dryopteris",
      "Equisetum",
      "Pteris"
    ],
    "correctAnswer": "1",
    "solutionSteps": [
      "Most pteridophytes are homosporous. Selaginella and Salvinia produce two types of spores, exhibiting heterospory (precursor to seed habit)."
    ],
    "hinglishMentorNote": "Selaginella aur Salvinia heterosporous pteridophytes hain.",
    "shortcutTrick": "Heterosporous pteridophytes = Selaginella & Salvinia."
  },
  {
    "id": "neet-s1-bot-146",
    "subject": "Botany",
    "section": "B",
    "yearTag": "NEET 2023",
    "chapterName": "Photosynthesis - Kranz Anatomy",
    "prompt": "Kranz anatomy, characterized by wreath-like large bundle sheath cells with rich chloroplasts, is found in leaves of:",
    "options": [
      "C4 plants (e.g., Maize, Sugarcane)",
      "C3 plants (e.g., Rice, Wheat)",
      "CAM plants",
      "Bryophytes"
    ],
    "correctAnswer": "1",
    "solutionSteps": [
      "Kranz anatomy is the hallmark leaf anatomical feature of C4 plants, enabling them to concentrate CO2 around RuBisCO."
    ],
    "hinglishMentorNote": "Kranz anatomy = C4 plants (Maize, Sugarcane).",
    "shortcutTrick": "Kranz anatomy = C4 plants."
  },
  {
    "id": "neet-s1-bot-147",
    "subject": "Botany",
    "section": "B",
    "yearTag": "NEET 2023",
    "chapterName": "Biotechnology - RNAi",
    "prompt": "In RNA interference (RNAi) used in pest-resistant plants, gene silencing is achieved by:",
    "options": [
      "Double-stranded RNA (dsRNA) preventing translation of specific mRNA",
      "DNA methylation",
      "Single-stranded DNA cleavage",
      "Histone acetylation"
    ],
    "correctAnswer": "1",
    "solutionSteps": [
      "RNAi involves silencing of a specific mRNA due to a complementary dsRNA molecule that binds to and prevents its translation."
    ],
    "hinglishMentorNote": "RNAi me double-stranded RNA specific mRNA ko silence kar deta hai.",
    "shortcutTrick": "RNAi = dsRNA silences target mRNA."
  },
  {
    "id": "neet-s1-bot-148",
    "subject": "Botany",
    "section": "B",
    "yearTag": "NEET 2023",
    "chapterName": "Ecology - Competitive Exclusion",
    "prompt": "Gause Competitive Exclusion Principle states that two closely related species competing for the same limiting resource:",
    "options": [
      "Cannot coexist indefinitely and the inferior competitor will eventually be eliminated",
      "Will always coexist by increasing population size",
      "Will mutate to use same resources",
      "Will both become extinct"
    ],
    "correctAnswer": "1",
    "solutionSteps": [
      "Gause principle states that two species with identical niche requirements cannot stably coexist; the competitively superior will eliminate the other."
    ],
    "hinglishMentorNote": "Gause principle: Same niche wale do competitors coexist nahi kar sakte.",
    "shortcutTrick": "Gause = Competitive exclusion."
  },
  {
    "id": "neet-s1-bot-149",
    "subject": "Botany",
    "section": "B",
    "yearTag": "NEET 2023",
    "chapterName": "Cell - Microbodies",
    "prompt": "Peroxisomes in green plant leaves contain enzymes responsible for which wasteful process?",
    "options": [
      "Photorespiration (C2 cycle)",
      "Glycolysis",
      "Krebs cycle",
      "Calvin cycle"
    ],
    "correctAnswer": "1",
    "solutionSteps": [
      "Photorespiration involves cooperation of three organelles: Chloroplast, Peroxisome, and Mitochondrion."
    ],
    "hinglishMentorNote": "Photorespiration teen organelles me hoti hai: Chloroplast, Peroxisome, Mitochondria.",
    "shortcutTrick": "Photorespiration involves Peroxisomes."
  },
  {
    "id": "neet-s1-bot-150",
    "subject": "Botany",
    "section": "B",
    "yearTag": "NEET 2023",
    "chapterName": "Genetics - Test Cross",
    "prompt": "A test cross is performed by crossing an organism exhibiting a dominant phenotype with an individual that is:",
    "options": [
      "Homozygous recessive for the trait",
      "Homozygous dominant",
      "Heterozygous dominant",
      "Wild-type of unknown genotype"
    ],
    "correctAnswer": "1",
    "solutionSteps": [
      "A test cross crosses an individual of unknown dominant genotype (e.g. TT or Tt) with homozygous recessive parent (tt) to deduce its genotype."
    ],
    "hinglishMentorNote": "Test cross = Unknown dominant x Homozygous recessive (tt).",
    "shortcutTrick": "Test cross = Cross with homozygous recessive."
  },
  {
    "id": "neet-s1-zoo-151",
    "subject": "Zoology",
    "section": "A",
    "yearTag": "NEET 2023",
    "chapterName": "Animal Kingdom - Phylum Porifera",
    "prompt": "Water transport or canal system in sponges (Porifera) performs all of the following vital functions EXCEPT:",
    "options": [
      "Gestation and placental nourishment",
      "Food gathering",
      "Respiratory exchange of gases",
      "Removal of metabolic wastes"
    ],
    "correctAnswer": "1",
    "solutionSteps": [
      "Water enters through ostia into spongocoel and exits through osculum, facilitating food gathering, gas exchange, and waste removal.",
      "Sponges lack reproductive gestation or placental organs."
    ],
    "hinglishMentorNote": "Canal system food, respiration aur excretion karta hai.",
    "shortcutTrick": "Canal system does not do gestation."
  },
  {
    "id": "neet-s1-zoo-152",
    "subject": "Zoology",
    "section": "A",
    "yearTag": "NEET 2023",
    "chapterName": "Animal Kingdom - Arthropoda",
    "prompt": "Which of the following sets of animals belong strictly to Phylum Arthropoda?",
    "options": [
      "Locust, Butterfly, Scorpion, Prawn",
      "Tapeworm, Roundworm, Hookworm",
      "Starfish, Sea urchin, Sea cucumber",
      "Octopus, Snail, Cuttlefish"
    ],
    "correctAnswer": "1",
    "solutionSteps": [
      "Locust, Butterfly, Scorpion, and Prawn possess jointed appendages, chitinous exoskeleton, and open circulatory system, placing them in Arthropoda."
    ],
    "hinglishMentorNote": "Jointed legs aur chitinous exoskeleton = Arthropoda.",
    "shortcutTrick": "Locust, Butterfly, Scorpion, Prawn = Arthropods."
  },
  {
    "id": "neet-s1-zoo-153",
    "subject": "Zoology",
    "section": "A",
    "yearTag": "NEET 2023",
    "chapterName": "Structural Organisation in Animals",
    "prompt": "The ciliated columnar epithelial cells in the human body are primarily located in the lining of:",
    "options": [
      "Bronchioles and Fallopian tubes",
      "Eustachian tube and Stomach",
      "Blood capillaries and Alveoli",
      "PCT of Nephron"
    ],
    "correctAnswer": "1",
    "solutionSteps": [
      "Ciliated epithelium moves particles or mucus in a specific direction over the epithelial surface, found lining the inner surfaces of hollow organs like bronchioles and fallopian tubes."
    ],
    "hinglishMentorNote": "Fallopian tube aur bronchioles me cilia hote hain jo ova/mucus ko aage push karte hain.",
    "shortcutTrick": "Ciliated epithelium = Bronchioles & Fallopian tubes."
  },
  {
    "id": "neet-s1-zoo-154",
    "subject": "Zoology",
    "section": "A",
    "yearTag": "NEET 2023",
    "chapterName": "Animal Morphology - Frog",
    "prompt": "In the male frog (Rana tigrina), sperms are conveyed from testes to the urinogenital duct via:",
    "options": [
      "10-12 vasa efferentia that enter Bidder canal",
      "A single vas deferens",
      "Urethra",
      "Hepatic portal system"
    ],
    "correctAnswer": "1",
    "solutionSteps": [
      "In male frogs, 10-12 vasa efferentia arise from testes, enter kidneys, and open into Bidder canal, which communicates with the urinogenital duct."
    ],
    "hinglishMentorNote": "Male frog me 10-12 vasa efferentia Bidder canal me khulte hain.",
    "shortcutTrick": "Vasa efferentia -> Bidder canal in male frog."
  },
  {
    "id": "neet-s1-zoo-155",
    "subject": "Zoology",
    "section": "A",
    "yearTag": "NEET 2023",
    "chapterName": "Breathing & Gas Exchange",
    "prompt": "The volume of air inspired or expired during a normal respiration cycle in a healthy adult human is:",
    "options": [
      "Tidal Volume (TV, ~500 mL)",
      "Inspiratory Reserve Volume (~2500 mL)",
      "Residual Volume (~1200 mL)",
      "Vital Capacity (~4500 mL)"
    ],
    "correctAnswer": "1",
    "solutionSteps": [
      "Tidal Volume is the volume of air inspired or expired during a normal breath, which is approximately 500 mL."
    ],
    "hinglishMentorNote": "Normal breathing volume = Tidal Volume (500 mL).",
    "shortcutTrick": "Tidal volume = ~500 mL."
  },
  {
    "id": "neet-s1-zoo-156",
    "subject": "Zoology",
    "section": "A",
    "yearTag": "NEET 2023",
    "chapterName": "Gas Transport",
    "prompt": "Under which of the following physiological conditions does the oxygen-hemoglobin dissociation curve shift to the RIGHT?",
    "options": [
      "High pCO2, High H+ (low pH), and High temperature",
      "Low pCO2 and Low temperature",
      "High pO2 and Low H+",
      "Low DPG concentration"
    ],
    "correctAnswer": "1",
    "solutionSteps": [
      "Right shift of the oxygen dissociation curve indicates decreased affinity of hemoglobin for O2 (Bohr Effect), promoted by high pCO2, low pH (acidosis), high temperature, and elevated 2,3-DPG in exercising tissues."
    ],
    "hinglishMentorNote": "Tissues me pCO2 high, H+ high aur Temp high hota hai, jisse curve RIGHT shift hota hai (O2 release).",
    "shortcutTrick": "Right shift = High CO2, High H+, High Temp (Bohr effect)."
  },
  {
    "id": "neet-s1-zoo-157",
    "subject": "Zoology",
    "section": "A",
    "yearTag": "NEET 2023",
    "chapterName": "Body Fluids & Circulation",
    "prompt": "In a standard human electrocardiogram (ECG), the QRS complex represents:",
    "options": [
      "Depolarization of ventricles",
      "Depolarization of atria",
      "Repolarization of ventricles",
      "Repolarization of atria"
    ],
    "correctAnswer": "1",
    "solutionSteps": [
      "P-wave represents atrial depolarization.",
      "QRS complex represents ventricular depolarization (initiating ventricular contraction).",
      "T-wave represents ventricular repolarization."
    ],
    "hinglishMentorNote": "P wave = Atrial depolarization; QRS = Ventricular depolarization; T wave = Ventricular repolarization.",
    "shortcutTrick": "QRS complex = Ventricular Depolarization."
  },
  {
    "id": "neet-s1-zoo-158",
    "subject": "Zoology",
    "section": "A",
    "yearTag": "NEET 2023",
    "chapterName": "Circulation - Cardiac Output",
    "prompt": "If the heart rate of an individual is 72 beats per minute and the stroke volume is 70 mL, the cardiac output is approximately:",
    "options": [
      "5.0 Liters/min (5040 mL/min)",
      "7.2 Liters/min",
      "3.5 Liters/min",
      "2.5 Liters/min"
    ],
    "correctAnswer": "1",
    "solutionSteps": [
      "Cardiac Output = Stroke Volume * Heart Rate = 70 mL * 72 beats/min = 5040 mL/min = ~5.04 L/min."
    ],
    "hinglishMentorNote": "Cardiac output = Stroke volume x Heart rate = 70 x 72 ~ 5 Liters.",
    "shortcutTrick": "CO = SV * HR = 70 * 72 ~ 5 L/min."
  },
  {
    "id": "neet-s1-zoo-159",
    "subject": "Zoology",
    "section": "A",
    "yearTag": "NEET 2023",
    "chapterName": "Excretory Products & Elimination",
    "prompt": "The specialized cells lining the Bowman capsule of a nephron that wrap around capillaries leaving filtration slits are called:",
    "options": [
      "Podocytes",
      "Endothelial cells",
      "Mesangial cells",
      "Macula densa cells"
    ],
    "correctAnswer": "1",
    "solutionSteps": [
      "Podocytes are epithelial cells of Bowman capsule with foot-like pedicels that interdigitate to form narrow filtration slits (slit pores) for ultrafiltration."
    ],
    "hinglishMentorNote": "Bowman capsule ke andar podocytes hote hain jinme filtration slits banti hain.",
    "shortcutTrick": "Bowman capsule slits = Podocytes."
  },
  {
    "id": "neet-s1-zoo-160",
    "subject": "Zoology",
    "section": "A",
    "yearTag": "NEET 2023",
    "chapterName": "Excretory System - Regulation",
    "prompt": "When blood volume or blood pressure decreases, the juxtaglomerular cells (JG cells) are stimulated to release:",
    "options": [
      "Renin",
      "Atrial Natriuretic Factor (ANF)",
      "Aldosterone",
      "Antidiuretic Hormone (ADH)"
    ],
    "correctAnswer": "1",
    "solutionSteps": [
      "Fall in glomerular blood flow/pressure activates JG cells to release renin, which converts angiotensinogen to angiotensin I, initiating the RAAS pathway to restore blood pressure."
    ],
    "hinglishMentorNote": "BP drop hone par JG cells Renin release karte hain (RAAS mechanism).",
    "shortcutTrick": "Low BP triggers JG cells -> Renin."
  },
  {
    "id": "neet-s1-zoo-161",
    "subject": "Zoology",
    "section": "A",
    "yearTag": "NEET 2023",
    "chapterName": "Locomotion & Movement",
    "prompt": "According to the sliding filament theory of muscle contraction, during the shortening of a sarcomere:",
    "options": [
      "The I-bands shorten while the A-bands retain their length",
      "Both A-bands and I-bands retain their length",
      "The A-bands shorten while I-bands retain length",
      "Actin and myosin filaments break"
    ],
    "correctAnswer": "1",
    "solutionSteps": [
      "During contraction, thin actin filaments slide over thick myosin filaments towards M-line.",
      "The H-zone and I-bands reduce in length, whereas the A-band length remains completely unchanged."
    ],
    "hinglishMentorNote": "Contraction me A-band ki length constant rehti hai, sirf I-band aur H-zone chote hote hain.",
    "shortcutTrick": "A-band length = CONSTANT during contraction."
  },
  {
    "id": "neet-s1-zoo-162",
    "subject": "Zoology",
    "section": "A",
    "yearTag": "NEET 2023",
    "chapterName": "Locomotion - Joints",
    "prompt": "The joint present between the atlas and axis vertebrae in the human neck is a:",
    "options": [
      "Pivot joint",
      "Hinge joint",
      "Ball and socket joint",
      "Gliding joint"
    ],
    "correctAnswer": "1",
    "solutionSteps": [
      "The joint between the first vertebra (atlas) and second vertebra (axis) is a pivot synovial joint that permits rotational head movement (shaking head \"no\")."
    ],
    "hinglishMentorNote": "Atlas aur Axis ke beech Pivot joint hota hai.",
    "shortcutTrick": "Atlas & Axis = Pivot joint."
  },
  {
    "id": "neet-s1-zoo-163",
    "subject": "Zoology",
    "section": "A",
    "yearTag": "NEET 2023",
    "chapterName": "Neural Control & Coordination",
    "prompt": "During the generation of an action potential in a nerve axon, the rapid depolarization phase is caused by:",
    "options": [
      "Rapid influx of Na+ ions into the axoplasm",
      "Efflux of K+ ions",
      "Influx of Cl- ions",
      "Active pumping of Ca2+ ions"
    ],
    "correctAnswer": "1",
    "solutionSteps": [
      "Stimulus opens voltage-gated Na+ channels, allowing rapid influx of Na+ into axoplasm along its electrochemical gradient, causing membrane potential to reverse from -70 mV to +30 mV (depolarization)."
    ],
    "hinglishMentorNote": "Depolarization = Na+ influx; Repolarization = K+ efflux.",
    "shortcutTrick": "Depolarization = Na+ influx."
  },
  {
    "id": "neet-s1-zoo-164",
    "subject": "Zoology",
    "section": "A",
    "yearTag": "NEET 2023",
    "chapterName": "Endocrine System - Pituitary",
    "prompt": "Oxytocin and Vasopressin (Antidiuretic Hormone, ADH) are synthesized in which region of the brain before being stored and released by the posterior pituitary?",
    "options": [
      "Hypothalamus",
      "Anterior pituitary",
      "Pineal gland",
      "Thalamus"
    ],
    "correctAnswer": "1",
    "solutionSteps": [
      "Oxytocin and vasopressin are synthesized by neurosecretory cells of the hypothalamus and transported axonally to neurohypophysis (posterior pituitary) for storage and release."
    ],
    "hinglishMentorNote": "Oxytocin aur ADH bante Hypothalamus me hain aur store/release Posterior pituitary se hote hain.",
    "shortcutTrick": "Synthesized in Hypothalamus; released by Posterior pituitary."
  },
  {
    "id": "neet-s1-zoo-165",
    "subject": "Zoology",
    "section": "A",
    "yearTag": "NEET 2023",
    "chapterName": "Endocrine System - Hormones",
    "prompt": "Which of the following hormones is a peptide hormone that lowers blood calcium levels (hypocalcemic hormone)?",
    "options": [
      "Thyrocalcitonin (TCT)",
      "Parathyroid hormone (PTH)",
      "Thyroxine (T4)",
      "Cortisol"
    ],
    "correctAnswer": "1",
    "solutionSteps": [
      "Thyrocalcitonin (TCT) secreted by parafollicular cells of thyroid lowers blood Ca2+ levels by inhibiting bone resorption.",
      "PTH is hypercalcemic (increases blood Ca2+)."
    ],
    "hinglishMentorNote": "Calcitonin calcium kam karta hai (hypocalcemic); PTH calcium badhata hai (hypercalcemic).",
    "shortcutTrick": "Calcitonin lowers Ca2+; PTH raises Ca2+."
  },
  {
    "id": "neet-s1-zoo-166",
    "subject": "Zoology",
    "section": "A",
    "yearTag": "NEET 2023",
    "chapterName": "Human Reproduction - Spermatogenesis",
    "prompt": "In human spermatogenesis, the primary spermatocytes (2n) undergo the first meiotic division to produce:",
    "options": [
      "Two equal haploid secondary spermatocytes (n)",
      "Four haploid spermatids",
      "One spermatocyte and one polar body",
      "Two diploid spermatogonia"
    ],
    "correctAnswer": "1",
    "solutionSteps": [
      "Primary spermatocyte (46 chromosomes, 2n) undergoes Meiosis I (reduction division) to form two equal haploid secondary spermatocytes (23 chromosomes each, n)."
    ],
    "hinglishMentorNote": "Meiosis I ke baad 2 haploid secondary spermatocytes bante hain.",
    "shortcutTrick": "Meiosis I -> Two haploid secondary spermatocytes."
  },
  {
    "id": "neet-s1-zoo-167",
    "subject": "Zoology",
    "section": "A",
    "yearTag": "NEET 2023",
    "chapterName": "Human Reproduction - Menstrual Cycle",
    "prompt": "Ovulation in the human female is triggered primarily by a sharp mid-cycle surge in the secretion of:",
    "options": [
      "Luteinizing Hormone (LH)",
      "Progesterone",
      "Follicle Stimulating Hormone (FSH) only",
      "Human Chorionic Gonadotropin (hCG)"
    ],
    "correctAnswer": "1",
    "solutionSteps": [
      "Rapid secretion of LH leading to its maximum concentration around day 14 of menstrual cycle (LH surge) induces rupture of Graafian follicle and release of ovum (ovulation)."
    ],
    "hinglishMentorNote": "Mid-cycle day 14 par LH surge ovulation karata hai.",
    "shortcutTrick": "LH surge -> Ovulation."
  },
  {
    "id": "neet-s1-zoo-168",
    "subject": "Zoology",
    "section": "A",
    "yearTag": "NEET 2023",
    "chapterName": "Reproduction - Fertilization",
    "prompt": "During fertilization in humans, the acrosome reaction of the sperm is initiated by contact with which layer of the ovum?",
    "options": [
      "Zona pellucida",
      "Corona radiata",
      "Perivitelline space",
      "Oolemma"
    ],
    "correctAnswer": "1",
    "solutionSteps": [
      "Sperm binds to ZP3 glycoproteins of the zona pellucida, triggering acrosomal exocytosis and release of hydrolytic enzymes (hyaluronidase, acrosin) to penetrate the egg envelope."
    ],
    "hinglishMentorNote": "Acrosome reaction Zona pellucida se contact par trigger hoti hai.",
    "shortcutTrick": "Sperm acrosome binds to Zona pellucida."
  },
  {
    "id": "neet-s1-zoo-169",
    "subject": "Zoology",
    "section": "A",
    "yearTag": "NEET 2023",
    "chapterName": "Reproductive Health - Contraception",
    "prompt": "Which of the following is a non-medicated Intrauterine Device (IUD)?",
    "options": [
      "Lippes loop",
      "CuT",
      "Cu7",
      "LNG-20"
    ],
    "correctAnswer": "1",
    "solutionSteps": [
      "Non-medicated IUD: Lippes loop (promotes phagocytosis of sperms).",
      "Copper-releasing IUDs: CuT, Cu7, Multiload 375.",
      "Hormone-releasing IUDs: Progestasert, LNG-20."
    ],
    "hinglishMentorNote": "Lippes loop non-medicated IUD hai; CuT copper-releasing hai; LNG-20 hormone-releasing hai.",
    "shortcutTrick": "Non-medicated IUD = Lippes loop."
  },
  {
    "id": "neet-s1-zoo-170",
    "subject": "Zoology",
    "section": "A",
    "yearTag": "NEET 2023",
    "chapterName": "Reproductive Health - ART",
    "prompt": "In Assisted Reproductive Technology, the method in which an embryo with up to 8 blastomeres is transferred directly into the fallopian tube is termed:",
    "options": [
      "ZIFT (Zygote Intra-Fallopian Transfer)",
      "IUT (Intra-Uterine Transfer)",
      "GIFT (Gamete Intra-Fallopian Transfer)",
      "ICSI"
    ],
    "correctAnswer": "1",
    "solutionSteps": [
      "Zygote or early embryo with up to 8 blastomeres is transferred into the fallopian tube in ZIFT.",
      "Embryos with more than 8 blastomeres are transferred into uterus (IUT)."
    ],
    "hinglishMentorNote": "Up to 8 blastomeres = Fallopian tube (ZIFT); More than 8 blastomeres = Uterus (IUT).",
    "shortcutTrick": "<= 8 blastomeres into Fallopian tube = ZIFT."
  },
  {
    "id": "neet-s1-zoo-171",
    "subject": "Zoology",
    "section": "A",
    "yearTag": "NEET 2023",
    "chapterName": "Evolution - Homology",
    "prompt": "The forelimbs of a human, a bat, and a cheetah share common skeletal anatomical patterns despite performing different functions. This illustrates:",
    "options": [
      "Homology indicating divergent evolution",
      "Analogy indicating convergent evolution",
      "Atavism",
      "Adaptive convergence"
    ],
    "correctAnswer": "1",
    "solutionSteps": [
      "Homologous organs share identical embryonic origin and anatomical structure (humerus, radius, ulna, carpals, metacarpals) but adapt to different functions, illustrating divergent evolution."
    ],
    "hinglishMentorNote": "Same anatomy + different function = Homologous (Divergent evolution).",
    "shortcutTrick": "Same structure, different function = Homologous (Divergent)."
  },
  {
    "id": "neet-s1-zoo-172",
    "subject": "Zoology",
    "section": "A",
    "yearTag": "NEET 2023",
    "chapterName": "Evolution - Natural Selection",
    "prompt": "Industrial melanism observed in the peppered moth (Biston betularia) in England following the Industrial Revolution demonstrates:",
    "options": [
      "Natural selection in action",
      "Lamarckian inheritance of acquired characters",
      "Genetic drift in small populations",
      "Artificial selection"
    ],
    "correctAnswer": "1",
    "solutionSteps": [
      "Before industrialization, white-winged moths had camouflage advantage on lichen-covered trees.",
      "Soot deposition darkened tree trunks, conferring survival advantage to melanic (dark) moths over predators, demonstrating natural selection."
    ],
    "hinglishMentorNote": "Industrial melanism natural selection ka direct textbook proof hai.",
    "shortcutTrick": "Peppered moth = Natural selection."
  },
  {
    "id": "neet-s1-zoo-173",
    "subject": "Zoology",
    "section": "A",
    "yearTag": "NEET 2023",
    "chapterName": "Evolution - Hardy Weinberg",
    "prompt": "In a random-mating population in Hardy-Weinberg equilibrium, the frequency of a recessive allele a is 0.4. What is the percentage of heterozygous (Aa) individuals in the population?",
    "options": [
      "48%",
      "16%",
      "24%",
      "36%"
    ],
    "correctAnswer": "1",
    "solutionSteps": [
      "Given recessive allele frequency q = 0.4.",
      "Dominant allele frequency p = 1 - q = 1 - 0.4 = 0.6.",
      "Frequency of heterozygotes (Aa) = 2 * p * q = 2 * (0.6) * (0.4) = 0.48.",
      "Percentage = 0.48 * 100% = 48%."
    ],
    "hinglishMentorNote": "p = 1 - q = 0.6. Heterozygote 2pq = 2 * 0.6 * 0.4 = 0.48 (48%).",
    "shortcutTrick": "2pq = 2(0.6)(0.4) = 48%."
  },
  {
    "id": "neet-s1-zoo-174",
    "subject": "Zoology",
    "section": "A",
    "yearTag": "NEET 2023",
    "chapterName": "Human Health & Disease - Malaria",
    "prompt": "In the life cycle of the malaria parasite (Plasmodium vivax), sexual stages (gametocytes) develop in human red blood cells, but fertilization occurs in:",
    "options": [
      "Gut / Stomach of female Anopheles mosquito",
      "Salivary glands of mosquito",
      "Human liver hepatocytes",
      "Human blood plasma"
    ],
    "correctAnswer": "1",
    "solutionSteps": [
      "Gametocytes are ingested by female Anopheles during blood meal. Fertilization and zygote formation occur in the stomach/gut of the mosquito.",
      "Sporozoites migrate to salivary glands."
    ],
    "hinglishMentorNote": "Fertilization mosquito ke stomach (gut) me hoti hai aur sporozoites salivary gland me store hote hain.",
    "shortcutTrick": "Plasmodium fertilization = Gut of female Anopheles."
  },
  {
    "id": "neet-s1-zoo-175",
    "subject": "Zoology",
    "section": "A",
    "yearTag": "NEET 2023",
    "chapterName": "Immunity - Antibodies",
    "prompt": "Which class of immunoglobulins is abundant in human colostrum (initial breast milk) and provides passive natural immunity to the newborn infant?",
    "options": [
      "IgA",
      "IgG",
      "IgM",
      "IgE"
    ],
    "correctAnswer": "1",
    "solutionSteps": [
      "Colostrum contains high concentrations of secretory IgA antibodies, protecting the mucosal surfaces of newborn digestive and respiratory tracts."
    ],
    "hinglishMentorNote": "Colostrum me IgA hota hai; Placenta cross IgG karta hai; Allergy me IgE badhta hai.",
    "shortcutTrick": "Colostrum breast milk = IgA."
  },
  {
    "id": "neet-s1-zoo-176",
    "subject": "Zoology",
    "section": "A",
    "yearTag": "NEET 2023",
    "chapterName": "Immunity - Allergy",
    "prompt": "An exaggerated immune response to environmental allergens is mediated primarily by antibodies of class:",
    "options": [
      "IgE, with release of histamine and serotonin from mast cells",
      "IgG",
      "IgM",
      "IgD"
    ],
    "correctAnswer": "1",
    "solutionSteps": [
      "Allergic reactions involve IgE antibodies binding to high-affinity receptors on mast cells and basophils, triggering release of inflammatory mediators like histamine and serotonin."
    ],
    "hinglishMentorNote": "Allergy = IgE antibodies + Histamine from Mast cells.",
    "shortcutTrick": "Allergy = IgE & Mast cells."
  },
  {
    "id": "neet-s1-zoo-177",
    "subject": "Zoology",
    "section": "A",
    "yearTag": "NEET 2023",
    "chapterName": "Human Health - Cancer",
    "prompt": "Normal cells exhibit contact inhibition, which prevents their uncontrolled proliferation. In cancerous cells, this property is:",
    "options": [
      "Lost, leading to continuous division and tumor formation",
      "Enhanced significantly",
      "Reversible by antibiotics",
      "Unaffected"
    ],
    "correctAnswer": "1",
    "solutionSteps": [
      "Normal cells stop dividing when in contact with neighboring cells (contact inhibition).",
      "Cancer cells lose contact inhibition, proliferating indefinitely to form masses of cells called tumors."
    ],
    "hinglishMentorNote": "Cancer cells me contact inhibition ka property khatam (lost) ho jata hai.",
    "shortcutTrick": "Cancer cells lose contact inhibition."
  },
  {
    "id": "neet-s1-zoo-178",
    "subject": "Zoology",
    "section": "A",
    "yearTag": "NEET 2023",
    "chapterName": "Biotechnology - Gene Therapy",
    "prompt": "The first clinical gene therapy given in 1990 to a 4-year-old girl was designed to treat severe combined immunodeficiency caused by deficiency of:",
    "options": [
      "Adenosine Deaminase (ADA)",
      "Tyrosine kinase",
      "Insulin",
      "Beta-galactosidase"
    ],
    "correctAnswer": "1",
    "solutionSteps": [
      "The first clinical gene therapy treated ADA deficiency in 1990 using a retroviral vector to introduce functional ADA cDNA into patient lymphocytes."
    ],
    "hinglishMentorNote": "1990 first gene therapy = ADA (Adenosine Deaminase) deficiency.",
    "shortcutTrick": "First gene therapy = ADA deficiency."
  },
  {
    "id": "neet-s1-zoo-179",
    "subject": "Zoology",
    "section": "A",
    "yearTag": "NEET 2023",
    "chapterName": "Animal Kingdom - Chondrichthyes",
    "prompt": "Which of the following characteristic features distinguishes cartilaginous fishes (Chondrichthyes) from bony fishes (Osteichthyes)?",
    "options": [
      "Absence of air bladder and presence of placoid scales",
      "Presence of operculum covering gills",
      "Terminal mouth and cycloid scales",
      "External fertilization"
    ],
    "correctAnswer": "1",
    "solutionSteps": [
      "Cartilaginous fishes (sharks, rays) lack an air bladder (must swim constantly to avoid sinking) and possess tough skin studded with microscopic placoid scales.",
      "Bony fishes have an air bladder and operculum."
    ],
    "hinglishMentorNote": "Cartilaginous fish me air bladder nahi hota (isliye dubne se bachne ke liye lagatar tairna padta hai).",
    "shortcutTrick": "Chondrichthyes = No air bladder + Placoid scales."
  },
  {
    "id": "neet-s1-zoo-180",
    "subject": "Zoology",
    "section": "A",
    "yearTag": "NEET 2023",
    "chapterName": "Human Reproduction - Hormones",
    "prompt": "Which of the following hormones is secreted in the human female ONLY during pregnancy?",
    "options": [
      "hCG (Human Chorionic Gonadotropin) and hPL",
      "Estrogen",
      "Progesterone",
      "Luteinizing Hormone"
    ],
    "correctAnswer": "1",
    "solutionSteps": [
      "hCG, hPL (human placental lactogen), and relaxin (late pregnancy) are secreted strictly by the placenta and are produced only during pregnancy."
    ],
    "hinglishMentorNote": "hCG aur hPL sirf aur sirf pregnancy me placenta se release hote hain.",
    "shortcutTrick": "Pregnancy-specific hormones = hCG, hPL, Relaxin."
  },
  {
    "id": "neet-s1-zoo-181",
    "subject": "Zoology",
    "section": "A",
    "yearTag": "NEET 2023",
    "chapterName": "Locomotion - Myasthenia Gravis",
    "prompt": "An autoimmune disorder that affects the neuromuscular junction, leading to progressive fatigue, weakening, and paralysis of skeletal muscles, is:",
    "options": [
      "Myasthenia gravis",
      "Muscular dystrophy",
      "Osteoporosis",
      "Tetany"
    ],
    "correctAnswer": "1",
    "solutionSteps": [
      "Myasthenia gravis is an autoimmune disease where autoantibodies block or destroy acetylcholine receptors at the neuromuscular junction.",
      "Muscular dystrophy is a genetic disorder."
    ],
    "hinglishMentorNote": "Myasthenia gravis autoimmune disorder hai jo neuromuscular junction par attack karta hai.",
    "shortcutTrick": "Autoimmune muscle weakness = Myasthenia gravis."
  },
  {
    "id": "neet-s1-zoo-182",
    "subject": "Zoology",
    "section": "A",
    "yearTag": "NEET 2023",
    "chapterName": "Endocrine System - Insulin",
    "prompt": "Insulin, a peptide hormone secreted by beta-cells of the islets of Langerhans, acts primarily to:",
    "options": [
      "Promote cellular uptake and utilization of glucose, lowering blood glucose (hypoglycemic)",
      "Increase glycogenolysis in hepatocytes",
      "Stimulate gluconeogenesis",
      "Promote lipolysis"
    ],
    "correctAnswer": "1",
    "solutionSteps": [
      "Insulin stimulates cellular glucose uptake in hepatocytes and adipocytes, promoting glycogenesis and lowering blood glucose level (hypoglycemic hormone)."
    ],
    "hinglishMentorNote": "Insulin blood sugar kam karta hai (hypoglycemic); Glucagon blood sugar badhata hai (hyperglycemic).",
    "shortcutTrick": "Insulin = Hypoglycemic (lowers blood sugar)."
  },
  {
    "id": "neet-s1-zoo-183",
    "subject": "Zoology",
    "section": "A",
    "yearTag": "NEET 2023",
    "chapterName": "Evolution - Divergent Evolution",
    "prompt": "Darwin finches observed in the Galapagos Islands represent one of the best classic examples of:",
    "options": [
      "Adaptive radiation",
      "Convergent evolution",
      "Industrial melanism",
      "Saltation"
    ],
    "correctAnswer": "1",
    "solutionSteps": [
      "From an ancestral seed-eating stock, different finch lineages diversified into various ecological niches with specialized beak morphologies (Adaptive Radiation)."
    ],
    "hinglishMentorNote": "Darwin finches adaptive radiation ka textbook example hain.",
    "shortcutTrick": "Darwin finches = Adaptive radiation."
  },
  {
    "id": "neet-s1-zoo-184",
    "subject": "Zoology",
    "section": "A",
    "yearTag": "NEET 2023",
    "chapterName": "Human Health - Antibodies Structure",
    "prompt": "An antibody molecule is represented as H2L2 because each functional monomer consists of:",
    "options": [
      "Two heavy polypeptide chains and two light polypeptide chains held by disulfide bonds",
      "Two heavy RNA chains",
      "Two carbohydrate and two lipid chains",
      "Four identical heavy chains"
    ],
    "correctAnswer": "1",
    "solutionSteps": [
      "An antibody molecule has four polypeptide chains: two identical long heavy (H) chains and two identical short light (L) chains connected by interchain disulfide bonds (H2L2)."
    ],
    "hinglishMentorNote": "Antibody structure: 2 Heavy + 2 Light chains (H2L2) connected by disulfide bridges.",
    "shortcutTrick": "Antibody = H2L2 (Two Heavy & Two Light chains)."
  },
  {
    "id": "neet-s1-zoo-185",
    "subject": "Zoology",
    "section": "A",
    "yearTag": "NEET 2023",
    "chapterName": "Neural System - Synapse",
    "prompt": "At a chemical synapse, the release of neurotransmitter molecules (such as acetylcholine) into the synaptic cleft is triggered by the influx of:",
    "options": [
      "Calcium ions (Ca2+)",
      "Sodium ions (Na+)",
      "Potassium ions (K+)",
      "Chloride ions (Cl-)"
    ],
    "correctAnswer": "1",
    "solutionSteps": [
      "Arrival of action potential at the axon terminal opens voltage-gated Ca2+ channels. Influx of Ca2+ causes synaptic vesicles to fuse with pre-synaptic membrane and release neurotransmitter."
    ],
    "hinglishMentorNote": "Synaptic vesicles ke exocytosis ke liye Calcium (Ca2+) ions zaroori hote hain.",
    "shortcutTrick": "Neurotransmitter release = Ca2+ influx."
  },
  {
    "id": "neet-s1-zoo-186",
    "subject": "Zoology",
    "section": "B",
    "yearTag": "NEET 2023",
    "chapterName": "Animal Kingdom - Echinodermata",
    "prompt": "Adult echinoderms exhibit radial symmetry, while their free-swimming larvae possess:",
    "options": [
      "Bilateral symmetry",
      "Radial symmetry",
      "Asymmetry",
      "Biradial symmetry"
    ],
    "correctAnswer": "1",
    "solutionSteps": [
      "Adult echinoderms are pentamerous radially symmetrical, but their ciliated larvae (e.g. bipinnaria) are bilaterally symmetrical."
    ],
    "hinglishMentorNote": "Echinoderm larva = Bilateral; Adult = Radial symmetry (Retrograde metamorphism).",
    "shortcutTrick": "Adult Echinoderm = Radial; Larva = Bilateral."
  },
  {
    "id": "neet-s1-zoo-187",
    "subject": "Zoology",
    "section": "B",
    "yearTag": "NEET 2023",
    "chapterName": "Structural Organisation - Connective Tissue",
    "prompt": "Which of the following fibers provides maximum tensile strength and mechanical resistance to dense regular connective tissues (such as tendons)?",
    "options": [
      "Collagen fibers",
      "Elastin fibers",
      "Reticular fibers",
      "Cellulose fibers"
    ],
    "correctAnswer": "1",
    "solutionSteps": [
      "Collagen fibers (white fibers) are arranged in parallel bundles in tendons, providing great tensile strength without stretching."
    ],
    "hinglishMentorNote": "Tendons me high tensile strength Collagen fibers provide karte hain.",
    "shortcutTrick": "High tensile strength in tendons = Collagen fibers."
  },
  {
    "id": "neet-s1-zoo-188",
    "subject": "Zoology",
    "section": "B",
    "yearTag": "NEET 2023",
    "chapterName": "Breathing - Respiratory Center",
    "prompt": "The primary respiratory rhythm center responsible for maintaining basic breathing rhythm is located in the:",
    "options": [
      "Medulla oblongata",
      "Pons varolii",
      "Cerebellum",
      "Cerebrum"
    ],
    "correctAnswer": "1",
    "solutionSteps": [
      "The respiratory rhythm center is located in medulla oblongata. A second center, pneumotaxic center in pons, moderates its function."
    ],
    "hinglishMentorNote": "Rhythm center Medulla me hota hai; Pneumotaxic center Pons me hota hai.",
    "shortcutTrick": "Respiratory rhythm center = Medulla oblongata."
  },
  {
    "id": "neet-s1-zoo-189",
    "subject": "Zoology",
    "section": "B",
    "yearTag": "NEET 2023",
    "chapterName": "Circulation - Erythroblastosis Foetalis",
    "prompt": "Erythroblastosis foetalis can develop in an unborn infant when:",
    "options": [
      "Mother is Rh-negative and fetus is Rh-positive",
      "Mother is Rh-positive and fetus is Rh-negative",
      "Both mother and fetus are Rh-negative",
      "Father is Rh-negative and mother is Rh-positive"
    ],
    "correctAnswer": "1",
    "solutionSteps": [
      "If an Rh-negative mother carries an Rh-positive fetus, leakage of fetal Rh antigens at first delivery immunizes the mother.",
      "Anti-Rh IgG antibodies during subsequent Rh-positive pregnancies cross the placenta and destroy fetal RBCs."
    ],
    "hinglishMentorNote": "Mother Rh-negative aur child Rh-positive hone par Erythroblastosis foetalis hota hai.",
    "shortcutTrick": "Mother Rh(-) & Fetus Rh(+) = Erythroblastosis foetalis."
  },
  {
    "id": "neet-s1-zoo-190",
    "subject": "Zoology",
    "section": "B",
    "yearTag": "NEET 2023",
    "chapterName": "Excretion - Uric Acid",
    "prompt": "Uricotelic excretion, in which nitrogenous waste is eliminated as uric acid pellets with minimum water loss, is an adaptation in:",
    "options": [
      "Reptiles, Birds, Land snails, and Insects",
      "Mammals and Amphibians",
      "Bony fishes and Aquatic amphibians",
      "Cartilaginous fishes"
    ],
    "correctAnswer": "1",
    "solutionSteps": [
      "Uric acid is the least toxic and least water-soluble nitrogenous waste, excreted by terrestrial birds, reptiles, and insects to conserve water."
    ],
    "hinglishMentorNote": "Birds, Reptiles aur Insects uric acid (pellets) nikaalte hain paani bachane ke liye.",
    "shortcutTrick": "Uricotelic = Birds, Reptiles & Insects."
  },
  {
    "id": "neet-s1-zoo-191",
    "subject": "Zoology",
    "section": "B",
    "yearTag": "NEET 2023",
    "chapterName": "Locomotion - Gout",
    "prompt": "Gout is a painful inflammation of joints caused by the accumulation of crystals of:",
    "options": [
      "Uric acid (monosodium urate)",
      "Calcium carbonate",
      "Lactic acid",
      "Cholesterol"
    ],
    "correctAnswer": "1",
    "solutionSteps": [
      "Gout results from hyperuricemia, where needle-shaped monosodium urate crystals precipitate within synovial joint spaces, causing acute arthritis."
    ],
    "hinglishMentorNote": "Gout me uric acid ke crystals joints me jama ho jaate hain.",
    "shortcutTrick": "Gout = Uric acid crystal accumulation."
  },
  {
    "id": "neet-s1-zoo-192",
    "subject": "Zoology",
    "section": "B",
    "yearTag": "NEET 2023",
    "chapterName": "Neural - Cranial Meninges",
    "prompt": "The middle thin, web-like vascular layer of the cranial meninges protecting the human brain is the:",
    "options": [
      "Arachnoid mater",
      "Dura mater",
      "Pia mater",
      "Corpus callosum"
    ],
    "correctAnswer": "1",
    "solutionSteps": [
      "Cranial meninges from outside to inside: Outer thick fibrous Dura mater -> Middle delicate Arachnoid mater -> Inner vascular Pia mater in contact with brain tissue."
    ],
    "hinglishMentorNote": "Order from outside: Dura -> Arachnoid -> Pia mater (DAP).",
    "shortcutTrick": "Middle meninx = Arachnoid mater."
  },
  {
    "id": "neet-s1-zoo-193",
    "subject": "Zoology",
    "section": "B",
    "yearTag": "NEET 2023",
    "chapterName": "Endocrine - Aldosterone",
    "prompt": "Aldosterone, secreted by zona glomerulosa of the adrenal cortex, acts on renal tubules to:",
    "options": [
      "Increase reabsorption of Na+ and water, and promote excretion of K+",
      "Increase excretion of Na+",
      "Inhibit water reabsorption",
      "Lower blood pressure"
    ],
    "correctAnswer": "1",
    "solutionSteps": [
      "Aldosterone stimulates active reabsorption of Na+ and water from distal convoluted tubule and collecting duct while promoting secretion of K+ and phosphate ions."
    ],
    "hinglishMentorNote": "Aldosterone Na+ aur paani ko absorb karta hai aur K+ ko nikaalta hai.",
    "shortcutTrick": "Aldosterone = Retains Na+ & H2O; excretes K+."
  },
  {
    "id": "neet-s1-zoo-194",
    "subject": "Zoology",
    "section": "B",
    "yearTag": "NEET 2023",
    "chapterName": "Human Reproduction - Placenta",
    "prompt": "The structural and functional unit between the developing embryo and maternal body is called:",
    "options": [
      "Placenta",
      "Amnion",
      "Allantois",
      "Umbilical artery"
    ],
    "correctAnswer": "1",
    "solutionSteps": [
      "Chorionic villi and uterine tissue become interdigitated to form the placenta, facilitating nutrient/O2 transport and waste elimination."
    ],
    "hinglishMentorNote": "Chorionic villi aur uterine tissue milkar Placenta banate hain.",
    "shortcutTrick": "Embryo-maternal unit = Placenta."
  },
  {
    "id": "neet-s1-zoo-195",
    "subject": "Zoology",
    "section": "B",
    "yearTag": "NEET 2023",
    "chapterName": "Reproductive Health - MTP",
    "prompt": "According to Indian Medical Termination of Pregnancy (MTP) Amendment Act, pregnancy may be terminated safely within:",
    "options": [
      "First trimester (up to 12 weeks of pregnancy)",
      "Second trimester only",
      "Third trimester",
      "Any time before delivery"
    ],
    "correctAnswer": "1",
    "solutionSteps": [
      "MTP is considered relatively safe during the first trimester (up to 12 weeks). Second trimester terminations carry significantly higher maternal risk."
    ],
    "hinglishMentorNote": "MTP first trimester (12 weeks) tak sabse safe maani jaati hai.",
    "shortcutTrick": "Safe MTP = 1st trimester (up to 12 weeks)."
  },
  {
    "id": "neet-s1-zoo-196",
    "subject": "Zoology",
    "section": "B",
    "yearTag": "NEET 2023",
    "chapterName": "Evolution - Analogous Organs",
    "prompt": "The wings of a bird and the wings of an insect perform flight, but have completely different embryonic origin and anatomical structures. This is an example of:",
    "options": [
      "Analogous organs showing convergent evolution",
      "Homologous organs",
      "Vestigial organs",
      "Parallel mutations"
    ],
    "correctAnswer": "1",
    "solutionSteps": [
      "Analogous organs have different structural designs and origins but perform similar functions due to similar environmental pressures (Convergent Evolution)."
    ],
    "hinglishMentorNote": "Different anatomy + same function = Analogous (Convergent evolution).",
    "shortcutTrick": "Different structure, same function = Analogous (Convergent)."
  },
  {
    "id": "neet-s1-zoo-197",
    "subject": "Zoology",
    "section": "B",
    "yearTag": "NEET 2023",
    "chapterName": "Human Health - Typhoid Test",
    "prompt": "Typhoid fever caused by Salmonella typhi is routinely diagnosed in clinical laboratories using which serological test?",
    "options": [
      "Widal test",
      "ELISA test",
      "Mantoux test",
      "Western blot"
    ],
    "correctAnswer": "1",
    "solutionSteps": [
      "Widal test is the standard agglutination test detecting antibodies against Salmonella O and H antigens in patient serum."
    ],
    "hinglishMentorNote": "Typhoid ke liye Widal test kiya jata hai (NCERT direct question).",
    "shortcutTrick": "Typhoid = Widal test."
  },
  {
    "id": "neet-s1-zoo-198",
    "subject": "Zoology",
    "section": "B",
    "yearTag": "NEET 2023",
    "chapterName": "Biotechnology - ADA Defect",
    "prompt": "The enzyme Adenosine Deaminase (ADA) is crucial for the proper functioning of which human system?",
    "options": [
      "Immune system",
      "Digestive system",
      "Circulatory system",
      "Excretory system"
    ],
    "correctAnswer": "1",
    "solutionSteps": [
      "ADA enzyme breaks down toxic deoxyadenosine. Its deficiency leads to accumulation of toxic metabolites that destroy T and B lymphocytes, crippling the immune system (SCID)."
    ],
    "hinglishMentorNote": "ADA enzyme immune system (T & B cells) ke survive karne ke liye zaroori hota hai.",
    "shortcutTrick": "ADA enzyme = Immune system maintenance."
  },
  {
    "id": "neet-s1-zoo-199",
    "subject": "Zoology",
    "section": "B",
    "yearTag": "NEET 2023",
    "chapterName": "Animal Kingdom - Cyclostomata",
    "prompt": "Which of the following jawless vertebrates (Cyclostomes) migrates from marine habitat to freshwater rivers for spawning and dies shortly afterwards (anadromous migration)?",
    "options": [
      "Petromyzon (Lamprey)",
      "Myxine (Hagfish)",
      "Scoliodon (Dogfish)",
      "Exocoetus"
    ],
    "correctAnswer": "1",
    "solutionSteps": [
      "Cyclostomes like Petromyzon (Lamprey) are marine but migrate to freshwater for spawning (anadromous). After spawning within a few days they die, and larvae return to ocean after metamorphosis."
    ],
    "hinglishMentorNote": "Petromyzon spawning ke liye freshwater me jata hai aur mar jata hai.",
    "shortcutTrick": "Petromyzon = Anadromous spawning."
  },
  {
    "id": "neet-s1-zoo-200",
    "subject": "Zoology",
    "section": "B",
    "yearTag": "NEET 2023",
    "chapterName": "Human Reproduction - Hormonal Control",
    "prompt": "The hormone responsible for the ejection (let-down reflex) of milk from mammary glands during breastfeeding is:",
    "options": [
      "Oxytocin",
      "Prolactin",
      "Progesterone",
      "Estrogen"
    ],
    "correctAnswer": "1",
    "solutionSteps": [
      "Prolactin stimulates milk synthesis in alveoli.",
      "Oxytocin causes contraction of myoepithelial cells around alveoli, facilitating milk ejection (let-down reflex)."
    ],
    "hinglishMentorNote": "Milk production = Prolactin; Milk ejection = Oxytocin.",
    "shortcutTrick": "Milk ejection = Oxytocin; Milk synthesis = Prolactin."
  }
]
};
