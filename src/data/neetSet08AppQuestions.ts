import { Question } from '../types';

export const NEET_SET_08_APP_QUESTIONS: Question[] = 
[
  {
    "id": "rp-neet08-q001",
    "track": "NEET",
    "subject": "Physics",
    "chapterId": "neet-set08-1",
    "chapterName": "Units & Measurements",
    "ncertRef": "NCERT 2026-27 (Units & Measurements)",
    "yearTag": "NEET 2020",
    "format": "MCQ",
    "difficulty": "Easy",
    "prompt": "In a vernier calipers, one main scale division (1 MSD) is equal to 1 mm and 10 vernier scale divisions (VSD) coincide with 9 MSD. The least count of the vernier calipers is:",
    "options": [
      "0.01 cm (0.1 mm)",
      "0.001 cm",
      "0.05 cm",
      "0.1 cm"
    ],
    "correctIndex": 0,
    "solutionSteps": [
      "1 VSD = 9/10 MSD = 0.9 mm.",
      "Least count LC = 1 MSD - 1 VSD = 1.0 mm - 0.9 mm = 0.1 mm = 0.01 cm."
    ],
    "hinglishMentorNote": "Bade Bhai Mentor Tip: Vernier calipers ka least count LC = 1 MSD - 1 VSD = 0.1 mm = 0.01 cm hota hai. Isliye Option (A) bilkul sahi answer hai.",
    "shortcutTrick": "Shortcut / Exam Trick: LC = 1 - 9/10 = 0.1 mm = 0.01 cm."
  },
  {
    "id": "rp-neet08-q002",
    "track": "NEET",
    "subject": "Physics",
    "chapterId": "neet-set08-2",
    "chapterName": "Kinematics",
    "ncertRef": "NCERT 2026-27 (Kinematics)",
    "yearTag": "NEET 2021",
    "format": "MCQ",
    "difficulty": "Moderate",
    "prompt": "A car starts from rest and accelerates at a uniform rate alpha for time t1, and then decelerates at a uniform rate beta to come to rest in time t2. If the total time of journey is t, the maximum velocity attained by the car is:",
    "options": [
      "[ (alpha * beta) / (alpha + beta) ] * t",
      "[ (alpha + beta) / (alpha * beta) ] * t",
      "(alpha * beta * t) / 2",
      "sqrt(alpha * beta) * t"
    ],
    "correctIndex": 0,
    "solutionSteps": [
      "From v-t graph: v_max = alpha * t1 = beta * t2 => t1 = v_max / alpha and t2 = v_max / beta.",
      "Total time t = t1 + t2 = v_max * (1/alpha + 1/beta) = v_max * [ (alpha + beta) / (alpha * beta) ].",
      "v_max = [ (alpha * beta) / (alpha + beta) ] * t."
    ],
    "hinglishMentorNote": "Bade Bhai Mentor Tip: Acceleration aur deceleration case me v_max = [alpha*beta / (alpha + beta)] * t hota hai. Isliye Option (A) bilkul sahi answer hai.",
    "shortcutTrick": "Shortcut / Exam Trick: v_max = [alpha beta / (alpha + beta)] * t."
  },
  {
    "id": "rp-neet08-q003",
    "track": "NEET",
    "subject": "Physics",
    "chapterId": "neet-set08-3",
    "chapterName": "Kinematics",
    "ncertRef": "NCERT 2026-27 (Kinematics)",
    "yearTag": "NEET 2022",
    "format": "MCQ",
    "difficulty": "Tough",
    "prompt": "A projectile is launched from ground with speed u at an angle of 45 deg to the horizontal. If the maximum horizontal range is R_max, the maximum height H reached by the projectile is:",
    "options": [
      "R_max / 4",
      "R_max / 2",
      "R_max",
      "2 * R_max"
    ],
    "correctIndex": 0,
    "solutionSteps": [
      "Horizontal range: R = (u^2 sin 2 theta) / g. For theta = 45 deg, R_max = u^2 / g.",
      "Maximum height: H = (u^2 sin^2 theta) / (2 g) = (u^2 * (1/sqrt(2))^2) / (2 g) = u^2 / (4 g).",
      "Since R_max = u^2 / g: H = R_max / 4."
    ],
    "hinglishMentorNote": "Bade Bhai Mentor Tip: 45 deg launch par Range maximum hoti hai aur Maximum height Range ki 1/4 hoti hai: H = R_max / 4. Isliye Option (A) bilkul sahi answer hai.",
    "shortcutTrick": "Shortcut / Exam Trick: At 45 deg: H = R_max / 4."
  },
  {
    "id": "rp-neet08-q004",
    "track": "NEET",
    "subject": "Physics",
    "chapterId": "neet-set08-4",
    "chapterName": "Laws of Motion",
    "ncertRef": "NCERT 2026-27 (Laws of Motion)",
    "yearTag": "NEET 2020",
    "format": "MCQ",
    "difficulty": "Easy",
    "prompt": "A rocket ejects combustion fuel exhaust gases at a constant relative speed u at a mass consumption rate of dm/dt. The upward thrust force F exerted on the rocket is given by:",
    "options": [
      "F = u * (dm / dt)",
      "F = m * (du / dt)",
      "F = (1 / 2) * u * (dm / dt)",
      "F = u^2 * (dm / dt)"
    ],
    "correctIndex": 0,
    "solutionSteps": [
      "Newton second law for variable mass system: F_thrust = v_rel * (dm / dt).",
      "Here relative exhaust speed is u, so thrust force is F = u * (dm / dt)."
    ],
    "hinglishMentorNote": "Bade Bhai Mentor Tip: Rocket par thrust force F = u * (dm/dt) hota hai. Isliye Option (A) bilkul sahi answer hai.",
    "shortcutTrick": "Shortcut / Exam Trick: Thrust = u * (dm / dt)."
  },
  {
    "id": "rp-neet08-q005",
    "track": "NEET",
    "subject": "Physics",
    "chapterId": "neet-set08-5",
    "chapterName": "Laws of Motion",
    "ncertRef": "NCERT 2026-27 (Laws of Motion)",
    "yearTag": "NEET 2021",
    "format": "MCQ",
    "difficulty": "Moderate",
    "prompt": "A monkey of mass 40 kg climbs up a vertical rope of breaking tension 600 N. The maximum upward acceleration with which the monkey can safely climb without snapping the rope is (take g = 10 m/s^2):",
    "options": [
      "5 m/s^2",
      "10 m/s^2",
      "2.5 m/s^2",
      "15 m/s^2"
    ],
    "correctIndex": 0,
    "solutionSteps": [
      "Tension in rope during upward accelerated climb: T = m (g + a).",
      "Condition: T <= T_break => 40 (10 + a) <= 600 N.",
      "10 + a <= 15 => a <= 5 m/s^2."
    ],
    "hinglishMentorNote": "Bade Bhai Mentor Tip: T = m(g + a) <= 600 => 40(10 + a) <= 600 => a <= 5 m/s^2. Isliye Option (A) bilkul sahi answer hai.",
    "shortcutTrick": "Shortcut / Exam Trick: a = (600 - 400) / 40 = 5 m/s^2."
  },
  {
    "id": "rp-neet08-q006",
    "track": "NEET",
    "subject": "Physics",
    "chapterId": "neet-set08-6",
    "chapterName": "Work, Power & Energy",
    "ncertRef": "NCERT 2026-27 (Work, Power & Energy)",
    "yearTag": "NEET 2022",
    "format": "MCQ",
    "difficulty": "Tough",
    "prompt": "A particle of mass m moves in a circular path of radius r such that its centripetal acceleration is a_c = k^2 * r * t^2 (where k is a constant and t is time). The power delivered by the net force acting on the particle is:",
    "options": [
      "m * k^2 * r^2 * t",
      "(1 / 2) * m * k^2 * r^2 * t",
      "m * k * r^2 * t",
      "Zero"
    ],
    "correctIndex": 0,
    "solutionSteps": [
      "Centripetal acceleration a_c = v^2 / r = k^2 * r * t^2 => v^2 = k^2 * r^2 * t^2 => v = k * r * t.",
      "Tangential acceleration a_t = dv / dt = k * r.",
      "Tangential force F_t = m * a_t = m * k * r.",
      "Power is delivered ONLY by tangential force: P = F_t * v = (m * k * r) * (k * r * t) = m * k^2 * r^2 * t."
    ],
    "hinglishMentorNote": "Bade Bhai Mentor Tip: Centripetal force zero work karti hai, power sirf tangential force se aati hai: P = m k^2 r^2 t. Isliye Option (A) bilkul sahi answer hai.",
    "shortcutTrick": "Shortcut / Exam Trick: P = m k^2 r^2 t."
  },
  {
    "id": "rp-neet08-q007",
    "track": "NEET",
    "subject": "Physics",
    "chapterId": "neet-set08-7",
    "chapterName": "Work, Power & Energy",
    "ncertRef": "NCERT 2026-27 (Work, Power & Energy)",
    "yearTag": "NEET 2020",
    "format": "MCQ",
    "difficulty": "Easy",
    "prompt": "The defining property of a conservative force (such as gravitational or electrostatic force) is that the work done along any closed path is:",
    "options": [
      "Zero (independent of path between endpoints)",
      "Always positive",
      "Equal to the potential energy change of universe",
      "Dependent on the length of closed path"
    ],
    "correctIndex": 0,
    "solutionSteps": [
      "A force F is conservative if the line integral of force around any closed loop is zero: closed_integral(F . dr) = 0.",
      "Consequently, work done in moving a particle between two points depends only on the initial and final positions, not on path taken."
    ],
    "hinglishMentorNote": "Bade Bhai Mentor Tip: Conservative force ka closed path me work done hamesha ZERO hota hai. Isliye Option (A) bilkul sahi answer hai.",
    "shortcutTrick": "Shortcut / Exam Trick: Closed loop work of conservative force = Zero."
  },
  {
    "id": "rp-neet08-q008",
    "track": "NEET",
    "subject": "Physics",
    "chapterId": "neet-set08-8",
    "chapterName": "Rotational Motion",
    "ncertRef": "NCERT 2026-27 (Rotational Motion)",
    "yearTag": "NEET PYQ",
    "format": "MCQ",
    "difficulty": "Moderate",
    "prompt": "A wheel has an angular acceleration of 3.0 rad/s² and an initial angular speed of 2.0 rad/s. In a time interval of 2 s, the angle through which it rotates is:",
    "options": [
      "10 rad",
      "12 rad",
      "8 rad",
      "16 rad"
    ],
    "correctIndex": 0,
    "solutionSteps": [
      "Using rotational equation of motion: θ = ω₀·t + (1/2)·α·t².",
      "Given: ω₀ = 2.0 rad/s, α = 3.0 rad/s², t = 2 s.",
      "θ = (2.0 × 2) + 0.5 × 3.0 × (2)² = 4 + 6 = 10 rad."
    ],
    "hinglishMentorNote": "Linear motion ke s = ut + 1/2 at² jaisa hi rotational mein θ = ω₀t + 1/2 αt² lagao, direct answer aayega! Isliye Option (A) bilkul sahi answer hai.",
    "shortcutTrick": "θ = 2(2) + 1.5(4) = 4 + 6 = 10 rad."
  },
  {
    "id": "rp-neet08-q009",
    "track": "NEET",
    "subject": "Physics",
    "chapterId": "neet-set08-9",
    "chapterName": "Rotational Motion",
    "ncertRef": "NCERT 2026-27 (Rotational Motion)",
    "yearTag": "NEET 2022",
    "format": "MCQ",
    "difficulty": "Tough",
    "prompt": "A particle of mass m moves with constant velocity v along a horizontal straight line that does not pass through the origin O. The angular momentum L of the particle about origin O:",
    "options": [
      "Remains constant in magnitude and direction at all times",
      "Increases as the particle approaches origin",
      "Decreases as distance increases",
      "Is zero at all points"
    ],
    "correctIndex": 0,
    "solutionSteps": [
      "Angular momentum definition: L = r x p = m (r x v).",
      "Magnitude: L = m * v * r * sin theta = m * v * d_perp, where d_perp is the constant perpendicular distance from origin to line of motion.",
      "Because both v and d_perp are fixed constants and direction is perpendicular to plane, L remains constant throughout."
    ],
    "hinglishMentorNote": "Bade Bhai Mentor Tip: Straight line motion me origin ke about perpendicular distance fixed rehti hai, isliye Angular momentum CONSTANT rehta hai. Isliye Option (A) bilkul sahi answer hai.",
    "shortcutTrick": "Shortcut / Exam Trick: L = m v d_perp = Constant."
  },
  {
    "id": "rp-neet08-q010",
    "track": "NEET",
    "subject": "Physics",
    "chapterId": "neet-set08-10",
    "chapterName": "Gravitation",
    "ncertRef": "NCERT 2026-27 (Gravitation)",
    "yearTag": "NEET 2020",
    "format": "MCQ",
    "difficulty": "Easy",
    "prompt": "The Moon has no stable atmosphere primarily because the escape velocity on the lunar surface (approx 2.38 km/s) is:",
    "options": [
      "Less than the root-mean-square (RMS) thermal speed of gas molecules at lunar surface temperatures",
      "Greater than the RMS speed of oxygen molecules",
      "Equal to the speed of light",
      "Unaffected by solar radiation"
    ],
    "correctIndex": 0,
    "solutionSteps": [
      "Escape speed on Moon: v_e = sqrt(2 G M_moon / R_moon) ~= 2.38 km/s.",
      "At high lunar daytime temperatures (~400 K), the root-mean-square speeds of atmospheric gas molecules (H2, N2, O2, CO2) exceed the lunar escape speed.",
      "Consequently, gas molecules easily escape into space, preventing formation of an atmosphere."
    ],
    "hinglishMentorNote": "Bade Bhai Mentor Tip: Moon par escape velocity gas molecules ke RMS speed se kam hoti hai, isliye gas molecules escape kar jaate hain. Isliye Option (A) bilkul sahi answer hai.",
    "shortcutTrick": "Shortcut / Exam Trick: Lunar escape speed < RMS speed of gases."
  },
  {
    "id": "rp-neet08-q011",
    "track": "NEET",
    "subject": "Physics",
    "chapterId": "neet-set08-11",
    "chapterName": "Gravitation",
    "ncertRef": "NCERT 2026-27 (Gravitation)",
    "yearTag": "NEET PYQ",
    "format": "MCQ",
    "difficulty": "Moderate",
    "prompt": "The escape velocity from the surface of Earth is v_e. If a projectile is launched from Earth's surface with speed 2·v_e, its speed at infinite distance from Earth will be:",
    "options": [
      "√3 v_e",
      "v_e",
      "√5 v_e",
      "2 v_e"
    ],
    "correctIndex": 0,
    "solutionSteps": [
      "Total energy at Earth surface = Total energy at infinity.",
      "(1/2)·m·(2·v_e)² - G·M·m/R = (1/2)·m·v_∞² + 0.",
      "Since G·M·m/R = (1/2)·m·v_e², we have:",
      "(1/2)·m·(4·v_e² - v_e²) = (1/2)·m·v_∞² => v_∞ = √(3·v_e²) = √3·v_e."
    ],
    "hinglishMentorNote": "Infinite distance pe speed ka direct formula yaad rakho: v_∞ = √(v² - v_e²). Yahan v = 2v_e, toh √(4 - 1)·v_e = √3·v_e! Isliye Option (A) bilkul sahi answer hai.",
    "shortcutTrick": "v_∞ = √(v² - v_esc²) = √(4 - 1)·v_e = √3 v_e."
  },
  {
    "id": "rp-neet08-q012",
    "track": "NEET",
    "subject": "Physics",
    "chapterId": "neet-set08-12",
    "chapterName": "Solids",
    "ncertRef": "NCERT 2026-27 (Solids)",
    "yearTag": "NEET 2022",
    "format": "MCQ",
    "difficulty": "Tough",
    "prompt": "When a wire of original length L and cross-sectional area A is stretched by an extension Delta L within elastic limit, the elastic strain energy stored PER UNIT VOLUME (energy density u) is:",
    "options": [
      "(1 / 2) * Stress * Strain",
      "Stress * Strain",
      "(1 / 2) * Y * (Delta L / L)",
      "Y * (Delta L / L)^2"
    ],
    "correctIndex": 0,
    "solutionSteps": [
      "Total strain energy U = (1/2) * Force * Extension = (1/2) * F * Delta L.",
      "Volume of wire = A * L.",
      "Energy density u = U / Volume = (1/2) * (F / A) * (Delta L / L) = (1/2) * Stress * Strain = (1/2) * Y * Strain^2."
    ],
    "hinglishMentorNote": "Bade Bhai Mentor Tip: Energy density formula: u = (1/2) * Stress * Strain = (1/2) Y (Strain)^2. Isliye Option (A) bilkul sahi answer hai.",
    "shortcutTrick": "Shortcut / Exam Trick: Energy density = (1/2) * Stress * Strain."
  },
  {
    "id": "rp-neet08-q013",
    "track": "NEET",
    "subject": "Physics",
    "chapterId": "neet-set08-13",
    "chapterName": "Mechanical Properties of Fluids",
    "ncertRef": "NCERT 2026-27 (Mechanical Properties of Fluids)",
    "yearTag": "NEET PYQ",
    "format": "MCQ",
    "difficulty": "Easy",
    "prompt": "Work done in blowing a spherical soap bubble of radius r to radius 2r in an isothermal process (where surface tension of liquid is T) is given by:",
    "options": [
      "24π r² T",
      "12π r² T",
      "8π r² T",
      "16π r² T"
    ],
    "correctIndex": 0,
    "solutionSteps": [
      "A soap bubble has two free surfaces in contact with air.",
      "Total surface area change: ΔA = 2 × [4π(2r)² - 4π(r)²] = 2 × [16π r² - 4π r²] = 2 × 12π r² = 24π r².",
      "Work done W = T · ΔA = 24π r² T."
    ],
    "hinglishMentorNote": "Soap bubble mein hamesha TWO free surfaces hoti hain, isliye 2 se multiply karna mat bhoolna! ΔA = 2 × (A₂ - A₁) = 2 × 12πr² = 24πr². Isliye Option (A) bilkul sahi answer hai.",
    "shortcutTrick": "W = 2 × 4π × (4r² - r²) × T = 2 × 12πr² T = 24πr² T."
  },
  {
    "id": "rp-neet08-q014",
    "track": "NEET",
    "subject": "Physics",
    "chapterId": "neet-set08-14",
    "chapterName": "Fluids",
    "ncertRef": "NCERT 2026-27 (Fluids)",
    "yearTag": "NEET 2021",
    "format": "MCQ",
    "difficulty": "Moderate",
    "prompt": "For fluid flow through a narrow cylindrical pipe of diameter d, laminar streamline flow transitions to turbulent flow based on Reynolds number (R_e). The flow remains strictly LAMINAR when R_e is:",
    "options": [
      "Less than 2000 (R_e < 2000)",
      "Greater than 3000",
      "Between 2000 and 3000",
      "Equal to 10,000"
    ],
    "correctIndex": 0,
    "solutionSteps": [
      "Reynolds number R_e = (rho v d) / eta.",
      "If R_e < 2000: fluid flow is steady, laminar, and streamline.",
      "If 2000 < R_e < 3000: flow is unsteady and transitioning.",
      "If R_e > 3000: fluid flow is turbulent and chaotic."
    ],
    "hinglishMentorNote": "Bade Bhai Mentor Tip: Reynolds number 2000 se kam hone par flow Laminar hota hai; 3000 se zyada par Turbulent hota hai. Isliye Option (A) bilkul sahi answer hai.",
    "shortcutTrick": "Shortcut / Exam Trick: R_e < 2000 = Laminar streamline flow."
  },
  {
    "id": "rp-neet08-q015",
    "track": "NEET",
    "subject": "Physics",
    "chapterId": "neet-set08-15",
    "chapterName": "Thermal Properties",
    "ncertRef": "NCERT 2026-27 (Thermal Properties)",
    "yearTag": "NEET 2022",
    "format": "MCQ",
    "difficulty": "Tough",
    "prompt": "The total heat required to convert 1.0 g of ice at 0 deg C completely into steam at 100 deg C under normal atmospheric pressure is (take L_f = 80 cal/g, s_water = 1 cal/g deg C, L_v = 540 cal/g):",
    "options": [
      "720 cal",
      "620 cal",
      "540 cal",
      "80 cal"
    ],
    "correctIndex": 0,
    "solutionSteps": [
      "Step 1: Melting of ice at 0 deg C: Q1 = m * L_f = 1 g * 80 cal/g = 80 cal.",
      "Step 2: Heating water from 0 deg C to 100 deg C: Q2 = m * s * Delta T = 1 * 1 * 100 = 100 cal.",
      "Step 3: Vaporization of water at 100 deg C: Q3 = m * L_v = 1 g * 540 cal/g = 540 cal.",
      "Total heat Q = Q1 + Q2 + Q3 = 80 + 100 + 540 = 720 cal."
    ],
    "hinglishMentorNote": "Bade Bhai Mentor Tip: 0 deg C ice se 100 deg C steam: 80 + 100 + 540 = 720 cal per gram. Isliye Option (A) bilkul sahi answer hai.",
    "shortcutTrick": "Shortcut / Exam Trick: Total heat = 80 + 100 + 540 = 720 cal."
  },
  {
    "id": "rp-neet08-q016",
    "track": "NEET",
    "subject": "Physics",
    "chapterId": "neet-set08-16",
    "chapterName": "Thermal Properties",
    "ncertRef": "NCERT 2026-27 (Thermal Properties)",
    "yearTag": "NEET 2020",
    "format": "MCQ",
    "difficulty": "Easy",
    "prompt": "Newton law of cooling states that the rate of loss of heat (-dQ/dt) of a hot body is directly proportional to the temperature difference between the body and its surroundings. This law is strictly valid only when:",
    "options": [
      "The temperature difference (T - T0) between the body and surroundings is SMALL",
      "The body is in direct conduction contact with ground",
      "Cooling occurs strictly in vacuum",
      "The body is black and absorbs all radiation"
    ],
    "correctIndex": 0,
    "solutionSteps": [
      "Newton law of cooling: -dT / dt = K * (T - T0).",
      "It is an approximation derived from Stefan-Boltzmann law: E proportional to (T^4 - T0^4) = (T - T0)(T^3 + T^2 T0 + T T0^2 + T0^3).",
      "When (T - T0) is very small compared to T0: (T^4 - T0^4) ~= 4 T0^3 (T - T0), yielding the linear relation."
    ],
    "hinglishMentorNote": "Bade Bhai Mentor Tip: Newton law of cooling sirf tab valid hota hai jab temperature difference (T - T0) small ho. Isliye Option (A) bilkul sahi answer hai.",
    "shortcutTrick": "Shortcut / Exam Trick: Newton law valid when (T - T0) is small."
  },
  {
    "id": "rp-neet08-q017",
    "track": "NEET",
    "subject": "Physics",
    "chapterId": "neet-set08-17",
    "chapterName": "Thermodynamics",
    "ncertRef": "NCERT 2026-27 (Thermodynamics)",
    "yearTag": "NEET 2021",
    "format": "MCQ",
    "difficulty": "Moderate",
    "prompt": "In a thermodynamic cyclic process represented on a Pressure-Volume (P-V) indicator diagram, the net work done during one complete cycle is equal to:",
    "options": [
      "The area enclosed by the closed cycle curve (positive for clockwise direction)",
      "Zero for all cyclic processes",
      "The sum of initial and final internal energies",
      "The area under the isobaric line only"
    ],
    "correctIndex": 0,
    "solutionSteps": [
      "For any cyclic process: Delta U_cycle = 0 because initial and final states are identical.",
      "By First Law: Q_net = W_net = closed_integral(P dV) = Area enclosed by the loop in P-V plane.",
      "If cycle is traversed clockwise, expansion occurs at higher pressure than compression, so net work is positive; if anticlockwise, net work is negative."
    ],
    "hinglishMentorNote": "Bade Bhai Mentor Tip: Cyclic process me net work done P-V loop ke enclosed area ke barabar hota hai (clockwise = positive). Isliye Option (A) bilkul sahi answer hai.",
    "shortcutTrick": "Shortcut / Exam Trick: Net work in cycle = Area of P-V loop (Clockwise = +ve)."
  },
  {
    "id": "rp-neet08-q018",
    "track": "NEET",
    "subject": "Physics",
    "chapterId": "neet-set08-18",
    "chapterName": "Thermodynamics",
    "ncertRef": "NCERT 2026-27 (Thermodynamics)",
    "yearTag": "NEET 2022",
    "format": "MCQ",
    "difficulty": "Tough",
    "prompt": "For a quasi-static reversible adiabatic expansion of an ideal gas having heat capacity ratio gamma = C_p / C_v, the relationship between absolute temperature T and volume V is:",
    "options": [
      "T * V^(gamma - 1) = constant",
      "T * V^gamma = constant",
      "T^(gamma - 1) * V = constant",
      "T / V^(gamma - 1) = constant"
    ],
    "correctIndex": 0,
    "solutionSteps": [
      "Adiabatic condition: P * V^gamma = constant.",
      "From ideal gas equation P = n R T / V: (n R T / V) * V^gamma = constant.",
      "T * V^(gamma - 1) = constant."
    ],
    "hinglishMentorNote": "Bade Bhai Mentor Tip: Adiabatic process me T aur V ka relation T V^(gamma - 1) = constant hota hai. Isliye Option (A) bilkul sahi answer hai.",
    "shortcutTrick": "Shortcut / Exam Trick: Adiabatic: T * V^(gamma - 1) = const."
  },
  {
    "id": "rp-neet08-q019",
    "track": "NEET",
    "subject": "Physics",
    "chapterId": "neet-set08-19",
    "chapterName": "Kinetic Theory",
    "ncertRef": "NCERT 2026-27 (Kinetic Theory)",
    "yearTag": "NEET 2020",
    "format": "MCQ",
    "difficulty": "Easy",
    "prompt": "According to the kinetic theory of gases, at a constant absolute temperature, the mean free path (lambda) of gas molecules varies with pressure P as:",
    "options": [
      "lambda is proportional to 1 / P (inversely proportional to pressure)",
      "lambda is proportional to P",
      "lambda is proportional to 1 / P^2",
      "lambda is independent of pressure"
    ],
    "correctIndex": 0,
    "solutionSteps": [
      "Mean free path formula: lambda = 1 / (sqrt(2) * pi * n * d^2), where n is number density.",
      "From ideal gas equation P = n k_B T => n = P / (k_B T).",
      "Substituting n: lambda = (k_B T) / (sqrt(2) * pi * d^2 * P).",
      "At constant T, lambda is inversely proportional to pressure P: lambda proportional to 1/P."
    ],
    "hinglishMentorNote": "Bade Bhai Mentor Tip: Constant temperature par mean free path pressure ke inversely proportional hota hai: lambda proportional to 1/P. Isliye Option (A) bilkul sahi answer hai.",
    "shortcutTrick": "Shortcut / Exam Trick: lambda proportional to 1 / P at constant T."
  },
  {
    "id": "rp-neet08-q020",
    "track": "NEET",
    "subject": "Physics",
    "chapterId": "neet-set08-20",
    "chapterName": "Oscillations",
    "ncertRef": "NCERT 2026-27 (Oscillations)",
    "yearTag": "NEET 2021",
    "format": "MCQ",
    "difficulty": "Moderate",
    "prompt": "A particle is simultaneously subjected to two perpendicular simple harmonic motions: x = A sin(omega t) and y = A cos(omega t). The resulting trajectory traced by the particle is a:",
    "options": [
      "Circle of radius A",
      "Ellipse with eccentricity 0.5",
      "Straight line inclined at 45 deg",
      "Parabola"
    ],
    "correctIndex": 0,
    "solutionSteps": [
      "Given: x = A sin(omega t) => x / A = sin(omega t).",
      "y = A cos(omega t) => y / A = cos(omega t).",
      "Squaring and adding: (x / A)^2 + (y / A)^2 = sin^2(omega t) + cos^2(omega t) = 1.",
      "x^2 + y^2 = A^2, which represents a circle of radius A centered at origin."
    ],
    "hinglishMentorNote": "Bade Bhai Mentor Tip: x = A sin(wt) aur y = A cos(wt) ko square karke add karne par x^2 + y^2 = A^2 (Circle) milta hai. Isliye Option (A) bilkul sahi answer hai.",
    "shortcutTrick": "Shortcut / Exam Trick: x^2 + y^2 = A^2 => Circle of radius A."
  },
  {
    "id": "rp-neet08-q021",
    "track": "NEET",
    "subject": "Physics",
    "chapterId": "neet-set08-21",
    "chapterName": "Oscillations",
    "ncertRef": "NCERT 2026-27 (Oscillations)",
    "yearTag": "NEET 2022",
    "format": "MCQ",
    "difficulty": "Tough",
    "prompt": "In a real damped harmonic oscillator subjected to a damping resistive force F_d = -b * v, the amplitude of oscillation decays with time t according to:",
    "options": [
      "A(t) = A_0 * e^[ - (b * t) / (2 m) ]",
      "A(t) = A_0 * e^[ - (b * t) / m ]",
      "A(t) = A_0 * (1 - b t)",
      "A(t) = A_0 / (1 + b t^2)"
    ],
    "correctIndex": 0,
    "solutionSteps": [
      "Equation of motion: m (d^2 x / dt^2) + b (dx / dt) + k x = 0.",
      "For light damping (b^2 < 4 m k): x(t) = A_0 * e^(-b t / 2m) * cos(omega' t + phi).",
      "The instantaneous amplitude decays exponentially: A(t) = A_0 * e^(-b t / 2m)."
    ],
    "hinglishMentorNote": "Bade Bhai Mentor Tip: Damped oscillations me amplitude exponential decay karta hai: A = A_0 e^(-bt/2m). Isliye Option (A) bilkul sahi answer hai.",
    "shortcutTrick": "Shortcut / Exam Trick: Damped amplitude = A_0 * e^(-b t / 2m)."
  },
  {
    "id": "rp-neet08-q022",
    "track": "NEET",
    "subject": "Physics",
    "chapterId": "neet-set08-22",
    "chapterName": "Waves",
    "ncertRef": "NCERT 2026-27 (Waves)",
    "yearTag": "NEET 2020",
    "format": "MCQ",
    "difficulty": "Easy",
    "prompt": "A sound source emitting frequency f moves directly towards a stationary listener with speed v_s in still air (speed of sound = v). The apparent frequency f' detected by the listener is:",
    "options": [
      "f' = f * [ v / (v - v_s) ]",
      "f' = f * [ v / (v + v_s) ]",
      "f' = f * [ (v - v_s) / v ]",
      "f' = f * [ (v + v_s) / v ]"
    ],
    "correctIndex": 0,
    "solutionSteps": [
      "Doppler effect formula for moving source: f' = f * [ (v +- v_o) / (v -+ v_s) ].",
      "Here listener is stationary (v_o = 0) and source approaches (v_s toward listener, denominator decreases).",
      "f' = f * [ v / (v - v_s) ] > f (apparent frequency increases)."
    ],
    "hinglishMentorNote": "Bade Bhai Mentor Tip: Source listener ki taraf aane par frequency badh jaati hai: f' = f * [v / (v - v_s)]. Isliye Option (A) bilkul sahi answer hai.",
    "shortcutTrick": "Shortcut / Exam Trick: Approaching source = f * [v / (v - v_s)]."
  },
  {
    "id": "rp-neet08-q023",
    "track": "NEET",
    "subject": "Physics",
    "chapterId": "neet-set08-23",
    "chapterName": "Electrostatics",
    "ncertRef": "NCERT 2026-27 (Electrostatics)",
    "yearTag": "NEET 2021",
    "format": "MCQ",
    "difficulty": "Moderate",
    "prompt": "At large distances r >> a from a short electric dipole of dipole moment p, the ratio of the electric field intensity on the axial line to that on the equatorial line (E_axial / E_equatorial) is:",
    "options": [
      "2 : 1",
      "1 : 2",
      "4 : 1",
      "1 : 1"
    ],
    "correctIndex": 0,
    "solutionSteps": [
      "Electric field on axial line of short dipole: E_axial = (1 / 4 pi eps_0) * (2 p / r^3).",
      "Electric field on equatorial line: E_equatorial = (1 / 4 pi eps_0) * (p / r^3).",
      "Ratio E_axial / E_equatorial = (2 p / r^3) / (p / r^3) = 2 : 1."
    ],
    "hinglishMentorNote": "Bade Bhai Mentor Tip: Short dipole ke axial point par field equatorial point se double hota hai: Ratio = 2 : 1. Isliye Option (A) bilkul sahi answer hai.",
    "shortcutTrick": "Shortcut / Exam Trick: E_axial / E_equatorial = 2 : 1."
  },
  {
    "id": "rp-neet08-q024",
    "track": "NEET",
    "subject": "Physics",
    "chapterId": "neet-set08-24",
    "chapterName": "Electrostatic Potential and Capacitance",
    "ncertRef": "NCERT 2026-27 (Electrostatic Potential and Capacitance)",
    "yearTag": "NEET PYQ",
    "format": "MCQ",
    "difficulty": "Tough",
    "prompt": "Three capacitors each of capacitance C = 4 μF are connected such that two are connected in parallel, and this parallel combination is connected in series with the third. The equivalent capacitance of the network is:",
    "options": [
      "8/3 μF",
      "6 μF",
      "12 μF",
      "4/3 μF"
    ],
    "correctIndex": 0,
    "solutionSteps": [
      "Parallel combination of two capacitors: C_p = 4 μF + 4 μF = 8 μF.",
      "Now C_p is in series with the third capacitor (4 μF):",
      "1/C_eq = 1/8 + 1/4 = 3/8 => C_eq = 8/3 μF."
    ],
    "hinglishMentorNote": "Parallel mein direct add hota hai (4+4=8), aur series mein product/sum: (8×4)/(8+4) = 32/12 = 8/3 μF! Isliye Option (A) bilkul sahi answer hai.",
    "shortcutTrick": "C_eq = (8 × 4) / (8 + 4) = 32/12 = 8/3 μF."
  },
  {
    "id": "rp-neet08-q025",
    "track": "NEET",
    "subject": "Physics",
    "chapterId": "neet-set08-25",
    "chapterName": "Electrostatics",
    "ncertRef": "NCERT 2026-27 (Electrostatics)",
    "yearTag": "NEET 2020",
    "format": "MCQ",
    "difficulty": "Easy",
    "prompt": "According to Gauss law, the total electric flux emerging through any closed Gaussian surface enclosing a net electric charge Q_in depends ONLY on:",
    "options": [
      "The net enclosed charge Q_in (Phi = Q_in / epsilon_0), independent of surface shape or size",
      "The surface area of Gaussian sphere",
      "The distance of the charge from surface boundary",
      "The velocity of enclosed charge"
    ],
    "correctIndex": 0,
    "solutionSteps": [
      "Gauss law states: closed_integral(E . dA) = Q_enclosed / epsilon_0.",
      "The total electric flux is strictly determined by the net charge enclosed inside the surface, and is completely invariant with respect to the geometry, dimensions, or location of charge within the surface."
    ],
    "hinglishMentorNote": "Bade Bhai Mentor Tip: Gauss law ke anusaar electric flux sirf enclosed charge par depend karta hai: Phi = Q_enclosed / eps_0. Isliye Option (A) bilkul sahi answer hai.",
    "shortcutTrick": "Shortcut / Exam Trick: Flux = Q_in / epsilon_0 (independent of shape/size)."
  },
  {
    "id": "rp-neet08-q026",
    "track": "NEET",
    "subject": "Physics",
    "chapterId": "neet-set08-26",
    "chapterName": "Current Electricity",
    "ncertRef": "NCERT 2026-27 (Current Electricity)",
    "yearTag": "NEET 2021",
    "format": "MCQ",
    "difficulty": "Moderate",
    "prompt": "A steady potential difference V applied across a metallic conductor of length L produces an electron drift velocity v_d. If the potential difference is doubled to 2 V keeping length L and temperature constant, the new drift velocity will be:",
    "options": [
      "2 * v_d (doubled)",
      "v_d / 2",
      "4 * v_d",
      "v_d (unchanged)"
    ],
    "correctIndex": 0,
    "solutionSteps": [
      "Drift velocity formula: v_d = (e * E * tau) / m = (e * V * tau) / (m * L).",
      "Since e, tau, m, and L are constant, drift velocity is directly proportional to applied potential difference: v_d proportional to V.",
      "Doubling potential difference (2 V) doubles drift velocity: v_d' = 2 v_d."
    ],
    "hinglishMentorNote": "Bade Bhai Mentor Tip: v_d proportional to V hota hai. Potential difference double karne par drift velocity bhi double ho jati hai. Isliye Option (A) bilkul sahi answer hai.",
    "shortcutTrick": "Shortcut / Exam Trick: V -> 2V => v_d -> 2 v_d."
  },
  {
    "id": "rp-neet08-q027",
    "track": "NEET",
    "subject": "Physics",
    "chapterId": "neet-set08-27",
    "chapterName": "Current Electricity",
    "ncertRef": "NCERT 2026-27 (Current Electricity)",
    "yearTag": "NEET 2022",
    "format": "MCQ",
    "difficulty": "Tough",
    "prompt": "A battery of electromotive force E and internal resistance r is connected across an external variable load resistor R. Maximum electrical power is delivered to the load resistor when:",
    "options": [
      "R = r (external load resistance equals internal resistance)",
      "R >> r",
      "R = 0 (short circuit)",
      "R = r / 2"
    ],
    "correctIndex": 0,
    "solutionSteps": [
      "Power delivered to external resistor: P = I^2 * R = [E / (R + r)]^2 * R.",
      "To maximize P, differentiate with respect to R: dP/dR = 0 => (R + r)^2 - 2 R (R + r) = 0 => R + r = 2 R => R = r.",
      "Maximum power delivered: P_max = E^2 / (4 r)."
    ],
    "hinglishMentorNote": "Bade Bhai Mentor Tip: Maximum power transfer tab hoti hai jab external resistance internal resistance ke barabar ho: R = r. Isliye Option (A) bilkul sahi answer hai.",
    "shortcutTrick": "Shortcut / Exam Trick: P_max condition = R = r."
  },
  {
    "id": "rp-neet08-q028",
    "track": "NEET",
    "subject": "Physics",
    "chapterId": "neet-set08-28",
    "chapterName": "Moving Charges and Magnetism",
    "ncertRef": "NCERT 2026-27 (Moving Charges and Magnetism)",
    "yearTag": "NEET PYQ",
    "format": "MCQ",
    "difficulty": "Easy",
    "prompt": "A long straight wire carrying a steady current of 30 A is placed in an external uniform magnetic field of 4.0 × 10⁻⁴ T parallel to the direction of current. The magnitude of magnetic force per unit length acting on the wire is:",
    "options": [
      "Zero",
      "1.2 × 10⁻² N/m",
      "2.4 × 10⁻² N/m",
      "6.0 × 10⁻³ N/m"
    ],
    "correctIndex": 0,
    "solutionSteps": [
      "Magnetic force on a current-carrying wire of length L in magnetic field B: F = I·L·B·sin(θ).",
      "Here, current is parallel to the magnetic field, so angle θ = 0°.",
      "Since sin(0°) = 0, the magnetic force F = 0, and F/L = 0."
    ],
    "hinglishMentorNote": "Agar wire current magnetic field ke parallel ya anti-parallel ho, angle 0° ya 180° hota hai, sin(0)=0 hone se force hamesha zero hoti hai! Isliye Option (A) bilkul sahi answer hai.",
    "shortcutTrick": "θ = 0° => sin(0°) = 0 => F/L = 0."
  },
  {
    "id": "rp-neet08-q029",
    "track": "NEET",
    "subject": "Physics",
    "chapterId": "neet-set08-29",
    "chapterName": "Moving Charges",
    "ncertRef": "NCERT 2026-27 (Moving Charges)",
    "yearTag": "NEET 2021",
    "format": "MCQ",
    "difficulty": "Moderate",
    "prompt": "The current sensitivity (theta / I) of a moving coil galvanometer can be INCREASED by:",
    "options": [
      "Increasing the number of turns N, coil area A, magnetic field B, or decreasing torsional constant k",
      "Increasing torsional constant k of suspension wire",
      "Decreasing the number of turns N",
      "Decreasing magnetic field B"
    ],
    "correctIndex": 0,
    "solutionSteps": [
      "Deflection torque in moving coil galvanometer: tau_def = N I A B.",
      "Restoring torque: tau_rest = k * theta.",
      "At equilibrium: N I A B = k theta => Current sensitivity = theta / I = (N * A * B) / k.",
      "Sensitivity increases by increasing N, A, or B, or by using a phosphor-bronze suspension wire with low torsional constant k."
    ],
    "hinglishMentorNote": "Bade Bhai Mentor Tip: Galvanometer sensitivity S = NAB / k hoti hai. N, A, B badhane se ya k ghatane se sensitivity badhti hai. Isliye Option (A) bilkul sahi answer hai.",
    "shortcutTrick": "Shortcut / Exam Trick: Current sensitivity = (N * A * B) / k."
  },
  {
    "id": "rp-neet08-q030",
    "track": "NEET",
    "subject": "Physics",
    "chapterId": "neet-set08-30",
    "chapterName": "Magnetism",
    "ncertRef": "NCERT 2026-27 (Magnetism)",
    "yearTag": "NEET 2022",
    "format": "MCQ",
    "difficulty": "Tough",
    "prompt": "Steel is preferred over soft iron for constructing PERMANENT MAGNETS primarily because steel possesses:",
    "options": [
      "High coercivity (resists demagnetization by stray fields)",
      "Low retentivity",
      "High magnetic permeability",
      "Zero hysteresis loss"
    ],
    "correctIndex": 0,
    "solutionSteps": [
      "Permanent magnets must retain their magnetization for long periods without being easily demagnetized by external magnetic fields, mechanical shocks, or temperature changes.",
      "Steel has high coercivity (wide hysteresis loop), making it strongly resistant to demagnetization.",
      "(Soft iron has high permeability and low coercivity, making it ideal for transformer cores and electromagnets)."
    ],
    "hinglishMentorNote": "Bade Bhai Mentor Tip: Permanent magnets ke liye high coercivity zaroori hai jo steel me hoti hai (soft iron electromagnets ke liye best hai). Isliye Option (A) bilkul sahi answer hai.",
    "shortcutTrick": "Shortcut / Exam Trick: Permanent magnet = High coercivity (Steel)."
  },
  {
    "id": "rp-neet08-q031",
    "track": "NEET",
    "subject": "Physics",
    "chapterId": "neet-set08-31",
    "chapterName": "EMI",
    "ncertRef": "NCERT 2026-27 (EMI)",
    "yearTag": "NEET 2020",
    "format": "MCQ",
    "difficulty": "Easy",
    "prompt": "A long air-core solenoid of length l and cross-sectional area A has N turns. Its self-inductance L is directly proportional to N^2. If the number of turns is doubled to 2 N keeping length and area constant, the self-inductance will:",
    "options": [
      "Become 4 times (4 L)",
      "Double (2 L)",
      "Remain unchanged",
      "Become 8 times"
    ],
    "correctIndex": 0,
    "solutionSteps": [
      "Self-inductance of a solenoid: L = (mu_0 * N^2 * A) / l.",
      "L is directly proportional to the square of number of turns: L proportional to N^2.",
      "When N is doubled (2 N): L' = (2 N)^2 = 4 N^2 => L' = 4 L."
    ],
    "hinglishMentorNote": "Bade Bhai Mentor Tip: Self inductance N^2 ke proportional hota hai. Turns double karne par inductance 4 guna ho jata hai. Isliye Option (A) bilkul sahi answer hai.",
    "shortcutTrick": "Shortcut / Exam Trick: L proportional to N^2 => 2x turns = 4x inductance."
  },
  {
    "id": "rp-neet08-q032",
    "track": "NEET",
    "subject": "Physics",
    "chapterId": "neet-set08-32",
    "chapterName": "Alternating Current",
    "ncertRef": "NCERT 2026-27 (Alternating Current)",
    "yearTag": "NEET 2021",
    "format": "MCQ",
    "difficulty": "Moderate",
    "prompt": "In an ideal step-up transformer with transformation ratio k = N_s / N_p > 1, compared to the primary coil, the secondary coil has:",
    "options": [
      "Higher voltage (V_s > V_p) but lower current (I_s < I_p)",
      "Higher voltage and higher current",
      "Lower voltage and higher current",
      "Lower voltage and lower current"
    ],
    "correctIndex": 0,
    "solutionSteps": [
      "In a step-up transformer: N_s > N_p => V_s / V_p = N_s / N_p > 1 => V_s > V_p (voltage steps up).",
      "For an ideal 100% efficient transformer, electrical power is conserved: P_in = P_out => V_p * I_p = V_s * I_s.",
      "Since V_s > V_p, the current must decrease: I_s = (V_p / V_s) * I_p < I_p."
    ],
    "hinglishMentorNote": "Bade Bhai Mentor Tip: Step-up transformer voltage badhata hai lekin current ghata deta hai taaki power conserve rahe. Isliye Option (A) bilkul sahi answer hai.",
    "shortcutTrick": "Shortcut / Exam Trick: Step-up: Voltage increases, Current decreases."
  },
  {
    "id": "rp-neet08-q033",
    "track": "NEET",
    "subject": "Physics",
    "chapterId": "neet-set08-33",
    "chapterName": "EM Waves",
    "ncertRef": "NCERT 2026-27 (EM Waves)",
    "yearTag": "NEET 2022",
    "format": "MCQ",
    "difficulty": "Tough",
    "prompt": "Which of the following correctly arranges electromagnetic radiations in order of DECREASING wavelength (increasing frequency)?",
    "options": [
      "Radio waves > Microwaves > Infrared > Visible > Ultraviolet > X-rays > Gamma rays",
      "Gamma rays > X-rays > Ultraviolet > Visible > Infrared > Microwaves > Radio waves",
      "Radio waves > Infrared > Microwaves > Visible > X-rays",
      "Visible > Ultraviolet > Infrared > Radio waves"
    ],
    "correctIndex": 0,
    "solutionSteps": [
      "Electromagnetic spectrum in order of decreasing wavelength (longest to shortest):",
      "Radio waves (> 0.1 m) > Microwaves (10^-3 to 0.1 m) > Infrared (700 nm to 1 mm) > Visible light (400 to 700 nm) > Ultraviolet (1 to 400 nm) > X-rays (0.01 to 10 nm) > Gamma rays (< 10^-3 nm)."
    ],
    "hinglishMentorNote": "Bade Bhai Mentor Tip: Wavelength order: Radio > Micro > IR > Visible > UV > X-ray > Gamma (RMIVUXG trick). Isliye Option (A) bilkul sahi answer hai.",
    "shortcutTrick": "Shortcut / Exam Trick: RMIVUXG: Radio (longest) to Gamma (shortest)."
  },
  {
    "id": "rp-neet08-q034",
    "track": "NEET",
    "subject": "Physics",
    "chapterId": "neet-set08-34",
    "chapterName": "Ray Optics",
    "ncertRef": "NCERT 2026-27 (Ray Optics)",
    "yearTag": "NEET 2020",
    "format": "MCQ",
    "difficulty": "Easy",
    "prompt": "A thin convex lens of power +5.0 D is placed in coaxial contact with a thin concave lens of power -3.0 D. The equivalent power P and focal length f of this combination are:",
    "options": [
      "+2.0 D and +50 cm (converging)",
      "+8.0 D and +12.5 cm",
      "-2.0 D and -50 cm",
      "+2.0 D and +20 cm"
    ],
    "correctIndex": 0,
    "solutionSteps": [
      "Power of thin lenses in contact: P = P1 + P2 = (+5.0 D) + (-3.0 D) = +2.0 D.",
      "Focal length: f = 1 / P = 1 / (+2.0 D) = +0.50 m = +50 cm.",
      "Since net power is positive, the combination behaves as a converging lens."
    ],
    "hinglishMentorNote": "Bade Bhai Mentor Tip: P = P1 + P2 = +5 - 3 = +2 D. Focal length f = 1/P = 0.5 m = +50 cm (Converging). Isliye Option (A) bilkul sahi answer hai.",
    "shortcutTrick": "Shortcut / Exam Trick: P = +2 D => f = 100/2 = +50 cm."
  },
  {
    "id": "rp-neet08-q035",
    "track": "NEET",
    "subject": "Physics",
    "chapterId": "neet-set08-35",
    "chapterName": "Wave Optics",
    "ncertRef": "NCERT 2026-27 (Wave Optics)",
    "yearTag": "NEET PYQ",
    "format": "MCQ",
    "difficulty": "Moderate",
    "prompt": "In Young's double slit experiment, if the distance between the two slits is halved and the distance between the slits and the screen is doubled, the fringe width β will become:",
    "options": [
      "4 times the original value",
      "2 times the original value",
      "Halved",
      "Unchanged"
    ],
    "correctIndex": 0,
    "solutionSteps": [
      "Fringe width in YDSE is given by: β = λ·D / d.",
      "New parameters: d' = d/2 and D' = 2D.",
      "New fringe width: β' = λ·(2D) / (d/2) = 4·(λ·D / d) = 4·β."
    ],
    "hinglishMentorNote": "β = λD/d. D ko double (×2) aur d ko aadha (/2) kiya, toh (2)/(1/2) = 4 guna ho jayegi! Isliye Option (A) bilkul sahi answer hai.",
    "shortcutTrick": "β' = 2 / 0.5 = 4× β."
  },
  {
    "id": "rp-neet08-q036",
    "track": "NEET",
    "subject": "Physics",
    "chapterId": "neet-set08-36",
    "chapterName": "Units & Measurements",
    "ncertRef": "NCERT 2026-27 (Units & Measurements)",
    "yearTag": "NEET 2021",
    "format": "MCQ",
    "difficulty": "Tough",
    "prompt": "When adding measurements: 12.11 g, 18.0 g, and 1.012 g, the correct result reported according to rules of significant figures is:",
    "options": [
      "31.1 g (rounded to 1 decimal place)",
      "31.122 g",
      "31.12 g",
      "31 g"
    ],
    "correctIndex": 0,
    "solutionSteps": [
      "Arithmetic sum: 12.11 + 18.0 + 1.012 = 31.122 g.",
      "In addition/subtraction, the final result must retain only as many decimal places as the measurement with least number of decimal places.",
      "18.0 has only 1 decimal place.",
      "Rounding 31.122 to 1 decimal place gives 31.1 g."
    ],
    "hinglishMentorNote": "Bade Bhai Mentor Tip: Addition me answer least decimal places (18.0 me 1 decimal) tak round hota hai: 31.1 g. Isliye Option (A) bilkul sahi answer hai.",
    "shortcutTrick": "Shortcut / Exam Trick: Least decimal = 1 place => 31.1 g."
  },
  {
    "id": "rp-neet08-q037",
    "track": "NEET",
    "subject": "Physics",
    "chapterId": "neet-set08-37",
    "chapterName": "Kinematics",
    "ncertRef": "NCERT 2026-27 (Kinematics)",
    "yearTag": "NEET 2022",
    "format": "MCQ",
    "difficulty": "Easy",
    "prompt": "A ball thrown vertically upward returns to the thrower after a total time of flight of 6.0 s. The maximum height reached by the ball is (take g = 10 m/s^2):",
    "options": [
      "45 m",
      "90 m",
      "180 m",
      "20 m"
    ],
    "correctIndex": 0,
    "solutionSteps": [
      "Time of ascent equals time of descent: t_up = T / 2 = 6.0 s / 2 = 3.0 s.",
      "Initial upward speed: u = g * t_up = 10 m/s^2 * 3.0 s = 30 m/s.",
      "Maximum height: H = u^2 / (2 g) = (30)^2 / (2 * 10) = 900 / 20 = 45 m."
    ],
    "hinglishMentorNote": "Bade Bhai Mentor Tip: Total time 6s hai toh up jaane me 3s lagenge. H = 0.5 * g * t^2 = 0.5 * 10 * 9 = 45 m. Isliye Option (A) bilkul sahi answer hai.",
    "shortcutTrick": "Shortcut / Exam Trick: H = (1/2) * 10 * (3)^2 = 45 m."
  },
  {
    "id": "rp-neet08-q038",
    "track": "NEET",
    "subject": "Physics",
    "chapterId": "neet-set08-38",
    "chapterName": "Laws of Motion",
    "ncertRef": "NCERT 2026-27 (Laws of Motion)",
    "yearTag": "NEET 2020",
    "format": "MCQ",
    "difficulty": "Moderate",
    "prompt": "If the supporting cables of an elevator carrying a passenger of mass m break, the elevator falls freely with downward acceleration a = g. The apparent weight of the passenger on a weighing scale is:",
    "options": [
      "Zero (state of complete weightlessness)",
      "m * g",
      "2 * m * g",
      "m * g / 2"
    ],
    "correctIndex": 0,
    "solutionSteps": [
      "Apparent weight equation for downward acceleration: N = m (g - a).",
      "During free fall: a = g => N = m (g - g) = 0.",
      "The passenger exerts no contact force on the floor, experiencing weightlessness."
    ],
    "hinglishMentorNote": "Bade Bhai Mentor Tip: Cable break hone par elevator a = g se girti hai, apparent weight zero ho jata hai. Isliye Option (A) bilkul sahi answer hai.",
    "shortcutTrick": "Shortcut / Exam Trick: Free fall = Weightlessness (N = 0)."
  },
  {
    "id": "rp-neet08-q039",
    "track": "NEET",
    "subject": "Physics",
    "chapterId": "neet-set08-39",
    "chapterName": "Work, Power & Energy",
    "ncertRef": "NCERT 2026-27 (Work, Power & Energy)",
    "yearTag": "NEET 2021",
    "format": "MCQ",
    "difficulty": "Tough",
    "prompt": "A body of mass 2.0 kg falls freely from rest from a height of 10 m to the ground. The work done by the gravitational force on the body during this fall is (take g = 10 m/s^2):",
    "options": [
      "+200 J",
      "-200 J",
      "+100 J",
      "Zero"
    ],
    "correctIndex": 0,
    "solutionSteps": [
      "Gravitational force F_g = m * g acts vertically downward.",
      "Displacement h = 10 m is also vertically downward (theta = 0 deg).",
      "Work done W = F_g * h * cos(0) = (2.0 kg * 10 m/s^2) * 10 m = +200 J."
    ],
    "hinglishMentorNote": "Bade Bhai Mentor Tip: Gravity ka work done W = +mgh = 2 * 10 * 10 = +200 J hota hai (force aur displacement same direction me hain). Isliye Option (A) bilkul sahi answer hai.",
    "shortcutTrick": "Shortcut / Exam Trick: W = m g h = 2 * 10 * 10 = +200 J."
  },
  {
    "id": "rp-neet08-q040",
    "track": "NEET",
    "subject": "Physics",
    "chapterId": "neet-set08-40",
    "chapterName": "Rotational Motion",
    "ncertRef": "NCERT 2026-27 (Rotational Motion)",
    "yearTag": "NEET 2022",
    "format": "MCQ",
    "difficulty": "Easy",
    "prompt": "A solid uniform sphere and a hollow spherical shell of identical mass and radius roll down the same inclined plane from rest without slipping. Which reaches the bottom first?",
    "options": [
      "The solid sphere reaches first (has higher linear acceleration a = 5/7 g sin theta)",
      "The hollow sphere reaches first",
      "Both reach simultaneously",
      "Depends on the angle of inclination"
    ],
    "correctIndex": 0,
    "solutionSteps": [
      "Rolling acceleration on incline: a = (g sin theta) / [1 + I / (M R^2)].",
      "For solid sphere: I / (M R^2) = 2/5 => a_solid = (g sin theta) / (1 + 2/5) = (5/7) g sin theta ~= 0.714 g sin theta.",
      "For hollow sphere: I / (M R^2) = 2/3 => a_hollow = (g sin theta) / (1 + 2/3) = (3/5) g sin theta = 0.600 g sin theta.",
      "Since a_solid > a_hollow, solid sphere has greater acceleration and reaches bottom first."
    ],
    "hinglishMentorNote": "Bade Bhai Mentor Tip: Solid sphere ka moment of inertia chota hota hai isliye acceleration zyada hoti hai aur pehle pahuchti hai. Isliye Option (A) bilkul sahi answer hai.",
    "shortcutTrick": "Shortcut / Exam Trick: a_solid (5/7) > a_hollow (3/5) => Solid sphere wins."
  },
  {
    "id": "rp-neet08-q041",
    "track": "NEET",
    "subject": "Physics",
    "chapterId": "neet-set08-41",
    "chapterName": "Gravitation",
    "ncertRef": "NCERT 2026-27 (Gravitation)",
    "yearTag": "NEET 2020",
    "format": "MCQ",
    "difficulty": "Moderate",
    "prompt": "Two particles of masses m1 and m2 are separated by distance r. The work required to increase their separation from r to 2 r against gravitational attraction is:",
    "options": [
      "(G * m1 * m2) / (2 * r)",
      "-(G * m1 * m2) / (2 * r)",
      "(G * m1 * m2) / r",
      "2 * (G * m1 * m2) / r"
    ],
    "correctIndex": 0,
    "solutionSteps": [
      "Initial potential energy: U1 = -(G m1 m2) / r.",
      "Final potential energy: U2 = -(G m1 m2) / (2 r).",
      "Work done by external agent: W = U2 - U1 = -(G m1 m2) / (2 r) - [-(G m1 m2) / r] = (G m1 m2) / r * (1 - 1/2) = (G m1 m2) / (2 r)."
    ],
    "hinglishMentorNote": "Bade Bhai Mentor Tip: Work done W = U_final - U_initial = -GMm/2r - (-GMm/r) = +GMm/(2r). Isliye Option (A) bilkul sahi answer hai.",
    "shortcutTrick": "Shortcut / Exam Trick: W = (G m1 m2) / (2 r)."
  },
  {
    "id": "rp-neet08-q042",
    "track": "NEET",
    "subject": "Physics",
    "chapterId": "neet-set08-42",
    "chapterName": "Fluids",
    "ncertRef": "NCERT 2026-27 (Fluids)",
    "yearTag": "NEET 2021",
    "format": "MCQ",
    "difficulty": "Tough",
    "prompt": "Water flows steadily through a horizontal pipe of varying cross section. At a constriction where the cross-sectional area is narrower:",
    "options": [
      "Velocity of water is highest and pressure is lowest (Bernoulli principle)",
      "Velocity is lowest and pressure is highest",
      "Both velocity and pressure are highest",
      "Both velocity and pressure are lowest"
    ],
    "correctIndex": 0,
    "solutionSteps": [
      "From equation of continuity: A1 v1 = A2 v2 => Narrow area implies higher flow speed (v is highest).",
      "From Bernoulli theorem for horizontal pipe: P + (1/2) rho v^2 = constant.",
      "Where kinetic energy density (1/2 rho v^2) is highest, static pressure P must be lowest."
    ],
    "hinglishMentorNote": "Bade Bhai Mentor Tip: Narrow section me speed high hoti hai aur Bernoulli theorem ke hisaab se static pressure sabse kam hota hai. Isliye Option (A) bilkul sahi answer hai.",
    "shortcutTrick": "Shortcut / Exam Trick: Narrow constriction = High velocity, Low pressure."
  },
  {
    "id": "rp-neet08-q043",
    "track": "NEET",
    "subject": "Physics",
    "chapterId": "neet-set08-43",
    "chapterName": "Thermal Properties",
    "ncertRef": "NCERT 2026-27 (Thermal Properties)",
    "yearTag": "NEET 2022",
    "format": "MCQ",
    "difficulty": "Easy",
    "prompt": "Two metallic rods of identical length L and cross-sectional area A having thermal conductivities K1 and K2 are joined end-to-end in series. The equivalent thermal conductivity K_eq of the composite rod is:",
    "options": [
      "(2 * K1 * K2) / (K1 + K2)",
      "(K1 + K2) / 2",
      "sqrt(K1 * K2)",
      "(K1 * K2) / (K1 + K2)"
    ],
    "correctIndex": 0,
    "solutionSteps": [
      "In series thermal conduction, thermal resistances add: R_eq = R1 + R2.",
      "(2 L) / (K_eq * A) = L / (K1 * A) + L / (K2 * A).",
      "2 / K_eq = 1 / K1 + 1 / K2 = (K1 + K2) / (K1 * K2).",
      "K_eq = (2 * K1 * K2) / (K1 + K2) (harmonic mean)."
    ],
    "hinglishMentorNote": "Bade Bhai Mentor Tip: Series me composite rod ki equivalent thermal conductivity harmonic mean hoti hai: 2 K1 K2 / (K1 + K2). Isliye Option (A) bilkul sahi answer hai.",
    "shortcutTrick": "Shortcut / Exam Trick: K_eq = 2 K1 K2 / (K1 + K2)."
  },
  {
    "id": "rp-neet08-q044",
    "track": "NEET",
    "subject": "Physics",
    "chapterId": "neet-set08-44",
    "chapterName": "Oscillations",
    "ncertRef": "NCERT 2026-27 (Oscillations)",
    "yearTag": "NEET 2020",
    "format": "MCQ",
    "difficulty": "Moderate",
    "prompt": "The bob of a simple pendulum of time period T has mass m. If the bob is replaced by another bob of mass 2 m (doubled) keeping length L unchanged, the new time period will be:",
    "options": [
      "T (remains unchanged)",
      "2 * T",
      "T / 2",
      "T * sqrt(2)"
    ],
    "correctIndex": 0,
    "solutionSteps": [
      "Time period of simple pendulum: T = 2 pi * sqrt(L / g).",
      "The formula contains only length of pendulum L and acceleration due to gravity g.",
      "Time period is completely independent of the mass, density, or material of the bob."
    ],
    "hinglishMentorNote": "Bade Bhai Mentor Tip: Simple pendulum ka time period bob ke mass par depend nahi karta! Mass double karne par bhi T hi rahega. Isliye Option (A) bilkul sahi answer hai.",
    "shortcutTrick": "Shortcut / Exam Trick: T is independent of mass = T."
  },
  {
    "id": "rp-neet08-q045",
    "track": "NEET",
    "subject": "Physics",
    "chapterId": "neet-set08-45",
    "chapterName": "Electrostatics",
    "ncertRef": "NCERT 2026-27 (Electrostatics)",
    "yearTag": "NEET 2021",
    "format": "MCQ",
    "difficulty": "Tough",
    "prompt": "An electric dipole consists of charges +q and -q separated by distance 2 a. The electric potential V at any point on the equatorial plane (perpendicular bisector) of the dipole is:",
    "options": [
      "Zero everywhere",
      "q / (4 pi epsilon_0 r)",
      "q / (4 pi epsilon_0 a)",
      "Infinite"
    ],
    "correctIndex": 0,
    "solutionSteps": [
      "Any point P on the equatorial plane is equidistant from both charges: r_+ = r_-.",
      "Electric potential is a scalar sum: V = V_+ + V_- = (1 / 4 pi eps_0) * [ +q / r_+ + (-q) / r_- ].",
      "Since r_+ = r_-: V = 0 at all points on the equatorial plane."
    ],
    "hinglishMentorNote": "Bade Bhai Mentor Tip: Equatorial plane par har point positive aur negative charge se barabar distance par hota hai, isliye potential hamesha ZERO hota hai. Isliye Option (A) bilkul sahi answer hai.",
    "shortcutTrick": "Shortcut / Exam Trick: Equatorial potential of dipole = Zero."
  },
  {
    "id": "rp-neet08-q046",
    "track": "NEET",
    "subject": "Physics",
    "chapterId": "neet-set08-46",
    "chapterName": "Current Electricity",
    "ncertRef": "NCERT 2026-27 (Current Electricity)",
    "yearTag": "NEET 2022",
    "format": "MCQ",
    "difficulty": "Easy",
    "prompt": "A cylindrical wire of resistance R is stretched uniformly so that its length becomes n times its initial length (L' = n * L). The new resistance of the stretched wire is:",
    "options": [
      "n^2 * R",
      "n * R",
      "R / n^2",
      "R / n"
    ],
    "correctIndex": 0,
    "solutionSteps": [
      "During stretching, volume remains constant: V = A * L = A' * L'.",
      "Since L' = n * L, new area A' = A / n.",
      "New resistance: R' = rho * (L' / A') = rho * (n L) / (A / n) = n^2 * [rho L / A] = n^2 * R."
    ],
    "hinglishMentorNote": "Bade Bhai Mentor Tip: Wire ko stretch karne par length n guna hoti hai aur area 1/n ho jata hai: New resistance R' = n^2 R. Isliye Option (A) bilkul sahi answer hai.",
    "shortcutTrick": "Shortcut / Exam Trick: R' = n^2 * R."
  },
  {
    "id": "rp-neet08-q047",
    "track": "NEET",
    "subject": "Physics",
    "chapterId": "neet-set08-47",
    "chapterName": "Moving Charges",
    "ncertRef": "NCERT 2026-27 (Moving Charges)",
    "yearTag": "NEET 2020",
    "format": "MCQ",
    "difficulty": "Moderate",
    "prompt": "A standard cyclotron cannot be used to accelerate electrons to high kinetic energies because:",
    "options": [
      "Electrons have very small mass and quickly attain relativistic speeds, increasing mass and falling out of resonance with RF electric field",
      "Electrons have negative charge",
      "Electrons are deflected in wrong direction",
      "Electrons do not experience magnetic force"
    ],
    "correctIndex": 0,
    "solutionSteps": [
      "Cyclotron resonance condition requires frequency f = q B / (2 pi m) to be constant.",
      "Because electrons have extremely small rest mass, even modest energy gains accelerate them to near the speed of light.",
      "Relativistic mass increases: m = m_0 / sqrt(1 - v^2/c^2), decreasing orbital frequency.",
      "The electrons fall out of phase with alternating RF oscillator and cannot be accelerated further."
    ],
    "hinglishMentorNote": "Bade Bhai Mentor Tip: Electrons ka mass bohot kam hone se wo jaldi relativistic speed reach kar lete hain aur RF frequency se out-of-phase ho jaate hain. Isliye Option (A) bilkul sahi answer hai.",
    "shortcutTrick": "Shortcut / Exam Trick: Relativistic mass increase causes phase mismatch for electrons."
  },
  {
    "id": "rp-neet08-q048",
    "track": "NEET",
    "subject": "Physics",
    "chapterId": "neet-set08-48",
    "chapterName": "Alternating Current",
    "ncertRef": "NCERT 2026-27 (Alternating Current)",
    "yearTag": "NEET 2021",
    "format": "MCQ",
    "difficulty": "Tough",
    "prompt": "The inductive reactance of an inductor of inductance L connected to an alternating source of frequency f is X_L = 2 pi f L. When connected to a pure direct current (DC) source (f = 0), the ideal inductor offers:",
    "options": [
      "Zero reactance (behaves as a zero-resistance short circuit in steady state)",
      "Infinite resistance",
      "Reactance equal to L",
      "Reactance equal to 2 pi L"
    ],
    "correctIndex": 0,
    "solutionSteps": [
      "Inductive reactance X_L = 2 pi * f * L.",
      "For direct current (DC), frequency f = 0 Hz.",
      "Hence X_L = 2 pi * (0) * L = 0.",
      "In steady-state DC circuit, an ideal inductor offers zero opposition and acts as a plain conducting wire (short circuit)."
    ],
    "hinglishMentorNote": "Bade Bhai Mentor Tip: DC circuit me frequency f = 0 hoti hai, isliye inductor ka reactance X_L = 0 hota hai. Isliye Option (A) bilkul sahi answer hai.",
    "shortcutTrick": "Shortcut / Exam Trick: For DC (f=0): X_L = 0."
  },
  {
    "id": "rp-neet08-q049",
    "track": "NEET",
    "subject": "Physics",
    "chapterId": "neet-set08-49",
    "chapterName": "Ray Optics",
    "ncertRef": "NCERT 2026-27 (Ray Optics)",
    "yearTag": "NEET 2022",
    "format": "MCQ",
    "difficulty": "Easy",
    "prompt": "In a standard compound microscope, the objective lens and the eyepiece have:",
    "options": [
      "Objective has short focal length and small aperture; Eyepiece has larger focal length and larger aperture",
      "Objective has large focal length and large aperture; Eyepiece has short focal length",
      "Both have identical focal lengths",
      "Objective has long focal length and small aperture"
    ],
    "correctIndex": 0,
    "solutionSteps": [
      "The objective lens is placed very close to tiny object, so it requires a short focal length (f_o) and small aperture to collect light with minimal spherical aberration.",
      "The eyepiece functions as a simple magnifier to view real inverted image formed by objective, requiring a comparatively larger focal length (f_e > f_o) and larger aperture for comfortable viewing."
    ],
    "hinglishMentorNote": "Bade Bhai Mentor Tip: Compound microscope me objective lens choti focal length aur chote aperture ka hota hai, eyepiece bada hota hai. Isliye Option (A) bilkul sahi answer hai.",
    "shortcutTrick": "Shortcut / Exam Trick: Microscope: f_objective < f_eyepiece."
  },
  {
    "id": "rp-neet08-q050",
    "track": "NEET",
    "subject": "Physics",
    "chapterId": "neet-set08-50",
    "chapterName": "Dual Nature",
    "ncertRef": "NCERT 2026-27 (Dual Nature)",
    "yearTag": "NEET 2023",
    "format": "MCQ",
    "difficulty": "Moderate",
    "prompt": "A proton and an alpha particle (m_alpha = 4 m_p, q_alpha = 2 e) are accelerated from rest through the same potential difference V. The ratio of their de Broglie wavelengths (lambda_p / lambda_alpha) is:",
    "options": [
      "2 * sqrt(2) (or sqrt(8))",
      "sqrt(2)",
      "4",
      "1 / (2 * sqrt(2))"
    ],
    "correctIndex": 0,
    "solutionSteps": [
      "de Broglie wavelength: lambda = h / sqrt(2 m q V).",
      "For same V: lambda is proportional to 1 / sqrt(m * q).",
      "lambda_p / lambda_alpha = sqrt( (m_alpha * q_alpha) / (m_p * q_p) ).",
      "Substituting: sqrt( (4 m_p * 2 e) / (m_p * e) ) = sqrt(8) = 2 * sqrt(2)."
    ],
    "hinglishMentorNote": "Bade Bhai Mentor Tip: lambda proportional to 1/sqrt(mq). Proton aur alpha particle ka ratio sqrt(4*2) = sqrt(8) = 2 sqrt(2) hota hai. Isliye Option (A) bilkul sahi answer hai.",
    "shortcutTrick": "Shortcut / Exam Trick: lambda_p / lambda_alpha = sqrt(4 * 2) = 2 sqrt(2)."
  },
  {
    "id": "rp-neet08-q051",
    "track": "NEET",
    "subject": "Chemistry",
    "chapterId": "neet-set08-51",
    "chapterName": "Some Basic Concepts",
    "ncertRef": "NCERT 2026-27 (Some Basic Concepts)",
    "yearTag": "NEET 2020",
    "format": "MCQ",
    "difficulty": "Tough",
    "prompt": "A gaseous hydrocarbon contains 80% Carbon and 20% Hydrogen by mass. Its empirical formula is (Atomic mass: C = 12, H = 1):",
    "options": [
      "CH3",
      "CH4",
      "C2H6",
      "CH2"
    ],
    "correctIndex": 0,
    "solutionSteps": [
      "Moles of Carbon = 80 g / 12 g/mol = 6.67 mol.",
      "Moles of Hydrogen = 20 g / 1 g/mol = 20.0 mol.",
      "Simplest molar ratio: C = 6.67 / 6.67 = 1; H = 20.0 / 6.67 = 3.",
      "Empirical formula is CH3."
    ],
    "hinglishMentorNote": "Bade Bhai Mentor Tip: Moles ratio: C = 80/12 = 6.67, H = 20/1 = 20. Divide by 6.67 => C1H3 (CH3). Isliye Option (A) bilkul sahi answer hai.",
    "shortcutTrick": "Shortcut / Exam Trick: 80/12 : 20/1 = 1 : 3 => CH3."
  },
  {
    "id": "rp-neet08-q052",
    "track": "NEET",
    "subject": "Chemistry",
    "chapterId": "neet-set08-52",
    "chapterName": "Structure of Atom",
    "ncertRef": "NCERT 2026-27 (Structure of Atom)",
    "yearTag": "NEET PYQ",
    "format": "MCQ",
    "difficulty": "Easy",
    "prompt": "The ratio of the radius of the first orbit (n = 1) to that of the second orbit (n = 2) in hydrogen atom according to Bohr model is:",
    "options": [
      "1 : 4",
      "1 : 2",
      "1 : 8",
      "4 : 1"
    ],
    "correctIndex": 0,
    "solutionSteps": [
      "According to Bohr model, radius of nth orbit is given by: r_n = 0.529 × (n²/Z) Å.",
      "For hydrogen atom, Z = 1, so r_n ∝ n².",
      "r₁ / r₂ = (1)² / (2)² = 1/4 = 1 : 4."
    ],
    "hinglishMentorNote": "Bohr radius n² ke directly proportional hota hai. n=1 aur n=2 ka ratio 1² : 2² = 1 : 4 hoga! Isliye Option (A) bilkul sahi answer hai.",
    "shortcutTrick": "r ∝ n² => r₁/r₂ = 1²/2² = 1/4."
  },
  {
    "id": "rp-neet08-q053",
    "track": "NEET",
    "subject": "Chemistry",
    "chapterId": "neet-set08-53",
    "chapterName": "Classification",
    "ncertRef": "NCERT 2026-27 (Classification)",
    "yearTag": "NEET 2022",
    "format": "MCQ",
    "difficulty": "Moderate",
    "prompt": "Among the isoelectronic ions N^3-, O^2-, F^-, and Na^+ (all having 10 electrons), the correct decreasing order of ionic radii is:",
    "options": [
      "N^3- > O^2- > F^- > Na^+",
      "Na^+ > F^- > O^2- > N^3-",
      "F^- > O^2- > N^3- > Na^+",
      "N^3- > Na^+ > O^2- > F^-"
    ],
    "correctIndex": 0,
    "solutionSteps": [
      "For isoelectronic species, all ions possess identical electron count (10 electrons).",
      "Ionic size is inversely proportional to nuclear charge Z (number of protons).",
      "Protons: N (7), O (8), F (9), Na (11).",
      "Higher positive nuclear charge pulls electron cloud closer: N^3- (Z=7) has largest radius, Na^+ (Z=11) has smallest."
    ],
    "hinglishMentorNote": "Bade Bhai Mentor Tip: Isoelectronic species me negative charge badhne par radius badhta hai: N3- > O2- > F- > Na+. Isliye Option (A) bilkul sahi answer hai.",
    "shortcutTrick": "Shortcut / Exam Trick: Isoelectronic size: Anions > Cations => N^3- > O^2- > F^- > Na^+."
  },
  {
    "id": "rp-neet08-q054",
    "track": "NEET",
    "subject": "Chemistry",
    "chapterId": "neet-set08-54",
    "chapterName": "Chemical Bonding and Molecular Structure",
    "ncertRef": "NCERT 2026-27 (Chemical Bonding and Molecular Structure)",
    "yearTag": "NEET PYQ",
    "format": "MCQ",
    "difficulty": "Tough",
    "prompt": "Which one of the following species has a bond order of 2.5 according to Molecular Orbital Theory?",
    "options": [
      "O₂⁺",
      "N₂",
      "O₂",
      "O₂²⁻"
    ],
    "correctIndex": 0,
    "solutionSteps": [
      "Using MO electron count trick:",
      "14 e⁻ (N₂) => Bond order = 3.0.",
      "15 e⁻ (O₂⁺) => Bond order = 2.5.",
      "16 e⁻ (O₂) => Bond order = 2.0.",
      "18 e⁻ (O₂²⁻) => Bond order = 1.0.",
      "Thus, O₂⁺ has a bond order of 2.5."
    ],
    "hinglishMentorNote": "NEET Ka Super Trick: 14 electrons pe bond order 3.0 hota hai. 1 electron badhne ya ghatne par 0.5 kam hota hai! O₂⁺ has 15 e⁻ => BO = 2.5! Isliye Option (A) bilkul sahi answer hai.",
    "shortcutTrick": "14 e⁻ = 3.0, 15 e⁻ = 2.5 (O₂⁺)."
  },
  {
    "id": "rp-neet08-q055",
    "track": "NEET",
    "subject": "Chemistry",
    "chapterId": "neet-set08-55",
    "chapterName": "Chemical Bonding",
    "ncertRef": "NCERT 2026-27 (Chemical Bonding)",
    "yearTag": "NEET 2021",
    "format": "MCQ",
    "difficulty": "Easy",
    "prompt": "In the gaseous phosphorus pentachloride (PCl5) molecule having sp3d hybridization, the two axial P-Cl bonds are LONGER than the three equatorial P-Cl bonds because:",
    "options": [
      "Axial bond pairs suffer stronger repulsions from three equatorial bond pairs at 90 deg",
      "Equatorial bonds have greater d-character",
      "Axial bonds are ionic while equatorial bonds are covalent",
      "Chlorine atoms on axial positions are larger"
    ],
    "correctIndex": 0,
    "solutionSteps": [
      "PCl5 has trigonal bipyramidal geometry (sp3d).",
      "Equatorial P-Cl bonds make 120 deg angles with each other, suffering repulsion from 2 bond pairs at 90 deg.",
      "Each axial P-Cl bond makes 90 deg angles with three equatorial bonds, suffering repulsion from 3 bond pairs.",
      "To minimize this greater steric repulsion, axial bonds stretch and become longer and weaker than equatorial bonds."
    ],
    "hinglishMentorNote": "Bade Bhai Mentor Tip: PCl5 me axial bonds par 3 equatorial bonds se 90 deg par repulsion lagta hai, isliye axial bonds lambe aur kamzor hote hain. Isliye Option (A) bilkul sahi answer hai.",
    "shortcutTrick": "Shortcut / Exam Trick: PCl5: Axial bonds are longer due to 3 repulsions at 90 deg."
  },
  {
    "id": "rp-neet08-q056",
    "track": "NEET",
    "subject": "Chemistry",
    "chapterId": "neet-set08-56",
    "chapterName": "Thermodynamics",
    "ncertRef": "NCERT 2026-27 (Thermodynamics)",
    "yearTag": "NEET 2022",
    "format": "MCQ",
    "difficulty": "Moderate",
    "prompt": "The criterion for spontaneity of a chemical reaction occurring at constant temperature and pressure according to Gibbs free energy change (Delta G = Delta H - T * Delta S) is:",
    "options": [
      "Delta G must be NEGATIVE (Delta G < 0)",
      "Delta G must be positive (Delta G > 0)",
      "Delta G must be zero",
      "Delta H must always be zero"
    ],
    "correctIndex": 0,
    "solutionSteps": [
      "The Gibbs-Helmholtz equation relates enthalpy and entropy: Delta G = Delta H - T Delta S.",
      "A process is spontaneous if and only if the change in Gibbs free energy is negative: Delta G < 0.",
      "At equilibrium Delta G = 0; non-spontaneous process has Delta G > 0."
    ],
    "hinglishMentorNote": "Bade Bhai Mentor Tip: Constant T aur P par reaction ke spontaneous hone ke liye Delta G NEGATIVE (< 0) hona chahiye. Isliye Option (A) bilkul sahi answer hai.",
    "shortcutTrick": "Shortcut / Exam Trick: Spontaneous = Delta G < 0."
  },
  {
    "id": "rp-neet08-q057",
    "track": "NEET",
    "subject": "Chemistry",
    "chapterId": "neet-set08-57",
    "chapterName": "Thermodynamics",
    "ncertRef": "NCERT 2026-27 (Thermodynamics)",
    "yearTag": "NEET 2020",
    "format": "MCQ",
    "difficulty": "Tough",
    "prompt": "By international convention, the standard molar enthalpy of formation (Delta_f H^0) is assigned a value of ZERO for:",
    "options": [
      "Elements in their most stable standard reference physical states at 298 K and 1 bar",
      "All gaseous compounds",
      "Liquid water at 298 K",
      "All allotropes of carbon equally"
    ],
    "correctIndex": 0,
    "solutionSteps": [
      "By thermodynamic convention, standard enthalpy of formation of an element in its standard state (most stable allotropic state at 298.15 K and 1 bar) is taken as zero.",
      "Examples: C(graphite) = 0, O2(g) = 0, Br2(l) = 0, Na(s) = 0, Cl2(g) = 0.",
      "(Diamond, ozone, and liquid chlorine have non-zero Delta_f H^0)."
    ],
    "hinglishMentorNote": "Bade Bhai Mentor Tip: Most stable standard state me element ki standard enthalpy of formation ZERO maani jaati hai (e.g. C graphite = 0). Isliye Option (A) bilkul sahi answer hai.",
    "shortcutTrick": "Shortcut / Exam Trick: Delta_f H^0 = 0 for pure elements in stable standard state."
  },
  {
    "id": "rp-neet08-q058",
    "track": "NEET",
    "subject": "Chemistry",
    "chapterId": "neet-set08-58",
    "chapterName": "Equilibrium",
    "ncertRef": "NCERT 2026-27 (Equilibrium)",
    "yearTag": "NEET 2021",
    "format": "MCQ",
    "difficulty": "Easy",
    "prompt": "For the exothermic synthesis of sulfur trioxide: 2 SO2(g) + O2(g) <=> 2 SO3(g) with Delta H = -198 kJ, according to Le Chatelier principle, the yield of SO3 is MAXIMIZED by:",
    "options": [
      "Low temperature and High pressure",
      "High temperature and High pressure",
      "Low temperature and Low pressure",
      "High temperature and Low pressure"
    ],
    "correctIndex": 0,
    "solutionSteps": [
      "The forward reaction is exothermic (Delta H < 0). Lowering temperature favors forward heat-producing reaction.",
      "Gaseous moles: reactants = 2 + 1 = 3 moles; products = 2 moles (Delta n_g = -1).",
      "Increasing pressure shifts equilibrium to side with fewer gas moles (forward direction).",
      "Hence, optimal yield of SO3 requires Low temperature and High pressure."
    ],
    "hinglishMentorNote": "Bade Bhai Mentor Tip: Exothermic reaction me low temperature aur fewer gas moles wali side shift karne ke liye high pressure chahiye. Isliye Option (A) bilkul sahi answer hai.",
    "shortcutTrick": "Shortcut / Exam Trick: Exothermic + Delta n_g < 0 => Low Temp & High Pressure."
  },
  {
    "id": "rp-neet08-q059",
    "track": "NEET",
    "subject": "Chemistry",
    "chapterId": "neet-set08-59",
    "chapterName": "Equilibrium",
    "ncertRef": "NCERT 2026-27 (Equilibrium)",
    "yearTag": "NEET 2022",
    "format": "MCQ",
    "difficulty": "Moderate",
    "prompt": "When a strong electrolyte containing a common ion (such as NaCl) is added to a saturated aqueous solution of a sparingly soluble salt (AgCl):",
    "options": [
      "Solubility of AgCl decreases due to common ion effect shifting equilibrium backward",
      "Solubility of AgCl increases",
      "Solubility product K_sp increases",
      "AgCl dissolves completely"
    ],
    "correctIndex": 0,
    "solutionSteps": [
      "Equilibrium: AgCl(s) <=> Ag^+(aq) + Cl^-(aq).",
      "Adding NaCl introduces common Cl^- ions, drastically increasing [Cl^-].",
      "To keep ionic product equal to solubility product K_sp = [Ag^+][Cl^-], equilibrium shifts in reverse direction (Le Chatelier principle), precipitating AgCl and decreasing its solubility."
    ],
    "hinglishMentorNote": "Bade Bhai Mentor Tip: Common ion (Cl-) add karne par AgCl ki solubility ghat jaati hai (Common Ion Effect). Isliye Option (A) bilkul sahi answer hai.",
    "shortcutTrick": "Shortcut / Exam Trick: Common ion decreases solubility."
  },
  {
    "id": "rp-neet08-q060",
    "track": "NEET",
    "subject": "Chemistry",
    "chapterId": "neet-set08-60",
    "chapterName": "Redox",
    "ncertRef": "NCERT 2026-27 (Redox)",
    "yearTag": "NEET 2020",
    "format": "MCQ",
    "difficulty": "Tough",
    "prompt": "A redox reaction in which the same single chemical element simultaneously undergoes both oxidation and reduction is called a disproportionation reaction. A classic example is:",
    "options": [
      "2 H2O2 -> 2 H2O + O2 (oxygen oxidizes from -1 to 0 and reduces to -2)",
      "Zn + CuSO4 -> ZnSO4 + Cu",
      "C + O2 -> CO2",
      "CH4 + 2 O2 -> CO2 + 2 H2O"
    ],
    "correctIndex": 0,
    "solutionSteps": [
      "In hydrogen peroxide (H2O2), oxygen is in -1 oxidation state.",
      "In H2O, oxygen is reduced to -2.",
      "In O2, oxygen is oxidized to 0.",
      "Because the same element (oxygen) is simultaneously oxidized and reduced, it is a disproportionation reaction."
    ],
    "hinglishMentorNote": "Bade Bhai Mentor Tip: Disproportionation me ek hi element ka oxidation aur reduction dono hota hai: H2O2 me oxygen -1 se 0 aur -2 me jata hai. Isliye Option (A) bilkul sahi answer hai.",
    "shortcutTrick": "Shortcut / Exam Trick: Disproportionation = Same element oxidized & reduced."
  },
  {
    "id": "rp-neet08-q061",
    "track": "NEET",
    "subject": "Chemistry",
    "chapterId": "neet-set08-61",
    "chapterName": "Solutions",
    "ncertRef": "NCERT 2026-27 (Solutions)",
    "yearTag": "NEET 2021",
    "format": "MCQ",
    "difficulty": "Easy",
    "prompt": "An azeotropic mixture (azeotrope) of two liquids is a binary mixture that:",
    "options": [
      "Boils at a constant temperature and distills over with identical composition in liquid and vapor phases",
      "Can be completely separated by fractional distillation",
      "Exhibits ideal Raoult law behavior",
      "Forms a precipitate at room temperature"
    ],
    "correctIndex": 0,
    "solutionSteps": [
      "Azeotropes are binary liquid mixtures having the same composition in liquid and vapor phases.",
      "They boil at a constant temperature and cannot be separated into pure components by fractional distillation.",
      "Minimum boiling azeotrope shows large positive deviation from Raoult law (e.g. 95% ethanol + 5% water); maximum boiling shows large negative deviation (e.g. 68% HNO3 + 32% water)."
    ],
    "hinglishMentorNote": "Bade Bhai Mentor Tip: Azeotropes constant temperature par boil karte hain aur inka liquid aur vapor composition exactly same hota hai. Isliye Option (A) bilkul sahi answer hai.",
    "shortcutTrick": "Shortcut / Exam Trick: Azeotrope = Constant boiling mixture (cannot separate by distillation)."
  },
  {
    "id": "rp-neet08-q062",
    "track": "NEET",
    "subject": "Chemistry",
    "chapterId": "neet-set08-62",
    "chapterName": "Solutions",
    "ncertRef": "NCERT 2026-27 (Solutions)",
    "yearTag": "NEET 2022",
    "format": "MCQ",
    "difficulty": "Moderate",
    "prompt": "Colligative properties of dilute solutions (such as osmotic pressure, freezing point depression, and boiling point elevation) depend strictly on the:",
    "options": [
      "Number of solute particles present in solution, independent of their chemical nature",
      "Chemical identity and reactivity of solute molecules",
      "Color and smell of solute",
      "Charge on the solvent molecules"
    ],
    "correctIndex": 0,
    "solutionSteps": [
      "Colligative properties (Latin colligatus, meaning bound together) depend solely on the ratio of the number of solute particles to the number of solvent molecules in solution.",
      "They are completely independent of the chemical identity, structure, size, or nature of the solute particles."
    ],
    "hinglishMentorNote": "Bade Bhai Mentor Tip: Colligative properties sirf solute particles ke number par depend karti hain, unke nature par nahi. Isliye Option (A) bilkul sahi answer hai.",
    "shortcutTrick": "Shortcut / Exam Trick: Colligative properties = Depend only on particle count."
  },
  {
    "id": "rp-neet08-q063",
    "track": "NEET",
    "subject": "Chemistry",
    "chapterId": "neet-set08-63",
    "chapterName": "Electrochemistry",
    "ncertRef": "NCERT 2026-27 (Electrochemistry)",
    "yearTag": "NEET 2020",
    "format": "MCQ",
    "difficulty": "Tough",
    "prompt": "Kohlrausch law of independent migration of ions states that the limiting molar conductivity of an electrolyte (Lambda_m^0) can be expressed as:",
    "options": [
      "The sum of the individual limiting ionic conductivities of its constituent cations and anions",
      "The product of conductivities of cations and anions",
      "The difference between cation and anion conductivities",
      "Independent of the charge on ions"
    ],
    "correctIndex": 0,
    "solutionSteps": [
      "Kohlrausch law: Lambda_m^0 = nu_+ * lambda_+^0 + nu_- * lambda_-^0.",
      "At infinite dilution, each ion makes a definite, independent contribution to the total molar conductivity of an electrolyte, regardless of the nature of the co-ion.",
      "This allows calculation of Lambda_m^0 for weak electrolytes (e.g. CH3COOH) from strong electrolyte data."
    ],
    "hinglishMentorNote": "Bade Bhai Mentor Tip: Kohlrausch law ke hisaab se infinite dilution par total molar conductivity cations aur anions ke conductivities ka sum hoti hai. Isliye Option (A) bilkul sahi answer hai.",
    "shortcutTrick": "Shortcut / Exam Trick: Kohlrausch law = Sum of individual ionic conductivities."
  },
  {
    "id": "rp-neet08-q064",
    "track": "NEET",
    "subject": "Chemistry",
    "chapterId": "neet-set08-64",
    "chapterName": "Electrochemistry",
    "ncertRef": "NCERT 2026-27 (Electrochemistry)",
    "yearTag": "NEET 2021",
    "format": "MCQ",
    "difficulty": "Easy",
    "prompt": "In a lead storage rechargeable battery commonly used in automobiles, during discharge the anode and cathode materials are respectively:",
    "options": [
      "Lead (Pb) at the anode and Lead dioxide (PbO2) at the cathode",
      "PbO2 at anode and Pb at cathode",
      "Lead sulfate (PbSO4) at both electrodes",
      "Zinc at anode and Carbon at cathode"
    ],
    "correctIndex": 0,
    "solutionSteps": [
      "In lead accumulator: Anode is spongy lead (Pb) and Cathode is a grid of lead packed with lead dioxide (PbO2).",
      "Electrolyte is 38% H2SO4 solution (density 1.30 g/mL).",
      "During discharge, both electrodes are converted into lead sulfate: Pb(s) + PbO2(s) + 2 H2SO4(aq) -> 2 PbSO4(s) + 2 H2O."
    ],
    "hinglishMentorNote": "Bade Bhai Mentor Tip: Lead storage battery me discharge ke dauraan Anode Pb hota hai aur Cathode PbO2 hota hai (electrolyte H2SO4). Isliye Option (A) bilkul sahi answer hai.",
    "shortcutTrick": "Shortcut / Exam Trick: Lead accumulator: Anode = Pb, Cathode = PbO2."
  },
  {
    "id": "rp-neet08-q065",
    "track": "NEET",
    "subject": "Chemistry",
    "chapterId": "neet-set08-65",
    "chapterName": "Chemical Kinetics",
    "ncertRef": "NCERT 2026-27 (Chemical Kinetics)",
    "yearTag": "NEET 2022",
    "format": "MCQ",
    "difficulty": "Moderate",
    "prompt": "For a first-order reaction R -> P, a linear plot of log10[R] on the y-axis against time t on the x-axis has a slope equal to:",
    "options": [
      "-k / 2.303",
      "-k",
      "+k / 2.303",
      "-2.303 / k"
    ],
    "correctIndex": 0,
    "solutionSteps": [
      "First-order integrated rate law: [R] = [R]_0 * e^(-k t).",
      "Taking natural log: ln[R] = ln[R]_0 - k t.",
      "Converting to base 10 log: log10[R] = log10[R]_0 - (k / 2.303) * t.",
      "In linear form y = m x + c: slope m = -k / 2.303, y-intercept c = log10[R]_0."
    ],
    "hinglishMentorNote": "Bade Bhai Mentor Tip: First-order me log10[R] vs time graph ka slope -k / 2.303 hota hai. Isliye Option (A) bilkul sahi answer hai.",
    "shortcutTrick": "Shortcut / Exam Trick: Slope of log[R] vs t = -k / 2.303."
  },
  {
    "id": "rp-neet08-q066",
    "track": "NEET",
    "subject": "Chemistry",
    "chapterId": "neet-set08-66",
    "chapterName": "Chemical Kinetics",
    "ncertRef": "NCERT 2026-27 (Chemical Kinetics)",
    "yearTag": "NEET 2020",
    "format": "MCQ",
    "difficulty": "Tough",
    "prompt": "Acid-catalyzed hydrolysis of ethyl acetate: CH3COOC2H5 + H2O -(H^+)-> CH3COOH + C2H5OH is a bimolecular reaction that behaves kinetically as:",
    "options": [
      "Pseudo first-order reaction (water is present in large excess)",
      "Zero-order reaction",
      "Second-order reaction",
      "Third-order reaction"
    ],
    "correctIndex": 0,
    "solutionSteps": [
      "Rate law: Rate = k' [CH3COOC2H5] [H2O].",
      "Because water is the solvent, its concentration (~55.5 M) is present in overwhelming excess and remains virtually constant throughout.",
      "The term k' [H2O] is lumped into a new apparent rate constant k = k' [H2O], so Rate = k [CH3COOC2H5].",
      "This is a classic Pseudo first-order reaction."
    ],
    "hinglishMentorNote": "Bade Bhai Mentor Tip: Ester hydrolysis me water excess me hota hai isliye yeh Pseudo first-order reaction kehlati hai. Isliye Option (A) bilkul sahi answer hai.",
    "shortcutTrick": "Shortcut / Exam Trick: Ester hydrolysis = Pseudo first-order."
  },
  {
    "id": "rp-neet08-q067",
    "track": "NEET",
    "subject": "Chemistry",
    "chapterId": "neet-set08-67",
    "chapterName": "The d- and f-Block Elements",
    "ncertRef": "NCERT 2026-27 (The d- and f-Block Elements)",
    "yearTag": "NEET PYQ",
    "format": "MCQ",
    "difficulty": "Easy",
    "prompt": "Which of the following 3d transition series divalent metal ions possesses the highest spin-only magnetic moment?",
    "options": [
      "Mn²⁺",
      "Fe²⁺",
      "Co²⁺",
      "Ni²⁺"
    ],
    "correctIndex": 0,
    "solutionSteps": [
      "Spin-only magnetic moment μ = √[n(n+2)] BM, where n is the number of unpaired electrons.",
      "Mn²⁺ (3d⁵): 5 unpaired electrons => μ = √[5(7)] = √35 ≈ 5.92 BM.",
      "Fe²⁺ (3d⁶): 4 unpaired electrons => μ = √24 ≈ 4.90 BM.",
      "Co²⁺ (3d⁷): 3 unpaired electrons => μ = √15 ≈ 3.87 BM.",
      "Ni²⁺ (3d⁸): 2 unpaired electrons => μ = √8 ≈ 2.83 BM.",
      "Hence, Mn²⁺ has the highest magnetic moment."
    ],
    "hinglishMentorNote": "3d⁵ half-filled configuration mein maximum 5 unpaired electrons hote hain, isliye Mn²⁺ ka magnetic moment sabse high (5.92 BM) hota hai! Isliye Option (A) bilkul sahi answer hai.",
    "shortcutTrick": "n=5 unpaired e⁻ in Mn²⁺ => max μ = √35 = 5.92 BM."
  },
  {
    "id": "rp-neet08-q068",
    "track": "NEET",
    "subject": "Chemistry",
    "chapterId": "neet-set08-68",
    "chapterName": "d-Block",
    "ncertRef": "NCERT 2026-27 (d-Block)",
    "yearTag": "NEET 2022",
    "format": "MCQ",
    "difficulty": "Moderate",
    "prompt": "Transition metals exhibit very high melting and boiling points and high enthalpies of atomization primarily due to:",
    "options": [
      "Strong interatomic metallic bonding involving both (n-1)d and ns electrons",
      "Weak van der Waals forces",
      "Presence of ionic lattice bonds",
      "Hydrogen bonding"
    ],
    "correctIndex": 0,
    "solutionSteps": [
      "Transition metals have high densities and melting points because unpaired (n-1)d electrons participate along with outer ns electrons in metallic bonding.",
      "The greater the number of unpaired d-electrons, the stronger is the interatomic metallic cohesion, leading to very high enthalpies of atomization."
    ],
    "hinglishMentorNote": "Bade Bhai Mentor Tip: Transition metals me (n-1)d aur ns dono electrons metallic bonding me participate karte hain, isliye melting point aur atomization energy high hoti hai. Isliye Option (A) bilkul sahi answer hai.",
    "shortcutTrick": "Shortcut / Exam Trick: High atomization energy = (n-1)d + ns electron metallic bonding."
  },
  {
    "id": "rp-neet08-q069",
    "track": "NEET",
    "subject": "Chemistry",
    "chapterId": "neet-set08-69",
    "chapterName": "Coordination",
    "ncertRef": "NCERT 2026-27 (Coordination)",
    "yearTag": "NEET 2020",
    "format": "MCQ",
    "difficulty": "Tough",
    "prompt": "A polydentate ligand that binds to a central metal ion through two or more donor atoms forming a stable cyclic ring structure is a chelating ligand. Examples include:",
    "options": [
      "Oxalate ion (ox^2-) and Ethylenediamine (en)",
      "Ammonia (NH3) and Water (H2O)",
      "Chloride (Cl^-) and Cyanide (CN^-)",
      "Thiocyanate (SCN^-) only"
    ],
    "correctIndex": 0,
    "solutionSteps": [
      "Bidentate or polydentate ligands (such as ethylenediamine, H2N-CH2-CH2-NH2, and oxalate ion, C2O4^2-) coordinate to a single metal ion to form 5- or 6-membered chelate rings.",
      "Chelate complexes possess enhanced thermodynamic stability compared to similar complexes with monodentate ligands (Chelate effect)."
    ],
    "hinglishMentorNote": "Bade Bhai Mentor Tip: Ethylenediamine (en) aur Oxalate (ox) bidentate chelating ligands hain jo stable ring banate hain. Isliye Option (A) bilkul sahi answer hai.",
    "shortcutTrick": "Shortcut / Exam Trick: Chelating ligands = Oxalate (ox) and Ethylenediamine (en)."
  },
  {
    "id": "rp-neet08-q070",
    "track": "NEET",
    "subject": "Chemistry",
    "chapterId": "neet-set08-70",
    "chapterName": "Coordination Compounds",
    "ncertRef": "NCERT 2026-27 (Coordination Compounds)",
    "yearTag": "NEET PYQ",
    "format": "MCQ",
    "difficulty": "Easy",
    "prompt": "The coordination number and oxidation state of cobalt in the complex [Co(en)₂Cl₂]⁺ are respectively:",
    "options": [
      "6 and +3",
      "4 and +3",
      "6 and +2",
      "4 and +2"
    ],
    "correctIndex": 0,
    "solutionSteps": [
      "Ethane-1,2-diamine ('en') is a bidentate neutral ligand (denticity = 2).",
      "Two 'en' ligands provide 2 × 2 = 4 donor atoms; two Cl⁻ ligands provide 2 donor atoms. Total coordination number = 4 + 2 = 6.",
      "Oxidation state: x + 2(0) + 2(-1) = +1 => x - 2 = +1 => x = +3.",
      "Thus, coordination number = 6 and oxidation state = +3."
    ],
    "hinglishMentorNote": "'en' bidentate ligand hai, 2 'en' matlab 4 bonds + 2 Cl ke bonds = 6 coordination number (octahedral complex)! Isliye Option (A) bilkul sahi answer hai.",
    "shortcutTrick": "CN = 2(2) + 2(1) = 6. Oxidation: x - 2 = +1 => x = +3."
  },
  {
    "id": "rp-neet08-q071",
    "track": "NEET",
    "subject": "Chemistry",
    "chapterId": "neet-set08-71",
    "chapterName": "Organic Basics",
    "ncertRef": "NCERT 2026-27 (Organic Basics)",
    "yearTag": "NEET 2022",
    "format": "MCQ",
    "difficulty": "Moderate",
    "prompt": "The Kjeldahl method for estimation of nitrogen in organic compounds FAILS (cannot estimate nitrogen) for which of the following classes of compounds?",
    "options": [
      "Nitro compounds (-NO2), Azo compounds (-N=N-), and Pyridine ring nitrogen",
      "Simple primary aliphatic amines",
      "Urea",
      "Acetamide"
    ],
    "correctIndex": 0,
    "solutionSteps": [
      "In Kjeldahl method, nitrogen is converted into ammonium sulfate (NH4)2SO4 by heating with concentrated H2SO4.",
      "Nitrogen present in nitro groups (-NO2), azo groups (-N=N-), and in heterocyclic rings (e.g. pyridine, quinoline) does NOT get converted into ammonium sulfate under these conditions.",
      "Hence Kjeldahl method is not applicable to these compounds."
    ],
    "hinglishMentorNote": "Bade Bhai Mentor Tip: Kjeldahl method Nitro (-NO2), Azo (-N=N-) aur Pyridine compounds par fail ho jata hai. Isliye Option (A) bilkul sahi answer hai.",
    "shortcutTrick": "Shortcut / Exam Trick: Kjeldahl fails for: Nitro, Azo, and Pyridine."
  },
  {
    "id": "rp-neet08-q072",
    "track": "NEET",
    "subject": "Chemistry",
    "chapterId": "neet-set08-72",
    "chapterName": "Organic Basics",
    "ncertRef": "NCERT 2026-27 (Organic Basics)",
    "yearTag": "NEET 2020",
    "format": "MCQ",
    "difficulty": "Tough",
    "prompt": "Hyperconjugation (Nathan-Baker effect / no-bond resonance) involves the delocalization of:",
    "options": [
      "Sigma electrons of C-H bond of an alkyl group into an adjacent empty or partially filled p-orbital or pi-orbital",
      "Pi electrons into adjacent sigma bonds",
      "Lone pairs into d-orbitals",
      "Non-bonding electrons only"
    ],
    "correctIndex": 0,
    "solutionSteps": [
      "Hyperconjugation is a permanent electron displacement effect.",
      "It involves overlapping of sigma-electrons of C(sp3)-H bond with an adjacent vacant 2p-orbital (in carbocation) or unhybridized p-orbital (in free radical or alkene).",
      "The stability of carbocations and alkenes increases with the number of alpha-hydrogens available for hyperconjugation."
    ],
    "hinglishMentorNote": "Bade Bhai Mentor Tip: Hyperconjugation me alpha C-H sigma electrons vacant p-orbital ke saath delocalize hote hain (No-bond resonance). Isliye Option (A) bilkul sahi answer hai.",
    "shortcutTrick": "Shortcut / Exam Trick: Hyperconjugation = Sigma C-H into empty p-orbital."
  },
  {
    "id": "rp-neet08-q073",
    "track": "NEET",
    "subject": "Chemistry",
    "chapterId": "neet-set08-73",
    "chapterName": "Hydrocarbons",
    "ncertRef": "NCERT 2026-27 (Hydrocarbons)",
    "yearTag": "NEET 2021",
    "format": "MCQ",
    "difficulty": "Easy",
    "prompt": "In the Wurtz reaction: 2 R-X + 2 Na -(dry ether)-> R-R + 2 NaX, symmetrical alkanes are synthesized. Which of the following alkanes CANNOT be prepared by Wurtz reaction?",
    "options": [
      "Methane (CH4)",
      "Ethane",
      "n-Butane",
      "n-Hexane"
    ],
    "correctIndex": 0,
    "solutionSteps": [
      "Wurtz reaction involves coupling of two alkyl radicals: R* + *R -> R-R.",
      "The smallest alkane produced by coupling two methyl radicals (CH3* + *CH3) is ethane (CH3-CH3, 2 carbons).",
      "Methane contains only 1 carbon atom and can never be synthesized by Wurtz reaction."
    ],
    "hinglishMentorNote": "Bade Bhai Mentor Tip: Wurtz reaction se Methane (CH4) kabhi nahi ban sakta kyunki coupling me minimum 2 carbons (Ethane) bante hain. Isliye Option (A) bilkul sahi answer hai.",
    "shortcutTrick": "Shortcut / Exam Trick: Wurtz reaction cannot make Methane (CH4)."
  },
  {
    "id": "rp-neet08-q074",
    "track": "NEET",
    "subject": "Chemistry",
    "chapterId": "neet-set08-74",
    "chapterName": "Hydrocarbons",
    "ncertRef": "NCERT 2026-27 (Hydrocarbons)",
    "yearTag": "NEET PYQ",
    "format": "MCQ",
    "difficulty": "Moderate",
    "prompt": "The addition of HBr to propene in the presence of benzoyl peroxide (peroxide effect or Kharasch effect) yields predominantly:",
    "options": [
      "1-bromopropane",
      "2-bromopropane",
      "1,2-dibromopropane",
      "2-bromopropene"
    ],
    "correctIndex": 0,
    "solutionSteps": [
      "In the presence of organic peroxides (like benzoyl peroxide), the addition of HBr to an unsymmetrical alkene proceeds via a free-radical mechanism.",
      "Br· radical attacks the less substituted terminal carbon of propene (CH₃-CH=CH₂) to generate the more stable secondary free radical (CH₃-ĊH-CH₂Br).",
      "Subsequent abstraction of hydrogen gives 1-bromopropane (anti-Markovnikov product)."
    ],
    "hinglishMentorNote": "Peroxide effect sirf HBr ke case mein hota hai (HCl aur HI mein nahi)! Propene + HBr + Peroxide = 1-bromopropane (Anti-Markovnikov). Isliye Option (A) bilkul sahi answer hai.",
    "shortcutTrick": "HBr + Peroxide => Anti-Markovnikov => 1-bromopropane."
  },
  {
    "id": "rp-neet08-q075",
    "track": "NEET",
    "subject": "Chemistry",
    "chapterId": "neet-set08-75",
    "chapterName": "Haloalkanes",
    "ncertRef": "NCERT 2026-27 (Haloalkanes)",
    "yearTag": "NEET 2020",
    "format": "MCQ",
    "difficulty": "Tough",
    "prompt": "The unimolecular nucleophilic substitution (SN1) reaction of alkyl halides proceeds via a two-step mechanism. The correct decreasing order of reactivity of alkyl halides towards SN1 is:",
    "options": [
      "Tertiary (3 deg) > Secondary (2 deg) > Primary (1 deg) > Methyl halide",
      "Primary > Secondary > Tertiary",
      "Methyl > Primary > Secondary",
      "Secondary > Primary > Tertiary"
    ],
    "correctIndex": 0,
    "solutionSteps": [
      "The rate-determining step in SN1 is the heterolytic cleavage of C-X bond to form a carbocation intermediate.",
      "The more stable the carbocation, the faster the reaction.",
      "Stability of carbocations: 3 deg (9 alpha-H) > 2 deg (6 alpha-H) > 1 deg (3 alpha-H) > CH3^+.",
      "Hence SN1 reactivity order is: 3 deg > 2 deg > 1 deg > Methyl."
    ],
    "hinglishMentorNote": "Bade Bhai Mentor Tip: SN1 reaction carbocation intermediate ke through hoti hai, isliye order 3 deg > 2 deg > 1 deg hota hai. Isliye Option (A) bilkul sahi answer hai.",
    "shortcutTrick": "Shortcut / Exam Trick: SN1 reactivity = 3 deg > 2 deg > 1 deg (carbocation stability)."
  },
  {
    "id": "rp-neet08-q076",
    "track": "NEET",
    "subject": "Chemistry",
    "chapterId": "neet-set08-76",
    "chapterName": "Haloalkanes",
    "ncertRef": "NCERT 2026-27 (Haloalkanes)",
    "yearTag": "NEET 2021",
    "format": "MCQ",
    "difficulty": "Easy",
    "prompt": "Chloroform (CHCl3) is stored in closed dark brown bottles completely filled to the brim because in the presence of air and sunlight, it slowly oxidizes to form an extremely poisonous gas called:",
    "options": [
      "Phosgene (Carbonyl chloride, COCl2)",
      "Mustard gas",
      "Tear gas",
      "Carbon monoxide"
    ],
    "correctIndex": 0,
    "solutionSteps": [
      "2 CHCl3 + O2 -(light)-> 2 COCl2 (phosgene) + 2 HCl.",
      "Phosgene (carbonyl chloride, COCl2) is an insidious, deadly choking toxic gas.",
      "Brown bottles prevent light entry, filling to the neck excludes air, and addition of 1% ethanol converts any formed phosgene into harmless non-toxic diethyl carbonate."
    ],
    "hinglishMentorNote": "Bade Bhai Mentor Tip: Chloroform sunlight aur air ki presence me poisonous Phosgene gas (COCl2) banata hai. Isliye Option (A) bilkul sahi answer hai.",
    "shortcutTrick": "Shortcut / Exam Trick: Chloroform oxidation = Phosgene (COCl2)."
  },
  {
    "id": "rp-neet08-q077",
    "track": "NEET",
    "subject": "Chemistry",
    "chapterId": "neet-set08-77",
    "chapterName": "Alcohols",
    "ncertRef": "NCERT 2026-27 (Alcohols)",
    "yearTag": "NEET 2022",
    "format": "MCQ",
    "difficulty": "Moderate",
    "prompt": "Lucas reagent (an equimolar mixture of concentrated HCl and anhydrous ZnCl2) distinguishes alcohols by the speed of appearance of insoluble alkyl chloride turbidity. Turbidity appears IMMEDIATELY with:",
    "options": [
      "Tertiary (3 deg) alcohols",
      "Secondary (2 deg) alcohols (appears after 5 minutes)",
      "Primary (1 deg) alcohols (remains clear at room temperature)",
      "Methanol"
    ],
    "correctIndex": 0,
    "solutionSteps": [
      "Lucas test proceeds via SN1 carbocation mechanism: R-OH + HCl -(anhyd ZnCl2)-> R-Cl + H2O.",
      "Tertiary carbocations form instantly, so 3 deg alcohols produce turbidity IMMEDIATELY.",
      "Secondary alcohols form turbidity in about 5 minutes.",
      "Primary alcohols do not form turbidity at room temperature, requiring heating."
    ],
    "hinglishMentorNote": "Bade Bhai Mentor Tip: Lucas test: 3 deg alcohol immediately turbidity deta hai, 2 deg 5 min me, aur 1 deg room temp par turbidity nahi deta. Isliye Option (A) bilkul sahi answer hai.",
    "shortcutTrick": "Shortcut / Exam Trick: Lucas test: 3 deg = Immediate; 2 deg = 5 min; 1 deg = No turbidity."
  },
  {
    "id": "rp-neet08-q078",
    "track": "NEET",
    "subject": "Chemistry",
    "chapterId": "neet-set08-78",
    "chapterName": "Alcohols",
    "ncertRef": "NCERT 2026-27 (Alcohols)",
    "yearTag": "NEET 2020",
    "format": "MCQ",
    "difficulty": "Tough",
    "prompt": "Williamson ether synthesis involves the reaction of a sodium alkoxide (R-O^- Na^+) with a primary alkyl halide (R'-X). The reaction proceeds via which nucleophilic mechanism?",
    "options": [
      "SN2 displacement of halide ion by alkoxide ion",
      "SN1 substitution via carbocation",
      "E2 elimination",
      "Electrophilic addition"
    ],
    "correctIndex": 0,
    "solutionSteps": [
      "Williamson ether synthesis is an SN2 reaction where the nucleophilic alkoxide ion attacks the primary alkyl halide from backside: R-O^- + R'-CH2-X -> R-O-CH2-R' + X^-.",
      "If a tertiary alkyl halide is used, the strongly basic alkoxide causes E2 elimination instead, yielding alkene as major product."
    ],
    "hinglishMentorNote": "Bade Bhai Mentor Tip: Williamson ether synthesis SN2 mechanism se hoti hai; 3 deg alkyl halide use karne par alkene banti hai. Isliye Option (A) bilkul sahi answer hai.",
    "shortcutTrick": "Shortcut / Exam Trick: Williamson ether synthesis = SN2 mechanism."
  },
  {
    "id": "rp-neet08-q079",
    "track": "NEET",
    "subject": "Chemistry",
    "chapterId": "neet-set08-79",
    "chapterName": "Aldehydes",
    "ncertRef": "NCERT 2026-27 (Aldehydes)",
    "yearTag": "NEET 2021",
    "format": "MCQ",
    "difficulty": "Easy",
    "prompt": "When formaldehyde (methanal, HCHO) is heated with 50% concentrated aqueous sodium hydroxide (NaOH), it undergoes disproportionation (Cannizzaro reaction) to produce:",
    "options": [
      "Methanol (CH3OH) and Sodium formate (HCOONa)",
      "Ethanol and Sodium acetate",
      "Formic acid and Carbon dioxide",
      "Methane and Water"
    ],
    "correctIndex": 0,
    "solutionSteps": [
      "Formaldehyde has no alpha-hydrogen atom.",
      "In concentrated NaOH, one molecule of HCHO acts as hydride donor (oxidized to formate anion, HCOO^-), while the second molecule accepts hydride (reduced to methanol, CH3OH).",
      "Net: 2 HCHO + NaOH -> CH3OH + HCOONa."
    ],
    "hinglishMentorNote": "Bade Bhai Mentor Tip: Formaldehyde me alpha-H nahi hota, isliye Cannizzaro reaction dekar Methanol aur Sodium formate banata hai. Isliye Option (A) bilkul sahi answer hai.",
    "shortcutTrick": "Shortcut / Exam Trick: 2 HCHO + NaOH = Methanol + Sodium formate."
  },
  {
    "id": "rp-neet08-q080",
    "track": "NEET",
    "subject": "Chemistry",
    "chapterId": "neet-set08-80",
    "chapterName": "Aldehydes",
    "ncertRef": "NCERT 2026-27 (Aldehydes)",
    "yearTag": "NEET 2022",
    "format": "MCQ",
    "difficulty": "Moderate",
    "prompt": "In organic chemistry, which of the following carbonyl compounds will NOT undergo aldol condensation upon warming with dilute NaOH?",
    "options": [
      "Benzaldehyde (C6H5CHO, lacks alpha-hydrogen)",
      "Ethanal (Acetaldehyde, CH3CHO)",
      "Propanone (Acetone, CH3COCH3)",
      "Propanal (CH3CH2CHO)"
    ],
    "correctIndex": 0,
    "solutionSteps": [
      "Aldol condensation requires the presence of at least one acidic alpha-hydrogen atom adjacent to carbonyl group to form an enolate carbanion.",
      "Benzaldehyde (C6H5CHO) and formaldehyde (HCHO) lack alpha-hydrogens, so they cannot form enolates and undergo Cannizzaro reaction instead.",
      "Ethanal, propanone, and propanal have alpha-hydrogens and readily undergo aldol condensation."
    ],
    "hinglishMentorNote": "Bade Bhai Mentor Tip: Aldol condensation ke liye alpha-hydrogen hona compulsory hai; Benzaldehyde me alpha-H nahi hota isliye aldol nahi deta. Isliye Option (A) bilkul sahi answer hai.",
    "shortcutTrick": "Shortcut / Exam Trick: No alpha-H = No Aldol (Benzaldehyde)."
  },
  {
    "id": "rp-neet08-q081",
    "track": "NEET",
    "subject": "Chemistry",
    "chapterId": "neet-set08-81",
    "chapterName": "Carboxylic Acids",
    "ncertRef": "NCERT 2026-27 (Carboxylic Acids)",
    "yearTag": "NEET 2020",
    "format": "MCQ",
    "difficulty": "Tough",
    "prompt": "Among substituted acetic acids, the correct decreasing order of acid strength is:",
    "options": [
      "Fluoroacetic acid > Chloroacetic acid > Bromoacetic acid > Acetic acid",
      "Acetic acid > Bromoacetic acid > Chloroacetic acid > Fluoroacetic acid",
      "Chloroacetic acid > Fluoroacetic acid > Bromoacetic acid",
      "Bromoacetic acid > Chloroacetic acid > Fluoroacetic acid"
    ],
    "correctIndex": 0,
    "solutionSteps": [
      "Carboxylate anion is stabilized by electron-withdrawing (-I) inductive groups.",
      "Electronegativity order of halogens: F (4.0) > Cl (3.0) > Br (2.8).",
      "Stronger -I effect disperses negative charge on carboxylate oxygen more effectively, increasing acid strength (lower pKa).",
      "Order: F-CH2COOH > Cl-CH2COOH > Br-CH2COOH > CH3COOH."
    ],
    "hinglishMentorNote": "Bade Bhai Mentor Tip: Halogens ka -I effect: F > Cl > Br > H. Isliye Fluoroacetic acid sabse strong acid hota hai. Isliye Option (A) bilkul sahi answer hai.",
    "shortcutTrick": "Shortcut / Exam Trick: Acidity: F-CH2COOH > Cl-CH2COOH > Br-CH2COOH."
  },
  {
    "id": "rp-neet08-q082",
    "track": "NEET",
    "subject": "Chemistry",
    "chapterId": "neet-set08-82",
    "chapterName": "Amines",
    "ncertRef": "NCERT 2026-27 (Amines)",
    "yearTag": "NEET 2021",
    "format": "MCQ",
    "difficulty": "Easy",
    "prompt": "In the Hoffmann bromamide degradation reaction: R-CONH2 + Br2 + 4 KOH -> R-NH2 + K2CO3 + 2 KBr + 2 H2O, the primary amine formed contains:",
    "options": [
      "One carbon atom LESS than the parent acid amide",
      "The same number of carbon atoms",
      "One carbon atom more",
      "Double the number of carbon atoms"
    ],
    "correctIndex": 0,
    "solutionSteps": [
      "Hoffmann bromamide degradation converts an acid amide into a primary amine with loss of the carbonyl carbon as carbonate (K2CO3).",
      "Example: Ethanamide (CH3CONH2, 2C) yields Methanamine (CH3NH2, 1C).",
      "This is an important descent-of-series step-down reaction."
    ],
    "hinglishMentorNote": "Bade Bhai Mentor Tip: Hoffmann bromamide degradation me banne wali primary amine me parent amide se 1 carbon atom KAM hota hai. Isliye Option (A) bilkul sahi answer hai.",
    "shortcutTrick": "Shortcut / Exam Trick: Hoffmann degradation = 1 carbon less amine."
  },
  {
    "id": "rp-neet08-q083",
    "track": "NEET",
    "subject": "Chemistry",
    "chapterId": "neet-set08-83",
    "chapterName": "Amines",
    "ncertRef": "NCERT 2026-27 (Amines)",
    "yearTag": "NEET 2022",
    "format": "MCQ",
    "difficulty": "Moderate",
    "prompt": "The carbylamine test (heating with CHCl3 and alcoholic KOH to produce an obnoxious carbylamine foul odor) is given exclusively by:",
    "options": [
      "Primary amines only (both aliphatic and aromatic)",
      "Secondary amines only",
      "Tertiary amines only",
      "All classes of amines equally"
    ],
    "correctIndex": 0,
    "solutionSteps": [
      "R-NH2 + CHCl3 + 3 KOH -(heat)-> R-NC (carbylamine) + 3 KCl + 3 H2O.",
      "Only primary amines possess two protons on nitrogen necessary to eliminate with chlorine to form the isocyanide (-NC) group.",
      "Secondary and tertiary amines lack two protons on nitrogen and do not undergo this reaction."
    ],
    "hinglishMentorNote": "Bade Bhai Mentor Tip: Carbylamine test sirf primary amines (aliphatic aur aromatic dono) dete hain; 2 deg aur 3 deg nahi dete. Isliye Option (A) bilkul sahi answer hai.",
    "shortcutTrick": "Shortcut / Exam Trick: Carbylamine test = Primary amines only."
  },
  {
    "id": "rp-neet08-q084",
    "track": "NEET",
    "subject": "Chemistry",
    "chapterId": "neet-set08-84",
    "chapterName": "Biomolecules",
    "ncertRef": "NCERT 2026-27 (Biomolecules)",
    "yearTag": "NEET 2020",
    "format": "MCQ",
    "difficulty": "Tough",
    "prompt": "In disaccharides and polysaccharides, individual monosaccharide units are covalently linked together through an oxide linkage called a:",
    "options": [
      "Glycosidic linkage (formed by loss of a water molecule)",
      "Peptide linkage",
      "Phosphodiester linkage",
      "Ester linkage"
    ],
    "correctIndex": 0,
    "solutionSteps": [
      "Monosaccharides join via an oxygen bridge formed between an anomeric carbon of one sugar and a hydroxyl group of another, eliminating a water molecule (condensation).",
      "This C-O-C bond is termed a Glycosidic linkage.",
      "(Peptide linkage joins amino acids; phosphodiester linkage joins nucleotides)."
    ],
    "hinglishMentorNote": "Bade Bhai Mentor Tip: Carbohydrates me monosaccharides ke beech banne wale oxide linkage ko Glycosidic linkage kehte hain. Isliye Option (A) bilkul sahi answer hai.",
    "shortcutTrick": "Shortcut / Exam Trick: Sugars linked by = Glycosidic linkage."
  },
  {
    "id": "rp-neet08-q085",
    "track": "NEET",
    "subject": "Chemistry",
    "chapterId": "neet-set08-85",
    "chapterName": "Biomolecules",
    "ncertRef": "NCERT 2026-27 (Biomolecules)",
    "yearTag": "NEET 2021",
    "format": "MCQ",
    "difficulty": "Easy",
    "prompt": "Essential amino acids are those that cannot be synthesized by the human body and must be supplied through diet. Which of the following is an ESSENTIAL amino acid?",
    "options": [
      "Valine (and Leucine, Isoleucine, Phenylalanine, Lysine)",
      "Glycine",
      "Alanine",
      "Glutamic acid"
    ],
    "correctIndex": 0,
    "solutionSteps": [
      "There are 10 essential amino acids for humans: Valine, Leucine, Isoleucine, Phenylalanine, Tryptophan, Methionine, Threonine, Histidine, Lysine, and Arginine.",
      "Glycine, alanine, glutamic acid, and aspartic acid are non-essential and synthesized endogenously."
    ],
    "hinglishMentorNote": "Bade Bhai Mentor Tip: Valine essential amino acid hai jise body synthesize nahi kar sakti (diet se lena padta hai). Isliye Option (A) bilkul sahi answer hai.",
    "shortcutTrick": "Shortcut / Exam Trick: Essential amino acids = Valine, Leucine, Lysine (V-L-L)."
  },
  {
    "id": "rp-neet08-q086",
    "track": "NEET",
    "subject": "Chemistry",
    "chapterId": "neet-set08-86",
    "chapterName": "Some Basic Concepts",
    "ncertRef": "NCERT 2026-27 (Some Basic Concepts)",
    "yearTag": "NEET 2022",
    "format": "MCQ",
    "difficulty": "Moderate",
    "prompt": "At standard temperature and pressure (STP: 0 deg C and 1 atm), the volume occupied by 1.0 mole of any ideal gas is exactly:",
    "options": [
      "22.4 L (or 22,400 mL)",
      "24.8 L",
      "11.2 L",
      "44.8 L"
    ],
    "correctIndex": 0,
    "solutionSteps": [
      "Ideal gas equation: V = n R T / P.",
      "For n = 1 mol, T = 273.15 K, P = 1 atm, R = 0.0821 L atm / (mol K):",
      "V = (1 * 0.0821 * 273.15) / 1 = 22.414 L ~= 22.4 L."
    ],
    "hinglishMentorNote": "Bade Bhai Mentor Tip: STP (1 atm, 273 K) par 1 mole ideal gas ka volume 22.4 L hota hai. Isliye Option (A) bilkul sahi answer hai.",
    "shortcutTrick": "Shortcut / Exam Trick: 1 mol at STP = 22.4 L."
  },
  {
    "id": "rp-neet08-q087",
    "track": "NEET",
    "subject": "Chemistry",
    "chapterId": "neet-set08-87",
    "chapterName": "Structure of Atom",
    "ncertRef": "NCERT 2026-27 (Structure of Atom)",
    "yearTag": "NEET 2020",
    "format": "MCQ",
    "difficulty": "Tough",
    "prompt": "In the atomic emission spectrum of hydrogen, which spectral series of lines falls in the VISIBLE region of the electromagnetic spectrum?",
    "options": [
      "Balmer series (transitions ending at n1 = 2)",
      "Lyman series (ultraviolet region, n1 = 1)",
      "Paschen series (infrared region, n1 = 3)",
      "Brackett series (infrared region, n1 = 4)"
    ],
    "correctIndex": 0,
    "solutionSteps": [
      "Lyman series: transitions to n1 = 1 (Ultraviolet).",
      "Balmer series: transitions from n2 >= 3 to n1 = 2 (Visible region, 400 to 700 nm).",
      "Paschen, Brackett, and Pfund series: transitions to n1 = 3, 4, 5 (Infrared region)."
    ],
    "hinglishMentorNote": "Bade Bhai Mentor Tip: Hydrogen spectrum me sirf Balmer series visible region me fall karti hai (n1 = 2). Isliye Option (A) bilkul sahi answer hai.",
    "shortcutTrick": "Shortcut / Exam Trick: Balmer series = Visible region (n1 = 2)."
  },
  {
    "id": "rp-neet08-q088",
    "track": "NEET",
    "subject": "Chemistry",
    "chapterId": "neet-set08-88",
    "chapterName": "Chemical Bonding",
    "ncertRef": "NCERT 2026-27 (Chemical Bonding)",
    "yearTag": "NEET 2021",
    "format": "MCQ",
    "difficulty": "Easy",
    "prompt": "Boron trichloride (BCl3) is an electron-deficient (hypovalent) molecule and acts as a Lewis acid because the central boron atom possesses:",
    "options": [
      "Only 6 valence electrons around it (an incomplete octet)",
      "8 valence electrons",
      "10 valence electrons",
      "An expanded octet with d-orbitals"
    ],
    "correctIndex": 0,
    "solutionSteps": [
      "Boron has 3 valence electrons and forms 3 single B-Cl covalent bonds.",
      "Total electrons around central boron = 3 * 2 = 6 electrons.",
      "It lacks 2 electrons to complete its stable octet, so it readily accepts an electron pair from Lewis bases (acting as a Lewis acid)."
    ],
    "hinglishMentorNote": "Bade Bhai Mentor Tip: BCl3 me boron ke paas sirf 6 valence electrons hote hain (incomplete octet), isliye yeh Lewis acid hai. Isliye Option (A) bilkul sahi answer hai.",
    "shortcutTrick": "Shortcut / Exam Trick: BCl3 = 6 electrons (incomplete octet, Lewis acid)."
  },
  {
    "id": "rp-neet08-q089",
    "track": "NEET",
    "subject": "Chemistry",
    "chapterId": "neet-set08-89",
    "chapterName": "Thermodynamics",
    "ncertRef": "NCERT 2026-27 (Thermodynamics)",
    "yearTag": "NEET 2022",
    "format": "MCQ",
    "difficulty": "Moderate",
    "prompt": "An intensive property is one whose value does NOT depend on the total quantity or size of matter in the system. Which of the following is an INTENSIVE property?",
    "options": [
      "Density and Temperature",
      "Volume",
      "Internal energy (U)",
      "Enthalpy (H)"
    ],
    "correctIndex": 0,
    "solutionSteps": [
      "Extensive properties depend on mass and size of system: Volume, Mass, Internal energy, Enthalpy, Heat capacity.",
      "Intensive properties are independent of system size: Temperature, Density (Mass/Volume), Pressure, Molar heat capacity, Refractive index."
    ],
    "hinglishMentorNote": "Bade Bhai Mentor Tip: Density aur Temperature intensive properties hain jo sample ke size par depend nahi karti. Isliye Option (A) bilkul sahi answer hai.",
    "shortcutTrick": "Shortcut / Exam Trick: Intensive = Density, Temperature, Pressure."
  },
  {
    "id": "rp-neet08-q090",
    "track": "NEET",
    "subject": "Chemistry",
    "chapterId": "neet-set08-90",
    "chapterName": "Solutions",
    "ncertRef": "NCERT 2026-27 (Solutions)",
    "yearTag": "NEET 2020",
    "format": "MCQ",
    "difficulty": "Tough",
    "prompt": "In the desalination of seawater by reverse osmosis, the direction of solvent flow is reversed by applying hydrostatic pressure:",
    "options": [
      "GREATER than the osmotic pressure on the concentrated seawater solution side",
      "Less than the osmotic pressure",
      "Equal to atmospheric pressure",
      "Equal to vapor pressure"
    ],
    "correctIndex": 0,
    "solutionSteps": [
      "Normal osmosis drives pure water into seawater across a semipermeable membrane.",
      "When external pressure P applied on the seawater side exceeds the natural osmotic pressure (P > Pi), the chemical potential of water in seawater exceeds pure water.",
      "Pure water molecules are forced backward through the cellulose acetate membrane, desalinating seawater."
    ],
    "hinglishMentorNote": "Bade Bhai Mentor Tip: Reverse osmosis me external pressure osmotic pressure se zyada (P > Pi) lagaya jata hai. Isliye Option (A) bilkul sahi answer hai.",
    "shortcutTrick": "Shortcut / Exam Trick: Reverse osmosis = Applied pressure > Osmotic pressure."
  },
  {
    "id": "rp-neet08-q091",
    "track": "NEET",
    "subject": "Chemistry",
    "chapterId": "neet-set08-91",
    "chapterName": "Electrochemistry",
    "ncertRef": "NCERT 2026-27 (Electrochemistry)",
    "yearTag": "NEET 2021",
    "format": "MCQ",
    "difficulty": "Easy",
    "prompt": "The Nickel-Cadmium (Ni-Cd) cell is a secondary commercial battery that can be recharged. During discharge, the overall cell reaction produces:",
    "options": [
      "CdO(s) + 2 Ni(OH)2(s) + H2O(l)",
      "CdSO4 and NiSO4",
      "Lead dioxide and sulfuric acid",
      "Zinc oxide and manganese"
    ],
    "correctIndex": 0,
    "solutionSteps": [
      "Anode: Cd(s) + 2 OH^- -> Cd(OH)2(s) + 2 e^- (or CdO).",
      "Cathode: 2 NiO(OH)(s) + 2 H2O + 2 e^- -> 2 Ni(OH)2(s) + 2 OH^-.",
      "Overall: Cd(s) + 2 NiO(OH)(s) + 2 H2O -> Cd(OH)2(s) + 2 Ni(OH)2(s).",
      "It has longer life than lead storage battery but is more expensive."
    ],
    "hinglishMentorNote": "Bade Bhai Mentor Tip: Ni-Cd cell rechargeable secondary battery hai jisme cadmium anode aur nickel hydroxide bante hain. Isliye Option (A) bilkul sahi answer hai.",
    "shortcutTrick": "Shortcut / Exam Trick: Ni-Cd = Rechargeable secondary cell."
  },
  {
    "id": "rp-neet08-q092",
    "track": "NEET",
    "subject": "Chemistry",
    "chapterId": "neet-set08-92",
    "chapterName": "Chemical Kinetics",
    "ncertRef": "NCERT 2026-27 (Chemical Kinetics)",
    "yearTag": "NEET 2022",
    "format": "MCQ",
    "difficulty": "Moderate",
    "prompt": "For a first-order chemical reaction, the half-life period (t_1/2 = 0.693 / k) is:",
    "options": [
      "Completely INDEPENDENT of the initial concentration of reactants [R]_0",
      "Directly proportional to [R]_0",
      "Inversely proportional to [R]_0",
      "Proportional to [R]_0^2"
    ],
    "correctIndex": 0,
    "solutionSteps": [
      "First-order half-life formula: t_1/2 = ln(2) / k = 0.693 / k.",
      "The equation contains only rate constant k, with no concentration term.",
      "Hence half-life of a first-order reaction is completely invariant with respect to initial concentration."
    ],
    "hinglishMentorNote": "Bade Bhai Mentor Tip: First-order reaction ki half-life initial concentration par bilkul depend nahi karti: t_1/2 = 0.693 / k. Isliye Option (A) bilkul sahi answer hai.",
    "shortcutTrick": "Shortcut / Exam Trick: First-order half-life = 0.693 / k (independent of [R]_0)."
  },
  {
    "id": "rp-neet08-q093",
    "track": "NEET",
    "subject": "Chemistry",
    "chapterId": "neet-set08-93",
    "chapterName": "d-Block",
    "ncertRef": "NCERT 2026-27 (d-Block)",
    "yearTag": "NEET 2020",
    "format": "MCQ",
    "difficulty": "Tough",
    "prompt": "In acidic aqueous solution, the dark green potassium manganate (K2MnO4, where Mn is in +6 state) is unstable and disproportionates into:",
    "options": [
      "Purple permanganate (MnO4^-, Mn +7) and brown manganese dioxide (MnO2, Mn +4)",
      "Mn^2+ and O2 gas",
      "Mn(OH)2 and ozone",
      "Metallic manganese and KMnO4"
    ],
    "correctIndex": 0,
    "solutionSteps": [
      "Disproportionation equation: 3 MnO4^2- + 4 H^+ -> 2 MnO4^- + MnO2(s) + 2 H2O.",
      "Mn(+6) is simultaneously oxidized to Mn(+7) in purple MnO4^- and reduced to Mn(+4) in brown MnO2.",
      "This reaction is used industrially to prepare potassium permanganate from pyrolusite ore."
    ],
    "hinglishMentorNote": "Bade Bhai Mentor Tip: Green manganate (Mn +6) acid me disproportionate hokar purple permanganate (Mn +7) aur MnO2 (Mn +4) banata hai. Isliye Option (A) bilkul sahi answer hai.",
    "shortcutTrick": "Shortcut / Exam Trick: 3 MnO4^2- + 4 H+ -> 2 MnO4^- + MnO2."
  },
  {
    "id": "rp-neet08-q094",
    "track": "NEET",
    "subject": "Chemistry",
    "chapterId": "neet-set08-94",
    "chapterName": "Coordination",
    "ncertRef": "NCERT 2026-27 (Coordination)",
    "yearTag": "NEET 2021",
    "format": "MCQ",
    "difficulty": "Easy",
    "prompt": "The coordination compound pair [Co(NH3)6][Cr(CN)6] and [Cr(NH3)6][Co(CN)6] is a textbook example of which type of isomerism?",
    "options": [
      "Coordination isomerism (interchange of ligands between cationic and anionic complex entities)",
      "Ionization isomerism",
      "Linkage isomerism",
      "Geometrical isomerism"
    ],
    "correctIndex": 0,
    "solutionSteps": [
      "Coordination isomerism occurs in compounds containing both complex cation and complex anion.",
      "It arises from the interchange of ligands between the two coordination spheres: NH3 ligands move to Cr, and CN^- ligands move to Co.",
      "Formula pair: [Co(NH3)6][Cr(CN)6] and [Cr(NH3)6][Co(CN)6]."
    ],
    "hinglishMentorNote": "Bade Bhai Mentor Tip: Jab cationic aur anionic dono entities complex hon aur ligands interchange hon, toh use Coordination Isomerism kehte hain. Isliye Option (A) bilkul sahi answer hai.",
    "shortcutTrick": "Shortcut / Exam Trick: Coordination isomerism = Interchange of ligands between two metal complexes."
  },
  {
    "id": "rp-neet08-q095",
    "track": "NEET",
    "subject": "Chemistry",
    "chapterId": "neet-set08-95",
    "chapterName": "Organic Basics",
    "ncertRef": "NCERT 2026-27 (Organic Basics)",
    "yearTag": "NEET 2022",
    "format": "MCQ",
    "difficulty": "Moderate",
    "prompt": "In paper chromatography, the retention factor (R_f value) of a separated chemical component is calculated as:",
    "options": [
      "Distance moved by the substance from baseline / Distance moved by the solvent front from baseline",
      "Distance moved by solvent / Distance moved by substance",
      "Total length of paper / Distance moved by substance",
      "Time taken by solute / Time taken by solvent"
    ],
    "correctIndex": 0,
    "solutionSteps": [
      "R_f value = (Distance traveled by compound from reference line) / (Distance traveled by solvent front from reference line).",
      "Since solute never travels farther than solvent front, R_f is always a dimensionless number between 0 and 1."
    ],
    "hinglishMentorNote": "Bade Bhai Mentor Tip: R_f value = Solute ki distance / Solvent front ki distance (hamesha <= 1). Isliye Option (A) bilkul sahi answer hai.",
    "shortcutTrick": "Shortcut / Exam Trick: R_f = Distance of solute / Distance of solvent front."
  },
  {
    "id": "rp-neet08-q096",
    "track": "NEET",
    "subject": "Chemistry",
    "chapterId": "neet-set08-96",
    "chapterName": "Phenols",
    "ncertRef": "NCERT 2026-27 (Phenols)",
    "yearTag": "NEET 2020",
    "format": "MCQ",
    "difficulty": "Tough",
    "prompt": "When phenol is treated with excess bromine water (Br2 / H2O) at room temperature, it immediately gives a characteristic:",
    "options": [
      "White precipitate of 2,4,6-tribromophenol",
      "Red solution of o-bromophenol",
      "Yellow liquid of bromobenzene",
      "Gas evolution of HBr"
    ],
    "correctIndex": 0,
    "solutionSteps": [
      "In aqueous solution, phenol ionizes into highly activated phenoxide ion (C6H5O^-).",
      "The strongly activating negative oxygen induces electrophilic bromination simultaneously at all three available ortho and para positions (2, 4, and 6).",
      "A heavy white precipitate of 2,4,6-tribromophenol is formed, used as a qualitative identification test for phenols."
    ],
    "hinglishMentorNote": "Bade Bhai Mentor Tip: Phenol bromine water ke saath 2,4,6-tribromophenol ka White Precipitate deta hai. Isliye Option (A) bilkul sahi answer hai.",
    "shortcutTrick": "Shortcut / Exam Trick: Phenol + Bromine water = White PPT of 2,4,6-tribromophenol."
  },
  {
    "id": "rp-neet08-q097",
    "track": "NEET",
    "subject": "Chemistry",
    "chapterId": "neet-set08-97",
    "chapterName": "Aldehydes",
    "ncertRef": "NCERT 2026-27 (Aldehydes)",
    "yearTag": "NEET 2021",
    "format": "MCQ",
    "difficulty": "Easy",
    "prompt": "Catalytic hydrogenation of an acyl chloride (acid chloride, R-COCl) over palladium supported on barium sulfate poisoned with sulfur or quinoline (Pd-BaSO4) yields an aldehyde. This reaction is the:",
    "options": [
      "Rosenmund reduction",
      "Stephen reaction",
      "Clemmensen reduction",
      "Etard reaction"
    ],
    "correctIndex": 0,
    "solutionSteps": [
      "Rosenmund reaction: R-COCl + H2 -(Pd-BaSO4 / quinoline)-> R-CHO + HCl.",
      "BaSO4 poisoned with sulfur or quinoline partially deactivates (poisons) the Pd catalyst, preventing further over-reduction of the newly formed aldehyde to primary alcohol."
    ],
    "hinglishMentorNote": "Bade Bhai Mentor Tip: Acid chloride (R-COCl) ko Pd-BaSO4 se reduce karke aldehyde banana Rosenmund reduction kehlata hai. Isliye Option (A) bilkul sahi answer hai.",
    "shortcutTrick": "Shortcut / Exam Trick: R-COCl + H2 (Pd/BaSO4) = Aldehyde (Rosenmund reduction)."
  },
  {
    "id": "rp-neet08-q098",
    "track": "NEET",
    "subject": "Chemistry",
    "chapterId": "neet-set08-98",
    "chapterName": "Carboxylic Acids",
    "ncertRef": "NCERT 2026-27 (Carboxylic Acids)",
    "yearTag": "NEET 2022",
    "format": "MCQ",
    "difficulty": "Moderate",
    "prompt": "In the Hell-Volhard-Zelinsky (HVZ) reaction, carboxylic acids having an alpha-hydrogen react with bromine in the presence of red phosphorus to yield:",
    "options": [
      "Alpha-bromocarboxylic acids",
      "Beta-bromocarboxylic acids",
      "Acid bromides exclusively",
      "Decarboxylated alkanes"
    ],
    "correctIndex": 0,
    "solutionSteps": [
      "Carboxylic acids containing alpha-hydrogens react with Cl2 or Br2 in presence of a catalytic amount of red phosphorus: R-CH2-COOH + Br2 -(Red P)-> R-CH(Br)-COOH + HBr.",
      "Halogenation occurs selectively at the alpha-carbon atom, producing alpha-halocarboxylic acids (HVZ reaction)."
    ],
    "hinglishMentorNote": "Bade Bhai Mentor Tip: HVZ reaction me Red P aur Br2 ke presence me alpha-carbon par halogenation hota hai. Isliye Option (A) bilkul sahi answer hai.",
    "shortcutTrick": "Shortcut / Exam Trick: HVZ reaction = Alpha-halogenation of carboxylic acids."
  },
  {
    "id": "rp-neet08-q099",
    "track": "NEET",
    "subject": "Chemistry",
    "chapterId": "neet-set08-99",
    "chapterName": "Amines",
    "ncertRef": "NCERT 2026-27 (Amines)",
    "yearTag": "NEET 2023",
    "format": "MCQ",
    "difficulty": "Tough",
    "prompt": "Treatment of benzenediazonium chloride (C6H5N2^+Cl^-) with cuprous chloride in HCl (Cu2Cl2 / HCl) to synthesize chlorobenzene with evolution of N2 gas is known as the:",
    "options": [
      "Sandmeyer reaction",
      "Gattermann reaction",
      "Balz-Schiemann reaction",
      "Finkelstein reaction"
    ],
    "correctIndex": 0,
    "solutionSteps": [
      "Sandmeyer reaction: C6H5N2^+Cl^- -(Cu2Cl2 + HCl)-> C6H5Cl + N2(g).",
      "Using cuprous bromide yields bromobenzene; cuprous cyanide yields benzonitrile.",
      "(If copper powder and HCl are used instead of cuprous salts, it is called the Gattermann reaction)."
    ],
    "hinglishMentorNote": "Bade Bhai Mentor Tip: Diazonium salt ko Cu2Cl2 / HCl ke saath treat karke chlorobenzene banana Sandmeyer reaction kehlata hai. Isliye Option (A) bilkul sahi answer hai.",
    "shortcutTrick": "Shortcut / Exam Trick: Diazonium + Cu2Cl2 / HCl = Chlorobenzene (Sandmeyer reaction)."
  },
  {
    "id": "rp-neet08-q100",
    "track": "NEET",
    "subject": "Chemistry",
    "chapterId": "neet-set08-100",
    "chapterName": "Biomolecules",
    "ncertRef": "NCERT 2026-27 (Biomolecules)",
    "yearTag": "NEET PYQ",
    "format": "MCQ",
    "difficulty": "Easy",
    "prompt": "Which one of the following nitrogenous bases is present in RNA but is completely ABSENT in DNA?",
    "options": [
      "Uracil",
      "Thymine",
      "Cytosine",
      "Guanine"
    ],
    "correctIndex": 0,
    "solutionSteps": [
      "DNA contains four nitrogenous bases: Adenine (A), Guanine (G), Cytosine (C), and Thymine (T).",
      "RNA contains Adenine (A), Guanine (G), Cytosine (C), and Uracil (U).",
      "Thymine is 5-methyluracil and is unique to DNA, whereas Uracil replaces thymine in RNA."
    ],
    "hinglishMentorNote": "RNA mein Thymine ki jagah Uracil hota hai! Dono pyrimidines hain, Thymine 5-methyluracil kehlata hai. Isliye Option (A) bilkul sahi answer hai.",
    "shortcutTrick": "RNA has Uracil; DNA has Thymine."
  },
  {
    "id": "rp-neet08-q101",
    "track": "NEET",
    "subject": "Biology",
    "chapterId": "neet-set08-101",
    "chapterName": "Cell",
    "ncertRef": "NCERT 2026-27 (Cell)",
    "yearTag": "NEET 2020",
    "format": "MCQ",
    "difficulty": "Moderate",
    "prompt": "In mitochondria, the inner membrane forms numerous complex involutions and infoldings called cristae. The biological purpose of cristae is to:",
    "options": [
      "Significantly increase the surface area for ATP-generating respiratory enzymes and ETS",
      "Store starch granules",
      "Facilitate glycolysis in matrix",
      "Prevent entry of pyruvate"
    ],
    "correctIndex": 0,
    "solutionSteps": [
      "The inner mitochondrial membrane contains electron transport complexes (Complexes I-IV) and ATP synthase (Complex V).",
      "Infoldings into the matrix called cristae dramatically amplify the active surface area per unit volume, maximizing the capacity for cellular oxidative phosphorylation."
    ],
    "hinglishMentorNote": "Bade Bhai Mentor Tip: Mitochondria ke cristae inner membrane ka surface area badhate hain taaki ATP synthesis max ho sake. Isliye Option (A) bilkul sahi answer hai.",
    "shortcutTrick": "Shortcut / Exam Trick: Cristae = Increase surface area for ETS & ATP synthesis."
  },
  {
    "id": "rp-neet08-q102",
    "track": "NEET",
    "subject": "Biology",
    "chapterId": "neet-set08-102",
    "chapterName": "Cell",
    "ncertRef": "NCERT 2026-27 (Cell)",
    "yearTag": "NEET 2021",
    "format": "MCQ",
    "difficulty": "Tough",
    "prompt": "The non-membrane bound dense spherical structure present inside the eukaryotic nucleus called the nucleolus is the active site for the synthesis of:",
    "options": [
      "Ribosomal RNA (rRNA) and ribosome subunit assembly",
      "Messenger RNA (mRNA) exclusively",
      "Transfer RNA (tRNA) exclusively",
      "Genomic DNA replication"
    ],
    "correctIndex": 0,
    "solutionSteps": [
      "The nucleolus is not delimited by a membrane and is continuous with the rest of nucleoplasm.",
      "It contains tandem repeats of rDNA and is the primary intracellular factory for the active transcription and processing of precursor rRNA (18S, 28S, and 5.8S) and the assembly of preribosomal subunits."
    ],
    "hinglishMentorNote": "Bade Bhai Mentor Tip: Nucleolus active site hota hai Ribosomal RNA (rRNA) synthesis ke liye. Isliye Option (A) bilkul sahi answer hai.",
    "shortcutTrick": "Shortcut / Exam Trick: Nucleolus = Site of rRNA synthesis."
  },
  {
    "id": "rp-neet08-q103",
    "track": "NEET",
    "subject": "Biology",
    "chapterId": "neet-set08-103",
    "chapterName": "Cell Cycle",
    "ncertRef": "NCERT 2026-27 (Cell Cycle)",
    "yearTag": "NEET 2022",
    "format": "MCQ",
    "difficulty": "Easy",
    "prompt": "During the Synthesis phase (S-phase) of interphase in the eukaryotic cell cycle:",
    "options": [
      "DNA replication occurs in the nucleus (content doubles from 2C to 4C) and centrioles duplicate in the cytoplasm",
      "Chromosome number doubles from 2n to 4n",
      "Nuclear envelope breaks down",
      "Spindle fibers attach to kinetochores"
    ],
    "correctIndex": 0,
    "solutionSteps": [
      "In S-phase: DNA replicates so DNA amount doubles (2C becomes 4C).",
      "Importantly, the chromosome number remains identical (2n remains 2n).",
      "Simultaneously, in animal cells, the centrosome (centriole pair) duplicates in the cytoplasm."
    ],
    "hinglishMentorNote": "Bade Bhai Mentor Tip: S-phase me DNA amount 2C se 4C ho jata hai (chromosome count 2n hi rehta hai) aur centriole duplicate karta hai. Isliye Option (A) bilkul sahi answer hai.",
    "shortcutTrick": "Shortcut / Exam Trick: S-phase = DNA doubles (2C -> 4C), Chromosome number unchanged (2n)."
  },
  {
    "id": "rp-neet08-q104",
    "track": "NEET",
    "subject": "Biology",
    "chapterId": "neet-set08-104",
    "chapterName": "Cell Cycle",
    "ncertRef": "NCERT 2026-27 (Cell Cycle)",
    "yearTag": "NEET 2020",
    "format": "MCQ",
    "difficulty": "Moderate",
    "prompt": "The morphology, size, and shape of eukaryotic chromosomes are most easily and clearly observed under a light microscope during which mitotic stage?",
    "options": [
      "Metaphase (when chromosomes are shortest, thickest, and aligned at equatorial plate)",
      "Prophase",
      "Anaphase",
      "Telophase"
    ],
    "correctIndex": 0,
    "solutionSteps": [
      "By metaphase, condensation of chromosomes is completed and individual chromatids are most distinct and compact.",
      "Chromosomes align along the cell center at the equatorial plane (metaphasic plate) with sister kinetochores attached to spindle microtubules.",
      "Hence chromosome morphology and karyotyping are studied at metaphase."
    ],
    "hinglishMentorNote": "Bade Bhai Mentor Tip: Chromosomes ki morphology aur counting study karne ke liye Metaphase best stage hoti hai. Isliye Option (A) bilkul sahi answer hai.",
    "shortcutTrick": "Shortcut / Exam Trick: Chromosome morphology = Metaphase."
  },
  {
    "id": "rp-neet08-q105",
    "track": "NEET",
    "subject": "Biology",
    "chapterId": "neet-set08-105",
    "chapterName": "Biological Classification",
    "ncertRef": "NCERT 2026-27 (Biological Classification)",
    "yearTag": "NEET PYQ",
    "format": "MCQ",
    "difficulty": "Tough",
    "prompt": "Prions, the causative agents of Bovine Spongiform Encephalopathy (mad cow disease) and Cr-Jacob disease, are characterized by being composed exclusively of:",
    "options": [
      "Abnormally folded infectious protein molecules",
      "Free circular RNA without protein coat",
      "Double stranded DNA with protein coat",
      "Nucleoprotein complexes"
    ],
    "correctIndex": 0,
    "solutionSteps": [
      "Prions are infectious agents composed solely of abnormally folded proteinaceous particles.",
      "They lack any genetic material (neither RNA nor DNA).",
      "Viroids, by contrast, consist only of free low molecular weight RNA without a protein coat."
    ],
    "hinglishMentorNote": "Prions = Sirf abnormal folded Protein (no genetic material)! Viroids = Sirf free RNA (no protein). Ye distinction NEET mein bar bar aati hai! Isliye Option (A) bilkul sahi answer hai.",
    "shortcutTrick": "Prion = Proteinaceous infectious particle."
  },
  {
    "id": "rp-neet08-q106",
    "track": "NEET",
    "subject": "Biology",
    "chapterId": "neet-set08-106",
    "chapterName": "Biological Classification",
    "ncertRef": "NCERT 2026-27 (Biological Classification)",
    "yearTag": "NEET 2022",
    "format": "MCQ",
    "difficulty": "Easy",
    "prompt": "Prions are abnormally folded infectious protein agents that cause fatal neurodegenerative diseases (such as Mad Cow Disease in cattle and Cr-Jacob disease in humans). Prions are distinctive because they:",
    "options": [
      "Consist entirely of abnormally folded proteins lacking any nucleic acid genome",
      "Possess a double-stranded circular RNA genome",
      "Contain single-stranded DNA in a protein shell",
      "Are giant nucleoproteins"
    ],
    "correctIndex": 0,
    "solutionSteps": [
      "Prions are proteinaceous infectious particles discovered by Stanley Prusiner.",
      "They consist exclusively of an abnormally folded conformational variant of a normal host cell membrane protein (PrP^Sc).",
      "They contain zero genetic material (no DNA, no RNA), yet propagate by inducing normal cellular prion proteins to misfold into pathogenic aggregates."
    ],
    "hinglishMentorNote": "Bade Bhai Mentor Tip: Prions me koi nucleic acid (DNA/RNA) nahi hota, sirf infectious misfolded proteins hote hain. Isliye Option (A) bilkul sahi answer hai.",
    "shortcutTrick": "Shortcut / Exam Trick: Prions = Infectious proteins without nucleic acids."
  },
  {
    "id": "rp-neet08-q107",
    "track": "NEET",
    "subject": "Biology",
    "chapterId": "neet-set08-107",
    "chapterName": "Plant Kingdom",
    "ncertRef": "NCERT 2026-27 (Plant Kingdom)",
    "yearTag": "NEET 2020",
    "format": "MCQ",
    "difficulty": "Moderate",
    "prompt": "Which type of life cycle is exhibited by green algae like Volvox, Spirogyra, and Chlamydomonas, where the dominant free-living photosynthetic phase is the haploid gametophyte and the diploid phase is represented only by the single-celled zygote?",
    "options": [
      "Haplontic life cycle (with zygotic meiosis)",
      "Diplontic life cycle",
      "Haplo-diplontic life cycle",
      "Triphasic life cycle"
    ],
    "correctIndex": 0,
    "solutionSteps": [
      "In haplontic life cycles, the free-living multicellular plant body is haploid (gametophyte).",
      "Gametes fuse to form a diploid zygote, which does not develop into a sporophyte but immediately undergoes reduction division (zygotic meiosis) to yield haploid spores.",
      "Examples: Volvox, Spirogyra, Chlamydomonas."
    ],
    "hinglishMentorNote": "Bade Bhai Mentor Tip: Volvox aur Spirogyra me Haplontic life cycle hoti hai jisme sporophytic phase sirf single-celled zygote hota hai. Isliye Option (A) bilkul sahi answer hai.",
    "shortcutTrick": "Shortcut / Exam Trick: Volvox & Spirogyra = Haplontic life cycle (Zygotic meiosis)."
  },
  {
    "id": "rp-neet08-q108",
    "track": "NEET",
    "subject": "Biology",
    "chapterId": "neet-set08-108",
    "chapterName": "Plant Kingdom",
    "ncertRef": "NCERT 2026-27 (Plant Kingdom)",
    "yearTag": "NEET 2021",
    "format": "MCQ",
    "difficulty": "Tough",
    "prompt": "Gymnosperms (such as Pinus and Cycas) are called \"naked seeded\" plants because their ovules and developing seeds:",
    "options": [
      "Are not enclosed inside an ovary wall and remain exposed before and after fertilization",
      "Lack an integument completely",
      "Are produced inside fleshy fruit pericarps",
      "Do not contain endosperm"
    ],
    "correctIndex": 0,
    "solutionSteps": [
      "Gymnosperm means \"naked seed\" (gymnos = naked, sperma = seed).",
      "Unlike angiosperms, gymnosperm megasporophylls do not fuse to form a carpel/ovary.",
      "The ovules are borne freely exposed on the surface of megasporophylls, so seeds developed after fertilization are not covered by any fruit."
    ],
    "hinglishMentorNote": "Bade Bhai Mentor Tip: Gymnosperms me ovary wall absent hoti hai, isliye ovules aur seeds naked (exposed) rehte hain. Isliye Option (A) bilkul sahi answer hai.",
    "shortcutTrick": "Shortcut / Exam Trick: Gymnosperms = Naked seeds (No ovary/fruit)."
  },
  {
    "id": "rp-neet08-q109",
    "track": "NEET",
    "subject": "Biology",
    "chapterId": "neet-set08-109",
    "chapterName": "Morphology",
    "ncertRef": "NCERT 2026-27 (Morphology)",
    "yearTag": "NEET 2022",
    "format": "MCQ",
    "difficulty": "Easy",
    "prompt": "In halophytic mangrove plants growing in swampy waterlogged saline soils (such as Rhizophora), specialized negatively geotropic roots that grow vertically upward above water to obtain oxygen for respiration are called:",
    "options": [
      "Pneumatophores (respiratory roots)",
      "Stilt roots",
      "Prop roots",
      "Haustoria"
    ],
    "correctIndex": 0,
    "solutionSteps": [
      "Rhizophora grows in saline coastal marshes where soil water is anaerobic and deficient in oxygen.",
      "Many roots emerge vertically upward from underground roots (negatively geotropic) into the air.",
      "These roots, called pneumatophores, possess minute breathing pores called lenticels (pneumathodes) through which atmospheric oxygen enters for root respiration."
    ],
    "hinglishMentorNote": "Bade Bhai Mentor Tip: Rhizophora me swampy soil se oxygen lene ke liye negatively geotropic roots nikalte hain jinhe Pneumatophores kehte hain. Isliye Option (A) bilkul sahi answer hai.",
    "shortcutTrick": "Shortcut / Exam Trick: Rhizophora breathing roots = Pneumatophores."
  },
  {
    "id": "rp-neet08-q110",
    "track": "NEET",
    "subject": "Biology",
    "chapterId": "neet-set08-110",
    "chapterName": "Morphology",
    "ncertRef": "NCERT 2026-27 (Morphology)",
    "yearTag": "NEET 2020",
    "format": "MCQ",
    "difficulty": "Moderate",
    "prompt": "When all the stamens in a flower have their filaments united into a single bundle or tube surrounding the style (monadelphous condition), it is a characteristic diagnostic feature of:",
    "options": [
      "China rose (Hibiscus rosa-sinensis, Malvaceae)",
      "Pea (Diadelphous, Fabaceae)",
      "Citrus (Polyadelphous)",
      "Lily"
    ],
    "correctIndex": 0,
    "solutionSteps": [
      "Monadelphous: filaments of all stamens are united into one single stamina column or tube around the gynoecium style (e.g. China rose, cotton).",
      "Diadelphous: stamens united into two bundles, e.g. 9 + 1 in Pea (Fabaceae).",
      "Polyadelphous: stamens united into more than two bundles, e.g. Citrus."
    ],
    "hinglishMentorNote": "Bade Bhai Mentor Tip: Monadelphous stamens China rose (Hibiscus) me hote hain (Pea me Diadelphous 9+1 aur Citrus me Polyadelphous hote hain). Isliye Option (A) bilkul sahi answer hai.",
    "shortcutTrick": "Shortcut / Exam Trick: Monadelphous = China rose; Diadelphous = Pea."
  },
  {
    "id": "rp-neet08-q111",
    "track": "NEET",
    "subject": "Biology",
    "chapterId": "neet-set08-111",
    "chapterName": "Anatomy",
    "ncertRef": "NCERT 2026-27 (Anatomy)",
    "yearTag": "NEET 2021",
    "format": "MCQ",
    "difficulty": "Tough",
    "prompt": "In monocotyledonous grass leaves, large, empty, colorless, water-filled adaxial epidermal cells that regulate leaf rolling and unrolling during water stress are called:",
    "options": [
      "Bulliform cells (motor cells)",
      "Guard cells",
      "Subsidiary cells",
      "Trichomes"
    ],
    "correctIndex": 0,
    "solutionSteps": [
      "In grasses, certain adaxial (upper) epidermal cells along the veins modify into large, empty, bubble-like, thin-walled colorless cells called bulliform cells.",
      "When turgid with water, they keep leaf blade open and flat.",
      "During drought water stress, they lose turgor and become flaccid, causing the leaf to roll inward to minimize transpirational surface area."
    ],
    "hinglishMentorNote": "Bade Bhai Mentor Tip: Grasses ki upper epidermis me large empty cells ko Bulliform cells (motor cells) kehte hain jo leaf rolling karwati hain. Isliye Option (A) bilkul sahi answer hai.",
    "shortcutTrick": "Shortcut / Exam Trick: Bulliform cells = Grass leaf rolling during water stress."
  },
  {
    "id": "rp-neet08-q112",
    "track": "NEET",
    "subject": "Biology",
    "chapterId": "neet-set08-112",
    "chapterName": "Anatomy",
    "ncertRef": "NCERT 2026-27 (Anatomy)",
    "yearTag": "NEET 2022",
    "format": "MCQ",
    "difficulty": "Easy",
    "prompt": "Vascular bundles in monocot stems are described as \"closed\" because they:",
    "options": [
      "Lack cambium between xylem and phloem, hence cannot undergo secondary growth",
      "Are completely surrounded by a water layer",
      "Lack phloem tissue",
      "Are arranged in a continuous ring"
    ],
    "correctIndex": 0,
    "solutionSteps": [
      "In dicot stems, an intrafascicular cambium strip is present between xylem and phloem (open vascular bundle), allowing secondary growth.",
      "In monocot stems, no cambium is present between vascular tissues (closed vascular bundle), so secondary growth does not take place."
    ],
    "hinglishMentorNote": "Bade Bhai Mentor Tip: Monocot stem ke vascular bundles Closed hote hain kyunki unme Cambium absent hota hai. Isliye Option (A) bilkul sahi answer hai.",
    "shortcutTrick": "Shortcut / Exam Trick: Closed vascular bundle = No cambium (No secondary growth)."
  },
  {
    "id": "rp-neet08-q113",
    "track": "NEET",
    "subject": "Biology",
    "chapterId": "neet-set08-113",
    "chapterName": "Photosynthesis",
    "ncertRef": "NCERT 2026-27 (Photosynthesis)",
    "yearTag": "NEET 2020",
    "format": "MCQ",
    "difficulty": "Moderate",
    "prompt": "In the C3 cycle (Calvin cycle) of dark reactions in photosynthesis, the primary CO2 acceptor and the first stable reaction product are respectively:",
    "options": [
      "RuBP (5-carbon ketose sugar) and 3-PGA (3-carbon acid)",
      "PEP (3-carbon) and OAA (4-carbon)",
      "RuBisCO and Glucose",
      "PGA and Triose phosphate"
    ],
    "correctIndex": 0,
    "solutionSteps": [
      "In C3 plants, atmospheric CO2 is accepted by a 5-carbon ketose sugar, Ribulose-1,5-bisphosphate (RuBP).",
      "Catalyzed by the enzyme RuBisCO, an unstable 6-carbon intermediate is formed which immediately cleaves into two molecules of 3-phosphoglyceric acid (3-PGA, a 3-carbon compound).",
      "Because the first stable product is a 3-carbon acid, it is called the C3 pathway."
    ],
    "hinglishMentorNote": "Bade Bhai Mentor Tip: Calvin cycle me primary CO2 acceptor RuBP (5C) hota hai aur first stable product 3-PGA (3C) banta hai. Isliye Option (A) bilkul sahi answer hai.",
    "shortcutTrick": "Shortcut / Exam Trick: C3 cycle: Acceptor = RuBP (5C); First stable product = 3-PGA (3C)."
  },
  {
    "id": "rp-neet08-q114",
    "track": "NEET",
    "subject": "Biology",
    "chapterId": "neet-set08-114",
    "chapterName": "Photosynthesis",
    "ncertRef": "NCERT 2026-27 (Photosynthesis)",
    "yearTag": "NEET 2021",
    "format": "MCQ",
    "difficulty": "Tough",
    "prompt": "The primary pigment responsible for trapping light energy and acting as the essential reaction center in both Photosystem I (P700) and Photosystem II (P680) is:",
    "options": [
      "Chlorophyll a (blue-green in chromatogram)",
      "Chlorophyll b (yellow-green)",
      "Carotenoids (yellow to yellow-orange)",
      "Xanthophylls"
    ],
    "correctIndex": 0,
    "solutionSteps": [
      "Chlorophyll a is the universal, essential photosynthetic pigment present in all oxygenic photosynthetic organisms.",
      "It forms the specialized reaction centers: P680 in PS II and P700 in PS I.",
      "Other pigments (chlorophyll b, xanthophylls, carotenoids) act as accessory antenna pigments that absorb varied wavelengths and transfer resonance excitation energy to chlorophyll a."
    ],
    "hinglishMentorNote": "Bade Bhai Mentor Tip: Chlorophyll a chief pigment hota hai jo reaction center P680 aur P700 banata hai. Isliye Option (A) bilkul sahi answer hai.",
    "shortcutTrick": "Shortcut / Exam Trick: Chief reaction center pigment = Chlorophyll a."
  },
  {
    "id": "rp-neet08-q115",
    "track": "NEET",
    "subject": "Biology",
    "chapterId": "neet-set08-115",
    "chapterName": "Respiration",
    "ncertRef": "NCERT 2026-27 (Respiration)",
    "yearTag": "NEET 2022",
    "format": "MCQ",
    "difficulty": "Easy",
    "prompt": "The very first irreversible committed step of glycolysis involves the phosphorylation of glucose into glucose-6-phosphate catalyzed by the enzyme:",
    "options": [
      "Hexokinase (consuming 1 ATP molecule and requiring Mg2+)",
      "Phosphofructokinase",
      "Pyruvate kinase",
      "Aldolase"
    ],
    "correctIndex": 0,
    "solutionSteps": [
      "Glucose enters the glycolytic EMP pathway by phosphorylation at C-6: Glucose + ATP -(Hexokinase, Mg2+)-> Glucose-6-phosphate + ADP.",
      "This phosphorylation traps glucose inside the cell and charges it for downstream glycolytic cleavage, consuming the first ATP."
    ],
    "hinglishMentorNote": "Bade Bhai Mentor Tip: Glycolysis ka pehla step Glucose se Glucose-6-phosphate banna hai jise Hexokinase enzyme catalyze karta hai. Isliye Option (A) bilkul sahi answer hai.",
    "shortcutTrick": "Shortcut / Exam Trick: First step of glycolysis = Hexokinase."
  },
  {
    "id": "rp-neet08-q116",
    "track": "NEET",
    "subject": "Biology",
    "chapterId": "neet-set08-116",
    "chapterName": "Respiration",
    "ncertRef": "NCERT 2026-27 (Respiration)",
    "yearTag": "NEET 2020",
    "format": "MCQ",
    "difficulty": "Moderate",
    "prompt": "During anaerobic alcoholic fermentation in yeast, pyruvic acid is converted into ethanol and CO2 in two steps catalyzed by which two enzymes?",
    "options": [
      "Pyruvate decarboxylase and Alcohol dehydrogenase",
      "Lactate dehydrogenase and Hexokinase",
      "Pyruvate kinase and Enolase",
      "Citrate synthase and Aconitase"
    ],
    "correctIndex": 0,
    "solutionSteps": [
      "Step 1: Pyruvic acid (3C) is decarboxylated into acetaldehyde (2C) and CO2 by the enzyme pyruvate decarboxylase (requires TPP and Zn2+).",
      "Step 2: Acetaldehyde is reduced to ethanol (C2H5OH) by alcohol dehydrogenase using NADH + H^+.",
      "Re-oxidized NAD^+ is recycled back to sustain glycolysis."
    ],
    "hinglishMentorNote": "Bade Bhai Mentor Tip: Yeast fermentation me Pyruvate decarboxylase (CO2 nikaalta hai) aur Alcohol dehydrogenase (ethanol banata hai) kaam karte hain. Isliye Option (A) bilkul sahi answer hai.",
    "shortcutTrick": "Shortcut / Exam Trick: Alcoholic fermentation = Pyruvate decarboxylase + Alcohol dehydrogenase."
  },
  {
    "id": "rp-neet08-q117",
    "track": "NEET",
    "subject": "Biology",
    "chapterId": "neet-set08-117",
    "chapterName": "Plant Growth",
    "ncertRef": "NCERT 2026-27 (Plant Growth)",
    "yearTag": "NEET 2021",
    "format": "MCQ",
    "difficulty": "Tough",
    "prompt": "In growing plants, the phenomenon where the growing apical shoot bud inhibits the growth of lateral axillary buds is called apical dominance, mediated primarily by:",
    "options": [
      "Auxin (IAA) synthesized in the shoot apex",
      "Cytokinin from roots",
      "Gibberellin in leaves",
      "Abscisic acid"
    ],
    "correctIndex": 0,
    "solutionSteps": [
      "Apical bud synthesizes auxin (indole-3-acetic acid, IAA) which is transported basipetally down the stem.",
      "High auxin levels inhibit the outgrowth of lateral axillary buds (apical dominance).",
      "Removal of shoot tips (decapitation / pruning) removes the source of auxin, releasing lateral buds from inhibition to produce bushy dense growth (widely used in tea plantations and hedge-making)."
    ],
    "hinglishMentorNote": "Bade Bhai Mentor Tip: Apical dominance Auxin hormone ki wajah se hoti hai; shoot tip cut karne (decapitation) se lateral branches nikal aati hain. Isliye Option (A) bilkul sahi answer hai.",
    "shortcutTrick": "Shortcut / Exam Trick: Apical dominance = Auxin (removed by decapitation)."
  },
  {
    "id": "rp-neet08-q118",
    "track": "NEET",
    "subject": "Biology",
    "chapterId": "neet-set08-118",
    "chapterName": "Plant Growth",
    "ncertRef": "NCERT 2026-27 (Plant Growth)",
    "yearTag": "NEET 2022",
    "format": "MCQ",
    "difficulty": "Easy",
    "prompt": "Cytokinins (such as zeatin and kinetin) are phytohormones that promote rapid cell division and are widely used in agriculture because they delay leaf senescence via the:",
    "options": [
      "Richmond-Lang effect (mobilization of nutrients to leaves)",
      "Triple response",
      "Pasteur effect",
      "Warburg effect"
    ],
    "correctIndex": 0,
    "solutionSteps": [
      "Cytokinins promote nutrient mobilization, attracting minerals and amino acids toward treated tissues.",
      "This prevents degradation of chlorophyll, RNA, and proteins, significantly delaying leaf aging and senescence (known as the Richmond-Lang effect)."
    ],
    "hinglishMentorNote": "Bade Bhai Mentor Tip: Cytokinin senescence (leaf aging) ko delay karta hai nutrient mobilization ke through (Richmond-Lang effect). Isliye Option (A) bilkul sahi answer hai.",
    "shortcutTrick": "Shortcut / Exam Trick: Delay of senescence = Cytokinin (Richmond-Lang effect)."
  },
  {
    "id": "rp-neet08-q119",
    "track": "NEET",
    "subject": "Biology",
    "chapterId": "neet-set08-119",
    "chapterName": "Sexual Reproduction",
    "ncertRef": "NCERT 2026-27 (Sexual Reproduction)",
    "yearTag": "NEET 2020",
    "format": "MCQ",
    "difficulty": "Moderate",
    "prompt": "In the mature 7-celled, 8-nucleate angiosperm embryo sac, finger-like cellular thickenings of the synergid wall located at the micropylar tip are called:",
    "options": [
      "Filiform apparatus (which guides the pollen tube into the synergid)",
      "Antipodal cells",
      "Obturator",
      "Caruncle"
    ],
    "correctIndex": 0,
    "solutionSteps": [
      "The egg apparatus at the micropylar end consists of two synergids and one egg cell.",
      "The synergids have specialized finger-like wall projections called the filiform apparatus.",
      "The filiform apparatus secretes chemotropic attractants that guide the pollen tube to enter the synergid for gamete discharge."
    ],
    "hinglishMentorNote": "Bade Bhai Mentor Tip: Synergids me Filiform apparatus hota hai jo pollen tube ko guide karke embryo sac me enter karwata hai. Isliye Option (A) bilkul sahi answer hai.",
    "shortcutTrick": "Shortcut / Exam Trick: Filiform apparatus = Synergids, guides pollen tube."
  },
  {
    "id": "rp-neet08-q120",
    "track": "NEET",
    "subject": "Biology",
    "chapterId": "neet-set08-120",
    "chapterName": "Sexual Reproduction",
    "ncertRef": "NCERT 2026-27 (Sexual Reproduction)",
    "yearTag": "NEET 2021",
    "format": "MCQ",
    "difficulty": "Tough",
    "prompt": "In certain seeds like black pepper and beet, the persistent, residual diploid nucellar tissue remaining outside the embryo and endosperm is called:",
    "options": [
      "Perisperm (e.g. Black pepper, Beet)",
      "Pericarp",
      "Scutellum",
      "Aleurone layer"
    ],
    "correctIndex": 0,
    "solutionSteps": [
      "In most seeds, the nucellus is completely consumed during embryo sac and embryo development.",
      "In some seeds (e.g. black pepper Piper nigrum and sugar beet Beta vulgaris), remnants of diploid maternal nucellus persist as a nutritive layer called perisperm.",
      "(Pericarp is the fruit wall derived from ovary wall)."
    ],
    "hinglishMentorNote": "Bade Bhai Mentor Tip: Persistent residual nucellus ko Perisperm kehte hain (Black pepper aur Beet me milta hai). Isliye Option (A) bilkul sahi answer hai.",
    "shortcutTrick": "Shortcut / Exam Trick: Persistent nucellus = Perisperm (Black pepper, Beet)."
  },
  {
    "id": "rp-neet08-q121",
    "track": "NEET",
    "subject": "Biology",
    "chapterId": "neet-set08-121",
    "chapterName": "Sexual Reproduction",
    "ncertRef": "NCERT 2026-27 (Sexual Reproduction)",
    "yearTag": "NEET 2022",
    "format": "MCQ",
    "difficulty": "Easy",
    "prompt": "In artificial hybridization crop improvement programs, the removal of anthers from a bisexual flower bud before the anthers dehisce is called:",
    "options": [
      "Emasculation (followed by bagging to prevent contamination)",
      "Etiolation",
      "Vernalization",
      "Stratification"
    ],
    "correctIndex": 0,
    "solutionSteps": [
      "To prevent unwanted self-pollination in bisexual female parent flowers, anthers are carefully removed using a pair of forceps before dehiscence: this is Emasculation.",
      "The emasculated flower is immediately covered with a butter paper bag (Bagging) to prevent contamination of its stigma with unwanted foreign pollen.",
      "When stigma becomes receptive, mature desired pollen is dusted and flower is rebagged."
    ],
    "hinglishMentorNote": "Bade Bhai Mentor Tip: Bisexual flower se anthers nikaalna Emasculation kehlata hai taaki self-pollination na ho. Isliye Option (A) bilkul sahi answer hai.",
    "shortcutTrick": "Shortcut / Exam Trick: Removal of anthers = Emasculation."
  },
  {
    "id": "rp-neet08-q122",
    "track": "NEET",
    "subject": "Biology",
    "chapterId": "neet-set08-122",
    "chapterName": "Principles of Inheritance",
    "ncertRef": "NCERT 2026-27 (Principles of Inheritance)",
    "yearTag": "NEET 2020",
    "format": "MCQ",
    "difficulty": "Moderate",
    "prompt": "In Mendel classical dihybrid cross involving pea seed shape (Round vs Wrinkled) and seed color (Yellow vs Green), the phenotypic ratio obtained in the F2 generation is:",
    "options": [
      "9 : 3 : 3 : 1",
      "9 : 7",
      "1 : 2 : 1",
      "12 : 3 : 1"
    ],
    "correctIndex": 0,
    "solutionSteps": [
      "Mendel crossed pure Round Yellow (RRYY) with Wrinkled Green (rryy) to get all Round Yellow (RrYy) F1.",
      "Selfing F1 yields 16 combinations in F2:",
      "9 Round Yellow (R_Y_) : 3 Round Green (R_yy) : 3 Wrinkled Yellow (rrY_) : 1 Wrinkled Green (rryy).",
      "Phenotypic ratio is 9 : 3 : 3 : 1, demonstrating the Law of Independent Assortment."
    ],
    "hinglishMentorNote": "Bade Bhai Mentor Tip: Mendel ke dihybrid cross ka F2 phenotypic ratio hamesha 9 : 3 : 3 : 1 hota hai. Isliye Option (A) bilkul sahi answer hai.",
    "shortcutTrick": "Shortcut / Exam Trick: Dihybrid phenotypic ratio = 9 : 3 : 3 : 1."
  },
  {
    "id": "rp-neet08-q123",
    "track": "NEET",
    "subject": "Biology",
    "chapterId": "neet-set08-123",
    "chapterName": "Principles of Inheritance",
    "ncertRef": "NCERT 2026-27 (Principles of Inheritance)",
    "yearTag": "NEET 2021",
    "format": "MCQ",
    "difficulty": "Tough",
    "prompt": "A single gene that influences and produces multiple phenotypic traits in an organism is described as pleiotropic. A classic medical example in humans is:",
    "options": [
      "Phenylketonuria (PKU, causing mental retardation and reduced hair/skin pigmentation)",
      "Sickle cell anemia with codominance only",
      "Polygenic skin color inheritance",
      "ABO blood grouping multiple alleles"
    ],
    "correctIndex": 0,
    "solutionSteps": [
      "Pleiotropy refers to a single gene mutation having multiple phenotypic manifestations.",
      "Phenylketonuria is caused by mutation in the gene encoding phenylalanine hydroxylase.",
      "The resulting accumulation of phenylalanine manifests simultaneously as severe mental retardation, microcephaly, and reduction in skin and hair pigmentation."
    ],
    "hinglishMentorNote": "Bade Bhai Mentor Tip: Jab ek single gene multiple phenotypic effects show kare toh use Pleiotropy kehte hain (e.g. Phenylketonuria). Isliye Option (A) bilkul sahi answer hai.",
    "shortcutTrick": "Shortcut / Exam Trick: Single gene, multiple traits = Pleiotropy (Phenylketonuria)."
  },
  {
    "id": "rp-neet08-q124",
    "track": "NEET",
    "subject": "Biology",
    "chapterId": "neet-set08-124",
    "chapterName": "Molecular Basis",
    "ncertRef": "NCERT 2026-27 (Molecular Basis)",
    "yearTag": "NEET 2022",
    "format": "MCQ",
    "difficulty": "Easy",
    "prompt": "In the regulation of the lac operon in Escherichia coli, the physiological inducer that binds to the lac repressor protein inactivating it is:",
    "options": [
      "Allolactose (a lactose isomer)",
      "Glucose",
      "Galactose",
      "Cyclic AMP"
    ],
    "correctIndex": 0,
    "solutionSteps": [
      "A low level of beta-galactosidase is always present in E. coli, which converts lactose entering the cell into allolactose.",
      "Allolactose acts as the true physiological inducer.",
      "It binds to the allosteric site of the lac repressor protein, causing a conformational change that prevents the repressor from binding to the operator gene, allowing RNA polymerase to transcribe the operon."
    ],
    "hinglishMentorNote": "Bade Bhai Mentor Tip: Lac operon me real inducer Allolactose hota hai jo repressor protein se bind karke use inactive karta hai. Isliye Option (A) bilkul sahi answer hai.",
    "shortcutTrick": "Shortcut / Exam Trick: Lac operon inducer = Allolactose."
  },
  {
    "id": "rp-neet08-q125",
    "track": "NEET",
    "subject": "Biology",
    "chapterId": "neet-set08-125",
    "chapterName": "Molecular Basis",
    "ncertRef": "NCERT 2026-27 (Molecular Basis)",
    "yearTag": "NEET 2020",
    "format": "MCQ",
    "difficulty": "Moderate",
    "prompt": "In the universal standard genetic code, which three triplet codons do NOT code for any amino acid and act as translation termination (stop) signals?",
    "options": [
      "UAA, UAG, and UGA",
      "AUG, GUG, and UGG",
      "UAA, UGG, and UGA",
      "UAC, UAG, and UAA"
    ],
    "correctIndex": 0,
    "solutionSteps": [
      "Out of 64 possible genetic codons, 61 code for 20 amino acids.",
      "Three codons: UAA (ochre), UAG (amber), and UGA (opal) do not specify any amino acid.",
      "No tRNA anticodons bind them; instead, release factors (RFs) bind to terminate polypeptide elongation and release the completed protein."
    ],
    "hinglishMentorNote": "Bade Bhai Mentor Tip: Stop codons 3 hote hain: UAA, UAG, aur UGA. Inhe nonsense ya termination codons bhi kehte hain. Isliye Option (A) bilkul sahi answer hai.",
    "shortcutTrick": "Shortcut / Exam Trick: Stop codons = UAA, UAG, UGA."
  },
  {
    "id": "rp-neet08-q126",
    "track": "NEET",
    "subject": "Biology",
    "chapterId": "neet-set08-126",
    "chapterName": "Molecular Basis",
    "ncertRef": "NCERT 2026-27 (Molecular Basis)",
    "yearTag": "NEET 2021",
    "format": "MCQ",
    "difficulty": "Tough",
    "prompt": "According to findings of the Human Genome Project (HGP), the largest known human gene consisting of 2.4 million base pairs is the gene for:",
    "options": [
      "Dystrophin (located on X-chromosome)",
      "Titin",
      "Haemoglobin beta-chain",
      "Insulin"
    ],
    "correctIndex": 0,
    "solutionSteps": [
      "HGP data revealed that an average human gene contains ~3000 bases.",
      "However, sizes vary enormously: the largest known human gene is dystrophin on the X-chromosome, spanning approximately 2.4 million base pairs (2.4 Mb).",
      "Mutations in this gene cause Duchenne muscular dystrophy."
    ],
    "hinglishMentorNote": "Bade Bhai Mentor Tip: Human genome ka sabse bada gene Dystrophin hai jisme 2.4 million base pairs hote hain. Isliye Option (A) bilkul sahi answer hai.",
    "shortcutTrick": "Shortcut / Exam Trick: Largest human gene = Dystrophin (2.4 million bp)."
  },
  {
    "id": "rp-neet08-q127",
    "track": "NEET",
    "subject": "Biology",
    "chapterId": "neet-set08-127",
    "chapterName": "Biotechnology",
    "ncertRef": "NCERT 2026-27 (Biotechnology)",
    "yearTag": "NEET 2022",
    "format": "MCQ",
    "difficulty": "Easy",
    "prompt": "In the cloning vector pBR322, insertional inactivation of the tetracycline resistance gene (tet^R) by inserting foreign DNA at the BamHI site allows selection of:",
    "options": [
      "Recombinant transformants (which grow on ampicillin but die on tetracycline)",
      "Non-transformants",
      "Cells lacking plasmid completely",
      "Organisms resistant to both antibiotics"
    ],
    "correctIndex": 0,
    "solutionSteps": [
      "pBR322 has two antibiotic resistance selectable markers: amp^R and tet^R.",
      "The BamHI restriction site lies within the coding sequence of the tet^R gene.",
      "Ligation of foreign DNA at BamHI disrupts the tet^R gene (insertional inactivation).",
      "Recombinants retain functional amp^R (grow on ampicillin plates) but lose tet^R (fail to grow on replica plates containing tetracycline)."
    ],
    "hinglishMentorNote": "Bade Bhai Mentor Tip: BamHI par foreign gene daalne se tetR inactive ho jata hai, isliye recombinants ampicillin par grow karte hain lekin tetracycline par mar jaate hain. Isliye Option (A) bilkul sahi answer hai.",
    "shortcutTrick": "Shortcut / Exam Trick: Insertional inactivation at BamHI = Grow on Amp, Die on Tet."
  },
  {
    "id": "rp-neet08-q128",
    "track": "NEET",
    "subject": "Biology",
    "chapterId": "neet-set08-128",
    "chapterName": "Biotechnology",
    "ncertRef": "NCERT 2026-27 (Biotechnology)",
    "yearTag": "NEET 2020",
    "format": "MCQ",
    "difficulty": "Moderate",
    "prompt": "The heat-stable DNA polymerase enzyme (Taq polymerase) used in the Polymerase Chain Reaction (PCR) is isolated from the thermophilic bacterium:",
    "options": [
      "Thermus aquaticus",
      "Escherichia coli",
      "Bacillus thuringiensis",
      "Agrobacterium tumefaciens"
    ],
    "correctIndex": 0,
    "solutionSteps": [
      "PCR involves repeated cycles of high-temperature denaturation (94-96 deg C) to separate DNA strands.",
      "Standard eukaryotic and E. coli DNA polymerases are heat-denatured and destroyed at this temperature.",
      "Taq polymerase isolated from the hot spring archaebacterium Thermus aquaticus remains active at 95 deg C and has optimal polymerization activity at 72 deg C."
    ],
    "hinglishMentorNote": "Bade Bhai Mentor Tip: PCR me use hone wala thermostable Taq polymerase Thermus aquaticus bacterium se nikala jata hai. Isliye Option (A) bilkul sahi answer hai.",
    "shortcutTrick": "Shortcut / Exam Trick: Taq polymerase = Thermus aquaticus (heat stable)."
  },
  {
    "id": "rp-neet08-q129",
    "track": "NEET",
    "subject": "Biology",
    "chapterId": "neet-set08-129",
    "chapterName": "Biotechnology",
    "ncertRef": "NCERT 2026-27 (Biotechnology)",
    "yearTag": "NEET 2021",
    "format": "MCQ",
    "difficulty": "Tough",
    "prompt": "Genetically modified \"Golden Rice\" is a biofortified transgenic variety of Oryza sativa enriched with genes from daffodil to produce high levels of:",
    "options": [
      "Beta-carotene (provitamin A, to prevent nutritional blindness)",
      "Vitamin C (ascorbic acid)",
      "Iron and zinc only",
      "Lysine and tryptophan"
    ],
    "correctIndex": 0,
    "solutionSteps": [
      "Golden rice was developed by Ingo Potrykus to combat dietary Vitamin A deficiency in developing nations.",
      "It expresses two phytoene synthase genes and a carotene desaturase gene, accumulating beta-carotene (provitamin A) in the endosperm, giving the polished grains a golden-yellow hue."
    ],
    "hinglishMentorNote": "Bade Bhai Mentor Tip: Golden Rice transgenic rice hai jisme Beta-carotene (Vitamin A precursor) rich amount me hota hai. Isliye Option (A) bilkul sahi answer hai.",
    "shortcutTrick": "Shortcut / Exam Trick: Golden Rice = Enriched with Provitamin A (Beta-carotene)."
  },
  {
    "id": "rp-neet08-q130",
    "track": "NEET",
    "subject": "Biology",
    "chapterId": "neet-set08-130",
    "chapterName": "Biotechnology",
    "ncertRef": "NCERT 2026-27 (Biotechnology)",
    "yearTag": "NEET 2022",
    "format": "MCQ",
    "difficulty": "Easy",
    "prompt": "The specific Bt toxin genes introduced into transgenic Bt cotton to control cotton bollworm infestations are:",
    "options": [
      "cryIAc and cryIIAb",
      "cryIAb only (controls corn borer)",
      "cryIIAc only",
      "cryIVA and cryIVB"
    ],
    "correctIndex": 0,
    "solutionSteps": [
      "Proteins encoded by the genes cryIAc and cryIIAb specifically kill and control cotton bollworms.",
      "In contrast, the protein encoded by cryIAb specifically controls the corn borer pest.",
      "This gene specificity is a frequent NEET examiner favorite."
    ],
    "hinglishMentorNote": "Bade Bhai Mentor Tip: Cotton bollworms ko cryIAc aur cryIIAb control karte hain; Corn borer ko cryIAb control karta hai. Isliye Option (A) bilkul sahi answer hai.",
    "shortcutTrick": "Shortcut / Exam Trick: Cotton bollworm = cryIAc & cryIIAb; Corn borer = cryIAb."
  },
  {
    "id": "rp-neet08-q131",
    "track": "NEET",
    "subject": "Biology",
    "chapterId": "neet-set08-131",
    "chapterName": "Organisms and Populations",
    "ncertRef": "NCERT 2026-27 (Organisms and Populations)",
    "yearTag": "NEET PYQ",
    "format": "MCQ",
    "difficulty": "Moderate",
    "prompt": "The ecological interaction between sea anemone having stinging tentacles and clown fish living among them, where the fish gains protection while the sea anemone is neither harmed nor benefited, is an example of:",
    "options": [
      "Commensalism (+, 0)",
      "Mutualism (+, +)",
      "Amensalism (-, 0)",
      "Parasitism (+, -)"
    ],
    "correctIndex": 0,
    "solutionSteps": [
      "Commensalism is an ecological interaction where one species benefits (+), while the other species remains neutral/unaffected (0).",
      "Clown fish gets protection from predators among stinging tentacles (+), while sea anemone derives no notable benefit or harm (0).",
      "Other classic NCERT examples: barnacles on whale back, orchid on mango branch, cattle egret and grazing cattle."
    ],
    "hinglishMentorNote": "Ek ko faayda (+) aur doosre ko koi farak nahi (0) = Commensalism! NCERT ke 4 examples pakke yaad rakho: Clownfish + Sea anemone, Cattle egret + buffalo, Barnacles + whale, Orchid + mango. Isliye Option (A) bilkul sahi answer hai.",
    "shortcutTrick": "(+, 0) = Commensalism."
  },
  {
    "id": "rp-neet08-q132",
    "track": "NEET",
    "subject": "Biology",
    "chapterId": "neet-set08-132",
    "chapterName": "Ecology",
    "ncertRef": "NCERT 2026-27 (Ecology)",
    "yearTag": "NEET 2021",
    "format": "MCQ",
    "difficulty": "Tough",
    "prompt": "In an expanding human population, the age pyramid displays a broad base and tapered top (triangular shape) because:",
    "options": [
      "The proportion of pre-reproductive individuals is very large compared to reproductive and post-reproductive cohorts",
      "Post-reproductive cohort is the largest",
      "Birth rate equals death rate",
      "The population is declining"
    ],
    "correctIndex": 0,
    "solutionSteps": [
      "A triangular age pyramid with a broad base signifies a growing or expanding population.",
      "The high proportion of young pre-reproductive individuals entering the reproductive age bracket ensures sustained rapid population growth.",
      "(Stable population is bell-shaped; declining population is urn-shaped)."
    ],
    "hinglishMentorNote": "Bade Bhai Mentor Tip: Expanding population ka age pyramid triangular hota hai kyunki pre-reproductive individuals ki sankhya sabse zyada hoti hai. Isliye Option (A) bilkul sahi answer hai.",
    "shortcutTrick": "Shortcut / Exam Trick: Triangular age pyramid = Expanding growing population."
  },
  {
    "id": "rp-neet08-q133",
    "track": "NEET",
    "subject": "Biology",
    "chapterId": "neet-set08-133",
    "chapterName": "Ecology",
    "ncertRef": "NCERT 2026-27 (Ecology)",
    "yearTag": "NEET 2022",
    "format": "MCQ",
    "difficulty": "Easy",
    "prompt": "The Detritus Food Chain (DFC) differs fundamentally from the Grazing Food Chain (GFC) because the DFC begins with:",
    "options": [
      "Dead organic matter (detritus) decomposed by heterotrophic saprotrophs (fungi and bacteria)",
      "Living green photosynthetic plants",
      "Herbivorous grazing animals",
      "Carnivorous predators"
    ],
    "correctIndex": 0,
    "solutionSteps": [
      "Grazing Food Chain (GFC) begins with living autotrophic primary producers.",
      "Detritus Food Chain (DFC) begins with dead organic matter (fallen leaves, animal carcasses, excretions), broken down by decomposers (bacteria, fungi) that secrete extracellular enzymes to absorb digested nutrients.",
      "In terrestrial ecosystems, a much larger fraction of energy flows through DFC than GFC."
    ],
    "hinglishMentorNote": "Bade Bhai Mentor Tip: Detritus food chain dead organic matter se shuru hoti hai aur decomposers (fungi/bacteria) primary consumers hote hain. Isliye Option (A) bilkul sahi answer hai.",
    "shortcutTrick": "Shortcut / Exam Trick: DFC begins with dead organic matter."
  },
  {
    "id": "rp-neet08-q134",
    "track": "NEET",
    "subject": "Biology",
    "chapterId": "neet-set08-134",
    "chapterName": "Biodiversity",
    "ncertRef": "NCERT 2026-27 (Biodiversity)",
    "yearTag": "NEET 2020",
    "format": "MCQ",
    "difficulty": "Moderate",
    "prompt": "In general, global species diversity follows a distinct latitudinal gradient showing:",
    "options": [
      "Maximum diversity at the equator (tropics), steadily decreasing towards the poles",
      "Maximum diversity at the poles",
      "Uniform diversity across all latitudes",
      "Maximum diversity in temperate zones"
    ],
    "correctIndex": 0,
    "solutionSteps": [
      "In general, species diversity decreases as we move away from the equator towards the cold poles.",
      "The tropics (latitudinal range 23.5 deg N to 23.5 deg S) harbor far more species than temperate or polar zones because tropics remained undisturbed for millions of years, receive more solar energy, and experience less seasonal fluctuations."
    ],
    "hinglishMentorNote": "Bade Bhai Mentor Tip: Biodiversity Equator (Tropics) par maximum hoti hai aur Poles ki taraf jaane par ghat-ti hai. Isliye Option (A) bilkul sahi answer hai.",
    "shortcutTrick": "Shortcut / Exam Trick: Diversity: Equator (maximum) -> Poles (minimum)."
  },
  {
    "id": "rp-neet08-q135",
    "track": "NEET",
    "subject": "Biology",
    "chapterId": "neet-set08-135",
    "chapterName": "Biodiversity",
    "ncertRef": "NCERT 2026-27 (Biodiversity)",
    "yearTag": "NEET 2021",
    "format": "MCQ",
    "difficulty": "Tough",
    "prompt": "Biodiversity hotspots (initially proposed by Norman Myers) are regions of priority conservation characterized by:",
    "options": [
      "Extremely high levels of species richness and high degree of endemism, facing severe habitat threat",
      "Low human population density only",
      "Presence of desert ecosystems",
      "Large numbers of introduced invasive species"
    ],
    "correctIndex": 0,
    "solutionSteps": [
      "To qualify as a global biodiversity hotspot, a region must meet two strict criteria:",
      "1. Exceptionally high levels of species richness and high endemism (species found nowhere else in the world).",
      "2. Under severe degree of threat (having lost at least 70% of its primary native vegetation).",
      "India possesses three major hotspots: Western Ghats and Sri Lanka, Indo-Burma, and Himalaya."
    ],
    "hinglishMentorNote": "Bade Bhai Mentor Tip: Biodiversity hotspots me high species richness aur high endemism (exclusive species) hoti hai. Isliye Option (A) bilkul sahi answer hai.",
    "shortcutTrick": "Shortcut / Exam Trick: Hotspots = High species richness + High endemism."
  },
  {
    "id": "rp-neet08-q136",
    "track": "NEET",
    "subject": "Biology",
    "chapterId": "neet-set08-136",
    "chapterName": "Cell",
    "ncertRef": "NCERT 2026-27 (Cell)",
    "yearTag": "NEET 2021",
    "format": "MCQ",
    "difficulty": "Easy",
    "prompt": "Microtubules that constitute the mitotic spindle fibers, cilia, flagella, and centrioles in eukaryotic cells are hollow cylindrical polymers composed of the protein:",
    "options": [
      "Tubulin (alpha- and beta-tubulin heterodimers)",
      "Actin",
      "Myosin",
      "Keratin"
    ],
    "correctIndex": 0,
    "solutionSteps": [
      "Microtubules are non-branching, hollow rigid cylindrical filaments of diameter ~25 nm.",
      "They are polymers assembled from globular heterodimers of alpha-tubulin and beta-tubulin.",
      "They form the mitotic spindle apparatus that segregates chromosomes during cell division, as well as the 9+2 axoneme of cilia/flagella and 9+0 centrioles."
    ],
    "hinglishMentorNote": "Bade Bhai Mentor Tip: Microtubules Tubulin protein ke bane hote hain jo spindle fibers aur cilia/flagella banate hain. Isliye Option (A) bilkul sahi answer hai.",
    "shortcutTrick": "Shortcut / Exam Trick: Microtubules = Tubulin protein."
  },
  {
    "id": "rp-neet08-q137",
    "track": "NEET",
    "subject": "Biology",
    "chapterId": "neet-set08-137",
    "chapterName": "Cell",
    "ncertRef": "NCERT 2026-27 (Cell)",
    "yearTag": "NEET 2022",
    "format": "MCQ",
    "difficulty": "Moderate",
    "prompt": "In plant cells, the rigid secondary cell wall is laid down:",
    "options": [
      "On the inner surface of the primary cell wall (towards the plasma membrane)",
      "On the outer surface of primary wall",
      "Between the middle lamella and primary wall",
      "Outside the middle lamella"
    ],
    "correctIndex": 0,
    "solutionSteps": [
      "In a growing young plant cell, the primary wall is capable of extension.",
      "As the cell matures and ceases expansion, the secondary cell wall (rich in cellulose microfibrils and lignin) is deposited on the inside of the primary wall, facing the cytoplasm/plasma membrane."
    ],
    "hinglishMentorNote": "Bade Bhai Mentor Tip: Secondary cell wall primary wall ke andar ki taraf (plasma membrane ki side) deposit hoti hai. Isliye Option (A) bilkul sahi answer hai.",
    "shortcutTrick": "Shortcut / Exam Trick: Secondary wall = Inner to primary wall."
  },
  {
    "id": "rp-neet08-q138",
    "track": "NEET",
    "subject": "Biology",
    "chapterId": "neet-set08-138",
    "chapterName": "Anatomy",
    "ncertRef": "NCERT 2026-27 (Anatomy)",
    "yearTag": "NEET 2020",
    "format": "MCQ",
    "difficulty": "Tough",
    "prompt": "In woody dicot stems undergoing secondary growth, lenticels are lens-shaped aerating openings in the periderm that function to:",
    "options": [
      "Permit exchange of respiratory gases between internal tissues and atmospheric air",
      "Secrete gum and resins",
      "Conduct water upwards",
      "Protect against herbivory"
    ],
    "correctIndex": 0,
    "solutionSteps": [
      "During secondary growth, cork cambium (phellogen) at certain points produces loosely arranged parenchymatous cells (complementary cells) with intercellular spaces instead of tightly packed cork cells.",
      "These rupture the outer epidermis, forming lens-shaped openings called lenticels that permit gas exchange in woody stems."
    ],
    "hinglishMentorNote": "Bade Bhai Mentor Tip: Woody stems me gas exchange ke liye lens-shaped openings ko Lenticels kehte hain. Isliye Option (A) bilkul sahi answer hai.",
    "shortcutTrick": "Shortcut / Exam Trick: Lenticels = Gas exchange in woody stems."
  },
  {
    "id": "rp-neet08-q139",
    "track": "NEET",
    "subject": "Biology",
    "chapterId": "neet-set08-139",
    "chapterName": "Photosynthesis",
    "ncertRef": "NCERT 2026-27 (Photosynthesis)",
    "yearTag": "NEET 2021",
    "format": "MCQ",
    "difficulty": "Easy",
    "prompt": "In C4 leaves showing Kranz anatomy, the bundle sheath cells surrounding vascular bundles are distinctive because they contain:",
    "options": [
      "Agranal large chloroplasts, thick walls impervious to gases, and abundant RuBisCO enzyme",
      "Small chloroplasts lacking RuBisCO",
      "Thin porous cell walls with large intercellular spaces",
      "Abundant PEP carboxylase and no RuBisCO"
    ],
    "correctIndex": 0,
    "solutionSteps": [
      "Bundle sheath cells in C4 plants have several unique structural features:",
      "1. Several layers thick with no intercellular spaces.",
      "2. Thick cell walls impervious to gas diffusion.",
      "3. Chloroplasts are large and agranal (lack grana thylakoids).",
      "4. Contain high concentration of RuBisCO but lack PEPcase, preventing photorespiration."
    ],
    "hinglishMentorNote": "Bade Bhai Mentor Tip: C4 bundle sheath cells me large agranal chloroplasts hote hain, RuBisCO rich hota hai aur gas impermeable walls hoti hain. Isliye Option (A) bilkul sahi answer hai.",
    "shortcutTrick": "Shortcut / Exam Trick: C4 Bundle sheath = Agranal chloroplasts + RuBisCO rich."
  },
  {
    "id": "rp-neet08-q140",
    "track": "NEET",
    "subject": "Biology",
    "chapterId": "neet-set08-140",
    "chapterName": "Respiration",
    "ncertRef": "NCERT 2026-27 (Respiration)",
    "yearTag": "NEET 2022",
    "format": "MCQ",
    "difficulty": "Moderate",
    "prompt": "Potassium cyanide (KCN) is a lethal metabolic poison that halts aerobic cellular respiration instantly by inhibiting:",
    "options": [
      "Cytochrome c oxidase (Complex IV) preventing reduction of oxygen to water",
      "Complex I (NADH dehydrogenase)",
      "ATP synthase directly",
      "Hexokinase in glycolysis"
    ],
    "correctIndex": 0,
    "solutionSteps": [
      "Cyanide ions (CN^-) bind with extreme high affinity to the Fe^3+ ion in the heme group of cytochrome a3 in Complex IV (cytochrome c oxidase).",
      "This blocks electron transfer from Complex IV to terminal electron acceptor O2.",
      "The entire electron transport chain backs up, proton pumping ceases, ATP synthesis stops, causing rapid death from cellular suffocation."
    ],
    "hinglishMentorNote": "Bade Bhai Mentor Tip: Cyanide Complex IV (Cytochrome c oxidase) ko block kar deta hai jisse electron transfer O2 ko nahi ho pata. Isliye Option (A) bilkul sahi answer hai.",
    "shortcutTrick": "Shortcut / Exam Trick: Cyanide inhibits Complex IV (Cytochrome c oxidase)."
  },
  {
    "id": "rp-neet08-q141",
    "track": "NEET",
    "subject": "Biology",
    "chapterId": "neet-set08-141",
    "chapterName": "Plant Growth",
    "ncertRef": "NCERT 2026-27 (Plant Growth)",
    "yearTag": "NEET 2020",
    "format": "MCQ",
    "difficulty": "Tough",
    "prompt": "The phenomenon where flowering is quantitatively or qualitatively promoted by exposing germinating seeds or seedlings to a prolonged period of low cold temperature is called:",
    "options": [
      "Vernalization (mediated by hypothetical hormone vernalin)",
      "Photoperiodism",
      "Stratification",
      "Scarification"
    ],
    "correctIndex": 0,
    "solutionSteps": [
      "Vernalization prevents precocious reproductive development late in the growing season, enabling the plant to reach vegetative maturity.",
      "Exposing winter varieties of wheat, barley, and rye to low temperatures (0 to 5 deg C) accelerates flowering when planted in spring."
    ],
    "hinglishMentorNote": "Bade Bhai Mentor Tip: Low temperature exposure se flowering promote hona Vernalization kehlata hai (e.g. Winter wheat). Isliye Option (A) bilkul sahi answer hai.",
    "shortcutTrick": "Shortcut / Exam Trick: Cold treatment for flowering = Vernalization."
  },
  {
    "id": "rp-neet08-q142",
    "track": "NEET",
    "subject": "Biology",
    "chapterId": "neet-set08-142",
    "chapterName": "Sexual Reproduction",
    "ncertRef": "NCERT 2026-27 (Sexual Reproduction)",
    "yearTag": "NEET 2021",
    "format": "MCQ",
    "difficulty": "Easy",
    "prompt": "In the embryo of a monocotyledonous grass seed (such as maize), the single, large shield-shaped lateral cotyledon is known as the:",
    "options": [
      "Scutellum",
      "Coleoptile",
      "Coleorhiza",
      "Epiblast"
    ],
    "correctIndex": 0,
    "solutionSteps": [
      "In monocotyledon embryos of the grass family, only one functional cotyledon develops.",
      "It is shield-shaped, situated toward one lateral side of embryonal axis, and is called the scutellum.",
      "It absorbs nutrients from adjacent starchy endosperm and delivers them to growing shoot and root."
    ],
    "hinglishMentorNote": "Bade Bhai Mentor Tip: Monocot grass embryo me single shield-shaped cotyledon ko Scutellum kehte hain. Isliye Option (A) bilkul sahi answer hai.",
    "shortcutTrick": "Shortcut / Exam Trick: Shield-shaped monocot cotyledon = Scutellum."
  },
  {
    "id": "rp-neet08-q143",
    "track": "NEET",
    "subject": "Biology",
    "chapterId": "neet-set08-143",
    "chapterName": "Principles of Inheritance and Variation",
    "ncertRef": "NCERT 2026-27 (Principles of Inheritance and Variation)",
    "yearTag": "NEET PYQ",
    "format": "MCQ",
    "difficulty": "Moderate",
    "prompt": "In genetics, a test cross is carried out primarily to:",
    "options": [
      "Determine the genotype of a plant displaying a dominant phenotype",
      "Differentiate between two homozygous varieties",
      "Predict whether two genes are linked on the same chromosome",
      "Assess the number of alleles controlling a trait"
    ],
    "correctIndex": 0,
    "solutionSteps": [
      "A test cross is a cross between an individual showing a dominant phenotype (genotype unknown: TT or Tt) with a homozygous recessive individual (tt).",
      "If all progeny show the dominant trait, the unknown parent is homozygous dominant (TT).",
      "If the progeny show a 1:1 phenotypic ratio (dominant : recessive), the unknown parent is heterozygous (Tt)."
    ],
    "hinglishMentorNote": "Test cross ka sole purpose hota hai dominant phenotype wale ka unknown genotype (pure TT ya hybrid Tt) pata lagana, recessive parent se cross karake! Isliye Option (A) bilkul sahi answer hai.",
    "shortcutTrick": "Test cross = Dominant phenotype × Homozygous recessive => finds unknown genotype."
  },
  {
    "id": "rp-neet08-q144",
    "track": "NEET",
    "subject": "Biology",
    "chapterId": "neet-set08-144",
    "chapterName": "Molecular Basis",
    "ncertRef": "NCERT 2026-27 (Molecular Basis)",
    "yearTag": "NEET 2020",
    "format": "MCQ",
    "difficulty": "Tough",
    "prompt": "In the lac operon of E. coli, the regulatory gene i (inhibitor gene) constitutively transcribes and translates:",
    "options": [
      "The active lac repressor protein",
      "Beta-galactosidase enzyme",
      "Permease enzyme",
      "Transacetylase"
    ],
    "correctIndex": 0,
    "solutionSteps": [
      "The regulatory gene is designated i (from inhibitor, not inducer).",
      "The i gene is transcribed constitutively (all the time) to synthesize the active tetrameric lac repressor protein.",
      "In the absence of inducer (lactose), the repressor binds tightly to operator region (lac O), blocking RNA polymerase from transcribing the structural genes z, y, and a."
    ],
    "hinglishMentorNote": "Bade Bhai Mentor Tip: Lac operon ka i-gene hamesha active repressor protein synthesize karta rehta hai. Isliye Option (A) bilkul sahi answer hai.",
    "shortcutTrick": "Shortcut / Exam Trick: i-gene codes for = Repressor protein."
  },
  {
    "id": "rp-neet08-q145",
    "track": "NEET",
    "subject": "Biology",
    "chapterId": "neet-set08-145",
    "chapterName": "Molecular Basis",
    "ncertRef": "NCERT 2026-27 (Molecular Basis)",
    "yearTag": "NEET 2021",
    "format": "MCQ",
    "difficulty": "Easy",
    "prompt": "In eukaryotic pre-mRNA processing, a poly-A tail consisting of 200 to 300 adenylate residues is added enzymatically in a template-independent manner to the:",
    "options": [
      "3'-end of the primary transcript (tailing)",
      "5'-end of the transcript (capping)",
      "Both ends simultaneously",
      "Middle of intron sequences"
    ],
    "correctIndex": 0,
    "solutionSteps": [
      "Eukaryotic hnRNA undergoes two terminal modifications:",
      "1. Capping: unusual nucleotide methyl guanosine triphosphate (m7G) is added to 5'-end.",
      "2. Tailing: 200-300 adenylic acid residues are added to 3'-end in a template-independent manner by poly-A polymerase.",
      "These protect mRNA from exonucleases and aid nuclear export."
    ],
    "hinglishMentorNote": "Bade Bhai Mentor Tip: mRNA ke 3'-end par 200-300 adenylate residues add karna Tailing kehlata hai (5'-end par capping hoti hai). Isliye Option (A) bilkul sahi answer hai.",
    "shortcutTrick": "Shortcut / Exam Trick: Tailing = 200-300 A residues added to 3'-end."
  },
  {
    "id": "rp-neet08-q146",
    "track": "NEET",
    "subject": "Biology",
    "chapterId": "neet-set08-146",
    "chapterName": "Biotechnology",
    "ncertRef": "NCERT 2026-27 (Biotechnology)",
    "yearTag": "NEET 2022",
    "format": "MCQ",
    "difficulty": "Moderate",
    "prompt": "In genetic transformation, the technique in which high-voltage transient electrical pulses are applied to cells to create temporary microscopic pores in the plasma membrane for DNA uptake is called:",
    "options": [
      "Electroporation",
      "Microinjection",
      "Biolistics",
      "Lipofection"
    ],
    "correctIndex": 0,
    "solutionSteps": [
      "Electroporation exposes host cells (bacteria, plant protoplasts, animal cells) to brief, high-voltage electrical field pulses.",
      "This destabilizes the lipid bilayer, creating transient hydrophilic nanopores through which foreign recombinant DNA molecules enter the cytoplasm."
    ],
    "hinglishMentorNote": "Bade Bhai Mentor Tip: Electric pulses se cell membrane me temporary pores create karke DNA enter karwana Electroporation kehlata hai. Isliye Option (A) bilkul sahi answer hai.",
    "shortcutTrick": "Shortcut / Exam Trick: Electrical pulses create membrane pores = Electroporation."
  },
  {
    "id": "rp-neet08-q147",
    "track": "NEET",
    "subject": "Biology",
    "chapterId": "neet-set08-147",
    "chapterName": "Biotechnology",
    "ncertRef": "NCERT 2026-27 (Biotechnology)",
    "yearTag": "NEET 2020",
    "format": "MCQ",
    "difficulty": "Tough",
    "prompt": "In ELISA (Enzyme-Linked Immunosorbent Assay), the presence of a specific viral antigen in a patient blood serum is detected through:",
    "options": [
      "An enzyme-conjugated antibody producing a visible color reaction with chromogenic substrate",
      "Radioactive decay count of isotopes",
      "Bacterial colony formation on agar",
      "PCR thermal gel electrophoresis"
    ],
    "correctIndex": 0,
    "solutionSteps": [
      "ELISA utilizes specific antigen-antibody binding.",
      "An enzyme (such as alkaline phosphatase or horseradish peroxidase) is covalently conjugated to the detection antibody.",
      "Upon adding a chromogenic substrate, the enzyme catalyzes a chemical reaction that produces a colored product proportional to the amount of antigen present."
    ],
    "hinglishMentorNote": "Bade Bhai Mentor Tip: ELISA me enzyme-conjugated antibody substrate ke sath color reaction dekar antigen detect karti hai. Isliye Option (A) bilkul sahi answer hai.",
    "shortcutTrick": "Shortcut / Exam Trick: ELISA = Enzyme-linked antibody + chromogenic color change."
  },
  {
    "id": "rp-neet08-q148",
    "track": "NEET",
    "subject": "Biology",
    "chapterId": "neet-set08-148",
    "chapterName": "Ecology",
    "ncertRef": "NCERT 2026-27 (Ecology)",
    "yearTag": "NEET 2021",
    "format": "MCQ",
    "difficulty": "Easy",
    "prompt": "Secondary ecological succession occurs in areas where natural vegetation was destroyed (e.g. abandoned farmland, burned forest). It proceeds MUCH FASTER than primary succession because:",
    "options": [
      "Soil, organic matter, and underground propagules/seeds are already present",
      "Primary succession has no pioneer species",
      "Secondary succession requires no water",
      "Climax community forms in one year"
    ],
    "correctIndex": 0,
    "solutionSteps": [
      "Primary succession starts on barren surfaces (bare rock, newly cooled lava) where no soil exists, requiring centuries for pedogenesis (soil formation).",
      "Secondary succession starts in areas where previously existing biological community was destroyed but fertile topsoil, organic detritus, and dormant seed banks or vegetative propagules are already present, making colonization and progression far more rapid."
    ],
    "hinglishMentorNote": "Bade Bhai Mentor Tip: Secondary succession primary se bohot tez hoti hai kyunki soil aur seeds pehle se present hote hain. Isliye Option (A) bilkul sahi answer hai.",
    "shortcutTrick": "Shortcut / Exam Trick: Secondary succession is faster because soil is already present."
  },
  {
    "id": "rp-neet08-q149",
    "track": "NEET",
    "subject": "Biology",
    "chapterId": "neet-set08-149",
    "chapterName": "Ecology",
    "ncertRef": "NCERT 2026-27 (Ecology)",
    "yearTag": "NEET 2022",
    "format": "MCQ",
    "difficulty": "Moderate",
    "prompt": "An organism ecological niche encompasses:",
    "options": [
      "The physical habitat it occupies, the range of physical conditions it tolerates, and its functional ecological role in the community",
      "Only the geographical location where it lives",
      "Its taxonomic classification hierarchy",
      "Only its reproductive rate"
    ],
    "correctIndex": 0,
    "solutionSteps": [
      "A habitat is the physical address where an organism lives.",
      "An ecological niche is the functional role of the species in its community: how it utilizes resources, tolerates environmental gradients, and interacts with other organisms (its \"ecological profession\")."
    ],
    "hinglishMentorNote": "Bade Bhai Mentor Tip: Niche organism ka physical habitat toleration aur uska functional role hota hai (organism ka profession). Isliye Option (A) bilkul sahi answer hai.",
    "shortcutTrick": "Shortcut / Exam Trick: Niche = Functional role + Resource utilization."
  },
  {
    "id": "rp-neet08-q150",
    "track": "NEET",
    "subject": "Biology",
    "chapterId": "neet-set08-150",
    "chapterName": "Biodiversity",
    "ncertRef": "NCERT 2026-27 (Biodiversity)",
    "yearTag": "NEET 2023",
    "format": "MCQ",
    "difficulty": "Tough",
    "prompt": "Sacred groves in India (such as Khasi and Jaintia Hills in Meghalaya, and Aravalli Hills in Rajasthan) represent traditional in-situ conservation sites where:",
    "options": [
      "Entire forest tracts are venerated, protected by tribal customs, and all cutting and hunting are strictly prohibited",
      "Ex-situ botanical collections are displayed",
      "Commercial timber logging is encouraged",
      "Animals are bred in cages"
    ],
    "correctIndex": 0,
    "solutionSteps": [
      "Sacred groves are tracts of pristine virgin forest set aside by indigenous communities and protected under religious and cultural traditional beliefs.",
      "Hunting, wood-cutting, or exploitation are completely banned by tribal taboos.",
      "In Meghalaya, Khasi and Jaintia Hills sacred groves serve as the last refuge for a vast number of rare and critically endangered endemic plant species."
    ],
    "hinglishMentorNote": "Bade Bhai Mentor Tip: Sacred groves (Khasi & Jaintia hills) tribal religious protection ke through in-situ conservation ke best examples hain. Isliye Option (A) bilkul sahi answer hai.",
    "shortcutTrick": "Shortcut / Exam Trick: Sacred groves = Traditional in-situ conservation (Khasi & Jaintia hills)."
  },
  {
    "id": "rp-neet08-q151",
    "track": "NEET",
    "subject": "Biology",
    "chapterId": "neet-set08-151",
    "chapterName": "Animal Kingdom",
    "ncertRef": "NCERT 2026-27 (Animal Kingdom)",
    "yearTag": "NEET PYQ",
    "format": "MCQ",
    "difficulty": "Easy",
    "prompt": "Which one of the following animal phyla possesses bilateral symmetry in the larval stage, but exhibits pentamerous radial symmetry in the adult stage?",
    "options": [
      "Echinodermata",
      "Arthropoda",
      "Mollusca",
      "Annelida"
    ],
    "correctIndex": 0,
    "solutionSteps": [
      "Members of Phylum Echinodermata (e.g., Asterias/starfish, Echinus/sea urchin) display a unique developmental transition:",
      "Larvae are free-swimming with bilateral symmetry.",
      "Adults are sessile or slow-moving with secondary pentamerous radial symmetry."
    ],
    "hinglishMentorNote": "Echinoderms ka adult Radial hota hai par Larva Bilateral hota hai! Ye NCERT Animal Kingdom ki classic statement-based line hai. Isliye Option (A) bilkul sahi answer hai.",
    "shortcutTrick": "Adult Radial + Larva Bilateral = Echinodermata."
  },
  {
    "id": "rp-neet08-q152",
    "track": "NEET",
    "subject": "Biology",
    "chapterId": "neet-set08-152",
    "chapterName": "Animal Kingdom",
    "ncertRef": "NCERT 2026-27 (Animal Kingdom)",
    "yearTag": "NEET 2021",
    "format": "MCQ",
    "difficulty": "Moderate",
    "prompt": "A body cavity that is not lined by mesoderm, but instead exists as scattered mesodermal pouches between the ectoderm and endoderm (pseudocoelom), is characteristic of:",
    "options": [
      "Aschelminthes / Nematoda (e.g. Ascaris and Wuchereria)",
      "Platyhelminthes (Acoelomate)",
      "Annelida (Eucoelomate)",
      "Mollusca"
    ],
    "correctIndex": 0,
    "solutionSteps": [
      "In pseudocoelomates, the body cavity is derived from the blastocoel and is not completely lined by mesodermal peritoneum.",
      "Mesoderm is present only as scattered pouches in the blastocoel space.",
      "Aschelminthes (roundworms like Ascaris, Ancylostoma, Wuchereria) are the only pseudocoelomate animal phylum."
    ],
    "hinglishMentorNote": "Bade Bhai Mentor Tip: Pseudocoelomate body cavity sirf Aschelminthes (Roundworms jaise Ascaris) me milti hai. Isliye Option (A) bilkul sahi answer hai.",
    "shortcutTrick": "Shortcut / Exam Trick: Pseudocoelomate = Aschelminthes (Ascaris)."
  },
  {
    "id": "rp-neet08-q153",
    "track": "NEET",
    "subject": "Biology",
    "chapterId": "neet-set08-153",
    "chapterName": "Animal Kingdom",
    "ncertRef": "NCERT 2026-27 (Animal Kingdom)",
    "yearTag": "NEET 2022",
    "format": "MCQ",
    "difficulty": "Tough",
    "prompt": "Which of the following is the single largest phylum of Animalia, characterized by jointed appendages and a tough, waterproof chitinous exoskeleton?",
    "options": [
      "Phylum Arthropoda (comprising over two-thirds of all named animal species)",
      "Phylum Mollusca",
      "Phylum Chordata",
      "Phylum Annelida"
    ],
    "correctIndex": 0,
    "solutionSteps": [
      "Phylum Arthropoda is the largest animal phylum on Earth, containing over 66% of all recorded animal species.",
      "They possess jointed appendages (arthros = joint, podos = foot), segmented bodies (head, thorax, abdomen), open circulation, and a tough exoskeleton composed of structural polysaccharide chitin that periodically molts."
    ],
    "hinglishMentorNote": "Bade Bhai Mentor Tip: Arthropoda largest phylum hai jisme jointed appendages aur Chitinous exoskeleton hota hai. Isliye Option (A) bilkul sahi answer hai.",
    "shortcutTrick": "Shortcut / Exam Trick: Largest phylum with chitinous exoskeleton = Arthropoda."
  },
  {
    "id": "rp-neet08-q154",
    "track": "NEET",
    "subject": "Biology",
    "chapterId": "neet-set08-154",
    "chapterName": "Animal Kingdom",
    "ncertRef": "NCERT 2026-27 (Animal Kingdom)",
    "yearTag": "NEET 2020",
    "format": "MCQ",
    "difficulty": "Easy",
    "prompt": "In Phylum Mollusca, the mouth of animals (such as Pila and Sepia) contains a file-like rasping organ used for feeding called the:",
    "options": [
      "Radula",
      "Statocyst",
      "Ctenidium",
      "Osphradium"
    ],
    "correctIndex": 0,
    "solutionSteps": [
      "The radula is a unique chitinous, ribbon-like rasping organ present in the buccal cavity of almost all molluscs (except bivalves).",
      "It bears rows of microscopic curved teeth used to scrape, rasp, and shred algae and food particles from rocks."
    ],
    "hinglishMentorNote": "Bade Bhai Mentor Tip: Molluscs me feeding ke liye rasping organ Radula kehlata hai. Isliye Option (A) bilkul sahi answer hai.",
    "shortcutTrick": "Shortcut / Exam Trick: Mollusca rasping feeding organ = Radula."
  },
  {
    "id": "rp-neet08-q155",
    "track": "NEET",
    "subject": "Biology",
    "chapterId": "neet-set08-155",
    "chapterName": "Structural Organisation in Animals",
    "ncertRef": "NCERT 2026-27 (Structural Organisation in Animals)",
    "yearTag": "NEET PYQ",
    "format": "MCQ",
    "difficulty": "Moderate",
    "prompt": "The specialized type of cell junction in animal epithelial tissues that prevents substances from leaking across the tissue layer is the:",
    "options": [
      "Tight junction",
      "Adhering junction",
      "Gap junction",
      "Desmosome"
    ],
    "correctIndex": 0,
    "solutionSteps": [
      "According to NCERT Structural Organisation in Animals:",
      "1. Tight junctions help stop substances from leaking across a tissue.",
      "2. Adhering junctions perform cementing to keep neighbouring cells together.",
      "3. Gap junctions facilitate cells to communicate with each other by connecting the cytoplasm for rapid ion/small molecule transfer."
    ],
    "hinglishMentorNote": "Leakage rokna = Tight junction! Cementing karna = Adhering junction! Communication/ion exchange = Gap junction! Isliye Option (A) bilkul sahi answer hai.",
    "shortcutTrick": "Prevent leak = Tight junction."
  },
  {
    "id": "rp-neet08-q156",
    "track": "NEET",
    "subject": "Biology",
    "chapterId": "neet-set08-156",
    "chapterName": "Structural Organisation",
    "ncertRef": "NCERT 2026-27 (Structural Organisation)",
    "yearTag": "NEET 2022",
    "format": "MCQ",
    "difficulty": "Tough",
    "prompt": "The chitinous exoskeleton of the cockroach consists of hardened plates called sclerites. The dorsal and ventral sclerites are known respectively as:",
    "options": [
      "Tergites (dorsal) and Sternites (ventral)",
      "Sternites (dorsal) and Tergites (ventral)",
      "Pleurites (dorsal) and Tergites (ventral)",
      "Ocelli (dorsal) and Antennae (ventral)"
    ],
    "correctIndex": 0,
    "solutionSteps": [
      "In each body segment of cockroach, the exoskeleton is divided into four hardened plates (sclerites):",
      "1. Dorsal plate = Tergite (tergum).",
      "2. Ventral plate = Sternite (sternum).",
      "3. Two lateral plates = Pleurites (pleura).",
      "All sclerites are joined together by a thin, flexible articular membrane (arthrodial membrane)."
    ],
    "hinglishMentorNote": "Bade Bhai Mentor Tip: Cockroach me dorsal sclerite ko Tergite aur ventral sclerite ko Sternite kehte hain. Isliye Option (A) bilkul sahi answer hai.",
    "shortcutTrick": "Shortcut / Exam Trick: Dorsal = Tergite; Ventral = Sternite."
  },
  {
    "id": "rp-neet08-q157",
    "track": "NEET",
    "subject": "Biology",
    "chapterId": "neet-set08-157",
    "chapterName": "Breathing",
    "ncertRef": "NCERT 2026-27 (Breathing)",
    "yearTag": "NEET 2020",
    "format": "MCQ",
    "difficulty": "Easy",
    "prompt": "Tidal Volume (TV), the volume of air inspired or expired during a normal quiet breathing cycle in a healthy adult human, is approximately:",
    "options": [
      "500 mL (approx 6000 to 8000 mL per minute)",
      "1100 mL",
      "2500 mL",
      "150 mL"
    ],
    "correctIndex": 0,
    "solutionSteps": [
      "In quiet, resting respiration, the volume of air moved in or out of the lungs with each breath is the Tidal Volume (TV), measuring approximately 500 mL.",
      "With a normal respiratory rate of 12-16 breaths/min, total minute pulmonary ventilation is 500 mL * (12-16) = 6000 to 8000 mL/min."
    ],
    "hinglishMentorNote": "Bade Bhai Mentor Tip: Normal breathing me Tidal Volume 500 mL hota hai (6000-8000 mL per minute). Isliye Option (A) bilkul sahi answer hai.",
    "shortcutTrick": "Shortcut / Exam Trick: Tidal Volume = 500 mL."
  },
  {
    "id": "rp-neet08-q158",
    "track": "NEET",
    "subject": "Biology",
    "chapterId": "neet-set08-158",
    "chapterName": "Breathing",
    "ncertRef": "NCERT 2026-27 (Breathing)",
    "yearTag": "NEET 2021",
    "format": "MCQ",
    "difficulty": "Moderate",
    "prompt": "The oxygen-haemoglobin dissociation curve is a sigmoid curve. A shift of this curve to the RIGHT (Bohr effect, promoting oxygen unloading to tissues) is caused by:",
    "options": [
      "High pCO2, High H^+ concentration (low pH), High temperature, and High 2,3-DPG",
      "Low pCO2 and Low temperature",
      "High pH (alkaline) and Low pCO2",
      "High pO2 and Low H^+"
    ],
    "correctIndex": 0,
    "solutionSteps": [
      "A rightward shift of oxygen-Hb curve indicates decreased affinity of hemoglobin for O2, facilitating oxygen dissociation and delivery to active metabolizing tissues.",
      "Factors favoring right shift (Bohr effect): (1) High pCO2, (2) High acidity / low pH (high [H^+]), (3) Elevated temperature, (4) Increased 2,3-bisphosphoglycerate (2,3-BPG)."
    ],
    "hinglishMentorNote": "Bade Bhai Mentor Tip: Right shift ka matlab oxygen release hona: High pCO2, Low pH (high H+) aur High Temp isko promote karte hain. Isliye Option (A) bilkul sahi answer hai.",
    "shortcutTrick": "Shortcut / Exam Trick: Right shift = High pCO2, High H+, High Temp (Bohr effect)."
  },
  {
    "id": "rp-neet08-q159",
    "track": "NEET",
    "subject": "Biology",
    "chapterId": "neet-set08-159",
    "chapterName": "Circulation",
    "ncertRef": "NCERT 2026-27 (Circulation)",
    "yearTag": "NEET 2022",
    "format": "MCQ",
    "difficulty": "Tough",
    "prompt": "The ABO blood group system in humans is controlled by the I gene having three alleles (I^A, I^B, and i). A person with blood group AB displays:",
    "options": [
      "Codominance (both I^A and I^B express their respective antigens equally)",
      "Incomplete dominance",
      "Pleiotropy",
      "Recessive epistasis"
    ],
    "correctIndex": 0,
    "solutionSteps": [
      "Alleles I^A and I^B both produce slightly different surface sugar polymers (A and B antigens) on RBC membranes.",
      "Allele i produces no sugar antigen.",
      "When I^A and I^B are present together (genotype I^A I^B), both alleles express their respective antigens simultaneously and completely without blending, demonstrating Codominance."
    ],
    "hinglishMentorNote": "Bade Bhai Mentor Tip: Blood group AB Codominance ka best example hai jisme IA aur IB dono alleles express hote hain. Isliye Option (A) bilkul sahi answer hai.",
    "shortcutTrick": "Shortcut / Exam Trick: AB blood group = Codominance."
  },
  {
    "id": "rp-neet08-q160",
    "track": "NEET",
    "subject": "Biology",
    "chapterId": "neet-set08-160",
    "chapterName": "Circulation",
    "ncertRef": "NCERT 2026-27 (Circulation)",
    "yearTag": "NEET 2020",
    "format": "MCQ",
    "difficulty": "Easy",
    "prompt": "In the human cardiac cycle, the second heart sound \"Dup\" (or Dub) is produced by the simultaneous closure of the:",
    "options": [
      "Semilunar valves (aortic and pulmonary valves) at the onset of ventricular diastole",
      "Atrioventricular valves (tricuspid and bicuspid) during ventricular systole",
      "Mitral valve alone",
      "Eustachian valve"
    ],
    "correctIndex": 0,
    "solutionSteps": [
      "First heart sound (Lub): dull, low-pitched, long duration, produced by sudden closure of AV valves (tricuspid and bicuspid/mitral) at the beginning of ventricular systole.",
      "Second heart sound (Dup): sharp, high-pitched, short duration, produced by sudden closure of semilunar valves at the beginning of ventricular diastole, preventing backflow of blood into ventricles."
    ],
    "hinglishMentorNote": "Bade Bhai Mentor Tip: Second heart sound Dup Semilunar valves (aortic & pulmonary) ke close hone par aati hai (Lub AV valves ke band hone par). Isliye Option (A) bilkul sahi answer hai.",
    "shortcutTrick": "Shortcut / Exam Trick: First sound Lub = AV valves; Second sound Dup = Semilunar valves."
  },
  {
    "id": "rp-neet08-q161",
    "track": "NEET",
    "subject": "Biology",
    "chapterId": "neet-set08-161",
    "chapterName": "Excretory Products and their Elimination",
    "ncertRef": "NCERT 2026-27 (Excretory Products and their Elimination)",
    "yearTag": "NEET PYQ",
    "format": "MCQ",
    "difficulty": "Moderate",
    "prompt": "Renin is synthesized and secreted by the juxtaglomerular (JG) cells of the kidney in direct response to:",
    "options": [
      "A fall in glomerular filtration rate (GFR) or renal blood pressure",
      "An increase in blood volume and atrial pressure",
      "Excessive hydration and high blood pressure",
      "Constriction of the systemic arteriole walls"
    ],
    "correctIndex": 0,
    "solutionSteps": [
      "When there is a fall in glomerular blood flow / glomerular blood pressure / GFR, JG cells are stimulated to release the enzyme Renin.",
      "Renin converts angiotensinogen in plasma to angiotensin I, and further to angiotensin II (a potent vasoconstrictor that also stimulates aldosterone secretion).",
      "This RAAS pathway restores blood pressure and GFR back to normal."
    ],
    "hinglishMentorNote": "Jab bhi BP ya GFR girti hai, JG cells Renin release karte hain jo Angiotensinogen ko Angiotensin mein convert karke BP wapas badha deta hai! Isliye Option (A) bilkul sahi answer hai.",
    "shortcutTrick": "Fall in GFR / renal BP => JG cells release Renin."
  },
  {
    "id": "rp-neet08-q162",
    "track": "NEET",
    "subject": "Biology",
    "chapterId": "neet-set08-162",
    "chapterName": "Excretory Products and their Elimination",
    "ncertRef": "NCERT 2026-27 (Excretory Products and their Elimination)",
    "yearTag": "NEET PYQ",
    "format": "MCQ",
    "difficulty": "Tough",
    "prompt": "Which specific segment of the human nephron is completely impermeable to water but allows active reabsorption of electrolytes?",
    "options": [
      "Thick ascending limb of loop of Henle",
      "Thin descending limb of loop of Henle",
      "Proximal convoluted tubule (PCT)",
      "Distal convoluted tubule (DCT)"
    ],
    "correctIndex": 0,
    "solutionSteps": [
      "Loop of Henle consists of two distinct functional segments:",
      "1. Descending limb: Permeable to water, but almost impermeable to electrolytes.",
      "2. Ascending limb: Completely impermeable to water, but actively/passively reabsorbs electrolytes (NaCl).",
      "As filtrate ascends, it becomes progressively dilute (hypotonic)."
    ],
    "hinglishMentorNote": "NCERT ki direct line: Descending limb is permeable to water (impermeable to salts), Ascending limb is IMPERMEABLE to water (permeable/active to salts)! Isliye Option (A) bilkul sahi answer hai.",
    "shortcutTrick": "Descending = Water OUT; Ascending = Salt OUT (Water impermeable)."
  },
  {
    "id": "rp-neet08-q163",
    "track": "NEET",
    "subject": "Biology",
    "chapterId": "neet-set08-163",
    "chapterName": "Locomotion and Movement",
    "ncertRef": "NCERT 2026-27 (Locomotion and Movement)",
    "yearTag": "NEET PYQ",
    "format": "MCQ",
    "difficulty": "Easy",
    "prompt": "During the resting state of a human skeletal muscle fiber, the active binding sites for myosin on the actin filaments are masked by:",
    "options": [
      "Troponin subunit complex",
      "Myosin head",
      "Meromyosin",
      "Calcium ions"
    ],
    "correctIndex": 0,
    "solutionSteps": [
      "Each actin (thin) filament contains two 'F' actins, two tropomyosin filaments, and complex troponin distributed at regular intervals.",
      "In the resting state, a subunit of troponin masks the active binding sites for myosin on the actin filament.",
      "When Ca²⁺ binds to troponin C during stimulation, conformational change unmasks these active sites, allowing cross-bridge formation."
    ],
    "hinglishMentorNote": "Resting state mein Troponin ka subunit actin ke binding site ko mask karke rakhta hai. Jab Ca²⁺ aake judta hai, tab site khulti hai! Isliye Option (A) bilkul sahi answer hai.",
    "shortcutTrick": "Resting muscle mask = Troponin."
  },
  {
    "id": "rp-neet08-q164",
    "track": "NEET",
    "subject": "Biology",
    "chapterId": "neet-set08-164",
    "chapterName": "Locomotion",
    "ncertRef": "NCERT 2026-27 (Locomotion)",
    "yearTag": "NEET 2021",
    "format": "MCQ",
    "difficulty": "Moderate",
    "prompt": "Gout is a metabolic form of arthritis characterized by painful inflammation of joints caused by:",
    "options": [
      "Accumulation and deposition of monosodium urate (uric acid) crystals in synovial joint cavities",
      "Loss of synovial fluid only",
      "Bacterial infection of bone marrow",
      "Degeneration of cartilage due to age"
    ],
    "correctIndex": 0,
    "solutionSteps": [
      "Gout is caused by hyperuricemia (elevated serum uric acid due to defective purine metabolism or low renal excretion).",
      "Needle-like needle-shaped monosodium urate crystals precipitate in synovial joints, particularly the metatarsophalangeal joint of great toe.",
      "This triggers acute inflammatory response causing severe pain, redness, and swelling."
    ],
    "hinglishMentorNote": "Bade Bhai Mentor Tip: Gout joints me Uric acid crystals ke accumulate hone ki wajah se hota hai. Isliye Option (A) bilkul sahi answer hai.",
    "shortcutTrick": "Shortcut / Exam Trick: Gout = Uric acid crystals in joints."
  },
  {
    "id": "rp-neet08-q165",
    "track": "NEET",
    "subject": "Biology",
    "chapterId": "neet-set08-165",
    "chapterName": "Neural",
    "ncertRef": "NCERT 2026-27 (Neural)",
    "yearTag": "NEET 2022",
    "format": "MCQ",
    "difficulty": "Tough",
    "prompt": "During generation and transmission of an action potential (nerve impulse) in an axon, the rapid DEPOLARIZATION phase is caused by:",
    "options": [
      "Rapid influx of Na^+ ions into the axoplasm through opened voltage-gated sodium channels",
      "Efflux of K^+ ions out of axon",
      "Active pumping of 3 Na^+ outward",
      "Influx of negative chloride ions"
    ],
    "correctIndex": 0,
    "solutionSteps": [
      "When a stimulus reaches threshold (~ -55 mV), voltage-gated Na^+ channels open rapidly.",
      "Sodium ions rush into the negatively charged axoplasm driven by both chemical concentration gradient and electrical gradient.",
      "This reverses membrane polarity from -70 mV to +30 mV: the depolarization phase."
    ],
    "hinglishMentorNote": "Bade Bhai Mentor Tip: Depolarization Na+ channels khulne aur rapid Na+ influx ki wajah se hota hai (+30 mV). Isliye Option (A) bilkul sahi answer hai.",
    "shortcutTrick": "Shortcut / Exam Trick: Depolarization = Rapid Na+ influx."
  },
  {
    "id": "rp-neet08-q166",
    "track": "NEET",
    "subject": "Biology",
    "chapterId": "neet-set08-166",
    "chapterName": "Neural",
    "ncertRef": "NCERT 2026-27 (Neural)",
    "yearTag": "NEET 2020",
    "format": "MCQ",
    "difficulty": "Easy",
    "prompt": "The medulla oblongata of the human hindbrain contains crucial regulatory centers that control:",
    "options": [
      "Respiration (respiratory rhythm center), cardiovascular reflexes, and gastric secretions",
      "Visual and auditory reflexes only",
      "Body temperature regulation (thermostat)",
      "Memory and conscious intelligence"
    ],
    "correctIndex": 0,
    "solutionSteps": [
      "The medulla oblongata connects brain to spinal cord and coordinates autonomic vital functions:",
      "1. Respiratory rhythm center (sets fundamental pace of breathing).",
      "2. Cardiovascular center (regulates heart rate and vasomotor tone).",
      "3. Reflex centers for vomiting, coughing, sneezing, swallowing, and gastric secretion."
    ],
    "hinglishMentorNote": "Bade Bhai Mentor Tip: Medulla oblongata respiration, cardiovascular reflexes aur gastric secretions ko control karta hai. Isliye Option (A) bilkul sahi answer hai.",
    "shortcutTrick": "Shortcut / Exam Trick: Medulla oblongata = Respiration, Heart rate, Gastric secretions."
  },
  {
    "id": "rp-neet08-q167",
    "track": "NEET",
    "subject": "Biology",
    "chapterId": "neet-set08-167",
    "chapterName": "Endocrine",
    "ncertRef": "NCERT 2026-27 (Endocrine)",
    "yearTag": "NEET 2021",
    "format": "MCQ",
    "difficulty": "Moderate",
    "prompt": "Diabetes insipidus is a metabolic endocrine disorder characterized by excessive thirst (polydipsia) and excretion of vast volumes of dilute urine (polyuria). It is caused by:",
    "options": [
      "Hyposecretion or deficiency of Antidiuretic Hormone (ADH / Vasopressin)",
      "Insulin deficiency from pancreas",
      "Hypersecretion of glucagon",
      "Aldosterone excess"
    ],
    "correctIndex": 0,
    "solutionSteps": [
      "Diabetes insipidus results from damage to hypothalamus or posterior pituitary causing failure of ADH (vasopressin) secretion.",
      "Without ADH, collecting ducts and DCT become impermeable to water, failing to reabsorb water from filtrate.",
      "Patients excrete up to 15-20 liters of dilute urine daily without glucose, suffering intense thirst.",
      "(Diabetes mellitus is due to insulin deficiency with glucose in urine)."
    ],
    "hinglishMentorNote": "Bade Bhai Mentor Tip: Diabetes insipidus ADH (Vasopressin) ki kami se hota hai (dilute urine); Diabetes mellitus Insulin ki kami se hota hai. Isliye Option (A) bilkul sahi answer hai.",
    "shortcutTrick": "Shortcut / Exam Trick: Diabetes insipidus = ADH deficiency (No sugar in urine)."
  },
  {
    "id": "rp-neet08-q168",
    "track": "NEET",
    "subject": "Biology",
    "chapterId": "neet-set08-168",
    "chapterName": "Endocrine",
    "ncertRef": "NCERT 2026-27 (Endocrine)",
    "yearTag": "NEET 2022",
    "format": "MCQ",
    "difficulty": "Tough",
    "prompt": "The anterior pituitary peptide hormone that stimulates the growth of mammary glands and synthesis of milk in females is:",
    "options": [
      "Prolactin (PRL)",
      "Oxytocin (causes milk let-down ejection)",
      "Luteinizing Hormone (LH)",
      "Progesterone"
    ],
    "correctIndex": 0,
    "solutionSteps": [
      "Prolactin (PRL) is secreted by lactotroph cells of the anterior pituitary.",
      "During pregnancy, high prolactin levels stimulate development of secretory alveoli in mammary glands and promote milk synthesis (lactogenesis).",
      "(Oxytocin from posterior pituitary stimulates contraction of myoepithelial cells for milk ejection)."
    ],
    "hinglishMentorNote": "Bade Bhai Mentor Tip: Milk synthesis Prolactin (anterior pituitary) karwata hai, aur Milk ejection Oxytocin karwata hai. Isliye Option (A) bilkul sahi answer hai.",
    "shortcutTrick": "Shortcut / Exam Trick: Milk synthesis = Prolactin; Milk ejection = Oxytocin."
  },
  {
    "id": "rp-neet08-q169",
    "track": "NEET",
    "subject": "Biology",
    "chapterId": "neet-set08-169",
    "chapterName": "Endocrine",
    "ncertRef": "NCERT 2026-27 (Endocrine)",
    "yearTag": "NEET 2023",
    "format": "MCQ",
    "difficulty": "Easy",
    "prompt": "Following ovulation, the ruptured mature Graafian follicle transforms under LH influence into a temporary yellow endocrine gland called corpus luteum, which secretes large amounts of:",
    "options": [
      "Progesterone (essential for maintaining uterine endometrium for pregnancy)",
      "Estrogen only",
      "FSH and LH",
      "Human chorionic gonadotropin (hCG)"
    ],
    "correctIndex": 0,
    "solutionSteps": [
      "After ovulation, granulosa and theca cells of collapsed follicle luteinize into the Corpus Luteum.",
      "Corpus luteum secretes large quantities of progesterone and moderate estrogen.",
      "Progesterone transforms endometrium into a thick, highly vascularized, secretory layer essential for embryo implantation and pregnancy maintenance."
    ],
    "hinglishMentorNote": "Bade Bhai Mentor Tip: Corpus luteum Progesterone hormone secrete karta hai jo uterine endometrium ko pregnancy ke liye maintain karta hai. Isliye Option (A) bilkul sahi answer hai.",
    "shortcutTrick": "Shortcut / Exam Trick: Corpus luteum = Secretes Progesterone."
  },
  {
    "id": "rp-neet08-q170",
    "track": "NEET",
    "subject": "Biology",
    "chapterId": "neet-set08-170",
    "chapterName": "Reproduction",
    "ncertRef": "NCERT 2026-27 (Reproduction)",
    "yearTag": "NEET 2020",
    "format": "MCQ",
    "difficulty": "Moderate",
    "prompt": "The seminal plasma in human males is alkaline and rich in fructose, calcium, and specific enzymes. It is formed by secretions of which accessory sex glands?",
    "options": [
      "Seminal vesicles, Prostate gland, and Bulbourethral (Cowper) glands",
      "Testis and epididymis only",
      "Bulbourethral glands only",
      "Urinary bladder and ureters"
    ],
    "correctIndex": 0,
    "solutionSteps": [
      "Male accessory reproductive glands comprise: paired seminal vesicles (60-70% volume, rich in fructose and prostaglandins), single prostate gland (alkaline, calcium, citrate, enzymes), and paired bulbourethral glands (lubricating mucus).",
      "Combined secretions constitute seminal plasma which suspends and nourishes spermatozoa."
    ],
    "hinglishMentorNote": "Bade Bhai Mentor Tip: Seminal plasma Seminal vesicles, Prostate gland aur Bulbourethral glands ke secretions se banta hai (rich in Fructose & Calcium). Isliye Option (A) bilkul sahi answer hai.",
    "shortcutTrick": "Shortcut / Exam Trick: Seminal plasma = Seminal vesicles + Prostate + Bulbourethral glands."
  },
  {
    "id": "rp-neet08-q171",
    "track": "NEET",
    "subject": "Biology",
    "chapterId": "neet-set08-171",
    "chapterName": "Reproduction",
    "ncertRef": "NCERT 2026-27 (Reproduction)",
    "yearTag": "NEET 2021",
    "format": "MCQ",
    "difficulty": "Tough",
    "prompt": "During human spermatogenesis, how many functional haploid spermatozoa are produced from ONE diploid primary spermatocyte after completing meiotic divisions?",
    "options": [
      "4 functional spermatozoa",
      "1 spermatozoon",
      "2 spermatozoa",
      "8 spermatozoa"
    ],
    "correctIndex": 0,
    "solutionSteps": [
      "One diploid primary spermatocyte (2n) undergoes Meiosis I to produce 2 haploid secondary spermatocytes (n).",
      "Each secondary spermatocyte completes Meiosis II, producing 2 haploid spermatids (total 4 spermatids).",
      "All 4 spermatids undergo spermiogenesis to differentiate into 4 functional mature spermatozoa."
    ],
    "hinglishMentorNote": "Bade Bhai Mentor Tip: 1 primary spermatocyte se Meiosis complete hone ke baad 4 functional sperms bante hain (oogenesis me sirf 1 ovum banta hai). Isliye Option (A) bilkul sahi answer hai.",
    "shortcutTrick": "Shortcut / Exam Trick: 1 primary spermatocyte = 4 spermatozoa."
  },
  {
    "id": "rp-neet08-q172",
    "track": "NEET",
    "subject": "Biology",
    "chapterId": "neet-set08-172",
    "chapterName": "Reproduction",
    "ncertRef": "NCERT 2026-27 (Reproduction)",
    "yearTag": "NEET 2022",
    "format": "MCQ",
    "difficulty": "Easy",
    "prompt": "During human oogenesis, the unequal meiotic divisions of one diploid primary oocyte produce:",
    "options": [
      "One functional haploid ovum (ootid) and 2 or 3 tiny non-functional polar bodies",
      "Four equal functional ova",
      "Two functional ova",
      "Zero polar bodies"
    ],
    "correctIndex": 0,
    "solutionSteps": [
      "Primary oocyte (2n) undergoes unequal Meiosis I cytokinesis, producing one large haploid secondary oocyte (retaining almost all nutrient-rich cytoplasm) and one tiny first polar body.",
      "Upon sperm entry, secondary oocyte completes unequal Meiosis II, producing one large mature haploid ovum (ootid) and a second polar body.",
      "Hence 1 primary oocyte yields only 1 functional ovum."
    ],
    "hinglishMentorNote": "Bade Bhai Mentor Tip: Oogenesis me unequal division se sirf 1 functional ovum aur polar bodies bante hain taaki cytoplasm bacha rahe. Isliye Option (A) bilkul sahi answer hai.",
    "shortcutTrick": "Shortcut / Exam Trick: 1 primary oocyte = 1 functional ovum + polar bodies."
  },
  {
    "id": "rp-neet08-q173",
    "track": "NEET",
    "subject": "Biology",
    "chapterId": "neet-set08-173",
    "chapterName": "Reproduction",
    "ncertRef": "NCERT 2026-27 (Reproduction)",
    "yearTag": "NEET 2020",
    "format": "MCQ",
    "difficulty": "Moderate",
    "prompt": "During embryonic development, the solid ball of 8 to 16 blastomeres produced by early cleavage divisions of the human zygote resembles a little mulberry and is called a:",
    "options": [
      "Morula",
      "Blastocyst",
      "Gastrula",
      "Neurula"
    ],
    "correctIndex": 0,
    "solutionSteps": [
      "Cleavage is rapid mitotic division of zygote without intervening cell growth.",
      "2-celled -> 4-celled -> 8-celled -> 16-celled solid ball of cells.",
      "The 8 to 16 blastomere solid embryo stage is called the Morula (Latin for mulberry).",
      "It continues dividing and transforming into blastocyst as it travels down fallopian tube toward uterus."
    ],
    "hinglishMentorNote": "Bade Bhai Mentor Tip: 8-16 blastomeres wali solid ball of cells ko Morula kehte hain (mulberry jaisi dikhti hai). Isliye Option (A) bilkul sahi answer hai.",
    "shortcutTrick": "Shortcut / Exam Trick: 8 to 16 blastomeres = Morula."
  },
  {
    "id": "rp-neet08-q174",
    "track": "NEET",
    "subject": "Biology",
    "chapterId": "neet-set08-174",
    "chapterName": "Reproductive Health",
    "ncertRef": "NCERT 2026-27 (Reproductive Health)",
    "yearTag": "NEET 2021",
    "format": "MCQ",
    "difficulty": "Tough",
    "prompt": "Surgical sterilization methods (Vasectomy in males and Tubectomy in females) are terminal contraceptive methods that provide:",
    "options": [
      "Highest contraceptive efficacy (>99%) but very poor reversibility",
      "Low efficacy and high reversibility",
      "Temporary contraception for 1 year",
      "Hormonal suppression of gametogenesis"
    ],
    "correctIndex": 0,
    "solutionSteps": [
      "In vasectomy, a small segment of vas deferens is removed or tied up through a small scrotal incision.",
      "In tubectomy, a small part of fallopian tubes is cut or tied through abdomen or vagina.",
      "These procedures block gamete transport completely, providing virtually 100% contraceptive protection.",
      "However, surgical reversal is technically complex and has very low success rates (poor reversibility)."
    ],
    "hinglishMentorNote": "Bade Bhai Mentor Tip: Vasectomy aur Tubectomy terminal surgical sterilization methods hain: highest efficacy lekin poor reversibility. Isliye Option (A) bilkul sahi answer hai.",
    "shortcutTrick": "Shortcut / Exam Trick: Sterilization (Vasectomy/Tubectomy) = High efficacy, Poor reversibility."
  },
  {
    "id": "rp-neet08-q175",
    "track": "NEET",
    "subject": "Biology",
    "chapterId": "neet-set08-175",
    "chapterName": "Reproductive Health",
    "ncertRef": "NCERT 2026-27 (Reproductive Health)",
    "yearTag": "NEET 2022",
    "format": "MCQ",
    "difficulty": "Easy",
    "prompt": "Amniocentesis is a prenatal diagnostic procedure where amniotic fluid is withdrawn to detect chromosomal abnormalities (e.g. Down syndrome). Its statutory ban in India was enacted to prevent:",
    "options": [
      "Female foeticide following prenatal sex determination",
      "Spontaneous miscarriage",
      "Maternal viral infections",
      "Twin pregnancies"
    ],
    "correctIndex": 0,
    "solutionSteps": [
      "Amniocentesis analyzes fetal cells shed into amniotic fluid for karyotyping and chromosomal abnormalities (Down syndrome, Turner syndrome, metabolic disorders).",
      "However, it was widely misused to determine fetal sex, leading to selective female foeticide.",
      "To protect the declining sex ratio, Pre-Conception and Pre-Natal Diagnostic Techniques (PCPNDT) Act strictly bans prenatal sex determination."
    ],
    "hinglishMentorNote": "Bade Bhai Mentor Tip: Amniocentesis chromosomal abnormalities detect karne ke liye hai, lekin female foeticide rokne ke liye sex determination par legal ban hai. Isliye Option (A) bilkul sahi answer hai.",
    "shortcutTrick": "Shortcut / Exam Trick: Amniocentesis ban = Prevent female foeticide."
  },
  {
    "id": "rp-neet08-q176",
    "track": "NEET",
    "subject": "Biology",
    "chapterId": "neet-set08-176",
    "chapterName": "Evolution",
    "ncertRef": "NCERT 2026-27 (Evolution)",
    "yearTag": "NEET 2020",
    "format": "MCQ",
    "difficulty": "Moderate",
    "prompt": "The eye of an octopus (mollusc) and the eye of a mammal (chordate) differ in anatomical structure and retinal origin, but perform the exact same function (vision). These organs are:",
    "options": [
      "Analogous organs showing convergent evolution",
      "Homologous organs showing divergent evolution",
      "Vestigial organs",
      "Homoplastic atavisms"
    ],
    "correctIndex": 0,
    "solutionSteps": [
      "Analogous organs are anatomically different in structure and embryonic origin, but have evolved to perform similar functions due to adaptation to similar ecological needs.",
      "This independent evolution of similar functional adaptations in unrelated evolutionary lineages represents Convergent Evolution.",
      "Examples: Octopus eye vs Mammal eye; Wings of butterfly vs Wings of bird; Flippers of penguin vs Flippers of dolphin."
    ],
    "hinglishMentorNote": "Bade Bhai Mentor Tip: Different anatomical origin lekin same function Analogous organs aur Convergent evolution show karte hain. Isliye Option (A) bilkul sahi answer hai.",
    "shortcutTrick": "Shortcut / Exam Trick: Analogous organs = Convergent evolution (Octopus eye vs Mammal eye)."
  },
  {
    "id": "rp-neet08-q177",
    "track": "NEET",
    "subject": "Biology",
    "chapterId": "neet-set08-177",
    "chapterName": "Evolution",
    "ncertRef": "NCERT 2026-27 (Evolution)",
    "yearTag": "NEET 2021",
    "format": "MCQ",
    "difficulty": "Tough",
    "prompt": "When natural selection favors individuals at ONE extreme of a phenotypic distribution, shifting the mean phenotype in a particular direction over generations, the mode of selection is termed:",
    "options": [
      "Directional selection (e.g. Industrial melanism or antibiotic resistance)",
      "Stabilizing selection (favors mean phenotype, e.g. human birth weight)",
      "Disruptive selection (favors both extremes)",
      "Neutral selection"
    ],
    "correctIndex": 0,
    "solutionSteps": [
      "Stabilizing selection: favors average intermediate phenotype, narrowing distribution peak.",
      "Directional selection: favors one extreme phenotype over others, shifting the peak in one direction (e.g. peppered moths becoming dark, DDT-resistant mosquitoes).",
      "Disruptive selection: favors both extreme phenotypes over intermediate, creating two distinct peaks."
    ],
    "hinglishMentorNote": "Bade Bhai Mentor Tip: Jab selection ek extreme trait ko favor kare aur peak shift ho jaye, use Directional selection kehte hain. Isliye Option (A) bilkul sahi answer hai.",
    "shortcutTrick": "Shortcut / Exam Trick: Shifts peak in one direction = Directional selection."
  },
  {
    "id": "rp-neet08-q178",
    "track": "NEET",
    "subject": "Biology",
    "chapterId": "neet-set08-178",
    "chapterName": "Evolution",
    "ncertRef": "NCERT 2026-27 (Evolution)",
    "yearTag": "NEET 2022",
    "format": "MCQ",
    "difficulty": "Easy",
    "prompt": "The evolutionary process in which an ancestral species radiates out from a common point into different ecological niches, evolving varied morphological adaptations (e.g. Darwin finches in Galapagos, Australian marsupials) is called:",
    "options": [
      "Adaptive radiation",
      "Convergent evolution",
      "Parallel evolution",
      "Saltation"
    ],
    "correctIndex": 0,
    "solutionSteps": [
      "Adaptive radiation is the rapid diversification of an ancestral lineage into multiple new forms occupying different ecological niches with varied feeding habits.",
      "Darwin finches on the isolated Galapagos Islands radiated from an original seed-eating ancestral stock into insect-eating, cactus-feeding, and vegetarian beaked forms."
    ],
    "hinglishMentorNote": "Bade Bhai Mentor Tip: Ek common point se alag-alag ecological niches me adapt hokar naye forms banna Adaptive Radiation kehlata hai. Isliye Option (A) bilkul sahi answer hai.",
    "shortcutTrick": "Shortcut / Exam Trick: Darwin finches & Australian marsupials = Adaptive radiation."
  },
  {
    "id": "rp-neet08-q179",
    "track": "NEET",
    "subject": "Biology",
    "chapterId": "neet-set08-179",
    "chapterName": "Health & Disease",
    "ncertRef": "NCERT 2026-27 (Health & Disease)",
    "yearTag": "NEET 2020",
    "format": "MCQ",
    "difficulty": "Moderate",
    "prompt": "Typhoid fever in humans, caused by the pathogenic bacterium Salmonella typhi entering via contaminated food and water, is clinically confirmed by which diagnostic test?",
    "options": [
      "Widal test",
      "ELISA",
      "Mantoux test",
      "Schick test"
    ],
    "correctIndex": 0,
    "solutionSteps": [
      "Salmonella typhi infects small intestine and enters bloodstream, causing sustained high fever (39-40 deg C), intestinal perforation, stomach pain, constipation, and headache.",
      "The Widal test is an agglutination test that detects serum antibodies against O (somatic) and H (flagellar) antigens of Salmonella typhi, confirming typhoid fever."
    ],
    "hinglishMentorNote": "Bade Bhai Mentor Tip: Typhoid fever ko confirm karne ke liye Widal test kiya jata hai (Salmonella typhi). Isliye Option (A) bilkul sahi answer hai.",
    "shortcutTrick": "Shortcut / Exam Trick: Typhoid confirmation = Widal test."
  },
  {
    "id": "rp-neet08-q180",
    "track": "NEET",
    "subject": "Biology",
    "chapterId": "neet-set08-180",
    "chapterName": "Health & Disease",
    "ncertRef": "NCERT 2026-27 (Health & Disease)",
    "yearTag": "NEET 2021",
    "format": "MCQ",
    "difficulty": "Tough",
    "prompt": "Malignant cancerous tumors are far more dangerous and fatal than benign tumors primarily because malignant tumor cells display the property of:",
    "options": [
      "Metastasis (sloughed cells travel via blood/lymph to distant organs and seed new secondary tumors)",
      "Contact inhibition",
      "Remaining localized at primary site",
      "Slow encapsulated growth"
    ],
    "correctIndex": 0,
    "solutionSteps": [
      "Benign tumors remain confined to their original site, encapsulated by connective tissue, and do not invade normal tissues.",
      "Malignant tumors consist of neoplastic cells that divide uncontrollably, invade adjacent tissues, and shed cells into circulation (Metastasis).",
      "Metastasis is the most dreaded characteristic property of malignant cancer cells."
    ],
    "hinglishMentorNote": "Bade Bhai Mentor Tip: Malignant tumors ki sabse dangerous property Metastasis hoti hai jisme cancer cells doosre organs me spread ho jaate hain. Isliye Option (A) bilkul sahi answer hai.",
    "shortcutTrick": "Shortcut / Exam Trick: Most dreaded cancer property = Metastasis."
  },
  {
    "id": "rp-neet08-q181",
    "track": "NEET",
    "subject": "Biology",
    "chapterId": "neet-set08-181",
    "chapterName": "Human Reproduction",
    "ncertRef": "NCERT 2026-27 (Human Reproduction)",
    "yearTag": "NEET PYQ",
    "format": "MCQ",
    "difficulty": "Easy",
    "prompt": "The interstitial cells (Leydig cells) located in the connective tissue spaces between seminiferous tubules are stimulated by Luteinizing Hormone (LH) to synthesize and secrete:",
    "options": [
      "Androgens (principally testosterone)",
      "Estrogen",
      "Progesterone",
      "Follicle-stimulating hormone"
    ],
    "correctIndex": 0,
    "solutionSteps": [
      "In human males, Luteinizing Hormone (LH) acts on Leydig cells (interstitial cells) and stimulates them to synthesize and secrete testicular hormones called androgens (testosterone).",
      "FSH acts on Sertoli cells and stimulates secretion of factors that help in spermiogenesis."
    ],
    "hinglishMentorNote": "LH acts on Leydig cells (L se L yaad rakho!) to secrete Androgens (Testosterone). FSH acts on Sertoli cells for spermiogenesis! Isliye Option (A) bilkul sahi answer hai.",
    "shortcutTrick": "LH => Leydig cells => Androgens/Testosterone."
  },
  {
    "id": "rp-neet08-q182",
    "track": "NEET",
    "subject": "Biology",
    "chapterId": "neet-set08-182",
    "chapterName": "Health & Disease",
    "ncertRef": "NCERT 2026-27 (Health & Disease)",
    "yearTag": "NEET 2020",
    "format": "MCQ",
    "difficulty": "Moderate",
    "prompt": "Cannabinoids (obtained from the inflorescences of the hemp plant Cannabis sativa, e.g. marijuana, hashish, charas, and ganja) interact with cannabinoid receptors present primarily in the:",
    "options": [
      "Brain (affecting the cardiovascular system of the body)",
      "Gastrointestinal tract",
      "Lungs only",
      "Liver"
    ],
    "correctIndex": 0,
    "solutionSteps": [
      "Cannabinoids are natural hallucinogenic chemicals obtained from flower tops, leaves, and resins of Cannabis sativa.",
      "They bind to CB1 and CB2 cannabinoid receptors located principally in the central nervous system (brain).",
      "In addition to altering sensory perception and mood, cannabinoids produce prominent effects on the human cardiovascular system (tachycardia and blood pressure fluctuations)."
    ],
    "hinglishMentorNote": "Bade Bhai Mentor Tip: Cannabinoids brain ke receptors par act karte hain aur cardiovascular system ko prominently affect karte hain. Isliye Option (A) bilkul sahi answer hai.",
    "shortcutTrick": "Shortcut / Exam Trick: Cannabinoids = Receptors in Brain, affect Cardiovascular system."
  },
  {
    "id": "rp-neet08-q183",
    "track": "NEET",
    "subject": "Biology",
    "chapterId": "neet-set08-183",
    "chapterName": "Biotechnology",
    "ncertRef": "NCERT 2026-27 (Biotechnology)",
    "yearTag": "NEET 2021",
    "format": "MCQ",
    "difficulty": "Tough",
    "prompt": "In clinical gene therapy for Adenosine Deaminase (ADA) deficiency, functional ADA cDNA is transferred into cultured patient lymphocytes using which viral vector?",
    "options": [
      "Disarmed retroviral vector",
      "Bacteriophage lambda",
      "Tobacco mosaic virus",
      "Poxvirus"
    ],
    "correctIndex": 0,
    "solutionSteps": [
      "T-lymphocytes extracted from the SCID patient blood are grown in culture.",
      "A functional human ADA cDNA is cloned into a replication-defective disarmed retrovirus, which infects cultured lymphocytes and integrates the normal gene into host chromosomes.",
      "These genetically corrected lymphocytes are re-infused into patient periodically."
    ],
    "hinglishMentorNote": "Bade Bhai Mentor Tip: ADA gene therapy me functional gene ko lymphocytes me introduce karne ke liye Disarmed Retrovirus use kiya jata hai. Isliye Option (A) bilkul sahi answer hai.",
    "shortcutTrick": "Shortcut / Exam Trick: ADA gene vector = Disarmed retrovirus."
  },
  {
    "id": "rp-neet08-q184",
    "track": "NEET",
    "subject": "Biology",
    "chapterId": "neet-set08-184",
    "chapterName": "Biotechnology",
    "ncertRef": "NCERT 2026-27 (Biotechnology)",
    "yearTag": "NEET 2022",
    "format": "MCQ",
    "difficulty": "Easy",
    "prompt": "Transgenic animals are engineered to produce human therapeutic proteins. The human protein alpha-1-antitrypsin produced in the milk of transgenic sheep is used to treat:",
    "options": [
      "Emphysema (chronic obstructive pulmonary disease)",
      "Cystic fibrosis",
      "Phenylketonuria",
      "Diabetes mellitus"
    ],
    "correctIndex": 0,
    "solutionSteps": [
      "Transgenic sheep (such as \"Tracy\") were engineered with human gene for alpha-1-antitrypsin under control of milk-specific promoter.",
      "Alpha-1-antitrypsin is a serine protease inhibitor that prevents neutrophil elastase from destroying alveolar elastic tissue in lungs, providing an effective treatment for pulmonary emphysema."
    ],
    "hinglishMentorNote": "Bade Bhai Mentor Tip: Transgenic sheep se produce hone wala Alpha-1-antitrypsin protein Emphysema ke treatment me use hota hai. Isliye Option (A) bilkul sahi answer hai.",
    "shortcutTrick": "Shortcut / Exam Trick: Alpha-1-antitrypsin = Treatment of Emphysema."
  },
  {
    "id": "rp-neet08-q185",
    "track": "NEET",
    "subject": "Biology",
    "chapterId": "neet-set08-185",
    "chapterName": "Evolution",
    "ncertRef": "NCERT 2026-27 (Evolution)",
    "yearTag": "NEET 2023",
    "format": "MCQ",
    "difficulty": "Moderate",
    "prompt": "According to the chemical evolution theory of origin of life proposed by Oparin and Haldane, the first non-cellular forms of life originated about 3 billion years ago as giant self-replicating molecular aggregates called:",
    "options": [
      "Coacervates and Proteinoid Microspheres (encapsulating RNA, proteins, and polysaccharides)",
      "Complete prokaryotic bacteria",
      "Multicellular algae",
      "Primitive viruses"
    ],
    "correctIndex": 0,
    "solutionSteps": [
      "Oparin and Haldane proposed that life originated abiotically through progressive chemical evolution from inorganic molecules to organic monomers, polymers, and supramolecular assemblies.",
      "Around 3.0 billion years ago, colloidal prebiotic droplets termed coacervates (Oparin) or proteinoid microspheres (Sydney Fox) emerged in primitive hot oceans, exhibiting selective permeability, metabolism, and primitive replication."
    ],
    "hinglishMentorNote": "Bade Bhai Mentor Tip: Chemical evolution me first non-cellular life forms Coacervates aur Microspheres ke roop me 3 billion saal pehle bani thin. Isliye Option (A) bilkul sahi answer hai.",
    "shortcutTrick": "Shortcut / Exam Trick: First non-cellular life = Coacervates & Microspheres (3 bya)."
  },
  {
    "id": "rp-neet08-q186",
    "track": "NEET",
    "subject": "Biology",
    "chapterId": "neet-set08-186",
    "chapterName": "Animal Kingdom",
    "ncertRef": "NCERT 2026-27 (Animal Kingdom)",
    "yearTag": "NEET 2021",
    "format": "MCQ",
    "difficulty": "Tough",
    "prompt": "Bony fishes (Class Osteichthyes, such as Labeo / Rohu and Catla) differ from cartilaginous fishes because bony fishes possess:",
    "options": [
      "Gills covered by a protective operculum on each side and an air bladder for buoyancy",
      "Placoid scales and terminal mouth",
      "Heterocercal caudal fin and no swim bladder",
      "Cartilaginous endoskeleton with claspers"
    ],
    "correctIndex": 0,
    "solutionSteps": [
      "Class Osteichthyes (bony fishes) possess 4 pairs of gills covered on each side by a bony operculum.",
      "They have a gas-filled air bladder (swim bladder) providing hydrostatic neutral buoyancy, allowing them to remain suspended at depth without continuous swimming.",
      "Their skin is covered with cycloid/ctenoid scales, mouth is mostly terminal."
    ],
    "hinglishMentorNote": "Bade Bhai Mentor Tip: Bony fishes (Osteichthyes) me operculum aur swim bladder dono hote hain (Chondrichthyes me dono absent hote hain). Isliye Option (A) bilkul sahi answer hai.",
    "shortcutTrick": "Shortcut / Exam Trick: Bony fishes = Operculum + Swim bladder."
  },
  {
    "id": "rp-neet08-q187",
    "track": "NEET",
    "subject": "Biology",
    "chapterId": "neet-set08-187",
    "chapterName": "Animal Kingdom",
    "ncertRef": "NCERT 2026-27 (Animal Kingdom)",
    "yearTag": "NEET 2022",
    "format": "MCQ",
    "difficulty": "Easy",
    "prompt": "Almost all living mammals are viviparous giving birth to live young. Which of the following is an extraordinary OVIPAROUS (egg-laying) mammal?",
    "options": [
      "Platypus (Ornithorhynchus)",
      "Kangaroo (Macropus)",
      "Blue whale (Balaenoptera)",
      "Bat (Pteropus)"
    ],
    "correctIndex": 0,
    "solutionSteps": [
      "Prototherians (monotremes) are primitive egg-laying mammals.",
      "The duck-billed platypus (Ornithorhynchus anatinus) and spiny anteater (Echidna / Tachyglossus) lay hard-shelled eggs, yet possess hair and mammary glands that secrete milk to nourish hatched young."
    ],
    "hinglishMentorNote": "Bade Bhai Mentor Tip: Duck-billed platypus (Ornithorhynchus) oviparous (egg-laying) mammal ka classic example hai. Isliye Option (A) bilkul sahi answer hai.",
    "shortcutTrick": "Shortcut / Exam Trick: Egg-laying mammal = Platypus (Ornithorhynchus)."
  },
  {
    "id": "rp-neet08-q188",
    "track": "NEET",
    "subject": "Biology",
    "chapterId": "neet-set08-188",
    "chapterName": "Structural Organisation",
    "ncertRef": "NCERT 2026-27 (Structural Organisation)",
    "yearTag": "NEET 2020",
    "format": "MCQ",
    "difficulty": "Moderate",
    "prompt": "In human cardiac muscle tissue, intercalated discs contain communication junctions that allow rapid synchronous contraction of the heart as a functional syncytium. These communication junctions are:",
    "options": [
      "Gap junctions",
      "Tight junctions",
      "Desmosomes only",
      "Hemidesmosomes"
    ],
    "correctIndex": 0,
    "solutionSteps": [
      "Cardiac muscle cells branch and join end-to-end at transverse zig-zag junctions called intercalated discs.",
      "Intercalated discs contain both mechanical adhering fascia adherens and numerous Gap Junctions (connexons).",
      "Gap junctions allow direct diffusion of action potential depolarizing currents between adjacent cardiomyocytes, enabling synchronous contraction as a single unit."
    ],
    "hinglishMentorNote": "Bade Bhai Mentor Tip: Cardiac muscle ke intercalated discs me Gap junctions hote hain jo rapid synchronous contraction karwate hain. Isliye Option (A) bilkul sahi answer hai.",
    "shortcutTrick": "Shortcut / Exam Trick: Intercalated discs = Gap junctions (synchronous contraction)."
  },
  {
    "id": "rp-neet08-q189",
    "track": "NEET",
    "subject": "Biology",
    "chapterId": "neet-set08-189",
    "chapterName": "Breathing",
    "ncertRef": "NCERT 2026-27 (Breathing)",
    "yearTag": "NEET 2021",
    "format": "MCQ",
    "difficulty": "Tough",
    "prompt": "The Functional Residual Capacity (FRC), defined as the volume of air that remains in the lungs after a normal quiet expiration, is mathematically equal to:",
    "options": [
      "ERV + RV (Expiratory Reserve Volume + Residual Volume)",
      "TV + ERV",
      "IRV + TV + ERV",
      "TLC - ERV"
    ],
    "correctIndex": 0,
    "solutionSteps": [
      "Following normal tidal expiration, the lungs still contain the expiratory reserve volume (ERV, ~1100 mL) and the non-collapsible residual volume (RV, ~1200 mL).",
      "FRC = ERV + RV ~= 1100 mL + 1200 mL = 2300 mL.",
      "This buffer volume prevents pulmonary alveolar collapse and ensures continuous gas exchange between breaths."
    ],
    "hinglishMentorNote": "Bade Bhai Mentor Tip: Normal expiration ke baad lungs me bachi hawa Functional Residual Capacity hoti hai: FRC = ERV + RV (approx 2300 mL). Isliye Option (A) bilkul sahi answer hai.",
    "shortcutTrick": "Shortcut / Exam Trick: FRC = ERV + RV."
  },
  {
    "id": "rp-neet08-q190",
    "track": "NEET",
    "subject": "Biology",
    "chapterId": "neet-set08-190",
    "chapterName": "Circulation",
    "ncertRef": "NCERT 2026-27 (Circulation)",
    "yearTag": "NEET 2022",
    "format": "MCQ",
    "difficulty": "Easy",
    "prompt": "A unique vascular connection in humans where a capillary blood vessel bed from digestive tract organs (stomach and intestine) collects into a portal vein that breaks into a secondary capillary bed in the liver before entering the general circulation is the:",
    "options": [
      "Hepatic portal system",
      "Renal portal system",
      "Hypophyseal portal system",
      "Coronary circulation"
    ],
    "correctIndex": 0,
    "solutionSteps": [
      "The Hepatic Portal Vein carries deoxygenated blood carrying absorbed nutrients from stomach, small intestine, large intestine, and spleen directly to liver sinusoids.",
      "This allows liver hepatocytes to process, store, and detoxify absorbed nutrients (e.g. glucose to glycogen) before blood is returned to heart via inferior vena cava."
    ],
    "hinglishMentorNote": "Bade Bhai Mentor Tip: Intestine se blood direct liver me le jaane wala vascular system Hepatic Portal System kehlata hai. Isliye Option (A) bilkul sahi answer hai.",
    "shortcutTrick": "Shortcut / Exam Trick: Gut to Liver circulation = Hepatic portal system."
  },
  {
    "id": "rp-neet08-q191",
    "track": "NEET",
    "subject": "Biology",
    "chapterId": "neet-set08-191",
    "chapterName": "Excretion",
    "ncertRef": "NCERT 2026-27 (Excretion)",
    "yearTag": "NEET 2020",
    "format": "MCQ",
    "difficulty": "Moderate",
    "prompt": "Animals that excrete nitrogenous wastes primarily in the form of insoluble, non-toxic uric acid pellets or paste with minimal loss of body water are uricotelic. Examples include:",
    "options": [
      "Birds, Reptiles, Land snails, and Insects",
      "Mammals and adult amphibians (Ureotelic)",
      "Bony fishes and aquatic amphibians (Ammonotelic)",
      "Cartilaginous fishes only"
    ],
    "correctIndex": 0,
    "solutionSteps": [
      "Uric acid is the least toxic nitrogenous waste and requires the least amount of water for excretion (~1 mL water per gram of uric acid).",
      "It precipitates as a semi-solid white paste or pellet.",
      "It is an essential terrestrial water-conserving adaptation found in reptiles, birds, land snails, and terrestrial insects."
    ],
    "hinglishMentorNote": "Bade Bhai Mentor Tip: Water conserve karne ke liye Birds, Reptiles aur Insects Uric acid paste ke roop me excrete karte hain (Uricotelic). Isliye Option (A) bilkul sahi answer hai.",
    "shortcutTrick": "Shortcut / Exam Trick: Uricotelic = Birds, Reptiles, Insects, Land snails."
  },
  {
    "id": "rp-neet08-q192",
    "track": "NEET",
    "subject": "Biology",
    "chapterId": "neet-set08-192",
    "chapterName": "Locomotion",
    "ncertRef": "NCERT 2026-27 (Locomotion)",
    "yearTag": "NEET 2021",
    "format": "MCQ",
    "difficulty": "Tough",
    "prompt": "In the human thoracic cage consisting of 12 pairs of ribs, the true ribs, vertebrochondral (false) ribs, and floating ribs are respectively pairs:",
    "options": [
      "1 to 7 (true), 8 to 10 (false), and 11 and 12 (floating)",
      "1 to 5 (true), 6 to 10 (false), 11 and 12 (floating)",
      "1 to 8 (true), 9 and 10 (false), 11 and 12 (floating)",
      "All 12 pairs are true ribs"
    ],
    "correctIndex": 0,
    "solutionSteps": [
      "Rib pairs 1 to 7 are True ribs (vertebrosternal): attached dorsally to thoracic vertebrae and ventrally directly to sternum via hyaline costal cartilage.",
      "Rib pairs 8, 9, and 10 are False ribs (vertebrochondral): do not articulate with sternum directly, but join the costal cartilage of 7th rib.",
      "Rib pairs 11 and 12 are Floating ribs (vertebral): not attached ventrally to anything, protecting kidneys."
    ],
    "hinglishMentorNote": "Bade Bhai Mentor Tip: Human ribs: 1-7 True ribs, 8-10 False ribs, 11-12 Floating ribs. Isliye Option (A) bilkul sahi answer hai.",
    "shortcutTrick": "Shortcut / Exam Trick: Ribs: 1-7 = True, 8-10 = False, 11-12 = Floating."
  },
  {
    "id": "rp-neet08-q193",
    "track": "NEET",
    "subject": "Biology",
    "chapterId": "neet-set08-193",
    "chapterName": "Neural",
    "ncertRef": "NCERT 2026-27 (Neural)",
    "yearTag": "NEET 2022",
    "format": "MCQ",
    "difficulty": "Easy",
    "prompt": "In human eye corneal grafting (transplant surgery), corneal grafts are almost never rejected by the recipient immune system because the cornea:",
    "options": [
      "Is completely avascular (lacks blood vessels and lymphatic drainage)",
      "Has no living cells",
      "Is protected by skull bone",
      "Has high histamine levels"
    ],
    "correctIndex": 0,
    "solutionSteps": [
      "The cornea is transparent, covers the anterior eye chamber, and is completely devoid of blood vessels and lymphatic vessels (avascular).",
      "Because lymphocytes and circulating antibodies cannot readily access the cornea, it possesses \"immune privilege\".",
      "Consequently, corneal allografts enjoy extraordinarily high clinical success rates without tissue matching."
    ],
    "hinglishMentorNote": "Bade Bhai Mentor Tip: Cornea me blood vessels absent hoti hain (avascular), isliye graft rejection nahi hota (immune privilege). Isliye Option (A) bilkul sahi answer hai.",
    "shortcutTrick": "Shortcut / Exam Trick: Cornea transplant success = Avascular tissue (No graft rejection)."
  },
  {
    "id": "rp-neet08-q194",
    "track": "NEET",
    "subject": "Biology",
    "chapterId": "neet-set08-194",
    "chapterName": "Endocrine",
    "ncertRef": "NCERT 2026-27 (Endocrine)",
    "yearTag": "NEET 2023",
    "format": "MCQ",
    "difficulty": "Moderate",
    "prompt": "During human childbirth (parturition), vigorous contractions of the uterine myometrium are induced by a neuroendocrine reflex (foetal ejection reflex) that stimulates the release of:",
    "options": [
      "Oxytocin from the maternal posterior pituitary",
      "Progesterone from placenta",
      "Prolactin from anterior pituitary",
      "Human chorionic somatomammotropin"
    ],
    "correctIndex": 0,
    "solutionSteps": [
      "Fully developed fetus and placenta trigger mild uterine contractions (foetal ejection reflex).",
      "This sensory signal stimulates maternal posterior pituitary to secrete the peptide hormone Oxytocin.",
      "Oxytocin acts on oxytocin receptors on uterine myometrial smooth muscle, causing powerful rhythmic contractions.",
      "Contractions push baby further into cervix, stimulating more oxytocin release in a self-amplifying positive feedback loop until delivery."
    ],
    "hinglishMentorNote": "Bade Bhai Mentor Tip: Parturition (childbirth) ke dauraan uterine contractions maternal posterior pituitary se release hone wale Oxytocin se hote hain. Isliye Option (A) bilkul sahi answer hai.",
    "shortcutTrick": "Shortcut / Exam Trick: Childbirth uterine contractions = Oxytocin."
  },
  {
    "id": "rp-neet08-q195",
    "track": "NEET",
    "subject": "Biology",
    "chapterId": "neet-set08-195",
    "chapterName": "Reproduction",
    "ncertRef": "NCERT 2026-27 (Reproduction)",
    "yearTag": "NEET 2020",
    "format": "MCQ",
    "difficulty": "Tough",
    "prompt": "Capacitation, the final functional physiological maturation process that renders mammalian spermatozoa capable of fertilizing an ovum, occurs inside the:",
    "options": [
      "Female reproductive tract (uterus and fallopian tubes)",
      "Epididymis of male",
      "Seminiferous tubules",
      "Vas deferens"
    ],
    "correctIndex": 0,
    "solutionSteps": [
      "Freshly ejaculated spermatozoa cannot fertilize an ovum immediately.",
      "During transit through the female reproductive tract (uterus and oviducts), secretions remove cholesterol, glycoproteins, and seminal plasma proteins from the sperm head membrane.",
      "This increases membrane fluidity and causes Ca^2+ influx, triggering hyperactive sperm motility and preparing acrosome for exocytosis (Capacitation)."
    ],
    "hinglishMentorNote": "Bade Bhai Mentor Tip: Sperm capacitation female reproductive tract (uterus & fallopian tube) ke andar hoti hai. Isliye Option (A) bilkul sahi answer hai.",
    "shortcutTrick": "Shortcut / Exam Trick: Capacitation occurs in = Female reproductive tract."
  },
  {
    "id": "rp-neet08-q196",
    "track": "NEET",
    "subject": "Biology",
    "chapterId": "neet-set08-196",
    "chapterName": "Reproductive Health",
    "ncertRef": "NCERT 2026-27 (Reproductive Health)",
    "yearTag": "NEET 2021",
    "format": "MCQ",
    "difficulty": "Easy",
    "prompt": "In tubectomy, the terminal surgical sterilization procedure for human females, pregnancy is permanently prevented because:",
    "options": [
      "A small part of each fallopian tube is removed or tied up, blocking gamete transport and fertilization",
      "Ovaries are surgically removed",
      "Menstruation ceases permanently",
      "Uterus is excised"
    ],
    "correctIndex": 0,
    "solutionSteps": [
      "Tubectomy is a minor surgical procedure performed through a small incision in abdomen or vagina.",
      "A small segment of each fallopian tube is excised and the cut ends are tied up.",
      "This prevents released secondary oocytes from meeting ascending spermatozoa in the ampulla, blocking fertilization permanently.",
      "Normal hormonal cycles and ovulation continue uninterrupted."
    ],
    "hinglishMentorNote": "Bade Bhai Mentor Tip: Tubectomy me fallopian tubes ko cut karke tie karte hain taaki egg aur sperm ka transport block ho sake. Isliye Option (A) bilkul sahi answer hai.",
    "shortcutTrick": "Shortcut / Exam Trick: Tubectomy = Fallopian tubes cut and tied."
  },
  {
    "id": "rp-neet08-q197",
    "track": "NEET",
    "subject": "Biology",
    "chapterId": "neet-set08-197",
    "chapterName": "Evolution",
    "ncertRef": "NCERT 2026-27 (Evolution)",
    "yearTag": "NEET 2022",
    "format": "MCQ",
    "difficulty": "Moderate",
    "prompt": "When a small group of pioneer individuals separates from a large parental population and colonizes a new isolated habitat, the random difference in allele frequencies of the new colony constitutes:",
    "options": [
      "Founder effect (an extreme form of genetic drift)",
      "Hardy-Weinberg equilibrium",
      "Directional natural selection",
      "Artificial selection"
    ],
    "correctIndex": 0,
    "solutionSteps": [
      "Genetic drift refers to random fluctuations in allele frequencies in small populations.",
      "When a small random subset of individuals migrates to found a new colony, by chance their allele frequencies differ sharply from the original population.",
      "Over time, the new colony evolves into a phenotypically distinct subpopulation (the Founder effect, with pioneers called founders)."
    ],
    "hinglishMentorNote": "Bade Bhai Mentor Tip: Small pioneer group ka naye area me migrate hokar distinct allele frequencies banana Founder effect kehlata hai. Isliye Option (A) bilkul sahi answer hai.",
    "shortcutTrick": "Shortcut / Exam Trick: Small colonizing group = Founder effect (Genetic drift)."
  },
  {
    "id": "rp-neet08-q198",
    "track": "NEET",
    "subject": "Biology",
    "chapterId": "neet-set08-198",
    "chapterName": "Health & Disease",
    "ncertRef": "NCERT 2026-27 (Health & Disease)",
    "yearTag": "NEET 2020",
    "format": "MCQ",
    "difficulty": "Tough",
    "prompt": "In innate human immunity, virus-infected host cells secrete specialized glycoproteins that protect surrounding uninfected neighboring cells from viral attack. These proteins are:",
    "options": [
      "Interferons (cytokine barriers)",
      "Interleukins only",
      "Antibodies",
      "Histamines"
    ],
    "correctIndex": 0,
    "solutionSteps": [
      "Innate immunity includes four lines of barriers: physical, physiological, cellular, and cytokine barriers.",
      "Virus-infected cells secrete cytokine glycoproteins called Interferons (IFN-alpha, IFN-beta).",
      "Interferons bind to surface receptors of uninfected neighboring cells, inducing them to synthesize antiviral proteins (such as protein kinase R) that inhibit viral translation and replication."
    ],
    "hinglishMentorNote": "Bade Bhai Mentor Tip: Virus-infected cells se secrete hone wale proteins jo doosre cells ko viral infection se bachate hain, Interferons kehlate hain. Isliye Option (A) bilkul sahi answer hai.",
    "shortcutTrick": "Shortcut / Exam Trick: Antiviral cytokine barrier = Interferons."
  },
  {
    "id": "rp-neet08-q199",
    "track": "NEET",
    "subject": "Biology",
    "chapterId": "neet-set08-199",
    "chapterName": "Health & Disease",
    "ncertRef": "NCERT 2026-27 (Health & Disease)",
    "yearTag": "NEET 2021",
    "format": "MCQ",
    "difficulty": "Easy",
    "prompt": "Human Immunodeficiency Virus (HIV), the causative pathogen of AIDS, is classified as a retrovirus because its genetic material is:",
    "options": [
      "Single-stranded RNA enclosed with reverse transcriptase enzyme to synthesize viral DNA in host cell",
      "Double-stranded DNA in a protein shell",
      "Single-stranded DNA lacking envelope",
      "Triple-stranded RNA"
    ],
    "correctIndex": 0,
    "solutionSteps": [
      "HIV is an enveloped spherical lentivirus (retrovirus).",
      "Its genome consists of two identical copies of single-stranded positive-sense RNA (+ssRNA).",
      "Inside host helper T-cells (CD4^+), the viral enzyme reverse transcriptase copies single-stranded RNA into double-stranded viral cDNA, which integrates into host genome via integrase enzyme."
    ],
    "hinglishMentorNote": "Bade Bhai Mentor Tip: HIV retrovirus hai jisme ssRNA genome aur Reverse transcriptase enzyme hota hai jo host me DNA banata hai. Isliye Option (A) bilkul sahi answer hai.",
    "shortcutTrick": "Shortcut / Exam Trick: HIV = Enveloped ssRNA + Reverse transcriptase."
  },
  {
    "id": "rp-neet08-q200",
    "track": "NEET",
    "subject": "Biology",
    "chapterId": "neet-set08-200",
    "chapterName": "Biotechnology",
    "ncertRef": "NCERT 2026-27 (Biotechnology)",
    "yearTag": "NEET 2022",
    "format": "MCQ",
    "difficulty": "Moderate",
    "prompt": "Transgenic mice have been genetically engineered and extensively utilized in medicine as living animal models to test:",
    "options": [
      "The safety of vaccines (e.g. Polio vaccine safety testing) before human clinical use",
      "The taste of new spices",
      "Physical muscle strength",
      "Thermal conductivity of fur"
    ],
    "correctIndex": 0,
    "solutionSteps": [
      "Transgenic mice are developed for use in vaccine safety testing.",
      "Transgenic mice susceptible to poliovirus were engineered to test the safety and neurovirulence of batches of polio vaccine before use in humans.",
      "If reliable and validated, transgenic mice can replace the use of higher primates like monkeys in regulatory safety assays."
    ],
    "hinglishMentorNote": "Bade Bhai Mentor Tip: Polio vaccine ki safety test karne ke liye Transgenic mice use kiye jaate hain before human trials. Isliye Option (A) bilkul sahi answer hai.",
    "shortcutTrick": "Shortcut / Exam Trick: Vaccine safety testing (Polio) = Transgenic mice."
  }
];
