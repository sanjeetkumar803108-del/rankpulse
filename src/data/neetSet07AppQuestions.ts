import { Question } from '../types';

export const NEET_SET_07_APP_QUESTIONS: Question[] = 
[
  {
    "id": "rp-neet07-q001",
    "track": "NEET",
    "subject": "Physics",
    "chapterId": "neet-set07-1",
    "chapterName": "Units & Dimensions",
    "ncertRef": "NCERT 2026-27 (Units & Dimensions)",
    "yearTag": "NEET 2020",
    "format": "MCQ",
    "difficulty": "Easy",
    "prompt": "The dimensional formula of the magnetic permeability of free space (mu_0) is:",
    "options": [
      "[M L T^-2 A^-2]",
      "[M L^2 T^-2 A^-1]",
      "[M L T^-1 A^-2]",
      "[M^-1 L^-3 T^4 A^2]"
    ],
    "correctIndex": 0,
    "solutionSteps": [
      "From magnetic force between two parallel currents: F / L = (mu_0 * I1 * I2) / (2 pi d).",
      "mu_0 = 2 pi d * F / (L * I1 * I2) = [L] * [M L T^-2] / ([L] * [A^2]) = [M L T^-2 A^-2]."
    ],
    "hinglishMentorNote": "Bade Bhai Mentor Tip: mu_0 ka dimensional formula [M L T^-2 A^-2] hota hai. Isliye Option (A) bilkul sahi answer hai.",
    "shortcutTrick": "Shortcut / Exam Trick: mu_0 = [M L T^-2 A^-2]."
  },
  {
    "id": "rp-neet07-q002",
    "track": "NEET",
    "subject": "Physics",
    "chapterId": "neet-set07-2",
    "chapterName": "Kinematics",
    "ncertRef": "NCERT 2026-27 (Kinematics)",
    "yearTag": "NEET 2021",
    "format": "MCQ",
    "difficulty": "Moderate",
    "prompt": "The displacement x of a particle moving along the x-axis depends on time t according to x = 8 + 12 t - t^3 (where x is in meters and t in seconds). The velocity of the particle when its acceleration becomes zero is:",
    "options": [
      "12 m/s",
      "24 m/s",
      "Zero",
      "36 m/s"
    ],
    "correctIndex": 0,
    "solutionSteps": [
      "Velocity v = dx / dt = 12 - 3 t^2.",
      "Acceleration a = dv / dt = -6 t.",
      "Setting a = 0 => -6 t = 0 => t = 0 s.",
      "At t = 0 s: v = 12 - 3(0)^2 = 12 m/s."
    ],
    "hinglishMentorNote": "Bade Bhai Mentor Tip: Acceleration a = -6t = 0 par time t = 0 hota hai, velocity v = 12 m/s bachti hai. Isliye Option (A) bilkul sahi answer hai.",
    "shortcutTrick": "Shortcut / Exam Trick: a = -6t = 0 => t = 0 => v = 12 m/s."
  },
  {
    "id": "rp-neet07-q003",
    "track": "NEET",
    "subject": "Physics",
    "chapterId": "neet-set07-3",
    "chapterName": "Kinematics",
    "ncertRef": "NCERT 2026-27 (Kinematics)",
    "yearTag": "NEET 2022",
    "format": "MCQ",
    "difficulty": "Tough",
    "prompt": "A projectile is launched from ground level with speed u at an angle theta to the horizontal. If the projection speed is doubled keeping the launch angle unchanged, the total time of flight will:",
    "options": [
      "Double (become 2 times)",
      "Become 4 times",
      "Remain unchanged",
      "Become sqrt(2) times"
    ],
    "correctIndex": 0,
    "solutionSteps": [
      "Time of flight T = (2 u sin theta) / g.",
      "Since g and theta are constant, T is directly proportional to initial speed u.",
      "Doubling u (2u) doubles the time of flight T: T' = 2 T."
    ],
    "hinglishMentorNote": "Bade Bhai Mentor Tip: Time of flight u ke directly proportional hota hai: T = 2u sin(theta)/g. Isliye Option (A) bilkul sahi answer hai.",
    "shortcutTrick": "Shortcut / Exam Trick: T proportional to u => Speed 2x => Time 2x."
  },
  {
    "id": "rp-neet07-q004",
    "track": "NEET",
    "subject": "Physics",
    "chapterId": "neet-set07-4",
    "chapterName": "Laws of Motion",
    "ncertRef": "NCERT 2026-27 (Laws of Motion)",
    "yearTag": "NEET 2020",
    "format": "MCQ",
    "difficulty": "Easy",
    "prompt": "A passenger of mass m stands on a weighing scale inside an elevator accelerating vertically upward with an acceleration a = g / 2. The reading of the scale (apparent weight) is:",
    "options": [
      "(3 / 2) m g",
      "(1 / 2) m g",
      "m g",
      "2 m g"
    ],
    "correctIndex": 0,
    "solutionSteps": [
      "For upward acceleration: N - m g = m a => N = m (g + a).",
      "Substituting a = g / 2: N = m (g + g / 2) = (3 / 2) m g = 1.5 m g."
    ],
    "hinglishMentorNote": "Bade Bhai Mentor Tip: Upward accelerating lift me apparent weight N = m(g + a) = 1.5 mg ho jata hai. Isliye Option (A) bilkul sahi answer hai.",
    "shortcutTrick": "Shortcut / Exam Trick: Upward acceleration = m(g + a) = 1.5 mg."
  },
  {
    "id": "rp-neet07-q005",
    "track": "NEET",
    "subject": "Physics",
    "chapterId": "neet-set07-5",
    "chapterName": "Laws of Motion",
    "ncertRef": "NCERT 2026-27 (Laws of Motion)",
    "yearTag": "NEET 2021",
    "format": "MCQ",
    "difficulty": "Moderate",
    "prompt": "Three blocks of masses m1 = 2 kg, m2 = 3 kg, and m3 = 5 kg are placed in contact on a frictionless horizontal table. A horizontal pushing force F = 20 N is applied on m1. The contact force between m2 and m3 is:",
    "options": [
      "10 N",
      "4 N",
      "6 N",
      "14 N"
    ],
    "correctIndex": 0,
    "solutionSteps": [
      "Common acceleration of system: a = F / (m1 + m2 + m3) = 20 N / (2 + 3 + 5 kg) = 2 m/s^2.",
      "The contact force between m2 and m3 accelerates only block m3: F_contact = m3 * a = 5 kg * 2 m/s^2 = 10 N."
    ],
    "hinglishMentorNote": "Bade Bhai Mentor Tip: Common acceleration 2 m/s^2 aayega. m2 aur m3 ke beech ka contact force aage wale mass (5 kg) ko push karta hai: 5 * 2 = 10 N. Isliye Option (A) bilkul sahi answer hai.",
    "shortcutTrick": "Shortcut / Exam Trick: F_contact = m3 * a = 5 * 2 = 10 N."
  },
  {
    "id": "rp-neet07-q006",
    "track": "NEET",
    "subject": "Physics",
    "chapterId": "neet-set07-6",
    "chapterName": "Work, Power & Energy",
    "ncertRef": "NCERT 2026-27 (Work, Power & Energy)",
    "yearTag": "NEET 2022",
    "format": "MCQ",
    "difficulty": "Tough",
    "prompt": "A constant force F = (2 i_hat + 3 j_hat + 4 k_hat) N acts on a body producing an instantaneous velocity v = (3 i_hat - 4 j_hat + 5 k_hat) m/s. The instantaneous power delivered to the body is:",
    "options": [
      "14 W",
      "20 W",
      "29 W",
      "9 W"
    ],
    "correctIndex": 0,
    "solutionSteps": [
      "Instantaneous power P = F . v = (2 * 3) + (3 * -4) + (4 * 5) W.",
      "P = 6 - 12 + 20 = 14 W."
    ],
    "hinglishMentorNote": "Bade Bhai Mentor Tip: Power scalar dot product F . v hota hai: 6 - 12 + 20 = 14 W. Isliye Option (A) bilkul sahi answer hai.",
    "shortcutTrick": "Shortcut / Exam Trick: P = F . v = 6 - 12 + 20 = 14 W."
  },
  {
    "id": "rp-neet07-q007",
    "track": "NEET",
    "subject": "Physics",
    "chapterId": "neet-set07-7",
    "chapterName": "Work, Power & Energy",
    "ncertRef": "NCERT 2026-27 (Work, Power & Energy)",
    "yearTag": "NEET 2023",
    "format": "MCQ",
    "difficulty": "Easy",
    "prompt": "An electric pump of power 2 kW is used to lift water from a ground reservoir to a tank at a height of 10 m. Assuming 100% efficiency and g = 10 m/s^2, the mass of water lifted in 1 minute is:",
    "options": [
      "1200 kg",
      "600 kg",
      "120 kg",
      "2000 kg"
    ],
    "correctIndex": 0,
    "solutionSteps": [
      "Work done in lifting mass m to height h: W = m g h.",
      "Total energy supplied in t = 60 s: E = P * t = 2000 W * 60 s = 120,000 J.",
      "m = E / (g h) = 120,000 / (10 * 10) = 120,000 / 100 = 1200 kg."
    ],
    "hinglishMentorNote": "Bade Bhai Mentor Tip: Power P = mgh / t => m = P t / (gh) = (2000 * 60) / 100 = 1200 kg. Isliye Option (A) bilkul sahi answer hai.",
    "shortcutTrick": "Shortcut / Exam Trick: m = (2000 * 60) / 100 = 1200 kg."
  },
  {
    "id": "rp-neet07-q008",
    "track": "NEET",
    "subject": "Physics",
    "chapterId": "neet-set07-8",
    "chapterName": "Rotational Motion",
    "ncertRef": "NCERT 2026-27 (Rotational Motion)",
    "yearTag": "NEET 2020",
    "format": "MCQ",
    "difficulty": "Moderate",
    "prompt": "A student sits on a freely rotating swivel chair with his arms outstretched holding heavy weights. When he pulls his arms inward toward his chest, his moment of inertia decreases to half. Assuming no external torque acts on the system, his angular velocity (omega) will:",
    "options": [
      "Double (become 2 times)",
      "Become half",
      "Become 4 times",
      "Remain unchanged"
    ],
    "correctIndex": 0,
    "solutionSteps": [
      "Since external torque is zero (tau_ext = 0), angular momentum is conserved: L = I * omega = constant.",
      "I1 * omega1 = I2 * omega2 => I * omega = (I / 2) * omega2 => omega2 = 2 omega.",
      "Angular speed doubles, while rotational kinetic energy E = L^2 / (2 I) also doubles because of muscular work done."
    ],
    "hinglishMentorNote": "Bade Bhai Mentor Tip: Angular momentum L = I omega constant rehta hai. Arms fold karne se I aadha ho jata hai, toh angular velocity omega double ho jati hai. Isliye Option (A) bilkul sahi answer hai.",
    "shortcutTrick": "Shortcut / Exam Trick: I -> I/2 => omega -> 2 omega."
  },
  {
    "id": "rp-neet07-q009",
    "track": "NEET",
    "subject": "Physics",
    "chapterId": "neet-set07-9",
    "chapterName": "Rotational Motion",
    "ncertRef": "NCERT 2026-27 (Rotational Motion)",
    "yearTag": "NEET 2021",
    "format": "MCQ",
    "difficulty": "Tough",
    "prompt": "A flywheel of moment of inertia I = 2.5 kg m^2 is rotating about a fixed axis. The torque required to produce an angular acceleration of 4 rad/s^2 in the flywheel is:",
    "options": [
      "10 N m",
      "5 N m",
      "2.5 N m",
      "20 N m"
    ],
    "correctIndex": 0,
    "solutionSteps": [
      "Rotational analogue of Newton second law: tau = I * alpha.",
      "tau = 2.5 kg m^2 * 4 rad/s^2 = 10 N m."
    ],
    "hinglishMentorNote": "Bade Bhai Mentor Tip: Torque tau = I alpha = 2.5 * 4 = 10 N m. Isliye Option (A) bilkul sahi answer hai.",
    "shortcutTrick": "Shortcut / Exam Trick: tau = 2.5 * 4 = 10 N m."
  },
  {
    "id": "rp-neet07-q010",
    "track": "NEET",
    "subject": "Physics",
    "chapterId": "neet-set07-10",
    "chapterName": "Gravitation",
    "ncertRef": "NCERT 2026-27 (Gravitation)",
    "yearTag": "NEET 2022",
    "format": "MCQ",
    "difficulty": "Easy",
    "prompt": "At what depth d below the surface of the Earth (radius R) does the acceleration due to gravity become half of its value at the surface (g / 2)?",
    "options": [
      "R / 2",
      "R / 4",
      "R / sqrt(2)",
      "3 R / 4"
    ],
    "correctIndex": 0,
    "solutionSteps": [
      "Formula for gravity at depth d: g_d = g * (1 - d / R).",
      "Setting g_d = g / 2 => 1 - d / R = 1 / 2 => d / R = 1 / 2 => d = R / 2."
    ],
    "hinglishMentorNote": "Bade Bhai Mentor Tip: Depth formula g_d = g(1 - d/R). Half value ke liye d = R/2. Isliye Option (A) bilkul sahi answer hai.",
    "shortcutTrick": "Shortcut / Exam Trick: d = R / 2."
  },
  {
    "id": "rp-neet07-q011",
    "track": "NEET",
    "subject": "Physics",
    "chapterId": "neet-set07-11",
    "chapterName": "Gravitation",
    "ncertRef": "NCERT 2026-27 (Gravitation)",
    "yearTag": "NEET 2020",
    "format": "MCQ",
    "difficulty": "Moderate",
    "prompt": "The gravitational potential V at a height h = R above the surface of the Earth (where R is Earth radius and M is Earth mass) is:",
    "options": [
      "-(G M) / (2 R)",
      "-(G M) / R",
      "-(2 G M) / R",
      "-(G M) / (4 R)"
    ],
    "correctIndex": 0,
    "solutionSteps": [
      "Gravitational potential at distance r from Earth center: V(r) = -(G M) / r.",
      "Here r = R + h = R + R = 2 R.",
      "Hence V = -(G M) / (2 R)."
    ],
    "hinglishMentorNote": "Bade Bhai Mentor Tip: Earth ke center se distance r = R + h = 2R hoti hai, isliye V = -GM / (2R). Isliye Option (A) bilkul sahi answer hai.",
    "shortcutTrick": "Shortcut / Exam Trick: V = -GM / (R + h) = -GM / 2R."
  },
  {
    "id": "rp-neet07-q012",
    "track": "NEET",
    "subject": "Physics",
    "chapterId": "neet-set07-12",
    "chapterName": "Solids",
    "ncertRef": "NCERT 2026-27 (Solids)",
    "yearTag": "NEET 2021",
    "format": "MCQ",
    "difficulty": "Tough",
    "prompt": "In the stress versus strain graph for a metallic wire within the proportional limit, the slope of the linear region represents:",
    "options": [
      "Young modulus of elasticity (Y)",
      "Bulk modulus (B)",
      "Shear modulus (G)",
      "Poisson ratio (sigma)"
    ],
    "correctIndex": 0,
    "solutionSteps": [
      "According to Hooke law within elastic limit: Stress = Y * Strain.",
      "Slope = Stress / Strain = Y (Young modulus of elasticity of the material)."
    ],
    "hinglishMentorNote": "Bade Bhai Mentor Tip: Stress-strain curve ka slope elastic region me Young modulus Y deta hai. Isliye Option (A) bilkul sahi answer hai.",
    "shortcutTrick": "Shortcut / Exam Trick: Slope = Stress / Strain = Young Modulus."
  },
  {
    "id": "rp-neet07-q013",
    "track": "NEET",
    "subject": "Physics",
    "chapterId": "neet-set07-13",
    "chapterName": "Fluids",
    "ncertRef": "NCERT 2026-27 (Fluids)",
    "yearTag": "NEET 2022",
    "format": "MCQ",
    "difficulty": "Easy",
    "prompt": "A spherical soap bubble of radius R is formed in air. If the surface tension of the soap solution is T, the excess pressure Delta P inside the bubble is:",
    "options": [
      "4 T / R",
      "2 T / R",
      "T / R",
      "8 T / R"
    ],
    "correctIndex": 0,
    "solutionSteps": [
      "A soap bubble has two free liquid-air surfaces (inner and outer).",
      "Each surface contributes 2 T / R to excess pressure: Delta P = 2 * (2 T / R) = 4 T / R.",
      "(Liquid drop with single surface has Delta P = 2 T / R)."
    ],
    "hinglishMentorNote": "Bade Bhai Mentor Tip: Soap bubble ke do surfaces hote hain isliye excess pressure 4T/R hota hai. Isliye Option (A) bilkul sahi answer hai.",
    "shortcutTrick": "Shortcut / Exam Trick: Soap bubble = 4T / R (Drop = 2T / R)."
  },
  {
    "id": "rp-neet07-q014",
    "track": "NEET",
    "subject": "Physics",
    "chapterId": "neet-set07-14",
    "chapterName": "Fluids",
    "ncertRef": "NCERT 2026-27 (Fluids)",
    "yearTag": "NEET 2023",
    "format": "MCQ",
    "difficulty": "Moderate",
    "prompt": "A tiny spherical lead shot of radius r falls through a viscous liquid column under gravity. The terminal velocity v_t acquired by the shot varies with its radius r as:",
    "options": [
      "v_t proportional to r^2",
      "v_t proportional to r",
      "v_t proportional to 1 / r",
      "v_t proportional to r^3"
    ],
    "correctIndex": 0,
    "solutionSteps": [
      "Stokes law terminal velocity formula: v_t = [2 r^2 (rho - sigma) g] / (9 eta).",
      "Therefore, terminal velocity is directly proportional to the square of the radius: v_t proportional to r^2."
    ],
    "hinglishMentorNote": "Bade Bhai Mentor Tip: Terminal velocity radius ke square ke directly proportional hoti hai: v_t proportional to r^2. Isliye Option (A) bilkul sahi answer hai.",
    "shortcutTrick": "Shortcut / Exam Trick: v_t proportional to r^2."
  },
  {
    "id": "rp-neet07-q015",
    "track": "NEET",
    "subject": "Physics",
    "chapterId": "neet-set07-15",
    "chapterName": "Thermal Properties",
    "ncertRef": "NCERT 2026-27 (Thermal Properties)",
    "yearTag": "NEET 2020",
    "format": "MCQ",
    "difficulty": "Tough",
    "prompt": "For an isotropic solid material, the ratio of the coefficient of linear expansion (alpha), superficial expansion (beta), and cubical expansion (gamma) is:",
    "options": [
      "1 : 2 : 3",
      "3 : 2 : 1",
      "1 : 1 : 1",
      "1 : 4 : 9"
    ],
    "correctIndex": 0,
    "solutionSteps": [
      "For isotropic solids: beta = 2 alpha and gamma = 3 alpha.",
      "Hence the ratio alpha : beta : gamma = alpha : 2 alpha : 3 alpha = 1 : 2 : 3."
    ],
    "hinglishMentorNote": "Bade Bhai Mentor Tip: Linear, areal aur volumetric expansion coefficients ka ratio 1 : 2 : 3 hota hai. Isliye Option (A) bilkul sahi answer hai.",
    "shortcutTrick": "Shortcut / Exam Trick: alpha : beta : gamma = 1 : 2 : 3."
  },
  {
    "id": "rp-neet07-q016",
    "track": "NEET",
    "subject": "Physics",
    "chapterId": "neet-set07-16",
    "chapterName": "Thermal Properties",
    "ncertRef": "NCERT 2026-27 (Thermal Properties)",
    "yearTag": "NEET 2021",
    "format": "MCQ",
    "difficulty": "Easy",
    "prompt": "According to Stefan-Boltzmann law, the total radiant energy E emitted per unit time by a blackbody of surface area A at absolute temperature T is given by:",
    "options": [
      "E = sigma * A * T^4",
      "E = sigma * A * T^2",
      "E = sigma * A / T^4",
      "E = sigma * T^4 / A"
    ],
    "correctIndex": 0,
    "solutionSteps": [
      "Stefan-Boltzmann law states that emissive power of a blackbody is proportional to fourth power of absolute temperature: E / A = sigma T^4.",
      "Total energy radiated per second: E = sigma * A * T^4."
    ],
    "hinglishMentorNote": "Bade Bhai Mentor Tip: Blackbody radiation energy fourth power of absolute temperature ke proportional hoti hai: E = sigma A T^4. Isliye Option (A) bilkul sahi answer hai.",
    "shortcutTrick": "Shortcut / Exam Trick: E = sigma A T^4."
  },
  {
    "id": "rp-neet07-q017",
    "track": "NEET",
    "subject": "Physics",
    "chapterId": "neet-set07-17",
    "chapterName": "Thermodynamics",
    "ncertRef": "NCERT 2026-27 (Thermodynamics)",
    "yearTag": "NEET 2022",
    "format": "MCQ",
    "difficulty": "Moderate",
    "prompt": "The work done W by n moles of an ideal gas during a reversible isothermal expansion at temperature T from initial volume V1 to final volume V2 is:",
    "options": [
      "n R T * ln(V2 / V1)",
      "n R T * (V2 - V1)",
      "n C_v * (T2 - T1)",
      "n R T * ln(V1 / V2)"
    ],
    "correctIndex": 0,
    "solutionSteps": [
      "For isothermal process, T is constant: P = n R T / V.",
      "W = integral(P dV) from V1 to V2 = n R T * integral(dV / V) = n R T * ln(V2 / V1)."
    ],
    "hinglishMentorNote": "Bade Bhai Mentor Tip: Isothermal expansion me work done W = n R T ln(V2/V1) hota hai. Isliye Option (A) bilkul sahi answer hai.",
    "shortcutTrick": "Shortcut / Exam Trick: Isothermal work: W = n R T ln(V2 / V1)."
  },
  {
    "id": "rp-neet07-q018",
    "track": "NEET",
    "subject": "Physics",
    "chapterId": "neet-set07-18",
    "chapterName": "Thermodynamics",
    "ncertRef": "NCERT 2026-27 (Thermodynamics)",
    "yearTag": "NEET 2020",
    "format": "MCQ",
    "difficulty": "Tough",
    "prompt": "According to Joule law of thermodynamics, the internal energy (U) of a given mass of an ideal gas depends solely on its:",
    "options": [
      "Absolute temperature (T)",
      "Volume (V) alone",
      "Pressure (P) alone",
      "Both pressure and volume simultaneously"
    ],
    "correctIndex": 0,
    "solutionSteps": [
      "For an ideal gas, intermolecular potential energy is zero.",
      "The internal energy is entirely kinetic and is a function only of absolute temperature: U = (f/2) n R T.",
      "(dU / dV)_T = 0."
    ],
    "hinglishMentorNote": "Bade Bhai Mentor Tip: Ideal gas ki internal energy sirf aur sirf absolute temperature par depend karti hai. Isliye Option (A) bilkul sahi answer hai.",
    "shortcutTrick": "Shortcut / Exam Trick: Ideal gas internal energy = function of T only."
  },
  {
    "id": "rp-neet07-q019",
    "track": "NEET",
    "subject": "Physics",
    "chapterId": "neet-set07-19",
    "chapterName": "Kinetic Theory",
    "ncertRef": "NCERT 2026-27 (Kinetic Theory)",
    "yearTag": "NEET 2021",
    "format": "MCQ",
    "difficulty": "Easy",
    "prompt": "The root-mean-square speed of oxygen molecules at 300 K is v. At what temperature will its RMS speed become 2 v (double)?",
    "options": [
      "1200 K",
      "600 K",
      "900 K",
      "2400 K"
    ],
    "correctIndex": 0,
    "solutionSteps": [
      "RMS speed formula: v_rms = sqrt(3 R T / M) => v_rms proportional to sqrt(T).",
      "v2 / v1 = sqrt(T2 / T1) => 2 = sqrt(T2 / 300).",
      "Squaring both sides: 4 = T2 / 300 => T2 = 4 * 300 = 1200 K."
    ],
    "hinglishMentorNote": "Bade Bhai Mentor Tip: v proportional to sqrt(T). Speed 2x karne ke liye temperature ko 2^2 = 4 guna badhana padega: 4 * 300 = 1200 K. Isliye Option (A) bilkul sahi answer hai.",
    "shortcutTrick": "Shortcut / Exam Trick: Speed 2x => Temp 4x = 1200 K."
  },
  {
    "id": "rp-neet07-q020",
    "track": "NEET",
    "subject": "Physics",
    "chapterId": "neet-set07-20",
    "chapterName": "Oscillations",
    "ncertRef": "NCERT 2026-27 (Oscillations)",
    "yearTag": "NEET 2022",
    "format": "MCQ",
    "difficulty": "Moderate",
    "prompt": "For an oscillator performing simple harmonic motion with amplitude A, what fraction of its total mechanical energy is KINETIC when its displacement from the mean position is x = A / 2?",
    "options": [
      "3 / 4 (75%)",
      "1 / 4 (25%)",
      "1 / 2 (50%)",
      "2 / 3"
    ],
    "correctIndex": 0,
    "solutionSteps": [
      "Total energy in SHM: E_total = (1/2) m omega^2 A^2.",
      "Kinetic energy at displacement x: K = (1/2) m omega^2 (A^2 - x^2).",
      "For x = A / 2: K = (1/2) m omega^2 (A^2 - A^2 / 4) = (1/2) m omega^2 * (3 A^2 / 4) = (3 / 4) * E_total.",
      "Fraction of energy that is kinetic = 3 / 4 (75%), while potential energy is 1 / 4 (25%)."
    ],
    "hinglishMentorNote": "Bade Bhai Mentor Tip: x = A/2 par Potential energy 1/4 (25%) hoti hai aur Kinetic energy 3/4 (75%) hoti hai. Isliye Option (A) bilkul sahi answer hai.",
    "shortcutTrick": "Shortcut / Exam Trick: x = A/2 => K / E = 1 - (1/2)^2 = 3/4 (75%)."
  },
  {
    "id": "rp-neet07-q021",
    "track": "NEET",
    "subject": "Physics",
    "chapterId": "neet-set07-21",
    "chapterName": "Oscillations",
    "ncertRef": "NCERT 2026-27 (Oscillations)",
    "yearTag": "NEET 2020",
    "format": "MCQ",
    "difficulty": "Tough",
    "prompt": "If the length of a simple pendulum is increased by 21%, the percentage increase in its time period T will be:",
    "options": [
      "10%",
      "21%",
      "11%",
      "5%"
    ],
    "correctIndex": 0,
    "solutionSteps": [
      "Time period formula: T = 2 pi * sqrt(L / g) => T is proportional to sqrt(L).",
      "New length: L_new = L + 0.21 L = 1.21 L.",
      "New time period: T_new = T * sqrt(1.21) = 1.10 T.",
      "Percentage increase in time period = [(T_new - T) / T] * 100% = [(1.10 - 1.00) * 100%] = 10%."
    ],
    "hinglishMentorNote": "Bade Bhai Mentor Tip: T proportional to sqrt(L). sqrt(1.21) = 1.10, matlab time period me exactly 10% increase hoga. Isliye Option (A) bilkul sahi answer hai.",
    "shortcutTrick": "Shortcut / Exam Trick: L 1.21x => T sqrt(1.21)x = 1.10x => 10% increase."
  },
  {
    "id": "rp-neet07-q022",
    "track": "NEET",
    "subject": "Physics",
    "chapterId": "neet-set07-22",
    "chapterName": "Waves",
    "ncertRef": "NCERT 2026-27 (Waves)",
    "yearTag": "NEET 2021",
    "format": "MCQ",
    "difficulty": "Easy",
    "prompt": "The speed of longitudinal sound waves propagating through a long solid rod of Young modulus Y and density rho is given by:",
    "options": [
      "sqrt(Y / rho)",
      "sqrt(rho / Y)",
      "Y / rho",
      "sqrt(Y * rho)"
    ],
    "correctIndex": 0,
    "solutionSteps": [
      "Newton-Laplace formula for elastic waves in a solid rod: v = sqrt(Elastic modulus / Density).",
      "For longitudinal waves in a thin solid rod, elastic modulus is Young modulus Y: v = sqrt(Y / rho)."
    ],
    "hinglishMentorNote": "Bade Bhai Mentor Tip: Solid rod me sound wave ki speed v = sqrt(Y / rho) hoti hai. Isliye Option (A) bilkul sahi answer hai.",
    "shortcutTrick": "Shortcut / Exam Trick: Speed in solid rod = sqrt(Y / rho)."
  },
  {
    "id": "rp-neet07-q023",
    "track": "NEET",
    "subject": "Physics",
    "chapterId": "neet-set07-23",
    "chapterName": "Electrostatics",
    "ncertRef": "NCERT 2026-27 (Electrostatics)",
    "yearTag": "NEET 2022",
    "format": "MCQ",
    "difficulty": "Moderate",
    "prompt": "A point charge q is fixed in free space. The work done W in bringing a test charge q_0 from infinity to a point at distance r from q is:",
    "options": [
      "(q * q_0) / (4 pi epsilon_0 r)",
      "-(q * q_0) / (4 pi epsilon_0 r)",
      "(q * q_0) / (4 pi epsilon_0 r^2)",
      "Zero"
    ],
    "correctIndex": 0,
    "solutionSteps": [
      "Electric potential at distance r: V = q / (4 pi epsilon_0 r).",
      "Work done by external agent without acceleration: W_ext = q_0 * Delta V = q_0 * [V(r) - V(inf)].",
      "Since V(inf) = 0: W = (q * q_0) / (4 pi epsilon_0 r)."
    ],
    "hinglishMentorNote": "Bade Bhai Mentor Tip: Infinity se laane me work done electrostatic potential energy ke barabar hota hai: (q q_0)/(4 pi eps_0 r). Isliye Option (A) bilkul sahi answer hai.",
    "shortcutTrick": "Shortcut / Exam Trick: W = q_0 V = q q_0 / (4 pi eps_0 r)."
  },
  {
    "id": "rp-neet07-q024",
    "track": "NEET",
    "subject": "Physics",
    "chapterId": "neet-set07-24",
    "chapterName": "Electrostatics",
    "ncertRef": "NCERT 2026-27 (Electrostatics)",
    "yearTag": "NEET 2023",
    "format": "MCQ",
    "difficulty": "Tough",
    "prompt": "An air-filled parallel plate capacitor has a capacitance of C_0 = 10 muF. When the entire space between the plates is filled with a dielectric medium of dielectric constant K = 5, the new capacitance is:",
    "options": [
      "50 muF",
      "2 muF",
      "15 muF",
      "25 muF"
    ],
    "correctIndex": 0,
    "solutionSteps": [
      "Capacitance with dielectric medium: C = K * C_0.",
      "C = 5 * 10 muF = 50 muF."
    ],
    "hinglishMentorNote": "Bade Bhai Mentor Tip: Dielectric slab poori insert karne par capacitance K guna ho jati hai: 5 * 10 = 50 muF. Isliye Option (A) bilkul sahi answer hai.",
    "shortcutTrick": "Shortcut / Exam Trick: C = K C_0 = 5 * 10 = 50 muF."
  },
  {
    "id": "rp-neet07-q025",
    "track": "NEET",
    "subject": "Physics",
    "chapterId": "neet-set07-25",
    "chapterName": "Electrostatics",
    "ncertRef": "NCERT 2026-27 (Electrostatics)",
    "yearTag": "NEET 2020",
    "format": "MCQ",
    "difficulty": "Easy",
    "prompt": "Two point charges +4 q and +q are placed separated by a distance L in air. At what distance x from the charge +4 q is the net electric field zero (neutral point)?",
    "options": [
      "(2 / 3) L",
      "(1 / 3) L",
      "(1 / 2) L",
      "(3 / 4) L"
    ],
    "correctIndex": 0,
    "solutionSteps": [
      "At neutral point: E1 = E2 => (1 / 4 pi eps_0) * (4 q / x^2) = (1 / 4 pi eps_0) * (q / (L - x)^2).",
      "Taking square root: 2 / x = 1 / (L - x) => 2 L - 2 x = x => 3 x = 2 L => x = (2 / 3) L."
    ],
    "hinglishMentorNote": "Bade Bhai Mentor Tip: Neutral point formula: x = [sqrt(q1) / (sqrt(q1) + sqrt(q2))] * L = [2 / (2 + 1)] * L = 2L / 3. Isliye Option (A) bilkul sahi answer hai.",
    "shortcutTrick": "Shortcut / Exam Trick: x = (sqrt(4) / (sqrt(4) + 1)) * L = 2 L / 3."
  },
  {
    "id": "rp-neet07-q026",
    "track": "NEET",
    "subject": "Physics",
    "chapterId": "neet-set07-26",
    "chapterName": "Current Electricity",
    "ncertRef": "NCERT 2026-27 (Current Electricity)",
    "yearTag": "NEET 2021",
    "format": "MCQ",
    "difficulty": "Moderate",
    "prompt": "With an increase in temperature, the electrical resistance of metallic conductors and intrinsic semiconductors behave respectively as:",
    "options": [
      "Increases in metals (alpha > 0) and decreases in semiconductors (alpha < 0)",
      "Decreases in metals and increases in semiconductors",
      "Increases in both",
      "Decreases in both"
    ],
    "correctIndex": 0,
    "solutionSteps": [
      "In metals, rising temperature increases lattice vibrations and collision frequency of free electrons, so resistance increases (positive alpha).",
      "In semiconductors, rising temperature breaks covalent bonds, exponentially increasing carrier concentration (n), so resistance sharply decreases (negative alpha)."
    ],
    "hinglishMentorNote": "Bade Bhai Mentor Tip: Metals ka resistance garam karne par badhta hai (+ve alpha) aur Semiconductors ka ghat-ta hai (-ve alpha). Isliye Option (A) bilkul sahi answer hai.",
    "shortcutTrick": "Shortcut / Exam Trick: Metals: R increases; Semiconductors: R decreases."
  },
  {
    "id": "rp-neet07-q027",
    "track": "NEET",
    "subject": "Physics",
    "chapterId": "neet-set07-27",
    "chapterName": "Current Electricity",
    "ncertRef": "NCERT 2026-27 (Current Electricity)",
    "yearTag": "NEET 2022",
    "format": "MCQ",
    "difficulty": "Tough",
    "prompt": "Kirchhoff first rule (Junction rule, Sigma I = 0) and Kirchhoff second rule (Loop rule, Sigma Delta V = 0) are respectively based on the conservation of:",
    "options": [
      "Electric charge and Energy",
      "Energy and Electric charge",
      "Electric charge and Momentum",
      "Energy and Momentum"
    ],
    "correctIndex": 0,
    "solutionSteps": [
      "Junction rule states total current entering equals total current leaving, meaning no accumulation of electric charge (Conservation of Charge).",
      "Loop rule states sum of potential changes around any closed loop is zero, meaning work done around closed loop is zero (Conservation of Energy)."
    ],
    "hinglishMentorNote": "Bade Bhai Mentor Tip: Junction rule = Charge conservation; Loop rule = Energy conservation. Isliye Option (A) bilkul sahi answer hai.",
    "shortcutTrick": "Shortcut / Exam Trick: KCL = Charge; KVL = Energy."
  },
  {
    "id": "rp-neet07-q028",
    "track": "NEET",
    "subject": "Physics",
    "chapterId": "neet-set07-28",
    "chapterName": "Moving Charges",
    "ncertRef": "NCERT 2026-27 (Moving Charges)",
    "yearTag": "NEET 2020",
    "format": "MCQ",
    "difficulty": "Easy",
    "prompt": "A circular wire coil of radius R carries a steady electric current I. The magnitude of the magnetic field B at the center of the coil is:",
    "options": [
      "(mu_0 * I) / (2 * R)",
      "(mu_0 * I) / (4 pi * R)",
      "(mu_0 * I) / (2 pi * R)",
      "(mu_0 * I * R) / 2"
    ],
    "correctIndex": 0,
    "solutionSteps": [
      "By Biot-Savart law: dB = (mu_0 / 4 pi) * (I dl sin 90 / R^2).",
      "Integrating along circumference 2 pi R: B = (mu_0 / 4 pi) * (I * 2 pi R / R^2) = (mu_0 * I) / (2 R)."
    ],
    "hinglishMentorNote": "Bade Bhai Mentor Tip: Circular coil ke center par magnetic field B = mu_0 I / (2 R) hoti hai. Isliye Option (A) bilkul sahi answer hai.",
    "shortcutTrick": "Shortcut / Exam Trick: Center of circular loop: B = mu_0 I / 2 R."
  },
  {
    "id": "rp-neet07-q029",
    "track": "NEET",
    "subject": "Physics",
    "chapterId": "neet-set07-29",
    "chapterName": "Moving Charges",
    "ncertRef": "NCERT 2026-27 (Moving Charges)",
    "yearTag": "NEET 2021",
    "format": "MCQ",
    "difficulty": "Moderate",
    "prompt": "A charged particle q moves with velocity v in a uniform magnetic field B experiencing magnetic force F = q (v x B). The work done by this magnetic force on the charge is ALWAYS zero because:",
    "options": [
      "The magnetic force F is always perpendicular to velocity v (F . v = 0)",
      "Magnetic field contains no energy",
      "Velocity is constant in magnitude and direction",
      "The particle has no mass"
    ],
    "correctIndex": 0,
    "solutionSteps": [
      "Instantaneous power delivered by magnetic force: P = F . v = [q (v x B)] . v.",
      "Since cross product (v x B) is perpendicular to v, their dot product is identically zero: F . v = 0.",
      "Hence dW / dt = 0, so work done by magnetic force on a free charge is always ZERO."
    ],
    "hinglishMentorNote": "Bade Bhai Mentor Tip: Magnetic force hamesha velocity ke perpendicular hoti hai, isliye work done hamesha ZERO hota hai (kinetic energy constant rehti hai). Isliye Option (A) bilkul sahi answer hai.",
    "shortcutTrick": "Shortcut / Exam Trick: F perpendicular to v => Work done is ALWAYS ZERO."
  },
  {
    "id": "rp-neet07-q030",
    "track": "NEET",
    "subject": "Physics",
    "chapterId": "neet-set07-30",
    "chapterName": "Magnetism",
    "ncertRef": "NCERT 2026-27 (Magnetism)",
    "yearTag": "NEET 2022",
    "format": "MCQ",
    "difficulty": "Tough",
    "prompt": "Which of the following sets of properties correctly characterizes a DIAMAGNETIC material?",
    "options": [
      "Magnetic susceptibility chi is small and negative, and relative permeability mu_r < 1",
      "chi is large and positive, mu_r >> 1",
      "chi is small and positive, mu_r > 1",
      "chi is temperature dependent according to Curie law"
    ],
    "correctIndex": 0,
    "solutionSteps": [
      "Diamagnetic substances are feebly repelled by magnetic fields.",
      "Their magnetic susceptibility chi is negative and temperature independent.",
      "Relative permeability mu_r = 1 + chi < 1."
    ],
    "hinglishMentorNote": "Bade Bhai Mentor Tip: Diamagnetic materials ki susceptibility negative hoti hai aur mu_r 1 se kam hota hai. Isliye Option (A) bilkul sahi answer hai.",
    "shortcutTrick": "Shortcut / Exam Trick: Diamagnetic = Negative chi & mu_r < 1."
  },
  {
    "id": "rp-neet07-q031",
    "track": "NEET",
    "subject": "Physics",
    "chapterId": "neet-set07-31",
    "chapterName": "EMI",
    "ncertRef": "NCERT 2026-27 (EMI)",
    "yearTag": "NEET 2023",
    "format": "MCQ",
    "difficulty": "Easy",
    "prompt": "A circular coil of 100 turns and area 0.2 m^2 is placed perpendicular to a uniform magnetic field of 0.5 T. If the magnetic field collapses uniformly to zero in 0.1 s, the magnitude of induced emf in the coil is:",
    "options": [
      "100 V",
      "50 V",
      "10 V",
      "200 V"
    ],
    "correctIndex": 0,
    "solutionSteps": [
      "Initial magnetic flux through 1 turn: Phi_1 = B * A = 0.5 T * 0.2 m^2 = 0.1 Wb.",
      "Total initial flux linkage: N * Phi_1 = 100 * 0.1 = 10 Wb.",
      "Final flux = 0. Change in flux Delta Phi = 10 Wb in Delta t = 0.1 s.",
      "Induced emf e = |Delta Phi / Delta t| = 10 / 0.1 = 100 V."
    ],
    "hinglishMentorNote": "Bade Bhai Mentor Tip: e = N * A * Delta B / Delta t = 100 * 0.2 * 0.5 / 0.1 = 100 V. Isliye Option (A) bilkul sahi answer hai.",
    "shortcutTrick": "Shortcut / Exam Trick: e = (100 * 0.2 * 0.5) / 0.1 = 100 V."
  },
  {
    "id": "rp-neet07-q032",
    "track": "NEET",
    "subject": "Physics",
    "chapterId": "neet-set07-32",
    "chapterName": "Alternating Current",
    "ncertRef": "NCERT 2026-27 (Alternating Current)",
    "yearTag": "NEET 2020",
    "format": "MCQ",
    "difficulty": "Moderate",
    "prompt": "In an AC circuit containing an ideal capacitor of capacitance C connected to an alternating source V = V0 sin(omega t), the alternating current i:",
    "options": [
      "Leads the voltage by a phase angle of pi / 2 (90 deg)",
      "Lags behind voltage by pi / 2",
      "Is in phase with voltage",
      "Lags behind voltage by pi"
    ],
    "correctIndex": 0,
    "solutionSteps": [
      "Current through capacitor: i = dq / dt = d(C V) / dt = omega C V0 cos(omega t) = I0 sin(omega t + pi/2).",
      "Hence, current leads the alternating voltage by a phase difference of pi / 2 (90 deg)."
    ],
    "hinglishMentorNote": "Bade Bhai Mentor Tip: Pure capacitor circuit me current voltage se 90 deg (pi/2) aage (lead) chalta hai. Isliye Option (A) bilkul sahi answer hai.",
    "shortcutTrick": "Shortcut / Exam Trick: Capacitor: ICE => Current Leads Voltage by pi / 2."
  },
  {
    "id": "rp-neet07-q033",
    "track": "NEET",
    "subject": "Physics",
    "chapterId": "neet-set07-33",
    "chapterName": "EM Waves",
    "ncertRef": "NCERT 2026-27 (EM Waves)",
    "yearTag": "NEET 2021",
    "format": "MCQ",
    "difficulty": "Tough",
    "prompt": "In a plane electromagnetic wave traveling in vacuum, the ratio of the amplitude of the electric field (E0) to the amplitude of the magnetic field (B0) is equal to:",
    "options": [
      "Speed of light in vacuum (c)",
      "1 / c",
      "c^2",
      "sqrt(mu_0 * epsilon_0)"
    ],
    "correctIndex": 0,
    "solutionSteps": [
      "From Maxwell electromagnetic equations: E0 / B0 = omega / k = c (the speed of light in vacuum).",
      "c = 1 / sqrt(mu_0 * epsilon_0) ~= 3 x 10^8 m/s."
    ],
    "hinglishMentorNote": "Bade Bhai Mentor Tip: E0 / B0 hamesha speed of light c ke barabar hota hai. Isliye Option (A) bilkul sahi answer hai.",
    "shortcutTrick": "Shortcut / Exam Trick: E0 / B0 = c."
  },
  {
    "id": "rp-neet07-q034",
    "track": "NEET",
    "subject": "Physics",
    "chapterId": "neet-set07-34",
    "chapterName": "Ray Optics",
    "ncertRef": "NCERT 2026-27 (Ray Optics)",
    "yearTag": "NEET 2022",
    "format": "MCQ",
    "difficulty": "Easy",
    "prompt": "A ray of light travels from an optically denser medium of refractive index mu = sqrt(2) to air. The critical angle theta_c for total internal reflection is:",
    "options": [
      "45 deg",
      "30 deg",
      "60 deg",
      "90 deg"
    ],
    "correctIndex": 0,
    "solutionSteps": [
      "From Snell law for total internal reflection: sin(theta_c) = 1 / mu.",
      "sin(theta_c) = 1 / sqrt(2) => theta_c = 45 deg."
    ],
    "hinglishMentorNote": "Bade Bhai Mentor Tip: sin(theta_c) = 1/mu = 1/sqrt(2) => theta_c = 45 deg. Isliye Option (A) bilkul sahi answer hai.",
    "shortcutTrick": "Shortcut / Exam Trick: sin(theta_c) = 1 / sqrt(2) => 45 deg."
  },
  {
    "id": "rp-neet07-q035",
    "track": "NEET",
    "subject": "Physics",
    "chapterId": "neet-set07-35",
    "chapterName": "Wave Optics",
    "ncertRef": "NCERT 2026-27 (Wave Optics)",
    "yearTag": "NEET 2023",
    "format": "MCQ",
    "difficulty": "Moderate",
    "prompt": "In a Young double slit experiment, the fringe width in air is beta. If the entire experimental setup is immersed in water of refractive index mu = 4/3, the new fringe width beta' will be:",
    "options": [
      "(3 / 4) beta",
      "(4 / 3) beta",
      "beta",
      "(9 / 16) beta"
    ],
    "correctIndex": 0,
    "solutionSteps": [
      "Fringe width in air: beta = lambda * D / d.",
      "When immersed in a medium of refractive index mu, wavelength decreases to lambda' = lambda / mu.",
      "New fringe width: beta' = (lambda / mu) * D / d = beta / mu = beta / (4/3) = (3 / 4) beta."
    ],
    "hinglishMentorNote": "Bade Bhai Mentor Tip: Water me immerse karne par fringe width beta/mu ho jati hai: beta / (4/3) = 3 beta / 4. Isliye Option (A) bilkul sahi answer hai.",
    "shortcutTrick": "Shortcut / Exam Trick: beta' = beta / mu = 3/4 beta."
  },
  {
    "id": "rp-neet07-q036",
    "track": "NEET",
    "subject": "Physics",
    "chapterId": "neet-set07-36",
    "chapterName": "Units & Measurements",
    "ncertRef": "NCERT 2026-27 (Units & Measurements)",
    "yearTag": "NEET 2021",
    "format": "MCQ",
    "difficulty": "Tough",
    "prompt": "The mass and edge length of a solid cube are measured with maximum percentage errors of 2% and 1% respectively. The maximum percentage error in the calculation of its density is:",
    "options": [
      "5%",
      "3%",
      "4%",
      "7%"
    ],
    "correctIndex": 0,
    "solutionSteps": [
      "Density rho = M / V = M / L^3.",
      "Maximum fractional error: Delta rho / rho = (Delta M / M) + 3 * (Delta L / L).",
      "Percentage error = 2% + 3 * (1%) = 2% + 3% = 5%."
    ],
    "hinglishMentorNote": "Bade Bhai Mentor Tip: rho = M / L^3 => % error = %M + 3*(%L) = 2% + 3% = 5%. Isliye Option (A) bilkul sahi answer hai.",
    "shortcutTrick": "Shortcut / Exam Trick: % error = 2 + 3(1) = 5%."
  },
  {
    "id": "rp-neet07-q037",
    "track": "NEET",
    "subject": "Physics",
    "chapterId": "neet-set07-37",
    "chapterName": "Kinematics",
    "ncertRef": "NCERT 2026-27 (Kinematics)",
    "yearTag": "NEET 2020",
    "format": "MCQ",
    "difficulty": "Easy",
    "prompt": "A small stone is released from rest from the top of a tall tower. The ratio of the distances fallen by the stone in the 1st, 2nd, and 3rd seconds of its fall is:",
    "options": [
      "1 : 3 : 5",
      "1 : 2 : 3",
      "1 : 4 : 9",
      "1 : 1 : 1"
    ],
    "correctIndex": 0,
    "solutionSteps": [
      "Distance traveled in nth second from rest: s_n = (g / 2) * (2 n - 1).",
      "For n = 1: s1 = (g / 2) * 1.",
      "For n = 2: s2 = (g / 2) * 3.",
      "For n = 3: s3 = (g / 2) * 5.",
      "Ratio s1 : s2 : s3 = 1 : 3 : 5 (Galileo law of odd numbers)."
    ],
    "hinglishMentorNote": "Bade Bhai Mentor Tip: Galileo odd numbers rule: Free fall me consecutive seconds me distances 1 : 3 : 5 : 7 ke ratio me hoti hain. Isliye Option (A) bilkul sahi answer hai.",
    "shortcutTrick": "Shortcut / Exam Trick: Ratio = 1 : 3 : 5."
  },
  {
    "id": "rp-neet07-q038",
    "track": "NEET",
    "subject": "Physics",
    "chapterId": "neet-set07-38",
    "chapterName": "Laws of Motion",
    "ncertRef": "NCERT 2026-27 (Laws of Motion)",
    "yearTag": "NEET 2022",
    "format": "MCQ",
    "difficulty": "Moderate",
    "prompt": "A car moving at speed v on a horizontal road can be stopped in minimum distance s by applying brakes (friction coefficient mu). If the initial speed is tripled (3 v), the new minimum stopping distance will be:",
    "options": [
      "9 s",
      "3 s",
      "6 s",
      "27 s"
    ],
    "correctIndex": 0,
    "solutionSteps": [
      "Work-energy theorem: (1/2) m v^2 = f_k * s = mu m g s => s = v^2 / (2 mu g).",
      "Stopping distance is directly proportional to v^2: s proportional to v^2.",
      "Tripling the speed (3v) yields s' = (3)^2 * s = 9 s."
    ],
    "hinglishMentorNote": "Bade Bhai Mentor Tip: Stopping distance speed ke square ke proportional hoti hai: (3)^2 = 9 guna. Isliye Option (A) bilkul sahi answer hai.",
    "shortcutTrick": "Shortcut / Exam Trick: s proportional to v^2 => 3x speed = 9x distance."
  },
  {
    "id": "rp-neet07-q039",
    "track": "NEET",
    "subject": "Physics",
    "chapterId": "neet-set07-39",
    "chapterName": "Work, Power & Energy",
    "ncertRef": "NCERT 2026-27 (Work, Power & Energy)",
    "yearTag": "NEET 2020",
    "format": "MCQ",
    "difficulty": "Tough",
    "prompt": "The potential energy of a particle moving along the x-axis is given by U(x) = (a / x^2) - (b / x), where a and b are positive constants. The position of stable equilibrium is at x =:",
    "options": [
      "2 a / b",
      "a / b",
      "a / (2 b)",
      "b / a"
    ],
    "correctIndex": 0,
    "solutionSteps": [
      "At equilibrium: F = -dU / dx = 0.",
      "dU / dx = -2 a / x^3 + b / x^2 = 0 => b / x^2 = 2 a / x^3 => x = 2 a / b.",
      "d^2 U / dx^2 at x = 2a/b is positive, confirming stable equilibrium."
    ],
    "hinglishMentorNote": "Bade Bhai Mentor Tip: dU/dx = 0 karke x nikaalo: -2a/x^3 + b/x^2 = 0 => x = 2a/b. Isliye Option (A) bilkul sahi answer hai.",
    "shortcutTrick": "Shortcut / Exam Trick: x = 2 a / b."
  },
  {
    "id": "rp-neet07-q040",
    "track": "NEET",
    "subject": "Physics",
    "chapterId": "neet-set07-40",
    "chapterName": "Rotational Motion",
    "ncertRef": "NCERT 2026-27 (Rotational Motion)",
    "yearTag": "NEET 2021",
    "format": "MCQ",
    "difficulty": "Easy",
    "prompt": "A solid uniform cylinder of mass M and radius R rolls down a rough inclined plane of inclination theta without slipping. Its linear acceleration down the incline is:",
    "options": [
      "(2 / 3) g sin(theta)",
      "(1 / 2) g sin(theta)",
      "(3 / 4) g sin(theta)",
      "g sin(theta)"
    ],
    "correctIndex": 0,
    "solutionSteps": [
      "Acceleration of rolling body on incline: a = (g sin theta) / [1 + I / (M R^2)].",
      "For solid cylinder, I = (1/2) M R^2 => I / (M R^2) = 1 / 2.",
      "a = (g sin theta) / [1 + 1/2] = (g sin theta) / (3/2) = (2 / 3) g sin(theta)."
    ],
    "hinglishMentorNote": "Bade Bhai Mentor Tip: Solid cylinder ka rolling acceleration a = (2/3) g sin(theta) hota hai. Isliye Option (A) bilkul sahi answer hai.",
    "shortcutTrick": "Shortcut / Exam Trick: a = g sin(theta) / (1 + 0.5) = (2/3) g sin(theta)."
  },
  {
    "id": "rp-neet07-q041",
    "track": "NEET",
    "subject": "Physics",
    "chapterId": "neet-set07-41",
    "chapterName": "Gravitation",
    "ncertRef": "NCERT 2026-27 (Gravitation)",
    "yearTag": "NEET 2022",
    "format": "MCQ",
    "difficulty": "Moderate",
    "prompt": "A body weighs 72 N on the surface of the Earth. What will be its gravitational weight at a height h = R / 2 above the Earth surface (where R is Earth radius)?",
    "options": [
      "32 N",
      "36 N",
      "48 N",
      "18 N"
    ],
    "correctIndex": 0,
    "solutionSteps": [
      "Variation of gravity with height: g' = g * [R / (R + h)]^2.",
      "For h = R / 2: R / (R + R/2) = R / (1.5 R) = 2 / 3.",
      "g' = g * (2 / 3)^2 = (4 / 9) g.",
      "Weight W' = m g' = 72 N * (4 / 9) = 8 * 4 = 32 N."
    ],
    "hinglishMentorNote": "Bade Bhai Mentor Tip: W' = W * [R / (R + h)]^2 = 72 * (2/3)^2 = 72 * 4/9 = 32 N. Isliye Option (A) bilkul sahi answer hai.",
    "shortcutTrick": "Shortcut / Exam Trick: W' = 72 * (2/3)^2 = 32 N."
  },
  {
    "id": "rp-neet07-q042",
    "track": "NEET",
    "subject": "Physics",
    "chapterId": "neet-set07-42",
    "chapterName": "Fluids",
    "ncertRef": "NCERT 2026-27 (Fluids)",
    "yearTag": "NEET 2023",
    "format": "MCQ",
    "difficulty": "Tough",
    "prompt": "The surface tension of a soap solution is T. The work done in blowing a spherical soap bubble from radius R to radius 2 R is:",
    "options": [
      "24 pi R^2 T",
      "12 pi R^2 T",
      "8 pi R^2 T",
      "16 pi R^2 T"
    ],
    "correctIndex": 0,
    "solutionSteps": [
      "A soap bubble has 2 free surfaces: Total surface area A = 2 * (4 pi r^2) = 8 pi r^2.",
      "Initial area A1 = 8 pi R^2; Final area A2 = 8 pi (2 R)^2 = 32 pi R^2.",
      "Increase in surface area Delta A = A2 - A1 = 32 pi R^2 - 8 pi R^2 = 24 pi R^2.",
      "Work done W = T * Delta A = 24 pi R^2 T."
    ],
    "hinglishMentorNote": "Bade Bhai Mentor Tip: Soap bubble ke 2 surfaces hote hain: Delta A = 2 * 4 pi (4R^2 - R^2) = 24 pi R^2. W = 24 pi R^2 T. Isliye Option (A) bilkul sahi answer hai.",
    "shortcutTrick": "Shortcut / Exam Trick: W = 24 pi R^2 T."
  },
  {
    "id": "rp-neet07-q043",
    "track": "NEET",
    "subject": "Physics",
    "chapterId": "neet-set07-43",
    "chapterName": "Oscillations",
    "ncertRef": "NCERT 2026-27 (Oscillations)",
    "yearTag": "NEET 2020",
    "format": "MCQ",
    "difficulty": "Easy",
    "prompt": "The total mechanical energy (E) of a particle of mass m executing simple harmonic motion with amplitude A and angular frequency omega is:",
    "options": [
      "(1 / 2) m omega^2 A^2 (constant at all positions)",
      "(1 / 2) m omega^2 (A^2 - x^2)",
      "(1 / 2) m omega^2 x^2",
      "Dependent on time t"
    ],
    "correctIndex": 0,
    "solutionSteps": [
      "Kinetic energy K = (1/2) m omega^2 (A^2 - x^2).",
      "Potential energy U = (1/2) m omega^2 x^2.",
      "Total energy E = K + U = (1/2) m omega^2 A^2.",
      "Total mechanical energy is constant and completely independent of instantaneous displacement x or time t."
    ],
    "hinglishMentorNote": "Bade Bhai Mentor Tip: SHM me total mechanical energy hamesha constant rehti hai: E = (1/2) m omega^2 A^2. Isliye Option (A) bilkul sahi answer hai.",
    "shortcutTrick": "Shortcut / Exam Trick: Total energy in SHM = (1/2) m omega^2 A^2."
  },
  {
    "id": "rp-neet07-q044",
    "track": "NEET",
    "subject": "Physics",
    "chapterId": "neet-set07-44",
    "chapterName": "Electrostatics",
    "ncertRef": "NCERT 2026-27 (Electrostatics)",
    "yearTag": "NEET 2021",
    "format": "MCQ",
    "difficulty": "Moderate",
    "prompt": "A spherical capacitor consists of two concentric spherical conducting shells of radii a and b (where b > a) in vacuum. The electrical capacitance of this system is:",
    "options": [
      "4 pi epsilon_0 * [ (a * b) / (b - a) ]",
      "4 pi epsilon_0 * (b - a)",
      "4 pi epsilon_0 * [ (b - a) / (a * b) ]",
      "2 pi epsilon_0 * [ (a * b) / (b - a) ]"
    ],
    "correctIndex": 0,
    "solutionSteps": [
      "Potential difference between spheres: V = (Q / 4 pi eps_0) * (1/a - 1/b) = (Q / 4 pi eps_0) * [(b - a) / (a b)].",
      "Capacitance C = Q / V = 4 pi epsilon_0 * [ (a b) / (b - a) ]."
    ],
    "hinglishMentorNote": "Bade Bhai Mentor Tip: Spherical capacitor ka capacitance C = 4 pi eps_0 * ab / (b - a) hota hai. Isliye Option (A) bilkul sahi answer hai.",
    "shortcutTrick": "Shortcut / Exam Trick: C = 4 pi eps_0 * (a b) / (b - a)."
  },
  {
    "id": "rp-neet07-q045",
    "track": "NEET",
    "subject": "Physics",
    "chapterId": "neet-set07-45",
    "chapterName": "Current Electricity",
    "ncertRef": "NCERT 2026-27 (Current Electricity)",
    "yearTag": "NEET 2022",
    "format": "MCQ",
    "difficulty": "Tough",
    "prompt": "In a meter bridge experiment, a standard resistance R = 2 Omega is connected in the left gap. The balance point is obtained at l = 40 cm from the left end. The value of unknown resistance S in the right gap is:",
    "options": [
      "3 Omega",
      "1.33 Omega",
      "4 Omega",
      "2 Omega"
    ],
    "correctIndex": 0,
    "solutionSteps": [
      "Meter bridge balancing condition: R / S = l / (100 - l).",
      "2 Omega / S = 40 cm / (100 - 40 cm) = 40 / 60 = 2 / 3.",
      "S = 2 * (3 / 2) = 3 Omega."
    ],
    "hinglishMentorNote": "Bade Bhai Mentor Tip: R / S = l / (100 - l) => 2 / S = 40 / 60 = 2 / 3 => S = 3 Omega. Isliye Option (A) bilkul sahi answer hai.",
    "shortcutTrick": "Shortcut / Exam Trick: S = 2 * (60 / 40) = 3 Omega."
  },
  {
    "id": "rp-neet07-q046",
    "track": "NEET",
    "subject": "Physics",
    "chapterId": "neet-set07-46",
    "chapterName": "Moving Charges",
    "ncertRef": "NCERT 2026-27 (Moving Charges)",
    "yearTag": "NEET 2020",
    "format": "MCQ",
    "difficulty": "Easy",
    "prompt": "A charged particle q with mass m enters a uniform magnetic field B with velocity v at an oblique angle theta to the field lines. The pitch p of the resulting helical path is:",
    "options": [
      "(2 pi m v cos theta) / (q B)",
      "(2 pi m v sin theta) / (q B)",
      "(2 pi m v) / (q B)",
      "(pi m v cos theta) / (q B)"
    ],
    "correctIndex": 0,
    "solutionSteps": [
      "Parallel velocity component along B: v_parallel = v cos theta (causes linear translation).",
      "Perpendicular component: v_perp = v sin theta (causes circular motion).",
      "Time period of one revolution: T = 2 pi m / (q B).",
      "Pitch p = v_parallel * T = (v cos theta) * (2 pi m / (q B)) = (2 pi m v cos theta) / (q B)."
    ],
    "hinglishMentorNote": "Bade Bhai Mentor Tip: Pitch = parallel velocity * Time period = v cos(theta) * (2 pi m / qB). Isliye Option (A) bilkul sahi answer hai.",
    "shortcutTrick": "Shortcut / Exam Trick: Pitch = (2 pi m v cos theta) / (q B)."
  },
  {
    "id": "rp-neet07-q047",
    "track": "NEET",
    "subject": "Physics",
    "chapterId": "neet-set07-47",
    "chapterName": "Alternating Current",
    "ncertRef": "NCERT 2026-27 (Alternating Current)",
    "yearTag": "NEET 2021",
    "format": "MCQ",
    "difficulty": "Moderate",
    "prompt": "In a series LCR alternating current circuit connected to an AC voltage V_rms, at electrical resonance the power factor cos(phi) and average power dissipated P_avg are:",
    "options": [
      "cos(phi) = 1 (unity) and P_avg = V_rms^2 / R",
      "cos(phi) = 0 and P_avg = 0",
      "cos(phi) = 0.5 and P_avg = V_rms^2 / (2 R)",
      "cos(phi) = 1 and P_avg = V_rms^2 / Z"
    ],
    "correctIndex": 0,
    "solutionSteps": [
      "At resonance: X_L = X_C, so impedance Z = sqrt(R^2 + (X_L - X_C)^2) = R.",
      "Phase angle phi = 0 => Power factor cos(phi) = cos(0) = 1 (unity).",
      "Average power P_avg = V_rms * I_rms * cos(phi) = V_rms * (V_rms / R) * 1 = V_rms^2 / R."
    ],
    "hinglishMentorNote": "Bade Bhai Mentor Tip: Resonance par impedance minimum (R) hoti hai, power factor unity (1) hota hai aur power max V^2/R hoti hai. Isliye Option (A) bilkul sahi answer hai.",
    "shortcutTrick": "Shortcut / Exam Trick: Resonance: cos(phi) = 1, P = V_rms^2 / R."
  },
  {
    "id": "rp-neet07-q048",
    "track": "NEET",
    "subject": "Physics",
    "chapterId": "neet-set07-48",
    "chapterName": "Ray Optics",
    "ncertRef": "NCERT 2026-27 (Ray Optics)",
    "yearTag": "NEET 2022",
    "format": "MCQ",
    "difficulty": "Tough",
    "prompt": "A biconvex glass lens (mu_g = 1.5) has a focal length f = 20 cm in air. When completely immersed in water (mu_w = 4/3), its new focal length f_w becomes:",
    "options": [
      "80 cm (becomes 4 times)",
      "40 cm",
      "20 cm",
      "10 cm"
    ],
    "correctIndex": 0,
    "solutionSteps": [
      "Lens maker formula: 1 / f = (mu_rel - 1) * (1/R1 - 1/R2).",
      "In air: 1 / f_air = (1.5 - 1) * K = 0.5 K => K = 2 / 20 = 1 / 10.",
      "In water: mu_rel = 1.5 / (4/3) = 9 / 8 = 1.125.",
      "1 / f_w = (9/8 - 1) * K = (1/8) * (1/10) = 1 / 80 => f_w = 80 cm."
    ],
    "hinglishMentorNote": "Bade Bhai Mentor Tip: Glass lens (mu=1.5) water (mu=4/3) me daalne par focal length 4 guna ho jati hai: 4 * 20 = 80 cm. Isliye Option (A) bilkul sahi answer hai.",
    "shortcutTrick": "Shortcut / Exam Trick: f_water = 4 * f_air = 4 * 20 = 80 cm."
  },
  {
    "id": "rp-neet07-q049",
    "track": "NEET",
    "subject": "Physics",
    "chapterId": "neet-set07-49",
    "chapterName": "Dual Nature",
    "ncertRef": "NCERT 2026-27 (Dual Nature)",
    "yearTag": "NEET 2023",
    "format": "MCQ",
    "difficulty": "Easy",
    "prompt": "In a photoelectric effect experiment, a plot of stopping potential (V0) on the y-axis versus frequency of incident light (nu) on the x-axis yields a straight line with slope equal to:",
    "options": [
      "h / e (Planck constant / elementary charge)",
      "h",
      "e / h",
      "Work function phi_0"
    ],
    "correctIndex": 0,
    "solutionSteps": [
      "Einstein photoelectric equation: e V0 = h nu - phi_0.",
      "Rearranging in slope-intercept form (y = mx + c): V0 = (h / e) * nu - (phi_0 / e).",
      "Comparing with y = m x + c: slope m = h / e."
    ],
    "hinglishMentorNote": "Bade Bhai Mentor Tip: V0 vs nu graph ka slope h/e hota hai jo universal constant hai (metal surface par depend nahi karta). Isliye Option (A) bilkul sahi answer hai.",
    "shortcutTrick": "Shortcut / Exam Trick: Slope of V0 vs nu = h / e."
  },
  {
    "id": "rp-neet07-q050",
    "track": "NEET",
    "subject": "Physics",
    "chapterId": "neet-set07-50",
    "chapterName": "Semiconductors",
    "ncertRef": "NCERT 2026-27 (Semiconductors)",
    "yearTag": "NEET 2020",
    "format": "MCQ",
    "difficulty": "Moderate",
    "prompt": "When a p-n junction diode is connected in FORWARD BIAS (positive terminal to p-side, negative to n-side):",
    "options": [
      "The width of depletion layer decreases and the barrier potential decreases",
      "The width of depletion layer increases and barrier potential increases",
      "Depletion layer width remains unchanged",
      "Barrier potential increases while depletion width decreases"
    ],
    "correctIndex": 0,
    "solutionSteps": [
      "In forward bias, external electric field opposes built-in junction barrier field.",
      "Majority carriers (holes from p, electrons from n) are pushed across junction toward depletion layer, narrowing its physical width.",
      "Effective potential barrier decreases: V_eff = V_barrier - V_applied, enabling rapid exponential current flow."
    ],
    "hinglishMentorNote": "Bade Bhai Mentor Tip: Forward bias me depletion layer ki width aur barrier height dono ghat jaate hain. Isliye Option (A) bilkul sahi answer hai.",
    "shortcutTrick": "Shortcut / Exam Trick: Forward bias = Depletion width decreases & Barrier decreases."
  },
  {
    "id": "rp-neet07-q051",
    "track": "NEET",
    "subject": "Chemistry",
    "chapterId": "neet-set07-51",
    "chapterName": "Some Basic Concepts",
    "ncertRef": "NCERT 2026-27 (Some Basic Concepts)",
    "yearTag": "NEET 2020",
    "format": "MCQ",
    "difficulty": "Tough",
    "prompt": "The molarity of pure liquid water at 4 deg C (density = 1.00 g/mL) is approximately:",
    "options": [
      "55.55 M (or 55.5 M)",
      "18.0 M",
      "1.00 M",
      "100 M"
    ],
    "correctIndex": 0,
    "solutionSteps": [
      "Mass of 1 L (1000 mL) pure water = Volume * Density = 1000 mL * 1.00 g/mL = 1000 g.",
      "Molar mass of water H2O = 2(1.008) + 16.00 = 18.016 g/mol.",
      "Moles of H2O in 1 L = 1000 g / 18.016 g/mol = 55.55 mol.",
      "Molarity = 55.55 mol / 1 L = 55.55 M."
    ],
    "hinglishMentorNote": "Bade Bhai Mentor Tip: Pure water ki molarity aur molality lagbhag 55.55 M hoti hai. Isliye Option (A) bilkul sahi answer hai.",
    "shortcutTrick": "Shortcut / Exam Trick: Molarity of pure water = 1000 / 18 = 55.55 M."
  },
  {
    "id": "rp-neet07-q052",
    "track": "NEET",
    "subject": "Chemistry",
    "chapterId": "neet-set07-52",
    "chapterName": "Structure of Atom",
    "ncertRef": "NCERT 2026-27 (Structure of Atom)",
    "yearTag": "NEET 2021",
    "format": "MCQ",
    "difficulty": "Easy",
    "prompt": "The number of radial (spherical) nodes and angular nodes present in a 4p atomic orbital are respectively:",
    "options": [
      "2 radial nodes and 1 angular node",
      "1 radial node and 2 angular nodes",
      "3 radial nodes and 0 angular nodes",
      "2 radial nodes and 2 angular nodes"
    ],
    "correctIndex": 0,
    "solutionSteps": [
      "For a 4p orbital: principal quantum number n = 4, azimuthal quantum number l = 1.",
      "Number of radial nodes = n - l - 1 = 4 - 1 - 1 = 2.",
      "Number of angular nodes = l = 1.",
      "Total nodes = n - 1 = 4 - 1 = 3."
    ],
    "hinglishMentorNote": "Bade Bhai Mentor Tip: Radial nodes = n - l - 1 = 4 - 1 - 1 = 2; Angular nodes = l = 1. Isliye Option (A) bilkul sahi answer hai.",
    "shortcutTrick": "Shortcut / Exam Trick: Radial = n - l - 1 = 2; Angular = l = 1."
  },
  {
    "id": "rp-neet07-q053",
    "track": "NEET",
    "subject": "Chemistry",
    "chapterId": "neet-set07-53",
    "chapterName": "Classification",
    "ncertRef": "NCERT 2026-27 (Classification)",
    "yearTag": "NEET 2022",
    "format": "MCQ",
    "difficulty": "Moderate",
    "prompt": "The correct increasing order of first ionization enthalpy (Delta_i H1) for the second period elements is:",
    "options": [
      "Li < B < Be < C < O < N < F < Ne",
      "Li < Be < B < C < N < O < F < Ne",
      "B < Li < Be < C < O < N < F < Ne",
      "Li < B < Be < C < N < O < F < Ne"
    ],
    "correctIndex": 0,
    "solutionSteps": [
      "General trend across period increases due to increasing effective nuclear charge Z_eff.",
      "Exception 1: Be (1s^2 2s^2, completely filled 2s) has higher Delta_i H1 than B (1s^2 2s^2 2p^1, removal of 2p electron).",
      "Exception 2: N (1s^2 2s^2 2p^3, half-filled stable 2p) has higher Delta_i H1 than O (1s^2 2s^2 2p^4).",
      "Correct order: Li < B < Be < C < O < N < F < Ne."
    ],
    "hinglishMentorNote": "Bade Bhai Mentor Tip: Be > B (full 2s) aur N > O (half-filled 2p) exceptions yaad rakho! Order: Li < B < Be < C < O < N < F < Ne. Isliye Option (A) bilkul sahi answer hai.",
    "shortcutTrick": "Shortcut / Exam Trick: Li < B < Be < C < O < N < F < Ne."
  },
  {
    "id": "rp-neet07-q054",
    "track": "NEET",
    "subject": "Chemistry",
    "chapterId": "neet-set07-54",
    "chapterName": "Chemical Bonding",
    "ncertRef": "NCERT 2026-27 (Chemical Bonding)",
    "yearTag": "NEET 2020",
    "format": "MCQ",
    "difficulty": "Tough",
    "prompt": "According to the Valence Shell Electron Pair Repulsion (VSEPR) theory, the correct decreasing order of repulsive interactions between electron pairs is:",
    "options": [
      "Lone pair - Lone pair > Lone pair - Bond pair > Bond pair - Bond pair",
      "Bond pair - Bond pair > Lone pair - Bond pair > Lone pair - Lone pair",
      "Lone pair - Bond pair > Lone pair - Lone pair > Bond pair - Bond pair",
      "All repulsive interactions are identical in magnitude"
    ],
    "correctIndex": 0,
    "solutionSteps": [
      "Lone pairs are localized exclusively on the central atom and are attracted by only one nucleus, occupying broader space.",
      "Bond pairs are shared between two nuclei and are held more tightly in a narrower region.",
      "Hence, repulsive force order: (lp - lp) > (lp - bp) > (bp - bp).",
      "This explains why bond angle in H2O (2 lp) is 104.5 deg compared to NH3 (1 lp, 107 deg) and CH4 (0 lp, 109.5 deg)."
    ],
    "hinglishMentorNote": "Bade Bhai Mentor Tip: VSEPR theory ke anusaar repulsion ka order hamesha lp-lp > lp-bp > bp-bp hota hai. Isliye Option (A) bilkul sahi answer hai.",
    "shortcutTrick": "Shortcut / Exam Trick: Repulsion: lp-lp > lp-bp > bp-bp."
  },
  {
    "id": "rp-neet07-q055",
    "track": "NEET",
    "subject": "Chemistry",
    "chapterId": "neet-set07-55",
    "chapterName": "Chemical Bonding",
    "ncertRef": "NCERT 2026-27 (Chemical Bonding)",
    "yearTag": "NEET 2021",
    "format": "MCQ",
    "difficulty": "Easy",
    "prompt": "In sulfur hexafluoride (SF6), the central sulfur atom undergoes which hybridization and exhibits which molecular geometry?",
    "options": [
      "sp3d2 hybridization and regular Octahedral geometry",
      "sp3d hybridization and trigonal bipyramidal",
      "sp3d2 hybridization and square planar",
      "d2sp3 hybridization and pentagonal bipyramidal"
    ],
    "correctIndex": 0,
    "solutionSteps": [
      "Sulfur valence electrons = 6. Forms 6 S-F single sigma bonds with zero lone pairs.",
      "Steric number = 6 bond pairs + 0 lone pairs = 6.",
      "Hybridization is sp3d2, giving a symmetrical, regular Octahedral molecular geometry with all F-S-F bond angles equal to 90 deg."
    ],
    "hinglishMentorNote": "Bade Bhai Mentor Tip: SF6 me 6 bond pairs + 0 lone pairs = sp3d2 hybridization aur Octahedral geometry. Isliye Option (A) bilkul sahi answer hai.",
    "shortcutTrick": "Shortcut / Exam Trick: SF6 = 6 bp + 0 lp = sp3d2 Octahedral."
  },
  {
    "id": "rp-neet07-q056",
    "track": "NEET",
    "subject": "Chemistry",
    "chapterId": "neet-set07-56",
    "chapterName": "Thermodynamics",
    "ncertRef": "NCERT 2026-27 (Thermodynamics)",
    "yearTag": "NEET 2022",
    "format": "MCQ",
    "difficulty": "Moderate",
    "prompt": "For a spontaneous process occurring in an ISOLATED system (which exchanges neither heat nor matter with surroundings), the correct thermodynamic criteria are:",
    "options": [
      "Delta U = 0 and Delta S_total > 0",
      "Delta U < 0 and Delta S_total = 0",
      "Delta U = 0 and Delta S_total < 0",
      "Delta H < 0 and Delta S_total = 0"
    ],
    "correctIndex": 0,
    "solutionSteps": [
      "For an isolated system, no heat enters or leaves: q = 0, and no work is done: w = 0 => Delta U = q + w = 0.",
      "According to the Second Law of Thermodynamics, entropy of an isolated system must increase for any spontaneous irreversible process: Delta S_total > 0."
    ],
    "hinglishMentorNote": "Bade Bhai Mentor Tip: Isolated system me Delta U = 0 rehta hai aur spontaneity ke liye Delta S > 0 hona zaroori hai. Isliye Option (A) bilkul sahi answer hai.",
    "shortcutTrick": "Shortcut / Exam Trick: Isolated spontaneous = Delta U = 0 and Delta S > 0."
  },
  {
    "id": "rp-neet07-q057",
    "track": "NEET",
    "subject": "Chemistry",
    "chapterId": "neet-set07-57",
    "chapterName": "Thermodynamics",
    "ncertRef": "NCERT 2026-27 (Thermodynamics)",
    "yearTag": "NEET 2020",
    "format": "MCQ",
    "difficulty": "Tough",
    "prompt": "Hess law of constant heat summation states that total enthalpy change of a reaction is identical whether it occurs in one step or several steps. This is a direct consequence of:",
    "options": [
      "The First Law of Thermodynamics (enthalpy is a state function)",
      "The Second Law of Thermodynamics",
      "Le Chatelier principle",
      "Law of mass action"
    ],
    "correctIndex": 0,
    "solutionSteps": [
      "Enthalpy H is a thermodynamic state function (depends only on initial and final states, not path taken).",
      "Conservation of energy (First Law) dictates that net heat exchanged at constant pressure (Delta H) is independent of path."
    ],
    "hinglishMentorNote": "Bade Bhai Mentor Tip: Hess law First Law of Thermodynamics aur Enthalpy ke state function hone par based hai. Isliye Option (A) bilkul sahi answer hai.",
    "shortcutTrick": "Shortcut / Exam Trick: Hess law = Enthalpy is a state function (First Law)."
  },
  {
    "id": "rp-neet07-q058",
    "track": "NEET",
    "subject": "Chemistry",
    "chapterId": "neet-set07-58",
    "chapterName": "Equilibrium",
    "ncertRef": "NCERT 2026-27 (Equilibrium)",
    "yearTag": "NEET 2021",
    "format": "MCQ",
    "difficulty": "Easy",
    "prompt": "For the gaseous decomposition reaction PCl5(g) <=> PCl3(g) + Cl2(g), the relationship between equilibrium constants Kp and Kc is:",
    "options": [
      "Kp = Kc * (R * T)",
      "Kp = Kc / (R * T)",
      "Kp = Kc * (R * T)^2",
      "Kp = Kc"
    ],
    "correctIndex": 0,
    "solutionSteps": [
      "Standard relationship: Kp = Kc * (R T)^Delta n_g.",
      "Delta n_g = moles of gaseous products - moles of gaseous reactants = (1 + 1) - 1 = +1.",
      "Hence: Kp = Kc * (R T)^1 = Kc * (R T)."
    ],
    "hinglishMentorNote": "Bade Bhai Mentor Tip: Delta n_g = 2 - 1 = 1, isliye Kp = Kc (RT) hota hai. Isliye Option (A) bilkul sahi answer hai.",
    "shortcutTrick": "Shortcut / Exam Trick: Delta n_g = +1 => Kp = Kc * (R T)."
  },
  {
    "id": "rp-neet07-q059",
    "track": "NEET",
    "subject": "Chemistry",
    "chapterId": "neet-set07-59",
    "chapterName": "Equilibrium",
    "ncertRef": "NCERT 2026-27 (Equilibrium)",
    "yearTag": "NEET 2022",
    "format": "MCQ",
    "difficulty": "Moderate",
    "prompt": "The pH of a 1.0 x 10^-8 M aqueous hydrochloric acid (HCl) solution at 25 deg C is:",
    "options": [
      "Between 6 and 7 (approx 6.96)",
      "8.00 (alkaline)",
      "7.00 (neutral)",
      "6.00"
    ],
    "correctIndex": 0,
    "solutionSteps": [
      "HCl is an acid, so pH cannot be >= 7.",
      "Total [H^+] = [H^+]_acid + [H^+]_water = 10^-8 M + 10^-7 M (auto-ionization of water cannot be neglected at extreme dilution).",
      "More precisely: [H^+]^2 - 10^-8 [H^+] - 10^-14 = 0 => [H^+] ~= 1.05 x 10^-7 M.",
      "pH = -log(1.05 x 10^-7) ~= 7 - 0.02 ~= 6.96 (slightly acidic, between 6 and 7)."
    ],
    "hinglishMentorNote": "Bade Bhai Mentor Tip: Dilute acid me water ke H+ (10^-7) ko ignore nahi kar sakte! pH hamesha 7 se kam (6.96) aayegi. Isliye Option (A) bilkul sahi answer hai.",
    "shortcutTrick": "Shortcut / Exam Trick: 10^-8 M HCl => pH ~= 6.96 (between 6 and 7)."
  },
  {
    "id": "rp-neet07-q060",
    "track": "NEET",
    "subject": "Chemistry",
    "chapterId": "neet-set07-60",
    "chapterName": "Redox",
    "ncertRef": "NCERT 2026-27 (Redox)",
    "yearTag": "NEET 2020",
    "format": "MCQ",
    "difficulty": "Tough",
    "prompt": "The oxidation state of chromium (Cr) in potassium dichromate (K2Cr2O7) is:",
    "options": [
      "+6",
      "+3",
      "+7",
      "+4"
    ],
    "correctIndex": 0,
    "solutionSteps": [
      "Oxidation state of K = +1, O = -2.",
      "Let Cr be x: 2(+1) + 2(x) + 7(-2) = 0.",
      "2 + 2x - 14 = 0 => 2x - 12 = 0 => 2x = 12 => x = +6."
    ],
    "hinglishMentorNote": "Bade Bhai Mentor Tip: K2Cr2O7 me Cr ka oxidation state +6 hota hai. Isliye Option (A) bilkul sahi answer hai.",
    "shortcutTrick": "Shortcut / Exam Trick: 2(1) + 2x - 14 = 0 => x = +6."
  },
  {
    "id": "rp-neet07-q061",
    "track": "NEET",
    "subject": "Chemistry",
    "chapterId": "neet-set07-61",
    "chapterName": "Solutions",
    "ncertRef": "NCERT 2026-27 (Solutions)",
    "yearTag": "NEET 2021",
    "format": "MCQ",
    "difficulty": "Easy",
    "prompt": "Assuming complete 100% electrolytic dissociation, the van 't Hoff factor (i) for potassium ferricyanide K3[Fe(CN)6] in dilute aqueous solution is:",
    "options": [
      "4",
      "3",
      "5",
      "1"
    ],
    "correctIndex": 0,
    "solutionSteps": [
      "Dissociation equation: K3[Fe(CN)6] -> 3 K^+ + [Fe(CN)6]^3-.",
      "Total ions produced per formula unit = 3 potassium cations + 1 complex anion = 4 ions.",
      "For complete dissociation (alpha = 1): i = 1 + (n - 1) alpha = 1 + (4 - 1)(1) = 4."
    ],
    "hinglishMentorNote": "Bade Bhai Mentor Tip: K3[Fe(CN)6] toot kar 3 K+ aur 1 complex anion banata hai = 4 ions (i = 4). Isliye Option (A) bilkul sahi answer hai.",
    "shortcutTrick": "Shortcut / Exam Trick: 3 K+ + 1 [Fe(CN)6]^3- = 4 ions => i = 4."
  },
  {
    "id": "rp-neet07-q062",
    "track": "NEET",
    "subject": "Chemistry",
    "chapterId": "neet-set07-62",
    "chapterName": "Solutions",
    "ncertRef": "NCERT 2026-27 (Solutions)",
    "yearTag": "NEET 2022",
    "format": "MCQ",
    "difficulty": "Moderate",
    "prompt": "According to Henry law (p = K_H * x), for different gases at the same temperature, a HIGHER value of Henry law constant K_H signifies:",
    "options": [
      "LOWER solubility of the gas in liquid",
      "HIGHER solubility of the gas in liquid",
      "Gas behaves as an ideal gas",
      "Gas solubility is independent of pressure"
    ],
    "correctIndex": 0,
    "solutionSteps": [
      "Henry law equation: p = K_H * x => x = p / K_H.",
      "At constant partial pressure p, mole fraction x of dissolved gas is inversely proportional to K_H.",
      "Higher K_H means lower solubility of the gas in the solvent at that temperature."
    ],
    "hinglishMentorNote": "Bade Bhai Mentor Tip: K_H ki value jitni high hogi, gas ki solubility liquid me utni hi KAM hogi. Isliye Option (A) bilkul sahi answer hai.",
    "shortcutTrick": "Shortcut / Exam Trick: Higher K_H => Lower gas solubility."
  },
  {
    "id": "rp-neet07-q063",
    "track": "NEET",
    "subject": "Chemistry",
    "chapterId": "neet-set07-63",
    "chapterName": "Electrochemistry",
    "ncertRef": "NCERT 2026-27 (Electrochemistry)",
    "yearTag": "NEET 2020",
    "format": "MCQ",
    "difficulty": "Tough",
    "prompt": "Given standard reduction potentials: E^0(Zn^2+/Zn) = -0.76 V and E^0(Cu^2+/Cu) = +0.34 V. The standard electromotive force (E^0_cell) of the Daniell cell is:",
    "options": [
      "+1.10 V",
      "+0.42 V",
      "-1.10 V",
      "+0.76 V"
    ],
    "correctIndex": 0,
    "solutionSteps": [
      "In Daniell cell: Cathode is Cu (reduction) and Anode is Zn (oxidation).",
      "E^0_cell = E^0_cathode - E^0_anode = E^0(Cu^2+/Cu) - E^0(Zn^2+/Zn).",
      "E^0_cell = (+0.34 V) - (-0.76 V) = +0.34 + 0.76 = +1.10 V."
    ],
    "hinglishMentorNote": "Bade Bhai Mentor Tip: Daniell cell ka standard emf = 0.34 - (-0.76) = +1.10 V hota hai. Isliye Option (A) bilkul sahi answer hai.",
    "shortcutTrick": "Shortcut / Exam Trick: E^0_cell = 0.34 + 0.76 = +1.10 V."
  },
  {
    "id": "rp-neet07-q064",
    "track": "NEET",
    "subject": "Chemistry",
    "chapterId": "neet-set07-64",
    "chapterName": "Electrochemistry",
    "ncertRef": "NCERT 2026-27 (Electrochemistry)",
    "yearTag": "NEET 2021",
    "format": "MCQ",
    "difficulty": "Easy",
    "prompt": "With increasing dilution (decreasing concentration), the molar conductivity (Lambda_m) of an electrolyte solution:",
    "options": [
      "Increases for both strong and weak electrolytes (steeply for weak electrolytes)",
      "Decreases for both strong and weak electrolytes",
      "Increases for strong and decreases for weak",
      "Remains unchanged"
    ],
    "correctIndex": 0,
    "solutionSteps": [
      "Molar conductivity Lambda_m = kappa * (1000 / M).",
      "As dilution increases, the total volume containing 1 mole of electrolyte increases dramatically.",
      "For strong electrolytes, interionic attraction decreases, increasing ionic mobility.",
      "For weak electrolytes, degree of dissociation (alpha) sharply increases according to Ostwald dilution law, causing steep increase in Lambda_m."
    ],
    "hinglishMentorNote": "Bade Bhai Mentor Tip: Dilution badhane par strong aur weak dono electrolytes ki molar conductivity badhti hai (weak me dissociation badhne se steep increase hota hai). Isliye Option (A) bilkul sahi answer hai.",
    "shortcutTrick": "Shortcut / Exam Trick: Dilution increases => Lambda_m increases for both."
  },
  {
    "id": "rp-neet07-q065",
    "track": "NEET",
    "subject": "Chemistry",
    "chapterId": "neet-set07-65",
    "chapterName": "Chemical Kinetics",
    "ncertRef": "NCERT 2026-27 (Chemical Kinetics)",
    "yearTag": "NEET 2022",
    "format": "MCQ",
    "difficulty": "Moderate",
    "prompt": "The SI unit of the rate constant (k) for a chemical reaction of SECOND ORDER is:",
    "options": [
      "L mol^-1 s^-1 (or mol^-1 L s^-1)",
      "s^-1",
      "mol L^-1 s^-1",
      "L^2 mol^-2 s^-1"
    ],
    "correctIndex": 0,
    "solutionSteps": [
      "General unit formula for rate constant: (mol/L)^(1 - n) * s^-1, where n is reaction order.",
      "For n = 2: (mol/L)^(1 - 2) * s^-1 = (mol/L)^-1 * s^-1 = mol^-1 L s^-1 (L mol^-1 s^-1)."
    ],
    "hinglishMentorNote": "Bade Bhai Mentor Tip: Second order rate constant ka unit L mol^-1 s^-1 hota hai. Isliye Option (A) bilkul sahi answer hai.",
    "shortcutTrick": "Shortcut / Exam Trick: n=2 => (mol/L)^(1-2) s^-1 = L mol^-1 s^-1."
  },
  {
    "id": "rp-neet07-q066",
    "track": "NEET",
    "subject": "Chemistry",
    "chapterId": "neet-set07-66",
    "chapterName": "Chemical Kinetics",
    "ncertRef": "NCERT 2026-27 (Chemical Kinetics)",
    "yearTag": "NEET 2023",
    "format": "MCQ",
    "difficulty": "Tough",
    "prompt": "According to the Arrhenius equation k = A * e^(-E_a / R T), if a chemical reaction has ZERO activation energy (E_a = 0), the rate constant k will:",
    "options": [
      "Be independent of temperature and equal to pre-exponential factor A (k = A)",
      "Be equal to zero at all temperatures",
      "Become infinite",
      "Increase linearly with absolute temperature"
    ],
    "correctIndex": 0,
    "solutionSteps": [
      "Substitute E_a = 0 into Arrhenius equation: k = A * e^(0) = A * 1 = A.",
      "Since A is temperature independent, k remains constant regardless of temperature change."
    ],
    "hinglishMentorNote": "Bade Bhai Mentor Tip: E_a = 0 hone par exponential term 1 ho jata hai aur k temperature par depend nahi karta (k = A). Isliye Option (A) bilkul sahi answer hai.",
    "shortcutTrick": "Shortcut / Exam Trick: E_a = 0 => k = A (independent of T)."
  },
  {
    "id": "rp-neet07-q067",
    "track": "NEET",
    "subject": "Chemistry",
    "chapterId": "neet-set07-67",
    "chapterName": "d-Block",
    "ncertRef": "NCERT 2026-27 (d-Block)",
    "yearTag": "NEET 2020",
    "format": "MCQ",
    "difficulty": "Easy",
    "prompt": "Among the first row transition metals (3d series), copper (Cu) uniquely has a POSITIVE standard reduction potential [E^0(Cu^2+/Cu) = +0.34 V] and does NOT liberate H2 gas from dilute acids because:",
    "options": [
      "The high sum of enthalpy of atomization and ionization enthalpies is not balanced by its hydration enthalpy",
      "Copper has completely filled 3d10 subshell",
      "Copper is a non-metal",
      "Copper readily forms oxide coatings in air"
    ],
    "correctIndex": 0,
    "solutionSteps": [
      "Standard reduction potential E^0 depends on: Delta_a H (atomization) + Delta_i H1 + Delta_i H2 + Delta_hyd H (hydration).",
      "Copper has very high enthalpy of atomization and high second ionization enthalpy.",
      "The hydration enthalpy released when Cu^2+(aq) forms is insufficient to compensate for these high positive energy inputs.",
      "Hence E^0 is positive (+0.34 V), so copper cannot reduce H^+ to H2 gas."
    ],
    "hinglishMentorNote": "Bade Bhai Mentor Tip: Cu ka E^0 positive (+0.34 V) isliye hota hai kyunki iski high atomization aur ionization enthalpy ko hydration enthalpy compensate nahi kar pati. Isliye Option (A) bilkul sahi answer hai.",
    "shortcutTrick": "Shortcut / Exam Trick: Cu E^0 positive: Hydration energy cannot balance atomization + ionization energy."
  },
  {
    "id": "rp-neet07-q068",
    "track": "NEET",
    "subject": "Chemistry",
    "chapterId": "neet-set07-68",
    "chapterName": "d-Block",
    "ncertRef": "NCERT 2026-27 (d-Block)",
    "yearTag": "NEET 2021",
    "format": "MCQ",
    "difficulty": "Moderate",
    "prompt": "Transition metals form interstitial compounds when small atoms (H, C, N, B) are trapped inside their crystal lattices. These interstitial compounds:",
    "options": [
      "Retain metallic conductivity, are chemically inert, and possess very high melting points and hardness",
      "Are ionic and highly reactive with water",
      "Are non-conductors of electricity",
      "Have much lower melting points than pure metals"
    ],
    "correctIndex": 0,
    "solutionSteps": [
      "Small non-metal atoms fit into void interstitial spaces without forming regular stoichiometric bonds.",
      "They retain metallic electrical and thermal conductivity, become extremely hard (some approaching diamond hardness), have high melting points, and are chemically inert."
    ],
    "hinglishMentorNote": "Bade Bhai Mentor Tip: Interstitial compounds metallic conductivity retain karte hain, bohot hard hote hain aur chemically inert rehte hain. Isliye Option (A) bilkul sahi answer hai.",
    "shortcutTrick": "Shortcut / Exam Trick: Interstitial compounds = High MP, very hard, retain conductivity."
  },
  {
    "id": "rp-neet07-q069",
    "track": "NEET",
    "subject": "Chemistry",
    "chapterId": "neet-set07-69",
    "chapterName": "Coordination",
    "ncertRef": "NCERT 2026-27 (Coordination)",
    "yearTag": "NEET 2022",
    "format": "MCQ",
    "difficulty": "Tough",
    "prompt": "According to Alfred Werner coordination theory, the primary valency and secondary valency of a central transition metal ion correspond respectively to its:",
    "options": [
      "Oxidation state (ionizable, non-directional) and Coordination number (non-ionizable, directional)",
      "Coordination number and Oxidation state",
      "Electronic configuration and Valency",
      "Number of d-electrons and Ligand charge"
    ],
    "correctIndex": 0,
    "solutionSteps": [
      "Werner theory postulates two types of valency for transition metals in complexes:",
      "1. Primary valency: represents oxidation state; it is ionizable and satisfied by negative ions.",
      "2. Secondary valency: represents coordination number; it is non-ionizable, satisfied by neutral molecules or anions, and has fixed directional spatial geometry (stereochemistry)."
    ],
    "hinglishMentorNote": "Bade Bhai Mentor Tip: Primary valency = Oxidation state (ionizable); Secondary valency = Coordination number (non-ionizable & directional). Isliye Option (A) bilkul sahi answer hai.",
    "shortcutTrick": "Shortcut / Exam Trick: Primary = Oxidation state; Secondary = Coordination number."
  },
  {
    "id": "rp-neet07-q070",
    "track": "NEET",
    "subject": "Chemistry",
    "chapterId": "neet-set07-70",
    "chapterName": "Coordination",
    "ncertRef": "NCERT 2026-27 (Coordination)",
    "yearTag": "NEET 2023",
    "format": "MCQ",
    "difficulty": "Easy",
    "prompt": "The crystal field splitting energy in a tetrahedral complex (Delta_t) is related to that in an octahedral complex (Delta_o) for the same metal ion and ligands by:",
    "options": [
      "Delta_t = (4 / 9) * Delta_o",
      "Delta_t = (9 / 4) * Delta_o",
      "Delta_t = (1 / 2) * Delta_o",
      "Delta_t = Delta_o"
    ],
    "correctIndex": 0,
    "solutionSteps": [
      "In tetrahedral coordination, there are only 4 ligands compared to 6 in octahedral (factor of 4/6 = 2/3).",
      "Furthermore, the ligands do not point directly toward d-orbitals (another factor of 2/3).",
      "Net splitting energy: Delta_t = (2/3) * (2/3) * Delta_o = (4 / 9) * Delta_o."
    ],
    "hinglishMentorNote": "Bade Bhai Mentor Tip: Tetrahedral splitting octahedral ka 4/9 guna hoti hai: Delta_t = (4/9) Delta_o. Isliye Option (A) bilkul sahi answer hai.",
    "shortcutTrick": "Shortcut / Exam Trick: Delta_t = (4 / 9) Delta_o."
  },
  {
    "id": "rp-neet07-q071",
    "track": "NEET",
    "subject": "Chemistry",
    "chapterId": "neet-set07-71",
    "chapterName": "Organic Basics",
    "ncertRef": "NCERT 2026-27 (Organic Basics)",
    "yearTag": "NEET 2020",
    "format": "MCQ",
    "difficulty": "Moderate",
    "prompt": "In the Dumas method for the quantitative estimation of nitrogen in an organic compound, the gas collected in the graduated nitrometer over concentrated KOH solution is:",
    "options": [
      "Dry nitrogen gas (N2)",
      "Ammonia gas (NH3)",
      "Nitric oxide (NO)",
      "Nitrogen dioxide (NO2)"
    ],
    "correctIndex": 0,
    "solutionSteps": [
      "The organic compound is heated with copper oxide (CuO) in a CO2 atmosphere, converting nitrogen to N2 and nitrogen oxides (reduced to N2 over hot Cu gauze).",
      "The resulting gases are passed into a nitrometer filled with concentrated KOH solution which absorbs CO2 gas completely.",
      "Pure dry nitrogen (N2) collects at the top of the nitrometer."
    ],
    "hinglishMentorNote": "Bade Bhai Mentor Tip: Dumas method me CO2 ko KOH absorb kar leta hai aur upar dry N2 gas collect hoti hai. Isliye Option (A) bilkul sahi answer hai.",
    "shortcutTrick": "Shortcut / Exam Trick: Dumas method collects dry N2 gas."
  },
  {
    "id": "rp-neet07-q072",
    "track": "NEET",
    "subject": "Chemistry",
    "chapterId": "neet-set07-72",
    "chapterName": "Organic Basics",
    "ncertRef": "NCERT 2026-27 (Organic Basics)",
    "yearTag": "NEET 2021",
    "format": "MCQ",
    "difficulty": "Tough",
    "prompt": "The inductive effect in an organic molecule operates through sigma bonds and diminishes rapidly with distance. It becomes practically NEGLIGIBLE beyond how many carbon atoms?",
    "options": [
      "Beyond 3 carbon atoms (C-3)",
      "Beyond 1 carbon atom",
      "Beyond 6 carbon atoms",
      "It never diminishes"
    ],
    "correctIndex": 0,
    "solutionSteps": [
      "The inductive effect is a permanent polarization transmitted through sigma covalent bonds due to electronegativity difference.",
      "The fractional charge delta decreases rapidly down the carbon chain: delta_1 > delta_2 > delta_3.",
      "Beyond the third carbon atom (C-3), the effect becomes negligibly small and can be disregarded."
    ],
    "hinglishMentorNote": "Bade Bhai Mentor Tip: Inductive effect 3 carbon atoms ke baad practically khatam ho jata hai. Isliye Option (A) bilkul sahi answer hai.",
    "shortcutTrick": "Shortcut / Exam Trick: Inductive effect vanishes beyond C-3."
  },
  {
    "id": "rp-neet07-q073",
    "track": "NEET",
    "subject": "Chemistry",
    "chapterId": "neet-set07-73",
    "chapterName": "Hydrocarbons",
    "ncertRef": "NCERT 2026-27 (Hydrocarbons)",
    "yearTag": "NEET 2022",
    "format": "MCQ",
    "difficulty": "Easy",
    "prompt": "The anti-Markovnikov addition of hydrogen halide in the presence of organic peroxides (Kharasch effect) is observed with:",
    "options": [
      "HBr only (not with HCl or HI)",
      "HCl only",
      "HI only",
      "All three (HCl, HBr, HI)"
    ],
    "correctIndex": 0,
    "solutionSteps": [
      "The free radical mechanism of peroxide effect involves two propagation steps.",
      "For HBr, both radical addition to C=C and hydrogen abstraction from HBr are exothermic (Delta H < 0).",
      "For HCl, the H-Cl bond is too strong (1st step endothermic). For HI, the C-I bond is weak and I* radicals dimerize to I2 instead of adding to alkene.",
      "Hence, peroxide effect is unique to HBr."
    ],
    "hinglishMentorNote": "Bade Bhai Mentor Tip: Peroxide effect sirf HBr deta hai kyunki dono propagation steps exothermic hote hain; HCl aur HI nahi dete. Isliye Option (A) bilkul sahi answer hai.",
    "shortcutTrick": "Shortcut / Exam Trick: Peroxide effect = HBr only."
  },
  {
    "id": "rp-neet07-q074",
    "track": "NEET",
    "subject": "Chemistry",
    "chapterId": "neet-set07-74",
    "chapterName": "Hydrocarbons",
    "ncertRef": "NCERT 2026-27 (Hydrocarbons)",
    "yearTag": "NEET 2020",
    "format": "MCQ",
    "difficulty": "Moderate",
    "prompt": "Which of the following alkynes will form a white precipitate of silver acetylide when reacted with ammoniacal silver nitrate solution (Tollens reagent)?",
    "options": [
      "Propyne (CH3-C#CH)",
      "But-2-yne (CH3-C#C-CH3)",
      "Pent-2-yne",
      "Hex-3-yne"
    ],
    "correctIndex": 0,
    "solutionSteps": [
      "Terminal alkynes (having a hydrogen directly attached to sp-hybridized triply bonded carbon, -C#C-H) are acidic.",
      "Propyne (CH3-C#CH) reacts with ammoniacal AgNO3 to form a white precipitate of silver propynide (CH3-C#C-Ag).",
      "Internal alkynes (like but-2-yne) have no acetylenic hydrogen and do not react."
    ],
    "hinglishMentorNote": "Bade Bhai Mentor Tip: Terminal alkynes (jaise Propyne) acidic hydrogen hone ki wajah se Tollens reagent ke saath white precipitate dete hain. Isliye Option (A) bilkul sahi answer hai.",
    "shortcutTrick": "Shortcut / Exam Trick: Terminal alkyne = Tollens white ppt (Propyne)."
  },
  {
    "id": "rp-neet07-q075",
    "track": "NEET",
    "subject": "Chemistry",
    "chapterId": "neet-set07-75",
    "chapterName": "Haloalkanes",
    "ncertRef": "NCERT 2026-27 (Haloalkanes)",
    "yearTag": "NEET 2021",
    "format": "MCQ",
    "difficulty": "Tough",
    "prompt": "The bimolecular nucleophilic substitution (SN2) reaction of an optically active alkyl halide proceeds with:",
    "options": [
      "100% inversion of stereochemical configuration (Walden inversion)",
      "Complete racemization (50% retention + 50% inversion)",
      "100% retention of configuration",
      "No reaction"
    ],
    "correctIndex": 0,
    "solutionSteps": [
      "In SN2 mechanism, the nucleophile attacks the sp3 carbon from the backside (180 deg opposite to the leaving group).",
      "A single concerted transition state is formed with simultaneous bond making and breaking.",
      "This backside attack inverts the spatial arrangement of the remaining three substituents, like an umbrella turning inside out in a windstorm (Walden inversion)."
    ],
    "hinglishMentorNote": "Bade Bhai Mentor Tip: SN2 reaction concerted backside attack se hoti hai jisse 100% Walden inversion milta hai. Isliye Option (A) bilkul sahi answer hai.",
    "shortcutTrick": "Shortcut / Exam Trick: SN2 = 100% Walden Inversion."
  },
  {
    "id": "rp-neet07-q076",
    "track": "NEET",
    "subject": "Chemistry",
    "chapterId": "neet-set07-76",
    "chapterName": "Haloalkanes",
    "ncertRef": "NCERT 2026-27 (Haloalkanes)",
    "yearTag": "NEET 2022",
    "format": "MCQ",
    "difficulty": "Easy",
    "prompt": "Chlorobenzene is extremely unreactive towards nucleophilic substitution reactions under mild conditions primarily because of:",
    "options": [
      "Resonance stabilization giving partial double bond character to the C-Cl bond and sp2 hybridization of carbon",
      "Inductive effect of chlorine",
      "Hyperconjugation with benzene ring",
      "Steric hindrance of ortho hydrogens"
    ],
    "correctIndex": 0,
    "solutionSteps": [
      "In chlorobenzene, lone pairs on chlorine delocalize with the aromatic pi system, giving the C-Cl bond partial double-bond character (shorter and stronger).",
      "The carbon attached to chlorine is sp2-hybridized (more s-character, holds bond electrons tighter).",
      "Furthermore, attack by an incoming nucleophile is repelled by the electron-rich aromatic pi cloud."
    ],
    "hinglishMentorNote": "Bade Bhai Mentor Tip: Chlorobenzene me C-Cl bond me resonance ki wajah se partial double bond character aa jata hai, isliye easily break nahi hota. Isliye Option (A) bilkul sahi answer hai.",
    "shortcutTrick": "Shortcut / Exam Trick: Resonance + partial double bond character = Low reactivity."
  },
  {
    "id": "rp-neet07-q077",
    "track": "NEET",
    "subject": "Chemistry",
    "chapterId": "neet-set07-77",
    "chapterName": "Alcohols & Phenols",
    "ncertRef": "NCERT 2026-27 (Alcohols & Phenols)",
    "yearTag": "NEET 2020",
    "format": "MCQ",
    "difficulty": "Moderate",
    "prompt": "Phenol (C6H5OH) is significantly more acidic than aliphatic alcohols like ethanol (CH3CH2OH) because:",
    "options": [
      "The phenoxide ion is resonance-stabilized by delocalization of negative charge over the benzene ring",
      "Phenol has a higher molecular weight",
      "Ethanol forms stronger intramolecular hydrogen bonds",
      "The ethoxide ion is stabilized by inductive effect"
    ],
    "correctIndex": 0,
    "solutionSteps": [
      "Acidity depends on the stability of the conjugate base formed after losing H^+.",
      "In phenoxide ion (C6H5O^-), the negative charge is delocalized over ortho and para positions of the benzene ring across multiple resonance structures.",
      "In ethoxide ion (CH3CH2O^-), the negative charge is localized on oxygen and further destabilized by the electron-releasing +I inductive effect of ethyl group."
    ],
    "hinglishMentorNote": "Bade Bhai Mentor Tip: Phenoxide ion resonance stabilized hota hai, isliye Phenol alcohol se bohot zyada acidic hota hai. Isliye Option (A) bilkul sahi answer hai.",
    "shortcutTrick": "Shortcut / Exam Trick: Phenoxide ion resonance stabilization = Phenol is more acidic."
  },
  {
    "id": "rp-neet07-q078",
    "track": "NEET",
    "subject": "Chemistry",
    "chapterId": "neet-set07-78",
    "chapterName": "Alcohols & Phenols",
    "ncertRef": "NCERT 2026-27 (Alcohols & Phenols)",
    "yearTag": "NEET 2021",
    "format": "MCQ",
    "difficulty": "Tough",
    "prompt": "In the Reimer-Tiemann reaction of phenol with chloroform (CHCl3) and aqueous NaOH to form salicylaldehyde, the attacking electrophilic intermediate is:",
    "options": [
      "Dichlorocarbene (:CCl2)",
      "Trichloromethyl carbanion (^-CCl3)",
      "Formyl cation (CHO^+)",
      "Chloronium ion (Cl^+)"
    ],
    "correctIndex": 0,
    "solutionSteps": [
      "CHCl3 reacts with OH^- in an alpha-elimination: CHCl3 + OH^- <=> :CCl3^- + H2O -> :CCl2 + Cl^- (neutral electrophilic dichlorocarbene).",
      "Dichlorocarbene has an incomplete octet (6 valence electrons) with an empty p-orbital, acting as a strong electrophile attacking the electron-rich phenoxide ring at ortho position."
    ],
    "hinglishMentorNote": "Bade Bhai Mentor Tip: Reimer-Tiemann reaction me attacking electrophile neutral Dichlorocarbene (:CCl2) hota hai. Isliye Option (A) bilkul sahi answer hai.",
    "shortcutTrick": "Shortcut / Exam Trick: Reimer-Tiemann electrophile = :CCl2 (Dichlorocarbene)."
  },
  {
    "id": "rp-neet07-q079",
    "track": "NEET",
    "subject": "Chemistry",
    "chapterId": "neet-set07-79",
    "chapterName": "Aldehydes",
    "ncertRef": "NCERT 2026-27 (Aldehydes)",
    "yearTag": "NEET 2022",
    "format": "MCQ",
    "difficulty": "Easy",
    "prompt": "When an aldehyde is heated with Tollens reagent [ammoniacal silver nitrate, [Ag(NH3)2]^+], what observation confirms the presence of aldehyde?",
    "options": [
      "Formation of a shiny silver mirror (metallic Ag) on the inner walls of the test tube",
      "Formation of a yellow precipitate of AgI",
      "Evolution of brown NO2 gas",
      "Formation of a bright red Cu2O precipitate"
    ],
    "correctIndex": 0,
    "solutionSteps": [
      "Aldehydes are easily oxidized to carboxylate ions: R-CHO + 2 [Ag(NH3)2]^+ + 3 OH^- -> R-COO^- + 2 Ag(s) + 4 NH3 + 2 H2O.",
      "Silver ions (Ag^+) are reduced to elemental metallic silver (Ag^0), which deposits on clean glass walls as a reflective silver mirror.",
      "Ketones do not react with Tollens reagent."
    ],
    "hinglishMentorNote": "Bade Bhai Mentor Tip: Tollens reagent aldehyde ko carboxylate me oxidize karta hai aur silver mirror banata hai. Isliye Option (A) bilkul sahi answer hai.",
    "shortcutTrick": "Shortcut / Exam Trick: Tollens test = Silver mirror (Aldehydes only)."
  },
  {
    "id": "rp-neet07-q080",
    "track": "NEET",
    "subject": "Chemistry",
    "chapterId": "neet-set07-80",
    "chapterName": "Aldehydes",
    "ncertRef": "NCERT 2026-27 (Aldehydes)",
    "yearTag": "NEET 2020",
    "format": "MCQ",
    "difficulty": "Moderate",
    "prompt": "The Wolff-Kishner reduction converts a carbonyl group (>C=O) of an aldehyde or ketone into a methylene group (>CH2) by treatment with:",
    "options": [
      "Hydrazine (NH2NH2) followed by heating with KOH in ethylene glycol",
      "Zn-Hg and concentrated HCl",
      "LiAlH4 in dry ether",
      "H2 gas in the presence of Pd-BaSO4"
    ],
    "correctIndex": 0,
    "solutionSteps": [
      "Carbonyl compound reacts first with hydrazine (NH2NH2) to form a hydrazone (>C=N-NH2).",
      "Heating the hydrazone with a strong base (KOH or potassium tert-butoxide) in a high-boiling solvent (ethylene glycol) evolves N2 gas, producing alkane (>CH2).",
      "(Zn-Hg/conc HCl is Clemmensen reduction)."
    ],
    "hinglishMentorNote": "Bade Bhai Mentor Tip: Wolff-Kishner reduction me Hydrazine (NH2NH2) aur KOH/ethylene glycol use hota hai. Isliye Option (A) bilkul sahi answer hai.",
    "shortcutTrick": "Shortcut / Exam Trick: Wolff-Kishner = NH2NH2 + KOH / ethylene glycol."
  },
  {
    "id": "rp-neet07-q081",
    "track": "NEET",
    "subject": "Chemistry",
    "chapterId": "neet-set07-81",
    "chapterName": "Carboxylic Acids",
    "ncertRef": "NCERT 2026-27 (Carboxylic Acids)",
    "yearTag": "NEET 2021",
    "format": "MCQ",
    "difficulty": "Tough",
    "prompt": "Heating anhydrous sodium ethanoate (CH3COONa) with sodalime (NaOH + CaO in 3:1 ratio) produces:",
    "options": [
      "Methane gas (CH4)",
      "Ethane gas",
      "Propane",
      "Methanol"
    ],
    "correctIndex": 0,
    "solutionSteps": [
      "Decarboxylation reaction: CH3COONa + NaOH -(CaO, heat)-> CH4 + Na2CO3.",
      "The hydrocarbon formed contains one carbon atom LESS than the starting carboxylic acid salt.",
      "CaO keeps NaOH dry (hygroscopic) and prevents fusion of glass test tube."
    ],
    "hinglishMentorNote": "Bade Bhai Mentor Tip: Sodium acetate ko sodalime ke saath heat karne par 1 carbon kam ka alkane (Methane) banta hai. Isliye Option (A) bilkul sahi answer hai.",
    "shortcutTrick": "Shortcut / Exam Trick: CH3COONa + Sodalime = Methane (CH4)."
  },
  {
    "id": "rp-neet07-q082",
    "track": "NEET",
    "subject": "Chemistry",
    "chapterId": "neet-set07-82",
    "chapterName": "Amines",
    "ncertRef": "NCERT 2026-27 (Amines)",
    "yearTag": "NEET 2022",
    "format": "MCQ",
    "difficulty": "Easy",
    "prompt": "The treatment of aniline (C6H5NH2) with nitrous acid (NaNO2 + concentrated HCl) at ice-cold temperature (0 to 5 deg C or 273 to 278 K) to form benzene diazonium chloride is known as:",
    "options": [
      "Diazotization",
      "Coupling reaction",
      "Hoffmann degradation",
      "Carbylamine reaction"
    ],
    "correctIndex": 0,
    "solutionSteps": [
      "Primary aromatic amines react with nitrous acid generated in situ from NaNO2 and aqueous mineral acid at 273-278 K.",
      "The amino group (-NH2) is converted into diazonium group (-N2^+ Cl^-), yielding benzenediazonium chloride: C6H5NH2 + NaNO2 + 2 HCl -> C6H5N2^+Cl^- + NaCl + 2 H2O.",
      "This reaction is specifically termed Diazotization."
    ],
    "hinglishMentorNote": "Bade Bhai Mentor Tip: Aniline + NaNO2/HCl (0-5 deg C) -> Benzene diazonium chloride = Diazotization reaction. Isliye Option (A) bilkul sahi answer hai.",
    "shortcutTrick": "Shortcut / Exam Trick: Aniline to Diazonium salt at 0-5 deg C = Diazotization."
  },
  {
    "id": "rp-neet07-q083",
    "track": "NEET",
    "subject": "Chemistry",
    "chapterId": "neet-set07-83",
    "chapterName": "Amines",
    "ncertRef": "NCERT 2026-27 (Amines)",
    "yearTag": "NEET 2023",
    "format": "MCQ",
    "difficulty": "Moderate",
    "prompt": "When a primary amine (aliphatic or aromatic) is heated with chloroform (CHCl3) and ethanolic KOH, an extremely foul-smelling substance is produced. This substance is an:",
    "options": [
      "Isocyanide (Carbylamine, R-NC)",
      "Cyanide (Nitrile, R-CN)",
      "Nitro compound",
      "Isocyanate (R-N=C=O)"
    ],
    "correctIndex": 0,
    "solutionSteps": [
      "Carbylamine reaction: R-NH2 + CHCl3 + 3 KOH -> R-NC + 3 KCl + 3 H2O.",
      "The product formed is an isocyanide / carbylamine (R-NC), which possesses a characteristic obnoxious, foul smell.",
      "Secondary and tertiary amines do not show this reaction, making it a specific test for primary amines."
    ],
    "hinglishMentorNote": "Bade Bhai Mentor Tip: Carbylamine test sirf 1 deg amines dete hain; foul smell isocyanide (R-NC) ki wajah se aati hai. Isliye Option (A) bilkul sahi answer hai.",
    "shortcutTrick": "Shortcut / Exam Trick: Carbylamine test = 1 deg amine gives foul smelling R-NC."
  },
  {
    "id": "rp-neet07-q084",
    "track": "NEET",
    "subject": "Chemistry",
    "chapterId": "neet-set07-84",
    "chapterName": "Biomolecules",
    "ncertRef": "NCERT 2026-27 (Biomolecules)",
    "yearTag": "NEET 2020",
    "format": "MCQ",
    "difficulty": "Tough",
    "prompt": "The cyclic alpha-D-glucose and beta-D-glucose are termed anomers because they differ in spatial configuration exclusively at carbon atom:",
    "options": [
      "C-1 (anomeric hemiacetal carbon)",
      "C-2",
      "C-4",
      "C-5"
    ],
    "correctIndex": 0,
    "solutionSteps": [
      "In aqueous solution, open-chain D-glucose cyclizes via intramolecular nucleophilic attack of the C-5 -OH on C-1 aldehyde carbonyl to form a 6-membered pyranose ring.",
      "This converts the achiral C-1 carbon into a new chiral center known as the anomeric carbon.",
      "In alpha-D-glucose, the -OH at C-1 is directed downward (trans to -CH2OH), while in beta-D-glucose it is directed upward (cis)."
    ],
    "hinglishMentorNote": "Bade Bhai Mentor Tip: Glucose ke alpha aur beta anomers sirf C-1 carbon par differ karte hain. Isliye Option (A) bilkul sahi answer hai.",
    "shortcutTrick": "Shortcut / Exam Trick: Anomers of glucose differ only at C-1."
  },
  {
    "id": "rp-neet07-q085",
    "track": "NEET",
    "subject": "Chemistry",
    "chapterId": "neet-set07-85",
    "chapterName": "Biomolecules",
    "ncertRef": "NCERT 2026-27 (Biomolecules)",
    "yearTag": "NEET 2021",
    "format": "MCQ",
    "difficulty": "Easy",
    "prompt": "During physical or chemical denaturation of a globular protein (e.g. boiling of egg white or curdling of milk):",
    "options": [
      "Secondary, tertiary, and quaternary structures are disrupted, but the primary structure remains intact",
      "Primary peptide bonds are completely cleaved",
      "Only quaternary structure is lost while secondary remains intact",
      "The amino acid sequence is altered"
    ],
    "correctIndex": 0,
    "solutionSteps": [
      "Denaturation disrupts weak interactions (hydrogen bonds, ionic bonds, disulfide bonds, hydrophobic interactions) that stabilize 2 deg, 3 deg, and 4 deg structures.",
      "The globular protein uncoils and precipitates into a fibrous mass, losing biological activity.",
      "However, strong covalent peptide bonds (-CONH-) of the primary structure require enzymatic or strong acid hydrolysis and remain completely undamaged during denaturation."
    ],
    "hinglishMentorNote": "Bade Bhai Mentor Tip: Protein denaturation me 2 deg aur 3 deg structure destroy hote hain, lekin 1 deg structure (peptide bonds) bilkul intact rehta hai. Isliye Option (A) bilkul sahi answer hai.",
    "shortcutTrick": "Shortcut / Exam Trick: Denaturation: 2 deg & 3 deg lost, 1 deg intact."
  },
  {
    "id": "rp-neet07-q086",
    "track": "NEET",
    "subject": "Chemistry",
    "chapterId": "neet-set07-86",
    "chapterName": "Some Basic Concepts",
    "ncertRef": "NCERT 2026-27 (Some Basic Concepts)",
    "yearTag": "NEET 2022",
    "format": "MCQ",
    "difficulty": "Moderate",
    "prompt": "The total number of atoms present in 4.4 g of carbon dioxide gas (CO2, molar mass = 44 g/mol) is (where N_A is Avogadro constant):",
    "options": [
      "0.3 N_A (or 1.806 x 10^23 atoms)",
      "0.1 N_A",
      "0.2 N_A",
      "3 N_A"
    ],
    "correctIndex": 0,
    "solutionSteps": [
      "Moles of CO2 = Mass / Molar mass = 4.4 g / 44 g/mol = 0.1 mol.",
      "Each CO2 molecule contains 3 atoms (1 Carbon + 2 Oxygen).",
      "Total atoms = Moles * Atoms per molecule * N_A = 0.1 * 3 * N_A = 0.3 N_A = 1.806 x 10^23 atoms."
    ],
    "hinglishMentorNote": "Bade Bhai Mentor Tip: 4.4 g CO2 = 0.1 mol molecules. Har molecule me 3 atoms hote hain: 0.1 * 3 = 0.3 N_A atoms. Isliye Option (A) bilkul sahi answer hai.",
    "shortcutTrick": "Shortcut / Exam Trick: 0.1 mol * 3 atoms = 0.3 N_A."
  },
  {
    "id": "rp-neet07-q087",
    "track": "NEET",
    "subject": "Chemistry",
    "chapterId": "neet-set07-87",
    "chapterName": "Structure of Atom",
    "ncertRef": "NCERT 2026-27 (Structure of Atom)",
    "yearTag": "NEET 2020",
    "format": "MCQ",
    "difficulty": "Tough",
    "prompt": "The energy of an electron in the nth Bohr orbit of hydrogen is E_n = -13.6 / n^2 eV. The energy required to excite the electron from ground state (n = 1) to first excited state (n = 2) is:",
    "options": [
      "10.2 eV",
      "13.6 eV",
      "3.4 eV",
      "1.51 eV"
    ],
    "correctIndex": 0,
    "solutionSteps": [
      "Ground state (n = 1): E1 = -13.6 / (1)^2 = -13.6 eV.",
      "First excited state (n = 2): E2 = -13.6 / (2)^2 = -3.4 eV.",
      "Excitation energy Delta E = E2 - E1 = -3.4 eV - (-13.6 eV) = +10.2 eV."
    ],
    "hinglishMentorNote": "Bade Bhai Mentor Tip: First excited state n=2 hota hai! Delta E = -3.4 - (-13.6) = 10.2 eV. Isliye Option (A) bilkul sahi answer hai.",
    "shortcutTrick": "Shortcut / Exam Trick: First excited state (n=2): Delta E = 10.2 eV."
  },
  {
    "id": "rp-neet07-q088",
    "track": "NEET",
    "subject": "Chemistry",
    "chapterId": "neet-set07-88",
    "chapterName": "Chemical Bonding",
    "ncertRef": "NCERT 2026-27 (Chemical Bonding)",
    "yearTag": "NEET 2021",
    "format": "MCQ",
    "difficulty": "Easy",
    "prompt": "Although nitrogen is bonded to three electronegative fluorine atoms in NF3, the dipole moment of ammonia (NH3, 1.47 D) is significantly GREATER than that of NF3 (0.24 D) because:",
    "options": [
      "In NH3, orbital dipole of lone pair reinforces resultant dipole of N-H bonds, whereas in NF3 it opposes resultant of N-F bonds",
      "NF3 is a symmetrical planar molecule",
      "N-F bond is non-polar",
      "NH3 has no lone pair"
    ],
    "correctIndex": 0,
    "solutionSteps": [
      "Both molecules have pyramidal geometry with 1 lone pair on nitrogen.",
      "In NH3, N is more electronegative than H, so N-H bond dipoles point toward N, reinforcing the lone pair orbital dipole.",
      "In NF3, F is more electronegative than N, so N-F bond dipoles point toward F away from N, opposing and partially cancelling the lone pair dipole."
    ],
    "hinglishMentorNote": "Bade Bhai Mentor Tip: NH3 me bond dipoles lone pair ko reinforce karte hain, jabki NF3 me opposite direction me cancel karte hain. Isliye Option (A) bilkul sahi answer hai.",
    "shortcutTrick": "Shortcut / Exam Trick: NH3 dipole reinforces lone pair; NF3 dipole opposes lone pair."
  },
  {
    "id": "rp-neet07-q089",
    "track": "NEET",
    "subject": "Chemistry",
    "chapterId": "neet-set07-89",
    "chapterName": "Thermodynamics",
    "ncertRef": "NCERT 2026-27 (Thermodynamics)",
    "yearTag": "NEET 2022",
    "format": "MCQ",
    "difficulty": "Moderate",
    "prompt": "For the Haber process reaction N2(g) + 3 H2(g) <=> 2 NH3(g) with Delta H = -92.4 kJ at 298 K, the correct relationship between Delta H and Delta U is:",
    "options": [
      "Delta H < Delta U (Delta H is more negative than Delta U)",
      "Delta H > Delta U",
      "Delta H = Delta U",
      "Delta H = 0"
    ],
    "correctIndex": 0,
    "solutionSteps": [
      "Thermodynamic relation: Delta H = Delta U + Delta n_g * R * T.",
      "Delta n_g = moles of gaseous products - reactants = 2 - (1 + 3) = -2.",
      "Delta H = Delta U - 2 R T => Delta H - Delta U = -2 R T < 0 => Delta H < Delta U."
    ],
    "hinglishMentorNote": "Bade Bhai Mentor Tip: Delta n_g = -2 hone ki wajah se Delta H = Delta U - 2RT hota hai, isliye Delta H < Delta U. Isliye Option (A) bilkul sahi answer hai.",
    "shortcutTrick": "Shortcut / Exam Trick: Delta n_g = -2 => Delta H < Delta U."
  },
  {
    "id": "rp-neet07-q090",
    "track": "NEET",
    "subject": "Chemistry",
    "chapterId": "neet-set07-90",
    "chapterName": "Solutions",
    "ncertRef": "NCERT 2026-27 (Solutions)",
    "yearTag": "NEET 2020",
    "format": "MCQ",
    "difficulty": "Tough",
    "prompt": "The vapor pressure of pure water at 25 deg C is 24.0 mm Hg. What is the vapor pressure of an aqueous solution containing 0.10 mole fraction of glucose (a non-volatile solute)?",
    "options": [
      "21.6 mm Hg",
      "2.4 mm Hg",
      "26.4 mm Hg",
      "23.0 mm Hg"
    ],
    "correctIndex": 0,
    "solutionSteps": [
      "According to Raoult law for non-volatile solute: P_solution = P_solvent^0 * X_solvent.",
      "Mole fraction of solvent water: X_water = 1 - X_glucose = 1 - 0.10 = 0.90.",
      "P_solution = 24.0 mm Hg * 0.90 = 21.6 mm Hg."
    ],
    "hinglishMentorNote": "Bade Bhai Mentor Tip: P_solution = P0 * (1 - X_solute) = 24 * 0.90 = 21.6 mm Hg. Isliye Option (A) bilkul sahi answer hai.",
    "shortcutTrick": "Shortcut / Exam Trick: P = 24 * 0.9 = 21.6 mm Hg."
  },
  {
    "id": "rp-neet07-q091",
    "track": "NEET",
    "subject": "Chemistry",
    "chapterId": "neet-set07-91",
    "chapterName": "Electrochemistry",
    "ncertRef": "NCERT 2026-27 (Electrochemistry)",
    "yearTag": "NEET 2021",
    "format": "MCQ",
    "difficulty": "Easy",
    "prompt": "The quantity of electricity in Coulombs required to deposit 1.0 mole of aluminium metal from molten Al2O3 is (take 1 F = 96,500 C):",
    "options": [
      "289,500 C (3 Faraday)",
      "96,500 C",
      "193,000 C",
      "32,166 C"
    ],
    "correctIndex": 0,
    "solutionSteps": [
      "Reduction half-reaction: Al^3+ + 3 e^- -> Al(s).",
      "To deposit 1 mole of Al requires 3 moles of electrons = 3 Faraday of charge.",
      "Q = 3 * 96,500 C = 289,500 C."
    ],
    "hinglishMentorNote": "Bade Bhai Mentor Tip: Al^3+ ko reduce karne ke liye 3 moles electrons chahiye: 3 * 96500 = 289,500 C. Isliye Option (A) bilkul sahi answer hai.",
    "shortcutTrick": "Shortcut / Exam Trick: 3 F = 3 * 96500 = 289,500 C."
  },
  {
    "id": "rp-neet07-q092",
    "track": "NEET",
    "subject": "Chemistry",
    "chapterId": "neet-set07-92",
    "chapterName": "Chemical Kinetics",
    "ncertRef": "NCERT 2026-27 (Chemical Kinetics)",
    "yearTag": "NEET 2022",
    "format": "MCQ",
    "difficulty": "Moderate",
    "prompt": "In chemical kinetics, a linear Arrhenius plot of ln(k) on the y-axis against 1/T on the x-axis has a slope equal to:",
    "options": [
      "-E_a / R",
      "E_a / R",
      "-E_a / (2.303 R)",
      "ln(A)"
    ],
    "correctIndex": 0,
    "solutionSteps": [
      "Arrhenius equation: k = A * e^(-E_a / R T).",
      "Taking natural logarithm: ln(k) = ln(A) - (E_a / R) * (1 / T).",
      "In the linear form y = m x + c (where y = ln k, x = 1/T): slope m = -E_a / R, and y-intercept c = ln(A)."
    ],
    "hinglishMentorNote": "Bade Bhai Mentor Tip: ln(k) vs 1/T graph ka slope -E_a / R hota hai (agar log10 ho toh -E_a / 2.303R). Isliye Option (A) bilkul sahi answer hai.",
    "shortcutTrick": "Shortcut / Exam Trick: Slope of ln(k) vs 1/T = -E_a / R."
  },
  {
    "id": "rp-neet07-q093",
    "track": "NEET",
    "subject": "Chemistry",
    "chapterId": "neet-set07-93",
    "chapterName": "d-Block",
    "ncertRef": "NCERT 2026-27 (d-Block)",
    "yearTag": "NEET 2020",
    "format": "MCQ",
    "difficulty": "Tough",
    "prompt": "The spin-only magnetic moment of a divalent iron cation (Fe^2+, atomic number Z = 26) is approximately:",
    "options": [
      "4.90 BM",
      "5.92 BM",
      "3.87 BM",
      "2.83 BM"
    ],
    "correctIndex": 0,
    "solutionSteps": [
      "Fe ground state: [Ar] 3d^6 4s^2.",
      "Fe^2+ ion loses two 4s electrons: [Ar] 3d^6.",
      "In 3d^6, electrons occupy orbitals as (up/down) (up) (up) (up) (up) => n = 4 unpaired electrons.",
      "Spin-only formula: mu = sqrt(n * (n + 2)) = sqrt(4 * 6) = sqrt(24) ~= 4.90 Bohr Magnetons (BM)."
    ],
    "hinglishMentorNote": "Bade Bhai Mentor Tip: Fe2+ me 3d^6 hone se 4 unpaired electrons hote hain: sqrt(4*6) = sqrt(24) ~= 4.90 BM. Isliye Option (A) bilkul sahi answer hai.",
    "shortcutTrick": "Shortcut / Exam Trick: n=4 => mu ~= 4.90 BM."
  },
  {
    "id": "rp-neet07-q094",
    "track": "NEET",
    "subject": "Chemistry",
    "chapterId": "neet-set07-94",
    "chapterName": "Coordination",
    "ncertRef": "NCERT 2026-27 (Coordination)",
    "yearTag": "NEET 2021",
    "format": "MCQ",
    "difficulty": "Easy",
    "prompt": "The square planar complex [Pt(NH3)2Cl2] exhibits cis- and trans-geometrical isomerism. The cis-isomer (cis-platin) is widely used in medicine as an:",
    "options": [
      "Anticancer (antineoplastic) chemotherapy drug",
      "Broad spectrum antibiotic",
      "Analgesic painkiller",
      "Antimalarial drug"
    ],
    "correctIndex": 0,
    "solutionSteps": [
      "In cis-[Pt(NH3)2Cl2], identical ligands occupy adjacent 90 deg positions.",
      "cis-Platin binds covalently to DNA of rapidly dividing cancer cells, inhibiting DNA replication and transcription.",
      "It is an established anticancer therapeutic agent."
    ],
    "hinglishMentorNote": "Bade Bhai Mentor Tip: cis-Platin [Pt(NH3)2Cl2] ek widely used anticancer chemotherapy drug hai. Isliye Option (A) bilkul sahi answer hai.",
    "shortcutTrick": "Shortcut / Exam Trick: cis-Platin = Anticancer drug."
  },
  {
    "id": "rp-neet07-q095",
    "track": "NEET",
    "subject": "Chemistry",
    "chapterId": "neet-set07-95",
    "chapterName": "Alcohols",
    "ncertRef": "NCERT 2026-27 (Alcohols)",
    "yearTag": "NEET 2022",
    "format": "MCQ",
    "difficulty": "Moderate",
    "prompt": "In the Victor Meyer test used to distinguish between primary (1 deg), secondary (2 deg), and tertiary (3 deg) alcohols, the colors developed upon treatment with alkali are respectively:",
    "options": [
      "Red (1 deg), Blue (2 deg), and Colorless (3 deg)",
      "Blue (1 deg), Red (2 deg), and Colorless (3 deg)",
      "Colorless (1 deg), Blue (2 deg), and Red (3 deg)",
      "Red (1 deg), Colorless (2 deg), and Blue (3 deg)"
    ],
    "correctIndex": 0,
    "solutionSteps": [
      "Victor Meyer sequence: Alcohol -> Alkyl iodide (P/I2) -> Nitroalkane (AgNO2) -> Nitrolic acid / Pseudonitrol (HNO2) -> Alkali (NaOH).",
      "Primary alcohol forms nitrolic acid, which turns BLOOD RED with NaOH.",
      "Secondary alcohol forms pseudonitrol, which turns BLUE with NaOH.",
      "Tertiary alcohol has no alpha-hydrogen, forms no nitrolic acid, and remains COLORLESS."
    ],
    "hinglishMentorNote": "Bade Bhai Mentor Tip: Victor Meyer Test: 1 deg = Red, 2 deg = Blue, 3 deg = Colorless (RBC rule). Isliye Option (A) bilkul sahi answer hai.",
    "shortcutTrick": "Shortcut / Exam Trick: RBC rule: 1 deg = Red, 2 deg = Blue, 3 deg = Colorless."
  },
  {
    "id": "rp-neet07-q096",
    "track": "NEET",
    "subject": "Chemistry",
    "chapterId": "neet-set07-96",
    "chapterName": "Phenols",
    "ncertRef": "NCERT 2026-27 (Phenols)",
    "yearTag": "NEET 2020",
    "format": "MCQ",
    "difficulty": "Tough",
    "prompt": "When phenol is treated with a mixture of concentrated nitric acid (HNO3) and concentrated sulfuric acid (H2SO4), the major yellow crystalline product formed is:",
    "options": [
      "2,4,6-Trinitrophenol (Picric acid)",
      "o-Nitrophenol",
      "p-Nitrophenol",
      "2,4-Dinitrophenol"
    ],
    "correctIndex": 0,
    "solutionSteps": [
      "The -OH group strongly activates the aromatic ring towards electrophilic substitution at ortho and para positions.",
      "Under vigorous nitration with concentrated HNO3/H2SO4, electrophilic nitration occurs simultaneously at both ortho positions (C-2, C-6) and the para position (C-4).",
      "The product is 2,4,6-trinitrophenol, commonly known as Picric acid."
    ],
    "hinglishMentorNote": "Bade Bhai Mentor Tip: Phenol ko conc. HNO3 + conc. H2SO4 ke saath heat karne par Picric acid (2,4,6-trinitrophenol) banta hai. Isliye Option (A) bilkul sahi answer hai.",
    "shortcutTrick": "Shortcut / Exam Trick: Phenol + conc HNO3 = Picric acid (2,4,6-trinitrophenol)."
  },
  {
    "id": "rp-neet07-q097",
    "track": "NEET",
    "subject": "Chemistry",
    "chapterId": "neet-set07-97",
    "chapterName": "Aldehydes",
    "ncertRef": "NCERT 2026-27 (Aldehydes)",
    "yearTag": "NEET 2021",
    "format": "MCQ",
    "difficulty": "Easy",
    "prompt": "The reduction of alkyl cyanides (nitriles, R-CN) with stannous chloride and hydrochloric acid (SnCl2 + HCl) followed by steam hydrolysis to yield aldehydes is known as:",
    "options": [
      "Stephen reaction",
      "Rosenmund reduction",
      "Etard reaction",
      "Gatterman-Koch reaction"
    ],
    "correctIndex": 0,
    "solutionSteps": [
      "R-CN + 2 [H] -(SnCl2 + HCl)-> R-CH=NH.HCl (aldimine hydrochloride intermediate).",
      "Hydrolysis with boiling water: R-CH=NH.HCl + H2O -> R-CHO + NH4Cl.",
      "This specific transformation is the Stephen reaction."
    ],
    "hinglishMentorNote": "Bade Bhai Mentor Tip: Nitriles (R-CN) ko SnCl2 + HCl se reduce karke aldehyde banana Stephen reaction kehlata hai. Isliye Option (A) bilkul sahi answer hai.",
    "shortcutTrick": "Shortcut / Exam Trick: Nitrile to Aldehyde with SnCl2/HCl = Stephen reaction."
  },
  {
    "id": "rp-neet07-q098",
    "track": "NEET",
    "subject": "Chemistry",
    "chapterId": "neet-set07-98",
    "chapterName": "Carboxylic Acids",
    "ncertRef": "NCERT 2026-27 (Carboxylic Acids)",
    "yearTag": "NEET 2022",
    "format": "MCQ",
    "difficulty": "Moderate",
    "prompt": "Carboxylic acids (-COOH) contain a carbonyl group (>C=O) but do NOT undergo characteristic nucleophilic addition reactions of aldehydes/ketones (such as oxime or hydrazone formation) because:",
    "options": [
      "Resonance delocalization with the -OH oxygen lone pair reduces electrophilicity of carbonyl carbon",
      "The carbonyl oxygen is protonated",
      "Steric hindrance of the R group",
      "Carboxylic acids are insoluble in organic solvents"
    ],
    "correctIndex": 0,
    "solutionSteps": [
      "In carboxylic acids, the unshared lone pair of electrons on the hydroxyl oxygen atom conjugates with the carbonyl pi system: R-C(=O)-OH <-> R-C(O^-)=O^+H.",
      "This resonance delocalization significantly decreases the partial positive charge on the carbonyl carbon.",
      "Hence, carbonyl carbon is far less electrophilic than in aldehydes or ketones."
    ],
    "hinglishMentorNote": "Bade Bhai Mentor Tip: Carboxylic acid me -OH ke lone pair ki resonance carbonyl carbon ki electrophilicity kam kar deti hai. Isliye Option (A) bilkul sahi answer hai.",
    "shortcutTrick": "Shortcut / Exam Trick: Resonance with -OH oxygen reduces carbonyl electrophilicity."
  },
  {
    "id": "rp-neet07-q099",
    "track": "NEET",
    "subject": "Chemistry",
    "chapterId": "neet-set07-99",
    "chapterName": "Amines",
    "ncertRef": "NCERT 2026-27 (Amines)",
    "yearTag": "NEET 2023",
    "format": "MCQ",
    "difficulty": "Tough",
    "prompt": "In the Hinsberg test, benzenesulfonyl chloride (C6H5SO2Cl) reacts with a primary amine to form a sulfonamide which:",
    "options": [
      "Dissolves completely in aqueous NaOH solution (due to acidic hydrogen on nitrogen)",
      "Is insoluble in aqueous NaOH",
      "Releases nitrogen gas",
      "Forms an insoluble quaternary salt"
    ],
    "correctIndex": 0,
    "solutionSteps": [
      "Reaction: C6H5SO2Cl + R-NH2 -> C6H5SO2-NH-R + HCl.",
      "The hydrogen attached to nitrogen in N-alkylbenzenesulfonamide is strongly acidic due to electron-withdrawing SO2 group.",
      "Hence it dissolves in aqueous potassium or sodium hydroxide forming a soluble salt.",
      "(Secondary amine forms product with no acidic H, insoluble in alkali)."
    ],
    "hinglishMentorNote": "Bade Bhai Mentor Tip: Primary amine ka Hinsberg product alkali (NaOH) me soluble hota hai kyunki nitrogen par acidic hydrogen hota hai. Isliye Option (A) bilkul sahi answer hai.",
    "shortcutTrick": "Shortcut / Exam Trick: 1 deg amine Hinsberg product = Soluble in alkali."
  },
  {
    "id": "rp-neet07-q100",
    "track": "NEET",
    "subject": "Chemistry",
    "chapterId": "neet-set07-100",
    "chapterName": "Biomolecules",
    "ncertRef": "NCERT 2026-27 (Biomolecules)",
    "yearTag": "NEET 2020",
    "format": "MCQ",
    "difficulty": "Easy",
    "prompt": "Deficiency of Vitamin B12 (cyanocobalamin), which contains coordination complexes of cobalt, leads to the deficiency disease:",
    "options": [
      "Pernicious anaemia (megaloblastic anaemia)",
      "Scurvy",
      "Night blindness",
      "Beri-beri"
    ],
    "correctIndex": 0,
    "solutionSteps": [
      "Vitamin B12 is essential for normal erythropoiesis (maturation of red blood cells) and myelin synthesis.",
      "Lack of intrinsic factor or dietary B12 leads to defective RBC maturation, causing pernicious anaemia."
    ],
    "hinglishMentorNote": "Bade Bhai Mentor Tip: Vitamin B12 (Cobalamin) ki kami se Pernicious anaemia hota hai. Isliye Option (A) bilkul sahi answer hai.",
    "shortcutTrick": "Shortcut / Exam Trick: Vitamin B12 = Pernicious anaemia."
  },
  {
    "id": "rp-neet07-q101",
    "track": "NEET",
    "subject": "Biology",
    "chapterId": "neet-set07-101",
    "chapterName": "Cell",
    "ncertRef": "NCERT 2026-27 (Cell)",
    "yearTag": "NEET 2020",
    "format": "MCQ",
    "difficulty": "Moderate",
    "prompt": "The widely accepted Fluid Mosaic Model of the plasma membrane proposed by Singer and Nicolson in 1972 describes the membrane as a:",
    "options": [
      "Quasifluid bilayer of phospholipids with proteins embedded in a mosaic arrangement",
      "Rigid continuous protein monolayer",
      "Solid lipid crystal coated by carbohydrate sheet",
      "Trilamellar sandwich with protein between lipids"
    ],
    "correctIndex": 0,
    "solutionSteps": [
      "The quasifluid nature of membrane lipids enables lateral movement of integral and peripheral proteins within the overall bilayer.",
      "This dynamic fluidity is essential for functions like cell growth, formation of intercellular junctions, endocytosis, and cell division."
    ],
    "hinglishMentorNote": "Bade Bhai Mentor Tip: Singer aur Nicolson (1972) ne Fluid Mosaic Model diya jisme lipid bilayer quasifluid hoti hai. Isliye Option (A) bilkul sahi answer hai.",
    "shortcutTrick": "Shortcut / Exam Trick: Fluid Mosaic Model = Singer & Nicolson (1972)."
  },
  {
    "id": "rp-neet07-q102",
    "track": "NEET",
    "subject": "Biology",
    "chapterId": "neet-set07-102",
    "chapterName": "Cell",
    "ncertRef": "NCERT 2026-27 (Cell)",
    "yearTag": "NEET 2021",
    "format": "MCQ",
    "difficulty": "Tough",
    "prompt": "The endomembrane system of a eukaryotic cell includes organelles whose functions are coordinated. Which of the following sets represents the TRUE components of the endomembrane system?",
    "options": [
      "Endoplasmic Reticulum, Golgi complex, Lysosomes, and Vacuoles",
      "Mitochondria, Chloroplasts, and Peroxisomes",
      "Nucleus, Ribosomes, and Centrosome",
      "Endoplasmic Reticulum, Mitochondria, and Golgi complex"
    ],
    "correctIndex": 0,
    "solutionSteps": [
      "The endomembrane system includes membranous organelles whose functions are coordinated: Endoplasmic Reticulum (ER), Golgi apparatus, Lysosomes, and Vacuoles.",
      "Mitochondria, chloroplasts, and peroxisomes are NOT part of endomembrane system because their structural biogenesis and functions are not coordinated with these organelles."
    ],
    "hinglishMentorNote": "Bade Bhai Mentor Tip: Endomembrane system me sirf ER, Golgi, Lysosomes aur Vacuoles aate hain! Mitochondria, Chloroplast aur Peroxisome iska hissa nahi hain. Isliye Option (A) bilkul sahi answer hai.",
    "shortcutTrick": "Shortcut / Exam Trick: Endomembrane = ER + Golgi + Lysosomes + Vacuoles."
  },
  {
    "id": "rp-neet07-q103",
    "track": "NEET",
    "subject": "Biology",
    "chapterId": "neet-set07-103",
    "chapterName": "Cell Cycle",
    "ncertRef": "NCERT 2026-27 (Cell Cycle)",
    "yearTag": "NEET 2022",
    "format": "MCQ",
    "difficulty": "Easy",
    "prompt": "During meiosis I, crossing over between non-sister chromatids of homologous chromosomes occurs during which specific stage of Prophase I?",
    "options": [
      "Pachytene (mediated by recombinase enzyme)",
      "Diplotene",
      "Zygotene",
      "Leptotene"
    ],
    "correctIndex": 0,
    "solutionSteps": [
      "Crossing over is the exchange of genetic material between non-sister chromatids of homologous chromosomes.",
      "It occurs during Pachytene stage of Meiosis I Prophase I, mediated by the enzyme recombinase at recombination nodules."
    ],
    "hinglishMentorNote": "Bade Bhai Mentor Tip: Crossing over Meiosis I ke Pachytene stage me hoti hai aur enzyme Recombinase kaam karta hai. Isliye Option (A) bilkul sahi answer hai.",
    "shortcutTrick": "Shortcut / Exam Trick: Crossing over = Pachytene (Recombinase)."
  },
  {
    "id": "rp-neet07-q104",
    "track": "NEET",
    "subject": "Biology",
    "chapterId": "neet-set07-104",
    "chapterName": "Cell Cycle",
    "ncertRef": "NCERT 2026-27 (Cell Cycle)",
    "yearTag": "NEET 2020",
    "format": "MCQ",
    "difficulty": "Moderate",
    "prompt": "Cells in the quiescent stage (G0 phase) of the cell cycle:",
    "options": [
      "Remain metabolically active but no longer proliferate unless called upon to do so",
      "Are metabolically inactive and dead",
      "Replicate their DNA continuously",
      "Immediately enter M-phase directly"
    ],
    "correctIndex": 0,
    "solutionSteps": [
      "Cells that do not divide further exit the G1 phase to enter an inactive resting stage called G0 phase (quiescent stage).",
      "G0 cells remain metabolically active and perform specialized functions (e.g. adult heart cells, neurons), but proliferate only when required to replace lost cells."
    ],
    "hinglishMentorNote": "Bade Bhai Mentor Tip: G0 phase ke cells metabolically active hote hain lekin divide nahi karte jab tak zaroorat na ho. Isliye Option (A) bilkul sahi answer hai.",
    "shortcutTrick": "Shortcut / Exam Trick: G0 phase = Metabolically active, non-proliferating."
  },
  {
    "id": "rp-neet07-q105",
    "track": "NEET",
    "subject": "Biology",
    "chapterId": "neet-set07-105",
    "chapterName": "Biological Classification",
    "ncertRef": "NCERT 2026-27 (Biological Classification)",
    "yearTag": "NEET 2021",
    "format": "MCQ",
    "difficulty": "Tough",
    "prompt": "The Five Kingdom classification proposed by R.H. Whittaker (1969) is based primarily on all of the following criteria EXCEPT:",
    "options": [
      "Presence or absence of a circular plasmid DNA",
      "Cell structure and complexity",
      "Thallus / body organization",
      "Mode of nutrition and reproduction"
    ],
    "correctIndex": 0,
    "solutionSteps": [
      "The main criteria used by Whittaker include: (1) Cell structure (prokaryotic vs eukaryotic), (2) Body organization (unicellular vs multicellular), (3) Mode of nutrition (autotrophic vs heterotrophic), (4) Reproduction, and (5) Phylogenetic relationships.",
      "Plasmid DNA was not a criterion."
    ],
    "hinglishMentorNote": "Bade Bhai Mentor Tip: Whittaker ke criteria: Cell structure, body organization, mode of nutrition, reproduction aur phylogeny. Isliye Option (A) bilkul sahi answer hai.",
    "shortcutTrick": "Shortcut / Exam Trick: Whittaker criteria: Cell type, Body, Nutrition, Phylogeny."
  },
  {
    "id": "rp-neet07-q106",
    "track": "NEET",
    "subject": "Biology",
    "chapterId": "neet-set07-106",
    "chapterName": "Biological Classification",
    "ncertRef": "NCERT 2026-27 (Biological Classification)",
    "yearTag": "NEET 2022",
    "format": "MCQ",
    "difficulty": "Easy",
    "prompt": "Viroids discovered by T.O. Diener in 1971 differ from viruses in that viroids possess:",
    "options": [
      "Free infectious low molecular weight RNA lacking any protein coat (capsid)",
      "High molecular weight DNA with protein coat",
      "Double stranded DNA lacking lipid envelope",
      "Proteinaceous infectious particles lacking nucleic acid"
    ],
    "correctIndex": 0,
    "solutionSteps": [
      "Viroids are smaller than viruses and consist only of a single-stranded circular RNA molecule of low molecular weight.",
      "They lack the protective protein coat (capsid) found in viruses.",
      "They cause diseases like potato spindle tuber disease."
    ],
    "hinglishMentorNote": "Bade Bhai Mentor Tip: Viroids me sirf free low molecular weight RNA hota hai aur protein coat bilkul nahi hota (T.O. Diener 1971). Isliye Option (A) bilkul sahi answer hai.",
    "shortcutTrick": "Shortcut / Exam Trick: Viroid = Free RNA without protein coat."
  },
  {
    "id": "rp-neet07-q107",
    "track": "NEET",
    "subject": "Biology",
    "chapterId": "neet-set07-107",
    "chapterName": "Plant Kingdom",
    "ncertRef": "NCERT 2026-27 (Plant Kingdom)",
    "yearTag": "NEET 2020",
    "format": "MCQ",
    "difficulty": "Moderate",
    "prompt": "Double fertilization, a unique defining characteristic of angiosperms, involves:",
    "options": [
      "Syngamy (egg + male gamete -> zygote 2n) and Triple fusion (secondary nucleus + male gamete -> PEN 3n)",
      "Two male gametes fusing with single egg cell",
      "Fertilization of two separate ovules simultaneously",
      "Fusion of two polar nuclei without male gamete"
    ],
    "correctIndex": 0,
    "solutionSteps": [
      "One male gamete fuses with haploid egg cell to form diploid zygote (2n) = Syngamy.",
      "The second male gamete fuses with diploid secondary nucleus (formed by fusion of two polar nuclei) to form triploid Primary Endosperm Nucleus (PEN, 3n) = Triple fusion.",
      "Because two fusions occur in embryo sac, it is called Double Fertilization."
    ],
    "hinglishMentorNote": "Bade Bhai Mentor Tip: Double fertilization = Syngamy (Zygote, 2n) + Triple fusion (PEN, 3n). Sirf Angiosperms me hota hai. Isliye Option (A) bilkul sahi answer hai.",
    "shortcutTrick": "Shortcut / Exam Trick: Double fertilization = Syngamy (2n) + Triple fusion (3n)."
  },
  {
    "id": "rp-neet07-q108",
    "track": "NEET",
    "subject": "Biology",
    "chapterId": "neet-set07-108",
    "chapterName": "Plant Kingdom",
    "ncertRef": "NCERT 2026-27 (Plant Kingdom)",
    "yearTag": "NEET 2021",
    "format": "MCQ",
    "difficulty": "Tough",
    "prompt": "Hydrocolloids (water-holding phycocolloids) algin and carrageen are commercial products obtained respectively from:",
    "options": [
      "Brown algae (Phaeophyceae) and Red algae (Rhodophyceae)",
      "Red algae and Brown algae",
      "Green algae and Brown algae",
      "Blue-green algae and Red algae"
    ],
    "correctIndex": 0,
    "solutionSteps": [
      "Algin is an algal polysaccharide obtained from brown algae (e.g. Laminaria, Fucus, Macrocystis).",
      "Carrageen is extracted from red algae (e.g. Chondrus crispus).",
      "Agar is obtained from Gelidium and Gracilaria."
    ],
    "hinglishMentorNote": "Bade Bhai Mentor Tip: Algin Brown algae se aur Carrageen Red algae se milta hai. Isliye Option (A) bilkul sahi answer hai.",
    "shortcutTrick": "Shortcut / Exam Trick: Algin = Brown algae; Carrageen = Red algae."
  },
  {
    "id": "rp-neet07-q109",
    "track": "NEET",
    "subject": "Biology",
    "chapterId": "neet-set07-109",
    "chapterName": "Morphology",
    "ncertRef": "NCERT 2026-27 (Morphology)",
    "yearTag": "NEET 2022",
    "format": "MCQ",
    "difficulty": "Easy",
    "prompt": "In xerophytic plants like Opuntia and Euphorbia, leaves are modified into spines and the stem becomes green, flattened or fleshy cylindrical to perform photosynthesis. Such modified stems are termed:",
    "options": [
      "Phylloclades",
      "Phyllodes",
      "Cladodes",
      "Stolons"
    ],
    "correctIndex": 0,
    "solutionSteps": [
      "A phylloclade is a stem of indefinite growth modified into a green, flattened (Opuntia) or fleshy cylindrical (Euphorbia) structure that carries out photosynthesis.",
      "(A phyllode is a modified photosynthetic petiole, e.g. Australian Acacia)."
    ],
    "hinglishMentorNote": "Bade Bhai Mentor Tip: Opuntia aur Euphorbia me green photosynthetic stem ko Phylloclade kehte hain. Isliye Option (A) bilkul sahi answer hai.",
    "shortcutTrick": "Shortcut / Exam Trick: Opuntia green flattened stem = Phylloclade."
  },
  {
    "id": "rp-neet07-q110",
    "track": "NEET",
    "subject": "Biology",
    "chapterId": "neet-set07-110",
    "chapterName": "Morphology",
    "ncertRef": "NCERT 2026-27 (Morphology)",
    "yearTag": "NEET 2020",
    "format": "MCQ",
    "difficulty": "Moderate",
    "prompt": "In a hypogynous flower (such as Mustard, China rose, and Brinjal):",
    "options": [
      "Gynoecium occupies the highest position and the ovary is superior",
      "Gynoecium is situated in the center and ovary is half-inferior",
      "Thalamus encloses ovary completely and ovary is inferior",
      "Calyx and corolla are situated above ovary"
    ],
    "correctIndex": 0,
    "solutionSteps": [
      "In hypogynous flowers, the gynoecium occupies the highest central position on the thalamus while other floral whorls (sepals, petals, stamens) are situated below it.",
      "The ovary is described as superior.",
      "Examples: Mustard, China rose, Brinjal."
    ],
    "hinglishMentorNote": "Bade Bhai Mentor Tip: Hypogynous flower me ovary superior hoti hai (Mustard, China rose, Brinjal). Isliye Option (A) bilkul sahi answer hai.",
    "shortcutTrick": "Shortcut / Exam Trick: Hypogynous = Superior Ovary (Mustard, China rose, Brinjal)."
  },
  {
    "id": "rp-neet07-q111",
    "track": "NEET",
    "subject": "Biology",
    "chapterId": "neet-set07-111",
    "chapterName": "Anatomy",
    "ncertRef": "NCERT 2026-27 (Anatomy)",
    "yearTag": "NEET 2021",
    "format": "MCQ",
    "difficulty": "Tough",
    "prompt": "The stomatal guard cells in dicot leaves and in grasses (monocots) are shaped respectively as:",
    "options": [
      "Kidney/bean-shaped (dicots) and Dumb-bell-shaped (grasses)",
      "Dumb-bell-shaped (dicots) and Kidney-shaped (grasses)",
      "Spherical in both",
      "Dumb-bell-shaped in both"
    ],
    "correctIndex": 0,
    "solutionSteps": [
      "In dicotyledonous leaves, guard cells are kidney-shaped or bean-shaped with thickened inner walls.",
      "In grasses (monocots), the guard cells are elongated and dumb-bell-shaped."
    ],
    "hinglishMentorNote": "Bade Bhai Mentor Tip: Dicot me guard cells bean/kidney-shaped hote hain, grasses (monocots) me dumb-bell shaped hote hain. Isliye Option (A) bilkul sahi answer hai.",
    "shortcutTrick": "Shortcut / Exam Trick: Dicots = Bean-shaped; Grasses = Dumb-bell."
  },
  {
    "id": "rp-neet07-q112",
    "track": "NEET",
    "subject": "Biology",
    "chapterId": "neet-set07-112",
    "chapterName": "Anatomy",
    "ncertRef": "NCERT 2026-27 (Anatomy)",
    "yearTag": "NEET 2022",
    "format": "MCQ",
    "difficulty": "Easy",
    "prompt": "The Casparian strips present in the radial and tangential walls of the endodermal cells of dicot roots are composed of a water-impermeable waxy material called:",
    "options": [
      "Suberin",
      "Lignin",
      "Cutin",
      "Pectin"
    ],
    "correctIndex": 0,
    "solutionSteps": [
      "The endodermis is the innermost layer of root cortex.",
      "Its cells have tangential and radial wall deposition of suberin (a water-impermeable waxy substance) in the form of Casparian strips.",
      "This forces water and solutes to move symplastically through the living plasma membrane."
    ],
    "hinglishMentorNote": "Bade Bhai Mentor Tip: Endodermis ki Casparian strips Suberin ki bani hoti hain jo water impermeable hoti hai. Isliye Option (A) bilkul sahi answer hai.",
    "shortcutTrick": "Shortcut / Exam Trick: Casparian strips = Suberin."
  },
  {
    "id": "rp-neet07-q113",
    "track": "NEET",
    "subject": "Biology",
    "chapterId": "neet-set07-113",
    "chapterName": "Photosynthesis",
    "ncertRef": "NCERT 2026-27 (Photosynthesis)",
    "yearTag": "NEET 2020",
    "format": "MCQ",
    "difficulty": "Moderate",
    "prompt": "In the light reaction of oxygenic photosynthesis, the primary electron acceptor that receives electrons directly from the photo-excited reaction center chlorophyll P680 of Photosystem II (PS II) is:",
    "options": [
      "Pheophytin (a chlorophyll molecule lacking Mg2+)",
      "Plastoquinone (PQ)",
      "Plastocyanin (PC)",
      "Ferredoxin (Fd)"
    ],
    "correctIndex": 0,
    "solutionSteps": [
      "When P680 absorbs light energy at 680 nm, its electron is excited to a high energy level.",
      "The primary electron acceptor is pheophytin (a modified chlorophyll molecule without central magnesium ion).",
      "Pheophytin transfers the electron down an electrochemical gradient to plastoquinone A (P_QA), then to plastoquinone B (P_QB), and onto the cytochrome b6f complex."
    ],
    "hinglishMentorNote": "Bade Bhai Mentor Tip: PS II ke P680 se electron sabse pehle Pheophytin receive karta hai, phir Plastoquinone ke paas jata hai. Isliye Option (A) bilkul sahi answer hai.",
    "shortcutTrick": "Shortcut / Exam Trick: PS II primary electron acceptor = Pheophytin."
  },
  {
    "id": "rp-neet07-q114",
    "track": "NEET",
    "subject": "Biology",
    "chapterId": "neet-set07-114",
    "chapterName": "Photosynthesis",
    "ncertRef": "NCERT 2026-27 (Photosynthesis)",
    "yearTag": "NEET 2021",
    "format": "MCQ",
    "difficulty": "Tough",
    "prompt": "In C4 plants (such as Maize and Sugarcane), the primary CO2 acceptor present in the mesophyll cells is:",
    "options": [
      "Phosphoenolpyruvate (PEP, 3-carbon compound)",
      "Ribulose-1,5-bisphosphate (RuBP, 5-carbon compound)",
      "Oxaloacetic acid (OAA, 4-carbon compound)",
      "Phosphoglyceric acid (PGA)"
    ],
    "correctIndex": 0,
    "solutionSteps": [
      "In C4 plants, the primary CO2 fixation occurs in mesophyll cells.",
      "The CO2 acceptor is a 3-carbon molecule phosphoenolpyruvate (PEP), catalyzed by PEP carboxylase (PEPcase) to form the 4-carbon oxaloacetate (OAA).",
      "RuBP and RuBisCO are located in bundle sheath cells."
    ],
    "hinglishMentorNote": "Bade Bhai Mentor Tip: C4 plants ke mesophyll me primary CO2 acceptor PEP (3C) hota hai aur enzyme PEPcase hota hai. Isliye Option (A) bilkul sahi answer hai.",
    "shortcutTrick": "Shortcut / Exam Trick: C4 mesophyll acceptor = PEP (3C)."
  },
  {
    "id": "rp-neet07-q115",
    "track": "NEET",
    "subject": "Biology",
    "chapterId": "neet-set07-115",
    "chapterName": "Respiration",
    "ncertRef": "NCERT 2026-27 (Respiration)",
    "yearTag": "NEET 2022",
    "format": "MCQ",
    "difficulty": "Easy",
    "prompt": "During glycolysis (EMP pathway) occurring in the cytoplasm, what is the NET gain of ATP molecules per molecule of glucose via substrate-level phosphorylation?",
    "options": [
      "2 ATP molecules",
      "4 ATP molecules",
      "8 ATP molecules",
      "36 ATP molecules"
    ],
    "correctIndex": 0,
    "solutionSteps": [
      "Gross production of ATP via substrate-level phosphorylation = 4 ATP (2 in 1,3-BPGA -> 3-PGA, 2 in PEP -> Pyruvate).",
      "ATP consumed in preparatory phase = 2 ATP (Glucose -> G-6-P, F-6-P -> F-1,6-BP).",
      "Net gain = 4 produced - 2 consumed = 2 ATP."
    ],
    "hinglishMentorNote": "Bade Bhai Mentor Tip: Glycolysis me 4 ATP bante hain aur 2 use hote hain: Net gain = 2 ATP. Isliye Option (A) bilkul sahi answer hai.",
    "shortcutTrick": "Shortcut / Exam Trick: Glycolysis net ATP = 4 - 2 = 2 ATP."
  },
  {
    "id": "rp-neet07-q116",
    "track": "NEET",
    "subject": "Biology",
    "chapterId": "neet-set07-116",
    "chapterName": "Respiration",
    "ncertRef": "NCERT 2026-27 (Respiration)",
    "yearTag": "NEET 2020",
    "format": "MCQ",
    "difficulty": "Moderate",
    "prompt": "During the Krebs cycle (TCA cycle) in the mitochondrial matrix, substrate-level phosphorylation (generation of GTP / ATP) occurs directly in which single biochemical step?",
    "options": [
      "Conversion of Succinyl-CoA to Succinic acid",
      "Conversion of Citric acid to Isocitric acid",
      "Conversion of alpha-Ketoglutarate to Succinyl-CoA",
      "Conversion of Malic acid to Oxaloacetic acid"
    ],
    "correctIndex": 0,
    "solutionSteps": [
      "During the conversion of succinyl-CoA (4C) to succinic acid (4C), the high-energy thioester bond is cleaved by succinyl-CoA synthetase (succinate thiokinase).",
      "This energy drives the coupled phosphorylation of GDP to GTP (in animals) or ADP to ATP (in plants).",
      "In a coupled reaction, GTP transfers its terminal phosphate to ADP to synthesize ATP."
    ],
    "hinglishMentorNote": "Bade Bhai Mentor Tip: Krebs cycle me substrate-level phosphorylation sirf ek jagah hoti hai: Succinyl-CoA se Succinic acid banne par. Isliye Option (A) bilkul sahi answer hai.",
    "shortcutTrick": "Shortcut / Exam Trick: Krebs cycle GTP synthesis = Succinyl-CoA -> Succinic acid."
  },
  {
    "id": "rp-neet07-q117",
    "track": "NEET",
    "subject": "Biology",
    "chapterId": "neet-set07-117",
    "chapterName": "Plant Growth",
    "ncertRef": "NCERT 2026-27 (Plant Growth)",
    "yearTag": "NEET 2021",
    "format": "MCQ",
    "difficulty": "Tough",
    "prompt": "Which plant growth regulator promotes bolting (internode elongation just prior to flowering) in rosette plants like beet and cabbage?",
    "options": [
      "Gibberellins (GA3)",
      "Auxins (IAA)",
      "Cytokinins (Zeatin)",
      "Abscisic acid (ABA)"
    ],
    "correctIndex": 0,
    "solutionSteps": [
      "Gibberellins induce rapid internodal elongation in plants with rosette habit (e.g. cabbage, sugar beet) before reproductive phase.",
      "This phenomenon of stem elongation prior to flowering is called bolting."
    ],
    "hinglishMentorNote": "Bade Bhai Mentor Tip: Rosette plants (Cabbage, Beet) me bolting induce karne wala hormone Gibberellin hota hai. Isliye Option (A) bilkul sahi answer hai.",
    "shortcutTrick": "Shortcut / Exam Trick: Bolting = Gibberellin."
  },
  {
    "id": "rp-neet07-q118",
    "track": "NEET",
    "subject": "Biology",
    "chapterId": "neet-set07-118",
    "chapterName": "Plant Growth",
    "ncertRef": "NCERT 2026-27 (Plant Growth)",
    "yearTag": "NEET 2022",
    "format": "MCQ",
    "difficulty": "Easy",
    "prompt": "Ethylene is a simple gaseous phytohormone widely known for which of the following biological effects?",
    "options": [
      "Promoting fruit ripening, respiratory climacteric, and breaking seed dormancy in peanut",
      "Inhibiting abscission and senescence",
      "Promoting apical dominance like auxin",
      "Stimulating stomatal closure during drought"
    ],
    "correctIndex": 0,
    "solutionSteps": [
      "Ethylene promotes horizontal growth of seedlings, swelling of the axis, and apical hook formation in dicot seedlings.",
      "It enhances the respiration rate during fruit ripening (respiratory climacteric).",
      "It breaks seed and bud dormancy and initiates germination in peanut seeds."
    ],
    "hinglishMentorNote": "Bade Bhai Mentor Tip: Ethylene gaseous hormone hai jo fruit ripening aur respiratory climacteric promote karta hai. Isliye Option (A) bilkul sahi answer hai.",
    "shortcutTrick": "Shortcut / Exam Trick: Ethylene = Fruit ripening & Respiratory climacteric."
  },
  {
    "id": "rp-neet07-q119",
    "track": "NEET",
    "subject": "Biology",
    "chapterId": "neet-set07-119",
    "chapterName": "Sexual Reproduction",
    "ncertRef": "NCERT 2026-27 (Sexual Reproduction)",
    "yearTag": "NEET 2020",
    "format": "MCQ",
    "difficulty": "Moderate",
    "prompt": "In the microsporangial wall of an angiosperm anther, the innermost layer that nourishes developing microspores (pollen grains) is the:",
    "options": [
      "Tapetum (cells have dense cytoplasm and often >1 nucleus)",
      "Endothecium",
      "Middle layers",
      "Epidermis"
    ],
    "correctIndex": 0,
    "solutionSteps": [
      "Anther wall consists of 4 layers from outside to inside: Epidermis, Endothecium, Middle layers, and Tapetum.",
      "Tapetum cells nourish developing pollen grains, secrete callase and sporopollenin precursors, have dense cytoplasm, and are generally multinucleate."
    ],
    "hinglishMentorNote": "Bade Bhai Mentor Tip: Anther wall ki sabse andar wali layer Tapetum developing pollen grains ko nourish karti hai. Isliye Option (A) bilkul sahi answer hai.",
    "shortcutTrick": "Shortcut / Exam Trick: Innermost nourishing layer = Tapetum."
  },
  {
    "id": "rp-neet07-q120",
    "track": "NEET",
    "subject": "Biology",
    "chapterId": "neet-set07-120",
    "chapterName": "Sexual Reproduction",
    "ncertRef": "NCERT 2026-27 (Sexual Reproduction)",
    "yearTag": "NEET 2021",
    "format": "MCQ",
    "difficulty": "Tough",
    "prompt": "Pollen grains can be preserved for thousands of years as microfossils because their outer wall layer (exine) is composed of:",
    "options": [
      "Sporopollenin (most resistant biological organic material known)",
      "Cellulose and Pectin",
      "Suberin and Lignin",
      "Chitin"
    ],
    "correctIndex": 0,
    "solutionSteps": [
      "Exine is made of sporopollenin, a highly resistant biopolymer of carotenoids.",
      "It can withstand high temperatures, strong concentrated acids, and strong alkalis.",
      "No enzyme that degrades sporopollenin is so far known."
    ],
    "hinglishMentorNote": "Bade Bhai Mentor Tip: Sporopollenin sabse resistant organic material hai; koi enzyme isko degrade nahi kar sakta. Isliye Option (A) bilkul sahi answer hai.",
    "shortcutTrick": "Shortcut / Exam Trick: Exine resistance = Sporopollenin."
  },
  {
    "id": "rp-neet07-q121",
    "track": "NEET",
    "subject": "Biology",
    "chapterId": "neet-set07-121",
    "chapterName": "Sexual Reproduction",
    "ncertRef": "NCERT 2026-27 (Sexual Reproduction)",
    "yearTag": "NEET 2022",
    "format": "MCQ",
    "difficulty": "Easy",
    "prompt": "Cleistogamous flowers (found in plants like Viola, Oxalis, and Commelina) never open. A major evolutionary advantage of cleistogamy is that:",
    "options": [
      "Assured seed set is produced even in the complete absence of pollinators",
      "It promotes high genetic variation through cross-pollination",
      "It produces large attractive nectar-rich flowers",
      "Pollen grains are carried long distances by wind"
    ],
    "correctIndex": 0,
    "solutionSteps": [
      "Cleistogamous flowers do not open at all; anthers and stigma lie in close proximity.",
      "When anthers dehisce in flower buds, pollen grains fall directly onto the stigma.",
      "This guarantees 100% autogamous self-pollination and assured seed production without dependence on external pollinating agents."
    ],
    "hinglishMentorNote": "Bade Bhai Mentor Tip: Cleistogamous flowers khulte nahi hain, isliye bina pollinator ke bhi 100% seed set milta hai. Isliye Option (A) bilkul sahi answer hai.",
    "shortcutTrick": "Shortcut / Exam Trick: Cleistogamous = Assured seed set without pollinators."
  },
  {
    "id": "rp-neet07-q122",
    "track": "NEET",
    "subject": "Biology",
    "chapterId": "neet-set07-122",
    "chapterName": "Principles of Inheritance",
    "ncertRef": "NCERT 2026-27 (Principles of Inheritance)",
    "yearTag": "NEET 2020",
    "format": "MCQ",
    "difficulty": "Moderate",
    "prompt": "A test cross is performed to determine the genotype of an organism displaying a dominant phenotype. It involves crossing the unknown dominant individual with:",
    "options": [
      "The homozygous recessive parent (e.g. unknown T_ x tt)",
      "The homozygous dominant parent",
      "A heterozygous dominant individual",
      "Any F1 progeny"
    ],
    "correctIndex": 0,
    "solutionSteps": [
      "A test cross crosses an organism showing dominant phenotype (which could be TT or Tt) with a known homozygous recessive parent (tt).",
      "If all progeny show dominant trait, parent is homozygous TT.",
      "If 1:1 dominant to recessive ratio is obtained, parent is heterozygous Tt."
    ],
    "hinglishMentorNote": "Bade Bhai Mentor Tip: Test cross me dominant individual ko homozygous recessive parent (tt) se cross karate hain. Isliye Option (A) bilkul sahi answer hai.",
    "shortcutTrick": "Shortcut / Exam Trick: Test cross = Cross with homozygous recessive parent."
  },
  {
    "id": "rp-neet07-q123",
    "track": "NEET",
    "subject": "Biology",
    "chapterId": "neet-set07-123",
    "chapterName": "Principles of Inheritance",
    "ncertRef": "NCERT 2026-27 (Principles of Inheritance)",
    "yearTag": "NEET 2021",
    "format": "MCQ",
    "difficulty": "Tough",
    "prompt": "In snapdragon (Antirrhinum majus), a cross between red-flowered (RR) and white-flowered (rr) plants produces pink-flowered (Rr) F1 progeny. In the F2 generation, the phenotypic and genotypic ratios are:",
    "options": [
      "Identical: 1 Red : 2 Pink : 1 White (1:2:1)",
      "3 Red : 1 White",
      "9 : 3 : 3 : 1",
      "3 Pink : 1 White"
    ],
    "correctIndex": 0,
    "solutionSteps": [
      "In incomplete dominance, neither allele is completely dominant over the other.",
      "F1 heterozygote Rr produces intermediate pink flowers.",
      "Selfing F1 (Rr x Rr) yields: 1 RR (Red) : 2 Rr (Pink) : 1 rr (White).",
      "Both phenotypic and genotypic ratios are identical: 1:2:1."
    ],
    "hinglishMentorNote": "Bade Bhai Mentor Tip: Incomplete dominance (Snapdragon) me phenotypic aur genotypic ratio dono same hote hain: 1:2:1. Isliye Option (A) bilkul sahi answer hai.",
    "shortcutTrick": "Shortcut / Exam Trick: Incomplete dominance: Phenotypic = Genotypic = 1 : 2 : 1."
  },
  {
    "id": "rp-neet07-q124",
    "track": "NEET",
    "subject": "Biology",
    "chapterId": "neet-set07-124",
    "chapterName": "Molecular Basis",
    "ncertRef": "NCERT 2026-27 (Molecular Basis)",
    "yearTag": "NEET 2022",
    "format": "MCQ",
    "difficulty": "Easy",
    "prompt": "Oswald Avery, Colin MacLeod, and Maclyn McCarty (1944) discovered the biochemical nature of Griffith transforming principle by showing that transformation of Pneumococcus R-strain into S-strain was INHIBITED only by:",
    "options": [
      "Deoxyribonucleases (DNases)",
      "Proteases (protein-digesting enzymes)",
      "Ribonucleases (RNases)",
      "Lipases"
    ],
    "correctIndex": 0,
    "solutionSteps": [
      "Avery, MacLeod, and McCarty purified DNA, RNA, and proteins from heat-killed virulent S-strain Pneumococcus.",
      "Treatment with proteases or RNases did not affect transformation.",
      "Digestion with DNase completely abolished transformation, concluding unequivocally that DNA was the hereditary transforming substance."
    ],
    "hinglishMentorNote": "Bade Bhai Mentor Tip: Transformation ko sirf DNase enzyme ne roka tha, jisse prove hua ki transforming substance DNA hai. Isliye Option (A) bilkul sahi answer hai.",
    "shortcutTrick": "Shortcut / Exam Trick: Transformation inhibited by = DNases."
  },
  {
    "id": "rp-neet07-q125",
    "track": "NEET",
    "subject": "Biology",
    "chapterId": "neet-set07-125",
    "chapterName": "Molecular Basis",
    "ncertRef": "NCERT 2026-27 (Molecular Basis)",
    "yearTag": "NEET 2020",
    "format": "MCQ",
    "difficulty": "Moderate",
    "prompt": "In their historic 1952 experiment proving that DNA is the genetic material, Hershey and Chase labeled bacteriophage DNA and protein coat respectively with radioactive isotopes:",
    "options": [
      "^32P (Phosphorus-32) for DNA and ^35S (Sulfur-35) for protein",
      "^35S for DNA and ^32P for protein",
      "^14C for DNA and ^15N for protein",
      "^3H for DNA and ^14C for protein"
    ],
    "correctIndex": 0,
    "solutionSteps": [
      "DNA contains phosphorus but no sulfur, so bacteriophage DNA was labeled with radioactive ^32P.",
      "Proteins contain sulfur (methionine, cysteine) but no phosphorus, so viral capsid was labeled with radioactive ^35S.",
      "Only ^32P entered bacterial cells and was recovered in progeny phages, proving DNA is genetic material."
    ],
    "hinglishMentorNote": "Bade Bhai Mentor Tip: Hershey & Chase ne DNA ko 32P se aur Protein coat ko 35S se label kiya tha. Isliye Option (A) bilkul sahi answer hai.",
    "shortcutTrick": "Shortcut / Exam Trick: DNA = 32P; Protein = 35S."
  },
  {
    "id": "rp-neet07-q126",
    "track": "NEET",
    "subject": "Biology",
    "chapterId": "neet-set07-126",
    "chapterName": "Molecular Basis",
    "ncertRef": "NCERT 2026-27 (Molecular Basis)",
    "yearTag": "NEET 2021",
    "format": "MCQ",
    "difficulty": "Tough",
    "prompt": "The Central Dogma of molecular biology, stating that genetic information flows unidirectionally from DNA -> RNA -> Protein, was proposed by:",
    "options": [
      "Francis Crick",
      "James Watson",
      "Marshall Nirenberg",
      "Har Gobind Khorana"
    ],
    "correctIndex": 0,
    "solutionSteps": [
      "Francis Crick proposed the Central Dogma in 1958.",
      "It states that genetic information flows from DNA (replication) to mRNA via transcription, and from mRNA to polypeptide protein via translation."
    ],
    "hinglishMentorNote": "Bade Bhai Mentor Tip: Central Dogma Francis Crick ne propose kiya tha (DNA -> RNA -> Protein). Isliye Option (A) bilkul sahi answer hai.",
    "shortcutTrick": "Shortcut / Exam Trick: Central Dogma = Francis Crick."
  },
  {
    "id": "rp-neet07-q127",
    "track": "NEET",
    "subject": "Biology",
    "chapterId": "neet-set07-127",
    "chapterName": "Molecular Basis",
    "ncertRef": "NCERT 2026-27 (Molecular Basis)",
    "yearTag": "NEET 2022",
    "format": "MCQ",
    "difficulty": "Easy",
    "prompt": "In the genetic code, the codon AUG exhibits dual biological functions because it:",
    "options": [
      "Codes for the amino acid methionine AND acts as the translation initiation codon",
      "Codes for valine and acts as stop codon",
      "Codes for formylmethionine only in eukaryotes",
      "Acts as a stop codon in mitochondrial DNA"
    ],
    "correctIndex": 0,
    "solutionSteps": [
      "AUG has two distinct roles during protein biosynthesis:",
      "1. It acts as the initiation codon where translation begins.",
      "2. It codes for the sulfur-containing amino acid methionine (formylmethionine in prokaryotes)."
    ],
    "hinglishMentorNote": "Bade Bhai Mentor Tip: AUG codon dual function karta hai: Methionine code karta hai aur Initiation codon ka kaam karta hai. Isliye Option (A) bilkul sahi answer hai.",
    "shortcutTrick": "Shortcut / Exam Trick: AUG = Codes for Methionine + Initiator codon."
  },
  {
    "id": "rp-neet07-q128",
    "track": "NEET",
    "subject": "Biology",
    "chapterId": "neet-set07-128",
    "chapterName": "Biotechnology",
    "ncertRef": "NCERT 2026-27 (Biotechnology)",
    "yearTag": "NEET 2020",
    "format": "MCQ",
    "difficulty": "Moderate",
    "prompt": "Restriction endonucleases recognize specific palindromic recognition sequences in DNA and make staggered cuts producing single-stranded overhangs called:",
    "options": [
      "Sticky ends (cohesive ends)",
      "Blunt ends",
      "Non-homologous ends",
      "Okazaki ends"
    ],
    "correctIndex": 0,
    "solutionSteps": [
      "Restriction enzymes cut the two strands of DNA double helix a little away from the center of palindromic sites between the same two bases.",
      "This leaves single-stranded overhanging portions at the ends called sticky ends.",
      "Sticky ends form hydrogen bonds with their complementary cut counterparts, facilitating action of DNA ligase."
    ],
    "hinglishMentorNote": "Bade Bhai Mentor Tip: Restriction enzymes palindromic sites par staggered cuts lagate hain jisse Sticky ends bante hain. Isliye Option (A) bilkul sahi answer hai.",
    "shortcutTrick": "Shortcut / Exam Trick: Staggered cuts = Sticky ends."
  },
  {
    "id": "rp-neet07-q129",
    "track": "NEET",
    "subject": "Biology",
    "chapterId": "neet-set07-129",
    "chapterName": "Biotechnology",
    "ncertRef": "NCERT 2026-27 (Biotechnology)",
    "yearTag": "NEET 2021",
    "format": "MCQ",
    "difficulty": "Tough",
    "prompt": "In agarose gel electrophoresis, negatively charged DNA fragments migrate towards the anode and separate strictly according to their:",
    "options": [
      "Size (smaller fragments travel faster and farther through the gel matrix)",
      "Charge density only",
      "Base composition (GC content)",
      "Shape of the sugar ring"
    ],
    "correctIndex": 0,
    "solutionSteps": [
      "DNA molecules carry uniform negative charge along their phosphate backbone, giving them a constant charge-to-mass ratio.",
      "The agarose gel acts as a molecular sieve.",
      "Smaller DNA fragments navigate through the pores faster and migrate farther toward the positive anode (+), separating according to size."
    ],
    "hinglishMentorNote": "Bade Bhai Mentor Tip: Agarose gel electrophoresis me DNA size ke basis par separate hota hai: chota fragment aage bhagta hai. Isliye Option (A) bilkul sahi answer hai.",
    "shortcutTrick": "Shortcut / Exam Trick: Gel electrophoresis = Separation based on Size."
  },
  {
    "id": "rp-neet07-q130",
    "track": "NEET",
    "subject": "Biology",
    "chapterId": "neet-set07-130",
    "chapterName": "Biotechnology",
    "ncertRef": "NCERT 2026-27 (Biotechnology)",
    "yearTag": "NEET 2022",
    "format": "MCQ",
    "difficulty": "Easy",
    "prompt": "The insecticidal crystal protein produced by Bacillus thuringiensis (Bt toxin) does not harm the bacterium itself because it exists as an inactive protoxin. It becomes activated in the insect body due to:",
    "options": [
      "Alkaline pH of the insect midgut which solubilizes the toxic crystals",
      "Acidic pH of insect crop",
      "Digestive enzymes of saliva",
      "Mechanical grinding in gizzard"
    ],
    "correctIndex": 0,
    "solutionSteps": [
      "Bt toxin protein exists as inactive crystal protoxin in the bacterium.",
      "When an insect ingests it, the alkaline pH of the insect midgut solubilizes the crystals, converting protoxin into active toxin.",
      "The activated toxin binds to surface of midgut epithelial cells, creating pores, causing cell swelling and lysis, killing the insect."
    ],
    "hinglishMentorNote": "Bade Bhai Mentor Tip: Bt toxin insect ke midgut ke alkaline pH me solubilize hokar active form me badalta hai. Isliye Option (A) bilkul sahi answer hai.",
    "shortcutTrick": "Shortcut / Exam Trick: Bt toxin activation = Alkaline pH of insect midgut."
  },
  {
    "id": "rp-neet07-q131",
    "track": "NEET",
    "subject": "Biology",
    "chapterId": "neet-set07-131",
    "chapterName": "Biotechnology",
    "ncertRef": "NCERT 2026-27 (Biotechnology)",
    "yearTag": "NEET 2020",
    "format": "MCQ",
    "difficulty": "Moderate",
    "prompt": "RNA interference (RNAi) used to engineer nematode-resistant tobacco plants against Meloidogyne incognita works by:",
    "options": [
      "Silencing of specific mRNA due to complementary double-stranded RNA (dsRNA)",
      "Inhibiting nuclear transcription completely",
      "Mutating the nematode genomic DNA",
      "Producing toxic chemical alkaloids in root cells"
    ],
    "correctIndex": 0,
    "solutionSteps": [
      "RNAi is a cellular defense mechanism in all eukaryotes.",
      "Using Agrobacterium vectors, nematode-specific genes were introduced into tobacco plant producing both sense and antisense RNA.",
      "These two complementary RNAs form double-stranded RNA (dsRNA) that initiates RNAi, binding and silencing specific nematode mRNA, preventing its survival."
    ],
    "hinglishMentorNote": "Bade Bhai Mentor Tip: RNAi technique me complementary dsRNA specific mRNA ko silence kar deta hai. Isliye Option (A) bilkul sahi answer hai.",
    "shortcutTrick": "Shortcut / Exam Trick: RNAi = Silencing of target mRNA by dsRNA."
  },
  {
    "id": "rp-neet07-q132",
    "track": "NEET",
    "subject": "Biology",
    "chapterId": "neet-set07-132",
    "chapterName": "Ecology",
    "ncertRef": "NCERT 2026-27 (Ecology)",
    "yearTag": "NEET 2021",
    "format": "MCQ",
    "difficulty": "Tough",
    "prompt": "Brood parasitism in birds, where a parasitic bird lays its eggs in the nest of another host bird and lets the host incubate them, is exemplified in nature by:",
    "options": [
      "Cuckoo (Asian Koel) laying eggs in the nest of a Crow",
      "Cattle egret and grazing cattle",
      "Sea anemone and clown fish",
      "Barnacles and whale"
    ],
    "correctIndex": 0,
    "solutionSteps": [
      "In brood parasitism, the parasitic bird (Asian koel) lays eggs in the nest of its host (crow).",
      "During the course of evolution, eggs of the parasite have evolved to resemble the host eggs in size and color to reduce the chances of detection and ejection by host."
    ],
    "hinglishMentorNote": "Bade Bhai Mentor Tip: Brood parasitism ka classic example Koel ka Crow ke nest me ande dena hai. Isliye Option (A) bilkul sahi answer hai.",
    "shortcutTrick": "Shortcut / Exam Trick: Brood parasitism = Koel and Crow."
  },
  {
    "id": "rp-neet07-q133",
    "track": "NEET",
    "subject": "Biology",
    "chapterId": "neet-set07-133",
    "chapterName": "Ecology",
    "ncertRef": "NCERT 2026-27 (Ecology)",
    "yearTag": "NEET 2022",
    "format": "MCQ",
    "difficulty": "Easy",
    "prompt": "What percentage of all animal species and nearly all plants are conformers (unable to maintain a constant internal body temperature and osmolarity)?",
    "options": [
      "99%",
      "50%",
      "75%",
      "25%"
    ],
    "correctIndex": 0,
    "solutionSteps": [
      "An overwhelming majority (around 99%) of animals and nearly all plants cannot maintain homeostatic constant internal environment.",
      "Their body temperature and osmotic concentration change with surrounding environmental conditions; they are osmoconformers and thermoconformers."
    ],
    "hinglishMentorNote": "Bade Bhai Mentor Tip: Lagbhag 99% animals aur nearly all plants Conformers hote hain jo internal homeostasis maintain nahi kar sakte. Isliye Option (A) bilkul sahi answer hai.",
    "shortcutTrick": "Shortcut / Exam Trick: Conformers = 99% of animals."
  },
  {
    "id": "rp-neet07-q134",
    "track": "NEET",
    "subject": "Biology",
    "chapterId": "neet-set07-134",
    "chapterName": "Ecology",
    "ncertRef": "NCERT 2026-27 (Ecology)",
    "yearTag": "NEET 2023",
    "format": "MCQ",
    "difficulty": "Moderate",
    "prompt": "The pyramid of biomass in a sea (marine / aquatic ecosystem) is generally inverted because:",
    "options": [
      "The biomass of primary producers (phytoplankton) is far less than that of primary and secondary consumers (zooplankton and fish)",
      "Fish have very low reproductive rates",
      "Phytoplankton live for decades",
      "Energy flow in sea is two-directional"
    ],
    "correctIndex": 0,
    "solutionSteps": [
      "In marine ecosystems, phytoplankton have microscopic size and very short lifespans despite high turnover rates.",
      "At any given moment, the standing crop biomass of phytoplankton is much smaller than the biomass of fishes and zooplankton supported by them.",
      "Hence, the pyramid of biomass in oceans is typically inverted."
    ],
    "hinglishMentorNote": "Bade Bhai Mentor Tip: Sea me biomass ka pyramid inverted hota hai kyunki phytoplankton ka standing biomass fishes se kam hota hai. Isliye Option (A) bilkul sahi answer hai.",
    "shortcutTrick": "Shortcut / Exam Trick: Pyramid of biomass in sea = Inverted."
  },
  {
    "id": "rp-neet07-q135",
    "track": "NEET",
    "subject": "Biology",
    "chapterId": "neet-set07-135",
    "chapterName": "Biodiversity",
    "ncertRef": "NCERT 2026-27 (Biodiversity)",
    "yearTag": "NEET 2020",
    "format": "MCQ",
    "difficulty": "Tough",
    "prompt": "The phrase \"The Evil Quartet\" refers to the four major causes accelerating species extinction and biodiversity loss. Which of the following is considered the MOST IMPORTANT of the four?",
    "options": [
      "Habitat loss and fragmentation",
      "Alien species invasions",
      "Over-exploitation",
      "Co-extinctions"
    ],
    "correctIndex": 0,
    "solutionSteps": [
      "The Evil Quartet includes: (1) Habitat loss and fragmentation, (2) Over-exploitation, (3) Alien species invasions, and (4) Co-extinctions.",
      "Among these, habitat loss and fragmentation is universally recognized as the single most devastating cause driving animals and plants to extinction (e.g. tropical rainforest destruction)."
    ],
    "hinglishMentorNote": "Bade Bhai Mentor Tip: Evil Quartet ka sabse main reason Habitat Loss and Fragmentation hai. Isliye Option (A) bilkul sahi answer hai.",
    "shortcutTrick": "Shortcut / Exam Trick: The Evil Quartet most important = Habitat loss & fragmentation."
  },
  {
    "id": "rp-neet07-q136",
    "track": "NEET",
    "subject": "Biology",
    "chapterId": "neet-set07-136",
    "chapterName": "Cell",
    "ncertRef": "NCERT 2026-27 (Cell)",
    "yearTag": "NEET 2021",
    "format": "MCQ",
    "difficulty": "Easy",
    "prompt": "The centriole inside a centrosome exhibits which microtubule structural organization?",
    "options": [
      "9 + 0 arrangement of peripheral triplet microtubules surrounding a central protein hub",
      "9 + 2 arrangement of doublet microtubules",
      "9 + 1 singlet arrangement",
      "Directly bundled microfilaments"
    ],
    "correctIndex": 0,
    "solutionSteps": [
      "Centrioles have a cartwheel-like organization.",
      "The periphery consists of 9 evenly spaced triplet fibrils of tubulin protein (9 + 0 pattern), with no central microtubules.",
      "The central part is a proteinaceous hub connected to peripheral triplets by radial spokes.",
      "(Cilia and flagella have 9 + 2 arrangement)."
    ],
    "hinglishMentorNote": "Bade Bhai Mentor Tip: Centriole me 9 + 0 cartwheel arrangement hota hai (cilia/flagella me 9 + 2 hota hai). Isliye Option (A) bilkul sahi answer hai.",
    "shortcutTrick": "Shortcut / Exam Trick: Centriole = 9 + 0; Cilia/Flagella = 9 + 2."
  },
  {
    "id": "rp-neet07-q137",
    "track": "NEET",
    "subject": "Biology",
    "chapterId": "neet-set07-137",
    "chapterName": "Cell",
    "ncertRef": "NCERT 2026-27 (Cell)",
    "yearTag": "NEET 2022",
    "format": "MCQ",
    "difficulty": "Moderate",
    "prompt": "Photorespiration (C2 cycle) in C3 green plants involves the coordinated biochemical interaction of which three cellular organelles in sequence?",
    "options": [
      "Chloroplast, Peroxisome, and Mitochondria",
      "Chloroplast, Golgi apparatus, and Ribosome",
      "Mitochondria, Endoplasmic reticulum, and Vacuole",
      "Chloroplast, Nucleus, and Lysosome"
    ],
    "correctIndex": 0,
    "solutionSteps": [
      "Photorespiration requires the cooperative operation of three organelles: Chloroplast -> Peroxisome -> Mitochondria.",
      "Glycolate formed in chloroplast moves to peroxisome where it is oxidized to glyoxylate and transaminated to glycine.",
      "Glycine moves to mitochondria to form serine and release CO2."
    ],
    "hinglishMentorNote": "Bade Bhai Mentor Tip: Photorespiration me Chloroplast, Peroxisome aur Mitochondria (CPM) teeno organelles involve hote hain. Isliye Option (A) bilkul sahi answer hai.",
    "shortcutTrick": "Shortcut / Exam Trick: Photorespiration trio = Chloroplast, Peroxisome, Mitochondria (CPM)."
  },
  {
    "id": "rp-neet07-q138",
    "track": "NEET",
    "subject": "Biology",
    "chapterId": "neet-set07-138",
    "chapterName": "Anatomy",
    "ncertRef": "NCERT 2026-27 (Anatomy)",
    "yearTag": "NEET 2020",
    "format": "MCQ",
    "difficulty": "Tough",
    "prompt": "In an old woody dicot tree trunk, heartwood (duramen) differs from sapwood (alburnum) because heartwood:",
    "options": [
      "Comprises dead, lignified elements packed with tannins and resins and does NOT conduct water, giving mechanical support",
      "Actively conducts water and sap",
      "Is light in color and peripheral",
      "Lacks tyloses in vessels"
    ],
    "correctIndex": 0,
    "solutionSteps": [
      "Heartwood is the central, older secondary xylem.",
      "It is dark, hard, durable, and non-functional for water transport due to lumen occlusion by tyloses and deposition of tannins, resins, and aromatic oils.",
      "Sapwood is the lighter outer secondary xylem that actively conducts water and minerals."
    ],
    "hinglishMentorNote": "Bade Bhai Mentor Tip: Heartwood dead hoti hai aur water conduct nahi karti (sirf support deti hai); Sapwood water conduct karti hai. Isliye Option (A) bilkul sahi answer hai.",
    "shortcutTrick": "Shortcut / Exam Trick: Heartwood = Non-conducting mechanical support; Sapwood = Water conduction."
  },
  {
    "id": "rp-neet07-q139",
    "track": "NEET",
    "subject": "Biology",
    "chapterId": "neet-set07-139",
    "chapterName": "Photosynthesis",
    "ncertRef": "NCERT 2026-27 (Photosynthesis)",
    "yearTag": "NEET 2021",
    "format": "MCQ",
    "difficulty": "Easy",
    "prompt": "When the RuBisCO enzyme in C3 plants binds oxygen instead of CO2 in high light intensity, the primary products formed from one molecule of RuBP (5C) are:",
    "options": [
      "One molecule of 3-PGA (3C) and one molecule of 2-phosphoglycolate (2C)",
      "Two molecules of 3-PGA (3C)",
      "One molecule of oxaloacetate (4C)",
      "One molecule of glucose"
    ],
    "correctIndex": 0,
    "solutionSteps": [
      "In the oxygenase activity of RuBisCO: RuBP (5C) + O2 -(RuBisCO)-> 1 molecule of 3-phosphoglyceric acid (3C) + 1 molecule of 2-phosphoglycolate (2C).",
      "Phosphoglycolate is dephosphorylated to glycolate, entering the wasteful photorespiratory C2 pathway."
    ],
    "hinglishMentorNote": "Bade Bhai Mentor Tip: Photorespiration me RuBP + O2 se ek 3-PGA (3C) aur ek 2-Phosphoglycolate (2C) banta hai. Isliye Option (A) bilkul sahi answer hai.",
    "shortcutTrick": "Shortcut / Exam Trick: RuBisCO oxygenase = 1 PGA (3C) + 1 Phosphoglycolate (2C)."
  },
  {
    "id": "rp-neet07-q140",
    "track": "NEET",
    "subject": "Biology",
    "chapterId": "neet-set07-140",
    "chapterName": "Respiration",
    "ncertRef": "NCERT 2026-27 (Respiration)",
    "yearTag": "NEET 2022",
    "format": "MCQ",
    "difficulty": "Moderate",
    "prompt": "Complex V (ATP synthase) of the inner mitochondrial membrane consists of two functional parts: F0 and F1. The correct description of their roles is:",
    "options": [
      "F0 is an integral membrane protein channel facilitating proton diffusion; F1 is a peripheral catalytic complex that synthesizes ATP",
      "F0 synthesizes ATP while F1 acts as proton channel",
      "Both F0 and F1 are inside the mitochondrial matrix",
      "F0 transfers electrons to oxygen"
    ],
    "correctIndex": 0,
    "solutionSteps": [
      "Complex V is ATP synthase.",
      "The F0 headpiece is embedded in the inner mitochondrial membrane and forms a transmembrane channel through which protons cross down the electrochemical proton gradient.",
      "The F1 headpiece protrudes into the mitochondrial matrix and undergoes conformational rotational changes to catalyze phosphorylation of ADP and Pi into ATP."
    ],
    "hinglishMentorNote": "Bade Bhai Mentor Tip: F0 proton channel hota hai jo membrane ke andar hota hai, aur F1 catalytic head matrix me protrude karta hai jo ATP banata hai. Isliye Option (A) bilkul sahi answer hai.",
    "shortcutTrick": "Shortcut / Exam Trick: F0 = Transmembrane proton channel; F1 = Catalytic ATP synthesis head."
  },
  {
    "id": "rp-neet07-q141",
    "track": "NEET",
    "subject": "Biology",
    "chapterId": "neet-set07-141",
    "chapterName": "Plant Growth",
    "ncertRef": "NCERT 2026-27 (Plant Growth)",
    "yearTag": "NEET 2020",
    "format": "MCQ",
    "difficulty": "Tough",
    "prompt": "Abscisic acid (ABA) is referred to as the universal plant \"stress hormone\" because it:",
    "options": [
      "Stimulates rapid closure of stomata in leaves during severe water drought stress",
      "Promotes stem elongation during floods",
      "Breaks seed dormancy",
      "Stimulates cell division in apical meristems"
    ],
    "correctIndex": 0,
    "solutionSteps": [
      "During water deficit, roots synthesize ABA and transport it through xylem to guard cells.",
      "ABA triggers efflux of potassium (K^+) and malate ions from guard cells, causing loss of turgor and rapid stomatal closure, preventing transpirational water loss."
    ],
    "hinglishMentorNote": "Bade Bhai Mentor Tip: ABA ko stress hormone kehte hain kyunki drought ke time stomata ko close kar deta hai. Isliye Option (A) bilkul sahi answer hai.",
    "shortcutTrick": "Shortcut / Exam Trick: Stress hormone ABA = Stomatal closure during drought."
  },
  {
    "id": "rp-neet07-q142",
    "track": "NEET",
    "subject": "Biology",
    "chapterId": "neet-set07-142",
    "chapterName": "Sexual Reproduction",
    "ncertRef": "NCERT 2026-27 (Sexual Reproduction)",
    "yearTag": "NEET 2021",
    "format": "MCQ",
    "difficulty": "Easy",
    "prompt": "Polyembryony (the occurrence of more than one embryo in a single seed), frequently observed in Citrus and Mango, arises when:",
    "options": [
      "Maternal diploid nucellar cells surrounding embryo sac divide and protrude into embryo sac developing into embryos",
      "Multiple pollen tubes fertilize one egg",
      "Zygote splits into multiple blastomeres",
      "Synergids develop into endosperm"
    ],
    "correctIndex": 0,
    "solutionSteps": [
      "In many Citrus and Mango varieties, diploid nucellar cells surrounding the embryo sac start dividing, protrude into the embryo sac, and develop into fully formed apomictic diploid embryos.",
      "Thus each ovule contains several embryos (polyembryony)."
    ],
    "hinglishMentorNote": "Bade Bhai Mentor Tip: Citrus aur Mango me nucellar cells divide hokar multiple embryos banate hain (Nucellar polyembryony). Isliye Option (A) bilkul sahi answer hai.",
    "shortcutTrick": "Shortcut / Exam Trick: Polyembryony in Citrus = Nucellar cells develop into embryos."
  },
  {
    "id": "rp-neet07-q143",
    "track": "NEET",
    "subject": "Biology",
    "chapterId": "neet-set07-143",
    "chapterName": "Principles of Inheritance",
    "ncertRef": "NCERT 2026-27 (Principles of Inheritance)",
    "yearTag": "NEET 2022",
    "format": "MCQ",
    "difficulty": "Moderate",
    "prompt": "Haemophilia and Red-green colour blindness in humans are classic examples of sex-linked genetic disorders that show:",
    "options": [
      "X-linked recessive inheritance displaying criss-cross transmission from grandfather to grandson via carrier daughter",
      "X-linked dominant inheritance",
      "Y-linked holandric inheritance",
      "Autosomal recessive inheritance"
    ],
    "correctIndex": 0,
    "solutionSteps": [
      "Haemophilia and red-green colour blindness genes are located on the differential region of the X-chromosome and are recessive.",
      "Affected males pass the defective X-chromosome to their daughters (who become phenotypically normal carriers), who in turn transmit it to 50% of their sons (grandsons of original male), called criss-cross inheritance."
    ],
    "hinglishMentorNote": "Bade Bhai Mentor Tip: Haemophilia aur Color blindness X-linked recessive disorders hain jo criss-cross inheritance show karte hain. Isliye Option (A) bilkul sahi answer hai.",
    "shortcutTrick": "Shortcut / Exam Trick: Haemophilia & Color blindness = X-linked recessive (Criss-cross)."
  },
  {
    "id": "rp-neet07-q144",
    "track": "NEET",
    "subject": "Biology",
    "chapterId": "neet-set07-144",
    "chapterName": "Molecular Basis",
    "ncertRef": "NCERT 2026-27 (Molecular Basis)",
    "yearTag": "NEET 2020",
    "format": "MCQ",
    "difficulty": "Tough",
    "prompt": "In eukaryotic gene expression, the post-transcriptional processing step in which non-coding intervening sequences (introns) are removed and coding expressed sequences (exons) are joined together is called:",
    "options": [
      "Splicing (mediated by spliceosomes composed of snRNPs)",
      "Capping with methyl guanosine triphosphate",
      "Tailing with poly-A polymerase",
      "Translation elongation"
    ],
    "correctIndex": 0,
    "solutionSteps": [
      "Primary transcript (hnRNA / pre-mRNA) contains both coding exons and non-coding introns.",
      "Splicing removes introns and joins exons in a specific defined order.",
      "The process is catalyzed by spliceosomes, large complexes of small nuclear ribonucleoproteins (snRNPs / snurps) and proteins."
    ],
    "hinglishMentorNote": "Bade Bhai Mentor Tip: Pre-mRNA me se introns ko remove karke exons ko jodne ka process Splicing kehlata hai (snRNPs). Isliye Option (A) bilkul sahi answer hai.",
    "shortcutTrick": "Shortcut / Exam Trick: Introns removal & Exons joining = Splicing."
  },
  {
    "id": "rp-neet07-q145",
    "track": "NEET",
    "subject": "Biology",
    "chapterId": "neet-set07-145",
    "chapterName": "Molecular Basis",
    "ncertRef": "NCERT 2026-27 (Molecular Basis)",
    "yearTag": "NEET 2021",
    "format": "MCQ",
    "difficulty": "Easy",
    "prompt": "Meselson and Stahl (1958) demonstrated the semi-conservative replication of DNA in Escherichia coli using heavy nitrogen isotope ^15N and separation by:",
    "options": [
      "Cesium chloride (CsCl) density gradient equilibrium centrifugation",
      "Agarose gel electrophoresis",
      "Paper chromatography",
      "SDS-PAGE gel electrophoresis"
    ],
    "correctIndex": 0,
    "solutionSteps": [
      "E. coli was grown in ^15NH4Cl medium for several generations to label DNA with heavy ^15N.",
      "Cells were transferred to normal ^14NH4Cl medium.",
      "DNA extracted at 20 min (Generation 1) showed an intermediate hybrid density band in CsCl gradient, proving semi-conservative replication."
    ],
    "hinglishMentorNote": "Bade Bhai Mentor Tip: Meselson aur Stahl ne heavy isotope 15N aur CsCl density gradient centrifugation use kiya tha. Isliye Option (A) bilkul sahi answer hai.",
    "shortcutTrick": "Shortcut / Exam Trick: Meselson & Stahl = 15N + CsCl density gradient."
  },
  {
    "id": "rp-neet07-q146",
    "track": "NEET",
    "subject": "Biology",
    "chapterId": "neet-set07-146",
    "chapterName": "Biotechnology",
    "ncertRef": "NCERT 2026-27 (Biotechnology)",
    "yearTag": "NEET 2022",
    "format": "MCQ",
    "difficulty": "Moderate",
    "prompt": "DNA fragments separated on an agarose gel can be visualized under UV light only after staining the gel with:",
    "options": [
      "Ethidium bromide (EtBr), appearing as bright orange bands",
      "Methylene blue, appearing as green bands",
      "Acetocarmine, appearing as red bands",
      "Safranin, appearing as pink bands"
    ],
    "correctIndex": 0,
    "solutionSteps": [
      "Pure DNA fragments are colorless and cannot be seen directly under visible light.",
      "Ethidium bromide (EtBr) intercalates between stacked base pairs of DNA double helix.",
      "Upon irradiation with ultraviolet (UV) light, EtBr fluoresces brilliantly, revealing DNA as bright orange bands."
    ],
    "hinglishMentorNote": "Bade Bhai Mentor Tip: Agarose gel me DNA dekhne ke liye Ethidium bromide (EtBr) aur UV light use hoti hai (Bright Orange bands). Isliye Option (A) bilkul sahi answer hai.",
    "shortcutTrick": "Shortcut / Exam Trick: DNA staining = Ethidium bromide (EtBr) + UV = Bright Orange bands."
  },
  {
    "id": "rp-neet07-q147",
    "track": "NEET",
    "subject": "Biology",
    "chapterId": "neet-set07-147",
    "chapterName": "Biotechnology",
    "ncertRef": "NCERT 2026-27 (Biotechnology)",
    "yearTag": "NEET 2020",
    "format": "MCQ",
    "difficulty": "Tough",
    "prompt": "The primary advantage of a stirred-tank bioreactor over a simple shake flask for large-scale culturing of microorganisms is that it provides:",
    "options": [
      "Optimal continuous availability of dissolved oxygen, uniform mixing, temperature, and pH control throughout the vessel",
      "Anaerobic conditions at all times",
      "Production of only single-cell proteins",
      "Manual agitation without foam control"
    ],
    "correctIndex": 0,
    "solutionSteps": [
      "A stirred-tank bioreactor has an agitator impeller system that ensures uniform mixing and keeps microbial cells in suspension.",
      "An oxygen delivery sparger continuously bubbles sterile air, maintaining high dissolved oxygen levels.",
      "It includes automated temperature, pH, and foam control systems for high-yield product synthesis."
    ],
    "hinglishMentorNote": "Bade Bhai Mentor Tip: Stirred tank bioreactor continuous oxygen availability, uniform mixing aur temperature/pH control deta hai. Isliye Option (A) bilkul sahi answer hai.",
    "shortcutTrick": "Shortcut / Exam Trick: Bioreactor = Continuous oxygen + uniform mixing & control."
  },
  {
    "id": "rp-neet07-q148",
    "track": "NEET",
    "subject": "Biology",
    "chapterId": "neet-set07-148",
    "chapterName": "Ecology",
    "ncertRef": "NCERT 2026-27 (Ecology)",
    "yearTag": "NEET 2021",
    "format": "MCQ",
    "difficulty": "Easy",
    "prompt": "During primary xerarch ecological succession on bare rock, the pioneer species that colonize first are:",
    "options": [
      "Crustose lichens (secreting organic acids to weather rock into soil)",
      "Mosses (e.g. Sphagnum)",
      "Annual herbs and grasses",
      "Perennial shrubs"
    ],
    "correctIndex": 0,
    "solutionSteps": [
      "In xerarch succession on bare rock, the pioneer species are crustose lichens (e.g. Rhizocarpon).",
      "Lichens secrete carbonic and lichen acids that chemically weather rocks into fine soil particles.",
      "Decaying lichen organic matter mixes with weathered rock dust, allowing foliose lichens and mosses to colonize next."
    ],
    "hinglishMentorNote": "Bade Bhai Mentor Tip: Bare rocks par xerarch succession ke pioneer species Crustose Lichens hote hain jo acid secrete karke rock weather karte hain. Isliye Option (A) bilkul sahi answer hai.",
    "shortcutTrick": "Shortcut / Exam Trick: Pioneer on bare rock = Crustose lichens."
  },
  {
    "id": "rp-neet07-q149",
    "track": "NEET",
    "subject": "Biology",
    "chapterId": "neet-set07-149",
    "chapterName": "Ecology",
    "ncertRef": "NCERT 2026-27 (Ecology)",
    "yearTag": "NEET 2022",
    "format": "MCQ",
    "difficulty": "Moderate",
    "prompt": "What percentage of the total global carbon is dissolved in the oceans, constituting the largest global reservoir of carbon?",
    "options": [
      "71% of total global carbon",
      "49%",
      "21%",
      "1%"
    ],
    "correctIndex": 0,
    "solutionSteps": [
      "According to global carbon budget estimations, approximately 71% of total global carbon is found dissolved in the oceans.",
      "The oceanic reservoir regulates the amount of carbon dioxide in the atmosphere (atmosphere contains only about 1% of total global carbon)."
    ],
    "hinglishMentorNote": "Bade Bhai Mentor Tip: Global carbon ka lagbhag 71% oceans me dissolved rehta hai jo sabse bada reservoir hai. Isliye Option (A) bilkul sahi answer hai.",
    "shortcutTrick": "Shortcut / Exam Trick: Oceanic carbon reservoir = 71% of global carbon."
  },
  {
    "id": "rp-neet07-q150",
    "track": "NEET",
    "subject": "Biology",
    "chapterId": "neet-set07-150",
    "chapterName": "Biodiversity",
    "ncertRef": "NCERT 2026-27 (Biodiversity)",
    "yearTag": "NEET 2023",
    "format": "MCQ",
    "difficulty": "Tough",
    "prompt": "Which of the following is an EX-SITU (off-site) biodiversity conservation strategy?",
    "options": [
      "Botanical gardens, Zoological parks, and Cryopreservation gene banks",
      "Biosphere reserves",
      "National parks",
      "Sacred groves and Wildlife sanctuaries"
    ],
    "correctIndex": 0,
    "solutionSteps": [
      "In-situ (on-site) conservation protects endangered species in their natural habitats (National Parks, Wildlife Sanctuaries, Biosphere Reserves, Sacred Groves).",
      "Ex-situ (off-site) conservation removes threatened plants and animals from their natural homes and places them in special human-managed care: Zoological parks, Botanical gardens, Wildlife safari parks, and Cryopreservation seed/gamete banks."
    ],
    "hinglishMentorNote": "Bade Bhai Mentor Tip: Botanical garden, Zoo aur Cryopreservation Ex-situ conservation hote hain (National parks aur Sanctuaries In-situ hain). Isliye Option (A) bilkul sahi answer hai.",
    "shortcutTrick": "Shortcut / Exam Trick: Ex-situ = Botanical gardens, Zoos, Cryopreservation."
  },
  {
    "id": "rp-neet07-q151",
    "track": "NEET",
    "subject": "Biology",
    "chapterId": "neet-set07-151",
    "chapterName": "Animal Kingdom",
    "ncertRef": "NCERT 2026-27 (Animal Kingdom)",
    "yearTag": "NEET 2020",
    "format": "MCQ",
    "difficulty": "Easy",
    "prompt": "A unique water vascular system (ambulacral system) used for locomotion, capture and transport of food, and respiration is characteristic of Phylum:",
    "options": [
      "Echinodermata (e.g. Asterias, Echinus)",
      "Porifera (Sponges)",
      "Mollusca",
      "Annelida"
    ],
    "correctIndex": 0,
    "solutionSteps": [
      "Echinoderms possess a distinctive coelomic water vascular system derived from hydrocoel.",
      "Water enters through the sieve-like madreporite and travels through stone, ring, and radial canals to operate hydrostatic tube feet (podia) for locomotion and food capture."
    ],
    "hinglishMentorNote": "Bade Bhai Mentor Tip: Water vascular system Phylum Echinodermata ka exclusive feature hai (Porifera me water canal system hota hai). Isliye Option (A) bilkul sahi answer hai.",
    "shortcutTrick": "Shortcut / Exam Trick: Water vascular system = Echinodermata."
  },
  {
    "id": "rp-neet07-q152",
    "track": "NEET",
    "subject": "Biology",
    "chapterId": "neet-set07-152",
    "chapterName": "Animal Kingdom",
    "ncertRef": "NCERT 2026-27 (Animal Kingdom)",
    "yearTag": "NEET 2021",
    "format": "MCQ",
    "difficulty": "Moderate",
    "prompt": "Flagellated cells called choanocytes (collar cells) that line the spongocoel and radial canals are distinctive features of:",
    "options": [
      "Phylum Porifera (Sponges)",
      "Phylum Cnidaria (Coelenterata)",
      "Phylum Ctenophora",
      "Phylum Platyhelminthes"
    ],
    "correctIndex": 0,
    "solutionSteps": [
      "Choanocytes are specialized flagellated cells unique to sponges.",
      "The beating of their flagella creates a continuous water current through ostia into spongocoel and out through osculum, filtering and phagocytosing food particles."
    ],
    "hinglishMentorNote": "Bade Bhai Mentor Tip: Choanocytes (collar cells) Phylum Porifera (Sponges) ka defining feature hai. Isliye Option (A) bilkul sahi answer hai.",
    "shortcutTrick": "Shortcut / Exam Trick: Choanocytes / Collar cells = Porifera (Sponges)."
  },
  {
    "id": "rp-neet07-q153",
    "track": "NEET",
    "subject": "Biology",
    "chapterId": "neet-set07-153",
    "chapterName": "Animal Kingdom",
    "ncertRef": "NCERT 2026-27 (Animal Kingdom)",
    "yearTag": "NEET 2022",
    "format": "MCQ",
    "difficulty": "Tough",
    "prompt": "Bioluminescence (the ability of a living organism to emit light) is well-marked in, and locomotion is performed by eight external rows of ciliated comb plates in organisms of Phylum:",
    "options": [
      "Ctenophora (Comb jellies like Pleurobrachia and Ctenoplana)",
      "Cnidaria (Coelenterata)",
      "Platyhelminthes",
      "Porifera"
    ],
    "correctIndex": 0,
    "solutionSteps": [
      "Phylum Ctenophora (commonly known as sea walnuts or comb jellies) are exclusively marine, radially symmetrical, diploblastic organisms.",
      "Their body bears eight external rows of ciliated comb plates, which help in locomotion.",
      "Bioluminescence is well-marked, and digestion is both extracellular and intracellular."
    ],
    "hinglishMentorNote": "Bade Bhai Mentor Tip: 8 ciliated comb plates aur Bioluminescence Phylum Ctenophora (Pleurobrachia, Ctenoplana) ka exclusive feature hai. Isliye Option (A) bilkul sahi answer hai.",
    "shortcutTrick": "Shortcut / Exam Trick: 8 ciliated comb plates + Bioluminescence = Ctenophora."
  },
  {
    "id": "rp-neet07-q154",
    "track": "NEET",
    "subject": "Biology",
    "chapterId": "neet-set07-154",
    "chapterName": "Animal Kingdom",
    "ncertRef": "NCERT 2026-27 (Animal Kingdom)",
    "yearTag": "NEET 2020",
    "format": "MCQ",
    "difficulty": "Easy",
    "prompt": "Nitrogenous excretion in the common cockroach (Periplaneta americana) is performed by 100 to 150 thin, yellow filamentous blind tubules located at the midgut-hindgut junction, termed:",
    "options": [
      "Malpighian tubules",
      "Hepatic caeca",
      "Nephridia",
      "Green glands"
    ],
    "correctIndex": 0,
    "solutionSteps": [
      "In cockroach, at the junction of the midgut (mesenteron) and hindgut (ileum), there is a ring of 100-150 fine, yellow-colored, thin filamentous blind tubules called Malpighian tubules.",
      "They are lined by glandular and ciliated cells that absorb nitrogenous waste products from the surrounding hemolymph and convert them into potassium urate and then insoluble uric acid, discharging it into the hindgut (uricotelic)."
    ],
    "hinglishMentorNote": "Bade Bhai Mentor Tip: Midgut aur Hindgut ke junction par 100-150 yellow Malpighian tubules hote hain jo excretion karte hain. Isliye Option (A) bilkul sahi answer hai.",
    "shortcutTrick": "Shortcut / Exam Trick: 100-150 yellow tubules at midgut-hindgut junction = Malpighian tubules."
  },
  {
    "id": "rp-neet07-q155",
    "track": "NEET",
    "subject": "Biology",
    "chapterId": "neet-set07-155",
    "chapterName": "Structural Organisation",
    "ncertRef": "NCERT 2026-27 (Structural Organisation)",
    "yearTag": "NEET 2021",
    "format": "MCQ",
    "difficulty": "Moderate",
    "prompt": "Ciliated columnar or cuboidal epithelial cells lining the inner surface of hollow organs like fallopian tubes and bronchioles function to:",
    "options": [
      "Move mucus, fluids, or eggs in a specific direction over the epithelial surface",
      "Absorb nutrients by microvilli",
      "Secrete endocrine hormones directly into blood",
      "Provide impermeable mechanical barrier against abrasion"
    ],
    "correctIndex": 0,
    "solutionSteps": [
      "Ciliated epithelium possesses fine hair-like protoplasmic projections (cilia) on their free apical surfaces.",
      "The rhythmic, coordinated beat of cilia moves particles, mucus, or the ovum in one specific direction (e.g. moving secondary oocyte toward uterus in oviducts)."
    ],
    "hinglishMentorNote": "Bade Bhai Mentor Tip: Ciliated epithelium fallopian tubes aur bronchioles me mucus/ovum ko specific direction me move karti hai. Isliye Option (A) bilkul sahi answer hai.",
    "shortcutTrick": "Shortcut / Exam Trick: Ciliated epithelium = Fallopian tubes & Bronchioles."
  },
  {
    "id": "rp-neet07-q156",
    "track": "NEET",
    "subject": "Biology",
    "chapterId": "neet-set07-156",
    "chapterName": "Structural Organisation",
    "ncertRef": "NCERT 2026-27 (Structural Organisation)",
    "yearTag": "NEET 2022",
    "format": "MCQ",
    "difficulty": "Tough",
    "prompt": "In the American cockroach (Periplaneta americana), the circulatory system is open and the dorsal heart consists of how many elongated muscular chambers?",
    "options": [
      "13 funnel-shaped chambers with ostia",
      "10 chambers",
      "4 chambers",
      "8 chambers"
    ],
    "correctIndex": 0,
    "solutionSteps": [
      "Cockroach has an open circulatory system where hemolymph bathes organs directly in the hemocoel.",
      "The long dorsal contractile vessel (heart) lies along mid-dorsal line of thorax and abdomen, differentiated into 13 funnel-shaped chambers (3 thoracic + 10 abdominal) with lateral ostia."
    ],
    "hinglishMentorNote": "Bade Bhai Mentor Tip: Cockroach ka heart 13 funnel-shaped chambers ka bana hota hai (open circulation). Isliye Option (A) bilkul sahi answer hai.",
    "shortcutTrick": "Shortcut / Exam Trick: Cockroach heart = 13 chambers."
  },
  {
    "id": "rp-neet07-q157",
    "track": "NEET",
    "subject": "Biology",
    "chapterId": "neet-set07-157",
    "chapterName": "Breathing",
    "ncertRef": "NCERT 2026-27 (Breathing)",
    "yearTag": "NEET 2020",
    "format": "MCQ",
    "difficulty": "Easy",
    "prompt": "During normal quiet inspiration in humans, the thoracic volume increases in antero-posterior and dorso-ventral axes due to the contraction of:",
    "options": [
      "Diaphragm (flattens) and External intercostal muscles (lift ribs and sternum)",
      "Diaphragm relaxes and Internal intercostals contract",
      "Abdominal muscles contract",
      "Internal intercostals and abdominal muscles contract"
    ],
    "correctIndex": 0,
    "solutionSteps": [
      "Inspiration is an active process initiated by contraction of the dome-shaped diaphragm, which flattens and increases thoracic volume in antero-posterior axis.",
      "Simultaneous contraction of external intercostal muscles pulls ribs and sternum upward and outward, increasing volume in dorso-ventral axis.",
      "Intra-pulmonary pressure falls below atmospheric pressure, drawing air inward."
    ],
    "hinglishMentorNote": "Bade Bhai Mentor Tip: Inspiration me Diaphragm flatten hota hai aur External intercostals ribs ko lift karti hain. Isliye Option (A) bilkul sahi answer hai.",
    "shortcutTrick": "Shortcut / Exam Trick: Inspiration = Diaphragm contracts + External intercostals contract."
  },
  {
    "id": "rp-neet07-q158",
    "track": "NEET",
    "subject": "Biology",
    "chapterId": "neet-set07-158",
    "chapterName": "Breathing",
    "ncertRef": "NCERT 2026-27 (Breathing)",
    "yearTag": "NEET 2021",
    "format": "MCQ",
    "difficulty": "Moderate",
    "prompt": "The majority of carbon dioxide (approximately 70%) is transported in human blood from tissues to lungs in the form of:",
    "options": [
      "Bicarbonate ions (HCO3^-) dissolved in blood plasma",
      "Carbamino-haemoglobin in RBCs (20-25%)",
      "Dissolved CO2 gas in physical solution in plasma (7%)",
      "Carbon monoxide gas"
    ],
    "correctIndex": 0,
    "solutionSteps": [
      "At tissue level, CO2 diffuses into RBCs where carbonic anhydrase rapidly converts it: CO2 + H2O <=> H2CO3 <=> H^+ + HCO3^-.",
      "HCO3^- diffuses out into plasma in exchange for Cl^- (Chloride shift / Hamburger phenomenon).",
      "Around 70% of total CO2 is transported as bicarbonate in plasma; 20-25% as carbamino-Hb; 7% dissolved in plasma."
    ],
    "hinglishMentorNote": "Bade Bhai Mentor Tip: CO2 ka 70% transport plasma me Bicarbonate ions (HCO3-) ke form me hota hai. Isliye Option (A) bilkul sahi answer hai.",
    "shortcutTrick": "Shortcut / Exam Trick: 70% CO2 transport = Bicarbonate ions in plasma."
  },
  {
    "id": "rp-neet07-q159",
    "track": "NEET",
    "subject": "Biology",
    "chapterId": "neet-set07-159",
    "chapterName": "Circulation",
    "ncertRef": "NCERT 2026-27 (Circulation)",
    "yearTag": "NEET 2022",
    "format": "MCQ",
    "difficulty": "Tough",
    "prompt": "The natural pacemaker of the human heart that generates action potentials at the highest frequency (70-75 per minute) is the:",
    "options": [
      "Sino-atrial (SA) node located in the right upper corner of the right atrium",
      "Atrio-ventricular (AV) node",
      "Bundle of His",
      "Purkinje fibers"
    ],
    "correctIndex": 0,
    "solutionSteps": [
      "The SA node (sino-atrial node) is a patch of specialized auto-excitable nodal musculature situated in the right upper corner of the right atrium near opening of superior vena cava.",
      "It generates action potentials at maximum rhythmicity (70-75 bpm) and sets the basic pace of the cardiac cycle."
    ],
    "hinglishMentorNote": "Bade Bhai Mentor Tip: SA node natural pacemaker hai jo right atrium ke upper corner me hota hai (70-75 action potentials/min). Isliye Option (A) bilkul sahi answer hai.",
    "shortcutTrick": "Shortcut / Exam Trick: Pacemaker = SA node (Right atrium)."
  },
  {
    "id": "rp-neet07-q160",
    "track": "NEET",
    "subject": "Biology",
    "chapterId": "neet-set07-160",
    "chapterName": "Circulation",
    "ncertRef": "NCERT 2026-27 (Circulation)",
    "yearTag": "NEET 2020",
    "format": "MCQ",
    "difficulty": "Easy",
    "prompt": "In a standard clinical electrocardiogram (ECG) recording of a healthy adult, the T-wave represents:",
    "options": [
      "Ventricular repolarization (relaxation of ventricles)",
      "Ventricular depolarization (contraction)",
      "Atrial depolarization",
      "Atrial repolarization"
    ],
    "correctIndex": 0,
    "solutionSteps": [
      "P-wave: Atrial depolarization (atrial systole).",
      "QRS complex: Ventricular depolarization (leads to ventricular contraction).",
      "T-wave: Ventricular repolarization (return of ventricles from excited state to resting state).",
      "The end of the T-wave marks the end of ventricular systole."
    ],
    "hinglishMentorNote": "Bade Bhai Mentor Tip: ECG me T-wave Ventricular Repolarization (relaxation) represent karti hai. Isliye Option (A) bilkul sahi answer hai.",
    "shortcutTrick": "Shortcut / Exam Trick: T-wave = Ventricular Repolarization."
  },
  {
    "id": "rp-neet07-q161",
    "track": "NEET",
    "subject": "Biology",
    "chapterId": "neet-set07-161",
    "chapterName": "Excretion",
    "ncertRef": "NCERT 2026-27 (Excretion)",
    "yearTag": "NEET 2021",
    "format": "MCQ",
    "difficulty": "Moderate",
    "prompt": "In the mammalian nephron, podocytes are specialized epithelial cells with pedicels (foot processes) creating filtration slits (slit pores) located in the:",
    "options": [
      "Visceral layer of Bowman capsule surrounding glomerular capillaries",
      "Parietal layer of Bowman capsule",
      "Lining of proximal convoluted tubule",
      "Lining of collecting duct"
    ],
    "correctIndex": 0,
    "solutionSteps": [
      "The visceral layer of Bowman capsule is made of specialized epithelial cells called podocytes.",
      "Their foot processes (pedicels) interdigitate over the basement membrane of fenestrated glomerular capillaries, leaving minute gaps called filtration slits or slit pores.",
      "Blood is filtered so finely through this membrane that all plasma constituents except proteins pass into Bowman space."
    ],
    "hinglishMentorNote": "Bade Bhai Mentor Tip: Podocytes Bowman capsule ki inner (visceral) layer me filtration slits banate hain. Isliye Option (A) bilkul sahi answer hai.",
    "shortcutTrick": "Shortcut / Exam Trick: Podocytes = Visceral layer of Bowman capsule."
  },
  {
    "id": "rp-neet07-q162",
    "track": "NEET",
    "subject": "Biology",
    "chapterId": "neet-set07-162",
    "chapterName": "Excretion",
    "ncertRef": "NCERT 2026-27 (Excretion)",
    "yearTag": "NEET 2022",
    "format": "MCQ",
    "difficulty": "Tough",
    "prompt": "A fall in glomerular blood flow, glomerular blood pressure, or GFR stimulates juxtaglomerular (JG) cells to release:",
    "options": [
      "Renin (which converts angiotensinogen in blood to angiotensin I)",
      "Atrial natriuretic factor (ANF)",
      "Aldosterone directly",
      "Erythropoietin"
    ],
    "correctIndex": 0,
    "solutionSteps": [
      "When GFR decreases, macula densa senses low Na^+ delivery and stimulates juxtaglomerular cells to secrete the proteolytic hormone renin.",
      "Renin converts plasma protein angiotensinogen to angiotensin I.",
      "Angiotensin Converting Enzyme (ACE) converts it to angiotensin II, a potent vasoconstrictor that also stimulates adrenal cortex to secrete aldosterone, increasing Na^+ and water reabsorption to restore GFR."
    ],
    "hinglishMentorNote": "Bade Bhai Mentor Tip: GFR drop hone par JG cells Renin release karti hain jo RAAS mechanism ko activate karta hai. Isliye Option (A) bilkul sahi answer hai.",
    "shortcutTrick": "Shortcut / Exam Trick: Low GFR => JG cells release Renin."
  },
  {
    "id": "rp-neet07-q163",
    "track": "NEET",
    "subject": "Biology",
    "chapterId": "neet-set07-163",
    "chapterName": "Locomotion",
    "ncertRef": "NCERT 2026-27 (Locomotion)",
    "yearTag": "NEET 2020",
    "format": "MCQ",
    "difficulty": "Easy",
    "prompt": "In a skeletal muscle myofibril, the functional unit of contraction is the sarcomere, which is defined as the region between two successive:",
    "options": [
      "Z-lines",
      "M-lines",
      "A-bands",
      "I-bands"
    ],
    "correctIndex": 0,
    "solutionSteps": [
      "A sarcomere is the fundamental structural and contractile unit of a muscle fiber.",
      "It is bounded on each side by a dark transverse protein disc called the Z-line (Zwischenscheibe).",
      "A sarcomere contains one central dark A-band and two half light I-bands on either side."
    ],
    "hinglishMentorNote": "Bade Bhai Mentor Tip: Sarcomere muscle contraction ki functional unit hai jo do successive Z-lines ke beech hoti hai. Isliye Option (A) bilkul sahi answer hai.",
    "shortcutTrick": "Shortcut / Exam Trick: Sarcomere = Between two Z-lines."
  },
  {
    "id": "rp-neet07-q164",
    "track": "NEET",
    "subject": "Biology",
    "chapterId": "neet-set07-164",
    "chapterName": "Locomotion",
    "ncertRef": "NCERT 2026-27 (Locomotion)",
    "yearTag": "NEET 2021",
    "format": "MCQ",
    "difficulty": "Moderate",
    "prompt": "The synovial joint between the first cervical vertebra (atlas) and second cervical vertebra (axis) that allows rotational \"no\" movement of the head is a:",
    "options": [
      "Pivot joint",
      "Hinge joint",
      "Ball and socket joint",
      "Gliding joint"
    ],
    "correctIndex": 0,
    "solutionSteps": [
      "A pivot joint allows rotational movement around a single longitudinal axis.",
      "The odontoid process (dens) of the axis vertebra acts as a pivot pin fitting into the ring formed by atlas and transverse ligament, permitting side-to-side rotation of the head."
    ],
    "hinglishMentorNote": "Bade Bhai Mentor Tip: Atlas aur Axis ke beech ka joint Pivot joint hota hai jo head ko rotate karta hai. Isliye Option (A) bilkul sahi answer hai.",
    "shortcutTrick": "Shortcut / Exam Trick: Atlas & Axis = Pivot joint."
  },
  {
    "id": "rp-neet07-q165",
    "track": "NEET",
    "subject": "Biology",
    "chapterId": "neet-set07-165",
    "chapterName": "Neural",
    "ncertRef": "NCERT 2026-27 (Neural)",
    "yearTag": "NEET 2022",
    "format": "MCQ",
    "difficulty": "Tough",
    "prompt": "In myelinated nerve fibers, saltatory conduction of nerve impulses occurs with very high velocity because:",
    "options": [
      "The action potential jumps from one Node of Ranvier to the next, as myelin sheath acts as an electrical insulator",
      "Neurotransmitters travel through the axon core",
      "Continuous ionic exchange occurs all along the axon",
      "Nodes of Ranvier have no voltage-gated ion channels"
    ],
    "correctIndex": 0,
    "solutionSteps": [
      "Myelin sheath has high electrical resistance and prevents ion leakage across the internodal axonal membrane.",
      "Voltage-gated Na^+ channels are densely concentrated only at the unmyelinated Nodes of Ranvier.",
      "Ionic currents flow intracellularly and depolarize the next node to threshold, causing the action potential to \"leap\" from node to node (saltatory conduction), dramatically speeding up transmission."
    ],
    "hinglishMentorNote": "Bade Bhai Mentor Tip: Myelinated fibers me impulse Nodes of Ranvier ke beech jump karti hai (Saltatory conduction). Isliye Option (A) bilkul sahi answer hai.",
    "shortcutTrick": "Shortcut / Exam Trick: Saltatory conduction = Jumps between Nodes of Ranvier."
  },
  {
    "id": "rp-neet07-q166",
    "track": "NEET",
    "subject": "Biology",
    "chapterId": "neet-set07-166",
    "chapterName": "Neural",
    "ncertRef": "NCERT 2026-27 (Neural)",
    "yearTag": "NEET 2020",
    "format": "MCQ",
    "difficulty": "Easy",
    "prompt": "An electrical synapse differs from a chemical synapse because in an electrical synapse:",
    "options": [
      "Pre- and post-synaptic membranes are connected by gap junctions with direct ionic current flow and virtually zero synaptic delay",
      "Neurotransmitters like acetylcholine are released into a wide synaptic cleft",
      "Impulse transmission is always slower",
      "Receptors on post-synaptic membrane bind second messengers"
    ],
    "correctIndex": 0,
    "solutionSteps": [
      "In electrical synapses, the membranes of pre- and post-synaptic neurons are in very close proximity (separated by only 0.2 nm) and connected by tubular connexon channels (gap junctions).",
      "Electric current flows directly from one neuron into another without chemical transmitters.",
      "Transmission is exceptionally fast with negligible synaptic delay, though rare in human system."
    ],
    "hinglishMentorNote": "Bade Bhai Mentor Tip: Electrical synapse me gap junctions hote hain, direct ionic current flow hoti hai aur koi synaptic delay nahi hota. Isliye Option (A) bilkul sahi answer hai.",
    "shortcutTrick": "Shortcut / Exam Trick: Electrical synapse = Gap junctions, direct current, zero delay."
  },
  {
    "id": "rp-neet07-q167",
    "track": "NEET",
    "subject": "Biology",
    "chapterId": "neet-set07-167",
    "chapterName": "Endocrine",
    "ncertRef": "NCERT 2026-27 (Endocrine)",
    "yearTag": "NEET 2021",
    "format": "MCQ",
    "difficulty": "Moderate",
    "prompt": "Antidiuretic hormone (ADH / Vasopressin) synthesized by the hypothalamus and released by the posterior pituitary prevents diuresis by:",
    "options": [
      "Increasing water reabsorption from the distal convoluted tubule (DCT) and collecting duct",
      "Decreasing water reabsorption in PCT",
      "Inhibiting aldosterone release",
      "Dilating afferent arterioles to increase GFR"
    ],
    "correctIndex": 0,
    "solutionSteps": [
      "When osmoreceptors in hypothalamus detect dehydration or high plasma osmolarity, posterior pituitary releases ADH (vasopressin).",
      "ADH binds V2 receptors in principal cells of DCT and collecting duct, inserting aquaporin-2 water channels into luminal membrane.",
      "This facilitates passive reabsorption of water into hypertonic medullary interstitium, producing concentrated urine and conserving body water."
    ],
    "hinglishMentorNote": "Bade Bhai Mentor Tip: ADH (Vasopressin) DCT aur collecting duct se water reabsorption badhata hai taaki water loss na ho. Isliye Option (A) bilkul sahi answer hai.",
    "shortcutTrick": "Shortcut / Exam Trick: ADH = Water reabsorption from DCT & Collecting duct."
  },
  {
    "id": "rp-neet07-q168",
    "track": "NEET",
    "subject": "Biology",
    "chapterId": "neet-set07-168",
    "chapterName": "Endocrine",
    "ncertRef": "NCERT 2026-27 (Endocrine)",
    "yearTag": "NEET 2022",
    "format": "MCQ",
    "difficulty": "Tough",
    "prompt": "Graves disease (exophthalmic goitre) is an autoimmune thyroid disorder characterized by:",
    "options": [
      "Hyperthyroidism with thyroid enlargement, protrusion of eyeballs (exophthalmos), increased BMR, and rapid weight loss",
      "Hypothyroidism with sluggishness and goitre",
      "Deficiency of calcitonin and soft bones",
      "Adrenal cortical insufficiency with bronzing of skin"
    ],
    "correctIndex": 0,
    "solutionSteps": [
      "Graves disease is an autoimmune condition where autoantibodies (thyroid-stimulating immunoglobulins, TSI) mimic TSH and continuously activate TSH receptors on thyroid follicular cells.",
      "This causes hypersecretion of thyroid hormones (T3/T4), toxic diffuse enlargement of thyroid, high BMR, tachycardia, weight loss, and characteristic bulging of eyeballs (exophthalmos)."
    ],
    "hinglishMentorNote": "Bade Bhai Mentor Tip: Graves disease hyperthyroidism ka autoimmune form hai jisme exophthalmos (bulging eyes) aur high BMR hota hai. Isliye Option (A) bilkul sahi answer hai.",
    "shortcutTrick": "Shortcut / Exam Trick: Graves disease = Hyperthyroidism + Exophthalmos."
  },
  {
    "id": "rp-neet07-q169",
    "track": "NEET",
    "subject": "Biology",
    "chapterId": "neet-set07-169",
    "chapterName": "Endocrine",
    "ncertRef": "NCERT 2026-27 (Endocrine)",
    "yearTag": "NEET 2023",
    "format": "MCQ",
    "difficulty": "Easy",
    "prompt": "Glucagon, a peptide hormone secreted by the alpha-cells of the Islets of Langerhans in the pancreas, functions as a:",
    "options": [
      "Hyperglycemic hormone that promotes glycogenolysis and gluconeogenesis in the liver",
      "Hypoglycemic hormone that promotes cellular glucose uptake",
      "Steroid hormone that stimulates glycogenesis",
      "Hormone that inhibits amino acid breakdown"
    ],
    "correctIndex": 0,
    "solutionSteps": [
      "Glucagon acts primarily on hepatocytes (liver cells) when blood glucose falls.",
      "It activates glycogen phosphorylase to accelerate breakdown of glycogen into glucose (glycogenolysis) and stimulates synthesis of glucose from non-carbohydrate precursors (gluconeogenesis).",
      "It reduces cellular glucose uptake and utilization, elevating blood sugar level (hyperglycemic effect)."
    ],
    "hinglishMentorNote": "Bade Bhai Mentor Tip: Glucagon alpha-cells se nikalta hai aur blood glucose badhata hai (Hyperglycemic hormone). Isliye Option (A) bilkul sahi answer hai.",
    "shortcutTrick": "Shortcut / Exam Trick: Glucagon = Alpha-cells, Hyperglycemic (Glycogenolysis)."
  },
  {
    "id": "rp-neet07-q170",
    "track": "NEET",
    "subject": "Biology",
    "chapterId": "neet-set07-170",
    "chapterName": "Reproduction",
    "ncertRef": "NCERT 2026-27 (Reproduction)",
    "yearTag": "NEET 2020",
    "format": "MCQ",
    "difficulty": "Moderate",
    "prompt": "In the human male testis, Sertoli cells (sustentacular nurse cells) lining the seminiferous tubules function to:",
    "options": [
      "Provide structural support and nutritional nourishment to developing spermatogenic cells",
      "Synthesize and secrete testosterone",
      "Undergo meiotic reduction division to produce sperms",
      "Store mature sperms in the rete testis"
    ],
    "correctIndex": 0,
    "solutionSteps": [
      "Sertoli cells provide physical anchorage and nutritive metabolic support to developing germ cells (spermatogonia -> spermatids).",
      "They form the blood-testis barrier via tight junctions, phagocytose redundant spermatid cytoplasm, and secrete androgen-binding protein (ABP) and inhibin under FSH control."
    ],
    "hinglishMentorNote": "Bade Bhai Mentor Tip: Sertoli cells developing sperms ko nourishment deti hain aur blood-testis barrier banati hain. Isliye Option (A) bilkul sahi answer hai.",
    "shortcutTrick": "Shortcut / Exam Trick: Sertoli cells = Nurse cells, nutrition to developing sperms."
  },
  {
    "id": "rp-neet07-q171",
    "track": "NEET",
    "subject": "Biology",
    "chapterId": "neet-set07-171",
    "chapterName": "Reproduction",
    "ncertRef": "NCERT 2026-27 (Reproduction)",
    "yearTag": "NEET 2021",
    "format": "MCQ",
    "difficulty": "Tough",
    "prompt": "In the normal 28-day human female menstrual cycle, the event that directly triggers ovulation (release of the secondary oocyte from mature Graafian follicle) on day 14 is the:",
    "options": [
      "Rapid mid-cycle surge in Luteinizing Hormone (LH surge)",
      "Sharp drop in estrogen",
      "High progesterone peak",
      "Inhibition of FSH by inhibin"
    ],
    "correctIndex": 0,
    "solutionSteps": [
      "High sustained levels of estrogen secreted by mature Graafian follicle exert positive feedback on anterior pituitary and hypothalamus around day 12-13.",
      "This triggers a massive, rapid spike in LH secretion (the LH surge) around day 14.",
      "The LH surge induces final maturation, rupture of Graafian follicle wall, and expulsion of secondary oocyte into peritoneal cavity (ovulation)."
    ],
    "hinglishMentorNote": "Bade Bhai Mentor Tip: Ovulation hamesha mid-cycle me LH surge (rapid LH peak) ki wajah se hota hai. Isliye Option (A) bilkul sahi answer hai.",
    "shortcutTrick": "Shortcut / Exam Trick: Ovulation trigger = Mid-cycle LH surge."
  },
  {
    "id": "rp-neet07-q172",
    "track": "NEET",
    "subject": "Biology",
    "chapterId": "neet-set07-172",
    "chapterName": "Reproduction",
    "ncertRef": "NCERT 2026-27 (Reproduction)",
    "yearTag": "NEET 2022",
    "format": "MCQ",
    "difficulty": "Easy",
    "prompt": "During human fertilization, when a sperm contacts the zona pellucida of the secondary oocyte, the acrosome reaction releases enzymes that induce changes to:",
    "options": [
      "Block the entry of additional sperms, preventing polyspermy",
      "Dissolve the entire corona radiata instantly",
      "Stimulate primary oocyte to enter prophase I",
      "Degenerate the polar bodies"
    ],
    "correctIndex": 0,
    "solutionSteps": [
      "Sperm binds to ZP3 receptors on zona pellucida, triggering acrosome exocytosis of hydrolytic enzymes (hyaluronidase, acrosin).",
      "As sperm enters the egg vitelline membrane, cortical granules release enzymes (cortical reaction) that harden the zona pellucida and destroy ZP3 receptors (zona reaction).",
      "This permanent slow block prevents polyspermy, ensuring diploid monospermic fertilization."
    ],
    "hinglishMentorNote": "Bade Bhai Mentor Tip: Acrosome reaction aur zona reaction milkar polyspermy ko block karte hain taaki sirf ek sperm enter kare. Isliye Option (A) bilkul sahi answer hai.",
    "shortcutTrick": "Shortcut / Exam Trick: Zona pellucida reaction = Block to polyspermy."
  },
  {
    "id": "rp-neet07-q173",
    "track": "NEET",
    "subject": "Biology",
    "chapterId": "neet-set07-173",
    "chapterName": "Reproduction",
    "ncertRef": "NCERT 2026-27 (Reproduction)",
    "yearTag": "NEET 2020",
    "format": "MCQ",
    "difficulty": "Moderate",
    "prompt": "Following cleavage division in the human fallopian tube, the embryonic stage that implants into the secretory endometrium of the uterus approximately 7 days after fertilization is the:",
    "options": [
      "Blastocyst (featuring outer trophoblast and inner cell mass)",
      "Morula (16-cell solid ball)",
      "Gastrula",
      "Zygote"
    ],
    "correctIndex": 0,
    "solutionSteps": [
      "Cleavage produces 2, 4, 8, and 16-celled solid morula.",
      "As it enters uterine cavity, fluid enters forming a blastocoel cavity: the Blastocyst.",
      "The blastocyst consists of an outer epithelial layer (trophoblast) that attaches to endometrium and an inner cell mass (embryoblast) that gives rise to the fetus."
    ],
    "hinglishMentorNote": "Bade Bhai Mentor Tip: Human me implantation Blastocyst stage me hota hai jo trophoblast aur inner cell mass me differentiated hota hai. Isliye Option (A) bilkul sahi answer hai.",
    "shortcutTrick": "Shortcut / Exam Trick: Implantation stage = Blastocyst."
  },
  {
    "id": "rp-neet07-q174",
    "track": "NEET",
    "subject": "Biology",
    "chapterId": "neet-set07-174",
    "chapterName": "Reproductive Health",
    "ncertRef": "NCERT 2026-27 (Reproductive Health)",
    "yearTag": "NEET 2021",
    "format": "MCQ",
    "difficulty": "Tough",
    "prompt": "The oral contraceptive pill \"Saheli\" developed by scientists at Central Drug Research Institute (CDRI, Lucknow) is distinctive because it is a:",
    "options": [
      "Non-steroidal preparation (centchroman) taken \"once a week\" after initial dosage",
      "Daily steroidal estrogen-progesterone pill",
      "Monthly subcutaneous implant",
      "Permanent injectable barrier"
    ],
    "correctIndex": 0,
    "solutionSteps": [
      "Saheli was developed by CDRI Lucknow.",
      "It contains centchroman (ormeloxifene), a selective estrogen receptor modulator (SERM).",
      "It is non-steroidal, taken once a week (after initial twice-a-week regimen for first 3 months), possesses very high contraceptive efficacy with virtually zero steroidal side effects."
    ],
    "hinglishMentorNote": "Bade Bhai Mentor Tip: Saheli CDRI Lucknow ne banayi thi; yeh non-steroidal once-a-week pill hai. Isliye Option (A) bilkul sahi answer hai.",
    "shortcutTrick": "Shortcut / Exam Trick: Saheli = Non-steroidal once-a-week pill (CDRI Lucknow)."
  },
  {
    "id": "rp-neet07-q175",
    "track": "NEET",
    "subject": "Biology",
    "chapterId": "neet-set07-175",
    "chapterName": "Reproductive Health",
    "ncertRef": "NCERT 2026-27 (Reproductive Health)",
    "yearTag": "NEET 2022",
    "format": "MCQ",
    "difficulty": "Easy",
    "prompt": "Copper-releasing intrauterine devices (such as CuT, Cu7, and Multiload 375) prevent pregnancy primarily by:",
    "options": [
      "Releasing copper ions that suppress sperm motility and fertilizing capacity",
      "Inhibiting ovulation and altering cervical mucus",
      "Permanently blocking the fallopian tubes mechanically",
      "Acting as a physical diaphragm cap"
    ],
    "correctIndex": 0,
    "solutionSteps": [
      "Cu-IUDs slowly release free cupric ions (Cu^2+) into the uterine cavity.",
      "Cu^2+ ions are toxic to spermatozoa, severely suppressing sperm motility, survival, and fertilizing ability.",
      "Simultaneously, the physical presence of IUD induces localized sterile foreign-body inflammation, increasing phagocytosis of sperms within the uterus."
    ],
    "hinglishMentorNote": "Bade Bhai Mentor Tip: Copper IUDs Cu2+ release karke sperm motility aur fertilizing capacity ko suppress karti hain. Isliye Option (A) bilkul sahi answer hai.",
    "shortcutTrick": "Shortcut / Exam Trick: Copper IUD = Suppresses sperm motility & fertilizing capacity."
  },
  {
    "id": "rp-neet07-q176",
    "track": "NEET",
    "subject": "Biology",
    "chapterId": "neet-set07-176",
    "chapterName": "Reproductive Health",
    "ncertRef": "NCERT 2026-27 (Reproductive Health)",
    "yearTag": "NEET 2020",
    "format": "MCQ",
    "difficulty": "Moderate",
    "prompt": "Condoms (such as the popular male brand \"Nirodh\") are widely recommended barrier contraceptives primarily because, in addition to preventing unwanted pregnancies, they uniquely:",
    "options": [
      "Protect both sexual partners against Sexually Transmitted Infections (STIs) and AIDS",
      "Permanently prevent ovulation in females",
      "Destroy sperms biochemically",
      "Alter the uterine endometrium"
    ],
    "correctIndex": 0,
    "solutionSteps": [
      "Condoms are barriers made of thin rubber or latex sheath used to cover penis in male or vagina/cervix in female before coitus.",
      "They prevent ejaculated semen from entering female reproductive tract, preventing conception.",
      "Crucially, condoms are the ONLY non-invasive contraceptive method that effectively prevents transmission of venereal diseases, STIs, and HIV/AIDS."
    ],
    "hinglishMentorNote": "Bade Bhai Mentor Tip: Condoms (jaise Nirodh) ka sabse bada additional faayda yeh hai ki yeh unwanted pregnancy ke saath-saath STIs aur AIDS se bhi protect karte hain. Isliye Option (A) bilkul sahi answer hai.",
    "shortcutTrick": "Shortcut / Exam Trick: Condoms (Nirodh) = Contraception + Protection against STIs/AIDS."
  },
  {
    "id": "rp-neet07-q177",
    "track": "NEET",
    "subject": "Biology",
    "chapterId": "neet-set07-177",
    "chapterName": "Evolution",
    "ncertRef": "NCERT 2026-27 (Evolution)",
    "yearTag": "NEET 2021",
    "format": "MCQ",
    "difficulty": "Tough",
    "prompt": "The forelimbs of cheetah, human, bat, and whale share the same basic anatomical pattern of humerus, radius, ulna, carpals, and digits, but perform different functions. These organs are:",
    "options": [
      "Homologous organs indicating divergent evolution from a common ancestor",
      "Analogous organs indicating convergent evolution",
      "Vestigial structures",
      "Atavistic structures"
    ],
    "correctIndex": 0,
    "solutionSteps": [
      "Homologous structures have common embryonic origin and identical fundamental anatomical plan, but have adapted to different functions in different habitats (running, grasping, flying, swimming).",
      "This radiation of closely related lineages from a common ancestral body plan represents Divergent Evolution."
    ],
    "hinglishMentorNote": "Bade Bhai Mentor Tip: Same basic structure alag-alag functions ke liye adapt hona Homologous organs aur Divergent evolution kehlata hai. Isliye Option (A) bilkul sahi answer hai.",
    "shortcutTrick": "Shortcut / Exam Trick: Homologous organs = Divergent evolution."
  },
  {
    "id": "rp-neet07-q178",
    "track": "NEET",
    "subject": "Biology",
    "chapterId": "neet-set07-178",
    "chapterName": "Evolution",
    "ncertRef": "NCERT 2026-27 (Evolution)",
    "yearTag": "NEET 2022",
    "format": "MCQ",
    "difficulty": "Easy",
    "prompt": "In their famous 1953 experiment simulating primitive prebiotic Earth conditions, Stanley Miller and Harold Urey created electric spark discharges at 800 deg C in a closed flask containing:",
    "options": [
      "CH4, NH3, H2 (in 2:1:2 ratio) and water vapor",
      "CO2, O2, N2 and water vapor",
      "CH4, O2, NH3 and SO2",
      "CO, H2, N2 and chlorine"
    ],
    "correctIndex": 0,
    "solutionSteps": [
      "Miller simulated the primitive reducing atmosphere without free molecular O2.",
      "The gas mixture consisted of methane (CH4), ammonia (NH3), hydrogen (H2), and water vapor circulating continuously.",
      "Electric spark discharge between tungsten electrodes provided energy, yielding simple organic monomers including amino acids (glycine, alanine, aspartic acid)."
    ],
    "hinglishMentorNote": "Bade Bhai Mentor Tip: Miller experiment me reducing atmosphere (CH4, NH3, H2 aur H2O vapor) 800 deg C par use hua tha. Isliye Option (A) bilkul sahi answer hai.",
    "shortcutTrick": "Shortcut / Exam Trick: Miller gas mixture = CH4, NH3, H2 and H2O vapor (No free O2)."
  },
  {
    "id": "rp-neet07-q179",
    "track": "NEET",
    "subject": "Biology",
    "chapterId": "neet-set07-179",
    "chapterName": "Evolution",
    "ncertRef": "NCERT 2026-27 (Evolution)",
    "yearTag": "NEET 2020",
    "format": "MCQ",
    "difficulty": "Moderate",
    "prompt": "In a population in Hardy-Weinberg equilibrium, the frequency of dominant allele A is p = 0.6. The frequency of heterozygous individuals (Aa) in this population is:",
    "options": [
      "0.48 (or 48%)",
      "0.36",
      "0.16",
      "0.24"
    ],
    "correctIndex": 0,
    "solutionSteps": [
      "Hardy-Weinberg allele equation: p + q = 1.",
      "Given p = 0.6 => q = 1 - 0.6 = 0.4.",
      "Hardy-Weinberg genotypic equation: p^2 + 2 p q + q^2 = 1.",
      "Heterozygotes frequency = 2 p q = 2 * (0.6) * (0.4) = 0.48 (48%)."
    ],
    "hinglishMentorNote": "Bade Bhai Mentor Tip: p = 0.6 => q = 0.4. Heterozygotes frequency = 2pq = 2 * 0.6 * 0.4 = 0.48. Isliye Option (A) bilkul sahi answer hai.",
    "shortcutTrick": "Shortcut / Exam Trick: 2 p q = 2 * 0.6 * 0.4 = 0.48."
  },
  {
    "id": "rp-neet07-q180",
    "track": "NEET",
    "subject": "Biology",
    "chapterId": "neet-set07-180",
    "chapterName": "Health & Disease",
    "ncertRef": "NCERT 2026-27 (Health & Disease)",
    "yearTag": "NEET 2021",
    "format": "MCQ",
    "difficulty": "Tough",
    "prompt": "The infectious stage of Plasmodium falciparum that enters the human bloodstream through the bite of an infected female Anopheles mosquito is the:",
    "options": [
      "Sporozoite (spindle-shaped motile form stored in mosquito salivary glands)",
      "Gametocyte",
      "Trophozoite",
      "Merozoite"
    ],
    "correctIndex": 0,
    "solutionSteps": [
      "The sexual cycle of Plasmodium takes place in female Anopheles mosquito gut, producing oocysts that release thousands of motile sporozoites.",
      "Sporozoites migrate to and lodge inside mosquito salivary glands.",
      "When the mosquito bites a human host, sporozoites are injected with saliva directly into bloodstream, rapidly targeting hepatocytes (liver cells)."
    ],
    "hinglishMentorNote": "Bade Bhai Mentor Tip: Human me infect karne wali Plasmodium ki stage Sporozoite hoti hai jo mosquito ke salivary glands me hoti hai. Isliye Option (A) bilkul sahi answer hai.",
    "shortcutTrick": "Shortcut / Exam Trick: Infectious stage to humans = Sporozoite."
  },
  {
    "id": "rp-neet07-q181",
    "track": "NEET",
    "subject": "Biology",
    "chapterId": "neet-set07-181",
    "chapterName": "Health & Disease",
    "ncertRef": "NCERT 2026-27 (Health & Disease)",
    "yearTag": "NEET 2022",
    "format": "MCQ",
    "difficulty": "Easy",
    "prompt": "In the human adaptive immune system, humoral immunity (antibody-mediated) and cell-mediated immunity (CMI) are mediated respectively by:",
    "options": [
      "B-lymphocytes (producing antibodies) and T-lymphocytes",
      "T-lymphocytes and B-lymphocytes",
      "Neutrophils and Basophils",
      "Erythrocytes and Thrombocytes"
    ],
    "correctIndex": 0,
    "solutionSteps": [
      "Humoral immune response is mediated by B-lymphocytes which differentiate into plasma cells that secrete circulating antibody molecules (immunoglobulins) into blood and lymph.",
      "Cell-mediated immunity (CMI) is mediated by T-lymphocytes (cytotoxic CD8^+ T cells and helper CD4^+ T cells) that destroy infected cells directly and are responsible for graft rejection."
    ],
    "hinglishMentorNote": "Bade Bhai Mentor Tip: Humoral immunity B-cells (antibodies) se aur Cell-mediated immunity T-cells se chalti hai. Isliye Option (A) bilkul sahi answer hai.",
    "shortcutTrick": "Shortcut / Exam Trick: Humoral = B-lymphocytes; Cell-mediated = T-lymphocytes."
  },
  {
    "id": "rp-neet07-q182",
    "track": "NEET",
    "subject": "Biology",
    "chapterId": "neet-set07-182",
    "chapterName": "Health & Disease",
    "ncertRef": "NCERT 2026-27 (Health & Disease)",
    "yearTag": "NEET 2020",
    "format": "MCQ",
    "difficulty": "Moderate",
    "prompt": "Primary lymphoid organs where immature lymphocytes mature and differentiate into antigen-sensitive lymphocytes are:",
    "options": [
      "Bone marrow and Thymus",
      "Spleen and Lymph nodes",
      "Tonsils and Peyer patches",
      "Appendix and MALT"
    ],
    "correctIndex": 0,
    "solutionSteps": [
      "Primary lymphoid organs are sites where immature stem-cell lymphocytes differentiate and mature into immunocompetent, antigen-sensitive lymphocytes: Bone marrow (for B and T cell origin, B cell maturation) and Thymus (for T cell maturation).",
      "Secondary lymphoid organs (Spleen, Lymph nodes, Peyer patches, MALT) are sites where mature lymphocytes interact with antigens and proliferate."
    ],
    "hinglishMentorNote": "Bade Bhai Mentor Tip: Primary lymphoid organs Bone marrow aur Thymus hote hain jahan lymphocytes mature hote hain. Isliye Option (A) bilkul sahi answer hai.",
    "shortcutTrick": "Shortcut / Exam Trick: Primary lymphoid organs = Bone marrow & Thymus."
  },
  {
    "id": "rp-neet07-q183",
    "track": "NEET",
    "subject": "Biology",
    "chapterId": "neet-set07-183",
    "chapterName": "Health & Disease",
    "ncertRef": "NCERT 2026-27 (Health & Disease)",
    "yearTag": "NEET 2021",
    "format": "MCQ",
    "difficulty": "Tough",
    "prompt": "Morphine, a potent analgesic, and its diacetylated derivative heroin (smack) are opioid drugs extracted from the latex of:",
    "options": [
      "Opium poppy (Papaver somniferum)",
      "Cannabis sativa (Hemp plant)",
      "Atropa belladonna",
      "Erythroxylum coca"
    ],
    "correctIndex": 0,
    "solutionSteps": [
      "Morphine is a natural plant alkaloid extracted from the milky latex of unripened capsules of opium poppy (Papaver somniferum).",
      "Acetylation of morphine with acetic anhydride yields diacetylmorphine, commonly known as heroin or smack.",
      "Opioids bind to specific opioid receptors in central nervous system and gastrointestinal tract, acting as depressants."
    ],
    "hinglishMentorNote": "Bade Bhai Mentor Tip: Morphine aur Heroin Papaver somniferum (Opium poppy) ke latex se extract hote hain. Isliye Option (A) bilkul sahi answer hai.",
    "shortcutTrick": "Shortcut / Exam Trick: Opioids / Morphine / Heroin = Papaver somniferum."
  },
  {
    "id": "rp-neet07-q184",
    "track": "NEET",
    "subject": "Biology",
    "chapterId": "neet-set07-184",
    "chapterName": "Biotechnology",
    "ncertRef": "NCERT 2026-27 (Biotechnology)",
    "yearTag": "NEET 2022",
    "format": "MCQ",
    "difficulty": "Easy",
    "prompt": "In 1983, Eli Lilly an American company used recombinant DNA technology to produce human insulin (Humulin) by:",
    "options": [
      "Synthesizing separate DNA sequences for chains A and B, expressing them in E. coli, and combining them with disulfide bonds",
      "Synthesizing proinsulin and cleaving C-peptide chemically",
      "Extracting active insulin directly from pig pancreas",
      "Mutating human beta-cells"
    ],
    "correctIndex": 0,
    "solutionSteps": [
      "Proinsulin contains chains A, B, and an intervening connecting C-peptide which is excised during post-translational maturation.",
      "To bypass eukaryotic post-translational processing, Eli Lilly synthesized two separate artificial DNA sequences encoding chain A (21 amino acids) and chain B (30 amino acids).",
      "Expressed separately in E. coli, the two polypeptide chains were extracted, purified, and combined by forming inter-chain disulfide bridges."
    ],
    "hinglishMentorNote": "Bade Bhai Mentor Tip: Eli Lilly ne Chain A aur Chain B ko alag-alag E. coli me produce karke disulfide bonds se connect kiya tha. Isliye Option (A) bilkul sahi answer hai.",
    "shortcutTrick": "Shortcut / Exam Trick: Eli Lilly insulin = Chains A and B produced separately & joined by disulfide bonds."
  },
  {
    "id": "rp-neet07-q185",
    "track": "NEET",
    "subject": "Biology",
    "chapterId": "neet-set07-185",
    "chapterName": "Biotechnology",
    "ncertRef": "NCERT 2026-27 (Biotechnology)",
    "yearTag": "NEET 2023",
    "format": "MCQ",
    "difficulty": "Moderate",
    "prompt": "The first clinical gene therapy was administered in 1990 to a 4-year-old girl suffering from severe combined immunodeficiency (SCID) caused by deficiency of the enzyme:",
    "options": [
      "Adenosine Deaminase (ADA)",
      "Tyrosine kinase",
      "Alpha-1-antitrypsin",
      "Carbonic anhydrase"
    ],
    "correctIndex": 0,
    "solutionSteps": [
      "Adenosine deaminase (ADA) is crucial for purine metabolism and immune function; its deficiency causes accumulation of toxic deoxyadenosine, destroying T- and B-lymphocytes (SCID).",
      "In 1990, functional ADA cDNA was introduced into patient cultured lymphocytes using a retroviral vector, which were then infused back into her body."
    ],
    "hinglishMentorNote": "Bade Bhai Mentor Tip: First clinical gene therapy 1990 me ADA (Adenosine Deaminase) deficiency ke liye di gayi thi. Isliye Option (A) bilkul sahi answer hai.",
    "shortcutTrick": "Shortcut / Exam Trick: First gene therapy = ADA deficiency (1990)."
  },
  {
    "id": "rp-neet07-q186",
    "track": "NEET",
    "subject": "Biology",
    "chapterId": "neet-set07-186",
    "chapterName": "Animal Kingdom",
    "ncertRef": "NCERT 2026-27 (Animal Kingdom)",
    "yearTag": "NEET 2021",
    "format": "MCQ",
    "difficulty": "Tough",
    "prompt": "Pneumatic (long, hollow, air-cavity containing) bones that reduce body weight for aerial flight are characteristic of:",
    "options": [
      "Class Aves (Birds like Columba, Neophron, Corvus)",
      "Class Mammalia (Bats)",
      "Class Reptilia (Chameleons)",
      "Class Amphibia (Frogs)"
    ],
    "correctIndex": 0,
    "solutionSteps": [
      "Birds possess pneumatic bones, where heavy bone marrow in long bones is replaced by air spaces connected to the respiratory air sacs.",
      "This lightens the skeleton significantly while maintaining structural rigidity for flight."
    ],
    "hinglishMentorNote": "Bade Bhai Mentor Tip: Pneumatic (hollow air-filled) bones Class Aves (Birds) ka flight adaptation feature hai. Isliye Option (A) bilkul sahi answer hai.",
    "shortcutTrick": "Shortcut / Exam Trick: Pneumatic bones = Class Aves (Birds)."
  },
  {
    "id": "rp-neet07-q187",
    "track": "NEET",
    "subject": "Biology",
    "chapterId": "neet-set07-187",
    "chapterName": "Animal Kingdom",
    "ncertRef": "NCERT 2026-27 (Animal Kingdom)",
    "yearTag": "NEET 2022",
    "format": "MCQ",
    "difficulty": "Easy",
    "prompt": "Cartilaginous fishes (Class Chondrichthyes, e.g. Scoliodon and Pristis) must swim constantly to avoid sinking primarily because they:",
    "options": [
      "Lack an air bladder (swim bladder) for hydrostatic buoyancy",
      "Have an asymmetric heterocercal tail",
      "Possess placoid scales",
      "Have operculum covering their gills"
    ],
    "correctIndex": 0,
    "solutionSteps": [
      "Unlike bony fishes (Osteichthyes), cartilaginous fishes (Chondrichthyes) do not possess a gas-filled swim bladder.",
      "Therefore, they lack hydrostatic neutral buoyancy and must swim continuously to generate hydrodynamic lift and avoid sinking to the seabed."
    ],
    "hinglishMentorNote": "Bade Bhai Mentor Tip: Chondrichthyes (cartilaginous fishes) me swim bladder missing hota hai, isliye unhe doobne se bachne ke liye constantly swim karna padta hai. Isliye Option (A) bilkul sahi answer hai.",
    "shortcutTrick": "Shortcut / Exam Trick: Chondrichthyes = No swim bladder => must swim constantly."
  },
  {
    "id": "rp-neet07-q188",
    "track": "NEET",
    "subject": "Biology",
    "chapterId": "neet-set07-188",
    "chapterName": "Structural Organisation",
    "ncertRef": "NCERT 2026-27 (Structural Organisation)",
    "yearTag": "NEET 2020",
    "format": "MCQ",
    "difficulty": "Moderate",
    "prompt": "In epithelial tissues, tight junctions, adhering junctions, and gap junctions function respectively to:",
    "options": [
      "Stop leakage across cells, cement neighboring cells, and facilitate rapid ion communication",
      "Cement cells, stop leakage, and secrete mucus",
      "Produce melanin, insulate axons, and filter blood",
      "Conduct impulses, prevent friction, and absorb water"
    ],
    "correctIndex": 0,
    "solutionSteps": [
      "Tight junctions: seal adjacent plasma membranes together, preventing leakage of substances across tissue layer.",
      "Adhering (anchoring) junctions: perform cementing to keep neighbouring cells firmly attached to each other.",
      "Gap junctions: facilitate intercellular cytoplasmic communication by connecting cytoplasm of adjacent cells for rapid transfer of ions, small molecules, and second messengers."
    ],
    "hinglishMentorNote": "Bade Bhai Mentor Tip: Tight junction = leak prevent; Adhering = cementing; Gap junction = ion communication. Isliye Option (A) bilkul sahi answer hai.",
    "shortcutTrick": "Shortcut / Exam Trick: Tight = stop leaks; Adhering = cement; Gap = communicate."
  },
  {
    "id": "rp-neet07-q189",
    "track": "NEET",
    "subject": "Biology",
    "chapterId": "neet-set07-189",
    "chapterName": "Breathing",
    "ncertRef": "NCERT 2026-27 (Breathing)",
    "yearTag": "NEET 2021",
    "format": "MCQ",
    "difficulty": "Tough",
    "prompt": "Vital Capacity (VC), the maximum volume of air a person can breathe in after a forced expiration, is mathematically equal to:",
    "options": [
      "ERV + TV + IRV (Expiratory Reserve + Tidal + Inspiratory Reserve Volume)",
      "TV + IRV only (Inspiratory Capacity)",
      "TLC - RV - TV",
      "ERV + RV (Functional Residual Capacity)"
    ],
    "correctIndex": 0,
    "solutionSteps": [
      "Vital capacity is the maximum volume of air an individual can exhale after a maximal inspiration, or inhale after maximal expiration.",
      "VC = ERV (approx 1100 mL) + TV (500 mL) + IRV (approx 3000 mL) ~= 4600 mL.",
      "(Total Lung Capacity TLC = VC + RV)."
    ],
    "hinglishMentorNote": "Bade Bhai Mentor Tip: Vital Capacity = ERV + TV + IRV (approx 4600 mL). Isliye Option (A) bilkul sahi answer hai.",
    "shortcutTrick": "Shortcut / Exam Trick: VC = ERV + TV + IRV."
  },
  {
    "id": "rp-neet07-q190",
    "track": "NEET",
    "subject": "Biology",
    "chapterId": "neet-set07-190",
    "chapterName": "Circulation",
    "ncertRef": "NCERT 2026-27 (Circulation)",
    "yearTag": "NEET 2022",
    "format": "MCQ",
    "difficulty": "Easy",
    "prompt": "Erythroblastosis foetalis (haemolytic disease of the newborn) can develop when:",
    "options": [
      "An Rh-negative mother carries an Rh-positive foetus during second or subsequent pregnancy",
      "An Rh-positive mother carries an Rh-negative foetus",
      "Both mother and foetus are Rh-negative",
      "Both mother and foetus are Rh-positive"
    ],
    "correctIndex": 0,
    "solutionSteps": [
      "During first delivery of an Rh^+ baby, maternal blood is exposed to fetal Rh antigens, producing anti-Rh antibodies (sensitization).",
      "During subsequent pregnancy with an Rh^+ fetus, maternal IgG anti-Rh antibodies cross the placenta into fetal circulation, destroying fetal RBCs.",
      "This causes severe hemolytic anemia, jaundice, and potential death (erythroblastosis foetalis)."
    ],
    "hinglishMentorNote": "Bade Bhai Mentor Tip: Erythroblastosis foetalis Rh- mother aur Rh+ baby ke case me second pregnancy me hoti hai. Isliye Option (A) bilkul sahi answer hai.",
    "shortcutTrick": "Shortcut / Exam Trick: Rh- mother + Rh+ second baby = Erythroblastosis foetalis."
  },
  {
    "id": "rp-neet07-q191",
    "track": "NEET",
    "subject": "Biology",
    "chapterId": "neet-set07-191",
    "chapterName": "Excretion",
    "ncertRef": "NCERT 2026-27 (Excretion)",
    "yearTag": "NEET 2020",
    "format": "MCQ",
    "difficulty": "Moderate",
    "prompt": "The mammalian kidney concentrates urine primarily through the counter-current mechanism operated between the:",
    "options": [
      "Two limbs of Henle loop and the two limbs of vasa recta",
      "PCT and DCT",
      "Bowman capsule and glomerulus",
      "Afferent and efferent arterioles"
    ],
    "correctIndex": 0,
    "solutionSteps": [
      "Flow of filtrate in two limbs of Henle loop is in opposite directions (counter-current).",
      "Flow of blood in the two limbs of capillary vasa recta is also in opposite directions.",
      "The proximity and counter-current flows create and maintain an osmolarity gradient from 300 mOsm/L in cortex to 1200 mOsm/L in inner medulla, allowing water reabsorption from collecting duct to produce concentrated urine."
    ],
    "hinglishMentorNote": "Bade Bhai Mentor Tip: Counter-current mechanism Henle loop aur vasa recta ke opposite flow se medullary gradient maintain karta hai. Isliye Option (A) bilkul sahi answer hai.",
    "shortcutTrick": "Shortcut / Exam Trick: Counter-current = Henle loop & Vasa recta."
  },
  {
    "id": "rp-neet07-q192",
    "track": "NEET",
    "subject": "Biology",
    "chapterId": "neet-set07-192",
    "chapterName": "Locomotion",
    "ncertRef": "NCERT 2026-27 (Locomotion)",
    "yearTag": "NEET 2021",
    "format": "MCQ",
    "difficulty": "Tough",
    "prompt": "Myasthenia gravis is an autoimmune disorder that affects neuromuscular junctions resulting in fatigue, muscle weakness, and paralysis. It is caused by autoantibodies targeting:",
    "options": [
      "Nicotinic acetylcholine (ACh) receptors on the post-synaptic muscle sarcolemma",
      "Voltage-gated calcium channels in axon terminal",
      "Myosin ATPase enzymes",
      "Troponin C binding sites"
    ],
    "correctIndex": 0,
    "solutionSteps": [
      "Myasthenia gravis is an autoimmune disease.",
      "The immune system produces autoantibodies against its own nicotinic acetylcholine receptors located at neuromuscular junctions.",
      "This blocks neuromuscular transmission, resulting in progressive muscle weakness, drooping eyelids (ptosis), and eventual respiratory failure."
    ],
    "hinglishMentorNote": "Bade Bhai Mentor Tip: Myasthenia gravis autoimmune disorder hai jisme ACh receptors ke khilaaf antibodies banti hain. Isliye Option (A) bilkul sahi answer hai.",
    "shortcutTrick": "Shortcut / Exam Trick: Myasthenia gravis = Autoimmune targeting ACh receptors."
  },
  {
    "id": "rp-neet07-q193",
    "track": "NEET",
    "subject": "Biology",
    "chapterId": "neet-set07-193",
    "chapterName": "Neural",
    "ncertRef": "NCERT 2026-27 (Neural)",
    "yearTag": "NEET 2022",
    "format": "MCQ",
    "difficulty": "Easy",
    "prompt": "The resting membrane potential of an axonal membrane (-70 mV) is actively maintained primarily by the Na+/K+ ATPase pump which expels and imports:",
    "options": [
      "3 Na+ ions outward for every 2 K+ ions inward into the cell",
      "2 Na+ ions outward for 3 K+ inward",
      "3 Na+ ions inward for 2 K+ outward",
      "Equal 1:1 exchange of Na+ and K+"
    ],
    "correctIndex": 0,
    "solutionSteps": [
      "The active electrogenic Na^+/K^+ ATPase pump uses 1 ATP molecule to transport 3 Na^+ ions out of the axoplasm while pumping 2 K^+ ions inside.",
      "This unequal net outward positive charge transfer, combined with high resting K^+ permeability (leak channels) and impermeable intracellular organic anions, establishes the negative resting potential of -70 mV."
    ],
    "hinglishMentorNote": "Bade Bhai Mentor Tip: Na+/K+ pump 3 Na+ bahar phenkta hai aur 2 K+ andar laata hai (3 Na+ out, 2 K+ in). Isliye Option (A) bilkul sahi answer hai.",
    "shortcutTrick": "Shortcut / Exam Trick: Na/K pump = 3 Na+ OUT, 2 K+ IN."
  },
  {
    "id": "rp-neet07-q194",
    "track": "NEET",
    "subject": "Biology",
    "chapterId": "neet-set07-194",
    "chapterName": "Endocrine",
    "ncertRef": "NCERT 2026-27 (Endocrine)",
    "yearTag": "NEET 2023",
    "format": "MCQ",
    "difficulty": "Moderate",
    "prompt": "The peptide hormone Erythropoietin (EPO), which stimulates the formation of red blood cells (erythropoiesis) in the bone marrow, is secreted primarily by:",
    "options": [
      "Juxtaglomerular cells of the kidney",
      "Adrenal cortex",
      "Anterior pituitary",
      "Thyroid gland"
    ],
    "correctIndex": 0,
    "solutionSteps": [
      "The juxtaglomerular apparatus of the kidney possesses specialized juxtaglomerular (JG) cells.",
      "In response to tissue hypoxia (low oxygen tension in renal arterial blood), JG cells secrete the peptide hormone erythropoietin (EPO).",
      "EPO travels through bloodstream to bone marrow, where it stimulates proerythroblasts to differentiate and proliferate, increasing RBC production."
    ],
    "hinglishMentorNote": "Bade Bhai Mentor Tip: Erythropoietin hormone kidney ki juxtaglomerular cells se nikalta hai aur RBC production (erythropoiesis) ko stimulate karta hai. Isliye Option (A) bilkul sahi answer hai.",
    "shortcutTrick": "Shortcut / Exam Trick: Erythropoietin (EPO) = Juxtaglomerular cells of kidney."
  },
  {
    "id": "rp-neet07-q195",
    "track": "NEET",
    "subject": "Biology",
    "chapterId": "neet-set07-195",
    "chapterName": "Reproduction",
    "ncertRef": "NCERT 2026-27 (Reproduction)",
    "yearTag": "NEET 2020",
    "format": "MCQ",
    "difficulty": "Tough",
    "prompt": "In the male human reproductive system, Leydig cells (interstitial cells) located in the connective tissue spaces outside seminiferous tubules are stimulated by:",
    "options": [
      "Luteinizing Hormone (LH) to synthesize and secrete androgens (testosterone)",
      "FSH to nourish developing sperms",
      "Prolactin to stimulate milk secretion",
      "Inhibin to stimulate spermatogenesis"
    ],
    "correctIndex": 0,
    "solutionSteps": [
      "Leydig cells lie in the interstitial spaces between seminiferous tubules.",
      "Luteinizing hormone (LH / Interstitial Cell Stimulating Hormone, ICSH) from anterior pituitary binds Leydig cell receptors, stimulating synthesis and secretion of androgens, primarily testosterone."
    ],
    "hinglishMentorNote": "Bade Bhai Mentor Tip: Leydig cells LH ke stimulation se Testosterone (androgens) synthesize karti hain. Isliye Option (A) bilkul sahi answer hai.",
    "shortcutTrick": "Shortcut / Exam Trick: LH stimulates Leydig cells => Testosterone."
  },
  {
    "id": "rp-neet07-q196",
    "track": "NEET",
    "subject": "Biology",
    "chapterId": "neet-set07-196",
    "chapterName": "Reproductive Health",
    "ncertRef": "NCERT 2026-27 (Reproductive Health)",
    "yearTag": "NEET 2021",
    "format": "MCQ",
    "difficulty": "Easy",
    "prompt": "In assisted reproductive technology (ART), when an in vitro fertilized zygote or early embryo is transferred into the female body, the threshold determining transfer into the Fallopian tube (ZIFT) versus Uterus (IUT) is:",
    "options": [
      "Embryo up to 8 blastomeres is transferred into Fallopian tube (ZIFT); more than 8 blastomeres into Uterus (IUT)",
      "Embryo up to 16 blastomeres into Fallopian tube; 32 into Uterus",
      "Embryo up to 4 blastomeres into Fallopian tube; 8 into Uterus",
      "Any stage can be transferred anywhere"
    ],
    "correctIndex": 0,
    "solutionSteps": [
      "In test-tube baby programs (IVF):",
      "Zygote or early embryo with up to 8 blastomeres is transferred into the fallopian tube, termed ZIFT (Zygote Intra-Fallopian Transfer).",
      "Embryos with MORE than 8 blastomeres are transferred directly into the uterus, termed IUT (Intra-Uterine Transfer), to complete further embryonic development."
    ],
    "hinglishMentorNote": "Bade Bhai Mentor Tip: Up to 8 blastomeres = Fallopian tube (ZIFT); More than 8 blastomeres = Uterus (IUT). Isliye Option (A) bilkul sahi answer hai.",
    "shortcutTrick": "Shortcut / Exam Trick: <= 8 blastomeres = ZIFT; > 8 blastomeres = IUT."
  },
  {
    "id": "rp-neet07-q197",
    "track": "NEET",
    "subject": "Biology",
    "chapterId": "neet-set07-197",
    "chapterName": "Evolution",
    "ncertRef": "NCERT 2026-27 (Evolution)",
    "yearTag": "NEET 2022",
    "format": "MCQ",
    "difficulty": "Moderate",
    "prompt": "The replacement of white-winged peppered moths (Biston betularia) by dark melanic forms in industrial areas of England post-industrialization is a classic demonstration of:",
    "options": [
      "Natural selection favoring melanic variants due to camouflage on soot-covered tree trunks",
      "Lamarckian inheritance of acquired characters",
      "Artificial selection by humans",
      "Genetic drift due to founder effect"
    ],
    "correctIndex": 0,
    "solutionSteps": [
      "Before industrialization, white-winged moths were camouflaged against light lichen-covered tree trunks, while rare melanic moths were easily spotted and predated by birds.",
      "Post-industrial soot killed lichens and darkened tree bark.",
      "Dark melanic moths became camouflaged and survived, whereas white moths were heavily predated.",
      "The proportion of melanic moths increased dramatically, demonstrating natural selection."
    ],
    "hinglishMentorNote": "Bade Bhai Mentor Tip: Industrial melanism Natural Selection ka direct natural proof hai. Isliye Option (A) bilkul sahi answer hai.",
    "shortcutTrick": "Shortcut / Exam Trick: Industrial melanism = Natural selection (Biston betularia)."
  },
  {
    "id": "rp-neet07-q198",
    "track": "NEET",
    "subject": "Biology",
    "chapterId": "neet-set07-198",
    "chapterName": "Health & Disease",
    "ncertRef": "NCERT 2026-27 (Health & Disease)",
    "yearTag": "NEET 2020",
    "format": "MCQ",
    "difficulty": "Tough",
    "prompt": "Which class of immunoglobulins is primarily responsible for mediating immediate hypersensitivity (allergic) reactions like hay fever and asthma?",
    "options": [
      "Immunoglobulin E (IgE)",
      "Immunoglobulin G (IgG)",
      "Immunoglobulin M (IgM)",
      "Immunoglobulin A (IgA)"
    ],
    "correctIndex": 0,
    "solutionSteps": [
      "Allergens (e.g. pollen, dust mites) stimulate B-cells to produce IgE antibodies.",
      "IgE binds with high affinity to Fc receptors on the surface of tissue mast cells and basophils.",
      "Subsequent exposure to allergen cross-links membrane-bound IgE, triggering immediate degranulation and release of histamine and serotonin, causing allergic inflammation."
    ],
    "hinglishMentorNote": "Bade Bhai Mentor Tip: Allergic reactions me IgE antibodies mast cells se histamine release karwati hain. Isliye Option (A) bilkul sahi answer hai.",
    "shortcutTrick": "Shortcut / Exam Trick: Allergic reactions = IgE antibodies."
  },
  {
    "id": "rp-neet07-q199",
    "track": "NEET",
    "subject": "Biology",
    "chapterId": "neet-set07-199",
    "chapterName": "Health & Disease",
    "ncertRef": "NCERT 2026-27 (Health & Disease)",
    "yearTag": "NEET 2021",
    "format": "MCQ",
    "difficulty": "Easy",
    "prompt": "ELISA (Enzyme-Linked Immunosorbent Assay), routinely used as a preliminary screening test for HIV infection, is based on the principle of:",
    "options": [
      "Antigen-antibody interaction",
      "DNA amplification by thermal cycling",
      "Protein gel denaturation",
      "Chromatographic differential migration"
    ],
    "correctIndex": 0,
    "solutionSteps": [
      "ELISA is based on specific binding between an antigen and its complementary antibody.",
      "In HIV testing, either viral antigens (e.g. p24) or patient serum antibodies against HIV are captured on a solid microtiter plate and detected using an enzyme-linked secondary antibody that produces a color change upon substrate addition."
    ],
    "hinglishMentorNote": "Bade Bhai Mentor Tip: ELISA Antigen-Antibody interaction ke principle par based diagnostic technique hai. Isliye Option (A) bilkul sahi answer hai.",
    "shortcutTrick": "Shortcut / Exam Trick: ELISA principle = Antigen-Antibody interaction."
  },
  {
    "id": "rp-neet07-q200",
    "track": "NEET",
    "subject": "Biology",
    "chapterId": "neet-set07-200",
    "chapterName": "Biotechnology",
    "ncertRef": "NCERT 2026-27 (Biotechnology)",
    "yearTag": "NEET 2022",
    "format": "MCQ",
    "difficulty": "Moderate",
    "prompt": "The first transgenic cow \"Rosie\" produced in 1997 was genetically engineered to produce human protein-enriched milk containing 2.4 g/L of:",
    "options": [
      "Human alpha-lactalbumin",
      "Alpha-1-antitrypsin",
      "Human growth hormone",
      "Tissue plasminogen activator (tPA)"
    ],
    "correctIndex": 0,
    "solutionSteps": [
      "Rosie was the first transgenic cow produced in 1997.",
      "Her milk contained the human gene for alpha-lactalbumin, producing 2.4 grams of human alpha-lactalbumin protein per liter.",
      "This made the milk nutritionally far more balanced and suitable for human babies than natural bovine milk."
    ],
    "hinglishMentorNote": "Bade Bhai Mentor Tip: Transgenic cow Rosie ke milk me 2.4 g/L human alpha-lactalbumin protein present tha. Isliye Option (A) bilkul sahi answer hai.",
    "shortcutTrick": "Shortcut / Exam Trick: Transgenic cow Rosie = Human alpha-lactalbumin (2.4 g/L)."
  }
];
