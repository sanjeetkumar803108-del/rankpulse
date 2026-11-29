// Set 09 Chemistry Questions (Q51 to Q100)
// Booklet Code: RP-NEET-09
// 35 Section A (Q51-Q85) + 15 Section B (Q86-Q100)

const CHEMISTRY_QUESTIONS = [
  // SECTION A: Q51 - Q85
  {
    qNum: 51,
    subject: "Chemistry",
    section: "A",
    chapterName: "Some Basic Concepts of Chemistry",
    yearTag: "NEET PYQ",
    prompt: "The number of water molecules present in 18 mL of pure liquid water at 4°C (density of water = 1.0 g/mL) is:",
    options: ["6.022 × 10²³", "3.011 × 10²³", "1.204 × 10²⁴", "6.022 × 10²²"],
    correctAnswer: "A",
    solutionSteps: [
      "Mass of water = Volume × Density = 18 mL × 1.0 g/mL = 18 g.",
      "Molar mass of H₂O = 2(1) + 16 = 18 g/mol.",
      "Number of moles n = 18 g / 18 g/mol = 1 mol.",
      "Number of molecules = n × N_A = 1 × 6.022 × 10²³ = 6.022 × 10²³."
    ],
    hinglishMentorNote: "18 mL water ka mass 18 g hota hai (kyunki density = 1 g/mL). 18 g water exactly 1 mole hota hai, jisme Avogadro number (6.022 × 10²³) molecules hote hain!",
    shortcutTrick: "18 mL = 18 g = 1 mol = 6.022 × 10²³ molecules."
  },
  {
    qNum: 52,
    subject: "Chemistry",
    section: "A",
    chapterName: "Structure of Atom",
    yearTag: "NEET PYQ",
    prompt: "An electron is moving with a kinetic energy of 4.55 × 10⁻²⁵ J. The de Broglie wavelength associated with this electron is (taking m = 9.1 × 10⁻³¹ kg, h = 6.63 × 10⁻³⁴ J·s):",
    options: ["7.28 × 10⁻⁷ m", "3.64 × 10⁻⁷ m", "1.45 × 10⁻⁶ m", "9.10 × 10⁻⁸ m"],
    correctAnswer: "A",
    solutionSteps: [
      "De Broglie wavelength λ = h / p = h / √(2·m·KE).",
      "p = √(2 × 9.1 × 10⁻³¹ × 4.55 × 10⁻²⁵) = √(82.81 × 10⁻⁵⁶) = 9.1 × 10⁻²⁸ kg·m/s.",
      "λ = (6.63 × 10⁻³⁴) / (9.1 × 10⁻²⁸) ≈ 7.28 × 10⁻⁷ m."
    ],
    hinglishMentorNote: "λ = h / √(2m·KE). Values carefully substitute karo: p = 9.1×10⁻²⁸, toh λ = 6.63×10⁻³⁴ / 9.1×10⁻²⁸ = 7.28×10⁻⁷ m!",
    shortcutTrick: "λ = h / √(2m·E) = 7.28 × 10⁻⁷ m."
  },
  {
    qNum: 53,
    subject: "Chemistry",
    section: "A",
    chapterName: "Classification of Elements and Periodicity in Properties",
    yearTag: "NEET PYQ",
    prompt: "Which one of the following elements has the most negative (highest magnitude) electron gain enthalpy (Δ_eg H)?",
    options: ["Chlorine (Cl)", "Fluorine (F)", "Bromine (Br)", "Iodine (I)"],
    correctAnswer: "A",
    solutionSteps: [
      "Halogens have large negative electron gain enthalpies.",
      "Although fluorine is more electronegative, its small compact 2p subshell suffers from significant inter-electronic repulsions.",
      "Chlorine's incoming electron enters the larger 3p subshell with less repulsion.",
      "Hence, Chlorine has the highest negative electron gain enthalpy (-349 kJ/mol vs -328 kJ/mol for F)."
    ],
    hinglishMentorNote: "Exception Alert: Electron gain enthalpy chlorine ki fluorine se zyada negative hoti hai because fluorine ka 2p size bohot compact hai jisse inter-electronic repulsion hota hai!",
    shortcutTrick: "Negative Δ_eg H order: Cl > F > Br > I."
  },
  {
    qNum: 54,
    subject: "Chemistry",
    section: "A",
    chapterName: "Chemical Bonding and Molecular Structure",
    yearTag: "NEET PYQ",
    prompt: "The geometry and shape of sulfur tetrafluoride (SF₄) molecule according to VSEPR theory are respectively:",
    options: ["Trigonal bipyramidal geometry and see-saw shape", "Octahedral geometry and square planar shape", "Tetrahedral geometry and tetrahedral shape", "Trigonal bipyramidal geometry and T-shaped"],
    correctAnswer: "A",
    solutionSteps: [
      "Valence electrons of S = 6.",
      "Number of bond pairs with F = 4, number of lone pairs = (6 - 4) / 2 = 1.",
      "Total steric number = 4 + 1 = 5 (sp³d hybridisation).",
      "Electron geometry is trigonal bipyramidal; with one equatorial lone pair, the molecular shape is see-saw."
    ],
    hinglishMentorNote: "SF₄ mein steric number 5 (4 BP + 1 LP) hota hai. Lone pair equatorial position leta hai taaki repulsions minimum hon, shape see-saw banti hai!",
    shortcutTrick: "SF₄: 4 BP + 1 LP => sp³d => See-saw shape."
  },
  {
    qNum: 55,
    subject: "Chemistry",
    section: "A",
    chapterName: "Chemical Thermodynamics",
    yearTag: "NEET PYQ",
    prompt: "For a process to be spontaneous at all temperatures, the required thermodynamic conditions are:",
    options: ["ΔH < 0 (negative) and ΔS > 0 (positive)", "ΔH > 0 (positive) and ΔS < 0 (negative)", "ΔH > 0 (positive) and ΔS > 0 (positive)", "ΔH < 0 (negative) and ΔS < 0 (negative)"],
    correctAnswer: "A",
    solutionSteps: [
      "Gibbs-Helmholtz equation: ΔG = ΔH - T·ΔS.",
      "For spontaneity, ΔG must be negative (ΔG < 0).",
      "If ΔH < 0 (exothermic) and ΔS > 0 (entropy increases), then -T·ΔS is always negative.",
      "Thus, ΔG is negative at ALL temperatures, making the reaction unconditionally spontaneous."
    ],
    hinglishMentorNote: "Spontaneous at ALL temperatures: ΔH negative (release heat) aur ΔS positive (randomness increase). ΔG = (-) - T(+) hamesha negative rahega!",
    shortcutTrick: "ΔH < 0 and ΔS > 0 => ΔG < 0 at all T."
  },
  {
    qNum: 56,
    subject: "Chemistry",
    section: "A",
    chapterName: "Equilibrium",
    yearTag: "NEET PYQ",
    prompt: "The solubility product K_sp of barium sulfate (BaSO₄) is 1.0 × 10⁻¹⁰ at 298 K. The molar solubility of BaSO₄ in pure water is:",
    options: ["1.0 × 10⁻⁵ mol/L", "1.0 × 10⁻¹⁰ mol/L", "2.0 × 10⁻⁵ mol/L", "1.0 × 10⁻⁸ mol/L"],
    correctAnswer: "A",
    solutionSteps: [
      "Dissociation equilibrium: BaSO₄(s) ⇌ Ba²⁺(aq) + SO₄²⁻(aq).",
      "If molar solubility is s, then [Ba²⁺] = s and [SO₄²⁻] = s.",
      "K_sp = [Ba²⁺][SO₄²⁻] = s².",
      "s = √(K_sp) = √(1.0 × 10⁻¹⁰) = 1.0 × 10⁻⁵ mol/L."
    ],
    hinglishMentorNote: "AB type salt (BaSO₄) ke liye K_sp = s². Molar solubility s = √(K_sp) = √(10⁻¹⁰) = 1.0 × 10⁻⁵ mol/L!",
    shortcutTrick: "s = √(K_sp) = √(10⁻¹⁰) = 10⁻⁵ M."
  },
  {
    qNum: 57,
    subject: "Chemistry",
    section: "A",
    chapterName: "Redox Reactions",
    yearTag: "NEET PYQ",
    prompt: "The oxidation state of chromium in dichromate anion (Cr₂O₇²⁻) is:",
    options: ["+6", "+3", "+4", "+7"],
    correctAnswer: "A",
    solutionSteps: [
      "Let the oxidation state of Cr be x.",
      "Each oxygen atom has oxidation state -2.",
      "2x + 7(-2) = -2 => 2x - 14 = -2 => 2x = +12 => x = +6.",
      "Hence, the oxidation state of Cr is +6."
    ],
    hinglishMentorNote: "Cr₂O₇²⁻ mein Cr ka oxidation number: 2x - 14 = -2 => 2x = 12 => x = +6. CrO₄²⁻ mein bhi +6 hota hai!",
    shortcutTrick: "2x - 14 = -2 => x = +6."
  },
  {
    qNum: 58,
    subject: "Chemistry",
    section: "A",
    chapterName: "Solutions",
    yearTag: "NEET PYQ",
    prompt: "The freezing point depression constant K_f for water is 1.86 K·kg/mol. When 0.1 mol of a non-volatile, non-electrolyte solute is dissolved in 500 g of water, the freezing point depression ΔT_f is:",
    options: ["0.372 K", "0.186 K", "0.744 K", "1.86 K"],
    correctAnswer: "A",
    solutionSteps: [
      "Molality of solution m = (moles of solute) / (mass of solvent in kg).",
      "m = 0.1 mol / 0.5 kg = 0.2 mol/kg.",
      "Depression in freezing point: ΔT_f = K_f · m.",
      "ΔT_f = 1.86 K·kg/mol × 0.2 mol/kg = 0.372 K."
    ],
    hinglishMentorNote: "Molality m = 0.1 / 0.5 = 0.2 m. ΔT_f = K_f × m = 1.86 × 0.2 = 0.372 K!",
    shortcutTrick: "ΔT_f = 1.86 × (0.1/0.5) = 1.86 × 0.2 = 0.372 K."
  },
  {
    qNum: 59,
    subject: "Chemistry",
    section: "A",
    chapterName: "Electrochemistry",
    yearTag: "NEET PYQ",
    prompt: "According to Kohlrausch's Law of independent migration of ions, the limiting molar conductivity of an electrolyte A_x B_y is given by:",
    options: ["x · λ°(Aʸ⁺) + y · λ°(Bˣ⁻)", "x · λ°(Aʸ⁺) - y · λ°(Bˣ⁻)", "λ°(Aʸ⁺) + λ°(Bˣ⁻)", "[λ°(Aʸ⁺) + λ°(Bˣ⁻)] / (x + y)"],
    correctAnswer: "A",
    solutionSteps: [
      "Kohlrausch's law states that limiting molar conductivity of an electrolyte can be represented as the sum of the individual contributions of the anion and cation of the electrolyte.",
      "Λ°_m(A_x B_y) = x · λ°(Aʸ⁺) + y · λ°(Bˣ⁻).",
      "For example, Λ°_m(Al₂(SO₄)₃) = 2 · λ°(Al³⁺) + 3 · λ°(SO₄²⁻)."
    ],
    hinglishMentorNote: "Kohlrausch law mein stoichiometric coefficients se multiply karke individual ionic conductivities ko add karte hain!",
    shortcutTrick: "Λ°_m = x · λ°(+) + y · λ°(-)."
  },
  {
    qNum: 60,
    subject: "Chemistry",
    section: "A",
    chapterName: "Chemical Kinetics",
    yearTag: "NEET PYQ",
    prompt: "For a zero-order chemical reaction A → products, the half-life period (t₁/₂) is directly proportional to:",
    options: ["Initial concentration [A]₀", "1 / [A]₀", "[A]₀²", "Independent of [A]₀"],
    correctAnswer: "A",
    solutionSteps: [
      "Integrated rate equation for a zero-order reaction: [A] = [A]₀ - k·t.",
      "At half-life t = t₁/₂, [A] = [A]₀ / 2.",
      "[A]₀ / 2 = [A]₀ - k·t₁/₂ => k·t₁/₂ = [A]₀ / 2 => t₁/₂ = [A]₀ / (2k).",
      "Thus, the half-life of a zero-order reaction is directly proportional to the initial concentration of reactant [A]₀."
    ],
    hinglishMentorNote: "Zero order reaction mein t₁/₂ = [A]₀ / 2k hota hai, yani initial concentration ke directly proportional! Jabki first order mein t₁/₂ initial concentration se independent hota hai.",
    shortcutTrick: "Zero order t₁/₂ = [A]₀ / (2k) ∝ [A]₀."
  },
  {
    qNum: 61,
    subject: "Chemistry",
    section: "A",
    chapterName: "The d- and f-Block Elements",
    yearTag: "NEET PYQ",
    prompt: "The gradual decrease in atomic and ionic radii across the 14 lanthanoid elements (from La to Lu), known as lanthanoid contraction, is caused by:",
    options: ["Imperfect shielding of 4f electrons by each other", "Strong shielding effect of 5d electrons", "Relativistic contraction of 6s orbital", "Decrease in nuclear charge"],
    correctAnswer: "A",
    solutionSteps: [
      "In the lanthanoid series, incoming electrons enter the inner 4f subshell.",
      "The 4f orbitals have a highly diffused spatial shape and exert poor (imperfect) shielding on outer valence electrons.",
      "Consequently, effective nuclear charge increases steadily across the series, pulling electrons closer and causing contraction in size."
    ],
    hinglishMentorNote: "Lanthanoid contraction ka main reason: 4f electrons ka poor shielding effect, jisse outer electrons par effective nuclear charge badh jata hai!",
    shortcutTrick: "Lanthanoid contraction = Poor shielding of 4f electrons."
  },
  {
    qNum: 62,
    subject: "Chemistry",
    section: "A",
    chapterName: "Coordination Compounds",
    yearTag: "NEET PYQ",
    prompt: "According to Crystal Field Theory (CFT), in an octahedral coordination entity, the crystal field splitting of five degenerate d-orbitals produces:",
    options: ["Three lower energy t₂_g orbitals and two higher energy e_g orbitals", "Two lower energy e_g orbitals and three higher energy t₂_g orbitals", "Four lower energy orbitals and one higher energy orbital", "Five orbitals with identical energy"],
    correctAnswer: "A",
    solutionSteps: [
      "In an octahedral crystal field, six ligands approach along the x, y, and z axes.",
      "The axial orbitals (d_x²-y² and d_z²) experience greater electrostatic repulsion and are raised in energy to form the e_g set.",
      "The non-axial orbitals (d_xy, d_yz, d_zx) lie between the axes, experience less repulsion, and are lowered in energy to form the t₂_g set (stabilized by -0.4 Δ_o)."
    ],
    hinglishMentorNote: "Octahedral mein ligands axes se aate hain, isliye d_x²-y² aur d_z² (e_g) upar chale jate hain aur t₂_g neeche rehte hain!",
    shortcutTrick: "Octahedral splitting: lower t₂_g (3 orbitals), higher e_g (2 orbitals)."
  },
  {
    qNum: 63,
    subject: "Chemistry",
    section: "A",
    chapterName: "Haloalkanes and Haloarenes",
    yearTag: "NEET PYQ",
    prompt: "The reaction of an optically active haloalkane via bimolecular nucleophilic substitution (S_N2 mechanism) proceeds with:",
    options: ["Complete inversion of configuration (Walden inversion)", "Complete retention of configuration", "Racemisation (50% retention + 50% inversion)", "Loss of optical activity through elimination"],
    correctAnswer: "A",
    solutionSteps: [
      "In the S_N2 mechanism, the nucleophile attacks from the backside directly opposite to the leaving group in a single concerted step.",
      "This simultaneous bond breaking and bond forming leads to complete inversion of configuration, known as Walden inversion (umbrella turn).",
      "In S_N1, a planar carbocation intermediate gives racemisation."
    ],
    hinglishMentorNote: "S_N2 = Backside attack = 100% Inversion of configuration (Walden Inversion). S_N1 = Carbocation = Racemisation!",
    shortcutTrick: "S_N2 => 100% Inversion (Walden)."
  },
  {
    qNum: 64,
    subject: "Chemistry",
    section: "A",
    chapterName: "Alcohols, Phenols and Ethers",
    yearTag: "NEET PYQ",
    prompt: "When phenol is treated with chloroform (CHCl₃) in the presence of aqueous NaOH at 340 K followed by acidification, the major product formed is:",
    options: ["Salicylaldehyde (2-hydroxybenzaldehyde)", "Salicylic acid (2-hydroxybenzoic acid)", "Benzaldehyde", "o-cresol"],
    correctAnswer: "A",
    solutionSteps: [
      "This reaction is the classic Reimer-Tiemann Reaction.",
      "Electrophile involved is dichlorocarbene (:CCl₂), formed in situ from CHCl₃ and OH⁻.",
      "Attack of :CCl₂ on sodium phenoxide followed by hydrolysis yields salicylaldehyde (o-hydroxybenzaldehyde) as the major product."
    ],
    hinglishMentorNote: "Reimer-Tiemann reaction: Phenol + CHCl₃ + NaOH => Salicylaldehyde. Electrophile = Dichlorocarbene (:CCl₂)! Agar CCl₄ use karein toh Salicylic acid banta hai.",
    shortcutTrick: "Phenol + CHCl₃ + NaOH => Salicylaldehyde (Reimer-Tiemann)."
  },
  {
    qNum: 65,
    subject: "Chemistry",
    section: "A",
    chapterName: "Aldehydes, Ketones and Carboxylic Acids",
    yearTag: "NEET PYQ",
    prompt: "Which one of the following carbonyl compounds undergoes Cannizzaro reaction when treated with concentrated aqueous sodium hydroxide?",
    options: ["Formaldehyde (HCHO)", "Acetaldehyde (CH₃CHO)", "Acetone (CH₃COCH₃)", "Propionaldehyde (CH₃CH₂CHO)"],
    correctAnswer: "A",
    solutionSteps: [
      "Cannizzaro reaction is shown by aldehydes lacking α-hydrogen atoms.",
      "Formaldehyde (HCHO) and Benzaldehyde (C₆H₅CHO) have no α-hydrogen atoms.",
      "Under concentrated alkali, HCHO undergoes disproportionation (self oxidation-reduction) to form methanol (CH₃OH) and sodium formate (HCOONa).",
      "Compounds with α-hydrogen (CH₃CHO) undergo Aldol condensation."
    ],
    hinglishMentorNote: "Cannizzaro Reaction ka Golden Rule: No α-Hydrogen! HCHO aur Benzaldehyde mein alpha-H nahi hota, isliye Cannizzaro dete hain.",
    shortcutTrick: "No α-H => Cannizzaro (HCHO, Benzaldehyde)."
  },
  {
    qNum: 66,
    subject: "Chemistry",
    section: "A",
    chapterName: "Amines",
    yearTag: "NEET PYQ",
    prompt: "When propanamide (CH₃CH₂CONH₂) is treated with bromine (Br₂) in the presence of ethanolic KOH (Hoffmann bromamide degradation), the primary amine formed is:",
    options: ["Ethanamine (CH₃CH₂NH₂)", "Propanamine (CH₃CH₂CH₂NH₂)", "Methanamine (CH₃NH₂)", "Butanamine (CH₃CH₂CH₂CH₂NH₂)"],
    correctAnswer: "A",
    solutionSteps: [
      "Hoffmann bromamide degradation reaction converts an amide into a primary amine containing ONE LESS carbon atom than the parent amide:",
      "R-CONH₂ + Br₂ + 4KOH → R-NH₂ + K₂CO₃ + 2KBr + 2H₂O.",
      "Here, propanamide (3 carbons) loses its carbonyl carbon and forms ethanamine (2 carbons: CH₃CH₂NH₂)."
    ],
    hinglishMentorNote: "Hoffmann Bromamide reaction carbon chain ko ek carbon se chhota kar deti hai! Propanamide (3C) se banega Ethanamine (2C).",
    shortcutTrick: "Amide → Amine with one less carbon: Propanamide (3C) → Ethanamine (2C)."
  },
  {
    qNum: 67,
    subject: "Chemistry",
    section: "A",
    chapterName: "Biomolecules",
    yearTag: "NEET PYQ",
    prompt: "Sucrose is a non-reducing disaccharide because the glycosidic linkage between glucose and fructose involves:",
    options: ["C-1 of α-D-glucose and C-2 of β-D-fructose", "C-1 of α-D-glucose and C-4 of β-D-fructose", "C-1 of α-D-glucose and C-6 of β-D-fructose", "C-2 of α-D-glucose and C-1 of β-D-fructose"],
    correctAnswer: "A",
    solutionSteps: [
      "In sucrose, the reducing groups (hemiacetal/hemiketal groups) of both monosaccharide units are tied up in the glycosidic bond.",
      "Specifically, the linkage is between C-1 of α-D-glucose and C-2 of β-D-fructose.",
      "Since neither anomeric carbon has a free aldehyde or ketone group, sucrose cannot reduce Fehling's solution or Tollens' reagent and is non-reducing."
    ],
    hinglishMentorNote: "Sucrose non-reducing sugar hai kyunki glucose ka C-1 aur fructose ka C-2 dono anomeric carbons aapas mein linked hote hain, koi free -CHO ya >C=O group nahi bachta!",
    shortcutTrick: "Sucrose linkage: C1(α-Glc) - C2(β-Fru) => Non-reducing."
  },
  {
    qNum: 68,
    subject: "Chemistry",
    section: "A",
    chapterName: "Structure of Atom",
    yearTag: "NEET PYQ",
    prompt: "The total number of radial nodes present in a 3p orbital of an atom is:",
    options: ["1", "2", "0", "3"],
    correctAnswer: "A",
    solutionSteps: [
      "Number of radial nodes = n - l - 1.",
      "For a 3p orbital, principal quantum number n = 3, azimuthal quantum number l = 1.",
      "Radial nodes = 3 - 1 - 1 = 1.",
      "Angular nodes = l = 1; Total nodes = n - 1 = 2."
    ],
    hinglishMentorNote: "Radial nodes = n - l - 1. 3p ke liye n=3, l=1 => 3 - 1 - 1 = 1 node!",
    shortcutTrick: "Radial nodes = n - l - 1 = 3 - 1 - 1 = 1."
  },
  {
    qNum: 69,
    subject: "Chemistry",
    section: "A",
    chapterName: "Chemical Bonding and Molecular Structure",
    yearTag: "NEET PYQ",
    prompt: "Which one of the following molecules possesses a permanent non-zero dipole moment?",
    options: ["NH₃", "BF₃", "CCl₄", "CO₂"],
    correctAnswer: "A",
    solutionSteps: [
      "BF₃ is planar trigonal (120° bond angles) => net μ = 0.",
      "CCl₄ is regular tetrahedral => bond dipoles cancel, net μ = 0.",
      "CO₂ is linear (O=C=O) => opposite bond dipoles cancel, net μ = 0.",
      "NH₃ has trigonal pyramidal geometry with a lone pair. The orbital dipole of the lone pair reinforces the N-H bond dipoles, giving a large net dipole moment (μ = 1.47 D)."
    ],
    hinglishMentorNote: "BF₃, CCl₄ aur CO₂ symmetrical geometry ki wajah se non-polar (μ = 0) hote hain. NH₃ pyramidal hota hai jisme lone pair dipole moment badha deta hai (μ ≠ 0)!",
    shortcutTrick: "NH₃ is polar (μ ≠ 0); BF₃, CCl₄, CO₂ have μ = 0."
  },
  {
    qNum: 70,
    subject: "Chemistry",
    section: "A",
    chapterName: "Chemical Thermodynamics",
    yearTag: "NEET PYQ",
    prompt: "Standard enthalpy of formation (Δ_f H°) is taken as zero by convention for which of the following substances at 298 K and 1 bar?",
    options: ["O₂(g)", "O₃(g)", "H₂O(l)", "CO₂(g)"],
    correctAnswer: "A",
    solutionSteps: [
      "By IUPAC convention, the standard enthalpy of formation (Δ_f H°) of an element in its most stable reference form (standard state) is assigned a value of zero.",
      "For oxygen, dioxygen gas O₂(g) is the stable reference state at 298 K, so Δ_f H°(O₂) = 0.",
      "Ozone O₃(g), liquid water, and CO₂ have non-zero enthalpies of formation."
    ],
    hinglishMentorNote: "Elements ke standard reference state ka Δ_f H° hamesha ZERO mana jata hai, jaise O₂(g), C(graphite), H₂(g), Br₂(l)!",
    shortcutTrick: "Δ_f H° = 0 for pure element in standard state: O₂(g)."
  },
  {
    qNum: 71,
    subject: "Chemistry",
    section: "A",
    chapterName: "Equilibrium",
    yearTag: "NEET PYQ",
    prompt: "The pH of a buffer solution consisting of 0.1 M CH₃COOH and 0.1 M CH₃COONa (where pK_a of acetic acid is 4.74) is:",
    options: ["4.74", "5.74", "3.74", "7.00"],
    correctAnswer: "A",
    solutionSteps: [
      "According to Henderson-Hasselbalch equation for an acidic buffer:",
      "pH = pK_a + log([Salt] / [Acid]).",
      "Given: [Salt] = [CH₃COONa] = 0.1 M, [Acid] = [CH₃COOH] = 0.1 M.",
      "pH = 4.74 + log(0.1 / 0.1) = 4.74 + log(1) = 4.74 + 0 = 4.74."
    ],
    hinglishMentorNote: "Jab salt aur acid ki concentration barabar hoti hai, toh log(1) = 0 ho jata hai, aur pH = pK_a ban jata hai!",
    shortcutTrick: "[Salt] = [Acid] => pH = pK_a = 4.74."
  },
  {
    qNum: 72,
    subject: "Chemistry",
    section: "A",
    chapterName: "Redox Reactions",
    yearTag: "NEET PYQ",
    prompt: "In the redox reaction: MnO₄⁻ + 5Fe²⁺ + 8H⁺ → Mn²⁺ + 5Fe³⁺ + 4H₂O, the equivalent weight of KMnO₄ in acidic medium (molecular weight M) is:",
    options: ["M / 5", "M / 3", "M / 1", "M / 6"],
    correctAnswer: "A",
    solutionSteps: [
      "In acidic medium, permanganate ion undergoes reduction: MnO₄⁻ + 8H⁺ + 5e⁻ → Mn²⁺ + 4H₂O.",
      "Oxidation state of Mn changes from +7 to +2, involving a transfer of 5 electrons.",
      "n-factor (valency factor) of KMnO₄ in acidic medium = 5.",
      "Equivalent weight = Molecular weight / n-factor = M / 5."
    ],
    hinglishMentorNote: "KMnO₄ ka n-factor acidic medium mein 5 (Mn⁺⁷ → Mn⁺²), neutral/faintly alkaline mein 3 (Mn⁺⁴), aur strongly alkaline mein 1 hota hai. Mnemonic: BAN (1, 3, 5)!",
    shortcutTrick: "Acidic medium KMnO₄ => n = 5 => Eq. wt = M / 5."
  },
  {
    qNum: 73,
    subject: "Chemistry",
    section: "A",
    chapterName: "Solutions",
    yearTag: "NEET PYQ",
    prompt: "An azeotropic mixture of two liquids boils at a lower temperature than either of its components when the solution exhibits:",
    options: ["Large positive deviation from Raoult's law", "Large negative deviation from Raoult's law", "Ideal behaviour", "Zero vapour pressure"],
    correctAnswer: "A",
    solutionSteps: [
      "Minimum boiling azeotropes are formed by solutions that show large positive deviations from Raoult's law (e.g., ethanol + water).",
      "Positive deviation means higher vapour pressure than expected; higher vapour pressure reaches atmospheric pressure at a lower boiling point.",
      "Maximum boiling azeotropes (e.g., HNO₃ + water) show large negative deviations."
    ],
    hinglishMentorNote: "Positive deviation = High vapour pressure = Minimum boiling azeotrope! Negative deviation = Low vapour pressure = Maximum boiling azeotrope.",
    shortcutTrick: "Minimum boiling azeotrope = Large positive deviation from Raoult's law."
  },
  {
    qNum: 74,
    subject: "Chemistry",
    section: "A",
    chapterName: "Electrochemistry",
    yearTag: "NEET PYQ",
    prompt: "In a hydrogen-oxygen fuel cell, the chemical reaction occurring at the anode is:",
    options: ["2H₂(g) + 4OH⁻(aq) → 4H₂O(l) + 4e⁻", "O₂(g) + 2H₂O(l) + 4e⁻ → 4OH⁻(aq)", "H⁺(aq) + e⁻ → (1/2) H₂(g)", "4OH⁻(aq) → O₂(g) + 2H₂O(l) + 4e⁻"],
    correctAnswer: "A",
    solutionSteps: [
      "In the H₂-O₂ fuel cell with alkaline electrolyte (aqueous KOH):",
      "Anode (oxidation of fuel H₂): 2H₂(g) + 4OH⁻(aq) → 4H₂O(l) + 4e⁻.",
      "Cathode (reduction of oxidant O₂): O₂(g) + 2H₂O(l) + 4e⁻ → 4OH⁻(aq).",
      "Overall reaction: 2H₂(g) + O₂(g) → 2H₂O(l) (thermodynamic efficiency ~70%)."
    ],
    hinglishMentorNote: "Fuel cell mein fuel (H₂) anode pe jaata hai aur oxidise hota hai: 2H₂ + 4OH⁻ → 4H₂O + 4e⁻. Cathode pe oxygen reduce hoti hai!",
    shortcutTrick: "Fuel cell Anode: 2H₂ + 4OH⁻ → 4H₂O + 4e⁻."
  },
  {
    qNum: 75,
    subject: "Chemistry",
    section: "A",
    chapterName: "Chemical Kinetics",
    yearTag: "NEET PYQ",
    prompt: "The rate constant k of a reaction is given by the Arrhenius equation k = A · e^(-E_a / RT). A plot of ln(k) versus 1/T yields a straight line with slope equal to:",
    options: ["-E_a / R", "-E_a / (2.303 R)", "+E_a / R", "-E_a"],
    correctAnswer: "A",
    solutionSteps: [
      "Taking natural logarithm of Arrhenius equation: ln(k) = ln(A) - (E_a / R) · (1/T).",
      "Comparing with straight line equation y = mx + c (where y = ln(k), x = 1/T):",
      "Slope m = -E_a / R.",
      "If log₁₀(k) is plotted versus 1/T, the slope is -E_a / (2.303 R)."
    ],
    hinglishMentorNote: "ln(k) vs 1/T ka slope = -E_a / R hota hai. Jab log₁₀(k) vs 1/T ho, tab -E_a / 2.303R hota hai!",
    shortcutTrick: "ln(k) vs 1/T slope = -E_a / R."
  },
  {
    qNum: 76,
    subject: "Chemistry",
    section: "A",
    chapterName: "The d- and f-Block Elements",
    yearTag: "NEET PYQ",
    prompt: "Which of the following transition metal oxoanions displays an intense dark purple colour due to charge transfer rather than d-d transition?",
    options: ["KMnO₄ (MnO₄⁻)", "K₂CrO₄ (CrO₄²⁻)", "K₂Cr₂O₇ (Cr₂O₇²⁻)", "[Ti(H₂O)₆]³⁺"],
    correctAnswer: "A",
    solutionSteps: [
      "In KMnO₄, the central manganese atom is in +7 oxidation state with d⁰ electronic configuration (no d-electrons).",
      "Since there are no d-electrons, d-d transition is impossible.",
      "The intense purple colour arises due to Ligand-to-Metal Charge Transfer (LMCT), where an electron is momentarily transferred from oxygen 2p orbital to manganese 3d orbital upon absorption of green-yellow light."
    ],
    hinglishMentorNote: "MnO₄⁻ mein Mn⁺⁷ d⁰ configuration mein hota hai (koi d electron nahi), fir bhi dark purple dikhta hai because of LMCT (Ligand to Metal Charge Transfer)!",
    shortcutTrick: "KMnO₄ color = Ligand to Metal Charge Transfer (LMCT)."
  },
  {
    qNum: 77,
    subject: "Chemistry",
    section: "A",
    chapterName: "Coordination Compounds",
    yearTag: "NEET PYQ",
    prompt: "The type of isomerism displayed by the pair of coordination complexes [Co(NH₃)₅(SO₄)]Br and [Co(NH₃)₅Br]SO₄ is:",
    options: ["Ionisation isomerism", "Linkage isomerism", "Coordination isomerism", "Hydrate isomerism"],
    correctAnswer: "A",
    solutionSteps: [
      "Ionisation isomerism occurs when counter-ions in the coordination compound act as potential ligands, exchanging positions with ligands inside the coordination sphere.",
      "[Co(NH₃)₅(SO₄)]Br gives a precipitate of AgBr with AgNO₃ (contains free Br⁻).",
      "[Co(NH₃)₅Br]SO₄ gives a precipitate of BaSO₄ with BaCl₂ (contains free SO₄²⁻).",
      "Since different ions are released in solution, this is ionisation isomerism."
    ],
    hinglishMentorNote: "Coordination sphere ke andar aur bahar ke ions exchange hote hain (SO₄²⁻ andar, Br⁻ bahar vs Br⁻ andar, SO₄²⁻ bahar), isko Ionisation Isomerism kehte hain!",
    shortcutTrick: "Exchange of ions inside/outside sphere = Ionisation isomerism."
  },
  {
    qNum: 78,
    subject: "Chemistry",
    section: "A",
    chapterName: "Haloalkanes and Haloarenes",
    yearTag: "NEET PYQ",
    prompt: "When chlorobenzene is heated with chloromethane in the presence of sodium metal in dry ether (Wurtz-Fittig reaction), the major product obtained is:",
    options: ["Toluene (methylbenzene)", "Biphenyl (diphenyl)", "Ethane", "Benzene"],
    correctAnswer: "A",
    solutionSteps: [
      "The Wurtz-Fittig reaction is the coupling of an aryl halide and an alkyl halide with sodium metal in dry ether:",
      "C₆H₅-Cl + 2Na + Cl-CH₃ → C₆H₅-CH₃ (Toluene) + 2NaCl.",
      "Fittig reaction uses two aryl halides to form diphenyl; Wurtz reaction uses two alkyl halides."
    ],
    hinglishMentorNote: "Aryl halide + Alkyl halide + Na in dry ether = Wurtz-Fittig! Chlorobenzene + CH₃Cl + Na = Toluene!",
    shortcutTrick: "Wurtz-Fittig: C₆H₅Cl + CH₃Cl + 2Na => C₆H₅CH₃ (Toluene)."
  },
  {
    qNum: 79,
    subject: "Chemistry",
    section: "A",
    chapterName: "Alcohols, Phenols and Ethers",
    yearTag: "NEET PYQ",
    prompt: "The reaction of sodium phenoxide with carbon dioxide (CO₂) at 400 K under 4-7 atm pressure followed by acidification (Kolbe's reaction) yields:",
    options: ["Salicylic acid (2-hydroxybenzoic acid)", "Salicylaldehyde", "Benzoic acid", "Picric acid"],
    correctAnswer: "A",
    solutionSteps: [
      "In Kolbe's reaction, sodium phenoxide undergoes electrophilic aromatic substitution with weak electrophile CO₂.",
      "Carboxylation occurs primarily at the ortho position due to chelation stabilization.",
      "Acidification produces 2-hydroxybenzoic acid, commonly known as salicylic acid (starting material for aspirin)."
    ],
    hinglishMentorNote: "Kolbe's Reaction: Phenoxide + CO₂ + H⁺ => Salicylic acid! Reimer-Tiemann mein aldehyde banta hai, Kolbe mein carboxylic acid banta hai.",
    shortcutTrick: "Kolbe: Phenol + CO₂ => Salicylic acid."
  },
  {
    qNum: 80,
    subject: "Chemistry",
    section: "A",
    chapterName: "Aldehydes, Ketones and Carboxylic Acids",
    yearTag: "NEET PYQ",
    prompt: "The reduction of an aldehyde or ketone to the corresponding hydrocarbon using zinc amalgam (Zn-Hg) and concentrated hydrochloric acid is known as:",
    options: ["Clemmensen reduction", "Wolff-Kishner reduction", "Rosenmund reduction", "Stephen reduction"],
    correctAnswer: "A",
    solutionSteps: [
      "Clemmensen reduction reduces carbonyl groups (>C=O) of aldehydes and ketones directly to methylene groups (>CH₂):",
      ">C=O + Zn-Hg / conc. HCl → >CH₂ + H₂O.",
      "Wolff-Kishner reduction achieves the same conversion using hydrazine (NH₂NH₂) and strong base (KOH) in ethylene glycol."
    ],
    hinglishMentorNote: "Acidic medium mein Zn-Hg / HCl = Clemmensen reduction! Basic medium mein NH₂NH₂ / KOH = Wolff-Kishner reduction. Dono >C=O ko >CH₂ banate hain.",
    shortcutTrick: ">C=O + Zn-Hg/HCl => >CH₂ (Clemmensen reduction)."
  },
  {
    qNum: 81,
    subject: "Chemistry",
    section: "A",
    chapterName: "Amines",
    yearTag: "NEET PYQ",
    prompt: "Aniline reacts with nitrous acid (NaNO₂ + dil. HCl) at 273-278 K (0-5°C) to form benzene diazonium chloride. When treated with cuprous chloride (Cu₂Cl₂ / HCl), chlorobenzene is formed. This reaction is known as:",
    options: ["Sandmeyer reaction", "Gattermann reaction", "Finkelstein reaction", "Swarts reaction"],
    correctAnswer: "A",
    solutionSteps: [
      "Diazotisation: Primary aromatic amine (aniline) + NaNO₂ + 2HCl (0-5°C) → C₆H₅N₂⁺Cl⁻ (benzene diazonium chloride).",
      "When freshly prepared diazonium salt is mixed with cuprous chloride (Cu₂Cl₂/HCl), the diazonium group is replaced by -Cl, forming chlorobenzene.",
      "This copper(I) catalyzed conversion is the Sandmeyer reaction (Gattermann uses copper powder instead of cuprous halide)."
    ],
    hinglishMentorNote: "Diazonium salt + Cu₂Cl₂/HCl => Chlorobenzene: Sandmeyer Reaction! Agar Cu powder + HCl use ho toh Gattermann Reaction kehlata hai.",
    shortcutTrick: "Ar-N₂⁺Cl⁻ + Cu₂Cl₂/HCl => Ar-Cl (Sandmeyer reaction)."
  },
  {
    qNum: 82,
    subject: "Chemistry",
    section: "A",
    chapterName: "Biomolecules",
    yearTag: "NEET PYQ",
    prompt: "Which of the following vitamins is water-soluble and must be supplied regularly in the human diet because it is readily excreted in urine?",
    options: ["Vitamin C (Ascorbic acid)", "Vitamin A", "Vitamin D", "Vitamin K"],
    correctAnswer: "A",
    solutionSteps: [
      "Vitamins are classified into fat-soluble and water-soluble:",
      "Fat-soluble vitamins: A, D, E, K (stored in liver and adipose tissue).",
      "Water-soluble vitamins: Vitamin B complex and Vitamin C.",
      "Water-soluble vitamins cannot be stored in the body and are readily excreted in urine, so they must be supplied regularly in diet (except vitamin B₁₂)."
    ],
    hinglishMentorNote: "Trick: 'WBC' => Water-soluble are Vitamin B and C! Baaki 'KEDA' fat-soluble hote hain.",
    shortcutTrick: "Water soluble: B & C. Fat soluble: K, E, D, A."
  },
  {
    qNum: 83,
    subject: "Chemistry",
    section: "A",
    chapterName: "Classification of Elements and Periodicity in Properties",
    yearTag: "NEET PYQ",
    prompt: "Which one of the following metal oxides displays amphoteric behavior (reacts with both acids and bases)?",
    options: ["Al₂O₃", "Na₂O", "CaO", "SO₂"],
    correctAnswer: "A",
    solutionSteps: [
      "Na₂O and CaO are basic oxides (react with acids only).",
      "SO₂ is an acidic oxide (reacts with bases only).",
      "Al₂O₃ (and ZnO, BeO, SnO, PbO) is an amphoteric oxide that reacts with both acids (giving Al³⁺ salts) and bases (giving aluminate [Al(OH)₄]⁻)."
    ],
    hinglishMentorNote: "NCERT Amphoteric Oxides: Al₂O₃, ZnO, BeO, SnO, PbO. Ye acid aur base dono se react karte hain!",
    shortcutTrick: "Amphoteric: Al₂O₃, ZnO, BeO."
  },
  {
    qNum: 84,
    subject: "Chemistry",
    section: "A",
    chapterName: "Chemical Bonding and Molecular Structure",
    yearTag: "NEET PYQ",
    prompt: "The shape of xenon tetrafluoride (XeF₄) molecule according to VSEPR theory is:",
    options: ["Square planar", "Tetrahedral", "See-saw", "Square pyramidal"],
    correctAnswer: "A",
    solutionSteps: [
      "Valence electrons of Xe = 8.",
      "Number of bond pairs with F = 4; number of lone pairs = (8 - 4) / 2 = 2.",
      "Steric number = 4 + 2 = 6 (sp³d² hybridisation).",
      "To minimize repulsion, the two lone pairs occupy trans-axial positions above and below the plane.",
      "The four fluorine atoms occupy equatorial corners, giving a square planar molecular shape."
    ],
    hinglishMentorNote: "XeF₄ mein 4 bond pairs aur 2 lone pairs (sp³d²) hote hain. Lone pairs upar-neeche 180° par rehte hain, shape square planar banti hai!",
    shortcutTrick: "XeF₄: 4 BP + 2 LP => sp³d² => Square planar."
  },
  {
    qNum: 85,
    subject: "Chemistry",
    section: "A",
    chapterName: "Some Basic Concepts of Chemistry",
    yearTag: "NEET PYQ",
    prompt: "The molarity of a solution obtained by dissolving 4.0 g of NaOH in water to form exactly 250 mL of solution is:",
    options: ["0.4 M", "0.2 M", "1.0 M", "0.1 M"],
    correctAnswer: "A",
    solutionSteps: [
      "Molar mass of NaOH = 23 + 16 + 1 = 40 g/mol.",
      "Moles of NaOH = 4.0 g / 40 g/mol = 0.1 mol.",
      "Volume of solution V = 250 mL = 0.25 L.",
      "Molarity M = (Moles of solute) / (Volume in L) = 0.1 mol / 0.25 L = 0.4 mol/L (0.4 M)."
    ],
    hinglishMentorNote: "Molarity = (w / M_w) × (1000 / V_mL) = (4 / 40) × (1000 / 250) = 0.1 × 4 = 0.4 M!",
    shortcutTrick: "M = (4/40) / 0.25 = 0.1 / 0.25 = 0.4 M."
  },

  // SECTION B: Q86 - Q100 (15 Questions)
  {
    qNum: 86,
    subject: "Chemistry",
    section: "B",
    chapterName: "Structure of Atom",
    yearTag: "NEET PYQ",
    prompt: "Which of the following sets of quantum numbers [n, l, m_l, m_s] represents an electron in a 4d subshell?",
    options: ["[4, 2, -1, +1/2]", "[4, 1, 0, +1/2]", "[4, 3, +2, -1/2]", "[3, 2, 0, +1/2]"],
    correctAnswer: "A",
    solutionSteps: [
      "For a 4d subshell, principal quantum number n = 4.",
      "Azimuthal quantum number for d subshell is l = 2.",
      "Magnetic quantum number m_l can take values from -l to +l (-2, -1, 0, +1, +2).",
      "Spin quantum number m_s = ±1/2.",
      "Set [4, 2, -1, +1/2] correctly represents a 4d electron."
    ],
    hinglishMentorNote: "s orbital: l=0, p orbital: l=1, d orbital: l=2, f orbital: l=3! 4d ke liye n=4 aur l=2 hona zaroori hai.",
    shortcutTrick: "4d => n = 4, l = 2."
  },
  {
    qNum: 87,
    subject: "Chemistry",
    section: "B",
    chapterName: "Classification of Elements and Periodicity in Properties",
    yearTag: "NEET PYQ",
    prompt: "The diagonal relationship between beryllium (Be) and aluminium (Al) in the periodic table is primarily due to their similar:",
    options: ["Charge-to-radius ratio (polarising power)", "Number of valence electrons", "Standard electrode potentials", "Crystal lattice packing"],
    correctAnswer: "A",
    solutionSteps: [
      "Beryllium (Period 2, Group 2) and Aluminium (Period 3, Group 13) exhibit striking chemical similarities known as diagonal relationship.",
      "Be²⁺ has a very small ionic radius (31 pm), giving it a high charge/radius ratio.",
      "Al³⁺ (radius 53.5 pm) has an almost identical charge-to-radius ratio (polarising power).",
      "As a result, both form covalent halides, amphoteric oxides/hydroxides, and polymeric hydrides."
    ],
    hinglishMentorNote: "NCERT Periodic Table fact: Be aur Al ka diagonal relationship unke similar charge/radius ratio (polarising power) ki wajah se hota hai!",
    shortcutTrick: "Be-Al diagonal similarity = Similar charge/size ratio."
  },
  {
    qNum: 88,
    subject: "Chemistry",
    section: "B",
    chapterName: "Chemical Bonding and Molecular Structure",
    yearTag: "NEET PYQ",
    prompt: "The hybridisation of phosphorus atom in gaseous phosphorus pentachloride (PCl₅) molecule is:",
    options: ["sp³d", "sp³d²", "dsp²", "sp³"],
    correctAnswer: "A",
    solutionSteps: [
      "Valence electrons of P = 5.",
      "Forms 5 single sigma bonds with 5 Cl atoms; lone pairs = 0.",
      "Steric number = 5 => sp³d hybridisation.",
      "Geometry is trigonal bipyramidal with 3 equatorial bonds (shorter) and 2 axial bonds (longer due to repulsion)."
    ],
    hinglishMentorNote: "PCl₅ mein 5 bond pairs hote hain bina kisi lone pair ke, hybridisation sp³d hoti hai aur shape trigonal bipyramidal hoti hai!",
    shortcutTrick: "5 BP + 0 LP => sp³d (Trigonal bipyramidal)."
  },
  {
    qNum: 89,
    subject: "Chemistry",
    section: "B",
    chapterName: "Chemical Thermodynamics",
    yearTag: "NEET PYQ",
    prompt: "For the reaction N₂(g) + 3H₂(g) ⇌ 2NH₃(g) at 298 K, the relationship between enthalpy change ΔH and internal energy change ΔU is:",
    options: ["ΔH = ΔU - 2RT", "ΔH = ΔU + 2RT", "ΔH = ΔU - RT", "ΔH = ΔU"],
    correctAnswer: "A",
    solutionSteps: [
      "Thermodynamic relation: ΔH = ΔU + Δn_g · R · T.",
      "Here, Δn_g = (moles of gaseous products) - (moles of gaseous reactants).",
      "Δn_g = 2 - (1 + 3) = 2 - 4 = -2.",
      "Therefore, ΔH = ΔU + (-2)RT = ΔU - 2RT."
    ],
    hinglishMentorNote: "ΔH = ΔU + Δn_g RT. Reaction mein product ke 2 moles gas hain aur reactant ke 4 moles: Δn_g = 2 - 4 = -2. Toh ΔH = ΔU - 2RT!",
    shortcutTrick: "Δn_g = 2 - 4 = -2 => ΔH = ΔU - 2RT."
  },
  {
    qNum: 90,
    subject: "Chemistry",
    section: "B",
    chapterName: "Equilibrium",
    yearTag: "NEET PYQ",
    prompt: "According to Le Chatelier's principle, for the exothermic synthesis of ammonia: N₂(g) + 3H₂(g) ⇌ 2NH₃(g) (ΔH = -92.4 kJ/mol), the yield of ammonia is favored by:",
    options: ["Low temperature and high pressure", "High temperature and low pressure", "High temperature and high pressure", "Low temperature and low pressure"],
    correctAnswer: "A",
    solutionSteps: [
      "1. Effect of temperature: Since forward reaction is exothermic (releases heat), lowering temperature shifts equilibrium in forward direction according to Le Chatelier's principle.",
      "2. Effect of pressure: Forward reaction proceeds with decrease in gaseous moles (4 mol → 2 mol). Increasing pressure shifts equilibrium towards fewer moles.",
      "Hence, high pressure and low temperature favor ammonia synthesis."
    ],
    hinglishMentorNote: "Haber process: Exothermic reaction hai toh Low Temperature chahiye, aur moles kam ho rahe hain (4→2) toh High Pressure chahiye!",
    shortcutTrick: "Exothermic + Δn_g < 0 => Low T, High P."
  },
  {
    qNum: 91,
    subject: "Chemistry",
    section: "B",
    chapterName: "Solutions",
    yearTag: "NEET PYQ",
    prompt: "The osmotic pressure π of an aqueous solution containing 6.0 g of urea (molar mass = 60 g/mol) in 1.0 L of solution at 300 K is (taking R = 0.0821 L·atm/(mol·K)):",
    options: ["2.46 atm", "4.92 atm", "1.23 atm", "0.246 atm"],
    correctAnswer: "A",
    solutionSteps: [
      "Moles of urea n = 6.0 g / 60 g/mol = 0.1 mol.",
      "Molar concentration C = n / V = 0.1 mol / 1.0 L = 0.1 M.",
      "Urea is a non-electrolyte, so van 't Hoff factor i = 1.",
      "Osmotic pressure π = i · C · R · T = 1 × 0.1 × 0.0821 × 300 = 2.463 atm."
    ],
    hinglishMentorNote: "π = CRT. C = 6/60 = 0.1 M. π = 0.1 × 0.0821 × 300 = 2.46 atm!",
    shortcutTrick: "π = 0.1 × 24.63 = 2.46 atm."
  },
  {
    qNum: 92,
    subject: "Chemistry",
    section: "B",
    chapterName: "Electrochemistry",
    yearTag: "NEET PYQ",
    prompt: "How many Coulombs of electric charge are required for the complete reduction of 1 mole of Al³⁺ ions to metallic aluminium Al?",
    options: ["3 × 96,500 C (3 F)", "1 × 96,500 C (1 F)", "2 × 96,500 C (2 F)", "6 × 96,500 C (6 F)"],
    correctAnswer: "A",
    solutionSteps: [
      "Electrode reduction reaction: Al³⁺ + 3e⁻ → Al(s).",
      "Reduction of 1 mole of Al³⁺ requires 3 moles of electrons.",
      "Charge carried by 1 mole of electrons = 1 Faraday (1 F ≈ 96,500 C).",
      "Total charge Q = 3 × 96,500 C = 289,500 C."
    ],
    hinglishMentorNote: "Al³⁺ ko 3 electrons chahiye neutralize hone ke liye, isliye 1 mole Al deposit karne ke liye 3 Faraday (3 × 96500 C) charge lagta hai!",
    shortcutTrick: "Al³⁺ + 3e⁻ → Al => Q = 3 Faradays."
  },
  {
    qNum: 93,
    subject: "Chemistry",
    section: "B",
    chapterName: "Chemical Kinetics",
    yearTag: "NEET PYQ",
    prompt: "For a reaction A → products, the rate of reaction triples when the concentration of reactant A is increased by a factor of 3. The order of the reaction with respect to A is:",
    options: ["1 (First order)", "2 (Second order)", "0 (Zero order)", "1/2 (Half order)"],
    correctAnswer: "A",
    solutionSteps: [
      "Rate law: Rate = k · [A]^n.",
      "Given: Rate' = 3 · Rate when [A]' = 3 · [A].",
      "3 · Rate = k · (3[A])^n = 3^n · (k [A]^n) = 3^n · Rate.",
      "3 = 3^n => n = 1 (First order)."
    ],
    hinglishMentorNote: "Concentration 3 guna karne par rate bhi 3 guna ho gaya (direct proportional), matlab order 1 hai!",
    shortcutTrick: "Rate ∝ [A]¹ => 1st order."
  },
  {
    qNum: 94,
    subject: "Chemistry",
    section: "B",
    chapterName: "The d- and f-Block Elements",
    yearTag: "NEET PYQ",
    prompt: "Which one of the following 3d-series transition metal ions is diamagnetic (has zero unpaired electrons)?",
    options: ["Zn²⁺ (3d¹⁰)", "Cu²⁺ (3d⁹)", "Ni²⁺ (3d⁸)", "Fe²⁺ (3d⁶)"],
    correctAnswer: "A",
    solutionSteps: [
      "Atomic number of Zn = 30. Ground state configuration: [Ar] 3d¹⁰ 4s².",
      "Zn²⁺ ion configuration: [Ar] 3d¹⁰.",
      "All five 3d orbitals are completely filled with paired electrons (n = 0 unpaired electrons).",
      "Since there are no unpaired electrons, Zn²⁺ is completely diamagnetic."
    ],
    hinglishMentorNote: "Zn²⁺ mein 3d¹⁰ configuration hoti hai, saare 10 electrons paired hote hain toh magnetic moment zero hota hai (diamagnetic)!",
    shortcutTrick: "Zn²⁺ = 3d¹⁰ => 0 unpaired e⁻ => Diamagnetic."
  },
  {
    qNum: 95,
    subject: "Chemistry",
    section: "B",
    chapterName: "Coordination Compounds",
    yearTag: "NEET PYQ",
    prompt: "According to Valence Bond Theory, the hybridisation, geometry, and magnetic behaviour of the tetracyanonickelate(II) complex ion [Ni(CN)₄]²⁻ are respectively:",
    options: ["dsp², square planar, diamagnetic", "sp³, tetrahedral, paramagnetic", "sp³d, trigonal bipyramidal, paramagnetic", "dsp², square planar, paramagnetic"],
    correctAnswer: "A",
    solutionSteps: [
      "In [Ni(CN)₄]²⁻, nickel is in +2 oxidation state with 3d⁸ electronic configuration.",
      "Cyanide (CN⁻) is a strong field ligand that forces pairing of the two unpaired 3d electrons.",
      "This leaves one empty 3d orbital, which hybridises with one 4s and two 4p orbitals to form four equivalent dsp² hybrid orbitals.",
      "The geometry is square planar, and since all electrons are paired, it is diamagnetic."
    ],
    hinglishMentorNote: "[Ni(CN)₄]²⁻: CN⁻ strong field ligand hai, electron pairing karata hai => dsp² square planar aur diamagnetic! [NiCl₄]²⁻ mein Cl⁻ weak field hai toh sp³ tetrahedral paramagnetic banta hai.",
    shortcutTrick: "[Ni(CN)₄]²⁻ = dsp² + Square planar + Diamagnetic."
  },
  {
    qNum: 96,
    subject: "Chemistry",
    section: "B",
    chapterName: "Haloalkanes and Haloarenes",
    yearTag: "NEET PYQ",
    prompt: "Which of the following alkyl halides undergoes nucleophilic substitution via S_N1 mechanism at the fastest rate?",
    options: ["(CH₃)₃C-Br (tert-butyl bromide)", "(CH₃)₂CH-Br (isopropyl bromide)", "CH₃CH₂-Br (ethyl bromide)", "CH₃-Br (methyl bromide)"],
    correctAnswer: "A",
    solutionSteps: [
      "The rate-determining step in S_N1 mechanism is the formation of a carbocation intermediate.",
      "Stability of carbocations follows the order: 3° > 2° > 1° > methyl.",
      "(CH₃)₃C-Br forms the highly stable 3° tert-butyl carbocation (stabilized by 9 hyperconjugative α-hydrogens).",
      "Hence, tertiary alkyl halides react fastest via S_N1."
    ],
    hinglishMentorNote: "S_N1 rate directly depends on Carbocation Stability! 3° carbocation sabse stable hota hai, isliye tert-butyl bromide sabse fast react karta hai.",
    shortcutTrick: "S_N1 reactivity: 3° > 2° > 1° > CH₃X."
  },
  {
    qNum: 97,
    subject: "Chemistry",
    section: "B",
    chapterName: "Alcohols, Phenols and Ethers",
    yearTag: "NEET PYQ",
    prompt: "When tert-butyl methyl ether is heated with one equivalent of concentrated HI, the products formed are:",
    options: ["tert-butyl iodide and methanol", "tert-butyl alcohol and methyl iodide", "isobutylene and methyl iodide", "tert-butyl iodide and methyl iodide"],
    correctAnswer: "A",
    solutionSteps: [
      "Ether cleavage with HI normally proceeds via S_N2 mechanism when both alkyl groups are primary.",
      "However, when one of the alkyl groups is tertiary (tert-butyl), protonation of ether is followed by unimolecular cleavage (S_N1) because the 3° carbocation (CH₃)₃C⁺ is exceptionally stable.",
      "The iodide nucleophile attacks the 3° carbocation to form (CH₃)₃C-I (tert-butyl iodide), leaving CH₃OH (methanol)."
    ],
    hinglishMentorNote: "Ether Cleavage Rule: Agar ek group 3° (tertiary) hai, toh reaction S_N1 se hoti hai aur iodide hamesha 3° group ke paas jata hai: (CH₃)₃C-I + CH₃OH!",
    shortcutTrick: "Tertiary ether + HI => 3° Iodide + Primary alcohol."
  },
  {
    qNum: 98,
    subject: "Chemistry",
    section: "B",
    chapterName: "Aldehydes, Ketones and Carboxylic Acids",
    yearTag: "NEET PYQ",
    prompt: "The reaction of a carboxylic acid with bromine in the presence of red phosphorus to form an α-bromocarboxylic acid is known as:",
    options: ["Hell-Volhard-Zelinsky (HVZ) reaction", "Rosenmund reaction", "Kolbe's electrolytic reaction", "Etard reaction"],
    correctAnswer: "A",
    solutionSteps: [
      "Carboxylic acids having an α-hydrogen undergo halogenation specifically at the α-position on treatment with chlorine or bromine in the presence of a small amount of red phosphorus:",
      "R-CH₂-COOH + X₂ / red P → R-CH(X)-COOH + HX.",
      "This reaction is named the Hell-Volhard-Zelinsky (HVZ) reaction."
    ],
    hinglishMentorNote: "HVZ Reaction: Carboxylic acid + Br₂/Red P => α-bromocarboxylic acid! Sirf un acids mein hoti hai jinke paas α-hydrogen ho.",
    shortcutTrick: "R-CH₂-COOH + Br₂/red P => α-bromo acid (HVZ reaction)."
  },
  {
    qNum: 99,
    subject: "Chemistry",
    section: "B",
    chapterName: "Amines",
    yearTag: "NEET PYQ",
    prompt: "In the Hinsberg test for distinguishing amines, benzenesulfonyl chloride reacts with a primary amine to yield a sulfonamide that:",
    options: ["Dissolves in aqueous potassium hydroxide (KOH)", "Is insoluble in aqueous KOH", "Does not form a precipitate", "Releases nitrogen gas"],
    correctAnswer: "A",
    solutionSteps: [
      "Reaction of primary amine with benzenesulfonyl chloride (C₆H₅SO₂Cl):",
      "C₆H₅SO₂Cl + R-NH₂ → C₆H₅SO₂NH-R + HCl.",
      "The hydrogen attached to nitrogen in this sulfonamide is strongly acidic due to the electron-withdrawing sulfonyl group (-SO₂-).",
      "Hence, it readily dissolves in aqueous KOH to form a clear water-soluble potassium salt.",
      "Secondary amine sulfonamides lack this acidic hydrogen and remain insoluble in KOH."
    ],
    hinglishMentorNote: "Hinsberg Reagent: 1° amine ka product KOH mein dissolve hota hai (acidic H ki wajah se). 2° amine ka product insoluble rehta hai, aur 3° amine react hi nahi karta!",
    shortcutTrick: "1° amine sulfonamide = Soluble in KOH."
  },
  {
    qNum: 100,
    subject: "Chemistry",
    section: "B",
    chapterName: "Biomolecules",
    yearTag: "NEET PYQ",
    prompt: "During denaturation of a globular protein by heat or change in pH, which level of protein structural organization remains intact and unaffected?",
    options: ["Primary structure", "Secondary structure", "Tertiary structure", "Quaternary structure"],
    correctAnswer: "A",
    solutionSteps: [
      "During denaturation, hydrogen bonds and ionic interactions stabilizing the secondary, tertiary, and quaternary structures are disrupted.",
      "Globules unfold and helices get uncoiled, leading to loss of biological activity.",
      "However, the covalent peptide bonds connecting amino acid residues in the sequence remain unbroken.",
      "Therefore, the primary structure remains completely intact."
    ],
    hinglishMentorNote: "NCERT Biology & Chemistry Common Fact: Denaturation mein secondary aur tertiary structure toot jati hai, par covalent peptide bonds nahi toot te, isliye PRIMARY structure hamesha intact rehti hai!",
    shortcutTrick: "Denaturation disrupts 2°, 3°, 4° structures; Primary (1°) structure remains intact."
  }
];

module.exports = { CHEMISTRY_QUESTIONS };
