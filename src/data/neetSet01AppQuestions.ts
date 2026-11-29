import { Question } from '../types';

export const NEET_SET_01_APP_QUESTIONS: Question[] = 
[
  {
    "id": "neet-s1-phy-1",
    "track": "NEET",
    "subject": "Physics",
    "chapterId": "neet-set01-1",
    "chapterName": "Units & Measurements",
    "ncertRef": "NCERT 2026-27 (Units & Measurements)",
    "yearTag": "NEET 2023",
    "format": "MCQ",
    "difficulty": "Easy",
    "prompt": "The dimensions of (u0 * e0)^(-1/2) are identical to the dimensions of which physical quantity?",
    "options": [
      "Velocity",
      "Acceleration",
      "Force",
      "Energy"
    ],
    "correctIndex": 0,
    "solutionSteps": [
      "From Maxwell electromagnetic wave equations, speed of light c = 1 / sqrt(u0 * e0).",
      "Therefore, (u0 * e0)^(-1/2) is c, which has dimensions [L T^-1].",
      "This matches the physical dimensions of velocity."
    ],
    "hinglishMentorNote": "EM waves ka basic formula c = 1/sqrt(u0 e0) direct standard question hai, ise yaad rakhna. Isliye Option (A) bilkul sahi answer hai.",
    "shortcutTrick": "Standard relation: (u0 e0)^(-1/2) = c (Velocity)."
  },
  {
    "id": "neet-s1-phy-2",
    "track": "NEET",
    "subject": "Physics",
    "chapterId": "neet-set01-2",
    "chapterName": "Kinematics in 1D",
    "ncertRef": "NCERT 2026-27 (Kinematics in 1D)",
    "yearTag": "NEET 2022",
    "format": "MCQ",
    "difficulty": "Moderate",
    "prompt": "A particle starts from rest with uniform acceleration a. The ratio of displacement traveled by it in the 5th second to that in 5 seconds is:",
    "options": [
      "9 : 25",
      "1 : 5",
      "5 : 9",
      "25 : 9"
    ],
    "correctIndex": 0,
    "solutionSteps": [
      "Displacement in nth second: Sn = u + (1/2) a (2n - 1). For u = 0, S5 = (1/2) a (2*5 - 1) = (9/2) a.",
      "Total displacement in 5 seconds: S = u t + (1/2) a t^2 = (1/2) a (5^2) = (25/2) a.",
      "Ratio S5 / S = ((9/2) a) / ((25/2) a) = 9 / 25."
    ],
    "hinglishMentorNote": "Bache aksar \"5th second\" aur \"5 seconds\" ke beech confuse ho jaate hain. S_nth vs S_total ka formula alag hota hai. Isliye Option (A) bilkul sahi answer hai.",
    "shortcutTrick": "Ratio = (2n - 1) / n^2. For n = 5: (10 - 1) / 25 = 9/25."
  },
  {
    "id": "neet-s1-phy-3",
    "track": "NEET",
    "subject": "Physics",
    "chapterId": "neet-set01-3",
    "chapterName": "Motion in a Plane",
    "ncertRef": "NCERT 2026-27 (Motion in a Plane)",
    "yearTag": "NEET 2021",
    "format": "MCQ",
    "difficulty": "Tough",
    "prompt": "A projectile is thrown at an angle of 30 deg with horizontal with initial speed 20 m/s. What is its speed at the highest point of its trajectory? (g = 10 m/s^2)",
    "options": [
      "10 * sqrt(3) m/s",
      "10 m/s",
      "20 m/s",
      "Zero"
    ],
    "correctIndex": 0,
    "solutionSteps": [
      "At the top of the trajectory, vertical component of velocity vy = 0.",
      "Horizontal component remains constant throughout: vx = u cos(theta) = 20 * cos(30 deg).",
      "vx = 20 * (sqrt(3) / 2) = 10 * sqrt(3) m/s."
    ],
    "hinglishMentorNote": "Highest point par total velocity zero nahi hoti, horizontal velocity u*cos(theta) bachti hai. Isliye Option (A) bilkul sahi answer hai.",
    "shortcutTrick": "Top speed = u * cos(theta) = 20 * cos(30 deg) = 10 * sqrt(3) m/s."
  },
  {
    "id": "neet-s1-phy-4",
    "track": "NEET",
    "subject": "Physics",
    "chapterId": "neet-set01-4",
    "chapterName": "Laws of Motion",
    "ncertRef": "NCERT 2026-27 (Laws of Motion)",
    "yearTag": "NEET 2024",
    "format": "MCQ",
    "difficulty": "Easy",
    "prompt": "A body of mass 60 kg is in an elevator moving downwards with an acceleration of 2 m/s^2. The apparent weight of the body is (take g = 10 m/s^2):",
    "options": [
      "480 N",
      "600 N",
      "720 N",
      "120 N"
    ],
    "correctIndex": 0,
    "solutionSteps": [
      "When the elevator accelerates downwards, effective acceleration due to gravity is g_eff = g - a.",
      "Apparent weight W_app = m (g - a) = 60 * (10 - 2) = 60 * 8 = 480 N."
    ],
    "hinglishMentorNote": "Elevator downward accelerate kare toh apparent weight ghata hai (g - a), upward accelerate kare toh badhta hai (g + a). Isliye Option (A) bilkul sahi answer hai.",
    "shortcutTrick": "Downward acceleration => N = m(g - a) = 60(8) = 480 N."
  },
  {
    "id": "neet-s1-phy-5",
    "track": "NEET",
    "subject": "Physics",
    "chapterId": "neet-set01-5",
    "chapterName": "Work, Energy & Power",
    "ncertRef": "NCERT 2026-27 (Work, Energy & Power)",
    "yearTag": "NEET 2020",
    "format": "MCQ",
    "difficulty": "Moderate",
    "prompt": "A body of mass 2 kg falls from a height of 20 m and penetrates 0.4 m into sand before coming to rest. The average resistive force exerted by the sand is (g = 10 m/s^2):",
    "options": [
      "1020 N",
      "1000 N",
      "500 N",
      "980 N"
    ],
    "correctIndex": 0,
    "solutionSteps": [
      "Total vertical distance fallen by mass: H = h + d = 20 + 0.4 = 20.4 m.",
      "Loss in gravitational potential energy = m * g * (h + d) = 2 * 10 * 20.4 = 408 J.",
      "Work done against average resistive force F_avg: W = F_avg * d = F_avg * 0.4.",
      "Equating: F_avg * 0.4 = 408 => F_avg = 408 / 0.4 = 1020 N."
    ],
    "hinglishMentorNote": "Sand ke andar ka penetration distance d bhi potential energy loss me count hota hai: m*g*(h + d)! Isliye Option (A) bilkul sahi answer hai.",
    "shortcutTrick": "F = m*g*(h + d) / d = 20*(20.4)/0.4 = 1020 N."
  },
  {
    "id": "neet-s1-phy-6",
    "track": "NEET",
    "subject": "Physics",
    "chapterId": "neet-set01-6",
    "chapterName": "Rotational Motion",
    "ncertRef": "NCERT 2026-27 (Rotational Motion)",
    "yearTag": "NEET 2023",
    "format": "MCQ",
    "difficulty": "Tough",
    "prompt": "A solid cylinder of mass M and radius R rolls without slipping down an inclined plane of inclination theta. The acceleration of the cylinder down the incline is:",
    "options": [
      "(2/3) g sin(theta)",
      "(1/2) g sin(theta)",
      "(3/4) g sin(theta)",
      "g sin(theta)"
    ],
    "correctIndex": 0,
    "solutionSteps": [
      "Acceleration of a rolling body: a = g sin(theta) / (1 + I / (M R^2)).",
      "For a solid cylinder, moment of inertia I = (1/2) M R^2, so I / (M R^2) = 1/2.",
      "a = g sin(theta) / (1 + 1/2) = g sin(theta) / (3/2) = (2/3) g sin(theta)."
    ],
    "hinglishMentorNote": "Rolling acceleration formula: a = g sin(theta) / (1 + k^2/R^2). Solid cylinder ke liye k^2/R^2 = 1/2. Isliye Option (A) bilkul sahi answer hai.",
    "shortcutTrick": "a = g sin(theta) / (1 + 0.5) = (2/3) g sin(theta)."
  },
  {
    "id": "neet-s1-phy-7",
    "track": "NEET",
    "subject": "Physics",
    "chapterId": "neet-set01-7",
    "chapterName": "Gravitation",
    "ncertRef": "NCERT 2026-27 (Gravitation)",
    "yearTag": "NEET 2022",
    "format": "MCQ",
    "difficulty": "Easy",
    "prompt": "The value of acceleration due to gravity at a height h above Earth surface becomes g/9. If R is Earth radius, the height h is:",
    "options": [
      "2 R",
      "R",
      "3 R",
      "R / 2"
    ],
    "correctIndex": 0,
    "solutionSteps": [
      "Acceleration at height h: gh = g * [R / (R + h)]^2.",
      "Given gh = g / 9 => [R / (R + h)]^2 = 1/9.",
      "Taking square root: R / (R + h) = 1/3 => R + h = 3R => h = 2R."
    ],
    "hinglishMentorNote": "Height ke liye square formula lagta hai. Agar g/n^2 ho toh h = (n - 1)R. Isliye Option (A) bilkul sahi answer hai.",
    "shortcutTrick": "gh = g / 3^2 => R + h = 3R => h = 2R."
  },
  {
    "id": "neet-s1-phy-8",
    "track": "NEET",
    "subject": "Physics",
    "chapterId": "neet-set01-8",
    "chapterName": "Mechanical Properties of Solids",
    "ncertRef": "NCERT 2026-27 (Mechanical Properties of Solids)",
    "yearTag": "NEET 2021",
    "format": "MCQ",
    "difficulty": "Moderate",
    "prompt": "The stress-strain curves for materials A and B are plotted. Material A has a much steeper initial slope and a much larger plastic deformation region before fracture than B. We can conclude that material A is:",
    "options": [
      "More ductile and stronger than B",
      "More brittle and weaker than B",
      "Less elastic than B",
      "A perfect elastomer"
    ],
    "correctIndex": 0,
    "solutionSteps": [
      "Steeper initial linear slope indicates a higher Young modulus (stronger and stiffer).",
      "A large plastic deformation region between elastic limit and breaking point defines a ductile material.",
      "Material B with very short plastic deformation would be brittle."
    ],
    "hinglishMentorNote": "NCERT Elasticity chapter ka direct graph concept: large plastic region = ductile, short plastic region = brittle. Isliye Option (A) bilkul sahi answer hai.",
    "shortcutTrick": "Large plastic zone = ductile; high slope = high Young modulus."
  },
  {
    "id": "neet-s1-phy-9",
    "track": "NEET",
    "subject": "Physics",
    "chapterId": "neet-set01-9",
    "chapterName": "Mechanical Properties of Fluids",
    "ncertRef": "NCERT 2026-27 (Mechanical Properties of Fluids)",
    "yearTag": "NEET 2023",
    "format": "MCQ",
    "difficulty": "Tough",
    "prompt": "Water rises to a height h in a capillary tube of radius r. If the tube is replaced by another capillary tube of radius r/2, the new height to which water rises will be:",
    "options": [
      "2 h",
      "h / 2",
      "4 h",
      "h"
    ],
    "correctIndex": 0,
    "solutionSteps": [
      "Ascent formula for capillary rise: h = (2 T cos(theta)) / (rho * g * r).",
      "Height h is inversely proportional to tube radius r (Jurin's Law: h * r = constant).",
      "If radius is halved (r' = r / 2), height doubles: h' = 2h."
    ],
    "hinglishMentorNote": "Jurin Law: h * r = constant. Radius jitna patla hoga, paani utna hi uncha chadhega. Isliye Option (A) bilkul sahi answer hai.",
    "shortcutTrick": "h proportional to 1/r => r becomes r/2 => h becomes 2h."
  },
  {
    "id": "neet-s1-phy-10",
    "track": "NEET",
    "subject": "Physics",
    "chapterId": "neet-set01-10",
    "chapterName": "Thermal Properties of Matter",
    "ncertRef": "NCERT 2026-27 (Thermal Properties of Matter)",
    "yearTag": "NEET 2024",
    "format": "MCQ",
    "difficulty": "Easy",
    "prompt": "Two rods of same length and cross-sectional area are joined in series. Their thermal conductivities are K1 and K2. The equivalent thermal conductivity K of the composite rod is:",
    "options": [
      "2 K1 K2 / (K1 + K2)",
      "(K1 + K2) / 2",
      "sqrt(K1 K2)",
      "(K1 + K2) / (K1 K2)"
    ],
    "correctIndex": 0,
    "solutionSteps": [
      "In series combination of thermal conductors, equivalent thermal resistance is R_eq = R1 + R2.",
      "(2 L) / (K A) = L / (K1 A) + L / (K2 A) => 2 / K = 1 / K1 + 1 / K2 = (K1 + K2) / (K1 K2).",
      "Inverting gives: K = 2 K1 K2 / (K1 + K2) (Harmonic Mean)."
    ],
    "hinglishMentorNote": "Series me equivalent conductivity Harmonic Mean hoti hai, jabki parallel me Arithmetic Mean (K1+K2)/2 hoti hai. Isliye Option (A) bilkul sahi answer hai.",
    "shortcutTrick": "Series equivalent K = 2 K1 K2 / (K1 + K2)."
  },
  {
    "id": "neet-s1-phy-11",
    "track": "NEET",
    "subject": "Physics",
    "chapterId": "neet-set01-11",
    "chapterName": "Thermodynamics",
    "ncertRef": "NCERT 2026-27 (Thermodynamics)",
    "yearTag": "NEET 2022",
    "format": "MCQ",
    "difficulty": "Moderate",
    "prompt": "During an adiabatic expansion of 2 moles of a gas, the internal energy decreases by 100 J. The work done by the gas during this process is:",
    "options": [
      "+100 J",
      "-100 J",
      "Zero",
      "+200 J"
    ],
    "correctIndex": 0,
    "solutionSteps": [
      "In an adiabatic process, heat exchange dQ = 0.",
      "From First Law of Thermodynamics: dQ = dU + dW => 0 = dU + dW => dW = - dU.",
      "Given dU = -100 J (decreases), so dW = -(-100 J) = +100 J."
    ],
    "hinglishMentorNote": "Adiabatic expansion me gas apni internal energy kharch karke positive work karti hai: W = -dU. Isliye Option (A) bilkul sahi answer hai.",
    "shortcutTrick": "Adiabatic => dQ = 0 => W = -dU = -(-100 J) = +100 J."
  },
  {
    "id": "neet-s1-phy-12",
    "track": "NEET",
    "subject": "Physics",
    "chapterId": "neet-set01-12",
    "chapterName": "Kinetic Theory of Gases",
    "ncertRef": "NCERT 2026-27 (Kinetic Theory of Gases)",
    "yearTag": "NEET 2021",
    "format": "MCQ",
    "difficulty": "Tough",
    "prompt": "The degrees of freedom of a non-linear triatomic gas molecule (like H2O) at room temperature is:",
    "options": [
      "6",
      "3",
      "5",
      "7"
    ],
    "correctIndex": 0,
    "solutionSteps": [
      "A non-linear molecule has 3 translational degrees of freedom (x, y, z).",
      "It has 3 rotational degrees of freedom (rotation about 3 mutually perpendicular axes).",
      "Total degrees of freedom f = 3 + 3 = 6 (vibrational modes are inactive at room temperature)."
    ],
    "hinglishMentorNote": "Monoatomic = 3, Diatomic = 5, Non-linear triatomic = 6 degrees of freedom. Isliye Option (A) bilkul sahi answer hai.",
    "shortcutTrick": "Non-linear triatomic: 3 trans + 3 rot = 6."
  },
  {
    "id": "neet-s1-phy-13",
    "track": "NEET",
    "subject": "Physics",
    "chapterId": "neet-set01-13",
    "chapterName": "Oscillations",
    "ncertRef": "NCERT 2026-27 (Oscillations)",
    "yearTag": "NEET 2023",
    "format": "MCQ",
    "difficulty": "Easy",
    "prompt": "A particle executes simple harmonic motion with amplitude A. At what displacement from the mean position is its kinetic energy equal to its potential energy?",
    "options": [
      "A / sqrt(2)",
      "A / 2",
      "A / 4",
      "A * sqrt(3) / 2"
    ],
    "correctIndex": 0,
    "solutionSteps": [
      "Kinetic energy in SHM: K = (1/2) m omega^2 (A^2 - x^2).",
      "Potential energy in SHM: U = (1/2) m omega^2 x^2.",
      "Equating K = U => (1/2) m omega^2 (A^2 - x^2) = (1/2) m omega^2 x^2 => A^2 - x^2 = x^2.",
      "2 x^2 = A^2 => x = A / sqrt(2)."
    ],
    "hinglishMentorNote": "K = U tabhi hota hai jab x = A / sqrt(2) ho. Agar K = 3U pucha ho toh x = A/2. Isliye Option (A) bilkul sahi answer hai.",
    "shortcutTrick": "K = U => x = A / sqrt(2)."
  },
  {
    "id": "neet-s1-phy-14",
    "track": "NEET",
    "subject": "Physics",
    "chapterId": "neet-set01-14",
    "chapterName": "Waves",
    "ncertRef": "NCERT 2026-27 (Waves)",
    "yearTag": "NEET 2022",
    "format": "MCQ",
    "difficulty": "Moderate",
    "prompt": "The equation of a progressive wave traveling along the positive x-axis is given by y = 0.05 sin(200 t - 4 x) in SI units. The velocity of the wave is:",
    "options": [
      "50 m/s",
      "800 m/s",
      "200 m/s",
      "0.02 m/s"
    ],
    "correctIndex": 0,
    "solutionSteps": [
      "Standard progressive wave equation: y = A sin(omega t - k x).",
      "Comparing terms: omega = 200 rad/s and wave number k = 4 m^-1.",
      "Wave speed v = omega / k = 200 / 4 = 50 m/s."
    ],
    "hinglishMentorNote": "Wave speed hamesha coefficient of t ko coefficient of x se divide karke nikalta hai: v = omega / k. Isliye Option (A) bilkul sahi answer hai.",
    "shortcutTrick": "v = omega / k = 200 / 4 = 50 m/s."
  },
  {
    "id": "neet-s1-phy-15",
    "track": "NEET",
    "subject": "Physics",
    "chapterId": "neet-set01-15",
    "chapterName": "Electrostatics - Dipole",
    "ncertRef": "NCERT 2026-27 (Electrostatics - Dipole)",
    "yearTag": "NEET 2024",
    "format": "MCQ",
    "difficulty": "Tough",
    "prompt": "An electric dipole of moment p is placed in a uniform electric field E at an angle of 30 deg with the field. The torque acting on the dipole is:",
    "options": [
      "p E / 2",
      "p E",
      "p E * sqrt(3) / 2",
      "2 p E"
    ],
    "correctIndex": 0,
    "solutionSteps": [
      "Torque on an electric dipole: tau = p x E = p E sin(theta).",
      "Given theta = 30 deg. tau = p E sin(30 deg) = p E * (1/2) = p E / 2."
    ],
    "hinglishMentorNote": "Dipole torque vector product hota hai: tau = p x E. sin(30) = 1/2. Isliye Option (A) bilkul sahi answer hai.",
    "shortcutTrick": "tau = p E sin(30 deg) = 0.5 p E."
  },
  {
    "id": "neet-s1-phy-16",
    "track": "NEET",
    "subject": "Physics",
    "chapterId": "neet-set01-16",
    "chapterName": "Electrostatics - Potential",
    "ncertRef": "NCERT 2026-27 (Electrostatics - Potential)",
    "yearTag": "NEET 2020",
    "format": "MCQ",
    "difficulty": "Easy",
    "prompt": "Two concentric conducting spherical shells of radii r and R (r < R) carry charges q and Q respectively. The electric potential at a distance x from the common centre where r < x < R is:",
    "options": [
      "(1 / 4 pi e0) * [q/x + Q/R]",
      "(1 / 4 pi e0) * [(q + Q)/x]",
      "(1 / 4 pi e0) * [q/r + Q/R]",
      "(1 / 4 pi e0) * [q/x + Q/x]"
    ],
    "correctIndex": 0,
    "solutionSteps": [
      "Point x lies outside the inner shell (radius r), so potential due to charge q is (1 / 4 pi e0) * (q / x).",
      "Point x lies inside the outer shell (radius R), where potential is uniform and equal to surface value: (1 / 4 pi e0) * (Q / R).",
      "By superposition, total potential V = (1 / 4 pi e0) * [q/x + Q/R]."
    ],
    "hinglishMentorNote": "Hollow conducting shell ke andar potential constant rehta hai surface ke barabar: V_inside = k Q / R. Isliye Option (A) bilkul sahi answer hai.",
    "shortcutTrick": "V(x) = k*q/x + k*Q/R."
  },
  {
    "id": "neet-s1-phy-17",
    "track": "NEET",
    "subject": "Physics",
    "chapterId": "neet-set01-17",
    "chapterName": "Current Electricity - Resistivity",
    "ncertRef": "NCERT 2026-27 (Current Electricity - Resistivity)",
    "yearTag": "NEET 2023",
    "format": "MCQ",
    "difficulty": "Moderate",
    "prompt": "The temperature coefficient of resistance of a wire is 0.00125 per deg C. At 300 K, its resistance is 1 ohm. At what temperature will its resistance become 2 ohms?",
    "options": [
      "1100 K",
      "800 K",
      "827 K",
      "1127 K"
    ],
    "correctIndex": 0,
    "solutionSteps": [
      "Resistance variation with temperature: R_T = R0 [1 + alpha * delta T].",
      "Ratio: R2 / R1 = [1 + alpha * (T2 - T0)] / [1 + alpha * (T1 - T0)]. Using linear approximation: delta R = R1 * alpha * delta T.",
      "2 - 1 = 1 * (0.00125) * delta T => delta T = 1 / 0.00125 = 800 deg C.",
      "Final temperature T2 = T1 + delta T = 300 K + 800 = 1100 K."
    ],
    "hinglishMentorNote": "delta T = delta R / (R * alpha). Temperature Kelvin aur Celsius me change ka difference same rehta hai. Isliye Option (A) bilkul sahi answer hai.",
    "shortcutTrick": "delta T = 1 / 0.00125 = 800 => T_final = 300 + 800 = 1100 K."
  },
  {
    "id": "neet-s1-phy-18",
    "track": "NEET",
    "subject": "Physics",
    "chapterId": "neet-set01-18",
    "chapterName": "Current Electricity - Cells in Parallel",
    "ncertRef": "NCERT 2026-27 (Current Electricity - Cells in Parallel)",
    "yearTag": "NEET 2021",
    "format": "MCQ",
    "difficulty": "Tough",
    "prompt": "Two identical cells each of emf E and internal resistance r are connected in parallel across an external resistance R. The current flowing through the external resistor R is:",
    "options": [
      "E / (R + r/2)",
      "2 E / (R + 2r)",
      "E / (2R + r)",
      "2 E / (R + r)"
    ],
    "correctIndex": 0,
    "solutionSteps": [
      "In parallel combination of n identical cells: equivalent emf E_eq = E.",
      "Equivalent internal resistance r_eq = r / n = r / 2.",
      "Total circuit resistance = R + r_eq = R + r/2.",
      "Current I = E_eq / (R + r_eq) = E / (R + r/2)."
    ],
    "hinglishMentorNote": "Parallel me kitne bhi identical cells laga do, equivalent EMF \"E\" hi rehta hai, sirf internal resistance divide ho jata hai. Isliye Option (A) bilkul sahi answer hai.",
    "shortcutTrick": "Parallel identical cells: E_eq = E, r_eq = r/2 => I = E / (R + r/2)."
  },
  {
    "id": "neet-s1-phy-19",
    "track": "NEET",
    "subject": "Physics",
    "chapterId": "neet-set01-19",
    "chapterName": "Moving Charges - Solenoid",
    "ncertRef": "NCERT 2026-27 (Moving Charges - Solenoid)",
    "yearTag": "NEET 2022",
    "format": "MCQ",
    "difficulty": "Easy",
    "prompt": "A long solenoid of length 50 cm having 100 turns carries a current of 2.5 A. The magnetic field at the centre of the solenoid is (u0 = 4 pi * 10^-7 T m/A):",
    "options": [
      "6.28 * 10^-4 T",
      "3.14 * 10^-4 T",
      "1.25 * 10^-3 T",
      "6.28 * 10^-5 T"
    ],
    "correctIndex": 0,
    "solutionSteps": [
      "Number of turns per unit length n = N / L = 100 / (0.5 m) = 200 turns/m.",
      "Magnetic field inside a long solenoid: B = u0 * n * I.",
      "B = (4 pi * 10^-7) * 200 * 2.5 = (4 * 3.1416 * 10^-7) * 500 = 6.28 * 10^-4 T."
    ],
    "hinglishMentorNote": "Formula me n turns per unit length hota hai (N/L), bache direct N = 100 daal dete hain! Isliye Option (A) bilkul sahi answer hai.",
    "shortcutTrick": "n = 100/0.5 = 200 => B = 4pi*10^-7 * 200 * 2.5 = 6.28 * 10^-4 T."
  },
  {
    "id": "neet-s1-phy-20",
    "track": "NEET",
    "subject": "Physics",
    "chapterId": "neet-set01-20",
    "chapterName": "Magnetism & Matter",
    "ncertRef": "NCERT 2026-27 (Magnetism & Matter)",
    "yearTag": "NEET 2023",
    "format": "MCQ",
    "difficulty": "Moderate",
    "prompt": "Which of the following substances has a negative magnetic susceptibility (chi < 0) that is independent of temperature?",
    "options": [
      "Diamagnetic substances",
      "Paramagnetic substances",
      "Ferromagnetic substances",
      "Ferrimagnetic substances"
    ],
    "correctIndex": 0,
    "solutionSteps": [
      "Diamagnetic materials have paired electrons and oppose external magnetic fields, resulting in small negative susceptibility (chi < 0).",
      "Unlike paramagnets and ferromagnets which follow Curie law, diamagnetic susceptibility is independent of temperature."
    ],
    "hinglishMentorNote": "Diamagnetic = chi negative & temperature independent (NCERT direct property). Isliye Option (A) bilkul sahi answer hai.",
    "shortcutTrick": "chi < 0 and independent of T => Diamagnetic."
  },
  {
    "id": "neet-s1-phy-21",
    "track": "NEET",
    "subject": "Physics",
    "chapterId": "neet-set01-21",
    "chapterName": "EMI - Induced Emf",
    "ncertRef": "NCERT 2026-27 (EMI - Induced Emf)",
    "yearTag": "NEET 2024",
    "format": "MCQ",
    "difficulty": "Tough",
    "prompt": "A circular coil of radius 10 cm and 500 turns is placed with its plane perpendicular to a magnetic field of 0.2 T. If the magnetic field is reduced to zero in 0.1 s, the average induced emf in the coil is:",
    "options": [
      "31.4 V",
      "15.7 V",
      "3.14 V",
      "62.8 V"
    ],
    "correctIndex": 0,
    "solutionSteps": [
      "Initial magnetic flux Phi_initial = N * B * A = 500 * 0.2 * (pi * r^2).",
      "Area A = pi * (0.1)^2 = 0.01 * pi m^2. Phi_initial = 500 * 0.2 * 0.01 * pi = pi Wb.",
      "Final flux Phi_final = 0. Change in flux dPhi = pi Wb in dt = 0.1 s.",
      "Induced emf e = dPhi / dt = pi / 0.1 = 10 * 3.1416 = 31.4 V."
    ],
    "hinglishMentorNote": "Faraday law: e = N * d(BA)/dt. Area me r = 0.1 m rakhna zaroori hai. Isliye Option (A) bilkul sahi answer hai.",
    "shortcutTrick": "e = N * A * (dB/dt) = 500 * (pi * 0.01) * (0.2 / 0.1) = 5 * pi * 2 = 10 pi = 31.4 V."
  },
  {
    "id": "neet-s1-phy-22",
    "track": "NEET",
    "subject": "Physics",
    "chapterId": "neet-set01-22",
    "chapterName": "Alternating Current - Power Factor",
    "ncertRef": "NCERT 2026-27 (Alternating Current - Power Factor)",
    "yearTag": "NEET 2020",
    "format": "MCQ",
    "difficulty": "Easy",
    "prompt": "In an AC circuit, an alternating voltage V = 200 sin(100 t) V is connected across an inductor of inductance 0.1 H. The average power consumed over a complete cycle is:",
    "options": [
      "Zero",
      "100 W",
      "200 W",
      "50 W"
    ],
    "correctIndex": 0,
    "solutionSteps": [
      "In a purely inductive circuit, current lags voltage by a phase angle of phi = pi / 2 (90 deg).",
      "Power factor cos(phi) = cos(90 deg) = 0.",
      "Average power P_avg = V_rms * I_rms * cos(phi) = V_rms * I_rms * 0 = 0."
    ],
    "hinglishMentorNote": "Pure inductor aur pure capacitor me phase difference 90 deg hota hai, isliye average power hamesha ZERO hoti hai. Isliye Option (A) bilkul sahi answer hai.",
    "shortcutTrick": "Pure L or C circuit => power factor cos(90) = 0 => P_avg = 0."
  },
  {
    "id": "neet-s1-phy-23",
    "track": "NEET",
    "subject": "Physics",
    "chapterId": "neet-set01-23",
    "chapterName": "EM Waves - Speed",
    "ncertRef": "NCERT 2026-27 (EM Waves - Speed)",
    "yearTag": "NEET 2022",
    "format": "MCQ",
    "difficulty": "Moderate",
    "prompt": "An electromagnetic wave has electric field amplitude E0 = 60 V/m. What is the amplitude of the magnetic field B0 of this wave? (c = 3 * 10^8 m/s):",
    "options": [
      "2 * 10^-7 T",
      "1.8 * 10^10 T",
      "5 * 10^-7 T",
      "2 * 10^-8 T"
    ],
    "correctIndex": 0,
    "solutionSteps": [
      "Relation between electric and magnetic field amplitudes in an EM wave: E0 / B0 = c.",
      "B0 = E0 / c = 60 / (3 * 10^8) = 20 * 10^-8 = 2 * 10^-7 T."
    ],
    "hinglishMentorNote": "c = E0 / B0 ko kabhi mat bhoolna. E hamesha B se c guna bada hota hai. Isliye Option (A) bilkul sahi answer hai.",
    "shortcutTrick": "B0 = E0 / c = 60 / (3 * 10^8) = 2 * 10^-7 T."
  },
  {
    "id": "neet-s1-phy-24",
    "track": "NEET",
    "subject": "Physics",
    "chapterId": "neet-set01-24",
    "chapterName": "Ray Optics - Lens Formula",
    "ncertRef": "NCERT 2026-27 (Ray Optics - Lens Formula)",
    "yearTag": "NEET 2023",
    "format": "MCQ",
    "difficulty": "Tough",
    "prompt": "A convex lens of focal length 20 cm produces a real image of an object magnified 2 times. The distance of the object from the lens is:",
    "options": [
      "30 cm",
      "20 cm",
      "15 cm",
      "10 cm"
    ],
    "correctIndex": 0,
    "solutionSteps": [
      "For real image by convex lens, magnification m = -2.",
      "Magnification formula: m = f / (f + u) => -2 = 20 / (20 + u).",
      "-2 (20 + u) = 20 => -40 - 2u = 20 => -2u = 60 => u = -30 cm.",
      "Hence object is placed at a distance of 30 cm in front of the lens."
    ],
    "hinglishMentorNote": "Real image ke liye magnification negative (-2) li jaati hai, virtual ke liye positive (+2). Isliye Option (A) bilkul sahi answer hai.",
    "shortcutTrick": "m = f / (f + u) => -2 = 20 / (20 + u) => u = -30 cm."
  },
  {
    "id": "neet-s1-phy-25",
    "track": "NEET",
    "subject": "Physics",
    "chapterId": "neet-set01-25",
    "chapterName": "Wave Optics - Brewster Law",
    "ncertRef": "NCERT 2026-27 (Wave Optics - Brewster Law)",
    "yearTag": "NEET 2021",
    "format": "MCQ",
    "difficulty": "Easy",
    "prompt": "When unpolarized light is incident at Brewster angle theta_p on a transparent glass plate of refractive index n, the reflected and refracted rays are:",
    "options": [
      "Perpendicular to each other",
      "Parallel to each other",
      "Anti-parallel",
      "At an angle of 45 deg"
    ],
    "correctIndex": 0,
    "solutionSteps": [
      "According to Brewster law, tan(theta_p) = n.",
      "At the polarizing angle, the reflected ray is completely linearly polarized and the angle between reflected ray and refracted ray is exactly 90 deg (perpendicular)."
    ],
    "hinglishMentorNote": "Brewster angle par reflected ray aur refracted ray aapas me 90 degree ka angle banati hain. Isliye Option (A) bilkul sahi answer hai.",
    "shortcutTrick": "Brewster condition: Reflected and refracted rays are mutually perpendicular (90 deg)."
  },
  {
    "id": "neet-s1-phy-26",
    "track": "NEET",
    "subject": "Physics",
    "chapterId": "neet-set01-26",
    "chapterName": "Dual Nature - de Broglie",
    "ncertRef": "NCERT 2026-27 (Dual Nature - de Broglie)",
    "yearTag": "NEET 2023",
    "format": "MCQ",
    "difficulty": "Moderate",
    "prompt": "An electron and an alpha particle have the same de Broglie wavelength. Which of the following statements is correct regarding their kinetic energies?",
    "options": [
      "Kinetic energy of electron is much greater than that of alpha particle",
      "Kinetic energy of alpha particle is greater than that of electron",
      "Both have equal kinetic energies",
      "Kinetic energy depends on their charges only"
    ],
    "correctIndex": 0,
    "solutionSteps": [
      "de Broglie wavelength lambda = h / p => p = h / lambda. Since lambda is same, both have equal momentum p.",
      "Kinetic energy K = p^2 / (2m).",
      "Since mass of electron m_e is drastically smaller than mass of alpha particle m_alpha (m_e << m_alpha), the kinetic energy of electron is much greater."
    ],
    "hinglishMentorNote": "Same lambda matlab same momentum p. K = p^2 / 2m => jiska mass kam, uski kinetic energy zyada. Isliye Option (A) bilkul sahi answer hai.",
    "shortcutTrick": "lambda same => p same => K proportional to 1/m. Since m_e << m_alpha, K_e >> K_alpha."
  },
  {
    "id": "neet-s1-phy-27",
    "track": "NEET",
    "subject": "Physics",
    "chapterId": "neet-set01-27",
    "chapterName": "Atoms - Rydberg Equation",
    "ncertRef": "NCERT 2026-27 (Atoms - Rydberg Equation)",
    "yearTag": "NEET 2022",
    "format": "MCQ",
    "difficulty": "Tough",
    "prompt": "The ratio of the longest wavelength in the Lyman series of hydrogen spectrum to the longest wavelength in the Balmer series is:",
    "options": [
      "5 : 27",
      "9 : 31",
      "3 : 23",
      "7 : 29"
    ],
    "correctIndex": 0,
    "solutionSteps": [
      "Longest wavelength corresponds to transition with minimum energy difference.",
      "Lyman longest: n = 2 -> 1: 1 / lambda_L = R (1/1^2 - 1/2^2) = R (3/4) => lambda_L = 4 / (3R).",
      "Balmer longest: n = 3 -> 2: 1 / lambda_B = R (1/2^2 - 1/3^2) = R (5/36) => lambda_B = 36 / (5R).",
      "Ratio lambda_L / lambda_B = (4 / 3R) / (36 / 5R) = (4/3) * (5/36) = 5 / 27."
    ],
    "hinglishMentorNote": "Longest wavelength = minimum energy jump (Lyman me 2->1, Balmer me 3->2). Isliye Option (A) bilkul sahi answer hai.",
    "shortcutTrick": "lambda_L / lambda_B = (4/3) / (36/5) = 5 / 27."
  },
  {
    "id": "neet-s1-phy-28",
    "track": "NEET",
    "subject": "Physics",
    "chapterId": "neet-set01-28",
    "chapterName": "Nuclei - Radius",
    "ncertRef": "NCERT 2026-27 (Nuclei - Radius)",
    "yearTag": "NEET 2024",
    "format": "MCQ",
    "difficulty": "Easy",
    "prompt": "The nuclear radius of an atom of mass number A = 64 is measured to be 4.8 fm. The nuclear radius of an atom of mass number A = 125 will be:",
    "options": [
      "6.0 fm",
      "5.5 fm",
      "7.2 fm",
      "4.0 fm"
    ],
    "correctIndex": 0,
    "solutionSteps": [
      "Nuclear radius formula: R = R0 * A^(1/3).",
      "R1 / R2 = (A1 / A2)^(1/3) = (64 / 125)^(1/3) = 4 / 5.",
      "4.8 / R2 = 4 / 5 => R2 = 4.8 * (5 / 4) = 1.2 * 5 = 6.0 fm."
    ],
    "hinglishMentorNote": "Nuclear radius mass number ke cube root ke proportional hoti hai: R proportional to A^(1/3). Isliye Option (A) bilkul sahi answer hai.",
    "shortcutTrick": "R2 = R1 * (125/64)^(1/3) = 4.8 * (5/4) = 6.0 fm."
  },
  {
    "id": "neet-s1-phy-29",
    "track": "NEET",
    "subject": "Physics",
    "chapterId": "neet-set01-29",
    "chapterName": "Semiconductors - Zener Diode",
    "ncertRef": "NCERT 2026-27 (Semiconductors - Zener Diode)",
    "yearTag": "NEET 2020",
    "format": "MCQ",
    "difficulty": "Moderate",
    "prompt": "A Zener diode is designed to operate primarily under which condition to provide voltage regulation?",
    "options": [
      "Reverse breakdown region",
      "Forward active region",
      "Unbiased state",
      "Cut-off state"
    ],
    "correctIndex": 0,
    "solutionSteps": [
      "A Zener diode is heavily doped so that it possesses a very thin depletion layer and high electric field.",
      "It is operated in the reverse breakdown region (Zener breakdown) where voltage remains practically constant despite large variations in current."
    ],
    "hinglishMentorNote": "Zener diode voltage regulator ke roop me hamesha REVERSE BIAS me operate karta hai. Isliye Option (A) bilkul sahi answer hai.",
    "shortcutTrick": "Voltage regulator = Zener diode in reverse breakdown region."
  },
  {
    "id": "neet-s1-phy-30",
    "track": "NEET",
    "subject": "Physics",
    "chapterId": "neet-set01-30",
    "chapterName": "Semiconductors - Energy Gap",
    "ncertRef": "NCERT 2026-27 (Semiconductors - Energy Gap)",
    "yearTag": "NEET 2023",
    "format": "MCQ",
    "difficulty": "Tough",
    "prompt": "The energy band gap of Carbon (diamond), Silicon, and Germanium are Eg(C), Eg(Si), and Eg(Ge) respectively. Which of the following is correct?",
    "options": [
      "Eg(C) > Eg(Si) > Eg(Ge)",
      "Eg(C) < Eg(Si) < Eg(Ge)",
      "Eg(C) = Eg(Si) = Eg(Ge)",
      "Eg(Si) > Eg(C) > Eg(Ge)"
    ],
    "correctIndex": 0,
    "solutionSteps": [
      "As we go down Group 14 from Carbon to Germanium, atomic size increases and valence electrons are held less tightly.",
      "Band gap decreases down the group: Diamond Eg ~ 5.4 eV (insulator), Silicon Eg ~ 1.1 eV (semiconductor), Germanium Eg ~ 0.7 eV (semiconductor).",
      "Hence Eg(C) > Eg(Si) > Eg(Ge)."
    ],
    "hinglishMentorNote": "Down the group band gap decrease hota hai: Diamond (5.4 eV) > Si (1.1 eV) > Ge (0.7 eV). Isliye Option (A) bilkul sahi answer hai.",
    "shortcutTrick": "Eg(C) > Eg(Si) > Eg(Ge)."
  },
  {
    "id": "neet-s1-phy-31",
    "track": "NEET",
    "subject": "Physics",
    "chapterId": "neet-set01-31",
    "chapterName": "Current Electricity - Meter Bridge",
    "ncertRef": "NCERT 2026-27 (Current Electricity - Meter Bridge)",
    "yearTag": "NEET 2021",
    "format": "MCQ",
    "difficulty": "Easy",
    "prompt": "In a meter bridge experiment, null point is found at 40 cm from end A when resistance in left gap is 2 ohms. What is the unknown resistance S in the right gap?",
    "options": [
      "3 ohms",
      "2 ohms",
      "4 ohms",
      "6 ohms"
    ],
    "correctIndex": 0,
    "solutionSteps": [
      "Meter bridge balance condition: R / S = l1 / (100 - l1).",
      "Given R = 2 ohms and l1 = 40 cm, so 100 - l1 = 60 cm.",
      "2 / S = 40 / 60 = 2 / 3 => S = 3 ohms."
    ],
    "hinglishMentorNote": "Meter bridge null point formula: R/S = l / (100 - l). Direct substitution. Isliye Option (A) bilkul sahi answer hai.",
    "shortcutTrick": "2/S = 40/60 => S = 3 ohms."
  },
  {
    "id": "neet-s1-phy-32",
    "track": "NEET",
    "subject": "Physics",
    "chapterId": "neet-set01-32",
    "chapterName": "Kinematics - Stopping Distance",
    "ncertRef": "NCERT 2026-27 (Kinematics - Stopping Distance)",
    "yearTag": "NEET 2022",
    "format": "MCQ",
    "difficulty": "Moderate",
    "prompt": "A car moving with a speed of 40 km/h is stopped by applying brakes over a distance of 2 m. If the same car is moving at 80 km/h, the minimum stopping distance under identical braking force is:",
    "options": [
      "8 m",
      "4 m",
      "6 m",
      "16 m"
    ],
    "correctIndex": 0,
    "solutionSteps": [
      "From equation of motion: v^2 = u^2 - 2 a s. For stopping (v = 0): s = u^2 / (2a).",
      "Stopping distance s is directly proportional to square of initial speed u^2.",
      "When speed is doubled (from 40 to 80 km/h), stopping distance becomes 2^2 = 4 times: s' = 4 * 2 m = 8 m."
    ],
    "hinglishMentorNote": "Speed double hone se stopping distance 4 guna (u^2) badh jaati hai. Isliye Option (A) bilkul sahi answer hai.",
    "shortcutTrick": "s proportional to u^2. Speed doubled => distance 4 times => 4 * 2 = 8 m."
  },
  {
    "id": "neet-s1-phy-33",
    "track": "NEET",
    "subject": "Physics",
    "chapterId": "neet-set01-33",
    "chapterName": "Rotational - Torque & Momentum",
    "ncertRef": "NCERT 2026-27 (Rotational - Torque & Momentum)",
    "yearTag": "NEET 2023",
    "format": "MCQ",
    "difficulty": "Tough",
    "prompt": "A solid sphere of mass 1 kg and radius 0.1 m rolls without slipping with an angular velocity of 10 rad/s on a horizontal surface. Its total kinetic energy is:",
    "options": [
      "0.7 J",
      "0.5 J",
      "0.2 J",
      "1.0 J"
    ],
    "correctIndex": 0,
    "solutionSteps": [
      "Total kinetic energy in rolling: K_total = K_trans + K_rot = (1/2) M v^2 + (1/2) I omega^2.",
      "Since v = R * omega = 0.1 * 10 = 1 m/s, and I = (2/5) M R^2.",
      "K_total = (1/2) M v^2 [1 + 2/5] = (7/10) M v^2 = (7/10) * 1 * (1)^2 = 0.7 J."
    ],
    "hinglishMentorNote": "Solid sphere rolling total KE = (7/10) M v^2 hoti hai. Isliye Option (A) bilkul sahi answer hai.",
    "shortcutTrick": "K_total = 7/10 * M * v^2 = 0.7 * 1 * 1 = 0.7 J."
  },
  {
    "id": "neet-s1-phy-34",
    "track": "NEET",
    "subject": "Physics",
    "chapterId": "neet-set01-34",
    "chapterName": "Electrostatics - Field of Shell",
    "ncertRef": "NCERT 2026-27 (Electrostatics - Field of Shell)",
    "yearTag": "NEET 2024",
    "format": "MCQ",
    "difficulty": "Easy",
    "prompt": "A thin hollow conducting spherical shell of radius R carries charge Q. What is the electric field at distance r = R/2 from the centre?",
    "options": [
      "Zero",
      "Q / (4 pi e0 R^2)",
      "Q / (pi e0 R^2)",
      "Q / (2 pi e0 R^2)"
    ],
    "correctIndex": 0,
    "solutionSteps": [
      "Inside a conducting hollow spherical shell, no charge is enclosed (q_in = 0).",
      "By Gauss law, electric field everywhere inside the shell is strictly zero."
    ],
    "hinglishMentorNote": "Hollow conducting shell ke andar electric field ZERO hota hai aur potential constant hota hai. Isliye Option (A) bilkul sahi answer hai.",
    "shortcutTrick": "Inside hollow shell: E = 0."
  },
  {
    "id": "neet-s1-phy-35",
    "track": "NEET",
    "subject": "Physics",
    "chapterId": "neet-set01-35",
    "chapterName": "Gravitation - Kepler 3rd Law",
    "ncertRef": "NCERT 2026-27 (Gravitation - Kepler 3rd Law)",
    "yearTag": "NEET 2022",
    "format": "MCQ",
    "difficulty": "Moderate",
    "prompt": "The time period of a satellite orbiting at height h = R above Earth surface is T1. What is the period T2 of a satellite orbiting at height h = 7R? (R = Earth radius):",
    "options": [
      "8 T1",
      "4 T1",
      "2 T1",
      "16 T1"
    ],
    "correctIndex": 0,
    "solutionSteps": [
      "By Kepler third law: T^2 is proportional to r^3, where r = R + h is orbital radius.",
      "r1 = R + R = 2R; r2 = R + 7R = 8R.",
      "T2 / T1 = (r2 / r1)^(3/2) = (8R / 2R)^(3/2) = 4^(3/2) = (2^2)^(3/2) = 2^3 = 8.",
      "Hence T2 = 8 T1."
    ],
    "hinglishMentorNote": "Kepler Law: T proportional to r^(3/2). Orbital radius centre of earth se li jaati hai (R + h)! Isliye Option (A) bilkul sahi answer hai.",
    "shortcutTrick": "T2/T1 = (8/2)^(3/2) = 4^(1.5) = 8 => T2 = 8 T1."
  },
  {
    "id": "neet-s1-phy-36",
    "track": "NEET",
    "subject": "Physics",
    "chapterId": "neet-set01-36",
    "chapterName": "Bernoulli Flow Speed",
    "ncertRef": "NCERT 2026-27 (Bernoulli Flow Speed)",
    "yearTag": "NEET 2023",
    "format": "MCQ",
    "difficulty": "Tough",
    "prompt": "Water flows through a horizontal pipe with narrowing cross-section. If the ratio of cross-sectional diameters is 2:1, the ratio of fluid velocities is:",
    "options": [
      "1 : 4",
      "4 : 1",
      "1 : 2",
      "2 : 1"
    ],
    "correctIndex": 0,
    "solutionSteps": [
      "According to the equation of continuity for incompressible fluid flow: A1 * v1 = A2 * v2, which means fluid velocity is inversely proportional to cross-sectional area (v proportional to 1/A).",
      "Since area A = pi * d^2 / 4, velocity is inversely proportional to the square of diameter: v1 / v2 = (d2 / d1)^2.",
      "Given d1 / d2 = 2 / 1, we get v1 / v2 = (1 / 2)^2 = 1 / 4, so the ratio of velocities is 1 : 4."
    ],
    "hinglishMentorNote": "Continuity equation ke mutabiq jahan pipe patli hogi wahan speed badh jayegi. Isliye diameter aadha hone par velocity 4 guna ho jayegi aur Option (A) bilkul sahi hai.",
    "shortcutTrick": "Velocity ratio = (d2 / d1)^2, seedha diameter ratio ka inverse karke square kar do!"
  },
  {
    "id": "neet-s1-phy-37",
    "track": "NEET",
    "subject": "Physics",
    "chapterId": "neet-set01-37",
    "chapterName": "Doppler Effect",
    "ncertRef": "NCERT 2026-27 (Doppler Effect)",
    "yearTag": "NEET 2023",
    "format": "MCQ",
    "difficulty": "Easy",
    "prompt": "A sound source of frequency 500 Hz moves towards a stationary observer with speed 30 m/s. If the speed of sound is 330 m/s, the apparent frequency heard is:",
    "options": [
      "550 Hz",
      "450 Hz",
      "600 Hz",
      "525 Hz"
    ],
    "correctIndex": 0,
    "solutionSteps": [
      "According to Doppler effect when a source moves towards a stationary observer, the apparent frequency is given by: f' = f * v / (v - vs).",
      "Substitute the given values: f = 500 Hz, speed of sound v = 330 m/s, and source speed vs = 30 m/s.",
      "Calculation: f' = 500 * [330 / (330 - 30)] = 500 * (330 / 300) = 500 * 1.1 = 550 Hz."
    ],
    "hinglishMentorNote": "Source jab observer ki taraf aata hai toh sound waves compress hoti hain aur frequency badhi hui milti hai. Calculation se 550 Hz aata hai, isliye Option (A) bilkul sahi hai.",
    "shortcutTrick": "Source observer ke paas aaye toh denominator me (v - vs) ghatao: 500 * (330/300) = 550 Hz!"
  },
  {
    "id": "neet-s1-phy-38",
    "track": "NEET",
    "subject": "Physics",
    "chapterId": "neet-set01-38",
    "chapterName": "Capacitor Discharging",
    "ncertRef": "NCERT 2026-27 (Capacitor Discharging)",
    "yearTag": "NEET 2023",
    "format": "MCQ",
    "difficulty": "Moderate",
    "prompt": "A capacitor of capacitance C is discharged through resistance R. The time in which the charge on the capacitor drops to 1/e times its initial value is:",
    "options": [
      "R C",
      "2 R C",
      "R C / 2",
      "0.693 R C"
    ],
    "correctIndex": 0,
    "solutionSteps": [
      "During discharging of a capacitor through a resistor, charge decays exponentially according to: q(t) = q0 * e^(-t / (R * C)).",
      "We are given that the charge drops to 1/e times initial charge, so q(t) = q0 / e = q0 * e^(-1).",
      "Equating exponents: -t / (R * C) = -1, which gives time t = R * C (one capacitive time constant tau)."
    ],
    "hinglishMentorNote": "Discharging me ek time constant (tau = RC) ke baad capacitor ka charge drop hokar initial charge ka 1/e (~36.8%) reh jata hai. Isliye Option (A) bilkul sahi hai.",
    "shortcutTrick": "Time constant tau = RC wo waqt hai jisme charge 1/e times (~37%) ho jata hai!"
  },
  {
    "id": "neet-s1-phy-39",
    "track": "NEET",
    "subject": "Physics",
    "chapterId": "neet-set01-39",
    "chapterName": "Self Inductance",
    "ncertRef": "NCERT 2026-27 (Self Inductance)",
    "yearTag": "NEET 2023",
    "format": "MCQ",
    "difficulty": "Tough",
    "prompt": "A coil of self-inductance 2 H carries current changing at rate of 5 A/s. The induced back emf in the coil is:",
    "options": [
      "10 V",
      "2.5 V",
      "5 V",
      "20 V"
    ],
    "correctIndex": 0,
    "solutionSteps": [
      "According to Faraday's law of induction and self-inductance, the magnitude of induced back emf is: e = L * (di / dt).",
      "Given self-inductance L = 2 H and rate of change of current di/dt = 5 A/s.",
      "Calculation: e = 2 * 5 = 10 V."
    ],
    "hinglishMentorNote": "Formula e = L * (di/dt) lagana hai, jisme 2 H aur 5 A/s ko multiply karte hi 10 V mil jata hai. Isliye Option (A) bilkul sahi hai.",
    "shortcutTrick": "Inductor EMF = L * (di/dt), seedha multiply karo: 2 * 5 = 10 V!"
  },
  {
    "id": "neet-s1-phy-40",
    "track": "NEET",
    "subject": "Physics",
    "chapterId": "neet-set01-40",
    "chapterName": "Transformer Ratio",
    "ncertRef": "NCERT 2026-27 (Transformer Ratio)",
    "yearTag": "NEET 2023",
    "format": "MCQ",
    "difficulty": "Easy",
    "prompt": "A step-down transformer transforms 2200 V to 220 V. If primary current is 5 A and efficiency is 100%, secondary current is:",
    "options": [
      "50 A",
      "25 A",
      "5 A",
      "0.5 A"
    ],
    "correctIndex": 0,
    "solutionSteps": [
      "For an ideal transformer with 100% efficiency, electrical power remains constant: Vp * Ip = Vs * Is.",
      "Substitute the given values: primary voltage Vp = 2200 V, secondary voltage Vs = 220 V, and primary current Ip = 5 A.",
      "Solving for secondary current: Is = (Vp / Vs) * Ip = (2200 / 220) * 5 = 10 * 5 = 50 A."
    ],
    "hinglishMentorNote": "Transformer me voltage 10 guna kam hua (2200 V se 220 V) toh current 10 guna badhkar 50 A ho jayega kyunki power constant hai. Isliye Option (A) bilkul sahi hai.",
    "shortcutTrick": "Step-down voltage 10x kam -> secondary current 10x zyada: 5 * 10 = 50 A!"
  },
  {
    "id": "neet-s1-phy-41",
    "track": "NEET",
    "subject": "Physics",
    "chapterId": "neet-set01-41",
    "chapterName": "Work in Thermodynamics",
    "ncertRef": "NCERT 2026-27 (Work in Thermodynamics)",
    "yearTag": "NEET 2023",
    "format": "MCQ",
    "difficulty": "Moderate",
    "prompt": "Work done by an ideal gas during isobaric expansion from volume V1 to V2 at pressure P is:",
    "options": [
      "P (V2 - V1)",
      "P ln(V2 / V1)",
      "Zero",
      "(1/2) P (V2 - V1)"
    ],
    "correctIndex": 0,
    "solutionSteps": [
      "Work done by a gas in any thermodynamic process is defined as: W = integral P dV.",
      "In an isobaric process, pressure P remains constant throughout the volume change from V1 to V2.",
      "Integrating gives: W = P * integral dV = P * (V2 - V1)."
    ],
    "hinglishMentorNote": "Isobaric expansion me pressure constant bahar aa jata hai, jisse work done P * (V2 - V1) ban jata hai. Isliye Option (A) bilkul sahi hai.",
    "shortcutTrick": "Isobaric work = P * delta V, jo P-V indicator diagram par rectangle ka area hota hai!"
  },
  {
    "id": "neet-s1-phy-42",
    "track": "NEET",
    "subject": "Physics",
    "chapterId": "neet-set01-42",
    "chapterName": "Simple Harmonic Motion",
    "ncertRef": "NCERT 2026-27 (Simple Harmonic Motion)",
    "yearTag": "NEET 2023",
    "format": "MCQ",
    "difficulty": "Tough",
    "prompt": "In simple harmonic motion, the phase difference between velocity and acceleration is:",
    "options": [
      "pi / 2 rad (90 deg)",
      "pi rad (180 deg)",
      "Zero",
      "pi / 4 rad (45 deg)"
    ],
    "correctIndex": 0,
    "solutionSteps": [
      "If displacement in SHM is x = A * sin(omega * t), then velocity is v = dx/dt = A * omega * cos(omega * t) = A * omega * sin(omega * t + pi/2).",
      "Acceleration is a = dv/dt = -A * omega^2 * sin(omega * t) = A * omega^2 * sin(omega * t + pi).",
      "The phase difference between velocity and acceleration is pi - pi/2 = pi/2 rad (90 degrees)."
    ],
    "hinglishMentorNote": "SHM me acceleration velocity se 90 degree (pi/2 rad) aage hota hai. Isliye Option (A) bilkul sahi hai.",
    "shortcutTrick": "SHM phase lead ladder: x -> (+pi/2) -> v -> (+pi/2) -> a. Velocity aur acceleration me pi/2 ka difference!"
  },
  {
    "id": "neet-s1-phy-43",
    "track": "NEET",
    "subject": "Physics",
    "chapterId": "neet-set01-43",
    "chapterName": "Refraction at Convex Surface",
    "ncertRef": "NCERT 2026-27 (Refraction at Convex Surface)",
    "yearTag": "NEET 2023",
    "format": "MCQ",
    "difficulty": "Easy",
    "prompt": "A real object is placed in air at distance 20 cm in front of a convex spherical glass surface (n = 1.5, R = 20 cm). Image distance v is:",
    "options": [
      "-100 cm (virtual)",
      "+100 cm (real)",
      "+50 cm",
      "-50 cm"
    ],
    "correctIndex": 0,
    "solutionSteps": [
      "Refraction at a single spherical surface is governed by the formula: n2 / v - n1 / u = (n2 - n1) / R.",
      "Here light travels from air into glass: n1 = 1, n2 = 1.5, u = -20 cm, and R = +20 cm.",
      "Substituting values: 1.5 / v - 1 / (-20) = (1.5 - 1) / 20, which on solving yields a virtual image at v = -100 cm."
    ],
    "hinglishMentorNote": "Single spherical refracting surface ke formula n2/v - n1/u = (n2 - n1)/R se image virtual banti hai aur -100 cm par aati hai. Isliye Option (A) bilkul sahi hai.",
    "shortcutTrick": "Spherical surface refraction: n2/v - n1/u = (n2 - n1)/R hamesha sign convention ke sath apply karo!"
  },
  {
    "id": "neet-s1-phy-44",
    "track": "NEET",
    "subject": "Physics",
    "chapterId": "neet-set01-44",
    "chapterName": "Diffraction at Single Slit",
    "ncertRef": "NCERT 2026-27 (Diffraction at Single Slit)",
    "yearTag": "NEET 2023",
    "format": "MCQ",
    "difficulty": "Moderate",
    "prompt": "In single slit diffraction, the angular width of the central maximum is:",
    "options": [
      "2 lambda / a",
      "lambda / a",
      "lambda / (2 a)",
      "4 lambda / a"
    ],
    "correctIndex": 0,
    "solutionSteps": [
      "In single slit Fraunhofer diffraction, the first minimum on either side occurs at an angle: a * sin(theta) = lambda, so theta = lambda / a.",
      "The central maximum extends from the first minimum on one side (-theta) to the first minimum on the other side (+theta).",
      "Therefore, the total angular width of the central maximum is 2 * theta = 2 * lambda / a."
    ],
    "hinglishMentorNote": "Central maximum dono taraf pehle minima ke beech faila hota hai, isliye iski angular width 2 * lambda / a hoti hai. Isliye Option (A) bilkul sahi hai.",
    "shortcutTrick": "Central maximum angular width = 2 * lambda / a (secondary maxima ki width se double)!"
  },
  {
    "id": "neet-s1-phy-45",
    "track": "NEET",
    "subject": "Physics",
    "chapterId": "neet-set01-45",
    "chapterName": "Nuclear Fission Energy",
    "ncertRef": "NCERT 2026-27 (Nuclear Fission Energy)",
    "yearTag": "NEET 2023",
    "format": "MCQ",
    "difficulty": "Tough",
    "prompt": "In the fission of one U-235 nucleus, the average energy released is approximately:",
    "options": [
      "200 MeV",
      "20 MeV",
      "2 MeV",
      "200 keV"
    ],
    "correctIndex": 0,
    "solutionSteps": [
      "According to NCERT Class 12 Physics (Nuclei), thermal neutron-induced fission of a heavy U-235 nucleus splits it into two middle-weight nuclei and 2 to 3 neutrons.",
      "The binding energy per nucleon increases from about 7.6 MeV in uranium to about 8.5 MeV in fission fragments.",
      "The difference in binding energy results in an average energy release of approximately 200 MeV per fission event."
    ],
    "hinglishMentorNote": "Uranium-235 ke ek nucleus ke fission se lagbhag 200 MeV energy release hoti hai, jo NCERT ka direct standard data hai. Isliye Option (A) bilkul sahi hai.",
    "shortcutTrick": "Direct NCERT memory: 1 U-235 fission event = ~200 MeV released energy!"
  },
  {
    "id": "neet-s1-phy-46",
    "track": "NEET",
    "subject": "Physics",
    "chapterId": "neet-set01-46",
    "chapterName": "Logic Gate Identification",
    "ncertRef": "NCERT 2026-27 (Logic Gate Identification)",
    "yearTag": "NEET 2023",
    "format": "MCQ",
    "difficulty": "Easy",
    "prompt": "The boolean expression for a NOR gate with two inputs A and B is:",
    "options": [
      "NOT(A + B)",
      "A . B",
      "NOT(A . B)",
      "A + B"
    ],
    "correctIndex": 0,
    "solutionSteps": [
      "A NOR gate is a universal logic gate formed by cascading an OR gate with an inverter (NOT gate).",
      "The boolean expression for an OR gate with inputs A and B is (A + B).",
      "Applying the NOT operation to this result gives the final NOR boolean expression: NOT(A + B)."
    ],
    "hinglishMentorNote": "NOR gate ka matlab hi hota hai NOT of OR gate, yaani (A + B) ka inverse NOT(A + B). Isliye Option (A) bilkul sahi hai.",
    "shortcutTrick": "NOR = NOT(OR) = NOT(A + B). Yeh tabhi 1 deta hai jab dono inputs 0 hon!"
  },
  {
    "id": "neet-s1-phy-47",
    "track": "NEET",
    "subject": "Physics",
    "chapterId": "neet-set01-47",
    "chapterName": "Electric Flux through Sphere",
    "ncertRef": "NCERT 2026-27 (Electric Flux through Sphere)",
    "yearTag": "NEET 2023",
    "format": "MCQ",
    "difficulty": "Moderate",
    "prompt": "A point charge q is located inside an imaginary sphere. If the radius of the sphere is doubled, electric flux will:",
    "options": [
      "Remain unchanged",
      "Double",
      "Become four times",
      "Halve"
    ],
    "correctIndex": 0,
    "solutionSteps": [
      "According to Gauss's Law in electrostatics, the total electric flux through any closed Gaussian surface is: Phi = q_enclosed / epsilon_0.",
      "The enclosed charge inside the sphere remains constant at q regardless of the size or radius of the sphere.",
      "Because the electric flux depends only on the enclosed charge and not on the geometry or radius, doubling the radius leaves the flux unchanged."
    ],
    "hinglishMentorNote": "Gauss's law ke mutabiq total flux sirf andar band charge par depend karta hai, surface ke radius par nahi. Isliye Option (A) bilkul sahi hai.",
    "shortcutTrick": "Flux = q_enclosed / epsilon_0. Radius ya shape change karne par flux hamesha constant rehta hai!"
  },
  {
    "id": "neet-s1-phy-48",
    "track": "NEET",
    "subject": "Physics",
    "chapterId": "neet-set01-48",
    "chapterName": "Galvanometer to Ammeter",
    "ncertRef": "NCERT 2026-27 (Galvanometer to Ammeter)",
    "yearTag": "NEET 2023",
    "format": "MCQ",
    "difficulty": "Tough",
    "prompt": "To convert a moving coil galvanometer into an ammeter of desired range, one connects:",
    "options": [
      "A low resistance in parallel (shunt)",
      "A high resistance in series",
      "A low resistance in series",
      "A high resistance in parallel"
    ],
    "correctIndex": 0,
    "solutionSteps": [
      "An ammeter must have very low electrical resistance so that inserting it into a circuit does not alter the total circuit current.",
      "A moving coil galvanometer has internal resistance G and can carry only a small full-scale deflection current Ig.",
      "Connecting a very low resistance (shunt S) in parallel with the galvanometer bypasses the majority of the current, converting it into an ammeter."
    ],
    "hinglishMentorNote": "Ammeter circuit me series me lagta hai isliye iska resistance bohot kam hona chahiye, jo parallel me low resistance (shunt) lagane se milta hai. Isliye Option (A) bilkul sahi hai.",
    "shortcutTrick": "Ammeter = Shunt in Parallel (low R); Voltmeter = Multiplier in Series (high R)!"
  },
  {
    "id": "neet-s1-phy-49",
    "track": "NEET",
    "subject": "Physics",
    "chapterId": "neet-set01-49",
    "chapterName": "Potentia Energy of Spring",
    "ncertRef": "NCERT 2026-27 (Potentia Energy of Spring)",
    "yearTag": "NEET 2023",
    "format": "MCQ",
    "difficulty": "Easy",
    "prompt": "If a spring is stretched from elongation x to 2x, the additional work done is:",
    "options": [
      "3 * (1/2 k x^2)",
      "4 * (1/2 k x^2)",
      "2 * (1/2 k x^2)",
      "1/2 k x^2"
    ],
    "correctIndex": 0,
    "solutionSteps": [
      "The potential energy stored in a stretched spring is given by: U = (1/2) * k * y^2.",
      "Initial potential energy at elongation x is U1 = (1/2) * k * x^2, and final potential energy at elongation 2x is U2 = (1/2) * k * (2x)^2 = 4 * (1/2) * k * x^2.",
      "The additional work done equals the increase in potential energy: delta U = U2 - U1 = 4 * (1/2 * k * x^2) - 1 * (1/2 * k * x^2) = 3 * (1/2 * k * x^2)."
    ],
    "hinglishMentorNote": "Elongation double karne par energy 4 guna ho jati hai, isliye additional work done 4 - 1 = 3 guna initial energy hoga. Isliye Option (A) bilkul sahi hai.",
    "shortcutTrick": "Additional work done = (1/2) * k * [(2x)^2 - x^2] = 3 * (1/2 * k * x^2)!"
  },
  {
    "id": "neet-s1-phy-50",
    "track": "NEET",
    "subject": "Physics",
    "chapterId": "neet-set01-50",
    "chapterName": "Angular Frequency of LC",
    "ncertRef": "NCERT 2026-27 (Angular Frequency of LC)",
    "yearTag": "NEET 2023",
    "format": "MCQ",
    "difficulty": "Moderate",
    "prompt": "The resonant angular frequency of an LC oscillation circuit is:",
    "options": [
      "1 / sqrt(L C)",
      "sqrt(L C)",
      "L / C",
      "1 / (L C)"
    ],
    "correctIndex": 0,
    "solutionSteps": [
      "In an LC circuit, resonance occurs when inductive reactance equals capacitive reactance: XL = XC.",
      "Equating reactances gives: omega * L = 1 / (omega * C).",
      "Solving for angular frequency gives omega^2 = 1 / (L * C), which simplifies to omega = 1 / sqrt(L * C)."
    ],
    "hinglishMentorNote": "Resonance par inductive aur capacitive reactance barabar hote hain, jisse angular frequency omega = 1 / sqrt(LC) aati hai. Isliye Option (A) bilkul sahi hai.",
    "shortcutTrick": "Resonant angular frequency omega = 1 / sqrt(LC); normal frequency f = 1 / [2 * pi * sqrt(LC)]!"
  },
  {
    "id": "neet-s1-che-51",
    "track": "NEET",
    "subject": "Chemistry",
    "chapterId": "neet-set01-51",
    "chapterName": "Some Basic Concepts of Chemistry",
    "ncertRef": "NCERT 2026-27 (Some Basic Concepts of Chemistry)",
    "yearTag": "NEET 2023",
    "format": "MCQ",
    "difficulty": "Tough",
    "prompt": "What is the mass of one molecule of water (H2O) in grams? (Avogadro number NA = 6.022 * 10^23):",
    "options": [
      "2.99 * 10^-23 g",
      "1.66 * 10^-24 g",
      "18.0 g",
      "3.0 * 10^-22 g"
    ],
    "correctIndex": 0,
    "solutionSteps": [
      "Molar mass of H2O = 18 g/mol.",
      "Mass of one molecule = Molar mass / NA = 18 / (6.022 * 10^23) = 2.989 * 10^-23 g."
    ],
    "hinglishMentorNote": "Ek mole me NA molecules hote hain, toh 1 molecule ka mass = Molar mass / NA. Isliye Option (A) bilkul sahi answer hai.",
    "shortcutTrick": "Mass = 18 / (6.022 * 10^23) = 2.99 * 10^-23 g."
  },
  {
    "id": "neet-s1-che-52",
    "track": "NEET",
    "subject": "Chemistry",
    "chapterId": "neet-set01-52",
    "chapterName": "Structure of Atom",
    "ncertRef": "NCERT 2026-27 (Structure of Atom)",
    "yearTag": "NEET 2022",
    "format": "MCQ",
    "difficulty": "Easy",
    "prompt": "Which of the following set of quantum numbers represents an impossible electron orbital configuration?",
    "options": [
      "n = 3, l = 3, ml = 0, ms = +1/2",
      "n = 3, l = 2, ml = -1, ms = -1/2",
      "n = 4, l = 0, ml = 0, ms = +1/2",
      "n = 2, l = 1, ml = -1, ms = -1/2"
    ],
    "correctIndex": 0,
    "solutionSteps": [
      "For principal quantum number n, azimuthal quantum number l can only take integer values from 0 up to (n - 1).",
      "For n = 3, the maximum permitted value of l is 2 (d-subshell). Here l = 3 is given, which is strictly forbidden."
    ],
    "hinglishMentorNote": "l ki value kabhi bhi n ke barabar ya usse badi nahi ho sakti (l <= n - 1)! Isliye Option (A) bilkul sahi answer hai.",
    "shortcutTrick": "Rule: l must be strictly < n. So n=3, l=3 is impossible."
  },
  {
    "id": "neet-s1-che-53",
    "track": "NEET",
    "subject": "Chemistry",
    "chapterId": "neet-set01-53",
    "chapterName": "Classification of Elements",
    "ncertRef": "NCERT 2026-27 (Classification of Elements)",
    "yearTag": "NEET 2021",
    "format": "MCQ",
    "difficulty": "Moderate",
    "prompt": "Which of the following pairs of ions are isoelectronic and isostructural with each other?",
    "options": [
      "CO3^2- and NO3^-",
      "ClO3^- and CO3^2-",
      "SO3^2- and NO3^-",
      "ClO3^- and SO3"
    ],
    "correctIndex": 0,
    "solutionSteps": [
      "CO3^2-: Valence electrons = 4 + 3(6) + 2 = 24. Steric number = 3 (sp2 hybridised, trigonal planar).",
      "NO3^-: Valence electrons = 5 + 3(6) + 1 = 24. Steric number = 3 (sp2 hybridised, trigonal planar).",
      "Both share identical total valence electrons (isoelectronic) and identical trigonal planar geometry (isostructural)."
    ],
    "hinglishMentorNote": "CO3^2- aur NO3^- dono ke paas 24 valence electrons aur sp2 trigonal planar geometry hoti hai. Isliye Option (A) bilkul sahi answer hai.",
    "shortcutTrick": "Isoelectronic (24 valence e-) & Isostructural (sp2 trigonal planar): CO3^2- and NO3^-."
  },
  {
    "id": "neet-s1-che-54",
    "track": "NEET",
    "subject": "Chemistry",
    "chapterId": "neet-set01-54",
    "chapterName": "Chemical Bonding",
    "ncertRef": "NCERT 2026-27 (Chemical Bonding)",
    "yearTag": "NEET 2024",
    "format": "MCQ",
    "difficulty": "Tough",
    "prompt": "According to Molecular Orbital Theory, which of the following diatomic species is diamagnetic and possesses a bond order of 3?",
    "options": [
      "N2",
      "O2",
      "C2",
      "B2"
    ],
    "correctIndex": 0,
    "solutionSteps": [
      "Total electrons in N2 = 14. Molecular orbital configuration has all electrons paired.",
      "Bond order = (Nb - Na) / 2 = (10 - 4) / 2 = 6 / 2 = 3.",
      "Since all electrons in molecular orbitals are paired, N2 is diamagnetic."
    ],
    "hinglishMentorNote": "14 electrons wali species (N2, CO, CN-) ka bond order exact 3 aur diamagnetic nature hota hai. Isliye Option (A) bilkul sahi answer hai.",
    "shortcutTrick": "N2 has 14 e- => Bond Order = 3 and Diamagnetic."
  },
  {
    "id": "neet-s1-che-55",
    "track": "NEET",
    "subject": "Chemistry",
    "chapterId": "neet-set01-55",
    "chapterName": "Chemical Thermodynamics",
    "ncertRef": "NCERT 2026-27 (Chemical Thermodynamics)",
    "yearTag": "NEET 2023",
    "format": "MCQ",
    "difficulty": "Easy",
    "prompt": "For a reaction to occur spontaneously at all temperatures, the thermodynamic criteria must be:",
    "options": [
      "delta H < 0 and delta S > 0",
      "delta H > 0 and delta S < 0",
      "delta H > 0 and delta S > 0",
      "delta H < 0 and delta S < 0"
    ],
    "correctIndex": 0,
    "solutionSteps": [
      "Gibbs Helmholtz equation: delta G = delta H - T * delta S.",
      "For spontaneity, delta G must be strictly negative at all temperatures T (in Kelvin).",
      "If delta H is negative (exothermic) and delta S is positive, both terms contribute negatively to delta G, making it negative at all T."
    ],
    "hinglishMentorNote": "delta H negative aur delta S positive matlab reaction har temperature par 100% spontaneous hogi. Isliye Option (A) bilkul sahi answer hai.",
    "shortcutTrick": "delta H < 0 and delta S > 0 => delta G always negative."
  },
  {
    "id": "neet-s1-che-56",
    "track": "NEET",
    "subject": "Chemistry",
    "chapterId": "neet-set01-56",
    "chapterName": "Equilibrium - Le Chatelier",
    "ncertRef": "NCERT 2026-27 (Equilibrium - Le Chatelier)",
    "yearTag": "NEET 2020",
    "format": "MCQ",
    "difficulty": "Moderate",
    "prompt": "For the exothermic reaction N2(g) + 3 H2(g) <=> 2 NH3(g) (delta H = -92 kJ), the yield of ammonia (NH3) can be maximized by:",
    "options": [
      "Increasing pressure and decreasing temperature",
      "Decreasing pressure and increasing temperature",
      "Increasing temperature at constant pressure",
      "Adding an inert gas at constant pressure"
    ],
    "correctIndex": 0,
    "solutionSteps": [
      "By Le Chatelier principle, an exothermic reaction (delta H < 0) shifts forward on decreasing temperature.",
      "The forward reaction involves a decrease in moles of gas (4 moles -> 2 moles), so increasing pressure shifts equilibrium towards fewer gas moles (forward)."
    ],
    "hinglishMentorNote": "Haber process me high pressure aur low/moderate temperature NH3 yield ko maximize karte hain. Isliye Option (A) bilkul sahi answer hai.",
    "shortcutTrick": "delta n < 0 => High Pressure; Exothermic => Low Temperature."
  },
  {
    "id": "neet-s1-che-57",
    "track": "NEET",
    "subject": "Chemistry",
    "chapterId": "neet-set01-57",
    "chapterName": "Ionic Equilibrium - Buffer",
    "ncertRef": "NCERT 2026-27 (Ionic Equilibrium - Buffer)",
    "yearTag": "NEET 2022",
    "format": "MCQ",
    "difficulty": "Tough",
    "prompt": "The pH of a buffer solution prepared by mixing 0.1 M CH3COOH and 0.1 M CH3COONa is (pKa of CH3COOH = 4.74):",
    "options": [
      "4.74",
      "5.74",
      "3.74",
      "7.00"
    ],
    "correctIndex": 0,
    "solutionSteps": [
      "Henderson-Hasselbalch equation for acidic buffer: pH = pKa + log([Salt] / [Acid]).",
      "Given [Salt] = [Acid] = 0.1 M, so [Salt] / [Acid] = 1.",
      "log(1) = 0. Therefore, pH = pKa + 0 = 4.74."
    ],
    "hinglishMentorNote": "Jab salt aur acid ki concentration equal hoti hai toh pH exact pKa ke barabar ho jata hai. Isliye Option (A) bilkul sahi answer hai.",
    "shortcutTrick": "[Salt] = [Acid] => pH = pKa = 4.74."
  },
  {
    "id": "neet-s1-che-58",
    "track": "NEET",
    "subject": "Chemistry",
    "chapterId": "neet-set01-58",
    "chapterName": "Solutions - Colligative Property",
    "ncertRef": "NCERT 2026-27 (Solutions - Colligative Property)",
    "yearTag": "NEET 2021",
    "format": "MCQ",
    "difficulty": "Easy",
    "prompt": "Which of the following 0.10 M aqueous solutions will exhibit the highest elevation in boiling point?",
    "options": [
      "0.10 M Al2(SO4)3",
      "0.10 M NaCl",
      "0.10 M Glucose",
      "0.10 M BaCl2"
    ],
    "correctIndex": 0,
    "solutionSteps": [
      "Elevation in boiling point delta Tb = i * Kb * m.",
      "van't Hoff factor i for complete dissociation: Al2(SO4)3 -> 2 Al^3+ + 3 SO4^2- (i = 5).",
      "BaCl2 (i = 3), NaCl (i = 2), Glucose (i = 1).",
      "Since Al2(SO4)3 has highest i = 5, its effective solute concentration (i * m = 0.5 M) and delta Tb is highest."
    ],
    "hinglishMentorNote": "Elevation in boiling point direct van't Hoff factor \"i\" par depend karta hai: Al2(SO4)3 me i = 5! Isliye Option (A) bilkul sahi answer hai.",
    "shortcutTrick": "Al2(SO4)3 has i = 5 => highest i*m => highest delta Tb."
  },
  {
    "id": "neet-s1-che-59",
    "track": "NEET",
    "subject": "Chemistry",
    "chapterId": "neet-set01-59",
    "chapterName": "Electrochemistry - Nernst Equation",
    "ncertRef": "NCERT 2026-27 (Electrochemistry - Nernst Equation)",
    "yearTag": "NEET 2023",
    "format": "MCQ",
    "difficulty": "Moderate",
    "prompt": "For the standard cell reaction Zn(s) + Cu^2+(aq) -> Zn^2+(aq) + Cu(s), E_cell_deg = 1.10 V. The equilibrium constant Kc for this reaction at 298 K is of the order of:",
    "options": [
      "10^37",
      "10^18",
      "10^2",
      "10^-37"
    ],
    "correctIndex": 0,
    "solutionSteps": [
      "Relation between E_deg and equilibrium constant: E_cell_deg = (0.0591 / n) * log(Kc).",
      "Here n = 2 electrons transferred. 1.10 = (0.0591 / 2) * log(Kc) = 0.02955 * log(Kc).",
      "log(Kc) = 1.10 / 0.02955 ~ 37.2 => Kc ~ 10^37."
    ],
    "hinglishMentorNote": "Zn-Cu Daniell cell ka equilibrium constant enormous (~10^37) hota hai. Isliye Option (A) bilkul sahi answer hai.",
    "shortcutTrick": "log(Kc) = n * E_deg / 0.0591 = 2 * 1.10 / 0.0591 ~ 37.2 => Kc ~ 10^37."
  },
  {
    "id": "neet-s1-che-60",
    "track": "NEET",
    "subject": "Chemistry",
    "chapterId": "neet-set01-60",
    "chapterName": "Chemical Kinetics - Half Life",
    "ncertRef": "NCERT 2026-27 (Chemical Kinetics - Half Life)",
    "yearTag": "NEET 2024",
    "format": "MCQ",
    "difficulty": "Tough",
    "prompt": "For a first order reaction, the time required for 99.9% completion is related to its half-life (t1/2) by:",
    "options": [
      "t_99.9% = 10 * t_1/2",
      "t_99.9% = 3 * t_1/2",
      "t_99.9% = 2 * t_1/2",
      "t_99.9% = 5 * t_1/2"
    ],
    "correctIndex": 0,
    "solutionSteps": [
      "For first order reaction: t = (2.303 / k) * log(a / (a - x)). For 99.9% completion, [A] = 0.001 a.",
      "t_99.9% = (2.303 / k) * log(1000) = (2.303 / k) * 3 = 6.909 / k.",
      "Since t_1/2 = 0.693 / k, we find t_99.9% / t_1/2 = 6.909 / 0.693 = 10.",
      "Therefore, t_99.9% = 10 * t_1/2."
    ],
    "hinglishMentorNote": "Standard result yaad rakhein: t_99.9% = 10 * t_1/2 aur t_99% = 2 * t_90%. Isliye Option (A) bilkul sahi answer hai.",
    "shortcutTrick": "t_99.9% = 10 * t_1/2 directly."
  },
  {
    "id": "neet-s1-che-61",
    "track": "NEET",
    "subject": "Chemistry",
    "chapterId": "neet-set01-61",
    "chapterName": "d- and f-Block Elements",
    "ncertRef": "NCERT 2026-27 (d- and f-Block Elements)",
    "yearTag": "NEET 2022",
    "format": "MCQ",
    "difficulty": "Easy",
    "prompt": "Which of the following 3d series transition metal ions is colorless in aqueous solution due to absence of d-d electronic transitions?",
    "options": [
      "Sc^3+ and Zn^2+",
      "Cu^2+ and Fe^2+",
      "Cr^3+ and Mn^2+",
      "Ti^3+ and V^3+"
    ],
    "correctIndex": 0,
    "solutionSteps": [
      "Scandium (Z = 21): Sc^3+ configuration is [Ar] 3d^0 (completely empty d-subshell).",
      "Zinc (Z = 30): Zn^2+ configuration is [Ar] 3d^10 (completely filled d-subshell).",
      "In both 3d^0 and 3d^10 ions, d-d electron transition is impossible, rendering their aqueous solutions colorless."
    ],
    "hinglishMentorNote": "d-d transition ke liye d subshell me 1 se 9 electrons hone zaroori hain. d0 aur d10 colorless hote hain. Isliye Option (A) bilkul sahi answer hai.",
    "shortcutTrick": "d0 (Sc^3+) and d10 (Zn^2+) ions have no d-d transition => Colorless."
  },
  {
    "id": "neet-s1-che-62",
    "track": "NEET",
    "subject": "Chemistry",
    "chapterId": "neet-set01-62",
    "chapterName": "Coordination Compounds - IUPAC",
    "ncertRef": "NCERT 2026-27 (Coordination Compounds - IUPAC)",
    "yearTag": "NEET 2021",
    "format": "MCQ",
    "difficulty": "Moderate",
    "prompt": "The IUPAC name of the complex compound [Co(NH3)5(CO3)]Cl is:",
    "options": [
      "Pentaamminecarbonatocobalt(III) chloride",
      "Carbonatopentaamminecobalt(III) chloride",
      "Pentaamminecarbonatocobalt(II) chloride",
      "Pentaamminechlorocobalt(III) carbonate"
    ],
    "correctIndex": 0,
    "solutionSteps": [
      "Ligands are named alphabetically: ammine comes before carbonato.",
      "Co oxidation state: x + 5(0) + (-2) + (-1) = 0 => x = +3.",
      "The cation is a complex, so metal retains its regular English name: cobalt(III).",
      "Correct name: Pentaamminecarbonatocobalt(III) chloride."
    ],
    "hinglishMentorNote": "Ligands alphabetical order me likhe jaate hain: ammine (NH3) pehle, carbonato (CO3^2-) baad me. Co ka charge +3 hai. Isliye Option (A) bilkul sahi answer hai.",
    "shortcutTrick": "Alphabetical: ammine -> carbonato, Co(III) => Pentaamminecarbonatocobalt(III) chloride."
  },
  {
    "id": "neet-s1-che-63",
    "track": "NEET",
    "subject": "Chemistry",
    "chapterId": "neet-set01-63",
    "chapterName": "Coordination - Crystal Field",
    "ncertRef": "NCERT 2026-27 (Coordination - Crystal Field)",
    "yearTag": "NEET 2023",
    "format": "MCQ",
    "difficulty": "Tough",
    "prompt": "In an octahedral crystal field, the d-orbitals split into two sets. The set of orbitals possessing higher energy due to direct axial repulsion from ligands are:",
    "options": [
      "dx2-y2 and dz2 (eg set)",
      "dxy, dyz, and dxz (t2g set)",
      "dxy and dz2",
      "dxz and dyz only"
    ],
    "correctIndex": 0,
    "solutionSteps": [
      "In an octahedral geometry, ligands approach along the x, y, and z Cartesian axes.",
      "The axial orbitals dx2-y2 and dz2 point directly along the axes and experience maximum electrostatic repulsion, splitting to higher energy (eg set).",
      "The non-axial orbitals (dxy, dyz, dxz) point between axes, forming the lower energy t2g set."
    ],
    "hinglishMentorNote": "Octahedral me eg orbitals (dx2-y2, dz2) upar jaate hain (+0.6 delta_o) aur t2g niche aate hain (-0.4 delta_o). Isliye Option (A) bilkul sahi answer hai.",
    "shortcutTrick": "Higher energy in octahedral = eg set (dx2-y2, dz2)."
  },
  {
    "id": "neet-s1-che-64",
    "track": "NEET",
    "subject": "Chemistry",
    "chapterId": "neet-set01-64",
    "chapterName": "GOC - Carbocation Stability",
    "ncertRef": "NCERT 2026-27 (GOC - Carbocation Stability)",
    "yearTag": "NEET 2024",
    "format": "MCQ",
    "difficulty": "Easy",
    "prompt": "Which of the following carbocations is the MOST stable due to resonance stabilization?",
    "options": [
      "Tropylium cation (cycloheptatrienyl cation)",
      "Triphenylmethyl cation (trityl)",
      "tert-Butyl carbocation",
      "Benzyl carbocation"
    ],
    "correctIndex": 0,
    "solutionSteps": [
      "The tropylium cation (C7H7^+) is planar, fully conjugated, and possesses 6 pi electrons (4n + 2 for n = 1).",
      "It is aromatic by Huckel rule, conferring extraordinary thermodynamic stability compared to standard alkyl/allyl carbocations."
    ],
    "hinglishMentorNote": "Tropylium cation aromatic hota hai (6 pi electrons, cyclic planar conjugated), isliye yeh exceptionally stable hai. Isliye Option (A) bilkul sahi answer hai.",
    "shortcutTrick": "Tropylium cation = Aromatic (6 pi e-) => Exceptional stability."
  },
  {
    "id": "neet-s1-che-65",
    "track": "NEET",
    "subject": "Chemistry",
    "chapterId": "neet-set01-65",
    "chapterName": "GOC - Acidity of Carboxylic Acids",
    "ncertRef": "NCERT 2026-27 (GOC - Acidity of Carboxylic Acids)",
    "yearTag": "NEET 2022",
    "format": "MCQ",
    "difficulty": "Moderate",
    "prompt": "The correct increasing order of acidic strength among the following substituted acetic acids is:",
    "options": [
      "CH3COOH < ClCH2COOH < Cl2CHCOOH < Cl3CCOOH",
      "Cl3CCOOH < Cl2CHCOOH < ClCH2COOH < CH3COOH",
      "ClCH2COOH < CH3COOH < Cl2CHCOOH < Cl3CCOOH",
      "CH3COOH < Cl3CCOOH < Cl2CHCOOH < ClCH2COOH"
    ],
    "correctIndex": 0,
    "solutionSteps": [
      "Chlorine is an electronegative halogen exerting a strong electron-withdrawing inductive effect (-I effect).",
      "-I effect disperses the negative charge on the carboxylate anion, stabilizing it and enhancing acidity.",
      "Acidity increases directly with number of chlorine substituents: CH3COOH < ClCH2COOH < Cl2CHCOOH < Cl3CCOOH."
    ],
    "hinglishMentorNote": "-I effect conjugate base (anion) ko stabilize karta hai. Jitne zyada -I groups, utna zyada acidic nature. Isliye Option (A) bilkul sahi answer hai.",
    "shortcutTrick": "More -I groups = stronger acid: CH3COOH < ClCH2COOH < Cl2CHCOOH < Cl3CCOOH."
  },
  {
    "id": "neet-s1-che-66",
    "track": "NEET",
    "subject": "Chemistry",
    "chapterId": "neet-set01-66",
    "chapterName": "Hydrocarbons - Ozonolysis",
    "ncertRef": "NCERT 2026-27 (Hydrocarbons - Ozonolysis)",
    "yearTag": "NEET 2021",
    "format": "MCQ",
    "difficulty": "Tough",
    "prompt": "Ozonolysis of an alkene followed by Zn/H2O cleavage gives acetone and formaldehyde as products. The alkene is:",
    "options": [
      "2-Methylprop-1-ene (isobutylene)",
      "But-2-ene",
      "But-1-ene",
      "2-Methylbut-2-ene"
    ],
    "correctIndex": 0,
    "solutionSteps": [
      "Acetone is CH3-C(=O)-CH3 and formaldehyde is H-C(=O)-H.",
      "To find original alkene, join the two carbonyl carbons with a double bond: (CH3)2C=CH2.",
      "This structure is 2-methylprop-1-ene (isobutylene)."
    ],
    "hinglishMentorNote": "Ozonolysis trick: Dono carbonyl oxygen hata kar dono carbons ko double bond se jod do! Isliye Option (A) bilkul sahi answer hai.",
    "shortcutTrick": "(CH3)2C=O + O=CH2 => (CH3)2C=CH2 (2-methylprop-1-ene)."
  },
  {
    "id": "neet-s1-che-67",
    "track": "NEET",
    "subject": "Chemistry",
    "chapterId": "neet-set01-67",
    "chapterName": "Haloalkanes - SN2 Mechanism",
    "ncertRef": "NCERT 2026-27 (Haloalkanes - SN2 Mechanism)",
    "yearTag": "NEET 2023",
    "format": "MCQ",
    "difficulty": "Easy",
    "prompt": "In an SN2 nucleophilic substitution reaction at an asymmetric carbon centre, the reaction proceeds with:",
    "options": [
      "100% Inversion of configuration (Walden inversion)",
      "Complete racemization (50% D + 50% L)",
      "Retention of configuration",
      "Partial racemization with retention"
    ],
    "correctIndex": 0,
    "solutionSteps": [
      "SN2 reactions proceed via a concerted single-step mechanism where nucleophile attacks from 180 deg opposite (backside) to the leaving group.",
      "This backside attack leads to complete umbrella-like inversion of spatial configuration (Walden Inversion)."
    ],
    "hinglishMentorNote": "SN2 = Backside attack = 100% Walden Inversion. Jabki SN1 me carbocation banta hai aur Racemization hoti hai. Isliye Option (A) bilkul sahi answer hai.",
    "shortcutTrick": "SN2 = Complete Inversion of configuration."
  },
  {
    "id": "neet-s1-che-68",
    "track": "NEET",
    "subject": "Chemistry",
    "chapterId": "neet-set01-68",
    "chapterName": "Alcohols & Phenols - Reimer Tiemann",
    "ncertRef": "NCERT 2026-27 (Alcohols & Phenols - Reimer Tiemann)",
    "yearTag": "NEET 2022",
    "format": "MCQ",
    "difficulty": "Moderate",
    "prompt": "Reaction of phenol with chloroform (CHCl3) in presence of aqueous NaOH at 340 K followed by acidification produces:",
    "options": [
      "Salicylaldehyde (2-hydroxybenzaldehyde)",
      "Salicylic acid",
      "Benzoic acid",
      "Chlorobenzene"
    ],
    "correctIndex": 0,
    "solutionSteps": [
      "This is the classic Reimer-Tiemann reaction.",
      "Phenol reacts with chloroform and aqueous alkali via a dichlorocarbene (:CCl2) intermediate to introduce an ortho-CHO group, yielding salicylaldehyde."
    ],
    "hinglishMentorNote": "Phenol + CHCl3/NaOH = Salicylaldehyde (Reimer-Tiemann). Agar CCl4/NaOH hota toh Salicylic acid banta (Kolbe-like). Isliye Option (A) bilkul sahi answer hai.",
    "shortcutTrick": "Phenol + CHCl3/NaOH -> Salicylaldehyde."
  },
  {
    "id": "neet-s1-che-69",
    "track": "NEET",
    "subject": "Chemistry",
    "chapterId": "neet-set01-69",
    "chapterName": "Aldehydes - Cannizzaro Reaction",
    "ncertRef": "NCERT 2026-27 (Aldehydes - Cannizzaro Reaction)",
    "yearTag": "NEET 2021",
    "format": "MCQ",
    "difficulty": "Tough",
    "prompt": "Which of the following aldehydes will undergo Cannizzaro reaction upon heating with concentrated (50%) NaOH solution?",
    "options": [
      "Benzaldehyde and Formaldehyde",
      "Acetaldehyde",
      "Propionaldehyde",
      "Acetone"
    ],
    "correctIndex": 0,
    "solutionSteps": [
      "Cannizzaro reaction is shown exclusively by aldehydes having NO alpha-hydrogen atoms.",
      "Both Benzaldehyde (C6H5CHO) and Formaldehyde (HCHO) lack alpha-hydrogens, undergoing disproportionation to alcohol and carboxylate salt."
    ],
    "hinglishMentorNote": "Cannizzaro = No alpha-hydrogen (HCHO, PhCHO, (CH3)3C-CHO). Alpha-hydrogen wale Aldol condensation karte hain. Isliye Option (A) bilkul sahi answer hai.",
    "shortcutTrick": "No alpha-H => Cannizzaro reaction (Benzaldehyde & Formaldehyde)."
  },
  {
    "id": "neet-s1-che-70",
    "track": "NEET",
    "subject": "Chemistry",
    "chapterId": "neet-set01-70",
    "chapterName": "Amines - Carbylamine Test",
    "ncertRef": "NCERT 2026-27 (Amines - Carbylamine Test)",
    "yearTag": "NEET 2024",
    "format": "MCQ",
    "difficulty": "Easy",
    "prompt": "The Carbylamine test (isocyanide test) used to identify primary amines involves heating the amine with:",
    "options": [
      "Chloroform and alcoholic KOH",
      "Carbon tetrachloride and aqueous NaOH",
      "Nitrous acid (HNO2)",
      "Benzoyl chloride"
    ],
    "correctIndex": 0,
    "solutionSteps": [
      "Primary amines (both aliphatic and aromatic) react with chloroform (CHCl3) and alcoholic KOH on gentle heating to form foul-smelling isocyanides (carbylamines).",
      "Secondary and tertiary amines do not show this reaction."
    ],
    "hinglishMentorNote": "Carbylamine test sirf 1 degree (primary) amines dete hain: R-NH2 + CHCl3 + 3 alc. KOH -> R-NC (foul smell) + 3 KCl + 3 H2O. Isliye Option (A) bilkul sahi answer hai.",
    "shortcutTrick": "Carbylamine test reagents: CHCl3 + alc. KOH (detects 1 deg amine)."
  },
  {
    "id": "neet-s1-che-71",
    "track": "NEET",
    "subject": "Chemistry",
    "chapterId": "neet-set01-71",
    "chapterName": "Biomolecules - DNA Bases",
    "ncertRef": "NCERT 2026-27 (Biomolecules - DNA Bases)",
    "yearTag": "NEET 2023",
    "format": "MCQ",
    "difficulty": "Moderate",
    "prompt": "Which of the following nitrogenous bases is present in RNA but ABSENT in DNA?",
    "options": [
      "Uracil",
      "Thymine",
      "Guanine",
      "Cytosine"
    ],
    "correctIndex": 0,
    "solutionSteps": [
      "DNA contains four bases: Adenine (A), Guanine (G), Cytosine (C), and Thymine (T).",
      "RNA contains Adenine (A), Guanine (G), Cytosine (C), and Uracil (U) instead of Thymine."
    ],
    "hinglishMentorNote": "DNA me Thymine hota hai aur RNA me Thymine ki jagah Uracil aata hai. Simple direct NCERT fact! Isliye Option (A) bilkul sahi answer hai.",
    "shortcutTrick": "RNA contains Uracil instead of Thymine."
  },
  {
    "id": "neet-s1-che-72",
    "track": "NEET",
    "subject": "Chemistry",
    "chapterId": "neet-set01-72",
    "chapterName": "Structure of Atom",
    "ncertRef": "NCERT 2026-27 (Structure of Atom)",
    "yearTag": "NEET 2023",
    "format": "MCQ",
    "difficulty": "Tough",
    "prompt": "The maximum number of electrons that can be accommodated in an orbital with principal quantum number n = 4 is:",
    "options": [
      "32",
      "16",
      "8",
      "64"
    ],
    "correctIndex": 0,
    "solutionSteps": [
      "Total number of orbitals in a shell = n^2 = 4^2 = 16.",
      "Maximum electrons in shell = 2 n^2 = 2 * 16 = 32."
    ],
    "hinglishMentorNote": "Shell me 2n^2 electrons hote hain. Isliye Option (A) bilkul sahi answer hai.",
    "shortcutTrick": "2n^2 = 2 * 16 = 32."
  },
  {
    "id": "neet-s1-che-73",
    "track": "NEET",
    "subject": "Chemistry",
    "chapterId": "neet-set01-73",
    "chapterName": "Chemical Kinetics",
    "ncertRef": "NCERT 2026-27 (Chemical Kinetics)",
    "yearTag": "NEET 2023",
    "format": "MCQ",
    "difficulty": "Easy",
    "prompt": "The rate constant k of a reaction has units mol L^-1 s^-1. The order of the reaction is:",
    "options": [
      "Zero order",
      "First order",
      "Second order",
      "Third order"
    ],
    "correctIndex": 0,
    "solutionSteps": [
      "The general unit for the rate constant k of an n-th order reaction is: (mol / L)^(1 - n) * s^-1.",
      "Given the unit of k is mol L^-1 s^-1 = (mol / L)^1 * s^-1.",
      "Equating the exponents: 1 - n = 1, which gives n = 0, confirming a zero-order reaction."
    ],
    "hinglishMentorNote": "Jab rate constant ka unit aur reaction rate ka unit same ho (mol L^-1 s^-1), toh reaction hamesha zero order hoti hai. Isliye Option (A) bilkul sahi hai.",
    "shortcutTrick": "Unit of k = (mol/L)^(1 - n) * s^-1. Agar power 1 hai toh order n = 0!"
  },
  {
    "id": "neet-s1-che-74",
    "track": "NEET",
    "subject": "Chemistry",
    "chapterId": "neet-set01-74",
    "chapterName": "Equilibrium - pH",
    "ncertRef": "NCERT 2026-27 (Equilibrium - pH)",
    "yearTag": "NEET 2023",
    "format": "MCQ",
    "difficulty": "Moderate",
    "prompt": "The pH of a 10^-8 M aqueous solution of hydrochloric acid (HCl) at 25 deg C is:",
    "options": [
      "Between 6.95 and 7.00",
      "Exact 8.0",
      "Exact 6.0",
      "Exact 7.0"
    ],
    "correctIndex": 0,
    "solutionSteps": [
      "HCl is an acid, so pH must be < 7.",
      "Total [H+] = [H+]_HCl + [H+]_water = 10^-8 + 10^-7 = 1.1 * 10^-7 M.",
      "pH = -log(1.1 * 10^-7) ~ 6.96."
    ],
    "hinglishMentorNote": "Acidic solution ka pH kabhi 7 se zyada (8) nahi ho sakta! Water ke H+ ko add karna zaroori hai. Isliye Option (A) bilkul sahi answer hai.",
    "shortcutTrick": "Acid in dilute solution has pH slightly less than 7 (~6.96)."
  },
  {
    "id": "neet-s1-che-75",
    "track": "NEET",
    "subject": "Chemistry",
    "chapterId": "neet-set01-75",
    "chapterName": "Electrochemistry",
    "ncertRef": "NCERT 2026-27 (Electrochemistry)",
    "yearTag": "NEET 2023",
    "format": "MCQ",
    "difficulty": "Tough",
    "prompt": "How many Faradays of electricity are required to reduce 1 mole of MnO4^- into Mn^2+ in acidic medium?",
    "options": [
      "5 F",
      "1 F",
      "3 F",
      "2 F"
    ],
    "correctIndex": 0,
    "solutionSteps": [
      "Reduction half reaction: MnO4^- + 8 H+ + 5 e- -> Mn^2+ + 4 H2O.",
      "5 moles of electrons are required per mole of MnO4^-, which corresponds to 5 Faradays of charge."
    ],
    "hinglishMentorNote": "Oxidation state change +7 se +2 (difference = 5 electrons = 5 F). Isliye Option (A) bilkul sahi answer hai.",
    "shortcutTrick": "+7 to +2 = 5 e- = 5 F."
  },
  {
    "id": "neet-s1-che-76",
    "track": "NEET",
    "subject": "Chemistry",
    "chapterId": "neet-set01-76",
    "chapterName": "Solutions - Raoult Law",
    "ncertRef": "NCERT 2026-27 (Solutions - Raoult Law)",
    "yearTag": "NEET 2023",
    "format": "MCQ",
    "difficulty": "Easy",
    "prompt": "An ideal solution is formed when two volatile liquids A and B are mixed. Which of the following conditions is satisfied?",
    "options": [
      "delta H_mix = 0 and delta V_mix = 0",
      "delta H_mix > 0 and delta V_mix > 0",
      "delta H_mix < 0 and delta V_mix < 0",
      "delta S_mix = 0"
    ],
    "correctIndex": 0,
    "solutionSteps": [
      "For an ideal solution, intermolecular attractions between A-B are identical to A-A and B-B.",
      "Hence delta H_mixing = 0 and delta V_mixing = 0."
    ],
    "hinglishMentorNote": "Ideal solution me enthalpy aur volume change zero hote hain. Isliye Option (A) bilkul sahi answer hai.",
    "shortcutTrick": "Ideal solution: delta H_mix = 0, delta V_mix = 0."
  },
  {
    "id": "neet-s1-che-77",
    "track": "NEET",
    "subject": "Chemistry",
    "chapterId": "neet-set01-77",
    "chapterName": "Thermodynamics",
    "ncertRef": "NCERT 2026-27 (Thermodynamics)",
    "yearTag": "NEET 2023",
    "format": "MCQ",
    "difficulty": "Moderate",
    "prompt": "For an isolated system, the change in entropy (delta S) for a spontaneous process is:",
    "options": [
      "delta S > 0 (always positive)",
      "delta S < 0",
      "delta S = 0",
      "delta S can be positive or negative"
    ],
    "correctIndex": 0,
    "solutionSteps": [
      "An isolated system cannot exchange energy or matter with its surroundings, meaning delta S_surroundings = 0.",
      "According to the Second Law of Thermodynamics, all spontaneous natural processes are accompanied by a net increase in entropy (delta S_total > 0).",
      "Since delta S_total = delta S_system + delta S_surroundings and delta S_surroundings = 0, it follows that delta S_system > 0 (always positive)."
    ],
    "hinglishMentorNote": "Isolated system me bahar se koi heat exchange nahi hota, isliye spontaneous process me entropy hamesha badhti hai (delta S > 0). Isliye Option (A) bilkul sahi hai.",
    "shortcutTrick": "Isolated system ya Universe ke liye spontaneous process me delta S hamesha > 0 hota hai!"
  },
  {
    "id": "neet-s1-che-78",
    "track": "NEET",
    "subject": "Chemistry",
    "chapterId": "neet-set01-78",
    "chapterName": "d-Block - Lanthanoid",
    "ncertRef": "NCERT 2026-27 (d-Block - Lanthanoid)",
    "yearTag": "NEET 2023",
    "format": "MCQ",
    "difficulty": "Tough",
    "prompt": "The steady decrease in atomic and ionic radii of lanthanoids with increasing atomic number is known as:",
    "options": [
      "Lanthanoid contraction",
      "Actinoid contraction",
      "Shielding effect",
      "Inert pair effect"
    ],
    "correctIndex": 0,
    "solutionSteps": [
      "In the lanthanoid series (from La to Lu), successive electrons enter the deep inner 4f subshell with increasing atomic number.",
      "The 4f electrons have highly diffused shapes and exhibit very poor shielding effect against the growing positive nuclear charge.",
      "This poor screening causes the outer electrons to experience a greater effective nuclear charge, leading to a steady decrease in atomic and ionic radii known as Lanthanoid Contraction."
    ],
    "hinglishMentorNote": "Lanthanoids me 4f electrons ki poor shielding ki wajah se nuclear charge badhta hai aur size lagatar ghat ta hai, jise lanthanoid contraction kehte hain. Isliye Option (A) bilkul sahi hai.",
    "shortcutTrick": "Poor shielding of 4f electrons = Lanthanoid Contraction (Zr aur Hf ke same size ka reason)!"
  },
  {
    "id": "neet-s1-che-79",
    "track": "NEET",
    "subject": "Chemistry",
    "chapterId": "neet-set01-79",
    "chapterName": "Amines - Basicity",
    "ncertRef": "NCERT 2026-27 (Amines - Basicity)",
    "yearTag": "NEET 2023",
    "format": "MCQ",
    "difficulty": "Easy",
    "prompt": "The correct order of basic strength of methyl substituted amines in aqueous solution is:",
    "options": [
      "(CH3)2NH > CH3NH2 > (CH3)3N > NH3",
      "(CH3)3N > (CH3)2NH > CH3NH2 > NH3",
      "CH3NH2 > (CH3)2NH > (CH3)3N > NH3",
      "(CH3)2NH > (CH3)3N > CH3NH2 > NH3"
    ],
    "correctIndex": 0,
    "solutionSteps": [
      "In aqueous solution, basicity is governed by combination of inductive effect, solvation energy, and steric hindrance.",
      "For methyl group: 2 deg > 1 deg > 3 deg > NH3 (Order: 213)."
    ],
    "hinglishMentorNote": "Methyl ke liye 213 rule yaad rakho: Secondary > Primary > Tertiary > NH3. Isliye Option (A) bilkul sahi answer hai.",
    "shortcutTrick": "Methyl amine aqueous: 213 order ((CH3)2NH > CH3NH2 > (CH3)3N)."
  },
  {
    "id": "neet-s1-che-80",
    "track": "NEET",
    "subject": "Chemistry",
    "chapterId": "neet-set01-80",
    "chapterName": "Coordination - Synergic Bonding",
    "ncertRef": "NCERT 2026-27 (Coordination - Synergic Bonding)",
    "yearTag": "NEET 2023",
    "format": "MCQ",
    "difficulty": "Moderate",
    "prompt": "In metal carbonyls, the metal-carbon bond possesses both sigma and pi character due to:",
    "options": [
      "Synergic bonding (back bonding)",
      "Hydrogen bonding",
      "Ionic bonding only",
      "Coordinate covalent bonding only"
    ],
    "correctIndex": 0,
    "solutionSteps": [
      "Carbon monoxide donates lone pair to vacant metal d-orbital forming a sigma bond.",
      "Filled metal d-orbitals back-donate electron density into pi* antibonding orbitals of CO forming a pi bond (Synergic back-bonding)."
    ],
    "hinglishMentorNote": "Synergic bonding M-C bond ko majboot karti hai aur C-O bond ko kamzor karti hai. Isliye Option (A) bilkul sahi answer hai.",
    "shortcutTrick": "Metal-carbonyl bond = Synergic back-bonding."
  },
  {
    "id": "neet-s1-che-81",
    "track": "NEET",
    "subject": "Chemistry",
    "chapterId": "neet-set01-81",
    "chapterName": "Biomolecules - Proteins",
    "ncertRef": "NCERT 2026-27 (Biomolecules - Proteins)",
    "yearTag": "NEET 2023",
    "format": "MCQ",
    "difficulty": "Tough",
    "prompt": "During denaturation of proteins, which of the following protein structural levels remains INTACT?",
    "options": [
      "Primary structure",
      "Secondary structure",
      "Tertiary structure",
      "Quaternary structure"
    ],
    "correctIndex": 0,
    "solutionSteps": [
      "Denaturation disrupts hydrogen bonds and hydrophobic interactions that stabilize secondary, tertiary, and quaternary structures.",
      "The primary structure (covalent peptide bonds between amino acids) remains completely intact."
    ],
    "hinglishMentorNote": "Denaturation me hydrogen bonds toot te hain par peptide bonds nahi toot te, isliye Primary structure bachta hai. Isliye Option (A) bilkul sahi answer hai.",
    "shortcutTrick": "Denaturation destroys 2, 3, 4 deg structures but preserves PRIMARY structure."
  },
  {
    "id": "neet-s1-che-82",
    "track": "NEET",
    "subject": "Chemistry",
    "chapterId": "neet-set01-82",
    "chapterName": "Haloalkanes - Elimination",
    "ncertRef": "NCERT 2026-27 (Haloalkanes - Elimination)",
    "yearTag": "NEET 2023",
    "format": "MCQ",
    "difficulty": "Easy",
    "prompt": "Dehydrohalogenation of 2-bromobutane with alcoholic KOH predominantly produces:",
    "options": [
      "But-2-ene (Saytzeff product)",
      "But-1-ene (Hofmann product)",
      "Butan-2-ol",
      "But-1-yne"
    ],
    "correctIndex": 0,
    "solutionSteps": [
      "According to Saytzeff rule, the predominant alkene in elimination reactions is the one carrying the greater number of alkyl substituents attached to double bond.",
      "2-bromobutane gives but-2-ene (more stable, disubstituted) as major product (81%)."
    ],
    "hinglishMentorNote": "Saytzeff rule: More substituted alkene is the major product. Isliye Option (A) bilkul sahi answer hai.",
    "shortcutTrick": "Saytzeff rule => But-2-ene is major."
  },
  {
    "id": "neet-s1-che-83",
    "track": "NEET",
    "subject": "Chemistry",
    "chapterId": "neet-set01-83",
    "chapterName": "Aldehydes - Aldol Condensation",
    "ncertRef": "NCERT 2026-27 (Aldehydes - Aldol Condensation)",
    "yearTag": "NEET 2023",
    "format": "MCQ",
    "difficulty": "Moderate",
    "prompt": "Which of the following compounds will readily undergo Aldol condensation in presence of dilute NaOH?",
    "options": [
      "CH3CHO (Acetaldehyde)",
      "HCHO (Formaldehyde)",
      "C6H5CHO (Benzaldehyde)",
      "(CH3)3CCHO (Pivalaldehyde)"
    ],
    "correctIndex": 0,
    "solutionSteps": [
      "Aldol condensation requires at least one alpha-hydrogen atom attached to the carbonyl group.",
      "Acetaldehyde (CH3CHO) has 3 alpha-hydrogens, readily forming enolate ion and undergoing aldol condensation."
    ],
    "hinglishMentorNote": "Aldol ke liye alpha-hydrogen hona compulsory hai. CH3CHO me 3 alpha-H hain. Isliye Option (A) bilkul sahi answer hai.",
    "shortcutTrick": "Alpha-hydrogen present => Aldol condensation."
  },
  {
    "id": "neet-s1-che-84",
    "track": "NEET",
    "subject": "Chemistry",
    "chapterId": "neet-set01-84",
    "chapterName": "Alcohols - Lucas Test",
    "ncertRef": "NCERT 2026-27 (Alcohols - Lucas Test)",
    "yearTag": "NEET 2023",
    "format": "MCQ",
    "difficulty": "Tough",
    "prompt": "In Lucas test, an alcohol turns the reagent turbid immediately at room temperature. The alcohol is:",
    "options": [
      "Tertiary alcohol",
      "Secondary alcohol",
      "Primary alcohol",
      "Methanol"
    ],
    "correctIndex": 0,
    "solutionSteps": [
      "Lucas reagent is anhydrous ZnCl2 + conc. HCl.",
      "Tertiary carbocations form instantaneously, producing insoluble alkyl chloride turbidity immediately at room temperature."
    ],
    "hinglishMentorNote": "3 degree alcohol = Immediate turbidity; 2 degree = 5 minutes; 1 degree = Heat required. Isliye Option (A) bilkul sahi answer hai.",
    "shortcutTrick": "Immediate turbidity at room temp = Tertiary (3 deg) alcohol."
  },
  {
    "id": "neet-s1-che-85",
    "track": "NEET",
    "subject": "Chemistry",
    "chapterId": "neet-set01-85",
    "chapterName": "Some Basic Concepts - Molarity",
    "ncertRef": "NCERT 2026-27 (Some Basic Concepts - Molarity)",
    "yearTag": "NEET 2023",
    "format": "MCQ",
    "difficulty": "Easy",
    "prompt": "What is the molarity of a solution containing 4.0 g of NaOH dissolved in enough water to make 250 mL of solution? (Molar mass of NaOH = 40 g/mol):",
    "options": [
      "0.40 M",
      "0.10 M",
      "0.25 M",
      "1.0 M"
    ],
    "correctIndex": 0,
    "solutionSteps": [
      "Moles of NaOH = mass / molar mass = 4.0 / 40 = 0.1 mol.",
      "Volume of solution = 250 mL = 0.250 L.",
      "Molarity M = moles / Volume(L) = 0.1 / 0.250 = 0.40 M."
    ],
    "hinglishMentorNote": "M = (w/M) * (1000 / V_mL) = (4/40) * (1000/250) = 0.1 * 4 = 0.4 M. Isliye Option (A) bilkul sahi answer hai.",
    "shortcutTrick": "M = (4/40) * 4 = 0.4 M."
  },
  {
    "id": "neet-s1-che-86",
    "track": "NEET",
    "subject": "Chemistry",
    "chapterId": "neet-set01-86",
    "chapterName": "Equilibrium Constant Relation",
    "ncertRef": "NCERT 2026-27 (Equilibrium Constant Relation)",
    "yearTag": "NEET 2023",
    "format": "MCQ",
    "difficulty": "Moderate",
    "prompt": "For the reaction PCl5(g) <=> PCl3(g) + Cl2(g), the relation between Kp and Kc is:",
    "options": [
      "Kp = Kc (R T)",
      "Kp = Kc / (R T)",
      "Kp = Kc",
      "Kp = Kc (R T)^2"
    ],
    "correctIndex": 0,
    "solutionSteps": [
      "delta n_g = moles of gaseous products - moles of gaseous reactants = (1 + 1) - 1 = 1.",
      "Kp = Kc (R T)^(delta n_g) = Kc (R T)^1."
    ],
    "hinglishMentorNote": "Kp = Kc(RT)^delta_ng. Isliye Option (A) bilkul sahi answer hai.",
    "shortcutTrick": "delta n_g = 1 => Kp = Kc (RT)."
  },
  {
    "id": "neet-s1-che-87",
    "track": "NEET",
    "subject": "Chemistry",
    "chapterId": "neet-set01-87",
    "chapterName": "Chemical Kinetics - Activation Energy",
    "ncertRef": "NCERT 2026-27 (Chemical Kinetics - Activation Energy)",
    "yearTag": "NEET 2023",
    "format": "MCQ",
    "difficulty": "Tough",
    "prompt": "When a catalyst is added to a chemical reaction, the activation energy (Ea) of the reaction:",
    "options": [
      "Decreases",
      "Increases",
      "Remains unchanged",
      "Becomes zero"
    ],
    "correctIndex": 0,
    "solutionSteps": [
      "According to collision theory and the Arrhenius equation, adding a catalyst provides an alternative reaction pathway with a lower activation energy (Ea).",
      "With a reduced energy barrier, a larger fraction of colliding reactant molecules possess the threshold energy to form products, increasing the reaction rate.",
      "A catalyst decreases activation energy equally for both forward and reverse reactions without altering delta H or the equilibrium constant."
    ],
    "hinglishMentorNote": "Catalyst reaction ko ek naya rasta deta hai jisme activation energy (Ea) kam hoti hai, jisse reaction tez ho jati hai. Isliye Option (A) bilkul sahi hai.",
    "shortcutTrick": "Catalyst lowers Ea, but delta H, delta G, aur equilibrium constant bilkul unperturbed rehte hain!"
  },
  {
    "id": "neet-s1-che-88",
    "track": "NEET",
    "subject": "Chemistry",
    "chapterId": "neet-set01-88",
    "chapterName": "Oxidation Number",
    "ncertRef": "NCERT 2026-27 (Oxidation Number)",
    "yearTag": "NEET 2023",
    "format": "MCQ",
    "difficulty": "Easy",
    "prompt": "The oxidation state of Chromium in Potassium dichromate (K2Cr2O7) is:",
    "options": [
      "+6",
      "+3",
      "+4",
      "+7"
    ],
    "correctIndex": 0,
    "solutionSteps": [
      "Potassium dichromate (K2Cr2O7) is a neutral coordination compound with total charge equal to zero.",
      "Assign known oxidation states: Potassium (K) is an alkali metal with +1, and Oxygen (O) in oxides is -2.",
      "Setting up the algebraic equation: 2*(+1) + 2*(x) + 7*(-2) = 0 => 2 + 2x - 14 = 0 => 2x = 12, giving x = +6."
    ],
    "hinglishMentorNote": "K2Cr2O7 me calculation karne par 2x = +12 yaani har Chromium atom ka oxidation state +6 nikalta hai. Isliye Option (A) bilkul sahi hai.",
    "shortcutTrick": "Dichromate ion (Cr2O7^2-): 2x - 14 = -2 => 2x = +12 => Cr = +6!"
  },
  {
    "id": "neet-s1-che-89",
    "track": "NEET",
    "subject": "Chemistry",
    "chapterId": "neet-set01-89",
    "chapterName": "Solubility Product",
    "ncertRef": "NCERT 2026-27 (Solubility Product)",
    "yearTag": "NEET 2023",
    "format": "MCQ",
    "difficulty": "Moderate",
    "prompt": "For a sparingly soluble salt of type AB2, the relationship between solubility s (mol/L) and solubility product Ksp is:",
    "options": [
      "Ksp = 4 s^3",
      "Ksp = s^2",
      "Ksp = 27 s^4",
      "Ksp = 108 s^5"
    ],
    "correctIndex": 0,
    "solutionSteps": [
      "AB2(s) <=> A^2+ + 2 B^-. [A^2+] = s, [B^-] = 2s.",
      "Ksp = [A^2+] [B^-]^2 = (s) (2s)^2 = 4 s^3."
    ],
    "hinglishMentorNote": "AB2 type salt me Ksp = 4 s^3 hota hai. Isliye Option (A) bilkul sahi answer hai.",
    "shortcutTrick": "Ksp = 4 s^3 for AB2."
  },
  {
    "id": "neet-s1-che-90",
    "track": "NEET",
    "subject": "Chemistry",
    "chapterId": "neet-set01-90",
    "chapterName": "Electrochemical Series",
    "ncertRef": "NCERT 2026-27 (Electrochemical Series)",
    "yearTag": "NEET 2023",
    "format": "MCQ",
    "difficulty": "Tough",
    "prompt": "Standard reduction potentials: E_deg(Zn^2+/Zn) = -0.76 V, E_deg(Fe^2+/Fe) = -0.44 V, E_deg(Cu^2+/Cu) = +0.34 V. The strongest reducing agent is:",
    "options": [
      "Zn",
      "Cu",
      "Fe",
      "Fe^2+"
    ],
    "correctIndex": 0,
    "solutionSteps": [
      "Lower (more negative) the standard reduction potential, higher is the tendency to get oxidized, hence stronger reducing agent.",
      "Zn has the most negative value (-0.76 V), making it the strongest reducing agent."
    ],
    "hinglishMentorNote": "Most negative E_deg = Best reducing agent. Isliye Option (A) bilkul sahi answer hai.",
    "shortcutTrick": "Most negative E_red = strongest reducing agent (Zn)."
  },
  {
    "id": "neet-s1-che-91",
    "track": "NEET",
    "subject": "Chemistry",
    "chapterId": "neet-set01-91",
    "chapterName": "Hybridization in SF6",
    "ncertRef": "NCERT 2026-27 (Hybridization in SF6)",
    "yearTag": "NEET 2023",
    "format": "MCQ",
    "difficulty": "Easy",
    "prompt": "The hybridization of sulfur in sulfur hexafluoride (SF6) molecule and its geometry are:",
    "options": [
      "sp3d2, Octahedral",
      "sp3d, Trigonal bipyramidal",
      "sp3d3, Pentagonal bipyramidal",
      "dsp2, Square planar"
    ],
    "correctIndex": 0,
    "solutionSteps": [
      "Sulfur has 6 valence electrons, forming 6 single bonds with Fluorine. Steric number = 6.",
      "Hybridization is sp3d2 with regular octahedral geometry."
    ],
    "hinglishMentorNote": "SF6 me 6 bond pairs aur zero lone pairs hote hain: sp3d2 octahedral. Isliye Option (A) bilkul sahi answer hai.",
    "shortcutTrick": "SF6 = sp3d2, Octahedral."
  },
  {
    "id": "neet-s1-che-92",
    "track": "NEET",
    "subject": "Chemistry",
    "chapterId": "neet-set01-92",
    "chapterName": "Hydrogen Bonding",
    "ncertRef": "NCERT 2026-27 (Hydrogen Bonding)",
    "yearTag": "NEET 2023",
    "format": "MCQ",
    "difficulty": "Moderate",
    "prompt": "Which of the following molecules exhibits intramolecular hydrogen bonding?",
    "options": [
      "o-Nitrophenol",
      "p-Nitrophenol",
      "Water",
      "Ethanol"
    ],
    "correctIndex": 0,
    "solutionSteps": [
      "In o-nitrophenol, the -OH and -NO2 groups are in close proximity, forming a 6-membered intramolecular H-bonded ring (chelation).",
      "p-nitrophenol exhibits intermolecular H-bonding."
    ],
    "hinglishMentorNote": "o-nitrophenol has intramolecular H-bonding (isliye volatile and steam-distillable). Isliye Option (A) bilkul sahi answer hai.",
    "shortcutTrick": "o-nitrophenol = intramolecular H-bonding."
  },
  {
    "id": "neet-s1-che-93",
    "track": "NEET",
    "subject": "Chemistry",
    "chapterId": "neet-set01-93",
    "chapterName": "Markovnikov Rule",
    "ncertRef": "NCERT 2026-27 (Markovnikov Rule)",
    "yearTag": "NEET 2023",
    "format": "MCQ",
    "difficulty": "Tough",
    "prompt": "Addition of HBr to propene in the absence of peroxides yields predominantly:",
    "options": [
      "2-Bromopropane (isopropyl bromide)",
      "1-Bromopropane (propyl bromide)",
      "Propane",
      "2,2-Dibromopropane"
    ],
    "correctIndex": 0,
    "solutionSteps": [
      "By Markovnikov rule, the electrophile H+ adds to the carbon with more hydrogens, generating more stable 2 degree carbocation.",
      "Bromide ion then attacks to yield 2-bromopropane as major product."
    ],
    "hinglishMentorNote": "Markovnikov rule: Negative part wahan judta hai jahan kam hydrogens hon. Isliye Option (A) bilkul sahi answer hai.",
    "shortcutTrick": "Propene + HBr -> 2-bromopropane."
  },
  {
    "id": "neet-s1-che-94",
    "track": "NEET",
    "subject": "Chemistry",
    "chapterId": "neet-set01-94",
    "chapterName": "Phenol Acidity",
    "ncertRef": "NCERT 2026-27 (Phenol Acidity)",
    "yearTag": "NEET 2023",
    "format": "MCQ",
    "difficulty": "Easy",
    "prompt": "Which of the following substituted phenols is the MOST acidic?",
    "options": [
      "2,4,6-Trinitrophenol (Picric acid)",
      "p-Nitrophenol",
      "o-Nitrophenol",
      "Phenol"
    ],
    "correctIndex": 0,
    "solutionSteps": [
      "Nitro groups (-NO2) are powerful electron-withdrawing groups (-M and -I effects).",
      "With three nitro groups stabilizing the phenoxide anion, picric acid has pKa ~ 0.38, being strongly acidic."
    ],
    "hinglishMentorNote": "Picric acid strong acid hota hai due to three -NO2 groups. Isliye Option (A) bilkul sahi answer hai.",
    "shortcutTrick": "Picric acid is most acidic (pKa < 1)."
  },
  {
    "id": "neet-s1-che-95",
    "track": "NEET",
    "subject": "Chemistry",
    "chapterId": "neet-set01-95",
    "chapterName": "Hoffmann Bromamide Degradation",
    "ncertRef": "NCERT 2026-27 (Hoffmann Bromamide Degradation)",
    "yearTag": "NEET 2023",
    "format": "MCQ",
    "difficulty": "Moderate",
    "prompt": "Hoffmann bromamide degradation of propanamide (CH3CH2CONH2) yields:",
    "options": [
      "Ethanamine (CH3CH2NH2)",
      "Propanamine",
      "Methanamine",
      "Ethanoic acid"
    ],
    "correctIndex": 0,
    "solutionSteps": [
      "Hoffmann bromamide degradation converts an amide (R-CONH2) into a primary amine with ONE LESS carbon atom (R-NH2).",
      "Propanamide (3 carbons) gives Ethanamine (2 carbons)."
    ],
    "hinglishMentorNote": "Hoffmann bromamide me 1 carbon kam ho jata hai (step-down reaction)! Isliye Option (A) bilkul sahi answer hai.",
    "shortcutTrick": "Amide to amine with 1 less carbon: Propanamide -> Ethanamine."
  },
  {
    "id": "neet-s1-che-96",
    "track": "NEET",
    "subject": "Chemistry",
    "chapterId": "neet-set01-96",
    "chapterName": "Diazonium Salts Coupling",
    "ncertRef": "NCERT 2026-27 (Diazonium Salts Coupling)",
    "yearTag": "NEET 2023",
    "format": "MCQ",
    "difficulty": "Tough",
    "prompt": "Benzene diazonium chloride reacts with phenol in alkaline medium (pH 9-10) to form:",
    "options": [
      "p-Hydroxyazobenzene (orange dye)",
      "Aniline",
      "Chlorobenzene",
      "Phenol"
    ],
    "correctIndex": 0,
    "solutionSteps": [
      "According to NCERT Amines (Diazonium Salts), benzene diazonium chloride couples with phenol in mildly basic medium (pH 9 to 10).",
      "Under alkaline conditions, phenol is converted into the strongly activating phenoxide ion, which directs electrophilic substitution to its para position.",
      "The resulting azo coupling product is p-hydroxyazobenzene, an orange-colored azo dye."
    ],
    "hinglishMentorNote": "Basic medium (pH 9-10) me phenol phenoxide ion ban kar diazonium salt ke sath react karta hai aur orange dye (p-hydroxyazobenzene) banata hai. Isliye Option (A) bilkul sahi hai.",
    "shortcutTrick": "Phenol + Diazonium (pH 9-10) = Orange dye; Aniline + Diazonium (pH 4-5) = Yellow dye!"
  },
  {
    "id": "neet-s1-che-97",
    "track": "NEET",
    "subject": "Chemistry",
    "chapterId": "neet-set01-97",
    "chapterName": "Glucose Structure",
    "ncertRef": "NCERT 2026-27 (Glucose Structure)",
    "yearTag": "NEET 2023",
    "format": "MCQ",
    "difficulty": "Easy",
    "prompt": "Reaction of D-glucose with excess of bromine water produces:",
    "options": [
      "Gluconic acid",
      "Glucaric acid (saccharic acid)",
      "Sorbitol",
      "n-Hexane"
    ],
    "correctIndex": 0,
    "solutionSteps": [
      "Bromine water is a mild oxidizing agent that selectively oxidizes the aldehyde group (-CHO) to carboxyl (-COOH) without affecting primary alcohol.",
      "This yields gluconic acid."
    ],
    "hinglishMentorNote": "Bromine water mild oxidant hai: Glucose -> Gluconic acid. Conc. HNO3 hota toh Saccharic acid banta. Isliye Option (A) bilkul sahi answer hai.",
    "shortcutTrick": "Glucose + Br2/H2O -> Gluconic acid."
  },
  {
    "id": "neet-s1-che-98",
    "track": "NEET",
    "subject": "Chemistry",
    "chapterId": "neet-set01-98",
    "chapterName": "Peptide Linkage",
    "ncertRef": "NCERT 2026-27 (Peptide Linkage)",
    "yearTag": "NEET 2023",
    "format": "MCQ",
    "difficulty": "Moderate",
    "prompt": "Proteins are polymers of alpha-amino acids connected together by:",
    "options": [
      "Peptide bonds (-CO-NH-)",
      "Glycosidic bonds",
      "Phosphodiester bonds",
      "Ester bonds"
    ],
    "correctIndex": 0,
    "solutionSteps": [
      "According to NCERT Biomolecules, proteins are polymers composed of alpha-amino acids linked together in a specific sequence.",
      "The carboxylic acid group (-COOH) of one amino acid reacts with the amino group (-NH2) of another, eliminating a water molecule.",
      "This condensation produces a covalent amide linkage known as a peptide bond (-CO-NH-)."
    ],
    "hinglishMentorNote": "Amino acids aapas me condensation reaction karke peptide bond (-CO-NH-) banate hain, jo proteins ka primary backbone hai. Isliye Option (A) bilkul sahi hai.",
    "shortcutTrick": "Proteins = Peptide bond (-CO-NH-); Polysaccharides = Glycosidic bond; Nucleic acids = Phosphodiester bond!"
  },
  {
    "id": "neet-s1-che-99",
    "track": "NEET",
    "subject": "Chemistry",
    "chapterId": "neet-set01-99",
    "chapterName": "Coordination Isomerism",
    "ncertRef": "NCERT 2026-27 (Coordination Isomerism)",
    "yearTag": "NEET 2023",
    "format": "MCQ",
    "difficulty": "Tough",
    "prompt": "The complexes [Co(NH3)5(SO4)]Br and [Co(NH3)5Br]SO4 represent an example of:",
    "options": [
      "Ionization isomerism",
      "Linkage isomerism",
      "Coordination isomerism",
      "Hydrate isomerism"
    ],
    "correctIndex": 0,
    "solutionSteps": [
      "Both coordination compounds share the identical empirical formula Co(NH3)5SO4Br but differ in which ion is inside the coordination sphere.",
      "In aqueous solution, [Co(NH3)5(SO4)]Br ionizes into [Co(NH3)5(SO4)]+ and Br- ions, giving a light yellow precipitate with AgNO3.",
      "Meanwhile, [Co(NH3)5Br]SO4 ionizes into [Co(NH3)5Br]2+ and SO4^2- ions, giving a white precipitate with BaCl2, demonstrating ionization isomerism."
    ],
    "hinglishMentorNote": "Dono complexes solution me alag-alag ions (ek Br- aur doosra SO4^2-) dete hain, isliye yeh ionization isomerism ka classic example hai. Isliye Option (A) bilkul sahi hai.",
    "shortcutTrick": "Coordination sphere ke andar aur bahar ke ions ka adla-badli = Ionization Isomerism!"
  },
  {
    "id": "neet-s1-che-100",
    "track": "NEET",
    "subject": "Chemistry",
    "chapterId": "neet-set01-100",
    "chapterName": "Boyle Law",
    "ncertRef": "NCERT 2026-27 (Boyle Law)",
    "yearTag": "NEET 2023",
    "format": "MCQ",
    "difficulty": "Easy",
    "prompt": "At constant temperature, the product of pressure and volume of an ideal gas remains constant. This is a statement of:",
    "options": [
      "Boyle Law",
      "Charles Law",
      "Gay-Lussac Law",
      "Avogadro Law"
    ],
    "correctIndex": 0,
    "solutionSteps": [
      "From the ideal gas equation P * V = n * R * T, when temperature T and amount of gas n are kept constant, the product n * R * T is constant.",
      "This relationship states that pressure is inversely proportional to volume (P proportional to 1/V) at constant temperature.",
      "This fundamental thermodynamic principle is formulated as Boyle's Law."
    ],
    "hinglishMentorNote": "Constant temperature par gas ka pressure aur volume ka product constant rehna (P * V = constant) Boyle's Law kehlata hai. Isliye Option (A) bilkul sahi hai.",
    "shortcutTrick": "Boyle's Law = Temperature constant (T boil nahi hoga), P * V = constant!"
  },
  {
    "id": "neet-s1-bot-101",
    "track": "NEET",
    "subject": "Biology",
    "chapterId": "neet-set01-101",
    "chapterName": "The Living World",
    "ncertRef": "NCERT 2026-27 (The Living World)",
    "yearTag": "NEET 2023",
    "format": "MCQ",
    "difficulty": "Moderate",
    "prompt": "Which of the following is considered an intrinsic, defining characteristic of all living organisms without any exception?",
    "options": [
      "Cellular organization and consciousness",
      "Growth and reproduction",
      "Locomotion",
      "Increase in body mass"
    ],
    "correctIndex": 0,
    "solutionSteps": [
      "Growth and reproduction have exceptions (sterile worker bees, mules do not reproduce; non-living crystals grow by accretion).",
      "Cellular organization and consciousness (response to stimuli) are defining features without exception."
    ],
    "hinglishMentorNote": "Consciousness aur Cellular organization defining features hain. Reproduction aur growth defining nahi hain. Isliye Option (A) bilkul sahi answer hai.",
    "shortcutTrick": "Defining features: Consciousness & Cellular organization."
  },
  {
    "id": "neet-s1-bot-102",
    "track": "NEET",
    "subject": "Biology",
    "chapterId": "neet-set01-102",
    "chapterName": "Biological Classification",
    "ncertRef": "NCERT 2026-27 (Biological Classification)",
    "yearTag": "NEET 2023",
    "format": "MCQ",
    "difficulty": "Tough",
    "prompt": "Methanogens, belonging to Archaebacteria, are characterized by their ability to thrive in extreme environments due to:",
    "options": [
      "Different chemical structure of their cell wall (pseudomurein)",
      "Presence of peptidoglycan",
      "Absence of genetic material",
      "Presence of chloroplasts"
    ],
    "correctIndex": 0,
    "solutionSteps": [
      "According to NCERT Class 11 Biology (Chapter 2, Biological Classification), Archaebacteria are distinct from Eubacteria due to their unique cell wall structure.",
      "Unlike true bacteria which have peptidoglycan, methanogens possess a distinct cell wall made of pseudomurein and ether-linked branched lipid membranes.",
      "This structural difference provides resistance against extreme osmotic pressures and harsh environments like marshy lands and ruminant guts."
    ],
    "hinglishMentorNote": "Archaebacteria ki cell wall me peptidoglycan ki jagah pseudomurein hota hai, jo unhe extreme harsh conditions me zinda rakhta hai. Isliye Option (A) bilkul sahi hai.",
    "shortcutTrick": "NCERT Key: Archaebacteria survival in extreme environments = Different cell wall structure (pseudomurein)!"
  },
  {
    "id": "neet-s1-bot-103",
    "track": "NEET",
    "subject": "Biology",
    "chapterId": "neet-set01-103",
    "chapterName": "Plant Kingdom - Algae",
    "ncertRef": "NCERT 2026-27 (Plant Kingdom - Algae)",
    "yearTag": "NEET 2023",
    "format": "MCQ",
    "difficulty": "Easy",
    "prompt": "Floridean starch, having a structural resemblance to amylopectin and glycogen, is the stored food in:",
    "options": [
      "Rhodophyceae (Red algae)",
      "Chlorophyceae (Green algae)",
      "Phaeophyceae (Brown algae)",
      "Cyanobacteria"
    ],
    "correctIndex": 0,
    "solutionSteps": [
      "NCERT Plant Kingdom ke according red algae (Rhodophyceae) food ko floridean starch ke form me store karti hain.",
      "Floridean starch ki structural branching amylopectin aur glycogen ke bohot milti-julti hoti hai.",
      "Green algae true starch store karti hain jabki brown algae laminarin ya mannitol ke form me store karti hain."
    ],
    "hinglishMentorNote": "Floridean starch red algae (Rhodophyceae) ka stored food hota hai jiska structure amylopectin aur glycogen jaisa branched hota hai. Isliye Option (A) bilkul sahi hai.",
    "shortcutTrick": "Red Algae = Rhodophyceae -> Floridean Starch (\"Red Flowers\")."
  },
  {
    "id": "neet-s1-bot-104",
    "track": "NEET",
    "subject": "Biology",
    "chapterId": "neet-set01-104",
    "chapterName": "Plant Kingdom - Bryophytes",
    "ncertRef": "NCERT 2026-27 (Plant Kingdom - Bryophytes)",
    "yearTag": "NEET 2023",
    "format": "MCQ",
    "difficulty": "Moderate",
    "prompt": "In Bryophytes (such as mosses and liverworts), the dominant photosynthetic phase of the life cycle is:",
    "options": [
      "Free-living haploid gametophyte",
      "Dependent diploid sporophyte",
      "Free-living diploid sporophyte",
      "Polyploid protonema only"
    ],
    "correctIndex": 0,
    "solutionSteps": [
      "Bryophytes possess an independent, free-living haploid gametophyte as the dominant vegetative phase.",
      "The diploid sporophyte is nutritionally dependent on the gametophyte."
    ],
    "hinglishMentorNote": "Bryophytes me Gametophyte dominant aur independent hota hai, sporophyte dependent hota hai. Isliye Option (A) bilkul sahi answer hai.",
    "shortcutTrick": "Bryophytes dominant phase = Haploid gametophyte."
  },
  {
    "id": "neet-s1-bot-105",
    "track": "NEET",
    "subject": "Biology",
    "chapterId": "neet-set01-105",
    "chapterName": "Morphology of Plants",
    "ncertRef": "NCERT 2026-27 (Morphology of Plants)",
    "yearTag": "NEET 2023",
    "format": "MCQ",
    "difficulty": "Tough",
    "prompt": "In epigynous flowers, the ovary is said to be:",
    "options": [
      "Inferior",
      "Superior",
      "Half-inferior",
      "Half-superior"
    ],
    "correctIndex": 0,
    "solutionSteps": [
      "In epigynous flowers (e.g., guava, cucumber, ray florets of sunflower), the thalamus margin encloses ovary completely, and other floral parts arise above it.",
      "Hence, the ovary is inferior."
    ],
    "hinglishMentorNote": "Hypogynous = Superior ovary; Epigynous = Inferior ovary; Perigynous = Half-inferior. Isliye Option (A) bilkul sahi answer hai.",
    "shortcutTrick": "Epigynous = Inferior ovary."
  },
  {
    "id": "neet-s1-bot-106",
    "track": "NEET",
    "subject": "Biology",
    "chapterId": "neet-set01-106",
    "chapterName": "Morphology - Placentation",
    "ncertRef": "NCERT 2026-27 (Morphology - Placentation)",
    "yearTag": "NEET 2023",
    "format": "MCQ",
    "difficulty": "Easy",
    "prompt": "The type of placentation in which ovules develop on the inner wall of the ovary or on peripheral part is called:",
    "options": [
      "Parietal placentation (e.g., Mustard, Argemone)",
      "Axile placentation",
      "Free central placentation",
      "Basal placentation"
    ],
    "correctIndex": 0,
    "solutionSteps": [
      "Parietal placentation me ovules ovary ki inner wall ya periphery par develop hote hain.",
      "Ovary shuru me single-chambered hoti hai par false septum (replum) banne se two-chambered ban jati hai.",
      "NCERT ke primary examples Mustard aur Argemone hain."
    ],
    "hinglishMentorNote": "Jab ovules ovary ki inner wall ya peripheral part par bante hain, use parietal placentation kehte hain. Isliye Option (A) bilkul sahi hai.",
    "shortcutTrick": "Parietal = Peripheral wall (Mustard aur Argemone ki Pari)."
  },
  {
    "id": "neet-s1-bot-107",
    "track": "NEET",
    "subject": "Biology",
    "chapterId": "neet-set01-107",
    "chapterName": "Anatomy of Flowering Plants",
    "ncertRef": "NCERT 2026-27 (Anatomy of Flowering Plants)",
    "yearTag": "NEET 2023",
    "format": "MCQ",
    "difficulty": "Moderate",
    "prompt": "In a dicotyledonous root, the vascular bundles are characterized as:",
    "options": [
      "Radial and exarch",
      "Conjoint and collateral",
      "Radial and endarch",
      "Conjoint and endarch"
    ],
    "correctIndex": 0,
    "solutionSteps": [
      "Roots always exhibit radial vascular bundles (xylem and phloem on different radii) and exarch protoxylem (protoxylem points towards periphery).",
      "Stems possess endarch xylem."
    ],
    "hinglishMentorNote": "Roots = Exarch (protoxylem bahar); Stems = Endarch (protoxylem andar). Isliye Option (A) bilkul sahi answer hai.",
    "shortcutTrick": "Root = Radial & Exarch."
  },
  {
    "id": "neet-s1-bot-108",
    "track": "NEET",
    "subject": "Biology",
    "chapterId": "neet-set01-108",
    "chapterName": "Cell - The Unit of Life",
    "ncertRef": "NCERT 2026-27 (Cell - The Unit of Life)",
    "yearTag": "NEET 2023",
    "format": "MCQ",
    "difficulty": "Tough",
    "prompt": "According to the fluid mosaic model of Singer and Nicolson, the quasi-fluid nature of membrane lipids enables:",
    "options": [
      "Lateral movement of proteins within overall bilayer",
      "Flip-flop movement of proteins",
      "Active transport of lipids only",
      "Diffusion of charged ions freely"
    ],
    "correctIndex": 0,
    "solutionSteps": [
      "The quasi-fluid nature of the lipid matrix permits lateral movement of proteins within the plane of the lipid bilayer (measured as membrane fluidity).",
      "Proteins rarely flip-flop."
    ],
    "hinglishMentorNote": "Fluid mosaic model me proteins laterally move kar sakte hain (quasi-fluid nature). Isliye Option (A) bilkul sahi answer hai.",
    "shortcutTrick": "Fluidity = Lateral movement of proteins."
  },
  {
    "id": "neet-s1-bot-109",
    "track": "NEET",
    "subject": "Biology",
    "chapterId": "neet-set01-109",
    "chapterName": "Cell - Organelles",
    "ncertRef": "NCERT 2026-27 (Cell - Organelles)",
    "yearTag": "NEET 2023",
    "format": "MCQ",
    "difficulty": "Easy",
    "prompt": "Which of the following cell organelles is bounded by a single membrane and contains hydrolytic digestive enzymes active at acidic pH?",
    "options": [
      "Lysosomes",
      "Mitochondria",
      "Chloroplasts",
      "Ribosomes"
    ],
    "correctIndex": 0,
    "solutionSteps": [
      "Lysosomes single unit membrane-bound vesicular structures hote hain jo Golgi apparatus ke packaging se bante hain.",
      "Inke andar hydrolytic digestive enzymes (lipases, proteases, carbohydrases) bhare hote hain.",
      "Ye enzymes acidic pH (around pH 5) par optimally function karte hain."
    ],
    "hinglishMentorNote": "Acidic pH par active digestive hydrolases single-membrane wale lysosomes me hi paye jaate hain. Isliye Option (A) bilkul sahi hai.",
    "shortcutTrick": "Acidic Hydrolases + Single Membrane = Lysosome (Suicide Bag)."
  },
  {
    "id": "neet-s1-bot-110",
    "track": "NEET",
    "subject": "Biology",
    "chapterId": "neet-set01-110",
    "chapterName": "Cell Cycle & Division",
    "ncertRef": "NCERT 2026-27 (Cell Cycle & Division)",
    "yearTag": "NEET 2023",
    "format": "MCQ",
    "difficulty": "Moderate",
    "prompt": "Crossing over between non-sister chromatids of homologous chromosomes occurs during which stage of prophase I of meiosis?",
    "options": [
      "Pachytene",
      "Zygotene",
      "Diplotene",
      "Leptotene"
    ],
    "correctIndex": 0,
    "solutionSteps": [
      "Crossing over is mediated by the enzyme recombinase and occurs during the Pachytene stage of Meiosis I prophase.",
      "Synapsis occurs in Zygotene; Chiasmata become visible in Diplotene."
    ],
    "hinglishMentorNote": "Zygotene = Synapsis; Pachytene = Crossing over (Recombinase); Diplotene = Chiasmata. Isliye Option (A) bilkul sahi answer hai.",
    "shortcutTrick": "Crossing over = Pachytene."
  },
  {
    "id": "neet-s1-bot-111",
    "track": "NEET",
    "subject": "Biology",
    "chapterId": "neet-set01-111",
    "chapterName": "Photosynthesis - Light Reaction",
    "ncertRef": "NCERT 2026-27 (Photosynthesis - Light Reaction)",
    "yearTag": "NEET 2023",
    "format": "MCQ",
    "difficulty": "Tough",
    "prompt": "In non-cyclic photophosphorylation (Z-scheme), the primary source of electrons that continuously replaces lost electrons from photosystem II (PS II) is:",
    "options": [
      "Photolysis of water (H2O splitting)",
      "Carbon dioxide (CO2)",
      "Photosystem I",
      "NADPH"
    ],
    "correctIndex": 0,
    "solutionSteps": [
      "Oxygen-evolving complex (OEC) attached to PS II catalyzes photolysis of water: 2 H2O -> 4 H+ + 4 e- + O2.",
      "These electrons continuously supply reaction center P680 of PS II."
    ],
    "hinglishMentorNote": "PS II ko electrons paani ke photolysis (water splitting) se milte hain. Isliye Option (A) bilkul sahi answer hai.",
    "shortcutTrick": "Electron donor to PS II = Water splitting."
  },
  {
    "id": "neet-s1-bot-112",
    "track": "NEET",
    "subject": "Biology",
    "chapterId": "neet-set01-112",
    "chapterName": "Photosynthesis - Dark Reaction",
    "ncertRef": "NCERT 2026-27 (Photosynthesis - Dark Reaction)",
    "yearTag": "NEET 2023",
    "format": "MCQ",
    "difficulty": "Easy",
    "prompt": "The primary carbon dioxide acceptor molecule in C4 plants (such as Maize and Sugarcane) in mesophyll cells is:",
    "options": [
      "Phosphoenolpyruvate (PEP)",
      "Ribulose-1,5-bisphosphate (RuBP)",
      "Oxaloacetic acid (OAA)",
      "Phosphoglycerate (PGA)"
    ],
    "correctIndex": 0,
    "solutionSteps": [
      "In C4 plants, primary CO2 fixation in mesophyll cells is carried out by PEP carboxylase (PEPcase) using Phosphoenolpyruvate (PEP, 3-carbon).",
      "RuBP is the acceptor in bundle sheath cells."
    ],
    "hinglishMentorNote": "C4 plants ke mesophyll cells me primary CO2 acceptor PEP (3-carbon) hota hai. Isliye Option (A) bilkul sahi answer hai.",
    "shortcutTrick": "C4 mesophyll acceptor = PEP (3C)."
  },
  {
    "id": "neet-s1-bot-113",
    "track": "NEET",
    "subject": "Biology",
    "chapterId": "neet-set01-113",
    "chapterName": "Respiration in Plants - Glycolysis",
    "ncertRef": "NCERT 2026-27 (Respiration in Plants - Glycolysis)",
    "yearTag": "NEET 2023",
    "format": "MCQ",
    "difficulty": "Moderate",
    "prompt": "The net gain of ATP molecules produced directly by substrate-level phosphorylation during glycolysis of one glucose molecule is:",
    "options": [
      "2 ATP",
      "4 ATP",
      "36 ATP",
      "38 ATP"
    ],
    "correctIndex": 0,
    "solutionSteps": [
      "In glycolysis, 4 ATP molecules are synthesized by substrate-level phosphorylation, while 2 ATP are consumed in preparatory phase.",
      "Net ATP gain by substrate-level phosphorylation = 4 - 2 = 2 ATP."
    ],
    "hinglishMentorNote": "Substrate level net gain pucha hai = 2 ATP (4 bane, 2 kharch hue). Isliye Option (A) bilkul sahi answer hai.",
    "shortcutTrick": "Net direct ATP in glycolysis = 2 ATP."
  },
  {
    "id": "neet-s1-bot-114",
    "track": "NEET",
    "subject": "Biology",
    "chapterId": "neet-set01-114",
    "chapterName": "Plant Growth Regulators",
    "ncertRef": "NCERT 2026-27 (Plant Growth Regulators)",
    "yearTag": "NEET 2023",
    "format": "MCQ",
    "difficulty": "Tough",
    "prompt": "The plant growth hormone primarily responsible for inducing apical dominance in plants is:",
    "options": [
      "Auxin",
      "Gibberellin",
      "Cytokinin",
      "Abscisic acid"
    ],
    "correctIndex": 0,
    "solutionSteps": [
      "Auxin (IAA) synthesized at shoot apical bud suppresses the growth of lateral axillary buds, causing apical dominance.",
      "Decapitation removes auxin source and promotes bushy lateral growth."
    ],
    "hinglishMentorNote": "Apical dominance = Auxin; Overcoming apical dominance = Cytokinin. Isliye Option (A) bilkul sahi answer hai.",
    "shortcutTrick": "Apical dominance = Auxin."
  },
  {
    "id": "neet-s1-bot-115",
    "track": "NEET",
    "subject": "Biology",
    "chapterId": "neet-set01-115",
    "chapterName": "Plant Growth - Ethylene",
    "ncertRef": "NCERT 2026-27 (Plant Growth - Ethylene)",
    "yearTag": "NEET 2023",
    "format": "MCQ",
    "difficulty": "Easy",
    "prompt": "Which gaseous plant hormone promotes rapid fruit ripening and enhances female flowers in cucumber?",
    "options": [
      "Ethylene",
      "Abscisic acid (ABA)",
      "Cytokinin",
      "Auxin"
    ],
    "correctIndex": 0,
    "solutionSteps": [
      "Ethylene ek simple gaseous phytohormone hai jo ripening fruits aur senescent tissues me banta hai.",
      "Ye respiratory climacteric cause karke fruits ki ripening ko tez kar deta hai.",
      "Cucumber plants me ye female flowers ki sankhya badhata hai jisse crop yield badhti hai."
    ],
    "hinglishMentorNote": "Fruits ko jaldi pakana aur cucumber me female flowers badhana gaseous hormone Ethylene ka characteristic kaam hai. Isliye Option (A) bilkul sahi hai.",
    "shortcutTrick": "Gaseous Ripening + Female Cucumber = Ethylene."
  },
  {
    "id": "neet-s1-bot-116",
    "track": "NEET",
    "subject": "Biology",
    "chapterId": "neet-set01-116",
    "chapterName": "Sexual Reproduction in Angiosperms",
    "ncertRef": "NCERT 2026-27 (Sexual Reproduction in Angiosperms)",
    "yearTag": "NEET 2023",
    "format": "MCQ",
    "difficulty": "Moderate",
    "prompt": "Double fertilization, a unique event characteristic of flowering plants (Angiosperms), involves:",
    "options": [
      "Syngamy and Triple fusion",
      "Syngamy and Parthenogenesis",
      "Two syngamies",
      "Apomixis and Polyembryony"
    ],
    "correctIndex": 0,
    "solutionSteps": [
      "One male gamete fuses with egg nucleus to form diploid zygote (Syngamy).",
      "Second male gamete fuses with diploid secondary nucleus to form triploid primary endosperm nucleus (Triple Fusion)."
    ],
    "hinglishMentorNote": "Double fertilization = Syngamy (zygote 2n) + Triple fusion (endosperm 3n). Isliye Option (A) bilkul sahi answer hai.",
    "shortcutTrick": "Double fertilization = Syngamy + Triple fusion."
  },
  {
    "id": "neet-s1-bot-117",
    "track": "NEET",
    "subject": "Biology",
    "chapterId": "neet-set01-117",
    "chapterName": "Reproduction - Endosperm",
    "ncertRef": "NCERT 2026-27 (Reproduction - Endosperm)",
    "yearTag": "NEET 2023",
    "format": "MCQ",
    "difficulty": "Tough",
    "prompt": "The ploidy level of Primary Endosperm Nucleus (PEN) in typical angiosperms is:",
    "options": [
      "Triploid (3n)",
      "Diploid (2n)",
      "Haploid (n)",
      "Tetraploid (4n)"
    ],
    "correctIndex": 0,
    "solutionSteps": [
      "PEN results from triple fusion: fusion of one haploid male gamete (n) with two haploid polar nuclei (2n).",
      "Hence endosperm is triploid (3n)."
    ],
    "hinglishMentorNote": "Angiosperm endosperm triploid (3n) hota hai; Gymnosperm me haploid (n) hota hai. Isliye Option (A) bilkul sahi answer hai.",
    "shortcutTrick": "Angiosperm endosperm = 3n."
  },
  {
    "id": "neet-s1-bot-118",
    "track": "NEET",
    "subject": "Biology",
    "chapterId": "neet-set01-118",
    "chapterName": "Genetics - Mendel Monohybrid",
    "ncertRef": "NCERT 2026-27 (Genetics - Mendel Monohybrid)",
    "yearTag": "NEET 2023",
    "format": "MCQ",
    "difficulty": "Easy",
    "prompt": "What is the phenotypic ratio obtained in the F2 generation of a classic Mendelian monohybrid cross displaying incomplete dominance (e.g., Mirabilis jalapa)?",
    "options": [
      "1 : 2 : 1 (Red : Pink : White)",
      "3 : 1",
      "9 : 3 : 3 : 1",
      "1 : 1"
    ],
    "correctIndex": 0,
    "solutionSteps": [
      "In incomplete dominance (Mirabilis jalapa or Antirrhinum), heterozygous Rr produces pink flowers.",
      "F2 phenotypic ratio is 1 Red (RR) : 2 Pink (Rr) : 1 White (rr), exactly identical to genotypic ratio (1:2:1)."
    ],
    "hinglishMentorNote": "Incomplete dominance me phenotypic aur genotypic ratio dono exact same (1:2:1) hote hain. Isliye Option (A) bilkul sahi answer hai.",
    "shortcutTrick": "Incomplete dominance F2: Phenotypic = Genotypic = 1:2:1."
  },
  {
    "id": "neet-s1-bot-119",
    "track": "NEET",
    "subject": "Biology",
    "chapterId": "neet-set01-119",
    "chapterName": "Genetics - Dihybrid Cross",
    "ncertRef": "NCERT 2026-27 (Genetics - Dihybrid Cross)",
    "yearTag": "NEET 2023",
    "format": "MCQ",
    "difficulty": "Moderate",
    "prompt": "The proportion of plants with genotype RrYy produced in the F2 generation of a classic Mendelian dihybrid cross is:",
    "options": [
      "4 / 16 (1 / 4)",
      "2 / 16",
      "1 / 16",
      "9 / 16"
    ],
    "correctIndex": 0,
    "solutionSteps": [
      "In a dihybrid Punnett square of 16 boxes, the double heterozygote RrYy occurs in 4 boxes along diagonal.",
      "Hence probability = 4 / 16 = 1 / 4."
    ],
    "hinglishMentorNote": "RrYy double heterozygote 4 out of 16 hote hain. Isliye Option (A) bilkul sahi answer hai.",
    "shortcutTrick": "RrYy in F2 = 4/16 = 25%."
  },
  {
    "id": "neet-s1-bot-120",
    "track": "NEET",
    "subject": "Biology",
    "chapterId": "neet-set01-120",
    "chapterName": "Molecular Genetics - Hershey Chase",
    "ncertRef": "NCERT 2026-27 (Molecular Genetics - Hershey Chase)",
    "yearTag": "NEET 2023",
    "format": "MCQ",
    "difficulty": "Tough",
    "prompt": "In their landmark 1952 experiment proving DNA is the genetic material, Hershey and Chase labeled viral DNA using radioactive:",
    "options": [
      "Phosphorus-32 (32P)",
      "Sulfur-35 (35S)",
      "Carbon-14 (14C)",
      "Nitrogen-15 (15N)"
    ],
    "correctIndex": 0,
    "solutionSteps": [
      "DNA contains phosphorus but no sulfur, so it was labeled with 32P.",
      "Protein capsid contains sulfur (methionine, cysteine) but no phosphorus, so it was labeled with 35S."
    ],
    "hinglishMentorNote": "DNA me phosphorus hota hai (32P) aur Protein coat me sulfur (35S). Isliye Option (A) bilkul sahi answer hai.",
    "shortcutTrick": "DNA = 32P; Protein = 35S."
  },
  {
    "id": "neet-s1-bot-121",
    "track": "NEET",
    "subject": "Biology",
    "chapterId": "neet-set01-121",
    "chapterName": "Molecular Genetics - Genetic Code",
    "ncertRef": "NCERT 2026-27 (Molecular Genetics - Genetic Code)",
    "yearTag": "NEET 2023",
    "format": "MCQ",
    "difficulty": "Easy",
    "prompt": "Which of the following codons serves as the universal initiator codon and codes for methionine in eukaryotes?",
    "options": [
      "AUG",
      "UAA",
      "UAG",
      "UGA"
    ],
    "correctIndex": 0,
    "solutionSteps": [
      "AUG acts as dual-function codon: it initiates polypeptide synthesis and codes for methionine.",
      "UAA, UAG, and UGA are stop/nonsense codons."
    ],
    "hinglishMentorNote": "AUG = Start codon (Methionine); UAA, UAG, UGA = Stop codons. Isliye Option (A) bilkul sahi answer hai.",
    "shortcutTrick": "Start codon = AUG."
  },
  {
    "id": "neet-s1-bot-122",
    "track": "NEET",
    "subject": "Biology",
    "chapterId": "neet-set01-122",
    "chapterName": "Molecular Genetics - Lac Operon",
    "ncertRef": "NCERT 2026-27 (Molecular Genetics - Lac Operon)",
    "yearTag": "NEET 2023",
    "format": "MCQ",
    "difficulty": "Moderate",
    "prompt": "In the lac operon of E. coli, lactose acts as an inducer by binding directly to:",
    "options": [
      "Repressor protein, causing its inactivation",
      "Operator gene",
      "Promoter gene",
      "RNA polymerase"
    ],
    "correctIndex": 0,
    "solutionSteps": [
      "Allolactose (inducer) binds to the active repressor protein synthesized by the i-gene, causing a conformational change that prevents it from binding to the operator.",
      "This permits RNA polymerase to transcribe structural genes."
    ],
    "hinglishMentorNote": "Inducer (lactose) repressor protein se bind karke use operator se hata deta hai. Isliye Option (A) bilkul sahi answer hai.",
    "shortcutTrick": "Lactose binds to Repressor protein to inactivate it."
  },
  {
    "id": "neet-s1-bot-123",
    "track": "NEET",
    "subject": "Biology",
    "chapterId": "neet-set01-123",
    "chapterName": "Biotechnology - Restriction Enzymes",
    "ncertRef": "NCERT 2026-27 (Biotechnology - Restriction Enzymes)",
    "yearTag": "NEET 2023",
    "format": "MCQ",
    "difficulty": "Tough",
    "prompt": "Restriction endonucleases cleave DNA molecules by breaking which chemical bond within specific recognition sequences?",
    "options": [
      "Phosphodiester bond",
      "Hydrogen bond",
      "Glycosidic bond",
      "Peptide bond"
    ],
    "correctIndex": 0,
    "solutionSteps": [
      "Restriction endonucleases specific palindromic recognition sequences ko pehchante hain.",
      "Ye DNA double helix ki dono strands ko specific locations par cut karte hain.",
      "Ye cut adjacent nucleotides ke beech ke 3'-5' phosphodiester bond ko todkar lagaya jata hai."
    ],
    "hinglishMentorNote": "Restriction endonucleases DNA ki sugar-phosphate backbone ke phosphodiester bonds ko cleave karte hain. Isliye Option (A) bilkul sahi hai.",
    "shortcutTrick": "DNA backbone = Phosphodiester bond; Restriction endonuclease isi ko chop karta hai!"
  },
  {
    "id": "neet-s1-bot-124",
    "track": "NEET",
    "subject": "Biology",
    "chapterId": "neet-set01-124",
    "chapterName": "Biotechnology - Gel Electrophoresis",
    "ncertRef": "NCERT 2026-27 (Biotechnology - Gel Electrophoresis)",
    "yearTag": "NEET 2023",
    "format": "MCQ",
    "difficulty": "Easy",
    "prompt": "In agarose gel electrophoresis, DNA fragments migrate towards which electrode and are separated based on:",
    "options": [
      "Anode (+), separated according to size (molecular weight)",
      "Cathode (-), separated by base composition",
      "Anode (+), separated by charge density",
      "Cathode (-), separated by size"
    ],
    "correctIndex": 0,
    "solutionSteps": [
      "DNA molecules are negatively charged due to phosphate groups, migrating towards the positive electrode (anode).",
      "Smaller fragments move faster through the agarose mesh, separating by size."
    ],
    "hinglishMentorNote": "DNA negative hota hai toh Anode (+) ki taraf jata hai. Chote fragments aage daudte hain. Isliye Option (A) bilkul sahi answer hai.",
    "shortcutTrick": "DNA -> Anode (+); separation based on size."
  },
  {
    "id": "neet-s1-bot-125",
    "track": "NEET",
    "subject": "Biology",
    "chapterId": "neet-set01-125",
    "chapterName": "Biotechnology - Applications",
    "ncertRef": "NCERT 2026-27 (Biotechnology - Applications)",
    "yearTag": "NEET 2023",
    "format": "MCQ",
    "difficulty": "Moderate",
    "prompt": "The cryIAc and cryIIAb genes introduced into Bt cotton produce endotoxin proteins that effectively control:",
    "options": [
      "Cotton bollworms",
      "Corn borers",
      "Nematodes",
      "Aphids"
    ],
    "correctIndex": 0,
    "solutionSteps": [
      "cryIAc and cryIIAb control cotton bollworms.",
      "cryIAb controls corn borer."
    ],
    "hinglishMentorNote": "cryIAc & cryIIAb = Cotton bollworms; cryIAb = Corn borer (NCERT direct line). Isliye Option (A) bilkul sahi answer hai.",
    "shortcutTrick": "cryIAc & cryIIAb = Bollworm; cryIAb = Corn borer."
  },
  {
    "id": "neet-s1-bot-126",
    "track": "NEET",
    "subject": "Biology",
    "chapterId": "neet-set01-126",
    "chapterName": "Organisms & Populations",
    "ncertRef": "NCERT 2026-27 (Organisms & Populations)",
    "yearTag": "NEET 2023",
    "format": "MCQ",
    "difficulty": "Tough",
    "prompt": "An interaction between two species where one species is harmed while the other remains completely unaffected is called:",
    "options": [
      "Amensalism (-, 0)",
      "Commensalism (+, 0)",
      "Parasitism (+, -)",
      "Mutualism (+, +)"
    ],
    "correctIndex": 0,
    "solutionSteps": [
      "Population interactions me jab ek partner harmed (-) hota hai aur doosra unaffected (0) rehta hai, use Amensalism kehte hain.",
      "Example ke liye Penicillium mold chemical release karke bacteria ko kill karta hai par khud neutral rehta hai.",
      "Commensalism (+, 0), Parasitism (+, -) aur Mutualism (+, +) se ye bilkul alag hai."
    ],
    "hinglishMentorNote": "Jab ek species ko nuksan ho (-) aur doosri ko koi fark na pade (0), to use Amensalism kehte hain. Isliye Option (A) bilkul sahi hai.",
    "shortcutTrick": "Amensalism = (-, 0); Commensalism = (+, 0)."
  },
  {
    "id": "neet-s1-bot-127",
    "track": "NEET",
    "subject": "Biology",
    "chapterId": "neet-set01-127",
    "chapterName": "Ecosystem - Energy Flow",
    "ncertRef": "NCERT 2026-27 (Ecosystem - Energy Flow)",
    "yearTag": "NEET 2023",
    "format": "MCQ",
    "difficulty": "Easy",
    "prompt": "According to Lindeman 10% law of energy transfer, if 20,000 J of energy is available at the producer level, the energy reaching the tertiary consumer is:",
    "options": [
      "20 J",
      "200 J",
      "2,000 J",
      "2 J"
    ],
    "correctIndex": 0,
    "solutionSteps": [
      "Producers: 20,000 J.",
      "Primary consumers (Herbivores): 10% of 20,000 = 2,000 J.",
      "Secondary consumers (Carnivores): 10% of 2,000 = 200 J.",
      "Tertiary consumers (Top carnivores): 10% of 200 = 20 J."
    ],
    "hinglishMentorNote": "Har level par 10% transfer hota hai: 20000 -> 2000 -> 200 -> 20 J. Isliye Option (A) bilkul sahi answer hai.",
    "shortcutTrick": "20,000 * 0.1 * 0.1 * 0.1 = 20 J."
  },
  {
    "id": "neet-s1-bot-128",
    "track": "NEET",
    "subject": "Biology",
    "chapterId": "neet-set01-128",
    "chapterName": "Biodiversity - Conservation",
    "ncertRef": "NCERT 2026-27 (Biodiversity - Conservation)",
    "yearTag": "NEET 2023",
    "format": "MCQ",
    "difficulty": "Moderate",
    "prompt": "Which of the following is an example of an ex-situ (off-site) biodiversity conservation method?",
    "options": [
      "Botanical gardens and Cryopreservation",
      "National Parks",
      "Biosphere Reserves",
      "Sacred groves"
    ],
    "correctIndex": 0,
    "solutionSteps": [
      "Ex-situ conservation involves protecting endangered species outside their natural habitats (Botanical gardens, Zoological parks, Cryopreservation, Seed banks).",
      "National Parks, Sanctuaries, and Sacred groves are in-situ conservation."
    ],
    "hinglishMentorNote": "Ex-situ = Botanical gardens, Zoos, Cryopreservation (apne ghar se bahar rakhna). Isliye Option (A) bilkul sahi answer hai.",
    "shortcutTrick": "Ex-situ = Botanical garden & Cryopreservation."
  },
  {
    "id": "neet-s1-bot-129",
    "track": "NEET",
    "subject": "Biology",
    "chapterId": "neet-set01-129",
    "chapterName": "Ecology - Species Area Relationship",
    "ncertRef": "NCERT 2026-27 (Ecology - Species Area Relationship)",
    "yearTag": "NEET 2023",
    "format": "MCQ",
    "difficulty": "Tough",
    "prompt": "In the species-area relationship plotted on a logarithmic scale: log S = log C + Z log A, the value of Z for a normal region typically ranges between:",
    "options": [
      "0.1 to 0.2",
      "0.6 to 1.2",
      "1.0 to 2.0",
      "0.01 to 0.05"
    ],
    "correctIndex": 0,
    "solutionSteps": [
      "Alexander von Humboldt observed that species richness increases with explored area up to a limit.",
      "On a log scale, regression coefficient Z generally lies in the range of 0.1 to 0.2 regardless of taxonomic group."
    ],
    "hinglishMentorNote": "Normal regions me Z = 0.1 to 0.2; Entire continents me Z = 0.6 to 1.2. Isliye Option (A) bilkul sahi answer hai.",
    "shortcutTrick": "Z for normal region = 0.1 to 0.2."
  },
  {
    "id": "neet-s1-bot-130",
    "track": "NEET",
    "subject": "Biology",
    "chapterId": "neet-set01-130",
    "chapterName": "Cell - Ribosomes",
    "ncertRef": "NCERT 2026-27 (Cell - Ribosomes)",
    "yearTag": "NEET 2023",
    "format": "MCQ",
    "difficulty": "Easy",
    "prompt": "The sedimentation coefficient of ribosomes present in eukaryotic cytoplasm and chloroplast matrix are respectively:",
    "options": [
      "80S and 70S",
      "70S and 80S",
      "80S and 80S",
      "70S and 70S"
    ],
    "correctIndex": 0,
    "solutionSteps": [
      "Eukaryotic cytoplasm contains 80S ribosomes (60S + 40S subunits).",
      "Chloroplasts and mitochondria contain prokaryote-like 70S ribosomes (50S + 30S subunits)."
    ],
    "hinglishMentorNote": "Cytoplasm me 80S aur Chloroplast/Mitochondria me 70S ribosomes hote hain. Isliye Option (A) bilkul sahi answer hai.",
    "shortcutTrick": "Eukaryotic cytoplasm = 80S; Chloroplast = 70S."
  },
  {
    "id": "neet-s1-bot-131",
    "track": "NEET",
    "subject": "Biology",
    "chapterId": "neet-set01-131",
    "chapterName": "Photosynthesis - Calvin Cycle",
    "ncertRef": "NCERT 2026-27 (Photosynthesis - Calvin Cycle)",
    "yearTag": "NEET 2023",
    "format": "MCQ",
    "difficulty": "Moderate",
    "prompt": "To synthesize ONE molecule of glucose through the Calvin cycle (C3 pathway), how many molecules of ATP and NADPH are required?",
    "options": [
      "18 ATP and 12 NADPH",
      "12 ATP and 12 NADPH",
      "30 ATP and 12 NADPH",
      "36 ATP and 18 NADPH"
    ],
    "correctIndex": 0,
    "solutionSteps": [
      "For each CO2 fixed: 3 ATP and 2 NADPH are consumed.",
      "For 1 glucose molecule (6 CO2 fixed): 6 * 3 = 18 ATP and 6 * 2 = 12 NADPH are consumed."
    ],
    "hinglishMentorNote": "1 CO2 = 3 ATP + 2 NADPH. Glucose (6 CO2) = 18 ATP + 12 NADPH. Isliye Option (A) bilkul sahi answer hai.",
    "shortcutTrick": "1 Glucose = 18 ATP + 12 NADPH in Calvin Cycle."
  },
  {
    "id": "neet-s1-bot-132",
    "track": "NEET",
    "subject": "Biology",
    "chapterId": "neet-set01-132",
    "chapterName": "Anatomy - Stomata",
    "ncertRef": "NCERT 2026-27 (Anatomy - Stomata)",
    "yearTag": "NEET 2023",
    "format": "MCQ",
    "difficulty": "Tough",
    "prompt": "In monocotyledonous grass leaves, the guard cells enclosing the stomatal pore are:",
    "options": [
      "Dumbbell-shaped",
      "Kidney-shaped (bean-shaped)",
      "Spherical",
      "Spindle-shaped"
    ],
    "correctIndex": 0,
    "solutionSteps": [
      "In dicots, guard cells are kidney/bean-shaped.",
      "In grasses (monocots), guard cells possess a distinct dumbbell-shaped morphology."
    ],
    "hinglishMentorNote": "Grasses (monocots) me guard cells Dumbbell-shaped hote hain. Isliye Option (A) bilkul sahi answer hai.",
    "shortcutTrick": "Grass guard cells = Dumbbell-shaped."
  },
  {
    "id": "neet-s1-bot-133",
    "track": "NEET",
    "subject": "Biology",
    "chapterId": "neet-set01-133",
    "chapterName": "Molecular Genetics - Okazaki Fragments",
    "ncertRef": "NCERT 2026-27 (Molecular Genetics - Okazaki Fragments)",
    "yearTag": "NEET 2023",
    "format": "MCQ",
    "difficulty": "Easy",
    "prompt": "During DNA replication, Okazaki fragments are synthesized on the lagging strand in which direction?",
    "options": [
      "5' -> 3' direction, joined by DNA ligase",
      "3' -> 5' direction, joined by helicase",
      "5' -> 3' direction, joined by topoisomerase",
      "Bidirectional, without ligase"
    ],
    "correctIndex": 0,
    "solutionSteps": [
      "DNA polymerases only polymerize nucleotides in the 5' to 3' direction.",
      "On the lagging template strand (3' to 5'), discontinuous Okazaki fragments are synthesized in 5' -> 3' direction and subsequently joined by DNA ligase."
    ],
    "hinglishMentorNote": "DNA synthesis hamesha 5 prime to 3 prime hi hoti hai. Lagging strand fragments DNA ligase se judte hain. Isliye Option (A) bilkul sahi answer hai.",
    "shortcutTrick": "Synthesis = 5' -> 3'; joined by DNA ligase."
  },
  {
    "id": "neet-s1-bot-134",
    "track": "NEET",
    "subject": "Biology",
    "chapterId": "neet-set01-134",
    "chapterName": "Ecology - Succession",
    "ncertRef": "NCERT 2026-27 (Ecology - Succession)",
    "yearTag": "NEET 2023",
    "format": "MCQ",
    "difficulty": "Moderate",
    "prompt": "In xerarch plant succession on bare rocks, the pioneer species that first colonize the substratum are:",
    "options": [
      "Crustose lichens",
      "Bryophytes",
      "Annual grasses",
      "Phytoplankton"
    ],
    "correctIndex": 0,
    "solutionSteps": [
      "Bare rock par shuru hone wali succession ko xerarch succession kaha jata hai.",
      "In extreme xeric conditions ko sabse pehle crustose lichens colonize karte hain.",
      "Lichens organic acids secrete karke rock weathering karte hain, jisse mitti ki pehli layer banti hai."
    ],
    "hinglishMentorNote": "Sukhi chattano (bare rocks) par xerarch succession shuru karne wali pioneer species crustose lichens hoti hain. Isliye Option (A) bilkul sahi hai.",
    "shortcutTrick": "Bare Rock Pioneers = Crustose Lichens -> Mosses -> Annuals -> Forest."
  },
  {
    "id": "neet-s1-bot-135",
    "track": "NEET",
    "subject": "Biology",
    "chapterId": "neet-set01-135",
    "chapterName": "Biotechnology - Vector",
    "ncertRef": "NCERT 2026-27 (Biotechnology - Vector)",
    "yearTag": "NEET 2023",
    "format": "MCQ",
    "difficulty": "Tough",
    "prompt": "The selectable marker genes amp^R (ampicillin resistance) and tet^R in plasmid pBR322 serve to:",
    "options": [
      "Differentiate transformants from non-transformants",
      "Act as replication origin",
      "Promote foreign protein expression",
      "Induce cell lysis"
    ],
    "correctIndex": 0,
    "solutionSteps": [
      "Plasmid pBR322 me amp^R aur tet^R genes selectable markers ka kaam karte hain.",
      "Ye non-transformants ko eliminate karke transformants cells ki selective growth allow karte hain.",
      "Foreign gene insertion se hone wali insertional inactivation se recombinant cells aasani se screen ho jaate hain."
    ],
    "hinglishMentorNote": "pBR322 ke antibiotic resistance genes transformants ko non-transformants se alag pehchanne me madad karte hain. Isliye Option (A) bilkul sahi hai.",
    "shortcutTrick": "Selectable marker = Selection & Screening (Transformants vs Non-transformants)."
  },
  {
    "id": "neet-s1-bot-136",
    "track": "NEET",
    "subject": "Biology",
    "chapterId": "neet-set01-136",
    "chapterName": "Cell Cycle - S Phase",
    "ncertRef": "NCERT 2026-27 (Cell Cycle - S Phase)",
    "yearTag": "NEET 2023",
    "format": "MCQ",
    "difficulty": "Easy",
    "prompt": "During the synthesis (S) phase of the cell cycle:",
    "options": [
      "DNA replicates and amount doubles per cell (2C -> 4C), but chromosome number remains 2n",
      "Chromosome number doubles from 2n to 4n",
      "Centriole duplication is halted",
      "Histone synthesis ceases"
    ],
    "correctIndex": 0,
    "solutionSteps": [
      "Cell cycle ke S (Synthesis) phase me DNA replication hota hai jisse DNA ki quantity 2C se 4C ho jati hai.",
      "Lekin chromosomes ka number change nahi hota aur wo 2n hi rehta hai.",
      "Cytoplasm me centriole ka duplication aur nucleus me histone synthesis bhi isi phase me hota hai."
    ],
    "hinglishMentorNote": "S phase me cell ka DNA content double (2C se 4C) hota hai lekin chromosome count 2n hi rehta hai. Isliye Option (A) bilkul sahi hai.",
    "shortcutTrick": "S phase: DNA doubles (2C -> 4C), Chromosome number unchanged (2n)!"
  },
  {
    "id": "neet-s1-bot-137",
    "track": "NEET",
    "subject": "Biology",
    "chapterId": "neet-set01-137",
    "chapterName": "Plant Respiration - RQ",
    "ncertRef": "NCERT 2026-27 (Plant Respiration - RQ)",
    "yearTag": "NEET 2023",
    "format": "MCQ",
    "difficulty": "Moderate",
    "prompt": "The respiratory quotient (RQ = CO2 evolved / O2 consumed) for tripalmitin (fat) oxidation is:",
    "options": [
      "0.7",
      "1.0",
      "0.9",
      "More than 1"
    ],
    "correctIndex": 0,
    "solutionSteps": [
      "RQ for fats (tripalmitin) is 102 CO2 / 145 O2 = 0.7.",
      "Carbohydrates RQ = 1.0; Proteins RQ = 0.9."
    ],
    "hinglishMentorNote": "Carbohydrate = 1.0; Fat = 0.7; Protein = 0.9. Isliye Option (A) bilkul sahi answer hai.",
    "shortcutTrick": "Fat RQ = 0.7."
  },
  {
    "id": "neet-s1-bot-138",
    "track": "NEET",
    "subject": "Biology",
    "chapterId": "neet-set01-138",
    "chapterName": "Plant Anatomy - Lenticels",
    "ncertRef": "NCERT 2026-27 (Plant Anatomy - Lenticels)",
    "yearTag": "NEET 2023",
    "format": "MCQ",
    "difficulty": "Tough",
    "prompt": "Lenticels present in the bark of woody dicot stems function in:",
    "options": [
      "Gaseous exchange between internal tissues and atmosphere",
      "Transpiration of water droplets (guttation)",
      "Food translocation",
      "Secondary growth initiation"
    ],
    "correctIndex": 0,
    "solutionSteps": [
      "Lenticels woody stems ki bark me bane lens-shaped openings hote hain.",
      "Ye phellogen dwara closely packed cells ki jagah loose complementary cells banane se epidermis phatne par bante hain.",
      "Inka mukhya kaam internal tissues aur atmosphere ke beech gas exchange karwana hai."
    ],
    "hinglishMentorNote": "Woody dicot stems ki bark me bane lenticels gaseous exchange ka primary kaam karte hain. Isliye Option (A) bilkul sahi hai.",
    "shortcutTrick": "Lenticels = Lens-shaped pores for gas exchange in woody stems."
  },
  {
    "id": "neet-s1-bot-139",
    "track": "NEET",
    "subject": "Biology",
    "chapterId": "neet-set01-139",
    "chapterName": "Angiosperm - Pollen Wall",
    "ncertRef": "NCERT 2026-27 (Angiosperm - Pollen Wall)",
    "yearTag": "NEET 2023",
    "format": "MCQ",
    "difficulty": "Easy",
    "prompt": "The exine layer of pollen grains is composed of one of the most resistant organic substances known, which is:",
    "options": [
      "Sporopollenin",
      "Cellulose",
      "Pectocellulose",
      "Chitin"
    ],
    "correctIndex": 0,
    "solutionSteps": [
      "Pollen grain ki outer protective wall ko exine kehte hain, jo sporopollenin se bani hoti hai.",
      "Sporopollenin high temperature, strong acids aur alkali ko bina degrade hue jhel sakta hai.",
      "Abhi tak aisa koi enzyme discover nahi hua jo sporopollenin ko tod sake."
    ],
    "hinglishMentorNote": "Pollen grain ki exine layer sabse resistant biological material Sporopollenin se bani hoti hai. Isliye Option (A) bilkul sahi hai.",
    "shortcutTrick": "Exine = Sporopollenin (Pollen grain ka indestructible shield)."
  },
  {
    "id": "neet-s1-bot-140",
    "track": "NEET",
    "subject": "Biology",
    "chapterId": "neet-set01-140",
    "chapterName": "Genetics - Polygenic Inheritance",
    "ncertRef": "NCERT 2026-27 (Genetics - Polygenic Inheritance)",
    "yearTag": "NEET 2023",
    "format": "MCQ",
    "difficulty": "Moderate",
    "prompt": "Human skin color and kernel color in wheat are classic examples of:",
    "options": [
      "Polygenic inheritance (quantitative inheritance)",
      "Pleiotropy",
      "Multiple allelism",
      "Incomplete dominance"
    ],
    "correctIndex": 0,
    "solutionSteps": [
      "Polygenic inheritance me ek trait ko teen ya zyada genes milkar regulate karte hain.",
      "Har dominant allele ka effect additive (quantitative) hota hai, jisse continuous variation milti hai.",
      "NCERT ke mutabik human skin color (3 genes) aur wheat kernel color iske best examples hain."
    ],
    "hinglishMentorNote": "Human skin color aur wheat kernel color multiple genes ke cumulative effect yani Polygenic inheritance ke classic examples hain. Isliye Option (A) bilkul sahi hai.",
    "shortcutTrick": "Skin Color + Wheat Kernel = Polygenic (Quantitative) Inheritance."
  },
  {
    "id": "neet-s1-bot-141",
    "track": "NEET",
    "subject": "Biology",
    "chapterId": "neet-set01-141",
    "chapterName": "Molecular Genetics - Lac Repressor",
    "ncertRef": "NCERT 2026-27 (Molecular Genetics - Lac Repressor)",
    "yearTag": "NEET 2023",
    "format": "MCQ",
    "difficulty": "Tough",
    "prompt": "The repressor of the lac operon is constitutively synthesized by the gene designated as:",
    "options": [
      "i gene",
      "z gene",
      "y gene",
      "a gene"
    ],
    "correctIndex": 0,
    "solutionSteps": [
      "Lac operon me ek regulatory gene hota hai jise i gene kehte hain (i stands for inhibitor).",
      "i gene constitutively transcribe hokar lac repressor protein banata hai.",
      "Ye repressor operator region par bind karke RNA polymerase ko transcription se rokta hai."
    ],
    "hinglishMentorNote": "Lac operon ka repressor protein 'i gene' dwara lagatar (constitutively) banaya jata hai. Isliye Option (A) bilkul sahi hai.",
    "shortcutTrick": "i gene = Inhibitor (codes for constitutively active Repressor)."
  },
  {
    "id": "neet-s1-bot-142",
    "track": "NEET",
    "subject": "Biology",
    "chapterId": "neet-set01-142",
    "chapterName": "Biotechnology - PCR Taq Polymerase",
    "ncertRef": "NCERT 2026-27 (Biotechnology - PCR Taq Polymerase)",
    "yearTag": "NEET 2023",
    "format": "MCQ",
    "difficulty": "Easy",
    "prompt": "Taq polymerase enzyme used in polymerase chain reaction (PCR) is isolated from:",
    "options": [
      "Thermus aquaticus (thermophilic bacterium)",
      "Escherichia coli",
      "Bacillus thuringiensis",
      "Agrobacterium tumefaciens"
    ],
    "correctIndex": 0,
    "solutionSteps": [
      "PCR reaction me high temperature (94°C) par DNA denaturation kiya jata hai.",
      "Is high temperature par survive karne wala thermostable DNA polymerase Thermus aquaticus (thermophilic bacterium) se isolate hota hai.",
      "Ise Taq polymerase kehte hain jo repeated cycles me bina denature hue naye strands synthesize karta hai."
    ],
    "hinglishMentorNote": "PCR me use hone wala heat-resistant Taq polymerase Thermus aquaticus bacteria se nikaala jata hai. Isliye Option (A) bilkul sahi hai.",
    "shortcutTrick": "Taq = Thermus aquaticus (High-temp stable DNA polymerase)."
  },
  {
    "id": "neet-s1-bot-143",
    "track": "NEET",
    "subject": "Biology",
    "chapterId": "neet-set01-143",
    "chapterName": "Ecology - Biomass Pyramid",
    "ncertRef": "NCERT 2026-27 (Ecology - Biomass Pyramid)",
    "yearTag": "NEET 2023",
    "format": "MCQ",
    "difficulty": "Moderate",
    "prompt": "The pyramid of biomass in sea / aquatic ecosystems is generally:",
    "options": [
      "Inverted",
      "Upright",
      "Spindle-shaped",
      "Bell-shaped"
    ],
    "correctIndex": 0,
    "solutionSteps": [
      "Samundar me primary producers microscopic phytoplankton hote hain jinki generation time choti hoti hai par turnover high hota hai.",
      "Given time par fishes aur zooplankton ka standing biomass phytoplankton se kaafi zyada hota hai.",
      "Is narrow producer base aur broad consumer apex ki wajah se biomass pyramid inverted banta hai."
    ],
    "hinglishMentorNote": "Sea aur aquatic ecosystems me primary producers ka biomass consumers se kam hota hai, isliye pyramid inverted banta hai. Isliye Option (A) bilkul sahi hai.",
    "shortcutTrick": "Aquatic Biomass Pyramid = Inverted (Small Phytoplankton, Heavy Fishes)."
  },
  {
    "id": "neet-s1-bot-144",
    "track": "NEET",
    "subject": "Biology",
    "chapterId": "neet-set01-144",
    "chapterName": "Plant Anatomy - Casparian Strip",
    "ncertRef": "NCERT 2026-27 (Plant Anatomy - Casparian Strip)",
    "yearTag": "NEET 2023",
    "format": "MCQ",
    "difficulty": "Tough",
    "prompt": "The Casparian strip present in the endodermis of roots is composed of an impermeable waxy substance called:",
    "options": [
      "Suberin",
      "Cutin",
      "Lignin",
      "Pectin"
    ],
    "correctIndex": 0,
    "solutionSteps": [
      "Root endodermal cells ki radial aur tangential walls par Casparian strips hoti hain.",
      "Ye strips suberin ki bani hoti hain jo ek waxy, water-impermeable material hai.",
      "Ye suberin apoplastic water flow ko block karke paani ko symplast pathway lene par majboor karta hai."
    ],
    "hinglishMentorNote": "Root endodermis ki Casparian strips suberin naam ke waxy waterproof substance se bani hoti hain. Isliye Option (A) bilkul sahi hai.",
    "shortcutTrick": "Casparian strip = Suberin (Waterproof checkpost in root endodermis)."
  },
  {
    "id": "neet-s1-bot-145",
    "track": "NEET",
    "subject": "Biology",
    "chapterId": "neet-set01-145",
    "chapterName": "Plant Kingdom - Heterospory",
    "ncertRef": "NCERT 2026-27 (Plant Kingdom - Heterospory)",
    "yearTag": "NEET 2023",
    "format": "MCQ",
    "difficulty": "Easy",
    "prompt": "Which of the following pteridophytes produces two kinds of spores (microspores and megaspores), exhibiting heterospory?",
    "options": [
      "Selaginella and Salvinia",
      "Dryopteris",
      "Equisetum",
      "Pteris"
    ],
    "correctIndex": 0,
    "solutionSteps": [
      "Adhikansh pteridophytes homosporous hote hain jahan ek hi type ke spores bante hain.",
      "Selaginella aur Salvinia me do distinct size ke spores bante hain: microspores aur megaspores.",
      "Is heterospory ko plant evolution me seed habit ka sabse important precursor mana jata hai."
    ],
    "hinglishMentorNote": "Selaginella aur Salvinia do alag tarah ke spores banate hain aur heterospory show karte hain. Isliye Option (A) bilkul sahi hai.",
    "shortcutTrick": "Heterosporous Pteridophytes = Selaginella & Salvinia (\"Double S\")."
  },
  {
    "id": "neet-s1-bot-146",
    "track": "NEET",
    "subject": "Biology",
    "chapterId": "neet-set01-146",
    "chapterName": "Photosynthesis - Kranz Anatomy",
    "ncertRef": "NCERT 2026-27 (Photosynthesis - Kranz Anatomy)",
    "yearTag": "NEET 2023",
    "format": "MCQ",
    "difficulty": "Moderate",
    "prompt": "Kranz anatomy, characterized by wreath-like large bundle sheath cells with rich chloroplasts, is found in leaves of:",
    "options": [
      "C4 plants (e.g., Maize, Sugarcane)",
      "C3 plants (e.g., Rice, Wheat)",
      "CAM plants",
      "Bryophytes"
    ],
    "correctIndex": 0,
    "solutionSteps": [
      "Kranz anatomy C4 plants ki leaves ka unique feature hai ('Kranz' ka matlab German me wreath/halo hota hai).",
      "Vascular bundles ke charo taraf large bundle sheath cells concentric layers me arrange hote hain.",
      "In cells me thick walls, no intercellular spaces aur abundant chloroplasts hote hain jo photorespiration ko eliminate karte hain."
    ],
    "hinglishMentorNote": "Bundle sheath cells ki wreath-like Kranz anatomy C4 plants jaise Maize aur Sugarcane me milti hai. Isliye Option (A) bilkul sahi hai.",
    "shortcutTrick": "Kranz Anatomy = C4 Plants (Maize, Sugarcane) -> Zero Photorespiration!"
  },
  {
    "id": "neet-s1-bot-147",
    "track": "NEET",
    "subject": "Biology",
    "chapterId": "neet-set01-147",
    "chapterName": "Biotechnology - RNAi",
    "ncertRef": "NCERT 2026-27 (Biotechnology - RNAi)",
    "yearTag": "NEET 2023",
    "format": "MCQ",
    "difficulty": "Tough",
    "prompt": "In RNA interference (RNAi) used in pest-resistant plants, gene silencing is achieved by:",
    "options": [
      "Double-stranded RNA (dsRNA) preventing translation of specific mRNA",
      "DNA methylation",
      "Single-stranded DNA cleavage",
      "Histone acetylation"
    ],
    "correctIndex": 0,
    "solutionSteps": [
      "RNAi sabhi eukaryotic organisms me cellular defense ka ek natural mechanism hai.",
      "Complementary double-stranded RNA (dsRNA) target nematode mRNA se bind karta hai.",
      "Is binding ki wajah se mRNA ka translation block (silencing) ho jata hai aur pest survive nahi kar pata."
    ],
    "hinglishMentorNote": "RNA interference me double-stranded RNA (dsRNA) specific mRNA se judkar uske translation ko silence kar deta hai. Isliye Option (A) bilkul sahi hai.",
    "shortcutTrick": "RNAi = dsRNA triggers target mRNA Silencing."
  },
  {
    "id": "neet-s1-bot-148",
    "track": "NEET",
    "subject": "Biology",
    "chapterId": "neet-set01-148",
    "chapterName": "Ecology - Competitive Exclusion",
    "ncertRef": "NCERT 2026-27 (Ecology - Competitive Exclusion)",
    "yearTag": "NEET 2023",
    "format": "MCQ",
    "difficulty": "Easy",
    "prompt": "Gause Competitive Exclusion Principle states that two closely related species competing for the same limiting resource:",
    "options": [
      "Cannot coexist indefinitely and the inferior competitor will eventually be eliminated",
      "Will always coexist by increasing population size",
      "Will mutate to use same resources",
      "Will both become extinct"
    ],
    "correctIndex": 0,
    "solutionSteps": [
      "Gause ka Competitive Exclusion Principle kehta hai ki jab resources limiting hon to do closely related species indefinitely coexist nahi kar sakti.",
      "Competitively superior species resources ko zyada efficiently utilize karti hai.",
      "Iske result me inferior competitor eventually eliminate ho jata hai."
    ],
    "hinglishMentorNote": "Gause principle ke according limited resource ke liye ladne wali do species saath nahi reh sakti aur inferior bahar ho jati hai. Isliye Option (A) bilkul sahi hai.",
    "shortcutTrick": "Gause's Rule = Complete competitors cannot coexist (Inferior out!)."
  },
  {
    "id": "neet-s1-bot-149",
    "track": "NEET",
    "subject": "Biology",
    "chapterId": "neet-set01-149",
    "chapterName": "Cell - Microbodies",
    "ncertRef": "NCERT 2026-27 (Cell - Microbodies)",
    "yearTag": "NEET 2023",
    "format": "MCQ",
    "difficulty": "Moderate",
    "prompt": "Peroxisomes in green plant leaves contain enzymes responsible for which wasteful process?",
    "options": [
      "Photorespiration (C2 cycle)",
      "Glycolysis",
      "Krebs cycle",
      "Calvin cycle"
    ],
    "correctIndex": 0,
    "solutionSteps": [
      "C3 plants me jab RuBisCO CO2 ki jagah O2 se bind karta hai to photorespiration (C2 cycle) shuru hota hai.",
      "Ye ek wasteful process hai kyunki isme energy (ATP) consume hoti hai aur koi sugar ya ATP nahi banta.",
      "Photorespiration teen organelles ke coordination se hota hai: Chloroplast, Peroxisome aur Mitochondria."
    ],
    "hinglishMentorNote": "Green leaves ke peroxisomes wasteful Photorespiration (C2 cycle) ke glycolate oxidation me involved hote hain. Isliye Option (A) bilkul sahi hai.",
    "shortcutTrick": "Photorespiration Organelles = C-P-M (Chloroplast, Peroxisome, Mitochondria)."
  },
  {
    "id": "neet-s1-bot-150",
    "track": "NEET",
    "subject": "Biology",
    "chapterId": "neet-set01-150",
    "chapterName": "Genetics - Test Cross",
    "ncertRef": "NCERT 2026-27 (Genetics - Test Cross)",
    "yearTag": "NEET 2023",
    "format": "MCQ",
    "difficulty": "Tough",
    "prompt": "A test cross is performed by crossing an organism exhibiting a dominant phenotype with an individual that is:",
    "options": [
      "Homozygous recessive for the trait",
      "Homozygous dominant",
      "Heterozygous dominant",
      "Wild-type of unknown genotype"
    ],
    "correctIndex": 0,
    "solutionSteps": [
      "Test cross ka use dominant phenotype wale individual ka genotype (homozygous TT ya heterozygous Tt) determine karne ke liye hota hai.",
      "Isme test organism ko hamesha homozygous recessive parent (tt) ke sath cross karaya jata hai.",
      "Agar progeny 100% dominant aaye to parent homozygous hai; agar 1:1 ratio aaye to parent heterozygous hai."
    ],
    "hinglishMentorNote": "Dominant phenotype wale organism ka genotype check karne ke liye use homozygous recessive individual se cross karate hain. Isliye Option (A) bilkul sahi hai.",
    "shortcutTrick": "Test Cross = Dominant Individual x Homozygous Recessive Parent."
  },
  {
    "id": "neet-s1-zoo-151",
    "track": "NEET",
    "subject": "Biology",
    "chapterId": "neet-set01-151",
    "chapterName": "Animal Kingdom - Phylum Porifera",
    "ncertRef": "NCERT 2026-27 (Animal Kingdom - Phylum Porifera)",
    "yearTag": "NEET 2023",
    "format": "MCQ",
    "difficulty": "Easy",
    "prompt": "Water transport or canal system in sponges (Porifera) performs all of the following vital functions EXCEPT:",
    "options": [
      "Gestation and placental nourishment",
      "Food gathering",
      "Respiratory exchange of gases",
      "Removal of metabolic wastes"
    ],
    "correctIndex": 0,
    "solutionSteps": [
      "Water enters through ostia into spongocoel and exits through osculum, facilitating food gathering, gas exchange, and waste removal.",
      "Sponges lack reproductive gestation or placental organs."
    ],
    "hinglishMentorNote": "Canal system food, respiration aur excretion karta hai. Isliye Option (A) bilkul sahi answer hai.",
    "shortcutTrick": "Canal system does not do gestation."
  },
  {
    "id": "neet-s1-zoo-152",
    "track": "NEET",
    "subject": "Biology",
    "chapterId": "neet-set01-152",
    "chapterName": "Animal Kingdom - Arthropoda",
    "ncertRef": "NCERT 2026-27 (Animal Kingdom - Arthropoda)",
    "yearTag": "NEET 2023",
    "format": "MCQ",
    "difficulty": "Moderate",
    "prompt": "Which of the following sets of animals belong strictly to Phylum Arthropoda?",
    "options": [
      "Locust, Butterfly, Scorpion, Prawn",
      "Tapeworm, Roundworm, Hookworm",
      "Starfish, Sea urchin, Sea cucumber",
      "Octopus, Snail, Cuttlefish"
    ],
    "correctIndex": 0,
    "solutionSteps": [
      "Phylum Arthropoda animal kingdom ka sabse bada phylum hai jisme jointed appendages aur chitinous exoskeleton paya jata hai.",
      "Locust aur Butterfly insects hain, Scorpion arachnid hai, aur Prawn crustacean hai; charo hi Arthropoda me aate hain.",
      "Baki options me Platyhelminthes (tapeworm), Echinodermata (starfish), aur Mollusca (octopus) mix hain."
    ],
    "hinglishMentorNote": "Locust, Butterfly, Scorpion aur Prawn sabhi ke paas jointed legs aur chitinous exoskeleton hote hain, isliye ye Arthropoda hain. Isliye Option (A) bilkul sahi hai.",
    "shortcutTrick": "Jointed appendages + Chitinous exoskeleton = True Arthropods."
  },
  {
    "id": "neet-s1-zoo-153",
    "track": "NEET",
    "subject": "Biology",
    "chapterId": "neet-set01-153",
    "chapterName": "Structural Organisation in Animals",
    "ncertRef": "NCERT 2026-27 (Structural Organisation in Animals)",
    "yearTag": "NEET 2023",
    "format": "MCQ",
    "difficulty": "Tough",
    "prompt": "The ciliated columnar epithelial cells in the human body are primarily located in the lining of:",
    "options": [
      "Bronchioles and Fallopian tubes",
      "Eustachian tube and Stomach",
      "Blood capillaries and Alveoli",
      "PCT of Nephron"
    ],
    "correctIndex": 0,
    "solutionSteps": [
      "Ciliated columnar epithelium cells ke free surface par fine hair-like cilia present hote hain.",
      "Ye cilia rhythmic beating ke zariye mucus aur particles ko ek fixed direction me aage push karte hain.",
      "Human body me ye hollow organs jaise bronchioles (airway clearance) aur fallopian tubes (ovum movement) ko line karte hain."
    ],
    "hinglishMentorNote": "Particles aur mucus ko ek specific direction me move karne ke liye ciliated epithelium Bronchioles aur Fallopian tubes me milti hai. Isliye Option (A) bilkul sahi hai.",
    "shortcutTrick": "Cilia in Tubes = Bronchioles (mucus movement) + Fallopian tubes (ovum movement)."
  },
  {
    "id": "neet-s1-zoo-154",
    "track": "NEET",
    "subject": "Biology",
    "chapterId": "neet-set01-154",
    "chapterName": "Animal Morphology - Frog",
    "ncertRef": "NCERT 2026-27 (Animal Morphology - Frog)",
    "yearTag": "NEET 2023",
    "format": "MCQ",
    "difficulty": "Easy",
    "prompt": "In the male frog (Rana tigrina), sperms are conveyed from testes to the urinogenital duct via:",
    "options": [
      "10-12 vasa efferentia that enter Bidder canal",
      "A single vas deferens",
      "Urethra",
      "Hepatic portal system"
    ],
    "correctIndex": 0,
    "solutionSteps": [
      "Male frog (Rana tigrina) me testes kidneys se double-fold peritoneum (mesorchium) dwara judi hoti hain.",
      "Testes se 10 se 12 vasa efferentia nikalti hain aur kidney ke andar enter karti hain.",
      "Kidney ke andar ye Bidder's canal me khulti hain, jo aage urinogenital duct se connect hokar cloaca me jati hai."
    ],
    "hinglishMentorNote": "Male frog me testes se sperms 10-12 vasa efferentia ke zariye kidney ke Bidder's canal me enter karte hain. Isliye Option (A) bilkul sahi hai.",
    "shortcutTrick": "Frog Sperm Track: Testes -> 10-12 Vasa efferentia -> Bidder's canal -> Urinogenital duct."
  },
  {
    "id": "neet-s1-zoo-155",
    "track": "NEET",
    "subject": "Biology",
    "chapterId": "neet-set01-155",
    "chapterName": "Breathing & Gas Exchange",
    "ncertRef": "NCERT 2026-27 (Breathing & Gas Exchange)",
    "yearTag": "NEET 2023",
    "format": "MCQ",
    "difficulty": "Moderate",
    "prompt": "The volume of air inspired or expired during a normal respiration cycle in a healthy adult human is:",
    "options": [
      "Tidal Volume (TV, ~500 mL)",
      "Inspiratory Reserve Volume (~2500 mL)",
      "Residual Volume (~1200 mL)",
      "Vital Capacity (~4500 mL)"
    ],
    "correctIndex": 0,
    "solutionSteps": [
      "NCERT Class 11, Chapter 17: Tidal Volume (TV) is defined as the volume of air inspired or expired during a normal respiration cycle.",
      "In a healthy adult human, Tidal Volume is approximately 500 mL per breath (which amounts to about 6000 to 8000 mL per minute)."
    ],
    "hinglishMentorNote": "Normal shaant saans lene aur chhodne par jo hawa ka volume exchange hota hai, use Tidal Volume (~500 mL) kehte hain. Isliye Option (A) bilkul sahi hai.",
    "shortcutTrick": "TV = Normal TV dekhte hue aaram se saans lena (~500 mL)."
  },
  {
    "id": "neet-s1-zoo-156",
    "track": "NEET",
    "subject": "Biology",
    "chapterId": "neet-set01-156",
    "chapterName": "Gas Transport",
    "ncertRef": "NCERT 2026-27 (Gas Transport)",
    "yearTag": "NEET 2023",
    "format": "MCQ",
    "difficulty": "Tough",
    "prompt": "Under which of the following physiological conditions does the oxygen-hemoglobin dissociation curve shift to the RIGHT?",
    "options": [
      "High pCO2, High H+ (low pH), and High temperature",
      "Low pCO2 and Low temperature",
      "High pO2 and Low H+",
      "Low DPG concentration"
    ],
    "correctIndex": 0,
    "solutionSteps": [
      "NCERT: The oxygen-hemoglobin dissociation curve represents Hb-O2 binding and is sigmoid in shape under normal conditions.",
      "Factors favoring dissociation of O2 from oxyhemoglobin (Bohr effect) shift the curve to the RIGHT: high pCO2, high H+ concentration (low pH), and high temperature."
    ],
    "hinglishMentorNote": "Tissues mein jab CO2, acidity (H+) aur temperature badhta hai, tab hemoglobin oxygen ko release karta hai aur dissociation curve Right shift hota hai. Isliye Option (A) bilkul sahi hai.",
    "shortcutTrick": "CADET face Right: CO2, Acidity, DPG, Exercise, Temperature badhne par curve RIGHT shift hota hai."
  },
  {
    "id": "neet-s1-zoo-157",
    "track": "NEET",
    "subject": "Biology",
    "chapterId": "neet-set01-157",
    "chapterName": "Body Fluids & Circulation",
    "ncertRef": "NCERT 2026-27 (Body Fluids & Circulation)",
    "yearTag": "NEET 2023",
    "format": "MCQ",
    "difficulty": "Easy",
    "prompt": "In a standard human electrocardiogram (ECG), the QRS complex represents:",
    "options": [
      "Depolarization of ventricles",
      "Depolarization of atria",
      "Repolarization of ventricles",
      "Repolarization of atria"
    ],
    "correctIndex": 0,
    "solutionSteps": [
      "P-wave represents atrial depolarization.",
      "QRS complex represents ventricular depolarization (initiating ventricular contraction).",
      "T-wave represents ventricular repolarization."
    ],
    "hinglishMentorNote": "P wave = Atrial depolarization; QRS = Ventricular depolarization; T wave = Ventricular repolarization. Isliye Option (A) bilkul sahi answer hai.",
    "shortcutTrick": "QRS complex = Ventricular Depolarization."
  },
  {
    "id": "neet-s1-zoo-158",
    "track": "NEET",
    "subject": "Biology",
    "chapterId": "neet-set01-158",
    "chapterName": "Circulation - Cardiac Output",
    "ncertRef": "NCERT 2026-27 (Circulation - Cardiac Output)",
    "yearTag": "NEET 2023",
    "format": "MCQ",
    "difficulty": "Moderate",
    "prompt": "If the heart rate of an individual is 72 beats per minute and the stroke volume is 70 mL, the cardiac output is approximately:",
    "options": [
      "5.0 Liters/min (5040 mL/min)",
      "7.2 Liters/min",
      "3.5 Liters/min",
      "2.5 Liters/min"
    ],
    "correctIndex": 0,
    "solutionSteps": [
      "NCERT formula: Cardiac Output (CO) = Stroke Volume (SV) x Heart Rate (HR).",
      "Given: Heart Rate = 72 beats/min and Stroke Volume = 70 mL/beat. Cardiac Output = 70 x 72 = 5040 mL/min, which is approximately 5.0 Liters/min."
    ],
    "hinglishMentorNote": "Har heartbeat par ventricle 70 mL pump karta hai, toh 1 minute (72 beats) mein lagbhag 5040 mL yaani 5 Litres blood pump hoga. Isliye Option (A) bilkul sahi hai.",
    "shortcutTrick": "CO = HR x SV = 72 x 70 = 5040 mL/min ≈ 5 L/min."
  },
  {
    "id": "neet-s1-zoo-159",
    "track": "NEET",
    "subject": "Biology",
    "chapterId": "neet-set01-159",
    "chapterName": "Excretory Products & Elimination",
    "ncertRef": "NCERT 2026-27 (Excretory Products & Elimination)",
    "yearTag": "NEET 2023",
    "format": "MCQ",
    "difficulty": "Tough",
    "prompt": "The specialized cells lining the Bowman capsule of a nephron that wrap around capillaries leaving filtration slits are called:",
    "options": [
      "Podocytes",
      "Endothelial cells",
      "Mesangial cells",
      "Macula densa cells"
    ],
    "correctIndex": 0,
    "solutionSteps": [
      "NCERT Class 11, Chapter 19: The visceral epithelial layer of Bowman's capsule is made up of specialized cells called podocytes.",
      "Podocytes are arranged in an intricate manner leaving minute spaces called filtration slits or slit pores through which glomerular blood is ultrafiltered."
    ],
    "hinglishMentorNote": "Bowman capsule ki inner layer mein podocytes capillary ko finger-like processes se gherte hain taaki filtration slits ban sakein. Isliye Option (A) bilkul sahi hai.",
    "shortcutTrick": "Podocytes = Feet-like processes leaving Filtration slits."
  },
  {
    "id": "neet-s1-zoo-160",
    "track": "NEET",
    "subject": "Biology",
    "chapterId": "neet-set01-160",
    "chapterName": "Excretory System - Regulation",
    "ncertRef": "NCERT 2026-27 (Excretory System - Regulation)",
    "yearTag": "NEET 2023",
    "format": "MCQ",
    "difficulty": "Easy",
    "prompt": "When blood volume or blood pressure decreases, the juxtaglomerular cells (JG cells) are stimulated to release:",
    "options": [
      "Renin",
      "Atrial Natriuretic Factor (ANF)",
      "Aldosterone",
      "Antidiuretic Hormone (ADH)"
    ],
    "correctIndex": 0,
    "solutionSteps": [
      "A fall in glomerular blood flow, glomerular blood pressure, or GFR activates the juxtaglomerular (JG) cells of the kidney.",
      "Stimulated JG cells secrete the enzyme renin, which converts angiotensinogen to angiotensin I and triggers the RAAS cascade to restore blood pressure."
    ],
    "hinglishMentorNote": "BP ya blood volume kam hote hi JG cells Renin release karte hain, jo RAAS pathway start karke BP normal karta hai. Isliye Option (A) bilkul sahi hai.",
    "shortcutTrick": "Low GFR / Low BP activates JG cells -> Renin release (RAAS pathway)."
  },
  {
    "id": "neet-s1-zoo-161",
    "track": "NEET",
    "subject": "Biology",
    "chapterId": "neet-set01-161",
    "chapterName": "Locomotion & Movement",
    "ncertRef": "NCERT 2026-27 (Locomotion & Movement)",
    "yearTag": "NEET 2023",
    "format": "MCQ",
    "difficulty": "Moderate",
    "prompt": "According to the sliding filament theory of muscle contraction, during the shortening of a sarcomere:",
    "options": [
      "The I-bands shorten while the A-bands retain their length",
      "Both A-bands and I-bands retain their length",
      "The A-bands shorten while I-bands retain length",
      "Actin and myosin filaments break"
    ],
    "correctIndex": 0,
    "solutionSteps": [
      "During contraction, thin actin filaments slide over thick myosin filaments towards M-line.",
      "The H-zone and I-bands reduce in length, whereas the A-band length remains completely unchanged."
    ],
    "hinglishMentorNote": "Contraction me A-band ki length constant rehti hai, sirf I-band aur H-zone chote hote hain. Isliye Option (A) bilkul sahi answer hai.",
    "shortcutTrick": "A-band length = CONSTANT during contraction."
  },
  {
    "id": "neet-s1-zoo-162",
    "track": "NEET",
    "subject": "Biology",
    "chapterId": "neet-set01-162",
    "chapterName": "Locomotion - Joints",
    "ncertRef": "NCERT 2026-27 (Locomotion - Joints)",
    "yearTag": "NEET 2023",
    "format": "MCQ",
    "difficulty": "Tough",
    "prompt": "The joint present between the atlas and axis vertebrae in the human neck is a:",
    "options": [
      "Pivot joint",
      "Hinge joint",
      "Ball and socket joint",
      "Gliding joint"
    ],
    "correctIndex": 0,
    "solutionSteps": [
      "NCERT Class 11, Chapter 20: A pivot joint is a type of synovial joint allowing rotational movement around a single central axis.",
      "The articulation between the first cervical vertebra (Atlas, C1) and the second cervical vertebra (Axis, C2) is a pivot joint."
    ],
    "hinglishMentorNote": "Atlas aur Axis ke beech ka joint sar ko 'Na' kehne ke liye ghumane (rotational movement) deta hai, jo ek Pivot joint hai. Isliye Option (A) bilkul sahi hai.",
    "shortcutTrick": "Atlas + Axis = Pivot Joint (shaking head to say 'No')."
  },
  {
    "id": "neet-s1-zoo-163",
    "track": "NEET",
    "subject": "Biology",
    "chapterId": "neet-set01-163",
    "chapterName": "Neural Control & Coordination",
    "ncertRef": "NCERT 2026-27 (Neural Control & Coordination)",
    "yearTag": "NEET 2023",
    "format": "MCQ",
    "difficulty": "Easy",
    "prompt": "During the generation of an action potential in a nerve axon, the rapid depolarization phase is caused by:",
    "options": [
      "Rapid influx of Na+ ions into the axoplasm",
      "Efflux of K+ ions",
      "Influx of Cl- ions",
      "Active pumping of Ca2+ ions"
    ],
    "correctIndex": 0,
    "solutionSteps": [
      "In a resting neuron, the membrane is polarized (negative inside relative to outside). When stimulated, the membrane becomes rapidly permeable to Na+ ions.",
      "The rapid influx of Na+ into the axoplasm reverses the membrane potential from negative to positive (+30 mV), resulting in depolarization."
    ],
    "hinglishMentorNote": "Stimulus aate hi voltage-gated Na+ channels khulte hain aur Na+ tezi se axoplasm ke andar aata hai, jisse depolarization hota hai. Isliye Option (A) bilkul sahi hai.",
    "shortcutTrick": "Na+ Influx = Depolarization (INflux makes INside positive)."
  },
  {
    "id": "neet-s1-zoo-164",
    "track": "NEET",
    "subject": "Biology",
    "chapterId": "neet-set01-164",
    "chapterName": "Endocrine System - Pituitary",
    "ncertRef": "NCERT 2026-27 (Endocrine System - Pituitary)",
    "yearTag": "NEET 2023",
    "format": "MCQ",
    "difficulty": "Moderate",
    "prompt": "Oxytocin and Vasopressin (Antidiuretic Hormone, ADH) are synthesized in which region of the brain before being stored and released by the posterior pituitary?",
    "options": [
      "Hypothalamus",
      "Anterior pituitary",
      "Pineal gland",
      "Thalamus"
    ],
    "correctIndex": 0,
    "solutionSteps": [
      "NCERT Class 11, Chapter 22: Oxytocin and Vasopressin (ADH) are peptide neurohormones synthesized by neurosecretory cells in the hypothalamus.",
      "They are axonally transported to the neurohypophysis (posterior pituitary), which merely acts as a storage and release site."
    ],
    "hinglishMentorNote": "Dhyan rahe, oxytocin aur vasopressin Hypothalamus banata hai, jabki posterior pituitary sirf unhe store aur release karti hai. Isliye Option (A) bilkul sahi hai.",
    "shortcutTrick": "Synthesis = Hypothalamus; Storage & Release = Posterior Pituitary."
  },
  {
    "id": "neet-s1-zoo-165",
    "track": "NEET",
    "subject": "Biology",
    "chapterId": "neet-set01-165",
    "chapterName": "Endocrine System - Hormones",
    "ncertRef": "NCERT 2026-27 (Endocrine System - Hormones)",
    "yearTag": "NEET 2023",
    "format": "MCQ",
    "difficulty": "Tough",
    "prompt": "Which of the following hormones is a peptide hormone that lowers blood calcium levels (hypocalcemic hormone)?",
    "options": [
      "Thyrocalcitonin (TCT)",
      "Parathyroid hormone (PTH)",
      "Thyroxine (T4)",
      "Cortisol"
    ],
    "correctIndex": 0,
    "solutionSteps": [
      "Thyrocalcitonin (TCT) secreted by parafollicular cells of thyroid lowers blood Ca2+ levels by inhibiting bone resorption.",
      "PTH is hypercalcemic (increases blood Ca2+)."
    ],
    "hinglishMentorNote": "Calcitonin calcium kam karta hai (hypocalcemic); PTH calcium badhata hai (hypercalcemic). Isliye Option (A) bilkul sahi answer hai.",
    "shortcutTrick": "Calcitonin lowers Ca2+; PTH raises Ca2+."
  },
  {
    "id": "neet-s1-zoo-166",
    "track": "NEET",
    "subject": "Biology",
    "chapterId": "neet-set01-166",
    "chapterName": "Human Reproduction - Spermatogenesis",
    "ncertRef": "NCERT 2026-27 (Human Reproduction - Spermatogenesis)",
    "yearTag": "NEET 2023",
    "format": "MCQ",
    "difficulty": "Easy",
    "prompt": "In human spermatogenesis, the primary spermatocytes (2n) undergo the first meiotic division to produce:",
    "options": [
      "Two equal haploid secondary spermatocytes (n)",
      "Four haploid spermatids",
      "One spermatocyte and one polar body",
      "Two diploid spermatogonia"
    ],
    "correctIndex": 0,
    "solutionSteps": [
      "NCERT Class 12, Chapter 3: Primary spermatocytes (diploid, 2n = 46) periodically undergo Meiosis I (reductional division).",
      "Completion of the first meiotic division produces two equal, haploid cells called secondary spermatocytes (n = 23)."
    ],
    "hinglishMentorNote": "Primary spermatocyte (2n) pehle meiotic division se do barabar haploid (n) secondary spermatocytes banata hai. Isliye Option (A) bilkul sahi hai.",
    "shortcutTrick": "Meiosis I: 1 Primary (2n) -> 2 Secondary spermatocytes (n)."
  },
  {
    "id": "neet-s1-zoo-167",
    "track": "NEET",
    "subject": "Biology",
    "chapterId": "neet-set01-167",
    "chapterName": "Human Reproduction - Menstrual Cycle",
    "ncertRef": "NCERT 2026-27 (Human Reproduction - Menstrual Cycle)",
    "yearTag": "NEET 2023",
    "format": "MCQ",
    "difficulty": "Moderate",
    "prompt": "Ovulation in the human female is triggered primarily by a sharp mid-cycle surge in the secretion of:",
    "options": [
      "Luteinizing Hormone (LH)",
      "Progesterone",
      "Follicle Stimulating Hormone (FSH) only",
      "Human Chorionic Gonadotropin (hCG)"
    ],
    "correctIndex": 0,
    "solutionSteps": [
      "Around the 14th day of a 28-day menstrual cycle, rapid secretion of Luteinizing Hormone reaches its maximum level (LH surge).",
      "This mid-cycle LH surge induces the rupture of the mature Graafian follicle, thereby causing the release of the ovum (ovulation)."
    ],
    "hinglishMentorNote": "Mid-cycle mein LH surge mature Graafian follicle ko phod kar secondary oocyte release karwata hai. Isliye Option (A) bilkul sahi hai.",
    "shortcutTrick": "LH surge at Day 14 triggers Ovulation."
  },
  {
    "id": "neet-s1-zoo-168",
    "track": "NEET",
    "subject": "Biology",
    "chapterId": "neet-set01-168",
    "chapterName": "Reproduction - Fertilization",
    "ncertRef": "NCERT 2026-27 (Reproduction - Fertilization)",
    "yearTag": "NEET 2023",
    "format": "MCQ",
    "difficulty": "Tough",
    "prompt": "During fertilization in humans, the acrosome reaction of the sperm is initiated by contact with which layer of the ovum?",
    "options": [
      "Zona pellucida",
      "Corona radiata",
      "Perivitelline space",
      "Oolemma"
    ],
    "correctIndex": 0,
    "solutionSteps": [
      "During fertilization, a sperm comes in direct physical contact with the zona pellucida layer of the ovum.",
      "This binding induces changes in the sperm acrosome, releasing hydrolytic enzymes (sperm lysins) that facilitate penetration while inducing a block to polyspermy."
    ],
    "hinglishMentorNote": "Sperm ka head jaise hi Zona Pellucida layer se touch hota hai, acrosome reaction shuru hoti hai aur polyspermy block ho jati hai. Isliye Option (A) bilkul sahi hai.",
    "shortcutTrick": "Zona Pellucida contact initiates Acrosome Reaction."
  },
  {
    "id": "neet-s1-zoo-169",
    "track": "NEET",
    "subject": "Biology",
    "chapterId": "neet-set01-169",
    "chapterName": "Reproductive Health - Contraception",
    "ncertRef": "NCERT 2026-27 (Reproductive Health - Contraception)",
    "yearTag": "NEET 2023",
    "format": "MCQ",
    "difficulty": "Easy",
    "prompt": "Which of the following is a non-medicated Intrauterine Device (IUD)?",
    "options": [
      "Lippes loop",
      "CuT",
      "Cu7",
      "LNG-20"
    ],
    "correctIndex": 0,
    "solutionSteps": [
      "Non-medicated IUD: Lippes loop (promotes phagocytosis of sperms).",
      "Copper-releasing IUDs: CuT, Cu7, Multiload 375.",
      "Hormone-releasing IUDs: Progestasert, LNG-20."
    ],
    "hinglishMentorNote": "Lippes loop non-medicated IUD hai; CuT copper-releasing hai; LNG-20 hormone-releasing hai. Isliye Option (A) bilkul sahi answer hai.",
    "shortcutTrick": "Non-medicated IUD = Lippes loop."
  },
  {
    "id": "neet-s1-zoo-170",
    "track": "NEET",
    "subject": "Biology",
    "chapterId": "neet-set01-170",
    "chapterName": "Reproductive Health - ART",
    "ncertRef": "NCERT 2026-27 (Reproductive Health - ART)",
    "yearTag": "NEET 2023",
    "format": "MCQ",
    "difficulty": "Moderate",
    "prompt": "In Assisted Reproductive Technology, the method in which an embryo with up to 8 blastomeres is transferred directly into the fallopian tube is termed:",
    "options": [
      "ZIFT (Zygote Intra-Fallopian Transfer)",
      "IUT (Intra-Uterine Transfer)",
      "GIFT (Gamete Intra-Fallopian Transfer)",
      "ICSI"
    ],
    "correctIndex": 0,
    "solutionSteps": [
      "Zygote or early embryo with up to 8 blastomeres is transferred into the fallopian tube in ZIFT.",
      "Embryos with more than 8 blastomeres are transferred into uterus (IUT)."
    ],
    "hinglishMentorNote": "Up to 8 blastomeres = Fallopian tube (ZIFT); More than 8 blastomeres = Uterus (IUT). Isliye Option (A) bilkul sahi answer hai.",
    "shortcutTrick": "<= 8 blastomeres into Fallopian tube = ZIFT."
  },
  {
    "id": "neet-s1-zoo-171",
    "track": "NEET",
    "subject": "Biology",
    "chapterId": "neet-set01-171",
    "chapterName": "Evolution - Homology",
    "ncertRef": "NCERT 2026-27 (Evolution - Homology)",
    "yearTag": "NEET 2023",
    "format": "MCQ",
    "difficulty": "Tough",
    "prompt": "The forelimbs of a human, a bat, and a cheetah share common skeletal anatomical patterns despite performing different functions. This illustrates:",
    "options": [
      "Homology indicating divergent evolution",
      "Analogy indicating convergent evolution",
      "Atavism",
      "Adaptive convergence"
    ],
    "correctIndex": 0,
    "solutionSteps": [
      "Human arm, bat wing, and cheetah leg share the same basic skeletal pattern (humerus, radius, ulna, carpals, metacarpals, phalanges) but perform different functions.",
      "Organs having the same embryonic origin and internal structure adapted to different environmental needs represent Homology, which reflects divergent evolution."
    ],
    "hinglishMentorNote": "Banaawat aur anatomical origin ek jaisa par alag-alag functions ke liye adapt hona Homology kehlata hai, jo Divergent evolution darshata hai. Isliye Option (A) bilkul sahi hai.",
    "shortcutTrick": "HD = Homology means Divergent evolution (Same origin, different function)."
  },
  {
    "id": "neet-s1-zoo-172",
    "track": "NEET",
    "subject": "Biology",
    "chapterId": "neet-set01-172",
    "chapterName": "Evolution - Natural Selection",
    "ncertRef": "NCERT 2026-27 (Evolution - Natural Selection)",
    "yearTag": "NEET 2023",
    "format": "MCQ",
    "difficulty": "Easy",
    "prompt": "Industrial melanism observed in the peppered moth (Biston betularia) in England following the Industrial Revolution demonstrates:",
    "options": [
      "Natural selection in action",
      "Lamarckian inheritance of acquired characters",
      "Genetic drift in small populations",
      "Artificial selection"
    ],
    "correctIndex": 0,
    "solutionSteps": [
      "Before industrialization, white-winged moths had camouflage advantage on lichen-covered trees.",
      "Soot deposition darkened tree trunks, conferring survival advantage to melanic (dark) moths over predators, demonstrating natural selection."
    ],
    "hinglishMentorNote": "Industrial melanism natural selection ka direct textbook proof hai. Isliye Option (A) bilkul sahi answer hai.",
    "shortcutTrick": "Peppered moth = Natural selection."
  },
  {
    "id": "neet-s1-zoo-173",
    "track": "NEET",
    "subject": "Biology",
    "chapterId": "neet-set01-173",
    "chapterName": "Evolution - Hardy Weinberg",
    "ncertRef": "NCERT 2026-27 (Evolution - Hardy Weinberg)",
    "yearTag": "NEET 2023",
    "format": "MCQ",
    "difficulty": "Moderate",
    "prompt": "In a random-mating population in Hardy-Weinberg equilibrium, the frequency of a recessive allele a is 0.4. What is the percentage of heterozygous (Aa) individuals in the population?",
    "options": [
      "48%",
      "16%",
      "24%",
      "36%"
    ],
    "correctIndex": 0,
    "solutionSteps": [
      "Given recessive allele frequency q = 0.4.",
      "Dominant allele frequency p = 1 - q = 1 - 0.4 = 0.6.",
      "Frequency of heterozygotes (Aa) = 2 * p * q = 2 * (0.6) * (0.4) = 0.48.",
      "Percentage = 0.48 * 100% = 48%."
    ],
    "hinglishMentorNote": "p = 1 - q = 0.6. Heterozygote 2pq = 2 * 0.6 * 0.4 = 0.48 (48%). Isliye Option (A) bilkul sahi answer hai.",
    "shortcutTrick": "2pq = 2(0.6)(0.4) = 48%."
  },
  {
    "id": "neet-s1-zoo-174",
    "track": "NEET",
    "subject": "Biology",
    "chapterId": "neet-set01-174",
    "chapterName": "Human Health & Disease - Malaria",
    "ncertRef": "NCERT 2026-27 (Human Health & Disease - Malaria)",
    "yearTag": "NEET 2023",
    "format": "MCQ",
    "difficulty": "Tough",
    "prompt": "In the life cycle of the malaria parasite (Plasmodium vivax), sexual stages (gametocytes) develop in human red blood cells, but fertilization occurs in:",
    "options": [
      "Gut / Stomach of female Anopheles mosquito",
      "Salivary glands of mosquito",
      "Human liver hepatocytes",
      "Human blood plasma"
    ],
    "correctIndex": 0,
    "solutionSteps": [
      "Gametocytes are ingested by female Anopheles during blood meal. Fertilization and zygote formation occur in the stomach/gut of the mosquito.",
      "Sporozoites migrate to salivary glands."
    ],
    "hinglishMentorNote": "Fertilization mosquito ke stomach (gut) me hoti hai aur sporozoites salivary gland me store hote hain. Isliye Option (A) bilkul sahi answer hai.",
    "shortcutTrick": "Plasmodium fertilization = Gut of female Anopheles."
  },
  {
    "id": "neet-s1-zoo-175",
    "track": "NEET",
    "subject": "Biology",
    "chapterId": "neet-set01-175",
    "chapterName": "Immunity - Antibodies",
    "ncertRef": "NCERT 2026-27 (Immunity - Antibodies)",
    "yearTag": "NEET 2023",
    "format": "MCQ",
    "difficulty": "Easy",
    "prompt": "Which class of immunoglobulins is abundant in human colostrum (initial breast milk) and provides passive natural immunity to the newborn infant?",
    "options": [
      "IgA",
      "IgG",
      "IgM",
      "IgE"
    ],
    "correctIndex": 0,
    "solutionSteps": [
      "Colostrum is the yellowish fluid produced by the mammary glands during the initial few days of lactation.",
      "It contains abundant secretory IgA antibodies, providing immediate natural passive immunity to protect the infant from infections."
    ],
    "hinglishMentorNote": "Maa ke shuruati doodh (colostrum) mein secretory IgA antibody bharpoor hoti hai, jo bacche ko natural passive immunity deti hai. Isliye Option (A) bilkul sahi hai.",
    "shortcutTrick": "Colostrum = IgA (A for Abundant in mother's milk)."
  },
  {
    "id": "neet-s1-zoo-176",
    "track": "NEET",
    "subject": "Biology",
    "chapterId": "neet-set01-176",
    "chapterName": "Immunity - Allergy",
    "ncertRef": "NCERT 2026-27 (Immunity - Allergy)",
    "yearTag": "NEET 2023",
    "format": "MCQ",
    "difficulty": "Moderate",
    "prompt": "An exaggerated immune response to environmental allergens is mediated primarily by antibodies of class:",
    "options": [
      "IgE, with release of histamine and serotonin from mast cells",
      "IgG",
      "IgM",
      "IgD"
    ],
    "correctIndex": 0,
    "solutionSteps": [
      "NCERT Class 12, Chapter 8: An allergy is an exaggerated, hypersensitive immune response to foreign environmental allergens.",
      "The antibodies produced in response to allergens belong to the IgE class; their cross-linking triggers mast cells to degranulate and release histamine and serotonin."
    ],
    "hinglishMentorNote": "Allergy ke case mein IgE antibodies bante hain, jo mast cells ko stimulate karke histamine aur serotonin release karate hain. Isliye Option (A) bilkul sahi hai.",
    "shortcutTrick": "AllErgy = IgE (E for Exaggerated allergic response)."
  },
  {
    "id": "neet-s1-zoo-177",
    "track": "NEET",
    "subject": "Biology",
    "chapterId": "neet-set01-177",
    "chapterName": "Human Health - Cancer",
    "ncertRef": "NCERT 2026-27 (Human Health - Cancer)",
    "yearTag": "NEET 2023",
    "format": "MCQ",
    "difficulty": "Tough",
    "prompt": "Normal cells exhibit contact inhibition, which prevents their uncontrolled proliferation. In cancerous cells, this property is:",
    "options": [
      "Lost, leading to continuous division and tumor formation",
      "Enhanced significantly",
      "Reversible by antibiotics",
      "Unaffected"
    ],
    "correctIndex": 0,
    "solutionSteps": [
      "Normal cells stop dividing when in contact with neighboring cells (contact inhibition).",
      "Cancer cells lose contact inhibition, proliferating indefinitely to form masses of cells called tumors."
    ],
    "hinglishMentorNote": "Cancer cells me contact inhibition ka property khatam (lost) ho jata hai. Isliye Option (A) bilkul sahi answer hai.",
    "shortcutTrick": "Cancer cells lose contact inhibition."
  },
  {
    "id": "neet-s1-zoo-178",
    "track": "NEET",
    "subject": "Biology",
    "chapterId": "neet-set01-178",
    "chapterName": "Biotechnology - Gene Therapy",
    "ncertRef": "NCERT 2026-27 (Biotechnology - Gene Therapy)",
    "yearTag": "NEET 2023",
    "format": "MCQ",
    "difficulty": "Easy",
    "prompt": "The first clinical gene therapy given in 1990 to a 4-year-old girl was designed to treat severe combined immunodeficiency caused by deficiency of:",
    "options": [
      "Adenosine Deaminase (ADA)",
      "Tyrosine kinase",
      "Insulin",
      "Beta-galactosidase"
    ],
    "correctIndex": 0,
    "solutionSteps": [
      "In 1990, the first clinical gene therapy was given to a 4-year-old girl suffering from severe combined immunodeficiency (SCID).",
      "SCID was caused by a genetic deletion/defect in the gene encoding the Adenosine Deaminase (ADA) enzyme, which is crucial for immune system maturation."
    ],
    "hinglishMentorNote": "1990 mein pehli gene therapy ADA enzyme ki kami se hone wale SCID rog ke ilaaj ke liye ek 4 saal ki bachhi ko di gayi thi. Isliye Option (A) bilkul sahi hai.",
    "shortcutTrick": "First Gene Therapy (1990) = ADA deficiency (Adenosine Deaminase)."
  },
  {
    "id": "neet-s1-zoo-179",
    "track": "NEET",
    "subject": "Biology",
    "chapterId": "neet-set01-179",
    "chapterName": "Animal Kingdom - Chondrichthyes",
    "ncertRef": "NCERT 2026-27 (Animal Kingdom - Chondrichthyes)",
    "yearTag": "NEET 2023",
    "format": "MCQ",
    "difficulty": "Moderate",
    "prompt": "Which of the following characteristic features distinguishes cartilaginous fishes (Chondrichthyes) from bony fishes (Osteichthyes)?",
    "options": [
      "Absence of air bladder and presence of placoid scales",
      "Presence of operculum covering gills",
      "Terminal mouth and cycloid scales",
      "External fertilization"
    ],
    "correctIndex": 0,
    "solutionSteps": [
      "Cartilaginous fishes (sharks, rays) lack an air bladder (must swim constantly to avoid sinking) and possess tough skin studded with microscopic placoid scales.",
      "Bony fishes have an air bladder and operculum."
    ],
    "hinglishMentorNote": "Cartilaginous fish me air bladder nahi hota (isliye dubne se bachne ke liye lagatar tairna padta hai). Isliye Option (A) bilkul sahi answer hai.",
    "shortcutTrick": "Chondrichthyes = No air bladder + Placoid scales."
  },
  {
    "id": "neet-s1-zoo-180",
    "track": "NEET",
    "subject": "Biology",
    "chapterId": "neet-set01-180",
    "chapterName": "Human Reproduction - Hormones",
    "ncertRef": "NCERT 2026-27 (Human Reproduction - Hormones)",
    "yearTag": "NEET 2023",
    "format": "MCQ",
    "difficulty": "Tough",
    "prompt": "Which of the following hormones is secreted in the human female ONLY during pregnancy?",
    "options": [
      "hCG (Human Chorionic Gonadotropin) and hPL",
      "Estrogen",
      "Progesterone",
      "Luteinizing Hormone"
    ],
    "correctIndex": 0,
    "solutionSteps": [
      "NCERT Class 12, Chapter 3: Hormones such as hCG (human chorionic gonadotropin) and hPL (human placental lactogen) are produced exclusively by the placenta.",
      "Consequently, hCG, hPL, and relaxin (secreted later) are present in the female bloodstream strictly during pregnancy."
    ],
    "hinglishMentorNote": "hCG aur hPL placenta dwara secret hote hain, isliye yeh keval pregnancy ke dauran hi bante hain. Isliye Option (A) bilkul sahi hai.",
    "shortcutTrick": "Pregnancy-ONLY hormones = hCG, hPL and Relaxin."
  },
  {
    "id": "neet-s1-zoo-181",
    "track": "NEET",
    "subject": "Biology",
    "chapterId": "neet-set01-181",
    "chapterName": "Locomotion - Myasthenia Gravis",
    "ncertRef": "NCERT 2026-27 (Locomotion - Myasthenia Gravis)",
    "yearTag": "NEET 2023",
    "format": "MCQ",
    "difficulty": "Easy",
    "prompt": "An autoimmune disorder that affects the neuromuscular junction, leading to progressive fatigue, weakening, and paralysis of skeletal muscles, is:",
    "options": [
      "Myasthenia gravis",
      "Muscular dystrophy",
      "Osteoporosis",
      "Tetany"
    ],
    "correctIndex": 0,
    "solutionSteps": [
      "Myasthenia gravis is an autoimmune disease where autoantibodies block or destroy acetylcholine receptors at the neuromuscular junction.",
      "Muscular dystrophy is a genetic disorder."
    ],
    "hinglishMentorNote": "Myasthenia gravis autoimmune disorder hai jo neuromuscular junction par attack karta hai. Isliye Option (A) bilkul sahi answer hai.",
    "shortcutTrick": "Autoimmune muscle weakness = Myasthenia gravis."
  },
  {
    "id": "neet-s1-zoo-182",
    "track": "NEET",
    "subject": "Biology",
    "chapterId": "neet-set01-182",
    "chapterName": "Endocrine System - Insulin",
    "ncertRef": "NCERT 2026-27 (Endocrine System - Insulin)",
    "yearTag": "NEET 2023",
    "format": "MCQ",
    "difficulty": "Moderate",
    "prompt": "Insulin, a peptide hormone secreted by beta-cells of the islets of Langerhans, acts primarily to:",
    "options": [
      "Promote cellular uptake and utilization of glucose, lowering blood glucose (hypoglycemic)",
      "Increase glycogenolysis in hepatocytes",
      "Stimulate gluconeogenesis",
      "Promote lipolysis"
    ],
    "correctIndex": 0,
    "solutionSteps": [
      "Insulin is a peptide hormone secreted by the beta cells of the islets of Langerhans in the pancreas.",
      "It promotes cellular uptake and utilization of glucose by hepatocytes and adipocytes, and stimulates glycogenesis, thereby lowering blood glucose levels (hypoglycemic hormone)."
    ],
    "hinglishMentorNote": "Insulin blood se glucose ko cells ke andar bhejta hai aur glycogen banwata hai, jisse blood sugar kam hota hai (hypoglycemic effect). Isliye Option (A) bilkul sahi hai.",
    "shortcutTrick": "Insulin = Hypoglycemic (pulls glucose INto cells)."
  },
  {
    "id": "neet-s1-zoo-183",
    "track": "NEET",
    "subject": "Biology",
    "chapterId": "neet-set01-183",
    "chapterName": "Evolution - Divergent Evolution",
    "ncertRef": "NCERT 2026-27 (Evolution - Divergent Evolution)",
    "yearTag": "NEET 2023",
    "format": "MCQ",
    "difficulty": "Tough",
    "prompt": "Darwin finches observed in the Galapagos Islands represent one of the best classic examples of:",
    "options": [
      "Adaptive radiation",
      "Convergent evolution",
      "Industrial melanism",
      "Saltation"
    ],
    "correctIndex": 0,
    "solutionSteps": [
      "Charles Darwin observed diverse varieties of small black birds (finches) on the Galapagos Islands, all derived from an ancestral seed-eating finch.",
      "The evolutionary divergence of different species starting from a common point and radiating into different ecological niches is called Adaptive Radiation."
    ],
    "hinglishMentorNote": "Galapagos islands par Darwin ne dekha ki ek hi seed-eating finch se alag-alag beaks wali finches bani, jo Adaptive Radiation ka classic example hai. Isliye Option (A) bilkul sahi hai.",
    "shortcutTrick": "Darwin Finches & Australian Marsupials = Adaptive Radiation."
  },
  {
    "id": "neet-s1-zoo-184",
    "track": "NEET",
    "subject": "Biology",
    "chapterId": "neet-set01-184",
    "chapterName": "Human Health - Antibodies Structure",
    "ncertRef": "NCERT 2026-27 (Human Health - Antibodies Structure)",
    "yearTag": "NEET 2023",
    "format": "MCQ",
    "difficulty": "Easy",
    "prompt": "An antibody molecule is represented as H2L2 because each functional monomer consists of:",
    "options": [
      "Two heavy polypeptide chains and two light polypeptide chains held by disulfide bonds",
      "Two heavy RNA chains",
      "Two carbohydrate and two lipid chains",
      "Four identical heavy chains"
    ],
    "correctIndex": 0,
    "solutionSteps": [
      "An antibody monomer consists of four polypeptide chains: two identical long Heavy (H) chains and two identical short Light (L) chains.",
      "These four chains are held together by inter-chain disulfide bridges, which gives the antibody molecule its characteristic H2L2 formula."
    ],
    "hinglishMentorNote": "Antibody molecule mein do Heavy chains aur do Light chains disulfide bonds se judi hoti hain, isliye ise H2L2 likhte hain. Isliye Option (A) bilkul sahi hai.",
    "shortcutTrick": "H2L2 = 2 Heavy + 2 Light chains joined by Disulfide bonds."
  },
  {
    "id": "neet-s1-zoo-185",
    "track": "NEET",
    "subject": "Biology",
    "chapterId": "neet-set01-185",
    "chapterName": "Neural System - Synapse",
    "ncertRef": "NCERT 2026-27 (Neural System - Synapse)",
    "yearTag": "NEET 2023",
    "format": "MCQ",
    "difficulty": "Moderate",
    "prompt": "At a chemical synapse, the release of neurotransmitter molecules (such as acetylcholine) into the synaptic cleft is triggered by the influx of:",
    "options": [
      "Calcium ions (Ca2+)",
      "Sodium ions (Na+)",
      "Potassium ions (K+)",
      "Chloride ions (Cl-)"
    ],
    "correctIndex": 0,
    "solutionSteps": [
      "When an action potential arrives at the axon terminal, depolarization triggers the opening of voltage-gated Ca2+ channels in the presynaptic membrane.",
      "The influx of Ca2+ ions causes synaptic vesicles to fuse with the presynaptic membrane and release neurotransmitters (e.g., acetylcholine) into the synaptic cleft."
    ],
    "hinglishMentorNote": "Axon terminal par impulse pahunchne par Calcium ions (Ca2+) andar aate hain, jo synaptic vesicles se neurotransmitter release karate hain. Isliye Option (A) bilkul sahi hai.",
    "shortcutTrick": "Ca2+ INflux triggers neurotransmitter EXocytosis."
  },
  {
    "id": "neet-s1-zoo-186",
    "track": "NEET",
    "subject": "Biology",
    "chapterId": "neet-set01-186",
    "chapterName": "Animal Kingdom - Echinodermata",
    "ncertRef": "NCERT 2026-27 (Animal Kingdom - Echinodermata)",
    "yearTag": "NEET 2023",
    "format": "MCQ",
    "difficulty": "Tough",
    "prompt": "Adult echinoderms exhibit radial symmetry, while their free-swimming larvae possess:",
    "options": [
      "Bilateral symmetry",
      "Radial symmetry",
      "Asymmetry",
      "Biradial symmetry"
    ],
    "correctIndex": 0,
    "solutionSteps": [
      "NCERT Class 11, Chapter 4: Phylum Echinodermata demonstrates a unique shift in body symmetry during development.",
      "Adult echinoderms exhibit secondary pentamerous radial symmetry, whereas their free-swimming ciliated larvae possess bilateral symmetry."
    ],
    "hinglishMentorNote": "Echinoderms mein adult radial symmetry show karte hain jabki unka larva bilateral symmetry show karta hai, jo chordate ancestry se link karta hai. Isliye Option (A) bilkul sahi hai.",
    "shortcutTrick": "Echinoderms: Larva = Bilateral (LB), Adult = Radial (AR)."
  },
  {
    "id": "neet-s1-zoo-187",
    "track": "NEET",
    "subject": "Biology",
    "chapterId": "neet-set01-187",
    "chapterName": "Structural Organisation - Connective Tissue",
    "ncertRef": "NCERT 2026-27 (Structural Organisation - Connective Tissue)",
    "yearTag": "NEET 2023",
    "format": "MCQ",
    "difficulty": "Easy",
    "prompt": "Which of the following fibers provides maximum tensile strength and mechanical resistance to dense regular connective tissues (such as tendons)?",
    "options": [
      "Collagen fibers",
      "Elastin fibers",
      "Reticular fibers",
      "Cellulose fibers"
    ],
    "correctIndex": 0,
    "solutionSteps": [
      "Dense regular connective tissue (such as tendons) features collagen fibers compactly arranged in parallel rows between fiber bundles.",
      "Collagen fibers exhibit enormous tensile strength and mechanical resistance against pulling stresses, firmly anchoring muscle to bone."
    ],
    "hinglishMentorNote": "Tendons mein parallel collagen fibers ka dense network hota hai jo unhe maximum tensile strength deta hai taaki wo khinchne par tutein na. Isliye Option (A) bilkul sahi hai.",
    "shortcutTrick": "Collagen fibers = High Tensile Strength (White fibrous tissue in tendons)."
  },
  {
    "id": "neet-s1-zoo-188",
    "track": "NEET",
    "subject": "Biology",
    "chapterId": "neet-set01-188",
    "chapterName": "Breathing - Respiratory Center",
    "ncertRef": "NCERT 2026-27 (Breathing - Respiratory Center)",
    "yearTag": "NEET 2023",
    "format": "MCQ",
    "difficulty": "Moderate",
    "prompt": "The primary respiratory rhythm center responsible for maintaining basic breathing rhythm is located in the:",
    "options": [
      "Medulla oblongata",
      "Pons varolii",
      "Cerebellum",
      "Cerebrum"
    ],
    "correctIndex": 0,
    "solutionSteps": [
      "NCERT Class 11, Chapter 17: Normal respiration rate and depth are centrally regulated by specialized nuclei in the brainstem.",
      "The primary respiratory rhythm center responsible for generating and maintaining the basic rhythmic pattern of breathing is located in the medulla oblongata."
    ],
    "hinglishMentorNote": "Normal saans lene ki basic rhythm ko maintain karne wala primary center brain ke Medulla oblongata mein hota hai. Isliye Option (A) bilkul sahi hai.",
    "shortcutTrick": "Medulla = Master rhythm center; Pons = Pneumotaxic center."
  },
  {
    "id": "neet-s1-zoo-189",
    "track": "NEET",
    "subject": "Biology",
    "chapterId": "neet-set01-189",
    "chapterName": "Circulation - Erythroblastosis Foetalis",
    "ncertRef": "NCERT 2026-27 (Circulation - Erythroblastosis Foetalis)",
    "yearTag": "NEET 2023",
    "format": "MCQ",
    "difficulty": "Tough",
    "prompt": "Erythroblastosis foetalis can develop in an unborn infant when:",
    "options": [
      "Mother is Rh-negative and fetus is Rh-positive",
      "Mother is Rh-positive and fetus is Rh-negative",
      "Both mother and fetus are Rh-negative",
      "Father is Rh-negative and mother is Rh-positive"
    ],
    "correctIndex": 0,
    "solutionSteps": [
      "If an Rh-negative mother carries an Rh-positive fetus, leakage of fetal Rh antigens at first delivery immunizes the mother.",
      "Anti-Rh IgG antibodies during subsequent Rh-positive pregnancies cross the placenta and destroy fetal RBCs."
    ],
    "hinglishMentorNote": "Mother Rh-negative aur child Rh-positive hone par Erythroblastosis foetalis hota hai. Isliye Option (A) bilkul sahi answer hai.",
    "shortcutTrick": "Mother Rh(-) & Fetus Rh(+) = Erythroblastosis foetalis."
  },
  {
    "id": "neet-s1-zoo-190",
    "track": "NEET",
    "subject": "Biology",
    "chapterId": "neet-set01-190",
    "chapterName": "Excretion - Uric Acid",
    "ncertRef": "NCERT 2026-27 (Excretion - Uric Acid)",
    "yearTag": "NEET 2023",
    "format": "MCQ",
    "difficulty": "Easy",
    "prompt": "Uricotelic excretion, in which nitrogenous waste is eliminated as uric acid pellets with minimum water loss, is an adaptation in:",
    "options": [
      "Reptiles, Birds, Land snails, and Insects",
      "Mammals and Amphibians",
      "Bony fishes and Aquatic amphibians",
      "Cartilaginous fishes"
    ],
    "correctIndex": 0,
    "solutionSteps": [
      "Uricotelic animals excrete nitrogenous waste primarily as uric acid, which is insoluble and requires minimal water for excretion.",
      "NCERT states that Reptiles, Birds, Land snails, and Insects are uricotelic organisms adapted to conserve vital water in terrestrial habitats."
    ],
    "hinglishMentorNote": "Pani bachane ke liye Birds, Reptiles, Insects aur Land snails uric acid ke paste ya pellet ke roop mein excretion karte hain. Isliye Option (A) bilkul sahi hai.",
    "shortcutTrick": "Uricotelic = B-R-I-S (Birds, Reptiles, Insects, Snails) save maximum water."
  },
  {
    "id": "neet-s1-zoo-191",
    "track": "NEET",
    "subject": "Biology",
    "chapterId": "neet-set01-191",
    "chapterName": "Locomotion - Gout",
    "ncertRef": "NCERT 2026-27 (Locomotion - Gout)",
    "yearTag": "NEET 2023",
    "format": "MCQ",
    "difficulty": "Moderate",
    "prompt": "Gout is a painful inflammation of joints caused by the accumulation of crystals of:",
    "options": [
      "Uric acid (monosodium urate)",
      "Calcium carbonate",
      "Lactic acid",
      "Cholesterol"
    ],
    "correctIndex": 0,
    "solutionSteps": [
      "NCERT Class 11, Chapter 20: Gout is a painful metabolic disease characterized by severe inflammation of the joints.",
      "It is caused by hyperuricemia leading to the deposition of sharp monosodium urate (uric acid) crystals in synovial spaces and surrounding articular tissues."
    ],
    "hinglishMentorNote": "Blood mein uric acid badhne par uske monosodium urate crystals joints mein jam jate hain, jisse dard aur sujan (Gout) hoti hai. Isliye Option (A) bilkul sahi hai.",
    "shortcutTrick": "Gout = Uric acid crystal accumulation in joints."
  },
  {
    "id": "neet-s1-zoo-192",
    "track": "NEET",
    "subject": "Biology",
    "chapterId": "neet-set01-192",
    "chapterName": "Neural - Cranial Meninges",
    "ncertRef": "NCERT 2026-27 (Neural - Cranial Meninges)",
    "yearTag": "NEET 2023",
    "format": "MCQ",
    "difficulty": "Tough",
    "prompt": "The middle thin, web-like vascular layer of the cranial meninges protecting the human brain is the:",
    "options": [
      "Arachnoid mater",
      "Dura mater",
      "Pia mater",
      "Corpus callosum"
    ],
    "correctIndex": 0,
    "solutionSteps": [
      "Human brain is covered and protected by three cranial meninges from outside to inside: outer Dura mater, middle Arachnoid mater, and inner Pia mater.",
      "Arachnoid mater is a very thin, delicate, web-like middle layer that provides cushioning between dura and pia mater."
    ],
    "hinglishMentorNote": "Brain ki teen layers yaad rakhne ke liye sequence outer dura, middle arachnoid aur inner pia hota hai, isliye middle web-like layer Arachnoid mater hai. Option (A) bilkul sahi hai.",
    "shortcutTrick": "Cranial meninges trick (Outside to Inside): 'D-A-P' (Dura -> Arachnoid -> Pia)."
  },
  {
    "id": "neet-s1-zoo-193",
    "track": "NEET",
    "subject": "Biology",
    "chapterId": "neet-set01-193",
    "chapterName": "Endocrine - Aldosterone",
    "ncertRef": "NCERT 2026-27 (Endocrine - Aldosterone)",
    "yearTag": "NEET 2023",
    "format": "MCQ",
    "difficulty": "Easy",
    "prompt": "Aldosterone, secreted by zona glomerulosa of the adrenal cortex, acts on renal tubules to:",
    "options": [
      "Increase reabsorption of Na+ and water, and promote excretion of K+",
      "Increase excretion of Na+",
      "Inhibit water reabsorption",
      "Lower blood pressure"
    ],
    "correctIndex": 0,
    "solutionSteps": [
      "Aldosterone is a mineralocorticoid secreted by the zona glomerulosa of the adrenal cortex.",
      "It acts primarily on the distal convoluted tubules and collecting ducts of nephrons to stimulate the active reabsorption of Na+ and water, while promoting the excretion of K+ and phosphate ions."
    ],
    "hinglishMentorNote": "Aldosterone hamare body me sodium aur paani ko retain karta hai aur potassium ko bahar nikalta hai taaki blood volume aur pressure bana rahe. Isliye Option (A) bilkul sahi hai.",
    "shortcutTrick": "Aldosterone = Na+ and Water IN, K+ and Phosphate OUT."
  },
  {
    "id": "neet-s1-zoo-194",
    "track": "NEET",
    "subject": "Biology",
    "chapterId": "neet-set01-194",
    "chapterName": "Human Reproduction - Placenta",
    "ncertRef": "NCERT 2026-27 (Human Reproduction - Placenta)",
    "yearTag": "NEET 2023",
    "format": "MCQ",
    "difficulty": "Moderate",
    "prompt": "The structural and functional unit between the developing embryo and maternal body is called:",
    "options": [
      "Placenta",
      "Amnion",
      "Allantois",
      "Umbilical artery"
    ],
    "correctIndex": 0,
    "solutionSteps": [
      "After implantation, chorionic villi from the trophoblast and uterine tissue interdigitate together.",
      "This integrated structure forms the structural and functional unit between the developing fetus and the maternal body, termed the placenta, which facilitates nutrient/gas exchange and waste removal."
    ],
    "hinglishMentorNote": "Embryo aur mother ke beech ka connection aur exchange unit placenta hi hota hai. Isliye Option (A) bilkul sahi hai.",
    "shortcutTrick": "NCERT direct line: Chorionic villi + Uterine tissue = Placenta."
  },
  {
    "id": "neet-s1-zoo-195",
    "track": "NEET",
    "subject": "Biology",
    "chapterId": "neet-set01-195",
    "chapterName": "Reproductive Health - MTP",
    "ncertRef": "NCERT 2026-27 (Reproductive Health - MTP)",
    "yearTag": "NEET 2023",
    "format": "MCQ",
    "difficulty": "Tough",
    "prompt": "According to Indian Medical Termination of Pregnancy (MTP) Amendment Act, pregnancy may be terminated safely within:",
    "options": [
      "First trimester (up to 12 weeks of pregnancy)",
      "Second trimester only",
      "Third trimester",
      "Any time before delivery"
    ],
    "correctIndex": 0,
    "solutionSteps": [
      "Medical Termination of Pregnancy (MTP) is considered relatively safe during the first trimester (up to 12 weeks of pregnancy).",
      "Second trimester terminations are considerably more hazardous because the fetus becomes intimately associated with maternal tissues."
    ],
    "hinglishMentorNote": "NCERT ke mutabik first trimester yaani 12 weeks tak MTP safe maani jaati hai, uske baad complications badh jaate hain. Isliye Option (A) bilkul sahi hai.",
    "shortcutTrick": "MTP Safe Window = 1st Trimester (up to 12 weeks)."
  },
  {
    "id": "neet-s1-zoo-196",
    "track": "NEET",
    "subject": "Biology",
    "chapterId": "neet-set01-196",
    "chapterName": "Evolution - Analogous Organs",
    "ncertRef": "NCERT 2026-27 (Evolution - Analogous Organs)",
    "yearTag": "NEET 2023",
    "format": "MCQ",
    "difficulty": "Easy",
    "prompt": "The wings of a bird and the wings of an insect perform flight, but have completely different embryonic origin and anatomical structures. This is an example of:",
    "options": [
      "Analogous organs showing convergent evolution",
      "Homologous organs",
      "Vestigial organs",
      "Parallel mutations"
    ],
    "correctIndex": 0,
    "solutionSteps": [
      "Wings of a bird (modified forelimbs with bones) and wings of an insect (membrane folds with chitin) differ completely in their anatomical structure and embryonic origin.",
      "Since both structures perform the common function of flight due to similar environmental pressure, they are analogous organs displaying convergent evolution."
    ],
    "hinglishMentorNote": "Jab origin alag ho par function same ho, toh unhe analogous organs kehte hain jo convergent evolution dikhate hain. Option (A) bilkul sahi hai.",
    "shortcutTrick": "Different origin + Same function = Analogous (Convergent evolution)."
  },
  {
    "id": "neet-s1-zoo-197",
    "track": "NEET",
    "subject": "Biology",
    "chapterId": "neet-set01-197",
    "chapterName": "Human Health - Typhoid Test",
    "ncertRef": "NCERT 2026-27 (Human Health - Typhoid Test)",
    "yearTag": "NEET 2023",
    "format": "MCQ",
    "difficulty": "Moderate",
    "prompt": "Typhoid fever caused by Salmonella typhi is routinely diagnosed in clinical laboratories using which serological test?",
    "options": [
      "Widal test",
      "ELISA test",
      "Mantoux test",
      "Western blot"
    ],
    "correctIndex": 0,
    "solutionSteps": [
      "Typhoid fever is a bacterial infection caused by Salmonella typhi affecting the small intestine.",
      "In clinical laboratories, it is routinely and definitively diagnosed through the Widal test, which detects agglutinating antibodies against O and H antigens of S. typhi."
    ],
    "hinglishMentorNote": "Typhoid ke diagnosis ke liye standard serological test Widal test hi hota hai. Isliye Option (A) bilkul sahi hai.",
    "shortcutTrick": "Typhoid = Widal Test (Salmonella typhi)."
  },
  {
    "id": "neet-s1-zoo-198",
    "track": "NEET",
    "subject": "Biology",
    "chapterId": "neet-set01-198",
    "chapterName": "Biotechnology - ADA Defect",
    "ncertRef": "NCERT 2026-27 (Biotechnology - ADA Defect)",
    "yearTag": "NEET 2023",
    "format": "MCQ",
    "difficulty": "Tough",
    "prompt": "The enzyme Adenosine Deaminase (ADA) is crucial for the proper functioning of which human system?",
    "options": [
      "Immune system",
      "Digestive system",
      "Circulatory system",
      "Excretory system"
    ],
    "correctIndex": 0,
    "solutionSteps": [
      "Adenosine Deaminase (ADA) catalyzes the deamination of adenosine to inosine during purine metabolism.",
      "In the absence of ADA, toxic deoxyadenosine metabolites accumulate and selectively destroy T-lymphocytes, severely crippling the immune system (causing SCID)."
    ],
    "hinglishMentorNote": "ADA enzyme immune cells (T-lymphocytes) ke survival ke liye bohot zaroori hota hai, iski deficiency se SCID bimari hoti hai. Isliye Option (A) bilkul sahi hai.",
    "shortcutTrick": "ADA deficiency = SCID = Immune system failure."
  },
  {
    "id": "neet-s1-zoo-199",
    "track": "NEET",
    "subject": "Biology",
    "chapterId": "neet-set01-199",
    "chapterName": "Animal Kingdom - Cyclostomata",
    "ncertRef": "NCERT 2026-27 (Animal Kingdom - Cyclostomata)",
    "yearTag": "NEET 2023",
    "format": "MCQ",
    "difficulty": "Easy",
    "prompt": "Which of the following jawless vertebrates (Cyclostomes) migrates from marine habitat to freshwater rivers for spawning and dies shortly afterwards (anadromous migration)?",
    "options": [
      "Petromyzon (Lamprey)",
      "Myxine (Hagfish)",
      "Scoliodon (Dogfish)",
      "Exocoetus"
    ],
    "correctIndex": 0,
    "solutionSteps": [
      "Cyclostomes are jawless marine vertebrates that migrate to freshwater rivers for spawning (anadromous migration).",
      "Petromyzon (Lamprey) spawns in freshwater and dies within a few days; its ammocoete larva undergoes metamorphosis and returns to the ocean."
    ],
    "hinglishMentorNote": "Petromyzon marine se freshwater me ande dene jaata hai aur spawning ke baad mar jaata hai. Isliye Option (A) bilkul sahi hai.",
    "shortcutTrick": "Petromyzon (Lamprey) = Anadromous migration (Sea to Fresh water, dies after spawning)."
  },
  {
    "id": "neet-s1-zoo-200",
    "track": "NEET",
    "subject": "Biology",
    "chapterId": "neet-set01-200",
    "chapterName": "Human Reproduction - Hormonal Control",
    "ncertRef": "NCERT 2026-27 (Human Reproduction - Hormonal Control)",
    "yearTag": "NEET 2023",
    "format": "MCQ",
    "difficulty": "Moderate",
    "prompt": "The hormone responsible for the ejection (let-down reflex) of milk from mammary glands during breastfeeding is:",
    "options": [
      "Oxytocin",
      "Prolactin",
      "Progesterone",
      "Estrogen"
    ],
    "correctIndex": 0,
    "solutionSteps": [
      "Prolactin stimulates milk synthesis in alveoli.",
      "Oxytocin causes contraction of myoepithelial cells around alveoli, facilitating milk ejection (let-down reflex)."
    ],
    "hinglishMentorNote": "Milk production = Prolactin; Milk ejection = Oxytocin. Isliye Option (A) bilkul sahi answer hai.",
    "shortcutTrick": "Milk ejection = Oxytocin; Milk synthesis = Prolactin."
  }
];
