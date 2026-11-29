import { Question } from '../types';

export const NEET_SET_05_APP_QUESTIONS: Question[] = 
[
  {
    "id": "rp-neet05-q001",
    "track": "NEET",
    "subject": "Physics",
    "chapterId": "neet-set05-1",
    "chapterName": "Units & Dimensions - Significant Figures",
    "ncertRef": "NCERT 2026-27 (Units & Dimensions - Significant Figures)",
    "yearTag": "NEET 2020",
    "format": "MCQ",
    "difficulty": "Easy",
    "prompt": "The number of significant figures in the measured value 0.002040 is:",
    "options": [
      "4",
      "6",
      "3",
      "5"
    ],
    "correctIndex": 0,
    "solutionSteps": [
      "Leading zeros after the decimal point before the first non-zero digit are not significant.",
      "The digits 2, 0, 4 and the trailing zero 0 after decimal are all significant (four significant figures: 2, 0, 4, 0)."
    ],
    "hinglishMentorNote": "Initial zeros non-significant hote hain lekin decimal ke baad trailing zero significant hota hai. Isliye Option (A) bilkul sahi answer hai.",
    "shortcutTrick": "0.002040 has 4 significant figures."
  },
  {
    "id": "rp-neet05-q002",
    "track": "NEET",
    "subject": "Physics",
    "chapterId": "neet-set05-2",
    "chapterName": "Units & Measurements - Vernier Calipers Least Count",
    "ncertRef": "NCERT 2026-27 (Units & Measurements - Vernier Calipers Least Count)",
    "yearTag": "NEET 2021",
    "format": "MCQ",
    "difficulty": "Moderate",
    "prompt": "A vernier callipers has 20 divisions on the vernier scale which coincide with 19 divisions on the main scale. If 1 main scale division (MSD) is 1 mm, the least count (LC) is:",
    "options": [
      "0.05 mm (0.005 cm)",
      "0.01 mm",
      "0.02 mm",
      "0.1 mm"
    ],
    "correctIndex": 0,
    "solutionSteps": [
      "20 VSD = 19 MSD => 1 VSD = 19/20 MSD = 0.95 mm.",
      "Least Count = 1 MSD - 1 VSD = 1 mm - 0.95 mm = 0.05 mm (or 1 MSD / N = 1 mm / 20 = 0.05 mm)."
    ],
    "hinglishMentorNote": "Least count = 1 MSD / N = 1 mm / 20 = 0.05 mm. Isliye Option (A) bilkul sahi answer hai.",
    "shortcutTrick": "LC = 1 mm / 20 = 0.05 mm."
  },
  {
    "id": "rp-neet05-q003",
    "track": "NEET",
    "subject": "Physics",
    "chapterId": "neet-set05-3",
    "chapterName": "Kinematics - Uniform Acceleration Distance Ratio",
    "ncertRef": "NCERT 2026-27 (Kinematics - Uniform Acceleration Distance Ratio)",
    "yearTag": "NEET 2022",
    "format": "MCQ",
    "difficulty": "Tough",
    "prompt": "A car starting from rest moves with a constant acceleration. If it covers a distance s1 in the first 10 seconds and s2 in the next 10 seconds, then:",
    "options": [
      "s2 = 3 s1",
      "s2 = s1",
      "s2 = 2 s1",
      "s2 = 4 s1"
    ],
    "correctIndex": 0,
    "solutionSteps": [
      "Distance in first 10 s: s1 = (1/2) a (10)^2 = 50 a.",
      "Total distance in 20 s: s_total = (1/2) a (20)^2 = 200 a.",
      "Distance in next 10 s: s2 = s_total - s1 = 200 a - 50 a = 150 a = 3 s1."
    ],
    "hinglishMentorNote": "Galileo odd numbers rule: Equal time intervals me distances 1 : 3 : 5 : 7 ke ratio me hoti hain. Isliye Option (A) bilkul sahi answer hai.",
    "shortcutTrick": "s1 : s2 = 1 : 3 => s2 = 3 s1."
  },
  {
    "id": "rp-neet05-q004",
    "track": "NEET",
    "subject": "Physics",
    "chapterId": "neet-set05-4",
    "chapterName": "Kinematics - Relative Speed Crossing Trains",
    "ncertRef": "NCERT 2026-27 (Kinematics - Relative Speed Crossing Trains)",
    "yearTag": "NEET 2020",
    "format": "MCQ",
    "difficulty": "Easy",
    "prompt": "Two trains 120 m and 80 m long run on parallel tracks in opposite directions with speeds 42 km/h and 30 km/h respectively. The time taken to completely cross each other is:",
    "options": [
      "10 s",
      "12 s",
      "8 s",
      "15 s"
    ],
    "correctIndex": 0,
    "solutionSteps": [
      "Total distance to be covered = L1 + L2 = 120 m + 80 m = 200 m.",
      "Relative speed in opposite directions = v1 + v2 = 42 + 30 = 72 km/h = 72 * (5/18) = 20 m/s.",
      "Time t = Distance / v_rel = 200 m / 20 m/s = 10 s."
    ],
    "hinglishMentorNote": "Opposite directions me speeds add hoti hain (42+30 = 72 km/h = 20 m/s). Time = 200 / 20 = 10 s. Isliye Option (A) bilkul sahi answer hai.",
    "shortcutTrick": "Time = (120 + 80) / 20 = 10 s."
  },
  {
    "id": "rp-neet05-q005",
    "track": "NEET",
    "subject": "Physics",
    "chapterId": "neet-set05-5",
    "chapterName": "Laws of Motion - Static Friction Adjustment",
    "ncertRef": "NCERT 2026-27 (Laws of Motion - Static Friction Adjustment)",
    "yearTag": "NEET 2021",
    "format": "MCQ",
    "difficulty": "Moderate",
    "prompt": "A block of mass 2 kg is placed on a rough horizontal floor with coefficient of static friction mu_s = 0.4. If a horizontal force of 5 N is applied on the block, the frictional force acting on the block is: (g = 10 m/s^2)",
    "options": [
      "5 N",
      "8 N",
      "0 N",
      "2 N"
    ],
    "correctIndex": 0,
    "solutionSteps": [
      "Limiting static friction f_L = mu_s * m * g = 0.4 * 2 * 10 = 8 N.",
      "Since applied force F = 5 N is less than limiting friction (5 N < 8 N), the block does not move.",
      "Static friction is self-adjusting and exactly equals the applied force: f_s = 5 N."
    ],
    "hinglishMentorNote": "Jab applied force limiting friction se kam ho, toh static friction applied force ke barabar hi hota hai (5 N). Isliye Option (A) bilkul sahi answer hai.",
    "shortcutTrick": "Applied 5 N < Limiting 8 N => Friction = 5 N."
  },
  {
    "id": "rp-neet05-q006",
    "track": "NEET",
    "subject": "Physics",
    "chapterId": "neet-set05-6",
    "chapterName": "Laws of Motion - Curved Road Max Speed",
    "ncertRef": "NCERT 2026-27 (Laws of Motion - Curved Road Max Speed)",
    "yearTag": "NEET 2022",
    "format": "MCQ",
    "difficulty": "Tough",
    "prompt": "A vehicle negotiates an unbanked curved horizontal road of radius R with friction coefficient mu. The maximum safe speed without skidding is:",
    "options": [
      "sqrt(mu * R * g)",
      "mu * R * g",
      "sqrt(R * g / mu)",
      "sqrt(2 * mu * R * g)"
    ],
    "correctIndex": 0,
    "solutionSteps": [
      "Friction provides the necessary centripetal force: f_max = mu m g >= m v^2 / R.",
      "v_max = sqrt(mu * R * g)."
    ],
    "hinglishMentorNote": "Flat circular road par maximum safe speed sqrt(mu R g) hoti hai. Isliye Option (A) bilkul sahi answer hai.",
    "shortcutTrick": "v_max = sqrt(mu R g)."
  },
  {
    "id": "rp-neet05-q007",
    "track": "NEET",
    "subject": "Physics",
    "chapterId": "neet-set05-7",
    "chapterName": "Work, Energy & Power - Kinetic Energy and Momentum",
    "ncertRef": "NCERT 2026-27 (Work, Energy & Power - Kinetic Energy and Momentum)",
    "yearTag": "NEET 2023",
    "format": "MCQ",
    "difficulty": "Easy",
    "prompt": "If the kinetic energy of a moving particle is increased by 300% (becomes 4 times), the percentage increase in its linear momentum is:",
    "options": [
      "100%",
      "200%",
      "300%",
      "50%"
    ],
    "correctIndex": 0,
    "solutionSteps": [
      "Momentum p = sqrt(2 m K).",
      "When K increases by 300%, K_final = 4 K_initial.",
      "p_final = sqrt(2 m * 4 K) = 2 * sqrt(2 m K) = 2 p_initial (doubles).",
      "Percentage increase = ((2p - p) / p) * 100% = 100%."
    ],
    "hinglishMentorNote": "KE 4 guna hui toh momentum sqrt(4) = 2 guna ho gaya, yani 100% increase. Isliye Option (A) bilkul sahi answer hai.",
    "shortcutTrick": "KE 4x => p 2x => 100% increase."
  },
  {
    "id": "rp-neet05-q008",
    "track": "NEET",
    "subject": "Physics",
    "chapterId": "neet-set05-8",
    "chapterName": "Work, Energy & Power - Head-on Elastic Collision",
    "ncertRef": "NCERT 2026-27 (Work, Energy & Power - Head-on Elastic Collision)",
    "yearTag": "NEET 2020",
    "format": "MCQ",
    "difficulty": "Moderate",
    "prompt": "A body of mass m moving with speed v collides head-on elastically with an identical body of mass m initially at rest. After collision:",
    "options": [
      "The first body comes to rest and the second body moves with speed v",
      "Both bodies move together with speed v/2",
      "The first body rebounds with speed v",
      "Both bodies move with speed v/sqrt(2)"
    ],
    "correctIndex": 0,
    "solutionSteps": [
      "In a 1D elastic collision between two bodies of equal mass (m1 = m2 = m), velocities are completely exchanged.",
      "v1_final = 0 (first body stops), and v2_final = v (second body moves forward with speed v)."
    ],
    "hinglishMentorNote": "Equal mass ke elastic collision me velocities exchange ho jaati hain: moving body ruk jaati hai aur stationary chal padti hai. Isliye Option (A) bilkul sahi answer hai.",
    "shortcutTrick": "Equal masses elastic = Velocities exchange."
  },
  {
    "id": "rp-neet05-q009",
    "track": "NEET",
    "subject": "Physics",
    "chapterId": "neet-set05-9",
    "chapterName": "Rotational Motion - Centre of Mass Moment of Inertia",
    "ncertRef": "NCERT 2026-27 (Rotational Motion - Centre of Mass Moment of Inertia)",
    "yearTag": "NEET 2021",
    "format": "MCQ",
    "difficulty": "Tough",
    "prompt": "Two particles of masses m1 and m2 are connected by a light rigid rod of length r. The moment of inertia of the system about an axis through their center of mass and perpendicular to the rod is:",
    "options": [
      "[ (m1 * m2) / (m1 + m2) ] * r^2",
      "(m1 + m2) * r^2",
      "(m1 * m2) * r^2",
      "(1/2) (m1 + m2) * r^2"
    ],
    "correctIndex": 0,
    "solutionSteps": [
      "Distances from COM: r1 = (m2 / (m1 + m2)) * r and r2 = (m1 / (m1 + m2)) * r.",
      "I_com = m1 * r1^2 + m2 * r2^2 = m1 * [m2^2 / (m1+m2)^2] * r^2 + m2 * [m1^2 / (m1+m2)^2] * r^2 = [m1 m2 / (m1 + m2)] * r^2 = mu * r^2 (where mu is reduced mass)."
    ],
    "hinglishMentorNote": "Two particle system ka COM ke about MOI mu * r^2 hota hai, jahan mu = m1 m2 / (m1 + m2). Isliye Option (A) bilkul sahi answer hai.",
    "shortcutTrick": "I = [m1 m2 / (m1 + m2)] r^2."
  },
  {
    "id": "rp-neet05-q010",
    "track": "NEET",
    "subject": "Physics",
    "chapterId": "neet-set05-10",
    "chapterName": "Rotational Motion - Angular Acceleration Torque",
    "ncertRef": "NCERT 2026-27 (Rotational Motion - Angular Acceleration Torque)",
    "yearTag": "NEET 2022",
    "format": "MCQ",
    "difficulty": "Easy",
    "prompt": "A constant torque of 1000 N m acts on a flywheel of moment of inertia 200 kg m^2 about its rotational axis. Starting from rest, its angular velocity after 3 seconds is:",
    "options": [
      "15 rad/s",
      "10 rad/s",
      "30 rad/s",
      "5 rad/s"
    ],
    "correctIndex": 0,
    "solutionSteps": [
      "Torque tau = I * alpha => alpha = tau / I = 1000 / 200 = 5 rad/s^2.",
      "From rest (omega_0 = 0): omega = omega_0 + alpha * t = 0 + 5 * 3 = 15 rad/s."
    ],
    "hinglishMentorNote": "tau = I alpha se alpha = 5 rad/s^2. omega = alpha * t = 5 * 3 = 15 rad/s. Isliye Option (A) bilkul sahi answer hai.",
    "shortcutTrick": "omega = (1000 / 200) * 3 = 15 rad/s."
  },
  {
    "id": "rp-neet05-q011",
    "track": "NEET",
    "subject": "Physics",
    "chapterId": "neet-set05-11",
    "chapterName": "Gravitation - Height for g/9",
    "ncertRef": "NCERT 2026-27 (Gravitation - Height for g/9)",
    "yearTag": "NEET 2023",
    "format": "MCQ",
    "difficulty": "Moderate",
    "prompt": "At what height h above the surface of the Earth does the acceleration due to gravity become g / 9? (R = radius of Earth)",
    "options": [
      "2 R",
      "R",
      "3 R",
      "sqrt(2) R"
    ],
    "correctIndex": 0,
    "solutionSteps": [
      "Formula for g at height h: g_h = g / (1 + h / R)^2.",
      "Given g_h = g / 9 => (1 + h / R)^2 = 9 => 1 + h / R = 3 => h / R = 2 => h = 2 R."
    ],
    "hinglishMentorNote": "g/9 hone ke liye (1 + h/R) = 3 hona chahiye, isliye h = 2R. Isliye Option (A) bilkul sahi answer hai.",
    "shortcutTrick": "g / n^2 => h = (n - 1) R. Here n=3 => h = 2 R."
  },
  {
    "id": "rp-neet05-q012",
    "track": "NEET",
    "subject": "Physics",
    "chapterId": "neet-set05-12",
    "chapterName": "Gravitation - Satellite KE and PE Ratio",
    "ncertRef": "NCERT 2026-27 (Gravitation - Satellite KE and PE Ratio)",
    "yearTag": "NEET 2020",
    "format": "MCQ",
    "difficulty": "Tough",
    "prompt": "For a satellite of mass m orbiting Earth in a circular orbit of radius r, the ratio of its kinetic energy (K) to its gravitational potential energy (U) is:",
    "options": [
      "-1 / 2",
      "-1",
      "-2",
      "+1 / 2"
    ],
    "correctIndex": 0,
    "solutionSteps": [
      "Kinetic energy K = G M m / (2 r).",
      "Potential energy U = -G M m / r.",
      "Ratio K / U = [G M m / (2 r)] / [-G M m / r] = -1 / 2."
    ],
    "hinglishMentorNote": "Satellite ke liye K = -U / 2 hota hai, isliye ratio K/U = -1/2. Isliye Option (A) bilkul sahi answer hai.",
    "shortcutTrick": "K = |U| / 2 => K / U = -1/2."
  },
  {
    "id": "rp-neet05-q013",
    "track": "NEET",
    "subject": "Physics",
    "chapterId": "neet-set05-13",
    "chapterName": "Solids - Poisson Ratio Limits",
    "ncertRef": "NCERT 2026-27 (Solids - Poisson Ratio Limits)",
    "yearTag": "NEET 2021",
    "format": "MCQ",
    "difficulty": "Easy",
    "prompt": "The theoretical limits of Poisson ratio (sigma) for an isotropic elastic material are:",
    "options": [
      "-1.0 to +0.5",
      "0 to 0.5",
      "-0.5 to +1.0",
      "-1.0 to +1.0"
    ],
    "correctIndex": 0,
    "solutionSteps": [
      "From elasticity relations between Y, K, eta, and sigma:",
      "Theoretical limits are -1 <= sigma <= +0.5.",
      "Practically, Poisson ratio for most real materials lies between 0 and 0.5."
    ],
    "hinglishMentorNote": "Theoretical limits -1 se +0.5 hoti hain, practical limits 0 se 0.5 hoti hain. Isliye Option (A) bilkul sahi answer hai.",
    "shortcutTrick": "Theoretical limits = -1.0 to +0.5."
  },
  {
    "id": "rp-neet05-q014",
    "track": "NEET",
    "subject": "Physics",
    "chapterId": "neet-set05-14",
    "chapterName": "Fluids - Equation of Continuity Flow Speed",
    "ncertRef": "NCERT 2026-27 (Fluids - Equation of Continuity Flow Speed)",
    "yearTag": "NEET 2022",
    "format": "MCQ",
    "difficulty": "Moderate",
    "prompt": "In a horizontal pipe line, water flows from a wider section of cross-sectional area 20 cm^2 with speed 1 m/s into a narrow constriction of area 5 cm^2. The speed of water at the constriction is:",
    "options": [
      "4 m/s",
      "2 m/s",
      "8 m/s",
      "0.25 m/s"
    ],
    "correctIndex": 0,
    "solutionSteps": [
      "By equation of continuity for incompressible fluid: A1 v1 = A2 v2.",
      "v2 = (A1 / A2) * v1 = (20 cm^2 / 5 cm^2) * 1 m/s = 4 * 1 = 4 m/s."
    ],
    "hinglishMentorNote": "Area 4 guna kam hua toh velocity 4 guna badhegi: A1 v1 = A2 v2. Isliye Option (A) bilkul sahi answer hai.",
    "shortcutTrick": "v2 = (20 / 5) * 1 = 4 m/s."
  },
  {
    "id": "rp-neet05-q015",
    "track": "NEET",
    "subject": "Physics",
    "chapterId": "neet-set05-15",
    "chapterName": "Fluids - Complete Wetting Contact Angle",
    "ncertRef": "NCERT 2026-27 (Fluids - Complete Wetting Contact Angle)",
    "yearTag": "NEET 2020",
    "format": "MCQ",
    "difficulty": "Tough",
    "prompt": "For pure water in contact with perfectly clean glass, the liquid completely wets the solid surface. The angle of contact (theta) is approximately:",
    "options": [
      "0 deg",
      "90 deg",
      "135 deg",
      "45 deg"
    ],
    "correctIndex": 0,
    "solutionSteps": [
      "When adhesive forces between water and glass strongly exceed cohesive forces between water molecules, water spreads completely.",
      "The meniscus is concave and the angle of contact theta is zero (theta ~= 0 deg). (For mercury on glass, theta ~= 135-140 deg, obtuse)."
    ],
    "hinglishMentorNote": "Pure water aur clean glass ke beech angle of contact lagbhag 0 deg (zero) hota hai. Isliye Option (A) bilkul sahi answer hai.",
    "shortcutTrick": "Pure water on clean glass = 0 deg."
  },
  {
    "id": "rp-neet05-q016",
    "track": "NEET",
    "subject": "Physics",
    "chapterId": "neet-set05-16",
    "chapterName": "Thermal Properties - Linear Expansion Calculation",
    "ncertRef": "NCERT 2026-27 (Thermal Properties - Linear Expansion Calculation)",
    "yearTag": "NEET 2021",
    "format": "MCQ",
    "difficulty": "Easy",
    "prompt": "A steel rod of length 1 m is heated from 0 deg C to 100 deg C. If its coefficient of linear expansion is alpha = 1.2 * 10^-5 K^-1, the expansion in its length is:",
    "options": [
      "1.2 mm",
      "0.12 mm",
      "12 mm",
      "1.2 cm"
    ],
    "correctIndex": 0,
    "solutionSteps": [
      "Linear expansion: Delta L = L0 * alpha * Delta T.",
      "Delta L = 1 m * (1.2 * 10^-5 K^-1) * (100 K) = 1.2 * 10^-3 m = 1.2 mm."
    ],
    "hinglishMentorNote": "Delta L = L0 alpha Delta T = 1 * 1.2e-5 * 100 = 1.2 * 10^-3 m = 1.2 mm. Isliye Option (A) bilkul sahi answer hai.",
    "shortcutTrick": "Delta L = 1.2 mm."
  },
  {
    "id": "rp-neet05-q017",
    "track": "NEET",
    "subject": "Physics",
    "chapterId": "neet-set05-17",
    "chapterName": "Thermal Properties - Newton Law of Cooling Time",
    "ncertRef": "NCERT 2026-27 (Thermal Properties - Newton Law of Cooling Time)",
    "yearTag": "NEET 2023",
    "format": "MCQ",
    "difficulty": "Moderate",
    "prompt": "A body cools from 80 deg C to 60 deg C in 5 minutes in an environment at 20 deg C. The time it will take to cool from 60 deg C to 40 deg C in the same environment is:",
    "options": [
      "Greater than 5 minutes (approx 9 minutes)",
      "5 minutes",
      "Less than 5 minutes",
      "2.5 minutes"
    ],
    "correctIndex": 0,
    "solutionSteps": [
      "By Newton law of cooling: Rate of cooling is directly proportional to temperature difference (T_avg - T_surrounding).",
      "In the first interval, average difference is [(80+60)/2] - 20 = 70 - 20 = 50 deg C.",
      "In the second interval, average difference is [(60+40)/2] - 20 = 50 - 20 = 30 deg C (smaller temperature gradient).",
      "Hence, cooling rate decreases and time taken will be greater than 5 minutes."
    ],
    "hinglishMentorNote": "Jaise jaise body thandi hoti hai, surrounding se difference kam hota hai aur time badhta hai (> 5 min). Isliye Option (A) bilkul sahi answer hai.",
    "shortcutTrick": "Cooling slows down => Time > 5 min."
  },
  {
    "id": "rp-neet05-q018",
    "track": "NEET",
    "subject": "Physics",
    "chapterId": "neet-set05-18",
    "chapterName": "Kinetic Theory - Average Kinetic Energy per Molecule",
    "ncertRef": "NCERT 2026-27 (Kinetic Theory - Average Kinetic Energy per Molecule)",
    "yearTag": "NEET 2020",
    "format": "MCQ",
    "difficulty": "Tough",
    "prompt": "The average translational kinetic energy of a molecule of any ideal gas at absolute temperature T is given by: (k_B = Boltzmann constant)",
    "options": [
      "(3/2) k_B T",
      "(1/2) k_B T",
      "(5/2) k_B T",
      "3 k_B T"
    ],
    "correctIndex": 0,
    "solutionSteps": [
      "Molecules of any gas possess 3 translational degrees of freedom.",
      "By the law of equipartition of energy, each degree of freedom contributes (1/2) k_B T of energy.",
      "Average translational kinetic energy = 3 * (1/2) k_B T = (3/2) k_B T."
    ],
    "hinglishMentorNote": "Translational kinetic energy hamesha (3/2) k_B T hoti hai, chahe mono, di ya polyatomic gas ho. Isliye Option (A) bilkul sahi answer hai.",
    "shortcutTrick": "Translational KE per molecule = (3/2) k_B T."
  },
  {
    "id": "rp-neet05-q019",
    "track": "NEET",
    "subject": "Physics",
    "chapterId": "neet-set05-19",
    "chapterName": "Thermodynamics - Cyclic Process Net Heat",
    "ncertRef": "NCERT 2026-27 (Thermodynamics - Cyclic Process Net Heat)",
    "yearTag": "NEET 2021",
    "format": "MCQ",
    "difficulty": "Easy",
    "prompt": "An ideal gas undergoes a cyclic thermodynamic process in which the net work done by the gas is +75 J. The net heat absorbed by the gas in this complete cycle is:",
    "options": [
      "+75 J",
      "Zero",
      "-75 J",
      "+150 J"
    ],
    "correctIndex": 0,
    "solutionSteps": [
      "In any cyclic process, the initial and final states are identical, so change in internal energy Delta U = 0.",
      "By first law of thermodynamics: Q = Delta U + W = 0 + (+75 J) = +75 J."
    ],
    "hinglishMentorNote": "Cyclic process me Delta U = 0 hota hai, isliye Net Heat Q = Net Work W = +75 J. Isliye Option (A) bilkul sahi answer hai.",
    "shortcutTrick": "Cyclic process: Q_net = W_net = 75 J."
  },
  {
    "id": "rp-neet05-q020",
    "track": "NEET",
    "subject": "Physics",
    "chapterId": "neet-set05-20",
    "chapterName": "Thermodynamics - Isobaric Work Formula",
    "ncertRef": "NCERT 2026-27 (Thermodynamics - Isobaric Work Formula)",
    "yearTag": "NEET 2022",
    "format": "MCQ",
    "difficulty": "Moderate",
    "prompt": "When n moles of an ideal gas are heated at constant pressure P such that its temperature increases by Delta T, the work done by the gas is:",
    "options": [
      "n R Delta T",
      "n C_v Delta T",
      "Zero",
      "n R Delta T / (gamma - 1)"
    ],
    "correctIndex": 0,
    "solutionSteps": [
      "At constant pressure P, work done W = P * Delta V.",
      "From ideal gas equation: P V = n R T => P * Delta V = n R * Delta T.",
      "Hence, work done W = n R Delta T."
    ],
    "hinglishMentorNote": "Isobaric expansion me W = P Delta V = n R Delta T hota hai. Isliye Option (A) bilkul sahi answer hai.",
    "shortcutTrick": "Isobaric work = n R Delta T."
  },
  {
    "id": "rp-neet05-q021",
    "track": "NEET",
    "subject": "Physics",
    "chapterId": "neet-set05-21",
    "chapterName": "Oscillations - Springs in Series",
    "ncertRef": "NCERT 2026-27 (Oscillations - Springs in Series)",
    "yearTag": "NEET 2020",
    "format": "MCQ",
    "difficulty": "Tough",
    "prompt": "Two identical light springs each of force constant k are connected in series. The effective spring constant of the combination is:",
    "options": [
      "k / 2",
      "2 k",
      "4 k",
      "k / 4"
    ],
    "correctIndex": 0,
    "solutionSteps": [
      "For springs connected in series, equivalent compliance adds: 1 / k_eq = 1 / k1 + 1 / k2.",
      "1 / k_eq = 1 / k + 1 / k = 2 / k => k_eq = k / 2. (In parallel, k_eq = k + k = 2 k)."
    ],
    "hinglishMentorNote": "Springs series me resistors ke parallel jaisa behave karte hain: k_eq = k / 2. Isliye Option (A) bilkul sahi answer hai.",
    "shortcutTrick": "Springs in series = k / 2."
  },
  {
    "id": "rp-neet05-q022",
    "track": "NEET",
    "subject": "Physics",
    "chapterId": "neet-set05-22",
    "chapterName": "Waves - Laplace Speed of Sound in Gas",
    "ncertRef": "NCERT 2026-27 (Waves - Laplace Speed of Sound in Gas)",
    "yearTag": "NEET 2021",
    "format": "MCQ",
    "difficulty": "Easy",
    "prompt": "Laplace correction to Newton formula for the speed of sound (v) in an ideal gas of molar mass M at absolute temperature T is based on the assumption that sound propagation is an:",
    "options": [
      "Adiabatic process, giving v = sqrt(gamma * R * T / M)",
      "Isothermal process, giving v = sqrt(R * T / M)",
      "Isobaric process",
      "Isochoric process"
    ],
    "correctIndex": 0,
    "solutionSteps": [
      "Laplace pointed out that sound compressions and rarefactions occur so rapidly that there is no time for heat exchange (adiabatic process).",
      "Using adiabatic bulk modulus B_ad = gamma P, speed v = sqrt(gamma P / rho) = sqrt(gamma R T / M)."
    ],
    "hinglishMentorNote": "Laplace correction ke hisaab se sound propagation Adiabatic process hai: v = sqrt(gamma R T / M). Isliye Option (A) bilkul sahi answer hai.",
    "shortcutTrick": "Speed of sound = sqrt(gamma R T / M) (Adiabatic)."
  },
  {
    "id": "rp-neet05-q023",
    "track": "NEET",
    "subject": "Physics",
    "chapterId": "neet-set05-23",
    "chapterName": "Waves - Beat Frequency Waxing",
    "ncertRef": "NCERT 2026-27 (Waves - Beat Frequency Waxing)",
    "yearTag": "NEET 2023",
    "format": "MCQ",
    "difficulty": "Moderate",
    "prompt": "Two tuning forks A and B produce 4 beats per second. When the prongs of fork A are loaded with a little wax, the beat frequency decreases to 2 beats per second. If the frequency of fork B is 256 Hz, the original frequency of fork A was:",
    "options": [
      "260 Hz",
      "252 Hz",
      "258 Hz",
      "254 Hz"
    ],
    "correctIndex": 0,
    "solutionSteps": [
      "Initial beat frequency = |f_A - f_B| = 4 Hz => f_A could be 256 + 4 = 260 Hz or 256 - 4 = 252 Hz.",
      "Waxing decreases the frequency of fork A (f_A decreases).",
      "If f_A = 260 Hz, decreasing f_A brings it closer to 256 Hz, reducing beat frequency from 4 to 2 Hz (matches).",
      "If f_A were 252 Hz, decreasing it would increase beat frequency (from 4 to 5, 6...). Hence original f_A = 260 Hz."
    ],
    "hinglishMentorNote": "Wax lagane se frequency kam hoti hai. Beat frequency ghat rahi hai toh f_A pehle zyada thi (260 Hz). Isliye Option (A) bilkul sahi answer hai.",
    "shortcutTrick": "Waxing reduces frequency; beats decrease => f_A = 256 + 4 = 260 Hz."
  },
  {
    "id": "rp-neet05-q024",
    "track": "NEET",
    "subject": "Physics",
    "chapterId": "neet-set05-24",
    "chapterName": "Electrostatics - Work on Equipotential Surface",
    "ncertRef": "NCERT 2026-27 (Electrostatics - Work on Equipotential Surface)",
    "yearTag": "NEET 2020",
    "format": "MCQ",
    "difficulty": "Tough",
    "prompt": "The work done in moving a test charge q0 from point A to point B on the same equipotential surface separated by distance d is:",
    "options": [
      "Zero",
      "q0 * E * d",
      "q0 / d",
      "E * d"
    ],
    "correctIndex": 0,
    "solutionSteps": [
      "By definition of an equipotential surface, potential is identical at all points: V_A = V_B.",
      "Potential difference Delta V = V_B - V_A = 0.",
      "Work done W = q0 * Delta V = q0 * 0 = 0."
    ],
    "hinglishMentorNote": "Equipotential surface par potential difference zero hota hai, isliye work done hamesha ZERO hota hai. Isliye Option (A) bilkul sahi answer hai.",
    "shortcutTrick": "Equipotential surface work = ZERO."
  },
  {
    "id": "rp-neet05-q025",
    "track": "NEET",
    "subject": "Physics",
    "chapterId": "neet-set05-25",
    "chapterName": "Electrostatics - Ring Electric Field Peak",
    "ncertRef": "NCERT 2026-27 (Electrostatics - Ring Electric Field Peak)",
    "yearTag": "NEET 2022",
    "format": "MCQ",
    "difficulty": "Easy",
    "prompt": "A circular ring of radius R carries a uniformly distributed charge Q. The electric field along the axial line of the ring has its maximum magnitude at a distance x equal to:",
    "options": [
      "R / sqrt(2)",
      "R / 2",
      "R * sqrt(2)",
      "R"
    ],
    "correctIndex": 0,
    "solutionSteps": [
      "Axial electric field E = (1 / 4 pi eps_0) * (Q x) / (R^2 + x^2)^(3/2).",
      "Differentiating dE/dx = 0 gives (R^2 + x^2)^(3/2) - x * (3/2)(R^2 + x^2)^(1/2) * (2x) = 0.",
      "R^2 + x^2 - 3 x^2 = 0 => 2 x^2 = R^2 => x = R / sqrt(2)."
    ],
    "hinglishMentorNote": "Uniformly charged ring ka axial field x = R / sqrt(2) par maximum hota hai. Isliye Option (A) bilkul sahi answer hai.",
    "shortcutTrick": "Max field of ring at x = R / sqrt(2)."
  },
  {
    "id": "rp-neet05-q026",
    "track": "NEET",
    "subject": "Physics",
    "chapterId": "neet-set05-26",
    "chapterName": "Capacitance - Disconnected Dielectric Insertion",
    "ncertRef": "NCERT 2026-27 (Capacitance - Disconnected Dielectric Insertion)",
    "yearTag": "NEET 2021",
    "format": "MCQ",
    "difficulty": "Moderate",
    "prompt": "A parallel plate capacitor is charged by a DC battery and then disconnected from the battery. If a dielectric slab of dielectric constant K (K > 1) is inserted between the plates, the capacitance C and stored energy U respectively:",
    "options": [
      "C increases by K times, U decreases to U / K",
      "C increases by K times, U increases by K times",
      "C decreases to C / K, U decreases to U / K",
      "C remains unchanged, U decreases"
    ],
    "correctIndex": 0,
    "solutionSteps": [
      "Since battery is disconnected, the charge Q on the plates remains CONSTANT.",
      "New capacitance C_new = K * C (increases K times).",
      "Stored electrostatic energy U = Q^2 / (2 C) => U_new = Q^2 / (2 K C) = U / K (decreases to 1/K)."
    ],
    "hinglishMentorNote": "Battery disconnected => Charge Q constant. Capacitance K guna badhegi, stored energy K guna ghategi. Isliye Option (A) bilkul sahi answer hai.",
    "shortcutTrick": "Disconnected: C -> K*C, U -> U / K."
  },
  {
    "id": "rp-neet05-q027",
    "track": "NEET",
    "subject": "Physics",
    "chapterId": "neet-set05-27",
    "chapterName": "Current Electricity - Temperature Coefficient Resistance",
    "ncertRef": "NCERT 2026-27 (Current Electricity - Temperature Coefficient Resistance)",
    "yearTag": "NEET 2023",
    "format": "MCQ",
    "difficulty": "Tough",
    "prompt": "The resistance of a platinum wire is 2.0 ohm at 0 deg C and 2.5 ohm at 100 deg C. The temperature coefficient of resistance (alpha) of platinum is:",
    "options": [
      "0.0025 deg C^-1",
      "0.0050 deg C^-1",
      "0.025 deg C^-1",
      "0.0010 deg C^-1"
    ],
    "correctIndex": 0,
    "solutionSteps": [
      "Formula: R_T = R_0 * (1 + alpha * Delta T) => Delta R = R_0 * alpha * Delta T.",
      "alpha = (R_100 - R_0) / (R_0 * Delta T) = (2.5 - 2.0) / (2.0 * 100) = 0.5 / 200 = 0.0025 deg C^-1."
    ],
    "hinglishMentorNote": "alpha = Delta R / (R0 * Delta T) = 0.5 / (2 * 100) = 0.0025 deg C^-1. Isliye Option (A) bilkul sahi answer hai.",
    "shortcutTrick": "alpha = 0.5 / 200 = 0.0025 / deg C."
  },
  {
    "id": "rp-neet05-q028",
    "track": "NEET",
    "subject": "Physics",
    "chapterId": "neet-set05-28",
    "chapterName": "Current Electricity - Kirchhoff Junction Rule Conservation",
    "ncertRef": "NCERT 2026-27 (Current Electricity - Kirchhoff Junction Rule Conservation)",
    "yearTag": "NEET 2020",
    "format": "MCQ",
    "difficulty": "Easy",
    "prompt": "Kirchhoff first law (junction rule, sum I = 0) and Kirchhoff second law (loop rule, sum Delta V = 0) are based respectively on the conservation of:",
    "options": [
      "Electric charge and Energy",
      "Energy and Electric charge",
      "Electric charge and Momentum",
      "Momentum and Energy"
    ],
    "correctIndex": 0,
    "solutionSteps": [
      "Junction rule states that no charge can accumulate at a node, reflecting conservation of electric charge.",
      "Loop rule states that net potential difference around any closed loop is zero, reflecting conservation of energy."
    ],
    "hinglishMentorNote": "Junction rule = Charge conservation; Loop rule = Energy conservation. Isliye Option (A) bilkul sahi answer hai.",
    "shortcutTrick": "Kirchhoff 1st = Charge; 2nd = Energy."
  },
  {
    "id": "rp-neet05-q029",
    "track": "NEET",
    "subject": "Physics",
    "chapterId": "neet-set05-29",
    "chapterName": "Moving Charges - Solid Wire Internal Field",
    "ncertRef": "NCERT 2026-27 (Moving Charges - Solid Wire Internal Field)",
    "yearTag": "NEET 2022",
    "format": "MCQ",
    "difficulty": "Moderate",
    "prompt": "A long, straight solid cylindrical wire of radius R carries a steady current I uniformly distributed across its cross section. The magnetic field B at a distance r inside the wire (r < R) is:",
    "options": [
      "Directly proportional to r (B proportional to r)",
      "Inversely proportional to r",
      "Inversely proportional to r^2",
      "Zero everywhere"
    ],
    "correctIndex": 0,
    "solutionSteps": [
      "Using Ampere circuital law with a circular loop of radius r < R: B * (2 pi r) = mu_0 * I_enclosed.",
      "I_enclosed = I * (pi r^2) / (pi R^2) = I * (r^2 / R^2).",
      "B * (2 pi r) = mu_0 I r^2 / R^2 => B = (mu_0 I r) / (2 pi R^2) => B proportional to r."
    ],
    "hinglishMentorNote": "Solid current carrying wire ke andar magnetic field center se surface tak linearly badhta hai (B proportional to r). Isliye Option (A) bilkul sahi answer hai.",
    "shortcutTrick": "Inside solid wire: B proportional to r."
  },
  {
    "id": "rp-neet05-q030",
    "track": "NEET",
    "subject": "Physics",
    "chapterId": "neet-set05-30",
    "chapterName": "Magnetism - Angle of Dip at Equator and Pole",
    "ncertRef": "NCERT 2026-27 (Magnetism - Angle of Dip at Equator and Pole)",
    "yearTag": "NEET 2021",
    "format": "MCQ",
    "difficulty": "Tough",
    "prompt": "The value of the angle of dip (magnetic inclination delta) at the Earth magnetic equator and magnetic poles are respectively:",
    "options": [
      "0 deg and 90 deg",
      "90 deg and 0 deg",
      "45 deg and 45 deg",
      "0 deg and 180 deg"
    ],
    "correctIndex": 0,
    "solutionSteps": [
      "At the magnetic equator, magnetic field lines are completely horizontal (vertical component B_V = 0), so tan(delta) = B_V / B_H = 0 => delta = 0 deg.",
      "At magnetic poles, field lines enter vertically (horizontal component B_H = 0), so delta = 90 deg."
    ],
    "hinglishMentorNote": "Equator par dip angle 0 deg hota hai aur Poles par 90 deg hota hai. Isliye Option (A) bilkul sahi answer hai.",
    "shortcutTrick": "Dip: Equator = 0 deg, Poles = 90 deg."
  },
  {
    "id": "rp-neet05-q031",
    "track": "NEET",
    "subject": "Physics",
    "chapterId": "neet-set05-31",
    "chapterName": "EMI - Concentric Coils Mutual Inductance",
    "ncertRef": "NCERT 2026-27 (EMI - Concentric Coils Mutual Inductance)",
    "yearTag": "NEET 2023",
    "format": "MCQ",
    "difficulty": "Easy",
    "prompt": "Two concentric coplanar circular loops of radii r1 and r2 (with r1 << r2) are placed coaxially. The mutual inductance M between them is proportional to:",
    "options": [
      "r1^2 / r2",
      "r1 / r2",
      "r2^2 / r1",
      "r1^2 * r2"
    ],
    "correctIndex": 0,
    "solutionSteps": [
      "Magnetic field at centre of outer loop (radius r2): B2 = mu_0 I2 / (2 r2).",
      "Since r1 << r2, field B2 is approximately uniform over inner loop.",
      "Magnetic flux through inner loop: Phi_1 = B2 * (pi r1^2) = (mu_0 pi r1^2 / (2 r2)) * I2.",
      "Mutual inductance M = Phi_1 / I2 = (mu_0 pi r1^2) / (2 r2) => M proportional to r1^2 / r2."
    ],
    "hinglishMentorNote": "M proportional to r_small^2 / r_large. Isliye Option (A) bilkul sahi answer hai.",
    "shortcutTrick": "Mutual inductance = r1^2 / r2."
  },
  {
    "id": "rp-neet05-q032",
    "track": "NEET",
    "subject": "Physics",
    "chapterId": "neet-set05-32",
    "chapterName": "Alternating Current - Pure Inductor Power Factor",
    "ncertRef": "NCERT 2026-27 (Alternating Current - Pure Inductor Power Factor)",
    "yearTag": "NEET 2020",
    "format": "MCQ",
    "difficulty": "Moderate",
    "prompt": "In an AC circuit containing only a pure inductor of inductance L, the phase difference between applied voltage and current and the power factor are respectively:",
    "options": [
      "Voltage leads current by pi / 2, Power factor = 0",
      "Current leads voltage by pi / 2, Power factor = 1",
      "In phase, Power factor = 1",
      "Voltage leads current by pi, Power factor = 0"
    ],
    "correctIndex": 0,
    "solutionSteps": [
      "In a pure inductor, voltage leads current by a phase angle phi = pi / 2 (90 deg).",
      "Power factor = cos(phi) = cos(90 deg) = 0.",
      "Average power consumed over a complete cycle P_avg = V_rms * I_rms * cos(90 deg) = 0 (wattless current)."
    ],
    "hinglishMentorNote": "Pure inductor me voltage 90 deg aage hota hai, power factor cos(90) = 0 hota hai. Isliye Option (A) bilkul sahi answer hai.",
    "shortcutTrick": "Pure inductor: phi = pi/2, Power factor = 0."
  },
  {
    "id": "rp-neet05-q033",
    "track": "NEET",
    "subject": "Physics",
    "chapterId": "neet-set05-33",
    "chapterName": "EM Waves - Electric and Magnetic Energy Density",
    "ncertRef": "NCERT 2026-27 (EM Waves - Electric and Magnetic Energy Density)",
    "yearTag": "NEET 2021",
    "format": "MCQ",
    "difficulty": "Tough",
    "prompt": "In an electromagnetic wave propagating through vacuum, the average energy density of the electric field (u_E) and that of the magnetic field (u_B) satisfy:",
    "options": [
      "u_E = u_B (equal distribution)",
      "u_E = 2 u_B",
      "u_B = 2 u_E",
      "u_E >> u_B"
    ],
    "correctIndex": 0,
    "solutionSteps": [
      "Electric energy density u_E = (1/4) eps_0 E0^2.",
      "Magnetic energy density u_B = B0^2 / (4 mu_0).",
      "Since E0 = c B0 and c = 1 / sqrt(mu_0 eps_0), substituting gives u_E = u_B.",
      "The energy of an electromagnetic wave is divided equally between electric and magnetic fields."
    ],
    "hinglishMentorNote": "EM wave me total energy electric aur magnetic field me barabar-barabar (50%-50%) banti hoti hai. Isliye Option (A) bilkul sahi answer hai.",
    "shortcutTrick": "u_E = u_B (1 : 1)."
  },
  {
    "id": "rp-neet05-q034",
    "track": "NEET",
    "subject": "Physics",
    "chapterId": "neet-set05-34",
    "chapterName": "Ray Optics - Critical Angle Formula",
    "ncertRef": "NCERT 2026-27 (Ray Optics - Critical Angle Formula)",
    "yearTag": "NEET 2022",
    "format": "MCQ",
    "difficulty": "Easy",
    "prompt": "A light ray passes from a denser medium into air. If the critical angle for total internal reflection is 30 deg, the speed of light in this medium is: (c = 3 * 10^8 m/s)",
    "options": [
      "1.5 * 10^8 m/s",
      "2.0 * 10^8 m/s",
      "0.75 * 10^8 m/s",
      "3.0 * 10^8 m/s"
    ],
    "correctIndex": 0,
    "solutionSteps": [
      "Refractive index of medium: mu = 1 / sin(i_c) = 1 / sin(30 deg) = 1 / 0.5 = 2.0.",
      "Speed of light in medium v = c / mu = (3 * 10^8 m/s) / 2.0 = 1.5 * 10^8 m/s."
    ],
    "hinglishMentorNote": "Critical angle 30 deg hai toh mu = 1/sin(30) = 2. Speed v = c / 2 = 1.5 * 10^8 m/s. Isliye Option (A) bilkul sahi answer hai.",
    "shortcutTrick": "v = c * sin(30) = 3e8 * 0.5 = 1.5 * 10^8 m/s."
  },
  {
    "id": "rp-neet05-q035",
    "track": "NEET",
    "subject": "Physics",
    "chapterId": "neet-set05-35",
    "chapterName": "Wave Optics - Malus Law Intensity",
    "ncertRef": "NCERT 2026-27 (Wave Optics - Malus Law Intensity)",
    "yearTag": "NEET 2020",
    "format": "MCQ",
    "difficulty": "Moderate",
    "prompt": "Unpolarized light of intensity I0 passes through a polarizer P1 and then through an analyzer P2. If the pass axis of P2 is inclined at 60 deg to that of P1, the transmitted intensity is:",
    "options": [
      "I0 / 8",
      "I0 / 4",
      "I0 / 2",
      "3 I0 / 8"
    ],
    "correctIndex": 0,
    "solutionSteps": [
      "After passing through first polarizer P1, unpolarized light becomes plane-polarized with intensity I1 = I0 / 2.",
      "By Malus law, after passing through analyzer P2: I2 = I1 * cos^2(theta) = (I0 / 2) * cos^2(60 deg).",
      "cos(60 deg) = 1/2 => cos^2(60 deg) = 1/4.",
      "Transmitted intensity I2 = (I0 / 2) * (1 / 4) = I0 / 8."
    ],
    "hinglishMentorNote": "Unpolarized light pehle polarizer se I0/2 hoti hai, phir Malus law se cos^2(60) = 1/4 lagakar I0/8 banti hai. Isliye Option (A) bilkul sahi answer hai.",
    "shortcutTrick": "I = (I0 / 2) * (1/2)^2 = I0 / 8."
  },
  {
    "id": "rp-neet05-q036",
    "track": "NEET",
    "subject": "Physics",
    "chapterId": "neet-set05-36",
    "chapterName": "Kinematics - Reaction Time Stoppage",
    "ncertRef": "NCERT 2026-27 (Kinematics - Reaction Time Stoppage)",
    "yearTag": "NEET 2021",
    "format": "MCQ",
    "difficulty": "Tough",
    "prompt": "A driver traveling at 20 m/s observes an obstacle on the road. If his reaction time is 0.2 s and maximum braking deceleration is 5 m/s^2, the total distance traveled before coming to rest is:",
    "options": [
      "44 m",
      "40 m",
      "24 m",
      "50 m"
    ],
    "correctIndex": 0,
    "solutionSteps": [
      "Thinking distance during reaction time: d1 = v * t_react = 20 * 0.2 = 4 m.",
      "Braking distance: d2 = v^2 / (2 a) = (20)^2 / (2 * 5) = 400 / 10 = 40 m.",
      "Total stopping distance = d1 + d2 = 4 m + 40 m = 44 m."
    ],
    "hinglishMentorNote": "Reaction distance (4 m) + Braking distance (40 m) = Total 44 m. Isliye Option (A) bilkul sahi answer hai.",
    "shortcutTrick": "Total = 20*0.2 + 20^2/(2*5) = 4 + 40 = 44 m."
  },
  {
    "id": "rp-neet05-q037",
    "track": "NEET",
    "subject": "Physics",
    "chapterId": "neet-set05-37",
    "chapterName": "Laws of Motion - Atwood Machine Acceleration",
    "ncertRef": "NCERT 2026-27 (Laws of Motion - Atwood Machine Acceleration)",
    "yearTag": "NEET 2022",
    "format": "MCQ",
    "difficulty": "Easy",
    "prompt": "Two blocks of masses 3 kg and 5 kg are connected by a light inextensible string passing over a frictionless pulley. The acceleration of the system is: (g = 10 m/s^2)",
    "options": [
      "2.5 m/s^2",
      "5.0 m/s^2",
      "1.25 m/s^2",
      "3.3 m/s^2"
    ],
    "correctIndex": 0,
    "solutionSteps": [
      "Atwood machine formula: a = ((m2 - m1) / (m2 + m1)) * g.",
      "a = ((5 - 3) / (5 + 3)) * 10 = (2 / 8) * 10 = 20 / 8 = 2.5 m/s^2."
    ],
    "hinglishMentorNote": "Atwood machine me a = (m2 - m1) g / (m1 + m2) = 2 * 10 / 8 = 2.5 m/s^2. Isliye Option (A) bilkul sahi answer hai.",
    "shortcutTrick": "a = 2 * 10 / 8 = 2.5 m/s^2."
  },
  {
    "id": "rp-neet05-q038",
    "track": "NEET",
    "subject": "Physics",
    "chapterId": "neet-set05-38",
    "chapterName": "Rotational Motion - Solid Sphere Tangent MOI",
    "ncertRef": "NCERT 2026-27 (Rotational Motion - Solid Sphere Tangent MOI)",
    "yearTag": "NEET 2020",
    "format": "MCQ",
    "difficulty": "Moderate",
    "prompt": "The moment of inertia of a uniform solid sphere of mass M and radius R about a tangent to its surface is:",
    "options": [
      "(7 / 5) M R^2",
      "(2 / 5) M R^2",
      "(5 / 3) M R^2",
      "(3 / 2) M R^2"
    ],
    "correctIndex": 0,
    "solutionSteps": [
      "By parallel axis theorem: I_tangent = I_cm + M d^2.",
      "For solid sphere, I_cm = (2/5) M R^2 and d = R.",
      "I_tangent = (2/5) M R^2 + M R^2 = (7/5) M R^2."
    ],
    "hinglishMentorNote": "Solid sphere ka tangent ke about MOI (2/5 + 1) = 7/5 M R^2 hota hai. Isliye Option (A) bilkul sahi answer hai.",
    "shortcutTrick": "I_tangent = (7/5) M R^2."
  },
  {
    "id": "rp-neet05-q039",
    "track": "NEET",
    "subject": "Physics",
    "chapterId": "neet-set05-39",
    "chapterName": "Gravitation - Geostationary Orbit Height",
    "ncertRef": "NCERT 2026-27 (Gravitation - Geostationary Orbit Height)",
    "yearTag": "NEET 2021",
    "format": "MCQ",
    "difficulty": "Tough",
    "prompt": "A geostationary communication satellite has an orbital period of 24 hours. Its height above the Earth surface is approximately:",
    "options": [
      "36,000 km",
      "6,400 km",
      "12,000 km",
      "42,000 km"
    ],
    "correctIndex": 0,
    "solutionSteps": [
      "Orbital radius from Earth center: r = [G M T^2 / (4 pi^2)]^(1/3) ~= 42,400 km.",
      "Height above surface h = r - R_earth = 42,400 km - 6,400 km ~= 36,000 km."
    ],
    "hinglishMentorNote": "Geostationary satellite surface se lagbhag 36,000 km unchayi par hoti hai (center se 42,000 km). Isliye Option (A) bilkul sahi answer hai.",
    "shortcutTrick": "Height = 36,000 km."
  },
  {
    "id": "rp-neet05-q040",
    "track": "NEET",
    "subject": "Physics",
    "chapterId": "neet-set05-40",
    "chapterName": "Solids - Bulk Modulus Definition",
    "ncertRef": "NCERT 2026-27 (Solids - Bulk Modulus Definition)",
    "yearTag": "NEET 2022",
    "format": "MCQ",
    "difficulty": "Easy",
    "prompt": "When a spherical solid ball of volume V is subjected to an increase in uniform external pressure Delta P, its volume decreases by Delta V. The bulk modulus (B) of the material is:",
    "options": [
      "-V * (Delta P / Delta V)",
      "-(Delta P) / (V * Delta V)",
      "-V * (Delta V / Delta P)",
      "-(Delta V) / (V * Delta P)"
    ],
    "correctIndex": 0,
    "solutionSteps": [
      "Volume stress = Delta P; Volume strain = -Delta V / V (negative sign denotes volume decrease).",
      "Bulk modulus B = Volume stress / Volume strain = Delta P / (-Delta V / V) = -V * (Delta P / Delta V)."
    ],
    "hinglishMentorNote": "Bulk modulus B = -V (Delta P / Delta V). Stress / Volume strain. Isliye Option (A) bilkul sahi answer hai.",
    "shortcutTrick": "B = -V * (Delta P / Delta V)."
  },
  {
    "id": "rp-neet05-q041",
    "track": "NEET",
    "subject": "Physics",
    "chapterId": "neet-set05-41",
    "chapterName": "Fluids - Pressure Head in Bernoulli",
    "ncertRef": "NCERT 2026-27 (Fluids - Pressure Head in Bernoulli)",
    "yearTag": "NEET 2023",
    "format": "MCQ",
    "difficulty": "Moderate",
    "prompt": "In Bernoulli equation expressed as P / (rho * g) + v^2 / (2 g) + h = constant, the term P / (rho * g) has the dimensions of length and represents:",
    "options": [
      "Pressure head",
      "Velocity head",
      "Elevation (potential) head",
      "Total head"
    ],
    "correctIndex": 0,
    "solutionSteps": [
      "Dividing Bernoulli equation by rho * g expresses all terms in meters (length).",
      "P / (rho g) = Pressure head.",
      "v^2 / (2 g) = Velocity head.",
      "h = Elevation or gravity head."
    ],
    "hinglishMentorNote": "P / (rho g) Pressure head represent karta hai aur iski unit meters hoti hai. Isliye Option (A) bilkul sahi answer hai.",
    "shortcutTrick": "P / (rho g) = Pressure head."
  },
  {
    "id": "rp-neet05-q042",
    "track": "NEET",
    "subject": "Physics",
    "chapterId": "neet-set05-42",
    "chapterName": "Kinetic Theory - RMS Speed H2 vs O2",
    "ncertRef": "NCERT 2026-27 (Kinetic Theory - RMS Speed H2 vs O2)",
    "yearTag": "NEET 2020",
    "format": "MCQ",
    "difficulty": "Tough",
    "prompt": "At the same absolute temperature T, the ratio of root mean square speed of hydrogen molecules (v_rms, H2, M=2) to that of oxygen molecules (v_rms, O2, M=32) is:",
    "options": [
      "4 : 1",
      "1 : 4",
      "16 : 1",
      "1 : 16"
    ],
    "correctIndex": 0,
    "solutionSteps": [
      "RMS speed formula: v_rms = sqrt(3 R T / M).",
      "At same temperature T: v_rms is inversely proportional to sqrt(M).",
      "v_H2 / v_O2 = sqrt(M_O2 / M_H2) = sqrt(32 / 2) = sqrt(16) = 4 / 1 = 4 : 1."
    ],
    "hinglishMentorNote": "Hydrogen oxygen se 16 guna halki hai, isliye iski rms speed sqrt(16) = 4 guna tezi se chalti hai. Isliye Option (A) bilkul sahi answer hai.",
    "shortcutTrick": "v_H2 / v_O2 = sqrt(32 / 2) = 4 : 1."
  },
  {
    "id": "rp-neet05-q043",
    "track": "NEET",
    "subject": "Physics",
    "chapterId": "neet-set05-43",
    "chapterName": "Thermodynamics - Adiabatic Work Formula",
    "ncertRef": "NCERT 2026-27 (Thermodynamics - Adiabatic Work Formula)",
    "yearTag": "NEET 2021",
    "format": "MCQ",
    "difficulty": "Easy",
    "prompt": "The work done during an adiabatic expansion of n moles of an ideal gas from initial temperature T1 to final temperature T2 is given by:",
    "options": [
      "[ n * R * (T1 - T2) ] / (gamma - 1)",
      "[ n * R * (T2 - T1) ] / (gamma - 1)",
      "n * R * (T1 - T2)",
      "n * C_p * (T1 - T2)"
    ],
    "correctIndex": 0,
    "solutionSteps": [
      "In adiabatic process, Q = 0 => W = -Delta U = -n C_v (T2 - T1) = n C_v (T1 - T2).",
      "Since C_v = R / (gamma - 1), work done W = [n R (T1 - T2)] / (gamma - 1)."
    ],
    "hinglishMentorNote": "Adiabatic work W = n R (T1 - T2) / (gamma - 1). Expanding gas cools down (T1 > T2). Isliye Option (A) bilkul sahi answer hai.",
    "shortcutTrick": "W_ad = n R (T1 - T2) / (gamma - 1)."
  },
  {
    "id": "rp-neet05-q044",
    "track": "NEET",
    "subject": "Physics",
    "chapterId": "neet-set05-44",
    "chapterName": "Oscillations - Total Energy SHM Proportionality",
    "ncertRef": "NCERT 2026-27 (Oscillations - Total Energy SHM Proportionality)",
    "yearTag": "NEET 2022",
    "format": "MCQ",
    "difficulty": "Moderate",
    "prompt": "The total mechanical energy of a particle of mass m executing simple harmonic motion with amplitude A and angular frequency omega is:",
    "options": [
      "Directly proportional to both A^2 and omega^2 (E = 1/2 m omega^2 A^2)",
      "Directly proportional to A and omega",
      "Inversely proportional to A^2",
      "Directly proportional to A^2 and inversely to omega"
    ],
    "correctIndex": 0,
    "solutionSteps": [
      "Total energy in SHM: E = KE + PE = (1/2) m omega^2 A^2.",
      "Total energy is directly proportional to mass m, square of frequency (omega^2), and square of amplitude (A^2)."
    ],
    "hinglishMentorNote": "SHM ki total energy amplitude ke square (A^2) aur frequency ke square (omega^2) ke proportional hoti hai. Isliye Option (A) bilkul sahi answer hai.",
    "shortcutTrick": "E = (1/2) m omega^2 A^2."
  },
  {
    "id": "rp-neet05-q045",
    "track": "NEET",
    "subject": "Physics",
    "chapterId": "neet-set05-45",
    "chapterName": "Current Electricity - Bulbs in Series Brightness",
    "ncertRef": "NCERT 2026-27 (Current Electricity - Bulbs in Series Brightness)",
    "yearTag": "NEET 2020",
    "format": "MCQ",
    "difficulty": "Tough",
    "prompt": "Two electric bulbs rated 40 W - 220 V and 60 W - 220 V are connected in series across a 220 V supply. Which bulb will glow brighter?",
    "options": [
      "The 40 W bulb",
      "The 60 W bulb",
      "Both will glow with equal brightness",
      "Neither bulb will glow"
    ],
    "correctIndex": 0,
    "solutionSteps": [
      "Resistance of bulb: R = V^2 / P => R_40 = 220^2 / 40 = 1210 ohm; R_60 = 220^2 / 60 = 806.7 ohm.",
      "In series, current I is the SAME through both bulbs.",
      "Power dissipated in series: P = I^2 * R.",
      "Since R_40 > R_60, the 40 W bulb dissipates more power and glows brighter."
    ],
    "hinglishMentorNote": "Series me current same hoti hai, isliye zyada resistance wala bulb (40 W) zyada tez chamakta hai. Isliye Option (A) bilkul sahi answer hai.",
    "shortcutTrick": "Series: Lower wattage bulb glows brighter (40 W)."
  },
  {
    "id": "rp-neet05-q046",
    "track": "NEET",
    "subject": "Physics",
    "chapterId": "neet-set05-46",
    "chapterName": "Magnetic Effects - Galvanometer Shunt Resistance",
    "ncertRef": "NCERT 2026-27 (Magnetic Effects - Galvanometer Shunt Resistance)",
    "yearTag": "NEET 2021",
    "format": "MCQ",
    "difficulty": "Easy",
    "prompt": "A galvanometer of coil resistance G gives full-scale deflection for current I_g. To convert it into an ammeter of range 0 to I (where I > I_g), the required shunt resistance S connected in parallel is:",
    "options": [
      "(I_g * G) / (I - I_g)",
      "((I - I_g) * G) / I_g",
      "(I * G) / I_g",
      "G / (I - I_g)"
    ],
    "correctIndex": 0,
    "solutionSteps": [
      "Galvanometer and shunt S are connected in parallel, so potential difference is identical: V_g = V_s.",
      "I_g * G = (I - I_g) * S.",
      "S = (I_g * G) / (I - I_g)."
    ],
    "hinglishMentorNote": "Ammeter banane ke liye galvanometer ke parallel me chota shunt S = Ig G / (I - Ig) lagate hain. Isliye Option (A) bilkul sahi answer hai.",
    "shortcutTrick": "S = (I_g * G) / (I - I_g)."
  },
  {
    "id": "rp-neet05-q047",
    "track": "NEET",
    "subject": "Physics",
    "chapterId": "neet-set05-47",
    "chapterName": "Alternating Current - Step-down Transformer Turns",
    "ncertRef": "NCERT 2026-27 (Alternating Current - Step-down Transformer Turns)",
    "yearTag": "NEET 2022",
    "format": "MCQ",
    "difficulty": "Moderate",
    "prompt": "An ideal step-down transformer transforms 2200 V to 220 V. If the primary winding has 2000 turns, the number of turns in the secondary winding is:",
    "options": [
      "200 turns",
      "20 turns",
      "20,000 turns",
      "100 turns"
    ],
    "correctIndex": 0,
    "solutionSteps": [
      "Transformer equation: V_s / V_p = N_s / N_p.",
      "N_s = N_p * (V_s / V_p) = 2000 * (220 / 2200) = 2000 * (1 / 10) = 200 turns."
    ],
    "hinglishMentorNote": "V_s / V_p = N_s / N_p. Voltage 1/10 hua toh secondary turns bhi 1/10 (200 turns) honge. Isliye Option (A) bilkul sahi answer hai.",
    "shortcutTrick": "N_s = 2000 / 10 = 200 turns."
  },
  {
    "id": "rp-neet05-q048",
    "track": "NEET",
    "subject": "Physics",
    "chapterId": "neet-set05-48",
    "chapterName": "Ray Optics - Compound Microscope Intermediate Image",
    "ncertRef": "NCERT 2026-27 (Ray Optics - Compound Microscope Intermediate Image)",
    "yearTag": "NEET 2023",
    "format": "MCQ",
    "difficulty": "Tough",
    "prompt": "In a compound microscope, the intermediate image formed by the objective lens before the eyepiece is:",
    "options": [
      "Real, inverted and magnified",
      "Virtual, erect and magnified",
      "Real, erect and diminished",
      "Virtual, inverted and diminished"
    ],
    "correctIndex": 0,
    "solutionSteps": [
      "The objective lens is a convex lens of short focal length.",
      "The object is placed just beyond its principal focus (f_0 < u < 2 f_0).",
      "The objective forms a real, inverted, and magnified intermediate image inside the focal length of the eyepiece."
    ],
    "hinglishMentorNote": "Microscope ka objective lens real, inverted aur magnified image banata hai. Isliye Option (A) bilkul sahi answer hai.",
    "shortcutTrick": "Objective image = Real, inverted, magnified."
  },
  {
    "id": "rp-neet05-q049",
    "track": "NEET",
    "subject": "Physics",
    "chapterId": "neet-set05-49",
    "chapterName": "Dual Nature - Threshold Wavelength Calculation",
    "ncertRef": "NCERT 2026-27 (Dual Nature - Threshold Wavelength Calculation)",
    "yearTag": "NEET 2020",
    "format": "MCQ",
    "difficulty": "Easy",
    "prompt": "The work function of a metal surface is 4.14 eV. The threshold wavelength (lambda_0) for photoelectric emission from this metal is: (h = 4.14 * 10^-15 eV s, c = 3 * 10^8 m/s)",
    "options": [
      "3000 Angstrom (300 nm)",
      "6000 Angstrom",
      "1500 Angstrom",
      "4140 Angstrom"
    ],
    "correctIndex": 0,
    "solutionSteps": [
      "Work function phi_0 = h * c / lambda_0 => lambda_0 = h * c / phi_0.",
      "lambda_0 = (4.14 * 10^-15 eV s * 3 * 10^8 m/s) / (4.14 eV) = 3 * 10^-7 m = 3000 Angstrom (300 nm)."
    ],
    "hinglishMentorNote": "lambda_0 = hc / phi = (4.14e-15 * 3e8) / 4.14 = 3 * 10^-7 m = 3000 A. Isliye Option (A) bilkul sahi answer hai.",
    "shortcutTrick": "lambda_0 = 3000 Angstrom."
  },
  {
    "id": "rp-neet05-q050",
    "track": "NEET",
    "subject": "Physics",
    "chapterId": "neet-set05-50",
    "chapterName": "Semiconductors - Reverse Bias Minority Drift",
    "ncertRef": "NCERT 2026-27 (Semiconductors - Reverse Bias Minority Drift)",
    "yearTag": "NEET 2021",
    "format": "MCQ",
    "difficulty": "Moderate",
    "prompt": "In a reverse-biased p-n junction diode, the tiny reverse saturation current (in microamperes) is caused by the electric field-driven drift of:",
    "options": [
      "Thermally generated minority charge carriers",
      "Majority electrons from n-side",
      "Majority holes from p-side",
      "Impurity donor ions"
    ],
    "correctIndex": 0,
    "solutionSteps": [
      "In reverse bias, majority carriers are pulled away from the junction.",
      "However, thermally generated minority carriers (electrons in p-side and holes in n-side) are swept across the depletion layer by the junction electric field.",
      "This creates a small, temperature-dependent reverse saturation current."
    ],
    "hinglishMentorNote": "Reverse bias me current thermally generated MINORITY carriers ke drift ki wajah se hoti hai. Isliye Option (A) bilkul sahi answer hai.",
    "shortcutTrick": "Reverse current = Minority carriers drift."
  },
  {
    "id": "rp-neet05-q051",
    "track": "NEET",
    "subject": "Chemistry",
    "chapterId": "neet-set05-51",
    "chapterName": "Some Basic Concepts - Mole Concept Molecules",
    "ncertRef": "NCERT 2026-27 (Some Basic Concepts - Mole Concept Molecules)",
    "yearTag": "NEET 2020",
    "format": "MCQ",
    "difficulty": "Tough",
    "prompt": "Which of the following contains the MAXIMUM number of molecules? (N_A = Avogadro number)",
    "options": [
      "1.8 g of H2O",
      "1.8 g of glucose (C6H12O6)",
      "1.8 g of oxygen gas (O2)",
      "1.8 g of carbon dioxide (CO2)"
    ],
    "correctIndex": 0,
    "solutionSteps": [
      "Number of molecules = (Mass / Molar mass) * N_A.",
      "H2O: 1.8 / 18 = 0.100 mol.",
      "Glucose: 1.8 / 180 = 0.010 mol.",
      "O2: 1.8 / 32 = 0.056 mol.",
      "CO2: 1.8 / 44 = 0.041 mol.",
      "H2O has lowest molar mass, hence maximum number of moles and molecules (0.1 N_A)."
    ],
    "hinglishMentorNote": "Same mass ke liye jiska molar mass sabse chota hoga, uske number of molecules sabse zyada honge (H2O = 18). Isliye Option (A) bilkul sahi answer hai.",
    "shortcutTrick": "Lowest molar mass = Max molecules (H2O)."
  },
  {
    "id": "rp-neet05-q052",
    "track": "NEET",
    "subject": "Chemistry",
    "chapterId": "neet-set05-52",
    "chapterName": "Atomic Structure - Bohr Energy Proportionality",
    "ncertRef": "NCERT 2026-27 (Atomic Structure - Bohr Energy Proportionality)",
    "yearTag": "NEET 2021",
    "format": "MCQ",
    "difficulty": "Easy",
    "prompt": "The total energy of an electron in the nth stationary orbit of a hydrogen-like atom with atomic number Z is proportional to:",
    "options": [
      "Z^2 / n^2",
      "Z / n",
      "n^2 / Z^2",
      "Z / n^2"
    ],
    "correctIndex": 0,
    "solutionSteps": [
      "Bohr formula for energy of hydrogen-like species: E_n = -13.6 * (Z^2 / n^2) eV.",
      "Energy is directly proportional to Z^2 and inversely proportional to n^2."
    ],
    "hinglishMentorNote": "Bohr energy formula: E proportional to Z^2 / n^2. Isliye Option (A) bilkul sahi answer hai.",
    "shortcutTrick": "E_n proportional to Z^2 / n^2."
  },
  {
    "id": "rp-neet05-q053",
    "track": "NEET",
    "subject": "Chemistry",
    "chapterId": "neet-set05-53",
    "chapterName": "Periodic Table - Second Ionization Enthalpy of Cr vs Mn",
    "ncertRef": "NCERT 2026-27 (Periodic Table - Second Ionization Enthalpy of Cr vs Mn)",
    "yearTag": "NEET 2022",
    "format": "MCQ",
    "difficulty": "Moderate",
    "prompt": "The second ionization enthalpy of Chromium (Cr, Z=24) is significantly HIGHER than that of Manganese (Mn, Z=25) because:",
    "options": [
      "Cr^+ has half-filled stable 3d^5 configuration, whereas Mn^+ has 3d^5 4s^1",
      "Cr has larger atomic size than Mn",
      "Mn has fully filled 3d subshell",
      "Cr has higher nuclear charge"
    ],
    "correctIndex": 0,
    "solutionSteps": [
      "Cr: [Ar] 3d^5 4s^1 => Cr^+: [Ar] 3d^5.",
      "Mn: [Ar] 3d^5 4s^2 => Mn^+: [Ar] 3d^5 4s^1.",
      "Removing a second electron from Cr^+ requires breaking the exceptionally stable half-filled 3d^5 subshell, whereas for Mn^+ it is easily removed from the 4s orbital."
    ],
    "hinglishMentorNote": "Cr+ me 3d5 (half-filled) stable configuration hoti hai, isliye iska second IE Mn se kaafi zyada hota hai. Isliye Option (A) bilkul sahi answer hai.",
    "shortcutTrick": "Cr+ = stable 3d5 => High 2nd IE."
  },
  {
    "id": "rp-neet05-q054",
    "track": "NEET",
    "subject": "Chemistry",
    "chapterId": "neet-set05-54",
    "chapterName": "Chemical Bonding - XeF2 Linear Geometry",
    "ncertRef": "NCERT 2026-27 (Chemical Bonding - XeF2 Linear Geometry)",
    "yearTag": "NEET 2021",
    "format": "MCQ",
    "difficulty": "Tough",
    "prompt": "For xenon difluoride (XeF2), the steric number, hybridization of the central Xe atom, and molecular shape are:",
    "options": [
      "sp3d, Linear (with 3 equatorial lone pairs)",
      "sp3, Bent",
      "sp3d2, Linear",
      "sp, Linear"
    ],
    "correctIndex": 0,
    "solutionSteps": [
      "Xenon has 8 valence electrons, forms 2 single bonds with F and has 3 lone pairs.",
      "Steric number = 2 bond pairs + 3 lone pairs = 5 => sp3d hybridization.",
      "The 3 lone pairs occupy equatorial positions at 120 deg to minimize repulsions, producing a linear F-Xe-F geometry (180 deg)."
    ],
    "hinglishMentorNote": "XeF2 me 2 bond pairs + 3 lone pairs = steric number 5 (sp3d). Shape Linear hota hai. Isliye Option (A) bilkul sahi answer hai.",
    "shortcutTrick": "XeF2 = sp3d, Linear geometry."
  },
  {
    "id": "rp-neet05-q055",
    "track": "NEET",
    "subject": "Chemistry",
    "chapterId": "neet-set05-55",
    "chapterName": "Chemical Bonding - Hydrogen Bonding Strength",
    "ncertRef": "NCERT 2026-27 (Chemical Bonding - Hydrogen Bonding Strength)",
    "yearTag": "NEET 2023",
    "format": "MCQ",
    "difficulty": "Easy",
    "prompt": "Which of the following compounds exhibits the STRONGEST intermolecular hydrogen bonding?",
    "options": [
      "Hydrogen fluoride (HF)",
      "Water (H2O)",
      "Ammonia (NH3)",
      "Hydrogen chloride (HCl)"
    ],
    "correctIndex": 0,
    "solutionSteps": [
      "Hydrogen bond strength increases with the electronegativity of the atom attached to hydrogen.",
      "Fluorine has the highest electronegativity (4.0), making H-F bond the most polar and its hydrogen bond the strongest individual H-bond.",
      "(Water forms more H-bonds per molecule, but individual H-bond strength is maximum in HF)."
    ],
    "hinglishMentorNote": "Single hydrogen bond ki strength sabse zyada HF me hoti hai kyunki Fluorine sabse zyada electronegative hai. Isliye Option (A) bilkul sahi answer hai.",
    "shortcutTrick": "Strongest H-bond = HF."
  },
  {
    "id": "rp-neet05-q056",
    "track": "NEET",
    "subject": "Chemistry",
    "chapterId": "neet-set05-56",
    "chapterName": "Thermodynamics - Enthalpy of Sublimation Relation",
    "ncertRef": "NCERT 2026-27 (Thermodynamics - Enthalpy of Sublimation Relation)",
    "yearTag": "NEET 2022",
    "format": "MCQ",
    "difficulty": "Moderate",
    "prompt": "The standard enthalpy of sublimation of a substance (Delta_sub H) is related to its standard enthalpy of fusion (Delta_fus H) and enthalpy of vaporization (Delta_vap H) by:",
    "options": [
      "Delta_sub H = Delta_fus H + Delta_vap H",
      "Delta_sub H = Delta_fus H - Delta_vap H",
      "Delta_sub H = Delta_vap H - Delta_fus H",
      "Delta_sub H = sqrt(Delta_fus H * Delta_vap H)"
    ],
    "correctIndex": 0,
    "solutionSteps": [
      "Sublimation is direct transition: Solid -> Gas.",
      "This can be considered a two-step path: Solid -> Liquid (Fusion) followed by Liquid -> Gas (Vaporization).",
      "Since enthalpy is a state function: Delta_sub H = Delta_fus H + Delta_vap H."
    ],
    "hinglishMentorNote": "Sublimation = Fusion + Vaporization. Delta_sub H = Delta_fus H + Delta_vap H. Isliye Option (A) bilkul sahi answer hai.",
    "shortcutTrick": "Delta_sub H = Delta_fus H + Delta_vap H."
  },
  {
    "id": "rp-neet05-q057",
    "track": "NEET",
    "subject": "Chemistry",
    "chapterId": "neet-set05-57",
    "chapterName": "Equilibrium - Le Chatelier Temperature in Endothermic",
    "ncertRef": "NCERT 2026-27 (Equilibrium - Le Chatelier Temperature in Endothermic)",
    "yearTag": "NEET 2022",
    "format": "MCQ",
    "difficulty": "Tough",
    "prompt": "For the endothermic dissociation: PCl5(g) <=> PCl3(g) + Cl2(g) (Delta H = +ve), increasing the temperature will:",
    "options": [
      "Shift equilibrium in the forward direction and increase K_c",
      "Shift equilibrium in backward direction and decrease K_c",
      "Have no effect on equilibrium composition",
      "Decrease the total pressure at equilibrium"
    ],
    "correctIndex": 0,
    "solutionSteps": [
      "By Le Chatelier principle, an increase in temperature shifts the equilibrium in the direction that absorbs heat (endothermic direction).",
      "Since the forward reaction is endothermic, increasing temperature favors the forward reaction, increasing both dissociation of PCl5 and the equilibrium constant K_c."
    ],
    "hinglishMentorNote": "Endothermic reaction me temperature badhane se forward shift hoti hai aur Kc badhta hai. Isliye Option (A) bilkul sahi answer hai.",
    "shortcutTrick": "Endothermic + High T => Forward shift & Kc increases."
  },
  {
    "id": "rp-neet05-q058",
    "track": "NEET",
    "subject": "Chemistry",
    "chapterId": "neet-set05-58",
    "chapterName": "Equilibrium - Common Ion Effect on Weak Acid",
    "ncertRef": "NCERT 2026-27 (Equilibrium - Common Ion Effect on Weak Acid)",
    "yearTag": "NEET 2020",
    "format": "MCQ",
    "difficulty": "Easy",
    "prompt": "When sodium acetate (CH3COONa) is added to an aqueous solution of acetic acid (CH3COOH), the degree of dissociation of acetic acid:",
    "options": [
      "Decreases due to common ion effect of CH3COO^-",
      "Increases due to salt hydrolysis",
      "Remains unchanged",
      "Becomes 100%"
    ],
    "correctIndex": 0,
    "solutionSteps": [
      "CH3COOH(aq) <=> CH3COO^-(aq) + H^+(aq).",
      "CH3COONa completely dissociates providing high concentration of acetate ions (CH3COO^-).",
      "By Le Chatelier principle, the high [CH3COO^-] pushes the dissociation equilibrium backwards, suppressing the ionization of acetic acid (common ion effect)."
    ],
    "hinglishMentorNote": "Common ion (CH3COO-) add karne se weak acid ka dissociation dab jata hai (suppress ho jata hai). Isliye Option (A) bilkul sahi answer hai.",
    "shortcutTrick": "Common ion effect = Decreases dissociation."
  },
  {
    "id": "rp-neet05-q059",
    "track": "NEET",
    "subject": "Chemistry",
    "chapterId": "neet-set05-59",
    "chapterName": "Redox Reactions - Oxidation State of Cr in CrO5",
    "ncertRef": "NCERT 2026-27 (Redox Reactions - Oxidation State of Cr in CrO5)",
    "yearTag": "NEET 2021",
    "format": "MCQ",
    "difficulty": "Moderate",
    "prompt": "Chromium pentoxide (CrO5, butterfly structure) possesses two peroxide linkages (-O-O-). The oxidation state of chromium in CrO5 is:",
    "options": [
      "+6",
      "+10",
      "+4",
      "+3"
    ],
    "correctIndex": 0,
    "solutionSteps": [
      "In CrO5 (butterfly structure), chromium is bonded to one oxo oxygen (=O, oxidation state -2) and four peroxo oxygens (-O-O-, oxidation state -1 each).",
      "Equation: x + (-2) + 4(-1) = 0 => x - 6 = 0 => x = +6."
    ],
    "hinglishMentorNote": "CrO5 me 4 peroxo oxygen (-1 each) aur 1 oxo oxygen (-2) hote hain, isliye Cr ka oxidation state +6 hai. Isliye Option (A) bilkul sahi answer hai.",
    "shortcutTrick": "Cr in CrO5 = +6 (butterfly structure)."
  },
  {
    "id": "rp-neet05-q060",
    "track": "NEET",
    "subject": "Chemistry",
    "chapterId": "neet-set05-60",
    "chapterName": "p-Block - Group 13 Inert Pair Effect",
    "ncertRef": "NCERT 2026-27 (p-Block - Group 13 Inert Pair Effect)",
    "yearTag": "NEET 2022",
    "format": "MCQ",
    "difficulty": "Tough",
    "prompt": "Due to the inert pair effect, the stability of the +1 oxidation state among Group 13 elements increases in the order:",
    "options": [
      "Al < Ga < In < Tl (Tl^+ is most stable)",
      "Tl < In < Ga < Al",
      "Al < In < Ga < Tl",
      "Ga < Al < Tl < In"
    ],
    "correctIndex": 0,
    "solutionSteps": [
      "Relativistic contraction and poor shielding by intervening d and f electrons causes outer 6s^2 electrons of Thallium (Tl) to remain inert and unshared.",
      "Hence, +1 oxidation state becomes increasingly stable down the group, with Tl^+ being much more stable than Tl^3+."
    ],
    "hinglishMentorNote": "Group 13 me down the group inert pair effect ki wajah se +1 state ki stability badhti hai (Tl+ sabse stable). Isliye Option (A) bilkul sahi answer hai.",
    "shortcutTrick": "Stability of +1: Al < Ga < In < Tl."
  },
  {
    "id": "rp-neet05-q061",
    "track": "NEET",
    "subject": "Chemistry",
    "chapterId": "neet-set05-61",
    "chapterName": "p-Block - Noble Gas Clathrate Hydrates",
    "ncertRef": "NCERT 2026-27 (p-Block - Noble Gas Clathrate Hydrates)",
    "yearTag": "NEET 2020",
    "format": "MCQ",
    "difficulty": "Easy",
    "prompt": "Which of the following noble gases does NOT form clathrate compounds with water due to its extremely small size?",
    "options": [
      "Helium (He)",
      "Krypton (Kr)",
      "Xenon (Xe)",
      "Argon (Ar)"
    ],
    "correctIndex": 0,
    "solutionSteps": [
      "Clathrates are cage-like compounds where guest molecules are trapped inside cavities of the host ice lattice.",
      "Helium and Neon atoms are so small that they easily escape out of the ice cavities without being trapped.",
      "Hence, He and Ne do not form clathrates."
    ],
    "hinglishMentorNote": "Helium aur Neon itne chote hote hain ki water ke crystal lattice cavities se nikal jaate hain, clathrate nahi banate. Isliye Option (A) bilkul sahi answer hai.",
    "shortcutTrick": "No clathrates = Helium and Neon."
  },
  {
    "id": "rp-neet05-q062",
    "track": "NEET",
    "subject": "Chemistry",
    "chapterId": "neet-set05-62",
    "chapterName": "d-Block - Interstitial Compounds Properties",
    "ncertRef": "NCERT 2026-27 (d-Block - Interstitial Compounds Properties)",
    "yearTag": "NEET 2021",
    "format": "MCQ",
    "difficulty": "Moderate",
    "prompt": "Which of the following is NOT a characteristic property of interstitial compounds formed by transition metals with small atoms (H, C, N)?",
    "options": [
      "They are chemically much more reactive than parent metals",
      "They have very high melting points, higher than parent metals",
      "They are extremely hard (some borides approach diamond in hardness)",
      "They retain metallic electrical conductivity"
    ],
    "correctIndex": 0,
    "solutionSteps": [
      "Interstitial compounds retain metallic conductivity, have higher melting points, and are chemically INERT, not more reactive.",
      "Small non-metal atoms (H, B, C, N) fit into the interstitial vacancies of transition metal crystal lattices, stiffening the lattice."
    ],
    "hinglishMentorNote": "Interstitial compounds chemically inert hote hain, reactive nahi hote. Isliye Option (A) bilkul sahi answer hai.",
    "shortcutTrick": "Interstitial compounds = Chemically INERT."
  },
  {
    "id": "rp-neet05-q063",
    "track": "NEET",
    "subject": "Chemistry",
    "chapterId": "neet-set05-63",
    "chapterName": "d-Block - Potassium Dichromate Orange to Yellow",
    "ncertRef": "NCERT 2026-27 (d-Block - Potassium Dichromate Orange to Yellow)",
    "yearTag": "NEET 2023",
    "format": "MCQ",
    "difficulty": "Tough",
    "prompt": "In aqueous solution, orange dichromate ion (Cr2O7^2-) is in equilibrium with yellow chromate ion (CrO4^2-). Addition of alkali (OH^-) shifts the equilibrium to form:",
    "options": [
      "Yellow chromate ion (CrO4^2-)",
      "Orange dichromate ion (Cr2O7^2-)",
      "Green Cr^3+ ion",
      "Chromium metal"
    ],
    "correctIndex": 0,
    "solutionSteps": [
      "Equilibrium: Cr2O7^2-(orange) + 2 OH^- <=> 2 CrO4^2-(yellow) + H2O.",
      "Adding base (alkali) removes H^+ / consumes OH^-, shifting the equilibrium to the right to produce yellow chromate ion CrO4^2-."
    ],
    "hinglishMentorNote": "Dichromate (orange) me alkali dalne par yellow chromate ban jata hai; acid dalne par wapas orange ho jata hai. Isliye Option (A) bilkul sahi answer hai.",
    "shortcutTrick": "Cr2O7^2- + OH^- = CrO4^2- (Yellow)."
  },
  {
    "id": "rp-neet05-q064",
    "track": "NEET",
    "subject": "Chemistry",
    "chapterId": "neet-set05-64",
    "chapterName": "Coordination - Ambidentate Ligand Examples",
    "ncertRef": "NCERT 2026-27 (Coordination - Ambidentate Ligand Examples)",
    "yearTag": "NEET 2020",
    "format": "MCQ",
    "difficulty": "Easy",
    "prompt": "Which of the following ligands is an AMBIDENTATE ligand capable of coordinating through two different donor atoms?",
    "options": [
      "Thiocyanate ion (SCN^-)",
      "Oxalate ion (ox^2-)",
      "Ethylenediamine (en)",
      "Carbon monoxide (CO)"
    ],
    "correctIndex": 0,
    "solutionSteps": [
      "Ambidentate ligands have two different donor atoms: SCN^- can coordinate via sulfur (-SCN, thiocyanato) or nitrogen (-NCS, isothiocyanato).",
      "NO2^- is another ambidentate ligand (nitro -NO2 vs nitrito -ONO).",
      "Oxalate and ethylenediamine are bidentate (chelating), not ambidentate."
    ],
    "hinglishMentorNote": "SCN- aur NO2- Ambidentate ligands ke standard examples hain. Isliye Option (A) bilkul sahi answer hai.",
    "shortcutTrick": "Ambidentate = SCN^- and NO2^-."
  },
  {
    "id": "rp-neet05-q065",
    "track": "NEET",
    "subject": "Chemistry",
    "chapterId": "neet-set05-65",
    "chapterName": "Coordination - Geometrical Isomerism in Square Planar",
    "ncertRef": "NCERT 2026-27 (Coordination - Geometrical Isomerism in Square Planar)",
    "yearTag": "NEET 2022",
    "format": "MCQ",
    "difficulty": "Moderate",
    "prompt": "A square planar complex of the type [M A2 B2] (such as [Pt(NH3)2Cl2]) exhibits:",
    "options": [
      "Geometrical isomerism (cis and trans isomers)",
      "Optical isomerism only",
      "Linkage isomerism",
      "Coordination isomerism"
    ],
    "correctIndex": 0,
    "solutionSteps": [
      "Square planar [M A2 B2] complexes exist in two geometrical isomeric forms:",
      "Cis isomer: identical ligands are adjacent (90 deg apart).",
      "Trans isomer: identical ligands are opposite (180 deg apart).",
      "Square planar complexes have a plane of symmetry, so they do not show optical isomerism."
    ],
    "hinglishMentorNote": "[M A2 B2] cis aur trans do geometrical isomers banata hai. Isliye Option (A) bilkul sahi answer hai.",
    "shortcutTrick": "[M A2 B2] = Cis and Trans geometrical isomers."
  },
  {
    "id": "rp-neet05-q066",
    "track": "NEET",
    "subject": "Chemistry",
    "chapterId": "neet-set05-66",
    "chapterName": "Organic Basics - Inductive Effect Distance Dependence",
    "ncertRef": "NCERT 2026-27 (Organic Basics - Inductive Effect Distance Dependence)",
    "yearTag": "NEET 2021",
    "format": "MCQ",
    "difficulty": "Tough",
    "prompt": "The inductive effect in an organic carbon chain is transmitted through sigma bonds and virtually diminishes to zero beyond:",
    "options": [
      "3 to 4 carbon atoms",
      "1 carbon atom",
      "10 carbon atoms",
      "Infinite distance"
    ],
    "correctIndex": 0,
    "solutionSteps": [
      "The inductive effect is a permanent polarization of sigma bonds due to electronegativity differences.",
      "Its magnitude decreases rapidly with increasing distance and becomes negligibly small beyond 3 to 4 carbon atoms."
    ],
    "hinglishMentorNote": "Inductive effect 3-4 carbons ke baad lagbhag khatam (negligible) ho jata hai. Isliye Option (A) bilkul sahi answer hai.",
    "shortcutTrick": "Inductive effect vanishes beyond 3-4 carbons."
  },
  {
    "id": "rp-neet05-q067",
    "track": "NEET",
    "subject": "Chemistry",
    "chapterId": "neet-set05-67",
    "chapterName": "Organic Basics - Kjeldahl Method Limitation",
    "ncertRef": "NCERT 2026-27 (Organic Basics - Kjeldahl Method Limitation)",
    "yearTag": "NEET 2023",
    "format": "MCQ",
    "difficulty": "Easy",
    "prompt": "Kjeldahl method for estimation of nitrogen CANNOT be used for which of the following compounds?",
    "options": [
      "Nitrobenzene, Azobenzene, and Pyridine",
      "Urea",
      "Acetamide",
      "Aniline"
    ],
    "correctIndex": 0,
    "solutionSteps": [
      "Kjeldahl method fails for compounds containing nitrogen in nitro (-NO2) or azo (-N=N-) groups, and nitrogen present in the ring (like pyridine, quinoline).",
      "In these compounds, nitrogen does not convert into ammonium sulfate ((NH4)2SO4) upon boiling with conc. H2SO4."
    ],
    "hinglishMentorNote": "Kjeldahl method nitro, azo aur ring nitrogen (pyridine) ke liye fail ho jata hai. Isliye Option (A) bilkul sahi answer hai.",
    "shortcutTrick": "No Kjeldahl = Nitro, Azo, Pyridine."
  },
  {
    "id": "rp-neet05-q068",
    "track": "NEET",
    "subject": "Chemistry",
    "chapterId": "neet-set05-68",
    "chapterName": "Hydrocarbons - Markovnikov Addition of HCl to Propene",
    "ncertRef": "NCERT 2026-27 (Hydrocarbons - Markovnikov Addition of HCl to Propene)",
    "yearTag": "NEET 2020",
    "format": "MCQ",
    "difficulty": "Moderate",
    "prompt": "Addition of hydrogen chloride (HCl) to propene in the presence of benzoyl peroxide yields predominantly:",
    "options": [
      "2-Chloropropane (Markovnikov product)",
      "1-Chloropropane (Anti-Markovnikov product)",
      "Propyl alcohol",
      "2-Chloropropene"
    ],
    "correctIndex": 0,
    "solutionSteps": [
      "Peroxide effect (Kharasch effect) is observed ONLY with HBr.",
      "HCl and HI do not show peroxide effect because H-Cl bond is too strong (cannot be cleaved homolytically by peroxide) and H-I bond gives I* which dimerizes to I2.",
      "Hence, HCl always adds according to Markovnikov rule: forming the more stable 2 deg carbocation to give 2-chloropropane."
    ],
    "hinglishMentorNote": "Peroxide effect sirf HBr me hota hai! HCl ke sath peroxide dalne par bhi Markovnikov product (2-chloropropane) hi banta hai. Isliye Option (A) bilkul sahi answer hai.",
    "shortcutTrick": "HCl + Peroxide = Still Markovnikov (2-chloropropane)."
  },
  {
    "id": "rp-neet05-q069",
    "track": "NEET",
    "subject": "Chemistry",
    "chapterId": "neet-set05-69",
    "chapterName": "Hydrocarbons - Kolbe Electrolytic Synthesis",
    "ncertRef": "NCERT 2026-27 (Hydrocarbons - Kolbe Electrolytic Synthesis)",
    "yearTag": "NEET 2020",
    "format": "MCQ",
    "difficulty": "Tough",
    "prompt": "Electrolysis of a concentrated aqueous solution of sodium acetate (CH3COONa) in Kolbe electrolytic synthesis produces:",
    "options": [
      "Ethane (C2H6) and CO2 at the anode",
      "Methane and O2 at the anode",
      "Ethane and H2 at the cathode",
      "Ethene at the anode"
    ],
    "correctIndex": 0,
    "solutionSteps": [
      "At Anode: 2 CH3COO^- -> 2 CH3COO* + 2 e^- -> 2 *CH3 + 2 CO2 -> CH3-CH3 (Ethane) + 2 CO2.",
      "At Cathode: 2 H2O + 2 e^- -> H2 + 2 OH^- (Hydrogen gas evolved at cathode)."
    ],
    "hinglishMentorNote": "Kolbe electrolysis me sodium acetate se Anode par Ethane aur CO2 banti hai, Cathode par H2. Isliye Option (A) bilkul sahi answer hai.",
    "shortcutTrick": "Kolbe synthesis of CH3COONa = Ethane + CO2 at anode."
  },
  {
    "id": "rp-neet05-q070",
    "track": "NEET",
    "subject": "Chemistry",
    "chapterId": "neet-set05-70",
    "chapterName": "Haloalkanes - SN1 Stereochemistry",
    "ncertRef": "NCERT 2026-27 (Haloalkanes - SN1 Stereochemistry)",
    "yearTag": "NEET 2022",
    "format": "MCQ",
    "difficulty": "Easy",
    "prompt": "The hydrolysis of an optically active tertiary alkyl halide via SN1 mechanism results in:",
    "options": [
      "Racemization with slight inversion (nearly equal d and l mixture)",
      "Complete retention of configuration",
      "100% Walden inversion",
      "Optically pure dextrorotatory product"
    ],
    "correctIndex": 0,
    "solutionSteps": [
      "In an SN1 mechanism, the rate-determining step forms a planar, achiral carbocation intermediate.",
      "The incoming nucleophile can attack from either front or back face with almost equal probability, resulting in racemization (formation of a racemic mixture)."
    ],
    "hinglishMentorNote": "SN1 planar carbocation ke through hota hai, isliye isme RACEMIZATION hota hai. Isliye Option (A) bilkul sahi answer hai.",
    "shortcutTrick": "SN1 = Racemization."
  },
  {
    "id": "rp-neet05-q071",
    "track": "NEET",
    "subject": "Chemistry",
    "chapterId": "neet-set05-71",
    "chapterName": "Amines & Elimination - Hofmann Elimination Rule",
    "ncertRef": "NCERT 2026-27 (Amines & Elimination - Hofmann Elimination Rule)",
    "yearTag": "NEET 2020",
    "format": "MCQ",
    "difficulty": "Moderate",
    "prompt": "Thermal decomposition of quaternary ammonium hydroxides (e.g. sec-butyltrimethylammonium hydroxide) produces predominantly but-1-ene rather than but-2-ene. This follows:",
    "options": [
      "Hofmann elimination rule (less substituted alkene is major product)",
      "Saytzeff rule",
      "Markovnikov rule",
      "Kharasch peroxide effect"
    ],
    "correctIndex": 0,
    "solutionSteps": [
      "Due to steric hindrance and strong electron-withdrawing nature of bulky -N+(CH3)3 group, the most acidic and least hindered beta-hydrogen is abstracted.",
      "This preferentially produces the less substituted, less hindered terminal alkene (but-1-ene, Hofmann product)."
    ],
    "hinglishMentorNote": "Bulky quaternary ammonium base ke sath Hofmann rule lagta hai aur less substituted alkene major banta hai. Isliye Option (A) bilkul sahi answer hai.",
    "shortcutTrick": "Bulky base / Quaternary ammonium = Hofmann rule (less substituted alkene)."
  },
  {
    "id": "rp-neet05-q072",
    "track": "NEET",
    "subject": "Chemistry",
    "chapterId": "neet-set05-72",
    "chapterName": "Alcohols - Acidic Nature of Phenol vs Ethanol",
    "ncertRef": "NCERT 2026-27 (Alcohols - Acidic Nature of Phenol vs Ethanol)",
    "yearTag": "NEET 2021",
    "format": "MCQ",
    "difficulty": "Tough",
    "prompt": "Phenol is significantly MORE acidic than ethanol because:",
    "options": [
      "Phenoxide ion is stabilized by resonance delocalization of negative charge over the benzene ring",
      "Phenol has a higher molecular mass",
      "Ethoxide ion is stabilized by inductive effect",
      "Oxygen in phenol has sp3 hybridization"
    ],
    "correctIndex": 0,
    "solutionSteps": [
      "When phenol loses a proton, the phenoxide ion formed is stabilized by resonance over the ortho and para positions of the aromatic ring.",
      "In contrast, the ethoxide ion (CH3CH2O^-) has no resonance and is destabilized by the electron-donating +I effect of the ethyl group."
    ],
    "hinglishMentorNote": "Phenoxide ion resonance stabilized hota hai, isliye Phenol alcohol se lakho guna zyada acidic hota hai. Isliye Option (A) bilkul sahi answer hai.",
    "shortcutTrick": "Phenoxide ion = Resonance stabilization."
  },
  {
    "id": "rp-neet05-q073",
    "track": "NEET",
    "subject": "Chemistry",
    "chapterId": "neet-set05-73",
    "chapterName": "Alcohols - Kolbe Reaction",
    "ncertRef": "NCERT 2026-27 (Alcohols - Kolbe Reaction)",
    "yearTag": "NEET 2023",
    "format": "MCQ",
    "difficulty": "Easy",
    "prompt": "In Kolbe reaction, sodium phenoxide is heated with carbon dioxide (CO2) at 400 K and 4–7 atm pressure followed by acidification to produce:",
    "options": [
      "Salicylic acid (2-hydroxybenzoic acid)",
      "Salicylaldehyde",
      "Benzoic acid",
      "Aspirin directly"
    ],
    "correctIndex": 0,
    "solutionSteps": [
      "Sodium phenoxide reacts with the weak electrophile CO2 under pressure to form sodium salicylate, which on acidification yields salicylic acid (Kolbe-Schmitt reaction).",
      "Reimer-Tiemann gives salicylaldehyde."
    ],
    "hinglishMentorNote": "Kolbe reaction me Phenol + CO2 / NaOH se Salicylic acid banta hai. Isliye Option (A) bilkul sahi answer hai.",
    "shortcutTrick": "Kolbe reaction = Salicylic acid."
  },
  {
    "id": "rp-neet05-q074",
    "track": "NEET",
    "subject": "Chemistry",
    "chapterId": "neet-set05-74",
    "chapterName": "Aldehydes - Fehling Solution Composition",
    "ncertRef": "NCERT 2026-27 (Aldehydes - Fehling Solution Composition)",
    "yearTag": "NEET 2020",
    "format": "MCQ",
    "difficulty": "Moderate",
    "prompt": "Fehling solution used to test for aliphatic reducing sugars consists of two solutions:",
    "options": [
      "Fehling A: aqueous CuSO4; Fehling B: alkaline sodium potassium tartrate (Rochelle salt)",
      "Fehling A: AgNO3; Fehling B: NH4OH",
      "Fehling A: CuCl2; Fehling B: NaOH",
      "Fehling A: KMnO4; Fehling B: H2SO4"
    ],
    "correctIndex": 0,
    "solutionSteps": [
      "Fehling A is aqueous copper sulfate (CuSO4.5H2O, blue).",
      "Fehling B is alkaline sodium potassium tartrate (Rochelle salt + NaOH).",
      "Upon heating with aliphatic aldehydes, a red precipitate of cuprous oxide (Cu2O) is formed."
    ],
    "hinglishMentorNote": "Fehling A = aq. CuSO4; Fehling B = alkaline Rochelle salt (sodium potassium tartrate). Isliye Option (A) bilkul sahi answer hai.",
    "shortcutTrick": "Fehling B = Rochelle salt."
  },
  {
    "id": "rp-neet05-q075",
    "track": "NEET",
    "subject": "Chemistry",
    "chapterId": "neet-set05-75",
    "chapterName": "Aldehydes - Wolff-Kishner Reduction Reagents",
    "ncertRef": "NCERT 2026-27 (Aldehydes - Wolff-Kishner Reduction Reagents)",
    "yearTag": "NEET 2021",
    "format": "MCQ",
    "difficulty": "Tough",
    "prompt": "In Wolff-Kishner reduction, a carbonyl compound (>C=O) is reduced to an alkane (>CH2) by heating with:",
    "options": [
      "Hydrazine (NH2-NH2) followed by KOH in ethylene glycol",
      "Zn-Hg and concentrated HCl",
      "Red P and HI",
      "Lithium aluminum hydride"
    ],
    "correctIndex": 0,
    "solutionSteps": [
      "Wolff-Kishner reduction uses hydrazine (NH2-NH2) to form a hydrazone, which on heating with a strong base (KOH) in high-boiling solvent (ethylene glycol) releases N2 gas to yield an alkane.",
      "It is the basic counterpart to the acidic Clemmensen reduction."
    ],
    "hinglishMentorNote": "Wolff-Kishner basic medium (Hydrazine + KOH / glycol) me alkane banata hai. Isliye Option (A) bilkul sahi answer hai.",
    "shortcutTrick": "Wolff-Kishner = NH2-NH2 / KOH / glycol."
  },
  {
    "id": "rp-neet05-q076",
    "track": "NEET",
    "subject": "Chemistry",
    "chapterId": "neet-set05-76",
    "chapterName": "Carboxylic Acids - Dimerization and Boiling Points",
    "ncertRef": "NCERT 2026-27 (Carboxylic Acids - Dimerization and Boiling Points)",
    "yearTag": "NEET 2022",
    "format": "MCQ",
    "difficulty": "Easy",
    "prompt": "Carboxylic acids have significantly higher boiling points than alcohols of comparable molecular mass because carboxylic acid molecules:",
    "options": [
      "Form extensive intermolecular hydrogen bonds and exist as stable cyclic dimers",
      "Have higher dipole-dipole attractions only",
      "Possess polar C-O bonds only",
      "Ionize completely in liquid state"
    ],
    "correctIndex": 0,
    "solutionSteps": [
      "Carboxylic acids form two strong intermolecular hydrogen bonds per pair of molecules, forming stable cyclic dimers even in vapor phase.",
      "This extensive H-bonding requires much higher thermal energy to separate molecules, leading to higher boiling points than alcohols."
    ],
    "hinglishMentorNote": "Carboxylic acids cyclic dimers banate hain double hydrogen bonding se, isliye boiling point alcohols se bhi zyada hota hai. Isliye Option (A) bilkul sahi answer hai.",
    "shortcutTrick": "Carboxylic acids = Cyclic dimers (higher b.p. than alcohols)."
  },
  {
    "id": "rp-neet05-q077",
    "track": "NEET",
    "subject": "Chemistry",
    "chapterId": "neet-set05-77",
    "chapterName": "Amines - Aniline Non-participation in Friedel Crafts",
    "ncertRef": "NCERT 2026-27 (Amines - Aniline Non-participation in Friedel Crafts)",
    "yearTag": "NEET 2020",
    "format": "MCQ",
    "difficulty": "Moderate",
    "prompt": "Aniline does NOT undergo Friedel-Crafts alkylation or acylation reaction because:",
    "options": [
      "The lone pair on the -NH2 group forms a complex with the Lewis acid catalyst AlCl3, making the nitrogen positively charged and strongly deactivating",
      "Aniline is insoluble in organic solvents",
      "Benzene ring in aniline is completely unreactive",
      "AlCl3 oxidizes aniline to nitrobenzene"
    ],
    "correctIndex": 0,
    "solutionSteps": [
      "Aniline is a Lewis base due to the lone pair on nitrogen.",
      "It forms an acid-base adduct with the Lewis acid catalyst: C6H5-NH2 + AlCl3 -> C6H5-NH2^+-AlCl3^-.",
      "This positive charge on nitrogen acts as a very strong electron-withdrawing group (-I), strongly deactivating the aromatic ring towards electrophilic attack."
    ],
    "hinglishMentorNote": "Aniline ka lone pair AlCl3 catalyst se complex bana leta hai aur ring ko deactive kar deta hai. Isliye Option (A) bilkul sahi answer hai.",
    "shortcutTrick": "Aniline + AlCl3 = Salt formation (no Friedel-Crafts)."
  },
  {
    "id": "rp-neet05-q078",
    "track": "NEET",
    "subject": "Chemistry",
    "chapterId": "neet-set05-78",
    "chapterName": "Amines - Carbylamine Test Specificity",
    "ncertRef": "NCERT 2026-27 (Amines - Carbylamine Test Specificity)",
    "yearTag": "NEET 2023",
    "format": "MCQ",
    "difficulty": "Tough",
    "prompt": "Which of the following amines will give a POSITIVE carbylamine test (foul-smelling isocyanide)?",
    "options": [
      "Aniline (C6H5NH2)",
      "N-Methylaniline",
      "N,N-Dimethylaniline",
      "Triethylamine"
    ],
    "correctIndex": 0,
    "solutionSteps": [
      "The carbylamine test is specific to primary (1 deg) amines only (both aliphatic and aromatic).",
      "Aniline is a primary aromatic amine and therefore gives a positive carbylamine test.",
      "N-Methylaniline is secondary, and N,N-Dimethylaniline and triethylamine are tertiary, so they do not respond."
    ],
    "hinglishMentorNote": "Carbylamine test sirf PRIMARY amines (aliphatic + aromatic jaise Aniline) dete hain. Isliye Option (A) bilkul sahi answer hai.",
    "shortcutTrick": "Aniline = 1 deg amine => Positive carbylamine test."
  },
  {
    "id": "rp-neet05-q079",
    "track": "NEET",
    "subject": "Chemistry",
    "chapterId": "neet-set05-79",
    "chapterName": "Biomolecules - Primary Structure of Proteins",
    "ncertRef": "NCERT 2026-27 (Biomolecules - Primary Structure of Proteins)",
    "yearTag": "NEET 2021",
    "format": "MCQ",
    "difficulty": "Easy",
    "prompt": "The primary structure of a protein refers to the:",
    "options": [
      "Specific linear sequence of amino acids linked by peptide bonds",
      "Folding of polypeptide chain into alpha-helix or beta-pleated sheet",
      "Overall three-dimensional shape of polypeptide",
      "Assembly of multiple polypeptide subunits"
    ],
    "correctIndex": 0,
    "solutionSteps": [
      "Primary structure of a protein gives the specific sequence in which various amino acids are linked to each other via peptide bonds.",
      "Any change in this primary sequence (e.g. Glu -> Val in sickle cell) can drastically alter biological function."
    ],
    "hinglishMentorNote": "Primary structure amino acids ka linear sequence hota hai jo peptide bonds se juda hota hai. Isliye Option (A) bilkul sahi answer hai.",
    "shortcutTrick": "Primary structure = Linear amino acid sequence."
  },
  {
    "id": "rp-neet05-q080",
    "track": "NEET",
    "subject": "Chemistry",
    "chapterId": "neet-set05-80",
    "chapterName": "Biomolecules - Denaturation of Proteins",
    "ncertRef": "NCERT 2026-27 (Biomolecules - Denaturation of Proteins)",
    "yearTag": "NEET 2022",
    "format": "MCQ",
    "difficulty": "Moderate",
    "prompt": "During the denaturation of proteins caused by heat or change in pH, which structure of the protein remains INTACT?",
    "options": [
      "Primary structure",
      "Secondary structure",
      "Tertiary structure",
      "Quaternary structure"
    ],
    "correctIndex": 0,
    "solutionSteps": [
      "Denaturation disrupts weak hydrogen bonds, ionic bonds, and hydrophobic interactions.",
      "Secondary and tertiary structures are destroyed, causing the protein to unfold and lose biological activity (e.g. boiling of egg white).",
      "However, strong covalent peptide bonds are not broken, so the primary structure remains completely intact."
    ],
    "hinglishMentorNote": "Denaturation me secondary aur tertiary structures toot jaate hain lekin Primary structure intact rehta hai. Isliye Option (A) bilkul sahi answer hai.",
    "shortcutTrick": "Denaturation = Primary structure remains intact."
  },
  {
    "id": "rp-neet05-q081",
    "track": "NEET",
    "subject": "Chemistry",
    "chapterId": "neet-set05-81",
    "chapterName": "Biomolecules - Deficiency of Vitamin C Disease",
    "ncertRef": "NCERT 2026-27 (Biomolecules - Deficiency of Vitamin C Disease)",
    "yearTag": "NEET 2020",
    "format": "MCQ",
    "difficulty": "Tough",
    "prompt": "Deficiency of Vitamin C (ascorbic acid) in human diet leads to the deficiency disease:",
    "options": [
      "Scurvy (bleeding gums)",
      "Rickets",
      "Beri-beri",
      "Night blindness"
    ],
    "correctIndex": 0,
    "solutionSteps": [
      "Vitamin C (ascorbic acid) is a water-soluble antioxidant required for collagen synthesis.",
      "Its deficiency causes scurvy, characterized by spongy bleeding gums, skin hemorrhages, and poor wound healing.",
      "Vitamin D deficiency causes rickets, Vitamin B1 causes beri-beri, and Vitamin A causes night blindness."
    ],
    "hinglishMentorNote": "Vitamin C ki kami se Scurvy (bleeding gums) disease hoti hai. Isliye Option (A) bilkul sahi answer hai.",
    "shortcutTrick": "Vitamin C = Scurvy."
  },
  {
    "id": "rp-neet05-q082",
    "track": "NEET",
    "subject": "Chemistry",
    "chapterId": "neet-set05-82",
    "chapterName": "Structure of Atom - Azimuthal Quantum Number Shape",
    "ncertRef": "NCERT 2026-27 (Structure of Atom - Azimuthal Quantum Number Shape)",
    "yearTag": "NEET 2021",
    "format": "MCQ",
    "difficulty": "Easy",
    "prompt": "Which quantum number determines the three-dimensional shape of an atomic orbital and the orbital angular momentum of an electron?",
    "options": [
      "Azimuthal quantum number (l)",
      "Principal quantum number (n)",
      "Magnetic quantum number (m)",
      "Spin quantum number (s)"
    ],
    "correctIndex": 0,
    "solutionSteps": [
      "Azimuthal quantum number l (subshell) determines the shape of the orbital: l=0 (spherical, s), l=1 (dumbbell, p), l=2 (double dumbbell, d).",
      "It also defines the orbital angular momentum: L = sqrt(l(l+1)) * (h / 2 pi)."
    ],
    "hinglishMentorNote": "Orbital ka shape aur orbital angular momentum Azimuthal quantum number (l) decide karta hai. Isliye Option (A) bilkul sahi answer hai.",
    "shortcutTrick": "Shape of orbital = Azimuthal quantum number (l)."
  },
  {
    "id": "rp-neet05-q083",
    "track": "NEET",
    "subject": "Chemistry",
    "chapterId": "neet-set05-83",
    "chapterName": "Equilibrium - Conjugate Acid Base Pair",
    "ncertRef": "NCERT 2026-27 (Equilibrium - Conjugate Acid Base Pair)",
    "yearTag": "NEET 2022",
    "format": "MCQ",
    "difficulty": "Moderate",
    "prompt": "According to Bronsted-Lowry theory, the conjugate base of HCO3^- (bicarbonate ion) is:",
    "options": [
      "CO3^2- (carbonate ion)",
      "H2CO3 (carbonic acid)",
      "H2O",
      "OH^-"
    ],
    "correctIndex": 0,
    "solutionSteps": [
      "A conjugate base is formed when an acid loses a proton (H^+).",
      "HCO3^- -(loss of H^+)-> CO3^2-.",
      "Hence, CO3^2- is the conjugate base of HCO3^-. (H2CO3 is the conjugate acid formed when HCO3^- gains a proton)."
    ],
    "hinglishMentorNote": "Conjugate base ke liye ek H+ nikaal do: HCO3^- se H+ nikla toh CO3^2- banta hai. Isliye Option (A) bilkul sahi answer hai.",
    "shortcutTrick": "Conjugate base of HCO3^- = CO3^2-."
  },
  {
    "id": "rp-neet05-q084",
    "track": "NEET",
    "subject": "Chemistry",
    "chapterId": "neet-set05-84",
    "chapterName": "Coordination - Hexadentate Ligand EDTA",
    "ncertRef": "NCERT 2026-27 (Coordination - Hexadentate Ligand EDTA)",
    "yearTag": "NEET 2020",
    "format": "MCQ",
    "difficulty": "Tough",
    "prompt": "Ethylenediaminetetraacetate ion (EDTA^4-) is a classic multidentate chelating ligand having a denticity of:",
    "options": [
      "6 (Hexadentate: 2 nitrogen and 4 oxygen donor atoms)",
      "4 (Tetradentate)",
      "2 (Bidentate)",
      "8 (Octadentate)"
    ],
    "correctIndex": 0,
    "solutionSteps": [
      "EDTA^4- possesses 6 donor atoms: two amine nitrogen atoms with lone pairs and four carboxylate oxygen atoms (-COO^-).",
      "It forms exceptionally stable octahedral 1:1 complexes with many divalent and trivalent metal ions (hexadentate)."
    ],
    "hinglishMentorNote": "EDTA4- hexadentate ligand hai jisme 2 N aur 4 O donor atoms hote hain. Isliye Option (A) bilkul sahi answer hai.",
    "shortcutTrick": "EDTA^4- = Hexadentate (2 N + 4 O donors)."
  },
  {
    "id": "rp-neet05-q085",
    "track": "NEET",
    "subject": "Chemistry",
    "chapterId": "neet-set05-85",
    "chapterName": "d-Block - Actinoid Contraction Comparison",
    "ncertRef": "NCERT 2026-27 (d-Block - Actinoid Contraction Comparison)",
    "yearTag": "NEET 2023",
    "format": "MCQ",
    "difficulty": "Easy",
    "prompt": "Actinoid contraction is GREATER from element to element than lanthanoid contraction because:",
    "options": [
      "5f orbitals exert poorer shielding effect than 4f orbitals",
      "5f orbitals have greater shielding than 4f",
      "Actinoids have lower atomic mass",
      "Lanthanoids have higher nuclear charge"
    ],
    "correctIndex": 0,
    "solutionSteps": [
      "5f electrons are more diffused in space than 4f electrons and have even poorer shielding effect on outer electrons.",
      "Consequently, the effective nuclear charge increases more rapidly across the actinoid series, causing greater contraction."
    ],
    "hinglishMentorNote": "5f electrons 4f se bhi zyada poor shielding karte hain, isliye Actinoid contraction zyada hota hai. Isliye Option (A) bilkul sahi answer hai.",
    "shortcutTrick": "5f shielding is poorer than 4f => Greater contraction."
  },
  {
    "id": "rp-neet05-q086",
    "track": "NEET",
    "subject": "Chemistry",
    "chapterId": "neet-set05-86",
    "chapterName": "Some Basic Concepts - Mole Fraction Definition",
    "ncertRef": "NCERT 2026-27 (Some Basic Concepts - Mole Fraction Definition)",
    "yearTag": "NEET 2021",
    "format": "MCQ",
    "difficulty": "Moderate",
    "prompt": "The sum of mole fractions of all components in any solution is ALWAYS equal to:",
    "options": [
      "1.0 (Unity)",
      "100",
      "Zero",
      "Variable depending on temperature"
    ],
    "correctIndex": 0,
    "solutionSteps": [
      "Mole fraction of component i is x_i = n_i / n_total.",
      "Sum of mole fractions: sum(x_i) = sum(n_i) / n_total = n_total / n_total = 1.0."
    ],
    "hinglishMentorNote": "Solution ke saare components ke mole fractions ka sum hamesha exactly 1.0 hota hai. Isliye Option (A) bilkul sahi answer hai.",
    "shortcutTrick": "Sum of mole fractions = 1.0."
  },
  {
    "id": "rp-neet05-q087",
    "track": "NEET",
    "subject": "Chemistry",
    "chapterId": "neet-set05-87",
    "chapterName": "Chemical Bonding - Dipole Moment of BF3 and CCl4",
    "ncertRef": "NCERT 2026-27 (Chemical Bonding - Dipole Moment of BF3 and CCl4)",
    "yearTag": "NEET 2020",
    "format": "MCQ",
    "difficulty": "Tough",
    "prompt": "Boron trifluoride (BF3) and carbon tetrachloride (CCl4) have polar covalent bonds but zero net dipole moment (mu = 0) because:",
    "options": [
      "Their symmetrical planar and tetrahedral geometries cause bond dipoles to cancel out completely",
      "B-F and C-Cl bonds are non-polar",
      "Both have lone pairs on central atom",
      "Dipole moments are cancelled by solvent"
    ],
    "correctIndex": 0,
    "solutionSteps": [
      "BF3 is trigonal planar (120 deg symmetry) and CCl4 is regular tetrahedral (109.5 deg symmetry).",
      "The vector sum of individual polar bond dipoles equals zero by molecular symmetry."
    ],
    "hinglishMentorNote": "Symmetrical shapes (trigonal planar BF3, tetrahedral CCl4) me bond dipoles cancel out hokar net dipole 0 ho jata hai. Isliye Option (A) bilkul sahi answer hai.",
    "shortcutTrick": "Symmetry => Net Dipole Moment = 0."
  },
  {
    "id": "rp-neet05-q088",
    "track": "NEET",
    "subject": "Chemistry",
    "chapterId": "neet-set05-88",
    "chapterName": "Thermodynamics - Entropy of Spontaneous Process",
    "ncertRef": "NCERT 2026-27 (Thermodynamics - Entropy of Spontaneous Process)",
    "yearTag": "NEET 2021",
    "format": "MCQ",
    "difficulty": "Easy",
    "prompt": "According to the Second Law of Thermodynamics, in any spontaneous irreversible process occurring in an isolated system, the change in total entropy (Delta S_total) is always:",
    "options": [
      "Positive (Delta S_total > 0)",
      "Negative (Delta S_total < 0)",
      "Equal to zero",
      "Decreases continuously"
    ],
    "correctIndex": 0,
    "solutionSteps": [
      "The Second Law states that any spontaneous process is accompanied by a net increase in the entropy of the universe (system + surroundings).",
      "For an isolated system: Delta S_total > 0."
    ],
    "hinglishMentorNote": "Spontaneous process me universe ki total entropy hamesha positive (Delta S > 0) hoti hai. Isliye Option (A) bilkul sahi answer hai.",
    "shortcutTrick": "Spontaneous process = Delta S_total > 0."
  },
  {
    "id": "rp-neet05-q089",
    "track": "NEET",
    "subject": "Chemistry",
    "chapterId": "neet-set05-89",
    "chapterName": "Equilibrium - Buffer Capacity Definition",
    "ncertRef": "NCERT 2026-27 (Equilibrium - Buffer Capacity Definition)",
    "yearTag": "NEET 2021",
    "format": "MCQ",
    "difficulty": "Moderate",
    "prompt": "A buffer solution maintains a nearly constant pH because:",
    "options": [
      "It contains a weak acid and its conjugate base (or weak base and conjugate acid) that neutralize added H^+ or OH^- ions",
      "It is completely neutral with pH = 7",
      "It cannot dissociate at all",
      "It reacts with atmospheric gases"
    ],
    "correctIndex": 0,
    "solutionSteps": [
      "In an acidic buffer (CH3COOH + CH3COONa), added H^+ is neutralized by acetate ion: CH3COO^- + H^+ -> CH3COOH.",
      "Added OH^- is neutralized by acetic acid: CH3COOH + OH^- -> CH3COO^- + H2O.",
      "Thus pH changes only negligibly."
    ],
    "hinglishMentorNote": "Buffer solution me weak acid aur conjugate base added acid ya base ko consume kar lete hain. Isliye Option (A) bilkul sahi answer hai.",
    "shortcutTrick": "Buffer resists pH change by neutralizing added H+ / OH-."
  },
  {
    "id": "rp-neet05-q090",
    "track": "NEET",
    "subject": "Chemistry",
    "chapterId": "neet-set05-90",
    "chapterName": "Redox Reactions - Disproportionation of Chlorine",
    "ncertRef": "NCERT 2026-27 (Redox Reactions - Disproportionation of Chlorine)",
    "yearTag": "NEET 2020",
    "format": "MCQ",
    "difficulty": "Tough",
    "prompt": "When chlorine gas (Cl2) reacts with HOT CONCENTRATED sodium hydroxide (NaOH), the products formed are:",
    "options": [
      "NaCl and NaClO3 (Sodium chlorate)",
      "NaCl and NaOCl (Sodium hypochlorite)",
      "NaCl and HClO4",
      "NaClO2 and H2O"
    ],
    "correctIndex": 0,
    "solutionSteps": [
      "Reaction: 3 Cl2 + 6 NaOH(hot, conc.) -> 5 NaCl + NaClO3 + 3 H2O.",
      "Chlorine (0) is simultaneously reduced to NaCl (-1) and oxidized to NaClO3 (+5).",
      "(With cold dilute NaOH, products are NaCl and NaOCl)."
    ],
    "hinglishMentorNote": "Hot concentrated NaOH ke sath Cl2 se NaCl (-1) aur NaClO3 (+5) banta hai; cold dilute ke sath NaOCl (+1). Isliye Option (A) bilkul sahi answer hai.",
    "shortcutTrick": "Hot conc NaOH + Cl2 = NaCl + NaClO3."
  },
  {
    "id": "rp-neet05-q091",
    "track": "NEET",
    "subject": "Chemistry",
    "chapterId": "neet-set05-91",
    "chapterName": "p-Block - Lead Dioxide Oxidizing Nature",
    "ncertRef": "NCERT 2026-27 (p-Block - Lead Dioxide Oxidizing Nature)",
    "yearTag": "NEET 2023",
    "format": "MCQ",
    "difficulty": "Easy",
    "prompt": "Lead dioxide (PbO2) is a powerful oxidizing agent because:",
    "options": [
      "Pb(IV) is unstable due to inert pair effect and readily reduces to stable Pb(II)",
      "Pb(II) easily oxidizes to Pb(IV)",
      "Lead has high electronegativity",
      "PbO2 is an amphoteric oxide"
    ],
    "correctIndex": 0,
    "solutionSteps": [
      "In Group 14, due to the inert pair effect, the stability of the +2 oxidation state increases down the group while +4 decreases.",
      "Pb(II) is much more stable than Pb(IV).",
      "Hence PbO2 (Pb in +4 state) readily gains 2 electrons to form stable Pb^2+, acting as a strong oxidizing agent."
    ],
    "hinglishMentorNote": "Inert pair effect ki wajah se Pb(II) stable hai, isliye PbO2 (+4) strong oxidizing agent hai. Isliye Option (A) bilkul sahi answer hai.",
    "shortcutTrick": "Pb(IV) -> Pb(II) = Strong oxidizing agent."
  },
  {
    "id": "rp-neet05-q092",
    "track": "NEET",
    "subject": "Chemistry",
    "chapterId": "neet-set05-92",
    "chapterName": "d-Block - Enthalpy of Atomization Peak",
    "ncertRef": "NCERT 2026-27 (d-Block - Enthalpy of Atomization Peak)",
    "yearTag": "NEET 2021",
    "format": "MCQ",
    "difficulty": "Moderate",
    "prompt": "Transition metals have very high enthalpies of atomization with maximum values occurring near the middle of each series (e.g. V, Cr, Mo, W) because of:",
    "options": [
      "Greater number of unpaired d-electrons participating in interatomic metallic bonding",
      "Their high density only",
      "Small atomic radius only",
      "Their magnetic moments"
    ],
    "correctIndex": 0,
    "solutionSteps": [
      "Enthalpy of atomization depends directly on the strength of metallic bonding.",
      "Transition metals with large numbers of unpaired d-electrons form strong covalent bonds between atoms in addition to metallic bonding.",
      "Hence elements near the middle with maximum unpaired electrons (d^5) exhibit the highest enthalpies of atomization."
    ],
    "hinglishMentorNote": "Maximum unpaired electrons hone se strong metallic bonding hoti hai aur atomization enthalpy highest hoti hai. Isliye Option (A) bilkul sahi answer hai.",
    "shortcutTrick": "Max unpaired d-electrons = Max atomization enthalpy."
  },
  {
    "id": "rp-neet05-q093",
    "track": "NEET",
    "subject": "Chemistry",
    "chapterId": "neet-set05-93",
    "chapterName": "Coordination - Crystal Field Splitting in Octahedral",
    "ncertRef": "NCERT 2026-27 (Coordination - Crystal Field Splitting in Octahedral)",
    "yearTag": "NEET 2022",
    "format": "MCQ",
    "difficulty": "Tough",
    "prompt": "In an octahedral crystal field, the five degenerate d-orbitals of a transition metal ion split into:",
    "options": [
      "Three lower energy t2g orbitals (dxy, dyz, dzx) and two higher energy eg orbitals (dx2-y2, dz2)",
      "Two lower energy and three higher energy orbitals",
      "Five non-degenerate orbitals",
      "Four lower energy and one higher energy orbital"
    ],
    "correctIndex": 0,
    "solutionSteps": [
      "In an octahedral field, six ligands approach along the x, y, and z axes.",
      "Orbitals with lobes pointing directly along the axes (dx2-y2, dz2) experience greater repulsion and rise in energy (eg set, +0.6 Delta_o).",
      "Orbitals pointing between axes (dxy, dyz, dzx) experience less repulsion and fall in energy (t2g set, -0.4 Delta_o)."
    ],
    "hinglishMentorNote": "Octahedral field me t2g (3 orbitals) neeche aur eg (2 orbitals) upar split hote hain. Isliye Option (A) bilkul sahi answer hai.",
    "shortcutTrick": "Octahedral = Lower t2g (3) + Higher eg (2)."
  },
  {
    "id": "rp-neet05-q094",
    "track": "NEET",
    "subject": "Chemistry",
    "chapterId": "neet-set05-94",
    "chapterName": "Hydrocarbons - Decarboxylation of Benzoic Acid",
    "ncertRef": "NCERT 2026-27 (Hydrocarbons - Decarboxylation of Benzoic Acid)",
    "yearTag": "NEET 2020",
    "format": "MCQ",
    "difficulty": "Easy",
    "prompt": "Heating sodium benzoate (C6H5COONa) with soda lime (NaOH + CaO) yields:",
    "options": [
      "Benzene (C6H6)",
      "Toluene",
      "Phenol",
      "Biphenyl"
    ],
    "correctIndex": 0,
    "solutionSteps": [
      "C6H5COONa + NaOH -(CaO, heat)-> C6H6 + Na2CO3.",
      "This is the standard laboratory decarboxylation reaction to synthesize benzene from sodium benzoate."
    ],
    "hinglishMentorNote": "Sodium benzoate ko soda lime ke sath heat karne par Benzene banti hai. Isliye Option (A) bilkul sahi answer hai.",
    "shortcutTrick": "Sodium benzoate + Soda lime = Benzene."
  },
  {
    "id": "rp-neet05-q095",
    "track": "NEET",
    "subject": "Chemistry",
    "chapterId": "neet-set05-95",
    "chapterName": "Haloalkanes - Grignard Reagent Preparation Dry Ether",
    "ncertRef": "NCERT 2026-27 (Haloalkanes - Grignard Reagent Preparation Dry Ether)",
    "yearTag": "NEET 2021",
    "format": "MCQ",
    "difficulty": "Moderate",
    "prompt": "Grignard reagents (R-Mg-X) must be prepared under strictly anhydrous conditions in dry ether because:",
    "options": [
      "They react vigorously with traces of water or moisture to form alkanes",
      "Ether catalyzes the oxidation of magnesium",
      "Water makes the reaction too slow",
      "Alkyl halide hydrolyzes in ether"
    ],
    "correctIndex": 0,
    "solutionSteps": [
      "Grignard reagents are highly reactive organometallic bases with carbanion character (R^delta- - Mg^delta+ - X).",
      "They readily abstract active protons from any source (water, alcohol, amine): R-MgX + H2O -> R-H (alkane) + Mg(OH)X.",
      "Hence dry ether free from moisture is mandatory."
    ],
    "hinglishMentorNote": "Grignard reagent water ke sath react karke alkane bana deta hai, isliye anhydrous dry ether zaroori hai. Isliye Option (A) bilkul sahi answer hai.",
    "shortcutTrick": "RMgX + H2O = Alkane (must be anhydrous)."
  },
  {
    "id": "rp-neet05-q096",
    "track": "NEET",
    "subject": "Chemistry",
    "chapterId": "neet-set05-96",
    "chapterName": "Alcohols - Dehydration of Ethanol to Ethene",
    "ncertRef": "NCERT 2026-27 (Alcohols - Dehydration of Ethanol to Ethene)",
    "yearTag": "NEET 2022",
    "format": "MCQ",
    "difficulty": "Tough",
    "prompt": "Heating ethanol with excess concentrated H2SO4 at 443 K (170 deg C) produces ethene via an acid-catalyzed mechanism involving:",
    "options": [
      "Protonation of alcohol followed by carbocation formation and loss of H^+ (E1 mechanism)",
      "Direct SN2 displacement",
      "Free radical cleavage",
      "Carbene intermediate"
    ],
    "correctIndex": 0,
    "solutionSteps": [
      "Step 1: Protonation of ethanol to form ethyloxonium ion (CH3CH2OH2^+).",
      "Step 2: Elimination of water to form ethyl carbocation (CH3CH2^+).",
      "Step 3: Loss of a proton to generate ethene (H2C=CH2). (At 413 K, ether is formed by bimolecular reaction)."
    ],
    "hinglishMentorNote": "443 K par conc H2SO4 ke sath ethene banta hai carbocation ke through; 413 K par diethyl ether banta hai. Isliye Option (A) bilkul sahi answer hai.",
    "shortcutTrick": "Ethanol + conc H2SO4 at 443 K = Ethene."
  },
  {
    "id": "rp-neet05-q097",
    "track": "NEET",
    "subject": "Chemistry",
    "chapterId": "neet-set05-97",
    "chapterName": "Aldehydes - Silver Mirror Test with Glucose",
    "ncertRef": "NCERT 2026-27 (Aldehydes - Silver Mirror Test with Glucose)",
    "yearTag": "NEET 2023",
    "format": "MCQ",
    "difficulty": "Easy",
    "prompt": "Glucose gives a positive silver mirror test with Tollens reagent because:",
    "options": [
      "The open-chain form of glucose contains a free aldehyde group (-CHO)",
      "Glucose contains five ketone groups",
      "Glucose is a ketohexose",
      "Glucose is an ester"
    ],
    "correctIndex": 0,
    "solutionSteps": [
      "In aqueous solution, cyclic hemiacetal forms of D-glucose are in dynamic equilibrium with a small amount of open-chain form containing a free formyl (-CHO) group.",
      "This aldehyde group readily reduces ammoniacal silver nitrate (Tollens reagent) to metallic silver."
    ],
    "hinglishMentorNote": "Glucose me open chain form me aldehyde group (-CHO) hota hai jo Tollens test positive deta hai. Isliye Option (A) bilkul sahi answer hai.",
    "shortcutTrick": "Glucose reduces Tollens = Free -CHO in open chain."
  },
  {
    "id": "rp-neet05-q098",
    "track": "NEET",
    "subject": "Chemistry",
    "chapterId": "neet-set05-98",
    "chapterName": "Amines - Diazonium Reaction with KI",
    "ncertRef": "NCERT 2026-27 (Amines - Diazonium Reaction with KI)",
    "yearTag": "NEET 2020",
    "format": "MCQ",
    "difficulty": "Moderate",
    "prompt": "When benzenediazonium chloride is treated with aqueous potassium iodide (KI) at room temperature, the product formed is:",
    "options": [
      "Iodobenzene (C6H5I)",
      "Fluorobenzene",
      "Benzene",
      "Phenol"
    ],
    "correctIndex": 0,
    "solutionSteps": [
      "C6H5N2^+ Cl^- + KI -> C6H5I + N2 + KCl.",
      "Unlike chlorination and bromination which require copper catalysts (Sandmeyer/Gattermann), iodination of diazonium salts occurs spontaneously upon simple warming with aqueous KI."
    ],
    "hinglishMentorNote": "Benzenediazonium chloride ko KI ke sath warm karne par direct Iodobenzene banta hai (bina kisi catalyst ke). Isliye Option (A) bilkul sahi answer hai.",
    "shortcutTrick": "Diazonium + KI = Iodobenzene (no catalyst needed)."
  },
  {
    "id": "rp-neet05-q099",
    "track": "NEET",
    "subject": "Chemistry",
    "chapterId": "neet-set05-99",
    "chapterName": "Biomolecules - Secondary Structure of DNA Watson Crick",
    "ncertRef": "NCERT 2026-27 (Biomolecules - Secondary Structure of DNA Watson Crick)",
    "yearTag": "NEET 2021",
    "format": "MCQ",
    "difficulty": "Tough",
    "prompt": "In the B-DNA double helix model proposed by Watson and Crick, the pitch of the helix and distance between adjacent base pairs are respectively:",
    "options": [
      "3.4 nm and 0.34 nm (10 base pairs per turn)",
      "2.0 nm and 0.2 nm",
      "34 nm and 3.4 nm",
      "1.0 nm and 0.1 nm"
    ],
    "correctIndex": 0,
    "solutionSteps": [
      "In standard B-DNA, the double helix has a pitch of 3.4 nm (34 Angstrom) per helical turn.",
      "There are approximately 10 base pairs per complete turn, making the rise per base pair equal to 3.4 nm / 10 = 0.34 nm (3.4 Angstrom)."
    ],
    "hinglishMentorNote": "B-DNA ka pitch 3.4 nm hota hai aur do base pairs ke beech 0.34 nm distance hoti hai. Isliye Option (A) bilkul sahi answer hai.",
    "shortcutTrick": "B-DNA: Pitch = 3.4 nm, Rise per bp = 0.34 nm."
  },
  {
    "id": "rp-neet05-q100",
    "track": "NEET",
    "subject": "Chemistry",
    "chapterId": "neet-set05-100",
    "chapterName": "Biomolecules - Essential Amino Acids",
    "ncertRef": "NCERT 2026-27 (Biomolecules - Essential Amino Acids)",
    "yearTag": "NEET 2022",
    "format": "MCQ",
    "difficulty": "Easy",
    "prompt": "Which of the following amino acids CANNOT be synthesized by the human body and must be supplied in the diet (essential amino acid)?",
    "options": [
      "Valine (and Leucine, Isoleucine)",
      "Glycine",
      "Alanine",
      "Glutamic acid"
    ],
    "correctIndex": 0,
    "solutionSteps": [
      "Essential amino acids cannot be synthesized in the human body (Valine, Leucine, Isoleucine, Phenylalanine, Tryptophan, Methionine, Threonine, Lysine, Histidine).",
      "Non-essential amino acids (Glycine, Alanine, Glutamic acid, Aspartic acid) are synthesized in body tissues."
    ],
    "hinglishMentorNote": "Valine essential amino acid hai jise diet me lena zaroori hota hai. Glycine aur Alanine body bana leti hai. Isliye Option (A) bilkul sahi answer hai.",
    "shortcutTrick": "Essential amino acid = Valine."
  },
  {
    "id": "rp-neet05-q101",
    "track": "NEET",
    "subject": "Biology",
    "chapterId": "neet-set05-101",
    "chapterName": "Living World - Binomial Nomenclature Rules",
    "ncertRef": "NCERT 2026-27 (Living World - Binomial Nomenclature Rules)",
    "yearTag": "NEET 2020",
    "format": "MCQ",
    "difficulty": "Moderate",
    "prompt": "According to the universal rules of binomial nomenclature, the biological name Mangifera indica Linn indicates that:",
    "options": [
      "Mangifera is genus, indica is species epithet, and Linn indicates it was first described by Linnaeus",
      "Linn is the variety name",
      "indica is genus and Mangifera is species",
      "The name is written in Greek language"
    ],
    "correctIndex": 0,
    "solutionSteps": [
      "First word is generic name (Mangifera), second word is specific epithet (indica).",
      "Author citation appears at the end in abbreviated roman script (Linn = Carolus Linnaeus)."
    ],
    "hinglishMentorNote": "Binomial nomenclature me pehla genus, doosra species aur aakhiri author name hota hai. Isliye Option (A) bilkul sahi answer hai.",
    "shortcutTrick": "Genus + species + Author (Linnaeus)."
  },
  {
    "id": "rp-neet05-q102",
    "track": "NEET",
    "subject": "Biology",
    "chapterId": "neet-set05-102",
    "chapterName": "Biological Classification - Cyanobacteria Heterocysts",
    "ncertRef": "NCERT 2026-27 (Biological Classification - Cyanobacteria Heterocysts)",
    "yearTag": "NEET 2021",
    "format": "MCQ",
    "difficulty": "Tough",
    "prompt": "In filamentous cyanobacteria like Nostoc and Anabaena, specialized cells for atmospheric nitrogen fixation under anaerobic conditions are called:",
    "options": [
      "Heterocysts",
      "Akinetes",
      "Hormogonia",
      "Conidia"
    ],
    "correctIndex": 0,
    "solutionSteps": [
      "Heterocysts are specialized, pale-colored, thick-walled cells lacking PS II (preventing O2 evolution).",
      "They contain the oxygen-sensitive enzyme nitrogenase which reduces atmospheric N2 to NH3."
    ],
    "hinglishMentorNote": "Nostoc aur Anabaena me Nitrogen fixation Heterocysts cells me hoti hai (enzyme Nitrogenase). Isliye Option (A) bilkul sahi answer hai.",
    "shortcutTrick": "N2 fixation = Heterocysts."
  },
  {
    "id": "rp-neet05-q103",
    "track": "NEET",
    "subject": "Biology",
    "chapterId": "neet-set05-103",
    "chapterName": "Plant Kingdom - Algin and Carrageen Source",
    "ncertRef": "NCERT 2026-27 (Plant Kingdom - Algin and Carrageen Source)",
    "yearTag": "NEET 2022",
    "format": "MCQ",
    "difficulty": "Easy",
    "prompt": "Commercial hydrocolloids algin and carrageen are extracted respectively from:",
    "options": [
      "Brown algae (Phaeophyceae) and Red algae (Rhodophyceae)",
      "Red algae and Brown algae",
      "Green algae and Brown algae",
      "Brown algae and Blue-green algae"
    ],
    "correctIndex": 0,
    "solutionSteps": [
      "Algin is a water-holding phycocolloid extracted from brown algae (e.g. Laminaria, Fucus).",
      "Carrageen is extracted from red algae (e.g. Chondrus crispus / Irish moss)."
    ],
    "hinglishMentorNote": "Algin brown algae se aur Carrageen red algae se milta hai. Isliye Option (A) bilkul sahi answer hai.",
    "shortcutTrick": "Algin = Brown algae; Carrageen = Red algae."
  },
  {
    "id": "rp-neet05-q104",
    "track": "NEET",
    "subject": "Biology",
    "chapterId": "neet-set05-104",
    "chapterName": "Morphology - Stem Tendrils Examples",
    "ncertRef": "NCERT 2026-27 (Morphology - Stem Tendrils Examples)",
    "yearTag": "NEET 2020",
    "format": "MCQ",
    "difficulty": "Moderate",
    "prompt": "Slender, spirally coiled stem tendrils that develop from axillary buds to help climbing are found in:",
    "options": [
      "Gourds (cucumber, pumpkin, watermelon) and Grapevine",
      "Pea plant",
      "Sweet pea",
      "Opuntia"
    ],
    "correctIndex": 0,
    "solutionSteps": [
      "In gourds (cucumber, pumpkin, watermelon) and grapevine, axillary buds of stems modify into slender, spirally coiled tendrils.",
      "In peas, leaf leaflets modify into tendrils (leaf tendrils)."
    ],
    "hinglishMentorNote": "Gourds aur Grapevine me stem tendrils hote hain; Pea me leaf tendril hota hai. Isliye Option (A) bilkul sahi answer hai.",
    "shortcutTrick": "Stem tendril = Gourds and Grapevine."
  },
  {
    "id": "rp-neet05-q105",
    "track": "NEET",
    "subject": "Biology",
    "chapterId": "neet-set05-105",
    "chapterName": "Morphology - Liliaceae Floral Formula",
    "ncertRef": "NCERT 2026-27 (Morphology - Liliaceae Floral Formula)",
    "yearTag": "NEET 2021",
    "format": "MCQ",
    "difficulty": "Tough",
    "prompt": "The correct floral formula of family Liliaceae (Lily family, e.g. Allium, Asparagus) is:",
    "options": [
      "Br % + P(3+3) A3+3 G_(3)",
      "% K(5) C1+2+(2) A(9)+1 G_1",
      "+ K(5) C(5) A5 G_(2)",
      "+ K2+2 C4 A2+4 G_(2)"
    ],
    "correctIndex": 0,
    "solutionSteps": [
      "Liliaceae flowers are actinomorphic (+), bisexual.",
      "Perianth of 6 tepals in two whorls, often gamophyllous P(3+3).",
      "Androecium: 6 stamens in two whorls A3+3 (epiphyllous).",
      "Gynoecium: tricarpellary, syncarpous, ovary superior G_(3) with axile placentation."
    ],
    "hinglishMentorNote": "Liliaceae me calyx/corolla ki jagah Perianth P(3+3) aur epiphyllous stamens A3+3 hote hain. Isliye Option (A) bilkul sahi answer hai.",
    "shortcutTrick": "Liliaceae = P(3+3) A3+3 G_(3)."
  },
  {
    "id": "rp-neet05-q106",
    "track": "NEET",
    "subject": "Biology",
    "chapterId": "neet-set05-106",
    "chapterName": "Anatomy - Lenticels Function",
    "ncertRef": "NCERT 2026-27 (Anatomy - Lenticels Function)",
    "yearTag": "NEET 2022",
    "format": "MCQ",
    "difficulty": "Easy",
    "prompt": "Lenticels present in the bark of woody trees are lens-shaped openings that function in:",
    "options": [
      "Exchange of gases between internal tissues and external air",
      "Guttation of liquid water",
      "Photosynthesis in mature stems",
      "Transport of food downwards"
    ],
    "correctIndex": 0,
    "solutionSteps": [
      "During secondary growth, phellogen forms loosely arranged parenchymatous complementary cells that rupture the epidermis, forming lens-shaped openings called lenticels.",
      "They permit gas exchange between outer atmosphere and living cells of woody stems."
    ],
    "hinglishMentorNote": "Woody bark me lenticels gaseous exchange ke liye lens-shaped openings hoti hain. Isliye Option (A) bilkul sahi answer hai.",
    "shortcutTrick": "Lenticels = Gas exchange in woody bark."
  },
  {
    "id": "rp-neet05-q107",
    "track": "NEET",
    "subject": "Biology",
    "chapterId": "neet-set05-107",
    "chapterName": "Anatomy - Monocot Stem Vascular Bundles",
    "ncertRef": "NCERT 2026-27 (Anatomy - Monocot Stem Vascular Bundles)",
    "yearTag": "NEET 2020",
    "format": "MCQ",
    "difficulty": "Moderate",
    "prompt": "In a monocotyledonous stem, vascular bundles are characteristically:",
    "options": [
      "Scattered, conjoint, collateral, and CLOSED (without cambium)",
      "Arranged in a ring, open with cambium",
      "Radial and exarch",
      "Bicollateral and open"
    ],
    "correctIndex": 0,
    "solutionSteps": [
      "In monocot stems, vascular bundles are scattered throughout ground parenchyma.",
      "Each bundle is surrounded by a sclerenchymatous sheath, conjoint, collateral, and closed (lacks cambium, hence no secondary growth)."
    ],
    "hinglishMentorNote": "Monocot stem me vascular bundles scattered aur CLOSED (cambium absent) hote hain. Isliye Option (A) bilkul sahi answer hai.",
    "shortcutTrick": "Monocot stem = Scattered & Closed bundles."
  },
  {
    "id": "rp-neet05-q108",
    "track": "NEET",
    "subject": "Biology",
    "chapterId": "neet-set05-108",
    "chapterName": "Cell Biology - Mitochondria Inner Membrane Cristae",
    "ncertRef": "NCERT 2026-27 (Cell Biology - Mitochondria Inner Membrane Cristae)",
    "yearTag": "NEET 2021",
    "format": "MCQ",
    "difficulty": "Tough",
    "prompt": "The infoldings of the inner mitochondrial membrane into the matrix are called cristae. Their primary physiological significance is to:",
    "options": [
      "Increase the surface area for ATP-generating electron transport complexes",
      "Store digestive hydrolytic enzymes",
      "Protect mitochondrial circular DNA",
      "Synthesize steroid hormones"
    ],
    "correctIndex": 0,
    "solutionSteps": [
      "Cristae are multiple infoldings of the inner mitochondrial membrane.",
      "They greatly expand the surface area available for housing ETS complexes and ATP synthase (F0-F1 particles) for oxidative phosphorylation."
    ],
    "hinglishMentorNote": "Mitochondria ke cristae surface area badhate hain taaki ATP generation maximum ho sake. Isliye Option (A) bilkul sahi answer hai.",
    "shortcutTrick": "Cristae = Increase surface area for ATP synthesis."
  },
  {
    "id": "rp-neet05-q109",
    "track": "NEET",
    "subject": "Biology",
    "chapterId": "neet-set05-109",
    "chapterName": "Cell Biology - 9+2 Cilia Axoneme",
    "ncertRef": "NCERT 2026-27 (Cell Biology - 9+2 Cilia Axoneme)",
    "yearTag": "NEET 2022",
    "format": "MCQ",
    "difficulty": "Easy",
    "prompt": "The axoneme core of eukaryotic cilia and flagella shows an arrangement of microtubules known as:",
    "options": [
      "9 + 2 array (9 peripheral doublets + 2 central singlets)",
      "9 + 0 array",
      "9 + 3 array",
      "9 + 1 array"
    ],
    "correctIndex": 0,
    "solutionSteps": [
      "Eukaryotic cilia and flagella possess an axoneme running along their length.",
      "The axoneme has 9 pairs of radially arranged peripheral doublet microtubules and one pair of centrally located microtubules (9 + 2 pattern).",
      "Centrioles show a 9 + 0 triplet pattern."
    ],
    "hinglishMentorNote": "Cilia/flagella ka axoneme 9+2 pattern show karta hai; centriole 9+0 pattern show karta hai. Isliye Option (A) bilkul sahi answer hai.",
    "shortcutTrick": "Cilia / Flagella axoneme = 9 + 2 array."
  },
  {
    "id": "rp-neet05-q110",
    "track": "NEET",
    "subject": "Biology",
    "chapterId": "neet-set05-110",
    "chapterName": "Cell Cycle - Metaphase Chromosome Alignment",
    "ncertRef": "NCERT 2026-27 (Cell Cycle - Metaphase Chromosome Alignment)",
    "yearTag": "NEET 2020",
    "format": "MCQ",
    "difficulty": "Moderate",
    "prompt": "During mitotic cell division, chromosomes are shortest, thickest, and aligned at the equatorial plate (metaphase plate) during:",
    "options": [
      "Metaphase",
      "Anaphase",
      "Telophase",
      "Prophase"
    ],
    "correctIndex": 0,
    "solutionSteps": [
      "In metaphase, complete disintegration of nuclear envelope occurs.",
      "Chromosomes achieve maximum condensation and align along the cell equator (metaphase plate) connected to spindle fibers by kinetochores.",
      "Hence metaphase is the best stage to study chromosome morphology."
    ],
    "hinglishMentorNote": "Chromosome morphology study karne ke liye best stage Metaphase hai jahan wo equatorial plate par align hote hain. Isliye Option (A) bilkul sahi answer hai.",
    "shortcutTrick": "Equatorial alignment = Metaphase."
  },
  {
    "id": "rp-neet05-q111",
    "track": "NEET",
    "subject": "Biology",
    "chapterId": "neet-set05-111",
    "chapterName": "Cell Cycle - Anaphase Centromere Splitting",
    "ncertRef": "NCERT 2026-27 (Cell Cycle - Anaphase Centromere Splitting)",
    "yearTag": "NEET 2021",
    "format": "MCQ",
    "difficulty": "Tough",
    "prompt": "Splitting of the centromere and movement of daughter chromatids towards opposite poles occurs during:",
    "options": [
      "Anaphase of mitosis (and Anaphase II of meiosis)",
      "Metaphase",
      "Telophase",
      "Anaphase I of meiosis"
    ],
    "correctIndex": 0,
    "solutionSteps": [
      "In anaphase of mitosis, each chromosome arranged at metaphase plate splits simultaneously at its centromere.",
      "The two sister chromatids, now individual daughter chromosomes, migrate towards opposite poles pulled by kinetochore spindle fibers."
    ],
    "hinglishMentorNote": "Centromere ka split hona Anaphase me hota hai. Isliye Option (A) bilkul sahi answer hai.",
    "shortcutTrick": "Centromere splits = Anaphase."
  },
  {
    "id": "rp-neet05-q112",
    "track": "NEET",
    "subject": "Biology",
    "chapterId": "neet-set05-112",
    "chapterName": "Photosynthesis - Photosystem II Reaction Center",
    "ncertRef": "NCERT 2026-27 (Photosynthesis - Photosystem II Reaction Center)",
    "yearTag": "NEET 2023",
    "format": "MCQ",
    "difficulty": "Easy",
    "prompt": "In light reactions of photosynthesis, the reaction center chlorophyll-a molecule of Photosystem II (PS II) has an absorption peak at:",
    "options": [
      "680 nm (P680)",
      "700 nm (P700)",
      "660 nm",
      "720 nm"
    ],
    "correctIndex": 0,
    "solutionSteps": [
      "Photosystem II (PS II) has a reaction center chlorophyll-a that absorbs light at maximum wavelength of 680 nm, hence designated P680.",
      "Photosystem I (PS I) has an absorption maximum at 700 nm, hence designated P700."
    ],
    "hinglishMentorNote": "PS II ka reaction centre P680 hota hai aur PS I ka P700 hota hai. Isliye Option (A) bilkul sahi answer hai.",
    "shortcutTrick": "PS II = P680; PS I = P700."
  },
  {
    "id": "rp-neet05-q113",
    "track": "NEET",
    "subject": "Biology",
    "chapterId": "neet-set05-113",
    "chapterName": "Photosynthesis - Water Splitting Complex Oxygen Evolving",
    "ncertRef": "NCERT 2026-27 (Photosynthesis - Water Splitting Complex Oxygen Evolving)",
    "yearTag": "NEET 2020",
    "format": "MCQ",
    "difficulty": "Moderate",
    "prompt": "The water-splitting complex (oxygen-evolving complex) associated with PS II requires which mineral ions for photolysis of water?",
    "options": [
      "Manganese (Mn^2+) and Chlorine (Cl^-)",
      "Magnesium and Iron",
      "Copper and Zinc",
      "Molybdenum and Boron"
    ],
    "correctIndex": 0,
    "solutionSteps": [
      "Photolysis of water (2 H2O -> 4 H^+ + 4 e^- + O2) is catalyzed by the oxygen-evolving complex located on the inner lumen side of the thylakoid membrane.",
      "It requires manganese (Mn^2+), calcium (Ca^2+), and chloride (Cl^-) ions as essential cofactors."
    ],
    "hinglishMentorNote": "Water photolysis me Manganese (Mn) aur Chlorine (Cl) essential ions hote hain. Isliye Option (A) bilkul sahi answer hai.",
    "shortcutTrick": "Water splitting = Mn and Cl."
  },
  {
    "id": "rp-neet05-q114",
    "track": "NEET",
    "subject": "Biology",
    "chapterId": "neet-set05-114",
    "chapterName": "Photosynthesis - Photorespiration Organelles",
    "ncertRef": "NCERT 2026-27 (Photosynthesis - Photorespiration Organelles)",
    "yearTag": "NEET 2021",
    "format": "MCQ",
    "difficulty": "Tough",
    "prompt": "The sequence of three cell organelles involved in the photorespiratory glycolate pathway in C3 plants is:",
    "options": [
      "Chloroplast -> Peroxisome -> Mitochondria",
      "Chloroplast -> Vacuole -> Peroxisome",
      "Mitochondria -> Golgi -> Chloroplast",
      "Chloroplast -> Rough ER -> Mitochondria"
    ],
    "correctIndex": 0,
    "solutionSteps": [
      "Photorespiration (C2 cycle) involves three organelles in sequence:",
      "1. Chloroplast: RuBP + O2 -> 3-PGA + Phosphoglycolate -> Glycolate.",
      "2. Peroxisome: Glycolate -> Glyoxylate -> Glycine.",
      "3. Mitochondria: 2 Glycine -> Serine + CO2 + NH3."
    ],
    "hinglishMentorNote": "Photorespiration teen organelles me complete hoti hai: Chloroplast -> Peroxisome -> Mitochondria (CPM). Isliye Option (A) bilkul sahi answer hai.",
    "shortcutTrick": "Photorespiration order = Chloroplast -> Peroxisome -> Mitochondria."
  },
  {
    "id": "rp-neet05-q115",
    "track": "NEET",
    "subject": "Biology",
    "chapterId": "neet-set05-115",
    "chapterName": "Respiration - Net ATP in Glycolysis",
    "ncertRef": "NCERT 2026-27 (Respiration - Net ATP in Glycolysis)",
    "yearTag": "NEET 2022",
    "format": "MCQ",
    "difficulty": "Easy",
    "prompt": "During complete glycolysis of one molecule of glucose, the NET gain of ATP molecules produced directly by substrate-level phosphorylation is:",
    "options": [
      "2 ATP",
      "4 ATP",
      "36 ATP",
      "8 ATP"
    ],
    "correctIndex": 0,
    "solutionSteps": [
      "Total ATP synthesized by substrate-level phosphorylation = 4 ATP (2 from 1,3-bisphosphoglycerate -> 3-PGA, and 2 from PEP -> Pyruvate).",
      "ATP consumed in preparatory phase = 2 ATP (hexokinase and phosphofructokinase).",
      "Net gain by direct substrate-level phosphorylation = 4 - 2 = 2 ATP."
    ],
    "hinglishMentorNote": "Substrate level phosphorylation se gross 4 bante hain, 2 kharch hote hain, toh NET gain 2 ATP hota hai. Isliye Option (A) bilkul sahi answer hai.",
    "shortcutTrick": "Glycolysis net ATP = 2 ATP."
  },
  {
    "id": "rp-neet05-q116",
    "track": "NEET",
    "subject": "Biology",
    "chapterId": "neet-set05-116",
    "chapterName": "Respiration - Energy Efficiency in Fermentation",
    "ncertRef": "NCERT 2026-27 (Respiration - Energy Efficiency in Fermentation)",
    "yearTag": "NEET 2021",
    "format": "MCQ",
    "difficulty": "Moderate",
    "prompt": "In both lactic acid and alcoholic fermentation under anaerobic conditions, what percentage of the total energy trapped in glucose is released?",
    "options": [
      "Less than 7%",
      "About 38%",
      "About 45%",
      "Zero"
    ],
    "correctIndex": 0,
    "solutionSteps": [
      "Fermentation accounts for only partial breakdown of glucose into lactate or ethanol + CO2.",
      "Less than 7% of the total energy in glucose is released, and not all of it is trapped in the form of high-energy ATP bonds (net gain of only 2 ATP)."
    ],
    "hinglishMentorNote": "Anaerobic fermentation me glucose ki 7% se bhi kam energy release hoti hai. Isliye Option (A) bilkul sahi answer hai.",
    "shortcutTrick": "Fermentation energy release = Less than 7%."
  },
  {
    "id": "rp-neet05-q117",
    "track": "NEET",
    "subject": "Biology",
    "chapterId": "neet-set05-117",
    "chapterName": "Plant Growth - Photoperiodism Florigen",
    "ncertRef": "NCERT 2026-27 (Plant Growth - Photoperiodism Florigen)",
    "yearTag": "NEET 2022",
    "format": "MCQ",
    "difficulty": "Tough",
    "prompt": "The site of perception of light and dark duration (photoperiod) for induction of flowering in angiosperms is the:",
    "options": [
      "Leaves (which synthesize the hypothetical flowering signal florigen)",
      "Shoot apical meristem directly",
      "Floral buds",
      "Root tips"
    ],
    "correctIndex": 0,
    "solutionSteps": [
      "The site of perception of light/dark duration is the leaves.",
      "Phytochromes in leaves perceive the photoperiodic stimulus, stimulating synthesis of a mobile flowering hormone (florigen / FT protein) that migrates to shoot apex to initiate flowering."
    ],
    "hinglishMentorNote": "Photoperiod ka perception Leaves karti hain aur Florigen shoot apex par bhejti hain. Isliye Option (A) bilkul sahi answer hai.",
    "shortcutTrick": "Site of light perception = Leaves."
  },
  {
    "id": "rp-neet05-q118",
    "track": "NEET",
    "subject": "Biology",
    "chapterId": "neet-set05-118",
    "chapterName": "Plant Growth - Cytokinins Cell Division",
    "ncertRef": "NCERT 2026-27 (Plant Growth - Cytokinins Cell Division)",
    "yearTag": "NEET 2023",
    "format": "MCQ",
    "difficulty": "Easy",
    "prompt": "Cytokinins (such as kinetin and zeatin) were originally discovered for their ability to promote cytokinesis (cell division). They also play an important role in:",
    "options": [
      "Delaying leaf senescence (Richmond-Lang effect) and overcoming apical dominance",
      "Inducing seed dormancy",
      "Stimulating fruit fall",
      "Causing bolting in cabbage"
    ],
    "correctIndex": 0,
    "solutionSteps": [
      "Cytokinins promote cell division, nutrient mobilization, chloroplast development, and delay leaf senescence (Richmond-Lang effect).",
      "They also stimulate lateral bud outgrowth, thereby overcoming auxin-induced apical dominance."
    ],
    "hinglishMentorNote": "Cytokinin cell division badhata hai aur leaf senescence ko delay karta hai (Richmond-Lang effect). Isliye Option (A) bilkul sahi answer hai.",
    "shortcutTrick": "Cytokinin = Promotes cell division & Delays senescence."
  },
  {
    "id": "rp-neet05-q119",
    "track": "NEET",
    "subject": "Biology",
    "chapterId": "neet-set05-119",
    "chapterName": "Reproduction in Plants - Tapetum Function",
    "ncertRef": "NCERT 2026-27 (Reproduction in Plants - Tapetum Function)",
    "yearTag": "NEET 2020",
    "format": "MCQ",
    "difficulty": "Moderate",
    "prompt": "The innermost wall layer of the microsporangium is the tapetum. Its primary function is to:",
    "options": [
      "Nourish the developing pollen grains (microspores)",
      "Provide mechanical protection to anther",
      "Help in anther dehiscence to release pollen",
      "Form the outer exine wall"
    ],
    "correctIndex": 0,
    "solutionSteps": [
      "The microsporangial wall consists of 4 layers: epidermis, endothecium, middle layers, and tapetum.",
      "Tapetum is the innermost layer whose cells possess dense cytoplasm and frequently become multinucleate, functioning exclusively to nourish developing microspores and secrete sporopollenin and pollenkit."
    ],
    "hinglishMentorNote": "Tapetum innermost layer hoti hai jo developing pollen grains ko nourishment deti hai. Isliye Option (A) bilkul sahi answer hai.",
    "shortcutTrick": "Tapetum = Nourishes developing pollen grains."
  },
  {
    "id": "rp-neet05-q120",
    "track": "NEET",
    "subject": "Biology",
    "chapterId": "neet-set05-120",
    "chapterName": "Reproduction in Plants - Sporopollenin Nature",
    "ncertRef": "NCERT 2026-27 (Reproduction in Plants - Sporopollenin Nature)",
    "yearTag": "NEET 2021",
    "format": "MCQ",
    "difficulty": "Tough",
    "prompt": "The outer hard layer of a pollen grain wall, the exine, is composed of sporopollenin which is one of the most resistant organic materials known because it:",
    "options": [
      "Can withstand high temperatures, strong acids and alkalis, and NO known enzyme can degrade it",
      "Is made of pure cellulose and pectin",
      "Is permeable to water",
      "Degrades rapidly in soil"
    ],
    "correctIndex": 0,
    "solutionSteps": [
      "Sporopollenin is an oxidative polymer of carotenoids and fatty acids.",
      "It is extraordinarily resistant to high temperatures, concentrated acids, and bases, and no enzyme capable of degrading sporopollenin has ever been discovered, allowing pollen grains to be preserved as fossils."
    ],
    "hinglishMentorNote": "Sporopollenin sabse resistant organic material hai; ise koi enzyme degrade nahi kar sakta. Isliye Option (A) bilkul sahi answer hai.",
    "shortcutTrick": "Sporopollenin = Most resistant, no enzyme degrades it."
  },
  {
    "id": "rp-neet05-q121",
    "track": "NEET",
    "subject": "Biology",
    "chapterId": "neet-set05-121",
    "chapterName": "Reproduction in Plants - Polyembryony in Citrus",
    "ncertRef": "NCERT 2026-27 (Reproduction in Plants - Polyembryony in Citrus)",
    "yearTag": "NEET 2020",
    "format": "MCQ",
    "difficulty": "Easy",
    "prompt": "In many Citrus (orange, lemon) and Mango varieties, polyembryony (occurrence of more than one embryo in a seed) is predominantly caused by:",
    "options": [
      "Maternal nucellar cells surrounding the embryo sac dividing and protruding into the embryo sac",
      "Fertilization of synergids by multiple pollen tubes",
      "Cleavage of the primary endosperm nucleus",
      "Fusion of antipodal cells"
    ],
    "correctIndex": 0,
    "solutionSteps": [
      "In Citrus and Mango, nucellar cells surrounding the embryo sac start dividing, protrude into the embryo sac and develop into additional diploid embryos.",
      "In such species, each seed contains multiple embryos (Adventive polyembryony)."
    ],
    "hinglishMentorNote": "Citrus aur Mango me nucellar cells embryo sac me ghus kar extra embryos banate hain (Polyembryony). Isliye Option (A) bilkul sahi answer hai.",
    "shortcutTrick": "Citrus polyembryony = Nucellar cells."
  },
  {
    "id": "rp-neet05-q122",
    "track": "NEET",
    "subject": "Biology",
    "chapterId": "neet-set05-122",
    "chapterName": "Genetics - Dihybrid Cross Phenotypic Ratio",
    "ncertRef": "NCERT 2026-27 (Genetics - Dihybrid Cross Phenotypic Ratio)",
    "yearTag": "NEET 2020",
    "format": "MCQ",
    "difficulty": "Moderate",
    "prompt": "In a classical Mendelian dihybrid cross between round yellow seeds (RRYY) and wrinkled green seeds (rryy), the phenotypic ratio obtained in the F2 generation is:",
    "options": [
      "9 : 3 : 3 : 1",
      "1 : 2 : 1",
      "9 : 7",
      "12 : 3 : 1"
    ],
    "correctIndex": 0,
    "solutionSteps": [
      "F1 dihybrid is RrYy (round yellow).",
      "Selfing F1 gives F2 phenotypic ratio: 9 Round Yellow : 3 Round Green : 3 Wrinkled Yellow : 1 Wrinkled Green (9:3:3:1).",
      "This demonstrates Mendel Law of Independent Assortment."
    ],
    "hinglishMentorNote": "Mendel ke dihybrid cross ka F2 phenotypic ratio 9:3:3:1 hota hai. Isliye Option (A) bilkul sahi answer hai.",
    "shortcutTrick": "Dihybrid ratio = 9 : 3 : 3 : 1."
  },
  {
    "id": "rp-neet05-q123",
    "track": "NEET",
    "subject": "Biology",
    "chapterId": "neet-set05-123",
    "chapterName": "Genetics - Down Syndrome Karyotype",
    "ncertRef": "NCERT 2026-27 (Genetics - Down Syndrome Karyotype)",
    "yearTag": "NEET 2021",
    "format": "MCQ",
    "difficulty": "Tough",
    "prompt": "Down syndrome is a human chromosomal genetic disorder caused by the presence of an extra copy of chromosome number 21 (Trisomy of 21). Its chromosome count is:",
    "options": [
      "47 chromosomes (45 + XX or 45 + XY)",
      "45 chromosomes",
      "46 chromosomes with deletion",
      "48 chromosomes"
    ],
    "correctIndex": 0,
    "solutionSteps": [
      "Down syndrome was first described by Langdon Down in 1866.",
      "It is caused by non-disjunction leading to trisomy of autosome 21 (2n + 1 = 47).",
      "Symptoms include short stature, small round head, furrowed tongue, partially open mouth, and mental retardation."
    ],
    "hinglishMentorNote": "Down syndrome chromosome 21 ki trisomy (2n+1 = 47) ki wajah se hota hai. Isliye Option (A) bilkul sahi answer hai.",
    "shortcutTrick": "Down syndrome = Trisomy 21 (47 chromosomes)."
  },
  {
    "id": "rp-neet05-q124",
    "track": "NEET",
    "subject": "Biology",
    "chapterId": "neet-set05-124",
    "chapterName": "Genetics - Klinefelter Syndrome Karyotype",
    "ncertRef": "NCERT 2026-27 (Genetics - Klinefelter Syndrome Karyotype)",
    "yearTag": "NEET 2023",
    "format": "MCQ",
    "difficulty": "Easy",
    "prompt": "A male individual with tall stature, sterile testes, gynecomastia (breast development), and a karyotype of 47 chromosomes with XXY sex chromosomes suffers from:",
    "options": [
      "Klinefelter syndrome",
      "Turner syndrome",
      "Down syndrome",
      "Cri-du-chat syndrome"
    ],
    "correctIndex": 0,
    "solutionSteps": [
      "Klinefelter syndrome is caused by an extra X chromosome in males (44 + XXY = 47).",
      "Individuals are males with overall masculine development but express feminine features like gynecomastia and are sterile."
    ],
    "hinglishMentorNote": "Klinefelter syndrome me 47, XXY karyotype hota hai aur gynecomastia (enlarged breasts) hota hai. Isliye Option (A) bilkul sahi answer hai.",
    "shortcutTrick": "XXY male = Klinefelter syndrome."
  },
  {
    "id": "rp-neet05-q125",
    "track": "NEET",
    "subject": "Biology",
    "chapterId": "neet-set05-125",
    "chapterName": "Genetics - Turner Syndrome Features",
    "ncertRef": "NCERT 2026-27 (Genetics - Turner Syndrome Features)",
    "yearTag": "NEET 2022",
    "format": "MCQ",
    "difficulty": "Moderate",
    "prompt": "Turner syndrome in females is caused by the absence of one of the X chromosomes (Monosomy of X). The karyotype and typical features are:",
    "options": [
      "45 with XO (44 + XO), sterile with rudimentary ovaries and webbed neck",
      "47 with XXX",
      "47 with XXY",
      "45 with YO"
    ],
    "correctIndex": 0,
    "solutionSteps": [
      "Turner syndrome is caused by monosomy of sex chromosome (44 + XO = 45).",
      "Affected females are sterile with rudimentary ovaries, lack secondary sexual characters, have short stature and webbed neck."
    ],
    "hinglishMentorNote": "Turner syndrome me 45, XO karyotype hota hai aur ovaries rudimentary hoti hain. Isliye Option (A) bilkul sahi answer hai.",
    "shortcutTrick": "45, XO female = Turner syndrome."
  },
  {
    "id": "rp-neet05-q126",
    "track": "NEET",
    "subject": "Biology",
    "chapterId": "neet-set05-126",
    "chapterName": "Molecular Genetics - Nucleosome Histone Octamer",
    "ncertRef": "NCERT 2026-27 (Molecular Genetics - Nucleosome Histone Octamer)",
    "yearTag": "NEET 2020",
    "format": "MCQ",
    "difficulty": "Tough",
    "prompt": "The core particle of a nucleosome around which negatively charged DNA is wrapped consists of a histone octamer containing two copies each of:",
    "options": [
      "H2A, H2B, H3 and H4",
      "H1, H2A, H2B and H3",
      "H1, H3, H4 and H5",
      "H2A, H2B and H1 only"
    ],
    "correctIndex": 0,
    "solutionSteps": [
      "The histone octamer consists of 8 histone molecules: two molecules each of H2A, H2B, H3, and H4.",
      "Approximately 200 base pairs of negatively charged DNA wrap around this positively charged octamer (rich in lysine and arginine).",
      "Histone H1 seals the DNA entering and leaving the nucleosome (linker histone)."
    ],
    "hinglishMentorNote": "Nucleosome core me H2A, H2B, H3, H4 ke do-do molecules hote hain. H1 linker histone hota hai. Isliye Option (A) bilkul sahi answer hai.",
    "shortcutTrick": "Histone octamer = 2 each of H2A, H2B, H3, H4."
  },
  {
    "id": "rp-neet05-q127",
    "track": "NEET",
    "subject": "Biology",
    "chapterId": "neet-set05-127",
    "chapterName": "Molecular Genetics - Okazaki Fragments Joining Enzyme",
    "ncertRef": "NCERT 2026-27 (Molecular Genetics - Okazaki Fragments Joining Enzyme)",
    "yearTag": "NEET 2021",
    "format": "MCQ",
    "difficulty": "Easy",
    "prompt": "During DNA replication, the discontinuously synthesized Okazaki fragments on the lagging strand are joined together by the enzyme:",
    "options": [
      "DNA ligase",
      "DNA helicase",
      "DNA polymerase I",
      "Topoisomerase"
    ],
    "correctIndex": 0,
    "solutionSteps": [
      "DNA replication occurs 5' -> 3'. On the lagging strand, synthesis occurs discontinuously as small segments called Okazaki fragments.",
      "The RNA primers are removed and replaced with DNA, and the adjacent Okazaki fragments are joined by forming phosphodiester bonds catalyzed by DNA ligase."
    ],
    "hinglishMentorNote": "Okazaki fragments ko jodne ka kaam DNA ligase karta hai. Isliye Option (A) bilkul sahi answer hai.",
    "shortcutTrick": "Joins Okazaki fragments = DNA ligase."
  },
  {
    "id": "rp-neet05-q128",
    "track": "NEET",
    "subject": "Biology",
    "chapterId": "neet-set05-128",
    "chapterName": "Molecular Genetics - Stop Codons Nonsense",
    "ncertRef": "NCERT 2026-27 (Molecular Genetics - Stop Codons Nonsense)",
    "yearTag": "NEET 2022",
    "format": "MCQ",
    "difficulty": "Moderate",
    "prompt": "In the genetic code, which of the following triplets are STOP codons (nonsense codons) that signal termination of polypeptide synthesis?",
    "options": [
      "UAA, UAG and UGA",
      "AUG, GUG and UAA",
      "UAA, UUG and UGG",
      "UAG, UGG and UGA"
    ],
    "correctIndex": 0,
    "solutionSteps": [
      "Three codons do not code for any amino acid and function as translation termination signals: UAA (ochre), UAG (amber), and UGA (opal).",
      "AUG functions as the dual initiation codon (codes for Methionine)."
    ],
    "hinglishMentorNote": "Stop codons teen hote hain: UAA, UAG, aur UGA. Isliye Option (A) bilkul sahi answer hai.",
    "shortcutTrick": "Stop codons = UAA, UAG, UGA."
  },
  {
    "id": "rp-neet05-q129",
    "track": "NEET",
    "subject": "Biology",
    "chapterId": "neet-set05-129",
    "chapterName": "Microbes - Biocontrol Trichoderma Fungus",
    "ncertRef": "NCERT 2026-27 (Microbes - Biocontrol Trichoderma Fungus)",
    "yearTag": "NEET 2020",
    "format": "MCQ",
    "difficulty": "Tough",
    "prompt": "A free-living soil fungus that is widely used as a biological control agent against several root-borne plant pathogens is:",
    "options": [
      "Trichoderma species",
      "Bacillus thuringiensis",
      "Baculovirus (NPV)",
      "Glomus"
    ],
    "correctIndex": 0,
    "solutionSteps": [
      "Trichoderma species are free-living fungi very common in root ecosystems.",
      "They are effective biocontrol agents against several soil-borne fungal pathogens causing root rot and wilt."
    ],
    "hinglishMentorNote": "Trichoderma soil-dwelling fungus hai jo root pathogens ke against biocontrol agent ka kaam karti hai. Isliye Option (A) bilkul sahi answer hai.",
    "shortcutTrick": "Root biocontrol fungus = Trichoderma."
  },
  {
    "id": "rp-neet05-q130",
    "track": "NEET",
    "subject": "Biology",
    "chapterId": "neet-set05-130",
    "chapterName": "Microbes - Baculoviruses Genus and Specificity",
    "ncertRef": "NCERT 2026-27 (Microbes - Baculoviruses Genus and Specificity)",
    "yearTag": "NEET 2021",
    "format": "MCQ",
    "difficulty": "Easy",
    "prompt": "Baculoviruses used as biological control agents against insects and arthropods belong to the genus Nucleopolyhedrovirus. They are especially desirable because they are:",
    "options": [
      "Species-specific, narrow spectrum with NO negative impact on non-target organisms",
      "Broad spectrum pesticides",
      "Pathogenic to birds and mammals",
      "Used to kill beneficial insects"
    ],
    "correctIndex": 0,
    "solutionSteps": [
      "Baculoviruses (genus Nucleopolyhedrovirus) are species-specific, narrow spectrum insecticidal viruses.",
      "They have no negative impacts on plants, mammals, birds, fish, or non-target insects, making them ideal for Integrated Pest Management (IPM)."
    ],
    "hinglishMentorNote": "Nucleopolyhedrovirus narrow-spectrum aur species-specific hote hain, IPM me perfect hote hain. Isliye Option (A) bilkul sahi answer hai.",
    "shortcutTrick": "Baculovirus = Narrow spectrum, species specific."
  },
  {
    "id": "rp-neet05-q131",
    "track": "NEET",
    "subject": "Biology",
    "chapterId": "neet-set05-131",
    "chapterName": "Biotechnology - Chitinase Enzyme Function",
    "ncertRef": "NCERT 2026-27 (Biotechnology - Chitinase Enzyme Function)",
    "yearTag": "NEET 2023",
    "format": "MCQ",
    "difficulty": "Moderate",
    "prompt": "In recombinant DNA technology, to isolate genomic DNA from a fungal cell, the fungal cell wall is digested using the enzyme:",
    "options": [
      "Chitinase",
      "Cellulase",
      "Lysozyme",
      "Ribonuclease"
    ],
    "correctIndex": 0,
    "solutionSteps": [
      "Fungal cell walls are composed of chitin (a polymer of N-acetylglucosamine).",
      "To release DNA, the cell wall is broken down using the enzyme chitinase.",
      "(Cellulase is used for plant cells; lysozyme is used for bacterial cells)."
    ],
    "hinglishMentorNote": "Fungus ki cell wall todne ke liye Chitinase use hota hai (Plant = Cellulase; Bacteria = Lysozyme). Isliye Option (A) bilkul sahi answer hai.",
    "shortcutTrick": "Fungal cell wall digestion = Chitinase."
  },
  {
    "id": "rp-neet05-q132",
    "track": "NEET",
    "subject": "Biology",
    "chapterId": "neet-set05-132",
    "chapterName": "Biotechnology - Downstream Processing Stages",
    "ncertRef": "NCERT 2026-27 (Biotechnology - Downstream Processing Stages)",
    "yearTag": "NEET 2020",
    "format": "MCQ",
    "difficulty": "Tough",
    "prompt": "In biotechnology, downstream processing of a biosynthesized product before marketing includes:",
    "options": [
      "Separation and purification followed by quality testing and preservation",
      "Inoculation and fermentation only",
      "DNA extraction and PCR amplification",
      "Transformation and plating"
    ],
    "correctIndex": 0,
    "solutionSteps": [
      "After the biosynthesis stage in a bioreactor, the product undergoes downstream processing which consists of separation and purification.",
      "The product is then formulated with preservatives, subjected to clinical trials (for drugs), and quality control testing."
    ],
    "hinglishMentorNote": "Downstream processing ka matlab biosynthesis ke baad product ki Separation aur Purification karna hota hai. Isliye Option (A) bilkul sahi answer hai.",
    "shortcutTrick": "Downstream processing = Separation & Purification."
  },
  {
    "id": "rp-neet05-q133",
    "track": "NEET",
    "subject": "Biology",
    "chapterId": "neet-set05-133",
    "chapterName": "Ecology - Allen Rule Adaptation",
    "ncertRef": "NCERT 2026-27 (Ecology - Allen Rule Adaptation)",
    "yearTag": "NEET 2021",
    "format": "MCQ",
    "difficulty": "Easy",
    "prompt": "According to Allen rule, mammals from colder climates generally possess:",
    "options": [
      "Shorter ears and shorter limbs to minimize heat loss",
      "Longer ears and longer limbs to dissipate heat",
      "Thick coat with long tail",
      "Higher body temperature"
    ],
    "correctIndex": 0,
    "solutionSteps": [
      "Allen rule states that warm-blooded animals from colder climates tend to have shorter extremities (ears, snout, limbs) than their counterparts in warmer climates.",
      "This reduces the surface-area-to-volume ratio, minimizing heat loss to the cold environment."
    ],
    "hinglishMentorNote": "Allen rule kehta hai ki thandi jagah ke mammals ke kaan aur per chote hote hain taaki heat loss kam ho. Isliye Option (A) bilkul sahi answer hai.",
    "shortcutTrick": "Allen rule = Shorter ears & shorter limbs in cold."
  },
  {
    "id": "rp-neet05-q134",
    "track": "NEET",
    "subject": "Biology",
    "chapterId": "neet-set05-134",
    "chapterName": "Ecology - Exponential Growth Equation",
    "ncertRef": "NCERT 2026-27 (Ecology - Exponential Growth Equation)",
    "yearTag": "NEET 2022",
    "format": "MCQ",
    "difficulty": "Moderate",
    "prompt": "When resources in a habitat are unlimited, the population grows exponentially described by the differential equation:",
    "options": [
      "dN / dt = r N",
      "dN / dt = r N [ (K - N) / K ]",
      "dN / dt = N / r",
      "N_t = N_0 + r t"
    ],
    "correctIndex": 0,
    "solutionSteps": [
      "Under unlimited resource conditions, population growth is geometric/exponential.",
      "The rate of change is dN / dt = (b - d) N = r N (where r is the intrinsic rate of natural increase).",
      "The integral form is N_t = N_0 * e^(r t). (When resources are limiting, logistic equation dN/dt = rN(K-N)/K applies)."
    ],
    "hinglishMentorNote": "Unlimited resources me Exponential growth dN/dt = rN hota hai (J-shaped curve). Isliye Option (A) bilkul sahi answer hai.",
    "shortcutTrick": "Exponential growth = dN / dt = r N."
  },
  {
    "id": "rp-neet05-q135",
    "track": "NEET",
    "subject": "Biology",
    "chapterId": "neet-set05-135",
    "chapterName": "Ecology - Rivet Popper Hypothesis Paul Ehrlich",
    "ncertRef": "NCERT 2026-27 (Ecology - Rivet Popper Hypothesis Paul Ehrlich)",
    "yearTag": "NEET 2020",
    "format": "MCQ",
    "difficulty": "Tough",
    "prompt": "In the \"Rivet Popper hypothesis\" proposed by Stanford ecologist Paul Ehrlich, the rivets of an airplane represent:",
    "options": [
      "Species in an ecosystem",
      "Ecosystem functions",
      "Predators alone",
      "Abiotic factors"
    ],
    "correctIndex": 0,
    "solutionSteps": [
      "Paul Ehrlich used an airplane analogy: the airplane represents an ecosystem, and the thousands of rivets holding it together represent species.",
      "Popping a rivet (causing a species to go extinct) initially may not affect flight safety, but as more rivets are removed, the plane becomes dangerously weak, and removing a key rivet (keystone species) leads to crash."
    ],
    "hinglishMentorNote": "Rivet Popper hypothesis me Rivets = Species aur Airplane = Ecosystem. Isliye Option (A) bilkul sahi answer hai.",
    "shortcutTrick": "Rivet popper: Rivets = Species; Airplane = Ecosystem."
  },
  {
    "id": "rp-neet05-q136",
    "track": "NEET",
    "subject": "Biology",
    "chapterId": "neet-set05-136",
    "chapterName": "Biological Classification - Archaebacteria Cell Wall",
    "ncertRef": "NCERT 2026-27 (Biological Classification - Archaebacteria Cell Wall)",
    "yearTag": "NEET 2021",
    "format": "MCQ",
    "difficulty": "Easy",
    "prompt": "Archaebacteria can survive in extreme and harsh habitats (such as hot springs and salt pans) because of their unique:",
    "options": [
      "Cell wall structure and branched chain lipids in cell membrane",
      "Peptidoglycan thick cell wall",
      "Eukaryotic organelles",
      "Spore-forming capacity"
    ],
    "correctIndex": 0,
    "solutionSteps": [
      "Archaebacteria differ from other bacteria in having a distinct cell wall structure (lacking peptidoglycan, containing pseudomurein) and branched chain hydrocarbons in their membrane lipids.",
      "This unique composition provides exceptional thermal and osmotic stability."
    ],
    "hinglishMentorNote": "Archaebacteria extreme conditions me apne unique cell wall aur branched lipid membrane ki wajah se survive karte hain. Isliye Option (A) bilkul sahi answer hai.",
    "shortcutTrick": "Archaebacteria survival = Unique cell wall & branched lipids."
  },
  {
    "id": "rp-neet05-q137",
    "track": "NEET",
    "subject": "Biology",
    "chapterId": "neet-set05-137",
    "chapterName": "Plant Kingdom - Gymnosperms Naked Seeds",
    "ncertRef": "NCERT 2026-27 (Plant Kingdom - Gymnosperms Naked Seeds)",
    "yearTag": "NEET 2020",
    "format": "MCQ",
    "difficulty": "Moderate",
    "prompt": "Gymnosperms are called \"naked seeded\" plants because:",
    "options": [
      "Their ovules are not enclosed within an ovary wall both before and after fertilization",
      "They produce no seeds at all",
      "Their seeds lack an embryo",
      "Their seeds have no seed coat"
    ],
    "correctIndex": 0,
    "solutionSteps": [
      "In gymnosperms (e.g. Pinus, Cycas), ovules are borne naked on the surface of megasporophylls.",
      "Because there is no ovary, no true fruit is formed, and the seeds remain naked after fertilization."
    ],
    "hinglishMentorNote": "Gymnosperms me ovary wall absent hoti hai, isliye seeds naked hote hain. Isliye Option (A) bilkul sahi answer hai.",
    "shortcutTrick": "Gymnosperms = Naked seeds (no ovary)."
  },
  {
    "id": "rp-neet05-q138",
    "track": "NEET",
    "subject": "Biology",
    "chapterId": "neet-set05-138",
    "chapterName": "Morphology - Phyllode in Australian Acacia",
    "ncertRef": "NCERT 2026-27 (Morphology - Phyllode in Australian Acacia)",
    "yearTag": "NEET 2022",
    "format": "MCQ",
    "difficulty": "Tough",
    "prompt": "In Australian Acacia, the leaves are small and short-lived. The petioles expand, become green, and synthesize food, forming a photosynthetic structure called a:",
    "options": [
      "Phyllode",
      "Cladode",
      "Phylloclade",
      "Haustorium"
    ],
    "correctIndex": 0,
    "solutionSteps": [
      "In Australian Acacia, the petiole or rachis flattens, turns green, and functions as a leaf (Phyllode) to reduce transpiration while carrying out photosynthesis.",
      "(In Opuntia, the stem flattens into a phylloclade; in Ruscus, stem branches form cladodes)."
    ],
    "hinglishMentorNote": "Australian Acacia me petiole leaf jaisa ban jata hai jise Phyllode kehte hain. Isliye Option (A) bilkul sahi answer hai.",
    "shortcutTrick": "Petiole modified into leaf = Phyllode."
  },
  {
    "id": "rp-neet05-q139",
    "track": "NEET",
    "subject": "Biology",
    "chapterId": "neet-set05-139",
    "chapterName": "Anatomy - Heartwood vs Sapwood",
    "ncertRef": "NCERT 2026-27 (Anatomy - Heartwood vs Sapwood)",
    "yearTag": "NEET 2021",
    "format": "MCQ",
    "difficulty": "Easy",
    "prompt": "In old woody trees, heartwood (duramen) differs from sapwood (alburnum) in being:",
    "options": [
      "Dark brown, non-functional for water conduction, durable, and packed with tannins and resins",
      "Light colored and actively conducting water and minerals",
      "Living parenchyma tissue",
      "Susceptible to insect attacks"
    ],
    "correctIndex": 0,
    "solutionSteps": [
      "Heartwood consists of dead, lignified secondary xylem elements deposited with tannins, resins, oils, and gums in central layers of stem.",
      "It does not conduct water (tracheary elements are blocked by tyloses) but provides mechanical support and is highly resistant to microbes."
    ],
    "hinglishMentorNote": "Heartwood dead aur non-conducting hoti hai jo mechanical strength deti hai; Sapwood water conduct karti hai. Isliye Option (A) bilkul sahi answer hai.",
    "shortcutTrick": "Heartwood = Dark, dead, non-conducting, mechanical support."
  },
  {
    "id": "rp-neet05-q140",
    "track": "NEET",
    "subject": "Biology",
    "chapterId": "neet-set05-140",
    "chapterName": "Cell Biology - Lysosomes Hydrolytic Enzymes",
    "ncertRef": "NCERT 2026-27 (Cell Biology - Lysosomes Hydrolytic Enzymes)",
    "yearTag": "NEET 2023",
    "format": "MCQ",
    "difficulty": "Moderate",
    "prompt": "Lysosomes are membrane-bound vesicular structures formed by the packaging in the Golgi apparatus. Their hydrolytic enzymes (hydrolases) are optimally active at:",
    "options": [
      "Acidic pH (approx pH 5.0)",
      "Basic pH (pH 8.5)",
      "Neutral pH (pH 7.0)",
      "Alkaline pH 10.0"
    ],
    "correctIndex": 0,
    "solutionSteps": [
      "Lysosomal vesicles contain acid hydrolases (lipases, proteases, carbohydrases, nucleases).",
      "A proton pump (H^+ ATPase) on the lysosomal membrane actively pumps H^+ into the lumen, maintaining an acidic pH (~5.0) optimal for enzyme activity."
    ],
    "hinglishMentorNote": "Lysosome ke enzymes ACIDIC pH (~5.0) par maximally active hote hain. Isliye Option (A) bilkul sahi answer hai.",
    "shortcutTrick": "Lysosome enzymes active at = Acidic pH (pH 5)."
  },
  {
    "id": "rp-neet05-q141",
    "track": "NEET",
    "subject": "Biology",
    "chapterId": "neet-set05-141",
    "chapterName": "Cell Cycle - Chiasmata Dissolution Diakinesis",
    "ncertRef": "NCERT 2026-27 (Cell Cycle - Chiasmata Dissolution Diakinesis)",
    "yearTag": "NEET 2020",
    "format": "MCQ",
    "difficulty": "Tough",
    "prompt": "The final stage of meiotic prophase I marked by the terminalization of chiasmata is:",
    "options": [
      "Diakinesis",
      "Diplotene",
      "Pachytene",
      "Zygotene"
    ],
    "correctIndex": 0,
    "solutionSteps": [
      "In diplotene, the synaptonemal complex dissolves and homologous chromosomes remain connected only at X-shaped chiasmata.",
      "In diakinesis (the final stage), chiasmata terminalize, chromosomes fully condense, and nucleolus and nuclear envelope disappear."
    ],
    "hinglishMentorNote": "Chiasmata ka terminalization Diakinesis stage me hota hai. Isliye Option (A) bilkul sahi answer hai.",
    "shortcutTrick": "Terminalization of chiasmata = Diakinesis."
  },
  {
    "id": "rp-neet05-q142",
    "track": "NEET",
    "subject": "Biology",
    "chapterId": "neet-set05-142",
    "chapterName": "Photosynthesis - Dark Reaction Location",
    "ncertRef": "NCERT 2026-27 (Photosynthesis - Dark Reaction Location)",
    "yearTag": "NEET 2021",
    "format": "MCQ",
    "difficulty": "Easy",
    "prompt": "The biosynthetic phase of photosynthesis (dark reactions / Calvin cycle) takes place in the:",
    "options": [
      "Stroma of the chloroplast",
      "Thylakoid lumen",
      "Granal thylakoid membrane",
      "Mitochondrial matrix"
    ],
    "correctIndex": 0,
    "solutionSteps": [
      "Light reactions take place in the thylakoid membranes where light is absorbed and ATP + NADPH are generated.",
      "Dark reactions (enzymatic fixation of CO2 into carbohydrates by RuBisCO) take place in the stroma of chloroplasts."
    ],
    "hinglishMentorNote": "Light reaction thylakoid membrane me hoti hai aur Dark reaction Stroma me hoti hai. Isliye Option (A) bilkul sahi answer hai.",
    "shortcutTrick": "Dark reaction = Stroma of chloroplast."
  },
  {
    "id": "rp-neet05-q143",
    "track": "NEET",
    "subject": "Biology",
    "chapterId": "neet-set05-143",
    "chapterName": "Respiration - Anaerobic Fermentation End Products",
    "ncertRef": "NCERT 2026-27 (Respiration - Anaerobic Fermentation End Products)",
    "yearTag": "NEET 2022",
    "format": "MCQ",
    "difficulty": "Moderate",
    "prompt": "In yeast fermentation under anaerobic conditions, pyruvic acid is converted into:",
    "options": [
      "Ethanol and CO2 by pyruvate decarboxylase and alcohol dehydrogenase",
      "Lactic acid and CO2",
      "Citric acid and ATP",
      "Acetyl CoA directly"
    ],
    "correctIndex": 0,
    "solutionSteps": [
      "NCERT Respiration in Plants: In alcoholic fermentation by yeast under anaerobic conditions, pyruvic acid is converted into ethanol and CO2.",
      "This pathway is catalyzed sequentially by the enzymes pyruvate decarboxylase (releasing CO2) and alcohol dehydrogenase (reducing acetaldehyde to ethanol via NADH)."
    ],
    "hinglishMentorNote": "Yeast fermentation me pyruvate decarboxylase aur alcohol dehydrogenase milkar pyruvic acid ko Ethanol aur CO2 me badalte hain. Isliye Option (A) bilkul sahi hai.",
    "shortcutTrick": "Yeast fermentation = Ethanol + CO2 (Decarboxylase + Dehydrogenase)."
  },
  {
    "id": "rp-neet05-q144",
    "track": "NEET",
    "subject": "Biology",
    "chapterId": "neet-set05-144",
    "chapterName": "Plant Growth - Differentiation Dedifferentiation",
    "ncertRef": "NCERT 2026-27 (Plant Growth - Differentiation Dedifferentiation)",
    "yearTag": "NEET 2020",
    "format": "MCQ",
    "difficulty": "Tough",
    "prompt": "The formation of interfascicular cambium and cork cambium (phellogen) from fully differentiated living parenchyma cells is an example of:",
    "options": [
      "Dedifferentiation",
      "Differentiation",
      "Redifferentiation",
      "Senescence"
    ],
    "correctIndex": 0,
    "solutionSteps": [
      "Differentiation: meristematic cells mature to perform specific functions.",
      "Dedifferentiation: fully differentiated mature living cells regain the capacity to divide (e.g. parenchyma forming interfascicular cambium).",
      "Redifferentiation: tissues formed by dedifferentiated meristems mature again (e.g. secondary xylem, secondary phloem, cork)."
    ],
    "hinglishMentorNote": "Differentiated parenchyma cells ka wapas meristematic banna Dedifferentiation kehlata hai. Isliye Option (A) bilkul sahi answer hai.",
    "shortcutTrick": "Parenchyma -> Cambium = Dedifferentiation."
  },
  {
    "id": "rp-neet05-q145",
    "track": "NEET",
    "subject": "Biology",
    "chapterId": "neet-set05-145",
    "chapterName": "Reproduction in Plants - Wind Pollination Anemophily",
    "ncertRef": "NCERT 2026-27 (Reproduction in Plants - Wind Pollination Anemophily)",
    "yearTag": "NEET 2021",
    "format": "MCQ",
    "difficulty": "Easy",
    "prompt": "Flowers pollinated by wind (anemophilous flowers, e.g. grasses, maize) typically possess:",
    "options": [
      "Feathery stigma, exposed stamens, light and non-sticky pollen grains, and single ovule per ovary",
      "Large colorful showy petals with nectar",
      "Sticky spiny heavy pollen grains",
      "Strong fragrant odor"
    ],
    "correctIndex": 0,
    "solutionSteps": [
      "Wind-pollinated flowers have light, non-sticky pollen grains so they can be transported in air currents.",
      "They possess well-exposed stamens and large, feathery stigmas to trap airborne pollen grains, with no nectar or fragrant petals."
    ],
    "hinglishMentorNote": "Wind pollinated flowers me feathery stigma aur light non-sticky pollen grains hote hain. Isliye Option (A) bilkul sahi answer hai.",
    "shortcutTrick": "Anemophily = Feathery stigma + Light non-sticky pollen."
  },
  {
    "id": "rp-neet05-q146",
    "track": "NEET",
    "subject": "Biology",
    "chapterId": "neet-set05-146",
    "chapterName": "Genetics - Polygenic Inheritance Human Skin Color",
    "ncertRef": "NCERT 2026-27 (Genetics - Polygenic Inheritance Human Skin Color)",
    "yearTag": "NEET 2023",
    "format": "MCQ",
    "difficulty": "Moderate",
    "prompt": "Human skin color is controlled by three genes (A, B, C) with additive effects. This pattern of inheritance is called:",
    "options": [
      "Polygenic inheritance",
      "Pleiotropy",
      "Co-dominance",
      "Multiple allelism"
    ],
    "correctIndex": 0,
    "solutionSteps": [
      "In polygenic inheritance, traits are controlled by three or more genes, and the phenotype reflects the cumulative/additive contribution of each dominant allele (e.g. skin color, human height).",
      "Pleiotropy is where one gene influences multiple unrelated phenotypic traits."
    ],
    "hinglishMentorNote": "Human skin color Polygenic inheritance ka classic example hai (additive effect). Isliye Option (A) bilkul sahi answer hai.",
    "shortcutTrick": "Skin color = Polygenic inheritance."
  },
  {
    "id": "rp-neet05-q147",
    "track": "NEET",
    "subject": "Biology",
    "chapterId": "neet-set05-147",
    "chapterName": "Molecular Genetics - Transcription Unit Promoter Location",
    "ncertRef": "NCERT 2026-27 (Molecular Genetics - Transcription Unit Promoter Location)",
    "yearTag": "NEET 2020",
    "format": "MCQ",
    "difficulty": "Tough",
    "prompt": "In a transcription unit on DNA, the promoter region is located towards the:",
    "options": [
      "5'-end (upstream) of the coding strand",
      "3'-end (downstream) of the coding strand",
      "3'-end of the template strand",
      "Inside the structural gene"
    ],
    "correctIndex": 0,
    "solutionSteps": [
      "By convention, all reference points in a transcription unit are defined with respect to the CODING strand (5' -> 3').",
      "The promoter is located towards the 5'-end (upstream) of the coding strand where RNA polymerase binds.",
      "The terminator is located towards the 3'-end (downstream) of the coding strand."
    ],
    "hinglishMentorNote": "Promoter coding strand ke 5'-end (upstream) par located hota hai. Isliye Option (A) bilkul sahi answer hai.",
    "shortcutTrick": "Promoter = 5'-end (upstream) of coding strand."
  },
  {
    "id": "rp-neet05-q148",
    "track": "NEET",
    "subject": "Biology",
    "chapterId": "neet-set05-148",
    "chapterName": "Biotechnology - Bioreactor Sparger Function",
    "ncertRef": "NCERT 2026-27 (Biotechnology - Bioreactor Sparger Function)",
    "yearTag": "NEET 2021",
    "format": "MCQ",
    "difficulty": "Easy",
    "prompt": "In a sparged stirred-tank bioreactor, the sparger is specifically designed to:",
    "options": [
      "Bubble sterile air through the culture medium to ensure proper oxygen availability",
      "Control the temperature of the culture",
      "Regulate the pH by adding acid or alkali",
      "Harvest the product continuously"
    ],
    "correctIndex": 0,
    "solutionSteps": [
      "A sparged stirred-tank bioreactor has a porous sparger tube through which sterile air or oxygen is bubbled.",
      "This dramatically increases the gas-liquid contact area, facilitating oxygen transfer to aerobic microorganisms."
    ],
    "hinglishMentorNote": "Bioreactor me sparger ka kaam sterile air bubble karke oxygen transfer badhana hota hai. Isliye Option (A) bilkul sahi answer hai.",
    "shortcutTrick": "Sparger = Sterile air bubbles for oxygen availability."
  },
  {
    "id": "rp-neet05-q149",
    "track": "NEET",
    "subject": "Biology",
    "chapterId": "neet-set05-149",
    "chapterName": "Ecology - Endoparasitism vs Ectoparasitism",
    "ncertRef": "NCERT 2026-27 (Ecology - Endoparasitism vs Ectoparasitism)",
    "yearTag": "NEET 2022",
    "format": "MCQ",
    "difficulty": "Moderate",
    "prompt": "In comparison to free-living organisms, endoparasites (like liver fluke and tapeworm) exhibit which evolutionary adaptations?",
    "options": [
      "Loss of unnecessary sense organs, presence of adhesive suckers, and exceptionally high reproductive capacity",
      "Well-developed digestive system and wings",
      "Complex eyes and fast locomotion",
      "Low reproductive capacity"
    ],
    "correctIndex": 0,
    "solutionSteps": [
      "Endoparasites live inside the host body.",
      "They show loss of unnecessary sense organs, presence of suckers or hooks for anchorage, loss of digestive system (absorbing nutrients through body surface), and enormously high reproductive capacity."
    ],
    "hinglishMentorNote": "Parasites me sense organs reduce ho jaate hain aur reproductive capacity bahut high hoti hai. Isliye Option (A) bilkul sahi answer hai.",
    "shortcutTrick": "Parasites = Suckers + High reproductive capacity."
  },
  {
    "id": "rp-neet05-q150",
    "track": "NEET",
    "subject": "Biology",
    "chapterId": "neet-set05-150",
    "chapterName": "Ecology - Secondary Succession Speed",
    "ncertRef": "NCERT 2026-27 (Ecology - Secondary Succession Speed)",
    "yearTag": "NEET 2020",
    "format": "MCQ",
    "difficulty": "Tough",
    "prompt": "Secondary ecological succession (e.g. on abandoned farmland or burnt forest) proceeds MUCH FASTER than primary succession because:",
    "options": [
      "Soil or sediment is already present along with seeds and vegetative propagules",
      "There are no herbivores present",
      "Water is available in unlimited amounts",
      "Pioneer species do not need to colonize"
    ],
    "correctIndex": 0,
    "solutionSteps": [
      "Primary succession starts on sterile bare rock or new lava where no soil exists, requiring centuries for soil formation.",
      "Secondary succession occurs on sites where previous vegetation was destroyed but soil, humus, seeds, and underground rhizomes already persist, allowing rapid re-establishment."
    ],
    "hinglishMentorNote": "Secondary succession fast hota hai kyunki wahan soil aur seeds pehle se present hote hain. Isliye Option (A) bilkul sahi answer hai.",
    "shortcutTrick": "Secondary succession is faster = Soil already present."
  },
  {
    "id": "rp-neet05-q151",
    "track": "NEET",
    "subject": "Biology",
    "chapterId": "neet-set05-151",
    "chapterName": "Animal Kingdom - Choanocytes Collar Cells",
    "ncertRef": "NCERT 2026-27 (Animal Kingdom - Choanocytes Collar Cells)",
    "yearTag": "NEET 2020",
    "format": "MCQ",
    "difficulty": "Easy",
    "prompt": "Flagellated collar cells called choanocytes that line the spongocoel and radial canals are distinctive features of phylum:",
    "options": [
      "Porifera (Sponges)",
      "Coelenterata",
      "Ctenophora",
      "Platyhelminthes"
    ],
    "correctIndex": 0,
    "solutionSteps": [
      "Choanocytes (collar cells) line the interior spongocoel and water canals of sponges.",
      "Their beating flagella create water currents that draw food particles and oxygen into the sponge through ostia."
    ],
    "hinglishMentorNote": "Choanocytes (collar cells) Porifera ka exclusive hallmark feature hain. Isliye Option (A) bilkul sahi answer hai.",
    "shortcutTrick": "Choanocytes = Porifera."
  },
  {
    "id": "rp-neet05-q152",
    "track": "NEET",
    "subject": "Biology",
    "chapterId": "neet-set05-152",
    "chapterName": "Animal Kingdom - Bioluminescence in Ctenophora",
    "ncertRef": "NCERT 2026-27 (Animal Kingdom - Bioluminescence in Ctenophora)",
    "yearTag": "NEET 2021",
    "format": "MCQ",
    "difficulty": "Moderate",
    "prompt": "The property of a living organism to emit light (bioluminescence) is well-marked and universally observed in:",
    "options": [
      "Ctenophora (Comb jellies, e.g. Pleurobrachia and Ctenoplana)",
      "Platyhelminthes",
      "Porifera",
      "Cnidaria exclusively"
    ],
    "correctIndex": 0,
    "solutionSteps": [
      "Ctenophores (comb jellies) are exclusively marine organisms characterized by 8 external rows of ciliated comb plates for locomotion.",
      "Bioluminescence (emission of cold light) is well-marked in all ctenophores."
    ],
    "hinglishMentorNote": "Bioluminescence Ctenophora (Pleurobrachia, Ctenoplana) ka trademark feature hai. Isliye Option (A) bilkul sahi answer hai.",
    "shortcutTrick": "Bioluminescence = Ctenophora."
  },
  {
    "id": "rp-neet05-q153",
    "track": "NEET",
    "subject": "Biology",
    "chapterId": "neet-set05-153",
    "chapterName": "Animal Kingdom - Radula Rasping Organ",
    "ncertRef": "NCERT 2026-27 (Animal Kingdom - Radula Rasping Organ)",
    "yearTag": "NEET 2022",
    "format": "MCQ",
    "difficulty": "Tough",
    "prompt": "In phylum Mollusca (e.g. Pila, Sepia), the mouth contains a file-like rasping organ used for feeding called the:",
    "options": [
      "Radula",
      "Statocyst",
      "Ctenidium",
      "Osphradium"
    ],
    "correctIndex": 0,
    "solutionSteps": [
      "The mouth of molluscs contains a chitinous ribbon with transverse rows of microscopic teeth called the radula.",
      "It acts like a file to rasp and scrape algae and plant food from surfaces."
    ],
    "hinglishMentorNote": "Mollusca me feeding ke liye file-like rasping organ Radula hota hai. Isliye Option (A) bilkul sahi answer hai.",
    "shortcutTrick": "Rasping organ in molluscs = Radula."
  },
  {
    "id": "rp-neet05-q154",
    "track": "NEET",
    "subject": "Biology",
    "chapterId": "neet-set05-154",
    "chapterName": "Structural Organisation - Simple Squamous Diffusion",
    "ncertRef": "NCERT 2026-27 (Structural Organisation - Simple Squamous Diffusion)",
    "yearTag": "NEET 2020",
    "format": "MCQ",
    "difficulty": "Easy",
    "prompt": "A single thin layer of flattened cells with irregular boundaries, specialized for filtration and diffusion, is found in the:",
    "options": [
      "Walls of blood vessels and air sacs (alveoli) of lungs",
      "Lining of stomach",
      "Fallopian tubes",
      "Ducts of salivary glands"
    ],
    "correctIndex": 0,
    "solutionSteps": [
      "Squamous epithelium consists of a single layer of flattened polygonal cells.",
      "It forms a minimal barrier for passive diffusion, located in lung alveoli and capillary endothelium."
    ],
    "hinglishMentorNote": "Squamous epithelium diffusion boundaries banata hai: Alveoli aur Blood vessel walls me. Isliye Option (A) bilkul sahi answer hai.",
    "shortcutTrick": "Diffusion boundary = Squamous epithelium."
  },
  {
    "id": "rp-neet05-q155",
    "track": "NEET",
    "subject": "Biology",
    "chapterId": "neet-set05-155",
    "chapterName": "Structural Organisation - Dense Irregular Connective Skin",
    "ncertRef": "NCERT 2026-27 (Structural Organisation - Dense Irregular Connective Skin)",
    "yearTag": "NEET 2021",
    "format": "MCQ",
    "difficulty": "Moderate",
    "prompt": "Dense irregular connective tissue with fibroblasts and many collagen fibers oriented in various directions is characteristically present in the:",
    "options": [
      "Dermis of the skin",
      "Tendons",
      "Ligaments",
      "Bone marrow"
    ],
    "correctIndex": 0,
    "solutionSteps": [
      "Dense regular tissue (tendons, ligaments) has parallel bundles of fibers.",
      "Dense irregular connective tissue has collagen fibers interwoven in multiple directions to resist tensile stresses from various angles, present in the dermis of skin."
    ],
    "hinglishMentorNote": "Skin ki dermis me Dense irregular connective tissue hota hai. Isliye Option (A) bilkul sahi answer hai.",
    "shortcutTrick": "Skin dermis = Dense irregular tissue."
  },
  {
    "id": "rp-neet05-q156",
    "track": "NEET",
    "subject": "Biology",
    "chapterId": "neet-set05-156",
    "chapterName": "Breathing - Inspiratory Capacity IC Formula",
    "ncertRef": "NCERT 2026-27 (Breathing - Inspiratory Capacity IC Formula)",
    "yearTag": "NEET 2021",
    "format": "MCQ",
    "difficulty": "Tough",
    "prompt": "The total volume of air a person can inspire after a normal quiet expiration (Inspiratory Capacity, IC) is given by:",
    "options": [
      "TV + IRV (Tidal Volume + Inspiratory Reserve Volume, approx 3000–3500 mL)",
      "TV + ERV",
      "IRV + ERV",
      "TLC - RV"
    ],
    "correctIndex": 0,
    "solutionSteps": [
      "Inspiratory Capacity (IC) is the maximum volume of air inspired after a normal expiration.",
      "IC = Tidal Volume (TV ~ 500 mL) + Inspiratory Reserve Volume (IRV ~ 2500-3000 mL) = 3000 to 3500 mL."
    ],
    "hinglishMentorNote": "Inspiratory Capacity (IC) = TV + IRV (lagbhag 3000-3500 mL). Isliye Option (A) bilkul sahi answer hai.",
    "shortcutTrick": "IC = TV + IRV."
  },
  {
    "id": "rp-neet05-q157",
    "track": "NEET",
    "subject": "Biology",
    "chapterId": "neet-set05-157",
    "chapterName": "Breathing - Oxygen Hemoglobin Dissociation Shift Right",
    "ncertRef": "NCERT 2026-27 (Breathing - Oxygen Hemoglobin Dissociation Shift Right)",
    "yearTag": "NEET 2020",
    "format": "MCQ",
    "difficulty": "Easy",
    "prompt": "The oxygen-hemoglobin dissociation curve shifts to the RIGHT (promoting O2 dissociation in tissues) under which physiological conditions?",
    "options": [
      "High pCO2, low pH (high H^+), and high temperature (Bohr effect)",
      "Low pCO2, high pH, and low temperature",
      "High pO2 and low H^+",
      "High pH and low 2,3-BPG"
    ],
    "correctIndex": 0,
    "solutionSteps": [
      "In actively respiring metabolizing tissues, pCO2 is high, lactic acid lowers pH (high H^+), and temperature is elevated.",
      "These factors decrease the affinity of hemoglobin for oxygen, shifting the dissociation curve to the right (Bohr effect) and unloading O2 to tissues."
    ],
    "hinglishMentorNote": "Curve right shift kab hota hai: High CO2, High H+ (low pH), High temperature par (tissues me O2 chhodne ke liye). Isliye Option (A) bilkul sahi answer hai.",
    "shortcutTrick": "Right shift = High pCO2, Low pH, High T (Bohr effect)."
  },
  {
    "id": "rp-neet05-q158",
    "track": "NEET",
    "subject": "Biology",
    "chapterId": "neet-set05-158",
    "chapterName": "Circulation - ABO Universal Donor",
    "ncertRef": "NCERT 2026-27 (Circulation - ABO Universal Donor)",
    "yearTag": "NEET 2021",
    "format": "MCQ",
    "difficulty": "Moderate",
    "prompt": "In the ABO blood group system, an individual with blood group O Rh-negative (O^-) is considered a universal donor because their RBCs:",
    "options": [
      "Lack both A and B surface antigens as well as Rh antigen",
      "Lack both anti-A and anti-B antibodies",
      "Have both A and B antigens",
      "Contain high concentration of fibrinogen"
    ],
    "correctIndex": 0,
    "solutionSteps": [
      "Blood group O RBCs carry neither A nor B antigens on their membrane.",
      "Rh-negative RBCs also lack the D (Rh) antigen.",
      "When transfused, these RBCs will not be agglutinated by anti-A, anti-B, or anti-Rh antibodies present in any recipient plasma, making O^- the universal donor."
    ],
    "hinglishMentorNote": "O negative me koi antigen (A, B ya Rh) nahi hota, isliye ise Universal Donor kehte hain. Isliye Option (A) bilkul sahi answer hai.",
    "shortcutTrick": "Universal donor = O negative (no antigens)."
  },
  {
    "id": "rp-neet05-q159",
    "track": "NEET",
    "subject": "Biology",
    "chapterId": "neet-set05-159",
    "chapterName": "Circulation - SA Node Pacemaker",
    "ncertRef": "NCERT 2026-27 (Circulation - SA Node Pacemaker)",
    "yearTag": "NEET 2023",
    "format": "MCQ",
    "difficulty": "Tough",
    "prompt": "The Sino-Atrial (SA) node is called the natural pacemaker of the human heart because it:",
    "options": [
      "Generates the maximum number of action potentials (70–75 per minute) and initiates rhythmic contraction",
      "Conducts impulses to ventricles directly without delay",
      "Prevents backflow of blood into atria",
      "Controls coronary blood flow"
    ],
    "correctIndex": 0,
    "solutionSteps": [
      "The SA node possesses the highest intrinsic rate of self-excitation (auto-rhythmicity), firing 70-75 action potentials per minute.",
      "It sets the pace of cardiac contraction and is therefore designated the natural pacemaker."
    ],
    "hinglishMentorNote": "SA node 70-75 impulses per minute generate karta hai, isliye ise heart ka Pacemaker kehte hain. Isliye Option (A) bilkul sahi answer hai.",
    "shortcutTrick": "Pacemaker = SA node (70-75 / min)."
  },
  {
    "id": "rp-neet05-q160",
    "track": "NEET",
    "subject": "Biology",
    "chapterId": "neet-set05-160",
    "chapterName": "Excretion - PCT Maximum Reabsorption",
    "ncertRef": "NCERT 2026-27 (Excretion - PCT Maximum Reabsorption)",
    "yearTag": "NEET 2020",
    "format": "MCQ",
    "difficulty": "Easy",
    "prompt": "In the human nephron, nearly 70–80% of electrolytes and water along with 100% of glucose and amino acids are reabsorbed in the:",
    "options": [
      "Proximal Convoluted Tubule (PCT)",
      "Distal Convoluted Tubule (DCT)",
      "Descending limb of Loop of Henle",
      "Collecting duct"
    ],
    "correctIndex": 0,
    "solutionSteps": [
      "PCT is lined by simple cuboidal brush border epithelium which dramatically increases surface area for reabsorption.",
      "Nearly 70-80% of filtered electrolytes and water, and all essential nutrients (glucose, amino acids) are actively reabsorbed here."
    ],
    "hinglishMentorNote": "Nephron me 70-80% water aur electrolytes ka maximum reabsorption PCT me hota hai. Isliye Option (A) bilkul sahi answer hai.",
    "shortcutTrick": "Max reabsorption (70-80%) = PCT."
  },
  {
    "id": "rp-neet05-q161",
    "track": "NEET",
    "subject": "Biology",
    "chapterId": "neet-set05-161",
    "chapterName": "Excretion - Hemodialyzer Fluid Composition",
    "ncertRef": "NCERT 2026-27 (Excretion - Hemodialyzer Fluid Composition)",
    "yearTag": "NEET 2022",
    "format": "MCQ",
    "difficulty": "Moderate",
    "prompt": "In a patient undergoing hemodialysis with an artificial kidney, the dialyzing fluid has the exact same composition as normal plasma EXCEPT that it:",
    "options": [
      "Completely lacks nitrogenous waste products (urea and uric acid)",
      "Contains high concentration of urea",
      "Lacks all electrolytes",
      "Has double the concentration of glucose"
    ],
    "correctIndex": 0,
    "solutionSteps": [
      "The dialyzing fluid has the same mineral and electrolyte composition as healthy plasma except that it contains NO nitrogenous wastes.",
      "This concentration gradient allows toxic urea and uric acid in patient blood to freely diffuse across the cellophane membrane into the dialyzing fluid."
    ],
    "hinglishMentorNote": "Dialyzing fluid me plasma jaisa sab kuch hota hai bas Nitrogenous wastes (urea) zero hote hain. Isliye Option (A) bilkul sahi answer hai.",
    "shortcutTrick": "Dialyzing fluid = No urea (nitrogenous wastes absent)."
  },
  {
    "id": "rp-neet05-q162",
    "track": "NEET",
    "subject": "Biology",
    "chapterId": "neet-set05-162",
    "chapterName": "Locomotion - True Ribs Count",
    "ncertRef": "NCERT 2026-27 (Locomotion - True Ribs Count)",
    "yearTag": "NEET 2022",
    "format": "MCQ",
    "difficulty": "Tough",
    "prompt": "In the human thoracic cage, the first 7 pairs of ribs (ribs 1 to 7) are called true ribs (vertebrosternal ribs) because they:",
    "options": [
      "Attach dorsally to thoracic vertebrae and ventrally to the sternum via hyaline costal cartilage",
      "Do not attach to the sternum at all",
      "Attach to the 7th rib instead of sternum",
      "Are completely floating without cartilage"
    ],
    "correctIndex": 0,
    "solutionSteps": [
      "Pairs 1-7: True ribs (attached dorsally to thoracic vertebrae and ventrally connected to sternum with hyaline cartilage).",
      "Pairs 8, 9, 10: Vertebrochondral (false) ribs (join costal cartilage of 7th rib).",
      "Pairs 11, 12: Floating ribs (not attached ventrally)."
    ],
    "hinglishMentorNote": "Pehle 7 pairs True ribs hote hain jo direct sternum se jude hote hain. Isliye Option (A) bilkul sahi answer hai.",
    "shortcutTrick": "Pairs 1-7 = True ribs."
  },
  {
    "id": "rp-neet05-q163",
    "track": "NEET",
    "subject": "Biology",
    "chapterId": "neet-set05-163",
    "chapterName": "Locomotion - Gouty Arthritis Urate",
    "ncertRef": "NCERT 2026-27 (Locomotion - Gouty Arthritis Urate)",
    "yearTag": "NEET 2020",
    "format": "MCQ",
    "difficulty": "Easy",
    "prompt": "Gout is a painful condition of joints resulting from the accumulation of:",
    "options": [
      "Uric acid crystals in synovial joints",
      "Calcium carbonate crystals",
      "Lactic acid in muscles",
      "Cholesterol plaques"
    ],
    "correctIndex": 0,
    "solutionSteps": [
      "Gout is caused by high serum uric acid levels (hyperuricemia).",
      "Uric acid precipitates as sharp needle-shaped monosodium urate crystals in joint cavities, triggering severe acute inflammatory arthritis."
    ],
    "hinglishMentorNote": "Gout me joints me Uric acid crystals jama ho jaate hain. Isliye Option (A) bilkul sahi answer hai.",
    "shortcutTrick": "Gout = Uric acid crystals."
  },
  {
    "id": "rp-neet05-q164",
    "track": "NEET",
    "subject": "Biology",
    "chapterId": "neet-set05-164",
    "chapterName": "Neural Control - Synaptic Vesicles Neurotransmitter",
    "ncertRef": "NCERT 2026-27 (Neural Control - Synaptic Vesicles Neurotransmitter)",
    "yearTag": "NEET 2021",
    "format": "MCQ",
    "difficulty": "Moderate",
    "prompt": "At a chemical synapse, when an action potential reaches the axon terminal, it triggers the influx of which ions to cause exocytosis of acetylcholine neurotransmitter into the synaptic cleft?",
    "options": [
      "Calcium ions (Ca^2+)",
      "Sodium ions (Na^+)",
      "Potassium ions (K^+)",
      "Chloride ions (Cl^-)"
    ],
    "correctIndex": 0,
    "solutionSteps": [
      "Depolarization of axon terminal opens voltage-gated Ca^2+ channels.",
      "Influx of Ca^2+ ions stimulates synaptic vesicles to fuse with the pre-synaptic membrane, releasing neurotransmitters (e.g. acetylcholine) into the synaptic cleft by exocytosis."
    ],
    "hinglishMentorNote": "Axon terminal par Calcium (Ca2+) influx se synaptic vesicles se neurotransmitter release hota hai. Isliye Option (A) bilkul sahi answer hai.",
    "shortcutTrick": "Neurotransmitter release = Ca2+ influx."
  },
  {
    "id": "rp-neet05-q165",
    "track": "NEET",
    "subject": "Biology",
    "chapterId": "neet-set05-165",
    "chapterName": "Chemical Coordination - Glucagon Hyperglycemic Hormone",
    "ncertRef": "NCERT 2026-27 (Chemical Coordination - Glucagon Hyperglycemic Hormone)",
    "yearTag": "NEET 2023",
    "format": "MCQ",
    "difficulty": "Tough",
    "prompt": "Glucagon secreted by alpha-cells of the islets of Langerhans acts as a hyperglycemic hormone primarily by stimulating:",
    "options": [
      "Glycogenolysis and gluconeogenesis in hepatocytes",
      "Glycogenesis in liver cells",
      "Glucose uptake by adipocytes and muscle cells",
      "Conversion of glucose to fatty acids"
    ],
    "correctIndex": 0,
    "solutionSteps": [
      "Glucagon acts on liver cells (hepatocytes) to stimulate glycogen breakdown into glucose (glycogenolysis) and synthesis of glucose from non-carbohydrates (gluconeogenesis).",
      "It reduces cellular glucose uptake, leading to elevated blood glucose (hyperglycemia). Insulin does the exact opposite."
    ],
    "hinglishMentorNote": "Glucagon liver me Glycogenolysis aur Gluconeogenesis stimulate karke blood sugar badhata hai. Isliye Option (A) bilkul sahi answer hai.",
    "shortcutTrick": "Glucagon = Stimulates Glycogenolysis & Gluconeogenesis."
  },
  {
    "id": "rp-neet05-q166",
    "track": "NEET",
    "subject": "Biology",
    "chapterId": "neet-set05-166",
    "chapterName": "Chemical Coordination - Addison Disease Adrenal Cortex",
    "ncertRef": "NCERT 2026-27 (Chemical Coordination - Addison Disease Adrenal Cortex)",
    "yearTag": "NEET 2020",
    "format": "MCQ",
    "difficulty": "Easy",
    "prompt": "Underproduction of hormones by the adrenal cortex (hypoadrenalism) alters carbohydrate metabolism, causing severe weakness, fatigue, and hyperpigmentation, known as:",
    "options": [
      "Addison disease",
      "Cushing syndrome",
      "Grave disease",
      "Diabetes insipidus"
    ],
    "correctIndex": 0,
    "solutionSteps": [
      "Underproduction (hyposecretion) of glucocorticoids (cortisol) and mineralocorticoids (aldosterone) due to adrenal cortex atrophy causes Addison disease.",
      "Features include weakness, hypoglycemia, low BP, dehydration, and bronze skin pigmentation."
    ],
    "hinglishMentorNote": "Adrenal cortex ke hormones ki kami se Addison disease hoti hai. Isliye Option (A) bilkul sahi answer hai.",
    "shortcutTrick": "Adrenal cortex deficiency = Addison disease."
  },
  {
    "id": "rp-neet05-q167",
    "track": "NEET",
    "subject": "Biology",
    "chapterId": "neet-set05-167",
    "chapterName": "Human Reproduction - Sertoli Cells Function",
    "ncertRef": "NCERT 2026-27 (Human Reproduction - Sertoli Cells Function)",
    "yearTag": "NEET 2021",
    "format": "MCQ",
    "difficulty": "Moderate",
    "prompt": "In the male reproductive system, Sertoli cells (nurse cells) present inside seminiferous tubules are essential for:",
    "options": [
      "Providing nutrition to developing germ cells and secreting androgen binding protein (ABP) and inhibin",
      "Synthesizing testosterone under LH stimulation",
      "Secreting seminal fluid enzymes",
      "Producing spermatozoa directly by meiosis"
    ],
    "correctIndex": 0,
    "solutionSteps": [
      "Sertoli cells line seminiferous tubules alongside spermatogonia.",
      "They nourish developing spermatocytes and spermatids, form the blood-testis barrier, and secrete inhibin and ABP under the influence of FSH."
    ],
    "hinglishMentorNote": "Sertoli cells developing sperms ko nutrition deti hain (Nurse cells). Isliye Option (A) bilkul sahi answer hai.",
    "shortcutTrick": "Sertoli cells = Nourish germ cells (Nurse cells)."
  },
  {
    "id": "rp-neet05-q168",
    "track": "NEET",
    "subject": "Biology",
    "chapterId": "neet-set05-168",
    "chapterName": "Human Reproduction - Sperm Middle Piece Nebenkern",
    "ncertRef": "NCERT 2026-27 (Human Reproduction - Sperm Middle Piece Nebenkern)",
    "yearTag": "NEET 2020",
    "format": "MCQ",
    "difficulty": "Tough",
    "prompt": "The middle piece of a human spermatozoon contains numerous spiral mitochondria (Nebenkern) whose primary function is to:",
    "options": [
      "Produce ATP energy to power tail motility essential for fertilization",
      "Digest the zona pellucida of the ovum",
      "Provide genetic information to zygote",
      "Guide the sperm towards chemical attractants"
    ],
    "correctIndex": 0,
    "solutionSteps": [
      "The middle piece of sperm possesses numerous mitochondria arranged spirally around the axial filament (Nebenkern).",
      "They generate energy (ATP) for the movement of the tail that facilitates sperm motility essential for reaching and fertilizing the ovum."
    ],
    "hinglishMentorNote": "Sperm ke middle piece me spiral mitochondria hote hain jo sperm tail ko motility ke liye ATP dete hain. Isliye Option (A) bilkul sahi answer hai.",
    "shortcutTrick": "Sperm middle piece = Mitochondria producing ATP for motility."
  },
  {
    "id": "rp-neet05-q169",
    "track": "NEET",
    "subject": "Biology",
    "chapterId": "neet-set05-169",
    "chapterName": "Human Reproduction - Cleavage Blastocyst Implantation",
    "ncertRef": "NCERT 2026-27 (Human Reproduction - Cleavage Blastocyst Implantation)",
    "yearTag": "NEET 2020",
    "format": "MCQ",
    "difficulty": "Easy",
    "prompt": "In human embryonic development, the stage that implants into the endometrium of the uterus about 7 days after fertilization is the:",
    "options": [
      "Blastocyst (blastula with inner cell mass and trophoblast)",
      "Morula",
      "Gastrula",
      "Zygote"
    ],
    "correctIndex": 0,
    "solutionSteps": [
      "Mitotic cleavage produces morula (8-16 cells) which transforms into a blastocyst with an outer layer called trophoblast and an inner cell mass.",
      "The trophoblast layer attaches to the endometrial epithelium, embedding the blastocyst into the uterine wall (implantation)."
    ],
    "hinglishMentorNote": "Uterus ke endometrium me Implantation Blastocyst stage me hota hai. Isliye Option (A) bilkul sahi answer hai.",
    "shortcutTrick": "Implantation stage = Blastocyst."
  },
  {
    "id": "rp-neet05-q170",
    "track": "NEET",
    "subject": "Biology",
    "chapterId": "neet-set05-170",
    "chapterName": "Reproductive Health - MTP Act Legal Limit",
    "ncertRef": "NCERT 2026-27 (Reproductive Health - MTP Act Legal Limit)",
    "yearTag": "NEET 2021",
    "format": "MCQ",
    "difficulty": "Moderate",
    "prompt": "Medical Termination of Pregnancy (MTP / induced abortion) is considered relatively safe during which period of pregnancy?",
    "options": [
      "First trimester (up to 12 weeks of pregnancy)",
      "Second trimester (13 to 24 weeks)",
      "Third trimester",
      "Any time before 32 weeks"
    ],
    "correctIndex": 0,
    "solutionSteps": [
      "MTP is considered relatively safe during the first trimester (up to 12 weeks).",
      "Second trimester abortions are much riskier to the mother health.",
      "Under the Medical Termination of Pregnancy (Amendment) Act 2021, MTP up to 20 weeks requires opinion of one registered medical practitioner."
    ],
    "hinglishMentorNote": "MTP pehle trimester (12 weeks) tak safe maani jaati hai. Isliye Option (A) bilkul sahi answer hai.",
    "shortcutTrick": "Safe MTP = First trimester (up to 12 weeks)."
  },
  {
    "id": "rp-neet05-q171",
    "track": "NEET",
    "subject": "Biology",
    "chapterId": "neet-set05-171",
    "chapterName": "Reproductive Health - Saheli CDRI Non-steroidal",
    "ncertRef": "NCERT 2026-27 (Reproductive Health - Saheli CDRI Non-steroidal)",
    "yearTag": "NEET 2023",
    "format": "MCQ",
    "difficulty": "Tough",
    "prompt": "Oral contraceptive pill \"Saheli\" is unique compared to conventional steroid birth control pills because it:",
    "options": [
      "Is non-steroidal (centchroman), taken once a week with very high contraceptive efficacy and minimal side effects",
      "Is taken daily for 21 days continuously",
      "Contains high doses of progesterone and estrogen",
      "Prevents pregnancy by killing sperms in the vagina"
    ],
    "correctIndex": 0,
    "solutionSteps": [
      "Saheli was developed by CDRI Lucknow.",
      "It contains centchroman, a selective estrogen receptor modulator that prevents implantation.",
      "It is completely non-steroidal, taken once a week after initial loading, with minimal adverse systemic effects."
    ],
    "hinglishMentorNote": "Saheli non-steroidal once-a-week pill hai CDRI Lucknow dwara develop ki gayi. Isliye Option (A) bilkul sahi answer hai.",
    "shortcutTrick": "Saheli = Once-a-week non-steroidal pill."
  },
  {
    "id": "rp-neet05-q172",
    "track": "NEET",
    "subject": "Biology",
    "chapterId": "neet-set05-172",
    "chapterName": "Evolution - Analogous Organs Convergent Evolution",
    "ncertRef": "NCERT 2026-27 (Evolution - Analogous Organs Convergent Evolution)",
    "yearTag": "NEET 2020",
    "format": "MCQ",
    "difficulty": "Easy",
    "prompt": "The eye of an octopus and the eye of a mammal, or wings of a butterfly and wings of a bird, are examples of:",
    "options": [
      "Analogous structures arising from convergent evolution",
      "Homologous structures from divergent evolution",
      "Vestigial organs",
      "Atavistic mutations"
    ],
    "correctIndex": 0,
    "solutionSteps": [
      "Analogous organs perform similar functions in different organisms but have evolved independently from different ancestral anatomical structures.",
      "They result from convergent evolution driven by adaptation to similar environmental challenges."
    ],
    "hinglishMentorNote": "Structure alag + Function same = Analogous organs (Convergent evolution). Isliye Option (A) bilkul sahi answer hai.",
    "shortcutTrick": "Different origin, same function = Analogous (Convergent)."
  },
  {
    "id": "rp-neet05-q173",
    "track": "NEET",
    "subject": "Biology",
    "chapterId": "neet-set05-173",
    "chapterName": "Evolution - Darwin Finches Adaptive Radiation",
    "ncertRef": "NCERT 2026-27 (Evolution - Darwin Finches Adaptive Radiation)",
    "yearTag": "NEET 2021",
    "format": "MCQ",
    "difficulty": "Moderate",
    "prompt": "The diverse species of finches observed by Charles Darwin on the Galapagos Islands with varied beaks adapted to different feeding habits illustrate:",
    "options": [
      "Adaptive radiation",
      "Saltation (single-step large mutation)",
      "Parallel evolution",
      "Convergent evolution"
    ],
    "correctIndex": 0,
    "solutionSteps": [
      "Starting from an original seed-eating ancestral stock, different finch varieties radiated to different ecological niches on the isolated archipelago, evolving vegetarian, insectivorous, and cactus-feeding beaks.",
      "This evolutionary diversification from a single ancestral point into varied habitats is called adaptive radiation."
    ],
    "hinglishMentorNote": "Darwin finches ek original ancestor se alag alag niches me radiate hui (Adaptive Radiation). Isliye Option (A) bilkul sahi answer hai.",
    "shortcutTrick": "Darwin finches = Adaptive radiation."
  },
  {
    "id": "rp-neet05-q174",
    "track": "NEET",
    "subject": "Biology",
    "chapterId": "neet-set05-174",
    "chapterName": "Evolution - Natural Selection Stabilizing Type",
    "ncertRef": "NCERT 2026-27 (Evolution - Natural Selection Stabilizing Type)",
    "yearTag": "NEET 2022",
    "format": "MCQ",
    "difficulty": "Tough",
    "prompt": "In a natural population, if natural selection favors intermediate phenotype variants over extreme variants, the selection type is called:",
    "options": [
      "Stabilizing selection (peak gets higher and narrower)",
      "Directional selection (peak shifts in one direction)",
      "Disruptive selection (two distinct peaks form)",
      "Balancing drift"
    ],
    "correctIndex": 0,
    "solutionSteps": [
      "Stabilizing selection favors individuals with mean/intermediate traits (e.g. human birth weight centered around 3-3.5 kg).",
      "Extreme phenotypes are eliminated, causing the distribution curve peak to become higher and narrower."
    ],
    "hinglishMentorNote": "Mean character ko favor karne wala selection Stabilizing selection kehlata hai. Isliye Option (A) bilkul sahi answer hai.",
    "shortcutTrick": "Favors mean phenotype = Stabilizing selection."
  },
  {
    "id": "rp-neet05-q175",
    "track": "NEET",
    "subject": "Biology",
    "chapterId": "neet-set05-175",
    "chapterName": "Human Health - Innate Immunity Barriers",
    "ncertRef": "NCERT 2026-27 (Human Health - Innate Immunity Barriers)",
    "yearTag": "NEET 2020",
    "format": "MCQ",
    "difficulty": "Easy",
    "prompt": "Mucus coating of the epithelium lining the respiratory, gastrointestinal, and urogenital tracts in humans acts as a:",
    "options": [
      "Physical barrier of innate immunity",
      "Physiological barrier",
      "Cellular barrier",
      "Cytokine barrier"
    ],
    "correctIndex": 0,
    "solutionSteps": [
      "Innate immunity barriers:",
      "1. Physical barriers: Skin on body, mucus coating of respiratory, GI, and urogenital tracts.",
      "2. Physiological barriers: Acid in stomach, saliva in mouth, tears from eyes.",
      "3. Cellular barriers: Polymorphonuclear leukocytes (PMNL), monocytes, natural killer cells.",
      "4. Cytokine barriers: Interferons."
    ],
    "hinglishMentorNote": "Skin aur Mucus coating PHYSICAL barriers of innate immunity me aate hain. Isliye Option (A) bilkul sahi answer hai.",
    "shortcutTrick": "Mucus lining = Physical barrier."
  },
  {
    "id": "rp-neet05-q176",
    "track": "NEET",
    "subject": "Biology",
    "chapterId": "neet-set05-176",
    "chapterName": "Human Health - Active vs Passive Immunity",
    "ncertRef": "NCERT 2026-27 (Human Health - Active vs Passive Immunity)",
    "yearTag": "NEET 2021",
    "format": "MCQ",
    "difficulty": "Moderate",
    "prompt": "Injecting pre-formed ready-made antibodies into a patient bitten by a venomous snake or exposed to tetanus toxoid provides:",
    "options": [
      "Artificial passive immunity",
      "Natural active immunity",
      "Artificial active immunity",
      "Natural passive immunity"
    ],
    "correctIndex": 0,
    "solutionSteps": [
      "When ready-made antibodies are directly administered to protect against fast-acting deadly toxins (anti-tetanus serum ATS, anti-venom), it confers immediate artificial passive immunity.",
      "Active immunity involves the host own immune system synthesizing antibodies in response to antigens."
    ],
    "hinglishMentorNote": "Pre-formed antibodies inject karna Passive immunity (artificial) kehlata hai. Isliye Option (A) bilkul sahi answer hai.",
    "shortcutTrick": "Ready-made antibodies = Passive immunity."
  },
  {
    "id": "rp-neet05-q177",
    "track": "NEET",
    "subject": "Biology",
    "chapterId": "neet-set05-177",
    "chapterName": "Human Health - Autoimmune Disease Rheumatoid Arthritis",
    "ncertRef": "NCERT 2026-27 (Human Health - Autoimmune Disease Rheumatoid Arthritis)",
    "yearTag": "NEET 2022",
    "format": "MCQ",
    "difficulty": "Tough",
    "prompt": "In human beings, rheumatoid arthritis is a classic autoimmune disease where:",
    "options": [
      "The immune system fails to recognize \"self\" antigens and attacks synovial membrane of joints",
      "Bacterial toxins destroy bones",
      "Lack of calcium leads to bone softening",
      "Uric acid crystals accumulate"
    ],
    "correctIndex": 0,
    "solutionSteps": [
      "In autoimmune diseases, the immune system loses immunological tolerance, mistakenly recognizing body own cells and tissues as foreign.",
      "In rheumatoid arthritis, autoantibodies attack the synovial lining of joints, causing chronic painful inflammation and joint deformation."
    ],
    "hinglishMentorNote": "Rheumatoid arthritis ek Autoimmune disease hai jisme body ka immune system apne hi synovial joints ko attack karta hai. Isliye Option (A) bilkul sahi answer hai.",
    "shortcutTrick": "Rheumatoid arthritis = Autoimmune disease."
  },
  {
    "id": "rp-neet05-q178",
    "track": "NEET",
    "subject": "Biology",
    "chapterId": "neet-set05-178",
    "chapterName": "Human Health - Spleen Graveyard of RBCs",
    "ncertRef": "NCERT 2026-27 (Human Health - Spleen Graveyard of RBCs)",
    "yearTag": "NEET 2020",
    "format": "MCQ",
    "difficulty": "Easy",
    "prompt": "The spleen is a large bean-shaped secondary lymphoid organ. Besides filtering blood-borne microorganisms, its major function is serving as a:",
    "options": [
      "Graveyard and reservoir of worn-out red blood cells (erythrocytes)",
      "Site of T-lymphocyte maturation",
      "Primary producer of bile",
      "Storehouse for glycogen"
    ],
    "correctIndex": 0,
    "solutionSteps": [
      "The spleen contains lymphocytes, macrophages, and red pulp sinusoids.",
      "It filters blood by trapping micro-organisms and acts as a reservoir of erythrocytes and the \"graveyard\" where aged and damaged RBCs are destroyed by macrophages."
    ],
    "hinglishMentorNote": "Spleen ko RBCs ka Graveyard (kabristan) kaha jata hai. Isliye Option (A) bilkul sahi answer hai.",
    "shortcutTrick": "Graveyard of RBCs = Spleen."
  },
  {
    "id": "rp-neet05-q179",
    "track": "NEET",
    "subject": "Biology",
    "chapterId": "neet-set05-179",
    "chapterName": "Biotech Applications - Golden Rice Vitamin A",
    "ncertRef": "NCERT 2026-27 (Biotech Applications - Golden Rice Vitamin A)",
    "yearTag": "NEET 2021",
    "format": "MCQ",
    "difficulty": "Moderate",
    "prompt": "Genetically modified \"Golden Rice\" (Oryza sativa) was engineered to combat childhood blindness by being enriched in:",
    "options": [
      "Beta-carotene (provitamin A)",
      "Vitamin C",
      "Iron and zinc only",
      "Lysine and tryptophan"
    ],
    "correctIndex": 0,
    "solutionSteps": [
      "Golden rice was biofortified by introducing genes for phytoene synthase and carotene desaturase from daffodil/bacteria.",
      "This enables endosperm synthesis of beta-carotene (provitamin A), addressing vitamin A deficiency and night blindness in developing countries."
    ],
    "hinglishMentorNote": "Golden rice beta-carotene (Vitamin A) rich GM crop hai. Isliye Option (A) bilkul sahi answer hai.",
    "shortcutTrick": "Golden Rice = Beta-carotene (Vitamin A)."
  },
  {
    "id": "rp-neet05-q180",
    "track": "NEET",
    "subject": "Biology",
    "chapterId": "neet-set05-180",
    "chapterName": "Animal Kingdom - Annelida Metameric Segmentation",
    "ncertRef": "NCERT 2026-27 (Animal Kingdom - Annelida Metameric Segmentation)",
    "yearTag": "NEET 2022",
    "format": "MCQ",
    "difficulty": "Tough",
    "prompt": "True metameric segmentation (metamerism), where the body is externally and internally divided into serial segments with serial repetition of organs, is found in:",
    "options": [
      "Annelida, Arthropoda and Chordata",
      "Platyhelminthes and Aschelminthes",
      "Porifera and Coelenterata",
      "Mollusca and Echinodermata"
    ],
    "correctIndex": 0,
    "solutionSteps": [
      "NCERT Animal Kingdom: Metamerism is true segmentation where the body is externally and internally divided into serial segments with repetition of at least some organs.",
      "True metameric segmentation is found in three animal phyla: Annelida (e.g. earthworm), Arthropoda, and Chordata."
    ],
    "hinglishMentorNote": "True metameric segmentation sirf teen phyla me milti hai: Annelida, Arthropoda aur Chordata. Isliye Option (A) bilkul sahi hai.",
    "shortcutTrick": "True Metamerism = AAC (Annelida, Arthropoda, Chordata)."
  },
  {
    "id": "rp-neet05-q181",
    "track": "NEET",
    "subject": "Biology",
    "chapterId": "neet-set05-181",
    "chapterName": "Animal Kingdom - Malpighian Tubules Cockroach",
    "ncertRef": "NCERT 2026-27 (Animal Kingdom - Malpighian Tubules Cockroach)",
    "yearTag": "NEET 2020",
    "format": "MCQ",
    "difficulty": "Easy",
    "prompt": "In cockroach and other terrestrial insects, excretion of nitrogenous waste as uric acid is carried out by:",
    "options": [
      "Malpighian tubules",
      "Nephridia",
      "Green glands (antennae glands)",
      "Coxal glands"
    ],
    "correctIndex": 0,
    "solutionSteps": [
      "Cockroach possesses 100-150 yellow, thin filamentous Malpighian tubules at the junction of midgut and hindgut.",
      "They absorb potassium urate from hemolymph and convert it into uric acid which is discharged into hindgut (uricotelic)."
    ],
    "hinglishMentorNote": "Cockroach me excretion Malpighian tubules se hota hai (Uricotelic). Isliye Option (A) bilkul sahi answer hai.",
    "shortcutTrick": "Cockroach excretion = Malpighian tubules."
  },
  {
    "id": "rp-neet05-q182",
    "track": "NEET",
    "subject": "Biology",
    "chapterId": "neet-set05-182",
    "chapterName": "Structural Organisation - Bone Osteocytes Lacunae",
    "ncertRef": "NCERT 2026-27 (Structural Organisation - Bone Osteocytes Lacunae)",
    "yearTag": "NEET 2021",
    "format": "MCQ",
    "difficulty": "Moderate",
    "prompt": "In mammalian compact bone, mature bone cells called osteocytes are situated in tiny fluid-filled spaces called:",
    "options": [
      "Lacunae",
      "Lamellae",
      "Canaliculi",
      "Volkmann canals"
    ],
    "correctIndex": 0,
    "solutionSteps": [
      "Bone matrix is composed of hard calcium phosphate and collagen fibers arranged in concentric lamellae around Haversian canals.",
      "Mature bone cells (osteocytes) reside inside small cavities called lacunae within the calcified matrix."
    ],
    "hinglishMentorNote": "Osteocytes bone ke andar Lacunae naam ke spaces me rehte hain. Isliye Option (A) bilkul sahi answer hai.",
    "shortcutTrick": "Bone cells = In Lacunae."
  },
  {
    "id": "rp-neet05-q183",
    "track": "NEET",
    "subject": "Biology",
    "chapterId": "neet-set05-183",
    "chapterName": "Breathing - Emphysema Alveolar Wall Destruction",
    "ncertRef": "NCERT 2026-27 (Breathing - Emphysema Alveolar Wall Destruction)",
    "yearTag": "NEET 2023",
    "format": "MCQ",
    "difficulty": "Tough",
    "prompt": "Emphysema is a chronic respiratory disorder in which alveolar walls are damaged, resulting in reduced respiratory surface area. Its major etiology is:",
    "options": [
      "Cigarette smoking",
      "Bacterial infection of bronchioles",
      "Allergic reaction to pollen",
      "High atmospheric pressure"
    ],
    "correctIndex": 0,
    "solutionSteps": [
      "In emphysema, chronic irritation from cigarette smoke recruits neutrophils which release elastase, destroying elastic fibers in alveolar septa.",
      "Alveolar walls break down forming enlarged, non-elastic air pockets with severely reduced surface area for gas exchange."
    ],
    "hinglishMentorNote": "Cigarette smoking se alveolar walls damage ho jaati hain jise Emphysema kehte hain. Isliye Option (A) bilkul sahi answer hai.",
    "shortcutTrick": "Emphysema = Cigarette smoking -> Alveolar walls damaged."
  },
  {
    "id": "rp-neet05-q184",
    "track": "NEET",
    "subject": "Biology",
    "chapterId": "neet-set05-184",
    "chapterName": "Circulation - Atherosclerosis CAD",
    "ncertRef": "NCERT 2026-27 (Circulation - Atherosclerosis CAD)",
    "yearTag": "NEET 2020",
    "format": "MCQ",
    "difficulty": "Easy",
    "prompt": "Coronary Artery Disease (CAD), commonly referred to as atherosclerosis, is caused by the deposition of:",
    "options": [
      "Calcium, fat, cholesterol and fibrous tissue narrowing the lumen of coronary arteries",
      "Blood clots in pulmonary veins",
      "Excessive hemoglobin in heart valves",
      "Uric acid crystals in myocardium"
    ],
    "correctIndex": 0,
    "solutionSteps": [
      "Atherosclerosis affects coronary arteries supplying blood to heart musculature.",
      "It is caused by progressive subendothelial accumulation of lipids, cholesterol, calcium, and fibrous tissue, forming plaques that narrow the lumen and impair blood supply."
    ],
    "hinglishMentorNote": "Coronary Artery Disease (Atherosclerosis) me cholesterol aur calcium se coronary lumen narrow ho jata hai. Isliye Option (A) bilkul sahi answer hai.",
    "shortcutTrick": "Atherosclerosis = Deposition of cholesterol & calcium."
  },
  {
    "id": "rp-neet05-q185",
    "track": "NEET",
    "subject": "Biology",
    "chapterId": "neet-set05-185",
    "chapterName": "Excretion - Loop of Henle Medullary Hyperosmolarity",
    "ncertRef": "NCERT 2026-27 (Excretion - Loop of Henle Medullary Hyperosmolarity)",
    "yearTag": "NEET 2022",
    "format": "MCQ",
    "difficulty": "Moderate",
    "prompt": "The descending limb of the Loop of Henle is permeable to water but impermeable to electrolytes, whereas the ascending limb is:",
    "options": [
      "Impermeable to water but actively transports electrolytes (NaCl) out of the tubule",
      "Permeable to both water and electrolytes",
      "Impermeable to both water and electrolytes",
      "Permeable to water only"
    ],
    "correctIndex": 0,
    "solutionSteps": [
      "Descending limb: permeable to water, impermeable to NaCl (filtrate becomes hypertonic as water exits).",
      "Ascending limb: completely impermeable to water, actively pumps NaCl into the medullary interstitium (filtrate becomes hypotonic as salt exits)."
    ],
    "hinglishMentorNote": "Ascending limb water ke liye impermeable hota hai aur NaCl bahar nikalta hai. Isliye Option (A) bilkul sahi answer hai.",
    "shortcutTrick": "Ascending limb = Impermeable to water, pumps NaCl."
  },
  {
    "id": "rp-neet05-q186",
    "track": "NEET",
    "subject": "Biology",
    "chapterId": "neet-set05-186",
    "chapterName": "Animal Kingdom - Urochordata Notochord Presence",
    "ncertRef": "NCERT 2026-27 (Animal Kingdom - Urochordata Notochord Presence)",
    "yearTag": "NEET 2021",
    "format": "MCQ",
    "difficulty": "Tough",
    "prompt": "In subphylum Urochordata (e.g. Ascidia, Salpa, Doliolum), the notochord is present:",
    "options": [
      "ONLY in the larval tail and lost during retrogressive metamorphosis",
      "From head to tail throughout life",
      "In the adult trunk only",
      "Completely absent at all stages"
    ],
    "correctIndex": 0,
    "solutionSteps": [
      "In Urochordata (tunicates), notochord is present only in the free-swimming larval tail.",
      "During retrogressive metamorphosis, the tail and notochord are reabsorbed, producing a sessile adult without notochord.",
      "(In Cephalochordata, notochord extends from head to tail throughout life)."
    ],
    "hinglishMentorNote": "Urochordata me notochord sirf larval tail me hota hai aur adult me gayab ho jata hai. Isliye Option (A) bilkul sahi answer hai.",
    "shortcutTrick": "Urochordata = Notochord only in larval tail."
  },
  {
    "id": "rp-neet05-q187",
    "track": "NEET",
    "subject": "Biology",
    "chapterId": "neet-set05-187",
    "chapterName": "Breathing - Pneumotaxic Center Signal",
    "ncertRef": "NCERT 2026-27 (Breathing - Pneumotaxic Center Signal)",
    "yearTag": "NEET 2020",
    "format": "MCQ",
    "difficulty": "Easy",
    "prompt": "Neural signals transmitted from the pneumotaxic center in the pons to the medullary rhythm center result in:",
    "options": [
      "Reducing the duration of inspiration and thereby increasing the respiratory rate",
      "Increasing the duration of inspiration and stopping expiration",
      "Stimulating complete apnea",
      "Releasing adrenaline into pulmonary capillaries"
    ],
    "correctIndex": 0,
    "solutionSteps": [
      "A specialized pneumotaxic center located in the pons can moderate the function of the respiratory rhythm center.",
      "A strong neural signal from this center \"switches off\" inspiration early, shortening the inspiratory phase and thereby increasing the overall breathing frequency."
    ],
    "hinglishMentorNote": "Pneumotaxic center inspiration ki duration ko kam karta hai aur respiratory rate badhata hai. Isliye Option (A) bilkul sahi answer hai.",
    "shortcutTrick": "Pneumotaxic signal = Reduces inspiration duration."
  },
  {
    "id": "rp-neet05-q188",
    "track": "NEET",
    "subject": "Biology",
    "chapterId": "neet-set05-188",
    "chapterName": "Circulation - Hepatic Portal System Connects",
    "ncertRef": "NCERT 2026-27 (Circulation - Hepatic Portal System Connects)",
    "yearTag": "NEET 2022",
    "format": "MCQ",
    "difficulty": "Moderate",
    "prompt": "The hepatic portal vein is a unique vascular connection that carries deoxygenated blood rich in absorbed nutrients directly from the:",
    "options": [
      "Digestive tract (gut) to the liver before returning to the heart",
      "Liver to the kidneys",
      "Heart directly to the liver",
      "Kidneys to the liver"
    ],
    "correctIndex": 0,
    "solutionSteps": [
      "A unique vascular arrangement exists between the digestive tract and liver called the hepatic portal system.",
      "The hepatic portal vein collects nutrient-rich blood from the stomach and intestines and transports it to the liver for metabolic processing before it reaches the systemic circulation."
    ],
    "hinglishMentorNote": "Hepatic portal vein blood ko intestine (gut) se pehle liver me le jaati hai. Isliye Option (A) bilkul sahi answer hai.",
    "shortcutTrick": "Hepatic portal system = Gut to Liver."
  },
  {
    "id": "rp-neet05-q189",
    "track": "NEET",
    "subject": "Biology",
    "chapterId": "neet-set05-189",
    "chapterName": "Excretion - Ureotelic Animals Human",
    "ncertRef": "NCERT 2026-27 (Excretion - Ureotelic Animals Human)",
    "yearTag": "NEET 2021",
    "format": "MCQ",
    "difficulty": "Tough",
    "prompt": "Adult amphibians, mammals, and marine cartilaginous fishes that excrete nitrogenous waste primarily as urea synthesized in the liver are termed:",
    "options": [
      "Ureotelic animals",
      "Ammonotelic animals",
      "Uricotelic animals",
      "Aminotelic animals"
    ],
    "correctIndex": 0,
    "solutionSteps": [
      "Ureotelic animals excrete urea, which is 100,000 times less toxic than ammonia and requires moderate water for excretion.",
      "Urea is synthesized in the liver via the ornithine (urea) cycle and excreted by the kidneys (e.g. mammals, frogs, sharks)."
    ],
    "hinglishMentorNote": "Mammals aur adult frogs Urea excrete karte hain, isliye inhe Ureotelic kehte hain. Isliye Option (A) bilkul sahi answer hai.",
    "shortcutTrick": "Mammals & Frogs = Ureotelic."
  },
  {
    "id": "rp-neet05-q190",
    "track": "NEET",
    "subject": "Biology",
    "chapterId": "neet-set05-190",
    "chapterName": "Locomotion - Pectoral Girdle Glenoid Cavity",
    "ncertRef": "NCERT 2026-27 (Locomotion - Pectoral Girdle Glenoid Cavity)",
    "yearTag": "NEET 2023",
    "format": "MCQ",
    "difficulty": "Easy",
    "prompt": "In the human pectoral girdle, the head of the humerus articulates with a shallow depression on the scapula called the:",
    "options": [
      "Glenoid cavity forming the shoulder ball-and-socket joint",
      "Acetabulum",
      "Olecranon fossa",
      "Obturator foramen"
    ],
    "correctIndex": 0,
    "solutionSteps": [
      "The scapula has a shallow articular surface called the glenoid cavity at its lateral angle.",
      "The hemispherical head of the humerus articulates with the glenoid cavity to form the highly mobile shoulder ball-and-socket joint.",
      "(Acetabulum is in pelvic girdle for femur)."
    ],
    "hinglishMentorNote": "Humerus ka head Scapula ke Glenoid cavity me fit hota hai (Shoulder joint). Isliye Option (A) bilkul sahi answer hai.",
    "shortcutTrick": "Glenoid cavity = Pectoral girdle (Shoulder joint)."
  },
  {
    "id": "rp-neet05-q191",
    "track": "NEET",
    "subject": "Biology",
    "chapterId": "neet-set05-191",
    "chapterName": "Neural Control - Myelinated Nerve Fibers Schwann Cells",
    "ncertRef": "NCERT 2026-27 (Neural Control - Myelinated Nerve Fibers Schwann Cells)",
    "yearTag": "NEET 2020",
    "format": "MCQ",
    "difficulty": "Moderate",
    "prompt": "In the peripheral nervous system (PNS), myelinated nerve fibers are enveloped by Schwann cells. The gaps between two adjacent myelin sheaths are called:",
    "options": [
      "Nodes of Ranvier",
      "Synaptic knobs",
      "Nissl granules",
      "Axon hillocks"
    ],
    "correctIndex": 0,
    "solutionSteps": [
      "In PNS, Schwann cells wrap concentrically around the axon forming an insulating myelin sheath.",
      "The myelin sheath is discontinuous at regular intervals, leaving exposed gaps of axolemma called Nodes of Ranvier where saltatory nerve conduction occurs."
    ],
    "hinglishMentorNote": "Myelin sheath ke beech ke gaps ko Nodes of Ranvier kehte hain. Isliye Option (A) bilkul sahi answer hai.",
    "shortcutTrick": "Gaps in myelin sheath = Nodes of Ranvier."
  },
  {
    "id": "rp-neet05-q192",
    "track": "NEET",
    "subject": "Biology",
    "chapterId": "neet-set05-192",
    "chapterName": "Chemical Coordination - Parathyroid Hormone Calcium",
    "ncertRef": "NCERT 2026-27 (Chemical Coordination - Parathyroid Hormone Calcium)",
    "yearTag": "NEET 2021",
    "format": "MCQ",
    "difficulty": "Tough",
    "prompt": "Parathyroid hormone (PTH / Collip hormone) is a hypercalcemic hormone because it increases blood Ca^2+ levels by stimulating:",
    "options": [
      "Bone resorption (demineralization) by osteoclasts and renal reabsorption of Ca^2+",
      "Bone mineralization by osteoblasts",
      "Excretion of Ca^2+ in urine",
      "Precipitation of calcium salts in teeth"
    ],
    "correctIndex": 0,
    "solutionSteps": [
      "PTH acts on bones to stimulate osteoclasts, causing bone resorption (dissolution of bone mineral releasing Ca^2+ into blood).",
      "It also stimulates Ca^2+ reabsorption by renal tubules and increases Ca^2+ absorption from digested food, acting as a hypercalcemic hormone antagonistic to thyrocalcitonin (TCT)."
    ],
    "hinglishMentorNote": "PTH blood me Calcium level badhata hai (Hypercalcemic) bone se calcium nikaal kar. Isliye Option (A) bilkul sahi answer hai.",
    "shortcutTrick": "PTH = Hypercalcemic (increases blood Ca2+)."
  },
  {
    "id": "rp-neet05-q193",
    "track": "NEET",
    "subject": "Biology",
    "chapterId": "neet-set05-193",
    "chapterName": "Human Reproduction - Leydig LH Stimulation",
    "ncertRef": "NCERT 2026-27 (Human Reproduction - Leydig LH Stimulation)",
    "yearTag": "NEET 2022",
    "format": "MCQ",
    "difficulty": "Easy",
    "prompt": "In the human male, Luteinizing Hormone (LH) from the anterior pituitary acts directly on which testicular cells to stimulate the synthesis of testosterone?",
    "options": [
      "Interstitial cells of Leydig",
      "Sertoli cells",
      "Primary spermatocytes",
      "Spermatogonia"
    ],
    "correctIndex": 0,
    "solutionSteps": [
      "NCERT Human Reproduction: Luteinizing Hormone (LH) secreted by the anterior pituitary stimulates the Leydig (interstitial) cells located in the intertubular spaces of the testes.",
      "Upon stimulation, Leydig cells synthesize and secrete androgens, primarily testosterone, which drive spermatogenesis."
    ],
    "hinglishMentorNote": "Anterior pituitary se nikalne wala LH seedha Leydig cells par act karke testosterone release karwata hai. Isliye Option (A) bilkul sahi hai.",
    "shortcutTrick": "L for L: LH acts on Leydig cells (FSH acts on Sertoli cells)."
  },
  {
    "id": "rp-neet05-q194",
    "track": "NEET",
    "subject": "Biology",
    "chapterId": "neet-set05-194",
    "chapterName": "Human Reproduction - Menstrual Progesterone Corpus Luteum",
    "ncertRef": "NCERT 2026-27 (Human Reproduction - Menstrual Progesterone Corpus Luteum)",
    "yearTag": "NEET 2020",
    "format": "MCQ",
    "difficulty": "Moderate",
    "prompt": "During the secretory (luteal) phase of the human menstrual cycle, high levels of progesterone essential for maintaining the endometrium are secreted by the:",
    "options": [
      "Corpus luteum formed from the ruptured Graafian follicle",
      "Primary follicle",
      "Endometrial stroma",
      "Developing blastocyst"
    ],
    "correctIndex": 0,
    "solutionSteps": [
      "After ovulation under LH surge, the ruptured Graafian follicle transforms into a temporary endocrine gland called the corpus luteum.",
      "The corpus luteum secretes large amounts of progesterone, which maintains the thick vascular endometrial lining necessary for pregnancy."
    ],
    "hinglishMentorNote": "Corpus luteum Progesterone hormone secrete karta hai jo endometrium ko maintain rakhta hai. Isliye Option (A) bilkul sahi answer hai.",
    "shortcutTrick": "Corpus luteum secretes = Progesterone."
  },
  {
    "id": "rp-neet05-q195",
    "track": "NEET",
    "subject": "Biology",
    "chapterId": "neet-set05-195",
    "chapterName": "Reproductive Health - Vasectomy Surgical Method",
    "ncertRef": "NCERT 2026-27 (Reproductive Health - Vasectomy Surgical Method)",
    "yearTag": "NEET 2021",
    "format": "MCQ",
    "difficulty": "Tough",
    "prompt": "In vasectomy, the permanent male sterilization surgical procedure:",
    "options": [
      "A small part of the vas deferens is cut and tied off to prevent sperm transport into semen",
      "The testes are surgically excised",
      "The prostate gland is removed",
      "Seminal vesicles are blocked"
    ],
    "correctIndex": 0,
    "solutionSteps": [
      "Vasectomy is a minor surgical procedure where a small incision is made in the scrotum and a small part of each vas deferens is removed or tied up.",
      "This prevents sperms from entering the ejaculate; the male still ejaculates seminal fluid but with zero sperms (azoospermia), achieving permanent sterilization."
    ],
    "hinglishMentorNote": "Vasectomy me Vas deferens ko cut karke tie karte hain taaki sperms semen me na aa sakein. Isliye Option (A) bilkul sahi answer hai.",
    "shortcutTrick": "Vasectomy = Cuts and ties Vas deferens."
  },
  {
    "id": "rp-neet05-q196",
    "track": "NEET",
    "subject": "Biology",
    "chapterId": "neet-set05-196",
    "chapterName": "Evolution - Mutation Theory Hugo de Vries",
    "ncertRef": "NCERT 2026-27 (Evolution - Mutation Theory Hugo de Vries)",
    "yearTag": "NEET 2022",
    "format": "MCQ",
    "difficulty": "Easy",
    "prompt": "Hugo de Vries based his Mutation Theory of evolution on experiments with evening primrose (Oenothera lamarckiana). He believed that evolution is caused by:",
    "options": [
      "Single-step large mutations (Saltation) that are sudden, discontinuous, and directionless",
      "Small continuous directional variations",
      "Inheritance of acquired characteristics",
      "Use and disuse of organs"
    ],
    "correctIndex": 0,
    "solutionSteps": [
      "Hugo de Vries proposed that speciation occurs by sudden, discontinuous, random, and directionless large mutations, which he termed saltation (single-step large mutation).",
      "This opposed Darwin view of slow, gradual, continuous variations."
    ],
    "hinglishMentorNote": "Hugo de Vries ne Saltation (single step large mutation) propose kiya tha evening primrose par. Isliye Option (A) bilkul sahi answer hai.",
    "shortcutTrick": "Hugo de Vries = Saltation (large sudden mutations)."
  },
  {
    "id": "rp-neet05-q197",
    "track": "NEET",
    "subject": "Biology",
    "chapterId": "neet-set05-197",
    "chapterName": "Human Health - Tobacco Nicotine Adrenal Stimulation",
    "ncertRef": "NCERT 2026-27 (Human Health - Tobacco Nicotine Adrenal Stimulation)",
    "yearTag": "NEET 2020",
    "format": "MCQ",
    "difficulty": "Moderate",
    "prompt": "Nicotine present in tobacco smoke is a potent alkaloid that stimulates which endocrine gland to release adrenaline and noradrenaline into circulation, causing increased blood pressure and heart rate?",
    "options": [
      "Adrenal medulla",
      "Thyroid gland",
      "Pancreas",
      "Pituitary gland"
    ],
    "correctIndex": 0,
    "solutionSteps": [
      "Nicotine acts on nicotinic acetylcholine receptors in the adrenal medulla, stimulating the secretion of catecholamines (adrenaline and noradrenaline).",
      "These stress hormones stimulate vasoconstriction and increase cardiac output, causing hypertension and tachycardia."
    ],
    "hinglishMentorNote": "Nicotine Adrenal medulla ko stimulate karke Adrenaline release karwata hai, jisse BP badh jata hai. Isliye Option (A) bilkul sahi answer hai.",
    "shortcutTrick": "Nicotine -> Adrenal medulla -> Adrenaline (raises BP)."
  },
  {
    "id": "rp-neet05-q198",
    "track": "NEET",
    "subject": "Biology",
    "chapterId": "neet-set05-198",
    "chapterName": "Biotech Applications - RNAi Dicer and RISC",
    "ncertRef": "NCERT 2026-27 (Biotech Applications - RNAi Dicer and RISC)",
    "yearTag": "NEET 2021",
    "format": "MCQ",
    "difficulty": "Tough",
    "prompt": "In the cellular defense mechanism of RNA interference (RNAi) in eukaryotes, cleavage of double-stranded RNA into short interfering RNAs (siRNAs) is carried out by the enzyme:",
    "options": [
      "Dicer",
      "DNA polymerase",
      "RNA replicase",
      "Reverse transcriptase"
    ],
    "correctIndex": 0,
    "solutionSteps": [
      "In the RNAi pathway, long double-stranded RNA is recognized and cleaved into 21-23 nucleotide small interfering RNAs (siRNAs) by an RNase III-like endoribonuclease called Dicer.",
      "The siRNAs are then incorporated into the RISC (RNA-Induced Silencing Complex) to target and destroy matching mRNA."
    ],
    "hinglishMentorNote": "RNAi me dsRNA ko cut karne wala enzyme Dicer hota hai. Isliye Option (A) bilkul sahi answer hai.",
    "shortcutTrick": "dsRNA cleavage in RNAi = Dicer enzyme."
  },
  {
    "id": "rp-neet05-q199",
    "track": "NEET",
    "subject": "Biology",
    "chapterId": "neet-set05-199",
    "chapterName": "Animal Kingdom - Hemichordata Proboscis Gland",
    "ncertRef": "NCERT 2026-27 (Animal Kingdom - Hemichordata Proboscis Gland)",
    "yearTag": "NEET 2022",
    "format": "MCQ",
    "difficulty": "Easy",
    "prompt": "In phylum Hemichordata (e.g. Balanoglossus / Acorn worm), the excretory organ is a single structure located in the anterior body region called the:",
    "options": [
      "Proboscis gland (glomerulus)",
      "Nephridium",
      "Coxal gland",
      "Antennal gland"
    ],
    "correctIndex": 0,
    "solutionSteps": [
      "Hemichordates have an anterior cylindrical body divided into proboscis, collar, and long trunk.",
      "Excretion is performed by a single proboscis gland (glomerulus) situated in the proboscis coelom."
    ],
    "hinglishMentorNote": "Balanoglossus (Hemichordata) me excretory organ Proboscis gland hota hai. Isliye Option (A) bilkul sahi answer hai.",
    "shortcutTrick": "Hemichordata excretion = Proboscis gland."
  },
  {
    "id": "rp-neet05-q200",
    "track": "NEET",
    "subject": "Biology",
    "chapterId": "neet-set05-200",
    "chapterName": "Structural Organisation - Adipose Tissue Subcutaneous",
    "ncertRef": "NCERT 2026-27 (Structural Organisation - Adipose Tissue Subcutaneous)",
    "yearTag": "NEET 2020",
    "format": "MCQ",
    "difficulty": "Moderate",
    "prompt": "Adipose tissue is a specialized loose connective tissue located predominantly beneath the skin (subcutaneous layer). Its primary function is:",
    "options": [
      "Storage of fats and acting as a thermal insulator",
      "Producing red blood cells",
      "Connecting muscles to bones",
      "Filtering lymph fluid"
    ],
    "correctIndex": 0,
    "solutionSteps": [
      "Adipose tissue consists of adipocytes whose cytoplasm is largely replaced by a single large lipid droplet.",
      "It is located under the skin (subcutaneous blubber in whales/seals) where it stores excess nutrients as triglycerides and serves as an effective thermal insulator."
    ],
    "hinglishMentorNote": "Adipose tissue skin ke neeche fat store karta hai aur thermal insulator ka kaam karta hai. Isliye Option (A) bilkul sahi answer hai.",
    "shortcutTrick": "Adipose tissue = Fat storage & Thermal insulation."
  }
];
