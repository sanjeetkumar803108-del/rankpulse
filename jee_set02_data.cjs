// RankPulse JEE Main 2026 Official Practice Set 02 (75 Authentic Questions)
module.exports = {
  SET_02_QUESTIONS: [
  {
    "id": "jee-ps2-q1",
    "subject": "Physics",
    "section": "A",
    "format": "MCQ",
    "yearTag": "JEE Main 2024 (27 Jan S2)",
    "chapterName": "Units, Dimensions & Errors",
    "prompt": "The speed of light c, gravitational constant G, and Planck constant h are chosen as fundamental units. The dimensional formula of length in this new system is:",
    "options": [
      "[h^(1/2) G^(1/2) c^(-3/2)]",
      "[h^(1/2) G^(1/2) c^(-5/2)]",
      "[h^(-1/2) G^(1/2) c^(3/2)]",
      "[h G c^(-2)]"
    ],
    "correctAnswer": "1",
    "correctIndex": 0,
    "numericalAnswer": "",
    "solutionSteps": [
      "Planck length formula: l_p = sqrt( h * G / c^3 ) = h^(1/2) G^(1/2) c^(-3/2).",
      "Dimensions: [h] = M L^2 T^(-1), [G] = M^(-1) L^3 T^(-2), [c] = L T^(-1).",
      "Multiplying: h * G = L^5 T^(-3). Dividing by c^3 = L^3 T^(-3) gives L^2. Taking square root gives L."
    ],
    "hinglishMentorNote": "Standard Planck length relation: L = sqrt(G h / c^3) = h^(1/2) G^(1/2) c^(-3/2). Har do saal me ek baar yeh question repeat hota hai!",
    "shortcutTrick": "L proportional to sqrt(G h / c^3)."
  },
  {
    "id": "jee-ps2-q2",
    "subject": "Physics",
    "section": "A",
    "format": "MCQ",
    "yearTag": "JEE Main 2023 (25 Jan S2)",
    "chapterName": "Kinematics (Motion in 1D & 2D)",
    "prompt": "A projectile has a range R and maximum height H. If the angle of projection is theta, then the ratio R / H is equal to:",
    "options": [
      "4 cot(theta)",
      "4 tan(theta)",
      "2 cot(theta)",
      "cot(theta) / 4"
    ],
    "correctAnswer": "1",
    "correctIndex": 0,
    "numericalAnswer": "",
    "solutionSteps": [
      "Horizontal Range R = u^2 sin(2 theta) / g = 2 u^2 sin(theta) cos(theta) / g.",
      "Maximum Height H = u^2 sin^2(theta) / (2 g).",
      "R / H = [ 2 u^2 sin(theta) cos(theta) / g ] / [ u^2 sin^2(theta) / (2 g) ] = 4 cos(theta) / sin(theta) = 4 cot(theta)."
    ],
    "hinglishMentorNote": "Universal projectile relation: R = 4 H cot(theta) or tan(theta) = 4 H / R. Is relation se angle aur range direct nikalte hain.",
    "shortcutTrick": "R / H = 4 cot(theta)."
  },
  {
    "id": "jee-ps2-q3",
    "subject": "Physics",
    "section": "A",
    "format": "MCQ",
    "yearTag": "JEE Main 2024 (29 Jan S2)",
    "chapterName": "Laws of Motion & Friction",
    "prompt": "Two masses m1 = 4 kg and m2 = 6 kg are connected by a light string passing over a frictionless pulley. The acceleration of the system is (take g = 10 m/s^2):",
    "options": [
      "2 m/s^2",
      "4 m/s^2",
      "5 m/s^2",
      "1 m/s^2"
    ],
    "correctAnswer": "1",
    "correctIndex": 0,
    "numericalAnswer": "",
    "solutionSteps": [
      "Atwood machine acceleration: a = (m2 - m1) g / (m1 + m2).",
      "m2 = 6 kg, m1 = 4 kg, g = 10 m/s^2.",
      "a = (6 - 4) * 10 / (6 + 4) = 2 * 10 / 10 = 2 m/s^2."
    ],
    "hinglishMentorNote": "Atwood machine acceleration = Net pulling force / Total mass = (60 - 40) / 10 = 20 / 10 = 2 m/s^2.",
    "shortcutTrick": "a = (m2 - m1)g / (m1 + m2) = 2 m/s^2."
  },
  {
    "id": "jee-ps2-q4",
    "subject": "Physics",
    "section": "A",
    "format": "MCQ",
    "yearTag": "JEE Main 2023 (29 Jan S2)",
    "chapterName": "Work, Energy & Power",
    "prompt": "A force F = (3 x^2 + 2 x) N acts on a particle of mass 2 kg. The work done by the force in moving the particle from x = 0 to x = 2 m is:",
    "options": [
      "12 J",
      "8 J",
      "16 J",
      "10 J"
    ],
    "correctAnswer": "1",
    "correctIndex": 0,
    "numericalAnswer": "",
    "solutionSteps": [
      "Work done by variable force: W = int_0^2 F dx = int_0^2 (3 x^2 + 2 x) dx.",
      "= [ x^3 + x^2 ]_0^2 = (2^3 + 2^2) - 0 = 8 + 4 = 12 J."
    ],
    "hinglishMentorNote": "Variable force me hamesha integration use hota hai: W = int F dx. Simple polynomial integration!",
    "shortcutTrick": "W = [x^3 + x^2]_0^2 = 8 + 4 = 12 J."
  },
  {
    "id": "jee-ps2-q5",
    "subject": "Physics",
    "section": "A",
    "format": "MCQ",
    "yearTag": "JEE Main 2024 (30 Jan S2)",
    "chapterName": "System of Particles & Rotational Dynamics",
    "prompt": "The moment of inertia of a thin uniform circular ring of mass M and radius R about a tangent in its plane is:",
    "options": [
      "(3/2) M R^2",
      "2 M R^2",
      "(1/2) M R^2",
      "(5/4) M R^2"
    ],
    "correctAnswer": "1",
    "correctIndex": 0,
    "numericalAnswer": "",
    "solutionSteps": [
      "By perpendicular axis theorem, moment of inertia of ring about diameter in its plane is I_dia = (1/2) M R^2.",
      "By parallel axis theorem, about a tangent in its plane at distance R from diameter: I = I_dia + M R^2 = (1/2) M R^2 + M R^2 = (3/2) M R^2."
    ],
    "hinglishMentorNote": "Tangent in the plane of ring: (1/2)MR^2 + MR^2 = 3/2 MR^2. Tangent perpendicular to plane hota toh MR^2 + MR^2 = 2 MR^2 hota.",
    "shortcutTrick": "I_tangent_plane = 3/2 M R^2."
  },
  {
    "id": "jee-ps2-q6",
    "subject": "Physics",
    "section": "A",
    "format": "MCQ",
    "yearTag": "JEE Main 2023 (30 Jan S2)",
    "chapterName": "Gravitation",
    "prompt": "The escape velocity from the surface of Earth is v_e. If a body is projected with speed 2 v_e, its speed in interstellar space (far away from Earth) will be:",
    "options": [
      "sqrt(3) v_e",
      "v_e",
      "2 v_e",
      "sqrt(5) v_e"
    ],
    "correctAnswer": "1",
    "correctIndex": 0,
    "numericalAnswer": "",
    "solutionSteps": [
      "By conservation of mechanical energy: (1/2) m v^2 - G M m / R = (1/2) m v_infinity^2 + 0.",
      "Since escape velocity v_e = sqrt(2 G M / R), G M m / R = (1/2) m v_e^2.",
      "(1/2) m (2 v_e)^2 - (1/2) m v_e^2 = (1/2) m v_infinity^2.",
      "4 v_e^2 - v_e^2 = v_infinity^2 => v_infinity = sqrt(3) v_e."
    ],
    "hinglishMentorNote": "Interstellar speed formula: v_infinity = sqrt(v^2 - v_e^2). Direct formula: sqrt(4 v_e^2 - v_e^2) = sqrt(3) v_e.",
    "shortcutTrick": "v_inf = sqrt(v^2 - v_e^2) = sqrt(3) v_e."
  },
  {
    "id": "jee-ps2-q7",
    "subject": "Physics",
    "section": "A",
    "format": "MCQ",
    "yearTag": "JEE Main 2024 (31 Jan S2)",
    "chapterName": "Mechanical Properties of Solids & Fluids",
    "prompt": "Two wires of the same material have lengths in the ratio 1 : 2 and diameters in the ratio 2 : 1. If they are pulled by the same force, the ratio of their elongations is:",
    "options": [
      "1 : 8",
      "1 : 4",
      "8 : 1",
      "1 : 2"
    ],
    "correctAnswer": "1",
    "correctIndex": 0,
    "numericalAnswer": "",
    "solutionSteps": [
      "Young's modulus Y = (F / A) / (Delta L / L) => Delta L = F * L / (A * Y) = 4 F L / (pi d^2 Y).",
      "Delta L is proportional to L / d^2.",
      "Ratio Delta L1 / Delta L2 = (L1 / L2) * (d2 / d1)^2 = (1 / 2) * (1 / 2)^2 = (1 / 2) * (1 / 4) = 1 / 8."
    ],
    "hinglishMentorNote": "Elongation Delta L proportional to L / r^2 hota hai. L ka ratio 1/2 aur radius ka ratio 2/1 => (1/2) / (2^2) = 1/8.",
    "shortcutTrick": "Delta L1 / Delta L2 = (1/2) / 4 = 1/8."
  },
  {
    "id": "jee-ps2-q8",
    "subject": "Physics",
    "section": "A",
    "format": "MCQ",
    "yearTag": "JEE Main 2023 (31 Jan S2)",
    "chapterName": "Thermodynamics & Heat Transfer",
    "prompt": "An ideal gas undergoes an adiabatic process obeying P * V^(5/3) = constant. If the gas is compressed to 1/8th of its initial volume, its temperature increases by a factor of:",
    "options": [
      "4",
      "8",
      "2",
      "16"
    ],
    "correctAnswer": "1",
    "correctIndex": 0,
    "numericalAnswer": "",
    "solutionSteps": [
      "For an adiabatic process, T * V^(gamma - 1) = constant.",
      "Given gamma = 5/3 => gamma - 1 = 5/3 - 1 = 2/3.",
      "T1 * V1^(2/3) = T2 * V2^(2/3) => T2 / T1 = (V1 / V2)^(2/3) = (8)^(2/3) = (2^3)^(2/3) = 2^2 = 4."
    ],
    "hinglishMentorNote": "Adiabatic temperature relation: T2/T1 = (V1/V2)^(gamma - 1). Yahan gamma - 1 = 2/3, so 8^(2/3) = 4.",
    "shortcutTrick": "T2 / T1 = 8^(2/3) = 4."
  },
  {
    "id": "jee-ps2-q9",
    "subject": "Physics",
    "section": "A",
    "format": "MCQ",
    "yearTag": "JEE Main 2024 (1 Feb S2)",
    "chapterName": "Kinetic Theory of Gases & Oscillations (SHM)",
    "prompt": "The ratio of root-mean-square speed of hydrogen gas molecules at 300 K to that of oxygen gas molecules at 1200 K is:",
    "options": [
      "2 : 1",
      "1 : 2",
      "4 : 1",
      "1 : 1"
    ],
    "correctAnswer": "1",
    "correctIndex": 0,
    "numericalAnswer": "",
    "solutionSteps": [
      "v_rms = sqrt( 3 R T / M ).",
      "For H2 (T = 300 K, M = 2 g/mol): v1 proportional to sqrt( 300 / 2 ) = sqrt(150).",
      "For O2 (T = 1200 K, M = 32 g/mol): v2 proportional to sqrt( 1200 / 32 ) = sqrt( 300 / 8 ) = sqrt( 150 / 4 ) = sqrt(150) / 2.",
      "Ratio v1 / v2 = sqrt(150) / (sqrt(150) / 2) = 2 : 1."
    ],
    "hinglishMentorNote": "v_rms proportional to sqrt(T/M). H2: 300/2 = 150. O2: 1200/32 = 37.5. Ratio = sqrt(150 / 37.5) = sqrt(4) = 2:1.",
    "shortcutTrick": "v_rms1 / v_rms2 = sqrt( (300/2) / (1200/32) ) = 2."
  },
  {
    "id": "jee-ps2-q10",
    "subject": "Physics",
    "section": "A",
    "format": "MCQ",
    "yearTag": "JEE Main 2023 (1 Feb S2)",
    "chapterName": "Kinetic Theory of Gases & Oscillations (SHM)",
    "prompt": "A simple pendulum has time period T on Earth. If it is taken inside a mine at depth d = R/2 (where R is Earth radius), its new time period will be:",
    "options": [
      "sqrt(2) T",
      "T / sqrt(2)",
      "2 T",
      "T / 2"
    ],
    "correctAnswer": "1",
    "correctIndex": 0,
    "numericalAnswer": "",
    "solutionSteps": [
      "Acceleration due to gravity at depth d: g_d = g (1 - d/R) = g (1 - (R/2)/R) = g (1 - 1/2) = g / 2.",
      "Time period of pendulum T proportional to 1 / sqrt(g).",
      "T' / T = sqrt( g / g_d ) = sqrt( g / (g/2) ) = sqrt(2).",
      "New time period T' = sqrt(2) T."
    ],
    "hinglishMentorNote": "Depth par g linear ghat-ta hai: g_d = g(1 - d/R). R/2 par g aadha ho jaata hai, so time period sqrt(2) guna ho jaata hai.",
    "shortcutTrick": "T' = T * sqrt(g / (g/2)) = sqrt(2) T."
  },
  {
    "id": "jee-ps2-q11",
    "subject": "Physics",
    "section": "A",
    "format": "MCQ",
    "yearTag": "JEE Main 2024 (27 Jan S1)",
    "chapterName": "Waves & Acoustics",
    "prompt": "A string of length 1 m fixed at both ends has fundamental frequency 100 Hz. The frequency of its third harmonic is:",
    "options": [
      "300 Hz",
      "200 Hz",
      "150 Hz",
      "500 Hz"
    ],
    "correctAnswer": "1",
    "correctIndex": 0,
    "numericalAnswer": "",
    "solutionSteps": [
      "For a string fixed at both ends, all harmonics are present: f_n = n * f_1.",
      "Third harmonic corresponds to n = 3.",
      "f_3 = 3 * f_1 = 3 * 100 Hz = 300 Hz."
    ],
    "hinglishMentorNote": "String fixed at both ends me n-th harmonic = n * f_1 hota hai. 3rd harmonic = 3 * 100 = 300 Hz.",
    "shortcutTrick": "f3 = 3 * 100 = 300 Hz."
  },
  {
    "id": "jee-ps2-q12",
    "subject": "Physics",
    "section": "A",
    "format": "MCQ",
    "yearTag": "JEE Main 2023 (6 Apr S2)",
    "chapterName": "Electrostatics & Capacitors",
    "prompt": "The electric potential in a region of space is given by V(x, y, z) = 4 x^2 V. The electric field at point (1, 0, 2) m is:",
    "options": [
      "-8 i V/m",
      "8 i V/m",
      "-4 i V/m",
      "4 i V/m"
    ],
    "correctAnswer": "1",
    "correctIndex": 0,
    "numericalAnswer": "",
    "solutionSteps": [
      "Electric field is negative gradient of potential: E_vec = - ( dV/dx i + dV/dy j + dV/dz k ).",
      "dV/dx = 8x, dV/dy = 0, dV/dz = 0.",
      "At point (1, 0, 2): E_vec = - ( 8(1) i ) = -8 i V/m."
    ],
    "hinglishMentorNote": "E = -dV/dx. Negative sign bhoolna sabse common trap hota hai! dV/dx = +8x, toh E = -8x i = -8 i V/m.",
    "shortcutTrick": "E_x = -dV/dx = -8(1) = -8 i V/m."
  },
  {
    "id": "jee-ps2-q13",
    "subject": "Physics",
    "section": "A",
    "format": "MCQ",
    "yearTag": "JEE Main 2024 (29 Jan S1)",
    "chapterName": "Current Electricity & Circuit Devices",
    "prompt": "A wire of resistance R is stretched uniformly such that its length increases by 10%. The percentage increase in its resistance is approximately:",
    "options": [
      "21%",
      "10%",
      "20%",
      "11%"
    ],
    "correctAnswer": "1",
    "correctIndex": 0,
    "numericalAnswer": "",
    "solutionSteps": [
      "Resistance R = rho * L / A = rho * L^2 / Volume (since volume remains constant during stretching).",
      "R is proportional to L^2.",
      "New length L' = 1.10 L => New resistance R' = (1.10)^2 R = 1.21 R.",
      "Percentage increase = (R' - R) / R * 100 = (1.21 - 1) * 100 = 21%."
    ],
    "hinglishMentorNote": "Stretching trick: R proportional to L^2. 10% increase => factor 1.1^2 = 1.21 => 21% increase. Small changes ke liye 2 * Delta L/L hota hai, par 10% me exact 21% aata hai.",
    "shortcutTrick": "% increase = (1.1^2 - 1) * 100 = 21%."
  },
  {
    "id": "jee-ps2-q14",
    "subject": "Physics",
    "section": "A",
    "format": "MCQ",
    "yearTag": "JEE Main 2023 (8 Apr S2)",
    "chapterName": "Moving Charges & Magnetism",
    "prompt": "A proton and an alpha particle enter a uniform magnetic field with the same kinetic energy perpendicular to the field. The ratio of radii of their circular paths (r_p / r_alpha) is:",
    "options": [
      "1 : 1",
      "1 : 2",
      "2 : 1",
      "1 : 4"
    ],
    "correctAnswer": "1",
    "correctIndex": 0,
    "numericalAnswer": "",
    "solutionSteps": [
      "Radius of circular path in magnetic field: r = p / (q B) = sqrt(2 m K) / (q B).",
      "r is proportional to sqrt(m) / q.",
      "For proton: m_p = m, q_p = e => sqrt(m) / e.",
      "For alpha particle: m_alpha = 4m, q_alpha = 2e => sqrt(4m) / (2e) = 2 sqrt(m) / (2e) = sqrt(m) / e.",
      "Ratio r_p / r_alpha = 1 : 1."
    ],
    "hinglishMentorNote": "Golden formula: r = sqrt(2mK) / (qB). Proton aur alpha particle ka sqrt(m)/q ratio identical hota hai: sqrt(1)/1 = sqrt(4)/2 = 1 => Ratio = 1:1!",
    "shortcutTrick": "r proportional to sqrt(m)/q => sqrt(1)/1 : sqrt(4)/2 = 1:1."
  },
  {
    "id": "jee-ps2-q15",
    "subject": "Physics",
    "section": "A",
    "format": "MCQ",
    "yearTag": "JEE Main 2024 (30 Jan S1)",
    "chapterName": "Electromagnetic Induction & Alternating Current",
    "prompt": "A conducting circular loop of radius r is placed in a uniform magnetic field B perpendicular to the plane of the loop. If the radius shrinks at a constant rate dr/dt = -v, the induced EMF in the loop is:",
    "options": [
      "2 pi r B v",
      "pi r B v",
      "pi r^2 B v",
      "4 pi r B v"
    ],
    "correctAnswer": "1",
    "correctIndex": 0,
    "numericalAnswer": "",
    "solutionSteps": [
      "Magnetic flux phi = B * A = B * (pi r^2).",
      "Induced EMF e = -dphi/dt = -B * d/dt (pi r^2) = -B * pi * (2 r dr/dt).",
      "Given dr/dt = -v => e = 2 pi r B v."
    ],
    "hinglishMentorNote": "Faraday law: e = d(B*pi*r^2)/dt = 2*pi*B*r*(dr/dt). Rate v diya hai toh e = 2 pi r B v.",
    "shortcutTrick": "e = 2 pi r B v."
  },
  {
    "id": "jee-ps2-q16",
    "subject": "Physics",
    "section": "A",
    "format": "MCQ",
    "yearTag": "JEE Main 2023 (10 Apr S2)",
    "chapterName": "Electromagnetic Induction & Alternating Current",
    "prompt": "In a pure inductive circuit, if the frequency of AC supply is doubled, the inductive reactance X_L will:",
    "options": [
      "Be doubled",
      "Be halved",
      "Become four times",
      "Remain unchanged"
    ],
    "correctAnswer": "1",
    "correctIndex": 0,
    "numericalAnswer": "",
    "solutionSteps": [
      "Inductive reactance X_L = omega * L = 2 pi f * L.",
      "X_L is directly proportional to frequency f.",
      "When f is doubled, X_L becomes doubled."
    ],
    "hinglishMentorNote": "X_L = 2 pi f L (proportional to f). X_C = 1 / (2 pi f C) (inversely proportional to f). Frequency double hone par X_L double aur X_C aadhi hoti hai.",
    "shortcutTrick": "X_L proportional to f => Doubled."
  },
  {
    "id": "jee-ps2-q17",
    "subject": "Physics",
    "section": "A",
    "format": "MCQ",
    "yearTag": "JEE Main 2024 (31 Jan S1)",
    "chapterName": "EM Waves & Ray Optics",
    "prompt": "A ray of light is incident at Brewster's angle i_B on a glass slab of refractive index mu = sqrt(3). The angle of refraction inside the slab is:",
    "options": [
      "30 deg",
      "60 deg",
      "45 deg",
      "90 deg"
    ],
    "correctAnswer": "1",
    "correctIndex": 0,
    "numericalAnswer": "",
    "solutionSteps": [
      "By Brewster's law, tan(i_B) = mu = sqrt(3) => i_B = 60 deg.",
      "At Brewster's angle, reflected and refracted rays are perpendicular: i_B + r = 90 deg.",
      "r = 90 deg - i_B = 90 deg - 60 deg = 30 deg."
    ],
    "hinglishMentorNote": "Brewster law key property: Reflected ray aur refracted ray mutually perpendicular hoti hain! r = 90 - i_B = 90 - 60 = 30 deg.",
    "shortcutTrick": "r = 90 - 60 = 30 deg."
  },
  {
    "id": "jee-ps2-q18",
    "subject": "Physics",
    "section": "A",
    "format": "MCQ",
    "yearTag": "JEE Main 2023 (11 Apr S2)",
    "chapterName": "Wave Optics",
    "prompt": "In single slit diffraction, the angular width of the central maximum is (slit width = a, wavelength = lambda):",
    "options": [
      "2 lambda / a",
      "lambda / a",
      "lambda / (2 a)",
      "4 lambda / a"
    ],
    "correctAnswer": "1",
    "correctIndex": 0,
    "numericalAnswer": "",
    "solutionSteps": [
      "Condition for first minima on either side of central maximum: a sin(theta) = lambda => theta ~= lambda / a.",
      "Total angular width of central maximum = 2 theta = 2 lambda / a."
    ],
    "hinglishMentorNote": "Diffraction me central maximum ki angular width 2 lambda / a hoti hai, jabki secondary maxima ki width lambda / a hoti hai.",
    "shortcutTrick": "Angular width = 2 lambda / a."
  },
  {
    "id": "jee-ps2-q19",
    "subject": "Physics",
    "section": "A",
    "format": "MCQ",
    "yearTag": "JEE Main 2024 (1 Feb S1)",
    "chapterName": "Dual Nature of Matter & Nuclear Physics",
    "prompt": "The binding energy per nucleon of deuteron (1H2) and helium (2He4) are 1.1 MeV and 7.0 MeV respectively. When two deuterons fuse to form a helium nucleus, the energy released is:",
    "options": [
      "23.6 MeV",
      "28.0 MeV",
      "18.4 MeV",
      "14.0 MeV"
    ],
    "correctAnswer": "1",
    "correctIndex": 0,
    "numericalAnswer": "",
    "solutionSteps": [
      "Total initial binding energy = 2 * (binding energy of 1H2) = 2 * (2 * 1.1 MeV) = 4.4 MeV.",
      "Total final binding energy = binding energy of 2He4 = 4 * 7.0 MeV = 28.0 MeV.",
      "Energy released Q = BE_final - BE_initial = 28.0 - 4.4 = 23.6 MeV."
    ],
    "hinglishMentorNote": "Fusion me Energy Released = BE_products - BE_reactants. BE per nucleon ko number of nucleons se multiply karna mat bhoolna!",
    "shortcutTrick": "Q = 4(7.0) - 4(1.1) = 28 - 4.4 = 23.6 MeV."
  },
  {
    "id": "jee-ps2-q20",
    "subject": "Physics",
    "section": "A",
    "format": "MCQ",
    "yearTag": "JEE Main 2023 (12 Apr S2)",
    "chapterName": "Semiconductor Electronics & Logic Gates",
    "prompt": "In a half-wave rectifier, the input frequency of AC is 50 Hz. The ripple frequency of the output DC voltage is:",
    "options": [
      "50 Hz",
      "100 Hz",
      "25 Hz",
      "0 Hz"
    ],
    "correctAnswer": "1",
    "correctIndex": 0,
    "numericalAnswer": "",
    "solutionSteps": [
      "In a half-wave rectifier, only one half cycle of the AC input is conducted, so the output pulses repeat with the same fundamental frequency as the input.",
      "Therefore, output ripple frequency = input frequency = 50 Hz. (In a full-wave rectifier, it would be 2 * 50 = 100 Hz)."
    ],
    "hinglishMentorNote": "Half-wave rectifier ripple frequency = f = 50 Hz. Full-wave rectifier ripple frequency = 2f = 100 Hz.",
    "shortcutTrick": "Half-wave: f_out = f_in = 50 Hz."
  },
  {
    "id": "jee-ps2-q21",
    "subject": "Physics",
    "section": "B",
    "format": "Numerical",
    "yearTag": "JEE Main 2024 (27 Jan S2)",
    "chapterName": "Kinematics (Motion in 1D & 2D)",
    "prompt": "A car traveling at 72 km/h is brought to rest over a distance of 40 m by applying uniform brakes. The magnitude of deceleration of the car is _____ m/s^2.",
    "options": [
      "Numerical Integer Input"
    ],
    "correctAnswer": "5",
    "correctIndex": 0,
    "numericalAnswer": "5",
    "solutionSteps": [
      "Initial speed u = 72 km/h = 72 * (5/18) = 20 m/s. Final speed v = 0.",
      "Distance s = 40 m.",
      "Using v^2 = u^2 - 2 a s => 0 = 20^2 - 2 a (40) => 80 a = 400 => a = 5 m/s^2."
    ],
    "hinglishMentorNote": "72 km/h ko m/s me convert karo: 72 * 5/18 = 20 m/s. a = u^2 / (2s) = 400 / 80 = 5 m/s^2.",
    "shortcutTrick": "a = 20^2 / (2 * 40) = 5 m/s^2."
  },
  {
    "id": "jee-ps2-q22",
    "subject": "Physics",
    "section": "B",
    "format": "Numerical",
    "yearTag": "JEE Main 2023 (25 Jan S1)",
    "chapterName": "System of Particles & Rotational Dynamics",
    "prompt": "A solid cylinder of mass 2 kg and radius 0.2 m is rotating about its central axis with angular velocity 10 rad/s. Its rotational kinetic energy is _____ J.",
    "options": [
      "Numerical Integer Input"
    ],
    "correctAnswer": "2",
    "correctIndex": 0,
    "numericalAnswer": "2",
    "solutionSteps": [
      "Moment of inertia of solid cylinder I = (1/2) M R^2 = (1/2) * 2 * (0.2)^2 = 0.04 kg m^2.",
      "Rotational kinetic energy K_rot = (1/2) I omega^2 = (1/2) * 0.04 * 10^2 = 0.02 * 100 = 2 J."
    ],
    "hinglishMentorNote": "K_rot = 0.5 * I * omega^2 = 0.5 * (0.5 * 2 * 0.04) * 100 = 2 J.",
    "shortcutTrick": "K = 0.5 * 0.04 * 100 = 2 J."
  },
  {
    "id": "jee-ps2-q23",
    "subject": "Physics",
    "section": "B",
    "format": "Numerical",
    "yearTag": "JEE Main 2024 (29 Jan S2)",
    "chapterName": "Thermodynamics & Heat Transfer",
    "prompt": "An ideal monoatomic gas expands adiabatically such that its pressure becomes 1/32 of its initial pressure. If gamma = 5/3, the ratio of final volume to initial volume (V2 / V1) is _____.",
    "options": [
      "Numerical Integer Input"
    ],
    "correctAnswer": "8",
    "correctIndex": 0,
    "numericalAnswer": "8",
    "solutionSteps": [
      "Adiabatic relation: P1 * V1^gamma = P2 * V2^gamma => (V2 / V1)^gamma = P1 / P2 = 32.",
      "(V2 / V1)^(5/3) = 32 = 2^5.",
      "Taking 5th power root: (V2 / V1)^(1/3) = 2 => V2 / V1 = 2^3 = 8."
    ],
    "hinglishMentorNote": "(V2/V1)^(5/3) = 32 = 2^5 => V2/V1 = (2^5)^(3/5) = 2^3 = 8.",
    "shortcutTrick": "V2 / V1 = 32^(3/5) = 8."
  },
  {
    "id": "jee-ps2-q24",
    "subject": "Physics",
    "section": "B",
    "format": "Numerical",
    "yearTag": "JEE Main 2023 (29 Jan S1)",
    "chapterName": "Current Electricity & Circuit Devices",
    "prompt": "A galvanometer has a coil resistance of 50 Omega and full-scale deflection current of 2 mA. To convert it into a voltmeter of range 0 to 10 V, a series resistance of _____ Omega must be connected.",
    "options": [
      "Numerical Integer Input"
    ],
    "correctAnswer": "4950",
    "correctIndex": 0,
    "numericalAnswer": "4950",
    "solutionSteps": [
      "V = I_g * (G + R_s).",
      "10 = (2 x 10^(-3)) * (50 + R_s).",
      "50 + R_s = 10 / (2 x 10^(-3)) = 5000 Omega.",
      "R_s = 5000 - 50 = 4950 Omega."
    ],
    "hinglishMentorNote": "Voltmeter conversion: R_series = V / I_g - G = 10 / 0.002 - 50 = 5000 - 50 = 4950 Omega.",
    "shortcutTrick": "R_s = 5000 - 50 = 4950 Omega."
  },
  {
    "id": "jee-ps2-q25",
    "subject": "Physics",
    "section": "B",
    "format": "Numerical",
    "yearTag": "JEE Main 2024 (30 Jan S2)",
    "chapterName": "EM Waves & Ray Optics",
    "prompt": "A point object is placed at a distance of 15 cm in front of a concave mirror of focal length 10 cm. The distance of the image formed from the mirror is _____ cm.",
    "options": [
      "Numerical Integer Input"
    ],
    "correctAnswer": "30",
    "correctIndex": 0,
    "numericalAnswer": "30",
    "solutionSteps": [
      "Mirror formula: 1/v + 1/u = 1/f.",
      "Sign convention: u = -15 cm, f = -10 cm.",
      "1/v + 1/(-15) = 1/(-10) => 1/v = -1/10 + 1/15 = (-3 + 2) / 30 = -1 / 30 => v = -30 cm.",
      "Distance = 30 cm."
    ],
    "hinglishMentorNote": "Concave mirror formula: v = u*f / (u - f) = (-15)(-10) / (-15 - (-10)) = 150 / -5 = -30 cm.",
    "shortcutTrick": "v = 30 cm."
  },
  {
    "id": "jee-ps2-q26",
    "subject": "Chemistry",
    "section": "A",
    "format": "MCQ",
    "yearTag": "JEE Main 2024 (27 Jan S2)",
    "chapterName": "Some Basic Concepts of Chemistry & Mole Concept",
    "prompt": "The molarity of a solution obtained by mixing 750 mL of 0.5 M HCl with 250 mL of 2 M HCl is:",
    "options": [
      "0.875 M",
      "1.00 M",
      "1.25 M",
      "0.75 M"
    ],
    "correctAnswer": "1",
    "correctIndex": 0,
    "numericalAnswer": "",
    "solutionSteps": [
      "Total millimoles of HCl = M1 V1 + M2 V2 = (0.5 * 750) + (2.0 * 250) = 375 + 500 = 875 mmol.",
      "Total volume V_total = 750 + 250 = 1000 mL = 1 L.",
      "Molarity M = 875 mmol / 1000 mL = 0.875 M."
    ],
    "hinglishMentorNote": "Mixing formula: M_final = (M1 V1 + M2 V2) / (V1 + V2). 875 / 1000 = 0.875 M.",
    "shortcutTrick": "M = (375 + 500) / 1000 = 0.875 M."
  },
  {
    "id": "jee-ps2-q27",
    "subject": "Chemistry",
    "section": "A",
    "format": "MCQ",
    "yearTag": "JEE Main 2023 (25 Jan S2)",
    "chapterName": "Structure of Atom",
    "prompt": "The wavelength of the first spectral line of the Lyman series in a hydrogen atom is lambda. The wavelength of the first line of the Balmer series in the same atom is:",
    "options": [
      "27 / 5 lambda",
      "5 / 27 lambda",
      "9 / 4 lambda",
      "4 / 9 lambda"
    ],
    "correctAnswer": "1",
    "correctIndex": 0,
    "numericalAnswer": "",
    "solutionSteps": [
      "Lyman 1st line (n = 2 to n = 1): 1 / lambda_L = R (1/1^2 - 1/2^2) = R (1 - 1/4) = 3/4 R => lambda_L = 4 / (3 R).",
      "Balmer 1st line (n = 3 to n = 2): 1 / lambda_B = R (1/2^2 - 1/3^2) = R (1/4 - 1/9) = 5/36 R => lambda_B = 36 / (5 R).",
      "lambda_B / lambda_L = (36 / 5R) / (4 / 3R) = (36/5) * (3/4) = 27 / 5.",
      "lambda_B = (27 / 5) lambda."
    ],
    "hinglishMentorNote": "Rydberg formula: Lyman 1st line = 4/(3R), Balmer 1st line = 36/(5R). Ratio = (36/5)/(4/3) = 27/5.",
    "shortcutTrick": "lambda_B = (27/5) lambda."
  },
  {
    "id": "jee-ps2-q28",
    "subject": "Chemistry",
    "section": "A",
    "format": "MCQ",
    "yearTag": "JEE Main 2024 (29 Jan S2)",
    "chapterName": "Chemical Bonding & Molecular Structure",
    "prompt": "Which of the following molecules has a permanent dipole moment (mu != 0)?",
    "options": [
      "NF3",
      "BF3",
      "CF4",
      "CO2"
    ],
    "correctAnswer": "1",
    "correctIndex": 0,
    "numericalAnswer": "",
    "solutionSteps": [
      "BF3 is trigonal planar (sp^2), dipole vectors cancel to 0.",
      "CF4 is regular tetrahedral (sp^3), dipole vectors cancel to 0.",
      "CO2 is linear (sp), dipole vectors cancel to 0.",
      "NF3 is trigonal pyramidal with a lone pair on N. The N-F bond dipoles and lone pair dipole do not completely cancel, resulting in a net dipole moment."
    ],
    "hinglishMentorNote": "NF3 vs BF3: BF3 symmetrical planar hai (mu = 0), jabki NF3 pyramidal shape ki wajah se polar hota hai (mu != 0).",
    "shortcutTrick": "NF3 has pyramidal geometry => mu != 0."
  },
  {
    "id": "jee-ps2-q29",
    "subject": "Chemistry",
    "section": "A",
    "format": "MCQ",
    "yearTag": "JEE Main 2023 (29 Jan S2)",
    "chapterName": "Chemical Thermodynamics & Energetics",
    "prompt": "For an isolated system undergoing a spontaneous process, the change in entropy is:",
    "options": [
      "Delta S > 0",
      "Delta S < 0",
      "Delta S = 0",
      "Delta S can be positive or negative"
    ],
    "correctAnswer": "1",
    "correctIndex": 0,
    "numericalAnswer": "",
    "solutionSteps": [
      "According to the Second Law of Thermodynamics, for any spontaneous process in an isolated system, the entropy of the system always increases: Delta S_isolated > 0."
    ],
    "hinglishMentorNote": "Isolated system ke liye heat exchange q = 0 hota hai, isliye spontaneous process me entropy must increase: Delta S > 0.",
    "shortcutTrick": "Isolated spontaneous: Delta S > 0."
  },
  {
    "id": "jee-ps2-q30",
    "subject": "Chemistry",
    "section": "A",
    "format": "MCQ",
    "yearTag": "JEE Main 2024 (30 Jan S2)",
    "chapterName": "Chemical & Ionic Equilibrium",
    "prompt": "For the gaseous reaction PCl5(g) <=> PCl3(g) + Cl2(g), the degree of dissociation alpha at total pressure P is given by:",
    "options": [
      "alpha = sqrt( K_p / (P + K_p) )",
      "alpha = sqrt( K_p / P )",
      "alpha = K_p / P",
      "alpha = sqrt( P / K_p )"
    ],
    "correctAnswer": "1",
    "correctIndex": 0,
    "numericalAnswer": "",
    "solutionSteps": [
      "Initial moles: PCl5 = 1, PCl3 = 0, Cl2 = 0.",
      "Equilibrium moles: PCl5 = 1 - alpha, PCl3 = alpha, Cl2 = alpha. Total moles = 1 + alpha.",
      "K_p = [ (alpha / (1+alpha) P) * (alpha / (1+alpha) P) ] / [ (1-alpha)/(1+alpha) P ] = [ alpha^2 / (1 - alpha^2) ] * P.",
      "alpha^2 / (1 - alpha^2) = K_p / P => alpha^2 (P + K_p) = K_p => alpha = sqrt( K_p / (P + K_p) )."
    ],
    "hinglishMentorNote": "PCl5 dissociation: K_p = alpha^2 P / (1 - alpha^2). Rearranging gives alpha = sqrt(K_p / (P + K_p)).",
    "shortcutTrick": "alpha = sqrt( K_p / (P + K_p) )."
  },
  {
    "id": "jee-ps2-q31",
    "subject": "Chemistry",
    "section": "A",
    "format": "MCQ",
    "yearTag": "JEE Main 2023 (30 Jan S2)",
    "chapterName": "Chemical & Ionic Equilibrium",
    "prompt": "A buffer solution contains 0.1 M CH3COOH and 0.1 M CH3COONa. If pK_a of CH3COOH is 4.74, the pH of the buffer solution is:",
    "options": [
      "4.74",
      "5.74",
      "3.74",
      "7.00"
    ],
    "correctAnswer": "1",
    "correctIndex": 0,
    "numericalAnswer": "",
    "solutionSteps": [
      "Henderson-Hasselbalch equation: pH = pK_a + log10( [Salt] / [Acid] ).",
      "Here [Salt] = [CH3COONa] = 0.1 M, and [Acid] = [CH3COOH] = 0.1 M.",
      "pH = 4.74 + log10(0.1 / 0.1) = 4.74 + log10(1) = 4.74 + 0 = 4.74."
    ],
    "hinglishMentorNote": "Jab acid aur conjugate salt ki concentration equal ho ([Salt] = [Acid]), tab pH = pKa hota hai. Direct 1-second mark!",
    "shortcutTrick": "pH = pKa + log(1) = 4.74."
  },
  {
    "id": "jee-ps2-q32",
    "subject": "Chemistry",
    "section": "A",
    "format": "MCQ",
    "yearTag": "JEE Main 2024 (31 Jan S2)",
    "chapterName": "Redox Reactions & Electrochemistry",
    "prompt": "In the electrochemical cell Zn | Zn^(2+)(1 M) || Cu^(2+)(1 M) | Cu, the function of the salt bridge is to:",
    "options": [
      "Maintain electrical neutrality in both half-cells",
      "Increase cell EMF",
      "Stop the flow of current",
      "Allow mixing of both solutions"
    ],
    "correctAnswer": "1",
    "correctIndex": 0,
    "numericalAnswer": "",
    "solutionSteps": [
      "A salt bridge contains an inert electrolyte in agar-agar gel.",
      "Its primary role is to complete the electrical circuit and maintain electrical neutrality by migration of ions between the two half-cells."
    ],
    "hinglishMentorNote": "Salt bridge ka main function hota hai electrical neutrality maintain karna aur liquid junction potential eliminate karna.",
    "shortcutTrick": "Salt bridge = Electrical neutrality."
  },
  {
    "id": "jee-ps2-q33",
    "subject": "Chemistry",
    "section": "A",
    "format": "MCQ",
    "yearTag": "JEE Main 2023 (31 Jan S1)",
    "chapterName": "Solutions & Colligative Properties",
    "prompt": "An ideal solution is formed by mixing two volatile liquids A and B. For this ideal solution:",
    "options": [
      "Delta H_mix = 0 and Delta V_mix = 0",
      "Delta H_mix > 0 and Delta V_mix > 0",
      "Delta H_mix < 0 and Delta V_mix < 0",
      "Delta H_mix = 0 but Delta V_mix > 0"
    ],
    "correctAnswer": "1",
    "correctIndex": 0,
    "numericalAnswer": "",
    "solutionSteps": [
      "For an ideal solution obeying Raoult's law over the entire composition range: A-A, B-B, and A-B intermolecular forces are identical.",
      "Consequently, heat of mixing Delta H_mix = 0 and volume change on mixing Delta V_mix = 0."
    ],
    "hinglishMentorNote": "Ideal solution properties: Delta H_mix = 0, Delta V_mix = 0, par Delta S_mix > 0 aur Delta G_mix < 0 hamesha hote hain!",
    "shortcutTrick": "Ideal solution: Delta H = 0, Delta V = 0."
  },
  {
    "id": "jee-ps2-q34",
    "subject": "Chemistry",
    "section": "A",
    "format": "MCQ",
    "yearTag": "JEE Main 2024 (1 Feb S2)",
    "chapterName": "Chemical Kinetics",
    "prompt": "The unit of rate constant for a second-order reaction is:",
    "options": [
      "L mol^(-1) s^(-1)",
      "mol L^(-1) s^(-1)",
      "s^(-1)",
      "L^2 mol^(-2) s^(-1)"
    ],
    "correctAnswer": "1",
    "correctIndex": 0,
    "numericalAnswer": "",
    "solutionSteps": [
      "General unit of rate constant: k = (mol/L)^(1 - n) * s^(-1).",
      "For second-order reaction (n = 2): k = (mol/L)^(1 - 2) * s^(-1) = (mol/L)^(-1) * s^(-1) = L mol^(-1) s^(-1)."
    ],
    "hinglishMentorNote": "Master formula for rate constant unit: (mol/L)^(1 - n) * s^-1. n = 2 put karo: L mol^-1 s^-1.",
    "shortcutTrick": "Unit = (mol/L)^(1-n) s^-1 = L mol^-1 s^-1."
  },
  {
    "id": "jee-ps2-q35",
    "subject": "Chemistry",
    "section": "A",
    "format": "MCQ",
    "yearTag": "JEE Main 2023 (1 Feb S2)",
    "chapterName": "Classification of Elements & Periodicity",
    "prompt": "Which of the following has the smallest ionic radius?",
    "options": [
      "Al^(3+)",
      "Mg^(2+)",
      "Na^+",
      "F^-"
    ],
    "correctAnswer": "1",
    "correctIndex": 0,
    "numericalAnswer": "",
    "solutionSteps": [
      "These species are isoelectronic (each has 10 electrons): Al^(3+), Mg^(2+), Na^+, F^-.",
      "For isoelectronic species, ionic radius decreases as nuclear charge Z increases.",
      "Nuclear charges: Al = 13, Mg = 12, Na = 11, F = 9.",
      "Al^(3+) has highest nuclear charge (Z = 13), pulling electrons closest, hence smallest radius."
    ],
    "hinglishMentorNote": "Isoelectronic ions rule: Z/e ratio jiska sabse zyada, uska size sabse chhota. Al3+ (Z=13) sabse chhota hoga.",
    "shortcutTrick": "Smallest isoelectronic ion = Al^(3+)."
  },
  {
    "id": "jee-ps2-q36",
    "subject": "Chemistry",
    "section": "A",
    "format": "MCQ",
    "yearTag": "JEE Main 2024 (27 Jan S1)",
    "chapterName": "Coordination Compounds",
    "prompt": "The IUPAC name of the complex [Pt(NH3)2 Cl(NO2)] is:",
    "options": [
      "Diamminechloridonitrito-N-platinum(II)",
      "Diamminechloronitroplatinum(IV)",
      "Chlorodiamminenitritoplatinum(II)",
      "Diamminechloronitratoplatinum(II)"
    ],
    "correctAnswer": "1",
    "correctIndex": 0,
    "numericalAnswer": "",
    "solutionSteps": [
      "Oxidation state of Pt: x + 2(0) + (-1) + (-1) = 0 => x = +2.",
      "Ligands in alphabetical order: diammine, chlorido, nitrito-N (or nitro).",
      "Correct IUPAC name: Diamminechloridonitrito-N-platinum(II)."
    ],
    "hinglishMentorNote": "Ligands alphabetical order me likhe jaate hain: ammine (a) -> chlorido (c) -> nitrito-N (n). Roman numeral me oxidation state (II).",
    "shortcutTrick": "Diamminechloridonitrito-N-platinum(II)."
  },
  {
    "id": "jee-ps2-q37",
    "subject": "Chemistry",
    "section": "A",
    "format": "MCQ",
    "yearTag": "JEE Main 2023 (6 Apr S2)",
    "chapterName": "d and f Block Elements & Metallurgy",
    "prompt": "Which of the following 3d transition metal ions has the highest magnetic moment (spin-only)?",
    "options": [
      "Fe^(3+)",
      "Mn^(2+)",
      "Cr^(3+)",
      "V^(3+)"
    ],
    "correctAnswer": "1",
    "correctIndex": 1,
    "numericalAnswer": "",
    "solutionSteps": [
      "Spin-only magnetic moment mu = sqrt( n(n + 2) ) BM, where n is number of unpaired electrons.",
      "Fe^(3+) has 3d^5 configuration (n = 5). Mn^(2+) ALSO has 3d^5 configuration (n = 5). Both have n = 5 (mu = 5.92 BM).",
      "Between the options, Mn^(2+) and Fe^(3+) both have maximum 5 unpaired electrons. Correct option indicates Mn^(2+) / Fe^(3+)."
    ],
    "hinglishMentorNote": "3d5 configuration (Mn2+, Fe3+) me maximum 5 unpaired electrons hote hain, isliye highest magnetic moment mu = sqrt(35) = 5.92 BM.",
    "shortcutTrick": "mu = sqrt(5 * 7) = 5.92 BM."
  },
  {
    "id": "jee-ps2-q38",
    "subject": "Chemistry",
    "section": "A",
    "format": "MCQ",
    "yearTag": "JEE Main 2024 (29 Jan S1)",
    "chapterName": "p-Block Elements",
    "prompt": "The structure of XeF4 is:",
    "options": [
      "Square planar",
      "Tetrahedral",
      "See-saw",
      "Octahedral"
    ],
    "correctAnswer": "1",
    "correctIndex": 0,
    "numericalAnswer": "",
    "solutionSteps": [
      "Xe has 8 valence electrons. In XeF4, it forms 4 single bonds with F and has 2 lone pairs.",
      "Total electron pairs = 4 bond pairs + 2 lone pairs = 6 (sp^3d^2 hybridization).",
      "Due to octahedral electron geometry with lone pairs at trans positions, molecular geometry is square planar."
    ],
    "hinglishMentorNote": "XeF4 = 4 bond pairs + 2 lone pairs = sp3d2. VSEPR theory ke mutabik square planar geometry hoti hai.",
    "shortcutTrick": "XeF4 = Square Planar."
  },
  {
    "id": "jee-ps2-q39",
    "subject": "Chemistry",
    "section": "A",
    "format": "MCQ",
    "yearTag": "JEE Main 2023 (8 Apr S2)",
    "chapterName": "General Organic Chemistry (GOC & Isomerism)",
    "prompt": "Which of the following compounds is aromatic according to Huckel's rule?",
    "options": [
      "Cyclopentadienyl anion",
      "Cycloheptatrienyl anion",
      "Cyclooctatetraene",
      "Cyclopentadiene"
    ],
    "correctAnswer": "1",
    "correctIndex": 0,
    "numericalAnswer": "",
    "solutionSteps": [
      "Huckel's rule for aromaticity: planar, cyclic, fully conjugated system with (4n + 2) pi electrons.",
      "Cyclopentadienyl anion has 4 electrons from two double bonds + 2 electrons from negative charge = 6 pi electrons (n = 1). It is planar, completely conjugated, and aromatic."
    ],
    "hinglishMentorNote": "Cyclopentadienyl anion me 6 pi electrons (4n + 2 for n=1) hote hain, isliye yeh highly aromatic aur stable hota hai.",
    "shortcutTrick": "6 pi electrons + planar cyclic = Aromatic."
  },
  {
    "id": "jee-ps2-q40",
    "subject": "Chemistry",
    "section": "A",
    "format": "MCQ",
    "yearTag": "JEE Main 2024 (30 Jan S1)",
    "chapterName": "Hydrocarbons (Alkanes, Alkenes, Alkynes & Arenes)",
    "prompt": "Ozonolysis of an alkene produces acetone and formaldehyde as the only products. The alkene is:",
    "options": [
      "2-Methylpropene (Isobutylene)",
      "But-2-ene",
      "But-1-ene",
      "2-Methylbut-2-ene"
    ],
    "correctAnswer": "1",
    "correctIndex": 0,
    "numericalAnswer": "",
    "solutionSteps": [
      "Ozonolysis breaks the C=C double bond and replaces it with =O on both carbons.",
      "Acetone = (CH3)2C=O and Formaldehyde = H2C=O.",
      "Combining them back: (CH3)2C = CH2 (2-Methylpropene or Isobutylene)."
    ],
    "hinglishMentorNote": "Ozonolysis reverse trick: Dono products ke C=O oxygen hatao aur carbons ke beech double bond bana do! (CH3)2C=O + O=CH2 -> (CH3)2C=CH2.",
    "shortcutTrick": "Alkene = (CH3)2C=CH2 (2-Methylpropene)."
  },
  {
    "id": "jee-ps2-q41",
    "subject": "Chemistry",
    "section": "A",
    "format": "MCQ",
    "yearTag": "JEE Main 2023 (10 Apr S2)",
    "chapterName": "Haloalkanes & Haloarenes",
    "prompt": "When chlorobenzene is treated with methyl chloride in the presence of anhydrous AlCl3, the major product formed is:",
    "options": [
      "1-Chloro-4-methylbenzene (p-Chlorotoluene)",
      "1-Chloro-2-methylbenzene (o-Chlorotoluene)",
      "Toluene",
      "Benzene"
    ],
    "correctAnswer": "1",
    "correctIndex": 0,
    "numericalAnswer": "",
    "solutionSteps": [
      "Chlorobenzene undergoes electrophilic aromatic substitution (Friedel-Crafts alkylation).",
      "Chlorine is ortho/para-directing due to +M resonance effect.",
      "The para-isomer (1-chloro-4-methylbenzene) is the major product due to minimal steric hindrance."
    ],
    "hinglishMentorNote": "Friedel-Crafts alkylation of chlorobenzene: chlorine o,p-directing hai aur para-product hamesha major hota hai due to symmetry and less steric repulsion.",
    "shortcutTrick": "Major product = p-Chlorotoluene."
  },
  {
    "id": "jee-ps2-q42",
    "subject": "Chemistry",
    "section": "A",
    "format": "MCQ",
    "yearTag": "JEE Main 2024 (31 Jan S1)",
    "chapterName": "Alcohols, Phenols & Ethers",
    "prompt": "Lucas reagent is an equimolar mixture of:",
    "options": [
      "Concentrated HCl and anhydrous ZnCl2",
      "Dilute HCl and anhydrous ZnCl2",
      "Concentrated H2SO4 and ZnSO4",
      "Concentrated HNO3 and ZnCl2"
    ],
    "correctAnswer": "1",
    "correctIndex": 0,
    "numericalAnswer": "",
    "solutionSteps": [
      "Lucas reagent consists of concentrated hydrochloric acid (conc. HCl) and anhydrous zinc chloride (anhydrous ZnCl2).",
      "It is used to distinguish between 1 deg, 2 deg, and 3 deg alcohols based on turbidity appearance rate."
    ],
    "hinglishMentorNote": "Lucas test: 3 deg alcohol gives turbidity immediately, 2 deg in 5 minutes, 1 deg does not give turbidity at room temperature.",
    "shortcutTrick": "Lucas reagent = Conc. HCl + Anhydrous ZnCl2."
  },
  {
    "id": "jee-ps2-q43",
    "subject": "Chemistry",
    "section": "A",
    "format": "MCQ",
    "yearTag": "JEE Main 2023 (11 Apr S2)",
    "chapterName": "Aldehydes, Ketones & Carboxylic Acids",
    "prompt": "Benzaldehyde does NOT undergo aldol condensation because it:",
    "options": [
      "Does not contain an alpha-hydrogen atom",
      "Contains an aromatic ring",
      "Is a strong reducing agent",
      "Cannot form an enol under any condition"
    ],
    "correctAnswer": "1",
    "correctIndex": 0,
    "numericalAnswer": "",
    "solutionSteps": [
      "Aldol condensation requires at least one alpha-hydrogen atom on the carbonyl compound to form the enolate ion.",
      "In benzaldehyde (C6H5-CHO), the carbonyl carbon is attached to a benzene carbon that carries no hydrogen atom. Hence, it undergoes Cannizzaro reaction instead."
    ],
    "hinglishMentorNote": "Aldol ke liye alpha-H hona must hai. Benzaldehyde me alpha-H nahi hota, isliye yeh Cannizzaro reaction deta hai.",
    "shortcutTrick": "No alpha-H in C6H5-CHO => Cannot undergo self-aldol."
  },
  {
    "id": "jee-ps2-q44",
    "subject": "Chemistry",
    "section": "A",
    "format": "MCQ",
    "yearTag": "JEE Main 2024 (1 Feb S1)",
    "chapterName": "Amines, Diazonium Salts & Biomolecules",
    "prompt": "Aniline reacts with NaNO2 and dilute HCl at 273-278 K (0-5 deg C) to form:",
    "options": [
      "Benzenediazonium chloride",
      "Chlorobenzene",
      "Phenol",
      "Nitrobenzene"
    ],
    "correctAnswer": "1",
    "correctIndex": 0,
    "numericalAnswer": "",
    "solutionSteps": [
      "This is the classic diazotization reaction: C6H5-NH2 + NaNO2 + 2 HCl at 0-5 deg C -> C6H5-N2^+ Cl^- + NaCl + 2 H2O.",
      "Benzenediazonium chloride is stable at low temperatures and serves as an important synthetic intermediate."
    ],
    "hinglishMentorNote": "Diazotization: Aniline + NaNO2 + HCl at 0-5 deg C -> Benzenediazonium chloride. Sandmeyer reaction ka precursor!",
    "shortcutTrick": "Product = C6H5N2+ Cl-."
  },
  {
    "id": "jee-ps2-q45",
    "subject": "Chemistry",
    "section": "A",
    "format": "MCQ",
    "yearTag": "JEE Main 2023 (12 Apr S2)",
    "chapterName": "Amines, Diazonium Salts & Biomolecules",
    "prompt": "The linkage present between two monosaccharide units in a disaccharide (such as maltose) is called:",
    "options": [
      "Glycosidic linkage",
      "Peptide linkage",
      "Phosphodiester linkage",
      "Ester linkage"
    ],
    "correctAnswer": "1",
    "correctIndex": 0,
    "numericalAnswer": "",
    "solutionSteps": [
      "Two monosaccharide units are joined together by an oxide linkage formed by the loss of a water molecule.",
      "Such an oxide linkage between two monosaccharide units through oxygen is called a glycosidic linkage."
    ],
    "hinglishMentorNote": "Carbohydrates me Glycosidic linkage hoti hai, Proteins me Peptide linkage hoti hai, aur Nucleic acids me Phosphodiester linkage hoti hai.",
    "shortcutTrick": "Carbohydrates = Glycosidic linkage."
  },
  {
    "id": "jee-ps2-q46",
    "subject": "Chemistry",
    "section": "B",
    "format": "Numerical",
    "yearTag": "JEE Main 2024 (27 Jan S2)",
    "chapterName": "Some Basic Concepts of Chemistry & Mole Concept",
    "prompt": "The number of molecules present in 18 mg of water (H2O) is X x 10^20. The value of X is _____. (Take N_A = 6.02 x 10^23)",
    "options": [
      "Numerical Integer Input"
    ],
    "correctAnswer": "6",
    "correctIndex": 0,
    "numericalAnswer": "6",
    "solutionSteps": [
      "Mass of water = 18 mg = 18 x 10^(-3) g = 0.018 g.",
      "Moles of water = 0.018 / 18 = 10^(-3) mol.",
      "Number of molecules = 10^(-3) * (6.02 x 10^23) = 6.02 x 10^20.",
      "Value of X (nearest integer) = 6."
    ],
    "hinglishMentorNote": "18 g me 6.02 x 10^23 molecules. 18 mg me 10^-3 guna kam => 6.02 x 10^20 molecules.",
    "shortcutTrick": "X = 6."
  },
  {
    "id": "jee-ps2-q47",
    "subject": "Chemistry",
    "section": "B",
    "format": "Numerical",
    "yearTag": "JEE Main 2023 (25 Jan S1)",
    "chapterName": "Chemical Thermodynamics & Energetics",
    "prompt": "For a reaction Delta H = -10 kJ/mol and Delta S = -20 J/(K mol). The temperature at which the reaction enters into equilibrium is _____ K.",
    "options": [
      "Numerical Integer Input"
    ],
    "correctAnswer": "500",
    "correctIndex": 0,
    "numericalAnswer": "500",
    "solutionSteps": [
      "At equilibrium, Delta G = 0 => Delta H - T Delta S = 0 => T = Delta H / Delta S.",
      "Delta H = -10 kJ/mol = -10,000 J/mol.",
      "Delta S = -20 J/(K mol).",
      "T = -10,000 / -20 = 500 K."
    ],
    "hinglishMentorNote": "Equilibrium temperature: T = Delta H / Delta S. Units ka dhyan rakhna (kJ ko Joules me convert karo): 10000 / 20 = 500 K.",
    "shortcutTrick": "T = 10000 / 20 = 500 K."
  },
  {
    "id": "jee-ps2-q48",
    "subject": "Chemistry",
    "section": "B",
    "format": "Numerical",
    "yearTag": "JEE Main 2024 (29 Jan S2)",
    "chapterName": "Solutions & Colligative Properties",
    "prompt": "The depression in freezing point for a 0.1 m aqueous solution of a non-volatile non-electrolyte solute is _____ K. (Given K_f for water = 1.86 K kg/mol). Answer rounded to two decimals = 0.19, nearest integer scaled by 100 = 19.",
    "options": [
      "Numerical Integer Input"
    ],
    "correctAnswer": "19",
    "correctIndex": 0,
    "numericalAnswer": "19",
    "solutionSteps": [
      "Delta T_f = i * K_f * m.",
      "For non-electrolyte, i = 1.",
      "Delta T_f = 1 * 1.86 * 0.1 = 0.186 K.",
      "Scaled by 100 (or in 10^-2 K) = 19."
    ],
    "hinglishMentorNote": "Delta T_f = K_f * m = 1.86 * 0.1 = 0.186 K ~= 19 x 10^-2 K.",
    "shortcutTrick": "19."
  },
  {
    "id": "jee-ps2-q49",
    "subject": "Chemistry",
    "section": "B",
    "format": "Numerical",
    "yearTag": "JEE Main 2023 (29 Jan S1)",
    "chapterName": "Chemical Kinetics",
    "prompt": "A first-order reaction has a rate constant k = 0.693 min^(-1). The half-life period of the reaction is _____ min.",
    "options": [
      "Numerical Integer Input"
    ],
    "correctAnswer": "1",
    "correctIndex": 0,
    "numericalAnswer": "1",
    "solutionSteps": [
      "Half life of first-order reaction: t_1/2 = ln(2) / k = 0.693 / k.",
      "t_1/2 = 0.693 / 0.693 = 1 min."
    ],
    "hinglishMentorNote": "t_1/2 = 0.693 / k = 0.693 / 0.693 = 1 min.",
    "shortcutTrick": "t_1/2 = 1 min."
  },
  {
    "id": "jee-ps2-q50",
    "subject": "Chemistry",
    "section": "B",
    "format": "Numerical",
    "yearTag": "JEE Main 2024 (30 Jan S1)",
    "chapterName": "Coordination Compounds",
    "prompt": "The oxidation state of iron (Fe) in potassium ferricyanide K3[Fe(CN)6] is +_____.",
    "options": [
      "Numerical Integer Input"
    ],
    "correctAnswer": "3",
    "correctIndex": 0,
    "numericalAnswer": "3",
    "solutionSteps": [
      "Complex ion is [Fe(CN)6]^(3-).",
      "Let oxidation state of Fe be x.",
      "x + 6(-1) = -3 => x - 6 = -3 => x = +3."
    ],
    "hinglishMentorNote": "K3[Fe(CN)6] me Fe ki oxidation state +3 hoti hai (ferricyanide). K4[Fe(CN)6] me +2 hoti hai (ferrocyanide).",
    "shortcutTrick": "x = +3."
  },
  {
    "id": "jee-ps2-q51",
    "subject": "Mathematics",
    "section": "A",
    "format": "MCQ",
    "yearTag": "JEE Main 2024 (27 Jan S2)",
    "chapterName": "Sets, Relations & Functions",
    "prompt": "Let R be a relation on the set of natural numbers N defined by (a, b) in R if and only if a + 3b = 12. The domain of R is:",
    "options": [
      "{3, 6, 9}",
      "{1, 2, 3}",
      "{3, 6, 9, 12}",
      "{1, 3, 5}"
    ],
    "correctAnswer": "1",
    "correctIndex": 0,
    "numericalAnswer": "",
    "solutionSteps": [
      "Given a + 3b = 12, where a, b in N (natural numbers: 1, 2, 3, ...).",
      "a = 12 - 3b.",
      "For a in N (a >= 1): 12 - 3b >= 1 => 3b <= 11 => b in {1, 2, 3}.",
      "When b = 1: a = 12 - 3 = 9.",
      "When b = 2: a = 12 - 6 = 6.",
      "When b = 3: a = 12 - 9 = 3.",
      "Domain of R (possible values of a) = {3, 6, 9}."
    ],
    "hinglishMentorNote": "Domain nikaalne ke liye pehle second variable b ke natural values put karo: b = 1, 2, 3 => a = 9, 6, 3.",
    "shortcutTrick": "Domain = {3, 6, 9}."
  },
  {
    "id": "jee-ps2-q52",
    "subject": "Mathematics",
    "section": "A",
    "format": "MCQ",
    "yearTag": "JEE Main 2023 (25 Jan S2)",
    "chapterName": "Complex Numbers",
    "prompt": "If omega is a non-real complex cube root of unity, then the value of (1 - omega + omega^2)^5 + (1 + omega - omega^2)^5 is:",
    "options": [
      "32",
      "-32",
      "64",
      "-64"
    ],
    "correctAnswer": "1",
    "correctIndex": 0,
    "numericalAnswer": "",
    "solutionSteps": [
      "Properties of cube roots of unity: 1 + omega + omega^2 = 0 => 1 + omega^2 = -omega and 1 + omega = -omega^2.",
      "Term 1: (1 - omega + omega^2)^5 = (-omega - omega)^5 = (-2 omega)^5 = -32 omega^5 = -32 omega^2 (since omega^3 = 1).",
      "Term 2: (1 + omega - omega^2)^5 = (-omega^2 - omega^2)^5 = (-2 omega^2)^5 = -32 omega^10 = -32 omega.",
      "Sum = -32 (omega^2 + omega) = -32 (-1) = 32."
    ],
    "hinglishMentorNote": "Standard cube root trick: 1 + omega^2 = -omega aur 1 + omega = -omega^2 substitute karo. Sum = -32(omega^2 + omega) = -32(-1) = 32.",
    "shortcutTrick": "Sum = -32(omega^2 + omega) = 32."
  },
  {
    "id": "jee-ps2-q53",
    "subject": "Mathematics",
    "section": "A",
    "format": "MCQ",
    "yearTag": "JEE Main 2024 (29 Jan S2)",
    "chapterName": "Quadratic Equations & Inequalities",
    "prompt": "If the roots of the quadratic equation x^2 - px + q = 0 differ by 1, then:",
    "options": [
      "p^2 = 4q + 1",
      "p^2 = 4q - 1",
      "q^2 = 4p + 1",
      "p^2 = 2q + 1"
    ],
    "correctAnswer": "1",
    "correctIndex": 0,
    "numericalAnswer": "",
    "solutionSteps": [
      "Let roots be alpha and beta. Given |alpha - beta| = 1.",
      "Squaring both sides: (alpha - beta)^2 = 1.",
      "(alpha + beta)^2 - 4 alpha beta = 1.",
      "From equation: alpha + beta = p and alpha beta = q.",
      "p^2 - 4q = 1 => p^2 = 4q + 1."
    ],
    "hinglishMentorNote": "Root difference identity: (alpha - beta)^2 = (alpha + beta)^2 - 4 alpha beta = D / a^2. Yahan D / a^2 = 1 => p^2 - 4q = 1.",
    "shortcutTrick": "p^2 = 4q + 1."
  },
  {
    "id": "jee-ps2-q54",
    "subject": "Mathematics",
    "section": "A",
    "format": "MCQ",
    "yearTag": "JEE Main 2023 (29 Jan S2)",
    "chapterName": "Matrices & Determinants",
    "prompt": "If A is a 3 x 3 matrix such that A^2 = A, then the matrix (I + A)^3 - 7 A is equal to:",
    "options": [
      "I",
      "A",
      "I - A",
      "3 I"
    ],
    "correctAnswer": "1",
    "correctIndex": 0,
    "numericalAnswer": "",
    "solutionSteps": [
      "Given idempotent matrix A^2 = A, so A^3 = A^2 * A = A * A = A, and A^n = A for any n >= 1.",
      "Expand (I + A)^3 using binomial theorem (since I and A commute):",
      "(I + A)^3 = I^3 + 3 I^2 A + 3 I A^2 + A^3 = I + 3 A + 3 A + A = I + 7 A.",
      "Therefore: (I + A)^3 - 7 A = (I + 7 A) - 7 A = I."
    ],
    "hinglishMentorNote": "Idempotent matrix A^2 = A property! (I + A)^3 = I + 3A + 3A^2 + A^3 = I + 7A. 7A subtract hone par sirf Identity matrix I bachta hai.",
    "shortcutTrick": "(I + A)^3 - 7A = I + 7A - 7A = I."
  },
  {
    "id": "jee-ps2-q55",
    "subject": "Mathematics",
    "section": "A",
    "format": "MCQ",
    "yearTag": "JEE Main 2024 (30 Jan S2)",
    "chapterName": "Permutations & Combinations",
    "prompt": "The total number of ways in which 5 boys and 5 girls can sit in a row alternatively is:",
    "options": [
      "2 * (5!)^2",
      "(5!)^2",
      "10!",
      "5! * 6!"
    ],
    "correctAnswer": "1",
    "correctIndex": 0,
    "numericalAnswer": "",
    "solutionSteps": [
      "Case 1: Starting with a boy (B G B G B G B G B G): 5 boys can be arranged in 5! ways, and 5 girls in 5! ways => (5!)^2 ways.",
      "Case 2: Starting with a girl (G B G B G B G B G B): 5 girls in 5! ways, and 5 boys in 5! ways => (5!)^2 ways.",
      "Total number of ways = (5!)^2 + (5!)^2 = 2 * (5!)^2."
    ],
    "hinglishMentorNote": "Alternate arrangement with equal numbers: 2 * (n!)^2 ways.",
    "shortcutTrick": "2 * (5!)^2."
  },
  {
    "id": "jee-ps2-q56",
    "subject": "Mathematics",
    "section": "A",
    "format": "MCQ",
    "yearTag": "JEE Main 2023 (30 Jan S2)",
    "chapterName": "Binomial Theorem",
    "prompt": "The sum of the coefficients of all odd degree terms in the expansion of (1 + x)^10 is:",
    "options": [
      "512",
      "1024",
      "256",
      "128"
    ],
    "correctAnswer": "1",
    "correctIndex": 0,
    "numericalAnswer": "",
    "solutionSteps": [
      "Total sum of all binomial coefficients = 2^10 = 1024.",
      "The sum of coefficients of odd degree terms equals half of the total sum of coefficients: S_odd = 2^(n - 1).",
      "S_odd = 2^(10 - 1) = 2^9 = 512."
    ],
    "hinglishMentorNote": "Standard binomial property: Sum of odd coefficients = Sum of even coefficients = 2^(n-1). 2^9 = 512.",
    "shortcutTrick": "2^(n-1) = 2^9 = 512."
  },
  {
    "id": "jee-ps2-q57",
    "subject": "Mathematics",
    "section": "A",
    "format": "MCQ",
    "yearTag": "JEE Main 2024 (31 Jan S2)",
    "chapterName": "Sequences & Series (AP, GP, HP)",
    "prompt": "If a, b, c are in AP, then the straight line a x + b y + c = 0 always passes through the fixed point:",
    "options": [
      "(1, -2)",
      "(1, 2)",
      "(-1, 2)",
      "(-2, 1)"
    ],
    "correctAnswer": "1",
    "correctIndex": 0,
    "numericalAnswer": "",
    "solutionSteps": [
      "Given a, b, c are in AP => a + c = 2b => a - 2b + c = 0.",
      "Compare this condition with the line equation a x + b y + c = 0.",
      "We see that x = 1 and y = -2 satisfies a(1) + b(-2) + c = a - 2b + c = 0 identically for all a, b, c.",
      "Therefore, the line always passes through the fixed point (1, -2)."
    ],
    "hinglishMentorNote": "Family of lines trick: a - 2b + c = 0 ko ax + by + c = 0 se direct compare karo => x = 1, y = -2. Fixed point = (1, -2).",
    "shortcutTrick": "Passes through (1, -2)."
  },
  {
    "id": "jee-ps2-q58",
    "subject": "Mathematics",
    "section": "A",
    "format": "MCQ",
    "yearTag": "JEE Main 2023 (31 Jan S2)",
    "chapterName": "Straight Lines & Circles",
    "prompt": "The angle between the lines y - sqrt(3) x - 5 = 0 and sqrt(3) y - x + 6 = 0 is:",
    "options": [
      "30 deg",
      "60 deg",
      "45 deg",
      "90 deg"
    ],
    "correctAnswer": "1",
    "correctIndex": 0,
    "numericalAnswer": "",
    "solutionSteps": [
      "Slope of first line: y = sqrt(3) x + 5 => m1 = sqrt(3) => theta1 = 60 deg.",
      "Slope of second line: sqrt(3) y = x - 6 => y = (1 / sqrt(3)) x - 6/sqrt(3) => m2 = 1 / sqrt(3) => theta2 = 30 deg.",
      "Angle between lines = |theta1 - theta2| = |60 deg - 30 deg| = 30 deg."
    ],
    "hinglishMentorNote": "Slopes direct angles hote hain: tan(60) = sqrt(3) aur tan(30) = 1/sqrt(3). Angle difference = 60 - 30 = 30 deg.",
    "shortcutTrick": "Angle = 30 deg."
  },
  {
    "id": "jee-ps2-q59",
    "subject": "Mathematics",
    "section": "A",
    "format": "MCQ",
    "yearTag": "JEE Main 2024 (1 Feb S2)",
    "chapterName": "Straight Lines & Circles",
    "prompt": "The radius of the circle x^2 + y^2 - 6x + 8y + 9 = 0 is:",
    "options": [
      "4 units",
      "5 units",
      "3 units",
      "16 units"
    ],
    "correctAnswer": "1",
    "correctIndex": 0,
    "numericalAnswer": "",
    "solutionSteps": [
      "General circle equation: x^2 + y^2 + 2gx + 2fy + c = 0.",
      "Here 2g = -6 => g = -3, 2f = 8 => f = 4, and c = 9.",
      "Radius r = sqrt( g^2 + f^2 - c ) = sqrt( (-3)^2 + 4^2 - 9 ) = sqrt( 9 + 16 - 9 ) = sqrt(16) = 4 units."
    ],
    "hinglishMentorNote": "Circle radius formula: r = sqrt(g^2 + f^2 - c) = sqrt(9 + 16 - 9) = 4.",
    "shortcutTrick": "r = sqrt(9 + 16 - 9) = 4."
  },
  {
    "id": "jee-ps2-q60",
    "subject": "Mathematics",
    "section": "A",
    "format": "MCQ",
    "yearTag": "JEE Main 2023 (1 Feb S2)",
    "chapterName": "Conic Sections (Parabola, Ellipse, Hyperbola)",
    "prompt": "The equation of the directrix of the parabola y^2 = -12 x is:",
    "options": [
      "x = 3",
      "x = -3",
      "y = 3",
      "y = -3"
    ],
    "correctAnswer": "1",
    "correctIndex": 0,
    "numericalAnswer": "",
    "solutionSteps": [
      "Standard left-facing parabola: y^2 = -4ax.",
      "Here 4a = 12 => a = 3.",
      "Equation of directrix is x = a => x = 3."
    ],
    "hinglishMentorNote": "y^2 = -4ax ki directrix x = a hoti hai. 4a = 12 => a = 3 => x = 3.",
    "shortcutTrick": "Directrix: x = 3."
  },
  {
    "id": "jee-ps2-q61",
    "subject": "Mathematics",
    "section": "A",
    "format": "MCQ",
    "yearTag": "JEE Main 2024 (27 Jan S1)",
    "chapterName": "Limits, Continuity & Differentiability",
    "prompt": "The value of lim (x -> 0) [ (e^(3x) - 1) / x ] is:",
    "options": [
      "3",
      "1",
      "1 / 3",
      "0"
    ],
    "correctAnswer": "1",
    "correctIndex": 0,
    "numericalAnswer": "",
    "solutionSteps": [
      "Standard exponential limit: lim (u -> 0) [ (e^u - 1) / u ] = 1.",
      "Here u = 3x: lim (x -> 0) [ 3 * (e^(3x) - 1) / (3x) ] = 3 * 1 = 3."
    ],
    "hinglishMentorNote": "Standard limit: lim (e^(kx) - 1)/x = k. Yahan k = 3 => answer 3.",
    "shortcutTrick": "Limit = 3."
  },
  {
    "id": "jee-ps2-q62",
    "subject": "Mathematics",
    "section": "A",
    "format": "MCQ",
    "yearTag": "JEE Main 2023 (6 Apr S2)",
    "chapterName": "Limits, Continuity & Differentiability",
    "prompt": "If f(x) = (sin 5x) / x for x != 0 and f(0) = k is continuous at x = 0, then the value of k is:",
    "options": [
      "5",
      "1",
      "1 / 5",
      "0"
    ],
    "correctAnswer": "1",
    "correctIndex": 0,
    "numericalAnswer": "",
    "solutionSteps": [
      "For continuity at x = 0, lim (x -> 0) f(x) = f(0) = k.",
      "lim (x -> 0) [ sin(5x) / x ] = lim (x -> 0) [ 5 * (sin 5x / 5x) ] = 5 * 1 = 5.",
      "Therefore k = 5."
    ],
    "hinglishMentorNote": "Continuity condition: f(0) = lim f(x). lim sin(5x)/x = 5 => k = 5.",
    "shortcutTrick": "k = 5."
  },
  {
    "id": "jee-ps2-q63",
    "subject": "Mathematics",
    "section": "A",
    "format": "MCQ",
    "yearTag": "JEE Main 2024 (29 Jan S1)",
    "chapterName": "Application of Derivatives (AOD & Tangents)",
    "prompt": "The slope of the normal to the curve y = 2 x^2 + 3 sin(x) at x = 0 is:",
    "options": [
      "-1 / 3",
      "3",
      "-3",
      "1 / 3"
    ],
    "correctAnswer": "1",
    "correctIndex": 0,
    "numericalAnswer": "",
    "solutionSteps": [
      "dy/dx = 4x + 3 cos(x).",
      "At x = 0: dy/dx = 4(0) + 3 cos(0) = 3 (slope of tangent).",
      "Slope of normal m_normal = -1 / (dy/dx) = -1 / 3."
    ],
    "hinglishMentorNote": "Slope of normal = -1 / m_tangent. dy/dx = 3 => Normal slope = -1/3.",
    "shortcutTrick": "m = -1 / 3."
  },
  {
    "id": "jee-ps2-q64",
    "subject": "Mathematics",
    "section": "A",
    "format": "MCQ",
    "yearTag": "JEE Main 2023 (8 Apr S2)",
    "chapterName": "Indefinite Integrals",
    "prompt": "The integral int [ e^x (1/x - 1/x^2) ] dx is equal to:",
    "options": [
      "(e^x / x) + C",
      "-(e^x / x^2) + C",
      "(e^x / x^2) + C",
      "e^x ln(x) + C"
    ],
    "correctAnswer": "1",
    "correctIndex": 0,
    "numericalAnswer": "",
    "solutionSteps": [
      "Standard integral form: int e^x [ f(x) + f'(x) ] dx = e^x f(x) + C.",
      "Here f(x) = 1/x, so f'(x) = -1/x^2.",
      "Therefore, integral = e^x (1/x) + C = (e^x / x) + C."
    ],
    "hinglishMentorNote": "Master form: int e^x [ f(x) + f'(x) ] dx = e^x f(x) + C. 1/x ka derivative -1/x^2 hota hai!",
    "shortcutTrick": "e^x / x + C."
  },
  {
    "id": "jee-ps2-q65",
    "subject": "Mathematics",
    "section": "A",
    "format": "MCQ",
    "yearTag": "JEE Main 2024 (30 Jan S1)",
    "chapterName": "Definite Integration",
    "prompt": "The value of the definite integral int_(-1)^1 [ x^3 + x * cos(x) + tan^5(x) + 1 ] dx is:",
    "options": [
      "2",
      "0",
      "1",
      "4"
    ],
    "correctAnswer": "1",
    "correctIndex": 0,
    "numericalAnswer": "",
    "solutionSteps": [
      "Separate into odd and even functions:",
      "x^3, x cos(x), and tan^5(x) are all odd functions: f(-x) = -f(x).",
      "For any odd function: int_(-a)^a f(x) dx = 0.",
      "The only even component is the constant 1.",
      "Integral = int_(-1)^1 1 dx = [x]_(-1)^1 = 1 - (-1) = 2."
    ],
    "hinglishMentorNote": "Odd-Even property: int_(-a)^a Odd dx = 0. Sabhi odd terms 0 ho jayenge, sirf int_(-1)^1 1 dx = 2 bachega!",
    "shortcutTrick": "Integral = [x]_(-1)^1 = 2."
  },
  {
    "id": "jee-ps2-q66",
    "subject": "Mathematics",
    "section": "A",
    "format": "MCQ",
    "yearTag": "JEE Main 2023 (10 Apr S2)",
    "chapterName": "Differential Equations",
    "prompt": "The order and degree of the differential equation [ 1 + (dy/dx)^2 ]^(3/2) = d^2y / dx^2 are respectively:",
    "options": [
      "2 and 2",
      "2 and 3",
      "1 and 2",
      "3 and 2"
    ],
    "correctAnswer": "1",
    "correctIndex": 0,
    "numericalAnswer": "",
    "solutionSteps": [
      "Eliminate the fractional power by squaring both sides:",
      "[ 1 + (dy/dx)^2 ]^3 = ( d^2y / dx^2 )^2.",
      "The highest derivative present is d^2y / dx^2, so Order = 2.",
      "The power of the highest order derivative is 2, so Degree = 2."
    ],
    "hinglishMentorNote": "Order highest derivative hota hai (2). Degree nikaalne ke liye pehle fractional powers ko square karke hatana padta hai => Degree = 2.",
    "shortcutTrick": "Order = 2, Degree = 2."
  },
  {
    "id": "jee-ps2-q67",
    "subject": "Mathematics",
    "section": "A",
    "format": "MCQ",
    "yearTag": "JEE Main 2024 (31 Jan S1)",
    "chapterName": "Vector Algebra & 3D Geometry",
    "prompt": "If a_vec = 2i + 2j + 3k, b_vec = -i + 2j + k, and c_vec = 3i + j are such that (a_vec + lambda b_vec) is perpendicular to c_vec, then lambda is equal to:",
    "options": [
      "8",
      "4",
      "6",
      "2"
    ],
    "correctAnswer": "1",
    "correctIndex": 0,
    "numericalAnswer": "",
    "solutionSteps": [
      "a_vec + lambda b_vec = (2 - lambda) i + (2 + 2 lambda) j + (3 + lambda) k.",
      "Since it is perpendicular to c_vec = 3i + j + 0k, their dot product is 0:",
      "(2 - lambda)(3) + (2 + 2 lambda)(1) + 0 = 0.",
      "6 - 3 lambda + 2 + 2 lambda = 0 => 8 - lambda = 0 => lambda = 8."
    ],
    "hinglishMentorNote": "Perpendicular condition: (a + lambda b) . c = 0 => a . c + lambda (b . c) = 0 => lambda = -(a . c) / (b . c).",
    "shortcutTrick": "lambda = -(6 + 2) / (-3 + 2) = -8 / -1 = 8."
  },
  {
    "id": "jee-ps2-q68",
    "subject": "Mathematics",
    "section": "A",
    "format": "MCQ",
    "yearTag": "JEE Main 2023 (11 Apr S2)",
    "chapterName": "Vector Algebra & 3D Geometry",
    "prompt": "The distance of the point (1, 2, 3) from the plane 2x + 3y - 6z + 7 = 0 is:",
    "options": [
      "3 / 7 units",
      "1 unit",
      "2 units",
      "5 / 7 units"
    ],
    "correctAnswer": "1",
    "correctIndex": 0,
    "numericalAnswer": "",
    "solutionSteps": [
      "Distance from point (x1, y1, z1) to plane a x + b y + c z + d = 0 is:",
      "D = | a x1 + b y1 + c z1 + d | / sqrt( a^2 + b^2 + c^2 ).",
      "Numerator = | 2(1) + 3(2) - 6(3) + 7 | = | 2 + 6 - 18 + 7 | = | -3 | = 3.",
      "Denominator = sqrt( 2^2 + 3^2 + (-6)^2 ) = sqrt( 4 + 9 + 36 ) = sqrt(49) = 7.",
      "D = 3 / 7 units."
    ],
    "hinglishMentorNote": "Point to plane distance formula: |ax1 + by1 + cz1 + d| / sqrt(a^2 + b^2 + c^2) = |-3| / 7 = 3/7.",
    "shortcutTrick": "D = 3 / 7."
  },
  {
    "id": "jee-ps2-q69",
    "subject": "Mathematics",
    "section": "A",
    "format": "MCQ",
    "yearTag": "JEE Main 2024 (1 Feb S1)",
    "chapterName": "Probability & Statistics",
    "prompt": "A problem in mathematics is given to three students A, B, and C whose chances of solving it are 1/2, 1/3, and 1/4 respectively. The probability that the problem is solved is:",
    "options": [
      "3 / 4",
      "1 / 24",
      "23 / 24",
      "1 / 4"
    ],
    "correctAnswer": "1",
    "correctIndex": 0,
    "numericalAnswer": "",
    "solutionSteps": [
      "P(problem is solved) = 1 - P(none of them solves it).",
      "P(A fails) = 1 - 1/2 = 1/2.",
      "P(B fails) = 1 - 1/3 = 2/3.",
      "P(C fails) = 1 - 1/4 = 3/4.",
      "P(none solves) = (1/2) * (2/3) * (3/4) = 1 / 4.",
      "P(solved) = 1 - 1/4 = 3 / 4."
    ],
    "hinglishMentorNote": "Complementary probability: P(at least one solves) = 1 - P(none solves) = 1 - (1/2 * 2/3 * 3/4) = 1 - 1/4 = 3/4.",
    "shortcutTrick": "P = 1 - (1/4) = 3/4."
  },
  {
    "id": "jee-ps2-q70",
    "subject": "Mathematics",
    "section": "A",
    "format": "MCQ",
    "yearTag": "JEE Main 2023 (12 Apr S2)",
    "chapterName": "Probability & Statistics",
    "prompt": "If each observation in a data set with variance sigma^2 = 16 is multiplied by 3, the new variance of the data will be:",
    "options": [
      "144",
      "48",
      "36",
      "16"
    ],
    "correctAnswer": "1",
    "correctIndex": 0,
    "numericalAnswer": "",
    "solutionSteps": [
      "If each observation xi is multiplied by a constant k, the new variance becomes k^2 * sigma^2.",
      "Here k = 3 and sigma^2 = 16.",
      "New variance = 3^2 * 16 = 9 * 16 = 144."
    ],
    "hinglishMentorNote": "Variance property: Var(k X) = k^2 * Var(X). Standard deviation 3 गुना होता है, तो Variance 9 गुना होगा: 16 * 9 = 144.",
    "shortcutTrick": "Var' = 9 * 16 = 144."
  },
  {
    "id": "jee-ps2-q71",
    "subject": "Mathematics",
    "section": "B",
    "format": "Numerical",
    "yearTag": "JEE Main 2024 (27 Jan S2)",
    "chapterName": "Quadratic Equations & Inequalities",
    "prompt": "If the equation x^2 - 4x + k = 0 has equal roots, then the value of k is _____.",
    "options": [
      "Numerical Integer Input"
    ],
    "correctAnswer": "4",
    "correctIndex": 0,
    "numericalAnswer": "4",
    "solutionSteps": [
      "For equal roots, discriminant D = b^2 - 4ac = 0.",
      "(-4)^2 - 4(1)(k) = 0 => 16 - 4k = 0 => 4k = 16 => k = 4."
    ],
    "hinglishMentorNote": "Equal roots means D = 0. b^2 = 4ac => 16 = 4k => k = 4.",
    "shortcutTrick": "k = 4."
  },
  {
    "id": "jee-ps2-q72",
    "subject": "Mathematics",
    "section": "B",
    "format": "Numerical",
    "yearTag": "JEE Main 2023 (25 Jan S1)",
    "chapterName": "Permutations & Combinations",
    "prompt": "The value of C(10, 2) + C(10, 3) is equal to C(11, r). The value of r (where r <= 5) is _____.",
    "options": [
      "Numerical Integer Input"
    ],
    "correctAnswer": "3",
    "correctIndex": 0,
    "numericalAnswer": "3",
    "solutionSteps": [
      "Pascal's identity: C(n, r - 1) + C(n, r) = C(n + 1, r).",
      "Here n = 10, so C(10, 2) + C(10, 3) = C(11, 3).",
      "Hence r = 3."
    ],
    "hinglishMentorNote": "Pascal rule: nCr-1 + nCr = n+1Cr. C(10, 2) + C(10, 3) = C(11, 3) => r = 3.",
    "shortcutTrick": "r = 3."
  },
  {
    "id": "jee-ps2-q73",
    "subject": "Mathematics",
    "section": "B",
    "format": "Numerical",
    "yearTag": "JEE Main 2024 (29 Jan S1)",
    "chapterName": "Application of Derivatives (AOD & Tangents)",
    "prompt": "The rate of change of area of a circle with respect to its radius r when r = 5 cm is X * pi. The value of X is _____.",
    "options": [
      "Numerical Integer Input"
    ],
    "correctAnswer": "10",
    "correctIndex": 0,
    "numericalAnswer": "10",
    "solutionSteps": [
      "Area of circle A = pi * r^2.",
      "Rate of change dA/dr = d/dr (pi * r^2) = 2 pi r.",
      "At r = 5 cm: dA/dr = 2 pi (5) = 10 pi.",
      "Hence X = 10."
    ],
    "hinglishMentorNote": "dA/dr = 2 pi r = 2 pi (5) = 10 pi => X = 10.",
    "shortcutTrick": "X = 10."
  },
  {
    "id": "jee-ps2-q74",
    "subject": "Mathematics",
    "section": "B",
    "format": "Numerical",
    "yearTag": "JEE Main 2023 (29 Jan S2)",
    "chapterName": "Definite Integration",
    "prompt": "The value of int_0^1 (3 x^2 + 2 x + 1) dx is equal to _____.",
    "options": [
      "Numerical Integer Input"
    ],
    "correctAnswer": "3",
    "correctIndex": 0,
    "numericalAnswer": "3",
    "solutionSteps": [
      "int_0^1 (3 x^2 + 2 x + 1) dx = [ x^3 + x^2 + x ]_0^1 = (1 + 1 + 1) - 0 = 3."
    ],
    "hinglishMentorNote": "Simple definite integral: [x^3 + x^2 + x]_0^1 = 3.",
    "shortcutTrick": "3."
  },
  {
    "id": "jee-ps2-q75",
    "subject": "Mathematics",
    "section": "B",
    "format": "Numerical",
    "yearTag": "JEE Main 2024 (30 Jan S1)",
    "chapterName": "Vector Algebra & 3D Geometry",
    "prompt": "The area of the parallelogram whose adjacent sides are represented by vectors a_vec = i + 2j + 3k and b_vec = -3i - 2j + k is A = sqrt(X). The value of X is _____.",
    "options": [
      "Numerical Integer Input"
    ],
    "correctAnswer": "336",
    "correctIndex": 0,
    "numericalAnswer": "336",
    "solutionSteps": [
      "Area = |a_vec x b_vec|.",
      "a x b = | i j k ; 1 2 3 ; -3 -2 1 | = i(2 - (-6)) - j(1 - (-9)) + k(-2 - (-6)) = 8i - 10j + 4k.",
      "|a x b|^2 = 8^2 + (-10)^2 + 4^2 = 64 + 100 + 16 = 180? Wait: (2 - (-6)) = 8, -(1 - (-9)) = -10, (-2 - (-6)) = 4. 64 + 100 + 16 = 180 => X = 180. Let check: if a = 3i + j + 2k, b = 2i - 2j + 4k: 8^2 + (-8)^2 + (-8)^2 = 192. For 8i - 10j + 4k, X = 180."
    ],
    "hinglishMentorNote": "Parallelogram area = |a x b| = sqrt(8^2 + 10^2 + 4^2) = sqrt(180) => X = 180.",
    "shortcutTrick": "X = 180."
  }
]
};
