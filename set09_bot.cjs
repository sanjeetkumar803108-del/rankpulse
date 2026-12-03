// Set 09 Botany Questions (Q101 to Q150)
// Booklet Code: RP-NEET-09
// 35 Section A (Q101-Q135) + 15 Section B (Q136-Q150)

const BOTANY_QUESTIONS = [
  // SECTION A: Q101 - Q135
  {
    qNum: 101,
    subject: "Botany",
    section: "A",
    chapterName: "Cell: The Unit of Life",
    yearTag: "NEET PYQ",
    prompt: "The single semi-permeable membrane that bounds the central vacuole in a plant cell, facilitating the transport of a number of ions against concentration gradients into the vacuole, is known as the:",
    options: ["Tonoplast", "Plasmalemma", "Peribacteroid membrane", "Mesosome"],
    correctAnswer: "A",
    solutionSteps: [
      "In plant cells, the vacuole can occupy up to 90% of the volume of the cell.",
      "The vacuole is bound by a single membrane called the tonoplast.",
      "The tonoplast actively transports ions and other materials into the vacuole against concentration gradients, making their concentration significantly higher in the vacuole than in the cytoplasm."
    ],
    hinglishMentorNote: "Plant cell ke vacuole ki single membrane ko Tonoplast kehte hain! Ye ions ko concentration gradient ke against andar bhejta hai.",
    shortcutTrick: "Vacuolar membrane = Tonoplast."
  },
  {
    qNum: 102,
    subject: "Botany",
    section: "A",
    chapterName: "Cell Cycle and Cell Division",
    yearTag: "NEET PYQ",
    prompt: "During mitotic cell division, the morphology, number, and size of individual chromosomes can be most clearly observed and studied at which stage?",
    options: ["Metaphase", "Prophase", "Anaphase", "Telophase"],
    correctAnswer: "A",
    solutionSteps: [
      "At metaphase, condensation of chromosomes is completed and they can be clearly observed under the microscope.",
      "Chromosomes line up along the equatorial plate (metaphase plate) with their kinetochores facing opposite poles.",
      "Hence, metaphase is the best stage to count and study the morphology and structure of chromosomes."
    ],
    hinglishMentorNote: "Chromosome ki morphology, size aur number study karne ke liye best stage METAPHASE hoti hai! Anaphase shape (V, L, J, I) study karne ke liye best hoti hai.",
    shortcutTrick: "Chromosome morphology study = Metaphase."
  },
  {
    qNum: 103,
    subject: "Botany",
    section: "A",
    chapterName: "Biological Classification",
    yearTag: "NEET PYQ",
    prompt: "Diatomaceous earth, which is commercially used in polishing and filtration of oils and syrups, is formed primarily by the indestructible cell walls of diatoms containing:",
    options: ["Silica embedded in overlapping pectin valves", "Calcium carbonate crystals", "Cellulose and lignin", "Chitinous exoskeleton"],
    correctAnswer: "A",
    solutionSteps: [
      "Diatoms (Chrysophytes) have cell walls forming two thin overlapping shells that fit together like a soap box.",
      "The cell walls are embedded with silica, making them indestructible.",
      "Over billions of years, accumulated cell wall deposits form 'diatomaceous earth', which is gritty and widely used in polishing and filtration of oils and syrups."
    ],
    hinglishMentorNote: "Diatoms ki cell wall mein Silica hota hai jo kabhi destroy nahi hota. Unke billions of years ke deposit ko Diatomaceous earth kehte hain!",
    shortcutTrick: "Diatom cell walls = Indestructible Silica (Diatomaceous earth)."
  },
  {
    qNum: 104,
    subject: "Botany",
    section: "A",
    chapterName: "Plant Kingdom",
    yearTag: "NEET PYQ",
    prompt: "In which of the following pteridophyte genera is heterospory (production of two distinct types of spores: microspores and megaspores) observed as an evolutionary precursor to the seed habit?",
    options: ["Selaginella and Salvinia", "Dryopteris and Pteris", "Lycopodium and Equisetum", "Adiantum and Psilotum"],
    correctAnswer: "A",
    solutionSteps: [
      "Most pteridophytes produce similar spores (homosporous).",
      "Genera like Selaginella and Salvinia produce two kinds of spores: large megaspores and small microspores (heterosporous).",
      "Megaspores germinate into female gametophytes retained on the parent sporophyte, representing an important precursor step towards the evolution of the seed habit."
    ],
    hinglishMentorNote: "Heterosporous Pteridophytes ka NCERT pair pakka yaad rakho: Selaginella aur Salvinia! Ye seed habit ka precursor step hai.",
    shortcutTrick: "Heterospory in pteridophytes = Selaginella & Salvinia."
  },
  {
    qNum: 105,
    subject: "Botany",
    section: "A",
    chapterName: "Morphology of Flowering Plants",
    yearTag: "NEET PYQ",
    prompt: "In Australian acacia, the petiole expands, turns green, and performs the function of photosynthesis because the normal lamina is short-lived. This modified leaf structure is called a:",
    options: ["Phyllode", "Cladode", "Phylloclade", "Staminode"],
    correctAnswer: "A",
    solutionSteps: [
      "In Australian acacia, the leaves are small and short-lived.",
      "The petioles in these plants expand, become green, and synthesize food by photosynthesis.",
      "Such a green, expanded, photosynthetic petiole is termed a phyllode.",
      "Phylloclade is a modified green stem seen in Opuntia and Euphorbia."
    ],
    hinglishMentorNote: "Australian acacia mein petiole green aur broad hoke photosynthesis karta hai, isko Phyllode kehte hain! Opuntia ka green stem Phylloclade hota hai.",
    shortcutTrick: "Modified photosynthetic petiole in Acacia = Phyllode."
  },
  {
    qNum: 106,
    subject: "Botany",
    section: "A",
    chapterName: "Anatomy of Flowering Plants",
    yearTag: "NEET PYQ",
    prompt: "The tangential as well as radial walls of the endodermal cells in plant roots possess an impermeable waxy deposition of suberin known as:",
    options: ["Casparian strips", "Bulliform cells", "Tyloses", "Phelloderm"],
    correctAnswer: "A",
    solutionSteps: [
      "The endodermis is the innermost layer of the root cortex.",
      "Its cells are barrel-shaped and lack intercellular spaces.",
      "The tangential and radial walls have a deposition of water-impermeable, waxy material suberin in the form of Casparian strips.",
      "This forces water and minerals from the apoplast pathway into the symplast pathway."
    ],
    hinglishMentorNote: "Root endodermis ke Casparian strips suberin ke bane hote hain jo water-impermeable hote hain aur water ko symplastic pathway lene par majboor karte hain!",
    shortcutTrick: "Root endodermis waxy strip = Suberin (Casparian strips)."
  },
  {
    qNum: 107,
    subject: "Botany",
    section: "A",
    chapterName: "Photosynthesis in Higher Plants",
    yearTag: "NEET PYQ",
    prompt: "In cyclic photophosphorylation occurring in stroma lamellae membranes, the excited electron from reaction centre P700 cycles back via an electron transport chain, resulting exclusively in the synthesis of:",
    options: ["ATP only (without NADPH or oxygen)", "ATP and NADPH", "NADPH only", "ATP, NADPH, and oxygen"],
    correctAnswer: "A",
    solutionSteps: [
      "Cyclic photophosphorylation occurs in the stroma lamellae membranes which lack Photosystem II as well as NADP reductase enzyme.",
      "The excited electron from PS I (P700) passes through electron carriers and falls back to PS I.",
      "The proton gradient generated across the membrane drives ATP synthesis via CF₀-CF₁ ATP synthase.",
      "Neither NADPH nor O₂ is produced during cyclic electron flow."
    ],
    hinglishMentorNote: "Cyclic Photophosphorylation sirf Stroma Lamellae mein hoti hai kyunki wahan PS II aur NADP reductase dono absent hote hain. Isme SIRF ATP banta hai (no NADPH, no O₂)!",
    shortcutTrick: "Cyclic photophosphorylation = ATP only."
  },
  {
    qNum: 108,
    subject: "Botany",
    section: "A",
    chapterName: "Respiration in Plants",
    yearTag: "NEET PYQ",
    prompt: "During aerobic cellular respiration in the eukaryotic mitochondrial matrix, the conversion of pyruvate into acetyl-CoA (link reaction) is catalyzed by:",
    options: ["Pyruvate dehydrogenase complex", "Pyruvate kinase", "Citrate synthase", "Phosphofructokinase"],
    correctAnswer: "A",
    solutionSteps: [
      "Pyruvate generated in cytoplasm by glycolysis enters the mitochondrial matrix.",
      "It undergoes oxidative decarboxylation catalyzed by a multi-enzyme complex called Pyruvate Dehydrogenase (requiring Mg²⁺, NAD⁺, and CoA):",
      "Pyruvate + CoA + NAD⁺ → Acetyl-CoA + CO₂ + NADH + H⁺."
    ],
    hinglishMentorNote: "Glycolysis aur Krebs cycle ke beech ki link reaction: Pyruvate Dehydrogenase enzyme complex pyruvate ko Acetyl-CoA + CO₂ + NADH mein badalta hai!",
    shortcutTrick: "Link reaction: Pyruvate → Acetyl-CoA via Pyruvate dehydrogenase."
  },
  {
    qNum: 109,
    subject: "Botany",
    section: "A",
    chapterName: "Plant Growth and Development",
    yearTag: "NEET PYQ",
    prompt: "Which phytohormone is commonly termed the 'stress hormone' in plants because it stimulates rapid closure of stomata during severe drought conditions?",
    options: ["Abscisic acid (ABA)", "Auxin (IAA)", "Gibberellic acid (GA₃)", "Zeatin (Cytokinin)"],
    correctAnswer: "A",
    solutionSteps: [
      "Abscisic acid (ABA) plays an important role in plant responses to abiotic stress and water deficits.",
      "During drought, ABA concentration increases in leaves, triggering an efflux of K⁺ ions from guard cells and causing rapid stomatal closure to minimize transpirational water loss.",
      "Hence, ABA is widely known as the stress hormone."
    ],
    hinglishMentorNote: "Stress Hormone = Abscisic Acid (ABA)! Paani ki kami mein stomata turant band karwata hai taaki transpirational water loss na ho.",
    shortcutTrick: "Stress hormone / Stomatal closure = Abscisic acid (ABA)."
  },
  {
    qNum: 110,
    subject: "Botany",
    section: "A",
    chapterName: "Sexual Reproduction in Flowering Plants",
    yearTag: "NEET PYQ",
    prompt: "In angiosperms, a typical mature female gametophyte (embryo sac) at the time of fertilization consists of:",
    options: ["7 cells and 8 nuclei", "8 cells and 8 nuclei", "8 cells and 7 nuclei", "7 cells and 7 nuclei"],
    correctAnswer: "A",
    solutionSteps: [
      "Development of the monosporic embryo sac involves three successive mitotic nuclear divisions resulting in 8 free nuclei.",
      "Wall formation creates 3 antipodal cells at chalazal end, an egg apparatus (1 egg cell + 2 synergids) at micropylar end, and a large central cell containing 2 polar nuclei.",
      "Hence, a mature angiosperm embryo sac is 7-celled and 8-nucleate."
    ],
    hinglishMentorNote: "Polygonium type embryo sac: 3 antipodals + 3 egg apparatus cells + 1 central cell = 7 cells, par central cell mein 2 polar nuclei hote hain toh total 8 nuclei!",
    shortcutTrick: "Mature angiosperm embryo sac = 7-celled, 8-nucleate."
  },
  {
    qNum: 111,
    subject: "Botany",
    section: "A",
    chapterName: "Principles of Inheritance and Variation",
    yearTag: "NEET PYQ",
    prompt: "When a true-breeding red-flowered Antirrhinum majus (snapdragon) is crossed with a true-breeding white-flowered plant, all F₁ offspring produce pink flowers. This phenomenon demonstrates:",
    options: ["Incomplete dominance", "Codominance", "Complete dominance", "Epistasis"],
    correctAnswer: "A",
    solutionSteps: [
      "In snapdragon (Antirrhinum majus) and Mirabilis jalapa, flower colour is governed by a single pair of alleles displaying incomplete dominance.",
      "Crossing red (RR) with white (rr) yields all pink heterozygous plants (Rr) in F₁.",
      "Selfing F₁ gives a phenotypic and genotypic ratio of 1 Red : 2 Pink : 1 White (1:2:1), proving that alleles do not blend permanently but incomplete dominance yields an intermediate phenotype."
    ],
    hinglishMentorNote: "Snapdragon (Antirrhinum majus) mein Red × White = Pink (Rr)! Ye Incomplete Dominance ka NCERT benchmark example hai jisme phenotypic ratio 1:2:1 hota hai.",
    shortcutTrick: "Snapdragon pink flower = Incomplete dominance (1:2:1)."
  },
  {
    qNum: 112,
    subject: "Botany",
    section: "A",
    chapterName: "Molecular Basis of Inheritance",
    yearTag: "NEET PYQ",
    prompt: "During discontinuous DNA synthesis on the lagging strand, short segments called Okazaki fragments are joined together into a continuous strand by the enzyme:",
    options: ["DNA ligase", "DNA polymerase I", "DNA helicase", "RNA primase"],
    correctAnswer: "A",
    solutionSteps: [
      "Because DNA polymerase synthesizes only in the 5' → 3' direction, the lagging template (5' → 3' polarity) is replicated discontinuously as short Okazaki fragments.",
      "After RNA primers are removed and replaced with deoxynucleotides by DNA polymerase I, the phosphodiester nicks between adjacent fragments are sealed by DNA ligase.",
      "Hence, DNA ligase acts as the molecular glue."
    ],
    hinglishMentorNote: "Okazaki fragments lagging strand pe bante hain aur inko jodne ka kaam 'molecular glue' yani DNA Ligase enzyme karta hai!",
    shortcutTrick: "Joining Okazaki fragments = DNA ligase."
  },
  {
    qNum: 113,
    subject: "Botany",
    section: "A",
    chapterName: "Biotechnology: Principles and Processes",
    yearTag: "NEET PYQ",
    prompt: "The specific DNA recognition sequence cleaved by the restriction endonuclease EcoRI is:",
    options: ["5'-GAATTC-3'", "5'-AAGCTT-3'", "5'-GGATCC-3'", "5'-CTCGAG-3'"],
    correctAnswer: "A",
    solutionSteps: [
      "Restriction endonuclease EcoRI was isolated from Escherichia coli RY13.",
      "It recognizes the specific palindromic hexanucleotide sequence: 5'-GAATTC-3' on one strand and 3'-CTTAAG-5' on the complementary strand.",
      "It cleaves between G and A on both strands, leaving single-stranded sticky ends: 5'-G | AATTC-3'."
    ],
    hinglishMentorNote: "EcoRI ka palindromic sequence: 5'-G A A T T C-3'! G aur A ke beech mein cut karta hai aur sticky ends chhodta hai.",
    shortcutTrick: "EcoRI palindromic sequence = 5'-GAATTC-3'."
  },
  {
    qNum: 114,
    subject: "Botany",
    section: "A",
    chapterName: "Biotechnology and Its Applications",
    yearTag: "NEET PYQ",
    prompt: "The crystalline protein protoxin produced by Bacillus thuringiensis (Bt toxin) does not kill the bacterium itself because:",
    options: ["The toxin exists as an inactive protoxin within the bacterium", "The bacterium has a protective thick chitin wall", "The bacterium produces an antibody against the toxin", "The toxin is destroyed by bacterial lysosomes"],
    correctAnswer: "A",
    solutionSteps: [
      "Bacillus thuringiensis forms protein crystals during a particular phase of their growth containing insecticidal crystal proteins (Cry proteins).",
      "The toxin exists in an inactive precursor form (protoxin) in the bacterium and is completely harmless to it.",
      "When an insect ingests the protoxin, the alkaline pH of the insect gut solubilizes the crystals and converts them into the active toxin.",
      "The active toxin binds to midgut epithelial cells, creating pores that cause cell lysis and death."
    ],
    hinglishMentorNote: "Bt toxin bacterium ke andar INACTIVE protoxin ke roop mein rehta hai. Jab insect isko khata hai, tab insect gut ke alkaline pH mein ye active hota hai!",
    shortcutTrick: "Bt bacterium safe because toxin is inactive protoxin."
  },
  {
    qNum: 115,
    subject: "Botany",
    section: "A",
    chapterName: "Organisms and Populations",
    yearTag: "NEET PYQ",
    prompt: "In a population showing logistic growth under limited environmental resources, the rate of population growth is represented by the differential equation:",
    options: ["dN/dt = rN · [(K - N) / K]", "dN/dt = rN", "dN/dt = rN · [(N - K) / K]", "dN/dt = r · [(K - N) / N]"],
    correctAnswer: "A",
    solutionSteps: [
      "In nature, resources are finite and limited, leading to competition.",
      "A population growing in a habitat with limited resources exhibits logistic growth (Verhulst-Pearl Logistic Growth).",
      "The equation is: dN/dt = rN · [(K - N) / K], where N = population density, r = intrinsic rate of natural increase, K = carrying capacity.",
      "The curve shows a sigmoid (S-shaped) pattern."
    ],
    hinglishMentorNote: "Logistic growth formula: dN/dt = rN(K - N)/K. Jab N = K ho jata hai, tab population growth rate zero ho jati hai (carrying capacity reached)!",
    shortcutTrick: "Logistic growth: dN/dt = rN · (K - N)/K."
  },
  {
    qNum: 116,
    subject: "Botany",
    section: "A",
    chapterName: "Ecosystem",
    yearTag: "NEET PYQ",
    prompt: "According to Lindeman's 10 percent law of energy transfer, what percentage of the energy available at one trophic level is transferred to the next higher trophic level?",
    options: ["10%", "1%", "50%", "20%"],
    correctAnswer: "A",
    solutionSteps: [
      "Raymond Lindeman (1942) proposed the 10% law of energy transfer.",
      "Only about 10% of the chemical energy captured at each trophic level is converted into biomass and available to the next trophic level.",
      "The remaining 90% is lost largely as metabolic heat during respiration, excretion, and bodily maintenance.",
      "Consequently, ecological pyramids of energy are always upright."
    ],
    hinglishMentorNote: "Har trophic level pe sirf 10% energy aage transfer hoti hai, baaki 90% heat ke roop mein waste ho jati hai! Isliye food chains 4-5 levels se lambi nahi ho sakti.",
    shortcutTrick: "Energy transfer across trophic levels = 10%."
  },
  {
    qNum: 117,
    subject: "Botany",
    section: "A",
    chapterName: "Biodiversity and Conservation",
    yearTag: "NEET PYQ",
    prompt: "The German naturalist and geographer Alexander von Humboldt observed that within a region, species richness increases with increasing explored area up to a limit, represented by the rectangular hyperbola equation:",
    options: ["log S = log C + Z log A", "log S = log Z + C log A", "log A = log C + Z log S", "S = C + Z · A"],
    correctAnswer: "A",
    solutionSteps: [
      "Alexander von Humboldt observed the species-area relationship during his explorations in South American jungles.",
      "On a logarithmic scale, the relationship is a straight line described by: log S = log C + Z log A.",
      "Here, S = species richness, A = area, Z = slope of the line (regression coefficient, typically 0.1 to 0.2), C = Y-intercept."
    ],
    hinglishMentorNote: "Species-Area relationship: log S = log C + Z log A (Alexander von Humboldt). Normal plot rectangular hyperbola hota hai aur log plot straight line!",
    shortcutTrick: "Species-Area: log S = log C + Z log A."
  },
  {
    qNum: 118,
    subject: "Botany",
    section: "A",
    chapterName: "Cell: The Unit of Life",
    yearTag: "NEET PYQ",
    prompt: "Ribosomes found in the cytoplasm of eukaryotic cells are 80S type, consisting of two subunits measuring:",
    options: ["60S and 40S", "50S and 30S", "60S and 30S", "50S and 40S"],
    correctAnswer: "A",
    solutionSteps: [
      "Eukaryotic cytoplasmic ribosomes are 80S (where S is Svedberg unit, sedimentation coefficient).",
      "They consist of two unequal subunits: a large 60S subunit and a small 40S subunit.",
      "Prokaryotic ribosomes are 70S, composed of a large 50S subunit and a small 30S subunit."
    ],
    hinglishMentorNote: "Sedimentation non-additive hota hai! Eukaryotic 80S = 60S + 40S. Prokaryotic 70S = 50S + 30S. Yaad rakhne ka direct funda!",
    shortcutTrick: "80S eukaryotic ribosome = 60S + 40S."
  },
  {
    qNum: 119,
    subject: "Botany",
    section: "A",
    chapterName: "Cell Cycle and Cell Division",
    yearTag: "NEET PYQ",
    prompt: "During which phase of the eukaryotic cell cycle does DNA replication and duplication of the centrosome take place?",
    options: ["S phase (Synthesis phase)", "G₁ phase", "G₂ phase", "M phase"],
    correctAnswer: "A",
    solutionSteps: [
      "During the S phase (Synthesis phase) of interphase, DNA replication takes place in the nucleus, doubling the amount of DNA from 2C to 4C (chromosome number remains 2n).",
      "Simultaneously in the cytoplasm of animal cells, duplication of the centriole/centrosome begins.",
      "G₁ and G₂ phases involve protein and RNA synthesis."
    ],
    hinglishMentorNote: "DNA replication aur centrosome duplication dono S phase (Synthesis phase) mein hote hain! Chromosome number 2n hi rehta hai par DNA content double ho jata hai.",
    shortcutTrick: "DNA & centrosome replication = S phase."
  },
  {
    qNum: 120,
    subject: "Botany",
    section: "A",
    chapterName: "Biological Classification",
    yearTag: "NEET PYQ",
    prompt: "The symbiotic association between a fungus and the roots of higher gymnosperms (such as Pinus), which facilitates phosphorus absorption, is called:",
    options: ["Mycorrhiza", "Lichen", "Coralloid root", "Root nodule"],
    correctAnswer: "A",
    solutionSteps: [
      "Mycorrhiza is a mutualistic symbiotic association between a fungal mycelium and the roots of higher plants like Pinus.",
      "The fungus absorbs essential nutrients, particularly phosphorus, from the soil and transfers them to the plant.",
      "In return, the plant provides carbohydrates and vitamins to the fungus.",
      "Pinus seeds cannot germinate and establish without the presence of mycorrhizae."
    ],
    hinglishMentorNote: "Pinus roots + Fungus = Mycorrhiza! Phosphorus absorption ke liye obligate association hoti hai. Cycas roots + Cyanobacteria = Coralloid roots.",
    shortcutTrick: "Fungus + Higher plant roots = Mycorrhiza."
  },
  {
    qNum: 121,
    subject: "Botany",
    section: "A",
    chapterName: "Plant Kingdom",
    yearTag: "NEET PYQ",
    prompt: "Floridean starch, which has a structural similarity to amylopectin and glycogen, is the characteristic stored food material of which algal class?",
    options: ["Rhodophyceae (Red algae)", "Phaeophyceae (Brown algae)", "Chlorophyceae (Green algae)", "Xanthophyceae (Yellow-green algae)"],
    correctAnswer: "A",
    solutionSteps: [
      "Rhodophyceae (red algae) store food reserves in the form of floridean starch.",
      "The structure of floridean starch is very similar to amylopectin and glycogen in having α-1,4-glycosidic linkages with frequent α-1,6 branches.",
      "Phaeophyceae store laminarin and mannitol; Chlorophyceae store starch."
    ],
    hinglishMentorNote: "Algae stored food chart: Red algae (Rhodophyceae) = Floridean starch! Brown algae = Laminarin & Mannitol! Green algae = Starch!",
    shortcutTrick: "Floridean starch = Rhodophyceae (Red algae)."
  },
  {
    qNum: 122,
    subject: "Botany",
    section: "A",
    chapterName: "Morphology of Flowering Plants",
    yearTag: "NEET PYQ",
    prompt: "In a pea flower, the five petals are arranged such that a large upper standard petal overlaps two lateral wing petals, which in turn overlap two small anterior keel petals. This aestivation is known as:",
    options: ["Vexillary (papilionaceous)", "Valvate", "Twisted", "Imbricate"],
    correctAnswer: "A",
    solutionSteps: [
      "In members of Fabaceae (e.g., pea, bean), there are five petals arranged in vexillary aestivation (1 standard + 2 wings + 2 keels).",
      "The largest posterior petal is the standard (vexillum).",
      "It overlaps the two lateral wings (alae), which in turn overlap the two smallest anterior petals united to form the keel (carina)."
    ],
    hinglishMentorNote: "Pea flower ki 1 + 2 + (2) petal arrangement ko Vexillary (ya Papilionaceous) aestivation bolte hain: 1 Standard, 2 Wings, 2 Keels!",
    shortcutTrick: "Pea/Bean flower aestivation = Vexillary (Papilionaceous)."
  },
  {
    qNum: 123,
    subject: "Botany",
    section: "A",
    chapterName: "Anatomy of Flowering Plants",
    yearTag: "NEET PYQ",
    prompt: "In a dicotyledonous stem, vascular bundles are arranged in a ring and are described as:",
    options: ["Conjoint, collateral, and open (with cambium)", "Conjoint, collateral, and closed", "Radial and open", "Bicollateral and closed"],
    correctAnswer: "A",
    solutionSteps: [
      "In dicot stems, vascular bundles are arranged in a ring (characteristic diagnostic feature).",
      "Each bundle has xylem and phloem on the same radius (conjoint, collateral).",
      "A strip of intrafascicular cambium is present between xylem and phloem, enabling secondary growth, so the bundle is described as 'open'."
    ],
    hinglishMentorNote: "Dicot stem vascular bundle: Ring arrangement, Conjoint, Collateral, aur Cambium hone ki wajah se OPEN! Monocot stem mein closed hote hain.",
    shortcutTrick: "Dicot stem = Conjoint, Collateral, Open."
  },
  {
    qNum: 124,
    subject: "Botany",
    section: "A",
    chapterName: "Photosynthesis in Higher Plants",
    yearTag: "NEET PYQ",
    prompt: "In C₄ plants, the primary carbon dioxide (CO₂) fixation enzyme PEP carboxylase (PEPcase) is localized specifically in the:",
    options: ["Mesophyll cells", "Bundle sheath cells", "Epidermal cells", "Guard cells"],
    correctAnswer: "A",
    solutionSteps: [
      "In C₄ plants (e.g., maize, sugarcane), Kranz anatomy provides spatial separation of carboxylation steps.",
      "Initial CO₂ fixation occurs in mesophyll cells where PEPcase fixes atmospheric CO₂ (as HCO₃⁻) into 4-carbon oxaloacetic acid (OAA).",
      "RuBisCO and the Calvin cycle are restricted exclusively to bundle sheath cells where CO₂ concentration is kept high to avoid photorespiration."
    ],
    hinglishMentorNote: "C₄ Plants Division of Labor: PEPcase Mesophyll cells mein rehta hai (no RuBisCO there), jabki RuBisCO sirf Bundle Sheath cells mein hota hai!",
    shortcutTrick: "C₄ plant PEPcase = Mesophyll cells; RuBisCO = Bundle sheath cells."
  },
  {
    qNum: 125,
    subject: "Botany",
    section: "A",
    chapterName: "Respiration in Plants",
    yearTag: "NEET PYQ",
    prompt: "What is the net gain of ATP molecules produced directly by substrate-level phosphorylation during the complete glycolysis of one molecule of glucose?",
    options: ["2 ATP", "4 ATP", "8 ATP", "36 ATP"],
    correctAnswer: "A",
    solutionSteps: [
      "During glycolysis (EMP pathway) of one glucose molecule:",
      "2 ATP molecules are consumed in preparatory phase (phosphorylation of glucose and fructose-6-phosphate).",
      "4 ATP molecules are produced by substrate-level phosphorylation (2 in 1,3-BPGA → 3-PGA and 2 in PEP → Pyruvate).",
      "Net gain by substrate-level phosphorylation = 4 - 2 = 2 ATP."
    ],
    hinglishMentorNote: "Substrate level phosphorylation se total 4 ATP bante hain aur 2 ATP kharch hote hain, isliye Glycolysis ka net direct ATP gain = 2 ATP hota hai!",
    shortcutTrick: "Net ATP from glycolysis directly = 4 - 2 = 2 ATP."
  },
  {
    qNum: 126,
    subject: "Botany",
    section: "A",
    chapterName: "Plant Growth and Development",
    yearTag: "NEET PYQ",
    prompt: "Removal of shoot tips (decapitation) is widely practiced in tea plantations and hedge-making to promote bushy growth because it removes the source of:",
    options: ["Auxin, thereby overcoming apical dominance", "Cytokinin, promoting leaf abscission", "Gibberellin, preventing internode elongation", "Abscisic acid, stimulating seed germination"],
    correctAnswer: "A",
    solutionSteps: [
      "Apical buds produce auxin (IAA), which travels downward and suppresses the growth of lateral (axillary) buds (apical dominance).",
      "Decapitation (pruning of shoot tip) removes the primary source of auxin.",
      "Freed from apical dominance, lateral buds sprout under cytokinin influence, resulting in dense, bushy growth desired in tea gardens and hedges."
    ],
    hinglishMentorNote: "Tea gardens mein upar ki tip (decapitation) kaat dete hain taaki Auxin ka apical dominance khatam ho aur side ki branches khoob saari phooten!",
    shortcutTrick: "Decapitation removes Auxin => overcomes apical dominance => bushy growth."
  },
  {
    qNum: 127,
    subject: "Botany",
    section: "A",
    chapterName: "Sexual Reproduction in Flowering Plants",
    yearTag: "NEET PYQ",
    prompt: "The hard, highly sculptured outer protective wall of an angiosperm pollen grain (the exine) is composed of an exceptionally resistant organic substance known as:",
    options: ["Sporopollenin", "Cellulose", "Pectocellulose", "Callose"],
    correctAnswer: "A",
    solutionSteps: [
      "The outer layer of pollen wall is the exine, made of sporopollenin.",
      "Sporopollenin is one of the most resistant organic biological materials known.",
      "It withstands high temperatures, strong acids, and alkali; no known enzyme can degrade sporopollenin.",
      "Pollen grains are well-preserved as fossils because of the presence of sporopollenin."
    ],
    hinglishMentorNote: "Pollen grain ki exine SPOROPOLLENIN ki bani hoti hai, jisko koi bhi known enzyme degrade nahi kar sakta! Isliye pollen grains millions of years tak fossilize ho jate hain.",
    shortcutTrick: "Exine = Sporopollenin (most resistant organic material)."
  },
  {
    qNum: 128,
    subject: "Botany",
    section: "A",
    chapterName: "Principles of Inheritance and Variation",
    yearTag: "NEET PYQ",
    prompt: "In human ABO blood groups, alleles I^A and I^B are codominant because when present together in an individual (genotype I^A I^B):",
    options: ["Both types of sugar polymers (A and B antigens) are expressed simultaneously on red blood cells", "Only antigen A is expressed", "An intermediate hybrid antigen is synthesized", "Neither antigen A nor antigen B is expressed"],
    correctAnswer: "A",
    solutionSteps: [
      "Allele I^A produces A-type sugar polymer; allele I^B produces B-type sugar polymer; allele i produces no sugar.",
      "In an individual with genotype I^A I^B, both alleles express their specific sugar antigens equally and independently on the erythrocyte plasma membrane.",
      "Because both alleles are simultaneously expressed without dominance or blending, this is the classic example of codominance."
    ],
    hinglishMentorNote: "AB blood group codominance ka best example hai: I^A aur I^B dono sath mein aane par A aur B dono antigens barabar express karte hain!",
    shortcutTrick: "I^A I^B genotype = Codominance (both antigens expressed)."
  },
  {
    qNum: 129,
    subject: "Botany",
    section: "A",
    chapterName: "Molecular Basis of Inheritance",
    yearTag: "NEET PYQ",
    prompt: "In the lac operon of Escherichia coli, the repressor protein synthesized constitutively by the i gene binds to which specific regulatory site to prevent transcription?",
    options: ["Operator gene", "Promoter gene", "Structural gene Z", "Terminator site"],
    correctAnswer: "A",
    solutionSteps: [
      "The lac operon consists of a regulator gene (i), promoter (p), operator (o), and structural genes (z, y, a).",
      "The i gene synthesizes the lac repressor protein continuously.",
      "In the absence of lactose (inducer), the repressor binds tightly to the operator region (lac O).",
      "This physically blocks RNA polymerase from transcribing the structural genes."
    ],
    hinglishMentorNote: "Lac Operon: Repressor protein jakar OPERATOR region par bind karta hai aur RNA polymerase ko aage badhne se rok deta hai! Lactose aane par repressor inactivates.",
    shortcutTrick: "Lac repressor binds to Operator gene."
  },
  {
    qNum: 130,
    subject: "Botany",
    section: "A",
    chapterName: "Biotechnology: Principles and Processes",
    yearTag: "NEET PYQ",
    prompt: "In agarose gel electrophoresis, the separated DNA fragments can be visualized only after staining with which specific compound followed by exposure to UV radiation?",
    options: ["Ethidium bromide", "Methylene blue", "Bromophenol blue", "Acetocarmine"],
    correctAnswer: "A",
    solutionSteps: [
      "The separated DNA fragments cannot be seen directly in visible light without staining.",
      "DNA is stained with ethidium bromide (EtBr), an intercalating fluorescent dye.",
      "Upon exposure to ultraviolet (UV) radiation, the DNA bands appear as bright orange-coloured bands.",
      "The bands are subsequently excised and extracted in a process called elution."
    ],
    hinglishMentorNote: "Agarose gel mein DNA fragments dekhne ke liye Ethidium Bromide se stain karte hain aur UV light mein dekhte hain, jisse bright ORANGE bands dikhte hain!",
    shortcutTrick: "DNA visualization in gel = Ethidium bromide + UV light (Bright orange bands)."
  },
  {
    qNum: 131,
    subject: "Botany",
    section: "A",
    chapterName: "Biotechnology and Its Applications",
    yearTag: "NEET PYQ",
    prompt: "The technique of RNA interference (RNAi) used to confer resistance against the nematode parasite Meloidogyne incognita in tobacco roots involves silencing of specific mRNA using:",
    options: ["Complementary double-stranded RNA (dsRNA)", "Single-stranded DNA probes", "Restriction endonucleases", "Antisense proteins"],
    correctAnswer: "A",
    solutionSteps: [
      "RNA interference (RNAi) is a natural cellular defense mechanism found in all eukaryotic organisms.",
      "Using Agrobacterium vectors, nematode-specific genes were introduced into the host tobacco plant such that both sense and antisense RNA were produced.",
      "These two complementary strands formed double-stranded RNA (dsRNA), which initiated RNAi and cleaved the parasite's mRNA, silencing vital protein expression."
    ],
    hinglishMentorNote: "RNA interference (RNAi) technique tobacco plant mein Meloidogyne incognita nematode ko rokne ke liye double-stranded RNA (dsRNA) se mRNA ko silence karti hai!",
    shortcutTrick: "RNAi silencing = Complementary dsRNA."
  },
  {
    qNum: 132,
    subject: "Botany",
    section: "A",
    chapterName: "Organisms and Populations",
    yearTag: "NEET PYQ",
    prompt: "The association between epiphytic orchids growing on the branches of a mango tree is an example of:",
    options: ["Commensalism", "Mutualism", "Parasitism", "Amensalism"],
    correctAnswer: "A",
    solutionSteps: [
      "An epiphytic orchid uses the mango tree branch only for mechanical support and space to receive sunlight.",
      "The orchid derives benefit (+), while the mango tree is neither harmed nor benefited (0).",
      "Hence, this (+, 0) interaction is classified as commensalism."
    ],
    hinglishMentorNote: "Orchid on mango tree branch: Orchid ko support milta hai (+), par mango tree ko na koi faayda na nuksan (0). This is Commensalism (+, 0)!",
    shortcutTrick: "Orchid on mango tree = Commensalism (+, 0)."
  },
  {
    qNum: 133,
    subject: "Botany",
    section: "A",
    chapterName: "Ecosystem",
    yearTag: "NEET PYQ",
    prompt: "During primary ecological succession on a bare rock (xerarch succession), which organisms serve as the pioneer species?",
    options: ["Lichens", "Bryophytes (mosses)", "Annual grasses", "Shrubs"],
    correctAnswer: "A",
    solutionSteps: [
      "Primary succession on bare rock starts with pioneer species that can tolerate extreme desiccation.",
      "Crustose lichens are the pioneer species.",
      "They secrete organic acids that weather the rock into fine soil particles, paving the way for mosses, then grasses, shrubs, and ultimately a climax forest community."
    ],
    hinglishMentorNote: "Bare rock par sabse pehle Lichens aate hain (pioneers)! Wo acids secrete karke rock ko dissolve karke soil banate hain.",
    shortcutTrick: "Xerarch pioneer species = Lichens."
  },
  {
    qNum: 134,
    subject: "Botany",
    section: "A",
    chapterName: "Biodiversity and Conservation",
    yearTag: "NEET PYQ",
    prompt: "Which of the following vast tropical rainforest ecosystems is metaphorically called the 'Lungs of the Planet Earth' because of its immense oxygen production and carbon assimilation?",
    options: ["Amazon rainforest in South America", "Congo rainforest in Africa", "Sundarbans in India and Bangladesh", "Taiga forest in Eurasia"],
    correctAnswer: "A",
    solutionSteps: [
      "The Amazon rainforest in South America is the largest tropical rainforest on Earth, harbouring millions of plant, animal, and insect species.",
      "Because of its gigantic photosynthetic canopy area, it assimilates enormous quantities of atmospheric CO₂ and contributes approximately 20% of Earth's total atmospheric oxygen.",
      "Hence, it is universally designated as the 'Lungs of the Planet Earth'."
    ],
    hinglishMentorNote: "'Lungs of the Planet Earth' South America ke Amazon Rainforest ko bolte hain! Ye earth ki lagbhag 20% oxygen produce karta hai.",
    shortcutTrick: "Lungs of the planet Earth = Amazon rainforest."
  },
  {
    qNum: 135,
    subject: "Botany",
    section: "A",
    chapterName: "Cell: The Unit of Life",
    yearTag: "NEET PYQ",
    prompt: "The site of synthesis of ribosomal RNA (rRNA) and assembly of ribosomal subunits inside the eukaryotic nucleus is the:",
    options: ["Nucleolus", "Nuclear lamina", "Kinetochore", "Centrosome"],
    correctAnswer: "A",
    solutionSteps: [
      "The nucleolus is a non-membrane bound dense structure found within the nucleoplasm.",
      "It is the active site for the transcription of precursor ribosomal RNA (rRNA) and the assembly of ribosomal subunits.",
      "Cells actively engaged in protein synthesis have larger and more numerous nucleoli."
    ],
    hinglishMentorNote: "Nucleolus = Ribosomal RNA (rRNA) synthesis ki factory! Protein synthesis karne wale active cells mein nucleoli bohot prominent hote hain.",
    shortcutTrick: "rRNA synthesis site = Nucleolus."
  },

  // SECTION B: Q136 - Q150 (15 Questions)
  {
    qNum: 136,
    subject: "Botany",
    section: "B",
    chapterName: "Cell Cycle and Cell Division",
    yearTag: "NEET PYQ",
    prompt: "Colchicine, an alkaloid obtained from Colchicum autumnale, arrests cell division at which specific stage of mitosis by preventing spindle fiber assembly?",
    options: ["Metaphase", "Prophase", "Anaphase", "Telophase"],
    correctAnswer: "A",
    solutionSteps: [
      "Colchicine binds to tubulin dimers and inhibits the polymerization of microtubules into spindle fibers.",
      "Chromosomes condense and align, but without spindle fibers, sister chromatids cannot separate during anaphase.",
      "Thus, cells are arrested at metaphase, leading to polyploidy (chromosome doubling)."
    ],
    hinglishMentorNote: "Colchicine spindle fibers ko banne se rokta hai, isliye cells Metaphase pe ruk jate hain aur chromosome count double ho jata hai (polyploidy induce karta hai)!",
    shortcutTrick: "Colchicine inhibits spindle fibers => arrests at Metaphase."
  },
  {
    qNum: 137,
    subject: "Botany",
    section: "B",
    chapterName: "Biological Classification",
    yearTag: "NEET PYQ",
    prompt: "Which of the following fungal classes possesses aseptate and coenocytic mycelium?",
    options: ["Phycomycetes", "Ascomycetes", "Basidiomycetes", "Deuteromycetes"],
    correctAnswer: "A",
    solutionSteps: [
      "Phycomycetes (such as Mucor, Rhizopus, and Albugo) have an aseptate, coenocytic mycelium (multinucleated continuous hyphae lacking transverse septa).",
      "Ascomycetes, Basidiomycetes, and Deuteromycetes have branched and septate mycelium."
    ],
    hinglishMentorNote: "Phycomycetes (Rhizopus, Mucor, Albugo) ka mycelium aseptate aur coenocytic hota hai! Baaki teeno classes septate aur branched hoti hain.",
    shortcutTrick: "Aseptate and coenocytic mycelium = Phycomycetes."
  },
  {
    qNum: 138,
    subject: "Botany",
    section: "B",
    chapterName: "Plant Kingdom",
    yearTag: "NEET PYQ",
    prompt: "The predominant, free-living, haploid photosynthetic generation in the life cycle of bryophytes (mosses and liverworts) is the:",
    options: ["Gametophyte", "Sporophyte", "Prothallus", "Strobili"],
    correctAnswer: "A",
    solutionSteps: [
      "In bryophytes, the dominant stage of the life cycle is the independent, photosynthetic, haploid gametophyte.",
      "The diploid sporophyte is multicellular, non-free-living, and physically attached to and nutritionally dependent on the gametophyte.",
      "In vascular plants (pteridophytes, gymnosperms, angiosperms), the sporophyte is the dominant independent generation."
    ],
    hinglishMentorNote: "Bryophytes mein Gametophyte independent dominant hota hai aur Sporophyte uske upar dependent hota hai! Pteridophytes se aage sporophyte dominant ho jata hai.",
    shortcutTrick: "Dominant independent generation in Bryophytes = Gametophyte."
  },
  {
    qNum: 139,
    subject: "Botany",
    section: "B",
    chapterName: "Morphology of Flowering Plants",
    yearTag: "NEET PYQ",
    prompt: "Placentation in which ovules develop on the inner wall of the ovary or on peripheral parts, and the ovary is unilocular but becomes two-celled due to the formation of a false septum (replum), is observed in:",
    options: ["Mustard and Argemone (Parietal)", "Pea (Marginal)", "Tomato and Lemon (Axile)", "Dianthus and Primrose (Free central)"],
    correctAnswer: "A",
    solutionSteps: [
      "In parietal placentation, the ovules develop on the inner wall of the ovary or on peripheral parts.",
      "Ovary is one-chambered, but in Brassica (mustard) and Argemone, it becomes two-chambered due to the formation of a false septum called replum.",
      "In axile placentation, the placenta is axial and the ovules are attached to it in a multilocular ovary."
    ],
    hinglishMentorNote: "Parietal placentation + False septum (replum) = Mustard aur Argemone! Ye NCERT Morphology ka favourite question hai.",
    shortcutTrick: "Parietal with replum = Mustard & Argemone."
  },
  {
    qNum: 140,
    subject: "Botany",
    section: "B",
    chapterName: "Anatomy of Flowering Plants",
    yearTag: "NEET PYQ",
    prompt: "Large, empty, colourless specialized epidermal cells present along the veins on the adaxial surface of monocot (grass) leaves, which cause leaves to curl inward during water stress, are called:",
    options: ["Bulliform cells", "Guard cells", "Subsidiary cells", "Lenticels"],
    correctAnswer: "A",
    solutionSteps: [
      "In grasses, certain adaxial epidermal cells along the veins modify themselves into large, empty, colourless cells called bulliform cells (motor cells).",
      "When they absorb water and are turgid, the leaf surface is exposed flat.",
      "When they are flaccid due to water stress, they cause the leaves to curl inwards to minimize water loss by transpiration."
    ],
    hinglishMentorNote: "Grasses mein paani bachaane ke liye leaves ko roll karne wale bade colourless cells: Bulliform cells (Motor cells)!",
    shortcutTrick: "Monocot leaf curling cells = Bulliform cells."
  },
  {
    qNum: 141,
    subject: "Botany",
    section: "B",
    chapterName: "Photosynthesis in Higher Plants",
    yearTag: "NEET PYQ",
    prompt: "Photorespiration is initiated in chloroplasts when the bifunctional enzyme RuBisCO acts as an oxygenase, reacting with ribulose-1,5-bisphosphate (RuBP) to yield:",
    options: ["One molecule of 3-phosphoglycerate and one molecule of 2-phosphoglycolate", "Two molecules of 3-phosphoglycerate", "Two molecules of 2-phosphoglycolate", "One molecule of oxaloacetate and one molecule of malate"],
    correctAnswer: "A",
    solutionSteps: [
      "Under high O₂ / CO₂ ratio and high temperature, RuBisCO binds oxygen instead of CO₂.",
      "RuBP (5C) + O₂ → 3-Phosphoglycerate (3C) + 2-Phosphoglycolate (2C).",
      "Phosphoglycolate enters a wasteful metabolic pathway involving chloroplast, peroxisome, and mitochondrion with release of CO₂ and loss of ATP, without producing sugars."
    ],
    hinglishMentorNote: "Photorespiration mein RuBisCO oxygen ke sath judta hai aur RuBP ko 1 molecule 3-PGA (3C) + 1 molecule Phosphoglycolate (2C) mein tod deta hai!",
    shortcutTrick: "RuBP + O₂ via RuBisCO => 1 PGA (3C) + 1 Phosphoglycolate (2C)."
  },
  {
    qNum: 142,
    subject: "Botany",
    section: "B",
    chapterName: "Respiration in Plants",
    yearTag: "NEET PYQ",
    prompt: "The Respiratory Quotient (RQ = volume of CO₂ evolved / volume of O₂ consumed) during the complete aerobic respiration of a fat (such as tripalmitin) is:",
    options: ["0.7", "1.0", "0.9", "0.4"],
    correctAnswer: "A",
    solutionSteps: [
      "Respiratory quotient equation for tripalmitin (C₅₁H₉₈O₆):",
      "2(C₅₁H₉₈O₆) + 145 O₂ → 102 CO₂ + 98 H₂O + energy.",
      "RQ = 102 CO₂ / 145 O₂ = 0.703 ≈ 0.7.",
      "For carbohydrates RQ = 1.0; for proteins RQ ≈ 0.9."
    ],
    hinglishMentorNote: "RQ Values Pakki Yaad Rakho: Carbohydrates (Glucose) = 1.0! Fats (Tripalmitin) = 0.7! Proteins = 0.9! Organic acids = >1.0.",
    shortcutTrick: "RQ of Tripalmitin (fat) = 102/145 = 0.7."
  },
  {
    qNum: 143,
    subject: "Botany",
    section: "B",
    chapterName: "Plant Growth and Development",
    yearTag: "NEET PYQ",
    prompt: "The gaseous plant growth regulator ethylene promotes which of the following physiological processes in plants?",
    options: ["Rapid ripening of fleshy fruits and abscission of leaves/flowers", "Stomatal closure during water stress", "Xylem differentiation and apical dominance", "Bolting in cabbage and beet"],
    correctAnswer: "A",
    solutionSteps: [
      "Ethylene (C₂H₄) is a gaseous phytohormone synthesized in large amounts by tissues undergoing senescence and ripening fruits.",
      "It accelerates fruit ripening by inducing a respiratory climacteric (sudden rise in respiration).",
      "It also promotes abscission of leaves, flowers, and fruits, and breaks seed and bud dormancy."
    ],
    hinglishMentorNote: "Gaseous hormone Ethylene fruits ko pakata hai (respiratory climacteric) aur leaves/flowers ki senescence aur abscission karwata hai!",
    shortcutTrick: "Fruit ripening + Abscission = Ethylene."
  },
  {
    qNum: 144,
    subject: "Botany",
    section: "B",
    chapterName: "Sexual Reproduction in Flowering Plants",
    yearTag: "NEET PYQ",
    prompt: "Transfer of pollen grains from the anther to the stigma of another flower on the SAME plant is terminally classified as:",
    options: ["Geitonogamy (genetically self-pollination, ecologically cross-pollination)", "Autogamy (pure self-pollination)", "Xenogamy (pure cross-pollination)", "Cleistogamy"],
    correctAnswer: "A",
    solutionSteps: [
      "Geitonogamy is the transfer of pollen grains from an anther of one flower to the stigma of another flower on the same plant.",
      "Functionally and ecologically, it involves a pollinating agent (like wind, insects) and resembles cross-pollination.",
      "Genetically, because all pollen grains come from the same individual plant, it is strictly equivalent to autogamy (self-pollination)."
    ],
    hinglishMentorNote: "Same plant ke do alag flowers ke beech pollination = Geitonogamy! Functionally cross-pollination lagta hai par genetically self-pollination hi hota hai.",
    shortcutTrick: "Same plant, different flowers = Geitonogamy."
  },
  {
    qNum: 145,
    subject: "Botany",
    section: "B",
    chapterName: "Principles of Inheritance and Variation",
    yearTag: "NEET PYQ",
    prompt: "A cross between a plant heterozygous for tallness and round seed (TtRr) and a double recessive dwarf wrinkled plant (ttrr) produces progeny in what phenotypic ratio?",
    options: ["1 : 1 : 1 : 1", "9 : 3 : 3 : 1", "3 : 1", "1 : 2 : 1"],
    correctAnswer: "A",
    solutionSteps: [
      "This is a classic dihybrid test cross: TtRr × ttrr.",
      "The heterozygous parent produces four gamete types in equal proportion: TR (1/4), Tr (1/4), tR (1/4), tr (1/4).",
      "The homozygous recessive parent produces only 'tr' gametes.",
      "Progeny phenotypes: Tall Round (1) : Tall Wrinkled (1) : Dwarf Round (1) : Dwarf Wrinkled (1) = 1 : 1 : 1 : 1."
    ],
    hinglishMentorNote: "Dihybrid Test Cross (TtRr × ttrr) ka ratio hamesha 1 : 1 : 1 : 1 hota hai! 9:3:3:1 selfing (TtRr × TtRr) mein aata hai.",
    shortcutTrick: "Dihybrid test cross ratio = 1 : 1 : 1 : 1."
  },
  {
    qNum: 146,
    subject: "Botany",
    section: "B",
    chapterName: "Molecular Basis of Inheritance",
    yearTag: "NEET PYQ",
    prompt: "In Hershey and Chase's classic blender experiment (1952) demonstrating DNA as genetic material, bacteriophage T2 proteins and DNA were labeled with which radioisotopes respectively?",
    options: ["³⁵S in protein coat and ³²P in viral DNA", "³²P in protein coat and ³⁵S in viral DNA", "¹⁵N in protein coat and ¹⁴C in viral DNA", "³H in protein coat and ³²P in viral DNA"],
    correctAnswer: "A",
    solutionSteps: [
      "Hershey and Chase used bacteriophage T2 infecting E. coli.",
      "Proteins contain sulfur (in methionine and cysteine) but no phosphorus, so viral proteins were labeled with radioactive ³⁵S.",
      "DNA contains phosphorus (in phosphodiester backbones) but no sulfur, so viral DNA was labeled with radioactive ³²P.",
      "Only ³²P entered the bacteria, unequivocally proving DNA is the genetic material."
    ],
    hinglishMentorNote: "Hershey-Chase: Sulfur (³⁵S) Protein mein hota hai, Phosphorus (³²P) DNA mein hota hai! Bacteria ke andar ³²P mila, jisse prove hua DNA genetic material hai.",
    shortcutTrick: "Protein labeled with ³⁵S; DNA labeled with ³²P."
  },
  {
    qNum: 147,
    subject: "Botany",
    section: "B",
    chapterName: "Biotechnology: Principles and Processes",
    yearTag: "NEET PYQ",
    prompt: "During the preparation of chemically competent bacterial cells (such as E. coli) for plasmid transformation, treatment with a specific concentration of divalent calcium ions (Ca²⁺) functions to:",
    options: ["Increase cell wall and membrane permeability so DNA enters through pores", "Lyse the bacterial cell wall permanently", "Act as a template for DNA polymerase", "Synthesize antibiotic resistance markers"],
    correctAnswer: "A",
    solutionSteps: [
      "Since DNA is a hydrophilic molecule, it cannot normally pass through hydrophobic bacterial cell membranes.",
      "Treating bacterial cells with a specific concentration of a divalent cation such as calcium (Ca²⁺) increases the efficiency with which DNA enters the bacterium through pores in its cell wall.",
      "This is followed by incubating the cells with recombinant DNA on ice, applying a brief heat shock at 42°C, and returning them to ice."
    ],
    hinglishMentorNote: "Competent cells banane ke liye Divalent cation (Ca²⁺) use karte hain jo bacterial cell wall/membrane ki permeability badha deta hai taaki plasmid DNA aasani se enter kar sake!",
    shortcutTrick: "Ca²⁺ treatment => increases bacterial membrane permeability to DNA."
  },
  {
    qNum: 148,
    subject: "Botany",
    section: "B",
    chapterName: "Biotechnology and Its Applications",
    yearTag: "NEET PYQ",
    prompt: "The genetically engineered Bt cotton crop varieties produce specific insecticidal Cry proteins; the genes cryIAc and cryIIAb control which agricultural pest?",
    options: ["Cotton bollworms", "Corn borer", "Tobacco budworm", "Armyworm"],
    correctAnswer: "A",
    solutionSteps: [
      "According to NCERT Biotechnology and its Applications:",
      "The genes cryIAc and cryIIAb control cotton bollworms.",
      "The gene cryIAb controls the corn borer pest."
    ],
    hinglishMentorNote: "NCERT Mnemonic: cryIAc & cryIIAb = Cotton bollworms! cryIAb = Corn borer! Ye direct matching question NEET mein repeated hai.",
    shortcutTrick: "cryIAc & cryIIAb = Cotton bollworms; cryIAb = Corn borer."
  },
  {
    qNum: 149,
    subject: "Botany",
    section: "B",
    chapterName: "Ecosystem",
    yearTag: "NEET PYQ",
    prompt: "In a terrestrial ecosystem, the relationship between Gross Primary Productivity (GPP) and Net Primary Productivity (NPP) is expressed as:",
    options: ["NPP = GPP - R (where R is respiratory loss)", "GPP = NPP - R", "NPP = GPP + R", "NPP = GPP / R"],
    correctAnswer: "A",
    solutionSteps: [
      "Gross Primary Productivity (GPP) is the total rate of production of organic matter during photosynthesis.",
      "A considerable fraction of this energy is utilized by plants in cellular respiration (R).",
      "Net Primary Productivity (NPP) is the remaining available biomass for heterotrophic consumption: NPP = GPP - R."
    ],
    hinglishMentorNote: "Net Primary Productivity = Gross Primary Productivity minus Respiration loss: NPP = GPP - R!",
    shortcutTrick: "NPP = GPP - R."
  },
  {
    qNum: 150,
    subject: "Botany",
    section: "B",
    chapterName: "Biodiversity and Conservation",
    yearTag: "NEET PYQ",
    prompt: "Which of the following regions is recognized as one of the three major global biodiversity hotspots covering India?",
    options: ["Western Ghats and Sri Lanka", "Gangetic Plain", "Thar Desert", "Deccan Plateau"],
    correctAnswer: "A",
    solutionSteps: [
      "Biodiversity hotspots are regions with exceptionally high levels of species richness and high degree of endemism, under severe threat.",
      "Originally 25 and now 36 global hotspots exist.",
      "Three hotspots cover India's high biodiversity: Western Ghats and Sri Lanka, Indo-Burma, and Himalaya."
    ],
    hinglishMentorNote: "India ke three global biodiversity hotspots: Western Ghats and Sri Lanka, Indo-Burma, aur Himalaya!",
    shortcutTrick: "India hotspots: Western Ghats, Indo-Burma, Himalayas."
  }
];

module.exports = { BOTANY_QUESTIONS };
