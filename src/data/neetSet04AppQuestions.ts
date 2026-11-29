import { Question } from '../types';

export const NEET_SET_04_APP_QUESTIONS: Question[] = 
[
  {
    "id": "rp-neet04-q001",
    "track": "NEET",
    "subject": "Physics",
    "chapterId": "neet-set04-1",
    "chapterName": "Units & Dimensions - Viscosity",
    "ncertRef": "NCERT 2026-27 (Units & Dimensions - Viscosity)",
    "yearTag": "NEET 2021",
    "format": "MCQ",
    "difficulty": "Easy",
    "prompt": "The dimensional formula of the coefficient of viscosity (eta) is:",
    "options": [
      "[M L^-1 T^-1]",
      "[M L T^-1]",
      "[M L^-1 T^-2]",
      "[M L^2 T^-1]"
    ],
    "correctIndex": 0,
    "solutionSteps": [
      "Viscous force F = 6 pi eta r v => eta = F / (6 pi r v).",
      "Dimensions: [M L T^-2] / ([L] * [L T^-1]) = [M L^-1 T^-1]."
    ],
    "hinglishMentorNote": "Viscosity coefficient ka dimension [M L^-1 T^-1] hamesha pucha jata hai. Isliye Option (A) bilkul sahi answer hai.",
    "shortcutTrick": "eta = [M L^-1 T^-1]."
  },
  {
    "id": "rp-neet04-q002",
    "track": "NEET",
    "subject": "Physics",
    "chapterId": "neet-set04-2",
    "chapterName": "Kinematics - Max Height Velocity",
    "ncertRef": "NCERT 2026-27 (Kinematics - Max Height Velocity)",
    "yearTag": "NEET 2022",
    "format": "MCQ",
    "difficulty": "Moderate",
    "prompt": "A projectile is fired from the ground with speed u at an angle theta to the horizontal. At the highest point of its trajectory, its speed is u/2. The angle of projection theta is:",
    "options": [
      "60 deg",
      "30 deg",
      "45 deg",
      "90 deg"
    ],
    "correctIndex": 0,
    "solutionSteps": [
      "At highest point, vertical velocity v_y = 0, so speed is purely horizontal: v = u cos(theta).",
      "Given u cos(theta) = u/2 => cos(theta) = 1/2 => theta = 60 deg."
    ],
    "hinglishMentorNote": "Topmost point par vertical speed zero hoti hai, bas u cos(theta) bachti hai. Isliye Option (A) bilkul sahi answer hai.",
    "shortcutTrick": "cos(theta) = 1/2 => theta = 60 deg."
  },
  {
    "id": "rp-neet04-q003",
    "track": "NEET",
    "subject": "Physics",
    "chapterId": "neet-set04-3",
    "chapterName": "Kinematics - Balloon Dropped Stone",
    "ncertRef": "NCERT 2026-27 (Kinematics - Balloon Dropped Stone)",
    "yearTag": "NEET 2020",
    "format": "MCQ",
    "difficulty": "Tough",
    "prompt": "A balloon is ascending vertically with a constant velocity of 10 m/s. When it is at a height of 75 m from the ground, a stone is dropped from it. The time taken by the stone to reach the ground is: (g = 10 m/s^2)",
    "options": [
      "5 s",
      "3 s",
      "4 s",
      "6 s"
    ],
    "correctIndex": 0,
    "solutionSteps": [
      "Initial velocity of stone u = +10 m/s (upward), displacement s = -75 m, a = -g = -10 m/s^2.",
      "Using s = u t + (1/2) a t^2 => -75 = 10 t - 5 t^2 => 5 t^2 - 10 t - 75 = 0 => t^2 - 2 t - 15 = 0.",
      "Factorizing: (t - 5)(t + 3) = 0 => t = 5 s."
    ],
    "hinglishMentorNote": "Ascending balloon se stone drop karne par uske paas balloon ki upward velocity hoti hai. Isliye Option (A) bilkul sahi answer hai.",
    "shortcutTrick": "t^2 - 2t - 15 = 0 => t = 5 s."
  },
  {
    "id": "rp-neet04-q004",
    "track": "NEET",
    "subject": "Physics",
    "chapterId": "neet-set04-4",
    "chapterName": "Laws of Motion - Conservation of Momentum",
    "ncertRef": "NCERT 2026-27 (Laws of Motion - Conservation of Momentum)",
    "yearTag": "NEET 2021",
    "format": "MCQ",
    "difficulty": "Easy",
    "prompt": "A body of mass 3 kg, initially at rest, explodes into three fragments of masses 1 kg, 1 kg and 1 kg. Two fragments fly off perpendicular to each other with speeds 9 m/s and 12 m/s respectively. The speed of the third fragment is:",
    "options": [
      "15 m/s",
      "21 m/s",
      "12 m/s",
      "3 m/s"
    ],
    "correctIndex": 0,
    "solutionSteps": [
      "Initial momentum = 0. Momentum of first two fragments are p1 = 1*9 = 9 kg m/s and p2 = 1*12 = 12 kg m/s (mutually perpendicular).",
      "Resultant of p1 and p2 = sqrt(9^2 + 12^2) = 15 kg m/s.",
      "For conservation of total momentum, third fragment must have p3 = 15 kg m/s. Speed v3 = p3 / m3 = 15 / 1 = 15 m/s."
    ],
    "hinglishMentorNote": "Perpendicular vectors 9 aur 12 ka resultant pythagorean triplet se seedhe 15 hota hai. Isliye Option (A) bilkul sahi answer hai.",
    "shortcutTrick": "p_net = sqrt(9^2 + 12^2) = 15 m/s."
  },
  {
    "id": "rp-neet04-q005",
    "track": "NEET",
    "subject": "Physics",
    "chapterId": "neet-set04-5",
    "chapterName": "Laws of Motion - Rocket Propulsion",
    "ncertRef": "NCERT 2026-27 (Laws of Motion - Rocket Propulsion)",
    "yearTag": "NEET 2022",
    "format": "MCQ",
    "difficulty": "Moderate",
    "prompt": "A rocket of initial mass 6000 kg ejects exhaust gases with a constant relative speed of 1000 m/s. In order to give the rocket an initial upward acceleration of 20 m/s^2, the rate of fuel consumption (dm/dt) must be: (g = 10 m/s^2)",
    "options": [
      "180 kg/s",
      "120 kg/s",
      "60 kg/s",
      "240 kg/s"
    ],
    "correctIndex": 0,
    "solutionSteps": [
      "Upward thrust F_th - m g = m a => F_th = m (g + a) = 6000 * (10 + 20) = 180,000 N.",
      "Thrust F_th = v_rel * (dm/dt) => 180,000 = 1000 * (dm/dt) => dm/dt = 180 kg/s."
    ],
    "hinglishMentorNote": "Thrust force = v_rel * (dm/dt). Rocket ko accelerate karne ke liye gravity + acceleration dono overcome karna padta hai. Isliye Option (A) bilkul sahi answer hai.",
    "shortcutTrick": "dm/dt = m(g + a) / v_rel = 6000 * 30 / 1000 = 180 kg/s."
  },
  {
    "id": "rp-neet04-q006",
    "track": "NEET",
    "subject": "Physics",
    "chapterId": "neet-set04-6",
    "chapterName": "Work, Energy & Power - Power Formula",
    "ncertRef": "NCERT 2026-27 (Work, Energy & Power - Power Formula)",
    "yearTag": "NEET 2023",
    "format": "MCQ",
    "difficulty": "Tough",
    "prompt": "An engine pumps water continuously through a hose with speed v. If m is the mass per unit length of the water jet, the rate at which kinetic energy is imparted to the water is:",
    "options": [
      "(1/2) m v^3",
      "(1/2) m v^2",
      "m v^3",
      "(1/2) m^2 v^2"
    ],
    "correctIndex": 0,
    "solutionSteps": [
      "Mass delivered per second dm/dt = m * v (where m is mass per unit length).",
      "Rate of kinetic energy = (1/2) (dm/dt) v^2 = (1/2) (m v) v^2 = (1/2) m v^3."
    ],
    "hinglishMentorNote": "Rate of KE delivered to water jet is proportional to v^3! Isliye Option (A) bilkul sahi answer hai.",
    "shortcutTrick": "Power = (1/2) (dm/dt) v^2 = (1/2) m v^3."
  },
  {
    "id": "rp-neet04-q007",
    "track": "NEET",
    "subject": "Physics",
    "chapterId": "neet-set04-7",
    "chapterName": "Work, Energy & Power - Spring Compression",
    "ncertRef": "NCERT 2026-27 (Work, Energy & Power - Spring Compression)",
    "yearTag": "NEET 2020",
    "format": "MCQ",
    "difficulty": "Easy",
    "prompt": "A block of mass m moving with speed v on a smooth horizontal surface collides with a light horizontal spring of spring constant k. The maximum compression of the spring is:",
    "options": [
      "v * sqrt(m / k)",
      "v * sqrt(k / m)",
      "sqrt(m v / k)",
      "m v^2 / k"
    ],
    "correctIndex": 0,
    "solutionSteps": [
      "By conservation of mechanical energy: Initial KE = Maximum spring potential energy.",
      "(1/2) m v^2 = (1/2) k x_max^2 => x_max = v * sqrt(m / k)."
    ],
    "hinglishMentorNote": "Smooth surface par saari kinetic energy spring potential energy (1/2 k x^2) me convert hoti hai. Isliye Option (A) bilkul sahi answer hai.",
    "shortcutTrick": "x = v * sqrt(m/k)."
  },
  {
    "id": "rp-neet04-q008",
    "track": "NEET",
    "subject": "Physics",
    "chapterId": "neet-set04-8",
    "chapterName": "Rotational Motion - Angular Momentum Conservation",
    "ncertRef": "NCERT 2026-27 (Rotational Motion - Angular Momentum Conservation)",
    "yearTag": "NEET 2022",
    "format": "MCQ",
    "difficulty": "Moderate",
    "prompt": "A circular disc of moment of inertia I1 rotates with angular velocity omega1 about a frictionless vertical axis. Another disc of moment of inertia I2, initially at rest, is dropped coaxially onto the first disc. The final common angular velocity is:",
    "options": [
      "(I1 * omega1) / (I1 + I2)",
      "(I2 * omega1) / (I1 + I2)",
      "omega1",
      "sqrt(I1 / (I1 + I2)) * omega1"
    ],
    "correctIndex": 0,
    "solutionSteps": [
      "No external torque acts on the system about the rotation axis, so angular momentum is conserved.",
      "L_initial = L_final => I1 * omega1 = (I1 + I2) * omega_final => omega_final = (I1 * omega1) / (I1 + I2)."
    ],
    "hinglishMentorNote": "Jab external torque tau_ext = 0 ho toh Angular Momentum conserved rehta hai. Isliye Option (A) bilkul sahi answer hai.",
    "shortcutTrick": "omega = I1 omega1 / (I1 + I2)."
  },
  {
    "id": "rp-neet04-q009",
    "track": "NEET",
    "subject": "Physics",
    "chapterId": "neet-set04-9",
    "chapterName": "Rotational Motion - Ring vs Disc Moment of Inertia",
    "ncertRef": "NCERT 2026-27 (Rotational Motion - Ring vs Disc Moment of Inertia)",
    "yearTag": "NEET 2021",
    "format": "MCQ",
    "difficulty": "Tough",
    "prompt": "The ratio of radius of gyration of a circular ring of radius R to that of a circular disc of the same radius R, each about its transverse central axis, is:",
    "options": [
      "sqrt(2) : 1",
      "1 : sqrt(2)",
      "2 : 1",
      "1 : 2"
    ],
    "correctIndex": 0,
    "solutionSteps": [
      "For a ring about central axis: I = M k1^2 = M R^2 => k1 = R.",
      "For a disc about central axis: I = M k2^2 = (1/2) M R^2 => k2 = R / sqrt(2).",
      "Ratio k1 / k2 = R / (R / sqrt(2)) = sqrt(2) / 1 = sqrt(2) : 1."
    ],
    "hinglishMentorNote": "Ring ka k = R, Disc ka k = R/sqrt(2). Ratio hamesha sqrt(2) : 1 hota hai. Isliye Option (A) bilkul sahi answer hai.",
    "shortcutTrick": "k_ring / k_disc = sqrt(2) : 1."
  },
  {
    "id": "rp-neet04-q010",
    "track": "NEET",
    "subject": "Physics",
    "chapterId": "neet-set04-10",
    "chapterName": "Gravitation - Escape Velocity Formula",
    "ncertRef": "NCERT 2026-27 (Gravitation - Escape Velocity Formula)",
    "yearTag": "NEET 2023",
    "format": "MCQ",
    "difficulty": "Easy",
    "prompt": "The escape velocity of a body from the surface of Earth is v_e. If a planet has twice the radius of Earth and four times the mass of Earth, the escape velocity from that planet will be:",
    "options": [
      "sqrt(2) v_e",
      "2 v_e",
      "v_e / sqrt(2)",
      "4 v_e"
    ],
    "correctIndex": 0,
    "solutionSteps": [
      "Escape velocity v_e = sqrt(2 G M / R).",
      "For the new planet: v_e_new = sqrt(2 G (4 M) / (2 R)) = sqrt(2 * (2 G M / R)) = sqrt(2) * v_e."
    ],
    "hinglishMentorNote": "v_e proportional to sqrt(M / R). M 4x aur R 2x hone par factor sqrt(4/2) = sqrt(2) banega. Isliye Option (A) bilkul sahi answer hai.",
    "shortcutTrick": "v_new = sqrt(4/2) * v_e = sqrt(2) v_e."
  },
  {
    "id": "rp-neet04-q011",
    "track": "NEET",
    "subject": "Physics",
    "chapterId": "neet-set04-11",
    "chapterName": "Gravitation - Weight at Depth",
    "ncertRef": "NCERT 2026-27 (Gravitation - Weight at Depth)",
    "yearTag": "NEET 2020",
    "format": "MCQ",
    "difficulty": "Moderate",
    "prompt": "A body weighs 200 N on the surface of the Earth. How much will it weigh halfway down to the centre of the Earth? (Assume uniform Earth density)",
    "options": [
      "100 N",
      "50 N",
      "150 N",
      "Zero"
    ],
    "correctIndex": 0,
    "solutionSteps": [
      "Acceleration due to gravity at depth d is g_d = g * (1 - d / R).",
      "At halfway down, d = R / 2 => g_d = g * (1 - 1/2) = g / 2.",
      "Weight W_d = m g_d = W / 2 = 200 / 2 = 100 N."
    ],
    "hinglishMentorNote": "Depth d ke sath g linearly decrease hota hai: g(1 - d/R). Aadha andar jaane par weight aadha (100 N) ho jayega. Isliye Option (A) bilkul sahi answer hai.",
    "shortcutTrick": "W_depth = 200 * (1 - 0.5) = 100 N."
  },
  {
    "id": "rp-neet04-q012",
    "track": "NEET",
    "subject": "Physics",
    "chapterId": "neet-set04-12",
    "chapterName": "Properties of Solids - Young Modulus Graph",
    "ncertRef": "NCERT 2026-27 (Properties of Solids - Young Modulus Graph)",
    "yearTag": "NEET 2021",
    "format": "MCQ",
    "difficulty": "Tough",
    "prompt": "In the stress-strain curve for a metallic wire within the linear elastic limit, the slope of the curve represents:",
    "options": [
      "Young modulus of elasticity",
      "Bulk modulus",
      "Modulus of rigidity",
      "Poisson ratio"
    ],
    "correctIndex": 0,
    "solutionSteps": [
      "By Hooke law: Stress = Y * Strain.",
      "Slope of Stress vs Strain curve = Stress / Strain = Young modulus (Y)."
    ],
    "hinglishMentorNote": "Stress-strain graph ki slope linear region me Young modulus Y hoti hai. Isliye Option (A) bilkul sahi answer hai.",
    "shortcutTrick": "Slope of Stress-Strain = Young modulus."
  },
  {
    "id": "rp-neet04-q013",
    "track": "NEET",
    "subject": "Physics",
    "chapterId": "neet-set04-13",
    "chapterName": "Properties of Fluids - Capillary Rise Height",
    "ncertRef": "NCERT 2026-27 (Properties of Fluids - Capillary Rise Height)",
    "yearTag": "NEET 2022",
    "format": "MCQ",
    "difficulty": "Easy",
    "prompt": "In a capillary tube of radius r, water rises to a height h. If the radius of the capillary tube is halved (r/2), the height to which water rises in it will be:",
    "options": [
      "2 h",
      "h / 2",
      "4 h",
      "h"
    ],
    "correctIndex": 0,
    "solutionSteps": [
      "Capillary rise formula: h = (2 T cos(theta)) / (r rho g).",
      "Height h is inversely proportional to radius r (Jurin law): h * r = constant.",
      "If radius becomes r/2, height becomes 2 h."
    ],
    "hinglishMentorNote": "Capillary tube jitna patla hoga, paani utna zyada uncha chadhhega (h proportional to 1/r). Isliye Option (A) bilkul sahi answer hai.",
    "shortcutTrick": "h1 r1 = h2 r2 => h_new = 2 h."
  },
  {
    "id": "rp-neet04-q014",
    "track": "NEET",
    "subject": "Physics",
    "chapterId": "neet-set04-14",
    "chapterName": "Properties of Fluids - Terminal Velocity",
    "ncertRef": "NCERT 2026-27 (Properties of Fluids - Terminal Velocity)",
    "yearTag": "NEET 2023",
    "format": "MCQ",
    "difficulty": "Moderate",
    "prompt": "Two small spherical metal balls of radii r1 and r2 (r1 / r2 = 1 / 2) fall through a viscous liquid. The ratio of their terminal velocities (v1 / v2) is:",
    "options": [
      "1 / 4",
      "1 / 2",
      "1 / 8",
      "2 / 1"
    ],
    "correctIndex": 0,
    "solutionSteps": [
      "Terminal velocity v_t = (2/9) * r^2 * (rho - sigma) * g / eta.",
      "Terminal velocity is directly proportional to r^2: v_t proportional to r^2.",
      "Therefore, v1 / v2 = (r1 / r2)^2 = (1 / 2)^2 = 1 / 4."
    ],
    "hinglishMentorNote": "Terminal velocity radius ke square (r^2) ke proportional hoti hai! Isliye Option (A) bilkul sahi answer hai.",
    "shortcutTrick": "v1 / v2 = (1/2)^2 = 1/4."
  },
  {
    "id": "rp-neet04-q015",
    "track": "NEET",
    "subject": "Physics",
    "chapterId": "neet-set04-15",
    "chapterName": "Thermal Properties - Stefan Boltzmann Law",
    "ncertRef": "NCERT 2026-27 (Thermal Properties - Stefan Boltzmann Law)",
    "yearTag": "NEET 2021",
    "format": "MCQ",
    "difficulty": "Tough",
    "prompt": "A black body radiates heat energy at a rate E at temperature 27 deg C. If its temperature is increased to 327 deg C, the rate of heat radiation will be:",
    "options": [
      "16 E",
      "8 E",
      "4 E",
      "32 E"
    ],
    "correctIndex": 0,
    "solutionSteps": [
      "By Stefan-Boltzmann law, radiant power E proportional to T^4 (where T is in Kelvin).",
      "T1 = 27 + 273 = 300 K; T2 = 327 + 273 = 600 K.",
      "T2 / T1 = 600 / 300 = 2 => E2 / E1 = (T2 / T1)^4 = 2^4 = 16 => E2 = 16 E."
    ],
    "hinglishMentorNote": "Hamesha temperature ko Kelvin me convert karo! 300 K se 600 K double hua, toh 2^4 = 16 times. Isliye Option (A) bilkul sahi answer hai.",
    "shortcutTrick": "T doubled => Power increases by 2^4 = 16 times."
  },
  {
    "id": "rp-neet04-q016",
    "track": "NEET",
    "subject": "Physics",
    "chapterId": "neet-set04-16",
    "chapterName": "Thermodynamics - Isothermal vs Adiabatic Slope",
    "ncertRef": "NCERT 2026-27 (Thermodynamics - Isothermal vs Adiabatic Slope)",
    "yearTag": "NEET 2022",
    "format": "MCQ",
    "difficulty": "Easy",
    "prompt": "On a P-V indicator diagram, the ratio of the magnitude of the slope of an adiabatic curve to that of an isothermal curve for an ideal gas at the same state (P, V) is equal to:",
    "options": [
      "gamma (ratio of specific heats)",
      "1 / gamma",
      "gamma - 1",
      "1"
    ],
    "correctIndex": 0,
    "solutionSteps": [
      "For isothermal process: P V = constant => dP/dV = -P/V.",
      "For adiabatic process: P V^gamma = constant => dP/dV = -gamma (P/V).",
      "Ratio of adiabatic slope to isothermal slope = gamma."
    ],
    "hinglishMentorNote": "Adiabatic curve isothermal curve se gamma guna steeper (dhalwan) hota hai. Isliye Option (A) bilkul sahi answer hai.",
    "shortcutTrick": "Slope_ad / Slope_iso = gamma."
  },
  {
    "id": "rp-neet04-q017",
    "track": "NEET",
    "subject": "Physics",
    "chapterId": "neet-set04-17",
    "chapterName": "Kinetic Theory - Mean Free Path",
    "ncertRef": "NCERT 2026-27 (Kinetic Theory - Mean Free Path)",
    "yearTag": "NEET 2020",
    "format": "MCQ",
    "difficulty": "Moderate",
    "prompt": "The mean free path (lambda) of molecules of a gas having diameter d and number density n is given by:",
    "options": [
      "1 / (sqrt(2) * n * pi * d^2)",
      "1 / (2 * n * pi * d^2)",
      "sqrt(2) / (n * pi * d^2)",
      "1 / (sqrt(2) * n^2 * pi * d)"
    ],
    "correctIndex": 0,
    "solutionSteps": [
      "Standard Clausius-Boltzmann formula for mean free path: lambda = 1 / (sqrt(2) * n * pi * d^2).",
      "Here n is number of molecules per unit volume and d is molecular diameter."
    ],
    "hinglishMentorNote": "Mean free path lambda = 1 / (sqrt(2) * n * pi * d^2) NCERT ka direct formula question hai. Isliye Option (A) bilkul sahi answer hai.",
    "shortcutTrick": "lambda = 1 / (sqrt(2) n pi d^2)."
  },
  {
    "id": "rp-neet04-q018",
    "track": "NEET",
    "subject": "Physics",
    "chapterId": "neet-set04-18",
    "chapterName": "Oscillations - Simple Pendulum in Lift",
    "ncertRef": "NCERT 2026-27 (Oscillations - Simple Pendulum in Lift)",
    "yearTag": "NEET 2022",
    "format": "MCQ",
    "difficulty": "Tough",
    "prompt": "A simple pendulum has time period T on Earth. If it is placed in an elevator accelerating vertically UPWARD with acceleration a = g, its new time period will be:",
    "options": [
      "T / sqrt(2)",
      "T * sqrt(2)",
      "2 T",
      "T / 2"
    ],
    "correctIndex": 0,
    "solutionSteps": [
      "Time period T = 2 pi sqrt(L / g_eff).",
      "When elevator accelerates upward at a = g, effective gravity g_eff = g + a = 2 g.",
      "New time period T_new = 2 pi sqrt(L / 2g) = T / sqrt(2)."
    ],
    "hinglishMentorNote": "Lift upar accelerate kare toh g_eff = g + a ho jata hai, time period ghat jata hai. Isliye Option (A) bilkul sahi answer hai.",
    "shortcutTrick": "g_eff = 2g => T_new = T / sqrt(2)."
  },
  {
    "id": "rp-neet04-q019",
    "track": "NEET",
    "subject": "Physics",
    "chapterId": "neet-set04-19",
    "chapterName": "Waves - Organ Pipe Fundamental Frequencies",
    "ncertRef": "NCERT 2026-27 (Waves - Organ Pipe Fundamental Frequencies)",
    "yearTag": "NEET 2023",
    "format": "MCQ",
    "difficulty": "Easy",
    "prompt": "A closed organ pipe of length L1 and an open organ pipe of length L2 have the same fundamental frequency. The ratio of their lengths (L1 / L2) is:",
    "options": [
      "1 / 2",
      "2 / 1",
      "1 / 4",
      "1 / 1"
    ],
    "correctIndex": 0,
    "solutionSteps": [
      "Fundamental frequency of closed pipe: f_c = v / (4 L1).",
      "Fundamental frequency of open pipe: f_o = v / (2 L2).",
      "Given f_c = f_o => v / (4 L1) = v / (2 L2) => 4 L1 = 2 L2 => L1 / L2 = 2 / 4 = 1 / 2."
    ],
    "hinglishMentorNote": "Closed pipe ka fundamental v/(4L) aur Open pipe ka v/(2L) hota hai. Isliye Option (A) bilkul sahi answer hai.",
    "shortcutTrick": "L_closed / L_open = 1/2."
  },
  {
    "id": "rp-neet04-q020",
    "track": "NEET",
    "subject": "Physics",
    "chapterId": "neet-set04-20",
    "chapterName": "Electrostatics - Line Charge Electric Field",
    "ncertRef": "NCERT 2026-27 (Electrostatics - Line Charge Electric Field)",
    "yearTag": "NEET 2020",
    "format": "MCQ",
    "difficulty": "Moderate",
    "prompt": "The electric field magnitude E at a perpendicular distance r from an infinitely long straight wire carrying uniform linear charge density lambda is given by:",
    "options": [
      "lambda / (2 pi epsilon_0 r)",
      "lambda / (4 pi epsilon_0 r^2)",
      "lambda / (2 epsilon_0 r)",
      "2 lambda / (epsilon_0 r)"
    ],
    "correctIndex": 0,
    "solutionSteps": [
      "Applying Gauss law with a cylindrical Gaussian surface of radius r and length L:",
      "E * (2 pi r L) = q_in / epsilon_0 = (lambda L) / epsilon_0.",
      "E = lambda / (2 pi epsilon_0 r)."
    ],
    "hinglishMentorNote": "Infinite straight wire ka field E = lambda / (2 pi eps0 r) distance r ke inversely proportional hota hai. Isliye Option (A) bilkul sahi answer hai.",
    "shortcutTrick": "Line charge = lambda / (2 pi eps_0 r)."
  },
  {
    "id": "rp-neet04-q021",
    "track": "NEET",
    "subject": "Physics",
    "chapterId": "neet-set04-21",
    "chapterName": "Electrostatics - Electric Flux through Cube",
    "ncertRef": "NCERT 2026-27 (Electrostatics - Electric Flux through Cube)",
    "yearTag": "NEET 2022",
    "format": "MCQ",
    "difficulty": "Tough",
    "prompt": "A point charge q is placed at the centre of a face of a cube. The total electric flux passing through the cube is:",
    "options": [
      "q / (2 epsilon_0)",
      "q / epsilon_0",
      "q / (6 epsilon_0)",
      "q / (8 epsilon_0)"
    ],
    "correctIndex": 0,
    "solutionSteps": [
      "To enclose the charge completely by symmetry, we place an identical cube adjacent to this face.",
      "Now the charge q is at the common centre of the 2 cubes. Total flux through both cubes = q / epsilon_0.",
      "By symmetry, flux through each cube = (1/2) * (q / epsilon_0) = q / (2 epsilon_0)."
    ],
    "hinglishMentorNote": "Face centre par rakha charge 2 cubes me share hota hai, isliye flux = q / (2 epsilon_0). Corner par 8 cubes (q / 8 eps0). Isliye Option (A) bilkul sahi answer hai.",
    "shortcutTrick": "Face centre => Flux = q / (2 eps_0)."
  },
  {
    "id": "rp-neet04-q022",
    "track": "NEET",
    "subject": "Physics",
    "chapterId": "neet-set04-22",
    "chapterName": "Capacitance - Energy Stored in Capacitor",
    "ncertRef": "NCERT 2026-27 (Capacitance - Energy Stored in Capacitor)",
    "yearTag": "NEET 2021",
    "format": "MCQ",
    "difficulty": "Easy",
    "prompt": "A 20 muF capacitor is charged to a potential difference of 500 V. The electrostatic energy stored in it is:",
    "options": [
      "2.5 J",
      "5.0 J",
      "1.25 J",
      "0.25 J"
    ],
    "correctIndex": 0,
    "solutionSteps": [
      "Stored electrostatic energy U = (1/2) C V^2.",
      "U = 0.5 * (20 * 10^-6 F) * (500 V)^2 = 10^-5 * 250,000 = 2.5 J."
    ],
    "hinglishMentorNote": "Formula: U = 1/2 C V^2. Microfarad ko 10^-6 Farad me convert karna mat bhoolna. Isliye Option (A) bilkul sahi answer hai.",
    "shortcutTrick": "U = 0.5 * 20e-6 * 25e4 = 2.5 J."
  },
  {
    "id": "rp-neet04-q023",
    "track": "NEET",
    "subject": "Physics",
    "chapterId": "neet-set04-23",
    "chapterName": "Current Electricity - Drift Velocity & Current",
    "ncertRef": "NCERT 2026-27 (Current Electricity - Drift Velocity & Current)",
    "yearTag": "NEET 2022",
    "format": "MCQ",
    "difficulty": "Moderate",
    "prompt": "A copper wire carries a current I. If the radius of the wire is doubled while keeping the current I constant, the drift speed of electrons will:",
    "options": [
      "Decrease to one-fourth (v_d / 4)",
      "Double (2 v_d)",
      "Halve (v_d / 2)",
      "Remain unchanged"
    ],
    "correctIndex": 0,
    "solutionSteps": [
      "Current equation: I = n * A * e * v_d => v_d = I / (n * pi * r^2 * e).",
      "If radius r is doubled to 2 r, area A becomes 4 times: A_new = 4 A.",
      "Since current I is constant, v_d_new = v_d / 4."
    ],
    "hinglishMentorNote": "Drift velocity wire ke area ke inversely proportional hoti hai: v_d proportional to 1/r^2. Isliye Option (A) bilkul sahi answer hai.",
    "shortcutTrick": "Radius doubled => Area 4x => Drift speed 1/4th."
  },
  {
    "id": "rp-neet04-q024",
    "track": "NEET",
    "subject": "Physics",
    "chapterId": "neet-set04-24",
    "chapterName": "Current Electricity - Drift Velocity Formula",
    "ncertRef": "NCERT 2026-27 (Current Electricity - Drift Velocity Formula)",
    "yearTag": "NEET 2021",
    "format": "MCQ",
    "difficulty": "Tough",
    "prompt": "The drift velocity (v_d) of electrons in a metallic conductor subjected to an electric field E with relaxation time tau is:",
    "options": [
      "(e * E * tau) / m",
      "(m * tau) / (e * E)",
      "(e * E) / (m * tau)",
      "(e * tau) / (m * E)"
    ],
    "correctIndex": 0,
    "solutionSteps": [
      "Electric force on electron F = -e E => acceleration a = -e E / m.",
      "Average drift velocity v_d = a * tau = (e E tau) / m."
    ],
    "hinglishMentorNote": "Drift velocity v_d = e E tau / m direct NCERT formula hai. Isliye Option (A) bilkul sahi answer hai.",
    "shortcutTrick": "v_d = e E tau / m."
  },
  {
    "id": "rp-neet04-q025",
    "track": "NEET",
    "subject": "Physics",
    "chapterId": "neet-set04-25",
    "chapterName": "Magnetic Effects - Force between Parallel Currents",
    "ncertRef": "NCERT 2026-27 (Magnetic Effects - Force between Parallel Currents)",
    "yearTag": "NEET 2023",
    "format": "MCQ",
    "difficulty": "Easy",
    "prompt": "Two long, straight parallel wires separated by a distance d carry equal currents I in opposite directions. The magnetic force per unit length between them is:",
    "options": [
      "(mu_0 I^2) / (2 pi d), repulsive",
      "(mu_0 I^2) / (2 pi d), attractive",
      "(mu_0 I^2) / (4 pi d), repulsive",
      "(mu_0 I^2) / (pi d), attractive"
    ],
    "correctIndex": 0,
    "solutionSteps": [
      "Force per unit length between two parallel currents: F / L = (mu_0 I1 I2) / (2 pi d).",
      "Here I1 = I2 = I => F / L = (mu_0 I^2) / (2 pi d).",
      "Currents in opposite directions repel each other (like currents attract, unlike repel)."
    ],
    "hinglishMentorNote": "Opposite currents hamesha repel karti hain aur same direction ki currents attract karti hain. Isliye Option (A) bilkul sahi answer hai.",
    "shortcutTrick": "Opposite current = Repulsive, F/L = mu_0 I^2 / (2 pi d)."
  },
  {
    "id": "rp-neet04-q026",
    "track": "NEET",
    "subject": "Physics",
    "chapterId": "neet-set04-26",
    "chapterName": "Magnetic Effects - Toroid Magnetic Field",
    "ncertRef": "NCERT 2026-27 (Magnetic Effects - Toroid Magnetic Field)",
    "yearTag": "NEET 2022",
    "format": "MCQ",
    "difficulty": "Moderate",
    "prompt": "A toroid of mean radius r having N total turns carries a current I. The magnetic field B inside the empty space surrounded by the toroidal winding is:",
    "options": [
      "Zero",
      "(mu_0 N I) / (2 pi r)",
      "(mu_0 N I) / r",
      "Infinite"
    ],
    "correctIndex": 0,
    "solutionSteps": [
      "Applying Ampere circuital law: inside the open space surrounded by the toroid (inner empty region), enclosed current I_enclosed = 0.",
      "Hence, magnetic field B = 0 everywhere in the open interior and exterior space (field exists only inside the core of the toroid)."
    ],
    "hinglishMentorNote": "Toroid ke empty inner space aur exterior space me B = 0 hota hai, sirf core ke andar B = mu_0 n I hota hai. Isliye Option (A) bilkul sahi answer hai.",
    "shortcutTrick": "Toroid empty interior = B is ZERO."
  },
  {
    "id": "rp-neet04-q027",
    "track": "NEET",
    "subject": "Physics",
    "chapterId": "neet-set04-27",
    "chapterName": "Magnetism - Magnetic Susceptibility of Diamagnetic",
    "ncertRef": "NCERT 2026-27 (Magnetism - Magnetic Susceptibility of Diamagnetic)",
    "yearTag": "NEET 2020",
    "format": "MCQ",
    "difficulty": "Tough",
    "prompt": "The magnetic susceptibility (chi_m) of a diamagnetic substance is:",
    "options": [
      "Small and negative",
      "Small and positive",
      "Large and positive",
      "Zero"
    ],
    "correctIndex": 0,
    "solutionSteps": [
      "Diamagnetic substances are weakly repelled by magnetic fields.",
      "Their relative permeability mu_r is slightly less than 1 (0 <= mu_r < 1).",
      "Since chi_m = mu_r - 1, susceptibility is small and negative (-1 <= chi_m < 0) and independent of temperature."
    ],
    "hinglishMentorNote": "Diamagnetic = Small & Negative; Paramagnetic = Small & Positive; Ferromagnetic = Large & Positive. Isliye Option (A) bilkul sahi answer hai.",
    "shortcutTrick": "Diamagnetic = Small and negative."
  },
  {
    "id": "rp-neet04-q028",
    "track": "NEET",
    "subject": "Physics",
    "chapterId": "neet-set04-28",
    "chapterName": "EMI - Self Induced EMF",
    "ncertRef": "NCERT 2026-27 (EMI - Self Induced EMF)",
    "yearTag": "NEET 2022",
    "format": "MCQ",
    "difficulty": "Easy",
    "prompt": "When the current in an inductor of inductance 50 mH changes from 0 to 2 A in 0.01 s, the magnitude of induced electromotive force (EMF) is:",
    "options": [
      "10 V",
      "5 V",
      "20 V",
      "1 V"
    ],
    "correctIndex": 0,
    "solutionSteps": [
      "Induced EMF e = -L * (dI / dt).",
      "Magnitude |e| = L * (Delta I / Delta t) = (50 * 10^-3 H) * (2 A / 0.01 s) = 50 * 10^-3 * 200 = 10 V."
    ],
    "hinglishMentorNote": "Induced emf e = L (dI/dt). 50e-3 * 2 / 0.01 = 10 V. Isliye Option (A) bilkul sahi answer hai.",
    "shortcutTrick": "e = 0.05 * 200 = 10 V."
  },
  {
    "id": "rp-neet04-q029",
    "track": "NEET",
    "subject": "Physics",
    "chapterId": "neet-set04-29",
    "chapterName": "Alternating Current - Resonant Frequency",
    "ncertRef": "NCERT 2026-27 (Alternating Current - Resonant Frequency)",
    "yearTag": "NEET 2023",
    "format": "MCQ",
    "difficulty": "Moderate",
    "prompt": "In a series LCR circuit, L = 8.0 H, C = 0.5 muF and R = 100 ohm. The resonant angular frequency (omega_0) of the circuit is:",
    "options": [
      "500 rad/s",
      "250 rad/s",
      "1000 rad/s",
      "125 rad/s"
    ],
    "correctIndex": 0,
    "solutionSteps": [
      "Resonant angular frequency omega_0 = 1 / sqrt(L * C).",
      "L * C = 8.0 * (0.5 * 10^-6) = 4.0 * 10^-6 s^2.",
      "omega_0 = 1 / sqrt(4 * 10^-6) = 1 / (2 * 10^-3) = 1000 / 2 = 500 rad/s."
    ],
    "hinglishMentorNote": "Resonance condition: omega_0 = 1 / sqrt(LC). Resistance R ka resonant frequency par koi asar nahi hota. Isliye Option (A) bilkul sahi answer hai.",
    "shortcutTrick": "omega = 1 / sqrt(8 * 0.5e-6) = 1 / 2e-3 = 500 rad/s."
  },
  {
    "id": "rp-neet04-q030",
    "track": "NEET",
    "subject": "Physics",
    "chapterId": "neet-set04-30",
    "chapterName": "EM Waves - Speed of Light Relation",
    "ncertRef": "NCERT 2026-27 (EM Waves - Speed of Light Relation)",
    "yearTag": "NEET 2021",
    "format": "MCQ",
    "difficulty": "Tough",
    "prompt": "The speed of electromagnetic waves in a non-magnetic medium of relative permittivity epsilon_r = 4.0 and relative permeability mu_r = 1.0 is: (c = 3 * 10^8 m/s)",
    "options": [
      "1.5 * 10^8 m/s",
      "3.0 * 10^8 m/s",
      "0.75 * 10^8 m/s",
      "2.0 * 10^8 m/s"
    ],
    "correctIndex": 0,
    "solutionSteps": [
      "Refractive index of medium n = sqrt(mu_r * epsilon_r) = sqrt(1.0 * 4.0) = 2.",
      "Speed in medium v = c / n = (3 * 10^8 m/s) / 2 = 1.5 * 10^8 m/s."
    ],
    "hinglishMentorNote": "Medium me refractive index n = sqrt(mu_r * eps_r) hota hai. Speed v = c / n. Isliye Option (A) bilkul sahi answer hai.",
    "shortcutTrick": "n = sqrt(4) = 2 => v = c / 2 = 1.5 * 10^8 m/s."
  },
  {
    "id": "rp-neet04-q031",
    "track": "NEET",
    "subject": "Physics",
    "chapterId": "neet-set04-31",
    "chapterName": "Ray Optics - Focal Length of Lens in Liquid",
    "ncertRef": "NCERT 2026-27 (Ray Optics - Focal Length of Lens in Liquid)",
    "yearTag": "NEET 2022",
    "format": "MCQ",
    "difficulty": "Easy",
    "prompt": "A biconvex glass lens of refractive index 1.5 has focal length f in air. If it is completely immersed in water of refractive index 4/3, its new focal length becomes:",
    "options": [
      "4 f",
      "2 f",
      "f / 4",
      "3 f"
    ],
    "correctIndex": 0,
    "solutionSteps": [
      "By Lens Maker formula: 1/f_air = (1.5 - 1) * (2 / R) = 0.5 * (2 / R) = 1 / R => f_air = R.",
      "In water: 1/f_water = [(1.5 / (4/3)) - 1] * (2 / R) = [(9/8) - 1] * (2 / R) = (1/8) * (2 / R) = 1 / (4 R).",
      "Therefore, f_water = 4 R = 4 f_air."
    ],
    "hinglishMentorNote": "Glass lens (mu=1.5) ko water (mu=4/3) me immerse karne par focal length 4 guna badh jaati hai! Isliye Option (A) bilkul sahi answer hai.",
    "shortcutTrick": "Glass in water => f_water = 4 f_air."
  },
  {
    "id": "rp-neet04-q032",
    "track": "NEET",
    "subject": "Physics",
    "chapterId": "neet-set04-32",
    "chapterName": "Wave Optics - Brewster Angle",
    "ncertRef": "NCERT 2026-27 (Wave Optics - Brewster Angle)",
    "yearTag": "NEET 2020",
    "format": "MCQ",
    "difficulty": "Moderate",
    "prompt": "When an unpolarized light beam is incident from air onto the flat surface of a medium of refractive index mu at the Brewster angle i_p, the reflected and refracted rays are:",
    "options": [
      "Perpendicular to each other (angle between them = 90 deg)",
      "Parallel to each other",
      "Antiparallel to each other",
      "At an angle of 45 deg to each other"
    ],
    "correctIndex": 0,
    "solutionSteps": [
      "By Brewster law: tan(i_p) = mu = sin(i_p) / cos(i_p).",
      "By Snell law: sin(i_p) / sin(r) = mu => sin(r) = cos(i_p) = sin(90 deg - i_p) => r = 90 deg - i_p.",
      "Angle between reflected and refracted rays = 180 deg - (i_p + r) = 180 deg - 90 deg = 90 deg."
    ],
    "hinglishMentorNote": "Brewster polarization angle par reflected ray aur refracted ray mutually perpendicular (90 deg) hoti hain. Isliye Option (A) bilkul sahi answer hai.",
    "shortcutTrick": "Brewster angle => Reflected perpendicular to Refracted ray."
  },
  {
    "id": "rp-neet04-q033",
    "track": "NEET",
    "subject": "Physics",
    "chapterId": "neet-set04-33",
    "chapterName": "Dual Nature - De Broglie Kinetic Energy",
    "ncertRef": "NCERT 2026-27 (Dual Nature - De Broglie Kinetic Energy)",
    "yearTag": "NEET 2021",
    "format": "MCQ",
    "difficulty": "Tough",
    "prompt": "An electron of mass m and a proton of mass M (M >> m) have the same de Broglie wavelength. The ratio of their kinetic energies (K_electron / K_proton) is:",
    "options": [
      "M / m",
      "m / M",
      "sqrt(M / m)",
      "1"
    ],
    "correctIndex": 0,
    "solutionSteps": [
      "De Broglie wavelength lambda = h / sqrt(2 m K) => K = h^2 / (2 m lambda^2).",
      "Since lambda is same for both: K is inversely proportional to mass m.",
      "K_electron / K_proton = M / m."
    ],
    "hinglishMentorNote": "Same lambda ke liye Kinetic energy mass ke inversely proportional hoti hai: K_e / K_p = M / m. Isliye Option (A) bilkul sahi answer hai.",
    "shortcutTrick": "lambda same => K proportional to 1/m => K_e / K_p = M / m."
  },
  {
    "id": "rp-neet04-q034",
    "track": "NEET",
    "subject": "Physics",
    "chapterId": "neet-set04-34",
    "chapterName": "Atoms - Paschen Series Shortest Wavelength",
    "ncertRef": "NCERT 2026-27 (Atoms - Paschen Series Shortest Wavelength)",
    "yearTag": "NEET 2023",
    "format": "MCQ",
    "difficulty": "Easy",
    "prompt": "The wavelength of the first line (longest wavelength) of the Lyman series of hydrogen atom is lambda_L. The wavelength of the first line of the Balmer series is:",
    "options": [
      "(27 / 5) lambda_L",
      "(5 / 27) lambda_L",
      "(9 / 4) lambda_L",
      "(4 / 9) lambda_L"
    ],
    "correctIndex": 0,
    "solutionSteps": [
      "Lyman first line (2 -> 1): 1 / lambda_L = R * (1/1^2 - 1/2^2) = (3/4) R => lambda_L = 4 / (3 R).",
      "Balmer first line (3 -> 2): 1 / lambda_B = R * (1/2^2 - 1/3^2) = R * (1/4 - 1/9) = (5/36) R => lambda_B = 36 / (5 R).",
      "Ratio: lambda_B / lambda_L = (36 / 5 R) / (4 / 3 R) = (36 / 5) * (3 / 4) = 27 / 5 => lambda_B = (27 / 5) lambda_L."
    ],
    "hinglishMentorNote": "Lyman n1=1, n2=2; Balmer n1=2, n2=3. Ratio 27/5 direct solve hota hai. Isliye Option (A) bilkul sahi answer hai.",
    "shortcutTrick": "lambda_Balmer / lambda_Lyman = (36/5) / (4/3) = 27/5."
  },
  {
    "id": "rp-neet04-q035",
    "track": "NEET",
    "subject": "Physics",
    "chapterId": "neet-set04-35",
    "chapterName": "Semiconductors - Zener Diode Regulation",
    "ncertRef": "NCERT 2026-27 (Semiconductors - Zener Diode Regulation)",
    "yearTag": "NEET 2020",
    "format": "MCQ",
    "difficulty": "Moderate",
    "prompt": "A Zener diode is used as a voltage regulator in an electrical circuit. It is always operated in:",
    "options": [
      "Reverse breakdown region",
      "Forward active region",
      "Unbiased state",
      "Forward saturation region"
    ],
    "correctIndex": 0,
    "solutionSteps": [
      "A Zener diode is heavily doped with sharp p-n junction.",
      "In the reverse breakdown region, voltage across the diode remains practically constant (V_Z) over a wide range of reverse currents.",
      "Hence it acts as a constant DC voltage regulator in reverse breakdown mode."
    ],
    "hinglishMentorNote": "Zener diode voltage regulator ke roop me hamesha REVERSE breakdown me kaam karta hai. Isliye Option (A) bilkul sahi answer hai.",
    "shortcutTrick": "Zener diode regulator = Reverse breakdown region."
  },
  {
    "id": "rp-neet04-q036",
    "track": "NEET",
    "subject": "Physics",
    "chapterId": "neet-set04-36",
    "chapterName": "Kinematics - Stoppage Distance",
    "ncertRef": "NCERT 2026-27 (Kinematics - Stoppage Distance)",
    "yearTag": "NEET 2022",
    "format": "MCQ",
    "difficulty": "Tough",
    "prompt": "A car moving at speed v is stopped by braking force over a distance s. If the speed of the car is tripled (3 v) under the same braking force, the stopping distance becomes:",
    "options": [
      "9 s",
      "3 s",
      "6 s",
      "s / 3"
    ],
    "correctIndex": 0,
    "solutionSteps": [
      "Work-energy theorem: Work done by friction = Initial KE => F * s = (1/2) m v^2.",
      "Stopping distance s is directly proportional to v^2.",
      "When speed becomes 3 v, stopping distance s_new = (3)^2 * s = 9 s."
    ],
    "hinglishMentorNote": "Stopping distance speed ke square (v^2) par depend karti hai! Isliye Option (A) bilkul sahi answer hai.",
    "shortcutTrick": "s proportional to v^2 => 3^2 = 9 s."
  },
  {
    "id": "rp-neet04-q037",
    "track": "NEET",
    "subject": "Physics",
    "chapterId": "neet-set04-37",
    "chapterName": "Rotational Motion - Hollow Cylinder MOI",
    "ncertRef": "NCERT 2026-27 (Rotational Motion - Hollow Cylinder MOI)",
    "yearTag": "NEET 2021",
    "format": "MCQ",
    "difficulty": "Easy",
    "prompt": "A thin hollow cylinder of mass M and radius R rotates about its central longitudinal axis. Its moment of inertia is:",
    "options": [
      "M R^2",
      "(1/2) M R^2",
      "(2/3) M R^2",
      "(2/5) M R^2"
    ],
    "correctIndex": 0,
    "solutionSteps": [
      "All the mass of a thin hollow cylinder is situated at a fixed perpendicular distance R from the central axis.",
      "Moment of inertia I = sum(m_i * R^2) = (sum m_i) * R^2 = M R^2 (identical to a thin ring)."
    ],
    "hinglishMentorNote": "Thin hollow cylinder ka MOI ring ke barabar (M R^2) hota hai. Isliye Option (A) bilkul sahi answer hai.",
    "shortcutTrick": "Hollow cylinder = M R^2."
  },
  {
    "id": "rp-neet04-q038",
    "track": "NEET",
    "subject": "Physics",
    "chapterId": "neet-set04-38",
    "chapterName": "Work, Energy & Power - Centripetal Force Work",
    "ncertRef": "NCERT 2026-27 (Work, Energy & Power - Centripetal Force Work)",
    "yearTag": "NEET 2020",
    "format": "MCQ",
    "difficulty": "Moderate",
    "prompt": "The work done by the centripetal force on a body of mass m moving in a circular path of radius r with uniform speed v during one complete revolution is:",
    "options": [
      "Zero",
      "(m v^2 / r) * (2 pi r)",
      "(1/2) m v^2",
      "2 pi m v^2"
    ],
    "correctIndex": 0,
    "solutionSteps": [
      "Centripetal force is always directed radially towards the center of curvature.",
      "Instantaneous displacement is tangential (perpendicular to centripetal force, theta = 90 deg).",
      "Work done dW = F_c . ds = F_c * ds * cos(90 deg) = 0."
    ],
    "hinglishMentorNote": "Centripetal force displacement ke perpendicular hota hai, isliye work done hamesha ZERO hota hai. Isliye Option (A) bilkul sahi answer hai.",
    "shortcutTrick": "Centripetal work = ZERO."
  },
  {
    "id": "rp-neet04-q039",
    "track": "NEET",
    "subject": "Physics",
    "chapterId": "neet-set04-39",
    "chapterName": "Gravitation - Kepler Third Law",
    "ncertRef": "NCERT 2026-27 (Gravitation - Kepler Third Law)",
    "yearTag": "NEET 2021",
    "format": "MCQ",
    "difficulty": "Tough",
    "prompt": "The orbital radius of a planet around the Sun is 4 times that of Earth. The time period of revolution of this planet is:",
    "options": [
      "8 years",
      "4 years",
      "16 years",
      "2 years"
    ],
    "correctIndex": 0,
    "solutionSteps": [
      "By Kepler third law of planetary motion: T^2 proportional to R^3 => T proportional to R^(3/2).",
      "T_planet / T_earth = (R_planet / R_earth)^(3/2) = (4)^(3/2) = (2^2)^(3/2) = 2^3 = 8.",
      "Since T_earth = 1 year, T_planet = 8 years."
    ],
    "hinglishMentorNote": "T proportional to R^(3/2). 4^(3/2) = 8 years. Isliye Option (A) bilkul sahi answer hai.",
    "shortcutTrick": "T = (4)^(3/2) = 8 years."
  },
  {
    "id": "rp-neet04-q040",
    "track": "NEET",
    "subject": "Physics",
    "chapterId": "neet-set04-40",
    "chapterName": "Solids - Bulk Modulus of Ideal Gas",
    "ncertRef": "NCERT 2026-27 (Solids - Bulk Modulus of Ideal Gas)",
    "yearTag": "NEET 2020",
    "format": "MCQ",
    "difficulty": "Easy",
    "prompt": "The isothermal bulk modulus of an ideal gas at pressure P is:",
    "options": [
      "P",
      "gamma P",
      "P / gamma",
      "Zero"
    ],
    "correctIndex": 0,
    "solutionSteps": [
      "Bulk modulus B = -V * (dP / dV).",
      "For an isothermal process, P V = constant => dP/dV = -P/V.",
      "Substituting: B_iso = -V * (-P/V) = P. (For adiabatic process, B_ad = gamma P)."
    ],
    "hinglishMentorNote": "Isothermal bulk modulus = P, Adiabatic bulk modulus = gamma P. Isliye Option (A) bilkul sahi answer hai.",
    "shortcutTrick": "B_isothermal = P."
  },
  {
    "id": "rp-neet04-q041",
    "track": "NEET",
    "subject": "Physics",
    "chapterId": "neet-set04-41",
    "chapterName": "Properties of Fluids - Liquid Drop Excess Pressure",
    "ncertRef": "NCERT 2026-27 (Properties of Fluids - Liquid Drop Excess Pressure)",
    "yearTag": "NEET 2021",
    "format": "MCQ",
    "difficulty": "Moderate",
    "prompt": "The excess pressure (Delta P) inside a spherical liquid drop of mercury of radius R having surface tension T is:",
    "options": [
      "2 T / R",
      "4 T / R",
      "T / (2 R)",
      "T / R"
    ],
    "correctIndex": 0,
    "solutionSteps": [
      "A liquid drop has only ONE free liquid-air interface (its outer surface).",
      "Excess pressure Delta P = 2 T / R. (In contrast, a soap bubble has two free interfaces, so Delta P = 4 T / R)."
    ],
    "hinglishMentorNote": "Liquid drop me single surface hoti hai isliye 2T/R; soap bubble me 4T/R hota hai. Isliye Option (A) bilkul sahi answer hai.",
    "shortcutTrick": "Liquid drop = 2T / R."
  },
  {
    "id": "rp-neet04-q042",
    "track": "NEET",
    "subject": "Physics",
    "chapterId": "neet-set04-42",
    "chapterName": "Kinetic Theory - Ratio of Specific Heats for Monoatomic",
    "ncertRef": "NCERT 2026-27 (Kinetic Theory - Ratio of Specific Heats for Monoatomic)",
    "yearTag": "NEET 2021",
    "format": "MCQ",
    "difficulty": "Tough",
    "prompt": "For a monoatomic ideal gas, the ratio of molar heat capacities gamma = C_p / C_v is:",
    "options": [
      "5 / 3 = 1.67",
      "7 / 5 = 1.40",
      "4 / 3 = 1.33",
      "9 / 7 = 1.28"
    ],
    "correctIndex": 0,
    "solutionSteps": [
      "Degrees of freedom for a monoatomic gas f = 3 (translational only).",
      "C_v = (f / 2) R = (3 / 2) R.",
      "C_p = C_v + R = (5 / 2) R => gamma = C_p / C_v = (5/2) / (3/2) = 5 / 3."
    ],
    "hinglishMentorNote": "Monoatomic ke liye gamma = 5/3, Diatomic ke liye 7/5, Polyatomic ke liye 4/3. Isliye Option (A) bilkul sahi answer hai.",
    "shortcutTrick": "Monoatomic gamma = 5/3."
  },
  {
    "id": "rp-neet04-q043",
    "track": "NEET",
    "subject": "Physics",
    "chapterId": "neet-set04-43",
    "chapterName": "Current Electricity - Meter Bridge Shift",
    "ncertRef": "NCERT 2026-27 (Current Electricity - Meter Bridge Shift)",
    "yearTag": "NEET 2023",
    "format": "MCQ",
    "difficulty": "Easy",
    "prompt": "In a meter bridge experiment, a null point is obtained at 40 cm from the left end when unknown resistance X is in the left gap and 6 ohm is in the right gap. The value of resistance X is:",
    "options": [
      "4 ohm",
      "9 ohm",
      "6 ohm",
      "3 ohm"
    ],
    "correctIndex": 0,
    "solutionSteps": [
      "Wheatstone bridge principle: X / R = l / (100 - l).",
      "X / 6 = 40 / (100 - 40) = 40 / 60 = 2 / 3.",
      "X = 6 * (2 / 3) = 4 ohm."
    ],
    "hinglishMentorNote": "Meter bridge balance condition: X / R = l / (100 - l). 40/60 * 6 = 4 ohm. Isliye Option (A) bilkul sahi answer hai.",
    "shortcutTrick": "X = 6 * (40/60) = 4 ohm."
  },
  {
    "id": "rp-neet04-q044",
    "track": "NEET",
    "subject": "Physics",
    "chapterId": "neet-set04-44",
    "chapterName": "Current Electricity - Cell Charging Terminal Voltage",
    "ncertRef": "NCERT 2026-27 (Current Electricity - Cell Charging Terminal Voltage)",
    "yearTag": "NEET 2020",
    "format": "MCQ",
    "difficulty": "Moderate",
    "prompt": "A storage cell of EMF 12 V and internal resistance 1 ohm is being charged by a DC charger supplying a charging current of 2 A. The terminal potential difference across the cell during charging is:",
    "options": [
      "14 V",
      "10 V",
      "12 V",
      "8 V"
    ],
    "correctIndex": 0,
    "solutionSteps": [
      "During charging, current enters the positive terminal of the cell.",
      "Terminal potential difference V = E + I * r.",
      "V = 12 V + (2 A * 1 ohm) = 12 + 2 = 14 V. (During discharging, V = E - I r)."
    ],
    "hinglishMentorNote": "Charging ke dauraan V = E + Ir hota hai, aur discharging ke dauraan V = E - Ir hota hai! Isliye Option (A) bilkul sahi answer hai.",
    "shortcutTrick": "Charging: V = E + I r = 12 + 2 = 14 V."
  },
  {
    "id": "rp-neet04-q045",
    "track": "NEET",
    "subject": "Physics",
    "chapterId": "neet-set04-45",
    "chapterName": "Magnetic Effects - Lorentz Force Radius",
    "ncertRef": "NCERT 2026-27 (Magnetic Effects - Lorentz Force Radius)",
    "yearTag": "NEET 2023",
    "format": "MCQ",
    "difficulty": "Tough",
    "prompt": "A charged particle of mass m and charge q enters a uniform magnetic field B with velocity v perpendicular to the field lines. The radius of its circular orbit is:",
    "options": [
      "(m * v) / (q * B)",
      "(q * B) / (m * v)",
      "(q * v) / (m * B)",
      "(m * B) / (q * v)"
    ],
    "correctIndex": 0,
    "solutionSteps": [
      "Magnetic Lorentz force provides the necessary centripetal force: q v B = m v^2 / r.",
      "Solving for radius: r = (m v) / (q B)."
    ],
    "hinglishMentorNote": "Magnetic field me circular path ka radius r = mv / qB (momentum / qB) hota hai. Isliye Option (A) bilkul sahi answer hai.",
    "shortcutTrick": "r = m v / (q B)."
  },
  {
    "id": "rp-neet04-q046",
    "track": "NEET",
    "subject": "Physics",
    "chapterId": "neet-set04-46",
    "chapterName": "Ray Optics - Prism Minimum Deviation",
    "ncertRef": "NCERT 2026-27 (Ray Optics - Prism Minimum Deviation)",
    "yearTag": "NEET 2021",
    "format": "MCQ",
    "difficulty": "Easy",
    "prompt": "A ray of light passes through an equilateral prism (A = 60 deg) at minimum deviation. If the refractive index of the prism material is sqrt(3), the angle of minimum deviation (delta_m) is:",
    "options": [
      "60 deg",
      "30 deg",
      "45 deg",
      "90 deg"
    ],
    "correctIndex": 0,
    "solutionSteps": [
      "Refractive index formula: mu = sin[(A + delta_m)/2] / sin(A/2).",
      "sqrt(3) = sin[(60 + delta_m)/2] / sin(30 deg) = sin[(60 + delta_m)/2] / 0.5.",
      "sin[(60 + delta_m)/2] = sqrt(3) / 2 => (60 + delta_m)/2 = 60 deg => 60 + delta_m = 120 deg => delta_m = 60 deg."
    ],
    "hinglishMentorNote": "Equilateral prism me mu = sqrt(3) par delta_m = 60 deg nikalta hai. Isliye Option (A) bilkul sahi answer hai.",
    "shortcutTrick": "sin(A+delta)/2 = sqrt(3)/2 => delta_m = 60 deg."
  },
  {
    "id": "rp-neet04-q047",
    "track": "NEET",
    "subject": "Physics",
    "chapterId": "neet-set04-47",
    "chapterName": "Wave Optics - Fringe Width Proportionality",
    "ncertRef": "NCERT 2026-27 (Wave Optics - Fringe Width Proportionality)",
    "yearTag": "NEET 2022",
    "format": "MCQ",
    "difficulty": "Moderate",
    "prompt": "In Young double slit experiment, if the wavelength of light lambda is doubled and the slit separation d is halved, the fringe width beta becomes:",
    "options": [
      "4 times",
      "2 times",
      "Half (beta / 2)",
      "Unchanged"
    ],
    "correctIndex": 0,
    "solutionSteps": [
      "Fringe width formula: beta = (lambda * D) / d.",
      "New fringe width: beta_new = ((2 lambda) * D) / (d / 2) = 4 * (lambda D / d) = 4 beta."
    ],
    "hinglishMentorNote": "beta proportional to lambda / d. lambda 2x aur d 1/2x hone par beta 4 guna badh jayega. Isliye Option (A) bilkul sahi answer hai.",
    "shortcutTrick": "beta_new = 2 / (1/2) = 4 times."
  },
  {
    "id": "rp-neet04-q048",
    "track": "NEET",
    "subject": "Physics",
    "chapterId": "neet-set04-48",
    "chapterName": "Dual Nature - Stopping Potential & Work Function",
    "ncertRef": "NCERT 2026-27 (Dual Nature - Stopping Potential & Work Function)",
    "yearTag": "NEET 2020",
    "format": "MCQ",
    "difficulty": "Tough",
    "prompt": "When light of frequency 2 nu_0 (where nu_0 is the threshold frequency) is incident on a metal plate, the maximum velocity of emitted electrons is v1. When the frequency of incident light is increased to 5 nu_0, the maximum velocity becomes v2. The ratio v1 / v2 is:",
    "options": [
      "1 / 2",
      "1 / 4",
      "1 / sqrt(2)",
      "2 / 1"
    ],
    "correctIndex": 0,
    "solutionSteps": [
      "Einstein photoelectric equation: (1/2) m v^2 = h nu - h nu_0.",
      "Case 1: (1/2) m v1^2 = h(2 nu_0) - h nu_0 = h nu_0.",
      "Case 2: (1/2) m v2^2 = h(5 nu_0) - h nu_0 = 4 h nu_0.",
      "Ratio: v1^2 / v2^2 = 1 / 4 => v1 / v2 = sqrt(1/4) = 1 / 2."
    ],
    "hinglishMentorNote": "KE 4 guna badh gayi toh velocity sirf 2 guna badhegi (sqrt 4 = 2). Isliye Option (A) bilkul sahi answer hai.",
    "shortcutTrick": "v1 / v2 = sqrt(1 / 4) = 1 / 2."
  },
  {
    "id": "rp-neet04-q049",
    "track": "NEET",
    "subject": "Physics",
    "chapterId": "neet-set04-49",
    "chapterName": "Nuclei - Binding Energy per Nucleon Peak",
    "ncertRef": "NCERT 2026-27 (Nuclei - Binding Energy per Nucleon Peak)",
    "yearTag": "NEET 2022",
    "format": "MCQ",
    "difficulty": "Easy",
    "prompt": "In the binding energy per nucleon (BE/A) curve versus mass number A, the maximum value of BE/A is approximately 8.75 MeV/nucleon, which occurs for:",
    "options": [
      "56_Fe (Iron)",
      "4_He (Helium)",
      "12_C (Carbon)",
      "238_U (Uranium)"
    ],
    "correctIndex": 0,
    "solutionSteps": [
      "The binding energy curve peaks around mass number A = 56, specifically for Iron-56 (Fe-56).",
      "Iron-56 has BE/A = 8.75 MeV/nucleon, making it the most stable nucleus in nature."
    ],
    "hinglishMentorNote": "Fe-56 ki binding energy per nucleon highest (~8.75 MeV) hoti hai, isliye ye most stable hai. Isliye Option (A) bilkul sahi answer hai.",
    "shortcutTrick": "Peak of BE curve = Fe-56 (8.75 MeV)."
  },
  {
    "id": "rp-neet04-q050",
    "track": "NEET",
    "subject": "Physics",
    "chapterId": "neet-set04-50",
    "chapterName": "Semiconductors - NAND Gate Truth Table",
    "ncertRef": "NCERT 2026-27 (Semiconductors - NAND Gate Truth Table)",
    "yearTag": "NEET 2021",
    "format": "MCQ",
    "difficulty": "Moderate",
    "prompt": "The output Y of a digital circuit with inputs A and B is given by Y = NOT (A AND B). The output Y will be 0 ONLY when:",
    "options": [
      "Both A = 1 and B = 1",
      "Both A = 0 and B = 0",
      "A = 1 and B = 0",
      "A = 0 and B = 1"
    ],
    "correctIndex": 0,
    "solutionSteps": [
      "Y = (A . B) bar represents a NAND gate.",
      "NAND output is 0 only when both inputs are 1 (A = 1, B = 1 => 1 . 1 = 1 => bar = 0).",
      "For all other input combinations (0,0; 0,1; 1,0), output is 1."
    ],
    "hinglishMentorNote": "NAND gate ka output tabhi 0 hota hai jab dono inputs 1 hon. Isliye Option (A) bilkul sahi answer hai.",
    "shortcutTrick": "NAND = 0 only when A=1, B=1."
  },
  {
    "id": "rp-neet04-q051",
    "track": "NEET",
    "subject": "Chemistry",
    "chapterId": "neet-set04-51",
    "chapterName": "Some Basic Concepts - Limiting Reagent",
    "ncertRef": "NCERT 2026-27 (Some Basic Concepts - Limiting Reagent)",
    "yearTag": "NEET 2021",
    "format": "MCQ",
    "difficulty": "Tough",
    "prompt": "In the synthesis of ammonia: N2(g) + 3 H2(g) -> 2 NH3(g), if 28 g of N2 is reacted with 6 g of H2, the theoretical mass of NH3 formed is: (N = 14, H = 1)",
    "options": [
      "34 g",
      "17 g",
      "20 g",
      "28 g"
    ],
    "correctIndex": 0,
    "solutionSteps": [
      "Moles of N2 = 28 / 28 = 1.0 mol; Moles of H2 = 6 / 2 = 3.0 mol.",
      "Stoichiometric ratio required: 1 mol N2 reacts with 3 mol H2.",
      "Since both are present in exact stoichiometric proportions, neither is in excess.",
      "Moles of NH3 formed = 2.0 mol => Mass = 2.0 * 17 = 34 g."
    ],
    "hinglishMentorNote": "28g N2 aur 6g H2 exact ratio me hain, pura react karke 34g NH3 banate hain (Law of conservation of mass). Isliye Option (A) bilkul sahi answer hai.",
    "shortcutTrick": "28 g + 6 g = 34 g NH3."
  },
  {
    "id": "rp-neet04-q052",
    "track": "NEET",
    "subject": "Chemistry",
    "chapterId": "neet-set04-52",
    "chapterName": "Atomic Structure - Bohr Radius Ratio",
    "ncertRef": "NCERT 2026-27 (Atomic Structure - Bohr Radius Ratio)",
    "yearTag": "NEET 2021",
    "format": "MCQ",
    "difficulty": "Easy",
    "prompt": "The radius of the second stationary orbit (n = 2) of Li^2+ ion in terms of Bohr radius of hydrogen (a0) is:",
    "options": [
      "4 a0 / 3",
      "2 a0 / 3",
      "4 a0 / 9",
      "3 a0 / 4"
    ],
    "correctIndex": 0,
    "solutionSteps": [
      "Bohr radius formula: r_n = a0 * (n^2 / Z).",
      "For Li^2+: atomic number Z = 3, principal quantum number n = 2.",
      "r_2 = a0 * (2^2 / 3) = 4 a0 / 3."
    ],
    "hinglishMentorNote": "Bohr orbit radius formula r proportional to n^2 / Z. Li^2+ ke liye Z = 3 aur n = 2. Isliye Option (A) bilkul sahi answer hai.",
    "shortcutTrick": "r = a0 * (2^2 / 3) = 4 a0 / 3."
  },
  {
    "id": "rp-neet04-q053",
    "track": "NEET",
    "subject": "Chemistry",
    "chapterId": "neet-set04-53",
    "chapterName": "Periodic Table - Electron Gain Enthalpy",
    "ncertRef": "NCERT 2026-27 (Periodic Table - Electron Gain Enthalpy)",
    "yearTag": "NEET 2022",
    "format": "MCQ",
    "difficulty": "Moderate",
    "prompt": "The correct order of increasing negative electron gain enthalpy (Delta_eg H) among halogens is:",
    "options": [
      "I < Br < F < Cl",
      "I < Br < Cl < F",
      "F < Cl < Br < I",
      "Cl < F < Br < I"
    ],
    "correctIndex": 0,
    "solutionSteps": [
      "Due to small size of F atom, there is strong inter-electronic repulsion in its compact 2p subshell when an extra electron enters.",
      "Chlorine (Cl) with 3p orbital accommodates the incoming electron with less repulsion.",
      "Magnitude of negative Delta_eg H: Cl (-349 kJ/mol) > F (-328 kJ/mol) > Br (-325 kJ/mol) > I (-295 kJ/mol)."
    ],
    "hinglishMentorNote": "Halogens me Chlorine ki electron gain enthalpy Fluorine se zyada negative hoti hai because Fluorine 2p me high electron-electron repulsion hota hai. Isliye Option (A) bilkul sahi answer hai.",
    "shortcutTrick": "Negative Delta_eg H: Cl > F > Br > I."
  },
  {
    "id": "rp-neet04-q054",
    "track": "NEET",
    "subject": "Chemistry",
    "chapterId": "neet-set04-54",
    "chapterName": "Chemical Bonding - N2 Molecular Orbital",
    "ncertRef": "NCERT 2026-27 (Chemical Bonding - N2 Molecular Orbital)",
    "yearTag": "NEET 2022",
    "format": "MCQ",
    "difficulty": "Tough",
    "prompt": "According to Molecular Orbital Theory, the bond order and magnetic behavior of dinitrogen molecule (N2, 14 electrons) are:",
    "options": [
      "3.0 and Diamagnetic",
      "2.5 and Paramagnetic",
      "3.0 and Paramagnetic",
      "2.0 and Diamagnetic"
    ],
    "correctIndex": 0,
    "solutionSteps": [
      "Electronic configuration of N2 (14 e-): sigma1s^2 sigma*1s^2 sigma2s^2 sigma*2s^2 (pi2px^2 = pi2py^2) sigma2pz^2.",
      "Bond order = (10 - 4) / 2 = 6 / 2 = 3.0.",
      "All electrons are completely paired, so N2 is diamagnetic."
    ],
    "hinglishMentorNote": "N2 ka bond order 3.0 hota hai aur saare electrons paired hone ki wajah se diamagnetic hota hai. Isliye Option (A) bilkul sahi answer hai.",
    "shortcutTrick": "N2 = Bond order 3.0, Diamagnetic."
  },
  {
    "id": "rp-neet04-q055",
    "track": "NEET",
    "subject": "Chemistry",
    "chapterId": "neet-set04-55",
    "chapterName": "Chemical Bonding - SF4 Shape",
    "ncertRef": "NCERT 2026-27 (Chemical Bonding - SF4 Shape)",
    "yearTag": "NEET 2020",
    "format": "MCQ",
    "difficulty": "Easy",
    "prompt": "The hybridization of sulfur and the molecular geometry of sulfur tetrafluoride (SF4) are:",
    "options": [
      "sp3d, See-saw",
      "sp3d2, Square planar",
      "sp3, Tetrahedral",
      "sp3d, Trigonal bipyramidal"
    ],
    "correctIndex": 0,
    "solutionSteps": [
      "Sulfur has 6 valence electrons, forms 4 single bonds with F and has 1 lone pair.",
      "Steric number = 4 bond pairs + 1 lone pair = 5 => sp3d hybridization.",
      "The lone pair occupies an equatorial position to minimize 90 deg repulsions, resulting in a See-saw shape."
    ],
    "hinglishMentorNote": "SF4 me 4 bond pairs + 1 lone pair = steric number 5 (sp3d). Geometry See-saw hoti hai. Isliye Option (A) bilkul sahi answer hai.",
    "shortcutTrick": "SF4 = sp3d, See-saw shape."
  },
  {
    "id": "rp-neet04-q056",
    "track": "NEET",
    "subject": "Chemistry",
    "chapterId": "neet-set04-56",
    "chapterName": "Thermodynamics - Gibbs Spontaneity Condition",
    "ncertRef": "NCERT 2026-27 (Thermodynamics - Gibbs Spontaneity Condition)",
    "yearTag": "NEET 2021",
    "format": "MCQ",
    "difficulty": "Moderate",
    "prompt": "For a chemical reaction, Delta H = +30 kJ/mol and Delta S = +100 J/(K mol). The reaction will become SPONTANEOUS at all temperatures above:",
    "options": [
      "300 K (27 deg C)",
      "3000 K",
      "100 K",
      "273 K"
    ],
    "correctIndex": 0,
    "solutionSteps": [
      "Gibbs-Helmholtz equation: Delta G = Delta H - T Delta S.",
      "For spontaneity, Delta G < 0 => Delta H - T Delta S < 0 => T > Delta H / Delta S.",
      "T > (30 * 10^3 J/mol) / (100 J/K mol) = 300 K."
    ],
    "hinglishMentorNote": "Jab Delta H aur Delta S dono positive hote hain, tab high temperature (T > Delta H / Delta S) par reaction spontaneous hoti hai. Isliye Option (A) bilkul sahi answer hai.",
    "shortcutTrick": "T = 30,000 / 100 = 300 K."
  },
  {
    "id": "rp-neet04-q057",
    "track": "NEET",
    "subject": "Chemistry",
    "chapterId": "neet-set04-57",
    "chapterName": "Equilibrium - Le Chatelier Pressure Effect",
    "ncertRef": "NCERT 2026-27 (Equilibrium - Le Chatelier Pressure Effect)",
    "yearTag": "NEET 2022",
    "format": "MCQ",
    "difficulty": "Tough",
    "prompt": "For the exothermic synthesis of ammonia: N2(g) + 3 H2(g) <=> 2 NH3(g) (Delta H = -92.4 kJ), the yield of NH3 is favored by:",
    "options": [
      "High pressure and low temperature",
      "Low pressure and high temperature",
      "High pressure and high temperature",
      "Low pressure and low temperature"
    ],
    "correctIndex": 0,
    "solutionSteps": [
      "Delta n_g = 2 - (1 + 3) = -2 (moles of gas decrease in forward direction).",
      "By Le Chatelier principle, increasing pressure shifts equilibrium towards fewer moles (forward direction).",
      "Since forward reaction is exothermic (Delta H < 0), lowering temperature favors heat release (forward direction)."
    ],
    "hinglishMentorNote": "Ammonia synthesis me pressure badhane aur temperature ghatane se NH3 ki yield maximum hoti hai. Isliye Option (A) bilkul sahi answer hai.",
    "shortcutTrick": "Haber process = High P + Low T."
  },
  {
    "id": "rp-neet04-q058",
    "track": "NEET",
    "subject": "Chemistry",
    "chapterId": "neet-set04-58",
    "chapterName": "Equilibrium - Buffer Solution pH",
    "ncertRef": "NCERT 2026-27 (Equilibrium - Buffer Solution pH)",
    "yearTag": "NEET 2023",
    "format": "MCQ",
    "difficulty": "Easy",
    "prompt": "The pH of a buffer solution containing 0.1 M CH3COOH and 0.1 M CH3COONa is: (pKa of CH3COOH = 4.74)",
    "options": [
      "4.74",
      "5.74",
      "3.74",
      "7.00"
    ],
    "correctIndex": 0,
    "solutionSteps": [
      "Henderson-Hasselbalch equation: pH = pKa + log([Salt] / [Acid]).",
      "Given [Salt] = [Acid] = 0.1 M => [Salt]/[Acid] = 1.",
      "log(1) = 0 => pH = pKa = 4.74."
    ],
    "hinglishMentorNote": "Jab salt aur weak acid ki concentration barabar hoti hai, tab pH hamesha pKa ke barabar hota hai. Isliye Option (A) bilkul sahi answer hai.",
    "shortcutTrick": "[Salt] = [Acid] => pH = pKa = 4.74."
  },
  {
    "id": "rp-neet04-q059",
    "track": "NEET",
    "subject": "Chemistry",
    "chapterId": "neet-set04-59",
    "chapterName": "Redox Reactions - Disproportionation Reaction",
    "ncertRef": "NCERT 2026-27 (Redox Reactions - Disproportionation Reaction)",
    "yearTag": "NEET 2020",
    "format": "MCQ",
    "difficulty": "Moderate",
    "prompt": "Which of the following chemical reactions represents a DISPROPORTIONATION redox reaction?",
    "options": [
      "2 H2O2 -> 2 H2O + O2",
      "2 KClO3 -> 2 KCl + 3 O2",
      "CH4 + 2 O2 -> CO2 + 2 H2O",
      "CaCO3 -> CaO + CO2"
    ],
    "correctIndex": 0,
    "solutionSteps": [
      "In H2O2, oxygen is in -1 oxidation state.",
      "In H2O, oxygen is reduced to -2, and in O2, oxygen is oxidized to 0.",
      "The same element (oxygen) simultaneously undergoes oxidation and reduction, making it a classic disproportionation reaction."
    ],
    "hinglishMentorNote": "Disproportionation me ek hi element simultaneously oxidize aur reduce hota hai. H2O2 (-1) se H2O (-2) aur O2 (0). Isliye Option (A) bilkul sahi answer hai.",
    "shortcutTrick": "H2O2 -> H2O + O2 = Disproportionation."
  },
  {
    "id": "rp-neet04-q060",
    "track": "NEET",
    "subject": "Chemistry",
    "chapterId": "neet-set04-60",
    "chapterName": "p-Block - Boric Acid Nature",
    "ncertRef": "NCERT 2026-27 (p-Block - Boric Acid Nature)",
    "yearTag": "NEET 2021",
    "format": "MCQ",
    "difficulty": "Tough",
    "prompt": "Orthoboric acid (H3BO3) acts as a monobasic acid in aqueous solution because it:",
    "options": [
      "Accepts OH^- ion from water acting as a Lewis acid",
      "Donates a proton (H^+) acting as a Bronsted acid",
      "Gives three H^+ ions per molecule",
      "Forms a cyclic trimer"
    ],
    "correctIndex": 0,
    "solutionSteps": [
      "H3BO3 is an electron-deficient Lewis acid with an incomplete octet around Boron.",
      "It does not donate its own proton; instead, it accepts an electron pair from the OH^- of a water molecule: B(OH)3 + 2 H2O <=> [B(OH)4]^- + H3O^+.",
      "Hence it is a weak monobasic Lewis acid."
    ],
    "hinglishMentorNote": "Boric acid apna H+ nahi deta, water se OH- accept karke H+ release karwata hai, isliye monobasic Lewis acid hai. Isliye Option (A) bilkul sahi answer hai.",
    "shortcutTrick": "Boric acid = Lewis acid (accepts OH- from water)."
  },
  {
    "id": "rp-neet04-q061",
    "track": "NEET",
    "subject": "Chemistry",
    "chapterId": "neet-set04-61",
    "chapterName": "p-Block - Nitric Acid Reaction with Copper",
    "ncertRef": "NCERT 2026-27 (p-Block - Nitric Acid Reaction with Copper)",
    "yearTag": "NEET 2022",
    "format": "MCQ",
    "difficulty": "Easy",
    "prompt": "When copper metal is treated with DILUTE nitric acid (HNO3), the nitrogen oxide gas evolved is:",
    "options": [
      "Nitric oxide (NO)",
      "Nitrogen dioxide (NO2)",
      "Nitrous oxide (N2O)",
      "Dinitrogen pentoxide (N2O5)"
    ],
    "correctIndex": 0,
    "solutionSteps": [
      "Reaction with dilute HNO3: 3 Cu + 8 HNO3(dil) -> 3 Cu(NO3)2 + 2 NO + 4 H2O (evolves NO gas).",
      "Reaction with concentrated HNO3: Cu + 4 HNO3(conc) -> Cu(NO3)2 + 2 NO2 + 2 H2O (evolves brown NO2 gas)."
    ],
    "hinglishMentorNote": "Dilute HNO3 ke sath Cu deta hai Nitric oxide (NO), aur Concentrated ke sath brown fumes NO2 deta hai! Isliye Option (A) bilkul sahi answer hai.",
    "shortcutTrick": "Cu + Dilute HNO3 = NO; Cu + Conc HNO3 = NO2."
  },
  {
    "id": "rp-neet04-q062",
    "track": "NEET",
    "subject": "Chemistry",
    "chapterId": "neet-set04-62",
    "chapterName": "d-Block - Lanthanoid Contraction Cause",
    "ncertRef": "NCERT 2026-27 (d-Block - Lanthanoid Contraction Cause)",
    "yearTag": "NEET 2020",
    "format": "MCQ",
    "difficulty": "Moderate",
    "prompt": "Lanthanoid contraction in 4f series elements is primarily caused by:",
    "options": [
      "Poor shielding effect of 4f electrons",
      "Effective shielding of 4f electrons",
      "Large size of 4f orbitals",
      "High electronegativity of 4f elements"
    ],
    "correctIndex": 0,
    "solutionSteps": [
      "As nuclear charge Z increases by 1 unit across the lanthanoid series, incoming electrons enter the 4f subshell.",
      "4f orbitals have a highly diffused shape and exert very poor shielding on outer electrons.",
      "The increasing effective nuclear charge pulls the outer 5s and 5p shells inward, causing steady contraction."
    ],
    "hinglishMentorNote": "4f electrons ki poor shielding ki wajah se Z_eff badhta hai aur size contract hota hai. Isliye Option (A) bilkul sahi answer hai.",
    "shortcutTrick": "Lanthanoid contraction = Poor shielding of 4f electrons."
  },
  {
    "id": "rp-neet04-q063",
    "track": "NEET",
    "subject": "Chemistry",
    "chapterId": "neet-set04-63",
    "chapterName": "d-Block - Magnetic Moment of Cr3+",
    "ncertRef": "NCERT 2026-27 (d-Block - Magnetic Moment of Cr3+)",
    "yearTag": "NEET 2023",
    "format": "MCQ",
    "difficulty": "Tough",
    "prompt": "The spin-only magnetic moment of [Cr(H2O)6]^3+ ion is: (Atomic number of Cr = 24)",
    "options": [
      "3.87 BM",
      "4.90 BM",
      "2.84 BM",
      "1.73 BM"
    ],
    "correctIndex": 0,
    "solutionSteps": [
      "Cr: [Ar] 3d^5 4s^1 => Cr^3+: [Ar] 3d^3 (t2g^3 eg^0).",
      "Number of unpaired electrons n = 3.",
      "Spin-only magnetic moment mu = sqrt(n(n+2)) = sqrt(3 * 5) = sqrt(15) = 3.87 BM."
    ],
    "hinglishMentorNote": "Cr3+ me 3 unpaired electrons hote hain: mu = sqrt(15) = 3.87 BM. Isliye Option (A) bilkul sahi answer hai.",
    "shortcutTrick": "mu = sqrt(15) = 3.87 BM."
  },
  {
    "id": "rp-neet04-q064",
    "track": "NEET",
    "subject": "Chemistry",
    "chapterId": "neet-set04-64",
    "chapterName": "Coordination - IUPAC Name of [Co(NH3)5Cl]Cl2",
    "ncertRef": "NCERT 2026-27 (Coordination - IUPAC Name of [Co(NH3)5Cl]Cl2)",
    "yearTag": "NEET 2021",
    "format": "MCQ",
    "difficulty": "Easy",
    "prompt": "The correct IUPAC name of the coordination compound [Co(NH3)5Cl]Cl2 is:",
    "options": [
      "Pentaamminechloridocobalt(III) chloride",
      "Pentaamminechlorocobalt(II) chloride",
      "Chloropentaamminecobalt(III) chloride",
      "Pentaamminechlorocobaltate(III) chloride"
    ],
    "correctIndex": 0,
    "solutionSteps": [
      "Ligands are named in alphabetical order: \"ammine\" before \"chlorido\".",
      "Number of ammine = 5 (pentaammine), chlorido = 1.",
      "Cobalt oxidation state: x + 5(0) + (-1) + 2(-1) = 0 => x = +3 => cobalt(III).",
      "Counter ion is outside the coordination sphere: chloride. Name = Pentaamminechloridocobalt(III) chloride."
    ],
    "hinglishMentorNote": "Alphabetical order: Ammine pehle aayega chlorido se. Co ka oxidation state +3 hai. Isliye Option (A) bilkul sahi answer hai.",
    "shortcutTrick": "Pentaamminechloridocobalt(III) chloride."
  },
  {
    "id": "rp-neet04-q065",
    "track": "NEET",
    "subject": "Chemistry",
    "chapterId": "neet-set04-65",
    "chapterName": "Coordination - Cis-Platin Use",
    "ncertRef": "NCERT 2026-27 (Coordination - Cis-Platin Use)",
    "yearTag": "NEET 2022",
    "format": "MCQ",
    "difficulty": "Moderate",
    "prompt": "The coordination compound cis-diamminedichloridoplatinum(II), known as cisplatin, is widely used as a drug for:",
    "options": [
      "Cancer chemotherapy",
      "Malaria treatment",
      "Typhoid antibiotic",
      "Blood pressure regulation"
    ],
    "correctIndex": 0,
    "solutionSteps": [
      "Cis-platin cis-[Pt(NH3)2Cl2] binds to DNA in rapidly dividing cells, forming cross-links that inhibit DNA replication.",
      "It is an FDA-approved frontline chemotherapeutic drug used in treating various cancers (testicular, ovarian, etc.)."
    ],
    "hinglishMentorNote": "Cis-platin cancer treatment me use hota hai, NCERT coordination chemistry ki famous application hai. Isliye Option (A) bilkul sahi answer hai.",
    "shortcutTrick": "Cisplatin = Anti-cancer drug."
  },
  {
    "id": "rp-neet04-q066",
    "track": "NEET",
    "subject": "Chemistry",
    "chapterId": "neet-set04-66",
    "chapterName": "Organic Basics - Free Radical Stability",
    "ncertRef": "NCERT 2026-27 (Organic Basics - Free Radical Stability)",
    "yearTag": "NEET 2021",
    "format": "MCQ",
    "difficulty": "Tough",
    "prompt": "The correct decreasing order of stability among alkyl free radicals is:",
    "options": [
      "(CH3)3C* > (CH3)2CH* > CH3CH2* > *CH3 (3 deg > 2 deg > 1 deg > methyl)",
      "*CH3 > CH3CH2* > (CH3)2CH* > (CH3)3C*",
      "(CH3)2CH* > (CH3)3C* > CH3CH2* > *CH3",
      "(CH3)3C* > *CH3 > (CH3)2CH* > CH3CH2*"
    ],
    "correctIndex": 0,
    "solutionSteps": [
      "Alkyl free radicals are electron-deficient and stabilized by hyperconjugation and +I effect of alkyl groups.",
      "Tertiary (9 alpha-H) > Secondary (6 alpha-H) > Primary (3 alpha-H) > Methyl (0 alpha-H)."
    ],
    "hinglishMentorNote": "Free radical stability order bhi carbocation jaisa 3 deg > 2 deg > 1 deg > methyl hota hai. Isliye Option (A) bilkul sahi answer hai.",
    "shortcutTrick": "Free radical = 3 deg > 2 deg > 1 deg > methyl."
  },
  {
    "id": "rp-neet04-q067",
    "track": "NEET",
    "subject": "Chemistry",
    "chapterId": "neet-set04-67",
    "chapterName": "Organic Basics - Electrophile Nature",
    "ncertRef": "NCERT 2026-27 (Organic Basics - Electrophile Nature)",
    "yearTag": "NEET 2023",
    "format": "MCQ",
    "difficulty": "Easy",
    "prompt": "Which of the following species acts as an ELECTROPHILE in organic reactions?",
    "options": [
      "BF3 (Boron trifluoride)",
      "NH3 (Ammonia)",
      "H2O (Water)",
      "CH3O^- (Methoxide ion)"
    ],
    "correctIndex": 0,
    "solutionSteps": [
      "An electrophile is an electron-deficient species capable of accepting an electron pair.",
      "BF3 has only 6 valence electrons around central Boron (incomplete octet), acting as a strong Lewis acid / electrophile.",
      "NH3, H2O and CH3O^- have lone pairs of electrons and act as nucleophiles."
    ],
    "hinglishMentorNote": "BF3 me boron ka octet incomplete (6 electrons) hota hai, isliye ye electrophile hai. Isliye Option (A) bilkul sahi answer hai.",
    "shortcutTrick": "BF3 = Electron deficient = Electrophile."
  },
  {
    "id": "rp-neet04-q068",
    "track": "NEET",
    "subject": "Chemistry",
    "chapterId": "neet-set04-68",
    "chapterName": "Hydrocarbons - Ozonolysis of 2-Methylbut-2-ene",
    "ncertRef": "NCERT 2026-27 (Hydrocarbons - Ozonolysis of 2-Methylbut-2-ene)",
    "yearTag": "NEET 2021",
    "format": "MCQ",
    "difficulty": "Moderate",
    "prompt": "Ozonolysis of 2-methylbut-2-ene followed by reductive cleavage with Zn/H2O gives:",
    "options": [
      "Propan-2-one (Acetone) and Ethanal (Acetaldehyde)",
      "Propanal and Ethanal",
      "Two molecules of Ethanal",
      "Butan-2-one and Methanal"
    ],
    "correctIndex": 0,
    "solutionSteps": [
      "Structure of 2-methylbut-2-ene: (CH3)2C = CH-CH3.",
      "Cleaving the C=C double bond and attaching =O to both carbon atoms yields:",
      "(CH3)2C=O (propan-2-one / acetone) + O=CH-CH3 (ethanal / acetaldehyde)."
    ],
    "hinglishMentorNote": "C=C double bond ko split karo aur dono taraf oxygen laga do: Acetone + Acetaldehyde. Isliye Option (A) bilkul sahi answer hai.",
    "shortcutTrick": "(CH3)2C=CH-CH3 -> Acetone + Ethanal."
  },
  {
    "id": "rp-neet04-q069",
    "track": "NEET",
    "subject": "Chemistry",
    "chapterId": "neet-set04-69",
    "chapterName": "Hydrocarbons - Ethyne Ozonolysis",
    "ncertRef": "NCERT 2026-27 (Hydrocarbons - Ethyne Ozonolysis)",
    "yearTag": "NEET 2022",
    "format": "MCQ",
    "difficulty": "Tough",
    "prompt": "Ozonolysis of ethyne (acetylene, HC#CH) followed by hydrolysis in the presence of zinc dust yields:",
    "options": [
      "Glyoxal (CHO-CHO)",
      "Formic acid (HCOOH)",
      "Oxalic acid",
      "Formaldehyde"
    ],
    "correctIndex": 0,
    "solutionSteps": [
      "Ozonolysis of alkynes cleaves the triple bond partially under reductive conditions (Zn/H2O) to form 1,2-dicarbonyl compounds.",
      "HC#CH + O3 -> Ozonide -> (with Zn/H2O) -> O=CH-CH=O (glyoxal / ethanedial)."
    ],
    "hinglishMentorNote": "Acetylene ka ozonolysis reductive hydrolysis ke baad Glyoxal (CHO-CHO) deta hai. Isliye Option (A) bilkul sahi answer hai.",
    "shortcutTrick": "Ethyne ozonolysis = Glyoxal (CHO-CHO)."
  },
  {
    "id": "rp-neet04-q070",
    "track": "NEET",
    "subject": "Chemistry",
    "chapterId": "neet-set04-70",
    "chapterName": "Haloalkanes - SN2 Stereochemistry",
    "ncertRef": "NCERT 2026-27 (Haloalkanes - SN2 Stereochemistry)",
    "yearTag": "NEET 2020",
    "format": "MCQ",
    "difficulty": "Easy",
    "prompt": "The nucleophilic substitution reaction of an optically active secondary alkyl halide via SN2 pathway proceeds with:",
    "options": [
      "Complete inversion of configuration (Walden inversion)",
      "Complete retention of configuration",
      "Racemization (50% retention + 50% inversion)",
      "Loss of optical activity through carbocation"
    ],
    "correctIndex": 0,
    "solutionSteps": [
      "In an SN2 mechanism, the incoming nucleophile attacks from the backside directly opposite to the departing leaving group.",
      "This backside attack causes a complete inversion of configuration at the stereocentre, known as Walden inversion."
    ],
    "hinglishMentorNote": "SN2 me backside attack se complete INVERSION (Walden inversion) hota hai. Isliye Option (A) bilkul sahi answer hai.",
    "shortcutTrick": "SN2 = 100% Inversion of configuration."
  },
  {
    "id": "rp-neet04-q071",
    "track": "NEET",
    "subject": "Chemistry",
    "chapterId": "neet-set04-71",
    "chapterName": "Haloalkanes - Lucas Test Order",
    "ncertRef": "NCERT 2026-27 (Haloalkanes - Lucas Test Order)",
    "yearTag": "NEET 2021",
    "format": "MCQ",
    "difficulty": "Moderate",
    "prompt": "Lucas reagent (anhydrous ZnCl2 + conc. HCl) produces immediate turbidity at room temperature with:",
    "options": [
      "2-Methylpropan-2-ol (Tertiary alcohol)",
      "Butan-2-ol (Secondary alcohol)",
      "Butan-1-ol (Primary alcohol)",
      "Methanol"
    ],
    "correctIndex": 0,
    "solutionSteps": [
      "Lucas test proceeds via carbocation formation.",
      "Tertiary (3 deg) alcohols form highly stable 3 deg carbocations and react immediately to give an insoluble layer/turbidity of alkyl chloride.",
      "Secondary alcohols react in 5 minutes; primary alcohols do not produce turbidity at room temperature."
    ],
    "hinglishMentorNote": "Tertiary alcohol Lucas reagent ke sath instantly turbidity deta hai. Isliye Option (A) bilkul sahi answer hai.",
    "shortcutTrick": "Instant turbidity = 3 deg alcohol."
  },
  {
    "id": "rp-neet04-q072",
    "track": "NEET",
    "subject": "Chemistry",
    "chapterId": "neet-set04-72",
    "chapterName": "Alcohols & Phenols - Reimer-Tiemann Reaction",
    "ncertRef": "NCERT 2026-27 (Alcohols & Phenols - Reimer-Tiemann Reaction)",
    "yearTag": "NEET 2022",
    "format": "MCQ",
    "difficulty": "Tough",
    "prompt": "Treatment of phenol with chloroform (CHCl3) and aqueous sodium hydroxide (NaOH) at 340 K followed by acid hydrolysis produces salicylaldehyde. The electrophilic intermediate in this reaction is:",
    "options": [
      "Dichlorocarbene (:CCl2)",
      "Trichloromethyl anion (:CCl3^-)",
      "Formyl cation (CHO^+)",
      "Chlorocarbene (:CHCl)"
    ],
    "correctIndex": 0,
    "solutionSteps": [
      "In alkaline medium, CHCl3 loses a proton to form :CCl3^-, which rapidly eliminates Cl^- to generate the neutral, electron-deficient dichlorocarbene (:CCl2).",
      "Dichlorocarbene has a sextet of electrons and acts as the active electrophile attacking the phenoxide ring at ortho position."
    ],
    "hinglishMentorNote": "Reimer-Tiemann reaction ka active electrophile Dichlorocarbene (:CCl2) hota hai. Isliye Option (A) bilkul sahi answer hai.",
    "shortcutTrick": "Reimer-Tiemann electrophile = :CCl2 (Dichlorocarbene)."
  },
  {
    "id": "rp-neet04-q073",
    "track": "NEET",
    "subject": "Chemistry",
    "chapterId": "neet-set04-73",
    "chapterName": "Alcohols & Phenols - Williamson Ether Synthesis",
    "ncertRef": "NCERT 2026-27 (Alcohols & Phenols - Williamson Ether Synthesis)",
    "yearTag": "NEET 2023",
    "format": "MCQ",
    "difficulty": "Easy",
    "prompt": "To prepare tert-butyl methyl ether, the best combination of reactants in Williamson synthesis is:",
    "options": [
      "Sodium tert-butoxide + Methyl bromide",
      "tert-Butyl bromide + Sodium methoxide",
      "tert-Butyl alcohol + Methanol",
      "Isobutylene + Methanol"
    ],
    "correctIndex": 0,
    "solutionSteps": [
      "Williamson ether synthesis involves an SN2 attack of an alkoxide on an unhindered primary alkyl halide.",
      "Methyl bromide (CH3Br, primary) undergoes smooth SN2 displacement with (CH3)3C-O^- Na^+.",
      "Using tert-butyl bromide with methoxide leads to elimination (E2) giving isobutylene instead of ether."
    ],
    "hinglishMentorNote": "Williamson synthesis me alkyl halide hamesha PRIMARY hona chahiye! Alkoxide secondary ya tertiary ho sakta hai. Isliye Option (A) bilkul sahi answer hai.",
    "shortcutTrick": "Alkoxide (3 deg) + Alkyl halide (1 deg)."
  },
  {
    "id": "rp-neet04-q074",
    "track": "NEET",
    "subject": "Chemistry",
    "chapterId": "neet-set04-74",
    "chapterName": "Aldehydes & Ketones - Claisen-Schmidt Condensation",
    "ncertRef": "NCERT 2026-27 (Aldehydes & Ketones - Claisen-Schmidt Condensation)",
    "yearTag": "NEET 2021",
    "format": "MCQ",
    "difficulty": "Moderate",
    "prompt": "Reaction between benzaldehyde (C6H5CHO) and acetophenone (C6H5COCH3) in the presence of dilute NaOH to form benzalacetophenone is an example of:",
    "options": [
      "Claisen-Schmidt (Cross-aldol) condensation",
      "Cannizzaro reaction",
      "Perkin reaction",
      "Kolbe reaction"
    ],
    "correctIndex": 0,
    "solutionSteps": [
      "Benzaldehyde has no alpha-hydrogen; acetophenone has 3 alpha-hydrogens on the methyl group.",
      "Acetophenone forms an enolate which attacks benzaldehyde, followed by dehydration to yield benzalacetophenone (chalcone).",
      "This cross-aldol condensation between an aromatic aldehyde and a ketone is called Claisen-Schmidt condensation."
    ],
    "hinglishMentorNote": "Benzaldehyde + Acetophenone = Claisen-Schmidt condensation (Cross-aldol). Isliye Option (A) bilkul sahi answer hai.",
    "shortcutTrick": "Cross-aldol of aromatic aldehyde = Claisen-Schmidt."
  },
  {
    "id": "rp-neet04-q075",
    "track": "NEET",
    "subject": "Chemistry",
    "chapterId": "neet-set04-75",
    "chapterName": "Aldehydes & Ketones - Tollens Test",
    "ncertRef": "NCERT 2026-27 (Aldehydes & Ketones - Tollens Test)",
    "yearTag": "NEET 2021",
    "format": "MCQ",
    "difficulty": "Tough",
    "prompt": "Tollens reagent ([Ag(NH3)2]^+ OH^-) produces a bright silver mirror when reacted with:",
    "options": [
      "Both aliphatic and aromatic aldehydes",
      "Only aliphatic ketones",
      "Only aromatic ketones",
      "Carboxylic acids"
    ],
    "correctIndex": 0,
    "solutionSteps": [
      "Tollens reagent is a mild oxidizing agent.",
      "It is readily reduced to metallic silver (Ag mirror) by both aliphatic aldehydes (e.g. ethanal) and aromatic aldehydes (e.g. benzaldehyde).",
      "Ketones generally do not reduce Tollens reagent."
    ],
    "hinglishMentorNote": "Tollens reagent ko aliphatic aur aromatic dono aldehydes reduce karte hain, ketones nahi. Isliye Option (A) bilkul sahi answer hai.",
    "shortcutTrick": "Tollens = Both aliphatic and aromatic aldehydes."
  },
  {
    "id": "rp-neet04-q076",
    "track": "NEET",
    "subject": "Chemistry",
    "chapterId": "neet-set04-76",
    "chapterName": "Carboxylic Acids - Soda Lime Decarboxylation",
    "ncertRef": "NCERT 2026-27 (Carboxylic Acids - Soda Lime Decarboxylation)",
    "yearTag": "NEET 2020",
    "format": "MCQ",
    "difficulty": "Easy",
    "prompt": "Heating sodium ethanoate (CH3COONa) with soda lime (NaOH + CaO in 3:1 ratio) produces:",
    "options": [
      "Methane (CH4) gas",
      "Ethane (C2H6) gas",
      "Carbon dioxide gas",
      "Ethyne (C2H2) gas"
    ],
    "correctIndex": 0,
    "solutionSteps": [
      "Decarboxylation reaction: CH3COONa + NaOH -(CaO, heat)-> CH4 + Na2CO3.",
      "The alkane formed contains ONE carbon less than the starting sodium carboxylate.",
      "Hence, sodium ethanoate (2 carbons) produces methane (1 carbon)."
    ],
    "hinglishMentorNote": "Soda lime decarboxylation me carboxyl group Na2CO3 banke nikal jata hai aur ek carbon kam alkane banta hai. Isliye Option (A) bilkul sahi answer hai.",
    "shortcutTrick": "CH3COONa + Soda lime = Methane (CH4)."
  },
  {
    "id": "rp-neet04-q077",
    "track": "NEET",
    "subject": "Chemistry",
    "chapterId": "neet-set04-77",
    "chapterName": "Amines - Diazotization of Aniline",
    "ncertRef": "NCERT 2026-27 (Amines - Diazotization of Aniline)",
    "yearTag": "NEET 2022",
    "format": "MCQ",
    "difficulty": "Moderate",
    "prompt": "When aniline is treated with nitrous acid (NaNO2 + dilute HCl) at ice-cold temperature (273–278 K), the product obtained is:",
    "options": [
      "Benzenediazonium chloride (C6H5N2^+ Cl^-)",
      "Phenol",
      "Nitrobenzene",
      "Chlorobenzene"
    ],
    "correctIndex": 0,
    "solutionSteps": [
      "Primary aromatic amine (aniline) reacts with nitrous acid at 0-5 deg C (273-278 K) to form stable arenediazonium salt: C6H5NH2 + NaNO2 + 2 HCl -> C6H5N2^+ Cl^- + NaCl + 2 H2O.",
      "This process is called diazotization."
    ],
    "hinglishMentorNote": "Aniline ka ice-cold condition (0-5 deg C) par NaNO2+HCl se reaction Diazotization kehlata hai. Isliye Option (A) bilkul sahi answer hai.",
    "shortcutTrick": "Aniline + NaNO2/HCl (0-5 deg C) = Benzenediazonium chloride."
  },
  {
    "id": "rp-neet04-q078",
    "track": "NEET",
    "subject": "Chemistry",
    "chapterId": "neet-set04-78",
    "chapterName": "Amines - Ethyl Amines Aqueous Basicity",
    "ncertRef": "NCERT 2026-27 (Amines - Ethyl Amines Aqueous Basicity)",
    "yearTag": "NEET 2023",
    "format": "MCQ",
    "difficulty": "Tough",
    "prompt": "The correct order of basic strength of ethyl-substituted amines in aqueous solution is:",
    "options": [
      "(C2H5)2NH > (C2H5)3N > C2H5NH2 > NH3 (order: 2 deg > 3 deg > 1 deg > NH3)",
      "(C2H5)3N > (C2H5)2NH > C2H5NH2 > NH3",
      "C2H5NH2 > (C2H5)2NH > (C2H5)3N > NH3",
      "(C2H5)2NH > C2H5NH2 > (C2H5)3N > NH3"
    ],
    "correctIndex": 0,
    "solutionSteps": [
      "In aqueous solution, basicity depends on inductive (+I), steric hindrance, and hydration effects.",
      "For ethyl group, steric hindrance is moderate, giving the order: 2 deg (diethylamine) > 3 deg (triethylamine) > 1 deg (ethylamine) > NH3 (order 231)."
    ],
    "hinglishMentorNote": "Ethyl substituted amines me aqueous order 231 hota hai: Diethyl (2 deg) > Triethyl (3 deg) > Ethyl (1 deg). Isliye Option (A) bilkul sahi answer hai.",
    "shortcutTrick": "Ethyl amines = 231 order."
  },
  {
    "id": "rp-neet04-q079",
    "track": "NEET",
    "subject": "Chemistry",
    "chapterId": "neet-set04-79",
    "chapterName": "Amines - Reduction of Nitrobenzene",
    "ncertRef": "NCERT 2026-27 (Amines - Reduction of Nitrobenzene)",
    "yearTag": "NEET 2021",
    "format": "MCQ",
    "difficulty": "Easy",
    "prompt": "The most preferred laboratory method to reduce nitrobenzene (C6H5NO2) to aniline (C6H5NH2) uses:",
    "options": [
      "Fe / concentrated HCl",
      "LiAlH4 in ether",
      "H2 / Pt at room temperature",
      "Na / ethanol"
    ],
    "correctIndex": 0,
    "solutionSteps": [
      "Reduction with iron scrap and hydrochloric acid (Fe + HCl) is preferred because FeCl2 formed gets hydrolyzed to release HCl during the reaction.",
      "Thus, only a small amount of hydrochloric acid is required to initiate the reaction."
    ],
    "hinglishMentorNote": "Fe + conc. HCl sabse economical method hai nitrobenzene ko aniline me reduce karne ke liye. Isliye Option (A) bilkul sahi answer hai.",
    "shortcutTrick": "Nitrobenzene -> Aniline = Fe / conc. HCl."
  },
  {
    "id": "rp-neet04-q080",
    "track": "NEET",
    "subject": "Chemistry",
    "chapterId": "neet-set04-80",
    "chapterName": "Biomolecules - Peptide Bond Structure",
    "ncertRef": "NCERT 2026-27 (Biomolecules - Peptide Bond Structure)",
    "yearTag": "NEET 2022",
    "format": "MCQ",
    "difficulty": "Moderate",
    "prompt": "The linkage between two amino acids in a polypeptide chain is called a peptide linkage, which chemically is an:",
    "options": [
      "-CO-NH- (Amide linkage)",
      "-COO- (Ester linkage)",
      "-C-O-C- (Ether linkage)",
      "-C=N- (Imine linkage)"
    ],
    "correctIndex": 0,
    "solutionSteps": [
      "A peptide bond is formed when the carboxyl group (-COOH) of one amino acid condenses with the amino group (-NH2) of another with the elimination of a water molecule.",
      "This produces an amide bond: -CO-NH-."
    ],
    "hinglishMentorNote": "Amino acids ke beech peptide linkage chemically ek AMIDE bond (-CO-NH-) hota hai. Isliye Option (A) bilkul sahi answer hai.",
    "shortcutTrick": "Peptide bond = -CO-NH- (Amide)."
  },
  {
    "id": "rp-neet04-q081",
    "track": "NEET",
    "subject": "Chemistry",
    "chapterId": "neet-set04-81",
    "chapterName": "Biomolecules - Water-Soluble Vitamins",
    "ncertRef": "NCERT 2026-27 (Biomolecules - Water-Soluble Vitamins)",
    "yearTag": "NEET 2023",
    "format": "MCQ",
    "difficulty": "Tough",
    "prompt": "Which of the following pairs of vitamins are WATER-SOLUBLE and must be supplied regularly in the diet because they are readily excreted in urine?",
    "options": [
      "Vitamin B complex and Vitamin C",
      "Vitamin A and Vitamin D",
      "Vitamin E and Vitamin K",
      "Vitamin A and Vitamin K"
    ],
    "correctIndex": 0,
    "solutionSteps": [
      "Vitamins B complex and C are water-soluble; they cannot be stored in the body (except Vitamin B12 in liver) and are excreted in urine.",
      "Vitamins A, D, E and K are fat-soluble and stored in liver and adipose tissue."
    ],
    "hinglishMentorNote": "Water-soluble vitamins = B & C (except B12 store ho sakti hai). Fat-soluble = A, D, E, K. Isliye Option (A) bilkul sahi answer hai.",
    "shortcutTrick": "Water soluble = B and C."
  },
  {
    "id": "rp-neet04-q082",
    "track": "NEET",
    "subject": "Chemistry",
    "chapterId": "neet-set04-82",
    "chapterName": "Biomolecules - Glucose Straight Chain Proof",
    "ncertRef": "NCERT 2026-27 (Biomolecules - Glucose Straight Chain Proof)",
    "yearTag": "NEET 2022",
    "format": "MCQ",
    "difficulty": "Easy",
    "prompt": "Prolonged heating of D-glucose with concentrated hydroiodic acid (HI) and red phosphorus yields:",
    "options": [
      "n-Hexane",
      "Cyclohexane",
      "Gluconic acid",
      "Sorbitol"
    ],
    "correctIndex": 0,
    "solutionSteps": [
      "Heating glucose with HI and red P reduces all hydroxyl and carbonyl groups to hydrocarbons, yielding n-hexane (CH3-CH2-CH2-CH2-CH2-CH3).",
      "This chemical reaction confirms that all six carbon atoms in glucose are linked in a continuous straight chain."
    ],
    "hinglishMentorNote": "Glucose ko HI ke sath heat karne par n-hexane banta hai jo straight chain structure prove karta hai. Isliye Option (A) bilkul sahi answer hai.",
    "shortcutTrick": "Glucose + HI -> n-Hexane."
  },
  {
    "id": "rp-neet04-q083",
    "track": "NEET",
    "subject": "Chemistry",
    "chapterId": "neet-set04-83",
    "chapterName": "Structure of Atom - de Broglie Electron Wavelength",
    "ncertRef": "NCERT 2026-27 (Structure of Atom - de Broglie Electron Wavelength)",
    "yearTag": "NEET 2020",
    "format": "MCQ",
    "difficulty": "Moderate",
    "prompt": "The de Broglie wavelength associated with an electron accelerated from rest through a potential difference of 100 V is approximately:",
    "options": [
      "0.123 nm (1.23 Angstrom)",
      "1.23 nm",
      "0.0123 nm",
      "12.3 nm"
    ],
    "correctIndex": 0,
    "solutionSteps": [
      "De Broglie wavelength for accelerated electron: lambda = 1.227 / sqrt(V) nm.",
      "For V = 100 V: lambda = 1.227 / sqrt(100) = 1.227 / 10 = 0.1227 nm ~= 0.123 nm."
    ],
    "hinglishMentorNote": "Electron ke liye direct formula: lambda = 12.27 / sqrt(V) Angstrom = 1.227 / sqrt(V) nm. Isliye Option (A) bilkul sahi answer hai.",
    "shortcutTrick": "lambda = 1.227 / sqrt(100) = 0.123 nm."
  },
  {
    "id": "rp-neet04-q084",
    "track": "NEET",
    "subject": "Chemistry",
    "chapterId": "neet-set04-84",
    "chapterName": "Equilibrium - Solubility Product of A2B Salt",
    "ncertRef": "NCERT 2026-27 (Equilibrium - Solubility Product of A2B Salt)",
    "yearTag": "NEET 2021",
    "format": "MCQ",
    "difficulty": "Tough",
    "prompt": "For a sparingly soluble salt of type A2B (such as Ag2CrO4) with molar solubility S, the solubility product Ksp is given by:",
    "options": [
      "4 S^3",
      "27 S^4",
      "S^2",
      "2 S^2"
    ],
    "correctIndex": 0,
    "solutionSteps": [
      "Dissociation: A2B(s) <=> 2 A^+(aq) + B^2-(aq).",
      "[A^+] = 2 S and [B^2-] = S.",
      "Ksp = [A^+]^2 * [B^2-] = (2 S)^2 * S = 4 S^2 * S = 4 S^3."
    ],
    "hinglishMentorNote": "A2B ya AB2 salt ke liye Ksp = 4 S^3 hota hai; AB ke liye S^2 aur AB3 ke liye 27 S^4 hota hai. Isliye Option (A) bilkul sahi answer hai.",
    "shortcutTrick": "A2B salt = 4 S^3."
  },
  {
    "id": "rp-neet04-q085",
    "track": "NEET",
    "subject": "Chemistry",
    "chapterId": "neet-set04-85",
    "chapterName": "Coordination - Chelate Effect",
    "ncertRef": "NCERT 2026-27 (Coordination - Chelate Effect)",
    "yearTag": "NEET 2022",
    "format": "MCQ",
    "difficulty": "Easy",
    "prompt": "Coordination complexes containing polydentate chelating ligands (such as [Co(en)3]^3+) are exceptionally MORE stable than complexes containing monodentate ligands (like [Co(NH3)6]^3+). This phenomenon is called the:",
    "options": [
      "Chelate effect (driven by positive entropy change)",
      "Trans effect",
      "Jahn-Teller distortion",
      "Inert pair effect"
    ],
    "correctIndex": 0,
    "solutionSteps": [
      "When a multidentate chelating ligand coordinates, it forms ring structures with the central metal ion.",
      "Chelic displacement replaces multiple monodentate ligands, increasing the total number of free molecules and leading to a large positive entropy change (Delta S > 0, making Delta G more negative).",
      "This thermodynamic stabilization is termed the chelate effect."
    ],
    "hinglishMentorNote": "Chelating ligands ring banate hain aur entropy badhate hain jisse complex super stable hota hai (Chelate effect). Isliye Option (A) bilkul sahi answer hai.",
    "shortcutTrick": "Chelate effect = High stability due to ring formation & +Delta S."
  },
  {
    "id": "rp-neet04-q086",
    "track": "NEET",
    "subject": "Chemistry",
    "chapterId": "neet-set04-86",
    "chapterName": "Thermodynamics - Enthalpy of Neutralization",
    "ncertRef": "NCERT 2026-27 (Thermodynamics - Enthalpy of Neutralization)",
    "yearTag": "NEET 2021",
    "format": "MCQ",
    "difficulty": "Moderate",
    "prompt": "The standard enthalpy of neutralization of a strong acid (e.g. HCl) by a strong base (e.g. NaOH) in dilute aqueous solution is constant and equal to:",
    "options": [
      "-57.1 kJ/mol",
      "+57.1 kJ/mol",
      "-13.7 kJ/mol",
      "-100 kJ/mol"
    ],
    "correctIndex": 0,
    "solutionSteps": [
      "Strong acids and bases completely dissociate in dilute aqueous solution.",
      "Neutralization reaction is simply: H^+(aq) + OH^-(aq) -> H2O(l).",
      "The heat evolved is constant at -57.1 kJ/mol (-13.7 kcal/mol)."
    ],
    "hinglishMentorNote": "Strong acid + Strong base neutralization ki enthalpy fixed -57.1 kJ/mol hoti hai. Isliye Option (A) bilkul sahi answer hai.",
    "shortcutTrick": "Delta H_neut = -57.1 kJ/mol."
  },
  {
    "id": "rp-neet04-q087",
    "track": "NEET",
    "subject": "Chemistry",
    "chapterId": "neet-set04-87",
    "chapterName": "Equilibrium - pH of 10^-8 M HCl",
    "ncertRef": "NCERT 2026-27 (Equilibrium - pH of 10^-8 M HCl)",
    "yearTag": "NEET 2020",
    "format": "MCQ",
    "difficulty": "Tough",
    "prompt": "The pH of a 1.0 * 10^-8 M aqueous HCl solution at 25 deg C is:",
    "options": [
      "Between 6.95 and 7.00 (slightly acidic)",
      "8.00",
      "6.00",
      "7.00"
    ],
    "correctIndex": 0,
    "solutionSteps": [
      "In very dilute acid solutions (<= 10^-7 M), H^+ ions from water self-ionization (10^-7 M) cannot be neglected.",
      "Total [H^+] = 10^-8 (from HCl) + 10^-7 (from water) = 1.1 * 10^-7 M.",
      "pH = -log(1.1 * 10^-7) = 7 - log(1.1) ~= 7 - 0.04 = 6.96 (slightly acidic, not basic!)."
    ],
    "hinglishMentorNote": "Acidic solution ka pH kabhi 7 se upar nahi ho sakta! 10^-8 M HCl me water ka dissociation jodna padta hai, pH = 6.96. Isliye Option (A) bilkul sahi answer hai.",
    "shortcutTrick": "Acid in water is always pH < 7 => pH ~= 6.96."
  },
  {
    "id": "rp-neet04-q088",
    "track": "NEET",
    "subject": "Chemistry",
    "chapterId": "neet-set04-88",
    "chapterName": "Chemical Bonding - Dipole Moment of NH3 vs NF3",
    "ncertRef": "NCERT 2026-27 (Chemical Bonding - Dipole Moment of NH3 vs NF3)",
    "yearTag": "NEET 2022",
    "format": "MCQ",
    "difficulty": "Easy",
    "prompt": "Although both NH3 and NF3 have trigonal pyramidal shapes with one lone pair on nitrogen, the dipole moment of NH3 (1.47 D) is much higher than that of NF3 (0.24 D) because:",
    "options": [
      "In NH3, orbital dipole of lone pair and N-H bond dipoles point in the SAME direction",
      "Nitrogen is more electronegative than Fluorine",
      "In NF3, all bond dipoles cancel out completely",
      "N-F bond is non-polar"
    ],
    "correctIndex": 0,
    "solutionSteps": [
      "In NH3, N is more electronegative than H, so N-H bond dipoles point towards N, reinforcing the lone pair dipole.",
      "In NF3, F is more electronegative than N, so N-F bond dipoles point away from N, opposing the lone pair dipole."
    ],
    "hinglishMentorNote": "NH3 me lone pair aur bond dipoles same direction me add hote hain, jabki NF3 me opposite hokar subtract ho jaate hain. Isliye Option (A) bilkul sahi answer hai.",
    "shortcutTrick": "NH3: lone pair + bond dipoles reinforce; NF3: oppose."
  },
  {
    "id": "rp-neet04-q089",
    "track": "NEET",
    "subject": "Chemistry",
    "chapterId": "neet-set04-89",
    "chapterName": "d-Block - Potassium Permanganate Acidic Medium",
    "ncertRef": "NCERT 2026-27 (d-Block - Potassium Permanganate Acidic Medium)",
    "yearTag": "NEET 2021",
    "format": "MCQ",
    "difficulty": "Moderate",
    "prompt": "In acidic medium, one mole of KMnO4 oxidizes how many moles of ferrous ions (Fe^2+) to ferric ions (Fe^3+)?",
    "options": [
      "5 moles",
      "1 mole",
      "3 moles",
      "2 moles"
    ],
    "correctIndex": 0,
    "solutionSteps": [
      "Reduction half reaction: MnO4^- + 8 H^+ + 5 e^- -> Mn^2+ + 4 H2O (n-factor of KMnO4 = 5).",
      "Oxidation half reaction: Fe^2+ -> Fe^3+ + e^- (n-factor of Fe^2+ = 1).",
      "1 mole of KMnO4 gains 5 electrons, oxidizing 5 moles of Fe^2+."
    ],
    "hinglishMentorNote": "Acidic medium me MnO4- ka change +7 se +2 (5 electrons) hota hai, isliye 5 Fe^2+ ko oxidize karta hai. Isliye Option (A) bilkul sahi answer hai.",
    "shortcutTrick": "1 mol KMnO4 (acidic) = 5 mol Fe^2+."
  },
  {
    "id": "rp-neet04-q090",
    "track": "NEET",
    "subject": "Chemistry",
    "chapterId": "neet-set04-90",
    "chapterName": "Hydrocarbons - Friedel-Crafts Catalyst Role",
    "ncertRef": "NCERT 2026-27 (Hydrocarbons - Friedel-Crafts Catalyst Role)",
    "yearTag": "NEET 2020",
    "format": "MCQ",
    "difficulty": "Tough",
    "prompt": "In the Friedel-Crafts alkylation of benzene with chloromethane (CH3Cl), the role of anhydrous AlCl3 is to:",
    "options": [
      "Generate the methyl carbocation (CH3^+) electrophile",
      "Act as a nucleophile",
      "Reduce the benzene ring",
      "Absorb moisture only"
    ],
    "correctIndex": 0,
    "solutionSteps": [
      "Anhydrous AlCl3 is an electron-deficient Lewis acid.",
      "It coordinates with chlorine from CH3Cl to form the complex [AlCl4]^- while generating the strong methyl cation (CH3^+) electrophile to attack benzene."
    ],
    "hinglishMentorNote": "Anhydrous AlCl3 Lewis acid banke CH3+ electrophile generate karta hai. Isliye Option (A) bilkul sahi answer hai.",
    "shortcutTrick": "AlCl3 generates CH3+ electrophile."
  },
  {
    "id": "rp-neet04-q091",
    "track": "NEET",
    "subject": "Chemistry",
    "chapterId": "neet-set04-91",
    "chapterName": "Haloalkanes - Wurtz-Fittig Reaction",
    "ncertRef": "NCERT 2026-27 (Haloalkanes - Wurtz-Fittig Reaction)",
    "yearTag": "NEET 2021",
    "format": "MCQ",
    "difficulty": "Easy",
    "prompt": "Reaction of a mixture of chlorobenzene and chloromethane with sodium metal in dry ether produces toluene. This reaction is called:",
    "options": [
      "Wurtz-Fittig reaction",
      "Fittig reaction",
      "Wurtz reaction",
      "Sandmeyer reaction"
    ],
    "correctIndex": 0,
    "solutionSteps": [
      "Wurtz reaction: two alkyl halides + 2 Na -> alkane.",
      "Fittig reaction: two aryl halides + 2 Na -> diphenyl.",
      "Wurtz-Fittig reaction: an alkyl halide + an aryl halide + 2 Na -> alkylbenzene (toluene)."
    ],
    "hinglishMentorNote": "Aryl halide + Alkyl halide + Na in ether = Wurtz-Fittig reaction. Isliye Option (A) bilkul sahi answer hai.",
    "shortcutTrick": "Aryl + Alkyl + Na = Wurtz-Fittig."
  },
  {
    "id": "rp-neet04-q092",
    "track": "NEET",
    "subject": "Chemistry",
    "chapterId": "neet-set04-92",
    "chapterName": "Aldehydes - Clemmensen Reduction",
    "ncertRef": "NCERT 2026-27 (Aldehydes - Clemmensen Reduction)",
    "yearTag": "NEET 2021",
    "format": "MCQ",
    "difficulty": "Moderate",
    "prompt": "The reagent used in Clemmensen reduction to reduce the carbonyl group (>C=O) of aldehydes and ketones directly to a methylene group (>CH2) is:",
    "options": [
      "Zn-Hg / conc. HCl",
      "NH2-NH2 / KOH / ethylene glycol",
      "LiAlH4 in dry ether",
      "NaBH4 in ethanol"
    ],
    "correctIndex": 0,
    "solutionSteps": [
      "Clemmensen reduction uses zinc amalgam (Zn-Hg) and concentrated hydrochloric acid (conc. HCl).",
      "Wolff-Kishner reduction uses hydrazine (NH2-NH2) followed by heating with KOH in ethylene glycol."
    ],
    "hinglishMentorNote": "Clemmensen = Zn-Hg / conc. HCl (acidic medium). Wolff-Kishner = NH2NH2 / KOH (basic medium). Isliye Option (A) bilkul sahi answer hai.",
    "shortcutTrick": "Clemmensen = Zn-Hg / conc. HCl."
  },
  {
    "id": "rp-neet04-q093",
    "track": "NEET",
    "subject": "Chemistry",
    "chapterId": "neet-set04-93",
    "chapterName": "Amines - Carbylamine vs Mustard Oil Test",
    "ncertRef": "NCERT 2026-27 (Amines - Carbylamine vs Mustard Oil Test)",
    "yearTag": "NEET 2022",
    "format": "MCQ",
    "difficulty": "Tough",
    "prompt": "When a primary amine is heated with carbon disulfide (CS2) followed by mercuric chloride (HgCl2), an alkyl isothiocyanate with the characteristic odor of mustard oil is formed. This test is called:",
    "options": [
      "Hofmann mustard oil reaction",
      "Carbylamine test",
      "Hinsberg test",
      "Libermann nitroso reaction"
    ],
    "correctIndex": 0,
    "solutionSteps": [
      "R-NH2 + S=C=S -> R-NH-CS-SH -(HgCl2)-> R-N=C=S (alkyl isothiocyanate) + HgS + 2 HCl.",
      "This reaction produces a pungent smell like mustard oil and is specific to primary amines (Hofmann mustard oil reaction)."
    ],
    "hinglishMentorNote": "Primary amine + CS2 + HgCl2 se alkyl isothiocyanate banta hai jiski mustard oil jaisi smell hoti hai. Isliye Option (A) bilkul sahi answer hai.",
    "shortcutTrick": "Mustard oil test = Primary amines."
  },
  {
    "id": "rp-neet04-q094",
    "track": "NEET",
    "subject": "Chemistry",
    "chapterId": "neet-set04-94",
    "chapterName": "Amines - Gattermann vs Sandmeyer Reaction",
    "ncertRef": "NCERT 2026-27 (Amines - Gattermann vs Sandmeyer Reaction)",
    "yearTag": "NEET 2021",
    "format": "MCQ",
    "difficulty": "Easy",
    "prompt": "In the conversion of benzenediazonium chloride to chlorobenzene or bromobenzene, using copper powder in the presence of corresponding halogen acid (Cu / HCl or Cu / HBr) is known as:",
    "options": [
      "Gattermann reaction",
      "Sandmeyer reaction",
      "Balz-Schiemann reaction",
      "Wurtz reaction"
    ],
    "correctIndex": 0,
    "solutionSteps": [
      "Conversion of benzenediazonium chloride using cuprous halide (Cu2Cl2 / HCl or Cu2Br2 / HBr) is the Sandmeyer reaction.",
      "Replacing cuprous halide with copper powder in the presence of HX (Cu / HCl) is called the Gattermann reaction (yield is generally lower than Sandmeyer)."
    ],
    "hinglishMentorNote": "Copper powder (Cu / HCl) use karne wali reaction Gattermann reaction hoti hai; Cu2Cl2 / HCl Sandmeyer reaction hoti hai. Isliye Option (A) bilkul sahi answer hai.",
    "shortcutTrick": "Cu powder + HCl = Gattermann reaction."
  },
  {
    "id": "rp-neet04-q095",
    "track": "NEET",
    "subject": "Chemistry",
    "chapterId": "neet-set04-95",
    "chapterName": "Coordination - Coordination Isomerism",
    "ncertRef": "NCERT 2026-27 (Coordination - Coordination Isomerism)",
    "yearTag": "NEET 2021",
    "format": "MCQ",
    "difficulty": "Moderate",
    "prompt": "The pair of complex compounds [Co(NH3)6][Cr(CN)6] and [Cr(NH3)6][Co(CN)6] represents an example of:",
    "options": [
      "Coordination isomerism",
      "Linkage isomerism",
      "Ionization isomerism",
      "Hydrate isomerism"
    ],
    "correctIndex": 0,
    "solutionSteps": [
      "Coordination isomerism occurs in compounds containing both complex cation and complex anion.",
      "It arises from the interchange of ligands between the two coordination spheres: NH3 coordinated to Co and CN^- to Cr in one isomer, and vice versa in the other."
    ],
    "hinglishMentorNote": "Jab cation aur anion dono coordination complexes hon aur ligands interchange ho jayein, use Coordination Isomerism kehte hain. Isliye Option (A) bilkul sahi answer hai.",
    "shortcutTrick": "Interchange of ligands between complex ions = Coordination isomerism."
  },
  {
    "id": "rp-neet04-q096",
    "track": "NEET",
    "subject": "Chemistry",
    "chapterId": "neet-set04-96",
    "chapterName": "Biomolecules - Glycogen Animal Starch",
    "ncertRef": "NCERT 2026-27 (Biomolecules - Glycogen Animal Starch)",
    "yearTag": "NEET 2020",
    "format": "MCQ",
    "difficulty": "Tough",
    "prompt": "The major storage polysaccharide in animal cells, also known as \"animal starch\", stored predominantly in liver and muscles is:",
    "options": [
      "Glycogen",
      "Amylose",
      "Cellulose",
      "Chitin"
    ],
    "correctIndex": 0,
    "solutionSteps": [
      "Glycogen is a branched polymer of alpha-D-glucose similar in structure to amylopectin, but more extensively branched.",
      "It is stored in liver and skeletal muscles to supply glucose upon glucagon/epinephrine stimulation."
    ],
    "hinglishMentorNote": "Animals me glucose Glycogen (animal starch) ke roop me liver aur muscles me store hota hai. Isliye Option (A) bilkul sahi answer hai.",
    "shortcutTrick": "Animal starch = Glycogen."
  },
  {
    "id": "rp-neet04-q097",
    "track": "NEET",
    "subject": "Chemistry",
    "chapterId": "neet-set04-97",
    "chapterName": "Some Basic Concepts - Mole Fraction of Solute",
    "ncertRef": "NCERT 2026-27 (Some Basic Concepts - Mole Fraction of Solute)",
    "yearTag": "NEET 2022",
    "format": "MCQ",
    "difficulty": "Easy",
    "prompt": "The mole fraction of a solute in a 1.00 m (molal) aqueous solution is: (Molar mass of water = 18 g/mol)",
    "options": [
      "0.0177",
      "0.0344",
      "0.1000",
      "0.0555"
    ],
    "correctIndex": 0,
    "solutionSteps": [
      "1.00 molal solution means 1.00 mole of solute dissolved in 1000 g of water.",
      "Moles of water n_water = 1000 / 18 = 55.56 mol.",
      "Mole fraction of solute x = 1.00 / (1.00 + 55.56) = 1.00 / 56.56 = 0.0177."
    ],
    "hinglishMentorNote": "1 molal aqueous solution me solute ka mole fraction hamesha 0.0177 hota hai (1 / 56.56). Isliye Option (A) bilkul sahi answer hai.",
    "shortcutTrick": "Mole fraction of 1 m solution = 1 / 56.56 = 0.0177."
  },
  {
    "id": "rp-neet04-q098",
    "track": "NEET",
    "subject": "Chemistry",
    "chapterId": "neet-set04-98",
    "chapterName": "p-Block - Interhalogen Compounds Reactivity",
    "ncertRef": "NCERT 2026-27 (p-Block - Interhalogen Compounds Reactivity)",
    "yearTag": "NEET 2023",
    "format": "MCQ",
    "difficulty": "Moderate",
    "prompt": "Interhalogen compounds (like ICl, ClF3) are generally MORE reactive than pure halogens (except fluorine) because:",
    "options": [
      "The X-X' bond in interhalogens is weaker than the X-X bond in pure halogens",
      "Interhalogens are ionic compounds",
      "Interhalogens have larger bond dissociation enthalpy",
      "Halogens have higher polarity"
    ],
    "correctIndex": 0,
    "solutionSteps": [
      "The covalent bond X-X' between two different halogen atoms is polar and weaker (lower bond dissociation enthalpy) than the non-polar X-X bond in pure halogens.",
      "Hence, interhalogen compounds are more reactive than halogens (with the exception of F2 which has exceptionally weak F-F bond due to lone pair repulsions)."
    ],
    "hinglishMentorNote": "X-X' bond polarity ki wajah se weak hota hai, isliye interhalogens zyada reactive hote hain. Isliye Option (A) bilkul sahi answer hai.",
    "shortcutTrick": "X-X' bond is weaker than X-X bond."
  },
  {
    "id": "rp-neet04-q099",
    "track": "NEET",
    "subject": "Chemistry",
    "chapterId": "neet-set04-99",
    "chapterName": "Aldehydes - Rosenmund Reduction",
    "ncertRef": "NCERT 2026-27 (Aldehydes - Rosenmund Reduction)",
    "yearTag": "NEET 2021",
    "format": "MCQ",
    "difficulty": "Tough",
    "prompt": "Catalytic hydrogenation of benzoyl chloride using H2 gas over palladium catalyst supported on barium sulfate (Pd-BaSO4) poisoned with sulfur or quinoline yields benzaldehyde. This reaction is known as:",
    "options": [
      "Rosenmund reduction",
      "Stephen reduction",
      "Etard reaction",
      "Gattermann-Koch reaction"
    ],
    "correctIndex": 0,
    "solutionSteps": [
      "Acyl chloride (R-COCl) is selectively reduced to aldehyde (R-CHO) by H2 over Pd-BaSO4.",
      "BaSO4 poisoned with sulfur or quinoline partially deactivates the catalyst, preventing further reduction of aldehyde to alcohol (Rosenmund reduction)."
    ],
    "hinglishMentorNote": "Acid chloride ko aldehyde me convert karne ke liye H2 / Pd-BaSO4 use hota hai jise Rosenmund reduction kehte hain. Isliye Option (A) bilkul sahi answer hai.",
    "shortcutTrick": "RCOCl -> RCHO (Pd-BaSO4) = Rosenmund reduction."
  },
  {
    "id": "rp-neet04-q100",
    "track": "NEET",
    "subject": "Chemistry",
    "chapterId": "neet-set04-100",
    "chapterName": "Thermodynamics - Entropy Change for Phase Transition",
    "ncertRef": "NCERT 2026-27 (Thermodynamics - Entropy Change for Phase Transition)",
    "yearTag": "NEET 2021",
    "format": "MCQ",
    "difficulty": "Easy",
    "prompt": "The enthalpy of fusion of ice is 6.0 kJ/mol at 0 deg C. The entropy change (Delta S_fusion) for melting of one mole of ice is:",
    "options": [
      "21.98 J/(K mol)",
      "60.0 J/(K mol)",
      "2.20 J/(K mol)",
      "219.8 J/(K mol)"
    ],
    "correctIndex": 0,
    "solutionSteps": [
      "At equilibrium phase transition: Delta S_fusion = Delta H_fusion / T_fusion.",
      "T_fusion = 0 deg C = 273.15 K.",
      "Delta S = (6000 J/mol) / 273.15 K = 21.98 J/(K mol)."
    ],
    "hinglishMentorNote": "Delta S = Delta H / T. Temperature ko hamesha Kelvin (273 K) me rakho: 6000 / 273.15 = 21.98. Isliye Option (A) bilkul sahi answer hai.",
    "shortcutTrick": "Delta S = 6000 / 273.15 = 21.98 J/(K mol)."
  },
  {
    "id": "rp-neet04-q101",
    "track": "NEET",
    "subject": "Biology",
    "chapterId": "neet-set04-101",
    "chapterName": "Living World - Herbarium Function",
    "ncertRef": "NCERT 2026-27 (Living World - Herbarium Function)",
    "yearTag": "NEET 2020",
    "format": "MCQ",
    "difficulty": "Moderate",
    "prompt": "Which of the following statements is NOT correct regarding a herbarium?",
    "options": [
      "Herbarium serves as a quick referral system in taxonomical studies",
      "Plant specimens are preserved in liquid preservative solutions in jars",
      "Label contains date, place of collection, English, local and botanical names",
      "Dried, pressed and preserved plant specimens are mounted on sheets"
    ],
    "correctIndex": 1,
    "solutionSteps": [
      "In herbarium, plant specimens are dried, pressed, and mounted on sheets, NOT placed in liquid preservatives in jars (that is done in museums).",
      "Herbarium sheets carry a label in the lower right corner with complete collection data."
    ],
    "hinglishMentorNote": "Herbarium sheets par dry pressed plants hote hain, liquid jar museum me hota hai. Isliye Option (B) bilkul sahi answer hai.",
    "shortcutTrick": "Herbarium = Dried and pressed sheets."
  },
  {
    "id": "rp-neet04-q102",
    "track": "NEET",
    "subject": "Biology",
    "chapterId": "neet-set04-102",
    "chapterName": "Biological Classification - Viroids Structure",
    "ncertRef": "NCERT 2026-27 (Biological Classification - Viroids Structure)",
    "yearTag": "NEET 2021",
    "format": "MCQ",
    "difficulty": "Tough",
    "prompt": "Viroids differ from viruses in having:",
    "options": [
      "Free RNA without a protein coat",
      "DNA with a protein coat",
      "RNA enclosed in a protein coat",
      "Free DNA without a protein coat"
    ],
    "correctIndex": 0,
    "solutionSteps": [
      "Discovered by T.O. Diener in 1971.",
      "Viroids are infectious agents smaller than viruses consisting of a free, low molecular weight single-stranded RNA lacking any protein coat (capsid)."
    ],
    "hinglishMentorNote": "Viroids = Free RNA molecule without protein coat. Isliye Option (A) bilkul sahi answer hai.",
    "shortcutTrick": "Viroid = Free RNA (no capsid)."
  },
  {
    "id": "rp-neet04-q103",
    "track": "NEET",
    "subject": "Biology",
    "chapterId": "neet-set04-103",
    "chapterName": "Plant Kingdom - Red Algae Storage",
    "ncertRef": "NCERT 2026-27 (Plant Kingdom - Red Algae Storage)",
    "yearTag": "NEET 2022",
    "format": "MCQ",
    "difficulty": "Easy",
    "prompt": "Floridean starch is the reserve food material found in:",
    "options": [
      "Rhodophyceae (Red algae)",
      "Phaeophyceae (Brown algae)",
      "Chlorophyceae (Green algae)",
      "Cyanophyceae (Blue-green algae)"
    ],
    "correctIndex": 0,
    "solutionSteps": [
      "In Rhodophyceae (red algae), reserve food is stored as floridean starch.",
      "Its structure is very similar to amylopectin and glycogen."
    ],
    "hinglishMentorNote": "Red algae me Floridean starch hota hai jo amylopectin aur glycogen jaisa dikhta hai. Isliye Option (A) bilkul sahi answer hai.",
    "shortcutTrick": "Rhodophyceae = Floridean starch."
  },
  {
    "id": "rp-neet04-q104",
    "track": "NEET",
    "subject": "Biology",
    "chapterId": "neet-set04-104",
    "chapterName": "Morphology - Stilt Roots in Maize",
    "ncertRef": "NCERT 2026-27 (Morphology - Stilt Roots in Maize)",
    "yearTag": "NEET 2021",
    "format": "MCQ",
    "difficulty": "Moderate",
    "prompt": "In maize and sugarcane, supportive roots that arise obliquely from the lower nodes of the stem to anchor the plant in soil are called:",
    "options": [
      "Stilt roots",
      "Prop roots",
      "Pneumatophores",
      "Nodulated roots"
    ],
    "correctIndex": 0,
    "solutionSteps": [
      "Stilt roots arise from the basal nodes of the stem in tall grasses like maize (Zea mays) and sugarcane to provide mechanical support.",
      "Prop roots arise from horizontal branches in banyan trees (Ficus)."
    ],
    "hinglishMentorNote": "Maize aur sugarcane ke lower stem nodes se nikalne wali supporting roots Stilt roots kehlati hain. Isliye Option (A) bilkul sahi answer hai.",
    "shortcutTrick": "Maize lower nodes = Stilt roots."
  },
  {
    "id": "rp-neet04-q105",
    "track": "NEET",
    "subject": "Biology",
    "chapterId": "neet-set04-105",
    "chapterName": "Morphology - Fabaceae Floral Formula",
    "ncertRef": "NCERT 2026-27 (Morphology - Fabaceae Floral Formula)",
    "yearTag": "NEET 2021",
    "format": "MCQ",
    "difficulty": "Tough",
    "prompt": "The correct floral formula of family Fabaceae (Pea family) is:",
    "options": [
      "% K(5) C1+2+(2) A(9)+1 G_1",
      "+ K(5) C(5) A5 G_(2)",
      "+ P(3+3) A3+3 G_(3)",
      "% K5 C5 A10 G1"
    ],
    "correctIndex": 0,
    "solutionSteps": [
      "Fabaceae flowers are zygomorphic (%), bisexual.",
      "Calyx: 5 sepals, gamosepalous K(5).",
      "Corolla: 5 petals, vexillary aestivation C1+2+(2) (standard, wings, keel).",
      "Androecium: 10 stamens, diadelphous A(9)+1.",
      "Gynoecium: superior monocarpellary G_1."
    ],
    "hinglishMentorNote": "Fabaceae ka vexillary corolla C 1+2+(2) aur diadelphous stamens A(9)+1 trademark pehchan hai. Isliye Option (A) bilkul sahi answer hai.",
    "shortcutTrick": "Fabaceae = % K(5) C1+2+(2) A(9)+1 G_1."
  },
  {
    "id": "rp-neet04-q106",
    "track": "NEET",
    "subject": "Biology",
    "chapterId": "neet-set04-106",
    "chapterName": "Anatomy - Casparian Strips Material",
    "ncertRef": "NCERT 2026-27 (Anatomy - Casparian Strips Material)",
    "yearTag": "NEET 2022",
    "format": "MCQ",
    "difficulty": "Easy",
    "prompt": "Casparian strips present on the radial and tangential walls of the endodermal cells of roots are composed of an impermeable waxy material called:",
    "options": [
      "Suberin",
      "Lignin",
      "Cutin",
      "Pectin"
    ],
    "correctIndex": 0,
    "solutionSteps": [
      "Root endodermis cells have tangential as well as radial walls deposited with water-impermeable, waxy material suberin in the form of Casparian strips.",
      "This forces water and solutes to cross the endodermis through the symplast pathway."
    ],
    "hinglishMentorNote": "Casparian strips Suberin ki bani hoti hain jo water ke liye impermeable hoti hai. Isliye Option (A) bilkul sahi answer hai.",
    "shortcutTrick": "Casparian strip = Suberin."
  },
  {
    "id": "rp-neet04-q107",
    "track": "NEET",
    "subject": "Biology",
    "chapterId": "neet-set04-107",
    "chapterName": "Anatomy - Sieve Tube Elements",
    "ncertRef": "NCERT 2026-27 (Anatomy - Sieve Tube Elements)",
    "yearTag": "NEET 2023",
    "format": "MCQ",
    "difficulty": "Moderate",
    "prompt": "Mature sieve tube elements of angiosperm phloem are unique because they possess:",
    "options": [
      "A peripheral cytoplasm and large vacuole but LACK a nucleus",
      "A large central nucleus and dense cytoplasm",
      "No cytoplasm and dead cell wall",
      "Lignified thick secondary walls"
    ],
    "correctIndex": 0,
    "solutionSteps": [
      "A mature sieve tube element possesses a peripheral layer of cytoplasm and a large central vacuole, but lacks a nucleus.",
      "Its physiological functions are controlled by the nucleus of the adjacent companion cell via plasmodesmata."
    ],
    "hinglishMentorNote": "Mature sieve tube me nucleus absent hota hai; companion cell ka nucleus usko control karta hai. Isliye Option (A) bilkul sahi answer hai.",
    "shortcutTrick": "Sieve tube = No nucleus (companion cell controls)."
  },
  {
    "id": "rp-neet04-q108",
    "track": "NEET",
    "subject": "Biology",
    "chapterId": "neet-set04-108",
    "chapterName": "Cell Biology - Golgi Apparatus Cis and Trans Face",
    "ncertRef": "NCERT 2026-27 (Cell Biology - Golgi Apparatus Cis and Trans Face)",
    "yearTag": "NEET 2020",
    "format": "MCQ",
    "difficulty": "Tough",
    "prompt": "In the Golgi apparatus, cisternae have distinct polar faces. The convex forming face and the concave maturing face are respectively called:",
    "options": [
      "Cis face and Trans face",
      "Trans face and Cis face",
      "Cristae and Matrix",
      "Inner face and Outer face"
    ],
    "correctIndex": 0,
    "solutionSteps": [
      "Golgi cisternae are arranged concentrically near the nucleus.",
      "Convex face = cis or forming face (receives transport vesicles from ER).",
      "Concave face = trans or maturing face (buds off secretory vesicles)."
    ],
    "hinglishMentorNote": "Forming face = Cis (convex); Maturing face = Trans (concave). Isliye Option (A) bilkul sahi answer hai.",
    "shortcutTrick": "Cis = Forming, Trans = Maturing."
  },
  {
    "id": "rp-neet04-q109",
    "track": "NEET",
    "subject": "Biology",
    "chapterId": "neet-set04-109",
    "chapterName": "Cell Biology - Mesosomes in Bacteria",
    "ncertRef": "NCERT 2026-27 (Cell Biology - Mesosomes in Bacteria)",
    "yearTag": "NEET 2021",
    "format": "MCQ",
    "difficulty": "Easy",
    "prompt": "In prokaryotes, mesosomes are specialized membranous structures formed by the infoldings of the:",
    "options": [
      "Plasma membrane",
      "Cell wall",
      "Nuclear membrane",
      "Glycocalyx"
    ],
    "correctIndex": 0,
    "solutionSteps": [
      "Mesosomes are formed by the invagination/infolding of the plasma membrane into the cell.",
      "They participate in cell wall formation, DNA replication, distribution to daughter cells, and cellular respiration."
    ],
    "hinglishMentorNote": "Mesosome prokaryotes me plasma membrane ki infolding hoti hai. Isliye Option (A) bilkul sahi answer hai.",
    "shortcutTrick": "Mesosome = Infolding of plasma membrane."
  },
  {
    "id": "rp-neet04-q110",
    "track": "NEET",
    "subject": "Biology",
    "chapterId": "neet-set04-110",
    "chapterName": "Cell Cycle - Zygotene Synapsis",
    "ncertRef": "NCERT 2026-27 (Cell Cycle - Zygotene Synapsis)",
    "yearTag": "NEET 2022",
    "format": "MCQ",
    "difficulty": "Moderate",
    "prompt": "During prophase I of meiosis, the pairing of homologous chromosomes (synapsis) accompanied by the formation of synaptonemal complex takes place during:",
    "options": [
      "Zygotene stage",
      "Pachytene stage",
      "Diplotene stage",
      "Diakinesis stage"
    ],
    "correctIndex": 0,
    "solutionSteps": [
      "During zygotene stage of Prophase I, chromosomes start pairing together, a process called synapsis.",
      "The complex structure formed by a pair of synapsed homologous chromosomes is called a synaptonemal complex (bivalent/tetrad)."
    ],
    "hinglishMentorNote": "Synapsis aur synaptonemal complex Zygotene stage me banta hai. Isliye Option (A) bilkul sahi answer hai.",
    "shortcutTrick": "Synapsis = Zygotene."
  },
  {
    "id": "rp-neet04-q111",
    "track": "NEET",
    "subject": "Biology",
    "chapterId": "neet-set04-111",
    "chapterName": "Cell Cycle - S Phase Event",
    "ncertRef": "NCERT 2026-27 (Cell Cycle - S Phase Event)",
    "yearTag": "NEET 2020",
    "format": "MCQ",
    "difficulty": "Tough",
    "prompt": "During the S (Synthesis) phase of the cell cycle, which of the following events takes place in the nucleus and cytoplasm respectively?",
    "options": [
      "DNA replication in nucleus and centriole duplication in cytoplasm",
      "DNA replication and spindle formation in nucleus",
      "Chromosome condensation and nuclear membrane breakdown",
      "Protein synthesis and cell growth only"
    ],
    "correctIndex": 0,
    "solutionSteps": [
      "During S phase, DNA replication occurs in the nucleus (amount of DNA doubles from 2C to 4C, chromosome number remains 2n).",
      "Simultaneously, the centriole duplicates in the cytoplasm of animal cells."
    ],
    "hinglishMentorNote": "S-phase me nucleus me DNA replicate hota hai aur cytoplasm me centriole duplicate hota hai. Isliye Option (A) bilkul sahi answer hai.",
    "shortcutTrick": "S phase = DNA doubles (2C->4C) + Centriole duplicates."
  },
  {
    "id": "rp-neet04-q112",
    "track": "NEET",
    "subject": "Biology",
    "chapterId": "neet-set04-112",
    "chapterName": "Photosynthesis - Non-cyclic Photophosphorylation Products",
    "ncertRef": "NCERT 2026-27 (Photosynthesis - Non-cyclic Photophosphorylation Products)",
    "yearTag": "NEET 2021",
    "format": "MCQ",
    "difficulty": "Easy",
    "prompt": "The primary products formed during non-cyclic photophosphorylation (Z-scheme) in thylakoids are:",
    "options": [
      "ATP, NADPH and O2",
      "ATP and NADPH only (no O2)",
      "ATP and glucose",
      "NADPH and O2 only"
    ],
    "correctIndex": 0,
    "solutionSteps": [
      "In non-cyclic photophosphorylation involving both PS II and PS I:",
      "Water splitting at PS II releases O2, protons, and electrons.",
      "Electrons pass through ETC generating ATP via chemiosmosis and reduce NADP^+ to NADPH at the stromal side."
    ],
    "hinglishMentorNote": "Z-scheme me ATP, NADPH aur O2 teeno bante hain. Isliye Option (A) bilkul sahi answer hai.",
    "shortcutTrick": "Z-scheme = ATP + NADPH + O2."
  },
  {
    "id": "rp-neet04-q113",
    "track": "NEET",
    "subject": "Biology",
    "chapterId": "neet-set04-113",
    "chapterName": "Photosynthesis - RuBisCO Dual Nature",
    "ncertRef": "NCERT 2026-27 (Photosynthesis - RuBisCO Dual Nature)",
    "yearTag": "NEET 2023",
    "format": "MCQ",
    "difficulty": "Moderate",
    "prompt": "The enzyme RuBisCO has an active site that can bind to both CO2 and O2. When RuBisCO binds to O2 in C3 plants, it forms:",
    "options": [
      "One molecule of 3-PGA and one molecule of 2-phosphoglycolate",
      "Two molecules of 3-PGA",
      "Two molecules of phosphoglycolate",
      "One molecule of oxaloacetate and one molecule of malate"
    ],
    "correctIndex": 0,
    "solutionSteps": [
      "In C3 plants under high O2/CO2 ratio, RuBisCO acts as oxygenase.",
      "RuBP (5C) + O2 -> 1 molecule of 3-PGA (3C) + 1 molecule of 2-phosphoglycolate (2C) (photorespiration, wasteful process)."
    ],
    "hinglishMentorNote": "Photorespiration me RuBP se 1 molecule 3-PGA (3C) aur 1 molecule Phosphoglycolate (2C) banta hai. Isliye Option (A) bilkul sahi answer hai.",
    "shortcutTrick": "RuBisCO + O2 -> 3-PGA (3C) + Phosphoglycolate (2C)."
  },
  {
    "id": "rp-neet04-q114",
    "track": "NEET",
    "subject": "Biology",
    "chapterId": "neet-set04-114",
    "chapterName": "Photosynthesis - Kranz Anatomy",
    "ncertRef": "NCERT 2026-27 (Photosynthesis - Kranz Anatomy)",
    "yearTag": "NEET 2022",
    "format": "MCQ",
    "difficulty": "Tough",
    "prompt": "Kranz anatomy with large bundle sheath cells containing numerous chloroplasts and thick walls impervious to gas exchange is characteristic of:",
    "options": [
      "C4 plants (e.g. Maize, Sugarcane)",
      "C3 plants (e.g. Wheat, Rice)",
      "CAM plants only",
      "Gymnosperms"
    ],
    "correctIndex": 0,
    "solutionSteps": [
      "Kranz anatomy is typical of C4 plants (e.g. maize, sugarcane, sorghum).",
      "Bundle sheath cells have multiple layers, thick walls without intercellular spaces, and large agranal chloroplasts rich in RuBisCO to prevent photorespiration."
    ],
    "hinglishMentorNote": "Kranz anatomy C4 plants (Maize, Sugarcane) me hoti hai, jo photorespiration se bachati hai. Isliye Option (A) bilkul sahi answer hai.",
    "shortcutTrick": "Kranz anatomy = C4 plants."
  },
  {
    "id": "rp-neet04-q115",
    "track": "NEET",
    "subject": "Biology",
    "chapterId": "neet-set04-115",
    "chapterName": "Respiration - Glycolysis End Product",
    "ncertRef": "NCERT 2026-27 (Respiration - Glycolysis End Product)",
    "yearTag": "NEET 2020",
    "format": "MCQ",
    "difficulty": "Easy",
    "prompt": "During glycolysis (EMP pathway), one molecule of glucose (6C) is partially oxidized into:",
    "options": [
      "Two molecules of pyruvic acid (3C)",
      "One molecule of citric acid (6C)",
      "Two molecules of acetyl CoA (2C)",
      "Two molecules of lactic acid (3C)"
    ],
    "correctIndex": 0,
    "solutionSteps": [
      "Glycolysis occurs in the cytoplasm of all living cells.",
      "1 molecule of glucose (6C) is broken down via 10 enzyme-catalyzed steps into 2 molecules of pyruvic acid (3C) with a net gain of 2 ATP and 2 NADH."
    ],
    "hinglishMentorNote": "Glycolysis me 1 glucose se 2 pyruvic acid bante hain cytoplasm me. Isliye Option (A) bilkul sahi answer hai.",
    "shortcutTrick": "1 Glucose -> 2 Pyruvate + 2 ATP + 2 NADH."
  },
  {
    "id": "rp-neet04-q116",
    "track": "NEET",
    "subject": "Biology",
    "chapterId": "neet-set04-116",
    "chapterName": "Respiration - Complex IV of ETS",
    "ncertRef": "NCERT 2026-27 (Respiration - Complex IV of ETS)",
    "yearTag": "NEET 2021",
    "format": "MCQ",
    "difficulty": "Moderate",
    "prompt": "Complex IV of the inner mitochondrial electron transport chain (ETS) is:",
    "options": [
      "Cytochrome c oxidase containing cytochromes a and a3 and two copper centres",
      "NADH dehydrogenase",
      "Succinate dehydrogenase",
      "Cytochrome bc1 complex"
    ],
    "correctIndex": 0,
    "solutionSteps": [
      "Complex I = NADH dehydrogenase.",
      "Complex II = Succinate dehydrogenase.",
      "Complex III = Cytochrome bc1 complex.",
      "Complex IV = Cytochrome c oxidase (contains cytochromes a, a3 and two copper centres Cu_A and Cu_B)."
    ],
    "hinglishMentorNote": "Complex IV = Cytochrome c oxidase complex (cyt a, a3 and 2 copper centres). Isliye Option (A) bilkul sahi answer hai.",
    "shortcutTrick": "Complex IV = Cytochrome c oxidase."
  },
  {
    "id": "rp-neet04-q117",
    "track": "NEET",
    "subject": "Biology",
    "chapterId": "neet-set04-117",
    "chapterName": "Respiration - RQ of Organic Acids",
    "ncertRef": "NCERT 2026-27 (Respiration - RQ of Organic Acids)",
    "yearTag": "NEET 2023",
    "format": "MCQ",
    "difficulty": "Tough",
    "prompt": "When organic acids like malic acid (C4H6O5) are broken down as respiratory substrates in succulents, the Respiratory Quotient (RQ) is:",
    "options": [
      "Greater than 1 (approx 1.33)",
      "Less than 1 (approx 0.7)",
      "Equal to 1.0",
      "Zero"
    ],
    "correctIndex": 0,
    "solutionSteps": [
      "Equation: C4H6O5 + 3 O2 -> 4 CO2 + 3 H2O.",
      "RQ = CO2 evolved / O2 consumed = 4 / 3 = 1.33.",
      "Because organic acids contain high internal oxygen content, less external O2 is required, making RQ > 1."
    ],
    "hinglishMentorNote": "Organic acids ka RQ 1 se zyada (> 1) hota hai kyunki inme oxygen pehle se zyada hota hai. Isliye Option (A) bilkul sahi answer hai.",
    "shortcutTrick": "RQ of organic acids = > 1 (approx 1.33)."
  },
  {
    "id": "rp-neet04-q118",
    "track": "NEET",
    "subject": "Biology",
    "chapterId": "neet-set04-118",
    "chapterName": "Plant Growth - Auxin Apical Dominance",
    "ncertRef": "NCERT 2026-27 (Plant Growth - Auxin Apical Dominance)",
    "yearTag": "NEET 2020",
    "format": "MCQ",
    "difficulty": "Easy",
    "prompt": "The phenomenon where growing apical bud inhibits the growth of lateral (axillary) buds is called apical dominance. It is caused by:",
    "options": [
      "Auxin",
      "Gibberellin",
      "Cytokinin",
      "Abscisic acid"
    ],
    "correctIndex": 0,
    "solutionSteps": [
      "Apical bud synthesizes auxin (IAA) which moves basipetally and suppresses the outgrowth of axillary lateral buds.",
      "Decapitation (removal of shoot tip) promotes lateral branching (used in tea plucking and hedge-making)."
    ],
    "hinglishMentorNote": "Apical dominance Auxin ki wajah se hoti hai. Shoot tip cut karne par lateral branches khil jaati hain. Isliye Option (A) bilkul sahi answer hai.",
    "shortcutTrick": "Apical dominance = Auxin."
  },
  {
    "id": "rp-neet04-q119",
    "track": "NEET",
    "subject": "Biology",
    "chapterId": "neet-set04-119",
    "chapterName": "Plant Growth - Stress Hormone",
    "ncertRef": "NCERT 2026-27 (Plant Growth - Stress Hormone)",
    "yearTag": "NEET 2023",
    "format": "MCQ",
    "difficulty": "Moderate",
    "prompt": "Which plant growth regulator is known as the \"stress hormone\" because it stimulates closure of stomata during water stress and promotes seed dormancy?",
    "options": [
      "Abscisic acid (ABA)",
      "Ethylene",
      "Gibberellic acid (GA3)",
      "Zeatin"
    ],
    "correctIndex": 0,
    "solutionSteps": [
      "Abscisic acid (ABA) acts as a general plant growth inhibitor and stress hormone.",
      "During drought, ABA causes rapid stomatal closure in leaves to prevent water loss and promotes seed dormancy to withstand desiccation."
    ],
    "hinglishMentorNote": "Stress hormone ABA (Abscisic acid) hota hai jo stomata band karwata hai. Isliye Option (A) bilkul sahi answer hai.",
    "shortcutTrick": "Stress hormone = ABA (Abscisic acid)."
  },
  {
    "id": "rp-neet04-q120",
    "track": "NEET",
    "subject": "Biology",
    "chapterId": "neet-set04-120",
    "chapterName": "Reproduction in Plants - Female Gametophyte Cells",
    "ncertRef": "NCERT 2026-27 (Reproduction in Plants - Female Gametophyte Cells)",
    "yearTag": "NEET 2021",
    "format": "MCQ",
    "difficulty": "Tough",
    "prompt": "A typical mature angiosperm embryo sac (Polygonum type) at the time of fertilization is:",
    "options": [
      "7-celled and 8-nucleate",
      "8-celled and 7-nucleate",
      "8-celled and 8-nucleate",
      "7-celled and 7-nucleate"
    ],
    "correctIndex": 0,
    "solutionSteps": [
      "A typical embryo sac consists of: 3 antipodal cells at chalazal end, 1 central cell with 2 polar nuclei, and 1 egg apparatus (1 egg + 2 synergids) at micropylar end.",
      "Total cells = 3 + 1 + 3 = 7 cells. Total nuclei = 3 + 2 + 3 = 8 nuclei."
    ],
    "hinglishMentorNote": "Polygonum type embryo sac 7-celled aur 8-nucleate hota hai. Isliye Option (A) bilkul sahi answer hai.",
    "shortcutTrick": "Embryo sac = 7-celled, 8-nucleate."
  },
  {
    "id": "rp-neet04-q121",
    "track": "NEET",
    "subject": "Biology",
    "chapterId": "neet-set04-121",
    "chapterName": "Reproduction in Plants - Filiform Apparatus",
    "ncertRef": "NCERT 2026-27 (Reproduction in Plants - Filiform Apparatus)",
    "yearTag": "NEET 2020",
    "format": "MCQ",
    "difficulty": "Easy",
    "prompt": "The filiform apparatus is a special cellular thickening present in:",
    "options": [
      "Synergids of the embryo sac",
      "Antipodal cells",
      "Egg cell",
      "Central cell"
    ],
    "correctIndex": 0,
    "solutionSteps": [
      "Synergids have special finger-like cellular thickenings at their micropylar tip called the filiform apparatus.",
      "It plays a crucial role in guiding the entry of the pollen tube into the synergid."
    ],
    "hinglishMentorNote": "Filiform apparatus synergids ke micropylar tip par hota hai aur pollen tube ko guide karta hai. Isliye Option (A) bilkul sahi answer hai.",
    "shortcutTrick": "Filiform apparatus = Synergids (guides pollen tube)."
  },
  {
    "id": "rp-neet04-q122",
    "track": "NEET",
    "subject": "Biology",
    "chapterId": "neet-set04-122",
    "chapterName": "Reproduction in Plants - Double Fertilization",
    "ncertRef": "NCERT 2026-27 (Reproduction in Plants - Double Fertilization)",
    "yearTag": "NEET 2022",
    "format": "MCQ",
    "difficulty": "Moderate",
    "prompt": "Double fertilization in angiosperms involves:",
    "options": [
      "Syngamy (egg + male gamete) and Triple fusion (polar nuclei + male gamete)",
      "Fertilization of egg by two male gametes",
      "Two eggs fertilized by two pollen tubes",
      "Fusion of synergids with central cell"
    ],
    "correctIndex": 0,
    "solutionSteps": [
      "Discovered by S.G. Nawaschin.",
      "One male gamete fuses with the egg cell nucleus to form a diploid zygote (Syngamy).",
      "The second male gamete fuses with the diploid secondary nucleus (two polar nuclei) to form a triploid primary endosperm nucleus (PEN) (Triple fusion)."
    ],
    "hinglishMentorNote": "Double fertilization = Syngamy (zygote 2n) + Triple fusion (PEN 3n). Isliye Option (A) bilkul sahi answer hai.",
    "shortcutTrick": "Double fertilization = Syngamy + Triple fusion."
  },
  {
    "id": "rp-neet04-q123",
    "track": "NEET",
    "subject": "Biology",
    "chapterId": "neet-set04-123",
    "chapterName": "Genetics - Incomplete Dominance Ratio",
    "ncertRef": "NCERT 2026-27 (Genetics - Incomplete Dominance Ratio)",
    "yearTag": "NEET 2021",
    "format": "MCQ",
    "difficulty": "Tough",
    "prompt": "In snapdragon (Antirrhinum majus), when a true-breeding red-flowered plant (RR) is crossed with a white-flowered plant (rr), the F2 phenotypic and genotypic ratios are:",
    "options": [
      "1 Red : 2 Pink : 1 White (both ratios identical: 1:2:1)",
      "3 Red : 1 White (phenotypic) and 1:2:1 (genotypic)",
      "9:3:3:1",
      "2 Pink : 2 White"
    ],
    "correctIndex": 0,
    "solutionSteps": [
      "Flower color in Antirrhinum shows incomplete dominance.",
      "F1 heterozygote (Rr) produces pink flowers.",
      "Selfing F1 (Rr x Rr) gives F2: 1 RR (red) : 2 Rr (pink) : 1 rr (white).",
      "Both phenotypic and genotypic ratios are identical: 1:2:1."
    ],
    "hinglishMentorNote": "Incomplete dominance me phenotypic aur genotypic ratio dono identical 1:2:1 hote hain. Isliye Option (A) bilkul sahi answer hai.",
    "shortcutTrick": "Incomplete dominance = 1:2:1 (phenotypic & genotypic)."
  },
  {
    "id": "rp-neet04-q124",
    "track": "NEET",
    "subject": "Biology",
    "chapterId": "neet-set04-124",
    "chapterName": "Genetics - Test Cross Purpose",
    "ncertRef": "NCERT 2026-27 (Genetics - Test Cross Purpose)",
    "yearTag": "NEET 2020",
    "format": "MCQ",
    "difficulty": "Easy",
    "prompt": "A test cross is performed in genetics to:",
    "options": [
      "Determine whether a dominant phenotype individual is homozygous or heterozygous",
      "Verify the law of segregation",
      "Produce pure-breeding lines",
      "Study sex linkage"
    ],
    "correctIndex": 0,
    "solutionSteps": [
      "A test cross involves crossing an individual displaying a dominant phenotype (genotype unknown: TT or Tt) with a homozygous recessive parent (tt).",
      "If all progeny show dominant trait, parent is homozygous (TT). If 1:1 ratio is obtained, parent is heterozygous (Tt)."
    ],
    "hinglishMentorNote": "Test cross dominant individual ka unknown genotype pata karne ke liye homozygous recessive se cross hota hai. Isliye Option (A) bilkul sahi answer hai.",
    "shortcutTrick": "Test cross = Unknown dominant x Homozygous recessive."
  },
  {
    "id": "rp-neet04-q125",
    "track": "NEET",
    "subject": "Biology",
    "chapterId": "neet-set04-125",
    "chapterName": "Genetics - ABO Blood Group System",
    "ncertRef": "NCERT 2026-27 (Genetics - ABO Blood Group System)",
    "yearTag": "NEET 2023",
    "format": "MCQ",
    "difficulty": "Moderate",
    "prompt": "The ABO blood group system in human beings is an excellent example of:",
    "options": [
      "Multiple allelism and Co-dominance",
      "Incomplete dominance and Pleiotropy",
      "Polygenic inheritance only",
      "Epistasis"
    ],
    "correctIndex": 0,
    "solutionSteps": [
      "ABO blood groups are controlled by the gene I, which has three alleles: I^A, I^B and i (Multiple allelism).",
      "When both I^A and I^B are present together in an individual, both express their own glycoproteins, producing AB blood group (Co-dominance)."
    ],
    "hinglishMentorNote": "ABO system Multiple Allelism aur Co-dominance (IA IB) dono ka classic example hai. Isliye Option (A) bilkul sahi answer hai.",
    "shortcutTrick": "ABO blood groups = Multiple alleles + Co-dominance."
  },
  {
    "id": "rp-neet04-q126",
    "track": "NEET",
    "subject": "Biology",
    "chapterId": "neet-set04-126",
    "chapterName": "Molecular Genetics - Meselson-Stahl Heavy Isotope",
    "ncertRef": "NCERT 2026-27 (Molecular Genetics - Meselson-Stahl Heavy Isotope)",
    "yearTag": "NEET 2020",
    "format": "MCQ",
    "difficulty": "Tough",
    "prompt": "In their 1958 experiment proving the semiconservative replication of DNA, Matthew Meselson and Franklin Stahl grew E. coli in a culture medium containing the heavy isotope:",
    "options": [
      "15_N (as 15NH4Cl)",
      "32_P",
      "35_S",
      "14_C"
    ],
    "correctIndex": 0,
    "solutionSteps": [
      "Meselson and Stahl grew E. coli for many generations in a medium where the only nitrogen source was ^15NH4Cl (^15N is a stable heavy isotope, not radioactive).",
      "DNA density was separated and analyzed using CsCl equilibrium density gradient centrifugation."
    ],
    "hinglishMentorNote": "Meselson aur Stahl ne ^15N heavy nitrogen isotope use kiya tha (ye radioactive nahi hota!). Isliye Option (A) bilkul sahi answer hai.",
    "shortcutTrick": "Meselson-Stahl = 15N heavy isotope (CsCl gradient)."
  },
  {
    "id": "rp-neet04-q127",
    "track": "NEET",
    "subject": "Biology",
    "chapterId": "neet-set04-127",
    "chapterName": "Molecular Genetics - Lac Operon Inducer",
    "ncertRef": "NCERT 2026-27 (Molecular Genetics - Lac Operon Inducer)",
    "yearTag": "NEET 2022",
    "format": "MCQ",
    "difficulty": "Easy",
    "prompt": "In the lac operon of E. coli, the inducer molecule that binds to the repressor protein to initiate transcription is:",
    "options": [
      "Allolactose (or Lactose)",
      "Glucose",
      "Galactose",
      "cAMP"
    ],
    "correctIndex": 0,
    "solutionSteps": [
      "Lactose is transported into E. coli cells by permease and converted into allolactose by beta-galactosidase.",
      "Allolactose binds to the repressor protein causing a conformational change that prevents the repressor from binding to the operator, turning on the operon."
    ],
    "hinglishMentorNote": "Lac operon me real inducer Allolactose (lactose ka isomer) hota hai. Isliye Option (A) bilkul sahi answer hai.",
    "shortcutTrick": "Lac operon inducer = Allolactose / Lactose."
  },
  {
    "id": "rp-neet04-q128",
    "track": "NEET",
    "subject": "Biology",
    "chapterId": "neet-set04-128",
    "chapterName": "Microbes - Cyclosporin A Source",
    "ncertRef": "NCERT 2026-27 (Microbes - Cyclosporin A Source)",
    "yearTag": "NEET 2020",
    "format": "MCQ",
    "difficulty": "Moderate",
    "prompt": "Cyclosporin A, used as an immunosuppressive agent in organ-transplant patients, is commercially produced from the fungus:",
    "options": [
      "Trichoderma polysporum",
      "Monascus purpureus",
      "Aspergillus niger",
      "Penicillium notatum"
    ],
    "correctIndex": 0,
    "solutionSteps": [
      "Trichoderma polysporum (a fungus) produces Cyclosporin A, which inhibits T-cell activation and is used as an immunosuppressant.",
      "Monascus purpureus produces statins (blood cholesterol-lowering agents)."
    ],
    "hinglishMentorNote": "Cyclosporin A fungus Trichoderma polysporum se banta hai. Isliye Option (A) bilkul sahi answer hai.",
    "shortcutTrick": "Cyclosporin A = Trichoderma polysporum."
  },
  {
    "id": "rp-neet04-q129",
    "track": "NEET",
    "subject": "Biology",
    "chapterId": "neet-set04-129",
    "chapterName": "Microbes - Streptokinase Clot Buster",
    "ncertRef": "NCERT 2026-27 (Microbes - Streptokinase Clot Buster)",
    "yearTag": "NEET 2021",
    "format": "MCQ",
    "difficulty": "Tough",
    "prompt": "The enzyme streptokinase, widely used as a \"clot buster\" to remove clots from blood vessels of patients suffering from myocardial infarction, is produced by:",
    "options": [
      "Streptococcus bacteria",
      "Clostridium butyricum",
      "Aspergillus niger",
      "Trichoderma polysporum"
    ],
    "correctIndex": 0,
    "solutionSteps": [
      "Streptokinase is an enzyme produced by the bacterium Streptococcus and modified by genetic engineering.",
      "It is used clinically as a clot buster to dissolve blood clots from blood vessels in patients who have suffered myocardial infarction."
    ],
    "hinglishMentorNote": "Streptococcus bacteria se streptokinase enzyme banta hai jo heart attack ke marijon me blood clot ko pighlane ke liye clot buster ka kaam karta hai. Isliye Option (A) bilkul sahi hai.",
    "shortcutTrick": "Streptococcus -> Streptokinase = Clot buster for heart attack patients."
  },
  {
    "id": "rp-neet04-q130",
    "track": "NEET",
    "subject": "Biology",
    "chapterId": "neet-set04-130",
    "chapterName": "Biotechnology - EcoRI Palindromic Sequence",
    "ncertRef": "NCERT 2026-27 (Biotechnology - EcoRI Palindromic Sequence)",
    "yearTag": "NEET 2022",
    "format": "MCQ",
    "difficulty": "Easy",
    "prompt": "The specific palindromic recognition sequence cut by the restriction endonuclease EcoRI is:",
    "options": [
      "5'-GAATTC-3'",
      "5'-GGATCC-3'",
      "5'-AAGCTT-3'",
      "5'-CTGCAG-3'"
    ],
    "correctIndex": 0,
    "solutionSteps": [
      "EcoRI cuts the palindromic sequence: 5'-G | A A T T C-3' and 3'-C T T A A | G-5'.",
      "It cleaves between G and A on both strands, leaving single-stranded sticky ends (overhangs AATT)."
    ],
    "hinglishMentorNote": "EcoRI ka sequence 5'-GAATTC-3' hota hai (G aur A ke beech cut lagta hai). Isliye Option (A) bilkul sahi answer hai.",
    "shortcutTrick": "EcoRI = 5'-GAATTC-3'."
  },
  {
    "id": "rp-neet04-q131",
    "track": "NEET",
    "subject": "Biology",
    "chapterId": "neet-set04-131",
    "chapterName": "Biotechnology - pBR322 Selectable Markers",
    "ncertRef": "NCERT 2026-27 (Biotechnology - pBR322 Selectable Markers)",
    "yearTag": "NEET 2020",
    "format": "MCQ",
    "difficulty": "Moderate",
    "prompt": "In the cloning vector pBR322, the two antibiotic resistance genes that serve as selectable markers are:",
    "options": [
      "Ampicillin resistance (amp^R) and Tetracycline resistance (tet^R)",
      "Kanamycin resistance and Chloramphenicol resistance",
      "Ampicillin resistance and Neomycin resistance",
      "Penicillin resistance and Streptomycin resistance"
    ],
    "correctIndex": 0,
    "solutionSteps": [
      "pBR322 carries amp^R (with PstI, PvuI sites) and tet^R (with BamHI, SalI sites).",
      "These selectable markers allow differentiation between transformants and non-transformants via insertional inactivation."
    ],
    "hinglishMentorNote": "pBR322 me amp^R aur tet^R do selectable markers hote hain. Isliye Option (A) bilkul sahi answer hai.",
    "shortcutTrick": "pBR322 markers = amp^R and tet^R."
  },
  {
    "id": "rp-neet04-q132",
    "track": "NEET",
    "subject": "Biology",
    "chapterId": "neet-set04-132",
    "chapterName": "Biotechnology - Bt Toxin Activation",
    "ncertRef": "NCERT 2026-27 (Biotechnology - Bt Toxin Activation)",
    "yearTag": "NEET 2023",
    "format": "MCQ",
    "difficulty": "Tough",
    "prompt": "Bt toxin protein produced by Bacillus thuringiensis exists as an inactive protoxin in bacteria. In the insect gut, it is converted into an active toxin due to:",
    "options": [
      "Alkaline pH of the insect midgut which solubilizes the crystal protein",
      "Acidic pH of the insect stomach",
      "Enzymatic cleavage by insect saliva",
      "High temperature inside the insect body"
    ],
    "correctIndex": 0,
    "solutionSteps": [
      "Bt toxin is produced as inactive crystalline protoxin protein (Cry protein).",
      "When ingested by an insect, the alkaline pH of the midgut solubilizes the crystals.",
      "Midgut proteases cleave it into an active toxin that binds to midgut epithelial cells, creating pores, causing cell swelling, lysis, and death."
    ],
    "hinglishMentorNote": "Insect ke midgut ka ALKALINE pH protoxin ko dissolve aur activate karta hai. Isliye Option (A) bilkul sahi answer hai.",
    "shortcutTrick": "Bt toxin activation = Alkaline pH of insect midgut."
  },
  {
    "id": "rp-neet04-q133",
    "track": "NEET",
    "subject": "Biology",
    "chapterId": "neet-set04-133",
    "chapterName": "Ecology - Resource Partitioning MacArthur",
    "ncertRef": "NCERT 2026-27 (Ecology - Resource Partitioning MacArthur)",
    "yearTag": "NEET 2022",
    "format": "MCQ",
    "difficulty": "Easy",
    "prompt": "Robert MacArthur showed that five closely related species of warblers living on the same spruce tree could avoid competition and coexist due to:",
    "options": [
      "Behavioral differences in foraging habits (Resource partitioning)",
      "Different breeding seasons only",
      "Predation pressure",
      "Mutualistic interactions"
    ],
    "correctIndex": 0,
    "solutionSteps": [
      "Robert MacArthur studied five closely related species of warblers living on the same spruce tree.",
      "He showed that they avoided competitive exclusion through resource partitioning—specifically due to behavioral differences in their foraging habits."
    ],
    "hinglishMentorNote": "MacArthur ne dikhaya ki warblers ki 5 species ne apni foraging habits me badlav karke competition avoid kiya (Resource partitioning). Isliye Option (A) bilkul sahi hai.",
    "shortcutTrick": "MacArthur + Warblers = Resource partitioning via foraging behavioral differences."
  },
  {
    "id": "rp-neet04-q134",
    "track": "NEET",
    "subject": "Biology",
    "chapterId": "neet-set04-134",
    "chapterName": "Ecology - Ecological Pyramid of Energy",
    "ncertRef": "NCERT 2026-27 (Ecology - Ecological Pyramid of Energy)",
    "yearTag": "NEET 2020",
    "format": "MCQ",
    "difficulty": "Moderate",
    "prompt": "Which of the following ecological pyramids is ALWAYS UPRIGHT and can NEVER be inverted in any ecosystem?",
    "options": [
      "Pyramid of energy",
      "Pyramid of biomass in an aquatic ecosystem",
      "Pyramid of numbers in a tree ecosystem",
      "Pyramid of biomass in a grassland ecosystem"
    ],
    "correctIndex": 0,
    "solutionSteps": [
      "According to Lindeman 10% law of energy transfer, only 10% of the energy stored as biomass is passed on to the next trophic level.",
      "Energy is continually lost as heat at every step; hence energy at a lower trophic level is always greater than at a higher level, so the pyramid of energy is always upright."
    ],
    "hinglishMentorNote": "Pyramid of energy hamesha UPRIGHT hota hai, kabhi inverted nahi ho sakta. Isliye Option (A) bilkul sahi answer hai.",
    "shortcutTrick": "Pyramid of energy = Always upright."
  },
  {
    "id": "rp-neet04-q135",
    "track": "NEET",
    "subject": "Biology",
    "chapterId": "neet-set04-135",
    "chapterName": "Ecology - Species-Area Relationship",
    "ncertRef": "NCERT 2026-27 (Ecology - Species-Area Relationship)",
    "yearTag": "NEET 2022",
    "format": "MCQ",
    "difficulty": "Tough",
    "prompt": "The mathematical equation for species-area relationship proposed by German naturalist Alexander von Humboldt is:",
    "options": [
      "log S = log C + Z log A",
      "log S = log Z + C log A",
      "S = C * A * Z",
      "log S = C + log A"
    ],
    "correctIndex": 0,
    "solutionSteps": [
      "Alexander von Humboldt observed that within a region, species richness increases with increasing explored area, but only up to a limit.",
      "On a logarithmic scale, the relationship is a straight line: log S = log C + Z log A (where S = species richness, A = area, Z = slope of line / regression coefficient, C = Y-intercept)."
    ],
    "hinglishMentorNote": "Alexander von Humboldt ka formula: log S = log C + Z log A. Isliye Option (A) bilkul sahi answer hai.",
    "shortcutTrick": "log S = log C + Z log A."
  },
  {
    "id": "rp-neet04-q136",
    "track": "NEET",
    "subject": "Biology",
    "chapterId": "neet-set04-136",
    "chapterName": "Plant Kingdom - Bryophytes Amphibians of Plant Kingdom",
    "ncertRef": "NCERT 2026-27 (Plant Kingdom - Bryophytes Amphibians of Plant Kingdom)",
    "yearTag": "NEET 2021",
    "format": "MCQ",
    "difficulty": "Easy",
    "prompt": "Bryophytes are called the amphibians of the plant kingdom because:",
    "options": [
      "They live in soil but depend on water for sexual reproduction (swimming of antherozoids)",
      "They can live both in fresh water and deep marine water",
      "Their gametophyte has gills like tadpoles",
      "They require water for transpiration pull"
    ],
    "correctIndex": 0,
    "solutionSteps": [
      "Bryophytes live on land in moist, shaded soil habitats.",
      "They are called amphibians of the plant kingdom because they depend on water for sexual reproduction, allowing flagellated antherozoids to swim to the archegonium."
    ],
    "hinglishMentorNote": "Bryophytes mitti me rehte hain par fertilization ke liye unke antherozoids ko tairne ke liye paani chahiye hota hai, isliye inhe amphibians of plant kingdom kehte hain. Isliye Option (A) bilkul sahi hai.",
    "shortcutTrick": "Bryophytes = Plant amphibians (Live on soil, need water for swimming of antherozoids)."
  },
  {
    "id": "rp-neet04-q137",
    "track": "NEET",
    "subject": "Biology",
    "chapterId": "neet-set04-137",
    "chapterName": "Morphology - Placentation in Mustard",
    "ncertRef": "NCERT 2026-27 (Morphology - Placentation in Mustard)",
    "yearTag": "NEET 2020",
    "format": "MCQ",
    "difficulty": "Moderate",
    "prompt": "In mustard and Argemone, ovules develop on the inner wall of the ovary or on peripheral part. This type of placentation is called:",
    "options": [
      "Parietal placentation",
      "Marginal placentation",
      "Axile placentation",
      "Free central placentation"
    ],
    "correctIndex": 0,
    "solutionSteps": [
      "In parietal placentation, ovules develop on the inner wall of the ovary or peripheral part.",
      "Ovary is one-chambered but becomes two-chambered due to the formation of a false septum called replum (e.g. Mustard, Argemone)."
    ],
    "hinglishMentorNote": "Mustard aur Argemone me Parietal placentation aur false septum (replum) hota hai. Isliye Option (A) bilkul sahi answer hai.",
    "shortcutTrick": "Mustard = Parietal placentation (replum)."
  },
  {
    "id": "rp-neet04-q138",
    "track": "NEET",
    "subject": "Biology",
    "chapterId": "neet-set04-138",
    "chapterName": "Anatomy - Bulliform Cells in Monocot Leaves",
    "ncertRef": "NCERT 2026-27 (Anatomy - Bulliform Cells in Monocot Leaves)",
    "yearTag": "NEET 2022",
    "format": "MCQ",
    "difficulty": "Tough",
    "prompt": "In grasses, large, empty, colorless epidermal cells present along the veins of adaxial leaf surface are called:",
    "options": [
      "Bulliform cells (Motor cells)",
      "Guard cells",
      "Subsidiary cells",
      "Lenticels"
    ],
    "correctIndex": 0,
    "solutionSteps": [
      "In monocot leaves (grasses), adaxial epidermal cells modify into large, empty, colorless bulliform cells.",
      "When flaccid during water stress, they cause leaves to curl inward to minimize water loss."
    ],
    "hinglishMentorNote": "Grasses me bulliform cells water stress ke time leaf curl karwake transpiration rokti hain. Isliye Option (A) bilkul sahi answer hai.",
    "shortcutTrick": "Grass leaves = Bulliform cells (prevent water loss)."
  },
  {
    "id": "rp-neet04-q139",
    "track": "NEET",
    "subject": "Biology",
    "chapterId": "neet-set04-139",
    "chapterName": "Cell Biology - Ribosome Sedimentation Coefficient",
    "ncertRef": "NCERT 2026-27 (Cell Biology - Ribosome Sedimentation Coefficient)",
    "yearTag": "NEET 2021",
    "format": "MCQ",
    "difficulty": "Easy",
    "prompt": "In eukaryotic 80S ribosomes, the two constituent subunits are:",
    "options": [
      "60S and 40S subunits",
      "50S and 30S subunits",
      "70S and 10S subunits",
      "50S and 40S subunits"
    ],
    "correctIndex": 0,
    "solutionSteps": [
      "Eukaryotic ribosomes are 80S, composed of a large 60S subunit and a small 40S subunit.",
      "Prokaryotic ribosomes are 70S, composed of 50S and 30S subunits."
    ],
    "hinglishMentorNote": "Eukaryotic 80S = 60S + 40S; Prokaryotic 70S = 50S + 30S. Isliye Option (A) bilkul sahi answer hai.",
    "shortcutTrick": "80S = 60S + 40S."
  },
  {
    "id": "rp-neet04-q140",
    "track": "NEET",
    "subject": "Biology",
    "chapterId": "neet-set04-140",
    "chapterName": "Cell Cycle - Quiescent Stage G0",
    "ncertRef": "NCERT 2026-27 (Cell Cycle - Quiescent Stage G0)",
    "yearTag": "NEET 2023",
    "format": "MCQ",
    "difficulty": "Moderate",
    "prompt": "Cells that do not divide further exit the G1 phase to enter an inactive stage called the quiescent stage (G0). Cells in G0 phase:",
    "options": [
      "Remain metabolically active but no longer proliferate unless called on to do so",
      "Die immediately through apoptosis",
      "Suspend all metabolic activities",
      "Replicate DNA without dividing"
    ],
    "correctIndex": 0,
    "solutionSteps": [
      "Cells in the quiescent stage (G0) (e.g. heart cells, neurons) exit the cell cycle.",
      "They remain metabolically active but do not divide unless stimulated by specific mitogens or injury."
    ],
    "hinglishMentorNote": "G0 stage me cell metabolically active rehti hai lekin divide nahi karti jab tak zaroorat na ho. Isliye Option (A) bilkul sahi answer hai.",
    "shortcutTrick": "G0 phase = Metabolically active, non-proliferating."
  },
  {
    "id": "rp-neet04-q141",
    "track": "NEET",
    "subject": "Biology",
    "chapterId": "neet-set04-141",
    "chapterName": "Photosynthesis - C4 Mesophyll Fixation",
    "ncertRef": "NCERT 2026-27 (Photosynthesis - C4 Mesophyll Fixation)",
    "yearTag": "NEET 2023",
    "format": "MCQ",
    "difficulty": "Tough",
    "prompt": "In C4 plants, initial carbon dioxide fixation occurs in mesophyll cells catalyzed by the enzyme:",
    "options": [
      "PEP carboxylase (PEPcase)",
      "RuBisCO",
      "Pyruvate dehydrogenase",
      "Carbonic anhydrase"
    ],
    "correctIndex": 0,
    "solutionSteps": [
      "In mesophyll cells of C4 plants, CO2 is fixed by combining with phosphoenolpyruvate (PEP, 3C) catalyzed by PEP carboxylase (PEPcase) to form oxaloacetic acid (OAA, 4C).",
      "RuBisCO is completely absent in mesophyll cells of C4 plants and is localized exclusively in bundle sheath cells."
    ],
    "hinglishMentorNote": "C4 plants ke mesophyll cells me PEPcase hota hai aur RuBisCO bundle sheath cells me hota hai. Isliye Option (A) bilkul sahi answer hai.",
    "shortcutTrick": "C4 mesophyll = PEPcase; Bundle sheath = RuBisCO."
  },
  {
    "id": "rp-neet04-q142",
    "track": "NEET",
    "subject": "Biology",
    "chapterId": "neet-set04-142",
    "chapterName": "Respiration - TCA Cycle First Step",
    "ncertRef": "NCERT 2026-27 (Respiration - TCA Cycle First Step)",
    "yearTag": "NEET 2020",
    "format": "MCQ",
    "difficulty": "Easy",
    "prompt": "In the first reaction of the Krebs cycle (citric acid cycle), acetyl CoA condenses with oxaloacetate (OAA) and water to form citric acid, catalyzed by:",
    "options": [
      "Citrate synthase",
      "Aconitase",
      "Isocitrate dehydrogenase",
      "Succinate thiokinase"
    ],
    "correctIndex": 0,
    "solutionSteps": [
      "Acetyl CoA (2C) + Oxaloacetic acid (4C) + H2O -(Citrate synthase)-> Citric acid (6C) + CoA-SH.",
      "This is the initial condensation reaction of the citric acid cycle occurring in the mitochondrial matrix."
    ],
    "hinglishMentorNote": "Krebs cycle ka pehla step Acetyl CoA + OAA -> Citric acid enzyme Citrate synthase karwata hai. Isliye Option (A) bilkul sahi answer hai.",
    "shortcutTrick": "First step of TCA = Citrate synthase."
  },
  {
    "id": "rp-neet04-q143",
    "track": "NEET",
    "subject": "Biology",
    "chapterId": "neet-set04-143",
    "chapterName": "Plant Growth - Bolting Induced by Gibberellins",
    "ncertRef": "NCERT 2026-27 (Plant Growth - Bolting Induced by Gibberellins)",
    "yearTag": "NEET 2022",
    "format": "MCQ",
    "difficulty": "Moderate",
    "prompt": "Internode elongation just prior to flowering in rosette plants (like cabbage and beet) is known as bolting. It can be artificially induced by:",
    "options": [
      "Gibberellins (GA3)",
      "Auxins",
      "Cytokinins",
      "Abscisic acid"
    ],
    "correctIndex": 0,
    "solutionSteps": [
      "NCERT Plant Growth and Development: Bolting refers to the internode elongation just prior to flowering in plants with rosette habit like cabbage and beet.",
      "Application of gibberellins (specifically GA3) artificially induces this bolting response under non-inductive conditions."
    ],
    "hinglishMentorNote": "Gibberellins rosette plants me flowering se theek pehle rapid internode elongation promote karte hain jise bolting kehte hain. Isliye Option (A) bilkul sahi hai.",
    "shortcutTrick": "Bolting = Gibberellins (G for Growth of internodes / Gobi-Cabbage)."
  },
  {
    "id": "rp-neet04-q144",
    "track": "NEET",
    "subject": "Biology",
    "chapterId": "neet-set04-144",
    "chapterName": "Reproduction in Plants - Cleistogamous Flowers",
    "ncertRef": "NCERT 2026-27 (Reproduction in Plants - Cleistogamous Flowers)",
    "yearTag": "NEET 2020",
    "format": "MCQ",
    "difficulty": "Tough",
    "prompt": "Cleistogamous flowers (e.g. in Commelina, Viola, Oxalis) are advantageous because:",
    "options": [
      "They ensure seed set even in the absence of pollinators",
      "They promote cross-pollination and genetic diversity",
      "They produce showy petals to attract bees",
      "They release large amounts of nectar"
    ],
    "correctIndex": 0,
    "solutionSteps": [
      "Cleistogamous flowers never open at all.",
      "Anthers and stigma lie close to each other, ensuring 100% autogamy and guaranteed seed set even in the complete absence of pollinators."
    ],
    "hinglishMentorNote": "Cleistogamous flowers kabhi nahi khulte, isliye bina pollinator ke bhi 100% seed set hota hai. Isliye Option (A) bilkul sahi answer hai.",
    "shortcutTrick": "Cleistogamy = Guaranteed seed set without pollinators."
  },
  {
    "id": "rp-neet04-q145",
    "track": "NEET",
    "subject": "Biology",
    "chapterId": "neet-set04-145",
    "chapterName": "Genetics - Phenylketonuria Inborn Error",
    "ncertRef": "NCERT 2026-27 (Genetics - Phenylketonuria Inborn Error)",
    "yearTag": "NEET 2021",
    "format": "MCQ",
    "difficulty": "Easy",
    "prompt": "Phenylketonuria (PKU) is an autosomal recessive inborn error of metabolism caused by mutation in the gene coding for the liver enzyme:",
    "options": [
      "Phenylalanine hydroxylase",
      "Tyrosinase",
      "Homogentisate oxidase",
      "Hexosaminidase A"
    ],
    "correctIndex": 0,
    "solutionSteps": [
      "Phenylketonuria is caused by deficiency of phenylalanine hydroxylase, which normally converts phenylalanine into tyrosine.",
      "Accumulated phenylalanine is converted into phenylpyruvic acid and related derivatives, leading to severe mental retardation and hypopigmentation."
    ],
    "hinglishMentorNote": "Phenylketonuria Phenylalanine hydroxylase enzyme ki kami se hota hai. Isliye Option (A) bilkul sahi answer hai.",
    "shortcutTrick": "Phenylketonuria = Phenylalanine hydroxylase deficiency."
  },
  {
    "id": "rp-neet04-q146",
    "track": "NEET",
    "subject": "Biology",
    "chapterId": "neet-set04-146",
    "chapterName": "Molecular Genetics - Splicing in Eukaryotes",
    "ncertRef": "NCERT 2026-27 (Molecular Genetics - Splicing in Eukaryotes)",
    "yearTag": "NEET 2023",
    "format": "MCQ",
    "difficulty": "Moderate",
    "prompt": "In eukaryotic post-transcriptional processing, the removal of non-coding introns and joining of coding exons is called:",
    "options": [
      "Splicing",
      "Capping",
      "Tailing",
      "Polyadenylation"
    ],
    "correctIndex": 0,
    "solutionSteps": [
      "Primary hnRNA transcript contains both coding sequences (exons) and non-coding sequences (introns).",
      "Splicing removes introns and joins exons in a defined order catalyzed by spliceosome snRNPs.",
      "Capping adds methylguanosine triphosphate at 5' end; tailing adds poly-A tail at 3' end."
    ],
    "hinglishMentorNote": "Introns ko nikaalna aur exons ko jodna Splicing kehlata hai. Isliye Option (A) bilkul sahi answer hai.",
    "shortcutTrick": "Introns removed = Splicing."
  },
  {
    "id": "rp-neet04-q147",
    "track": "NEET",
    "subject": "Biology",
    "chapterId": "neet-set04-147",
    "chapterName": "Biotechnology - Thermostable Taq Polymerase",
    "ncertRef": "NCERT 2026-27 (Biotechnology - Thermostable Taq Polymerase)",
    "yearTag": "NEET 2022",
    "format": "MCQ",
    "difficulty": "Tough",
    "prompt": "The thermostable DNA polymerase (Taq polymerase) used in the extension step of Polymerase Chain Reaction (PCR) is isolated from:",
    "options": [
      "Thermus aquaticus (a thermophilic bacterium)",
      "Bacillus thuringiensis",
      "Agrobacterium tumefaciens",
      "Escherichia coli"
    ],
    "correctIndex": 0,
    "solutionSteps": [
      "Taq polymerase remains active during the high temperature denaturation step (94-96 deg C) of PCR.",
      "It is isolated from the thermophilic bacterium Thermus aquaticus living in hot sulfur springs."
    ],
    "hinglishMentorNote": "PCR me use hone wala Taq polymerase thermophilic bacterium Thermus aquaticus se milta hai. Isliye Option (A) bilkul sahi answer hai.",
    "shortcutTrick": "Taq polymerase = Thermus aquaticus."
  },
  {
    "id": "rp-neet04-q148",
    "track": "NEET",
    "subject": "Biology",
    "chapterId": "neet-set04-148",
    "chapterName": "Ecology - Biodiversity Hotspots in India",
    "ncertRef": "NCERT 2026-27 (Ecology - Biodiversity Hotspots in India)",
    "yearTag": "NEET 2020",
    "format": "MCQ",
    "difficulty": "Easy",
    "prompt": "Which of the following globally recognized biodiversity hotspots covers parts of the Indian subcontinent?",
    "options": [
      "Western Ghats and Sri Lanka",
      "Sahara Desert",
      "Amazon Basin",
      "Australian Outback"
    ],
    "correctIndex": 0,
    "solutionSteps": [
      "NCERT Ecology (Biodiversity and Conservation): Globally recognized biodiversity hotspots are regions with very high levels of species richness and high degree of endemism.",
      "Among the global hotspots, three cover India's high biodiversity regions: Western Ghats and Sri Lanka, Indo-Burma, and Himalaya."
    ],
    "hinglishMentorNote": "India ke subcontinent area ko cover karne wala globally recognized biodiversity hotspot Western Ghats and Sri Lanka hai. Isliye Option (A) bilkul sahi hai.",
    "shortcutTrick": "India's 3 Hotspots: W-I-H (Western Ghats-Sri Lanka, Indo-Burma, Himalaya)."
  },
  {
    "id": "rp-neet04-q149",
    "track": "NEET",
    "subject": "Biology",
    "chapterId": "neet-set04-149",
    "chapterName": "Ecology - Evil Quartet Major Cause",
    "ncertRef": "NCERT 2026-27 (Ecology - Evil Quartet Major Cause)",
    "yearTag": "NEET 2021",
    "format": "MCQ",
    "difficulty": "Moderate",
    "prompt": "Among the \"Evil Quartet\" causes of biodiversity loss, the MOST IMPORTANT cause driving animals and plants to extinction is:",
    "options": [
      "Habitat loss and fragmentation",
      "Over-exploitation",
      "Alien species invasion",
      "Co-extinctions"
    ],
    "correctIndex": 0,
    "solutionSteps": [
      "Habitat loss and fragmentation is the primary driver of biodiversity loss (e.g. cutting of Amazon rainforest for soybean cultivation).",
      "Over-exploitation, invasive alien species, and co-extinctions are subsequent factors."
    ],
    "hinglishMentorNote": "Biodiversity loss ka sabse bada kaaran Habitat loss and fragmentation hai. Isliye Option (A) bilkul sahi answer hai.",
    "shortcutTrick": "Most important cause = Habitat loss & fragmentation."
  },
  {
    "id": "rp-neet04-q150",
    "track": "NEET",
    "subject": "Biology",
    "chapterId": "neet-set04-150",
    "chapterName": "Ecology - Pioneer Species on Bare Rock",
    "ncertRef": "NCERT 2026-27 (Ecology - Pioneer Species on Bare Rock)",
    "yearTag": "NEET 2023",
    "format": "MCQ",
    "difficulty": "Tough",
    "prompt": "In primary ecological succession on bare rock (xerarch succession), the pioneer species are usually:",
    "options": [
      "Lichens",
      "Mosses",
      "Phytoplanktons",
      "Annual grasses"
    ],
    "correctIndex": 0,
    "solutionSteps": [
      "Lichens are the pioneer species in xerarch succession on bare rocks.",
      "They secrete organic acids that dissolve rock minerals, weathering them into soil where mosses can subsequently establish."
    ],
    "hinglishMentorNote": "Bare rock par primary succession ke pioneers Lichens hote hain jo acid secrete karke rock todte hain. Isliye Option (A) bilkul sahi answer hai.",
    "shortcutTrick": "Xerarch pioneer = Lichens."
  },
  {
    "id": "rp-neet04-q151",
    "track": "NEET",
    "subject": "Biology",
    "chapterId": "neet-set04-151",
    "chapterName": "Animal Kingdom - Water Vascular System",
    "ncertRef": "NCERT 2026-27 (Animal Kingdom - Water Vascular System)",
    "yearTag": "NEET 2020",
    "format": "MCQ",
    "difficulty": "Easy",
    "prompt": "A water vascular (ambulacral) system used for locomotion, capture and transport of food, and respiration is a distinctive feature of phylum:",
    "options": [
      "Echinodermata",
      "Porifera",
      "Coelenterata",
      "Annelida"
    ],
    "correctIndex": 0,
    "solutionSteps": [
      "Echinoderms (e.g. Starfish Asterias, Sea urchin Echinus) uniquely possess a water vascular system of coelomic origin.",
      "Porifera possesses a water canal system (spongocoel and osculum), which should not be confused with the water vascular system."
    ],
    "hinglishMentorNote": "Water vascular system Echinodermata me hota hai; Porifera me Water canal system hota hai. Isliye Option (A) bilkul sahi answer hai.",
    "shortcutTrick": "Water vascular = Echinodermata."
  },
  {
    "id": "rp-neet04-q152",
    "track": "NEET",
    "subject": "Biology",
    "chapterId": "neet-set04-152",
    "chapterName": "Animal Kingdom - Flame Cells",
    "ncertRef": "NCERT 2026-27 (Animal Kingdom - Flame Cells)",
    "yearTag": "NEET 2021",
    "format": "MCQ",
    "difficulty": "Moderate",
    "prompt": "Specialized excretory cells called flame cells (protonephridia) that help in osmoregulation and excretion are found in:",
    "options": [
      "Platyhelminthes (Flatworms)",
      "Aschelminthes (Roundworms)",
      "Annelida (Earthworm)",
      "Arthropoda (Prawn)"
    ],
    "correctIndex": 0,
    "solutionSteps": [
      "NCERT Animal Kingdom: Members of Phylum Platyhelminthes (flatworms like Planaria, Fasciola, and Taenia) possess specialized excretory structures called flame cells or protonephridia.",
      "Flame cells primarily regulate osmotic pressure (osmoregulation) and eliminate metabolic nitrogenous wastes."
    ],
    "hinglishMentorNote": "Platyhelminthes (flatworms) me excretion aur osmoregulation ke liye specialized flame cells hote hain. Isliye Option (A) bilkul sahi hai.",
    "shortcutTrick": "Flame cells = Flatworms (F for Flame, F for Flatworms)."
  },
  {
    "id": "rp-neet04-q153",
    "track": "NEET",
    "subject": "Biology",
    "chapterId": "neet-set04-153",
    "chapterName": "Animal Kingdom - Radial Symmetry Adult vs Bilateral Larva",
    "ncertRef": "NCERT 2026-27 (Animal Kingdom - Radial Symmetry Adult vs Bilateral Larva)",
    "yearTag": "NEET 2022",
    "format": "MCQ",
    "difficulty": "Tough",
    "prompt": "Animals displaying secondary radial symmetry in adults but bilateral symmetry in free-swimming larvae belong to:",
    "options": [
      "Echinodermata",
      "Mollusca",
      "Arthropoda",
      "Coelenterata"
    ],
    "correctIndex": 0,
    "solutionSteps": [
      "NCERT Animal Kingdom: Phylum Echinodermata displays a distinct developmental transition in symmetry.",
      "Adult echinoderms possess secondary radial (pentamerous) symmetry suited for sedentary life, whereas their free-swimming ciliated larvae are bilaterally symmetrical."
    ],
    "hinglishMentorNote": "Echinoderms me adult radial symmetry dikhate hain jabki unka larva bilateral symmetry show karta hai. Isliye Option (A) bilkul sahi hai.",
    "shortcutTrick": "Echinoderms: Adult = Radial, Larva = Bilateral."
  },
  {
    "id": "rp-neet04-q154",
    "track": "NEET",
    "subject": "Biology",
    "chapterId": "neet-set04-154",
    "chapterName": "Structural Organisation - Ciliated Epithelium",
    "ncertRef": "NCERT 2026-27 (Structural Organisation - Ciliated Epithelium)",
    "yearTag": "NEET 2020",
    "format": "MCQ",
    "difficulty": "Easy",
    "prompt": "Ciliated columnar or cuboidal epithelium is mainly present in the inner surface of hollow organs like:",
    "options": [
      "Bronchioles and Fallopian tubes",
      "Stomach and Intestine",
      "Bile duct and Esophagus",
      "PCT of nephron"
    ],
    "correctIndex": 0,
    "solutionSteps": [
      "Ciliated epithelium has cilia on the free cell surface.",
      "Coordinated beating moves particles or mucus in a specific direction over the surface, located in bronchioles (airway clearance) and Fallopian tubes (moving ovum towards uterus)."
    ],
    "hinglishMentorNote": "Ciliated epithelium Fallopian tube aur Bronchioles me hota hai. Isliye Option (A) bilkul sahi answer hai.",
    "shortcutTrick": "Ciliated = Bronchioles & Fallopian tubes."
  },
  {
    "id": "rp-neet04-q155",
    "track": "NEET",
    "subject": "Biology",
    "chapterId": "neet-set04-155",
    "chapterName": "Structural Organisation - Gap Junctions",
    "ncertRef": "NCERT 2026-27 (Structural Organisation - Gap Junctions)",
    "yearTag": "NEET 2021",
    "format": "MCQ",
    "difficulty": "Moderate",
    "prompt": "The cell junctions that facilitate direct cell-to-cell communication by connecting the cytoplasm of adjoining cells for rapid transfer of ions and small molecules are:",
    "options": [
      "Gap junctions",
      "Tight junctions",
      "Adhering junctions",
      "Desmosomes"
    ],
    "correctIndex": 0,
    "solutionSteps": [
      "Tight junctions stop substances from leaking across tissue.",
      "Adhering junctions cement neighboring cells together.",
      "Gap junctions provide cytoplasmic channels for direct diffusion of ions, small molecules, and second messengers."
    ],
    "hinglishMentorNote": "Gap junctions ions aur molecules ke rapid transfer ke liye channels provide karte hain. Isliye Option (A) bilkul sahi answer hai.",
    "shortcutTrick": "Gap junctions = Communication & rapid ion transfer."
  },
  {
    "id": "rp-neet04-q156",
    "track": "NEET",
    "subject": "Biology",
    "chapterId": "neet-set04-156",
    "chapterName": "Breathing - Vital Capacity Formula",
    "ncertRef": "NCERT 2026-27 (Breathing - Vital Capacity Formula)",
    "yearTag": "NEET 2022",
    "format": "MCQ",
    "difficulty": "Tough",
    "prompt": "The maximum volume of air a person can breathe in after a forced expiration (Vital Capacity, VC) is equal to:",
    "options": [
      "ERV + TV + IRV",
      "TV + IRV",
      "ERV + RV",
      "TLC - TV"
    ],
    "correctIndex": 0,
    "solutionSteps": [
      "Vital capacity (VC) represents the maximum volume of air that can be inspired after forced expiration.",
      "VC = Expiratory Reserve Volume (ERV) + Tidal Volume (TV) + Inspiratory Reserve Volume (IRV) (approx 4000-4600 mL)."
    ],
    "hinglishMentorNote": "Vital Capacity = TV + IRV + ERV. Residual volume (RV) isme shamil nahi hota. Isliye Option (A) bilkul sahi answer hai.",
    "shortcutTrick": "VC = ERV + TV + IRV."
  },
  {
    "id": "rp-neet04-q157",
    "track": "NEET",
    "subject": "Biology",
    "chapterId": "neet-set04-157",
    "chapterName": "Breathing - CO2 Transport Form",
    "ncertRef": "NCERT 2026-27 (Breathing - CO2 Transport Form)",
    "yearTag": "NEET 2020",
    "format": "MCQ",
    "difficulty": "Easy",
    "prompt": "The largest percentage of carbon dioxide (about 70%) is transported in human blood as:",
    "options": [
      "Bicarbonate ions (HCO3^-) in plasma",
      "Carbamino-hemoglobin in RBCs",
      "Dissolved CO2 gas in plasma",
      "Carbonic acid inside platelets"
    ],
    "correctIndex": 0,
    "solutionSteps": [
      "Approximately 70% of CO2 is carried as bicarbonate ions (HCO3^-) in plasma.",
      "20-25% is transported bound to hemoglobin as carbamino-hemoglobin.",
      "Only 7% is dissolved in plasma."
    ],
    "hinglishMentorNote": "70% CO2 bicarbonate ions ke roop me plasma me transport hoti hai (enzyme Carbonic Anhydrase). Isliye Option (A) bilkul sahi answer hai.",
    "shortcutTrick": "70% CO2 = Bicarbonate ions."
  },
  {
    "id": "rp-neet04-q158",
    "track": "NEET",
    "subject": "Biology",
    "chapterId": "neet-set04-158",
    "chapterName": "Circulation - First Heart Sound Lub",
    "ncertRef": "NCERT 2026-27 (Circulation - First Heart Sound Lub)",
    "yearTag": "NEET 2021",
    "format": "MCQ",
    "difficulty": "Moderate",
    "prompt": "The first heart sound (\"lub\") heard through a stethoscope during a cardiac cycle is associated with the:",
    "options": [
      "Closure of atrioventricular (tricuspid and bicuspid) valves",
      "Closure of semilunar valves",
      "Opening of semilunar valves",
      "Opening of tricuspid valve"
    ],
    "correctIndex": 0,
    "solutionSteps": [
      "First heart sound (lub) is produced by the simultaneous closure of the AV valves (tricuspid and bicuspid/mitral) at the beginning of ventricular systole.",
      "Second heart sound (dub) is caused by the closure of semilunar valves at the beginning of ventricular diastole."
    ],
    "hinglishMentorNote": "First sound (lub) = AV valves closure. Second sound (dub) = Semilunar valves closure. Isliye Option (A) bilkul sahi answer hai.",
    "shortcutTrick": "Lub = AV valves close; Dub = Semilunar close."
  },
  {
    "id": "rp-neet04-q159",
    "track": "NEET",
    "subject": "Biology",
    "chapterId": "neet-set04-159",
    "chapterName": "Circulation - ECG QRS Complex",
    "ncertRef": "NCERT 2026-27 (Circulation - ECG QRS Complex)",
    "yearTag": "NEET 2022",
    "format": "MCQ",
    "difficulty": "Tough",
    "prompt": "In a standard electrocardiogram (ECG), the QRS complex represents:",
    "options": [
      "Depolarization of ventricles",
      "Depolarization of atria",
      "Repolarization of ventricles",
      "Repolarization of atria"
    ],
    "correctIndex": 0,
    "solutionSteps": [
      "P wave = Depolarization of atria.",
      "QRS complex = Depolarization of ventricles (triggers ventricular contraction).",
      "T wave = Repolarization of ventricles (return to resting state)."
    ],
    "hinglishMentorNote": "QRS complex ventricular depolarization represent karta hai. Isliye Option (A) bilkul sahi answer hai.",
    "shortcutTrick": "QRS complex = Ventricular depolarization."
  },
  {
    "id": "rp-neet04-q160",
    "track": "NEET",
    "subject": "Biology",
    "chapterId": "neet-set04-160",
    "chapterName": "Excretion - Podocytes Location",
    "ncertRef": "NCERT 2026-27 (Excretion - Podocytes Location)",
    "yearTag": "NEET 2020",
    "format": "MCQ",
    "difficulty": "Easy",
    "prompt": "Specialized epithelial cells called podocytes having filtration slits (slit pores) are located in the:",
    "options": [
      "Inner visceral layer of Bowman capsule",
      "Parietal layer of Bowman capsule",
      "Wall of the glomerulus",
      "Proximal convoluted tubule (PCT)"
    ],
    "correctIndex": 0,
    "solutionSteps": [
      "The visceral layer of Bowman capsule consists of specialized epithelial cells called podocytes.",
      "Their foot processes interdigitate leaving intricate slit pores through which blood is filtered into Bowman space under hydrostatic pressure."
    ],
    "hinglishMentorNote": "Podocytes Bowman capsule ki inner visceral layer me filtration slits banate hain. Isliye Option (A) bilkul sahi answer hai.",
    "shortcutTrick": "Podocytes = Visceral layer of Bowman capsule."
  },
  {
    "id": "rp-neet04-q161",
    "track": "NEET",
    "subject": "Biology",
    "chapterId": "neet-set04-161",
    "chapterName": "Excretion - Renin-Angiotensin System Trigger",
    "ncertRef": "NCERT 2026-27 (Excretion - Renin-Angiotensin System Trigger)",
    "yearTag": "NEET 2021",
    "format": "MCQ",
    "difficulty": "Moderate",
    "prompt": "Juxtaglomerular (JG) cells in the kidney release the enzyme renin into the bloodstream in response to a:",
    "options": [
      "Fall in glomerular filtration rate (GFR) or fall in blood pressure",
      "Rise in blood volume",
      "Rise in blood pressure",
      "Excessive secretion of ANF"
    ],
    "correctIndex": 0,
    "solutionSteps": [
      "A decrease in renal blood flow, blood pressure, or GFR stimulates JG cells to release renin.",
      "Renin converts angiotensinogen in plasma to angiotensin I, which is converted to angiotensin II (a potent vasoconstrictor and aldosterone stimulator) to restore BP and GFR."
    ],
    "hinglishMentorNote": "GFR ya BP girne par JG cells Renin release karte hain jo RAAS pathway activate karta hai. Isliye Option (A) bilkul sahi answer hai.",
    "shortcutTrick": "Low GFR / Low BP -> JG cells release Renin."
  },
  {
    "id": "rp-neet04-q162",
    "track": "NEET",
    "subject": "Biology",
    "chapterId": "neet-set04-162",
    "chapterName": "Locomotion - Sarcomere Functional Unit",
    "ncertRef": "NCERT 2026-27 (Locomotion - Sarcomere Functional Unit)",
    "yearTag": "NEET 2021",
    "format": "MCQ",
    "difficulty": "Tough",
    "prompt": "In human skeletal muscle, the anatomical and functional unit of myofibril contraction located between two successive Z-lines is called a:",
    "options": [
      "Sarcomere",
      "Sarcolemma",
      "Sarcoplasmic reticulum",
      "Fascia"
    ],
    "correctIndex": 0,
    "solutionSteps": [
      "The portion of the myofibril between two successive Z-lines is considered as the functional unit of contraction and is called a sarcomere.",
      "During contraction, sarcomere shortens while A-band remains constant in length."
    ],
    "hinglishMentorNote": "Do successive Z-lines ke beech ka functional unit Sarcomere kehlata hai. Isliye Option (A) bilkul sahi answer hai.",
    "shortcutTrick": "Unit of contraction = Sarcomere (between 2 Z-lines)."
  },
  {
    "id": "rp-neet04-q163",
    "track": "NEET",
    "subject": "Biology",
    "chapterId": "neet-set04-163",
    "chapterName": "Locomotion - Atlas and Axis Pivot Joint",
    "ncertRef": "NCERT 2026-27 (Locomotion - Atlas and Axis Pivot Joint)",
    "yearTag": "NEET 2022",
    "format": "MCQ",
    "difficulty": "Easy",
    "prompt": "The joint between the first cervical vertebra (atlas) and the second cervical vertebra (axis) that allows rotational \"no\" movement of the head is a:",
    "options": [
      "Pivot synovial joint",
      "Hinge joint",
      "Saddle joint",
      "Fibrous joint"
    ],
    "correctIndex": 0,
    "solutionSteps": [
      "The odontoid process of axis fits into the ring formed by atlas and transverse ligament.",
      "This constitutes a pivot synovial joint allowing rotational movement of the head around a vertical axis."
    ],
    "hinglishMentorNote": "Atlas aur Axis ke beech ka joint Pivot joint hota hai. Isliye Option (A) bilkul sahi answer hai.",
    "shortcutTrick": "Atlas - Axis = Pivot joint."
  },
  {
    "id": "rp-neet04-q164",
    "track": "NEET",
    "subject": "Biology",
    "chapterId": "neet-set04-164",
    "chapterName": "Neural Control - Resting Membrane Potential Na-K Pump",
    "ncertRef": "NCERT 2026-27 (Neural Control - Resting Membrane Potential Na-K Pump)",
    "yearTag": "NEET 2020",
    "format": "MCQ",
    "difficulty": "Moderate",
    "prompt": "The resting membrane potential (-70 mV) of an axon is actively maintained by the electrogenic Na+/K+ ATPase pump which transports:",
    "options": [
      "3 Na^+ outwards for every 2 K^+ inwards consuming 1 ATP",
      "2 Na^+ outwards for 3 K^+ inwards",
      "3 Na^+ inwards for 2 K^+ outwards",
      "Equal numbers of Na^+ and K^+"
    ],
    "correctIndex": 0,
    "solutionSteps": [
      "The Na+/K+ pump expels 3 Na^+ ions to the extracellular fluid for every 2 K^+ ions imported into the axoplasm.",
      "This generates a net outward current, keeping the axoplasm negative relative to extracellular fluid."
    ],
    "hinglishMentorNote": "Na-K pump: 3 Na+ bahar aur 2 K+ andar per ATP. Isliye Option (A) bilkul sahi answer hai.",
    "shortcutTrick": "Na-K Pump = 3 Na+ out, 2 K+ in."
  },
  {
    "id": "rp-neet04-q165",
    "track": "NEET",
    "subject": "Biology",
    "chapterId": "neet-set04-165",
    "chapterName": "Chemical Coordination - Hypothyroidism Disease in Adults",
    "ncertRef": "NCERT 2026-27 (Chemical Coordination - Hypothyroidism Disease in Adults)",
    "yearTag": "NEET 2022",
    "format": "MCQ",
    "difficulty": "Tough",
    "prompt": "Deficiency of thyroid hormones (hypothyroidism) in adult human beings causes swelling of facial tissues, low BMR, lethargy, and weight gain, a condition termed:",
    "options": [
      "Myxedema",
      "Cretinism",
      "Grave disease",
      "Acromegaly"
    ],
    "correctIndex": 0,
    "solutionSteps": [
      "Hypothyroidism in adults leads to myxedema (Gull disease), characterized by low BMR, sluggishness, cold intolerance, and puffy face.",
      "Hypothyroidism in infants causes cretinism (mental retardation and stunted growth).",
      "Grave disease is hyperthyroidism."
    ],
    "hinglishMentorNote": "Adults me hypothyroidism Myxedema kehlata hai; infants me Cretinism kehlata hai. Isliye Option (A) bilkul sahi answer hai.",
    "shortcutTrick": "Adult hypothyroidism = Myxedema."
  },
  {
    "id": "rp-neet04-q166",
    "track": "NEET",
    "subject": "Biology",
    "chapterId": "neet-set04-166",
    "chapterName": "Chemical Coordination - Secondary Messenger cAMP",
    "ncertRef": "NCERT 2026-27 (Chemical Coordination - Secondary Messenger cAMP)",
    "yearTag": "NEET 2020",
    "format": "MCQ",
    "difficulty": "Easy",
    "prompt": "Which of the following peptide hormones acts on its target cells by generating a second messenger (cAMP / IP3) rather than entering the cell nucleus directly?",
    "options": [
      "FSH (Follicle Stimulating Hormone)",
      "Estrogen",
      "Progesterone",
      "Testosterone"
    ],
    "correctIndex": 0,
    "solutionSteps": [
      "Steroid hormones (Estrogen, Progesterone, Testosterone) are lipid-soluble and cross the plasma membrane to bind to intracellular receptors in the nucleus.",
      "Protein/peptide hormones like FSH, LH, and TSH are water-soluble and bind to cell-surface receptors, generating second messengers like cyclic AMP (cAMP) and Ca^2+."
    ],
    "hinglishMentorNote": "Peptide hormones (FSH, LH) membrane receptor se judkar cAMP banate hain, steroid hormones seedhe nucleus me jaate hain. Isliye Option (A) bilkul sahi answer hai.",
    "shortcutTrick": "FSH = Second messenger cAMP; Steroids = Intracellular receptor."
  },
  {
    "id": "rp-neet04-q167",
    "track": "NEET",
    "subject": "Biology",
    "chapterId": "neet-set04-167",
    "chapterName": "Human Reproduction - Leydig Cells Secretion",
    "ncertRef": "NCERT 2026-27 (Human Reproduction - Leydig Cells Secretion)",
    "yearTag": "NEET 2021",
    "format": "MCQ",
    "difficulty": "Moderate",
    "prompt": "In human testes, the interstitial cells (Leydig cells) located in the connective tissue spaces between seminiferous tubules synthesize and secrete:",
    "options": [
      "Androgens (Testosterone) under the stimulus of LH",
      "Estrogen under the stimulus of FSH",
      "Inhibin to suppress spermatogenesis",
      "Progesterone"
    ],
    "correctIndex": 0,
    "solutionSteps": [
      "Leydig cells synthesize and secrete testicular hormones called androgens (principally testosterone).",
      "Luteinizing Hormone (LH) from the anterior pituitary acts directly on Leydig cells to stimulate androgen synthesis."
    ],
    "hinglishMentorNote": "Leydig cells LH ke stimulation se Androgens (Testosterone) secrete karte hain. Isliye Option (A) bilkul sahi answer hai.",
    "shortcutTrick": "LH stimulates Leydig cells -> Androgens."
  },
  {
    "id": "rp-neet04-q168",
    "track": "NEET",
    "subject": "Biology",
    "chapterId": "neet-set04-168",
    "chapterName": "Human Reproduction - LH Surge Ovulation",
    "ncertRef": "NCERT 2026-27 (Human Reproduction - LH Surge Ovulation)",
    "yearTag": "NEET 2022",
    "format": "MCQ",
    "difficulty": "Tough",
    "prompt": "In a normal 28-day human menstrual cycle, the rapid surge of which hormone on about the 14th day directly triggers the rupture of Graafian follicle and ovulation?",
    "options": [
      "Luteinizing Hormone (LH)",
      "Progesterone",
      "Follicle Stimulating Hormone (FSH)",
      "Estrogen"
    ],
    "correctIndex": 0,
    "solutionSteps": [
      "Both LH and FSH attain a peak level in the middle of cycle (about 14th day).",
      "Rapid secretion of LH leading to its maximum level during the mid-cycle called LH surge induces rupture of Graafian follicle and thereby the release of ovum (ovulation)."
    ],
    "hinglishMentorNote": "Mid-cycle (day 14) par LH surge ki wajah se Graafian follicle rupture hokar ovum release hota hai (ovulation). Isliye Option (A) bilkul sahi answer hai.",
    "shortcutTrick": "LH surge = Ovulation."
  },
  {
    "id": "rp-neet04-q169",
    "track": "NEET",
    "subject": "Biology",
    "chapterId": "neet-set04-169",
    "chapterName": "Human Reproduction - Polyspermy Block Cortical Reaction",
    "ncertRef": "NCERT 2026-27 (Human Reproduction - Polyspermy Block Cortical Reaction)",
    "yearTag": "NEET 2020",
    "format": "MCQ",
    "difficulty": "Easy",
    "prompt": "During human fertilization, the block to polyspermy (entry of additional sperms into ovum) is established primarily by changes induced in the:",
    "options": [
      "Zona pellucida",
      "Corona radiata",
      "Perivitelline space alone",
      "Acrosome membrane"
    ],
    "correctIndex": 0,
    "solutionSteps": [
      "When a sperm comes in contact with the zona pellucida of the ovum, it induces depolarization of the ovum membrane (fast block).",
      "Cortical granules release enzymes (cortical reaction) that harden the zona pellucida, destroying sperm-binding receptors and permanently blocking polyspermy (slow block)."
    ],
    "hinglishMentorNote": "Sperm entry ke baad Zona pellucida harden ho jaati hai taaki aur koi sperm andar na aa sake. Isliye Option (A) bilkul sahi answer hai.",
    "shortcutTrick": "Block to polyspermy = Zona pellucida reaction."
  },
  {
    "id": "rp-neet04-q170",
    "track": "NEET",
    "subject": "Biology",
    "chapterId": "neet-set04-170",
    "chapterName": "Reproductive Health - Non-steroidal Oral Contraceptive Saheli",
    "ncertRef": "NCERT 2026-27 (Reproductive Health - Non-steroidal Oral Contraceptive Saheli)",
    "yearTag": "NEET 2021",
    "format": "MCQ",
    "difficulty": "Moderate",
    "prompt": "The non-steroidal, \"once a week\" oral contraceptive pill for females developed by scientists at CDRI Lucknow is:",
    "options": [
      "Saheli (Centchroman)",
      "Mala-D",
      "Norplant",
      "Depo-Provera"
    ],
    "correctIndex": 0,
    "solutionSteps": [
      "Saheli was developed by the Central Drug Research Institute (CDRI) in Lucknow, India.",
      "It contains centchroman (ormeloxifene), a non-steroidal selective estrogen receptor modulator taken once a week with very few side effects."
    ],
    "hinglishMentorNote": "Saheli CDRI Lucknow ne banayi thi, ye non-steroidal once-a-week pill hai. Isliye Option (A) bilkul sahi answer hai.",
    "shortcutTrick": "Saheli = Non-steroidal pill (CDRI Lucknow)."
  },
  {
    "id": "rp-neet04-q171",
    "track": "NEET",
    "subject": "Biology",
    "chapterId": "neet-set04-171",
    "chapterName": "Reproductive Health - Hormone Releasing IUDs",
    "ncertRef": "NCERT 2026-27 (Reproductive Health - Hormone Releasing IUDs)",
    "yearTag": "NEET 2021",
    "format": "MCQ",
    "difficulty": "Tough",
    "prompt": "Which of the following is a HORMONE-RELEASING Intrauterine Device (IUD) that makes the uterus unsuitable for implantation and the cervix hostile to sperms?",
    "options": [
      "LNG-20 (and Progestasert)",
      "CuT 380A",
      "Multiload 375",
      "Lippes loop"
    ],
    "correctIndex": 0,
    "solutionSteps": [
      "Hormone-releasing IUDs (Progestasert, LNG-20) slowly release levonorgestrel (progesterone).",
      "They make the uterus unsuitable for implantation and thicken cervical mucus to block sperm entry."
    ],
    "hinglishMentorNote": "Hormone releasing IUDs = LNG-20 aur Progestasert. Non-medicated = Lippes loop; Copper = CuT. Isliye Option (A) bilkul sahi answer hai.",
    "shortcutTrick": "Hormone IUD = LNG-20."
  },
  {
    "id": "rp-neet04-q172",
    "track": "NEET",
    "subject": "Biology",
    "chapterId": "neet-set04-172",
    "chapterName": "Evolution - Miller-Urey Experiment Gases",
    "ncertRef": "NCERT 2026-27 (Evolution - Miller-Urey Experiment Gases)",
    "yearTag": "NEET 2020",
    "format": "MCQ",
    "difficulty": "Easy",
    "prompt": "In the famous 1953 Miller-Urey experiment simulating prebiotic Earth atmosphere, the gas mixture sealed in the electric discharge flask consisted of:",
    "options": [
      "CH4, NH3, H2 and H2O vapor (in 2:1:2 ratio)",
      "CO2, NH3, O2 and H2O vapor",
      "CH4, CO2, N2 and O2",
      "HCN, CH4, N2 and O2"
    ],
    "correctIndex": 0,
    "solutionSteps": [
      "Stanley Miller created electric discharge in a closed flask containing methane (CH4), ammonia (NH3), hydrogen (H2) and water vapor at 800 deg C in reducing atmosphere.",
      "After one week, amino acids (glycine, alanine, aspartic acid) were formed."
    ],
    "hinglishMentorNote": "Miller experiment me reducing atmosphere (CH4, NH3, H2, H2O vapor) use kiya gaya tha (No free O2!). Isliye Option (A) bilkul sahi answer hai.",
    "shortcutTrick": "Miller experiment = CH4 + NH3 + H2 + H2O vapor."
  },
  {
    "id": "rp-neet04-q173",
    "track": "NEET",
    "subject": "Biology",
    "chapterId": "neet-set04-173",
    "chapterName": "Evolution - Homologous Organs",
    "ncertRef": "NCERT 2026-27 (Evolution - Homologous Organs)",
    "yearTag": "NEET 2021",
    "format": "MCQ",
    "difficulty": "Moderate",
    "prompt": "The forelimbs of a human, bat, cheetah, and flipper of a whale share a common anatomical bone pattern (humerus, radius, ulna, carpals, metacarpals). This is an example of:",
    "options": [
      "Homologous organs arising from divergent evolution",
      "Analogous organs arising from convergent evolution",
      "Vestigial organs",
      "Atavism"
    ],
    "correctIndex": 0,
    "solutionSteps": [
      "Homologous structures have common embryonic origin and basic anatomical layout, but perform different functions in different habitats.",
      "They arise due to divergent evolution adapted to different needs."
    ],
    "hinglishMentorNote": "Origin same + Function alag = Homologous organs (Divergent evolution). Isliye Option (A) bilkul sahi answer hai.",
    "shortcutTrick": "Same anatomy, different function = Homologous (Divergent)."
  },
  {
    "id": "rp-neet04-q174",
    "track": "NEET",
    "subject": "Biology",
    "chapterId": "neet-set04-174",
    "chapterName": "Evolution - Hardy-Weinberg Recessive Allele",
    "ncertRef": "NCERT 2026-27 (Evolution - Hardy-Weinberg Recessive Allele)",
    "yearTag": "NEET 2022",
    "format": "MCQ",
    "difficulty": "Tough",
    "prompt": "In a human population in Hardy-Weinberg equilibrium, 16% of individuals exhibit an autosomal recessive trait (q^2 = 0.16). The frequency of the dominant allele (p) in this population is:",
    "options": [
      "0.60 (60%)",
      "0.40 (40%)",
      "0.84 (84%)",
      "0.36 (36%)"
    ],
    "correctIndex": 0,
    "solutionSteps": [
      "q^2 = 0.16 => q = sqrt(0.16) = 0.40.",
      "Since p + q = 1, frequency of dominant allele p = 1 - 0.40 = 0.60 (60%)."
    ],
    "hinglishMentorNote": "q^2 = 0.16 => q = 0.4. Formula: p = 1 - q = 1 - 0.4 = 0.6. Isliye Option (A) bilkul sahi answer hai.",
    "shortcutTrick": "q^2 = 0.16 => q = 0.4 => p = 0.6."
  },
  {
    "id": "rp-neet04-q175",
    "track": "NEET",
    "subject": "Biology",
    "chapterId": "neet-set04-175",
    "chapterName": "Human Health - Pneumonia Pathogens",
    "ncertRef": "NCERT 2026-27 (Human Health - Pneumonia Pathogens)",
    "yearTag": "NEET 2020",
    "format": "MCQ",
    "difficulty": "Easy",
    "prompt": "Pneumonia in humans, characterized by infection and fluid accumulation in the pulmonary alveoli leading to severe respiratory distress, is caused by:",
    "options": [
      "Streptococcus pneumoniae and Haemophilus influenzae",
      "Salmonella typhi",
      "Rhino viruses",
      "Plasmodium falciparum"
    ],
    "correctIndex": 0,
    "solutionSteps": [
      "Pneumonia is an infectious disease of lungs caused by bacteria like Streptococcus pneumoniae and Haemophilus influenzae.",
      "Alveoli get filled with inflammatory fluid leading to severe breathing problems, with fingernails turning bluish-gray in severe cases."
    ],
    "hinglishMentorNote": "Pneumonia Streptococcus pneumoniae aur Haemophilus influenzae se hota hai. Isliye Option (A) bilkul sahi answer hai.",
    "shortcutTrick": "Pneumonia = Streptococcus pneumoniae & H. influenzae."
  },
  {
    "id": "rp-neet04-q176",
    "track": "NEET",
    "subject": "Biology",
    "chapterId": "neet-set04-176",
    "chapterName": "Human Health - Malaria Sporozoites Storage",
    "ncertRef": "NCERT 2026-27 (Human Health - Malaria Sporozoites Storage)",
    "yearTag": "NEET 2021",
    "format": "MCQ",
    "difficulty": "Moderate",
    "prompt": "In the life cycle of Plasmodium, the infectious stage that is inoculated into human blood during a female Anopheles mosquito bite is:",
    "options": [
      "Sporozoites stored in mosquito salivary glands",
      "Gametocytes in mosquito gut",
      "Trophozoites in human liver",
      "Merozoites in human RBCs"
    ],
    "correctIndex": 0,
    "solutionSteps": [
      "Female Anopheles mosquito injects the infectious form of Plasmodium, known as sporozoites, into the human bloodstream along with its saliva during a bite.",
      "Sporozoites migrate directly to the liver cells."
    ],
    "hinglishMentorNote": "Malaria ki infectious stage Sporozoite hoti hai jo mosquito ke salivary glands me hoti hai. Isliye Option (A) bilkul sahi answer hai.",
    "shortcutTrick": "Infectious stage of Plasmodium = Sporozoites."
  },
  {
    "id": "rp-neet04-q177",
    "track": "NEET",
    "subject": "Biology",
    "chapterId": "neet-set04-177",
    "chapterName": "Human Health - Antibody Structure",
    "ncertRef": "NCERT 2026-27 (Human Health - Antibody Structure)",
    "yearTag": "NEET 2022",
    "format": "MCQ",
    "difficulty": "Tough",
    "prompt": "An antibody molecule consists of four polypeptide chains represented as H2L2. The chains are held together by:",
    "options": [
      "Disulfide bonds",
      "Hydrogen bonds only",
      "Phosphodiester bonds",
      "Glycosidic bonds"
    ],
    "correctIndex": 0,
    "solutionSteps": [
      "Each antibody molecule has four polypeptide chains: two identical heavy (H) chains and two identical light (L) chains (H2L2).",
      "The chains are held together by inter-chain and intra-chain disulfide (-S-S-) bonds."
    ],
    "hinglishMentorNote": "Antibody H2L2 structure me chains Disulfide (-S-S-) bonds se judi hoti hain. Isliye Option (A) bilkul sahi answer hai.",
    "shortcutTrick": "Antibody chains held by = Disulfide bonds."
  },
  {
    "id": "rp-neet04-q178",
    "track": "NEET",
    "subject": "Biology",
    "chapterId": "neet-set04-178",
    "chapterName": "Human Health - ELISA Principle",
    "ncertRef": "NCERT 2026-27 (Human Health - ELISA Principle)",
    "yearTag": "NEET 2021",
    "format": "MCQ",
    "difficulty": "Easy",
    "prompt": "Enzyme-Linked Immunosorbent Assay (ELISA), widely used as a frontline diagnostic screening test for HIV infection, is based on the principle of:",
    "options": [
      "Antigen-Antibody interaction",
      "DNA hybridization",
      "Complementary base pairing",
      "Reverse transcription"
    ],
    "correctIndex": 0,
    "solutionSteps": [
      "ELISA is a biochemical assay based on specific antigen-antibody interaction.",
      "Infection by pathogens can be detected by the presence of antigens (proteins, glycoproteins) or by detecting antibodies synthesized against the pathogen."
    ],
    "hinglishMentorNote": "ELISA ka fundamental principle Antigen-Antibody interaction par based hota hai. Isliye Option (A) bilkul sahi answer hai.",
    "shortcutTrick": "ELISA = Antigen-Antibody interaction."
  },
  {
    "id": "rp-neet04-q179",
    "track": "NEET",
    "subject": "Biology",
    "chapterId": "neet-set04-179",
    "chapterName": "Human Health - Morphine Receptors",
    "ncertRef": "NCERT 2026-27 (Human Health - Morphine Receptors)",
    "yearTag": "NEET 2020",
    "format": "MCQ",
    "difficulty": "Moderate",
    "prompt": "Morphine, an effective sedative and painkiller extracted from the latex of poppy plant Papaver somniferum, binds to specific opioid receptors located in the:",
    "options": [
      "Central nervous system (CNS) and gastrointestinal tract",
      "Cardiovascular system only",
      "Respiratory tract only",
      "Neuromuscular junctions"
    ],
    "correctIndex": 0,
    "solutionSteps": [
      "NCERT Human Health and Disease: Opioids are drugs that bind to specific opioid receptors present in our Central Nervous System (CNS) and Gastrointestinal (GI) tract.",
      "Morphine is a potent opioid analgesic extracted from the latex of Papaver somniferum (opium poppy) that relieves severe pain."
    ],
    "hinglishMentorNote": "Morphine ke specific opioid receptors hamare central nervous system aur GI tract me bind karte hain. Isliye Option (A) bilkul sahi hai.",
    "shortcutTrick": "Opioids target = CNS + Gut (Gastrointestinal tract)."
  },
  {
    "id": "rp-neet04-q180",
    "track": "NEET",
    "subject": "Biology",
    "chapterId": "neet-set04-180",
    "chapterName": "Biotech Applications - Transgenic Cow Rosie",
    "ncertRef": "NCERT 2026-27 (Biotech Applications - Transgenic Cow Rosie)",
    "yearTag": "NEET 2022",
    "format": "MCQ",
    "difficulty": "Tough",
    "prompt": "In 1997, the first transgenic cow named \"Rosie\" was produced. Its milk was nutritionally superior to natural cow milk because it contained 2.4 g/L of:",
    "options": [
      "Human alpha-lactalbumin",
      "Human insulin",
      "Alpha-1-antitrypsin",
      "Human growth hormone"
    ],
    "correctIndex": 0,
    "solutionSteps": [
      "The first transgenic cow, Rosie, produced human protein-enriched milk (2.4 grams per liter).",
      "The milk contained the human gene for alpha-lactalbumin and was nutritionally a more balanced product for human babies than natural cow milk."
    ],
    "hinglishMentorNote": "Transgenic cow Rosie human alpha-lactalbumin (2.4 g/L) enriched milk deti thi. Isliye Option (A) bilkul sahi answer hai.",
    "shortcutTrick": "Rosie cow = Human alpha-lactalbumin (2.4 g/L)."
  },
  {
    "id": "rp-neet04-q181",
    "track": "NEET",
    "subject": "Biology",
    "chapterId": "neet-set04-181",
    "chapterName": "Biotech Applications - RNA Interference Mechanism",
    "ncertRef": "NCERT 2026-27 (Biotech Applications - RNA Interference Mechanism)",
    "yearTag": "NEET 2022",
    "format": "MCQ",
    "difficulty": "Easy",
    "prompt": "In RNA interference (RNAi), cellular defense against parasitic nematode Meloidogyne incognita in tobacco plants involves silencing of specific mRNA using:",
    "options": [
      "Complementary double-stranded RNA (dsRNA)",
      "Single-stranded DNA",
      "Antisense DNA alone",
      "Interferon proteins"
    ],
    "correctIndex": 0,
    "solutionSteps": [
      "RNAi involves silencing of a specific mRNA due to a complementary dsRNA molecule that binds to and prevents translation of the mRNA (mRNA silencing).",
      "Using Agrobacterium vectors, nematode-specific genes were introduced into the host plant producing both sense and antisense RNA."
    ],
    "hinglishMentorNote": "RNAi me complementary dsRNA se mRNA ko silence kiya jata hai. Isliye Option (A) bilkul sahi answer hai.",
    "shortcutTrick": "RNAi = Silencing of mRNA using dsRNA."
  },
  {
    "id": "rp-neet04-q182",
    "track": "NEET",
    "subject": "Biology",
    "chapterId": "neet-set04-182",
    "chapterName": "Animal Kingdom - Cyclostomata Characteristics",
    "ncertRef": "NCERT 2026-27 (Animal Kingdom - Cyclostomata Characteristics)",
    "yearTag": "NEET 2020",
    "format": "MCQ",
    "difficulty": "Moderate",
    "prompt": "Living jawless vertebrates that have an elongated eel-like body with 6–15 pairs of gill slits, a circular sucking mouth without jaws, and lack scales and paired fins belong to:",
    "options": [
      "Cyclostomata (e.g. Petromyzon and Myxine)",
      "Chondrichthyes",
      "Osteichthyes",
      "Urochordata"
    ],
    "correctIndex": 0,
    "solutionSteps": [
      "Class Cyclostomata comprises living jawless vertebrates (Agnatha).",
      "They have a sucking circular mouth without jaws, 6-15 pairs of gill slits, body devoid of scales and paired fins, and cartilaginous cranium and vertebral column (e.g. Petromyzon / Lamprey, Myxine / Hagfish)."
    ],
    "hinglishMentorNote": "Cyclostomes jawless hote hain, sucking circular mouth hota hai, scale aur paired fins nahi hote. Isliye Option (A) bilkul sahi answer hai.",
    "shortcutTrick": "Cyclostomes = Jawless, no scales, sucking mouth."
  },
  {
    "id": "rp-neet04-q183",
    "track": "NEET",
    "subject": "Biology",
    "chapterId": "neet-set04-183",
    "chapterName": "Animal Kingdom - Closed Circulatory System Annelida",
    "ncertRef": "NCERT 2026-27 (Animal Kingdom - Closed Circulatory System Annelida)",
    "yearTag": "NEET 2020",
    "format": "MCQ",
    "difficulty": "Tough",
    "prompt": "A closed circulatory system in which blood is pumped by a heart through an enclosed network of vessels is present in:",
    "options": [
      "Annelida (Earthworm)",
      "Arthropoda (Cockroach)",
      "Mollusca (Pila, except cephalopods)",
      "Echinodermata"
    ],
    "correctIndex": 0,
    "solutionSteps": [
      "Annelids (like Pheretima / earthworm) have a closed circulatory system with hemoglobin dissolved in blood plasma.",
      "Arthropods, non-cephalopod molluscs, and echinoderms have an open circulatory system."
    ],
    "hinglishMentorNote": "Earthworm (Annelida) me Closed circulatory system hota hai aur hemoglobin plasma me dissolved hota hai. Isliye Option (A) bilkul sahi answer hai.",
    "shortcutTrick": "Annelida = Closed circulatory system."
  },
  {
    "id": "rp-neet04-q184",
    "track": "NEET",
    "subject": "Biology",
    "chapterId": "neet-set04-184",
    "chapterName": "Structural Organisation - Tendons vs Ligaments",
    "ncertRef": "NCERT 2026-27 (Structural Organisation - Tendons vs Ligaments)",
    "yearTag": "NEET 2021",
    "format": "MCQ",
    "difficulty": "Easy",
    "prompt": "Tendons (which attach skeletal muscles to bones) and ligaments (which attach one bone to another) are categorized under which tissue type?",
    "options": [
      "Dense regular connective tissue",
      "Dense irregular connective tissue",
      "Loose areolar connective tissue",
      "Specialized adipose tissue"
    ],
    "correctIndex": 0,
    "solutionSteps": [
      "In dense regular connective tissue, collagen fibers are present in rows between many parallel bundles of fibers.",
      "Tendons (muscle to bone) and ligaments (bone to bone) are classic examples of dense regular connective tissue."
    ],
    "hinglishMentorNote": "Tendons aur Ligaments Dense regular connective tissue hote hain. Isliye Option (A) bilkul sahi answer hai.",
    "shortcutTrick": "Tendons & Ligaments = Dense regular connective tissue."
  },
  {
    "id": "rp-neet04-q185",
    "track": "NEET",
    "subject": "Biology",
    "chapterId": "neet-set04-185",
    "chapterName": "Excretion - Uricotelic Animals",
    "ncertRef": "NCERT 2026-27 (Excretion - Uricotelic Animals)",
    "yearTag": "NEET 2022",
    "format": "MCQ",
    "difficulty": "Moderate",
    "prompt": "Which of the following groups of animals are URICOTELIC, excreting nitrogenous waste as uric acid pellets or paste with minimal loss of water?",
    "options": [
      "Birds, land reptiles and insects",
      "Mammals and terrestrial amphibians",
      "Bony fishes and aquatic amphibians",
      "Marine sharks and skates"
    ],
    "correctIndex": 0,
    "solutionSteps": [
      "Reptiles, birds, land snails and insects excrete nitrogenous wastes as uric acid in the form of pellet or paste with minimum loss of water (uricotelic animals).",
      "Mammals and adult amphibians are ureotelic. Aquatic animals are ammonotelic."
    ],
    "hinglishMentorNote": "Birds, Reptiles aur Insects Uricotelic hote hain taaki water loss minimum ho. Isliye Option (A) bilkul sahi answer hai.",
    "shortcutTrick": "Uricotelic = Birds, Reptiles, Insects."
  },
  {
    "id": "rp-neet04-q186",
    "track": "NEET",
    "subject": "Biology",
    "chapterId": "neet-set04-186",
    "chapterName": "Animal Kingdom - Amphibia Cloaca",
    "ncertRef": "NCERT 2026-27 (Animal Kingdom - Amphibia Cloaca)",
    "yearTag": "NEET 2022",
    "format": "MCQ",
    "difficulty": "Tough",
    "prompt": "In amphibians (such as frogs and toads), the alimentary canal, urinary and reproductive tracts all open into a single common chamber that opens to the exterior, known as the:",
    "options": [
      "Cloaca",
      "Anus",
      "Coelom",
      "Urethra"
    ],
    "correctIndex": 0,
    "solutionSteps": [
      "NCERT Animal Kingdom (Class Amphibia): In amphibians like frogs, the alimentary canal, urinary bladder, and reproductive ducts all open into a single common terminal chamber called the cloaca.",
      "The cloaca directly opens to the exterior through the cloacal aperture to discharge feces, urine, and gametes."
    ],
    "hinglishMentorNote": "Amphibians me digestive, excretory aur reproductive tracts ek common chamber yani cloaca me aakar khulte hain. Isliye Option (A) bilkul sahi hai.",
    "shortcutTrick": "Amphibia common chamber = Cloaca (3-in-1 exit)."
  },
  {
    "id": "rp-neet04-q187",
    "track": "NEET",
    "subject": "Biology",
    "chapterId": "neet-set04-187",
    "chapterName": "Breathing - Pneumotaxic Center",
    "ncertRef": "NCERT 2026-27 (Breathing - Pneumotaxic Center)",
    "yearTag": "NEET 2020",
    "format": "MCQ",
    "difficulty": "Easy",
    "prompt": "The pneumotaxic center that can moderate the functions of the respiratory rhythm center to reduce the duration of inspiration is located in the:",
    "options": [
      "Pons region of the brainstem",
      "Medulla oblongata",
      "Cerebellum",
      "Hypothalamus"
    ],
    "correctIndex": 0,
    "solutionSteps": [
      "The primary respiratory rhythm center is located in the medulla oblongata.",
      "A specialized pneumotaxic center is located in the pons varolii of the brainstem; neural signals from this center can reduce the duration of inspiration and thereby alter the respiratory rate."
    ],
    "hinglishMentorNote": "Respiratory rhythm center Medulla me hota hai; Pneumotaxic center Pons me hota hai. Isliye Option (A) bilkul sahi answer hai.",
    "shortcutTrick": "Pneumotaxic center = Pons."
  },
  {
    "id": "rp-neet04-q188",
    "track": "NEET",
    "subject": "Biology",
    "chapterId": "neet-set04-188",
    "chapterName": "Circulation - Cardiac Output Calculation",
    "ncertRef": "NCERT 2026-27 (Circulation - Cardiac Output Calculation)",
    "yearTag": "NEET 2022",
    "format": "MCQ",
    "difficulty": "Moderate",
    "prompt": "If a healthy person has a heart rate of 75 beats per minute and a stroke volume of 70 mL, the cardiac output is:",
    "options": [
      "5250 mL/min (5.25 L/min)",
      "5000 mL/min",
      "4500 mL/min",
      "6000 mL/min"
    ],
    "correctIndex": 0,
    "solutionSteps": [
      "Cardiac Output = Stroke Volume * Heart Rate.",
      "Cardiac Output = 70 mL * 75 beats/min = 5250 mL/min = 5.25 L/min."
    ],
    "hinglishMentorNote": "Cardiac output = Stroke volume * Heart rate = 70 * 75 = 5250 mL/min. Isliye Option (A) bilkul sahi answer hai.",
    "shortcutTrick": "Cardiac Output = 70 * 75 = 5.25 L/min."
  },
  {
    "id": "rp-neet04-q189",
    "track": "NEET",
    "subject": "Biology",
    "chapterId": "neet-set04-189",
    "chapterName": "Excretion - Counter Current Hairpin Loop",
    "ncertRef": "NCERT 2026-27 (Excretion - Counter Current Hairpin Loop)",
    "yearTag": "NEET 2023",
    "format": "MCQ",
    "difficulty": "Tough",
    "prompt": "In the counter-current multiplier mechanism of mammalian kidneys, the medullary concentration gradient is maintained between the two limbs of:",
    "options": [
      "Loop of Henle and Vasa recta",
      "PCT and DCT",
      "Bowman capsule and glomerulus",
      "Collecting duct and ureter"
    ],
    "correctIndex": 0,
    "solutionSteps": [
      "NCERT Excretory Products and their Elimination: The counter-current multiplier and exchanger mechanisms operate between the limbs of Henle's loop and vasa recta.",
      "The opposite directions of flow of filtrate in Henle's loop and blood in the vasa recta maintain an osmolarity gradient from 300 mOsmol/L in the cortex to 1200 mOsmol/L in the inner medulla."
    ],
    "hinglishMentorNote": "Loop of Henle aur Vasa recta ke beech counter-current flow kidney medulla me concentration gradient banaye rakhta hai. Isliye Option (A) bilkul sahi hai.",
    "shortcutTrick": "Counter-current partners = Loop of Henle + Vasa recta."
  },
  {
    "id": "rp-neet04-q190",
    "track": "NEET",
    "subject": "Biology",
    "chapterId": "neet-set04-190",
    "chapterName": "Locomotion - Gout Uric Acid Crystals",
    "ncertRef": "NCERT 2026-27 (Locomotion - Gout Uric Acid Crystals)",
    "yearTag": "NEET 2020",
    "format": "MCQ",
    "difficulty": "Easy",
    "prompt": "Inflammation of joints accompanied by acute pain and swelling due to the accumulation and deposition of monosodium urate crystals in the synovial cavity is known as:",
    "options": [
      "Gout",
      "Osteoarthritis",
      "Rheumatoid arthritis",
      "Osteoporosis"
    ],
    "correctIndex": 0,
    "solutionSteps": [
      "NCERT Locomotion and Movement: Gout is a painful type of arthritis characterized by inflammation of joints.",
      "It is caused by the hyperuricemia-induced deposition and crystallization of monosodium urate crystals in synovial joint cavities and tissues."
    ],
    "hinglishMentorNote": "Synovial joints me uric acid ke monosodium urate crystals deposit hone se hone wali inflammation ko Gout kehte hain. Isliye Option (A) bilkul sahi hai.",
    "shortcutTrick": "Urate / Uric acid crystals = Gout."
  },
  {
    "id": "rp-neet04-q191",
    "track": "NEET",
    "subject": "Biology",
    "chapterId": "neet-set04-191",
    "chapterName": "Neural Control - Cornea Transplantation Success",
    "ncertRef": "NCERT 2026-27 (Neural Control - Cornea Transplantation Success)",
    "yearTag": "NEET 2020",
    "format": "MCQ",
    "difficulty": "Moderate",
    "prompt": "Human cornea transplantation is rarely rejected by the immune system because:",
    "options": [
      "The cornea is completely avascular (lacks blood supply)",
      "Corneal cells have no cell-surface antigens",
      "Cornea contains active immunosuppressive cytokines",
      "Cornea is composed of dead enucleated cells"
    ],
    "correctIndex": 0,
    "solutionSteps": [
      "The cornea receives nutrients by diffusion from tears and aqueous humor and possesses no blood vessels (avascular).",
      "Because there is no vascularization, recipient immune cells (T-lymphocytes) cannot access the graft, resulting in high transplant success (immune privilege)."
    ],
    "hinglishMentorNote": "Cornea avascular hota hai (koi blood vessels nahi hote), isliye immune rejection nahi hota. Isliye Option (A) bilkul sahi answer hai.",
    "shortcutTrick": "Cornea transplant success = Avascular nature."
  },
  {
    "id": "rp-neet04-q192",
    "track": "NEET",
    "subject": "Biology",
    "chapterId": "neet-set04-192",
    "chapterName": "Chemical Coordination - Melatonin Function",
    "ncertRef": "NCERT 2026-27 (Chemical Coordination - Melatonin Function)",
    "yearTag": "NEET 2022",
    "format": "MCQ",
    "difficulty": "Tough",
    "prompt": "The pineal gland secretes the hormone melatonin, which plays an essential role in regulating the:",
    "options": [
      "24-hour diurnal rhythm of sleep-wake cycle",
      "Calcium balance in bones",
      "Basal metabolic rate exclusively",
      "Secondary sexual characteristics"
    ],
    "correctIndex": 0,
    "solutionSteps": [
      "Melatonin secreted by the pineal gland maintains the normal 24-hour diurnal rhythm of our body (sleep-wake cycle, body temperature).",
      "It also influences metabolism, pigmentation, and defense capabilities."
    ],
    "hinglishMentorNote": "Melatonin pineal gland se nikalta hai aur sleep-wake cycle (circadian rhythm) ko regulate karta hai. Isliye Option (A) bilkul sahi answer hai.",
    "shortcutTrick": "Melatonin = 24-hr diurnal rhythm (sleep-wake cycle)."
  },
  {
    "id": "rp-neet04-q193",
    "track": "NEET",
    "subject": "Biology",
    "chapterId": "neet-set04-193",
    "chapterName": "Human Reproduction - Colostrum Antibodies",
    "ncertRef": "NCERT 2026-27 (Human Reproduction - Colostrum Antibodies)",
    "yearTag": "NEET 2021",
    "format": "MCQ",
    "difficulty": "Easy",
    "prompt": "The yellowish fluid colostrum secreted by mammary glands during the initial days of lactation provides passive immunity to the newborn infant because it is abundant in:",
    "options": [
      "IgA antibodies",
      "IgG antibodies",
      "IgM antibodies",
      "IgE antibodies"
    ],
    "correctIndex": 0,
    "solutionSteps": [
      "Colostrum is rich in secretory IgA antibodies.",
      "These antibodies coat the mucosal lining of the infant gastrointestinal and respiratory tracts, providing critical natural passive immunity."
    ],
    "hinglishMentorNote": "Colostrum me IgA antibodies abundant hoti hain jo newborn ko passive immunity deti hain. Isliye Option (A) bilkul sahi answer hai.",
    "shortcutTrick": "Colostrum = Secretory IgA antibodies."
  },
  {
    "id": "rp-neet04-q194",
    "track": "NEET",
    "subject": "Biology",
    "chapterId": "neet-set04-194",
    "chapterName": "Reproductive Health - ICSI Procedure",
    "ncertRef": "NCERT 2026-27 (Reproductive Health - ICSI Procedure)",
    "yearTag": "NEET 2021",
    "format": "MCQ",
    "difficulty": "Moderate",
    "prompt": "A specialized laboratory Assisted Reproductive Technology (ART) procedure in which a single sperm is directly micro-injected into the cytoplasm of an ovum to achieve fertilization is called:",
    "options": [
      "ICSI (Intra-Cytoplasmic Sperm Injection)",
      "IUI (Intra-Uterine Insemination)",
      "GIFT (Gamete Intra-Fallopian Transfer)",
      "ZIFT"
    ],
    "correctIndex": 0,
    "solutionSteps": [
      "NCERT Reproductive Health: Intra-Cytoplasmic Sperm Injection (ICSI) is a specialized laboratory Assisted Reproductive Technology (ART).",
      "In ICSI, a single selected viable sperm is directly micro-injected into the cytoplasm of an ovum using a micropipette to facilitate fertilization."
    ],
    "hinglishMentorNote": "Ovum ke cytoplasm me directly single sperm inject karne ki specialized lab technique ko ICSI bolte hain. Isliye Option (A) bilkul sahi hai.",
    "shortcutTrick": "Directly into Cytoplasm = Intra-Cytoplasmic Sperm Injection (ICSI)."
  },
  {
    "id": "rp-neet04-q195",
    "track": "NEET",
    "subject": "Biology",
    "chapterId": "neet-set04-195",
    "chapterName": "Evolution - Industrial Melanism Selection",
    "ncertRef": "NCERT 2026-27 (Evolution - Industrial Melanism Selection)",
    "yearTag": "NEET 2020",
    "format": "MCQ",
    "difficulty": "Tough",
    "prompt": "In England, before industrialization, white-winged peppered moths (Biston betularia) were abundant. After industrialization, dark-winged melanic moths became predominant. This shift is a classic example of:",
    "options": [
      "Natural selection in response to directional environmental change",
      "Lamarckian inheritance of acquired traits",
      "Genetic drift in small populations",
      "Disruptive selection"
    ],
    "correctIndex": 0,
    "solutionSteps": [
      "Soot and smoke from coal-burning factories covered tree trunks, killing lichens and darkening tree bark.",
      "Dark melanic moths were camouflaged against predators, whereas white moths were easily spotted and predated upon.",
      "This is a textbook demonstration of directional natural selection favoring the melanic variant."
    ],
    "hinglishMentorNote": "Industrial melanism Natural Selection ka classic proof hai (soot cover se dark moth survive kiya). Isliye Option (A) bilkul sahi answer hai.",
    "shortcutTrick": "Industrial melanism = Natural selection (directional)."
  },
  {
    "id": "rp-neet04-q196",
    "track": "NEET",
    "subject": "Biology",
    "chapterId": "neet-set04-196",
    "chapterName": "Evolution - Australopithecus Features",
    "ncertRef": "NCERT 2026-27 (Evolution - Australopithecus Features)",
    "yearTag": "NEET 2021",
    "format": "MCQ",
    "difficulty": "Easy",
    "prompt": "Fossils of Australopithecus discovered in East African grasslands indicate that they:",
    "options": [
      "Walked bipedally upright, had cranial capacity of about 500 cc and hunted with stone weapons",
      "Had a cranial capacity of 1400 cc and buried their dead",
      "Were purely meat-eaters with 900 cc brain",
      "Used fire and lived in caves"
    ],
    "correctIndex": 0,
    "solutionSteps": [
      "Australopithecus lived about 2 million years ago in East African grasslands.",
      "They walked fully erect (bipedal locomotion), hunted with stone weapons, but essentially ate fruit.",
      "Their cranial capacity was about 450-600 cc (average 500 cc)."
    ],
    "hinglishMentorNote": "Australopithecus 2 mya East Africa me rehte the, brain ~500 cc tha, fruit khate the. Isliye Option (A) bilkul sahi answer hai.",
    "shortcutTrick": "Australopithecus = ~500 cc, walked erect, ate fruits."
  },
  {
    "id": "rp-neet04-q197",
    "track": "NEET",
    "subject": "Biology",
    "chapterId": "neet-set04-197",
    "chapterName": "Human Health - Contact Inhibition Cancer",
    "ncertRef": "NCERT 2026-27 (Human Health - Contact Inhibition Cancer)",
    "yearTag": "NEET 2022",
    "format": "MCQ",
    "difficulty": "Moderate",
    "prompt": "Normal cells show a property called contact inhibition by virtue of which contact with other cells inhibits their uncontrolled growth. Cancer cells lose this property, resulting in:",
    "options": [
      "Uncontrolled proliferation forming masses of cells called tumors",
      "Immediate programmed cell death (apoptosis)",
      "Transformation into benign cysts that never grow",
      "Loss of blood supply"
    ],
    "correctIndex": 0,
    "solutionSteps": [
      "Normal cells stop dividing when they touch neighboring cells (contact inhibition).",
      "Cancer cells lose contact inhibition, continuing to divide and pile up to form abnormal masses of cells called neoplasms or tumors."
    ],
    "hinglishMentorNote": "Cancer cells contact inhibition kho dete hain aur pile up hokar tumors banate hain. Isliye Option (A) bilkul sahi answer hai.",
    "shortcutTrick": "Loss of contact inhibition = Tumor formation."
  },
  {
    "id": "rp-neet04-q198",
    "track": "NEET",
    "subject": "Biology",
    "chapterId": "neet-set04-198",
    "chapterName": "Biotech Applications - Humulin C-peptide",
    "ncertRef": "NCERT 2026-27 (Biotech Applications - Humulin C-peptide)",
    "yearTag": "NEET 2020",
    "format": "MCQ",
    "difficulty": "Tough",
    "prompt": "Proinsulin synthesized in humans contains an extra stretch called the C-peptide. In genetically engineered mature insulin (Humulin) produced by Eli Lilly:",
    "options": [
      "C-peptide is completely ABSENT, containing only chains A and B linked by disulfide bridges",
      "C-peptide is linked to chain A only",
      "C-peptide is twice as long",
      "Chains A, B and C are all present"
    ],
    "correctIndex": 0,
    "solutionSteps": [
      "Human proinsulin contains chain A, chain B, and an intervening C-peptide (33 amino acids).",
      "During natural maturation, C-peptide is cleaved off.",
      "In 1983, Eli Lilly synthesized DNA sequences for chains A and B separately in E. coli plasmids and combined them by disulfide bonds, with NO C-peptide present."
    ],
    "hinglishMentorNote": "Mature active insulin me C-peptide ABSENT hota hai, sirf A aur B chains disulfide bond se judi hoti hain. Isliye Option (A) bilkul sahi answer hai.",
    "shortcutTrick": "Mature insulin = No C-peptide (only A & B chains)."
  },
  {
    "id": "rp-neet04-q199",
    "track": "NEET",
    "subject": "Biology",
    "chapterId": "neet-set04-199",
    "chapterName": "Animal Kingdom - Radial Canal in Coelenterata",
    "ncertRef": "NCERT 2026-27 (Animal Kingdom - Radial Canal in Coelenterata)",
    "yearTag": "NEET 2021",
    "format": "MCQ",
    "difficulty": "Easy",
    "prompt": "Cnidocytes containing stinging capsules (nematocysts) used for anchorage, defense, and prey capture are present on the tentacles and body of:",
    "options": [
      "Cnidaria (Coelenterata, e.g. Physalia, Hydra)",
      "Ctenophora (Pleurobrachia)",
      "Porifera (Sycon)",
      "Platyhelminthes (Planaria)"
    ],
    "correctIndex": 0,
    "solutionSteps": [
      "NCERT Animal Kingdom: Phylum Cnidaria (Coelenterata) is named after specialized stinging cells called cnidocytes or cnidoblasts.",
      "Cnidocytes contain stinging capsules (nematocysts) on their tentacles and body, which function in prey capture, defense, and anchorage."
    ],
    "hinglishMentorNote": "Cnidaria (coelenterates) me defense aur prey capture ke liye cnidocytes aur nematocysts paye jate hain. Isliye Option (A) bilkul sahi hai.",
    "shortcutTrick": "Cnidocytes / Nematocysts = Cnidaria (e.g. Hydra, Physalia)."
  },
  {
    "id": "rp-neet04-q200",
    "track": "NEET",
    "subject": "Biology",
    "chapterId": "neet-set04-200",
    "chapterName": "Structural Organisation - Cardiac Muscle Intercalated Discs",
    "ncertRef": "NCERT 2026-27 (Structural Organisation - Cardiac Muscle Intercalated Discs)",
    "yearTag": "NEET 2022",
    "format": "MCQ",
    "difficulty": "Moderate",
    "prompt": "In human cardiac muscle tissue, communication junctions that allow cells to contract as a coordinated functional unit (syncytium) are located at the:",
    "options": [
      "Intercalated discs with gap junctions",
      "Neuromuscular junction",
      "Z-lines only",
      "Sarcoplasmic cisternae"
    ],
    "correctIndex": 0,
    "solutionSteps": [
      "Cardiac muscle fibers are branched and connected by intercalated discs containing desmosomes (for mechanical adhesion) and gap junctions (for rapid electrical coupling).",
      "This allows the wave of depolarization to spread instantly across all myocytes, contracting the heart as a single coordinated syncytium."
    ],
    "hinglishMentorNote": "Cardiac muscle me Intercalated discs gap junctions ke sath syncytium banate hain. Isliye Option (A) bilkul sahi answer hai.",
    "shortcutTrick": "Cardiac muscle = Intercalated discs with gap junctions."
  }
];
