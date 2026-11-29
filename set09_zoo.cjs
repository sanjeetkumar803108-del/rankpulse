// Set 09 Zoology Questions (Q151 to Q200)
// Booklet Code: RP-NEET-09
// 35 Section A (Q151-Q185) + 15 Section B (Q186-Q200)

const ZOOLOGY_QUESTIONS = [
  // SECTION A: Q151 - Q185
  {
    qNum: 151,
    subject: "Zoology",
    section: "A",
    chapterName: "Animal Kingdom",
    yearTag: "NEET PYQ",
    prompt: "The specialized flagellated collar cells that line the spongocoel and radial canals of sponges (Phylum Porifera) to maintain water currents are known as:",
    options: ["Choanocytes (collar cells)", "Cnidocytes", "Pinacocytes", "Archaeocytes"],
    correctAnswer: "A",
    solutionSteps: [
      "Sponges possess a unique water transport or canal system.",
      "Water enters through microscopic pores (ostia) in the body wall into a central cavity, the spongocoel, and exits through the osculum.",
      "Choanocytes, or collar cells, line the spongocoel and the canals; their beating flagella maintain water current for food capture, respiratory exchange, and waste removal."
    ],
    hinglishMentorNote: "Porifera (sponges) ka defining feature: Spongocoel ko line karne wale flagellated collar cells ko Choanocytes kehte hain!",
    shortcutTrick: "Sponges lining collar cells = Choanocytes."
  },
  {
    qNum: 152,
    subject: "Zoology",
    section: "A",
    chapterName: "Structural Organisation in Animals",
    yearTag: "NEET PYQ",
    prompt: "Ciliated epithelial tissue, which functions to move particles or mucus in a specific direction over the epithelial surface, is typically found lining the inner surfaces of:",
    options: ["Bronchioles and fallopian tubes (oviducts)", "Stomach and intestine", "Proximal convoluted tubules of nephron", "Blood capillaries and alveoli"],
    correctAnswer: "A",
    solutionSteps: [
      "If the columnar or cuboidal epithelial cells bear cilia on their free surfaces, they are called ciliated epithelium.",
      "Their rhythmic ciliary beat moves particles, mucus, or the ovum in a specific coordinated direction.",
      "They are present mainly on the inner surface of hollow organs like bronchioles (airway clearance) and fallopian tubes (egg transport toward uterus)."
    ],
    hinglishMentorNote: "Ciliated epithelium ka NCERT benchmark pair: Bronchioles (mucus movement) aur Fallopian tubes (ovum movement)!",
    shortcutTrick: "Ciliated epithelium = Bronchioles & Fallopian tubes."
  },
  {
    qNum: 153,
    subject: "Zoology",
    section: "A",
    chapterName: "Breathing and Exchange of Gases",
    yearTag: "NEET PYQ",
    prompt: "The partial pressure of oxygen (pO₂) in human alveolar air and in systemic arterial blood are respectively:",
    options: ["104 mmHg and 95 mmHg", "159 mmHg and 40 mmHg", "40 mmHg and 45 mmHg", "104 mmHg and 40 mmHg"],
    correctAnswer: "A",
    solutionSteps: [
      "According to NCERT Respiratory Gas Exchange Table:",
      "Atmospheric air: pO₂ = 159 mmHg, pCO₂ = 0.3 mmHg.",
      "Alveoli: pO₂ = 104 mmHg, pCO₂ = 40 mmHg.",
      "Deoxygenated blood: pO₂ = 40 mmHg, pCO₂ = 45 mmHg.",
      "Oxygenated arterial blood: pO₂ = 95 mmHg, pCO₂ = 40 mmHg.",
      "Tissues: pO₂ = 40 mmHg, pCO₂ = 45 mmHg."
    ],
    hinglishMentorNote: "Alveoli mein pO₂ = 104 mmHg hota hai aur oxygenated blood mein pO₂ = 95 mmHg hota hai! Deoxygenated blood mein 40 mmHg hota hai.",
    shortcutTrick: "pO₂: Alveoli = 104 mmHg; Arterial blood = 95 mmHg."
  },
  {
    qNum: 154,
    subject: "Zoology",
    section: "A",
    chapterName: "Body Fluids and Circulation",
    yearTag: "NEET PYQ",
    prompt: "The Sino-Atrial Node (SA node) is called the natural pacemaker of the human heart because it:",
    options: ["Generates the maximum frequency of rhythmic action potentials (70-75 per minute)", "Directly contracts both ventricular walls", "Possesses the slowest conduction rate in the heart", "Prevents the backflow of blood into veins"],
    correctAnswer: "A",
    solutionSteps: [
      "The nodal musculature has the inherent ability to generate action potentials without any external stimuli (auto-excitable).",
      "The SA node can generate the maximum number of action potentials, about 70-75 min⁻¹.",
      "It initiates and maintains the rhythmic contractile activity of the entire heart, hence it is designated the pacemaker."
    ],
    hinglishMentorNote: "SA node ko Pacemaker isliye bolte hain kyunki ye heart ke nodal tissue mein sabse zyada action potentials (70-75 / min) generate karta hai!",
    shortcutTrick: "Pacemaker = SA node (70-75 action potentials/min)."
  },
  {
    qNum: 155,
    subject: "Zoology",
    section: "A",
    chapterName: "Excretory Products and their Elimination",
    yearTag: "NEET PYQ",
    prompt: "In the human nephron, approximately 70-80% of electrolytes and water, along with virtually all essential nutrients (glucose, amino acids), are reabsorbed by the:",
    options: ["Proximal Convoluted Tubule (PCT)", "Distal Convoluted Tubule (DCT)", "Descending limb of loop of Henle", "Collecting duct"],
    correctAnswer: "A",
    solutionSteps: [
      "The proximal convoluted tubule (PCT) is lined by simple cuboidal brush border epithelium which enormously increases the surface area for reabsorption.",
      "Nearly all of the essential nutrients (100% glucose, amino acids) and 70-80% of electrolytes and water are reabsorbed in this segment.",
      "It also helps to maintain pH and ionic balance of body fluids."
    ],
    hinglishMentorNote: "Nephron ka workhorse: Proximal Convoluted Tubule (PCT)! Yahan 70-80% water aur electrolytes aur 100% glucose brush border epithelium se reabsorb ho jate hain.",
    shortcutTrick: "70-80% reabsorption = Proximal Convoluted Tubule (PCT)."
  },
  {
    qNum: 156,
    subject: "Zoology",
    section: "A",
    chapterName: "Locomotion and Movement",
    yearTag: "NEET PYQ",
    prompt: "The globular head of a myosin molecule (cross-arm of heavy meromyosin) functions actively as:",
    options: ["An active ATPase enzyme with binding sites for ATP and actin", "A passive structural linker only", "A calcium ion reservoir", "A troponin-binding filament"],
    correctAnswer: "A",
    solutionSteps: [
      "Each myosin (thick) filament is a polymer of many monomeric proteins called meromyosins.",
      "A meromyosin consists of a globular head with a short arm (Heavy Meromyosin, HMM) and a tail (Light Meromyosin, LMM).",
      "The globular head is an active ATPase enzyme and has specific binding sites for ATP and active sites for actin filaments."
    ],
    hinglishMentorNote: "Myosin head (HMM) ek active ATPase enzyme hota hai jiske paas ATP binding site aur Actin binding site dono hoti hain!",
    shortcutTrick: "Myosin head = Active ATPase enzyme + ATP/Actin binding sites."
  },
  {
    qNum: 157,
    subject: "Zoology",
    section: "A",
    chapterName: "Neural Control and Coordination",
    yearTag: "NEET PYQ",
    prompt: "During the resting state of an unexcited nerve axon, the resting membrane potential (approximately -70 mV) is maintained by the electrogenic sodium-potassium pump, which transports:",
    options: ["3 Na⁺ outwards for every 2 K⁺ transported inwards", "2 Na⁺ outwards for every 3 K⁺ transported inwards", "3 Na⁺ inwards for every 2 K⁺ transported outwards", "Equal numbers of Na⁺ and K⁺ ions"],
    correctAnswer: "A",
    solutionSteps: [
      "The axonal membrane at rest is more permeable to potassium ions (K⁺) and nearly impermeable to sodium ions (Na⁺).",
      "The ionic gradients across the resting membrane are actively maintained by the Na⁺/K⁺ pump.",
      "Using energy from 1 ATP molecule, this carrier protein transports 3 Na⁺ outwards into extracellular fluid for every 2 K⁺ transported inwards into axoplasm.",
      "This unequal positive charge transfer makes the inner axonal surface negatively charged (-70 mV)."
    ],
    hinglishMentorNote: "Na⁺/K⁺ ATPase pump: 3 Na⁺ BAHAR phenkta hai aur 2 K⁺ ANDAR laata hai (3 Out / 2 In)! Isse andar negative potential (-70 mV) banta hai.",
    shortcutTrick: "Na⁺/K⁺ pump = 3 Na⁺ OUT / 2 K⁺ IN."
  },
  {
    qNum: 158,
    subject: "Zoology",
    section: "A",
    chapterName: "Chemical Coordination and Integration",
    yearTag: "NEET PYQ",
    prompt: "Which endocrine gland synthesizes and secretes the peptide hormone melatonin, which plays an essential role in regulating the 24-hour diurnal rhythm (sleep-wake cycle) of the human body?",
    options: ["Pineal gland", "Thymus gland", "Thyroid gland", "Adrenal cortex"],
    correctAnswer: "A",
    solutionSteps: [
      "The pineal gland is located on the dorsal side of forebrain.",
      "It secretes a hormone called melatonin.",
      "Melatonin plays a very important role in the regulation of a 24-hour (diurnal) rhythm of our body, such as sleep-wake cycle, body temperature, metabolism, pigmentation, and menstrual cycle."
    ],
    hinglishMentorNote: "Pineal gland Melatonin hormone release karta hai jo hamari 24-hour biological clock (sleep-wake cycle) ko control karta hai!",
    shortcutTrick: "Sleep-wake cycle / Diurnal rhythm = Melatonin from Pineal gland."
  },
  {
    qNum: 159,
    subject: "Zoology",
    section: "A",
    chapterName: "Human Reproduction",
    yearTag: "NEET PYQ",
    prompt: "The surge of which pituitary gonadotropin hormone induces the rupture of the mature Graafian follicle and causes the release of an ovum (ovulation) on around the 14th day of the menstrual cycle?",
    options: ["Luteinizing Hormone (LH)", "Follicle Stimulating Hormone (FSH)", "Progesterone", "Human Chorionic Gonadotropin (hCG)"],
    correctAnswer: "A",
    solutionSteps: [
      "Both LH and FSH attain a peak level in the middle of menstrual cycle (around 14th day).",
      "Rapid secretion of LH leading to its maximum level during the mid-cycle is called the 'LH surge'.",
      "LH surge induces rupture of the mature Graafian follicle, releasing the secondary oocyte into the peritoneal cavity (ovulation)."
    ],
    hinglishMentorNote: "Ovulation trigger = LH Surge! Mid-cycle (day 14) par LH ka level achanak peak pe jata hai jisse Graafian follicle rupture hoke ovum bahar nikalta hai.",
    shortcutTrick: "Ovulation = Induced by LH surge."
  },
  {
    qNum: 160,
    subject: "Zoology",
    section: "A",
    chapterName: "Reproductive Health",
    yearTag: "NEET PYQ",
    prompt: "Lactational amenorrhea, a natural contraceptive method based on the absence of menstruation and ovulation during intense breastfeeding, is considered effective up to a maximum period of:",
    options: ["6 months following parturition", "1 year following parturition", "3 months following parturition", "2 years following parturition"],
    correctAnswer: "A",
    solutionSteps: [
      "Lactational amenorrhea is based on the physiological principle that ovulation does not occur during the period of intense lactation following parturition.",
      "High levels of prolactin inhibit the release of GnRH and gonadotropins (LH and FSH).",
      "As long as the mother breastfeeds the infant fully, chances of conception are almost nil.",
      "However, this natural method has been reported to be effective only up to a maximum period of six months following parturition."
    ],
    hinglishMentorNote: "Lactational amenorrhea maximum 6 MONTHS tak effective hota hai! Intense lactation mein prolactin GnRH ko suppress karta hai jisse ovulation nahi hota.",
    shortcutTrick: "Lactational amenorrhea = Effective up to 6 months."
  },
  {
    qNum: 161,
    subject: "Zoology",
    section: "A",
    chapterName: "Evolution",
    yearTag: "NEET PYQ",
    prompt: "The wings of a butterfly and the wings of a bird look structurally different and possess different anatomical origins, but perform the identical function of flight. These structures represent:",
    options: ["Analogous structures resulting from convergent evolution", "Homologous structures resulting from divergent evolution", "Vestigial organs resulting from regression", "Atavistic structures"],
    correctAnswer: "A",
    solutionSteps: [
      "Wings of a butterfly (folds of chitinous exoskeleton) and wings of a bird (forelimbs supported by bones and feathers) have entirely different anatomical structures and embryonic origins.",
      "However, they perform the same function of flight in response to similar environmental selection pressures.",
      "Such structures with different origin but similar function are analogous organs, which are the result of convergent evolution."
    ],
    hinglishMentorNote: "Anatomy alag + Function same = Analogous organs (Convergent Evolution)! Mnemonic: AC (Analogous - Convergent) vs HD (Homologous - Divergent).",
    shortcutTrick: "Butterfly & bird wings = Analogous (Convergent evolution)."
  },
  {
    qNum: 162,
    subject: "Zoology",
    section: "A",
    chapterName: "Human Health and Disease",
    yearTag: "NEET PYQ",
    prompt: "The infective stage of Plasmodium that enters the human body through the bite of an infected female Anopheles mosquito is the:",
    options: ["Sporozoite", "Trophozoite", "Gametocyte", "Merozoite"],
    correctAnswer: "A",
    solutionSteps: [
      "When an infected female Anopheles mosquito bites a human host, Plasmodium is inoculated into human blood along with mosquito saliva in the form of motile, spindle-shaped sporozoites.",
      "Sporozoites initially travel through the bloodstream and enter liver hepatocytes, initiating the pre-erythrocytic schizogony cycle.",
      "Gametocytes develop in human RBCs and are picked up by the mosquito."
    ],
    hinglishMentorNote: "Malaria parasite ki human infective stage = SPOROZOITE! Mosquito ke salivary gland mein rehte hain aur kaatne par human blood mein enter karte hain.",
    shortcutTrick: "Infective stage of Plasmodium for humans = Sporozoite."
  },
  {
    qNum: 163,
    subject: "Zoology",
    section: "A",
    chapterName: "Animal Kingdom",
    yearTag: "NEET PYQ",
    prompt: "Which one of the following phyla possesses an open circulatory system and an exoskeleton made of chitin that is periodically shed through ecdysis?",
    options: ["Arthropoda", "Annelida", "Mollusca", "Platyhelminthes"],
    correctAnswer: "A",
    solutionSteps: [
      "Phylum Arthropoda is the largest phylum of Animalia.",
      "They possess jointed appendages, bilateral symmetry, open circulatory system with haemolymph, and a tough non-living chitinous exoskeleton.",
      "To allow body growth, this chitinous cuticular exoskeleton is periodically shed in a process known as ecdysis or moulting."
    ],
    hinglishMentorNote: "Arthropoda: Jointed legs, Chitinous exoskeleton (moulting/ecdysis hoti hai), aur open circulatory system!",
    shortcutTrick: "Chitinous exoskeleton + ecdysis = Arthropoda."
  },
  {
    qNum: 164,
    subject: "Zoology",
    section: "A",
    chapterName: "Structural Organisation in Animals",
    yearTag: "NEET PYQ",
    prompt: "Each compound eye of the common cockroach consists of approximately 2000 hexagonal visual units termed:",
    options: ["Ommatidia", "Ocelli", "Fenestrae", "Rhabdoms"],
    correctAnswer: "A",
    solutionSteps: [
      "The head of cockroach bears a pair of large, black, kidney-shaped compound eyes.",
      "Each compound eye consists of about 2000 hexagonal visual units called ommatidia (singular: ommatidium).",
      "With the help of several ommatidia, a cockroach can receive several images of an object.",
      "This kind of vision is known as mosaic vision, characterized by more sensitivity but less resolution, being common during night (nocturnal vision)."
    ],
    hinglishMentorNote: "Cockroach ke compound eye mein ~2000 hexagonal units hote hain jinhe OMMATIDIA bolte hain! Ye mosaic vision dete hain (high sensitivity, low resolution).",
    shortcutTrick: "Cockroach compound eye units = Ommatidia (Mosaic vision)."
  },
  {
    qNum: 165,
    subject: "Zoology",
    section: "A",
    chapterName: "Breathing and Exchange of Gases",
    yearTag: "NEET PYQ",
    prompt: "The volume of air that remains in the human lungs even after a forceful, maximal expiration is the:",
    options: ["Residual Volume (RV, ~1100 to 1200 mL)", "Tidal Volume (TV, ~500 mL)", "Expiratory Reserve Volume (ERV, ~1000 mL)", "Inspiratory Reserve Volume (IRV, ~2500 mL)"],
    correctAnswer: "A",
    solutionSteps: [
      "Residual Volume (RV) is the volume of air remaining in the lungs even after a forcible expiration.",
      "In a healthy human adult, this averages 1100 mL to 1200 mL.",
      "Because residual air cannot be expelled by voluntary expiration, it prevents the collapse of pulmonary alveoli.",
      "RV cannot be measured directly by a simple spirometer."
    ],
    hinglishMentorNote: "Maximum zor laga kar saans chhodne ke baad bhi jo hawa lungs mein reh jaati hai, usko Residual Volume (RV ~1100-1200 mL) kehte hain! Isko spirometer se measure nahi kar sakte.",
    shortcutTrick: "Air remaining after forced expiration = Residual Volume (RV)."
  },
  {
    qNum: 166,
    subject: "Zoology",
    section: "A",
    chapterName: "Body Fluids and Circulation",
    yearTag: "NEET PYQ",
    prompt: "On a standard human electrocardiogram (ECG), the QRS complex represents the electrical event of:",
    options: ["Depolarisation of the ventricles", "Depolarisation of the atria", "Repolarisation of the ventricles", "Repolarisation of the atria"],
    correctAnswer: "A",
    solutionSteps: [
      "In a standard normal ECG recording:",
      "P wave: Depolarisation of the atria, leading to atrial contraction.",
      "QRS complex: Depolarisation of the ventricles, which initiates ventricular contraction (systole).",
      "T wave: Repolarisation of the ventricles (return from excited to normal resting state).",
      "By counting the number of QRS complexes in a given time period, heart rate is determined."
    ],
    hinglishMentorNote: "ECG Waves: P wave = Atrial depolarisation! QRS complex = Ventricular depolarisation! T wave = Ventricular repolarisation!",
    shortcutTrick: "QRS complex = Ventricular depolarisation."
  },
  {
    qNum: 167,
    subject: "Zoology",
    section: "A",
    chapterName: "Excretory Products and their Elimination",
    yearTag: "NEET PYQ",
    prompt: "The high osmolarity gradient in the human renal medullary interstitium, increasing from 300 mOsmol/L in the cortex to 1200 mOsmol/L in the inner medulla, is maintained primarily by:",
    options: ["NaCl and urea counter-current multiplication", "Glucose and amino acid cotransport", "Active filtration by podocyte slit pores", "Bicarbonate secretion by glomerulus"],
    correctAnswer: "A",
    solutionSteps: [
      "The proximity between Henle's loop and vasa recta, and the counter-current flow of filtrate in them, maintain an increasing medullary osmolarity.",
      "This gradient from 300 mOsmol/L (cortex) to 1200 mOsmol/L (inner medulla) is mainly caused by NaCl and urea.",
      "NaCl is transported by the ascending limb of Henle's loop and exchanged with vasa recta; small amounts of urea enter the thin ascending limb and are recycled back.",
      "This gradient enables water reabsorption from collecting ducts, concentrating urine."
    ],
    hinglishMentorNote: "Kidney ke medulla mein 300 se 1200 mOsmol/L ka concentration gradient NaCl aur Urea maintain karte hain counter-current mechanism ke through!",
    shortcutTrick: "Medullary hyperosmolarity = Maintained by NaCl and Urea."
  },
  {
    qNum: 168,
    subject: "Zoology",
    section: "A",
    chapterName: "Locomotion and Movement",
    yearTag: "NEET PYQ",
    prompt: "The immovable fibrous joint present between the flat bones of the human cranium (skull bones) that fuse end-to-end with the help of dense fibrous connective tissue is known as a:",
    options: ["Suture", "Synovial joint", "Cartilaginous joint", "Saddle joint"],
    correctAnswer: "A",
    solutionSteps: [
      "Fibrous joints do not allow any movement.",
      "This type of joint is shown by the flat skull bones which fuse end-to-end with the help of dense fibrous connective tissues in the form of sutures to form the cranium.",
      "Cartilaginous joints permit limited movement (between adjacent vertebrae).",
      "Synovial joints are characterized by a fluid-filled synovial cavity and allow considerable movement."
    ],
    hinglishMentorNote: "Skull bones ke beech ke immovable fibrous joints ko SUTURES bolte hain! Ye koi movement allow nahi karte.",
    shortcutTrick: "Skull immovable joints = Sutures (Fibrous joints)."
  },
  {
    qNum: 169,
    subject: "Zoology",
    section: "A",
    chapterName: "Chemical Coordination and Integration",
    yearTag: "NEET PYQ",
    prompt: "Which pair of hormones act antagonistically to regulate and maintain blood calcium (Ca²⁺) homeostasis in the human body?",
    options: ["Parathyroid hormone (PTH) and Thyrocalcitonin (TCT)", "Insulin and Glucagon", "Oxytocin and Vasopressin", "Aldosterone and ANF"],
    correctAnswer: "A",
    solutionSteps: [
      "Blood calcium levels are tightly regulated by two antagonistic hormones:",
      "1. Parathyroid hormone (PTH): Hypercalcemic hormone that increases blood Ca²⁺ levels by stimulating bone resorption (osteoclasts), renal reabsorption, and intestinal Ca²⁺ uptake.",
      "2. Thyrocalcitonin (TCT, secreted by thyroid C cells): Hypocalcemic hormone that decreases blood Ca²⁺ levels by inhibiting bone resorption and enhancing bone deposition."
    ],
    hinglishMentorNote: "Calcium balance ka antagonistic pair: PTH blood calcium badhata hai (Hypercalcemic) aur TCT blood calcium ghatata hai (Hypocalcemic)!",
    shortcutTrick: "Blood Ca²⁺ regulators = PTH (increases Ca²⁺) & TCT (decreases Ca²⁺)."
  },
  {
    qNum: 170,
    subject: "Zoology",
    section: "A",
    chapterName: "Human Reproduction",
    yearTag: "NEET PYQ",
    prompt: "The large, elongated nurse cells situated within the germinal epithelium of seminiferous tubules that provide structural support, biochemical factors, and nourishment to developing spermatogenic cells are the:",
    options: ["Sertoli cells", "Leydig cells", "Interstitial cells", "Spermatogonia"],
    correctAnswer: "A",
    solutionSteps: [
      "The wall of each seminiferous tubule is lined internally by two types of cells: male germ cells (spermatogonia) and Sertoli cells.",
      "The spermatogonia undergo meiotic divisions leading to sperm formation.",
      "Sertoli cells (sustentacular cells) provide physical support and nourishment to the developing germ cells and secrete androgen-binding protein (ABP) and inhibin.",
      "They also form the blood-testis barrier."
    ],
    hinglishMentorNote: "Developing sperms ko nourishment dene wale nurse cells = SERTOLI CELLS! Testosterone banane wale interstitial spaces mein = LEYDIG CELLS.",
    shortcutTrick: "Nurse cells of testis = Sertoli cells."
  },
  {
    qNum: 171,
    subject: "Zoology",
    section: "A",
    chapterName: "Reproductive Health",
    yearTag: "NEET PYQ",
    prompt: "Which of the following intrauterine devices (IUDs) releases hormones to make the uterine endometrium unsuitable for implantation and the cervix hostile to sperms?",
    options: ["LNG-20 and Progestasert", "CuT and Cu7", "Lippes loop", "Multiload 375"],
    correctAnswer: "A",
    solutionSteps: [
      "Intrauterine devices (IUDs) are classified into three types:",
      "1. Non-medicated IUDs: Lippes loop.",
      "2. Copper-releasing IUDs: CuT, Cu7, Multiload 375 (suppress sperm motility).",
      "3. Hormone-releasing IUDs: Progestasert, LNG-20 (levonorgestrel-releasing).",
      "Hormone-releasing IUDs release progestins that make the uterus unsuitable for blastocyst implantation and thicken cervical mucus, rendering the cervix hostile to sperms."
    ],
    hinglishMentorNote: "Hormone-releasing IUDs: Progestasert aur LNG-20! Ye uterus ko implantation ke liye unsuitable aur cervix ko hostile banate hain. Copper wale (CuT, Multiload 375) motility rokte hain.",
    shortcutTrick: "Hormone-releasing IUDs = LNG-20 & Progestasert."
  },
  {
    qNum: 172,
    subject: "Zoology",
    section: "A",
    chapterName: "Evolution",
    yearTag: "NEET PYQ",
    prompt: "In a stable human population in Hardy-Weinberg equilibrium, the frequencies of dominant allele A and recessive allele a are p and q respectively. The frequency of heterozygous carriers (Aa) in this population is given by:",
    options: ["2pq", "p²", "q²", "p² + q²"],
    correctAnswer: "A",
    solutionSteps: [
      "According to the Hardy-Weinberg Principle:",
      "Allele frequencies in a population remain constant from generation to generation in the absence of evolutionary influences: p + q = 1.",
      "Genotype frequencies are given by binomial expansion: (p + q)² = p² + 2pq + q² = 1.",
      "Here, p² = frequency of homozygous dominant (AA), q² = frequency of homozygous recessive (aa), and 2pq = frequency of heterozygous individuals (Aa)."
    ],
    hinglishMentorNote: "Hardy-Weinberg Equation: p² (AA) + 2pq (Aa) + q² (aa) = 1. Heterozygous individual ki frequency hamesha 2pq hoti hai!",
    shortcutTrick: "Heterozygous frequency = 2pq."
  },
  {
    qNum: 173,
    subject: "Zoology",
    section: "A",
    chapterName: "Human Health and Disease",
    yearTag: "NEET PYQ",
    prompt: "The Human Immunodeficiency Virus (HIV) causes progressive immunodeficiency in humans primarily by attacking and destroying:",
    options: ["T-helper lymphocytes (CD4⁺ T cells)", "Cytotoxic killer T cells (CD8⁺)", "B-lymphocytes", "Erythrocytes"],
    correctAnswer: "A",
    solutionSteps: [
      "HIV is a retrovirus that enters macrophages and helper T-lymphocytes (T_H cells) using CD4 receptors.",
      "Inside T_H cells, viral RNA is transcribed to DNA by reverse transcriptase and integrates into the host genome, replicating to produce progeny viruses.",
      "As progeny viruses lyse host cells, there is a progressive and severe depletion in the count of T-helper lymphocytes.",
      "This leads to severe loss of cell-mediated immunity and vulnerability to opportunistic infections (e.g., Mycobacterium, Toxoplasma)."
    ],
    hinglishMentorNote: "HIV virus ka main target T-helper cells (CD4⁺ T cells) hote hain! Inki count girne se body ki immunity completely collapse ho jaati hai.",
    shortcutTrick: "HIV destroys Helper T-lymphocytes (CD4⁺ T cells)."
  },
  {
    qNum: 174,
    subject: "Zoology",
    section: "A",
    chapterName: "Animal Kingdom",
    yearTag: "NEET PYQ",
    prompt: "Flame cells (protonephridia) specialized for osmoregulation and excretion are characteristic features of which animal phylum?",
    options: ["Platyhelminthes (Flatworms)", "Aschelminthes (Roundworms)", "Annelida", "Ctenophora"],
    correctAnswer: "A",
    solutionSteps: [
      "Platyhelminthes (flatworms like Planaria, Fasciola hepatica, Taenia solium) possess specialized excretory structures called flame cells (protonephridia).",
      "They have tufts of flickering cilia resembling a flame.",
      "Their primary function is osmoregulation (water and ionic balance), with excretion being secondary."
    ],
    hinglishMentorNote: "Flame cells (Protonephridia) Platyhelminthes (Flatworms) ka classic excretory aur osmoregulatory organ hai!",
    shortcutTrick: "Flame cells = Platyhelminthes (Flatworms)."
  },
  {
    qNum: 175,
    subject: "Zoology",
    section: "A",
    chapterName: "Structural Organisation in Animals",
    yearTag: "NEET PYQ",
    prompt: "The specialized loose connective tissue located predominantly beneath the skin, whose cells are adapted to store fats and provide thermal insulation, is:",
    options: ["Adipose tissue", "Areolar tissue", "Dense regular tissue", "Hyaline cartilage"],
    correctAnswer: "A",
    solutionSteps: [
      "Adipose tissue is a type of loose connective tissue located mainly beneath the skin.",
      "The cells of this tissue (adipocytes) are specialized to store fats.",
      "The excess of nutrients which are not used immediately are converted into fats and stored in this tissue.",
      "It also serves as an insulating shock-absorbing layer against heat loss."
    ],
    hinglishMentorNote: "Skin ke neeche fat store karne wala loose connective tissue = ADIPOSE TISSUE! Cells ko Adipocytes bolte hain.",
    shortcutTrick: "Fat storing tissue beneath skin = Adipose tissue."
  },
  {
    qNum: 176,
    subject: "Zoology",
    section: "A",
    chapterName: "Breathing and Exchange of Gases",
    yearTag: "NEET PYQ",
    prompt: "Under normal resting physiological conditions, every 100 mL of oxygenated blood delivers approximately how much oxygen to human tissues?",
    options: ["5 mL of O₂", "4 mL of O₂", "15 mL of O₂", "20 mL of O₂"],
    correctAnswer: "A",
    solutionSteps: [
      "100 mL of oxygenated arterial blood carries about 20 mL of oxygen (when 100% saturated).",
      "Under normal resting conditions, tissues extract approximately 25% of this carried oxygen.",
      "Thus, every 100 mL of oxygenated blood delivers approximately 5 mL of O₂ to the tissues.",
      "Similarly, every 100 mL of deoxygenated blood delivers about 4 mL of CO₂ to the alveoli."
    ],
    hinglishMentorNote: "NCERT Highlight: 100 mL oxygenated blood tissues ko 5 mL O₂ deliver karta hai! Aur 100 mL deoxygenated blood alveoli ko 4 mL CO₂ deliver karta hai.",
    shortcutTrick: "100 mL oxygenated blood delivers 5 mL O₂ to tissues."
  },
  {
    qNum: 177,
    subject: "Zoology",
    section: "A",
    chapterName: "Body Fluids and Circulation",
    yearTag: "NEET PYQ",
    prompt: "Erythroblastosis fetalis, a hemolytic condition of the newborn, can occur when an Rh-negative mother carries a fetus with blood group:",
    options: ["Rh-positive, during her second or subsequent pregnancy", "Rh-negative, during her first pregnancy", "Rh-negative, during her second pregnancy", "Rh-positive, exclusively during her first pregnancy"],
    correctAnswer: "A",
    solutionSteps: [
      "Rh incompatibility occurs when an Rh⁻ mother conceives an Rh⁺ fetus.",
      "During delivery of the first child, fetal Rh⁺ red cells may mix with maternal blood, sensitizing the mother to produce anti-Rh antibodies (IgG).",
      "In subsequent pregnancies with an Rh⁺ fetus, maternal anti-Rh antibodies cross the placenta into fetal blood, destroying fetal RBCs.",
      "This leads to severe anemia and jaundice in the newborn, prevented by administering anti-Rh antibodies (RhoGAM) to the mother immediately after delivery."
    ],
    hinglishMentorNote: "Erythroblastosis fetalis: Rh⁻ Mother + Rh⁺ Fetus (2nd pregnancy mein problem aati hai)! First delivery ke baad Anti-Rh antibodies dekar isko roka jata hai.",
    shortcutTrick: "Erythroblastosis fetalis = Rh⁻ mother carrying Rh⁺ 2nd fetus."
  },
  {
    qNum: 178,
    subject: "Zoology",
    section: "A",
    chapterName: "Chemical Coordination and Integration",
    yearTag: "NEET PYQ",
    prompt: "The posterior lobe of the pituitary gland (neurohypophysis or pars nervosa) stores and releases two peptide hormones synthesized originally by the hypothalamus, which are:",
    options: ["Oxytocin and Vasopressin (ADH)", "Growth Hormone and Prolactin", "ACTH and TSH", "LH and FSH"],
    correctAnswer: "A",
    solutionSteps: [
      "The neurohypophysis (pars nervosa), also known as the posterior pituitary, does not synthesize its own hormones.",
      "It stores and releases two hormones: Oxytocin and Vasopressin (Antidiuretic Hormone, ADH).",
      "These hormones are actually synthesized by neurosecretory cells in the hypothalamus and transported axonally down into the posterior pituitary."
    ],
    hinglishMentorNote: "Posterior pituitary (Pars nervosa) khud hormone nahi banata! Hypothalamus mein banne wale Oxytocin aur Vasopressin (ADH) ko store aur release karta hai.",
    shortcutTrick: "Posterior pituitary hormones = Oxytocin & Vasopressin (synthesized in hypothalamus)."
  },
  {
    qNum: 179,
    subject: "Zoology",
    section: "A",
    chapterName: "Human Reproduction",
    yearTag: "NEET PYQ",
    prompt: "The cap-like structure covering the anterior portion of the head of a mature human spermatozoon (the acrosome) is derived during spermiogenesis from the:",
    options: ["Golgi apparatus", "Mitochondria", "Centriole", "Endoplasmic reticulum"],
    correctAnswer: "A",
    solutionSteps: [
      "During spermiogenesis, a round spermatid undergoes extensive metamorphosis into a streamlined motile spermatozoon.",
      "The Golgi apparatus condenses and forms the anterior cap-like acrosome filled with hydrolytic enzymes (hyaluronidase, corona penetrating enzyme, acrosin) to penetrate the ovum during fertilization.",
      "The mitochondria form the middle-piece spiral sheath (nebenkern)."
    ],
    hinglishMentorNote: "Sperm ka Acrosome GOLGI APPARATUS se banta hai! Isme hydrolytic enzymes (hyaluronidase) hote hain jo fertilization ke waqt egg ki wall ko dissolve karte hain.",
    shortcutTrick: "Acrosome is derived from Golgi apparatus."
  },
  {
    qNum: 180,
    subject: "Zoology",
    section: "A",
    chapterName: "Reproductive Health",
    yearTag: "NEET PYQ",
    prompt: "In surgical sterilization of human females (tubectomy), which specific anatomical pathway is surgically interrupted to permanently prevent conception?",
    options: ["A small part of each fallopian tube is removed or tied up through a small incision", "The ovaries are surgically excised completely", "The cervix is permanently cauterized", "The uterine endometrium is ablated"],
    correctAnswer: "A",
    solutionSteps: [
      "Surgical methods (sterilization) block gamete transport and thereby prevent conception.",
      "Sterilization procedure in the female is called 'tubectomy'.",
      "In tubectomy, a small part of the fallopian tube is removed or tied up through a small incision in the abdomen or through vagina.",
      "In males, it is called vasectomy, where a small part of the vas deferens is removed or tied up."
    ],
    hinglishMentorNote: "Female surgical sterilization = TUBECTOMY! Isme fallopian tube ka ek chhota sa part cut karke tie kar dete hain taaki ovum sperm se na mil sake.",
    shortcutTrick: "Tubectomy = Fallopian tube tied/cut."
  },
  {
    qNum: 181,
    subject: "Zoology",
    section: "A",
    chapterName: "Evolution",
    yearTag: "NEET PYQ",
    prompt: "In the famous 1953 abiotic origin-of-life simulation experiment by Stanley Miller and Harold Urey, which gaseous mixture was subjected to high-voltage electric discharges at 800°C?",
    options: ["CH₄, NH₃, H₂, and water vapour", "CH₄, CO₂, N₂, and water vapour", "NH₃, O₂, H₂, and water vapour", "HCN, CO, H₂, and nitrogen"],
    correctAnswer: "A",
    solutionSteps: [
      "Stanley Miller created conditions similar to primitive Earth in a closed flask at 800°C with tungsten electrodes.",
      "He used a reducing mixture of methane (CH₄), ammonia (NH₃), hydrogen gas (H₂), and boiling water vapour.",
      "After running the spark discharge for a week, he observed the formation of simple amino acids (glycine, alanine, aspartic acid), supporting Oparin-Haldane's chemical evolution theory."
    ],
    hinglishMentorNote: "Miller-Urey experiment ki reducing gas mixture: CH₄, NH₃, H₂ (ratio 2:1:2) aur Water Vapour! 800°C spark discharge se amino acids bane the.",
    shortcutTrick: "Miller-Urey gases = CH₄, NH₃, H₂ + Water vapour."
  },
  {
    qNum: 182,
    subject: "Zoology",
    section: "A",
    chapterName: "Human Health and Disease",
    yearTag: "NEET PYQ",
    prompt: "Which antibody isotype is present predominantly in human colostrum (initial milk secreted after parturition) to confer natural passive immunity to the newborn infant?",
    options: ["IgA", "IgG", "IgM", "IgE"],
    correctAnswer: "A",
    solutionSteps: [
      "Colostrum, the yellowish milk produced during the initial few days of lactation, contains abundant secretory IgA antibodies.",
      "These secretory IgA antibodies provide local mucosal immunity in the newborn's gastrointestinal tract, protecting against enteropathogenic infections.",
      "This is a classic example of natural passive immunity."
    ],
    hinglishMentorNote: "Colostrum mein secretory IgA antibody sabse zyada hoti hai jo newborn baby ko natural passive immunity provide karti hai!",
    shortcutTrick: "Colostrum antibody = IgA (Passive immunity)."
  },
  {
    qNum: 183,
    subject: "Zoology",
    section: "A",
    chapterName: "Animal Kingdom",
    yearTag: "NEET PYQ",
    prompt: "Which one of the following chordate classes is characterized by having a cartilaginous endoskeleton, placoid scales on the skin, and the absence of an operculum covering the gill slits?",
    options: ["Chondrichthyes (Cartilaginous fishes)", "Osteichthyes (Bony fishes)", "Cyclostomata", "Amphibia"],
    correctAnswer: "A",
    solutionSteps: [
      "Class Chondrichthyes (e.g., Scoliodon/dogfish, Pristis/sawfish) includes marine fishes with a persistent cartilaginous endoskeleton.",
      "Their skin is tough, containing microscopic tooth-like placoid scales directed backwards.",
      "Gill slits are separate and without an operculum (gill cover).",
      "They lack an air bladder and must swim constantly to avoid sinking."
    ],
    hinglishMentorNote: "Chondrichthyes (Cartilaginous fishes): Placoid scales, No operculum (gill cover absent), No air bladder (constantly swim karna padta hai)!",
    shortcutTrick: "Cartilaginous skeleton + Placoid scales + No operculum = Chondrichthyes."
  },
  {
    qNum: 184,
    subject: "Zoology",
    section: "A",
    chapterName: "Body Fluids and Circulation",
    yearTag: "NEET PYQ",
    prompt: "During each cardiac cycle in a healthy resting human adult, the volume of blood pumped out by each ventricle into circulation (stroke volume) is approximately:",
    options: ["70 mL", "50 mL", "120 mL", "500 mL"],
    correctAnswer: "A",
    solutionSteps: [
      "During a cardiac cycle, each ventricle pumps out approximately 70 mL of blood, which is called the stroke volume.",
      "The cardiac output is defined as the volume of blood pumped out by each ventricle per minute: Cardiac Output = Stroke Volume × Heart Rate.",
      "= 70 mL × 72 beats/min ≈ 5040 mL/min ≈ 5 Litres."
    ],
    hinglishMentorNote: "Har heartbeat par ventricle 70 mL blood pump karta hai (Stroke volume)! Cardiac Output = 70 mL × 72 bpm ≈ 5 L/min.",
    shortcutTrick: "Stroke volume = 70 mL; Cardiac output ≈ 5 L/min."
  },
  {
    qNum: 185,
    subject: "Zoology",
    section: "A",
    chapterName: "Chemical Coordination and Integration",
    yearTag: "NEET PYQ",
    prompt: "The hormone that stimulates glycogenesis, cellular glucose uptake, and utilization by hepatocytes and adipocytes, thereby lowering blood glucose levels (hypoglycemic hormone), is:",
    options: ["Insulin", "Glucagon", "Cortisol", "Adrenaline"],
    correctAnswer: "A",
    solutionSteps: [
      "Insulin is a peptide hormone secreted by the β-cells of the islets of Langerhans in the pancreas.",
      "It acts mainly on hepatocytes and adipocytes, enhancing cellular glucose uptake and utilization.",
      "It stimulates conversion of glucose to glycogen (glycogenesis) in target cells, causing a rapid decrease in blood glucose levels (hypoglycemia).",
      "Glucagon is hyperglycemic."
    ],
    hinglishMentorNote: "Insulin β-cells se nikalta hai aur blood sugar kam karta hai (hypoglycemic)! Glucagon α-cells se nikalta hai aur blood sugar badhata hai (hyperglycemic).",
    shortcutTrick: "Lowers blood glucose = Insulin (from β-cells)."
  },

  // SECTION B: Q186 - Q200 (15 Questions)
  {
    qNum: 186,
    subject: "Zoology",
    section: "B",
    chapterName: "Animal Kingdom",
    yearTag: "NEET PYQ",
    prompt: "The rasping tongue-like organ equipped with transverse rows of chitinous teeth, used for feeding in members of Phylum Mollusca, is known as the:",
    options: ["Radula", "Statocyst", "Ctenidium", "Osphradium"],
    correctAnswer: "A",
    solutionSteps: [
      "Molluscs are soft-bodied animals usually enclosed in a calcareous shell.",
      "The mouth contains a file-like rasping organ for feeding, called radula.",
      "Statocyst is a balancing organ; ctenidia are feather-like gills for respiration; osphradium is a chemoreceptor."
    ],
    hinglishMentorNote: "Mollusca ka feeding organ: Chitinous teeth wala rasping organ RADULA kehlata hai (e.g., Pila, snail)!",
    shortcutTrick: "Molluscan rasping feeding organ = Radula."
  },
  {
    qNum: 187,
    subject: "Zoology",
    section: "B",
    chapterName: "Structural Organisation in Animals",
    yearTag: "NEET PYQ",
    prompt: "In male cockroaches, a pair of short, unjointed filamentous structures attached to the 9th abdominal sternum, which are completely absent in female cockroaches, are the:",
    options: ["Anal styles", "Anal cerci", "Tergites", "Titillators"],
    correctAnswer: "A",
    solutionSteps: [
      "In male cockroaches, the 9th sternum bears a pair of short, unjointed thread-like anal styles.",
      "Anal styles are completely absent in females and serve as a reliable morphological marker for sexual dimorphism.",
      "Anal cerci, by contrast, are 15-segmented jointed structures attached to the 10th tergum in BOTH sexes."
    ],
    hinglishMentorNote: "Cockroach Sexual Dimorphism: Anal styles sirf MALES mein hote hain (9th sternum par)! Anal cerci dono male aur female (10th tergum) mein hote hain.",
    shortcutTrick: "Anal styles = Males only (9th sternum)."
  },
  {
    qNum: 188,
    subject: "Zoology",
    section: "B",
    chapterName: "Breathing and Exchange of Gases",
    yearTag: "NEET PYQ",
    prompt: "The pneumotaxic centre, which can moderate and terminate the duration of inspiration to regulate respiration rate, is situated in the:",
    options: ["Pons region of the brain", "Medulla oblongata", "Cerebellum", "Hypothalamus"],
    correctAnswer: "A",
    solutionSteps: [
      "A specialized respiratory rhythm centre in the medulla oblongata is primarily responsible for the basic rhythm of breathing.",
      "Another centre present in the pons region of the brain, called the pneumotaxic centre, can moderate the functions of the respiratory rhythm centre.",
      "Neural signals from this centre reduce the duration of inspiration and thereby alter the respiratory rate."
    ],
    hinglishMentorNote: "Respiratory rhythm centre Medulla mein hota hai, par Pneumotaxic centre PONS mein hota hai jo inspiration ko switch off karke rate badhata hai!",
    shortcutTrick: "Pneumotaxic centre = Located in Pons."
  },
  {
    qNum: 189,
    subject: "Zoology",
    section: "B",
    chapterName: "Body Fluids and Circulation",
    yearTag: "NEET PYQ",
    prompt: "Which of the following blood vessels carries deoxygenated blood away from the right ventricle into the lungs for oxygenation?",
    options: ["Pulmonary artery", "Pulmonary vein", "Systemic aorta", "Coronary sinus"],
    correctAnswer: "A",
    solutionSteps: [
      "Generally, arteries carry oxygenated blood and veins carry deoxygenated blood.",
      "However, the pulmonary artery carries deoxygenated blood from the right ventricle to the lungs.",
      "The pulmonary veins carry oxygenated blood from the lungs back to the left atrium of the heart."
    ],
    hinglishMentorNote: "Exception Alert: Pulmonary Artery deoxygenated blood lungs tak le jaati hai, aur Pulmonary Vein oxygenated blood heart tak laati hai!",
    shortcutTrick: "Pulmonary artery = Deoxygenated blood from RV to lungs."
  },
  {
    qNum: 190,
    subject: "Zoology",
    section: "B",
    chapterName: "Excretory Products and their Elimination",
    yearTag: "NEET PYQ",
    prompt: "Antidiuretic Hormone (ADH or Vasopressin) prevents excessive water loss from the human body by:",
    options: ["Facilitating water reabsorption from the distal convoluted tubule and collecting duct", "Inhibiting sodium reabsorption in the ascending limb", "Constricting afferent arterioles to reduce GFR", "Promoting profuse micturition"],
    correctAnswer: "A",
    solutionSteps: [
      "An excessive loss of fluid from the body activates osmoreceptors, stimulating the hypothalamus to release ADH (vasopressin) from the neurohypophysis.",
      "ADH facilitates water reabsorption from the later parts of the nephron (DCT and collecting ducts), preventing diuresis.",
      "When body fluid volume is restored, osmoreceptors switch off, suppressing ADH release (negative feedback)."
    ],
    hinglishMentorNote: "ADH (Vasopressin) water reabsorption badhata hai DCT aur Collecting duct se, taaki urine concentrate ho aur diuresis ruk sake!",
    shortcutTrick: "ADH => Increases water reabsorption from DCT & Collecting duct."
  },
  {
    qNum: 191,
    subject: "Zoology",
    section: "B",
    chapterName: "Locomotion and Movement",
    yearTag: "NEET PYQ",
    prompt: "Osteoporosis, an age-related skeletal disorder characterized by decreased bone mass and increased susceptibility to fractures, is most commonly caused in post-menopausal women by:",
    options: ["Decreased level of estrogen", "Excessive secretion of parathyroid hormone", "Hypercalcemia", "Accumulation of uric acid crystals"],
    correctAnswer: "A",
    solutionSteps: [
      "Osteoporosis is an age-related systemic skeletal disorder characterized by decreased bone mineral density and deterioration of microarchitecture of bone tissue.",
      "In post-menopausal women, estrogen deficiency leads to uncoupled bone remodeling where osteoclast-mediated bone resorption outpaces osteoblast-mediated bone formation.",
      "Hence, decreased levels of estrogen are the commonest etiological cause of osteoporosis in elderly females."
    ],
    hinglishMentorNote: "Post-menopausal females mein Estrogen levels kam hone ki wajah se bones weak ho jaati hain aur fractures ka risk badh jaata hai: Osteoporosis!",
    shortcutTrick: "Osteoporosis in elderly women = Decreased estrogen."
  },
  {
    qNum: 192,
    subject: "Zoology",
    section: "B",
    chapterName: "Chemical Coordination and Integration",
    yearTag: "NEET PYQ",
    prompt: "Deficiency of iodine in the human diet impairs the synthesis of thyroid hormones (T₃ and T₄), resulting in enlargement of the thyroid gland, a clinical condition termed:",
    options: ["Simple endemic goitre", "Cushing's syndrome", "Addison's disease", "Acromegaly"],
    correctAnswer: "A",
    solutionSteps: [
      "Iodine is essential for the normal synthesis of thyroid hormones (thyroxine T₄ and triiodothyronine T₃).",
      "Deficiency of iodine in food leads to hypothyroidism.",
      "Due to lack of negative feedback, elevated TSH continuously stimulates the thyroid gland, causing its compensatory enlargement known as simple goitre.",
      "During pregnancy, hypothyroidism causes defective fetal development resulting in cretinism."
    ],
    hinglishMentorNote: "Iodine ki kami se Thyroid hormones (T₃, T₄) nahi ban paate, jisse TSH lagatar thyroid ko stimulate karke bara kar deta hai: Goitre!",
    shortcutTrick: "Dietary iodine deficiency => Simple goitre."
  },
  {
    qNum: 193,
    subject: "Zoology",
    section: "B",
    chapterName: "Human Reproduction",
    yearTag: "NEET PYQ",
    prompt: "Which of the following hormones is produced exclusively during pregnancy by the human placenta and is NOT secreted in non-pregnant females?",
    options: ["Human Chorionic Gonadotropin (hCG)", "Estrogen", "Progesterone", "Luteinizing Hormone (LH)"],
    correctAnswer: "A",
    solutionSteps: [
      "The placenta acts as an endocrine tissue and produces several hormones:",
      "Human Chorionic Gonadotropin (hCG), Human Placental Lactogen (hPL), and Relaxin (secreted by ovary later) are produced in women ONLY during pregnancy.",
      "Estrogen and progesterone are secreted by ovaries in non-pregnant cycling females as well.",
      "hCG maintains the corpus luteum and forms the basis of early urine pregnancy tests (Gravindex)."
    ],
    hinglishMentorNote: "NCERT Point: hCG, hPL aur Relaxin SIRF aur SIRF pregnancy ke dauraan bante hain! Normal non-pregnant females mein hCG absent hota hai.",
    shortcutTrick: "Pregnancy-exclusive hormone = hCG, hPL."
  },
  {
    qNum: 194,
    subject: "Zoology",
    section: "B",
    chapterName: "Reproductive Health",
    yearTag: "NEET PYQ",
    prompt: "In an Assisted Reproductive Technology (ART) procedure, when a zygote or early embryo up to 8 blastomeres is transferred directly into the fallopian tube, the technique is designated as:",
    options: ["ZIFT (Zygote Intra-Fallopian Transfer)", "IUT (Intra-Uterine Transfer)", "GIFT (Gamete Intra-Fallopian Transfer)", "ICSI (Intra-Cytoplasmic Sperm Injection)"],
    correctAnswer: "A",
    solutionSteps: [
      "In test tube baby programmes (in vitro fertilisation, IVF):",
      "The zygote or early embryo with up to 8 blastomeres is transferred into the fallopian tube: ZIFT (Zygote Intra-Fallopian Transfer).",
      "Embryos with more than 8 blastomeres are transferred directly into the uterus: IUT (Intra-Uterine Transfer).",
      "GIFT is transfer of unfertilised ovum; ICSI is direct sperm microinjection into ovum."
    ],
    hinglishMentorNote: "ART Transfer Rules: Up to 8 blastomeres = Fallopian tube mein transfer (ZIFT)! More than 8 blastomeres = Uterus mein transfer (IUT)!",
    shortcutTrick: "Up to 8 blastomeres to fallopian tube = ZIFT."
  },
  {
    qNum: 195,
    subject: "Zoology",
    section: "B",
    chapterName: "Evolution",
    yearTag: "NEET PYQ",
    prompt: "The evolutionary process wherein an ancestral stock radiates outward into different geographic niches, developing diverse morphological adaptations (such as Darwin's finches with distinct beak shapes), is called:",
    options: ["Adaptive radiation", "Convergent evolution", "Parallel evolution", "Saltation"],
    correctAnswer: "A",
    solutionSteps: [
      "Adaptive radiation is the process of evolution of different species in a given geographical area starting from a point and literally radiating to other areas of geography (habitats).",
      "Darwin's finches in the Galápagos Islands represent one of the best examples of this phenomenon.",
      "From original seed-eating features, many other forms with altered beaks arose, enabling them to become insectivorous and vegetarian finches.",
      "Another example is Australian marsupials."
    ],
    hinglishMentorNote: "Darwin's Finches aur Australian Marsupials ADAPTIVE RADIATION ke textbook examples hain! Ek point/ancestor se start hokar alag alag habitats mein diversify hona.",
    shortcutTrick: "Darwin's finches beak diversification = Adaptive radiation."
  },
  {
    qNum: 196,
    subject: "Zoology",
    section: "B",
    chapterName: "Human Health and Disease",
    yearTag: "NEET PYQ",
    prompt: "The Widal test is a serological diagnostic agglutination test used specifically for the clinical confirmation of:",
    options: ["Typhoid fever (Salmonella enterica serovar Typhi)", "Pneumonia", "Tuberculosis", "Malaria"],
    correctAnswer: "A",
    solutionSteps: [
      "Typhoid fever is caused by the pathogenic bacterium Salmonella typhi, transmitted via contaminated food and water.",
      "Pathogens enter the small intestine, causing sustained high fever (39° to 40°C), stomach pain, constipation, and intestinal perforation in severe cases.",
      "Typhoid fever is clinically confirmed in laboratories by the Widal test (detecting anti-O and anti-H agglutinin antibodies)."
    ],
    hinglishMentorNote: "Widal test = Typhoid fever (Salmonella typhi) ka confirmatory diagnostic test!",
    shortcutTrick: "Widal test confirms = Typhoid fever."
  },
  {
    qNum: 197,
    subject: "Zoology",
    section: "B",
    chapterName: "Animal Kingdom",
    yearTag: "NEET PYQ",
    prompt: "In Phylum Hemichordata (such as Balanoglossus), the body is cylindrical and divided into three distinct anatomical regions:",
    options: ["Anterior proboscis, collar, and long trunk", "Head, thorax, and abdomen", "Cephalothorax and abdomen", "Head, neck, and trunk"],
    correctAnswer: "A",
    solutionSteps: [
      "Hemichordata was earlier considered a subphylum under Chordata, but is now treated as a separate non-chordate phylum.",
      "Hemichordates are worm-like marine animals with organ-system level organization.",
      "The body is cylindrical and consists of an anterior proboscis (with proboscis gland for excretion), a collar, and a long trunk."
    ],
    hinglishMentorNote: "Balanoglossus (Hemichordata) ki body 3 parts mein bati hoti hai: Anterior Proboscis, Collar, aur Long Trunk!",
    shortcutTrick: "Hemichordate body = Proboscis, Collar, and Trunk."
  },
  {
    qNum: 198,
    subject: "Zoology",
    section: "B",
    chapterName: "Breathing and Exchange of Gases",
    yearTag: "NEET PYQ",
    prompt: "The zinc-containing metalloenzyme present in exceptionally high concentration in red blood cells that accelerates the reversible hydration of CO₂ (CO₂ + H₂O ⇌ H₂CO₃) by millions of times is:",
    options: ["Carbonic anhydrase", "Carboxypeptidase", "Thrombokinase", "Pyruvate kinase"],
    correctAnswer: "A",
    solutionSteps: [
      "RBCs contain a very high concentration of the enzyme carbonic anhydrase, and minute quantities of the same are present in the plasma too.",
      "This zinc-containing enzyme facilitates the reaction in both directions:",
      "CO₂ + H₂O ⇌ H₂CO₃ ⇌ HCO₃⁻ + H⁺.",
      "At tissue level where pCO₂ is high, it forms HCO₃⁻; at alveolar level where pCO₂ is low, it releases CO₂ and H₂O."
    ],
    hinglishMentorNote: "Carbonic Anhydrase fastest enzyme mana jata hai! Ye RBCs mein bohot zyada hota hai aur CO₂ + H₂O ⇌ H₂CO₃ reaction ko super-fast accelerate karta hai.",
    shortcutTrick: "RBC enzyme for CO₂ hydration = Carbonic anhydrase."
  },
  {
    qNum: 199,
    subject: "Zoology",
    section: "B",
    chapterName: "Human Reproduction",
    yearTag: "NEET PYQ",
    prompt: "During early human embryonic development, implantation of the embryo into the endometrium of the uterus typically takes place at which stage?",
    options: ["Blastocyst stage (blastula)", "Morula stage", "Gastrula stage", "Zygote stage"],
    correctAnswer: "A",
    solutionSteps: [
      "Cleavage divisions in the zygote form a solid sphere of 8 to 16 blastomeres called a morula.",
      "The morula continues to divide and transforms into a hollow ball of cells called the blastocyst as it moves into the uterus.",
      "The blastocyst contains an outer trophoblast layer and an inner cell mass.",
      "The trophoblast attaches to the uterine endometrium, and the blastocyst becomes embedded into it (implantation) on about day 6 to 7 post-fertilization."
    ],
    hinglishMentorNote: "Implantation hamesha BLASTOCYST stage par uterine endometrium mein hota hai! Trophoblast layer endometrium se attach hoti hai.",
    shortcutTrick: "Implantation occurs at = Blastocyst stage."
  },
  {
    qNum: 200,
    subject: "Zoology",
    section: "B",
    chapterName: "Human Health and Disease",
    yearTag: "NEET PYQ",
    prompt: "The property of normal animal cells by virtue of which contact with other neighbouring cells inhibits their uncontrolled proliferation is called:",
    options: ["Contact inhibition", "Metastasis", "Angiogenesis", "Apoptosis"],
    correctAnswer: "A",
    solutionSteps: [
      "Normal somatic cells show a regulatory phenomenon called contact inhibition: when they come into physical contact with other cells, further mitotic division is inhibited.",
      "Cancer cells lose this vital regulatory property of contact inhibition.",
      "As a result, cancer cells continue to divide uncontrollably even when in dense contact, piling up to form masses of cells called tumors."
    ],
    hinglishMentorNote: "Normal cells aapas mein touch hone par divide karna band kar dete hain (Contact Inhibition). Cancer cells ye property kho dete hain aur be-hisaab divide karte hain!",
    shortcutTrick: "Inhibition of cell division upon contact = Contact inhibition (lost in cancer)."
  }
];

module.exports = { ZOOLOGY_QUESTIONS };
