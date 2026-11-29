const fs = require('fs');

const replacements = {
  8: {
    qNum: 8,
    subject: "Physics",
    section: "A",
    chapterName: "Rotational Motion",
    yearTag: "NEET PYQ",
    prompt: "A wheel has an angular acceleration of 3.0 rad/s² and an initial angular speed of 2.0 rad/s. In a time interval of 2 s, the angle through which it rotates is:",
    options: ["10 rad", "12 rad", "8 rad", "16 rad"],
    correctAnswer: "A",
    solutionSteps: [
      "Using rotational equation of motion: θ = ω₀·t + (1/2)·α·t².",
      "Given: ω₀ = 2.0 rad/s, α = 3.0 rad/s², t = 2 s.",
      "θ = (2.0 × 2) + 0.5 × 3.0 × (2)² = 4 + 6 = 10 rad."
    ],
    hinglishMentorNote: "Linear motion ke s = ut + 1/2 at² jaisa hi rotational mein θ = ω₀t + 1/2 αt² lagao, direct answer aayega!",
    shortcutTrick: "θ = 2(2) + 1.5(4) = 4 + 6 = 10 rad."
  },
  11: {
    qNum: 11,
    subject: "Physics",
    section: "A",
    chapterName: "Gravitation",
    yearTag: "NEET PYQ",
    prompt: "The escape velocity from the surface of Earth is v_e. If a projectile is launched from Earth's surface with speed 2·v_e, its speed at infinite distance from Earth will be:",
    options: ["√3 v_e", "v_e", "√5 v_e", "2 v_e"],
    correctAnswer: "A",
    solutionSteps: [
      "Total energy at Earth surface = Total energy at infinity.",
      "(1/2)·m·(2·v_e)² - G·M·m/R = (1/2)·m·v_∞² + 0.",
      "Since G·M·m/R = (1/2)·m·v_e², we have:",
      "(1/2)·m·(4·v_e² - v_e²) = (1/2)·m·v_∞² => v_∞ = √(3·v_e²) = √3·v_e."
    ],
    hinglishMentorNote: "Infinite distance pe speed ka direct formula yaad rakho: v_∞ = √(v² - v_e²). Yahan v = 2v_e, toh √(4 - 1)·v_e = √3·v_e!",
    shortcutTrick: "v_∞ = √(v² - v_esc²) = √(4 - 1)·v_e = √3 v_e."
  },
  13: {
    qNum: 13,
    subject: "Physics",
    section: "A",
    chapterName: "Mechanical Properties of Fluids",
    yearTag: "NEET PYQ",
    prompt: "Work done in blowing a spherical soap bubble of radius r to radius 2r in an isothermal process (where surface tension of liquid is T) is given by:",
    options: ["24π r² T", "12π r² T", "8π r² T", "16π r² T"],
    correctAnswer: "A",
    solutionSteps: [
      "A soap bubble has two free surfaces in contact with air.",
      "Total surface area change: ΔA = 2 × [4π(2r)² - 4π(r)²] = 2 × [16π r² - 4π r²] = 2 × 12π r² = 24π r².",
      "Work done W = T · ΔA = 24π r² T."
    ],
    hinglishMentorNote: "Soap bubble mein hamesha TWO free surfaces hoti hain, isliye 2 se multiply karna mat bhoolna! ΔA = 2 × (A₂ - A₁) = 2 × 12πr² = 24πr².",
    shortcutTrick: "W = 2 × 4π × (4r² - r²) × T = 2 × 12πr² T = 24πr² T."
  },
  24: {
    qNum: 24,
    subject: "Physics",
    section: "A",
    chapterName: "Electrostatic Potential and Capacitance",
    yearTag: "NEET PYQ",
    prompt: "Three capacitors each of capacitance C = 4 μF are connected such that two are connected in parallel, and this parallel combination is connected in series with the third. The equivalent capacitance of the network is:",
    options: ["8/3 μF", "6 μF", "12 μF", "4/3 μF"],
    correctAnswer: "A",
    solutionSteps: [
      "Parallel combination of two capacitors: C_p = 4 μF + 4 μF = 8 μF.",
      "Now C_p is in series with the third capacitor (4 μF):",
      "1/C_eq = 1/8 + 1/4 = 3/8 => C_eq = 8/3 μF."
    ],
    hinglishMentorNote: "Parallel mein direct add hota hai (4+4=8), aur series mein product/sum: (8×4)/(8+4) = 32/12 = 8/3 μF!",
    shortcutTrick: "C_eq = (8 × 4) / (8 + 4) = 32/12 = 8/3 μF."
  },
  28: {
    qNum: 28,
    subject: "Physics",
    section: "A",
    chapterName: "Moving Charges and Magnetism",
    yearTag: "NEET PYQ",
    prompt: "A long straight wire carrying a steady current of 30 A is placed in an external uniform magnetic field of 4.0 × 10⁻⁴ T parallel to the direction of current. The magnitude of magnetic force per unit length acting on the wire is:",
    options: ["Zero", "1.2 × 10⁻² N/m", "2.4 × 10⁻² N/m", "6.0 × 10⁻³ N/m"],
    correctAnswer: "A",
    solutionSteps: [
      "Magnetic force on a current-carrying wire of length L in magnetic field B: F = I·L·B·sin(θ).",
      "Here, current is parallel to the magnetic field, so angle θ = 0°.",
      "Since sin(0°) = 0, the magnetic force F = 0, and F/L = 0."
    ],
    hinglishMentorNote: "Agar wire current magnetic field ke parallel ya anti-parallel ho, angle 0° ya 180° hota hai, sin(0)=0 hone se force hamesha zero hoti hai!",
    shortcutTrick: "θ = 0° => sin(0°) = 0 => F/L = 0."
  },
  35: {
    qNum: 35,
    subject: "Physics",
    section: "A",
    chapterName: "Wave Optics",
    yearTag: "NEET PYQ",
    prompt: "In Young's double slit experiment, if the distance between the two slits is halved and the distance between the slits and the screen is doubled, the fringe width β will become:",
    options: ["4 times the original value", "2 times the original value", "Halved", "Unchanged"],
    correctAnswer: "A",
    solutionSteps: [
      "Fringe width in YDSE is given by: β = λ·D / d.",
      "New parameters: d' = d/2 and D' = 2D.",
      "New fringe width: β' = λ·(2D) / (d/2) = 4·(λ·D / d) = 4·β."
    ],
    hinglishMentorNote: "β = λD/d. D ko double (×2) aur d ko aadha (/2) kiya, toh (2)/(1/2) = 4 guna ho jayegi!",
    shortcutTrick: "β' = 2 / 0.5 = 4× β."
  },
  52: {
    qNum: 52,
    subject: "Chemistry",
    section: "A",
    chapterName: "Structure of Atom",
    yearTag: "NEET PYQ",
    prompt: "The ratio of the radius of the first orbit (n = 1) to that of the second orbit (n = 2) in hydrogen atom according to Bohr model is:",
    options: ["1 : 4", "1 : 2", "1 : 8", "4 : 1"],
    correctAnswer: "A",
    solutionSteps: [
      "According to Bohr model, radius of nth orbit is given by: r_n = 0.529 × (n²/Z) Å.",
      "For hydrogen atom, Z = 1, so r_n ∝ n².",
      "r₁ / r₂ = (1)² / (2)² = 1/4 = 1 : 4."
    ],
    hinglishMentorNote: "Bohr radius n² ke directly proportional hota hai. n=1 aur n=2 ka ratio 1² : 2² = 1 : 4 hoga!",
    shortcutTrick: "r ∝ n² => r₁/r₂ = 1²/2² = 1/4."
  },
  54: {
    qNum: 54,
    subject: "Chemistry",
    section: "A",
    chapterName: "Chemical Bonding and Molecular Structure",
    yearTag: "NEET PYQ",
    prompt: "Which one of the following species has a bond order of 2.5 according to Molecular Orbital Theory?",
    options: ["O₂⁺", "N₂", "O₂", "O₂²⁻"],
    correctAnswer: "A",
    solutionSteps: [
      "Using MO electron count trick:",
      "14 e⁻ (N₂) => Bond order = 3.0.",
      "15 e⁻ (O₂⁺) => Bond order = 2.5.",
      "16 e⁻ (O₂) => Bond order = 2.0.",
      "18 e⁻ (O₂²⁻) => Bond order = 1.0.",
      "Thus, O₂⁺ has a bond order of 2.5."
    ],
    hinglishMentorNote: "NEET Ka Super Trick: 14 electrons pe bond order 3.0 hota hai. 1 electron badhne ya ghatne par 0.5 kam hota hai! O₂⁺ has 15 e⁻ => BO = 2.5!",
    shortcutTrick: "14 e⁻ = 3.0, 15 e⁻ = 2.5 (O₂⁺)."
  },
  67: {
    qNum: 67,
    subject: "Chemistry",
    section: "A",
    chapterName: "The d- and f-Block Elements",
    yearTag: "NEET PYQ",
    prompt: "Which of the following 3d transition series divalent metal ions possesses the highest spin-only magnetic moment?",
    options: ["Mn²⁺", "Fe²⁺", "Co²⁺", "Ni²⁺"],
    correctAnswer: "A",
    solutionSteps: [
      "Spin-only magnetic moment μ = √[n(n+2)] BM, where n is the number of unpaired electrons.",
      "Mn²⁺ (3d⁵): 5 unpaired electrons => μ = √[5(7)] = √35 ≈ 5.92 BM.",
      "Fe²⁺ (3d⁶): 4 unpaired electrons => μ = √24 ≈ 4.90 BM.",
      "Co²⁺ (3d⁷): 3 unpaired electrons => μ = √15 ≈ 3.87 BM.",
      "Ni²⁺ (3d⁸): 2 unpaired electrons => μ = √8 ≈ 2.83 BM.",
      "Hence, Mn²⁺ has the highest magnetic moment."
    ],
    hinglishMentorNote: "3d⁵ half-filled configuration mein maximum 5 unpaired electrons hote hain, isliye Mn²⁺ ka magnetic moment sabse high (5.92 BM) hota hai!",
    shortcutTrick: "n=5 unpaired e⁻ in Mn²⁺ => max μ = √35 = 5.92 BM."
  },
  70: {
    qNum: 70,
    subject: "Chemistry",
    section: "A",
    chapterName: "Coordination Compounds",
    yearTag: "NEET PYQ",
    prompt: "The coordination number and oxidation state of cobalt in the complex [Co(en)₂Cl₂]⁺ are respectively:",
    options: ["6 and +3", "4 and +3", "6 and +2", "4 and +2"],
    correctAnswer: "A",
    solutionSteps: [
      "Ethane-1,2-diamine ('en') is a bidentate neutral ligand (denticity = 2).",
      "Two 'en' ligands provide 2 × 2 = 4 donor atoms; two Cl⁻ ligands provide 2 donor atoms. Total coordination number = 4 + 2 = 6.",
      "Oxidation state: x + 2(0) + 2(-1) = +1 => x - 2 = +1 => x = +3.",
      "Thus, coordination number = 6 and oxidation state = +3."
    ],
    hinglishMentorNote: "'en' bidentate ligand hai, 2 'en' matlab 4 bonds + 2 Cl ke bonds = 6 coordination number (octahedral complex)!",
    shortcutTrick: "CN = 2(2) + 2(1) = 6. Oxidation: x - 2 = +1 => x = +3."
  },
  74: {
    qNum: 74,
    subject: "Chemistry",
    section: "A",
    chapterName: "Hydrocarbons",
    yearTag: "NEET PYQ",
    prompt: "The addition of HBr to propene in the presence of benzoyl peroxide (peroxide effect or Kharasch effect) yields predominantly:",
    options: ["1-bromopropane", "2-bromopropane", "1,2-dibromopropane", "2-bromopropene"],
    correctAnswer: "A",
    solutionSteps: [
      "In the presence of organic peroxides (like benzoyl peroxide), the addition of HBr to an unsymmetrical alkene proceeds via a free-radical mechanism.",
      "Br· radical attacks the less substituted terminal carbon of propene (CH₃-CH=CH₂) to generate the more stable secondary free radical (CH₃-ĊH-CH₂Br).",
      "Subsequent abstraction of hydrogen gives 1-bromopropane (anti-Markovnikov product)."
    ],
    hinglishMentorNote: "Peroxide effect sirf HBr ke case mein hota hai (HCl aur HI mein nahi)! Propene + HBr + Peroxide = 1-bromopropane (Anti-Markovnikov).",
    shortcutTrick: "HBr + Peroxide => Anti-Markovnikov => 1-bromopropane."
  },
  100: {
    qNum: 100,
    subject: "Chemistry",
    section: "B",
    chapterName: "Biomolecules",
    yearTag: "NEET PYQ",
    prompt: "Which one of the following nitrogenous bases is present in RNA but is completely ABSENT in DNA?",
    options: ["Uracil", "Thymine", "Cytosine", "Guanine"],
    correctAnswer: "A",
    solutionSteps: [
      "DNA contains four nitrogenous bases: Adenine (A), Guanine (G), Cytosine (C), and Thymine (T).",
      "RNA contains Adenine (A), Guanine (G), Cytosine (C), and Uracil (U).",
      "Thymine is 5-methyluracil and is unique to DNA, whereas Uracil replaces thymine in RNA."
    ],
    hinglishMentorNote: "RNA mein Thymine ki jagah Uracil hota hai! Dono pyrimidines hain, Thymine 5-methyluracil kehlata hai.",
    shortcutTrick: "RNA has Uracil; DNA has Thymine."
  },
  105: {
    qNum: 105,
    subject: "Botany",
    section: "A",
    chapterName: "Biological Classification",
    yearTag: "NEET PYQ",
    prompt: "Prions, the causative agents of Bovine Spongiform Encephalopathy (mad cow disease) and Cr-Jacob disease, are characterized by being composed exclusively of:",
    options: ["Abnormally folded infectious protein molecules", "Free circular RNA without protein coat", "Double stranded DNA with protein coat", "Nucleoprotein complexes"],
    correctAnswer: "A",
    solutionSteps: [
      "Prions are infectious agents composed solely of abnormally folded proteinaceous particles.",
      "They lack any genetic material (neither RNA nor DNA).",
      "Viroids, by contrast, consist only of free low molecular weight RNA without a protein coat."
    ],
    hinglishMentorNote: "Prions = Sirf abnormal folded Protein (no genetic material)! Viroids = Sirf free RNA (no protein). Ye distinction NEET mein bar bar aati hai!",
    shortcutTrick: "Prion = Proteinaceous infectious particle."
  },
  131: {
    qNum: 131,
    subject: "Botany",
    section: "A",
    chapterName: "Organisms and Populations",
    yearTag: "NEET PYQ",
    prompt: "The ecological interaction between sea anemone having stinging tentacles and clown fish living among them, where the fish gains protection while the sea anemone is neither harmed nor benefited, is an example of:",
    options: ["Commensalism (+, 0)", "Mutualism (+, +)", "Amensalism (-, 0)", "Parasitism (+, -)"],
    correctAnswer: "A",
    solutionSteps: [
      "Commensalism is an ecological interaction where one species benefits (+), while the other species remains neutral/unaffected (0).",
      "Clown fish gets protection from predators among stinging tentacles (+), while sea anemone derives no notable benefit or harm (0).",
      "Other classic NCERT examples: barnacles on whale back, orchid on mango branch, cattle egret and grazing cattle."
    ],
    hinglishMentorNote: "Ek ko faayda (+) aur doosre ko koi farak nahi (0) = Commensalism! NCERT ke 4 examples pakke yaad rakho: Clownfish + Sea anemone, Cattle egret + buffalo, Barnacles + whale, Orchid + mango.",
    shortcutTrick: "(+, 0) = Commensalism."
  },
  143: {
    qNum: 143,
    subject: "Botany",
    section: "B",
    chapterName: "Principles of Inheritance and Variation",
    yearTag: "NEET PYQ",
    prompt: "In genetics, a test cross is carried out primarily to:",
    options: ["Determine the genotype of a plant displaying a dominant phenotype", "Differentiate between two homozygous varieties", "Predict whether two genes are linked on the same chromosome", "Assess the number of alleles controlling a trait"],
    correctAnswer: "A",
    solutionSteps: [
      "A test cross is a cross between an individual showing a dominant phenotype (genotype unknown: TT or Tt) with a homozygous recessive individual (tt).",
      "If all progeny show the dominant trait, the unknown parent is homozygous dominant (TT).",
      "If the progeny show a 1:1 phenotypic ratio (dominant : recessive), the unknown parent is heterozygous (Tt)."
    ],
    hinglishMentorNote: "Test cross ka sole purpose hota hai dominant phenotype wale ka unknown genotype (pure TT ya hybrid Tt) pata lagana, recessive parent se cross karake!",
    shortcutTrick: "Test cross = Dominant phenotype × Homozygous recessive => finds unknown genotype."
  },
  151: {
    qNum: 151,
    subject: "Zoology",
    section: "A",
    chapterName: "Animal Kingdom",
    yearTag: "NEET PYQ",
    prompt: "Which one of the following animal phyla possesses bilateral symmetry in the larval stage, but exhibits pentamerous radial symmetry in the adult stage?",
    options: ["Echinodermata", "Arthropoda", "Mollusca", "Annelida"],
    correctAnswer: "A",
    solutionSteps: [
      "Members of Phylum Echinodermata (e.g., Asterias/starfish, Echinus/sea urchin) display a unique developmental transition:",
      "Larvae are free-swimming with bilateral symmetry.",
      "Adults are sessile or slow-moving with secondary pentamerous radial symmetry."
    ],
    hinglishMentorNote: "Echinoderms ka adult Radial hota hai par Larva Bilateral hota hai! Ye NCERT Animal Kingdom ki classic statement-based line hai.",
    shortcutTrick: "Adult Radial + Larva Bilateral = Echinodermata."
  },
  155: {
    qNum: 155,
    subject: "Zoology",
    section: "A",
    chapterName: "Structural Organisation in Animals",
    yearTag: "NEET PYQ",
    prompt: "The specialized type of cell junction in animal epithelial tissues that prevents substances from leaking across the tissue layer is the:",
    options: ["Tight junction", "Adhering junction", "Gap junction", "Desmosome"],
    correctAnswer: "A",
    solutionSteps: [
      "According to NCERT Structural Organisation in Animals:",
      "1. Tight junctions help stop substances from leaking across a tissue.",
      "2. Adhering junctions perform cementing to keep neighbouring cells together.",
      "3. Gap junctions facilitate cells to communicate with each other by connecting the cytoplasm for rapid ion/small molecule transfer."
    ],
    hinglishMentorNote: "Leakage rokna = Tight junction! Cementing karna = Adhering junction! Communication/ion exchange = Gap junction!",
    shortcutTrick: "Prevent leak = Tight junction."
  },
  161: {
    qNum: 161,
    subject: "Zoology",
    section: "A",
    chapterName: "Excretory Products and their Elimination",
    yearTag: "NEET PYQ",
    prompt: "Renin is synthesized and secreted by the juxtaglomerular (JG) cells of the kidney in direct response to:",
    options: ["A fall in glomerular filtration rate (GFR) or renal blood pressure", "An increase in blood volume and atrial pressure", "Excessive hydration and high blood pressure", "Constriction of the systemic arteriole walls"],
    correctAnswer: "A",
    solutionSteps: [
      "When there is a fall in glomerular blood flow / glomerular blood pressure / GFR, JG cells are stimulated to release the enzyme Renin.",
      "Renin converts angiotensinogen in plasma to angiotensin I, and further to angiotensin II (a potent vasoconstrictor that also stimulates aldosterone secretion).",
      "This RAAS pathway restores blood pressure and GFR back to normal."
    ],
    hinglishMentorNote: "Jab bhi BP ya GFR girti hai, JG cells Renin release karte hain jo Angiotensinogen ko Angiotensin mein convert karke BP wapas badha deta hai!",
    shortcutTrick: "Fall in GFR / renal BP => JG cells release Renin."
  },
  162: {
    qNum: 162,
    subject: "Zoology",
    section: "A",
    chapterName: "Excretory Products and their Elimination",
    yearTag: "NEET PYQ",
    prompt: "Which specific segment of the human nephron is completely impermeable to water but allows active reabsorption of electrolytes?",
    options: ["Thick ascending limb of loop of Henle", "Thin descending limb of loop of Henle", "Proximal convoluted tubule (PCT)", "Distal convoluted tubule (DCT)"],
    correctAnswer: "A",
    solutionSteps: [
      "Loop of Henle consists of two distinct functional segments:",
      "1. Descending limb: Permeable to water, but almost impermeable to electrolytes.",
      "2. Ascending limb: Completely impermeable to water, but actively/passively reabsorbs electrolytes (NaCl).",
      "As filtrate ascends, it becomes progressively dilute (hypotonic)."
    ],
    hinglishMentorNote: "NCERT ki direct line: Descending limb is permeable to water (impermeable to salts), Ascending limb is IMPERMEABLE to water (permeable/active to salts)!",
    shortcutTrick: "Descending = Water OUT; Ascending = Salt OUT (Water impermeable)."
  },
  163: {
    qNum: 163,
    subject: "Zoology",
    section: "A",
    chapterName: "Locomotion and Movement",
    yearTag: "NEET PYQ",
    prompt: "During the resting state of a human skeletal muscle fiber, the active binding sites for myosin on the actin filaments are masked by:",
    options: ["Troponin subunit complex", "Myosin head", "Meromyosin", "Calcium ions"],
    correctAnswer: "A",
    solutionSteps: [
      "Each actin (thin) filament contains two 'F' actins, two tropomyosin filaments, and complex troponin distributed at regular intervals.",
      "In the resting state, a subunit of troponin masks the active binding sites for myosin on the actin filament.",
      "When Ca²⁺ binds to troponin C during stimulation, conformational change unmasks these active sites, allowing cross-bridge formation."
    ],
    hinglishMentorNote: "Resting state mein Troponin ka subunit actin ke binding site ko mask karke rakhta hai. Jab Ca²⁺ aake judta hai, tab site khulti hai!",
    shortcutTrick: "Resting muscle mask = Troponin."
  },
  181: {
    qNum: 181,
    subject: "Zoology",
    section: "B",
    chapterName: "Human Reproduction",
    yearTag: "NEET PYQ",
    prompt: "The interstitial cells (Leydig cells) located in the connective tissue spaces between seminiferous tubules are stimulated by Luteinizing Hormone (LH) to synthesize and secrete:",
    options: ["Androgens (principally testosterone)", "Estrogen", "Progesterone", "Follicle-stimulating hormone"],
    correctAnswer: "A",
    solutionSteps: [
      "In human males, Luteinizing Hormone (LH) acts on Leydig cells (interstitial cells) and stimulates them to synthesize and secrete testicular hormones called androgens (testosterone).",
      "FSH acts on Sertoli cells and stimulates secretion of factors that help in spermiogenesis."
    ],
    hinglishMentorNote: "LH acts on Leydig cells (L se L yaad rakho!) to secrete Androgens (Testosterone). FSH acts on Sertoli cells for spermiogenesis!",
    shortcutTrick: "LH => Leydig cells => Androgens/Testosterone."
  }
};

