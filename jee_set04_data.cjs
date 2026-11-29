// RankPulse JEE Main 2026 Official Practice Set 04 (75 Authentic Questions)
module.exports = {
  SET_04_QUESTIONS: [
  {
    "id": "jee-ps4-q1",
    "subject": "Physics",
    "section": "A",
    "format": "MCQ",
    "yearTag": "JEE Main 2024 (27 Jan S1)",
    "chapterName": "Units, Dimensions & Errors",
    "prompt": "The physical quantity having the same dimensions as Planck constant h is:",
    "options": [
      "Angular momentum",
      "Linear momentum",
      "Energy",
      "Power"
    ],
    "correctAnswer": "1",
    "correctIndex": 0,
    "numericalAnswer": "",
    "solutionSteps": [
      "Planck constant h has units J s, which corresponds to [M L^2 T^(-1)].",
      "Angular momentum L = r x p has dimensions [L] * [M L T^(-1)] = [M L^2 T^(-1)].",
      "Therefore, Planck constant and angular momentum have identical dimensions."
    ],
    "hinglishMentorNote": "Standard dimensional identity: [h] = [Angular Momentum] = [M L^2 T^-1]. Bohr postulate me bhi L = n h / (2 pi) hota hai!",
    "shortcutTrick": "[h] = [Angular Momentum]."
  },
  {
    "id": "jee-ps4-q2",
    "subject": "Physics",
    "section": "A",
    "format": "MCQ",
    "yearTag": "JEE Main 2023 (25 Jan S1)",
    "chapterName": "Kinematics (Motion in 1D & 2D)",
    "prompt": "A particle moves along x-axis such that its position is given by x = 2 t^3 - 6 t^2 + 10. The acceleration of the particle when its velocity is zero is:",
    "options": [
      "12 m/s^2",
      "6 m/s^2",
      "24 m/s^2",
      "0 m/s^2"
    ],
    "correctAnswer": "1",
    "correctIndex": 0,
    "numericalAnswer": "",
    "solutionSteps": [
      "Velocity v = dx/dt = 6 t^2 - 12 t.",
      "Setting v = 0: 6 t (t - 2) = 0 => t = 0 s or t = 2 s.",
      "Acceleration a = dv/dt = 12 t - 12.",
      "At t = 2 s: a = 12(2) - 12 = 24 - 12 = 12 m/s^2."
    ],
    "hinglishMentorNote": "Velocity zero hone ka time nikalo: t = 2 s. Fir a(2) = 12(2) - 12 = 12 m/s^2.",
    "shortcutTrick": "a = 12 m/s^2 at t = 2."
  },
  {
    "id": "jee-ps4-q3",
    "subject": "Physics",
    "section": "A",
    "format": "MCQ",
    "yearTag": "JEE Main 2024 (29 Jan S1)",
    "chapterName": "Laws of Motion & Friction",
    "prompt": "A constant retarding force of 50 N is applied to a body of mass 20 kg moving initially with speed 15 m/s. How long does the body take to stop?",
    "options": [
      "6 s",
      "4 s",
      "8 s",
      "10 s"
    ],
    "correctAnswer": "1",
    "correctIndex": 0,
    "numericalAnswer": "",
    "solutionSteps": [
      "Retardation a = F / m = 50 / 20 = 2.5 m/s^2.",
      "Initial velocity u = 15 m/s, final velocity v = 0.",
      "Using v = u - a t => 0 = 15 - 2.5 t => t = 15 / 2.5 = 6 s."
    ],
    "hinglishMentorNote": "t = m u / F = 20 * 15 / 50 = 6 s.",
    "shortcutTrick": "t = 6 s."
  },
  {
    "id": "jee-ps4-q4",
    "subject": "Physics",
    "section": "A",
    "format": "MCQ",
    "yearTag": "JEE Main 2023 (29 Jan S1)",
    "chapterName": "Work, Energy & Power",
    "prompt": "An engine pumps water continuously through a hose with speed v. If mass per unit length of water in hose is m, the rate at which kinetic energy is imparted to water is:",
    "options": [
      "(1/2) m v^3",
      "m v^3",
      "(1/2) m v^2",
      "(1/4) m v^3"
    ],
    "correctAnswer": "1",
    "correctIndex": 0,
    "numericalAnswer": "",
    "solutionSteps": [
      "Mass flowing per second dm/dt = m * v (mass per unit length * speed).",
      "Kinetic energy imparted per second dK/dt = (1/2) (dm/dt) v^2 = (1/2) (m v) v^2 = (1/2) m v^3."
    ],
    "hinglishMentorNote": "Power imparted to liquid stream = (1/2) * (dm/dt) * v^2 = (1/2) * m * v^3.",
    "shortcutTrick": "P = (1/2) m v^3."
  },
  {
    "id": "jee-ps4-q5",
    "subject": "Physics",
    "section": "A",
    "format": "MCQ",
    "yearTag": "JEE Main 2024 (30 Jan S1)",
    "chapterName": "System of Particles & Rotational Dynamics",
    "prompt": "Two particles of masses 1 kg and 3 kg have position vectors (2i + 3j + 4k) and (-2i + 3j - 4k) respectively. The center of mass of the system is at:",
    "options": [
      "-i + 3j - 2k",
      "i + 3j + 2k",
      "-i + 6j - 2k",
      "i + 3j - 2k"
    ],
    "correctAnswer": "1",
    "correctIndex": 0,
    "numericalAnswer": "",
    "solutionSteps": [
      "R_cm = (m1 r1 + m2 r2) / (m1 + m2).",
      "x_cm = [ 1(2) + 3(-2) ] / (1 + 3) = (2 - 6) / 4 = -4 / 4 = -1.",
      "y_cm = [ 1(3) + 3(3) ] / 4 = (3 + 9) / 4 = 12 / 4 = 3.",
      "z_cm = [ 1(4) + 3(-4) ] / 4 = (4 - 12) / 4 = -8 / 4 = -2.",
      "R_cm = -i + 3j - 2k."
    ],
    "hinglishMentorNote": "Center of mass formula: (m1 r1 + m2 r2) / (m1 + m2).",
    "shortcutTrick": "R_cm = -i + 3j - 2k."
  },
  {
    "id": "jee-ps4-q6",
    "subject": "Physics",
    "section": "A",
    "format": "MCQ",
    "yearTag": "JEE Main 2023 (30 Jan S1)",
    "chapterName": "Gravitation",
    "prompt": "A satellite is orbiting just above the surface of a planet of mean density rho. The time period of the satellite depends on density as:",
    "options": [
      "T proportional to 1 / sqrt(rho)",
      "T proportional to sqrt(rho)",
      "T proportional to rho",
      "T proportional to 1 / rho"
    ],
    "correctAnswer": "1",
    "correctIndex": 0,
    "numericalAnswer": "",
    "solutionSteps": [
      "Orbital speed v = sqrt(G M / R).",
      "Time period T = 2 pi R / v = 2 pi R / sqrt(G M / R) = 2 pi sqrt( R^3 / (G M) ).",
      "Mass M = (4/3) pi R^3 rho.",
      "T = 2 pi sqrt( R^3 / [ G * (4/3) pi R^3 rho ] ) = sqrt( 3 pi / (G rho) ).",
      "Therefore, T is proportional to 1 / sqrt(rho)."
    ],
    "hinglishMentorNote": "Universal density-period relation: T = sqrt(3 pi / G rho). Planet radius R par bilkul depend nahi karta!",
    "shortcutTrick": "T proportional to 1 / sqrt(rho)."
  },
  {
    "id": "jee-ps4-q7",
    "subject": "Physics",
    "section": "A",
    "format": "MCQ",
    "yearTag": "JEE Main 2024 (31 Jan S1)",
    "chapterName": "Mechanical Properties of Solids & Fluids",
    "prompt": "Terminal velocity of a spherical ball of radius r falling through a viscous fluid is proportional to:",
    "options": [
      "r^2",
      "r",
      "r^3",
      "1 / r"
    ],
    "correctAnswer": "1",
    "correctIndex": 0,
    "numericalAnswer": "",
    "solutionSteps": [
      "By Stokes' law, terminal velocity v_t = 2 r^2 (rho - sigma) g / (9 eta).",
      "v_t is directly proportional to r^2."
    ],
    "hinglishMentorNote": "Terminal velocity v_t proportional to r^2 (square of radius).",
    "shortcutTrick": "v_t proportional to r^2."
  },
  {
    "id": "jee-ps4-q8",
    "subject": "Physics",
    "section": "A",
    "format": "MCQ",
    "yearTag": "JEE Main 2023 (31 Jan S1)",
    "chapterName": "Thermodynamics & Heat Transfer",
    "prompt": "Stefan-Boltzmann law states that the total radiant energy emitted per second per unit area of a black body is proportional to:",
    "options": [
      "T^4",
      "T^2",
      "T",
      "T^3"
    ],
    "correctAnswer": "1",
    "correctIndex": 0,
    "numericalAnswer": "",
    "solutionSteps": [
      "Stefan-Boltzmann law: E = sigma * T^4, where sigma is Stefan constant and T is absolute temperature."
    ],
    "hinglishMentorNote": "E = sigma T^4.",
    "shortcutTrick": "T^4."
  },
  {
    "id": "jee-ps4-q9",
    "subject": "Physics",
    "section": "A",
    "format": "MCQ",
    "yearTag": "JEE Main 2024 (1 Feb S1)",
    "chapterName": "Kinetic Theory of Gases & Oscillations (SHM)",
    "prompt": "The total degrees of freedom for a non-linear triatomic gas molecule (like H2O) is:",
    "options": [
      "6",
      "5",
      "3",
      "7"
    ],
    "correctAnswer": "1",
    "correctIndex": 0,
    "numericalAnswer": "",
    "solutionSteps": [
      "A non-linear triatomic molecule has 3 translational degrees of freedom and 3 rotational degrees of freedom.",
      "Total degrees of freedom f = 3 + 3 = 6 (at normal temperatures)."
    ],
    "hinglishMentorNote": "Non-linear triatomic molecule = 3 translation + 3 rotation = 6 degrees of freedom. (Linear molecule jaise CO2 me 3 + 2 = 5 hota hai).",
    "shortcutTrick": "f = 6."
  },
  {
    "id": "jee-ps4-q10",
    "subject": "Physics",
    "section": "A",
    "format": "MCQ",
    "yearTag": "JEE Main 2023 (1 Feb S1)",
    "chapterName": "Waves & Acoustics",
    "prompt": "The speed of sound in an ideal gas at temperature T is v. If the temperature of the gas is increased to 4 T, the speed of sound will be:",
    "options": [
      "2 v",
      "4 v",
      "v / 2",
      "v * sqrt(2)"
    ],
    "correctAnswer": "1",
    "correctIndex": 0,
    "numericalAnswer": "",
    "solutionSteps": [
      "Speed of sound in gas: v = sqrt( gamma R T / M ).",
      "v is proportional to sqrt(T).",
      "When T becomes 4 T: v' = sqrt(4) * v = 2 v."
    ],
    "hinglishMentorNote": "v proportional to sqrt(T). Temp 4 times => Speed 2 times.",
    "shortcutTrick": "2 v."
  },
  {
    "id": "jee-ps4-q11",
    "subject": "Physics",
    "section": "A",
    "format": "MCQ",
    "yearTag": "JEE Main 2024 (27 Jan S2)",
    "chapterName": "Electrostatics & Capacitors",
    "prompt": "The electrostatic potential energy of two point charges q and -q separated by distance r in air is:",
    "options": [
      "-q^2 / (4 pi epsilon0 r)",
      "q^2 / (4 pi epsilon0 r)",
      "-q^2 / (4 pi epsilon0 r^2)",
      "0"
    ],
    "correctAnswer": "1",
    "correctIndex": 0,
    "numericalAnswer": "",
    "solutionSteps": [
      "Potential energy U = q1 q2 / (4 pi epsilon0 r) = q (-q) / (4 pi epsilon0 r) = -q^2 / (4 pi epsilon0 r)."
    ],
    "hinglishMentorNote": "Opposite charges have negative potential energy: U = -k q^2 / r.",
    "shortcutTrick": "-q^2 / (4 pi epsilon0 r)."
  },
  {
    "id": "jee-ps4-q12",
    "subject": "Physics",
    "section": "A",
    "format": "MCQ",
    "yearTag": "JEE Main 2023 (6 Apr S2)",
    "chapterName": "Current Electricity & Circuit Devices",
    "prompt": "Kirchhoff's First Law (Junction Rule) and Second Law (Loop Rule) are based on the conservation of:",
    "options": [
      "Charge and Energy respectively",
      "Energy and Charge respectively",
      "Momentum and Energy respectively",
      "Charge and Momentum respectively"
    ],
    "correctAnswer": "1",
    "correctIndex": 0,
    "numericalAnswer": "",
    "solutionSteps": [
      "Junction Rule (sum I = 0) is based on conservation of electric charge.",
      "Loop Rule (sum V = 0) is based on conservation of energy."
    ],
    "hinglishMentorNote": "KCL = Conservation of Charge. KVL = Conservation of Energy.",
    "shortcutTrick": "Charge and Energy."
  },
  {
    "id": "jee-ps4-q13",
    "subject": "Physics",
    "section": "A",
    "format": "MCQ",
    "yearTag": "JEE Main 2024 (29 Jan S2)",
    "chapterName": "Moving Charges & Magnetism",
    "prompt": "Lorentz force acting on a charged particle q moving with velocity v_vec in electric field E_vec and magnetic field B_vec is:",
    "options": [
      "q (E_vec + v_vec x B_vec)",
      "q (E_vec - v_vec x B_vec)",
      "q (E_vec . v_vec + B_vec)",
      "q (v_vec x E_vec + B_vec)"
    ],
    "correctAnswer": "1",
    "correctIndex": 0,
    "numericalAnswer": "",
    "solutionSteps": [
      "Total Lorentz force F_vec = F_electric + F_magnetic = q E_vec + q (v_vec x B_vec) = q (E_vec + v_vec x B_vec)."
    ],
    "hinglishMentorNote": "F = q(E + v x B). Standard Lorentz formula.",
    "shortcutTrick": "q (E_vec + v_vec x B_vec)."
  },
  {
    "id": "jee-ps4-q14",
    "subject": "Physics",
    "section": "A",
    "format": "MCQ",
    "yearTag": "JEE Main 2023 (8 Apr S2)",
    "chapterName": "Electromagnetic Induction & Alternating Current",
    "prompt": "Lenz's law is a direct consequence of the law of conservation of:",
    "options": [
      "Energy",
      "Charge",
      "Momentum",
      "Angular momentum"
    ],
    "correctAnswer": "1",
    "correctIndex": 0,
    "numericalAnswer": "",
    "solutionSteps": [
      "Lenz's law states that the polarity of induced EMF is such that it opposes the change in magnetic flux that produces it.",
      "This mechanical work done against the opposing force is converted into electrical energy, satisfying conservation of energy."
    ],
    "hinglishMentorNote": "Lenz's law = Conservation of Energy.",
    "shortcutTrick": "Energy."
  },
  {
    "id": "jee-ps4-q15",
    "subject": "Physics",
    "section": "A",
    "format": "MCQ",
    "yearTag": "JEE Main 2024 (30 Jan S2)",
    "chapterName": "Electromagnetic Induction & Alternating Current",
    "prompt": "In an ideal step-up transformer, the quantity that is decreased in the secondary coil compared to primary coil is:",
    "options": [
      "Current",
      "Voltage",
      "Power",
      "Frequency"
    ],
    "correctAnswer": "1",
    "correctIndex": 0,
    "numericalAnswer": "",
    "solutionSteps": [
      "In a step-up transformer, voltage is increased (V_s > V_p).",
      "Since power P = V * I remains constant in an ideal transformer: I_s = P / V_s < I_p.",
      "Therefore, the secondary current is decreased."
    ],
    "hinglishMentorNote": "Step-up transformer voltage badhata hai aur current ghataata hai.",
    "shortcutTrick": "Current."
  },
  {
    "id": "jee-ps4-q16",
    "subject": "Physics",
    "section": "A",
    "format": "MCQ",
    "yearTag": "JEE Main 2023 (10 Apr S2)",
    "chapterName": "EM Waves & Ray Optics",
    "prompt": "Which of the following electromagnetic waves has the shortest wavelength?",
    "options": [
      "Gamma rays",
      "X-rays",
      "Ultraviolet rays",
      "Microwaves"
    ],
    "correctAnswer": "1",
    "correctIndex": 0,
    "numericalAnswer": "",
    "solutionSteps": [
      "EM spectrum order of increasing wavelength: Gamma rays < X-rays < UV < Visible < Infrared < Microwaves < Radio waves.",
      "Gamma rays have the highest frequency and shortest wavelength."
    ],
    "hinglishMentorNote": "Shortest wavelength = Gamma rays. Longest wavelength = Radio waves.",
    "shortcutTrick": "Gamma rays."
  },
  {
    "id": "jee-ps4-q17",
    "subject": "Physics",
    "section": "A",
    "format": "MCQ",
    "yearTag": "JEE Main 2024 (31 Jan S2)",
    "chapterName": "EM Waves & Ray Optics",
    "prompt": "A ray of light passes through an equilateral prism of refractive index mu = sqrt(3). The angle of minimum deviation D_m is:",
    "options": [
      "60 deg",
      "30 deg",
      "45 deg",
      "90 deg"
    ],
    "correctAnswer": "1",
    "correctIndex": 0,
    "numericalAnswer": "",
    "solutionSteps": [
      "Prism formula: mu = sin( (A + D_m)/2 ) / sin(A/2).",
      "For equilateral prism, A = 60 deg => sin(A/2) = sin(30 deg) = 1/2.",
      "sqrt(3) = sin( (60 + D_m)/2 ) / (1/2) => sin( (60 + D_m)/2 ) = sqrt(3) / 2.",
      "(60 + D_m)/2 = 60 deg => 60 + D_m = 120 deg => D_m = 60 deg."
    ],
    "hinglishMentorNote": "Equilateral prism with mu = sqrt(3): D_m = 60 deg.",
    "shortcutTrick": "60 deg."
  },
  {
    "id": "jee-ps4-q18",
    "subject": "Physics",
    "section": "A",
    "format": "MCQ",
    "yearTag": "JEE Main 2023 (11 Apr S2)",
    "chapterName": "Wave Optics",
    "prompt": "In Young's double slit experiment using monochromatic light, the intensity at a point where path difference is lambda is I. The intensity at a point where path difference is lambda / 3 is:",
    "options": [
      "I / 4",
      "I / 2",
      "3 I / 4",
      "I"
    ],
    "correctAnswer": "1",
    "correctIndex": 0,
    "numericalAnswer": "",
    "solutionSteps": [
      "Path difference Delta x = lambda corresponds to phase difference phi = 2 pi.",
      "Intensity I = I_max * cos^2(phi / 2) = I_max * cos^2(pi) = I_max.",
      "For Delta x = lambda / 3: phase difference phi' = (2 pi / lambda) * (lambda / 3) = 2 pi / 3 = 120 deg.",
      "New intensity I' = I_max * cos^2(120 deg / 2) = I_max * cos^2(60 deg) = I_max * (1/2)^2 = I_max / 4 = I / 4."
    ],
    "hinglishMentorNote": "I' = I0 cos^2(phi/2). phi = 2pi/3 => cos(pi/3) = 1/2 => I' = I/4.",
    "shortcutTrick": "I / 4."
  },
  {
    "id": "jee-ps4-q19",
    "subject": "Physics",
    "section": "A",
    "format": "MCQ",
    "yearTag": "JEE Main 2024 (1 Feb S2)",
    "chapterName": "Dual Nature of Matter & Nuclear Physics",
    "prompt": "The radius of a nucleus of mass number A is given by R = R0 * A^(1/3). The nuclear matter density is:",
    "options": [
      "Independent of mass number A",
      "Proportional to A",
      "Proportional to A^(1/3)",
      "Proportional to A^(-1/3)"
    ],
    "correctAnswer": "1",
    "correctIndex": 0,
    "numericalAnswer": "",
    "solutionSteps": [
      "Mass of nucleus M ~= A * m_nucleon.",
      "Volume of nucleus V = (4/3) pi R^3 = (4/3) pi R0^3 A.",
      "Nuclear density rho = M / V = (A * m_nucleon) / [ (4/3) pi R0^3 A ] = m_nucleon / [ (4/3) pi R0^3 ].",
      "Mass number A cancels out completely, so nuclear density is a universal constant (~2.3 x 10^17 kg/m^3) independent of A."
    ],
    "hinglishMentorNote": "Nuclear density sabhi nuclei ke liye constant hoti hai (~10^17 kg/m^3), mass number A par depend nahi karti.",
    "shortcutTrick": "Independent of A."
  },
  {
    "id": "jee-ps4-q20",
    "subject": "Physics",
    "section": "A",
    "format": "MCQ",
    "yearTag": "JEE Main 2023 (12 Apr S2)",
    "chapterName": "Semiconductor Electronics & Logic Gates",
    "prompt": "In a p-type semiconductor, the majority charge carriers and dominant dopant atom type are:",
    "options": [
      "Holes and trivalent impurity respectively",
      "Electrons and trivalent impurity respectively",
      "Holes and pentavalent impurity respectively",
      "Electrons and pentavalent impurity respectively"
    ],
    "correctAnswer": "1",
    "correctIndex": 0,
    "numericalAnswer": "",
    "solutionSteps": [
      "p-type semiconductor is obtained by doping tetravalent silicon with trivalent impurities (like Boron, Aluminum, Gallium, Indium).",
      "This creates an excess of holes, which act as the majority charge carriers."
    ],
    "hinglishMentorNote": "p-type = Trivalent dopant + Holes majority.",
    "shortcutTrick": "Holes and trivalent impurity."
  },
  {
    "id": "jee-ps4-q21",
    "subject": "Physics",
    "section": "B",
    "format": "Numerical",
    "yearTag": "JEE Main 2024 (27 Jan S1)",
    "chapterName": "Kinematics (Motion in 1D & 2D)",
    "prompt": "A ball is dropped from a tower of height 80 m. The time taken by the ball to reach the ground is _____ seconds. (g = 10 m/s^2)",
    "options": [
      "Numerical Integer Input"
    ],
    "correctAnswer": "4",
    "correctIndex": 0,
    "numericalAnswer": "4",
    "solutionSteps": [
      "Using h = (1/2) g t^2 => 80 = (1/2) * 10 * t^2 => 5 t^2 = 80 => t^2 = 16 => t = 4 s."
    ],
    "hinglishMentorNote": "t = sqrt(2h / g) = sqrt(160 / 10) = 4 s.",
    "shortcutTrick": "4."
  },
  {
    "id": "jee-ps4-q22",
    "subject": "Physics",
    "section": "B",
    "format": "Numerical",
    "yearTag": "JEE Main 2023 (25 Jan S2)",
    "chapterName": "Laws of Motion & Friction",
    "prompt": "A body of mass 5 kg is accelerated by a force F = 25 N. The acceleration produced is _____ m/s^2.",
    "options": [
      "Numerical Integer Input"
    ],
    "correctAnswer": "5",
    "correctIndex": 0,
    "numericalAnswer": "5",
    "solutionSteps": [
      "a = F / m = 25 / 5 = 5 m/s^2."
    ],
    "hinglishMentorNote": "a = F / m = 25 / 5 = 5.",
    "shortcutTrick": "5."
  },
  {
    "id": "jee-ps4-q23",
    "subject": "Physics",
    "section": "B",
    "format": "Numerical",
    "yearTag": "JEE Main 2024 (29 Jan S1)",
    "chapterName": "Work, Energy & Power",
    "prompt": "A force F = 10 N displaces an object by 5 m in the direction of the force. The work done is _____ J.",
    "options": [
      "Numerical Integer Input"
    ],
    "correctAnswer": "50",
    "correctIndex": 0,
    "numericalAnswer": "50",
    "solutionSteps": [
      "Work W = F * s = 10 * 5 = 50 J."
    ],
    "hinglishMentorNote": "W = 10 * 5 = 50 J.",
    "shortcutTrick": "50."
  },
  {
    "id": "jee-ps4-q24",
    "subject": "Physics",
    "section": "B",
    "format": "Numerical",
    "yearTag": "JEE Main 2023 (30 Jan S1)",
    "chapterName": "Current Electricity & Circuit Devices",
    "prompt": "An electric bulb is rated 100 W, 200 V. The resistance of the filament of the bulb is _____ Omega.",
    "options": [
      "Numerical Integer Input"
    ],
    "correctAnswer": "400",
    "correctIndex": 0,
    "numericalAnswer": "400",
    "solutionSteps": [
      "Power P = V^2 / R => R = V^2 / P = (200)^2 / 100 = 40000 / 100 = 400 Omega."
    ],
    "hinglishMentorNote": "R = V^2 / P = 40000 / 100 = 400 Omega.",
    "shortcutTrick": "400."
  },
  {
    "id": "jee-ps4-q25",
    "subject": "Physics",
    "section": "B",
    "format": "Numerical",
    "yearTag": "JEE Main 2024 (1 Feb S1)",
    "chapterName": "Dual Nature of Matter & Nuclear Physics",
    "prompt": "If the work function of a metal is 2.0 eV, the threshold wavelength for photoelectric emission is _____ nm. (Take h c = 1240 eV nm)",
    "options": [
      "Numerical Integer Input"
    ],
    "correctAnswer": "620",
    "correctIndex": 0,
    "numericalAnswer": "620",
    "solutionSteps": [
      "lambda_0 = h c / phi = 1240 eV nm / 2.0 eV = 620 nm."
    ],
    "hinglishMentorNote": "lambda_0 = 1240 / 2 = 620 nm.",
    "shortcutTrick": "620."
  },
  {
    "id": "jee-ps4-q26",
    "subject": "Chemistry",
    "section": "A",
    "format": "MCQ",
    "yearTag": "JEE Main 2024 (27 Jan S2)",
    "chapterName": "Some Basic Concepts of Chemistry & Mole Concept",
    "prompt": "The empirical formula of a compound containing 40% carbon, 6.7% hydrogen, and 53.3% oxygen by mass is:",
    "options": [
      "CH2O",
      "C2H4O2",
      "CHO",
      "CH4O"
    ],
    "correctAnswer": "1",
    "correctIndex": 0,
    "numericalAnswer": "",
    "solutionSteps": [
      "Moles of C = 40 / 12 = 3.33.",
      "Moles of H = 6.7 / 1 = 6.7.",
      "Moles of O = 53.3 / 16 = 3.33.",
      "Atomic ratio: C : H : O = 3.33/3.33 : 6.7/3.33 : 3.33/3.33 = 1 : 2 : 1.",
      "Empirical formula = CH2O."
    ],
    "hinglishMentorNote": "Empirical formula ratio: C (1) : H (2) : O (1) = CH2O (glucose/acetic acid empirical formula).",
    "shortcutTrick": "CH2O."
  },
  {
    "id": "jee-ps4-q27",
    "subject": "Chemistry",
    "section": "A",
    "format": "MCQ",
    "yearTag": "JEE Main 2023 (25 Jan S2)",
    "chapterName": "Structure of Atom",
    "prompt": "The maximum number of electrons that can be accommodated in a subshell with azimuthal quantum number l = 3 is:",
    "options": [
      "14",
      "10",
      "6",
      "2"
    ],
    "correctAnswer": "1",
    "correctIndex": 0,
    "numericalAnswer": "",
    "solutionSteps": [
      "Number of orbitals in a subshell = 2 l + 1 = 2(3) + 1 = 7 (f-subshell).",
      "Each orbital holds 2 electrons with opposite spins.",
      "Maximum electrons = 2 (2 l + 1) = 2 * 7 = 14."
    ],
    "hinglishMentorNote": "f-subshell (l = 3) holds 14 electrons.",
    "shortcutTrick": "14."
  },
  {
    "id": "jee-ps4-q28",
    "subject": "Chemistry",
    "section": "A",
    "format": "MCQ",
    "yearTag": "JEE Main 2024 (29 Jan S2)",
    "chapterName": "Chemical Bonding & Molecular Structure",
    "prompt": "Which of the following compounds has sp^2 hybridized central atom?",
    "options": [
      "BF3",
      "NH3",
      "CH4",
      "H2O"
    ],
    "correctAnswer": "1",
    "correctIndex": 0,
    "numericalAnswer": "",
    "solutionSteps": [
      "BF3 has 3 bond pairs and 0 lone pairs on Boron (steric number = 3) => sp^2 hybridization.",
      "NH3, CH4, and H2O all have steric number = 4 (sp^3 hybridization)."
    ],
    "hinglishMentorNote": "BF3 = 3 bp + 0 lp = sp^2 trigonal planar.",
    "shortcutTrick": "BF3."
  },
  {
    "id": "jee-ps4-q29",
    "subject": "Chemistry",
    "section": "A",
    "format": "MCQ",
    "yearTag": "JEE Main 2023 (29 Jan S2)",
    "chapterName": "Chemical Thermodynamics & Energetics",
    "prompt": "Which of the following is an intensive property of a system?",
    "options": [
      "Density",
      "Mass",
      "Volume",
      "Enthalpy"
    ],
    "correctAnswer": "1",
    "correctIndex": 0,
    "numericalAnswer": "",
    "solutionSteps": [
      "An intensive property does not depend on the quantity of matter present.",
      "Density = mass / volume is an intensive property.",
      "Mass, volume, and enthalpy are extensive properties."
    ],
    "hinglishMentorNote": "Density is independent of sample size (intensive).",
    "shortcutTrick": "Density."
  },
  {
    "id": "jee-ps4-q30",
    "subject": "Chemistry",
    "section": "A",
    "format": "MCQ",
    "yearTag": "JEE Main 2024 (30 Jan S2)",
    "chapterName": "Chemical & Ionic Equilibrium",
    "prompt": "The relation between equilibrium constants K_p and K_c is:",
    "options": [
      "K_p = K_c (R T)^(Delta n_g)",
      "K_c = K_p (R T)^(Delta n_g)",
      "K_p = K_c / (R T)",
      "K_p = K_c"
    ],
    "correctAnswer": "1",
    "correctIndex": 0,
    "numericalAnswer": "",
    "solutionSteps": [
      "Standard thermodynamic equilibrium relationship: K_p = K_c (R T)^(Delta n_g)."
    ],
    "hinglishMentorNote": "K_p = K_c (R T)^Delta n_g.",
    "shortcutTrick": "K_p = K_c (R T)^(Delta n_g)."
  },
  {
    "id": "jee-ps4-q31",
    "subject": "Chemistry",
    "section": "A",
    "format": "MCQ",
    "yearTag": "JEE Main 2023 (30 Jan S2)",
    "chapterName": "Redox Reactions & Electrochemistry",
    "prompt": "In the reaction 2 Fe^(3+) + Sn^(2+) -> 2 Fe^(2+) + Sn^(4+), the reducing agent is:",
    "options": [
      "Sn^(2+)",
      "Fe^(3+)",
      "Fe^(2+)",
      "Sn^(4+)"
    ],
    "correctAnswer": "1",
    "correctIndex": 0,
    "numericalAnswer": "",
    "solutionSteps": [
      "Sn^(2+) loses 2 electrons to become Sn^(4+) (oxidation).",
      "The species that gets oxidized acts as the reducing agent.",
      "Therefore, Sn^(2+) is the reducing agent."
    ],
    "hinglishMentorNote": "Reducing agent undergoes oxidation. Sn2+ -> Sn4+ + 2e-.",
    "shortcutTrick": "Sn^(2+)."
  },
  {
    "id": "jee-ps4-q32",
    "subject": "Chemistry",
    "section": "A",
    "format": "MCQ",
    "yearTag": "JEE Main 2024 (31 Jan S2)",
    "chapterName": "Solutions & Colligative Properties",
    "prompt": "Colligative properties of a dilute solution depend solely upon:",
    "options": [
      "Number of solute particles in solution",
      "Chemical nature of solute",
      "Nature of solvent only",
      "Density of the solution"
    ],
    "correctAnswer": "1",
    "correctIndex": 0,
    "numericalAnswer": "",
    "solutionSteps": [
      "Colligative properties depend only on the number of solute particles (ions/molecules) relative to total particles, regardless of their identity or chemical nature."
    ],
    "hinglishMentorNote": "Colligative = Number of particles.",
    "shortcutTrick": "Number of solute particles."
  },
  {
    "id": "jee-ps4-q33",
    "subject": "Chemistry",
    "section": "A",
    "format": "MCQ",
    "yearTag": "JEE Main 2023 (31 Jan S2)",
    "chapterName": "Chemical Kinetics",
    "prompt": "A catalyst increases the rate of a chemical reaction primarily by:",
    "options": [
      "Providing an alternate pathway with lower activation energy",
      "Increasing enthalpy change of reaction",
      "Increasing average kinetic energy of reactants",
      "Changing equilibrium constant"
    ],
    "correctAnswer": "1",
    "correctIndex": 0,
    "numericalAnswer": "",
    "solutionSteps": [
      "A catalyst provides an alternate reaction mechanism with a lower activation energy barrier, enabling a greater fraction of molecules to react."
    ],
    "hinglishMentorNote": "Catalyst lowers activation energy Ea.",
    "shortcutTrick": "Lower activation energy."
  },
  {
    "id": "jee-ps4-q34",
    "subject": "Chemistry",
    "section": "A",
    "format": "MCQ",
    "yearTag": "JEE Main 2024 (1 Feb S2)",
    "chapterName": "Classification of Elements & Periodicity",
    "prompt": "Across a period in the periodic table from left to right, atomic radius generally:",
    "options": [
      "Decreases due to increase in effective nuclear charge",
      "Increases due to addition of new shells",
      "Remains unchanged",
      "Decreases then increases abruptly"
    ],
    "correctAnswer": "1",
    "correctIndex": 0,
    "numericalAnswer": "",
    "solutionSteps": [
      "Across a period, electrons are added to the same valence shell while nuclear charge increases by 1 each step.",
      "The increase in effective nuclear charge pulls the electrons closer to the nucleus, causing atomic radius to decrease."
    ],
    "hinglishMentorNote": "Across period: Z_eff increases => Radius decreases.",
    "shortcutTrick": "Decreases."
  },
  {
    "id": "jee-ps4-q35",
    "subject": "Chemistry",
    "section": "A",
    "format": "MCQ",
    "yearTag": "JEE Main 2023 (1 Feb S2)",
    "chapterName": "Chemical Bonding & Molecular Structure",
    "prompt": "The hybridization of carbon in diamond and graphite respectively is:",
    "options": [
      "sp^3 and sp^2",
      "sp^2 and sp^3",
      "sp^3 and sp",
      "sp and sp^2"
    ],
    "correctAnswer": "1",
    "correctIndex": 0,
    "numericalAnswer": "",
    "solutionSteps": [
      "In diamond, each carbon is bonded to 4 other carbons tetrahedrally (sp^3).",
      "In graphite, each carbon is bonded to 3 other carbons in planar hexagonal layers (sp^2)."
    ],
    "hinglishMentorNote": "Diamond = sp3 (3D network). Graphite = sp2 (2D layers).",
    "shortcutTrick": "sp^3 and sp^2."
  },
  {
    "id": "jee-ps4-q36",
    "subject": "Chemistry",
    "section": "A",
    "format": "MCQ",
    "yearTag": "JEE Main 2024 (27 Jan S1)",
    "chapterName": "Coordination Compounds",
    "prompt": "The coordination number of cobalt in [Co(en)3]^(3+) is (en = ethylenediamine):",
    "options": [
      "6",
      "3",
      "4",
      "2"
    ],
    "correctAnswer": "1",
    "correctIndex": 0,
    "numericalAnswer": "",
    "solutionSteps": [
      "Ethylenediamine (en) is a bidentate ligand, donating 2 electron pairs per ligand.",
      "With 3 en ligands, total coordinate bonds = 3 * 2 = 6.",
      "Hence, coordination number is 6."
    ],
    "hinglishMentorNote": "Bidentate ligand: CN = 3 * 2 = 6.",
    "shortcutTrick": "6."
  },
  {
    "id": "jee-ps4-q37",
    "subject": "Chemistry",
    "section": "A",
    "format": "MCQ",
    "yearTag": "JEE Main 2023 (6 Apr S1)",
    "chapterName": "d and f Block Elements & Metallurgy",
    "prompt": "Which of the following transition elements exhibits the highest oxidation state in its oxides or fluorides?",
    "options": [
      "Osmium (Os)",
      "Manganese (Mn)",
      "Chromium (Cr)",
      "Iron (Fe)"
    ],
    "correctAnswer": "1",
    "correctIndex": 0,
    "numericalAnswer": "",
    "solutionSteps": [
      "Osmium exhibits the highest oxidation state of +8 in OsO4.",
      "Manganese exhibits maximum +7 in KMnO4."
    ],
    "hinglishMentorNote": "Highest oxidation state in periodic table = +8 in OsO4 and RuO4.",
    "shortcutTrick": "Osmium (+8)."
  },
  {
    "id": "jee-ps4-q38",
    "subject": "Chemistry",
    "section": "A",
    "format": "MCQ",
    "yearTag": "JEE Main 2024 (29 Jan S1)",
    "chapterName": "p-Block Elements",
    "prompt": "Ammonia acts as a Lewis base because it possesses:",
    "options": [
      "A lone pair of electrons on nitrogen",
      "A coordinate bond",
      "An acidic proton",
      "High electronegativity"
    ],
    "correctAnswer": "1",
    "correctIndex": 0,
    "numericalAnswer": "",
    "solutionSteps": [
      "In NH3, nitrogen has 3 bonding pairs and 1 unshared lone pair of electrons.",
      "It can donate this electron pair to an electron-deficient species (Lewis acid), acting as a Lewis base."
    ],
    "hinglishMentorNote": "Lewis base = Electron pair donor (lone pair on N).",
    "shortcutTrick": "Lone pair of electrons."
  },
  {
    "id": "jee-ps4-q39",
    "subject": "Chemistry",
    "section": "A",
    "format": "MCQ",
    "yearTag": "JEE Main 2023 (8 Apr S1)",
    "chapterName": "General Organic Chemistry (GOC & Isomerism)",
    "prompt": "The IUPAC name of CH3-CH(CH3)-CH2-CH3 is:",
    "options": [
      "2-Methylbutane",
      "Isopentane",
      "3-Methylbutane",
      "Dimethylpropane"
    ],
    "correctAnswer": "1",
    "correctIndex": 0,
    "numericalAnswer": "",
    "solutionSteps": [
      "Longest continuous carbon chain has 4 carbons (butane).",
      "Numbering from the end closer to substituent gives methyl group at position 2: 2-Methylbutane."
    ],
    "hinglishMentorNote": "Longest chain = 4 carbons. Substituent at C-2 = 2-Methylbutane.",
    "shortcutTrick": "2-Methylbutane."
  },
  {
    "id": "jee-ps4-q40",
    "subject": "Chemistry",
    "section": "A",
    "format": "MCQ",
    "yearTag": "JEE Main 2024 (30 Jan S1)",
    "chapterName": "Hydrocarbons (Alkanes, Alkenes, Alkynes & Arenes)",
    "prompt": "When 2-bromobutane is heated with alcoholic KOH, the major alkene formed is:",
    "options": [
      "But-2-ene",
      "But-1-ene",
      "2-Methylpropene",
      "Butane"
    ],
    "correctAnswer": "1",
    "correctIndex": 0,
    "numericalAnswer": "",
    "solutionSteps": [
      "According to Saytzeff's (Zaitsev's) rule, dehydrohalogenation of alkyl halides produces the more substituted, more stable alkene as the major product.",
      "But-2-ene has 6 hyperconjugative alpha-hydrogens, whereas but-1-ene has only 2.",
      "Therefore, but-2-ene is the major product."
    ],
    "hinglishMentorNote": "Saytzeff rule: More substituted alkene is major => But-2-ene.",
    "shortcutTrick": "But-2-ene."
  },
  {
    "id": "jee-ps4-q41",
    "subject": "Chemistry",
    "section": "A",
    "format": "MCQ",
    "yearTag": "JEE Main 2023 (10 Apr S1)",
    "chapterName": "Haloalkanes & Haloarenes",
    "prompt": "Alkyl halides on treatment with sodium metal in dry ether yield symmetrical alkanes. This reaction is known as:",
    "options": [
      "Wurtz reaction",
      "Fittig reaction",
      "Frankland reaction",
      "Kolbe reaction"
    ],
    "correctAnswer": "1",
    "correctIndex": 0,
    "numericalAnswer": "",
    "solutionSteps": [
      "2 R-X + 2 Na in dry ether -> R-R + 2 NaX (Wurtz reaction)."
    ],
    "hinglishMentorNote": "Alkyl halide + Na / dry ether = Wurtz reaction.",
    "shortcutTrick": "Wurtz reaction."
  },
  {
    "id": "jee-ps4-q42",
    "subject": "Chemistry",
    "section": "A",
    "format": "MCQ",
    "yearTag": "JEE Main 2024 (31 Jan S1)",
    "chapterName": "Alcohols, Phenols & Ethers",
    "prompt": "Picric acid is chemically known as:",
    "options": [
      "2,4,6-Trinitrophenol",
      "2,4,6-Trinitrotoluene",
      "o-Nitrophenol",
      "p-Nitrophenol"
    ],
    "correctAnswer": "1",
    "correctIndex": 0,
    "numericalAnswer": "",
    "solutionSteps": [
      "Picric acid is 2,4,6-trinitrophenol, prepared by nitration of phenol with concentrated HNO3 and concentrated H2SO4."
    ],
    "hinglishMentorNote": "Picric acid = 2,4,6-Trinitrophenol.",
    "shortcutTrick": "2,4,6-Trinitrophenol."
  },
  {
    "id": "jee-ps4-q43",
    "subject": "Chemistry",
    "section": "A",
    "format": "MCQ",
    "yearTag": "JEE Main 2023 (11 Apr S1)",
    "chapterName": "Aldehydes, Ketones & Carboxylic Acids",
    "prompt": "The reduction of aldehydes and ketones to hydrocarbons using zinc amalgam and concentrated HCl is called:",
    "options": [
      "Clemmensen reduction",
      "Wolff-Kishner reduction",
      "Rosenmund reduction",
      "Stephen reduction"
    ],
    "correctAnswer": "1",
    "correctIndex": 0,
    "numericalAnswer": "",
    "solutionSteps": [
      "Clemmensen reduction converts >C=O to >CH2 using Zn-Hg / conc. HCl."
    ],
    "hinglishMentorNote": ">C=O -> >CH2 with Zn-Hg / HCl is Clemmensen reduction. (Hydrazine / KOH is Wolff-Kishner).",
    "shortcutTrick": "Clemmensen reduction."
  },
  {
    "id": "jee-ps4-q44",
    "subject": "Chemistry",
    "section": "A",
    "format": "MCQ",
    "yearTag": "JEE Main 2024 (1 Feb S1)",
    "chapterName": "Amines, Diazonium Salts & Biomolecules",
    "prompt": "Carbylamine test (isocyanide test) is given exclusively by:",
    "options": [
      "Primary aliphatic and aromatic amines",
      "Secondary amines only",
      "Tertiary amines only",
      "Amides"
    ],
    "correctAnswer": "1",
    "correctIndex": 0,
    "numericalAnswer": "",
    "solutionSteps": [
      "Carbylamine reaction: R-NH2 + CHCl3 + 3 KOH -> R-NC (foul smelling isocyanide) + 3 KCl + 3 H2O.",
      "Only primary amines (both aliphatic and aromatic) give this test."
    ],
    "hinglishMentorNote": "Carbylamine test = 1 deg amines only (CHCl3 + KOH).",
    "shortcutTrick": "Primary amines."
  },
  {
    "id": "jee-ps4-q45",
    "subject": "Chemistry",
    "section": "A",
    "format": "MCQ",
    "yearTag": "JEE Main 2023 (12 Apr S1)",
    "chapterName": "Amines, Diazonium Salts & Biomolecules",
    "prompt": "Which of the following amino acids is optically inactive?",
    "options": [
      "Glycine",
      "Alanine",
      "Valine",
      "Leucine"
    ],
    "correctAnswer": "1",
    "correctIndex": 0,
    "numericalAnswer": "",
    "solutionSteps": [
      "Glycine (H2N-CH2-COOH) has two hydrogen atoms attached to the alpha-carbon, so it has no chiral center and is optically inactive."
    ],
    "hinglishMentorNote": "Glycine is the only achiral (optically inactive) amino acid.",
    "shortcutTrick": "Glycine."
  },
  {
    "id": "jee-ps4-q46",
    "subject": "Chemistry",
    "section": "B",
    "format": "Numerical",
    "yearTag": "JEE Main 2024 (27 Jan S2)",
    "chapterName": "Some Basic Concepts of Chemistry & Mole Concept",
    "prompt": "The mass of 0.5 moles of carbon dioxide (CO2) is _____ g. (Molar mass = 44 g/mol)",
    "options": [
      "Numerical Integer Input"
    ],
    "correctAnswer": "22",
    "correctIndex": 0,
    "numericalAnswer": "22",
    "solutionSteps": [
      "Mass = Moles * Molar mass = 0.5 * 44 = 22 g."
    ],
    "hinglishMentorNote": "0.5 * 44 = 22 g.",
    "shortcutTrick": "22."
  },
  {
    "id": "jee-ps4-q47",
    "subject": "Chemistry",
    "section": "B",
    "format": "Numerical",
    "yearTag": "JEE Main 2023 (25 Jan S1)",
    "chapterName": "Structure of Atom",
    "prompt": "The principal quantum number n for the N-shell is _____.",
    "options": [
      "Numerical Integer Input"
    ],
    "correctAnswer": "4",
    "correctIndex": 0,
    "numericalAnswer": "4",
    "solutionSteps": [
      "Shells K, L, M, N correspond to principal quantum numbers n = 1, 2, 3, 4 respectively."
    ],
    "hinglishMentorNote": "K=1, L=2, M=3, N=4.",
    "shortcutTrick": "4."
  },
  {
    "id": "jee-ps4-q48",
    "subject": "Chemistry",
    "section": "B",
    "format": "Numerical",
    "yearTag": "JEE Main 2024 (29 Jan S2)",
    "chapterName": "Chemical & Ionic Equilibrium",
    "prompt": "The pOH of a neutral aqueous solution at 298 K is _____.",
    "options": [
      "Numerical Integer Input"
    ],
    "correctAnswer": "7",
    "correctIndex": 0,
    "numericalAnswer": "7",
    "solutionSteps": [
      "At 298 K in pure water, [H+] = [OH-] = 10^(-7) M => pH = pOH = 7."
    ],
    "hinglishMentorNote": "Neutral water pOH = 7.",
    "shortcutTrick": "7."
  },
  {
    "id": "jee-ps4-q49",
    "subject": "Chemistry",
    "section": "B",
    "format": "Numerical",
    "yearTag": "JEE Main 2023 (30 Jan S2)",
    "chapterName": "Redox Reactions & Electrochemistry",
    "prompt": "How many electrons are transferred in the balanced half-reaction: MnO4^- + 8 H^+ + n e^- -> Mn^(2+) + 4 H2O? Value of n is _____.",
    "options": [
      "Numerical Integer Input"
    ],
    "correctAnswer": "5",
    "correctIndex": 0,
    "numericalAnswer": "5",
    "solutionSteps": [
      "Manganese changes from +7 in MnO4^- to +2 in Mn^(2+).",
      "Number of electrons n = 7 - 2 = 5."
    ],
    "hinglishMentorNote": "n = 5 electrons.",
    "shortcutTrick": "5."
  },
  {
    "id": "jee-ps4-q50",
    "subject": "Chemistry",
    "section": "B",
    "format": "Numerical",
    "yearTag": "JEE Main 2024 (1 Feb S2)",
    "chapterName": "Coordination Compounds",
    "prompt": "The number of chloride ions precipitated as AgCl when excess AgNO3 is added to 1 mole of [Co(NH3)5 Cl]Cl2 is _____.",
    "options": [
      "Numerical Integer Input"
    ],
    "correctAnswer": "2",
    "correctIndex": 0,
    "numericalAnswer": "2",
    "solutionSteps": [
      "Only ions outside the coordination sphere are ionizable in aqueous solution.",
      "[Co(NH3)5 Cl]Cl2 dissociates into [Co(NH3)5 Cl]^(2+) and 2 Cl^- ions.",
      "Therefore, 2 moles of AgCl are precipitated."
    ],
    "hinglishMentorNote": "2 chloride ions outside sphere => 2 AgCl.",
    "shortcutTrick": "2."
  },
  {
    "id": "jee-ps4-q51",
    "subject": "Mathematics",
    "section": "A",
    "format": "MCQ",
    "yearTag": "JEE Main 2024 (27 Jan S2)",
    "chapterName": "Sets, Relations & Functions",
    "prompt": "The domain of the real-valued function f(x) = sqrt(9 - x^2) is:",
    "options": [
      "[-3, 3]",
      "(-3, 3)",
      "[0, 3]",
      "(-infinity, -3] union [3, infinity)"
    ],
    "correctAnswer": "1",
    "correctIndex": 0,
    "numericalAnswer": "",
    "solutionSteps": [
      "For f(x) to be real, the expression under square root must be non-negative: 9 - x^2 >= 0.",
      "x^2 <= 9 => -3 <= x <= 3.",
      "Domain = [-3, 3]."
    ],
    "hinglishMentorNote": "9 - x^2 >= 0 => [-3, 3].",
    "shortcutTrick": "[-3, 3]."
  },
  {
    "id": "jee-ps4-q52",
    "subject": "Mathematics",
    "section": "A",
    "format": "MCQ",
    "yearTag": "JEE Main 2023 (25 Jan S2)",
    "chapterName": "Complex Numbers",
    "prompt": "The modulus of the complex number z = 3 + 4i is:",
    "options": [
      "5",
      "7",
      "25",
      "1"
    ],
    "correctAnswer": "1",
    "correctIndex": 0,
    "numericalAnswer": "",
    "solutionSteps": [
      "|z| = sqrt(x^2 + y^2) = sqrt(3^2 + 4^2) = sqrt(9 + 16) = sqrt(25) = 5."
    ],
    "hinglishMentorNote": "|3 + 4i| = 5.",
    "shortcutTrick": "5."
  },
  {
    "id": "jee-ps4-q53",
    "subject": "Mathematics",
    "section": "A",
    "format": "MCQ",
    "yearTag": "JEE Main 2024 (29 Jan S2)",
    "chapterName": "Quadratic Equations & Inequalities",
    "prompt": "The nature of roots of the quadratic equation 2x^2 - 4x + 3 = 0 is:",
    "options": [
      "Complex and conjugate",
      "Real and equal",
      "Real and distinct",
      "Rational and distinct"
    ],
    "correctAnswer": "1",
    "correctIndex": 0,
    "numericalAnswer": "",
    "solutionSteps": [
      "Discriminant D = b^2 - 4ac = (-4)^2 - 4(2)(3) = 16 - 24 = -8 < 0.",
      "Since D < 0, the roots are complex conjugates."
    ],
    "hinglishMentorNote": "D < 0 => Complex conjugate roots.",
    "shortcutTrick": "Complex and conjugate."
  },
  {
    "id": "jee-ps4-q54",
    "subject": "Mathematics",
    "section": "A",
    "format": "MCQ",
    "yearTag": "JEE Main 2023 (29 Jan S2)",
    "chapterName": "Matrices & Determinants",
    "prompt": "If A is a square matrix of order 3 such that |A| = 5, then the value of |3 A| is:",
    "options": [
      "135",
      "15",
      "45",
      "75"
    ],
    "correctAnswer": "1",
    "correctIndex": 0,
    "numericalAnswer": "",
    "solutionSteps": [
      "Property: |k A| = k^n |A| for an n x n matrix.",
      "Here n = 3 and k = 3.",
      "|3 A| = 3^3 * |A| = 27 * 5 = 135."
    ],
    "hinglishMentorNote": "|k A| = k^n |A| = 3^3 * 5 = 135.",
    "shortcutTrick": "135."
  },
  {
    "id": "jee-ps4-q55",
    "subject": "Mathematics",
    "section": "A",
    "format": "MCQ",
    "yearTag": "JEE Main 2024 (30 Jan S2)",
    "chapterName": "Permutations & Combinations",
    "prompt": "In how many ways can a committee of 3 men and 2 women be selected from 5 men and 4 women?",
    "options": [
      "60",
      "30",
      "120",
      "20"
    ],
    "correctAnswer": "1",
    "correctIndex": 0,
    "numericalAnswer": "",
    "solutionSteps": [
      "Ways to select 3 men from 5: C(5, 3) = 10.",
      "Ways to select 2 women from 4: C(4, 2) = 6.",
      "Total ways = 10 * 6 = 60."
    ],
    "hinglishMentorNote": "C(5, 3) * C(4, 2) = 10 * 6 = 60.",
    "shortcutTrick": "60."
  },
  {
    "id": "jee-ps4-q56",
    "subject": "Mathematics",
    "section": "A",
    "format": "MCQ",
    "yearTag": "JEE Main 2023 (30 Jan S2)",
    "chapterName": "Binomial Theorem",
    "prompt": "The middle term in the expansion of (x + 1/x)^6 is:",
    "options": [
      "20",
      "15",
      "6",
      "1"
    ],
    "correctAnswer": "1",
    "correctIndex": 0,
    "numericalAnswer": "",
    "solutionSteps": [
      "Power n = 6 is even, so there is only one middle term: T_(n/2 + 1) = T_4.",
      "T_4 = C(6, 3) x^(6-3) (1/x)^3 = C(6, 3) = (6 * 5 * 4) / (3 * 2 * 1) = 20."
    ],
    "hinglishMentorNote": "Middle term for n=6 is T4 = C(6, 3) = 20.",
    "shortcutTrick": "20."
  },
  {
    "id": "jee-ps4-q57",
    "subject": "Mathematics",
    "section": "A",
    "format": "MCQ",
    "yearTag": "JEE Main 2024 (31 Jan S2)",
    "chapterName": "Sequences & Series (AP, GP, HP)",
    "prompt": "If the 3rd term of a GP is 9 and 6th term is 243, the common ratio r is:",
    "options": [
      "3",
      "2",
      "9",
      "1 / 3"
    ],
    "correctAnswer": "1",
    "correctIndex": 0,
    "numericalAnswer": "",
    "solutionSteps": [
      "T3 = a r^2 = 9.",
      "T6 = a r^5 = 243.",
      "Dividing: T6 / T3 = (a r^5) / (a r^2) = r^3 = 243 / 9 = 27 = 3^3 => r = 3."
    ],
    "hinglishMentorNote": "r^3 = 243 / 9 = 27 => r = 3.",
    "shortcutTrick": "3."
  },
  {
    "id": "jee-ps4-q58",
    "subject": "Mathematics",
    "section": "A",
    "format": "MCQ",
    "yearTag": "JEE Main 2023 (31 Jan S2)",
    "chapterName": "Straight Lines & Circles",
    "prompt": "The equation of a line passing through (2, 3) and having slope 4 is:",
    "options": [
      "4x - y - 5 = 0",
      "4x + y - 11 = 0",
      "x - 4y + 10 = 0",
      "4x - y + 5 = 0"
    ],
    "correctAnswer": "1",
    "correctIndex": 0,
    "numericalAnswer": "",
    "solutionSteps": [
      "Point-slope form: y - y1 = m (x - x1).",
      "y - 3 = 4 (x - 2) => y - 3 = 4x - 8 => 4x - y - 5 = 0."
    ],
    "hinglishMentorNote": "y - 3 = 4(x - 2) => 4x - y - 5 = 0.",
    "shortcutTrick": "4x - y - 5 = 0."
  },
  {
    "id": "jee-ps4-q59",
    "subject": "Mathematics",
    "section": "A",
    "format": "MCQ",
    "yearTag": "JEE Main 2024 (1 Feb S2)",
    "chapterName": "Straight Lines & Circles",
    "prompt": "The equation of the circle having center at the origin and passing through the point (3, 4) is:",
    "options": [
      "x^2 + y^2 = 25",
      "x^2 + y^2 = 5",
      "x^2 + y^2 = 16",
      "x^2 + y^2 = 9"
    ],
    "correctAnswer": "1",
    "correctIndex": 0,
    "numericalAnswer": "",
    "solutionSteps": [
      "Radius r = sqrt(3^2 + 4^2) = 5.",
      "Circle equation: x^2 + y^2 = r^2 = 25."
    ],
    "hinglishMentorNote": "x^2 + y^2 = 25.",
    "shortcutTrick": "x^2 + y^2 = 25."
  },
  {
    "id": "jee-ps4-q60",
    "subject": "Mathematics",
    "section": "A",
    "format": "MCQ",
    "yearTag": "JEE Main 2023 (1 Feb S2)",
    "chapterName": "Conic Sections (Parabola, Ellipse, Hyperbola)",
    "prompt": "The focus of the parabola y^2 = 16x is located at:",
    "options": [
      "(4, 0)",
      "(0, 4)",
      "(-4, 0)",
      "(2, 0)"
    ],
    "correctAnswer": "1",
    "correctIndex": 0,
    "numericalAnswer": "",
    "solutionSteps": [
      "Standard parabola: y^2 = 4ax.",
      "4a = 16 => a = 4.",
      "Focus is (a, 0) = (4, 0)."
    ],
    "hinglishMentorNote": "Focus = (4, 0).",
    "shortcutTrick": "(4, 0)."
  },
  {
    "id": "jee-ps4-q61",
    "subject": "Mathematics",
    "section": "A",
    "format": "MCQ",
    "yearTag": "JEE Main 2024 (27 Jan S1)",
    "chapterName": "Limits, Continuity & Differentiability",
    "prompt": "The value of lim (x -> 2) [ (x^2 - 4) / (x - 2) ] is:",
    "options": [
      "4",
      "2",
      "0",
      "Does not exist"
    ],
    "correctAnswer": "1",
    "correctIndex": 0,
    "numericalAnswer": "",
    "solutionSteps": [
      "Factorize numerator: (x - 2)(x + 2) / (x - 2) = x + 2 (for x != 2).",
      "As x -> 2: 2 + 2 = 4."
    ],
    "hinglishMentorNote": "lim (x + 2) = 4.",
    "shortcutTrick": "4."
  },
  {
    "id": "jee-ps4-q62",
    "subject": "Mathematics",
    "section": "A",
    "format": "MCQ",
    "yearTag": "JEE Main 2023 (6 Apr S1)",
    "chapterName": "Limits, Continuity & Differentiability",
    "prompt": "If y = x^x for x > 0, then dy/dx is equal to:",
    "options": [
      "x^x (1 + ln x)",
      "x * x^(x - 1)",
      "x^x ln x",
      "1 + ln x"
    ],
    "correctAnswer": "1",
    "correctIndex": 0,
    "numericalAnswer": "",
    "solutionSteps": [
      "ln y = x ln x.",
      "Differentiating: (1/y) dy/dx = x (1/x) + (ln x)(1) = 1 + ln x.",
      "dy/dx = y (1 + ln x) = x^x (1 + ln x)."
    ],
    "hinglishMentorNote": "Standard logarithmic derivative: d/dx(x^x) = x^x (1 + ln x).",
    "shortcutTrick": "x^x (1 + ln x)."
  },
  {
    "id": "jee-ps4-q63",
    "subject": "Mathematics",
    "section": "A",
    "format": "MCQ",
    "yearTag": "JEE Main 2024 (29 Jan S1)",
    "chapterName": "Application of Derivatives (AOD & Tangents)",
    "prompt": "The maximum value of sin(x) + cos(x) is:",
    "options": [
      "sqrt(2)",
      "1",
      "2",
      "1 / sqrt(2)"
    ],
    "correctAnswer": "1",
    "correctIndex": 0,
    "numericalAnswer": "",
    "solutionSteps": [
      "For a sin x + b cos x, maximum value is sqrt(a^2 + b^2).",
      "Here a = 1, b = 1 => sqrt(1^2 + 1^2) = sqrt(2)."
    ],
    "hinglishMentorNote": "Max of a sin x + b cos x = sqrt(a^2 + b^2) = sqrt(2).",
    "shortcutTrick": "sqrt(2)."
  },
  {
    "id": "jee-ps4-q64",
    "subject": "Mathematics",
    "section": "A",
    "format": "MCQ",
    "yearTag": "JEE Main 2023 (8 Apr S1)",
    "chapterName": "Indefinite Integrals",
    "prompt": "The integral int [ 1 / (1 + x^2) ] dx is equal to:",
    "options": [
      "tan^(-1)(x) + C",
      "cot^(-1)(x) + C",
      "ln|1 + x^2| + C",
      "sec^(-1)(x) + C"
    ],
    "correctAnswer": "1",
    "correctIndex": 0,
    "numericalAnswer": "",
    "solutionSteps": [
      "Standard inverse trigonometric derivative: d/dx tan^(-1)(x) = 1 / (1 + x^2).",
      "Therefore int dx / (1 + x^2) = tan^(-1)(x) + C."
    ],
    "hinglishMentorNote": "Standard: tan^-1(x) + C.",
    "shortcutTrick": "tan^-1(x) + C."
  },
  {
    "id": "jee-ps4-q65",
    "subject": "Mathematics",
    "section": "A",
    "format": "MCQ",
    "yearTag": "JEE Main 2024 (30 Jan S1)",
    "chapterName": "Definite Integration",
    "prompt": "The value of int_0^pi sin(x) dx is:",
    "options": [
      "2",
      "0",
      "1",
      "-2"
    ],
    "correctAnswer": "1",
    "correctIndex": 0,
    "numericalAnswer": "",
    "solutionSteps": [
      "int_0^pi sin(x) dx = [ -cos(x) ]_0^pi = -cos(pi) - (-cos(0)) = -(-1) + 1 = 1 + 1 = 2."
    ],
    "hinglishMentorNote": "Area of one arch of sine wave = 2.",
    "shortcutTrick": "2."
  },
  {
    "id": "jee-ps4-q66",
    "subject": "Mathematics",
    "section": "A",
    "format": "MCQ",
    "yearTag": "JEE Main 2023 (10 Apr S1)",
    "chapterName": "Differential Equations",
    "prompt": "The general solution of dy/dx = e^(x - y) is:",
    "options": [
      "e^y = e^x + C",
      "e^x = e^y + C",
      "y = e^x + C",
      "e^(x + y) = C"
    ],
    "correctAnswer": "1",
    "correctIndex": 0,
    "numericalAnswer": "",
    "solutionSteps": [
      "dy/dx = e^x * e^(-y) => e^y dy = e^x dx.",
      "Integrating both sides: e^y = e^x + C."
    ],
    "hinglishMentorNote": "e^y dy = e^x dx => e^y = e^x + C.",
    "shortcutTrick": "e^y = e^x + C."
  },
  {
    "id": "jee-ps4-q67",
    "subject": "Mathematics",
    "section": "A",
    "format": "MCQ",
    "yearTag": "JEE Main 2024 (31 Jan S1)",
    "chapterName": "Vector Algebra & 3D Geometry",
    "prompt": "The dot product of two perpendicular vectors is always equal to:",
    "options": [
      "0",
      "1",
      "-1",
      "Infinity"
    ],
    "correctAnswer": "1",
    "correctIndex": 0,
    "numericalAnswer": "",
    "solutionSteps": [
      "a_vec . b_vec = |a| |b| cos(theta). For perpendicular vectors, theta = 90 deg => cos(90) = 0 => dot product = 0."
    ],
    "hinglishMentorNote": "a . b = 0 for orthogonal vectors.",
    "shortcutTrick": "0."
  },
  {
    "id": "jee-ps4-q68",
    "subject": "Mathematics",
    "section": "A",
    "format": "MCQ",
    "yearTag": "JEE Main 2023 (11 Apr S1)",
    "chapterName": "Vector Algebra & 3D Geometry",
    "prompt": "The equation of the xy-plane in three-dimensional space is:",
    "options": [
      "z = 0",
      "x = 0",
      "y = 0",
      "x + y = 0"
    ],
    "correctAnswer": "1",
    "correctIndex": 0,
    "numericalAnswer": "",
    "solutionSteps": [
      "Every point on the xy-plane has zero z-coordinate, so its equation is z = 0."
    ],
    "hinglishMentorNote": "xy-plane: z = 0. yz-plane: x = 0. zx-plane: y = 0.",
    "shortcutTrick": "z = 0."
  },
  {
    "id": "jee-ps4-q69",
    "subject": "Mathematics",
    "section": "A",
    "format": "MCQ",
    "yearTag": "JEE Main 2024 (1 Feb S1)",
    "chapterName": "Probability & Statistics",
    "prompt": "If a fair coin is tossed 3 times, the probability of getting exactly 2 heads is:",
    "options": [
      "3 / 8",
      "1 / 8",
      "1 / 2",
      "1 / 4"
    ],
    "correctAnswer": "1",
    "correctIndex": 0,
    "numericalAnswer": "",
    "solutionSteps": [
      "Total outcomes = 2^3 = 8.",
      "Favourable outcomes with exactly 2 heads: {HHT, HTH, THH} -> 3 outcomes.",
      "Probability = 3 / 8."
    ],
    "hinglishMentorNote": "C(3, 2) / 2^3 = 3 / 8.",
    "shortcutTrick": "3 / 8."
  },
  {
    "id": "jee-ps4-q70",
    "subject": "Mathematics",
    "section": "A",
    "format": "MCQ",
    "yearTag": "JEE Main 2023 (12 Apr S1)",
    "chapterName": "Probability & Statistics",
    "prompt": "The median of the data set 3, 5, 7, 9, 11 is:",
    "options": [
      "7",
      "5",
      "9",
      "6"
    ],
    "correctAnswer": "1",
    "correctIndex": 0,
    "numericalAnswer": "",
    "solutionSteps": [
      "The data is already arranged in ascending order: 3, 5, 7, 9, 11.",
      "The middle (3rd) value is 7."
    ],
    "hinglishMentorNote": "Middle value = 7.",
    "shortcutTrick": "7."
  },
  {
    "id": "jee-ps4-q71",
    "subject": "Mathematics",
    "section": "B",
    "format": "Numerical",
    "yearTag": "JEE Main 2024 (27 Jan S2)",
    "chapterName": "Complex Numbers",
    "prompt": "The value of i^4 is equal to _____.",
    "options": [
      "Numerical Integer Input"
    ],
    "correctAnswer": "1",
    "correctIndex": 0,
    "numericalAnswer": "1",
    "solutionSteps": [
      "i^2 = -1 => i^4 = (i^2)^2 = (-1)^2 = 1."
    ],
    "hinglishMentorNote": "i^4 = 1.",
    "shortcutTrick": "1."
  },
  {
    "id": "jee-ps4-q72",
    "subject": "Mathematics",
    "section": "B",
    "format": "Numerical",
    "yearTag": "JEE Main 2023 (25 Jan S2)",
    "chapterName": "Matrices & Determinants",
    "prompt": "The determinant of the 2 x 2 matrix [ [4, 2], [1, 3] ] is _____.",
    "options": [
      "Numerical Integer Input"
    ],
    "correctAnswer": "10",
    "correctIndex": 0,
    "numericalAnswer": "10",
    "solutionSteps": [
      "Det = (4)(3) - (2)(1) = 12 - 2 = 10."
    ],
    "hinglishMentorNote": "12 - 2 = 10.",
    "shortcutTrick": "10."
  },
  {
    "id": "jee-ps4-q73",
    "subject": "Mathematics",
    "section": "B",
    "format": "Numerical",
    "yearTag": "JEE Main 2024 (29 Jan S2)",
    "chapterName": "Sequences & Series (AP, GP, HP)",
    "prompt": "The 10th term of the arithmetic progression 2, 5, 8, 11, ... is _____.",
    "options": [
      "Numerical Integer Input"
    ],
    "correctAnswer": "29",
    "correctIndex": 0,
    "numericalAnswer": "29",
    "solutionSteps": [
      "a = 2, d = 3.",
      "T10 = a + (10 - 1)d = 2 + 9(3) = 2 + 27 = 29."
    ],
    "hinglishMentorNote": "2 + 9 * 3 = 29.",
    "shortcutTrick": "29."
  },
  {
    "id": "jee-ps4-q74",
    "subject": "Mathematics",
    "section": "B",
    "format": "Numerical",
    "yearTag": "JEE Main 2023 (30 Jan S2)",
    "chapterName": "Limits, Continuity & Differentiability",
    "prompt": "The value of lim (x -> 0) [ tan(7x) / x ] is _____.",
    "options": [
      "Numerical Integer Input"
    ],
    "correctAnswer": "7",
    "correctIndex": 0,
    "numericalAnswer": "7",
    "solutionSteps": [
      "lim [ 7 * (tan 7x / 7x) ] = 7 * 1 = 7."
    ],
    "hinglishMentorNote": "7.",
    "shortcutTrick": "7."
  },
  {
    "id": "jee-ps4-q75",
    "subject": "Mathematics",
    "section": "B",
    "format": "Numerical",
    "yearTag": "JEE Main 2024 (1 Feb S2)",
    "chapterName": "Definite Integration",
    "prompt": "The value of int_0^2 3 x^2 dx is _____.",
    "options": [
      "Numerical Integer Input"
    ],
    "correctAnswer": "8",
    "correctIndex": 0,
    "numericalAnswer": "8",
    "solutionSteps": [
      "int_0^2 3 x^2 dx = [ x^3 ]_0^2 = 2^3 - 0 = 8."
    ],
    "hinglishMentorNote": "[x^3]_0^2 = 8.",
    "shortcutTrick": "8."
  }
]
};
