import { Question } from '../types';

export const NEET_SET_09_APP_QUESTIONS: Question[] = 
[
  {
    "id": "rp-neet09-q001",
    "track": "NEET",
    "subject": "Physics",
    "chapterId": "neet-set09-1",
    "chapterName": "Units and Measurements",
    "ncertRef": "NCERT 2026-27 (Units and Measurements)",
    "yearTag": "NEET PYQ",
    "format": "MCQ",
    "difficulty": "Easy",
    "prompt": "The dimensions of electrical resistance in terms of fundamental dimensions [M, L, T, A] are:",
    "options": [
      "[M L² T⁻³ A⁻²]",
      "[M L² T⁻² A⁻¹]",
      "[M L³ T⁻³ A⁻²]",
      "[M L² T⁻¹ A⁻²]"
    ],
    "correctIndex": 0,
    "solutionSteps": [
      "Resistance R = V / I = (Work / Charge) / I = W / (I² · t).",
      "Dimensions of Work W = [M L² T⁻²].",
      "Dimensions of Charge q = [A T], so I² · t = [A² T].",
      "[R] = [M L² T⁻²] / [A² T] = [M L² T⁻³ A⁻²]."
    ],
    "hinglishMentorNote": "Resistance ki dimension nikalne ke liye R = W / (I²·t) sabse fast tarika hai: [M L² T⁻²] / [A² T] = [M L² T⁻³ A⁻²]! Isliye Option (A) bilkul sahi answer hai.",
    "shortcutTrick": "R = W/(I²·t) => [M L² T⁻³ A⁻²]."
  },
  {
    "id": "rp-neet09-q002",
    "track": "NEET",
    "subject": "Physics",
    "chapterId": "neet-set09-2",
    "chapterName": "Motion in a Straight Line",
    "ncertRef": "NCERT 2026-27 (Motion in a Straight Line)",
    "yearTag": "NEET PYQ",
    "format": "MCQ",
    "difficulty": "Moderate",
    "prompt": "A stone is dropped from the top of a tower of height h. It reaches the ground in t seconds. The position of the stone at time t/3 seconds from the moment of release is at a height from the ground equal to:",
    "options": [
      "8h/9",
      "h/9",
      "7h/9",
      "h/3"
    ],
    "correctIndex": 0,
    "solutionSteps": [
      "Total distance fallen in time t from rest: h = (1/2)·g·t².",
      "Distance fallen in time t/3: y = (1/2)·g·(t/3)² = (1/9)·(1/2 g t²) = h/9 from the top.",
      "Height above the ground = h - y = h - h/9 = 8h/9."
    ],
    "hinglishMentorNote": "Savdhani rakho! Question mein pucha hai 'height from the ground', toh girne wali doori h/9 ko total h mein se minus karke 8h/9 answer aayega! Isliye Option (A) bilkul sahi answer hai.",
    "shortcutTrick": "Distance from top = h/9 => Height from ground = h - h/9 = 8h/9."
  },
  {
    "id": "rp-neet09-q003",
    "track": "NEET",
    "subject": "Physics",
    "chapterId": "neet-set09-3",
    "chapterName": "Motion in a Plane",
    "ncertRef": "NCERT 2026-27 (Motion in a Plane)",
    "yearTag": "NEET PYQ",
    "format": "MCQ",
    "difficulty": "Tough",
    "prompt": "A projectile is thrown with an initial speed u at an angle of 45° with the horizontal. The radius of curvature of its trajectory at the highest point is:",
    "options": [
      "u² / (2g)",
      "u² / g",
      "2u² / g",
      "u² / (4g)"
    ],
    "correctIndex": 0,
    "solutionSteps": [
      "At the highest point, velocity is purely horizontal: v = u · cos(45°) = u / √2.",
      "Normal acceleration acting at the top is acceleration due to gravity g perpendicular to velocity.",
      "Radius of curvature R = v² / a_n = (u / √2)² / g = u² / (2g)."
    ],
    "hinglishMentorNote": "Highest point pe speed u cos θ hoti hai aur acceleration g vertically downward hota hai. Toh R = v_top² / g = (u/√2)² / g = u²/(2g)! Isliye Option (A) bilkul sahi answer hai.",
    "shortcutTrick": "R_top = (u cos θ)² / g = u² cos²(45°)/g = u²/(2g)."
  },
  {
    "id": "rp-neet09-q004",
    "track": "NEET",
    "subject": "Physics",
    "chapterId": "neet-set09-4",
    "chapterName": "Laws of Motion",
    "ncertRef": "NCERT 2026-27 (Laws of Motion)",
    "yearTag": "NEET PYQ",
    "format": "MCQ",
    "difficulty": "Easy",
    "prompt": "An elevator of mass 1000 kg is moving upwards with an acceleration of 2 m/s². Taking g = 10 m/s², the tension in the supporting cable of the elevator is:",
    "options": [
      "12,000 N",
      "8,000 N",
      "10,000 N",
      "14,000 N"
    ],
    "correctIndex": 0,
    "solutionSteps": [
      "When an elevator accelerates upwards with acceleration a, the apparent weight/tension is given by:",
      "T = m(g + a).",
      "Given: m = 1000 kg, g = 10 m/s², a = 2 m/s².",
      "T = 1000 × (10 + 2) = 1000 × 12 = 12,000 N."
    ],
    "hinglishMentorNote": "Lift jab upar accelerate karti hai toh tension badh jati hai: T = m(g + a). Jab neeche accelerate karti hai toh T = m(g - a). Isliye Option (A) bilkul sahi answer hai.",
    "shortcutTrick": "T = m(g + a) = 1000 × 12 = 12,000 N."
  },
  {
    "id": "rp-neet09-q005",
    "track": "NEET",
    "subject": "Physics",
    "chapterId": "neet-set09-5",
    "chapterName": "Laws of Motion",
    "ncertRef": "NCERT 2026-27 (Laws of Motion)",
    "yearTag": "NEET PYQ",
    "format": "MCQ",
    "difficulty": "Moderate",
    "prompt": "A block of mass 2 kg rests on a rough horizontal surface with coefficient of static friction μ_s = 0.5. A horizontal force of 6 N is applied to the block. Taking g = 10 m/s², the frictional force exerted by the surface on the block is:",
    "options": [
      "6 N",
      "10 N",
      "4 N",
      "Zero"
    ],
    "correctIndex": 0,
    "solutionSteps": [
      "Maximum limiting static friction: f_lim = μ_s · m · g = 0.5 × 2 × 10 = 10 N.",
      "The applied force is F = 6 N, which is less than f_lim (6 N < 10 N).",
      "Since applied force is less than limiting friction, the block remains stationary.",
      "Static friction is self-adjusting, so f_s = F_applied = 6 N."
    ],
    "hinglishMentorNote": "NEET Ka Trap: Maximum friction 10 N hai, par body rest pe hai toh friction force applied force ke barabar hogi, yani 6 N! Jaldbazi mein 10 N mat tick karna. Isliye Option (A) bilkul sahi answer hai.",
    "shortcutTrick": "F_applied (6 N) < f_lim (10 N) => f_friction = 6 N."
  },
  {
    "id": "rp-neet09-q006",
    "track": "NEET",
    "subject": "Physics",
    "chapterId": "neet-set09-6",
    "chapterName": "Work, Energy and Power",
    "ncertRef": "NCERT 2026-27 (Work, Energy and Power)",
    "yearTag": "NEET PYQ",
    "format": "MCQ",
    "difficulty": "Tough",
    "prompt": "An electric motor pump lifts 3600 kg of water per minute from a well 10 m deep and ejects it with a speed of 10 m/s. Taking g = 10 m/s², the minimum power of the motor required is:",
    "options": [
      "9 kW",
      "6 kW",
      "12 kW",
      "3 kW"
    ],
    "correctIndex": 0,
    "solutionSteps": [
      "Mass flow rate: dm/dt = 3600 kg / 60 s = 60 kg/s.",
      "Total work per second = Potential energy rate + Kinetic energy rate.",
      "Power P = (dm/dt)·g·h + (1/2)·(dm/dt)·v².",
      "P = 60 × 10 × 10 + 0.5 × 60 × (10)² = 6000 + 3000 = 9000 W = 9 kW."
    ],
    "hinglishMentorNote": "Motor pump dono kaam kar raha hai: paani ko 10m lift kar raha hai (mgh) aur velocity 10 m/s de raha hai (1/2 mv²). Dono power terms ko add karo: 6 kW + 3 kW = 9 kW! Isliye Option (A) bilkul sahi answer hai.",
    "shortcutTrick": "P = (dm/dt)[gh + 0.5 v²] = 60[100 + 50] = 60 × 150 = 9000 W = 9 kW."
  },
  {
    "id": "rp-neet09-q007",
    "track": "NEET",
    "subject": "Physics",
    "chapterId": "neet-set09-7",
    "chapterName": "Work, Energy and Power",
    "ncertRef": "NCERT 2026-27 (Work, Energy and Power)",
    "yearTag": "NEET PYQ",
    "format": "MCQ",
    "difficulty": "Easy",
    "prompt": "A body of mass 4 kg moving with velocity 6 m/s makes an elastic head-on collision with another body of mass 2 kg at rest. The velocity of the 4 kg body after the collision is:",
    "options": [
      "2 m/s",
      "4 m/s",
      "1 m/s",
      "3 m/s"
    ],
    "correctIndex": 0,
    "solutionSteps": [
      "For elastic head-on collision with target at rest (u₂ = 0):",
      "v₁ = [(m₁ - m₂) / (m₁ + m₂)] · u₁.",
      "Given: m₁ = 4 kg, m₂ = 2 kg, u₁ = 6 m/s.",
      "v₁ = [(4 - 2) / (4 + 2)] × 6 = (2/6) × 6 = 2 m/s."
    ],
    "hinglishMentorNote": "Elastic 1D collision formula directly yaad rakho: v₁ = [(m₁ - m₂)/(m₁ + m₂)] · u₁. Value daalo: (2/6) × 6 = 2 m/s! Isliye Option (A) bilkul sahi answer hai.",
    "shortcutTrick": "v₁ = (4-2)/(4+2) × 6 = (2/6) × 6 = 2 m/s."
  },
  {
    "id": "rp-neet09-q008",
    "track": "NEET",
    "subject": "Physics",
    "chapterId": "neet-set09-8",
    "chapterName": "System of Particles and Rotational Motion",
    "ncertRef": "NCERT 2026-27 (System of Particles and Rotational Motion)",
    "yearTag": "NEET PYQ",
    "format": "MCQ",
    "difficulty": "Moderate",
    "prompt": "The moment of inertia of a uniform circular disc of mass M and radius R about one of its diameters is:",
    "options": [
      "(1/4) M R²",
      "(1/2) M R²",
      "(1/8) M R²",
      "M R²"
    ],
    "correctIndex": 0,
    "solutionSteps": [
      "About the axis perpendicular to the plane passing through center, I_z = (1/2) M R².",
      "By perpendicular axis theorem for planar bodies: I_z = I_x + I_y.",
      "By symmetry, I_x = I_y = I_diameter.",
      "2 · I_diameter = (1/2) M R² => I_diameter = (1/4) M R²."
    ],
    "hinglishMentorNote": "Disc ke perpendicular central axis pe 1/2 MR² hota hai. Diameter ke about perpendicular axis theorem se uska aadha ho jata hai, yani (1/4) MR²! Isliye Option (A) bilkul sahi answer hai.",
    "shortcutTrick": "I_diameter = I_z / 2 = (1/2 MR²) / 2 = (1/4) MR²."
  },
  {
    "id": "rp-neet09-q009",
    "track": "NEET",
    "subject": "Physics",
    "chapterId": "neet-set09-9",
    "chapterName": "System of Particles and Rotational Motion",
    "ncertRef": "NCERT 2026-27 (System of Particles and Rotational Motion)",
    "yearTag": "NEET PYQ",
    "format": "MCQ",
    "difficulty": "Tough",
    "prompt": "A solid sphere rolls down an inclined plane without slipping. The ratio of its rotational kinetic energy to its total kinetic energy is:",
    "options": [
      "2 / 7",
      "5 / 7",
      "2 / 5",
      "1 / 2"
    ],
    "correctIndex": 0,
    "solutionSteps": [
      "Rotational kinetic energy: K_rot = (1/2)·I·ω² = (1/2)·(2/5 M R²)·(v/R)² = (1/5) M v².",
      "Translational kinetic energy: K_trans = (1/2) M v².",
      "Total kinetic energy: K_total = (1/5 + 1/2) M v² = (7/10) M v².",
      "Ratio K_rot / K_total = [(1/5) M v²] / [(7/10) M v²] = (1/5) / (7/10) = 2/7."
    ],
    "hinglishMentorNote": "Rolling mein K_rot / K_total = k² / (R² + k²). Solid sphere ke liye k²/R² = 2/5, toh (2/5) / (1 + 2/5) = 2/7! Isliye Option (A) bilkul sahi answer hai.",
    "shortcutTrick": "K_rot / K_total = (2/5) / (1 + 2/5) = 2/7."
  },
  {
    "id": "rp-neet09-q010",
    "track": "NEET",
    "subject": "Physics",
    "chapterId": "neet-set09-10",
    "chapterName": "Gravitation",
    "ncertRef": "NCERT 2026-27 (Gravitation)",
    "yearTag": "NEET PYQ",
    "format": "MCQ",
    "difficulty": "Easy",
    "prompt": "The acceleration due to gravity at a depth d below the surface of Earth becomes half of its value at the surface. The depth d is equal to (where R is the radius of Earth):",
    "options": [
      "R / 2",
      "R / 4",
      "R / √2",
      "R / 3"
    ],
    "correctIndex": 0,
    "solutionSteps": [
      "Variation of g with depth: g_d = g·(1 - d/R).",
      "Given g_d = g/2.",
      "g/2 = g·(1 - d/R) => 1 - d/R = 1/2 => d/R = 1/2 => d = R/2."
    ],
    "hinglishMentorNote": "Depth ka formula linear hota hai: g' = g(1 - d/R). Agar g aadha ho raha hai toh d = R/2! Isliye Option (A) bilkul sahi answer hai.",
    "shortcutTrick": "g' = g/2 => 1 - d/R = 1/2 => d = R/2."
  },
  {
    "id": "rp-neet09-q011",
    "track": "NEET",
    "subject": "Physics",
    "chapterId": "neet-set09-11",
    "chapterName": "Gravitation",
    "ncertRef": "NCERT 2026-27 (Gravitation)",
    "yearTag": "NEET PYQ",
    "format": "MCQ",
    "difficulty": "Moderate",
    "prompt": "Two planets A and B have orbital periods T_A and T_B around the Sun with average radii R_A and R_B respectively. If R_A = 4 R_B, the ratio of their orbital time periods T_A / T_B is:",
    "options": [
      "8",
      "4",
      "16",
      "2√2"
    ],
    "correctIndex": 0,
    "solutionSteps": [
      "According to Kepler's Third Law: T² ∝ R³.",
      "(T_A / T_B)² = (R_A / R_B)³ = (4)³ = 64.",
      "T_A / T_B = √64 = 8."
    ],
    "hinglishMentorNote": "Kepler's Law: T ∝ R^(3/2). (4)^(3/2) = (√4)³ = 2³ = 8! Isliye Option (A) bilkul sahi answer hai.",
    "shortcutTrick": "T_A / T_B = (4)^(1.5) = 8."
  },
  {
    "id": "rp-neet09-q012",
    "track": "NEET",
    "subject": "Physics",
    "chapterId": "neet-set09-12",
    "chapterName": "Mechanical Properties of Solids",
    "ncertRef": "NCERT 2026-27 (Mechanical Properties of Solids)",
    "yearTag": "NEET PYQ",
    "format": "MCQ",
    "difficulty": "Tough",
    "prompt": "A metallic wire of length L and cross-sectional area A is stretched by a load W such that its elongation is ΔL. The elastic potential energy stored per unit volume of the wire is:",
    "options": [
      "(1/2) × Stress × Strain",
      "Stress × Strain",
      "(1/2) × (Stress / Strain)",
      "2 × Stress × Strain"
    ],
    "correctIndex": 0,
    "solutionSteps": [
      "Elastic potential energy stored in a stretched wire: U = (1/2) · Load · Elongation = (1/2) · F · ΔL.",
      "Energy density (energy per unit volume) u = U / (A · L) = (1/2) · (F / A) · (ΔL / L).",
      "u = (1/2) × Stress × Strain."
    ],
    "hinglishMentorNote": "Energy density ka direct formula NCERT mein highlighted hai: u = 1/2 × Stress × Strain = 1/2 Y × (Strain)²! Isliye Option (A) bilkul sahi answer hai.",
    "shortcutTrick": "u = (1/2) × Stress × Strain."
  },
  {
    "id": "rp-neet09-q013",
    "track": "NEET",
    "subject": "Physics",
    "chapterId": "neet-set09-13",
    "chapterName": "Mechanical Properties of Fluids",
    "ncertRef": "NCERT 2026-27 (Mechanical Properties of Fluids)",
    "yearTag": "NEET PYQ",
    "format": "MCQ",
    "difficulty": "Easy",
    "prompt": "In a streamline flow of an incompressible non-viscous fluid through a horizontal pipe of varying cross section, at a point where the cross-sectional area is halved, the fluid speed will:",
    "options": [
      "Double",
      "Halve",
      "Quadruple",
      "Remain unchanged"
    ],
    "correctIndex": 0,
    "solutionSteps": [
      "According to the Equation of Continuity for incompressible fluid flow: A₁ · v₁ = A₂ · v₂.",
      "If area is halved: A₂ = A₁ / 2.",
      "v₂ = (A₁ / A₂) · v₁ = [A₁ / (A₁/2)] · v₁ = 2 · v₁.",
      "Hence, the fluid speed doubles."
    ],
    "hinglishMentorNote": "Equation of continuity A·v = constant. Area aadha hoga toh speed double ho jayegi! Isliye Option (A) bilkul sahi answer hai.",
    "shortcutTrick": "A ∝ 1/v => A/2 => 2v."
  },
  {
    "id": "rp-neet09-q014",
    "track": "NEET",
    "subject": "Physics",
    "chapterId": "neet-set09-14",
    "chapterName": "Thermal Properties of Matter",
    "ncertRef": "NCERT 2026-27 (Thermal Properties of Matter)",
    "yearTag": "NEET PYQ",
    "format": "MCQ",
    "difficulty": "Moderate",
    "prompt": "The wavelength corresponding to maximum spectral radiant energy emitted by a black body at temperature 2000 K is λ_m = 1.45 μm. If the temperature of the black body is increased to 4000 K, the wavelength of maximum emission will be:",
    "options": [
      "0.725 μm",
      "2.90 μm",
      "1.45 μm",
      "0.362 μm"
    ],
    "correctIndex": 0,
    "solutionSteps": [
      "According to Wien's Displacement Law: λ_m · T = constant.",
      "λ₁ · T₁ = λ₂ · T₂.",
      "λ₂ = λ₁ · (T₁ / T₂) = 1.45 μm × (2000 / 4000) = 1.45 × (1/2) = 0.725 μm."
    ],
    "hinglishMentorNote": "Wien's law kehta hai λ_m ∝ 1/T. Temperature double kiya toh peak wavelength aadhi ho jayegi: 1.45 / 2 = 0.725 μm! Isliye Option (A) bilkul sahi answer hai.",
    "shortcutTrick": "T doubles => λ_m halves => 1.45 / 2 = 0.725 μm."
  },
  {
    "id": "rp-neet09-q015",
    "track": "NEET",
    "subject": "Physics",
    "chapterId": "neet-set09-15",
    "chapterName": "Thermodynamics",
    "ncertRef": "NCERT 2026-27 (Thermodynamics)",
    "yearTag": "NEET PYQ",
    "format": "MCQ",
    "difficulty": "Tough",
    "prompt": "In a thermodynamic process, 200 J of heat is added to a system and the system performs 60 J of work on its surroundings. The change in internal energy (ΔU) of the system is:",
    "options": [
      "+140 J",
      "+260 J",
      "-140 J",
      "+80 J"
    ],
    "correctIndex": 0,
    "solutionSteps": [
      "From the First Law of Thermodynamics: ΔQ = ΔU + ΔW.",
      "Given: ΔQ = +200 J (heat absorbed), ΔW = +60 J (work done by the system).",
      "ΔU = ΔQ - ΔW = 200 J - 60 J = +140 J."
    ],
    "hinglishMentorNote": "Sign convention ka dhyan rakho: Heat given = +Q, Work done BY system = +W. ΔU = Q - W = 200 - 60 = +140 J! Isliye Option (A) bilkul sahi answer hai.",
    "shortcutTrick": "ΔU = Q - W = 200 - 60 = +140 J."
  },
  {
    "id": "rp-neet09-q016",
    "track": "NEET",
    "subject": "Physics",
    "chapterId": "neet-set09-16",
    "chapterName": "Kinetic Theory of Gases",
    "ncertRef": "NCERT 2026-27 (Kinetic Theory of Gases)",
    "yearTag": "NEET PYQ",
    "format": "MCQ",
    "difficulty": "Easy",
    "prompt": "The root-mean-square (rms) speed of molecules of an ideal gas at temperature 300 K is v_rms. The temperature at which its rms speed will be doubled (2·v_rms) is:",
    "options": [
      "1200 K",
      "600 K",
      "900 K",
      "2400 K"
    ],
    "correctIndex": 0,
    "solutionSteps": [
      "The rms speed of gas molecules is given by: v_rms = √(3·R·T / M).",
      "v_rms ∝ √T => v₂ / v₁ = √(T₂ / T₁).",
      "2 = √(T₂ / 300) => 4 = T₂ / 300 => T₂ = 4 × 300 = 1200 K."
    ],
    "hinglishMentorNote": "v_rms ∝ √T. Speed ko double (2×) karne ke liye absolute temperature ko 2² = 4 guna badhana padega: 4 × 300 = 1200 K! Isliye Option (A) bilkul sahi answer hai.",
    "shortcutTrick": "T ∝ v² => T_new = 300 × 2² = 1200 K."
  },
  {
    "id": "rp-neet09-q017",
    "track": "NEET",
    "subject": "Physics",
    "chapterId": "neet-set09-17",
    "chapterName": "Oscillations",
    "ncertRef": "NCERT 2026-27 (Oscillations)",
    "yearTag": "NEET PYQ",
    "format": "MCQ",
    "difficulty": "Moderate",
    "prompt": "A simple pendulum has a time period T on Earth's surface. If it is taken inside a deep mine where acceleration due to gravity is g/4, its new time period will be:",
    "options": [
      "2T",
      "T/2",
      "4T",
      "T/4"
    ],
    "correctIndex": 0,
    "solutionSteps": [
      "Time period of a simple pendulum: T = 2π √(L / g).",
      "T ∝ 1 / √g.",
      "T' / T = √(g / g') = √(g / (g/4)) = √4 = 2.",
      "T' = 2T."
    ],
    "hinglishMentorNote": "T ∝ 1/√g. Jab gravity 1/4 ho gayi, toh time period 1/√(1/4) = 2 guna ho jayega! Isliye Option (A) bilkul sahi answer hai.",
    "shortcutTrick": "g' = g/4 => T' = T / √(1/4) = 2T."
  },
  {
    "id": "rp-neet09-q018",
    "track": "NEET",
    "subject": "Physics",
    "chapterId": "neet-set09-18",
    "chapterName": "Waves",
    "ncertRef": "NCERT 2026-27 (Waves)",
    "yearTag": "NEET PYQ",
    "format": "MCQ",
    "difficulty": "Tough",
    "prompt": "The fundamental frequency of an open organ pipe of length L is f. If one end of this pipe is closed, its new fundamental frequency will be:",
    "options": [
      "f / 2",
      "2f",
      "f / 4",
      "4f"
    ],
    "correctIndex": 0,
    "solutionSteps": [
      "For an open organ pipe, fundamental frequency: f_open = v / (2L).",
      "For a closed organ pipe of same length L, fundamental frequency: f_closed = v / (4L).",
      "f_closed = (1/2) · [v / (2L)] = f / 2."
    ],
    "hinglishMentorNote": "Open pipe fundamental = v/(2L). Closed pipe fundamental = v/(4L). Same length pe closed pipe ki frequency aadhi hoti hai! Isliye Option (A) bilkul sahi answer hai.",
    "shortcutTrick": "f_closed = f_open / 2 = f/2."
  },
  {
    "id": "rp-neet09-q019",
    "track": "NEET",
    "subject": "Physics",
    "chapterId": "neet-set09-19",
    "chapterName": "Electric Charges and Fields",
    "ncertRef": "NCERT 2026-27 (Electric Charges and Fields)",
    "yearTag": "NEET PYQ",
    "format": "MCQ",
    "difficulty": "Easy",
    "prompt": "The electric flux through a closed Gaussian spherical surface of radius R enclosing a point charge Q is Φ. If the radius of the sphere is doubled (2R), the total electric flux emerging through the new surface will be:",
    "options": [
      "Φ (remains unchanged)",
      "2Φ",
      "4Φ",
      "Φ / 4"
    ],
    "correctIndex": 0,
    "solutionSteps": [
      "According to Gauss's Law, the total electric flux through any closed surface is given by: Φ = q_enclosed / ε₀.",
      "The flux depends solely on the net charge enclosed inside the Gaussian surface and is completely independent of the shape, size, or radius of the surface.",
      "Since the enclosed charge Q is identical, the flux remains unchanged: Φ' = Φ."
    ],
    "hinglishMentorNote": "Gauss Law ka fundamental principle: Total flux sirf andar band charge (Q/ε₀) pe depend karta hai, surface ka radius chahe double karo ya 10 guna, flux Φ hi rahega! Isliye Option (A) bilkul sahi answer hai.",
    "shortcutTrick": "Φ = Q_enclosed / ε₀ => independent of surface radius."
  },
  {
    "id": "rp-neet09-q020",
    "track": "NEET",
    "subject": "Physics",
    "chapterId": "neet-set09-20",
    "chapterName": "Electrostatic Potential and Capacitance",
    "ncertRef": "NCERT 2026-27 (Electrostatic Potential and Capacitance)",
    "yearTag": "NEET PYQ",
    "format": "MCQ",
    "difficulty": "Moderate",
    "prompt": "Two point charges +q and -q are separated by a distance 2a. The electric potential at any point on the equatorial line of this dipole is:",
    "options": [
      "Zero",
      "q / (4πε₀ a)",
      "q / (2πε₀ a)",
      "2q / (4πε₀ a²)"
    ],
    "correctIndex": 0,
    "solutionSteps": [
      "Any point P on the equatorial line is equidistant from both +q and -q (distance r).",
      "Potential V = V₊ + V₋ = [1/(4πε₀)] · [q/r + (-q)/r] = 0.",
      "Thus, the equatorial plane of an electric dipole is an equipotential surface of zero potential."
    ],
    "hinglishMentorNote": "Electric dipole ke equatorial line ke har point pe dono charges se distance barabar hota hai, isliye net potential hamesha ZERO hota hai! Isliye Option (A) bilkul sahi answer hai.",
    "shortcutTrick": "V_equatorial = +kq/r - kq/r = 0."
  },
  {
    "id": "rp-neet09-q021",
    "track": "NEET",
    "subject": "Physics",
    "chapterId": "neet-set09-21",
    "chapterName": "Current Electricity",
    "ncertRef": "NCERT 2026-27 (Current Electricity)",
    "yearTag": "NEET PYQ",
    "format": "MCQ",
    "difficulty": "Tough",
    "prompt": "A copper wire of resistance R is stretched uniformly until its length becomes double (2L). Assuming the density of material remains constant, the new resistance of the wire is:",
    "options": [
      "4R",
      "2R",
      "R/2",
      "R/4"
    ],
    "correctIndex": 0,
    "solutionSteps": [
      "Resistance of wire R = ρ · L / A.",
      "When a wire is stretched, its volume V = A · L remains constant.",
      "Since L' = 2L, cross-sectional area becomes A' = A / 2.",
      "New resistance R' = ρ · L' / A' = ρ · (2L) / (A/2) = 4 · (ρ L / A) = 4R."
    ],
    "hinglishMentorNote": "Wire ko stretch karne par R ∝ L² hota hai! Agar length n guna ho gayi, toh resistance n² guna ho jata hai. (2)² = 4R! Isliye Option (A) bilkul sahi answer hai.",
    "shortcutTrick": "Stretching => R' = n² R = 2² R = 4R."
  },
  {
    "id": "rp-neet09-q022",
    "track": "NEET",
    "subject": "Physics",
    "chapterId": "neet-set09-22",
    "chapterName": "Current Electricity",
    "ncertRef": "NCERT 2026-27 (Current Electricity)",
    "yearTag": "NEET PYQ",
    "format": "MCQ",
    "difficulty": "Easy",
    "prompt": "The drift velocity v_d of conduction electrons in a metal wire carrying a steady current is related to the applied electric field E by:",
    "options": [
      "v_d = (e·E / m)·τ",
      "v_d = (m·E / e)·τ",
      "v_d = (e·m / E)·τ",
      "v_d = e·E·m·τ"
    ],
    "correctIndex": 0,
    "solutionSteps": [
      "Acceleration of electron under electric field E: a = F / m = (e · E) / m.",
      "Drift velocity acquired during relaxation time τ: v_d = a · τ = (e · E / m) · τ.",
      "Also drift velocity is directly proportional to applied electric field: v_d = μ · E."
    ],
    "hinglishMentorNote": "Drift velocity ka fundamental formula: v_d = (e E / m) τ. Mobility μ = v_d / E = e τ / m. Isliye Option (A) bilkul sahi answer hai.",
    "shortcutTrick": "v_d = (e·E·τ) / m."
  },
  {
    "id": "rp-neet09-q023",
    "track": "NEET",
    "subject": "Physics",
    "chapterId": "neet-set09-23",
    "chapterName": "Moving Charges and Magnetism",
    "ncertRef": "NCERT 2026-27 (Moving Charges and Magnetism)",
    "yearTag": "NEET PYQ",
    "format": "MCQ",
    "difficulty": "Moderate",
    "prompt": "The magnetic field at the centre of a circular coil of radius R carrying current I is B. If the radius of the coil is doubled to 2R while the current is kept constant, the new magnetic field at the centre will be:",
    "options": [
      "B / 2",
      "2B",
      "B / 4",
      "4B"
    ],
    "correctIndex": 0,
    "solutionSteps": [
      "Magnetic field at the centre of circular loop: B = (μ₀ · I) / (2R).",
      "B is inversely proportional to radius R: B ∝ 1/R.",
      "When radius is doubled (R' = 2R), B' = B / 2."
    ],
    "hinglishMentorNote": "Center of loop par B = μ₀ I / (2R). Radius double hone se field aadhi (B/2) ho jayegi! Isliye Option (A) bilkul sahi answer hai.",
    "shortcutTrick": "B ∝ 1/R => R doubled => B halved (B/2)."
  },
  {
    "id": "rp-neet09-q024",
    "track": "NEET",
    "subject": "Physics",
    "chapterId": "neet-set09-24",
    "chapterName": "Moving Charges and Magnetism",
    "ncertRef": "NCERT 2026-27 (Moving Charges and Magnetism)",
    "yearTag": "NEET PYQ",
    "format": "MCQ",
    "difficulty": "Tough",
    "prompt": "A galvanometer of resistance G gives full-scale deflection for current I_g. To convert it into an ammeter of range 0 to I (where I > I_g), the required shunt resistance S connected in parallel is:",
    "options": [
      "S = (I_g · G) / (I - I_g)",
      "S = (I - I_g) · G / I_g",
      "S = (I · G) / I_g",
      "S = I_g / (I · G)"
    ],
    "correctIndex": 0,
    "solutionSteps": [
      "In parallel combination, potential difference across galvanometer equals potential difference across shunt:",
      "V_G = V_S => I_g · G = (I - I_g) · S.",
      "S = (I_g · G) / (I - I_g)."
    ],
    "hinglishMentorNote": "Ammeter banane ke liye small shunt resistance parallel mein lagti hai: S = I_g G / (I - I_g)! Isliye Option (A) bilkul sahi answer hai.",
    "shortcutTrick": "S = I_g · G / (I - I_g)."
  },
  {
    "id": "rp-neet09-q025",
    "track": "NEET",
    "subject": "Physics",
    "chapterId": "neet-set09-25",
    "chapterName": "Magnetism and Matter",
    "ncertRef": "NCERT 2026-27 (Magnetism and Matter)",
    "yearTag": "NEET PYQ",
    "format": "MCQ",
    "difficulty": "Easy",
    "prompt": "According to Curie's Law, the magnetic susceptibility χ of a paramagnetic substance at absolute temperature T is proportional to:",
    "options": [
      "1 / T",
      "T",
      "T²",
      "1 / T²"
    ],
    "correctIndex": 0,
    "solutionSteps": [
      "For paramagnetic substances, magnetic susceptibility is inversely proportional to absolute temperature:",
      "χ = C / T (Curie's Law), where C is Curie's constant.",
      "Diamagnetic susceptibility is independent of temperature, whereas ferromagnetic susceptibility follows Curie-Weiss law: χ = C / (T - T_c) for T > T_c."
    ],
    "hinglishMentorNote": "Paramagnetic materials ke liye Curie law: χ ∝ 1/T. Temperature badhane se thermal agitation badhta hai aur magnetic alignment kam hota hai! Isliye Option (A) bilkul sahi answer hai.",
    "shortcutTrick": "Curie Law: χ ∝ 1/T."
  },
  {
    "id": "rp-neet09-q026",
    "track": "NEET",
    "subject": "Physics",
    "chapterId": "neet-set09-26",
    "chapterName": "Electromagnetic Induction",
    "ncertRef": "NCERT 2026-27 (Electromagnetic Induction)",
    "yearTag": "NEET PYQ",
    "format": "MCQ",
    "difficulty": "Moderate",
    "prompt": "Lenz's Law of electromagnetic induction is a direct consequence of the principle of conservation of:",
    "options": [
      "Energy",
      "Charge",
      "Linear momentum",
      "Angular momentum"
    ],
    "correctIndex": 0,
    "solutionSteps": [
      "Lenz's law states that the direction of induced emf opposes the change in magnetic flux that produces it.",
      "Mechanical work done in moving the magnet against this opposing induced force is converted into electrical energy.",
      "Hence, Lenz's law obeys the law of conservation of energy."
    ],
    "hinglishMentorNote": "NCERT Highlight: Lenz's Law is based on Conservation of Energy! Mechanical work done is converted to electrical energy. Isliye Option (A) bilkul sahi answer hai.",
    "shortcutTrick": "Lenz's Law = Conservation of Energy."
  },
  {
    "id": "rp-neet09-q027",
    "track": "NEET",
    "subject": "Physics",
    "chapterId": "neet-set09-27",
    "chapterName": "Alternating Current",
    "ncertRef": "NCERT 2026-27 (Alternating Current)",
    "yearTag": "NEET PYQ",
    "format": "MCQ",
    "difficulty": "Tough",
    "prompt": "In a purely inductive alternating current circuit, the phase relationship between the alternating voltage V and alternating current I is such that:",
    "options": [
      "Voltage leads current by π/2 radians (90°)",
      "Current leads voltage by π/2 radians (90°)",
      "Voltage and current are completely in phase",
      "Voltage leads current by π radians (180°)"
    ],
    "correctIndex": 0,
    "solutionSteps": [
      "In a purely inductive circuit, V = V₀·sin(ωt) and I = I₀·sin(ωt - π/2).",
      "The current lags behind the applied voltage by a phase angle of π/2 radians (or 90°).",
      "Equivalently, the voltage leads the current by π/2 radians."
    ],
    "hinglishMentorNote": "Mnemonic Trick: 'ELI' => In Inductor (L), EMF (E) leads current (I) by 90° (π/2)! Aur Capacitor ('ICE') mein current leads voltage. Isliye Option (A) bilkul sahi answer hai.",
    "shortcutTrick": "Inductor circuit => Voltage leads Current by π/2."
  },
  {
    "id": "rp-neet09-q028",
    "track": "NEET",
    "subject": "Physics",
    "chapterId": "neet-set09-28",
    "chapterName": "Electromagnetic Waves",
    "ncertRef": "NCERT 2026-27 (Electromagnetic Waves)",
    "yearTag": "NEET PYQ",
    "format": "MCQ",
    "difficulty": "Easy",
    "prompt": "Which one of the following electromagnetic radiations possesses the shortest wavelength (highest frequency) in the electromagnetic spectrum?",
    "options": [
      "Gamma rays",
      "X-rays",
      "Ultraviolet rays",
      "Microwaves"
    ],
    "correctIndex": 0,
    "solutionSteps": [
      "Order of increasing wavelength (decreasing frequency):",
      "Gamma rays < X-rays < Ultraviolet < Visible < Infrared < Microwaves < Radio waves.",
      "Gamma rays have the shortest wavelength (< 10⁻¹² m) and highest frequency / energy."
    ],
    "hinglishMentorNote": "EM Spectrum Trick: 'Grandmother (Gamma) eXercised Until Vigorously In My Room' => Gamma rays ki frequency sabse zyada aur wavelength sabse chhoti hoti hai! Isliye Option (A) bilkul sahi answer hai.",
    "shortcutTrick": "Shortest wavelength = Highest energy = Gamma rays."
  },
  {
    "id": "rp-neet09-q029",
    "track": "NEET",
    "subject": "Physics",
    "chapterId": "neet-set09-29",
    "chapterName": "Ray Optics and Optical Instruments",
    "ncertRef": "NCERT 2026-27 (Ray Optics and Optical Instruments)",
    "yearTag": "NEET PYQ",
    "format": "MCQ",
    "difficulty": "Moderate",
    "prompt": "The critical angle for total internal reflection of light from a denser medium into air is 30°. The speed of light in this denser medium is (taking c = 3 × 10⁸ m/s):",
    "options": [
      "1.5 × 10⁸ m/s",
      "2.0 × 10⁸ m/s",
      "1.0 × 10⁸ m/s",
      "2.5 × 10⁸ m/s"
    ],
    "correctIndex": 0,
    "solutionSteps": [
      "Refractive index μ = 1 / sin(C).",
      "Given critical angle C = 30° => sin(30°) = 0.5.",
      "μ = 1 / 0.5 = 2.",
      "Speed of light in medium: v = c / μ = (3 × 10⁸ m/s) / 2 = 1.5 × 10⁸ m/s."
    ],
    "hinglishMentorNote": "μ = 1/sin C = 1/sin(30°) = 2. Medium mein light ki speed v = c/μ = 3×10⁸ / 2 = 1.5×10⁸ m/s! Isliye Option (A) bilkul sahi answer hai.",
    "shortcutTrick": "v = c · sin C = 3 × 10⁸ × 0.5 = 1.5 × 10⁸ m/s."
  },
  {
    "id": "rp-neet09-q030",
    "track": "NEET",
    "subject": "Physics",
    "chapterId": "neet-set09-30",
    "chapterName": "Ray Optics and Optical Instruments",
    "ncertRef": "NCERT 2026-27 (Ray Optics and Optical Instruments)",
    "yearTag": "NEET PYQ",
    "format": "MCQ",
    "difficulty": "Tough",
    "prompt": "A convex lens of focal length 20 cm is placed in contact coaxially with a concave lens of focal length 30 cm. The focal length and nature of the combination is:",
    "options": [
      "+60 cm, converging",
      "-60 cm, diverging",
      "+12 cm, converging",
      "-12 cm, diverging"
    ],
    "correctIndex": 0,
    "solutionSteps": [
      "Focal lengths: f₁ = +20 cm (convex), f₂ = -30 cm (concave).",
      "Equivalent focal length: 1/F = 1/f₁ + 1/f₂ = 1/20 - 1/30 = (3 - 2)/60 = 1/60.",
      "F = +60 cm.",
      "Since F is positive, the combination behaves as a converging (convex) lens."
    ],
    "hinglishMentorNote": "1/F = 1/20 - 1/30 = 1/60 => F = +60 cm. Positive sign matlab Converging! Isliye Option (A) bilkul sahi answer hai.",
    "shortcutTrick": "F = (20 × -30) / (20 - 30) = -600 / -10 = +60 cm (Converging)."
  },
  {
    "id": "rp-neet09-q031",
    "track": "NEET",
    "subject": "Physics",
    "chapterId": "neet-set09-31",
    "chapterName": "Wave Optics",
    "ncertRef": "NCERT 2026-27 (Wave Optics)",
    "yearTag": "NEET PYQ",
    "format": "MCQ",
    "difficulty": "Easy",
    "prompt": "In a single slit diffraction experiment, a slit of width 'a' is illuminated by monochromatic light of wavelength λ. The angular spread of the central diffraction maximum is:",
    "options": [
      "2λ / a",
      "λ / a",
      "λ / (2a)",
      "4λ / a"
    ],
    "correctIndex": 0,
    "solutionSteps": [
      "The first minimum on either side of central maximum occurs at: a · sin(θ) = λ => θ = λ / a.",
      "The angular width of the central maximum extends from -λ/a to +λ/a.",
      "Total angular spread (width) of central maximum = 2θ = 2λ / a."
    ],
    "hinglishMentorNote": "Central maximum ki angular width 2λ/a hoti hai, jabki baaki secondary maxima ki width λ/a hoti hai! Isliye Option (A) bilkul sahi answer hai.",
    "shortcutTrick": "Angular width of central maximum = 2λ / a."
  },
  {
    "id": "rp-neet09-q032",
    "track": "NEET",
    "subject": "Physics",
    "chapterId": "neet-set09-32",
    "chapterName": "Dual Nature of Radiation and Matter",
    "ncertRef": "NCERT 2026-27 (Dual Nature of Radiation and Matter)",
    "yearTag": "NEET PYQ",
    "format": "MCQ",
    "difficulty": "Moderate",
    "prompt": "When light of frequency 2·ν₀ (where ν₀ is the threshold frequency) is incident on a photosensitive metal plate, the maximum kinetic energy of emitted photoelectrons is K₁. When frequency is increased to 5·ν₀, the maximum kinetic energy becomes K₂. The ratio K₁ : K₂ is:",
    "options": [
      "1 : 4",
      "1 : 2",
      "2 : 5",
      "1 : 3"
    ],
    "correctIndex": 0,
    "solutionSteps": [
      "From Einstein's photoelectric equation: KE_max = h·ν - h·ν₀.",
      "For ν₁ = 2·ν₀: K₁ = h(2ν₀) - hν₀ = hν₀.",
      "For ν₂ = 5·ν₀: K₂ = h(5ν₀) - hν₀ = 4·hν₀.",
      "Ratio K₁ / K₂ = (hν₀) / (4 hν₀) = 1/4 = 1 : 4."
    ],
    "hinglishMentorNote": "KE = h(ν - ν₀). Pehle case mein KE = h(2-1)ν₀ = hν₀. Doosre case mein KE = h(5-1)ν₀ = 4hν₀. Ratio = 1 : 4! Isliye Option (A) bilkul sahi answer hai.",
    "shortcutTrick": "K₁ : K₂ = (2 - 1) : (5 - 1) = 1 : 4."
  },
  {
    "id": "rp-neet09-q033",
    "track": "NEET",
    "subject": "Physics",
    "chapterId": "neet-set09-33",
    "chapterName": "Atoms",
    "ncertRef": "NCERT 2026-27 (Atoms)",
    "yearTag": "NEET PYQ",
    "format": "MCQ",
    "difficulty": "Tough",
    "prompt": "In the hydrogen atom spectrum, the wavelength of the first line (H_α) of the Balmer series is obtained for the transition:",
    "options": [
      "n = 3 to n = 2",
      "n = 2 to n = 1",
      "n = 4 to n = 2",
      "n = ∞ to n = 2"
    ],
    "correctIndex": 0,
    "solutionSteps": [
      "Balmer series corresponds to electronic transitions terminating on the lower energy level n₁ = 2.",
      "The first line (H_α line, longest wavelength, minimum energy) corresponds to transition from n₂ = 3 to n₁ = 2.",
      "Transition from n = 2 to n = 1 belongs to Lyman series."
    ],
    "hinglishMentorNote": "Balmer series visible region mein aati hai jiska base state n=2 hai. First line (H_alpha) hamesha n=3 se n=2 aati hai! Isliye Option (A) bilkul sahi answer hai.",
    "shortcutTrick": "Balmer H_α = n = 3 → 2."
  },
  {
    "id": "rp-neet09-q034",
    "track": "NEET",
    "subject": "Physics",
    "chapterId": "neet-set09-34",
    "chapterName": "Nuclei",
    "ncertRef": "NCERT 2026-27 (Nuclei)",
    "yearTag": "NEET PYQ",
    "format": "MCQ",
    "difficulty": "Easy",
    "prompt": "The nuclear radius R of a nucleus with mass number A is related to A by R = R₀·A^(1/3). The nuclear mass density of all nuclei is approximately:",
    "options": [
      "Independent of mass number A",
      "Directly proportional to A",
      "Inversely proportional to A",
      "Proportional to A^(1/3)"
    ],
    "correctIndex": 0,
    "solutionSteps": [
      "Nuclear volume V = (4/3)·π·R³ = (4/3)·π·(R₀·A^(1/3))³ = (4/3)·π·R₀³·A.",
      "Nuclear mass m ≈ A · m_nucleon.",
      "Density ρ = Mass / Volume = (A · m_nucleon) / [(4/3)·π·R₀³·A] = m_nucleon / [(4/3)·π·R₀³].",
      "Since A cancels out, nuclear density is constant (~2.3 × 10¹⁷ kg/m³) and independent of mass number A."
    ],
    "hinglishMentorNote": "NCERT Highlight: Nuclear density mass number A pe depend nahi karti! Sabhi nuclei ki density lagbhag same (~10¹⁷ kg/m³) hoti hai. Isliye Option (A) bilkul sahi answer hai.",
    "shortcutTrick": "Nuclear density ρ is constant and independent of A."
  },
  {
    "id": "rp-neet09-q035",
    "track": "NEET",
    "subject": "Physics",
    "chapterId": "neet-set09-35",
    "chapterName": "Semiconductor Electronics",
    "ncertRef": "NCERT 2026-27 (Semiconductor Electronics)",
    "yearTag": "NEET PYQ",
    "format": "MCQ",
    "difficulty": "Moderate",
    "prompt": "In an intrinsic (pure) semiconductor crystal at absolute zero temperature (T = 0 K), the electrical conductivity is:",
    "options": [
      "Zero (behaves as an ideal insulator)",
      "Extremely high (superconducting)",
      "Equal to that of a metal",
      "Determined by valence holes only"
    ],
    "correctIndex": 0,
    "solutionSteps": [
      "At absolute zero temperature (0 K), all valence electrons in pure silicon/germanium are firmly held in covalent bonds.",
      "The conduction band is completely empty and no free charge carriers exist.",
      "Hence, electrical conductivity is zero, and intrinsic semiconductors behave as perfect insulators at 0 K."
    ],
    "hinglishMentorNote": "0 K temperature par koi thermal energy nahi hoti covalent bonds todne ke liye, conduction band poori khali hoti hai toh pure semiconductor ideal insulator ban jata hai! Isliye Option (A) bilkul sahi answer hai.",
    "shortcutTrick": "At 0 K => Intrinsic semiconductor = Perfect Insulator (Zero conductivity)."
  },
  {
    "id": "rp-neet09-q036",
    "track": "NEET",
    "subject": "Physics",
    "chapterId": "neet-set09-36",
    "chapterName": "Units and Measurements",
    "ncertRef": "NCERT 2026-27 (Units and Measurements)",
    "yearTag": "NEET PYQ",
    "format": "MCQ",
    "difficulty": "Tough",
    "prompt": "A physical quantity X is given by X = (a² · b³) / (c · √d). The percentage errors in the measurement of a, b, c and d are 1%, 2%, 3% and 4% respectively. The maximum percentage error in X is:",
    "options": [
      "13%",
      "16%",
      "9%",
      "11%"
    ],
    "correctIndex": 0,
    "solutionSteps": [
      "Percentage error in X: (ΔX / X) × 100 = 2·(Δa/a) + 3·(Δb/b) + 1·(Δc/c) + (1/2)·(Δd/d).",
      "Maximum percentage error = 2(1%) + 3(2%) + 1(3%) + 0.5(4%).",
      "= 2% + 6% + 3% + 2% = 13%."
    ],
    "hinglishMentorNote": "Powers ko aage multiply karke add karte jao: 2(1) + 3(2) + 1(3) + 0.5(4) = 2 + 6 + 3 + 2 = 13%! Isliye Option (A) bilkul sahi answer hai.",
    "shortcutTrick": "Error = 2(1) + 3(2) + 3 + 0.5(4) = 13%."
  },
  {
    "id": "rp-neet09-q037",
    "track": "NEET",
    "subject": "Physics",
    "chapterId": "neet-set09-37",
    "chapterName": "Motion in a Straight Line",
    "ncertRef": "NCERT 2026-27 (Motion in a Straight Line)",
    "yearTag": "NEET PYQ",
    "format": "MCQ",
    "difficulty": "Easy",
    "prompt": "A particle starts from rest and moves along a straight line with uniform acceleration a. The ratio of distance traversed in the 3rd second to the distance traversed in the 5th second is:",
    "options": [
      "5 : 9",
      "3 : 5",
      "9 : 25",
      "1 : 2"
    ],
    "correctIndex": 0,
    "solutionSteps": [
      "Distance travelled in nth second from rest: S_nth = (a / 2) · (2n - 1).",
      "For n = 3: S₃rd = (a/2) · (2 × 3 - 1) = 5 · (a/2).",
      "For n = 5: S₅th = (a/2) · (2 × 5 - 1) = 9 · (a/2).",
      "Ratio S₃rd : S₅th = 5 : 9."
    ],
    "hinglishMentorNote": "nth second ka formula: S_n = a/2 (2n - 1). 3rd second mein 2(3)-1 = 5, aur 5th second mein 2(5)-1 = 9. Ratio = 5 : 9! Isliye Option (A) bilkul sahi answer hai.",
    "shortcutTrick": "(2×3 - 1) : (2×5 - 1) = 5 : 9."
  },
  {
    "id": "rp-neet09-q038",
    "track": "NEET",
    "subject": "Physics",
    "chapterId": "neet-set09-38",
    "chapterName": "Laws of Motion",
    "ncertRef": "NCERT 2026-27 (Laws of Motion)",
    "yearTag": "NEET PYQ",
    "format": "MCQ",
    "difficulty": "Moderate",
    "prompt": "A bullet of mass 0.04 kg moving with a speed of 90 m/s enters a heavy wooden block and is stopped after a distance of 60 cm (0.6 m). The average resistive force exerted by the block on the bullet is:",
    "options": [
      "270 N",
      "180 N",
      "360 N",
      "135 N"
    ],
    "correctIndex": 0,
    "solutionSteps": [
      "Using work-energy theorem: Work done by resistive force = Change in kinetic energy.",
      "F_avg · d = (1/2) · m · v².",
      "F_avg × 0.6 = 0.5 × 0.04 × (90)² = 0.02 × 8100 = 162 J.",
      "F_avg = 162 / 0.6 = 270 N."
    ],
    "hinglishMentorNote": "Work-energy theorem lagao: F × s = 1/2 m v². F = (0.5 × 0.04 × 8100) / 0.6 = 162 / 0.6 = 270 N! Isliye Option (A) bilkul sahi answer hai.",
    "shortcutTrick": "F = m v² / (2s) = 0.04 × 8100 / 1.2 = 270 N."
  },
  {
    "id": "rp-neet09-q039",
    "track": "NEET",
    "subject": "Physics",
    "chapterId": "neet-set09-39",
    "chapterName": "Work, Energy and Power",
    "ncertRef": "NCERT 2026-27 (Work, Energy and Power)",
    "yearTag": "NEET PYQ",
    "format": "MCQ",
    "difficulty": "Tough",
    "prompt": "A spring of force constant k is compressed by an amount x from its natural length. The work done in further compressing it by an additional distance x is:",
    "options": [
      "(3/2) k x²",
      "(1/2) k x²",
      "2 k x²",
      "k x²"
    ],
    "correctIndex": 0,
    "solutionSteps": [
      "Initial compression x₁ = x => U₁ = (1/2)·k·x².",
      "Final compression x₂ = x + x = 2x => U₂ = (1/2)·k·(2x)² = (1/2)·k·4x² = 2 k x².",
      "Work done = U₂ - U₁ = 2 k x² - (1/2) k x² = (3/2) k x²."
    ],
    "hinglishMentorNote": "Additional x compress karne par final compression 2x ho jati hai! W = 1/2 k [(2x)² - x²] = 1/2 k [3x²] = 3/2 k x²! Isliye Option (A) bilkul sahi answer hai.",
    "shortcutTrick": "W = 0.5 k (4x² - x²) = 1.5 k x² = (3/2) k x²."
  },
  {
    "id": "rp-neet09-q040",
    "track": "NEET",
    "subject": "Physics",
    "chapterId": "neet-set09-40",
    "chapterName": "Rotational Motion",
    "ncertRef": "NCERT 2026-27 (Rotational Motion)",
    "yearTag": "NEET PYQ",
    "format": "MCQ",
    "difficulty": "Easy",
    "prompt": "A thin circular ring of mass M and radius R is rotating about its central axis perpendicular to its plane with an angular velocity ω. Two point masses each of mass m are gently attached to diametrically opposite points of the ring. The new angular velocity of the ring is:",
    "options": [
      "ω · [M / (M + 2m)]",
      "ω · [M / (M + m)]",
      "ω · [(M + 2m) / M]",
      "ω · [2M / (M + 2m)]"
    ],
    "correctIndex": 0,
    "solutionSteps": [
      "Since no external torque acts on the system, angular momentum is conserved: L_initial = L_final.",
      "Initial moment of inertia: I₁ = M·R².",
      "Final moment of inertia: I₂ = M·R² + 2·(m·R²) = (M + 2m)·R².",
      "I₁ · ω₁ = I₂ · ω₂ => (M R²)·ω = (M + 2m)R² · ω₂ => ω₂ = ω · [M / (M + 2m)]."
    ],
    "hinglishMentorNote": "Conservation of Angular Momentum: I₁ ω₁ = I₂ ω₂. R² dono side se cancel out ho jayega, direct answer: ω × M / (M + 2m)! Isliye Option (A) bilkul sahi answer hai.",
    "shortcutTrick": "ω' = ω · I_initial / I_final = ω · M / (M + 2m)."
  },
  {
    "id": "rp-neet09-q041",
    "track": "NEET",
    "subject": "Physics",
    "chapterId": "neet-set09-41",
    "chapterName": "Gravitation",
    "ncertRef": "NCERT 2026-27 (Gravitation)",
    "yearTag": "NEET PYQ",
    "format": "MCQ",
    "difficulty": "Moderate",
    "prompt": "If the radius of Earth shrinks by 1% while its mass remains constant, the percentage change in the acceleration due to gravity on Earth's surface will be approximately:",
    "options": [
      "Increases by 2%",
      "Decreases by 2%",
      "Increases by 1%",
      "Decreases by 1%"
    ],
    "correctIndex": 0,
    "solutionSteps": [
      "Acceleration due to gravity on Earth's surface: g = G·M / R².",
      "Differentiating for small fractional changes: Δg / g = -2 · (ΔR / R).",
      "Given radius shrinks by 1%, so ΔR / R = -1%.",
      "Δg / g = -2 × (-1%) = +2% (increases by 2%)."
    ],
    "hinglishMentorNote": "g ∝ 1/R². Power -2 hai, toh radius 1% kam hoga toh g lagbhag 2% badhega (+2%)! Isliye Option (A) bilkul sahi answer hai.",
    "shortcutTrick": "Δg/g = -2(ΔR/R) = -2(-1%) = +2% increase."
  },
  {
    "id": "rp-neet09-q042",
    "track": "NEET",
    "subject": "Physics",
    "chapterId": "neet-set09-42",
    "chapterName": "Thermal Properties of Matter",
    "ncertRef": "NCERT 2026-27 (Thermal Properties of Matter)",
    "yearTag": "NEET PYQ",
    "format": "MCQ",
    "difficulty": "Tough",
    "prompt": "A spherical black body of radius r radiates power P at absolute temperature T. If its radius is halved (r/2) and its absolute temperature is doubled (2T), the new radiated power P' will be:",
    "options": [
      "4P",
      "2P",
      "8P",
      "16P"
    ],
    "correctIndex": 0,
    "solutionSteps": [
      "According to Stefan-Boltzmann Law, radiated power P = σ · A · T⁴ = σ · (4π r²) · T⁴.",
      "P ∝ r² · T⁴.",
      "P' / P = (r' / r)² × (T' / T)⁴ = (1/2)² × (2)⁴ = (1/4) × 16 = 4.",
      "P' = 4P."
    ],
    "hinglishMentorNote": "Stefan's Law: P ∝ Area × T⁴ = r² × T⁴. r aadha hua toh (1/2)² = 1/4. T double hua toh (2)⁴ = 16. Net factor = 1/4 × 16 = 4 guna! Isliye Option (A) bilkul sahi answer hai.",
    "shortcutTrick": "P' = (0.5)² × (2)⁴ × P = 0.25 × 16 × P = 4P."
  },
  {
    "id": "rp-neet09-q043",
    "track": "NEET",
    "subject": "Physics",
    "chapterId": "neet-set09-43",
    "chapterName": "Thermodynamics",
    "ncertRef": "NCERT 2026-27 (Thermodynamics)",
    "yearTag": "NEET PYQ",
    "format": "MCQ",
    "difficulty": "Easy",
    "prompt": "For an ideal monoatomic gas, the ratio of molar heat capacity at constant pressure to that at constant volume (γ = C_p / C_v) is:",
    "options": [
      "5 / 3",
      "7 / 5",
      "4 / 3",
      "3 / 2"
    ],
    "correctIndex": 0,
    "solutionSteps": [
      "For a monoatomic ideal gas, degrees of freedom f = 3 (translational only).",
      "C_v = (f / 2) · R = (3 / 2) R.",
      "C_p = C_v + R = (3 / 2) R + R = (5 / 2) R.",
      "γ = C_p / C_v = [(5/2) R] / [(3/2) R] = 5 / 3 ≈ 1.67."
    ],
    "hinglishMentorNote": "Monoatomic gas: C_v = 3/2 R, C_p = 5/2 R => γ = 5/3! Diatomic ke liye 7/5 hota hai. Isliye Option (A) bilkul sahi answer hai.",
    "shortcutTrick": "γ_mono = 1 + 2/f = 1 + 2/3 = 5/3."
  },
  {
    "id": "rp-neet09-q044",
    "track": "NEET",
    "subject": "Physics",
    "chapterId": "neet-set09-44",
    "chapterName": "Electrostatics",
    "ncertRef": "NCERT 2026-27 (Electrostatics)",
    "yearTag": "NEET PYQ",
    "format": "MCQ",
    "difficulty": "Moderate",
    "prompt": "The electric field intensity at a perpendicular distance r from an infinitely long straight wire carrying a uniform linear charge density λ is:",
    "options": [
      "λ / (2πε₀ r)",
      "λ / (4πε₀ r)",
      "λ / (2πε₀ r²)",
      "2λ / (πε₀ r)"
    ],
    "correctIndex": 0,
    "solutionSteps": [
      "Applying Gauss's Law with a coaxial cylindrical Gaussian surface of radius r and length L:",
      "Electric flux Φ = E · (2π r L) = q_enclosed / ε₀ = (λ · L) / ε₀.",
      "E · 2π r L = λ L / ε₀ => E = λ / (2πε₀ r)."
    ],
    "hinglishMentorNote": "Infinite line charge ka field Gauss law se direct derive hota hai: E = λ / (2πε₀ r) = 2kλ / r! Isliye Option (A) bilkul sahi answer hai.",
    "shortcutTrick": "E = 2kλ / r = λ / (2πε₀ r)."
  },
  {
    "id": "rp-neet09-q045",
    "track": "NEET",
    "subject": "Physics",
    "chapterId": "neet-set09-45",
    "chapterName": "Current Electricity",
    "ncertRef": "NCERT 2026-27 (Current Electricity)",
    "yearTag": "NEET PYQ",
    "format": "MCQ",
    "difficulty": "Tough",
    "prompt": "In a potentiometer circuit, a cell of emf 1.25 V is balanced against a wire length of 35 cm. When this cell is replaced by another cell of unknown emf E₂, the balance point shifts to 63 cm. The value of E₂ is:",
    "options": [
      "2.25 V",
      "2.50 V",
      "2.00 V",
      "1.75 V"
    ],
    "correctIndex": 0,
    "solutionSteps": [
      "For a uniform potentiometer wire: E₁ / E₂ = l₁ / l₂.",
      "Given: E₁ = 1.25 V, l₁ = 35 cm, l₂ = 63 cm.",
      "E₂ = E₁ × (l₂ / l₁) = 1.25 × (63 / 35) = 1.25 × (9 / 5) = 1.25 × 1.8 = 2.25 V."
    ],
    "hinglishMentorNote": "Potentiometer principle: E ∝ l. E₂ = 1.25 × (63 / 35) = 1.25 × 1.8 = 2.25 V! Isliye Option (A) bilkul sahi answer hai.",
    "shortcutTrick": "E₂ = 1.25 × (63/35) = 1.25 × 1.8 = 2.25 V."
  },
  {
    "id": "rp-neet09-q046",
    "track": "NEET",
    "subject": "Physics",
    "chapterId": "neet-set09-46",
    "chapterName": "Moving Charges and Magnetism",
    "ncertRef": "NCERT 2026-27 (Moving Charges and Magnetism)",
    "yearTag": "NEET PYQ",
    "format": "MCQ",
    "difficulty": "Easy",
    "prompt": "An electron of mass m and charge e revolves in a circular orbit of radius r with speed v in a plane perpendicular to uniform magnetic field B. The time period of revolution T is independent of:",
    "options": [
      "Speed v and radius r",
      "Magnetic field B",
      "Charge e",
      "Mass m"
    ],
    "correctIndex": 0,
    "solutionSteps": [
      "Centripetal force is provided by magnetic Lorentz force: m·v² / r = e·v·B => r = m·v / (e·B).",
      "Time period T = 2πr / v = 2π(m v / e B) / v = 2π m / (e B).",
      "As seen from the formula, time period T and cyclotron frequency are completely independent of speed v and orbit radius r."
    ],
    "hinglishMentorNote": "Cyclotron frequency f = qB/(2πm) aur time period T = 2πm/(qB) speed aur radius dono se independent hote hain! Isliye Option (A) bilkul sahi answer hai.",
    "shortcutTrick": "T = 2πm / (qB) => independent of v and r."
  },
  {
    "id": "rp-neet09-q047",
    "track": "NEET",
    "subject": "Physics",
    "chapterId": "neet-set09-47",
    "chapterName": "Electromagnetic Induction",
    "ncertRef": "NCERT 2026-27 (Electromagnetic Induction)",
    "yearTag": "NEET PYQ",
    "format": "MCQ",
    "difficulty": "Moderate",
    "prompt": "A magnetic flux of 8 × 10⁻⁴ Wb linked with a coil of 100 turns changes to 2 × 10⁻⁴ Wb in 0.1 s. The magnitude of induced electromotive force (emf) in the coil is:",
    "options": [
      "0.6 V",
      "0.3 V",
      "6.0 V",
      "1.2 V"
    ],
    "correctIndex": 0,
    "solutionSteps": [
      "According to Faraday's law of electromagnetic induction: |e| = N · |ΔΦ / Δt|.",
      "Given: N = 100 turns, ΔΦ = (8 - 2) × 10⁻⁴ = 6 × 10⁻⁴ Wb, Δt = 0.1 s.",
      "|e| = 100 × (6 × 10⁻⁴ / 0.1) = 100 × 6 × 10⁻³ = 0.6 V."
    ],
    "hinglishMentorNote": "Faraday's law: e = N (ΔΦ / Δt). 100 × (6 × 10⁻⁴ / 0.1) = 100 × 6 × 10⁻³ = 0.6 V! Isliye Option (A) bilkul sahi answer hai.",
    "shortcutTrick": "e = 100 × 6×10⁻⁴ / 0.1 = 0.6 V."
  },
  {
    "id": "rp-neet09-q048",
    "track": "NEET",
    "subject": "Physics",
    "chapterId": "neet-set09-48",
    "chapterName": "Alternating Current",
    "ncertRef": "NCERT 2026-27 (Alternating Current)",
    "yearTag": "NEET PYQ",
    "format": "MCQ",
    "difficulty": "Tough",
    "prompt": "A step-down transformer connected to an AC mains supply of 220 V is made to operate a 11 V, 44 W lamp. Assuming the transformer to be ideal (100% efficiency), the current in the primary circuit is:",
    "options": [
      "0.2 A",
      "0.4 A",
      "2.0 A",
      "4.0 A"
    ],
    "correctIndex": 0,
    "solutionSteps": [
      "For an ideal transformer, input power equals output power: P_in = P_out.",
      "V_p · I_p = P_lamp = 44 W.",
      "220 × I_p = 44 => I_p = 44 / 220 = 1 / 5 = 0.2 A."
    ],
    "hinglishMentorNote": "100% efficient transformer mein P_in = P_out = V_p × I_p. I_p = 44 / 220 = 0.2 A! Isliye Option (A) bilkul sahi answer hai.",
    "shortcutTrick": "I_p = P / V_p = 44 / 220 = 0.2 A."
  },
  {
    "id": "rp-neet09-q049",
    "track": "NEET",
    "subject": "Physics",
    "chapterId": "neet-set09-49",
    "chapterName": "Ray Optics and Optical Instruments",
    "ncertRef": "NCERT 2026-27 (Ray Optics and Optical Instruments)",
    "yearTag": "NEET PYQ",
    "format": "MCQ",
    "difficulty": "Easy",
    "prompt": "An astronomical telescope in normal adjustment has an objective lens of focal length 100 cm and an eyepiece of focal length 5 cm. The magnifying power and length of the telescope tube are respectively:",
    "options": [
      "20 and 105 cm",
      "20 and 95 cm",
      "500 and 105 cm",
      "10 and 105 cm"
    ],
    "correctIndex": 0,
    "solutionSteps": [
      "In normal adjustment for astronomical telescope:",
      "Magnifying power m = f_o / f_e = 100 / 5 = 20.",
      "Tube length L = f_o + f_e = 100 + 5 = 105 cm."
    ],
    "hinglishMentorNote": "Normal adjustment mein telescope ki magnifying power m = f_o / f_e aur length L = f_o + f_e hoti hai: m = 100/5 = 20, L = 105 cm! Isliye Option (A) bilkul sahi answer hai.",
    "shortcutTrick": "m = 100/5 = 20; L = 100 + 5 = 105 cm."
  },
  {
    "id": "rp-neet09-q050",
    "track": "NEET",
    "subject": "Physics",
    "chapterId": "neet-set09-50",
    "chapterName": "Semiconductor Electronics",
    "ncertRef": "NCERT 2026-27 (Semiconductor Electronics)",
    "yearTag": "NEET PYQ",
    "format": "MCQ",
    "difficulty": "Moderate",
    "prompt": "In a full-wave rectifier circuit powered by 50 Hz AC mains, the ripple frequency in the rectified output DC voltage is:",
    "options": [
      "100 Hz",
      "50 Hz",
      "25 Hz",
      "200 Hz"
    ],
    "correctIndex": 0,
    "solutionSteps": [
      "In a half-wave rectifier, output frequency equals input frequency (f_out = f_in = 50 Hz).",
      "In a full-wave rectifier, both positive and negative half-cycles of the AC input are rectified in the same direction, doubling the frequency of output pulses.",
      "Output ripple frequency = 2 × f_in = 2 × 50 Hz = 100 Hz."
    ],
    "hinglishMentorNote": "Full-wave rectifier mein output pulses double ho jate hain, toh ripple frequency 2 × f = 2 × 50 = 100 Hz hoti hai! Half-wave mein 50 Hz hi rehti hai. Isliye Option (A) bilkul sahi answer hai.",
    "shortcutTrick": "f_ripple(full-wave) = 2 × f_in = 2 × 50 = 100 Hz."
  },
  {
    "id": "rp-neet09-q051",
    "track": "NEET",
    "subject": "Chemistry",
    "chapterId": "neet-set09-51",
    "chapterName": "Some Basic Concepts of Chemistry",
    "ncertRef": "NCERT 2026-27 (Some Basic Concepts of Chemistry)",
    "yearTag": "NEET PYQ",
    "format": "MCQ",
    "difficulty": "Tough",
    "prompt": "The number of water molecules present in 18 mL of pure liquid water at 4°C (density of water = 1.0 g/mL) is:",
    "options": [
      "6.022 × 10²³",
      "3.011 × 10²³",
      "1.204 × 10²⁴",
      "6.022 × 10²²"
    ],
    "correctIndex": 0,
    "solutionSteps": [
      "Mass of water = Volume × Density = 18 mL × 1.0 g/mL = 18 g.",
      "Molar mass of H₂O = 2(1) + 16 = 18 g/mol.",
      "Number of moles n = 18 g / 18 g/mol = 1 mol.",
      "Number of molecules = n × N_A = 1 × 6.022 × 10²³ = 6.022 × 10²³."
    ],
    "hinglishMentorNote": "18 mL water ka mass 18 g hota hai (kyunki density = 1 g/mL). 18 g water exactly 1 mole hota hai, jisme Avogadro number (6.022 × 10²³) molecules hote hain! Isliye Option (A) bilkul sahi answer hai.",
    "shortcutTrick": "18 mL = 18 g = 1 mol = 6.022 × 10²³ molecules."
  },
  {
    "id": "rp-neet09-q052",
    "track": "NEET",
    "subject": "Chemistry",
    "chapterId": "neet-set09-52",
    "chapterName": "Structure of Atom",
    "ncertRef": "NCERT 2026-27 (Structure of Atom)",
    "yearTag": "NEET PYQ",
    "format": "MCQ",
    "difficulty": "Easy",
    "prompt": "An electron is moving with a kinetic energy of 4.55 × 10⁻²⁵ J. The de Broglie wavelength associated with this electron is (taking m = 9.1 × 10⁻³¹ kg, h = 6.63 × 10⁻³⁴ J·s):",
    "options": [
      "7.28 × 10⁻⁷ m",
      "3.64 × 10⁻⁷ m",
      "1.45 × 10⁻⁶ m",
      "9.10 × 10⁻⁸ m"
    ],
    "correctIndex": 0,
    "solutionSteps": [
      "De Broglie wavelength λ = h / p = h / √(2·m·KE).",
      "p = √(2 × 9.1 × 10⁻³¹ × 4.55 × 10⁻²⁵) = √(82.81 × 10⁻⁵⁶) = 9.1 × 10⁻²⁸ kg·m/s.",
      "λ = (6.63 × 10⁻³⁴) / (9.1 × 10⁻²⁸) ≈ 7.28 × 10⁻⁷ m."
    ],
    "hinglishMentorNote": "λ = h / √(2m·KE). Values carefully substitute karo: p = 9.1×10⁻²⁸, toh λ = 6.63×10⁻³⁴ / 9.1×10⁻²⁸ = 7.28×10⁻⁷ m! Isliye Option (A) bilkul sahi answer hai.",
    "shortcutTrick": "λ = h / √(2m·E) = 7.28 × 10⁻⁷ m."
  },
  {
    "id": "rp-neet09-q053",
    "track": "NEET",
    "subject": "Chemistry",
    "chapterId": "neet-set09-53",
    "chapterName": "Classification of Elements and Periodicity in Properties",
    "ncertRef": "NCERT 2026-27 (Classification of Elements and Periodicity in Properties)",
    "yearTag": "NEET PYQ",
    "format": "MCQ",
    "difficulty": "Moderate",
    "prompt": "Which one of the following elements has the most negative (highest magnitude) electron gain enthalpy (Δ_eg H)?",
    "options": [
      "Chlorine (Cl)",
      "Fluorine (F)",
      "Bromine (Br)",
      "Iodine (I)"
    ],
    "correctIndex": 0,
    "solutionSteps": [
      "Halogens have large negative electron gain enthalpies.",
      "Although fluorine is more electronegative, its small compact 2p subshell suffers from significant inter-electronic repulsions.",
      "Chlorine's incoming electron enters the larger 3p subshell with less repulsion.",
      "Hence, Chlorine has the highest negative electron gain enthalpy (-349 kJ/mol vs -328 kJ/mol for F)."
    ],
    "hinglishMentorNote": "Exception Alert: Electron gain enthalpy chlorine ki fluorine se zyada negative hoti hai because fluorine ka 2p size bohot compact hai jisse inter-electronic repulsion hota hai! Isliye Option (A) bilkul sahi answer hai.",
    "shortcutTrick": "Negative Δ_eg H order: Cl > F > Br > I."
  },
  {
    "id": "rp-neet09-q054",
    "track": "NEET",
    "subject": "Chemistry",
    "chapterId": "neet-set09-54",
    "chapterName": "Chemical Bonding and Molecular Structure",
    "ncertRef": "NCERT 2026-27 (Chemical Bonding and Molecular Structure)",
    "yearTag": "NEET PYQ",
    "format": "MCQ",
    "difficulty": "Tough",
    "prompt": "The geometry and shape of sulfur tetrafluoride (SF₄) molecule according to VSEPR theory are respectively:",
    "options": [
      "Trigonal bipyramidal geometry and see-saw shape",
      "Octahedral geometry and square planar shape",
      "Tetrahedral geometry and tetrahedral shape",
      "Trigonal bipyramidal geometry and T-shaped"
    ],
    "correctIndex": 0,
    "solutionSteps": [
      "Valence electrons of S = 6.",
      "Number of bond pairs with F = 4, number of lone pairs = (6 - 4) / 2 = 1.",
      "Total steric number = 4 + 1 = 5 (sp³d hybridisation).",
      "Electron geometry is trigonal bipyramidal; with one equatorial lone pair, the molecular shape is see-saw."
    ],
    "hinglishMentorNote": "SF₄ mein steric number 5 (4 BP + 1 LP) hota hai. Lone pair equatorial position leta hai taaki repulsions minimum hon, shape see-saw banti hai! Isliye Option (A) bilkul sahi answer hai.",
    "shortcutTrick": "SF₄: 4 BP + 1 LP => sp³d => See-saw shape."
  },
  {
    "id": "rp-neet09-q055",
    "track": "NEET",
    "subject": "Chemistry",
    "chapterId": "neet-set09-55",
    "chapterName": "Chemical Thermodynamics",
    "ncertRef": "NCERT 2026-27 (Chemical Thermodynamics)",
    "yearTag": "NEET PYQ",
    "format": "MCQ",
    "difficulty": "Easy",
    "prompt": "For a process to be spontaneous at all temperatures, the required thermodynamic conditions are:",
    "options": [
      "ΔH < 0 (negative) and ΔS > 0 (positive)",
      "ΔH > 0 (positive) and ΔS < 0 (negative)",
      "ΔH > 0 (positive) and ΔS > 0 (positive)",
      "ΔH < 0 (negative) and ΔS < 0 (negative)"
    ],
    "correctIndex": 0,
    "solutionSteps": [
      "Gibbs-Helmholtz equation: ΔG = ΔH - T·ΔS.",
      "For spontaneity, ΔG must be negative (ΔG < 0).",
      "If ΔH < 0 (exothermic) and ΔS > 0 (entropy increases), then -T·ΔS is always negative.",
      "Thus, ΔG is negative at ALL temperatures, making the reaction unconditionally spontaneous."
    ],
    "hinglishMentorNote": "Spontaneous at ALL temperatures: ΔH negative (release heat) aur ΔS positive (randomness increase). ΔG = (-) - T(+) hamesha negative rahega! Isliye Option (A) bilkul sahi answer hai.",
    "shortcutTrick": "ΔH < 0 and ΔS > 0 => ΔG < 0 at all T."
  },
  {
    "id": "rp-neet09-q056",
    "track": "NEET",
    "subject": "Chemistry",
    "chapterId": "neet-set09-56",
    "chapterName": "Equilibrium",
    "ncertRef": "NCERT 2026-27 (Equilibrium)",
    "yearTag": "NEET PYQ",
    "format": "MCQ",
    "difficulty": "Moderate",
    "prompt": "The solubility product K_sp of barium sulfate (BaSO₄) is 1.0 × 10⁻¹⁰ at 298 K. The molar solubility of BaSO₄ in pure water is:",
    "options": [
      "1.0 × 10⁻⁵ mol/L",
      "1.0 × 10⁻¹⁰ mol/L",
      "2.0 × 10⁻⁵ mol/L",
      "1.0 × 10⁻⁸ mol/L"
    ],
    "correctIndex": 0,
    "solutionSteps": [
      "Dissociation equilibrium: BaSO₄(s) ⇌ Ba²⁺(aq) + SO₄²⁻(aq).",
      "If molar solubility is s, then [Ba²⁺] = s and [SO₄²⁻] = s.",
      "K_sp = [Ba²⁺][SO₄²⁻] = s².",
      "s = √(K_sp) = √(1.0 × 10⁻¹⁰) = 1.0 × 10⁻⁵ mol/L."
    ],
    "hinglishMentorNote": "AB type salt (BaSO₄) ke liye K_sp = s². Molar solubility s = √(K_sp) = √(10⁻¹⁰) = 1.0 × 10⁻⁵ mol/L! Isliye Option (A) bilkul sahi answer hai.",
    "shortcutTrick": "s = √(K_sp) = √(10⁻¹⁰) = 10⁻⁵ M."
  },
  {
    "id": "rp-neet09-q057",
    "track": "NEET",
    "subject": "Chemistry",
    "chapterId": "neet-set09-57",
    "chapterName": "Redox Reactions",
    "ncertRef": "NCERT 2026-27 (Redox Reactions)",
    "yearTag": "NEET PYQ",
    "format": "MCQ",
    "difficulty": "Tough",
    "prompt": "The oxidation state of chromium in dichromate anion (Cr₂O₇²⁻) is:",
    "options": [
      "+6",
      "+3",
      "+4",
      "+7"
    ],
    "correctIndex": 0,
    "solutionSteps": [
      "Let the oxidation state of Cr be x.",
      "Each oxygen atom has oxidation state -2.",
      "2x + 7(-2) = -2 => 2x - 14 = -2 => 2x = +12 => x = +6.",
      "Hence, the oxidation state of Cr is +6."
    ],
    "hinglishMentorNote": "Cr₂O₇²⁻ mein Cr ka oxidation number: 2x - 14 = -2 => 2x = 12 => x = +6. CrO₄²⁻ mein bhi +6 hota hai! Isliye Option (A) bilkul sahi answer hai.",
    "shortcutTrick": "2x - 14 = -2 => x = +6."
  },
  {
    "id": "rp-neet09-q058",
    "track": "NEET",
    "subject": "Chemistry",
    "chapterId": "neet-set09-58",
    "chapterName": "Solutions",
    "ncertRef": "NCERT 2026-27 (Solutions)",
    "yearTag": "NEET PYQ",
    "format": "MCQ",
    "difficulty": "Easy",
    "prompt": "The freezing point depression constant K_f for water is 1.86 K·kg/mol. When 0.1 mol of a non-volatile, non-electrolyte solute is dissolved in 500 g of water, the freezing point depression ΔT_f is:",
    "options": [
      "0.372 K",
      "0.186 K",
      "0.744 K",
      "1.86 K"
    ],
    "correctIndex": 0,
    "solutionSteps": [
      "Molality of solution m = (moles of solute) / (mass of solvent in kg).",
      "m = 0.1 mol / 0.5 kg = 0.2 mol/kg.",
      "Depression in freezing point: ΔT_f = K_f · m.",
      "ΔT_f = 1.86 K·kg/mol × 0.2 mol/kg = 0.372 K."
    ],
    "hinglishMentorNote": "Molality m = 0.1 / 0.5 = 0.2 m. ΔT_f = K_f × m = 1.86 × 0.2 = 0.372 K! Isliye Option (A) bilkul sahi answer hai.",
    "shortcutTrick": "ΔT_f = 1.86 × (0.1/0.5) = 1.86 × 0.2 = 0.372 K."
  },
  {
    "id": "rp-neet09-q059",
    "track": "NEET",
    "subject": "Chemistry",
    "chapterId": "neet-set09-59",
    "chapterName": "Electrochemistry",
    "ncertRef": "NCERT 2026-27 (Electrochemistry)",
    "yearTag": "NEET PYQ",
    "format": "MCQ",
    "difficulty": "Moderate",
    "prompt": "According to Kohlrausch's Law of independent migration of ions, the limiting molar conductivity of an electrolyte A_x B_y is given by:",
    "options": [
      "x · λ°(Aʸ⁺) + y · λ°(Bˣ⁻)",
      "x · λ°(Aʸ⁺) - y · λ°(Bˣ⁻)",
      "λ°(Aʸ⁺) + λ°(Bˣ⁻)",
      "[λ°(Aʸ⁺) + λ°(Bˣ⁻)] / (x + y)"
    ],
    "correctIndex": 0,
    "solutionSteps": [
      "Kohlrausch's law states that limiting molar conductivity of an electrolyte can be represented as the sum of the individual contributions of the anion and cation of the electrolyte.",
      "Λ°_m(A_x B_y) = x · λ°(Aʸ⁺) + y · λ°(Bˣ⁻).",
      "For example, Λ°_m(Al₂(SO₄)₃) = 2 · λ°(Al³⁺) + 3 · λ°(SO₄²⁻)."
    ],
    "hinglishMentorNote": "Kohlrausch law mein stoichiometric coefficients se multiply karke individual ionic conductivities ko add karte hain! Isliye Option (A) bilkul sahi answer hai.",
    "shortcutTrick": "Λ°_m = x · λ°(+) + y · λ°(-)."
  },
  {
    "id": "rp-neet09-q060",
    "track": "NEET",
    "subject": "Chemistry",
    "chapterId": "neet-set09-60",
    "chapterName": "Chemical Kinetics",
    "ncertRef": "NCERT 2026-27 (Chemical Kinetics)",
    "yearTag": "NEET PYQ",
    "format": "MCQ",
    "difficulty": "Tough",
    "prompt": "For a zero-order chemical reaction A → products, the half-life period (t₁/₂) is directly proportional to:",
    "options": [
      "Initial concentration [A]₀",
      "1 / [A]₀",
      "[A]₀²",
      "Independent of [A]₀"
    ],
    "correctIndex": 0,
    "solutionSteps": [
      "Integrated rate equation for a zero-order reaction: [A] = [A]₀ - k·t.",
      "At half-life t = t₁/₂, [A] = [A]₀ / 2.",
      "[A]₀ / 2 = [A]₀ - k·t₁/₂ => k·t₁/₂ = [A]₀ / 2 => t₁/₂ = [A]₀ / (2k).",
      "Thus, the half-life of a zero-order reaction is directly proportional to the initial concentration of reactant [A]₀."
    ],
    "hinglishMentorNote": "Zero order reaction mein t₁/₂ = [A]₀ / 2k hota hai, yani initial concentration ke directly proportional! Jabki first order mein t₁/₂ initial concentration se independent hota hai. Isliye Option (A) bilkul sahi answer hai.",
    "shortcutTrick": "Zero order t₁/₂ = [A]₀ / (2k) ∝ [A]₀."
  },
  {
    "id": "rp-neet09-q061",
    "track": "NEET",
    "subject": "Chemistry",
    "chapterId": "neet-set09-61",
    "chapterName": "The d- and f-Block Elements",
    "ncertRef": "NCERT 2026-27 (The d- and f-Block Elements)",
    "yearTag": "NEET PYQ",
    "format": "MCQ",
    "difficulty": "Easy",
    "prompt": "The gradual decrease in atomic and ionic radii across the 14 lanthanoid elements (from La to Lu), known as lanthanoid contraction, is caused by:",
    "options": [
      "Imperfect shielding of 4f electrons by each other",
      "Strong shielding effect of 5d electrons",
      "Relativistic contraction of 6s orbital",
      "Decrease in nuclear charge"
    ],
    "correctIndex": 0,
    "solutionSteps": [
      "In the lanthanoid series, incoming electrons enter the inner 4f subshell.",
      "The 4f orbitals have a highly diffused spatial shape and exert poor (imperfect) shielding on outer valence electrons.",
      "Consequently, effective nuclear charge increases steadily across the series, pulling electrons closer and causing contraction in size."
    ],
    "hinglishMentorNote": "Lanthanoid contraction ka main reason: 4f electrons ka poor shielding effect, jisse outer electrons par effective nuclear charge badh jata hai! Isliye Option (A) bilkul sahi answer hai.",
    "shortcutTrick": "Lanthanoid contraction = Poor shielding of 4f electrons."
  },
  {
    "id": "rp-neet09-q062",
    "track": "NEET",
    "subject": "Chemistry",
    "chapterId": "neet-set09-62",
    "chapterName": "Coordination Compounds",
    "ncertRef": "NCERT 2026-27 (Coordination Compounds)",
    "yearTag": "NEET PYQ",
    "format": "MCQ",
    "difficulty": "Moderate",
    "prompt": "According to Crystal Field Theory (CFT), in an octahedral coordination entity, the crystal field splitting of five degenerate d-orbitals produces:",
    "options": [
      "Three lower energy t₂_g orbitals and two higher energy e_g orbitals",
      "Two lower energy e_g orbitals and three higher energy t₂_g orbitals",
      "Four lower energy orbitals and one higher energy orbital",
      "Five orbitals with identical energy"
    ],
    "correctIndex": 0,
    "solutionSteps": [
      "In an octahedral crystal field, six ligands approach along the x, y, and z axes.",
      "The axial orbitals (d_x²-y² and d_z²) experience greater electrostatic repulsion and are raised in energy to form the e_g set.",
      "The non-axial orbitals (d_xy, d_yz, d_zx) lie between the axes, experience less repulsion, and are lowered in energy to form the t₂_g set (stabilized by -0.4 Δ_o)."
    ],
    "hinglishMentorNote": "Octahedral mein ligands axes se aate hain, isliye d_x²-y² aur d_z² (e_g) upar chale jate hain aur t₂_g neeche rehte hain! Isliye Option (A) bilkul sahi answer hai.",
    "shortcutTrick": "Octahedral splitting: lower t₂_g (3 orbitals), higher e_g (2 orbitals)."
  },
  {
    "id": "rp-neet09-q063",
    "track": "NEET",
    "subject": "Chemistry",
    "chapterId": "neet-set09-63",
    "chapterName": "Haloalkanes and Haloarenes",
    "ncertRef": "NCERT 2026-27 (Haloalkanes and Haloarenes)",
    "yearTag": "NEET PYQ",
    "format": "MCQ",
    "difficulty": "Tough",
    "prompt": "The reaction of an optically active haloalkane via bimolecular nucleophilic substitution (S_N2 mechanism) proceeds with:",
    "options": [
      "Complete inversion of configuration (Walden inversion)",
      "Complete retention of configuration",
      "Racemisation (50% retention + 50% inversion)",
      "Loss of optical activity through elimination"
    ],
    "correctIndex": 0,
    "solutionSteps": [
      "In the S_N2 mechanism, the nucleophile attacks from the backside directly opposite to the leaving group in a single concerted step.",
      "This simultaneous bond breaking and bond forming leads to complete inversion of configuration, known as Walden inversion (umbrella turn).",
      "In S_N1, a planar carbocation intermediate gives racemisation."
    ],
    "hinglishMentorNote": "S_N2 = Backside attack = 100% Inversion of configuration (Walden Inversion). S_N1 = Carbocation = Racemisation! Isliye Option (A) bilkul sahi answer hai.",
    "shortcutTrick": "S_N2 => 100% Inversion (Walden)."
  },
  {
    "id": "rp-neet09-q064",
    "track": "NEET",
    "subject": "Chemistry",
    "chapterId": "neet-set09-64",
    "chapterName": "Alcohols, Phenols and Ethers",
    "ncertRef": "NCERT 2026-27 (Alcohols, Phenols and Ethers)",
    "yearTag": "NEET PYQ",
    "format": "MCQ",
    "difficulty": "Easy",
    "prompt": "When phenol is treated with chloroform (CHCl₃) in the presence of aqueous NaOH at 340 K followed by acidification, the major product formed is:",
    "options": [
      "Salicylaldehyde (2-hydroxybenzaldehyde)",
      "Salicylic acid (2-hydroxybenzoic acid)",
      "Benzaldehyde",
      "o-cresol"
    ],
    "correctIndex": 0,
    "solutionSteps": [
      "This reaction is the classic Reimer-Tiemann Reaction.",
      "Electrophile involved is dichlorocarbene (:CCl₂), formed in situ from CHCl₃ and OH⁻.",
      "Attack of :CCl₂ on sodium phenoxide followed by hydrolysis yields salicylaldehyde (o-hydroxybenzaldehyde) as the major product."
    ],
    "hinglishMentorNote": "Reimer-Tiemann reaction: Phenol + CHCl₃ + NaOH => Salicylaldehyde. Electrophile = Dichlorocarbene (:CCl₂)! Agar CCl₄ use karein toh Salicylic acid banta hai. Isliye Option (A) bilkul sahi answer hai.",
    "shortcutTrick": "Phenol + CHCl₃ + NaOH => Salicylaldehyde (Reimer-Tiemann)."
  },
  {
    "id": "rp-neet09-q065",
    "track": "NEET",
    "subject": "Chemistry",
    "chapterId": "neet-set09-65",
    "chapterName": "Aldehydes, Ketones and Carboxylic Acids",
    "ncertRef": "NCERT 2026-27 (Aldehydes, Ketones and Carboxylic Acids)",
    "yearTag": "NEET PYQ",
    "format": "MCQ",
    "difficulty": "Moderate",
    "prompt": "Which one of the following carbonyl compounds undergoes Cannizzaro reaction when treated with concentrated aqueous sodium hydroxide?",
    "options": [
      "Formaldehyde (HCHO)",
      "Acetaldehyde (CH₃CHO)",
      "Acetone (CH₃COCH₃)",
      "Propionaldehyde (CH₃CH₂CHO)"
    ],
    "correctIndex": 0,
    "solutionSteps": [
      "Cannizzaro reaction is shown by aldehydes lacking α-hydrogen atoms.",
      "Formaldehyde (HCHO) and Benzaldehyde (C₆H₅CHO) have no α-hydrogen atoms.",
      "Under concentrated alkali, HCHO undergoes disproportionation (self oxidation-reduction) to form methanol (CH₃OH) and sodium formate (HCOONa).",
      "Compounds with α-hydrogen (CH₃CHO) undergo Aldol condensation."
    ],
    "hinglishMentorNote": "Cannizzaro Reaction ka Golden Rule: No α-Hydrogen! HCHO aur Benzaldehyde mein alpha-H nahi hota, isliye Cannizzaro dete hain. Isliye Option (A) bilkul sahi answer hai.",
    "shortcutTrick": "No α-H => Cannizzaro (HCHO, Benzaldehyde)."
  },
  {
    "id": "rp-neet09-q066",
    "track": "NEET",
    "subject": "Chemistry",
    "chapterId": "neet-set09-66",
    "chapterName": "Amines",
    "ncertRef": "NCERT 2026-27 (Amines)",
    "yearTag": "NEET PYQ",
    "format": "MCQ",
    "difficulty": "Tough",
    "prompt": "When propanamide (CH₃CH₂CONH₂) is treated with bromine (Br₂) in the presence of ethanolic KOH (Hoffmann bromamide degradation), the primary amine formed is:",
    "options": [
      "Ethanamine (CH₃CH₂NH₂)",
      "Propanamine (CH₃CH₂CH₂NH₂)",
      "Methanamine (CH₃NH₂)",
      "Butanamine (CH₃CH₂CH₂CH₂NH₂)"
    ],
    "correctIndex": 0,
    "solutionSteps": [
      "Hoffmann bromamide degradation reaction converts an amide into a primary amine containing ONE LESS carbon atom than the parent amide:",
      "R-CONH₂ + Br₂ + 4KOH → R-NH₂ + K₂CO₃ + 2KBr + 2H₂O.",
      "Here, propanamide (3 carbons) loses its carbonyl carbon and forms ethanamine (2 carbons: CH₃CH₂NH₂)."
    ],
    "hinglishMentorNote": "Hoffmann Bromamide reaction carbon chain ko ek carbon se chhota kar deti hai! Propanamide (3C) se banega Ethanamine (2C). Isliye Option (A) bilkul sahi answer hai.",
    "shortcutTrick": "Amide → Amine with one less carbon: Propanamide (3C) → Ethanamine (2C)."
  },
  {
    "id": "rp-neet09-q067",
    "track": "NEET",
    "subject": "Chemistry",
    "chapterId": "neet-set09-67",
    "chapterName": "Biomolecules",
    "ncertRef": "NCERT 2026-27 (Biomolecules)",
    "yearTag": "NEET PYQ",
    "format": "MCQ",
    "difficulty": "Easy",
    "prompt": "Sucrose is a non-reducing disaccharide because the glycosidic linkage between glucose and fructose involves:",
    "options": [
      "C-1 of α-D-glucose and C-2 of β-D-fructose",
      "C-1 of α-D-glucose and C-4 of β-D-fructose",
      "C-1 of α-D-glucose and C-6 of β-D-fructose",
      "C-2 of α-D-glucose and C-1 of β-D-fructose"
    ],
    "correctIndex": 0,
    "solutionSteps": [
      "In sucrose, the reducing groups (hemiacetal/hemiketal groups) of both monosaccharide units are tied up in the glycosidic bond.",
      "Specifically, the linkage is between C-1 of α-D-glucose and C-2 of β-D-fructose.",
      "Since neither anomeric carbon has a free aldehyde or ketone group, sucrose cannot reduce Fehling's solution or Tollens' reagent and is non-reducing."
    ],
    "hinglishMentorNote": "Sucrose non-reducing sugar hai kyunki glucose ka C-1 aur fructose ka C-2 dono anomeric carbons aapas mein linked hote hain, koi free -CHO ya >C=O group nahi bachta! Isliye Option (A) bilkul sahi answer hai.",
    "shortcutTrick": "Sucrose linkage: C1(α-Glc) - C2(β-Fru) => Non-reducing."
  },
  {
    "id": "rp-neet09-q068",
    "track": "NEET",
    "subject": "Chemistry",
    "chapterId": "neet-set09-68",
    "chapterName": "Structure of Atom",
    "ncertRef": "NCERT 2026-27 (Structure of Atom)",
    "yearTag": "NEET PYQ",
    "format": "MCQ",
    "difficulty": "Moderate",
    "prompt": "The total number of radial nodes present in a 3p orbital of an atom is:",
    "options": [
      "1",
      "2",
      "0",
      "3"
    ],
    "correctIndex": 0,
    "solutionSteps": [
      "Number of radial nodes = n - l - 1.",
      "For a 3p orbital, principal quantum number n = 3, azimuthal quantum number l = 1.",
      "Radial nodes = 3 - 1 - 1 = 1.",
      "Angular nodes = l = 1; Total nodes = n - 1 = 2."
    ],
    "hinglishMentorNote": "Radial nodes = n - l - 1. 3p ke liye n=3, l=1 => 3 - 1 - 1 = 1 node! Isliye Option (A) bilkul sahi answer hai.",
    "shortcutTrick": "Radial nodes = n - l - 1 = 3 - 1 - 1 = 1."
  },
  {
    "id": "rp-neet09-q069",
    "track": "NEET",
    "subject": "Chemistry",
    "chapterId": "neet-set09-69",
    "chapterName": "Chemical Bonding and Molecular Structure",
    "ncertRef": "NCERT 2026-27 (Chemical Bonding and Molecular Structure)",
    "yearTag": "NEET PYQ",
    "format": "MCQ",
    "difficulty": "Tough",
    "prompt": "Which one of the following molecules possesses a permanent non-zero dipole moment?",
    "options": [
      "NH₃",
      "BF₃",
      "CCl₄",
      "CO₂"
    ],
    "correctIndex": 0,
    "solutionSteps": [
      "BF₃ is planar trigonal (120° bond angles) => net μ = 0.",
      "CCl₄ is regular tetrahedral => bond dipoles cancel, net μ = 0.",
      "CO₂ is linear (O=C=O) => opposite bond dipoles cancel, net μ = 0.",
      "NH₃ has trigonal pyramidal geometry with a lone pair. The orbital dipole of the lone pair reinforces the N-H bond dipoles, giving a large net dipole moment (μ = 1.47 D)."
    ],
    "hinglishMentorNote": "BF₃, CCl₄ aur CO₂ symmetrical geometry ki wajah se non-polar (μ = 0) hote hain. NH₃ pyramidal hota hai jisme lone pair dipole moment badha deta hai (μ ≠ 0)! Isliye Option (A) bilkul sahi answer hai.",
    "shortcutTrick": "NH₃ is polar (μ ≠ 0); BF₃, CCl₄, CO₂ have μ = 0."
  },
  {
    "id": "rp-neet09-q070",
    "track": "NEET",
    "subject": "Chemistry",
    "chapterId": "neet-set09-70",
    "chapterName": "Chemical Thermodynamics",
    "ncertRef": "NCERT 2026-27 (Chemical Thermodynamics)",
    "yearTag": "NEET PYQ",
    "format": "MCQ",
    "difficulty": "Easy",
    "prompt": "Standard enthalpy of formation (Δ_f H°) is taken as zero by convention for which of the following substances at 298 K and 1 bar?",
    "options": [
      "O₂(g)",
      "O₃(g)",
      "H₂O(l)",
      "CO₂(g)"
    ],
    "correctIndex": 0,
    "solutionSteps": [
      "By IUPAC convention, the standard enthalpy of formation (Δ_f H°) of an element in its most stable reference form (standard state) is assigned a value of zero.",
      "For oxygen, dioxygen gas O₂(g) is the stable reference state at 298 K, so Δ_f H°(O₂) = 0.",
      "Ozone O₃(g), liquid water, and CO₂ have non-zero enthalpies of formation."
    ],
    "hinglishMentorNote": "Elements ke standard reference state ka Δ_f H° hamesha ZERO mana jata hai, jaise O₂(g), C(graphite), H₂(g), Br₂(l)! Isliye Option (A) bilkul sahi answer hai.",
    "shortcutTrick": "Δ_f H° = 0 for pure element in standard state: O₂(g)."
  },
  {
    "id": "rp-neet09-q071",
    "track": "NEET",
    "subject": "Chemistry",
    "chapterId": "neet-set09-71",
    "chapterName": "Equilibrium",
    "ncertRef": "NCERT 2026-27 (Equilibrium)",
    "yearTag": "NEET PYQ",
    "format": "MCQ",
    "difficulty": "Moderate",
    "prompt": "The pH of a buffer solution consisting of 0.1 M CH₃COOH and 0.1 M CH₃COONa (where pK_a of acetic acid is 4.74) is:",
    "options": [
      "4.74",
      "5.74",
      "3.74",
      "7.00"
    ],
    "correctIndex": 0,
    "solutionSteps": [
      "According to Henderson-Hasselbalch equation for an acidic buffer:",
      "pH = pK_a + log([Salt] / [Acid]).",
      "Given: [Salt] = [CH₃COONa] = 0.1 M, [Acid] = [CH₃COOH] = 0.1 M.",
      "pH = 4.74 + log(0.1 / 0.1) = 4.74 + log(1) = 4.74 + 0 = 4.74."
    ],
    "hinglishMentorNote": "Jab salt aur acid ki concentration barabar hoti hai, toh log(1) = 0 ho jata hai, aur pH = pK_a ban jata hai! Isliye Option (A) bilkul sahi answer hai.",
    "shortcutTrick": "[Salt] = [Acid] => pH = pK_a = 4.74."
  },
  {
    "id": "rp-neet09-q072",
    "track": "NEET",
    "subject": "Chemistry",
    "chapterId": "neet-set09-72",
    "chapterName": "Redox Reactions",
    "ncertRef": "NCERT 2026-27 (Redox Reactions)",
    "yearTag": "NEET PYQ",
    "format": "MCQ",
    "difficulty": "Tough",
    "prompt": "In the redox reaction: MnO₄⁻ + 5Fe²⁺ + 8H⁺ → Mn²⁺ + 5Fe³⁺ + 4H₂O, the equivalent weight of KMnO₄ in acidic medium (molecular weight M) is:",
    "options": [
      "M / 5",
      "M / 3",
      "M / 1",
      "M / 6"
    ],
    "correctIndex": 0,
    "solutionSteps": [
      "In acidic medium, permanganate ion undergoes reduction: MnO₄⁻ + 8H⁺ + 5e⁻ → Mn²⁺ + 4H₂O.",
      "Oxidation state of Mn changes from +7 to +2, involving a transfer of 5 electrons.",
      "n-factor (valency factor) of KMnO₄ in acidic medium = 5.",
      "Equivalent weight = Molecular weight / n-factor = M / 5."
    ],
    "hinglishMentorNote": "KMnO₄ ka n-factor acidic medium mein 5 (Mn⁺⁷ → Mn⁺²), neutral/faintly alkaline mein 3 (Mn⁺⁴), aur strongly alkaline mein 1 hota hai. Mnemonic: BAN (1, 3, 5)! Isliye Option (A) bilkul sahi answer hai.",
    "shortcutTrick": "Acidic medium KMnO₄ => n = 5 => Eq. wt = M / 5."
  },
  {
    "id": "rp-neet09-q073",
    "track": "NEET",
    "subject": "Chemistry",
    "chapterId": "neet-set09-73",
    "chapterName": "Solutions",
    "ncertRef": "NCERT 2026-27 (Solutions)",
    "yearTag": "NEET PYQ",
    "format": "MCQ",
    "difficulty": "Easy",
    "prompt": "An azeotropic mixture of two liquids boils at a lower temperature than either of its components when the solution exhibits:",
    "options": [
      "Large positive deviation from Raoult's law",
      "Large negative deviation from Raoult's law",
      "Ideal behaviour",
      "Zero vapour pressure"
    ],
    "correctIndex": 0,
    "solutionSteps": [
      "Minimum boiling azeotropes are formed by solutions that show large positive deviations from Raoult's law (e.g., ethanol + water).",
      "Positive deviation means higher vapour pressure than expected; higher vapour pressure reaches atmospheric pressure at a lower boiling point.",
      "Maximum boiling azeotropes (e.g., HNO₃ + water) show large negative deviations."
    ],
    "hinglishMentorNote": "Positive deviation = High vapour pressure = Minimum boiling azeotrope! Negative deviation = Low vapour pressure = Maximum boiling azeotrope. Isliye Option (A) bilkul sahi answer hai.",
    "shortcutTrick": "Minimum boiling azeotrope = Large positive deviation from Raoult's law."
  },
  {
    "id": "rp-neet09-q074",
    "track": "NEET",
    "subject": "Chemistry",
    "chapterId": "neet-set09-74",
    "chapterName": "Electrochemistry",
    "ncertRef": "NCERT 2026-27 (Electrochemistry)",
    "yearTag": "NEET PYQ",
    "format": "MCQ",
    "difficulty": "Moderate",
    "prompt": "In a hydrogen-oxygen fuel cell, the chemical reaction occurring at the anode is:",
    "options": [
      "2H₂(g) + 4OH⁻(aq) → 4H₂O(l) + 4e⁻",
      "O₂(g) + 2H₂O(l) + 4e⁻ → 4OH⁻(aq)",
      "H⁺(aq) + e⁻ → (1/2) H₂(g)",
      "4OH⁻(aq) → O₂(g) + 2H₂O(l) + 4e⁻"
    ],
    "correctIndex": 0,
    "solutionSteps": [
      "In the H₂-O₂ fuel cell with alkaline electrolyte (aqueous KOH):",
      "Anode (oxidation of fuel H₂): 2H₂(g) + 4OH⁻(aq) → 4H₂O(l) + 4e⁻.",
      "Cathode (reduction of oxidant O₂): O₂(g) + 2H₂O(l) + 4e⁻ → 4OH⁻(aq).",
      "Overall reaction: 2H₂(g) + O₂(g) → 2H₂O(l) (thermodynamic efficiency ~70%)."
    ],
    "hinglishMentorNote": "Fuel cell mein fuel (H₂) anode pe jaata hai aur oxidise hota hai: 2H₂ + 4OH⁻ → 4H₂O + 4e⁻. Cathode pe oxygen reduce hoti hai! Isliye Option (A) bilkul sahi answer hai.",
    "shortcutTrick": "Fuel cell Anode: 2H₂ + 4OH⁻ → 4H₂O + 4e⁻."
  },
  {
    "id": "rp-neet09-q075",
    "track": "NEET",
    "subject": "Chemistry",
    "chapterId": "neet-set09-75",
    "chapterName": "Chemical Kinetics",
    "ncertRef": "NCERT 2026-27 (Chemical Kinetics)",
    "yearTag": "NEET PYQ",
    "format": "MCQ",
    "difficulty": "Tough",
    "prompt": "The rate constant k of a reaction is given by the Arrhenius equation k = A · e^(-E_a / RT). A plot of ln(k) versus 1/T yields a straight line with slope equal to:",
    "options": [
      "-E_a / R",
      "-E_a / (2.303 R)",
      "+E_a / R",
      "-E_a"
    ],
    "correctIndex": 0,
    "solutionSteps": [
      "Taking natural logarithm of Arrhenius equation: ln(k) = ln(A) - (E_a / R) · (1/T).",
      "Comparing with straight line equation y = mx + c (where y = ln(k), x = 1/T):",
      "Slope m = -E_a / R.",
      "If log₁₀(k) is plotted versus 1/T, the slope is -E_a / (2.303 R)."
    ],
    "hinglishMentorNote": "ln(k) vs 1/T ka slope = -E_a / R hota hai. Jab log₁₀(k) vs 1/T ho, tab -E_a / 2.303R hota hai! Isliye Option (A) bilkul sahi answer hai.",
    "shortcutTrick": "ln(k) vs 1/T slope = -E_a / R."
  },
  {
    "id": "rp-neet09-q076",
    "track": "NEET",
    "subject": "Chemistry",
    "chapterId": "neet-set09-76",
    "chapterName": "The d- and f-Block Elements",
    "ncertRef": "NCERT 2026-27 (The d- and f-Block Elements)",
    "yearTag": "NEET PYQ",
    "format": "MCQ",
    "difficulty": "Easy",
    "prompt": "Which of the following transition metal oxoanions displays an intense dark purple colour due to charge transfer rather than d-d transition?",
    "options": [
      "KMnO₄ (MnO₄⁻)",
      "K₂CrO₄ (CrO₄²⁻)",
      "K₂Cr₂O₇ (Cr₂O₇²⁻)",
      "[Ti(H₂O)₆]³⁺"
    ],
    "correctIndex": 0,
    "solutionSteps": [
      "In KMnO₄, the central manganese atom is in +7 oxidation state with d⁰ electronic configuration (no d-electrons).",
      "Since there are no d-electrons, d-d transition is impossible.",
      "The intense purple colour arises due to Ligand-to-Metal Charge Transfer (LMCT), where an electron is momentarily transferred from oxygen 2p orbital to manganese 3d orbital upon absorption of green-yellow light."
    ],
    "hinglishMentorNote": "MnO₄⁻ mein Mn⁺⁷ d⁰ configuration mein hota hai (koi d electron nahi), fir bhi dark purple dikhta hai because of LMCT (Ligand to Metal Charge Transfer)! Isliye Option (A) bilkul sahi answer hai.",
    "shortcutTrick": "KMnO₄ color = Ligand to Metal Charge Transfer (LMCT)."
  },
  {
    "id": "rp-neet09-q077",
    "track": "NEET",
    "subject": "Chemistry",
    "chapterId": "neet-set09-77",
    "chapterName": "Coordination Compounds",
    "ncertRef": "NCERT 2026-27 (Coordination Compounds)",
    "yearTag": "NEET PYQ",
    "format": "MCQ",
    "difficulty": "Moderate",
    "prompt": "The type of isomerism displayed by the pair of coordination complexes [Co(NH₃)₅(SO₄)]Br and [Co(NH₃)₅Br]SO₄ is:",
    "options": [
      "Ionisation isomerism",
      "Linkage isomerism",
      "Coordination isomerism",
      "Hydrate isomerism"
    ],
    "correctIndex": 0,
    "solutionSteps": [
      "Ionisation isomerism occurs when counter-ions in the coordination compound act as potential ligands, exchanging positions with ligands inside the coordination sphere.",
      "[Co(NH₃)₅(SO₄)]Br gives a precipitate of AgBr with AgNO₃ (contains free Br⁻).",
      "[Co(NH₃)₅Br]SO₄ gives a precipitate of BaSO₄ with BaCl₂ (contains free SO₄²⁻).",
      "Since different ions are released in solution, this is ionisation isomerism."
    ],
    "hinglishMentorNote": "Coordination sphere ke andar aur bahar ke ions exchange hote hain (SO₄²⁻ andar, Br⁻ bahar vs Br⁻ andar, SO₄²⁻ bahar), isko Ionisation Isomerism kehte hain! Isliye Option (A) bilkul sahi answer hai.",
    "shortcutTrick": "Exchange of ions inside/outside sphere = Ionisation isomerism."
  },
  {
    "id": "rp-neet09-q078",
    "track": "NEET",
    "subject": "Chemistry",
    "chapterId": "neet-set09-78",
    "chapterName": "Haloalkanes and Haloarenes",
    "ncertRef": "NCERT 2026-27 (Haloalkanes and Haloarenes)",
    "yearTag": "NEET PYQ",
    "format": "MCQ",
    "difficulty": "Tough",
    "prompt": "When chlorobenzene is heated with chloromethane in the presence of sodium metal in dry ether (Wurtz-Fittig reaction), the major product obtained is:",
    "options": [
      "Toluene (methylbenzene)",
      "Biphenyl (diphenyl)",
      "Ethane",
      "Benzene"
    ],
    "correctIndex": 0,
    "solutionSteps": [
      "The Wurtz-Fittig reaction is the coupling of an aryl halide and an alkyl halide with sodium metal in dry ether:",
      "C₆H₅-Cl + 2Na + Cl-CH₃ → C₆H₅-CH₃ (Toluene) + 2NaCl.",
      "Fittig reaction uses two aryl halides to form diphenyl; Wurtz reaction uses two alkyl halides."
    ],
    "hinglishMentorNote": "Aryl halide + Alkyl halide + Na in dry ether = Wurtz-Fittig! Chlorobenzene + CH₃Cl + Na = Toluene! Isliye Option (A) bilkul sahi answer hai.",
    "shortcutTrick": "Wurtz-Fittig: C₆H₅Cl + CH₃Cl + 2Na => C₆H₅CH₃ (Toluene)."
  },
  {
    "id": "rp-neet09-q079",
    "track": "NEET",
    "subject": "Chemistry",
    "chapterId": "neet-set09-79",
    "chapterName": "Alcohols, Phenols and Ethers",
    "ncertRef": "NCERT 2026-27 (Alcohols, Phenols and Ethers)",
    "yearTag": "NEET PYQ",
    "format": "MCQ",
    "difficulty": "Easy",
    "prompt": "The reaction of sodium phenoxide with carbon dioxide (CO₂) at 400 K under 4-7 atm pressure followed by acidification (Kolbe's reaction) yields:",
    "options": [
      "Salicylic acid (2-hydroxybenzoic acid)",
      "Salicylaldehyde",
      "Benzoic acid",
      "Picric acid"
    ],
    "correctIndex": 0,
    "solutionSteps": [
      "In Kolbe's reaction, sodium phenoxide undergoes electrophilic aromatic substitution with weak electrophile CO₂.",
      "Carboxylation occurs primarily at the ortho position due to chelation stabilization.",
      "Acidification produces 2-hydroxybenzoic acid, commonly known as salicylic acid (starting material for aspirin)."
    ],
    "hinglishMentorNote": "Kolbe's Reaction: Phenoxide + CO₂ + H⁺ => Salicylic acid! Reimer-Tiemann mein aldehyde banta hai, Kolbe mein carboxylic acid banta hai. Isliye Option (A) bilkul sahi answer hai.",
    "shortcutTrick": "Kolbe: Phenol + CO₂ => Salicylic acid."
  },
  {
    "id": "rp-neet09-q080",
    "track": "NEET",
    "subject": "Chemistry",
    "chapterId": "neet-set09-80",
    "chapterName": "Aldehydes, Ketones and Carboxylic Acids",
    "ncertRef": "NCERT 2026-27 (Aldehydes, Ketones and Carboxylic Acids)",
    "yearTag": "NEET PYQ",
    "format": "MCQ",
    "difficulty": "Moderate",
    "prompt": "The reduction of an aldehyde or ketone to the corresponding hydrocarbon using zinc amalgam (Zn-Hg) and concentrated hydrochloric acid is known as:",
    "options": [
      "Clemmensen reduction",
      "Wolff-Kishner reduction",
      "Rosenmund reduction",
      "Stephen reduction"
    ],
    "correctIndex": 0,
    "solutionSteps": [
      "Clemmensen reduction reduces carbonyl groups (>C=O) of aldehydes and ketones directly to methylene groups (>CH₂):",
      ">C=O + Zn-Hg / conc. HCl → >CH₂ + H₂O.",
      "Wolff-Kishner reduction achieves the same conversion using hydrazine (NH₂NH₂) and strong base (KOH) in ethylene glycol."
    ],
    "hinglishMentorNote": "Acidic medium mein Zn-Hg / HCl = Clemmensen reduction! Basic medium mein NH₂NH₂ / KOH = Wolff-Kishner reduction. Dono >C=O ko >CH₂ banate hain. Isliye Option (A) bilkul sahi answer hai.",
    "shortcutTrick": ">C=O + Zn-Hg/HCl => >CH₂ (Clemmensen reduction)."
  },
  {
    "id": "rp-neet09-q081",
    "track": "NEET",
    "subject": "Chemistry",
    "chapterId": "neet-set09-81",
    "chapterName": "Amines",
    "ncertRef": "NCERT 2026-27 (Amines)",
    "yearTag": "NEET PYQ",
    "format": "MCQ",
    "difficulty": "Tough",
    "prompt": "Aniline reacts with nitrous acid (NaNO₂ + dil. HCl) at 273-278 K (0-5°C) to form benzene diazonium chloride. When treated with cuprous chloride (Cu₂Cl₂ / HCl), chlorobenzene is formed. This reaction is known as:",
    "options": [
      "Sandmeyer reaction",
      "Gattermann reaction",
      "Finkelstein reaction",
      "Swarts reaction"
    ],
    "correctIndex": 0,
    "solutionSteps": [
      "Diazotisation: Primary aromatic amine (aniline) + NaNO₂ + 2HCl (0-5°C) → C₆H₅N₂⁺Cl⁻ (benzene diazonium chloride).",
      "When freshly prepared diazonium salt is mixed with cuprous chloride (Cu₂Cl₂/HCl), the diazonium group is replaced by -Cl, forming chlorobenzene.",
      "This copper(I) catalyzed conversion is the Sandmeyer reaction (Gattermann uses copper powder instead of cuprous halide)."
    ],
    "hinglishMentorNote": "Diazonium salt + Cu₂Cl₂/HCl => Chlorobenzene: Sandmeyer Reaction! Agar Cu powder + HCl use ho toh Gattermann Reaction kehlata hai. Isliye Option (A) bilkul sahi answer hai.",
    "shortcutTrick": "Ar-N₂⁺Cl⁻ + Cu₂Cl₂/HCl => Ar-Cl (Sandmeyer reaction)."
  },
  {
    "id": "rp-neet09-q082",
    "track": "NEET",
    "subject": "Chemistry",
    "chapterId": "neet-set09-82",
    "chapterName": "Biomolecules",
    "ncertRef": "NCERT 2026-27 (Biomolecules)",
    "yearTag": "NEET PYQ",
    "format": "MCQ",
    "difficulty": "Easy",
    "prompt": "Which of the following vitamins is water-soluble and must be supplied regularly in the human diet because it is readily excreted in urine?",
    "options": [
      "Vitamin C (Ascorbic acid)",
      "Vitamin A",
      "Vitamin D",
      "Vitamin K"
    ],
    "correctIndex": 0,
    "solutionSteps": [
      "Vitamins are classified into fat-soluble and water-soluble:",
      "Fat-soluble vitamins: A, D, E, K (stored in liver and adipose tissue).",
      "Water-soluble vitamins: Vitamin B complex and Vitamin C.",
      "Water-soluble vitamins cannot be stored in the body and are readily excreted in urine, so they must be supplied regularly in diet (except vitamin B₁₂)."
    ],
    "hinglishMentorNote": "Trick: 'WBC' => Water-soluble are Vitamin B and C! Baaki 'KEDA' fat-soluble hote hain. Isliye Option (A) bilkul sahi answer hai.",
    "shortcutTrick": "Water soluble: B & C. Fat soluble: K, E, D, A."
  },
  {
    "id": "rp-neet09-q083",
    "track": "NEET",
    "subject": "Chemistry",
    "chapterId": "neet-set09-83",
    "chapterName": "Classification of Elements and Periodicity in Properties",
    "ncertRef": "NCERT 2026-27 (Classification of Elements and Periodicity in Properties)",
    "yearTag": "NEET PYQ",
    "format": "MCQ",
    "difficulty": "Moderate",
    "prompt": "Which one of the following metal oxides displays amphoteric behavior (reacts with both acids and bases)?",
    "options": [
      "Al₂O₃",
      "Na₂O",
      "CaO",
      "SO₂"
    ],
    "correctIndex": 0,
    "solutionSteps": [
      "Na₂O and CaO are basic oxides (react with acids only).",
      "SO₂ is an acidic oxide (reacts with bases only).",
      "Al₂O₃ (and ZnO, BeO, SnO, PbO) is an amphoteric oxide that reacts with both acids (giving Al³⁺ salts) and bases (giving aluminate [Al(OH)₄]⁻)."
    ],
    "hinglishMentorNote": "NCERT Amphoteric Oxides: Al₂O₃, ZnO, BeO, SnO, PbO. Ye acid aur base dono se react karte hain! Isliye Option (A) bilkul sahi answer hai.",
    "shortcutTrick": "Amphoteric: Al₂O₃, ZnO, BeO."
  },
  {
    "id": "rp-neet09-q084",
    "track": "NEET",
    "subject": "Chemistry",
    "chapterId": "neet-set09-84",
    "chapterName": "Chemical Bonding and Molecular Structure",
    "ncertRef": "NCERT 2026-27 (Chemical Bonding and Molecular Structure)",
    "yearTag": "NEET PYQ",
    "format": "MCQ",
    "difficulty": "Tough",
    "prompt": "The shape of xenon tetrafluoride (XeF₄) molecule according to VSEPR theory is:",
    "options": [
      "Square planar",
      "Tetrahedral",
      "See-saw",
      "Square pyramidal"
    ],
    "correctIndex": 0,
    "solutionSteps": [
      "Valence electrons of Xe = 8.",
      "Number of bond pairs with F = 4; number of lone pairs = (8 - 4) / 2 = 2.",
      "Steric number = 4 + 2 = 6 (sp³d² hybridisation).",
      "To minimize repulsion, the two lone pairs occupy trans-axial positions above and below the plane.",
      "The four fluorine atoms occupy equatorial corners, giving a square planar molecular shape."
    ],
    "hinglishMentorNote": "XeF₄ mein 4 bond pairs aur 2 lone pairs (sp³d²) hote hain. Lone pairs upar-neeche 180° par rehte hain, shape square planar banti hai! Isliye Option (A) bilkul sahi answer hai.",
    "shortcutTrick": "XeF₄: 4 BP + 2 LP => sp³d² => Square planar."
  },
  {
    "id": "rp-neet09-q085",
    "track": "NEET",
    "subject": "Chemistry",
    "chapterId": "neet-set09-85",
    "chapterName": "Some Basic Concepts of Chemistry",
    "ncertRef": "NCERT 2026-27 (Some Basic Concepts of Chemistry)",
    "yearTag": "NEET PYQ",
    "format": "MCQ",
    "difficulty": "Easy",
    "prompt": "The molarity of a solution obtained by dissolving 4.0 g of NaOH in water to form exactly 250 mL of solution is:",
    "options": [
      "0.4 M",
      "0.2 M",
      "1.0 M",
      "0.1 M"
    ],
    "correctIndex": 0,
    "solutionSteps": [
      "Molar mass of NaOH = 23 + 16 + 1 = 40 g/mol.",
      "Moles of NaOH = 4.0 g / 40 g/mol = 0.1 mol.",
      "Volume of solution V = 250 mL = 0.25 L.",
      "Molarity M = (Moles of solute) / (Volume in L) = 0.1 mol / 0.25 L = 0.4 mol/L (0.4 M)."
    ],
    "hinglishMentorNote": "Molarity = (w / M_w) × (1000 / V_mL) = (4 / 40) × (1000 / 250) = 0.1 × 4 = 0.4 M! Isliye Option (A) bilkul sahi answer hai.",
    "shortcutTrick": "M = (4/40) / 0.25 = 0.1 / 0.25 = 0.4 M."
  },
  {
    "id": "rp-neet09-q086",
    "track": "NEET",
    "subject": "Chemistry",
    "chapterId": "neet-set09-86",
    "chapterName": "Structure of Atom",
    "ncertRef": "NCERT 2026-27 (Structure of Atom)",
    "yearTag": "NEET PYQ",
    "format": "MCQ",
    "difficulty": "Moderate",
    "prompt": "Which of the following sets of quantum numbers [n, l, m_l, m_s] represents an electron in a 4d subshell?",
    "options": [
      "[4, 2, -1, +1/2]",
      "[4, 1, 0, +1/2]",
      "[4, 3, +2, -1/2]",
      "[3, 2, 0, +1/2]"
    ],
    "correctIndex": 0,
    "solutionSteps": [
      "For a 4d subshell, principal quantum number n = 4.",
      "Azimuthal quantum number for d subshell is l = 2.",
      "Magnetic quantum number m_l can take values from -l to +l (-2, -1, 0, +1, +2).",
      "Spin quantum number m_s = ±1/2.",
      "Set [4, 2, -1, +1/2] correctly represents a 4d electron."
    ],
    "hinglishMentorNote": "s orbital: l=0, p orbital: l=1, d orbital: l=2, f orbital: l=3! 4d ke liye n=4 aur l=2 hona zaroori hai. Isliye Option (A) bilkul sahi answer hai.",
    "shortcutTrick": "4d => n = 4, l = 2."
  },
  {
    "id": "rp-neet09-q087",
    "track": "NEET",
    "subject": "Chemistry",
    "chapterId": "neet-set09-87",
    "chapterName": "Classification of Elements and Periodicity in Properties",
    "ncertRef": "NCERT 2026-27 (Classification of Elements and Periodicity in Properties)",
    "yearTag": "NEET PYQ",
    "format": "MCQ",
    "difficulty": "Tough",
    "prompt": "The diagonal relationship between beryllium (Be) and aluminium (Al) in the periodic table is primarily due to their similar:",
    "options": [
      "Charge-to-radius ratio (polarising power)",
      "Number of valence electrons",
      "Standard electrode potentials",
      "Crystal lattice packing"
    ],
    "correctIndex": 0,
    "solutionSteps": [
      "Beryllium (Period 2, Group 2) and Aluminium (Period 3, Group 13) exhibit striking chemical similarities known as diagonal relationship.",
      "Be²⁺ has a very small ionic radius (31 pm), giving it a high charge/radius ratio.",
      "Al³⁺ (radius 53.5 pm) has an almost identical charge-to-radius ratio (polarising power).",
      "As a result, both form covalent halides, amphoteric oxides/hydroxides, and polymeric hydrides."
    ],
    "hinglishMentorNote": "NCERT Periodic Table fact: Be aur Al ka diagonal relationship unke similar charge/radius ratio (polarising power) ki wajah se hota hai! Isliye Option (A) bilkul sahi answer hai.",
    "shortcutTrick": "Be-Al diagonal similarity = Similar charge/size ratio."
  },
  {
    "id": "rp-neet09-q088",
    "track": "NEET",
    "subject": "Chemistry",
    "chapterId": "neet-set09-88",
    "chapterName": "Chemical Bonding and Molecular Structure",
    "ncertRef": "NCERT 2026-27 (Chemical Bonding and Molecular Structure)",
    "yearTag": "NEET PYQ",
    "format": "MCQ",
    "difficulty": "Easy",
    "prompt": "The hybridisation of phosphorus atom in gaseous phosphorus pentachloride (PCl₅) molecule is:",
    "options": [
      "sp³d",
      "sp³d²",
      "dsp²",
      "sp³"
    ],
    "correctIndex": 0,
    "solutionSteps": [
      "Valence electrons of P = 5.",
      "Forms 5 single sigma bonds with 5 Cl atoms; lone pairs = 0.",
      "Steric number = 5 => sp³d hybridisation.",
      "Geometry is trigonal bipyramidal with 3 equatorial bonds (shorter) and 2 axial bonds (longer due to repulsion)."
    ],
    "hinglishMentorNote": "PCl₅ mein 5 bond pairs hote hain bina kisi lone pair ke, hybridisation sp³d hoti hai aur shape trigonal bipyramidal hoti hai! Isliye Option (A) bilkul sahi answer hai.",
    "shortcutTrick": "5 BP + 0 LP => sp³d (Trigonal bipyramidal)."
  },
  {
    "id": "rp-neet09-q089",
    "track": "NEET",
    "subject": "Chemistry",
    "chapterId": "neet-set09-89",
    "chapterName": "Chemical Thermodynamics",
    "ncertRef": "NCERT 2026-27 (Chemical Thermodynamics)",
    "yearTag": "NEET PYQ",
    "format": "MCQ",
    "difficulty": "Moderate",
    "prompt": "For the reaction N₂(g) + 3H₂(g) ⇌ 2NH₃(g) at 298 K, the relationship between enthalpy change ΔH and internal energy change ΔU is:",
    "options": [
      "ΔH = ΔU - 2RT",
      "ΔH = ΔU + 2RT",
      "ΔH = ΔU - RT",
      "ΔH = ΔU"
    ],
    "correctIndex": 0,
    "solutionSteps": [
      "Thermodynamic relation: ΔH = ΔU + Δn_g · R · T.",
      "Here, Δn_g = (moles of gaseous products) - (moles of gaseous reactants).",
      "Δn_g = 2 - (1 + 3) = 2 - 4 = -2.",
      "Therefore, ΔH = ΔU + (-2)RT = ΔU - 2RT."
    ],
    "hinglishMentorNote": "ΔH = ΔU + Δn_g RT. Reaction mein product ke 2 moles gas hain aur reactant ke 4 moles: Δn_g = 2 - 4 = -2. Toh ΔH = ΔU - 2RT! Isliye Option (A) bilkul sahi answer hai.",
    "shortcutTrick": "Δn_g = 2 - 4 = -2 => ΔH = ΔU - 2RT."
  },
  {
    "id": "rp-neet09-q090",
    "track": "NEET",
    "subject": "Chemistry",
    "chapterId": "neet-set09-90",
    "chapterName": "Equilibrium",
    "ncertRef": "NCERT 2026-27 (Equilibrium)",
    "yearTag": "NEET PYQ",
    "format": "MCQ",
    "difficulty": "Tough",
    "prompt": "According to Le Chatelier's principle, for the exothermic synthesis of ammonia: N₂(g) + 3H₂(g) ⇌ 2NH₃(g) (ΔH = -92.4 kJ/mol), the yield of ammonia is favored by:",
    "options": [
      "Low temperature and high pressure",
      "High temperature and low pressure",
      "High temperature and high pressure",
      "Low temperature and low pressure"
    ],
    "correctIndex": 0,
    "solutionSteps": [
      "1. Effect of temperature: Since forward reaction is exothermic (releases heat), lowering temperature shifts equilibrium in forward direction according to Le Chatelier's principle.",
      "2. Effect of pressure: Forward reaction proceeds with decrease in gaseous moles (4 mol → 2 mol). Increasing pressure shifts equilibrium towards fewer moles.",
      "Hence, high pressure and low temperature favor ammonia synthesis."
    ],
    "hinglishMentorNote": "Haber process: Exothermic reaction hai toh Low Temperature chahiye, aur moles kam ho rahe hain (4→2) toh High Pressure chahiye! Isliye Option (A) bilkul sahi answer hai.",
    "shortcutTrick": "Exothermic + Δn_g < 0 => Low T, High P."
  },
  {
    "id": "rp-neet09-q091",
    "track": "NEET",
    "subject": "Chemistry",
    "chapterId": "neet-set09-91",
    "chapterName": "Solutions",
    "ncertRef": "NCERT 2026-27 (Solutions)",
    "yearTag": "NEET PYQ",
    "format": "MCQ",
    "difficulty": "Easy",
    "prompt": "The osmotic pressure π of an aqueous solution containing 6.0 g of urea (molar mass = 60 g/mol) in 1.0 L of solution at 300 K is (taking R = 0.0821 L·atm/(mol·K)):",
    "options": [
      "2.46 atm",
      "4.92 atm",
      "1.23 atm",
      "0.246 atm"
    ],
    "correctIndex": 0,
    "solutionSteps": [
      "Moles of urea n = 6.0 g / 60 g/mol = 0.1 mol.",
      "Molar concentration C = n / V = 0.1 mol / 1.0 L = 0.1 M.",
      "Urea is a non-electrolyte, so van 't Hoff factor i = 1.",
      "Osmotic pressure π = i · C · R · T = 1 × 0.1 × 0.0821 × 300 = 2.463 atm."
    ],
    "hinglishMentorNote": "π = CRT. C = 6/60 = 0.1 M. π = 0.1 × 0.0821 × 300 = 2.46 atm! Isliye Option (A) bilkul sahi answer hai.",
    "shortcutTrick": "π = 0.1 × 24.63 = 2.46 atm."
  },
  {
    "id": "rp-neet09-q092",
    "track": "NEET",
    "subject": "Chemistry",
    "chapterId": "neet-set09-92",
    "chapterName": "Electrochemistry",
    "ncertRef": "NCERT 2026-27 (Electrochemistry)",
    "yearTag": "NEET PYQ",
    "format": "MCQ",
    "difficulty": "Moderate",
    "prompt": "How many Coulombs of electric charge are required for the complete reduction of 1 mole of Al³⁺ ions to metallic aluminium Al?",
    "options": [
      "3 × 96,500 C (3 F)",
      "1 × 96,500 C (1 F)",
      "2 × 96,500 C (2 F)",
      "6 × 96,500 C (6 F)"
    ],
    "correctIndex": 0,
    "solutionSteps": [
      "Electrode reduction reaction: Al³⁺ + 3e⁻ → Al(s).",
      "Reduction of 1 mole of Al³⁺ requires 3 moles of electrons.",
      "Charge carried by 1 mole of electrons = 1 Faraday (1 F ≈ 96,500 C).",
      "Total charge Q = 3 × 96,500 C = 289,500 C."
    ],
    "hinglishMentorNote": "Al³⁺ ko 3 electrons chahiye neutralize hone ke liye, isliye 1 mole Al deposit karne ke liye 3 Faraday (3 × 96500 C) charge lagta hai! Isliye Option (A) bilkul sahi answer hai.",
    "shortcutTrick": "Al³⁺ + 3e⁻ → Al => Q = 3 Faradays."
  },
  {
    "id": "rp-neet09-q093",
    "track": "NEET",
    "subject": "Chemistry",
    "chapterId": "neet-set09-93",
    "chapterName": "Chemical Kinetics",
    "ncertRef": "NCERT 2026-27 (Chemical Kinetics)",
    "yearTag": "NEET PYQ",
    "format": "MCQ",
    "difficulty": "Tough",
    "prompt": "For a reaction A → products, the rate of reaction triples when the concentration of reactant A is increased by a factor of 3. The order of the reaction with respect to A is:",
    "options": [
      "1 (First order)",
      "2 (Second order)",
      "0 (Zero order)",
      "1/2 (Half order)"
    ],
    "correctIndex": 0,
    "solutionSteps": [
      "Rate law: Rate = k · [A]^n.",
      "Given: Rate' = 3 · Rate when [A]' = 3 · [A].",
      "3 · Rate = k · (3[A])^n = 3^n · (k [A]^n) = 3^n · Rate.",
      "3 = 3^n => n = 1 (First order)."
    ],
    "hinglishMentorNote": "Concentration 3 guna karne par rate bhi 3 guna ho gaya (direct proportional), matlab order 1 hai! Isliye Option (A) bilkul sahi answer hai.",
    "shortcutTrick": "Rate ∝ [A]¹ => 1st order."
  },
  {
    "id": "rp-neet09-q094",
    "track": "NEET",
    "subject": "Chemistry",
    "chapterId": "neet-set09-94",
    "chapterName": "The d- and f-Block Elements",
    "ncertRef": "NCERT 2026-27 (The d- and f-Block Elements)",
    "yearTag": "NEET PYQ",
    "format": "MCQ",
    "difficulty": "Easy",
    "prompt": "Which one of the following 3d-series transition metal ions is diamagnetic (has zero unpaired electrons)?",
    "options": [
      "Zn²⁺ (3d¹⁰)",
      "Cu²⁺ (3d⁹)",
      "Ni²⁺ (3d⁸)",
      "Fe²⁺ (3d⁶)"
    ],
    "correctIndex": 0,
    "solutionSteps": [
      "Atomic number of Zn = 30. Ground state configuration: [Ar] 3d¹⁰ 4s².",
      "Zn²⁺ ion configuration: [Ar] 3d¹⁰.",
      "All five 3d orbitals are completely filled with paired electrons (n = 0 unpaired electrons).",
      "Since there are no unpaired electrons, Zn²⁺ is completely diamagnetic."
    ],
    "hinglishMentorNote": "Zn²⁺ mein 3d¹⁰ configuration hoti hai, saare 10 electrons paired hote hain toh magnetic moment zero hota hai (diamagnetic)! Isliye Option (A) bilkul sahi answer hai.",
    "shortcutTrick": "Zn²⁺ = 3d¹⁰ => 0 unpaired e⁻ => Diamagnetic."
  },
  {
    "id": "rp-neet09-q095",
    "track": "NEET",
    "subject": "Chemistry",
    "chapterId": "neet-set09-95",
    "chapterName": "Coordination Compounds",
    "ncertRef": "NCERT 2026-27 (Coordination Compounds)",
    "yearTag": "NEET PYQ",
    "format": "MCQ",
    "difficulty": "Moderate",
    "prompt": "According to Valence Bond Theory, the hybridisation, geometry, and magnetic behaviour of the tetracyanonickelate(II) complex ion [Ni(CN)₄]²⁻ are respectively:",
    "options": [
      "dsp², square planar, diamagnetic",
      "sp³, tetrahedral, paramagnetic",
      "sp³d, trigonal bipyramidal, paramagnetic",
      "dsp², square planar, paramagnetic"
    ],
    "correctIndex": 0,
    "solutionSteps": [
      "In [Ni(CN)₄]²⁻, nickel is in +2 oxidation state with 3d⁸ electronic configuration.",
      "Cyanide (CN⁻) is a strong field ligand that forces pairing of the two unpaired 3d electrons.",
      "This leaves one empty 3d orbital, which hybridises with one 4s and two 4p orbitals to form four equivalent dsp² hybrid orbitals.",
      "The geometry is square planar, and since all electrons are paired, it is diamagnetic."
    ],
    "hinglishMentorNote": "[Ni(CN)₄]²⁻: CN⁻ strong field ligand hai, electron pairing karata hai => dsp² square planar aur diamagnetic! [NiCl₄]²⁻ mein Cl⁻ weak field hai toh sp³ tetrahedral paramagnetic banta hai. Isliye Option (A) bilkul sahi answer hai.",
    "shortcutTrick": "[Ni(CN)₄]²⁻ = dsp² + Square planar + Diamagnetic."
  },
  {
    "id": "rp-neet09-q096",
    "track": "NEET",
    "subject": "Chemistry",
    "chapterId": "neet-set09-96",
    "chapterName": "Haloalkanes and Haloarenes",
    "ncertRef": "NCERT 2026-27 (Haloalkanes and Haloarenes)",
    "yearTag": "NEET PYQ",
    "format": "MCQ",
    "difficulty": "Tough",
    "prompt": "Which of the following alkyl halides undergoes nucleophilic substitution via S_N1 mechanism at the fastest rate?",
    "options": [
      "(CH₃)₃C-Br (tert-butyl bromide)",
      "(CH₃)₂CH-Br (isopropyl bromide)",
      "CH₃CH₂-Br (ethyl bromide)",
      "CH₃-Br (methyl bromide)"
    ],
    "correctIndex": 0,
    "solutionSteps": [
      "The rate-determining step in S_N1 mechanism is the formation of a carbocation intermediate.",
      "Stability of carbocations follows the order: 3° > 2° > 1° > methyl.",
      "(CH₃)₃C-Br forms the highly stable 3° tert-butyl carbocation (stabilized by 9 hyperconjugative α-hydrogens).",
      "Hence, tertiary alkyl halides react fastest via S_N1."
    ],
    "hinglishMentorNote": "S_N1 rate directly depends on Carbocation Stability! 3° carbocation sabse stable hota hai, isliye tert-butyl bromide sabse fast react karta hai. Isliye Option (A) bilkul sahi answer hai.",
    "shortcutTrick": "S_N1 reactivity: 3° > 2° > 1° > CH₃X."
  },
  {
    "id": "rp-neet09-q097",
    "track": "NEET",
    "subject": "Chemistry",
    "chapterId": "neet-set09-97",
    "chapterName": "Alcohols, Phenols and Ethers",
    "ncertRef": "NCERT 2026-27 (Alcohols, Phenols and Ethers)",
    "yearTag": "NEET PYQ",
    "format": "MCQ",
    "difficulty": "Easy",
    "prompt": "When tert-butyl methyl ether is heated with one equivalent of concentrated HI, the products formed are:",
    "options": [
      "tert-butyl iodide and methanol",
      "tert-butyl alcohol and methyl iodide",
      "isobutylene and methyl iodide",
      "tert-butyl iodide and methyl iodide"
    ],
    "correctIndex": 0,
    "solutionSteps": [
      "Ether cleavage with HI normally proceeds via S_N2 mechanism when both alkyl groups are primary.",
      "However, when one of the alkyl groups is tertiary (tert-butyl), protonation of ether is followed by unimolecular cleavage (S_N1) because the 3° carbocation (CH₃)₃C⁺ is exceptionally stable.",
      "The iodide nucleophile attacks the 3° carbocation to form (CH₃)₃C-I (tert-butyl iodide), leaving CH₃OH (methanol)."
    ],
    "hinglishMentorNote": "Ether Cleavage Rule: Agar ek group 3° (tertiary) hai, toh reaction S_N1 se hoti hai aur iodide hamesha 3° group ke paas jata hai: (CH₃)₃C-I + CH₃OH! Isliye Option (A) bilkul sahi answer hai.",
    "shortcutTrick": "Tertiary ether + HI => 3° Iodide + Primary alcohol."
  },
  {
    "id": "rp-neet09-q098",
    "track": "NEET",
    "subject": "Chemistry",
    "chapterId": "neet-set09-98",
    "chapterName": "Aldehydes, Ketones and Carboxylic Acids",
    "ncertRef": "NCERT 2026-27 (Aldehydes, Ketones and Carboxylic Acids)",
    "yearTag": "NEET PYQ",
    "format": "MCQ",
    "difficulty": "Moderate",
    "prompt": "The reaction of a carboxylic acid with bromine in the presence of red phosphorus to form an α-bromocarboxylic acid is known as:",
    "options": [
      "Hell-Volhard-Zelinsky (HVZ) reaction",
      "Rosenmund reaction",
      "Kolbe's electrolytic reaction",
      "Etard reaction"
    ],
    "correctIndex": 0,
    "solutionSteps": [
      "Carboxylic acids having an α-hydrogen undergo halogenation specifically at the α-position on treatment with chlorine or bromine in the presence of a small amount of red phosphorus:",
      "R-CH₂-COOH + X₂ / red P → R-CH(X)-COOH + HX.",
      "This reaction is named the Hell-Volhard-Zelinsky (HVZ) reaction."
    ],
    "hinglishMentorNote": "HVZ Reaction: Carboxylic acid + Br₂/Red P => α-bromocarboxylic acid! Sirf un acids mein hoti hai jinke paas α-hydrogen ho. Isliye Option (A) bilkul sahi answer hai.",
    "shortcutTrick": "R-CH₂-COOH + Br₂/red P => α-bromo acid (HVZ reaction)."
  },
  {
    "id": "rp-neet09-q099",
    "track": "NEET",
    "subject": "Chemistry",
    "chapterId": "neet-set09-99",
    "chapterName": "Amines",
    "ncertRef": "NCERT 2026-27 (Amines)",
    "yearTag": "NEET PYQ",
    "format": "MCQ",
    "difficulty": "Tough",
    "prompt": "In the Hinsberg test for distinguishing amines, benzenesulfonyl chloride reacts with a primary amine to yield a sulfonamide that:",
    "options": [
      "Dissolves in aqueous potassium hydroxide (KOH)",
      "Is insoluble in aqueous KOH",
      "Does not form a precipitate",
      "Releases nitrogen gas"
    ],
    "correctIndex": 0,
    "solutionSteps": [
      "Reaction of primary amine with benzenesulfonyl chloride (C₆H₅SO₂Cl):",
      "C₆H₅SO₂Cl + R-NH₂ → C₆H₅SO₂NH-R + HCl.",
      "The hydrogen attached to nitrogen in this sulfonamide is strongly acidic due to the electron-withdrawing sulfonyl group (-SO₂-).",
      "Hence, it readily dissolves in aqueous KOH to form a clear water-soluble potassium salt.",
      "Secondary amine sulfonamides lack this acidic hydrogen and remain insoluble in KOH."
    ],
    "hinglishMentorNote": "Hinsberg Reagent: 1° amine ka product KOH mein dissolve hota hai (acidic H ki wajah se). 2° amine ka product insoluble rehta hai, aur 3° amine react hi nahi karta! Isliye Option (A) bilkul sahi answer hai.",
    "shortcutTrick": "1° amine sulfonamide = Soluble in KOH."
  },
  {
    "id": "rp-neet09-q100",
    "track": "NEET",
    "subject": "Chemistry",
    "chapterId": "neet-set09-100",
    "chapterName": "Biomolecules",
    "ncertRef": "NCERT 2026-27 (Biomolecules)",
    "yearTag": "NEET PYQ",
    "format": "MCQ",
    "difficulty": "Easy",
    "prompt": "During denaturation of a globular protein by heat or change in pH, which level of protein structural organization remains intact and unaffected?",
    "options": [
      "Primary structure",
      "Secondary structure",
      "Tertiary structure",
      "Quaternary structure"
    ],
    "correctIndex": 0,
    "solutionSteps": [
      "During denaturation, hydrogen bonds and ionic interactions stabilizing the secondary, tertiary, and quaternary structures are disrupted.",
      "Globules unfold and helices get uncoiled, leading to loss of biological activity.",
      "However, the covalent peptide bonds connecting amino acid residues in the sequence remain unbroken.",
      "Therefore, the primary structure remains completely intact."
    ],
    "hinglishMentorNote": "NCERT Biology & Chemistry Common Fact: Denaturation mein secondary aur tertiary structure toot jati hai, par covalent peptide bonds nahi toot te, isliye PRIMARY structure hamesha intact rehti hai! Isliye Option (A) bilkul sahi answer hai.",
    "shortcutTrick": "Denaturation disrupts 2°, 3°, 4° structures; Primary (1°) structure remains intact."
  },
  {
    "id": "rp-neet09-q101",
    "track": "NEET",
    "subject": "Biology",
    "chapterId": "neet-set09-101",
    "chapterName": "Cell: The Unit of Life",
    "ncertRef": "NCERT 2026-27 (Cell: The Unit of Life)",
    "yearTag": "NEET PYQ",
    "format": "MCQ",
    "difficulty": "Moderate",
    "prompt": "The single semi-permeable membrane that bounds the central vacuole in a plant cell, facilitating the transport of a number of ions against concentration gradients into the vacuole, is known as the:",
    "options": [
      "Tonoplast",
      "Plasmalemma",
      "Peribacteroid membrane",
      "Mesosome"
    ],
    "correctIndex": 0,
    "solutionSteps": [
      "In plant cells, the vacuole can occupy up to 90% of the volume of the cell.",
      "The vacuole is bound by a single membrane called the tonoplast.",
      "The tonoplast actively transports ions and other materials into the vacuole against concentration gradients, making their concentration significantly higher in the vacuole than in the cytoplasm."
    ],
    "hinglishMentorNote": "Plant cell ke vacuole ki single membrane ko Tonoplast kehte hain! Ye ions ko concentration gradient ke against andar bhejta hai. Isliye Option (A) bilkul sahi answer hai.",
    "shortcutTrick": "Vacuolar membrane = Tonoplast."
  },
  {
    "id": "rp-neet09-q102",
    "track": "NEET",
    "subject": "Biology",
    "chapterId": "neet-set09-102",
    "chapterName": "Cell Cycle and Cell Division",
    "ncertRef": "NCERT 2026-27 (Cell Cycle and Cell Division)",
    "yearTag": "NEET PYQ",
    "format": "MCQ",
    "difficulty": "Tough",
    "prompt": "During mitotic cell division, the morphology, number, and size of individual chromosomes can be most clearly observed and studied at which stage?",
    "options": [
      "Metaphase",
      "Prophase",
      "Anaphase",
      "Telophase"
    ],
    "correctIndex": 0,
    "solutionSteps": [
      "At metaphase, condensation of chromosomes is completed and they can be clearly observed under the microscope.",
      "Chromosomes line up along the equatorial plate (metaphase plate) with their kinetochores facing opposite poles.",
      "Hence, metaphase is the best stage to count and study the morphology and structure of chromosomes."
    ],
    "hinglishMentorNote": "Chromosome ki morphology, size aur number study karne ke liye best stage METAPHASE hoti hai! Anaphase shape (V, L, J, I) study karne ke liye best hoti hai. Isliye Option (A) bilkul sahi answer hai.",
    "shortcutTrick": "Chromosome morphology study = Metaphase."
  },
  {
    "id": "rp-neet09-q103",
    "track": "NEET",
    "subject": "Biology",
    "chapterId": "neet-set09-103",
    "chapterName": "Biological Classification",
    "ncertRef": "NCERT 2026-27 (Biological Classification)",
    "yearTag": "NEET PYQ",
    "format": "MCQ",
    "difficulty": "Easy",
    "prompt": "Diatomaceous earth, which is commercially used in polishing and filtration of oils and syrups, is formed primarily by the indestructible cell walls of diatoms containing:",
    "options": [
      "Silica embedded in overlapping pectin valves",
      "Calcium carbonate crystals",
      "Cellulose and lignin",
      "Chitinous exoskeleton"
    ],
    "correctIndex": 0,
    "solutionSteps": [
      "Diatoms (Chrysophytes) have cell walls forming two thin overlapping shells that fit together like a soap box.",
      "The cell walls are embedded with silica, making them indestructible.",
      "Over billions of years, accumulated cell wall deposits form 'diatomaceous earth', which is gritty and widely used in polishing and filtration of oils and syrups."
    ],
    "hinglishMentorNote": "Diatoms ki cell wall mein Silica hota hai jo kabhi destroy nahi hota. Unke billions of years ke deposit ko Diatomaceous earth kehte hain! Isliye Option (A) bilkul sahi answer hai.",
    "shortcutTrick": "Diatom cell walls = Indestructible Silica (Diatomaceous earth)."
  },
  {
    "id": "rp-neet09-q104",
    "track": "NEET",
    "subject": "Biology",
    "chapterId": "neet-set09-104",
    "chapterName": "Plant Kingdom",
    "ncertRef": "NCERT 2026-27 (Plant Kingdom)",
    "yearTag": "NEET PYQ",
    "format": "MCQ",
    "difficulty": "Moderate",
    "prompt": "In which of the following pteridophyte genera is heterospory (production of two distinct types of spores: microspores and megaspores) observed as an evolutionary precursor to the seed habit?",
    "options": [
      "Selaginella and Salvinia",
      "Dryopteris and Pteris",
      "Lycopodium and Equisetum",
      "Adiantum and Psilotum"
    ],
    "correctIndex": 0,
    "solutionSteps": [
      "Most pteridophytes produce similar spores (homosporous).",
      "Genera like Selaginella and Salvinia produce two kinds of spores: large megaspores and small microspores (heterosporous).",
      "Megaspores germinate into female gametophytes retained on the parent sporophyte, representing an important precursor step towards the evolution of the seed habit."
    ],
    "hinglishMentorNote": "Heterosporous Pteridophytes ka NCERT pair pakka yaad rakho: Selaginella aur Salvinia! Ye seed habit ka precursor step hai. Isliye Option (A) bilkul sahi answer hai.",
    "shortcutTrick": "Heterospory in pteridophytes = Selaginella & Salvinia."
  },
  {
    "id": "rp-neet09-q105",
    "track": "NEET",
    "subject": "Biology",
    "chapterId": "neet-set09-105",
    "chapterName": "Morphology of Flowering Plants",
    "ncertRef": "NCERT 2026-27 (Morphology of Flowering Plants)",
    "yearTag": "NEET PYQ",
    "format": "MCQ",
    "difficulty": "Tough",
    "prompt": "In Australian acacia, the petiole expands, turns green, and performs the function of photosynthesis because the normal lamina is short-lived. This modified leaf structure is called a:",
    "options": [
      "Phyllode",
      "Cladode",
      "Phylloclade",
      "Staminode"
    ],
    "correctIndex": 0,
    "solutionSteps": [
      "In Australian acacia, the leaves are small and short-lived.",
      "The petioles in these plants expand, become green, and synthesize food by photosynthesis.",
      "Such a green, expanded, photosynthetic petiole is termed a phyllode.",
      "Phylloclade is a modified green stem seen in Opuntia and Euphorbia."
    ],
    "hinglishMentorNote": "Australian acacia mein petiole green aur broad hoke photosynthesis karta hai, isko Phyllode kehte hain! Opuntia ka green stem Phylloclade hota hai. Isliye Option (A) bilkul sahi answer hai.",
    "shortcutTrick": "Modified photosynthetic petiole in Acacia = Phyllode."
  },
  {
    "id": "rp-neet09-q106",
    "track": "NEET",
    "subject": "Biology",
    "chapterId": "neet-set09-106",
    "chapterName": "Anatomy of Flowering Plants",
    "ncertRef": "NCERT 2026-27 (Anatomy of Flowering Plants)",
    "yearTag": "NEET PYQ",
    "format": "MCQ",
    "difficulty": "Easy",
    "prompt": "The tangential as well as radial walls of the endodermal cells in plant roots possess an impermeable waxy deposition of suberin known as:",
    "options": [
      "Casparian strips",
      "Bulliform cells",
      "Tyloses",
      "Phelloderm"
    ],
    "correctIndex": 0,
    "solutionSteps": [
      "The endodermis is the innermost layer of the root cortex.",
      "Its cells are barrel-shaped and lack intercellular spaces.",
      "The tangential and radial walls have a deposition of water-impermeable, waxy material suberin in the form of Casparian strips.",
      "This forces water and minerals from the apoplast pathway into the symplast pathway."
    ],
    "hinglishMentorNote": "Root endodermis ke Casparian strips suberin ke bane hote hain jo water-impermeable hote hain aur water ko symplastic pathway lene par majboor karte hain! Isliye Option (A) bilkul sahi answer hai.",
    "shortcutTrick": "Root endodermis waxy strip = Suberin (Casparian strips)."
  },
  {
    "id": "rp-neet09-q107",
    "track": "NEET",
    "subject": "Biology",
    "chapterId": "neet-set09-107",
    "chapterName": "Photosynthesis in Higher Plants",
    "ncertRef": "NCERT 2026-27 (Photosynthesis in Higher Plants)",
    "yearTag": "NEET PYQ",
    "format": "MCQ",
    "difficulty": "Moderate",
    "prompt": "In cyclic photophosphorylation occurring in stroma lamellae membranes, the excited electron from reaction centre P700 cycles back via an electron transport chain, resulting exclusively in the synthesis of:",
    "options": [
      "ATP only (without NADPH or oxygen)",
      "ATP and NADPH",
      "NADPH only",
      "ATP, NADPH, and oxygen"
    ],
    "correctIndex": 0,
    "solutionSteps": [
      "Cyclic photophosphorylation occurs in the stroma lamellae membranes which lack Photosystem II as well as NADP reductase enzyme.",
      "The excited electron from PS I (P700) passes through electron carriers and falls back to PS I.",
      "The proton gradient generated across the membrane drives ATP synthesis via CF₀-CF₁ ATP synthase.",
      "Neither NADPH nor O₂ is produced during cyclic electron flow."
    ],
    "hinglishMentorNote": "Cyclic Photophosphorylation sirf Stroma Lamellae mein hoti hai kyunki wahan PS II aur NADP reductase dono absent hote hain. Isme SIRF ATP banta hai (no NADPH, no O₂)! Isliye Option (A) bilkul sahi answer hai.",
    "shortcutTrick": "Cyclic photophosphorylation = ATP only."
  },
  {
    "id": "rp-neet09-q108",
    "track": "NEET",
    "subject": "Biology",
    "chapterId": "neet-set09-108",
    "chapterName": "Respiration in Plants",
    "ncertRef": "NCERT 2026-27 (Respiration in Plants)",
    "yearTag": "NEET PYQ",
    "format": "MCQ",
    "difficulty": "Tough",
    "prompt": "During aerobic cellular respiration in the eukaryotic mitochondrial matrix, the conversion of pyruvate into acetyl-CoA (link reaction) is catalyzed by:",
    "options": [
      "Pyruvate dehydrogenase complex",
      "Pyruvate kinase",
      "Citrate synthase",
      "Phosphofructokinase"
    ],
    "correctIndex": 0,
    "solutionSteps": [
      "Pyruvate generated in cytoplasm by glycolysis enters the mitochondrial matrix.",
      "It undergoes oxidative decarboxylation catalyzed by a multi-enzyme complex called Pyruvate Dehydrogenase (requiring Mg²⁺, NAD⁺, and CoA):",
      "Pyruvate + CoA + NAD⁺ → Acetyl-CoA + CO₂ + NADH + H⁺."
    ],
    "hinglishMentorNote": "Glycolysis aur Krebs cycle ke beech ki link reaction: Pyruvate Dehydrogenase enzyme complex pyruvate ko Acetyl-CoA + CO₂ + NADH mein badalta hai! Isliye Option (A) bilkul sahi answer hai.",
    "shortcutTrick": "Link reaction: Pyruvate → Acetyl-CoA via Pyruvate dehydrogenase."
  },
  {
    "id": "rp-neet09-q109",
    "track": "NEET",
    "subject": "Biology",
    "chapterId": "neet-set09-109",
    "chapterName": "Plant Growth and Development",
    "ncertRef": "NCERT 2026-27 (Plant Growth and Development)",
    "yearTag": "NEET PYQ",
    "format": "MCQ",
    "difficulty": "Easy",
    "prompt": "Which phytohormone is commonly termed the 'stress hormone' in plants because it stimulates rapid closure of stomata during severe drought conditions?",
    "options": [
      "Abscisic acid (ABA)",
      "Auxin (IAA)",
      "Gibberellic acid (GA₃)",
      "Zeatin (Cytokinin)"
    ],
    "correctIndex": 0,
    "solutionSteps": [
      "Abscisic acid (ABA) plays an important role in plant responses to abiotic stress and water deficits.",
      "During drought, ABA concentration increases in leaves, triggering an efflux of K⁺ ions from guard cells and causing rapid stomatal closure to minimize transpirational water loss.",
      "Hence, ABA is widely known as the stress hormone."
    ],
    "hinglishMentorNote": "Stress Hormone = Abscisic Acid (ABA)! Paani ki kami mein stomata turant band karwata hai taaki transpirational water loss na ho. Isliye Option (A) bilkul sahi answer hai.",
    "shortcutTrick": "Stress hormone / Stomatal closure = Abscisic acid (ABA)."
  },
  {
    "id": "rp-neet09-q110",
    "track": "NEET",
    "subject": "Biology",
    "chapterId": "neet-set09-110",
    "chapterName": "Sexual Reproduction in Flowering Plants",
    "ncertRef": "NCERT 2026-27 (Sexual Reproduction in Flowering Plants)",
    "yearTag": "NEET PYQ",
    "format": "MCQ",
    "difficulty": "Moderate",
    "prompt": "In angiosperms, a typical mature female gametophyte (embryo sac) at the time of fertilization consists of:",
    "options": [
      "7 cells and 8 nuclei",
      "8 cells and 8 nuclei",
      "8 cells and 7 nuclei",
      "7 cells and 7 nuclei"
    ],
    "correctIndex": 0,
    "solutionSteps": [
      "Development of the monosporic embryo sac involves three successive mitotic nuclear divisions resulting in 8 free nuclei.",
      "Wall formation creates 3 antipodal cells at chalazal end, an egg apparatus (1 egg cell + 2 synergids) at micropylar end, and a large central cell containing 2 polar nuclei.",
      "Hence, a mature angiosperm embryo sac is 7-celled and 8-nucleate."
    ],
    "hinglishMentorNote": "Polygonium type embryo sac: 3 antipodals + 3 egg apparatus cells + 1 central cell = 7 cells, par central cell mein 2 polar nuclei hote hain toh total 8 nuclei! Isliye Option (A) bilkul sahi answer hai.",
    "shortcutTrick": "Mature angiosperm embryo sac = 7-celled, 8-nucleate."
  },
  {
    "id": "rp-neet09-q111",
    "track": "NEET",
    "subject": "Biology",
    "chapterId": "neet-set09-111",
    "chapterName": "Principles of Inheritance and Variation",
    "ncertRef": "NCERT 2026-27 (Principles of Inheritance and Variation)",
    "yearTag": "NEET PYQ",
    "format": "MCQ",
    "difficulty": "Tough",
    "prompt": "When a true-breeding red-flowered Antirrhinum majus (snapdragon) is crossed with a true-breeding white-flowered plant, all F₁ offspring produce pink flowers. This phenomenon demonstrates:",
    "options": [
      "Incomplete dominance",
      "Codominance",
      "Complete dominance",
      "Epistasis"
    ],
    "correctIndex": 0,
    "solutionSteps": [
      "In snapdragon (Antirrhinum majus) and Mirabilis jalapa, flower colour is governed by a single pair of alleles displaying incomplete dominance.",
      "Crossing red (RR) with white (rr) yields all pink heterozygous plants (Rr) in F₁.",
      "Selfing F₁ gives a phenotypic and genotypic ratio of 1 Red : 2 Pink : 1 White (1:2:1), proving that alleles do not blend permanently but incomplete dominance yields an intermediate phenotype."
    ],
    "hinglishMentorNote": "Snapdragon (Antirrhinum majus) mein Red × White = Pink (Rr)! Ye Incomplete Dominance ka NCERT benchmark example hai jisme phenotypic ratio 1:2:1 hota hai. Isliye Option (A) bilkul sahi answer hai.",
    "shortcutTrick": "Snapdragon pink flower = Incomplete dominance (1:2:1)."
  },
  {
    "id": "rp-neet09-q112",
    "track": "NEET",
    "subject": "Biology",
    "chapterId": "neet-set09-112",
    "chapterName": "Molecular Basis of Inheritance",
    "ncertRef": "NCERT 2026-27 (Molecular Basis of Inheritance)",
    "yearTag": "NEET PYQ",
    "format": "MCQ",
    "difficulty": "Easy",
    "prompt": "During discontinuous DNA synthesis on the lagging strand, short segments called Okazaki fragments are joined together into a continuous strand by the enzyme:",
    "options": [
      "DNA ligase",
      "DNA polymerase I",
      "DNA helicase",
      "RNA primase"
    ],
    "correctIndex": 0,
    "solutionSteps": [
      "Because DNA polymerase synthesizes only in the 5' → 3' direction, the lagging template (5' → 3' polarity) is replicated discontinuously as short Okazaki fragments.",
      "After RNA primers are removed and replaced with deoxynucleotides by DNA polymerase I, the phosphodiester nicks between adjacent fragments are sealed by DNA ligase.",
      "Hence, DNA ligase acts as the molecular glue."
    ],
    "hinglishMentorNote": "Okazaki fragments lagging strand pe bante hain aur inko jodne ka kaam 'molecular glue' yani DNA Ligase enzyme karta hai! Isliye Option (A) bilkul sahi answer hai.",
    "shortcutTrick": "Joining Okazaki fragments = DNA ligase."
  },
  {
    "id": "rp-neet09-q113",
    "track": "NEET",
    "subject": "Biology",
    "chapterId": "neet-set09-113",
    "chapterName": "Biotechnology: Principles and Processes",
    "ncertRef": "NCERT 2026-27 (Biotechnology: Principles and Processes)",
    "yearTag": "NEET PYQ",
    "format": "MCQ",
    "difficulty": "Moderate",
    "prompt": "The specific DNA recognition sequence cleaved by the restriction endonuclease EcoRI is:",
    "options": [
      "5'-GAATTC-3'",
      "5'-AAGCTT-3'",
      "5'-GGATCC-3'",
      "5'-CTCGAG-3'"
    ],
    "correctIndex": 0,
    "solutionSteps": [
      "Restriction endonuclease EcoRI was isolated from Escherichia coli RY13.",
      "It recognizes the specific palindromic hexanucleotide sequence: 5'-GAATTC-3' on one strand and 3'-CTTAAG-5' on the complementary strand.",
      "It cleaves between G and A on both strands, leaving single-stranded sticky ends: 5'-G | AATTC-3'."
    ],
    "hinglishMentorNote": "EcoRI ka palindromic sequence: 5'-G A A T T C-3'! G aur A ke beech mein cut karta hai aur sticky ends chhodta hai. Isliye Option (A) bilkul sahi answer hai.",
    "shortcutTrick": "EcoRI palindromic sequence = 5'-GAATTC-3'."
  },
  {
    "id": "rp-neet09-q114",
    "track": "NEET",
    "subject": "Biology",
    "chapterId": "neet-set09-114",
    "chapterName": "Biotechnology and Its Applications",
    "ncertRef": "NCERT 2026-27 (Biotechnology and Its Applications)",
    "yearTag": "NEET PYQ",
    "format": "MCQ",
    "difficulty": "Tough",
    "prompt": "The crystalline protein protoxin produced by Bacillus thuringiensis (Bt toxin) does not kill the bacterium itself because:",
    "options": [
      "The toxin exists as an inactive protoxin within the bacterium",
      "The bacterium has a protective thick chitin wall",
      "The bacterium produces an antibody against the toxin",
      "The toxin is destroyed by bacterial lysosomes"
    ],
    "correctIndex": 0,
    "solutionSteps": [
      "Bacillus thuringiensis forms protein crystals during a particular phase of their growth containing insecticidal crystal proteins (Cry proteins).",
      "The toxin exists in an inactive precursor form (protoxin) in the bacterium and is completely harmless to it.",
      "When an insect ingests the protoxin, the alkaline pH of the insect gut solubilizes the crystals and converts them into the active toxin.",
      "The active toxin binds to midgut epithelial cells, creating pores that cause cell lysis and death."
    ],
    "hinglishMentorNote": "Bt toxin bacterium ke andar INACTIVE protoxin ke roop mein rehta hai. Jab insect isko khata hai, tab insect gut ke alkaline pH mein ye active hota hai! Isliye Option (A) bilkul sahi answer hai.",
    "shortcutTrick": "Bt bacterium safe because toxin is inactive protoxin."
  },
  {
    "id": "rp-neet09-q115",
    "track": "NEET",
    "subject": "Biology",
    "chapterId": "neet-set09-115",
    "chapterName": "Organisms and Populations",
    "ncertRef": "NCERT 2026-27 (Organisms and Populations)",
    "yearTag": "NEET PYQ",
    "format": "MCQ",
    "difficulty": "Easy",
    "prompt": "In a population showing logistic growth under limited environmental resources, the rate of population growth is represented by the differential equation:",
    "options": [
      "dN/dt = rN · [(K - N) / K]",
      "dN/dt = rN",
      "dN/dt = rN · [(N - K) / K]",
      "dN/dt = r · [(K - N) / N]"
    ],
    "correctIndex": 0,
    "solutionSteps": [
      "In nature, resources are finite and limited, leading to competition.",
      "A population growing in a habitat with limited resources exhibits logistic growth (Verhulst-Pearl Logistic Growth).",
      "The equation is: dN/dt = rN · [(K - N) / K], where N = population density, r = intrinsic rate of natural increase, K = carrying capacity.",
      "The curve shows a sigmoid (S-shaped) pattern."
    ],
    "hinglishMentorNote": "Logistic growth formula: dN/dt = rN(K - N)/K. Jab N = K ho jata hai, tab population growth rate zero ho jati hai (carrying capacity reached)! Isliye Option (A) bilkul sahi answer hai.",
    "shortcutTrick": "Logistic growth: dN/dt = rN · (K - N)/K."
  },
  {
    "id": "rp-neet09-q116",
    "track": "NEET",
    "subject": "Biology",
    "chapterId": "neet-set09-116",
    "chapterName": "Ecosystem",
    "ncertRef": "NCERT 2026-27 (Ecosystem)",
    "yearTag": "NEET PYQ",
    "format": "MCQ",
    "difficulty": "Moderate",
    "prompt": "According to Lindeman's 10 percent law of energy transfer, what percentage of the energy available at one trophic level is transferred to the next higher trophic level?",
    "options": [
      "10%",
      "1%",
      "50%",
      "20%"
    ],
    "correctIndex": 0,
    "solutionSteps": [
      "Raymond Lindeman (1942) proposed the 10% law of energy transfer.",
      "Only about 10% of the chemical energy captured at each trophic level is converted into biomass and available to the next trophic level.",
      "The remaining 90% is lost largely as metabolic heat during respiration, excretion, and bodily maintenance.",
      "Consequently, ecological pyramids of energy are always upright."
    ],
    "hinglishMentorNote": "Har trophic level pe sirf 10% energy aage transfer hoti hai, baaki 90% heat ke roop mein waste ho jati hai! Isliye food chains 4-5 levels se lambi nahi ho sakti. Isliye Option (A) bilkul sahi answer hai.",
    "shortcutTrick": "Energy transfer across trophic levels = 10%."
  },
  {
    "id": "rp-neet09-q117",
    "track": "NEET",
    "subject": "Biology",
    "chapterId": "neet-set09-117",
    "chapterName": "Biodiversity and Conservation",
    "ncertRef": "NCERT 2026-27 (Biodiversity and Conservation)",
    "yearTag": "NEET PYQ",
    "format": "MCQ",
    "difficulty": "Tough",
    "prompt": "The German naturalist and geographer Alexander von Humboldt observed that within a region, species richness increases with increasing explored area up to a limit, represented by the rectangular hyperbola equation:",
    "options": [
      "log S = log C + Z log A",
      "log S = log Z + C log A",
      "log A = log C + Z log S",
      "S = C + Z · A"
    ],
    "correctIndex": 0,
    "solutionSteps": [
      "Alexander von Humboldt observed the species-area relationship during his explorations in South American jungles.",
      "On a logarithmic scale, the relationship is a straight line described by: log S = log C + Z log A.",
      "Here, S = species richness, A = area, Z = slope of the line (regression coefficient, typically 0.1 to 0.2), C = Y-intercept."
    ],
    "hinglishMentorNote": "Species-Area relationship: log S = log C + Z log A (Alexander von Humboldt). Normal plot rectangular hyperbola hota hai aur log plot straight line! Isliye Option (A) bilkul sahi answer hai.",
    "shortcutTrick": "Species-Area: log S = log C + Z log A."
  },
  {
    "id": "rp-neet09-q118",
    "track": "NEET",
    "subject": "Biology",
    "chapterId": "neet-set09-118",
    "chapterName": "Cell: The Unit of Life",
    "ncertRef": "NCERT 2026-27 (Cell: The Unit of Life)",
    "yearTag": "NEET PYQ",
    "format": "MCQ",
    "difficulty": "Easy",
    "prompt": "Ribosomes found in the cytoplasm of eukaryotic cells are 80S type, consisting of two subunits measuring:",
    "options": [
      "60S and 40S",
      "50S and 30S",
      "60S and 30S",
      "50S and 40S"
    ],
    "correctIndex": 0,
    "solutionSteps": [
      "Eukaryotic cytoplasmic ribosomes are 80S (where S is Svedberg unit, sedimentation coefficient).",
      "They consist of two unequal subunits: a large 60S subunit and a small 40S subunit.",
      "Prokaryotic ribosomes are 70S, composed of a large 50S subunit and a small 30S subunit."
    ],
    "hinglishMentorNote": "Sedimentation non-additive hota hai! Eukaryotic 80S = 60S + 40S. Prokaryotic 70S = 50S + 30S. Yaad rakhne ka direct funda! Isliye Option (A) bilkul sahi answer hai.",
    "shortcutTrick": "80S eukaryotic ribosome = 60S + 40S."
  },
  {
    "id": "rp-neet09-q119",
    "track": "NEET",
    "subject": "Biology",
    "chapterId": "neet-set09-119",
    "chapterName": "Cell Cycle and Cell Division",
    "ncertRef": "NCERT 2026-27 (Cell Cycle and Cell Division)",
    "yearTag": "NEET PYQ",
    "format": "MCQ",
    "difficulty": "Moderate",
    "prompt": "During which phase of the eukaryotic cell cycle does DNA replication and duplication of the centrosome take place?",
    "options": [
      "S phase (Synthesis phase)",
      "G₁ phase",
      "G₂ phase",
      "M phase"
    ],
    "correctIndex": 0,
    "solutionSteps": [
      "During the S phase (Synthesis phase) of interphase, DNA replication takes place in the nucleus, doubling the amount of DNA from 2C to 4C (chromosome number remains 2n).",
      "Simultaneously in the cytoplasm of animal cells, duplication of the centriole/centrosome begins.",
      "G₁ and G₂ phases involve protein and RNA synthesis."
    ],
    "hinglishMentorNote": "DNA replication aur centrosome duplication dono S phase (Synthesis phase) mein hote hain! Chromosome number 2n hi rehta hai par DNA content double ho jata hai. Isliye Option (A) bilkul sahi answer hai.",
    "shortcutTrick": "DNA & centrosome replication = S phase."
  },
  {
    "id": "rp-neet09-q120",
    "track": "NEET",
    "subject": "Biology",
    "chapterId": "neet-set09-120",
    "chapterName": "Biological Classification",
    "ncertRef": "NCERT 2026-27 (Biological Classification)",
    "yearTag": "NEET PYQ",
    "format": "MCQ",
    "difficulty": "Tough",
    "prompt": "The symbiotic association between a fungus and the roots of higher gymnosperms (such as Pinus), which facilitates phosphorus absorption, is called:",
    "options": [
      "Mycorrhiza",
      "Lichen",
      "Coralloid root",
      "Root nodule"
    ],
    "correctIndex": 0,
    "solutionSteps": [
      "Mycorrhiza is a mutualistic symbiotic association between a fungal mycelium and the roots of higher plants like Pinus.",
      "The fungus absorbs essential nutrients, particularly phosphorus, from the soil and transfers them to the plant.",
      "In return, the plant provides carbohydrates and vitamins to the fungus.",
      "Pinus seeds cannot germinate and establish without the presence of mycorrhizae."
    ],
    "hinglishMentorNote": "Pinus roots + Fungus = Mycorrhiza! Phosphorus absorption ke liye obligate association hoti hai. Cycas roots + Cyanobacteria = Coralloid roots. Isliye Option (A) bilkul sahi answer hai.",
    "shortcutTrick": "Fungus + Higher plant roots = Mycorrhiza."
  },
  {
    "id": "rp-neet09-q121",
    "track": "NEET",
    "subject": "Biology",
    "chapterId": "neet-set09-121",
    "chapterName": "Plant Kingdom",
    "ncertRef": "NCERT 2026-27 (Plant Kingdom)",
    "yearTag": "NEET PYQ",
    "format": "MCQ",
    "difficulty": "Easy",
    "prompt": "Floridean starch, which has a structural similarity to amylopectin and glycogen, is the characteristic stored food material of which algal class?",
    "options": [
      "Rhodophyceae (Red algae)",
      "Phaeophyceae (Brown algae)",
      "Chlorophyceae (Green algae)",
      "Xanthophyceae (Yellow-green algae)"
    ],
    "correctIndex": 0,
    "solutionSteps": [
      "Rhodophyceae (red algae) store food reserves in the form of floridean starch.",
      "The structure of floridean starch is very similar to amylopectin and glycogen in having α-1,4-glycosidic linkages with frequent α-1,6 branches.",
      "Phaeophyceae store laminarin and mannitol; Chlorophyceae store starch."
    ],
    "hinglishMentorNote": "Algae stored food chart: Red algae (Rhodophyceae) = Floridean starch! Brown algae = Laminarin & Mannitol! Green algae = Starch! Isliye Option (A) bilkul sahi answer hai.",
    "shortcutTrick": "Floridean starch = Rhodophyceae (Red algae)."
  },
  {
    "id": "rp-neet09-q122",
    "track": "NEET",
    "subject": "Biology",
    "chapterId": "neet-set09-122",
    "chapterName": "Morphology of Flowering Plants",
    "ncertRef": "NCERT 2026-27 (Morphology of Flowering Plants)",
    "yearTag": "NEET PYQ",
    "format": "MCQ",
    "difficulty": "Moderate",
    "prompt": "In a pea flower, the five petals are arranged such that a large upper standard petal overlaps two lateral wing petals, which in turn overlap two small anterior keel petals. This aestivation is known as:",
    "options": [
      "Vexillary (papilionaceous)",
      "Valvate",
      "Twisted",
      "Imbricate"
    ],
    "correctIndex": 0,
    "solutionSteps": [
      "In members of Fabaceae (e.g., pea, bean), there are five petals arranged in vexillary aestivation (1 standard + 2 wings + 2 keels).",
      "The largest posterior petal is the standard (vexillum).",
      "It overlaps the two lateral wings (alae), which in turn overlap the two smallest anterior petals united to form the keel (carina)."
    ],
    "hinglishMentorNote": "Pea flower ki 1 + 2 + (2) petal arrangement ko Vexillary (ya Papilionaceous) aestivation bolte hain: 1 Standard, 2 Wings, 2 Keels! Isliye Option (A) bilkul sahi answer hai.",
    "shortcutTrick": "Pea/Bean flower aestivation = Vexillary (Papilionaceous)."
  },
  {
    "id": "rp-neet09-q123",
    "track": "NEET",
    "subject": "Biology",
    "chapterId": "neet-set09-123",
    "chapterName": "Anatomy of Flowering Plants",
    "ncertRef": "NCERT 2026-27 (Anatomy of Flowering Plants)",
    "yearTag": "NEET PYQ",
    "format": "MCQ",
    "difficulty": "Tough",
    "prompt": "In a dicotyledonous stem, vascular bundles are arranged in a ring and are described as:",
    "options": [
      "Conjoint, collateral, and open (with cambium)",
      "Conjoint, collateral, and closed",
      "Radial and open",
      "Bicollateral and closed"
    ],
    "correctIndex": 0,
    "solutionSteps": [
      "In dicot stems, vascular bundles are arranged in a ring (characteristic diagnostic feature).",
      "Each bundle has xylem and phloem on the same radius (conjoint, collateral).",
      "A strip of intrafascicular cambium is present between xylem and phloem, enabling secondary growth, so the bundle is described as 'open'."
    ],
    "hinglishMentorNote": "Dicot stem vascular bundle: Ring arrangement, Conjoint, Collateral, aur Cambium hone ki wajah se OPEN! Monocot stem mein closed hote hain. Isliye Option (A) bilkul sahi answer hai.",
    "shortcutTrick": "Dicot stem = Conjoint, Collateral, Open."
  },
  {
    "id": "rp-neet09-q124",
    "track": "NEET",
    "subject": "Biology",
    "chapterId": "neet-set09-124",
    "chapterName": "Photosynthesis in Higher Plants",
    "ncertRef": "NCERT 2026-27 (Photosynthesis in Higher Plants)",
    "yearTag": "NEET PYQ",
    "format": "MCQ",
    "difficulty": "Easy",
    "prompt": "In C₄ plants, the primary carbon dioxide (CO₂) fixation enzyme PEP carboxylase (PEPcase) is localized specifically in the:",
    "options": [
      "Mesophyll cells",
      "Bundle sheath cells",
      "Epidermal cells",
      "Guard cells"
    ],
    "correctIndex": 0,
    "solutionSteps": [
      "In C₄ plants (e.g., maize, sugarcane), Kranz anatomy provides spatial separation of carboxylation steps.",
      "Initial CO₂ fixation occurs in mesophyll cells where PEPcase fixes atmospheric CO₂ (as HCO₃⁻) into 4-carbon oxaloacetic acid (OAA).",
      "RuBisCO and the Calvin cycle are restricted exclusively to bundle sheath cells where CO₂ concentration is kept high to avoid photorespiration."
    ],
    "hinglishMentorNote": "C₄ Plants Division of Labor: PEPcase Mesophyll cells mein rehta hai (no RuBisCO there), jabki RuBisCO sirf Bundle Sheath cells mein hota hai! Isliye Option (A) bilkul sahi answer hai.",
    "shortcutTrick": "C₄ plant PEPcase = Mesophyll cells; RuBisCO = Bundle sheath cells."
  },
  {
    "id": "rp-neet09-q125",
    "track": "NEET",
    "subject": "Biology",
    "chapterId": "neet-set09-125",
    "chapterName": "Respiration in Plants",
    "ncertRef": "NCERT 2026-27 (Respiration in Plants)",
    "yearTag": "NEET PYQ",
    "format": "MCQ",
    "difficulty": "Moderate",
    "prompt": "What is the net gain of ATP molecules produced directly by substrate-level phosphorylation during the complete glycolysis of one molecule of glucose?",
    "options": [
      "2 ATP",
      "4 ATP",
      "8 ATP",
      "36 ATP"
    ],
    "correctIndex": 0,
    "solutionSteps": [
      "During glycolysis (EMP pathway) of one glucose molecule:",
      "2 ATP molecules are consumed in preparatory phase (phosphorylation of glucose and fructose-6-phosphate).",
      "4 ATP molecules are produced by substrate-level phosphorylation (2 in 1,3-BPGA → 3-PGA and 2 in PEP → Pyruvate).",
      "Net gain by substrate-level phosphorylation = 4 - 2 = 2 ATP."
    ],
    "hinglishMentorNote": "Substrate level phosphorylation se total 4 ATP bante hain aur 2 ATP kharch hote hain, isliye Glycolysis ka net direct ATP gain = 2 ATP hota hai! Isliye Option (A) bilkul sahi answer hai.",
    "shortcutTrick": "Net ATP from glycolysis directly = 4 - 2 = 2 ATP."
  },
  {
    "id": "rp-neet09-q126",
    "track": "NEET",
    "subject": "Biology",
    "chapterId": "neet-set09-126",
    "chapterName": "Plant Growth and Development",
    "ncertRef": "NCERT 2026-27 (Plant Growth and Development)",
    "yearTag": "NEET PYQ",
    "format": "MCQ",
    "difficulty": "Tough",
    "prompt": "Removal of shoot tips (decapitation) is widely practiced in tea plantations and hedge-making to promote bushy growth because it removes the source of:",
    "options": [
      "Auxin, thereby overcoming apical dominance",
      "Cytokinin, promoting leaf abscission",
      "Gibberellin, preventing internode elongation",
      "Abscisic acid, stimulating seed germination"
    ],
    "correctIndex": 0,
    "solutionSteps": [
      "Apical buds produce auxin (IAA), which travels downward and suppresses the growth of lateral (axillary) buds (apical dominance).",
      "Decapitation (pruning of shoot tip) removes the primary source of auxin.",
      "Freed from apical dominance, lateral buds sprout under cytokinin influence, resulting in dense, bushy growth desired in tea gardens and hedges."
    ],
    "hinglishMentorNote": "Tea gardens mein upar ki tip (decapitation) kaat dete hain taaki Auxin ka apical dominance khatam ho aur side ki branches khoob saari phooten! Isliye Option (A) bilkul sahi answer hai.",
    "shortcutTrick": "Decapitation removes Auxin => overcomes apical dominance => bushy growth."
  },
  {
    "id": "rp-neet09-q127",
    "track": "NEET",
    "subject": "Biology",
    "chapterId": "neet-set09-127",
    "chapterName": "Sexual Reproduction in Flowering Plants",
    "ncertRef": "NCERT 2026-27 (Sexual Reproduction in Flowering Plants)",
    "yearTag": "NEET PYQ",
    "format": "MCQ",
    "difficulty": "Easy",
    "prompt": "The hard, highly sculptured outer protective wall of an angiosperm pollen grain (the exine) is composed of an exceptionally resistant organic substance known as:",
    "options": [
      "Sporopollenin",
      "Cellulose",
      "Pectocellulose",
      "Callose"
    ],
    "correctIndex": 0,
    "solutionSteps": [
      "The outer layer of pollen wall is the exine, made of sporopollenin.",
      "Sporopollenin is one of the most resistant organic biological materials known.",
      "It withstands high temperatures, strong acids, and alkali; no known enzyme can degrade sporopollenin.",
      "Pollen grains are well-preserved as fossils because of the presence of sporopollenin."
    ],
    "hinglishMentorNote": "Pollen grain ki exine SPOROPOLLENIN ki bani hoti hai, jisko koi bhi known enzyme degrade nahi kar sakta! Isliye pollen grains millions of years tak fossilize ho jate hain. Isliye Option (A) bilkul sahi answer hai.",
    "shortcutTrick": "Exine = Sporopollenin (most resistant organic material)."
  },
  {
    "id": "rp-neet09-q128",
    "track": "NEET",
    "subject": "Biology",
    "chapterId": "neet-set09-128",
    "chapterName": "Principles of Inheritance and Variation",
    "ncertRef": "NCERT 2026-27 (Principles of Inheritance and Variation)",
    "yearTag": "NEET PYQ",
    "format": "MCQ",
    "difficulty": "Moderate",
    "prompt": "In human ABO blood groups, alleles I^A and I^B are codominant because when present together in an individual (genotype I^A I^B):",
    "options": [
      "Both types of sugar polymers (A and B antigens) are expressed simultaneously on red blood cells",
      "Only antigen A is expressed",
      "An intermediate hybrid antigen is synthesized",
      "Neither antigen A nor antigen B is expressed"
    ],
    "correctIndex": 0,
    "solutionSteps": [
      "Allele I^A produces A-type sugar polymer; allele I^B produces B-type sugar polymer; allele i produces no sugar.",
      "In an individual with genotype I^A I^B, both alleles express their specific sugar antigens equally and independently on the erythrocyte plasma membrane.",
      "Because both alleles are simultaneously expressed without dominance or blending, this is the classic example of codominance."
    ],
    "hinglishMentorNote": "AB blood group codominance ka best example hai: I^A aur I^B dono sath mein aane par A aur B dono antigens barabar express karte hain! Isliye Option (A) bilkul sahi answer hai.",
    "shortcutTrick": "I^A I^B genotype = Codominance (both antigens expressed)."
  },
  {
    "id": "rp-neet09-q129",
    "track": "NEET",
    "subject": "Biology",
    "chapterId": "neet-set09-129",
    "chapterName": "Molecular Basis of Inheritance",
    "ncertRef": "NCERT 2026-27 (Molecular Basis of Inheritance)",
    "yearTag": "NEET PYQ",
    "format": "MCQ",
    "difficulty": "Tough",
    "prompt": "In the lac operon of Escherichia coli, the repressor protein synthesized constitutively by the i gene binds to which specific regulatory site to prevent transcription?",
    "options": [
      "Operator gene",
      "Promoter gene",
      "Structural gene Z",
      "Terminator site"
    ],
    "correctIndex": 0,
    "solutionSteps": [
      "The lac operon consists of a regulator gene (i), promoter (p), operator (o), and structural genes (z, y, a).",
      "The i gene synthesizes the lac repressor protein continuously.",
      "In the absence of lactose (inducer), the repressor binds tightly to the operator region (lac O).",
      "This physically blocks RNA polymerase from transcribing the structural genes."
    ],
    "hinglishMentorNote": "Lac Operon: Repressor protein jakar OPERATOR region par bind karta hai aur RNA polymerase ko aage badhne se rok deta hai! Lactose aane par repressor inactivates. Isliye Option (A) bilkul sahi answer hai.",
    "shortcutTrick": "Lac repressor binds to Operator gene."
  },
  {
    "id": "rp-neet09-q130",
    "track": "NEET",
    "subject": "Biology",
    "chapterId": "neet-set09-130",
    "chapterName": "Biotechnology: Principles and Processes",
    "ncertRef": "NCERT 2026-27 (Biotechnology: Principles and Processes)",
    "yearTag": "NEET PYQ",
    "format": "MCQ",
    "difficulty": "Easy",
    "prompt": "In agarose gel electrophoresis, the separated DNA fragments can be visualized only after staining with which specific compound followed by exposure to UV radiation?",
    "options": [
      "Ethidium bromide",
      "Methylene blue",
      "Bromophenol blue",
      "Acetocarmine"
    ],
    "correctIndex": 0,
    "solutionSteps": [
      "The separated DNA fragments cannot be seen directly in visible light without staining.",
      "DNA is stained with ethidium bromide (EtBr), an intercalating fluorescent dye.",
      "Upon exposure to ultraviolet (UV) radiation, the DNA bands appear as bright orange-coloured bands.",
      "The bands are subsequently excised and extracted in a process called elution."
    ],
    "hinglishMentorNote": "Agarose gel mein DNA fragments dekhne ke liye Ethidium Bromide se stain karte hain aur UV light mein dekhte hain, jisse bright ORANGE bands dikhte hain! Isliye Option (A) bilkul sahi answer hai.",
    "shortcutTrick": "DNA visualization in gel = Ethidium bromide + UV light (Bright orange bands)."
  },
  {
    "id": "rp-neet09-q131",
    "track": "NEET",
    "subject": "Biology",
    "chapterId": "neet-set09-131",
    "chapterName": "Biotechnology and Its Applications",
    "ncertRef": "NCERT 2026-27 (Biotechnology and Its Applications)",
    "yearTag": "NEET PYQ",
    "format": "MCQ",
    "difficulty": "Moderate",
    "prompt": "The technique of RNA interference (RNAi) used to confer resistance against the nematode parasite Meloidogyne incognita in tobacco roots involves silencing of specific mRNA using:",
    "options": [
      "Complementary double-stranded RNA (dsRNA)",
      "Single-stranded DNA probes",
      "Restriction endonucleases",
      "Antisense proteins"
    ],
    "correctIndex": 0,
    "solutionSteps": [
      "RNA interference (RNAi) is a natural cellular defense mechanism found in all eukaryotic organisms.",
      "Using Agrobacterium vectors, nematode-specific genes were introduced into the host tobacco plant such that both sense and antisense RNA were produced.",
      "These two complementary strands formed double-stranded RNA (dsRNA), which initiated RNAi and cleaved the parasite's mRNA, silencing vital protein expression."
    ],
    "hinglishMentorNote": "RNA interference (RNAi) technique tobacco plant mein Meloidogyne incognita nematode ko rokne ke liye double-stranded RNA (dsRNA) se mRNA ko silence karti hai! Isliye Option (A) bilkul sahi answer hai.",
    "shortcutTrick": "RNAi silencing = Complementary dsRNA."
  },
  {
    "id": "rp-neet09-q132",
    "track": "NEET",
    "subject": "Biology",
    "chapterId": "neet-set09-132",
    "chapterName": "Organisms and Populations",
    "ncertRef": "NCERT 2026-27 (Organisms and Populations)",
    "yearTag": "NEET PYQ",
    "format": "MCQ",
    "difficulty": "Tough",
    "prompt": "The association between epiphytic orchids growing on the branches of a mango tree is an example of:",
    "options": [
      "Commensalism",
      "Mutualism",
      "Parasitism",
      "Amensalism"
    ],
    "correctIndex": 0,
    "solutionSteps": [
      "An epiphytic orchid uses the mango tree branch only for mechanical support and space to receive sunlight.",
      "The orchid derives benefit (+), while the mango tree is neither harmed nor benefited (0).",
      "Hence, this (+, 0) interaction is classified as commensalism."
    ],
    "hinglishMentorNote": "Orchid on mango tree branch: Orchid ko support milta hai (+), par mango tree ko na koi faayda na nuksan (0). This is Commensalism (+, 0)! Isliye Option (A) bilkul sahi answer hai.",
    "shortcutTrick": "Orchid on mango tree = Commensalism (+, 0)."
  },
  {
    "id": "rp-neet09-q133",
    "track": "NEET",
    "subject": "Biology",
    "chapterId": "neet-set09-133",
    "chapterName": "Ecosystem",
    "ncertRef": "NCERT 2026-27 (Ecosystem)",
    "yearTag": "NEET PYQ",
    "format": "MCQ",
    "difficulty": "Easy",
    "prompt": "During primary ecological succession on a bare rock (xerarch succession), which organisms serve as the pioneer species?",
    "options": [
      "Lichens",
      "Bryophytes (mosses)",
      "Annual grasses",
      "Shrubs"
    ],
    "correctIndex": 0,
    "solutionSteps": [
      "Primary succession on bare rock starts with pioneer species that can tolerate extreme desiccation.",
      "Crustose lichens are the pioneer species.",
      "They secrete organic acids that weather the rock into fine soil particles, paving the way for mosses, then grasses, shrubs, and ultimately a climax forest community."
    ],
    "hinglishMentorNote": "Bare rock par sabse pehle Lichens aate hain (pioneers)! Wo acids secrete karke rock ko dissolve karke soil banate hain. Isliye Option (A) bilkul sahi answer hai.",
    "shortcutTrick": "Xerarch pioneer species = Lichens."
  },
  {
    "id": "rp-neet09-q134",
    "track": "NEET",
    "subject": "Biology",
    "chapterId": "neet-set09-134",
    "chapterName": "Biodiversity and Conservation",
    "ncertRef": "NCERT 2026-27 (Biodiversity and Conservation)",
    "yearTag": "NEET PYQ",
    "format": "MCQ",
    "difficulty": "Moderate",
    "prompt": "Which of the following vast tropical rainforest ecosystems is metaphorically called the 'Lungs of the Planet Earth' because of its immense oxygen production and carbon assimilation?",
    "options": [
      "Amazon rainforest in South America",
      "Congo rainforest in Africa",
      "Sundarbans in India and Bangladesh",
      "Taiga forest in Eurasia"
    ],
    "correctIndex": 0,
    "solutionSteps": [
      "The Amazon rainforest in South America is the largest tropical rainforest on Earth, harbouring millions of plant, animal, and insect species.",
      "Because of its gigantic photosynthetic canopy area, it assimilates enormous quantities of atmospheric CO₂ and contributes approximately 20% of Earth's total atmospheric oxygen.",
      "Hence, it is universally designated as the 'Lungs of the Planet Earth'."
    ],
    "hinglishMentorNote": "'Lungs of the Planet Earth' South America ke Amazon Rainforest ko bolte hain! Ye earth ki lagbhag 20% oxygen produce karta hai. Isliye Option (A) bilkul sahi answer hai.",
    "shortcutTrick": "Lungs of the planet Earth = Amazon rainforest."
  },
  {
    "id": "rp-neet09-q135",
    "track": "NEET",
    "subject": "Biology",
    "chapterId": "neet-set09-135",
    "chapterName": "Cell: The Unit of Life",
    "ncertRef": "NCERT 2026-27 (Cell: The Unit of Life)",
    "yearTag": "NEET PYQ",
    "format": "MCQ",
    "difficulty": "Tough",
    "prompt": "The site of synthesis of ribosomal RNA (rRNA) and assembly of ribosomal subunits inside the eukaryotic nucleus is the:",
    "options": [
      "Nucleolus",
      "Nuclear lamina",
      "Kinetochore",
      "Centrosome"
    ],
    "correctIndex": 0,
    "solutionSteps": [
      "The nucleolus is a non-membrane bound dense structure found within the nucleoplasm.",
      "It is the active site for the transcription of precursor ribosomal RNA (rRNA) and the assembly of ribosomal subunits.",
      "Cells actively engaged in protein synthesis have larger and more numerous nucleoli."
    ],
    "hinglishMentorNote": "Nucleolus = Ribosomal RNA (rRNA) synthesis ki factory! Protein synthesis karne wale active cells mein nucleoli bohot prominent hote hain. Isliye Option (A) bilkul sahi answer hai.",
    "shortcutTrick": "rRNA synthesis site = Nucleolus."
  },
  {
    "id": "rp-neet09-q136",
    "track": "NEET",
    "subject": "Biology",
    "chapterId": "neet-set09-136",
    "chapterName": "Cell Cycle and Cell Division",
    "ncertRef": "NCERT 2026-27 (Cell Cycle and Cell Division)",
    "yearTag": "NEET PYQ",
    "format": "MCQ",
    "difficulty": "Easy",
    "prompt": "Colchicine, an alkaloid obtained from Colchicum autumnale, arrests cell division at which specific stage of mitosis by preventing spindle fiber assembly?",
    "options": [
      "Metaphase",
      "Prophase",
      "Anaphase",
      "Telophase"
    ],
    "correctIndex": 0,
    "solutionSteps": [
      "Colchicine binds to tubulin dimers and inhibits the polymerization of microtubules into spindle fibers.",
      "Chromosomes condense and align, but without spindle fibers, sister chromatids cannot separate during anaphase.",
      "Thus, cells are arrested at metaphase, leading to polyploidy (chromosome doubling)."
    ],
    "hinglishMentorNote": "Colchicine spindle fibers ko banne se rokta hai, isliye cells Metaphase pe ruk jate hain aur chromosome count double ho jata hai (polyploidy induce karta hai)! Isliye Option (A) bilkul sahi answer hai.",
    "shortcutTrick": "Colchicine inhibits spindle fibers => arrests at Metaphase."
  },
  {
    "id": "rp-neet09-q137",
    "track": "NEET",
    "subject": "Biology",
    "chapterId": "neet-set09-137",
    "chapterName": "Biological Classification",
    "ncertRef": "NCERT 2026-27 (Biological Classification)",
    "yearTag": "NEET PYQ",
    "format": "MCQ",
    "difficulty": "Moderate",
    "prompt": "Which of the following fungal classes possesses aseptate and coenocytic mycelium?",
    "options": [
      "Phycomycetes",
      "Ascomycetes",
      "Basidiomycetes",
      "Deuteromycetes"
    ],
    "correctIndex": 0,
    "solutionSteps": [
      "Phycomycetes (such as Mucor, Rhizopus, and Albugo) have an aseptate, coenocytic mycelium (multinucleated continuous hyphae lacking transverse septa).",
      "Ascomycetes, Basidiomycetes, and Deuteromycetes have branched and septate mycelium."
    ],
    "hinglishMentorNote": "Phycomycetes (Rhizopus, Mucor, Albugo) ka mycelium aseptate aur coenocytic hota hai! Baaki teeno classes septate aur branched hoti hain. Isliye Option (A) bilkul sahi answer hai.",
    "shortcutTrick": "Aseptate and coenocytic mycelium = Phycomycetes."
  },
  {
    "id": "rp-neet09-q138",
    "track": "NEET",
    "subject": "Biology",
    "chapterId": "neet-set09-138",
    "chapterName": "Plant Kingdom",
    "ncertRef": "NCERT 2026-27 (Plant Kingdom)",
    "yearTag": "NEET PYQ",
    "format": "MCQ",
    "difficulty": "Tough",
    "prompt": "The predominant, free-living, haploid photosynthetic generation in the life cycle of bryophytes (mosses and liverworts) is the:",
    "options": [
      "Gametophyte",
      "Sporophyte",
      "Prothallus",
      "Strobili"
    ],
    "correctIndex": 0,
    "solutionSteps": [
      "In bryophytes, the dominant stage of the life cycle is the independent, photosynthetic, haploid gametophyte.",
      "The diploid sporophyte is multicellular, non-free-living, and physically attached to and nutritionally dependent on the gametophyte.",
      "In vascular plants (pteridophytes, gymnosperms, angiosperms), the sporophyte is the dominant independent generation."
    ],
    "hinglishMentorNote": "Bryophytes mein Gametophyte independent dominant hota hai aur Sporophyte uske upar dependent hota hai! Pteridophytes se aage sporophyte dominant ho jata hai. Isliye Option (A) bilkul sahi answer hai.",
    "shortcutTrick": "Dominant independent generation in Bryophytes = Gametophyte."
  },
  {
    "id": "rp-neet09-q139",
    "track": "NEET",
    "subject": "Biology",
    "chapterId": "neet-set09-139",
    "chapterName": "Morphology of Flowering Plants",
    "ncertRef": "NCERT 2026-27 (Morphology of Flowering Plants)",
    "yearTag": "NEET PYQ",
    "format": "MCQ",
    "difficulty": "Easy",
    "prompt": "Placentation in which ovules develop on the inner wall of the ovary or on peripheral parts, and the ovary is unilocular but becomes two-celled due to the formation of a false septum (replum), is observed in:",
    "options": [
      "Mustard and Argemone (Parietal)",
      "Pea (Marginal)",
      "Tomato and Lemon (Axile)",
      "Dianthus and Primrose (Free central)"
    ],
    "correctIndex": 0,
    "solutionSteps": [
      "In parietal placentation, the ovules develop on the inner wall of the ovary or on peripheral parts.",
      "Ovary is one-chambered, but in Brassica (mustard) and Argemone, it becomes two-chambered due to the formation of a false septum called replum.",
      "In axile placentation, the placenta is axial and the ovules are attached to it in a multilocular ovary."
    ],
    "hinglishMentorNote": "Parietal placentation + False septum (replum) = Mustard aur Argemone! Ye NCERT Morphology ka favourite question hai. Isliye Option (A) bilkul sahi answer hai.",
    "shortcutTrick": "Parietal with replum = Mustard & Argemone."
  },
  {
    "id": "rp-neet09-q140",
    "track": "NEET",
    "subject": "Biology",
    "chapterId": "neet-set09-140",
    "chapterName": "Anatomy of Flowering Plants",
    "ncertRef": "NCERT 2026-27 (Anatomy of Flowering Plants)",
    "yearTag": "NEET PYQ",
    "format": "MCQ",
    "difficulty": "Moderate",
    "prompt": "Large, empty, colourless specialized epidermal cells present along the veins on the adaxial surface of monocot (grass) leaves, which cause leaves to curl inward during water stress, are called:",
    "options": [
      "Bulliform cells",
      "Guard cells",
      "Subsidiary cells",
      "Lenticels"
    ],
    "correctIndex": 0,
    "solutionSteps": [
      "In grasses, certain adaxial epidermal cells along the veins modify themselves into large, empty, colourless cells called bulliform cells (motor cells).",
      "When they absorb water and are turgid, the leaf surface is exposed flat.",
      "When they are flaccid due to water stress, they cause the leaves to curl inwards to minimize water loss by transpiration."
    ],
    "hinglishMentorNote": "Grasses mein paani bachaane ke liye leaves ko roll karne wale bade colourless cells: Bulliform cells (Motor cells)! Isliye Option (A) bilkul sahi answer hai.",
    "shortcutTrick": "Monocot leaf curling cells = Bulliform cells."
  },
  {
    "id": "rp-neet09-q141",
    "track": "NEET",
    "subject": "Biology",
    "chapterId": "neet-set09-141",
    "chapterName": "Photosynthesis in Higher Plants",
    "ncertRef": "NCERT 2026-27 (Photosynthesis in Higher Plants)",
    "yearTag": "NEET PYQ",
    "format": "MCQ",
    "difficulty": "Tough",
    "prompt": "Photorespiration is initiated in chloroplasts when the bifunctional enzyme RuBisCO acts as an oxygenase, reacting with ribulose-1,5-bisphosphate (RuBP) to yield:",
    "options": [
      "One molecule of 3-phosphoglycerate and one molecule of 2-phosphoglycolate",
      "Two molecules of 3-phosphoglycerate",
      "Two molecules of 2-phosphoglycolate",
      "One molecule of oxaloacetate and one molecule of malate"
    ],
    "correctIndex": 0,
    "solutionSteps": [
      "Under high O₂ / CO₂ ratio and high temperature, RuBisCO binds oxygen instead of CO₂.",
      "RuBP (5C) + O₂ → 3-Phosphoglycerate (3C) + 2-Phosphoglycolate (2C).",
      "Phosphoglycolate enters a wasteful metabolic pathway involving chloroplast, peroxisome, and mitochondrion with release of CO₂ and loss of ATP, without producing sugars."
    ],
    "hinglishMentorNote": "Photorespiration mein RuBisCO oxygen ke sath judta hai aur RuBP ko 1 molecule 3-PGA (3C) + 1 molecule Phosphoglycolate (2C) mein tod deta hai! Isliye Option (A) bilkul sahi answer hai.",
    "shortcutTrick": "RuBP + O₂ via RuBisCO => 1 PGA (3C) + 1 Phosphoglycolate (2C)."
  },
  {
    "id": "rp-neet09-q142",
    "track": "NEET",
    "subject": "Biology",
    "chapterId": "neet-set09-142",
    "chapterName": "Respiration in Plants",
    "ncertRef": "NCERT 2026-27 (Respiration in Plants)",
    "yearTag": "NEET PYQ",
    "format": "MCQ",
    "difficulty": "Easy",
    "prompt": "The Respiratory Quotient (RQ = volume of CO₂ evolved / volume of O₂ consumed) during the complete aerobic respiration of a fat (such as tripalmitin) is:",
    "options": [
      "0.7",
      "1.0",
      "0.9",
      "0.4"
    ],
    "correctIndex": 0,
    "solutionSteps": [
      "Respiratory quotient equation for tripalmitin (C₅₁H₉₈O₆):",
      "2(C₅₁H₉₈O₆) + 145 O₂ → 102 CO₂ + 98 H₂O + energy.",
      "RQ = 102 CO₂ / 145 O₂ = 0.703 ≈ 0.7.",
      "For carbohydrates RQ = 1.0; for proteins RQ ≈ 0.9."
    ],
    "hinglishMentorNote": "RQ Values Pakki Yaad Rakho: Carbohydrates (Glucose) = 1.0! Fats (Tripalmitin) = 0.7! Proteins = 0.9! Organic acids = >1.0. Isliye Option (A) bilkul sahi answer hai.",
    "shortcutTrick": "RQ of Tripalmitin (fat) = 102/145 = 0.7."
  },
  {
    "id": "rp-neet09-q143",
    "track": "NEET",
    "subject": "Biology",
    "chapterId": "neet-set09-143",
    "chapterName": "Plant Growth and Development",
    "ncertRef": "NCERT 2026-27 (Plant Growth and Development)",
    "yearTag": "NEET PYQ",
    "format": "MCQ",
    "difficulty": "Moderate",
    "prompt": "The gaseous plant growth regulator ethylene promotes which of the following physiological processes in plants?",
    "options": [
      "Rapid ripening of fleshy fruits and abscission of leaves/flowers",
      "Stomatal closure during water stress",
      "Xylem differentiation and apical dominance",
      "Bolting in cabbage and beet"
    ],
    "correctIndex": 0,
    "solutionSteps": [
      "Ethylene (C₂H₄) is a gaseous phytohormone synthesized in large amounts by tissues undergoing senescence and ripening fruits.",
      "It accelerates fruit ripening by inducing a respiratory climacteric (sudden rise in respiration).",
      "It also promotes abscission of leaves, flowers, and fruits, and breaks seed and bud dormancy."
    ],
    "hinglishMentorNote": "Gaseous hormone Ethylene fruits ko pakata hai (respiratory climacteric) aur leaves/flowers ki senescence aur abscission karwata hai! Isliye Option (A) bilkul sahi answer hai.",
    "shortcutTrick": "Fruit ripening + Abscission = Ethylene."
  },
  {
    "id": "rp-neet09-q144",
    "track": "NEET",
    "subject": "Biology",
    "chapterId": "neet-set09-144",
    "chapterName": "Sexual Reproduction in Flowering Plants",
    "ncertRef": "NCERT 2026-27 (Sexual Reproduction in Flowering Plants)",
    "yearTag": "NEET PYQ",
    "format": "MCQ",
    "difficulty": "Tough",
    "prompt": "Transfer of pollen grains from the anther to the stigma of another flower on the SAME plant is terminally classified as:",
    "options": [
      "Geitonogamy (genetically self-pollination, ecologically cross-pollination)",
      "Autogamy (pure self-pollination)",
      "Xenogamy (pure cross-pollination)",
      "Cleistogamy"
    ],
    "correctIndex": 0,
    "solutionSteps": [
      "Geitonogamy is the transfer of pollen grains from an anther of one flower to the stigma of another flower on the same plant.",
      "Functionally and ecologically, it involves a pollinating agent (like wind, insects) and resembles cross-pollination.",
      "Genetically, because all pollen grains come from the same individual plant, it is strictly equivalent to autogamy (self-pollination)."
    ],
    "hinglishMentorNote": "Same plant ke do alag flowers ke beech pollination = Geitonogamy! Functionally cross-pollination lagta hai par genetically self-pollination hi hota hai. Isliye Option (A) bilkul sahi answer hai.",
    "shortcutTrick": "Same plant, different flowers = Geitonogamy."
  },
  {
    "id": "rp-neet09-q145",
    "track": "NEET",
    "subject": "Biology",
    "chapterId": "neet-set09-145",
    "chapterName": "Principles of Inheritance and Variation",
    "ncertRef": "NCERT 2026-27 (Principles of Inheritance and Variation)",
    "yearTag": "NEET PYQ",
    "format": "MCQ",
    "difficulty": "Easy",
    "prompt": "A cross between a plant heterozygous for tallness and round seed (TtRr) and a double recessive dwarf wrinkled plant (ttrr) produces progeny in what phenotypic ratio?",
    "options": [
      "1 : 1 : 1 : 1",
      "9 : 3 : 3 : 1",
      "3 : 1",
      "1 : 2 : 1"
    ],
    "correctIndex": 0,
    "solutionSteps": [
      "This is a classic dihybrid test cross: TtRr × ttrr.",
      "The heterozygous parent produces four gamete types in equal proportion: TR (1/4), Tr (1/4), tR (1/4), tr (1/4).",
      "The homozygous recessive parent produces only 'tr' gametes.",
      "Progeny phenotypes: Tall Round (1) : Tall Wrinkled (1) : Dwarf Round (1) : Dwarf Wrinkled (1) = 1 : 1 : 1 : 1."
    ],
    "hinglishMentorNote": "Dihybrid Test Cross (TtRr × ttrr) ka ratio hamesha 1 : 1 : 1 : 1 hota hai! 9:3:3:1 selfing (TtRr × TtRr) mein aata hai. Isliye Option (A) bilkul sahi answer hai.",
    "shortcutTrick": "Dihybrid test cross ratio = 1 : 1 : 1 : 1."
  },
  {
    "id": "rp-neet09-q146",
    "track": "NEET",
    "subject": "Biology",
    "chapterId": "neet-set09-146",
    "chapterName": "Molecular Basis of Inheritance",
    "ncertRef": "NCERT 2026-27 (Molecular Basis of Inheritance)",
    "yearTag": "NEET PYQ",
    "format": "MCQ",
    "difficulty": "Moderate",
    "prompt": "In Hershey and Chase's classic blender experiment (1952) demonstrating DNA as genetic material, bacteriophage T2 proteins and DNA were labeled with which radioisotopes respectively?",
    "options": [
      "³⁵S in protein coat and ³²P in viral DNA",
      "³²P in protein coat and ³⁵S in viral DNA",
      "¹⁵N in protein coat and ¹⁴C in viral DNA",
      "³H in protein coat and ³²P in viral DNA"
    ],
    "correctIndex": 0,
    "solutionSteps": [
      "Hershey and Chase used bacteriophage T2 infecting E. coli.",
      "Proteins contain sulfur (in methionine and cysteine) but no phosphorus, so viral proteins were labeled with radioactive ³⁵S.",
      "DNA contains phosphorus (in phosphodiester backbones) but no sulfur, so viral DNA was labeled with radioactive ³²P.",
      "Only ³²P entered the bacteria, unequivocally proving DNA is the genetic material."
    ],
    "hinglishMentorNote": "Hershey-Chase: Sulfur (³⁵S) Protein mein hota hai, Phosphorus (³²P) DNA mein hota hai! Bacteria ke andar ³²P mila, jisse prove hua DNA genetic material hai. Isliye Option (A) bilkul sahi answer hai.",
    "shortcutTrick": "Protein labeled with ³⁵S; DNA labeled with ³²P."
  },
  {
    "id": "rp-neet09-q147",
    "track": "NEET",
    "subject": "Biology",
    "chapterId": "neet-set09-147",
    "chapterName": "Biotechnology: Principles and Processes",
    "ncertRef": "NCERT 2026-27 (Biotechnology: Principles and Processes)",
    "yearTag": "NEET PYQ",
    "format": "MCQ",
    "difficulty": "Tough",
    "prompt": "During the preparation of chemically competent bacterial cells (such as E. coli) for plasmid transformation, treatment with a specific concentration of divalent calcium ions (Ca²⁺) functions to:",
    "options": [
      "Increase cell wall and membrane permeability so DNA enters through pores",
      "Lyse the bacterial cell wall permanently",
      "Act as a template for DNA polymerase",
      "Synthesize antibiotic resistance markers"
    ],
    "correctIndex": 0,
    "solutionSteps": [
      "Since DNA is a hydrophilic molecule, it cannot normally pass through hydrophobic bacterial cell membranes.",
      "Treating bacterial cells with a specific concentration of a divalent cation such as calcium (Ca²⁺) increases the efficiency with which DNA enters the bacterium through pores in its cell wall.",
      "This is followed by incubating the cells with recombinant DNA on ice, applying a brief heat shock at 42°C, and returning them to ice."
    ],
    "hinglishMentorNote": "Competent cells banane ke liye Divalent cation (Ca²⁺) use karte hain jo bacterial cell wall/membrane ki permeability badha deta hai taaki plasmid DNA aasani se enter kar sake! Isliye Option (A) bilkul sahi answer hai.",
    "shortcutTrick": "Ca²⁺ treatment => increases bacterial membrane permeability to DNA."
  },
  {
    "id": "rp-neet09-q148",
    "track": "NEET",
    "subject": "Biology",
    "chapterId": "neet-set09-148",
    "chapterName": "Biotechnology and Its Applications",
    "ncertRef": "NCERT 2026-27 (Biotechnology and Its Applications)",
    "yearTag": "NEET PYQ",
    "format": "MCQ",
    "difficulty": "Easy",
    "prompt": "The genetically engineered Bt cotton crop varieties produce specific insecticidal Cry proteins; the genes cryIAc and cryIIAb control which agricultural pest?",
    "options": [
      "Cotton bollworms",
      "Corn borer",
      "Tobacco budworm",
      "Armyworm"
    ],
    "correctIndex": 0,
    "solutionSteps": [
      "According to NCERT Biotechnology and its Applications:",
      "The genes cryIAc and cryIIAb control cotton bollworms.",
      "The gene cryIAb controls the corn borer pest."
    ],
    "hinglishMentorNote": "NCERT Mnemonic: cryIAc & cryIIAb = Cotton bollworms! cryIAb = Corn borer! Ye direct matching question NEET mein repeated hai. Isliye Option (A) bilkul sahi answer hai.",
    "shortcutTrick": "cryIAc & cryIIAb = Cotton bollworms; cryIAb = Corn borer."
  },
  {
    "id": "rp-neet09-q149",
    "track": "NEET",
    "subject": "Biology",
    "chapterId": "neet-set09-149",
    "chapterName": "Ecosystem",
    "ncertRef": "NCERT 2026-27 (Ecosystem)",
    "yearTag": "NEET PYQ",
    "format": "MCQ",
    "difficulty": "Moderate",
    "prompt": "In a terrestrial ecosystem, the relationship between Gross Primary Productivity (GPP) and Net Primary Productivity (NPP) is expressed as:",
    "options": [
      "NPP = GPP - R (where R is respiratory loss)",
      "GPP = NPP - R",
      "NPP = GPP + R",
      "NPP = GPP / R"
    ],
    "correctIndex": 0,
    "solutionSteps": [
      "Gross Primary Productivity (GPP) is the total rate of production of organic matter during photosynthesis.",
      "A considerable fraction of this energy is utilized by plants in cellular respiration (R).",
      "Net Primary Productivity (NPP) is the remaining available biomass for heterotrophic consumption: NPP = GPP - R."
    ],
    "hinglishMentorNote": "Net Primary Productivity = Gross Primary Productivity minus Respiration loss: NPP = GPP - R! Isliye Option (A) bilkul sahi answer hai.",
    "shortcutTrick": "NPP = GPP - R."
  },
  {
    "id": "rp-neet09-q150",
    "track": "NEET",
    "subject": "Biology",
    "chapterId": "neet-set09-150",
    "chapterName": "Biodiversity and Conservation",
    "ncertRef": "NCERT 2026-27 (Biodiversity and Conservation)",
    "yearTag": "NEET PYQ",
    "format": "MCQ",
    "difficulty": "Tough",
    "prompt": "Which of the following regions is recognized as one of the three major global biodiversity hotspots covering India?",
    "options": [
      "Western Ghats and Sri Lanka",
      "Gangetic Plain",
      "Thar Desert",
      "Deccan Plateau"
    ],
    "correctIndex": 0,
    "solutionSteps": [
      "Biodiversity hotspots are regions with exceptionally high levels of species richness and high degree of endemism, under severe threat.",
      "Originally 25 and now 36 global hotspots exist.",
      "Three hotspots cover India's high biodiversity: Western Ghats and Sri Lanka, Indo-Burma, and Himalaya."
    ],
    "hinglishMentorNote": "India ke three global biodiversity hotspots: Western Ghats and Sri Lanka, Indo-Burma, aur Himalaya! Isliye Option (A) bilkul sahi answer hai.",
    "shortcutTrick": "India hotspots: Western Ghats, Indo-Burma, Himalayas."
  },
  {
    "id": "rp-neet09-q151",
    "track": "NEET",
    "subject": "Biology",
    "chapterId": "neet-set09-151",
    "chapterName": "Animal Kingdom",
    "ncertRef": "NCERT 2026-27 (Animal Kingdom)",
    "yearTag": "NEET PYQ",
    "format": "MCQ",
    "difficulty": "Easy",
    "prompt": "The specialized flagellated collar cells that line the spongocoel and radial canals of sponges (Phylum Porifera) to maintain water currents are known as:",
    "options": [
      "Choanocytes (collar cells)",
      "Cnidocytes",
      "Pinacocytes",
      "Archaeocytes"
    ],
    "correctIndex": 0,
    "solutionSteps": [
      "Sponges possess a unique water transport or canal system.",
      "Water enters through microscopic pores (ostia) in the body wall into a central cavity, the spongocoel, and exits through the osculum.",
      "Choanocytes, or collar cells, line the spongocoel and the canals; their beating flagella maintain water current for food capture, respiratory exchange, and waste removal."
    ],
    "hinglishMentorNote": "Porifera (sponges) ka defining feature: Spongocoel ko line karne wale flagellated collar cells ko Choanocytes kehte hain! Isliye Option (A) bilkul sahi answer hai.",
    "shortcutTrick": "Sponges lining collar cells = Choanocytes."
  },
  {
    "id": "rp-neet09-q152",
    "track": "NEET",
    "subject": "Biology",
    "chapterId": "neet-set09-152",
    "chapterName": "Structural Organisation in Animals",
    "ncertRef": "NCERT 2026-27 (Structural Organisation in Animals)",
    "yearTag": "NEET PYQ",
    "format": "MCQ",
    "difficulty": "Moderate",
    "prompt": "Ciliated epithelial tissue, which functions to move particles or mucus in a specific direction over the epithelial surface, is typically found lining the inner surfaces of:",
    "options": [
      "Bronchioles and fallopian tubes (oviducts)",
      "Stomach and intestine",
      "Proximal convoluted tubules of nephron",
      "Blood capillaries and alveoli"
    ],
    "correctIndex": 0,
    "solutionSteps": [
      "If the columnar or cuboidal epithelial cells bear cilia on their free surfaces, they are called ciliated epithelium.",
      "Their rhythmic ciliary beat moves particles, mucus, or the ovum in a specific coordinated direction.",
      "They are present mainly on the inner surface of hollow organs like bronchioles (airway clearance) and fallopian tubes (egg transport toward uterus)."
    ],
    "hinglishMentorNote": "Ciliated epithelium ka NCERT benchmark pair: Bronchioles (mucus movement) aur Fallopian tubes (ovum movement)! Isliye Option (A) bilkul sahi answer hai.",
    "shortcutTrick": "Ciliated epithelium = Bronchioles & Fallopian tubes."
  },
  {
    "id": "rp-neet09-q153",
    "track": "NEET",
    "subject": "Biology",
    "chapterId": "neet-set09-153",
    "chapterName": "Breathing and Exchange of Gases",
    "ncertRef": "NCERT 2026-27 (Breathing and Exchange of Gases)",
    "yearTag": "NEET PYQ",
    "format": "MCQ",
    "difficulty": "Tough",
    "prompt": "The partial pressure of oxygen (pO₂) in human alveolar air and in systemic arterial blood are respectively:",
    "options": [
      "104 mmHg and 95 mmHg",
      "159 mmHg and 40 mmHg",
      "40 mmHg and 45 mmHg",
      "104 mmHg and 40 mmHg"
    ],
    "correctIndex": 0,
    "solutionSteps": [
      "According to NCERT Respiratory Gas Exchange Table:",
      "Atmospheric air: pO₂ = 159 mmHg, pCO₂ = 0.3 mmHg.",
      "Alveoli: pO₂ = 104 mmHg, pCO₂ = 40 mmHg.",
      "Deoxygenated blood: pO₂ = 40 mmHg, pCO₂ = 45 mmHg.",
      "Oxygenated arterial blood: pO₂ = 95 mmHg, pCO₂ = 40 mmHg.",
      "Tissues: pO₂ = 40 mmHg, pCO₂ = 45 mmHg."
    ],
    "hinglishMentorNote": "Alveoli mein pO₂ = 104 mmHg hota hai aur oxygenated blood mein pO₂ = 95 mmHg hota hai! Deoxygenated blood mein 40 mmHg hota hai. Isliye Option (A) bilkul sahi answer hai.",
    "shortcutTrick": "pO₂: Alveoli = 104 mmHg; Arterial blood = 95 mmHg."
  },
  {
    "id": "rp-neet09-q154",
    "track": "NEET",
    "subject": "Biology",
    "chapterId": "neet-set09-154",
    "chapterName": "Body Fluids and Circulation",
    "ncertRef": "NCERT 2026-27 (Body Fluids and Circulation)",
    "yearTag": "NEET PYQ",
    "format": "MCQ",
    "difficulty": "Easy",
    "prompt": "The Sino-Atrial Node (SA node) is called the natural pacemaker of the human heart because it:",
    "options": [
      "Generates the maximum frequency of rhythmic action potentials (70-75 per minute)",
      "Directly contracts both ventricular walls",
      "Possesses the slowest conduction rate in the heart",
      "Prevents the backflow of blood into veins"
    ],
    "correctIndex": 0,
    "solutionSteps": [
      "The nodal musculature has the inherent ability to generate action potentials without any external stimuli (auto-excitable).",
      "The SA node can generate the maximum number of action potentials, about 70-75 min⁻¹.",
      "It initiates and maintains the rhythmic contractile activity of the entire heart, hence it is designated the pacemaker."
    ],
    "hinglishMentorNote": "SA node ko Pacemaker isliye bolte hain kyunki ye heart ke nodal tissue mein sabse zyada action potentials (70-75 / min) generate karta hai! Isliye Option (A) bilkul sahi answer hai.",
    "shortcutTrick": "Pacemaker = SA node (70-75 action potentials/min)."
  },
  {
    "id": "rp-neet09-q155",
    "track": "NEET",
    "subject": "Biology",
    "chapterId": "neet-set09-155",
    "chapterName": "Excretory Products and their Elimination",
    "ncertRef": "NCERT 2026-27 (Excretory Products and their Elimination)",
    "yearTag": "NEET PYQ",
    "format": "MCQ",
    "difficulty": "Moderate",
    "prompt": "In the human nephron, approximately 70-80% of electrolytes and water, along with virtually all essential nutrients (glucose, amino acids), are reabsorbed by the:",
    "options": [
      "Proximal Convoluted Tubule (PCT)",
      "Distal Convoluted Tubule (DCT)",
      "Descending limb of loop of Henle",
      "Collecting duct"
    ],
    "correctIndex": 0,
    "solutionSteps": [
      "The proximal convoluted tubule (PCT) is lined by simple cuboidal brush border epithelium which enormously increases the surface area for reabsorption.",
      "Nearly all of the essential nutrients (100% glucose, amino acids) and 70-80% of electrolytes and water are reabsorbed in this segment.",
      "It also helps to maintain pH and ionic balance of body fluids."
    ],
    "hinglishMentorNote": "Nephron ka workhorse: Proximal Convoluted Tubule (PCT)! Yahan 70-80% water aur electrolytes aur 100% glucose brush border epithelium se reabsorb ho jate hain. Isliye Option (A) bilkul sahi answer hai.",
    "shortcutTrick": "70-80% reabsorption = Proximal Convoluted Tubule (PCT)."
  },
  {
    "id": "rp-neet09-q156",
    "track": "NEET",
    "subject": "Biology",
    "chapterId": "neet-set09-156",
    "chapterName": "Locomotion and Movement",
    "ncertRef": "NCERT 2026-27 (Locomotion and Movement)",
    "yearTag": "NEET PYQ",
    "format": "MCQ",
    "difficulty": "Tough",
    "prompt": "The globular head of a myosin molecule (cross-arm of heavy meromyosin) functions actively as:",
    "options": [
      "An active ATPase enzyme with binding sites for ATP and actin",
      "A passive structural linker only",
      "A calcium ion reservoir",
      "A troponin-binding filament"
    ],
    "correctIndex": 0,
    "solutionSteps": [
      "Each myosin (thick) filament is a polymer of many monomeric proteins called meromyosins.",
      "A meromyosin consists of a globular head with a short arm (Heavy Meromyosin, HMM) and a tail (Light Meromyosin, LMM).",
      "The globular head is an active ATPase enzyme and has specific binding sites for ATP and active sites for actin filaments."
    ],
    "hinglishMentorNote": "Myosin head (HMM) ek active ATPase enzyme hota hai jiske paas ATP binding site aur Actin binding site dono hoti hain! Isliye Option (A) bilkul sahi answer hai.",
    "shortcutTrick": "Myosin head = Active ATPase enzyme + ATP/Actin binding sites."
  },
  {
    "id": "rp-neet09-q157",
    "track": "NEET",
    "subject": "Biology",
    "chapterId": "neet-set09-157",
    "chapterName": "Neural Control and Coordination",
    "ncertRef": "NCERT 2026-27 (Neural Control and Coordination)",
    "yearTag": "NEET PYQ",
    "format": "MCQ",
    "difficulty": "Easy",
    "prompt": "During the resting state of an unexcited nerve axon, the resting membrane potential (approximately -70 mV) is maintained by the electrogenic sodium-potassium pump, which transports:",
    "options": [
      "3 Na⁺ outwards for every 2 K⁺ transported inwards",
      "2 Na⁺ outwards for every 3 K⁺ transported inwards",
      "3 Na⁺ inwards for every 2 K⁺ transported outwards",
      "Equal numbers of Na⁺ and K⁺ ions"
    ],
    "correctIndex": 0,
    "solutionSteps": [
      "The axonal membrane at rest is more permeable to potassium ions (K⁺) and nearly impermeable to sodium ions (Na⁺).",
      "The ionic gradients across the resting membrane are actively maintained by the Na⁺/K⁺ pump.",
      "Using energy from 1 ATP molecule, this carrier protein transports 3 Na⁺ outwards into extracellular fluid for every 2 K⁺ transported inwards into axoplasm.",
      "This unequal positive charge transfer makes the inner axonal surface negatively charged (-70 mV)."
    ],
    "hinglishMentorNote": "Na⁺/K⁺ ATPase pump: 3 Na⁺ BAHAR phenkta hai aur 2 K⁺ ANDAR laata hai (3 Out / 2 In)! Isse andar negative potential (-70 mV) banta hai. Isliye Option (A) bilkul sahi answer hai.",
    "shortcutTrick": "Na⁺/K⁺ pump = 3 Na⁺ OUT / 2 K⁺ IN."
  },
  {
    "id": "rp-neet09-q158",
    "track": "NEET",
    "subject": "Biology",
    "chapterId": "neet-set09-158",
    "chapterName": "Chemical Coordination and Integration",
    "ncertRef": "NCERT 2026-27 (Chemical Coordination and Integration)",
    "yearTag": "NEET PYQ",
    "format": "MCQ",
    "difficulty": "Moderate",
    "prompt": "Which endocrine gland synthesizes and secretes the peptide hormone melatonin, which plays an essential role in regulating the 24-hour diurnal rhythm (sleep-wake cycle) of the human body?",
    "options": [
      "Pineal gland",
      "Thymus gland",
      "Thyroid gland",
      "Adrenal cortex"
    ],
    "correctIndex": 0,
    "solutionSteps": [
      "The pineal gland is located on the dorsal side of forebrain.",
      "It secretes a hormone called melatonin.",
      "Melatonin plays a very important role in the regulation of a 24-hour (diurnal) rhythm of our body, such as sleep-wake cycle, body temperature, metabolism, pigmentation, and menstrual cycle."
    ],
    "hinglishMentorNote": "Pineal gland Melatonin hormone release karta hai jo hamari 24-hour biological clock (sleep-wake cycle) ko control karta hai! Isliye Option (A) bilkul sahi answer hai.",
    "shortcutTrick": "Sleep-wake cycle / Diurnal rhythm = Melatonin from Pineal gland."
  },
  {
    "id": "rp-neet09-q159",
    "track": "NEET",
    "subject": "Biology",
    "chapterId": "neet-set09-159",
    "chapterName": "Human Reproduction",
    "ncertRef": "NCERT 2026-27 (Human Reproduction)",
    "yearTag": "NEET PYQ",
    "format": "MCQ",
    "difficulty": "Tough",
    "prompt": "The surge of which pituitary gonadotropin hormone induces the rupture of the mature Graafian follicle and causes the release of an ovum (ovulation) on around the 14th day of the menstrual cycle?",
    "options": [
      "Luteinizing Hormone (LH)",
      "Follicle Stimulating Hormone (FSH)",
      "Progesterone",
      "Human Chorionic Gonadotropin (hCG)"
    ],
    "correctIndex": 0,
    "solutionSteps": [
      "Both LH and FSH attain a peak level in the middle of menstrual cycle (around 14th day).",
      "Rapid secretion of LH leading to its maximum level during the mid-cycle is called the 'LH surge'.",
      "LH surge induces rupture of the mature Graafian follicle, releasing the secondary oocyte into the peritoneal cavity (ovulation)."
    ],
    "hinglishMentorNote": "Ovulation trigger = LH Surge! Mid-cycle (day 14) par LH ka level achanak peak pe jata hai jisse Graafian follicle rupture hoke ovum bahar nikalta hai. Isliye Option (A) bilkul sahi answer hai.",
    "shortcutTrick": "Ovulation = Induced by LH surge."
  },
  {
    "id": "rp-neet09-q160",
    "track": "NEET",
    "subject": "Biology",
    "chapterId": "neet-set09-160",
    "chapterName": "Reproductive Health",
    "ncertRef": "NCERT 2026-27 (Reproductive Health)",
    "yearTag": "NEET PYQ",
    "format": "MCQ",
    "difficulty": "Easy",
    "prompt": "Lactational amenorrhea, a natural contraceptive method based on the absence of menstruation and ovulation during intense breastfeeding, is considered effective up to a maximum period of:",
    "options": [
      "6 months following parturition",
      "1 year following parturition",
      "3 months following parturition",
      "2 years following parturition"
    ],
    "correctIndex": 0,
    "solutionSteps": [
      "Lactational amenorrhea is based on the physiological principle that ovulation does not occur during the period of intense lactation following parturition.",
      "High levels of prolactin inhibit the release of GnRH and gonadotropins (LH and FSH).",
      "As long as the mother breastfeeds the infant fully, chances of conception are almost nil.",
      "However, this natural method has been reported to be effective only up to a maximum period of six months following parturition."
    ],
    "hinglishMentorNote": "Lactational amenorrhea maximum 6 MONTHS tak effective hota hai! Intense lactation mein prolactin GnRH ko suppress karta hai jisse ovulation nahi hota. Isliye Option (A) bilkul sahi answer hai.",
    "shortcutTrick": "Lactational amenorrhea = Effective up to 6 months."
  },
  {
    "id": "rp-neet09-q161",
    "track": "NEET",
    "subject": "Biology",
    "chapterId": "neet-set09-161",
    "chapterName": "Evolution",
    "ncertRef": "NCERT 2026-27 (Evolution)",
    "yearTag": "NEET PYQ",
    "format": "MCQ",
    "difficulty": "Moderate",
    "prompt": "The wings of a butterfly and the wings of a bird look structurally different and possess different anatomical origins, but perform the identical function of flight. These structures represent:",
    "options": [
      "Analogous structures resulting from convergent evolution",
      "Homologous structures resulting from divergent evolution",
      "Vestigial organs resulting from regression",
      "Atavistic structures"
    ],
    "correctIndex": 0,
    "solutionSteps": [
      "Wings of a butterfly (folds of chitinous exoskeleton) and wings of a bird (forelimbs supported by bones and feathers) have entirely different anatomical structures and embryonic origins.",
      "However, they perform the same function of flight in response to similar environmental selection pressures.",
      "Such structures with different origin but similar function are analogous organs, which are the result of convergent evolution."
    ],
    "hinglishMentorNote": "Anatomy alag + Function same = Analogous organs (Convergent Evolution)! Mnemonic: AC (Analogous - Convergent) vs HD (Homologous - Divergent). Isliye Option (A) bilkul sahi answer hai.",
    "shortcutTrick": "Butterfly & bird wings = Analogous (Convergent evolution)."
  },
  {
    "id": "rp-neet09-q162",
    "track": "NEET",
    "subject": "Biology",
    "chapterId": "neet-set09-162",
    "chapterName": "Human Health and Disease",
    "ncertRef": "NCERT 2026-27 (Human Health and Disease)",
    "yearTag": "NEET PYQ",
    "format": "MCQ",
    "difficulty": "Tough",
    "prompt": "The infective stage of Plasmodium that enters the human body through the bite of an infected female Anopheles mosquito is the:",
    "options": [
      "Sporozoite",
      "Trophozoite",
      "Gametocyte",
      "Merozoite"
    ],
    "correctIndex": 0,
    "solutionSteps": [
      "When an infected female Anopheles mosquito bites a human host, Plasmodium is inoculated into human blood along with mosquito saliva in the form of motile, spindle-shaped sporozoites.",
      "Sporozoites initially travel through the bloodstream and enter liver hepatocytes, initiating the pre-erythrocytic schizogony cycle.",
      "Gametocytes develop in human RBCs and are picked up by the mosquito."
    ],
    "hinglishMentorNote": "Malaria parasite ki human infective stage = SPOROZOITE! Mosquito ke salivary gland mein rehte hain aur kaatne par human blood mein enter karte hain. Isliye Option (A) bilkul sahi answer hai.",
    "shortcutTrick": "Infective stage of Plasmodium for humans = Sporozoite."
  },
  {
    "id": "rp-neet09-q163",
    "track": "NEET",
    "subject": "Biology",
    "chapterId": "neet-set09-163",
    "chapterName": "Animal Kingdom",
    "ncertRef": "NCERT 2026-27 (Animal Kingdom)",
    "yearTag": "NEET PYQ",
    "format": "MCQ",
    "difficulty": "Easy",
    "prompt": "Which one of the following phyla possesses an open circulatory system and an exoskeleton made of chitin that is periodically shed through ecdysis?",
    "options": [
      "Arthropoda",
      "Annelida",
      "Mollusca",
      "Platyhelminthes"
    ],
    "correctIndex": 0,
    "solutionSteps": [
      "Phylum Arthropoda is the largest phylum of Animalia.",
      "They possess jointed appendages, bilateral symmetry, open circulatory system with haemolymph, and a tough non-living chitinous exoskeleton.",
      "To allow body growth, this chitinous cuticular exoskeleton is periodically shed in a process known as ecdysis or moulting."
    ],
    "hinglishMentorNote": "Arthropoda: Jointed legs, Chitinous exoskeleton (moulting/ecdysis hoti hai), aur open circulatory system! Isliye Option (A) bilkul sahi answer hai.",
    "shortcutTrick": "Chitinous exoskeleton + ecdysis = Arthropoda."
  },
  {
    "id": "rp-neet09-q164",
    "track": "NEET",
    "subject": "Biology",
    "chapterId": "neet-set09-164",
    "chapterName": "Structural Organisation in Animals",
    "ncertRef": "NCERT 2026-27 (Structural Organisation in Animals)",
    "yearTag": "NEET PYQ",
    "format": "MCQ",
    "difficulty": "Moderate",
    "prompt": "Each compound eye of the common cockroach consists of approximately 2000 hexagonal visual units termed:",
    "options": [
      "Ommatidia",
      "Ocelli",
      "Fenestrae",
      "Rhabdoms"
    ],
    "correctIndex": 0,
    "solutionSteps": [
      "The head of cockroach bears a pair of large, black, kidney-shaped compound eyes.",
      "Each compound eye consists of about 2000 hexagonal visual units called ommatidia (singular: ommatidium).",
      "With the help of several ommatidia, a cockroach can receive several images of an object.",
      "This kind of vision is known as mosaic vision, characterized by more sensitivity but less resolution, being common during night (nocturnal vision)."
    ],
    "hinglishMentorNote": "Cockroach ke compound eye mein ~2000 hexagonal units hote hain jinhe OMMATIDIA bolte hain! Ye mosaic vision dete hain (high sensitivity, low resolution). Isliye Option (A) bilkul sahi answer hai.",
    "shortcutTrick": "Cockroach compound eye units = Ommatidia (Mosaic vision)."
  },
  {
    "id": "rp-neet09-q165",
    "track": "NEET",
    "subject": "Biology",
    "chapterId": "neet-set09-165",
    "chapterName": "Breathing and Exchange of Gases",
    "ncertRef": "NCERT 2026-27 (Breathing and Exchange of Gases)",
    "yearTag": "NEET PYQ",
    "format": "MCQ",
    "difficulty": "Tough",
    "prompt": "The volume of air that remains in the human lungs even after a forceful, maximal expiration is the:",
    "options": [
      "Residual Volume (RV, ~1100 to 1200 mL)",
      "Tidal Volume (TV, ~500 mL)",
      "Expiratory Reserve Volume (ERV, ~1000 mL)",
      "Inspiratory Reserve Volume (IRV, ~2500 mL)"
    ],
    "correctIndex": 0,
    "solutionSteps": [
      "Residual Volume (RV) is the volume of air remaining in the lungs even after a forcible expiration.",
      "In a healthy human adult, this averages 1100 mL to 1200 mL.",
      "Because residual air cannot be expelled by voluntary expiration, it prevents the collapse of pulmonary alveoli.",
      "RV cannot be measured directly by a simple spirometer."
    ],
    "hinglishMentorNote": "Maximum zor laga kar saans chhodne ke baad bhi jo hawa lungs mein reh jaati hai, usko Residual Volume (RV ~1100-1200 mL) kehte hain! Isko spirometer se measure nahi kar sakte. Isliye Option (A) bilkul sahi answer hai.",
    "shortcutTrick": "Air remaining after forced expiration = Residual Volume (RV)."
  },
  {
    "id": "rp-neet09-q166",
    "track": "NEET",
    "subject": "Biology",
    "chapterId": "neet-set09-166",
    "chapterName": "Body Fluids and Circulation",
    "ncertRef": "NCERT 2026-27 (Body Fluids and Circulation)",
    "yearTag": "NEET PYQ",
    "format": "MCQ",
    "difficulty": "Easy",
    "prompt": "On a standard human electrocardiogram (ECG), the QRS complex represents the electrical event of:",
    "options": [
      "Depolarisation of the ventricles",
      "Depolarisation of the atria",
      "Repolarisation of the ventricles",
      "Repolarisation of the atria"
    ],
    "correctIndex": 0,
    "solutionSteps": [
      "In a standard normal ECG recording:",
      "P wave: Depolarisation of the atria, leading to atrial contraction.",
      "QRS complex: Depolarisation of the ventricles, which initiates ventricular contraction (systole).",
      "T wave: Repolarisation of the ventricles (return from excited to normal resting state).",
      "By counting the number of QRS complexes in a given time period, heart rate is determined."
    ],
    "hinglishMentorNote": "ECG Waves: P wave = Atrial depolarisation! QRS complex = Ventricular depolarisation! T wave = Ventricular repolarisation! Isliye Option (A) bilkul sahi answer hai.",
    "shortcutTrick": "QRS complex = Ventricular depolarisation."
  },
  {
    "id": "rp-neet09-q167",
    "track": "NEET",
    "subject": "Biology",
    "chapterId": "neet-set09-167",
    "chapterName": "Excretory Products and their Elimination",
    "ncertRef": "NCERT 2026-27 (Excretory Products and their Elimination)",
    "yearTag": "NEET PYQ",
    "format": "MCQ",
    "difficulty": "Moderate",
    "prompt": "The high osmolarity gradient in the human renal medullary interstitium, increasing from 300 mOsmol/L in the cortex to 1200 mOsmol/L in the inner medulla, is maintained primarily by:",
    "options": [
      "NaCl and urea counter-current multiplication",
      "Glucose and amino acid cotransport",
      "Active filtration by podocyte slit pores",
      "Bicarbonate secretion by glomerulus"
    ],
    "correctIndex": 0,
    "solutionSteps": [
      "The proximity between Henle's loop and vasa recta, and the counter-current flow of filtrate in them, maintain an increasing medullary osmolarity.",
      "This gradient from 300 mOsmol/L (cortex) to 1200 mOsmol/L (inner medulla) is mainly caused by NaCl and urea.",
      "NaCl is transported by the ascending limb of Henle's loop and exchanged with vasa recta; small amounts of urea enter the thin ascending limb and are recycled back.",
      "This gradient enables water reabsorption from collecting ducts, concentrating urine."
    ],
    "hinglishMentorNote": "Kidney ke medulla mein 300 se 1200 mOsmol/L ka concentration gradient NaCl aur Urea maintain karte hain counter-current mechanism ke through! Isliye Option (A) bilkul sahi answer hai.",
    "shortcutTrick": "Medullary hyperosmolarity = Maintained by NaCl and Urea."
  },
  {
    "id": "rp-neet09-q168",
    "track": "NEET",
    "subject": "Biology",
    "chapterId": "neet-set09-168",
    "chapterName": "Locomotion and Movement",
    "ncertRef": "NCERT 2026-27 (Locomotion and Movement)",
    "yearTag": "NEET PYQ",
    "format": "MCQ",
    "difficulty": "Tough",
    "prompt": "The immovable fibrous joint present between the flat bones of the human cranium (skull bones) that fuse end-to-end with the help of dense fibrous connective tissue is known as a:",
    "options": [
      "Suture",
      "Synovial joint",
      "Cartilaginous joint",
      "Saddle joint"
    ],
    "correctIndex": 0,
    "solutionSteps": [
      "Fibrous joints do not allow any movement.",
      "This type of joint is shown by the flat skull bones which fuse end-to-end with the help of dense fibrous connective tissues in the form of sutures to form the cranium.",
      "Cartilaginous joints permit limited movement (between adjacent vertebrae).",
      "Synovial joints are characterized by a fluid-filled synovial cavity and allow considerable movement."
    ],
    "hinglishMentorNote": "Skull bones ke beech ke immovable fibrous joints ko SUTURES bolte hain! Ye koi movement allow nahi karte. Isliye Option (A) bilkul sahi answer hai.",
    "shortcutTrick": "Skull immovable joints = Sutures (Fibrous joints)."
  },
  {
    "id": "rp-neet09-q169",
    "track": "NEET",
    "subject": "Biology",
    "chapterId": "neet-set09-169",
    "chapterName": "Chemical Coordination and Integration",
    "ncertRef": "NCERT 2026-27 (Chemical Coordination and Integration)",
    "yearTag": "NEET PYQ",
    "format": "MCQ",
    "difficulty": "Easy",
    "prompt": "Which pair of hormones act antagonistically to regulate and maintain blood calcium (Ca²⁺) homeostasis in the human body?",
    "options": [
      "Parathyroid hormone (PTH) and Thyrocalcitonin (TCT)",
      "Insulin and Glucagon",
      "Oxytocin and Vasopressin",
      "Aldosterone and ANF"
    ],
    "correctIndex": 0,
    "solutionSteps": [
      "Blood calcium levels are tightly regulated by two antagonistic hormones:",
      "1. Parathyroid hormone (PTH): Hypercalcemic hormone that increases blood Ca²⁺ levels by stimulating bone resorption (osteoclasts), renal reabsorption, and intestinal Ca²⁺ uptake.",
      "2. Thyrocalcitonin (TCT, secreted by thyroid C cells): Hypocalcemic hormone that decreases blood Ca²⁺ levels by inhibiting bone resorption and enhancing bone deposition."
    ],
    "hinglishMentorNote": "Calcium balance ka antagonistic pair: PTH blood calcium badhata hai (Hypercalcemic) aur TCT blood calcium ghatata hai (Hypocalcemic)! Isliye Option (A) bilkul sahi answer hai.",
    "shortcutTrick": "Blood Ca²⁺ regulators = PTH (increases Ca²⁺) & TCT (decreases Ca²⁺)."
  },
  {
    "id": "rp-neet09-q170",
    "track": "NEET",
    "subject": "Biology",
    "chapterId": "neet-set09-170",
    "chapterName": "Human Reproduction",
    "ncertRef": "NCERT 2026-27 (Human Reproduction)",
    "yearTag": "NEET PYQ",
    "format": "MCQ",
    "difficulty": "Moderate",
    "prompt": "The large, elongated nurse cells situated within the germinal epithelium of seminiferous tubules that provide structural support, biochemical factors, and nourishment to developing spermatogenic cells are the:",
    "options": [
      "Sertoli cells",
      "Leydig cells",
      "Interstitial cells",
      "Spermatogonia"
    ],
    "correctIndex": 0,
    "solutionSteps": [
      "The wall of each seminiferous tubule is lined internally by two types of cells: male germ cells (spermatogonia) and Sertoli cells.",
      "The spermatogonia undergo meiotic divisions leading to sperm formation.",
      "Sertoli cells (sustentacular cells) provide physical support and nourishment to the developing germ cells and secrete androgen-binding protein (ABP) and inhibin.",
      "They also form the blood-testis barrier."
    ],
    "hinglishMentorNote": "Developing sperms ko nourishment dene wale nurse cells = SERTOLI CELLS! Testosterone banane wale interstitial spaces mein = LEYDIG CELLS. Isliye Option (A) bilkul sahi answer hai.",
    "shortcutTrick": "Nurse cells of testis = Sertoli cells."
  },
  {
    "id": "rp-neet09-q171",
    "track": "NEET",
    "subject": "Biology",
    "chapterId": "neet-set09-171",
    "chapterName": "Reproductive Health",
    "ncertRef": "NCERT 2026-27 (Reproductive Health)",
    "yearTag": "NEET PYQ",
    "format": "MCQ",
    "difficulty": "Tough",
    "prompt": "Which of the following intrauterine devices (IUDs) releases hormones to make the uterine endometrium unsuitable for implantation and the cervix hostile to sperms?",
    "options": [
      "LNG-20 and Progestasert",
      "CuT and Cu7",
      "Lippes loop",
      "Multiload 375"
    ],
    "correctIndex": 0,
    "solutionSteps": [
      "Intrauterine devices (IUDs) are classified into three types:",
      "1. Non-medicated IUDs: Lippes loop.",
      "2. Copper-releasing IUDs: CuT, Cu7, Multiload 375 (suppress sperm motility).",
      "3. Hormone-releasing IUDs: Progestasert, LNG-20 (levonorgestrel-releasing).",
      "Hormone-releasing IUDs release progestins that make the uterus unsuitable for blastocyst implantation and thicken cervical mucus, rendering the cervix hostile to sperms."
    ],
    "hinglishMentorNote": "Hormone-releasing IUDs: Progestasert aur LNG-20! Ye uterus ko implantation ke liye unsuitable aur cervix ko hostile banate hain. Copper wale (CuT, Multiload 375) motility rokte hain. Isliye Option (A) bilkul sahi answer hai.",
    "shortcutTrick": "Hormone-releasing IUDs = LNG-20 & Progestasert."
  },
  {
    "id": "rp-neet09-q172",
    "track": "NEET",
    "subject": "Biology",
    "chapterId": "neet-set09-172",
    "chapterName": "Evolution",
    "ncertRef": "NCERT 2026-27 (Evolution)",
    "yearTag": "NEET PYQ",
    "format": "MCQ",
    "difficulty": "Easy",
    "prompt": "In a stable human population in Hardy-Weinberg equilibrium, the frequencies of dominant allele A and recessive allele a are p and q respectively. The frequency of heterozygous carriers (Aa) in this population is given by:",
    "options": [
      "2pq",
      "p²",
      "q²",
      "p² + q²"
    ],
    "correctIndex": 0,
    "solutionSteps": [
      "According to the Hardy-Weinberg Principle:",
      "Allele frequencies in a population remain constant from generation to generation in the absence of evolutionary influences: p + q = 1.",
      "Genotype frequencies are given by binomial expansion: (p + q)² = p² + 2pq + q² = 1.",
      "Here, p² = frequency of homozygous dominant (AA), q² = frequency of homozygous recessive (aa), and 2pq = frequency of heterozygous individuals (Aa)."
    ],
    "hinglishMentorNote": "Hardy-Weinberg Equation: p² (AA) + 2pq (Aa) + q² (aa) = 1. Heterozygous individual ki frequency hamesha 2pq hoti hai! Isliye Option (A) bilkul sahi answer hai.",
    "shortcutTrick": "Heterozygous frequency = 2pq."
  },
  {
    "id": "rp-neet09-q173",
    "track": "NEET",
    "subject": "Biology",
    "chapterId": "neet-set09-173",
    "chapterName": "Human Health and Disease",
    "ncertRef": "NCERT 2026-27 (Human Health and Disease)",
    "yearTag": "NEET PYQ",
    "format": "MCQ",
    "difficulty": "Moderate",
    "prompt": "The Human Immunodeficiency Virus (HIV) causes progressive immunodeficiency in humans primarily by attacking and destroying:",
    "options": [
      "T-helper lymphocytes (CD4⁺ T cells)",
      "Cytotoxic killer T cells (CD8⁺)",
      "B-lymphocytes",
      "Erythrocytes"
    ],
    "correctIndex": 0,
    "solutionSteps": [
      "HIV is a retrovirus that enters macrophages and helper T-lymphocytes (T_H cells) using CD4 receptors.",
      "Inside T_H cells, viral RNA is transcribed to DNA by reverse transcriptase and integrates into the host genome, replicating to produce progeny viruses.",
      "As progeny viruses lyse host cells, there is a progressive and severe depletion in the count of T-helper lymphocytes.",
      "This leads to severe loss of cell-mediated immunity and vulnerability to opportunistic infections (e.g., Mycobacterium, Toxoplasma)."
    ],
    "hinglishMentorNote": "HIV virus ka main target T-helper cells (CD4⁺ T cells) hote hain! Inki count girne se body ki immunity completely collapse ho jaati hai. Isliye Option (A) bilkul sahi answer hai.",
    "shortcutTrick": "HIV destroys Helper T-lymphocytes (CD4⁺ T cells)."
  },
  {
    "id": "rp-neet09-q174",
    "track": "NEET",
    "subject": "Biology",
    "chapterId": "neet-set09-174",
    "chapterName": "Animal Kingdom",
    "ncertRef": "NCERT 2026-27 (Animal Kingdom)",
    "yearTag": "NEET PYQ",
    "format": "MCQ",
    "difficulty": "Tough",
    "prompt": "Flame cells (protonephridia) specialized for osmoregulation and excretion are characteristic features of which animal phylum?",
    "options": [
      "Platyhelminthes (Flatworms)",
      "Aschelminthes (Roundworms)",
      "Annelida",
      "Ctenophora"
    ],
    "correctIndex": 0,
    "solutionSteps": [
      "Platyhelminthes (flatworms like Planaria, Fasciola hepatica, Taenia solium) possess specialized excretory structures called flame cells (protonephridia).",
      "They have tufts of flickering cilia resembling a flame.",
      "Their primary function is osmoregulation (water and ionic balance), with excretion being secondary."
    ],
    "hinglishMentorNote": "Flame cells (Protonephridia) Platyhelminthes (Flatworms) ka classic excretory aur osmoregulatory organ hai! Isliye Option (A) bilkul sahi answer hai.",
    "shortcutTrick": "Flame cells = Platyhelminthes (Flatworms)."
  },
  {
    "id": "rp-neet09-q175",
    "track": "NEET",
    "subject": "Biology",
    "chapterId": "neet-set09-175",
    "chapterName": "Structural Organisation in Animals",
    "ncertRef": "NCERT 2026-27 (Structural Organisation in Animals)",
    "yearTag": "NEET PYQ",
    "format": "MCQ",
    "difficulty": "Easy",
    "prompt": "The specialized loose connective tissue located predominantly beneath the skin, whose cells are adapted to store fats and provide thermal insulation, is:",
    "options": [
      "Adipose tissue",
      "Areolar tissue",
      "Dense regular tissue",
      "Hyaline cartilage"
    ],
    "correctIndex": 0,
    "solutionSteps": [
      "Adipose tissue is a type of loose connective tissue located mainly beneath the skin.",
      "The cells of this tissue (adipocytes) are specialized to store fats.",
      "The excess of nutrients which are not used immediately are converted into fats and stored in this tissue.",
      "It also serves as an insulating shock-absorbing layer against heat loss."
    ],
    "hinglishMentorNote": "Skin ke neeche fat store karne wala loose connective tissue = ADIPOSE TISSUE! Cells ko Adipocytes bolte hain. Isliye Option (A) bilkul sahi answer hai.",
    "shortcutTrick": "Fat storing tissue beneath skin = Adipose tissue."
  },
  {
    "id": "rp-neet09-q176",
    "track": "NEET",
    "subject": "Biology",
    "chapterId": "neet-set09-176",
    "chapterName": "Breathing and Exchange of Gases",
    "ncertRef": "NCERT 2026-27 (Breathing and Exchange of Gases)",
    "yearTag": "NEET PYQ",
    "format": "MCQ",
    "difficulty": "Moderate",
    "prompt": "Under normal resting physiological conditions, every 100 mL of oxygenated blood delivers approximately how much oxygen to human tissues?",
    "options": [
      "5 mL of O₂",
      "4 mL of O₂",
      "15 mL of O₂",
      "20 mL of O₂"
    ],
    "correctIndex": 0,
    "solutionSteps": [
      "100 mL of oxygenated arterial blood carries about 20 mL of oxygen (when 100% saturated).",
      "Under normal resting conditions, tissues extract approximately 25% of this carried oxygen.",
      "Thus, every 100 mL of oxygenated blood delivers approximately 5 mL of O₂ to the tissues.",
      "Similarly, every 100 mL of deoxygenated blood delivers about 4 mL of CO₂ to the alveoli."
    ],
    "hinglishMentorNote": "NCERT Highlight: 100 mL oxygenated blood tissues ko 5 mL O₂ deliver karta hai! Aur 100 mL deoxygenated blood alveoli ko 4 mL CO₂ deliver karta hai. Isliye Option (A) bilkul sahi answer hai.",
    "shortcutTrick": "100 mL oxygenated blood delivers 5 mL O₂ to tissues."
  },
  {
    "id": "rp-neet09-q177",
    "track": "NEET",
    "subject": "Biology",
    "chapterId": "neet-set09-177",
    "chapterName": "Body Fluids and Circulation",
    "ncertRef": "NCERT 2026-27 (Body Fluids and Circulation)",
    "yearTag": "NEET PYQ",
    "format": "MCQ",
    "difficulty": "Tough",
    "prompt": "Erythroblastosis fetalis, a hemolytic condition of the newborn, can occur when an Rh-negative mother carries a fetus with blood group:",
    "options": [
      "Rh-positive, during her second or subsequent pregnancy",
      "Rh-negative, during her first pregnancy",
      "Rh-negative, during her second pregnancy",
      "Rh-positive, exclusively during her first pregnancy"
    ],
    "correctIndex": 0,
    "solutionSteps": [
      "Rh incompatibility occurs when an Rh⁻ mother conceives an Rh⁺ fetus.",
      "During delivery of the first child, fetal Rh⁺ red cells may mix with maternal blood, sensitizing the mother to produce anti-Rh antibodies (IgG).",
      "In subsequent pregnancies with an Rh⁺ fetus, maternal anti-Rh antibodies cross the placenta into fetal blood, destroying fetal RBCs.",
      "This leads to severe anemia and jaundice in the newborn, prevented by administering anti-Rh antibodies (RhoGAM) to the mother immediately after delivery."
    ],
    "hinglishMentorNote": "Erythroblastosis fetalis: Rh⁻ Mother + Rh⁺ Fetus (2nd pregnancy mein problem aati hai)! First delivery ke baad Anti-Rh antibodies dekar isko roka jata hai. Isliye Option (A) bilkul sahi answer hai.",
    "shortcutTrick": "Erythroblastosis fetalis = Rh⁻ mother carrying Rh⁺ 2nd fetus."
  },
  {
    "id": "rp-neet09-q178",
    "track": "NEET",
    "subject": "Biology",
    "chapterId": "neet-set09-178",
    "chapterName": "Chemical Coordination and Integration",
    "ncertRef": "NCERT 2026-27 (Chemical Coordination and Integration)",
    "yearTag": "NEET PYQ",
    "format": "MCQ",
    "difficulty": "Easy",
    "prompt": "The posterior lobe of the pituitary gland (neurohypophysis or pars nervosa) stores and releases two peptide hormones synthesized originally by the hypothalamus, which are:",
    "options": [
      "Oxytocin and Vasopressin (ADH)",
      "Growth Hormone and Prolactin",
      "ACTH and TSH",
      "LH and FSH"
    ],
    "correctIndex": 0,
    "solutionSteps": [
      "The neurohypophysis (pars nervosa), also known as the posterior pituitary, does not synthesize its own hormones.",
      "It stores and releases two hormones: Oxytocin and Vasopressin (Antidiuretic Hormone, ADH).",
      "These hormones are actually synthesized by neurosecretory cells in the hypothalamus and transported axonally down into the posterior pituitary."
    ],
    "hinglishMentorNote": "Posterior pituitary (Pars nervosa) khud hormone nahi banata! Hypothalamus mein banne wale Oxytocin aur Vasopressin (ADH) ko store aur release karta hai. Isliye Option (A) bilkul sahi answer hai.",
    "shortcutTrick": "Posterior pituitary hormones = Oxytocin & Vasopressin (synthesized in hypothalamus)."
  },
  {
    "id": "rp-neet09-q179",
    "track": "NEET",
    "subject": "Biology",
    "chapterId": "neet-set09-179",
    "chapterName": "Human Reproduction",
    "ncertRef": "NCERT 2026-27 (Human Reproduction)",
    "yearTag": "NEET PYQ",
    "format": "MCQ",
    "difficulty": "Moderate",
    "prompt": "The cap-like structure covering the anterior portion of the head of a mature human spermatozoon (the acrosome) is derived during spermiogenesis from the:",
    "options": [
      "Golgi apparatus",
      "Mitochondria",
      "Centriole",
      "Endoplasmic reticulum"
    ],
    "correctIndex": 0,
    "solutionSteps": [
      "During spermiogenesis, a round spermatid undergoes extensive metamorphosis into a streamlined motile spermatozoon.",
      "The Golgi apparatus condenses and forms the anterior cap-like acrosome filled with hydrolytic enzymes (hyaluronidase, corona penetrating enzyme, acrosin) to penetrate the ovum during fertilization.",
      "The mitochondria form the middle-piece spiral sheath (nebenkern)."
    ],
    "hinglishMentorNote": "Sperm ka Acrosome GOLGI APPARATUS se banta hai! Isme hydrolytic enzymes (hyaluronidase) hote hain jo fertilization ke waqt egg ki wall ko dissolve karte hain. Isliye Option (A) bilkul sahi answer hai.",
    "shortcutTrick": "Acrosome is derived from Golgi apparatus."
  },
  {
    "id": "rp-neet09-q180",
    "track": "NEET",
    "subject": "Biology",
    "chapterId": "neet-set09-180",
    "chapterName": "Reproductive Health",
    "ncertRef": "NCERT 2026-27 (Reproductive Health)",
    "yearTag": "NEET PYQ",
    "format": "MCQ",
    "difficulty": "Tough",
    "prompt": "In surgical sterilization of human females (tubectomy), which specific anatomical pathway is surgically interrupted to permanently prevent conception?",
    "options": [
      "A small part of each fallopian tube is removed or tied up through a small incision",
      "The ovaries are surgically excised completely",
      "The cervix is permanently cauterized",
      "The uterine endometrium is ablated"
    ],
    "correctIndex": 0,
    "solutionSteps": [
      "Surgical methods (sterilization) block gamete transport and thereby prevent conception.",
      "Sterilization procedure in the female is called 'tubectomy'.",
      "In tubectomy, a small part of the fallopian tube is removed or tied up through a small incision in the abdomen or through vagina.",
      "In males, it is called vasectomy, where a small part of the vas deferens is removed or tied up."
    ],
    "hinglishMentorNote": "Female surgical sterilization = TUBECTOMY! Isme fallopian tube ka ek chhota sa part cut karke tie kar dete hain taaki ovum sperm se na mil sake. Isliye Option (A) bilkul sahi answer hai.",
    "shortcutTrick": "Tubectomy = Fallopian tube tied/cut."
  },
  {
    "id": "rp-neet09-q181",
    "track": "NEET",
    "subject": "Biology",
    "chapterId": "neet-set09-181",
    "chapterName": "Evolution",
    "ncertRef": "NCERT 2026-27 (Evolution)",
    "yearTag": "NEET PYQ",
    "format": "MCQ",
    "difficulty": "Easy",
    "prompt": "In the famous 1953 abiotic origin-of-life simulation experiment by Stanley Miller and Harold Urey, which gaseous mixture was subjected to high-voltage electric discharges at 800°C?",
    "options": [
      "CH₄, NH₃, H₂, and water vapour",
      "CH₄, CO₂, N₂, and water vapour",
      "NH₃, O₂, H₂, and water vapour",
      "HCN, CO, H₂, and nitrogen"
    ],
    "correctIndex": 0,
    "solutionSteps": [
      "Stanley Miller created conditions similar to primitive Earth in a closed flask at 800°C with tungsten electrodes.",
      "He used a reducing mixture of methane (CH₄), ammonia (NH₃), hydrogen gas (H₂), and boiling water vapour.",
      "After running the spark discharge for a week, he observed the formation of simple amino acids (glycine, alanine, aspartic acid), supporting Oparin-Haldane's chemical evolution theory."
    ],
    "hinglishMentorNote": "Miller-Urey experiment ki reducing gas mixture: CH₄, NH₃, H₂ (ratio 2:1:2) aur Water Vapour! 800°C spark discharge se amino acids bane the. Isliye Option (A) bilkul sahi answer hai.",
    "shortcutTrick": "Miller-Urey gases = CH₄, NH₃, H₂ + Water vapour."
  },
  {
    "id": "rp-neet09-q182",
    "track": "NEET",
    "subject": "Biology",
    "chapterId": "neet-set09-182",
    "chapterName": "Human Health and Disease",
    "ncertRef": "NCERT 2026-27 (Human Health and Disease)",
    "yearTag": "NEET PYQ",
    "format": "MCQ",
    "difficulty": "Moderate",
    "prompt": "Which antibody isotype is present predominantly in human colostrum (initial milk secreted after parturition) to confer natural passive immunity to the newborn infant?",
    "options": [
      "IgA",
      "IgG",
      "IgM",
      "IgE"
    ],
    "correctIndex": 0,
    "solutionSteps": [
      "Colostrum, the yellowish milk produced during the initial few days of lactation, contains abundant secretory IgA antibodies.",
      "These secretory IgA antibodies provide local mucosal immunity in the newborn's gastrointestinal tract, protecting against enteropathogenic infections.",
      "This is a classic example of natural passive immunity."
    ],
    "hinglishMentorNote": "Colostrum mein secretory IgA antibody sabse zyada hoti hai jo newborn baby ko natural passive immunity provide karti hai! Isliye Option (A) bilkul sahi answer hai.",
    "shortcutTrick": "Colostrum antibody = IgA (Passive immunity)."
  },
  {
    "id": "rp-neet09-q183",
    "track": "NEET",
    "subject": "Biology",
    "chapterId": "neet-set09-183",
    "chapterName": "Animal Kingdom",
    "ncertRef": "NCERT 2026-27 (Animal Kingdom)",
    "yearTag": "NEET PYQ",
    "format": "MCQ",
    "difficulty": "Tough",
    "prompt": "Which one of the following chordate classes is characterized by having a cartilaginous endoskeleton, placoid scales on the skin, and the absence of an operculum covering the gill slits?",
    "options": [
      "Chondrichthyes (Cartilaginous fishes)",
      "Osteichthyes (Bony fishes)",
      "Cyclostomata",
      "Amphibia"
    ],
    "correctIndex": 0,
    "solutionSteps": [
      "Class Chondrichthyes (e.g., Scoliodon/dogfish, Pristis/sawfish) includes marine fishes with a persistent cartilaginous endoskeleton.",
      "Their skin is tough, containing microscopic tooth-like placoid scales directed backwards.",
      "Gill slits are separate and without an operculum (gill cover).",
      "They lack an air bladder and must swim constantly to avoid sinking."
    ],
    "hinglishMentorNote": "Chondrichthyes (Cartilaginous fishes): Placoid scales, No operculum (gill cover absent), No air bladder (constantly swim karna padta hai)! Isliye Option (A) bilkul sahi answer hai.",
    "shortcutTrick": "Cartilaginous skeleton + Placoid scales + No operculum = Chondrichthyes."
  },
  {
    "id": "rp-neet09-q184",
    "track": "NEET",
    "subject": "Biology",
    "chapterId": "neet-set09-184",
    "chapterName": "Body Fluids and Circulation",
    "ncertRef": "NCERT 2026-27 (Body Fluids and Circulation)",
    "yearTag": "NEET PYQ",
    "format": "MCQ",
    "difficulty": "Easy",
    "prompt": "During each cardiac cycle in a healthy resting human adult, the volume of blood pumped out by each ventricle into circulation (stroke volume) is approximately:",
    "options": [
      "70 mL",
      "50 mL",
      "120 mL",
      "500 mL"
    ],
    "correctIndex": 0,
    "solutionSteps": [
      "During a cardiac cycle, each ventricle pumps out approximately 70 mL of blood, which is called the stroke volume.",
      "The cardiac output is defined as the volume of blood pumped out by each ventricle per minute: Cardiac Output = Stroke Volume × Heart Rate.",
      "= 70 mL × 72 beats/min ≈ 5040 mL/min ≈ 5 Litres."
    ],
    "hinglishMentorNote": "Har heartbeat par ventricle 70 mL blood pump karta hai (Stroke volume)! Cardiac Output = 70 mL × 72 bpm ≈ 5 L/min. Isliye Option (A) bilkul sahi answer hai.",
    "shortcutTrick": "Stroke volume = 70 mL; Cardiac output ≈ 5 L/min."
  },
  {
    "id": "rp-neet09-q185",
    "track": "NEET",
    "subject": "Biology",
    "chapterId": "neet-set09-185",
    "chapterName": "Chemical Coordination and Integration",
    "ncertRef": "NCERT 2026-27 (Chemical Coordination and Integration)",
    "yearTag": "NEET PYQ",
    "format": "MCQ",
    "difficulty": "Moderate",
    "prompt": "The hormone that stimulates glycogenesis, cellular glucose uptake, and utilization by hepatocytes and adipocytes, thereby lowering blood glucose levels (hypoglycemic hormone), is:",
    "options": [
      "Insulin",
      "Glucagon",
      "Cortisol",
      "Adrenaline"
    ],
    "correctIndex": 0,
    "solutionSteps": [
      "Insulin is a peptide hormone secreted by the β-cells of the islets of Langerhans in the pancreas.",
      "It acts mainly on hepatocytes and adipocytes, enhancing cellular glucose uptake and utilization.",
      "It stimulates conversion of glucose to glycogen (glycogenesis) in target cells, causing a rapid decrease in blood glucose levels (hypoglycemia).",
      "Glucagon is hyperglycemic."
    ],
    "hinglishMentorNote": "Insulin β-cells se nikalta hai aur blood sugar kam karta hai (hypoglycemic)! Glucagon α-cells se nikalta hai aur blood sugar badhata hai (hyperglycemic). Isliye Option (A) bilkul sahi answer hai.",
    "shortcutTrick": "Lowers blood glucose = Insulin (from β-cells)."
  },
  {
    "id": "rp-neet09-q186",
    "track": "NEET",
    "subject": "Biology",
    "chapterId": "neet-set09-186",
    "chapterName": "Animal Kingdom",
    "ncertRef": "NCERT 2026-27 (Animal Kingdom)",
    "yearTag": "NEET PYQ",
    "format": "MCQ",
    "difficulty": "Tough",
    "prompt": "The rasping tongue-like organ equipped with transverse rows of chitinous teeth, used for feeding in members of Phylum Mollusca, is known as the:",
    "options": [
      "Radula",
      "Statocyst",
      "Ctenidium",
      "Osphradium"
    ],
    "correctIndex": 0,
    "solutionSteps": [
      "Molluscs are soft-bodied animals usually enclosed in a calcareous shell.",
      "The mouth contains a file-like rasping organ for feeding, called radula.",
      "Statocyst is a balancing organ; ctenidia are feather-like gills for respiration; osphradium is a chemoreceptor."
    ],
    "hinglishMentorNote": "Mollusca ka feeding organ: Chitinous teeth wala rasping organ RADULA kehlata hai (e.g., Pila, snail)! Isliye Option (A) bilkul sahi answer hai.",
    "shortcutTrick": "Molluscan rasping feeding organ = Radula."
  },
  {
    "id": "rp-neet09-q187",
    "track": "NEET",
    "subject": "Biology",
    "chapterId": "neet-set09-187",
    "chapterName": "Structural Organisation in Animals",
    "ncertRef": "NCERT 2026-27 (Structural Organisation in Animals)",
    "yearTag": "NEET PYQ",
    "format": "MCQ",
    "difficulty": "Easy",
    "prompt": "In male cockroaches, a pair of short, unjointed filamentous structures attached to the 9th abdominal sternum, which are completely absent in female cockroaches, are the:",
    "options": [
      "Anal styles",
      "Anal cerci",
      "Tergites",
      "Titillators"
    ],
    "correctIndex": 0,
    "solutionSteps": [
      "In male cockroaches, the 9th sternum bears a pair of short, unjointed thread-like anal styles.",
      "Anal styles are completely absent in females and serve as a reliable morphological marker for sexual dimorphism.",
      "Anal cerci, by contrast, are 15-segmented jointed structures attached to the 10th tergum in BOTH sexes."
    ],
    "hinglishMentorNote": "Cockroach Sexual Dimorphism: Anal styles sirf MALES mein hote hain (9th sternum par)! Anal cerci dono male aur female (10th tergum) mein hote hain. Isliye Option (A) bilkul sahi answer hai.",
    "shortcutTrick": "Anal styles = Males only (9th sternum)."
  },
  {
    "id": "rp-neet09-q188",
    "track": "NEET",
    "subject": "Biology",
    "chapterId": "neet-set09-188",
    "chapterName": "Breathing and Exchange of Gases",
    "ncertRef": "NCERT 2026-27 (Breathing and Exchange of Gases)",
    "yearTag": "NEET PYQ",
    "format": "MCQ",
    "difficulty": "Moderate",
    "prompt": "The pneumotaxic centre, which can moderate and terminate the duration of inspiration to regulate respiration rate, is situated in the:",
    "options": [
      "Pons region of the brain",
      "Medulla oblongata",
      "Cerebellum",
      "Hypothalamus"
    ],
    "correctIndex": 0,
    "solutionSteps": [
      "A specialized respiratory rhythm centre in the medulla oblongata is primarily responsible for the basic rhythm of breathing.",
      "Another centre present in the pons region of the brain, called the pneumotaxic centre, can moderate the functions of the respiratory rhythm centre.",
      "Neural signals from this centre reduce the duration of inspiration and thereby alter the respiratory rate."
    ],
    "hinglishMentorNote": "Respiratory rhythm centre Medulla mein hota hai, par Pneumotaxic centre PONS mein hota hai jo inspiration ko switch off karke rate badhata hai! Isliye Option (A) bilkul sahi answer hai.",
    "shortcutTrick": "Pneumotaxic centre = Located in Pons."
  },
  {
    "id": "rp-neet09-q189",
    "track": "NEET",
    "subject": "Biology",
    "chapterId": "neet-set09-189",
    "chapterName": "Body Fluids and Circulation",
    "ncertRef": "NCERT 2026-27 (Body Fluids and Circulation)",
    "yearTag": "NEET PYQ",
    "format": "MCQ",
    "difficulty": "Tough",
    "prompt": "Which of the following blood vessels carries deoxygenated blood away from the right ventricle into the lungs for oxygenation?",
    "options": [
      "Pulmonary artery",
      "Pulmonary vein",
      "Systemic aorta",
      "Coronary sinus"
    ],
    "correctIndex": 0,
    "solutionSteps": [
      "Generally, arteries carry oxygenated blood and veins carry deoxygenated blood.",
      "However, the pulmonary artery carries deoxygenated blood from the right ventricle to the lungs.",
      "The pulmonary veins carry oxygenated blood from the lungs back to the left atrium of the heart."
    ],
    "hinglishMentorNote": "Exception Alert: Pulmonary Artery deoxygenated blood lungs tak le jaati hai, aur Pulmonary Vein oxygenated blood heart tak laati hai! Isliye Option (A) bilkul sahi answer hai.",
    "shortcutTrick": "Pulmonary artery = Deoxygenated blood from RV to lungs."
  },
  {
    "id": "rp-neet09-q190",
    "track": "NEET",
    "subject": "Biology",
    "chapterId": "neet-set09-190",
    "chapterName": "Excretory Products and their Elimination",
    "ncertRef": "NCERT 2026-27 (Excretory Products and their Elimination)",
    "yearTag": "NEET PYQ",
    "format": "MCQ",
    "difficulty": "Easy",
    "prompt": "Antidiuretic Hormone (ADH or Vasopressin) prevents excessive water loss from the human body by:",
    "options": [
      "Facilitating water reabsorption from the distal convoluted tubule and collecting duct",
      "Inhibiting sodium reabsorption in the ascending limb",
      "Constricting afferent arterioles to reduce GFR",
      "Promoting profuse micturition"
    ],
    "correctIndex": 0,
    "solutionSteps": [
      "An excessive loss of fluid from the body activates osmoreceptors, stimulating the hypothalamus to release ADH (vasopressin) from the neurohypophysis.",
      "ADH facilitates water reabsorption from the later parts of the nephron (DCT and collecting ducts), preventing diuresis.",
      "When body fluid volume is restored, osmoreceptors switch off, suppressing ADH release (negative feedback)."
    ],
    "hinglishMentorNote": "ADH (Vasopressin) water reabsorption badhata hai DCT aur Collecting duct se, taaki urine concentrate ho aur diuresis ruk sake! Isliye Option (A) bilkul sahi answer hai.",
    "shortcutTrick": "ADH => Increases water reabsorption from DCT & Collecting duct."
  },
  {
    "id": "rp-neet09-q191",
    "track": "NEET",
    "subject": "Biology",
    "chapterId": "neet-set09-191",
    "chapterName": "Locomotion and Movement",
    "ncertRef": "NCERT 2026-27 (Locomotion and Movement)",
    "yearTag": "NEET PYQ",
    "format": "MCQ",
    "difficulty": "Moderate",
    "prompt": "Osteoporosis, an age-related skeletal disorder characterized by decreased bone mass and increased susceptibility to fractures, is most commonly caused in post-menopausal women by:",
    "options": [
      "Decreased level of estrogen",
      "Excessive secretion of parathyroid hormone",
      "Hypercalcemia",
      "Accumulation of uric acid crystals"
    ],
    "correctIndex": 0,
    "solutionSteps": [
      "Osteoporosis is an age-related systemic skeletal disorder characterized by decreased bone mineral density and deterioration of microarchitecture of bone tissue.",
      "In post-menopausal women, estrogen deficiency leads to uncoupled bone remodeling where osteoclast-mediated bone resorption outpaces osteoblast-mediated bone formation.",
      "Hence, decreased levels of estrogen are the commonest etiological cause of osteoporosis in elderly females."
    ],
    "hinglishMentorNote": "Post-menopausal females mein Estrogen levels kam hone ki wajah se bones weak ho jaati hain aur fractures ka risk badh jaata hai: Osteoporosis! Isliye Option (A) bilkul sahi answer hai.",
    "shortcutTrick": "Osteoporosis in elderly women = Decreased estrogen."
  },
  {
    "id": "rp-neet09-q192",
    "track": "NEET",
    "subject": "Biology",
    "chapterId": "neet-set09-192",
    "chapterName": "Chemical Coordination and Integration",
    "ncertRef": "NCERT 2026-27 (Chemical Coordination and Integration)",
    "yearTag": "NEET PYQ",
    "format": "MCQ",
    "difficulty": "Tough",
    "prompt": "Deficiency of iodine in the human diet impairs the synthesis of thyroid hormones (T₃ and T₄), resulting in enlargement of the thyroid gland, a clinical condition termed:",
    "options": [
      "Simple endemic goitre",
      "Cushing's syndrome",
      "Addison's disease",
      "Acromegaly"
    ],
    "correctIndex": 0,
    "solutionSteps": [
      "Iodine is essential for the normal synthesis of thyroid hormones (thyroxine T₄ and triiodothyronine T₃).",
      "Deficiency of iodine in food leads to hypothyroidism.",
      "Due to lack of negative feedback, elevated TSH continuously stimulates the thyroid gland, causing its compensatory enlargement known as simple goitre.",
      "During pregnancy, hypothyroidism causes defective fetal development resulting in cretinism."
    ],
    "hinglishMentorNote": "Iodine ki kami se Thyroid hormones (T₃, T₄) nahi ban paate, jisse TSH lagatar thyroid ko stimulate karke bara kar deta hai: Goitre! Isliye Option (A) bilkul sahi answer hai.",
    "shortcutTrick": "Dietary iodine deficiency => Simple goitre."
  },
  {
    "id": "rp-neet09-q193",
    "track": "NEET",
    "subject": "Biology",
    "chapterId": "neet-set09-193",
    "chapterName": "Human Reproduction",
    "ncertRef": "NCERT 2026-27 (Human Reproduction)",
    "yearTag": "NEET PYQ",
    "format": "MCQ",
    "difficulty": "Easy",
    "prompt": "Which of the following hormones is produced exclusively during pregnancy by the human placenta and is NOT secreted in non-pregnant females?",
    "options": [
      "Human Chorionic Gonadotropin (hCG)",
      "Estrogen",
      "Progesterone",
      "Luteinizing Hormone (LH)"
    ],
    "correctIndex": 0,
    "solutionSteps": [
      "The placenta acts as an endocrine tissue and produces several hormones:",
      "Human Chorionic Gonadotropin (hCG), Human Placental Lactogen (hPL), and Relaxin (secreted by ovary later) are produced in women ONLY during pregnancy.",
      "Estrogen and progesterone are secreted by ovaries in non-pregnant cycling females as well.",
      "hCG maintains the corpus luteum and forms the basis of early urine pregnancy tests (Gravindex)."
    ],
    "hinglishMentorNote": "NCERT Point: hCG, hPL aur Relaxin SIRF aur SIRF pregnancy ke dauraan bante hain! Normal non-pregnant females mein hCG absent hota hai. Isliye Option (A) bilkul sahi answer hai.",
    "shortcutTrick": "Pregnancy-exclusive hormone = hCG, hPL."
  },
  {
    "id": "rp-neet09-q194",
    "track": "NEET",
    "subject": "Biology",
    "chapterId": "neet-set09-194",
    "chapterName": "Reproductive Health",
    "ncertRef": "NCERT 2026-27 (Reproductive Health)",
    "yearTag": "NEET PYQ",
    "format": "MCQ",
    "difficulty": "Moderate",
    "prompt": "In an Assisted Reproductive Technology (ART) procedure, when a zygote or early embryo up to 8 blastomeres is transferred directly into the fallopian tube, the technique is designated as:",
    "options": [
      "ZIFT (Zygote Intra-Fallopian Transfer)",
      "IUT (Intra-Uterine Transfer)",
      "GIFT (Gamete Intra-Fallopian Transfer)",
      "ICSI (Intra-Cytoplasmic Sperm Injection)"
    ],
    "correctIndex": 0,
    "solutionSteps": [
      "In test tube baby programmes (in vitro fertilisation, IVF):",
      "The zygote or early embryo with up to 8 blastomeres is transferred into the fallopian tube: ZIFT (Zygote Intra-Fallopian Transfer).",
      "Embryos with more than 8 blastomeres are transferred directly into the uterus: IUT (Intra-Uterine Transfer).",
      "GIFT is transfer of unfertilised ovum; ICSI is direct sperm microinjection into ovum."
    ],
    "hinglishMentorNote": "ART Transfer Rules: Up to 8 blastomeres = Fallopian tube mein transfer (ZIFT)! More than 8 blastomeres = Uterus mein transfer (IUT)! Isliye Option (A) bilkul sahi answer hai.",
    "shortcutTrick": "Up to 8 blastomeres to fallopian tube = ZIFT."
  },
  {
    "id": "rp-neet09-q195",
    "track": "NEET",
    "subject": "Biology",
    "chapterId": "neet-set09-195",
    "chapterName": "Evolution",
    "ncertRef": "NCERT 2026-27 (Evolution)",
    "yearTag": "NEET PYQ",
    "format": "MCQ",
    "difficulty": "Tough",
    "prompt": "The evolutionary process wherein an ancestral stock radiates outward into different geographic niches, developing diverse morphological adaptations (such as Darwin's finches with distinct beak shapes), is called:",
    "options": [
      "Adaptive radiation",
      "Convergent evolution",
      "Parallel evolution",
      "Saltation"
    ],
    "correctIndex": 0,
    "solutionSteps": [
      "Adaptive radiation is the process of evolution of different species in a given geographical area starting from a point and literally radiating to other areas of geography (habitats).",
      "Darwin's finches in the Galápagos Islands represent one of the best examples of this phenomenon.",
      "From original seed-eating features, many other forms with altered beaks arose, enabling them to become insectivorous and vegetarian finches.",
      "Another example is Australian marsupials."
    ],
    "hinglishMentorNote": "Darwin's Finches aur Australian Marsupials ADAPTIVE RADIATION ke textbook examples hain! Ek point/ancestor se start hokar alag alag habitats mein diversify hona. Isliye Option (A) bilkul sahi answer hai.",
    "shortcutTrick": "Darwin's finches beak diversification = Adaptive radiation."
  },
  {
    "id": "rp-neet09-q196",
    "track": "NEET",
    "subject": "Biology",
    "chapterId": "neet-set09-196",
    "chapterName": "Human Health and Disease",
    "ncertRef": "NCERT 2026-27 (Human Health and Disease)",
    "yearTag": "NEET PYQ",
    "format": "MCQ",
    "difficulty": "Easy",
    "prompt": "The Widal test is a serological diagnostic agglutination test used specifically for the clinical confirmation of:",
    "options": [
      "Typhoid fever (Salmonella enterica serovar Typhi)",
      "Pneumonia",
      "Tuberculosis",
      "Malaria"
    ],
    "correctIndex": 0,
    "solutionSteps": [
      "Typhoid fever is caused by the pathogenic bacterium Salmonella typhi, transmitted via contaminated food and water.",
      "Pathogens enter the small intestine, causing sustained high fever (39° to 40°C), stomach pain, constipation, and intestinal perforation in severe cases.",
      "Typhoid fever is clinically confirmed in laboratories by the Widal test (detecting anti-O and anti-H agglutinin antibodies)."
    ],
    "hinglishMentorNote": "Widal test = Typhoid fever (Salmonella typhi) ka confirmatory diagnostic test! Isliye Option (A) bilkul sahi answer hai.",
    "shortcutTrick": "Widal test confirms = Typhoid fever."
  },
  {
    "id": "rp-neet09-q197",
    "track": "NEET",
    "subject": "Biology",
    "chapterId": "neet-set09-197",
    "chapterName": "Animal Kingdom",
    "ncertRef": "NCERT 2026-27 (Animal Kingdom)",
    "yearTag": "NEET PYQ",
    "format": "MCQ",
    "difficulty": "Moderate",
    "prompt": "In Phylum Hemichordata (such as Balanoglossus), the body is cylindrical and divided into three distinct anatomical regions:",
    "options": [
      "Anterior proboscis, collar, and long trunk",
      "Head, thorax, and abdomen",
      "Cephalothorax and abdomen",
      "Head, neck, and trunk"
    ],
    "correctIndex": 0,
    "solutionSteps": [
      "Hemichordata was earlier considered a subphylum under Chordata, but is now treated as a separate non-chordate phylum.",
      "Hemichordates are worm-like marine animals with organ-system level organization.",
      "The body is cylindrical and consists of an anterior proboscis (with proboscis gland for excretion), a collar, and a long trunk."
    ],
    "hinglishMentorNote": "Balanoglossus (Hemichordata) ki body 3 parts mein bati hoti hai: Anterior Proboscis, Collar, aur Long Trunk! Isliye Option (A) bilkul sahi answer hai.",
    "shortcutTrick": "Hemichordate body = Proboscis, Collar, and Trunk."
  },
  {
    "id": "rp-neet09-q198",
    "track": "NEET",
    "subject": "Biology",
    "chapterId": "neet-set09-198",
    "chapterName": "Breathing and Exchange of Gases",
    "ncertRef": "NCERT 2026-27 (Breathing and Exchange of Gases)",
    "yearTag": "NEET PYQ",
    "format": "MCQ",
    "difficulty": "Tough",
    "prompt": "The zinc-containing metalloenzyme present in exceptionally high concentration in red blood cells that accelerates the reversible hydration of CO₂ (CO₂ + H₂O ⇌ H₂CO₃) by millions of times is:",
    "options": [
      "Carbonic anhydrase",
      "Carboxypeptidase",
      "Thrombokinase",
      "Pyruvate kinase"
    ],
    "correctIndex": 0,
    "solutionSteps": [
      "RBCs contain a very high concentration of the enzyme carbonic anhydrase, and minute quantities of the same are present in the plasma too.",
      "This zinc-containing enzyme facilitates the reaction in both directions:",
      "CO₂ + H₂O ⇌ H₂CO₃ ⇌ HCO₃⁻ + H⁺.",
      "At tissue level where pCO₂ is high, it forms HCO₃⁻; at alveolar level where pCO₂ is low, it releases CO₂ and H₂O."
    ],
    "hinglishMentorNote": "Carbonic Anhydrase fastest enzyme mana jata hai! Ye RBCs mein bohot zyada hota hai aur CO₂ + H₂O ⇌ H₂CO₃ reaction ko super-fast accelerate karta hai. Isliye Option (A) bilkul sahi answer hai.",
    "shortcutTrick": "RBC enzyme for CO₂ hydration = Carbonic anhydrase."
  },
  {
    "id": "rp-neet09-q199",
    "track": "NEET",
    "subject": "Biology",
    "chapterId": "neet-set09-199",
    "chapterName": "Human Reproduction",
    "ncertRef": "NCERT 2026-27 (Human Reproduction)",
    "yearTag": "NEET PYQ",
    "format": "MCQ",
    "difficulty": "Easy",
    "prompt": "During early human embryonic development, implantation of the embryo into the endometrium of the uterus typically takes place at which stage?",
    "options": [
      "Blastocyst stage (blastula)",
      "Morula stage",
      "Gastrula stage",
      "Zygote stage"
    ],
    "correctIndex": 0,
    "solutionSteps": [
      "Cleavage divisions in the zygote form a solid sphere of 8 to 16 blastomeres called a morula.",
      "The morula continues to divide and transforms into a hollow ball of cells called the blastocyst as it moves into the uterus.",
      "The blastocyst contains an outer trophoblast layer and an inner cell mass.",
      "The trophoblast attaches to the uterine endometrium, and the blastocyst becomes embedded into it (implantation) on about day 6 to 7 post-fertilization."
    ],
    "hinglishMentorNote": "Implantation hamesha BLASTOCYST stage par uterine endometrium mein hota hai! Trophoblast layer endometrium se attach hoti hai. Isliye Option (A) bilkul sahi answer hai.",
    "shortcutTrick": "Implantation occurs at = Blastocyst stage."
  },
  {
    "id": "rp-neet09-q200",
    "track": "NEET",
    "subject": "Biology",
    "chapterId": "neet-set09-200",
    "chapterName": "Human Health and Disease",
    "ncertRef": "NCERT 2026-27 (Human Health and Disease)",
    "yearTag": "NEET PYQ",
    "format": "MCQ",
    "difficulty": "Moderate",
    "prompt": "The property of normal animal cells by virtue of which contact with other neighbouring cells inhibits their uncontrolled proliferation is called:",
    "options": [
      "Contact inhibition",
      "Metastasis",
      "Angiogenesis",
      "Apoptosis"
    ],
    "correctIndex": 0,
    "solutionSteps": [
      "Normal somatic cells show a regulatory phenomenon called contact inhibition: when they come into physical contact with other cells, further mitotic division is inhibited.",
      "Cancer cells lose this vital regulatory property of contact inhibition.",
      "As a result, cancer cells continue to divide uncontrollably even when in dense contact, piling up to form masses of cells called tumors."
    ],
    "hinglishMentorNote": "Normal cells aapas mein touch hone par divide karna band kar dete hain (Contact Inhibition). Cancer cells ye property kho dete hain aur be-hisaab divide karte hain! Isliye Option (A) bilkul sahi answer hai.",
    "shortcutTrick": "Inhibition of cell division upon contact = Contact inhibition (lost in cancer)."
  }
];
