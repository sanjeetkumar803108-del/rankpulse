const CHEMISTRY_QUESTIONS = [
  {
    "qNum": 51,
    "subject": "Chemistry",
    "section": "A",
    "chapterName": "Some Basic Concepts of Chemistry",
    "yearTag": "NEET PYQ",
    "prompt": "When 1.0 g of magnesium is burnt with 0.56 g of oxygen in a closed vessel according to 2Mg + O₂ → 2MgO, which reactant is the limiting reagent?",
    "options": [
      "Oxygen (O₂)",
      "Magnesium (Mg)",
      "Both reactants are completely consumed",
      "Magnesium oxide (MgO)"
    ],
    "correctAnswer": "A",
    "solutionSteps": [
      "Reaction: 2Mg + O₂ → 2MgO.",
      "Stoichiometric masses: 2 × 24 g = 48 g of Mg reacts with 32 g of O₂.",
      "For 1.0 g of Mg, required oxygen = (32 / 48) × 1.0 = 0.67 g of O₂.",
      "Available oxygen is only 0.56 g, which is less than 0.67 g required.",
      "Hence, Oxygen is the limiting reagent."
    ],
    "hinglishMentorNote": "Limiting reagent wo reactant hota hai jo pehle khatam ho jaye. Yahan 1 g Mg ke liye 0.67 g O₂ chahiye par available sirf 0.56 g hai, toh O₂ limiting reagent hai!",
    "shortcutTrick": "Moles Mg = 1/24 = 0.0416; Moles O₂ = 0.56/32 = 0.0175. Ratio O₂/1 < Mg/2 => O₂ is limiting."
  },
  {
    "qNum": 52,
    "subject": "Chemistry",
    "section": "A",
    "chapterName": "Structure of Atom",
    "yearTag": "NEET PYQ",
    "prompt": "According to Hund's Rule of Maximum Multiplicity, electron pairing in degenerate orbitals belonging to the same subshell cannot occur until:",
    "options": [
      "Each orbital in that subshell has received one electron with parallel spin",
      "The subshell is completely half-filled with anti-parallel spins",
      "All lower principal shells are filled",
      "An external magnetic field is applied"
    ],
    "correctAnswer": "A",
    "solutionSteps": [
      "Hund's rule states that pairing of electrons in orbitals of equal energy (degenerate orbitals such as px, py, pz) takes place only after each degenerate orbital has been singly occupied with parallel spins.",
      "This minimizes inter-electronic repulsions and maximizes exchange energy stability."
    ],
    "hinglishMentorNote": "Hund's Rule: Pehle har degenerate orbital mein ek-ek electron aayega with parallel spin, uske baad hi pairing start hogi!",
    "shortcutTrick": "Hund's Rule = Single occupancy with parallel spins before pairing."
  },
  {
    "qNum": 53,
    "subject": "Chemistry",
    "section": "A",
    "chapterName": "Classification of Elements and Periodicity in Properties",
    "yearTag": "NEET PYQ",
    "prompt": "Which of the following elements has the lowest first ionization enthalpy among the alkali metals (Group 1)?",
    "options": [
      "Cesium (Cs)",
      "Rubidium (Rb)",
      "Potassium (K)",
      "Sodium (Na)"
    ],
    "correctAnswer": "A",
    "solutionSteps": [
      "Down Group 1 from Li to Cs, the principal quantum number increases and atomic radius increases markedly.",
      "The outer valence s-electron is shielded by progressively more inner electron shells from nuclear attraction.",
      "Consequently, effective nuclear charge on the valence electron decreases, and first ionization enthalpy decreases down the group.",
      "Cesium (Cs) has the lowest first ionization enthalpy (376 kJ/mol) among alkali metals."
    ],
    "hinglishMentorNote": "Group 1 mein neeche jaane par size badhta hai aur outer electron par grip weak hoti hai, isliye Cesium (Cs) ki first ionization energy sabse kam hoti hai!",
    "shortcutTrick": "Lowest first IE in Group 1 = Cesium (Cs)."
  },
  {
    "qNum": 54,
    "subject": "Chemistry",
    "section": "A",
    "chapterName": "Chemical Bonding and Molecular Structure",
    "yearTag": "NEET PYQ",
    "prompt": "Although both NH₃ and NF₃ molecules possess pyramidal geometry with one lone pair on nitrogen, the dipole moment of NH₃ (1.47 D) is significantly greater than that of NF₃ (0.24 D) because:",
    "options": [
      "In NH₃ the orbital dipole of lone pair points in the same direction as N-H bond dipoles, whereas in NF₃ it opposes N-F bond dipoles",
      "Nitrogen is more electronegative than fluorine",
      "N-H bond is more polar than N-F bond",
      "NF₃ molecule is planar trigonal"
    ],
    "correctAnswer": "A",
    "solutionSteps": [
      "In NH₃, nitrogen is more electronegative than hydrogen, so N-H bond dipoles point towards nitrogen (upwards). The lone pair orbital dipole also points upwards, reinforcing the net dipole moment.",
      "In NF₃, fluorine is more electronegative than nitrogen, so N-F bond dipoles point downwards away from nitrogen, opposing the upwards lone pair orbital dipole.",
      "Consequently, net dipole moment of NH₃ is much larger than NF₃."
    ],
    "hinglishMentorNote": "Classic NCERT Question: NH₃ mein bond dipoles aur lone pair dipole same direction mein judte hain, jabki NF₃ mein N-F dipoles lone pair ke opposite hote hain aur cancel karte hain!",
    "shortcutTrick": "NH₃ dipoles reinforce lone pair; NF₃ dipoles oppose lone pair."
  },
  {
    "qNum": 55,
    "subject": "Chemistry",
    "section": "A",
    "chapterName": "Chemical Thermodynamics",
    "yearTag": "NEET PYQ",
    "prompt": "Hess's Law of Constant Heat Summation is based directly on the thermodynamic fact that enthalpy (H) is a:",
    "options": [
      "State function",
      "Path function",
      "Extensive variable only",
      "Non-conservative property"
    ],
    "correctAnswer": "A",
    "solutionSteps": [
      "Hess's law states that whether a chemical reaction takes place in one step or in several steps, the overall enthalpy change (ΔH) is exactly the same.",
      "This is because enthalpy is a state function: its change depends only on the initial and final states of the system and is independent of the reaction pathway."
    ],
    "hinglishMentorNote": "Hess's Law state function property par based hai: Enthalpy change sirf initial aur final state pe depend karta hai, raste (path) par nahi!",
    "shortcutTrick": "Hess's Law holds because Enthalpy is a state function."
  },
  {
    "qNum": 56,
    "subject": "Chemistry",
    "section": "A",
    "chapterName": "Equilibrium",
    "yearTag": "NEET PYQ",
    "prompt": "The suppression of the degree of dissociation of a weak acid (such as CH₃COOH) upon adding a strong electrolyte containing a common ion (such as CH₃COONa) is known as the:",
    "options": [
      "Common ion effect",
      "Buffer action",
      "Hydrolysis effect",
      "Inductive effect"
    ],
    "correctAnswer": "A",
    "solutionSteps": [
      "Equilibrium of weak acid: CH₃COOH(aq) ⇌ CH₃COO⁻(aq) + H⁺(aq).",
      "When sodium acetate (CH₃COONa → CH₃COO⁻ + Na⁺) is added, the concentration of CH₃COO⁻ increases sharply.",
      "According to Le Chatelier's principle, the equilibrium shifts to the left, suppressing the ionization of acetic acid.",
      "This phenomenon is termed the common ion effect."
    ],
    "hinglishMentorNote": "Common ion add karne par equilibrium backward shift hota hai aur weak electrolyte ka dissociation dab jaata hai: Common Ion Effect!",
    "shortcutTrick": "Suppression of dissociation by common ion = Common ion effect."
  },
  {
    "qNum": 57,
    "subject": "Chemistry",
    "section": "A",
    "chapterName": "Redox Reactions",
    "yearTag": "NEET PYQ",
    "prompt": "In the chemical equation for the oxidation of iodide by permanganate in basic (faintly alkaline) medium: 2MnO₄⁻ + I⁻ + H₂O → 2MnO₂ + IO₃⁻ + 2OH⁻, the change in oxidation state of manganese is from:",
    "options": [
      "+7 to +4",
      "+7 to +2",
      "+7 to +6",
      "+6 to +4"
    ],
    "correctAnswer": "A",
    "solutionSteps": [
      "In neutral or faintly alkaline medium, permanganate ion (MnO₄⁻) acts as an oxidizing agent and is reduced to manganese dioxide (MnO₂).",
      "Oxidation state of Mn in MnO₄⁻ is +7.",
      "Oxidation state of Mn in MnO₂ is +4.",
      "The change in oxidation state of manganese is from +7 to +4 (involving a transfer of 3 electrons)."
    ],
    "hinglishMentorNote": "KMnO₄ oxidation states: Acidic medium mein +7 se +2 (n=5); Faintly alkaline/neutral mein +7 se +4 (n=3); Strongly basic mein +7 se +6 (n=1)!",
    "shortcutTrick": "Faintly alkaline KMnO₄: Mn⁺⁷ → Mn⁺⁴ (n = 3)."
  },
  {
    "qNum": 58,
    "subject": "Chemistry",
    "section": "A",
    "chapterName": "Solutions",
    "yearTag": "NEET PYQ",
    "prompt": "According to Henry's Law for the solubility of a gas in a liquid (p = K_H · x), the value of Henry's law constant K_H:",
    "options": [
      "Increases with increase in temperature, resulting in lower gas solubility",
      "Decreases with increase in temperature, resulting in higher gas solubility",
      "Is independent of temperature",
      "Is independent of the nature of the gas"
    ],
    "correctAnswer": "A",
    "solutionSteps": [
      "Henry's law: p = K_H · x => mole fraction x = p / K_H.",
      "For a given partial pressure p, higher K_H means lower solubility (x).",
      "K_H values increase with increase in temperature for gases.",
      "Hence, gas solubility in liquids decreases as temperature rises (explaining why aquatic species are more comfortable in cold water)."
    ],
    "hinglishMentorNote": "NCERT Concept: Temperature badhne se K_H badhta hai aur gas ki solubility ghati hai! Cold water mein dissolved O₂ zyada hoti hai, isliye aquatic life cold water mein better survive karti hai.",
    "shortcutTrick": "T increases => K_H increases => Gas solubility decreases."
  },
  {
    "qNum": 59,
    "subject": "Chemistry",
    "section": "A",
    "chapterName": "Electrochemistry",
    "yearTag": "NEET PYQ",
    "prompt": "For the cell reaction Zn(s) + Cu²⁺(aq) → Zn²⁺(aq) + Cu(s) having standard cell potential E°_cell = 1.10 V at 298 K, the cell potential E_cell when [Zn²⁺] = 0.1 M and [Cu²⁺] = 0.01 M is:",
    "options": [
      "1.07 V",
      "1.13 V",
      "1.10 V",
      "0.98 V"
    ],
    "correctAnswer": "A",
    "solutionSteps": [
      "Nernst equation at 298 K: E_cell = E°_cell - (0.059 / n) · log₁₀(Q).",
      "Number of electrons transferred n = 2; reaction quotient Q = [Zn²⁺] / [Cu²⁺] = 0.1 / 0.01 = 10.",
      "E_cell = 1.10 - (0.059 / 2) · log₁₀(10) = 1.10 - 0.0295 × 1 = 1.0705 V ≈ 1.07 V."
    ],
    "hinglishMentorNote": "Nernst equation: E = E° - (0.059/2) log(Q). Q = 0.1/0.01 = 10, log(10)=1. E = 1.10 - 0.0295 = 1.07 V!",
    "shortcutTrick": "E = 1.10 - 0.03(1) = 1.07 V."
  },
  {
    "qNum": 60,
    "subject": "Chemistry",
    "section": "A",
    "chapterName": "Chemical Kinetics",
    "yearTag": "NEET PYQ",
    "prompt": "In a chemical reaction A → B, the rate of reaction quadruples when the temperature of the reaction mixture is increased by 20°C (from 293 K to 313 K). The temperature coefficient of this reaction is:",
    "options": [
      "2",
      "4",
      "3",
      "1.5"
    ],
    "correctAnswer": "A",
    "solutionSteps": [
      "The temperature coefficient (μ) of a reaction is defined as the ratio of rate constants at two temperatures differing by 10°C: μ = k_(T + 10) / k_T.",
      "For a 20°C rise in temperature (two 10°C intervals): Rate₂ / Rate₁ = μ^(ΔT / 10) = μ^(20 / 10) = μ².",
      "Given Rate₂ / Rate₁ = 4.",
      "μ² = 4 => μ = 2."
    ],
    "hinglishMentorNote": "Temperature coefficient μ: Har 10°C rise par rate μ guna badhta hai. 20°C rise matlab μ² = 4 => μ = 2!",
    "shortcutTrick": "μ^(20/10) = 4 => μ² = 4 => μ = 2."
  },
  {
    "qNum": 61,
    "subject": "Chemistry",
    "section": "A",
    "chapterName": "The d- and f-Block Elements",
    "yearTag": "NEET PYQ",
    "prompt": "Which one of the following transition elements of the 3d-series does NOT exhibit variable oxidation states and displays only the +3 oxidation state in all its stable compounds?",
    "options": [
      "Scandium (Sc)",
      "Titanium (Ti)",
      "Vanadium (V)",
      "Manganese (Mn)"
    ],
    "correctAnswer": "A",
    "solutionSteps": [
      "Scandium (atomic number 21) has ground state electronic configuration: [Ar] 3d¹ 4s².",
      "Loss of all three valence electrons (one 3d and two 4s) yields the highly stable inert gas core of Argon ([Ar] 3d⁰).",
      "Because of the large energy required to unpair or remove electrons from the noble gas core, Scandium does not exhibit lower oxidation states like +1 or +2 and shows exclusively +3 in its compounds.",
      "Zinc (3d¹⁰ 4s²) similarly shows only +2."
    ],
    "hinglishMentorNote": "3d series mein Scandium (Sc) sirf +3 show karta hai aur Zinc (Zn) sirf +2 show karta hai! Baaki saare transition elements variable oxidation states show karte hain.",
    "shortcutTrick": "Single oxidation state in 3d series = Scandium (+3 only) & Zinc (+2 only)."
  },
  {
    "qNum": 62,
    "subject": "Chemistry",
    "section": "A",
    "chapterName": "Coordination Compounds",
    "yearTag": "NEET PYQ",
    "prompt": "The enhanced thermodynamic stability of coordination complexes containing multidentate (chelating) ligands compared to analogous complexes with monodentate ligands is termed the:",
    "options": [
      "Chelate effect",
      "Trans effect",
      "Jahn-Teller effect",
      "Nephelauxetic effect"
    ],
    "correctAnswer": "A",
    "solutionSteps": [
      "When a polydentate ligand binds to a central metal ion using two or more donor atoms to form a 5- or 6-membered ring, it forms a chelate complex.",
      "Chelated complexes are significantly more thermodynamically stable than non-chelated complexes with unidentate ligands (e.g., [Ni(en)₃]²⁺ is far more stable than [Ni(NH₃)₆]²⁺).",
      "This stabilization is driven by a large increase in entropy (ΔS > 0) when multiple unidentate ligands are displaced by one multidentate ligand.",
      "This phenomenon is the chelate effect."
    ],
    "hinglishMentorNote": "Chelating ligands ring banate hain aur unka entropy change (+ΔS) positive hone ki wajah se complex super-stable ho jata hai: Chelate Effect!",
    "shortcutTrick": "Multidentate ring stability = Chelate effect (entropy driven)."
  },
  {
    "qNum": 63,
    "subject": "Chemistry",
    "section": "A",
    "chapterName": "Haloalkanes and Haloarenes",
    "yearTag": "NEET PYQ",
    "prompt": "The synthesis of alkyl iodides by the reaction of alkyl chlorides or bromides with sodium iodide (NaI) in dry acetone is named the:",
    "options": [
      "Finkelstein reaction",
      "Swarts reaction",
      "Wurtz reaction",
      "Frankland reaction"
    ],
    "correctAnswer": "A",
    "solutionSteps": [
      "Finkelstein reaction is a halogen exchange reaction:",
      "R-X + NaI (in dry acetone) → R-I + NaX (where X = Cl, Br).",
      "NaCl and NaBr are insoluble in dry acetone and precipitate out, shifting the equilibrium in the forward direction according to Le Chatelier's principle."
    ],
    "hinglishMentorNote": "Alkyl iodide banane ka halogen exchange = Finkelstein Reaction (NaI in dry acetone)! Alkyl fluoride banane ke liye Swarts Reaction (AgF, Hg₂F₂) lagti hai.",
    "shortcutTrick": "R-Cl/Br + NaI in acetone => R-I (Finkelstein reaction)."
  },
  {
    "qNum": 64,
    "subject": "Chemistry",
    "section": "A",
    "chapterName": "Alcohols, Phenols and Ethers",
    "yearTag": "NEET PYQ",
    "prompt": "Lucas reagent, used to distinguish between primary (1°), secondary (2°), and tertiary (3°) alcohols, is a solution of:",
    "options": [
      "Anhydrous ZnCl₂ and concentrated HCl",
      "Hydrated ZnCl₂ and dilute HCl",
      "Concentrated H₂SO₄ and KMnO₄",
      "Anhydrous AlCl₃ and CH₃Cl"
    ],
    "correctAnswer": "A",
    "solutionSteps": [
      "Lucas reagent is an equimolar mixture of concentrated hydrochloric acid and anhydrous zinc chloride (conc. HCl + anh. ZnCl₂).",
      "Tertiary alcohols react immediately producing turbidity.",
      "Secondary alcohols produce turbidity within 5 minutes.",
      "Primary alcohols do not produce turbidity at room temperature (turbidity appears only on heating)."
    ],
    "hinglishMentorNote": "Lucas Reagent = Conc. HCl + Anhydrous ZnCl₂! 3° alcohol instantly turbidity deta hai, 2° 5 minute mein, aur 1° room temp par turbidity nahi deta.",
    "shortcutTrick": "Lucas reagent = Conc. HCl + Anhydrous ZnCl₂."
  },
  {
    "qNum": 65,
    "subject": "Chemistry",
    "section": "A",
    "chapterName": "Aldehydes, Ketones and Carboxylic Acids",
    "yearTag": "NEET PYQ",
    "prompt": "Acetaldehyde (CH₃CHO) reacts with dilute aqueous NaOH to form 3-hydroxybutanal (aldol), which upon heating eliminates water to form but-2-enal. This reaction is the:",
    "options": [
      "Aldol condensation",
      "Cannizzaro reaction",
      "Cross-Cannizzaro reaction",
      "Perkin reaction"
    ],
    "correctAnswer": "A",
    "solutionSteps": [
      "Aldehydes and ketones having at least one α-hydrogen atom undergo condensation in the presence of dilute alkali.",
      "2 CH₃CHO + dil. NaOH ⇌ CH₃-CH(OH)-CH₂-CHO (3-hydroxybutanal, an aldol).",
      "On warming, it readily loses water to give the α,β-unsaturated aldehyde: CH₃-CH=CH-CHO (but-2-enal, crotonaldehyde).",
      "This sequence is known as Aldol condensation."
    ],
    "hinglishMentorNote": "Aldol condensation ke liye α-hydrogen zaroori hai! 2 molecules acetaldehyde dilute NaOH mein react karke pehle Aldol banate hain fir heat karne par But-2-enal banta hai.",
    "shortcutTrick": "CH₃CHO + dil. NaOH => Aldol => But-2-enal (Aldol condensation)."
  },
  {
    "qNum": 66,
    "subject": "Chemistry",
    "section": "A",
    "chapterName": "Amines",
    "yearTag": "NEET PYQ",
    "prompt": "Gabriel phthalimide synthesis is a premier laboratory method used specifically for the preparation of:",
    "options": [
      "Pure primary aliphatic amines",
      "Primary aromatic amines (such as aniline)",
      "Secondary amines",
      "Tertiary amines"
    ],
    "correctAnswer": "A",
    "solutionSteps": [
      "Gabriel synthesis uses phthalimide treated with ethanolic KOH to form potassium phthalimide, which undergoes S_N2 attack by an alkyl halide to yield N-alkylphthalimide.",
      "Alkaline hydrolysis of N-alkylphthalimide yields a pure primary aliphatic amine (R-NH₂).",
      "Aromatic primary amines (like aniline) cannot be prepared by this method because aryl halides do not undergo nucleophilic substitution (S_N2) with the phthalimide anion."
    ],
    "hinglishMentorNote": "Gabriel Phthalimide method se sirf aur sirf 1° Aliphatic amines banti hain! Aniline (aromatic amine) isse nahi ban sakti kyunki aryl halide S_N2 nahi deta.",
    "shortcutTrick": "Gabriel synthesis = Pure 1° aliphatic amines only."
  },
  {
    "qNum": 67,
    "subject": "Chemistry",
    "section": "A",
    "chapterName": "Biomolecules",
    "yearTag": "NEET PYQ",
    "prompt": "In the B-DNA double helix structure proposed by Watson and Crick, the complementary nitrogenous bases on opposite strands are held together by:",
    "options": [
      "Two hydrogen bonds between A and T, and three hydrogen bonds between G and C",
      "Three hydrogen bonds between A and T, and two hydrogen bonds between G and C",
      "Covalent phosphodiester bonds",
      "Hydrophobic stacking interactions only"
    ],
    "correctAnswer": "A",
    "solutionSteps": [
      "In the Watson-Crick B-DNA double helix:",
      "Adenine pairs exclusively with Thymine via TWO hydrogen bonds (A = T).",
      "Guanine pairs exclusively with Cytosine via THREE hydrogen bonds (G ≡ C).",
      "This complementary base pairing ensures uniform diameter of the helix (2.0 nm)."
    ],
    "hinglishMentorNote": "Base pairing rule: A = T (2 H-bonds) aur G ≡ C (3 H-bonds)! G-C pair zyada strong hota hai kyunki usme 3 hydrogen bonds hote hain.",
    "shortcutTrick": "A = T (2 H-bonds); G ≡ C (3 H-bonds)."
  },
  {
    "qNum": 68,
    "subject": "Chemistry",
    "section": "A",
    "chapterName": "Some Basic Concepts of Chemistry",
    "yearTag": "NEET PYQ",
    "prompt": "What is the mass of precipitate formed when 50 mL of 16.9% solution of AgNO₃ is mixed with 50 mL of 5.8% NaCl solution? (Ag = 107.8, N = 14, O = 16, Na = 23, Cl = 35.5)",
    "options": [
      "7.1 g",
      "14.2 g",
      "3.5 g",
      "28.4 g"
    ],
    "correctAnswer": "A",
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
    "hinglishMentorNote": "Ye limiting reagent aur mass percent ka classic question hai! Dono ke moles nikalo (~0.05 mol each). 1:1 reaction me 0.0496 mol AgCl banega. 0.0496 × 143.3 ≈ 7.1 g!",
    "shortcutTrick": "Moles dono ke ~0.05 mol hain => AgCl = 0.05 × 143.3 ≈ 7.16 g => closest option 7.1 g."
  },
  {
    "qNum": 69,
    "subject": "Chemistry",
    "section": "A",
    "chapterName": "Structure of Atom",
    "yearTag": "NEET PYQ",
    "prompt": "The orbital angular momentum L of an electron residing in a 3d orbital is given by the formula L = √[l(l + 1)] · ℏ as:",
    "options": [
      "√6 ℏ",
      "√2 ℏ",
      "2√3 ℏ",
      "√3 ℏ"
    ],
    "correctAnswer": "A",
    "solutionSteps": [
      "Orbital angular momentum of an electron is: L = √[l(l + 1)] · (h / 2π) = √[l(l + 1)] · ℏ.",
      "For a d-orbital, azimuthal quantum number l = 2.",
      "L = √[2(2 + 1)] · ℏ = √[2 × 3] · ℏ = √6 ℏ."
    ],
    "hinglishMentorNote": "Orbital angular momentum = √[l(l+1)] ℏ. d-orbital ke liye l = 2, toh √[2(3)] ℏ = √6 ℏ! s ke liye 0, p ke liye √2 ℏ.",
    "shortcutTrick": "For d-orbital (l=2) => L = √[2(3)] ℏ = √6 ℏ."
  },
  {
    "qNum": 70,
    "subject": "Chemistry",
    "section": "A",
    "chapterName": "Chemical Bonding and Molecular Structure",
    "yearTag": "NEET PYQ",
    "prompt": "Which one of the following triatomic species is linear in shape according to VSEPR theory?",
    "options": [
      "BeCl₂ (gaseous)",
      "H₂O",
      "SO₂",
      "NO₂⁻"
    ],
    "correctAnswer": "A",
    "solutionSteps": [
      "In gaseous BeCl₂, Be has 2 valence electrons forming 2 bond pairs with Cl; lone pairs = 0.",
      "Steric number = 2 => sp hybridisation, bond angle = 180° (linear).",
      "H₂O has 2 BP + 2 LP (bent, 104.5°).",
      "SO₂ has 2 BP + 1 LP (bent, 119.5°).",
      "NO₂⁻ has 2 BP + 1 LP (bent)."
    ],
    "hinglishMentorNote": "BeCl₂ mein central Be atom ke paas sirf 2 bond pairs hote hain aur zero lone pairs (sp hybridised), isliye shape bilkul LINEAR (180°) hoti hai!",
    "shortcutTrick": "BeCl₂: 2 BP + 0 LP => sp => Linear."
  },
  {
    "qNum": 71,
    "subject": "Chemistry",
    "section": "A",
    "chapterName": "Chemical Thermodynamics",
    "yearTag": "NEET PYQ",
    "prompt": "In an isolated thermodynamic system (such as an ideal insulated thermos flask), which of the following statements is unconditionally true?",
    "options": [
      "Neither matter nor energy can be exchanged with surroundings (q = 0, w = 0, ΔU = 0)",
      "Only energy can be exchanged, but not matter",
      "Both matter and energy are freely exchanged",
      "Temperature must remain at absolute zero"
    ],
    "correctAnswer": "A",
    "solutionSteps": [
      "In an isolated system, there is no boundary interaction with the surroundings.",
      "Neither mass nor energy (heat or work) crosses the boundary: q = 0 and w = 0.",
      "From the first law of thermodynamics: ΔU = q + w = 0.",
      "The internal energy of an isolated system remains constant."
    ],
    "hinglishMentorNote": "Isolated system mein na toh matter bahar ja sakta hai aur na hi heat/energy (q=0, w=0, ΔU=0)! Closed system mein sirf energy exchange hoti hai.",
    "shortcutTrick": "Isolated system: No exchange of matter or energy (ΔU = 0)."
  },
  {
    "qNum": 72,
    "subject": "Chemistry",
    "section": "A",
    "chapterName": "Equilibrium",
    "yearTag": "NEET PYQ",
    "prompt": "What is the conjugate base of the bicarbonate amphiprotic anion (HCO₃⁻)?",
    "options": [
      "CO₃²⁻",
      "H₂CO₃",
      "CO₂",
      "OH⁻"
    ],
    "correctAnswer": "A",
    "solutionSteps": [
      "According to Brønsted-Lowry acid-base theory:",
      "A conjugate base is formed when an acid donates a proton (H⁺).",
      "HCO₃⁻ → H⁺ + CO₃²⁻.",
      "Hence, carbonate ion (CO₃²⁻) is the conjugate base of bicarbonate.",
      "H₂CO₃ is the conjugate acid of bicarbonate (formed by accepting H⁺)."
    ],
    "hinglishMentorNote": "Conjugate base nikalne ke liye ek H⁺ nikaal do: HCO₃⁻ minus H⁺ = CO₃²⁻! Conjugate acid ke liye ek H⁺ add karo: HCO₃⁻ + H⁺ = H₂CO₃.",
    "shortcutTrick": "Conjugate base of HCO₃⁻ = CO₃²⁻ (lost H⁺)."
  },
  {
    "qNum": 73,
    "subject": "Chemistry",
    "section": "A",
    "chapterName": "Solutions",
    "yearTag": "NEET PYQ",
    "prompt": "The van 't Hoff factor i for a dilute aqueous solution of potassium ferrocyanide, K₄[Fe(CN)₆], assuming complete (100%) dissociation, is:",
    "options": [
      "5",
      "4",
      "6",
      "1"
    ],
    "correctAnswer": "A",
    "solutionSteps": [
      "Dissociation equation: K₄[Fe(CN)₆] → 4 K⁺ + [Fe(CN)₆]⁴⁻.",
      "One formula unit produces 4 potassium cations and 1 complex ferrocyanide anion.",
      "Total number of ions n = 4 + 1 = 5.",
      "For 100% dissociation (α = 1): i = 1 + (n - 1)α = 1 + (5 - 1)(1) = 5."
    ],
    "hinglishMentorNote": "K₄[Fe(CN)₆] paani mein 4 K⁺ aur 1 [Fe(CN)₆]⁴⁻ ion deta hai, total 5 ions bante hain. Complete dissociation par i = 5!",
    "shortcutTrick": "K₄[Fe(CN)₆] => 4 K⁺ + 1 complex ion => i = 5."
  },
  {
    "qNum": 74,
    "subject": "Chemistry",
    "section": "A",
    "chapterName": "Chemical Kinetics",
    "yearTag": "NEET PYQ",
    "prompt": "A first-order chemical reaction takes 40 minutes for 75% decomposition of the reactant. The half-life period (t₁/₂) of this reaction is:",
    "options": [
      "20 minutes",
      "10 minutes",
      "30 minutes",
      "25 minutes"
    ],
    "correctAnswer": "A",
    "solutionSteps": [
      "In a first-order reaction, the time required for 75% completion corresponds exactly to two half-lives (t_75% = 2 · t_50%):",
      "After 1 half-life (t₁/₂), 50% reactant remains.",
      "After 2 half-lives (2 · t₁/₂), 25% reactant remains (75% decomposed).",
      "Given t_75% = 40 minutes.",
      "t₁/₂ = 40 / 2 = 20 minutes."
    ],
    "hinglishMentorNote": "First order reaction trick: 75% complete hone mein exactly 2 half-lives lagti hain! t_75% = 2 × t_50%. Agar t_75% = 40 min hai toh t_1/2 = 20 min!",
    "shortcutTrick": "t_1/2 = t_75% / 2 = 40 / 2 = 20 min."
  },
  {
    "qNum": 75,
    "subject": "Chemistry",
    "section": "A",
    "chapterName": "The d- and f-Block Elements",
    "yearTag": "NEET PYQ",
    "prompt": "Transition metals readily form interstitial compounds by trapping small non-metal atoms (such as H, C, or N) in their crystal lattices. These interstitial compounds are characterized by being:",
    "options": [
      "Very hard, having higher melting points than pure metals, and retaining metallic conductivity",
      "Soft, ductile, and having low melting points",
      "Extremely reactive chemically and easily oxidised",
      "Electrical insulators"
    ],
    "correctAnswer": "A",
    "solutionSteps": [
      "Interstitial compounds are formed when small atoms like H, C, or N are trapped inside the interstitial spaces of transition metal lattices (e.g., TiC, Fe₃H, Mn₄N).",
      "Their key characteristic properties are:",
      "1. They have very high melting points, higher than those of pure parent metals.",
      "2. They are extremely hard (some borides approach diamond in hardness).",
      "3. They retain metallic electrical and thermal conductivity.",
      "4. They are chemically inert."
    ],
    "hinglishMentorNote": "NCERT Highlight: Interstitial compounds bohot hard hote hain, high melting point rakhte hain, metallic conductivity retain karte hain aur chemically inert hote hain!",
    "shortcutTrick": "Interstitial compounds = High MP, very hard, retain metallic conductivity."
  },
  {
    "qNum": 76,
    "subject": "Chemistry",
    "section": "A",
    "chapterName": "Coordination Compounds",
    "yearTag": "NEET PYQ",
    "prompt": "The square planar complex [Pt(NH₃)₂Cl₂] exists as two geometrical isomers; the cis-isomer is widely used in medicine as an effective anticancer drug under the name:",
    "options": [
      "Cisplatin",
      "Carboplatin",
      "Transplatin",
      "Oxaliplatin"
    ],
    "correctAnswer": "A",
    "solutionSteps": [
      "[Pt(NH₃)₂Cl₂] is a square planar d⁸ platinum(II) complex.",
      "It displays geometrical isomerism: cis-isomer (both Cl on same side) and trans-isomer (Cl on opposite sides).",
      "The cis-isomer, cis-[Pt(NH₃)₂Cl₂], known commercially as cisplatin, binds to DNA crosslinking purine bases and is widely used in chemotherapy to treat testicular and ovarian cancers."
    ],
    "hinglishMentorNote": "Anticancer drug Cisplatin = cis-[Pt(NH₃)₂Cl₂]! Square planar geometry mein geometrical isomerism show karta hai.",
    "shortcutTrick": "Anticancer drug = Cisplatin (cis-[Pt(NH₃)₂Cl₂])."
  },
  {
    "qNum": 77,
    "subject": "Chemistry",
    "section": "A",
    "chapterName": "Haloalkanes and Haloarenes",
    "yearTag": "NEET PYQ",
    "prompt": "The synthesis of alkyl fluorides by heating an alkyl chloride or bromide with a heavy metallic fluoride (such as AgF, Hg₂F₂, CoF₃, or SbF₃) is known as the:",
    "options": [
      "Swarts reaction",
      "Finkelstein reaction",
      "Wurtz-Fittig reaction",
      "Hunsdiecker reaction"
    ],
    "correctAnswer": "A",
    "solutionSteps": [
      "The preparation of alkyl fluorides is best achieved by heating an alkyl chloride or bromide in the presence of a metallic fluoride such as AgF, Hg₂F₂, CoF₃, or SbF₃:",
      "CH₃-Br + AgF → CH₃-F + AgBr.",
      "This reaction is named the Swarts reaction."
    ],
    "hinglishMentorNote": "Alkyl Fluoride banane ke liye Swarts Reaction use hoti hai (AgF, Hg₂F₂)! Finkelstein se Alkyl Iodide banta hai.",
    "shortcutTrick": "Alkyl fluoride synthesis with AgF = Swarts reaction."
  },
  {
    "qNum": 78,
    "subject": "Chemistry",
    "section": "A",
    "chapterName": "Alcohols, Phenols and Ethers",
    "yearTag": "NEET PYQ",
    "prompt": "When anisole (methoxybenzene, C₆H₅-O-CH₃) is cleaved by heating with concentrated hydroiodic acid (HI) at 373 K, the major organic products obtained are:",
    "options": [
      "Phenol and iodomethane (CH₃I)",
      "Iodobenzene and methanol",
      "Phenol and methanol",
      "Iodobenzene and iodomethane"
    ],
    "correctAnswer": "A",
    "solutionSteps": [
      "When anisole is protonated by HI, an oxonium ion [C₆H₅-O⁺(H)-CH₃] is formed.",
      "The bond between phenyl carbon and oxygen (C_aromatic - O) possesses partial double bond character due to resonance and is very strong.",
      "The bond between methyl carbon and oxygen (C_alkyl - O) is weaker.",
      "The iodide ion (I⁻) nucleophile attacks the less hindered methyl carbon via S_N2 mechanism, displacing phenol and yielding CH₃I."
    ],
    "hinglishMentorNote": "Anisole + HI cleavage: Benzene-Oxygen bond resonance ki wajah se toot nahi sakta! Isliye CH₃ pe attack hota hai aur Phenol + CH₃I banta hai. Kabhi Iodobenzene mat tick karna!",
    "shortcutTrick": "Anisole + HI => Phenol + CH₃I (Iodide attacks methyl)."
  },
  {
    "qNum": 79,
    "subject": "Chemistry",
    "section": "A",
    "chapterName": "Aldehydes, Ketones and Carboxylic Acids",
    "yearTag": "NEET PYQ",
    "prompt": "The catalytic reduction of an acyl chloride (acid chloride) to an aldehyde by hydrogen over palladium poisoned with barium sulfate (Pd-BaSO₄) is known as:",
    "options": [
      "Rosenmund reduction",
      "Stephen reduction",
      "Clemmensen reduction",
      "Etard reaction"
    ],
    "correctAnswer": "A",
    "solutionSteps": [
      "Acyl chlorides are hydrogenated over a catalyst, palladium on barium sulfate (Pd-BaSO₄, partially poisoned with quinoline or sulfur to prevent over-reduction to alcohols):",
      "R-COCl + H₂ (Pd/BaSO₄) → R-CHO + HCl.",
      "This reaction is named the Rosenmund reduction."
    ],
    "hinglishMentorNote": "Acid chloride (R-COCl) se Aldehyde (R-CHO) banane ke liye H₂ / Pd-BaSO₄ = Rosenmund Reduction! BaSO₄ catalyst poison ka kaam karta hai.",
    "shortcutTrick": "R-COCl + H₂ / Pd-BaSO₄ => R-CHO (Rosenmund reduction)."
  },
  {
    "qNum": 80,
    "subject": "Chemistry",
    "section": "A",
    "chapterName": "Aldehydes, Ketones and Carboxylic Acids",
    "yearTag": "NEET PYQ",
    "prompt": "The specific reagent combination utilized in the Stephen reaction for the reduction of an alkyl or aryl nitrile (R-C≡N) to an aldimine hydrochloride, which on subsequent steam hydrolysis yields an aldehyde, is:",
    "options": [
      "Stannous chloride and concentrated hydrochloric acid (SnCl₂ + conc. HCl)",
      "Lithium aluminium hydride (LiAlH₄) in dry ether",
      "Sodium borohydride (NaBH₄) in ethanol",
      "Diisobutylaluminium hydride (DIBAL-H) in dry ether"
    ],
    "correctAnswer": "A",
    "solutionSteps": [
      "In the Stephen reduction:",
      "R-C≡N + SnCl₂ + 2HCl → R-CH=NH·HCl (aldimine hydrochloride).",
      "Subsequent hydrolysis with warm water yields the aldehyde:",
      "R-CH=NH·HCl + H₂O → R-CHO + NH₄Cl.",
      "The reagent combination is SnCl₂ + HCl."
    ],
    "hinglishMentorNote": "Stephen Reaction: Nitrile (-C≡N) ko aldehyde (-CHO) banane ke liye SnCl₂ + HCl use hota hai!",
    "shortcutTrick": "R-CN + SnCl₂/HCl => R-CHO (Stephen reaction)."
  },
  {
    "qNum": 81,
    "subject": "Chemistry",
    "section": "A",
    "chapterName": "Biomolecules",
    "yearTag": "NEET PYQ",
    "prompt": "The deficiency of which vitamin in the human diet causes xerophthalmia (hardening of cornea) and night blindness?",
    "options": [
      "Vitamin A (Retinol)",
      "Vitamin D (Calciferol)",
      "Vitamin C (Ascorbic acid)",
      "Vitamin K (Phylloquinone)"
    ],
    "correctAnswer": "A",
    "solutionSteps": [
      "Vitamin A is essential for the regeneration of rhodopsin (visual purple in retina) and maintenance of epithelial tissues.",
      "Deficiency of Vitamin A leads to night blindness (nyctalopia) and xerophthalmia (keratinization and dryness of cornea and conjunctiva).",
      "Vitamin D deficiency causes rickets; Vitamin C causes scurvy."
    ],
    "hinglishMentorNote": "Vitamin A ki kami se Night blindness aur Xerophthalmia (aankhon ki dry cornea) hota hai!",
    "shortcutTrick": "Night blindness & Xerophthalmia = Vitamin A deficiency."
  },
  {
    "qNum": 82,
    "subject": "Chemistry",
    "section": "A",
    "chapterName": "Classification of Elements and Periodicity in Properties",
    "yearTag": "NEET PYQ",
    "prompt": "Across a period from left to right in the modern periodic table, atomic radii generally decrease because:",
    "options": [
      "Effective nuclear charge increases while electrons are added to the same valence shell",
      "Principal quantum number n increases",
      "Shielding effect increases markedly",
      "Electron repulsions overcome nuclear charge"
    ],
    "correctAnswer": "A",
    "solutionSteps": [
      "Across a period, nuclear charge (Z) increases by one unit for each successive element, but the added electron enters the same valence shell.",
      "Electrons in the same shell do not shield each other effectively from the nucleus.",
      "Consequently, effective nuclear charge (Z_eff) increases steadily, pulling the electron cloud closer to the nucleus and decreasing atomic radius."
    ],
    "hinglishMentorNote": "Period mein left to right jaane par n same rehta hai par Z_eff badh jata hai, jisse electron cloud andar khinch jata hai aur atomic size chhota ho jata hai!",
    "shortcutTrick": "Left to right across period => Z_eff increases => atomic radius decreases."
  },
  {
    "qNum": 83,
    "subject": "Chemistry",
    "section": "A",
    "chapterName": "Chemical Bonding and Molecular Structure",
    "yearTag": "NEET PYQ",
    "prompt": "The total number of lone pairs of electrons located on the central iodine atom in the triiodide anion (I₃⁻) according to VSEPR theory is:",
    "options": [
      "3 lone pairs",
      "2 lone pairs",
      "1 lone pair",
      "0 lone pairs"
    ],
    "correctAnswer": "A",
    "solutionSteps": [
      "In the triiodide anion I₃⁻ (which can be viewed as I⁻ acting as a Lewis base to I₂):",
      "Central iodine atom has 7 valence electrons + 1 negative charge = 8 electrons.",
      "It forms 2 single covalent bonds with the two terminal iodine atoms (using 2 electrons).",
      "Remaining electrons = 8 - 2 = 6 electrons, forming 3 lone pairs.",
      "Steric number = 2 bond pairs + 3 lone pairs = 5 (sp³d hybridisation).",
      "The three lone pairs occupy equatorial positions, resulting in a strictly linear molecular geometry."
    ],
    "hinglishMentorNote": "I₃⁻ ion: Central iodine par 2 bond pairs aur 3 lone pairs (sp³d) hote hain! 3 lone pairs equatorial triangle banate hain aur shape linear hoti hai.",
    "shortcutTrick": "I₃⁻ central atom: 2 BP + 3 LP => sp³d (Linear)."
  },
  {
    "qNum": 84,
    "subject": "Chemistry",
    "section": "A",
    "chapterName": "Equilibrium",
    "yearTag": "NEET PYQ",
    "prompt": "What is the pH of a 1.0 × 10⁻⁸ M aqueous solution of hydrochloric acid (HCl) at 298 K, taking into account the self-ionization of water?",
    "options": [
      "Between 6.95 and 7.00 (approx. 6.96)",
      "8.00",
      "7.00",
      "6.00"
    ],
    "correctAnswer": "A",
    "solutionSteps": [
      "In an extremely dilute acid solution, H⁺ contributed by auto-ionization of water cannot be neglected.",
      "Total [H⁺] = [H⁺]_acid + [H⁺]_water = 10⁻⁸ + x.",
      "K_w = [H⁺][OH⁻] = (10⁻⁸ + x)(x) = 1.0 × 10⁻¹⁴.",
      "Solving gives x ≈ 0.95 × 10⁻⁷ M, so total [H⁺] ≈ 1.05 × 10⁻⁷ M.",
      "pH = -log₁₀(1.05 × 10⁻⁷) ≈ 6.96 (slightly acidic, never basic > 7 for an acid!)."
    ],
    "hinglishMentorNote": "NEET Ka Classic Trap: 10⁻⁸ M HCl ka pH 8 nahi ho sakta (acid kabhi basic nahi ho sakta)! Paani ka H⁺ (10⁻⁷) add hoke pH lagbhag 6.96 aata hai.",
    "shortcutTrick": "10⁻⁸ M HCl => pH ≈ 6.96 (slightly less than 7)."
  },
  {
    "qNum": 85,
    "subject": "Chemistry",
    "section": "A",
    "chapterName": "Amines",
    "yearTag": "NEET PYQ",
    "prompt": "The correct decreasing order of basic strength of ethyl-substituted aliphatic amines in aqueous medium is:",
    "options": [
      "(C₂H₅)₂NH > (C₂H₅)₃N > C₂H₅NH₂ > NH₃ (2° > 3° > 1° > NH₃)",
      "(C₂H₅)₂NH > C₂H₅NH₂ > (C₂H₅)₃N > NH₃ (2° > 1° > 3° > NH₃)",
      "(C₂H₅)₃N > (C₂H₅)₂NH > C₂H₅NH₂ > NH₃",
      "C₂H₅NH₂ > (C₂H₅)₂NH > (C₂H₅)₃N > NH₃"
    ],
    "correctAnswer": "A",
    "solutionSteps": [
      "In aqueous medium, basicity of aliphatic amines depends on inductive effect (+I), steric hindrance, and hydration of the conjugate cation.",
      "For ethyl-substituted amines, steric hindrance is moderate and inductive effect is strong, establishing the order: Secondary (2°) > Tertiary (3°) > Primary (1°) > NH₃ (the 231 rule).",
      "For methyl amines, smaller size makes the order 213 (2° > 1° > 3°)."
    ],
    "hinglishMentorNote": "NEET Golden Rule: Ethyl amines ke liye '231' order chalta hai: (Et)₂NH > (Et)₃N > EtNH₂ > NH₃! Methyl ke liye '213' hota hai.",
    "shortcutTrick": "Ethyl amines basicity = 2° > 3° > 1° > NH₃ (231 rule)."
  },
  {
    "qNum": 86,
    "subject": "Chemistry",
    "section": "B",
    "chapterName": "Structure of Atom",
    "yearTag": "NEET PYQ",
    "prompt": "The maximum number of electrons in an atom that can share the quantum numbers n = 4 and m_s = +1/2 is:",
    "options": [
      "16",
      "32",
      "8",
      "4"
    ],
    "correctAnswer": "A",
    "solutionSteps": [
      "Total number of orbitals in the nth shell is n².",
      "For n = 4, total number of orbitals = (4)² = 16 orbitals.",
      "Each orbital can accommodate at most one electron with spin quantum number m_s = +1/2.",
      "Hence, exactly 16 electrons can share the quantum numbers n = 4 and m_s = +1/2.",
      "(Total electrons in n = 4 is 2n² = 32, half have m_s = +1/2 and half have m_s = -1/2)."
    ],
    "hinglishMentorNote": "n = 4 mein total 2n² = 32 electrons hote hain. Aadhe electrons (+1/2) spin ke honge aur aadhe (-1/2) ke, toh 32 / 2 = 16 electrons!",
    "shortcutTrick": "Total with specific spin = n² = 4² = 16."
  },
  {
    "qNum": 87,
    "subject": "Chemistry",
    "section": "B",
    "chapterName": "Classification of Elements and Periodicity in Properties",
    "yearTag": "NEET PYQ",
    "prompt": "Which pair of elements demonstrates the classic 'diagonal relationship' in the periodic table?",
    "options": [
      "Lithium (Li) and Magnesium (Mg)",
      "Lithium (Li) and Sodium (Na)",
      "Beryllium (Be) and Calcium (Ca)",
      "Boron (B) and Phosphorus (P)"
    ],
    "correctAnswer": "A",
    "solutionSteps": [
      "Diagonal relationship refers to similarities in chemical properties between diagonally adjacent elements of the second and third periods.",
      "Classic diagonal pairs are: Lithium (Group 1) and Magnesium (Group 2); Beryllium (Group 2) and Aluminium (Group 13); Boron (Group 13) and Silicon (Group 14).",
      "Li and Mg have similar atomic and ionic radii, form nitrates that decompose to oxides, and form predominantly covalent organometallic compounds."
    ],
    "hinglishMentorNote": "Diagonal relationship pairs: Li-Mg, Be-Al, B-Si! Inka size aur polarising power similar hota hai.",
    "shortcutTrick": "Diagonal pairs: Li & Mg, Be & Al, B & Si."
  },
  {
    "qNum": 88,
    "subject": "Chemistry",
    "section": "B",
    "chapterName": "Chemical Bonding and Molecular Structure",
    "yearTag": "NEET PYQ",
    "prompt": "In which of the following molecules is the central atom sp³d² hybridised with an octahedral electron geometry and a square planar molecular shape?",
    "options": [
      "Xenon tetrafluoride (XeF₄)",
      "Sulfur hexafluoride (SF₆)",
      "Phosphorus pentachloride (PCl₅)",
      "Bromine pentafluoride (BrF₅)"
    ],
    "correctAnswer": "A",
    "solutionSteps": [
      "In XeF₄, xenon has 8 valence electrons. It forms 4 bond pairs with F and has 2 lone pairs.",
      "Steric number = 4 + 2 = 6, corresponding to sp³d² hybridisation with octahedral geometry.",
      "The two lone pairs occupy trans positions above and below the plane, resulting in a square planar molecular shape."
    ],
    "hinglishMentorNote": "XeF₄: 4 BP + 2 LP = 6 (sp³d²). Lone pairs trans position lete hain, shape SQUARE PLANAR ban jati hai!",
    "shortcutTrick": "4 BP + 2 LP => sp³d² => Square planar (XeF₄)."
  },
  {
    "qNum": 89,
    "subject": "Chemistry",
    "section": "B",
    "chapterName": "Chemical Thermodynamics",
    "yearTag": "NEET PYQ",
    "prompt": "An ideal gas expands isothermally and reversibly from 2.0 L to 20.0 L at 300 K. The change in internal energy (ΔU) of the gas in this process is:",
    "options": [
      "Zero",
      "+2.303 R T",
      "-2.303 R T",
      "+18 J"
    ],
    "correctAnswer": "A",
    "solutionSteps": [
      "For an ideal gas, internal energy U depends solely on temperature: U = f(T).",
      "In any isothermal process, temperature remains constant (ΔT = 0).",
      "Therefore, the change in internal energy is strictly zero: ΔU = n · C_v · ΔT = 0.",
      "From first law, q = -w = 2.303 n R T log(V₂/V₁)."
    ],
    "hinglishMentorNote": "Ideal gas ke liye isothermal process mein temperature constant hota hai, isliye ΔU = 0 aur ΔH = 0 hamesha ZERO hota hai!",
    "shortcutTrick": "Ideal gas isothermal => ΔU = 0."
  },
  {
    "qNum": 90,
    "subject": "Chemistry",
    "section": "B",
    "chapterName": "Solutions",
    "yearTag": "NEET PYQ",
    "prompt": "Which of the following 0.1 M aqueous solutions exhibits the lowest freezing point (maximum depression in freezing point)?",
    "options": [
      "0.1 M Al₂(SO₄)₃",
      "0.1 M BaCl₂",
      "0.1 M NaCl",
      "0.1 M Glucose"
    ],
    "correctAnswer": "A",
    "solutionSteps": [
      "Depression in freezing point: ΔT_f = i · K_f · m.",
      "Freezing point of solution T_f = T°_f - ΔT_f. The solution with the highest ΔT_f has the lowest freezing point.",
      "Van 't Hoff factors for 0.1 M solutions:",
      "Al₂(SO₄)₃ → 2 Al³⁺ + 3 SO₄²⁻ => i = 5 (effective concentration = 0.5 M).",
      "BaCl₂ => i = 3; NaCl => i = 2; Glucose => i = 1.",
      "Since Al₂(SO₄)₃ has the highest i (i = 5), it shows the greatest freezing point depression and lowest freezing point."
    ],
    "hinglishMentorNote": "Colligative property i × C pe depend karti hai! Al₂(SO₄)₃ mein i = 5 hai, toh freezing point sabse zyada girega (lowest freezing point)!",
    "shortcutTrick": "Lowest freezing point = Highest i value = Al₂(SO₄)₃ (i = 5)."
  },
  {
    "qNum": 91,
    "subject": "Chemistry",
    "section": "B",
    "chapterName": "Electrochemistry",
    "yearTag": "NEET PYQ",
    "prompt": "During the electrolytic refining of blister copper, the anode mud that settles down beneath the anode contains valuable impurities of:",
    "options": [
      "Gold (Au) and Silver (Ag)",
      "Iron (Fe) and Nickel (Ni)",
      "Zinc (Zn) and Lead (Pb)",
      "Aluminium (Al) and Magnesium (Mg)"
    ],
    "correctAnswer": "A",
    "solutionSteps": [
      "In the electro-refining of copper, impure copper acts as anode and pure copper sheet acts as cathode in acidified CuSO₄.",
      "More electropositive metals (Fe, Ni, Zn) dissolve into the electrolyte solution.",
      "Less electropositive noble metals such as Ag, Au, and Pt do not get oxidised and settle below the anode as 'anode mud' (anode slime).",
      "Recovery of these precious metals offsets the cost of the refining process."
    ],
    "hinglishMentorNote": "Copper refining ka Anode Mud bohot valuable hota hai kyunki usme noble metals Gold (Au), Silver (Ag) aur Platinum (Pt) hote hain!",
    "shortcutTrick": "Anode mud contains noble metals: Au, Ag, Pt."
  },
  {
    "qNum": 92,
    "subject": "Chemistry",
    "section": "B",
    "chapterName": "Chemical Kinetics",
    "yearTag": "NEET PYQ",
    "prompt": "For a reaction A + B → C, the rate of reaction increases by a factor of 4 when the concentration of A is doubled (with [B] constant), and doubles when the concentration of B is doubled (with [A] constant). The overall order of the reaction is:",
    "options": [
      "3 (Third order)",
      "2 (Second order)",
      "1 (First order)",
      "4 (Fourth order)"
    ],
    "correctAnswer": "A",
    "solutionSteps": [
      "Let Rate = k [A]^x [B]^y.",
      "When [A] is doubled, Rate quadruples: 4 = 2^x => x = 2 (second order in A).",
      "When [B] is doubled, Rate doubles: 2 = 2^y => y = 1 (first order in B).",
      "Overall order = x + y = 2 + 1 = 3."
    ],
    "hinglishMentorNote": "Order nikalo: [A] double karne par rate 4 guna hua toh order with respect to A = 2. [B] double par rate double toh order with respect to B = 1. Total order = 2 + 1 = 3!",
    "shortcutTrick": "Overall order = 2 + 1 = 3."
  },
  {
    "qNum": 93,
    "subject": "Chemistry",
    "section": "B",
    "chapterName": "The d- and f-Block Elements",
    "yearTag": "NEET PYQ",
    "prompt": "Among the divalent ions of the first transition series (3d), which cation possesses a completely filled d-subshell (3d¹⁰) and exhibits zero magnetic moment?",
    "options": [
      "Zinc cation (Zn²⁺)",
      "Copper cation (Cu²⁺)",
      "Nickel cation (Ni²⁺)",
      "Cobalt cation (Co²⁺)"
    ],
    "correctAnswer": "A",
    "solutionSteps": [
      "Atomic number of Zinc is 30: electronic configuration [Ar] 3d¹⁰ 4s².",
      "The divalent cation Zn²⁺ is formed by the loss of two 4s electrons: [Ar] 3d¹⁰.",
      "All five 3d orbitals are completely filled with paired electrons (zero unpaired electrons, n = 0).",
      "Consequently, its spin-only magnetic moment is zero, and it is diamagnetic and colorless."
    ],
    "hinglishMentorNote": "Zn²⁺ mein 3d¹⁰ configuration hoti hai, saare 10 electrons paired hote hain toh magnetic moment zero hota hai (diamagnetic)!",
    "shortcutTrick": "Zn²⁺ = 3d¹⁰ => 0 unpaired e⁻ => Diamagnetic."
  },
  {
    "qNum": 94,
    "subject": "Chemistry",
    "section": "B",
    "chapterName": "Coordination Compounds",
    "yearTag": "NEET PYQ",
    "prompt": "The spin-only magnetic moment of the high-spin octahedral complex ion [FeF₆]³⁻ is approximately (taking atomic number of Fe = 26):",
    "options": [
      "5.92 BM",
      "4.90 BM",
      "3.87 BM",
      "1.73 BM"
    ],
    "correctAnswer": "A",
    "solutionSteps": [
      "In [FeF₆]³⁻, iron is in +3 oxidation state with 3d⁵ electronic configuration.",
      "Fluoride (F⁻) is a weak field ligand, so no electron pairing occurs (high-spin complex).",
      "Number of unpaired electrons n = 5 (t₂g³ eg²).",
      "Spin-only magnetic moment μ = √[n(n + 2)] = √[5(7)] = √35 ≈ 5.92 Bohr Magnetons (BM)."
    ],
    "hinglishMentorNote": "F⁻ weak field ligand hai toh Fe³⁺ (3d⁵) ke 5 electrons unpair rehte hain: μ = √[5(7)] = √35 = 5.92 BM!",
    "shortcutTrick": "n = 5 unpaired e⁻ => μ = √35 ≈ 5.92 BM."
  },
  {
    "qNum": 95,
    "subject": "Chemistry",
    "section": "B",
    "chapterName": "Haloalkanes and Haloarenes",
    "yearTag": "NEET PYQ",
    "prompt": "According to Markovnikov's rule, the addition of hydrogen bromide (HBr) to propene (CH₃-CH=CH₂) in the absence of peroxides yields predominantly:",
    "options": [
      "2-bromopropane",
      "1-bromopropane",
      "1,2-dibromopropane",
      "2-bromopropene"
    ],
    "correctAnswer": "A",
    "solutionSteps": [
      "Markovnikov's rule states that the negative part of the addendum (Br⁻) adds to the carbon atom of the double bond that carries fewer hydrogen atoms.",
      "Electrophilic addition of H⁺ forms the more stable secondary carbocation: CH₃-CH⁺-CH₃.",
      "Attack of Br⁻ on this 2° carbocation produces 2-bromopropane as the major product.",
      "In the presence of peroxides, 1-bromopropane is formed via free radical mechanism (anti-Markovnikov)."
    ],
    "hinglishMentorNote": "Without peroxide: Markovnikov addition => 2-bromopropane (more stable 2° carbocation)! With peroxide: Anti-Markovnikov => 1-bromopropane.",
    "shortcutTrick": "Propene + HBr (no peroxide) => 2-bromopropane (Markovnikov)."
  },
  {
    "qNum": 96,
    "subject": "Chemistry",
    "section": "B",
    "chapterName": "Alcohols, Phenols and Ethers",
    "yearTag": "NEET PYQ",
    "prompt": "The compound formed as the major organic product when phenol is treated with excess concentrated nitric acid in the presence of concentrated sulfuric acid is:",
    "options": [
      "Picric acid (2,4,6-trinitrophenol)",
      "o-nitrophenol only",
      "p-nitrophenol only",
      "m-nitrophenol"
    ],
    "correctAnswer": "A",
    "solutionSteps": [
      "The hydroxyl group (-OH) in phenol is a powerfully activating ortho/para-directing group.",
      "Treatment of phenol with concentrated nitric acid (conc. HNO₃ + conc. H₂SO₄) leads to extensive trinitration at both ortho positions and the para position.",
      "The major product is 2,4,6-trinitrophenol, commonly known as picric acid.",
      "With dilute HNO₃ at low temperature, a mixture of ortho- and para-nitrophenols is formed."
    ],
    "hinglishMentorNote": "Phenol + conc. HNO₃/H₂SO₄ = PICRIC ACID (2,4,6-trinitrophenol)! Dilute HNO₃ lene par ortho aur para nitrophenol ka mixture banta hai.",
    "shortcutTrick": "Phenol + conc. HNO₃ => Picric acid (2,4,6-trinitrophenol)."
  },
  {
    "qNum": 97,
    "subject": "Chemistry",
    "section": "B",
    "chapterName": "Aldehydes, Ketones and Carboxylic Acids",
    "yearTag": "NEET PYQ",
    "prompt": "Tollens' reagent, used to distinguish aldehydes from ketones by forming a brilliant silver mirror on the inner wall of the test tube, is chemically:",
    "options": [
      "Ammoniacal silver nitrate solution [Ag(NH₃)₂]⁺ OH⁻",
      "Alkaline solution of copper sulfate with sodium potassium tartrate",
      "Neutral ferric chloride solution",
      "Acidic potassium dichromate solution"
    ],
    "correctAnswer": "A",
    "solutionSteps": [
      "Tollens' reagent is freshly prepared ammoniacal silver nitrate solution: [Ag(NH₃)₂]⁺ OH⁻.",
      "On warming an aldehyde with Tollens' reagent, the aldehyde is oxidised to carboxylate while Ag⁺ is reduced to metallic silver, forming a shining silver mirror.",
      "Ketones do not reduce Tollens' reagent.",
      "Fehling's solution contains Cu²⁺ with sodium potassium tartrate (Rochelle salt)."
    ],
    "hinglishMentorNote": "Tollens' Reagent = Ammoniacal Silver Nitrate [Ag(NH₃)₂]⁺ OH⁻! Aldehydes isko reduce karke silver mirror banate hain, ketones react nahi karte.",
    "shortcutTrick": "Tollens' reagent = Ammoniacal AgNO₃ (Silver mirror test)."
  },
  {
    "qNum": 98,
    "subject": "Chemistry",
    "section": "B",
    "chapterName": "Amines",
    "yearTag": "NEET PYQ",
    "prompt": "When aniline is treated with bromine water (Br₂ / H₂O) at room temperature, it yields an immediate white precipitate of:",
    "options": [
      "2,4,6-tribromoaniline",
      "4-bromoaniline (p-bromoaniline)",
      "2-bromoaniline (o-bromoaniline)",
      "2,4-dibromoaniline"
    ],
    "correctAnswer": "A",
    "solutionSteps": [
      "The amino group (-NH₂) is a powerfully activating ortho/para-directing group due to strong +M resonance effect.",
      "The activation is so strong that even without a Lewis acid catalyst, aniline undergoes polysubstitution with bromine water.",
      "All ortho and para positions are halogenated, producing an immediate white precipitate of 2,4,6-tribromoaniline."
    ],
    "hinglishMentorNote": "Aniline + Bromine water = 2,4,6-tribromoaniline ka WHITE PRECIPITATE banta hai! -NH₂ itna strongly activating hota hai ki teeno ortho aur para positions occupy ho jaati hain.",
    "shortcutTrick": "Aniline + Br₂ water => 2,4,6-tribromoaniline (White ppt)."
  },
  {
    "qNum": 99,
    "subject": "Chemistry",
    "section": "B",
    "chapterName": "Biomolecules",
    "yearTag": "NEET PYQ",
    "prompt": "In an aqueous solution at a specific characteristic pH known as the isoelectric point (pI), an amino acid exists predominantly as a dipolar neutral ion termed a:",
    "options": [
      "Zwitterion",
      "Carbocation",
      "Carbanion",
      "Free radical"
    ],
    "correctAnswer": "A",
    "solutionSteps": [
      "In aqueous solution, the acidic carboxyl group (-COOH) donates a proton to the basic amino group (-NH₂) within the same amino acid molecule.",
      "This forms a dipolar ion carrying both positive and negative charges: H₃N⁺-CH(R)-COO⁻.",
      "This dipolar species is known as a zwitterion.",
      "At its isoelectric point (pI), the net charge is zero, and the amino acid does not migrate toward either electrode in an electric field."
    ],
    "hinglishMentorNote": "Zwitterion: Internal proton transfer se -NH₃⁺ aur -COO⁻ dono present hote hain! Net charge zero hota hai aur isoelectric point par ye kisi electrode ki taraf move nahi karta.",
    "shortcutTrick": "Dipolar neutral amino acid ion = Zwitterion."
  },
  {
    "qNum": 100,
    "subject": "Chemistry",
    "section": "B",
    "chapterName": "Biomolecules",
    "yearTag": "NEET PYQ",
    "prompt": "Which of the following standard amino acids contains a thiol (-SH) functional group in its side chain and can form covalent disulfide bridges (-S-S-) in tertiary protein structures?",
    "options": [
      "Cysteine",
      "Methionine",
      "Serine",
      "Threonine"
    ],
    "correctAnswer": "A",
    "solutionSteps": [
      "Cysteine has the side chain -CH₂-SH containing a sulfhydryl (thiol) group.",
      "Two cysteine residues in close proximity can undergo mild oxidation to form a covalent disulfide linkage (-S-S-) between polypeptide chains or within the same chain (forming cystine).",
      "These disulfide bonds provide crucial conformational stability to the tertiary and quaternary structures of proteins.",
      "Methionine has a thioether (-S-CH₃) side chain and cannot form disulfide bridges."
    ],
    "hinglishMentorNote": "Sulfur-containing amino acids Cysteine aur Methionine hote hain, par disulfide bridge (-S-S-) SIRF Cysteine banata hai kyunki uske paas free -SH group hota hai!",
    "shortcutTrick": "Thiol group + Disulfide bridge = Cysteine."
  }
];

module.exports = { CHEMISTRY_QUESTIONS };
