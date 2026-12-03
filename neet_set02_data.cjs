// Automatically compiled 200 authentic PYQ questions for NEET 2026-2027 Set 02
// 100% compliant with revised NMC Syllabus (ZERO repetition from Set 01)
module.exports = {
  SET_02_QUESTIONS: [
  {
    "id": "neet-s2-phy-1",
    "subject": "Physics",
    "section": "A",
    "yearTag": "NEET 2023",
    "chapterName": "Units & Measurements",
    "prompt": "In a Vernier Calipers, 10 divisions of the vernier scale coincide with 9 divisions of the main scale. If 1 main scale division is 1 mm, the least count of the calipers is:",
    "options": [
      "0.1 mm (0.01 cm)",
      "0.01 mm",
      "1.0 mm",
      "0.05 mm"
    ],
    "correctAnswer": "1",
    "solutionSteps": [
      "1 MSD = 1 mm. 10 VSD = 9 MSD => 1 VSD = 9/10 MSD = 0.9 mm.",
      "Least Count LC = 1 MSD - 1 VSD = 1 mm - 0.9 mm = 0.1 mm = 0.01 cm."
    ],
    "hinglishMentorNote": "Vernier least count = 1 MSD - 1 VSD = 1 MSD * (1 - m/n).",
    "shortcutTrick": "LC = 1 mm * (1 - 9/10) = 0.1 mm = 0.01 cm."
  },
  {
    "id": "neet-s2-phy-2",
    "subject": "Physics",
    "section": "A",
    "yearTag": "NEET 2020",
    "chapterName": "Error Analysis",
    "prompt": "A physical quantity X is given by X = (A^2 * B^3) / (C * sqrt(D)). If percentage errors in A, B, C, D are 1%, 2%, 3%, 4% respectively, the maximum percentage error in X is:",
    "options": [
      "13%",
      "10%",
      "16%",
      "14%"
    ],
    "correctAnswer": "1",
    "solutionSteps": [
      "Percentage error dX/X = 2(dA/A) + 3(dB/B) + 1(dC/C) + (1/2)(dD/D).",
      "dX/X = 2(1%) + 3(2%) + 1(3%) + 0.5(4%) = 2% + 6% + 3% + 2% = 13%."
    ],
    "hinglishMentorNote": "Denominator wale terms ki powers bhi error me hamesha ADD hoti hain, subtract kabhi nahi hoti!",
    "shortcutTrick": "Error = 2(1) + 3(2) + 1(3) + 0.5(4) = 2 + 6 + 3 + 2 = 13%."
  },
  {
    "id": "neet-s2-phy-3",
    "subject": "Physics",
    "section": "A",
    "yearTag": "NEET 2021",
    "chapterName": "Kinematics - Velocity-Time Graph",
    "prompt": "The area under a velocity-time graph of a moving particle between time t1 and t2 represents:",
    "options": [
      "Displacement of the particle",
      "Distance travelled only",
      "Acceleration",
      "Average speed"
    ],
    "correctAnswer": "1",
    "solutionSteps": [
      "Since v = dx/dt, displacement dx = integral v dt.",
      "The definite integral corresponds to the area under the velocity-time graph."
    ],
    "hinglishMentorNote": "v-t graph ka area displacement deta hai, jabki slope acceleration deta hai.",
    "shortcutTrick": "Area of v-t curve = Displacement."
  },
  {
    "id": "neet-s2-phy-4",
    "subject": "Physics",
    "section": "A",
    "yearTag": "NEET 2022",
    "chapterName": "Relative Velocity",
    "prompt": "Two parallel train tracks run North-South. Train A moves North with speed 54 km/h and Train B moves South with speed 90 km/h. The velocity of B with respect to A is:",
    "options": [
      "-40 m/s (towards South)",
      "+40 m/s (towards North)",
      "-10 m/s",
      "+10 m/s"
    ],
    "correctAnswer": "1",
    "solutionSteps": [
      "vA = +54 * (5/18) = +15 m/s (North). vB = -90 * (5/18) = -25 m/s (South).",
      "v_BA = vB - vA = -25 - (+15) = -40 m/s (towards South)."
    ],
    "hinglishMentorNote": "Opposite directions me speeds add up ho jaati hain relative velocity ke liye.",
    "shortcutTrick": "Relative speed = -(15 + 25) = -40 m/s (South)."
  },
  {
    "id": "neet-s2-phy-5",
    "subject": "Physics",
    "section": "A",
    "yearTag": "NEET 2023",
    "chapterName": "Projectile Range & Height",
    "prompt": "If the horizontal range R of a projectile is equal to four times its maximum height H, the angle of projection theta is:",
    "options": [
      "45 deg",
      "30 deg",
      "60 deg",
      "90 deg"
    ],
    "correctAnswer": "1",
    "solutionSteps": [
      "R = (u^2 sin(2 theta)) / g = (2 u^2 sin theta cos theta) / g.",
      "H = (u^2 sin^2 theta) / (2 g).",
      "R / H = (2 u^2 sin theta cos theta / g) / (u^2 sin^2 theta / 2 g) = 4 cot(theta).",
      "Given R = 4H => 4 cot(theta) = 4 => cot(theta) = 1 => theta = 45 deg."
    ],
    "hinglishMentorNote": "R = 4 H cot(theta) ek standard universal relation hai.",
    "shortcutTrick": "R = 4H => tan(theta) = 1 => theta = 45 deg."
  },
  {
    "id": "neet-s2-phy-6",
    "subject": "Physics",
    "section": "A",
    "yearTag": "NEET 2024",
    "chapterName": "Circular Motion - Banking",
    "prompt": "A car negotiates a curved level road of radius R without skidding. If coefficient of static friction is u and acceleration due to gravity is g, the maximum safe speed is:",
    "options": [
      "sqrt(u * R * g)",
      "u * R * g",
      "sqrt(R * g / u)",
      "sqrt(2 * u * R * g)"
    ],
    "correctAnswer": "1",
    "solutionSteps": [
      "Centripetal force is provided by friction: m v^2 / R <= u m g.",
      "v^2 <= u R g => v_max = sqrt(u R g)."
    ],
    "hinglishMentorNote": "Level road par maximum safe speed sqrt(u R g) hoti hai bina banking ke.",
    "shortcutTrick": "v_max = sqrt(u R g)."
  },
  {
    "id": "neet-s2-phy-7",
    "subject": "Physics",
    "section": "A",
    "yearTag": "NEET 2020",
    "chapterName": "Momentum Conservation",
    "prompt": "A bullet of mass 10 g is fired with a velocity of 400 m/s from a rifle of mass 4 kg. The recoil velocity of the rifle is:",
    "options": [
      "-1.0 m/s",
      "-2.0 m/s",
      "-0.5 m/s",
      "-4.0 m/s"
    ],
    "correctAnswer": "1",
    "solutionSteps": [
      "By conservation of linear momentum: m_bullet * v_bullet + M_rifle * V_recoil = 0.",
      "(0.01 kg * 400 m/s) + 4 kg * V_recoil = 0 => 4 + 4 V_recoil = 0 => V_recoil = -1.0 m/s."
    ],
    "hinglishMentorNote": "Rifle hamesha opposite direction me recoil karti hai (negative sign).",
    "shortcutTrick": "V = -(0.01 * 400) / 4 = -1.0 m/s."
  },
  {
    "id": "neet-s2-phy-8",
    "subject": "Physics",
    "section": "A",
    "yearTag": "NEET 2022",
    "chapterName": "Variable Force Work",
    "prompt": "A force F = (3 x^2 + 2 x) N acts on a particle. The work done by this force in moving the particle from x = 0 to x = 2 m is:",
    "options": [
      "12 J",
      "8 J",
      "16 J",
      "10 J"
    ],
    "correctAnswer": "1",
    "solutionSteps": [
      "W = integral (3 x^2 + 2 x) dx from 0 to 2 = [x^3 + x^2] from 0 to 2.",
      "W = (2^3 + 2^2) - 0 = 8 + 4 = 12 J."
    ],
    "hinglishMentorNote": "Variable force me definite integral lena hota hai: integral F dx.",
    "shortcutTrick": "W = [x^3 + x^2]_0^2 = 8 + 4 = 12 J."
  },
  {
    "id": "neet-s2-phy-9",
    "subject": "Physics",
    "section": "A",
    "yearTag": "NEET 2021",
    "chapterName": "Spring Potential Energy",
    "prompt": "A spring has spring constant k = 200 N/m. The work done in stretching the spring from an elongation of 5 cm to 15 cm is:",
    "options": [
      "2.0 J",
      "1.0 J",
      "4.0 J",
      "0.5 J"
    ],
    "correctAnswer": "1",
    "solutionSteps": [
      "W = (1/2) k (x2^2 - x1^2). x1 = 0.05 m, x2 = 0.15 m.",
      "W = (1/2) * 200 * [(0.15)^2 - (0.05)^2] = 100 * [0.0225 - 0.0025] = 100 * 0.020 = 2.0 J."
    ],
    "hinglishMentorNote": "cm ko meter me convert karna zaroori hai (5 cm = 0.05 m).",
    "shortcutTrick": "W = 100 * (0.15^2 - 0.05^2) = 100 * (0.20 * 0.10) = 2.0 J."
  },
  {
    "id": "neet-s2-phy-10",
    "subject": "Physics",
    "section": "A",
    "yearTag": "NEET 2023",
    "chapterName": "Inelastic Collision",
    "prompt": "A body of mass m moving with velocity v collides inelastically with a stationary body of mass 2m and sticks to it. The loss in kinetic energy during the collision is:",
    "options": [
      "(2/3) * (1/2 m v^2)",
      "(1/3) * (1/2 m v^2)",
      "(1/2) * (1/2 m v^2)",
      "(3/4) * (1/2 m v^2)"
    ],
    "correctAnswer": "1",
    "solutionSteps": [
      "Common velocity V = m v / (m + 2m) = v / 3.",
      "Initial KE = (1/2) m v^2. Final KE = (1/2) (3m) (v/3)^2 = (1/6) m v^2.",
      "Loss in KE = (1/2 - 1/6) m v^2 = (1/3) m v^2 = (2/3) * (1/2 m v^2)."
    ],
    "hinglishMentorNote": "Fractional loss of KE = m2 / (m1 + m2) = 2m / 3m = 2/3.",
    "shortcutTrick": "Loss fraction = m2 / (m1 + m2) = 2/3 of initial KE."
  },
  {
    "id": "neet-s2-phy-11",
    "subject": "Physics",
    "section": "A",
    "yearTag": "NEET 2024",
    "chapterName": "Centre of Mass",
    "prompt": "Two particles of masses 1 kg and 3 kg are separated by distance 4 m. The distance of their centre of mass from the 1 kg mass is:",
    "options": [
      "3 m",
      "1 m",
      "2 m",
      "2.5 m"
    ],
    "correctAnswer": "1",
    "solutionSteps": [
      "x_cm = (m1 * x1 + m2 * x2) / (m1 + m2).",
      "Taking 1 kg at x1 = 0: x_cm = (1 * 0 + 3 * 4) / (1 + 3) = 12 / 4 = 3 m."
    ],
    "hinglishMentorNote": "Centre of mass heavier mass ke paas hota hai (3 kg se 1 m door, 1 kg se 3 m door).",
    "shortcutTrick": "Distance from m1 = [m2 / (m1 + m2)] * d = (3/4) * 4 = 3 m."
  },
  {
    "id": "neet-s2-phy-12",
    "subject": "Physics",
    "section": "A",
    "yearTag": "NEET 2020",
    "chapterName": "Moment of Inertia of Rod",
    "prompt": "The moment of inertia of a uniform thin rod of mass M and length L about an axis passing through one of its ends and perpendicular to its length is:",
    "options": [
      "(1/3) M L^2",
      "(1/12) M L^2",
      "(1/2) M L^2",
      "(2/3) M L^2"
    ],
    "correctAnswer": "1",
    "solutionSteps": [
      "Moment of inertia about centre: I_cm = (1/12) M L^2.",
      "By parallel axis theorem: I_end = I_cm + M (L/2)^2 = (1/12) M L^2 + (1/4) M L^2 = (1/3) M L^2."
    ],
    "hinglishMentorNote": "Centre ke around ML^2/12, End ke around ML^2/3 hota hai.",
    "shortcutTrick": "End of rod: I = 1/3 M L^2."
  },
  {
    "id": "neet-s2-phy-13",
    "subject": "Physics",
    "section": "A",
    "yearTag": "NEET 2022",
    "chapterName": "Rotational Dynamics",
    "prompt": "A constant torque of 1000 N m turns a wheel of moment of inertia 200 kg m^2 about an axis through its centre. The angular velocity gained after 3 seconds starting from rest is:",
    "options": [
      "15 rad/s",
      "10 rad/s",
      "30 rad/s",
      "5 rad/s"
    ],
    "correctAnswer": "1",
    "solutionSteps": [
      "Angular acceleration alpha = tau / I = 1000 / 200 = 5 rad/s^2.",
      "From rotational kinematic equation: omega = omega_0 + alpha * t = 0 + 5 * 3 = 15 rad/s."
    ],
    "hinglishMentorNote": "tau = I * alpha lagakar omega = alpha * t solve karna tha.",
    "shortcutTrick": "alpha = 1000/200 = 5 => omega = 5 * 3 = 15 rad/s."
  },
  {
    "id": "neet-s2-phy-14",
    "subject": "Physics",
    "section": "A",
    "yearTag": "NEET 2021",
    "chapterName": "Gravitation - Potential Energy",
    "prompt": "The gravitational potential energy of an object of mass m at distance r from the centre of Earth of mass M (r >= R) is:",
    "options": [
      "- G M m / r",
      "+ G M m / r",
      "- G M m / r^2",
      "+ G M m / (2 r)"
    ],
    "correctAnswer": "1",
    "solutionSteps": [
      "Gravitational potential energy is zero at infinity, and decreases as objects approach, given by U = - G M m / r."
    ],
    "hinglishMentorNote": "Gravitational potential energy hamesha negative hoti hai bound system ke liye.",
    "shortcutTrick": "U = - G M m / r."
  },
  {
    "id": "neet-s2-phy-15",
    "subject": "Physics",
    "section": "A",
    "yearTag": "NEET 2023",
    "chapterName": "Geostationary Satellite",
    "prompt": "A geostationary satellite orbits the Earth in which plane with what orbital time period?",
    "options": [
      "Equatorial plane with period of 24 hours (West to East)",
      "Polar plane with period of 12 hours",
      "Equatorial plane with period of 12 hours",
      "Any inclined plane with period of 24 hours"
    ],
    "correctAnswer": "1",
    "solutionSteps": [
      "A geostationary satellite revolves strictly in the equatorial plane from West to East with a period of 24 hours, remaining stationary relative to Earth surface."
    ],
    "hinglishMentorNote": "Geostationary satellite sirf equatorial plane me 24 ghante period ke sath West to East ghoomta hai.",
    "shortcutTrick": "Equatorial plane, West to East, T = 24 hrs."
  },
  {
    "id": "neet-s2-phy-16",
    "subject": "Physics",
    "section": "A",
    "yearTag": "NEET 2022",
    "chapterName": "Elasticity - Compressibility",
    "prompt": "Compressibility of a material is defined as the reciprocal of its:",
    "options": [
      "Bulk Modulus",
      "Young Modulus",
      "Modulus of Rigidity",
      "Poisson Ratio"
    ],
    "correctAnswer": "1",
    "solutionSteps": [
      "Compressibility beta = 1 / B, where B is Bulk Modulus (fractional volume change per unit stress)."
    ],
    "hinglishMentorNote": "Bulk modulus ka reciprocal Compressibility kahlata hai.",
    "shortcutTrick": "Compressibility = 1 / Bulk Modulus."
  },
  {
    "id": "neet-s2-phy-17",
    "subject": "Physics",
    "section": "A",
    "yearTag": "NEET 2023",
    "chapterName": "Viscosity - Terminal Velocity",
    "prompt": "A spherical ball of radius r falls through a viscous liquid. Its terminal velocity vt is proportional to:",
    "options": [
      "r^2",
      "r",
      "1 / r",
      "r^3"
    ],
    "correctAnswer": "1",
    "solutionSteps": [
      "By Stokes law, terminal velocity vt = (2/9) * r^2 * (rho - sigma) * g / eta.",
      "Hence terminal velocity vt is directly proportional to square of radius r^2."
    ],
    "hinglishMentorNote": "Terminal speed radius ke square (r^2) ke proportional hoti hai.",
    "shortcutTrick": "vt proportional to r^2."
  },
  {
    "id": "neet-s2-phy-18",
    "subject": "Physics",
    "section": "A",
    "yearTag": "NEET 2024",
    "chapterName": "Surface Tension - Excess Pressure",
    "prompt": "The excess pressure inside a soap bubble of radius R in air having surface tension T is:",
    "options": [
      "4 T / R",
      "2 T / R",
      "T / R",
      "8 T / R"
    ],
    "correctAnswer": "1",
    "solutionSteps": [
      "A soap bubble in air has two free liquid surfaces (inner and outer).",
      "Excess pressure delta P = 2 * (2 T / R) = 4 T / R. (Liquid drop has only one surface, so 2 T / R)."
    ],
    "hinglishMentorNote": "Soap bubble me 2 surfaces = 4T/R; Paani ki boond me 1 surface = 2T/R.",
    "shortcutTrick": "Soap bubble = 4T/R; Liquid drop = 2T/R."
  },
  {
    "id": "neet-s2-phy-19",
    "subject": "Physics",
    "section": "A",
    "yearTag": "NEET 2021",
    "chapterName": "Thermal Radiation - Stefan Law",
    "prompt": "A black body at 227 deg C radiates heat at a rate of 20 W. If its temperature is increased to 727 deg C, the rate of heat radiation will become:",
    "options": [
      "320 W",
      "80 W",
      "160 W",
      "640 W"
    ],
    "correctAnswer": "1",
    "solutionSteps": [
      "T1 = 227 + 273 = 500 K. T2 = 727 + 273 = 1000 K.",
      "By Stefan-Boltzmann law, E is proportional to T^4.",
      "E2 / E1 = (T2 / T1)^4 = (1000 / 500)^4 = (2)^4 = 16.",
      "E2 = 16 * E1 = 16 * 20 W = 320 W."
    ],
    "hinglishMentorNote": "Temperature Kelvin me convert karke T^4 power lena tha: 2^4 = 16 guna!",
    "shortcutTrick": "T doubles in Kelvin (500K -> 1000K) => E becomes 2^4 = 16 times => 16 * 20 = 320 W."
  },
  {
    "id": "neet-s2-phy-20",
    "subject": "Physics",
    "section": "A",
    "yearTag": "NEET 2020",
    "chapterName": "Thermal Physics - Wien Displacement",
    "prompt": "According to Wien displacement law, the wavelength lambda_m corresponding to maximum spectral radiance of a black body is related to absolute temperature T by:",
    "options": [
      "lambda_m * T = constant",
      "lambda_m / T = constant",
      "lambda_m * T^2 = constant",
      "lambda_m / T^4 = constant"
    ],
    "correctAnswer": "1",
    "solutionSteps": [
      "Wien displacement law states: lambda_max * T = b (constant ~ 2.898 * 10^-3 m K)."
    ],
    "hinglishMentorNote": "Temperature badhne se maximum emission wali wavelength shorter (left) shift hoti hai.",
    "shortcutTrick": "lambda_max * T = constant."
  },
  {
    "id": "neet-s2-phy-21",
    "subject": "Physics",
    "section": "A",
    "yearTag": "NEET 2022",
    "chapterName": "Thermodynamics - Mayer Relation",
    "prompt": "For one mole of an ideal gas, the difference between molar heat capacity at constant pressure Cp and at constant volume Cv is:",
    "options": [
      "Cp - Cv = R",
      "Cp - Cv = 2 R",
      "Cp - Cv = R / 2",
      "Cp + Cv = R"
    ],
    "correctAnswer": "1",
    "solutionSteps": [
      "Mayer relation for an ideal gas is Cp - Cv = R."
    ],
    "hinglishMentorNote": "Constant pressure par gas ko expand hone ke liye extra work P*dV = R*dT karna padta hai.",
    "shortcutTrick": "Cp - Cv = R."
  },
  {
    "id": "neet-s2-phy-22",
    "subject": "Physics",
    "section": "A",
    "yearTag": "NEET 2023",
    "chapterName": "KTG - Mean Free Path",
    "prompt": "The mean free path lambda of gas molecules of diameter d and number density n is given by:",
    "options": [
      "1 / (sqrt(2) * n * pi * d^2)",
      "1 / (n * pi * d^2)",
      "sqrt(2) / (n * pi * d^2)",
      "1 / (2 * n * pi * d)"
    ],
    "correctAnswer": "1",
    "solutionSteps": [
      "By kinetic theory, mean free path between collisions is lambda = 1 / (sqrt(2) * pi * n * d^2)."
    ],
    "hinglishMentorNote": "NCERT standard formula: denominator me sqrt(2) * n * pi * d^2 aata hai.",
    "shortcutTrick": "lambda = 1 / (sqrt(2) * n * pi * d^2)."
  },
  {
    "id": "neet-s2-phy-23",
    "subject": "Physics",
    "section": "A",
    "yearTag": "NEET 2021",
    "chapterName": "Oscillations - Pendulum in Lift",
    "prompt": "A simple pendulum has time period T in a stationary lift. If the lift accelerates upwards with acceleration a = g, the new time period of the pendulum will be:",
    "options": [
      "T / sqrt(2)",
      "T * sqrt(2)",
      "2 T",
      "T / 2"
    ],
    "correctAnswer": "1",
    "solutionSteps": [
      "In an upward accelerating frame, effective gravity g_eff = g + a = g + g = 2g.",
      "New period T' = 2 pi sqrt(L / g_eff) = 2 pi sqrt(L / 2g) = T / sqrt(2)."
    ],
    "hinglishMentorNote": "Upward acceleration me g_eff badhta hai, isliye time period ghata hai (T / sqrt(2)).",
    "shortcutTrick": "g_eff = 2g => T' = T / sqrt(2)."
  },
  {
    "id": "neet-s2-phy-24",
    "subject": "Physics",
    "section": "A",
    "yearTag": "NEET 2024",
    "chapterName": "SHM - Maximum Velocity",
    "prompt": "A particle executes SHM with frequency 10 Hz and amplitude 5 cm. Its maximum speed during oscillation is:",
    "options": [
      "pi m/s (3.14 m/s)",
      "2 pi m/s",
      "0.5 pi m/s",
      "10 pi m/s"
    ],
    "correctAnswer": "1",
    "solutionSteps": [
      "omega = 2 pi f = 2 pi * 10 = 20 pi rad/s. Amplitude A = 0.05 m.",
      "v_max = A * omega = 0.05 * 20 pi = 1 pi = 3.14 m/s."
    ],
    "hinglishMentorNote": "v_max mean position par A * omega hoti hai.",
    "shortcutTrick": "v_max = A * 2 pi f = 0.05 * 20 pi = pi m/s."
  },
  {
    "id": "neet-s2-phy-25",
    "subject": "Physics",
    "section": "A",
    "yearTag": "NEET 2022",
    "chapterName": "Waves on String",
    "prompt": "The speed of a transverse wave on a stretched string of tension T and linear mass density u is given by:",
    "options": [
      "sqrt(T / u)",
      "sqrt(u / T)",
      "T / u",
      "u * T"
    ],
    "correctAnswer": "1",
    "solutionSteps": [
      "Wave speed on stretched string: v = sqrt(T / u)."
    ],
    "hinglishMentorNote": "Tension badhane se wave speed badhti hai, heavy string me wave dheemi chalti hai.",
    "shortcutTrick": "v = sqrt(T / u)."
  },
  {
    "id": "neet-s2-phy-26",
    "subject": "Physics",
    "section": "A",
    "yearTag": "NEET 2023",
    "chapterName": "Beats Phenomenon",
    "prompt": "A tuning fork A produces 4 beats per second with another fork B of frequency 256 Hz. When fork A is filed slightly, beat frequency becomes 2 Hz. The original frequency of A was:",
    "options": [
      "252 Hz",
      "260 Hz",
      "258 Hz",
      "254 Hz"
    ],
    "correctAnswer": "1",
    "solutionSteps": [
      "Possible frequencies of A: 256 + 4 = 260 Hz OR 256 - 4 = 252 Hz.",
      "Filing a fork removes mass, increasing its frequency.",
      "If fA was 252 Hz, filing increases it towards 254 Hz, reducing beats to 256 - 254 = 2 Hz (matches).",
      "If fA was 260 Hz, filing would increase beats. Hence original fA = 252 Hz."
    ],
    "hinglishMentorNote": "Filing karne se frequency badhti hai. Agar beat frequency ghati hai, matlab frequency door se paas aayi hai (252 Hz).",
    "shortcutTrick": "Filing increases frequency => beats decrease from 4 to 2 => original = 256 - 4 = 252 Hz."
  },
  {
    "id": "neet-s2-phy-27",
    "subject": "Physics",
    "section": "A",
    "yearTag": "NEET 2024",
    "chapterName": "Electrostatics - Dielectric Force",
    "prompt": "Two point charges placed in air repel each other with force F. When placed in a medium of dielectric constant K = 4 at the same distance, the electrostatic force between them is:",
    "options": [
      "F / 4",
      "4 F",
      "F / 16",
      "16 F"
    ],
    "correctAnswer": "1",
    "solutionSteps": [
      "Coulomb law in dielectric medium: F_med = F_air / K.",
      "Given K = 4, so F_med = F / 4."
    ],
    "hinglishMentorNote": "Dielectric medium me electrostatic force 1/K times kam ho jata hai.",
    "shortcutTrick": "F_med = F / K = F / 4."
  },
  {
    "id": "neet-s2-phy-28",
    "subject": "Physics",
    "section": "A",
    "yearTag": "NEET 2021",
    "chapterName": "Electric Dipole Field",
    "prompt": "At a large distance r from a short electric dipole, the ratio of electric field at an axial point to that at an equatorial point is:",
    "options": [
      "2 : 1",
      "1 : 2",
      "4 : 1",
      "1 : 1"
    ],
    "correctAnswer": "1",
    "solutionSteps": [
      "Axial field: E_axial = 2 k p / r^3.",
      "Equatorial field: E_equatorial = k p / r^3.",
      "Ratio E_axial / E_equatorial = (2 k p / r^3) / (k p / r^3) = 2 : 1."
    ],
    "hinglishMentorNote": "Axial point par field equatorial se double hoti hai.",
    "shortcutTrick": "E_axial = 2 * E_equatorial."
  },
  {
    "id": "neet-s2-phy-29",
    "subject": "Physics",
    "section": "A",
    "yearTag": "NEET 2022",
    "chapterName": "Equipotential Surface",
    "prompt": "The work done in carrying a test charge q around a closed path on an equipotential surface is:",
    "options": [
      "Zero",
      "q * V",
      "2 q * V",
      "Infinite"
    ],
    "correctAnswer": "1",
    "solutionSteps": [
      "On an equipotential surface, potential is constant (delta V = 0).",
      "Work done W = q * delta V = q * 0 = 0."
    ],
    "hinglishMentorNote": "Equipotential surface par charge ko kisi bhi do points ke beech move karne ka work hamesha zero hota hai.",
    "shortcutTrick": "W = q * dV = 0."
  },
  {
    "id": "neet-s2-phy-30",
    "subject": "Physics",
    "section": "A",
    "yearTag": "NEET 2023",
    "chapterName": "Capacitor Energy Density",
    "prompt": "The electrostatic energy density (energy per unit volume) stored in the electric field between capacitor plates is:",
    "options": [
      "(1/2) e0 E^2",
      "e0 E^2",
      "(1/2) e0^2 E",
      "(1/2) E^2 / e0"
    ],
    "correctAnswer": "1",
    "solutionSteps": [
      "Total energy U = (1/2) C V^2 = (1/2) (e0 A / d) (E d)^2 = (1/2) e0 E^2 (A d).",
      "Energy density u = U / Volume = (1/2) e0 E^2."
    ],
    "hinglishMentorNote": "Electric field ki energy density 1/2 e0 E^2 hoti hai.",
    "shortcutTrick": "u = 1/2 e0 E^2."
  },
  {
    "id": "neet-s2-phy-31",
    "subject": "Physics",
    "section": "A",
    "yearTag": "NEET 2020",
    "chapterName": "Resistance of Stretched Wire",
    "prompt": "A uniform copper wire of resistance R is stretched uniformly until its length becomes 3 times its initial length. The new resistance of the wire is:",
    "options": [
      "9 R",
      "3 R",
      "6 R",
      "R / 9"
    ],
    "correctAnswer": "1",
    "solutionSteps": [
      "When a wire is stretched to n times length, volume V = A * L remains constant, so area becomes A / n.",
      "New resistance R' = rho * (n L) / (A / n) = n^2 * (rho L / A) = n^2 * R.",
      "For n = 3: R' = 3^2 * R = 9 R."
    ],
    "hinglishMentorNote": "Wire stretch karne par length badhti hai aur area ghata hai, isliye R n^2 times badhta hai.",
    "shortcutTrick": "R' = n^2 * R = 3^2 * R = 9 R."
  },
  {
    "id": "neet-s2-phy-32",
    "subject": "Physics",
    "section": "A",
    "yearTag": "NEET 2024",
    "chapterName": "Kirchhoff Laws",
    "prompt": "Kirchhoff first rule (Junction rule) and second rule (Loop rule) are based respectively on the conservation of:",
    "options": [
      "Charge and Energy",
      "Energy and Charge",
      "Momentum and Energy",
      "Charge and Momentum"
    ],
    "correctAnswer": "1",
    "solutionSteps": [
      "Junction rule (Sigma I = 0) represents conservation of electric charge.",
      "Loop rule (Sigma delta V = 0) represents conservation of energy."
    ],
    "hinglishMentorNote": "Junction law = Conservation of Charge; Loop law = Conservation of Energy.",
    "shortcutTrick": "1st = Charge, 2nd = Energy."
  },
  {
    "id": "neet-s2-phy-33",
    "subject": "Physics",
    "section": "A",
    "yearTag": "NEET 2021",
    "chapterName": "Force Between Parallel Currents",
    "prompt": "Two parallel long straight wires carrying steady electric currents in the same direction:",
    "options": [
      "Attract each other with force per unit length u0 I1 I2 / (2 pi d)",
      "Repel each other",
      "Exert zero net force",
      "Attract with force u0 I1 I2 / (4 pi d)"
    ],
    "correctAnswer": "1",
    "solutionSteps": [
      "By right-hand rule and Lorentz force law, parallel currents in the same direction attract each other.",
      "Force per unit length f = u0 I1 I2 / (2 pi d)."
    ],
    "hinglishMentorNote": "Same direction = Attract; Opposite direction = Repel.",
    "shortcutTrick": "Same current direction = Attractive force."
  },
  {
    "id": "neet-s2-phy-34",
    "subject": "Physics",
    "section": "A",
    "yearTag": "NEET 2022",
    "chapterName": "AC - Inductive Reactance",
    "prompt": "If the frequency of an AC source connected across an inductor is doubled, its inductive reactance XL will:",
    "options": [
      "Double",
      "Halve",
      "Become four times",
      "Remain unchanged"
    ],
    "correctAnswer": "1",
    "solutionSteps": [
      "Inductive reactance XL = omega L = 2 pi f L.",
      "XL is directly proportional to frequency f. Doubling f doubles XL."
    ],
    "hinglishMentorNote": "XL frequency ke directly proportional hota hai.",
    "shortcutTrick": "XL proportional to f => f doubled means XL doubled."
  },
  {
    "id": "neet-s2-phy-35",
    "subject": "Physics",
    "section": "A",
    "yearTag": "NEET 2023",
    "chapterName": "Capacitive Reactance to DC",
    "prompt": "The reactance of a capacitor of capacitance C to a direct current (DC) circuit is:",
    "options": [
      "Infinite (blocks DC)",
      "Zero",
      "Finite and constant",
      "Negative"
    ],
    "correctAnswer": "1",
    "solutionSteps": [
      "For direct current (DC), frequency f = 0.",
      "Capacitive reactance XC = 1 / (2 pi f C) = 1 / 0 = infinity.",
      "Therefore, a capacitor offers infinite opposition and completely blocks DC."
    ],
    "hinglishMentorNote": "DC circuit me frequency 0 hoti hai, isliye capacitor DC ko block kar deta hai (XC = inf).",
    "shortcutTrick": "DC frequency f = 0 => XC = infinite."
  },
  {
    "id": "neet-s2-phy-36",
    "subject": "Physics",
    "section": "B",
    "yearTag": "NEET 2023",
    "chapterName": "Magnetic Dipole Moment",
    "prompt": "A circular coil of radius 5 cm having 200 turns carries a current of 2 A. Its magnetic dipole moment is:",
    "options": [
      "3.14 A m^2",
      "1.57 A m^2",
      "6.28 A m^2",
      "0.78 A m^2"
    ],
    "correctAnswer": "1",
    "solutionSteps": [
      "M = N * I * A = 200 * 2 * (pi * (0.05)^2) = 400 * 3.1416 * 0.0025 = 3.14 A m^2."
    ],
    "hinglishMentorNote": "M = N I A.",
    "shortcutTrick": "M = 400 * 0.0025 * pi = pi = 3.14 A m^2."
  },
  {
    "id": "neet-s2-phy-37",
    "subject": "Physics",
    "section": "B",
    "yearTag": "NEET 2023",
    "chapterName": "Faraday Law of Induction",
    "prompt": "The magnetic flux linked with a coil is given by Phi = (5 t^3 - 100 t + 300) Wb. The induced emf at t = 2 s is:",
    "options": [
      "40 V",
      "-40 V",
      "20 V",
      "60 V"
    ],
    "correctAnswer": "1",
    "solutionSteps": [
      "e = - dPhi/dt = - [15 t^2 - 100]. At t = 2 s: e = - [15(4) - 100] = - [60 - 100] = +40 V."
    ],
    "hinglishMentorNote": "e = - dPhi/dt me t = 2 put karna tha.",
    "shortcutTrick": "e = -(15(4) - 100) = 40 V."
  },
  {
    "id": "neet-s2-phy-38",
    "subject": "Physics",
    "section": "B",
    "yearTag": "NEET 2023",
    "chapterName": "Prism Dispersion",
    "prompt": "Which color of visible light undergoes MAXIMUM deviation when passing through a triangular glass prism?",
    "options": [
      "Violet",
      "Red",
      "Yellow",
      "Green"
    ],
    "correctAnswer": "1",
    "solutionSteps": [
      "Cauchy formula: refractive index n is highest for shortest wavelength (Violet). Deviation delta = (n - 1) A is maximum for Violet."
    ],
    "hinglishMentorNote": "Violet light sabse zyada bend hoti hai (maximum deviation) aur Red sabse kam.",
    "shortcutTrick": "Max deviation = Violet; Min = Red."
  },
  {
    "id": "neet-s2-phy-39",
    "subject": "Physics",
    "section": "B",
    "yearTag": "NEET 2023",
    "chapterName": "Resolving Power of Microscope",
    "prompt": "The resolving power of an optical microscope can be increased by:",
    "options": [
      "Using light of shorter wavelength and higher numerical aperture",
      "Increasing wavelength",
      "Decreasing refractive index of oil",
      "Decreasing lens diameter"
    ],
    "correctAnswer": "1",
    "solutionSteps": [
      "Resolving power = 2 n sin(theta) / lambda. Shorter wavelength lambda and higher n increase resolving power."
    ],
    "hinglishMentorNote": "Resolving power inversely proportional to wavelength hoti hai.",
    "shortcutTrick": "Shorter lambda => higher resolving power."
  },
  {
    "id": "neet-s2-phy-40",
    "subject": "Physics",
    "section": "B",
    "yearTag": "NEET 2023",
    "chapterName": "Photoelectric Work Function",
    "prompt": "The work function of Caesium is 2.14 eV. The threshold frequency for Caesium is approximately: (h = 6.63 * 10^-34 J s, 1 eV = 1.6 * 10^-19 J):",
    "options": [
      "5.16 * 10^14 Hz",
      "2.58 * 10^14 Hz",
      "1.03 * 10^15 Hz",
      "8.25 * 10^14 Hz"
    ],
    "correctAnswer": "1",
    "solutionSteps": [
      "f0 = W / h = (2.14 * 1.6 * 10^-19) / (6.63 * 10^-34) = 5.16 * 10^14 Hz."
    ],
    "hinglishMentorNote": "eV ko Joules me convert karke h se divide karna tha.",
    "shortcutTrick": "f0 = 2.14 * 1.6 / 6.63 * 10^15 ~ 5.16 * 10^14 Hz."
  },
  {
    "id": "neet-s2-phy-41",
    "subject": "Physics",
    "section": "B",
    "yearTag": "NEET 2023",
    "chapterName": "Bohr Angular Momentum",
    "prompt": "According to Bohr quantization postulate, the orbital angular momentum of an electron in the 3rd stationary orbit of hydrogen is:",
    "options": [
      "3 h / (2 pi)",
      "h / (2 pi)",
      "3 h / pi",
      "9 h / (2 pi)"
    ],
    "correctAnswer": "1",
    "solutionSteps": [
      "L = n h / (2 pi). For n = 3: L = 3 h / (2 pi)."
    ],
    "hinglishMentorNote": "Bohr postulate: L = n h / 2pi.",
    "shortcutTrick": "n = 3 => 3h / (2 pi)."
  },
  {
    "id": "neet-s2-phy-42",
    "subject": "Physics",
    "section": "B",
    "yearTag": "NEET 2023",
    "chapterName": "Half-Life of Radioisotope",
    "prompt": "A radioactive isotope has a half-life of 10 days. What fraction of the original sample remains undecayed after 30 days?",
    "options": [
      "1 / 8",
      "1 / 4",
      "1 / 16",
      "1 / 32"
    ],
    "correctAnswer": "1",
    "solutionSteps": [
      "Number of half-lives n = 30 / 10 = 3.",
      "Fraction remaining N / N0 = (1/2)^3 = 1 / 8."
    ],
    "hinglishMentorNote": "3 half-lives ke baad 1/2 * 1/2 * 1/2 = 1/8 bachta hai.",
    "shortcutTrick": "(1/2)^3 = 1/8."
  },
  {
    "id": "neet-s2-phy-43",
    "subject": "Physics",
    "section": "B",
    "yearTag": "NEET 2023",
    "chapterName": "P-N Diode in Forward Bias",
    "prompt": "When a p-n junction diode is forward biased, the barrier potential and width of depletion layer:",
    "options": [
      "Both decrease",
      "Both increase",
      "Barrier decreases, width increases",
      "Both remain constant"
    ],
    "correctAnswer": "1",
    "solutionSteps": [
      "Forward bias opposes built-in potential, reducing barrier height and narrowing the depletion region."
    ],
    "hinglishMentorNote": "Forward bias me depletion layer patli ho jaati hai.",
    "shortcutTrick": "Forward bias => depletion layer decreases."
  },
  {
    "id": "neet-s2-phy-44",
    "subject": "Physics",
    "section": "B",
    "yearTag": "NEET 2023",
    "chapterName": "Logic Gate Truth Table",
    "prompt": "Which logic gate gives output Y = 0 only when both inputs are A = 1 and B = 1?",
    "options": [
      "NAND gate",
      "AND gate",
      "NOR gate",
      "XOR gate"
    ],
    "correctAnswer": "1",
    "solutionSteps": [
      "A NAND gate produces output 0 only when both inputs are 1; otherwise output is 1."
    ],
    "hinglishMentorNote": "NAND truth table: 1,1 par 0 deta hai.",
    "shortcutTrick": "NAND gives 0 only when A=1, B=1."
  },
  {
    "id": "neet-s2-phy-45",
    "subject": "Physics",
    "section": "B",
    "yearTag": "NEET 2023",
    "chapterName": "Torque on Loop in Field",
    "prompt": "The torque experienced by a current loop of magnetic moment M in uniform magnetic field B is maximum when the angle between M and B is:",
    "options": [
      "90 deg",
      "0 deg",
      "180 deg",
      "45 deg"
    ],
    "correctAnswer": "1",
    "solutionSteps": [
      "tau = M x B = M B sin(theta). Maximum when sin(theta) = 1 => theta = 90 deg."
    ],
    "hinglishMentorNote": "Torque maximum tab hota hai jab magnetic moment aur field perpendicular (90 deg) hon.",
    "shortcutTrick": "Max torque at theta = 90 deg."
  },
  {
    "id": "neet-s2-phy-46",
    "subject": "Physics",
    "section": "B",
    "yearTag": "NEET 2023",
    "chapterName": "Self Inductance of Solenoid",
    "prompt": "The self-inductance of a long solenoid of cross-sectional area A and length l with N turns is:",
    "options": [
      "u0 N^2 A / l",
      "u0 N A / l",
      "u0 N^2 A * l",
      "u0 N A * l"
    ],
    "correctAnswer": "1",
    "solutionSteps": [
      "L = u0 n^2 A l = u0 (N / l)^2 A l = u0 N^2 A / l."
    ],
    "hinglishMentorNote": "Self-inductance N^2 ke proportional hoti hai.",
    "shortcutTrick": "L = u0 N^2 A / l."
  },
  {
    "id": "neet-s2-phy-47",
    "subject": "Physics",
    "section": "B",
    "yearTag": "NEET 2023",
    "chapterName": "Speed of EM Wave in Dielectric",
    "prompt": "The speed of light in a non-magnetic dielectric medium of dielectric constant K = 4 is:",
    "options": [
      "1.5 * 10^8 m/s",
      "3.0 * 10^8 m/s",
      "0.75 * 10^8 m/s",
      "2.0 * 10^8 m/s"
    ],
    "correctAnswer": "1",
    "solutionSteps": [
      "Refractive index n = sqrt(K) = sqrt(4) = 2.",
      "Speed v = c / n = (3 * 10^8) / 2 = 1.5 * 10^8 m/s."
    ],
    "hinglishMentorNote": "n = sqrt(K) = 2. Speed = c / 2.",
    "shortcutTrick": "v = c / sqrt(K) = 3e8 / 2 = 1.5e8 m/s."
  },
  {
    "id": "neet-s2-phy-48",
    "subject": "Physics",
    "section": "B",
    "yearTag": "NEET 2023",
    "chapterName": "Power in Series LCR",
    "prompt": "In an AC circuit with impedance Z and resistance R, the power factor is given by:",
    "options": [
      "R / Z",
      "Z / R",
      "omega L / R",
      "R / (omega C)"
    ],
    "correctAnswer": "1",
    "solutionSteps": [
      "From impedance triangle, cos(phi) = Base / Hypotenuse = R / Z."
    ],
    "hinglishMentorNote": "Power factor cos(phi) = R / Z.",
    "shortcutTrick": "Power factor = R / Z."
  },
  {
    "id": "neet-s2-phy-49",
    "subject": "Physics",
    "section": "B",
    "yearTag": "NEET 2023",
    "chapterName": "Photoelectric Stopping Potential",
    "prompt": "The stopping potential in a photoelectric experiment depends upon:",
    "options": [
      "Frequency of incident light and work function of emitter",
      "Intensity of incident light only",
      "Distance of source only",
      "Area of photosensitive plate"
    ],
    "correctAnswer": "1",
    "solutionSteps": [
      "e V0 = h f - W. V0 depends solely on frequency f and work function W, independent of intensity."
    ],
    "hinglishMentorNote": "Stopping potential frequency par depend karta hai, intensity par nahi.",
    "shortcutTrick": "Stopping potential depends on frequency & work function."
  },
  {
    "id": "neet-s2-phy-50",
    "subject": "Physics",
    "section": "B",
    "yearTag": "NEET 2023",
    "chapterName": "Nuclear Force Properties",
    "prompt": "Which of the following is a fundamental property of nuclear forces?",
    "options": [
      "Short-range, strongest force in nature, and charge-independent",
      "Long-range and inverse square law obeying",
      "Strongly dependent on electric charge",
      "Weakest force in nature"
    ],
    "correctAnswer": "1",
    "solutionSteps": [
      "Nuclear forces act over short distances (~1-2 fm), are attractive, charge-independent, and represent the strongest fundamental interaction."
    ],
    "hinglishMentorNote": "Nuclear force short range aur charge-independent hoti hai.",
    "shortcutTrick": "Nuclear force: Short-range & Charge-independent."
  },
  {
    "id": "neet-s2-che-51",
    "subject": "Chemistry",
    "section": "A",
    "yearTag": "NEET 2022",
    "chapterName": "Some Basic Concepts - Limiting Reagent",
    "prompt": "In the reaction 2 H2(g) + O2(g) -> 2 H2O(g), if 4 g of H2 is reacted with 64 g of O2, the maximum mass of H2O formed is:",
    "options": [
      "36 g",
      "18 g",
      "72 g",
      "68 g"
    ],
    "correctAnswer": "1",
    "solutionSteps": [
      "Moles of H2 = 4 g / 2 g/mol = 2 mol. Moles of O2 = 64 g / 32 g/mol = 2 mol.",
      "Stoichiometry requires 2 mol H2 for 1 mol O2. Here H2 is limiting reagent (consumes all 2 mol H2).",
      "Moles of H2O formed = 2 mol. Mass = 2 mol * 18 g/mol = 36 g."
    ],
    "hinglishMentorNote": "Limiting reagent pehle dhoondo: 2 mol H2 sirf 1 mol O2 use karega aur 2 mol H2O banayega.",
    "shortcutTrick": "4 g H2 completely forms 36 g H2O."
  },
  {
    "id": "neet-s2-che-52",
    "subject": "Chemistry",
    "section": "A",
    "yearTag": "NEET 2024",
    "chapterName": "Atomic Structure - de Broglie",
    "prompt": "The de Broglie wavelength of an electron accelerated from rest through a potential difference of V volts is given by:",
    "options": [
      "1.227 / sqrt(V) nm (12.27 / sqrt(V) A)",
      "12.27 * sqrt(V) nm",
      "0.1227 / V nm",
      "sqrt(V) / 1.227 nm"
    ],
    "correctAnswer": "1",
    "solutionSteps": [
      "lambda = h / sqrt(2 m e V) = 1.227 / sqrt(V) nm = 12.27 / sqrt(V) Angstrom."
    ],
    "hinglishMentorNote": "Electron ke liye standard formula lambda = 12.27 / sqrt(V) Angstrom hota hai.",
    "shortcutTrick": "lambda = 1.227 / sqrt(V) nm."
  },
  {
    "id": "neet-s2-che-53",
    "subject": "Chemistry",
    "section": "A",
    "yearTag": "NEET 2021",
    "chapterName": "Atomic Structure - Uncertainty",
    "prompt": "According to Heisenberg uncertainty principle, the product of uncertainties in position and momentum is:",
    "options": [
      "delta x * delta p >= h / (4 pi)",
      "delta x * delta p >= h / (2 pi)",
      "delta x * delta p = h",
      "delta x * delta p <= h / (4 pi)"
    ],
    "correctAnswer": "1",
    "solutionSteps": [
      "Heisenberg uncertainty principle formulation: delta x * delta p >= h / (4 pi) = h_bar / 2."
    ],
    "hinglishMentorNote": "Standard inequality: >= h / (4 pi).",
    "shortcutTrick": "delta x * delta p >= h / (4 pi)."
  },
  {
    "id": "neet-s2-che-54",
    "subject": "Chemistry",
    "section": "A",
    "yearTag": "NEET 2023",
    "chapterName": "Periodic Properties - IE Anomaly",
    "prompt": "The first ionization enthalpy of Nitrogen (N) is greater than that of Oxygen (O) because:",
    "options": [
      "Nitrogen possesses a stable half-filled 2p^3 electronic configuration",
      "Oxygen has larger nuclear charge",
      "Nitrogen has smaller atomic radius",
      "Oxygen has extra electron shielding"
    ],
    "correctAnswer": "1",
    "solutionSteps": [
      "Nitrogen configuration is 1s^2 2s^2 2p^3 (half-filled p-subshell, high exchange energy).",
      "Removing an electron from half-filled 2p^3 requires extra energy compared to removing paired electron from 2p^4 in oxygen."
    ],
    "hinglishMentorNote": "Half-filled subshell (2p^3) exceptionally stable hoti hai, isliye N ki IE1 O se zyada hoti hai.",
    "shortcutTrick": "Half-filled 2p^3 stability => IE(N) > IE(O)."
  },
  {
    "id": "neet-s2-che-55",
    "subject": "Chemistry",
    "section": "A",
    "yearTag": "NEET 2022",
    "chapterName": "Periodic Trends - Electron Gain Enthalpy",
    "prompt": "Chlorine (Cl) has a more negative electron gain enthalpy than Fluorine (F) because:",
    "options": [
      "Fluorine has a compact 2p orbital leading to high interelectronic repulsions",
      "Chlorine has higher electronegativity",
      "Fluorine has higher metallic character",
      "Chlorine lacks vacant d-orbitals"
    ],
    "correctAnswer": "1",
    "solutionSteps": [
      "Fluorine has very small 2p orbital size. Incoming electron experiences strong electron-electron repulsion.",
      "Chlorine has larger 3p orbital, easily accommodating extra electron, releasing more energy."
    ],
    "hinglishMentorNote": "NCERT classic anomaly: Cl has higher electron gain enthalpy than F due to small size of F.",
    "shortcutTrick": "Compact 2p in F => high repulsion => Cl has more negative delta_eg H."
  },
  {
    "id": "neet-s2-che-56",
    "subject": "Chemistry",
    "section": "A",
    "yearTag": "NEET 2024",
    "chapterName": "Chemical Bonding - Dipole Moment",
    "prompt": "Although both NH3 and NF3 have pyramidal geometry, the dipole moment of NH3 (1.47 D) is significantly higher than that of NF3 (0.24 D) because:",
    "options": [
      "In NH3, orbital dipole of lone pair reinforces N-H bond dipoles, while in NF3 it opposes N-F bond dipoles",
      "Fluorine is less electronegative than Hydrogen",
      "NF3 is planar",
      "NH3 has no lone pair"
    ],
    "correctAnswer": "1",
    "solutionSteps": [
      "In NH3, N is more electronegative than H; bond dipoles point towards N (in same direction as lone pair dipole).",
      "In NF3, F is more electronegative than N; bond dipoles point away from N towards F, opposing lone pair dipole."
    ],
    "hinglishMentorNote": "NH3 me bond dipoles aur lone pair add hote hain; NF3 me cancel hote hain.",
    "shortcutTrick": "NH3 dipoles reinforce lone pair; NF3 dipoles oppose lone pair."
  },
  {
    "id": "neet-s2-che-57",
    "subject": "Chemistry",
    "section": "A",
    "yearTag": "NEET 2021",
    "chapterName": "Chemical Bonding - XeF4 Geometry",
    "prompt": "The hybridization of Xenon and molecular shape of XeF4 are respectively:",
    "options": [
      "sp3d2, Square planar",
      "sp3d, Trigonal bipyramidal",
      "sp3d2, Octahedral",
      "sp3, Tetrahedral"
    ],
    "correctAnswer": "1",
    "solutionSteps": [
      "Xenon has 8 valence electrons. In XeF4, it forms 4 single bonds with F and retains 2 lone pairs.",
      "Steric number = 4 bond pairs + 2 lone pairs = 6 => sp3d2 hybridization.",
      "Lone pairs occupy trans axial positions to minimize repulsions, producing square planar shape."
    ],
    "hinglishMentorNote": "XeF4 me 4 bond pairs + 2 lone pairs = sp3d2, Square Planar.",
    "shortcutTrick": "XeF4 = sp3d2, Square Planar."
  },
  {
    "id": "neet-s2-che-58",
    "subject": "Chemistry",
    "section": "A",
    "yearTag": "NEET 2020",
    "chapterName": "Chemical Bonding - PCl5 Bonds",
    "prompt": "In gaseous PCl5 molecule, the two axial P-Cl bonds are longer and weaker than the three equatorial P-Cl bonds because:",
    "options": [
      "Axial bond pairs suffer greater electrostatic repulsion from equatorial bond pairs",
      "Axial bonds are formed by pure s-orbitals",
      "Equatorial bonds are ionic",
      "Axial bonds have no hybridization"
    ],
    "correctAnswer": "1",
    "solutionSteps": [
      "In trigonal bipyramidal geometry (sp3d), axial bonds experience three 90 deg repulsions from equatorial pairs, while equatorial bonds experience only two 90 deg repulsions.",
      "Hence axial bonds are longer and weaker."
    ],
    "hinglishMentorNote": "PCl5 me axial bonds lambe aur kamzor hote hain repulsions ki wajah se.",
    "shortcutTrick": "Axial bonds in PCl5 are longer due to higher 90 deg repulsions."
  },
  {
    "id": "neet-s2-che-59",
    "subject": "Chemistry",
    "section": "A",
    "yearTag": "NEET 2023",
    "chapterName": "MOT - Bond Order & Magnetism",
    "prompt": "Which of the following oxygen species is PARAMAGNETIC and has a bond order of 2.5?",
    "options": [
      "O2^+",
      "O2",
      "O2^-",
      "O2^2-"
    ],
    "correctAnswer": "1",
    "solutionSteps": [
      "O2 has 16 e-. O2^+ has 15 e-.",
      "MO config: sigma 1s^2 sigma*1s^2 sigma 2s^2 sigma*2s^2 sigma 2pz^2 pi 2px^2 pi 2py^2 pi*2px^1.",
      "Bond order = (10 - 5) / 2 = 5 / 2 = 2.5.",
      "Presence of 1 unpaired electron in pi*2px makes O2^+ paramagnetic."
    ],
    "hinglishMentorNote": "O2^+ me 15 electrons hote hain, bond order 2.5 aur 1 unpaired electron (paramagnetic).",
    "shortcutTrick": "15 electrons => Bond Order = 2.5 & Paramagnetic."
  },
  {
    "id": "neet-s2-che-60",
    "subject": "Chemistry",
    "section": "A",
    "yearTag": "NEET 2022",
    "chapterName": "Thermodynamics - Standard State Enthalpy",
    "prompt": "By convention, the standard enthalpy of formation (delta f H_deg) is taken as zero for which of the following substances?",
    "options": [
      "C(graphite) and O2(g)",
      "C(diamond) and O3(g)",
      "CO2(g)",
      "H2O(l)"
    ],
    "correctAnswer": "1",
    "solutionSteps": [
      "Standard enthalpy of formation of an element in its most stable thermodynamic reference state at 298 K and 1 bar is zero.",
      "C(graphite) and O2(g) are standard reference states."
    ],
    "hinglishMentorNote": "Graphite standard state hai (delta f H = 0), Diamond ka zero nahi hota.",
    "shortcutTrick": "Carbon standard state = Graphite."
  },
  {
    "id": "neet-s2-che-61",
    "subject": "Chemistry",
    "section": "A",
    "yearTag": "NEET 2021",
    "chapterName": "Thermodynamics - Hess Law",
    "prompt": "Hess Law of constant heat summation is a direct consequence of the:",
    "options": [
      "First Law of Thermodynamics (Conservation of Energy)",
      "Second Law of Thermodynamics",
      "Third Law of Thermodynamics",
      "Zeroth Law"
    ],
    "correctAnswer": "1",
    "solutionSteps": [
      "Enthalpy is a state function; delta H depends only on initial and final states, which reflects the principle of conservation of energy (First Law)."
    ],
    "hinglishMentorNote": "Hess law First Law of Thermodynamics (Conservation of Energy) par based hai.",
    "shortcutTrick": "Hess law = Conservation of Energy (1st Law)."
  },
  {
    "id": "neet-s2-che-62",
    "subject": "Chemistry",
    "section": "A",
    "yearTag": "NEET 2024",
    "chapterName": "Chemical Equilibrium - Inert Gas Addition",
    "prompt": "For the equilibrium reaction PCl5(g) <=> PCl3(g) + Cl2(g), addition of an inert gas at CONSTANT VOLUME causes:",
    "options": [
      "No shift in equilibrium position",
      "Shift in forward direction",
      "Shift in backward direction",
      "Precipitation of PCl5"
    ],
    "correctAnswer": "1",
    "solutionSteps": [
      "At constant volume, addition of inert gas increases total pressure, but partial pressures and molar concentrations of reacting species remain completely unchanged.",
      "Hence equilibrium is unaffected."
    ],
    "hinglishMentorNote": "Constant volume par inert gas daalne se equilibrium par KOI asar nahi padta!",
    "shortcutTrick": "Inert gas at constant V => NO EFFECT."
  },
  {
    "id": "neet-s2-che-63",
    "subject": "Chemistry",
    "section": "A",
    "yearTag": "NEET 2020",
    "chapterName": "Ionic Equilibrium - Bronsted Acid Base",
    "prompt": "The conjugate base of HSO4^- and the conjugate acid of NH3 are respectively:",
    "options": [
      "SO4^2- and NH4^+",
      "H2SO4 and NH2^-",
      "SO4^2- and NH2^-",
      "H2SO4 and NH4^+"
    ],
    "correctAnswer": "1",
    "solutionSteps": [
      "Conjugate base is formed by removing H+: HSO4^- - H+ -> SO4^2-.",
      "Conjugate acid is formed by adding H+: NH3 + H+ -> NH4^+."
    ],
    "hinglishMentorNote": "Conjugate base matlab 1 H+ nikaal do; Conjugate acid matlab 1 H+ jod do.",
    "shortcutTrick": "Base: HSO4^- -> SO4^2-; Acid: NH3 -> NH4^+."
  },
  {
    "id": "neet-s2-che-64",
    "subject": "Chemistry",
    "section": "A",
    "yearTag": "NEET 2023",
    "chapterName": "Solutions - Depression in Freezing Point",
    "prompt": "Ethylene glycol (molar mass = 62 g/mol) is added to car radiators as an antifreeze. If 124 g of ethylene glycol is dissolved in 1000 g of water, the freezing point of solution is (Kf for water = 1.86 K kg/mol):",
    "options": [
      "-3.72 deg C",
      "-1.86 deg C",
      "-7.44 deg C",
      "-0.93 deg C"
    ],
    "correctAnswer": "1",
    "solutionSteps": [
      "Moles of solute = 124 / 62 = 2 mol. Molality m = 2 mol / 1 kg = 2 m.",
      "delta Tf = i * Kf * m = 1 * 1.86 * 2 = 3.72 K.",
      "Freezing point = 0 deg C - 3.72 deg C = -3.72 deg C."
    ],
    "hinglishMentorNote": "delta Tf depression hota hai, freezing point 0 - delta Tf = -3.72 deg C banega.",
    "shortcutTrick": "m = 2 => delta Tf = 2 * 1.86 = 3.72 => Tf = -3.72 deg C."
  },
  {
    "id": "neet-s2-che-65",
    "subject": "Chemistry",
    "section": "A",
    "yearTag": "NEET 2021",
    "chapterName": "Solutions - Osmotic Pressure",
    "prompt": "Osmotic pressure measurement is preferred over other colligative properties for determining molar masses of proteins and polymers because:",
    "options": [
      "It can be measured at room temperature and produces sizable measurable values for dilute solutions",
      "Proteins undergo hydrolysis at room temperature",
      "Other methods give zero values",
      "Proteins evaporate easily"
    ],
    "correctAnswer": "1",
    "solutionSteps": [
      "Proteins are unstable at high boiling temperatures, and polymers have very low molality yielding tiny delta Tb or delta Tf.",
      "Osmotic pressure uses molarity at room temperature with large measurable hydrostatic heights."
    ],
    "hinglishMentorNote": "Biomolecules aur polymers ke liye Osmotic pressure best technique hai.",
    "shortcutTrick": "Proteins molar mass = Osmotic pressure (measured at room temp)."
  },
  {
    "id": "neet-s2-che-66",
    "subject": "Chemistry",
    "section": "A",
    "yearTag": "NEET 2022",
    "chapterName": "Electrochemistry - Kohlrausch Law",
    "prompt": "According to Kohlrausch law, the limiting molar conductivity of an electrolyte is equal to:",
    "options": [
      "Sum of individual limiting ionic conductivities of its constituent cations and anions",
      "Difference between ionic conductivities",
      "Product of conductivities",
      "Ratio of conductivities"
    ],
    "correctAnswer": "1",
    "solutionSteps": [
      "Kohlrausch law states that at infinite dilution, each ion migrates independently, so limiting molar conductivity Lambda_deg_m = nu_+ lambda_deg_+ + nu_- lambda_deg_-."
    ],
    "hinglishMentorNote": "Infinite dilution par har ion independent conduct karta hai.",
    "shortcutTrick": "Kohlrausch law = Sum of individual ionic conductivities."
  },
  {
    "id": "neet-s2-che-67",
    "subject": "Chemistry",
    "section": "A",
    "yearTag": "NEET 2024",
    "chapterName": "Electrochemistry - Salt Bridge",
    "prompt": "The primary function of a salt bridge containing agar-agar gel and KCl in a galvanic cell is to:",
    "options": [
      "Maintain electrical neutrality in both half-cells and complete the circuit",
      "Increase the cell voltage by 1 V",
      "Prevent current flow",
      "Supply electrons to anode"
    ],
    "correctAnswer": "1",
    "solutionSteps": [
      "Salt bridge permits migration of ions (K+ and Cl-) to neutralize excess charges in half-cells, maintaining electrical neutrality without allowing bulk solution mixing."
    ],
    "hinglishMentorNote": "Salt bridge electrical neutrality maintain karta hai aur internal circuit complete karta hai.",
    "shortcutTrick": "Salt bridge = Maintains electrical neutrality."
  },
  {
    "id": "neet-s2-che-68",
    "subject": "Chemistry",
    "section": "A",
    "yearTag": "NEET 2021",
    "chapterName": "Chemical Kinetics - Pseudo First Order",
    "prompt": "The acid-catalyzed hydrolysis of ethyl acetate: CH3COOC2H5 + H2O -(H+)-> CH3COOH + C2H5OH is an example of a:",
    "options": [
      "Pseudo first order reaction",
      "Second order reaction",
      "Zero order reaction",
      "Third order reaction"
    ],
    "correctAnswer": "1",
    "solutionSteps": [
      "Water is present in large excess, so its concentration remains practically constant throughout.",
      "Rate = k [Ester][H2O] = k' [Ester], exhibiting pseudo first order kinetics."
    ],
    "hinglishMentorNote": "Hydrolysis of ester me water excess me hota hai, isliye pseudo first order kahlata hai.",
    "shortcutTrick": "Ester hydrolysis with excess H2O = Pseudo first order."
  },
  {
    "id": "neet-s2-che-69",
    "subject": "Chemistry",
    "section": "A",
    "yearTag": "NEET 2023",
    "chapterName": "Chemical Kinetics - Arrhenius Plot",
    "prompt": "According to Arrhenius equation k = A * exp(-Ea / RT), the plot of ln(k) against 1/T yields a straight line with slope equal to:",
    "options": [
      "- Ea / R",
      "+ Ea / R",
      "- Ea / (2.303 R)",
      "+ A / R"
    ],
    "correctAnswer": "1",
    "solutionSteps": [
      "Taking natural log: ln(k) = ln(A) - (Ea / R) * (1 / T).",
      "Comparing with y = mx + c (where y = ln k, x = 1/T), the slope m = - Ea / R."
    ],
    "hinglishMentorNote": "Agar log10(k) vs 1/T hota toh slope -Ea/(2.303 R) hota; ln(k) me direct -Ea/R hota hai.",
    "shortcutTrick": "Slope of ln(k) vs 1/T = - Ea / R."
  },
  {
    "id": "neet-s2-che-70",
    "subject": "Chemistry",
    "section": "A",
    "yearTag": "NEET 2022",
    "chapterName": "d-Block - KMnO4 Color",
    "prompt": "The intense purple/violet color of potassium permanganate (KMnO4) is attributed to:",
    "options": [
      "Charge transfer from oxygen ligands to manganese (LMCT)",
      "d-d electronic transition",
      "f-d electronic transition",
      "Polarization of potassium ion"
    ],
    "correctAnswer": "1",
    "solutionSteps": [
      "In MnO4^-, Manganese has +7 oxidation state with [Ar] 3d^0 (no d-electrons for d-d transition).",
      "Its vivid color arises from Ligand to Metal Charge Transfer (LMCT) where electrons jump from oxygen 2p to vacant manganese 3d orbitals."
    ],
    "hinglishMentorNote": "KMnO4 me d-d transition nahi hota (Mn+7 has 3d0)! Color LMCT (charge transfer) se aata hai.",
    "shortcutTrick": "KMnO4 purple color = LMCT (Charge Transfer)."
  },
  {
    "id": "neet-s2-che-71",
    "subject": "Chemistry",
    "section": "A",
    "yearTag": "NEET 2020",
    "chapterName": "Coordination - Chelating Ligand",
    "prompt": "Which of the following is a hexadentate chelating ligand widely used to treat lead poisoning?",
    "options": [
      "EDTA^4- (Ethylenediaminetetraacetate)",
      "Oxalate ion (ox^2-)",
      "Ethylenediamine (en)",
      "Dimethylglyoxime (DMG)"
    ],
    "correctAnswer": "1",
    "solutionSteps": [
      "EDTA^4- possesses 2 nitrogen and 4 oxygen donor atoms (hexadentate), forming stable octahedral chelate rings with heavy metal ions like Pb^2+."
    ],
    "hinglishMentorNote": "EDTA^4- hexadentate ligand hai jo lead poisoning treat karne me use hota hai.",
    "shortcutTrick": "Hexadentate ligand = EDTA^4-."
  },
  {
    "id": "neet-s2-che-72",
    "subject": "Chemistry",
    "section": "A",
    "yearTag": "NEET 2024",
    "chapterName": "Coordination - Cisplatin",
    "prompt": "The square planar complex cis-[Pt(NH3)2Cl2], known as cisplatin, is clinically used as an effective:",
    "options": [
      "Anticancer drug for chemotherapy",
      "Antibiotic",
      "Analgesic",
      "Antimalarial drug"
    ],
    "correctAnswer": "1",
    "solutionSteps": [
      "cis-[Pt(NH3)2Cl2] binds to DNA bases in cancer cells, inhibiting DNA replication and triggering apoptosis, functioning as a major chemotherapeutic agent."
    ],
    "hinglishMentorNote": "cis-platin anticancer drug hota hai; trans-platin inactive hota hai.",
    "shortcutTrick": "cis-[Pt(NH3)2Cl2] = Anticancer drug."
  },
  {
    "id": "neet-s2-che-73",
    "subject": "Chemistry",
    "section": "A",
    "yearTag": "NEET 2021",
    "chapterName": "Coordination - Magnetic Moment",
    "prompt": "The spin-only magnetic moment of [Fe(H2O)6]^2+ (where Fe has 4 unpaired electrons) is approximately:",
    "options": [
      "4.90 BM",
      "2.83 BM",
      "5.92 BM",
      "1.73 BM"
    ],
    "correctAnswer": "1",
    "solutionSteps": [
      "H2O is a weak field ligand; Fe^2+ (3d^6) has t2g^4 eg^2 configuration with n = 4 unpaired electrons.",
      "mu = sqrt(n(n + 2)) = sqrt(4 * 6) = sqrt(24) ~ 4.90 Bohr Magnetons (BM)."
    ],
    "hinglishMentorNote": "Spin-only formula: mu = sqrt(n(n+2)). 4 unpaired electrons = sqrt(24) = 4.9 BM.",
    "shortcutTrick": "n = 4 => sqrt(24) ~ 4.90 BM."
  },
  {
    "id": "neet-s2-che-74",
    "subject": "Chemistry",
    "section": "A",
    "yearTag": "NEET 2023",
    "chapterName": "GOC - Carbon Electronegativity",
    "prompt": "The correct decreasing order of electronegativity of hybrid carbon orbitals is:",
    "options": [
      "sp > sp2 > sp3",
      "sp3 > sp2 > sp",
      "sp2 > sp > sp3",
      "sp3 > sp > sp2"
    ],
    "correctAnswer": "1",
    "solutionSteps": [
      "Electronegativity increases directly with percentage s-character because s-electrons are closer to the nucleus.",
      "sp (50% s) > sp2 (33.3% s) > sp3 (25% s)."
    ],
    "hinglishMentorNote": "Jitna zyada s-character, utna zyada electronegative carbon: sp > sp2 > sp3.",
    "shortcutTrick": "% s-character: sp (50%) > sp2 (33%) > sp3 (25%)."
  },
  {
    "id": "neet-s2-che-75",
    "subject": "Chemistry",
    "section": "A",
    "yearTag": "NEET 2020",
    "chapterName": "Hydrocarbons - Wurtz Reaction",
    "prompt": "Which of the following alkanes CANNOT be prepared in good yield by the Wurtz reaction?",
    "options": [
      "Methane (CH4)",
      "Ethane",
      "Butane",
      "Hexane"
    ],
    "correctAnswer": "1",
    "solutionSteps": [
      "Wurtz reaction couples two alkyl halides: 2 R-X + 2 Na -> R-R + 2 NaX.",
      "The resulting alkane must contain at least 2 carbon atoms (symmetrical even carbons). Methane (1 carbon) cannot be formed."
    ],
    "hinglishMentorNote": "Wurtz reaction se Methane (CH4) kabhi nahi ban sakta.",
    "shortcutTrick": "Wurtz reaction cannot make Methane."
  },
  {
    "id": "neet-s2-che-76",
    "subject": "Chemistry",
    "section": "A",
    "yearTag": "NEET 2022",
    "chapterName": "Hydrocarbons - Peroxide Effect",
    "prompt": "Anti-Markovnikov addition of hydrogen halide in presence of organic peroxides (Kharasch effect) is observed ONLY with:",
    "options": [
      "HBr",
      "HCl",
      "HF",
      "HI"
    ],
    "correctAnswer": "1",
    "solutionSteps": [
      "For HCl, H-Cl bond is too strong (homolytic fission endothermic).",
      "For HI, I-I bond formation is favored over addition to alkene.",
      "Both propagation steps in free radical addition are exothermic ONLY for HBr."
    ],
    "hinglishMentorNote": "Peroxide effect sirf aur sirf HBr deta hai! HCl aur HI nahi dete.",
    "shortcutTrick": "Peroxide effect = ONLY HBr."
  },
  {
    "id": "neet-s2-che-77",
    "subject": "Chemistry",
    "section": "A",
    "yearTag": "NEET 2024",
    "chapterName": "Haloalkanes - SN1 Reactivity",
    "prompt": "The reactivity of alkyl halides towards SN1 nucleophilic substitution reaction follows the order:",
    "options": [
      "3 deg > 2 deg > 1 deg > CH3X",
      "CH3X > 1 deg > 2 deg > 3 deg",
      "1 deg > 2 deg > 3 deg",
      "2 deg > 3 deg > 1 deg"
    ],
    "correctAnswer": "1",
    "solutionSteps": [
      "SN1 proceeds through a carbocation intermediate in the rate-determining step.",
      "Carbocation stability order is 3 deg > 2 deg > 1 deg > CH3^+, which determines SN1 reactivity."
    ],
    "hinglishMentorNote": "SN1 carbocation stability par chalta hai: Tertiary (3 deg) sabse fast.",
    "shortcutTrick": "SN1 reactivity: 3 deg > 2 deg > 1 deg."
  },
  {
    "id": "neet-s2-che-78",
    "subject": "Chemistry",
    "section": "A",
    "yearTag": "NEET 2021",
    "chapterName": "Alcohols - Kolbe Reaction",
    "prompt": "Reaction of sodium phenoxide with carbon dioxide (CO2) at 400 K and 4-7 atm pressure followed by acidification yields:",
    "options": [
      "Salicylic acid (2-hydroxybenzoic acid)",
      "Salicylaldehyde",
      "Benzoic acid",
      "Picric acid"
    ],
    "correctAnswer": "1",
    "solutionSteps": [
      "This is Kolbe reaction: phenoxide ion attacks weak electrophile CO2 to form salicylic acid (used to synthesize aspirin)."
    ],
    "hinglishMentorNote": "Sodium phenoxide + CO2 -> Salicylic acid (Kolbe reaction).",
    "shortcutTrick": "Kolbe reaction gives Salicylic acid."
  },
  {
    "id": "neet-s2-che-79",
    "subject": "Chemistry",
    "section": "A",
    "yearTag": "NEET 2023",
    "chapterName": "Ethers - Williamson Synthesis",
    "prompt": "In the Williamson ether synthesis, reaction of sodium tert-butoxide (CH3)3C-O^- Na^+ with methyl bromide (CH3Br) yields:",
    "options": [
      "tert-Butyl methyl ether",
      "Isobutylene",
      "Dimethyl ether",
      "tert-Butyl alcohol"
    ],
    "correctAnswer": "1",
    "solutionSteps": [
      "Methyl bromide is an unhindered primary halide, which readily undergoes SN2 substitution by bulky tert-butoxide nucleophile to form tert-butyl methyl ether.",
      "If tertiary halide was used, elimination would dominate."
    ],
    "hinglishMentorNote": "Primary halide (CH3Br) par SN2 substitution hoti hai, isliye ether banega.",
    "shortcutTrick": "3 deg alkoxide + 1 deg halide = Ether."
  },
  {
    "id": "neet-s2-che-80",
    "subject": "Chemistry",
    "section": "A",
    "yearTag": "NEET 2022",
    "chapterName": "Carbonyls - Iodoform Test",
    "prompt": "Which of the following organic compounds will give a positive yellow precipitate of iodoform (CHI3) with I2/NaOH?",
    "options": [
      "Acetone (CH3COCH3) and Ethanol (CH3CH2OH)",
      "Benzaldehyde",
      "Methanol",
      "Pentane-3-one"
    ],
    "correctAnswer": "1",
    "solutionSteps": [
      "Iodoform test is given by compounds containing the CH3-C=O or CH3-CH(OH)- group.",
      "Acetone and ethanol both satisfy this structure, forming yellow CHI3 precipitate."
    ],
    "hinglishMentorNote": "Iodoform test CH3-CO ya CH3-CH(OH) group wale compounds dete hain.",
    "shortcutTrick": "CH3-CO- or CH3-CH(OH)- => Positive Iodoform test."
  },
  {
    "id": "neet-s2-che-81",
    "subject": "Chemistry",
    "section": "A",
    "yearTag": "NEET 2024",
    "chapterName": "Carboxylic Acids - HVZ Reaction",
    "prompt": "Hell-Volhard-Zelinsky (HVZ) reaction involves the alpha-halogenation of carboxylic acids using:",
    "options": [
      "Cl2 or Br2 in presence of red phosphorus",
      "PCl5",
      "SOCl2",
      "Br2 in presence of FeBr3"
    ],
    "correctAnswer": "1",
    "solutionSteps": [
      "HVZ reaction selectively replaces alpha-hydrogen of aliphatic carboxylic acids with chlorine or bromine in the presence of a catalytic amount of red phosphorus."
    ],
    "hinglishMentorNote": "HVZ reaction me X2/Red P alpha-hydrogen ko replace karta hai.",
    "shortcutTrick": "HVZ reaction = X2 / Red Phosphorus."
  },
  {
    "id": "neet-s2-che-82",
    "subject": "Chemistry",
    "section": "A",
    "yearTag": "NEET 2021",
    "chapterName": "Amines - Hinsberg Reagent",
    "prompt": "Hinsberg reagent (Benzenesulfonyl chloride) reacts with a secondary amine to form a sulfonamide which is:",
    "options": [
      "Insoluble in aqueous KOH",
      "Soluble in aqueous KOH",
      "A gas",
      "Completely unreactive"
    ],
    "correctAnswer": "1",
    "solutionSteps": [
      "Secondary amine (R2NH) forms N,N-dialkylbenzenesulfonamide, which lacks any acidic hydrogen atom on nitrogen, making it insoluble in alkali (KOH).",
      "Primary amine product has an acidic H, dissolving in KOH."
    ],
    "hinglishMentorNote": "Secondary amine ka sulfonamide KOH me insoluble hota hai kyunki nitrogen par H nahi bachta.",
    "shortcutTrick": "Secondary amine + Hinsberg = Insoluble in KOH."
  },
  {
    "id": "neet-s2-che-83",
    "subject": "Chemistry",
    "section": "A",
    "yearTag": "NEET 2023",
    "chapterName": "Biomolecules - Reducing Sugar",
    "prompt": "Which of the following disaccharides is a NON-REDUCING sugar due to involvement of both anomeric carbons in glycosidic linkage?",
    "options": [
      "Sucrose",
      "Maltose",
      "Lactose",
      "Cellobiose"
    ],
    "correctAnswer": "1",
    "solutionSteps": [
      "In sucrose, alpha-D-glucose (C1) and beta-D-fructose (C2) are linked via their respective reducing anomeric centers, leaving no free hemiacetal/hemiketal group.",
      "Hence sucrose is non-reducing."
    ],
    "hinglishMentorNote": "Sucrose non-reducing sugar hai kyunki dono anomeric carbons linkage me busy hote hain.",
    "shortcutTrick": "Sucrose = Non-reducing sugar."
  },
  {
    "id": "neet-s2-che-84",
    "subject": "Chemistry",
    "section": "A",
    "yearTag": "NEET 2020",
    "chapterName": "Biomolecules - Essential Amino Acids",
    "prompt": "Which of the following amino acids is an ESSENTIAL amino acid that cannot be synthesized by the human body?",
    "options": [
      "Valine (and Lysine, Leucine)",
      "Glycine",
      "Alanine",
      "Glutamic acid"
    ],
    "correctAnswer": "1",
    "solutionSteps": [
      "Essential amino acids must be obtained through dietary sources (Valine, Leucine, Isoleucine, Phenylalanine, Methionine, Threonine, Tryptophan, Lysine).",
      "Glycine, Alanine, and Glutamic acid are non-essential."
    ],
    "hinglishMentorNote": "Valine essential amino acid hai. Glycine, Alanine non-essential hain.",
    "shortcutTrick": "Essential amino acids = Valine, Leucine, Lysine."
  },
  {
    "id": "neet-s2-che-85",
    "subject": "Chemistry",
    "section": "A",
    "yearTag": "NEET 2024",
    "chapterName": "Coordination - IUPAC",
    "prompt": "The correct formula for potassium trioxalatoferrate(III) is:",
    "options": [
      "K3[Fe(ox)3]",
      "K[Fe(ox)3]",
      "K2[Fe(ox)3]",
      "K3[Fe(ox)2]"
    ],
    "correctAnswer": "1",
    "solutionSteps": [
      "Oxalate (ox) carries -2 charge. For [Fe(ox)3]^(3-): charge is (+3) + 3(-2) = -3.",
      "Balancing with 3 potassium cations (K+) gives K3[Fe(ox)3]."
    ],
    "hinglishMentorNote": "Fe(+3) + 3(-2) = -3. Teen K+ chahiye neutral karne ke liye.",
    "shortcutTrick": "K3[Fe(C2O4)3]."
  },
  {
    "id": "neet-s2-che-86",
    "subject": "Chemistry",
    "section": "B",
    "yearTag": "NEET 2023",
    "chapterName": "Empirical Formula",
    "prompt": "A compound contains 40% Carbon, 6.7% Hydrogen, and 53.3% Oxygen by mass. Its empirical formula is:",
    "options": [
      "CH2O",
      "CHO",
      "C2H4O",
      "CH4O"
    ],
    "correctAnswer": "1",
    "solutionSteps": [
      "C: 40/12 = 3.33; H: 6.7/1 = 6.7; O: 53.3/16 = 3.33. Ratio = 1 : 2 : 1 => CH2O."
    ],
    "hinglishMentorNote": "Molar ratio nikaal kar simplest integer ratio lena tha.",
    "shortcutTrick": "Empirical formula = CH2O."
  },
  {
    "id": "neet-s2-che-87",
    "subject": "Chemistry",
    "section": "B",
    "yearTag": "NEET 2023",
    "chapterName": "Photoelectric Energy",
    "prompt": "The threshold wavelength for a metal is 600 nm. The work function in eV is (h c = 1240 eV nm):",
    "options": [
      "2.07 eV",
      "4.14 eV",
      "1.03 eV",
      "3.10 eV"
    ],
    "correctAnswer": "1",
    "solutionSteps": [
      "W = h c / lambda0 = 1240 / 600 = 2.067 eV ~ 2.07 eV."
    ],
    "hinglishMentorNote": "W = 1240 / lambda(nm) in eV.",
    "shortcutTrick": "1240 / 600 = 2.07 eV."
  },
  {
    "id": "neet-s2-che-88",
    "subject": "Chemistry",
    "section": "B",
    "yearTag": "NEET 2023",
    "chapterName": "Electronegativity Scale",
    "prompt": "On the Pauling electronegativity scale, the most electronegative element is:",
    "options": [
      "Fluorine (4.0)",
      "Oxygen (3.5)",
      "Chlorine (3.0)",
      "Nitrogen (3.0)"
    ],
    "correctAnswer": "1",
    "solutionSteps": [
      "Fluorine has maximum electronegativity of 4.0 on Pauling scale."
    ],
    "hinglishMentorNote": "FONClBrISCH order: Fluorine top par hai.",
    "shortcutTrick": "Most electronegative = Fluorine (4.0)."
  },
  {
    "id": "neet-s2-che-89",
    "subject": "Chemistry",
    "section": "B",
    "yearTag": "NEET 2023",
    "chapterName": "Paramagnetic Molecule",
    "prompt": "Which of the following diatomic gas molecules is PARAMAGNETIC due to presence of two unpaired electrons in antibonding pi* orbitals?",
    "options": [
      "O2",
      "N2",
      "F2",
      "CO"
    ],
    "correctAnswer": "1",
    "solutionSteps": [
      "According to MOT, O2 has two unpaired electrons in degenerate pi*2px and pi*2py orbitals, making it paramagnetic."
    ],
    "hinglishMentorNote": "O2 paramagnetic hota hai MOT ke according (2 unpaired electrons in pi*).",
    "shortcutTrick": "O2 = Paramagnetic (2 unpaired electrons in pi*)."
  },
  {
    "id": "neet-s2-che-90",
    "subject": "Chemistry",
    "section": "B",
    "yearTag": "NEET 2023",
    "chapterName": "Entropy of Phase Change",
    "prompt": "The entropy of vaporization of a liquid delta S_vap is given by:",
    "options": [
      "delta H_vap / T_b",
      "delta H_vap * T_b",
      "T_b / delta H_vap",
      "delta H_vap - T_b"
    ],
    "correctAnswer": "1",
    "solutionSteps": [
      "At equilibrium boiling point, delta G = 0 => delta S_vap = delta H_vap / T_b."
    ],
    "hinglishMentorNote": "Phase transition equilibrium par delta S = delta H / T.",
    "shortcutTrick": "delta S = delta H / T."
  },
  {
    "id": "neet-s2-che-91",
    "subject": "Chemistry",
    "section": "B",
    "yearTag": "NEET 2023",
    "chapterName": "Buffer Capacity",
    "prompt": "A buffer solution has maximum buffer capacity when:",
    "options": [
      "[Salt] = [Acid] (pH = pKa)",
      "[Salt] >> [Acid]",
      "[Acid] >> [Salt]",
      "pH = 7"
    ],
    "correctAnswer": "1",
    "solutionSteps": [
      "Buffer capacity is maximum when the ratio of salt to acid is 1, where pH = pKa."
    ],
    "hinglishMentorNote": "Salt aur acid equal hone par buffer action sabse effective hota hai.",
    "shortcutTrick": "[Salt] = [Acid] => Maximum buffer capacity."
  },
  {
    "id": "neet-s2-che-92",
    "subject": "Chemistry",
    "section": "B",
    "yearTag": "NEET 2023",
    "chapterName": "Degree of Dissociation",
    "prompt": "The degree of dissociation alpha of a weak electrolyte is related to its molar conductivity Lambda_m and limiting molar conductivity Lambda_deg_m by:",
    "options": [
      "alpha = Lambda_m / Lambda_deg_m",
      "alpha = Lambda_deg_m / Lambda_m",
      "alpha = Lambda_m * Lambda_deg_m",
      "alpha = sqrt(Lambda_m / Lambda_deg_m)"
    ],
    "correctAnswer": "1",
    "solutionSteps": [
      "Arrhenius conductivity relation: alpha = Lambda_m / Lambda_deg_m."
    ],
    "hinglishMentorNote": "alpha = Lambda_m / Lambda_deg_m.",
    "shortcutTrick": "alpha = Lambda_m / Lambda_deg_m."
  },
  {
    "id": "neet-s2-che-93",
    "subject": "Chemistry",
    "section": "B",
    "yearTag": "NEET 2023",
    "chapterName": "Faraday Second Law",
    "prompt": "When the same quantity of electricity is passed through different electrolytes, the masses of substances liberated at electrodes are proportional to their:",
    "options": [
      "Chemical equivalent weights (E)",
      "Atomic numbers",
      "Densities",
      "Valencies"
    ],
    "correctAnswer": "1",
    "solutionSteps": [
      "Faraday Second Law of Electrolysis: m1 / m2 = E1 / E2."
    ],
    "hinglishMentorNote": "Same charge pass karne par mass equivalent weight ke proportional hota hai.",
    "shortcutTrick": "m proportional to Equivalent weight (E)."
  },
  {
    "id": "neet-s2-che-94",
    "subject": "Chemistry",
    "section": "B",
    "yearTag": "NEET 2023",
    "chapterName": "Catalyst & Equilibrium",
    "prompt": "The addition of a catalyst to a reversible chemical reaction:",
    "options": [
      "Increases the rates of both forward and reverse reactions equally without altering equilibrium constant",
      "Increases only forward rate",
      "Increases equilibrium constant Kc",
      "Shifts equilibrium towards products"
    ],
    "correctAnswer": "1",
    "solutionSteps": [
      "A catalyst lowers activation energy for both forward and reverse reactions equally, reaching equilibrium faster without shifting Kc."
    ],
    "hinglishMentorNote": "Catalyst Kc ko change nahi karta, sirf equilibrium jaldi lata hai.",
    "shortcutTrick": "Catalyst does not change Kc or position of equilibrium."
  },
  {
    "id": "neet-s2-che-95",
    "subject": "Chemistry",
    "section": "B",
    "yearTag": "NEET 2023",
    "chapterName": "Transition Metals Melting Point",
    "prompt": "Transition metals have high melting and boiling points due to:",
    "options": [
      "Involvement of both (n-1)d and ns electrons in metallic bonding",
      "Weak metallic bonding",
      "Large atomic radii",
      "Absence of covalent bonds"
    ],
    "correctAnswer": "1",
    "solutionSteps": [
      "Unpaired d-electrons participate in interatomic covalent bonding in addition to metallic bonding, giving high lattice enthalpy."
    ],
    "hinglishMentorNote": "d-electrons covalent bonding me hissa lete hain.",
    "shortcutTrick": "(n-1)d + ns electrons participate in bonding."
  },
  {
    "id": "neet-s2-che-96",
    "subject": "Chemistry",
    "section": "B",
    "yearTag": "NEET 2023",
    "chapterName": "Spectrochemical Series",
    "prompt": "Which of the following ligands is a STRONG FIELD ligand that causes pairing of d-electrons according to spectrochemical series?",
    "options": [
      "CN^- and CO",
      "Cl^-",
      "F^-",
      "I^-"
    ],
    "correctAnswer": "1",
    "solutionSteps": [
      "Carbon donor ligands (CO, CN-) are at the top of spectrochemical series, producing large crystal field splitting (delta_o > P)."
    ],
    "hinglishMentorNote": "CO aur CN- strong field ligands hote hain jo pairing karwate hain.",
    "shortcutTrick": "Strongest field ligands = CO > CN^-."
  },
  {
    "id": "neet-s2-che-97",
    "subject": "Chemistry",
    "section": "B",
    "yearTag": "NEET 2023",
    "chapterName": "Optical Isomerism",
    "prompt": "Which of the following molecules contains a chiral carbon and exhibits optical isomerism?",
    "options": [
      "Lactic acid (CH3-CH(OH)-COOH)",
      "Acetic acid",
      "Ethanol",
      "Propionic acid"
    ],
    "correctAnswer": "1",
    "solutionSteps": [
      "The central carbon in lactic acid is bonded to four different groups (-H, -CH3, -OH, -COOH), making it chiral (asymmetric)."
    ],
    "hinglishMentorNote": "Lactic acid me chiral carbon hota hai.",
    "shortcutTrick": "Lactic acid = Chiral carbon."
  },
  {
    "id": "neet-s2-che-98",
    "subject": "Chemistry",
    "section": "B",
    "yearTag": "NEET 2023",
    "chapterName": "Gabriel Phthalimide Synthesis",
    "prompt": "Gabriel phthalimide synthesis is exclusively used for the preparation of:",
    "options": [
      "Primary aliphatic amines",
      "Secondary amines",
      "Tertiary amines",
      "Aromatic primary amines"
    ],
    "correctAnswer": "1",
    "solutionSteps": [
      "Aryl halides do not undergo nucleophilic substitution with phthalimide anion, so only primary aliphatic amines can be prepared."
    ],
    "hinglishMentorNote": "Gabriel phthalimide se Aniline nahi ban sakta, sirf 1 deg aliphatic amines bante hain.",
    "shortcutTrick": "Gabriel synthesis = Pure 1 deg aliphatic amines."
  },
  {
    "id": "neet-s2-che-99",
    "subject": "Chemistry",
    "section": "B",
    "yearTag": "NEET 2023",
    "chapterName": "Peptide Bond Formation",
    "prompt": "During the formation of a peptide bond between two amino acids, the eliminated molecule is:",
    "options": [
      "Water (H2O)",
      "Carbon dioxide",
      "Ammonia",
      "Hydrogen"
    ],
    "correctAnswer": "1",
    "solutionSteps": [
      "Condensation between -COOH of one amino acid and -NH2 of another eliminates H2O, forming -CO-NH-."
    ],
    "hinglishMentorNote": "Condensation polymerization me water nikalta hai.",
    "shortcutTrick": "Water (H2O) is eliminated."
  },
  {
    "id": "neet-s2-che-100",
    "subject": "Chemistry",
    "section": "B",
    "yearTag": "NEET 2023",
    "chapterName": "RNA Structure",
    "prompt": "The sugar moiety present in RNA nucleotides is:",
    "options": [
      "beta-D-Ribose",
      "beta-D-2-Deoxyribose",
      "alpha-D-Glucose",
      "beta-D-Fructose"
    ],
    "correctAnswer": "1",
    "solutionSteps": [
      "RNA contains beta-D-ribose (having -OH at C2). DNA contains beta-D-2-deoxyribose (lacking -OH at C2)."
    ],
    "hinglishMentorNote": "RNA me Ribose sugar, DNA me Deoxyribose sugar.",
    "shortcutTrick": "RNA = D-Ribose sugar."
  },
  {
    "id": "neet-s2-bot-101",
    "subject": "Botany",
    "section": "A",
    "yearTag": "NEET 2022",
    "chapterName": "Biological Classification - Mycoplasma",
    "prompt": "Which of the following organisms completely lack a cell wall, are the smallest living cells known, and can survive without oxygen?",
    "options": [
      "Mycoplasma (PPLO)",
      "Cyanobacteria",
      "Euglena",
      "Bacteriophages"
    ],
    "correctAnswer": "1",
    "solutionSteps": [
      "Mycoplasma are pleomorphic prokaryotes lacking a peptidoglycan cell wall (hence penicillin-resistant), pass through bacterial filters, and can survive anaerobically."
    ],
    "hinglishMentorNote": "Mycoplasma me cell wall nahi hoti aur yeh oxygen ke bina bhi jee sakte hain.",
    "shortcutTrick": "Smallest cell, no cell wall = Mycoplasma."
  },
  {
    "id": "neet-s2-bot-102",
    "subject": "Botany",
    "section": "A",
    "yearTag": "NEET 2021",
    "chapterName": "Biological Classification - Fungi",
    "prompt": "The cell walls of most fungi are composed of a tough nitrogen-containing polysaccharide called:",
    "options": [
      "Chitin and glucans",
      "Cellulose and pectin",
      "Hemicellulose",
      "Peptidoglycan"
    ],
    "correctAnswer": "1",
    "solutionSteps": [
      "Fungal cell walls are composed predominantly of chitin (a polymer of N-acetylglucosamine) and glucans."
    ],
    "hinglishMentorNote": "Fungi ki cell wall Chitin ki bani hoti hai.",
    "shortcutTrick": "Fungi cell wall = Chitin."
  },
  {
    "id": "neet-s2-bot-103",
    "subject": "Botany",
    "section": "A",
    "yearTag": "NEET 2023",
    "chapterName": "Ecology - Lichens as Bioindicators",
    "prompt": "Lichens are well known to be sensitive bio-indicators of which environmental pollutant?",
    "options": [
      "Sulfur dioxide (SO2) in air",
      "Carbon monoxide",
      "Heavy metals in water",
      "Nitrogen gas"
    ],
    "correctAnswer": "1",
    "solutionSteps": [
      "Lichens do not grow in polluted areas because their thalli readily absorb and are poisoned by sulfur dioxide (SO2), acting as natural air quality indicators."
    ],
    "hinglishMentorNote": "Lichens SO2 pollution wale shehron me grow nahi karte.",
    "shortcutTrick": "Lichens = SO2 pollution indicator."
  },
  {
    "id": "neet-s2-bot-104",
    "subject": "Botany",
    "section": "A",
    "yearTag": "NEET 2020",
    "chapterName": "Plant Kingdom - Gymnosperms",
    "prompt": "In gymnosperms (e.g. Pinus, Cycas), the seeds are termed \"naked\" because:",
    "options": [
      "Ovules are not enclosed within an ovary wall before and after fertilization",
      "Seeds lack seed coats",
      "Plants do not produce seeds",
      "Embryos lack cotyledons"
    ],
    "correctAnswer": "1",
    "solutionSteps": [
      "Gymnosperms lack an ovary; ovules are borne exposed on megasporophylls, so seeds remain naked without a surrounding fruit wall."
    ],
    "hinglishMentorNote": "Gymnosperms me ovary nahi hoti, isliye beej (seeds) naked rehte hain.",
    "shortcutTrick": "No ovary wall => Naked seeds."
  },
  {
    "id": "neet-s2-bot-105",
    "subject": "Botany",
    "section": "A",
    "yearTag": "NEET 2022",
    "chapterName": "Morphology - Pneumatophores",
    "prompt": "Pneumatophores (respiratory roots) that grow vertically upwards out of marshy saline mud are found in:",
    "options": [
      "Rhizophora (Mangroves)",
      "Banyan tree (Ficus)",
      "Maize",
      "Sweet potato"
    ],
    "correctAnswer": "1",
    "solutionSteps": [
      "In swampy halophytic mangroves like Rhizophora, roots lack oxygen in saline mud and produce negative geotropic pneumatophores with pneumathodes for gas exchange."
    ],
    "hinglishMentorNote": "Rhizophora me respiratory roots (pneumatophores) zameen se upar aate hain.",
    "shortcutTrick": "Rhizophora = Pneumatophores (respiratory roots)."
  },
  {
    "id": "neet-s2-bot-106",
    "subject": "Botany",
    "section": "A",
    "yearTag": "NEET 2024",
    "chapterName": "Morphology - Homologous Structures",
    "prompt": "Thorns in Bougainvillea and tendrils in Cucurbita are examples of:",
    "options": [
      "Homologous organs (stem modifications for protection and climbing)",
      "Analogous organs",
      "Root modifications",
      "Leaf modifications"
    ],
    "correctAnswer": "1",
    "solutionSteps": [
      "Both thorns in Bougainvillea and tendrils in Cucurbita arise from axillary buds (identical stem embryonic origin), performing different functions (Homology)."
    ],
    "hinglishMentorNote": "Bougainvillea thorn aur Cucurbita tendril dono axillary bud (stem) ki modification hain (Homologous).",
    "shortcutTrick": "Thorns & Tendrils = Stem modifications (Homologous)."
  },
  {
    "id": "neet-s2-bot-107",
    "subject": "Botany",
    "section": "A",
    "yearTag": "NEET 2021",
    "chapterName": "Anatomy - Bulliform Cells",
    "prompt": "In monocot grass leaves, large, empty, colorless epidermal cells that facilitate inward leaf rolling during water stress are called:",
    "options": [
      "Bulliform cells (motor cells)",
      "Guard cells",
      "Subsidiary cells",
      "Lenticels"
    ],
    "correctAnswer": "1",
    "solutionSteps": [
      "Bulliform cells along adaxial epidermis of grasses lose turgor during drought, causing leaf blades to roll inwards to minimize water loss via transpiration."
    ],
    "hinglishMentorNote": "Grasses me bulliform cells paani bachane ke liye leaves ko roll kar dete hain.",
    "shortcutTrick": "Grass leaf rolling = Bulliform cells."
  },
  {
    "id": "neet-s2-bot-108",
    "subject": "Botany",
    "section": "A",
    "yearTag": "NEET 2023",
    "chapterName": "Anatomy - Heartwood vs Sapwood",
    "prompt": "Heartwood (duramen) differs from sapwood (alburnum) in being:",
    "options": [
      "Dead, dark-colored, heavily impregnated with tannins/resins, and non-conducting",
      "Light-colored and active in water conduction",
      "Composed purely of living parenchyma",
      "Rich in active phloem"
    ],
    "correctAnswer": "1",
    "solutionSteps": [
      "Heartwood forms central core of old stems, filled with organic compounds (tannins, resins, oils) and plugged by tyloses, providing mechanical support without conduction."
    ],
    "hinglishMentorNote": "Heartwood dark, dead aur non-conducting hota hai; Sapwood paani conduct karta hai.",
    "shortcutTrick": "Heartwood = Dead & Non-conducting."
  },
  {
    "id": "neet-s2-bot-109",
    "subject": "Botany",
    "section": "A",
    "yearTag": "NEET 2020",
    "chapterName": "Cell - Mitochondria Cristae",
    "prompt": "The inner mitochondrial membrane forms numerous infoldings called cristae, whose primary biological function is to:",
    "options": [
      "Increase surface area for electron transport chain and ATP synthesis complexes",
      "Store genetic material",
      "Synthesize carbohydrates",
      "Store digestive enzymes"
    ],
    "correctAnswer": "1",
    "solutionSteps": [
      "Cristae expand inner membrane surface area, housing extensive electron transport complexes (Complexes I-IV) and ATP synthase (F0-F1 particles)."
    ],
    "hinglishMentorNote": "Cristae inner membrane ka surface area badhate hain ATP synthesis ke liye.",
    "shortcutTrick": "Cristae = Increase surface area for ETS/ATP synthesis."
  },
  {
    "id": "neet-s2-bot-110",
    "subject": "Botany",
    "section": "A",
    "yearTag": "NEET 2022",
    "chapterName": "Cell - Endoplasmic Reticulum",
    "prompt": "Rough Endoplasmic Reticulum (RER) is actively involved in:",
    "options": [
      "Protein synthesis and secretion",
      "Lipid and steroid hormone synthesis",
      "Glycogen breakdown",
      "Detoxification of drugs"
    ],
    "correctAnswer": "1",
    "solutionSteps": [
      "RER has ribosomes attached to its outer surface, facilitating translation of secretory and membrane proteins. SER synthesizes lipids and steroids."
    ],
    "hinglishMentorNote": "RER = Protein synthesis (ribosomes hote hain); SER = Lipid synthesis.",
    "shortcutTrick": "RER = Protein synthesis; SER = Lipid synthesis."
  },
  {
    "id": "neet-s2-bot-111",
    "subject": "Botany",
    "section": "A",
    "yearTag": "NEET 2024",
    "chapterName": "Cell - Golgi Apparatus",
    "prompt": "The important site for the formation of glycoproteins and glycolipids in eukaryotic cells is the:",
    "options": [
      "Golgi apparatus",
      "Lysosome",
      "Peroxisome",
      "Vacuole"
    ],
    "correctAnswer": "1",
    "solutionSteps": [
      "Proteins and lipids synthesized in ER are transported to cis-face of Golgi, undergoing glycosylation to yield glycoproteins and glycolipids before exit at trans-face."
    ],
    "hinglishMentorNote": "Glycoproteins aur glycolipids ka formation Golgi apparatus me hota hai.",
    "shortcutTrick": "Glycosylation site = Golgi apparatus."
  },
  {
    "id": "neet-s2-bot-112",
    "subject": "Botany",
    "section": "A",
    "yearTag": "NEET 2021",
    "chapterName": "Cell Cycle - Metaphase",
    "prompt": "The morphology and size of chromosomes are most easily and accurately studied under a light microscope during:",
    "options": [
      "Metaphase",
      "Prophase",
      "Anaphase",
      "Telophase"
    ],
    "correctAnswer": "1",
    "solutionSteps": [
      "In metaphase, chromosomes reach maximum condensation and align along the equatorial metaphase plate, making chromatids distinctly visible."
    ],
    "hinglishMentorNote": "Chromosome morphology Metaphase me best dikhti hai; Anaphase me shape (V, L, J, I) dikhti hai.",
    "shortcutTrick": "Chromosome morphology = Metaphase."
  },
  {
    "id": "neet-s2-bot-113",
    "subject": "Botany",
    "section": "A",
    "yearTag": "NEET 2023",
    "chapterName": "Cell Cycle - Anaphase",
    "prompt": "During anaphase of mitosis, which event marks the separation of chromosomes?",
    "options": [
      "Centromeres split and sister chromatids migrate to opposite poles",
      "Nuclear envelope reforms",
      "Crossing over occurs",
      "Chromosomes align at equator"
    ],
    "correctAnswer": "1",
    "solutionSteps": [
      "Anaphase is characterized by simultaneous centromere cleavage, allowing sister chromatids to move towards opposite spindle poles."
    ],
    "hinglishMentorNote": "Anaphase me centromere split hota hai aur chromatids opposite poles par jaate hain.",
    "shortcutTrick": "Centromere splitting = Anaphase."
  },
  {
    "id": "neet-s2-bot-114",
    "subject": "Botany",
    "section": "A",
    "yearTag": "NEET 2020",
    "chapterName": "Photosynthesis - Limiting Factors",
    "prompt": "According to Blackman Law of Limiting Factors (1905), the rate of a biochemical process is governed by the factor that is:",
    "options": [
      "Present at its minimum value (closest to its critical minimum)",
      "Present in maximum excess",
      "Most abundant in atmosphere",
      "Completely absent"
    ],
    "correctAnswer": "1",
    "solutionSteps": [
      "Blackman Law states that when a physiological process is conditioned by several factors, its rate is limited by the factor operating at sub-optimal or minimum concentration."
    ],
    "hinglishMentorNote": "Blackman law: Jo factor sabse kam (minimum) hota hai, wahi rate decide karta hai.",
    "shortcutTrick": "Rate governed by factor at MINIMUM value."
  },
  {
    "id": "neet-s2-bot-115",
    "subject": "Botany",
    "section": "A",
    "yearTag": "NEET 2022",
    "chapterName": "Photosynthesis - RuBisCO",
    "prompt": "RuBisCO enzyme acts as an oxygenase (initiating photorespiration) under conditions of:",
    "options": [
      "High O2 concentration, low CO2 concentration, and high temperature",
      "High CO2 and low O2",
      "Low temperature and low O2",
      "Complete darkness"
    ],
    "correctAnswer": "1",
    "solutionSteps": [
      "RuBisCO has competitive affinity for both CO2 and O2. At high O2/CO2 ratio and warm temperature, RuBisCO binds O2, oxidizing RuBP into phosphoglycolate (photorespiration)."
    ],
    "hinglishMentorNote": "High O2 aur high temperature me RuBisCO oxygenase ban kar photorespiration shuru kar deta hai.",
    "shortcutTrick": "High O2 & High Temp => RuBisCO oxygenase activity."
  },
  {
    "id": "neet-s2-bot-116",
    "subject": "Botany",
    "section": "A",
    "yearTag": "NEET 2024",
    "chapterName": "Respiration - ETS Complex IV",
    "prompt": "In the mitochondrial electron transport chain, Complex IV (cytochrome c oxidase) contains cytochromes:",
    "options": [
      "Cytochrome a and a3, and two copper centers",
      "Cytochrome b and c1",
      "Cytochrome c only",
      "NADH dehydrogenase"
    ],
    "correctAnswer": "1",
    "solutionSteps": [
      "Complex IV contains cytochromes a and a3 along with two copper centers (CuA and CuB), transferring electrons to molecular oxygen to form H2O."
    ],
    "hinglishMentorNote": "Complex IV = Cytochrome a & a3 + 2 Copper centers.",
    "shortcutTrick": "Complex IV = Cytochrome a, a3 & 2 Cu centers."
  },
  {
    "id": "neet-s2-bot-117",
    "subject": "Botany",
    "section": "A",
    "yearTag": "NEET 2021",
    "chapterName": "Plant Hormones - Cytokinin",
    "prompt": "The delay of leaf senescence induced by the application of cytokinin is known as the:",
    "options": [
      "Richmond-Lang effect",
      "Kurosawa effect",
      "Went effect",
      "Burdock effect"
    ],
    "correctAnswer": "1",
    "solutionSteps": [
      "Cytokinins mobilize nutrients and stabilize chlorophyll, retarding leaf aging and yellowing (senescence), termed Richmond-Lang effect."
    ],
    "hinglishMentorNote": "Cytokinin senescence (aging) delay karta hai, jise Richmond-Lang effect kehte hain.",
    "shortcutTrick": "Delay of leaf senescence by cytokinin = Richmond-Lang effect."
  },
  {
    "id": "neet-s2-bot-118",
    "subject": "Botany",
    "section": "A",
    "yearTag": "NEET 2023",
    "chapterName": "Plant Hormones - Abscisic Acid",
    "prompt": "Abscisic Acid (ABA) is widely referred to as the \"stress hormone\" in plants because it:",
    "options": [
      "Stimulates rapid stomatal closure during water stress (drought)",
      "Promotes stem elongation",
      "Accelerates seed germination",
      "Enhances flowering in long days"
    ],
    "correctAnswer": "1",
    "solutionSteps": [
      "Under drought, ABA levels rise sharply in leaves, causing guard cells to lose K+ and turgor, closing stomatal apertures to conserve water."
    ],
    "hinglishMentorNote": "Drought me stomata close karke paani bachane ka kaam ABA (stress hormone) karta hai.",
    "shortcutTrick": "ABA = Stomatal closure under drought (Stress hormone)."
  },
  {
    "id": "neet-s2-bot-119",
    "subject": "Botany",
    "section": "A",
    "yearTag": "NEET 2020",
    "chapterName": "Reproduction - Tapetum",
    "prompt": "The innermost wall layer of a microsporangium (anther) that nourishes developing pollen grains and is polyploid is the:",
    "options": [
      "Tapetum",
      "Endothecium",
      "Middle layers",
      "Epidermis"
    ],
    "correctAnswer": "1",
    "solutionSteps": [
      "The tapetum is the innermost nourishing anther wall layer; its cells have dense cytoplasm and are multinucleate/polyploid."
    ],
    "hinglishMentorNote": "Tapetum developing pollen ko nutrition deta hai aur multinucleate hota hai.",
    "shortcutTrick": "Nutritive anther layer = Tapetum."
  },
  {
    "id": "neet-s2-bot-120",
    "subject": "Botany",
    "section": "A",
    "yearTag": "NEET 2022",
    "chapterName": "Reproduction - Filiform Apparatus",
    "prompt": "The filiform apparatus is a specialized cellular thickening present at the micropylar tip of:",
    "options": [
      "Synergids in the embryo sac",
      "Egg cell",
      "Antipodal cells",
      "Central cell"
    ],
    "correctAnswer": "1",
    "solutionSteps": [
      "Filiform apparatus consists of finger-like projections of synergid walls that guide the chemotropic entry of the pollen tube into the embryo sac."
    ],
    "hinglishMentorNote": "Filiform apparatus synergids me hota hai aur pollen tube ko rasta dikhata hai.",
    "shortcutTrick": "Filiform apparatus = Synergids."
  },
  {
    "id": "neet-s2-bot-121",
    "subject": "Botany",
    "section": "A",
    "yearTag": "NEET 2024",
    "chapterName": "Reproduction - Cleistogamy",
    "prompt": "Cleistogamous flowers (found in Commelina, Viola, and Oxalis) ensure 100% seed set even in the absence of pollinators because they:",
    "options": [
      "Never open, ensuring complete self-pollination (autogamy)",
      "Produce nectar",
      "Have wind-pollinated feathery stigmas",
      "Are always pollinated by bees"
    ],
    "correctAnswer": "1",
    "solutionSteps": [
      "Cleistogamous flowers remain permanently closed; anthers dehisce directly onto the stigma inside the bud, guaranteeing autogamy without external agents."
    ],
    "hinglishMentorNote": "Cleistogamous flowers kabhi khulte nahi, isliye bina pollinator ke bhi beej ban jaate hain.",
    "shortcutTrick": "Cleistogamous = Closed flowers, guaranteed seed set."
  },
  {
    "id": "neet-s2-bot-122",
    "subject": "Botany",
    "section": "A",
    "yearTag": "NEET 2021",
    "chapterName": "Reproduction - Apomixis",
    "prompt": "Apomixis, observed in some species of Asteraceae and grasses, is defined as:",
    "options": [
      "Production of seeds without fertilization",
      "Development of fruit without fertilization",
      "Fusion of identical gametes",
      "Vegetative propagation by runners"
    ],
    "correctAnswer": "1",
    "solutionSteps": [
      "Apomixis is a form of asexual reproduction that mimics sexual reproduction by producing viable seeds without syngamy or meiosis."
    ],
    "hinglishMentorNote": "Bina fertilization ke seed banna = Apomixis. Bina fertilization ke fruit banna = Parthenocarpy.",
    "shortcutTrick": "Seed without fertilization = Apomixis."
  },
  {
    "id": "neet-s2-bot-123",
    "subject": "Botany",
    "section": "A",
    "yearTag": "NEET 2023",
    "chapterName": "Genetics - Pleiotropy",
    "prompt": "Phenylketonuria (PKU) in humans is an example of pleiotropy because a single gene mutation results in:",
    "options": [
      "Multiple phenotypic manifestations (mental retardation, reduction in hair and skin pigmentation)",
      "Only one enzymatic deficiency",
      "Polygenic traits",
      "Incomplete dominance"
    ],
    "correctAnswer": "1",
    "solutionSteps": [
      "In PKU, mutation in phenylalanine hydroxylase gene causes phenylalanine accumulation, resulting in diverse phenotypic defects: mental retardation, skin depigmentation, and hair anomalies."
    ],
    "hinglishMentorNote": "Ek single gene jab multiple alag-alag organs ko affect kare toh use Pleiotropy kehte hain.",
    "shortcutTrick": "One gene -> Multiple phenotypic effects = Pleiotropy."
  },
  {
    "id": "neet-s2-bot-124",
    "subject": "Botany",
    "section": "A",
    "yearTag": "NEET 2020",
    "chapterName": "Genetics - Chromosomal Theory",
    "prompt": "The Chromosomal Theory of Inheritance, which noted that chromosomes and genes show parallel behavior, was formulated by:",
    "options": [
      "Walter Sutton and Theodor Boveri",
      "Gregor Mendel",
      "Thomas Hunt Morgan",
      "Hugo de Vries"
    ],
    "correctAnswer": "1",
    "solutionSteps": [
      "Sutton and Boveri (1902) pointed out that the segregation and independent assortment of chromosomes during meiosis parallel Mendel's hereditary factors."
    ],
    "hinglishMentorNote": "Chromosomal theory of inheritance Sutton aur Boveri ne di thi.",
    "shortcutTrick": "Chromosomal theory = Sutton and Boveri."
  },
  {
    "id": "neet-s2-bot-125",
    "subject": "Botany",
    "section": "A",
    "yearTag": "NEET 2022",
    "chapterName": "Genetics - Turner Syndrome",
    "prompt": "A female individual suffering from Turner syndrome has which karyotype and characteristic features?",
    "options": [
      "45 with X0, sterile with rudimentary ovaries and webbed neck",
      "47 with XXY",
      "47 with trisomy 21",
      "46 with deletion of 5p"
    ],
    "correctAnswer": "1",
    "solutionSteps": [
      "Turner syndrome is caused by monosomy of sex chromosomes (45, X0). Affected females are short-statured, sterile with rudimentary ovaries and webbed neck."
    ],
    "hinglishMentorNote": "Turner syndrome = 45, X0 (monosomy, sterile female).",
    "shortcutTrick": "Turner syndrome = 45, X0."
  },
  {
    "id": "neet-s2-bot-126",
    "subject": "Botany",
    "section": "A",
    "yearTag": "NEET 2024",
    "chapterName": "Molecular Genetics - Semiconservative Replication",
    "prompt": "Meselson and Stahl experimentally proved the semi-conservative replication of DNA in E. coli using density gradient centrifugation with:",
    "options": [
      "15NH4Cl and Cesium Chloride (CsCl)",
      "32P and 35S",
      "Carbon-14",
      "Heavy water (D2O)"
    ],
    "correctAnswer": "1",
    "solutionSteps": [
      "Meselson and Stahl (1958) grew E. coli in heavy isotope 15N and monitored DNA density shifts across generations using CsCl density gradient centrifugation."
    ],
    "hinglishMentorNote": "Meselson & Stahl ne 15N heavy isotope aur CsCl density gradient use kiya tha.",
    "shortcutTrick": "Meselson & Stahl = 15N & CsCl centrifugation."
  },
  {
    "id": "neet-s2-bot-127",
    "subject": "Botany",
    "section": "A",
    "yearTag": "NEET 2021",
    "chapterName": "Molecular Genetics - Eukaryotic RNA Polymerases",
    "prompt": "In eukaryotic transcription, RNA Polymerase II is responsible for synthesizing:",
    "options": [
      "Heterogeneous nuclear RNA (hnRNA), the precursor of mRNA",
      "Transfer RNA (tRNA) and 5S rRNA",
      "Ribosomal RNAs (28S, 18S, 5.8S rRNA)",
      "snRNAs only"
    ],
    "correctAnswer": "1",
    "solutionSteps": [
      "In eukaryotes: RNA Pol I transcribes rRNAs (28S, 18S, 5.8S); RNA Pol II transcribes hnRNA/mRNA; RNA Pol III transcribes tRNA, 5S rRNA, and snRNA."
    ],
    "hinglishMentorNote": "RNA Pol II = hnRNA (precursor of mRNA).",
    "shortcutTrick": "RNA Pol II = hnRNA / mRNA."
  },
  {
    "id": "neet-s2-bot-128",
    "subject": "Botany",
    "section": "A",
    "yearTag": "NEET 2023",
    "chapterName": "Molecular Genetics - mRNA Capping",
    "prompt": "During post-transcriptional processing of eukaryotic hnRNA, the 5' end is capped by the addition of:",
    "options": [
      "Methylguanosine triphosphate (m7Gppp)",
      "Poly-adenylate residues",
      "Uracil residues",
      "Formylmethionine"
    ],
    "correctAnswer": "1",
    "solutionSteps": [
      "In capping, an unusual nucleotide (methylguanosine triphosphate) is added to 5' end of hnRNA, protecting it from nuclease degradation and aiding ribosome binding."
    ],
    "hinglishMentorNote": "5 prime end par Methylguanosine triphosphate (m7G cap) lagta hai.",
    "shortcutTrick": "5' cap = Methylguanosine triphosphate."
  },
  {
    "id": "neet-s2-bot-129",
    "subject": "Botany",
    "section": "A",
    "yearTag": "NEET 2020",
    "chapterName": "Biotechnology - PCR Steps",
    "prompt": "The correct sequence of steps involved in a single cycle of Polymerase Chain Reaction (PCR) is:",
    "options": [
      "Denaturation -> Annealing -> Extension",
      "Annealing -> Denaturation -> Extension",
      "Extension -> Denaturation -> Annealing",
      "Denaturation -> Extension -> Annealing"
    ],
    "correctAnswer": "1",
    "solutionSteps": [
      "Step 1: Denaturation of dsDNA at ~94 deg C. Step 2: Annealing of primers at ~54 deg C. Step 3: Extension by Taq polymerase at ~72 deg C."
    ],
    "hinglishMentorNote": "PCR sequence: Denaturation -> Annealing -> Extension (DAE).",
    "shortcutTrick": "PCR sequence = Denaturation -> Annealing -> Extension."
  },
  {
    "id": "neet-s2-bot-130",
    "subject": "Botany",
    "section": "A",
    "yearTag": "NEET 2022",
    "chapterName": "Biotechnology - Ti Plasmid",
    "prompt": "The tumor-inducing (Ti) plasmid widely utilized as a cloning vector for introducing genes into dicot plants is naturally derived from:",
    "options": [
      "Agrobacterium tumefaciens",
      "Bacillus thuringiensis",
      "Escherichia coli",
      "Rhizobium leguminosarum"
    ],
    "correctAnswer": "1",
    "solutionSteps": [
      "Agrobacterium tumefaciens is a soil phytopathogen that naturally transfers T-DNA from its Ti plasmid into host plant genomes (natural genetic engineer)."
    ],
    "hinglishMentorNote": "Agrobacterium tumefaciens plants ka natural genetic engineer hai.",
    "shortcutTrick": "Ti plasmid = Agrobacterium tumefaciens."
  },
  {
    "id": "neet-s2-bot-131",
    "subject": "Botany",
    "section": "A",
    "yearTag": "NEET 2024",
    "chapterName": "Ecology - Energy Pyramid",
    "prompt": "Which ecological pyramid is ALWAYS upright and can never be inverted in any ecosystem?",
    "options": [
      "Pyramid of energy",
      "Pyramid of biomass",
      "Pyramid of numbers",
      "Pyramid of volume"
    ],
    "correctAnswer": "1",
    "solutionSteps": [
      "By the Second Law of Thermodynamics, energy is lost as metabolic heat at each trophic transfer (10% law), so energy at successive levels must always decline."
    ],
    "hinglishMentorNote": "Pyramid of energy hamesha UPRIGHT hota hai, kabhi ulta nahi ho sakta.",
    "shortcutTrick": "Pyramid of energy is ALWAYS upright."
  },
  {
    "id": "neet-s2-bot-132",
    "subject": "Botany",
    "section": "A",
    "yearTag": "NEET 2021",
    "chapterName": "Ecology - Net Primary Productivity",
    "prompt": "The relationship between Gross Primary Productivity (GPP) and Net Primary Productivity (NPP) in an ecosystem is:",
    "options": [
      "NPP = GPP - R (where R is respiration loss)",
      "GPP = NPP - R",
      "NPP = GPP / R",
      "NPP = GPP + R"
    ],
    "correctAnswer": "1",
    "solutionSteps": [
      "Gross Primary Productivity is total solar energy fixed by producers. A fraction is consumed in plant respiration (R). NPP = GPP - R."
    ],
    "hinglishMentorNote": "NPP = GPP - Respiration losses (R).",
    "shortcutTrick": "NPP = GPP - R."
  },
  {
    "id": "neet-s2-bot-133",
    "subject": "Botany",
    "section": "A",
    "yearTag": "NEET 2023",
    "chapterName": "Biodiversity - Hotspots Criteria",
    "prompt": "To qualify as a global biodiversity hotspot, a geographical region must meet which two primary criteria?",
    "options": [
      "Very high levels of species richness and high degree of endemism under serious threat",
      "Presence of large mammals only",
      "Large geographical area only",
      "Extreme cold climate"
    ],
    "correctAnswer": "1",
    "solutionSteps": [
      "Norman Myers defined hotspots by exceptional concentrations of endemic species undergoing exceptional loss of habitat (at least 70% primary vegetation lost)."
    ],
    "hinglishMentorNote": "Hotspots me high species richness aur high endemism (sirf wahi paayi jane wali species) hona zaroori hai.",
    "shortcutTrick": "Hotspot = High richness + High endemism + Severe threat."
  },
  {
    "id": "neet-s2-bot-134",
    "subject": "Botany",
    "section": "A",
    "yearTag": "NEET 2020",
    "chapterName": "Plant Anatomy - Casparian Strips",
    "prompt": "The water impermeable suberin deposition in root endodermis forces water and minerals to cross via the:",
    "options": [
      "Symplastic pathway through endodermal protoplasts",
      "Apoplastic pathway freely",
      "Intercellular air spaces",
      "Vascular cambium"
    ],
    "correctAnswer": "1",
    "solutionSteps": [
      "Casparian strips in radial and transverse walls of root endodermal cells block the apoplastic pathway, directing water into symplastic transmembrane flow."
    ],
    "hinglishMentorNote": "Casparian strip apoplastic flow ko block karke symplastic pathway force karti hai.",
    "shortcutTrick": "Casparian strip forces Symplastic flow."
  },
  {
    "id": "neet-s2-bot-135",
    "subject": "Botany",
    "section": "A",
    "yearTag": "NEET 2022",
    "chapterName": "Genetics - Dihybrid Test Cross",
    "prompt": "The phenotypic ratio obtained from a test cross of a dihybrid plant (RrYy x rryy) in classic Mendelian genetics is:",
    "options": [
      "1 : 1 : 1 : 1",
      "9 : 3 : 3 : 1",
      "3 : 1",
      "1 : 2 : 1"
    ],
    "correctAnswer": "1",
    "solutionSteps": [
      "The heterozygous parent RrYy produces 4 types of gametes (RY, Ry, rY, ry) in equal frequencies (1:1:1:1). Crossed with homozygous recessive, offspring ratio is 1:1:1:1."
    ],
    "hinglishMentorNote": "Dihybrid test cross ratio 1:1:1:1 hota hai.",
    "shortcutTrick": "Dihybrid test cross = 1 : 1 : 1 : 1."
  },
  {
    "id": "neet-s2-bot-136",
    "subject": "Botany",
    "section": "B",
    "yearTag": "NEET 2023",
    "chapterName": "Mycorrhiza in Pinus",
    "prompt": "Seeds of Pinus cannot germinate and establish successfully without the presence of:",
    "options": [
      "Mycorrhizal fungal association",
      "Bacterial nodules",
      "Earthworms",
      "High nitrogen gas"
    ],
    "correctAnswer": "1",
    "solutionSteps": [
      "Pinus roots have an obligate mutualistic association with mycorrhizal fungi to absorb water and minerals; seeds fail to germinate without it."
    ],
    "hinglishMentorNote": "Pinus ke seeds mycorrhiza ke bina germinate nahi kar sakte.",
    "shortcutTrick": "Pinus obligate = Mycorrhiza."
  },
  {
    "id": "neet-s2-bot-137",
    "subject": "Botany",
    "section": "B",
    "yearTag": "NEET 2023",
    "chapterName": "Plant Pigments",
    "prompt": "The accessory photosynthetic pigments include chlorophyll b, carotenoids, and xanthophylls, which function to:",
    "options": [
      "Absorb wider range of light wavelengths and protect chlorophyll a from photo-oxidation",
      "Synthesize ATP directly in darkness",
      "Split carbon dioxide",
      "Store starch in grana"
    ],
    "correctAnswer": "1",
    "solutionSteps": [
      "Accessory pigments widen the absorption spectrum and shield reaction centre chlorophyll a from solarization (photo-oxidation)."
    ],
    "hinglishMentorNote": "Accessory pigments light harvest karte hain aur chlorophyll a ko protect karte hain.",
    "shortcutTrick": "Accessory pigments = Light harvesting & Protection from photo-oxidation."
  },
  {
    "id": "neet-s2-bot-138",
    "subject": "Botany",
    "section": "B",
    "yearTag": "NEET 2023",
    "chapterName": "C4 Kranz Mesophyll Decarboxylation",
    "prompt": "In C4 plants, the 4-carbon acid oxaloacetic acid (OAA) is converted to malic acid and transported to bundle sheath cells where it releases:",
    "options": [
      "CO2 and a 3-carbon pyruvate",
      "Oxygen and glucose",
      "ATP and NADPH",
      "Phosphoenolpyruvate directly"
    ],
    "correctAnswer": "1",
    "solutionSteps": [
      "Malate is transported to bundle sheath chloroplasts, undergoing decarboxylation to release CO2 (fixed by RuBisCO) and 3C pyruvate (returned to mesophyll)."
    ],
    "hinglishMentorNote": "Bundle sheath me C4 acid decarboxylate hokar CO2 RuBisCO ko deta hai.",
    "shortcutTrick": "Bundle sheath decarboxylation releases CO2 for Calvin cycle."
  },
  {
    "id": "neet-s2-bot-139",
    "subject": "Botany",
    "section": "B",
    "yearTag": "NEET 2023",
    "chapterName": "Respiratory Substrates",
    "prompt": "Which of the following organic compounds is the primary and most favored respiratory substrate for cellular respiration in plants?",
    "options": [
      "Glucose (Carbohydrate)",
      "Fats",
      "Proteins",
      "Organic acids"
    ],
    "correctAnswer": "1",
    "solutionSteps": [
      "Glucose derived from sucrose or starch is the universal, most favored substrate entered directly into glycolysis."
    ],
    "hinglishMentorNote": "Glucose primary substrate hota hai.",
    "shortcutTrick": "Primary substrate = Glucose."
  },
  {
    "id": "neet-s2-bot-140",
    "subject": "Botany",
    "section": "B",
    "yearTag": "NEET 2023",
    "chapterName": "Plant Growth - Auxin Bioassay",
    "prompt": "The classic Avena coleoptile curvature test was designed by F.W. Went as a bioassay to quantify:",
    "options": [
      "Auxin (IAA)",
      "Gibberellin",
      "Cytokinin",
      "Abscisic acid"
    ],
    "correctAnswer": "1",
    "solutionSteps": [
      "Went used decapitated oat coleoptiles to show that unilateral agar block placement induced curvature proportional to auxin concentration."
    ],
    "hinglishMentorNote": "Avena curvature test Auxin ke liye hota hai.",
    "shortcutTrick": "Avena coleoptile test = Auxin bioassay."
  },
  {
    "id": "neet-s2-bot-141",
    "subject": "Botany",
    "section": "B",
    "yearTag": "NEET 2023",
    "chapterName": "Sexual Reproduction - Perisperm",
    "prompt": "The persistent, residual nucellus found in certain mature seeds like black pepper and beet is called:",
    "options": [
      "Perisperm",
      "Endosperm",
      "Pericarp",
      "Scutellum"
    ],
    "correctAnswer": "1",
    "solutionSteps": [
      "In most seeds nucellus is completely consumed; in black pepper and beet, persistent residual nucellus remains as perisperm."
    ],
    "hinglishMentorNote": "Persistent nucellus ko Perisperm bolte hain (Black pepper, Beet).",
    "shortcutTrick": "Persistent nucellus = Perisperm."
  },
  {
    "id": "neet-s2-bot-142",
    "subject": "Botany",
    "section": "B",
    "yearTag": "NEET 2023",
    "chapterName": "Genetics - Sickle Cell Anemia",
    "prompt": "Sickle cell anemia is caused by a point mutation in the beta-globin gene resulting in substitution of:",
    "options": [
      "Glutamic acid by Valine at the 6th position (GAG -> GUG)",
      "Valine by Glutamic acid at 6th position",
      "Glycine by Alanine",
      "Leucine by Proline"
    ],
    "correctAnswer": "1",
    "solutionSteps": [
      "Single base substitution GAG to GUG replaces hydrophilic glutamic acid with hydrophobic valine at position 6 of beta-globin chain."
    ],
    "hinglishMentorNote": "GAG -> GUG mutation me 6th position par Glutamic acid ki jagah Valine aa jata hai.",
    "shortcutTrick": "6th position: Glutamic acid -> Valine."
  },
  {
    "id": "neet-s2-bot-143",
    "subject": "Botany",
    "section": "B",
    "yearTag": "NEET 2023",
    "chapterName": "Molecular Genetics - Genetic Code Degeneracy",
    "prompt": "The feature of genetic code where one amino acid can be specified by more than one codon is termed:",
    "options": [
      "Degeneracy of the genetic code",
      "Unambiguity",
      "Universality",
      "Non-overlapping"
    ],
    "correctAnswer": "1",
    "solutionSteps": [
      "Since there are 61 codons for 20 amino acids, most amino acids are coded by multiple synonymous codons (Degeneracy)."
    ],
    "hinglishMentorNote": "Ek amino acid ke multiple codons hona = Degeneracy.",
    "shortcutTrick": "Multiple codons for 1 amino acid = Degeneracy."
  },
  {
    "id": "neet-s2-bot-144",
    "subject": "Botany",
    "section": "B",
    "yearTag": "NEET 2023",
    "chapterName": "Molecular Genetics - Lac Operon z Gene",
    "prompt": "In the lac operon of E. coli, the structural z gene codes for the enzyme:",
    "options": [
      "Beta-galactosidase",
      "Permease",
      "Transacetylase",
      "RNA polymerase"
    ],
    "correctAnswer": "1",
    "solutionSteps": [
      "z gene codes for beta-galactosidase (hydrolyzes lactose to glucose + galactose); y gene codes for permease; a gene codes for transacetylase."
    ],
    "hinglishMentorNote": "z = Beta-galactosidase; y = Permease; a = Transacetylase (z-y-a).",
    "shortcutTrick": "z gene = Beta-galactosidase."
  },
  {
    "id": "neet-s2-bot-145",
    "subject": "Botany",
    "section": "B",
    "yearTag": "NEET 2023",
    "chapterName": "Biotechnology - Plasmids Origin",
    "prompt": "In a cloning vector, the specific DNA sequence responsible for initiating replication and controlling copy number is:",
    "options": [
      "Origin of replication (ori)",
      "Selectable marker",
      "Cloning site (MCS)",
      "Rop gene"
    ],
    "correctAnswer": "1",
    "solutionSteps": [
      "ori is the sequence where replication starts, and also regulates the copy number of linked foreign DNA."
    ],
    "hinglishMentorNote": "ori replication start karta hai aur copy number control karta hai.",
    "shortcutTrick": "ori = Origin of replication & copy number control."
  },
  {
    "id": "neet-s2-bot-146",
    "subject": "Botany",
    "section": "B",
    "yearTag": "NEET 2023",
    "chapterName": "Biotechnology - Humulin",
    "prompt": "In 1983, the American pharmaceutical company Eli Lilly produced human insulin (Humulin) using recombinant DNA technology by:",
    "options": [
      "Synthesizing separate DNA sequences for chains A and B, expressing in E. coli, and combining with disulfide bonds",
      "Extracting proinsulin from pigs",
      "Fusing bacterial genes with animal cells",
      "Using yeast mitochondria"
    ],
    "correctAnswer": "1",
    "solutionSteps": [
      "Eli Lilly prepared two separate synthetic DNA sequences for A and B chains, introduced into E. coli plasmids, extracted chains, and linked them chemically via disulfide bonds."
    ],
    "hinglishMentorNote": "Eli Lilly ne A aur B chains alag-alag banakar disulfide bonds se joda tha.",
    "shortcutTrick": "Eli Lilly = Separate A & B chains joined by disulfide bonds."
  },
  {
    "id": "neet-s2-bot-147",
    "subject": "Botany",
    "section": "B",
    "yearTag": "NEET 2023",
    "chapterName": "Ecology - Logistic Growth Equation",
    "prompt": "In population ecology, the Verhulst-Pearl logistic growth equation is represented as:",
    "options": [
      "dN / dt = r N [ (K - N) / K ]",
      "dN / dt = r N",
      "dN / dt = r N K",
      "dN / dt = N / (r K)"
    ],
    "correctAnswer": "1",
    "solutionSteps": [
      "Logistic growth considers environmental carrying capacity K, yielding sigmoid curve: dN/dt = r N (1 - N/K) = r N (K - N)/K."
    ],
    "hinglishMentorNote": "Logistic growth me carrying capacity K hoti hai: dN/dt = rN(K-N)/K.",
    "shortcutTrick": "Logistic growth: dN/dt = r N (K - N) / K."
  },
  {
    "id": "neet-s2-bot-148",
    "subject": "Botany",
    "section": "B",
    "yearTag": "NEET 2023",
    "chapterName": "Ecology - Primary Succession on Water",
    "prompt": "In hydrarch plant succession in newly formed water bodies, the pioneer community consists of:",
    "options": [
      "Phytoplankton",
      "Submerged rooted plants",
      "Reed swamp stage",
      "Marsh meadow stage"
    ],
    "correctAnswer": "1",
    "solutionSteps": [
      "Hydrarch succession starts with microscopic floating phytoplanktons (pioneers), progressing to submerged, floating, reed-swamp, and forest."
    ],
    "hinglishMentorNote": "Hydrarch (paani) succession ke pioneers Phytoplanktons hote hain.",
    "shortcutTrick": "Hydrarch pioneer = Phytoplankton."
  },
  {
    "id": "neet-s2-bot-149",
    "subject": "Botany",
    "section": "B",
    "yearTag": "NEET 2023",
    "chapterName": "Biodiversity - Rivet Popper Hypothesis",
    "prompt": "The \"Rivet Popper hypothesis\" used by Stanford ecologist Paul Ehrlich analogizes the loss of ecosystem stability to:",
    "options": [
      "Removing rivets from an airplane wing representing extinction of key species",
      "Collapsing building walls",
      "Breaking railway tracks",
      "Defrosting refrigerators"
    ],
    "correctAnswer": "1",
    "solutionSteps": [
      "Paul Ehrlich compared an ecosystem to an airplane, species to rivets, and extinction of a key species (e.g. wing rivet) to loss of flight safety."
    ],
    "hinglishMentorNote": "Paul Ehrlich ne ecosystem ko aeroplane aur species ko rivets se compare kiya tha.",
    "shortcutTrick": "Rivet popper hypothesis = Paul Ehrlich."
  },
  {
    "id": "neet-s2-bot-150",
    "subject": "Botany",
    "section": "B",
    "yearTag": "NEET 2023",
    "chapterName": "Plant Anatomy - Sieve Tube Function",
    "prompt": "Mature sieve tube elements in angiosperm phloem lack a nucleus and depend on the nucleus of which adjacent cells for metabolic control?",
    "options": [
      "Companion cells",
      "Phloem parenchyma",
      "Phloem fibers",
      "Vessels"
    ],
    "correctAnswer": "1",
    "solutionSteps": [
      "Sieve tube elements and companion cells originate from common mother cell; companion cells maintain pressure gradient and control sieve tubes via plasmodesmata."
    ],
    "hinglishMentorNote": "Sieve tube ke paas nucleus nahi hota, companion cell use control karti hai.",
    "shortcutTrick": "Sieve tube controlled by Companion cells."
  },
  {
    "id": "neet-s2-zoo-151",
    "subject": "Zoology",
    "section": "A",
    "yearTag": "NEET 2023",
    "chapterName": "Animal Kingdom - Cnidaria",
    "prompt": "The stinging capsules (cnidocytes / nematocysts) characteristic of Phylum Coelenterata perform functions of:",
    "options": [
      "Anchorage, defense, and prey capture",
      "Digestion only",
      "Respiration and excretion",
      "Gametogenesis"
    ],
    "correctAnswer": "1",
    "solutionSteps": [
      "Cnidocytes located on tentacles contain stinging capsules (nematocysts) used for self-defense, capturing active prey, and anchoring to substrate."
    ],
    "hinglishMentorNote": "Cnidocytes defense, prey capture aur anchorage ke kaam aate hain.",
    "shortcutTrick": "Cnidocytes = Defense, Prey capture & Anchorage."
  },
  {
    "id": "neet-s2-zoo-152",
    "subject": "Zoology",
    "section": "A",
    "yearTag": "NEET 2021",
    "chapterName": "Animal Kingdom - Ctenophora",
    "prompt": "Which of the following sets of features correctly characterizes Ctenophores (comb jellies)?",
    "options": [
      "Exclusively marine, radial symmetry, eight external rows of ciliated comb plates, and bioluminescence",
      "Freshwater, bilateral symmetry, parasitic",
      "Triploblastic with organ system grade",
      "Possess cnidoblasts on body"
    ],
    "correctAnswer": "1",
    "solutionSteps": [
      "Ctenophores are strictly marine, exhibit radial symmetry, possess 8 rows of ciliated comb plates for locomotion, lack cnidocytes, and exhibit brilliant bioluminescence."
    ],
    "hinglishMentorNote": "Ctenophora exclusively marine hote hain aur inme 8 comb plates hoti hain.",
    "shortcutTrick": "Ctenophores = 8 comb plates & Bioluminescence."
  },
  {
    "id": "neet-s2-zoo-153",
    "subject": "Zoology",
    "section": "A",
    "yearTag": "NEET 2022",
    "chapterName": "Animal Kingdom - Platyhelminthes",
    "prompt": "Specialized excretory and osmoregulatory cells found in flatworms (Platyhelminthes, e.g., Planaria, Tapeworm) are:",
    "options": [
      "Flame cells (protonephridia)",
      "Malpighian tubules",
      "Nephridia",
      "Green glands"
    ],
    "correctAnswer": "1",
    "solutionSteps": [
      "Flame cells (solenocytes/protonephridia) with beating cilia clusters regulate water balance (osmoregulation) and excrete wastes in flatworms."
    ],
    "hinglishMentorNote": "Flatworms me excretion flame cells (protonephridia) se hota hai.",
    "shortcutTrick": "Flatworms = Flame cells (Protonephridia)."
  },
  {
    "id": "neet-s2-zoo-154",
    "subject": "Zoology",
    "section": "A",
    "yearTag": "NEET 2024",
    "chapterName": "Animal Kingdom - Annelida",
    "prompt": "In the aquatic annelid Nereis, lateral unjointed fleshy appendages that assist in swimming and respiration are called:",
    "options": [
      "Parapodia",
      "Setae",
      "Nephridia",
      "Radula"
    ],
    "correctAnswer": "1",
    "solutionSteps": [
      "Nereis possesses lateral muscular flaps called parapodia on each segment that serve as swimming paddles and vascularized respiratory organs."
    ],
    "hinglishMentorNote": "Nereis me swimming ke liye Parapodia hote hain.",
    "shortcutTrick": "Nereis = Parapodia."
  },
  {
    "id": "neet-s2-zoo-155",
    "subject": "Zoology",
    "section": "A",
    "yearTag": "NEET 2020",
    "chapterName": "Animal Kingdom - Mollusca",
    "prompt": "The file-like rasping organ present in the mouth of molluscs used for feeding is termed the:",
    "options": [
      "Radula",
      "Statocyst",
      "Mantle",
      "Ctenidium"
    ],
    "correctAnswer": "1",
    "solutionSteps": [
      "Molluscs have a rasping tongue-like chitinous organ called radula equipped with transverse teeth rows used to scrape food particles."
    ],
    "hinglishMentorNote": "Mollusca ke mouth me rasping organ Radula hota hai.",
    "shortcutTrick": "Mollusc rasping organ = Radula."
  },
  {
    "id": "neet-s2-zoo-156",
    "subject": "Zoology",
    "section": "A",
    "yearTag": "NEET 2022",
    "chapterName": "Animal Kingdom - Chordata Characteristics",
    "prompt": "Which of the following is a primary diagnostic hallmark present in all chordates at some stage of life?",
    "options": [
      "Dorsal hollow tubular nerve cord, notochord, and paired pharyngeal gill slits",
      "Ventral solid nerve cord",
      "Absence of post-anal tail",
      "Dorsal heart"
    ],
    "correctAnswer": "1",
    "solutionSteps": [
      "Chordates are characterized by: 1. Notochord, 2. Dorsal tubular nerve cord, 3. Pharyngeal gill slits, 4. Post-anal tail, and 5. Ventral heart."
    ],
    "hinglishMentorNote": "Chordates me nerve cord dorsal aur heart ventral hota hai (Non-chordates me opposite).",
    "shortcutTrick": "Chordate = Notochord + Dorsal hollow nerve cord + Pharyngeal slits."
  },
  {
    "id": "neet-s2-zoo-157",
    "subject": "Zoology",
    "section": "A",
    "yearTag": "NEET 2023",
    "chapterName": "Animal Kingdom - Aves",
    "prompt": "Pneumatic bones (long bones with hollow air cavities to reduce body weight for flight) are found in:",
    "options": [
      "Neophron (Vulture) and Columba (Pigeon)",
      "Macropus (Kangaroo)",
      "Balaenoptera (Whale)",
      "Bufo (Toad)"
    ],
    "correctAnswer": "1",
    "solutionSteps": [
      "Birds (Class Aves) possess light pneumatic bones connected with pulmonary air sacs, an essential adaptation for flight."
    ],
    "hinglishMentorNote": "Pneumatic (hollow air-filled) bones birds me paayi jaati hain.",
    "shortcutTrick": "Pneumatic bones = Birds (Aves)."
  },
  {
    "id": "neet-s2-zoo-158",
    "subject": "Zoology",
    "section": "A",
    "yearTag": "NEET 2021",
    "chapterName": "Structural Organisation - Cell Junctions",
    "prompt": "Cell junctions that prevent substances from leaking across an epithelial tissue layer are:",
    "options": [
      "Tight junctions",
      "Adhering junctions",
      "Gap junctions",
      "Hemidesmosomes"
    ],
    "correctAnswer": "1",
    "solutionSteps": [
      "Tight junctions fuse neighboring plasma membranes to prevent extracellular leakage. Gap junctions facilitate ion transfer; Adhering junctions cement cells."
    ],
    "hinglishMentorNote": "Leakage rokne ka kaam Tight junctions karte hain.",
    "shortcutTrick": "Prevent leakage = Tight junctions."
  },
  {
    "id": "neet-s2-zoo-159",
    "subject": "Zoology",
    "section": "A",
    "yearTag": "NEET 2024",
    "chapterName": "Animal Tissues - Areolar Tissue",
    "prompt": "Mast cells present in areolar loose connective tissue secrete which vasoactive inflammatory substances?",
    "options": [
      "Histamine, Heparin, and Serotonin",
      "Hemoglobin and Antibodies",
      "Insulin and Glucagon",
      "Pepsin and Rennin"
    ],
    "correctAnswer": "1",
    "solutionSteps": [
      "Mast cells synthesize and secrete histamine (vasodilator), serotonin (vasoconstrictor), and heparin (anticoagulant) during immune and allergic responses."
    ],
    "hinglishMentorNote": "Mast cells Histamine, Heparin aur Serotonin release karte hain.",
    "shortcutTrick": "Mast cells = Histamine, Heparin, Serotonin."
  },
  {
    "id": "neet-s2-zoo-160",
    "subject": "Zoology",
    "section": "A",
    "yearTag": "NEET 2023",
    "chapterName": "Frog Morphology & Anatomy",
    "prompt": "The cloaca in frogs is a common chamber into which which three body systems open?",
    "options": [
      "Alimentary canal, Urinary tract, and Reproductive tract",
      "Digestive tract and Respiratory tract only",
      "Excretory and circulatory systems",
      "Respiratory and endocrine systems"
    ],
    "correctAnswer": "1",
    "solutionSteps": [
      "The cloaca in amphibians is a single shared terminal opening receiving fecal waste from rectum, urine from ureters, and gametes from gonoducts."
    ],
    "hinglishMentorNote": "Cloaca me Digestive, Excretory aur Reproductive teeno open hote hain.",
    "shortcutTrick": "Frog cloaca = Alimentary + Urinary + Reproductive ducts."
  },
  {
    "id": "neet-s2-zoo-161",
    "subject": "Zoology",
    "section": "A",
    "yearTag": "NEET 2020",
    "chapterName": "Breathing - Mechanism of Inspiration",
    "prompt": "Normal inspiration in humans is initiated by the contraction of:",
    "options": [
      "Diaphragm and external intercostal muscles",
      "Internal intercostal muscles only",
      "Abdominal muscles",
      "Rib cage relaxation"
    ],
    "correctAnswer": "1",
    "solutionSteps": [
      "Contraction of diaphragm flattens it (increases thoracic volume antero-posteriorly). Contraction of external intercostals lifts ribs (increases dorso-ventrally), creating negative pressure."
    ],
    "hinglishMentorNote": "Inspiration me Diaphragm aur External intercostals contract hote hain.",
    "shortcutTrick": "Inspiration = Diaphragm & External intercostals contract."
  },
  {
    "id": "neet-s2-zoo-162",
    "subject": "Zoology",
    "section": "A",
    "yearTag": "NEET 2022",
    "chapterName": "CO2 Transport in Blood",
    "prompt": "The largest fraction (~70%) of carbon dioxide (CO2) is transported in human blood as:",
    "options": [
      "Bicarbonate ions (HCO3^-) dissolved in plasma",
      "Carbamino-hemoglobin",
      "Dissolved CO2 gas in plasma",
      "Carbonic acid"
    ],
    "correctAnswer": "1",
    "solutionSteps": [
      "70% of CO2 enters RBCs and is converted by carbonic anhydrase into HCO3^-, which exits into plasma.",
      "20-25% binds hemoglobin as carbamino-Hb; 7% dissolves directly in plasma."
    ],
    "hinglishMentorNote": "70% CO2 Bicarbonate ke roop me transport hota hai.",
    "shortcutTrick": "CO2 transport: 70% as Bicarbonate (HCO3^-)."
  },
  {
    "id": "neet-s2-zoo-163",
    "subject": "Zoology",
    "section": "A",
    "yearTag": "NEET 2024",
    "chapterName": "Blood Clotting Cascade",
    "prompt": "During blood coagulation, the conversion of inactive prothrombin into active thrombin requires the enzyme complex:",
    "options": [
      "Thrombokinase (prothrombinase) and Calcium ions (Ca2+)",
      "Fibrinase",
      "Rennin",
      "Heparinase"
    ],
    "correctAnswer": "1",
    "solutionSteps": [
      "Injured platelets release thromboplastin, forming thrombokinase complex which catalyzes conversion of prothrombin to thrombin in presence of essential Ca2+ ions."
    ],
    "hinglishMentorNote": "Prothrombin ko Thrombin me Thrombokinase aur Calcium ions convert karte hain.",
    "shortcutTrick": "Prothrombin -> Thrombin via Thrombokinase & Ca2+."
  },
  {
    "id": "neet-s2-zoo-164",
    "subject": "Zoology",
    "section": "A",
    "yearTag": "NEET 2021",
    "chapterName": "Circulation - Pacemaker SAN",
    "prompt": "The Sino-Atrial Node (SAN) is called the pacemaker of the human heart because it:",
    "options": [
      "Generates the maximum frequency of spontaneous action potentials (~70-75/min) and initiates heartbeat",
      "Transmits impulses to Purkinje fibers directly",
      "Pumps blood into aorta",
      "Contains heart valves"
    ],
    "correctAnswer": "1",
    "solutionSteps": [
      "SAN nodal tissue exhibits highest intrinsic rhythmicity (auto-rhythmic pacing of 70-75 bpm), governing the contraction cycle of atria and ventricles."
    ],
    "hinglishMentorNote": "SAN sabse zyada action potentials generate karta hai, isliye Pacemaker kahlata hai.",
    "shortcutTrick": "SAN = Pacemaker (70-75 action potentials/min)."
  },
  {
    "id": "neet-s2-zoo-165",
    "subject": "Zoology",
    "section": "A",
    "yearTag": "NEET 2023",
    "chapterName": "Circulation - CAD Atherosclerosis",
    "prompt": "Coronary Artery Disease (CAD), commonly termed atherosclerosis, is caused by the deposition of:",
    "options": [
      "Cholesterol, fat, calcium, and fibrous tissue narrowing the lumen of coronary arteries",
      "Excess glucose in veins",
      "Air bubbles in capillaries",
      "Bacterial toxins in heart valves"
    ],
    "correctAnswer": "1",
    "solutionSteps": [
      "Atherosclerosis involves plaque accumulation (cholesterol, lipoid deposits, calcium) in arterial tunica intima, restricting myocardial blood supply and causing angina or infarction."
    ],
    "hinglishMentorNote": "Atherosclerosis me arteries ke andar cholesterol aur calcium ki plaque jamti hai.",
    "shortcutTrick": "Atherosclerosis = Plaque (cholesterol & calcium) narrowing coronary arteries."
  },
  {
    "id": "neet-s2-zoo-166",
    "subject": "Zoology",
    "section": "A",
    "yearTag": "NEET 2020",
    "chapterName": "Excretion - PCT Function",
    "prompt": "In the mammalian nephron, approximately 70-80% of electrolytes and water, and virtually all glucose and amino acids, are reabsorbed in the:",
    "options": [
      "Proximal Convoluted Tubule (PCT)",
      "Loop of Henle",
      "Distal Convoluted Tubule (DCT)",
      "Collecting duct"
    ],
    "correctAnswer": "1",
    "solutionSteps": [
      "PCT is lined by simple cuboidal brush-border epithelium with dense microvilli, facilitating obligatory reabsorption of nearly all glucose, amino acids, and 70-80% NaCl and H2O."
    ],
    "hinglishMentorNote": "PCT brush border microvilli se lined hota hai aur 70-80% reabsorption akela karta hai.",
    "shortcutTrick": "70-80% reabsorption = PCT."
  },
  {
    "id": "neet-s2-zoo-167",
    "subject": "Zoology",
    "section": "A",
    "yearTag": "NEET 2022",
    "chapterName": "Excretion - Countercurrent Mechanism",
    "prompt": "The hyperosmotic medullary gradient (from 300 mOsmol/L in cortex to 1200 mOsmol/L in inner medulla) is maintained by the counter-current exchange between:",
    "options": [
      "Henle loop and Vasa recta",
      "PCT and DCT",
      "Bowman capsule and Glomerulus",
      "Ureter and Urinary bladder"
    ],
    "correctAnswer": "1",
    "solutionSteps": [
      "Proximity and counter-directional flow between hairpin loop of Henle and vasa recta, along with NaCl and urea recycling, build the medullary osmotic gradient for urine concentration."
    ],
    "hinglishMentorNote": "Countercurrent mechanism Henle loop aur Vasa recta ke beech operate karta hai.",
    "shortcutTrick": "Countercurrent = Henle loop & Vasa recta."
  },
  {
    "id": "neet-s2-zoo-168",
    "subject": "Zoology",
    "section": "A",
    "yearTag": "NEET 2024",
    "chapterName": "Excretion - ANF Mechanism",
    "prompt": "Atrial Natriuretic Factor (ANF) is secreted by atrial heart walls in response to high blood pressure, and functions to:",
    "options": [
      "Cause vasodilation and promote sodium excretion, thereby lowering blood pressure",
      "Constrict renal arterioles",
      "Stimulate renin release",
      "Increase aldosterone secretion"
    ],
    "correctAnswer": "1",
    "solutionSteps": [
      "ANF opposes RAAS; it dilates blood vessels, increases GFR, and promotes natriuresis (Na+ excretion) to reduce blood volume and pressure."
    ],
    "hinglishMentorNote": "ANF BP ko kam karta hai vasodilation karke (RAAS ka check mechanism).",
    "shortcutTrick": "ANF = Vasodilation & Lowers BP."
  },
  {
    "id": "neet-s2-zoo-169",
    "subject": "Zoology",
    "section": "A",
    "yearTag": "NEET 2021",
    "chapterName": "Muscle Contraction - Calcium Role",
    "prompt": "During skeletal muscle contraction, calcium ions released from sarcoplasmic reticulum bind directly to which regulatory protein?",
    "options": [
      "Troponin (specifically Troponin C)",
      "Tropomyosin",
      "Myosin head",
      "Actin active site"
    ],
    "correctAnswer": "1",
    "solutionSteps": [
      "Ca2+ binds to subunit Troponin C, inducing conformational displacement of tropomyosin off the active binding sites of actin filaments, enabling cross-bridge formation."
    ],
    "hinglishMentorNote": "Calcium Troponin se bind karta hai taaki actin par myosin sites khul sakein.",
    "shortcutTrick": "Ca2+ binds to Troponin C."
  },
  {
    "id": "neet-s2-zoo-170",
    "subject": "Zoology",
    "section": "A",
    "yearTag": "NEET 2023",
    "chapterName": "Locomotion - Girdles",
    "prompt": "The glenoid cavity of the pectoral girdle articulates with the head of which bone to form the shoulder joint?",
    "options": [
      "Humerus",
      "Femur",
      "Radius",
      "Clavicle"
    ],
    "correctAnswer": "1",
    "solutionSteps": [
      "The shallow glenoid cavity of scapula accommodates the head of the humerus, forming the multiaxial ball-and-socket shoulder joint."
    ],
    "hinglishMentorNote": "Shoulder joint: Glenoid cavity + Head of humerus. Hip joint: Acetabulum + Femur.",
    "shortcutTrick": "Glenoid cavity articulates with Humerus."
  },
  {
    "id": "neet-s2-zoo-171",
    "subject": "Zoology",
    "section": "A",
    "yearTag": "NEET 2020",
    "chapterName": "Neural System - Resting Potential",
    "prompt": "The resting membrane potential of an unexcited nerve axon (-70 mV) is actively maintained by the Na+/K+ ATPase pump which extrudes and imports:",
    "options": [
      "3 Na+ out for every 2 K+ pumped in",
      "2 Na+ out for 3 K+ in",
      "3 Na+ in for 2 K+ out",
      "1 Na+ out for 1 K+ in"
    ],
    "correctAnswer": "1",
    "solutionSteps": [
      "The electrogenic Na+/K+ ATPase consumes 1 ATP to transport 3 Na+ out of the axoplasm into ECF while bringing 2 K+ in, maintaining negative resting charge inside."
    ],
    "hinglishMentorNote": "3 Na+ bahar jaate hain aur 2 K+ andar aate hain (3 Na out, 2 K in).",
    "shortcutTrick": "Pump: 3 Na+ OUT / 2 K+ IN."
  },
  {
    "id": "neet-s2-zoo-172",
    "subject": "Zoology",
    "section": "A",
    "yearTag": "NEET 2022",
    "chapterName": "Brain - Hypothalamus",
    "prompt": "The center for controlling body temperature, urge for eating (hunger), and drinking (thirst) in the human brain is the:",
    "options": [
      "Hypothalamus",
      "Cerebellum",
      "Thalamus",
      "Medulla oblongata"
    ],
    "correctAnswer": "1",
    "solutionSteps": [
      "Hypothalamus contains neuroendocrine nuclei that act as the master thermostat of body temperature, osmoreceptors for thirst, and satiety centers for appetite."
    ],
    "hinglishMentorNote": "Hypothalamus body temperature, hunger aur thirst ka master center hai.",
    "shortcutTrick": "Temperature, hunger, thirst = Hypothalamus."
  },
  {
    "id": "neet-s2-zoo-173",
    "subject": "Zoology",
    "section": "A",
    "yearTag": "NEET 2024",
    "chapterName": "Endocrine - Thyroid Hormones",
    "prompt": "Thyroid hormones (T3 and T4) are essential for regulating which physiological parameters in humans?",
    "options": [
      "Basal Metabolic Rate (BMR) and erythropoiesis",
      "Blood calcium lowering only",
      "Glucose excretion in urine",
      "Blood clotting time"
    ],
    "correctAnswer": "1",
    "solutionSteps": [
      "Thyroxine controls basal metabolic rate, protein synthesis, body temperature, supports RBC formation (erythropoiesis), and maintains water-electrolyte balance."
    ],
    "hinglishMentorNote": "Thyroxine BMR (Basal Metabolic Rate) aur RBC production maintain karta hai.",
    "shortcutTrick": "Thyroid hormones = Regulate BMR & Erythropoiesis."
  },
  {
    "id": "neet-s2-zoo-174",
    "subject": "Zoology",
    "section": "A",
    "yearTag": "NEET 2021",
    "chapterName": "Endocrine - Fight or Flight",
    "prompt": "The emergency hormones (catecholamines) released from the adrenal medulla during stress (Fight-or-Flight) are:",
    "options": [
      "Adrenaline (Epinephrine) and Noradrenaline",
      "Cortisol and Aldosterone",
      "Glucagon and Insulin",
      "Calcitonin and PTH"
    ],
    "correctAnswer": "1",
    "solutionSteps": [
      "Adrenaline and noradrenaline secreted by chromaffin cells of adrenal medulla rapidly elevate heart rate, alertness, pupil dilation, and glycogenolysis during emergency stress."
    ],
    "hinglishMentorNote": "Adrenaline aur Noradrenaline emergency hormones hain jo fight or flight response dete hain.",
    "shortcutTrick": "Emergency / Fight-or-flight = Adrenaline & Noradrenaline."
  },
  {
    "id": "neet-s2-zoo-175",
    "subject": "Zoology",
    "section": "A",
    "yearTag": "NEET 2023",
    "chapterName": "Endocrine - Glucagon",
    "prompt": "Glucagon, a peptide hormone secreted by alpha-cells of the islets of Langerhans, acts to:",
    "options": [
      "Stimulate glycogenolysis and gluconeogenesis, raising blood glucose (hyperglycemic)",
      "Promote cellular glucose uptake",
      "Inhibit glucose release into blood",
      "Lower blood sugar"
    ],
    "correctAnswer": "1",
    "solutionSteps": [
      "Glucagon acts primarily on hepatocytes to stimulate glycogen breakdown (glycogenolysis) and synthesis from non-carbohydrate precursors (gluconeogenesis), raising blood sugar."
    ],
    "hinglishMentorNote": "Glucagon blood sugar badhata hai (hyperglycemic); Insulin ghata hai.",
    "shortcutTrick": "Glucagon = Hyperglycemic hormone."
  },
  {
    "id": "neet-s2-zoo-176",
    "subject": "Zoology",
    "section": "A",
    "yearTag": "NEET 2020",
    "chapterName": "Human Reproduction - Leydig Cells",
    "prompt": "In the male human testes, interstitial (Leydig) cells are stimulated by Luteinizing Hormone (LH) to synthesize and secrete:",
    "options": [
      "Androgens (chiefly Testosterone)",
      "Estrogen",
      "Progesterone",
      "Inhibin only"
    ],
    "correctAnswer": "1",
    "solutionSteps": [
      "LH binds to Leydig cells in the interstitial spaces between seminiferous tubules, stimulating steroidogenesis and release of testosterone."
    ],
    "hinglishMentorNote": "LH Leydig cells ko stimulate karke Testosterone banwata hai.",
    "shortcutTrick": "LH acts on Leydig cells -> Testosterone."
  },
  {
    "id": "neet-s2-zoo-177",
    "subject": "Zoology",
    "section": "A",
    "yearTag": "NEET 2022",
    "chapterName": "Human Reproduction - Sertoli Cells",
    "prompt": "Sertoli cells (nurse cells) in the seminiferous tubules are stimulated by FSH to:",
    "options": [
      "Provide structural and nutritional support to developing germ cells and secrete androgen binding protein (ABP)",
      "Synthesize testosterone directly",
      "Undergo meiotic division",
      "Phagocytose mature eggs"
    ],
    "correctAnswer": "1",
    "solutionSteps": [
      "Sertoli cells line seminiferous tubules, providing mechanical anchorage, metabolic nourishment, and fluid to maturing spermatozoa under FSH influence."
    ],
    "hinglishMentorNote": "Sertoli cells sperms ko nutrition dete hain (Nurse cells).",
    "shortcutTrick": "Sertoli cells = Nourish sperms (FSH stimulated)."
  },
  {
    "id": "neet-s2-zoo-178",
    "subject": "Zoology",
    "section": "A",
    "yearTag": "NEET 2024",
    "chapterName": "Human Reproduction - Oogenesis Arrest",
    "prompt": "In human females, primary oocytes enter Meiosis I during fetal development and remain arrested at which stage until puberty?",
    "options": [
      "Diplotene stage of Prophase I",
      "Metaphase II",
      "Anaphase I",
      "Telophase I"
    ],
    "correctAnswer": "1",
    "solutionSteps": [
      "Primary oocytes begin first meiotic division during embryonic life and undergo prolonged arrest at diplotene of prophase I until ovulation resumes meiotic progression post-puberty."
    ],
    "hinglishMentorNote": "Primary oocytes birth se puberty tak Diplotene of Prophase I me arrest rehte hain.",
    "shortcutTrick": "Primary oocyte arrest = Diplotene of Prophase I."
  },
  {
    "id": "neet-s2-zoo-179",
    "subject": "Zoology",
    "section": "A",
    "yearTag": "NEET 2021",
    "chapterName": "Human Reproduction - Corpus Luteum",
    "prompt": "Following ovulation, the collapsed Graafian follicle transforms into an endocrine structure called Corpus Luteum which secretes large amounts of:",
    "options": [
      "Progesterone",
      "Estrogen only",
      "FSH",
      "Luteinizing hormone"
    ],
    "correctAnswer": "1",
    "solutionSteps": [
      "Granulosa and theca cells luteinize to form corpus luteum, which secretes abundant progesterone essential for maintaining secretory uterine endometrium for pregnancy."
    ],
    "hinglishMentorNote": "Corpus luteum Progesterone banata hai endometrium ko maintain karne ke liye.",
    "shortcutTrick": "Corpus luteum = Progesterone."
  },
  {
    "id": "neet-s2-zoo-180",
    "subject": "Zoology",
    "section": "A",
    "yearTag": "NEET 2023",
    "chapterName": "Reproduction - Blastocyst Implantation",
    "prompt": "In human embryonic development, implantation into the uterine endometrium occurs at the stage of the:",
    "options": [
      "Blastocyst (featuring trophoblast and inner cell mass)",
      "Morula (8-16 cells)",
      "Gastrula",
      "Zygote"
    ],
    "correctAnswer": "1",
    "solutionSteps": [
      "The blastocyst enters uterus around day 5-7 post-fertilization; outer trophoblast cells adhere to and invade the endometrium, establishing implantation."
    ],
    "hinglishMentorNote": "Implantation Blastocyst stage par hoti hai.",
    "shortcutTrick": "Implantation stage = Blastocyst."
  },
  {
    "id": "neet-s2-zoo-181",
    "subject": "Zoology",
    "section": "A",
    "yearTag": "NEET 2020",
    "chapterName": "Reproduction - Parturition Reflex",
    "prompt": "The neuroendocrine reflex that induces child birth (parturition) is triggered by signals originating from:",
    "options": [
      "Fully developed fetus and the placenta (fetal ejection reflex)",
      "Maternal pituitary gland alone",
      "Ovary alone",
      "Maternal kidneys"
    ],
    "correctAnswer": "1",
    "solutionSteps": [
      "Signals for parturition originate from fully developed fetus and placenta inducing mild uterine contractions (fetal ejection reflex), which triggers maternal oxytocin release."
    ],
    "hinglishMentorNote": "Parturition reflex fetus aur placenta dono se initiate hota hai.",
    "shortcutTrick": "Parturition trigger = Fetus & Placenta."
  },
  {
    "id": "neet-s2-zoo-182",
    "subject": "Zoology",
    "section": "A",
    "yearTag": "NEET 2022",
    "chapterName": "Reproductive Health - Saheli",
    "prompt": "The once-a-week non-steroidal oral contraceptive pill \"Saheli\" was developed in India by scientists at:",
    "options": [
      "Central Drug Research Institute (CDRI), Lucknow",
      "AIIMS, New Delhi",
      "National Institute of Virology (NIV), Pune",
      "IISc, Bangalore"
    ],
    "correctAnswer": "1",
    "solutionSteps": [
      "Saheli (centchroman) is a selective estrogen receptor modulator developed by CDRI Lucknow; taken once a week with very few side effects."
    ],
    "hinglishMentorNote": "Saheli non-steroidal pill CDRI Lucknow ne develop ki thi.",
    "shortcutTrick": "Saheli = Non-steroidal weekly pill by CDRI Lucknow."
  },
  {
    "id": "neet-s2-zoo-183",
    "subject": "Zoology",
    "section": "A",
    "yearTag": "NEET 2024",
    "chapterName": "Evolution - Miller Urey Experiment",
    "prompt": "In their 1953 simulation experiment on chemical evolution, Stanley Miller and Harold Urey subjected which gas mixture to electric sparks?",
    "options": [
      "CH4, NH3, H2 (in 2:1:2 ratio) and water vapor at 800 deg C",
      "CO2, O2, N2 and water vapor",
      "CH4, O2, He at 100 deg C",
      "NH3, Cl2, H2 at 500 deg C"
    ],
    "correctAnswer": "1",
    "solutionSteps": [
      "Miller created primitive reducing atmosphere conditions in a closed flask containing CH4, NH3, H2, and water vapor at 800 deg C, successfully generating amino acids (glycine, alanine, aspartic acid)."
    ],
    "hinglishMentorNote": "Miller experiment me Methane, Ammonia, Hydrogen aur Water vapor the (Oxygen bilkul nahi thi!).",
    "shortcutTrick": "Miller gas mixture = CH4 + NH3 + H2 + H2O (reducing atmosphere)."
  },
  {
    "id": "neet-s2-zoo-184",
    "subject": "Zoology",
    "section": "A",
    "yearTag": "NEET 2021",
    "chapterName": "Evolution - Human Ancestors Cranial Capacity",
    "prompt": "The fossil hominid known as Homo habilis (\"handy man\") had a cranial capacity of approximately:",
    "options": [
      "650 - 800 cc",
      "900 cc",
      "1400 cc",
      "400 cc"
    ],
    "correctAnswer": "1",
    "solutionSteps": [
      "Homo habilis (first tool maker) had brain capacity of 650-800 cc and did not eat meat.",
      "Homo erectus had ~900 cc (ate meat); Neanderthal man had ~1400 cc."
    ],
    "hinglishMentorNote": "Homo habilis = 650-800 cc; Homo erectus = 900 cc; Neanderthal = 1400 cc.",
    "shortcutTrick": "Homo habilis = 650 - 800 cc."
  },
  {
    "id": "neet-s2-zoo-185",
    "subject": "Zoology",
    "section": "A",
    "yearTag": "NEET 2023",
    "chapterName": "Human Health - Interferons",
    "prompt": "Interferons are cytokine glycoproteins secreted by virus-infected cells that function to:",
    "options": [
      "Protect neighboring non-infected cells from viral infection",
      "Directly kill bacteria",
      "Neutralize snake venom",
      "Promote blood clotting"
    ],
    "correctAnswer": "1",
    "solutionSteps": [
      "Virus-infected host cells release Type I interferons (IFN-alpha, IFN-beta) which bind adjacent healthy cells, inducing antiviral proteins (AVPs) that block viral replication."
    ],
    "hinglishMentorNote": "Interferons cytokine barriers hain jo virus-infected cells se nikal kar dusre cells ko bachate hain.",
    "shortcutTrick": "Interferons = Protect non-infected cells from viruses."
  },
  {
    "id": "neet-s2-zoo-186",
    "subject": "Zoology",
    "section": "B",
    "yearTag": "NEET 2023",
    "chapterName": "Immunity - Active vs Passive",
    "prompt": "Administration of anti-tetanus serum (ATS) or anti-venom provides:",
    "options": [
      "Artificially acquired passive immunity",
      "Naturally acquired active immunity",
      "Artificially acquired active immunity",
      "Innate immunity"
    ],
    "correctAnswer": "1",
    "solutionSteps": [
      "Pre-formed antibodies administered for immediate protection confer artificial passive immunity."
    ],
    "hinglishMentorNote": "Pre-formed antibodies daalna Passive immunity hoti hai.",
    "shortcutTrick": "Anti-venom / ATS = Artificial Passive Immunity."
  },
  {
    "id": "neet-s2-zoo-187",
    "subject": "Zoology",
    "section": "B",
    "yearTag": "NEET 2023",
    "chapterName": "Autoimmune Diseases",
    "prompt": "Rheumatoid arthritis is categorized as an autoimmune disorder because:",
    "options": [
      "The body immune system attacks and damages self-antigens in synovial membranes of joints",
      "Bacterial toxins destroy cartilage",
      "Uric acid crystals precipitate in joints",
      "Calcium deficiency causes bone porosity"
    ],
    "correctAnswer": "1",
    "solutionSteps": [
      "Autoantibodies (Rheumatoid Factor) target self-immunoglobulins, causing chronic synovial inflammation."
    ],
    "hinglishMentorNote": "Rheumatoid arthritis autoimmune bimari hai jahan body apne hi joints par attack karti hai.",
    "shortcutTrick": "Rheumatoid arthritis = Autoimmune disease."
  },
  {
    "id": "neet-s2-zoo-188",
    "subject": "Zoology",
    "section": "B",
    "yearTag": "NEET 2023",
    "chapterName": "AIDS - Target Cells",
    "prompt": "Human Immunodeficiency Virus (HIV) selectively binds and progressively destroys which immune cells?",
    "options": [
      "Helper T-lymphocytes (CD4+ T cells)",
      "B-lymphocytes only",
      "Cytotoxic T-cells",
      "Erythrocytes"
    ],
    "correctAnswer": "1",
    "solutionSteps": [
      "HIV gp120 binds CD4 receptors on helper T-cells and macrophages, crippling cell-mediated and humoral immunity as CD4 count plummets."
    ],
    "hinglishMentorNote": "HIV Helper T-cells (CD4) ko destroy karta hai.",
    "shortcutTrick": "HIV attacks Helper T-cells (CD4+)."
  },
  {
    "id": "neet-s2-zoo-189",
    "subject": "Zoology",
    "section": "B",
    "yearTag": "NEET 2023",
    "chapterName": "Microbes - Cyclosporin A",
    "prompt": "The bioactive molecule Cyclosporin A, used as an indispensable immunosuppressive agent in organ transplant patients, is produced by the fungus:",
    "options": [
      "Trichoderma polysporum",
      "Monascus purpureus",
      "Aspergillus niger",
      "Penicillium notatum"
    ],
    "correctAnswer": "1",
    "solutionSteps": [
      "Trichoderma polysporum produces Cyclosporin A which suppresses cytotoxic T-cell activation, preventing organ graft rejection."
    ],
    "hinglishMentorNote": "Cyclosporin A Trichoderma polysporum se milta hai aur organ transplant me kaam aata hai.",
    "shortcutTrick": "Cyclosporin A = Trichoderma polysporum."
  },
  {
    "id": "neet-s2-zoo-190",
    "subject": "Zoology",
    "section": "B",
    "yearTag": "NEET 2023",
    "chapterName": "Microbes - Statins",
    "prompt": "Statins, used as blood cholesterol-lowering agents, act by competitively inhibiting HMG-CoA reductase and are extracted from the yeast:",
    "options": [
      "Monascus purpureus",
      "Saccharomyces cerevisiae",
      "Trichoderma",
      "Streptococcus"
    ],
    "correctAnswer": "1",
    "solutionSteps": [
      "Monascus purpureus yeast produces statins, which competitively inhibit the rate-limiting enzyme in cholesterol biosynthesis."
    ],
    "hinglishMentorNote": "Statins cholesterol kam karte hain aur Monascus purpureus se aate hain.",
    "shortcutTrick": "Statins = Monascus purpureus."
  },
  {
    "id": "neet-s2-zoo-191",
    "subject": "Zoology",
    "section": "B",
    "yearTag": "NEET 2023",
    "chapterName": "Animal Kingdom - Chondrichthyes Teeth",
    "prompt": "In cartilaginous fishes (sharks), teeth are modified:",
    "options": [
      "Placoid scales that are backwardly directed",
      "Cycloid scales",
      "Bony outgrowths",
      "Enamel organs"
    ],
    "correctAnswer": "1",
    "solutionSteps": [
      "Shark teeth are modified, backwardly pointed placoid scales embedded in jaws, continually replaced throughout life."
    ],
    "hinglishMentorNote": "Sharks ke daant modified placoid scales hote hain.",
    "shortcutTrick": "Shark teeth = Modified placoid scales."
  },
  {
    "id": "neet-s2-zoo-192",
    "subject": "Zoology",
    "section": "B",
    "yearTag": "NEET 2023",
    "chapterName": "Respiratory Volumes - Vital Capacity",
    "prompt": "Vital Capacity (VC) of human lungs is mathematically equal to:",
    "options": [
      "Inspiratory Reserve Volume + Tidal Volume + Expiratory Reserve Volume (IRV + TV + ERV)",
      "Tidal Volume + Residual Volume",
      "Total Lung Capacity - Tidal Volume",
      "Inspiratory Capacity + Residual Volume"
    ],
    "correctAnswer": "1",
    "solutionSteps": [
      "Vital Capacity is maximum volume of air that can be expired after forceful inspiration: VC = ERV + TV + IRV (~4500 mL)."
    ],
    "hinglishMentorNote": "VC = IRV + TV + ERV. Residual volume VC me nahi aata.",
    "shortcutTrick": "Vital Capacity = IRV + TV + ERV."
  },
  {
    "id": "neet-s2-zoo-193",
    "subject": "Zoology",
    "section": "B",
    "yearTag": "NEET 2023",
    "chapterName": "Heart Sounds",
    "prompt": "The first heart sound \"LUB\" is produced by the closure of which valves at the beginning of ventricular systole?",
    "options": [
      "Atrioventricular valves (Bicuspid and Tricuspid valves)",
      "Semilunar valves",
      "Aortic valve only",
      "Eustachian valve"
    ],
    "correctAnswer": "1",
    "solutionSteps": [
      "LUB (first sound) is caused by closure of AV valves during ventricular contraction. DUB (second sound) is caused by closure of semilunar valves during diastole."
    ],
    "hinglishMentorNote": "LUB = AV valves (Bicuspid/Tricuspid) band hona; DUB = Semilunar valves band hona.",
    "shortcutTrick": "1st sound LUB = AV valves close; 2nd sound DUB = Semilunar close."
  },
  {
    "id": "neet-s2-zoo-194",
    "subject": "Zoology",
    "section": "B",
    "yearTag": "NEET 2023",
    "chapterName": "Kidney Regulation - Renin Source",
    "prompt": "Renin is an enzyme synthesized and released into blood circulation specifically by:",
    "options": [
      "Juxtaglomerular (JG) cells of afferent arteriole",
      "Macula densa",
      "Podocytes",
      "Adrenal cortex"
    ],
    "correctAnswer": "1",
    "solutionSteps": [
      "JG cells in afferent arteriole wall synthesize and store renin, releasing it when renal perfusion pressure drops."
    ],
    "hinglishMentorNote": "Renin JG cells se release hota hai.",
    "shortcutTrick": "Renin released by JG cells."
  },
  {
    "id": "neet-s2-zoo-195",
    "subject": "Zoology",
    "section": "B",
    "yearTag": "NEET 2023",
    "chapterName": "Synapse Transmission",
    "prompt": "In an electrical synapse compared to a chemical synapse, impulse transmission is:",
    "options": [
      "Faster, across narrow gap junctions without neurotransmitters",
      "Slower, requiring acetylcholine",
      "Unidirectional only",
      "Dependent on calcium vesicles"
    ],
    "correctAnswer": "1",
    "solutionSteps": [
      "Electrical synapses have continuity through gap junctions (2 nm gap), conducting current directly and much faster than chemical synapses."
    ],
    "hinglishMentorNote": "Electrical synapse me gap junctions hote hain aur transmission chemical se fast hota hai.",
    "shortcutTrick": "Electrical synapse = Faster & Uses gap junctions."
  },
  {
    "id": "neet-s2-zoo-196",
    "subject": "Zoology",
    "section": "B",
    "yearTag": "NEET 2023",
    "chapterName": "Endocrine - Dwarfism & Acromegaly",
    "prompt": "Hypersecretion of Growth Hormone (GH) in adults after epiphyseal plate closure causes severe disfigurement of facial and extremity bones known as:",
    "options": [
      "Acromegaly",
      "Gigantism",
      "Cretinism",
      "Cushing syndrome"
    ],
    "correctAnswer": "1",
    "solutionSteps": [
      "In adults, hypersecretion of GH leads to thickening of facial bones, jaw (prognathism), hands, and feet (Acromegaly). Gigantism occurs in growing children."
    ],
    "hinglishMentorNote": "Adults me excess GH = Acromegaly; Bachpan me = Gigantism.",
    "shortcutTrick": "Excess GH in adults = Acromegaly."
  },
  {
    "id": "neet-s2-zoo-197",
    "subject": "Zoology",
    "section": "B",
    "yearTag": "NEET 2023",
    "chapterName": "Spermatogenesis - Hormonal Trigger",
    "prompt": "Spermiogenesis (transformation of non-motile spermatids into functional spermatozoa) is regulated by factors secreted by:",
    "options": [
      "Sertoli cells under the influence of FSH",
      "Leydig cells under LH",
      "Prostate gland",
      "Epididymis only"
    ],
    "correctAnswer": "1",
    "solutionSteps": [
      "FSH acts on Sertoli cells, inducing secretion of factors (such as androgen binding protein) that direct spermiogenesis."
    ],
    "hinglishMentorNote": "Spermiogenesis Sertoli cells aur FSH ke control me hota hai.",
    "shortcutTrick": "Spermiogenesis = Sertoli cells & FSH."
  },
  {
    "id": "neet-s2-zoo-198",
    "subject": "Zoology",
    "section": "B",
    "yearTag": "NEET 2023",
    "chapterName": "Reproduction - Capacitation",
    "prompt": "Capacitation of spermatozoa (removal of inhibitory glycoprotein coat and hyperactivation) occurs in the:",
    "options": [
      "Female reproductive tract (uterus and fallopian tubes)",
      "Epididymis",
      "Vas deferens",
      "Seminal vesicles"
    ],
    "correctAnswer": "1",
    "solutionSteps": [
      "Sperms undergo capacitation over 5-6 hours within secretions of female genital tract before acquiring acrosomal fertilizing capacity."
    ],
    "hinglishMentorNote": "Capacitation female reproductive tract ke andar hota hai.",
    "shortcutTrick": "Capacitation occurs in Female tract."
  },
  {
    "id": "neet-s2-zoo-199",
    "subject": "Zoology",
    "section": "B",
    "yearTag": "NEET 2023",
    "chapterName": "Contraception - MTP Legal Limit",
    "prompt": "Under the Medical Termination of Pregnancy (Amendment) Act 2021, the upper gestation limit for terminating pregnancy in special categories of vulnerable women is:",
    "options": [
      "Up to 24 weeks with opinion of two registered medical practitioners",
      "12 weeks only",
      "20 weeks",
      "Any gestation age without limit"
    ],
    "correctAnswer": "1",
    "solutionSteps": [
      "The 2021 MTP Amendment increased upper limit from 20 to 24 weeks for special vulnerable categories (rape survivors, incest, minors, disabled)."
    ],
    "hinglishMentorNote": "MTP amendment 2021 ke mutabiq special categories ke liye upper limit 24 weeks hai.",
    "shortcutTrick": "MTP upper limit for special cases = 24 weeks."
  },
  {
    "id": "neet-s2-zoo-200",
    "subject": "Zoology",
    "section": "B",
    "yearTag": "NEET 2023",
    "chapterName": "Evolution - Industrial Melanism Selection",
    "prompt": "The replacement of light-colored moths by dark melanic moths in polluted industrial regions of England is an example of which type of natural selection?",
    "options": [
      "Directional selection",
      "Stabilizing selection",
      "Disruptive selection",
      "Artificial selection"
    ],
    "correctAnswer": "1",
    "solutionSteps": [
      "Directional selection shifts the mean phenotype towards one extreme (melanic dark coloration) as environmental selective pressure changes."
    ],
    "hinglishMentorNote": "Ek extreme phenotype (dark) ka favor hona Directional selection kahlata hai.",
    "shortcutTrick": "Industrial melanism = Directional Selection."
  }
]
};
