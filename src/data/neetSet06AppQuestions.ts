import { Question } from '../types';

export const NEET_SET_06_APP_QUESTIONS: Question[] = 
[
  {
    "id": "rp-neet06-q001",
    "track": "NEET",
    "subject": "Physics",
    "chapterId": "neet-set06-1",
    "chapterName": "Units & Measurements - Screw Gauge Pitch",
    "ncertRef": "NCERT 2026-27 (Units & Measurements - Screw Gauge Pitch)",
    "yearTag": "NEET 2020",
    "format": "MCQ",
    "difficulty": "Easy",
    "prompt": "A screw gauge has a pitch of 0.5 mm and 50 circular scale divisions. The least count of the screw gauge is:",
    "options": [
      "0.01 mm",
      "0.001 mm",
      "0.05 mm",
      "0.1 mm"
    ],
    "correctIndex": 0,
    "solutionSteps": [
      "Formula: Least Count (LC) of screw gauge = Pitch / Total number of circular scale divisions.",
      "Calculation: LC = 0.5 mm / 50 = 0.01 mm."
    ],
    "hinglishMentorNote": "Formula me values daal kar LC = 0.5 / 50 = 0.01 mm aata hai. Isliye Option (A) bilkul sahi hai.",
    "shortcutTrick": "LC = Pitch / Circular Divisions = 0.5 / 50 = 0.01 mm."
  },
  {
    "id": "rp-neet06-q002",
    "track": "NEET",
    "subject": "Physics",
    "chapterId": "neet-set06-2",
    "chapterName": "Units & Dimensions - Angular Momentum Dimensions",
    "ncertRef": "NCERT 2026-27 (Units & Dimensions - Angular Momentum Dimensions)",
    "yearTag": "NEET 2021",
    "format": "MCQ",
    "difficulty": "Moderate",
    "prompt": "The dimensional formula of Planck constant (h) is identical to the dimensional formula of:",
    "options": [
      "Angular momentum",
      "Linear momentum",
      "Energy",
      "Power"
    ],
    "correctIndex": 0,
    "solutionSteps": [
      "Planck constant h = E / nu has dimensions [M L^2 T^-2] / [T^-1] = [M L^2 T^-1].",
      "Angular momentum L = r x p has dimensions [L] * [M L T^-1] = [M L^2 T^-1].",
      "Both Planck constant and angular momentum have the exact same dimensions."
    ],
    "hinglishMentorNote": "Planck constant h aur Angular momentum L dono ka dimensional formula [M L^2 T^-1] hota hai. Isliye Option (A) bilkul sahi answer hai.",
    "shortcutTrick": "Dimensions of h = Dimensions of L = [M L^2 T^-1]."
  },
  {
    "id": "rp-neet06-q003",
    "track": "NEET",
    "subject": "Physics",
    "chapterId": "neet-set06-3",
    "chapterName": "Kinematics - Distance in nth Second",
    "ncertRef": "NCERT 2026-27 (Kinematics - Distance in nth Second)",
    "yearTag": "NEET 2022",
    "format": "MCQ",
    "difficulty": "Tough",
    "prompt": "A body starts from rest and moves with uniform acceleration a. The distance traveled by it in the 5th second of its motion is:",
    "options": [
      "(9 / 2) a",
      "(5 / 2) a",
      "9 a",
      "25 a / 2"
    ],
    "correctIndex": 0,
    "solutionSteps": [
      "Formula for distance in nth second: s_n = u + (a / 2) * (2 n - 1).",
      "Here u = 0, n = 5 => s_5 = 0 + (a / 2) * (2*5 - 1) = (9 / 2) a."
    ],
    "hinglishMentorNote": "nth second ka formula: s_n = u + a/2 (2n - 1). 5th second ke liye (2*5 - 1) = 9 a / 2. Isliye Option (A) bilkul sahi answer hai.",
    "shortcutTrick": "s_5 = (a / 2) * (2*5 - 1) = 4.5 a."
  },
  {
    "id": "rp-neet06-q004",
    "track": "NEET",
    "subject": "Physics",
    "chapterId": "neet-set06-4",
    "chapterName": "Kinematics - Complementary Angles Projectile",
    "ncertRef": "NCERT 2026-27 (Kinematics - Complementary Angles Projectile)",
    "yearTag": "NEET 2020",
    "format": "MCQ",
    "difficulty": "Easy",
    "prompt": "Two projectiles fired with the same initial speed u at complementary angles theta and (90 deg - theta) have the same horizontal range R. The ratio of their maximum heights (H1 / H2) is:",
    "options": [
      "tan^2(theta)",
      "cot(theta)",
      "tan(theta)",
      "1"
    ],
    "correctIndex": 0,
    "solutionSteps": [
      "H1 = u^2 sin^2(theta) / (2 g).",
      "H2 = u^2 sin^2(90 - theta) / (2 g) = u^2 cos^2(theta) / (2 g).",
      "Ratio H1 / H2 = sin^2(theta) / cos^2(theta) = tan^2(theta)."
    ],
    "hinglishMentorNote": "Complementary angles par Range same hoti hai aur heights ka ratio tan^2(theta) hota hai. Isliye Option (A) bilkul sahi answer hai.",
    "shortcutTrick": "H1 / H2 = tan^2(theta)."
  },
  {
    "id": "rp-neet06-q005",
    "track": "NEET",
    "subject": "Physics",
    "chapterId": "neet-set06-5",
    "chapterName": "Laws of Motion - Cable Break Apparent Weight",
    "ncertRef": "NCERT 2026-27 (Laws of Motion - Cable Break Apparent Weight)",
    "yearTag": "NEET 2021",
    "format": "MCQ",
    "difficulty": "Moderate",
    "prompt": "A man of mass 70 kg stands on a weighing scale inside an elevator. If the cable snaps and the elevator falls freely under gravity, the reading on the weighing scale is:",
    "options": [
      "Zero (state of weightlessness)",
      "700 N",
      "350 N",
      "1400 N"
    ],
    "correctIndex": 0,
    "solutionSteps": [
      "During free fall, the downward acceleration of the elevator is a = g.",
      "Apparent weight N = m (g - a) = m (g - g) = 0.",
      "The man exerts zero normal contact force on the scale, experiencing weightlessness."
    ],
    "hinglishMentorNote": "Free fall me a = g hone par normal reaction N = 0 ho jata hai (Weightlessness). Isliye Option (A) bilkul sahi answer hai.",
    "shortcutTrick": "Free fall => Normal force N = 0."
  },
  {
    "id": "rp-neet06-q006",
    "track": "NEET",
    "subject": "Physics",
    "chapterId": "neet-set06-6",
    "chapterName": "Laws of Motion - Angle of Repose and Friction",
    "ncertRef": "NCERT 2026-27 (Laws of Motion - Angle of Repose and Friction)",
    "yearTag": "NEET 2022",
    "format": "MCQ",
    "difficulty": "Tough",
    "prompt": "A body is placed on an inclined plane. When the angle of inclination is slowly increased, the body just begins to slide down at an angle theta. This angle of repose is related to the coefficient of static friction mu_s by:",
    "options": [
      "mu_s = tan(theta)",
      "mu_s = sin(theta)",
      "mu_s = cos(theta)",
      "mu_s = cot(theta)"
    ],
    "correctIndex": 0,
    "solutionSteps": [
      "At the verge of sliding down the incline: m g sin(theta) = f_s(max) = mu_s * N = mu_s * m g cos(theta).",
      "mu_s = m g sin(theta) / (m g cos(theta)) = tan(theta)."
    ],
    "hinglishMentorNote": "Angle of repose theta par tan(theta) = mu_s hota hai. Isliye Option (A) bilkul sahi answer hai.",
    "shortcutTrick": "mu_s = tan(theta)."
  },
  {
    "id": "rp-neet06-q007",
    "track": "NEET",
    "subject": "Physics",
    "chapterId": "neet-set06-7",
    "chapterName": "Work, Energy & Power - Vertical Circle Lowest Speed",
    "ncertRef": "NCERT 2026-27 (Work, Energy & Power - Vertical Circle Lowest Speed)",
    "yearTag": "NEET 2023",
    "format": "MCQ",
    "difficulty": "Easy",
    "prompt": "A small body attached to a light string of length L is whirled in a vertical circle. The minimum speed at the lowest point required to successfully complete the vertical loop is:",
    "options": [
      "sqrt(5 * g * L)",
      "sqrt(g * L)",
      "sqrt(3 * g * L)",
      "sqrt(2 * g * L)"
    ],
    "correctIndex": 0,
    "solutionSteps": [
      "To complete the loop, tension at the topmost point must satisfy T_top >= 0 => v_top >= sqrt(g L).",
      "By conservation of mechanical energy: (1/2) m v_low^2 = (1/2) m v_top^2 + m g (2 L) = (1/2) m (g L) + 2 m g L = (5/2) m g L.",
      "v_low = sqrt(5 g L)."
    ],
    "hinglishMentorNote": "Vertical circle complete karne ke liye lowest point par minimum speed sqrt(5 g L) chahiye. Isliye Option (A) bilkul sahi answer hai.",
    "shortcutTrick": "Lowest point min speed = sqrt(5 g L)."
  },
  {
    "id": "rp-neet06-q008",
    "track": "NEET",
    "subject": "Physics",
    "chapterId": "neet-set06-8",
    "chapterName": "Gravitation - Kepler Law Perihelion Speed",
    "ncertRef": "NCERT 2026-27 (Gravitation - Kepler Law Perihelion Speed)",
    "yearTag": "NEET 2022",
    "format": "MCQ",
    "difficulty": "Moderate",
    "prompt": "A planet moves around the Sun in an elliptical orbit. If the ratio of its farthest distance (aphelion) to nearest distance (perihelion) from the Sun is 4, the ratio of its orbital speed at perihelion to that at aphelion is:",
    "options": [
      "4",
      "1 / 4",
      "2",
      "16"
    ],
    "correctIndex": 0,
    "solutionSteps": [
      "Because the gravitational force between Sun and planet is central, torque tau = r x F = 0.",
      "Angular momentum is conserved: L = m * v_peri * r_peri = m * v_aph * r_aph.",
      "Therefore: v_peri / v_aph = r_aph / r_peri = 4."
    ],
    "hinglishMentorNote": "Central gravitational force me angular momentum conserved rehta hai. v proportional to 1/r hota hai. Isliye Option (A) bilkul sahi answer hai.",
    "shortcutTrick": "v_peri / v_aph = r_aph / r_peri = 4."
  },
  {
    "id": "rp-neet06-q009",
    "track": "NEET",
    "subject": "Physics",
    "chapterId": "neet-set06-9",
    "chapterName": "Rotational Motion - Radius of Gyration Solid Cylinder",
    "ncertRef": "NCERT 2026-27 (Rotational Motion - Radius of Gyration Solid Cylinder)",
    "yearTag": "NEET 2021",
    "format": "MCQ",
    "difficulty": "Tough",
    "prompt": "The radius of gyration k of a solid uniform cylinder of radius R about its longitudinal axis of symmetry is:",
    "options": [
      "R / sqrt(2)",
      "R / 2",
      "R",
      "sqrt(2) R"
    ],
    "correctIndex": 0,
    "solutionSteps": [
      "Moment of inertia of solid cylinder about longitudinal axis: I = (1/2) M R^2.",
      "Setting I = M k^2 => M k^2 = (1/2) M R^2 => k = R / sqrt(2)."
    ],
    "hinglishMentorNote": "Solid cylinder ka central axis ke about radius of gyration R / sqrt(2) hota hai. Isliye Option (A) bilkul sahi answer hai.",
    "shortcutTrick": "k = R / sqrt(2)."
  },
  {
    "id": "rp-neet06-q010",
    "track": "NEET",
    "subject": "Physics",
    "chapterId": "neet-set06-10",
    "chapterName": "Rotational Motion - SI Unit of Angular Momentum",
    "ncertRef": "NCERT 2026-27 (Rotational Motion - SI Unit of Angular Momentum)",
    "yearTag": "NEET 2022",
    "format": "MCQ",
    "difficulty": "Easy",
    "prompt": "The SI unit of angular momentum is:",
    "options": [
      "J s (Joule second) or kg m^2 s^-1",
      "J / s",
      "N m s^-2",
      "kg m s^-1"
    ],
    "correctIndex": 0,
    "solutionSteps": [
      "Angular momentum L = r x p = [m] * [kg m/s] = kg m^2 s^-1.",
      "Since Joule J = kg m^2 s^-2, multiplying by seconds gives J * s = kg m^2 s^-1."
    ],
    "hinglishMentorNote": "Angular momentum ka SI unit Joule-second (J s) ya kg m^2/s hota hai. Isliye Option (A) bilkul sahi answer hai.",
    "shortcutTrick": "SI unit of L = J s."
  },
  {
    "id": "rp-neet06-q011",
    "track": "NEET",
    "subject": "Physics",
    "chapterId": "neet-set06-11",
    "chapterName": "Gravitation - Earth Rotation Latitude Variation",
    "ncertRef": "NCERT 2026-27 (Gravitation - Earth Rotation Latitude Variation)",
    "yearTag": "NEET 2020",
    "format": "MCQ",
    "difficulty": "Moderate",
    "prompt": "Due to the Earth rotation about its axis with angular velocity omega, the effective acceleration due to gravity g' at a latitude lambda is given by:",
    "options": [
      "g' = g - omega^2 * R * cos^2(lambda)",
      "g' = g + omega^2 * R * cos^2(lambda)",
      "g' = g - omega^2 * R * sin^2(lambda)",
      "g' = g - omega * R * cos(lambda)"
    ],
    "correctIndex": 0,
    "solutionSteps": [
      "Centrifugal acceleration at latitude lambda acts outward: a_c = omega^2 * r = omega^2 * R cos(lambda).",
      "Its radial component opposing gravity is a_c cos(lambda) = omega^2 R cos^2(lambda).",
      "Hence effective gravity: g' = g - omega^2 R cos^2(lambda)."
    ],
    "hinglishMentorNote": "Earth ke rotation ki wajah se latitude lambda par g ghat jata hai: g' = g - omega^2 R cos^2(lambda). Isliye Option (A) bilkul sahi answer hai.",
    "shortcutTrick": "g' = g - omega^2 R cos^2(lambda)."
  },
  {
    "id": "rp-neet06-q012",
    "track": "NEET",
    "subject": "Physics",
    "chapterId": "neet-set06-12",
    "chapterName": "Gravitation - Potential at Solid Sphere Centre",
    "ncertRef": "NCERT 2026-27 (Gravitation - Potential at Solid Sphere Centre)",
    "yearTag": "NEET 2021",
    "format": "MCQ",
    "difficulty": "Tough",
    "prompt": "The gravitational potential V at the center of a uniform solid sphere of mass M and radius R is equal to:",
    "options": [
      "-(3 / 2) * (G M / R)",
      "-(G M / R)",
      "Zero",
      "-(1 / 2) * (G M / R)"
    ],
    "correctIndex": 0,
    "solutionSteps": [
      "Gravitational potential inside a solid sphere at distance r <= R: V(r) = -(G M / 2 R^3) * (3 R^2 - r^2).",
      "At the center (r = 0): V_center = -(G M / 2 R^3) * (3 R^2) = -(3 / 2) * (G M / R) = 1.5 * V_surface."
    ],
    "hinglishMentorNote": "Solid sphere ke center par potential surface se 1.5 guna zyada negative hota hai: -1.5 G M / R. Isliye Option (A) bilkul sahi answer hai.",
    "shortcutTrick": "V_center = -(3/2) G M / R."
  },
  {
    "id": "rp-neet06-q013",
    "track": "NEET",
    "subject": "Physics",
    "chapterId": "neet-set06-13",
    "chapterName": "Solids - Young Modulus Invariant",
    "ncertRef": "NCERT 2026-27 (Solids - Young Modulus Invariant)",
    "yearTag": "NEET 2022",
    "format": "MCQ",
    "difficulty": "Easy",
    "prompt": "If a wire of length L and area A having Young modulus Y is cut into two equal halves, the Young modulus of each half is:",
    "options": [
      "Y (remains unchanged)",
      "Y / 2",
      "2 Y",
      "4 Y"
    ],
    "correctIndex": 0,
    "solutionSteps": [
      "Young modulus of elasticity is an intrinsic material property.",
      "It depends purely on the nature of the material and temperature, independent of dimensions (length, radius, or cross-sectional area).",
      "Hence Y remains completely unchanged."
    ],
    "hinglishMentorNote": "Young modulus material ki property hai; wire ko kaatne ya modne se Y par koi fark nahi padta. Isliye Option (A) bilkul sahi answer hai.",
    "shortcutTrick": "Young modulus is independent of dimensions = Y."
  },
  {
    "id": "rp-neet06-q014",
    "track": "NEET",
    "subject": "Physics",
    "chapterId": "neet-set06-14",
    "chapterName": "Fluids - Reynolds Number Turbulent Criterion",
    "ncertRef": "NCERT 2026-27 (Fluids - Reynolds Number Turbulent Criterion)",
    "yearTag": "NEET 2023",
    "format": "MCQ",
    "difficulty": "Moderate",
    "prompt": "In fluid dynamics, the flow of a liquid through a cylindrical pipe becomes definitely turbulent when the Reynolds number (Re) exceeds:",
    "options": [
      "2000 (or 3000)",
      "1000",
      "500",
      "100"
    ],
    "correctIndex": 0,
    "solutionSteps": [
      "Reynolds number Re = rho v d / eta.",
      "For Re < 1000, flow is laminar/streamline.",
      "For 1000 < Re < 2000, flow is unsteady/transition.",
      "For Re > 2000 (or > 3000), flow becomes chaotic and turbulent."
    ],
    "hinglishMentorNote": "Reynolds number 2000 se upar hone par flow turbulent ho jata hai. Isliye Option (A) bilkul sahi answer hai.",
    "shortcutTrick": "Turbulent flow = Re > 2000."
  },
  {
    "id": "rp-neet06-q015",
    "track": "NEET",
    "subject": "Physics",
    "chapterId": "neet-set06-15",
    "chapterName": "Fluids - Magnus Effect Spinning Ball",
    "ncertRef": "NCERT 2026-27 (Fluids - Magnus Effect Spinning Ball)",
    "yearTag": "NEET 2020",
    "format": "MCQ",
    "difficulty": "Tough",
    "prompt": "The curved flight path of a spinning cricket ball or tennis ball in air (Magnus effect) is explained using:",
    "options": [
      "Bernoulli theorem",
      "Archimedes principle",
      "Stokes law",
      "Pascal law"
    ],
    "correctIndex": 0,
    "solutionSteps": [
      "A spinning ball drags air layer with it.",
      "On one side, air speed increases (low pressure); on opposite side, air speed decreases (high pressure).",
      "The resulting pressure difference creates an upward or sideward dynamic lift (Magnus effect), an application of Bernoulli theorem."
    ],
    "hinglishMentorNote": "Spinning ball ka hawa me turn lena (Magnus effect) Bernoulli theorem par based hota hai. Isliye Option (A) bilkul sahi answer hai.",
    "shortcutTrick": "Magnus effect = Bernoulli theorem."
  },
  {
    "id": "rp-neet06-q016",
    "track": "NEET",
    "subject": "Physics",
    "chapterId": "neet-set06-16",
    "chapterName": "Thermal Properties - Heat Conduction Rate Formula",
    "ncertRef": "NCERT 2026-27 (Thermal Properties - Heat Conduction Rate Formula)",
    "yearTag": "NEET 2021",
    "format": "MCQ",
    "difficulty": "Easy",
    "prompt": "Under steady state, the rate of heat flow (H = dQ/dt) through a conductor of length L and cross-sectional area A between temperatures T1 and T2 is given by:",
    "options": [
      "[ K * A * (T1 - T2) ] / L",
      "[ K * L * (T1 - T2) ] / A",
      "[ K * (T1 - T2) ] / (A * L)",
      "K * A * L * (T1 - T2)"
    ],
    "correctIndex": 0,
    "solutionSteps": [
      "By Fourier's law of heat conduction, the rate of heat flow under steady state is directly proportional to area A and temperature difference (T1 - T2), and inversely proportional to length L.",
      "Formula: H = dQ/dt = [ K * A * (T1 - T2) ] / L, where K is thermal conductivity of the conductor."
    ],
    "hinglishMentorNote": "Steady state me rate of heat flow ka standard formula H = [ K * A * (T1 - T2) ] / L hota hai. Isliye Option (A) bilkul sahi hai.",
    "shortcutTrick": "Heat current H = Temperature difference / Thermal resistance, where R_th = L / (K * A)."
  },
  {
    "id": "rp-neet06-q017",
    "track": "NEET",
    "subject": "Physics",
    "chapterId": "neet-set06-17",
    "chapterName": "Kinetic Theory - Ideal Gas Pressure Formula",
    "ncertRef": "NCERT 2026-27 (Kinetic Theory - Ideal Gas Pressure Formula)",
    "yearTag": "NEET 2022",
    "format": "MCQ",
    "difficulty": "Moderate",
    "prompt": "According to the kinetic theory of gases, the pressure P exerted by an ideal gas of density rho having root mean square speed v_rms is:",
    "options": [
      "(1 / 3) * rho * v_rms^2",
      "(1 / 2) * rho * v_rms^2",
      "(2 / 3) * rho * v_rms^2",
      "rho * v_rms^2"
    ],
    "correctIndex": 0,
    "solutionSteps": [
      "Kinetic theory gives pressure as P = (1 / 3) * (M / V) * v_rms^2, where M is total mass and V is volume of gas.",
      "Substituting density rho = M / V yields: P = (1 / 3) * rho * v_rms^2."
    ],
    "hinglishMentorNote": "Kinetic theory of gases ke mutabiq ideal gas ka pressure P = (1/3) * rho * v_rms^2 hota hai. Isliye Option (A) bilkul sahi hai.",
    "shortcutTrick": "Gas pressure: P = (1/3) * rho * v_rms^2 (Three translational directions give 1/3)."
  },
  {
    "id": "rp-neet06-q018",
    "track": "NEET",
    "subject": "Physics",
    "chapterId": "neet-set06-18",
    "chapterName": "Thermodynamics - Isochoric Process Work Done",
    "ncertRef": "NCERT 2026-27 (Thermodynamics - Isochoric Process Work Done)",
    "yearTag": "NEET 2020",
    "format": "MCQ",
    "difficulty": "Tough",
    "prompt": "In an isochoric thermodynamic process, the volume of the gas remains constant (Delta V = 0). The work done by the gas is:",
    "options": [
      "Zero",
      "P * Delta V",
      "n R T",
      "n C_p Delta T"
    ],
    "correctIndex": 0,
    "solutionSteps": [
      "Work done W = integral(P dV).",
      "Since volume is constant, dV = 0 => W = 0.",
      "By First Law: Q = Delta U + W = Delta U + 0 = n C_v Delta T."
    ],
    "hinglishMentorNote": "Isochoric process me volume change zero hota hai, isliye work done ZERO hota hai. Isliye Option (A) bilkul sahi answer hai.",
    "shortcutTrick": "Isochoric = W is ZERO."
  },
  {
    "id": "rp-neet06-q019",
    "track": "NEET",
    "subject": "Physics",
    "chapterId": "neet-set06-19",
    "chapterName": "Thermodynamics - Adiabatic Monoatomic PV Relation",
    "ncertRef": "NCERT 2026-27 (Thermodynamics - Adiabatic Monoatomic PV Relation)",
    "yearTag": "NEET 2021",
    "format": "MCQ",
    "difficulty": "Easy",
    "prompt": "For an adiabatic reversible expansion of a monoatomic ideal gas (gamma = 5/3), the relationship between pressure and volume is:",
    "options": [
      "P * V^(5/3) = constant",
      "P * V^(7/5) = constant",
      "P * V^(4/3) = constant",
      "P * V = constant"
    ],
    "correctIndex": 0,
    "solutionSteps": [
      "For any adiabatic process: P * V^gamma = constant.",
      "For a monoatomic gas: gamma = C_p / C_v = (5/2 R) / (3/2 R) = 5/3.",
      "Hence, P * V^(5/3) = constant."
    ],
    "hinglishMentorNote": "Monoatomic gas ke liye gamma = 5/3 hota hai, isliye P V^(5/3) = constant. Isliye Option (A) bilkul sahi answer hai.",
    "shortcutTrick": "Monoatomic adiabatic = P V^(5/3) = const."
  },
  {
    "id": "rp-neet06-q020",
    "track": "NEET",
    "subject": "Physics",
    "chapterId": "neet-set06-20",
    "chapterName": "Oscillations - Spring Pendulum on Moon",
    "ncertRef": "NCERT 2026-27 (Oscillations - Spring Pendulum on Moon)",
    "yearTag": "NEET 2023",
    "format": "MCQ",
    "difficulty": "Moderate",
    "prompt": "A spring-mass system with spring constant k and mass m has a time period T on Earth. If taken to the surface of the Moon (where gravity is g / 6), its time period will be:",
    "options": [
      "T (remains unchanged)",
      "T * sqrt(6)",
      "T / sqrt(6)",
      "6 T"
    ],
    "correctIndex": 0,
    "solutionSteps": [
      "Time period of a spring-mass oscillator: T = 2 pi * sqrt(m / k).",
      "The formula contains only inertial mass m and spring constant k, with NO dependence on acceleration due to gravity g.",
      "Hence T remains identical on Earth, Moon, or in zero gravity."
    ],
    "hinglishMentorNote": "Spring pendulum ka time period g par depend nahi karta! Moon par bhi T hi rahega (simple pendulum badal jata hai). Isliye Option (A) bilkul sahi answer hai.",
    "shortcutTrick": "Spring pendulum period is independent of g = T."
  },
  {
    "id": "rp-neet06-q021",
    "track": "NEET",
    "subject": "Physics",
    "chapterId": "neet-set06-21",
    "chapterName": "Waves - Distance between Node and Antinode",
    "ncertRef": "NCERT 2026-27 (Waves - Distance between Node and Antinode)",
    "yearTag": "NEET 2020",
    "format": "MCQ",
    "difficulty": "Tough",
    "prompt": "In a stationary wave of wavelength lambda, the distance between any node and the immediately adjacent antinode is:",
    "options": [
      "lambda / 4",
      "lambda / 2",
      "lambda",
      "2 lambda"
    ],
    "correctIndex": 0,
    "solutionSteps": [
      "In a standing wave: Distance between two consecutive nodes = lambda / 2.",
      "Distance between two consecutive antinodes = lambda / 2.",
      "Distance between a node and adjacent antinode = (lambda / 2) / 2 = lambda / 4."
    ],
    "hinglishMentorNote": "Node aur adjacent antinode ke beech ki doori lambda / 4 hoti hai. Isliye Option (A) bilkul sahi answer hai.",
    "shortcutTrick": "Node to antinode = lambda / 4."
  },
  {
    "id": "rp-neet06-q022",
    "track": "NEET",
    "subject": "Physics",
    "chapterId": "neet-set06-22",
    "chapterName": "Waves - Distance between Consecutive Nodes",
    "ncertRef": "NCERT 2026-27 (Waves - Distance between Consecutive Nodes)",
    "yearTag": "NEET 2021",
    "format": "MCQ",
    "difficulty": "Easy",
    "prompt": "A stationary wave is represented by the equation y = 4 sin(pi x / 15) cos(96 pi t), where x and y are in cm and t in seconds. The distance between two successive nodes is:",
    "options": [
      "15 cm",
      "30 cm",
      "7.5 cm",
      "60 cm"
    ],
    "correctIndex": 0,
    "solutionSteps": [
      "Comparing with y = 2 A sin(k x) cos(omega t): k = pi / 15 rad/cm.",
      "Since k = 2 pi / lambda => 2 pi / lambda = pi / 15 => lambda = 30 cm.",
      "Distance between two successive nodes = lambda / 2 = 30 / 2 = 15 cm."
    ],
    "hinglishMentorNote": "Standing wave me do consecutive nodes ke beech distance lambda / 2 hoti hai. lambda = 30 cm => lambda/2 = 15 cm. Isliye Option (A) bilkul sahi answer hai.",
    "shortcutTrick": "k = pi / 15 => lambda = 30 cm => Node-to-node = lambda / 2 = 15 cm."
  },
  {
    "id": "rp-neet06-q023",
    "track": "NEET",
    "subject": "Physics",
    "chapterId": "neet-set06-23",
    "chapterName": "Electrostatics - Potential inside Charged Conductor",
    "ncertRef": "NCERT 2026-27 (Electrostatics - Potential inside Charged Conductor)",
    "yearTag": "NEET 2022",
    "format": "MCQ",
    "difficulty": "Moderate",
    "prompt": "A hollow spherical conductor of radius R is charged with charge Q. The electric potential at any point inside the sphere at a distance r < R from the center is:",
    "options": [
      "Q / (4 pi epsilon_0 R) (constant and equal to surface potential)",
      "Zero",
      "Q / (4 pi epsilon_0 r)",
      "Q r / (4 pi epsilon_0 R^2)"
    ],
    "correctIndex": 0,
    "solutionSteps": [
      "Inside a charged conducting sphere, electric field E = 0 everywhere.",
      "Since E = -dV/dr = 0, potential V is uniform throughout the interior and equals the surface potential: V = Q / (4 pi eps_0 R)."
    ],
    "hinglishMentorNote": "Conductor ke andar electric field ZERO hota hai aur Potential surface ke barabar CONSTANT rehta hai. Isliye Option (A) bilkul sahi answer hai.",
    "shortcutTrick": "Inside conductor: V = V_surface = Q / (4 pi eps_0 R)."
  },
  {
    "id": "rp-neet06-q024",
    "track": "NEET",
    "subject": "Physics",
    "chapterId": "neet-set06-24",
    "chapterName": "Electrostatics - Infinite Line Charge Electric Field",
    "ncertRef": "NCERT 2026-27 (Electrostatics - Infinite Line Charge Electric Field)",
    "yearTag": "NEET 2023",
    "format": "MCQ",
    "difficulty": "Tough",
    "prompt": "An infinite line of charge produces an electric field of 9 x 10^4 N/C at a perpendicular distance of 2 cm. The linear charge density lambda is:",
    "options": [
      "0.1 muC/m (10^-7 C/m)",
      "0.2 muC/m",
      "1.0 muC/m",
      "0.05 muC/m"
    ],
    "correctIndex": 0,
    "solutionSteps": [
      "Electric field due to an infinite line charge: E = lambda / (2 pi epsilon_0 r) = 2 k lambda / r.",
      "lambda = E * r / (2 k) = (9 x 10^4 N/C * 0.02 m) / (2 * 9 x 10^9 N m^2 C^-2).",
      "lambda = 1800 / (18 x 10^9) = 10^-7 C/m = 0.1 muC/m."
    ],
    "hinglishMentorNote": "Infinite line charge ka field: E = 2 k lambda / r. lambda = E r / (2 k) = 0.1 muC/m. Isliye Option (A) bilkul sahi answer hai.",
    "shortcutTrick": "lambda = (9e4 * 0.02) / (18e9) = 10^-7 C/m = 0.1 muC/m."
  },
  {
    "id": "rp-neet06-q025",
    "track": "NEET",
    "subject": "Physics",
    "chapterId": "neet-set06-25",
    "chapterName": "Capacitance - Capacitors in Parallel",
    "ncertRef": "NCERT 2026-27 (Capacitance - Capacitors in Parallel)",
    "yearTag": "NEET 2021",
    "format": "MCQ",
    "difficulty": "Easy",
    "prompt": "Two capacitors of capacitances 3 muF and 6 muF are connected in parallel across a 12 V battery. The equivalent capacitance and total charge supplied by the battery are:",
    "options": [
      "9 muF and 108 muC",
      "2 muF and 24 muC",
      "9 muF and 54 muC",
      "4.5 muF and 54 muC"
    ],
    "correctIndex": 0,
    "solutionSteps": [
      "Parallel equivalent: C_p = C1 + C2 = 3 + 6 = 9 muF.",
      "Total charge Q = C_p * V = 9 muF * 12 V = 108 muC."
    ],
    "hinglishMentorNote": "Parallel me capacitances direct add hoti hain: 3 + 6 = 9 muF. Q = C V = 9 * 12 = 108 muC. Isliye Option (A) bilkul sahi answer hai.",
    "shortcutTrick": "C_p = 3 + 6 = 9 muF; Q = 9 * 12 = 108 muC."
  },
  {
    "id": "rp-neet06-q026",
    "track": "NEET",
    "subject": "Physics",
    "chapterId": "neet-set06-26",
    "chapterName": "Current Electricity - Cell Terminal Voltage vs Current",
    "ncertRef": "NCERT 2026-27 (Current Electricity - Cell Terminal Voltage vs Current)",
    "yearTag": "NEET 2022",
    "format": "MCQ",
    "difficulty": "Moderate",
    "prompt": "A cell of emf E and internal resistance r is connected across an external variable resistor R. When R is varied, the terminal potential difference V across the cell as a function of current I is correctly represented by:",
    "options": [
      "V = E - I r with a straight line of negative slope -r and y-intercept E",
      "V = E + I r with a straight line of positive slope +r",
      "V = I r passing through the origin with slope R",
      "V = E / (1 + r / R) as an exponential curve"
    ],
    "correctIndex": 0,
    "solutionSteps": [
      "During discharging of a cell delivering current I: V = E - I r.",
      "Comparing with standard linear equation y = mx + c: slope = -r and y-intercept = E.",
      "When I = 0 (open circuit), V = E. When V = 0 (short circuit), I = E / r."
    ],
    "hinglishMentorNote": "Discharging cell ka terminal potential V = E - Ir hota hai. Slope -r aur intercept E deta hai. Isliye Option (A) bilkul sahi answer hai.",
    "shortcutTrick": "V = E - I r (slope = -r, intercept = E)."
  },
  {
    "id": "rp-neet06-q027",
    "track": "NEET",
    "subject": "Physics",
    "chapterId": "neet-set06-27",
    "chapterName": "Current Electricity - Wheatstone Bridge Sensitivity",
    "ncertRef": "NCERT 2026-27 (Current Electricity - Wheatstone Bridge Sensitivity)",
    "yearTag": "NEET 2020",
    "format": "MCQ",
    "difficulty": "Tough",
    "prompt": "A Wheatstone bridge circuit is most sensitive and accurate when:",
    "options": [
      "All four arm resistances are nearly of the same magnitude (P ~= Q ~= R ~= S)",
      "Two arms have very high resistance and two have very low resistance",
      "The galvanometer has infinite resistance",
      "Battery emf is extremely high"
    ],
    "correctIndex": 0,
    "solutionSteps": [
      "The bridge sensitivity is maximum when the four resistances P, Q, R, and S are approximately equal in magnitude.",
      "Under this condition, a small fractional change in unknown resistance produces the maximum deflection in the galvanometer."
    ],
    "hinglishMentorNote": "Wheatstone bridge ki accuracy aur sensitivity tab sabse zyada hoti hai jab charo resistances lagbhag barabar hon. Isliye Option (A) bilkul sahi answer hai.",
    "shortcutTrick": "Max sensitivity = All 4 resistances nearly equal."
  },
  {
    "id": "rp-neet06-q028",
    "track": "NEET",
    "subject": "Physics",
    "chapterId": "neet-set06-28",
    "chapterName": "Moving Charges - Force on Straight Current Wire",
    "ncertRef": "NCERT 2026-27 (Moving Charges - Force on Straight Current Wire)",
    "yearTag": "NEET 2021",
    "format": "MCQ",
    "difficulty": "Easy",
    "prompt": "A straight wire of length 0.5 m carrying a current of 2 A is placed in a uniform magnetic field of 0.4 T at an angle of 30 deg to the field lines. The magnetic force on the wire is:",
    "options": [
      "0.2 N",
      "0.4 N",
      "0.1 N",
      "0.8 N"
    ],
    "correctIndex": 0,
    "solutionSteps": [
      "Magnetic force F = I * L * B * sin(theta).",
      "F = 2 A * 0.5 m * 0.4 T * sin(30 deg) = 2 * 0.5 * 0.4 * 0.5 = 0.2 N."
    ],
    "hinglishMentorNote": "F = I L B sin(theta). 2 * 0.5 * 0.4 * 0.5 = 0.2 N. Isliye Option (A) bilkul sahi answer hai.",
    "shortcutTrick": "F = 2 * 0.5 * 0.4 * 0.5 = 0.2 N."
  },
  {
    "id": "rp-neet06-q029",
    "track": "NEET",
    "subject": "Physics",
    "chapterId": "neet-set06-29",
    "chapterName": "Magnetism - Orbital Magnetic Dipole Moment",
    "ncertRef": "NCERT 2026-27 (Magnetism - Orbital Magnetic Dipole Moment)",
    "yearTag": "NEET 2023",
    "format": "MCQ",
    "difficulty": "Moderate",
    "prompt": "An electron of charge e revolves in a circular orbit of radius r with constant speed v around the nucleus. The orbital magnetic dipole moment mu_l associated with this electron is:",
    "options": [
      "(e * v * r) / 2",
      "e * v * r",
      "(e * v) / (2 * r)",
      "(2 * e * v) / r"
    ],
    "correctIndex": 0,
    "solutionSteps": [
      "Current associated with revolving electron: I = e / T = e / (2 pi r / v) = e v / (2 pi r).",
      "Area of circular orbit: A = pi r^2.",
      "Orbital magnetic dipole moment: mu_l = I * A = [e v / (2 pi r)] * (pi r^2) = (e v r) / 2."
    ],
    "hinglishMentorNote": "Revolving electron ka magnetic moment mu_l = (e v r) / 2 hota hai (Bohr magneton derivation). Isliye Option (A) bilkul sahi answer hai.",
    "shortcutTrick": "mu_l = I A = (e v / 2 pi r) * pi r^2 = e v r / 2."
  },
  {
    "id": "rp-neet06-q030",
    "track": "NEET",
    "subject": "Physics",
    "chapterId": "neet-set06-30",
    "chapterName": "EMI - Lenz Law Principle of Conservation",
    "ncertRef": "NCERT 2026-27 (EMI - Lenz Law Principle of Conservation)",
    "yearTag": "NEET 2020",
    "format": "MCQ",
    "difficulty": "Tough",
    "prompt": "Lenz law used to find the polarity of induced electromotive force in electromagnetic induction is a direct consequence of the law of conservation of:",
    "options": [
      "Energy",
      "Electric charge",
      "Linear momentum",
      "Magnetic flux"
    ],
    "correctIndex": 0,
    "solutionSteps": [
      "Lenz law states that the polarity of induced emf always opposes the change in magnetic flux that produces it.",
      "Mechanical work done in overcoming this opposing magnetic force is converted into electrical energy, satisfying conservation of energy."
    ],
    "hinglishMentorNote": "Lenz law Conservation of Energy par based hai. Isliye Option (A) bilkul sahi answer hai.",
    "shortcutTrick": "Lenz law = Conservation of Energy."
  },
  {
    "id": "rp-neet06-q031",
    "track": "NEET",
    "subject": "Physics",
    "chapterId": "neet-set06-31",
    "chapterName": "Alternating Current - Quality Factor Q in LCR",
    "ncertRef": "NCERT 2026-27 (Alternating Current - Quality Factor Q in LCR)",
    "yearTag": "NEET 2021",
    "format": "MCQ",
    "difficulty": "Easy",
    "prompt": "In a series LCR resonant circuit, the sharpness of resonance measured by the quality factor (Q-factor) is given by:",
    "options": [
      "(1 / R) * sqrt(L / C)",
      "(1 / L) * sqrt(R / C)",
      "R * sqrt(L / C)",
      "(1 / C) * sqrt(L / R)"
    ],
    "correctIndex": 0,
    "solutionSteps": [
      "Quality factor Q = omega_0 L / R = (1 / omega_0 C R).",
      "Since omega_0 = 1 / sqrt(L C): Q = (1 / R) * [L / sqrt(L C)] = (1 / R) * sqrt(L / C)."
    ],
    "hinglishMentorNote": "Quality factor formula: Q = (1/R) sqrt(L/C). Resistance chota hone par sharpness sabse zyada hoti hai. Isliye Option (A) bilkul sahi answer hai.",
    "shortcutTrick": "Q = (1 / R) * sqrt(L / C)."
  },
  {
    "id": "rp-neet06-q032",
    "track": "NEET",
    "subject": "Physics",
    "chapterId": "neet-set06-32",
    "chapterName": "EM Waves - Mutual Perpendicularity of E and B",
    "ncertRef": "NCERT 2026-27 (EM Waves - Mutual Perpendicularity of E and B)",
    "yearTag": "NEET 2023",
    "format": "MCQ",
    "difficulty": "Moderate",
    "prompt": "In an electromagnetic plane wave propagating along the +x direction, if the electric field vector E oscillates along the y-axis, the magnetic field vector B must oscillate along the:",
    "options": [
      "z-axis, such that E x B gives the +x propagation direction",
      "-y-axis",
      "+x-axis",
      "-x-axis"
    ],
    "correctIndex": 0,
    "solutionSteps": [
      "Poynting vector S = (1 / mu_0) * (E x B) gives the direction of wave propagation.",
      "Given propagation is along +x (i_hat) and E is along +y (j_hat).",
      "Since j_hat x k_hat = i_hat, the magnetic field B must oscillate along the z-axis (k_hat)."
    ],
    "hinglishMentorNote": "E, B aur propagation vector mutually perpendicular hote hain: E x B wave propagation ki direction deta hai. Isliye Option (A) bilkul sahi answer hai.",
    "shortcutTrick": "E along y, Wave along x => B along z."
  },
  {
    "id": "rp-neet06-q033",
    "track": "NEET",
    "subject": "Physics",
    "chapterId": "neet-set06-33",
    "chapterName": "Ray Optics - Power of Lens in Dioptres",
    "ncertRef": "NCERT 2026-27 (Ray Optics - Power of Lens in Dioptres)",
    "yearTag": "NEET 2020",
    "format": "MCQ",
    "difficulty": "Tough",
    "prompt": "A thin convex lens has a focal length of +25 cm. The optical power of this lens is:",
    "options": [
      "+4.0 Dioptres",
      "+0.04 Dioptres",
      "+2.5 Dioptres",
      "+0.25 Dioptres"
    ],
    "correctIndex": 0,
    "solutionSteps": [
      "Power P = 1 / f (where f is in meters).",
      "f = +25 cm = +0.25 m.",
      "P = 1 / 0.25 = +4.0 D."
    ],
    "hinglishMentorNote": "Focal length ko meters me convert karo: P = 1 / 0.25 = +4 D. Isliye Option (A) bilkul sahi answer hai.",
    "shortcutTrick": "P = 100 / 25 = +4.0 D."
  },
  {
    "id": "rp-neet06-q034",
    "track": "NEET",
    "subject": "Physics",
    "chapterId": "neet-set06-34",
    "chapterName": "Wave Optics - Condition for Sustained Interference",
    "ncertRef": "NCERT 2026-27 (Wave Optics - Condition for Sustained Interference)",
    "yearTag": "NEET 2021",
    "format": "MCQ",
    "difficulty": "Easy",
    "prompt": "To observe a sustained, stable interference pattern with high contrast, the two light sources must be:",
    "options": [
      "Coherent (constant or zero phase difference) and emit waves of equal frequency",
      "Incoherent with different frequencies",
      "Of different wavelengths",
      "Point sources separated by large distances"
    ],
    "correctIndex": 0,
    "solutionSteps": [
      "Sustained interference requires that the phase difference between interfering waves at any point remains strictly constant with time (coherence).",
      "This requires the sources to have identical wavelength/frequency and a constant phase relationship."
    ],
    "hinglishMentorNote": "Sustained interference ke liye sources Coherent (constant phase difference) hone chahiye. Isliye Option (A) bilkul sahi answer hai.",
    "shortcutTrick": "Interference condition = Coherent sources."
  },
  {
    "id": "rp-neet06-q035",
    "track": "NEET",
    "subject": "Physics",
    "chapterId": "neet-set06-35",
    "chapterName": "Semiconductors - LED Emission Mechanism",
    "ncertRef": "NCERT 2026-27 (Semiconductors - LED Emission Mechanism)",
    "yearTag": "NEET 2022",
    "format": "MCQ",
    "difficulty": "Moderate",
    "prompt": "A Light Emitting Diode (LED) emits spontaneous optical radiation when it is operated in:",
    "options": [
      "Forward bias, where recombination of injected electrons and holes releases energy as photons",
      "Reverse breakdown mode",
      "Unbiased state",
      "Reverse saturation mode"
    ],
    "correctIndex": 0,
    "solutionSteps": [
      "When an LED is forward biased, electrons cross from n-side to p-side and holes cross from p-side to n-side.",
      "Near the junction, minority carriers recombine with majority carriers, releasing excess energy as light photons corresponding to the band gap energy (h nu ~= E_g)."
    ],
    "hinglishMentorNote": "LED forward bias me kaam karta hai aur electron-hole recombination se photon emit karta hai. Isliye Option (A) bilkul sahi answer hai.",
    "shortcutTrick": "LED = Forward bias + Electron-hole recombination."
  },
  {
    "id": "rp-neet06-q036",
    "track": "NEET",
    "subject": "Physics",
    "chapterId": "neet-set06-36",
    "chapterName": "Units & Dimensions - Capacitance Dimensions",
    "ncertRef": "NCERT 2026-27 (Units & Dimensions - Capacitance Dimensions)",
    "yearTag": "NEET 2021",
    "format": "MCQ",
    "difficulty": "Tough",
    "prompt": "The dimensional formula of electrical capacitance C is:",
    "options": [
      "[M^-1 L^-2 T^4 A^2]",
      "[M L^2 T^-3 A^-1]",
      "[M^-1 L^-2 T^3 A]",
      "[M L^2 T^-4 A^-2]"
    ],
    "correctIndex": 0,
    "solutionSteps": [
      "Formula: C = Q / V, where charge [Q] = [A T].",
      "Potential [V] = Work / Charge = [M L^2 T^-2] / [A T] = [M L^2 T^-3 A^-1].",
      "Dividing gives [C] = [A T] / [M L^2 T^-3 A^-1] = [M^-1 L^-2 T^4 A^2]."
    ],
    "hinglishMentorNote": "Capacitance C = Q / V solve karne par dimensions [M^-1 L^-2 T^4 A^2] milti hain. Isliye Option (A) bilkul sahi hai.",
    "shortcutTrick": "Energy U = Q^2 / (2C) => [C] = [Q^2 / Energy] = [A^2 T^2] / [M L^2 T^-2] = [M^-1 L^-2 T^4 A^2]."
  },
  {
    "id": "rp-neet06-q037",
    "track": "NEET",
    "subject": "Physics",
    "chapterId": "neet-set06-37",
    "chapterName": "Kinematics - Area under Acceleration Time Graph",
    "ncertRef": "NCERT 2026-27 (Kinematics - Area under Acceleration Time Graph)",
    "yearTag": "NEET 2020",
    "format": "MCQ",
    "difficulty": "Easy",
    "prompt": "The area enclosed under an acceleration-time (a-t) graph for a moving particle between times t1 and t2 represents the:",
    "options": [
      "Change in velocity (Delta v)",
      "Change in acceleration",
      "Total displacement",
      "Average speed"
    ],
    "correctIndex": 0,
    "solutionSteps": [
      "Since acceleration a = dv / dt => dv = a dt.",
      "Integrating: Delta v = integral(a dt) from t1 to t2 = Area under the a-t graph."
    ],
    "hinglishMentorNote": "a-t graph ka area Change in Velocity deta hai (v-t ka area displacement deta hai). Isliye Option (A) bilkul sahi answer hai.",
    "shortcutTrick": "Area of a-t graph = Change in velocity."
  },
  {
    "id": "rp-neet06-q038",
    "track": "NEET",
    "subject": "Physics",
    "chapterId": "neet-set06-38",
    "chapterName": "Laws of Motion - Angle of Repose Equilibrium",
    "ncertRef": "NCERT 2026-27 (Laws of Motion - Angle of Repose Equilibrium)",
    "yearTag": "NEET 2022",
    "format": "MCQ",
    "difficulty": "Moderate",
    "prompt": "A block of mass m rests on a rough inclined plane of inclination theta. If the coefficient of static friction between the block and the plane is mu_s = tan(theta), the minimum external force required along the inclined plane to prevent the block from sliding down is:",
    "options": [
      "Zero (friction alone is sufficient to prevent sliding)",
      "m g sin(theta)",
      "m g (sin(theta) - mu_s cos(theta))",
      "m g cos(theta)"
    ],
    "correctIndex": 0,
    "solutionSteps": [
      "The downhill gravitational component is F_down = m g sin(theta).",
      "Maximum static friction available is f_s(max) = mu_s * N = mu_s * m g cos(theta).",
      "Given mu_s = tan(theta) => f_s(max) = tan(theta) * m g cos(theta) = m g sin(theta).",
      "Since available static friction exactly balances the downhill component, no external force is needed; F_min = 0."
    ],
    "hinglishMentorNote": "Jab inclination angle angle of repose ke barabar ho, static friction khud block ko rok leta hai, external force zero chahiye. Isliye Option (A) bilkul sahi answer hai.",
    "shortcutTrick": "mu_s = tan(theta) => f_s balances m g sin(theta) => F_min = Zero."
  },
  {
    "id": "rp-neet06-q039",
    "track": "NEET",
    "subject": "Physics",
    "chapterId": "neet-set06-39",
    "chapterName": "Rotational Motion - Rolling Kinetic Energy Fraction",
    "ncertRef": "NCERT 2026-27 (Rotational Motion - Rolling Kinetic Energy Fraction)",
    "yearTag": "NEET 2023",
    "format": "MCQ",
    "difficulty": "Tough",
    "prompt": "A solid uniform sphere of radius R rolls without slipping on a horizontal surface. The fraction of its total kinetic energy that is rotational is:",
    "options": [
      "2 / 7",
      "5 / 7",
      "1 / 2",
      "2 / 5"
    ],
    "correctIndex": 0,
    "solutionSteps": [
      "K_total = K_trans + K_rot = (1/2) M v^2 + (1/2) I omega^2.",
      "For solid sphere, I = (2/5) M R^2 and v = R omega.",
      "K_rot = (1/2) * (2/5 M R^2) * (v/R)^2 = (1/5) M v^2.",
      "K_total = (1/2 + 1/5) M v^2 = (7/10) M v^2.",
      "Fraction K_rot / K_total = (1/5) / (7/10) = 2 / 7."
    ],
    "hinglishMentorNote": "Solid sphere ke pure rolling me rotational energy 2/7 (approx 28.5%) aur translational 5/7 hoti hai. Isliye Option (A) bilkul sahi answer hai.",
    "shortcutTrick": "K_rot / K_total for solid sphere = 2 / 7."
  },
  {
    "id": "rp-neet06-q040",
    "track": "NEET",
    "subject": "Physics",
    "chapterId": "neet-set06-40",
    "chapterName": "Gravitation - Field inside Hollow Shell",
    "ncertRef": "NCERT 2026-27 (Gravitation - Field inside Hollow Shell)",
    "yearTag": "NEET 2020",
    "format": "MCQ",
    "difficulty": "Easy",
    "prompt": "The gravitational field intensity at any point inside a uniform spherical thin shell of mass M and radius R is:",
    "options": [
      "Zero everywhere",
      "G M / R^2",
      "G M / r^2",
      "Uniform and non-zero"
    ],
    "correctIndex": 0,
    "solutionSteps": [
      "By Gauss law for gravitation: inside a hollow spherical shell, enclosed mass m_in = 0.",
      "Hence gravitational field intensity E = 0 at all points inside the shell."
    ],
    "hinglishMentorNote": "Hollow shell ke andar gravitational field hamesha ZERO hota hai. Isliye Option (A) bilkul sahi answer hai.",
    "shortcutTrick": "Inside spherical shell = Gravitational field is ZERO."
  },
  {
    "id": "rp-neet06-q041",
    "track": "NEET",
    "subject": "Physics",
    "chapterId": "neet-set06-41",
    "chapterName": "Fluids - Torricelli Efflux Speed",
    "ncertRef": "NCERT 2026-27 (Fluids - Torricelli Efflux Speed)",
    "yearTag": "NEET 2021",
    "format": "MCQ",
    "difficulty": "Moderate",
    "prompt": "A tank filled with water has a small hole at depth h below the open water surface. According to Torricelli law, the velocity of efflux of water from the hole is:",
    "options": [
      "sqrt(2 * g * h)",
      "2 g h",
      "sqrt(g * h)",
      "sqrt(g * h / 2)"
    ],
    "correctIndex": 0,
    "solutionSteps": [
      "Applying Bernoulli theorem between open surface and orifice: P_atm + rho g h = P_atm + (1/2) rho v^2.",
      "v = sqrt(2 g h) (identical to the speed acquired by a freely falling body from height h)."
    ],
    "hinglishMentorNote": "Torricelli law: Orifice se nikalne wale liquid ki speed freely falling body jaisi sqrt(2gh) hoti hai. Isliye Option (A) bilkul sahi answer hai.",
    "shortcutTrick": "Efflux speed = sqrt(2 g h)."
  },
  {
    "id": "rp-neet06-q042",
    "track": "NEET",
    "subject": "Physics",
    "chapterId": "neet-set06-42",
    "chapterName": "Kinetic Theory - Degrees of Freedom Rigid Diatomic",
    "ncertRef": "NCERT 2026-27 (Kinetic Theory - Degrees of Freedom Rigid Diatomic)",
    "yearTag": "NEET 2022",
    "format": "MCQ",
    "difficulty": "Tough",
    "prompt": "At normal room temperatures, a rigid diatomic gas molecule (like O2 or N2) possesses how many degrees of freedom?",
    "options": [
      "5 (3 translational + 2 rotational)",
      "3",
      "6",
      "7"
    ],
    "correctIndex": 0,
    "solutionSteps": [
      "A rigid diatomic molecule can translate in 3 directions (x, y, z) and rotate about 2 mutually perpendicular axes perpendicular to the bond.",
      "Vibrational modes are frozen at normal temperatures.",
      "Total degrees of freedom f = 3 + 2 = 5."
    ],
    "hinglishMentorNote": "Room temperature par rigid diatomic gas ke paas 5 degrees of freedom hote hain (3 translational + 2 rotational). Isliye Option (A) bilkul sahi answer hai.",
    "shortcutTrick": "Diatomic degrees of freedom = 5."
  },
  {
    "id": "rp-neet06-q043",
    "track": "NEET",
    "subject": "Physics",
    "chapterId": "neet-set06-43",
    "chapterName": "Oscillations - Second Pendulum Length",
    "ncertRef": "NCERT 2026-27 (Oscillations - Second Pendulum Length)",
    "yearTag": "NEET 2020",
    "format": "MCQ",
    "difficulty": "Easy",
    "prompt": "A second pendulum is a simple pendulum whose time period is exactly 2 seconds. Its effective length on Earth (where g = 9.8 m/s^2) is approximately:",
    "options": [
      "1.0 meter (approx 99.3 cm)",
      "2.0 meters",
      "0.5 meter",
      "0.25 meter"
    ],
    "correctIndex": 0,
    "solutionSteps": [
      "Time period T = 2 pi sqrt(L / g) => 2 = 2 pi sqrt(L / 9.8) => 1 = pi sqrt(L / 9.8).",
      "L = 9.8 / pi^2 ~= 9.8 / 9.87 ~= 0.993 m ~= 1.0 meter."
    ],
    "hinglishMentorNote": "Second pendulum ka time period 2 second hota hai aur length lagbhag 1 meter hoti hai. Isliye Option (A) bilkul sahi answer hai.",
    "shortcutTrick": "Second pendulum: T = 2 s, Length ~= 1 m."
  },
  {
    "id": "rp-neet06-q044",
    "track": "NEET",
    "subject": "Physics",
    "chapterId": "neet-set06-44",
    "chapterName": "Current Electricity - Cell Internal Resistance Aging",
    "ncertRef": "NCERT 2026-27 (Current Electricity - Cell Internal Resistance Aging)",
    "yearTag": "NEET 2021",
    "format": "MCQ",
    "difficulty": "Moderate",
    "prompt": "As a primary electrochemical cell is discharged over a long period of time, its internal resistance (r):",
    "options": [
      "Increases due to accumulation of reaction products and depletion of active ions",
      "Decreases continuously",
      "Remains strictly constant",
      "Becomes zero"
    ],
    "correctIndex": 0,
    "solutionSteps": [
      "During prolonged discharge, electrolytes are consumed, active ion concentration drops, and insoluble reaction products deposit on electrodes.",
      "This increases the internal resistance r significantly."
    ],
    "hinglishMentorNote": "Cell purana hone par ya discharge hone par uska internal resistance badh jata hai. Isliye Option (A) bilkul sahi answer hai.",
    "shortcutTrick": "Discharging cell => Internal resistance increases."
  },
  {
    "id": "rp-neet06-q045",
    "track": "NEET",
    "subject": "Physics",
    "chapterId": "neet-set06-45",
    "chapterName": "Moving Charges - Magnetic Dipole Moment of Circular Loop",
    "ncertRef": "NCERT 2026-27 (Moving Charges - Magnetic Dipole Moment of Circular Loop)",
    "yearTag": "NEET 2023",
    "format": "MCQ",
    "difficulty": "Tough",
    "prompt": "A circular coil of N turns and radius R carries a current I. The magnetic dipole moment M of the coil is:",
    "options": [
      "N * I * pi * R^2",
      "N * I * 2 pi R",
      "(N * I) / (pi R^2)",
      "N * I * R"
    ],
    "correctIndex": 0,
    "solutionSteps": [
      "Magnetic dipole moment M = N * I * A.",
      "For a circular loop of radius R, area A = pi R^2.",
      "M = N * I * pi * R^2."
    ],
    "hinglishMentorNote": "Magnetic moment M = N I A = N I (pi R^2). Isliye Option (A) bilkul sahi answer hai.",
    "shortcutTrick": "M = N * I * pi * R^2."
  },
  {
    "id": "rp-neet06-q046",
    "track": "NEET",
    "subject": "Physics",
    "chapterId": "neet-set06-46",
    "chapterName": "Alternating Current - Pure Capacitor Phase Lead",
    "ncertRef": "NCERT 2026-27 (Alternating Current - Pure Capacitor Phase Lead)",
    "yearTag": "NEET 2020",
    "format": "MCQ",
    "difficulty": "Easy",
    "prompt": "In an AC circuit containing only a pure capacitor of capacitance C, the alternating current:",
    "options": [
      "Leads the alternating voltage by pi / 2 (90 deg)",
      "Lags behind voltage by pi / 2",
      "Is in phase with voltage",
      "Lags behind voltage by pi"
    ],
    "correctIndex": 0,
    "solutionSteps": [
      "If applied voltage is V = V0 sin(omega t), current is I = C (dV/dt) = omega C V0 cos(omega t) = I0 sin(omega t + pi/2).",
      "Current leads voltage by 90 deg (pi / 2)."
    ],
    "hinglishMentorNote": "Capacitor me current voltage se 90 deg aage (leads by pi/2) hoti hai (ICE rule). Isliye Option (A) bilkul sahi answer hai.",
    "shortcutTrick": "Capacitor = Current LEADS by 90 deg."
  },
  {
    "id": "rp-neet06-q047",
    "track": "NEET",
    "subject": "Physics",
    "chapterId": "neet-set06-47",
    "chapterName": "Ray Optics - Astigmatism Correction",
    "ncertRef": "NCERT 2026-27 (Ray Optics - Astigmatism Correction)",
    "yearTag": "NEET 2021",
    "format": "MCQ",
    "difficulty": "Moderate",
    "prompt": "Astigmatism, an eye defect where the cornea has different curvatures in different planes, is corrected by using:",
    "options": [
      "Cylindrical lenses",
      "Bifocal lenses",
      "Convex spherical lenses",
      "Concave spherical lenses"
    ],
    "correctIndex": 0,
    "solutionSteps": [
      "In astigmatism, the cornea is not spherical but asymmetrical, focusing light onto lines rather than a single focal point.",
      "It is corrected using cylindrical lenses with specific orientation axes."
    ],
    "hinglishMentorNote": "Astigmatism defect Cylindrical lens se correct hota hai; Presbyopia Bifocal lens se. Isliye Option (A) bilkul sahi answer hai.",
    "shortcutTrick": "Astigmatism = Cylindrical lens."
  },
  {
    "id": "rp-neet06-q048",
    "track": "NEET",
    "subject": "Physics",
    "chapterId": "neet-set06-48",
    "chapterName": "Wave Optics - Single Slit Central Max Angular Width",
    "ncertRef": "NCERT 2026-27 (Wave Optics - Single Slit Central Max Angular Width)",
    "yearTag": "NEET 2022",
    "format": "MCQ",
    "difficulty": "Tough",
    "prompt": "In Fraunhofer single-slit diffraction with a slit of width a and light of wavelength lambda, the angular width of the central diffraction maximum is:",
    "options": [
      "2 lambda / a",
      "lambda / a",
      "lambda / (2 a)",
      "4 lambda / a"
    ],
    "correctIndex": 0,
    "solutionSteps": [
      "First diffraction minima on either side occur at sin(theta) = +- lambda / a => theta ~= lambda / a.",
      "Angular width of central maximum = 2 theta = 2 lambda / a."
    ],
    "hinglishMentorNote": "Single slit diffraction me central maximum ki angular width 2 lambda / a hoti hai. Isliye Option (A) bilkul sahi answer hai.",
    "shortcutTrick": "Angular width of central max = 2 lambda / a."
  },
  {
    "id": "rp-neet06-q049",
    "track": "NEET",
    "subject": "Physics",
    "chapterId": "neet-set06-49",
    "chapterName": "Dual Nature - Slope of Stopping Potential Graph",
    "ncertRef": "NCERT 2026-27 (Dual Nature - Slope of Stopping Potential Graph)",
    "yearTag": "NEET 2020",
    "format": "MCQ",
    "difficulty": "Easy",
    "prompt": "In a photoelectric experiment, a graph is plotted between stopping potential (V0) on the y-axis and frequency of incident light (nu) on the x-axis. The slope of this straight line gives:",
    "options": [
      "h / e (Planck constant divided by electron charge)",
      "h * e",
      "Work function phi_0",
      "e / h"
    ],
    "correctIndex": 0,
    "solutionSteps": [
      "Einstein photoelectric equation: e V0 = h nu - phi_0 => V0 = (h / e) * nu - (phi_0 / e).",
      "Comparing with y = m x + c: Slope m = h / e, and y-intercept = -phi_0 / e."
    ],
    "hinglishMentorNote": "V0 vs frequency graph ki slope h / e hoti hai (universal constant). Isliye Option (A) bilkul sahi answer hai.",
    "shortcutTrick": "Slope of V0 vs nu = h / e."
  },
  {
    "id": "rp-neet06-q050",
    "track": "NEET",
    "subject": "Physics",
    "chapterId": "neet-set06-50",
    "chapterName": "Semiconductors - Solar Cell Biasing",
    "ncertRef": "NCERT 2026-27 (Semiconductors - Solar Cell Biasing)",
    "yearTag": "NEET 2021",
    "format": "MCQ",
    "difficulty": "Moderate",
    "prompt": "A solar cell is a p-n junction diode that generates electricity when solar radiation falls on it. During normal electrical power generation, a solar cell is operated in:",
    "options": [
      "Unbiased condition (NO external bias applied)",
      "Forward bias",
      "Reverse breakdown bias",
      "High voltage reverse bias"
    ],
    "correctIndex": 0,
    "solutionSteps": [
      "A solar cell requires NO external battery bias.",
      "Incident photons with energy h nu > E_g create electron-hole pairs in the depletion region.",
      "The internal built-in electric field sweeps electrons to n-side and holes to p-side, developing a photo-voltage across open terminals."
    ],
    "hinglishMentorNote": "Solar cell me koi external battery nahi lagate (Unbiased condition me kaam karta hai). Isliye Option (A) bilkul sahi answer hai.",
    "shortcutTrick": "Solar cell = Unbiased condition."
  },
  {
    "id": "rp-neet06-q051",
    "track": "NEET",
    "subject": "Chemistry",
    "chapterId": "neet-set06-51",
    "chapterName": "Some Basic Concepts - Gay-Lussac Law",
    "ncertRef": "NCERT 2026-27 (Some Basic Concepts - Gay-Lussac Law)",
    "yearTag": "NEET 2020",
    "format": "MCQ",
    "difficulty": "Tough",
    "prompt": "Gay-Lussac law of combining gaseous volumes states that when gases react, they do so in volumes which bear a simple whole-number ratio to one another, provided that:",
    "options": [
      "Temperature and pressure remain constant",
      "Masses are equal",
      "Volume is kept variable",
      "Gases are noble gases"
    ],
    "correctIndex": 0,
    "solutionSteps": [
      "NCERT Some Basic Concepts of Chemistry: Gay-Lussac's law of combining volumes applies to gaseous chemical reactions.",
      "It states that gases combine or are produced in simple ratios by volume, provided that temperature and pressure remain constant throughout the reaction."
    ],
    "hinglishMentorNote": "Gay-Lussac law tabhi lagu hota hai jab reacting gases ka temperature aur pressure constant rakha jaye. Isliye Option (A) bilkul sahi hai.",
    "shortcutTrick": "Gay-Lussac's Law condition = Constant Temperature and Pressure."
  },
  {
    "id": "rp-neet06-q052",
    "track": "NEET",
    "subject": "Chemistry",
    "chapterId": "neet-set06-52",
    "chapterName": "Atomic Structure - Work Function Max KE",
    "ncertRef": "NCERT 2026-27 (Atomic Structure - Work Function Max KE)",
    "yearTag": "NEET 2021",
    "format": "MCQ",
    "difficulty": "Easy",
    "prompt": "When a metal surface is irradiated with light of energy 5.0 eV, the maximum kinetic energy of emitted photoelectrons is 2.8 eV. The work function of the metal is:",
    "options": [
      "2.2 eV",
      "7.8 eV",
      "2.8 eV",
      "1.4 eV"
    ],
    "correctIndex": 0,
    "solutionSteps": [
      "Einstein's photoelectric equation: Incident photon energy (E) = Work function (Phi) + Maximum kinetic energy (KE_max).",
      "Rearranging: Phi = E - KE_max = 5.0 eV - 2.8 eV = 2.2 eV."
    ],
    "hinglishMentorNote": "Incident photon energy (5.0 eV) me se maximum KE (2.8 eV) ghatane par work function 2.2 eV aata hai. Isliye Option (A) bilkul sahi hai.",
    "shortcutTrick": "Work function = Photon Energy - KE_max = 5.0 - 2.8 = 2.2 eV."
  },
  {
    "id": "rp-neet06-q053",
    "track": "NEET",
    "subject": "Chemistry",
    "chapterId": "neet-set06-53",
    "chapterName": "Periodic Table - Diagonal Relationship Li and Mg",
    "ncertRef": "NCERT 2026-27 (Periodic Table - Diagonal Relationship Li and Mg)",
    "yearTag": "NEET 2022",
    "format": "MCQ",
    "difficulty": "Moderate",
    "prompt": "Lithium (Group 1) shows striking similarities in properties with Magnesium (Group 2) rather than other alkali metals. This diagonal relationship is primarily due to their:",
    "options": [
      "Similar ionic sizes and comparable polarizing power (charge / radius ratio)",
      "Identical atomic numbers",
      "Same number of valence electrons",
      "Same electronegativity of 4.0"
    ],
    "correctIndex": 0,
    "solutionSteps": [
      "Li^+ (ionic radius 76 pm) and Mg^2+ (ionic radius 72 pm) have very similar sizes.",
      "Their charge-to-radius ratio (polarizing power) is nearly identical, resulting in similar covalent character, carbonate thermal stability, and nitride formation."
    ],
    "hinglishMentorNote": "Li aur Mg ka diagonal relationship unke similar ionic size aur polarizing power ki wajah se hota hai. Isliye Option (A) bilkul sahi answer hai.",
    "shortcutTrick": "Diagonal relationship = Similar polarizing power."
  },
  {
    "id": "rp-neet06-q054",
    "track": "NEET",
    "subject": "Chemistry",
    "chapterId": "neet-set06-54",
    "chapterName": "Chemical Bonding - Water Bond Angle 104.5",
    "ncertRef": "NCERT 2026-27 (Chemical Bonding - Water Bond Angle 104.5)",
    "yearTag": "NEET 2020",
    "format": "MCQ",
    "difficulty": "Tough",
    "prompt": "Although the central oxygen atom in water (H2O) is sp3 hybridized, its bond angle is reduced from tetrahedral angle (109.5 deg) to 104.5 deg because of:",
    "options": [
      "Strong lone pair-lone pair repulsions exceeding lone pair-bond pair and bond pair-bond pair repulsions",
      "Weak hydrogen bonding",
      "High electronegativity of hydrogen",
      "Linear symmetry"
    ],
    "correctIndex": 0,
    "solutionSteps": [
      "According to VSEPR theory, repulsive forces decrease in the order: Lone pair-Lone pair > Lone pair-Bond pair > Bond pair-Bond pair.",
      "In H2O, two lone pairs on oxygen exert powerful mutual repulsion, compressing the H-O-H bond angle from 109.5 deg to 104.5 deg."
    ],
    "hinglishMentorNote": "Water me 2 lone pairs hote hain jo bond angle ko daba kar 104.5 deg kar dete hain. Isliye Option (A) bilkul sahi answer hai.",
    "shortcutTrick": "H2O angle = 104.5 deg due to lp-lp repulsion."
  },
  {
    "id": "rp-neet06-q055",
    "track": "NEET",
    "subject": "Chemistry",
    "chapterId": "neet-set06-55",
    "chapterName": "Chemical Bonding - Paramagnetism of NO Molecule",
    "ncertRef": "NCERT 2026-27 (Chemical Bonding - Paramagnetism of NO Molecule)",
    "yearTag": "NEET 2021",
    "format": "MCQ",
    "difficulty": "Easy",
    "prompt": "Nitric oxide (NO) molecule is paramagnetic in the gaseous state because it possesses:",
    "options": [
      "An odd number of valence electrons (11 valence electrons) with one unpaired electron",
      "Two unpaired electrons in pi* orbitals",
      "Complete electron pairing",
      "An incomplete s-subshell"
    ],
    "correctIndex": 0,
    "solutionSteps": [
      "Nitrogen contributes 5 valence electrons and oxygen contributes 6, giving a total of 11 valence electrons.",
      "Because 11 is an odd number, one electron remains unpaired in the antibonding pi*2p orbital, making monomeric gaseous NO paramagnetic."
    ],
    "hinglishMentorNote": "NO me total 11 valence electrons hote hain (odd electron molecule), isliye gaseous state me paramagnetic hota hai. Isliye Option (A) bilkul sahi answer hai.",
    "shortcutTrick": "NO = 11 electrons => Odd electron paramagnetic."
  },
  {
    "id": "rp-neet06-q056",
    "track": "NEET",
    "subject": "Chemistry",
    "chapterId": "neet-set06-56",
    "chapterName": "Thermodynamics - Reference State Enthalpy Zero",
    "ncertRef": "NCERT 2026-27 (Thermodynamics - Reference State Enthalpy Zero)",
    "yearTag": "NEET 2022",
    "format": "MCQ",
    "difficulty": "Moderate",
    "prompt": "By IUPAC thermodynamic convention, the standard enthalpy of formation (Delta_f H^0) is assigned a value of ZERO for:",
    "options": [
      "An element in its standard reference state (e.g. C graphite, O2 gas, Br2 liquid, S rhombic)",
      "All chemical compounds",
      "Liquid water at 298 K",
      "Diamond and white phosphorus"
    ],
    "correctIndex": 0,
    "solutionSteps": [
      "By convention, standard enthalpy of formation of every pure element in its most stable reference physical state at 298 K and 1 bar is zero (e.g. Graphite, O2 gas, Rhombic sulfur).",
      "(For diamond, Delta_f H^0 = +1.9 kJ/mol)."
    ],
    "hinglishMentorNote": "Elements ki most stable reference state (C graphite, O2 gas) ki standard enthalpy of formation ZERO maani jaati hai. Isliye Option (A) bilkul sahi answer hai.",
    "shortcutTrick": "Delta_f H^0 = 0 for pure elements in reference state."
  },
  {
    "id": "rp-neet06-q057",
    "track": "NEET",
    "subject": "Chemistry",
    "chapterId": "neet-set06-57",
    "chapterName": "Equilibrium - Kp and Kc Relation",
    "ncertRef": "NCERT 2026-27 (Equilibrium - Kp and Kc Relation)",
    "yearTag": "NEET 2020",
    "format": "MCQ",
    "difficulty": "Tough",
    "prompt": "For the gaseous reaction: 2 SO2(g) + O2(g) <=> 2 SO3(g), the relationship between Kp and Kc is:",
    "options": [
      "Kp = Kc * (R T)^-1",
      "Kp = Kc * (R T)^+1",
      "Kp = Kc * (R T)^-2",
      "Kp = Kc"
    ],
    "correctIndex": 0,
    "solutionSteps": [
      "General formula: Kp = Kc * (R T)^(Delta n_g).",
      "Delta n_g = moles of gaseous products - moles of gaseous reactants = 2 - (2 + 1) = 2 - 3 = -1.",
      "Hence, Kp = Kc * (R T)^-1 = Kc / (R T)."
    ],
    "hinglishMentorNote": "Delta n_g = 2 - 3 = -1. Formula Kp = Kc (RT)^Delta n_g => Kp = Kc (RT)^-1. Isliye Option (A) bilkul sahi answer hai.",
    "shortcutTrick": "Kp = Kc * (R T)^-1."
  },
  {
    "id": "rp-neet06-q058",
    "track": "NEET",
    "subject": "Chemistry",
    "chapterId": "neet-set06-58",
    "chapterName": "Equilibrium - Inert Gas Addition at Constant Volume",
    "ncertRef": "NCERT 2026-27 (Equilibrium - Inert Gas Addition at Constant Volume)",
    "yearTag": "NEET 2021",
    "format": "MCQ",
    "difficulty": "Easy",
    "prompt": "When an inert gas (such as argon or helium) is added to an equilibrium mixture at CONSTANT VOLUME, the equilibrium position:",
    "options": [
      "Remains completely unaffected (no shift)",
      "Shifts towards product side",
      "Shifts towards reactant side",
      "Shifts towards side with more moles of gas"
    ],
    "correctIndex": 0,
    "solutionSteps": [
      "At constant volume, adding an inert gas increases the total pressure, but does not alter the partial pressures or molar concentrations of reacting gases.",
      "Since partial pressures are unchanged, the reaction quotient Q remains equal to K_p, and equilibrium is unaffected."
    ],
    "hinglishMentorNote": "Constant volume par inert gas dalne se equilibrium par koi asar nahi hota. Isliye Option (A) bilkul sahi answer hai.",
    "shortcutTrick": "Inert gas at constant V = NO effect."
  },
  {
    "id": "rp-neet06-q059",
    "track": "NEET",
    "subject": "Chemistry",
    "chapterId": "neet-set06-59",
    "chapterName": "Redox Reactions - Fe3O4 Oxidation Number",
    "ncertRef": "NCERT 2026-27 (Redox Reactions - Fe3O4 Oxidation Number)",
    "yearTag": "NEET 2023",
    "format": "MCQ",
    "difficulty": "Moderate",
    "prompt": "Magnetite (Fe3O4) is a mixed oxide composed of FeO and Fe2O3. The average oxidation number of iron in Fe3O4 is:",
    "options": [
      "+8 / 3",
      "+2",
      "+3",
      "+4"
    ],
    "correctIndex": 0,
    "solutionSteps": [
      "Let oxidation state of Fe be x. 3 x + 4(-2) = 0 => 3 x - 8 = 0 => x = +8 / 3.",
      "Chemically it contains one Fe^2+ ion (+2) and two Fe^3+ ions (+3 each): (2 + 3 + 3) / 3 = 8 / 3."
    ],
    "hinglishMentorNote": "Fe3O4 me iron ka average oxidation number +8/3 hota hai (FeO + Fe2O3). Isliye Option (A) bilkul sahi answer hai.",
    "shortcutTrick": "Fe3O4 = +8 / 3."
  },
  {
    "id": "rp-neet06-q060",
    "track": "NEET",
    "subject": "Chemistry",
    "chapterId": "neet-set06-60",
    "chapterName": "p-Block - Diamond vs Graphite Hybridization",
    "ncertRef": "NCERT 2026-27 (p-Block - Diamond vs Graphite Hybridization)",
    "yearTag": "NEET 2020",
    "format": "MCQ",
    "difficulty": "Tough",
    "prompt": "In carbon allotropes, the hybridization of carbon atoms in diamond and graphite are respectively:",
    "options": [
      "sp3 and sp2",
      "sp2 and sp3",
      "sp3 and sp",
      "sp and sp2"
    ],
    "correctIndex": 0,
    "solutionSteps": [
      "In diamond, each carbon is tetrahedrally bonded to four other carbon atoms by single covalent bonds (sp3 hybridized, C-C bond length 154 pm).",
      "In graphite, each carbon is bonded to three other carbons in planar hexagonal rings (sp2 hybridized, C-C 141.5 pm), with delocalized pi electrons giving electrical conductivity."
    ],
    "hinglishMentorNote": "Diamond me sp3 (tetrahedral) aur Graphite me sp2 (planar hexagonal layers) hota hai. Isliye Option (A) bilkul sahi answer hai.",
    "shortcutTrick": "Diamond = sp3; Graphite = sp2."
  },
  {
    "id": "rp-neet06-q061",
    "track": "NEET",
    "subject": "Chemistry",
    "chapterId": "neet-set06-61",
    "chapterName": "p-Block - White vs Red Phosphorus Properties",
    "ncertRef": "NCERT 2026-27 (p-Block - White vs Red Phosphorus Properties)",
    "yearTag": "NEET 2021",
    "format": "MCQ",
    "difficulty": "Easy",
    "prompt": "White phosphorus (P4) is much more chemically reactive and less stable than red phosphorus because:",
    "options": [
      "Discrete tetrahedral P4 molecules have angular strain (bond angle 60 deg instead of 109.5 deg)",
      "White phosphorus has polymeric network",
      "White phosphorus is insoluble in water",
      "Red phosphorus has lone pairs"
    ],
    "correctIndex": 0,
    "solutionSteps": [
      "White phosphorus exists as discrete P4 tetrahedral molecules where the P-P-P bond angle is only 60 deg.",
      "This causes severe angle strain, making white phosphorus highly reactive, chemiluminescent in dark, and pyrophoric in air (ignites spontaneously at 30 deg C).",
      "Red phosphorus is a stable, polymeric chain of P4 units without angular strain."
    ],
    "hinglishMentorNote": "White phosphorus me 60 deg ka high angular strain hota hai isliye ye super reactive hota hai. Isliye Option (A) bilkul sahi answer hai.",
    "shortcutTrick": "White P4 = 60 deg angle strain (highly reactive)."
  },
  {
    "id": "rp-neet06-q062",
    "track": "NEET",
    "subject": "Chemistry",
    "chapterId": "neet-set06-62",
    "chapterName": "d-Block - KMnO4 Alkaline n-factor",
    "ncertRef": "NCERT 2026-27 (d-Block - KMnO4 Alkaline n-factor)",
    "yearTag": "NEET 2022",
    "format": "MCQ",
    "difficulty": "Moderate",
    "prompt": "In neutral or faintly alkaline medium, potassium permanganate (KMnO4) oxidizes iodide (I^-) to iodate (IO3^-). In this reaction, MnO4^- is reduced to MnO2 with an n-factor of:",
    "options": [
      "3 (oxidation state changes from +7 to +4)",
      "5 (changes from +7 to +2)",
      "1 (changes from +7 to +6)",
      "2"
    ],
    "correctIndex": 0,
    "solutionSteps": [
      "In neutral/faintly alkaline solution: MnO4^- + 2 H2O + 3 e^- -> MnO2 + 4 OH^-.",
      "Oxidation state of Mn drops from +7 in MnO4^- to +4 in MnO2.",
      "Change in oxidation number = 7 - 4 = 3 (n-factor = 3).",
      "(In acidic medium, n-factor = 5; in strongly alkaline, n-factor = 1)."
    ],
    "hinglishMentorNote": "KMnO4 neutral/faint alkaline me MnO2 (+4) banta hai, iska n-factor 3 hota hai. Isliye Option (A) bilkul sahi answer hai.",
    "shortcutTrick": "KMnO4 n-factor: Acidic = 5, Neutral/faint base = 3, Strong base = 1."
  },
  {
    "id": "rp-neet06-q063",
    "track": "NEET",
    "subject": "Chemistry",
    "chapterId": "neet-set06-63",
    "chapterName": "d-Block - Transition Metals Catalytic Activity",
    "ncertRef": "NCERT 2026-27 (d-Block - Transition Metals Catalytic Activity)",
    "yearTag": "NEET 2020",
    "format": "MCQ",
    "difficulty": "Tough",
    "prompt": "Transition metals and their compounds (such as V2O5, Finely divided Fe, Ni) act as effective industrial catalysts due to their:",
    "options": [
      "Ability to adopt multiple oxidation states and provide large surface area for intermediate complex formation",
      "High melting points only",
      "Color of ions",
      "Diamagnetic character"
    ],
    "correctIndex": 0,
    "solutionSteps": [
      "Transition metals have vacant d-orbitals, variable oxidation states, and large surface areas.",
      "They can change oxidation states easily to participate in redox steps and form unstable coordination intermediates that lower the activation energy of the reaction."
    ],
    "hinglishMentorNote": "Transition metals variable oxidation states aur vacant d-orbitals ki wajah se great catalysts hote hain. Isliye Option (A) bilkul sahi answer hai.",
    "shortcutTrick": "Catalytic activity = Variable oxidation states & large surface area."
  },
  {
    "id": "rp-neet06-q064",
    "track": "NEET",
    "subject": "Chemistry",
    "chapterId": "neet-set06-64",
    "chapterName": "Coordination - Spectrochemical Series Ligand Field",
    "ncertRef": "NCERT 2026-27 (Coordination - Spectrochemical Series Ligand Field)",
    "yearTag": "NEET 2021",
    "format": "MCQ",
    "difficulty": "Easy",
    "prompt": "According to the spectrochemical series, which of the following is the STRONGEST field ligand producing the maximum crystal field splitting (Delta_o)?",
    "options": [
      "Carbon monoxide (CO)",
      "Cyanide ion (CN^-)",
      "Ammonia (NH3)",
      "Water (H2O)"
    ],
    "correctIndex": 0,
    "solutionSteps": [
      "Spectrochemical series arrangement based on crystal field splitting Delta_o:",
      "I^- < Br^- < S^2- < Cl^- < NO3^- < F^- < OH^- < ox^2- < H2O < NCS^- < edta^4- < NH3 < en < NO2^- < CN^- < CO.",
      "Carbon monoxide (CO) is a powerful pi-acceptor ligand producing the highest crystal field splitting energy."
    ],
    "hinglishMentorNote": "Spectrochemical series me CO (Carbon monoxide) sabse strong field ligand hota hai. Isliye Option (A) bilkul sahi answer hai.",
    "shortcutTrick": "Strongest ligand = CO (Carbon monoxide)."
  },
  {
    "id": "rp-neet06-q065",
    "track": "NEET",
    "subject": "Chemistry",
    "chapterId": "neet-set06-65",
    "chapterName": "Coordination - Fac and Mer Isomerism",
    "ncertRef": "NCERT 2026-27 (Coordination - Fac and Mer Isomerism)",
    "yearTag": "NEET 2023",
    "format": "MCQ",
    "difficulty": "Moderate",
    "prompt": "Facial (fac) and meridional (mer) isomerism is observed in octahedral coordination complexes of the type:",
    "options": [
      "[M A3 B3]",
      "[M A4 B2]",
      "[M A2 B4]",
      "[M A5 B]"
    ],
    "correctIndex": 0,
    "solutionSteps": [
      "In octahedral complexes of type [M A3 B3] (e.g. [Co(NH3)3(NO2)3]):",
      "Facial (fac) isomer: three donor atoms of identical ligands occupy adjacent positions at corners of an octahedral face.",
      "Meridional (mer) isomer: three identical donor atoms lie in a plane passing through the central metal ion (around the meridian)."
    ],
    "hinglishMentorNote": "[M A3 B3] type ke octahedral complexes fac aur mer geometrical isomers banate hain. Isliye Option (A) bilkul sahi answer hai.",
    "shortcutTrick": "[M A3 B3] = Fac and Mer isomers."
  },
  {
    "id": "rp-neet06-q066",
    "track": "NEET",
    "subject": "Chemistry",
    "chapterId": "neet-set06-66",
    "chapterName": "Organic Basics - Electromeric Effect",
    "ncertRef": "NCERT 2026-27 (Organic Basics - Electromeric Effect)",
    "yearTag": "NEET 2020",
    "format": "MCQ",
    "difficulty": "Tough",
    "prompt": "The electromeric effect (E-effect) in organic chemistry is a:",
    "options": [
      "Temporary effect involving complete transfer of a shared pair of pi-electrons operating ONLY in the presence of an attacking reagent",
      "Permanent polarization of sigma bonds",
      "Permanent delocalization of pi electrons",
      "No-bond resonance"
    ],
    "correctIndex": 0,
    "solutionSteps": [
      "Electromeric effect is a temporary electron displacement effect.",
      "It occurs only when an attacking reagent (electrophile or nucleophile) approaches a multiple bond (C=C, C=O), involving complete transfer of pi-electrons to one of the bonded atoms."
    ],
    "hinglishMentorNote": "Electromeric effect temporary hota hai jo sirf attacking reagent ke aane par kaam karta hai. Isliye Option (A) bilkul sahi answer hai.",
    "shortcutTrick": "Electromeric effect = Temporary effect with attacking reagent."
  },
  {
    "id": "rp-neet06-q067",
    "track": "NEET",
    "subject": "Chemistry",
    "chapterId": "neet-set06-67",
    "chapterName": "Organic Basics - Paper Chromatography Partition",
    "ncertRef": "NCERT 2026-27 (Organic Basics - Paper Chromatography Partition)",
    "yearTag": "NEET 2021",
    "format": "MCQ",
    "difficulty": "Easy",
    "prompt": "Paper chromatography is a chromatographic technique based primarily on the principle of:",
    "options": [
      "Partition chromatography (stationary phase is water trapped in paper fibers)",
      "Adsorption chromatography on silica",
      "Ion exchange",
      "Column crystallization"
    ],
    "correctIndex": 0,
    "solutionSteps": [
      "In paper chromatography, special chromatography paper contains water molecules trapped within cellulose fibers which act as the stationary liquid phase.",
      "Components of a mixture partition between mobile solvent phase and stationary water phase according to their partition coefficients."
    ],
    "hinglishMentorNote": "Paper chromatography Partition chromatography ka example hai. Isliye Option (A) bilkul sahi answer hai.",
    "shortcutTrick": "Paper chromatography = Partition chromatography."
  },
  {
    "id": "rp-neet06-q068",
    "track": "NEET",
    "subject": "Chemistry",
    "chapterId": "neet-set06-68",
    "chapterName": "Hydrocarbons - Ozonolysis Product Identification",
    "ncertRef": "NCERT 2026-27 (Hydrocarbons - Ozonolysis Product Identification)",
    "yearTag": "NEET 2023",
    "format": "MCQ",
    "difficulty": "Moderate",
    "prompt": "Ozonolysis of an alkene followed by reductive cleavage with Zn/H2O produces a mixture of ethanal and propanone in equimolar amounts. The IUPAC name of the original alkene is:",
    "options": [
      "2-Methylbut-2-ene",
      "2-Methylbut-1-ene",
      "Pent-2-ene",
      "3-Methylbut-1-ene"
    ],
    "correctIndex": 0,
    "solutionSteps": [
      "Ethanal is CH3-CH=O and propanone is O=C(CH3)2.",
      "Removing the carbonyl oxygens and reconnecting the two carbonyl carbons with a double bond gives: CH3-CH=C(CH3)2.",
      "Numbering from the right gives 2-methylbut-2-ene."
    ],
    "hinglishMentorNote": "Ozonolysis products ke carbonyl oxygens ko hata kar C=C double bond join karo: CH3-CH=O + O=C(CH3)2 -> 2-Methylbut-2-ene. Isliye Option (A) bilkul sahi answer hai.",
    "shortcutTrick": "Ethanal + Propanone => CH3-CH=C(CH3)2 (2-Methylbut-2-ene)."
  },
  {
    "id": "rp-neet06-q069",
    "track": "NEET",
    "subject": "Chemistry",
    "chapterId": "neet-set06-69",
    "chapterName": "Hydrocarbons - Alkyne Hydration Ethyne to Ethanal",
    "ncertRef": "NCERT 2026-27 (Hydrocarbons - Alkyne Hydration Ethyne to Ethanal)",
    "yearTag": "NEET 2020",
    "format": "MCQ",
    "difficulty": "Tough",
    "prompt": "Hydration of ethyne (acetylene, HC#CH) by passing it through warm dilute H2SO4 (40%) in the presence of 1% mercuric sulfate (HgSO4) at 333 K produces:",
    "options": [
      "Ethanal (Acetaldehyde)",
      "Ethanol",
      "Acetic acid",
      "Acetone"
    ],
    "correctIndex": 0,
    "solutionSteps": [
      "HC#CH + H2O -(HgSO4, H2SO4, 333 K)-> [H2C=CH-OH] (unstable vinyl alcohol).",
      "Tautomerization of enol to keto form shifts hydrogen to yield ethanal (CH3-CHO).",
      "(Higher alkynes like propyne yield ketones like acetone)."
    ],
    "hinglishMentorNote": "Acetylene ka hydration HgSO4/H2SO4 ke presence me Ethanal (Acetaldehyde) deta hai. Isliye Option (A) bilkul sahi answer hai.",
    "shortcutTrick": "HC#CH + H2O (Hg2+) = Ethanal (Acetaldehyde)."
  },
  {
    "id": "rp-neet06-q070",
    "track": "NEET",
    "subject": "Chemistry",
    "chapterId": "neet-set06-70",
    "chapterName": "Haloalkanes - Finkelstein Reaction Solvent",
    "ncertRef": "NCERT 2026-27 (Haloalkanes - Finkelstein Reaction Solvent)",
    "yearTag": "NEET 2021",
    "format": "MCQ",
    "difficulty": "Easy",
    "prompt": "In the Finkelstein reaction: R-Cl + NaI -(dry acetone)-> R-I + NaCl(s), dry acetone is used as the solvent because:",
    "options": [
      "NaCl and NaBr are insoluble in dry acetone and precipitate out, shifting the equilibrium forward",
      "NaI is insoluble in acetone",
      "Acetone acts as a catalyst",
      "Water prevents alkyl iodide formation"
    ],
    "correctIndex": 0,
    "solutionSteps": [
      "According to Le Chatelier principle, precipitation of NaCl or NaBr from dry acetone solution drives the halogen exchange equilibrium in the forward direction.",
      "NaI is covalent and highly soluble in dry acetone, whereas NaCl/NaBr are predominantly ionic and insoluble in acetone."
    ],
    "hinglishMentorNote": "Finkelstein reaction me dry acetone me NaCl/NaBr precipitate ho jate hain jisse forward reaction drive hoti hai. Isliye Option (A) bilkul sahi answer hai.",
    "shortcutTrick": "Finkelstein = NaI in dry acetone (NaCl precipitates)."
  },
  {
    "id": "rp-neet06-q071",
    "track": "NEET",
    "subject": "Chemistry",
    "chapterId": "neet-set06-71",
    "chapterName": "Haloalkanes - Swarts Reaction Metallic Fluorides",
    "ncertRef": "NCERT 2026-27 (Haloalkanes - Swarts Reaction Metallic Fluorides)",
    "yearTag": "NEET 2022",
    "format": "MCQ",
    "difficulty": "Moderate",
    "prompt": "Alkyl fluorides are best prepared by heating an alkyl chloride or bromide in the presence of metallic fluorides (such as AgF, Hg2F2, CoF3, SbF3). This reaction is known as:",
    "options": [
      "Swarts reaction",
      "Finkelstein reaction",
      "Wurtz reaction",
      "Sandmeyer reaction"
    ],
    "correctIndex": 0,
    "solutionSteps": [
      "Synthesis of alkyl fluorides by halogen exchange using heavy metallic fluorides (e.g. CH3Br + AgF -> CH3F + AgBr) is the Swarts reaction.",
      "Finkelstein reaction is for alkyl iodides."
    ],
    "hinglishMentorNote": "Alkyl fluorides banane ke liye AgF ya CoF3 ke sath heating Swarts reaction kehlata hai. Isliye Option (A) bilkul sahi answer hai.",
    "shortcutTrick": "Alkyl fluoride synthesis = Swarts reaction."
  },
  {
    "id": "rp-neet06-q072",
    "track": "NEET",
    "subject": "Chemistry",
    "chapterId": "neet-set06-72",
    "chapterName": "Alcohols - Hydroboration Oxidation Anti-Markovnikov",
    "ncertRef": "NCERT 2026-27 (Alcohols - Hydroboration Oxidation Anti-Markovnikov)",
    "yearTag": "NEET 2020",
    "format": "MCQ",
    "difficulty": "Tough",
    "prompt": "Hydroboration-oxidation of propene (CH3-CH=CH2) with diborane (B2H6) followed by treatment with alkaline hydrogen peroxide (H2O2 / OH^-) yields:",
    "options": [
      "Propan-1-ol (overall Anti-Markovnikov hydration of alkene)",
      "Propan-2-ol (Markovnikov product)",
      "Propane",
      "Propanoic acid"
    ],
    "correctIndex": 0,
    "solutionSteps": [
      "Hydroboration: 6 CH3-CH=CH2 + B2H6 -> 2 (CH3CH2CH2)3B (tripropylborane).",
      "Oxidation with alkaline H2O2 cleaves B-C bonds to give 3 molecules of propan-1-ol + boric acid.",
      "The overall net result is addition of water to the double bond contrary to Markovnikov rule (Anti-Markovnikov, non-rearranged 1 deg alcohol)."
    ],
    "hinglishMentorNote": "Hydroboration-oxidation propene ko Propan-1-ol me convert karta hai (Anti-Markovnikov hydration). Isliye Option (A) bilkul sahi answer hai.",
    "shortcutTrick": "Hydroboration-oxidation of propene = Propan-1-ol."
  },
  {
    "id": "rp-neet06-q073",
    "track": "NEET",
    "subject": "Chemistry",
    "chapterId": "neet-set06-73",
    "chapterName": "Alcohols - PCC Reagent Selective Oxidation",
    "ncertRef": "NCERT 2026-27 (Alcohols - PCC Reagent Selective Oxidation)",
    "yearTag": "NEET 2021",
    "format": "MCQ",
    "difficulty": "Easy",
    "prompt": "To selectively oxidize a primary alcohol to an aldehyde without further oxidation to carboxylic acid, the most suitable laboratory reagent is:",
    "options": [
      "Pyridinium Chlorochromate (PCC in CH2Cl2)",
      "Acidified KMnO4",
      "Acidified K2Cr2O7",
      "Concentrated HNO3"
    ],
    "correctIndex": 0,
    "solutionSteps": [
      "Pyridinium chlorochromate (PCC, Corey reagent) is a mild selective oxidizing agent prepared from CrO3, pyridine, and HCl.",
      "In anhydrous CH2Cl2, it cleanly oxidizes primary alcohols to aldehydes (R-CH2OH -> R-CHO) and secondary alcohols to ketones, stopping without over-oxidation to carboxylic acids."
    ],
    "hinglishMentorNote": "Primary alcohol ko aldehyde par rokne ke liye PCC (Pyridinium chlorochromate) best reagent hai. Isliye Option (A) bilkul sahi answer hai.",
    "shortcutTrick": "1 deg Alcohol -> Aldehyde = PCC."
  },
  {
    "id": "rp-neet06-q074",
    "track": "NEET",
    "subject": "Chemistry",
    "chapterId": "neet-set06-74",
    "chapterName": "Aldehydes - Stephen Reaction Nitrile Reduction",
    "ncertRef": "NCERT 2026-27 (Aldehydes - Stephen Reaction Nitrile Reduction)",
    "yearTag": "NEET 2023",
    "format": "MCQ",
    "difficulty": "Moderate",
    "prompt": "Reduction of alkyl or aryl nitriles (R-CN) with stannous chloride and concentrated HCl (SnCl2 + HCl) followed by steam hydrolysis yields aldehydes. This reaction is known as:",
    "options": [
      "Stephen reaction",
      "Etard reaction",
      "Gattermann reaction",
      "Mendius reduction"
    ],
    "correctIndex": 0,
    "solutionSteps": [
      "R-C#N + 2[H] -(SnCl2 + HCl)-> R-CH=NH.HCl (aldimine hydrochloride) -(H3O^+)-> R-CHO + NH4Cl.",
      "This conversion of nitriles to aldehydes is named Stephen reaction."
    ],
    "hinglishMentorNote": "Nitriles (R-CN) ko aldehyde me convert karne wali reaction SnCl2/HCl ke sath Stephen reaction kehlata hai. Isliye Option (A) bilkul sahi answer hai.",
    "shortcutTrick": "Nitrile -> Aldehyde (SnCl2 / HCl) = Stephen reaction."
  },
  {
    "id": "rp-neet06-q075",
    "track": "NEET",
    "subject": "Chemistry",
    "chapterId": "neet-set06-75",
    "chapterName": "Aldehydes - Etard Reaction Toluene to Benzaldehyde",
    "ncertRef": "NCERT 2026-27 (Aldehydes - Etard Reaction Toluene to Benzaldehyde)",
    "yearTag": "NEET 2020",
    "format": "MCQ",
    "difficulty": "Tough",
    "prompt": "In the Etard reaction, toluene is converted to benzaldehyde by oxidation with which reagent in carbon disulfide (CS2) solvent?",
    "options": [
      "Chromyl chloride (CrO2Cl2)",
      "Chromium trioxide (CrO3) in acetic anhydride",
      "Alkaline KMnO4",
      "Selenium dioxide (SeO2)"
    ],
    "correctIndex": 0,
    "solutionSteps": [
      "Toluene reacts with chromyl chloride (CrO2Cl2) in CS2 or CCl4 to form a brown chromium complex: C6H5CH(OCrOHCl2)2.",
      "Subsequent decomposition with water yields benzaldehyde (Etard reaction)."
    ],
    "hinglishMentorNote": "Etard reaction me Toluene ko Benzaldehyde me convert karne ke liye Chromyl chloride (CrO2Cl2) use hota hai. Isliye Option (A) bilkul sahi answer hai.",
    "shortcutTrick": "Toluene -> Benzaldehyde (CrO2Cl2) = Etard reaction."
  },
  {
    "id": "rp-neet06-q076",
    "track": "NEET",
    "subject": "Chemistry",
    "chapterId": "neet-set06-76",
    "chapterName": "Carboxylic Acids - Nitrobenzoic Acid Acidity",
    "ncertRef": "NCERT 2026-27 (Carboxylic Acids - Nitrobenzoic Acid Acidity)",
    "yearTag": "NEET 2021",
    "format": "MCQ",
    "difficulty": "Easy",
    "prompt": "Which of the following substituted benzoic acids is the STRONGEST acid due to the ortho effect and electron-withdrawing groups?",
    "options": [
      "2,4,6-Trinitrobenzoic acid (or o-nitrobenzoic acid)",
      "p-Nitrobenzoic acid",
      "m-Nitrobenzoic acid",
      "Benzoic acid"
    ],
    "correctIndex": 0,
    "solutionSteps": [
      "Ortho-substituted benzoic acids are stronger than benzoic acid regardless of whether the group is EDG or EWG (ortho effect).",
      "Multiple nitro groups (-NO2) exert strong -M (resonance) and -I (inductive) electron-withdrawing effects, dispersing the negative charge on carboxylate ion and vastly increasing acidity."
    ],
    "hinglishMentorNote": "o-Nitrobenzoic acid aur 2,4,6-trinitrobenzoic acid strong -I aur -M effect ki wajah se super acidic hote hain. Isliye Option (A) bilkul sahi answer hai.",
    "shortcutTrick": "Nitro groups = Strongest acid."
  },
  {
    "id": "rp-neet06-q077",
    "track": "NEET",
    "subject": "Chemistry",
    "chapterId": "neet-set06-77",
    "chapterName": "Amines - Carbylamine Chemical Formula",
    "ncertRef": "NCERT 2026-27 (Amines - Carbylamine Chemical Formula)",
    "yearTag": "NEET 2022",
    "format": "MCQ",
    "difficulty": "Moderate",
    "prompt": "In the carbylamine test, the extremely foul-smelling substance formed when ethylamine is heated with chloroform and alcoholic KOH is:",
    "options": [
      "Ethyl isocyanide (CH3CH2-NC)",
      "Ethyl cyanide (CH3CH2-CN)",
      "Ethyl isocyanate (CH3CH2-NCO)",
      "Ethylamine hydrochloride"
    ],
    "correctIndex": 0,
    "solutionSteps": [
      "Reaction: CH3CH2NH2 + CHCl3 + 3 KOH(alc) -> CH3CH2-NC (ethyl isocyanide / carbylamine) + 3 KCl + 3 H2O.",
      "Isocyanides (-NC) have an intolerable, extremely pungent odor."
    ],
    "hinglishMentorNote": "Carbylamine test me jo foul smelling gas banti hai wo Alkyl Isocyanide (-NC) hoti hai. Isliye Option (A) bilkul sahi answer hai.",
    "shortcutTrick": "Foul odor = Ethyl isocyanide (CH3CH2-NC)."
  },
  {
    "id": "rp-neet06-q078",
    "track": "NEET",
    "subject": "Chemistry",
    "chapterId": "neet-set06-78",
    "chapterName": "Amines - Hinsberg Primary Amine Alkali Soluble",
    "ncertRef": "NCERT 2026-27 (Amines - Hinsberg Primary Amine Alkali Soluble)",
    "yearTag": "NEET 2020",
    "format": "MCQ",
    "difficulty": "Tough",
    "prompt": "When a primary amine reacts with Hinsberg reagent (benzenesulfonyl chloride), it forms N-alkylbenzenesulfonamide. This product DISSOLVES in aqueous KOH because:",
    "options": [
      "The hydrogen atom attached to nitrogen in sulfonamide is strongly acidic due to the electron-withdrawing sulfonyl group",
      "It forms a covalent bond with potassium",
      "It is an organic ester",
      "The nitrogen has a negative charge"
    ],
    "correctIndex": 0,
    "solutionSteps": [
      "C6H5SO2Cl + R-NH2 -> C6H5SO2-NH-R + HCl.",
      "The presence of the strong electron-withdrawing sulfonyl group (-SO2-) makes the hydrogen atom attached to nitrogen acidic.",
      "Hence it readily donates this proton to base (KOH), forming a water-soluble potassium salt. (Secondary amines have no acidic H on N and do not dissolve)."
    ],
    "hinglishMentorNote": "Primary amine ka sulfonamide KOH me isliye ghulta hai kyunki Nitrogen par ek acidic H bacha hota hai. Isliye Option (A) bilkul sahi answer hai.",
    "shortcutTrick": "Primary amine sulfonamide = Soluble in KOH (acidic H on N)."
  },
  {
    "id": "rp-neet06-q079",
    "track": "NEET",
    "subject": "Chemistry",
    "chapterId": "neet-set06-79",
    "chapterName": "Amines - Aniline Azo Dye Yellow Coupling",
    "ncertRef": "NCERT 2026-27 (Amines - Aniline Azo Dye Yellow Coupling)",
    "yearTag": "NEET 2021",
    "format": "MCQ",
    "difficulty": "Easy",
    "prompt": "Benzenediazonium chloride reacts with aniline in a weakly acidic medium (pH 4–5) to produce a yellow azo dye known as:",
    "options": [
      "p-Aminoazobenzene",
      "p-Hydroxyazobenzene (orange dye)",
      "Aniline black",
      "Methyl orange"
    ],
    "correctIndex": 0,
    "solutionSteps": [
      "C6H5-N2^+ Cl^- + C6H5-NH2 -(pH 4-5)-> C6H5-N=N-C6H5-NH2 (p-aminoazobenzene, yellow dye) + HCl.",
      "(With phenol at pH 9-10, an orange dye p-hydroxyazobenzene is formed)."
    ],
    "hinglishMentorNote": "Aniline ke sath coupling par Yellow azo dye (p-aminoazobenzene) banta hai; Phenol ke sath Orange. Isliye Option (A) bilkul sahi answer hai.",
    "shortcutTrick": "Diazonium + Aniline = Yellow dye (p-aminoazobenzene)."
  },
  {
    "id": "rp-neet06-q080",
    "track": "NEET",
    "subject": "Chemistry",
    "chapterId": "neet-set06-80",
    "chapterName": "Biomolecules - Zwitterion Form Amino Acid",
    "ncertRef": "NCERT 2026-27 (Biomolecules - Zwitterion Form Amino Acid)",
    "yearTag": "NEET 2022",
    "format": "MCQ",
    "difficulty": "Moderate",
    "prompt": "In aqueous solution, an amino acid exists as an internal dipolar salt called a zwitterion because:",
    "options": [
      "The basic amino group (-NH2) accepts a proton while the acidic carboxyl group (-COOH) loses a proton to form H3N^+-CH(R)-COO^-",
      "Both amino and carboxyl groups become positively charged",
      "The molecule becomes uncharged non-polar",
      "It forms an ester bond internally"
    ],
    "correctIndex": 0,
    "solutionSteps": [
      "In neutral aqueous solution, the carboxylic acid group loses a proton (-COO^-) and the amino group accepts a proton (-NH3^+).",
      "This creates a dipolar ion with both positive and negative charges on the same molecule called a Zwitterion.",
      "Zwitterions have net zero charge at their isoelectric point and behave amphoterically."
    ],
    "hinglishMentorNote": "Amino acid me -COOH proton dekar -COO- banata hai aur -NH2 proton lekar -NH3+ banata hai (Zwitterion). Isliye Option (A) bilkul sahi answer hai.",
    "shortcutTrick": "Zwitterion = H3N^+-CH(R)-COO^- (dipolar salt)."
  },
  {
    "id": "rp-neet06-q081",
    "track": "NEET",
    "subject": "Chemistry",
    "chapterId": "neet-set06-81",
    "chapterName": "Biomolecules - Alpha Helix Hydrogen Bonding",
    "ncertRef": "NCERT 2026-27 (Biomolecules - Alpha Helix Hydrogen Bonding)",
    "yearTag": "NEET 2020",
    "format": "MCQ",
    "difficulty": "Tough",
    "prompt": "In the alpha-helix secondary structure of proteins, the polypeptide backbone is stabilized by hydrogen bonds between the:",
    "options": [
      "-NH group of one amino acid residue and the -C=O group of the 4th amino acid ahead in the turn",
      "R-groups of adjacent amino acids",
      "Peptide nitrogen and sulfur atoms",
      "Terminal carboxyl groups"
    ],
    "correctIndex": 0,
    "solutionSteps": [
      "The alpha-helix is a right-handed coiled conformation.",
      "It is stabilized by intramolecular hydrogen bonds formed between the -NH group of each amino acid residue and the -C=O group of the amino acid located four residues earlier in the chain (i and i+4 pairing)."
    ],
    "hinglishMentorNote": "Alpha-helix me har 4th amino acid ke -NH aur -C=O ke beech hydrogen bonding hoti hai. Isliye Option (A) bilkul sahi answer hai.",
    "shortcutTrick": "Alpha helix = H-bond between amino acid i and i+4."
  },
  {
    "id": "rp-neet06-q082",
    "track": "NEET",
    "subject": "Chemistry",
    "chapterId": "neet-set06-82",
    "chapterName": "Biomolecules - Vitamin D Deficiency",
    "ncertRef": "NCERT 2026-27 (Biomolecules - Vitamin D Deficiency)",
    "yearTag": "NEET 2021",
    "format": "MCQ",
    "difficulty": "Easy",
    "prompt": "Deficiency of Vitamin D (calciferol) causes defective bone mineralization leading to:",
    "options": [
      "Rickets in growing children and osteomalacia in adults",
      "Scurvy in children",
      "Pellagra in adults",
      "Beri-beri in infants"
    ],
    "correctIndex": 0,
    "solutionSteps": [
      "Vitamin D is essential for intestinal absorption of calcium and phosphorus.",
      "Its deficiency causes rickets in children (bowed legs, deformed chest) and osteomalacia in adults (soft, fragile bones)."
    ],
    "hinglishMentorNote": "Vitamin D ki kami se bachon me Rickets aur badon me Osteomalacia hota hai. Isliye Option (A) bilkul sahi answer hai.",
    "shortcutTrick": "Vitamin D = Rickets (children) & Osteomalacia (adults)."
  },
  {
    "id": "rp-neet06-q083",
    "track": "NEET",
    "subject": "Chemistry",
    "chapterId": "neet-set06-83",
    "chapterName": "Structure of Atom - de Broglie Wavelength of Accelerated Electron",
    "ncertRef": "NCERT 2026-27 (Structure of Atom - de Broglie Wavelength of Accelerated Electron)",
    "yearTag": "NEET 2022",
    "format": "MCQ",
    "difficulty": "Moderate",
    "prompt": "Calculate the de Broglie wavelength associated with an electron accelerated from rest through a potential difference of 100 V (take h = 6.626 x 10^-34 J s, m_e = 9.1 x 10^-31 kg):",
    "options": [
      "0.123 nm (1.23 Angstrom)",
      "1.23 nm",
      "0.0123 nm",
      "12.3 nm"
    ],
    "correctIndex": 0,
    "solutionSteps": [
      "de Broglie wavelength for an electron accelerated through potential difference V is given by: lambda = h / sqrt(2 m e V) = 1.227 / sqrt(V) nm.",
      "For V = 100 V: lambda = 1.227 / sqrt(100) = 1.227 / 10 = 0.1227 nm ~= 0.123 nm (or 1.23 Angstrom)."
    ],
    "hinglishMentorNote": "Electron ke liye direct formula: lambda = 1.227 / sqrt(V) nm. V = 100 V ke liye 1.227 / 10 = 0.123 nm. Isliye Option (A) bilkul sahi answer hai.",
    "shortcutTrick": "lambda = 1.227 / sqrt(100) = 0.123 nm."
  },
  {
    "id": "rp-neet06-q084",
    "track": "NEET",
    "subject": "Chemistry",
    "chapterId": "neet-set06-84",
    "chapterName": "Equilibrium - Ostwald Dilution Law",
    "ncertRef": "NCERT 2026-27 (Equilibrium - Ostwald Dilution Law)",
    "yearTag": "NEET 2020",
    "format": "MCQ",
    "difficulty": "Tough",
    "prompt": "According to Ostwald dilution law for a weak binary electrolyte (such as CH3COOH) with dissociation constant Ka and molar concentration C, the degree of dissociation alpha is:",
    "options": [
      "alpha = sqrt(Ka / C)",
      "alpha = Ka * C",
      "alpha = sqrt(C / Ka)",
      "alpha = Ka / C"
    ],
    "correctIndex": 0,
    "solutionSteps": [
      "Dissociation: HA <=> H^+ + A^-.",
      "Ka = (C alpha * C alpha) / (C (1 - alpha)) = C alpha^2 / (1 - alpha).",
      "For weak electrolytes, alpha << 1 => 1 - alpha ~= 1.",
      "Ka = C alpha^2 => alpha = sqrt(Ka / C)."
    ],
    "hinglishMentorNote": "Weak electrolyte ka degree of dissociation alpha = sqrt(Ka / C) hota hai. Isliye Option (A) bilkul sahi answer hai.",
    "shortcutTrick": "alpha = sqrt(Ka / C)."
  },
  {
    "id": "rp-neet06-q085",
    "track": "NEET",
    "subject": "Chemistry",
    "chapterId": "neet-set06-85",
    "chapterName": "Coordination - Ni(CN)4 Diamagnetic vs NiCl4 Paramagnetic",
    "ncertRef": "NCERT 2026-27 (Coordination - Ni(CN)4 Diamagnetic vs NiCl4 Paramagnetic)",
    "yearTag": "NEET 2021",
    "format": "MCQ",
    "difficulty": "Easy",
    "prompt": "[Ni(CN)4]^2- is square planar and DIAMAGNETIC, whereas [NiCl4]^2- is tetrahedral and PARAMAGNETIC. This difference is explained by:",
    "options": [
      "CN^- is a strong field ligand forcing pairing of 3d electrons (dsp2), while Cl^- is a weak field ligand leaving 2 unpaired electrons (sp3)",
      "Nickel has different oxidation states in the two complexes",
      "Cl^- forms coordinate covalent bonds while CN^- forms ionic bonds",
      "Water coordinates to [NiCl4]^2-"
    ],
    "correctIndex": 0,
    "solutionSteps": [
      "Both complexes have Ni^2+ (3d^8 configuration).",
      "In [Ni(CN)4]^2-, CN^- is a strong field ligand: Delta_o > P, so two unpaired 3d electrons pair up, leaving one empty 3d orbital for dsp2 hybridization (square planar, 0 unpaired e^-, diamagnetic).",
      "In [NiCl4]^2-, Cl^- is a weak field ligand: no pairing occurs, using 4s and 4p orbitals for sp3 hybridization (tetrahedral, 2 unpaired e^-, paramagnetic)."
    ],
    "hinglishMentorNote": "CN- strong ligand hai isliye electrons pair up hokar diamagnetic (dsp2) banata hai; Cl- weak ligand hai isliye paramagnetic (sp3) rehta hai. Isliye Option (A) bilkul sahi answer hai.",
    "shortcutTrick": "[Ni(CN)4]^2- = Square planar diamagnetic; [NiCl4]^2- = Tetrahedral paramagnetic."
  },
  {
    "id": "rp-neet06-q086",
    "track": "NEET",
    "subject": "Chemistry",
    "chapterId": "neet-set06-86",
    "chapterName": "Some Basic Concepts - Molarity Temperature Dependence",
    "ncertRef": "NCERT 2026-27 (Some Basic Concepts - Molarity Temperature Dependence)",
    "yearTag": "NEET 2020",
    "format": "MCQ",
    "difficulty": "Moderate",
    "prompt": "Which of the following concentration terms of a liquid solution DECREASES with an increase in temperature?",
    "options": [
      "Molarity (M)",
      "Molality (m)",
      "Mole fraction (x)",
      "Mass percentage (% w/w)"
    ],
    "correctIndex": 0,
    "solutionSteps": [
      "Molarity = Moles of solute / Volume of solution in liters.",
      "Since liquids expand upon heating, the volume of the solution increases with temperature.",
      "Because volume is in the denominator, molarity decreases as temperature increases.",
      "Molality, mole fraction, and mass percent depend on mass (independent of temperature)."
    ],
    "hinglishMentorNote": "Molarity volume par depend karti hai, isliye temperature badhane se Molarity kam ho jaati hai. Isliye Option (A) bilkul sahi answer hai.",
    "shortcutTrick": "Temperature rises => Volume increases => Molarity decreases."
  },
  {
    "id": "rp-neet06-q087",
    "track": "NEET",
    "subject": "Chemistry",
    "chapterId": "neet-set06-87",
    "chapterName": "Atomic Structure - Lyman Series Spectral Region",
    "ncertRef": "NCERT 2026-27 (Atomic Structure - Lyman Series Spectral Region)",
    "yearTag": "NEET 2021",
    "format": "MCQ",
    "difficulty": "Tough",
    "prompt": "The spectral lines of the Lyman series of the hydrogen emission spectrum lie in which region of the electromagnetic spectrum?",
    "options": [
      "Ultraviolet (UV) region",
      "Visible region",
      "Infrared region",
      "Far-infrared region"
    ],
    "correctIndex": 0,
    "solutionSteps": [
      "Lyman series involves electron transitions terminating at n1 = 1 (from n2 = 2, 3, 4...).",
      "These high-energy photons fall in the Ultraviolet (UV) region.",
      "Balmer series (n1 = 2) lies in the Visible region; Paschen, Brackett, and Pfund lie in Infrared."
    ],
    "hinglishMentorNote": "Lyman = UV region; Balmer = Visible region; Paschen, Brackett, Pfund = Infrared. Isliye Option (A) bilkul sahi answer hai.",
    "shortcutTrick": "Lyman = Ultraviolet (UV)."
  },
  {
    "id": "rp-neet06-q088",
    "track": "NEET",
    "subject": "Chemistry",
    "chapterId": "neet-set06-88",
    "chapterName": "Chemical Bonding - Dipole Moment of CO2 Zero",
    "ncertRef": "NCERT 2026-27 (Chemical Bonding - Dipole Moment of CO2 Zero)",
    "yearTag": "NEET 2022",
    "format": "MCQ",
    "difficulty": "Easy",
    "prompt": "Carbon dioxide (CO2) possesses two strongly polar C=O double bonds, yet its net molecular dipole moment is zero (mu = 0) because:",
    "options": [
      "It has a linear symmetrical geometry (O=C=O) where the two equal and opposite C=O bond dipoles cancel out",
      "Carbon and oxygen have the same electronegativity",
      "It has bent geometry",
      "Carbon has a lone pair of electrons"
    ],
    "correctIndex": 0,
    "solutionSteps": [
      "Carbon in CO2 is sp hybridized, giving a bond angle of 180 deg (linear geometry).",
      "The two C=O bond dipole vectors point in exactly opposite directions along the linear axis.",
      "Net dipole moment mu = mu1 - mu2 = 0 D."
    ],
    "hinglishMentorNote": "CO2 linear (180 deg) hota hai, isliye dono bond dipoles opposite direction me cancel ho jaate hain. Isliye Option (A) bilkul sahi answer hai.",
    "shortcutTrick": "CO2 linear = Dipole moment is ZERO."
  },
  {
    "id": "rp-neet06-q089",
    "track": "NEET",
    "subject": "Chemistry",
    "chapterId": "neet-set06-89",
    "chapterName": "Thermodynamics - Reversible Adiabatic Isentropic",
    "ncertRef": "NCERT 2026-27 (Thermodynamics - Reversible Adiabatic Isentropic)",
    "yearTag": "NEET 2020",
    "format": "MCQ",
    "difficulty": "Moderate",
    "prompt": "For an adiabatic reversible thermodynamic process, the change in entropy of the system (Delta S_sys) is:",
    "options": [
      "Zero (isentropic process)",
      "Positive",
      "Negative",
      "Infinite"
    ],
    "correctIndex": 0,
    "solutionSteps": [
      "By definition: dS = dQ_rev / T.",
      "In an adiabatic process, there is no heat exchange with the surroundings: dQ = 0.",
      "Hence Delta S = integral(0 / T) = 0.",
      "A reversible adiabatic process is an isentropic process (entropy remains constant)."
    ],
    "hinglishMentorNote": "Reversible adiabatic process me heat exchange zero hota hai, isliye Delta S = 0 (Isentropic). Isliye Option (A) bilkul sahi answer hai.",
    "shortcutTrick": "Reversible adiabatic = Isentropic (Delta S = 0)."
  },
  {
    "id": "rp-neet06-q090",
    "track": "NEET",
    "subject": "Chemistry",
    "chapterId": "neet-set06-90",
    "chapterName": "Equilibrium - Catalyst Effect on Equilibrium",
    "ncertRef": "NCERT 2026-27 (Equilibrium - Catalyst Effect on Equilibrium)",
    "yearTag": "NEET 2021",
    "format": "MCQ",
    "difficulty": "Tough",
    "prompt": "The addition of a positive catalyst to a reversible chemical reaction at equilibrium:",
    "options": [
      "Increases the rates of both forward and reverse reactions equally, reaching equilibrium faster without changing K_c",
      "Increases the yield of products",
      "Increases the equilibrium constant K_c",
      "Shifts the equilibrium towards products"
    ],
    "correctIndex": 0,
    "solutionSteps": [
      "A catalyst lowers the activation energy equally for both forward and reverse reactions.",
      "It increases the speeds of forward and backward reactions by the exact same factor.",
      "Therefore, a catalyst helps reach equilibrium faster, but does NOT alter equilibrium concentrations, yield, or equilibrium constant K_c."
    ],
    "hinglishMentorNote": "Catalyst sirf equilibrium jaldi achieve karwata hai; yield ya equilibrium constant Kc par koi fark nahi padta. Isliye Option (A) bilkul sahi answer hai.",
    "shortcutTrick": "Catalyst does NOT change Kc or yield."
  },
  {
    "id": "rp-neet06-q091",
    "track": "NEET",
    "subject": "Chemistry",
    "chapterId": "neet-set06-91",
    "chapterName": "p-Block - Liquid Oxygen Color and Magnetism",
    "ncertRef": "NCERT 2026-27 (p-Block - Liquid Oxygen Color and Magnetism)",
    "yearTag": "NEET 2022",
    "format": "MCQ",
    "difficulty": "Easy",
    "prompt": "Liquid oxygen (O2) is pale blue in color and attracted towards the poles of a strong magnet because:",
    "options": [
      "It contains two unpaired electrons in pi*2p antibonding molecular orbitals (paramagnetic)",
      "It is diamagnetic with all electrons paired",
      "It forms ozone in liquid state",
      "It has high dipole moment"
    ],
    "correctIndex": 0,
    "solutionSteps": [
      "According to Molecular Orbital Theory, O2 (16 electrons) has the electronic configuration: ... (pi*2px^1 = pi*2py^1).",
      "It has two unpaired electrons in degenerate antibonding molecular orbitals, making it paramagnetic and attracted by a magnetic field."
    ],
    "hinglishMentorNote": "Liquid oxygen pale blue hota hai aur do unpaired electrons ki wajah se Paramagnetic hota hai. Isliye Option (A) bilkul sahi answer hai.",
    "shortcutTrick": "Liquid O2 = Pale blue & Paramagnetic."
  },
  {
    "id": "rp-neet06-q092",
    "track": "NEET",
    "subject": "Chemistry",
    "chapterId": "neet-set06-92",
    "chapterName": "d-Block - Brass and Bronze Composition",
    "ncertRef": "NCERT 2026-27 (d-Block - Brass and Bronze Composition)",
    "yearTag": "NEET 2020",
    "format": "MCQ",
    "difficulty": "Moderate",
    "prompt": "Brass and Bronze are two widely used non-ferrous alloys. Their primary chemical compositions are respectively:",
    "options": [
      "Brass: Copper and Zinc (Cu + Zn); Bronze: Copper and Tin (Cu + Sn)",
      "Brass: Cu + Sn; Bronze: Cu + Zn",
      "Brass: Cu + Ni; Bronze: Cu + Al",
      "Brass: Fe + Cr; Bronze: Fe + Ni"
    ],
    "correctIndex": 0,
    "solutionSteps": [
      "Brass is an alloy of Copper (~60-80%) and Zinc (~20-40%).",
      "Bronze is an alloy of Copper (~88-90%) and Tin (~10-12%)."
    ],
    "hinglishMentorNote": "Brass = Copper + Zinc; Bronze = Copper + Tin. Isliye Option (A) bilkul sahi answer hai.",
    "shortcutTrick": "Brass = Cu + Zn; Bronze = Cu + Sn."
  },
  {
    "id": "rp-neet06-q093",
    "track": "NEET",
    "subject": "Chemistry",
    "chapterId": "neet-set06-93",
    "chapterName": "Coordination - Ligand Names Aqua and Ammine",
    "ncertRef": "NCERT 2026-27 (Coordination - Ligand Names Aqua and Ammine)",
    "yearTag": "NEET 2021",
    "format": "MCQ",
    "difficulty": "Tough",
    "prompt": "In IUPAC nomenclature of coordination compounds, the neutral ligands H2O and NH3 are named respectively as:",
    "options": [
      "Aqua and Ammine (with double m)",
      "Water and Amine",
      "Aquo and Amino",
      "Hydrate and Ammonia"
    ],
    "correctIndex": 0,
    "solutionSteps": [
      "In standard IUPAC rules for coordination compounds:",
      "H2O is designated as \"aqua\".",
      "NH3 is designated as \"ammine\" (spelled with double \"m\" to distinguish it from organic amine -NH2)."
    ],
    "hinglishMentorNote": "H2O ko \"aqua\" aur NH3 ko \"ammine\" (double m) likhte hain. Isliye Option (A) bilkul sahi answer hai.",
    "shortcutTrick": "H2O = aqua; NH3 = ammine."
  },
  {
    "id": "rp-neet06-q094",
    "track": "NEET",
    "subject": "Chemistry",
    "chapterId": "neet-set06-94",
    "chapterName": "Organic Basics - Hyperconjugation No-bond Resonance",
    "ncertRef": "NCERT 2026-27 (Organic Basics - Hyperconjugation No-bond Resonance)",
    "yearTag": "NEET 2022",
    "format": "MCQ",
    "difficulty": "Easy",
    "prompt": "Hyperconjugation (Baker-Nathan effect or no-bond resonance) involves the delocalization of:",
    "options": [
      "Sigma electrons of C-H bond of an alkyl group into an adjacent empty p-orbital or pi-system",
      "Pi electrons into sigma bonds",
      "Lone pair electrons into d-orbitals",
      "Non-bonding electrons only"
    ],
    "correctIndex": 0,
    "solutionSteps": [
      "Hyperconjugation is a permanent electron delocalization involving overlap of sigma (C-H or C-C) bonds of an alkyl group with an adjacent empty or partially filled p-orbital or pi-orbital.",
      "Because there is no bond between carbon and hydrogen in contributing structures, it is termed \"no-bond resonance\"."
    ],
    "hinglishMentorNote": "Hyperconjugation me alpha C-H ke sigma electrons adjacent empty p-orbital me delocalize hote hain. Isliye Option (A) bilkul sahi answer hai.",
    "shortcutTrick": "Hyperconjugation = Sigma C-H electron delocalization."
  },
  {
    "id": "rp-neet06-q095",
    "track": "NEET",
    "subject": "Chemistry",
    "chapterId": "neet-set06-95",
    "chapterName": "Hydrocarbons - Electrophilic Chlorination of Benzene",
    "ncertRef": "NCERT 2026-27 (Hydrocarbons - Electrophilic Chlorination of Benzene)",
    "yearTag": "NEET 2020",
    "format": "MCQ",
    "difficulty": "Moderate",
    "prompt": "Reaction of benzene with chlorine in the presence of anhydrous FeCl3 in the dark produces chlorobenzene via:",
    "options": [
      "Electrophilic aromatic substitution where Cl^+ (chloronium ion) attacks the ring",
      "Free radical substitution",
      "Nucleophilic aromatic substitution",
      "Addition reaction"
    ],
    "correctIndex": 0,
    "solutionSteps": [
      "FeCl3 + Cl2 -> [FeCl4]^- + Cl^+ (generation of chloronium electrophile).",
      "Cl^+ attacks the pi-electron cloud of benzene forming a resonance-stabilized arenium ion (sigma complex).",
      "Deprotonation by [FeCl4]^- restores aromaticity, yielding chlorobenzene (electrophilic substitution)."
    ],
    "hinglishMentorNote": "Benzene ka chlorination anhydrous FeCl3 ke sath Electrophilic aromatic substitution hota hai (Cl+ electrophile). Isliye Option (A) bilkul sahi answer hai.",
    "shortcutTrick": "Benzene + Cl2 / FeCl3 = Electrophilic aromatic substitution."
  },
  {
    "id": "rp-neet06-q096",
    "track": "NEET",
    "subject": "Chemistry",
    "chapterId": "neet-set06-96",
    "chapterName": "Haloalkanes - Allylic Halide Definition",
    "ncertRef": "NCERT 2026-27 (Haloalkanes - Allylic Halide Definition)",
    "yearTag": "NEET 2021",
    "format": "MCQ",
    "difficulty": "Tough",
    "prompt": "Which of the following compounds is an ALLYLIC halide?",
    "options": [
      "3-Chlorocyclohex-1-ene (or 3-bromoprop-1-ene)",
      "Chlorobenzene",
      "1-Chloroethene (Vinyl chloride)",
      "2-Chloropropane"
    ],
    "correctIndex": 0,
    "solutionSteps": [
      "In allylic halides, the halogen atom is bonded to an sp3-hybridized carbon atom adjacent to a carbon-carbon double bond (C=C-C-X).",
      "In 3-bromoprop-1-ene (H2C=CH-CH2Br), Br is attached to the allylic sp3 carbon.",
      "(Vinyl chloride has halogen directly on sp2 carbon)."
    ],
    "hinglishMentorNote": "C=C double bond ke bagal wale sp3 carbon par halogen ho toh use Allylic halide kehte hain. Isliye Option (A) bilkul sahi answer hai.",
    "shortcutTrick": "Allylic = Halogen on sp3 carbon next to C=C."
  },
  {
    "id": "rp-neet06-q097",
    "track": "NEET",
    "subject": "Chemistry",
    "chapterId": "neet-set06-97",
    "chapterName": "Alcohols - Copper Dehydrogenation Secondary Alcohol",
    "ncertRef": "NCERT 2026-27 (Alcohols - Copper Dehydrogenation Secondary Alcohol)",
    "yearTag": "NEET 2022",
    "format": "MCQ",
    "difficulty": "Easy",
    "prompt": "When vapors of a secondary alcohol (e.g. propan-2-ol) are passed over heated copper catalyst at 573 K (300 deg C), the product formed is a:",
    "options": [
      "Ketone (e.g. Acetone / propan-2-one)",
      "Aldehyde",
      "Alkene (via dehydration)",
      "Carboxylic acid"
    ],
    "correctIndex": 0,
    "solutionSteps": [
      "Passing alcohol vapors over heated Cu at 573 K causes catalytic dehydrogenation (loss of H2).",
      "Primary alcohol -> Aldehyde.",
      "Secondary alcohol -> Ketone (CH3-CH(OH)-CH3 -> CH3-CO-CH3 + H2).",
      "Tertiary alcohol undergoes dehydration to form an alkene."
    ],
    "hinglishMentorNote": "2 deg Alcohol heated copper (573 K) par Ketone banata hai; 1 deg aldehyde aur 3 deg alkene banata hai. Isliye Option (A) bilkul sahi answer hai.",
    "shortcutTrick": "2 deg alcohol + Cu / 573 K = Ketone."
  },
  {
    "id": "rp-neet06-q098",
    "track": "NEET",
    "subject": "Chemistry",
    "chapterId": "neet-set06-98",
    "chapterName": "Aldehydes - Etard Reaction Toluene Oxidation",
    "ncertRef": "NCERT 2026-27 (Aldehydes - Etard Reaction Toluene Oxidation)",
    "yearTag": "NEET 2021",
    "format": "MCQ",
    "difficulty": "Moderate",
    "prompt": "Chromyl chloride (CrO2Cl2) in CS2 oxidizes toluene to a brown chromium complex, which on subsequent acidic hydrolysis yields benzaldehyde. This named reaction is known as:",
    "options": [
      "Etard reaction",
      "Gatterman-Koch reaction",
      "Stephen reaction",
      "Rosenmund reduction"
    ],
    "correctIndex": 0,
    "solutionSteps": [
      "Oxidation of toluene (methylbenzene) using chromyl chloride (CrO2Cl2) in carbon disulfide (CS2) solvent forms an insoluble brown chromium complex [C6H5CH(OCrCl2OH)2].",
      "Hydrolysis of this complex with aqueous acid yields benzaldehyde (C6H5CHO).",
      "This reaction is specifically known as the Etard reaction."
    ],
    "hinglishMentorNote": "Toluene + CrO2Cl2 in CS2 followed by H3O+ gives Benzaldehyde = Etard reaction. Isliye Option (A) bilkul sahi answer hai.",
    "shortcutTrick": "Toluene to Benzaldehyde with CrO2Cl2 = Etard reaction."
  },
  {
    "id": "rp-neet06-q099",
    "track": "NEET",
    "subject": "Chemistry",
    "chapterId": "neet-set06-99",
    "chapterName": "Amines - Boiling Point Primary vs Tertiary",
    "ncertRef": "NCERT 2026-27 (Amines - Boiling Point Primary vs Tertiary)",
    "yearTag": "NEET 2021",
    "format": "MCQ",
    "difficulty": "Tough",
    "prompt": "Among isomeric amines having the molecular formula C4H11N, the correct decreasing order of boiling points is:",
    "options": [
      "Primary (1 deg) > Secondary (2 deg) > Tertiary (3 deg) amine",
      "Tertiary > Secondary > Primary",
      "Secondary > Primary > Tertiary",
      "Primary = Secondary = Tertiary"
    ],
    "correctIndex": 0,
    "solutionSteps": [
      "Primary amines have two hydrogen atoms bonded to nitrogen, forming extensive intermolecular hydrogen bonds.",
      "Secondary amines have only one H on nitrogen, forming weaker H-bonding.",
      "Tertiary amines have no hydrogen on nitrogen and cannot form intermolecular hydrogen bonds with each other.",
      "Hence boiling point order: 1 deg > 2 deg > 3 deg amine."
    ],
    "hinglishMentorNote": "Primary amines me 2 hydrogen hote hain isliye intermolecular H-bonding strongest hoti hai: 1 deg > 2 deg > 3 deg. Isliye Option (A) bilkul sahi answer hai.",
    "shortcutTrick": "Boiling point of amines: 1 deg > 2 deg > 3 deg."
  },
  {
    "id": "rp-neet06-q100",
    "track": "NEET",
    "subject": "Chemistry",
    "chapterId": "neet-set06-100",
    "chapterName": "Biomolecules - RNA Ribose vs DNA Deoxyribose",
    "ncertRef": "NCERT 2026-27 (Biomolecules - RNA Ribose vs DNA Deoxyribose)",
    "yearTag": "NEET 2022",
    "format": "MCQ",
    "difficulty": "Easy",
    "prompt": "The structural difference between the pentose sugar in RNA (beta-D-ribose) and that in DNA (beta-D-2-deoxyribose) is that:",
    "options": [
      "2-Deoxyribose lacks an oxygen atom at the C-2 position (has -H instead of -OH)",
      "Ribose lacks an oxygen at C-3",
      "2-Deoxyribose is a hexose sugar",
      "Ribose has six carbon atoms"
    ],
    "correctIndex": 0,
    "solutionSteps": [
      "Both are 5-carbon aldopentose sugars in furanose ring form.",
      "At position C-2, beta-D-ribose has a hydroxyl group (-OH), whereas beta-D-2-deoxyribose has only hydrogen (-H), lacking the oxygen atom at C-2."
    ],
    "hinglishMentorNote": "DNA ke deoxyribose me C-2 position par oxygen missing hota hai (-H hota hai, -OH nahi). Isliye Option (A) bilkul sahi answer hai.",
    "shortcutTrick": "DNA deoxyribose = Lacks -OH at C-2."
  },
  {
    "id": "rp-neet06-q101",
    "track": "NEET",
    "subject": "Biology",
    "chapterId": "neet-set06-101",
    "chapterName": "Living World - Famous Botanical Gardens",
    "ncertRef": "NCERT 2026-27 (Living World - Famous Botanical Gardens)",
    "yearTag": "NEET 2020",
    "format": "MCQ",
    "difficulty": "Moderate",
    "prompt": "The famous Royal Botanical Garden and National Botanical Research Institute (NBRI) are situated respectively in:",
    "options": [
      "Kew (England) and Lucknow (India)",
      "Howrah (Kolkata) and Kew",
      "Paris and New Delhi",
      "Kew and Dehradun"
    ],
    "correctIndex": 0,
    "solutionSteps": [
      "The largest and most famous botanical garden in the world is the Royal Botanic Gardens at Kew (England).",
      "The Indian Botanical Garden is located at Howrah (Kolkata), and the National Botanical Research Institute (NBRI) is in Lucknow, India."
    ],
    "hinglishMentorNote": "Royal Botanic Garden Kew (England) me hai aur NBRI Lucknow me hai. Isliye Option (A) bilkul sahi answer hai.",
    "shortcutTrick": "Kew = England; NBRI = Lucknow."
  },
  {
    "id": "rp-neet06-q102",
    "track": "NEET",
    "subject": "Biology",
    "chapterId": "neet-set06-102",
    "chapterName": "Biological Classification - Methanogens Ruminants",
    "ncertRef": "NCERT 2026-27 (Biological Classification - Methanogens Ruminants)",
    "yearTag": "NEET 2021",
    "format": "MCQ",
    "difficulty": "Tough",
    "prompt": "Methanogens (methane-producing archaebacteria) are present in large numbers in the:",
    "options": [
      "Rumen (gut) of ruminant animals like cows and buffaloes",
      "Hot sulfur springs only",
      "Saline marshland only",
      "Dead sea only"
    ],
    "correctIndex": 0,
    "solutionSteps": [
      "NCERT Biological Classification: Methanogens are strictly anaerobic archaebacteria.",
      "They inhabit the rumen (gut) of ruminant animals such as cows and buffaloes, fermenting cellulose to produce methane (biogas)."
    ],
    "hinglishMentorNote": "Methanogens gaay-bhains jaise ruminants ke gut (rumen) me rehkar methane gas banate hain. Isliye Option (A) bilkul sahi hai.",
    "shortcutTrick": "Methanogens = Ruminant gut (Rumen -> Biogas / Gobar gas)."
  },
  {
    "id": "rp-neet06-q103",
    "track": "NEET",
    "subject": "Biology",
    "chapterId": "neet-set06-103",
    "chapterName": "Plant Kingdom - Sphagnum Peat Moss Transshipment",
    "ncertRef": "NCERT 2026-27 (Plant Kingdom - Sphagnum Peat Moss Transshipment)",
    "yearTag": "NEET 2022",
    "format": "MCQ",
    "difficulty": "Easy",
    "prompt": "Sphagnum, a bryophyte commonly known as \"peat moss\", is widely used as a packing material for the trans-shipment of living plants and flowers because of its:",
    "options": [
      "Exceptional water-holding capacity",
      "Insecticidal properties",
      "Ability to fix nitrogen",
      "High lipid content"
    ],
    "correctIndex": 0,
    "solutionSteps": [
      "Sphagnum possesses specialized large, dead hyaline cells with spiral wall thickenings that can absorb and retain water up to 20-25 times its dry weight.",
      "This high water retention prevents living plant tissues from drying out during transportation."
    ],
    "hinglishMentorNote": "Sphagnum (peat moss) apne high water-holding capacity ki wajah se living plants ke transport me pack kiya jata hai. Isliye Option (A) bilkul sahi answer hai.",
    "shortcutTrick": "Sphagnum = High water-holding capacity (peat moss)."
  },
  {
    "id": "rp-neet06-q104",
    "track": "NEET",
    "subject": "Biology",
    "chapterId": "neet-set06-104",
    "chapterName": "Morphology - Epigynous Flowers Inferior Ovary",
    "ncertRef": "NCERT 2026-27 (Morphology - Epigynous Flowers Inferior Ovary)",
    "yearTag": "NEET 2020",
    "format": "MCQ",
    "difficulty": "Moderate",
    "prompt": "In epigynous flowers, the margin of the thalamus grows upward enclosing the ovary completely and getting fused with it, while other floral parts arise above the ovary. Such inferior ovary is found in:",
    "options": [
      "Guava, cucumber and ray florets of sunflower",
      "Mustard, china rose and brinjal",
      "Plum, rose and peach",
      "Pea and gram"
    ],
    "correctIndex": 0,
    "solutionSteps": [
      "In epigynous flowers, the ovary is inferior (e.g. guava, cucumber, and ray florets of sunflower).",
      "Hypogynous flowers have superior ovary (mustard, brinjal). Perigynous flowers have half-inferior ovary (plum, rose, peach)."
    ],
    "hinglishMentorNote": "Epigynous flower (inferior ovary) Guava, Cucumber aur Sunflower ke ray florets me hota hai. Isliye Option (A) bilkul sahi answer hai.",
    "shortcutTrick": "Epigynous = Guava, Cucumber, Sunflower ray florets."
  },
  {
    "id": "rp-neet06-q105",
    "track": "NEET",
    "subject": "Biology",
    "chapterId": "neet-set06-105",
    "chapterName": "Morphology - Solanaceae Floral Formula",
    "ncertRef": "NCERT 2026-27 (Morphology - Solanaceae Floral Formula)",
    "yearTag": "NEET 2021",
    "format": "MCQ",
    "difficulty": "Tough",
    "prompt": "The correct floral formula of family Solanaceae (Potato family, e.g. Petunia, Nicotiana, Withania) is:",
    "options": [
      "+ K(5) C(5) A5 G_(2)",
      "% K(5) C1+2+(2) A(9)+1 G_1",
      "+ P(3+3) A3+3 G_(3)",
      "+ K2+2 C4 A2+4 G_(2)"
    ],
    "correctIndex": 0,
    "solutionSteps": [
      "Solanaceae flowers are actinomorphic (+), bisexual.",
      "Calyx: 5 sepals, gamosepalous, persistent K(5).",
      "Corolla: 5 petals, gamopetalous C(5).",
      "Androecium: 5 stamens, epipetalous A5.",
      "Gynoecium: bicarpellary, syncarpous, superior ovary with obliquely placed placenta and swollen axile placenta G_(2)."
    ],
    "hinglishMentorNote": "Solanaceae ka trademark: actinomorphic, persistent K(5), epipetalous A5 aur bicarpellary G_(2) with swollen placenta. Isliye Option (A) bilkul sahi answer hai.",
    "shortcutTrick": "Solanaceae = + K(5) C(5) A5 G_(2)."
  },
  {
    "id": "rp-neet06-q106",
    "track": "NEET",
    "subject": "Biology",
    "chapterId": "neet-set06-106",
    "chapterName": "Anatomy - Collenchyma Support Young Organs",
    "ncertRef": "NCERT 2026-27 (Anatomy - Collenchyma Support Young Organs)",
    "yearTag": "NEET 2022",
    "format": "MCQ",
    "difficulty": "Easy",
    "prompt": "Collenchyma tissue consists of living cells with localized wall thickenings of cellulose, hemicellulose, and pectin at corners. It provides mechanical support to:",
    "options": [
      "Growing organs of young dicot stems and petioles of leaves",
      "Mature woody trunks",
      "Monocot root tips",
      "Cork layers"
    ],
    "correctIndex": 0,
    "solutionSteps": [
      "Collenchyma occurs in layers below the epidermis in dicot stems and leaf petioles.",
      "The cells have thickened corners (pectin deposition) without intercellular spaces, providing tensile strength and mechanical flexibility to growing young plant organs."
    ],
    "hinglishMentorNote": "Collenchyma living mechanical tissue hai jo young dicot stems aur leaf petioles ko support deta hai. Isliye Option (A) bilkul sahi answer hai.",
    "shortcutTrick": "Collenchyma = Living mechanical support to young dicot parts."
  },
  {
    "id": "rp-neet06-q107",
    "track": "NEET",
    "subject": "Biology",
    "chapterId": "neet-set06-107",
    "chapterName": "Anatomy - Spring Wood vs Autumn Wood Annual Rings",
    "ncertRef": "NCERT 2026-27 (Anatomy - Spring Wood vs Autumn Wood Annual Rings)",
    "yearTag": "NEET 2020",
    "format": "MCQ",
    "difficulty": "Moderate",
    "prompt": "In temperate woody trees, annual rings visible in a cross-section of old trunk are composed of alternate concentric rings of:",
    "options": [
      "Spring wood (early wood, lighter with wide vessels) and Autumn wood (late wood, darker with narrow vessels)",
      "Heartwood and sapwood only",
      "Cork and cork cambium",
      "Primary and secondary xylem"
    ],
    "correctIndex": 0,
    "solutionSteps": [
      "In spring, cambium is active and produces early (spring) wood with numerous large xylary vessels of lighter color and lower density.",
      "In winter/autumn, cambium produces late (autumn) wood with narrow, thick-walled vessels of darker color and higher density.",
      "Together, one spring wood ring + one autumn wood ring form one annual ring used in dendrochronology."
    ],
    "hinglishMentorNote": "Annual ring ek saal me banta hai: Spring wood (light, wide vessels) + Autumn wood (dark, narrow vessels). Isliye Option (A) bilkul sahi answer hai.",
    "shortcutTrick": "Annual ring = Spring wood + Autumn wood."
  },
  {
    "id": "rp-neet06-q108",
    "track": "NEET",
    "subject": "Biology",
    "chapterId": "neet-set06-108",
    "chapterName": "Cell Biology - Peroxisomes Catalase Glycolate",
    "ncertRef": "NCERT 2026-27 (Cell Biology - Peroxisomes Catalase Glycolate)",
    "yearTag": "NEET 2021",
    "format": "MCQ",
    "difficulty": "Tough",
    "prompt": "Microbodies called peroxisomes in green plant cells contain enzymes like glycolate oxidase and catalase that are involved in:",
    "options": [
      "Photorespiration (C2 cycle) and hydrogen peroxide breakdown",
      "Protein synthesis exclusively",
      "Lipid storage in seeds",
      "Cell division spindle formation"
    ],
    "correctIndex": 0,
    "solutionSteps": [
      "Peroxisomes contain catalase which decomposes toxic H2O2 into water and oxygen.",
      "In photosynthetic leaves, peroxisomes participate in the photorespiratory glycolate pathway converting glycolate into glyoxylate and glycine."
    ],
    "hinglishMentorNote": "Peroxisomes photorespiration me participate karte hain aur toxic H2O2 ko catalase se todte hain. Isliye Option (A) bilkul sahi answer hai.",
    "shortcutTrick": "Peroxisome = Photorespiration + Catalase."
  },
  {
    "id": "rp-neet06-q109",
    "track": "NEET",
    "subject": "Biology",
    "chapterId": "neet-set06-109",
    "chapterName": "Cell Biology - Nucleolus Site of rRNA Synthesis",
    "ncertRef": "NCERT 2026-27 (Cell Biology - Nucleolus Site of rRNA Synthesis)",
    "yearTag": "NEET 2023",
    "format": "MCQ",
    "difficulty": "Easy",
    "prompt": "The nucleolus is a dense non-membrane bound colloidal structure present in the nucleus. It is the active site for the synthesis of:",
    "options": [
      "Ribosomal RNA (rRNA)",
      "Messenger RNA (mRNA)",
      "Transfer RNA (tRNA)",
      "Lipids"
    ],
    "correctIndex": 0,
    "solutionSteps": [
      "The nucleolus is organized around nucleolar organizer regions (NOR) of specific chromosomes.",
      "It is the cellular factory actively engaged in transcribing and processing pre-rRNA and assembling ribosomal subunits."
    ],
    "hinglishMentorNote": "Nucleolus ribosomal RNA (rRNA) synthesis ka active site hota hai. Isliye Option (A) bilkul sahi answer hai.",
    "shortcutTrick": "Nucleolus = Site of rRNA synthesis."
  },
  {
    "id": "rp-neet06-q110",
    "track": "NEET",
    "subject": "Biology",
    "chapterId": "neet-set06-110",
    "chapterName": "Cell Cycle - G2 Phase Tubulin Synthesis",
    "ncertRef": "NCERT 2026-27 (Cell Cycle - G2 Phase Tubulin Synthesis)",
    "yearTag": "NEET 2020",
    "format": "MCQ",
    "difficulty": "Moderate",
    "prompt": "During the G2 (Gap 2) phase of the eukaryotic cell cycle, the cell prepares for mitosis by synthesizing:",
    "options": [
      "Proteins (such as tubulin for spindle fibers) while cell growth continues",
      "DNA copies in the nucleus",
      "Histone proteins only",
      "Nuclear envelope fragments"
    ],
    "correctIndex": 0,
    "solutionSteps": [
      "In G2 phase, DNA replication has already completed (in S phase).",
      "The cell continues to grow and synthesizes specific proteins (including tubulin required for mitotic spindle formation) and replicates mitochondria and chloroplasts."
    ],
    "hinglishMentorNote": "G2 phase me spindle formation ke liye Tubulin protein synthesize hota hai. Isliye Option (A) bilkul sahi answer hai.",
    "shortcutTrick": "G2 phase = Tubulin protein synthesis."
  },
  {
    "id": "rp-neet06-q111",
    "track": "NEET",
    "subject": "Biology",
    "chapterId": "neet-set06-111",
    "chapterName": "Cell Cycle - Telophase Reappearance of Organelles",
    "ncertRef": "NCERT 2026-27 (Cell Cycle - Telophase Reappearance of Organelles)",
    "yearTag": "NEET 2021",
    "format": "MCQ",
    "difficulty": "Tough",
    "prompt": "The stage of mitosis where chromosomes decondense into an indistinct chromatin mass and the nuclear envelope, nucleolus, Golgi complex, and ER reappear is:",
    "options": [
      "Telophase",
      "Anaphase",
      "Metaphase",
      "Prophase"
    ],
    "correctIndex": 0,
    "solutionSteps": [
      "Telophase is the reverse of prophase.",
      "Chromosomes reach opposite spindle poles, lose their individuality by decondensing, and nuclear envelope reassembles around each chromosome group.",
      "Nucleolus, Golgi complex, and endoplasmic reticulum reform."
    ],
    "hinglishMentorNote": "Telophase prophase ka ulta hota hai: nuclear envelope aur organelles wapas aa jaate hain. Isliye Option (A) bilkul sahi answer hai.",
    "shortcutTrick": "Organelles reform = Telophase."
  },
  {
    "id": "rp-neet06-q112",
    "track": "NEET",
    "subject": "Biology",
    "chapterId": "neet-set06-112",
    "chapterName": "Photosynthesis - Chemiosmosis Proton Gradient Lumen",
    "ncertRef": "NCERT 2026-27 (Photosynthesis - Chemiosmosis Proton Gradient Lumen)",
    "yearTag": "NEET 2022",
    "format": "MCQ",
    "difficulty": "Easy",
    "prompt": "In the chemiosmotic hypothesis of ATP synthesis in chloroplasts, the proton gradient develops because protons accumulate in high concentration inside the:",
    "options": [
      "Thylakoid lumen (lowering lumen pH)",
      "Stroma of chloroplast",
      "Outer membrane space",
      "Mitochondrial matrix"
    ],
    "correctIndex": 0,
    "solutionSteps": [
      "Protons accumulate in the thylakoid lumen due to: 1. Water splitting releasing protons in the lumen side; 2. Plastoquinone pumping protons from stroma into lumen; 3. NADP reductase consuming protons from the stroma.",
      "This creates a high proton concentration (low pH) in the lumen relative to stroma, driving ATP synthase."
    ],
    "hinglishMentorNote": "Chloroplast me protons Thylakoid lumen ke andar jama hote hain (lumen ka pH drop hota hai). Isliye Option (A) bilkul sahi answer hai.",
    "shortcutTrick": "Protons accumulate in = Thylakoid lumen."
  },
  {
    "id": "rp-neet06-q113",
    "track": "NEET",
    "subject": "Biology",
    "chapterId": "neet-set06-113",
    "chapterName": "Photosynthesis - Bundle Sheath Agranal Chloroplasts",
    "ncertRef": "NCERT 2026-27 (Photosynthesis - Bundle Sheath Agranal Chloroplasts)",
    "yearTag": "NEET 2020",
    "format": "MCQ",
    "difficulty": "Moderate",
    "prompt": "In C4 plants, the bundle sheath cells possess chloroplasts that are characteristically:",
    "options": [
      "Large, agranal (lacking grana), rich in RuBisCO, and lack PS II",
      "Small with abundant grana",
      "Lacking RuBisCO and rich in PEPcase",
      "Devoid of all photosynthetic pigments"
    ],
    "correctIndex": 0,
    "solutionSteps": [
      "Bundle sheath chloroplasts in C4 plants are large, agranal (no grana/thylakoid stacks), and lack PS II (so no water splitting or O2 evolution occurs).",
      "They are packed with RuBisCO to perform the Calvin cycle under high CO2 concentration without competition from O2."
    ],
    "hinglishMentorNote": "C4 bundle sheath chloroplasts agranal hote hain aur inme PS II absent hota hai taaki O2 na nikle. Isliye Option (A) bilkul sahi answer hai.",
    "shortcutTrick": "Bundle sheath = Large, Agranal, No PS II, High RuBisCO."
  },
  {
    "id": "rp-neet06-q114",
    "track": "NEET",
    "subject": "Biology",
    "chapterId": "neet-set06-114",
    "chapterName": "Respiration - Glycolysis Common Pathway",
    "ncertRef": "NCERT 2026-27 (Respiration - Glycolysis Common Pathway)",
    "yearTag": "NEET 2021",
    "format": "MCQ",
    "difficulty": "Tough",
    "prompt": "Which metabolic pathway occurs in the cytoplasm of all living organisms and is the COMMON initial pathway for both aerobic respiration and anaerobic fermentation?",
    "options": [
      "Glycolysis (EMP pathway)",
      "Krebs cycle",
      "Electron Transport System",
      "Oxidative phosphorylation"
    ],
    "correctIndex": 0,
    "solutionSteps": [
      "Glycolysis takes place in the cytosol of all living cells without requiring molecular oxygen.",
      "It breaks down 1 glucose into 2 pyruvate molecules and is common to both aerobic and anaerobic organisms."
    ],
    "hinglishMentorNote": "Glycolysis aerobic aur anaerobic dono ka common initial pathway hai jo cytoplasm me hota hai. Isliye Option (A) bilkul sahi answer hai.",
    "shortcutTrick": "Common respiratory pathway = Glycolysis."
  },
  {
    "id": "rp-neet06-q115",
    "track": "NEET",
    "subject": "Biology",
    "chapterId": "neet-set06-115",
    "chapterName": "Respiration - Aerobic Total ATP Yield",
    "ncertRef": "NCERT 2026-27 (Respiration - Aerobic Total ATP Yield)",
    "yearTag": "NEET 2023",
    "format": "MCQ",
    "difficulty": "Easy",
    "prompt": "Complete aerobic respiration of one molecule of glucose through glycolysis, link reaction, and Krebs cycle with oxidative phosphorylation theoretically generates approximately:",
    "options": [
      "36 to 38 ATP molecules (net ~30 to 32 ATP by modern P/O ratio)",
      "2 ATP molecules",
      "4 ATP molecules",
      "12 ATP molecules"
    ],
    "correctIndex": 0,
    "solutionSteps": [
      "Complete aerobic respiration: 1 Glucose + 6 O2 -> 6 CO2 + 6 H2O + Energy.",
      "Traditional calculation yields 38 ATP (or 36 ATP depending on glycerol phosphate shuttle vs malate-aspartate shuttle).",
      "Modern P/O ratios give 30-32 ATP."
    ],
    "hinglishMentorNote": "Glucose ke complete aerobic oxidation se 36-38 ATP bante hain (anaerobic me sirf 2 ATP). Isliye Option (A) bilkul sahi answer hai.",
    "shortcutTrick": "Aerobic ATP yield = 36 to 38 ATP."
  },
  {
    "id": "rp-neet06-q116",
    "track": "NEET",
    "subject": "Biology",
    "chapterId": "neet-set06-116",
    "chapterName": "Plant Growth - Plasticity Heterophylly",
    "ncertRef": "NCERT 2026-27 (Plant Growth - Plasticity Heterophylly)",
    "yearTag": "NEET 2020",
    "format": "MCQ",
    "difficulty": "Moderate",
    "prompt": "Plants follow different pathways in response to environment or phases of life to form different kinds of structures. This ability, called plasticity, is seen as heterophylly in:",
    "options": [
      "Cotton, coriander and larkspur",
      "Maize and sugarcane",
      "Mustard and radish",
      "Wheat and rice"
    ],
    "correctIndex": 0,
    "solutionSteps": [
      "Plasticity is the capacity of plants to alter their phenotype in response to environmental conditions.",
      "In cotton, coriander, and larkspur, the leaves of juvenile plants are distinctly different in shape from those in mature plants (developmental heterophylly).",
      "In buttercup (Ranunculus), leaves submerged in water differ from aerial leaves (environmental heterophylly)."
    ],
    "hinglishMentorNote": "Plasticity (Heterophylly) Cotton, Coriander aur Larkspur me milti hai. Isliye Option (A) bilkul sahi answer hai.",
    "shortcutTrick": "Plasticity / Heterophylly = Cotton, Coriander, Larkspur."
  },
  {
    "id": "rp-neet06-q117",
    "track": "NEET",
    "subject": "Biology",
    "chapterId": "neet-set06-117",
    "chapterName": "Plant Growth - Kinetin Purine Origin",
    "ncertRef": "NCERT 2026-27 (Plant Growth - Kinetin Purine Origin)",
    "yearTag": "NEET 2021",
    "format": "MCQ",
    "difficulty": "Tough",
    "prompt": "Kinetin, the first discovered cytokinin that promotes cell division, is chemically a modified form of:",
    "options": [
      "Adenine (a purine base, 6-furfurylaminopurine)",
      "Guanine",
      "Uracil",
      "Cytosine"
    ],
    "correctIndex": 0,
    "solutionSteps": [
      "Skoog and Miller discovered kinetin from autoclaved herring sperm DNA.",
      "Chemically, kinetin is 6-furfurylaminopurine, a modified derivative of the purine base adenine."
    ],
    "hinglishMentorNote": "Kinetin Adenine (purine base) ka derivative hota hai. Isliye Option (A) bilkul sahi answer hai.",
    "shortcutTrick": "Kinetin = Modified Adenine (purine)."
  },
  {
    "id": "rp-neet06-q118",
    "track": "NEET",
    "subject": "Biology",
    "chapterId": "neet-set06-118",
    "chapterName": "Reproduction in Plants - Geitonogamy Nature",
    "ncertRef": "NCERT 2026-27 (Reproduction in Plants - Geitonogamy Nature)",
    "yearTag": "NEET 2022",
    "format": "MCQ",
    "difficulty": "Easy",
    "prompt": "Geitonogamy involves the transfer of pollen grains from the anther to the stigma of another flower of the SAME plant. Geitonogamy is functionally and genetically:",
    "options": [
      "Functionally cross-pollination (requires pollinator) but genetically autogamy",
      "Functionally and genetically cross-pollination (xenogamy)",
      "Functionally and genetically autogamy",
      "Cleistogamy"
    ],
    "correctIndex": 0,
    "solutionSteps": [
      "Geitonogamy requires a pollinating agent (insects, wind) to move pollen to another flower, so it is ecologically/functionally cross-pollination.",
      "However, because both flowers are on the same individual plant, all pollen grains are genetically identical to the stigma, so it is genetically autogamy."
    ],
    "hinglishMentorNote": "Geitonogamy functionally cross-pollination hai lekin genetically autogamy hoti hai. Isliye Option (A) bilkul sahi answer hai.",
    "shortcutTrick": "Geitonogamy = Functionally cross, Genetically autogamous."
  },
  {
    "id": "rp-neet06-q119",
    "track": "NEET",
    "subject": "Biology",
    "chapterId": "neet-set06-119",
    "chapterName": "Reproduction in Plants - Parthenocarpy Induction Auxins",
    "ncertRef": "NCERT 2026-27 (Reproduction in Plants - Parthenocarpy Induction Auxins)",
    "yearTag": "NEET 2020",
    "format": "MCQ",
    "difficulty": "Moderate",
    "prompt": "The development of fruits without fertilization is termed parthenocarpy (producing seedless fruits like banana). It can be artificially induced by spraying with:",
    "options": [
      "Auxins and Gibberellins",
      "Abscisic acid",
      "Ethylene only",
      "Cytokinins only"
    ],
    "correctIndex": 0,
    "solutionSteps": [
      "Parthenocarpic fruits (e.g. seedless tomatoes, grapes, watermelons) develop without fertilization.",
      "Applying dilute solutions of auxins (like IAA, NAA) or gibberellins to unpollinated flowers induces rapid ovary wall enlargement into seedless fruit."
    ],
    "hinglishMentorNote": "Parthenocarpy (seedless fruits) Auxins aur Gibberellins spray karke induce ki ja sakti hai. Isliye Option (A) bilkul sahi answer hai.",
    "shortcutTrick": "Parthenocarpy induced by = Auxins."
  },
  {
    "id": "rp-neet06-q120",
    "track": "NEET",
    "subject": "Biology",
    "chapterId": "neet-set06-120",
    "chapterName": "Genetics - Law of Segregation Universality",
    "ncertRef": "NCERT 2026-27 (Genetics - Law of Segregation Universality)",
    "yearTag": "NEET 2021",
    "format": "MCQ",
    "difficulty": "Tough",
    "prompt": "Which of the following principles of Mendelian inheritance is universally applicable with NO known exceptions in sexually reproducing organisms?",
    "options": [
      "Law of Segregation (Purity of gametes)",
      "Law of Independent Assortment",
      "Law of Dominance",
      "Law of Co-dominance"
    ],
    "correctIndex": 0,
    "solutionSteps": [
      "The Law of Segregation states that alleles do not blend and separate during gamete formation so that a gamete receives only one of the two alleles.",
      "Unlike dominance (violated by incomplete and co-dominance) and independent assortment (violated by linkage), segregation occurs universally during anaphase I of meiosis without exception."
    ],
    "hinglishMentorNote": "Law of Segregation (Purity of gametes) ka koi exception nahi hota, ye universally valid hai. Isliye Option (A) bilkul sahi answer hai.",
    "shortcutTrick": "Universal law = Law of Segregation."
  },
  {
    "id": "rp-neet06-q121",
    "track": "NEET",
    "subject": "Biology",
    "chapterId": "neet-set06-121",
    "chapterName": "Genetics - Hemophilia Sex Linked Recessive",
    "ncertRef": "NCERT 2026-27 (Genetics - Hemophilia Sex Linked Recessive)",
    "yearTag": "NEET 2023",
    "format": "MCQ",
    "difficulty": "Easy",
    "prompt": "Hemophilia, often referred to as the \"royal disease\", is a genetic disorder inherited as an:",
    "options": [
      "X-linked recessive disorder where a single cut leads to non-stop bleeding due to lack of a clotting factor",
      "Autosomal dominant disorder",
      "Autosomal recessive disorder",
      "Y-linked disorder"
    ],
    "correctIndex": 0,
    "solutionSteps": [
      "Hemophilia is an X-linked recessive genetic disorder.",
      "A defective gene on the X chromosome fails to produce an essential clotting factor (Factor VIII in Hemophilia A, Factor IX in Hemophilia B).",
      "A simple minor cut leads to continuous hemorrhage; females are usually unaffected carriers."
    ],
    "hinglishMentorNote": "Hemophilia X-linked recessive disorder hai jisme blood clotting fail ho jaati hai. Isliye Option (A) bilkul sahi answer hai.",
    "shortcutTrick": "Hemophilia = X-linked recessive."
  },
  {
    "id": "rp-neet06-q122",
    "track": "NEET",
    "subject": "Biology",
    "chapterId": "neet-set06-122",
    "chapterName": "Genetics - Thalassemia Quantitative Defect",
    "ncertRef": "NCERT 2026-27 (Genetics - Thalassemia Quantitative Defect)",
    "yearTag": "NEET 2022",
    "format": "MCQ",
    "difficulty": "Moderate",
    "prompt": "Thalassemia differs from sickle cell anemia in that thalassemia is a:",
    "options": [
      "Quantitative problem of synthesizing too few globin chains, while sickle cell is a qualitative problem of synthesizing an abnormal globin molecule",
      "Qualitative defect of hemoglobin",
      "Sex-linked recessive disorder",
      "Chromosomal trisomy"
    ],
    "correctIndex": 0,
    "solutionSteps": [
      "Thalassemia is caused by mutations leading to reduced or absent synthesis of alpha or beta globin polypeptide chains (quantitative defect).",
      "Sickle cell anemia is caused by a point mutation yielding a structurally abnormal beta-globin chain with Val at 6th position (qualitative defect)."
    ],
    "hinglishMentorNote": "Thalassemia quantitative defect hai (globin chains kam banti hain), sickle cell qualitative defect hai. Isliye Option (A) bilkul sahi answer hai.",
    "shortcutTrick": "Thalassemia = Quantitative defect; Sickle cell = Qualitative defect."
  },
  {
    "id": "rp-neet06-q123",
    "track": "NEET",
    "subject": "Biology",
    "chapterId": "neet-set06-123",
    "chapterName": "Molecular Genetics - Chargaff Rule Equality",
    "ncertRef": "NCERT 2026-27 (Molecular Genetics - Chargaff Rule Equality)",
    "yearTag": "NEET 2020",
    "format": "MCQ",
    "difficulty": "Tough",
    "prompt": "According to Chargaff rules for double-stranded DNA, which of the following quantitative ratios is ALWAYS equal to 1.0?",
    "options": [
      "(A + G) / (T + C) = 1.0 (Purines = Pyrimidines)",
      "(A + T) / (G + C) = 1.0",
      "A / G = 1.0",
      "T / C = 1.0"
    ],
    "correctIndex": 0,
    "solutionSteps": [
      "Erwin Chargaff discovered that in double-stranded DNA: Adenine equals Thymine (A = T) and Guanine equals Cytosine (G = C).",
      "Therefore, total purines (A + G) equals total pyrimidines (T + C), making (A + G) / (T + C) = 1.0.",
      "(The ratio (A + T) / (G + C) varies across species)."
    ],
    "hinglishMentorNote": "Chargaff rule: Purines = Pyrimidines => (A + G) / (T + C) = 1.0. Isliye Option (A) bilkul sahi answer hai.",
    "shortcutTrick": "(A + G) / (T + C) = 1.0."
  },
  {
    "id": "rp-neet06-q124",
    "track": "NEET",
    "subject": "Biology",
    "chapterId": "neet-set06-124",
    "chapterName": "Molecular Genetics - Central Dogma Crick",
    "ncertRef": "NCERT 2026-27 (Molecular Genetics - Central Dogma Crick)",
    "yearTag": "NEET 2021",
    "format": "MCQ",
    "difficulty": "Easy",
    "prompt": "The Central Dogma of molecular biology, which states that genetic information flows unidirectionally from DNA -> RNA -> Protein, was proposed by:",
    "options": [
      "Francis Crick",
      "James Watson",
      "Marshall Nirenberg",
      "Har Gobind Khorana"
    ],
    "correctIndex": 0,
    "solutionSteps": [
      "Francis Crick in 1958 proposed the Central Dogma of molecular biology:",
      "DNA -(transcription)-> mRNA -(translation)-> Protein.",
      "(Reverse transcription DNA <- RNA by Temin and Baltimore represents an exception in retroviruses)."
    ],
    "hinglishMentorNote": "Central Dogma Francis Crick ne propose kiya tha. Isliye Option (A) bilkul sahi answer hai.",
    "shortcutTrick": "Central Dogma = Francis Crick."
  },
  {
    "id": "rp-neet06-q125",
    "track": "NEET",
    "subject": "Biology",
    "chapterId": "neet-set06-125",
    "chapterName": "Molecular Genetics - Genetic Code Degeneracy",
    "ncertRef": "NCERT 2026-27 (Molecular Genetics - Genetic Code Degeneracy)",
    "yearTag": "NEET 2022",
    "format": "MCQ",
    "difficulty": "Moderate",
    "prompt": "The genetic code is described as \"degenerate\" because:",
    "options": [
      "Most amino acids are specified by more than one codon (61 codons code for 20 amino acids)",
      "One codon codes for several amino acids",
      "Codons overlap along the mRNA strand",
      "The code varies between bacteria and humans"
    ],
    "correctIndex": 0,
    "solutionSteps": [
      "There are 64 codons, 3 of which are stop codons.",
      "The remaining 61 codons specify only 20 standard amino acids.",
      "Consequently, some amino acids (e.g. leucine, serine, arginine) are coded by up to six different codons, a property termed code degeneracy."
    ],
    "hinglishMentorNote": "Ek amino acid ke liye ek se zyada codons hona Degeneracy kehlata hai. Isliye Option (A) bilkul sahi answer hai.",
    "shortcutTrick": "Code degeneracy = Multiple codons for single amino acid."
  },
  {
    "id": "rp-neet06-q126",
    "track": "NEET",
    "subject": "Biology",
    "chapterId": "neet-set06-126",
    "chapterName": "Microbes - LAB Vitamin B12 Enrichment",
    "ncertRef": "NCERT 2026-27 (Microbes - LAB Vitamin B12 Enrichment)",
    "yearTag": "NEET 2020",
    "format": "MCQ",
    "difficulty": "Tough",
    "prompt": "Lactic Acid Bacteria (LAB, Lactobacillus) convert milk into curd, improving its nutritional value by significantly increasing the content of:",
    "options": [
      "Vitamin B12",
      "Vitamin C",
      "Vitamin D",
      "Vitamin E"
    ],
    "correctIndex": 0,
    "solutionSteps": [
      "During curd formation, LAB ferment lactose into lactic acid, coagulating milk proteins (casein).",
      "LAB also synthesize and substantially enrich the curd with Vitamin B12 (cobalamin) and check the growth of harmful gut pathogens."
    ],
    "hinglishMentorNote": "Curd me LAB Vitamin B12 ka content kaafi badha dete hain. Isliye Option (A) bilkul sahi answer hai.",
    "shortcutTrick": "LAB in curd = Enriches Vitamin B12."
  },
  {
    "id": "rp-neet06-q127",
    "track": "NEET",
    "subject": "Biology",
    "chapterId": "neet-set06-127",
    "chapterName": "Microbes - Biogas Composition Methane",
    "ncertRef": "NCERT 2026-27 (Microbes - Biogas Composition Methane)",
    "yearTag": "NEET 2021",
    "format": "MCQ",
    "difficulty": "Easy",
    "prompt": "Biogas (gobar gas) produced by the anaerobic digestion of cattle dung by methanogens contains predominantly:",
    "options": [
      "Methane (CH4, about 50–70%) along with CO2 and traces of H2 and H2S",
      "Carbon monoxide and hydrogen",
      "Pure oxygen and nitrogen",
      "Propane and butane"
    ],
    "correctIndex": 0,
    "solutionSteps": [
      "Biogas is a methane-rich fuel gas produced by anaerobic degradation of cellulosic biomass.",
      "Its typical composition is 50-70% methane (CH4), 30-40% carbon dioxide (CO2), with small amounts of hydrogen (H2), nitrogen, and hydrogen sulfide (H2S)."
    ],
    "hinglishMentorNote": "Biogas me main component Methane (50-70%) hota hai. Isliye Option (A) bilkul sahi answer hai.",
    "shortcutTrick": "Biogas = 50-70% Methane (CH4)."
  },
  {
    "id": "rp-neet06-q128",
    "track": "NEET",
    "subject": "Biology",
    "chapterId": "neet-set06-128",
    "chapterName": "Biotechnology - HindII First Restriction Enzyme",
    "ncertRef": "NCERT 2026-27 (Biotechnology - HindII First Restriction Enzyme)",
    "yearTag": "NEET 2022",
    "format": "MCQ",
    "difficulty": "Moderate",
    "prompt": "The very first restriction endonuclease isolated and characterized was:",
    "options": [
      "HindII",
      "EcoRI",
      "BamHI",
      "PstI"
    ],
    "correctIndex": 0,
    "solutionSteps": [
      "HindII was the first restriction endonuclease isolated (by Smith, Wilcox, and Kelley in 1970 from Haemophilus influenzae Rd).",
      "It recognizes and cleaves a specific palindromic 6 base-pair sequence."
    ],
    "hinglishMentorNote": "Pehla isolated restriction endonuclease HindII tha (EcoRI baad me popular hua). Isliye Option (A) bilkul sahi answer hai.",
    "shortcutTrick": "First restriction endonuclease = HindII."
  },
  {
    "id": "rp-neet06-q129",
    "track": "NEET",
    "subject": "Biology",
    "chapterId": "neet-set06-129",
    "chapterName": "Biotechnology - Microinjection Animal Cells",
    "ncertRef": "NCERT 2026-27 (Biotechnology - Microinjection Animal Cells)",
    "yearTag": "NEET 2020",
    "format": "MCQ",
    "difficulty": "Tough",
    "prompt": "In genetic engineering, the direct introduction of recombinant DNA into the nucleus of an animal egg or embryo using an ultra-fine glass micropipette is called:",
    "options": [
      "Microinjection",
      "Biolistics (Gene gun)",
      "Electroporation",
      "Heat shock method"
    ],
    "correctIndex": 0,
    "solutionSteps": [
      "Microinjection is a physical method of vectorless gene transfer.",
      "A microscopic glass needle directly injects recombinant foreign DNA into the pronucleus of a fertilized animal egg or cell under a micromanipulator microscope."
    ],
    "hinglishMentorNote": "Animal cells ke nucleus me foreign DNA direct inject karna Microinjection kehlata hai. Isliye Option (A) bilkul sahi answer hai.",
    "shortcutTrick": "Animal nucleus gene transfer = Microinjection."
  },
  {
    "id": "rp-neet06-q130",
    "track": "NEET",
    "subject": "Biology",
    "chapterId": "neet-set06-130",
    "chapterName": "Biotechnology - Biolistics Gene Gun Tungsten",
    "ncertRef": "NCERT 2026-27 (Biotechnology - Biolistics Gene Gun Tungsten)",
    "yearTag": "NEET 2021",
    "format": "MCQ",
    "difficulty": "Easy",
    "prompt": "In the biolistics (gene gun) method suitable for transforming plant cells, microscopic particles used to coat foreign DNA are made of:",
    "options": [
      "Gold or Tungsten",
      "Platinum or Iron",
      "Silver or Copper",
      "Silicon or Carbon"
    ],
    "correctIndex": 0,
    "solutionSteps": [
      "In biolistics / gene gun method, plant cells are bombarded with high-velocity microscopic beads (microprojectiles) of gold or tungsten coated with recombinant DNA.",
      "Gold and tungsten are chosen because they are heavy, inert, and non-toxic to cells."
    ],
    "hinglishMentorNote": "Gene gun me DNA coat karne ke liye Gold ya Tungsten ke microparticles use hote hain. Isliye Option (A) bilkul sahi answer hai.",
    "shortcutTrick": "Gene gun = Gold or Tungsten microparticles."
  },
  {
    "id": "rp-neet06-q131",
    "track": "NEET",
    "subject": "Biology",
    "chapterId": "neet-set06-131",
    "chapterName": "Ecology - Mutualism Lichens and Mycorrhiza",
    "ncertRef": "NCERT 2026-27 (Ecology - Mutualism Lichens and Mycorrhiza)",
    "yearTag": "NEET 2022",
    "format": "MCQ",
    "difficulty": "Moderate",
    "prompt": "The intimate symbiotic relationship between an alga and a fungus in lichens, or between fungi and the roots of higher plants in mycorrhizae, is an example of:",
    "options": [
      "Mutualism (+ / + interaction)",
      "Commensalism (+ / 0)",
      "Parasitism (+ / -)",
      "Amensalism (- / 0)"
    ],
    "correctIndex": 0,
    "solutionSteps": [
      "Mutualism is a mutually beneficial obligate interaction (+ / +).",
      "In lichens, the phycobiont provides photosynthesized food while the mycobiont provides shelter and absorbs minerals and water.",
      "In mycorrhiza, the fungus provides phosphorus and water while the tree provides carbohydrates."
    ],
    "hinglishMentorNote": "Lichens aur Mycorrhiza dono Mutualism (+/+) ke textbook examples hain. Isliye Option (A) bilkul sahi answer hai.",
    "shortcutTrick": "Lichens & Mycorrhiza = Mutualism (+ / +)."
  },
  {
    "id": "rp-neet06-q132",
    "track": "NEET",
    "subject": "Biology",
    "chapterId": "neet-set06-132",
    "chapterName": "Ecology - Robert May Global Species Estimate",
    "ncertRef": "NCERT 2026-27 (Ecology - Robert May Global Species Estimate)",
    "yearTag": "NEET 2022",
    "format": "MCQ",
    "difficulty": "Tough",
    "prompt": "According to the statistically sound global species diversity estimate proposed by Robert May, the total number of species globally is approximately:",
    "options": [
      "7 million (70 lakh)",
      "1.5 million",
      "20 to 50 million",
      "10 million"
    ],
    "correctIndex": 0,
    "solutionSteps": [
      "More than 1.5 million species have been officially recorded and described till date.",
      "Robert May placed the global species diversity at a conservative and scientifically sound estimate of approximately 7 million (70 lakh) species."
    ],
    "hinglishMentorNote": "Robert May ka scientifically sound global species diversity estimate 7 million (70 lakh) hai. Isliye Option (A) bilkul sahi answer hai.",
    "shortcutTrick": "Robert May estimate = 7 million species."
  },
  {
    "id": "rp-neet06-q133",
    "track": "NEET",
    "subject": "Biology",
    "chapterId": "neet-set06-133",
    "chapterName": "Ecology - Amensalism Penicillium Bacteria",
    "ncertRef": "NCERT 2026-27 (Ecology - Amensalism Penicillium Bacteria)",
    "yearTag": "NEET 2021",
    "format": "MCQ",
    "difficulty": "Easy",
    "prompt": "An ecological interaction in which one species is harmed or inhibited while the other species is unaffected (- / 0) is called amensalism. A classic example is:",
    "options": [
      "Penicillium secreting penicillin that inhibits the growth of Staphylococcus bacteria",
      "Cattle egret feeding near grazing cattle",
      "Cuckoo laying eggs in crow nest",
      "Sea anemone and clown fish"
    ],
    "correctIndex": 0,
    "solutionSteps": [
      "Amensalism (- / 0): one species suffers harm while the second species derives neither benefit nor harm.",
      "The mold Penicillium secretes the antibiotic penicillin as a secondary metabolite which kills bacteria, while Penicillium itself is unaffected."
    ],
    "hinglishMentorNote": "Amensalism (-/0) ka classic example Penicillium fungus dwara bacteria ki growth rokna hai. Isliye Option (A) bilkul sahi answer hai.",
    "shortcutTrick": "Penicillium vs Bacteria = Amensalism (- / 0)."
  },
  {
    "id": "rp-neet06-q134",
    "track": "NEET",
    "subject": "Biology",
    "chapterId": "neet-set06-134",
    "chapterName": "Ecology - Stratification Vertical Layers",
    "ncertRef": "NCERT 2026-27 (Ecology - Stratification Vertical Layers)",
    "yearTag": "NEET 2023",
    "format": "MCQ",
    "difficulty": "Moderate",
    "prompt": "The vertical distribution of different species occupying different levels in an ecosystem (e.g. trees in top strata, shrubs in middle, herbs and grasses in bottom layer) is termed:",
    "options": [
      "Stratification",
      "Scarification",
      "Zonation",
      "Succession"
    ],
    "correctIndex": 0,
    "solutionSteps": [
      "Stratification is the vertical structural layering of an ecological community based on heights of organisms.",
      "In a forest: Canopy trees occupy top vertical layer, understory shrubs occupy middle layer, and ground herbs and grasses occupy floor layer."
    ],
    "hinglishMentorNote": "Ecosystem me species ka vertical layering distribution Stratification kehlata hai. Isliye Option (A) bilkul sahi answer hai.",
    "shortcutTrick": "Vertical layers in ecosystem = Stratification."
  },
  {
    "id": "rp-neet06-q135",
    "track": "NEET",
    "subject": "Biology",
    "chapterId": "neet-set06-135",
    "chapterName": "Ecology - Primary Productivity Unit",
    "ncertRef": "NCERT 2026-27 (Ecology - Primary Productivity Unit)",
    "yearTag": "NEET 2020",
    "format": "MCQ",
    "difficulty": "Tough",
    "prompt": "Primary productivity is defined as the rate at which biomass is produced per unit area by plants during photosynthesis. Its units of energy and biomass are expressed respectively as:",
    "options": [
      "kcal m^-2 yr^-1 and g m^-2 yr^-1",
      "kcal m^-3 and g m^-3",
      "g m^-1 yr^-1",
      "kcal m^-2 only"
    ],
    "correctIndex": 0,
    "solutionSteps": [
      "Primary productivity is a rate (per unit area per unit time).",
      "In terms of energy: kcal m^-2 yr^-1 (or J m^-2 yr^-1).",
      "In terms of dry biomass: g m^-2 yr^-1 (or t ha^-1 yr^-1)."
    ],
    "hinglishMentorNote": "Primary productivity ki unit: Energy me kcal m^-2 yr^-1 aur biomass me g m^-2 yr^-1. Isliye Option (A) bilkul sahi answer hai.",
    "shortcutTrick": "Productivity units = kcal m^-2 yr^-1 or g m^-2 yr^-1."
  },
  {
    "id": "rp-neet06-q136",
    "track": "NEET",
    "subject": "Biology",
    "chapterId": "neet-set06-136",
    "chapterName": "Biological Classification - Prions Mad Cow Disease",
    "ncertRef": "NCERT 2026-27 (Biological Classification - Prions Mad Cow Disease)",
    "yearTag": "NEET 2021",
    "format": "MCQ",
    "difficulty": "Easy",
    "prompt": "In modern medicine, neurological diseases like Bovine Spongiform Encephalopathy (BSE / mad cow disease) in cattle and Cr-Jacob disease (CJD) in humans are caused by:",
    "options": [
      "Prions (abnormally folded infectious protein particles)",
      "Viroids",
      "Mycoplasma",
      "Bacteriophages"
    ],
    "correctIndex": 0,
    "solutionSteps": [
      "Prions are proteinaceous infectious particles containing NO nucleic acid.",
      "They consist of an abnormally misfolded cellular prion protein (PrP^Sc) that induces neighboring normal proteins to misfold, causing progressive brain neurodegeneration."
    ],
    "hinglishMentorNote": "Mad cow disease aur CJD abnormally folded proteins ki wajah se hote hain jinhe Prions kehte hain. Isliye Option (A) bilkul sahi answer hai.",
    "shortcutTrick": "BSE / CJD = Prions (infectious proteins)."
  },
  {
    "id": "rp-neet06-q137",
    "track": "NEET",
    "subject": "Biology",
    "chapterId": "neet-set06-137",
    "chapterName": "Plant Kingdom - Heterospory Precursor to Seed Habit",
    "ncertRef": "NCERT 2026-27 (Plant Kingdom - Heterospory Precursor to Seed Habit)",
    "yearTag": "NEET 2020",
    "format": "MCQ",
    "difficulty": "Moderate",
    "prompt": "In pteridophytes like Selaginella and Salvinia, the production of two kinds of spores (microspores and megaspores) is called heterospory. It is considered an important evolutionary milestone towards:",
    "options": [
      "Seed habit",
      "Fruit formation",
      "Vascular tissue evolution",
      "Pollen tube fertilization"
    ],
    "correctIndex": 0,
    "solutionSteps": [
      "In heterosporous pteridophytes, megaspores are retained on the parent sporophyte and develop into female gametophytes.",
      "The development of zygotes into young embryos within the female gametophyte is the precursor to the evolution of seed habit in gymnosperms and angiosperms."
    ],
    "hinglishMentorNote": "Heterospory (micro + megaspores) seed habit ki origin ka sabse important precursor step hai. Isliye Option (A) bilkul sahi answer hai.",
    "shortcutTrick": "Heterospory = Precursor to seed habit."
  },
  {
    "id": "rp-neet06-q138",
    "track": "NEET",
    "subject": "Biology",
    "chapterId": "neet-set06-138",
    "chapterName": "Morphology - Vexillary Aestivation Petals",
    "ncertRef": "NCERT 2026-27 (Morphology - Vexillary Aestivation Petals)",
    "yearTag": "NEET 2022",
    "format": "MCQ",
    "difficulty": "Tough",
    "prompt": "In vexillary (papilionaceous) aestivation characteristic of pea flowers, the corolla consists of 5 petals arranged as:",
    "options": [
      "One large posterior standard (vexillum), two lateral wings (alae), and two anterior fused petals forming a keel (carina)",
      "Five petals overlapping in a circular whorl",
      "Petals touching at margins without overlapping",
      "Two outer and three inner petals"
    ],
    "correctIndex": 0,
    "solutionSteps": [
      "In vexillary aestivation: 1 large posterior standard petal (vexillum) overlaps 2 lateral wing petals (alae), which in turn overlap 2 smallest anterior fused petals forming a boat-shaped keel (carina).",
      "Formula representation: C 1 + 2 + (2)."
    ],
    "hinglishMentorNote": "Vexillary aestivation me Standard (1) + Wings (2) + Keel (2, fused) hota hai. Isliye Option (A) bilkul sahi answer hai.",
    "shortcutTrick": "Vexillary = Standard + Wings + Keel (1+2+(2))."
  },
  {
    "id": "rp-neet06-q139",
    "track": "NEET",
    "subject": "Biology",
    "chapterId": "neet-set06-139",
    "chapterName": "Anatomy - Dicot Root Radial Exarch Xylem",
    "ncertRef": "NCERT 2026-27 (Anatomy - Dicot Root Radial Exarch Xylem)",
    "yearTag": "NEET 2021",
    "format": "MCQ",
    "difficulty": "Easy",
    "prompt": "In a transverse section of a typical dicotyledonous root, the vascular bundles are:",
    "options": [
      "Radial, 2 to 4 (diarch to tetrarch) with exarch xylem (protoxylem towards periphery)",
      "Conjoint, collateral with endarch xylem",
      "Radial with polyarch endarch xylem",
      "Scattered and closed"
    ],
    "correctIndex": 0,
    "solutionSteps": [
      "Roots always possess radial vascular bundles (xylem and phloem on alternating radii).",
      "In dicot roots, xylem patches are few (2-4, diarch to tetrarch) and protoxylem lies towards the periphery with metaxylem towards the center (exarch xylem)."
    ],
    "hinglishMentorNote": "Dicot root me radial, diarch to tetrarch aur EXARCH xylem (protoxylem bahar) hota hai. Isliye Option (A) bilkul sahi answer hai.",
    "shortcutTrick": "Dicot root = Radial, 2-4 patches, Exarch xylem."
  },
  {
    "id": "rp-neet06-q140",
    "track": "NEET",
    "subject": "Biology",
    "chapterId": "neet-set06-140",
    "chapterName": "Cell Biology - Middle Lamella Calcium Pectate",
    "ncertRef": "NCERT 2026-27 (Cell Biology - Middle Lamella Calcium Pectate)",
    "yearTag": "NEET 2023",
    "format": "MCQ",
    "difficulty": "Moderate",
    "prompt": "The middle lamella is an intercellular cementing layer that glues adjacent plant cell walls together. It is composed primarily of:",
    "options": [
      "Calcium and magnesium pectate",
      "Pure cellulose",
      "Lignin and suberin",
      "Hemicellulose alone"
    ],
    "correctIndex": 0,
    "solutionSteps": [
      "The middle lamella is the first layer formed during cytokinesis by cell plate.",
      "It consists of calcium and magnesium pectates (jelly-like pectic polysaccharides).",
      "During fruit ripening, pectases dissolve the middle lamella, making fruits soft."
    ],
    "hinglishMentorNote": "Middle lamella Calcium pectate ki bani cementing layer hoti hai jo adjacent cells ko jodti hai. Isliye Option (A) bilkul sahi answer hai.",
    "shortcutTrick": "Middle lamella = Calcium pectate."
  },
  {
    "id": "rp-neet06-q141",
    "track": "NEET",
    "subject": "Biology",
    "chapterId": "neet-set06-141",
    "chapterName": "Cell Cycle - Plant Cytokinesis Cell Plate",
    "ncertRef": "NCERT 2026-27 (Cell Cycle - Plant Cytokinesis Cell Plate)",
    "yearTag": "NEET 2020",
    "format": "MCQ",
    "difficulty": "Tough",
    "prompt": "Cytokinesis in plant cells differs from animal cells because plant cells possess a rigid cell wall. Division of plant cytoplasm proceeds by:",
    "options": [
      "Cell plate formation that starts in the center and grows centrifugal towards lateral walls",
      "Cleavage furrowing from outside inward (centripetal)",
      "Invagination of plasma membrane only",
      "Nuclear budding"
    ],
    "correctIndex": 0,
    "solutionSteps": [
      "In plant cells, cytokinesis begins by vesicle fusion in the cell center forming the phragmoplast / cell plate.",
      "The cell plate grows centrifugal (from center outward) until it reaches and fuses with lateral walls.",
      "In animal cells, cytokinesis occurs centripetal (furrowing from outside inward)."
    ],
    "hinglishMentorNote": "Plant cells me cytokinesis Cell Plate dwara centrifugal (andar se bahar) hoti hai. Isliye Option (A) bilkul sahi answer hai.",
    "shortcutTrick": "Plant cytokinesis = Cell plate (centrifugal)."
  },
  {
    "id": "rp-neet06-q142",
    "track": "NEET",
    "subject": "Biology",
    "chapterId": "neet-set06-142",
    "chapterName": "Photosynthesis - Carbonic Anhydrase Enzyme Speed",
    "ncertRef": "NCERT 2026-27 (Photosynthesis - Carbonic Anhydrase Enzyme Speed)",
    "yearTag": "NEET 2021",
    "format": "MCQ",
    "difficulty": "Easy",
    "prompt": "Carbonic anhydrase is one of the fastest enzymes known in biological systems. In mesophyll cells and RBCs, it accelerates the reversible reaction:",
    "options": [
      "CO2 + H2O <=> H2CO3 by a factor of 10 million times",
      "Glucose + O2 -> CO2 + H2O",
      "Pyruvate -> Acetyl CoA",
      "RuBP + CO2 -> 3-PGA"
    ],
    "correctIndex": 0,
    "solutionSteps": [
      "In the absence of enzyme, only about 200 molecules of H2CO3 are formed per hour.",
      "Carbonic anhydrase (which contains a Zn^2+ cofactor) dramatically accelerates the reaction to synthesize 600,000 molecules of H2CO3 per second, increasing the rate by about 10 million times."
    ],
    "hinglishMentorNote": "Carbonic anhydrase CO2 + H2O <=> H2CO3 reaction ko 10 million times tez karta hai (Zn2+ cofactor). Isliye Option (A) bilkul sahi answer hai.",
    "shortcutTrick": "Carbonic anhydrase = CO2 + H2O <=> H2CO3."
  },
  {
    "id": "rp-neet06-q143",
    "track": "NEET",
    "subject": "Biology",
    "chapterId": "neet-set06-143",
    "chapterName": "Respiration - Link Reaction Decarboxylation",
    "ncertRef": "NCERT 2026-27 (Respiration - Link Reaction Decarboxylation)",
    "yearTag": "NEET 2022",
    "format": "MCQ",
    "difficulty": "Moderate",
    "prompt": "In the mitochondrial matrix, pyruvic acid undergoes oxidative decarboxylation to form acetyl CoA. For every molecule of glucose, this step produces:",
    "options": [
      "2 Acetyl CoA + 2 CO2 + 2 NADH + 2 H^+",
      "1 Acetyl CoA + 1 CO2 + 1 ATP",
      "2 Lactic acid molecules",
      "2 Citric acid molecules directly"
    ],
    "correctIndex": 0,
    "solutionSteps": [
      "One glucose molecule yields 2 pyruvate molecules in glycolysis.",
      "Each pyruvate (3C) loses one carbon as CO2: 2 Pyruvate + 2 CoA + 2 NAD^+ -> 2 Acetyl CoA (2C) + 2 CO2 + 2 NADH + 2 H^+.",
      "Catalyzed by pyruvate dehydrogenase complex in the mitochondrial matrix."
    ],
    "hinglishMentorNote": "Link reaction me 2 Pyruvate se 2 Acetyl CoA, 2 CO2 aur 2 NADH bante hain. Isliye Option (A) bilkul sahi answer hai.",
    "shortcutTrick": "Link reaction per glucose = 2 Acetyl CoA + 2 CO2 + 2 NADH."
  },
  {
    "id": "rp-neet06-q144",
    "track": "NEET",
    "subject": "Biology",
    "chapterId": "neet-set06-144",
    "chapterName": "Plant Growth - Decapitation in Tea Gardens",
    "ncertRef": "NCERT 2026-27 (Plant Growth - Decapitation in Tea Gardens)",
    "yearTag": "NEET 2020",
    "format": "MCQ",
    "difficulty": "Tough",
    "prompt": "In tea plantations and hedge-making, decapitation (removal of shoot apical buds) is routinely practiced to:",
    "options": [
      "Promote the growth of lateral axillary buds into bushy branches by removing apical dominance",
      "Inhibit leaf growth",
      "Accelerate flowering",
      "Prevent transpiration"
    ],
    "correctIndex": 0,
    "solutionSteps": [
      "Apical buds synthesize auxin which inhibits lateral bud development (apical dominance).",
      "Removing the shoot apex removes the source of auxin, releasing lateral buds from inhibition and promoting dense bushy growth (hedges and tea plucking)."
    ],
    "hinglishMentorNote": "Tea gardens me decapitation se apical dominance hat jaati hai aur lateral branches ghani ho jaati hain. Isliye Option (A) bilkul sahi answer hai.",
    "shortcutTrick": "Decapitation = Overcomes apical dominance (bushy growth)."
  },
  {
    "id": "rp-neet06-q145",
    "track": "NEET",
    "subject": "Biology",
    "chapterId": "neet-set06-145",
    "chapterName": "Reproduction in Plants - Triple Fusion Endosperm",
    "ncertRef": "NCERT 2026-27 (Reproduction in Plants - Triple Fusion Endosperm)",
    "yearTag": "NEET 2021",
    "format": "MCQ",
    "difficulty": "Easy",
    "prompt": "In angiosperms, triple fusion involves the fusion of one haploid male gamete (n) with the diploid secondary nucleus (2n), forming a:",
    "options": [
      "Triploid primary endosperm nucleus (PEN, 3n)",
      "Diploid zygote (2n)",
      "Tetraploid endosperm (4n)",
      "Haploid antipodal cell"
    ],
    "correctIndex": 0,
    "solutionSteps": [
      "One sperm nucleus (n) fuses with the two fused polar nuclei (secondary nucleus, 2n) in the central cell.",
      "This forms the triploid Primary Endosperm Nucleus (PEN, 3n), which divides mitotically to produce nutritive endosperm tissue."
    ],
    "hinglishMentorNote": "Triple fusion se Triploid Primary Endosperm Nucleus (PEN, 3n) banta hai. Isliye Option (A) bilkul sahi answer hai.",
    "shortcutTrick": "Triple fusion = Triploid endosperm (3n)."
  },
  {
    "id": "rp-neet06-q146",
    "track": "NEET",
    "subject": "Biology",
    "chapterId": "neet-set06-146",
    "chapterName": "Genetics - Male Heterogamety Examples",
    "ncertRef": "NCERT 2026-27 (Genetics - Male Heterogamety Examples)",
    "yearTag": "NEET 2023",
    "format": "MCQ",
    "difficulty": "Moderate",
    "prompt": "Male heterogamety, where males produce two distinctly different types of gametes (either with or without a specific sex chromosome), is observed in:",
    "options": [
      "Humans (XY) and Grasshopper (XO)",
      "Birds (ZW) and Butterflies",
      "Honeybees only",
      "Snails only"
    ],
    "correctIndex": 0,
    "solutionSteps": [
      "In male heterogamety, males produce two types of sperms: 50% with X and 50% with Y (XY type in humans, Drosophila) or 50% with X and 50% without X (XO type in grasshoppers).",
      "In female heterogamety (birds, ZW), the female produces two types of eggs."
    ],
    "hinglishMentorNote": "Male heterogamety Humans (XY) aur Grasshopper (XO) me hoti hai. Birds me female heterogametic (ZW) hoti hai. Isliye Option (A) bilkul sahi answer hai.",
    "shortcutTrick": "Male heterogamety = Humans (XY) & Grasshopper (XO)."
  },
  {
    "id": "rp-neet06-q147",
    "track": "NEET",
    "subject": "Biology",
    "chapterId": "neet-set06-147",
    "chapterName": "Molecular Genetics - Taylor Experiment Vicia Faba",
    "ncertRef": "NCERT 2026-27 (Molecular Genetics - Taylor Experiment Vicia Faba)",
    "yearTag": "NEET 2020",
    "format": "MCQ",
    "difficulty": "Tough",
    "prompt": "Experiments by Taylor and colleagues in 1958 proved that DNA in eukaryotic chromosomes replicates semiconservatively using radioactive tritiated thymidine (^3H-thymidine) on dividing root tip cells of:",
    "options": [
      "Vicia faba (Faba bean)",
      "Pisum sativum (Pea)",
      "Escherichia coli",
      "Drosophila melanogaster"
    ],
    "correctIndex": 0,
    "solutionSteps": [
      "Herbert Taylor and colleagues grew root tip seedlings of Vicia faba (faba beans) in medium containing radioactive ^3H-thymidine.",
      "Autoradiography revealed that newly replicated chromatids distribution confirmed semiconservative replication of chromosomal DNA in eukaryotes."
    ],
    "hinglishMentorNote": "Taylor ne Vicia faba (faba beans) par radioactive thymidine use karke semiconservative replication prove kiya tha. Isliye Option (A) bilkul sahi answer hai.",
    "shortcutTrick": "Taylor = Vicia faba (^3H-thymidine)."
  },
  {
    "id": "rp-neet06-q148",
    "track": "NEET",
    "subject": "Biology",
    "chapterId": "neet-set06-148",
    "chapterName": "Microbes - Secondary Sewage Biological BOD",
    "ncertRef": "NCERT 2026-27 (Microbes - Secondary Sewage Biological BOD)",
    "yearTag": "NEET 2021",
    "format": "MCQ",
    "difficulty": "Easy",
    "prompt": "Secondary treatment of municipal sewage is fundamentally a biological process where aerobic microbial flocs oxidize organic matter in aeration tanks, significantly reducing the:",
    "options": [
      "Biochemical Oxygen Demand (BOD) of the sewage effluent",
      "Chemical toxicity only",
      "Pathogen count to zero immediately",
      "Water volume"
    ],
    "correctIndex": 0,
    "solutionSteps": [
      "Effluent from primary settling tanks is passed into large aeration tanks constantly agitated with air.",
      "Vigorous aerobic microbes form flocs (masses of bacteria associated with fungal filaments), consuming organic matter and reducing BOD.",
      "Lower BOD indicates cleaner water."
    ],
    "hinglishMentorNote": "Secondary sewage treatment biological treatment hota hai jisme aerobic flocs BOD ko drastically kam kar dete hain. Isliye Option (A) bilkul sahi answer hai.",
    "shortcutTrick": "Secondary treatment = Biological reduction of BOD."
  },
  {
    "id": "rp-neet06-q149",
    "track": "NEET",
    "subject": "Biology",
    "chapterId": "neet-set06-149",
    "chapterName": "Biotechnology - Cry Genes Specificity",
    "ncertRef": "NCERT 2026-27 (Biotechnology - Cry Genes Specificity)",
    "yearTag": "NEET 2022",
    "format": "MCQ",
    "difficulty": "Moderate",
    "prompt": "In genetically modified Bt crops, the crystal protein genes CryIAc and CryIIAb control bollworms, whereas CryIAb controls:",
    "options": [
      "Corn borer",
      "Root nematode",
      "Aphids",
      "Fruit fly"
    ],
    "correctIndex": 0,
    "solutionSteps": [
      "Cry proteins are coded by specific cry genes from Bacillus thuringiensis.",
      "CryIAc and CryIIAb specifically target and kill cotton bollworms.",
      "CryIAb specifically controls the corn borer."
    ],
    "hinglishMentorNote": "CryIAc aur CryIIAb cotton bollworm ko control karte hain; CryIAb corn borer ko control karta hai. Isliye Option (A) bilkul sahi answer hai.",
    "shortcutTrick": "CryIAc & CryIIAb = Cotton bollworm; CryIAb = Corn borer."
  },
  {
    "id": "rp-neet06-q150",
    "track": "NEET",
    "subject": "Biology",
    "chapterId": "neet-set06-150",
    "chapterName": "Ecology - Sacred Groves in India",
    "ncertRef": "NCERT 2026-27 (Ecology - Sacred Groves in India)",
    "yearTag": "NEET 2020",
    "format": "MCQ",
    "difficulty": "Tough",
    "prompt": "Sacred groves (e.g. Khasi and Jaintia Hills in Meghalaya, Aravalli Hills in Rajasthan, Western Ghats in Karnataka) are traditional forest tracts preserved for biodiversity because:",
    "options": [
      "Religious and cultural traditions protect all trees and wildlife, allowing no hunting or wood cutting",
      "They are managed exclusively by commercial timber industries",
      "They are artificial botanical gardens",
      "They contain only genetically engineered plants"
    ],
    "correctIndex": 0,
    "solutionSteps": [
      "Sacred groves are tracts of pristine virgin forest dedicated to local deities and protected by indigenous communities through religious veneration.",
      "They serve as in-situ refugia for numerous rare, endemic, and threatened plant species that have become extinct elsewhere."
    ],
    "hinglishMentorNote": "Sacred groves traditional religious beliefs ke zariye pristine forest aur wildlife ko protect karte hain. Isliye Option (A) bilkul sahi answer hai.",
    "shortcutTrick": "Sacred groves = Cultural in-situ biodiversity refugia."
  },
  {
    "id": "rp-neet06-q151",
    "track": "NEET",
    "subject": "Biology",
    "chapterId": "neet-set06-151",
    "chapterName": "Animal Kingdom - Metagenesis in Obelia",
    "ncertRef": "NCERT 2026-27 (Animal Kingdom - Metagenesis in Obelia)",
    "yearTag": "NEET 2020",
    "format": "MCQ",
    "difficulty": "Easy",
    "prompt": "Alternation of generation (metagenesis) where the asexual polyp generation reproduces medusae asexually and medusae reproduce polyps sexually is exhibited by:",
    "options": [
      "Obelia (a marine cnidarian)",
      "Hydra",
      "Aurelia (Jellyfish)",
      "Adamsia"
    ],
    "correctIndex": 0,
    "solutionSteps": [
      "In cnidarians like Obelia, the sessile, cylindrical polyp stage buds off free-swimming sexual medusae asexually.",
      "Medusae produce gametes sexually which fuse into planula larvae that develop into polyps (Metagenesis)."
    ],
    "hinglishMentorNote": "Metagenesis (polyp asexually medusa banata hai, medusa sexually polyp) Obelia me hota hai. Isliye Option (A) bilkul sahi answer hai.",
    "shortcutTrick": "Metagenesis = Obelia."
  },
  {
    "id": "rp-neet06-q152",
    "track": "NEET",
    "subject": "Biology",
    "chapterId": "neet-set06-152",
    "chapterName": "Animal Kingdom - Pseudocoelomate Aschelminthes",
    "ncertRef": "NCERT 2026-27 (Animal Kingdom - Pseudocoelomate Aschelminthes)",
    "yearTag": "NEET 2021",
    "format": "MCQ",
    "difficulty": "Moderate",
    "prompt": "Which of the following animal phyla possesses a pseudocoelom, where the body cavity is not lined by mesoderm but instead mesoderm is scattered in pouches between ectoderm and endoderm?",
    "options": [
      "Aschelminthes (Roundworms, e.g. Ascaris, Wuchereria)",
      "Platyhelminthes",
      "Annelida",
      "Arthropoda"
    ],
    "correctIndex": 0,
    "solutionSteps": [
      "Platyhelminthes are acoelomates (no body cavity).",
      "Aschelminthes are pseudocoelomates (persistent blastocoel with scattered mesodermal pouches).",
      "Annelids and higher phyla are true coelomates (eucoelomates lined with mesodermal peritoneum)."
    ],
    "hinglishMentorNote": "Pseudocoelomate phylum sirf Aschelminthes (roundworms jaise Ascaris) hota hai. Isliye Option (A) bilkul sahi answer hai.",
    "shortcutTrick": "Pseudocoelomate = Aschelminthes (Ascaris)."
  },
  {
    "id": "rp-neet06-q153",
    "track": "NEET",
    "subject": "Biology",
    "chapterId": "neet-set06-153",
    "chapterName": "Animal Kingdom - Hemichordata Body Tripartite",
    "ncertRef": "NCERT 2026-27 (Animal Kingdom - Hemichordata Body Tripartite)",
    "yearTag": "NEET 2022",
    "format": "MCQ",
    "difficulty": "Tough",
    "prompt": "The cylindrical body of a hemichordate (e.g. Balanoglossus / Tongue worm) is anatomically divided into three distinct regions:",
    "options": [
      "Anterior proboscis, middle collar, and long trunk",
      "Head, thorax and abdomen",
      "Cephalothorax and abdomen",
      "Head, neck and trunk"
    ],
    "correctIndex": 0,
    "solutionSteps": [
      "Hemichordates are vermiform marine animals with a tripartite body organization:",
      "1. Anterior muscular proboscis;",
      "2. Short collar;",
      "3. Elongated posterior trunk with branchial gill slits."
    ],
    "hinglishMentorNote": "Hemichordata ki body Proboscis, Collar aur Trunk me divided hoti hai. Isliye Option (A) bilkul sahi answer hai.",
    "shortcutTrick": "Hemichordata body = Proboscis, Collar, Trunk."
  },
  {
    "id": "rp-neet06-q154",
    "track": "NEET",
    "subject": "Biology",
    "chapterId": "neet-set06-154",
    "chapterName": "Structural Organisation - Compound Epithelium Protection",
    "ncertRef": "NCERT 2026-27 (Structural Organisation - Compound Epithelium Protection)",
    "yearTag": "NEET 2020",
    "format": "MCQ",
    "difficulty": "Easy",
    "prompt": "Compound (stratified) epithelium consists of multiple layers of cells. Because of its thickness, its primary function is:",
    "options": [
      "Providing protection against mechanical and chemical stress (e.g. skin epidermis, lining of buccal cavity and pharynx)",
      "Active secretion and absorption of nutrients",
      "Diffusion of respiratory gases",
      "Ciliary movement of particles"
    ],
    "correctIndex": 0,
    "solutionSteps": [
      "Compound epithelium has multiple layers of cells, rendering it impermeable to passive diffusion and poor for secretion.",
      "Its primary role is protecting underlying tissues against mechanical abrasions, chemical irritations, and bacterial entry (e.g. dry skin surface, moist lining of buccal cavity and esophagus)."
    ],
    "hinglishMentorNote": "Compound stratified epithelium multiple layers ki wajah se Mechanical aur chemical stress se Protection deta hai. Isliye Option (A) bilkul sahi answer hai.",
    "shortcutTrick": "Compound epithelium = Mechanical protection."
  },
  {
    "id": "rp-neet06-q155",
    "track": "NEET",
    "subject": "Biology",
    "chapterId": "neet-set06-155",
    "chapterName": "Structural Organisation - Areolar Connective Framework",
    "ncertRef": "NCERT 2026-27 (Structural Organisation - Areolar Connective Framework)",
    "yearTag": "NEET 2021",
    "format": "MCQ",
    "difficulty": "Moderate",
    "prompt": "Loose areolar connective tissue present beneath the skin serves primarily as a:",
    "options": [
      "Support framework for overlying epithelium containing fibroblasts, macrophages, and mast cells",
      "Hard non-flexible framework for locomotion",
      "Primary storage site of glycogen",
      "Site of antibody synthesis exclusively"
    ],
    "correctIndex": 0,
    "solutionSteps": [
      "Areolar connective tissue is widely distributed beneath skin and between organs.",
      "It consists of a loose meshwork of collagen and elastin fibers containing fibroblasts (secreting fibers), macrophages (phagocytic), and mast cells, acting as a supportive bedding for epithelial tissues."
    ],
    "hinglishMentorNote": "Areolar tissue epithelium ke neeche support framework banata hai (fibroblasts, macrophages, mast cells). Isliye Option (A) bilkul sahi answer hai.",
    "shortcutTrick": "Areolar tissue = Support framework for epithelium."
  },
  {
    "id": "rp-neet06-q156",
    "track": "NEET",
    "subject": "Biology",
    "chapterId": "neet-set06-156",
    "chapterName": "Breathing - Residual Volume Spirometer",
    "ncertRef": "NCERT 2026-27 (Breathing - Residual Volume Spirometer)",
    "yearTag": "NEET 2022",
    "format": "MCQ",
    "difficulty": "Tough",
    "prompt": "The volume of air remaining in the human lungs even after the most forceful expiration is the Residual Volume (RV ~1100 to 1200 mL). RV is unique because it:",
    "options": [
      "CANNOT be measured directly using a simple spirometer",
      "Is completely expelled during vigorous exercise",
      "Equals the tidal volume",
      "Is zero at sea level"
    ],
    "correctIndex": 0,
    "solutionSteps": [
      "A spirometer measures only the volume of air moved into or out of the lungs.",
      "Because Residual Volume (RV) never leaves the respiratory passages, it cannot be exhaled into a spirometer and must be calculated using helium dilution or body plethysmography.",
      "Capacities containing RV (FRC and TLC) also cannot be measured by simple spirometry."
    ],
    "hinglishMentorNote": "Residual Volume (RV) lungs me hamesha bacha rehta hai, isliye ise direct simple spirometer se measure nahi kar sakte. Isliye Option (A) bilkul sahi answer hai.",
    "shortcutTrick": "RV cannot be measured by spirometer."
  },
  {
    "id": "rp-neet06-q157",
    "track": "NEET",
    "subject": "Biology",
    "chapterId": "neet-set06-157",
    "chapterName": "Breathing - Total Lung Capacity Equation",
    "ncertRef": "NCERT 2026-27 (Breathing - Total Lung Capacity Equation)",
    "yearTag": "NEET 2020",
    "format": "MCQ",
    "difficulty": "Easy",
    "prompt": "Total Lung Capacity (TLC), the total volume of air accommodated in the lungs at the end of a maximum forced inspiration, is equal to:",
    "options": [
      "Vital Capacity + Residual Volume (VC + RV)",
      "Tidal Volume + Expiratory Reserve Volume",
      "Inspiratory Capacity + Functional Residual Capacity - RV",
      "Vital Capacity - Residual Volume"
    ],
    "correctIndex": 0,
    "solutionSteps": [
      "Total Lung Capacity encompasses all four pulmonary volumes: TLC = TV + IRV + ERV + RV.",
      "Since Vital Capacity VC = TV + IRV + ERV, TLC = VC + RV (~5800 mL in healthy males)."
    ],
    "hinglishMentorNote": "Total Lung Capacity = Vital Capacity + Residual Volume (VC + RV). Isliye Option (A) bilkul sahi answer hai.",
    "shortcutTrick": "TLC = VC + RV."
  },
  {
    "id": "rp-neet06-q158",
    "track": "NEET",
    "subject": "Biology",
    "chapterId": "neet-set06-158",
    "chapterName": "Circulation - Myogenic Heart Auto-rhythmicity",
    "ncertRef": "NCERT 2026-27 (Circulation - Myogenic Heart Auto-rhythmicity)",
    "yearTag": "NEET 2021",
    "format": "MCQ",
    "difficulty": "Moderate",
    "prompt": "The human heart is described as \"myogenic\" because:",
    "options": [
      "Its normal rhythmic beating is initiated intrinsically by specialized modified cardiac muscle tissue (nodal tissue / SA node)",
      "It is stimulated exclusively by motor nerves from the brain",
      "It contains skeletal muscle fibers",
      "It requires blood flow to beat"
    ],
    "correctIndex": 0,
    "solutionSteps": [
      "Unlike neurogenic hearts (in annelids and arthropods) where neural impulses from ganglia are required for contraction, the human heart contains auto-rhythmic nodal tissue (SA and AV nodes).",
      "Action potentials originate intrinsically within cardiac musculature without nerve stimulation (myogenic heart)."
    ],
    "hinglishMentorNote": "Human heart Myogenic hota hai kyunki iski beating intrinsic nodal tissue (SA node) start karta hai bina nerve signal ke. Isliye Option (A) bilkul sahi answer hai.",
    "shortcutTrick": "Human heart = Myogenic (self-excitable nodal tissue)."
  },
  {
    "id": "rp-neet06-q159",
    "track": "NEET",
    "subject": "Biology",
    "chapterId": "neet-set06-159",
    "chapterName": "Circulation - Heparin Natural Anticoagulant",
    "ncertRef": "NCERT 2026-27 (Circulation - Heparin Natural Anticoagulant)",
    "yearTag": "NEET 2023",
    "format": "MCQ",
    "difficulty": "Tough",
    "prompt": "In the human circulatory system, intravascular clotting (thrombosis) of blood inside healthy vessels is prevented primarily by the natural anticoagulant:",
    "options": [
      "Heparin (secreted by mast cells and basophils)",
      "Fibrinogen",
      "Prothrombin",
      "Calcium ions"
    ],
    "correctIndex": 0,
    "solutionSteps": [
      "Heparin is a sulfated glycosaminoglycan synthesized by mast cells and basophil granulocytes.",
      "It binds to antithrombin III, vastly accelerating its inactivation of thrombin and factor Xa, thereby preventing blood from clotting inside normal blood vessels."
    ],
    "hinglishMentorNote": "Blood vessels ke andar blood clot hone se rokne wala natural anticoagulant Heparin hai. Isliye Option (A) bilkul sahi answer hai.",
    "shortcutTrick": "Natural anticoagulant in blood = Heparin."
  },
  {
    "id": "rp-neet06-q160",
    "track": "NEET",
    "subject": "Biology",
    "chapterId": "neet-set06-160",
    "chapterName": "Excretion - Counter Current Osmolarity Gradient",
    "ncertRef": "NCERT 2026-27 (Excretion - Counter Current Osmolarity Gradient)",
    "yearTag": "NEET 2020",
    "format": "MCQ",
    "difficulty": "Easy",
    "prompt": "In the mammalian kidney, the counter-current multiplier mechanism between Henle loop and vasa recta creates an increasing medullary osmolarity gradient from:",
    "options": [
      "300 mOsm/L in the renal cortex to 1200 mOsm/L in the inner medulla",
      "1200 mOsm/L in cortex to 300 mOsm/L in medulla",
      "300 mOsm/L uniformly throughout",
      "100 mOsm/L to 400 mOsm/L"
    ],
    "correctIndex": 0,
    "solutionSteps": [
      "The osmolarity of interstitial fluid in the renal cortex is isotonic to plasma (~300 mOsm/L).",
      "Due to counter-current multiplication and urea recycling, osmolarity increases progressively through the outer medulla to approximately 1200 mOsm/L in the deep inner medulla near renal papilla."
    ],
    "hinglishMentorNote": "Kidney me osmolarity cortex me 300 mOsm/L se lekar inner medulla me 1200 mOsm/L tak badhti hai. Isliye Option (A) bilkul sahi answer hai.",
    "shortcutTrick": "Osmolarity gradient = 300 (cortex) to 1200 mOsm/L (inner medulla)."
  },
  {
    "id": "rp-neet06-q161",
    "track": "NEET",
    "subject": "Biology",
    "chapterId": "neet-set06-161",
    "chapterName": "Excretion - Podocytes Slit Pores Filtration",
    "ncertRef": "NCERT 2026-27 (Excretion - Podocytes Slit Pores Filtration)",
    "yearTag": "NEET 2021",
    "format": "MCQ",
    "difficulty": "Moderate",
    "prompt": "During glomerular ultrafiltration in the nephron, the glomerular filtration membrane consists of three layers: fenestrated capillary endothelium, basement membrane, and:",
    "options": [
      "Podocyte layer of Bowman capsule with filtration slits",
      "Parietal squamous layer of Bowman capsule",
      "PCT brush border",
      "Henle thin limb epithelium"
    ],
    "correctIndex": 0,
    "solutionSteps": [
      "The three filtration layers are:",
      "1. Endothelium of glomerular blood capillaries (fenestrated);",
      "2. Non-cellular acellular basement membrane;",
      "3. Visceral epithelial layer of Bowman capsule consisting of podocytes with pedicels leaving filtration slits (slit pores)."
    ],
    "hinglishMentorNote": "Glomerular filtration membrane me Podocytes ke slit pores crucial third barrier banate hain. Isliye Option (A) bilkul sahi answer hai.",
    "shortcutTrick": "Filtration barrier = Endothelium + Basement membrane + Podocyte slits."
  },
  {
    "id": "rp-neet06-q162",
    "track": "NEET",
    "subject": "Biology",
    "chapterId": "neet-set06-162",
    "chapterName": "Locomotion - Red Muscle Fibers Aerobic",
    "ncertRef": "NCERT 2026-27 (Locomotion - Red Muscle Fibers Aerobic)",
    "yearTag": "NEET 2022",
    "format": "MCQ",
    "difficulty": "Tough",
    "prompt": "Red muscle fibers (slow-twitch fibers) differ from white muscle fibers in possessing:",
    "options": [
      "High myoglobin content, abundant mitochondria, and performing sustained aerobic contractions without fatigue",
      "Low myoglobin and high glycogen for anaerobic bursts",
      "High sarcoplasmic reticulum and few mitochondria",
      "Fast fatigue rate"
    ],
    "correctIndex": 0,
    "solutionSteps": [
      "Red muscle fibers are packed with myoglobin (oxygen-storing pigment) which gives them a dark red appearance.",
      "They contain numerous mitochondria to generate ATP via oxidative phosphorylation, have rich blood capillaries, and can contract continuously for long durations without fatigue (aerobic fibers)."
    ],
    "hinglishMentorNote": "Red muscle fibers me high myoglobin aur abundant mitochondria hote hain, isliye ye bina thake aerobic kaam karte hain. Isliye Option (A) bilkul sahi answer hai.",
    "shortcutTrick": "Red muscle = High myoglobin + Abundant mitochondria (aerobic)."
  },
  {
    "id": "rp-neet06-q163",
    "track": "NEET",
    "subject": "Biology",
    "chapterId": "neet-set06-163",
    "chapterName": "Locomotion - White Muscle Fibers Anaerobic",
    "ncertRef": "NCERT 2026-27 (Locomotion - White Muscle Fibers Anaerobic)",
    "yearTag": "NEET 2020",
    "format": "MCQ",
    "difficulty": "Easy",
    "prompt": "White muscle fibers (fast-twitch fibers) have pale appearance because they contain less myoglobin. They rely primarily on which process for rapid energy during fast bursts of activity?",
    "options": [
      "Anaerobic glycolysis leading to rapid accumulation of lactic acid and fatigue",
      "Aerobic respiration in numerous mitochondria",
      "Direct creatine synthesis only",
      "Beta-oxidation of fatty acids"
    ],
    "correctIndex": 0,
    "solutionSteps": [
      "White fibers have few mitochondria and low myoglobin.",
      "They possess an extensive sarcoplasmic reticulum for rapid Ca^2+ release and depend heavily on anaerobic glycogen breakdown (glycolysis), generating fast powerful contractions but accumulating lactic acid quickly (rapid fatigue)."
    ],
    "hinglishMentorNote": "White muscle fibers me myoglobin kam hota hai aur ye anaerobic glycolysis par depend karte hain (jaldi fatigue ho jaate hain). Isliye Option (A) bilkul sahi answer hai.",
    "shortcutTrick": "White muscle = Anaerobic glycolysis, fast fatigue."
  },
  {
    "id": "rp-neet06-q164",
    "track": "NEET",
    "subject": "Biology",
    "chapterId": "neet-set06-164",
    "chapterName": "Neural Control - Electrical vs Chemical Synapse",
    "ncertRef": "NCERT 2026-27 (Neural Control - Electrical vs Chemical Synapse)",
    "yearTag": "NEET 2021",
    "format": "MCQ",
    "difficulty": "Moderate",
    "prompt": "Transmission of an electrical nerve impulse across an electrical synapse is MUCH FASTER than across a chemical synapse because:",
    "options": [
      "Pre- and post-synaptic neuron membranes are in direct contact via gap junctions with minimal synaptic cleft (~0.2 nm)",
      "Electrical synapses use large amounts of acetylcholine",
      "Neurotransmitter vesicles fuse instantaneously",
      "Electrical synapses lack axon terminals"
    ],
    "correctIndex": 0,
    "solutionSteps": [
      "At electrical synapses, pre- and post-synaptic cell membranes are connected by gap junctions (connexons) with an extremely narrow cleft (~2 nm).",
      "Ionic currents flow directly from one cytoplasm to the next with zero synaptic delay (~0.2 ms delay at chemical synapses)."
    ],
    "hinglishMentorNote": "Electrical synapse me gap junctions se direct current flow hoti hai, isliye ye chemical synapse se kaafi fast hota hai. Isliye Option (A) bilkul sahi answer hai.",
    "shortcutTrick": "Electrical synapse is faster = Direct gap junctions."
  },
  {
    "id": "rp-neet06-q165",
    "track": "NEET",
    "subject": "Biology",
    "chapterId": "neet-set06-165",
    "chapterName": "Neural Control - Brain Meninges Sequence",
    "ncertRef": "NCERT 2026-27 (Neural Control - Brain Meninges Sequence)",
    "yearTag": "NEET 2022",
    "format": "MCQ",
    "difficulty": "Tough",
    "prompt": "The human brain is protected inside the cranium by three cranial meninges. From outside (cranial bone) to inside (brain tissue), the correct order is:",
    "options": [
      "Dura mater -> Arachnoid mater -> Pia mater",
      "Pia mater -> Arachnoid mater -> Dura mater",
      "Dura mater -> Pia mater -> Arachnoid mater",
      "Arachnoid mater -> Dura mater -> Pia mater"
    ],
    "correctIndex": 0,
    "solutionSteps": [
      "1. Dura mater: outermost tough, fibrous, protective layer attached to cranial skull bone.",
      "2. Arachnoid mater: middle delicate web-like non-vascular layer containing CSF in subarachnoid space.",
      "3. Pia mater: innermost ultra-thin, highly vascular membrane closely adhering to brain gyri and sulci (DAP order)."
    ],
    "hinglishMentorNote": "Meninges ka bahar se andar sequence: Dura mater -> Arachnoid mater -> Pia mater (DAP). Isliye Option (A) bilkul sahi answer hai.",
    "shortcutTrick": "Meninges from outer to inner = Dura -> Arachnoid -> Pia (DAP)."
  },
  {
    "id": "rp-neet06-q166",
    "track": "NEET",
    "subject": "Biology",
    "chapterId": "neet-set06-166",
    "chapterName": "Chemical Coordination - Oxytocin Milk Ejection",
    "ncertRef": "NCERT 2026-27 (Chemical Coordination - Oxytocin Milk Ejection)",
    "yearTag": "NEET 2020",
    "format": "MCQ",
    "difficulty": "Easy",
    "prompt": "Which neurohypophysial hormone synthesized by the hypothalamus stimulates vigorous uterine contractions during childbirth and triggers milk ejection (let-down) from mammary glands?",
    "options": [
      "Oxytocin (Pitocin)",
      "Vasopressin (ADH)",
      "Prolactin (PRL)",
      "Progesterone"
    ],
    "correctIndex": 0,
    "solutionSteps": [
      "Oxytocin is synthesized by the paraventricular nucleus of the hypothalamus and stored in posterior pituitary.",
      "It stimulates strong myometrial contractions during parturition (fetal ejection reflex) and stimulates contraction of myoepithelial cells around mammary alveoli to expel milk upon suckling (milk let-down reflex)."
    ],
    "hinglishMentorNote": "Oxytocin childbirth me uterine contraction aur lactation me milk ejection (let-down) karwata hai. Isliye Option (A) bilkul sahi answer hai.",
    "shortcutTrick": "Birth & milk ejection hormone = Oxytocin."
  },
  {
    "id": "rp-neet06-q167",
    "track": "NEET",
    "subject": "Biology",
    "chapterId": "neet-set06-167",
    "chapterName": "Chemical Coordination - Vasopressin ADH Kidney Function",
    "ncertRef": "NCERT 2026-27 (Chemical Coordination - Vasopressin ADH Kidney Function)",
    "yearTag": "NEET 2021",
    "format": "MCQ",
    "difficulty": "Moderate",
    "prompt": "Vasopressin (Anti-Diuretic Hormone, ADH) acts on the distal convoluted tubules and collecting ducts of the nephron to:",
    "options": [
      "Facilitate water reabsorption, producing concentrated hypertonic urine and preventing diuresis",
      "Inhibit water reabsorption to produce copious dilute urine",
      "Increase excretion of sodium ions",
      "Stimulate filtration at glomerulus"
    ],
    "correctIndex": 0,
    "solutionSteps": [
      "When osmoreceptors detect dehydration (high plasma osmolarity), the posterior pituitary releases ADH/vasopressin.",
      "ADH inserts aquaporin-2 water channels into DCT and collecting ducts, maximizing water reabsorption back into blood, conserving body water, and preventing diuresis."
    ],
    "hinglishMentorNote": "ADH (Vasopressin) water reabsorption badhata hai taaki urine concentrated bane aur diuresis ruke. Isliye Option (A) bilkul sahi answer hai.",
    "shortcutTrick": "ADH = Promotes water reabsorption (prevents diuresis)."
  },
  {
    "id": "rp-neet06-q168",
    "track": "NEET",
    "subject": "Biology",
    "chapterId": "neet-set06-168",
    "chapterName": "Chemical Coordination - Pineal Gland Melatonin",
    "ncertRef": "NCERT 2026-27 (Chemical Coordination - Pineal Gland Melatonin)",
    "yearTag": "NEET 2023",
    "format": "MCQ",
    "difficulty": "Tough",
    "prompt": "The pineal gland located on the dorsal side of forebrain secretes the hormone melatonin. Melatonin is essential for regulating:",
    "options": [
      "The 24-hour diurnal rhythm of sleep-wake cycle and body temperature",
      "Blood calcium homeostasis",
      "Carbohydrate metabolism only",
      "Growth of long bones"
    ],
    "correctIndex": 0,
    "solutionSteps": [
      "Melatonin secretion peaks in the dark and is inhibited by light.",
      "It entrains the suprachiasmatic nucleus (SCN) biological clock, maintaining the 24-hour circadian sleep-wake rhythm, body temperature cycle, and immune defense."
    ],
    "hinglishMentorNote": "Pineal gland se nikalne wala Melatonin 24-hour sleep-wake cycle (circadian rhythm) ko regulate karta hai. Isliye Option (A) bilkul sahi answer hai.",
    "shortcutTrick": "Melatonin = 24-hr circadian sleep-wake cycle."
  },
  {
    "id": "rp-neet06-q169",
    "track": "NEET",
    "subject": "Biology",
    "chapterId": "neet-set06-169",
    "chapterName": "Human Reproduction - Spermiogenesis Definition",
    "ncertRef": "NCERT 2026-27 (Human Reproduction - Spermiogenesis Definition)",
    "yearTag": "NEET 2020",
    "format": "MCQ",
    "difficulty": "Easy",
    "prompt": "In the human male testes, the differentiation and morphological transformation of non-motile, circular spermatids into mature flagellated spermatozoa is termed:",
    "options": [
      "Spermiogenesis",
      "Spermiation",
      "Spermatocytogenesis",
      "Capacitation"
    ],
    "correctIndex": 0,
    "solutionSteps": [
      "Spermiogenesis is the morphological metamorphosis of round, non-motile haploid spermatids into elongated, flagellated motile spermatozoa.",
      "Spermiation is the subsequent release of mature sperms from Sertoli cells into the lumen of seminiferous tubules."
    ],
    "hinglishMentorNote": "Spermatids se mature motile sperms banna Spermiogenesis kehlata hai. Isliye Option (A) bilkul sahi answer hai.",
    "shortcutTrick": "Spermatid -> Spermatozoon = Spermiogenesis."
  },
  {
    "id": "rp-neet06-q170",
    "track": "NEET",
    "subject": "Biology",
    "chapterId": "neet-set06-170",
    "chapterName": "Human Reproduction - Capacitation Female Tract",
    "ncertRef": "NCERT 2026-27 (Human Reproduction - Capacitation Female Tract)",
    "yearTag": "NEET 2021",
    "format": "MCQ",
    "difficulty": "Moderate",
    "prompt": "Capacitation of human spermatozoa, which involves physiological changes enabling the acrosome reaction and hyperactivated motility, occurs in the:",
    "options": [
      "Female reproductive tract (uterus and Fallopian tubes)",
      "Epididymis",
      "Vas deferens",
      "Seminiferous tubules"
    ],
    "correctIndex": 0,
    "solutionSteps": [
      "Freshly ejaculated spermatozoa are incapable of fertilizing an ovum.",
      "During their passage through the female reproductive tract (lasting 5-7 hours), uterine secretions remove surface decapacitation factors, cholesterol, and glycoproteins from the sperm acrosomal membrane, an essential activation process called capacitation."
    ],
    "hinglishMentorNote": "Sperm ka Capacitation female reproductive tract (uterus/fallopian tube) ke andar hota hai. Isliye Option (A) bilkul sahi answer hai.",
    "shortcutTrick": "Capacitation occurs in = Female reproductive tract."
  },
  {
    "id": "rp-neet06-q171",
    "track": "NEET",
    "subject": "Biology",
    "chapterId": "neet-set06-171",
    "chapterName": "Human Reproduction - hCG Maintenance of Corpus Luteum",
    "ncertRef": "NCERT 2026-27 (Human Reproduction - hCG Maintenance of Corpus Luteum)",
    "yearTag": "NEET 2022",
    "format": "MCQ",
    "difficulty": "Tough",
    "prompt": "Human Chorionic Gonadotropin (hCG) is a glycoprotein hormone secreted by the trophoblast of the implanting blastocyst. Its primary physiological role is to:",
    "options": [
      "Maintain the corpus luteum and stimulate it to continue secreting progesterone to support pregnancy",
      "Trigger immediate parturition",
      "Stimulate ovulation of second ovum",
      "Degrade the uterine endometrium"
    ],
    "correctIndex": 0,
    "solutionSteps": [
      "hCG acts as an LH analogue, binding to LH receptors on the corpus luteum.",
      "This rescues the corpus luteum from regression, maintaining high secretion of progesterone to keep the endometrium intact for sustaining the pregnancy.",
      "Its presence in maternal urine is the basis of diagnostic home pregnancy test strips."
    ],
    "hinglishMentorNote": "hCG blastocyst ke trophoblast se nikalta hai aur Corpus Luteum ko Progesterone banate rehne ke liye maintain karta hai. Isliye Option (A) bilkul sahi answer hai.",
    "shortcutTrick": "hCG = Maintains corpus luteum for progesterone secretion."
  },
  {
    "id": "rp-neet06-q172",
    "track": "NEET",
    "subject": "Biology",
    "chapterId": "neet-set06-172",
    "chapterName": "Reproductive Health - PNDT Act Amniocentesis Ban",
    "ncertRef": "NCERT 2026-27 (Reproductive Health - PNDT Act Amniocentesis Ban)",
    "yearTag": "NEET 2020",
    "format": "MCQ",
    "difficulty": "Easy",
    "prompt": "A statutory ban on amniocentesis for prenatal sex determination was imposed in India under the Pre-Conception and Pre-Natal Diagnostic Techniques (PNDT) Act primarily to:",
    "options": [
      "Prevent female feticide and check declining child sex ratio",
      "Prevent genetic disorders",
      "Stop population growth",
      "Ban all prenatal tests"
    ],
    "correctIndex": 0,
    "solutionSteps": [
      "Amniocentesis was originally introduced as a clinical tool to detect fetal chromosomal abnormalities (e.g. Down syndrome).",
      "However, rampant misuse for prenatal sex identification followed by selective abortion of female fetuses led to severe distortion of the sex ratio, necessitating a strict legal ban on sex determination."
    ],
    "hinglishMentorNote": "Amniocentesis par statutory ban female feticide ko rokne ke liye lagaya gaya hai. Isliye Option (A) bilkul sahi answer hai.",
    "shortcutTrick": "Amniocentesis ban = Checks female feticide."
  },
  {
    "id": "rp-neet06-q173",
    "track": "NEET",
    "subject": "Biology",
    "chapterId": "neet-set06-173",
    "chapterName": "Reproductive Health - GIFT Procedure",
    "ncertRef": "NCERT 2026-27 (Reproductive Health - GIFT Procedure)",
    "yearTag": "NEET 2021",
    "format": "MCQ",
    "difficulty": "Moderate",
    "prompt": "In Assisted Reproductive Technologies (ART), Gamete Intra-Fallopian Transfer (GIFT) is recommended for an infertile couple when the female:",
    "options": [
      "Cannot produce viable ova but can provide a suitable internal environment for fertilization and embryonic development",
      "Has blocked Fallopian tubes bilaterally",
      "Has complete ovarian failure and absent uterus",
      "Has high anti-sperm antibodies in uterus"
    ],
    "correctIndex": 0,
    "solutionSteps": [
      "GIFT involves collecting an ovum from a donor and transferring it along with partner sperms directly into the ampullary region of the recipient Fallopian tube.",
      "It requires at least one healthy, patent Fallopian tube and a receptive uterus in a woman who fails to ovulate naturally."
    ],
    "hinglishMentorNote": "GIFT un females ke liye hota hai jo ovum produce nahi kar sakti lekin unka Fallopian tube aur uterus fit hota hai. Isliye Option (A) bilkul sahi answer hai.",
    "shortcutTrick": "Cannot produce ova + Healthy tube = GIFT."
  },
  {
    "id": "rp-neet06-q174",
    "track": "NEET",
    "subject": "Biology",
    "chapterId": "neet-set06-174",
    "chapterName": "Evolution - Chemical Evolution Oparin Haldane",
    "ncertRef": "NCERT 2026-27 (Evolution - Chemical Evolution Oparin Haldane)",
    "yearTag": "NEET 2022",
    "format": "MCQ",
    "difficulty": "Tough",
    "prompt": "The Oparin-Haldane theory of the origin of life proposes that the first primitive living cells arose by spontaneous chemical evolution from:",
    "options": [
      "Pre-existing non-living organic molecules (RNA, proteins, lipids) in reducing primordial atmosphere",
      "Living spores arriving from outer space (panspermia)",
      "Decaying inorganic mud directly",
      "Spontaneous generation in boiled broth"
    ],
    "correctIndex": 0,
    "solutionSteps": [
      "Oparin of Russia and Haldane of England independently hypothesized that chemical evolution preceded biological evolution.",
      "In the hot reducing primordial prebiotic ocean without free O2, energy from UV and lightning converted simple gases (CH4, NH3, H2, H2O) into complex organic polymers (amino acids, sugars, nucleotides), eventually forming protobionts."
    ],
    "hinglishMentorNote": "Oparin-Haldane theory: Pehle chemical evolution hua non-living organic molecules se reducing atmosphere me. Isliye Option (A) bilkul sahi answer hai.",
    "shortcutTrick": "Chemical evolution = Non-living organic molecules in reducing atmosphere."
  },
  {
    "id": "rp-neet06-q175",
    "track": "NEET",
    "subject": "Biology",
    "chapterId": "neet-set06-175",
    "chapterName": "Evolution - Ramapithecus vs Dryopithecus",
    "ncertRef": "NCERT 2026-27 (Evolution - Ramapithecus vs Dryopithecus)",
    "yearTag": "NEET 2020",
    "format": "MCQ",
    "difficulty": "Easy",
    "prompt": "Fossils of hominids dating back to about 15 million years ago indicate that Dryopithecus and Ramapithecus were living. Between them, Ramapithecus was distinctly:",
    "options": [
      "More man-like and walked more erect, whereas Dryopithecus was more ape-like",
      "More ape-like with arms longer than legs",
      "Purely carnivorous with 1400 cc brain",
      "Identical to modern humans"
    ],
    "correctIndex": 0,
    "solutionSteps": [
      "About 15 mya, primates called Dryopithecus and Ramapithecus were existing.",
      "They were hairy and walked like gorillas and chimpanzees.",
      "Ramapithecus was more man-like with parabolic dental arcade and smaller canines, while Dryopithecus was more ape-like."
    ],
    "hinglishMentorNote": "Ramapithecus more man-like tha aur Dryopithecus more ape-like tha (15 mya). Isliye Option (A) bilkul sahi answer hai.",
    "shortcutTrick": "Ramapithecus = Man-like; Dryopithecus = Ape-like."
  },
  {
    "id": "rp-neet06-q176",
    "track": "NEET",
    "subject": "Biology",
    "chapterId": "neet-set06-176",
    "chapterName": "Evolution - Homo Erectus Cranial Capacity",
    "ncertRef": "NCERT 2026-27 (Evolution - Homo Erectus Cranial Capacity)",
    "yearTag": "NEET 2021",
    "format": "MCQ",
    "difficulty": "Moderate",
    "prompt": "Fossil evidence of Homo erectus discovered in Java in 1891 reveals that they lived about 1.5 million years ago and possessed a cranial capacity of approximately:",
    "options": [
      "900 cc and probably ate meat",
      "650 to 800 cc and ate only fruit",
      "1400 cc and buried their dead",
      "450 cc"
    ],
    "correctIndex": 0,
    "solutionSteps": [
      "Homo erectus fossils found in Java show a brain capacity of approximately 900 cc.",
      "They walked fully erect, used sophisticated Acheulean stone tools, and archaeological evidence indicates they probably ate meat.",
      "(Homo habilis had 650-800 cc and did not eat meat; Neanderthal man had 1400 cc)."
    ],
    "hinglishMentorNote": "Homo erectus ka cranial capacity 900 cc tha aur wo meat khate the (Java man, 1.5 mya). Isliye Option (A) bilkul sahi answer hai.",
    "shortcutTrick": "Homo erectus = 900 cc, ate meat."
  },
  {
    "id": "rp-neet06-q177",
    "track": "NEET",
    "subject": "Biology",
    "chapterId": "neet-set06-177",
    "chapterName": "Human Health - Metastasis Malignant Tumors",
    "ncertRef": "NCERT 2026-27 (Human Health - Metastasis Malignant Tumors)",
    "yearTag": "NEET 2022",
    "format": "MCQ",
    "difficulty": "Tough",
    "prompt": "The most dreaded and dangerous characteristic feature of malignant neoplasms (cancerous tumors) is metastasis, which refers to the:",
    "options": [
      "Detachment of cancerous cells that travel through blood and lymph to establish secondary tumors in distant organs",
      "Encapsulation of tumor cells in fibrous tissue",
      "Slow localized growth without invasion",
      "Inability to divide without growth factors"
    ],
    "correctIndex": 0,
    "solutionSteps": [
      "Malignant tumors invade and damage surrounding normal tissues.",
      "Cancer cells slough off from the primary tumor mass, enter blood vessels or lymphatics, lodge in distant tissues, and proliferate into secondary tumors.",
      "This property of metastasis is the primary cause of cancer lethality."
    ],
    "hinglishMentorNote": "Metastasis malignant tumors ka sabse dangerous feature hai jisme cancer cells doosre organs me failte hain. Isliye Option (A) bilkul sahi answer hai.",
    "shortcutTrick": "Metastasis = Spread of cancer cells to distant sites."
  },
  {
    "id": "rp-neet06-q178",
    "track": "NEET",
    "subject": "Biology",
    "chapterId": "neet-set06-178",
    "chapterName": "Human Health - Alpha Interferon Biological Modifier",
    "ncertRef": "NCERT 2026-27 (Human Health - Alpha Interferon Biological Modifier)",
    "yearTag": "NEET 2020",
    "format": "MCQ",
    "difficulty": "Easy",
    "prompt": "Tumor cells often avoid detection and destruction by the immune system. Cancer patients are administered alpha-interferon as a biological response modifier to:",
    "options": [
      "Activate their immune system and stimulate destruction of tumors",
      "Kill cancer cells directly by DNA alkylation",
      "Inhibit blood supply to tumors exclusively",
      "Prevent secondary infections by fungi"
    ],
    "correctIndex": 0,
    "solutionSteps": [
      "Alpha-interferons are glycoproteins that act as biological response modifiers.",
      "They stimulate natural killer (NK) cells, cytotoxic T-lymphocytes, and macrophages, enhancing the patient own immune surveillance to recognize and destroy transformed tumor cells."
    ],
    "hinglishMentorNote": "Alpha-interferon biological response modifier hai jo patient ke immune system ko activate karta hai cancer se ladne ke liye. Isliye Option (A) bilkul sahi answer hai.",
    "shortcutTrick": "Alpha-interferon = Biological response modifier activating immunity."
  },
  {
    "id": "rp-neet06-q179",
    "track": "NEET",
    "subject": "Biology",
    "chapterId": "neet-set06-179",
    "chapterName": "Human Health - Cannabinoids Brain Receptors",
    "ncertRef": "NCERT 2026-27 (Human Health - Cannabinoids Brain Receptors)",
    "yearTag": "NEET 2021",
    "format": "MCQ",
    "difficulty": "Moderate",
    "prompt": "Cannabinoids (e.g. marijuana, hashish, charas, ganja) extracted from the inflorescence of Cannabis sativa interact with specific cannabinoid receptors located principally in the:",
    "options": [
      "Brain (affecting the central nervous and cardiovascular systems)",
      "Gastrointestinal tract only",
      "Neuromuscular junctions",
      "Lungs alveoli exclusively"
    ],
    "correctIndex": 0,
    "solutionSteps": [
      "Cannabinoids interact with CB1 and CB2 cannabinoid receptors present primarily in the brain.",
      "Inhalation or ingestion affects perception, mood, and produces marked effects on the cardiovascular system (e.g. tachycardia)."
    ],
    "hinglishMentorNote": "Cannabinoid receptors brain me hote hain aur ye cardiovascular system ko bhi affect karte hain. Isliye Option (A) bilkul sahi answer hai.",
    "shortcutTrick": "Cannabinoid receptors = Brain (affects cardiovascular system)."
  },
  {
    "id": "rp-neet06-q180",
    "track": "NEET",
    "subject": "Biology",
    "chapterId": "neet-set06-180",
    "chapterName": "Biotech Applications - RNAi Eukaryotic Cellular Defense",
    "ncertRef": "NCERT 2026-27 (Biotech Applications - RNAi Eukaryotic Cellular Defense)",
    "yearTag": "NEET 2022",
    "format": "MCQ",
    "difficulty": "Tough",
    "prompt": "RNA interference (RNAi) is a natural gene-silencing mechanism that operates in ALL eukaryotic organisms as a method of:",
    "options": [
      "Cellular defense against viral infections and transposable genetic elements (transposons)",
      "DNA repair",
      "Protein degradation in lysosomes",
      "Transcription activation"
    ],
    "correctIndex": 0,
    "solutionSteps": [
      "RNAi is an evolutionarily conserved cellular defense mechanism in all eukaryotes.",
      "It detects foreign double-stranded RNA (from RNA viruses or retrotransposons) and uses Dicer and RISC to sequence-specifically cleave and silence homologous mRNA, preventing viral replication."
    ],
    "hinglishMentorNote": "RNAi saare eukaryotes me cellular defense ka natural mechanism hota hai viral infection ke against. Isliye Option (A) bilkul sahi answer hai.",
    "shortcutTrick": "RNAi = Cellular defense in all eukaryotes."
  },
  {
    "id": "rp-neet06-q181",
    "track": "NEET",
    "subject": "Biology",
    "chapterId": "neet-set06-181",
    "chapterName": "Biotech Applications - ELISA Antigen Antibody Diagnostic",
    "ncertRef": "NCERT 2026-27 (Biotech Applications - ELISA Antigen Antibody Diagnostic)",
    "yearTag": "NEET 2020",
    "format": "MCQ",
    "difficulty": "Easy",
    "prompt": "The diagnostic technique Enzyme-Linked Immunosorbent Assay (ELISA) is widely employed for early clinical diagnosis of infectious diseases based on the fundamental principle of:",
    "options": [
      "Antigen-antibody interaction using enzyme-conjugated antibodies",
      "DNA sequencing by dideoxy method",
      "Gel electrophoresis of RNA",
      "Radioactive decay of isotopes"
    ],
    "correctIndex": 0,
    "solutionSteps": [
      "ELISA is an immunological assay that detects either specific antigens (pathogen proteins) or host antibodies synthesized in response to infection.",
      "Binding is visualized and quantified by an enzyme-catalyzed colorimetric reaction (e.g. horseradish peroxidase)."
    ],
    "hinglishMentorNote": "ELISA ka basic principle Antigen-Antibody interaction par based hota hai. Isliye Option (A) bilkul sahi answer hai.",
    "shortcutTrick": "ELISA = Antigen-antibody interaction."
  },
  {
    "id": "rp-neet06-q182",
    "track": "NEET",
    "subject": "Biology",
    "chapterId": "neet-set06-182",
    "chapterName": "Animal Kingdom - Cyclostomata Jawless Sucking",
    "ncertRef": "NCERT 2026-27 (Animal Kingdom - Cyclostomata Jawless Sucking)",
    "yearTag": "NEET 2021",
    "format": "MCQ",
    "difficulty": "Moderate",
    "prompt": "Living jawless vertebrates of class Cyclostomata (e.g. Petromyzon / Lamprey) differ from gnathostomes in possessing:",
    "options": [
      "A circular sucking mouth without jaws, 6 to 15 pairs of gill slits, and lacking paired fins and scales",
      "Jaws with homodont teeth and placoid scales",
      "Operculum covering 4 pairs of gills",
      "Bony endoskeleton with swim bladder"
    ],
    "correctIndex": 0,
    "solutionSteps": [
      "Cyclostomes are primitive ectoparasitic jawless vertebrates.",
      "They have an elongated body devoid of scales and paired fins, 6-15 pairs of gill slits, a circular sucking mouth without jaws, and a persistent cartilaginous notochord and cranium."
    ],
    "hinglishMentorNote": "Cyclostomes me circular sucking mouth hota hai bina jaws ke, scales aur paired fins absent hote hain. Isliye Option (A) bilkul sahi answer hai.",
    "shortcutTrick": "Cyclostomes = Jawless, circular sucking mouth, no scales."
  },
  {
    "id": "rp-neet06-q183",
    "track": "NEET",
    "subject": "Biology",
    "chapterId": "neet-set06-183",
    "chapterName": "Structural Organisation - Tendons Muscle to Bone",
    "ncertRef": "NCERT 2026-27 (Structural Organisation - Tendons Muscle to Bone)",
    "yearTag": "NEET 2022",
    "format": "MCQ",
    "difficulty": "Tough",
    "prompt": "In human musculoskeletal anatomy, a tough cord of dense regular connective tissue that attaches a skeletal muscle to a bone is called a:",
    "options": [
      "Tendon",
      "Ligament",
      "Cartilage",
      "Fascia"
    ],
    "correctIndex": 0,
    "solutionSteps": [
      "Tendons attach skeletal muscles to bones, made of dense regular connective tissue with parallel collagen fibers.",
      "Ligaments connect bones to other bones."
    ],
    "hinglishMentorNote": "Muscle ko bone se jodne wala dense regular tissue Tendon kehlata hai (Bone to bone = Ligament). Isliye Option (A) bilkul sahi answer hai.",
    "shortcutTrick": "Muscle to Bone = Tendon; Bone to Bone = Ligament."
  },
  {
    "id": "rp-neet06-q184",
    "track": "NEET",
    "subject": "Biology",
    "chapterId": "neet-set06-184",
    "chapterName": "Breathing - Carbon Monoxide Carboxyhemoglobin Poisoning",
    "ncertRef": "NCERT 2026-27 (Breathing - Carbon Monoxide Carboxyhemoglobin Poisoning)",
    "yearTag": "NEET 2020",
    "format": "MCQ",
    "difficulty": "Easy",
    "prompt": "Carbon monoxide (CO) is a deadly poison when inhaled because its affinity for hemoglobin is approximately 250 times GREATER than that of oxygen, forming a stable compound called:",
    "options": [
      "Carboxyhemoglobin, which prevents oxygen transport to tissues",
      "Carbamino-hemoglobin",
      "Oxyhemoglobin",
      "Methemoglobin"
    ],
    "correctIndex": 0,
    "solutionSteps": [
      "Carbon monoxide binds tightly to the heme iron of hemoglobin to form carboxyhemoglobin.",
      "Because its affinity is ~250 times higher than O2, even low concentrations of CO displace oxygen and lock hemoglobin in a high-affinity conformation, blocking O2 release and causing systemic asphyxiation."
    ],
    "hinglishMentorNote": "CO hemoglobin se 250 guna tezi se bind karke Carboxyhemoglobin banata hai aur oxygen supply band kar deta hai. Isliye Option (A) bilkul sahi answer hai.",
    "shortcutTrick": "CO + Hemoglobin = Carboxyhemoglobin (blocks O2)."
  },
  {
    "id": "rp-neet06-q185",
    "track": "NEET",
    "subject": "Biology",
    "chapterId": "neet-set06-185",
    "chapterName": "Circulation - Stroke Volume Definition",
    "ncertRef": "NCERT 2026-27 (Circulation - Stroke Volume Definition)",
    "yearTag": "NEET 2021",
    "format": "MCQ",
    "difficulty": "Moderate",
    "prompt": "During each cardiac cycle, the volume of blood pumped out by each ventricle into the aorta or pulmonary artery is called the stroke volume, which in a resting adult is approximately:",
    "options": [
      "70 mL (giving a cardiac output of ~5 L/min)",
      "500 mL",
      "150 mL",
      "20 mL"
    ],
    "correctIndex": 0,
    "solutionSteps": [
      "Stroke volume = End Diastolic Volume (EDV ~120 mL) - End Systolic Volume (ESV ~50 mL) = ~70 mL.",
      "Cardiac Output = Stroke Volume * Heart Rate = 70 mL * 72 beats/min ~= 5040 mL/min ~= 5 Liters/min."
    ],
    "hinglishMentorNote": "Har ek heart beat me ventricle se 70 mL blood nikalta hai jise Stroke Volume kehte hain. Isliye Option (A) bilkul sahi answer hai.",
    "shortcutTrick": "Stroke volume = 70 mL."
  },
  {
    "id": "rp-neet06-q186",
    "track": "NEET",
    "subject": "Biology",
    "chapterId": "neet-set06-186",
    "chapterName": "Animal Kingdom - Pneumatic Bones in Aves",
    "ncertRef": "NCERT 2026-27 (Animal Kingdom - Pneumatic Bones in Aves)",
    "yearTag": "NEET 2021",
    "format": "MCQ",
    "difficulty": "Tough",
    "prompt": "Long hollow pneumatic bones with internal air cavities are an essential flight adaptation characteristic of class:",
    "options": [
      "Aves (Birds, e.g. Columba, Neophron, Struthio)",
      "Mammalia",
      "Reptilia",
      "Amphibia"
    ],
    "correctIndex": 0,
    "solutionSteps": [
      "Birds possess hollow pneumatic bones connected to respiratory air sacs.",
      "This dramatically reduces total body weight while maintaining structural strength, which is essential for flight."
    ],
    "hinglishMentorNote": "Hollow air-filled pneumatic bones Aves (birds) me flight adaptation ke liye hoti hain. Isliye Option (A) bilkul sahi answer hai.",
    "shortcutTrick": "Pneumatic bones = Aves (birds)."
  },
  {
    "id": "rp-neet06-q187",
    "track": "NEET",
    "subject": "Biology",
    "chapterId": "neet-set06-187",
    "chapterName": "Structural Organisation - Mast Cells Histamine Allergy",
    "ncertRef": "NCERT 2026-27 (Structural Organisation - Mast Cells Histamine Allergy)",
    "yearTag": "NEET 2020",
    "format": "MCQ",
    "difficulty": "Easy",
    "prompt": "During an allergic inflammatory response, the chemical mediator histamine that causes vasodilation and increased capillary permeability is released by:",
    "options": [
      "Mast cells and basophils",
      "Erythrocytes",
      "Plasma cells exclusively",
      "Osteocytes"
    ],
    "correctIndex": 0,
    "solutionSteps": [
      "When allergen-specific IgE antibodies cross-link on the surface of mast cells in tissues and basophils in blood, it triggers rapid degranulation.",
      "Histamine is released, which acts on H1 receptors causing arteriolar vasodilation and increased venular permeability (producing swelling, redness, and itching)."
    ],
    "hinglishMentorNote": "Allergic reaction me Histamine Mast cells aur Basophils se release hota hai. Isliye Option (A) bilkul sahi answer hai.",
    "shortcutTrick": "Histamine in allergy = Mast cells & Basophils."
  },
  {
    "id": "rp-neet06-q188",
    "track": "NEET",
    "subject": "Biology",
    "chapterId": "neet-set06-188",
    "chapterName": "Breathing - Inspiration Thoracic Axis Enlargement",
    "ncertRef": "NCERT 2026-27 (Breathing - Inspiration Thoracic Axis Enlargement)",
    "yearTag": "NEET 2022",
    "format": "MCQ",
    "difficulty": "Moderate",
    "prompt": "During quiet inspiration in humans, contraction of the diaphragm and contraction of the external intercostal muscles increase the thoracic volume in which axes respectively?",
    "options": [
      "Antero-posterior axis (diaphragm) and Dorso-ventral axis (external intercostals)",
      "Dorso-ventral axis and Antero-posterior axis",
      "Lateral axis only",
      "Vertical axis only"
    ],
    "correctIndex": 0,
    "solutionSteps": [
      "Contraction of the dome-shaped diaphragm flattens it downward, expanding thoracic chamber in the antero-posterior axis.",
      "Contraction of external intercostal muscles lifts the ribs and sternum upward and outward, expanding thoracic chamber in the dorso-ventral axis.",
      "The overall volume increase drops intrapulmonary pressure, drawing air into lungs."
    ],
    "hinglishMentorNote": "Diaphragm antero-posterior axis badhata hai aur External intercostal muscles dorso-ventral axis badhati hain. Isliye Option (A) bilkul sahi answer hai.",
    "shortcutTrick": "Diaphragm = Antero-posterior; External intercostals = Dorso-ventral."
  },
  {
    "id": "rp-neet06-q189",
    "track": "NEET",
    "subject": "Biology",
    "chapterId": "neet-set06-189",
    "chapterName": "Circulation - Erythroblastosis Fetalis RhoGAM",
    "ncertRef": "NCERT 2026-27 (Circulation - Erythroblastosis Fetalis RhoGAM)",
    "yearTag": "NEET 2021",
    "format": "MCQ",
    "difficulty": "Tough",
    "prompt": "Erythroblastosis fetalis (hemolytic disease of the newborn) is a severe condition that can occur when an:",
    "options": [
      "Rh-negative mother carries an Rh-positive fetus during second or subsequent pregnancies",
      "Rh-positive mother carries an Rh-negative fetus",
      "Both mother and father are Rh-negative",
      "Mother and fetus have same ABO blood group"
    ],
    "correctIndex": 0,
    "solutionSteps": [
      "If an Rh-negative mother carries an Rh-positive fetus, fetal RBCs during delivery sensitize the mother to produce anti-Rh antibodies (IgG).",
      "In a subsequent Rh-positive pregnancy, maternal anti-Rh IgG crosses placenta, destroying fetal RBCs causing severe anemia, jaundice, and hydrops fetalis.",
      "It is prevented by administering anti-Rh antibodies (RhoGAM) to the mother immediately after delivering the first Rh-positive child."
    ],
    "hinglishMentorNote": "Rh-negative mother aur Rh-positive fetus ke second pregnancy me Erythroblastosis fetalis hota hai. Isliye Option (A) bilkul sahi answer hai.",
    "shortcutTrick": "Rh- mother + Rh+ fetus = Erythroblastosis fetalis."
  },
  {
    "id": "rp-neet06-q190",
    "track": "NEET",
    "subject": "Biology",
    "chapterId": "neet-set06-190",
    "chapterName": "Excretion - Osmoreceptors ADH Feedback",
    "ncertRef": "NCERT 2026-27 (Excretion - Osmoreceptors ADH Feedback)",
    "yearTag": "NEET 2020",
    "format": "MCQ",
    "difficulty": "Easy",
    "prompt": "Excessive loss of water from the body (sweating, dehydration) activates osmoreceptors in the hypothalamus, which stimulates the release of:",
    "options": [
      "Vasopressin (ADH) from neurohypophysis to facilitate water reabsorption",
      "Renin from JG cells exclusively",
      "Atrial natriuretic factor (ANF)",
      "Oxytocin"
    ],
    "correctIndex": 0,
    "solutionSteps": [
      "Dehydration increases blood osmolarity above 300 mOsm/L.",
      "Hypothalamic osmoreceptors shrink and fire impulses to supraoptic nuclei, releasing ADH from the posterior pituitary to promote water retention in kidney collecting ducts.",
      "Conversely, an increase in fluid volume suppresses osmoreceptors and stops ADH release."
    ],
    "hinglishMentorNote": "Body se water loss hone par Hypothalamus ke osmoreceptors ADH release karwate hain. Isliye Option (A) bilkul sahi answer hai.",
    "shortcutTrick": "Osmoreceptors activated by dehydration -> ADH release."
  },
  {
    "id": "rp-neet06-q191",
    "track": "NEET",
    "subject": "Biology",
    "chapterId": "neet-set06-191",
    "chapterName": "Locomotion - Sliding Filament Band Changes",
    "ncertRef": "NCERT 2026-27 (Locomotion - Sliding Filament Band Changes)",
    "yearTag": "NEET 2022",
    "format": "MCQ",
    "difficulty": "Moderate",
    "prompt": "During skeletal muscle contraction according to the sliding filament theory, which of the following events takes place within the sarcomere?",
    "options": [
      "The I-bands shorten, H-zone disappears, while the A-band retains its constant length",
      "The A-band shortens while I-band remains constant",
      "Both A and I bands lengthen",
      "Z-lines move farther apart"
    ],
    "correctIndex": 0,
    "solutionSteps": [
      "During contraction, thin actin filaments slide past thick myosin filaments toward the M-line.",
      "The distance between successive Z-lines decreases (sarcomere shortens).",
      "The I-band (actin only) narrows and H-zone (myosin only without actin overlap) disappears.",
      "The length of the dark A-band (representing the length of thick myosin filaments) remains completely unchanged."
    ],
    "hinglishMentorNote": "Muscle contraction me I-band aur H-zone chota hota hai lekin A-band ki length constant rehti hai. Isliye Option (A) bilkul sahi answer hai.",
    "shortcutTrick": "Sarcomere contraction = I-band shortens, A-band constant."
  },
  {
    "id": "rp-neet06-q192",
    "track": "NEET",
    "subject": "Biology",
    "chapterId": "neet-set06-192",
    "chapterName": "Neural Control - Reflex Arc Pathway",
    "ncertRef": "NCERT 2026-27 (Neural Control - Reflex Arc Pathway)",
    "yearTag": "NEET 2021",
    "format": "MCQ",
    "difficulty": "Tough",
    "prompt": "In a typical spinal reflex arc (such as knee-jerk reflex), the correct sequence of impulse transmission is:",
    "options": [
      "Receptor -> Afferent (sensory) neuron -> Spinal cord -> Efferent (motor) neuron -> Effector muscle",
      "Effector -> Motor neuron -> Spinal cord -> Sensory neuron",
      "Receptor -> Efferent neuron -> Spinal cord -> Afferent neuron",
      "Brain -> Spinal cord -> Muscle"
    ],
    "correctIndex": 0,
    "solutionSteps": [
      "A reflex arc is an involuntary, rapid neural pathway:",
      "1. Sensory receptor receives stimulus;",
      "2. Afferent (sensory) neuron conducts impulse via dorsal root ganglion into spinal cord;",
      "3. Synaptic transmission occurs (with or without interneuron);",
      "4. Efferent (motor) neuron conducts impulse via ventral root to effector muscle/gland."
    ],
    "hinglishMentorNote": "Reflex arc ka sequence: Receptor -> Sensory (Afferent) -> Spinal cord -> Motor (Efferent) -> Effector. Isliye Option (A) bilkul sahi answer hai.",
    "shortcutTrick": "Reflex arc = Receptor -> Sensory -> CNS -> Motor -> Effector."
  },
  {
    "id": "rp-neet06-q193",
    "track": "NEET",
    "subject": "Biology",
    "chapterId": "neet-set06-193",
    "chapterName": "Chemical Coordination - Thymus Gland Degeneration Age",
    "ncertRef": "NCERT 2026-27 (Chemical Coordination - Thymus Gland Degeneration Age)",
    "yearTag": "NEET 2023",
    "format": "MCQ",
    "difficulty": "Easy",
    "prompt": "The thymus gland secretes peptide hormones called thymosins that promote the differentiation of T-lymphocytes for cell-mediated immunity. In old individuals, the immune response becomes weak because the thymus gland:",
    "options": [
      "Degenerates progressively with advancing age, reducing thymosin production",
      "Hypertrophies and produces toxic proteins",
      "Transforms into a thyroid gland",
      "Stops receiving blood supply"
    ],
    "correctIndex": 0,
    "solutionSteps": [
      "The thymus is prominent at birth and during puberty, but progressively undergoes atrophy and involution with advancing age, being replaced by adipose tissue.",
      "Consequently, production of thymosins decreases, leading to diminished cell-mediated and humoral immunity in elderly individuals."
    ],
    "hinglishMentorNote": "Age badhne ke sath Thymus gland degenerate ho jata hai, isliye budhape me immune system weak ho jata hai. Isliye Option (A) bilkul sahi answer hai.",
    "shortcutTrick": "Thymus degenerates with age -> Weak immunity in old age."
  },
  {
    "id": "rp-neet06-q194",
    "track": "NEET",
    "subject": "Biology",
    "chapterId": "neet-set06-194",
    "chapterName": "Human Reproduction - Colostrum Secretory IgA",
    "ncertRef": "NCERT 2026-27 (Human Reproduction - Colostrum Secretory IgA)",
    "yearTag": "NEET 2020",
    "format": "MCQ",
    "difficulty": "Moderate",
    "prompt": "The first milk produced by the mother during the initial few days after parturition is called colostrum. It confers natural passive immunity to the infant because it is extraordinarily rich in:",
    "options": [
      "Secretory IgA antibodies",
      "IgM antibodies only",
      "IgG antibodies only",
      "IgE antibodies"
    ],
    "correctIndex": 0,
    "solutionSteps": [
      "Colostrum is a thick yellowish fluid produced immediately after childbirth.",
      "It contains high concentrations of secretory IgA antibodies that coat the gut mucosa of the newborn infant, protecting against enteric infections (natural passive immunity)."
    ],
    "hinglishMentorNote": "Colostrum me Secretory IgA antibodies abundant hoti hain jo newborn ko passive immunity deti hain. Isliye Option (A) bilkul sahi answer hai.",
    "shortcutTrick": "Colostrum = Secretory IgA."
  },
  {
    "id": "rp-neet06-q195",
    "track": "NEET",
    "subject": "Biology",
    "chapterId": "neet-set06-195",
    "chapterName": "Reproductive Health - Tubectomy Surgical Procedure",
    "ncertRef": "NCERT 2026-27 (Reproductive Health - Tubectomy Surgical Procedure)",
    "yearTag": "NEET 2021",
    "format": "MCQ",
    "difficulty": "Tough",
    "prompt": "In tubectomy, the terminal sterilization method for human females, pregnancy is permanently prevented because:",
    "options": [
      "A small part of each Fallopian tube is removed or tied up, blocking gamete transport (ovum transport and sperm ascent)",
      "Both ovaries are surgically removed",
      "The uterus is excised",
      "Ovulation is permanently stopped"
    ],
    "correctIndex": 0,
    "solutionSteps": [
      "Tubectomy is a surgical contraceptive procedure performed via small abdominal incision or laparoscopy.",
      "A small segment of each Fallopian tube is cut and tied off.",
      "This blocks the passage of the ovum towards the ampulla and prevents sperms from reaching the egg, achieving permanent sterilization."
    ],
    "hinglishMentorNote": "Tubectomy me Fallopian tubes ko cut aur tie kiya jata hai taaki gamete transport ruk sake. Isliye Option (A) bilkul sahi answer hai.",
    "shortcutTrick": "Tubectomy = Cuts & ties Fallopian tubes."
  },
  {
    "id": "rp-neet06-q196",
    "track": "NEET",
    "subject": "Biology",
    "chapterId": "neet-set06-196",
    "chapterName": "Evolution - Neanderthal Man Features",
    "ncertRef": "NCERT 2026-27 (Evolution - Neanderthal Man Features)",
    "yearTag": "NEET 2022",
    "format": "MCQ",
    "difficulty": "Easy",
    "prompt": "Fossil remains of Neanderthal man (Homo neanderthalensis) who lived in near East and Central Asia between 100,000 and 40,000 years ago show that they:",
    "options": [
      "Possessed a large cranial capacity of 1400 cc, used animal hides to protect body, and buried their dead",
      "Had a brain size of 650 cc and ate fruits only",
      "Walked quadrupedally with long tails",
      "Lived 15 million years ago in Java"
    ],
    "correctIndex": 0,
    "solutionSteps": [
      "Neanderthal man had a cranial capacity of approximately 1400 cc (comparable to modern humans).",
      "They lived in caves, used fire, wore animal hides to protect against cold ice age climate, and performed ceremonial burials of their dead."
    ],
    "hinglishMentorNote": "Neanderthal man ka brain capacity 1400 cc tha, wo animal hides pehente the aur murdo ko dafnate (bury) the. Isliye Option (A) bilkul sahi answer hai.",
    "shortcutTrick": "Neanderthal = 1400 cc, buried dead."
  },
  {
    "id": "rp-neet06-q197",
    "track": "NEET",
    "subject": "Biology",
    "chapterId": "neet-set06-197",
    "chapterName": "Human Health - Active Immunity Memory",
    "ncertRef": "NCERT 2026-27 (Human Health - Active Immunity Memory)",
    "yearTag": "NEET 2020",
    "format": "MCQ",
    "difficulty": "Moderate",
    "prompt": "Active immunity develops when a host is exposed to living or dead microbes or other antigens. It differs from passive immunity in that active immunity is:",
    "options": [
      "Slow to develop full response, but produces long-lasting immunological memory",
      "Immediate in action but short-lived",
      "Transferred ready-made from another organism",
      "Lacking any memory cells"
    ],
    "correctIndex": 0,
    "solutionSteps": [
      "In active immunity, the individual own immune system is challenged by antigens.",
      "Primary response is slow as naive B and T cells proliferate and differentiate into effector and memory cells.",
      "Immunological memory provides rapid and intense secondary (anamnestric) responses upon future exposures."
    ],
    "hinglishMentorNote": "Active immunity develop hone me time leti hai lekin life-long memory cells chhodti hai. Isliye Option (A) bilkul sahi answer hai.",
    "shortcutTrick": "Active immunity = Slow response, long-lasting memory."
  },
  {
    "id": "rp-neet06-q198",
    "track": "NEET",
    "subject": "Biology",
    "chapterId": "neet-set06-198",
    "chapterName": "Human Health - Heroin Diacetylmorphine Depressant",
    "ncertRef": "NCERT 2026-27 (Human Health - Heroin Diacetylmorphine Depressant)",
    "yearTag": "NEET 2021",
    "format": "MCQ",
    "difficulty": "Tough",
    "prompt": "Heroin (commonly called \"smack\") is chemically diacetylmorphine, obtained by acetylation of morphine. Pharmacologically, heroin is a:",
    "options": [
      "Depressant that binds to opioid receptors and slows down body functions",
      "Stimulant that causes euphoria and insomnia",
      "Hallucinogen that distorts visual perception",
      "Pain-inducing agent"
    ],
    "correctIndex": 0,
    "solutionSteps": [
      "Heroin is a white, odorless, bitter crystalline compound formed by acetylation of morphine (-OH groups converted to acetate).",
      "It acts on central nervous system and GI tract opioid receptors as a powerful depressant, slowing down heart rate, respiration, and gastrointestinal motility."
    ],
    "hinglishMentorNote": "Heroin (diacetylmorphine / smack) ek Depressant hai jo body functions ko slow down kar deta hai. Isliye Option (A) bilkul sahi answer hai.",
    "shortcutTrick": "Heroin = Diacetylmorphine (Depressant)."
  },
  {
    "id": "rp-neet06-q199",
    "track": "NEET",
    "subject": "Biology",
    "chapterId": "neet-set06-199",
    "chapterName": "Biotech Applications - Genetically Engineered Insulin Eli Lilly",
    "ncertRef": "NCERT 2026-27 (Biotech Applications - Genetically Engineered Insulin Eli Lilly)",
    "yearTag": "NEET 2023",
    "format": "MCQ",
    "difficulty": "Easy",
    "prompt": "In 1983, American pharmaceutical company Eli Lilly produced human insulin (Humulin) by rDNA technology by preparing two DNA sequences corresponding to:",
    "options": [
      "Chains A and B separately in E. coli plasmids and combining them by creating disulfide bonds",
      "Proinsulin with C-peptide in yeast",
      "Single polypeptide chain containing all 110 amino acids",
      "Chain A in plants and Chain B in animals"
    ],
    "correctIndex": 0,
    "solutionSteps": [
      "Mature human insulin has 51 amino acids (Chain A: 21 amino acids, Chain B: 30 amino acids) linked by 2 interchain disulfide bonds.",
      "Eli Lilly synthesized DNA sequences for Chain A and Chain B separately, inserted them into pBR322 plasmids of E. coli, produced chains A and B separately, extracted them, and combined them by forming disulfide bridges."
    ],
    "hinglishMentorNote": "Eli Lilly ne 1983 me Chains A aur B ko separately E. coli me produce karke disulfide bonds se joda tha. Isliye Option (A) bilkul sahi answer hai.",
    "shortcutTrick": "Humulin = Chains A and B prepared separately, linked by -S-S-."
  },
  {
    "id": "rp-neet06-q200",
    "track": "NEET",
    "subject": "Biology",
    "chapterId": "neet-set06-200",
    "chapterName": "Animal Kingdom - Radula Chitinous Tongue Mollusca",
    "ncertRef": "NCERT 2026-27 (Animal Kingdom - Radula Chitinous Tongue Mollusca)",
    "yearTag": "NEET 2020",
    "format": "MCQ",
    "difficulty": "Moderate",
    "prompt": "Which of the following molluscs uses a specialized rasping organ called the radula with rows of chitinous teeth for feeding on vegetation?",
    "options": [
      "Pila (Apple snail)",
      "Unio (Freshwater mussel)",
      "Pinctada (Pearl oyster)",
      "Sepia without teeth"
    ],
    "correctIndex": 0,
    "solutionSteps": [
      "The radula is present in all molluscs except bivalves (pelecypods like Unio and Pinctada which are filter feeders).",
      "Gastropods like Pila (apple snail) use their chitinous radula to rasp and scrape plants and algae."
    ],
    "hinglishMentorNote": "Pila (apple snail) me feeding ke liye rasping radula organ hota hai (Bivalves me absent hota hai). Isliye Option (A) bilkul sahi answer hai.",
    "shortcutTrick": "Pila = Rasping radula."
  }
];
