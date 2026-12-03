// Set 09 Physics Questions (Q1 to Q50)
// Booklet Code: RP-NEET-09
// 35 Section A (Q1-Q35) + 15 Section B (Q36-Q50)

const PHYSICS_QUESTIONS = [
  // SECTION A: Q1 - Q35
  {
    qNum: 1,
    subject: "Physics",
    section: "A",
    chapterName: "Units and Measurements",
    yearTag: "NEET PYQ",
    prompt: "The dimensions of electrical resistance in terms of fundamental dimensions [M, L, T, A] are:",
    options: ["[M L² T⁻³ A⁻²]", "[M L² T⁻² A⁻¹]", "[M L³ T⁻³ A⁻²]", "[M L² T⁻¹ A⁻²]"],
    correctAnswer: "A",
    solutionSteps: [
      "Resistance R = V / I = (Work / Charge) / I = W / (I² · t).",
      "Dimensions of Work W = [M L² T⁻²].",
      "Dimensions of Charge q = [A T], so I² · t = [A² T].",
      "[R] = [M L² T⁻²] / [A² T] = [M L² T⁻³ A⁻²]."
    ],
    hinglishMentorNote: "Resistance ki dimension nikalne ke liye R = W / (I²·t) sabse fast tarika hai: [M L² T⁻²] / [A² T] = [M L² T⁻³ A⁻²]!",
    shortcutTrick: "R = W/(I²·t) => [M L² T⁻³ A⁻²]."
  },
  {
    qNum: 2,
    subject: "Physics",
    section: "A",
    chapterName: "Motion in a Straight Line",
    yearTag: "NEET PYQ",
    prompt: "A stone is dropped from the top of a tower of height h. It reaches the ground in t seconds. The position of the stone at time t/3 seconds from the moment of release is at a height from the ground equal to:",
    options: ["8h/9", "h/9", "7h/9", "h/3"],
    correctAnswer: "A",
    solutionSteps: [
      "Total distance fallen in time t from rest: h = (1/2)·g·t².",
      "Distance fallen in time t/3: y = (1/2)·g·(t/3)² = (1/9)·(1/2 g t²) = h/9 from the top.",
      "Height above the ground = h - y = h - h/9 = 8h/9."
    ],
    hinglishMentorNote: "Savdhani rakho! Question mein pucha hai 'height from the ground', toh girne wali doori h/9 ko total h mein se minus karke 8h/9 answer aayega!",
    shortcutTrick: "Distance from top = h/9 => Height from ground = h - h/9 = 8h/9."
  },
  {
    qNum: 3,
    subject: "Physics",
    section: "A",
    chapterName: "Motion in a Plane",
    yearTag: "NEET PYQ",
    prompt: "A projectile is thrown with an initial speed u at an angle of 45° with the horizontal. The radius of curvature of its trajectory at the highest point is:",
    options: ["u² / (2g)", "u² / g", "2u² / g", "u² / (4g)"],
    correctAnswer: "A",
    solutionSteps: [
      "At the highest point, velocity is purely horizontal: v = u · cos(45°) = u / √2.",
      "Normal acceleration acting at the top is acceleration due to gravity g perpendicular to velocity.",
      "Radius of curvature R = v² / a_n = (u / √2)² / g = u² / (2g)."
    ],
    hinglishMentorNote: "Highest point pe speed u cos θ hoti hai aur acceleration g vertically downward hota hai. Toh R = v_top² / g = (u/√2)² / g = u²/(2g)!",
    shortcutTrick: "R_top = (u cos θ)² / g = u² cos²(45°)/g = u²/(2g)."
  },
  {
    qNum: 4,
    subject: "Physics",
    section: "A",
    chapterName: "Laws of Motion",
    yearTag: "NEET PYQ",
    prompt: "An elevator of mass 1000 kg is moving upwards with an acceleration of 2 m/s². Taking g = 10 m/s², the tension in the supporting cable of the elevator is:",
    options: ["12,000 N", "8,000 N", "10,000 N", "14,000 N"],
    correctAnswer: "A",
    solutionSteps: [
      "When an elevator accelerates upwards with acceleration a, the apparent weight/tension is given by:",
      "T = m(g + a).",
      "Given: m = 1000 kg, g = 10 m/s², a = 2 m/s².",
      "T = 1000 × (10 + 2) = 1000 × 12 = 12,000 N."
    ],
    hinglishMentorNote: "Lift jab upar accelerate karti hai toh tension badh jati hai: T = m(g + a). Jab neeche accelerate karti hai toh T = m(g - a).",
    shortcutTrick: "T = m(g + a) = 1000 × 12 = 12,000 N."
  },
  {
    qNum: 5,
    subject: "Physics",
    section: "A",
    chapterName: "Laws of Motion",
    yearTag: "NEET PYQ",
    prompt: "A block of mass 2 kg rests on a rough horizontal surface with coefficient of static friction μ_s = 0.5. A horizontal force of 6 N is applied to the block. Taking g = 10 m/s², the frictional force exerted by the surface on the block is:",
    options: ["6 N", "10 N", "4 N", "Zero"],
    correctAnswer: "A",
    solutionSteps: [
      "Maximum limiting static friction: f_lim = μ_s · m · g = 0.5 × 2 × 10 = 10 N.",
      "The applied force is F = 6 N, which is less than f_lim (6 N < 10 N).",
      "Since applied force is less than limiting friction, the block remains stationary.",
      "Static friction is self-adjusting, so f_s = F_applied = 6 N."
    ],
    hinglishMentorNote: "NEET Ka Trap: Maximum friction 10 N hai, par body rest pe hai toh friction force applied force ke barabar hogi, yani 6 N! Jaldbazi mein 10 N mat tick karna.",
    shortcutTrick: "F_applied (6 N) < f_lim (10 N) => f_friction = 6 N."
  },
  {
    qNum: 6,
    subject: "Physics",
    section: "A",
    chapterName: "Work, Energy and Power",
    yearTag: "NEET PYQ",
    prompt: "An electric motor pump lifts 3600 kg of water per minute from a well 10 m deep and ejects it with a speed of 10 m/s. Taking g = 10 m/s², the minimum power of the motor required is:",
    options: ["9 kW", "6 kW", "12 kW", "3 kW"],
    correctAnswer: "A",
    solutionSteps: [
      "Mass flow rate: dm/dt = 3600 kg / 60 s = 60 kg/s.",
      "Total work per second = Potential energy rate + Kinetic energy rate.",
      "Power P = (dm/dt)·g·h + (1/2)·(dm/dt)·v².",
      "P = 60 × 10 × 10 + 0.5 × 60 × (10)² = 6000 + 3000 = 9000 W = 9 kW."
    ],
    hinglishMentorNote: "Motor pump dono kaam kar raha hai: paani ko 10m lift kar raha hai (mgh) aur velocity 10 m/s de raha hai (1/2 mv²). Dono power terms ko add karo: 6 kW + 3 kW = 9 kW!",
    shortcutTrick: "P = (dm/dt)[gh + 0.5 v²] = 60[100 + 50] = 60 × 150 = 9000 W = 9 kW."
  },
  {
    qNum: 7,
    subject: "Physics",
    section: "A",
    chapterName: "Work, Energy and Power",
    yearTag: "NEET PYQ",
    prompt: "A body of mass 4 kg moving with velocity 6 m/s makes an elastic head-on collision with another body of mass 2 kg at rest. The velocity of the 4 kg body after the collision is:",
    options: ["2 m/s", "4 m/s", "1 m/s", "3 m/s"],
    correctAnswer: "A",
    solutionSteps: [
      "For elastic head-on collision with target at rest (u₂ = 0):",
      "v₁ = [(m₁ - m₂) / (m₁ + m₂)] · u₁.",
      "Given: m₁ = 4 kg, m₂ = 2 kg, u₁ = 6 m/s.",
      "v₁ = [(4 - 2) / (4 + 2)] × 6 = (2/6) × 6 = 2 m/s."
    ],
    hinglishMentorNote: "Elastic 1D collision formula directly yaad rakho: v₁ = [(m₁ - m₂)/(m₁ + m₂)] · u₁. Value daalo: (2/6) × 6 = 2 m/s!",
    shortcutTrick: "v₁ = (4-2)/(4+2) × 6 = (2/6) × 6 = 2 m/s."
  },
  {
    qNum: 8,
    subject: "Physics",
    section: "A",
    chapterName: "System of Particles and Rotational Motion",
    yearTag: "NEET PYQ",
    prompt: "The moment of inertia of a uniform circular disc of mass M and radius R about one of its diameters is:",
    options: ["(1/4) M R²", "(1/2) M R²", "(1/8) M R²", "M R²"],
    correctAnswer: "A",
    solutionSteps: [
      "About the axis perpendicular to the plane passing through center, I_z = (1/2) M R².",
      "By perpendicular axis theorem for planar bodies: I_z = I_x + I_y.",
      "By symmetry, I_x = I_y = I_diameter.",
      "2 · I_diameter = (1/2) M R² => I_diameter = (1/4) M R²."
    ],
    hinglishMentorNote: "Disc ke perpendicular central axis pe 1/2 MR² hota hai. Diameter ke about perpendicular axis theorem se uska aadha ho jata hai, yani (1/4) MR²!",
    shortcutTrick: "I_diameter = I_z / 2 = (1/2 MR²) / 2 = (1/4) MR²."
  },
  {
    qNum: 9,
    subject: "Physics",
    section: "A",
    chapterName: "System of Particles and Rotational Motion",
    yearTag: "NEET PYQ",
    prompt: "A solid sphere rolls down an inclined plane without slipping. The ratio of its rotational kinetic energy to its total kinetic energy is:",
    options: ["2 / 7", "5 / 7", "2 / 5", "1 / 2"],
    correctAnswer: "A",
    solutionSteps: [
      "Rotational kinetic energy: K_rot = (1/2)·I·ω² = (1/2)·(2/5 M R²)·(v/R)² = (1/5) M v².",
      "Translational kinetic energy: K_trans = (1/2) M v².",
      "Total kinetic energy: K_total = (1/5 + 1/2) M v² = (7/10) M v².",
      "Ratio K_rot / K_total = [(1/5) M v²] / [(7/10) M v²] = (1/5) / (7/10) = 2/7."
    ],
    hinglishMentorNote: "Rolling mein K_rot / K_total = k² / (R² + k²). Solid sphere ke liye k²/R² = 2/5, toh (2/5) / (1 + 2/5) = 2/7!",
    shortcutTrick: "K_rot / K_total = (2/5) / (1 + 2/5) = 2/7."
  },
  {
    qNum: 10,
    subject: "Physics",
    section: "A",
    chapterName: "Gravitation",
    yearTag: "NEET PYQ",
    prompt: "The acceleration due to gravity at a depth d below the surface of Earth becomes half of its value at the surface. The depth d is equal to (where R is the radius of Earth):",
    options: ["R / 2", "R / 4", "R / √2", "R / 3"],
    correctAnswer: "A",
    solutionSteps: [
      "Variation of g with depth: g_d = g·(1 - d/R).",
      "Given g_d = g/2.",
      "g/2 = g·(1 - d/R) => 1 - d/R = 1/2 => d/R = 1/2 => d = R/2."
    ],
    hinglishMentorNote: "Depth ka formula linear hota hai: g' = g(1 - d/R). Agar g aadha ho raha hai toh d = R/2!",
    shortcutTrick: "g' = g/2 => 1 - d/R = 1/2 => d = R/2."
  },
  {
    qNum: 11,
    subject: "Physics",
    section: "A",
    chapterName: "Gravitation",
    yearTag: "NEET PYQ",
    prompt: "Two planets A and B have orbital periods T_A and T_B around the Sun with average radii R_A and R_B respectively. If R_A = 4 R_B, the ratio of their orbital time periods T_A / T_B is:",
    options: ["8", "4", "16", "2√2"],
    correctAnswer: "A",
    solutionSteps: [
      "According to Kepler's Third Law: T² ∝ R³.",
      "(T_A / T_B)² = (R_A / R_B)³ = (4)³ = 64.",
      "T_A / T_B = √64 = 8."
    ],
    hinglishMentorNote: "Kepler's Law: T ∝ R^(3/2). (4)^(3/2) = (√4)³ = 2³ = 8!",
    shortcutTrick: "T_A / T_B = (4)^(1.5) = 8."
  },
  {
    qNum: 12,
    subject: "Physics",
    section: "A",
    chapterName: "Mechanical Properties of Solids",
    yearTag: "NEET PYQ",
    prompt: "A metallic wire of length L and cross-sectional area A is stretched by a load W such that its elongation is ΔL. The elastic potential energy stored per unit volume of the wire is:",
    options: ["(1/2) × Stress × Strain", "Stress × Strain", "(1/2) × (Stress / Strain)", "2 × Stress × Strain"],
    correctAnswer: "A",
    solutionSteps: [
      "Elastic potential energy stored in a stretched wire: U = (1/2) · Load · Elongation = (1/2) · F · ΔL.",
      "Energy density (energy per unit volume) u = U / (A · L) = (1/2) · (F / A) · (ΔL / L).",
      "u = (1/2) × Stress × Strain."
    ],
    hinglishMentorNote: "Energy density ka direct formula NCERT mein highlighted hai: u = 1/2 × Stress × Strain = 1/2 Y × (Strain)²!",
    shortcutTrick: "u = (1/2) × Stress × Strain."
  },
  {
    qNum: 13,
    subject: "Physics",
    section: "A",
    chapterName: "Mechanical Properties of Fluids",
    yearTag: "NEET PYQ",
    prompt: "In a streamline flow of an incompressible non-viscous fluid through a horizontal pipe of varying cross section, at a point where the cross-sectional area is halved, the fluid speed will:",
    options: ["Double", "Halve", "Quadruple", "Remain unchanged"],
    correctAnswer: "A",
    solutionSteps: [
      "According to the Equation of Continuity for incompressible fluid flow: A₁ · v₁ = A₂ · v₂.",
      "If area is halved: A₂ = A₁ / 2.",
      "v₂ = (A₁ / A₂) · v₁ = [A₁ / (A₁/2)] · v₁ = 2 · v₁.",
      "Hence, the fluid speed doubles."
    ],
    hinglishMentorNote: "Equation of continuity A·v = constant. Area aadha hoga toh speed double ho jayegi!",
    shortcutTrick: "A ∝ 1/v => A/2 => 2v."
  },
  {
    qNum: 14,
    subject: "Physics",
    section: "A",
    chapterName: "Thermal Properties of Matter",
    yearTag: "NEET PYQ",
    prompt: "The wavelength corresponding to maximum spectral radiant energy emitted by a black body at temperature 2000 K is λ_m = 1.45 μm. If the temperature of the black body is increased to 4000 K, the wavelength of maximum emission will be:",
    options: ["0.725 μm", "2.90 μm", "1.45 μm", "0.362 μm"],
    correctAnswer: "A",
    solutionSteps: [
      "According to Wien's Displacement Law: λ_m · T = constant.",
      "λ₁ · T₁ = λ₂ · T₂.",
      "λ₂ = λ₁ · (T₁ / T₂) = 1.45 μm × (2000 / 4000) = 1.45 × (1/2) = 0.725 μm."
    ],
    hinglishMentorNote: "Wien's law kehta hai λ_m ∝ 1/T. Temperature double kiya toh peak wavelength aadhi ho jayegi: 1.45 / 2 = 0.725 μm!",
    shortcutTrick: "T doubles => λ_m halves => 1.45 / 2 = 0.725 μm."
  },
  {
    qNum: 15,
    subject: "Physics",
    section: "A",
    chapterName: "Thermodynamics",
    yearTag: "NEET PYQ",
    prompt: "In a thermodynamic process, 200 J of heat is added to a system and the system performs 60 J of work on its surroundings. The change in internal energy (ΔU) of the system is:",
    options: ["+140 J", "+260 J", "-140 J", "+80 J"],
    correctAnswer: "A",
    solutionSteps: [
      "From the First Law of Thermodynamics: ΔQ = ΔU + ΔW.",
      "Given: ΔQ = +200 J (heat absorbed), ΔW = +60 J (work done by the system).",
      "ΔU = ΔQ - ΔW = 200 J - 60 J = +140 J."
    ],
    hinglishMentorNote: "Sign convention ka dhyan rakho: Heat given = +Q, Work done BY system = +W. ΔU = Q - W = 200 - 60 = +140 J!",
    shortcutTrick: "ΔU = Q - W = 200 - 60 = +140 J."
  },
  {
    qNum: 16,
    subject: "Physics",
    section: "A",
    chapterName: "Kinetic Theory of Gases",
    yearTag: "NEET PYQ",
    prompt: "The root-mean-square (rms) speed of molecules of an ideal gas at temperature 300 K is v_rms. The temperature at which its rms speed will be doubled (2·v_rms) is:",
    options: ["1200 K", "600 K", "900 K", "2400 K"],
    correctAnswer: "A",
    solutionSteps: [
      "The rms speed of gas molecules is given by: v_rms = √(3·R·T / M).",
      "v_rms ∝ √T => v₂ / v₁ = √(T₂ / T₁).",
      "2 = √(T₂ / 300) => 4 = T₂ / 300 => T₂ = 4 × 300 = 1200 K."
    ],
    hinglishMentorNote: "v_rms ∝ √T. Speed ko double (2×) karne ke liye absolute temperature ko 2² = 4 guna badhana padega: 4 × 300 = 1200 K!",
    shortcutTrick: "T ∝ v² => T_new = 300 × 2² = 1200 K."
  },
  {
    qNum: 17,
    subject: "Physics",
    section: "A",
    chapterName: "Oscillations",
    yearTag: "NEET PYQ",
    prompt: "A simple pendulum has a time period T on Earth's surface. If it is taken inside a deep mine where acceleration due to gravity is g/4, its new time period will be:",
    options: ["2T", "T/2", "4T", "T/4"],
    correctAnswer: "A",
    solutionSteps: [
      "Time period of a simple pendulum: T = 2π √(L / g).",
      "T ∝ 1 / √g.",
      "T' / T = √(g / g') = √(g / (g/4)) = √4 = 2.",
      "T' = 2T."
    ],
    hinglishMentorNote: "T ∝ 1/√g. Jab gravity 1/4 ho gayi, toh time period 1/√(1/4) = 2 guna ho jayega!",
    shortcutTrick: "g' = g/4 => T' = T / √(1/4) = 2T."
  },
  {
    qNum: 18,
    subject: "Physics",
    section: "A",
    chapterName: "Waves",
    yearTag: "NEET PYQ",
    prompt: "The fundamental frequency of an open organ pipe of length L is f. If one end of this pipe is closed, its new fundamental frequency will be:",
    options: ["f / 2", "2f", "f / 4", "4f"],
    correctAnswer: "A",
    solutionSteps: [
      "For an open organ pipe, fundamental frequency: f_open = v / (2L).",
      "For a closed organ pipe of same length L, fundamental frequency: f_closed = v / (4L).",
      "f_closed = (1/2) · [v / (2L)] = f / 2."
    ],
    hinglishMentorNote: "Open pipe fundamental = v/(2L). Closed pipe fundamental = v/(4L). Same length pe closed pipe ki frequency aadhi hoti hai!",
    shortcutTrick: "f_closed = f_open / 2 = f/2."
  },
  {
    qNum: 19,
    subject: "Physics",
    section: "A",
    chapterName: "Electric Charges and Fields",
    yearTag: "NEET PYQ",
    prompt: "The electric flux through a closed Gaussian spherical surface of radius R enclosing a point charge Q is Φ. If the radius of the sphere is doubled (2R), the total electric flux emerging through the new surface will be:",
    options: ["Φ (remains unchanged)", "2Φ", "4Φ", "Φ / 4"],
    correctAnswer: "A",
    solutionSteps: [
      "According to Gauss's Law, the total electric flux through any closed surface is given by: Φ = q_enclosed / ε₀.",
      "The flux depends solely on the net charge enclosed inside the Gaussian surface and is completely independent of the shape, size, or radius of the surface.",
      "Since the enclosed charge Q is identical, the flux remains unchanged: Φ' = Φ."
    ],
    hinglishMentorNote: "Gauss Law ka fundamental principle: Total flux sirf andar band charge (Q/ε₀) pe depend karta hai, surface ka radius chahe double karo ya 10 guna, flux Φ hi rahega!",
    shortcutTrick: "Φ = Q_enclosed / ε₀ => independent of surface radius."
  },
  {
    qNum: 20,
    subject: "Physics",
    section: "A",
    chapterName: "Electrostatic Potential and Capacitance",
    yearTag: "NEET PYQ",
    prompt: "Two point charges +q and -q are separated by a distance 2a. The electric potential at any point on the equatorial line of this dipole is:",
    options: ["Zero", "q / (4πε₀ a)", "q / (2πε₀ a)", "2q / (4πε₀ a²)"],
    correctAnswer: "A",
    solutionSteps: [
      "Any point P on the equatorial line is equidistant from both +q and -q (distance r).",
      "Potential V = V₊ + V₋ = [1/(4πε₀)] · [q/r + (-q)/r] = 0.",
      "Thus, the equatorial plane of an electric dipole is an equipotential surface of zero potential."
    ],
    hinglishMentorNote: "Electric dipole ke equatorial line ke har point pe dono charges se distance barabar hota hai, isliye net potential hamesha ZERO hota hai!",
    shortcutTrick: "V_equatorial = +kq/r - kq/r = 0."
  },
  {
    qNum: 21,
    subject: "Physics",
    section: "A",
    chapterName: "Current Electricity",
    yearTag: "NEET PYQ",
    prompt: "A copper wire of resistance R is stretched uniformly until its length becomes double (2L). Assuming the density of material remains constant, the new resistance of the wire is:",
    options: ["4R", "2R", "R/2", "R/4"],
    correctAnswer: "A",
    solutionSteps: [
      "Resistance of wire R = ρ · L / A.",
      "When a wire is stretched, its volume V = A · L remains constant.",
      "Since L' = 2L, cross-sectional area becomes A' = A / 2.",
      "New resistance R' = ρ · L' / A' = ρ · (2L) / (A/2) = 4 · (ρ L / A) = 4R."
    ],
    hinglishMentorNote: "Wire ko stretch karne par R ∝ L² hota hai! Agar length n guna ho gayi, toh resistance n² guna ho jata hai. (2)² = 4R!",
    shortcutTrick: "Stretching => R' = n² R = 2² R = 4R."
  },
  {
    qNum: 22,
    subject: "Physics",
    section: "A",
    chapterName: "Current Electricity",
    yearTag: "NEET PYQ",
    prompt: "The drift velocity v_d of conduction electrons in a metal wire carrying a steady current is related to the applied electric field E by:",
    options: ["v_d = (e·E / m)·τ", "v_d = (m·E / e)·τ", "v_d = (e·m / E)·τ", "v_d = e·E·m·τ"],
    correctAnswer: "A",
    solutionSteps: [
      "Acceleration of electron under electric field E: a = F / m = (e · E) / m.",
      "Drift velocity acquired during relaxation time τ: v_d = a · τ = (e · E / m) · τ.",
      "Also drift velocity is directly proportional to applied electric field: v_d = μ · E."
    ],
    hinglishMentorNote: "Drift velocity ka fundamental formula: v_d = (e E / m) τ. Mobility μ = v_d / E = e τ / m.",
    shortcutTrick: "v_d = (e·E·τ) / m."
  },
  {
    qNum: 23,
    subject: "Physics",
    section: "A",
    chapterName: "Moving Charges and Magnetism",
    yearTag: "NEET PYQ",
    prompt: "The magnetic field at the centre of a circular coil of radius R carrying current I is B. If the radius of the coil is doubled to 2R while the current is kept constant, the new magnetic field at the centre will be:",
    options: ["B / 2", "2B", "B / 4", "4B"],
    correctAnswer: "A",
    solutionSteps: [
      "Magnetic field at the centre of circular loop: B = (μ₀ · I) / (2R).",
      "B is inversely proportional to radius R: B ∝ 1/R.",
      "When radius is doubled (R' = 2R), B' = B / 2."
    ],
    hinglishMentorNote: "Center of loop par B = μ₀ I / (2R). Radius double hone se field aadhi (B/2) ho jayegi!",
    shortcutTrick: "B ∝ 1/R => R doubled => B halved (B/2)."
  },
  {
    qNum: 24,
    subject: "Physics",
    section: "A",
    chapterName: "Moving Charges and Magnetism",
    yearTag: "NEET PYQ",
    prompt: "A galvanometer of resistance G gives full-scale deflection for current I_g. To convert it into an ammeter of range 0 to I (where I > I_g), the required shunt resistance S connected in parallel is:",
    options: ["S = (I_g · G) / (I - I_g)", "S = (I - I_g) · G / I_g", "S = (I · G) / I_g", "S = I_g / (I · G)"],
    correctAnswer: "A",
    solutionSteps: [
      "In parallel combination, potential difference across galvanometer equals potential difference across shunt:",
      "V_G = V_S => I_g · G = (I - I_g) · S.",
      "S = (I_g · G) / (I - I_g)."
    ],
    hinglishMentorNote: "Ammeter banane ke liye small shunt resistance parallel mein lagti hai: S = I_g G / (I - I_g)!",
    shortcutTrick: "S = I_g · G / (I - I_g)."
  },
  {
    qNum: 25,
    subject: "Physics",
    section: "A",
    chapterName: "Magnetism and Matter",
    yearTag: "NEET PYQ",
    prompt: "According to Curie's Law, the magnetic susceptibility χ of a paramagnetic substance at absolute temperature T is proportional to:",
    options: ["1 / T", "T", "T²", "1 / T²"],
    correctAnswer: "A",
    solutionSteps: [
      "For paramagnetic substances, magnetic susceptibility is inversely proportional to absolute temperature:",
      "χ = C / T (Curie's Law), where C is Curie's constant.",
      "Diamagnetic susceptibility is independent of temperature, whereas ferromagnetic susceptibility follows Curie-Weiss law: χ = C / (T - T_c) for T > T_c."
    ],
    hinglishMentorNote: "Paramagnetic materials ke liye Curie law: χ ∝ 1/T. Temperature badhane se thermal agitation badhta hai aur magnetic alignment kam hota hai!",
    shortcutTrick: "Curie Law: χ ∝ 1/T."
  },
  {
    qNum: 26,
    subject: "Physics",
    section: "A",
    chapterName: "Electromagnetic Induction",
    yearTag: "NEET PYQ",
    prompt: "Lenz's Law of electromagnetic induction is a direct consequence of the principle of conservation of:",
    options: ["Energy", "Charge", "Linear momentum", "Angular momentum"],
    correctAnswer: "A",
    solutionSteps: [
      "Lenz's law states that the direction of induced emf opposes the change in magnetic flux that produces it.",
      "Mechanical work done in moving the magnet against this opposing induced force is converted into electrical energy.",
      "Hence, Lenz's law obeys the law of conservation of energy."
    ],
    hinglishMentorNote: "NCERT Highlight: Lenz's Law is based on Conservation of Energy! Mechanical work done is converted to electrical energy.",
    shortcutTrick: "Lenz's Law = Conservation of Energy."
  },
  {
    qNum: 27,
    subject: "Physics",
    section: "A",
    chapterName: "Alternating Current",
    yearTag: "NEET PYQ",
    prompt: "In a purely inductive alternating current circuit, the phase relationship between the alternating voltage V and alternating current I is such that:",
    options: ["Voltage leads current by π/2 radians (90°)", "Current leads voltage by π/2 radians (90°)", "Voltage and current are completely in phase", "Voltage leads current by π radians (180°)"],
    correctAnswer: "A",
    solutionSteps: [
      "In a purely inductive circuit, V = V₀·sin(ωt) and I = I₀·sin(ωt - π/2).",
      "The current lags behind the applied voltage by a phase angle of π/2 radians (or 90°).",
      "Equivalently, the voltage leads the current by π/2 radians."
    ],
    hinglishMentorNote: "Mnemonic Trick: 'ELI' => In Inductor (L), EMF (E) leads current (I) by 90° (π/2)! Aur Capacitor ('ICE') mein current leads voltage.",
    shortcutTrick: "Inductor circuit => Voltage leads Current by π/2."
  },
  {
    qNum: 28,
    subject: "Physics",
    section: "A",
    chapterName: "Electromagnetic Waves",
    yearTag: "NEET PYQ",
    prompt: "Which one of the following electromagnetic radiations possesses the shortest wavelength (highest frequency) in the electromagnetic spectrum?",
    options: ["Gamma rays", "X-rays", "Ultraviolet rays", "Microwaves"],
    correctAnswer: "A",
    solutionSteps: [
      "Order of increasing wavelength (decreasing frequency):",
      "Gamma rays < X-rays < Ultraviolet < Visible < Infrared < Microwaves < Radio waves.",
      "Gamma rays have the shortest wavelength (< 10⁻¹² m) and highest frequency / energy."
    ],
    hinglishMentorNote: "EM Spectrum Trick: 'Grandmother (Gamma) eXercised Until Vigorously In My Room' => Gamma rays ki frequency sabse zyada aur wavelength sabse chhoti hoti hai!",
    shortcutTrick: "Shortest wavelength = Highest energy = Gamma rays."
  },
  {
    qNum: 29,
    subject: "Physics",
    section: "A",
    chapterName: "Ray Optics and Optical Instruments",
    yearTag: "NEET PYQ",
    prompt: "The critical angle for total internal reflection of light from a denser medium into air is 30°. The speed of light in this denser medium is (taking c = 3 × 10⁸ m/s):",
    options: ["1.5 × 10⁸ m/s", "2.0 × 10⁸ m/s", "1.0 × 10⁸ m/s", "2.5 × 10⁸ m/s"],
    correctAnswer: "A",
    solutionSteps: [
      "Refractive index μ = 1 / sin(C).",
      "Given critical angle C = 30° => sin(30°) = 0.5.",
      "μ = 1 / 0.5 = 2.",
      "Speed of light in medium: v = c / μ = (3 × 10⁸ m/s) / 2 = 1.5 × 10⁸ m/s."
    ],
    hinglishMentorNote: "μ = 1/sin C = 1/sin(30°) = 2. Medium mein light ki speed v = c/μ = 3×10⁸ / 2 = 1.5×10⁸ m/s!",
    shortcutTrick: "v = c · sin C = 3 × 10⁸ × 0.5 = 1.5 × 10⁸ m/s."
  },
  {
    qNum: 30,
    subject: "Physics",
    section: "A",
    chapterName: "Ray Optics and Optical Instruments",
    yearTag: "NEET PYQ",
    prompt: "A convex lens of focal length 20 cm is placed in contact coaxially with a concave lens of focal length 30 cm. The focal length and nature of the combination is:",
    options: ["+60 cm, converging", "-60 cm, diverging", "+12 cm, converging", "-12 cm, diverging"],
    correctAnswer: "A",
    solutionSteps: [
      "Focal lengths: f₁ = +20 cm (convex), f₂ = -30 cm (concave).",
      "Equivalent focal length: 1/F = 1/f₁ + 1/f₂ = 1/20 - 1/30 = (3 - 2)/60 = 1/60.",
      "F = +60 cm.",
      "Since F is positive, the combination behaves as a converging (convex) lens."
    ],
    hinglishMentorNote: "1/F = 1/20 - 1/30 = 1/60 => F = +60 cm. Positive sign matlab Converging!",
    shortcutTrick: "F = (20 × -30) / (20 - 30) = -600 / -10 = +60 cm (Converging)."
  },
  {
    qNum: 31,
    subject: "Physics",
    section: "A",
    chapterName: "Wave Optics",
    yearTag: "NEET PYQ",
    prompt: "In a single slit diffraction experiment, a slit of width 'a' is illuminated by monochromatic light of wavelength λ. The angular spread of the central diffraction maximum is:",
    options: ["2λ / a", "λ / a", "λ / (2a)", "4λ / a"],
    correctAnswer: "A",
    solutionSteps: [
      "The first minimum on either side of central maximum occurs at: a · sin(θ) = λ => θ = λ / a.",
      "The angular width of the central maximum extends from -λ/a to +λ/a.",
      "Total angular spread (width) of central maximum = 2θ = 2λ / a."
    ],
    hinglishMentorNote: "Central maximum ki angular width 2λ/a hoti hai, jabki baaki secondary maxima ki width λ/a hoti hai!",
    shortcutTrick: "Angular width of central maximum = 2λ / a."
  },
  {
    qNum: 32,
    subject: "Physics",
    section: "A",
    chapterName: "Dual Nature of Radiation and Matter",
    yearTag: "NEET PYQ",
    prompt: "When light of frequency 2·ν₀ (where ν₀ is the threshold frequency) is incident on a photosensitive metal plate, the maximum kinetic energy of emitted photoelectrons is K₁. When frequency is increased to 5·ν₀, the maximum kinetic energy becomes K₂. The ratio K₁ : K₂ is:",
    options: ["1 : 4", "1 : 2", "2 : 5", "1 : 3"],
    correctAnswer: "A",
    solutionSteps: [
      "From Einstein's photoelectric equation: KE_max = h·ν - h·ν₀.",
      "For ν₁ = 2·ν₀: K₁ = h(2ν₀) - hν₀ = hν₀.",
      "For ν₂ = 5·ν₀: K₂ = h(5ν₀) - hν₀ = 4·hν₀.",
      "Ratio K₁ / K₂ = (hν₀) / (4 hν₀) = 1/4 = 1 : 4."
    ],
    hinglishMentorNote: "KE = h(ν - ν₀). Pehle case mein KE = h(2-1)ν₀ = hν₀. Doosre case mein KE = h(5-1)ν₀ = 4hν₀. Ratio = 1 : 4!",
    shortcutTrick: "K₁ : K₂ = (2 - 1) : (5 - 1) = 1 : 4."
  },
  {
    qNum: 33,
    subject: "Physics",
    section: "A",
    chapterName: "Atoms",
    yearTag: "NEET PYQ",
    prompt: "In the hydrogen atom spectrum, the wavelength of the first line (H_α) of the Balmer series is obtained for the transition:",
    options: ["n = 3 to n = 2", "n = 2 to n = 1", "n = 4 to n = 2", "n = ∞ to n = 2"],
    correctAnswer: "A",
    solutionSteps: [
      "Balmer series corresponds to electronic transitions terminating on the lower energy level n₁ = 2.",
      "The first line (H_α line, longest wavelength, minimum energy) corresponds to transition from n₂ = 3 to n₁ = 2.",
      "Transition from n = 2 to n = 1 belongs to Lyman series."
    ],
    hinglishMentorNote: "Balmer series visible region mein aati hai jiska base state n=2 hai. First line (H_alpha) hamesha n=3 se n=2 aati hai!",
    shortcutTrick: "Balmer H_α = n = 3 → 2."
  },
  {
    qNum: 34,
    subject: "Physics",
    section: "A",
    chapterName: "Nuclei",
    yearTag: "NEET PYQ",
    prompt: "The nuclear radius R of a nucleus with mass number A is related to A by R = R₀·A^(1/3). The nuclear mass density of all nuclei is approximately:",
    options: ["Independent of mass number A", "Directly proportional to A", "Inversely proportional to A", "Proportional to A^(1/3)"],
    correctAnswer: "A",
    solutionSteps: [
      "Nuclear volume V = (4/3)·π·R³ = (4/3)·π·(R₀·A^(1/3))³ = (4/3)·π·R₀³·A.",
      "Nuclear mass m ≈ A · m_nucleon.",
      "Density ρ = Mass / Volume = (A · m_nucleon) / [(4/3)·π·R₀³·A] = m_nucleon / [(4/3)·π·R₀³].",
      "Since A cancels out, nuclear density is constant (~2.3 × 10¹⁷ kg/m³) and independent of mass number A."
    ],
    hinglishMentorNote: "NCERT Highlight: Nuclear density mass number A pe depend nahi karti! Sabhi nuclei ki density lagbhag same (~10¹⁷ kg/m³) hoti hai.",
    shortcutTrick: "Nuclear density ρ is constant and independent of A."
  },
  {
    qNum: 35,
    subject: "Physics",
    section: "A",
    chapterName: "Semiconductor Electronics",
    yearTag: "NEET PYQ",
    prompt: "In an intrinsic (pure) semiconductor crystal at absolute zero temperature (T = 0 K), the electrical conductivity is:",
    options: ["Zero (behaves as an ideal insulator)", "Extremely high (superconducting)", "Equal to that of a metal", "Determined by valence holes only"],
    correctAnswer: "A",
    solutionSteps: [
      "At absolute zero temperature (0 K), all valence electrons in pure silicon/germanium are firmly held in covalent bonds.",
      "The conduction band is completely empty and no free charge carriers exist.",
      "Hence, electrical conductivity is zero, and intrinsic semiconductors behave as perfect insulators at 0 K."
    ],
    hinglishMentorNote: "0 K temperature par koi thermal energy nahi hoti covalent bonds todne ke liye, conduction band poori khali hoti hai toh pure semiconductor ideal insulator ban jata hai!",
    shortcutTrick: "At 0 K => Intrinsic semiconductor = Perfect Insulator (Zero conductivity)."
  },

  // SECTION B: Q36 - Q50 (15 Questions)
  {
    qNum: 36,
    subject: "Physics",
    section: "B",
    chapterName: "Units and Measurements",
    yearTag: "NEET PYQ",
    prompt: "A physical quantity X is given by X = (a² · b³) / (c · √d). The percentage errors in the measurement of a, b, c and d are 1%, 2%, 3% and 4% respectively. The maximum percentage error in X is:",
    options: ["13%", "16%", "9%", "11%"],
    correctAnswer: "A",
    solutionSteps: [
      "Percentage error in X: (ΔX / X) × 100 = 2·(Δa/a) + 3·(Δb/b) + 1·(Δc/c) + (1/2)·(Δd/d).",
      "Maximum percentage error = 2(1%) + 3(2%) + 1(3%) + 0.5(4%).",
      "= 2% + 6% + 3% + 2% = 13%."
    ],
    hinglishMentorNote: "Powers ko aage multiply karke add karte jao: 2(1) + 3(2) + 1(3) + 0.5(4) = 2 + 6 + 3 + 2 = 13%!",
    shortcutTrick: "Error = 2(1) + 3(2) + 3 + 0.5(4) = 13%."
  },
  {
    qNum: 37,
    subject: "Physics",
    section: "B",
    chapterName: "Motion in a Straight Line",
    yearTag: "NEET PYQ",
    prompt: "A particle starts from rest and moves along a straight line with uniform acceleration a. The ratio of distance traversed in the 3rd second to the distance traversed in the 5th second is:",
    options: ["5 : 9", "3 : 5", "9 : 25", "1 : 2"],
    correctAnswer: "A",
    solutionSteps: [
      "Distance travelled in nth second from rest: S_nth = (a / 2) · (2n - 1).",
      "For n = 3: S₃rd = (a/2) · (2 × 3 - 1) = 5 · (a/2).",
      "For n = 5: S₅th = (a/2) · (2 × 5 - 1) = 9 · (a/2).",
      "Ratio S₃rd : S₅th = 5 : 9."
    ],
    hinglishMentorNote: "nth second ka formula: S_n = a/2 (2n - 1). 3rd second mein 2(3)-1 = 5, aur 5th second mein 2(5)-1 = 9. Ratio = 5 : 9!",
    shortcutTrick: "(2×3 - 1) : (2×5 - 1) = 5 : 9."
  },
  {
    qNum: 38,
    subject: "Physics",
    section: "B",
    chapterName: "Laws of Motion",
    yearTag: "NEET PYQ",
    prompt: "A bullet of mass 0.04 kg moving with a speed of 90 m/s enters a heavy wooden block and is stopped after a distance of 60 cm (0.6 m). The average resistive force exerted by the block on the bullet is:",
    options: ["270 N", "180 N", "360 N", "135 N"],
    correctAnswer: "A",
    solutionSteps: [
      "Using work-energy theorem: Work done by resistive force = Change in kinetic energy.",
      "F_avg · d = (1/2) · m · v².",
      "F_avg × 0.6 = 0.5 × 0.04 × (90)² = 0.02 × 8100 = 162 J.",
      "F_avg = 162 / 0.6 = 270 N."
    ],
    hinglishMentorNote: "Work-energy theorem lagao: F × s = 1/2 m v². F = (0.5 × 0.04 × 8100) / 0.6 = 162 / 0.6 = 270 N!",
    shortcutTrick: "F = m v² / (2s) = 0.04 × 8100 / 1.2 = 270 N."
  },
  {
    qNum: 39,
    subject: "Physics",
    section: "B",
    chapterName: "Work, Energy and Power",
    yearTag: "NEET PYQ",
    prompt: "A spring of force constant k is compressed by an amount x from its natural length. The work done in further compressing it by an additional distance x is:",
    options: ["(3/2) k x²", "(1/2) k x²", "2 k x²", "k x²"],
    correctAnswer: "A",
    solutionSteps: [
      "Initial compression x₁ = x => U₁ = (1/2)·k·x².",
      "Final compression x₂ = x + x = 2x => U₂ = (1/2)·k·(2x)² = (1/2)·k·4x² = 2 k x².",
      "Work done = U₂ - U₁ = 2 k x² - (1/2) k x² = (3/2) k x²."
    ],
    hinglishMentorNote: "Additional x compress karne par final compression 2x ho jati hai! W = 1/2 k [(2x)² - x²] = 1/2 k [3x²] = 3/2 k x²!",
    shortcutTrick: "W = 0.5 k (4x² - x²) = 1.5 k x² = (3/2) k x²."
  },
  {
    qNum: 40,
    subject: "Physics",
    section: "B",
    chapterName: "Rotational Motion",
    yearTag: "NEET PYQ",
    prompt: "A thin circular ring of mass M and radius R is rotating about its central axis perpendicular to its plane with an angular velocity ω. Two point masses each of mass m are gently attached to diametrically opposite points of the ring. The new angular velocity of the ring is:",
    options: ["ω · [M / (M + 2m)]", "ω · [M / (M + m)]", "ω · [(M + 2m) / M]", "ω · [2M / (M + 2m)]"],
    correctAnswer: "A",
    solutionSteps: [
      "Since no external torque acts on the system, angular momentum is conserved: L_initial = L_final.",
      "Initial moment of inertia: I₁ = M·R².",
      "Final moment of inertia: I₂ = M·R² + 2·(m·R²) = (M + 2m)·R².",
      "I₁ · ω₁ = I₂ · ω₂ => (M R²)·ω = (M + 2m)R² · ω₂ => ω₂ = ω · [M / (M + 2m)]."
    ],
    hinglishMentorNote: "Conservation of Angular Momentum: I₁ ω₁ = I₂ ω₂. R² dono side se cancel out ho jayega, direct answer: ω × M / (M + 2m)!",
    shortcutTrick: "ω' = ω · I_initial / I_final = ω · M / (M + 2m)."
  },
  {
    qNum: 41,
    subject: "Physics",
    section: "B",
    chapterName: "Gravitation",
    yearTag: "NEET PYQ",
    prompt: "If the radius of Earth shrinks by 1% while its mass remains constant, the percentage change in the acceleration due to gravity on Earth's surface will be approximately:",
    options: ["Increases by 2%", "Decreases by 2%", "Increases by 1%", "Decreases by 1%"],
    correctAnswer: "A",
    solutionSteps: [
      "Acceleration due to gravity on Earth's surface: g = G·M / R².",
      "Differentiating for small fractional changes: Δg / g = -2 · (ΔR / R).",
      "Given radius shrinks by 1%, so ΔR / R = -1%.",
      "Δg / g = -2 × (-1%) = +2% (increases by 2%)."
    ],
    hinglishMentorNote: "g ∝ 1/R². Power -2 hai, toh radius 1% kam hoga toh g lagbhag 2% badhega (+2%)!",
    shortcutTrick: "Δg/g = -2(ΔR/R) = -2(-1%) = +2% increase."
  },
  {
    qNum: 42,
    subject: "Physics",
    section: "B",
    chapterName: "Thermal Properties of Matter",
    yearTag: "NEET PYQ",
    prompt: "A spherical black body of radius r radiates power P at absolute temperature T. If its radius is halved (r/2) and its absolute temperature is doubled (2T), the new radiated power P' will be:",
    options: ["4P", "2P", "8P", "16P"],
    correctAnswer: "A",
    solutionSteps: [
      "According to Stefan-Boltzmann Law, radiated power P = σ · A · T⁴ = σ · (4π r²) · T⁴.",
      "P ∝ r² · T⁴.",
      "P' / P = (r' / r)² × (T' / T)⁴ = (1/2)² × (2)⁴ = (1/4) × 16 = 4.",
      "P' = 4P."
    ],
    hinglishMentorNote: "Stefan's Law: P ∝ Area × T⁴ = r² × T⁴. r aadha hua toh (1/2)² = 1/4. T double hua toh (2)⁴ = 16. Net factor = 1/4 × 16 = 4 guna!",
    shortcutTrick: "P' = (0.5)² × (2)⁴ × P = 0.25 × 16 × P = 4P."
  },
  {
    qNum: 43,
    subject: "Physics",
    section: "B",
    chapterName: "Thermodynamics",
    yearTag: "NEET PYQ",
    prompt: "For an ideal monoatomic gas, the ratio of molar heat capacity at constant pressure to that at constant volume (γ = C_p / C_v) is:",
    options: ["5 / 3", "7 / 5", "4 / 3", "3 / 2"],
    correctAnswer: "A",
    solutionSteps: [
      "For a monoatomic ideal gas, degrees of freedom f = 3 (translational only).",
      "C_v = (f / 2) · R = (3 / 2) R.",
      "C_p = C_v + R = (3 / 2) R + R = (5 / 2) R.",
      "γ = C_p / C_v = [(5/2) R] / [(3/2) R] = 5 / 3 ≈ 1.67."
    ],
    hinglishMentorNote: "Monoatomic gas: C_v = 3/2 R, C_p = 5/2 R => γ = 5/3! Diatomic ke liye 7/5 hota hai.",
    shortcutTrick: "γ_mono = 1 + 2/f = 1 + 2/3 = 5/3."
  },
  {
    qNum: 44,
    subject: "Physics",
    section: "B",
    chapterName: "Electrostatics",
    yearTag: "NEET PYQ",
    prompt: "The electric field intensity at a perpendicular distance r from an infinitely long straight wire carrying a uniform linear charge density λ is:",
    options: ["λ / (2πε₀ r)", "λ / (4πε₀ r)", "λ / (2πε₀ r²)", "2λ / (πε₀ r)"],
    correctAnswer: "A",
    solutionSteps: [
      "Applying Gauss's Law with a coaxial cylindrical Gaussian surface of radius r and length L:",
      "Electric flux Φ = E · (2π r L) = q_enclosed / ε₀ = (λ · L) / ε₀.",
      "E · 2π r L = λ L / ε₀ => E = λ / (2πε₀ r)."
    ],
    hinglishMentorNote: "Infinite line charge ka field Gauss law se direct derive hota hai: E = λ / (2πε₀ r) = 2kλ / r!",
    shortcutTrick: "E = 2kλ / r = λ / (2πε₀ r)."
  },
  {
    qNum: 45,
    subject: "Physics",
    section: "B",
    chapterName: "Current Electricity",
    yearTag: "NEET PYQ",
    prompt: "In a potentiometer circuit, a cell of emf 1.25 V is balanced against a wire length of 35 cm. When this cell is replaced by another cell of unknown emf E₂, the balance point shifts to 63 cm. The value of E₂ is:",
    options: ["2.25 V", "2.50 V", "2.00 V", "1.75 V"],
    correctAnswer: "A",
    solutionSteps: [
      "For a uniform potentiometer wire: E₁ / E₂ = l₁ / l₂.",
      "Given: E₁ = 1.25 V, l₁ = 35 cm, l₂ = 63 cm.",
      "E₂ = E₁ × (l₂ / l₁) = 1.25 × (63 / 35) = 1.25 × (9 / 5) = 1.25 × 1.8 = 2.25 V."
    ],
    hinglishMentorNote: "Potentiometer principle: E ∝ l. E₂ = 1.25 × (63 / 35) = 1.25 × 1.8 = 2.25 V!",
    shortcutTrick: "E₂ = 1.25 × (63/35) = 1.25 × 1.8 = 2.25 V."
  },
  {
    qNum: 46,
    subject: "Physics",
    section: "B",
    chapterName: "Moving Charges and Magnetism",
    yearTag: "NEET PYQ",
    prompt: "An electron of mass m and charge e revolves in a circular orbit of radius r with speed v in a plane perpendicular to uniform magnetic field B. The time period of revolution T is independent of:",
    options: ["Speed v and radius r", "Magnetic field B", "Charge e", "Mass m"],
    correctAnswer: "A",
    solutionSteps: [
      "Centripetal force is provided by magnetic Lorentz force: m·v² / r = e·v·B => r = m·v / (e·B).",
      "Time period T = 2πr / v = 2π(m v / e B) / v = 2π m / (e B).",
      "As seen from the formula, time period T and cyclotron frequency are completely independent of speed v and orbit radius r."
    ],
    hinglishMentorNote: "Cyclotron frequency f = qB/(2πm) aur time period T = 2πm/(qB) speed aur radius dono se independent hote hain!",
    shortcutTrick: "T = 2πm / (qB) => independent of v and r."
  },
  {
    qNum: 47,
    subject: "Physics",
    section: "B",
    chapterName: "Electromagnetic Induction",
    yearTag: "NEET PYQ",
    prompt: "A magnetic flux of 8 × 10⁻⁴ Wb linked with a coil of 100 turns changes to 2 × 10⁻⁴ Wb in 0.1 s. The magnitude of induced electromotive force (emf) in the coil is:",
    options: ["0.6 V", "0.3 V", "6.0 V", "1.2 V"],
    correctAnswer: "A",
    solutionSteps: [
      "According to Faraday's law of electromagnetic induction: |e| = N · |ΔΦ / Δt|.",
      "Given: N = 100 turns, ΔΦ = (8 - 2) × 10⁻⁴ = 6 × 10⁻⁴ Wb, Δt = 0.1 s.",
      "|e| = 100 × (6 × 10⁻⁴ / 0.1) = 100 × 6 × 10⁻³ = 0.6 V."
    ],
    hinglishMentorNote: "Faraday's law: e = N (ΔΦ / Δt). 100 × (6 × 10⁻⁴ / 0.1) = 100 × 6 × 10⁻³ = 0.6 V!",
    shortcutTrick: "e = 100 × 6×10⁻⁴ / 0.1 = 0.6 V."
  },
  {
    qNum: 48,
    subject: "Physics",
    section: "B",
    chapterName: "Alternating Current",
    yearTag: "NEET PYQ",
    prompt: "A step-down transformer connected to an AC mains supply of 220 V is made to operate a 11 V, 44 W lamp. Assuming the transformer to be ideal (100% efficiency), the current in the primary circuit is:",
    options: ["0.2 A", "0.4 A", "2.0 A", "4.0 A"],
    correctAnswer: "A",
    solutionSteps: [
      "For an ideal transformer, input power equals output power: P_in = P_out.",
      "V_p · I_p = P_lamp = 44 W.",
      "220 × I_p = 44 => I_p = 44 / 220 = 1 / 5 = 0.2 A."
    ],
    hinglishMentorNote: "100% efficient transformer mein P_in = P_out = V_p × I_p. I_p = 44 / 220 = 0.2 A!",
    shortcutTrick: "I_p = P / V_p = 44 / 220 = 0.2 A."
  },
  {
    qNum: 49,
    subject: "Physics",
    section: "B",
    chapterName: "Ray Optics and Optical Instruments",
    yearTag: "NEET PYQ",
    prompt: "An astronomical telescope in normal adjustment has an objective lens of focal length 100 cm and an eyepiece of focal length 5 cm. The magnifying power and length of the telescope tube are respectively:",
    options: ["20 and 105 cm", "20 and 95 cm", "500 and 105 cm", "10 and 105 cm"],
    correctAnswer: "A",
    solutionSteps: [
      "In normal adjustment for astronomical telescope:",
      "Magnifying power m = f_o / f_e = 100 / 5 = 20.",
      "Tube length L = f_o + f_e = 100 + 5 = 105 cm."
    ],
    hinglishMentorNote: "Normal adjustment mein telescope ki magnifying power m = f_o / f_e aur length L = f_o + f_e hoti hai: m = 100/5 = 20, L = 105 cm!",
    shortcutTrick: "m = 100/5 = 20; L = 100 + 5 = 105 cm."
  },
  {
    qNum: 50,
    subject: "Physics",
    section: "B",
    chapterName: "Semiconductor Electronics",
    yearTag: "NEET PYQ",
    prompt: "In a full-wave rectifier circuit powered by 50 Hz AC mains, the ripple frequency in the rectified output DC voltage is:",
    options: ["100 Hz", "50 Hz", "25 Hz", "200 Hz"],
    correctAnswer: "A",
    solutionSteps: [
      "In a half-wave rectifier, output frequency equals input frequency (f_out = f_in = 50 Hz).",
      "In a full-wave rectifier, both positive and negative half-cycles of the AC input are rectified in the same direction, doubling the frequency of output pulses.",
      "Output ripple frequency = 2 × f_in = 2 × 50 Hz = 100 Hz."
    ],
    hinglishMentorNote: "Full-wave rectifier mein output pulses double ho jate hain, toh ripple frequency 2 × f = 2 × 50 = 100 Hz hoti hai! Half-wave mein 50 Hz hi rehti hai.",
    shortcutTrick: "f_ripple(full-wave) = 2 × f_in = 2 × 50 = 100 Hz."
  }
];

module.exports = { PHYSICS_QUESTIONS };