const full08 = require('./neet_set08_data.cjs');
const set08List = full08.SET_08_QUESTIONS;

let patchedCount = 0;
for (let i = 0; i < set08List.length; i++) {
  const qNum = set08List[i].qNum;
  if (replacements[qNum]) {
    const rep = replacements[qNum];
    set08List[i] = {
      id: set08List[i].id,
      bookletCode: "RP-NEET-08",
      qNum: qNum,
      subject: rep.subject,
      section: rep.section,
      chapterName: rep.chapterName,
      yearTag: rep.yearTag,
      prompt: rep.prompt,
      options: rep.options,
      correctAnswer: rep.correctAnswer,
      solutionSteps: rep.solutionSteps,
      hinglishMentorNote: rep.hinglishMentorNote,
      shortcutTrick: rep.shortcutTrick
    };
    patchedCount++;
  }
}

console.log(`Patched ${patchedCount} questions in Set 08 list.`);

const fileContent = `// RankPulse NEET 2026-27 Practice Set 08 Master Dataset (200 Questions)
// 100% Unique, Zero Repetitions, Strictly Aligned with Latest NMC Syllabus

const SET_08_QUESTIONS = ${JSON.stringify(set08List, null, 2)};

module.exports = { SET_08_QUESTIONS };
`;

fs.writeFileSync('./neet_set08_data.cjs', fileContent, 'utf-8');
console.log('Successfully updated neet_set08_data.cjs!');
