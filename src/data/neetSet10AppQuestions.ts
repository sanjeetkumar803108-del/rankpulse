import { Question } from '../types';

export const NEET_SET_10_APP_QUESTIONS: Question[] = 
[
  {
    "id": "rp-neet10-q001",
    "track": "NEET",
    "subject": "Physics",
    "chapterId": "neet-set10-1",
    "chapterName": "Units and Measurements",
    "ncertRef": "NCERT 2026-27 (Units and Measurements)",
    "yearTag": "NEET PYQ",
    "format": "MCQ",
    "difficulty": "Easy",
    "prompt": "The dimensional formula of magnetic flux (Φ_B) in terms of fundamental dimensions [M, L, T, A] is:",
    "options": [
      "[M L² T⁻² A⁻¹]",
      "[M L² T⁻¹ A⁻¹]",
      "[M L T⁻² A⁻¹]",
      "[M L² T⁻² A⁻²]"
    ],
    "correctIndex": 0,
    "solutionSteps": [
      "Magnetic flux Φ_B = B · A.",
      "From magnetic force on a charge: F = q · v · B => B = F / (q · v).",
      "Dimensions of B = [M L T⁻²] / ([A T] · [L T⁻¹]) = [M T⁻² A⁻¹].",
      "Dimensions of flux [Φ_B] = [B] · [A_area] = [M T⁻² A⁻¹] · [L²] = [M L² T⁻² A⁻¹]."
    ],
    "hinglishMentorNote": "Faraday's law e = -dΦ/dt se bhi nikal sakte ho: [Φ] = [Emf] × [T] = [Work/Charge] × [T] = [M L² T⁻²] / [A] = [M L² T⁻² A⁻¹]! Isliye Option (A) bilkul sahi answer hai.",
    "shortcutTrick": "[Φ] = [Work] / [Current] = [M L² T⁻² A⁻¹]."
  },
  {
    "id": "rp-neet10-q002",
    "track": "NEET",
    "subject": "Physics",
    "chapterId": "neet-set10-2",
    "chapterName": "Motion in a Straight Line",
    "ncertRef": "NCERT 2026-27 (Motion in a Straight Line)",
    "yearTag": "NEET PYQ",
    "format": "MCQ",
    "difficulty": "Moderate",
    "prompt": "The area under the velocity-time (v-t) graph of a moving particle between time t₁ and t₂ represents the:",
    "options": [
      "Displacement of the particle",
      "Distance travelled always",
      "Acceleration of the particle",
      "Instantaneous speed"
    ],
    "correctIndex": 0,
    "solutionSteps": [
      "By definition, v = dx/dt => dx = v · dt.",
      "Integrating from t₁ to t₂ gives: ∫ v dt = x₂ - x₁ = Displacement.",
      "Geometrically, the definite integral ∫ v dt is the area enclosed under the velocity-time graph.",
      "The slope of the v-t graph represents acceleration."
    ],
    "hinglishMentorNote": "v-t graph ka Area = Displacement deta hai! Aur v-t graph ka Slope = Acceleration deta hai. Isliye Option (A) bilkul sahi answer hai.",
    "shortcutTrick": "Area under v-t graph = Displacement."
  },
  {
    "id": "rp-neet10-q003",
    "track": "NEET",
    "subject": "Physics",
    "chapterId": "neet-set10-3",
    "chapterName": "Motion in a Plane",
    "ncertRef": "NCERT 2026-27 (Motion in a Plane)",
    "yearTag": "NEET PYQ",
    "format": "MCQ",
    "difficulty": "Tough",
    "prompt": "For two projectiles launched from the ground with the same initial speed u at complementary angles of projection θ and (90° - θ), the horizontal ranges R₁ and R₂ satisfy:",
    "options": [
      "R₁ = R₂ (equal ranges)",
      "R₁ = 2R₂",
      "R₁ = R₂ / 2",
      "R₁ = R₂ · tan θ"
    ],
    "correctIndex": 0,
    "solutionSteps": [
      "Horizontal range R = (u² · sin 2θ) / g.",
      "For projection angle θ: R₁ = (u² · sin 2θ) / g.",
      "For projection angle (90° - θ): R₂ = [u² · sin 2(90° - θ)] / g = [u² · sin(180° - 2θ)] / g = (u² · sin 2θ) / g.",
      "Since sin(180° - 2θ) = sin 2θ, R₁ = R₂."
    ],
    "hinglishMentorNote": "Complementary angles (jaise 30° aur 60°, ya θ aur 90°-θ) par horizontal range bilkul EQUAL hoti hai: R₁ = R₂! Isliye Option (A) bilkul sahi answer hai.",
    "shortcutTrick": "Complementary angles (θ & 90°-θ) => Same horizontal range (R₁ = R₂)."
  },
  {
    "id": "rp-neet10-q004",
    "track": "NEET",
    "subject": "Physics",
    "chapterId": "neet-set10-4",
    "chapterName": "Laws of Motion",
    "ncertRef": "NCERT 2026-27 (Laws of Motion)",
    "yearTag": "NEET PYQ",
    "format": "MCQ",
    "difficulty": "Easy",
    "prompt": "A curved road of radius r is banked at an angle θ such that a vehicle can negotiate the curve without any assistance from friction. The optimum speed v_opt of the vehicle is:",
    "options": [
      "√(r · g · tan θ)",
      "√(r · g / tan θ)",
      "r · g · tan θ",
      "√(r · g · sin θ)"
    ],
    "correctIndex": 0,
    "solutionSteps": [
      "On a frictionless banked road, the horizontal component of normal reaction provides the centripetal force: N · sin θ = m v² / r.",
      "The vertical component balances gravity: N · cos θ = m g.",
      "Dividing the two equations: tan θ = v² / (r · g).",
      "v_opt = √(r · g · tan θ)."
    ],
    "hinglishMentorNote": "Banked road without friction: tan θ = v²/(rg) => v = √(rg tan θ)! Is speed pe tyre mein koi wear-tear nahi hota. Isliye Option (A) bilkul sahi answer hai.",
    "shortcutTrick": "v_opt = √(rg tan θ)."
  },
  {
    "id": "rp-neet10-q005",
    "track": "NEET",
    "subject": "Physics",
    "chapterId": "neet-set10-5",
    "chapterName": "Work, Energy and Power",
    "ncertRef": "NCERT 2026-27 (Work, Energy and Power)",
    "yearTag": "NEET PYQ",
    "format": "MCQ",
    "difficulty": "Moderate",
    "prompt": "A constant force F = (2î + 3ĵ + 4k̂) N acts on a particle and displaces it from position r₁ = (1î + 2ĵ + 1k̂) m to r₂ = (3î + 4ĵ + 3k̂) m. The work done by the force is:",
    "options": [
      "18 J",
      "12 J",
      "24 J",
      "9 J"
    ],
    "correctIndex": 0,
    "solutionSteps": [
      "Displacement vector: Δr = r₂ - r₁ = (3 - 1)î + (4 - 2)ĵ + (3 - 1)k̂ = (2î + 2ĵ + 2k̂) m.",
      "Work done W = F · Δr = (2î + 3ĵ + 4k̂) · (2î + 2ĵ + 2k̂).",
      "W = (2 × 2) + (3 × 2) + (4 × 2) = 4 + 6 + 8 = 18 J."
    ],
    "hinglishMentorNote": "Work = F · Δr. Pehle displacement nikalo: (2, 2, 2). Fir dot product: 2(2) + 3(2) + 4(2) = 4 + 6 + 8 = 18 J! Isliye Option (A) bilkul sahi answer hai.",
    "shortcutTrick": "W = 4 + 6 + 8 = 18 J."
  },
  {
    "id": "rp-neet10-q006",
    "track": "NEET",
    "subject": "Physics",
    "chapterId": "neet-set10-6",
    "chapterName": "System of Particles and Rotational Motion",
    "ncertRef": "NCERT 2026-27 (System of Particles and Rotational Motion)",
    "yearTag": "NEET PYQ",
    "format": "MCQ",
    "difficulty": "Tough",
    "prompt": "The distance of the centre of mass of a thin uniform semicircular wire ring of radius R from its geometric centre along the axis of symmetry is:",
    "options": [
      "2R / π",
      "4R / (3π)",
      "R / π",
      "3R / (2π)"
    ],
    "correctIndex": 0,
    "solutionSteps": [
      "By symmetry, the centre of mass lies along the vertical bisector line.",
      "Y_cm = (1/M) ∫ y dm = (1 / πR) ∫₀^π (R sin θ)(λ R dθ) = (R / π) [-cos θ]₀^π.",
      "Y_cm = (R / π) · (1 - (-1)) = 2R / π.",
      "Note: for a semicircular disc, Y_cm = 4R / (3π)."
    ],
    "hinglishMentorNote": "Standard CM values yaad rakho: Semicircular Ring = 2R / π! Semicircular Disc = 4R / (3π)! Hemispherical shell = R / 2! Solid hemisphere = 3R / 8! Isliye Option (A) bilkul sahi answer hai.",
    "shortcutTrick": "Semicircular ring CM = 2R / π."
  },
  {
    "id": "rp-neet10-q007",
    "track": "NEET",
    "subject": "Physics",
    "chapterId": "neet-set10-7",
    "chapterName": "Gravitation",
    "ncertRef": "NCERT 2026-27 (Gravitation)",
    "yearTag": "NEET PYQ",
    "format": "MCQ",
    "difficulty": "Easy",
    "prompt": "The orbital speed v_o of an artificial satellite revolving in a circular orbit very close to the surface of a spherical planet of mass M and radius R is given by:",
    "options": [
      "√(GM / R)",
      "√(2GM / R)",
      "GM / R",
      "√(GM / 2R)"
    ],
    "correctIndex": 0,
    "solutionSteps": [
      "Centripetal force is provided by the gravitational attraction: m · v_o² / R = G·M·m / R².",
      "v_o² = G·M / R => v_o = √(GM / R).",
      "Notice that v_o = v_escape / √2. For Earth close orbit, v_o ≈ 7.92 km/s."
    ],
    "hinglishMentorNote": "Orbital speed close to surface = √(GM/R) = √(gR). Escape speed = √(2GM/R) = √2 × v_orbital! Isliye Option (A) bilkul sahi answer hai.",
    "shortcutTrick": "v_orbital = √(GM / R)."
  },
  {
    "id": "rp-neet10-q008",
    "track": "NEET",
    "subject": "Physics",
    "chapterId": "neet-set10-8",
    "chapterName": "Mechanical Properties of Solids",
    "ncertRef": "NCERT 2026-27 (Mechanical Properties of Solids)",
    "yearTag": "NEET PYQ",
    "format": "MCQ",
    "difficulty": "Moderate",
    "prompt": "The Bulk modulus B of a liquid under pressure change ΔP causing fractional volume change ΔV/V is mathematically defined as:",
    "options": [
      "-ΔP / (ΔV / V)",
      "-ΔV / (ΔP · V)",
      "ΔP · (ΔV / V)",
      "ΔP / ΔV"
    ],
    "correctIndex": 0,
    "solutionSteps": [
      "Bulk modulus B = Volumetric stress / Volumetric strain.",
      "Volumetric stress = ΔP (excess pressure).",
      "Volumetric strain = -ΔV / V (negative sign because volume decreases when pressure increases).",
      "B = -ΔP / (ΔV / V). Compressibility is the reciprocal of bulk modulus: K = 1 / B."
    ],
    "hinglishMentorNote": "Bulk modulus B = -ΔP / (ΔV/V). Negative sign show karta hai ki pressure badhne par volume kam hota hai! Compressibility = 1/B. Isliye Option (A) bilkul sahi answer hai.",
    "shortcutTrick": "B = -ΔP / (ΔV / V); Compressibility = 1/B."
  },
  {
    "id": "rp-neet10-q009",
    "track": "NEET",
    "subject": "Physics",
    "chapterId": "neet-set10-9",
    "chapterName": "Mechanical Properties of Fluids",
    "ncertRef": "NCERT 2026-27 (Mechanical Properties of Fluids)",
    "yearTag": "NEET PYQ",
    "format": "MCQ",
    "difficulty": "Tough",
    "prompt": "Bernoulli's theorem for the streamline flow of an ideal incompressible fluid along a streamline is a direct manifestation of the principle of conservation of:",
    "options": [
      "Energy",
      "Linear momentum",
      "Mass",
      "Angular momentum"
    ],
    "correctIndex": 0,
    "solutionSteps": [
      "Bernoulli's equation states: P + (1/2)·ρ·v² + ρ·g·h = constant along a streamline.",
      "Here, P is pressure energy per unit volume, (1/2)ρv² is kinetic energy per unit volume, and ρgh is potential energy per unit volume.",
      "It represents work-energy theorem applied to fluid elements, obeying the law of conservation of energy."
    ],
    "hinglishMentorNote": "Equation of continuity = Conservation of Mass! Bernoulli's theorem = Conservation of Energy! Isliye Option (A) bilkul sahi answer hai.",
    "shortcutTrick": "Bernoulli's equation = Conservation of Energy."
  },
  {
    "id": "rp-neet10-q010",
    "track": "NEET",
    "subject": "Physics",
    "chapterId": "neet-set10-10",
    "chapterName": "Thermal Properties of Matter",
    "ncertRef": "NCERT 2026-27 (Thermal Properties of Matter)",
    "yearTag": "NEET PYQ",
    "format": "MCQ",
    "difficulty": "Easy",
    "prompt": "The rate of heat conduction (dQ/dt) through a metal rod of length L and cross-sectional area A whose ends are maintained at temperatures T₁ and T₂ (with T₁ > T₂) in steady state is given by:",
    "options": [
      "K · A · (T₁ - T₂) / L",
      "K · L · (T₁ - T₂) / A",
      "K · A · L / (T₁ - T₂)",
      "K · (T₁ - T₂) / (A · L)"
    ],
    "correctIndex": 0,
    "solutionSteps": [
      "According to Fourier's law of thermal conduction in steady state:",
      "Heat current H = dQ/dt = K · A · (ΔT / Δx) = K · A · (T₁ - T₂) / L.",
      "Here, K is the coefficient of thermal conductivity of the material, A is area, and (T₁ - T₂)/L is temperature gradient."
    ],
    "hinglishMentorNote": "Heat flow rate: H = KA(T₁ - T₂)/L. Thermal resistance R_th = L / (KA) jaise Ohm's law mein I = V/R hota hai! Isliye Option (A) bilkul sahi answer hai.",
    "shortcutTrick": "dQ/dt = K·A·(T₁ - T₂) / L."
  },
  {
    "id": "rp-neet10-q011",
    "track": "NEET",
    "subject": "Physics",
    "chapterId": "neet-set10-11",
    "chapterName": "Thermodynamics",
    "ncertRef": "NCERT 2026-27 (Thermodynamics)",
    "yearTag": "NEET PYQ",
    "format": "MCQ",
    "difficulty": "Moderate",
    "prompt": "During an adiabatic expansion of an ideal gas, the work done by the gas is performed entirely at the expense of its:",
    "options": [
      "Internal energy, causing temperature to decrease",
      "External heat supply, keeping temperature constant",
      "Surrounding atmospheric pressure",
      "Latent heat of condensation"
    ],
    "correctIndex": 0,
    "solutionSteps": [
      "In an adiabatic process, heat exchange with surroundings is zero: ΔQ = 0.",
      "From the first law of thermodynamics: ΔQ = ΔU + ΔW => 0 = ΔU + ΔW => ΔW = -ΔU.",
      "When the gas expands (ΔW > 0), its internal energy decreases (ΔU < 0).",
      "Since internal energy of an ideal gas is proportional to temperature, the gas cools down."
    ],
    "hinglishMentorNote": "Adiabatic expansion mein bahar se koi heat nahi aati (Q=0), toh gas apni internal energy kharch karke work karti hai, jisse temperature gir jata hai (cooling)! Isliye Option (A) bilkul sahi answer hai.",
    "shortcutTrick": "Adiabatic expansion => W = -ΔU => Gas cools."
  },
  {
    "id": "rp-neet10-q012",
    "track": "NEET",
    "subject": "Physics",
    "chapterId": "neet-set10-12",
    "chapterName": "Kinetic Theory of Gases",
    "ncertRef": "NCERT 2026-27 (Kinetic Theory of Gases)",
    "yearTag": "NEET PYQ",
    "format": "MCQ",
    "difficulty": "Tough",
    "prompt": "The mean free path λ of gas molecules of an ideal gas having molecular diameter d and number density n (number of molecules per unit volume) is given by:",
    "options": [
      "1 / (√2 · n · π · d²)",
      "1 / (n · π · d²)",
      "√2 / (n · π · d²)",
      "1 / (√2 · n² · π · d)"
    ],
    "correctIndex": 0,
    "solutionSteps": [
      "The mean free path is the average distance travelled by a molecule between two successive collisions.",
      "Taking into account the relative velocities of all colliding molecules, the exact formula is: λ = 1 / (√2 · n · π · d²).",
      "Notice that λ is inversely proportional to number density n and inversely proportional to the square of molecular diameter d²."
    ],
    "hinglishMentorNote": "Mean free path formula NCERT direct question: λ = 1 / (√2 n π d²). Formula mein √2 denominator mein aata hai! Isliye Option (A) bilkul sahi answer hai.",
    "shortcutTrick": "λ = 1 / (√2 · n · π · d²)."
  },
  {
    "id": "rp-neet10-q013",
    "track": "NEET",
    "subject": "Physics",
    "chapterId": "neet-set10-13",
    "chapterName": "Oscillations",
    "ncertRef": "NCERT 2026-27 (Oscillations)",
    "yearTag": "NEET PYQ",
    "format": "MCQ",
    "difficulty": "Easy",
    "prompt": "Two identical massless springs each of spring constant k are connected first in series and then in parallel to support a mass m. The ratio of the frequency of vertical oscillations in series to that in parallel is:",
    "options": [
      "1 : 2",
      "1 : 4",
      "2 : 1",
      "1 : √2"
    ],
    "correctIndex": 0,
    "solutionSteps": [
      "In series combination: k_s = (k × k) / (k + k) = k / 2.",
      "In parallel combination: k_p = k + k = 2k.",
      "Frequency of oscillation: f = (1 / 2π) · √(k_eff / m) => f ∝ √k_eff.",
      "f_s / f_p = √(k_s / k_p) = √[(k/2) / (2k)] = √(1/4) = 1/2 = 1 : 2."
    ],
    "hinglishMentorNote": "Series mein spring constant k/2 ho jata hai, parallel mein 2k ho jata hai. Frequency f ∝ √k, toh √[(k/2)/(2k)] = √(1/4) = 1/2! Isliye Option (A) bilkul sahi answer hai.",
    "shortcutTrick": "f_series / f_parallel = √( (1/2) / 2 ) = √(1/4) = 1/2."
  },
  {
    "id": "rp-neet10-q014",
    "track": "NEET",
    "subject": "Physics",
    "chapterId": "neet-set10-14",
    "chapterName": "Waves",
    "ncertRef": "NCERT 2026-27 (Waves)",
    "yearTag": "NEET PYQ",
    "format": "MCQ",
    "difficulty": "Moderate",
    "prompt": "A uniform string of length 20 m and total mass 2.5 kg is stretched under a tension of 200 N. The speed of a transverse wave pulse travelling along the string is:",
    "options": [
      "40 m/s",
      "20 m/s",
      "80 m/s",
      "10 m/s"
    ],
    "correctIndex": 0,
    "solutionSteps": [
      "Linear mass density (mass per unit length): μ = M / L = 2.5 kg / 20 m = 0.125 kg/m.",
      "Speed of transverse wave in stretched string: v = √(T / μ).",
      "v = √(200 / 0.125) = √(1600) = 40 m/s."
    ],
    "hinglishMentorNote": "Transverse wave speed: v = √(T/μ). μ = 2.5/20 = 1/8 kg/m. v = √(200 / (1/8)) = √1600 = 40 m/s! Isliye Option (A) bilkul sahi answer hai.",
    "shortcutTrick": "v = √(200 × 8) = √1600 = 40 m/s."
  },
  {
    "id": "rp-neet10-q015",
    "track": "NEET",
    "subject": "Physics",
    "chapterId": "neet-set10-15",
    "chapterName": "Electric Charges and Fields",
    "ncertRef": "NCERT 2026-27 (Electric Charges and Fields)",
    "yearTag": "NEET PYQ",
    "format": "MCQ",
    "difficulty": "Tough",
    "prompt": "The magnitude of the electric field intensity at a distance r along the axial line of a short electric dipole of dipole moment p is:",
    "options": [
      "2k · p / r³",
      "k · p / r³",
      "k · p / r²",
      "2k · p / r²"
    ],
    "correctIndex": 0,
    "solutionSteps": [
      "For a short electric dipole of dipole moment p (where r >> a):",
      "Axial electric field: E_axial = [1 / (4πε₀)] · (2p / r³) = 2kp / r³.",
      "Equatorial electric field: E_equatorial = kp / r³.",
      "Notice that E_axial = 2 · E_equatorial at the same distance r."
    ],
    "hinglishMentorNote": "Short dipole ke axial point par field equatorial point se 2 guna hoti hai: E_axial = 2kp/r³, E_eq = kp/r³! Isliye Option (A) bilkul sahi answer hai.",
    "shortcutTrick": "E_axial = 2kp / r³ = 2 × E_equatorial."
  },
  {
    "id": "rp-neet10-q016",
    "track": "NEET",
    "subject": "Physics",
    "chapterId": "neet-set10-16",
    "chapterName": "Electrostatic Potential and Capacitance",
    "ncertRef": "NCERT 2026-27 (Electrostatic Potential and Capacitance)",
    "yearTag": "NEET PYQ",
    "format": "MCQ",
    "difficulty": "Easy",
    "prompt": "A dielectric slab of dielectric constant K is completely inserted into the space between the plates of an isolated charged parallel plate capacitor. Which of the following statements is correct?",
    "options": [
      "Capacitance increases by factor K and potential difference decreases by factor K",
      "Capacitance decreases by factor K and charge increases",
      "Both capacitance and potential difference increase by factor K",
      "Stored energy increases by factor K"
    ],
    "correctIndex": 0,
    "solutionSteps": [
      "For an isolated capacitor (battery disconnected), charge Q remains constant.",
      "Capacitance with dielectric: C' = K · C (increases by factor K).",
      "Potential difference: V' = Q / C' = Q / (K C) = V / K (decreases by factor K).",
      "Stored energy U' = Q² / (2C') = U / K (decreases)."
    ],
    "hinglishMentorNote": "Battery disconnected hone par Charge Q constant rehta hai! C' = K·C badhta hai, toh V' = V/K ghat jata hai! Isliye Option (A) bilkul sahi answer hai.",
    "shortcutTrick": "Isolated capacitor + Dielectric => C increases K×, V decreases K×."
  },
  {
    "id": "rp-neet10-q017",
    "track": "NEET",
    "subject": "Physics",
    "chapterId": "neet-set10-17",
    "chapterName": "Current Electricity",
    "ncertRef": "NCERT 2026-27 (Current Electricity)",
    "yearTag": "NEET PYQ",
    "format": "MCQ",
    "difficulty": "Moderate",
    "prompt": "Kirchhoff's first rule (junction rule, ΣI = 0) and second rule (loop rule, ΣΔV = 0) for electrical networks are based respectively on the conservation of:",
    "options": [
      "Electric charge and energy",
      "Energy and electric charge",
      "Electric charge and momentum",
      "Electric potential and current"
    ],
    "correctIndex": 0,
    "solutionSteps": [
      "Kirchhoff's junction rule states that total current entering a junction equals total current leaving it. This is based on the law of conservation of electric charge.",
      "Kirchhoff's loop rule states that the algebraic sum of changes in potential around any closed loop is zero. This is based on the law of conservation of energy."
    ],
    "hinglishMentorNote": "Kirchhoff's 1st law (Junction) = Conservation of CHARGE! Kirchhoff's 2nd law (Loop) = Conservation of ENERGY! Isliye Option (A) bilkul sahi answer hai.",
    "shortcutTrick": "1st rule = Charge; 2nd rule = Energy."
  },
  {
    "id": "rp-neet10-q018",
    "track": "NEET",
    "subject": "Physics",
    "chapterId": "neet-set10-18",
    "chapterName": "Current Electricity",
    "ncertRef": "NCERT 2026-27 (Current Electricity)",
    "yearTag": "NEET PYQ",
    "format": "MCQ",
    "difficulty": "Tough",
    "prompt": "In a potentiometer experiment to measure the internal resistance of a primary cell, the balance point is found at 110 cm of wire on open circuit. When a resistance of 10 Ω is connected across the cell, the balance point shifts to 100 cm. The internal resistance r of the cell is:",
    "options": [
      "1.0 Ω",
      "0.5 Ω",
      "1.5 Ω",
      "2.0 Ω"
    ],
    "correctIndex": 0,
    "solutionSteps": [
      "Formula for internal resistance using potentiometer: r = R · (l₁ / l₂ - 1).",
      "Given: l₁ = 110 cm (emf balance), l₂ = 100 cm (terminal voltage balance), R = 10 Ω.",
      "r = 10 × (110 / 100 - 1) = 10 × (1.1 - 1) = 10 × 0.1 = 1.0 Ω."
    ],
    "hinglishMentorNote": "Potentiometer internal resistance formula: r = R (l₁/l₂ - 1). 10 × (110/100 - 1) = 10 × 0.1 = 1.0 Ω! Isliye Option (A) bilkul sahi answer hai.",
    "shortcutTrick": "r = 10 × (1.1 - 1) = 1.0 Ω."
  },
  {
    "id": "rp-neet10-q019",
    "track": "NEET",
    "subject": "Physics",
    "chapterId": "neet-set10-19",
    "chapterName": "Moving Charges and Magnetism",
    "ncertRef": "NCERT 2026-27 (Moving Charges and Magnetism)",
    "yearTag": "NEET PYQ",
    "format": "MCQ",
    "difficulty": "Easy",
    "prompt": "A circular current-carrying coil of radius R produces a magnetic field B₀ at its center. At what distance along the axis of the coil from its center will the magnetic field become B₀ / 8?",
    "options": [
      "√3 R",
      "2 R",
      "R / √3",
      "3 R"
    ],
    "correctIndex": 0,
    "solutionSteps": [
      "Magnetic field at the center of a circular coil: B₀ = (μ₀ I) / (2R).",
      "Magnetic field on the axis at distance x from the center: B_axis = (μ₀ I R²) / [2 (R² + x²)^(3/2)].",
      "Given B_axis = B₀ / 8: (μ₀ I R²) / [2 (R² + x²)^(3/2)] = (1/8) × (μ₀ I) / (2R).",
      "R³ / (R² + x²)^(3/2) = 1/8.",
      "Taking power (2/3) on both sides: R² / (R² + x²) = (1/8)^(2/3) = (1/2)² = 1/4.",
      "R² + x² = 4R² ⇒ x² = 3R² ⇒ x = √3 R."
    ],
    "hinglishMentorNote": "Standard formula: B_axis / B_center = R³ / (R² + x²)^(3/2) = 1/8. Dono side power 2/3 lo: R²/(R²+x²) = 1/4 => x = √3 R! Isliye Option (A) bilkul sahi answer hai.",
    "shortcutTrick": "Agar field (1/n) ho jahan n = 2³ = 8, toh x = R √(n^(2/3) - 1) = R √(4 - 1) = √3 R."
  },
  {
    "id": "rp-neet10-q020",
    "track": "NEET",
    "subject": "Physics",
    "chapterId": "neet-set10-20",
    "chapterName": "Moving Charges and Magnetism",
    "ncertRef": "NCERT 2026-27 (Moving Charges and Magnetism)",
    "yearTag": "NEET PYQ",
    "format": "MCQ",
    "difficulty": "Moderate",
    "prompt": "A flat circular coil of N turns and area A carrying a steady current I is suspended in a uniform magnetic field B such that the plane of the coil makes an angle θ with the direction of the magnetic field. The magnitude of magnetic torque acting on the coil is:",
    "options": [
      "N · I · A · B · cos θ",
      "N · I · A · B · sin θ",
      "N · I · A · B",
      "Zero"
    ],
    "correctIndex": 0,
    "solutionSteps": [
      "Magnetic dipole moment M⃗ of the coil is perpendicular to the plane of the coil (M = N·I·A).",
      "If the plane of the coil makes angle θ with magnetic field B⃗, the angle between normal vector M⃗ and B⃗ is α = (90° - θ).",
      "Torque τ = M · B · sin(α) = (N · I · A) · B · sin(90° - θ) = N · I · A · B · cos θ.",
      "If angle is specified with normal to the plane, τ = NIAB sin θ."
    ],
    "hinglishMentorNote": "Trap Alert! Jab angle 'plane of coil' ke sath θ diya ho, toh normal se angle (90° - θ) banta hai, aur torque τ = NIAB cos θ aati hai! Jaldbazi mein sin θ mat lagana. Isliye Option (A) bilkul sahi answer hai.",
    "shortcutTrick": "Angle with plane = θ => τ = NIAB cos θ."
  },
  {
    "id": "rp-neet10-q021",
    "track": "NEET",
    "subject": "Physics",
    "chapterId": "neet-set10-21",
    "chapterName": "Magnetism and Matter",
    "ncertRef": "NCERT 2026-27 (Magnetism and Matter)",
    "yearTag": "NEET PYQ",
    "format": "MCQ",
    "difficulty": "Tough",
    "prompt": "At a certain place on Earth's surface, the horizontal component of Earth's magnetic field B_H equals the vertical component B_V. The angle of dip (magnetic inclination) at this location is:",
    "options": [
      "45°",
      "0°",
      "90°",
      "60°"
    ],
    "correctIndex": 0,
    "solutionSteps": [
      "Angle of dip δ relates the components of Earth's magnetic field by: tan(δ) = B_V / B_H.",
      "Given B_V = B_H.",
      "tan(δ) = 1 => δ = 45°.",
      "At the magnetic equator, B_V = 0 => δ = 0°; at magnetic poles, B_H = 0 => δ = 90°."
    ],
    "hinglishMentorNote": "tan δ = B_V / B_H. Jab dono components barabar hain, tan δ = 1, matlab angle of dip = 45°! Isliye Option (A) bilkul sahi answer hai.",
    "shortcutTrick": "B_V = B_H => tan δ = 1 => δ = 45°."
  },
  {
    "id": "rp-neet10-q022",
    "track": "NEET",
    "subject": "Physics",
    "chapterId": "neet-set10-22",
    "chapterName": "Electromagnetic Induction",
    "ncertRef": "NCERT 2026-27 (Electromagnetic Induction)",
    "yearTag": "NEET PYQ",
    "format": "MCQ",
    "difficulty": "Easy",
    "prompt": "A straight conducting rod of length L moves with a uniform velocity v perpendicular to its length and perpendicular to a uniform magnetic field B. The motional electromotive force (emf) induced across the ends of the rod is:",
    "options": [
      "B · v · L",
      "(1/2) B · v · L",
      "B · v² · L",
      "B · v · L²"
    ],
    "correctIndex": 0,
    "solutionSteps": [
      "Lorentz force on free electrons in the moving rod: F = e(v × B).",
      "Accumulation of charge creates an opposing electric field E = v · B.",
      "Induced potential difference (motional emf): e = E · L = B · v · L.",
      "This emf is maximum when v, B, and L are mutually perpendicular."
    ],
    "hinglishMentorNote": "Motional emf ka formula: e = B v L jab rod, velocity aur magnetic field teeno aapas mein perpendicular hon! Isliye Option (A) bilkul sahi answer hai.",
    "shortcutTrick": "Motional emf = B · v · L."
  },
  {
    "id": "rp-neet10-q023",
    "track": "NEET",
    "subject": "Physics",
    "chapterId": "neet-set10-23",
    "chapterName": "Alternating Current",
    "ncertRef": "NCERT 2026-27 (Alternating Current)",
    "yearTag": "NEET PYQ",
    "format": "MCQ",
    "difficulty": "Moderate",
    "prompt": "In an alternating current circuit containing a pure capacitor of capacitance C, the phase relationship between alternating voltage and alternating current is:",
    "options": [
      "Current leads voltage by π/2 radians (90°)",
      "Voltage leads current by π/2 radians (90°)",
      "Current and voltage are in phase",
      "Current lags voltage by π radians"
    ],
    "correctIndex": 0,
    "solutionSteps": [
      "In a purely capacitive AC circuit, V = V₀ sin(ωt).",
      "Charge q = C · V => current I = dq/dt = ω C V₀ cos(ωt) = I₀ sin(ωt + π/2).",
      "Hence, alternating current leads alternating voltage by a phase difference of π/2 radians (90°).",
      "Mnemonic ICE: In a Capacitor (C), Current (I) leads EMF (E)."
    ],
    "hinglishMentorNote": "Mnemonic: 'ICE' => In Capacitor (C), Current (I) leads EMF (E) by 90° (π/2)! Inductor ('ELI') mein voltage lead karta hai. Isliye Option (A) bilkul sahi answer hai.",
    "shortcutTrick": "Capacitor circuit => Current leads Voltage by π/2."
  },
  {
    "id": "rp-neet10-q024",
    "track": "NEET",
    "subject": "Physics",
    "chapterId": "neet-set10-24",
    "chapterName": "Electromagnetic Waves",
    "ncertRef": "NCERT 2026-27 (Electromagnetic Waves)",
    "yearTag": "NEET PYQ",
    "format": "MCQ",
    "difficulty": "Tough",
    "prompt": "Maxwell modified Ampere's circuital law to resolve the inconsistency during charging of a capacitor by introducing displacement current I_d, given by:",
    "options": [
      "ε₀ · (dΦ_E / dt)",
      "μ₀ · (dΦ_E / dt)",
      "(1/ε₀) · (dΦ_B / dt)",
      "ε₀ · μ₀ · (dΦ_E / dt)"
    ],
    "correctIndex": 0,
    "solutionSteps": [
      "Between the plates of a charging capacitor, there is no physical transport of electrons, but a changing electric field exists.",
      "James Clerk Maxwell postulated that a time-varying electric field produces a displacement current: I_d = ε₀ · (dΦ_E / dt).",
      "The generalized Ampere-Maxwell law is: ∮ B · dl = μ₀(I_c + I_d) = μ₀ I_c + μ₀ ε₀ (dΦ_E / dt)."
    ],
    "hinglishMentorNote": "Displacement current time-varying electric field se paida hoti hai: I_d = ε₀ (dΦ_E / dt)! Capacitor plates ke beech conduction current zero par displacement current active hoti hai. Isliye Option (A) bilkul sahi answer hai.",
    "shortcutTrick": "Displacement current I_d = ε₀ · (dΦ_E / dt)."
  },
  {
    "id": "rp-neet10-q025",
    "track": "NEET",
    "subject": "Physics",
    "chapterId": "neet-set10-25",
    "chapterName": "Ray Optics and Optical Instruments",
    "ncertRef": "NCERT 2026-27 (Ray Optics and Optical Instruments)",
    "yearTag": "NEET PYQ",
    "format": "MCQ",
    "difficulty": "Easy",
    "prompt": "A thin biconvex lens has surfaces with equal radii of curvature of 20 cm each. If the refractive index of the glass material is 1.5, the focal length of the lens in air is:",
    "options": [
      "+20 cm",
      "+10 cm",
      "+40 cm",
      "+15 cm"
    ],
    "correctIndex": 0,
    "solutionSteps": [
      "Lens Maker's Formula: 1/f = (μ - 1) · [1/R₁ - 1/R₂].",
      "For biconvex lens: R₁ = +20 cm, R₂ = -20 cm, μ = 1.5.",
      "1/f = (1.5 - 1) · [1/20 - (-1/20)] = 0.5 · (2/20) = 0.5 / 10 = 1/20.",
      "f = +20 cm."
    ],
    "hinglishMentorNote": "Equiconvex lens (μ=1.5): f = R hota hai! Radius 20 cm hai toh focal length bhi +20 cm hogi. Super fast NEET shortcut! Isliye Option (A) bilkul sahi answer hai.",
    "shortcutTrick": "For μ = 1.5 equiconvex lens => f = R = +20 cm."
  },
  {
    "id": "rp-neet10-q026",
    "track": "NEET",
    "subject": "Physics",
    "chapterId": "neet-set10-26",
    "chapterName": "Wave Optics",
    "ncertRef": "NCERT 2026-27 (Wave Optics)",
    "yearTag": "NEET PYQ",
    "format": "MCQ",
    "difficulty": "Moderate",
    "prompt": "According to Huygens' principle, a point source of light situated in an isotropic homogeneous medium produces a wavefront that is:",
    "options": [
      "Spherical",
      "Cylindrical",
      "Plane",
      "Elliptical"
    ],
    "correctIndex": 0,
    "solutionSteps": [
      "A wavefront is defined as the locus of all points having the same phase of oscillation.",
      "For a point source radiating light equally in all directions in an isotropic medium, wavelets travel with speed c in all directions.",
      "The locus of these wavelets is a spherical surface, forming a spherical wavefront.",
      "A line source produces a cylindrical wavefront; at very large distances, both become plane wavefronts."
    ],
    "hinglishMentorNote": "Point source = Spherical wavefront! Line source (slit) = Cylindrical wavefront! Infinity pe source = Plane wavefront! Isliye Option (A) bilkul sahi answer hai.",
    "shortcutTrick": "Point source => Spherical wavefront."
  },
  {
    "id": "rp-neet10-q027",
    "track": "NEET",
    "subject": "Physics",
    "chapterId": "neet-set10-27",
    "chapterName": "Dual Nature of Radiation and Matter",
    "ncertRef": "NCERT 2026-27 (Dual Nature of Radiation and Matter)",
    "yearTag": "NEET PYQ",
    "format": "MCQ",
    "difficulty": "Tough",
    "prompt": "A monochromatic photon of red light has a wavelength of 663 nm (663 × 10⁻⁹ m). Taking Planck's constant h = 6.63 × 10⁻³⁴ J·s, the linear momentum of this photon is:",
    "options": [
      "1.0 × 10⁻²⁷ kg·m/s",
      "2.0 × 10⁻²⁷ kg·m/s",
      "1.0 × 10⁻²⁴ kg·m/s",
      "4.4 × 10⁻³⁶ kg·m/s"
    ],
    "correctIndex": 0,
    "solutionSteps": [
      "De Broglie relation for photon momentum: p = h / λ.",
      "Given: h = 6.63 × 10⁻³⁴ J·s, λ = 663 × 10⁻⁹ m = 6.63 × 10⁻⁷ m.",
      "p = (6.63 × 10⁻³⁴) / (6.63 × 10⁻⁷) = 1.0 × 10⁻²⁷ kg·m/s."
    ],
    "hinglishMentorNote": "Photon momentum p = h / λ. Direct calculation: 6.63 × 10⁻³⁴ / 6.63 × 10⁻⁷ = 1.0 × 10⁻²⁷ kg·m/s! Isliye Option (A) bilkul sahi answer hai.",
    "shortcutTrick": "p = h / λ = 1.0 × 10⁻²⁷ kg·m/s."
  },
  {
    "id": "rp-neet10-q028",
    "track": "NEET",
    "subject": "Physics",
    "chapterId": "neet-set10-28",
    "chapterName": "Atoms",
    "ncertRef": "NCERT 2026-27 (Atoms)",
    "yearTag": "NEET PYQ",
    "format": "MCQ",
    "difficulty": "Easy",
    "prompt": "According to Bohr's second postulate of the hydrogen atom model, an electron can revolve only in those non-radiating orbits for which its orbital angular momentum L is an integral multiple of:",
    "options": [
      "h / (2π)",
      "h / π",
      "2h / π",
      "h / (4π)"
    ],
    "correctIndex": 0,
    "solutionSteps": [
      "Bohr's quantization condition states that angular momentum of revolving electron is quantized:",
      "L = m · v · r = n · (h / 2π), where n = 1, 2, 3... is the principal quantum number.",
      "This implies that angular momentum can only change in discrete steps of ℏ = h / (2π)."
    ],
    "hinglishMentorNote": "Bohr's Postulate: mvr = nh / (2π). Angular momentum h/(2π) ka integer multiple hota hai! Isliye Option (A) bilkul sahi answer hai.",
    "shortcutTrick": "Angular momentum quantization: L = n · h / (2π)."
  },
  {
    "id": "rp-neet10-q029",
    "track": "NEET",
    "subject": "Physics",
    "chapterId": "neet-set10-29",
    "chapterName": "Nuclei",
    "ncertRef": "NCERT 2026-27 (Nuclei)",
    "yearTag": "NEET PYQ",
    "format": "MCQ",
    "difficulty": "Moderate",
    "prompt": "On the binding energy per nucleon curve against mass number A, the binding energy per nucleon is maximum (~8.75 MeV/nucleon) for the nucleus of:",
    "options": [
      "Iron (⁵⁶Fe)",
      "Helium (⁴He)",
      "Uranium (²³⁸U)",
      "Carbon (¹²C)"
    ],
    "correctIndex": 0,
    "solutionSteps": [
      "The binding energy per nucleon curve rises rapidly for light nuclei, reaches a broad plateau around A = 50 to 80, and then gently decreases for heavy nuclei.",
      "The maximum value of binding energy per nucleon is about 8.75 MeV/nucleon for Iron-56 (⁵⁶₂₆Fe).",
      "Hence, Iron-56 is the most tightly bound and energetically stable nucleus in nature."
    ],
    "hinglishMentorNote": "Nature ka sabse stable aur tightly bound nucleus Fe-56 (Iron) hota hai jiska binding energy per nucleon peak (~8.75 MeV) pe hota hai! Isliye Option (A) bilkul sahi answer hai.",
    "shortcutTrick": "Peak BE per nucleon = ⁵⁶Fe (~8.75 MeV/nucleon)."
  },
  {
    "id": "rp-neet10-q030",
    "track": "NEET",
    "subject": "Physics",
    "chapterId": "neet-set10-30",
    "chapterName": "Semiconductor Electronics",
    "ncertRef": "NCERT 2026-27 (Semiconductor Electronics)",
    "yearTag": "NEET PYQ",
    "format": "MCQ",
    "difficulty": "Tough",
    "prompt": "A Zener diode is specially fabricated with heavy doping at the p-n junction so that it can operate continuously without destruction in the:",
    "options": [
      "Reverse breakdown region as a voltage regulator",
      "Forward bias region as an amplifier",
      "Unbiased condition as a power generator",
      "Photoconductive mode only"
    ],
    "correctIndex": 0,
    "solutionSteps": [
      "A Zener diode is a heavily doped silicon p-n junction diode.",
      "Because of heavy doping, its depletion layer is extremely thin (~10⁻⁶ m) and internal electric field is very high.",
      "It is designed to operate in the reverse breakdown region.",
      "In reverse breakdown, the voltage across the Zener diode remains constant over a wide range of reverse currents, enabling its use as a DC voltage regulator."
    ],
    "hinglishMentorNote": "Zener diode heavily doped hota hai aur Reverse Breakdown region mein operate karke voltage regulator ka kaam karta hai! Isliye Option (A) bilkul sahi answer hai.",
    "shortcutTrick": "Zener diode = Reverse breakdown => Voltage regulator."
  },
  {
    "id": "rp-neet10-q031",
    "track": "NEET",
    "subject": "Physics",
    "chapterId": "neet-set10-31",
    "chapterName": "Motion in a Straight Line",
    "ncertRef": "NCERT 2026-27 (Motion in a Straight Line)",
    "yearTag": "NEET PYQ",
    "format": "MCQ",
    "difficulty": "Easy",
    "prompt": "A car accelerates from rest at a constant rate α for some time, after which it decelerates at a constant rate β to come to rest. If the total time elapsed is t, the maximum velocity attained by the car is:",
    "options": [
      "(α · β · t) / (α + β)",
      "(α + β) · t / (α · β)",
      "(α² · β · t) / (α + β)",
      "(α · β · t²) / (α + β)"
    ],
    "correctIndex": 0,
    "solutionSteps": [
      "Let time of acceleration be t₁ and time of deceleration be t₂: t₁ + t₂ = t.",
      "v_max = α · t₁ => t₁ = v_max / α.",
      "0 = v_max - β · t₂ => t₂ = v_max / β.",
      "t = t₁ + t₂ = v_max(1/α + 1/β) = v_max[(α + β) / (αβ)].",
      "v_max = (α · β · t) / (α + β)."
    ],
    "hinglishMentorNote": "Classic kinematics problem: v_max = [αβ / (α + β)] · t. Total distance covered = 1/2 v_max · t = 1/2 [αβ / (α + β)] · t²! Isliye Option (A) bilkul sahi answer hai.",
    "shortcutTrick": "v_max = (α · β · t) / (α + β)."
  },
  {
    "id": "rp-neet10-q032",
    "track": "NEET",
    "subject": "Physics",
    "chapterId": "neet-set10-32",
    "chapterName": "Laws of Motion",
    "ncertRef": "NCERT 2026-27 (Laws of Motion)",
    "yearTag": "NEET PYQ",
    "format": "MCQ",
    "difficulty": "Moderate",
    "prompt": "A particle of mass m is moving in a horizontal circle of radius r under the action of a centripetal force F = -k / r², where k is a positive constant. The total mechanical energy of the particle is:",
    "options": [
      "-k / (2r)",
      "-k / r",
      "+k / (2r)",
      "-2k / r"
    ],
    "correctIndex": 0,
    "solutionSteps": [
      "Centripetal force: m v² / r = k / r² => Kinetic energy K = (1/2) m v² = k / (2r).",
      "Potential energy: F = -dU/dr => dU = -F dr = (k/r²) dr => U = -k / r (taking U(∞) = 0).",
      "Total energy E = K + U = k / (2r) - k / r = -k / (2r)."
    ],
    "hinglishMentorNote": "Gravitational/Planetary motion jaisa relation hai: K = k/(2r), U = -k/r. Total Energy E = K + U = -k/(2r)! Isliye Option (A) bilkul sahi answer hai.",
    "shortcutTrick": "Total Energy = -K = -k / (2r)."
  },
  {
    "id": "rp-neet10-q033",
    "track": "NEET",
    "subject": "Physics",
    "chapterId": "neet-set10-33",
    "chapterName": "Thermal Properties of Matter",
    "ncertRef": "NCERT 2026-27 (Thermal Properties of Matter)",
    "yearTag": "NEET PYQ",
    "format": "MCQ",
    "difficulty": "Tough",
    "prompt": "A body cools from 80°C to 70°C in 5 minutes in a surrounding of constant temperature 30°C. According to Newton's law of cooling, the time taken by the body to cool from 70°C to 60°C in the same surrounding will be:",
    "options": [
      "More than 5 minutes (approx. 6.5 minutes)",
      "Exactly 5 minutes",
      "Less than 5 minutes",
      "Exactly 2.5 minutes"
    ],
    "correctIndex": 0,
    "solutionSteps": [
      "According to Newton's law of cooling: Rate of cooling is proportional to temperature excess over surroundings.",
      "Average excess in first stage = (80 + 70)/2 - 30 = 75 - 30 = 45°C.",
      "Average excess in second stage = (70 + 60)/2 - 30 = 65 - 30 = 35°C.",
      "Since temperature excess is smaller in the second stage (35°C < 45°C), the rate of heat loss is slower, so it takes MORE time (> 5 minutes) to cool through the same 10°C temperature drop."
    ],
    "hinglishMentorNote": "Newton's law of cooling: Jaise jaise body thandi hoti hai, surrounding se temperature difference kam hota hai aur cooling slow ho jaati hai! Isliye 70°C se 60°C aane mein 5 minute se ZYADA time lagega. Isliye Option (A) bilkul sahi answer hai.",
    "shortcutTrick": "Lower temperature excess => Slower cooling => Time > 5 min."
  },
  {
    "id": "rp-neet10-q034",
    "track": "NEET",
    "subject": "Physics",
    "chapterId": "neet-set10-34",
    "chapterName": "Electric Charges and Fields",
    "ncertRef": "NCERT 2026-27 (Electric Charges and Fields)",
    "yearTag": "NEET PYQ",
    "format": "MCQ",
    "difficulty": "Easy",
    "prompt": "Two point charges +4q and +q are fixed at a distance L apart. A third charge Q is placed on the line joining them such that the entire system is in equilibrium. The position and magnitude of charge Q are:",
    "options": [
      "At distance 2L/3 from +4q, and Q = -4q/9",
      "At distance L/3 from +4q, and Q = -4q/9",
      "At distance L/2 from +4q, and Q = -q",
      "At distance 2L/3 from +4q, and Q = +4q/9"
    ],
    "correctIndex": 0,
    "solutionSteps": [
      "For equilibrium of Q: k(4q)Q / x² = k(q)Q / (L - x)² => 4 / x² = 1 / (L - x)².",
      "Taking square root: 2 / x = 1 / (L - x) => 2L - 2x = x => 3x = 2L => x = 2L / 3 from +4q.",
      "For equilibrium of +q: k(4q)(q) / L² + k(Q)(q) / (L/3)² = 0 => 4q / L² + 9Q / L² = 0 => Q = -4q/9."
    ],
    "hinglishMentorNote": "Short trick for neutral point between q₁ and q₂: x = L / [√(q₂/q₁) + 1]. Yahan x = L / [√(1/4) + 1] = L / (1/2 + 1) = 2L/3 from 4q. Q ka sign opposite (-) hona chahiye! Isliye Option (A) bilkul sahi answer hai.",
    "shortcutTrick": "x = 2L/3 from 4q; Q = -q₁q₂ / (√q₁ + √q₂)² = -4q/9."
  },
  {
    "id": "rp-neet10-q035",
    "track": "NEET",
    "subject": "Physics",
    "chapterId": "neet-set10-35",
    "chapterName": "Electromagnetic Induction",
    "ncertRef": "NCERT 2026-27 (Electromagnetic Induction)",
    "yearTag": "NEET PYQ",
    "format": "MCQ",
    "difficulty": "Moderate",
    "prompt": "The self-inductance L of a long solenoid of length l, cross-sectional area A, and total number of turns N is given by:",
    "options": [
      "μ₀ · N² · A / l",
      "μ₀ · N · A / l",
      "μ₀ · N² · A · l",
      "μ₀ · N · A · l²"
    ],
    "correctIndex": 0,
    "solutionSteps": [
      "Magnetic field inside a long solenoid carrying current I: B = μ₀ · n · I = μ₀ · (N / l) · I.",
      "Total magnetic flux linked with all N turns: Φ = N · B · A = N · [μ₀ (N / l) I] · A = (μ₀ · N² · A / l) · I.",
      "Since Φ = L · I, self-inductance L = μ₀ · N² · A / l."
    ],
    "hinglishMentorNote": "Self-inductance of solenoid: L = μ₀ N² A / l. Turns N ke square ke proportional hota hai! Agar turns double hon toh L 4 guna ho jata hai. Isliye Option (A) bilkul sahi answer hai.",
    "shortcutTrick": "L = μ₀ N² A / l."
  },
  {
    "id": "rp-neet10-q036",
    "track": "NEET",
    "subject": "Physics",
    "chapterId": "neet-set10-36",
    "chapterName": "Units and Measurements",
    "ncertRef": "NCERT 2026-27 (Units and Measurements)",
    "yearTag": "NEET PYQ",
    "format": "MCQ",
    "difficulty": "Tough",
    "prompt": "The dimension of Planck's constant h is identical to the physical dimension of:",
    "options": [
      "Angular momentum",
      "Linear momentum",
      "Work",
      "Energy"
    ],
    "correctIndex": 0,
    "solutionSteps": [
      "Energy of photon E = h · ν => [h] = [E] / [ν] = [M L² T⁻²] / [T⁻¹] = [M L² T⁻¹].",
      "Angular momentum L = m · v · r => [L] = [M] · [L T⁻¹] · [L] = [M L² T⁻¹].",
      "Hence, Planck's constant and angular momentum share identical dimensions."
    ],
    "hinglishMentorNote": "NEET Super Match: Planck's constant (h) aur Angular momentum (L) dono ki dimension [M L² T⁻¹] hoti hai! Isliye Option (A) bilkul sahi answer hai.",
    "shortcutTrick": "[h] = [Angular momentum] = [M L² T⁻¹]."
  },
  {
    "id": "rp-neet10-q037",
    "track": "NEET",
    "subject": "Physics",
    "chapterId": "neet-set10-37",
    "chapterName": "Motion in a Plane",
    "ncertRef": "NCERT 2026-27 (Motion in a Plane)",
    "yearTag": "NEET PYQ",
    "format": "MCQ",
    "difficulty": "Easy",
    "prompt": "Two vectors A⃗ and B⃗ are such that |A⃗ + B⃗| = |A⃗ - B⃗|. The angle between vectors A⃗ and B⃗ is:",
    "options": [
      "90° (π/2 radians)",
      "0°",
      "180°",
      "60°"
    ],
    "correctIndex": 0,
    "solutionSteps": [
      "|A⃗ + B⃗|² = A² + B² + 2 A B cos θ.",
      "|A⃗ - B⃗|² = A² + B² - 2 A B cos θ.",
      "Given |A⃗ + B⃗| = |A⃗ - B⃗| => A² + B² + 2AB cos θ = A² + B² - 2AB cos θ.",
      "4 AB cos θ = 0 => cos θ = 0 => θ = 90°."
    ],
    "hinglishMentorNote": "|A + B| = |A - B| ka matlab dono vectors mutually perpendicular hain (θ = 90°)! Rhombus ke diagonals perpendicular hote hain. Isliye Option (A) bilkul sahi answer hai.",
    "shortcutTrick": "|A + B| = |A - B| => cos θ = 0 => θ = 90°."
  },
  {
    "id": "rp-neet10-q038",
    "track": "NEET",
    "subject": "Physics",
    "chapterId": "neet-set10-38",
    "chapterName": "Work, Energy and Power",
    "ncertRef": "NCERT 2026-27 (Work, Energy and Power)",
    "yearTag": "NEET PYQ",
    "format": "MCQ",
    "difficulty": "Moderate",
    "prompt": "A force F = (5 + 3x) N acts on a particle in the x-direction. The work done by this force in moving the particle from x = 0 to x = 4 m is:",
    "options": [
      "44 J",
      "32 J",
      "24 J",
      "56 J"
    ],
    "correctIndex": 0,
    "solutionSteps": [
      "For a variable force, work done W = ∫ F dx from x₁ to x₂.",
      "W = ∫₀⁴ (5 + 3x) dx = [5x + (3/2) x²]₀⁴.",
      "W = 5(4) + (3/2)(4)² = 20 + 1.5(16) = 20 + 24 = 44 J."
    ],
    "hinglishMentorNote": "Variable force mein integration lagao: W = ∫(5 + 3x)dx = 5x + 1.5 x². Limits 0 to 4 daalo: 20 + 24 = 44 J! Isliye Option (A) bilkul sahi answer hai.",
    "shortcutTrick": "W = [5(4) + 1.5(16)] = 20 + 24 = 44 J."
  },
  {
    "id": "rp-neet10-q039",
    "track": "NEET",
    "subject": "Physics",
    "chapterId": "neet-set10-39",
    "chapterName": "System of Particles and Rotational Motion",
    "ncertRef": "NCERT 2026-27 (System of Particles and Rotational Motion)",
    "yearTag": "NEET PYQ",
    "format": "MCQ",
    "difficulty": "Tough",
    "prompt": "A torque of magnitude 30 N·m acts on a body of moment of inertia 2 kg·m² initially at rest. The angular velocity acquired by the body after 4 seconds is:",
    "options": [
      "60 rad/s",
      "30 rad/s",
      "120 rad/s",
      "15 rad/s"
    ],
    "correctIndex": 0,
    "solutionSteps": [
      "Torque τ = I · α => Angular acceleration α = τ / I = 30 N·m / 2 kg·m² = 15 rad/s².",
      "Using rotational equation of motion from rest (ω₀ = 0):",
      "ω = ω₀ + α · t = 0 + (15 rad/s²) × 4 s = 60 rad/s."
    ],
    "hinglishMentorNote": "Rotational Newton's Law: τ = I α => α = 30/2 = 15 rad/s². Speed ω = α t = 15 × 4 = 60 rad/s! Isliye Option (A) bilkul sahi answer hai.",
    "shortcutTrick": "ω = (τ / I) · t = (30 / 2) × 4 = 60 rad/s."
  },
  {
    "id": "rp-neet10-q040",
    "track": "NEET",
    "subject": "Physics",
    "chapterId": "neet-set10-40",
    "chapterName": "Gravitation",
    "ncertRef": "NCERT 2026-27 (Gravitation)",
    "yearTag": "NEET PYQ",
    "format": "MCQ",
    "difficulty": "Easy",
    "prompt": "If the distance between Earth and the Sun were halved to R/2, the duration of one year on Earth would become approximately:",
    "options": [
      "129 days (365 / 2√2 days)",
      "182 days",
      "730 days",
      "91 days"
    ],
    "correctIndex": 0,
    "solutionSteps": [
      "From Kepler's third law: T² ∝ R³ => T' / T = (R' / R)^(3/2).",
      "Given R' = R / 2.",
      "T' = T × (1/2)^(3/2) = T / (2√2) = 365 / 2.828 ≈ 129 days."
    ],
    "hinglishMentorNote": "Kepler's Law: T ∝ R^(3/2). Distance aadha (1/2) hua toh time period (1/2)^(1.5) = 1/(2√2) = 365 / 2.83 ≈ 129 days ho jayega! Isliye Option (A) bilkul sahi answer hai.",
    "shortcutTrick": "T' = 365 / (2√2) ≈ 129 days."
  },
  {
    "id": "rp-neet10-q041",
    "track": "NEET",
    "subject": "Physics",
    "chapterId": "neet-set10-41",
    "chapterName": "Mechanical Properties of Fluids",
    "ncertRef": "NCERT 2026-27 (Mechanical Properties of Fluids)",
    "yearTag": "NEET PYQ",
    "format": "MCQ",
    "difficulty": "Moderate",
    "prompt": "The terminal velocity v_t acquired by a spherical rain droplet of radius r falling through air of viscosity η is proportional to:",
    "options": [
      "r²",
      "r",
      "1 / r",
      "r³"
    ],
    "correctIndex": 0,
    "solutionSteps": [
      "By Stokes' law, terminal velocity occurs when viscous force equals effective weight:",
      "6πη r v_t = (4/3)π r³ (ρ - σ)g.",
      "v_t = [2/9 · (ρ - σ)g / η] · r².",
      "Thus, terminal velocity is directly proportional to the square of the radius (v_t ∝ r²)."
    ],
    "hinglishMentorNote": "Stokes' law terminal velocity formula: v_t ∝ r²! Droplet ka radius double hone par terminal speed 4 guna ho jaati hai. Isliye Option (A) bilkul sahi answer hai.",
    "shortcutTrick": "Terminal velocity v_t ∝ r²."
  },
  {
    "id": "rp-neet10-q042",
    "track": "NEET",
    "subject": "Physics",
    "chapterId": "neet-set10-42",
    "chapterName": "Thermodynamics",
    "ncertRef": "NCERT 2026-27 (Thermodynamics)",
    "yearTag": "NEET PYQ",
    "format": "MCQ",
    "difficulty": "Tough",
    "prompt": "During an isothermal expansion of an ideal gas at constant absolute temperature T, the work done in expanding the gas from initial volume V₁ to final volume V₂ is:",
    "options": [
      "2.303 n R T log₁₀(V₂ / V₁)",
      "n R T · (V₂ - V₁)",
      "(P₂V₂ - P₁V₁) / (1 - γ)",
      "Zero"
    ],
    "correctIndex": 0,
    "solutionSteps": [
      "In an isothermal process, temperature T is constant: P = n R T / V.",
      "Work done W = ∫ P dV = n R T ∫ (1/V) dV = n R T ln(V₂ / V₁).",
      "Converting natural log to base 10: W = 2.303 n R T log₁₀(V₂ / V₁)."
    ],
    "hinglishMentorNote": "Isothermal work: W = 2.303 nRT log₁₀(V₂/V₁) = 2.303 nRT log₁₀(P₁/P₂)! Isothermal mein ΔU = 0 hota hai toh Q = W. Isliye Option (A) bilkul sahi answer hai.",
    "shortcutTrick": "Isothermal work = 2.303 n R T log₁₀(V₂ / V₁)."
  },
  {
    "id": "rp-neet10-q043",
    "track": "NEET",
    "subject": "Physics",
    "chapterId": "neet-set10-43",
    "chapterName": "Oscillations",
    "ncertRef": "NCERT 2026-27 (Oscillations)",
    "yearTag": "NEET PYQ",
    "format": "MCQ",
    "difficulty": "Easy",
    "prompt": "The displacement equation of a simple harmonic oscillator is y = 0.05 sin(20π t + π/4) in SI units. The frequency of oscillation is:",
    "options": [
      "10 Hz",
      "20 Hz",
      "5 Hz",
      "15 Hz"
    ],
    "correctIndex": 0,
    "solutionSteps": [
      "Standard SHM displacement equation: y = A sin(ωt + φ).",
      "Comparing terms: angular frequency ω = 20π rad/s.",
      "Frequency f = ω / (2π) = 20π / (2π) = 10 Hz."
    ],
    "hinglishMentorNote": "ω = 20π rad/s. Frequency f = ω / 2π = 20π / 2π = 10 Hz! Direct comparison se 5 second mein answer. Isliye Option (A) bilkul sahi answer hai.",
    "shortcutTrick": "f = ω / (2π) = 20π / 2π = 10 Hz."
  },
  {
    "id": "rp-neet10-q044",
    "track": "NEET",
    "subject": "Physics",
    "chapterId": "neet-set10-44",
    "chapterName": "Electrostatics",
    "ncertRef": "NCERT 2026-27 (Electrostatics)",
    "yearTag": "NEET PYQ",
    "format": "MCQ",
    "difficulty": "Moderate",
    "prompt": "The electrostatic energy stored in a capacitor of capacitance C charged to potential difference V is given by:",
    "options": [
      "(1/2) C V²",
      "C V²",
      "(1/2) C² V",
      "2 C V²"
    ],
    "correctIndex": 0,
    "solutionSteps": [
      "Work done in charging a capacitor from 0 to charge Q: W = ∫ (q/C) dq = Q² / (2C).",
      "Substituting Q = C·V gives:",
      "U = (1/2) Q V = (1/2) C V² = Q² / (2C)."
    ],
    "hinglishMentorNote": "Capacitor stored energy formulas: U = 1/2 CV² = 1/2 QV = Q²/(2C). Battery supplies QV energy, jisme se aadha (1/2 QV) heat mein loss ho jata hai! Isliye Option (A) bilkul sahi answer hai.",
    "shortcutTrick": "Stored energy = (1/2) C V²."
  },
  {
    "id": "rp-neet10-q045",
    "track": "NEET",
    "subject": "Physics",
    "chapterId": "neet-set10-45",
    "chapterName": "Current Electricity",
    "ncertRef": "NCERT 2026-27 (Current Electricity)",
    "yearTag": "NEET PYQ",
    "format": "MCQ",
    "difficulty": "Tough",
    "prompt": "A carbon resistor has colored bands in the sequence: Yellow, Violet, Brown, and Gold. The resistance of this resistor according to the color code is:",
    "options": [
      "470 Ω ± 5%",
      "47 Ω ± 5%",
      "4.7 kΩ ± 10%",
      "570 Ω ± 5%"
    ],
    "correctIndex": 0,
    "solutionSteps": [
      "Colour code mnemonic: 'BB ROY of Great Britain has Very Good Wife'.",
      "Yellow = 4 (first digit).",
      "Violet = 7 (second digit).",
      "Brown = 10¹ (multiplier).",
      "Gold = ±5% (tolerance).",
      "Resistance R = 47 × 10¹ Ω ± 5% = 470 Ω ± 5%."
    ],
    "hinglishMentorNote": "BB ROY: Black(0), Brown(1), Red(2), Orange(3), Yellow(4), Green(5), Blue(6), Violet(7). Yellow(4) Violet(7) × 10¹ (Brown) ± 5% (Gold) = 470 Ω ± 5%! Isliye Option (A) bilkul sahi answer hai.",
    "shortcutTrick": "Yellow(4), Violet(7), Brown(×10¹), Gold(±5%) = 470 Ω ± 5%."
  },
  {
    "id": "rp-neet10-q046",
    "track": "NEET",
    "subject": "Physics",
    "chapterId": "neet-set10-46",
    "chapterName": "Alternating Current",
    "ncertRef": "NCERT 2026-27 (Alternating Current)",
    "yearTag": "NEET PYQ",
    "format": "MCQ",
    "difficulty": "Easy",
    "prompt": "The Quality factor (Q-factor) of a series resonant LCR circuit containing resistance R, inductance L, and capacitance C is given by:",
    "options": [
      "(1/R) · √(L/C)",
      "(1/R) · √(C/L)",
      "R · √(L/C)",
      "R · √(C/L)"
    ],
    "correctIndex": 0,
    "solutionSteps": [
      "Q-factor measures the sharpness of resonance in series LCR circuit: Q = ω₀ L / R.",
      "Since resonant frequency ω₀ = 1 / √(LC):",
      "Q = [1 / √(LC)] · (L / R) = (1/R) · √(L/C).",
      "Higher Q-factor implies sharper resonance and greater selectivity."
    ],
    "hinglishMentorNote": "Q-factor ka direct formula: Q = (1/R) √(L/C). Resistance jitna kam hoga, resonance utna sharp aur Q-factor utna high hoga! Isliye Option (A) bilkul sahi answer hai.",
    "shortcutTrick": "Q = (1/R) · √(L/C)."
  },
  {
    "id": "rp-neet10-q047",
    "track": "NEET",
    "subject": "Physics",
    "chapterId": "neet-set10-47",
    "chapterName": "Ray Optics and Optical Instruments",
    "ncertRef": "NCERT 2026-27 (Ray Optics and Optical Instruments)",
    "yearTag": "NEET PYQ",
    "format": "MCQ",
    "difficulty": "Moderate",
    "prompt": "A thin glass prism having a small refracting angle A = 4° has a refractive index of 1.5. The angle of deviation δ produced by the prism for a normally incident ray is:",
    "options": [
      "2.0°",
      "1.5°",
      "3.0°",
      "6.0°"
    ],
    "correctIndex": 0,
    "solutionSteps": [
      "For a thin prism with small refracting angle A (A < 10°):",
      "Angle of deviation δ = (μ - 1) · A.",
      "Given: μ = 1.5, A = 4°.",
      "δ = (1.5 - 1) × 4° = 0.5 × 4° = 2.0°."
    ],
    "hinglishMentorNote": "Thin prism deviation formula: δ = (μ - 1) A. (1.5 - 1) × 4° = 0.5 × 4° = 2.0°! Isliye Option (A) bilkul sahi answer hai.",
    "shortcutTrick": "δ = (1.5 - 1) × 4° = 2°."
  },
  {
    "id": "rp-neet10-q048",
    "track": "NEET",
    "subject": "Physics",
    "chapterId": "neet-set10-48",
    "chapterName": "Dual Nature of Radiation and Matter",
    "ncertRef": "NCERT 2026-27 (Dual Nature of Radiation and Matter)",
    "yearTag": "NEET PYQ",
    "format": "MCQ",
    "difficulty": "Tough",
    "prompt": "In a photoelectric experiment, if the intensity of incident monochromatic light is doubled while keeping its frequency constant, what happens to the saturation photoelectric current and the stopping potential?",
    "options": [
      "Saturation current doubles, but stopping potential remains unchanged",
      "Both saturation current and stopping potential double",
      "Stopping potential doubles, but saturation current remains unchanged",
      "Neither saturation current nor stopping potential changes"
    ],
    "correctIndex": 0,
    "solutionSteps": [
      "Photoelectric current is directly proportional to the number of incident photons per second (intensity of light).",
      "Doubling intensity doubles the number of emitted photoelectrons, doubling saturation current.",
      "Stopping potential depends exclusively on the maximum kinetic energy of photoelectrons (eV₀ = hν - Φ), which depends only on frequency of light, not on intensity.",
      "Hence, stopping potential remains unchanged."
    ],
    "hinglishMentorNote": "Intensity badhane se sirf photonelectrons ki sankhya (Current) badhti hai! Electrons ki energy aur Stopping Potential frequency pe depend karte hain, intensity pe nahi. Isliye Option (A) bilkul sahi answer hai.",
    "shortcutTrick": "Intensity doubled => Current doubles; Stopping potential unchanged."
  },
  {
    "id": "rp-neet10-q049",
    "track": "NEET",
    "subject": "Physics",
    "chapterId": "neet-set10-49",
    "chapterName": "Atoms",
    "ncertRef": "NCERT 2026-27 (Atoms)",
    "yearTag": "NEET PYQ",
    "format": "MCQ",
    "difficulty": "Easy",
    "prompt": "The ratio of the kinetic energy to the total energy of an electron revolving in the nth Bohr orbit of a hydrogen atom is:",
    "options": [
      "-1",
      "+1",
      "+2",
      "-1/2"
    ],
    "correctIndex": 0,
    "solutionSteps": [
      "In Bohr model for hydrogen atom:",
      "Kinetic energy K = +e² / (8πε₀ r).",
      "Potential energy U = -e² / (4πε₀ r) = -2K.",
      "Total energy E = K + U = K - 2K = -K.",
      "Ratio K / E = K / (-K) = -1."
    ],
    "hinglishMentorNote": "Super Relation in Bohr Atom: K = -E, U = 2E = -2K. Isliye K / E = -1 hota hai! Isliye Option (A) bilkul sahi answer hai.",
    "shortcutTrick": "K = -E => K / E = -1."
  },
  {
    "id": "rp-neet10-q050",
    "track": "NEET",
    "subject": "Physics",
    "chapterId": "neet-set10-50",
    "chapterName": "Semiconductor Electronics",
    "ncertRef": "NCERT 2026-27 (Semiconductor Electronics)",
    "yearTag": "NEET PYQ",
    "format": "MCQ",
    "difficulty": "Moderate",
    "prompt": "In digital electronics, the logic gate that gives a LOW output (0) ONLY when both of its inputs are HIGH (1), and HIGH output (1) otherwise, is the:",
    "options": [
      "NAND gate",
      "NOR gate",
      "AND gate",
      "XOR gate"
    ],
    "correctIndex": 0,
    "solutionSteps": [
      "The Boolean expression for a NAND gate is: Y = (A · B)'.",
      "Truth table for NAND gate:",
      "A = 0, B = 0 => Y = 1.",
      "A = 0, B = 1 => Y = 1.",
      "A = 1, B = 0 => Y = 1.",
      "A = 1, B = 1 => Y = 0.",
      "Thus, output is 0 only when both inputs are 1. It is a universal logic gate."
    ],
    "hinglishMentorNote": "NAND gate (NOT + AND): Y = A · B ka bar. Jab dono inputs 1 hote hain tabhi output 0 hota hai, baaki sabhi cases mein output 1 hota hai! Isliye Option (A) bilkul sahi answer hai.",
    "shortcutTrick": "Output 0 only when both inputs 1 = NAND gate."
  },
  {
    "id": "rp-neet10-q051",
    "track": "NEET",
    "subject": "Chemistry",
    "chapterId": "neet-set10-51",
    "chapterName": "Some Basic Concepts of Chemistry",
    "ncertRef": "NCERT 2026-27 (Some Basic Concepts of Chemistry)",
    "yearTag": "NEET PYQ",
    "format": "MCQ",
    "difficulty": "Tough",
    "prompt": "When 1.0 g of magnesium is burnt with 0.56 g of oxygen in a closed vessel according to 2Mg + O₂ → 2MgO, which reactant is the limiting reagent?",
    "options": [
      "Oxygen (O₂)",
      "Magnesium (Mg)",
      "Both reactants are completely consumed",
      "Magnesium oxide (MgO)"
    ],
    "correctIndex": 0,
    "solutionSteps": [
      "Reaction: 2Mg + O₂ → 2MgO.",
      "Stoichiometric masses: 2 × 24 g = 48 g of Mg reacts with 32 g of O₂.",
      "For 1.0 g of Mg, required oxygen = (32 / 48) × 1.0 = 0.67 g of O₂.",
      "Available oxygen is only 0.56 g, which is less than 0.67 g required.",
      "Hence, Oxygen is the limiting reagent."
    ],
    "hinglishMentorNote": "Limiting reagent wo reactant hota hai jo pehle khatam ho jaye. Yahan 1 g Mg ke liye 0.67 g O₂ chahiye par available sirf 0.56 g hai, toh O₂ limiting reagent hai! Isliye Option (A) bilkul sahi answer hai.",
    "shortcutTrick": "Moles Mg = 1/24 = 0.0416; Moles O₂ = 0.56/32 = 0.0175. Ratio O₂/1 < Mg/2 => O₂ is limiting."
  },
  {
    "id": "rp-neet10-q052",
    "track": "NEET",
    "subject": "Chemistry",
    "chapterId": "neet-set10-52",
    "chapterName": "Structure of Atom",
    "ncertRef": "NCERT 2026-27 (Structure of Atom)",
    "yearTag": "NEET PYQ",
    "format": "MCQ",
    "difficulty": "Easy",
    "prompt": "According to Hund's Rule of Maximum Multiplicity, electron pairing in degenerate orbitals belonging to the same subshell cannot occur until:",
    "options": [
      "Each orbital in that subshell has received one electron with parallel spin",
      "The subshell is completely half-filled with anti-parallel spins",
      "All lower principal shells are filled",
      "An external magnetic field is applied"
    ],
    "correctIndex": 0,
    "solutionSteps": [
      "Hund's rule states that pairing of electrons in orbitals of equal energy (degenerate orbitals such as px, py, pz) takes place only after each degenerate orbital has been singly occupied with parallel spins.",
      "This minimizes inter-electronic repulsions and maximizes exchange energy stability."
    ],
    "hinglishMentorNote": "Hund's Rule: Pehle har degenerate orbital mein ek-ek electron aayega with parallel spin, uske baad hi pairing start hogi! Isliye Option (A) bilkul sahi answer hai.",
    "shortcutTrick": "Hund's Rule = Single occupancy with parallel spins before pairing."
  },
  {
    "id": "rp-neet10-q053",
    "track": "NEET",
    "subject": "Chemistry",
    "chapterId": "neet-set10-53",
    "chapterName": "Classification of Elements and Periodicity in Properties",
    "ncertRef": "NCERT 2026-27 (Classification of Elements and Periodicity in Properties)",
    "yearTag": "NEET PYQ",
    "format": "MCQ",
    "difficulty": "Moderate",
    "prompt": "Which of the following elements has the lowest first ionization enthalpy among the alkali metals (Group 1)?",
    "options": [
      "Cesium (Cs)",
      "Rubidium (Rb)",
      "Potassium (K)",
      "Sodium (Na)"
    ],
    "correctIndex": 0,
    "solutionSteps": [
      "Down Group 1 from Li to Cs, the principal quantum number increases and atomic radius increases markedly.",
      "The outer valence s-electron is shielded by progressively more inner electron shells from nuclear attraction.",
      "Consequently, effective nuclear charge on the valence electron decreases, and first ionization enthalpy decreases down the group.",
      "Cesium (Cs) has the lowest first ionization enthalpy (376 kJ/mol) among alkali metals."
    ],
    "hinglishMentorNote": "Group 1 mein neeche jaane par size badhta hai aur outer electron par grip weak hoti hai, isliye Cesium (Cs) ki first ionization energy sabse kam hoti hai! Isliye Option (A) bilkul sahi answer hai.",
    "shortcutTrick": "Lowest first IE in Group 1 = Cesium (Cs)."
  },
  {
    "id": "rp-neet10-q054",
    "track": "NEET",
    "subject": "Chemistry",
    "chapterId": "neet-set10-54",
    "chapterName": "Chemical Bonding and Molecular Structure",
    "ncertRef": "NCERT 2026-27 (Chemical Bonding and Molecular Structure)",
    "yearTag": "NEET PYQ",
    "format": "MCQ",
    "difficulty": "Tough",
    "prompt": "Although both NH₃ and NF₃ molecules possess pyramidal geometry with one lone pair on nitrogen, the dipole moment of NH₃ (1.47 D) is significantly greater than that of NF₃ (0.24 D) because:",
    "options": [
      "In NH₃ the orbital dipole of lone pair points in the same direction as N-H bond dipoles, whereas in NF₃ it opposes N-F bond dipoles",
      "Nitrogen is more electronegative than fluorine",
      "N-H bond is more polar than N-F bond",
      "NF₃ molecule is planar trigonal"
    ],
    "correctIndex": 0,
    "solutionSteps": [
      "In NH₃, nitrogen is more electronegative than hydrogen, so N-H bond dipoles point towards nitrogen (upwards). The lone pair orbital dipole also points upwards, reinforcing the net dipole moment.",
      "In NF₃, fluorine is more electronegative than nitrogen, so N-F bond dipoles point downwards away from nitrogen, opposing the upwards lone pair orbital dipole.",
      "Consequently, net dipole moment of NH₃ is much larger than NF₃."
    ],
    "hinglishMentorNote": "Classic NCERT Question: NH₃ mein bond dipoles aur lone pair dipole same direction mein judte hain, jabki NF₃ mein N-F dipoles lone pair ke opposite hote hain aur cancel karte hain! Isliye Option (A) bilkul sahi answer hai.",
    "shortcutTrick": "NH₃ dipoles reinforce lone pair; NF₃ dipoles oppose lone pair."
  },
  {
    "id": "rp-neet10-q055",
    "track": "NEET",
    "subject": "Chemistry",
    "chapterId": "neet-set10-55",
    "chapterName": "Chemical Thermodynamics",
    "ncertRef": "NCERT 2026-27 (Chemical Thermodynamics)",
    "yearTag": "NEET PYQ",
    "format": "MCQ",
    "difficulty": "Easy",
    "prompt": "Hess's Law of Constant Heat Summation is based directly on the thermodynamic fact that enthalpy (H) is a:",
    "options": [
      "State function",
      "Path function",
      "Extensive variable only",
      "Non-conservative property"
    ],
    "correctIndex": 0,
    "solutionSteps": [
      "Hess's law states that whether a chemical reaction takes place in one step or in several steps, the overall enthalpy change (ΔH) is exactly the same.",
      "This is because enthalpy is a state function: its change depends only on the initial and final states of the system and is independent of the reaction pathway."
    ],
    "hinglishMentorNote": "Hess's Law state function property par based hai: Enthalpy change sirf initial aur final state pe depend karta hai, raste (path) par nahi! Isliye Option (A) bilkul sahi answer hai.",
    "shortcutTrick": "Hess's Law holds because Enthalpy is a state function."
  },
  {
    "id": "rp-neet10-q056",
    "track": "NEET",
    "subject": "Chemistry",
    "chapterId": "neet-set10-56",
    "chapterName": "Equilibrium",
    "ncertRef": "NCERT 2026-27 (Equilibrium)",
    "yearTag": "NEET PYQ",
    "format": "MCQ",
    "difficulty": "Moderate",
    "prompt": "The suppression of the degree of dissociation of a weak acid (such as CH₃COOH) upon adding a strong electrolyte containing a common ion (such as CH₃COONa) is known as the:",
    "options": [
      "Common ion effect",
      "Buffer action",
      "Hydrolysis effect",
      "Inductive effect"
    ],
    "correctIndex": 0,
    "solutionSteps": [
      "Equilibrium of weak acid: CH₃COOH(aq) ⇌ CH₃COO⁻(aq) + H⁺(aq).",
      "When sodium acetate (CH₃COONa → CH₃COO⁻ + Na⁺) is added, the concentration of CH₃COO⁻ increases sharply.",
      "According to Le Chatelier's principle, the equilibrium shifts to the left, suppressing the ionization of acetic acid.",
      "This phenomenon is termed the common ion effect."
    ],
    "hinglishMentorNote": "Common ion add karne par equilibrium backward shift hota hai aur weak electrolyte ka dissociation dab jaata hai: Common Ion Effect! Isliye Option (A) bilkul sahi answer hai.",
    "shortcutTrick": "Suppression of dissociation by common ion = Common ion effect."
  },
  {
    "id": "rp-neet10-q057",
    "track": "NEET",
    "subject": "Chemistry",
    "chapterId": "neet-set10-57",
    "chapterName": "Redox Reactions",
    "ncertRef": "NCERT 2026-27 (Redox Reactions)",
    "yearTag": "NEET PYQ",
    "format": "MCQ",
    "difficulty": "Tough",
    "prompt": "In the chemical equation for the oxidation of iodide by permanganate in basic (faintly alkaline) medium: 2MnO₄⁻ + I⁻ + H₂O → 2MnO₂ + IO₃⁻ + 2OH⁻, the change in oxidation state of manganese is from:",
    "options": [
      "+7 to +4",
      "+7 to +2",
      "+7 to +6",
      "+6 to +4"
    ],
    "correctIndex": 0,
    "solutionSteps": [
      "In neutral or faintly alkaline medium, permanganate ion (MnO₄⁻) acts as an oxidizing agent and is reduced to manganese dioxide (MnO₂).",
      "Oxidation state of Mn in MnO₄⁻ is +7.",
      "Oxidation state of Mn in MnO₂ is +4.",
      "The change in oxidation state of manganese is from +7 to +4 (involving a transfer of 3 electrons)."
    ],
    "hinglishMentorNote": "KMnO₄ oxidation states: Acidic medium mein +7 se +2 (n=5); Faintly alkaline/neutral mein +7 se +4 (n=3); Strongly basic mein +7 se +6 (n=1)! Isliye Option (A) bilkul sahi answer hai.",
    "shortcutTrick": "Faintly alkaline KMnO₄: Mn⁺⁷ → Mn⁺⁴ (n = 3)."
  },
  {
    "id": "rp-neet10-q058",
    "track": "NEET",
    "subject": "Chemistry",
    "chapterId": "neet-set10-58",
    "chapterName": "Solutions",
    "ncertRef": "NCERT 2026-27 (Solutions)",
    "yearTag": "NEET PYQ",
    "format": "MCQ",
    "difficulty": "Easy",
    "prompt": "According to Henry's Law for the solubility of a gas in a liquid (p = K_H · x), the value of Henry's law constant K_H:",
    "options": [
      "Increases with increase in temperature, resulting in lower gas solubility",
      "Decreases with increase in temperature, resulting in higher gas solubility",
      "Is independent of temperature",
      "Is independent of the nature of the gas"
    ],
    "correctIndex": 0,
    "solutionSteps": [
      "Henry's law: p = K_H · x => mole fraction x = p / K_H.",
      "For a given partial pressure p, higher K_H means lower solubility (x).",
      "K_H values increase with increase in temperature for gases.",
      "Hence, gas solubility in liquids decreases as temperature rises (explaining why aquatic species are more comfortable in cold water)."
    ],
    "hinglishMentorNote": "NCERT Concept: Temperature badhne se K_H badhta hai aur gas ki solubility ghati hai! Cold water mein dissolved O₂ zyada hoti hai, isliye aquatic life cold water mein better survive karti hai. Isliye Option (A) bilkul sahi answer hai.",
    "shortcutTrick": "T increases => K_H increases => Gas solubility decreases."
  },
  {
    "id": "rp-neet10-q059",
    "track": "NEET",
    "subject": "Chemistry",
    "chapterId": "neet-set10-59",
    "chapterName": "Electrochemistry",
    "ncertRef": "NCERT 2026-27 (Electrochemistry)",
    "yearTag": "NEET PYQ",
    "format": "MCQ",
    "difficulty": "Moderate",
    "prompt": "For the cell reaction Zn(s) + Cu²⁺(aq) → Zn²⁺(aq) + Cu(s) having standard cell potential E°_cell = 1.10 V at 298 K, the cell potential E_cell when [Zn²⁺] = 0.1 M and [Cu²⁺] = 0.01 M is:",
    "options": [
      "1.07 V",
      "1.13 V",
      "1.10 V",
      "0.98 V"
    ],
    "correctIndex": 0,
    "solutionSteps": [
      "Nernst equation at 298 K: E_cell = E°_cell - (0.059 / n) · log₁₀(Q).",
      "Number of electrons transferred n = 2; reaction quotient Q = [Zn²⁺] / [Cu²⁺] = 0.1 / 0.01 = 10.",
      "E_cell = 1.10 - (0.059 / 2) · log₁₀(10) = 1.10 - 0.0295 × 1 = 1.0705 V ≈ 1.07 V."
    ],
    "hinglishMentorNote": "Nernst equation: E = E° - (0.059/2) log(Q). Q = 0.1/0.01 = 10, log(10)=1. E = 1.10 - 0.0295 = 1.07 V! Isliye Option (A) bilkul sahi answer hai.",
    "shortcutTrick": "E = 1.10 - 0.03(1) = 1.07 V."
  },
  {
    "id": "rp-neet10-q060",
    "track": "NEET",
    "subject": "Chemistry",
    "chapterId": "neet-set10-60",
    "chapterName": "Chemical Kinetics",
    "ncertRef": "NCERT 2026-27 (Chemical Kinetics)",
    "yearTag": "NEET PYQ",
    "format": "MCQ",
    "difficulty": "Tough",
    "prompt": "In a chemical reaction A → B, the rate of reaction quadruples when the temperature of the reaction mixture is increased by 20°C (from 293 K to 313 K). The temperature coefficient of this reaction is:",
    "options": [
      "2",
      "4",
      "3",
      "1.5"
    ],
    "correctIndex": 0,
    "solutionSteps": [
      "The temperature coefficient (μ) of a reaction is defined as the ratio of rate constants at two temperatures differing by 10°C: μ = k_(T + 10) / k_T.",
      "For a 20°C rise in temperature (two 10°C intervals): Rate₂ / Rate₁ = μ^(ΔT / 10) = μ^(20 / 10) = μ².",
      "Given Rate₂ / Rate₁ = 4.",
      "μ² = 4 => μ = 2."
    ],
    "hinglishMentorNote": "Temperature coefficient μ: Har 10°C rise par rate μ guna badhta hai. 20°C rise matlab μ² = 4 => μ = 2! Isliye Option (A) bilkul sahi answer hai.",
    "shortcutTrick": "μ^(20/10) = 4 => μ² = 4 => μ = 2."
  },
  {
    "id": "rp-neet10-q061",
    "track": "NEET",
    "subject": "Chemistry",
    "chapterId": "neet-set10-61",
    "chapterName": "The d- and f-Block Elements",
    "ncertRef": "NCERT 2026-27 (The d- and f-Block Elements)",
    "yearTag": "NEET PYQ",
    "format": "MCQ",
    "difficulty": "Easy",
    "prompt": "Which one of the following transition elements of the 3d-series does NOT exhibit variable oxidation states and displays only the +3 oxidation state in all its stable compounds?",
    "options": [
      "Scandium (Sc)",
      "Titanium (Ti)",
      "Vanadium (V)",
      "Manganese (Mn)"
    ],
    "correctIndex": 0,
    "solutionSteps": [
      "Scandium (atomic number 21) has ground state electronic configuration: [Ar] 3d¹ 4s².",
      "Loss of all three valence electrons (one 3d and two 4s) yields the highly stable inert gas core of Argon ([Ar] 3d⁰).",
      "Because of the large energy required to unpair or remove electrons from the noble gas core, Scandium does not exhibit lower oxidation states like +1 or +2 and shows exclusively +3 in its compounds.",
      "Zinc (3d¹⁰ 4s²) similarly shows only +2."
    ],
    "hinglishMentorNote": "3d series mein Scandium (Sc) sirf +3 show karta hai aur Zinc (Zn) sirf +2 show karta hai! Baaki saare transition elements variable oxidation states show karte hain. Isliye Option (A) bilkul sahi answer hai.",
    "shortcutTrick": "Single oxidation state in 3d series = Scandium (+3 only) & Zinc (+2 only)."
  },
  {
    "id": "rp-neet10-q062",
    "track": "NEET",
    "subject": "Chemistry",
    "chapterId": "neet-set10-62",
    "chapterName": "Coordination Compounds",
    "ncertRef": "NCERT 2026-27 (Coordination Compounds)",
    "yearTag": "NEET PYQ",
    "format": "MCQ",
    "difficulty": "Moderate",
    "prompt": "The enhanced thermodynamic stability of coordination complexes containing multidentate (chelating) ligands compared to analogous complexes with monodentate ligands is termed the:",
    "options": [
      "Chelate effect",
      "Trans effect",
      "Jahn-Teller effect",
      "Nephelauxetic effect"
    ],
    "correctIndex": 0,
    "solutionSteps": [
      "When a polydentate ligand binds to a central metal ion using two or more donor atoms to form a 5- or 6-membered ring, it forms a chelate complex.",
      "Chelated complexes are significantly more thermodynamically stable than non-chelated complexes with unidentate ligands (e.g., [Ni(en)₃]²⁺ is far more stable than [Ni(NH₃)₆]²⁺).",
      "This stabilization is driven by a large increase in entropy (ΔS > 0) when multiple unidentate ligands are displaced by one multidentate ligand.",
      "This phenomenon is the chelate effect."
    ],
    "hinglishMentorNote": "Chelating ligands ring banate hain aur unka entropy change (+ΔS) positive hone ki wajah se complex super-stable ho jata hai: Chelate Effect! Isliye Option (A) bilkul sahi answer hai.",
    "shortcutTrick": "Multidentate ring stability = Chelate effect (entropy driven)."
  },
  {
    "id": "rp-neet10-q063",
    "track": "NEET",
    "subject": "Chemistry",
    "chapterId": "neet-set10-63",
    "chapterName": "Haloalkanes and Haloarenes",
    "ncertRef": "NCERT 2026-27 (Haloalkanes and Haloarenes)",
    "yearTag": "NEET PYQ",
    "format": "MCQ",
    "difficulty": "Tough",
    "prompt": "The synthesis of alkyl iodides by the reaction of alkyl chlorides or bromides with sodium iodide (NaI) in dry acetone is named the:",
    "options": [
      "Finkelstein reaction",
      "Swarts reaction",
      "Wurtz reaction",
      "Frankland reaction"
    ],
    "correctIndex": 0,
    "solutionSteps": [
      "Finkelstein reaction is a halogen exchange reaction:",
      "R-X + NaI (in dry acetone) → R-I + NaX (where X = Cl, Br).",
      "NaCl and NaBr are insoluble in dry acetone and precipitate out, shifting the equilibrium in the forward direction according to Le Chatelier's principle."
    ],
    "hinglishMentorNote": "Alkyl iodide banane ka halogen exchange = Finkelstein Reaction (NaI in dry acetone)! Alkyl fluoride banane ke liye Swarts Reaction (AgF, Hg₂F₂) lagti hai. Isliye Option (A) bilkul sahi answer hai.",
    "shortcutTrick": "R-Cl/Br + NaI in acetone => R-I (Finkelstein reaction)."
  },
  {
    "id": "rp-neet10-q064",
    "track": "NEET",
    "subject": "Chemistry",
    "chapterId": "neet-set10-64",
    "chapterName": "Alcohols, Phenols and Ethers",
    "ncertRef": "NCERT 2026-27 (Alcohols, Phenols and Ethers)",
    "yearTag": "NEET PYQ",
    "format": "MCQ",
    "difficulty": "Easy",
    "prompt": "Lucas reagent, used to distinguish between primary (1°), secondary (2°), and tertiary (3°) alcohols, is a solution of:",
    "options": [
      "Anhydrous ZnCl₂ and concentrated HCl",
      "Hydrated ZnCl₂ and dilute HCl",
      "Concentrated H₂SO₄ and KMnO₄",
      "Anhydrous AlCl₃ and CH₃Cl"
    ],
    "correctIndex": 0,
    "solutionSteps": [
      "Lucas reagent is an equimolar mixture of concentrated hydrochloric acid and anhydrous zinc chloride (conc. HCl + anh. ZnCl₂).",
      "Tertiary alcohols react immediately producing turbidity.",
      "Secondary alcohols produce turbidity within 5 minutes.",
      "Primary alcohols do not produce turbidity at room temperature (turbidity appears only on heating)."
    ],
    "hinglishMentorNote": "Lucas Reagent = Conc. HCl + Anhydrous ZnCl₂! 3° alcohol instantly turbidity deta hai, 2° 5 minute mein, aur 1° room temp par turbidity nahi deta. Isliye Option (A) bilkul sahi answer hai.",
    "shortcutTrick": "Lucas reagent = Conc. HCl + Anhydrous ZnCl₂."
  },
  {
    "id": "rp-neet10-q065",
    "track": "NEET",
    "subject": "Chemistry",
    "chapterId": "neet-set10-65",
    "chapterName": "Aldehydes, Ketones and Carboxylic Acids",
    "ncertRef": "NCERT 2026-27 (Aldehydes, Ketones and Carboxylic Acids)",
    "yearTag": "NEET PYQ",
    "format": "MCQ",
    "difficulty": "Moderate",
    "prompt": "Acetaldehyde (CH₃CHO) reacts with dilute aqueous NaOH to form 3-hydroxybutanal (aldol), which upon heating eliminates water to form but-2-enal. This reaction is the:",
    "options": [
      "Aldol condensation",
      "Cannizzaro reaction",
      "Cross-Cannizzaro reaction",
      "Perkin reaction"
    ],
    "correctIndex": 0,
    "solutionSteps": [
      "Aldehydes and ketones having at least one α-hydrogen atom undergo condensation in the presence of dilute alkali.",
      "2 CH₃CHO + dil. NaOH ⇌ CH₃-CH(OH)-CH₂-CHO (3-hydroxybutanal, an aldol).",
      "On warming, it readily loses water to give the α,β-unsaturated aldehyde: CH₃-CH=CH-CHO (but-2-enal, crotonaldehyde).",
      "This sequence is known as Aldol condensation."
    ],
    "hinglishMentorNote": "Aldol condensation ke liye α-hydrogen zaroori hai! 2 molecules acetaldehyde dilute NaOH mein react karke pehle Aldol banate hain fir heat karne par But-2-enal banta hai. Isliye Option (A) bilkul sahi answer hai.",
    "shortcutTrick": "CH₃CHO + dil. NaOH => Aldol => But-2-enal (Aldol condensation)."
  },
  {
    "id": "rp-neet10-q066",
    "track": "NEET",
    "subject": "Chemistry",
    "chapterId": "neet-set10-66",
    "chapterName": "Amines",
    "ncertRef": "NCERT 2026-27 (Amines)",
    "yearTag": "NEET PYQ",
    "format": "MCQ",
    "difficulty": "Tough",
    "prompt": "Gabriel phthalimide synthesis is a premier laboratory method used specifically for the preparation of:",
    "options": [
      "Pure primary aliphatic amines",
      "Primary aromatic amines (such as aniline)",
      "Secondary amines",
      "Tertiary amines"
    ],
    "correctIndex": 0,
    "solutionSteps": [
      "Gabriel synthesis uses phthalimide treated with ethanolic KOH to form potassium phthalimide, which undergoes S_N2 attack by an alkyl halide to yield N-alkylphthalimide.",
      "Alkaline hydrolysis of N-alkylphthalimide yields a pure primary aliphatic amine (R-NH₂).",
      "Aromatic primary amines (like aniline) cannot be prepared by this method because aryl halides do not undergo nucleophilic substitution (S_N2) with the phthalimide anion."
    ],
    "hinglishMentorNote": "Gabriel Phthalimide method se sirf aur sirf 1° Aliphatic amines banti hain! Aniline (aromatic amine) isse nahi ban sakti kyunki aryl halide S_N2 nahi deta. Isliye Option (A) bilkul sahi answer hai.",
    "shortcutTrick": "Gabriel synthesis = Pure 1° aliphatic amines only."
  },
  {
    "id": "rp-neet10-q067",
    "track": "NEET",
    "subject": "Chemistry",
    "chapterId": "neet-set10-67",
    "chapterName": "Biomolecules",
    "ncertRef": "NCERT 2026-27 (Biomolecules)",
    "yearTag": "NEET PYQ",
    "format": "MCQ",
    "difficulty": "Easy",
    "prompt": "In the B-DNA double helix structure proposed by Watson and Crick, the complementary nitrogenous bases on opposite strands are held together by:",
    "options": [
      "Two hydrogen bonds between A and T, and three hydrogen bonds between G and C",
      "Three hydrogen bonds between A and T, and two hydrogen bonds between G and C",
      "Covalent phosphodiester bonds",
      "Hydrophobic stacking interactions only"
    ],
    "correctIndex": 0,
    "solutionSteps": [
      "In the Watson-Crick B-DNA double helix:",
      "Adenine pairs exclusively with Thymine via TWO hydrogen bonds (A = T).",
      "Guanine pairs exclusively with Cytosine via THREE hydrogen bonds (G ≡ C).",
      "This complementary base pairing ensures uniform diameter of the helix (2.0 nm)."
    ],
    "hinglishMentorNote": "Base pairing rule: A = T (2 H-bonds) aur G ≡ C (3 H-bonds)! G-C pair zyada strong hota hai kyunki usme 3 hydrogen bonds hote hain. Isliye Option (A) bilkul sahi answer hai.",
    "shortcutTrick": "A = T (2 H-bonds); G ≡ C (3 H-bonds)."
  },
  {
    "id": "rp-neet10-q068",
    "track": "NEET",
    "subject": "Chemistry",
    "chapterId": "neet-set10-68",
    "chapterName": "Some Basic Concepts of Chemistry",
    "ncertRef": "NCERT 2026-27 (Some Basic Concepts of Chemistry)",
    "yearTag": "NEET PYQ",
    "format": "MCQ",
    "difficulty": "Moderate",
    "prompt": "What is the mass of precipitate formed when 50 mL of 16.9% solution of AgNO₃ is mixed with 50 mL of 5.8% NaCl solution? (Ag = 107.8, N = 14, O = 16, Na = 23, Cl = 35.5)",
    "options": [
      "7.1 g",
      "14.2 g",
      "3.5 g",
      "28.4 g"
    ],
    "correctIndex": 0,
    "solutionSteps": [
      "Mass of AgNO₃ in 50 mL = (16.9 / 100) × 50 = 8.45 g.",
      "Molar mass of AgNO₃ = 107.8 + 14 + 48 = 169.8 g/mol.",
      "Moles of AgNO₃ = 8.45 / 169.8 ≈ 0.0497 mol.",
      "Mass of NaCl in 50 mL = (5.8 / 100) × 50 = 2.9 g.",
      "Molar mass of NaCl = 23 + 35.5 = 58.5 g/mol.",
      "Moles of NaCl = 2.9 / 58.5 ≈ 0.0496 mol.",
      "Reaction: AgNO₃ + NaCl → AgCl(s) + NaNO₃. Reactants are in 1:1 equimolar ratio (~0.0496 mol each).",
      "Moles of AgCl precipitate formed = 0.0496 mol.",
      "Mass of AgCl = 0.0496 mol × 143.3 g/mol ≈ 7.1 g."
    ],
    "hinglishMentorNote": "Ye limiting reagent aur mass percent ka classic question hai! Dono ke moles nikalo (~0.05 mol each). 1:1 reaction me 0.0496 mol AgCl banega. 0.0496 × 143.3 ≈ 7.1 g! Isliye Option (A) bilkul sahi answer hai.",
    "shortcutTrick": "Moles dono ke ~0.05 mol hain => AgCl = 0.05 × 143.3 ≈ 7.16 g => closest option 7.1 g."
  },
  {
    "id": "rp-neet10-q069",
    "track": "NEET",
    "subject": "Chemistry",
    "chapterId": "neet-set10-69",
    "chapterName": "Structure of Atom",
    "ncertRef": "NCERT 2026-27 (Structure of Atom)",
    "yearTag": "NEET PYQ",
    "format": "MCQ",
    "difficulty": "Tough",
    "prompt": "The orbital angular momentum L of an electron residing in a 3d orbital is given by the formula L = √[l(l + 1)] · ℏ as:",
    "options": [
      "√6 ℏ",
      "√2 ℏ",
      "2√3 ℏ",
      "√3 ℏ"
    ],
    "correctIndex": 0,
    "solutionSteps": [
      "Orbital angular momentum of an electron is: L = √[l(l + 1)] · (h / 2π) = √[l(l + 1)] · ℏ.",
      "For a d-orbital, azimuthal quantum number l = 2.",
      "L = √[2(2 + 1)] · ℏ = √[2 × 3] · ℏ = √6 ℏ."
    ],
    "hinglishMentorNote": "Orbital angular momentum = √[l(l+1)] ℏ. d-orbital ke liye l = 2, toh √[2(3)] ℏ = √6 ℏ! s ke liye 0, p ke liye √2 ℏ. Isliye Option (A) bilkul sahi answer hai.",
    "shortcutTrick": "For d-orbital (l=2) => L = √[2(3)] ℏ = √6 ℏ."
  },
  {
    "id": "rp-neet10-q070",
    "track": "NEET",
    "subject": "Chemistry",
    "chapterId": "neet-set10-70",
    "chapterName": "Chemical Bonding and Molecular Structure",
    "ncertRef": "NCERT 2026-27 (Chemical Bonding and Molecular Structure)",
    "yearTag": "NEET PYQ",
    "format": "MCQ",
    "difficulty": "Easy",
    "prompt": "Which one of the following triatomic species is linear in shape according to VSEPR theory?",
    "options": [
      "BeCl₂ (gaseous)",
      "H₂O",
      "SO₂",
      "NO₂⁻"
    ],
    "correctIndex": 0,
    "solutionSteps": [
      "In gaseous BeCl₂, Be has 2 valence electrons forming 2 bond pairs with Cl; lone pairs = 0.",
      "Steric number = 2 => sp hybridisation, bond angle = 180° (linear).",
      "H₂O has 2 BP + 2 LP (bent, 104.5°).",
      "SO₂ has 2 BP + 1 LP (bent, 119.5°).",
      "NO₂⁻ has 2 BP + 1 LP (bent)."
    ],
    "hinglishMentorNote": "BeCl₂ mein central Be atom ke paas sirf 2 bond pairs hote hain aur zero lone pairs (sp hybridised), isliye shape bilkul LINEAR (180°) hoti hai! Isliye Option (A) bilkul sahi answer hai.",
    "shortcutTrick": "BeCl₂: 2 BP + 0 LP => sp => Linear."
  },
  {
    "id": "rp-neet10-q071",
    "track": "NEET",
    "subject": "Chemistry",
    "chapterId": "neet-set10-71",
    "chapterName": "Chemical Thermodynamics",
    "ncertRef": "NCERT 2026-27 (Chemical Thermodynamics)",
    "yearTag": "NEET PYQ",
    "format": "MCQ",
    "difficulty": "Moderate",
    "prompt": "In an isolated thermodynamic system (such as an ideal insulated thermos flask), which of the following statements is unconditionally true?",
    "options": [
      "Neither matter nor energy can be exchanged with surroundings (q = 0, w = 0, ΔU = 0)",
      "Only energy can be exchanged, but not matter",
      "Both matter and energy are freely exchanged",
      "Temperature must remain at absolute zero"
    ],
    "correctIndex": 0,
    "solutionSteps": [
      "In an isolated system, there is no boundary interaction with the surroundings.",
      "Neither mass nor energy (heat or work) crosses the boundary: q = 0 and w = 0.",
      "From the first law of thermodynamics: ΔU = q + w = 0.",
      "The internal energy of an isolated system remains constant."
    ],
    "hinglishMentorNote": "Isolated system mein na toh matter bahar ja sakta hai aur na hi heat/energy (q=0, w=0, ΔU=0)! Closed system mein sirf energy exchange hoti hai. Isliye Option (A) bilkul sahi answer hai.",
    "shortcutTrick": "Isolated system: No exchange of matter or energy (ΔU = 0)."
  },
  {
    "id": "rp-neet10-q072",
    "track": "NEET",
    "subject": "Chemistry",
    "chapterId": "neet-set10-72",
    "chapterName": "Equilibrium",
    "ncertRef": "NCERT 2026-27 (Equilibrium)",
    "yearTag": "NEET PYQ",
    "format": "MCQ",
    "difficulty": "Tough",
    "prompt": "What is the conjugate base of the bicarbonate amphiprotic anion (HCO₃⁻)?",
    "options": [
      "CO₃²⁻",
      "H₂CO₃",
      "CO₂",
      "OH⁻"
    ],
    "correctIndex": 0,
    "solutionSteps": [
      "According to Brønsted-Lowry acid-base theory:",
      "A conjugate base is formed when an acid donates a proton (H⁺).",
      "HCO₃⁻ → H⁺ + CO₃²⁻.",
      "Hence, carbonate ion (CO₃²⁻) is the conjugate base of bicarbonate.",
      "H₂CO₃ is the conjugate acid of bicarbonate (formed by accepting H⁺)."
    ],
    "hinglishMentorNote": "Conjugate base nikalne ke liye ek H⁺ nikaal do: HCO₃⁻ minus H⁺ = CO₃²⁻! Conjugate acid ke liye ek H⁺ add karo: HCO₃⁻ + H⁺ = H₂CO₃. Isliye Option (A) bilkul sahi answer hai.",
    "shortcutTrick": "Conjugate base of HCO₃⁻ = CO₃²⁻ (lost H⁺)."
  },
  {
    "id": "rp-neet10-q073",
    "track": "NEET",
    "subject": "Chemistry",
    "chapterId": "neet-set10-73",
    "chapterName": "Solutions",
    "ncertRef": "NCERT 2026-27 (Solutions)",
    "yearTag": "NEET PYQ",
    "format": "MCQ",
    "difficulty": "Easy",
    "prompt": "The van 't Hoff factor i for a dilute aqueous solution of potassium ferrocyanide, K₄[Fe(CN)₆], assuming complete (100%) dissociation, is:",
    "options": [
      "5",
      "4",
      "6",
      "1"
    ],
    "correctIndex": 0,
    "solutionSteps": [
      "Dissociation equation: K₄[Fe(CN)₆] → 4 K⁺ + [Fe(CN)₆]⁴⁻.",
      "One formula unit produces 4 potassium cations and 1 complex ferrocyanide anion.",
      "Total number of ions n = 4 + 1 = 5.",
      "For 100% dissociation (α = 1): i = 1 + (n - 1)α = 1 + (5 - 1)(1) = 5."
    ],
    "hinglishMentorNote": "K₄[Fe(CN)₆] paani mein 4 K⁺ aur 1 [Fe(CN)₆]⁴⁻ ion deta hai, total 5 ions bante hain. Complete dissociation par i = 5! Isliye Option (A) bilkul sahi answer hai.",
    "shortcutTrick": "K₄[Fe(CN)₆] => 4 K⁺ + 1 complex ion => i = 5."
  },
  {
    "id": "rp-neet10-q074",
    "track": "NEET",
    "subject": "Chemistry",
    "chapterId": "neet-set10-74",
    "chapterName": "Chemical Kinetics",
    "ncertRef": "NCERT 2026-27 (Chemical Kinetics)",
    "yearTag": "NEET PYQ",
    "format": "MCQ",
    "difficulty": "Moderate",
    "prompt": "A first-order chemical reaction takes 40 minutes for 75% decomposition of the reactant. The half-life period (t₁/₂) of this reaction is:",
    "options": [
      "20 minutes",
      "10 minutes",
      "30 minutes",
      "25 minutes"
    ],
    "correctIndex": 0,
    "solutionSteps": [
      "In a first-order reaction, the time required for 75% completion corresponds exactly to two half-lives (t_75% = 2 · t_50%):",
      "After 1 half-life (t₁/₂), 50% reactant remains.",
      "After 2 half-lives (2 · t₁/₂), 25% reactant remains (75% decomposed).",
      "Given t_75% = 40 minutes.",
      "t₁/₂ = 40 / 2 = 20 minutes."
    ],
    "hinglishMentorNote": "First order reaction trick: 75% complete hone mein exactly 2 half-lives lagti hain! t_75% = 2 × t_50%. Agar t_75% = 40 min hai toh t_1/2 = 20 min! Isliye Option (A) bilkul sahi answer hai.",
    "shortcutTrick": "t_1/2 = t_75% / 2 = 40 / 2 = 20 min."
  },
  {
    "id": "rp-neet10-q075",
    "track": "NEET",
    "subject": "Chemistry",
    "chapterId": "neet-set10-75",
    "chapterName": "The d- and f-Block Elements",
    "ncertRef": "NCERT 2026-27 (The d- and f-Block Elements)",
    "yearTag": "NEET PYQ",
    "format": "MCQ",
    "difficulty": "Tough",
    "prompt": "Transition metals readily form interstitial compounds by trapping small non-metal atoms (such as H, C, or N) in their crystal lattices. These interstitial compounds are characterized by being:",
    "options": [
      "Very hard, having higher melting points than pure metals, and retaining metallic conductivity",
      "Soft, ductile, and having low melting points",
      "Extremely reactive chemically and easily oxidised",
      "Electrical insulators"
    ],
    "correctIndex": 0,
    "solutionSteps": [
      "Interstitial compounds are formed when small atoms like H, C, or N are trapped inside the interstitial spaces of transition metal lattices (e.g., TiC, Fe₃H, Mn₄N).",
      "Their key characteristic properties are:",
      "1. They have very high melting points, higher than those of pure parent metals.",
      "2. They are extremely hard (some borides approach diamond in hardness).",
      "3. They retain metallic electrical and thermal conductivity.",
      "4. They are chemically inert."
    ],
    "hinglishMentorNote": "NCERT Highlight: Interstitial compounds bohot hard hote hain, high melting point rakhte hain, metallic conductivity retain karte hain aur chemically inert hote hain! Isliye Option (A) bilkul sahi answer hai.",
    "shortcutTrick": "Interstitial compounds = High MP, very hard, retain metallic conductivity."
  },
  {
    "id": "rp-neet10-q076",
    "track": "NEET",
    "subject": "Chemistry",
    "chapterId": "neet-set10-76",
    "chapterName": "Coordination Compounds",
    "ncertRef": "NCERT 2026-27 (Coordination Compounds)",
    "yearTag": "NEET PYQ",
    "format": "MCQ",
    "difficulty": "Easy",
    "prompt": "The square planar complex [Pt(NH₃)₂Cl₂] exists as two geometrical isomers; the cis-isomer is widely used in medicine as an effective anticancer drug under the name:",
    "options": [
      "Cisplatin",
      "Carboplatin",
      "Transplatin",
      "Oxaliplatin"
    ],
    "correctIndex": 0,
    "solutionSteps": [
      "[Pt(NH₃)₂Cl₂] is a square planar d⁸ platinum(II) complex.",
      "It displays geometrical isomerism: cis-isomer (both Cl on same side) and trans-isomer (Cl on opposite sides).",
      "The cis-isomer, cis-[Pt(NH₃)₂Cl₂], known commercially as cisplatin, binds to DNA crosslinking purine bases and is widely used in chemotherapy to treat testicular and ovarian cancers."
    ],
    "hinglishMentorNote": "Anticancer drug Cisplatin = cis-[Pt(NH₃)₂Cl₂]! Square planar geometry mein geometrical isomerism show karta hai. Isliye Option (A) bilkul sahi answer hai.",
    "shortcutTrick": "Anticancer drug = Cisplatin (cis-[Pt(NH₃)₂Cl₂])."
  },
  {
    "id": "rp-neet10-q077",
    "track": "NEET",
    "subject": "Chemistry",
    "chapterId": "neet-set10-77",
    "chapterName": "Haloalkanes and Haloarenes",
    "ncertRef": "NCERT 2026-27 (Haloalkanes and Haloarenes)",
    "yearTag": "NEET PYQ",
    "format": "MCQ",
    "difficulty": "Moderate",
    "prompt": "The synthesis of alkyl fluorides by heating an alkyl chloride or bromide with a heavy metallic fluoride (such as AgF, Hg₂F₂, CoF₃, or SbF₃) is known as the:",
    "options": [
      "Swarts reaction",
      "Finkelstein reaction",
      "Wurtz-Fittig reaction",
      "Hunsdiecker reaction"
    ],
    "correctIndex": 0,
    "solutionSteps": [
      "The preparation of alkyl fluorides is best achieved by heating an alkyl chloride or bromide in the presence of a metallic fluoride such as AgF, Hg₂F₂, CoF₃, or SbF₃:",
      "CH₃-Br + AgF → CH₃-F + AgBr.",
      "This reaction is named the Swarts reaction."
    ],
    "hinglishMentorNote": "Alkyl Fluoride banane ke liye Swarts Reaction use hoti hai (AgF, Hg₂F₂)! Finkelstein se Alkyl Iodide banta hai. Isliye Option (A) bilkul sahi answer hai.",
    "shortcutTrick": "Alkyl fluoride synthesis with AgF = Swarts reaction."
  },
  {
    "id": "rp-neet10-q078",
    "track": "NEET",
    "subject": "Chemistry",
    "chapterId": "neet-set10-78",
    "chapterName": "Alcohols, Phenols and Ethers",
    "ncertRef": "NCERT 2026-27 (Alcohols, Phenols and Ethers)",
    "yearTag": "NEET PYQ",
    "format": "MCQ",
    "difficulty": "Tough",
    "prompt": "When anisole (methoxybenzene, C₆H₅-O-CH₃) is cleaved by heating with concentrated hydroiodic acid (HI) at 373 K, the major organic products obtained are:",
    "options": [
      "Phenol and iodomethane (CH₃I)",
      "Iodobenzene and methanol",
      "Phenol and methanol",
      "Iodobenzene and iodomethane"
    ],
    "correctIndex": 0,
    "solutionSteps": [
      "When anisole is protonated by HI, an oxonium ion [C₆H₅-O⁺(H)-CH₃] is formed.",
      "The bond between phenyl carbon and oxygen (C_aromatic - O) possesses partial double bond character due to resonance and is very strong.",
      "The bond between methyl carbon and oxygen (C_alkyl - O) is weaker.",
      "The iodide ion (I⁻) nucleophile attacks the less hindered methyl carbon via S_N2 mechanism, displacing phenol and yielding CH₃I."
    ],
    "hinglishMentorNote": "Anisole + HI cleavage: Benzene-Oxygen bond resonance ki wajah se toot nahi sakta! Isliye CH₃ pe attack hota hai aur Phenol + CH₃I banta hai. Kabhi Iodobenzene mat tick karna! Isliye Option (A) bilkul sahi answer hai.",
    "shortcutTrick": "Anisole + HI => Phenol + CH₃I (Iodide attacks methyl)."
  },
  {
    "id": "rp-neet10-q079",
    "track": "NEET",
    "subject": "Chemistry",
    "chapterId": "neet-set10-79",
    "chapterName": "Aldehydes, Ketones and Carboxylic Acids",
    "ncertRef": "NCERT 2026-27 (Aldehydes, Ketones and Carboxylic Acids)",
    "yearTag": "NEET PYQ",
    "format": "MCQ",
    "difficulty": "Easy",
    "prompt": "The catalytic reduction of an acyl chloride (acid chloride) to an aldehyde by hydrogen over palladium poisoned with barium sulfate (Pd-BaSO₄) is known as:",
    "options": [
      "Rosenmund reduction",
      "Stephen reduction",
      "Clemmensen reduction",
      "Etard reaction"
    ],
    "correctIndex": 0,
    "solutionSteps": [
      "Acyl chlorides are hydrogenated over a catalyst, palladium on barium sulfate (Pd-BaSO₄, partially poisoned with quinoline or sulfur to prevent over-reduction to alcohols):",
      "R-COCl + H₂ (Pd/BaSO₄) → R-CHO + HCl.",
      "This reaction is named the Rosenmund reduction."
    ],
    "hinglishMentorNote": "Acid chloride (R-COCl) se Aldehyde (R-CHO) banane ke liye H₂ / Pd-BaSO₄ = Rosenmund Reduction! BaSO₄ catalyst poison ka kaam karta hai. Isliye Option (A) bilkul sahi answer hai.",
    "shortcutTrick": "R-COCl + H₂ / Pd-BaSO₄ => R-CHO (Rosenmund reduction)."
  },
  {
    "id": "rp-neet10-q080",
    "track": "NEET",
    "subject": "Chemistry",
    "chapterId": "neet-set10-80",
    "chapterName": "Aldehydes, Ketones and Carboxylic Acids",
    "ncertRef": "NCERT 2026-27 (Aldehydes, Ketones and Carboxylic Acids)",
    "yearTag": "NEET PYQ",
    "format": "MCQ",
    "difficulty": "Moderate",
    "prompt": "The specific reagent combination utilized in the Stephen reaction for the reduction of an alkyl or aryl nitrile (R-C≡N) to an aldimine hydrochloride, which on subsequent steam hydrolysis yields an aldehyde, is:",
    "options": [
      "Stannous chloride and concentrated hydrochloric acid (SnCl₂ + conc. HCl)",
      "Lithium aluminium hydride (LiAlH₄) in dry ether",
      "Sodium borohydride (NaBH₄) in ethanol",
      "Diisobutylaluminium hydride (DIBAL-H) in dry ether"
    ],
    "correctIndex": 0,
    "solutionSteps": [
      "In the Stephen reduction:",
      "R-C≡N + SnCl₂ + 2HCl → R-CH=NH·HCl (aldimine hydrochloride).",
      "Subsequent hydrolysis with warm water yields the aldehyde:",
      "R-CH=NH·HCl + H₂O → R-CHO + NH₄Cl.",
      "The reagent combination is SnCl₂ + HCl."
    ],
    "hinglishMentorNote": "Stephen Reaction: Nitrile (-C≡N) ko aldehyde (-CHO) banane ke liye SnCl₂ + HCl use hota hai! Isliye Option (A) bilkul sahi answer hai.",
    "shortcutTrick": "R-CN + SnCl₂/HCl => R-CHO (Stephen reaction)."
  },
  {
    "id": "rp-neet10-q081",
    "track": "NEET",
    "subject": "Chemistry",
    "chapterId": "neet-set10-81",
    "chapterName": "Biomolecules",
    "ncertRef": "NCERT 2026-27 (Biomolecules)",
    "yearTag": "NEET PYQ",
    "format": "MCQ",
    "difficulty": "Tough",
    "prompt": "The deficiency of which vitamin in the human diet causes xerophthalmia (hardening of cornea) and night blindness?",
    "options": [
      "Vitamin A (Retinol)",
      "Vitamin D (Calciferol)",
      "Vitamin C (Ascorbic acid)",
      "Vitamin K (Phylloquinone)"
    ],
    "correctIndex": 0,
    "solutionSteps": [
      "Vitamin A is essential for the regeneration of rhodopsin (visual purple in retina) and maintenance of epithelial tissues.",
      "Deficiency of Vitamin A leads to night blindness (nyctalopia) and xerophthalmia (keratinization and dryness of cornea and conjunctiva).",
      "Vitamin D deficiency causes rickets; Vitamin C causes scurvy."
    ],
    "hinglishMentorNote": "Vitamin A ki kami se Night blindness aur Xerophthalmia (aankhon ki dry cornea) hota hai! Isliye Option (A) bilkul sahi answer hai.",
    "shortcutTrick": "Night blindness & Xerophthalmia = Vitamin A deficiency."
  },
  {
    "id": "rp-neet10-q082",
    "track": "NEET",
    "subject": "Chemistry",
    "chapterId": "neet-set10-82",
    "chapterName": "Classification of Elements and Periodicity in Properties",
    "ncertRef": "NCERT 2026-27 (Classification of Elements and Periodicity in Properties)",
    "yearTag": "NEET PYQ",
    "format": "MCQ",
    "difficulty": "Easy",
    "prompt": "Across a period from left to right in the modern periodic table, atomic radii generally decrease because:",
    "options": [
      "Effective nuclear charge increases while electrons are added to the same valence shell",
      "Principal quantum number n increases",
      "Shielding effect increases markedly",
      "Electron repulsions overcome nuclear charge"
    ],
    "correctIndex": 0,
    "solutionSteps": [
      "Across a period, nuclear charge (Z) increases by one unit for each successive element, but the added electron enters the same valence shell.",
      "Electrons in the same shell do not shield each other effectively from the nucleus.",
      "Consequently, effective nuclear charge (Z_eff) increases steadily, pulling the electron cloud closer to the nucleus and decreasing atomic radius."
    ],
    "hinglishMentorNote": "Period mein left to right jaane par n same rehta hai par Z_eff badh jata hai, jisse electron cloud andar khinch jata hai aur atomic size chhota ho jata hai! Isliye Option (A) bilkul sahi answer hai.",
    "shortcutTrick": "Left to right across period => Z_eff increases => atomic radius decreases."
  },
  {
    "id": "rp-neet10-q083",
    "track": "NEET",
    "subject": "Chemistry",
    "chapterId": "neet-set10-83",
    "chapterName": "Chemical Bonding and Molecular Structure",
    "ncertRef": "NCERT 2026-27 (Chemical Bonding and Molecular Structure)",
    "yearTag": "NEET PYQ",
    "format": "MCQ",
    "difficulty": "Moderate",
    "prompt": "The total number of lone pairs of electrons located on the central iodine atom in the triiodide anion (I₃⁻) according to VSEPR theory is:",
    "options": [
      "3 lone pairs",
      "2 lone pairs",
      "1 lone pair",
      "0 lone pairs"
    ],
    "correctIndex": 0,
    "solutionSteps": [
      "In the triiodide anion I₃⁻ (which can be viewed as I⁻ acting as a Lewis base to I₂):",
      "Central iodine atom has 7 valence electrons + 1 negative charge = 8 electrons.",
      "It forms 2 single covalent bonds with the two terminal iodine atoms (using 2 electrons).",
      "Remaining electrons = 8 - 2 = 6 electrons, forming 3 lone pairs.",
      "Steric number = 2 bond pairs + 3 lone pairs = 5 (sp³d hybridisation).",
      "The three lone pairs occupy equatorial positions, resulting in a strictly linear molecular geometry."
    ],
    "hinglishMentorNote": "I₃⁻ ion: Central iodine par 2 bond pairs aur 3 lone pairs (sp³d) hote hain! 3 lone pairs equatorial triangle banate hain aur shape linear hoti hai. Isliye Option (A) bilkul sahi answer hai.",
    "shortcutTrick": "I₃⁻ central atom: 2 BP + 3 LP => sp³d (Linear)."
  },
  {
    "id": "rp-neet10-q084",
    "track": "NEET",
    "subject": "Chemistry",
    "chapterId": "neet-set10-84",
    "chapterName": "Equilibrium",
    "ncertRef": "NCERT 2026-27 (Equilibrium)",
    "yearTag": "NEET PYQ",
    "format": "MCQ",
    "difficulty": "Tough",
    "prompt": "What is the pH of a 1.0 × 10⁻⁸ M aqueous solution of hydrochloric acid (HCl) at 298 K, taking into account the self-ionization of water?",
    "options": [
      "Between 6.95 and 7.00 (approx. 6.96)",
      "8.00",
      "7.00",
      "6.00"
    ],
    "correctIndex": 0,
    "solutionSteps": [
      "In an extremely dilute acid solution, H⁺ contributed by auto-ionization of water cannot be neglected.",
      "Total [H⁺] = [H⁺]_acid + [H⁺]_water = 10⁻⁸ + x.",
      "K_w = [H⁺][OH⁻] = (10⁻⁸ + x)(x) = 1.0 × 10⁻¹⁴.",
      "Solving gives x ≈ 0.95 × 10⁻⁷ M, so total [H⁺] ≈ 1.05 × 10⁻⁷ M.",
      "pH = -log₁₀(1.05 × 10⁻⁷) ≈ 6.96 (slightly acidic, never basic > 7 for an acid!)."
    ],
    "hinglishMentorNote": "NEET Ka Classic Trap: 10⁻⁸ M HCl ka pH 8 nahi ho sakta (acid kabhi basic nahi ho sakta)! Paani ka H⁺ (10⁻⁷) add hoke pH lagbhag 6.96 aata hai. Isliye Option (A) bilkul sahi answer hai.",
    "shortcutTrick": "10⁻⁸ M HCl => pH ≈ 6.96 (slightly less than 7)."
  },
  {
    "id": "rp-neet10-q085",
    "track": "NEET",
    "subject": "Chemistry",
    "chapterId": "neet-set10-85",
    "chapterName": "Amines",
    "ncertRef": "NCERT 2026-27 (Amines)",
    "yearTag": "NEET PYQ",
    "format": "MCQ",
    "difficulty": "Easy",
    "prompt": "The correct decreasing order of basic strength of ethyl-substituted aliphatic amines in aqueous medium is:",
    "options": [
      "(C₂H₅)₂NH > (C₂H₅)₃N > C₂H₅NH₂ > NH₃ (2° > 3° > 1° > NH₃)",
      "(C₂H₅)₂NH > C₂H₅NH₂ > (C₂H₅)₃N > NH₃ (2° > 1° > 3° > NH₃)",
      "(C₂H₅)₃N > (C₂H₅)₂NH > C₂H₅NH₂ > NH₃",
      "C₂H₅NH₂ > (C₂H₅)₂NH > (C₂H₅)₃N > NH₃"
    ],
    "correctIndex": 0,
    "solutionSteps": [
      "In aqueous medium, basicity of aliphatic amines depends on inductive effect (+I), steric hindrance, and hydration of the conjugate cation.",
      "For ethyl-substituted amines, steric hindrance is moderate and inductive effect is strong, establishing the order: Secondary (2°) > Tertiary (3°) > Primary (1°) > NH₃ (the 231 rule).",
      "For methyl amines, smaller size makes the order 213 (2° > 1° > 3°)."
    ],
    "hinglishMentorNote": "NEET Golden Rule: Ethyl amines ke liye '231' order chalta hai: (Et)₂NH > (Et)₃N > EtNH₂ > NH₃! Methyl ke liye '213' hota hai. Isliye Option (A) bilkul sahi answer hai.",
    "shortcutTrick": "Ethyl amines basicity = 2° > 3° > 1° > NH₃ (231 rule)."
  },
  {
    "id": "rp-neet10-q086",
    "track": "NEET",
    "subject": "Chemistry",
    "chapterId": "neet-set10-86",
    "chapterName": "Structure of Atom",
    "ncertRef": "NCERT 2026-27 (Structure of Atom)",
    "yearTag": "NEET PYQ",
    "format": "MCQ",
    "difficulty": "Moderate",
    "prompt": "The maximum number of electrons in an atom that can share the quantum numbers n = 4 and m_s = +1/2 is:",
    "options": [
      "16",
      "32",
      "8",
      "4"
    ],
    "correctIndex": 0,
    "solutionSteps": [
      "Total number of orbitals in the nth shell is n².",
      "For n = 4, total number of orbitals = (4)² = 16 orbitals.",
      "Each orbital can accommodate at most one electron with spin quantum number m_s = +1/2.",
      "Hence, exactly 16 electrons can share the quantum numbers n = 4 and m_s = +1/2.",
      "(Total electrons in n = 4 is 2n² = 32, half have m_s = +1/2 and half have m_s = -1/2)."
    ],
    "hinglishMentorNote": "n = 4 mein total 2n² = 32 electrons hote hain. Aadhe electrons (+1/2) spin ke honge aur aadhe (-1/2) ke, toh 32 / 2 = 16 electrons! Isliye Option (A) bilkul sahi answer hai.",
    "shortcutTrick": "Total with specific spin = n² = 4² = 16."
  },
  {
    "id": "rp-neet10-q087",
    "track": "NEET",
    "subject": "Chemistry",
    "chapterId": "neet-set10-87",
    "chapterName": "Classification of Elements and Periodicity in Properties",
    "ncertRef": "NCERT 2026-27 (Classification of Elements and Periodicity in Properties)",
    "yearTag": "NEET PYQ",
    "format": "MCQ",
    "difficulty": "Tough",
    "prompt": "Which pair of elements demonstrates the classic 'diagonal relationship' in the periodic table?",
    "options": [
      "Lithium (Li) and Magnesium (Mg)",
      "Lithium (Li) and Sodium (Na)",
      "Beryllium (Be) and Calcium (Ca)",
      "Boron (B) and Phosphorus (P)"
    ],
    "correctIndex": 0,
    "solutionSteps": [
      "Diagonal relationship refers to similarities in chemical properties between diagonally adjacent elements of the second and third periods.",
      "Classic diagonal pairs are: Lithium (Group 1) and Magnesium (Group 2); Beryllium (Group 2) and Aluminium (Group 13); Boron (Group 13) and Silicon (Group 14).",
      "Li and Mg have similar atomic and ionic radii, form nitrates that decompose to oxides, and form predominantly covalent organometallic compounds."
    ],
    "hinglishMentorNote": "Diagonal relationship pairs: Li-Mg, Be-Al, B-Si! Inka size aur polarising power similar hota hai. Isliye Option (A) bilkul sahi answer hai.",
    "shortcutTrick": "Diagonal pairs: Li & Mg, Be & Al, B & Si."
  },
  {
    "id": "rp-neet10-q088",
    "track": "NEET",
    "subject": "Chemistry",
    "chapterId": "neet-set10-88",
    "chapterName": "Chemical Bonding and Molecular Structure",
    "ncertRef": "NCERT 2026-27 (Chemical Bonding and Molecular Structure)",
    "yearTag": "NEET PYQ",
    "format": "MCQ",
    "difficulty": "Easy",
    "prompt": "In which of the following molecules is the central atom sp³d² hybridised with an octahedral electron geometry and a square planar molecular shape?",
    "options": [
      "Xenon tetrafluoride (XeF₄)",
      "Sulfur hexafluoride (SF₆)",
      "Phosphorus pentachloride (PCl₅)",
      "Bromine pentafluoride (BrF₅)"
    ],
    "correctIndex": 0,
    "solutionSteps": [
      "In XeF₄, xenon has 8 valence electrons. It forms 4 bond pairs with F and has 2 lone pairs.",
      "Steric number = 4 + 2 = 6, corresponding to sp³d² hybridisation with octahedral geometry.",
      "The two lone pairs occupy trans positions above and below the plane, resulting in a square planar molecular shape."
    ],
    "hinglishMentorNote": "XeF₄: 4 BP + 2 LP = 6 (sp³d²). Lone pairs trans position lete hain, shape SQUARE PLANAR ban jati hai! Isliye Option (A) bilkul sahi answer hai.",
    "shortcutTrick": "4 BP + 2 LP => sp³d² => Square planar (XeF₄)."
  },
  {
    "id": "rp-neet10-q089",
    "track": "NEET",
    "subject": "Chemistry",
    "chapterId": "neet-set10-89",
    "chapterName": "Chemical Thermodynamics",
    "ncertRef": "NCERT 2026-27 (Chemical Thermodynamics)",
    "yearTag": "NEET PYQ",
    "format": "MCQ",
    "difficulty": "Moderate",
    "prompt": "An ideal gas expands isothermally and reversibly from 2.0 L to 20.0 L at 300 K. The change in internal energy (ΔU) of the gas in this process is:",
    "options": [
      "Zero",
      "+2.303 R T",
      "-2.303 R T",
      "+18 J"
    ],
    "correctIndex": 0,
    "solutionSteps": [
      "For an ideal gas, internal energy U depends solely on temperature: U = f(T).",
      "In any isothermal process, temperature remains constant (ΔT = 0).",
      "Therefore, the change in internal energy is strictly zero: ΔU = n · C_v · ΔT = 0.",
      "From first law, q = -w = 2.303 n R T log(V₂/V₁)."
    ],
    "hinglishMentorNote": "Ideal gas ke liye isothermal process mein temperature constant hota hai, isliye ΔU = 0 aur ΔH = 0 hamesha ZERO hota hai! Isliye Option (A) bilkul sahi answer hai.",
    "shortcutTrick": "Ideal gas isothermal => ΔU = 0."
  },
  {
    "id": "rp-neet10-q090",
    "track": "NEET",
    "subject": "Chemistry",
    "chapterId": "neet-set10-90",
    "chapterName": "Solutions",
    "ncertRef": "NCERT 2026-27 (Solutions)",
    "yearTag": "NEET PYQ",
    "format": "MCQ",
    "difficulty": "Tough",
    "prompt": "Which of the following 0.1 M aqueous solutions exhibits the lowest freezing point (maximum depression in freezing point)?",
    "options": [
      "0.1 M Al₂(SO₄)₃",
      "0.1 M BaCl₂",
      "0.1 M NaCl",
      "0.1 M Glucose"
    ],
    "correctIndex": 0,
    "solutionSteps": [
      "Depression in freezing point: ΔT_f = i · K_f · m.",
      "Freezing point of solution T_f = T°_f - ΔT_f. The solution with the highest ΔT_f has the lowest freezing point.",
      "Van 't Hoff factors for 0.1 M solutions:",
      "Al₂(SO₄)₃ → 2 Al³⁺ + 3 SO₄²⁻ => i = 5 (effective concentration = 0.5 M).",
      "BaCl₂ => i = 3; NaCl => i = 2; Glucose => i = 1.",
      "Since Al₂(SO₄)₃ has the highest i (i = 5), it shows the greatest freezing point depression and lowest freezing point."
    ],
    "hinglishMentorNote": "Colligative property i × C pe depend karti hai! Al₂(SO₄)₃ mein i = 5 hai, toh freezing point sabse zyada girega (lowest freezing point)! Isliye Option (A) bilkul sahi answer hai.",
    "shortcutTrick": "Lowest freezing point = Highest i value = Al₂(SO₄)₃ (i = 5)."
  },
  {
    "id": "rp-neet10-q091",
    "track": "NEET",
    "subject": "Chemistry",
    "chapterId": "neet-set10-91",
    "chapterName": "Electrochemistry",
    "ncertRef": "NCERT 2026-27 (Electrochemistry)",
    "yearTag": "NEET PYQ",
    "format": "MCQ",
    "difficulty": "Easy",
    "prompt": "During the electrolytic refining of blister copper, the anode mud that settles down beneath the anode contains valuable impurities of:",
    "options": [
      "Gold (Au) and Silver (Ag)",
      "Iron (Fe) and Nickel (Ni)",
      "Zinc (Zn) and Lead (Pb)",
      "Aluminium (Al) and Magnesium (Mg)"
    ],
    "correctIndex": 0,
    "solutionSteps": [
      "In the electro-refining of copper, impure copper acts as anode and pure copper sheet acts as cathode in acidified CuSO₄.",
      "More electropositive metals (Fe, Ni, Zn) dissolve into the electrolyte solution.",
      "Less electropositive noble metals such as Ag, Au, and Pt do not get oxidised and settle below the anode as 'anode mud' (anode slime).",
      "Recovery of these precious metals offsets the cost of the refining process."
    ],
    "hinglishMentorNote": "Copper refining ka Anode Mud bohot valuable hota hai kyunki usme noble metals Gold (Au), Silver (Ag) aur Platinum (Pt) hote hain! Isliye Option (A) bilkul sahi answer hai.",
    "shortcutTrick": "Anode mud contains noble metals: Au, Ag, Pt."
  },
  {
    "id": "rp-neet10-q092",
    "track": "NEET",
    "subject": "Chemistry",
    "chapterId": "neet-set10-92",
    "chapterName": "Chemical Kinetics",
    "ncertRef": "NCERT 2026-27 (Chemical Kinetics)",
    "yearTag": "NEET PYQ",
    "format": "MCQ",
    "difficulty": "Moderate",
    "prompt": "For a reaction A + B → C, the rate of reaction increases by a factor of 4 when the concentration of A is doubled (with [B] constant), and doubles when the concentration of B is doubled (with [A] constant). The overall order of the reaction is:",
    "options": [
      "3 (Third order)",
      "2 (Second order)",
      "1 (First order)",
      "4 (Fourth order)"
    ],
    "correctIndex": 0,
    "solutionSteps": [
      "Let Rate = k [A]^x [B]^y.",
      "When [A] is doubled, Rate quadruples: 4 = 2^x => x = 2 (second order in A).",
      "When [B] is doubled, Rate doubles: 2 = 2^y => y = 1 (first order in B).",
      "Overall order = x + y = 2 + 1 = 3."
    ],
    "hinglishMentorNote": "Order nikalo: [A] double karne par rate 4 guna hua toh order with respect to A = 2. [B] double par rate double toh order with respect to B = 1. Total order = 2 + 1 = 3! Isliye Option (A) bilkul sahi answer hai.",
    "shortcutTrick": "Overall order = 2 + 1 = 3."
  },
  {
    "id": "rp-neet10-q093",
    "track": "NEET",
    "subject": "Chemistry",
    "chapterId": "neet-set10-93",
    "chapterName": "The d- and f-Block Elements",
    "ncertRef": "NCERT 2026-27 (The d- and f-Block Elements)",
    "yearTag": "NEET PYQ",
    "format": "MCQ",
    "difficulty": "Tough",
    "prompt": "Among the divalent ions of the first transition series (3d), which cation possesses a completely filled d-subshell (3d¹⁰) and exhibits zero magnetic moment?",
    "options": [
      "Zinc cation (Zn²⁺)",
      "Copper cation (Cu²⁺)",
      "Nickel cation (Ni²⁺)",
      "Cobalt cation (Co²⁺)"
    ],
    "correctIndex": 0,
    "solutionSteps": [
      "Atomic number of Zinc is 30: electronic configuration [Ar] 3d¹⁰ 4s².",
      "The divalent cation Zn²⁺ is formed by the loss of two 4s electrons: [Ar] 3d¹⁰.",
      "All five 3d orbitals are completely filled with paired electrons (zero unpaired electrons, n = 0).",
      "Consequently, its spin-only magnetic moment is zero, and it is diamagnetic and colorless."
    ],
    "hinglishMentorNote": "Zn²⁺ mein 3d¹⁰ configuration hoti hai, saare 10 electrons paired hote hain toh magnetic moment zero hota hai (diamagnetic)! Isliye Option (A) bilkul sahi answer hai.",
    "shortcutTrick": "Zn²⁺ = 3d¹⁰ => 0 unpaired e⁻ => Diamagnetic."
  },
  {
    "id": "rp-neet10-q094",
    "track": "NEET",
    "subject": "Chemistry",
    "chapterId": "neet-set10-94",
    "chapterName": "Coordination Compounds",
    "ncertRef": "NCERT 2026-27 (Coordination Compounds)",
    "yearTag": "NEET PYQ",
    "format": "MCQ",
    "difficulty": "Easy",
    "prompt": "The spin-only magnetic moment of the high-spin octahedral complex ion [FeF₆]³⁻ is approximately (taking atomic number of Fe = 26):",
    "options": [
      "5.92 BM",
      "4.90 BM",
      "3.87 BM",
      "1.73 BM"
    ],
    "correctIndex": 0,
    "solutionSteps": [
      "In [FeF₆]³⁻, iron is in +3 oxidation state with 3d⁵ electronic configuration.",
      "Fluoride (F⁻) is a weak field ligand, so no electron pairing occurs (high-spin complex).",
      "Number of unpaired electrons n = 5 (t₂g³ eg²).",
      "Spin-only magnetic moment μ = √[n(n + 2)] = √[5(7)] = √35 ≈ 5.92 Bohr Magnetons (BM)."
    ],
    "hinglishMentorNote": "F⁻ weak field ligand hai toh Fe³⁺ (3d⁵) ke 5 electrons unpair rehte hain: μ = √[5(7)] = √35 = 5.92 BM! Isliye Option (A) bilkul sahi answer hai.",
    "shortcutTrick": "n = 5 unpaired e⁻ => μ = √35 ≈ 5.92 BM."
  },
  {
    "id": "rp-neet10-q095",
    "track": "NEET",
    "subject": "Chemistry",
    "chapterId": "neet-set10-95",
    "chapterName": "Haloalkanes and Haloarenes",
    "ncertRef": "NCERT 2026-27 (Haloalkanes and Haloarenes)",
    "yearTag": "NEET PYQ",
    "format": "MCQ",
    "difficulty": "Moderate",
    "prompt": "According to Markovnikov's rule, the addition of hydrogen bromide (HBr) to propene (CH₃-CH=CH₂) in the absence of peroxides yields predominantly:",
    "options": [
      "2-bromopropane",
      "1-bromopropane",
      "1,2-dibromopropane",
      "2-bromopropene"
    ],
    "correctIndex": 0,
    "solutionSteps": [
      "Markovnikov's rule states that the negative part of the addendum (Br⁻) adds to the carbon atom of the double bond that carries fewer hydrogen atoms.",
      "Electrophilic addition of H⁺ forms the more stable secondary carbocation: CH₃-CH⁺-CH₃.",
      "Attack of Br⁻ on this 2° carbocation produces 2-bromopropane as the major product.",
      "In the presence of peroxides, 1-bromopropane is formed via free radical mechanism (anti-Markovnikov)."
    ],
    "hinglishMentorNote": "Without peroxide: Markovnikov addition => 2-bromopropane (more stable 2° carbocation)! With peroxide: Anti-Markovnikov => 1-bromopropane. Isliye Option (A) bilkul sahi answer hai.",
    "shortcutTrick": "Propene + HBr (no peroxide) => 2-bromopropane (Markovnikov)."
  },
  {
    "id": "rp-neet10-q096",
    "track": "NEET",
    "subject": "Chemistry",
    "chapterId": "neet-set10-96",
    "chapterName": "Alcohols, Phenols and Ethers",
    "ncertRef": "NCERT 2026-27 (Alcohols, Phenols and Ethers)",
    "yearTag": "NEET PYQ",
    "format": "MCQ",
    "difficulty": "Tough",
    "prompt": "The compound formed as the major organic product when phenol is treated with excess concentrated nitric acid in the presence of concentrated sulfuric acid is:",
    "options": [
      "Picric acid (2,4,6-trinitrophenol)",
      "o-nitrophenol only",
      "p-nitrophenol only",
      "m-nitrophenol"
    ],
    "correctIndex": 0,
    "solutionSteps": [
      "The hydroxyl group (-OH) in phenol is a powerfully activating ortho/para-directing group.",
      "Treatment of phenol with concentrated nitric acid (conc. HNO₃ + conc. H₂SO₄) leads to extensive trinitration at both ortho positions and the para position.",
      "The major product is 2,4,6-trinitrophenol, commonly known as picric acid.",
      "With dilute HNO₃ at low temperature, a mixture of ortho- and para-nitrophenols is formed."
    ],
    "hinglishMentorNote": "Phenol + conc. HNO₃/H₂SO₄ = PICRIC ACID (2,4,6-trinitrophenol)! Dilute HNO₃ lene par ortho aur para nitrophenol ka mixture banta hai. Isliye Option (A) bilkul sahi answer hai.",
    "shortcutTrick": "Phenol + conc. HNO₃ => Picric acid (2,4,6-trinitrophenol)."
  },
  {
    "id": "rp-neet10-q097",
    "track": "NEET",
    "subject": "Chemistry",
    "chapterId": "neet-set10-97",
    "chapterName": "Aldehydes, Ketones and Carboxylic Acids",
    "ncertRef": "NCERT 2026-27 (Aldehydes, Ketones and Carboxylic Acids)",
    "yearTag": "NEET PYQ",
    "format": "MCQ",
    "difficulty": "Easy",
    "prompt": "Tollens' reagent, used to distinguish aldehydes from ketones by forming a brilliant silver mirror on the inner wall of the test tube, is chemically:",
    "options": [
      "Ammoniacal silver nitrate solution [Ag(NH₃)₂]⁺ OH⁻",
      "Alkaline solution of copper sulfate with sodium potassium tartrate",
      "Neutral ferric chloride solution",
      "Acidic potassium dichromate solution"
    ],
    "correctIndex": 0,
    "solutionSteps": [
      "Tollens' reagent is freshly prepared ammoniacal silver nitrate solution: [Ag(NH₃)₂]⁺ OH⁻.",
      "On warming an aldehyde with Tollens' reagent, the aldehyde is oxidised to carboxylate while Ag⁺ is reduced to metallic silver, forming a shining silver mirror.",
      "Ketones do not reduce Tollens' reagent.",
      "Fehling's solution contains Cu²⁺ with sodium potassium tartrate (Rochelle salt)."
    ],
    "hinglishMentorNote": "Tollens' Reagent = Ammoniacal Silver Nitrate [Ag(NH₃)₂]⁺ OH⁻! Aldehydes isko reduce karke silver mirror banate hain, ketones react nahi karte. Isliye Option (A) bilkul sahi answer hai.",
    "shortcutTrick": "Tollens' reagent = Ammoniacal AgNO₃ (Silver mirror test)."
  },
  {
    "id": "rp-neet10-q098",
    "track": "NEET",
    "subject": "Chemistry",
    "chapterId": "neet-set10-98",
    "chapterName": "Amines",
    "ncertRef": "NCERT 2026-27 (Amines)",
    "yearTag": "NEET PYQ",
    "format": "MCQ",
    "difficulty": "Moderate",
    "prompt": "When aniline is treated with bromine water (Br₂ / H₂O) at room temperature, it yields an immediate white precipitate of:",
    "options": [
      "2,4,6-tribromoaniline",
      "4-bromoaniline (p-bromoaniline)",
      "2-bromoaniline (o-bromoaniline)",
      "2,4-dibromoaniline"
    ],
    "correctIndex": 0,
    "solutionSteps": [
      "The amino group (-NH₂) is a powerfully activating ortho/para-directing group due to strong +M resonance effect.",
      "The activation is so strong that even without a Lewis acid catalyst, aniline undergoes polysubstitution with bromine water.",
      "All ortho and para positions are halogenated, producing an immediate white precipitate of 2,4,6-tribromoaniline."
    ],
    "hinglishMentorNote": "Aniline + Bromine water = 2,4,6-tribromoaniline ka WHITE PRECIPITATE banta hai! -NH₂ itna strongly activating hota hai ki teeno ortho aur para positions occupy ho jaati hain. Isliye Option (A) bilkul sahi answer hai.",
    "shortcutTrick": "Aniline + Br₂ water => 2,4,6-tribromoaniline (White ppt)."
  },
  {
    "id": "rp-neet10-q099",
    "track": "NEET",
    "subject": "Chemistry",
    "chapterId": "neet-set10-99",
    "chapterName": "Biomolecules",
    "ncertRef": "NCERT 2026-27 (Biomolecules)",
    "yearTag": "NEET PYQ",
    "format": "MCQ",
    "difficulty": "Tough",
    "prompt": "In an aqueous solution at a specific characteristic pH known as the isoelectric point (pI), an amino acid exists predominantly as a dipolar neutral ion termed a:",
    "options": [
      "Zwitterion",
      "Carbocation",
      "Carbanion",
      "Free radical"
    ],
    "correctIndex": 0,
    "solutionSteps": [
      "In aqueous solution, the acidic carboxyl group (-COOH) donates a proton to the basic amino group (-NH₂) within the same amino acid molecule.",
      "This forms a dipolar ion carrying both positive and negative charges: H₃N⁺-CH(R)-COO⁻.",
      "This dipolar species is known as a zwitterion.",
      "At its isoelectric point (pI), the net charge is zero, and the amino acid does not migrate toward either electrode in an electric field."
    ],
    "hinglishMentorNote": "Zwitterion: Internal proton transfer se -NH₃⁺ aur -COO⁻ dono present hote hain! Net charge zero hota hai aur isoelectric point par ye kisi electrode ki taraf move nahi karta. Isliye Option (A) bilkul sahi answer hai.",
    "shortcutTrick": "Dipolar neutral amino acid ion = Zwitterion."
  },
  {
    "id": "rp-neet10-q100",
    "track": "NEET",
    "subject": "Chemistry",
    "chapterId": "neet-set10-100",
    "chapterName": "Biomolecules",
    "ncertRef": "NCERT 2026-27 (Biomolecules)",
    "yearTag": "NEET PYQ",
    "format": "MCQ",
    "difficulty": "Easy",
    "prompt": "Which of the following standard amino acids contains a thiol (-SH) functional group in its side chain and can form covalent disulfide bridges (-S-S-) in tertiary protein structures?",
    "options": [
      "Cysteine",
      "Methionine",
      "Serine",
      "Threonine"
    ],
    "correctIndex": 0,
    "solutionSteps": [
      "Cysteine has the side chain -CH₂-SH containing a sulfhydryl (thiol) group.",
      "Two cysteine residues in close proximity can undergo mild oxidation to form a covalent disulfide linkage (-S-S-) between polypeptide chains or within the same chain (forming cystine).",
      "These disulfide bonds provide crucial conformational stability to the tertiary and quaternary structures of proteins.",
      "Methionine has a thioether (-S-CH₃) side chain and cannot form disulfide bridges."
    ],
    "hinglishMentorNote": "Sulfur-containing amino acids Cysteine aur Methionine hote hain, par disulfide bridge (-S-S-) SIRF Cysteine banata hai kyunki uske paas free -SH group hota hai! Isliye Option (A) bilkul sahi answer hai.",
    "shortcutTrick": "Thiol group + Disulfide bridge = Cysteine."
  },
  {
    "id": "rp-neet10-q101",
    "track": "NEET",
    "subject": "Biology",
    "chapterId": "neet-set10-101",
    "chapterName": "Cell: The Unit of Life",
    "ncertRef": "NCERT 2026-27 (Cell: The Unit of Life)",
    "yearTag": "NEET PYQ",
    "format": "MCQ",
    "difficulty": "Moderate",
    "prompt": "Which of the following cell organelles is responsible for extracting energy from carbohydrates to form ATP?",
    "options": [
      "Ribosome",
      "Chloroplast",
      "Mitochondrion",
      "Lysosome"
    ],
    "correctIndex": 2,
    "solutionSteps": [
      "Mitochondria are known as the 'powerhouses of the cell'.",
      "They are the sites of aerobic respiration where carbohydrates and fatty acids are oxidized via the TCA cycle and oxidative phosphorylation to produce ATP."
    ],
    "hinglishMentorNote": "ATP generation aerobic oxidation se Mitochondria ke andar hota hai (ETS and Krebs cycle)! Isliye Option (C) bilkul sahi answer hai.",
    "shortcutTrick": "ATP / Energy extraction = Mitochondrion."
  },
  {
    "id": "rp-neet10-q102",
    "track": "NEET",
    "subject": "Biology",
    "chapterId": "neet-set10-102",
    "chapterName": "Cell: The Unit of Life",
    "ncertRef": "NCERT 2026-27 (Cell: The Unit of Life)",
    "yearTag": "NEET PYQ",
    "format": "MCQ",
    "difficulty": "Tough",
    "prompt": "Water soluble pigments found in plant cell vacuoles are:",
    "options": [
      "Chlorophylls",
      "Carotenoids",
      "Anthocyanins",
      "Xanthophylls"
    ],
    "correctIndex": 2,
    "solutionSteps": [
      "Anthocyanins are water-soluble flavonoid pigments located in the cell sap inside the plant vacuole.",
      "Chlorophylls, carotenoids, and xanthophylls are lipid-soluble plastidial pigments."
    ],
    "hinglishMentorNote": "Vacuole ke sap me paani me ghulne wale (water-soluble) pigments Anthocyanins hote hain, jabki chlorophyll aur carotenoids thylakoid membrane me hote hain! Isliye Option (C) bilkul sahi answer hai.",
    "shortcutTrick": "Vacuolar water-soluble = Anthocyanins."
  },
  {
    "id": "rp-neet10-q103",
    "track": "NEET",
    "subject": "Biology",
    "chapterId": "neet-set10-103",
    "chapterName": "Cell Cycle and Cell Division",
    "ncertRef": "NCERT 2026-27 (Cell Cycle and Cell Division)",
    "yearTag": "NEET PYQ",
    "format": "MCQ",
    "difficulty": "Easy",
    "prompt": "During which phase of cell division do the homologous chromosomes separate while sister chromatids remain associated at their centromeres?",
    "options": [
      "Metaphase I",
      "Anaphase I",
      "Anaphase II",
      "Metaphase II"
    ],
    "correctIndex": 1,
    "solutionSteps": [
      "In Anaphase I of Meiosis, homologous chromosome pairs separate and move toward opposite poles.",
      "The sister chromatids remain attached at their centromeres until Anaphase II."
    ],
    "hinglishMentorNote": "Anaphase I = Homologous chromosomes separate; Anaphase II = Centromere splits and sister chromatids separate! Isliye Option (B) bilkul sahi answer hai.",
    "shortcutTrick": "Homologous separate, sister stay = Anaphase I."
  },
  {
    "id": "rp-neet10-q104",
    "track": "NEET",
    "subject": "Biology",
    "chapterId": "neet-set10-104",
    "chapterName": "Cell Cycle and Cell Division",
    "ncertRef": "NCERT 2026-27 (Cell Cycle and Cell Division)",
    "yearTag": "NEET PYQ",
    "format": "MCQ",
    "difficulty": "Moderate",
    "prompt": "Dissolution of the synaptonemal complex occurs during which stage of prophase I?",
    "options": [
      "Zygotene",
      "Pachytene",
      "Diplotene",
      "Diakinesis"
    ],
    "correctIndex": 2,
    "solutionSteps": [
      "NCERT Cell Cycle and Cell Division: The beginning of diplotene is marked by the dissolution of the synaptonemal complex.",
      "As the complex dissolves, homologous chromosomes pull apart from each other except at crossover sites, leaving X-shaped chiasmata."
    ],
    "hinglishMentorNote": "Prophase I ki Diplotene stage me synaptonemal complex dissolve hota hai aur chiasmata nazar aate hain. Isliye Option (C) bilkul sahi hai.",
    "shortcutTrick": "D for Dissolution = Diplotene (Chiasmata become visible)."
  },
  {
    "id": "rp-neet10-q105",
    "track": "NEET",
    "subject": "Biology",
    "chapterId": "neet-set10-105",
    "chapterName": "Photosynthesis in Higher Plants",
    "ncertRef": "NCERT 2026-27 (Photosynthesis in Higher Plants)",
    "yearTag": "NEET PYQ",
    "format": "MCQ",
    "difficulty": "Tough",
    "prompt": "In a chloroplast, the highest number of protons are found in:",
    "options": [
      "Lumen of thylakoids",
      "Intermembrane space",
      "Stroma",
      "Antenna complex"
    ],
    "correctIndex": 0,
    "solutionSteps": [
      "During light reactions, protons accumulate within the thylakoid lumen due to water splitting and the cytochrome b6f proton pump.",
      "This creates a steep proton gradient, with the highest concentration of H⁺ inside the thylakoid lumen."
    ],
    "hinglishMentorNote": "Thylakoid ke andar (lumen) me water split hota hai aur stroma se protons andar pump hote hain, isliye lumen me proton concentration sabse zyada (pH lowest) hota hai! Isliye Option (A) bilkul sahi answer hai.",
    "shortcutTrick": "Highest [H⁺] / lowest pH = Lumen of thylakoids."
  },
  {
    "id": "rp-neet10-q106",
    "track": "NEET",
    "subject": "Biology",
    "chapterId": "neet-set10-106",
    "chapterName": "Photosynthesis in Higher Plants",
    "ncertRef": "NCERT 2026-27 (Photosynthesis in Higher Plants)",
    "yearTag": "NEET PYQ",
    "format": "MCQ",
    "difficulty": "Easy",
    "prompt": "Emerson's enhancement effect and Red drop have been instrumental in the discovery of:",
    "options": [
      "Photophosphorylation and non-cyclic electron transport",
      "Two distinct photosystems operating simultaneously",
      "Oxidative phosphorylation",
      "Photolysis of water"
    ],
    "correctIndex": 1,
    "solutionSteps": [
      "Emerson observed that when far-red and red light were given simultaneously, photosynthesis was higher than the sum of individual yields.",
      "This led to the conclusion that two photosystems (PS I and PS II) operate in cooperation."
    ],
    "hinglishMentorNote": "Emerson effect ne hi prove kiya tha ki photosynthesis me do alag-alag photosystems (PS I aur PS II) milkar kaam karte hain! Isliye Option (B) bilkul sahi answer hai.",
    "shortcutTrick": "Emerson enhancement / Red drop = Two distinct photosystems."
  },
  {
    "id": "rp-neet10-q107",
    "track": "NEET",
    "subject": "Biology",
    "chapterId": "neet-set10-107",
    "chapterName": "Photosynthesis in Higher Plants",
    "ncertRef": "NCERT 2026-27 (Photosynthesis in Higher Plants)",
    "yearTag": "NEET PYQ",
    "format": "MCQ",
    "difficulty": "Moderate",
    "prompt": "The oxygen evolving complex (OEC) responsible for the photolysis of water is associated with:",
    "options": [
      "PS I on the stromal surface of thylakoid",
      "PS II on the inner (lumen) side of thylakoid membrane",
      "Cytochrome b6f complex",
      "CF₀-CF₁ ATP synthase complex"
    ],
    "correctIndex": 1,
    "solutionSteps": [
      "The water-splitting complex is physically associated with PS II.",
      "It is located on the inner side of the thylakoid membrane facing the lumen, releasing O₂ and H⁺ into the lumen."
    ],
    "hinglishMentorNote": "OEC PS-II ke inner side (lumen face) par hota hai aur Mn²⁺, Ca²⁺, Cl⁻ ions ki madad se water todta hai! Isliye Option (B) bilkul sahi answer hai.",
    "shortcutTrick": "OEC = PS II on inner (lumen) side."
  },
  {
    "id": "rp-neet10-q108",
    "track": "NEET",
    "subject": "Biology",
    "chapterId": "neet-set10-108",
    "chapterName": "Respiration in Plants",
    "ncertRef": "NCERT 2026-27 (Respiration in Plants)",
    "yearTag": "NEET PYQ",
    "format": "MCQ",
    "difficulty": "Tough",
    "prompt": "What is the net gain of ATP molecules during the complete aerobic oxidation of one molecule of glucose via the malate-aspartate shuttle?",
    "options": [
      "32",
      "36 or 38",
      "2",
      "4"
    ],
    "correctIndex": 1,
    "solutionSteps": [
      "Complete aerobic oxidation of glucose yields ATP through glycolysis, the link reaction, Krebs cycle, and the electron transport system.",
      "Depending on the NADH shuttle used (glycerol-phosphate yields 36 ATP, malate-aspartate yields 38 ATP), the classical net gain is calculated as 36 or 38 ATP per glucose molecule."
    ],
    "hinglishMentorNote": "Aerobic respiration me shuttle system ke anusaar net 36 ya 38 ATP bante hain. Isliye Option (B) bilkul sahi hai.",
    "shortcutTrick": "Aerobic glucose oxidation = 36 or 38 ATP (Malate-aspartate gives 38 ATP)."
  },
  {
    "id": "rp-neet10-q109",
    "track": "NEET",
    "subject": "Biology",
    "chapterId": "neet-set10-109",
    "chapterName": "Respiration in Plants",
    "ncertRef": "NCERT 2026-27 (Respiration in Plants)",
    "yearTag": "NEET PYQ",
    "format": "MCQ",
    "difficulty": "Easy",
    "prompt": "The respiratory quotient (RQ) of tripalmitin, a typical fat, is approximately:",
    "options": [
      "1.0",
      "0.7",
      "0.9",
      "0.0"
    ],
    "correctIndex": 1,
    "solutionSteps": [
      "The equation for tripalmitin oxidation is: 2(C₅₁H₉₈O₆) + 145 O₂ → 102 CO₂ + 98 H₂O + energy.",
      "RQ = Volume of CO₂ evolved / Volume of O₂ consumed = 102 / 145 ≈ 0.7."
    ],
    "hinglishMentorNote": "Fats (jaise tripalmitin) ka RQ hamesha 1 se kam hota hai = 102/145 = 0.7! Carbohydrate ka 1.0 aur protein ka 0.9 hota hai. Isliye Option (B) bilkul sahi answer hai.",
    "shortcutTrick": "RQ of tripalmitin = 0.7."
  },
  {
    "id": "rp-neet10-q110",
    "track": "NEET",
    "subject": "Biology",
    "chapterId": "neet-set10-110",
    "chapterName": "Plant Growth and Development",
    "ncertRef": "NCERT 2026-27 (Plant Growth and Development)",
    "yearTag": "NEET PYQ",
    "format": "MCQ",
    "difficulty": "Moderate",
    "prompt": "Which plant hormone is commonly known as the 'stress hormone' and promotes stomatal closure under water deficit?",
    "options": [
      "Gibberellin",
      "Auxin",
      "Abscisic acid (ABA)",
      "Cytokinin"
    ],
    "correctIndex": 2,
    "solutionSteps": [
      "NCERT Plant Growth and Development: Abscisic acid (ABA) increases plant tolerance to various environmental stresses, earning it the name 'stress hormone'.",
      "Under water deficit/drought conditions, ABA triggers rapid stomatal closure in guard cells to minimize water loss by transpiration."
    ],
    "hinglishMentorNote": "Water stress ke time ABA stomata band karwata hai, isliye ise plant ka stress hormone kehte hain. Isliye Option (C) bilkul sahi hai.",
    "shortcutTrick": "Stress hormone = Abscisic acid (ABA closes stomata in drought)."
  },
  {
    "id": "rp-neet10-q111",
    "track": "NEET",
    "subject": "Biology",
    "chapterId": "neet-set10-111",
    "chapterName": "Plant Growth and Development",
    "ncertRef": "NCERT 2026-27 (Plant Growth and Development)",
    "yearTag": "NEET PYQ",
    "format": "MCQ",
    "difficulty": "Tough",
    "prompt": "The phenomenon of heterophylly shown by juvenile and adult leaves in cotton, coriander, and larkspur is an example of:",
    "options": [
      "Plasticity",
      "Vernalization",
      "Photoperiodism",
      "Senescence"
    ],
    "correctIndex": 0,
    "solutionSteps": [
      "Plasticity is the ability of plants to follow different pathways in response to environment or phases of life to form different kinds of structures.",
      "Heterophylly in cotton, coriander, and larkspur is a classic example of developmental plasticity."
    ],
    "hinglishMentorNote": "Cotton, coriander, larkspur me juvenile aur mature leaves ka alag shape hona Plasticity kehlata hai! Isliye Option (A) bilkul sahi answer hai.",
    "shortcutTrick": "Heterophylly in cotton/coriander = Plasticity."
  },
  {
    "id": "rp-neet10-q112",
    "track": "NEET",
    "subject": "Biology",
    "chapterId": "neet-set10-112",
    "chapterName": "Sexual Reproduction in Flowering Plants",
    "ncertRef": "NCERT 2026-27 (Sexual Reproduction in Flowering Plants)",
    "yearTag": "NEET PYQ",
    "format": "MCQ",
    "difficulty": "Easy",
    "prompt": "The filiform apparatus is a characteristic cellular feature of which cell in the angiosperm embryo sac?",
    "options": [
      "Synergid",
      "Egg cell",
      "Central cell",
      "Antipodal cell"
    ],
    "correctIndex": 0,
    "solutionSteps": [
      "The synergids possess special cellular thickenings at the micropylar tip called the filiform apparatus.",
      "It plays an important role in guiding the pollen tube into the synergid."
    ],
    "hinglishMentorNote": "Synergids ke micropylar tip par finger-like thickenings hoti hain jise Filiform apparatus kehte hain, ye pollen tube ko guide karta hai! Isliye Option (A) bilkul sahi answer hai.",
    "shortcutTrick": "Filiform apparatus = Synergid."
  },
  {
    "id": "rp-neet10-q113",
    "track": "NEET",
    "subject": "Biology",
    "chapterId": "neet-set10-113",
    "chapterName": "Sexual Reproduction in Flowering Plants",
    "ncertRef": "NCERT 2026-27 (Sexual Reproduction in Flowering Plants)",
    "yearTag": "NEET PYQ",
    "format": "MCQ",
    "difficulty": "Moderate",
    "prompt": "In angiosperms, functional megaspore generally develops from which end of the linear tetrad?",
    "options": [
      "Micropylar end",
      "Chalazal end",
      "Equatorial region",
      "Lateral side"
    ],
    "correctIndex": 1,
    "solutionSteps": [
      "Out of the four megaspores formed in a linear tetrad during megasporogenesis, three at the micropylar end degenerate.",
      "Only the single megaspore at the chalazal end remains functional."
    ],
    "hinglishMentorNote": "Linear tetrad me se 3 micropylar megaspores degenerate ho jaate hain aur akela Chalazal end wala megaspore functional rehta hai! Isliye Option (B) bilkul sahi answer hai.",
    "shortcutTrick": "Functional megaspore = Chalazal end."
  },
  {
    "id": "rp-neet10-q114",
    "track": "NEET",
    "subject": "Biology",
    "chapterId": "neet-set10-114",
    "chapterName": "Sexual Reproduction in Flowering Plants",
    "ncertRef": "NCERT 2026-27 (Sexual Reproduction in Flowering Plants)",
    "yearTag": "NEET PYQ",
    "format": "MCQ",
    "difficulty": "Tough",
    "prompt": "What is the ploidy level of aleurone layer in maize seed?",
    "options": [
      "Haploid (n)",
      "Diploid (2n)",
      "Triploid (3n)",
      "Tetraploid (4n)"
    ],
    "correctIndex": 2,
    "solutionSteps": [
      "The aleurone layer is the outermost proteinaceous layer of the endosperm in monocot seeds like maize.",
      "Since endosperm in angiosperms is formed by triple fusion (one male gamete n + central cell 2n), it is triploid (3n)."
    ],
    "hinglishMentorNote": "Aleurone layer endosperm ka hi part hota hai jo proteinaceous hota hai, aur angiosperm endosperm 3n (triploid) hota hai! Isliye Option (C) bilkul sahi answer hai.",
    "shortcutTrick": "Aleurone layer ploidy = 3n (Triploid)."
  },
  {
    "id": "rp-neet10-q115",
    "track": "NEET",
    "subject": "Biology",
    "chapterId": "neet-set10-115",
    "chapterName": "Principles of Inheritance and Variation",
    "ncertRef": "NCERT 2026-27 (Principles of Inheritance and Variation)",
    "yearTag": "NEET PYQ",
    "format": "MCQ",
    "difficulty": "Easy",
    "prompt": "How many types of genetically different gametes will be produced by an individual plant with genotype AaBbCc?",
    "options": [
      "4",
      "6",
      "8",
      "16"
    ],
    "correctIndex": 2,
    "solutionSteps": [
      "The formula for number of types of gametes produced is 2ⁿ, where n is the number of heterozygous gene pairs.",
      "Here, Aa, Bb, and Cc are all heterozygous, so n = 3.",
      "Number of gamete types = 2³ = 8."
    ],
    "hinglishMentorNote": "Gametes ka formula = 2ⁿ. Yahan n = 3 heterozygous pairs (Aa, Bb, Cc), isliye 2³ = 8 gametes banenge! Isliye Option (C) bilkul sahi answer hai.",
    "shortcutTrick": "2ⁿ = 2³ = 8 gametes."
  },
  {
    "id": "rp-neet10-q116",
    "track": "NEET",
    "subject": "Biology",
    "chapterId": "neet-set10-116",
    "chapterName": "Principles of Inheritance and Variation",
    "ncertRef": "NCERT 2026-27 (Principles of Inheritance and Variation)",
    "yearTag": "NEET PYQ",
    "format": "MCQ",
    "difficulty": "Moderate",
    "prompt": "In a test cross involving F1 dihybrid flies, more parental-type offspring were produced than the recombinant-type offspring. This indicates that:",
    "options": [
      "The two genes are located on two different chromosomes",
      "Chromosomes failed to separate during meiosis",
      "The two genes are linked and present on the same chromosome",
      "Both of the characters are controlled by more than one gene"
    ],
    "correctIndex": 2,
    "solutionSteps": [
      "When parental phenotypes significantly exceed recombinant phenotypes in a dihybrid cross, it indicates linkage.",
      "The genes reside close together on the same chromosome and do not assort independently."
    ],
    "hinglishMentorNote": "Parental frequency agar recombinant frequency se bahut zyada hai, iska matlab genes linked hain aur ek hi chromosome par hain! Isliye Option (C) bilkul sahi answer hai.",
    "shortcutTrick": "Parental > Recombinant = Linked genes on same chromosome."
  },
  {
    "id": "rp-neet10-q117",
    "track": "NEET",
    "subject": "Biology",
    "chapterId": "neet-set10-117",
    "chapterName": "Principles of Inheritance and Variation",
    "ncertRef": "NCERT 2026-27 (Principles of Inheritance and Variation)",
    "yearTag": "NEET PYQ",
    "format": "MCQ",
    "difficulty": "Tough",
    "prompt": "Which of the following disorders is caused by the trisomy of chromosome 21 in humans?",
    "options": [
      "Klinefelter syndrome",
      "Turner syndrome",
      "Down syndrome",
      "Sickle cell anemia"
    ],
    "correctIndex": 2,
    "solutionSteps": [
      "NCERT Principles of Inheritance and Variation: Down syndrome is an autosomal aneuploid disorder caused by the presence of an additional copy of chromosome 21 (trisomy 21).",
      "It was first described by Langdon Down (1866) and results in characteristic features like short stature, furrowed tongue, and partially open mouth."
    ],
    "hinglishMentorNote": "Chromosome 21 ki trisomy (extra copy) hone se Down syndrome disorder hota hai. Isliye Option (C) bilkul sahi hai.",
    "shortcutTrick": "Trisomy 21 = Down syndrome (Langdon Down, 1866)."
  },
  {
    "id": "rp-neet10-q118",
    "track": "NEET",
    "subject": "Biology",
    "chapterId": "neet-set10-118",
    "chapterName": "Molecular Basis of Inheritance",
    "ncertRef": "NCERT 2026-27 (Molecular Basis of Inheritance)",
    "yearTag": "NEET PYQ",
    "format": "MCQ",
    "difficulty": "Easy",
    "prompt": "Taylor and colleagues conducted experiments on Vicia faba to prove the semi-conservative replication of chromosomes using which radioactive compound?",
    "options": [
      "Radioactive Thymidine (³H-thymidine)",
      "Radioactive Phosphorus (³²P)",
      "Radioactive Sulfur (³⁵S)",
      "Radioactive Uracil (¹⁴C-uracil)"
    ],
    "correctIndex": 0,
    "solutionSteps": [
      "NCERT Molecular Basis of Inheritance: Taylor and colleagues (1958) conducted experiments on Vicia faba (faba beans) root tip cells.",
      "They used radioactive thymidine (3H-thymidine) and autoradiography to prove that DNA in chromosomes replicates semi-conservatively."
    ],
    "hinglishMentorNote": "Taylor aur unki team ne Vicia faba me semi-conservative replication prove karne ke liye radioactive thymidine use kiya tha. Isliye Option (A) bilkul sahi hai.",
    "shortcutTrick": "Taylor on Vicia faba = Radioactive Thymidine (T for Taylor, T for Thymidine)."
  },
  {
    "id": "rp-neet10-q119",
    "track": "NEET",
    "subject": "Biology",
    "chapterId": "neet-set10-119",
    "chapterName": "Molecular Basis of Inheritance",
    "ncertRef": "NCERT 2026-27 (Molecular Basis of Inheritance)",
    "yearTag": "NEET PYQ",
    "format": "MCQ",
    "difficulty": "Moderate",
    "prompt": "Which enzyme is responsible for synthesizing RNA primer during DNA replication in prokaryotes?",
    "options": [
      "DNA Polymerase I",
      "Primase (RNA Polymerase)",
      "DNA Ligase",
      "Topoisomerase"
    ],
    "correctIndex": 1,
    "solutionSteps": [
      "DNA polymerases cannot initiate DNA synthesis de novo; they require a pre-existing 3'-OH group provided by a primer.",
      "In prokaryotes, a specialized RNA polymerase known as primase synthesizes a short RNA primer (about 10-12 nucleotides) complementary to the template strand."
    ],
    "hinglishMentorNote": "DNA replication shuru karne ke liye chota RNA primer chahiye hota hai, jo primase banata hai. Isliye Option (B) bilkul sahi hai.",
    "shortcutTrick": "Primer synthesis = Primase (RNA polymerase)."
  },
  {
    "id": "rp-neet10-q120",
    "track": "NEET",
    "subject": "Biology",
    "chapterId": "neet-set10-120",
    "chapterName": "Molecular Basis of Inheritance",
    "ncertRef": "NCERT 2026-27 (Molecular Basis of Inheritance)",
    "yearTag": "NEET PYQ",
    "format": "MCQ",
    "difficulty": "Tough",
    "prompt": "The lac operon consists of three structural genes: z, y, and a. What is the enzyme coded by the gene 'y'?",
    "options": [
      "β-galactosidase",
      "Permease",
      "Transacetylase",
      "RNA polymerase"
    ],
    "correctIndex": 1,
    "solutionSteps": [
      "In the lac operon:",
      "- gene z codes for β-galactosidase,",
      "- gene y codes for permease (which increases permeability of the cell to β-galactosides),",
      "- gene a codes for transacetylase."
    ],
    "hinglishMentorNote": "Lac operon mnemonic: Z-Y-A => Beta-gal, Permease, Transacetylase! Isliye Option (B) bilkul sahi answer hai.",
    "shortcutTrick": "gene y = Permease."
  },
  {
    "id": "rp-neet10-q121",
    "track": "NEET",
    "subject": "Biology",
    "chapterId": "neet-set10-121",
    "chapterName": "Biotechnology: Principles and Processes",
    "ncertRef": "NCERT 2026-27 (Biotechnology: Principles and Processes)",
    "yearTag": "NEET PYQ",
    "format": "MCQ",
    "difficulty": "Easy",
    "prompt": "Which of the following is an example of an autonomous, self-replicating, extra-chromosomal circular DNA molecule used as a vector?",
    "options": [
      "Plasmid",
      "Bacteriophage",
      "Cosmid",
      "Nucleoid"
    ],
    "correctIndex": 0,
    "solutionSteps": [
      "As per NCERT Biotechnology, plasmids are extra-chromosomal, double-stranded, circular DNA molecules found naturally in bacteria.",
      "They replicate autonomously and independently of chromosomal DNA, making them ideal cloning vectors in recombinant DNA technology."
    ],
    "hinglishMentorNote": "Bacterial cell ke main chromosome ke alawa jo circular, self-replicating DNA vector ki tarah use hota hai, use plasmid kehte hain. Isliye Option (A) bilkul sahi hai.",
    "shortcutTrick": "Autonomous extra-chromosomal circular DNA = Plasmid."
  },
  {
    "id": "rp-neet10-q122",
    "track": "NEET",
    "subject": "Biology",
    "chapterId": "neet-set10-122",
    "chapterName": "Biotechnology: Principles and Processes",
    "ncertRef": "NCERT 2026-27 (Biotechnology: Principles and Processes)",
    "yearTag": "NEET PYQ",
    "format": "MCQ",
    "difficulty": "Moderate",
    "prompt": "In agarose gel electrophoresis, DNA fragments separate according to their size due to which property of DNA?",
    "options": [
      "Positively charged phosphate groups moving to the cathode",
      "Negatively charged phosphate groups moving to the anode",
      "Hydrophobic interactions between base pairs",
      "Molecular weight differences without any electric field"
    ],
    "correctIndex": 1,
    "solutionSteps": [
      "DNA fragments are negatively charged molecules due to phosphate groups.",
      "Under an electric field, they migrate towards the positive electrode (anode) through the sieving matrix of agarose gel, smaller fragments moving faster."
    ],
    "hinglishMentorNote": "DNA par negative charge hota hai (phosphate ki wajah se), isliye wo anode (+) ki taraf daudte hain! Isliye Option (B) bilkul sahi answer hai.",
    "shortcutTrick": "DNA negative charge => moves toward Anode (+)."
  },
  {
    "id": "rp-neet10-q123",
    "track": "NEET",
    "subject": "Biology",
    "chapterId": "neet-set10-123",
    "chapterName": "Biotechnology and its Applications",
    "ncertRef": "NCERT 2026-27 (Biotechnology and its Applications)",
    "yearTag": "NEET PYQ",
    "format": "MCQ",
    "difficulty": "Tough",
    "prompt": "Bt toxin protein crystals produced by Bacillus thuringiensis do not kill the bacteria itself because:",
    "options": [
      "Bacteria have an antitoxin mechanism",
      "The toxin is synthesized in an inactive protoxin form",
      "The toxin is enclosed in a thick protective capsule",
      "Bacteria lack gut epithelium receptors"
    ],
    "correctIndex": 1,
    "solutionSteps": [
      "The Bt toxin protein exists as an inactive protoxin in the bacterium.",
      "Once an insect ingests it, it is converted into an active form of toxin due to the alkaline pH of the insect gut which solubilizes the crystals."
    ],
    "hinglishMentorNote": "Bacterium me Bt toxin inactive protoxin ki tarah rehta hai. Jab insect ke alkaline gut me jata hai tabhi active hota hai! Isliye Option (B) bilkul sahi answer hai.",
    "shortcutTrick": "Inactive protoxin form in bacteria."
  },
  {
    "id": "rp-neet10-q124",
    "track": "NEET",
    "subject": "Biology",
    "chapterId": "neet-set10-124",
    "chapterName": "Biotechnology and its Applications",
    "ncertRef": "NCERT 2026-27 (Biotechnology and its Applications)",
    "yearTag": "NEET PYQ",
    "format": "MCQ",
    "difficulty": "Easy",
    "prompt": "RNA interference (RNAi) involves silencing of a specific mRNA due to:",
    "options": [
      "Complementary single-stranded DNA binding",
      "Complementary double-stranded RNA (dsRNA) formation",
      "Methylation of histone proteins",
      "Deacetylation of chromatin"
    ],
    "correctIndex": 1,
    "solutionSteps": [
      "RNAi is a biological process in which RNA molecules inhibit gene expression or translation by neutralizing targeted mRNA molecules.",
      "It involves silencing of a specific mRNA due to a complementary double-stranded RNA (dsRNA) molecule that binds to and prevents translation of the mRNA."
    ],
    "hinglishMentorNote": "RNA interference me complementary dsRNA banta hai jo target mRNA ko bind karke silence (cleave) kar deta hai! Isliye Option (B) bilkul sahi answer hai.",
    "shortcutTrick": "RNAi = dsRNA complementary binding."
  },
  {
    "id": "rp-neet10-q125",
    "track": "NEET",
    "subject": "Biology",
    "chapterId": "neet-set10-125",
    "chapterName": "Organisms and Populations",
    "ncertRef": "NCERT 2026-27 (Organisms and Populations)",
    "yearTag": "NEET PYQ",
    "format": "MCQ",
    "difficulty": "Moderate",
    "prompt": "An association between cattle egret and grazing cattle is an example of which population interaction?",
    "options": [
      "Mutualism",
      "Commensalism",
      "Parasitism",
      "Amensalism"
    ],
    "correctIndex": 1,
    "solutionSteps": [
      "In commensalism, one organism benefits while the other is neither benefited nor harmed (+, 0).",
      "Cattle egrets forage close to grazing cattle, benefiting by catching flushed insects, while cattle are unaffected."
    ],
    "hinglishMentorNote": "Cattle egret ko insects milte hain (+), cattle ko na fayda na nuksan (0) => Commensalism (+, 0)! Isliye Option (B) bilkul sahi answer hai.",
    "shortcutTrick": "Cattle egret & grazing cattle = Commensalism (+, 0)."
  },
  {
    "id": "rp-neet10-q126",
    "track": "NEET",
    "subject": "Biology",
    "chapterId": "neet-set10-126",
    "chapterName": "Organisms and Populations",
    "ncertRef": "NCERT 2026-27 (Organisms and Populations)",
    "yearTag": "NEET PYQ",
    "format": "MCQ",
    "difficulty": "Tough",
    "prompt": "The Abingdon tortoise in Galapagos Islands became extinct within a decade after goats were introduced on the island, mainly due to:",
    "options": [
      "The greater browsing efficiency of the goats",
      "Direct predation of adult tortoises by goats",
      "Novel viral diseases introduced by goats",
      "Intense physical trampling of vegetation"
    ],
    "correctIndex": 0,
    "solutionSteps": [
      "Gause's principle of competitive exclusion is exemplified by the extinction of the Abingdon tortoise in Galapagos Islands.",
      "Goats had greater browsing efficiency and consumed vegetation much faster, depriving the slow-moving tortoises of their food."
    ],
    "hinglishMentorNote": "Galapagos me goats aate hi Abingdon tortoise extinct ho gaye kyunki goats ki browsing efficiency tortoises se kahin zyada thi! Isliye Option (A) bilkul sahi answer hai.",
    "shortcutTrick": "Abingdon tortoise extinction = Greater browsing efficiency of goats."
  },
  {
    "id": "rp-neet10-q127",
    "track": "NEET",
    "subject": "Biology",
    "chapterId": "neet-set10-127",
    "chapterName": "Ecosystem",
    "ncertRef": "NCERT 2026-27 (Ecosystem)",
    "yearTag": "NEET PYQ",
    "format": "MCQ",
    "difficulty": "Easy",
    "prompt": "In the phosphorus biogeochemical cycle, the major natural reservoir of phosphorus is:",
    "options": [
      "Sedimentary rock deposits",
      "Atmospheric gaseous pools",
      "Deep oceanic hydrothermal vents",
      "Agricultural soil fertilizers"
    ],
    "correctIndex": 0,
    "solutionSteps": [
      "Unlike carbon and nitrogen which have atmospheric reservoirs, the natural reservoir of phosphorus is rock, which contains phosphorus in the form of phosphates.",
      "When rocks are weathered, minute amounts of these phosphates dissolve in soil solution and are absorbed by plant roots."
    ],
    "hinglishMentorNote": "Phosphorus cycle ek sedimentary cycle hai jiska natural reservoir rocks (chattane) hain jo phosphates ke form me store karti hain! Isliye Option (A) bilkul sahi answer hai.",
    "shortcutTrick": "Natural reservoir of phosphorus = Sedimentary rock deposits."
  },
  {
    "id": "rp-neet10-q128",
    "track": "NEET",
    "subject": "Biology",
    "chapterId": "neet-set10-128",
    "chapterName": "Ecosystem",
    "ncertRef": "NCERT 2026-27 (Ecosystem)",
    "yearTag": "NEET PYQ",
    "format": "MCQ",
    "difficulty": "Moderate",
    "prompt": "What percentage of photosynthetically active radiation (PAR) is captured by plants in primary productivity?",
    "options": [
      "1 - 5 %",
      "2 - 10 %",
      "50 %",
      "80 %"
    ],
    "correctIndex": 1,
    "solutionSteps": [
      "Of the incident solar radiation, less than 50% is photosynthetically active radiation (PAR).",
      "Plants capture only 2-10% of the PAR, and this small amount of energy sustains the entire living world."
    ],
    "hinglishMentorNote": "Incident radiation ka <50% PAR hota hai, aur plants us PAR ka sirf 2-10% capture karte hain! Isliye Option (B) bilkul sahi answer hai.",
    "shortcutTrick": "PAR captured by plants = 2 - 10 %."
  },
  {
    "id": "rp-neet10-q129",
    "track": "NEET",
    "subject": "Biology",
    "chapterId": "neet-set10-129",
    "chapterName": "Biodiversity and Conservation",
    "ncertRef": "NCERT 2026-27 (Biodiversity and Conservation)",
    "yearTag": "NEET PYQ",
    "format": "MCQ",
    "difficulty": "Tough",
    "prompt": "According to Robert May's global estimate, the total number of species on Earth is approximately:",
    "options": [
      "1.7 to 1.8 million",
      "7 million",
      "20 to 50 million",
      "100 million"
    ],
    "correctIndex": 1,
    "solutionSteps": [
      "Although about 1.7 to 1.8 million species have been formally described so far (IUCN), many species remain undiscovered.",
      "Robert May applied sound scientific methods to estimate global species diversity at approximately 7 million."
    ],
    "hinglishMentorNote": "Robert May ke conservative aur scientific estimate ke anusaar prithvi par kul lagbhag 7 million species hain. Isliye Option (B) bilkul sahi hai.",
    "shortcutTrick": "Robert May estimate = 7 million species."
  },
  {
    "id": "rp-neet10-q130",
    "track": "NEET",
    "subject": "Biology",
    "chapterId": "neet-set10-130",
    "chapterName": "Biodiversity and Conservation",
    "ncertRef": "NCERT 2026-27 (Biodiversity and Conservation)",
    "yearTag": "NEET PYQ",
    "format": "MCQ",
    "difficulty": "Easy",
    "prompt": "Which of the following is considered an ex-situ conservation method for endangered plant species?",
    "options": [
      "Biosphere Reserve",
      "National Park",
      "Botanical Garden",
      "Wildlife Sanctuary"
    ],
    "correctIndex": 2,
    "solutionSteps": [
      "Ex-situ conservation involves off-site conservation of species outside their natural habitats.",
      "Botanical gardens, zoological parks, and seed/gene banks are ex-situ methods, whereas National Parks, Sanctuaries, and Biosphere Reserves are in-situ methods."
    ],
    "hinglishMentorNote": "Ex-situ = unke natural ghar ke bahar protect karna, jaise Botanical Garden, Zoo, Seed bank! Isliye Option (C) bilkul sahi answer hai.",
    "shortcutTrick": "Botanical garden = Ex-situ conservation."
  },
  {
    "id": "rp-neet10-q131",
    "track": "NEET",
    "subject": "Biology",
    "chapterId": "neet-set10-131",
    "chapterName": "Morphology of Flowering Plants",
    "ncertRef": "NCERT 2026-27 (Morphology of Flowering Plants)",
    "yearTag": "NEET PYQ",
    "format": "MCQ",
    "difficulty": "Moderate",
    "prompt": "Pneumatophores, which are specialized respiratory roots that grow vertically upwards, are found in:",
    "options": [
      "Rhizophora",
      "Banyan",
      "Maize",
      "Curcuma"
    ],
    "correctIndex": 0,
    "solutionSteps": [
      "In halophytic mangrove plants growing in swampy areas, soil lacks adequate oxygen for root respiration.",
      "Rhizophora produces specialized respiratory roots called pneumatophores that grow vertically upwards (negatively geotropic) to obtain oxygen."
    ],
    "hinglishMentorNote": "Swampy aur marshy areas mein oxygen lene ke liye Rhizophora ki roots zameen se upar nikal aati hain jinhe pneumatophores kehte hain. Isliye Option (A) bilkul sahi hai.",
    "shortcutTrick": "Rhizophora = Respiratory roots (Pneumatophores)."
  },
  {
    "id": "rp-neet10-q132",
    "track": "NEET",
    "subject": "Biology",
    "chapterId": "neet-set10-132",
    "chapterName": "Morphology of Flowering Plants",
    "ncertRef": "NCERT 2026-27 (Morphology of Flowering Plants)",
    "yearTag": "NEET PYQ",
    "format": "MCQ",
    "difficulty": "Tough",
    "prompt": "A sterile stamen that does not produce viable pollen grains is known as:",
    "options": [
      "Staminode",
      "Pistillode",
      "Stipule",
      "Spadix"
    ],
    "correctIndex": 0,
    "solutionSteps": [
      "A sterile stamen is termed a staminode.",
      "A sterile pistil or carpel is called a pistillode."
    ],
    "hinglishMentorNote": "Sterile stamen ko Staminode kehte hain, aur sterile pistil ko pistillode kehte hain! Isliye Option (A) bilkul sahi answer hai.",
    "shortcutTrick": "Sterile stamen = Staminode."
  },
  {
    "id": "rp-neet10-q133",
    "track": "NEET",
    "subject": "Biology",
    "chapterId": "neet-set10-133",
    "chapterName": "Anatomy of Flowering Plants",
    "ncertRef": "NCERT 2026-27 (Anatomy of Flowering Plants)",
    "yearTag": "NEET PYQ",
    "format": "MCQ",
    "difficulty": "Easy",
    "prompt": "Casparian strips are waterproof suberin bands present in the radial and tangential walls of which tissue layer?",
    "options": [
      "Epidermis",
      "Endodermis",
      "Pericycle",
      "Exodermis"
    ],
    "correctIndex": 1,
    "solutionSteps": [
      "The endodermis of roots comprises cells with Casparian strips made of suberin on their radial and tangential walls.",
      "This prevents apoplastic water flow into the stele, forcing symplastic passage."
    ],
    "hinglishMentorNote": "Root ki endodermis me suberin ki bani Casparian strips hoti hain jo apoplastic pathway ko block karti hain! Isliye Option (B) bilkul sahi answer hai.",
    "shortcutTrick": "Casparian strips = Endodermis (suberin)."
  },
  {
    "id": "rp-neet10-q134",
    "track": "NEET",
    "subject": "Biology",
    "chapterId": "neet-set10-134",
    "chapterName": "Anatomy of Flowering Plants",
    "ncertRef": "NCERT 2026-27 (Anatomy of Flowering Plants)",
    "yearTag": "NEET PYQ",
    "format": "MCQ",
    "difficulty": "Moderate",
    "prompt": "Companion cells are closely associated with which type of conducting cells in gymnosperms?",
    "options": [
      "Companion cells are absent in gymnosperms, replaced by albuminous cells",
      "Sieve tubes",
      "Vessel elements",
      "Tracheids"
    ],
    "correctIndex": 0,
    "solutionSteps": [
      "Gymnosperms lack sieve tubes and companion cells.",
      "Instead, they have sieve cells and specialized parenchymatous cells called albuminous cells (Strasburger cells)."
    ],
    "hinglishMentorNote": "Gymnosperms me companion cells nahi hote! Unki jagah Albuminous cells aur sieve cells hote hain. Isliye Option (A) bilkul sahi answer hai.",
    "shortcutTrick": "Gymnosperms lack companion cells; have albuminous cells."
  },
  {
    "id": "rp-neet10-q135",
    "track": "NEET",
    "subject": "Biology",
    "chapterId": "neet-set10-135",
    "chapterName": "Plant Kingdom",
    "ncertRef": "NCERT 2026-27 (Plant Kingdom)",
    "yearTag": "NEET PYQ",
    "format": "MCQ",
    "difficulty": "Tough",
    "prompt": "Holdfast, stipe, and frond constitute the plant body in members of which algal class?",
    "options": [
      "Chlorophyceae",
      "Phaeophyceae",
      "Rhodophyceae",
      "Cyanophyceae"
    ],
    "correctIndex": 1,
    "solutionSteps": [
      "Members of Phaeophyceae (brown algae) possess a differentiated multicellular plant body.",
      "The body consists of a basal holdfast for attachment, a stalk called stipe, and a leaf-like photosynthetic organ named frond (e.g., Laminaria, Fucus)."
    ],
    "hinglishMentorNote": "Brown algae (Phaeophyceae) ka plant body substratum se judne ke liye holdfast, stalk ke liye stipe aur photosynthetic frond mein divide hota hai. Isliye Option (B) bilkul sahi hai.",
    "shortcutTrick": "Phaeophyceae body = Holdfast + Stipe + Frond."
  },
  {
    "id": "rp-neet10-q136",
    "track": "NEET",
    "subject": "Biology",
    "chapterId": "neet-set10-136",
    "chapterName": "Plant Kingdom",
    "ncertRef": "NCERT 2026-27 (Plant Kingdom)",
    "yearTag": "NEET PYQ",
    "format": "MCQ",
    "difficulty": "Easy",
    "prompt": "Double fertilization is a unique and characteristic feature of:",
    "options": [
      "Bryophytes",
      "Pteridophytes",
      "Gymnosperms",
      "Angiosperms"
    ],
    "correctIndex": 3,
    "solutionSteps": [
      "In angiosperms, one male gamete fertilizes the egg to form a diploid zygote (syngamy).",
      "The second male gamete fuses with the diploid secondary nucleus to form the triploid endosperm (triple fusion); this dual event is double fertilization."
    ],
    "hinglishMentorNote": "Double fertilization (syngamy aur triple fusion) flowering plants yaani Angiosperms ka ek unique aur exclusive feature hai. Isliye Option (D) bilkul sahi hai.",
    "shortcutTrick": "Double fertilization = Angiosperms only."
  },
  {
    "id": "rp-neet10-q137",
    "track": "NEET",
    "subject": "Biology",
    "chapterId": "neet-set10-137",
    "chapterName": "Cell: The Unit of Life",
    "ncertRef": "NCERT 2026-27 (Cell: The Unit of Life)",
    "yearTag": "NEET PYQ",
    "format": "MCQ",
    "difficulty": "Moderate",
    "prompt": "The arrangement of axonemal microtubules in eukaryotic cilia and flagella is designated as:",
    "options": [
      "9 + 0",
      "9 + 2",
      "8 + 2",
      "9 + 1"
    ],
    "correctIndex": 1,
    "solutionSteps": [
      "The core of eukaryotic cilia and flagella is called the axoneme, which is enclosed by the plasma membrane.",
      "It possesses 9 pairs of radially arranged peripheral doublet microtubules and one central pair of singlet microtubules, termed the '9 + 2' arrangement."
    ],
    "hinglishMentorNote": "Eukaryotic cilia aur flagella ke core (axoneme) mein 9 peripheral doublets aur 2 central singlet microtubules hote hain (9 + 2). Isliye Option (B) bilkul sahi hai.",
    "shortcutTrick": "Cilia/Flagella = 9+2 array (Centriole = 9+0)."
  },
  {
    "id": "rp-neet10-q138",
    "track": "NEET",
    "subject": "Biology",
    "chapterId": "neet-set10-138",
    "chapterName": "Cell Cycle and Cell Division",
    "ncertRef": "NCERT 2026-27 (Cell Cycle and Cell Division)",
    "yearTag": "NEET PYQ",
    "format": "MCQ",
    "difficulty": "Tough",
    "prompt": "Recombinase enzyme activity is prominently observed during which stage of meiosis I?",
    "options": [
      "Leptotene",
      "Zygotene",
      "Pachytene",
      "Diplotene"
    ],
    "correctIndex": 2,
    "solutionSteps": [
      "Crossing over between non-sister chromatids of homologous chromosomes takes place during the pachytene stage of prophase I.",
      "This genetic exchange is an enzyme-mediated process catalyzed by the enzyme recombinase."
    ],
    "hinglishMentorNote": "Meiosis I ke pachytene stage mein non-sister chromatids ke beech crossing over hoti hai jo recombinase enzyme dwara catalyze hoti hai. Isliye Option (C) bilkul sahi hai.",
    "shortcutTrick": "Pachytene = Recombination nodules + Recombinase enzyme."
  },
  {
    "id": "rp-neet10-q139",
    "track": "NEET",
    "subject": "Biology",
    "chapterId": "neet-set10-139",
    "chapterName": "Photosynthesis in Higher Plants",
    "ncertRef": "NCERT 2026-27 (Photosynthesis in Higher Plants)",
    "yearTag": "NEET PYQ",
    "format": "MCQ",
    "difficulty": "Easy",
    "prompt": "In C4 plants, the primary carboxylation occurs in which cells and is catalyzed by which enzyme?",
    "options": [
      "Mesophyll cells, PEP carboxylase",
      "Bundle sheath cells, RuBisCO",
      "Bundle sheath cells, PEP carboxylase",
      "Mesophyll cells, RuBisCO"
    ],
    "correctIndex": 0,
    "solutionSteps": [
      "In C4 plants, atmospheric CO2 enters mesophyll cells where the 3-carbon compound phosphoenolpyruvate (PEP) acts as the primary acceptor.",
      "The reaction is catalyzed by PEP carboxylase (PEPcase) in mesophyll cells, forming 4-carbon oxaloacetic acid (OAA)."
    ],
    "hinglishMentorNote": "C4 plants mein primary CO2 fixation mesophyll cells mein hoti hai aur isko PEP carboxylase enzyme catalyze karta hai. Isliye Option (A) bilkul sahi hai.",
    "shortcutTrick": "C4 Primary Carboxylation = Mesophyll + PEPcase."
  },
  {
    "id": "rp-neet10-q140",
    "track": "NEET",
    "subject": "Biology",
    "chapterId": "neet-set10-140",
    "chapterName": "Photosynthesis in Higher Plants",
    "ncertRef": "NCERT 2026-27 (Photosynthesis in Higher Plants)",
    "yearTag": "NEET PYQ",
    "format": "MCQ",
    "difficulty": "Moderate",
    "prompt": "Bundle sheath cells of C4 plants are characterized by:",
    "options": [
      "Thin walls, no intercellular spaces, and large intercellular spaces",
      "Thick walls impervious to gas exchange, no intercellular spaces, and large number of chloroplasts",
      "Absence of chloroplasts and presence of large grana",
      "Thin walls and large grana with low starch content"
    ],
    "correctIndex": 1,
    "solutionSteps": [
      "Bundle sheath cells surround the vascular bundles in C4 leaves, forming the characteristic Kranz anatomy.",
      "As per NCERT, these cells feature thick walls impervious to gaseous exchange, absence of intercellular spaces, and a large number of chloroplasts."
    ],
    "hinglishMentorNote": "C4 plants ki bundle sheath cells ki walls thick hoti hain jo gas ke liye impermeable hain, inme koi intercellular spaces nahi hoti aur chloroplasts bohot saare hote hain. Isliye Option (B) bilkul sahi hai.",
    "shortcutTrick": "Kranz anatomy: Thick walls, no intercellular spaces, abundant chloroplasts."
  },
  {
    "id": "rp-neet10-q141",
    "track": "NEET",
    "subject": "Biology",
    "chapterId": "neet-set10-141",
    "chapterName": "Respiration in Plants",
    "ncertRef": "NCERT 2026-27 (Respiration in Plants)",
    "yearTag": "NEET PYQ",
    "format": "MCQ",
    "difficulty": "Tough",
    "prompt": "Which of the following metabolites enters the citric acid (Krebs) cycle by combining with oxaloacetate?",
    "options": [
      "Pyruvate",
      "Acetyl CoA",
      "Citrate",
      "Succinate"
    ],
    "correctIndex": 1,
    "solutionSteps": [
      "Pyruvate from glycolysis undergoes oxidative decarboxylation to form 2-carbon Acetyl CoA.",
      "Acetyl CoA condenses with 4-carbon oxaloacetic acid (OAA) and water in the presence of citrate synthase to form 6-carbon citric acid."
    ],
    "hinglishMentorNote": "Krebs cycle start karne ke liye 2-carbon Acetyl CoA 4-carbon oxaloacetate ke saath combine hokar citrate banata hai. Isliye Option (B) bilkul sahi hai.",
    "shortcutTrick": "Acetyl CoA (2C) + OAA (4C) -> Citric Acid (6C)."
  },
  {
    "id": "rp-neet10-q142",
    "track": "NEET",
    "subject": "Biology",
    "chapterId": "neet-set10-142",
    "chapterName": "Respiration in Plants",
    "ncertRef": "NCERT 2026-27 (Respiration in Plants)",
    "yearTag": "NEET PYQ",
    "format": "MCQ",
    "difficulty": "Easy",
    "prompt": "In the mitochondrial electron transport system, complex IV is known as:",
    "options": [
      "NADH dehydrogenase",
      "Succinate dehydrogenase",
      "Cytochrome c reductase",
      "Cytochrome c oxidase"
    ],
    "correctIndex": 3,
    "solutionSteps": [
      "Complex IV of the mitochondrial ETS is cytochrome c oxidase complex.",
      "It contains cytochromes a and a3 along with two copper centers, transferring electrons from reduced cytochrome c to terminal electron acceptor O2."
    ],
    "hinglishMentorNote": "Mitochondrial electron transport system mein Complex IV ko Cytochrome c oxidase kehte hain jisme cytochromes a, a3 aur 2 copper centers hote hain. Isliye Option (D) bilkul sahi hai.",
    "shortcutTrick": "Complex IV = Cytochrome c oxidase (transfers electrons to O2)."
  },
  {
    "id": "rp-neet10-q143",
    "track": "NEET",
    "subject": "Biology",
    "chapterId": "neet-set10-143",
    "chapterName": "Plant Growth and Development",
    "ncertRef": "NCERT 2026-27 (Plant Growth and Development)",
    "yearTag": "NEET PYQ",
    "format": "MCQ",
    "difficulty": "Moderate",
    "prompt": "Bakane (foolish seedling) disease of rice seedlings led to the discovery of which plant growth regulator?",
    "options": [
      "Auxin",
      "Gibberellin",
      "Cytokinin",
      "Ethylene"
    ],
    "correctIndex": 1,
    "solutionSteps": [
      "The bakanae disease of rice seedlings is caused by the fungal pathogen Gibberella fujikuroi.",
      "E. Kurosawa discovered that sterile filtrates of this fungus caused symptoms in uninfected seedlings, leading to the isolation of gibberellins."
    ],
    "hinglishMentorNote": "Bakanae (foolish seedling) disease Gibberella fujikuroi fungus se hoti thi, jisse Gibberellin discover hua! Isliye Option (B) bilkul sahi answer hai.",
    "shortcutTrick": "Bakane disease of rice = Gibberellin."
  },
  {
    "id": "rp-neet10-q144",
    "track": "NEET",
    "subject": "Biology",
    "chapterId": "neet-set10-144",
    "chapterName": "Sexual Reproduction in Flowering Plants",
    "ncertRef": "NCERT 2026-27 (Sexual Reproduction in Flowering Plants)",
    "yearTag": "NEET PYQ",
    "format": "MCQ",
    "difficulty": "Tough",
    "prompt": "Persistent nucellus remaining in seeds such as black pepper and beet is termed:",
    "options": [
      "Perisperm",
      "Endosperm",
      "Pericarp",
      "Scutellum"
    ],
    "correctIndex": 0,
    "solutionSteps": [
      "In a few seeds such as black pepper and beet, remnants of nucellus are also persistent.",
      "This residual, persistent nucellus is called perisperm."
    ],
    "hinglishMentorNote": "Black pepper aur beet me bacha hua nucellus Perisperm kehlata hai (ye diploid 2n hota hai)! Isliye Option (A) bilkul sahi answer hai.",
    "shortcutTrick": "Persistent nucellus = Perisperm."
  },
  {
    "id": "rp-neet10-q145",
    "track": "NEET",
    "subject": "Biology",
    "chapterId": "neet-set10-145",
    "chapterName": "Principles of Inheritance and Variation",
    "ncertRef": "NCERT 2026-27 (Principles of Inheritance and Variation)",
    "yearTag": "NEET PYQ",
    "format": "MCQ",
    "difficulty": "Easy",
    "prompt": "In Mirabilis jalapa (four o'clock plant), crossing a homozygous red-flowered plant with a homozygous white-flowered plant produces pink-flowered progeny in F1. This is due to:",
    "options": [
      "Codominance",
      "Incomplete dominance",
      "Epistasis",
      "Pleiotropy"
    ],
    "correctIndex": 1,
    "solutionSteps": [
      "In incomplete dominance, the F1 phenotype does not resemble either of the parents and is in between the two.",
      "In Mirabilis jalapa, red (RR) × white (rr) yields all pink (Rr) F1 progeny, and a 1:2:1 genotypic and phenotypic ratio in F2."
    ],
    "hinglishMentorNote": "Mirabilis jalapa aur Antirrhinum (snapdragon) me Red aur White milkar Pink banate hain = Incomplete dominance! Isliye Option (B) bilkul sahi answer hai.",
    "shortcutTrick": "Red × White → Pink = Incomplete dominance."
  },
  {
    "id": "rp-neet10-q146",
    "track": "NEET",
    "subject": "Biology",
    "chapterId": "neet-set10-146",
    "chapterName": "Molecular Basis of Inheritance",
    "ncertRef": "NCERT 2026-27 (Molecular Basis of Inheritance)",
    "yearTag": "NEET PYQ",
    "format": "MCQ",
    "difficulty": "Moderate",
    "prompt": "Which of the following non-sense (stop) codons is also known as the 'amber' codon?",
    "options": [
      "UAA",
      "UAG",
      "UGA",
      "AUG"
    ],
    "correctIndex": 1,
    "solutionSteps": [
      "The three stop codons are UAG (Amber), UAA (Ochre), and UGA (Opal).",
      "AUG is the initiation codon coding for methionine."
    ],
    "hinglishMentorNote": "Stop codons: UAG = Amber, UAA = Ochre, UGA = Opal! Isliye Option (B) bilkul sahi answer hai.",
    "shortcutTrick": "UAG = Amber codon."
  },
  {
    "id": "rp-neet10-q147",
    "track": "NEET",
    "subject": "Biology",
    "chapterId": "neet-set10-147",
    "chapterName": "Molecular Basis of Inheritance",
    "ncertRef": "NCERT 2026-27 (Molecular Basis of Inheritance)",
    "yearTag": "NEET PYQ",
    "format": "MCQ",
    "difficulty": "Tough",
    "prompt": "During transcription in prokaryotes, which factor is required by RNA polymerase for the specific initiation of transcription?",
    "options": [
      "Rho (ρ) factor",
      "Sigma (σ) factor",
      "Beta (β) subunit",
      "Alpha (α) subunit"
    ],
    "correctIndex": 1,
    "solutionSteps": [
      "In prokaryotes, RNA polymerase core enzyme requires the Sigma (σ) factor to recognize the promoter region and initiate transcription.",
      "The Rho (ρ) factor is responsible for transcription termination."
    ],
    "hinglishMentorNote": "Initiation ke liye Sigma (σ) factor chahiye hota hai, aur Termination ke liye Rho (ρ) factor chahiye hota hai! Isliye Option (B) bilkul sahi answer hai.",
    "shortcutTrick": "Initiation = Sigma (σ); Termination = Rho (ρ)."
  },
  {
    "id": "rp-neet10-q148",
    "track": "NEET",
    "subject": "Biology",
    "chapterId": "neet-set10-148",
    "chapterName": "Biotechnology: Principles and Processes",
    "ncertRef": "NCERT 2026-27 (Biotechnology: Principles and Processes)",
    "yearTag": "NEET PYQ",
    "format": "MCQ",
    "difficulty": "Easy",
    "prompt": "The restriction endonuclease EcoRI specifically recognizes which six base-pair palindromic nucleotide sequence?",
    "options": [
      "5'-GAATTC-3' and 3'-CTTAAG-5'",
      "5'-GGATCC-3' and 3'-CCTAGG-5'",
      "5'-AAGCTT-3' and 3'-TTCGAA-5'",
      "5'-AGCT-3' and 3'-TCGA-5'"
    ],
    "correctIndex": 0,
    "solutionSteps": [
      "EcoRI is a type II restriction endonuclease isolated from Escherichia coli RY13.",
      "It recognizes the specific 6 bp palindromic sequence 5'-GAATTC-3' (and complementary 3'-CTTAAG-5') and cuts between G and A on both strands."
    ],
    "hinglishMentorNote": "Restriction enzyme EcoRI DNA ko 5'-GAATTC-3' sequence par identify karke G aur A ke beech cut karta hai. Isliye Option (A) bilkul sahi hai.",
    "shortcutTrick": "EcoRI = GAATTC (Cut between G and A)."
  },
  {
    "id": "rp-neet10-q149",
    "track": "NEET",
    "subject": "Biology",
    "chapterId": "neet-set10-149",
    "chapterName": "Organisms and Populations",
    "ncertRef": "NCERT 2026-27 (Organisms and Populations)",
    "yearTag": "NEET PYQ",
    "format": "MCQ",
    "difficulty": "Moderate",
    "prompt": "In the logistic growth equation dN/dt = rN((K - N)/K), the term (K - N)/K represents:",
    "options": [
      "Carrying capacity of the environment",
      "Intrinsic rate of natural increase",
      "Environmental resistance to population growth",
      "Biotic potential"
    ],
    "correctIndex": 2,
    "solutionSteps": [
      "In the logistic growth equation, K is the carrying capacity.",
      "The expression (K - N)/K represents the fraction of resources remaining or the environmental resistance against further population increase."
    ],
    "hinglishMentorNote": "dN/dt = rN(1 - N/K) me (K - N)/K environmental resistance ko represent karta hai jo growth ko limit karta hai! Isliye Option (C) bilkul sahi answer hai.",
    "shortcutTrick": "(K - N)/K = Environmental resistance."
  },
  {
    "id": "rp-neet10-q150",
    "track": "NEET",
    "subject": "Biology",
    "chapterId": "neet-set10-150",
    "chapterName": "Ecosystem",
    "ncertRef": "NCERT 2026-27 (Ecosystem)",
    "yearTag": "NEET PYQ",
    "format": "MCQ",
    "difficulty": "Tough",
    "prompt": "The rate of formation of new organic matter by consumers in an ecosystem is designated as:",
    "options": [
      "Gross primary productivity",
      "Net primary productivity",
      "Secondary productivity",
      "Standing crop"
    ],
    "correctIndex": 2,
    "solutionSteps": [
      "Primary productivity is the rate of biomass synthesis by autotrophic producers through photosynthesis.",
      "Secondary productivity is defined as the rate of formation of new organic matter by consumers (heterotrophs)."
    ],
    "hinglishMentorNote": "Ecosystem mein consumers dwara naye organic matter banne ki rate ko secondary productivity kaha jata hai. Isliye Option (C) bilkul sahi hai.",
    "shortcutTrick": "Producers = Primary Productivity; Consumers = Secondary Productivity."
  },
  {
    "id": "rp-neet10-q151",
    "track": "NEET",
    "subject": "Biology",
    "chapterId": "neet-set10-151",
    "chapterName": "Animal Kingdom",
    "ncertRef": "NCERT 2026-27 (Animal Kingdom)",
    "yearTag": "NEET PYQ",
    "format": "MCQ",
    "difficulty": "Easy",
    "prompt": "Water canal system (aquiferous system) with ostia, osculum, and spongocoel lined by choanocytes is a unique diagnostic feature of:",
    "options": [
      "Porifera",
      "Coelenterata",
      "Ctenophora",
      "Echinodermata"
    ],
    "correctIndex": 0,
    "solutionSteps": [
      "Sponges (phylum Porifera) have a unique water transport or canal system.",
      "Water enters through minute pores (ostia) in the body wall into a central cavity, the spongocoel, from where it goes out through the osculum.",
      "Choanocytes or collar cells line the spongocoel and canals."
    ],
    "hinglishMentorNote": "Water canal system aur Choanocytes (collar cells) sirf aur sirf Porifera (sponges) me paye jaate hain! Isliye Option (A) bilkul sahi answer hai.",
    "shortcutTrick": "Water canal system + Choanocytes = Porifera."
  },
  {
    "id": "rp-neet10-q152",
    "track": "NEET",
    "subject": "Biology",
    "chapterId": "neet-set10-152",
    "chapterName": "Animal Kingdom",
    "ncertRef": "NCERT 2026-27 (Animal Kingdom)",
    "yearTag": "NEET PYQ",
    "format": "MCQ",
    "difficulty": "Moderate",
    "prompt": "Which of the following animals belongs to the phylum Ctenophora and exhibits bioluminescence?",
    "options": [
      "Pleurobrachia",
      "Physalia",
      "Pennatula",
      "Gorgonia"
    ],
    "correctIndex": 0,
    "solutionSteps": [
      "Pleurobrachia and Ctenoplana are well-known examples of phylum Ctenophora (comb jellies).",
      "Bioluminescence (the property of a living organism to emit light) is well-marked in ctenophores."
    ],
    "hinglishMentorNote": "Pleurobrachia Ctenophora ka member hai jo bioluminescence (light emit karna) dikhata hai! Isliye Option (A) bilkul sahi answer hai.",
    "shortcutTrick": "Ctenophora + Bioluminescence = Pleurobrachia."
  },
  {
    "id": "rp-neet10-q153",
    "track": "NEET",
    "subject": "Biology",
    "chapterId": "neet-set10-153",
    "chapterName": "Animal Kingdom",
    "ncertRef": "NCERT 2026-27 (Animal Kingdom)",
    "yearTag": "NEET PYQ",
    "format": "MCQ",
    "difficulty": "Tough",
    "prompt": "Flame cells (protonephridia) are the specialized excretory and osmoregulatory structures found in:",
    "options": [
      "Platyhelminthes",
      "Aschelminthes",
      "Annelida",
      "Arthropoda"
    ],
    "correctIndex": 0,
    "solutionSteps": [
      "Flame cells or protonephridia are specialized excretory cells with beating cilia resembling a flickering flame.",
      "They are characteristic of phylum Platyhelminthes (e.g., Planaria, Fasciola) and perform osmoregulation and excretion."
    ],
    "hinglishMentorNote": "Platyhelminthes (flatworms) mein excretion aur osmoregulation ke liye specialized flame cells (protonephridia) hote hain. Isliye Option (A) bilkul sahi hai.",
    "shortcutTrick": "Flame cells = Flatworms (Platyhelminthes)."
  },
  {
    "id": "rp-neet10-q154",
    "track": "NEET",
    "subject": "Biology",
    "chapterId": "neet-set10-154",
    "chapterName": "Structural Organisation in Animals",
    "ncertRef": "NCERT 2026-27 (Structural Organisation in Animals)",
    "yearTag": "NEET PYQ",
    "format": "MCQ",
    "difficulty": "Easy",
    "prompt": "The ciliated columnar epithelial cells in humans are mainly found in:",
    "options": [
      "Bronchioles and Fallopian tubes",
      "Eustachian tube and stomach",
      "Bile duct and esophagus",
      "Proximal convoluted tubule of nephron"
    ],
    "correctIndex": 0,
    "solutionSteps": [
      "Ciliated epithelium consists of cells bearing cilia on their free surface.",
      "They are mainly present in the inner surface of hollow organs like bronchioles and fallopian tubes to move particles or mucus in a specific direction."
    ],
    "hinglishMentorNote": "Ciliated columnar epithelium particles ya mucus ko ek direction me move karta hai, ye bronchioles aur fallopian tubes me milta hai! Isliye Option (A) bilkul sahi answer hai.",
    "shortcutTrick": "Ciliated epithelium = Bronchioles & Fallopian tubes."
  },
  {
    "id": "rp-neet10-q155",
    "track": "NEET",
    "subject": "Biology",
    "chapterId": "neet-set10-155",
    "chapterName": "Structural Organisation in Animals",
    "ncertRef": "NCERT 2026-27 (Structural Organisation in Animals)",
    "yearTag": "NEET PYQ",
    "format": "MCQ",
    "difficulty": "Moderate",
    "prompt": "In male frogs (Rana tigrina), sperms are conveyed from the testes to the kidneys via:",
    "options": [
      "10 to 12 vasa efferentia",
      "A single vas deferens",
      "Bidder's canal directly without entering kidneys",
      "Urinary bladder"
    ],
    "correctIndex": 0,
    "solutionSteps": [
      "In male frogs, 10-12 vasa efferentia arise from the testes, enter the kidneys on their side, and open into Bidder's canal.",
      "It finally communicates with the urinogenital duct."
    ],
    "hinglishMentorNote": "Male frog me testes se 10-12 vasa efferentia nikalti hain jo kidney me jaakar Bidder's canal me open hoti hain! Isliye Option (A) bilkul sahi answer hai.",
    "shortcutTrick": "Frog testes to kidney = 10-12 vasa efferentia."
  },
  {
    "id": "rp-neet10-q156",
    "track": "NEET",
    "subject": "Biology",
    "chapterId": "neet-set10-156",
    "chapterName": "Biomolecules",
    "ncertRef": "NCERT 2026-27 (Biomolecules)",
    "yearTag": "NEET PYQ",
    "format": "MCQ",
    "difficulty": "Tough",
    "prompt": "A non-protein chemical compound or metallic ion that is required for an enzyme's biological activity is called:",
    "options": [
      "Apoenzyme",
      "Cofactor",
      "Holoprotein",
      "Isozyme"
    ],
    "correctIndex": 1,
    "solutionSteps": [
      "Enzymes are composed of one or several polypeptide chains.",
      "In many cases, non-protein constituents called cofactors are bound to the enzyme to make the enzyme catalytically active. The protein portion alone is called the apoenzyme."
    ],
    "hinglishMentorNote": "Holoenzyme = Apoenzyme (protein part) + Cofactor (non-protein part). Bina cofactor ke enzyme active nahi hota! Isliye Option (B) bilkul sahi answer hai.",
    "shortcutTrick": "Non-protein component of enzyme = Cofactor."
  },
  {
    "id": "rp-neet10-q157",
    "track": "NEET",
    "subject": "Biology",
    "chapterId": "neet-set10-157",
    "chapterName": "Biomolecules",
    "ncertRef": "NCERT 2026-27 (Biomolecules)",
    "yearTag": "NEET PYQ",
    "format": "MCQ",
    "difficulty": "Easy",
    "prompt": "Which of the following is a competitive inhibitor of the enzyme succinate dehydrogenase?",
    "options": [
      "Malonate",
      "Oxaloacetate",
      "Citrate",
      "Fumarate"
    ],
    "correctIndex": 0,
    "solutionSteps": [
      "Competitive inhibitors closely resemble the substrate in molecular structure and compete for the active site of the enzyme.",
      "Malonate closely mimics succinate and binds competitively to succinate dehydrogenase, arresting fumarate formation."
    ],
    "hinglishMentorNote": "Malonate ka molecular structure succinate se milta-julta hota hai, isliye ye succinate dehydrogenase ko competitively inhibit karta hai. Isliye Option (A) bilkul sahi hai.",
    "shortcutTrick": "Succinate competitor = Malonate (Classic competitive inhibition)."
  },
  {
    "id": "rp-neet10-q158",
    "track": "NEET",
    "subject": "Biology",
    "chapterId": "neet-set10-158",
    "chapterName": "Breathing and Exchange of Gases",
    "ncertRef": "NCERT 2026-27 (Breathing and Exchange of Gases)",
    "yearTag": "NEET PYQ",
    "format": "MCQ",
    "difficulty": "Moderate",
    "prompt": "Tidal volume and Expiratory reserve volume of an athlete are 500 mL and 1000 mL respectively. What will be his Expiratory Capacity if the residual volume is 1200 mL?",
    "options": [
      "1500 mL",
      "1700 mL",
      "2200 mL",
      "2700 mL"
    ],
    "correctIndex": 0,
    "solutionSteps": [
      "Expiratory Capacity (EC) is the total volume of air a person can expire after a normal inspiration.",
      "EC = Tidal Volume (TV) + Expiratory Reserve Volume (ERV).",
      "EC = 500 mL + 1000 mL = 1500 mL."
    ],
    "hinglishMentorNote": "Expiratory Capacity = TV + ERV = 500 + 1000 = 1500 mL! Residual volume EC me add nahi hota, FRC me hota hai. Isliye Option (A) bilkul sahi answer hai.",
    "shortcutTrick": "EC = TV + ERV = 500 + 1000 = 1500 mL."
  },
  {
    "id": "rp-neet10-q159",
    "track": "NEET",
    "subject": "Biology",
    "chapterId": "neet-set10-159",
    "chapterName": "Breathing and Exchange of Gases",
    "ncertRef": "NCERT 2026-27 (Breathing and Exchange of Gases)",
    "yearTag": "NEET PYQ",
    "format": "MCQ",
    "difficulty": "Tough",
    "prompt": "The partial pressure of oxygen (pO₂) in alveolar air and deoxygenated blood are respectively:",
    "options": [
      "104 mm Hg and 40 mm Hg",
      "40 mm Hg and 104 mm Hg",
      "95 mm Hg and 40 mm Hg",
      "159 mm Hg and 40 mm Hg"
    ],
    "correctIndex": 0,
    "solutionSteps": [
      "According to NCERT Table 17.1:",
      "- Alveolar air pO₂ = 104 mm Hg,",
      "- Deoxygenated blood pO₂ = 40 mm Hg,",
      "- Oxygenated blood pO₂ = 95 mm Hg."
    ],
    "hinglishMentorNote": "Alveoli me pO₂ = 104 mm Hg hota hai aur deoxygenated blood me 40 mm Hg hota hai! Isliye Option (A) bilkul sahi answer hai.",
    "shortcutTrick": "Alveoli pO₂ = 104 mm Hg; Deoxygenated blood pO₂ = 40 mm Hg."
  },
  {
    "id": "rp-neet10-q160",
    "track": "NEET",
    "subject": "Biology",
    "chapterId": "neet-set10-160",
    "chapterName": "Body Fluids and Circulation",
    "ncertRef": "NCERT 2026-27 (Body Fluids and Circulation)",
    "yearTag": "NEET PYQ",
    "format": "MCQ",
    "difficulty": "Easy",
    "prompt": "Erythroblastosis fetalis can occur when:",
    "options": [
      "Rh-negative mother carries an Rh-positive fetus",
      "Rh-positive mother carries an Rh-negative fetus",
      "Both father and mother are Rh-negative",
      "Both mother and fetus are Rh-positive"
    ],
    "correctIndex": 0,
    "solutionSteps": [
      "Erythroblastosis fetalis arises from Rh incompatibility between the Rh-negative blood of a pregnant mother and Rh-positive blood of the fetus.",
      "Maternal antibodies (anti-Rh IgG) cross the placenta and destroy fetal red blood cells."
    ],
    "hinglishMentorNote": "Rh-negative mummy aur Rh-positive bachha (second pregnancy) me maternal anti-Rh antibodies cross karke fetal RBCs ko destroy karti hain = Erythroblastosis fetalis! Isliye Option (A) bilkul sahi answer hai.",
    "shortcutTrick": "Rh⁻ mother + Rh⁺ fetus = Erythroblastosis fetalis."
  },
  {
    "id": "rp-neet10-q161",
    "track": "NEET",
    "subject": "Biology",
    "chapterId": "neet-set10-161",
    "chapterName": "Body Fluids and Circulation",
    "ncertRef": "NCERT 2026-27 (Body Fluids and Circulation)",
    "yearTag": "NEET PYQ",
    "format": "MCQ",
    "difficulty": "Moderate",
    "prompt": "In a standard normal electrocardiogram (ECG), the T-wave represents:",
    "options": [
      "Depolarisation of the atria",
      "Depolarisation of the ventricles",
      "Repolarisation of the ventricles",
      "Repolarisation of the atria"
    ],
    "correctIndex": 2,
    "solutionSteps": [
      "In a standard ECG:",
      "- P-wave represents depolarisation of the atria,",
      "- QRS complex represents depolarisation of the ventricles,",
      "- T-wave represents ventricular repolarisation (return from excited to normal state)."
    ],
    "hinglishMentorNote": "ECG waves: P = Atrial depolarisation, QRS = Ventricular depolarisation, T = Ventricular repolarisation! Isliye Option (C) bilkul sahi answer hai.",
    "shortcutTrick": "T-wave = Ventricular repolarisation."
  },
  {
    "id": "rp-neet10-q162",
    "track": "NEET",
    "subject": "Biology",
    "chapterId": "neet-set10-162",
    "chapterName": "Excretory Products and their Elimination",
    "ncertRef": "NCERT 2026-27 (Excretory Products and their Elimination)",
    "yearTag": "NEET PYQ",
    "format": "MCQ",
    "difficulty": "Tough",
    "prompt": "Which portion of the loop of Henle is permeable to water but virtually impermeable to electrolytes?",
    "options": [
      "Descending limb of loop of Henle",
      "Ascending limb of loop of Henle",
      "Proximal convoluted tubule",
      "Distal convoluted tubule"
    ],
    "correctIndex": 0,
    "solutionSteps": [
      "The descending limb of loop of Henle is permeable to water but almost impermeable to electrolytes, which concentrates the filtrate as it moves downwards.",
      "The ascending limb is impermeable to water but allows transport of electrolytes."
    ],
    "hinglishMentorNote": "Henle's loop ka Descending limb paani (water) ke liye permeable hai par salt ke liye impermeable, isliye filtrate concentrate hota jata hai! Isliye Option (A) bilkul sahi answer hai.",
    "shortcutTrick": "Descending limb = Water permeable, electrolyte impermeable."
  },
  {
    "id": "rp-neet10-q163",
    "track": "NEET",
    "subject": "Biology",
    "chapterId": "neet-set10-163",
    "chapterName": "Excretory Products and their Elimination",
    "ncertRef": "NCERT 2026-27 (Excretory Products and their Elimination)",
    "yearTag": "NEET PYQ",
    "format": "MCQ",
    "difficulty": "Easy",
    "prompt": "Juxtaglomerular apparatus (JGA) releases renin in response to a fall in:",
    "options": [
      "Glomerular filtration rate (GFR) / blood pressure",
      "Blood colloidal osmotic pressure",
      "Atrial natriuretic peptide (ANP)",
      "Blood glucose concentration"
    ],
    "correctIndex": 0,
    "solutionSteps": [
      "A fall in glomerular blood flow / glomerular blood pressure / GFR activates the JG cells to release renin.",
      "Renin converts angiotensinogen to angiotensin I, triggering the RAAS cascade to restore GFR."
    ],
    "hinglishMentorNote": "Jab BP ya GFR kam ho jata hai, tab JG cells Renin release karte hain taaki RAAS pathway activate ho aur BP normal ho sake! Isliye Option (A) bilkul sahi answer hai.",
    "shortcutTrick": "Fall in GFR/BP triggers Renin release."
  },
  {
    "id": "rp-neet10-q164",
    "track": "NEET",
    "subject": "Biology",
    "chapterId": "neet-set10-164",
    "chapterName": "Locomotion and Movement",
    "ncertRef": "NCERT 2026-27 (Locomotion and Movement)",
    "yearTag": "NEET PYQ",
    "format": "MCQ",
    "difficulty": "Moderate",
    "prompt": "In the human pelvic girdle, the deep cup-shaped socket formed at the point of fusion of the ilium, ischium, and pubis that articulates with the head of the femur is known as the:",
    "options": [
      "Acetabulum",
      "Glenoid cavity",
      "Obturator foramen",
      "Acromion process"
    ],
    "correctIndex": 0,
    "solutionSteps": [
      "Each half of the pelvic girdle consists of a coxal bone formed by the fusion of three bones: ilium, ischium, and pubis.",
      "At the point of fusion of these three bones is a deep socket called the acetabulum, to which the head of the thigh bone (femur) articulates to form the hip joint."
    ],
    "hinglishMentorNote": "Pectoral girdle me head of humerus ke liye Glenoid cavity hoti hai, jabki Pelvic girdle me head of femur ke liye Acetabulum hota hai! Isliye Option (A) bilkul sahi answer hai.",
    "shortcutTrick": "Pelvic girdle + Head of femur = Acetabulum."
  },
  {
    "id": "rp-neet10-q165",
    "track": "NEET",
    "subject": "Biology",
    "chapterId": "neet-set10-165",
    "chapterName": "Locomotion and Movement",
    "ncertRef": "NCERT 2026-27 (Locomotion and Movement)",
    "yearTag": "NEET PYQ",
    "format": "MCQ",
    "difficulty": "Tough",
    "prompt": "The pivot joint between the atlas and axis vertebrae allows which type of head movement?",
    "options": [
      "Side to side rotation ('no' movement)",
      "Flexion and extension ('yes' nodding movement)",
      "Gliding movement",
      "Inversion and eversion"
    ],
    "correctIndex": 0,
    "solutionSteps": [
      "The joint between the atlas and axis is a pivot synovial joint.",
      "It allows rotation of the head from side to side (the 'no' movement), whereas nodding ('yes' movement) occurs at the atlanto-occipital condylar joint."
    ],
    "hinglishMentorNote": "Atlas aur Axis ke beech Pivot joint hota hai jo gardan ko side-to-side ghumaane ('no' gesture) deta hai! Isliye Option (A) bilkul sahi answer hai.",
    "shortcutTrick": "Atlas-Axis = Pivot joint (rotation)."
  },
  {
    "id": "rp-neet10-q166",
    "track": "NEET",
    "subject": "Biology",
    "chapterId": "neet-set10-166",
    "chapterName": "Neural Control and Coordination",
    "ncertRef": "NCERT 2026-27 (Neural Control and Coordination)",
    "yearTag": "NEET PYQ",
    "format": "MCQ",
    "difficulty": "Easy",
    "prompt": "The resting membrane potential of a neuron (-70 mV) is primarily maintained by:",
    "options": [
      "Na⁺/K⁺ ATPase pump pumping 3 Na⁺ outwards for 2 K⁺ inwards",
      "Passive diffusion of equal amounts of Na⁺ and K⁺",
      "Voltage-gated calcium channels",
      "Active influx of chloride ions"
    ],
    "correctIndex": 0,
    "solutionSteps": [
      "The resting axonal membrane is selectively permeable to K+ and relatively impermeable to Na+.",
      "The resting potential is actively maintained by the electrogenic Na+/K+ ATPase pump, which expels 3 Na+ ions outwards for every 2 K+ ions pumped inward."
    ],
    "hinglishMentorNote": "Neuron ki resting state (-70 mV) ko maintain karne ke liye Na+/K+ pump actively 3 Na+ bahar aur 2 K+ andar transport karta hai. Isliye Option (A) bilkul sahi hai.",
    "shortcutTrick": "3 Na+ OUT, 2 K+ IN via Na+/K+ ATPase."
  },
  {
    "id": "rp-neet10-q167",
    "track": "NEET",
    "subject": "Biology",
    "chapterId": "neet-set10-167",
    "chapterName": "Neural Control and Coordination",
    "ncertRef": "NCERT 2026-27 (Neural Control and Coordination)",
    "yearTag": "NEET PYQ",
    "format": "MCQ",
    "difficulty": "Moderate",
    "prompt": "Which part of the human brain contains centers for controlling body temperature, urge for eating and drinking, and autonomic functions?",
    "options": [
      "Hypothalamus",
      "Cerebellum",
      "Medulla oblongata",
      "Corpus callosum"
    ],
    "correctIndex": 0,
    "solutionSteps": [
      "The hypothalamus lies at the base of the thalamus.",
      "It contains a number of centers which control body temperature, urge for eating (hunger), and drinking (thirst), and secretes neurohormones."
    ],
    "hinglishMentorNote": "Body temperature, hunger, aur thirst ko regulate karne wala master control center Hypothalamus hai! Isliye Option (A) bilkul sahi answer hai.",
    "shortcutTrick": "Thermoregulation, hunger, thirst = Hypothalamus."
  },
  {
    "id": "rp-neet10-q168",
    "track": "NEET",
    "subject": "Biology",
    "chapterId": "neet-set10-168",
    "chapterName": "Chemical Coordination and Integration",
    "ncertRef": "NCERT 2026-27 (Chemical Coordination and Integration)",
    "yearTag": "NEET PYQ",
    "format": "MCQ",
    "difficulty": "Tough",
    "prompt": "Graves' disease is an autoimmune condition caused by:",
    "options": [
      "Hyperthyroidism due to autoantibodies stimulating the TSH receptor",
      "Hypothyroidism due to iodine deficiency",
      "Hyposecretion of adrenal cortex hormones",
      "Hypersecretion of growth hormone in adults"
    ],
    "correctIndex": 0,
    "solutionSteps": [
      "Graves' disease is an autoimmune disorder that causes hyperthyroidism.",
      "Abnormal antibodies (thyroid-stimulating immunoglobulins) mimic TSH and continuously stimulate thyroid hormone secretion, leading to exophthalmos (protruding eyeballs) and enlarged thyroid gland."
    ],
    "hinglishMentorNote": "Graves' disease ek autoimmune hyperthyroidism hai jisme eyeballs bahar nikal aati hain (exophthalmic goitre)! Isliye Option (A) bilkul sahi answer hai.",
    "shortcutTrick": "Graves' disease = Hyperthyroidism (autoimmune)."
  },
  {
    "id": "rp-neet10-q169",
    "track": "NEET",
    "subject": "Biology",
    "chapterId": "neet-set10-169",
    "chapterName": "Chemical Coordination and Integration",
    "ncertRef": "NCERT 2026-27 (Chemical Coordination and Integration)",
    "yearTag": "NEET PYQ",
    "format": "MCQ",
    "difficulty": "Easy",
    "prompt": "Which of the following hormones acts via an intracellular nuclear receptor rather than a membrane-bound second messenger system?",
    "options": [
      "Estrogen",
      "Epinephrine",
      "FSH",
      "Insulin"
    ],
    "correctIndex": 0,
    "solutionSteps": [
      "Steroid hormones (such as estrogen, progesterone, testosterone, cortisol) and thyroid hormones are lipid-soluble.",
      "They pass through the cell membrane and bind to intracellular receptors to regulate gene expression directly, unlike peptide hormones which act via secondary messengers (cAMP, IP₃)."
    ],
    "hinglishMentorNote": "Steroid hormones (jaise Estrogen, Cortisol) lipid-soluble hote hain, isliye seedha cell ke andar jakar nuclear receptor se bind karte hain! Isliye Option (A) bilkul sahi answer hai.",
    "shortcutTrick": "Intracellular receptor = Steroid hormones (Estrogen)."
  },
  {
    "id": "rp-neet10-q170",
    "track": "NEET",
    "subject": "Biology",
    "chapterId": "neet-set10-170",
    "chapterName": "Human Reproduction",
    "ncertRef": "NCERT 2026-27 (Human Reproduction)",
    "yearTag": "NEET PYQ",
    "format": "MCQ",
    "difficulty": "Moderate",
    "prompt": "Sertoli cells present in the germinal epithelium of seminiferous tubules are regulated by which pituitary gonadotropin?",
    "options": [
      "FSH (Follicle Stimulating Hormone)",
      "LH (Luteinizing Hormone)",
      "Prolactin",
      "Oxytocin"
    ],
    "correctIndex": 0,
    "solutionSteps": [
      "FSH acts on the Sertoli cells and stimulates secretion of some factors which help in the process of spermiogenesis.",
      "LH acts at the Leydig cells and stimulates synthesis and secretion of androgens."
    ],
    "hinglishMentorNote": "Mnemonic: 'L' for Leydig acts via LH; 'S' for Sertoli acts via FSH! Isliye Option (A) bilkul sahi answer hai.",
    "shortcutTrick": "FSH acts on Sertoli cells; LH acts on Leydig cells."
  },
  {
    "id": "rp-neet10-q171",
    "track": "NEET",
    "subject": "Biology",
    "chapterId": "neet-set10-171",
    "chapterName": "Human Reproduction",
    "ncertRef": "NCERT 2026-27 (Human Reproduction)",
    "yearTag": "NEET PYQ",
    "format": "MCQ",
    "difficulty": "Tough",
    "prompt": "The primary trigger for the rupture of the Graafian follicle and release of the ovum (ovulation) during a normal menstrual cycle is:",
    "options": [
      "Surge of Luteinizing Hormone (LH surge)",
      "Sudden fall in Progesterone level",
      "Maximum peak of Oxytocin",
      "Sharp decline in Estrogen"
    ],
    "correctIndex": 0,
    "solutionSteps": [
      "Around the 14th day of the menstrual cycle, both LH and FSH attain peak levels.",
      "Rapid secretion of LH induces its maximum level (LH surge), which directly causes rupture of the mature Graafian follicle and release of the ovum."
    ],
    "hinglishMentorNote": "Menstrual cycle ke mid (14th day) par LH hormone ka peak level (LH surge) Graafian follicle ko rupture karke ovulation trigger karta hai. Isliye Option (A) bilkul sahi hai.",
    "shortcutTrick": "LH surge = Ovulation trigger on Day 14."
  },
  {
    "id": "rp-neet10-q172",
    "track": "NEET",
    "subject": "Biology",
    "chapterId": "neet-set10-172",
    "chapterName": "Human Reproduction",
    "ncertRef": "NCERT 2026-27 (Human Reproduction)",
    "yearTag": "NEET PYQ",
    "format": "MCQ",
    "difficulty": "Easy",
    "prompt": "Which hormone is secreted exclusively by the placenta during human pregnancy and is used as the basis for urine pregnancy tests?",
    "options": [
      "hCG (Human Chorionic Gonadotropin)",
      "Progesterone",
      "Estrogen",
      "Relaxin"
    ],
    "correctIndex": 0,
    "solutionSteps": [
      "Human Chorionic Gonadotropin (hCG) is produced only by the trophoblast cells of the developing placenta.",
      "Its presence in maternal urine is the diagnostic marker used in rapid strip pregnancy tests."
    ],
    "hinglishMentorNote": "Pregnancy test kits urine me hCG detect karti hain jo sirf placenta banata hai! Isliye Option (A) bilkul sahi answer hai.",
    "shortcutTrick": "Urine pregnancy test marker = hCG."
  },
  {
    "id": "rp-neet10-q173",
    "track": "NEET",
    "subject": "Biology",
    "chapterId": "neet-set10-173",
    "chapterName": "Reproductive Health",
    "ncertRef": "NCERT 2026-27 (Reproductive Health)",
    "yearTag": "NEET PYQ",
    "format": "MCQ",
    "difficulty": "Moderate",
    "prompt": "Saheli, an oral contraceptive pill developed by the Central Drug Research Institute (CDRI), Lucknow, contains which active compound?",
    "options": [
      "Centchroman (Ormeloxifene), a non-steroidal selective estrogen receptor modulator",
      "High dose progesterone-only pill",
      "Levonorgestrel with ethinylestradiol",
      "Mifepristone RU-486"
    ],
    "correctIndex": 0,
    "solutionSteps": [
      "Saheli is a 'once-a-week' non-steroidal oral contraceptive pill developed by scientists at CDRI, Lucknow.",
      "It contains Centchroman (ormeloxifene), which is a selective estrogen receptor modulator with very few side effects."
    ],
    "hinglishMentorNote": "Saheli CDRI Lucknow ne banayi thi; ye non-steroidal 'once a week' pill hai jisme Centchroman hota hai! Isliye Option (A) bilkul sahi answer hai.",
    "shortcutTrick": "Saheli = Centchroman (non-steroidal)."
  },
  {
    "id": "rp-neet10-q174",
    "track": "NEET",
    "subject": "Biology",
    "chapterId": "neet-set10-174",
    "chapterName": "Reproductive Health",
    "ncertRef": "NCERT 2026-27 (Reproductive Health)",
    "yearTag": "NEET PYQ",
    "format": "MCQ",
    "difficulty": "Tough",
    "prompt": "In Assisted Reproductive Technology (ART), the procedure where an embryo with up to 8 blastomeres is transferred into the fallopian tube is termed:",
    "options": [
      "ZIFT (Zygote Intra-Fallopian Transfer)",
      "IUT (Intra-Uterine Transfer)",
      "GIFT (Gamete Intra-Fallopian Transfer)",
      "ICSI (Intra-Cytoplasmic Sperm Injection)"
    ],
    "correctIndex": 0,
    "solutionSteps": [
      "The zygote or early embryo (with up to 8 blastomeres) is transferred into the fallopian tube (ZIFT - Zygote Intra-Fallopian Transfer).",
      "Embryos with more than 8 blastomeres are transferred directly into the uterus (IUT - Intra Uterine Transfer)."
    ],
    "hinglishMentorNote": "Up to 8 blastomeres = Fallopian tube me transfer (ZIFT); >8 blastomeres = Uterus me transfer (IUT)! Isliye Option (A) bilkul sahi answer hai.",
    "shortcutTrick": "≤8 blastomeres into fallopian tube = ZIFT."
  },
  {
    "id": "rp-neet10-q175",
    "track": "NEET",
    "subject": "Biology",
    "chapterId": "neet-set10-175",
    "chapterName": "Evolution",
    "ncertRef": "NCERT 2026-27 (Evolution)",
    "yearTag": "NEET PYQ",
    "format": "MCQ",
    "difficulty": "Easy",
    "prompt": "The flippers of penguins and dolphins are classic examples of:",
    "options": [
      "Analogous structures resulting from convergent evolution",
      "Homologous structures resulting from divergent evolution",
      "Vestigial organs inherited from common ancestors",
      "Atavistic structures resulting from mutation"
    ],
    "correctIndex": 0,
    "solutionSteps": [
      "Flippers of penguins (birds) and dolphins (mammals) are anatomically different in origin and structure but perform the same function of swimming.",
      "They are analogous organs evolved due to convergent evolution in an aquatic habitat."
    ],
    "hinglishMentorNote": "Penguin aur dolphin dono ke flippers tairne ke kaam aate hain (same function) par alag origin se hain = Analogous organs (Convergent evolution)! Isliye Option (A) bilkul sahi answer hai.",
    "shortcutTrick": "Penguin & Dolphin flippers = Analogous (Convergent evolution)."
  },
  {
    "id": "rp-neet10-q176",
    "track": "NEET",
    "subject": "Biology",
    "chapterId": "neet-set10-176",
    "chapterName": "Evolution",
    "ncertRef": "NCERT 2026-27 (Evolution)",
    "yearTag": "NEET PYQ",
    "format": "MCQ",
    "difficulty": "Moderate",
    "prompt": "In a population at Hardy-Weinberg equilibrium, the frequency of a recessive allele (a) is 0.4. What is the expected frequency of heterozygous individuals (Aa)?",
    "options": [
      "0.48",
      "0.16",
      "0.36",
      "0.24"
    ],
    "correctIndex": 0,
    "solutionSteps": [
      "Given: q = 0.4.",
      "Since p + q = 1, p = 1 - 0.4 = 0.6.",
      "The frequency of heterozygous individuals (Aa) is 2pq = 2 × 0.6 × 0.4 = 0.48."
    ],
    "hinglishMentorNote": "Hardy-Weinberg formula: p + q = 1 => p = 0.6. Heterozygote frequency = 2pq = 2 × 0.6 × 0.4 = 0.48 (48%)! Isliye Option (A) bilkul sahi answer hai.",
    "shortcutTrick": "2pq = 2 × 0.6 × 0.4 = 0.48."
  },
  {
    "id": "rp-neet10-q177",
    "track": "NEET",
    "subject": "Biology",
    "chapterId": "neet-set10-177",
    "chapterName": "Evolution",
    "ncertRef": "NCERT 2026-27 (Evolution)",
    "yearTag": "NEET PYQ",
    "format": "MCQ",
    "difficulty": "Tough",
    "prompt": "Which hominid fossil discovered in Africa had a cranial capacity of about 650-800 cc and is recognized as the first human-like hominid toolmaker?",
    "options": [
      "Homo habilis",
      "Homo erectus",
      "Neanderthal man",
      "Australopithecus"
    ],
    "correctIndex": 0,
    "solutionSteps": [
      "Homo habilis was the first human-like being (hominid) with a brain capacity between 650-800 cc.",
      "They probably did not eat meat and made stone tools (handyman)."
    ],
    "hinglishMentorNote": "Homo habilis ka cranial capacity 650-800 cc tha aur ye pehle tool makers the! Isliye Option (A) bilkul sahi answer hai.",
    "shortcutTrick": "650 - 800 cc brain = Homo habilis."
  },
  {
    "id": "rp-neet10-q178",
    "track": "NEET",
    "subject": "Biology",
    "chapterId": "neet-set10-178",
    "chapterName": "Human Health and Disease",
    "ncertRef": "NCERT 2026-27 (Human Health and Disease)",
    "yearTag": "NEET PYQ",
    "format": "MCQ",
    "difficulty": "Easy",
    "prompt": "Which antibody isotype is predominantly present in human colostrum and provides passive immunity to the newborn infant?",
    "options": [
      "IgA",
      "IgG",
      "IgM",
      "IgE"
    ],
    "correctIndex": 0,
    "solutionSteps": [
      "Colostrum is the initial yellowish milk secreted by mammary glands during the first few days of lactation.",
      "It contains large amounts of secretory immunoglobulin A (IgA) that shields the infant from infections by providing natural passive immunity."
    ],
    "hinglishMentorNote": "Maa ke pehle doodh (colostrum) mein antibodies ka sabse abundant isotype IgA hota hai jo infant ko passive immunity deta hai. Isliye Option (A) bilkul sahi hai.",
    "shortcutTrick": "Colostrum = IgA antibodies."
  },
  {
    "id": "rp-neet10-q179",
    "track": "NEET",
    "subject": "Biology",
    "chapterId": "neet-set10-179",
    "chapterName": "Human Health and Disease",
    "ncertRef": "NCERT 2026-27 (Human Health and Disease)",
    "yearTag": "NEET PYQ",
    "format": "MCQ",
    "difficulty": "Moderate",
    "prompt": "The sporozoite stage of Plasmodium, which is the infectious form for humans, is stored in which organ of the female Anopheles mosquito?",
    "options": [
      "Salivary glands",
      "Midgut wall",
      "Hemolymph",
      "Malpighian tubules"
    ],
    "correctIndex": 0,
    "solutionSteps": [
      "Mature infective stages of Plasmodium (sporozoites) escape from the mosquito gut wall and migrate to the mosquito's salivary glands.",
      "When the mosquito bites a human, these sporozoites are inoculated into the bloodstream."
    ],
    "hinglishMentorNote": "Infectious sporozoites mosquito ki Salivary glands me store hoti hain aur bite karne par human body me enter karti hain! Isliye Option (A) bilkul sahi answer hai.",
    "shortcutTrick": "Infectious sporozoite stored in = Salivary glands."
  },
  {
    "id": "rp-neet10-q180",
    "track": "NEET",
    "subject": "Biology",
    "chapterId": "neet-set10-180",
    "chapterName": "Human Health and Disease",
    "ncertRef": "NCERT 2026-27 (Human Health and Disease)",
    "yearTag": "NEET PYQ",
    "format": "MCQ",
    "difficulty": "Tough",
    "prompt": "Heroin (diacetylmorphine) is commonly synthesized by:",
    "options": [
      "Acetylation of morphine",
      "Nitration of cocaine",
      "Methylation of codeine",
      "Halogenation of cannabinoid"
    ],
    "correctIndex": 0,
    "solutionSteps": [
      "Heroin, commonly called smack, is chemically diacetylmorphine, a white, odorless, bitter crystalline opioid.",
      "It is synthesized through the chemical acetylation of morphine extracted from the latex of the opium poppy (Papaver somniferum)."
    ],
    "hinglishMentorNote": "Morphine ka acetylation karne se diacetylmorphine banta hai, jise aam bhasha mein heroin ya smack kehte hain. Isliye Option (A) bilkul sahi hai.",
    "shortcutTrick": "Acetylation of Morphine = Diacetylmorphine (Heroin)."
  },
  {
    "id": "rp-neet10-q181",
    "track": "NEET",
    "subject": "Biology",
    "chapterId": "neet-set10-181",
    "chapterName": "Animal Kingdom",
    "ncertRef": "NCERT 2026-27 (Animal Kingdom)",
    "yearTag": "NEET PYQ",
    "format": "MCQ",
    "difficulty": "Easy",
    "prompt": "Radial symmetry in adults but bilateral symmetry in larvae is a unique characteristic of:",
    "options": [
      "Echinodermata",
      "Coelenterata",
      "Mollusca",
      "Annelida"
    ],
    "correctIndex": 0,
    "solutionSteps": [
      "Members of phylum Echinodermata exhibit a unique transition in body symmetry during development.",
      "The ciliated larval stage possesses bilateral symmetry, whereas the adult forms display secondary pentamerous radial symmetry."
    ],
    "hinglishMentorNote": "Echinodermata phylum ke larvae bilaterally symmetrical hote hain jabki adult stage mein radial symmetry milti hai. Isliye Option (A) bilkul sahi hai.",
    "shortcutTrick": "Adult Radial + Larva Bilateral = Echinodermata."
  },
  {
    "id": "rp-neet10-q182",
    "track": "NEET",
    "subject": "Biology",
    "chapterId": "neet-set10-182",
    "chapterName": "Animal Kingdom",
    "ncertRef": "NCERT 2026-27 (Animal Kingdom)",
    "yearTag": "NEET PYQ",
    "format": "MCQ",
    "difficulty": "Moderate",
    "prompt": "Which of the following cartilaginous fishes possesses electric organs capable of discharging high electric shocks?",
    "options": [
      "Torpedo",
      "Trygon",
      "Pristis",
      "Scoliodon"
    ],
    "correctIndex": 0,
    "solutionSteps": [
      "Torpedo (electric ray) possesses modified muscular electric organs that can deliver electrical discharges up to 200 volts.",
      "Trygon has a poisonous sting on its tail."
    ],
    "hinglishMentorNote": "Torpedo ke paas Electric organ hota hai aur Trygon ke paas Poison sting hota hai! Isliye Option (A) bilkul sahi answer hai.",
    "shortcutTrick": "Electric organ = Torpedo; Poison sting = Trygon."
  },
  {
    "id": "rp-neet10-q183",
    "track": "NEET",
    "subject": "Biology",
    "chapterId": "neet-set10-183",
    "chapterName": "Structural Organisation in Animals",
    "ncertRef": "NCERT 2026-27 (Structural Organisation in Animals)",
    "yearTag": "NEET PYQ",
    "format": "MCQ",
    "difficulty": "Tough",
    "prompt": "Which type of cell junctions facilitate communication between adjacent cells by connecting their cytoplasm for rapid transfer of ions and small molecules?",
    "options": [
      "Gap junctions",
      "Tight junctions",
      "Adhering junctions",
      "Desmosomes"
    ],
    "correctIndex": 0,
    "solutionSteps": [
      "Animal tissues possess distinct cell junctions: tight junctions prevent leaking, adhering junctions cement cells, and gap junctions connect cells.",
      "Gap junctions facilitate intercellular communication by bridging the cytoplasm of adjacent cells for rapid exchange of ions, second messengers, and small metabolites."
    ],
    "hinglishMentorNote": "Pass-pass ki cells ke cytoplasm ko aapas mein jodkar ions aur small molecules ka fast transfer gap junctions karte hain. Isliye Option (A) bilkul sahi hai.",
    "shortcutTrick": "Gap junctions = Cytoplasmic bridges for rapid transport."
  },
  {
    "id": "rp-neet10-q184",
    "track": "NEET",
    "subject": "Biology",
    "chapterId": "neet-set10-184",
    "chapterName": "Biomolecules",
    "ncertRef": "NCERT 2026-27 (Biomolecules)",
    "yearTag": "NEET PYQ",
    "format": "MCQ",
    "difficulty": "Easy",
    "prompt": "The secondary structure of proteins, such as the α-helix and β-pleated sheet, is primarily stabilized by:",
    "options": [
      "Hydrogen bonds between peptide bond NH and C=O groups",
      "Covalent disulfide bridges",
      "Hydrophobic interactions among non-polar side chains",
      "Ionic salt bridges between aspartate and lysine"
    ],
    "correctIndex": 0,
    "solutionSteps": [
      "The secondary structure of proteins involves regular coiling or folding of the polypeptide chain into alpha-helices or beta-pleated sheets.",
      "This structure is stabilized exclusively by hydrogen bonds between the carbonyl oxygen (>C=O) and amide hydrogen (-NH) of peptide bonds."
    ],
    "hinglishMentorNote": "Proteins ke secondary structure (alpha helix aur beta sheet) ko polypeptide backbone ke C=O aur N-H groups ke beech bane hydrogen bonds stabilize karte hain. Isliye Option (A) bilkul sahi hai.",
    "shortcutTrick": "Secondary structure = H-bonds between peptide backbone C=O and NH."
  },
  {
    "id": "rp-neet10-q185",
    "track": "NEET",
    "subject": "Biology",
    "chapterId": "neet-set10-185",
    "chapterName": "Breathing and Exchange of Gases",
    "ncertRef": "NCERT 2026-27 (Breathing and Exchange of Gases)",
    "yearTag": "NEET PYQ",
    "format": "MCQ",
    "difficulty": "Moderate",
    "prompt": "Under normal resting physiological conditions, how much oxygen is delivered to the tissues by every 100 mL of oxygenated blood?",
    "options": [
      "5 mL",
      "4 mL",
      "10 mL",
      "20 mL"
    ],
    "correctIndex": 0,
    "solutionSteps": [
      "Under normal resting physiological conditions, 100 mL of oxygenated blood carries about 19.4 to 20 mL of oxygen.",
      "As it passes through systemic capillaries, it releases approximately 5 mL of O2 to resting tissues (nearly 25% utilization)."
    ],
    "hinglishMentorNote": "Normal resting conditions mein har 100 mL oxygenated blood tissues ko lagbhag 5 mL oxygen deliver karta hai. Isliye Option (A) bilkul sahi hai.",
    "shortcutTrick": "100 mL blood: ~20 mL carried, 5 mL delivered at rest."
  },
  {
    "id": "rp-neet10-q186",
    "track": "NEET",
    "subject": "Biology",
    "chapterId": "neet-set10-186",
    "chapterName": "Body Fluids and Circulation",
    "ncertRef": "NCERT 2026-27 (Body Fluids and Circulation)",
    "yearTag": "NEET PYQ",
    "format": "MCQ",
    "difficulty": "Tough",
    "prompt": "Which heart valve prevents the backflow of deoxygenated blood from the right ventricle into the right atrium?",
    "options": [
      "Tricuspid valve",
      "Bicuspid (mitral) valve",
      "Aortic semilunar valve",
      "Pulmonary semilunar valve"
    ],
    "correctIndex": 0,
    "solutionSteps": [
      "The opening between the right atrium and the right ventricle is guarded by a valve formed of three muscular flaps or cusps, the tricuspid valve.",
      "The bicuspid (mitral) valve guards the opening between the left atrium and left ventricle."
    ],
    "hinglishMentorNote": "Right atrium aur right ventricle ke beech 3 cusps wala Tricuspid valve hota hai! Isliye Option (A) bilkul sahi answer hai.",
    "shortcutTrick": "Right side AV valve = Tricuspid valve."
  },
  {
    "id": "rp-neet10-q187",
    "track": "NEET",
    "subject": "Biology",
    "chapterId": "neet-set10-187",
    "chapterName": "Excretory Products and their Elimination",
    "ncertRef": "NCERT 2026-27 (Excretory Products and their Elimination)",
    "yearTag": "NEET PYQ",
    "format": "MCQ",
    "difficulty": "Easy",
    "prompt": "Atrial Natriuretic Factor (ANF) is secreted by the heart atria in response to elevated blood pressure. Its primary action is:",
    "options": [
      "Vasodilation and inhibition of renin secretion to lower blood pressure",
      "Vasoconstriction and stimulation of aldosterone",
      "Stimulation of ADH release from posterior pituitary",
      "Increasing sodium reabsorption in the collecting duct"
    ],
    "correctIndex": 0,
    "solutionSteps": [
      "An increase in blood flow to the atria of the heart can cause the release of Atrial Natriuretic Factor (ANF).",
      "ANF causes vasodilation (dilation of blood vessels) and thereby decreases blood pressure, acting as an antagonist to the RAAS mechanism."
    ],
    "hinglishMentorNote": "ANF blood pressure kam karta hai (vasodilation) aur renin-aldosterone mechanism ko check me rakhta hai! Isliye Option (A) bilkul sahi answer hai.",
    "shortcutTrick": "ANF = Vasodilation => Lowers blood pressure."
  },
  {
    "id": "rp-neet10-q188",
    "track": "NEET",
    "subject": "Biology",
    "chapterId": "neet-set10-188",
    "chapterName": "Locomotion and Movement",
    "ncertRef": "NCERT 2026-27 (Locomotion and Movement)",
    "yearTag": "NEET PYQ",
    "format": "MCQ",
    "difficulty": "Moderate",
    "prompt": "Myasthenia gravis is an autoimmune disorder that affects neuromuscular junctions. It results from antibodies targeting which receptors?",
    "options": [
      "Nicotinic acetylcholine receptors on the motor end plate",
      "Adrenergic beta receptors",
      "GABA receptors in the spinal cord",
      "Dopamine receptors in the basal ganglia"
    ],
    "correctIndex": 0,
    "solutionSteps": [
      "Myasthenia gravis is an autoimmune disorder affecting the neuromuscular junction.",
      "Autoantibodies bind to and destroy nicotinic acetylcholine receptors at the motor end plate, leading to fatigue, weakening, and paralysis of skeletal muscle."
    ],
    "hinglishMentorNote": "Myasthenia gravis me antibodies acetylcholine receptors ko block/destroy kar deti hain, jisse muscles me weakness aur paralysis aati hai! Isliye Option (A) bilkul sahi answer hai.",
    "shortcutTrick": "Myasthenia gravis = Antibodies against acetylcholine receptors."
  },
  {
    "id": "rp-neet10-q189",
    "track": "NEET",
    "subject": "Biology",
    "chapterId": "neet-set10-189",
    "chapterName": "Neural Control and Coordination",
    "ncertRef": "NCERT 2026-27 (Neural Control and Coordination)",
    "yearTag": "NEET PYQ",
    "format": "MCQ",
    "difficulty": "Tough",
    "prompt": "A deep cleft divides the cerebrum longitudinally into two halves, which are connected internally by a wide tract of nerve fibers called:",
    "options": [
      "Corpus callosum",
      "Corpora quadrigemina",
      "Arbor vitae",
      "Crus cerebri"
    ],
    "correctIndex": 0,
    "solutionSteps": [
      "The human forebrain cerebrum is divided longitudinally into right and left cerebral hemispheres by a deep sagittal cleft.",
      "These hemispheres are interconnected internally by a wide, curved tract of transverse nerve fibers known as the corpus callosum."
    ],
    "hinglishMentorNote": "Cerebrum ke dono halves (cerebral hemispheres) aapas mein nerve fibers ki ek chaudi patti se jude hote hain jise corpus callosum kehte hain. Isliye Option (A) bilkul sahi hai.",
    "shortcutTrick": "Connects Cerebral Hemispheres = Corpus Callosum."
  },
  {
    "id": "rp-neet10-q190",
    "track": "NEET",
    "subject": "Biology",
    "chapterId": "neet-set10-190",
    "chapterName": "Chemical Coordination and Integration",
    "ncertRef": "NCERT 2026-27 (Chemical Coordination and Integration)",
    "yearTag": "NEET PYQ",
    "format": "MCQ",
    "difficulty": "Easy",
    "prompt": "Which endocrine gland undergoes progressive atrophy with advancing age, leading to a weakened immune response in elderly individuals?",
    "options": [
      "Thymus gland",
      "Thyroid gland",
      "Adrenal gland",
      "Pineal gland"
    ],
    "correctIndex": 0,
    "solutionSteps": [
      "The thymus gland plays a major role in the development of the immune system by secreting thymosins (which promote T-lymphocyte differentiation).",
      "It degenerates in old individuals, leading to a decreased production of thymosins and weakening of the immune system."
    ],
    "hinglishMentorNote": "Thymus gland umar ke sath chhota hota jata hai (degenerate), isliye budhape me immune response weak ho jata hai! Isliye Option (A) bilkul sahi answer hai.",
    "shortcutTrick": "Atrophy with age => Weakened immunity = Thymus gland."
  },
  {
    "id": "rp-neet10-q191",
    "track": "NEET",
    "subject": "Biology",
    "chapterId": "neet-set10-191",
    "chapterName": "Chemical Coordination and Integration",
    "ncertRef": "NCERT 2026-27 (Chemical Coordination and Integration)",
    "yearTag": "NEET PYQ",
    "format": "MCQ",
    "difficulty": "Moderate",
    "prompt": "Addison's disease is caused by the hyposecretion of hormones from which endocrine gland?",
    "options": [
      "Adrenal cortex",
      "Adrenal medulla",
      "Anterior pituitary",
      "Parathyroid"
    ],
    "correctIndex": 0,
    "solutionSteps": [
      "NCERT Class 11 Chapter 22 ke anusaar, adrenal cortex ke hormones (corticoids) ke hyposecretion ya underproduction se carbohydrate metabolism disrupt hota hai.",
      "Iske kaaran acute weakness aur severe fatigue hoti hai, jise Addison's disease kaha jata hai."
    ],
    "hinglishMentorNote": "Adrenal cortex ke corticoid hormones ke kam secretion se carbohydrate metabolism bigadta hai aur Addison's disease hoti hai. Isliye Option (A) bilkul sahi hai.",
    "shortcutTrick": "Addison's = Adrenal cortex hyposecretion (deficiency)."
  },
  {
    "id": "rp-neet10-q192",
    "track": "NEET",
    "subject": "Biology",
    "chapterId": "neet-set10-192",
    "chapterName": "Human Reproduction",
    "ncertRef": "NCERT 2026-27 (Human Reproduction)",
    "yearTag": "NEET PYQ",
    "format": "MCQ",
    "difficulty": "Tough",
    "prompt": "During human oogenesis, the primary oocyte is arrested in which specific phase of meiosis until puberty?",
    "options": [
      "Diplotene stage of Prophase I",
      "Metaphase I",
      "Anaphase II",
      "Metaphase II"
    ],
    "correctIndex": 0,
    "solutionSteps": [
      "NCERT Class 12 Chapter 3 ke anusaar, oogenesis embryonic stage mein shuru hoti hai jahan primary oocyte Meiosis I mein enter karta hai.",
      "Yeh primary oocyte Meiosis I ke Prophase I ke Diplotene stage par temporarily arrest ho jata hai aur puberty tak isi phase mein rehta hai."
    ],
    "hinglishMentorNote": "Human oogenesis mein primary oocyte birth se puberty aane tak Prophase I ke Diplotene stage par ruka rehta hai. Isliye Option (A) bilkul sahi hai.",
    "shortcutTrick": "Primary oocyte = Arrested in Diplotene of Prophase I till puberty."
  },
  {
    "id": "rp-neet10-q193",
    "track": "NEET",
    "subject": "Biology",
    "chapterId": "neet-set10-193",
    "chapterName": "Human Reproduction",
    "ncertRef": "NCERT 2026-27 (Human Reproduction)",
    "yearTag": "NEET PYQ",
    "format": "MCQ",
    "difficulty": "Easy",
    "prompt": "Which layer of the uterus undergoes cyclic periodic changes during the menstrual cycle and is sloughed off during menses?",
    "options": [
      "Endometrium",
      "Myometrium",
      "Perimetrium",
      "Epimetrium"
    ],
    "correctIndex": 0,
    "solutionSteps": [
      "The endometrium is the inner glandular and vascular layer lining the uterine cavity.",
      "It undergoes cyclical changes during the menstrual cycle and sheds its stratum functionale during menstruation."
    ],
    "hinglishMentorNote": "Menstrual cycle me har mahine banne aur jhadne wali layer Endometrium hai, jabki delivery ke time contractions Myometrium me hote hain! Isliye Option (A) bilkul sahi answer hai.",
    "shortcutTrick": "Cyclic changes during menses = Endometrium."
  },
  {
    "id": "rp-neet10-q194",
    "track": "NEET",
    "subject": "Biology",
    "chapterId": "neet-set10-194",
    "chapterName": "Reproductive Health",
    "ncertRef": "NCERT 2026-27 (Reproductive Health)",
    "yearTag": "NEET PYQ",
    "format": "MCQ",
    "difficulty": "Moderate",
    "prompt": "Copper ions released by copper-releasing IUDs (such as CuT, Cu7, Multiload 375) function primarily by:",
    "options": [
      "Suppressing sperm motility and fertilizing capacity",
      "Preventing ovulation by negative feedback on LH",
      "Making the cervix hostile to implantation only",
      "Causing lysis of the blastocyst"
    ],
    "correctIndex": 0,
    "solutionSteps": [
      "Copper ions released from Cu-releasing IUDs suppress sperm motility and the fertilizing capacity of sperms.",
      "They also increase phagocytosis of sperms within the uterus."
    ],
    "hinglishMentorNote": "Copper ions (Cu²⁺) sperms ki motility aur fertilizing capacity ko suppress (kam) kar dete hain! Isliye Option (A) bilkul sahi answer hai.",
    "shortcutTrick": "Cu²⁺ from IUDs = Suppresses sperm motility."
  },
  {
    "id": "rp-neet10-q195",
    "track": "NEET",
    "subject": "Biology",
    "chapterId": "neet-set10-195",
    "chapterName": "Reproductive Health",
    "ncertRef": "NCERT 2026-27 (Reproductive Health)",
    "yearTag": "NEET PYQ",
    "format": "MCQ",
    "difficulty": "Tough",
    "prompt": "Under the Medical Termination of Pregnancy (Amendment) Act 2017 of India, pregnancy may be terminated on certain specified grounds up to how many weeks of gestation with the opinion of registered medical practitioners?",
    "options": [
      "Up to 24 weeks",
      "Up to 12 weeks only",
      "Up to 28 weeks",
      "Up to 36 weeks"
    ],
    "correctIndex": 0,
    "solutionSteps": [
      "NCERT Class 12 Chapter 4 ke anusaar, Medical Termination of Pregnancy (MTP) Amendment Act ke tahat pregnancy ko registered medical practitioners ki opinion se up to 24 weeks tak terminate kiya ja sakta hai.",
      "Pehle yeh gestation limit 20 weeks thi, jise amend karke 24 weeks tak badhaya gaya hai."
    ],
    "hinglishMentorNote": "MTP Act ke statutory provisions ke tahat specified grounds par termination ki upper limit 24 weeks tak hai. Isliye Option (A) bilkul sahi hai.",
    "shortcutTrick": "MTP gestation limit = Up to 12 weeks (1 doctor) to 24 weeks (2 doctors)."
  },
  {
    "id": "rp-neet10-q196",
    "track": "NEET",
    "subject": "Biology",
    "chapterId": "neet-set10-196",
    "chapterName": "Evolution",
    "ncertRef": "NCERT 2026-27 (Evolution)",
    "yearTag": "NEET PYQ",
    "format": "MCQ",
    "difficulty": "Easy",
    "prompt": "In 1938, a fish caught in South Africa was identified as a Coelacanth (lobefin), which was thought to be extinct. These lobefins are significant in evolutionary history because they evolved into the first:",
    "options": [
      "Amphibians that lived on both land and in water",
      "Terrestrial reptiles laying shelled eggs",
      "Mammals with mammary glands",
      "Primitive avian ancestors"
    ],
    "correctIndex": 0,
    "solutionSteps": [
      "In 1938, a fish caught in South Africa happened to be a Coelacanth which was thought to be extinct.",
      "These animals were called lobefins, and they evolved into the first amphibians that lived on both land and water."
    ],
    "hinglishMentorNote": "Coelacanth (lobefin) fish thi jo dry land par chal sakti thi aur paani me laut sakti thi, yahi aage chalkar pehle Amphibians bane! Isliye Option (A) bilkul sahi answer hai.",
    "shortcutTrick": "Coelacanth (lobefin) evolved into = First amphibians."
  },
  {
    "id": "rp-neet10-q197",
    "track": "NEET",
    "subject": "Biology",
    "chapterId": "neet-set10-197",
    "chapterName": "Evolution",
    "ncertRef": "NCERT 2026-27 (Evolution)",
    "yearTag": "NEET PYQ",
    "format": "MCQ",
    "difficulty": "Moderate",
    "prompt": "The evolutionary phenomenon where several species evolve from a single ancestral stock and radiate to occupy different ecological niches is called:",
    "options": [
      "Adaptive radiation",
      "Convergent evolution",
      "Parallel evolution",
      "Saltation"
    ],
    "correctIndex": 0,
    "solutionSteps": [
      "NCERT Class 12 Chapter 7 ke anusaar, jab ek hi ancestral stock se alag-alag species evolve hokar alag-alag ecological niches mein radiate karti hain, toh use Adaptive Radiation kehte hain.",
      "Darwin's finches aur Australian marsupials is process ke classic NCERT examples hain."
    ],
    "hinglishMentorNote": "Ek single ancestral point se alag-alag habitats mein species ka evolve aur radiate hona adaptive radiation kehlata hai. Isliye Option (A) bilkul sahi hai.",
    "shortcutTrick": "Radiate from common ancestor to different niches = Adaptive Radiation."
  },
  {
    "id": "rp-neet10-q198",
    "track": "NEET",
    "subject": "Biology",
    "chapterId": "neet-set10-198",
    "chapterName": "Human Health and Disease",
    "ncertRef": "NCERT 2026-27 (Human Health and Disease)",
    "yearTag": "NEET PYQ",
    "format": "MCQ",
    "difficulty": "Tough",
    "prompt": "Which of the following techniques is used to detect human immunodeficiency virus (HIV) infection based on antigen-antibody interaction?",
    "options": [
      "ELISA (Enzyme Linked Immunosorbent Assay)",
      "PCR (Polymerase Chain Reaction)",
      "Northern blotting",
      "Sanger sequencing"
    ],
    "correctIndex": 0,
    "solutionSteps": [
      "NCERT Class 12 Chapter 8 aur Chapter 12 ke anusaar, HIV/AIDS ke detection ke liye primarily ELISA (Enzyme Linked Immunosorbent Assay) ka use kiya jata hai.",
      "Yeh diagnostic test antigen-antibody interaction ke basic principle par kaam karta hai."
    ],
    "hinglishMentorNote": "ELISA test antigen-antibody interaction par based hai aur HIV infection ke screening diagnosis ke liye use hota hai. Isliye Option (A) bilkul sahi hai.",
    "shortcutTrick": "ELISA = Antigen-Antibody reaction test for HIV."
  },
  {
    "id": "rp-neet10-q199",
    "track": "NEET",
    "subject": "Biology",
    "chapterId": "neet-set10-199",
    "chapterName": "Human Health and Disease",
    "ncertRef": "NCERT 2026-27 (Human Health and Disease)",
    "yearTag": "NEET PYQ",
    "format": "MCQ",
    "difficulty": "Easy",
    "prompt": "Transplantation of tissues or organs fails most often due to the non-acceptance by the patient's immune system. Which type of immune response is predominantly responsible for such graft rejection?",
    "options": [
      "Cell-mediated immune response",
      "Humoral immune response",
      "Innate physiological barrier",
      "Autoimmune response"
    ],
    "correctIndex": 0,
    "solutionSteps": [
      "Graft rejection in organ transplantation is primarily mediated by T-lymphocytes, which constitute the cell-mediated immune (CMI) response.",
      "Immunosuppressants like cyclosporin A are administered to prevent CMI-mediated rejection."
    ],
    "hinglishMentorNote": "Organ transplant reject karne ke liye Cell-Mediated Immunity (T-cells) responsible hoti hai! Isliye Option (A) bilkul sahi answer hai.",
    "shortcutTrick": "Graft rejection = Cell-mediated immune response (CMI)."
  },
  {
    "id": "rp-neet10-q200",
    "track": "NEET",
    "subject": "Biology",
    "chapterId": "neet-set10-200",
    "chapterName": "Structural Organisation in Animals",
    "ncertRef": "NCERT 2026-27 (Structural Organisation in Animals)",
    "yearTag": "NEET PYQ",
    "format": "MCQ",
    "difficulty": "Moderate",
    "prompt": "In male frogs, the common chamber into which the digestive tract, reproductive tract, and urinary tract open before discharging outside is the:",
    "options": [
      "Cloaca",
      "Cloacal aperture",
      "Bidder's canal",
      "Urinogenital duct"
    ],
    "correctIndex": 0,
    "solutionSteps": [
      "In frogs, the cloaca is a small, median chamber that receives the alimentary canal, urinary bladder, and reproductive ducts.",
      "It opens to the exterior through the cloacal aperture."
    ],
    "hinglishMentorNote": "Frog me digestive, excretory, aur reproductive tino systems aakar Cloaca me open hote hain! Isliye Option (A) bilkul sahi answer hai.",
    "shortcutTrick": "Common chamber in frog = Cloaca."
  }
];
