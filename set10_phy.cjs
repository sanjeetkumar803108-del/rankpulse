const PHYSICS_QUESTIONS = [
  {
    "qNum": 1,
    "subject": "Physics",
    "section": "A",
    "chapterName": "Units and Measurements",
    "yearTag": "NEET PYQ",
    "prompt": "The dimensional formula of magnetic flux (Φ_B) in terms of fundamental dimensions [M, L, T, A] is:",
    "options": [
      "[M L² T⁻² A⁻¹]",
      "[M L² T⁻¹ A⁻¹]",
      "[M L T⁻² A⁻¹]",
      "[M L² T⁻² A⁻²]"
    ],
    "correctAnswer": "A",
    "solutionSteps": [
      "Magnetic flux Φ_B = B · A.",
      "From magnetic force on a charge: F = q · v · B => B = F / (q · v).",
      "Dimensions of B = [M L T⁻²] / ([A T] · [L T⁻¹]) = [M T⁻² A⁻¹].",
      "Dimensions of flux [Φ_B] = [B] · [A_area] = [M T⁻² A⁻¹] · [L²] = [M L² T⁻² A⁻¹]."
    ],
    "hinglishMentorNote": "Faraday's law e = -dΦ/dt se bhi nikal sakte ho: [Φ] = [Emf] × [T] = [Work/Charge] × [T] = [M L² T⁻²] / [A] = [M L² T⁻² A⁻¹]!",
    "shortcutTrick": "[Φ] = [Work] / [Current] = [M L² T⁻² A⁻¹]."
  },
  {
    "qNum": 2,
    "subject": "Physics",
    "section": "A",
    "chapterName": "Motion in a Straight Line",
    "yearTag": "NEET PYQ",
    "prompt": "The area under the velocity-time (v-t) graph of a moving particle between time t₁ and t₂ represents the:",
    "options": [
      "Displacement of the particle",
      "Distance travelled always",
      "Acceleration of the particle",
      "Instantaneous speed"
    ],
    "correctAnswer": "A",
    "solutionSteps": [
      "By definition, v = dx/dt => dx = v · dt.",
      "Integrating from t₁ to t₂ gives: ∫ v dt = x₂ - x₁ = Displacement.",
      "Geometrically, the definite integral ∫ v dt is the area enclosed under the velocity-time graph.",
      "The slope of the v-t graph represents acceleration."
    ],
    "hinglishMentorNote": "v-t graph ka Area = Displacement deta hai! Aur v-t graph ka Slope = Acceleration deta hai.",
    "shortcutTrick": "Area under v-t graph = Displacement."
  },
  {
    "qNum": 3,
    "subject": "Physics",
    "section": "A",
    "chapterName": "Motion in a Plane",
    "yearTag": "NEET PYQ",
    "prompt": "For two projectiles launched from the ground with the same initial speed u at complementary angles of projection θ and (90° - θ), the horizontal ranges R₁ and R₂ satisfy:",
    "options": [
      "R₁ = R₂ (equal ranges)",
      "R₁ = 2R₂",
      "R₁ = R₂ / 2",
      "R₁ = R₂ · tan θ"
    ],
    "correctAnswer": "A",
    "solutionSteps": [
      "Horizontal range R = (u² · sin 2θ) / g.",
      "For projection angle θ: R₁ = (u² · sin 2θ) / g.",
      "For projection angle (90° - θ): R₂ = [u² · sin 2(90° - θ)] / g = [u² · sin(180° - 2θ)] / g = (u² · sin 2θ) / g.",
      "Since sin(180° - 2θ) = sin 2θ, R₁ = R₂."
    ],
    "hinglishMentorNote": "Complementary angles (jaise 30° aur 60°, ya θ aur 90°-θ) par horizontal range bilkul EQUAL hoti hai: R₁ = R₂!",
    "shortcutTrick": "Complementary angles (θ & 90°-θ) => Same horizontal range (R₁ = R₂)."
  },
  {
    "qNum": 4,
    "subject": "Physics",
    "section": "A",
    "chapterName": "Laws of Motion",
    "yearTag": "NEET PYQ",
    "prompt": "A curved road of radius r is banked at an angle θ such that a vehicle can negotiate the curve without any assistance from friction. The optimum speed v_opt of the vehicle is:",
    "options": [
      "√(r · g · tan θ)",
      "√(r · g / tan θ)",
      "r · g · tan θ",
      "√(r · g · sin θ)"
    ],
    "correctAnswer": "A",
    "solutionSteps": [
      "On a frictionless banked road, the horizontal component of normal reaction provides the centripetal force: N · sin θ = m v² / r.",
      "The vertical component balances gravity: N · cos θ = m g.",
      "Dividing the two equations: tan θ = v² / (r · g).",
      "v_opt = √(r · g · tan θ)."
    ],
    "hinglishMentorNote": "Banked road without friction: tan θ = v²/(rg) => v = √(rg tan θ)! Is speed pe tyre mein koi wear-tear nahi hota.",
    "shortcutTrick": "v_opt = √(rg tan θ)."
  },
  {
    "qNum": 5,
    "subject": "Physics",
    "section": "A",
    "chapterName": "Work, Energy and Power",
    "yearTag": "NEET PYQ",
    "prompt": "A constant force F = (2î + 3ĵ + 4k̂) N acts on a particle and displaces it from position r₁ = (1î + 2ĵ + 1k̂) m to r₂ = (3î + 4ĵ + 3k̂) m. The work done by the force is:",
    "options": [
      "18 J",
      "12 J",
      "24 J",
      "9 J"
    ],
    "correctAnswer": "A",
    "solutionSteps": [
      "Displacement vector: Δr = r₂ - r₁ = (3 - 1)î + (4 - 2)ĵ + (3 - 1)k̂ = (2î + 2ĵ + 2k̂) m.",
      "Work done W = F · Δr = (2î + 3ĵ + 4k̂) · (2î + 2ĵ + 2k̂).",
      "W = (2 × 2) + (3 × 2) + (4 × 2) = 4 + 6 + 8 = 18 J."
    ],
    "hinglishMentorNote": "Work = F · Δr. Pehle displacement nikalo: (2, 2, 2). Fir dot product: 2(2) + 3(2) + 4(2) = 4 + 6 + 8 = 18 J!",
    "shortcutTrick": "W = 4 + 6 + 8 = 18 J."
  },
  {
    "qNum": 6,
    "subject": "Physics",
    "section": "A",
    "chapterName": "System of Particles and Rotational Motion",
    "yearTag": "NEET PYQ",
    "prompt": "The distance of the centre of mass of a thin uniform semicircular wire ring of radius R from its geometric centre along the axis of symmetry is:",
    "options": [
      "2R / π",
      "4R / (3π)",
      "R / π",
      "3R / (2π)"
    ],
    "correctAnswer": "A",
    "solutionSteps": [
      "By symmetry, the centre of mass lies along the vertical bisector line.",
      "Y_cm = (1/M) ∫ y dm = (1 / πR) ∫₀^π (R sin θ)(λ R dθ) = (R / π) [-cos θ]₀^π.",
      "Y_cm = (R / π) · (1 - (-1)) = 2R / π.",
      "Note: for a semicircular disc, Y_cm = 4R / (3π)."
    ],
    "hinglishMentorNote": "Standard CM values yaad rakho: Semicircular Ring = 2R / π! Semicircular Disc = 4R / (3π)! Hemispherical shell = R / 2! Solid hemisphere = 3R / 8!",
    "shortcutTrick": "Semicircular ring CM = 2R / π."
  },
  {
    "qNum": 7,
    "subject": "Physics",
    "section": "A",
    "chapterName": "Gravitation",
    "yearTag": "NEET PYQ",
    "prompt": "The orbital speed v_o of an artificial satellite revolving in a circular orbit very close to the surface of a spherical planet of mass M and radius R is given by:",
    "options": [
      "√(GM / R)",
      "√(2GM / R)",
      "GM / R",
      "√(GM / 2R)"
    ],
    "correctAnswer": "A",
    "solutionSteps": [
      "Centripetal force is provided by the gravitational attraction: m · v_o² / R = G·M·m / R².",
      "v_o² = G·M / R => v_o = √(GM / R).",
      "Notice that v_o = v_escape / √2. For Earth close orbit, v_o ≈ 7.92 km/s."
    ],
    "hinglishMentorNote": "Orbital speed close to surface = √(GM/R) = √(gR). Escape speed = √(2GM/R) = √2 × v_orbital!",
    "shortcutTrick": "v_orbital = √(GM / R)."
  },
  {
    "qNum": 8,
    "subject": "Physics",
    "section": "A",
    "chapterName": "Mechanical Properties of Solids",
    "yearTag": "NEET PYQ",
    "prompt": "The Bulk modulus B of a liquid under pressure change ΔP causing fractional volume change ΔV/V is mathematically defined as:",
    "options": [
      "-ΔP / (ΔV / V)",
      "-ΔV / (ΔP · V)",
      "ΔP · (ΔV / V)",
      "ΔP / ΔV"
    ],
    "correctAnswer": "A",
    "solutionSteps": [
      "Bulk modulus B = Volumetric stress / Volumetric strain.",
      "Volumetric stress = ΔP (excess pressure).",
      "Volumetric strain = -ΔV / V (negative sign because volume decreases when pressure increases).",
      "B = -ΔP / (ΔV / V). Compressibility is the reciprocal of bulk modulus: K = 1 / B."
    ],
    "hinglishMentorNote": "Bulk modulus B = -ΔP / (ΔV/V). Negative sign show karta hai ki pressure badhne par volume kam hota hai! Compressibility = 1/B.",
    "shortcutTrick": "B = -ΔP / (ΔV / V); Compressibility = 1/B."
  },
  {
    "qNum": 9,
    "subject": "Physics",
    "section": "A",
    "chapterName": "Mechanical Properties of Fluids",
    "yearTag": "NEET PYQ",
    "prompt": "Bernoulli's theorem for the streamline flow of an ideal incompressible fluid along a streamline is a direct manifestation of the principle of conservation of:",
    "options": [
      "Energy",
      "Linear momentum",
      "Mass",
      "Angular momentum"
    ],
    "correctAnswer": "A",
    "solutionSteps": [
      "Bernoulli's equation states: P + (1/2)·ρ·v² + ρ·g·h = constant along a streamline.",
      "Here, P is pressure energy per unit volume, (1/2)ρv² is kinetic energy per unit volume, and ρgh is potential energy per unit volume.",
      "It represents work-energy theorem applied to fluid elements, obeying the law of conservation of energy."
    ],
    "hinglishMentorNote": "Equation of continuity = Conservation of Mass! Bernoulli's theorem = Conservation of Energy!",
    "shortcutTrick": "Bernoulli's equation = Conservation of Energy."
  },
  {
    "qNum": 10,
    "subject": "Physics",
    "section": "A",
    "chapterName": "Thermal Properties of Matter",
    "yearTag": "NEET PYQ",
    "prompt": "The rate of heat conduction (dQ/dt) through a metal rod of length L and cross-sectional area A whose ends are maintained at temperatures T₁ and T₂ (with T₁ > T₂) in steady state is given by:",
    "options": [
      "K · A · (T₁ - T₂) / L",
      "K · L · (T₁ - T₂) / A",
      "K · A · L / (T₁ - T₂)",
      "K · (T₁ - T₂) / (A · L)"
    ],
    "correctAnswer": "A",
    "solutionSteps": [
      "According to Fourier's law of thermal conduction in steady state:",
      "Heat current H = dQ/dt = K · A · (ΔT / Δx) = K · A · (T₁ - T₂) / L.",
      "Here, K is the coefficient of thermal conductivity of the material, A is area, and (T₁ - T₂)/L is temperature gradient."
    ],
    "hinglishMentorNote": "Heat flow rate: H = KA(T₁ - T₂)/L. Thermal resistance R_th = L / (KA) jaise Ohm's law mein I = V/R hota hai!",
    "shortcutTrick": "dQ/dt = K·A·(T₁ - T₂) / L."
  },
  {
    "qNum": 11,
    "subject": "Physics",
    "section": "A",
    "chapterName": "Thermodynamics",
    "yearTag": "NEET PYQ",
    "prompt": "During an adiabatic expansion of an ideal gas, the work done by the gas is performed entirely at the expense of its:",
    "options": [
      "Internal energy, causing temperature to decrease",
      "External heat supply, keeping temperature constant",
      "Surrounding atmospheric pressure",
      "Latent heat of condensation"
    ],
    "correctAnswer": "A",
    "solutionSteps": [
      "In an adiabatic process, heat exchange with surroundings is zero: ΔQ = 0.",
      "From the first law of thermodynamics: ΔQ = ΔU + ΔW => 0 = ΔU + ΔW => ΔW = -ΔU.",
      "When the gas expands (ΔW > 0), its internal energy decreases (ΔU < 0).",
      "Since internal energy of an ideal gas is proportional to temperature, the gas cools down."
    ],
    "hinglishMentorNote": "Adiabatic expansion mein bahar se koi heat nahi aati (Q=0), toh gas apni internal energy kharch karke work karti hai, jisse temperature gir jata hai (cooling)!",
    "shortcutTrick": "Adiabatic expansion => W = -ΔU => Gas cools."
  },
  {
    "qNum": 12,
    "subject": "Physics",
    "section": "A",
    "chapterName": "Kinetic Theory of Gases",
    "yearTag": "NEET PYQ",
    "prompt": "The mean free path λ of gas molecules of an ideal gas having molecular diameter d and number density n (number of molecules per unit volume) is given by:",
    "options": [
      "1 / (√2 · n · π · d²)",
      "1 / (n · π · d²)",
      "√2 / (n · π · d²)",
      "1 / (√2 · n² · π · d)"
    ],
    "correctAnswer": "A",
    "solutionSteps": [
      "The mean free path is the average distance travelled by a molecule between two successive collisions.",
      "Taking into account the relative velocities of all colliding molecules, the exact formula is: λ = 1 / (√2 · n · π · d²).",
      "Notice that λ is inversely proportional to number density n and inversely proportional to the square of molecular diameter d²."
    ],
    "hinglishMentorNote": "Mean free path formula NCERT direct question: λ = 1 / (√2 n π d²). Formula mein √2 denominator mein aata hai!",
    "shortcutTrick": "λ = 1 / (√2 · n · π · d²)."
  },
  {
    "qNum": 13,
    "subject": "Physics",
    "section": "A",
    "chapterName": "Oscillations",
    "yearTag": "NEET PYQ",
    "prompt": "Two identical massless springs each of spring constant k are connected first in series and then in parallel to support a mass m. The ratio of the frequency of vertical oscillations in series to that in parallel is:",
    "options": [
      "1 : 2",
      "1 : 4",
      "2 : 1",
      "1 : √2"
    ],
    "correctAnswer": "A",
    "solutionSteps": [
      "In series combination: k_s = (k × k) / (k + k) = k / 2.",
      "In parallel combination: k_p = k + k = 2k.",
      "Frequency of oscillation: f = (1 / 2π) · √(k_eff / m) => f ∝ √k_eff.",
      "f_s / f_p = √(k_s / k_p) = √[(k/2) / (2k)] = √(1/4) = 1/2 = 1 : 2."
    ],
    "hinglishMentorNote": "Series mein spring constant k/2 ho jata hai, parallel mein 2k ho jata hai. Frequency f ∝ √k, toh √[(k/2)/(2k)] = √(1/4) = 1/2!",
    "shortcutTrick": "f_series / f_parallel = √( (1/2) / 2 ) = √(1/4) = 1/2."
  },
  {
    "qNum": 14,
    "subject": "Physics",
    "section": "A",
    "chapterName": "Waves",
    "yearTag": "NEET PYQ",
    "prompt": "A uniform string of length 20 m and total mass 2.5 kg is stretched under a tension of 200 N. The speed of a transverse wave pulse travelling along the string is:",
    "options": [
      "40 m/s",
      "20 m/s",
      "80 m/s",
      "10 m/s"
    ],
    "correctAnswer": "A",
    "solutionSteps": [
      "Linear mass density (mass per unit length): μ = M / L = 2.5 kg / 20 m = 0.125 kg/m.",
      "Speed of transverse wave in stretched string: v = √(T / μ).",
      "v = √(200 / 0.125) = √(1600) = 40 m/s."
    ],
    "hinglishMentorNote": "Transverse wave speed: v = √(T/μ). μ = 2.5/20 = 1/8 kg/m. v = √(200 / (1/8)) = √1600 = 40 m/s!",
    "shortcutTrick": "v = √(200 × 8) = √1600 = 40 m/s."
  },
  {
    "qNum": 15,
    "subject": "Physics",
    "section": "A",
    "chapterName": "Electric Charges and Fields",
    "yearTag": "NEET PYQ",
    "prompt": "The magnitude of the electric field intensity at a distance r along the axial line of a short electric dipole of dipole moment p is:",
    "options": [
      "2k · p / r³",
      "k · p / r³",
      "k · p / r²",
      "2k · p / r²"
    ],
    "correctAnswer": "A",
    "solutionSteps": [
      "For a short electric dipole of dipole moment p (where r >> a):",
      "Axial electric field: E_axial = [1 / (4πε₀)] · (2p / r³) = 2kp / r³.",
      "Equatorial electric field: E_equatorial = kp / r³.",
      "Notice that E_axial = 2 · E_equatorial at the same distance r."
    ],
    "hinglishMentorNote": "Short dipole ke axial point par field equatorial point se 2 guna hoti hai: E_axial = 2kp/r³, E_eq = kp/r³!",
    "shortcutTrick": "E_axial = 2kp / r³ = 2 × E_equatorial."
  },
  {
    "qNum": 16,
    "subject": "Physics",
    "section": "A",
    "chapterName": "Electrostatic Potential and Capacitance",
    "yearTag": "NEET PYQ",
    "prompt": "A dielectric slab of dielectric constant K is completely inserted into the space between the plates of an isolated charged parallel plate capacitor. Which of the following statements is correct?",
    "options": [
      "Capacitance increases by factor K and potential difference decreases by factor K",
      "Capacitance decreases by factor K and charge increases",
      "Both capacitance and potential difference increase by factor K",
      "Stored energy increases by factor K"
    ],
    "correctAnswer": "A",
    "solutionSteps": [
      "For an isolated capacitor (battery disconnected), charge Q remains constant.",
      "Capacitance with dielectric: C' = K · C (increases by factor K).",
      "Potential difference: V' = Q / C' = Q / (K C) = V / K (decreases by factor K).",
      "Stored energy U' = Q² / (2C') = U / K (decreases)."
    ],
    "hinglishMentorNote": "Battery disconnected hone par Charge Q constant rehta hai! C' = K·C badhta hai, toh V' = V/K ghat jata hai!",
    "shortcutTrick": "Isolated capacitor + Dielectric => C increases K×, V decreases K×."
  },
  {
    "qNum": 17,
    "subject": "Physics",
    "section": "A",
    "chapterName": "Current Electricity",
    "yearTag": "NEET PYQ",
    "prompt": "Kirchhoff's first rule (junction rule, ΣI = 0) and second rule (loop rule, ΣΔV = 0) for electrical networks are based respectively on the conservation of:",
    "options": [
      "Electric charge and energy",
      "Energy and electric charge",
      "Electric charge and momentum",
      "Electric potential and current"
    ],
    "correctAnswer": "A",
    "solutionSteps": [
      "Kirchhoff's junction rule states that total current entering a junction equals total current leaving it. This is based on the law of conservation of electric charge.",
      "Kirchhoff's loop rule states that the algebraic sum of changes in potential around any closed loop is zero. This is based on the law of conservation of energy."
    ],
    "hinglishMentorNote": "Kirchhoff's 1st law (Junction) = Conservation of CHARGE! Kirchhoff's 2nd law (Loop) = Conservation of ENERGY!",
    "shortcutTrick": "1st rule = Charge; 2nd rule = Energy."
  },
  {
    "qNum": 18,
    "subject": "Physics",
    "section": "A",
    "chapterName": "Current Electricity",
    "yearTag": "NEET PYQ",
    "prompt": "In a potentiometer experiment to measure the internal resistance of a primary cell, the balance point is found at 110 cm of wire on open circuit. When a resistance of 10 Ω is connected across the cell, the balance point shifts to 100 cm. The internal resistance r of the cell is:",
    "options": [
      "1.0 Ω",
      "0.5 Ω",
      "1.5 Ω",
      "2.0 Ω"
    ],
    "correctAnswer": "A",
    "solutionSteps": [
      "Formula for internal resistance using potentiometer: r = R · (l₁ / l₂ - 1).",
      "Given: l₁ = 110 cm (emf balance), l₂ = 100 cm (terminal voltage balance), R = 10 Ω.",
      "r = 10 × (110 / 100 - 1) = 10 × (1.1 - 1) = 10 × 0.1 = 1.0 Ω."
    ],
    "hinglishMentorNote": "Potentiometer internal resistance formula: r = R (l₁/l₂ - 1). 10 × (110/100 - 1) = 10 × 0.1 = 1.0 Ω!",
    "shortcutTrick": "r = 10 × (1.1 - 1) = 1.0 Ω."
  },
  {
    "qNum": 19,
    "subject": "Physics",
    "section": "A",
    "chapterName": "Moving Charges and Magnetism",
    "yearTag": "NEET PYQ",
    "prompt": "A circular current-carrying coil of radius R produces a magnetic field B₀ at its center. At what distance along the axis of the coil from its center will the magnetic field become B₀ / 8?",
    "options": [
      "√3 R",
      "2 R",
      "R / √3",
      "3 R"
    ],
    "correctAnswer": "A",
    "solutionSteps": [
      "Magnetic field at the center of a circular coil: B₀ = (μ₀ I) / (2R).",
      "Magnetic field on the axis at distance x from the center: B_axis = (μ₀ I R²) / [2 (R² + x²)^(3/2)].",
      "Given B_axis = B₀ / 8: (μ₀ I R²) / [2 (R² + x²)^(3/2)] = (1/8) × (μ₀ I) / (2R).",
      "R³ / (R² + x²)^(3/2) = 1/8.",
      "Taking power (2/3) on both sides: R² / (R² + x²) = (1/8)^(2/3) = (1/2)² = 1/4.",
      "R² + x² = 4R² ⇒ x² = 3R² ⇒ x = √3 R."
    ],
    "hinglishMentorNote": "Standard formula: B_axis / B_center = R³ / (R² + x²)^(3/2) = 1/8. Dono side power 2/3 lo: R²/(R²+x²) = 1/4 => x = √3 R!",
    "shortcutTrick": "Agar field (1/n) ho jahan n = 2³ = 8, toh x = R √(n^(2/3) - 1) = R √(4 - 1) = √3 R."
  },
  {
    "qNum": 20,
    "subject": "Physics",
    "section": "A",
    "chapterName": "Moving Charges and Magnetism",
    "yearTag": "NEET PYQ",
    "prompt": "A flat circular coil of N turns and area A carrying a steady current I is suspended in a uniform magnetic field B such that the plane of the coil makes an angle θ with the direction of the magnetic field. The magnitude of magnetic torque acting on the coil is:",
    "options": [
      "N · I · A · B · cos θ",
      "N · I · A · B · sin θ",
      "N · I · A · B",
      "Zero"
    ],
    "correctAnswer": "A",
    "solutionSteps": [
      "Magnetic dipole moment M⃗ of the coil is perpendicular to the plane of the coil (M = N·I·A).",
      "If the plane of the coil makes angle θ with magnetic field B⃗, the angle between normal vector M⃗ and B⃗ is α = (90° - θ).",
      "Torque τ = M · B · sin(α) = (N · I · A) · B · sin(90° - θ) = N · I · A · B · cos θ.",
      "If angle is specified with normal to the plane, τ = NIAB sin θ."
    ],
    "hinglishMentorNote": "Trap Alert! Jab angle 'plane of coil' ke sath θ diya ho, toh normal se angle (90° - θ) banta hai, aur torque τ = NIAB cos θ aati hai! Jaldbazi mein sin θ mat lagana.",
    "shortcutTrick": "Angle with plane = θ => τ = NIAB cos θ."
  },
  {
    "qNum": 21,
    "subject": "Physics",
    "section": "A",
    "chapterName": "Magnetism and Matter",
    "yearTag": "NEET PYQ",
    "prompt": "At a certain place on Earth's surface, the horizontal component of Earth's magnetic field B_H equals the vertical component B_V. The angle of dip (magnetic inclination) at this location is:",
    "options": [
      "45°",
      "0°",
      "90°",
      "60°"
    ],
    "correctAnswer": "A",
    "solutionSteps": [
      "Angle of dip δ relates the components of Earth's magnetic field by: tan(δ) = B_V / B_H.",
      "Given B_V = B_H.",
      "tan(δ) = 1 => δ = 45°.",
      "At the magnetic equator, B_V = 0 => δ = 0°; at magnetic poles, B_H = 0 => δ = 90°."
    ],
    "hinglishMentorNote": "tan δ = B_V / B_H. Jab dono components barabar hain, tan δ = 1, matlab angle of dip = 45°!",
    "shortcutTrick": "B_V = B_H => tan δ = 1 => δ = 45°."
  },
  {
    "qNum": 22,
    "subject": "Physics",
    "section": "A",
    "chapterName": "Electromagnetic Induction",
    "yearTag": "NEET PYQ",
    "prompt": "A straight conducting rod of length L moves with a uniform velocity v perpendicular to its length and perpendicular to a uniform magnetic field B. The motional electromotive force (emf) induced across the ends of the rod is:",
    "options": [
      "B · v · L",
      "(1/2) B · v · L",
      "B · v² · L",
      "B · v · L²"
    ],
    "correctAnswer": "A",
    "solutionSteps": [
      "Lorentz force on free electrons in the moving rod: F = e(v × B).",
      "Accumulation of charge creates an opposing electric field E = v · B.",
      "Induced potential difference (motional emf): e = E · L = B · v · L.",
      "This emf is maximum when v, B, and L are mutually perpendicular."
    ],
    "hinglishMentorNote": "Motional emf ka formula: e = B v L jab rod, velocity aur magnetic field teeno aapas mein perpendicular hon!",
    "shortcutTrick": "Motional emf = B · v · L."
  },
  {
    "qNum": 23,
    "subject": "Physics",
    "section": "A",
    "chapterName": "Alternating Current",
    "yearTag": "NEET PYQ",
    "prompt": "In an alternating current circuit containing a pure capacitor of capacitance C, the phase relationship between alternating voltage and alternating current is:",
    "options": [
      "Current leads voltage by π/2 radians (90°)",
      "Voltage leads current by π/2 radians (90°)",
      "Current and voltage are in phase",
      "Current lags voltage by π radians"
    ],
    "correctAnswer": "A",
    "solutionSteps": [
      "In a purely capacitive AC circuit, V = V₀ sin(ωt).",
      "Charge q = C · V => current I = dq/dt = ω C V₀ cos(ωt) = I₀ sin(ωt + π/2).",
      "Hence, alternating current leads alternating voltage by a phase difference of π/2 radians (90°).",
      "Mnemonic ICE: In a Capacitor (C), Current (I) leads EMF (E)."
    ],
    "hinglishMentorNote": "Mnemonic: 'ICE' => In Capacitor (C), Current (I) leads EMF (E) by 90° (π/2)! Inductor ('ELI') mein voltage lead karta hai.",
    "shortcutTrick": "Capacitor circuit => Current leads Voltage by π/2."
  },
  {
    "qNum": 24,
    "subject": "Physics",
    "section": "A",
    "chapterName": "Electromagnetic Waves",
    "yearTag": "NEET PYQ",
    "prompt": "Maxwell modified Ampere's circuital law to resolve the inconsistency during charging of a capacitor by introducing displacement current I_d, given by:",
    "options": [
      "ε₀ · (dΦ_E / dt)",
      "μ₀ · (dΦ_E / dt)",
      "(1/ε₀) · (dΦ_B / dt)",
      "ε₀ · μ₀ · (dΦ_E / dt)"
    ],
    "correctAnswer": "A",
    "solutionSteps": [
      "Between the plates of a charging capacitor, there is no physical transport of electrons, but a changing electric field exists.",
      "James Clerk Maxwell postulated that a time-varying electric field produces a displacement current: I_d = ε₀ · (dΦ_E / dt).",
      "The generalized Ampere-Maxwell law is: ∮ B · dl = μ₀(I_c + I_d) = μ₀ I_c + μ₀ ε₀ (dΦ_E / dt)."
    ],
    "hinglishMentorNote": "Displacement current time-varying electric field se paida hoti hai: I_d = ε₀ (dΦ_E / dt)! Capacitor plates ke beech conduction current zero par displacement current active hoti hai.",
    "shortcutTrick": "Displacement current I_d = ε₀ · (dΦ_E / dt)."
  },
  {
    "qNum": 25,
    "subject": "Physics",
    "section": "A",
    "chapterName": "Ray Optics and Optical Instruments",
    "yearTag": "NEET PYQ",
    "prompt": "A thin biconvex lens has surfaces with equal radii of curvature of 20 cm each. If the refractive index of the glass material is 1.5, the focal length of the lens in air is:",
    "options": [
      "+20 cm",
      "+10 cm",
      "+40 cm",
      "+15 cm"
    ],
    "correctAnswer": "A",
    "solutionSteps": [
      "Lens Maker's Formula: 1/f = (μ - 1) · [1/R₁ - 1/R₂].",
      "For biconvex lens: R₁ = +20 cm, R₂ = -20 cm, μ = 1.5.",
      "1/f = (1.5 - 1) · [1/20 - (-1/20)] = 0.5 · (2/20) = 0.5 / 10 = 1/20.",
      "f = +20 cm."
    ],
    "hinglishMentorNote": "Equiconvex lens (μ=1.5): f = R hota hai! Radius 20 cm hai toh focal length bhi +20 cm hogi. Super fast NEET shortcut!",
    "shortcutTrick": "For μ = 1.5 equiconvex lens => f = R = +20 cm."
  },
  {
    "qNum": 26,
    "subject": "Physics",
    "section": "A",
    "chapterName": "Wave Optics",
    "yearTag": "NEET PYQ",
    "prompt": "According to Huygens' principle, a point source of light situated in an isotropic homogeneous medium produces a wavefront that is:",
    "options": [
      "Spherical",
      "Cylindrical",
      "Plane",
      "Elliptical"
    ],
    "correctAnswer": "A",
    "solutionSteps": [
      "A wavefront is defined as the locus of all points having the same phase of oscillation.",
      "For a point source radiating light equally in all directions in an isotropic medium, wavelets travel with speed c in all directions.",
      "The locus of these wavelets is a spherical surface, forming a spherical wavefront.",
      "A line source produces a cylindrical wavefront; at very large distances, both become plane wavefronts."
    ],
    "hinglishMentorNote": "Point source = Spherical wavefront! Line source (slit) = Cylindrical wavefront! Infinity pe source = Plane wavefront!",
    "shortcutTrick": "Point source => Spherical wavefront."
  },
  {
    "qNum": 27,
    "subject": "Physics",
    "section": "A",
    "chapterName": "Dual Nature of Radiation and Matter",
    "yearTag": "NEET PYQ",
    "prompt": "A monochromatic photon of red light has a wavelength of 663 nm (663 × 10⁻⁹ m). Taking Planck's constant h = 6.63 × 10⁻³⁴ J·s, the linear momentum of this photon is:",
    "options": [
      "1.0 × 10⁻²⁷ kg·m/s",
      "2.0 × 10⁻²⁷ kg·m/s",
      "1.0 × 10⁻²⁴ kg·m/s",
      "4.4 × 10⁻³⁶ kg·m/s"
    ],
    "correctAnswer": "A",
    "solutionSteps": [
      "De Broglie relation for photon momentum: p = h / λ.",
      "Given: h = 6.63 × 10⁻³⁴ J·s, λ = 663 × 10⁻⁹ m = 6.63 × 10⁻⁷ m.",
      "p = (6.63 × 10⁻³⁴) / (6.63 × 10⁻⁷) = 1.0 × 10⁻²⁷ kg·m/s."
    ],
    "hinglishMentorNote": "Photon momentum p = h / λ. Direct calculation: 6.63 × 10⁻³⁴ / 6.63 × 10⁻⁷ = 1.0 × 10⁻²⁷ kg·m/s!",
    "shortcutTrick": "p = h / λ = 1.0 × 10⁻²⁷ kg·m/s."
  },
  {
    "qNum": 28,
    "subject": "Physics",
    "section": "A",
    "chapterName": "Atoms",
    "yearTag": "NEET PYQ",
    "prompt": "According to Bohr's second postulate of the hydrogen atom model, an electron can revolve only in those non-radiating orbits for which its orbital angular momentum L is an integral multiple of:",
    "options": [
      "h / (2π)",
      "h / π",
      "2h / π",
      "h / (4π)"
    ],
    "correctAnswer": "A",
    "solutionSteps": [
      "Bohr's quantization condition states that angular momentum of revolving electron is quantized:",
      "L = m · v · r = n · (h / 2π), where n = 1, 2, 3... is the principal quantum number.",
      "This implies that angular momentum can only change in discrete steps of ℏ = h / (2π)."
    ],
    "hinglishMentorNote": "Bohr's Postulate: mvr = nh / (2π). Angular momentum h/(2π) ka integer multiple hota hai!",
    "shortcutTrick": "Angular momentum quantization: L = n · h / (2π)."
  },
  {
    "qNum": 29,
    "subject": "Physics",
    "section": "A",
    "chapterName": "Nuclei",
    "yearTag": "NEET PYQ",
    "prompt": "On the binding energy per nucleon curve against mass number A, the binding energy per nucleon is maximum (~8.75 MeV/nucleon) for the nucleus of:",
    "options": [
      "Iron (⁵⁶Fe)",
      "Helium (⁴He)",
      "Uranium (²³⁸U)",
      "Carbon (¹²C)"
    ],
    "correctAnswer": "A",
    "solutionSteps": [
      "The binding energy per nucleon curve rises rapidly for light nuclei, reaches a broad plateau around A = 50 to 80, and then gently decreases for heavy nuclei.",
      "The maximum value of binding energy per nucleon is about 8.75 MeV/nucleon for Iron-56 (⁵⁶₂₆Fe).",
      "Hence, Iron-56 is the most tightly bound and energetically stable nucleus in nature."
    ],
    "hinglishMentorNote": "Nature ka sabse stable aur tightly bound nucleus Fe-56 (Iron) hota hai jiska binding energy per nucleon peak (~8.75 MeV) pe hota hai!",
    "shortcutTrick": "Peak BE per nucleon = ⁵⁶Fe (~8.75 MeV/nucleon)."
  },
  {
    "qNum": 30,
    "subject": "Physics",
    "section": "A",
    "chapterName": "Semiconductor Electronics",
    "yearTag": "NEET PYQ",
    "prompt": "A Zener diode is specially fabricated with heavy doping at the p-n junction so that it can operate continuously without destruction in the:",
    "options": [
      "Reverse breakdown region as a voltage regulator",
      "Forward bias region as an amplifier",
      "Unbiased condition as a power generator",
      "Photoconductive mode only"
    ],
    "correctAnswer": "A",
    "solutionSteps": [
      "A Zener diode is a heavily doped silicon p-n junction diode.",
      "Because of heavy doping, its depletion layer is extremely thin (~10⁻⁶ m) and internal electric field is very high.",
      "It is designed to operate in the reverse breakdown region.",
      "In reverse breakdown, the voltage across the Zener diode remains constant over a wide range of reverse currents, enabling its use as a DC voltage regulator."
    ],
    "hinglishMentorNote": "Zener diode heavily doped hota hai aur Reverse Breakdown region mein operate karke voltage regulator ka kaam karta hai!",
    "shortcutTrick": "Zener diode = Reverse breakdown => Voltage regulator."
  },
  {
    "qNum": 31,
    "subject": "Physics",
    "section": "A",
    "chapterName": "Motion in a Straight Line",
    "yearTag": "NEET PYQ",
    "prompt": "A car accelerates from rest at a constant rate α for some time, after which it decelerates at a constant rate β to come to rest. If the total time elapsed is t, the maximum velocity attained by the car is:",
    "options": [
      "(α · β · t) / (α + β)",
      "(α + β) · t / (α · β)",
      "(α² · β · t) / (α + β)",
      "(α · β · t²) / (α + β)"
    ],
    "correctAnswer": "A",
    "solutionSteps": [
      "Let time of acceleration be t₁ and time of deceleration be t₂: t₁ + t₂ = t.",
      "v_max = α · t₁ => t₁ = v_max / α.",
      "0 = v_max - β · t₂ => t₂ = v_max / β.",
      "t = t₁ + t₂ = v_max(1/α + 1/β) = v_max[(α + β) / (αβ)].",
      "v_max = (α · β · t) / (α + β)."
    ],
    "hinglishMentorNote": "Classic kinematics problem: v_max = [αβ / (α + β)] · t. Total distance covered = 1/2 v_max · t = 1/2 [αβ / (α + β)] · t²!",
    "shortcutTrick": "v_max = (α · β · t) / (α + β)."
  },
  {
    "qNum": 32,
    "subject": "Physics",
    "section": "A",
    "chapterName": "Laws of Motion",
    "yearTag": "NEET PYQ",
    "prompt": "A particle of mass m is moving in a horizontal circle of radius r under the action of a centripetal force F = -k / r², where k is a positive constant. The total mechanical energy of the particle is:",
    "options": [
      "-k / (2r)",
      "-k / r",
      "+k / (2r)",
      "-2k / r"
    ],
    "correctAnswer": "A",
    "solutionSteps": [
      "Centripetal force: m v² / r = k / r² => Kinetic energy K = (1/2) m v² = k / (2r).",
      "Potential energy: F = -dU/dr => dU = -F dr = (k/r²) dr => U = -k / r (taking U(∞) = 0).",
      "Total energy E = K + U = k / (2r) - k / r = -k / (2r)."
    ],
    "hinglishMentorNote": "Gravitational/Planetary motion jaisa relation hai: K = k/(2r), U = -k/r. Total Energy E = K + U = -k/(2r)!",
    "shortcutTrick": "Total Energy = -K = -k / (2r)."
  },
  {
    "qNum": 33,
    "subject": "Physics",
    "section": "A",
    "chapterName": "Thermal Properties of Matter",
    "yearTag": "NEET PYQ",
    "prompt": "A body cools from 80°C to 70°C in 5 minutes in a surrounding of constant temperature 30°C. According to Newton's law of cooling, the time taken by the body to cool from 70°C to 60°C in the same surrounding will be:",
    "options": [
      "More than 5 minutes (approx. 6.5 minutes)",
      "Exactly 5 minutes",
      "Less than 5 minutes",
      "Exactly 2.5 minutes"
    ],
    "correctAnswer": "A",
    "solutionSteps": [
      "According to Newton's law of cooling: Rate of cooling is proportional to temperature excess over surroundings.",
      "Average excess in first stage = (80 + 70)/2 - 30 = 75 - 30 = 45°C.",
      "Average excess in second stage = (70 + 60)/2 - 30 = 65 - 30 = 35°C.",
      "Since temperature excess is smaller in the second stage (35°C < 45°C), the rate of heat loss is slower, so it takes MORE time (> 5 minutes) to cool through the same 10°C temperature drop."
    ],
    "hinglishMentorNote": "Newton's law of cooling: Jaise jaise body thandi hoti hai, surrounding se temperature difference kam hota hai aur cooling slow ho jaati hai! Isliye 70°C se 60°C aane mein 5 minute se ZYADA time lagega.",
    "shortcutTrick": "Lower temperature excess => Slower cooling => Time > 5 min."
  },
  {
    "qNum": 34,
    "subject": "Physics",
    "section": "A",
    "chapterName": "Electric Charges and Fields",
    "yearTag": "NEET PYQ",
    "prompt": "Two point charges +4q and +q are fixed at a distance L apart. A third charge Q is placed on the line joining them such that the entire system is in equilibrium. The position and magnitude of charge Q are:",
    "options": [
      "At distance 2L/3 from +4q, and Q = -4q/9",
      "At distance L/3 from +4q, and Q = -4q/9",
      "At distance L/2 from +4q, and Q = -q",
      "At distance 2L/3 from +4q, and Q = +4q/9"
    ],
    "correctAnswer": "A",
    "solutionSteps": [
      "For equilibrium of Q: k(4q)Q / x² = k(q)Q / (L - x)² => 4 / x² = 1 / (L - x)².",
      "Taking square root: 2 / x = 1 / (L - x) => 2L - 2x = x => 3x = 2L => x = 2L / 3 from +4q.",
      "For equilibrium of +q: k(4q)(q) / L² + k(Q)(q) / (L/3)² = 0 => 4q / L² + 9Q / L² = 0 => Q = -4q/9."
    ],
    "hinglishMentorNote": "Short trick for neutral point between q₁ and q₂: x = L / [√(q₂/q₁) + 1]. Yahan x = L / [√(1/4) + 1] = L / (1/2 + 1) = 2L/3 from 4q. Q ka sign opposite (-) hona chahiye!",
    "shortcutTrick": "x = 2L/3 from 4q; Q = -q₁q₂ / (√q₁ + √q₂)² = -4q/9."
  },
  {
    "qNum": 35,
    "subject": "Physics",
    "section": "A",
    "chapterName": "Electromagnetic Induction",
    "yearTag": "NEET PYQ",
    "prompt": "The self-inductance L of a long solenoid of length l, cross-sectional area A, and total number of turns N is given by:",
    "options": [
      "μ₀ · N² · A / l",
      "μ₀ · N · A / l",
      "μ₀ · N² · A · l",
      "μ₀ · N · A · l²"
    ],
    "correctAnswer": "A",
    "solutionSteps": [
      "Magnetic field inside a long solenoid carrying current I: B = μ₀ · n · I = μ₀ · (N / l) · I.",
      "Total magnetic flux linked with all N turns: Φ = N · B · A = N · [μ₀ (N / l) I] · A = (μ₀ · N² · A / l) · I.",
      "Since Φ = L · I, self-inductance L = μ₀ · N² · A / l."
    ],
    "hinglishMentorNote": "Self-inductance of solenoid: L = μ₀ N² A / l. Turns N ke square ke proportional hota hai! Agar turns double hon toh L 4 guna ho jata hai.",
    "shortcutTrick": "L = μ₀ N² A / l."
  },
  {
    "qNum": 36,
    "subject": "Physics",
    "section": "B",
    "chapterName": "Units and Measurements",
    "yearTag": "NEET PYQ",
    "prompt": "The dimension of Planck's constant h is identical to the physical dimension of:",
    "options": [
      "Angular momentum",
      "Linear momentum",
      "Work",
      "Energy"
    ],
    "correctAnswer": "A",
    "solutionSteps": [
      "Energy of photon E = h · ν => [h] = [E] / [ν] = [M L² T⁻²] / [T⁻¹] = [M L² T⁻¹].",
      "Angular momentum L = m · v · r => [L] = [M] · [L T⁻¹] · [L] = [M L² T⁻¹].",
      "Hence, Planck's constant and angular momentum share identical dimensions."
    ],
    "hinglishMentorNote": "NEET Super Match: Planck's constant (h) aur Angular momentum (L) dono ki dimension [M L² T⁻¹] hoti hai!",
    "shortcutTrick": "[h] = [Angular momentum] = [M L² T⁻¹]."
  },
  {
    "qNum": 37,
    "subject": "Physics",
    "section": "B",
    "chapterName": "Motion in a Plane",
    "yearTag": "NEET PYQ",
    "prompt": "Two vectors A⃗ and B⃗ are such that |A⃗ + B⃗| = |A⃗ - B⃗|. The angle between vectors A⃗ and B⃗ is:",
    "options": [
      "90° (π/2 radians)",
      "0°",
      "180°",
      "60°"
    ],
    "correctAnswer": "A",
    "solutionSteps": [
      "|A⃗ + B⃗|² = A² + B² + 2 A B cos θ.",
      "|A⃗ - B⃗|² = A² + B² - 2 A B cos θ.",
      "Given |A⃗ + B⃗| = |A⃗ - B⃗| => A² + B² + 2AB cos θ = A² + B² - 2AB cos θ.",
      "4 AB cos θ = 0 => cos θ = 0 => θ = 90°."
    ],
    "hinglishMentorNote": "|A + B| = |A - B| ka matlab dono vectors mutually perpendicular hain (θ = 90°)! Rhombus ke diagonals perpendicular hote hain.",
    "shortcutTrick": "|A + B| = |A - B| => cos θ = 0 => θ = 90°."
  },
  {
    "qNum": 38,
    "subject": "Physics",
    "section": "B",
    "chapterName": "Work, Energy and Power",
    "yearTag": "NEET PYQ",
    "prompt": "A force F = (5 + 3x) N acts on a particle in the x-direction. The work done by this force in moving the particle from x = 0 to x = 4 m is:",
    "options": [
      "44 J",
      "32 J",
      "24 J",
      "56 J"
    ],
    "correctAnswer": "A",
    "solutionSteps": [
      "For a variable force, work done W = ∫ F dx from x₁ to x₂.",
      "W = ∫₀⁴ (5 + 3x) dx = [5x + (3/2) x²]₀⁴.",
      "W = 5(4) + (3/2)(4)² = 20 + 1.5(16) = 20 + 24 = 44 J."
    ],
    "hinglishMentorNote": "Variable force mein integration lagao: W = ∫(5 + 3x)dx = 5x + 1.5 x². Limits 0 to 4 daalo: 20 + 24 = 44 J!",
    "shortcutTrick": "W = [5(4) + 1.5(16)] = 20 + 24 = 44 J."
  },
  {
    "qNum": 39,
    "subject": "Physics",
    "section": "B",
    "chapterName": "System of Particles and Rotational Motion",
    "yearTag": "NEET PYQ",
    "prompt": "A torque of magnitude 30 N·m acts on a body of moment of inertia 2 kg·m² initially at rest. The angular velocity acquired by the body after 4 seconds is:",
    "options": [
      "60 rad/s",
      "30 rad/s",
      "120 rad/s",
      "15 rad/s"
    ],
    "correctAnswer": "A",
    "solutionSteps": [
      "Torque τ = I · α => Angular acceleration α = τ / I = 30 N·m / 2 kg·m² = 15 rad/s².",
      "Using rotational equation of motion from rest (ω₀ = 0):",
      "ω = ω₀ + α · t = 0 + (15 rad/s²) × 4 s = 60 rad/s."
    ],
    "hinglishMentorNote": "Rotational Newton's Law: τ = I α => α = 30/2 = 15 rad/s². Speed ω = α t = 15 × 4 = 60 rad/s!",
    "shortcutTrick": "ω = (τ / I) · t = (30 / 2) × 4 = 60 rad/s."
  },
  {
    "qNum": 40,
    "subject": "Physics",
    "section": "B",
    "chapterName": "Gravitation",
    "yearTag": "NEET PYQ",
    "prompt": "If the distance between Earth and the Sun were halved to R/2, the duration of one year on Earth would become approximately:",
    "options": [
      "129 days (365 / 2√2 days)",
      "182 days",
      "730 days",
      "91 days"
    ],
    "correctAnswer": "A",
    "solutionSteps": [
      "From Kepler's third law: T² ∝ R³ => T' / T = (R' / R)^(3/2).",
      "Given R' = R / 2.",
      "T' = T × (1/2)^(3/2) = T / (2√2) = 365 / 2.828 ≈ 129 days."
    ],
    "hinglishMentorNote": "Kepler's Law: T ∝ R^(3/2). Distance aadha (1/2) hua toh time period (1/2)^(1.5) = 1/(2√2) = 365 / 2.83 ≈ 129 days ho jayega!",
    "shortcutTrick": "T' = 365 / (2√2) ≈ 129 days."
  },
  {
    "qNum": 41,
    "subject": "Physics",
    "section": "B",
    "chapterName": "Mechanical Properties of Fluids",
    "yearTag": "NEET PYQ",
    "prompt": "The terminal velocity v_t acquired by a spherical rain droplet of radius r falling through air of viscosity η is proportional to:",
    "options": [
      "r²",
      "r",
      "1 / r",
      "r³"
    ],
    "correctAnswer": "A",
    "solutionSteps": [
      "By Stokes' law, terminal velocity occurs when viscous force equals effective weight:",
      "6πη r v_t = (4/3)π r³ (ρ - σ)g.",
      "v_t = [2/9 · (ρ - σ)g / η] · r².",
      "Thus, terminal velocity is directly proportional to the square of the radius (v_t ∝ r²)."
    ],
    "hinglishMentorNote": "Stokes' law terminal velocity formula: v_t ∝ r²! Droplet ka radius double hone par terminal speed 4 guna ho jaati hai.",
    "shortcutTrick": "Terminal velocity v_t ∝ r²."
  },
  {
    "qNum": 42,
    "subject": "Physics",
    "section": "B",
    "chapterName": "Thermodynamics",
    "yearTag": "NEET PYQ",
    "prompt": "During an isothermal expansion of an ideal gas at constant absolute temperature T, the work done in expanding the gas from initial volume V₁ to final volume V₂ is:",
    "options": [
      "2.303 n R T log₁₀(V₂ / V₁)",
      "n R T · (V₂ - V₁)",
      "(P₂V₂ - P₁V₁) / (1 - γ)",
      "Zero"
    ],
    "correctAnswer": "A",
    "solutionSteps": [
      "In an isothermal process, temperature T is constant: P = n R T / V.",
      "Work done W = ∫ P dV = n R T ∫ (1/V) dV = n R T ln(V₂ / V₁).",
      "Converting natural log to base 10: W = 2.303 n R T log₁₀(V₂ / V₁)."
    ],
    "hinglishMentorNote": "Isothermal work: W = 2.303 nRT log₁₀(V₂/V₁) = 2.303 nRT log₁₀(P₁/P₂)! Isothermal mein ΔU = 0 hota hai toh Q = W.",
    "shortcutTrick": "Isothermal work = 2.303 n R T log₁₀(V₂ / V₁)."
  },
  {
    "qNum": 43,
    "subject": "Physics",
    "section": "B",
    "chapterName": "Oscillations",
    "yearTag": "NEET PYQ",
    "prompt": "The displacement equation of a simple harmonic oscillator is y = 0.05 sin(20π t + π/4) in SI units. The frequency of oscillation is:",
    "options": [
      "10 Hz",
      "20 Hz",
      "5 Hz",
      "15 Hz"
    ],
    "correctAnswer": "A",
    "solutionSteps": [
      "Standard SHM displacement equation: y = A sin(ωt + φ).",
      "Comparing terms: angular frequency ω = 20π rad/s.",
      "Frequency f = ω / (2π) = 20π / (2π) = 10 Hz."
    ],
    "hinglishMentorNote": "ω = 20π rad/s. Frequency f = ω / 2π = 20π / 2π = 10 Hz! Direct comparison se 5 second mein answer.",
    "shortcutTrick": "f = ω / (2π) = 20π / 2π = 10 Hz."
  },
  {
    "qNum": 44,
    "subject": "Physics",
    "section": "B",
    "chapterName": "Electrostatics",
    "yearTag": "NEET PYQ",
    "prompt": "The electrostatic energy stored in a capacitor of capacitance C charged to potential difference V is given by:",
    "options": [
      "(1/2) C V²",
      "C V²",
      "(1/2) C² V",
      "2 C V²"
    ],
    "correctAnswer": "A",
    "solutionSteps": [
      "Work done in charging a capacitor from 0 to charge Q: W = ∫ (q/C) dq = Q² / (2C).",
      "Substituting Q = C·V gives:",
      "U = (1/2) Q V = (1/2) C V² = Q² / (2C)."
    ],
    "hinglishMentorNote": "Capacitor stored energy formulas: U = 1/2 CV² = 1/2 QV = Q²/(2C). Battery supplies QV energy, jisme se aadha (1/2 QV) heat mein loss ho jata hai!",
    "shortcutTrick": "Stored energy = (1/2) C V²."
  },
  {
    "qNum": 45,
    "subject": "Physics",
    "section": "B",
    "chapterName": "Current Electricity",
    "yearTag": "NEET PYQ",
    "prompt": "A carbon resistor has colored bands in the sequence: Yellow, Violet, Brown, and Gold. The resistance of this resistor according to the color code is:",
    "options": [
      "470 Ω ± 5%",
      "47 Ω ± 5%",
      "4.7 kΩ ± 10%",
      "570 Ω ± 5%"
    ],
    "correctAnswer": "A",
    "solutionSteps": [
      "Colour code mnemonic: 'BB ROY of Great Britain has Very Good Wife'.",
      "Yellow = 4 (first digit).",
      "Violet = 7 (second digit).",
      "Brown = 10¹ (multiplier).",
      "Gold = ±5% (tolerance).",
      "Resistance R = 47 × 10¹ Ω ± 5% = 470 Ω ± 5%."
    ],
    "hinglishMentorNote": "BB ROY: Black(0), Brown(1), Red(2), Orange(3), Yellow(4), Green(5), Blue(6), Violet(7). Yellow(4) Violet(7) × 10¹ (Brown) ± 5% (Gold) = 470 Ω ± 5%!",
    "shortcutTrick": "Yellow(4), Violet(7), Brown(×10¹), Gold(±5%) = 470 Ω ± 5%."
  },
  {
    "qNum": 46,
    "subject": "Physics",
    "section": "B",
    "chapterName": "Alternating Current",
    "yearTag": "NEET PYQ",
    "prompt": "The Quality factor (Q-factor) of a series resonant LCR circuit containing resistance R, inductance L, and capacitance C is given by:",
    "options": [
      "(1/R) · √(L/C)",
      "(1/R) · √(C/L)",
      "R · √(L/C)",
      "R · √(C/L)"
    ],
    "correctAnswer": "A",
    "solutionSteps": [
      "Q-factor measures the sharpness of resonance in series LCR circuit: Q = ω₀ L / R.",
      "Since resonant frequency ω₀ = 1 / √(LC):",
      "Q = [1 / √(LC)] · (L / R) = (1/R) · √(L/C).",
      "Higher Q-factor implies sharper resonance and greater selectivity."
    ],
    "hinglishMentorNote": "Q-factor ka direct formula: Q = (1/R) √(L/C). Resistance jitna kam hoga, resonance utna sharp aur Q-factor utna high hoga!",
    "shortcutTrick": "Q = (1/R) · √(L/C)."
  },
  {
    "qNum": 47,
    "subject": "Physics",
    "section": "B",
    "chapterName": "Ray Optics and Optical Instruments",
    "yearTag": "NEET PYQ",
    "prompt": "A thin glass prism having a small refracting angle A = 4° has a refractive index of 1.5. The angle of deviation δ produced by the prism for a normally incident ray is:",
    "options": [
      "2.0°",
      "1.5°",
      "3.0°",
      "6.0°"
    ],
    "correctAnswer": "A",
    "solutionSteps": [
      "For a thin prism with small refracting angle A (A < 10°):",
      "Angle of deviation δ = (μ - 1) · A.",
      "Given: μ = 1.5, A = 4°.",
      "δ = (1.5 - 1) × 4° = 0.5 × 4° = 2.0°."
    ],
    "hinglishMentorNote": "Thin prism deviation formula: δ = (μ - 1) A. (1.5 - 1) × 4° = 0.5 × 4° = 2.0°!",
    "shortcutTrick": "δ = (1.5 - 1) × 4° = 2°."
  },
  {
    "qNum": 48,
    "subject": "Physics",
    "section": "B",
    "chapterName": "Dual Nature of Radiation and Matter",
    "yearTag": "NEET PYQ",
    "prompt": "In a photoelectric experiment, if the intensity of incident monochromatic light is doubled while keeping its frequency constant, what happens to the saturation photoelectric current and the stopping potential?",
    "options": [
      "Saturation current doubles, but stopping potential remains unchanged",
      "Both saturation current and stopping potential double",
      "Stopping potential doubles, but saturation current remains unchanged",
      "Neither saturation current nor stopping potential changes"
    ],
    "correctAnswer": "A",
    "solutionSteps": [
      "Photoelectric current is directly proportional to the number of incident photons per second (intensity of light).",
      "Doubling intensity doubles the number of emitted photoelectrons, doubling saturation current.",
      "Stopping potential depends exclusively on the maximum kinetic energy of photoelectrons (eV₀ = hν - Φ), which depends only on frequency of light, not on intensity.",
      "Hence, stopping potential remains unchanged."
    ],
    "hinglishMentorNote": "Intensity badhane se sirf photonelectrons ki sankhya (Current) badhti hai! Electrons ki energy aur Stopping Potential frequency pe depend karte hain, intensity pe nahi.",
    "shortcutTrick": "Intensity doubled => Current doubles; Stopping potential unchanged."
  },
  {
    "qNum": 49,
    "subject": "Physics",
    "section": "B",
    "chapterName": "Atoms",
    "yearTag": "NEET PYQ",
    "prompt": "The ratio of the kinetic energy to the total energy of an electron revolving in the nth Bohr orbit of a hydrogen atom is:",
    "options": [
      "-1",
      "+1",
      "+2",
      "-1/2"
    ],
    "correctAnswer": "A",
    "solutionSteps": [
      "In Bohr model for hydrogen atom:",
      "Kinetic energy K = +e² / (8πε₀ r).",
      "Potential energy U = -e² / (4πε₀ r) = -2K.",
      "Total energy E = K + U = K - 2K = -K.",
      "Ratio K / E = K / (-K) = -1."
    ],
    "hinglishMentorNote": "Super Relation in Bohr Atom: K = -E, U = 2E = -2K. Isliye K / E = -1 hota hai!",
    "shortcutTrick": "K = -E => K / E = -1."
  },
  {
    "qNum": 50,
    "subject": "Physics",
    "section": "B",
    "chapterName": "Semiconductor Electronics",
    "yearTag": "NEET PYQ",
    "prompt": "In digital electronics, the logic gate that gives a LOW output (0) ONLY when both of its inputs are HIGH (1), and HIGH output (1) otherwise, is the:",
    "options": [
      "NAND gate",
      "NOR gate",
      "AND gate",
      "XOR gate"
    ],
    "correctAnswer": "A",
    "solutionSteps": [
      "The Boolean expression for a NAND gate is: Y = (A · B)'.",
      "Truth table for NAND gate:",
      "A = 0, B = 0 => Y = 1.",
      "A = 0, B = 1 => Y = 1.",
      "A = 1, B = 0 => Y = 1.",
      "A = 1, B = 1 => Y = 0.",
      "Thus, output is 0 only when both inputs are 1. It is a universal logic gate."
    ],
    "hinglishMentorNote": "NAND gate (NOT + AND): Y = A · B ka bar. Jab dono inputs 1 hote hain tabhi output 0 hota hai, baaki sabhi cases mein output 1 hota hai!",
    "shortcutTrick": "Output 0 only when both inputs 1 = NAND gate."
  }
];

module.exports = { PHYSICS_QUESTIONS };
