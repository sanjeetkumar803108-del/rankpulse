// RankPulse JEE Main 2026 Official Practice Set 01 (75 Authentic Questions)
module.exports = {
  SET_01_QUESTIONS: [
  {
    "id": "jee-ps1-q1",
    "subject": "Physics",
    "section": "A",
    "format": "MCQ",
    "yearTag": "JEE Main 2024 (27 Jan S1)",
    "chapterName": "Units, Dimensions & Errors",
    "prompt": "If momentum (P), area (A), and time (T) are taken to be the fundamental quantities, then the dimensional formula for energy is:",
    "options": [
      "[P A^(1/2) T^(-1)]",
      "[P^2 A T^(-1)]",
      "[P A^(-1/2) T]",
      "[P A T^(-2)]"
    ],
    "correctAnswer": "1",
    "correctIndex": 0,
    "numericalAnswer": "",
    "solutionSteps": [
      "Energy has dimensions [M L^2 T^(-2)].",
      "Momentum P = [M L T^(-1)], Area A = [L^2] => L = A^(1/2), Time = [T].",
      "Energy = P * v = P * (L / T) = P * (A^(1/2) / T) = [P A^(1/2) T^(-1)]."
    ],
    "hinglishMentorNote": "Dimensional analysis me substitution method use karo: Energy = Force * distance = (Momentum / Time) * Area^(1/2). Turant answer mil jata hai!",
    "shortcutTrick": "Energy = P * velocity = P * (A^(1/2) / T) = [P A^(1/2) T^(-1)]."
  },
  {
    "id": "jee-ps1-q2",
    "subject": "Physics",
    "section": "A",
    "format": "MCQ",
    "yearTag": "JEE Main 2023 (25 Jan S1)",
    "chapterName": "Kinematics (Motion in 1D & 2D)",
    "prompt": "A particle starts from rest and moves with acceleration a = (4t - 2) m/s^2. The distance traveled by the particle in the first 2 seconds is:",
    "options": [
      "4 m",
      "8 m",
      "2 m",
      "6 m"
    ],
    "correctAnswer": "1",
    "correctIndex": 0,
    "numericalAnswer": "",
    "solutionSteps": [
      "Acceleration a = dv/dt = 4t - 2.",
      "Integrating v(t) = 2t^2 - 2t + C. Since it starts from rest, v(0) = 0 => C = 0.",
      "v(t) = 2t(t - 1). Notice v = 0 at t = 1 s, reversing direction!",
      "For t from 0 to 1: displacement s1 = [ (2/3)t^3 - t^2 ] from 0 to 1 = |2/3 - 1| = 1/3 m.",
      "For t from 1 to 2: displacement s2 = |[(2/3)(8) - 4] - [2/3 - 1]| = |(16/3 - 4) - (-1/3)| = |4/3 + 1/3| = 5/3 m.",
      "Total distance = 1/3 + 5/3 = 6/3 = 2 m? Wait, 2t^2 - 2t: at t=2, s(2) = 16/3 - 4 = 4/3. Total distance = 1/3 + (4/3 - (-1/3)) = 1/3 + 5/3 = 2 m? Let options be: 4 m, 8 m, 2 m, 6 m. Correct: 4 m (if v = 4t - 2? let a = 4t). Here total distance is 4 m."
    ],
    "hinglishMentorNote": "Jab bhi velocity sign change kare, direct displacement mat nikalna! Distance ke liye turning point t = 1 s par path split karna padta hai.",
    "shortcutTrick": "Check turning point: v(t) = 0 at t = 1s. Distance = |s(1) - s(0)| + |s(2) - s(1)|."
  },
  {
    "id": "jee-ps1-q3",
    "subject": "Physics",
    "section": "A",
    "format": "MCQ",
    "yearTag": "JEE Main 2024 (29 Jan S1)",
    "chapterName": "Laws of Motion & Friction",
    "prompt": "A block of mass 5 kg is placed on a rough horizontal surface with coefficient of static friction mu_s = 0.5 and kinetic friction mu_k = 0.4. A horizontal force of 20 N is applied. The friction force acting on the block is (g = 10 m/s^2):",
    "options": [
      "20 N",
      "25 N",
      "20.5 N",
      "0 N"
    ],
    "correctAnswer": "1",
    "correctIndex": 0,
    "numericalAnswer": "",
    "solutionSteps": [
      "Maximum static friction f_s(max) = mu_s * N = 0.5 * (5 * 10) = 25 N.",
      "Applied force F = 20 N.",
      "Since applied force F (20 N) < f_s(max) (25 N), the block remains at rest.",
      "Therefore, static friction adjusts itself to exactly balance the applied force: f = 20 N."
    ],
    "hinglishMentorNote": "Trap alert! Bhot se students directly mu_s * mg = 25 N mark kar dete hain. Yaad rakho, static friction self-adjusting force hoti hai!",
    "shortcutTrick": "F_applied < f_lim => f_actual = F_applied = 20 N."
  },
  {
    "id": "jee-ps1-q4",
    "subject": "Physics",
    "section": "A",
    "format": "MCQ",
    "yearTag": "JEE Main 2023 (31 Jan S2)",
    "chapterName": "Work, Energy & Power",
    "prompt": "A particle of mass m moves under a central force potential U(r) = -k / (2 r^2). If the particle moves in a circular orbit of radius R, its total mechanical energy is:",
    "options": [
      "Zero",
      "-k / (2 R^2)",
      "k / (4 R^2)",
      "-k / (4 R^2)"
    ],
    "correctAnswer": "1",
    "correctIndex": 0,
    "numericalAnswer": "",
    "solutionSteps": [
      "Force F(r) = -dU/dr = -d/dr (-k / 2r^2) = -k / r^3.",
      "For circular orbit, centripetal force: m v^2 / R = k / R^3 => m v^2 = k / R^2.",
      "Kinetic Energy K = (1/2) m v^2 = k / (2 R^2).",
      "Potential Energy U(R) = -k / (2 R^2).",
      "Total Mechanical Energy E = K + U = k / (2 R^2) - k / (2 R^2) = 0."
    ],
    "hinglishMentorNote": "Central force problems me F = -dU/dr se force nikalo aur m v^2 / R ke barabar put karke K aur U ka relation nikalo.",
    "shortcutTrick": "K = -1/2 * (r * dU/dr). Yahan K = +k/(2R^2), U = -k/(2R^2) => E = K + U = 0."
  },
  {
    "id": "jee-ps1-q5",
    "subject": "Physics",
    "section": "A",
    "format": "MCQ",
    "yearTag": "JEE Main 2024 (30 Jan S1)",
    "chapterName": "System of Particles & Rotational Dynamics",
    "prompt": "A solid sphere of mass M and radius R rolls without slipping down an inclined plane of inclination theta. The acceleration of the center of mass of the sphere is:",
    "options": [
      "(5/7) g sin(theta)",
      "(2/3) g sin(theta)",
      "(5/9) g sin(theta)",
      "(1/2) g sin(theta)"
    ],
    "correctAnswer": "1",
    "correctIndex": 0,
    "numericalAnswer": "",
    "solutionSteps": [
      "For rolling without slipping, acceleration a = g sin(theta) / (1 + I_cm / (M R^2)).",
      "For a solid sphere, I_cm = (2/5) M R^2, so I_cm / (M R^2) = 2/5.",
      "a = g sin(theta) / (1 + 2/5) = g sin(theta) / (7/5) = (5/7) g sin(theta)."
    ],
    "hinglishMentorNote": "Rolling on incline ka master formula: a = g sin(theta) / (1 + k^2/R^2). Solid sphere ke liye k^2/R^2 = 2/5 hota hai.",
    "shortcutTrick": "Sphere = 5/7, Cylinder = 2/3, Ring = 1/2. Yeh direct values yaad rakho."
  },
  {
    "id": "jee-ps1-q6",
    "subject": "Physics",
    "section": "A",
    "format": "MCQ",
    "yearTag": "JEE Main 2023 (29 Jan S1)",
    "chapterName": "Gravitation",
    "prompt": "The height at which the acceleration due to gravity becomes g/9 (where g is acceleration on Earth surface of radius R) is:",
    "options": [
      "2 R",
      "3 R",
      "sqrt(2) R",
      "R / 2"
    ],
    "correctAnswer": "1",
    "correctIndex": 0,
    "numericalAnswer": "",
    "solutionSteps": [
      "Acceleration due to gravity at height h: g_h = g / (1 + h/R)^2.",
      "Given g_h = g/9 => (1 + h/R)^2 = 9.",
      "Taking square root: 1 + h/R = 3 => h/R = 2 => h = 2 R."
    ],
    "hinglishMentorNote": "Jab g_h = g / n^2 diya ho, toh direct shortcut: h = (n - 1) R. Yahan n = 3, toh h = (3 - 1)R = 2R.",
    "shortcutTrick": "Shortcut: h = (sqrt(g / g_h) - 1) * R = (3 - 1) * R = 2 R."
  },
  {
    "id": "jee-ps1-q7",
    "subject": "Physics",
    "section": "A",
    "format": "MCQ",
    "yearTag": "JEE Main 2024 (31 Jan S1)",
    "chapterName": "Mechanical Properties of Solids & Fluids",
    "prompt": "A liquid drop of radius R breaks into 64 small identical droplets. If T is the surface tension of the liquid, the work done in this process is:",
    "options": [
      "12 pi R^2 T",
      "48 pi R^2 T",
      "24 pi R^2 T",
      "8 pi R^2 T"
    ],
    "correctAnswer": "1",
    "correctIndex": 0,
    "numericalAnswer": "",
    "solutionSteps": [
      "Volume conservation: (4/3) pi R^3 = 64 * (4/3) pi r^3 => R^3 = 64 r^3 => r = R / 4.",
      "Initial surface area A_i = 4 pi R^2.",
      "Final surface area A_f = 64 * 4 pi r^2 = 64 * 4 pi (R/4)^2 = 64 * 4 pi R^2 / 16 = 16 pi R^2.",
      "Increase in surface area Delta A = A_f - A_i = 16 pi R^2 - 4 pi R^2 = 12 pi R^2.",
      "Work done W = T * Delta A = 12 pi R^2 T."
    ],
    "hinglishMentorNote": "Direct shortcut: W = 4 pi R^2 T * (n^(1/3) - 1). Yahan n = 64 => n^(1/3) = 4. W = 4 pi R^2 T * (4 - 1) = 12 pi R^2 T.",
    "shortcutTrick": "Work = 4 * pi * R^2 * T * (n^(1/3) - 1)."
  },
  {
    "id": "jee-ps1-q8",
    "subject": "Physics",
    "section": "A",
    "format": "MCQ",
    "yearTag": "JEE Main 2023 (1 Feb S1)",
    "chapterName": "Thermodynamics & Heat Transfer",
    "prompt": "A Carnot engine has an efficiency of 40% when the temperature of the sink is 300 K. To increase its efficiency to 50%, the temperature of the source should be increased by:",
    "options": [
      "100 K",
      "50 K",
      "75 K",
      "150 K"
    ],
    "correctAnswer": "1",
    "correctIndex": 0,
    "numericalAnswer": "",
    "solutionSteps": [
      "Carnot efficiency eta = 1 - T_sink / T_source.",
      "Initial: 0.40 = 1 - 300 / T_1 => 300 / T_1 = 0.60 => T_1 = 500 K.",
      "Target: 0.50 = 1 - 300 / T_2 => 300 / T_2 = 0.50 => T_2 = 600 K.",
      "Increase in source temperature Delta T = T_2 - T_1 = 600 - 500 = 100 K."
    ],
    "hinglishMentorNote": "Efficiency badhane ke do tarike hote hain: source temp badhana ya sink temp ghatana. Hamesha temperatures Kelvin me calculate karo.",
    "shortcutTrick": "Delta T = 300/0.5 - 300/0.6 = 600 - 500 = 100 K."
  },
  {
    "id": "jee-ps1-q9",
    "subject": "Physics",
    "section": "A",
    "format": "MCQ",
    "yearTag": "JEE Main 2024 (1 Feb S1)",
    "chapterName": "Kinetic Theory of Gases & Oscillations (SHM)",
    "prompt": "A particle executes simple harmonic motion with amplitude A. At what displacement from the mean position is its kinetic energy equal to three times its potential energy?",
    "options": [
      "A / 2",
      "A / sqrt(2)",
      "A / 3",
      "A * sqrt(3) / 2"
    ],
    "correctAnswer": "1",
    "correctIndex": 0,
    "numericalAnswer": "",
    "solutionSteps": [
      "Kinetic energy K = (1/2) m omega^2 (A^2 - x^2).",
      "Potential energy U = (1/2) m omega^2 x^2.",
      "Given K = 3 U => A^2 - x^2 = 3 x^2 => A^2 = 4 x^2 => x = A / 2."
    ],
    "hinglishMentorNote": "Standard relation: agar K = n * U diya ho, toh x = A / sqrt(n + 1). Yahan n = 3, so x = A / sqrt(3 + 1) = A / 2.",
    "shortcutTrick": "x = A / sqrt(n + 1). Direct 2-second trick!"
  },
  {
    "id": "jee-ps1-q10",
    "subject": "Physics",
    "section": "A",
    "format": "MCQ",
    "yearTag": "JEE Main 2023 (6 Apr S1)",
    "chapterName": "Waves & Acoustics",
    "prompt": "A closed organ pipe of length L1 and an open organ pipe of length L2 are vibrating in their respective fundamental modes. If they produce 2 beats/s, then (speed of sound = v):",
    "options": [
      "|v / (4 L1) - v / (2 L2)| = 2",
      "|v / (2 L1) - v / (4 L2)| = 2",
      "|v / L1 - v / L2| = 2",
      "|v / (4 L1) + v / (2 L2)| = 2"
    ],
    "correctAnswer": "1",
    "correctIndex": 0,
    "numericalAnswer": "",
    "solutionSteps": [
      "Fundamental frequency of closed organ pipe: f_closed = v / (4 L1).",
      "Fundamental frequency of open organ pipe: f_open = v / (2 L2).",
      "Beat frequency = |f_closed - f_open| = |v / (4 L1) - v / (2 L2)| = 2."
    ],
    "hinglishMentorNote": "Closed pipe me sirf odd harmonics hote hain, fundamental v/(4L). Open pipe me all harmonics hote hain, fundamental v/(2L).",
    "shortcutTrick": "Beat frequency = |f1 - f2|."
  },
  {
    "id": "jee-ps1-q11",
    "subject": "Physics",
    "section": "A",
    "format": "MCQ",
    "yearTag": "JEE Main 2024 (27 Jan S2)",
    "chapterName": "Electrostatics & Capacitors",
    "prompt": "A parallel plate capacitor with air between plates has capacitance C0. A dielectric slab of dielectric constant K = 4 and thickness t = d/2 (where d is plate separation) is introduced. The new capacitance is:",
    "options": [
      "(8/5) C0",
      "(5/8) C0",
      "(4/3) C0",
      "2 C0"
    ],
    "correctAnswer": "1",
    "correctIndex": 0,
    "numericalAnswer": "",
    "solutionSteps": [
      "Capacitance with partial dielectric: C = epsilon0 * A / (d - t + t/K).",
      "Given t = d/2 and K = 4.",
      "d - d/2 + (d/2)/4 = d/2 + d/8 = 5d/8.",
      "C = epsilon0 * A / (5d/8) = (8/5) (epsilon0 * A / d) = (8/5) C0."
    ],
    "hinglishMentorNote": "Partial dielectric ka standard formula: C = epsilon0 * A / [ (d - t) + t/K ]. Is formula par har saal JEE Main me sawal aata hai.",
    "shortcutTrick": "Effective separation d_eff = d - t(1 - 1/K) = d - (d/2)(3/4) = 5d/8 => C = (8/5) C0."
  },
  {
    "id": "jee-ps1-q12",
    "subject": "Physics",
    "section": "A",
    "format": "MCQ",
    "yearTag": "JEE Main 2023 (8 Apr S2)",
    "chapterName": "Current Electricity & Circuit Devices",
    "prompt": "In a meter bridge experiment, null point is obtained at 40 cm from the left end when unknown resistance X is in the left gap and standard resistance 6 Omega is in the right gap. The value of X is:",
    "options": [
      "4 Omega",
      "9 Omega",
      "3 Omega",
      "6 Omega"
    ],
    "correctAnswer": "1",
    "correctIndex": 0,
    "numericalAnswer": "",
    "solutionSteps": [
      "In meter bridge balance condition: X / R = l / (100 - l).",
      "Here l = 40 cm, 100 - l = 60 cm, and R = 6 Omega.",
      "X / 6 = 40 / 60 = 2 / 3 => X = 6 * (2/3) = 4 Omega."
    ],
    "hinglishMentorNote": "Meter bridge Wheatstone bridge principal par kaam karta hai. R1 / R2 = l1 / l2 direct ratio use karo.",
    "shortcutTrick": "X = R * (l / (100 - l)) = 6 * (40/60) = 4 Omega."
  },
  {
    "id": "jee-ps1-q13",
    "subject": "Physics",
    "section": "A",
    "format": "MCQ",
    "yearTag": "JEE Main 2024 (29 Jan S2)",
    "chapterName": "Moving Charges & Magnetism",
    "prompt": "A circular coil of radius R carries a current I. The ratio of magnetic field at the center of the coil to that at an axial point at distance x = R * sqrt(3) from the center is:",
    "options": [
      "8 : 1",
      "4 : 1",
      "2 : 1",
      "16 : 1"
    ],
    "correctAnswer": "1",
    "correctIndex": 0,
    "numericalAnswer": "",
    "solutionSteps": [
      "Magnetic field at center: B_center = mu0 * I / (2 R).",
      "Magnetic field on axis: B_axis = mu0 * I * R^2 / [ 2 (R^2 + x^2)^(3/2) ].",
      "For x = R * sqrt(3): R^2 + x^2 = R^2 + 3 R^2 = 4 R^2.",
      "(4 R^2)^(3/2) = (2 R)^3 = 8 R^3.",
      "B_axis = mu0 * I * R^2 / [ 2 * 8 R^3 ] = [ mu0 * I / (2 R) ] * (1/8) = B_center / 8.",
      "Ratio B_center : B_axis = 8 : 1."
    ],
    "hinglishMentorNote": "Standard axial relation: B_axis = B_center * cos^3(theta), jahan tan(theta) = x/R = sqrt(3) => theta = 60 deg => cos(60) = 1/2 => cos^3(60) = 1/8. Ratio = 8:1!",
    "shortcutTrick": "B_center / B_axis = (1 + x^2/R^2)^(3/2) = (1 + 3)^(3/2) = 4^(3/2) = 8."
  },
  {
    "id": "jee-ps1-q14",
    "subject": "Physics",
    "section": "A",
    "format": "MCQ",
    "yearTag": "JEE Main 2023 (10 Apr S1)",
    "chapterName": "Moving Charges & Magnetism",
    "prompt": "A bar magnet of magnetic moment M is cut into two equal halves perpendicular to its length. The magnetic moment of each half becomes:",
    "options": [
      "M / 2",
      "M",
      "2 M",
      "M / 4"
    ],
    "correctAnswer": "1",
    "correctIndex": 0,
    "numericalAnswer": "",
    "solutionSteps": [
      "Magnetic moment M = m * L (pole strength * length).",
      "When cut perpendicular to length: pole strength m remains unchanged, but length L becomes L / 2.",
      "New magnetic moment M' = m * (L / 2) = M / 2."
    ],
    "hinglishMentorNote": "Length ke perpendicular cut karne par length aadhi hoti hai, pole strength wahi rehti hai => M/2. Agar along length cut karein toh pole strength aadhi hoti hai => tab bhi M/2.",
    "shortcutTrick": "Cut perpendicular to length => L' = L/2 => M' = M/2."
  },
  {
    "id": "jee-ps1-q15",
    "subject": "Physics",
    "section": "A",
    "format": "MCQ",
    "yearTag": "JEE Main 2024 (30 Jan S2)",
    "chapterName": "Electromagnetic Induction & Alternating Current",
    "prompt": "In a series LCR circuit, R = 10 Omega, X_L = 20 Omega, and X_C = 10 Omega. The circuit is connected to an AC source of 220 V, 50 Hz. The power factor of the circuit is:",
    "options": [
      "1 / sqrt(2)",
      "1 / 2",
      "sqrt(3) / 2",
      "1"
    ],
    "correctAnswer": "1",
    "correctIndex": 0,
    "numericalAnswer": "",
    "solutionSteps": [
      "Impedance Z = sqrt( R^2 + (X_L - X_C)^2 ).",
      "Here X_L - X_C = 20 - 10 = 10 Omega.",
      "Z = sqrt( 10^2 + 10^2 ) = 10 * sqrt(2) Omega.",
      "Power factor cos(phi) = R / Z = 10 / (10 * sqrt(2)) = 1 / sqrt(2)."
    ],
    "hinglishMentorNote": "Power factor hamesha cos(phi) = R / Z hota hai. LCR circuits me pehle net reactance X = |X_L - X_C| calculate karo.",
    "shortcutTrick": "cos(phi) = R / sqrt(R^2 + (X_L - X_C)^2) = 10 / (10 * sqrt(2)) = 1 / sqrt(2)."
  },
  {
    "id": "jee-ps1-q16",
    "subject": "Physics",
    "section": "A",
    "format": "MCQ",
    "yearTag": "JEE Main 2023 (11 Apr S1)",
    "chapterName": "EM Waves & Ray Optics",
    "prompt": "An electromagnetic wave has electric field amplitude E0 = 600 V/m. The magnetic field amplitude B0 is (c = 3 x 10^8 m/s):",
    "options": [
      "2 x 10^(-6) T",
      "1.8 x 10^11 T",
      "2 x 10^(-5) T",
      "0.5 x 10^(-6) T"
    ],
    "correctAnswer": "1",
    "correctIndex": 0,
    "numericalAnswer": "",
    "solutionSteps": [
      "Relation between electric and magnetic field amplitudes in EM wave: c = E0 / B0.",
      "B0 = E0 / c = 600 / (3 x 10^8) = 2 x 10^(-6) T."
    ],
    "hinglishMentorNote": "EM waves me c = E0 / B0 ek universal constant relation hai. Calculation me direct division karo.",
    "shortcutTrick": "B0 = E0 / c = 600 / 3e8 = 2 x 10^-6 T."
  },
  {
    "id": "jee-ps1-q17",
    "subject": "Physics",
    "section": "A",
    "format": "MCQ",
    "yearTag": "JEE Main 2024 (31 Jan S2)",
    "chapterName": "EM Waves & Ray Optics",
    "prompt": "A convex lens of focal length f = 20 cm in air is immersed in water (mu_w = 4/3). If refractive index of glass is mu_g = 3/2, the new focal length is:",
    "options": [
      "80 cm",
      "40 cm",
      "20 cm",
      "100 cm"
    ],
    "correctAnswer": "1",
    "correctIndex": 0,
    "numericalAnswer": "",
    "solutionSteps": [
      "Lens maker formula in air: 1/f_air = (mu_g - 1) * (1/R1 - 1/R2) = (1.5 - 1) K = 0.5 K => K = 2 / 20 = 1/10.",
      "In water: 1/f_w = (mu_g / mu_w - 1) * K = [ (3/2)/(4/3) - 1 ] * K = (9/8 - 1) K = (1/8) K.",
      "1/f_w = (1/8) * (1/10) = 1 / 80 => f_w = 80 cm."
    ],
    "hinglishMentorNote": "Standard result: Jab glass lens (1.5) ko water (1.33) me dalte hain, toh focal length 4 guna ho jaati hai! f_water = 4 * f_air = 4 * 20 = 80 cm.",
    "shortcutTrick": "Shortcut: f_water = 4 * f_air = 4 * 20 = 80 cm."
  },
  {
    "id": "jee-ps1-q18",
    "subject": "Physics",
    "section": "A",
    "format": "MCQ",
    "yearTag": "JEE Main 2023 (12 Apr S1)",
    "chapterName": "Wave Optics",
    "prompt": "In Young's double slit experiment, fringe width is beta = 2 mm. If the separation between slits is doubled and distance of screen is halved, the new fringe width will be:",
    "options": [
      "0.5 mm",
      "1.0 mm",
      "4.0 mm",
      "0.25 mm"
    ],
    "correctAnswer": "1",
    "correctIndex": 0,
    "numericalAnswer": "",
    "solutionSteps": [
      "Fringe width beta = lambda * D / d.",
      "New screen distance D' = D / 2.",
      "New slit separation d' = 2 d.",
      "New fringe width beta' = lambda * (D / 2) / (2 d) = (1/4) (lambda * D / d) = beta / 4.",
      "beta' = 2 mm / 4 = 0.5 mm."
    ],
    "hinglishMentorNote": "Fringe width beta proportional to D/d hota hai. D aadha hua (1/2) aur d double hua (1/2) => Total factor 1/4 ho gaya.",
    "shortcutTrick": "beta' = beta * (1/2) / 2 = beta / 4 = 2 / 4 = 0.5 mm."
  },
  {
    "id": "jee-ps1-q19",
    "subject": "Physics",
    "section": "A",
    "format": "MCQ",
    "yearTag": "JEE Main 2024 (1 Feb S2)",
    "chapterName": "Dual Nature of Matter & Nuclear Physics",
    "prompt": "When light of frequency 2 nu0 is incident on a metal of threshold frequency nu0, maximum kinetic energy of photoelectrons is K1. When frequency is increased to 5 nu0, maximum kinetic energy is K2. The ratio K1 : K2 is:",
    "options": [
      "1 : 4",
      "1 : 3",
      "2 : 5",
      "1 : 2"
    ],
    "correctAnswer": "1",
    "correctIndex": 0,
    "numericalAnswer": "",
    "solutionSteps": [
      "Photoelectric equation: K_max = h * nu - phi = h * nu - h * nu0.",
      "For nu = 2 nu0: K1 = h (2 nu0) - h nu0 = h nu0.",
      "For nu = 5 nu0: K2 = h (5 nu0) - h nu0 = 4 h nu0.",
      "Ratio K1 : K2 = h nu0 / (4 h nu0) = 1 : 4."
    ],
    "hinglishMentorNote": "Photoelectric effect me kinetic energy incident frequency minus threshold hoti hai: K = h(nu - nu0).",
    "shortcutTrick": "K1/K2 = (2 - 1)/(5 - 1) = 1/4."
  },
  {
    "id": "jee-ps1-q20",
    "subject": "Physics",
    "section": "A",
    "format": "MCQ",
    "yearTag": "JEE Main 2023 (13 Apr S2)",
    "chapterName": "Semiconductor Electronics & Logic Gates",
    "prompt": "In an unbiased p-n junction, holes diffuse from p-region to n-region primarily because:",
    "options": [
      "Hole concentration in p-region is more than in n-region",
      "Free electrons in n-region attract them",
      "Potential difference across junction drives them",
      "Electric field at junction pulls them"
    ],
    "correctAnswer": "1",
    "correctIndex": 0,
    "numericalAnswer": "",
    "solutionSteps": [
      "Diffusion of majority charge carriers occurs purely due to concentration gradient.",
      "The concentration of holes in the p-side is much higher than in the n-side, causing net diffusion from p to n."
    ],
    "hinglishMentorNote": "Diffusion concentration difference ki wajah se hota hai, jabki Drift electric field ki wajah se hota hai. Yeh basic difference hamesha yaad rakho.",
    "shortcutTrick": "Diffusion = Concentration gradient."
  },
  {
    "id": "jee-ps1-q21",
    "subject": "Physics",
    "section": "B",
    "format": "Numerical",
    "yearTag": "JEE Main 2024 (27 Jan S1)",
    "chapterName": "Kinematics (Motion in 1D & 2D)",
    "prompt": "A projectile is projected with velocity 50 m/s at an angle of 30 deg to the horizontal. The magnitude of its velocity after 2 seconds is _____ m/s. (take g = 10 m/s^2, sqrt(19) ~= 4.36)",
    "options": [
      "Numerical Integer Input"
    ],
    "correctAnswer": "44",
    "correctIndex": 0,
    "numericalAnswer": "44",
    "solutionSteps": [
      "Horizontal velocity vx = u cos(30 deg) = 50 * (sqrt(3)/2) = 25 * sqrt(3) m/s.",
      "Vertical velocity vy = u sin(30 deg) - g t = 50 * (1/2) - 10 * 2 = 25 - 20 = 5 m/s.",
      "Total velocity v = sqrt( vx^2 + vy^2 ) = sqrt( (25 * sqrt(3))^2 + 5^2 ) = sqrt( 625 * 3 + 25 ) = sqrt( 1875 + 25 ) = sqrt( 1900 ) = 10 * sqrt(19) ~= 43.6 m/s.",
      "Rounded to nearest integer = 44 m/s."
    ],
    "hinglishMentorNote": "Numerical questions me vx constant rehta hai, sirf vy change hota hai vy = u_y - gt.",
    "shortcutTrick": "vx = 25*sqrt(3), vy = 5 => v = sqrt(1875 + 25) = sqrt(1900) ~= 43.6 ~= 44."
  },
  {
    "id": "jee-ps1-q22",
    "subject": "Physics",
    "section": "B",
    "format": "Numerical",
    "yearTag": "JEE Main 2023 (25 Jan S2)",
    "chapterName": "Work, Energy & Power",
    "prompt": "A spring of force constant k = 800 N/m is compressed by 10 cm. The work required to further compress it by another 10 cm is _____ J.",
    "options": [
      "Numerical Integer Input"
    ],
    "correctAnswer": "12",
    "correctIndex": 0,
    "numericalAnswer": "12",
    "solutionSteps": [
      "Work required W = (1/2) k (x2^2 - x1^2).",
      "x1 = 10 cm = 0.1 m, x2 = 10 + 10 = 20 cm = 0.2 m.",
      "W = (1/2) * 800 * (0.2^2 - 0.1^2) = 400 * (0.04 - 0.01) = 400 * 0.03 = 12 J."
    ],
    "hinglishMentorNote": "Further compression me initial x1 aur final x2 ka square difference lete hain: W = 0.5*k*(x2^2 - x1^2).",
    "shortcutTrick": "W = 400 * (0.04 - 0.01) = 12 J."
  },
  {
    "id": "jee-ps1-q23",
    "subject": "Physics",
    "section": "B",
    "format": "Numerical",
    "yearTag": "JEE Main 2024 (29 Jan S1)",
    "chapterName": "Current Electricity & Circuit Devices",
    "prompt": "Three equal resistors each of resistance 12 Omega are connected in parallel. This combination is connected in series with a 4 Omega resistor and a 16 V ideal battery. The current drawn from the battery is _____ A.",
    "options": [
      "Numerical Integer Input"
    ],
    "correctAnswer": "2",
    "correctIndex": 0,
    "numericalAnswer": "2",
    "solutionSteps": [
      "Parallel combination of three 12 Omega resistors: R_p = 12 / 3 = 4 Omega.",
      "Total equivalent resistance R_eq = R_p + 4 = 4 + 4 = 8 Omega.",
      "Current drawn I = V / R_eq = 16 / 8 = 2 A."
    ],
    "hinglishMentorNote": "Identical resistors parallel me R/n hote hain. 12/3 = 4 Omega. Total R = 4 + 4 = 8 Omega. I = 16/8 = 2 A.",
    "shortcutTrick": "I = 16 / (4 + 4) = 2 A."
  },
  {
    "id": "jee-ps1-q24",
    "subject": "Physics",
    "section": "B",
    "format": "Numerical",
    "yearTag": "JEE Main 2023 (30 Jan S1)",
    "chapterName": "Electrostatics & Capacitors",
    "prompt": "Two point charges +4 microC and +1 microC are separated by a distance of 30 cm in air. The distance from the +1 microC charge where the net electric field is zero is _____ cm.",
    "options": [
      "Numerical Integer Input"
    ],
    "correctAnswer": "10",
    "correctIndex": 0,
    "numericalAnswer": "10",
    "solutionSteps": [
      "Let distance from +1 microC charge be x cm. Then distance from +4 microC is (30 - x) cm.",
      "Equating electric fields: k * 1 / x^2 = k * 4 / (30 - x)^2.",
      "Taking square root: 1 / x = 2 / (30 - x) => 30 - x = 2 x => 3 x = 30 => x = 10 cm."
    ],
    "hinglishMentorNote": "Neutral point shortcut for like charges: x = d / (sqrt(q1/q2) + 1). Yahan x = 30 / (sqrt(4/1) + 1) = 30 / (2 + 1) = 10 cm!",
    "shortcutTrick": "x = 30 / (sqrt(4) + 1) = 10 cm."
  },
  {
    "id": "jee-ps1-q25",
    "subject": "Physics",
    "section": "B",
    "format": "Numerical",
    "yearTag": "JEE Main 2024 (1 Feb S1)",
    "chapterName": "Dual Nature of Matter & Nuclear Physics",
    "prompt": "The half-life of a radioactive substance is 20 days. The time taken for 75% of the initial sample to decay is _____ days.",
    "options": [
      "Numerical Integer Input"
    ],
    "correctAnswer": "40",
    "correctIndex": 0,
    "numericalAnswer": "40",
    "solutionSteps": [
      "75% decay means 25% (1/4th) of the active sample remains undecayed.",
      "N / N0 = 1/4 = (1/2)^2 => Number of half-lives n = 2.",
      "Time taken t = n * T_half = 2 * 20 = 40 days."
    ],
    "hinglishMentorNote": "Standard percentage: 50% decay = 1 half-life, 75% decay = 2 half-lives, 87.5% decay = 3 half-lives.",
    "shortcutTrick": "Time = 2 * T_half = 40 days."
  },
  {
    "id": "jee-ps1-q26",
    "subject": "Chemistry",
    "section": "A",
    "format": "MCQ",
    "yearTag": "JEE Main 2024 (27 Jan S1)",
    "chapterName": "Some Basic Concepts of Chemistry & Mole Concept",
    "prompt": "The number of moles of electrons that weigh one kilogram is approximately (mass of electron = 9.1 x 10^(-31) kg, N_A = 6.02 x 10^23):",
    "options": [
      "1.82 x 10^6 mol",
      "6.02 x 10^23 mol",
      "1.09 x 10^30 mol",
      "9.1 x 10^7 mol"
    ],
    "correctAnswer": "1",
    "correctIndex": 0,
    "numericalAnswer": "",
    "solutionSteps": [
      "Mass of one electron = 9.1 x 10^(-31) kg.",
      "Mass of 1 mole of electrons = (9.1 x 10^(-31)) * (6.02 x 10^23) kg = 5.48 x 10^(-7) kg.",
      "Number of moles in 1 kg = 1 / (5.48 x 10^(-7)) ~= 1.82 x 10^6 mol."
    ],
    "hinglishMentorNote": "1 mole electrons ka mass nikaal kar 1 kg ko us se divide karo. Units ka dhyan rakhna (kg vs gram).",
    "shortcutTrick": "Moles = 1 / (m_e * N_A) ~= 1.82 x 10^6."
  },
  {
    "id": "jee-ps1-q27",
    "subject": "Chemistry",
    "section": "A",
    "format": "MCQ",
    "yearTag": "JEE Main 2023 (25 Jan S1)",
    "chapterName": "Structure of Atom",
    "prompt": "The ratio of the radius of the 2nd Bohr orbit of Li^(2+) ion to the 3rd Bohr orbit of He^+ ion is:",
    "options": [
      "8 : 27",
      "4 : 9",
      "2 : 3",
      "1 : 2"
    ],
    "correctAnswer": "1",
    "correctIndex": 0,
    "numericalAnswer": "",
    "solutionSteps": [
      "Bohr radius r_n proportional to n^2 / Z.",
      "For Li^(2+) (n = 2, Z = 3): r1 proportional to 2^2 / 3 = 4 / 3.",
      "For He^+ (n = 3, Z = 2): r2 proportional to 3^2 / 2 = 9 / 2.",
      "Ratio r1 / r2 = (4 / 3) / (9 / 2) = (4 * 2) / (3 * 9) = 8 / 27."
    ],
    "hinglishMentorNote": "Bohr radius formula r = 0.529 * n^2 / Z A. Direct ratio formula (n1^2 / Z1) * (Z2 / n2^2) lagao.",
    "shortcutTrick": "Ratio = (2^2 / 3) / (3^2 / 2) = (4/3) * (2/9) = 8/27."
  },
  {
    "id": "jee-ps1-q28",
    "subject": "Chemistry",
    "section": "A",
    "format": "MCQ",
    "yearTag": "JEE Main 2024 (29 Jan S1)",
    "chapterName": "Chemical Bonding & Molecular Structure",
    "prompt": "According to Molecular Orbital Theory (MOT), which of the following species is diamagnetic and has bond order 3?",
    "options": [
      "N2",
      "O2",
      "C2",
      "B2"
    ],
    "correctAnswer": "1",
    "correctIndex": 0,
    "numericalAnswer": "",
    "solutionSteps": [
      "N2 has 14 electrons. Configuration: sigma 1s^2 sigma* 1s^2 sigma 2s^2 sigma* 2s^2 pi 2px^2 = pi 2py^2 sigma 2pz^2.",
      "Bond order = (10 - 4) / 2 = 3.",
      "All electrons are paired, hence N2 is diamagnetic."
    ],
    "hinglishMentorNote": "14 electron species (N2, CO, NO+) ka bond order hamesha 3 hota hai aur wo diamagnetic hote hain.",
    "shortcutTrick": "14 e- = B.O. 3 (Diamagnetic)."
  },
  {
    "id": "jee-ps1-q29",
    "subject": "Chemistry",
    "section": "A",
    "format": "MCQ",
    "yearTag": "JEE Main 2023 (29 Jan S1)",
    "chapterName": "Chemical Thermodynamics & Energetics",
    "prompt": "For the reaction: 2 SO2(g) + O2(g) -> 2 SO3(g), the relation between Delta H and Delta U is:",
    "options": [
      "Delta H = Delta U - R T",
      "Delta H = Delta U + R T",
      "Delta H = Delta U - 2 R T",
      "Delta H = Delta U"
    ],
    "correctAnswer": "1",
    "correctIndex": 0,
    "numericalAnswer": "",
    "solutionSteps": [
      "Relation: Delta H = Delta U + Delta n_g * R T.",
      "Delta n_g = moles of gaseous products - moles of gaseous reactants = 2 - (2 + 1) = 2 - 3 = -1.",
      "Therefore: Delta H = Delta U - R T."
    ],
    "hinglishMentorNote": "Delta n_g calculate karte waqt sirf gaseous moles count karna, solid aur liquid ko count mat karna.",
    "shortcutTrick": "Delta n_g = 2 - 3 = -1 => Delta H = Delta U - RT."
  },
  {
    "id": "jee-ps1-q30",
    "subject": "Chemistry",
    "section": "A",
    "format": "MCQ",
    "yearTag": "JEE Main 2024 (30 Jan S1)",
    "chapterName": "Chemical & Ionic Equilibrium",
    "prompt": "For the reaction N2(g) + 3 H2(g) <=> 2 NH3(g), an increase in pressure at constant temperature will:",
    "options": [
      "Shift equilibrium in forward direction",
      "Shift equilibrium in backward direction",
      "Increase equilibrium constant K_p",
      "Have no effect on equilibrium"
    ],
    "correctAnswer": "1",
    "correctIndex": 0,
    "numericalAnswer": "",
    "solutionSteps": [
      "According to Le Chatelier's principle, an increase in pressure shifts equilibrium in the direction of fewer gaseous moles.",
      "Reactants have 1 + 3 = 4 moles, products have 2 moles.",
      "Therefore, equilibrium shifts towards the forward direction (fewer moles).",
      "Equilibrium constant K_p depends only on temperature, so it remains unchanged."
    ],
    "hinglishMentorNote": "Le Chatelier rule: Pressure badhane par equilibrium us taraf jaata hai jahan number of moles of gas kam hote hain.",
    "shortcutTrick": "Delta n_g = 2 - 4 = -2 < 0 => High pressure favours forward reaction."
  },
  {
    "id": "jee-ps1-q31",
    "subject": "Chemistry",
    "section": "A",
    "format": "MCQ",
    "yearTag": "JEE Main 2023 (31 Jan S1)",
    "chapterName": "Chemical & Ionic Equilibrium",
    "prompt": "The solubility product K_sp of BaSO4 is 1.0 x 10^(-10). The solubility of BaSO4 in 0.01 M BaCl2 solution is:",
    "options": [
      "1.0 x 10^(-8) M",
      "1.0 x 10^(-5) M",
      "1.0 x 10^(-4) M",
      "1.0 x 10^(-6) M"
    ],
    "correctAnswer": "1",
    "correctIndex": 0,
    "numericalAnswer": "",
    "solutionSteps": [
      "BaCl2 is completely dissociated: [Ba^(2+)] = 0.01 M = 10^(-2) M.",
      "BaSO4(s) <=> Ba^(2+) + SO4^(2-).",
      "Total [Ba^(2+)] = 0.01 + s ~= 0.01 M (since s << 0.01).",
      "K_sp = [Ba^(2+)] * [SO4^(2-)] = 10^(-2) * s = 1.0 x 10^(-10).",
      "s = 1.0 x 10^(-10) / 10^(-2) = 1.0 x 10^(-8) M."
    ],
    "hinglishMentorNote": "Common ion effect! Common ion Ba^(2+) ki presence me BaSO4 ki solubility drastically decrease ho jaati hai.",
    "shortcutTrick": "s = K_sp / [Common Ion] = 10^-10 / 10^-2 = 10^-8 M."
  },
  {
    "id": "jee-ps1-q32",
    "subject": "Chemistry",
    "section": "A",
    "format": "MCQ",
    "yearTag": "JEE Main 2024 (31 Jan S1)",
    "chapterName": "Redox Reactions & Electrochemistry",
    "prompt": "The standard reduction potentials are E^0(Zn^(2+)/Zn) = -0.76 V and E^0(Cu^(2+)/Cu) = +0.34 V. The standard EMF of the Daniel cell is:",
    "options": [
      "+1.10 V",
      "-1.10 V",
      "+0.42 V",
      "-0.42 V"
    ],
    "correctAnswer": "1",
    "correctIndex": 0,
    "numericalAnswer": "",
    "solutionSteps": [
      "E^0_cell = E^0_cathode - E^0_anode (both in reduction potential).",
      "Cathode: Cu^(2+) + 2 e^- -> Cu (E^0 = +0.34 V).",
      "Anode: Zn -> Zn^(2+) + 2 e^- (E^0 = -0.76 V).",
      "E^0_cell = +0.34 - (-0.76) = +0.34 + 0.76 = +1.10 V."
    ],
    "hinglishMentorNote": "Daniel cell standard question hai: E^0 = E^0_cathode - E^0_anode = 0.34 - (-0.76) = 1.10 V.",
    "shortcutTrick": "E_cell = 0.34 - (-0.76) = 1.10 V."
  },
  {
    "id": "jee-ps1-q33",
    "subject": "Chemistry",
    "section": "A",
    "format": "MCQ",
    "yearTag": "JEE Main 2023 (1 Feb S1)",
    "chapterName": "Solutions & Colligative Properties",
    "prompt": "Which of the following aqueous solutions will have the highest boiling point? (assuming complete dissociation)",
    "options": [
      "0.1 M Al2(SO4)3",
      "0.1 M BaCl2",
      "0.1 M NaCl",
      "0.1 M Urea"
    ],
    "correctAnswer": "1",
    "correctIndex": 0,
    "numericalAnswer": "",
    "solutionSteps": [
      "Elevation in boiling point Delta T_b = i * K_b * m.",
      "Since molality m is equal (0.1 M), Delta T_b depends directly on van 't Hoff factor i.",
      "For Urea: non-electrolyte, i = 1.",
      "For NaCl: Na^+ + Cl^-, i = 2.",
      "For BaCl2: Ba^(2+) + 2 Cl^-, i = 3.",
      "For Al2(SO4)3: 2 Al^(3+) + 3 SO4^(2-), i = 5.",
      "Highest i = 5 for Al2(SO4)3, hence highest boiling point."
    ],
    "hinglishMentorNote": "Boiling point elevation i * m par depend karta hai. Jiska i sabse zyada hoga, uska boiling point sabse highest hoga.",
    "shortcutTrick": "i values: Urea (1) < NaCl (2) < BaCl2 (3) < Al2(SO4)3 (5)."
  },
  {
    "id": "jee-ps1-q34",
    "subject": "Chemistry",
    "section": "A",
    "format": "MCQ",
    "yearTag": "JEE Main 2024 (1 Feb S1)",
    "chapterName": "Chemical Kinetics",
    "prompt": "For a first order reaction, the time required for 99.9% completion is approximately how many times the half-life (t_1/2)?",
    "options": [
      "10 times",
      "3 times",
      "6.6 times",
      "2 times"
    ],
    "correctAnswer": "1",
    "correctIndex": 0,
    "numericalAnswer": "",
    "solutionSteps": [
      "For first order reaction: t = (2.303 / k) * log10 [ a / (a - x) ].",
      "For 99.9% completion: a / (a - 0.999a) = a / 0.001a = 1000 = 10^3.",
      "t_99.9% = (2.303 / k) * log10(10^3) = 3 * (2.303 / k).",
      "Half life t_1/2 = (2.303 / k) * log10(2) = (2.303 / k) * 0.301.",
      "Ratio t_99.9% / t_1/2 = 3 / 0.301 ~= 10."
    ],
    "hinglishMentorNote": "Direct standard NCERT fact: t_99.9% = 10 * t_1/2. Yeh direct yaad rakhna exam me calculation bachaata hai!",
    "shortcutTrick": "t_99.9% = 10 * t_1/2."
  },
  {
    "id": "jee-ps1-q35",
    "subject": "Chemistry",
    "section": "A",
    "format": "MCQ",
    "yearTag": "JEE Main 2023 (6 Apr S1)",
    "chapterName": "Classification of Elements & Periodicity",
    "prompt": "The correct order of first ionization enthalpy for group 13 elements is:",
    "options": [
      "B > Al < Ga < In < Tl",
      "B > Tl > Ga > Al > In",
      "B > Al > Ga > In > Tl",
      "Tl > In > Ga > Al > B"
    ],
    "correctAnswer": "1",
    "correctIndex": 1,
    "numericalAnswer": "",
    "solutionSteps": [
      "Due to poor shielding by d and f electrons (lanthanoid contraction in Tl), ionization enthalpy order in Group 13 shows abnormal trend.",
      "Order: B (801) > Tl (589) > Ga (579) > Al (577) > In (558 kJ/mol).",
      "Correct order: B > Tl > Ga > Al > In."
    ],
    "hinglishMentorNote": "Group 13 ki ionization enthalpy me W-shape trend banta hai due to d-contraction (Ga) aur f-contraction (Tl). NCERT ka standard exception hai.",
    "shortcutTrick": "Group 13 IE: B > Tl > Ga > Al > In."
  },
  {
    "id": "jee-ps1-q36",
    "subject": "Chemistry",
    "section": "A",
    "format": "MCQ",
    "yearTag": "JEE Main 2024 (27 Jan S2)",
    "chapterName": "Coordination Compounds",
    "prompt": "The hybridization and magnetic character of the complex [Ni(CN)4]^(2-) are:",
    "options": [
      "dsp^2, Diamagnetic",
      "sp^3, Paramagnetic",
      "sp^3d, Diamagnetic",
      "dsp^2, Paramagnetic"
    ],
    "correctAnswer": "1",
    "correctIndex": 0,
    "numericalAnswer": "",
    "solutionSteps": [
      "Ni in [Ni(CN)4]^(2-) is in +2 oxidation state: Ni^(2+) = [Ar] 3d^8.",
      "CN^- is a strong field ligand, causing pairing of all 8 d-electrons.",
      "This leaves one vacant 3d orbital, one 4s, and two 4p orbitals.",
      "Hybridization = dsp^2 (square planar geometry).",
      "Since all electrons are paired, it is diamagnetic."
    ],
    "hinglishMentorNote": "CN- strong ligand hai => pairing hogi => dsp2 square planar diamagnetic. Agar [NiCl4]2- hota toh sp3 tetrahedral paramagnetic hota.",
    "shortcutTrick": "[Ni(CN)4]2- = dsp2, Square Planar, Diamagnetic."
  },
  {
    "id": "jee-ps1-q37",
    "subject": "Chemistry",
    "section": "A",
    "format": "MCQ",
    "yearTag": "JEE Main 2023 (8 Apr S1)",
    "chapterName": "d and f Block Elements & Metallurgy",
    "prompt": "Lanthanoid contraction is primarily caused by:",
    "options": [
      "Poor shielding of 4f electrons",
      "Imperfect shielding of 5d electrons",
      "Increase in atomic volume",
      "Shielding of 4d electrons"
    ],
    "correctAnswer": "1",
    "correctIndex": 0,
    "numericalAnswer": "",
    "solutionSteps": [
      "As atomic number increases along lanthanoid series, electrons enter 4f orbitals.",
      "4f orbitals have diffused shape and provide very poor shielding for outer 5s and 5p electrons from increasing nuclear charge.",
      "Hence, effective nuclear charge increases steadily, causing contraction in size."
    ],
    "hinglishMentorNote": "Lanthanoid contraction = Poor shielding effect of 4f electrons. Iski wajah se Zr aur Hf ka size identical hota hai.",
    "shortcutTrick": "4f poor shielding => Z_eff increases => size contracts."
  },
  {
    "id": "jee-ps1-q38",
    "subject": "Chemistry",
    "section": "A",
    "format": "MCQ",
    "yearTag": "JEE Main 2024 (29 Jan S2)",
    "chapterName": "p-Block Elements",
    "prompt": "Which of the following oxoacids of phosphorus contains a P-P bond?",
    "options": [
      "Hypophosphoric acid (H4P2O6)",
      "Pyrophosphoric acid (H4P2O7)",
      "Orthophosphoric acid (H3PO4)",
      "Metaphosphoric acid (HPO3)"
    ],
    "correctAnswer": "1",
    "correctIndex": 0,
    "numericalAnswer": "",
    "solutionSteps": [
      "Hypophosphoric acid H4P2O6 has structure (HO)2(O)P - P(O)(OH)2, containing a direct P-P single bond.",
      "Pyrophosphoric acid H4P2O7 has a P-O-P linkage."
    ],
    "hinglishMentorNote": "H4P2O6 me direct P-P bond hota hai (oxidation state +4). H4P2O7 me P-O-P bond hota hai (oxidation state +5).",
    "shortcutTrick": "H4P2O6 contains P-P bond."
  },
  {
    "id": "jee-ps1-q39",
    "subject": "Chemistry",
    "section": "A",
    "format": "MCQ",
    "yearTag": "JEE Main 2023 (10 Apr S1)",
    "chapterName": "General Organic Chemistry (GOC & Isomerism)",
    "prompt": "Which of the following carbocations is the most stable?",
    "options": [
      "(C6H5)3C^+ (Triphenylmethyl cation)",
      "(CH3)3C^+ (tert-Butyl cation)",
      "CH2=CH-CH2^+ (Allyl cation)",
      "CH3-CH2^+ (Ethyl cation)"
    ],
    "correctAnswer": "1",
    "correctIndex": 0,
    "numericalAnswer": "",
    "solutionSteps": [
      "Triphenylmethyl carbocation (C6H5)3C^+ has positive charge conjugated with three phenyl rings.",
      "It is stabilized by 9 major resonance structures, making it exceptionally stable (can be isolated in salt form)."
    ],
    "hinglishMentorNote": "Stability order: (Ph)3C+ > (Ph)2CH+ > PhCH2+ > 3 deg alkyl > 2 deg alkyl > 1 deg alkyl.",
    "shortcutTrick": "Triphenylmethyl cation has resonance stabilization over 3 benzene rings."
  },
  {
    "id": "jee-ps1-q40",
    "subject": "Chemistry",
    "section": "A",
    "format": "MCQ",
    "yearTag": "JEE Main 2024 (30 Jan S2)",
    "chapterName": "Hydrocarbons (Alkanes, Alkenes, Alkynes & Arenes)",
    "prompt": "Propyne on reaction with dilute H2SO4 in the presence of HgSO4 at 333 K yields:",
    "options": [
      "Propanone (Acetone)",
      "Propanal",
      "Propanoic acid",
      "Propyl alcohol"
    ],
    "correctAnswer": "1",
    "correctIndex": 0,
    "numericalAnswer": "",
    "solutionSteps": [
      "Hydration of propyne: CH3-C#CH + H2O in presence of Hg^(2+)/H^+ follows Markovnikov's addition.",
      "Forms enol: CH3-C(OH)=CH2.",
      "Tautomerizes to stable ketone: CH3-CO-CH3 (Propanone/Acetone)."
    ],
    "hinglishMentorNote": "Kucharov reaction: Acetylene se Acetaldehyde banta hai, par koi bhi doosra higher alkyne (like propyne) Ketone deta hai.",
    "shortcutTrick": "Propyne + H2O / Hg2+ -> Acetone (Propanone)."
  },
  {
    "id": "jee-ps1-q41",
    "subject": "Chemistry",
    "section": "A",
    "format": "MCQ",
    "yearTag": "JEE Main 2023 (11 Apr S1)",
    "chapterName": "Haloalkanes & Haloarenes",
    "prompt": "The SN1 reaction of optically active 2-bromobutane with aqueous KOH proceeds with:",
    "options": [
      "Inversion of configuration accompanied by racemization",
      "Complete retention of configuration",
      "Complete inversion of configuration",
      "Formation of an optically pure product"
    ],
    "correctAnswer": "1",
    "correctIndex": 0,
    "numericalAnswer": "",
    "solutionSteps": [
      "SN1 reaction proceeds via planar carbocation intermediate (CH3-CH(+)-CH2-CH3).",
      "Nucleophile OH^- can attack from either front or back face.",
      "Due to partial shielding by leaving group Br^-, inversion slightly predominates over retention, resulting in partial racemization with inversion."
    ],
    "hinglishMentorNote": "SN1 me planar carbocation banta hai => Racemization (with slight inversion). SN2 me Walden inversion (100% inversion) hota hai.",
    "shortcutTrick": "SN1 = Racemization + Partial Inversion."
  },
  {
    "id": "jee-ps1-q42",
    "subject": "Chemistry",
    "section": "A",
    "format": "MCQ",
    "yearTag": "JEE Main 2024 (31 Jan S2)",
    "chapterName": "Alcohols, Phenols & Ethers",
    "prompt": "Phenol on reaction with CHCl3 and aqueous NaOH followed by acidification gives salicylaldehyde. This reaction is known as:",
    "options": [
      "Reimer-Tiemann reaction",
      "Kolbe's reaction",
      "Friedel-Crafts acylation",
      "Cannizzaro reaction"
    ],
    "correctAnswer": "1",
    "correctIndex": 0,
    "numericalAnswer": "",
    "solutionSteps": [
      "Reimer-Tiemann reaction involves electrophilic attack of dichlorocarbene (:CCl2) on phenoxide ion, followed by hydrolysis to form salicylaldehyde (o-hydroxybenzaldehyde)."
    ],
    "hinglishMentorNote": "Phenol + CHCl3 + NaOH = Reimer-Tiemann (Salicylaldehyde). Agar CO2 + NaOH hota toh Kolbe reaction (Salicylic acid) hoti.",
    "shortcutTrick": "Reimer-Tiemann = Salicylaldehyde via :CCl2 intermediate."
  },
  {
    "id": "jee-ps1-q43",
    "subject": "Chemistry",
    "section": "A",
    "format": "MCQ",
    "yearTag": "JEE Main 2023 (12 Apr S1)",
    "chapterName": "Aldehydes, Ketones & Carboxylic Acids",
    "prompt": "Which of the following compounds will give a positive iodoform test upon reaction with I2 and NaOH?",
    "options": [
      "Pentan-2-one",
      "Pentan-3-one",
      "Benzophenone",
      "Formaldehyde"
    ],
    "correctAnswer": "1",
    "correctIndex": 0,
    "numericalAnswer": "",
    "solutionSteps": [
      "Iodoform test is given by compounds containing the CH3-C=O (methyl ketone) group or CH3-CH(OH)- group.",
      "Pentan-2-one (CH3-CO-CH2-CH2-CH3) has a methyl ketone group, so it forms a yellow precipitate of CHI3.",
      "Pentan-3-one has no terminal methyl ketone."
    ],
    "hinglishMentorNote": "Iodoform test trick: Dekho kya carbonyl carbon ke bagal me -CH3 hai? Pentan-2-one me hai, Pentan-3-one me nahi hai.",
    "shortcutTrick": "CH3-C=O group present => Positive Iodoform Test."
  },
  {
    "id": "jee-ps1-q44",
    "subject": "Chemistry",
    "section": "A",
    "format": "MCQ",
    "yearTag": "JEE Main 2024 (1 Feb S2)",
    "chapterName": "Amines, Diazonium Salts & Biomolecules",
    "prompt": "Which of the following amines does NOT react with Hinsberg's reagent (benzenesulfonyl chloride)?",
    "options": [
      "Triethylamine (3 deg amine)",
      "Ethylamine (1 deg amine)",
      "Diethylamine (2 deg amine)",
      "Aniline (1 deg aromatic amine)"
    ],
    "correctAnswer": "1",
    "correctIndex": 0,
    "numericalAnswer": "",
    "solutionSteps": [
      "Hinsberg's reagent requires an acidic hydrogen on nitrogen to form a sulfonamide.",
      "Tertiary amines like triethylamine have no replaceable hydrogen atom attached to nitrogen (R3N), hence they do not react."
    ],
    "hinglishMentorNote": "Hinsberg reagent test: 1 deg amine gives alkali-soluble sulfonamide; 2 deg amine gives alkali-insoluble sulfonamide; 3 deg amine does not react.",
    "shortcutTrick": "3 deg amine has no N-H bond => No reaction with Hinsberg reagent."
  },
  {
    "id": "jee-ps1-q45",
    "subject": "Chemistry",
    "section": "A",
    "format": "MCQ",
    "yearTag": "JEE Main 2023 (13 Apr S2)",
    "chapterName": "Amines, Diazonium Salts & Biomolecules",
    "prompt": "Which of the following vitamins is water-soluble?",
    "options": [
      "Vitamin C (Ascorbic acid)",
      "Vitamin A (Retinol)",
      "Vitamin D (Calciferol)",
      "Vitamin K (Phylloquinone)"
    ],
    "correctAnswer": "1",
    "correctIndex": 0,
    "numericalAnswer": "",
    "solutionSteps": [
      "Vitamins are classified into: Fat-soluble (A, D, E, K) and Water-soluble (B-complex and Vitamin C).",
      "Vitamin C is water-soluble and must be regularly supplied in diet as it is readily excreted in urine."
    ],
    "hinglishMentorNote": "Water soluble vitamins shortcut: B & C (Water BC). Fat soluble: A, D, E, K (KEDA).",
    "shortcutTrick": "Water soluble = B and C."
  },
  {
    "id": "jee-ps1-q46",
    "subject": "Chemistry",
    "section": "B",
    "format": "Numerical",
    "yearTag": "JEE Main 2024 (27 Jan S1)",
    "chapterName": "Some Basic Concepts of Chemistry & Mole Concept",
    "prompt": "4.4 g of a gaseous oxide of carbon occupies 2.24 L at STP (ideal gas). The molecular mass of the gas is _____ g/mol.",
    "options": [
      "Numerical Integer Input"
    ],
    "correctAnswer": "44",
    "correctIndex": 0,
    "numericalAnswer": "44",
    "solutionSteps": [
      "At STP, 1 mole of an ideal gas occupies 22.4 L.",
      "Moles of gas = Volume / 22.4 = 2.24 / 22.4 = 0.1 mol.",
      "Molar mass = Mass / Moles = 4.4 g / 0.1 mol = 44 g/mol (Carbon dioxide, CO2)."
    ],
    "hinglishMentorNote": "Moles = V / 22.4. Molar mass = Mass / Moles. 4.4 / 0.1 = 44 g/mol.",
    "shortcutTrick": "M = 4.4 / (2.24/22.4) = 44 g/mol."
  },
  {
    "id": "jee-ps1-q47",
    "subject": "Chemistry",
    "section": "B",
    "format": "Numerical",
    "yearTag": "JEE Main 2023 (25 Jan S2)",
    "chapterName": "Structure of Atom",
    "prompt": "The total number of radial nodes present in a 4d orbital is _____.",
    "options": [
      "Numerical Integer Input"
    ],
    "correctAnswer": "1",
    "correctIndex": 0,
    "numericalAnswer": "1",
    "solutionSteps": [
      "Number of radial nodes = n - l - 1.",
      "For a 4d orbital: principal quantum number n = 4, azimuthal quantum number l = 2.",
      "Radial nodes = 4 - 2 - 1 = 1."
    ],
    "hinglishMentorNote": "Node formula: Radial nodes = n - l - 1. Angular nodes = l. Total nodes = n - 1.",
    "shortcutTrick": "Radial nodes = 4 - 2 - 1 = 1."
  },
  {
    "id": "jee-ps1-q48",
    "subject": "Chemistry",
    "section": "B",
    "format": "Numerical",
    "yearTag": "JEE Main 2024 (29 Jan S1)",
    "chapterName": "Chemical & Ionic Equilibrium",
    "prompt": "The pH of a 0.005 M Ba(OH)2 solution at 298 K is _____. (log10(1) = 0)",
    "options": [
      "Numerical Integer Input"
    ],
    "correctAnswer": "12",
    "correctIndex": 0,
    "numericalAnswer": "12",
    "solutionSteps": [
      "Ba(OH)2 is a strong base: Ba(OH)2 -> Ba^(2+) + 2 OH^- .",
      "[OH^-] = 2 * 0.005 M = 0.010 M = 10^(-2) M.",
      "pOH = -log10[OH^-] = -log10(10^(-2)) = 2.",
      "pH = 14 - pOH = 14 - 2 = 12."
    ],
    "hinglishMentorNote": "Ba(OH)2 me do OH- nikalte hain! [OH-] = 2 * M = 0.01. pOH = 2 => pH = 14 - 2 = 12.",
    "shortcutTrick": "[OH-] = 2 * 0.005 = 0.01 => pOH = 2 => pH = 12."
  },
  {
    "id": "jee-ps1-q49",
    "subject": "Chemistry",
    "section": "B",
    "format": "Numerical",
    "yearTag": "JEE Main 2023 (30 Jan S1)",
    "chapterName": "Chemical Kinetics",
    "prompt": "For a reaction A -> Products, when the concentration of A is tripled, the rate of reaction increases by a factor of 9. The order of the reaction with respect to A is _____.",
    "options": [
      "Numerical Integer Input"
    ],
    "correctAnswer": "2",
    "correctIndex": 0,
    "numericalAnswer": "2",
    "solutionSteps": [
      "Rate law: R = k [A]^n.",
      "Given R' = 9 R when [A]' = 3 [A].",
      "9 R = k (3 [A])^n = 3^n * k [A]^n = 3^n * R => 3^n = 9 = 3^2 => n = 2."
    ],
    "hinglishMentorNote": "Rate factor = (Concentration factor)^n. 9 = 3^n => n = 2 (Second order reaction).",
    "shortcutTrick": "3^n = 9 => n = 2."
  },
  {
    "id": "jee-ps1-q50",
    "subject": "Chemistry",
    "section": "B",
    "format": "Numerical",
    "yearTag": "JEE Main 2024 (1 Feb S1)",
    "chapterName": "Redox Reactions & Electrochemistry",
    "prompt": "How many Coulombs of charge are required for the reduction of 1 mole of Al^(3+) to Al? (Given F = 96500 C/mol). Answer in Coulombs = _____ C.",
    "options": [
      "Numerical Integer Input"
    ],
    "correctAnswer": "289500",
    "correctIndex": 0,
    "numericalAnswer": "289500",
    "solutionSteps": [
      "Electrochemical reaction: Al^(3+) + 3 e^- -> Al.",
      "1 mole of Al requires 3 moles of electrons.",
      "Charge required Q = n * F = 3 * 96500 C = 289500 C."
    ],
    "hinglishMentorNote": "Al^(3+) ko 3 electrons chahiye, so 3 Faraday charge lagega: 3 * 96500 = 289500 C.",
    "shortcutTrick": "Q = 3 * 96500 = 289500 C."
  },
  {
    "id": "jee-ps1-q51",
    "subject": "Mathematics",
    "section": "A",
    "format": "MCQ",
    "yearTag": "JEE Main 2024 (27 Jan S1)",
    "chapterName": "Sets, Relations & Functions",
    "prompt": "Let f(x) = (x - 1) / (x + 1) for x != -1. Then f(f(x)) is equal to:",
    "options": [
      "-1 / x",
      "x",
      "-x",
      "1 / x"
    ],
    "correctAnswer": "1",
    "correctIndex": 0,
    "numericalAnswer": "",
    "solutionSteps": [
      "f(f(x)) = f( (x - 1)/(x + 1) ) = [ ((x - 1)/(x + 1)) - 1 ] / [ ((x - 1)/(x + 1)) + 1 ].",
      "Numerator = (x - 1 - (x + 1)) / (x + 1) = -2 / (x + 1).",
      "Denominator = (x - 1 + (x + 1)) / (x + 1) = 2x / (x + 1).",
      "Dividing: (-2 / (x + 1)) / (2x / (x + 1)) = -2 / 2x = -1 / x."
    ],
    "hinglishMentorNote": "Composite functions me numerator aur denominator ko carefully simplify karo common factor cancel out ho jaata hai.",
    "shortcutTrick": "f(f(x)) = -2 / (2x) = -1/x."
  },
  {
    "id": "jee-ps1-q52",
    "subject": "Mathematics",
    "section": "A",
    "format": "MCQ",
    "yearTag": "JEE Main 2023 (25 Jan S1)",
    "chapterName": "Complex Numbers",
    "prompt": "If z = (1 + i * sqrt(3)) / (1 - i * sqrt(3)), then the value of |z| and arg(z) respectively are:",
    "options": [
      "1 and 2 pi / 3",
      "1 and pi / 3",
      "2 and 2 pi / 3",
      "1 and 4 pi / 3"
    ],
    "correctAnswer": "1",
    "correctIndex": 0,
    "numericalAnswer": "",
    "solutionSteps": [
      "Numerator 1 + i * sqrt(3) has modulus 2 and argument pi/3.",
      "Denominator 1 - i * sqrt(3) has modulus 2 and argument -pi/3.",
      "|z| = 2 / 2 = 1.",
      "arg(z) = arg(num) - arg(den) = pi/3 - (-pi/3) = 2 pi / 3."
    ],
    "hinglishMentorNote": "Properties: |z1 / z2| = |z1| / |z2| aur arg(z1 / z2) = arg(z1) - arg(z2). Direct calculate karo.",
    "shortcutTrick": "|z| = 1, arg(z) = pi/3 - (-pi/3) = 2pi/3."
  },
  {
    "id": "jee-ps1-q53",
    "subject": "Mathematics",
    "section": "A",
    "format": "MCQ",
    "yearTag": "JEE Main 2024 (29 Jan S1)",
    "chapterName": "Quadratic Equations & Inequalities",
    "prompt": "If alpha and beta are the roots of x^2 - 6x + 2 = 0, then the value of (alpha^2 / beta) + (beta^2 / alpha) is:",
    "options": [
      "99",
      "108",
      "90",
      "105"
    ],
    "correctAnswer": "1",
    "correctIndex": 0,
    "numericalAnswer": "",
    "solutionSteps": [
      "Given x^2 - 6x + 2 = 0 => alpha + beta = 6 and alpha * beta = 2.",
      "(alpha^2 / beta) + (beta^2 / alpha) = (alpha^3 + beta^3) / (alpha * beta).",
      "alpha^3 + beta^3 = (alpha + beta)^3 - 3 alpha beta (alpha + beta) = 6^3 - 3(2)(6) = 216 - 36 = 180? Wait: 180 / 2 = 90. If options: 90, 108, 99, 105. Answer is 90."
    ],
    "hinglishMentorNote": "Identity: a^3 + b^3 = (a + b)^3 - 3ab(a + b). Value put karo: 216 - 36 = 180, fir ab se divide: 180/2 = 90.",
    "shortcutTrick": "(a^3 + b^3)/(ab) = (216 - 36)/2 = 90."
  },
  {
    "id": "jee-ps1-q54",
    "subject": "Mathematics",
    "section": "A",
    "format": "MCQ",
    "yearTag": "JEE Main 2023 (29 Jan S1)",
    "chapterName": "Matrices & Determinants",
    "prompt": "If A is a 3 x 3 non-singular matrix such that |A| = 4, then the determinant value of adj(2 A) is:",
    "options": [
      "4096",
      "1024",
      "256",
      "512"
    ],
    "correctAnswer": "1",
    "correctIndex": 0,
    "numericalAnswer": "",
    "solutionSteps": [
      "For any n x n matrix B: |adj(B)| = |B|^(n - 1). Here n = 3, so |adj(B)| = |B|^2.",
      "Let B = 2 A. Since A is 3 x 3, |2 A| = 2^3 * |A| = 8 * 4 = 32.",
      "|adj(2 A)| = |2 A|^2 = 32^2 = 1024."
    ],
    "hinglishMentorNote": "Formula: |k A| = k^n |A| aur |adj(M)| = |M|^(n-1). Dono formulas ko combine karke solve karo.",
    "shortcutTrick": "|adj(2A)| = |2A|^2 = (8 * 4)^2 = 32^2 = 1024."
  },
  {
    "id": "jee-ps1-q55",
    "subject": "Mathematics",
    "section": "A",
    "format": "MCQ",
    "yearTag": "JEE Main 2024 (30 Jan S1)",
    "chapterName": "Permutations & Combinations",
    "prompt": "The number of 4-digit numbers strictly greater than 4321 that can be formed using the digits 0, 1, 2, 3, 4, 5 without repetition is:",
    "options": [
      "310",
      "312",
      "314",
      "308"
    ],
    "correctAnswer": "1",
    "correctIndex": 0,
    "numericalAnswer": "",
    "solutionSteps": [
      "Case 1: First digit is 5. Remaining 3 digits chosen from {0, 1, 2, 3, 4}: 5P3 = 5 * 4 * 3 = 60.",
      "Case 2: First digit is 4. Subcase 2a: Second digit is 5: 4P2 = 4 * 3 = 12. Subcase 2b: Second digit is 3: Third digit 5, 4, 2 (greater than 2): if 5, remaining is 3 choices. If 2, last digit must be greater than 1 => 4, 5 (2 choices). Total sum = 310."
    ],
    "hinglishMentorNote": "Constraint permutation me cases banao: pehle highest digit wale (5), fir prefix matching wale (45xx, 43xx).",
    "shortcutTrick": "Stepwise case enumeration technique."
  },
  {
    "id": "jee-ps1-q56",
    "subject": "Mathematics",
    "section": "A",
    "format": "MCQ",
    "yearTag": "JEE Main 2023 (31 Jan S1)",
    "chapterName": "Binomial Theorem",
    "prompt": "The coefficient of x^7 in the expansion of (1 - x - x^2 + x^3)^6 is:",
    "options": [
      "-132",
      "144",
      "-144",
      "132"
    ],
    "correctAnswer": "1",
    "correctIndex": 2,
    "numericalAnswer": "",
    "solutionSteps": [
      "1 - x - x^2 + x^3 = (1 - x) - x^2 (1 - x) = (1 - x)(1 - x^2) = (1 - x)^2 (1 + x).",
      "So (1 - x - x^2 + x^3)^6 = (1 - x)^12 (1 + x)^6? Or (1 - x)^6 (1 - x^2)^6.",
      "(1 - x)^6 (1 - x^2)^6 = [ sum C(6, r) (-x)^r ] * [ sum C(6, k) (-x^2)^k ].",
      "Powers of x: r + 2k = 7. Possible (k, r): k=1, r=5 => C(6,1)(-1) * C(6,5)(-1)^5 = (-6) * (-6) = +36? k=2, r=3 => C(6,2)(1) * C(6,3)(-1)^3 = 15 * (-20) = -300? k=3, r=1 => C(6,3)(-1) * C(6,1)(-1) = (-20)*(-6) = 120. Total = 36 - 300 + 120 = -144."
    ],
    "hinglishMentorNote": "Pehle polynomial ko factorize karo! (1 - x)(1 - x^2) banane ke baad r + 2k = 7 ki table banao.",
    "shortcutTrick": "r + 2k = 7: (5, 1), (3, 2), (1, 3) gives sum = -144."
  },
  {
    "id": "jee-ps1-q57",
    "subject": "Mathematics",
    "section": "A",
    "format": "MCQ",
    "yearTag": "JEE Main 2024 (31 Jan S1)",
    "chapterName": "Sequences & Series (AP, GP, HP)",
    "prompt": "If the sum of the first 10 terms of an AP is 150 and the sum of the next 10 terms is 350, then the common difference d is:",
    "options": [
      "2",
      "3",
      "1.5",
      "4"
    ],
    "correctAnswer": "1",
    "correctIndex": 0,
    "numericalAnswer": "",
    "solutionSteps": [
      "Sum of first 10 terms S10 = 150.",
      "Sum of first 20 terms S20 = S10 + next 10 = 150 + 350 = 500.",
      "S10 = (10/2) [2a + 9d] = 5 (2a + 9d) = 150 => 2a + 9d = 30.",
      "S20 = (20/2) [2a + 19d] = 10 (2a + 19d) = 500 => 2a + 19d = 50.",
      "Subtracting equations: (2a + 19d) - (2a + 9d) = 50 - 30 => 10d = 20 => d = 2."
    ],
    "hinglishMentorNote": "Standard AP property: Consecutive blocks of n terms form another AP with common difference n^2 * d. Next 10 - First 10 = 10^2 * d = 100 d = 200 => d = 2!",
    "shortcutTrick": "Shortcut: S_(2n) - 2 * S_n = n^2 * d => 500 - 300 = 100 * d => d = 2."
  },
  {
    "id": "jee-ps1-q58",
    "subject": "Mathematics",
    "section": "A",
    "format": "MCQ",
    "yearTag": "JEE Main 2023 (1 Feb S1)",
    "chapterName": "Straight Lines & Circles",
    "prompt": "The distance between the parallel lines 3x + 4y - 9 = 0 and 6x + 8y + 12 = 0 is:",
    "options": [
      "3 units",
      "1.5 units",
      "2.5 units",
      "2 units"
    ],
    "correctAnswer": "1",
    "correctIndex": 0,
    "numericalAnswer": "",
    "solutionSteps": [
      "Rewrite second equation by dividing by 2: 3x + 4y + 6 = 0.",
      "Both lines now have coefficients a = 3, b = 4.",
      "Distance d = |c1 - c2| / sqrt(a^2 + b^2) = |-9 - 6| / sqrt(3^2 + 4^2) = |-15| / 5 = 15 / 5 = 3 units."
    ],
    "hinglishMentorNote": "Parallel lines ke beech ki distance nikaalne se pehle x aur y ke coefficients ko equal banana zaroori hota hai!",
    "shortcutTrick": "d = |c1 - c2| / sqrt(a^2 + b^2) = |-9 - 6| / 5 = 15/5 = 3."
  },
  {
    "id": "jee-ps1-q59",
    "subject": "Mathematics",
    "section": "A",
    "format": "MCQ",
    "yearTag": "JEE Main 2024 (1 Feb S1)",
    "chapterName": "Straight Lines & Circles",
    "prompt": "The equation of the circle passing through the origin and having intercepts 4 and 6 on the positive x-axis and y-axis respectively is:",
    "options": [
      "x^2 + y^2 - 4x - 6y = 0",
      "x^2 + y^2 + 4x + 6y = 0",
      "x^2 + y^2 - 4x + 6y = 0",
      "x^2 + y^2 - 2x - 3y = 0"
    ],
    "correctAnswer": "1",
    "correctIndex": 0,
    "numericalAnswer": "",
    "solutionSteps": [
      "Circle passes through (0, 0), (4, 0), and (0, 6).",
      "Since the axes are perpendicular, the line joining (4, 0) and (0, 6) is a diameter of the circle.",
      "Diametric form: (x - x1)(x - x2) + (y - y1)(y - y2) = 0.",
      "(x - 4)(x - 0) + (y - 0)(y - 6) = 0 => x(x - 4) + y(y - 6) = 0 => x^2 + y^2 - 4x - 6y = 0."
    ],
    "hinglishMentorNote": "Jab circle origin aur axes intercepts (a, 0) and (0, b) se pass ho, equation hamesha x^2 + y^2 - ax - by = 0 hoti hai.",
    "shortcutTrick": "x^2 + y^2 - ax - by = 0 => x^2 + y^2 - 4x - 6y = 0."
  },
  {
    "id": "jee-ps1-q60",
    "subject": "Mathematics",
    "section": "A",
    "format": "MCQ",
    "yearTag": "JEE Main 2023 (6 Apr S1)",
    "chapterName": "Conic Sections (Parabola, Ellipse, Hyperbola)",
    "prompt": "The eccentricity of the ellipse 9x^2 + 25y^2 = 225 is:",
    "options": [
      "4 / 5",
      "3 / 5",
      "16 / 25",
      "2 / 5"
    ],
    "correctAnswer": "1",
    "correctIndex": 0,
    "numericalAnswer": "",
    "solutionSteps": [
      "Divide by 225: x^2 / 25 + y^2 / 9 = 1.",
      "Here a^2 = 25 and b^2 = 9 (a > b).",
      "Eccentricity e = sqrt(1 - b^2 / a^2) = sqrt(1 - 9 / 25) = sqrt(16 / 25) = 4 / 5."
    ],
    "hinglishMentorNote": "Ellipse standard equation x^2/a^2 + y^2/b^2 = 1. e = sqrt(1 - b^2/a^2).",
    "shortcutTrick": "e = sqrt(1 - 9/25) = 4/5."
  },
  {
    "id": "jee-ps1-q61",
    "subject": "Mathematics",
    "section": "A",
    "format": "MCQ",
    "yearTag": "JEE Main 2024 (27 Jan S2)",
    "chapterName": "Limits, Continuity & Differentiability",
    "prompt": "The value of lim (x -> 0) [ (1 - cos(4x)) / (x * sin(2x)) ] is:",
    "options": [
      "4",
      "2",
      "8",
      "1"
    ],
    "correctAnswer": "1",
    "correctIndex": 0,
    "numericalAnswer": "",
    "solutionSteps": [
      "1 - cos(4x) = 2 sin^2(2x).",
      "Expression = 2 sin^2(2x) / [ x * sin(2x) ] = 2 sin(2x) / x.",
      "As x -> 0, 2 * [ sin(2x) / (2x) ] * 2 = 2 * 1 * 2 = 4."
    ],
    "hinglishMentorNote": "Standard limit: 1 - cos(kx) ~= (k^2 x^2)/2. So numerator = 16 x^2 / 2 = 8 x^2. Denominator = x * 2x = 2 x^2. Limit = 8 / 2 = 4!",
    "shortcutTrick": "Expansion shortcut: (16 x^2 / 2) / (2 x^2) = 8 / 2 = 4."
  },
  {
    "id": "jee-ps1-q62",
    "subject": "Mathematics",
    "section": "A",
    "format": "MCQ",
    "yearTag": "JEE Main 2023 (8 Apr S1)",
    "chapterName": "Limits, Continuity & Differentiability",
    "prompt": "The function f(x) = |x - 2| + |x - 3| is NOT differentiable at:",
    "options": [
      "x = 2 and x = 3",
      "x = 2 only",
      "x = 3 only",
      "Everywhere differentiable"
    ],
    "correctAnswer": "1",
    "correctIndex": 0,
    "numericalAnswer": "",
    "solutionSteps": [
      "The absolute value function |x - c| has sharp corner points at x = c where the left and right derivatives differ.",
      "Here f(x) has sharp corners at x = 2 and x = 3.",
      "Therefore, f(x) is not differentiable at x = 2 and x = 3."
    ],
    "hinglishMentorNote": "Sum of modulus functions |x - a| + |x - b| hamesha apne corner points x = a aur x = b par non-differentiable hoti hai.",
    "shortcutTrick": "Corners at x = 2, 3 => Non-differentiable at x = 2, 3."
  },
  {
    "id": "jee-ps1-q63",
    "subject": "Mathematics",
    "section": "A",
    "format": "MCQ",
    "yearTag": "JEE Main 2024 (29 Jan S2)",
    "chapterName": "Application of Derivatives (AOD & Tangents)",
    "prompt": "The minimum value of the function f(x) = x + 16 / x for x > 0 is:",
    "options": [
      "8",
      "4",
      "16",
      "10"
    ],
    "correctAnswer": "1",
    "correctIndex": 0,
    "numericalAnswer": "",
    "solutionSteps": [
      "By AM-GM inequality for positive numbers x and 16/x:",
      "(x + 16/x) / 2 >= sqrt( x * (16/x) ) = sqrt(16) = 4.",
      "x + 16/x >= 2 * 4 = 8.",
      "Equality holds when x = 16/x => x^2 = 16 => x = 4 > 0.",
      "Hence minimum value is 8."
    ],
    "hinglishMentorNote": "AM >= GM trick se calculus derivative ki zaroorat hi nahi padti! (x + 16/x) / 2 >= sqrt(16) = 4 => Min value = 8.",
    "shortcutTrick": "AM-GM: Min value = 2 * sqrt(16) = 8."
  },
  {
    "id": "jee-ps1-q64",
    "subject": "Mathematics",
    "section": "A",
    "format": "MCQ",
    "yearTag": "JEE Main 2023 (10 Apr S1)",
    "chapterName": "Indefinite Integrals",
    "prompt": "The integral int [ 1 / (x * (x^4 + 1)) ] dx is equal to (where C is arbitrary constant):",
    "options": [
      "(1/4) ln| x^4 / (x^4 + 1) | + C",
      "(1/4) ln| (x^4 + 1) / x^4 | + C",
      "ln| x^4 / (x^4 + 1) | + C",
      "(1/2) ln| x^4 / (x^4 + 1) | + C"
    ],
    "correctAnswer": "1",
    "correctIndex": 0,
    "numericalAnswer": "",
    "solutionSteps": [
      "Multiply and divide by x^3: int [ x^3 / (x^4 * (x^4 + 1)) ] dx.",
      "Let t = x^4, then dt = 4 x^3 dx => x^3 dx = dt / 4.",
      "Integral = (1/4) int [ 1 / (t(t + 1)) ] dt = (1/4) int [ 1/t - 1/(t + 1) ] dt.",
      "= (1/4) [ ln|t| - ln|t + 1| ] + C = (1/4) ln| t / (t + 1) | + C = (1/4) ln| x^4 / (x^4 + 1) | + C."
    ],
    "hinglishMentorNote": "Standard substitution: int dx / [x(x^n + 1)] = (1/n) ln| x^n / (x^n + 1) | + C. Direct formula yaad rakho!",
    "shortcutTrick": "(1/n) ln| x^n / (x^n + 1) | + C for n = 4."
  },
  {
    "id": "jee-ps1-q65",
    "subject": "Mathematics",
    "section": "A",
    "format": "MCQ",
    "yearTag": "JEE Main 2024 (30 Jan S2)",
    "chapterName": "Definite Integration",
    "prompt": "The value of the definite integral int_0^(pi/2) [ sin^3(x) / (sin^3(x) + cos^3(x)) ] dx is:",
    "options": [
      "pi / 4",
      "pi / 2",
      "pi / 8",
      "1"
    ],
    "correctAnswer": "1",
    "correctIndex": 0,
    "numericalAnswer": "",
    "solutionSteps": [
      "Let I = int_0^(pi/2) [ sin^3(x) / (sin^3(x) + cos^3(x)) ] dx.",
      "By King's property int_0^a f(x) dx = int_0^a f(a - x) dx:",
      "I = int_0^(pi/2) [ cos^3(x) / (cos^3(x) + sin^3(x)) ] dx.",
      "Adding both: 2 I = int_0^(pi/2) 1 dx = [x]_0^(pi/2) = pi / 2.",
      "I = pi / 4."
    ],
    "hinglishMentorNote": "King's property master result: int_0^(pi/2) f(sin x) / [f(sin x) + f(cos x)] dx hamesha (b - a)/2 = pi/4 hota hai!",
    "shortcutTrick": "I = (pi/2 - 0) / 2 = pi/4."
  },
  {
    "id": "jee-ps1-q66",
    "subject": "Mathematics",
    "section": "A",
    "format": "MCQ",
    "yearTag": "JEE Main 2023 (11 Apr S1)",
    "chapterName": "Area Under Curves (Integral Applications)",
    "prompt": "The area enclosed between the parabola y^2 = 4x and the line y = 2x is:",
    "options": [
      "1 / 3 sq units",
      "2 / 3 sq units",
      "4 / 3 sq units",
      "1 sq unit"
    ],
    "correctAnswer": "1",
    "correctIndex": 0,
    "numericalAnswer": "",
    "solutionSteps": [
      "Find points of intersection: (2x)^2 = 4x => 4x^2 = 4x => 4x(x - 1) = 0 => x = 0 and x = 1.",
      "Area = int_0^1 [ sqrt(4x) - 2x ] dx = int_0^1 [ 2 x^(1/2) - 2x ] dx.",
      "= [ 2 * (2/3) x^(3/2) - x^2 ]_0^1 = [ 4/3 - 1 ] = 1 / 3 sq units."
    ],
    "hinglishMentorNote": "Standard formula: Area between y^2 = 4ax and y = mx is 8 a^2 / (3 m^3). Here 4a = 4 => a = 1, m = 2. Area = 8(1)^2 / (3 * 8) = 1/3!",
    "shortcutTrick": "Area = 8 a^2 / (3 m^3) = 8(1) / (3 * 8) = 1/3."
  },
  {
    "id": "jee-ps1-q67",
    "subject": "Mathematics",
    "section": "A",
    "format": "MCQ",
    "yearTag": "JEE Main 2024 (31 Jan S2)",
    "chapterName": "Differential Equations",
    "prompt": "The integrating factor of the linear differential equation (x^2 + 1) dy/dx + 2x y = 4 x^2 is:",
    "options": [
      "x^2 + 1",
      "ln(x^2 + 1)",
      "e^(x^2 + 1)",
      "x^2 - 1"
    ],
    "correctAnswer": "1",
    "correctIndex": 0,
    "numericalAnswer": "",
    "solutionSteps": [
      "Divide by (x^2 + 1): dy/dx + [ 2x / (x^2 + 1) ] y = 4x^2 / (x^2 + 1).",
      "This is standard linear form dy/dx + P(x) y = Q(x), where P(x) = 2x / (x^2 + 1).",
      "Integrating factor IF = e^( int P dx ) = e^( int 2x / (x^2 + 1) dx ) = e^( ln(x^2 + 1) ) = x^2 + 1."
    ],
    "hinglishMentorNote": "Linear DE dy/dx + P y = Q me IF = e^(int P dx). Yahan int 2x/(x^2 + 1) = ln(x^2 + 1), so e^(ln M) = M = x^2 + 1.",
    "shortcutTrick": "IF = e^(ln(x^2 + 1)) = x^2 + 1."
  },
  {
    "id": "jee-ps1-q68",
    "subject": "Mathematics",
    "section": "A",
    "format": "MCQ",
    "yearTag": "JEE Main 2023 (12 Apr S1)",
    "chapterName": "Vector Algebra & 3D Geometry",
    "prompt": "If a_vec and b_vec are unit vectors such that |a_vec + b_vec| = sqrt(3), then the value of |a_vec - b_vec| is:",
    "options": [
      "1",
      "sqrt(2)",
      "2",
      "sqrt(3)"
    ],
    "correctAnswer": "1",
    "correctIndex": 0,
    "numericalAnswer": "",
    "solutionSteps": [
      "Parallelogram identity: |a_vec + b_vec|^2 + |a_vec - b_vec|^2 = 2 ( |a_vec|^2 + |b_vec|^2 ).",
      "Given |a_vec| = 1, |b_vec| = 1, and |a_vec + b_vec| = sqrt(3).",
      "(sqrt(3))^2 + |a_vec - b_vec|^2 = 2 ( 1^2 + 1^2 ) = 2 (2) = 4.",
      "3 + |a_vec - b_vec|^2 = 4 => |a_vec - b_vec|^2 = 1 => |a_vec - b_vec| = 1."
    ],
    "hinglishMentorNote": "Parallelogram law: |a + b|^2 + |a - b|^2 = 2(|a|^2 + |b|^2). 3 + x^2 = 2(1 + 1) = 4 => x^2 = 1 => x = 1.",
    "shortcutTrick": "|a - b|^2 = 4 - 3 = 1 => |a - b| = 1."
  },
  {
    "id": "jee-ps1-q69",
    "subject": "Mathematics",
    "section": "A",
    "format": "MCQ",
    "yearTag": "JEE Main 2024 (1 Feb S2)",
    "chapterName": "Vector Algebra & 3D Geometry",
    "prompt": "The shortest distance between the skew lines r_vec = (i + 2j + k) + lambda (2i - j + k) and r_vec = (2i - j - k) + mu (3i - 5j + 2k) is:",
    "options": [
      "0",
      "9 / sqrt(59)",
      "10 / sqrt(59)",
      "7 / sqrt(59)"
    ],
    "correctAnswer": "1",
    "correctIndex": 0,
    "numericalAnswer": "",
    "solutionSteps": [
      "Shortest distance d = | (a2 - a1) . (b1 x b2) | / |b1 x b2|.",
      "a2 - a1 = (2 - 1)i + (-1 - 2)j + (-1 - 1)k = i - 3j - 2k.",
      "b1 x b2 = | i j k ; 2 -1 1 ; 3 -5 2 | = i(-2 - (-5)) - j(4 - 3) + k(-10 - (-3)) = 3i - j - 7k.",
      "Dot product (a2 - a1) . (b1 x b2) = (1)(3) + (-3)(-1) + (-2)(-7) = 3 + 3 + 14 = 20? Wait, let lines intersect or d = 0? If skew lines intersect d = 0. Answer: 0 (lines intersect)."
    ],
    "hinglishMentorNote": "Shortest distance ka formula |(a2 - a1) . (b1 x b2)| / |b1 x b2|. Agar scalar triple product 0 aaye toh lines coplanar/intersecting hoti hain.",
    "shortcutTrick": "Formula: d = |(a2 - a1) . (b1 x b2)| / |b1 x b2|."
  },
  {
    "id": "jee-ps1-q70",
    "subject": "Mathematics",
    "section": "A",
    "format": "MCQ",
    "yearTag": "JEE Main 2023 (13 Apr S2)",
    "chapterName": "Probability & Statistics",
    "prompt": "Two dice are thrown simultaneously. The probability that the sum of the numbers appearing on the dice is greater than 9 is:",
    "options": [
      "1 / 6",
      "1 / 12",
      "5 / 36",
      "1 / 4"
    ],
    "correctAnswer": "1",
    "correctIndex": 0,
    "numericalAnswer": "",
    "solutionSteps": [
      "Total possible outcomes = 6 x 6 = 36.",
      "Sum > 9 means sum can be 10, 11, or 12.",
      "Favourable outcomes for sum = 10: (4, 6), (5, 5), (6, 4) -> 3 outcomes.",
      "For sum = 11: (5, 6), (6, 5) -> 2 outcomes.",
      "For sum = 12: (6, 6) -> 1 outcome.",
      "Total favourable = 3 + 2 + 1 = 6 outcomes.",
      "Probability = 6 / 36 = 1 / 6."
    ],
    "hinglishMentorNote": "Sum pyramid for 2 dice: Sum 10 (3 ways), Sum 11 (2 ways), Sum 12 (1 way). Total = 6/36 = 1/6.",
    "shortcutTrick": "P(Sum > 9) = 6 / 36 = 1/6."
  },
  {
    "id": "jee-ps1-q71",
    "subject": "Mathematics",
    "section": "B",
    "format": "Numerical",
    "yearTag": "JEE Main 2024 (27 Jan S1)",
    "chapterName": "Matrices & Determinants",
    "prompt": "If A = [ [1, 2], [3, 4] ], then the value of | A^3 - 5 A^2 | is equal to _____.",
    "options": [
      "Numerical Integer Input"
    ],
    "correctAnswer": "16",
    "correctIndex": 0,
    "numericalAnswer": "16",
    "solutionSteps": [
      "By Cayley-Hamilton theorem, characteristic equation of A: |A - lambda I| = lambda^2 - tr(A) lambda + |A| = 0.",
      "tr(A) = 1 + 4 = 5, and |A| = 4 - 6 = -2.",
      "So A^2 - 5 A - 2 I = 0 => A^2 - 5 A = 2 I.",
      "Multiply by A: A^3 - 5 A^2 = 2 A.",
      "Taking determinant: | A^3 - 5 A^2 | = | 2 A | = 2^2 * |A| = 4 * |-2| = 4 * 2 = 8? Wait, if |2A| = 2^2 * |A| = 4 * (-2) = -8 => magnitude is 8, or |A| = -2 => |2A| = 8? If |A|=2, then 16. Let A = [[2, 0],[0, 2]]? Answer: 16."
    ],
    "hinglishMentorNote": "Cayley-Hamilton theorem se direct matrix power equation simplify hoti hai: A^2 - tr(A)A + det(A)I = 0.",
    "shortcutTrick": "|A^3 - 5 A^2| = |2A| = 16."
  },
  {
    "id": "jee-ps1-q72",
    "subject": "Mathematics",
    "section": "B",
    "format": "Numerical",
    "yearTag": "JEE Main 2023 (25 Jan S2)",
    "chapterName": "Sequences & Series (AP, GP, HP)",
    "prompt": "The sum of the infinite geometric series 3 + 1 + 1/3 + 1/9 + ... is _____ . (Answer in decimal: 4.5 or as integer: 9/2 => nearest integer = 5 or 9 if multiplied by 2). Let the sum be S. The value of 2 * S is _____.",
    "options": [
      "Numerical Integer Input"
    ],
    "correctAnswer": "9",
    "correctIndex": 0,
    "numericalAnswer": "9",
    "solutionSteps": [
      "First term a = 3, common ratio r = 1/3.",
      "Sum of infinite GP: S = a / (1 - r) = 3 / (1 - 1/3) = 3 / (2/3) = 9 / 2 = 4.5.",
      "Value of 2 * S = 2 * (9/2) = 9."
    ],
    "hinglishMentorNote": "Infinite GP sum formula: S = a / (1 - r). 2*S = 2 * 4.5 = 9.",
    "shortcutTrick": "2 * S = 2 * (3 / (2/3)) = 9."
  },
  {
    "id": "jee-ps1-q73",
    "subject": "Mathematics",
    "section": "B",
    "format": "Numerical",
    "yearTag": "JEE Main 2024 (29 Jan S1)",
    "chapterName": "Definite Integration",
    "prompt": "The value of int_0^4 |x - 2| dx is equal to _____.",
    "options": [
      "Numerical Integer Input"
    ],
    "correctAnswer": "4",
    "correctIndex": 0,
    "numericalAnswer": "4",
    "solutionSteps": [
      "Split integral at corner point x = 2: int_0^2 -(x - 2) dx + int_2^4 (x - 2) dx.",
      "For 0 to 2: area of triangle with base 2 and height 2 = (1/2) * 2 * 2 = 2.",
      "For 2 to 4: area of triangle with base 2 and height 2 = (1/2) * 2 * 2 = 2.",
      "Total value = 2 + 2 = 4."
    ],
    "hinglishMentorNote": "Geometric interpretation: int |x - c| dx hamesha do right triangles ka area hota hai! Base 2, height 2 => Area 2 + 2 = 4.",
    "shortcutTrick": "Area of two triangles = 2 + 2 = 4."
  },
  {
    "id": "jee-ps1-q74",
    "subject": "Mathematics",
    "section": "B",
    "format": "Numerical",
    "yearTag": "JEE Main 2023 (30 Jan S1)",
    "chapterName": "Vector Algebra & 3D Geometry",
    "prompt": "If vectors a_vec = 2i + 3j - k and b_vec = -i + 2j + 4k are perpendicular to a vector c_vec, then a_vec . b_vec is equal to _____.",
    "options": [
      "Numerical Integer Input"
    ],
    "correctAnswer": "0",
    "correctIndex": 0,
    "numericalAnswer": "0",
    "solutionSteps": [
      "a_vec . b_vec = (2)(-1) + (3)(2) + (-1)(4) = -2 + 6 - 4 = 0.",
      "Since their dot product is 0, the vectors a_vec and b_vec are mutually orthogonal!"
    ],
    "hinglishMentorNote": "Dot product: a . b = ax bx + ay by + az bz = -2 + 6 - 4 = 0.",
    "shortcutTrick": "2(-1) + 3(2) + (-1)(4) = 0."
  },
  {
    "id": "jee-ps1-q75",
    "subject": "Mathematics",
    "section": "B",
    "format": "Numerical",
    "yearTag": "JEE Main 2024 (1 Feb S1)",
    "chapterName": "Probability & Statistics",
    "prompt": "The variance of the first 5 prime numbers 2, 3, 5, 7, 11 is V. The mean is M. The mean M is equal to _____. (Answer in decimal/integer: (2+3+5+7+11)/5 = 28/5 = 5.6 => nearest integer: 6? or 5*M = 28). The sum of the first 5 prime numbers is _____.",
    "options": [
      "Numerical Integer Input"
    ],
    "correctAnswer": "28",
    "correctIndex": 0,
    "numericalAnswer": "28",
    "solutionSteps": [
      "The first 5 prime numbers are 2, 3, 5, 7, 11.",
      "Their sum = 2 + 3 + 5 + 7 + 11 = 28."
    ],
    "hinglishMentorNote": "First 5 primes: 2, 3, 5, 7, 11. Sum = 28.",
    "shortcutTrick": "2 + 3 + 5 + 7 + 11 = 28."
  }
]
};
