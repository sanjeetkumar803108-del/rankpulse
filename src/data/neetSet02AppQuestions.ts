import { Question } from '../types';

export const NEET_SET_02_APP_QUESTIONS: Question[] = 
[
  {
    "id": "neet-s2-phy-1",
    "track": "NEET",
    "subject": "Physics",
    "chapterId": "neet-set02-1",
    "chapterName": "Units & Measurements",
    "ncertRef": "NCERT 2026-27 (Units & Measurements)",
    "yearTag": "NEET 2023",
    "format": "MCQ",
    "difficulty": "Easy",
    "prompt": "In a Vernier Calipers, 10 divisions of the vernier scale coincide with 9 divisions of the main scale. If 1 main scale division is 1 mm, the least count of the calipers is:",
    "options": [
      "0.1 mm (0.01 cm)",
      "0.01 mm",
      "1.0 mm",
      "0.05 mm"
    ],
    "correctIndex": 0,
    "solutionSteps": [
      "1 MSD = 1 mm. 10 VSD = 9 MSD => 1 VSD = 9/10 MSD = 0.9 mm.",
      "Least Count LC = 1 MSD - 1 VSD = 1 mm - 0.9 mm = 0.1 mm = 0.01 cm."
    ],
    "hinglishMentorNote": "Vernier least count = 1 MSD - 1 VSD = 1 MSD * (1 - m/n). Isliye Option (A) bilkul sahi answer hai.",
    "shortcutTrick": "LC = 1 mm * (1 - 9/10) = 0.1 mm = 0.01 cm."
  },
  {
    "id": "neet-s2-phy-2",
    "track": "NEET",
    "subject": "Physics",
    "chapterId": "neet-set02-2",
    "chapterName": "Error Analysis",
    "ncertRef": "NCERT 2026-27 (Error Analysis)",
    "yearTag": "NEET 2020",
    "format": "MCQ",
    "difficulty": "Moderate",
    "prompt": "A physical quantity X is given by X = (A^2 * B^3) / (C * sqrt(D)). If percentage errors in A, B, C, D are 1%, 2%, 3%, 4% respectively, the maximum percentage error in X is:",
    "options": [
      "13%",
      "10%",
      "16%",
      "14%"
    ],
    "correctIndex": 0,
    "solutionSteps": [
      "Percentage error dX/X = 2(dA/A) + 3(dB/B) + 1(dC/C) + (1/2)(dD/D).",
      "dX/X = 2(1%) + 3(2%) + 1(3%) + 0.5(4%) = 2% + 6% + 3% + 2% = 13%."
    ],
    "hinglishMentorNote": "Denominator wale terms ki powers bhi error me hamesha ADD hoti hain, subtract kabhi nahi hoti! Isliye Option (A) bilkul sahi answer hai.",
    "shortcutTrick": "Error = 2(1) + 3(2) + 1(3) + 0.5(4) = 2 + 6 + 3 + 2 = 13%."
  },
  {
    "id": "neet-s2-phy-3",
    "track": "NEET",
    "subject": "Physics",
    "chapterId": "neet-set02-3",
    "chapterName": "Kinematics - Velocity-Time Graph",
    "ncertRef": "NCERT 2026-27 (Kinematics - Velocity-Time Graph)",
    "yearTag": "NEET 2021",
    "format": "MCQ",
    "difficulty": "Tough",
    "prompt": "The area under a velocity-time graph of a moving particle between time t1 and t2 represents:",
    "options": [
      "Displacement of the particle",
      "Distance travelled only",
      "Acceleration",
      "Average speed"
    ],
    "correctIndex": 0,
    "solutionSteps": [
      "Since v = dx/dt, displacement dx = integral v dt.",
      "The definite integral corresponds to the area under the velocity-time graph."
    ],
    "hinglishMentorNote": "v-t graph ka area displacement deta hai, jabki slope acceleration deta hai. Isliye Option (A) bilkul sahi answer hai.",
    "shortcutTrick": "Area of v-t curve = Displacement."
  },
  {
    "id": "neet-s2-phy-4",
    "track": "NEET",
    "subject": "Physics",
    "chapterId": "neet-set02-4",
    "chapterName": "Relative Velocity",
    "ncertRef": "NCERT 2026-27 (Relative Velocity)",
    "yearTag": "NEET 2022",
    "format": "MCQ",
    "difficulty": "Easy",
    "prompt": "Two parallel train tracks run North-South. Train A moves North with speed 54 km/h and Train B moves South with speed 90 km/h. The velocity of B with respect to A is:",
    "options": [
      "-40 m/s (towards South)",
      "+40 m/s (towards North)",
      "-10 m/s",
      "+10 m/s"
    ],
    "correctIndex": 0,
    "solutionSteps": [
      "vA = +54 * (5/18) = +15 m/s (North). vB = -90 * (5/18) = -25 m/s (South).",
      "v_BA = vB - vA = -25 - (+15) = -40 m/s (towards South)."
    ],
    "hinglishMentorNote": "Opposite directions me speeds add up ho jaati hain relative velocity ke liye. Isliye Option (A) bilkul sahi answer hai.",
    "shortcutTrick": "Relative speed = -(15 + 25) = -40 m/s (South)."
  },
  {
    "id": "neet-s2-phy-5",
    "track": "NEET",
    "subject": "Physics",
    "chapterId": "neet-set02-5",
    "chapterName": "Projectile Range & Height",
    "ncertRef": "NCERT 2026-27 (Projectile Range & Height)",
    "yearTag": "NEET 2023",
    "format": "MCQ",
    "difficulty": "Moderate",
    "prompt": "If the horizontal range R of a projectile is equal to four times its maximum height H, the angle of projection theta is:",
    "options": [
      "45 deg",
      "30 deg",
      "60 deg",
      "90 deg"
    ],
    "correctIndex": 0,
    "solutionSteps": [
      "R = (u^2 sin(2 theta)) / g = (2 u^2 sin theta cos theta) / g.",
      "H = (u^2 sin^2 theta) / (2 g).",
      "R / H = (2 u^2 sin theta cos theta / g) / (u^2 sin^2 theta / 2 g) = 4 cot(theta).",
      "Given R = 4H => 4 cot(theta) = 4 => cot(theta) = 1 => theta = 45 deg."
    ],
    "hinglishMentorNote": "R = 4 H cot(theta) ek standard universal relation hai. Isliye Option (A) bilkul sahi answer hai.",
    "shortcutTrick": "R = 4H => tan(theta) = 1 => theta = 45 deg."
  },
  {
    "id": "neet-s2-phy-6",
    "track": "NEET",
    "subject": "Physics",
    "chapterId": "neet-set02-6",
    "chapterName": "Circular Motion - Banking",
    "ncertRef": "NCERT 2026-27 (Circular Motion - Banking)",
    "yearTag": "NEET 2024",
    "format": "MCQ",
    "difficulty": "Tough",
    "prompt": "A car negotiates a curved level road of radius R without skidding. If coefficient of static friction is u and acceleration due to gravity is g, the maximum safe speed is:",
    "options": [
      "sqrt(u * R * g)",
      "u * R * g",
      "sqrt(R * g / u)",
      "sqrt(2 * u * R * g)"
    ],
    "correctIndex": 0,
    "solutionSteps": [
      "Centripetal force is provided by friction: m v^2 / R <= u m g.",
      "v^2 <= u R g => v_max = sqrt(u R g)."
    ],
    "hinglishMentorNote": "Level road par maximum safe speed sqrt(u R g) hoti hai bina banking ke. Isliye Option (A) bilkul sahi answer hai.",
    "shortcutTrick": "v_max = sqrt(u R g)."
  },
  {
    "id": "neet-s2-phy-7",
    "track": "NEET",
    "subject": "Physics",
    "chapterId": "neet-set02-7",
    "chapterName": "Momentum Conservation",
    "ncertRef": "NCERT 2026-27 (Momentum Conservation)",
    "yearTag": "NEET 2020",
    "format": "MCQ",
    "difficulty": "Easy",
    "prompt": "A bullet of mass 10 g is fired with a velocity of 400 m/s from a rifle of mass 4 kg. The recoil velocity of the rifle is:",
    "options": [
      "-1.0 m/s",
      "-2.0 m/s",
      "-0.5 m/s",
      "-4.0 m/s"
    ],
    "correctIndex": 0,
    "solutionSteps": [
      "By conservation of linear momentum: m_bullet * v_bullet + M_rifle * V_recoil = 0.",
      "(0.01 kg * 400 m/s) + 4 kg * V_recoil = 0 => 4 + 4 V_recoil = 0 => V_recoil = -1.0 m/s."
    ],
    "hinglishMentorNote": "Rifle hamesha opposite direction me recoil karti hai (negative sign). Isliye Option (A) bilkul sahi answer hai.",
    "shortcutTrick": "V = -(0.01 * 400) / 4 = -1.0 m/s."
  },
  {
    "id": "neet-s2-phy-8",
    "track": "NEET",
    "subject": "Physics",
    "chapterId": "neet-set02-8",
    "chapterName": "Variable Force Work",
    "ncertRef": "NCERT 2026-27 (Variable Force Work)",
    "yearTag": "NEET 2022",
    "format": "MCQ",
    "difficulty": "Moderate",
    "prompt": "A force F = (3 x^2 + 2 x) N acts on a particle. The work done by this force in moving the particle from x = 0 to x = 2 m is:",
    "options": [
      "12 J",
      "8 J",
      "16 J",
      "10 J"
    ],
    "correctIndex": 0,
    "solutionSteps": [
      "W = integral (3 x^2 + 2 x) dx from 0 to 2 = [x^3 + x^2] from 0 to 2.",
      "W = (2^3 + 2^2) - 0 = 8 + 4 = 12 J."
    ],
    "hinglishMentorNote": "Variable force me definite integral lena hota hai: integral F dx. Isliye Option (A) bilkul sahi answer hai.",
    "shortcutTrick": "W = [x^3 + x^2]_0^2 = 8 + 4 = 12 J."
  },
  {
    "id": "neet-s2-phy-9",
    "track": "NEET",
    "subject": "Physics",
    "chapterId": "neet-set02-9",
    "chapterName": "Spring Potential Energy",
    "ncertRef": "NCERT 2026-27 (Spring Potential Energy)",
    "yearTag": "NEET 2021",
    "format": "MCQ",
    "difficulty": "Tough",
    "prompt": "A spring has spring constant k = 200 N/m. The work done in stretching the spring from an elongation of 5 cm to 15 cm is:",
    "options": [
      "2.0 J",
      "1.0 J",
      "4.0 J",
      "0.5 J"
    ],
    "correctIndex": 0,
    "solutionSteps": [
      "W = (1/2) k (x2^2 - x1^2). x1 = 0.05 m, x2 = 0.15 m.",
      "W = (1/2) * 200 * [(0.15)^2 - (0.05)^2] = 100 * [0.0225 - 0.0025] = 100 * 0.020 = 2.0 J."
    ],
    "hinglishMentorNote": "cm ko meter me convert karna zaroori hai (5 cm = 0.05 m). Isliye Option (A) bilkul sahi answer hai.",
    "shortcutTrick": "W = 100 * (0.15^2 - 0.05^2) = 100 * (0.20 * 0.10) = 2.0 J."
  },
  {
    "id": "neet-s2-phy-10",
    "track": "NEET",
    "subject": "Physics",
    "chapterId": "neet-set02-10",
    "chapterName": "Inelastic Collision",
    "ncertRef": "NCERT 2026-27 (Inelastic Collision)",
    "yearTag": "NEET 2023",
    "format": "MCQ",
    "difficulty": "Easy",
    "prompt": "A body of mass m moving with velocity v collides inelastically with a stationary body of mass 2m and sticks to it. The loss in kinetic energy during the collision is:",
    "options": [
      "(2/3) * (1/2 m v^2)",
      "(1/3) * (1/2 m v^2)",
      "(1/2) * (1/2 m v^2)",
      "(3/4) * (1/2 m v^2)"
    ],
    "correctIndex": 0,
    "solutionSteps": [
      "Common velocity V = m v / (m + 2m) = v / 3.",
      "Initial KE = (1/2) m v^2. Final KE = (1/2) (3m) (v/3)^2 = (1/6) m v^2.",
      "Loss in KE = (1/2 - 1/6) m v^2 = (1/3) m v^2 = (2/3) * (1/2 m v^2)."
    ],
    "hinglishMentorNote": "Fractional loss of KE = m2 / (m1 + m2) = 2m / 3m = 2/3. Isliye Option (A) bilkul sahi answer hai.",
    "shortcutTrick": "Loss fraction = m2 / (m1 + m2) = 2/3 of initial KE."
  },
  {
    "id": "neet-s2-phy-11",
    "track": "NEET",
    "subject": "Physics",
    "chapterId": "neet-set02-11",
    "chapterName": "Centre of Mass",
    "ncertRef": "NCERT 2026-27 (Centre of Mass)",
    "yearTag": "NEET 2024",
    "format": "MCQ",
    "difficulty": "Moderate",
    "prompt": "Two particles of masses 1 kg and 3 kg are separated by distance 4 m. The distance of their centre of mass from the 1 kg mass is:",
    "options": [
      "3 m",
      "1 m",
      "2 m",
      "2.5 m"
    ],
    "correctIndex": 0,
    "solutionSteps": [
      "x_cm = (m1 * x1 + m2 * x2) / (m1 + m2).",
      "Taking 1 kg at x1 = 0: x_cm = (1 * 0 + 3 * 4) / (1 + 3) = 12 / 4 = 3 m."
    ],
    "hinglishMentorNote": "Centre of mass heavier mass ke paas hota hai (3 kg se 1 m door, 1 kg se 3 m door). Isliye Option (A) bilkul sahi answer hai.",
    "shortcutTrick": "Distance from m1 = [m2 / (m1 + m2)] * d = (3/4) * 4 = 3 m."
  },
  {
    "id": "neet-s2-phy-12",
    "track": "NEET",
    "subject": "Physics",
    "chapterId": "neet-set02-12",
    "chapterName": "Moment of Inertia of Rod",
    "ncertRef": "NCERT 2026-27 (Moment of Inertia of Rod)",
    "yearTag": "NEET 2020",
    "format": "MCQ",
    "difficulty": "Tough",
    "prompt": "The moment of inertia of a uniform thin rod of mass M and length L about an axis passing through one of its ends and perpendicular to its length is:",
    "options": [
      "(1/3) M L^2",
      "(1/12) M L^2",
      "(1/2) M L^2",
      "(2/3) M L^2"
    ],
    "correctIndex": 0,
    "solutionSteps": [
      "Moment of inertia about centre: I_cm = (1/12) M L^2.",
      "By parallel axis theorem: I_end = I_cm + M (L/2)^2 = (1/12) M L^2 + (1/4) M L^2 = (1/3) M L^2."
    ],
    "hinglishMentorNote": "Centre ke around ML^2/12, End ke around ML^2/3 hota hai. Isliye Option (A) bilkul sahi answer hai.",
    "shortcutTrick": "End of rod: I = 1/3 M L^2."
  },
  {
    "id": "neet-s2-phy-13",
    "track": "NEET",
    "subject": "Physics",
    "chapterId": "neet-set02-13",
    "chapterName": "Rotational Dynamics",
    "ncertRef": "NCERT 2026-27 (Rotational Dynamics)",
    "yearTag": "NEET 2022",
    "format": "MCQ",
    "difficulty": "Easy",
    "prompt": "A constant torque of 1000 N m turns a wheel of moment of inertia 200 kg m^2 about an axis through its centre. The angular velocity gained after 3 seconds starting from rest is:",
    "options": [
      "15 rad/s",
      "10 rad/s",
      "30 rad/s",
      "5 rad/s"
    ],
    "correctIndex": 0,
    "solutionSteps": [
      "Angular acceleration alpha = tau / I = 1000 / 200 = 5 rad/s^2.",
      "From rotational kinematic equation: omega = omega_0 + alpha * t = 0 + 5 * 3 = 15 rad/s."
    ],
    "hinglishMentorNote": "tau = I * alpha lagakar omega = alpha * t solve karna tha. Isliye Option (A) bilkul sahi answer hai.",
    "shortcutTrick": "alpha = 1000/200 = 5 => omega = 5 * 3 = 15 rad/s."
  },
  {
    "id": "neet-s2-phy-14",
    "track": "NEET",
    "subject": "Physics",
    "chapterId": "neet-set02-14",
    "chapterName": "Gravitation - Potential Energy",
    "ncertRef": "NCERT 2026-27 (Gravitation - Potential Energy)",
    "yearTag": "NEET 2021",
    "format": "MCQ",
    "difficulty": "Moderate",
    "prompt": "The gravitational potential energy of an object of mass m at distance r from the centre of Earth of mass M (r >= R) is:",
    "options": [
      "- G M m / r",
      "+ G M m / r",
      "- G M m / r^2",
      "+ G M m / (2 r)"
    ],
    "correctIndex": 0,
    "solutionSteps": [
      "Gravitational potential energy of a two-mass system is defined as the work done in bringing mass m from infinity to distance r in the field of mass M.",
      "Taking reference potential energy as zero at infinity (U = 0 at r = infinity), U(r) = - G M m / r."
    ],
    "hinglishMentorNote": "Earth ke gravitational field me attractive force hone ki wajah se potential energy hamesha negative hoti hai aur formula - G M m / r banta hai. Option (A) bilkul sahi hai.",
    "shortcutTrick": "Gravitational P.E. = - G M m / r (Negative sign means bound/attractive state)."
  },
  {
    "id": "neet-s2-phy-15",
    "track": "NEET",
    "subject": "Physics",
    "chapterId": "neet-set02-15",
    "chapterName": "Geostationary Satellite",
    "ncertRef": "NCERT 2026-27 (Geostationary Satellite)",
    "yearTag": "NEET 2023",
    "format": "MCQ",
    "difficulty": "Tough",
    "prompt": "A geostationary satellite orbits the Earth in which plane with what orbital time period?",
    "options": [
      "Equatorial plane with period of 24 hours (West to East)",
      "Polar plane with period of 12 hours",
      "Equatorial plane with period of 12 hours",
      "Any inclined plane with period of 24 hours"
    ],
    "correctIndex": 0,
    "solutionSteps": [
      "A geostationary satellite appears stationary relative to an observer on Earth, requiring its orbital period to match Earth's rotation period: T = 24 hours.",
      "To maintain an unchanging position overhead, its orbit must lie strictly in the Earth's equatorial plane and orbit from West to East."
    ],
    "hinglishMentorNote": "Geostationary satellite hamesha Earth ke equatorial plane me ghumti hai aur uska time period 24 ghante (West to East) hota hai. Isliye Option (A) bilkul sahi hai.",
    "shortcutTrick": "Geostationary = Equatorial Plane + 24 Hours + West to East."
  },
  {
    "id": "neet-s2-phy-16",
    "track": "NEET",
    "subject": "Physics",
    "chapterId": "neet-set02-16",
    "chapterName": "Elasticity - Compressibility",
    "ncertRef": "NCERT 2026-27 (Elasticity - Compressibility)",
    "yearTag": "NEET 2022",
    "format": "MCQ",
    "difficulty": "Easy",
    "prompt": "Compressibility of a material is defined as the reciprocal of its:",
    "options": [
      "Bulk Modulus",
      "Young Modulus",
      "Modulus of Rigidity",
      "Poisson Ratio"
    ],
    "correctIndex": 0,
    "solutionSteps": [
      "Bulk modulus (B) measures a material's resistance to uniform volume compression under pressure: B = - delta P / (delta V / V).",
      "Compressibility (k) is defined as the fractional decrease in volume per unit increase in pressure, which is the reciprocal of Bulk Modulus: k = 1 / B."
    ],
    "hinglishMentorNote": "Compressibility ka matlab hota hai dabne ki kshamta, jo Bulk Modulus ka seedha ulta (reciprocal) hota hai. Isliye Option (A) bilkul sahi hai.",
    "shortcutTrick": "Compressibility (k) = 1 / Bulk Modulus (B)."
  },
  {
    "id": "neet-s2-phy-17",
    "track": "NEET",
    "subject": "Physics",
    "chapterId": "neet-set02-17",
    "chapterName": "Viscosity - Terminal Velocity",
    "ncertRef": "NCERT 2026-27 (Viscosity - Terminal Velocity)",
    "yearTag": "NEET 2023",
    "format": "MCQ",
    "difficulty": "Moderate",
    "prompt": "A spherical ball of radius r falls through a viscous liquid. Its terminal velocity vt is proportional to:",
    "options": [
      "r^2",
      "r",
      "1 / r",
      "r^3"
    ],
    "correctIndex": 0,
    "solutionSteps": [
      "By Stokes law, terminal velocity vt = (2/9) * r^2 * (rho - sigma) * g / eta.",
      "Hence terminal velocity vt is directly proportional to square of radius r^2."
    ],
    "hinglishMentorNote": "Terminal speed radius ke square (r^2) ke proportional hoti hai. Isliye Option (A) bilkul sahi answer hai.",
    "shortcutTrick": "vt proportional to r^2."
  },
  {
    "id": "neet-s2-phy-18",
    "track": "NEET",
    "subject": "Physics",
    "chapterId": "neet-set02-18",
    "chapterName": "Surface Tension - Excess Pressure",
    "ncertRef": "NCERT 2026-27 (Surface Tension - Excess Pressure)",
    "yearTag": "NEET 2024",
    "format": "MCQ",
    "difficulty": "Tough",
    "prompt": "The excess pressure inside a soap bubble of radius R in air having surface tension T is:",
    "options": [
      "4 T / R",
      "2 T / R",
      "T / R",
      "8 T / R"
    ],
    "correctIndex": 0,
    "solutionSteps": [
      "A soap bubble in air has two free liquid surfaces (inner and outer).",
      "Excess pressure delta P = 2 * (2 T / R) = 4 T / R. (Liquid drop has only one surface, so 2 T / R)."
    ],
    "hinglishMentorNote": "Soap bubble me 2 surfaces = 4T/R; Paani ki boond me 1 surface = 2T/R. Isliye Option (A) bilkul sahi answer hai.",
    "shortcutTrick": "Soap bubble = 4T/R; Liquid drop = 2T/R."
  },
  {
    "id": "neet-s2-phy-19",
    "track": "NEET",
    "subject": "Physics",
    "chapterId": "neet-set02-19",
    "chapterName": "Thermal Radiation - Stefan Law",
    "ncertRef": "NCERT 2026-27 (Thermal Radiation - Stefan Law)",
    "yearTag": "NEET 2021",
    "format": "MCQ",
    "difficulty": "Easy",
    "prompt": "A black body at 227 deg C radiates heat at a rate of 20 W. If its temperature is increased to 727 deg C, the rate of heat radiation will become:",
    "options": [
      "320 W",
      "80 W",
      "160 W",
      "640 W"
    ],
    "correctIndex": 0,
    "solutionSteps": [
      "T1 = 227 + 273 = 500 K. T2 = 727 + 273 = 1000 K.",
      "By Stefan-Boltzmann law, E is proportional to T^4.",
      "E2 / E1 = (T2 / T1)^4 = (1000 / 500)^4 = (2)^4 = 16.",
      "E2 = 16 * E1 = 16 * 20 W = 320 W."
    ],
    "hinglishMentorNote": "Temperature Kelvin me convert karke T^4 power lena tha: 2^4 = 16 guna! Isliye Option (A) bilkul sahi answer hai.",
    "shortcutTrick": "T doubles in Kelvin (500K -> 1000K) => E becomes 2^4 = 16 times => 16 * 20 = 320 W."
  },
  {
    "id": "neet-s2-phy-20",
    "track": "NEET",
    "subject": "Physics",
    "chapterId": "neet-set02-20",
    "chapterName": "Thermal Physics - Wien Displacement",
    "ncertRef": "NCERT 2026-27 (Thermal Physics - Wien Displacement)",
    "yearTag": "NEET 2020",
    "format": "MCQ",
    "difficulty": "Moderate",
    "prompt": "According to Wien displacement law, the wavelength lambda_m corresponding to maximum spectral radiance of a black body is related to absolute temperature T by:",
    "options": [
      "lambda_m * T = constant",
      "lambda_m / T = constant",
      "lambda_m * T^2 = constant",
      "lambda_m / T^4 = constant"
    ],
    "correctIndex": 0,
    "solutionSteps": [
      "Wien's displacement law states that the wavelength corresponding to maximum spectral emissive power of a black body is inversely proportional to its absolute temperature.",
      "Mathematically, lambda_m is proportional to 1 / T, which gives lambda_m * T = b (constant = 2.898 * 10^-3 m K)."
    ],
    "hinglishMentorNote": "Jaise jaise temperature badhta hai, peak wavelength choti hoti jaati hai, isliye product lambda_m * T constant rehta hai. Option (A) bilkul sahi hai.",
    "shortcutTrick": "Wien's Law: lambda_m * T = b (Constant)."
  },
  {
    "id": "neet-s2-phy-21",
    "track": "NEET",
    "subject": "Physics",
    "chapterId": "neet-set02-21",
    "chapterName": "Thermodynamics - Mayer Relation",
    "ncertRef": "NCERT 2026-27 (Thermodynamics - Mayer Relation)",
    "yearTag": "NEET 2022",
    "format": "MCQ",
    "difficulty": "Tough",
    "prompt": "For one mole of an ideal gas, the difference between molar heat capacity at constant pressure Cp and at constant volume Cv is:",
    "options": [
      "Cp - Cv = R",
      "Cp - Cv = 2 R",
      "Cp - Cv = R / 2",
      "Cp + Cv = R"
    ],
    "correctIndex": 0,
    "solutionSteps": [
      "For one mole of an ideal gas, molar heat capacity at constant pressure is Cp and at constant volume is Cv.",
      "According to Mayer's relation, Cp - Cv = R, where R is the universal gas constant, representing the work done by the gas during isobaric expansion per unit temperature rise."
    ],
    "hinglishMentorNote": "Ek mole ideal gas ke liye Mayer's formula standard relation Cp - Cv = R deta hai. Isliye Option (A) bilkul sahi hai.",
    "shortcutTrick": "Mayer's Formula: Cp - Cv = R (for 1 mole)."
  },
  {
    "id": "neet-s2-phy-22",
    "track": "NEET",
    "subject": "Physics",
    "chapterId": "neet-set02-22",
    "chapterName": "KTG - Mean Free Path",
    "ncertRef": "NCERT 2026-27 (KTG - Mean Free Path)",
    "yearTag": "NEET 2023",
    "format": "MCQ",
    "difficulty": "Easy",
    "prompt": "The mean free path lambda of gas molecules of diameter d and number density n is given by:",
    "options": [
      "1 / (sqrt(2) * n * pi * d^2)",
      "1 / (n * pi * d^2)",
      "sqrt(2) / (n * pi * d^2)",
      "1 / (2 * n * pi * d)"
    ],
    "correctIndex": 0,
    "solutionSteps": [
      "Mean free path (lambda) is the average distance traversed by a molecule between two successive collisions.",
      "Considering relative motion and collision cross-section pi * d^2, kinetic theory gives: lambda = 1 / (sqrt(2) * n * pi * d^2), where n is number density and d is molecular diameter."
    ],
    "hinglishMentorNote": "Molecules ke relative velocity effect ke chalte formula me sqrt(2) denominator me aata hai. Isliye Option (A) bilkul sahi hai.",
    "shortcutTrick": "Mean Free Path: lambda = 1 / (sqrt(2) * n * pi * d^2)."
  },
  {
    "id": "neet-s2-phy-23",
    "track": "NEET",
    "subject": "Physics",
    "chapterId": "neet-set02-23",
    "chapterName": "Oscillations - Pendulum in Lift",
    "ncertRef": "NCERT 2026-27 (Oscillations - Pendulum in Lift)",
    "yearTag": "NEET 2021",
    "format": "MCQ",
    "difficulty": "Moderate",
    "prompt": "A simple pendulum has time period T in a stationary lift. If the lift accelerates upwards with acceleration a = g, the new time period of the pendulum will be:",
    "options": [
      "T / sqrt(2)",
      "T * sqrt(2)",
      "2 T",
      "T / 2"
    ],
    "correctIndex": 0,
    "solutionSteps": [
      "In an upward accelerating frame, effective gravity g_eff = g + a = g + g = 2g.",
      "New period T' = 2 pi sqrt(L / g_eff) = 2 pi sqrt(L / 2g) = T / sqrt(2)."
    ],
    "hinglishMentorNote": "Upward acceleration me g_eff badhta hai, isliye time period ghata hai (T / sqrt(2)). Isliye Option (A) bilkul sahi answer hai.",
    "shortcutTrick": "g_eff = 2g => T' = T / sqrt(2)."
  },
  {
    "id": "neet-s2-phy-24",
    "track": "NEET",
    "subject": "Physics",
    "chapterId": "neet-set02-24",
    "chapterName": "SHM - Maximum Velocity",
    "ncertRef": "NCERT 2026-27 (SHM - Maximum Velocity)",
    "yearTag": "NEET 2024",
    "format": "MCQ",
    "difficulty": "Tough",
    "prompt": "A particle executes SHM with frequency 10 Hz and amplitude 5 cm. Its maximum speed during oscillation is:",
    "options": [
      "pi m/s (3.14 m/s)",
      "2 pi m/s",
      "0.5 pi m/s",
      "10 pi m/s"
    ],
    "correctIndex": 0,
    "solutionSteps": [
      "omega = 2 pi f = 2 pi * 10 = 20 pi rad/s. Amplitude A = 0.05 m.",
      "v_max = A * omega = 0.05 * 20 pi = 1 pi = 3.14 m/s."
    ],
    "hinglishMentorNote": "v_max mean position par A * omega hoti hai. Isliye Option (A) bilkul sahi answer hai.",
    "shortcutTrick": "v_max = A * 2 pi f = 0.05 * 20 pi = pi m/s."
  },
  {
    "id": "neet-s2-phy-25",
    "track": "NEET",
    "subject": "Physics",
    "chapterId": "neet-set02-25",
    "chapterName": "Waves on String",
    "ncertRef": "NCERT 2026-27 (Waves on String)",
    "yearTag": "NEET 2022",
    "format": "MCQ",
    "difficulty": "Easy",
    "prompt": "The speed of a transverse wave on a stretched string of tension T and linear mass density u is given by:",
    "options": [
      "sqrt(T / u)",
      "sqrt(u / T)",
      "T / u",
      "u * T"
    ],
    "correctIndex": 0,
    "solutionSteps": [
      "The speed of a transverse mechanical wave on a stretched string depends on the restoring force (tension T) and the inertia of the string (linear mass density u).",
      "Dimensional analysis and the wave equation give the wave speed: v = sqrt(T / u)."
    ],
    "hinglishMentorNote": "Stretched string par wave speed tension badhane se badhti hai aur bhaari taar hone par ghat-ti hai, v = sqrt(T / u). Isliye Option (A) bilkul sahi hai.",
    "shortcutTrick": "Transverse Wave Speed on string: v = sqrt(T / u)."
  },
  {
    "id": "neet-s2-phy-26",
    "track": "NEET",
    "subject": "Physics",
    "chapterId": "neet-set02-26",
    "chapterName": "Beats Phenomenon",
    "ncertRef": "NCERT 2026-27 (Beats Phenomenon)",
    "yearTag": "NEET 2023",
    "format": "MCQ",
    "difficulty": "Moderate",
    "prompt": "A tuning fork A produces 4 beats per second with another fork B of frequency 256 Hz. When fork A is filed slightly, beat frequency becomes 2 Hz. The original frequency of A was:",
    "options": [
      "252 Hz",
      "260 Hz",
      "258 Hz",
      "254 Hz"
    ],
    "correctIndex": 0,
    "solutionSteps": [
      "Possible frequencies of A: 256 + 4 = 260 Hz OR 256 - 4 = 252 Hz.",
      "Filing a fork removes mass, increasing its frequency.",
      "If fA was 252 Hz, filing increases it towards 254 Hz, reducing beats to 256 - 254 = 2 Hz (matches).",
      "If fA was 260 Hz, filing would increase beats. Hence original fA = 252 Hz."
    ],
    "hinglishMentorNote": "Filing karne se frequency badhti hai. Agar beat frequency ghati hai, matlab frequency door se paas aayi hai (252 Hz). Isliye Option (A) bilkul sahi answer hai.",
    "shortcutTrick": "Filing increases frequency => beats decrease from 4 to 2 => original = 256 - 4 = 252 Hz."
  },
  {
    "id": "neet-s2-phy-27",
    "track": "NEET",
    "subject": "Physics",
    "chapterId": "neet-set02-27",
    "chapterName": "Electrostatics - Dielectric Force",
    "ncertRef": "NCERT 2026-27 (Electrostatics - Dielectric Force)",
    "yearTag": "NEET 2024",
    "format": "MCQ",
    "difficulty": "Tough",
    "prompt": "Two point charges placed in air repel each other with force F. When placed in a medium of dielectric constant K = 4 at the same distance, the electrostatic force between them is:",
    "options": [
      "F / 4",
      "4 F",
      "F / 16",
      "16 F"
    ],
    "correctIndex": 0,
    "solutionSteps": [
      "Coulomb law in dielectric medium: F_med = F_air / K.",
      "Given K = 4, so F_med = F / 4."
    ],
    "hinglishMentorNote": "Dielectric medium me electrostatic force 1/K times kam ho jata hai. Isliye Option (A) bilkul sahi answer hai.",
    "shortcutTrick": "F_med = F / K = F / 4."
  },
  {
    "id": "neet-s2-phy-28",
    "track": "NEET",
    "subject": "Physics",
    "chapterId": "neet-set02-28",
    "chapterName": "Electric Dipole Field",
    "ncertRef": "NCERT 2026-27 (Electric Dipole Field)",
    "yearTag": "NEET 2021",
    "format": "MCQ",
    "difficulty": "Easy",
    "prompt": "At a large distance r from a short electric dipole, the ratio of electric field at an axial point to that at an equatorial point is:",
    "options": [
      "2 : 1",
      "1 : 2",
      "4 : 1",
      "1 : 1"
    ],
    "correctIndex": 0,
    "solutionSteps": [
      "Axial field: E_axial = 2 k p / r^3.",
      "Equatorial field: E_equatorial = k p / r^3.",
      "Ratio E_axial / E_equatorial = (2 k p / r^3) / (k p / r^3) = 2 : 1."
    ],
    "hinglishMentorNote": "Axial point par field equatorial se double hoti hai. Isliye Option (A) bilkul sahi answer hai.",
    "shortcutTrick": "E_axial = 2 * E_equatorial."
  },
  {
    "id": "neet-s2-phy-29",
    "track": "NEET",
    "subject": "Physics",
    "chapterId": "neet-set02-29",
    "chapterName": "Equipotential Surface",
    "ncertRef": "NCERT 2026-27 (Equipotential Surface)",
    "yearTag": "NEET 2022",
    "format": "MCQ",
    "difficulty": "Moderate",
    "prompt": "The work done in carrying a test charge q around a closed path on an equipotential surface is:",
    "options": [
      "Zero",
      "q * V",
      "2 q * V",
      "Infinite"
    ],
    "correctIndex": 0,
    "solutionSteps": [
      "On an equipotential surface, potential is constant (delta V = 0).",
      "Work done W = q * delta V = q * 0 = 0."
    ],
    "hinglishMentorNote": "Equipotential surface par charge ko kisi bhi do points ke beech move karne ka work hamesha zero hota hai. Isliye Option (A) bilkul sahi answer hai.",
    "shortcutTrick": "W = q * dV = 0."
  },
  {
    "id": "neet-s2-phy-30",
    "track": "NEET",
    "subject": "Physics",
    "chapterId": "neet-set02-30",
    "chapterName": "Capacitor Energy Density",
    "ncertRef": "NCERT 2026-27 (Capacitor Energy Density)",
    "yearTag": "NEET 2023",
    "format": "MCQ",
    "difficulty": "Tough",
    "prompt": "The electrostatic energy density (energy per unit volume) stored in the electric field between capacitor plates is:",
    "options": [
      "(1/2) e0 E^2",
      "e0 E^2",
      "(1/2) e0^2 E",
      "(1/2) E^2 / e0"
    ],
    "correctIndex": 0,
    "solutionSteps": [
      "Total energy U = (1/2) C V^2 = (1/2) (e0 A / d) (E d)^2 = (1/2) e0 E^2 (A d).",
      "Energy density u = U / Volume = (1/2) e0 E^2."
    ],
    "hinglishMentorNote": "Electric field ki energy density 1/2 e0 E^2 hoti hai. Isliye Option (A) bilkul sahi answer hai.",
    "shortcutTrick": "u = 1/2 e0 E^2."
  },
  {
    "id": "neet-s2-phy-31",
    "track": "NEET",
    "subject": "Physics",
    "chapterId": "neet-set02-31",
    "chapterName": "Resistance of Stretched Wire",
    "ncertRef": "NCERT 2026-27 (Resistance of Stretched Wire)",
    "yearTag": "NEET 2020",
    "format": "MCQ",
    "difficulty": "Easy",
    "prompt": "A uniform copper wire of resistance R is stretched uniformly until its length becomes 3 times its initial length. The new resistance of the wire is:",
    "options": [
      "9 R",
      "3 R",
      "6 R",
      "R / 9"
    ],
    "correctIndex": 0,
    "solutionSteps": [
      "When a wire is stretched to n times length, volume V = A * L remains constant, so area becomes A / n.",
      "New resistance R' = rho * (n L) / (A / n) = n^2 * (rho L / A) = n^2 * R.",
      "For n = 3: R' = 3^2 * R = 9 R."
    ],
    "hinglishMentorNote": "Wire stretch karne par length badhti hai aur area ghata hai, isliye R n^2 times badhta hai. Isliye Option (A) bilkul sahi answer hai.",
    "shortcutTrick": "R' = n^2 * R = 3^2 * R = 9 R."
  },
  {
    "id": "neet-s2-phy-32",
    "track": "NEET",
    "subject": "Physics",
    "chapterId": "neet-set02-32",
    "chapterName": "Kirchhoff Laws",
    "ncertRef": "NCERT 2026-27 (Kirchhoff Laws)",
    "yearTag": "NEET 2024",
    "format": "MCQ",
    "difficulty": "Moderate",
    "prompt": "Kirchhoff first rule (Junction rule) and second rule (Loop rule) are based respectively on the conservation of:",
    "options": [
      "Charge and Energy",
      "Energy and Charge",
      "Momentum and Energy",
      "Charge and Momentum"
    ],
    "correctIndex": 0,
    "solutionSteps": [
      "Junction rule (Sigma I = 0) represents conservation of electric charge.",
      "Loop rule (Sigma delta V = 0) represents conservation of energy."
    ],
    "hinglishMentorNote": "Junction law = Conservation of Charge; Loop law = Conservation of Energy. Isliye Option (A) bilkul sahi answer hai.",
    "shortcutTrick": "1st = Charge, 2nd = Energy."
  },
  {
    "id": "neet-s2-phy-33",
    "track": "NEET",
    "subject": "Physics",
    "chapterId": "neet-set02-33",
    "chapterName": "Force Between Parallel Currents",
    "ncertRef": "NCERT 2026-27 (Force Between Parallel Currents)",
    "yearTag": "NEET 2021",
    "format": "MCQ",
    "difficulty": "Tough",
    "prompt": "Two parallel long straight wires carrying steady electric currents in the same direction:",
    "options": [
      "Attract each other with force per unit length u0 I1 I2 / (2 pi d)",
      "Repel each other",
      "Exert zero net force",
      "Attract with force u0 I1 I2 / (4 pi d)"
    ],
    "correctIndex": 0,
    "solutionSteps": [
      "By right-hand rule and Lorentz force law, parallel currents in the same direction attract each other.",
      "Force per unit length f = u0 I1 I2 / (2 pi d)."
    ],
    "hinglishMentorNote": "Same direction = Attract; Opposite direction = Repel. Isliye Option (A) bilkul sahi answer hai.",
    "shortcutTrick": "Same current direction = Attractive force."
  },
  {
    "id": "neet-s2-phy-34",
    "track": "NEET",
    "subject": "Physics",
    "chapterId": "neet-set02-34",
    "chapterName": "AC - Inductive Reactance",
    "ncertRef": "NCERT 2026-27 (AC - Inductive Reactance)",
    "yearTag": "NEET 2022",
    "format": "MCQ",
    "difficulty": "Easy",
    "prompt": "If the frequency of an AC source connected across an inductor is doubled, its inductive reactance XL will:",
    "options": [
      "Double",
      "Halve",
      "Become four times",
      "Remain unchanged"
    ],
    "correctIndex": 0,
    "solutionSteps": [
      "Inductive reactance XL = omega L = 2 pi f L.",
      "XL is directly proportional to frequency f. Doubling f doubles XL."
    ],
    "hinglishMentorNote": "XL frequency ke directly proportional hota hai. Isliye Option (A) bilkul sahi answer hai.",
    "shortcutTrick": "XL proportional to f => f doubled means XL doubled."
  },
  {
    "id": "neet-s2-phy-35",
    "track": "NEET",
    "subject": "Physics",
    "chapterId": "neet-set02-35",
    "chapterName": "Capacitive Reactance to DC",
    "ncertRef": "NCERT 2026-27 (Capacitive Reactance to DC)",
    "yearTag": "NEET 2023",
    "format": "MCQ",
    "difficulty": "Moderate",
    "prompt": "The reactance of a capacitor of capacitance C to a direct current (DC) circuit is:",
    "options": [
      "Infinite (blocks DC)",
      "Zero",
      "Finite and constant",
      "Negative"
    ],
    "correctIndex": 0,
    "solutionSteps": [
      "For direct current (DC), frequency f = 0.",
      "Capacitive reactance XC = 1 / (2 pi f C) = 1 / 0 = infinity.",
      "Therefore, a capacitor offers infinite opposition and completely blocks DC."
    ],
    "hinglishMentorNote": "DC circuit me frequency 0 hoti hai, isliye capacitor DC ko block kar deta hai (XC = inf). Isliye Option (A) bilkul sahi answer hai.",
    "shortcutTrick": "DC frequency f = 0 => XC = infinite."
  },
  {
    "id": "neet-s2-phy-36",
    "track": "NEET",
    "subject": "Physics",
    "chapterId": "neet-set02-36",
    "chapterName": "Magnetic Dipole Moment",
    "ncertRef": "NCERT 2026-27 (Magnetic Dipole Moment)",
    "yearTag": "NEET 2023",
    "format": "MCQ",
    "difficulty": "Tough",
    "prompt": "A circular coil of radius 5 cm having 200 turns carries a current of 2 A. Its magnetic dipole moment is:",
    "options": [
      "3.14 A m^2",
      "1.57 A m^2",
      "6.28 A m^2",
      "0.78 A m^2"
    ],
    "correctIndex": 0,
    "solutionSteps": [
      "Magnetic dipole moment of a planar coil of N turns carrying current I is given by M = N * I * A.",
      "Given: N = 200, I = 2 A, radius r = 5 cm = 0.05 m. Area A = pi * r^2 = 3.14 * (0.05)^2 = 0.00785 m^2.",
      "M = 200 * 2 * 0.00785 = 400 * 0.00785 = 3.14 A m^2."
    ],
    "hinglishMentorNote": "Formula M = N * I * pi * r^2 me values rakhne par 200 * 2 * 3.14 * 0.0025 = 3.14 A m^2 seedha nikal aata hai. Isliye Option (A) bilkul sahi hai.",
    "shortcutTrick": "Dipole Moment: M = N * I * (pi * r^2)."
  },
  {
    "id": "neet-s2-phy-37",
    "track": "NEET",
    "subject": "Physics",
    "chapterId": "neet-set02-37",
    "chapterName": "Faraday Law of Induction",
    "ncertRef": "NCERT 2026-27 (Faraday Law of Induction)",
    "yearTag": "NEET 2023",
    "format": "MCQ",
    "difficulty": "Easy",
    "prompt": "The magnetic flux linked with a coil is given by Phi = (5 t^3 - 100 t + 300) Wb. The induced emf at t = 2 s is:",
    "options": [
      "40 V",
      "-40 V",
      "20 V",
      "60 V"
    ],
    "correctIndex": 0,
    "solutionSteps": [
      "According to Faraday's law of electromagnetic induction, induced emf is given by e = - dPhi / dt.",
      "Differentiating flux Phi = 5 t^3 - 100 t + 300 with respect to time: dPhi / dt = 15 t^2 - 100.",
      "At t = 2 s: dPhi / dt = 15 * (2)^2 - 100 = 60 - 100 = -40 Wb/s. Therefore, induced emf magnitude |e| = 40 V."
    ],
    "hinglishMentorNote": "Flux ko differentiate karke t = 2 rakhne par rate of change -40 aata hai, jiska magnitude 40 V banta hai. Isliye Option (A) bilkul sahi hai.",
    "shortcutTrick": "|e| = |dPhi / dt| = |15 t^2 - 100| = |60 - 100| = 40 V."
  },
  {
    "id": "neet-s2-phy-38",
    "track": "NEET",
    "subject": "Physics",
    "chapterId": "neet-set02-38",
    "chapterName": "Prism Dispersion",
    "ncertRef": "NCERT 2026-27 (Prism Dispersion)",
    "yearTag": "NEET 2023",
    "format": "MCQ",
    "difficulty": "Moderate",
    "prompt": "Which color of visible light undergoes MAXIMUM deviation when passing through a triangular glass prism?",
    "options": [
      "Violet",
      "Red",
      "Yellow",
      "Green"
    ],
    "correctIndex": 0,
    "solutionSteps": [
      "For a thin prism, the angle of deviation is given by delta = (mu - 1) * A.",
      "According to Cauchy's dispersion relation, refractive index mu increases as wavelength lambda decreases.",
      "Violet light has the shortest wavelength in the visible spectrum, so it experiences the highest refractive index and therefore suffers the maximum deviation."
    ],
    "hinglishMentorNote": "VIBGYOR me violet ki wavelength sabse kam hoti hai, is wajah se prism me uska refractive index aur deviation sabse zyada hota hai. Option (A) bilkul sahi hai.",
    "shortcutTrick": "Deviation proportional to 1 / lambda -> Violet has shortest lambda, so MAXIMUM deviation."
  },
  {
    "id": "neet-s2-phy-39",
    "track": "NEET",
    "subject": "Physics",
    "chapterId": "neet-set02-39",
    "chapterName": "Resolving Power of Microscope",
    "ncertRef": "NCERT 2026-27 (Resolving Power of Microscope)",
    "yearTag": "NEET 2023",
    "format": "MCQ",
    "difficulty": "Tough",
    "prompt": "The resolving power of an optical microscope can be increased by:",
    "options": [
      "Using light of shorter wavelength and higher numerical aperture",
      "Increasing wavelength",
      "Decreasing refractive index of oil",
      "Decreasing lens diameter"
    ],
    "correctIndex": 0,
    "solutionSteps": [
      "The limit of resolution of a microscope is d_min = lambda / (2 * mu * sin(beta)), where mu * sin(beta) is the numerical aperture (NA).",
      "Resolving power is the reciprocal of resolution limit: Resolving Power = 2 * NA / lambda.",
      "Therefore, resolving power increases by decreasing the wavelength (lambda) of light and increasing the numerical aperture."
    ],
    "hinglishMentorNote": "Microscope ki resolving power badhane ke liye wavelength choti aur numerical aperture bada hona chahiye. Isliye Option (A) bilkul sahi hai.",
    "shortcutTrick": "Resolving Power = 2 * NA / lambda (Kam lambda + Zyada NA = Better Resolution)."
  },
  {
    "id": "neet-s2-phy-40",
    "track": "NEET",
    "subject": "Physics",
    "chapterId": "neet-set02-40",
    "chapterName": "Photoelectric Work Function",
    "ncertRef": "NCERT 2026-27 (Photoelectric Work Function)",
    "yearTag": "NEET 2023",
    "format": "MCQ",
    "difficulty": "Easy",
    "prompt": "The work function of Caesium is 2.14 eV. The threshold frequency for Caesium is approximately: (h = 6.63 * 10^-34 J s, 1 eV = 1.6 * 10^-19 J):",
    "options": [
      "5.16 * 10^14 Hz",
      "2.58 * 10^14 Hz",
      "1.03 * 10^15 Hz",
      "8.25 * 10^14 Hz"
    ],
    "correctIndex": 0,
    "solutionSteps": [
      "Work function Phi_0 and threshold frequency nu_0 are related by Einstein's photoelectric equation: Phi_0 = h * nu_0.",
      "Converting work function to Joules: Phi_0 = 2.14 * 1.6 * 10^-19 J = 3.424 * 10^-19 J.",
      "Calculating threshold frequency: nu_0 = (3.424 * 10^-19) / (6.63 * 10^-34) = 5.16 * 10^14 Hz."
    ],
    "hinglishMentorNote": "Work function ko Joules me convert karke Planck's constant se divide karne par 5.16 * 10^14 Hz milta hai. Option (A) bilkul sahi hai.",
    "shortcutTrick": "nu_0 = (Work function in eV * 1.6 * 10^-19) / (6.63 * 10^-34) Hz."
  },
  {
    "id": "neet-s2-phy-41",
    "track": "NEET",
    "subject": "Physics",
    "chapterId": "neet-set02-41",
    "chapterName": "Bohr Angular Momentum",
    "ncertRef": "NCERT 2026-27 (Bohr Angular Momentum)",
    "yearTag": "NEET 2023",
    "format": "MCQ",
    "difficulty": "Moderate",
    "prompt": "According to Bohr quantization postulate, the orbital angular momentum of an electron in the 3rd stationary orbit of hydrogen is:",
    "options": [
      "3 h / (2 pi)",
      "h / (2 pi)",
      "3 h / pi",
      "9 h / (2 pi)"
    ],
    "correctIndex": 0,
    "solutionSteps": [
      "According to Bohr's second postulate of quantization, orbital angular momentum is an integral multiple of h / (2 * pi): L = n * h / (2 * pi).",
      "For the 3rd stationary orbit, principal quantum number n = 3.",
      "Substituting n = 3 gives: L = 3 * h / (2 * pi)."
    ],
    "hinglishMentorNote": "Bohr ke quantization rule ke hisab se 3rd orbit ke liye n = 3 rakhne par angular momentum 3 h / (2 pi) aayega. Isliye Option (A) bilkul sahi hai.",
    "shortcutTrick": "Angular momentum in nth orbit: L = n * h / (2 * pi)."
  },
  {
    "id": "neet-s2-phy-42",
    "track": "NEET",
    "subject": "Physics",
    "chapterId": "neet-set02-42",
    "chapterName": "Half-Life of Radioisotope",
    "ncertRef": "NCERT 2026-27 (Half-Life of Radioisotope)",
    "yearTag": "NEET 2023",
    "format": "MCQ",
    "difficulty": "Tough",
    "prompt": "A radioactive isotope has a half-life of 10 days. What fraction of the original sample remains undecayed after 30 days?",
    "options": [
      "1 / 8",
      "1 / 4",
      "1 / 16",
      "1 / 32"
    ],
    "correctIndex": 0,
    "solutionSteps": [
      "Number of half-lives n = 30 / 10 = 3.",
      "Fraction remaining N / N0 = (1/2)^3 = 1 / 8."
    ],
    "hinglishMentorNote": "3 half-lives ke baad 1/2 * 1/2 * 1/2 = 1/8 bachta hai. Isliye Option (A) bilkul sahi answer hai.",
    "shortcutTrick": "(1/2)^3 = 1/8."
  },
  {
    "id": "neet-s2-phy-43",
    "track": "NEET",
    "subject": "Physics",
    "chapterId": "neet-set02-43",
    "chapterName": "P-N Diode in Forward Bias",
    "ncertRef": "NCERT 2026-27 (P-N Diode in Forward Bias)",
    "yearTag": "NEET 2023",
    "format": "MCQ",
    "difficulty": "Easy",
    "prompt": "When a p-n junction diode is forward biased, the barrier potential and width of depletion layer:",
    "options": [
      "Both decrease",
      "Both increase",
      "Barrier decreases, width increases",
      "Both remain constant"
    ],
    "correctIndex": 0,
    "solutionSteps": [
      "In forward bias, the positive terminal of the external battery is connected to the p-side and negative terminal to the n-side.",
      "The applied forward voltage opposes the built-in potential barrier (V_effective = V_0 - V), driving majority carriers toward the junction.",
      "As majority carriers neutralize ions at the junction boundaries, both the barrier potential height and the physical width of the depletion layer decrease."
    ],
    "hinglishMentorNote": "Forward bias lagane par built-in electric field oppose hoti hai, jisse barrier potential aur depletion layer width dono ghat jaate hain. Option (A) bilkul sahi hai.",
    "shortcutTrick": "Forward Bias -> Depletion width and Barrier potential BOTH DECREASE."
  },
  {
    "id": "neet-s2-phy-44",
    "track": "NEET",
    "subject": "Physics",
    "chapterId": "neet-set02-44",
    "chapterName": "Logic Gate Truth Table",
    "ncertRef": "NCERT 2026-27 (Logic Gate Truth Table)",
    "yearTag": "NEET 2023",
    "format": "MCQ",
    "difficulty": "Moderate",
    "prompt": "Which logic gate gives output Y = 0 only when both inputs are A = 1 and B = 1?",
    "options": [
      "NAND gate",
      "AND gate",
      "NOR gate",
      "XOR gate"
    ],
    "correctIndex": 0,
    "solutionSteps": [
      "A NAND gate is an AND gate followed by a NOT gate, giving output Boolean expression Y = NOT(A * B).",
      "When A = 1 and B = 1, A * B = 1, giving Y = NOT(1) = 0.",
      "For any other input combination (0,0; 0,1; 1,0), A * B = 0, so the output Y = NOT(0) = 1. Thus, output is 0 ONLY when both inputs are 1."
    ],
    "hinglishMentorNote": "NAND gate AND gate ka ulta hota hai, isliye jab dono inputs 1 hote hain tabhi output 0 banta hai. Option (A) bilkul sahi hai.",
    "shortcutTrick": "NAND Output: 0 ONLY when all inputs are 1 (Y = NOT(A AND B))."
  },
  {
    "id": "neet-s2-phy-45",
    "track": "NEET",
    "subject": "Physics",
    "chapterId": "neet-set02-45",
    "chapterName": "Torque on Loop in Field",
    "ncertRef": "NCERT 2026-27 (Torque on Loop in Field)",
    "yearTag": "NEET 2023",
    "format": "MCQ",
    "difficulty": "Tough",
    "prompt": "The torque experienced by a current loop of magnetic moment M in uniform magnetic field B is maximum when the angle between M and B is:",
    "options": [
      "90 deg",
      "0 deg",
      "180 deg",
      "45 deg"
    ],
    "correctIndex": 0,
    "solutionSteps": [
      "The torque on a planar magnetic dipole moment vector M in a uniform magnetic field vector B is given by vector product: tau = M x B.",
      "The magnitude is tau = M * B * sin(theta), where theta is the angle between M and B.",
      "The value of sin(theta) is maximum at theta = 90 degrees (sin 90 = 1), giving maximum torque tau_max = M * B."
    ],
    "hinglishMentorNote": "Torque ka formula M * B * sin(theta) hota hai aur sin function 90 degree par maximum (1) hota hai. Isliye Option (A) bilkul sahi hai.",
    "shortcutTrick": "tau = M * B * sin(theta) -> Max at theta = 90 deg."
  },
  {
    "id": "neet-s2-phy-46",
    "track": "NEET",
    "subject": "Physics",
    "chapterId": "neet-set02-46",
    "chapterName": "Self Inductance of Solenoid",
    "ncertRef": "NCERT 2026-27 (Self Inductance of Solenoid)",
    "yearTag": "NEET 2023",
    "format": "MCQ",
    "difficulty": "Easy",
    "prompt": "The self-inductance of a long solenoid of cross-sectional area A and length l with N turns is:",
    "options": [
      "u0 N^2 A / l",
      "u0 N A / l",
      "u0 N^2 A * l",
      "u0 N A * l"
    ],
    "correctIndex": 0,
    "solutionSteps": [
      "Magnetic field inside a long solenoid of n = N / l turns per unit length carrying current I is B = u0 * (N / l) * I.",
      "Total magnetic flux linked with all N turns of area A is Phi = N * B * A = N * [u0 * (N / l) * I] * A = (u0 * N^2 * A / l) * I.",
      "Using self-inductance definition L = Phi / I yields L = u0 * N^2 * A / l."
    ],
    "hinglishMentorNote": "Solenoid ka self-inductance turns ke square aur area ke directly proportional aur length ke inversely proportional hota hai: u0 N^2 A / l. Isliye Option (A) bilkul sahi hai.",
    "shortcutTrick": "Inductance of Solenoid: L = u0 * N^2 * A / l."
  },
  {
    "id": "neet-s2-phy-47",
    "track": "NEET",
    "subject": "Physics",
    "chapterId": "neet-set02-47",
    "chapterName": "Speed of EM Wave in Dielectric",
    "ncertRef": "NCERT 2026-27 (Speed of EM Wave in Dielectric)",
    "yearTag": "NEET 2023",
    "format": "MCQ",
    "difficulty": "Moderate",
    "prompt": "The speed of light in a non-magnetic dielectric medium of dielectric constant K = 4 is:",
    "options": [
      "1.5 * 10^8 m/s",
      "3.0 * 10^8 m/s",
      "0.75 * 10^8 m/s",
      "2.0 * 10^8 m/s"
    ],
    "correctIndex": 0,
    "solutionSteps": [
      "Refractive index n = sqrt(K) = sqrt(4) = 2.",
      "Speed v = c / n = (3 * 10^8) / 2 = 1.5 * 10^8 m/s."
    ],
    "hinglishMentorNote": "n = sqrt(K) = 2. Speed = c / 2. Isliye Option (A) bilkul sahi answer hai.",
    "shortcutTrick": "v = c / sqrt(K) = 3e8 / 2 = 1.5e8 m/s."
  },
  {
    "id": "neet-s2-phy-48",
    "track": "NEET",
    "subject": "Physics",
    "chapterId": "neet-set02-48",
    "chapterName": "Power in Series LCR",
    "ncertRef": "NCERT 2026-27 (Power in Series LCR)",
    "yearTag": "NEET 2023",
    "format": "MCQ",
    "difficulty": "Tough",
    "prompt": "In an AC circuit with impedance Z and resistance R, the power factor is given by:",
    "options": [
      "R / Z",
      "Z / R",
      "omega L / R",
      "R / (omega C)"
    ],
    "correctIndex": 0,
    "solutionSteps": [
      "Power factor is defined as the cosine of the phase angle phi between alternating voltage and current: cos phi = R / Z.",
      "In any series AC circuit, R represents the ohmic resistance and Z represents the total circuit impedance."
    ],
    "hinglishMentorNote": "AC circuit mein power factor hamesha resistance aur impedance ka ratio (R / Z) hota hai. Isliye Option (A) bilkul sahi hai.",
    "shortcutTrick": "Power Factor = cos phi = R / Z (Resistance / Impedance)."
  },
  {
    "id": "neet-s2-phy-49",
    "track": "NEET",
    "subject": "Physics",
    "chapterId": "neet-set02-49",
    "chapterName": "Photoelectric Stopping Potential",
    "ncertRef": "NCERT 2026-27 (Photoelectric Stopping Potential)",
    "yearTag": "NEET 2023",
    "format": "MCQ",
    "difficulty": "Easy",
    "prompt": "The stopping potential in a photoelectric experiment depends upon:",
    "options": [
      "Frequency of incident light and work function of emitter",
      "Intensity of incident light only",
      "Distance of source only",
      "Area of photosensitive plate"
    ],
    "correctIndex": 0,
    "solutionSteps": [
      "According to Einstein's photoelectric equation, e * V_0 = h * nu - W_0, where V_0 is stopping potential.",
      "Rearranging gives V_0 = (h * nu / e) - (W_0 / e), proving stopping potential depends solely on incident frequency nu and work function W_0.",
      "Stopping potential is completely independent of the intensity or distance of the incident light source."
    ],
    "hinglishMentorNote": "Stopping potential incident light ki frequency aur cathode material ke work function par nirbhar karta hai. Isliye Option (A) bilkul sahi hai.",
    "shortcutTrick": "Stopping potential depends on frequency & work function, NOT on intensity!"
  },
  {
    "id": "neet-s2-phy-50",
    "track": "NEET",
    "subject": "Physics",
    "chapterId": "neet-set02-50",
    "chapterName": "Nuclear Force Properties",
    "ncertRef": "NCERT 2026-27 (Nuclear Force Properties)",
    "yearTag": "NEET 2023",
    "format": "MCQ",
    "difficulty": "Moderate",
    "prompt": "Which of the following is a fundamental property of nuclear forces?",
    "options": [
      "Short-range, strongest force in nature, and charge-independent",
      "Long-range and inverse square law obeying",
      "Strongly dependent on electric charge",
      "Weakest force in nature"
    ],
    "correctIndex": 0,
    "solutionSteps": [
      "Nuclear forces are the strongest attractive forces in nature, operating over extremely short subatomic distances (~1 to 2 femtometres).",
      "They act equally between proton-proton, neutron-neutron, and proton-neutron pairs, confirming they are charge-independent.",
      "They do not obey the inverse-square law and drop rapidly to zero outside the nucleus."
    ],
    "hinglishMentorNote": "Nuclear forces nature ka sabse strong force hain jo short-range aur charge se bilkul independent hote hain. Isliye Option (A) bilkul sahi hai.",
    "shortcutTrick": "Nuclear force: Strongest + Short-range (< 2 fm) + Charge-independent."
  },
  {
    "id": "neet-s2-che-51",
    "track": "NEET",
    "subject": "Chemistry",
    "chapterId": "neet-set02-51",
    "chapterName": "Some Basic Concepts - Limiting Reagent",
    "ncertRef": "NCERT 2026-27 (Some Basic Concepts - Limiting Reagent)",
    "yearTag": "NEET 2022",
    "format": "MCQ",
    "difficulty": "Tough",
    "prompt": "In the reaction 2 H2(g) + O2(g) -> 2 H2O(g), if 4 g of H2 is reacted with 64 g of O2, the maximum mass of H2O formed is:",
    "options": [
      "36 g",
      "18 g",
      "72 g",
      "68 g"
    ],
    "correctIndex": 0,
    "solutionSteps": [
      "Moles of H2 = 4 g / 2 g/mol = 2 mol. Moles of O2 = 64 g / 32 g/mol = 2 mol.",
      "Stoichiometry requires 2 mol H2 for 1 mol O2. Here H2 is limiting reagent (consumes all 2 mol H2).",
      "Moles of H2O formed = 2 mol. Mass = 2 mol * 18 g/mol = 36 g."
    ],
    "hinglishMentorNote": "Limiting reagent pehle dhoondo: 2 mol H2 sirf 1 mol O2 use karega aur 2 mol H2O banayega. Isliye Option (A) bilkul sahi answer hai.",
    "shortcutTrick": "4 g H2 completely forms 36 g H2O."
  },
  {
    "id": "neet-s2-che-52",
    "track": "NEET",
    "subject": "Chemistry",
    "chapterId": "neet-set02-52",
    "chapterName": "Atomic Structure - de Broglie",
    "ncertRef": "NCERT 2026-27 (Atomic Structure - de Broglie)",
    "yearTag": "NEET 2024",
    "format": "MCQ",
    "difficulty": "Easy",
    "prompt": "The de Broglie wavelength of an electron accelerated from rest through a potential difference of V volts is given by:",
    "options": [
      "1.227 / sqrt(V) nm (12.27 / sqrt(V) A)",
      "12.27 * sqrt(V) nm",
      "0.1227 / V nm",
      "sqrt(V) / 1.227 nm"
    ],
    "correctIndex": 0,
    "solutionSteps": [
      "The de Broglie wavelength of an electron accelerated from rest through potential difference V is lambda = h / sqrt(2 * m * e * V).",
      "Substituting physical constants (m = 9.11e-31 kg, e = 1.6e-19 C, h = 6.626e-34 J s) gives lambda = 1.227 / sqrt(V) nm.",
      "In Angstrom units, this equals 12.27 / sqrt(V) A."
    ],
    "hinglishMentorNote": "Electron ke accelerate hone par de Broglie wavelength ka standard NCERT formula 1.227 / sqrt(V) nm hota hai. Isliye Option (A) bilkul sahi hai.",
    "shortcutTrick": "Shortcut: lambda = 1.227 / sqrt(V) nm = 12.27 / sqrt(V) Angstrom."
  },
  {
    "id": "neet-s2-che-53",
    "track": "NEET",
    "subject": "Chemistry",
    "chapterId": "neet-set02-53",
    "chapterName": "Atomic Structure - Uncertainty",
    "ncertRef": "NCERT 2026-27 (Atomic Structure - Uncertainty)",
    "yearTag": "NEET 2021",
    "format": "MCQ",
    "difficulty": "Moderate",
    "prompt": "According to Heisenberg uncertainty principle, the product of uncertainties in position and momentum is:",
    "options": [
      "delta x * delta p >= h / (4 pi)",
      "delta x * delta p >= h / (2 pi)",
      "delta x * delta p = h",
      "delta x * delta p <= h / (4 pi)"
    ],
    "correctIndex": 0,
    "solutionSteps": [
      "Heisenberg's uncertainty principle states that position and momentum of a subatomic particle cannot be measured simultaneously with exact precision.",
      "The fundamental mathematical relation is delta x * delta p >= h / (4 * pi).",
      "In terms of velocity uncertainty, this is expressed as delta x * delta v >= h / (4 * pi * m)."
    ],
    "hinglishMentorNote": "Heisenberg principle ke anusar position aur momentum uncertainties ka product hamesha h / (4 pi) se bada ya barabar hota hai. Isliye Option (A) bilkul sahi hai.",
    "shortcutTrick": "Heisenberg formula: delta x * delta p >= h / (4 pi)."
  },
  {
    "id": "neet-s2-che-54",
    "track": "NEET",
    "subject": "Chemistry",
    "chapterId": "neet-set02-54",
    "chapterName": "Periodic Properties - IE Anomaly",
    "ncertRef": "NCERT 2026-27 (Periodic Properties - IE Anomaly)",
    "yearTag": "NEET 2023",
    "format": "MCQ",
    "difficulty": "Tough",
    "prompt": "The first ionization enthalpy of Nitrogen (N) is greater than that of Oxygen (O) because:",
    "options": [
      "Nitrogen possesses a stable half-filled 2p^3 electronic configuration",
      "Oxygen has larger nuclear charge",
      "Nitrogen has smaller atomic radius",
      "Oxygen has extra electron shielding"
    ],
    "correctIndex": 0,
    "solutionSteps": [
      "Nitrogen configuration is 1s^2 2s^2 2p^3 (half-filled p-subshell, high exchange energy).",
      "Removing an electron from half-filled 2p^3 requires extra energy compared to removing paired electron from 2p^4 in oxygen."
    ],
    "hinglishMentorNote": "Half-filled subshell (2p^3) exceptionally stable hoti hai, isliye N ki IE1 O se zyada hoti hai. Isliye Option (A) bilkul sahi answer hai.",
    "shortcutTrick": "Half-filled 2p^3 stability => IE(N) > IE(O)."
  },
  {
    "id": "neet-s2-che-55",
    "track": "NEET",
    "subject": "Chemistry",
    "chapterId": "neet-set02-55",
    "chapterName": "Periodic Trends - Electron Gain Enthalpy",
    "ncertRef": "NCERT 2026-27 (Periodic Trends - Electron Gain Enthalpy)",
    "yearTag": "NEET 2022",
    "format": "MCQ",
    "difficulty": "Easy",
    "prompt": "Chlorine (Cl) has a more negative electron gain enthalpy than Fluorine (F) because:",
    "options": [
      "Fluorine has a compact 2p orbital leading to high interelectronic repulsions",
      "Chlorine has higher electronegativity",
      "Fluorine has higher metallic character",
      "Chlorine lacks vacant d-orbitals"
    ],
    "correctIndex": 0,
    "solutionSteps": [
      "Fluorine has very small 2p orbital size. Incoming electron experiences strong electron-electron repulsion.",
      "Chlorine has larger 3p orbital, easily accommodating extra electron, releasing more energy."
    ],
    "hinglishMentorNote": "NCERT classic anomaly: Cl has higher electron gain enthalpy than F due to small size of F. Isliye Option (A) bilkul sahi answer hai.",
    "shortcutTrick": "Compact 2p in F => high repulsion => Cl has more negative delta_eg H."
  },
  {
    "id": "neet-s2-che-56",
    "track": "NEET",
    "subject": "Chemistry",
    "chapterId": "neet-set02-56",
    "chapterName": "Chemical Bonding - Dipole Moment",
    "ncertRef": "NCERT 2026-27 (Chemical Bonding - Dipole Moment)",
    "yearTag": "NEET 2024",
    "format": "MCQ",
    "difficulty": "Moderate",
    "prompt": "Although both NH3 and NF3 have pyramidal geometry, the dipole moment of NH3 (1.47 D) is significantly higher than that of NF3 (0.24 D) because:",
    "options": [
      "In NH3, orbital dipole of lone pair reinforces N-H bond dipoles, while in NF3 it opposes N-F bond dipoles",
      "Fluorine is less electronegative than Hydrogen",
      "NF3 is planar",
      "NH3 has no lone pair"
    ],
    "correctIndex": 0,
    "solutionSteps": [
      "In NH3, N is more electronegative than H; bond dipoles point towards N (in same direction as lone pair dipole).",
      "In NF3, F is more electronegative than N; bond dipoles point away from N towards F, opposing lone pair dipole."
    ],
    "hinglishMentorNote": "NH3 me bond dipoles aur lone pair add hote hain; NF3 me cancel hote hain. Isliye Option (A) bilkul sahi answer hai.",
    "shortcutTrick": "NH3 dipoles reinforce lone pair; NF3 dipoles oppose lone pair."
  },
  {
    "id": "neet-s2-che-57",
    "track": "NEET",
    "subject": "Chemistry",
    "chapterId": "neet-set02-57",
    "chapterName": "Chemical Bonding - XeF4 Geometry",
    "ncertRef": "NCERT 2026-27 (Chemical Bonding - XeF4 Geometry)",
    "yearTag": "NEET 2021",
    "format": "MCQ",
    "difficulty": "Tough",
    "prompt": "The hybridization of Xenon and molecular shape of XeF4 are respectively:",
    "options": [
      "sp3d2, Square planar",
      "sp3d, Trigonal bipyramidal",
      "sp3d2, Octahedral",
      "sp3, Tetrahedral"
    ],
    "correctIndex": 0,
    "solutionSteps": [
      "Xenon has 8 valence electrons. In XeF4, it forms 4 single bonds with F and retains 2 lone pairs.",
      "Steric number = 4 bond pairs + 2 lone pairs = 6 => sp3d2 hybridization.",
      "Lone pairs occupy trans axial positions to minimize repulsions, producing square planar shape."
    ],
    "hinglishMentorNote": "XeF4 me 4 bond pairs + 2 lone pairs = sp3d2, Square Planar. Isliye Option (A) bilkul sahi answer hai.",
    "shortcutTrick": "XeF4 = sp3d2, Square Planar."
  },
  {
    "id": "neet-s2-che-58",
    "track": "NEET",
    "subject": "Chemistry",
    "chapterId": "neet-set02-58",
    "chapterName": "Chemical Bonding - PCl5 Bonds",
    "ncertRef": "NCERT 2026-27 (Chemical Bonding - PCl5 Bonds)",
    "yearTag": "NEET 2020",
    "format": "MCQ",
    "difficulty": "Easy",
    "prompt": "In gaseous PCl5 molecule, the two axial P-Cl bonds are longer and weaker than the three equatorial P-Cl bonds because:",
    "options": [
      "Axial bond pairs suffer greater electrostatic repulsion from equatorial bond pairs",
      "Axial bonds are formed by pure s-orbitals",
      "Equatorial bonds are ionic",
      "Axial bonds have no hybridization"
    ],
    "correctIndex": 0,
    "solutionSteps": [
      "In trigonal bipyramidal geometry (sp3d), axial bonds experience three 90 deg repulsions from equatorial pairs, while equatorial bonds experience only two 90 deg repulsions.",
      "Hence axial bonds are longer and weaker."
    ],
    "hinglishMentorNote": "PCl5 me axial bonds lambe aur kamzor hote hain repulsions ki wajah se. Isliye Option (A) bilkul sahi answer hai.",
    "shortcutTrick": "Axial bonds in PCl5 are longer due to higher 90 deg repulsions."
  },
  {
    "id": "neet-s2-che-59",
    "track": "NEET",
    "subject": "Chemistry",
    "chapterId": "neet-set02-59",
    "chapterName": "MOT - Bond Order & Magnetism",
    "ncertRef": "NCERT 2026-27 (MOT - Bond Order & Magnetism)",
    "yearTag": "NEET 2023",
    "format": "MCQ",
    "difficulty": "Moderate",
    "prompt": "Which of the following oxygen species is PARAMAGNETIC and has a bond order of 2.5?",
    "options": [
      "O2^+",
      "O2",
      "O2^-",
      "O2^2-"
    ],
    "correctIndex": 0,
    "solutionSteps": [
      "O2 has 16 e-. O2^+ has 15 e-.",
      "MO config: sigma 1s^2 sigma*1s^2 sigma 2s^2 sigma*2s^2 sigma 2pz^2 pi 2px^2 pi 2py^2 pi*2px^1.",
      "Bond order = (10 - 5) / 2 = 5 / 2 = 2.5.",
      "Presence of 1 unpaired electron in pi*2px makes O2^+ paramagnetic."
    ],
    "hinglishMentorNote": "O2^+ me 15 electrons hote hain, bond order 2.5 aur 1 unpaired electron (paramagnetic). Isliye Option (A) bilkul sahi answer hai.",
    "shortcutTrick": "15 electrons => Bond Order = 2.5 & Paramagnetic."
  },
  {
    "id": "neet-s2-che-60",
    "track": "NEET",
    "subject": "Chemistry",
    "chapterId": "neet-set02-60",
    "chapterName": "Thermodynamics - Standard State Enthalpy",
    "ncertRef": "NCERT 2026-27 (Thermodynamics - Standard State Enthalpy)",
    "yearTag": "NEET 2022",
    "format": "MCQ",
    "difficulty": "Tough",
    "prompt": "By convention, the standard enthalpy of formation (delta f H_deg) is taken as zero for which of the following substances?",
    "options": [
      "C(graphite) and O2(g)",
      "C(diamond) and O3(g)",
      "CO2(g)",
      "H2O(l)"
    ],
    "correctIndex": 0,
    "solutionSteps": [
      "Standard enthalpy of formation of an element in its most stable thermodynamic reference state at 298 K and 1 bar is zero.",
      "C(graphite) and O2(g) are standard reference states."
    ],
    "hinglishMentorNote": "Graphite standard state hai (delta f H = 0), Diamond ka zero nahi hota. Isliye Option (A) bilkul sahi answer hai.",
    "shortcutTrick": "Carbon standard state = Graphite."
  },
  {
    "id": "neet-s2-che-61",
    "track": "NEET",
    "subject": "Chemistry",
    "chapterId": "neet-set02-61",
    "chapterName": "Thermodynamics - Hess Law",
    "ncertRef": "NCERT 2026-27 (Thermodynamics - Hess Law)",
    "yearTag": "NEET 2021",
    "format": "MCQ",
    "difficulty": "Easy",
    "prompt": "Hess Law of constant heat summation is a direct consequence of the:",
    "options": [
      "First Law of Thermodynamics (Conservation of Energy)",
      "Second Law of Thermodynamics",
      "Third Law of Thermodynamics",
      "Zeroth Law"
    ],
    "correctIndex": 0,
    "solutionSteps": [
      "Hess's Law states that the total enthalpy change for a chemical reaction is independent of the pathway or number of steps taken.",
      "Since enthalpy (H) is a state function and energy is conserved, this directly reflects the First Law of Thermodynamics.",
      "If enthalpy depended on the route taken, a cyclic process could generate energy from nothing, violating energy conservation."
    ],
    "hinglishMentorNote": "Enthalpy ek state function hai aur Hess's Law energy conservation yani First Law of Thermodynamics par aadharit hai. Isliye Option (A) bilkul sahi hai.",
    "shortcutTrick": "Hess's Law = Path independent = First Law of Thermodynamics (Energy Conservation)."
  },
  {
    "id": "neet-s2-che-62",
    "track": "NEET",
    "subject": "Chemistry",
    "chapterId": "neet-set02-62",
    "chapterName": "Chemical Equilibrium - Inert Gas Addition",
    "ncertRef": "NCERT 2026-27 (Chemical Equilibrium - Inert Gas Addition)",
    "yearTag": "NEET 2024",
    "format": "MCQ",
    "difficulty": "Moderate",
    "prompt": "For the equilibrium reaction PCl5(g) <=> PCl3(g) + Cl2(g), addition of an inert gas at CONSTANT VOLUME causes:",
    "options": [
      "No shift in equilibrium position",
      "Shift in forward direction",
      "Shift in backward direction",
      "Precipitation of PCl5"
    ],
    "correctIndex": 0,
    "solutionSteps": [
      "At constant volume, addition of inert gas increases total pressure, but partial pressures and molar concentrations of reacting species remain completely unchanged.",
      "Hence equilibrium is unaffected."
    ],
    "hinglishMentorNote": "Constant volume par inert gas daalne se equilibrium par KOI asar nahi padta! Isliye Option (A) bilkul sahi answer hai.",
    "shortcutTrick": "Inert gas at constant V => NO EFFECT."
  },
  {
    "id": "neet-s2-che-63",
    "track": "NEET",
    "subject": "Chemistry",
    "chapterId": "neet-set02-63",
    "chapterName": "Ionic Equilibrium - Bronsted Acid Base",
    "ncertRef": "NCERT 2026-27 (Ionic Equilibrium - Bronsted Acid Base)",
    "yearTag": "NEET 2020",
    "format": "MCQ",
    "difficulty": "Tough",
    "prompt": "The conjugate base of HSO4^- and the conjugate acid of NH3 are respectively:",
    "options": [
      "SO4^2- and NH4^+",
      "H2SO4 and NH2^-",
      "SO4^2- and NH2^-",
      "H2SO4 and NH4^+"
    ],
    "correctIndex": 0,
    "solutionSteps": [
      "Conjugate base is formed by removing H+: HSO4^- - H+ -> SO4^2-.",
      "Conjugate acid is formed by adding H+: NH3 + H+ -> NH4^+."
    ],
    "hinglishMentorNote": "Conjugate base matlab 1 H+ nikaal do; Conjugate acid matlab 1 H+ jod do. Isliye Option (A) bilkul sahi answer hai.",
    "shortcutTrick": "Base: HSO4^- -> SO4^2-; Acid: NH3 -> NH4^+."
  },
  {
    "id": "neet-s2-che-64",
    "track": "NEET",
    "subject": "Chemistry",
    "chapterId": "neet-set02-64",
    "chapterName": "Solutions - Depression in Freezing Point",
    "ncertRef": "NCERT 2026-27 (Solutions - Depression in Freezing Point)",
    "yearTag": "NEET 2023",
    "format": "MCQ",
    "difficulty": "Easy",
    "prompt": "Ethylene glycol (molar mass = 62 g/mol) is added to car radiators as an antifreeze. If 124 g of ethylene glycol is dissolved in 1000 g of water, the freezing point of solution is (Kf for water = 1.86 K kg/mol):",
    "options": [
      "-3.72 deg C",
      "-1.86 deg C",
      "-7.44 deg C",
      "-0.93 deg C"
    ],
    "correctIndex": 0,
    "solutionSteps": [
      "Moles of solute = 124 / 62 = 2 mol. Molality m = 2 mol / 1 kg = 2 m.",
      "delta Tf = i * Kf * m = 1 * 1.86 * 2 = 3.72 K.",
      "Freezing point = 0 deg C - 3.72 deg C = -3.72 deg C."
    ],
    "hinglishMentorNote": "delta Tf depression hota hai, freezing point 0 - delta Tf = -3.72 deg C banega. Isliye Option (A) bilkul sahi answer hai.",
    "shortcutTrick": "m = 2 => delta Tf = 2 * 1.86 = 3.72 => Tf = -3.72 deg C."
  },
  {
    "id": "neet-s2-che-65",
    "track": "NEET",
    "subject": "Chemistry",
    "chapterId": "neet-set02-65",
    "chapterName": "Solutions - Osmotic Pressure",
    "ncertRef": "NCERT 2026-27 (Solutions - Osmotic Pressure)",
    "yearTag": "NEET 2021",
    "format": "MCQ",
    "difficulty": "Moderate",
    "prompt": "Osmotic pressure measurement is preferred over other colligative properties for determining molar masses of proteins and polymers because:",
    "options": [
      "It can be measured at room temperature and produces sizable measurable values for dilute solutions",
      "Proteins undergo hydrolysis at room temperature",
      "Other methods give zero values",
      "Proteins evaporate easily"
    ],
    "correctIndex": 0,
    "solutionSteps": [
      "Proteins are unstable at high boiling temperatures, and polymers have very low molality yielding tiny delta Tb or delta Tf.",
      "Osmotic pressure uses molarity at room temperature with large measurable hydrostatic heights."
    ],
    "hinglishMentorNote": "Biomolecules aur polymers ke liye Osmotic pressure best technique hai. Isliye Option (A) bilkul sahi answer hai.",
    "shortcutTrick": "Proteins molar mass = Osmotic pressure (measured at room temp)."
  },
  {
    "id": "neet-s2-che-66",
    "track": "NEET",
    "subject": "Chemistry",
    "chapterId": "neet-set02-66",
    "chapterName": "Electrochemistry - Kohlrausch Law",
    "ncertRef": "NCERT 2026-27 (Electrochemistry - Kohlrausch Law)",
    "yearTag": "NEET 2022",
    "format": "MCQ",
    "difficulty": "Tough",
    "prompt": "According to Kohlrausch law, the limiting molar conductivity of an electrolyte is equal to:",
    "options": [
      "Sum of individual limiting ionic conductivities of its constituent cations and anions",
      "Difference between ionic conductivities",
      "Product of conductivities",
      "Ratio of conductivities"
    ],
    "correctIndex": 0,
    "solutionSteps": [
      "Kohlrausch's law of independent migration of ions states that at infinite dilution, each ion migrates independently of its co-ion.",
      "The limiting molar conductivity of an electrolyte is the sum of the individual limiting ionic conductivities of its constituent cations and anions.",
      "Formula: Lambda^0_m = nu_+ * lambda^0_+ + nu_- * lambda^0_-, where nu_+ and nu_- are stoichiometric coefficients."
    ],
    "hinglishMentorNote": "Kohlrausch law ke mutabiq limiting molar conductivity sabhi constituent ions ki individual conductivities ka sum hoti hai. Isliye Option (A) bilkul sahi hai.",
    "shortcutTrick": "Kohlrausch Law: Lambda^0_m = Sum of (limiting cation + anion conductivities)."
  },
  {
    "id": "neet-s2-che-67",
    "track": "NEET",
    "subject": "Chemistry",
    "chapterId": "neet-set02-67",
    "chapterName": "Electrochemistry - Salt Bridge",
    "ncertRef": "NCERT 2026-27 (Electrochemistry - Salt Bridge)",
    "yearTag": "NEET 2024",
    "format": "MCQ",
    "difficulty": "Easy",
    "prompt": "The primary function of a salt bridge containing agar-agar gel and KCl in a galvanic cell is to:",
    "options": [
      "Maintain electrical neutrality in both half-cells and complete the circuit",
      "Increase the cell voltage by 1 V",
      "Prevent current flow",
      "Supply electrons to anode"
    ],
    "correctIndex": 0,
    "solutionSteps": [
      "A salt bridge contains an inert electrolyte like KCl or KNO3 embedded in agar-agar gel.",
      "It permits migration of ions to neutralize excess positive and negative charge accumulation in both half-cells, maintaining electrical neutrality.",
      "It completes the internal circuit and eliminates liquid junction potential without letting the two solutions mix."
    ],
    "hinglishMentorNote": "Salt bridge dono half-cells mein electrical neutrality maintain karta hai aur circuit ko complete karta hai. Isliye Option (A) bilkul sahi hai.",
    "shortcutTrick": "Salt bridge dual role: Maintains electrical neutrality + Completes circuit."
  },
  {
    "id": "neet-s2-che-68",
    "track": "NEET",
    "subject": "Chemistry",
    "chapterId": "neet-set02-68",
    "chapterName": "Chemical Kinetics - Pseudo First Order",
    "ncertRef": "NCERT 2026-27 (Chemical Kinetics - Pseudo First Order)",
    "yearTag": "NEET 2021",
    "format": "MCQ",
    "difficulty": "Moderate",
    "prompt": "The acid-catalyzed hydrolysis of ethyl acetate: CH3COOC2H5 + H2O -(H+)-> CH3COOH + C2H5OH is an example of a:",
    "options": [
      "Pseudo first order reaction",
      "Second order reaction",
      "Zero order reaction",
      "Third order reaction"
    ],
    "correctIndex": 0,
    "solutionSteps": [
      "Water is present in large excess, so its concentration remains practically constant throughout.",
      "Rate = k [Ester][H2O] = k' [Ester], exhibiting pseudo first order kinetics."
    ],
    "hinglishMentorNote": "Hydrolysis of ester me water excess me hota hai, isliye pseudo first order kahlata hai. Isliye Option (A) bilkul sahi answer hai.",
    "shortcutTrick": "Ester hydrolysis with excess H2O = Pseudo first order."
  },
  {
    "id": "neet-s2-che-69",
    "track": "NEET",
    "subject": "Chemistry",
    "chapterId": "neet-set02-69",
    "chapterName": "Chemical Kinetics - Arrhenius Plot",
    "ncertRef": "NCERT 2026-27 (Chemical Kinetics - Arrhenius Plot)",
    "yearTag": "NEET 2023",
    "format": "MCQ",
    "difficulty": "Tough",
    "prompt": "According to Arrhenius equation k = A * exp(-Ea / RT), the plot of ln(k) against 1/T yields a straight line with slope equal to:",
    "options": [
      "- Ea / R",
      "+ Ea / R",
      "- Ea / (2.303 R)",
      "+ A / R"
    ],
    "correctIndex": 0,
    "solutionSteps": [
      "Taking natural log: ln(k) = ln(A) - (Ea / R) * (1 / T).",
      "Comparing with y = mx + c (where y = ln k, x = 1/T), the slope m = - Ea / R."
    ],
    "hinglishMentorNote": "Agar log10(k) vs 1/T hota toh slope -Ea/(2.303 R) hota; ln(k) me direct -Ea/R hota hai. Isliye Option (A) bilkul sahi answer hai.",
    "shortcutTrick": "Slope of ln(k) vs 1/T = - Ea / R."
  },
  {
    "id": "neet-s2-che-70",
    "track": "NEET",
    "subject": "Chemistry",
    "chapterId": "neet-set02-70",
    "chapterName": "d-Block - KMnO4 Color",
    "ncertRef": "NCERT 2026-27 (d-Block - KMnO4 Color)",
    "yearTag": "NEET 2022",
    "format": "MCQ",
    "difficulty": "Easy",
    "prompt": "The intense purple/violet color of potassium permanganate (KMnO4) is attributed to:",
    "options": [
      "Charge transfer from oxygen ligands to manganese (LMCT)",
      "d-d electronic transition",
      "f-d electronic transition",
      "Polarization of potassium ion"
    ],
    "correctIndex": 0,
    "solutionSteps": [
      "In MnO4^-, Manganese has +7 oxidation state with [Ar] 3d^0 (no d-electrons for d-d transition).",
      "Its vivid color arises from Ligand to Metal Charge Transfer (LMCT) where electrons jump from oxygen 2p to vacant manganese 3d orbitals."
    ],
    "hinglishMentorNote": "KMnO4 me d-d transition nahi hota (Mn+7 has 3d0)! Color LMCT (charge transfer) se aata hai. Isliye Option (A) bilkul sahi answer hai.",
    "shortcutTrick": "KMnO4 purple color = LMCT (Charge Transfer)."
  },
  {
    "id": "neet-s2-che-71",
    "track": "NEET",
    "subject": "Chemistry",
    "chapterId": "neet-set02-71",
    "chapterName": "Coordination - Chelating Ligand",
    "ncertRef": "NCERT 2026-27 (Coordination - Chelating Ligand)",
    "yearTag": "NEET 2020",
    "format": "MCQ",
    "difficulty": "Moderate",
    "prompt": "Which of the following is a hexadentate chelating ligand widely used to treat lead poisoning?",
    "options": [
      "EDTA^4- (Ethylenediaminetetraacetate)",
      "Oxalate ion (ox^2-)",
      "Ethylenediamine (en)",
      "Dimethylglyoxime (DMG)"
    ],
    "correctIndex": 0,
    "solutionSteps": [
      "EDTA^4- (ethylenediaminetetraacetate) is a hexadentate chelating ligand having 2 nitrogen and 4 oxygen donor atoms.",
      "It binds strongly with toxic divalent lead ions (Pb^2+) to form an exceptionally stable, water-soluble chelate complex.",
      "This non-toxic chelate is safely excreted via urine, making calcium disodium EDTA the primary treatment for lead poisoning."
    ],
    "hinglishMentorNote": "EDTA^4- ek hexadentate chelating ligand hai jo lead poisoning ke clinical treatment mein use hota hai. Isliye Option (A) bilkul sahi hai.",
    "shortcutTrick": "EDTA = Hexadentate (2 N + 4 O donors) = Lead poisoning antidote."
  },
  {
    "id": "neet-s2-che-72",
    "track": "NEET",
    "subject": "Chemistry",
    "chapterId": "neet-set02-72",
    "chapterName": "Coordination - Cisplatin",
    "ncertRef": "NCERT 2026-27 (Coordination - Cisplatin)",
    "yearTag": "NEET 2024",
    "format": "MCQ",
    "difficulty": "Tough",
    "prompt": "The square planar complex cis-[Pt(NH3)2Cl2], known as cisplatin, is clinically used as an effective:",
    "options": [
      "Anticancer drug for chemotherapy",
      "Antibiotic",
      "Analgesic",
      "Antimalarial drug"
    ],
    "correctIndex": 0,
    "solutionSteps": [
      "Cisplatin is the cis-isomer of the square planar coordination compound [Pt(NH3)2Cl2].",
      "It binds and cross-links with purine bases in cellular DNA, inhibiting DNA replication and transcription in rapidly dividing cancer cells.",
      "It is widely used in chemotherapy, especially for treating testicular, ovarian, and cervical cancers."
    ],
    "hinglishMentorNote": "Cisplatin square planar complex cis-[Pt(NH3)2Cl2] ek pramukh anticancer drug hai. Isliye Option (A) bilkul sahi hai.",
    "shortcutTrick": "Cisplatin = cis-[Pt(NH3)2Cl2] = Cancer chemotherapy (trans-isomer is inactive)."
  },
  {
    "id": "neet-s2-che-73",
    "track": "NEET",
    "subject": "Chemistry",
    "chapterId": "neet-set02-73",
    "chapterName": "Coordination - Magnetic Moment",
    "ncertRef": "NCERT 2026-27 (Coordination - Magnetic Moment)",
    "yearTag": "NEET 2021",
    "format": "MCQ",
    "difficulty": "Easy",
    "prompt": "The spin-only magnetic moment of [Fe(H2O)6]^2+ (where Fe has 4 unpaired electrons) is approximately:",
    "options": [
      "4.90 BM",
      "2.83 BM",
      "5.92 BM",
      "1.73 BM"
    ],
    "correctIndex": 0,
    "solutionSteps": [
      "H2O is a weak field ligand; Fe^2+ (3d^6) has t2g^4 eg^2 configuration with n = 4 unpaired electrons.",
      "mu = sqrt(n(n + 2)) = sqrt(4 * 6) = sqrt(24) ~ 4.90 Bohr Magnetons (BM)."
    ],
    "hinglishMentorNote": "Spin-only formula: mu = sqrt(n(n+2)). 4 unpaired electrons = sqrt(24) = 4.9 BM. Isliye Option (A) bilkul sahi answer hai.",
    "shortcutTrick": "n = 4 => sqrt(24) ~ 4.90 BM."
  },
  {
    "id": "neet-s2-che-74",
    "track": "NEET",
    "subject": "Chemistry",
    "chapterId": "neet-set02-74",
    "chapterName": "GOC - Carbon Electronegativity",
    "ncertRef": "NCERT 2026-27 (GOC - Carbon Electronegativity)",
    "yearTag": "NEET 2023",
    "format": "MCQ",
    "difficulty": "Moderate",
    "prompt": "The correct decreasing order of electronegativity of hybrid carbon orbitals is:",
    "options": [
      "sp > sp2 > sp3",
      "sp3 > sp2 > sp",
      "sp2 > sp > sp3",
      "sp3 > sp > sp2"
    ],
    "correctIndex": 0,
    "solutionSteps": [
      "Electronegativity increases directly with percentage s-character because s-electrons are closer to the nucleus.",
      "sp (50% s) > sp2 (33.3% s) > sp3 (25% s)."
    ],
    "hinglishMentorNote": "Jitna zyada s-character, utna zyada electronegative carbon: sp > sp2 > sp3. Isliye Option (A) bilkul sahi answer hai.",
    "shortcutTrick": "% s-character: sp (50%) > sp2 (33%) > sp3 (25%)."
  },
  {
    "id": "neet-s2-che-75",
    "track": "NEET",
    "subject": "Chemistry",
    "chapterId": "neet-set02-75",
    "chapterName": "Hydrocarbons - Wurtz Reaction",
    "ncertRef": "NCERT 2026-27 (Hydrocarbons - Wurtz Reaction)",
    "yearTag": "NEET 2020",
    "format": "MCQ",
    "difficulty": "Tough",
    "prompt": "Which of the following alkanes CANNOT be prepared in good yield by the Wurtz reaction?",
    "options": [
      "Methane (CH4)",
      "Ethane",
      "Butane",
      "Hexane"
    ],
    "correctIndex": 0,
    "solutionSteps": [
      "Wurtz reaction couples two alkyl halides: 2 R-X + 2 Na -> R-R + 2 NaX.",
      "The resulting alkane must contain at least 2 carbon atoms (symmetrical even carbons). Methane (1 carbon) cannot be formed."
    ],
    "hinglishMentorNote": "Wurtz reaction se Methane (CH4) kabhi nahi ban sakta. Isliye Option (A) bilkul sahi answer hai.",
    "shortcutTrick": "Wurtz reaction cannot make Methane."
  },
  {
    "id": "neet-s2-che-76",
    "track": "NEET",
    "subject": "Chemistry",
    "chapterId": "neet-set02-76",
    "chapterName": "Hydrocarbons - Peroxide Effect",
    "ncertRef": "NCERT 2026-27 (Hydrocarbons - Peroxide Effect)",
    "yearTag": "NEET 2022",
    "format": "MCQ",
    "difficulty": "Easy",
    "prompt": "Anti-Markovnikov addition of hydrogen halide in presence of organic peroxides (Kharasch effect) is observed ONLY with:",
    "options": [
      "HBr",
      "HCl",
      "HF",
      "HI"
    ],
    "correctIndex": 0,
    "solutionSteps": [
      "For HCl, H-Cl bond is too strong (homolytic fission endothermic).",
      "For HI, I-I bond formation is favored over addition to alkene.",
      "Both propagation steps in free radical addition are exothermic ONLY for HBr."
    ],
    "hinglishMentorNote": "Peroxide effect sirf aur sirf HBr deta hai! HCl aur HI nahi dete. Isliye Option (A) bilkul sahi answer hai.",
    "shortcutTrick": "Peroxide effect = ONLY HBr."
  },
  {
    "id": "neet-s2-che-77",
    "track": "NEET",
    "subject": "Chemistry",
    "chapterId": "neet-set02-77",
    "chapterName": "Haloalkanes - SN1 Reactivity",
    "ncertRef": "NCERT 2026-27 (Haloalkanes - SN1 Reactivity)",
    "yearTag": "NEET 2024",
    "format": "MCQ",
    "difficulty": "Moderate",
    "prompt": "The reactivity of alkyl halides towards SN1 nucleophilic substitution reaction follows the order:",
    "options": [
      "3 deg > 2 deg > 1 deg > CH3X",
      "CH3X > 1 deg > 2 deg > 3 deg",
      "1 deg > 2 deg > 3 deg",
      "2 deg > 3 deg > 1 deg"
    ],
    "correctIndex": 0,
    "solutionSteps": [
      "SN1 proceeds through a carbocation intermediate in the rate-determining step.",
      "Carbocation stability order is 3 deg > 2 deg > 1 deg > CH3^+, which determines SN1 reactivity."
    ],
    "hinglishMentorNote": "SN1 carbocation stability par chalta hai: Tertiary (3 deg) sabse fast. Isliye Option (A) bilkul sahi answer hai.",
    "shortcutTrick": "SN1 reactivity: 3 deg > 2 deg > 1 deg."
  },
  {
    "id": "neet-s2-che-78",
    "track": "NEET",
    "subject": "Chemistry",
    "chapterId": "neet-set02-78",
    "chapterName": "Alcohols - Kolbe Reaction",
    "ncertRef": "NCERT 2026-27 (Alcohols - Kolbe Reaction)",
    "yearTag": "NEET 2021",
    "format": "MCQ",
    "difficulty": "Tough",
    "prompt": "Reaction of sodium phenoxide with carbon dioxide (CO2) at 400 K and 4-7 atm pressure followed by acidification yields:",
    "options": [
      "Salicylic acid (2-hydroxybenzoic acid)",
      "Salicylaldehyde",
      "Benzoic acid",
      "Picric acid"
    ],
    "correctIndex": 0,
    "solutionSteps": [
      "Phenol is converted into sodium phenoxide, which undergoes electrophilic aromatic substitution with CO2 at 400 K and 4 to 7 atm.",
      "The resulting sodium salicylate upon acidification yields 2-hydroxybenzoic acid (salicylic acid).",
      "This classic conversion is known as Kolbe's reaction."
    ],
    "hinglishMentorNote": "Sodium phenoxide par CO2 aur acidification se salicylic acid banta hai (Kolbe reaction). Isliye Option (A) bilkul sahi hai.",
    "shortcutTrick": "Kolbe's Reaction: Phenol + CO2 + H+ -> Salicylic acid (ortho product major)."
  },
  {
    "id": "neet-s2-che-79",
    "track": "NEET",
    "subject": "Chemistry",
    "chapterId": "neet-set02-79",
    "chapterName": "Ethers - Williamson Synthesis",
    "ncertRef": "NCERT 2026-27 (Ethers - Williamson Synthesis)",
    "yearTag": "NEET 2023",
    "format": "MCQ",
    "difficulty": "Easy",
    "prompt": "In the Williamson ether synthesis, reaction of sodium tert-butoxide (CH3)3C-O^- Na^+ with methyl bromide (CH3Br) yields:",
    "options": [
      "tert-Butyl methyl ether",
      "Isobutylene",
      "Dimethyl ether",
      "tert-Butyl alcohol"
    ],
    "correctIndex": 0,
    "solutionSteps": [
      "Methyl bromide is an unhindered primary halide, which readily undergoes SN2 substitution by bulky tert-butoxide nucleophile to form tert-butyl methyl ether.",
      "If tertiary halide was used, elimination would dominate."
    ],
    "hinglishMentorNote": "Primary halide (CH3Br) par SN2 substitution hoti hai, isliye ether banega. Isliye Option (A) bilkul sahi answer hai.",
    "shortcutTrick": "3 deg alkoxide + 1 deg halide = Ether."
  },
  {
    "id": "neet-s2-che-80",
    "track": "NEET",
    "subject": "Chemistry",
    "chapterId": "neet-set02-80",
    "chapterName": "Carbonyls - Iodoform Test",
    "ncertRef": "NCERT 2026-27 (Carbonyls - Iodoform Test)",
    "yearTag": "NEET 2022",
    "format": "MCQ",
    "difficulty": "Moderate",
    "prompt": "Which of the following organic compounds will give a positive yellow precipitate of iodoform (CHI3) with I2/NaOH?",
    "options": [
      "Acetone (CH3COCH3) and Ethanol (CH3CH2OH)",
      "Benzaldehyde",
      "Methanol",
      "Pentane-3-one"
    ],
    "correctIndex": 0,
    "solutionSteps": [
      "Iodoform test is given by compounds containing the CH3-C=O or CH3-CH(OH)- group.",
      "Acetone and ethanol both satisfy this structure, forming yellow CHI3 precipitate."
    ],
    "hinglishMentorNote": "Iodoform test CH3-CO ya CH3-CH(OH) group wale compounds dete hain. Isliye Option (A) bilkul sahi answer hai.",
    "shortcutTrick": "CH3-CO- or CH3-CH(OH)- => Positive Iodoform test."
  },
  {
    "id": "neet-s2-che-81",
    "track": "NEET",
    "subject": "Chemistry",
    "chapterId": "neet-set02-81",
    "chapterName": "Carboxylic Acids - HVZ Reaction",
    "ncertRef": "NCERT 2026-27 (Carboxylic Acids - HVZ Reaction)",
    "yearTag": "NEET 2024",
    "format": "MCQ",
    "difficulty": "Tough",
    "prompt": "Hell-Volhard-Zelinsky (HVZ) reaction involves the alpha-halogenation of carboxylic acids using:",
    "options": [
      "Cl2 or Br2 in presence of red phosphorus",
      "PCl5",
      "SOCl2",
      "Br2 in presence of FeBr3"
    ],
    "correctIndex": 0,
    "solutionSteps": [
      "Carboxylic acids containing at least one alpha-hydrogen react with Cl2 or Br2 in the presence of red phosphorus.",
      "The reaction selectively replaces an alpha-hydrogen atom with a halogen atom to yield an alpha-halo carboxylic acid.",
      "This named reaction is the Hell-Volhard-Zelinsky (HVZ) reaction."
    ],
    "hinglishMentorNote": "Carboxylic acids mein alpha-halogenation ke liye Cl2 ya Br2 with red phosphorus (HVZ reaction) use hota hai. Isliye Option (A) bilkul sahi hai.",
    "shortcutTrick": "HVZ reaction: R-CH2-COOH + X2 / Red P -> R-CH(X)-COOH (alpha-halogenation)."
  },
  {
    "id": "neet-s2-che-82",
    "track": "NEET",
    "subject": "Chemistry",
    "chapterId": "neet-set02-82",
    "chapterName": "Amines - Hinsberg Reagent",
    "ncertRef": "NCERT 2026-27 (Amines - Hinsberg Reagent)",
    "yearTag": "NEET 2021",
    "format": "MCQ",
    "difficulty": "Easy",
    "prompt": "Hinsberg reagent (Benzenesulfonyl chloride) reacts with a secondary amine to form a sulfonamide which is:",
    "options": [
      "Insoluble in aqueous KOH",
      "Soluble in aqueous KOH",
      "A gas",
      "Completely unreactive"
    ],
    "correctIndex": 0,
    "solutionSteps": [
      "Secondary amine (R2NH) forms N,N-dialkylbenzenesulfonamide, which lacks any acidic hydrogen atom on nitrogen, making it insoluble in alkali (KOH).",
      "Primary amine product has an acidic H, dissolving in KOH."
    ],
    "hinglishMentorNote": "Secondary amine ka sulfonamide KOH me insoluble hota hai kyunki nitrogen par H nahi bachta. Isliye Option (A) bilkul sahi answer hai.",
    "shortcutTrick": "Secondary amine + Hinsberg = Insoluble in KOH."
  },
  {
    "id": "neet-s2-che-83",
    "track": "NEET",
    "subject": "Chemistry",
    "chapterId": "neet-set02-83",
    "chapterName": "Biomolecules - Reducing Sugar",
    "ncertRef": "NCERT 2026-27 (Biomolecules - Reducing Sugar)",
    "yearTag": "NEET 2023",
    "format": "MCQ",
    "difficulty": "Moderate",
    "prompt": "Which of the following disaccharides is a NON-REDUCING sugar due to involvement of both anomeric carbons in glycosidic linkage?",
    "options": [
      "Sucrose",
      "Maltose",
      "Lactose",
      "Cellobiose"
    ],
    "correctIndex": 0,
    "solutionSteps": [
      "In sucrose, alpha-D-glucose (C1) and beta-D-fructose (C2) are linked via their respective reducing anomeric centers, leaving no free hemiacetal/hemiketal group.",
      "Hence sucrose is non-reducing."
    ],
    "hinglishMentorNote": "Sucrose non-reducing sugar hai kyunki dono anomeric carbons linkage me busy hote hain. Isliye Option (A) bilkul sahi answer hai.",
    "shortcutTrick": "Sucrose = Non-reducing sugar."
  },
  {
    "id": "neet-s2-che-84",
    "track": "NEET",
    "subject": "Chemistry",
    "chapterId": "neet-set02-84",
    "chapterName": "Biomolecules - Essential Amino Acids",
    "ncertRef": "NCERT 2026-27 (Biomolecules - Essential Amino Acids)",
    "yearTag": "NEET 2020",
    "format": "MCQ",
    "difficulty": "Tough",
    "prompt": "Which of the following amino acids is an ESSENTIAL amino acid that cannot be synthesized by the human body?",
    "options": [
      "Valine (and Lysine, Leucine)",
      "Glycine",
      "Alanine",
      "Glutamic acid"
    ],
    "correctIndex": 0,
    "solutionSteps": [
      "Essential amino acids must be obtained through dietary sources (Valine, Leucine, Isoleucine, Phenylalanine, Methionine, Threonine, Tryptophan, Lysine).",
      "Glycine, Alanine, and Glutamic acid are non-essential."
    ],
    "hinglishMentorNote": "Valine essential amino acid hai. Glycine, Alanine non-essential hain. Isliye Option (A) bilkul sahi answer hai.",
    "shortcutTrick": "Essential amino acids = Valine, Leucine, Lysine."
  },
  {
    "id": "neet-s2-che-85",
    "track": "NEET",
    "subject": "Chemistry",
    "chapterId": "neet-set02-85",
    "chapterName": "Coordination - IUPAC",
    "ncertRef": "NCERT 2026-27 (Coordination - IUPAC)",
    "yearTag": "NEET 2024",
    "format": "MCQ",
    "difficulty": "Easy",
    "prompt": "The correct formula for potassium trioxalatoferrate(III) is:",
    "options": [
      "K3[Fe(ox)3]",
      "K[Fe(ox)3]",
      "K2[Fe(ox)3]",
      "K3[Fe(ox)2]"
    ],
    "correctIndex": 0,
    "solutionSteps": [
      "Oxalate (ox) carries -2 charge. For [Fe(ox)3]^(3-): charge is (+3) + 3(-2) = -3.",
      "Balancing with 3 potassium cations (K+) gives K3[Fe(ox)3]."
    ],
    "hinglishMentorNote": "Fe(+3) + 3(-2) = -3. Teen K+ chahiye neutral karne ke liye. Isliye Option (A) bilkul sahi answer hai.",
    "shortcutTrick": "K3[Fe(C2O4)3]."
  },
  {
    "id": "neet-s2-che-86",
    "track": "NEET",
    "subject": "Chemistry",
    "chapterId": "neet-set02-86",
    "chapterName": "Empirical Formula",
    "ncertRef": "NCERT 2026-27 (Empirical Formula)",
    "yearTag": "NEET 2023",
    "format": "MCQ",
    "difficulty": "Moderate",
    "prompt": "A compound contains 40% Carbon, 6.7% Hydrogen, and 53.3% Oxygen by mass. Its empirical formula is:",
    "options": [
      "CH2O",
      "CHO",
      "C2H4O",
      "CH4O"
    ],
    "correctIndex": 0,
    "solutionSteps": [
      "Calculate moles in 100 g: C = 40 / 12 = 3.33; H = 6.7 / 1 = 6.70; O = 53.3 / 16 = 3.33.",
      "Divide each mole value by the smallest value (3.33): C = 1, H = 6.70 / 3.33 = 2.01 approx 2, O = 1.",
      "The simplest whole-number atomic ratio is 1 C : 2 H : 1 O, giving the empirical formula CH2O."
    ],
    "hinglishMentorNote": "Moles nikaal kar simplify karne par C, H aur O ka ratio 1 : 2 : 1 aata hai, jisse CH2O banta hai. Isliye Option (A) bilkul sahi hai.",
    "shortcutTrick": "C: 3.33, H: 6.67, O: 3.33 -> divide by 3.33 gives 1:2:1 -> CH2O."
  },
  {
    "id": "neet-s2-che-87",
    "track": "NEET",
    "subject": "Chemistry",
    "chapterId": "neet-set02-87",
    "chapterName": "Photoelectric Energy",
    "ncertRef": "NCERT 2026-27 (Photoelectric Energy)",
    "yearTag": "NEET 2023",
    "format": "MCQ",
    "difficulty": "Tough",
    "prompt": "The threshold wavelength for a metal is 600 nm. The work function in eV is (h c = 1240 eV nm):",
    "options": [
      "2.07 eV",
      "4.14 eV",
      "1.03 eV",
      "3.10 eV"
    ],
    "correctIndex": 0,
    "solutionSteps": [
      "Work function phi_0 is related to threshold wavelength lambda_0 by phi_0 = (h * c) / lambda_0.",
      "Given h * c = 1240 eV nm and threshold wavelength lambda_0 = 600 nm.",
      "Calculation: phi_0 = 1240 / 600 = 2.067 eV, which rounds off to 2.07 eV."
    ],
    "hinglishMentorNote": "Formula W = 1240 / lambda_0 (nm) lagane par 1240 / 600 = 2.07 eV milta hai. Isliye Option (A) bilkul sahi hai.",
    "shortcutTrick": "Work function in eV = 1240 / lambda_0 (in nm) = 1240 / 600 = 2.07 eV."
  },
  {
    "id": "neet-s2-che-88",
    "track": "NEET",
    "subject": "Chemistry",
    "chapterId": "neet-set02-88",
    "chapterName": "Electronegativity Scale",
    "ncertRef": "NCERT 2026-27 (Electronegativity Scale)",
    "yearTag": "NEET 2023",
    "format": "MCQ",
    "difficulty": "Easy",
    "prompt": "On the Pauling electronegativity scale, the most electronegative element is:",
    "options": [
      "Fluorine (4.0)",
      "Oxygen (3.5)",
      "Chlorine (3.0)",
      "Nitrogen (3.0)"
    ],
    "correctIndex": 0,
    "solutionSteps": [
      "Electronegativity increases across a period from left to right and decreases down a group.",
      "Fluorine has the smallest atomic radius and maximum effective nuclear pull among non-noble elements.",
      "On the Pauling scale, fluorine is assigned the highest electronegativity value of 4.0."
    ],
    "hinglishMentorNote": "Periodic table mein Fluorine sabse jyada electronegative element hai jiski Pauling scale value 4.0 hai. Isliye Option (A) bilkul sahi hai.",
    "shortcutTrick": "Highest electronegativity order: F (4.0) > O (3.5) > N (3.0) = Cl (3.0)."
  },
  {
    "id": "neet-s2-che-89",
    "track": "NEET",
    "subject": "Chemistry",
    "chapterId": "neet-set02-89",
    "chapterName": "Paramagnetic Molecule",
    "ncertRef": "NCERT 2026-27 (Paramagnetic Molecule)",
    "yearTag": "NEET 2023",
    "format": "MCQ",
    "difficulty": "Moderate",
    "prompt": "Which of the following diatomic gas molecules is PARAMAGNETIC due to presence of two unpaired electrons in antibonding pi* orbitals?",
    "options": [
      "O2",
      "N2",
      "F2",
      "CO"
    ],
    "correctIndex": 0,
    "solutionSteps": [
      "According to Molecular Orbital Theory, O2 has 16 electrons with valence configuration (sigma 2pz)^2 (pi 2px)^2 = (pi 2py)^2 (pi* 2px)^1 = (pi* 2py)^1.",
      "The presence of two unpaired electrons in degenerate antibonding pi* orbitals makes O2 paramagnetic.",
      "Molecules N2, F2, and CO have all electrons completely paired, making them diamagnetic."
    ],
    "hinglishMentorNote": "O2 ke antibonding pi* orbitals mein do unpaired electrons hone ke karan ye paramagnetic hota hai. Isliye Option (A) bilkul sahi hai.",
    "shortcutTrick": "MOT trick: Diatomic species with 10 or 16 electrons (B2, O2) are paramagnetic with 2 unpaired electrons!"
  },
  {
    "id": "neet-s2-che-90",
    "track": "NEET",
    "subject": "Chemistry",
    "chapterId": "neet-set02-90",
    "chapterName": "Entropy of Phase Change",
    "ncertRef": "NCERT 2026-27 (Entropy of Phase Change)",
    "yearTag": "NEET 2023",
    "format": "MCQ",
    "difficulty": "Tough",
    "prompt": "The entropy of vaporization of a liquid delta S_vap is given by:",
    "options": [
      "delta H_vap / T_b",
      "delta H_vap * T_b",
      "T_b / delta H_vap",
      "delta H_vap - T_b"
    ],
    "correctIndex": 0,
    "solutionSteps": [
      "At the normal boiling point T_b, liquid and vapour phases are in dynamic equilibrium (delta G = 0).",
      "From the relation delta G = delta H_vap - T_b * delta S_vap = 0, we get delta S_vap = delta H_vap / T_b.",
      "The boiling temperature T_b must always be expressed in Kelvin."
    ],
    "hinglishMentorNote": "Boiling point par phase change equilibrium mein hota hai, jahan delta S_vap = delta H_vap / T_b hota hai. Isliye Option (A) bilkul sahi hai.",
    "shortcutTrick": "Reversible phase transition at T_b: delta S = delta H / T_b."
  },
  {
    "id": "neet-s2-che-91",
    "track": "NEET",
    "subject": "Chemistry",
    "chapterId": "neet-set02-91",
    "chapterName": "Buffer Capacity",
    "ncertRef": "NCERT 2026-27 (Buffer Capacity)",
    "yearTag": "NEET 2023",
    "format": "MCQ",
    "difficulty": "Easy",
    "prompt": "A buffer solution has maximum buffer capacity when:",
    "options": [
      "[Salt] = [Acid] (pH = pKa)",
      "[Salt] >> [Acid]",
      "[Acid] >> [Salt]",
      "pH = 7"
    ],
    "correctIndex": 0,
    "solutionSteps": [
      "According to the Henderson-Hasselbalch equation: pH = pKa + log([Salt] / [Acid]).",
      "A buffer resists change in pH most effectively when the concentrations of conjugate base and weak acid are equal: [Salt] = [Acid].",
      "When [Salt] = [Acid], log(1) = 0, which makes pH = pKa and maximizes buffer capacity."
    ],
    "hinglishMentorNote": "Jab salt aur acid ka concentration barabar hota hai ([Salt] = [Acid]), tab buffer capacity maximum hoti hai aur pH = pKa hota hai. Isliye Option (A) bilkul sahi hai.",
    "shortcutTrick": "Maximum buffer capacity condition: [Salt] = [Acid] => pH = pKa."
  },
  {
    "id": "neet-s2-che-92",
    "track": "NEET",
    "subject": "Chemistry",
    "chapterId": "neet-set02-92",
    "chapterName": "Degree of Dissociation",
    "ncertRef": "NCERT 2026-27 (Degree of Dissociation)",
    "yearTag": "NEET 2023",
    "format": "MCQ",
    "difficulty": "Moderate",
    "prompt": "The degree of dissociation alpha of a weak electrolyte is related to its molar conductivity Lambda_m and limiting molar conductivity Lambda_deg_m by:",
    "options": [
      "alpha = Lambda_m / Lambda_deg_m",
      "alpha = Lambda_deg_m / Lambda_m",
      "alpha = Lambda_m * Lambda_deg_m",
      "alpha = sqrt(Lambda_m / Lambda_deg_m)"
    ],
    "correctIndex": 0,
    "solutionSteps": [
      "At infinite dilution, a weak electrolyte is assumed to be 100% dissociated, giving limiting molar conductivity Lambda_deg_m.",
      "At any concentration c, the observed molar conductivity Lambda_m is directly proportional to the fraction of ionized molecules.",
      "Therefore, the degree of dissociation is given by alpha = Lambda_m / Lambda_deg_m."
    ],
    "hinglishMentorNote": "Weak electrolyte ke liye dissociation fraction alpha = Lambda_m / Lambda_deg_m hota hai. Isliye Option (A) bilkul sahi hai.",
    "shortcutTrick": "Arrhenius-Kohlrausch relation: alpha = Lambda_m / Lambda^0_m."
  },
  {
    "id": "neet-s2-che-93",
    "track": "NEET",
    "subject": "Chemistry",
    "chapterId": "neet-set02-93",
    "chapterName": "Faraday Second Law",
    "ncertRef": "NCERT 2026-27 (Faraday Second Law)",
    "yearTag": "NEET 2023",
    "format": "MCQ",
    "difficulty": "Tough",
    "prompt": "When the same quantity of electricity is passed through different electrolytes, the masses of substances liberated at electrodes are proportional to their:",
    "options": [
      "Chemical equivalent weights (E)",
      "Atomic numbers",
      "Densities",
      "Valencies"
    ],
    "correctIndex": 0,
    "solutionSteps": [
      "Faraday's Second Law of Electrolysis states that when equal quantity of electricity passes through different electrolytic solutions, masses liberated at electrodes are proportional to their equivalent weights.",
      "Mathematically: m_1 / m_2 = E_1 / E_2, where E is the chemical equivalent weight.",
      "Equivalent weight equals atomic mass divided by the valency factor (n-factor)."
    ],
    "hinglishMentorNote": "Faraday ke second law ke anusar same charge pass hone par mass deposited chemical equivalent weight (E) ke directly proportional hota hai. Isliye Option (A) bilkul sahi hai.",
    "shortcutTrick": "Faraday's 2nd Law: W proportional to E (Equivalent Weight = Atomic mass / Valency)."
  },
  {
    "id": "neet-s2-che-94",
    "track": "NEET",
    "subject": "Chemistry",
    "chapterId": "neet-set02-94",
    "chapterName": "Catalyst & Equilibrium",
    "ncertRef": "NCERT 2026-27 (Catalyst & Equilibrium)",
    "yearTag": "NEET 2023",
    "format": "MCQ",
    "difficulty": "Easy",
    "prompt": "The addition of a catalyst to a reversible chemical reaction:",
    "options": [
      "Increases the rates of both forward and reverse reactions equally without altering equilibrium constant",
      "Increases only forward rate",
      "Increases equilibrium constant Kc",
      "Shifts equilibrium towards products"
    ],
    "correctIndex": 0,
    "solutionSteps": [
      "A catalyst lowers the activation energy by the exact same amount for both forward and reverse reactions by offering an alternate pathway.",
      "Consequently, both forward and backward reaction rates increase by the same factor.",
      "Because the ratio of rate constants k_f / k_b remains unchanged, the equilibrium constant Kc is unaffected and equilibrium is simply reached faster."
    ],
    "hinglishMentorNote": "Catalyst forward aur reverse dono reaction speeds ko barabar badhata hai, isliye equilibrium constant Kc par koi asar nahi hota. Isliye Option (A) bilkul sahi hai.",
    "shortcutTrick": "Catalyst effect: Speeds up both forward & reverse rates equally; NO change in Kc or equilibrium position."
  },
  {
    "id": "neet-s2-che-95",
    "track": "NEET",
    "subject": "Chemistry",
    "chapterId": "neet-set02-95",
    "chapterName": "Transition Metals Melting Point",
    "ncertRef": "NCERT 2026-27 (Transition Metals Melting Point)",
    "yearTag": "NEET 2023",
    "format": "MCQ",
    "difficulty": "Moderate",
    "prompt": "Transition metals have high melting and boiling points due to:",
    "options": [
      "Involvement of both (n-1)d and ns electrons in metallic bonding",
      "Weak metallic bonding",
      "Large atomic radii",
      "Absence of covalent bonds"
    ],
    "correctIndex": 0,
    "solutionSteps": [
      "Transition elements have valence electrons in both the outer ns orbital and the penultimate (n-1)d subshell.",
      "Both ns electrons and unpaired (n-1)d electrons participate actively in metallic and covalent bonding.",
      "Greater number of participating electrons forms exceptionally strong interatomic metallic bonds, leading to high enthalpies of atomization and high melting/boiling points."
    ],
    "hinglishMentorNote": "Transition metals mein ns aur (n-1)d dono ke electrons metallic bonding mein hissa lete hain, jisse lattice bohot strong ho jata hai. Isliye Option (A) bilkul sahi hai.",
    "shortcutTrick": "Transition metals high MP/BP = Strong bonding from both (n-1)d and ns electrons."
  },
  {
    "id": "neet-s2-che-96",
    "track": "NEET",
    "subject": "Chemistry",
    "chapterId": "neet-set02-96",
    "chapterName": "Spectrochemical Series",
    "ncertRef": "NCERT 2026-27 (Spectrochemical Series)",
    "yearTag": "NEET 2023",
    "format": "MCQ",
    "difficulty": "Tough",
    "prompt": "Which of the following ligands is a STRONG FIELD ligand that causes pairing of d-electrons according to spectrochemical series?",
    "options": [
      "CN^- and CO",
      "Cl^-",
      "F^-",
      "I^-"
    ],
    "correctIndex": 0,
    "solutionSteps": [
      "In the spectrochemical series, ligands are arranged in increasing order of crystal field splitting energy (Delta_o).",
      "Halide ions like I^-, Br^-, Cl^-, and F^- are weak field ligands with small Delta_o values.",
      "Pi-acceptor ligands like CN^- and CO create a large Delta_o exceeding the pairing energy (Delta_o > P), forcing d-electrons to pair up."
    ],
    "hinglishMentorNote": "Spectrochemical series mein CN- aur CO sabse strong field ligands hain jo d-electrons ko pair up karwa dete hain. Isliye Option (A) bilkul sahi hai.",
    "shortcutTrick": "Spectrochemical series: Halides (Weak) < O-donors < N-donors < C-donors (CN-, CO Strongest)."
  },
  {
    "id": "neet-s2-che-97",
    "track": "NEET",
    "subject": "Chemistry",
    "chapterId": "neet-set02-97",
    "chapterName": "Optical Isomerism",
    "ncertRef": "NCERT 2026-27 (Optical Isomerism)",
    "yearTag": "NEET 2023",
    "format": "MCQ",
    "difficulty": "Easy",
    "prompt": "Which of the following molecules contains a chiral carbon and exhibits optical isomerism?",
    "options": [
      "Lactic acid (CH3-CH(OH)-COOH)",
      "Acetic acid",
      "Ethanol",
      "Propionic acid"
    ],
    "correctIndex": 0,
    "solutionSteps": [
      "A chiral carbon is an sp3-hybridized carbon bonded to four chemically distinct atoms or groups.",
      "In lactic acid (CH3-CH(OH)-COOH), the C-2 carbon is bonded to four different groups: -H, -OH, -CH3, and -COOH.",
      "Because of this chiral center and lack of internal symmetry, lactic acid exists as non-superimposable d- and l-enantiomers exhibiting optical isomerism."
    ],
    "hinglishMentorNote": "Lactic acid ke central carbon par chaar alag groups (-H, -OH, -CH3, -COOH) jude hote hain, isliye ye chiral hokar optical isomerism dikhata hai. Isliye Option (A) bilkul sahi hai.",
    "shortcutTrick": "Lactic acid = CH3-CH*(OH)-COOH has 1 chiral carbon -> Exists as d- and l-isomers!"
  },
  {
    "id": "neet-s2-che-98",
    "track": "NEET",
    "subject": "Chemistry",
    "chapterId": "neet-set02-98",
    "chapterName": "Gabriel Phthalimide Synthesis",
    "ncertRef": "NCERT 2026-27 (Gabriel Phthalimide Synthesis)",
    "yearTag": "NEET 2023",
    "format": "MCQ",
    "difficulty": "Moderate",
    "prompt": "Gabriel phthalimide synthesis is exclusively used for the preparation of:",
    "options": [
      "Primary aliphatic amines",
      "Secondary amines",
      "Tertiary amines",
      "Aromatic primary amines"
    ],
    "correctIndex": 0,
    "solutionSteps": [
      "Potassium phthalimide undergoes an SN2 nucleophilic substitution with an alkyl halide (R-X) to give N-alkylphthalimide.",
      "Hydrolysis of N-alkylphthalimide produces a pure primary aliphatic amine (R-NH2) along with phthalic acid salt.",
      "Aromatic primary amines cannot be prepared by this method because aryl halides do not undergo nucleophilic substitution (SN2) with phthalimide ion."
    ],
    "hinglishMentorNote": "Gabriel phthalimide reaction se exclusively pure primary aliphatic amines bante hain, aromatic amines nahi. Isliye Option (A) bilkul sahi hai.",
    "shortcutTrick": "Gabriel Phthalimide Synthesis = Pure 1 degree aliphatic amines only (NO aromatic, NO 2/3 degree)."
  },
  {
    "id": "neet-s2-che-99",
    "track": "NEET",
    "subject": "Chemistry",
    "chapterId": "neet-set02-99",
    "chapterName": "Peptide Bond Formation",
    "ncertRef": "NCERT 2026-27 (Peptide Bond Formation)",
    "yearTag": "NEET 2023",
    "format": "MCQ",
    "difficulty": "Tough",
    "prompt": "During the formation of a peptide bond between two amino acids, the eliminated molecule is:",
    "options": [
      "Water (H2O)",
      "Carbon dioxide",
      "Ammonia",
      "Hydrogen"
    ],
    "correctIndex": 0,
    "solutionSteps": [
      "During peptide bond synthesis, the carboxylic group (-COOH) of one amino acid reacts with the amino group (-NH2) of the adjacent amino acid.",
      "This condensation reaction eliminates one molecule of water (H2O), forming a stable covalent -CO-NH- peptide linkage."
    ],
    "hinglishMentorNote": "Jab do amino acids aapas mein judte hain, toh -COOH aur -NH2 group ke milne se condensation hota hai aur paani (H2O) bahar nikalta hai. Isliye Option (A) bilkul sahi hai.",
    "shortcutTrick": "Peptide linkage = Condensation reaction = H2O eliminated (-CO-NH- formed)."
  },
  {
    "id": "neet-s2-che-100",
    "track": "NEET",
    "subject": "Chemistry",
    "chapterId": "neet-set02-100",
    "chapterName": "RNA Structure",
    "ncertRef": "NCERT 2026-27 (RNA Structure)",
    "yearTag": "NEET 2023",
    "format": "MCQ",
    "difficulty": "Easy",
    "prompt": "The sugar moiety present in RNA nucleotides is:",
    "options": [
      "beta-D-Ribose",
      "beta-D-2-Deoxyribose",
      "alpha-D-Glucose",
      "beta-D-Fructose"
    ],
    "correctIndex": 0,
    "solutionSteps": [
      "Nucleotides of RNA contain the five-carbon aldopentose beta-D-ribose as their sugar moiety.",
      "In contrast, DNA contains beta-D-2-deoxyribose, which lacks an oxygen atom at the C-2 position."
    ],
    "hinglishMentorNote": "RNA ke nucleotides mein pentose sugar beta-D-ribose hoti hai jiske carbon-2 par -OH group present hota hai. Isliye Option (A) bilkul sahi hai.",
    "shortcutTrick": "RNA = Ribose sugar (-OH at C2); DNA = 2-Deoxyribose (Oxygen missing at C2)."
  },
  {
    "id": "neet-s2-bot-101",
    "track": "NEET",
    "subject": "Biology",
    "chapterId": "neet-set02-101",
    "chapterName": "Biological Classification - Mycoplasma",
    "ncertRef": "NCERT 2026-27 (Biological Classification - Mycoplasma)",
    "yearTag": "NEET 2022",
    "format": "MCQ",
    "difficulty": "Moderate",
    "prompt": "Which of the following organisms completely lack a cell wall, are the smallest living cells known, and can survive without oxygen?",
    "options": [
      "Mycoplasma (PPLO)",
      "Cyanobacteria",
      "Euglena",
      "Bacteriophages"
    ],
    "correctIndex": 0,
    "solutionSteps": [
      "According to NCERT, Mycoplasma (PPLO) are organisms that completely lack a cell wall.",
      "They are the smallest known living cells (0.1 to 0.3 micrometers) and can survive anaerobically without oxygen."
    ],
    "hinglishMentorNote": "Mycoplasma sabse chhote living cells hain jinme koi cell wall nahi hoti aur ye bina oxygen ke bhi survive kar sakte hain. Isliye Option (A) bilkul sahi hai.",
    "shortcutTrick": "Mycoplasma = No cell wall + Smallest cell + Anaerobic survival."
  },
  {
    "id": "neet-s2-bot-102",
    "track": "NEET",
    "subject": "Biology",
    "chapterId": "neet-set02-102",
    "chapterName": "Biological Classification - Fungi",
    "ncertRef": "NCERT 2026-27 (Biological Classification - Fungi)",
    "yearTag": "NEET 2021",
    "format": "MCQ",
    "difficulty": "Tough",
    "prompt": "The cell walls of most fungi are composed of a tough nitrogen-containing polysaccharide called:",
    "options": [
      "Chitin and glucans",
      "Cellulose and pectin",
      "Hemicellulose",
      "Peptidoglycan"
    ],
    "correctIndex": 0,
    "solutionSteps": [
      "The fungal cell wall is primarily composed of chitin, a tough polymer of N-acetylglucosamine (NAG), along with glucans.",
      "Plant cell walls are made of cellulose and pectin, whereas bacterial walls contain peptidoglycan."
    ],
    "hinglishMentorNote": "Fungi ki cell wall chitin aur glucans ki bani hoti hai, jo ek tough nitrogenous polysaccharide hai. Isliye Option (A) bilkul sahi hai.",
    "shortcutTrick": "Fungal wall = Chitin (N-acetylglucosamine polymer) + Glucans."
  },
  {
    "id": "neet-s2-bot-103",
    "track": "NEET",
    "subject": "Biology",
    "chapterId": "neet-set02-103",
    "chapterName": "Ecology - Lichens as Bioindicators",
    "ncertRef": "NCERT 2026-27 (Ecology - Lichens as Bioindicators)",
    "yearTag": "NEET 2023",
    "format": "MCQ",
    "difficulty": "Easy",
    "prompt": "Lichens are well known to be sensitive bio-indicators of which environmental pollutant?",
    "options": [
      "Sulfur dioxide (SO2) in air",
      "Carbon monoxide",
      "Heavy metals in water",
      "Nitrogen gas"
    ],
    "correctIndex": 0,
    "solutionSteps": [
      "Lichens are symbiotic associations between an alga and a fungus that are extremely sensitive to air pollutants, especially sulfur dioxide (SO2).",
      "They fail to grow in polluted industrial and urban areas, serving as reliable natural bio-indicators of SO2 air pollution."
    ],
    "hinglishMentorNote": "Lichens sulfur dioxide (SO2) pollution ke prati behad sensitive hote hain aur polluted hawa mein grow nahi karte. Isliye Option (A) bilkul sahi hai.",
    "shortcutTrick": "Lichens = SO2 pollution indicators (No growth in polluted air)."
  },
  {
    "id": "neet-s2-bot-104",
    "track": "NEET",
    "subject": "Biology",
    "chapterId": "neet-set02-104",
    "chapterName": "Plant Kingdom - Gymnosperms",
    "ncertRef": "NCERT 2026-27 (Plant Kingdom - Gymnosperms)",
    "yearTag": "NEET 2020",
    "format": "MCQ",
    "difficulty": "Moderate",
    "prompt": "In gymnosperms (e.g. Pinus, Cycas), the seeds are termed \"naked\" because:",
    "options": [
      "Ovules are not enclosed within an ovary wall before and after fertilization",
      "Seeds lack seed coats",
      "Plants do not produce seeds",
      "Embryos lack cotyledons"
    ],
    "correctIndex": 0,
    "solutionSteps": [
      "In gymnosperms (gymnos = naked, sperma = seed), ovules are borne exposed directly on the megasporophylls.",
      "Because there is no surrounding ovary wall either before or after fertilization, seeds remain uncovered and no true fruit is formed."
    ],
    "hinglishMentorNote": "Gymnosperms mein ovary wall absent hoti hai, isliye ovules fertilization se pehle aur baad dono waqt exposed yaani naked rehte hain. Isliye Option (A) bilkul sahi hai.",
    "shortcutTrick": "Gymnosperms = Naked seeds (No ovary wall -> No fruit)."
  },
  {
    "id": "neet-s2-bot-105",
    "track": "NEET",
    "subject": "Biology",
    "chapterId": "neet-set02-105",
    "chapterName": "Morphology - Pneumatophores",
    "ncertRef": "NCERT 2026-27 (Morphology - Pneumatophores)",
    "yearTag": "NEET 2022",
    "format": "MCQ",
    "difficulty": "Tough",
    "prompt": "Pneumatophores (respiratory roots) that grow vertically upwards out of marshy saline mud are found in:",
    "options": [
      "Rhizophora (Mangroves)",
      "Banyan tree (Ficus)",
      "Maize",
      "Sweet potato"
    ],
    "correctIndex": 0,
    "solutionSteps": [
      "Rhizophora grows in saline coastal swamps and marshes where waterlogged soil lacks sufficient oxygen for root respiration.",
      "Many roots emerge vertically upward out of the mud (negatively geotropic) as pneumatophores to absorb atmospheric oxygen."
    ],
    "hinglishMentorNote": "Rhizophora jaise mangrove plants marshy aur saline areas mein ugte hain, jahan oxygen pane ke liye roots vertically upar aati hain. Isliye Option (A) bilkul sahi hai.",
    "shortcutTrick": "Rhizophora = Pneumatophores = Upward respiratory roots (Negatively geotropic)."
  },
  {
    "id": "neet-s2-bot-106",
    "track": "NEET",
    "subject": "Biology",
    "chapterId": "neet-set02-106",
    "chapterName": "Morphology - Homologous Structures",
    "ncertRef": "NCERT 2026-27 (Morphology - Homologous Structures)",
    "yearTag": "NEET 2024",
    "format": "MCQ",
    "difficulty": "Easy",
    "prompt": "Thorns in Bougainvillea and tendrils in Cucurbita are examples of:",
    "options": [
      "Homologous organs (stem modifications for protection and climbing)",
      "Analogous organs",
      "Root modifications",
      "Leaf modifications"
    ],
    "correctIndex": 0,
    "solutionSteps": [
      "Both the thorns of Bougainvillea and tendrils of Cucurbita develop from the axillary buds of stems, sharing an identical anatomical origin.",
      "Because they perform different specialized functions (defense against herbivores vs climbing support), they are classic examples of homologous organs."
    ],
    "hinglishMentorNote": "Bougainvillea ke kante aur Cucurbita ke tendrils dono stem ke axillary bud se bante hain, isliye ye homologous organs hain. Isliye Option (A) bilkul sahi hai.",
    "shortcutTrick": "Bougainvillea thorn + Cucurbita tendril = Homology (Same axillary stem origin)."
  },
  {
    "id": "neet-s2-bot-107",
    "track": "NEET",
    "subject": "Biology",
    "chapterId": "neet-set02-107",
    "chapterName": "Anatomy - Bulliform Cells",
    "ncertRef": "NCERT 2026-27 (Anatomy - Bulliform Cells)",
    "yearTag": "NEET 2021",
    "format": "MCQ",
    "difficulty": "Moderate",
    "prompt": "In monocot grass leaves, large, empty, colorless epidermal cells that facilitate inward leaf rolling during water stress are called:",
    "options": [
      "Bulliform cells (motor cells)",
      "Guard cells",
      "Subsidiary cells",
      "Lenticels"
    ],
    "correctIndex": 0,
    "solutionSteps": [
      "In monocot grass leaves, certain adaxial epidermal cells along the veins modify into large, empty, colorless bulliform cells (motor cells).",
      "During water stress, these cells lose turgidity and become flaccid, causing the lamina to roll inward to minimize surface area and reduce transpiration loss."
    ],
    "hinglishMentorNote": "Grasses mein bulliform cells paani ki kami par flaccid ho jate hain aur leaves ko roll kar dete hain taaki transpiration kam ho. Isliye Option (A) bilkul sahi hai.",
    "shortcutTrick": "Grass leaf rolling = Bulliform cells (Motor cells)."
  },
  {
    "id": "neet-s2-bot-108",
    "track": "NEET",
    "subject": "Biology",
    "chapterId": "neet-set02-108",
    "chapterName": "Anatomy - Heartwood vs Sapwood",
    "ncertRef": "NCERT 2026-27 (Anatomy - Heartwood vs Sapwood)",
    "yearTag": "NEET 2023",
    "format": "MCQ",
    "difficulty": "Tough",
    "prompt": "Heartwood (duramen) differs from sapwood (alburnum) in being:",
    "options": [
      "Dead, dark-colored, heavily impregnated with tannins/resins, and non-conducting",
      "Light-colored and active in water conduction",
      "Composed purely of living parenchyma",
      "Rich in active phloem"
    ],
    "correctIndex": 0,
    "solutionSteps": [
      "Heartwood (duramen) constitutes the central, older secondary xylem composed of dead lignified elements.",
      "It is dark-colored due to heavy deposition of organic compounds (tannins, resins, oils, gums) and tyloses in vessels, making it mechanically strong but non-conducting."
    ],
    "hinglishMentorNote": "Heartwood tana ka andar ka dead aur dark-colored hissa hota hai jo tannins/resins se bhara hone ke karan water conduct nahi karta. Isliye Option (A) bilkul sahi hai.",
    "shortcutTrick": "Heartwood = Duramen = Dark, Dead, Durable & Non-conducting."
  },
  {
    "id": "neet-s2-bot-109",
    "track": "NEET",
    "subject": "Biology",
    "chapterId": "neet-set02-109",
    "chapterName": "Cell - Mitochondria Cristae",
    "ncertRef": "NCERT 2026-27 (Cell - Mitochondria Cristae)",
    "yearTag": "NEET 2020",
    "format": "MCQ",
    "difficulty": "Easy",
    "prompt": "The inner mitochondrial membrane forms numerous infoldings called cristae, whose primary biological function is to:",
    "options": [
      "Increase surface area for electron transport chain and ATP synthesis complexes",
      "Store genetic material",
      "Synthesize carbohydrates",
      "Store digestive enzymes"
    ],
    "correctIndex": 0,
    "solutionSteps": [
      "The inner mitochondrial membrane forms multiple infoldings called cristae that project into the matrix.",
      "Cristae significantly increase the available membrane surface area to accommodate electron transport chain complexes and ATP synthases (F0-F1 particles)."
    ],
    "hinglishMentorNote": "Mitochondria ki inner membrane cristae banakar surface area badha deti hai taaki ATP synthesis aur ETS tezi se chal sake. Isliye Option (A) bilkul sahi hai.",
    "shortcutTrick": "Cristae = Infoldings -> Maximum surface area for ATP synthesis."
  },
  {
    "id": "neet-s2-bot-110",
    "track": "NEET",
    "subject": "Biology",
    "chapterId": "neet-set02-110",
    "chapterName": "Cell - Endoplasmic Reticulum",
    "ncertRef": "NCERT 2026-27 (Cell - Endoplasmic Reticulum)",
    "yearTag": "NEET 2022",
    "format": "MCQ",
    "difficulty": "Moderate",
    "prompt": "Rough Endoplasmic Reticulum (RER) is actively involved in:",
    "options": [
      "Protein synthesis and secretion",
      "Lipid and steroid hormone synthesis",
      "Glycogen breakdown",
      "Detoxification of drugs"
    ],
    "correctIndex": 0,
    "solutionSteps": [
      "Rough Endoplasmic Reticulum (RER) has ribosomes attached to its outer surface, giving it a rough granular appearance.",
      "It is actively engaged in the synthesis, folding, and secretion of proteins in eukaryotic cells."
    ],
    "hinglishMentorNote": "RER ki outer surface par ribosomes lage hote hain, iska mukhya kaam proteins ko synthesize aur secrete karna hota hai. Isliye Option (A) bilkul sahi hai.",
    "shortcutTrick": "RER = Ribosomes = Protein synthesis; SER = Lipids and steroid hormones."
  },
  {
    "id": "neet-s2-bot-111",
    "track": "NEET",
    "subject": "Biology",
    "chapterId": "neet-set02-111",
    "chapterName": "Cell - Golgi Apparatus",
    "ncertRef": "NCERT 2026-27 (Cell - Golgi Apparatus)",
    "yearTag": "NEET 2024",
    "format": "MCQ",
    "difficulty": "Tough",
    "prompt": "The important site for the formation of glycoproteins and glycolipids in eukaryotic cells is the:",
    "options": [
      "Golgi apparatus",
      "Lysosome",
      "Peroxisome",
      "Vacuole"
    ],
    "correctIndex": 0,
    "solutionSteps": [
      "Proteins and lipids synthesized in the ER are packaged and transported to the Golgi apparatus for post-translational modification.",
      "The cisternae of the Golgi complex are the major cellular sites for glycosylation, yielding glycoproteins and glycolipids."
    ],
    "hinglishMentorNote": "Golgi apparatus mein proteins aur lipids par sugars judte hain, jisse glycoproteins aur glycolipids bante hain. Isliye Option (A) bilkul sahi hai.",
    "shortcutTrick": "Golgi apparatus = Site of glycosylation (Glycoproteins & Glycolipids)."
  },
  {
    "id": "neet-s2-bot-112",
    "track": "NEET",
    "subject": "Biology",
    "chapterId": "neet-set02-112",
    "chapterName": "Cell Cycle - Metaphase",
    "ncertRef": "NCERT 2026-27 (Cell Cycle - Metaphase)",
    "yearTag": "NEET 2021",
    "format": "MCQ",
    "difficulty": "Easy",
    "prompt": "The morphology and size of chromosomes are most easily and accurately studied under a light microscope during:",
    "options": [
      "Metaphase",
      "Prophase",
      "Anaphase",
      "Telophase"
    ],
    "correctIndex": 0,
    "solutionSteps": [
      "During metaphase, condensation of chromosomes reaches its maximum, rendering them shortest and thickest under a light microscope.",
      "All chromosomes lie organized in a single plane along the metaphase plate, making this stage best suited to study chromosome size, structure, and morphology."
    ],
    "hinglishMentorNote": "Metaphase mein chromosomes fully condensed hokar equatorial plate par ache se align ho jate hain, isliye inki morphology sabse clear dikhti hai. Isliye Option (A) bilkul sahi hai.",
    "shortcutTrick": "Metaphase = Morphology & count; Anaphase = Shape (V, L, J, I)."
  },
  {
    "id": "neet-s2-bot-113",
    "track": "NEET",
    "subject": "Biology",
    "chapterId": "neet-set02-113",
    "chapterName": "Cell Cycle - Anaphase",
    "ncertRef": "NCERT 2026-27 (Cell Cycle - Anaphase)",
    "yearTag": "NEET 2023",
    "format": "MCQ",
    "difficulty": "Moderate",
    "prompt": "During anaphase of mitosis, which event marks the separation of chromosomes?",
    "options": [
      "Centromeres split and sister chromatids migrate to opposite poles",
      "Nuclear envelope reforms",
      "Crossing over occurs",
      "Chromosomes align at equator"
    ],
    "correctIndex": 0,
    "solutionSteps": [
      "At the start of mitotic anaphase, the centromere connecting each pair of sister chromatids splits simultaneously.",
      "Spindle fibers shorten, pulling the separated chromatids (now individual daughter chromosomes) toward opposite poles of the cell."
    ],
    "hinglishMentorNote": "Anaphase ka sabse main event centromere ka tootna aur sister chromatids ka alag-alag poles ki taraf badhna hai. Isliye Option (A) bilkul sahi hai.",
    "shortcutTrick": "Anaphase = Away (Centromeres split -> Chromatids migrate to opposite poles)."
  },
  {
    "id": "neet-s2-bot-114",
    "track": "NEET",
    "subject": "Biology",
    "chapterId": "neet-set02-114",
    "chapterName": "Photosynthesis - Limiting Factors",
    "ncertRef": "NCERT 2026-27 (Photosynthesis - Limiting Factors)",
    "yearTag": "NEET 2020",
    "format": "MCQ",
    "difficulty": "Tough",
    "prompt": "According to Blackman Law of Limiting Factors (1905), the rate of a biochemical process is governed by the factor that is:",
    "options": [
      "Present at its minimum value (closest to its critical minimum)",
      "Present in maximum excess",
      "Most abundant in atmosphere",
      "Completely absent"
    ],
    "correctIndex": 0,
    "solutionSteps": [
      "F.F. Blackman (1905) formulated the Law of Limiting Factors for physiological processes affected by multiple variables.",
      "The law states that the rate of the overall process is governed by the factor that is present at its minimal value closest to its critical minimum."
    ],
    "hinglishMentorNote": "Blackman ke niyam ke anusaar biochemical process ki speed hamesha us factor par nirbhar karti hai jo sabse kam (minimum) matra mein ho. Isliye Option (A) bilkul sahi hai.",
    "shortcutTrick": "Blackman's Law = Rate determined by the factor at minimum value."
  },
  {
    "id": "neet-s2-bot-115",
    "track": "NEET",
    "subject": "Biology",
    "chapterId": "neet-set02-115",
    "chapterName": "Photosynthesis - RuBisCO",
    "ncertRef": "NCERT 2026-27 (Photosynthesis - RuBisCO)",
    "yearTag": "NEET 2022",
    "format": "MCQ",
    "difficulty": "Easy",
    "prompt": "RuBisCO enzyme acts as an oxygenase (initiating photorespiration) under conditions of:",
    "options": [
      "High O2 concentration, low CO2 concentration, and high temperature",
      "High CO2 and low O2",
      "Low temperature and low O2",
      "Complete darkness"
    ],
    "correctIndex": 0,
    "solutionSteps": [
      "RuBisCO possesses dual affinity for both CO2 and O2, with higher affinity for CO2 under standard atmospheric conditions.",
      "When O2 levels rise, CO2 levels fall, or temperatures are high, RuBisCO binds O2 and functions as an oxygenase, initiating the wasteful C2 photorespiratory cycle in C3 plants."
    ],
    "hinglishMentorNote": "Jab oxygen zyada, carbon dioxide kam aur temperature high hota hai, tab RuBisCO oxygenase ban kar photorespiration karwata hai. Isliye Option (A) bilkul sahi hai.",
    "shortcutTrick": "High O2 + Low CO2 + High Temp = RuBisCO Oxygenase -> Photorespiration."
  },
  {
    "id": "neet-s2-bot-116",
    "track": "NEET",
    "subject": "Biology",
    "chapterId": "neet-set02-116",
    "chapterName": "Respiration - ETS Complex IV",
    "ncertRef": "NCERT 2026-27 (Respiration - ETS Complex IV)",
    "yearTag": "NEET 2024",
    "format": "MCQ",
    "difficulty": "Moderate",
    "prompt": "In the mitochondrial electron transport chain, Complex IV (cytochrome c oxidase) contains cytochromes:",
    "options": [
      "Cytochrome a and a3, and two copper centers",
      "Cytochrome b and c1",
      "Cytochrome c only",
      "NADH dehydrogenase"
    ],
    "correctIndex": 0,
    "solutionSteps": [
      "Complex IV of the mitochondrial respiratory chain is also called cytochrome c oxidase.",
      "It comprises cytochromes a and a3 along with two copper centers (CuA and CuB), which transfer electrons from cytochrome c to molecular oxygen."
    ],
    "hinglishMentorNote": "Complex IV yaani cytochrome c oxidase mein cytochromes a aur a3 hote hain aur do copper centers hote hain. Isliye Option (A) bilkul sahi hai.",
    "shortcutTrick": "Complex IV = Cytochrome c oxidase = Cytochromes a & a3 + 2 Cu centers."
  },
  {
    "id": "neet-s2-bot-117",
    "track": "NEET",
    "subject": "Biology",
    "chapterId": "neet-set02-117",
    "chapterName": "Plant Hormones - Cytokinin",
    "ncertRef": "NCERT 2026-27 (Plant Hormones - Cytokinin)",
    "yearTag": "NEET 2021",
    "format": "MCQ",
    "difficulty": "Tough",
    "prompt": "The delay of leaf senescence induced by the application of cytokinin is known as the:",
    "options": [
      "Richmond-Lang effect",
      "Kurosawa effect",
      "Went effect",
      "Burdock effect"
    ],
    "correctIndex": 0,
    "solutionSteps": [
      "Application of cytokinin promotes mobilization of nutrients and retains chlorophyll content in detached leaves.",
      "This hormonal delay of leaf senescence and chlorophyll degradation is widely known as the Richmond-Lang effect."
    ],
    "hinglishMentorNote": "Cytokinin ke asar se pattiya jaldi pili nahi padti aur senescence delay ho jata hai, jise Richmond-Lang effect kehte hain. Isliye Option (A) bilkul sahi hai.",
    "shortcutTrick": "Cytokinin delays senescence = Richmond-Lang effect."
  },
  {
    "id": "neet-s2-bot-118",
    "track": "NEET",
    "subject": "Biology",
    "chapterId": "neet-set02-118",
    "chapterName": "Plant Hormones - Abscisic Acid",
    "ncertRef": "NCERT 2026-27 (Plant Hormones - Abscisic Acid)",
    "yearTag": "NEET 2023",
    "format": "MCQ",
    "difficulty": "Easy",
    "prompt": "Abscisic Acid (ABA) is widely referred to as the \"stress hormone\" in plants because it:",
    "options": [
      "Stimulates rapid stomatal closure during water stress (drought)",
      "Promotes stem elongation",
      "Accelerates seed germination",
      "Enhances flowering in long days"
    ],
    "correctIndex": 0,
    "solutionSteps": [
      "Under conditions of drought and water deficit, plants synthesize high levels of Abscisic Acid (ABA).",
      "ABA induces rapid stomatal closure in leaves to conserve water and prevent wilting, earning it the title of the plant stress hormone."
    ],
    "hinglishMentorNote": "Paani ki kami hone par ABA turant stomata ko band kar deta hai taaki transpiration ruk sake, isliye ise stress hormone kehte hain. Isliye Option (A) bilkul sahi hai.",
    "shortcutTrick": "ABA = Anti-transpirant = Stomatal closure during water stress."
  },
  {
    "id": "neet-s2-bot-119",
    "track": "NEET",
    "subject": "Biology",
    "chapterId": "neet-set02-119",
    "chapterName": "Reproduction - Tapetum",
    "ncertRef": "NCERT 2026-27 (Reproduction - Tapetum)",
    "yearTag": "NEET 2020",
    "format": "MCQ",
    "difficulty": "Moderate",
    "prompt": "The innermost wall layer of a microsporangium (anther) that nourishes developing pollen grains and is polyploid is the:",
    "options": [
      "Tapetum",
      "Endothecium",
      "Middle layers",
      "Epidermis"
    ],
    "correctIndex": 0,
    "solutionSteps": [
      "The wall of a microsporangium comprises four layers from outside inward: epidermis, endothecium, middle layers, and tapetum.",
      "The tapetum is the innermost nourishing layer; its cells have dense cytoplasm, often become multinucleate or polyploid, and nourish developing microspores."
    ],
    "hinglishMentorNote": "Anther ki sabse andar ki layer tapetum hoti hai jo developing pollen grains ko nourishment deti hai aur polyploid hoti hai. Isliye Option (A) bilkul sahi hai.",
    "shortcutTrick": "Tapetum = Innermost wall layer = Tiffin/Nutrition for pollen grains."
  },
  {
    "id": "neet-s2-bot-120",
    "track": "NEET",
    "subject": "Biology",
    "chapterId": "neet-set02-120",
    "chapterName": "Reproduction - Filiform Apparatus",
    "ncertRef": "NCERT 2026-27 (Reproduction - Filiform Apparatus)",
    "yearTag": "NEET 2022",
    "format": "MCQ",
    "difficulty": "Tough",
    "prompt": "The filiform apparatus is a specialized cellular thickening present at the micropylar tip of:",
    "options": [
      "Synergids in the embryo sac",
      "Egg cell",
      "Antipodal cells",
      "Central cell"
    ],
    "correctIndex": 0,
    "solutionSteps": [
      "The egg apparatus at the micropylar end of the female gametophyte consists of one egg cell and two synergids.",
      "The synergids have specialized finger-like cellular thickenings at their micropylar tip known as the filiform apparatus, which directs and guides the entry of the pollen tube."
    ],
    "hinglishMentorNote": "Synergids ke micropylar sire par filiform apparatus paya jata hai jo pollen tube ko entry ke liye guide karta hai. Isliye Option (A) bilkul sahi hai.",
    "shortcutTrick": "Synergids = Filiform apparatus -> Guides pollen tube entry."
  },
  {
    "id": "neet-s2-bot-121",
    "track": "NEET",
    "subject": "Biology",
    "chapterId": "neet-set02-121",
    "chapterName": "Reproduction - Cleistogamy",
    "ncertRef": "NCERT 2026-27 (Reproduction - Cleistogamy)",
    "yearTag": "NEET 2024",
    "format": "MCQ",
    "difficulty": "Easy",
    "prompt": "Cleistogamous flowers (found in Commelina, Viola, and Oxalis) ensure 100% seed set even in the absence of pollinators because they:",
    "options": [
      "Never open, ensuring complete self-pollination (autogamy)",
      "Produce nectar",
      "Have wind-pollinated feathery stigmas",
      "Are always pollinated by bees"
    ],
    "correctIndex": 0,
    "solutionSteps": [
      "Cleistogamous flowers (e.g., Viola, Oxalis, Commelina) remain completely closed throughout their life and do not open at all.",
      "When anthers dehisce inside the closed flower bud, pollen lands directly on the stigma, ensuring 100% autogamous seed set even without any external pollinators."
    ],
    "hinglishMentorNote": "Cleistogamous phool kabhi khulte hi nahi hain, isliye bina kisi pollinator ke bhi unme pakka self-pollination (autogamy) ho jata hai. Isliye Option (A) bilkul sahi hai.",
    "shortcutTrick": "Cleistogamous = Closed flowers = Invariable autogamy & assured seed set."
  },
  {
    "id": "neet-s2-bot-122",
    "track": "NEET",
    "subject": "Biology",
    "chapterId": "neet-set02-122",
    "chapterName": "Reproduction - Apomixis",
    "ncertRef": "NCERT 2026-27 (Reproduction - Apomixis)",
    "yearTag": "NEET 2021",
    "format": "MCQ",
    "difficulty": "Moderate",
    "prompt": "Apomixis, observed in some species of Asteraceae and grasses, is defined as:",
    "options": [
      "Production of seeds without fertilization",
      "Development of fruit without fertilization",
      "Fusion of identical gametes",
      "Vegetative propagation by runners"
    ],
    "correctIndex": 0,
    "solutionSteps": [
      "Apomixis is a special form of asexual reproduction found in some Asteraceae and grasses that mimics sexual reproduction.",
      "It results in the formation of viable seeds directly from maternal tissues without undergoing fertilization or syngamy."
    ],
    "hinglishMentorNote": "Bina fertilization ke seed banne ki aisi asexual process ko apomixis kaha jata hai jo sexual reproduction ki copy karti hai. Isliye Option (A) bilkul sahi hai.",
    "shortcutTrick": "Apomixis = Seeds without fertilization; Parthenocarpy = Fruits without fertilization."
  },
  {
    "id": "neet-s2-bot-123",
    "track": "NEET",
    "subject": "Biology",
    "chapterId": "neet-set02-123",
    "chapterName": "Genetics - Pleiotropy",
    "ncertRef": "NCERT 2026-27 (Genetics - Pleiotropy)",
    "yearTag": "NEET 2023",
    "format": "MCQ",
    "difficulty": "Tough",
    "prompt": "Phenylketonuria (PKU) in humans is an example of pleiotropy because a single gene mutation results in:",
    "options": [
      "Multiple phenotypic manifestations (mental retardation, reduction in hair and skin pigmentation)",
      "Only one enzymatic deficiency",
      "Polygenic traits",
      "Incomplete dominance"
    ],
    "correctIndex": 0,
    "solutionSteps": [
      "Pleiotropy occurs when a mutation in a single gene simultaneously affects multiple distinct and seemingly unrelated phenotypic traits.",
      "In Phenylketonuria (PKU), mutation in the phenylalanine hydroxylase gene causes accumulation of phenylalanine, leading to mental retardation alongside reductions in hair and skin pigmentation."
    ],
    "hinglishMentorNote": "PKU mein ek single defective gene ke karan dimaag par asar (mental retardation) aur skin/baal ke rang par bhi asar padta hai, jo pleiotropy ka perfect example hai. Isliye Option (A) bilkul sahi hai.",
    "shortcutTrick": "1 Gene -> Multiple Phenotypes = Pleiotropy (e.g., PKU, Sickle-cell anemia)."
  },
  {
    "id": "neet-s2-bot-124",
    "track": "NEET",
    "subject": "Biology",
    "chapterId": "neet-set02-124",
    "chapterName": "Genetics - Chromosomal Theory",
    "ncertRef": "NCERT 2026-27 (Genetics - Chromosomal Theory)",
    "yearTag": "NEET 2020",
    "format": "MCQ",
    "difficulty": "Easy",
    "prompt": "The Chromosomal Theory of Inheritance, which noted that chromosomes and genes show parallel behavior, was formulated by:",
    "options": [
      "Walter Sutton and Theodor Boveri",
      "Gregor Mendel",
      "Thomas Hunt Morgan",
      "Hugo de Vries"
    ],
    "correctIndex": 0,
    "solutionSteps": [
      "Sutton and Boveri (1902) observed that chromosome behavior parallels gene behavior during cell division and Mendelian inheritance.",
      "They synthesized chromosomal segregation during meiosis with Mendel's principles to formulate the Chromosomal Theory of Inheritance.",
      "T.H. Morgan later provided experimental verification of this theory using Drosophila melanogaster."
    ],
    "hinglishMentorNote": "Sutton aur Boveri ne chromosomes aur genes ke parallel behavior ko correlate karke Chromosomal Theory of Inheritance di thi, isliye Option (A) bilkul sahi hai.",
    "shortcutTrick": "Sutton-Boveri = Theory formulated; T.H. Morgan = Experimental proof."
  },
  {
    "id": "neet-s2-bot-125",
    "track": "NEET",
    "subject": "Biology",
    "chapterId": "neet-set02-125",
    "chapterName": "Genetics - Turner Syndrome",
    "ncertRef": "NCERT 2026-27 (Genetics - Turner Syndrome)",
    "yearTag": "NEET 2022",
    "format": "MCQ",
    "difficulty": "Moderate",
    "prompt": "A female individual suffering from Turner syndrome has which karyotype and characteristic features?",
    "options": [
      "45 with X0, sterile with rudimentary ovaries and webbed neck",
      "47 with XXY",
      "47 with trisomy 21",
      "46 with deletion of 5p"
    ],
    "correctIndex": 0,
    "solutionSteps": [
      "Turner syndrome is caused by the absence of one X chromosome (monosomy), resulting in a karyotype of 45 with X0.",
      "Affected females are sterile because their ovaries are rudimentary and lack normal follicular development.",
      "Other characteristic clinical features include short stature, webbed neck, and lack of secondary sexual characteristics."
    ],
    "hinglishMentorNote": "Turner syndrome mein ek X chromosome missing hota hai jisse 45 (X0) karyotype banta hai aur females sterile with rudimentary ovaries hoti hain, isliye Option (A) bilkul sahi hai.",
    "shortcutTrick": "Turner = Turning one X away (45, X0 monosomy; female sterility)."
  },
  {
    "id": "neet-s2-bot-126",
    "track": "NEET",
    "subject": "Biology",
    "chapterId": "neet-set02-126",
    "chapterName": "Molecular Genetics - Semiconservative Replication",
    "ncertRef": "NCERT 2026-27 (Molecular Genetics - Semiconservative Replication)",
    "yearTag": "NEET 2024",
    "format": "MCQ",
    "difficulty": "Tough",
    "prompt": "Meselson and Stahl experimentally proved the semi-conservative replication of DNA in E. coli using density gradient centrifugation with:",
    "options": [
      "15NH4Cl and Cesium Chloride (CsCl)",
      "32P and 35S",
      "Carbon-14",
      "Heavy water (D2O)"
    ],
    "correctIndex": 0,
    "solutionSteps": [
      "Meselson and Stahl (1958) grew E. coli in a medium containing 15NH4Cl as the sole nitrogen source for several generations.",
      "They tracked DNA density during replication using Cesium Chloride (CsCl) density gradient equilibrium centrifugation.",
      "This unequivocally demonstrated the semi-conservative mode of DNA replication in living cells."
    ],
    "hinglishMentorNote": "Meselson aur Stahl ne heavy 15N isotope aur CsCl density gradient centrifugation se semi-conservative replication prove kiya tha, isliye Option (A) bilkul sahi hai.",
    "shortcutTrick": "Meselson-Stahl = 15N + CsCl gradient; Hershey-Chase = 32P and 35S."
  },
  {
    "id": "neet-s2-bot-127",
    "track": "NEET",
    "subject": "Biology",
    "chapterId": "neet-set02-127",
    "chapterName": "Molecular Genetics - Eukaryotic RNA Polymerases",
    "ncertRef": "NCERT 2026-27 (Molecular Genetics - Eukaryotic RNA Polymerases)",
    "yearTag": "NEET 2021",
    "format": "MCQ",
    "difficulty": "Easy",
    "prompt": "In eukaryotic transcription, RNA Polymerase II is responsible for synthesizing:",
    "options": [
      "Heterogeneous nuclear RNA (hnRNA), the precursor of mRNA",
      "Transfer RNA (tRNA) and 5S rRNA",
      "Ribosomal RNAs (28S, 18S, 5.8S rRNA)",
      "snRNAs only"
    ],
    "correctIndex": 0,
    "solutionSteps": [
      "In eukaryotic nuclei, RNA Polymerase II specifically transcribes heterogeneous nuclear RNA (hnRNA).",
      "hnRNA serves as the precursor molecule that undergoes post-transcriptional processing to become functional mRNA.",
      "In contrast, RNA Polymerase I transcribes rRNAs (28S, 18S, 5.8S) and RNA Polymerase III transcribes tRNA, 5S rRNA, and snRNAs."
    ],
    "hinglishMentorNote": "Eukaryotes mein RNA Polymerase II hamesha hnRNA (mRNA ka precursor) banata hai, isliye Option (A) bilkul sahi hai.",
    "shortcutTrick": "Pol I, II, III = r, m, t (Pol I -> rRNA, Pol II -> hnRNA/mRNA, Pol III -> tRNA & 5S rRNA)."
  },
  {
    "id": "neet-s2-bot-128",
    "track": "NEET",
    "subject": "Biology",
    "chapterId": "neet-set02-128",
    "chapterName": "Molecular Genetics - mRNA Capping",
    "ncertRef": "NCERT 2026-27 (Molecular Genetics - mRNA Capping)",
    "yearTag": "NEET 2023",
    "format": "MCQ",
    "difficulty": "Moderate",
    "prompt": "During post-transcriptional processing of eukaryotic hnRNA, the 5' end is capped by the addition of:",
    "options": [
      "Methylguanosine triphosphate (m7Gppp)",
      "Poly-adenylate residues",
      "Uracil residues",
      "Formylmethionine"
    ],
    "correctIndex": 0,
    "solutionSteps": [
      "During post-transcriptional modification of eukaryotic hnRNA, capping occurs at the 5'-terminal end.",
      "An unusual nucleotide, methylguanosine triphosphate (m7Gppp), is added to the 5'-end.",
      "This cap protects the pre-mRNA from exonucleolytic degradation and assists in ribosome recognition during translation."
    ],
    "hinglishMentorNote": "hnRNA ke 5' end par 7-methylguanosine triphosphate judkar protective cap banata hai, isliye Option (A) bilkul sahi hai.",
    "shortcutTrick": "Capping at 5' end (m7Gppp) and Tailing at 3' end (Poly-A tail)."
  },
  {
    "id": "neet-s2-bot-129",
    "track": "NEET",
    "subject": "Biology",
    "chapterId": "neet-set02-129",
    "chapterName": "Biotechnology - PCR Steps",
    "ncertRef": "NCERT 2026-27 (Biotechnology - PCR Steps)",
    "yearTag": "NEET 2020",
    "format": "MCQ",
    "difficulty": "Tough",
    "prompt": "The correct sequence of steps involved in a single cycle of Polymerase Chain Reaction (PCR) is:",
    "options": [
      "Denaturation -> Annealing -> Extension",
      "Annealing -> Denaturation -> Extension",
      "Extension -> Denaturation -> Annealing",
      "Denaturation -> Extension -> Annealing"
    ],
    "correctIndex": 0,
    "solutionSteps": [
      "Polymerase Chain Reaction (PCR) accomplishes in vitro DNA amplification in repeated three-step cycles.",
      "The process begins with Denaturation at high temperature (~94 deg C) to separate the double-stranded template into single strands.",
      "This is followed by Annealing (~50-60 deg C) where primers bind to complementary regions, and Extension (~72 deg C) via thermostable Taq DNA polymerase."
    ],
    "hinglishMentorNote": "PCR cycle ka exact standard sequence hamesha Denaturation -> Annealing -> Extension hota hai, isliye Option (A) bilkul sahi hai.",
    "shortcutTrick": "Mnemonic D-A-E: Denaturation -> Annealing -> Extension."
  },
  {
    "id": "neet-s2-bot-130",
    "track": "NEET",
    "subject": "Biology",
    "chapterId": "neet-set02-130",
    "chapterName": "Biotechnology - Ti Plasmid",
    "ncertRef": "NCERT 2026-27 (Biotechnology - Ti Plasmid)",
    "yearTag": "NEET 2022",
    "format": "MCQ",
    "difficulty": "Easy",
    "prompt": "The tumor-inducing (Ti) plasmid widely utilized as a cloning vector for introducing genes into dicot plants is naturally derived from:",
    "options": [
      "Agrobacterium tumefaciens",
      "Bacillus thuringiensis",
      "Escherichia coli",
      "Rhizobium leguminosarum"
    ],
    "correctIndex": 0,
    "solutionSteps": [
      "Agrobacterium tumefaciens is a natural soil-borne plant pathogen that infects several dicotyledonous plants, causing crown gall disease.",
      "It naturally harbors a large tumor-inducing (Ti) plasmid that transfers a defined segment of DNA (T-DNA) into plant chromosomal DNA.",
      "Geneticists disarmed the pathogenic genes of the Ti plasmid to construct highly efficient cloning vectors for dicots."
    ],
    "hinglishMentorNote": "Agrobacterium tumefaciens se hi Ti plasmid derive hota hai jise plants ka natural genetic engineer kehte hain, isliye Option (A) bilkul sahi hai.",
    "shortcutTrick": "Ti plasmid = Tumor-inducing plasmid derived from Agrobacterium tumefaciens."
  },
  {
    "id": "neet-s2-bot-131",
    "track": "NEET",
    "subject": "Biology",
    "chapterId": "neet-set02-131",
    "chapterName": "Ecology - Energy Pyramid",
    "ncertRef": "NCERT 2026-27 (Ecology - Energy Pyramid)",
    "yearTag": "NEET 2024",
    "format": "MCQ",
    "difficulty": "Moderate",
    "prompt": "Which ecological pyramid is ALWAYS upright and can never be inverted in any ecosystem?",
    "options": [
      "Pyramid of energy",
      "Pyramid of biomass",
      "Pyramid of numbers",
      "Pyramid of volume"
    ],
    "correctIndex": 0,
    "solutionSteps": [
      "The pyramid of energy reflects the rate of energy flow through successive trophic levels in an ecosystem.",
      "In accordance with Lindeman's 10% law, only about 10% of the energy is transferred to the next higher trophic level while the rest is lost as heat.",
      "Because energy available consistently decreases at higher trophic levels, the pyramid of energy is strictly upright and can never be inverted."
    ],
    "hinglishMentorNote": "Energy flow hamesha unidirectional hota hai aur har stage par heat loss hoti hai, isliye energy ka pyramid hamesha upright rehta hai. Option (A) bilkul sahi hai.",
    "shortcutTrick": "Energy pyramid is ALWAYS upright (cannot be inverted in any ecosystem)."
  },
  {
    "id": "neet-s2-bot-132",
    "track": "NEET",
    "subject": "Biology",
    "chapterId": "neet-set02-132",
    "chapterName": "Ecology - Net Primary Productivity",
    "ncertRef": "NCERT 2026-27 (Ecology - Net Primary Productivity)",
    "yearTag": "NEET 2021",
    "format": "MCQ",
    "difficulty": "Tough",
    "prompt": "The relationship between Gross Primary Productivity (GPP) and Net Primary Productivity (NPP) in an ecosystem is:",
    "options": [
      "NPP = GPP - R (where R is respiration loss)",
      "GPP = NPP - R",
      "NPP = GPP / R",
      "NPP = GPP + R"
    ],
    "correctIndex": 0,
    "solutionSteps": [
      "Gross Primary Productivity (GPP) represents the total rate of production of organic matter during photosynthesis by autotrophs.",
      "A substantial fraction of this assimilated energy is consumed by the plants themselves in cellular respiration (R).",
      "Net Primary Productivity (NPP) is the remaining biomass available to heterotrophs: NPP = GPP - R."
    ],
    "hinglishMentorNote": "Gross production (GPP) mein se plants ka respiration loss (R) minus karne par bachi biomass NPP hoti hai, isliye Option (A) bilkul sahi hai.",
    "shortcutTrick": "NPP = GPP - R (Net = Gross minus Respiration loss)."
  },
  {
    "id": "neet-s2-bot-133",
    "track": "NEET",
    "subject": "Biology",
    "chapterId": "neet-set02-133",
    "chapterName": "Biodiversity - Hotspots Criteria",
    "ncertRef": "NCERT 2026-27 (Biodiversity - Hotspots Criteria)",
    "yearTag": "NEET 2023",
    "format": "MCQ",
    "difficulty": "Easy",
    "prompt": "To qualify as a global biodiversity hotspot, a geographical region must meet which two primary criteria?",
    "options": [
      "Very high levels of species richness and high degree of endemism under serious threat",
      "Presence of large mammals only",
      "Large geographical area only",
      "Extreme cold climate"
    ],
    "correctIndex": 0,
    "solutionSteps": [
      "Global biodiversity hotspots are regions characterized by exceptionally high concentrations of biodiversity.",
      "The two primary defining criteria are very high levels of species richness and a high degree of endemism (species restricted to that region).",
      "Additionally, the habitat must be under severe threat, having lost at least 70% of its primary native vegetation."
    ],
    "hinglishMentorNote": "Hotspot tag milne ke liye high species richness aur high degree of endemism under severe threat hona zaroori criteria hai, isliye Option (A) bilkul sahi hai.",
    "shortcutTrick": "Hotspot Criteria = High Richness + High Endemism under serious threat."
  },
  {
    "id": "neet-s2-bot-134",
    "track": "NEET",
    "subject": "Biology",
    "chapterId": "neet-set02-134",
    "chapterName": "Plant Anatomy - Casparian Strips",
    "ncertRef": "NCERT 2026-27 (Plant Anatomy - Casparian Strips)",
    "yearTag": "NEET 2020",
    "format": "MCQ",
    "difficulty": "Moderate",
    "prompt": "The water impermeable suberin deposition in root endodermis forces water and minerals to cross via the:",
    "options": [
      "Symplastic pathway through endodermal protoplasts",
      "Apoplastic pathway freely",
      "Intercellular air spaces",
      "Vascular cambium"
    ],
    "correctIndex": 0,
    "solutionSteps": [
      "The root endodermal cells possess Casparian strips formed by the radial and tangential deposition of impermeable suberin.",
      "Water and solutes migrating through cell walls via the apoplast cannot cross this waterproof suberin barrier.",
      "Water is compelled to cross the plasma membrane into the living cytoplasm, continuing via the symplastic pathway into the stele."
    ],
    "hinglishMentorNote": "Casparian strip mein suberin hone se apoplast ruk jata hai aur water ko symplast se hi pass hona padta hai, isliye Option (A) bilkul sahi hai.",
    "shortcutTrick": "Casparian strip blocks Apoplast -> Forces water into Symplast!"
  },
  {
    "id": "neet-s2-bot-135",
    "track": "NEET",
    "subject": "Biology",
    "chapterId": "neet-set02-135",
    "chapterName": "Genetics - Dihybrid Test Cross",
    "ncertRef": "NCERT 2026-27 (Genetics - Dihybrid Test Cross)",
    "yearTag": "NEET 2022",
    "format": "MCQ",
    "difficulty": "Tough",
    "prompt": "The phenotypic ratio obtained from a test cross of a dihybrid plant (RrYy x rryy) in classic Mendelian genetics is:",
    "options": [
      "1 : 1 : 1 : 1",
      "9 : 3 : 3 : 1",
      "3 : 1",
      "1 : 2 : 1"
    ],
    "correctIndex": 0,
    "solutionSteps": [
      "In a dihybrid test cross, an individual heterozygous for two gene pairs (RrYy) is crossed with a homozygous double recessive individual (rryy).",
      "The dihybrid parent produces four types of gametes (RY, Ry, rY, ry) in equal frequencies (1:1:1:1), while the recessive parent produces only ry gametes.",
      "The resulting progeny exhibit four distinct phenotypic classes in an equal ratio of 1 : 1 : 1 : 1."
    ],
    "hinglishMentorNote": "Dihybrid test cross (RrYy x rryy) ka result char equal classes yaani 1:1:1:1 ratio deta hai, isliye Option (A) bilkul sahi hai.",
    "shortcutTrick": "Dihybrid self-cross = 9:3:3:1; Dihybrid test cross = 1:1:1:1."
  },
  {
    "id": "neet-s2-bot-136",
    "track": "NEET",
    "subject": "Biology",
    "chapterId": "neet-set02-136",
    "chapterName": "Mycorrhiza in Pinus",
    "ncertRef": "NCERT 2026-27 (Mycorrhiza in Pinus)",
    "yearTag": "NEET 2023",
    "format": "MCQ",
    "difficulty": "Easy",
    "prompt": "Seeds of Pinus cannot germinate and establish successfully without the presence of:",
    "options": [
      "Mycorrhizal fungal association",
      "Bacterial nodules",
      "Earthworms",
      "High nitrogen gas"
    ],
    "correctIndex": 0,
    "solutionSteps": [
      "Pinus seeds have an obligate mutualistic association with mycorrhizal fungi.",
      "The dense fungal hyphae absorb large amounts of water and minerals (especially phosphorus) from the surrounding soil to supply the host plant.",
      "Without this mycorrhizal association, Pinus seeds fail to germinate and cannot establish seedlings successfully."
    ],
    "hinglishMentorNote": "Pinus seeds mycorrhiza ke bina grow nahi kar sakte kyunki inme obligate mutualism hota hai, isliye Option (A) bilkul sahi hai.",
    "shortcutTrick": "Pinus seeds = Obligate mycorrhizal association (fungus mandatory)."
  },
  {
    "id": "neet-s2-bot-137",
    "track": "NEET",
    "subject": "Biology",
    "chapterId": "neet-set02-137",
    "chapterName": "Plant Pigments",
    "ncertRef": "NCERT 2026-27 (Plant Pigments)",
    "yearTag": "NEET 2023",
    "format": "MCQ",
    "difficulty": "Moderate",
    "prompt": "The accessory photosynthetic pigments include chlorophyll b, carotenoids, and xanthophylls, which function to:",
    "options": [
      "Absorb wider range of light wavelengths and protect chlorophyll a from photo-oxidation",
      "Synthesize ATP directly in darkness",
      "Split carbon dioxide",
      "Store starch in grana"
    ],
    "correctIndex": 0,
    "solutionSteps": [
      "Accessory photosynthetic pigments include chlorophyll b, carotenoids, and xanthophylls embedded in the thylakoid membranes.",
      "They absorb light wavelengths outside the optimal absorption bands of chlorophyll a and transfer the energy efficiently to the reaction center.",
      "Carotenoids additionally protect chlorophyll a from photo-oxidation and solarization under intense illumination."
    ],
    "hinglishMentorNote": "Accessory pigments light absorption ka spectrum badhate hain aur reaction center ko photo-oxidation se protect karte hain, isliye Option (A) bilkul sahi hai.",
    "shortcutTrick": "Accessory pigments = Broaden light absorption spectrum + Shield against photo-oxidation."
  },
  {
    "id": "neet-s2-bot-138",
    "track": "NEET",
    "subject": "Biology",
    "chapterId": "neet-set02-138",
    "chapterName": "C4 Kranz Mesophyll Decarboxylation",
    "ncertRef": "NCERT 2026-27 (C4 Kranz Mesophyll Decarboxylation)",
    "yearTag": "NEET 2023",
    "format": "MCQ",
    "difficulty": "Tough",
    "prompt": "In C4 plants, the 4-carbon acid oxaloacetic acid (OAA) is converted to malic acid and transported to bundle sheath cells where it releases:",
    "options": [
      "CO2 and a 3-carbon pyruvate",
      "Oxygen and glucose",
      "ATP and NADPH",
      "Phosphoenolpyruvate directly"
    ],
    "correctIndex": 0,
    "solutionSteps": [
      "In C4 mesophyll cells, PEP carboxylase fixes atmospheric CO2 into 4-carbon oxaloacetate (OAA), which is converted to malic acid.",
      "Malic acid is transported via plasmodesmata into the kranz-anatomy bundle sheath cells.",
      "In bundle sheath cells, malic acid undergoes decarboxylation to release CO2 (which enters the Calvin cycle via RuBisCO) and a 3-carbon pyruvate molecule that returns to mesophyll."
    ],
    "hinglishMentorNote": "Bundle sheath cells mein 4-carbon malic acid tootkar CO2 aur 3-carbon pyruvate release karta hai, isliye Option (A) bilkul sahi hai.",
    "shortcutTrick": "Bundle sheath decarboxylation: 4C Malate -> CO2 + 3C Pyruvate!"
  },
  {
    "id": "neet-s2-bot-139",
    "track": "NEET",
    "subject": "Biology",
    "chapterId": "neet-set02-139",
    "chapterName": "Respiratory Substrates",
    "ncertRef": "NCERT 2026-27 (Respiratory Substrates)",
    "yearTag": "NEET 2023",
    "format": "MCQ",
    "difficulty": "Easy",
    "prompt": "Which of the following organic compounds is the primary and most favored respiratory substrate for cellular respiration in plants?",
    "options": [
      "Glucose (Carbohydrate)",
      "Fats",
      "Proteins",
      "Organic acids"
    ],
    "correctIndex": 0,
    "solutionSteps": [
      "Glucose, a six-carbon hexose carbohydrate, is the most common and preferred substrate for cellular respiration in plant cells.",
      "All respiratory carbohydrates (such as sucrose and starch) are first converted to glucose and fructose before entering glycolysis.",
      "Fats and proteins serve as secondary or emergency substrates, utilized only after carbohydrate reserves are exhausted."
    ],
    "hinglishMentorNote": "Cellular respiration mein cells sabse pehle glucose (carbohydrate) ko hi primary fuel ki tarah use karte hain, isliye Option (A) bilkul sahi hai.",
    "shortcutTrick": "Primary respiratory fuel = Carbohydrates (Glucose)."
  },
  {
    "id": "neet-s2-bot-140",
    "track": "NEET",
    "subject": "Biology",
    "chapterId": "neet-set02-140",
    "chapterName": "Plant Growth - Auxin Bioassay",
    "ncertRef": "NCERT 2026-27 (Plant Growth - Auxin Bioassay)",
    "yearTag": "NEET 2023",
    "format": "MCQ",
    "difficulty": "Moderate",
    "prompt": "The classic Avena coleoptile curvature test was designed by F.W. Went as a bioassay to quantify:",
    "options": [
      "Auxin (IAA)",
      "Gibberellin",
      "Cytokinin",
      "Abscisic acid"
    ],
    "correctIndex": 0,
    "solutionSteps": [
      "Frits Warmolt Went (1928) isolated the plant hormone auxin (indole-3-acetic acid) from the tips of oat (Avena sativa) coleoptiles.",
      "He developed the classic Avena coleoptile curvature test as a quantitative bioassay.",
      "Unilateral placement of an auxin-containing agar block on a decapitated coleoptile causes asymmetric elongation, where the curvature angle is proportional to auxin concentration."
    ],
    "hinglishMentorNote": "F.W. Went ne Auxin (IAA) ki presence aur concentration measure karne ke liye Avena curvature test banaya tha, isliye Option (A) bilkul sahi hai.",
    "shortcutTrick": "Avena coleoptile curvature bioassay = F.W. Went = Auxin (IAA)."
  },
  {
    "id": "neet-s2-bot-141",
    "track": "NEET",
    "subject": "Biology",
    "chapterId": "neet-set02-141",
    "chapterName": "Sexual Reproduction - Perisperm",
    "ncertRef": "NCERT 2026-27 (Sexual Reproduction - Perisperm)",
    "yearTag": "NEET 2023",
    "format": "MCQ",
    "difficulty": "Tough",
    "prompt": "The persistent, residual nucellus found in certain mature seeds like black pepper and beet is called:",
    "options": [
      "Perisperm",
      "Endosperm",
      "Pericarp",
      "Scutellum"
    ],
    "correctIndex": 0,
    "solutionSteps": [
      "In most angiosperm seeds, the nucellar tissue is completely consumed by the developing endosperm and embryo during seed development.",
      "In some seeds like black pepper and beet, remnants of the maternal nucellar tissue persist in the mature seed as a nutritive layer.",
      "This persistent, residual nucellus is specifically designated as perisperm."
    ],
    "hinglishMentorNote": "Mature seeds jaise black pepper aur beet mein bacha hua residual nucellus perisperm kehlata hai, isliye Option (A) bilkul sahi hai.",
    "shortcutTrick": "Persistent residual nucellus = Perisperm (Black pepper & Beet)."
  },
  {
    "id": "neet-s2-bot-142",
    "track": "NEET",
    "subject": "Biology",
    "chapterId": "neet-set02-142",
    "chapterName": "Genetics - Sickle Cell Anemia",
    "ncertRef": "NCERT 2026-27 (Genetics - Sickle Cell Anemia)",
    "yearTag": "NEET 2023",
    "format": "MCQ",
    "difficulty": "Easy",
    "prompt": "Sickle cell anemia is caused by a point mutation in the beta-globin gene resulting in substitution of:",
    "options": [
      "Glutamic acid by Valine at the 6th position (GAG -> GUG)",
      "Valine by Glutamic acid at 6th position",
      "Glycine by Alanine",
      "Leucine by Proline"
    ],
    "correctIndex": 0,
    "solutionSteps": [
      "Sickle cell anemia is an autosomal recessive disorder caused by a single point mutation (transversion) in the beta-globin gene on chromosome 11.",
      "The mutation substitutes codon GAG with GUG at the 6th position of the beta-globin mRNA transcript.",
      "This results in the replacement of hydrophilic glutamic acid with hydrophobic valine, causing mutant hemoglobin (HbS) polymerization under low oxygen."
    ],
    "hinglishMentorNote": "Beta-globin chain ki 6th position par codon GAG se GUG hone par Glutamic acid ki jagah Valine aa jata hai, isliye Option (A) bilkul sahi hai.",
    "shortcutTrick": "Sickle cell mutation: 6th position = Glutamic acid replaced by Valine (GAG -> GUG)."
  },
  {
    "id": "neet-s2-bot-143",
    "track": "NEET",
    "subject": "Biology",
    "chapterId": "neet-set02-143",
    "chapterName": "Molecular Genetics - Genetic Code Degeneracy",
    "ncertRef": "NCERT 2026-27 (Molecular Genetics - Genetic Code Degeneracy)",
    "yearTag": "NEET 2023",
    "format": "MCQ",
    "difficulty": "Moderate",
    "prompt": "The feature of genetic code where one amino acid can be specified by more than one codon is termed:",
    "options": [
      "Degeneracy of the genetic code",
      "Unambiguity",
      "Universality",
      "Non-overlapping"
    ],
    "correctIndex": 0,
    "solutionSteps": [
      "The genetic code consists of 64 triplet codons, of which 61 specify the 20 standard proteinogenic amino acids (3 are stop codons).",
      "Because codons outnumber amino acids, almost all amino acids are encoded by more than one distinct codon.",
      "This redundant feature of the genetic code is formally termed the degeneracy of the genetic code."
    ],
    "hinglishMentorNote": "Jab ek single amino acid ke liye multiple codons code karte hain, toh is property ko Degeneracy bolte hain. Isliye Option (A) bilkul sahi hai.",
    "shortcutTrick": "One codon -> one amino acid = Unambiguous; One amino acid -> multiple codons = Degenerate!"
  },
  {
    "id": "neet-s2-bot-144",
    "track": "NEET",
    "subject": "Biology",
    "chapterId": "neet-set02-144",
    "chapterName": "Molecular Genetics - Lac Operon z Gene",
    "ncertRef": "NCERT 2026-27 (Molecular Genetics - Lac Operon z Gene)",
    "yearTag": "NEET 2023",
    "format": "MCQ",
    "difficulty": "Tough",
    "prompt": "In the lac operon of E. coli, the structural z gene codes for the enzyme:",
    "options": [
      "Beta-galactosidase",
      "Permease",
      "Transacetylase",
      "RNA polymerase"
    ],
    "correctIndex": 0,
    "solutionSteps": [
      "The lac operon of E. coli contains three contiguous structural genes: lacZ, lacY, and lacA.",
      "The 'z' gene encodes beta-galactosidase, an enzyme responsible for hydrolyzing lactose disaccharide into glucose and galactose monomers.",
      "The 'y' gene encodes permease (which increases cell permeability to beta-galactosides) and 'a' encodes transacetylase."
    ],
    "hinglishMentorNote": "Lac operon ka structural 'z' gene beta-galactosidase synthesize karta hai jo lactose ko hydrolyze karta hai, isliye Option (A) bilkul sahi hai.",
    "shortcutTrick": "Z-Y-A corresponds to B-P-T (beta-galactosidase, permease, transacetylase)."
  },
  {
    "id": "neet-s2-bot-145",
    "track": "NEET",
    "subject": "Biology",
    "chapterId": "neet-set02-145",
    "chapterName": "Biotechnology - Plasmids Origin",
    "ncertRef": "NCERT 2026-27 (Biotechnology - Plasmids Origin)",
    "yearTag": "NEET 2023",
    "format": "MCQ",
    "difficulty": "Easy",
    "prompt": "In a cloning vector, the specific DNA sequence responsible for initiating replication and controlling copy number is:",
    "options": [
      "Origin of replication (ori)",
      "Selectable marker",
      "Cloning site (MCS)",
      "Rop gene"
    ],
    "correctIndex": 0,
    "solutionSteps": [
      "In a plasmid cloning vector, the origin of replication (ori) is the specific DNA sequence where DNA replication initiates.",
      "Any foreign DNA segment ligated to this origin sequence is replicated along with the vector inside the bacterial host.",
      "The ori sequence is also responsible for controlling and maintaining the copy number of the linked recombinant plasmid."
    ],
    "hinglishMentorNote": "Vector ke andar 'ori' site hi replication shuru karwati hai aur plasmid ke copy number ko control karti hai, isliye Option (A) bilkul sahi hai.",
    "shortcutTrick": "ori = Origin of replication + Copy number controller."
  },
  {
    "id": "neet-s2-bot-146",
    "track": "NEET",
    "subject": "Biology",
    "chapterId": "neet-set02-146",
    "chapterName": "Biotechnology - Humulin",
    "ncertRef": "NCERT 2026-27 (Biotechnology - Humulin)",
    "yearTag": "NEET 2023",
    "format": "MCQ",
    "difficulty": "Moderate",
    "prompt": "In 1983, the American pharmaceutical company Eli Lilly produced human insulin (Humulin) using recombinant DNA technology by:",
    "options": [
      "Synthesizing separate DNA sequences for chains A and B, expressing in E. coli, and combining with disulfide bonds",
      "Extracting proinsulin from pigs",
      "Fusing bacterial genes with animal cells",
      "Using yeast mitochondria"
    ],
    "correctIndex": 0,
    "solutionSteps": [
      "In 1983, the American pharmaceutical company Eli Lilly engineered human insulin (Humulin) using recombinant DNA technology.",
      "They synthesized two independent DNA oligonucleotides corresponding to the A and B polypeptide chains of human insulin.",
      "These sequences were separately introduced into E. coli plasmids, expressed, extracted, and subsequently joined in vitro by creating disulfide bonds."
    ],
    "hinglishMentorNote": "Eli Lilly ne A aur B chains ke DNA ko alag-alag E. coli mein express karke disulfide bonds se assemble kiya tha, isliye Option (A) bilkul sahi hai.",
    "shortcutTrick": "Humulin by Eli Lilly = Chain A and B expressed separately in E. coli, then joined by disulfide bonds."
  },
  {
    "id": "neet-s2-bot-147",
    "track": "NEET",
    "subject": "Biology",
    "chapterId": "neet-set02-147",
    "chapterName": "Ecology - Logistic Growth Equation",
    "ncertRef": "NCERT 2026-27 (Ecology - Logistic Growth Equation)",
    "yearTag": "NEET 2023",
    "format": "MCQ",
    "difficulty": "Tough",
    "prompt": "In population ecology, the Verhulst-Pearl logistic growth equation is represented as:",
    "options": [
      "dN / dt = r N [ (K - N) / K ]",
      "dN / dt = r N",
      "dN / dt = r N K",
      "dN / dt = N / (r K)"
    ],
    "correctIndex": 0,
    "solutionSteps": [
      "When environmental resources (food and space) are finite, population growth exhibits logistic growth, resulting in a sigmoid (S-shaped) curve.",
      "This dynamic is mathematically modeled by the Verhulst-Pearl logistic equation: dN / dt = r N [ (K - N) / K ].",
      "Here, N represents population density at time t, r is the intrinsic rate of natural increase, and K represents the environmental carrying capacity."
    ],
    "hinglishMentorNote": "Limiting resources ke case mein logistic growth equation dN / dt = r N [ (K - N) / K ] hoti hai, isliye Option (A) bilkul sahi hai.",
    "shortcutTrick": "Logistic growth formula = dN/dt = rN(K - N)/K (sigmoid curve with carrying capacity K)."
  },
  {
    "id": "neet-s2-bot-148",
    "track": "NEET",
    "subject": "Biology",
    "chapterId": "neet-set02-148",
    "chapterName": "Ecology - Primary Succession on Water",
    "ncertRef": "NCERT 2026-27 (Ecology - Primary Succession on Water)",
    "yearTag": "NEET 2023",
    "format": "MCQ",
    "difficulty": "Easy",
    "prompt": "In hydrarch plant succession in newly formed water bodies, the pioneer community consists of:",
    "options": [
      "Phytoplankton",
      "Submerged rooted plants",
      "Reed swamp stage",
      "Marsh meadow stage"
    ],
    "correctIndex": 0,
    "solutionSteps": [
      "Hydrarch primary ecological succession takes place in water bodies (such as newly formed ponds or lakes), progressing from hydric to mesic conditions.",
      "The pioneer community that initially establishes in open water comprises microscopic photosynthetic organisms, primarily phytoplankton.",
      "Phytoplankton are sequentially replaced by rooted submerged plants, submerged free-floating plants, reed-swamp, marsh-meadow, scrub, and finally climax forest."
    ],
    "hinglishMentorNote": "Pani ke naye ecosystem mein succession ki shuruaat hamesha phytoplankton se hoti hai jo pioneer community banate hain, isliye Option (A) bilkul sahi hai.",
    "shortcutTrick": "Hydrarch sequence: Phytoplankton -> Submerged -> Floating -> Reed Swamp -> Marsh Meadow -> Scrub -> Forest."
  },
  {
    "id": "neet-s2-bot-149",
    "track": "NEET",
    "subject": "Biology",
    "chapterId": "neet-set02-149",
    "chapterName": "Biodiversity - Rivet Popper Hypothesis",
    "ncertRef": "NCERT 2026-27 (Biodiversity - Rivet Popper Hypothesis)",
    "yearTag": "NEET 2023",
    "format": "MCQ",
    "difficulty": "Moderate",
    "prompt": "The \"Rivet Popper hypothesis\" used by Stanford ecologist Paul Ehrlich analogizes the loss of ecosystem stability to:",
    "options": [
      "Removing rivets from an airplane wing representing extinction of key species",
      "Collapsing building walls",
      "Breaking railway tracks",
      "Defrosting refrigerators"
    ],
    "correctIndex": 0,
    "solutionSteps": [
      "Stanford ecologist Paul Ehrlich proposed the 'Rivet Popper hypothesis' to explain the ecological consequences of species loss using an airplane analogy.",
      "In this analogy, the airplane represents an ecosystem, rivets represent species, and popping rivets from the wings symbolizes the extinction of key (keystone) species that compromises flight safety and ecosystem stability."
    ],
    "hinglishMentorNote": "Paul Ehrlich ne airplane ko ecosystem aur uske rivets ko species compare kiya tha; wing ke rivets nikalna keystone species ke extinction ko darshata hai. Isliye Option (A) bilkul sahi hai.",
    "shortcutTrick": "Rivet = Species, Airplane = Ecosystem, Wing rivets = Keystone species."
  },
  {
    "id": "neet-s2-bot-150",
    "track": "NEET",
    "subject": "Biology",
    "chapterId": "neet-set02-150",
    "chapterName": "Plant Anatomy - Sieve Tube Function",
    "ncertRef": "NCERT 2026-27 (Plant Anatomy - Sieve Tube Function)",
    "yearTag": "NEET 2023",
    "format": "MCQ",
    "difficulty": "Tough",
    "prompt": "Mature sieve tube elements in angiosperm phloem lack a nucleus and depend on the nucleus of which adjacent cells for metabolic control?",
    "options": [
      "Companion cells",
      "Phloem parenchyma",
      "Phloem fibers",
      "Vessels"
    ],
    "correctIndex": 0,
    "solutionSteps": [
      "Mature sieve tube elements lack a nucleus, ribosomes, and a vacuole at maturity to allow frictionless flow of organic sap through sieve pores.",
      "Their vital metabolic processes and pressure gradients are controlled by the nucleus and cytoplasm of adjacent companion cells via plasmodesmatal connections."
    ],
    "hinglishMentorNote": "Sieve tube elements mature hokar enucleated ho jate hain aur unki metabolic activities companion cells ke nucleus se regulate hoti hain. Isliye Option (A) bilkul sahi hai.",
    "shortcutTrick": "Sieve tube + Companion cell = Sister cells connected by pit fields."
  },
  {
    "id": "neet-s2-zoo-151",
    "track": "NEET",
    "subject": "Biology",
    "chapterId": "neet-set02-151",
    "chapterName": "Animal Kingdom - Cnidaria",
    "ncertRef": "NCERT 2026-27 (Animal Kingdom - Cnidaria)",
    "yearTag": "NEET 2023",
    "format": "MCQ",
    "difficulty": "Easy",
    "prompt": "The stinging capsules (cnidocytes / nematocysts) characteristic of Phylum Coelenterata perform functions of:",
    "options": [
      "Anchorage, defense, and prey capture",
      "Digestion only",
      "Respiration and excretion",
      "Gametogenesis"
    ],
    "correctIndex": 0,
    "solutionSteps": [
      "Cnidocytes (containing stinging nematocysts) are distinctive specialized cells found in Phylum Coelenterata (Cnidaria).",
      "According to NCERT, cnidoblasts are used for three specific vital functions: anchorage to substratum, defense against predators, and capture of prey."
    ],
    "hinglishMentorNote": "Cnidocytes tentacles par maujood hote hain jo prey pakadne, shatru se defense karne aur kisi base se chipakne (anchorage) me kaam aate hain. Isliye Option (A) bilkul sahi hai.",
    "shortcutTrick": "Cnidocyte functions = ADP (Anchorage, Defense, Prey capture)."
  },
  {
    "id": "neet-s2-zoo-152",
    "track": "NEET",
    "subject": "Biology",
    "chapterId": "neet-set02-152",
    "chapterName": "Animal Kingdom - Ctenophora",
    "ncertRef": "NCERT 2026-27 (Animal Kingdom - Ctenophora)",
    "yearTag": "NEET 2021",
    "format": "MCQ",
    "difficulty": "Moderate",
    "prompt": "Which of the following sets of features correctly characterizes Ctenophores (comb jellies)?",
    "options": [
      "Exclusively marine, radial symmetry, eight external rows of ciliated comb plates, and bioluminescence",
      "Freshwater, bilateral symmetry, parasitic",
      "Triploblastic with organ system grade",
      "Possess cnidoblasts on body"
    ],
    "correctIndex": 0,
    "solutionSteps": [
      "Ctenophores (comb jellies or sea walnuts) are exclusively marine, radially symmetrical, and diploblastic organisms with tissue-level organization.",
      "They possess eight external rows of ciliated comb plates for swimming, exhibit distinct bioluminescence, and lack cnidocytes."
    ],
    "hinglishMentorNote": "Ctenophores 100% marine hote hain, inke paas locomotion ke liye 8 ciliated comb plates hoti hain aur ye bioluminescence show karte hain. Isliye Option (A) bilkul sahi hai.",
    "shortcutTrick": "Ctenophora = 8 ciliated comb plates + Exclusively marine + Bioluminescence."
  },
  {
    "id": "neet-s2-zoo-153",
    "track": "NEET",
    "subject": "Biology",
    "chapterId": "neet-set02-153",
    "chapterName": "Animal Kingdom - Platyhelminthes",
    "ncertRef": "NCERT 2026-27 (Animal Kingdom - Platyhelminthes)",
    "yearTag": "NEET 2022",
    "format": "MCQ",
    "difficulty": "Tough",
    "prompt": "Specialized excretory and osmoregulatory cells found in flatworms (Platyhelminthes, e.g., Planaria, Tapeworm) are:",
    "options": [
      "Flame cells (protonephridia)",
      "Malpighian tubules",
      "Nephridia",
      "Green glands"
    ],
    "correctIndex": 0,
    "solutionSteps": [
      "Platyhelminthes (flatworms such as Planaria, Fasciola, and Taenia) possess specialized excretory structures called flame cells or protonephridia.",
      "These cells possess flickering cilia resembling a flame and function in both osmoregulation (fluid-electrolyte balance) and excretion."
    ],
    "hinglishMentorNote": "Flatworms (Platyhelminthes) me excretion aur osmoregulation ka main kaam flame cells (protonephridia) karti hain. Isliye Option (A) bilkul sahi hai.",
    "shortcutTrick": "Flame cells = Flatworms (F for F, Protonephridia)."
  },
  {
    "id": "neet-s2-zoo-154",
    "track": "NEET",
    "subject": "Biology",
    "chapterId": "neet-set02-154",
    "chapterName": "Animal Kingdom - Annelida",
    "ncertRef": "NCERT 2026-27 (Animal Kingdom - Annelida)",
    "yearTag": "NEET 2024",
    "format": "MCQ",
    "difficulty": "Easy",
    "prompt": "In the aquatic annelid Nereis, lateral unjointed fleshy appendages that assist in swimming and respiration are called:",
    "options": [
      "Parapodia",
      "Setae",
      "Nephridia",
      "Radula"
    ],
    "correctIndex": 0,
    "solutionSteps": [
      "Nereis is a free-swimming aquatic annelid possessing unjointed, lateral fleshy projections of the body wall called parapodia.",
      "Parapodia serve as oars for active swimming and provide a vascularized surface for respiratory gas exchange."
    ],
    "hinglishMentorNote": "Aquatic annelid Nereis me fleshy lateral appendages hote hain jinhe parapodia kehte hain, jo tairne aur saans lene me madad karte hain. Isliye Option (A) bilkul sahi hai.",
    "shortcutTrick": "Nereis swims with Parapodia; Earthworm moves with Setae."
  },
  {
    "id": "neet-s2-zoo-155",
    "track": "NEET",
    "subject": "Biology",
    "chapterId": "neet-set02-155",
    "chapterName": "Animal Kingdom - Mollusca",
    "ncertRef": "NCERT 2026-27 (Animal Kingdom - Mollusca)",
    "yearTag": "NEET 2020",
    "format": "MCQ",
    "difficulty": "Moderate",
    "prompt": "The file-like rasping organ present in the mouth of molluscs used for feeding is termed the:",
    "options": [
      "Radula",
      "Statocyst",
      "Mantle",
      "Ctenidium"
    ],
    "correctIndex": 0,
    "solutionSteps": [
      "The mouth of most molluscs (except bivalves) contains a file-like rasping organ known as the radula.",
      "The radula bears transverse rows of chitinous teeth used to scrape, rasp, and tear food materials during feeding."
    ],
    "hinglishMentorNote": "Molluscs ke buccal cavity me file jaisa rasping organ hota hai jise radula kehte hain, jo khana kurachne aur todne ke kaam aata hai. Isliye Option (A) bilkul sahi hai.",
    "shortcutTrick": "Radula = Rasping tongue-like feeding organ of Molluscs."
  },
  {
    "id": "neet-s2-zoo-156",
    "track": "NEET",
    "subject": "Biology",
    "chapterId": "neet-set02-156",
    "chapterName": "Animal Kingdom - Chordata Characteristics",
    "ncertRef": "NCERT 2026-27 (Animal Kingdom - Chordata Characteristics)",
    "yearTag": "NEET 2022",
    "format": "MCQ",
    "difficulty": "Tough",
    "prompt": "Which of the following is a primary diagnostic hallmark present in all chordates at some stage of life?",
    "options": [
      "Dorsal hollow tubular nerve cord, notochord, and paired pharyngeal gill slits",
      "Ventral solid nerve cord",
      "Absence of post-anal tail",
      "Dorsal heart"
    ],
    "correctIndex": 0,
    "solutionSteps": [
      "Phylum Chordata is defined by three fundamental diagnostic hallmarks present at some embryonic or adult stage.",
      "These primary hallmarks are: a solid dorsal notochord, a dorsal hollow tubular nerve cord, and paired pharyngeal gill slits (along with a post-anal tail and ventral heart)."
    ],
    "hinglishMentorNote": "Chordates ke fundamental characters me dorsal hollow nerve cord, notochord aur paired pharyngeal gill slits aate hain. Isliye Option (A) bilkul sahi hai.",
    "shortcutTrick": "Chordate Trinity = Notochord + Dorsal hollow nerve cord + Pharyngeal gill slits."
  },
  {
    "id": "neet-s2-zoo-157",
    "track": "NEET",
    "subject": "Biology",
    "chapterId": "neet-set02-157",
    "chapterName": "Animal Kingdom - Aves",
    "ncertRef": "NCERT 2026-27 (Animal Kingdom - Aves)",
    "yearTag": "NEET 2023",
    "format": "MCQ",
    "difficulty": "Easy",
    "prompt": "Pneumatic bones (long bones with hollow air cavities to reduce body weight for flight) are found in:",
    "options": [
      "Neophron (Vulture) and Columba (Pigeon)",
      "Macropus (Kangaroo)",
      "Balaenoptera (Whale)",
      "Bufo (Toad)"
    ],
    "correctIndex": 0,
    "solutionSteps": [
      "Birds (Class Aves) possess an endoskeleton characterized by long bones that are hollow with internal air spaces (pneumatic bones) to minimize weight for aerial flight.",
      "Neophron (vulture) and Columba (pigeon) are avian species possessing pneumatic bones, whereas kangaroo and whale are mammals and toad is an amphibian."
    ],
    "hinglishMentorNote": "Birds me body weight kam karne ke liye hollow pneumatic bones hoti hain, jaise Neophron (vulture) aur Columba (pigeon) me. Isliye Option (A) bilkul sahi hai.",
    "shortcutTrick": "Pneumatic (air-filled) bones = Aves (Flight adaptation)."
  },
  {
    "id": "neet-s2-zoo-158",
    "track": "NEET",
    "subject": "Biology",
    "chapterId": "neet-set02-158",
    "chapterName": "Structural Organisation - Cell Junctions",
    "ncertRef": "NCERT 2026-27 (Structural Organisation - Cell Junctions)",
    "yearTag": "NEET 2021",
    "format": "MCQ",
    "difficulty": "Moderate",
    "prompt": "Cell junctions that prevent substances from leaking across an epithelial tissue layer are:",
    "options": [
      "Tight junctions",
      "Adhering junctions",
      "Gap junctions",
      "Hemidesmosomes"
    ],
    "correctIndex": 0,
    "solutionSteps": [
      "Tight junctions form impermeable barriers by fusing the outer plasma membranes of adjacent epithelial cells together.",
      "Their primary physiological function is to prevent fluids and solutes from leaking across an epithelial sheet."
    ],
    "hinglishMentorNote": "Epithelial tissue me cells ke beech se kisi cheez ko leak hone se rokne ka kaam tight junctions karte hain. Isliye Option (A) bilkul sahi hai.",
    "shortcutTrick": "Tight = Prevents leakage, Adhering = Cementing, Gap = Communication."
  },
  {
    "id": "neet-s2-zoo-159",
    "track": "NEET",
    "subject": "Biology",
    "chapterId": "neet-set02-159",
    "chapterName": "Animal Tissues - Areolar Tissue",
    "ncertRef": "NCERT 2026-27 (Animal Tissues - Areolar Tissue)",
    "yearTag": "NEET 2024",
    "format": "MCQ",
    "difficulty": "Tough",
    "prompt": "Mast cells present in areolar loose connective tissue secrete which vasoactive inflammatory substances?",
    "options": [
      "Histamine, Heparin, and Serotonin",
      "Hemoglobin and Antibodies",
      "Insulin and Glucagon",
      "Pepsin and Rennin"
    ],
    "correctIndex": 0,
    "solutionSteps": [
      "Mast cells are specialized granular resident cells of areolar loose connective tissue derived from myeloid stem cells.",
      "They release vasoactive mediators of inflammation and hypersensitivity: histamine (vasodilator), heparin (anticoagulant), and serotonin (vasoconstrictor)."
    ],
    "hinglishMentorNote": "Loose areolar tissue me maujood mast cells teen pramukh chemicals release karti hain: histamine, heparin aur serotonin. Isliye Option (A) bilkul sahi hai.",
    "shortcutTrick": "Mast cell granules = HHS (Histamine, Heparin, Serotonin)."
  },
  {
    "id": "neet-s2-zoo-160",
    "track": "NEET",
    "subject": "Biology",
    "chapterId": "neet-set02-160",
    "chapterName": "Frog Morphology & Anatomy",
    "ncertRef": "NCERT 2026-27 (Frog Morphology & Anatomy)",
    "yearTag": "NEET 2023",
    "format": "MCQ",
    "difficulty": "Easy",
    "prompt": "The cloaca in frogs is a common chamber into which which three body systems open?",
    "options": [
      "Alimentary canal, Urinary tract, and Reproductive tract",
      "Digestive tract and Respiratory tract only",
      "Excretory and circulatory systems",
      "Respiratory and endocrine systems"
    ],
    "correctIndex": 0,
    "solutionSteps": [
      "In amphibians like frogs (Rana tigrina), the cloaca is a small, terminal common chamber at the end of the trunk.",
      "It receives waste from the alimentary canal (digestive tract), urine from the ureters (urinary tract), and gametes from the genital ducts (reproductive tract)."
    ],
    "hinglishMentorNote": "Mendhak (frog) ka cloaca ek shared chamber hai jisme alimentary canal, urinary system aur reproductive system aakar open hote hain. Isliye Option (A) bilkul sahi hai.",
    "shortcutTrick": "Frog Cloaca = Common chamber for 3 tracts: Digestive + Excretory + Reproductive."
  },
  {
    "id": "neet-s2-zoo-161",
    "track": "NEET",
    "subject": "Biology",
    "chapterId": "neet-set02-161",
    "chapterName": "Breathing - Mechanism of Inspiration",
    "ncertRef": "NCERT 2026-27 (Breathing - Mechanism of Inspiration)",
    "yearTag": "NEET 2020",
    "format": "MCQ",
    "difficulty": "Moderate",
    "prompt": "Normal inspiration in humans is initiated by the contraction of:",
    "options": [
      "Diaphragm and external intercostal muscles",
      "Internal intercostal muscles only",
      "Abdominal muscles",
      "Rib cage relaxation"
    ],
    "correctIndex": 0,
    "solutionSteps": [
      "Normal quiet inspiration is an active process initiated by the simultaneous contraction of the diaphragm and external intercostal muscles.",
      "Diaphragm contraction increases thoracic volume antero-posteriorly, while external intercostals pull the ribs and sternum upward and outward, lowering intrapulmonary pressure to draw air inward."
    ],
    "hinglishMentorNote": "Normal breathing me saans andar lene ke liye diaphragm aur external intercostal muscles ek saath contract karte hain. Isliye Option (A) bilkul sahi hai.",
    "shortcutTrick": "Normal Inspiration = Diaphragm + External intercostals contract."
  },
  {
    "id": "neet-s2-zoo-162",
    "track": "NEET",
    "subject": "Biology",
    "chapterId": "neet-set02-162",
    "chapterName": "CO2 Transport in Blood",
    "ncertRef": "NCERT 2026-27 (CO2 Transport in Blood)",
    "yearTag": "NEET 2022",
    "format": "MCQ",
    "difficulty": "Tough",
    "prompt": "The largest fraction (~70%) of carbon dioxide (CO2) is transported in human blood as:",
    "options": [
      "Bicarbonate ions (HCO3^-) dissolved in plasma",
      "Carbamino-hemoglobin",
      "Dissolved CO2 gas in plasma",
      "Carbonic acid"
    ],
    "correctIndex": 0,
    "solutionSteps": [
      "70% of CO2 enters RBCs and is converted by carbonic anhydrase into HCO3^-, which exits into plasma.",
      "20-25% binds hemoglobin as carbamino-Hb; 7% dissolves directly in plasma."
    ],
    "hinglishMentorNote": "70% CO2 Bicarbonate ke roop me transport hota hai. Isliye Option (A) bilkul sahi answer hai.",
    "shortcutTrick": "CO2 transport: 70% as Bicarbonate (HCO3^-)."
  },
  {
    "id": "neet-s2-zoo-163",
    "track": "NEET",
    "subject": "Biology",
    "chapterId": "neet-set02-163",
    "chapterName": "Blood Clotting Cascade",
    "ncertRef": "NCERT 2026-27 (Blood Clotting Cascade)",
    "yearTag": "NEET 2024",
    "format": "MCQ",
    "difficulty": "Easy",
    "prompt": "During blood coagulation, the conversion of inactive prothrombin into active thrombin requires the enzyme complex:",
    "options": [
      "Thrombokinase (prothrombinase) and Calcium ions (Ca2+)",
      "Fibrinase",
      "Rennin",
      "Heparinase"
    ],
    "correctIndex": 0,
    "solutionSteps": [
      "During blood clotting, damaged tissues and platelets activate a cascade of clotting factors to produce the enzyme complex thrombokinase (prothrombinase).",
      "Thrombokinase, in the obligate presence of calcium ions (Ca2+), catalyzes the cleavage of plasma prothrombin into active thrombin."
    ],
    "hinglishMentorNote": "Prothrombin ko active thrombin me convert karne ke liye thrombokinase enzyme aur Calcium (Ca2+) ions ka hona zaroori hai. Isliye Option (A) bilkul sahi hai.",
    "shortcutTrick": "Prothrombin to Thrombin = Thrombokinase + Ca2+."
  },
  {
    "id": "neet-s2-zoo-164",
    "track": "NEET",
    "subject": "Biology",
    "chapterId": "neet-set02-164",
    "chapterName": "Circulation - Pacemaker SAN",
    "ncertRef": "NCERT 2026-27 (Circulation - Pacemaker SAN)",
    "yearTag": "NEET 2021",
    "format": "MCQ",
    "difficulty": "Moderate",
    "prompt": "The Sino-Atrial Node (SAN) is called the pacemaker of the human heart because it:",
    "options": [
      "Generates the maximum frequency of spontaneous action potentials (~70-75/min) and initiates heartbeat",
      "Transmits impulses to Purkinje fibers directly",
      "Pumps blood into aorta",
      "Contains heart valves"
    ],
    "correctIndex": 0,
    "solutionSteps": [
      "The Sino-Atrial Node (SAN), situated in the right upper corner of the right atrium, consists of specialized auto-rhythmic nodal cardiac muscle cells.",
      "It generates the highest rate of spontaneous action potentials (70 to 75 per minute) among all cardiac tissues, thus dictating the pace of the cardiac cycle."
    ],
    "hinglishMentorNote": "SAN heart ke rhythm ko shuru aur control karta hai kyunki ye sabse tez (70-75 per minute) action potentials generate karta hai. Isliye Option (A) bilkul sahi hai.",
    "shortcutTrick": "SAN = Natural Pacemaker (Highest intrinsic rhythm: 70-75 bpm)."
  },
  {
    "id": "neet-s2-zoo-165",
    "track": "NEET",
    "subject": "Biology",
    "chapterId": "neet-set02-165",
    "chapterName": "Circulation - CAD Atherosclerosis",
    "ncertRef": "NCERT 2026-27 (Circulation - CAD Atherosclerosis)",
    "yearTag": "NEET 2023",
    "format": "MCQ",
    "difficulty": "Tough",
    "prompt": "Coronary Artery Disease (CAD), commonly termed atherosclerosis, is caused by the deposition of:",
    "options": [
      "Cholesterol, fat, calcium, and fibrous tissue narrowing the lumen of coronary arteries",
      "Excess glucose in veins",
      "Air bubbles in capillaries",
      "Bacterial toxins in heart valves"
    ],
    "correctIndex": 0,
    "solutionSteps": [
      "Coronary Artery Disease (CAD), commonly termed atherosclerosis, directly affects the arterial branches supplying blood to the myocardium.",
      "It is caused by the chronic luminal accumulation of atheromatous plaques composed of cholesterol, lipids, calcium, and fibrous tissue that obstruct coronary blood flow."
    ],
    "hinglishMentorNote": "CAD ya atherosclerosis me coronary arteries ke andar cholesterol, fat aur calcium jam kar lumen ko narrow kar dete hain. Isliye Option (A) bilkul sahi hai.",
    "shortcutTrick": "Atherosclerosis = Lipid, calcium, and fibrous plaque narrowing arterial lumen."
  },
  {
    "id": "neet-s2-zoo-166",
    "track": "NEET",
    "subject": "Biology",
    "chapterId": "neet-set02-166",
    "chapterName": "Excretion - PCT Function",
    "ncertRef": "NCERT 2026-27 (Excretion - PCT Function)",
    "yearTag": "NEET 2020",
    "format": "MCQ",
    "difficulty": "Easy",
    "prompt": "In the mammalian nephron, approximately 70-80% of electrolytes and water, and virtually all glucose and amino acids, are reabsorbed in the:",
    "options": [
      "Proximal Convoluted Tubule (PCT)",
      "Loop of Henle",
      "Distal Convoluted Tubule (DCT)",
      "Collecting duct"
    ],
    "correctIndex": 0,
    "solutionSteps": [
      "The Proximal Convoluted Tubule (PCT) is lined with simple cuboidal brush border epithelium that provides a vast absorptive surface area.",
      "It carries out the bulk of tubular reabsorption, recovering nearly 70-80% of filtered water and electrolytes, and virtually 100% of vital glucose and amino acids."
    ],
    "hinglishMentorNote": "Nephron ke PCT me brush border microvilli hote hain jo 70-80% paani, electrolytes aur 100% glucose-amino acids reabsorb kar lete hain. Isliye Option (A) bilkul sahi hai.",
    "shortcutTrick": "PCT = Major site of reabsorption (70-80% electrolytes and water)."
  },
  {
    "id": "neet-s2-zoo-167",
    "track": "NEET",
    "subject": "Biology",
    "chapterId": "neet-set02-167",
    "chapterName": "Excretion - Countercurrent Mechanism",
    "ncertRef": "NCERT 2026-27 (Excretion - Countercurrent Mechanism)",
    "yearTag": "NEET 2022",
    "format": "MCQ",
    "difficulty": "Moderate",
    "prompt": "The hyperosmotic medullary gradient (from 300 mOsmol/L in cortex to 1200 mOsmol/L in inner medulla) is maintained by the counter-current exchange between:",
    "options": [
      "Henle loop and Vasa recta",
      "PCT and DCT",
      "Bowman capsule and Glomerulus",
      "Ureter and Urinary bladder"
    ],
    "correctIndex": 0,
    "solutionSteps": [
      "The mammalian kidney maintains a hyperosmotic interstitial gradient rising from 300 mOsmol/L in the cortex to 1200 mOsmol/L in the deep renal medulla.",
      "This gradient is generated and preserved by the counter-current arrangement and proximity between the hairpin loop of Henle and the capillary vasa recta."
    ],
    "hinglishMentorNote": "Kidney ke medulla me concentration gradient (300 se 1200 mOsmol/L) Henle's loop aur Vasa recta ke counter-current exchange se banta hai. Isliye Option (A) bilkul sahi hai.",
    "shortcutTrick": "Counter-current mechanism = Henle's loop + Vasa recta (300 to 1200 mOsmol/L)."
  },
  {
    "id": "neet-s2-zoo-168",
    "track": "NEET",
    "subject": "Biology",
    "chapterId": "neet-set02-168",
    "chapterName": "Excretion - ANF Mechanism",
    "ncertRef": "NCERT 2026-27 (Excretion - ANF Mechanism)",
    "yearTag": "NEET 2024",
    "format": "MCQ",
    "difficulty": "Tough",
    "prompt": "Atrial Natriuretic Factor (ANF) is secreted by atrial heart walls in response to high blood pressure, and functions to:",
    "options": [
      "Cause vasodilation and promote sodium excretion, thereby lowering blood pressure",
      "Constrict renal arterioles",
      "Stimulate renin release",
      "Increase aldosterone secretion"
    ],
    "correctIndex": 0,
    "solutionSteps": [
      "When blood pressure and venous return increase, the atrial walls of the heart stretch and secrete Atrial Natriuretic Factor (ANF).",
      "ANF causes vasodilation of peripheral arterioles and promotes renal sodium excretion (natriuresis), acting as a natural brake against the renin-angiotensin-aldosterone system (RAAS)."
    ],
    "hinglishMentorNote": "High BP hone par heart ka atrium ANF hormone release karta hai jo blood vessels ko dilate karke aur sodium nikal kar BP normal karta hai. Isliye Option (A) bilkul sahi hai.",
    "shortcutTrick": "ANF opposes RAAS = Vasodilation + Natriuresis (Lowers BP)."
  },
  {
    "id": "neet-s2-zoo-169",
    "track": "NEET",
    "subject": "Biology",
    "chapterId": "neet-set02-169",
    "chapterName": "Muscle Contraction - Calcium Role",
    "ncertRef": "NCERT 2026-27 (Muscle Contraction - Calcium Role)",
    "yearTag": "NEET 2021",
    "format": "MCQ",
    "difficulty": "Easy",
    "prompt": "During skeletal muscle contraction, calcium ions released from sarcoplasmic reticulum bind directly to which regulatory protein?",
    "options": [
      "Troponin (specifically Troponin C)",
      "Tropomyosin",
      "Myosin head",
      "Actin active site"
    ],
    "correctIndex": 0,
    "solutionSteps": [
      "Upon motor nerve depolarization, calcium ions (Ca2+) exit the sarcoplasmic reticulum cisternae into the sarcoplasm.",
      "Ca2+ binds specifically to the subunit Troponin C on the thin filament, inducing a conformational shift in tropomyosin that exposes the myosin-binding sites on actin."
    ],
    "hinglishMentorNote": "Muscle contraction ke dauran release hua Ca2+ direct troponin (Troponin C) se bind karta hai taaki actin ka active site unmask ho sake. Isliye Option (A) bilkul sahi hai.",
    "shortcutTrick": "Ca2+ binds Troponin C to unmask active sites on actin."
  },
  {
    "id": "neet-s2-zoo-170",
    "track": "NEET",
    "subject": "Biology",
    "chapterId": "neet-set02-170",
    "chapterName": "Locomotion - Girdles",
    "ncertRef": "NCERT 2026-27 (Locomotion - Girdles)",
    "yearTag": "NEET 2023",
    "format": "MCQ",
    "difficulty": "Moderate",
    "prompt": "The glenoid cavity of the pectoral girdle articulates with the head of which bone to form the shoulder joint?",
    "options": [
      "Humerus",
      "Femur",
      "Radius",
      "Clavicle"
    ],
    "correctIndex": 0,
    "solutionSteps": [
      "The scapula of the pectoral girdle bears a smooth, shallow cup-shaped depression at its lateral angle called the glenoid cavity.",
      "The spherical head of the humerus articulates with the glenoid cavity to form the highly mobile synovial ball-and-socket shoulder joint."
    ],
    "hinglishMentorNote": "Pectoral girdle ki glenoid cavity me humerus ka head fit hokar shoulder ka ball-and-socket joint banata hai. Isliye Option (A) bilkul sahi hai.",
    "shortcutTrick": "Glenoid cavity + Humerus = Shoulder joint; Acetabulum + Femur = Hip joint."
  },
  {
    "id": "neet-s2-zoo-171",
    "track": "NEET",
    "subject": "Biology",
    "chapterId": "neet-set02-171",
    "chapterName": "Neural System - Resting Potential",
    "ncertRef": "NCERT 2026-27 (Neural System - Resting Potential)",
    "yearTag": "NEET 2020",
    "format": "MCQ",
    "difficulty": "Tough",
    "prompt": "The resting membrane potential of an unexcited nerve axon (-70 mV) is actively maintained by the Na+/K+ ATPase pump which extrudes and imports:",
    "options": [
      "3 Na+ out for every 2 K+ pumped in",
      "2 Na+ out for 3 K+ in",
      "3 Na+ in for 2 K+ out",
      "1 Na+ out for 1 K+ in"
    ],
    "correctIndex": 0,
    "solutionSteps": [
      "The resting membrane potential of an unexcited nerve fiber (-70 mV) is actively sustained by the electrogenic Na+/K+ ATPase pump.",
      "Using energy from one ATP molecule, the transporter drives 3 Na+ ions outward into the ECF in exchange for 2 K+ ions inward into the axoplasm against concentration gradients."
    ],
    "hinglishMentorNote": "Axon ka resting potential maintain karne ke liye Na+/K+ pump 1 ATP use karke 3 Na+ bahar phekta hai aur 2 K+ andar lata hai. Isliye Option (A) bilkul sahi hai.",
    "shortcutTrick": "3 Na+ OUT, 2 K+ IN (NOKI = Na Out, K In: 3 to 2 ratio)."
  },
  {
    "id": "neet-s2-zoo-172",
    "track": "NEET",
    "subject": "Biology",
    "chapterId": "neet-set02-172",
    "chapterName": "Brain - Hypothalamus",
    "ncertRef": "NCERT 2026-27 (Brain - Hypothalamus)",
    "yearTag": "NEET 2022",
    "format": "MCQ",
    "difficulty": "Easy",
    "prompt": "The center for controlling body temperature, urge for eating (hunger), and drinking (thirst) in the human brain is the:",
    "options": [
      "Hypothalamus",
      "Cerebellum",
      "Thalamus",
      "Medulla oblongata"
    ],
    "correctIndex": 0,
    "solutionSteps": [
      "The hypothalamus is located at the base of the diencephalon in the forebrain, containing various neurosecretory nuclei.",
      "It acts as the primary autonomic homeostatic control center regulating body temperature (thermoregulation), urge for eating (hunger), and urge for drinking (thirst)."
    ],
    "hinglishMentorNote": "Body temperature (thermostat), bhookh (hunger) aur pyaas (thirst) ko control karne ka main center hypothalamus hota hai. Isliye Option (A) bilkul sahi hai.",
    "shortcutTrick": "Hypothalamus = Thermostat + Hunger + Thirst center."
  },
  {
    "id": "neet-s2-zoo-173",
    "track": "NEET",
    "subject": "Biology",
    "chapterId": "neet-set02-173",
    "chapterName": "Endocrine - Thyroid Hormones",
    "ncertRef": "NCERT 2026-27 (Endocrine - Thyroid Hormones)",
    "yearTag": "NEET 2024",
    "format": "MCQ",
    "difficulty": "Moderate",
    "prompt": "Thyroid hormones (T3 and T4) are essential for regulating which physiological parameters in humans?",
    "options": [
      "Basal Metabolic Rate (BMR) and erythropoiesis",
      "Blood calcium lowering only",
      "Glucose excretion in urine",
      "Blood clotting time"
    ],
    "correctIndex": 0,
    "solutionSteps": [
      "Thyroid hormones (thyroxine/T4 and triiodothyronine/T3) exert widespread metabolic effects by regulating the Basal Metabolic Rate (BMR) and cellular respiration.",
      "As explicitly noted in NCERT, they also stimulate erythropoiesis (red blood cell production) and regulate carbohydrate, protein, and lipid metabolism."
    ],
    "hinglishMentorNote": "Thyroid hormones (T3 aur T4) body ke Basal Metabolic Rate (BMR) aur RBC production (erythropoiesis) ko maintain karte hain. Isliye Option (A) bilkul sahi hai.",
    "shortcutTrick": "Thyroid hormones = BMR regulator + Erythropoiesis stimulator."
  },
  {
    "id": "neet-s2-zoo-174",
    "track": "NEET",
    "subject": "Biology",
    "chapterId": "neet-set02-174",
    "chapterName": "Endocrine - Fight or Flight",
    "ncertRef": "NCERT 2026-27 (Endocrine - Fight or Flight)",
    "yearTag": "NEET 2021",
    "format": "MCQ",
    "difficulty": "Tough",
    "prompt": "The emergency hormones (catecholamines) released from the adrenal medulla during stress (Fight-or-Flight) are:",
    "options": [
      "Adrenaline (Epinephrine) and Noradrenaline",
      "Cortisol and Aldosterone",
      "Glucagon and Insulin",
      "Calcitonin and PTH"
    ],
    "correctIndex": 0,
    "solutionSteps": [
      "The adrenal medulla is functionally linked to the sympathetic nervous system and secretes two catecholamine hormones: adrenaline (epinephrine) and noradrenaline (norepinephrine).",
      "These are released rapidly in response to acute stress or danger (fight-or-flight response), increasing heart rate, alertness, pupil dilation, and glycogen breakdown."
    ],
    "hinglishMentorNote": "Adrenal medulla emergency ke waqt fight-or-flight hormones release karta hai jinhe adrenaline aur noradrenaline kehte hain. Isliye Option (A) bilkul sahi hai.",
    "shortcutTrick": "Emergency hormones (Fight-or-Flight) = Adrenaline + Noradrenaline (Adrenal Medulla)."
  },
  {
    "id": "neet-s2-zoo-175",
    "track": "NEET",
    "subject": "Biology",
    "chapterId": "neet-set02-175",
    "chapterName": "Endocrine - Glucagon",
    "ncertRef": "NCERT 2026-27 (Endocrine - Glucagon)",
    "yearTag": "NEET 2023",
    "format": "MCQ",
    "difficulty": "Easy",
    "prompt": "Glucagon, a peptide hormone secreted by alpha-cells of the islets of Langerhans, acts to:",
    "options": [
      "Stimulate glycogenolysis and gluconeogenesis, raising blood glucose (hyperglycemic)",
      "Promote cellular glucose uptake",
      "Inhibit glucose release into blood",
      "Lower blood sugar"
    ],
    "correctIndex": 0,
    "solutionSteps": [
      "NCERT Class 11 ke mutabiq, Glucagon pancreas ke Islets of Langerhans ke alpha-cells dwara secrete hone wala peptide hormone hai.",
      "Ye mukhya roop se liver hepatocytes par act karta hai aur glycogenolysis tatha gluconeogenesis ko stimulate karke blood glucose level badhata hai.",
      "Cellular glucose uptake aur utilization ko kam karne ke karan ise hyperglycemic hormone kaha jata hai."
    ],
    "hinglishMentorNote": "Glucagon liver cells par act karke glycogenolysis aur gluconeogenesis karwata hai, jisse blood sugar badhta hai. Isliye Option (A) bilkul sahi hai.",
    "shortcutTrick": "Gluca-GONE = Glycogen todkar blood me glucose badhana (Hyperglycemic)."
  },
  {
    "id": "neet-s2-zoo-176",
    "track": "NEET",
    "subject": "Biology",
    "chapterId": "neet-set02-176",
    "chapterName": "Human Reproduction - Leydig Cells",
    "ncertRef": "NCERT 2026-27 (Human Reproduction - Leydig Cells)",
    "yearTag": "NEET 2020",
    "format": "MCQ",
    "difficulty": "Moderate",
    "prompt": "In the male human testes, interstitial (Leydig) cells are stimulated by Luteinizing Hormone (LH) to synthesize and secrete:",
    "options": [
      "Androgens (chiefly Testosterone)",
      "Estrogen",
      "Progesterone",
      "Inhibin only"
    ],
    "correctIndex": 0,
    "solutionSteps": [
      "Seminiferous tubules ke bahar interstitial spaces me Leydig cells (interstitial cells) paye jate hain.",
      "Anterior pituitary se release hone wala Luteinizing Hormone (LH) in Leydig cells ko stimulate karta hai.",
      "Stimulation ke baad Leydig cells testicular hormones yani androgens (mukhya roop se testosterone) synthesize aur secrete karte hain."
    ],
    "hinglishMentorNote": "LH seedhe Leydig cells par act karke androgens (testosterone) release karwata hai. Isliye Option (A) bilkul sahi hai.",
    "shortcutTrick": "L for LH acts on L for Leydig cells -> Androgens / Testosterone."
  },
  {
    "id": "neet-s2-zoo-177",
    "track": "NEET",
    "subject": "Biology",
    "chapterId": "neet-set02-177",
    "chapterName": "Human Reproduction - Sertoli Cells",
    "ncertRef": "NCERT 2026-27 (Human Reproduction - Sertoli Cells)",
    "yearTag": "NEET 2022",
    "format": "MCQ",
    "difficulty": "Tough",
    "prompt": "Sertoli cells (nurse cells) in the seminiferous tubules are stimulated by FSH to:",
    "options": [
      "Provide structural and nutritional support to developing germ cells and secrete androgen binding protein (ABP)",
      "Synthesize testosterone directly",
      "Undergo meiotic division",
      "Phagocytose mature eggs"
    ],
    "correctIndex": 0,
    "solutionSteps": [
      "Seminiferous tubules ki inner lining me germ cells ke sath Sertoli cells (nurse cells) present hote hain.",
      "FSH ke influence me Sertoli cells developing spermatozoa ko nutrition aur structural support provide karte hain.",
      "Sertoli cells Androgen Binding Protein (ABP) aur inhibin secrete karte hain jo spermatogenesis aur hormonal balance banaye rakhte hain."
    ],
    "hinglishMentorNote": "Sertoli cells developing germ cells ko nutrition dete hain aur FSH ke control me ABP release karte hain. Isliye Option (A) bilkul sahi hai.",
    "shortcutTrick": "S for Sertoli = Support and Sustenance (Nurse cells for sperms)."
  },
  {
    "id": "neet-s2-zoo-178",
    "track": "NEET",
    "subject": "Biology",
    "chapterId": "neet-set02-178",
    "chapterName": "Human Reproduction - Oogenesis Arrest",
    "ncertRef": "NCERT 2026-27 (Human Reproduction - Oogenesis Arrest)",
    "yearTag": "NEET 2024",
    "format": "MCQ",
    "difficulty": "Easy",
    "prompt": "In human females, primary oocytes enter Meiosis I during fetal development and remain arrested at which stage until puberty?",
    "options": [
      "Diplotene stage of Prophase I",
      "Metaphase II",
      "Anaphase I",
      "Telophase I"
    ],
    "correctIndex": 0,
    "solutionSteps": [
      "Oogenesis fetal development ke dauran shuru hoti hai jisme lakhon oogonia primary oocytes banate hain.",
      "Ye primary oocytes Meiosis I me enter karte hain aur Prophase I ke Diplotene stage par temporary arrest ho jate hain.",
      "Puberty tak ye cells isi arrested stage me rehte hain, jiske baad follicular development ke dauran meiosis aage badhti hai."
    ],
    "hinglishMentorNote": "Fetal life me bane primary oocytes Prophase I ki Diplotene stage me arrest hokar puberty tak rukte hain. Isliye Option (A) bilkul sahi hai.",
    "shortcutTrick": "Primary oocyte = Prophase I ka Diplotene arrest; Secondary oocyte = Metaphase II arrest."
  },
  {
    "id": "neet-s2-zoo-179",
    "track": "NEET",
    "subject": "Biology",
    "chapterId": "neet-set02-179",
    "chapterName": "Human Reproduction - Corpus Luteum",
    "ncertRef": "NCERT 2026-27 (Human Reproduction - Corpus Luteum)",
    "yearTag": "NEET 2021",
    "format": "MCQ",
    "difficulty": "Moderate",
    "prompt": "Following ovulation, the collapsed Graafian follicle transforms into an endocrine structure called Corpus Luteum which secretes large amounts of:",
    "options": [
      "Progesterone",
      "Estrogen only",
      "FSH",
      "Luteinizing hormone"
    ],
    "correctIndex": 0,
    "solutionSteps": [
      "Ovulation ke dauran secondary oocyte release hone ke baad ruptured Graafian follicle Corpus Luteum me transform ho jata hai.",
      "Corpus Luteum ek temporary endocrine gland ki tarah act karta hai aur bhari matra me Progesterone hormone secrete karta hai.",
      "Progesterone uterine endometrium ko maintain karta hai jo embryo ke implantation aur pregnancy ke liye anivarya hai."
    ],
    "hinglishMentorNote": "Ovulation ke baad ruptured Graafian follicle Corpus Luteum banata hai jo pregnancy maintain karne ke liye Progesterone secrete karta hai. Isliye Option (A) bilkul sahi hai.",
    "shortcutTrick": "Corpus Luteum = Progesterone factory (P for Progesterone = Pregnancy protector)."
  },
  {
    "id": "neet-s2-zoo-180",
    "track": "NEET",
    "subject": "Biology",
    "chapterId": "neet-set02-180",
    "chapterName": "Reproduction - Blastocyst Implantation",
    "ncertRef": "NCERT 2026-27 (Reproduction - Blastocyst Implantation)",
    "yearTag": "NEET 2023",
    "format": "MCQ",
    "difficulty": "Tough",
    "prompt": "In human embryonic development, implantation into the uterine endometrium occurs at the stage of the:",
    "options": [
      "Blastocyst (featuring trophoblast and inner cell mass)",
      "Morula (8-16 cells)",
      "Gastrula",
      "Zygote"
    ],
    "correctIndex": 0,
    "solutionSteps": [
      "Fertilization ke baad cleavage division se solid 8-16 celled morula banta hai jo aage chal kar blastocyst me convert hota hai.",
      "Blastocyst me bahar ki layer trophoblast hoti hai aur andar inner cell mass hota hai.",
      "Trophoblast layer endometrium se attach hoti hai jisse fertilization ke lagbhag 6-7 din baad implantation complete hota hai."
    ],
    "hinglishMentorNote": "Embryo uterine endometrium me Blastocyst stage par attach hokar implant hota hai. Isliye Option (A) bilkul sahi hai.",
    "shortcutTrick": "Implantation = Blastocyst stage (Trophoblast endometrium me judta hai)."
  },
  {
    "id": "neet-s2-zoo-181",
    "track": "NEET",
    "subject": "Biology",
    "chapterId": "neet-set02-181",
    "chapterName": "Reproduction - Parturition Reflex",
    "ncertRef": "NCERT 2026-27 (Reproduction - Parturition Reflex)",
    "yearTag": "NEET 2020",
    "format": "MCQ",
    "difficulty": "Easy",
    "prompt": "The neuroendocrine reflex that induces child birth (parturition) is triggered by signals originating from:",
    "options": [
      "Fully developed fetus and the placenta (fetal ejection reflex)",
      "Maternal pituitary gland alone",
      "Ovary alone",
      "Maternal kidneys"
    ],
    "correctIndex": 0,
    "solutionSteps": [
      "Childbirth (parturition) ek complex neuroendocrine mechanism ke zariye induce hota hai.",
      "Iska initial signal fully developed fetus aur placenta se originate hota hai, jo mild uterine contraction trigger karta hai.",
      "Is fetal ejection reflex ke response me maternal posterior pituitary se Oxytocin release hota hai jo contractions ko tezz karta hai."
    ],
    "hinglishMentorNote": "Parturition ka trigger fully developed fetus aur placenta se aata hai jise fetal ejection reflex kehte hain. Isliye Option (A) bilkul sahi hai.",
    "shortcutTrick": "Parturition spark = Fetus + Placenta (Fetal Ejection Reflex)."
  },
  {
    "id": "neet-s2-zoo-182",
    "track": "NEET",
    "subject": "Biology",
    "chapterId": "neet-set02-182",
    "chapterName": "Reproductive Health - Saheli",
    "ncertRef": "NCERT 2026-27 (Reproductive Health - Saheli)",
    "yearTag": "NEET 2022",
    "format": "MCQ",
    "difficulty": "Moderate",
    "prompt": "The once-a-week non-steroidal oral contraceptive pill \"Saheli\" was developed in India by scientists at:",
    "options": [
      "Central Drug Research Institute (CDRI), Lucknow",
      "AIIMS, New Delhi",
      "National Institute of Virology (NIV), Pune",
      "IISc, Bangalore"
    ],
    "correctIndex": 0,
    "solutionSteps": [
      "'Saheli' female oral contraceptive hai jisme non-steroidal molecule (centchroman) paya jata hai.",
      "Ise hafte me ek baar (once-a-week) liya jata hai aur iske side effects bohot kam hote hain.",
      "NCERT ke anusar, ise Central Drug Research Institute (CDRI), Lucknow ke scientists ne develop kiya tha."
    ],
    "hinglishMentorNote": "Saheli ek non-steroidal once-a-week pill hai jise CDRI Lucknow ke scientists ne develop kiya tha. Isliye Option (A) bilkul sahi hai.",
    "shortcutTrick": "Saheli = CDRI Lucknow (Non-steroidal weekly pill)."
  },
  {
    "id": "neet-s2-zoo-183",
    "track": "NEET",
    "subject": "Biology",
    "chapterId": "neet-set02-183",
    "chapterName": "Evolution - Miller Urey Experiment",
    "ncertRef": "NCERT 2026-27 (Evolution - Miller Urey Experiment)",
    "yearTag": "NEET 2024",
    "format": "MCQ",
    "difficulty": "Tough",
    "prompt": "In their 1953 simulation experiment on chemical evolution, Stanley Miller and Harold Urey subjected which gas mixture to electric sparks?",
    "options": [
      "CH4, NH3, H2 (in 2:1:2 ratio) and water vapor at 800 deg C",
      "CO2, O2, N2 and water vapor",
      "CH4, O2, He at 100 deg C",
      "NH3, Cl2, H2 at 500 deg C"
    ],
    "correctIndex": 0,
    "solutionSteps": [
      "Stanley Miller aur Harold Urey ne 1953 me closed flask me primitive Earth conditions simulate kiye the.",
      "Unhone methane (CH4), ammonia (NH3), aur hydrogen (H2) ko 2:1:2 ke ratio me water vapor ke sath 800 degree C par electric discharge diya.",
      "Is spark discharge experiment ke result me glycine, alanine aur aspartic acid jaise amino acids bane the."
    ],
    "hinglishMentorNote": "Miller ne primitive reducing atmosphere simulate karne ke liye CH4, NH3, H2 (2:1:2) aur water vapor ko 800°C par spark diya tha. Isliye Option (A) bilkul sahi hai.",
    "shortcutTrick": "Miller ratio: CH4 : NH3 : H2 = 2 : 1 : 2 at 800°C (No free oxygen)."
  },
  {
    "id": "neet-s2-zoo-184",
    "track": "NEET",
    "subject": "Biology",
    "chapterId": "neet-set02-184",
    "chapterName": "Evolution - Human Ancestors Cranial Capacity",
    "ncertRef": "NCERT 2026-27 (Evolution - Human Ancestors Cranial Capacity)",
    "yearTag": "NEET 2021",
    "format": "MCQ",
    "difficulty": "Easy",
    "prompt": "The fossil hominid known as Homo habilis (\"handy man\") had a cranial capacity of approximately:",
    "options": [
      "650 - 800 cc",
      "900 cc",
      "1400 cc",
      "400 cc"
    ],
    "correctIndex": 0,
    "solutionSteps": [
      "Homo habilis (first tool maker) had brain capacity of 650-800 cc and did not eat meat.",
      "Homo erectus had ~900 cc (ate meat); Neanderthal man had ~1400 cc."
    ],
    "hinglishMentorNote": "Homo habilis = 650-800 cc; Homo erectus = 900 cc; Neanderthal = 1400 cc. Isliye Option (A) bilkul sahi answer hai.",
    "shortcutTrick": "Homo habilis = 650 - 800 cc."
  },
  {
    "id": "neet-s2-zoo-185",
    "track": "NEET",
    "subject": "Biology",
    "chapterId": "neet-set02-185",
    "chapterName": "Human Health - Interferons",
    "ncertRef": "NCERT 2026-27 (Human Health - Interferons)",
    "yearTag": "NEET 2023",
    "format": "MCQ",
    "difficulty": "Moderate",
    "prompt": "Interferons are cytokine glycoproteins secreted by virus-infected cells that function to:",
    "options": [
      "Protect neighboring non-infected cells from viral infection",
      "Directly kill bacteria",
      "Neutralize snake venom",
      "Promote blood clotting"
    ],
    "correctIndex": 0,
    "solutionSteps": [
      "Interferons cytokine barriers ke roop me innate immunity ka hissa hote hain.",
      "Jab koi cell virus se infect hota hai, to wo surrounding me interferons (glycoproteins) secrete karta hai.",
      "Ye interferons padosi normal cells ko stimulate karke antiviral proteins banwate hain, jisse naye cells me virus spread nahi ho pata."
    ],
    "hinglishMentorNote": "Virus-infected cells Interferon release karte hain jo aas-paas ke non-infected cells ko viral infection se bachata hai. Isliye Option (A) bilkul sahi hai.",
    "shortcutTrick": "Interferon = \"Interferes\" with viral attack on nearby healthy cells."
  },
  {
    "id": "neet-s2-zoo-186",
    "track": "NEET",
    "subject": "Biology",
    "chapterId": "neet-set02-186",
    "chapterName": "Immunity - Active vs Passive",
    "ncertRef": "NCERT 2026-27 (Immunity - Active vs Passive)",
    "yearTag": "NEET 2023",
    "format": "MCQ",
    "difficulty": "Tough",
    "prompt": "Administration of anti-tetanus serum (ATS) or anti-venom provides:",
    "options": [
      "Artificially acquired passive immunity",
      "Naturally acquired active immunity",
      "Artificially acquired active immunity",
      "Innate immunity"
    ],
    "correctIndex": 0,
    "solutionSteps": [
      "Jab body ko turant protection dene ke liye bahar se preformed (ready-made) antibodies inject kiye jate hain, use passive immunity kehte hain.",
      "Tetanus infection ya snake venom ke case me host ke paas active antibodies banane ka samay nahi hota.",
      "Anti-tetanus serum (ATS) aur anti-venom injection se artificially acquired passive immunity milti hai."
    ],
    "hinglishMentorNote": "ATS aur anti-venom me bahar se ready-made antibodies inject kiye jate hain, jo artificially acquired passive immunity hai. Isliye Option (A) bilkul sahi hai.",
    "shortcutTrick": "Preformed antibodies injected = Artificially acquired Passive Immunity."
  },
  {
    "id": "neet-s2-zoo-187",
    "track": "NEET",
    "subject": "Biology",
    "chapterId": "neet-set02-187",
    "chapterName": "Autoimmune Diseases",
    "ncertRef": "NCERT 2026-27 (Autoimmune Diseases)",
    "yearTag": "NEET 2023",
    "format": "MCQ",
    "difficulty": "Easy",
    "prompt": "Rheumatoid arthritis is categorized as an autoimmune disorder because:",
    "options": [
      "The body immune system attacks and damages self-antigens in synovial membranes of joints",
      "Bacterial toxins destroy cartilage",
      "Uric acid crystals precipitate in joints",
      "Calcium deficiency causes bone porosity"
    ],
    "correctIndex": 0,
    "solutionSteps": [
      "Autoimmunity me body ka immune system self aur non-self antigens me bhed karne ki shamta kho deta hai.",
      "Rheumatoid arthritis me autoantibodies synovial membranes par attack karke chronic inflammation aur joint destruction create karte hain.",
      "Self-antigens ke khilaf immune attack hone ke karan ise textbook autoimmune disorder mana jata hai."
    ],
    "hinglishMentorNote": "Rheumatoid arthritis me body ka immune system apne hi synovial joints par attack karta hai, isliye ye autoimmune disorder hai. Isliye Option (A) bilkul sahi hai.",
    "shortcutTrick": "Self-attack on synovial joints = Autoimmune disorder (Rheumatoid arthritis)."
  },
  {
    "id": "neet-s2-zoo-188",
    "track": "NEET",
    "subject": "Biology",
    "chapterId": "neet-set02-188",
    "chapterName": "AIDS - Target Cells",
    "ncertRef": "NCERT 2026-27 (AIDS - Target Cells)",
    "yearTag": "NEET 2023",
    "format": "MCQ",
    "difficulty": "Moderate",
    "prompt": "Human Immunodeficiency Virus (HIV) selectively binds and progressively destroys which immune cells?",
    "options": [
      "Helper T-lymphocytes (CD4+ T cells)",
      "B-lymphocytes only",
      "Cytotoxic T-cells",
      "Erythrocytes"
    ],
    "correctIndex": 0,
    "solutionSteps": [
      "HIV ek retrovirus hai jiska gp120 surface protein host cells ke CD4 receptors se judta hai.",
      "Macrophages me multiply karne ke baad HIV Helper T-lymphocytes (CD4+ T cells) me enter karke unhe progressively destroy karta hai.",
      "TH cells ki sankhya tezi se girne ke karan patient cell-mediated aur humoral dono immunity kho deta hai."
    ],
    "hinglishMentorNote": "HIV virus CD4 receptor wale Helper T-lymphocytes par bind karke unhe destroy karta hai, jisse immunity khatam hone lagti hai. Isliye Option (A) bilkul sahi hai.",
    "shortcutTrick": "HIV = CD4+ Helper T-cells ka breakdown (Immunity collapse)."
  },
  {
    "id": "neet-s2-zoo-189",
    "track": "NEET",
    "subject": "Biology",
    "chapterId": "neet-set02-189",
    "chapterName": "Microbes - Cyclosporin A",
    "ncertRef": "NCERT 2026-27 (Microbes - Cyclosporin A)",
    "yearTag": "NEET 2023",
    "format": "MCQ",
    "difficulty": "Tough",
    "prompt": "The bioactive molecule Cyclosporin A, used as an indispensable immunosuppressive agent in organ transplant patients, is produced by the fungus:",
    "options": [
      "Trichoderma polysporum",
      "Monascus purpureus",
      "Aspergillus niger",
      "Penicillium notatum"
    ],
    "correctIndex": 0,
    "solutionSteps": [
      "Organ transplantation ke dauran graft rejection ko rokne ke liye immunosuppressive agents ki zaroorat hoti hai.",
      "Cyclosporin A ek bioactive peptide molecule hai jo T-cell activation ko suppress karta hai.",
      "NCERT ke anusaar, Cyclosporin A ko Trichoderma polysporum namak fungus se commercially produce kiya jata hai."
    ],
    "hinglishMentorNote": "Cyclosporin A ek powerful immunosuppressive agent hai jo fungus Trichoderma polysporum se banaya jata hai. Isliye Option (A) bilkul sahi hai.",
    "shortcutTrick": "Trichoderma polysporum -> Cyclosporin A (Organ transplant protector)."
  },
  {
    "id": "neet-s2-zoo-190",
    "track": "NEET",
    "subject": "Biology",
    "chapterId": "neet-set02-190",
    "chapterName": "Microbes - Statins",
    "ncertRef": "NCERT 2026-27 (Microbes - Statins)",
    "yearTag": "NEET 2023",
    "format": "MCQ",
    "difficulty": "Easy",
    "prompt": "Statins, used as blood cholesterol-lowering agents, act by competitively inhibiting HMG-CoA reductase and are extracted from the yeast:",
    "options": [
      "Monascus purpureus",
      "Saccharomyces cerevisiae",
      "Trichoderma",
      "Streptococcus"
    ],
    "correctIndex": 0,
    "solutionSteps": [
      "Statins blood cholesterol level ko kam karne wale therapeutic bioactive agents hain.",
      "Ye commercial scale par Monascus purpureus namak yeast se obtain kiye jate hain.",
      "Statins cholesterol synthesis ke key enzyme HMG-CoA reductase ko competitive inhibition ke zariye block karte hain."
    ],
    "hinglishMentorNote": "Statins Monascus purpureus yeast se milte hain aur cholesterol banane wale enzyme ko competitively inhibit karte hain. Isliye Option (A) bilkul sahi hai.",
    "shortcutTrick": "Monascus purpureus -> Statins -> Cholesterol low!"
  },
  {
    "id": "neet-s2-zoo-191",
    "track": "NEET",
    "subject": "Biology",
    "chapterId": "neet-set02-191",
    "chapterName": "Animal Kingdom - Chondrichthyes Teeth",
    "ncertRef": "NCERT 2026-27 (Animal Kingdom - Chondrichthyes Teeth)",
    "yearTag": "NEET 2023",
    "format": "MCQ",
    "difficulty": "Moderate",
    "prompt": "In cartilaginous fishes (sharks), teeth are modified:",
    "options": [
      "Placoid scales that are backwardly directed",
      "Cycloid scales",
      "Bony outgrowths",
      "Enamel organs"
    ],
    "correctIndex": 0,
    "solutionSteps": [
      "Chondrichthyes (cartilaginous fishes jaise shark) ki skin par minute placoid scales hote hain.",
      "Inke powerful jaws par moujood teeth darasal modified placoid scales hi hote hain.",
      "Ye teeth peeche ki taraf directed (backwardly directed) hote hain taaki pakda hua shikar aasani se chhoot na sake."
    ],
    "hinglishMentorNote": "Cartilaginous fishes (sharks) ke teeth unke backwardly directed placoid scales ka hi modification hote hain. Isliye Option (A) bilkul sahi hai.",
    "shortcutTrick": "Shark teeth = Backwardly directed modified placoid scales."
  },
  {
    "id": "neet-s2-zoo-192",
    "track": "NEET",
    "subject": "Biology",
    "chapterId": "neet-set02-192",
    "chapterName": "Respiratory Volumes - Vital Capacity",
    "ncertRef": "NCERT 2026-27 (Respiratory Volumes - Vital Capacity)",
    "yearTag": "NEET 2023",
    "format": "MCQ",
    "difficulty": "Tough",
    "prompt": "Vital Capacity (VC) of human lungs is mathematically equal to:",
    "options": [
      "Inspiratory Reserve Volume + Tidal Volume + Expiratory Reserve Volume (IRV + TV + ERV)",
      "Tidal Volume + Residual Volume",
      "Total Lung Capacity - Tidal Volume",
      "Inspiratory Capacity + Residual Volume"
    ],
    "correctIndex": 0,
    "solutionSteps": [
      "NCERT ke anusar, ek forced expiration ke baad maximum air volume jo inhale ki ja sakti hai use Vital Capacity (VC) kehte hain.",
      "Vital Capacity teeno dynamic lung volumes ka sum hoti hai: VC = IRV + TV + ERV.",
      "Isme Residual Volume (RV) shamil nahi hota, aur normal adult me ye lagbhag 3500 mL se 4500 mL hoti hai."
    ],
    "hinglishMentorNote": "Forced expiration ke baad maximum jitni hawa breathe in kar sakte hain wo VC = IRV + TV + ERV hoti hai. Isliye Option (A) bilkul sahi hai.",
    "shortcutTrick": "VC = IRV + TV + ERV (Saari movable lung volumes, bina RV ke)."
  },
  {
    "id": "neet-s2-zoo-193",
    "track": "NEET",
    "subject": "Biology",
    "chapterId": "neet-set02-193",
    "chapterName": "Heart Sounds",
    "ncertRef": "NCERT 2026-27 (Heart Sounds)",
    "yearTag": "NEET 2023",
    "format": "MCQ",
    "difficulty": "Easy",
    "prompt": "The first heart sound \"LUB\" is produced by the closure of which valves at the beginning of ventricular systole?",
    "options": [
      "Atrioventricular valves (Bicuspid and Tricuspid valves)",
      "Semilunar valves",
      "Aortic valve only",
      "Eustachian valve"
    ],
    "correctIndex": 0,
    "solutionSteps": [
      "Cardiac cycle ke dauran ventricular systole shuru hote hi intraventricular pressure badhta hai.",
      "Blood ke atria me backflow ko rokne ke liye atrioventricular valves (Bicuspid aur Tricuspid valves) turant band hote hain.",
      "In AV valves ke closure se pehla heart sound 'LUB' produce hota hai, jo lamba aur low-pitched hota hai."
    ],
    "hinglishMentorNote": "Ventricular systole start hote hi Bicuspid aur Tricuspid valves ke band hone se pehla sound 'LUB' aata hai. Isliye Option (A) bilkul sahi hai.",
    "shortcutTrick": "Lub = AV valves close (Ventricular systole shuru); Dub = Semilunar valves close."
  },
  {
    "id": "neet-s2-zoo-194",
    "track": "NEET",
    "subject": "Biology",
    "chapterId": "neet-set02-194",
    "chapterName": "Kidney Regulation - Renin Source",
    "ncertRef": "NCERT 2026-27 (Kidney Regulation - Renin Source)",
    "yearTag": "NEET 2023",
    "format": "MCQ",
    "difficulty": "Moderate",
    "prompt": "Renin is an enzyme synthesized and released into blood circulation specifically by:",
    "options": [
      "Juxtaglomerular (JG) cells of afferent arteriole",
      "Macula densa",
      "Podocytes",
      "Adrenal cortex"
    ],
    "correctIndex": 0,
    "solutionSteps": [
      "Juxtaglomerular apparatus (JGA) nephron ke distal convoluted tubule aur afferent arteriole ke junction par banta hai.",
      "Afferent arteriole ke modified smooth muscle cells ko Juxtaglomerular (JG) cells kehte hain.",
      "Glomerular blood pressure ya GFR me kami aane par ye JG cells direct renin enzyme blood me secrete karte hain jo RAAS pathway chalata hai."
    ],
    "hinglishMentorNote": "Blood pressure ya GFR kam hone par afferent arteriole ke JG cells renin release karte hain. Isliye Option (A) bilkul sahi hai.",
    "shortcutTrick": "JG cells of Afferent arteriole -> Renin release -> GFR restore."
  },
  {
    "id": "neet-s2-zoo-195",
    "track": "NEET",
    "subject": "Biology",
    "chapterId": "neet-set02-195",
    "chapterName": "Synapse Transmission",
    "ncertRef": "NCERT 2026-27 (Synapse Transmission)",
    "yearTag": "NEET 2023",
    "format": "MCQ",
    "difficulty": "Tough",
    "prompt": "In an electrical synapse compared to a chemical synapse, impulse transmission is:",
    "options": [
      "Faster, across narrow gap junctions without neurotransmitters",
      "Slower, requiring acetylcholine",
      "Unidirectional only",
      "Dependent on calcium vesicles"
    ],
    "correctIndex": 0,
    "solutionSteps": [
      "Electrical synapse me pre-synaptic aur post-synaptic membranes bohot kareeb (~0.2 nm) hoti hain aur gap junctions se judi hoti hain.",
      "Ions direct gap junctions ke connexons se pass hote hain, jisme kisi neurotransmitter ya synaptic delay ki zaroorat nahi padti.",
      "Isi direct flow ke karan electrical synapse me impulse transmission chemical synapse ki tulna me kafi fast hota hai."
    ],
    "hinglishMentorNote": "Electrical synapse me direct gap junctions hote hain, isliye chemical neurotransmitter ke bina transmission bohot fast hota hai. Isliye Option (A) bilkul sahi hai.",
    "shortcutTrick": "Electrical synapse = Gap junctions + No neurotransmitter delay = Fastest transmission."
  },
  {
    "id": "neet-s2-zoo-196",
    "track": "NEET",
    "subject": "Biology",
    "chapterId": "neet-set02-196",
    "chapterName": "Endocrine - Dwarfism & Acromegaly",
    "ncertRef": "NCERT 2026-27 (Endocrine - Dwarfism & Acromegaly)",
    "yearTag": "NEET 2023",
    "format": "MCQ",
    "difficulty": "Easy",
    "prompt": "Hypersecretion of Growth Hormone (GH) in adults after epiphyseal plate closure causes severe disfigurement of facial and extremity bones known as:",
    "options": [
      "Acromegaly",
      "Gigantism",
      "Cretinism",
      "Cushing syndrome"
    ],
    "correctIndex": 0,
    "solutionSteps": [
      "Adulthood me long bones ki epiphyseal plates fuse ho chuki hoti hain, isliye height aur lambi nahi badh sakti.",
      "Adults me Growth Hormone (GH) ke hypersecretion se periosteal bone growth aur facial/extremity bones ka abnormal enlargement hota hai.",
      "Is severe disfigurement aur disproportional growth ko Acromegaly kaha jata hai."
    ],
    "hinglishMentorNote": "Adults me epiphyseal plates fuse hone ke baad GH badhne se face aur limbs ki bones moti ho jati hain jise Acromegaly kehte hain. Isliye Option (A) bilkul sahi hai.",
    "shortcutTrick": "Adult me GH excess = Acromegaly; Childhood me GH excess = Gigantism."
  },
  {
    "id": "neet-s2-zoo-197",
    "track": "NEET",
    "subject": "Biology",
    "chapterId": "neet-set02-197",
    "chapterName": "Spermatogenesis - Hormonal Trigger",
    "ncertRef": "NCERT 2026-27 (Spermatogenesis - Hormonal Trigger)",
    "yearTag": "NEET 2023",
    "format": "MCQ",
    "difficulty": "Moderate",
    "prompt": "Spermiogenesis (transformation of non-motile spermatids into functional spermatozoa) is regulated by factors secreted by:",
    "options": [
      "Sertoli cells under the influence of FSH",
      "Leydig cells under LH",
      "Prostate gland",
      "Epididymis only"
    ],
    "correctIndex": 0,
    "solutionSteps": [
      "Spermatids ka non-motile circular cells se differentiated spermatozoa me transform hona Spermiogenesis kehlata hai.",
      "Is process ke dauran spermatids ke heads Sertoli cells ki cytoplasmic pockets me embedded rehte hain.",
      "Pituitary se aane wala FSH hormone Sertoli cells ko stimulate karta hai jo spermiogenesis ke essential regulatory factors release karte hain."
    ],
    "hinglishMentorNote": "Sertoli cells FSH ke effect me factors release karte hain jo spermatids ko spermatozoa (sperms) me convert karte hain. Isliye Option (A) bilkul sahi hai.",
    "shortcutTrick": "Spermiogenesis regulation = Sertoli cells + FSH."
  },
  {
    "id": "neet-s2-zoo-198",
    "track": "NEET",
    "subject": "Biology",
    "chapterId": "neet-set02-198",
    "chapterName": "Reproduction - Capacitation",
    "ncertRef": "NCERT 2026-27 (Reproduction - Capacitation)",
    "yearTag": "NEET 2023",
    "format": "MCQ",
    "difficulty": "Tough",
    "prompt": "Capacitation of spermatozoa (removal of inhibitory glycoprotein coat and hyperactivation) occurs in the:",
    "options": [
      "Female reproductive tract (uterus and fallopian tubes)",
      "Epididymis",
      "Vas deferens",
      "Seminal vesicles"
    ],
    "correctIndex": 0,
    "solutionSteps": [
      "Ejaculated spermatozoa male reproductive tract se nikalne ke baad seedhe fertilization ke liye functional nahi hote.",
      "Inhe female genital tract (uterus aur oviducts) me 5-6 ghante ki physiological conditioning se guzarna padta hai jise Capacitation kehte hain.",
      "Female tract ke secretions sperm ke acrosome se decapacitation factors aur cholesterol coat ko hatakar calcium influx badhate hain."
    ],
    "hinglishMentorNote": "Spermatozoa ko fertilize karne ke liye capacitation female reproductive tract (uterus aur fallopian tubes) me complete karna padta hai. Isliye Option (A) bilkul sahi hai.",
    "shortcutTrick": "Capacitation takes place strictly in the Female Reproductive Tract."
  },
  {
    "id": "neet-s2-zoo-199",
    "track": "NEET",
    "subject": "Biology",
    "chapterId": "neet-set02-199",
    "chapterName": "Contraception - MTP Legal Limit",
    "ncertRef": "NCERT 2026-27 (Contraception - MTP Legal Limit)",
    "yearTag": "NEET 2023",
    "format": "MCQ",
    "difficulty": "Easy",
    "prompt": "Under the Medical Termination of Pregnancy (Amendment) Act 2021, the upper gestation limit for terminating pregnancy in special categories of vulnerable women is:",
    "options": [
      "Up to 24 weeks with opinion of two registered medical practitioners",
      "12 weeks only",
      "20 weeks",
      "Any gestation age without limit"
    ],
    "correctIndex": 0,
    "solutionSteps": [
      "Medical Termination of Pregnancy (Amendment) Act 2021 ne safe abortion ke rules ko update kiya tha.",
      "Normal cases me 20 weeks tak 1 Registered Medical Practitioner (RMP) ki opinion zaroori hoti hai.",
      "Special categories of vulnerable women (jaise rape survivors, minors, differently-abled) ke liye upper gestation limit 24 weeks ki gayi hai, do RMPs ki rai ke sath."
    ],
    "hinglishMentorNote": "MTP Amendment Act 2021 ke mutabiq special categories of women ke liye limit 24 weeks tak badhai gayi hai (do doctors ki rai ke sath). Isliye Option (A) bilkul sahi hai.",
    "shortcutTrick": "MTP Act 2021: Normal up to 20 weeks (1 RMP); Special categories up to 24 weeks (2 RMPs)."
  },
  {
    "id": "neet-s2-zoo-200",
    "track": "NEET",
    "subject": "Biology",
    "chapterId": "neet-set02-200",
    "chapterName": "Evolution - Industrial Melanism Selection",
    "ncertRef": "NCERT 2026-27 (Evolution - Industrial Melanism Selection)",
    "yearTag": "NEET 2023",
    "format": "MCQ",
    "difficulty": "Moderate",
    "prompt": "The replacement of light-colored moths by dark melanic moths in polluted industrial regions of England is an example of which type of natural selection?",
    "options": [
      "Directional selection",
      "Stabilizing selection",
      "Disruptive selection",
      "Artificial selection"
    ],
    "correctIndex": 0,
    "solutionSteps": [
      "Industrial melanism me England ke industrialization se pehle lichens ke karan light-colored moths selected the.",
      "Coal smoke aur soot se pedon ke tano ke kaale hone ke baad dark (melanic) moths predators se bachne lage aur unki frequency badh gayi.",
      "Ye change phenotypic distribution ke mean ko ek particular extreme ki taraf shift karta hai, jise Directional natural selection kehte hain."
    ],
    "hinglishMentorNote": "Pollution aur soot ke karan population dark melanic moth wale extreme trait ki taraf shift hui, jo Directional Selection ka clear example hai. Isliye Option (A) bilkul sahi hai.",
    "shortcutTrick": "Phenotypic peak shifts to one specific extreme (White to Dark) = Directional Selection."
  }
];
