import type { FormulaSheet } from './formulaSheets';

export const BIOLOGY_FORMULA_SHEETS: FormulaSheet[] = [
  // ================= CLASS 11 BIOLOGY (NEET) =================
  {
    id: 'fs-bio-diversity',
    chapterId: 'neet-bio-diversity',
    subject: 'Biology',
    classLevel: '11',
    chapterName: 'Living World & Biological Classification',
    tracks: ['NEET'],
    highYieldTag: 'NCERT Direct · 3-4 Qs',
    formulas: [
      {
        label: 'Taxonomic Hierarchy (Descending Order)',
        expr: 'Kingdom $\\to$ Phylum/Division $\\to$ Class $\\to$ Order $\\to$ Family $\\to$ Genus $\\to$ Species',
      },
      {
        label: 'Binomial Nomenclature Rules',
        expr: 'Latin/Latinized, printed in italics; Genus capitalized, specific epithet lowercase; Author abbr. in Roman (e.g. *Mangifera indica* Linn.)',
      },
      {
        label: 'Whittaker Five-Kingdom Basis',
        expr: 'Cell structure, body organization, mode of nutrition, reproduction, and phylogenetic relationships',
      },
      {
        label: 'Protista & Fungi Classes',
        expr: 'Diatoms (silica cell walls); Euglenoids (pellicle); Phycomycetes (coenocytic aseptate); Ascomycetes (sac fungi, exog. conidia); Basidiomycetes (clamp/club fungi, no sex organs)',
      },
      {
        label: 'Viruses, Viroids, Prions & Lichens',
        expr: 'Viroid = free infectious low-MW RNA (no protein coat, PSTVd); Prion = abnormally folded protein (BSE/CJD); Lichen = Phycobiont (algae) + Mycobiont (fungi)',
      },
    ],
    examTraps: [
      'Ascomycetes produce ascospores ENDOGENOUSLY in an ascus, whereas Basidiomycetes produce basidiospores EXOGENOUSLY on a basidium.',
      'Mycoplasma completely lack a cell wall, are the smallest living cells known, and can survive without oxygen.',
    ],
  },
  {
    id: 'fs-bio-plant-kingdom',
    chapterId: 'neet-bio-plant-kingdom',
    subject: 'Biology',
    classLevel: '11',
    chapterName: 'Plant Kingdom & Morphology',
    tracks: ['NEET'],
    highYieldTag: 'High Yield · 5-6 Qs',
    formulas: [
      {
        label: 'Algae Classes: Pigments & Stored Food',
        expr: 'Chlorophyceae (Chl $a, b$; Starch); Phaeophyceae (Chl $a, c$ + Fucoxanthin; Laminarin/Mannitol); Rhodophyceae (Chl $a, d$ + Phycoerythrin; Floridean starch)',
      },
      {
        label: 'Bryophytes vs Pteridophytes vs Gymnosperms',
        expr: 'Bryophytes: haploid gametophyte dominant; Pteridophytes/Gymnosperms/Angiosperms: diploid sporophyte dominant',
      },
      {
        label: 'Aestivation & Placentation Key Examples',
        expr: 'Valvate (Calotropis); Twisted (China rose, Cotton); Imbricate (Cassia, Gulmohar); Vexillary (Pea); Axile (Tomato, Lemon); Free-central (Dianthus, Primrose)',
      },
      {
        label: 'Floral Symmetry & Ovary Position',
        expr: 'Actinomorphic (Mustard, Datura, Chilli); Zygomorphic (Pea, Gulmohar, Bean); Epigynous/Inferior ovary (Guava, Cucumber, Ray florets of Sunflower)',
      },
      {
        label: 'Vascular Bundles & Stomatal Apparatus',
        expr: 'Conjoint closed (Monocot stem, no cambium); Conjoint open (Dicot stem); Radial (Roots); Casparian strips of suberin in endodermis',
      },
      {
        label: 'Dicot vs Monocot Anatomy & Bulliform Cells',
        expr: 'Root: Dicot (2–4 xylem, small pith) vs Monocot (polyarch $>6$, large pith); Stem: Dicot (ring, open) vs Monocot (scattered, closed); Leaf: Monocot has undifferentiated mesophyll & adaxial Bulliform cells (curl leaves in water stress)',
      },
      {
        label: 'Key Floral Formulas (NCERT Families)',
        expr: 'Brassicaceae: $\\oplus$ bisexual $\\text{K}_{2+2}\\text{C}_4\\text{A}_{2+4}\\underline{\\text{G}}_{(2)}$; Fabaceae: $\\%$ bisexual $\\text{K}_{(5)}\\text{C}_{1+2+(2)}\\text{A}_{(9)+1}\\underline{\\text{G}}_1$; Solanaceae: $\\oplus$ bisexual $\\text{K}_{(5)}\\widehat{\\text{C}_{(5)}\\text{A}_5}\\underline{\\text{G}}_{(2)}$; Liliaceae: $\\oplus$ bisexual $\\widehat{\\text{P}_{(3+3)}\\text{A}_{3+3}}\\underline{\\text{G}}_{(3)}$; Malvaceae: $\\oplus$ bisexual $\\text{Epi}_{3\\text{-}7}\\text{K}_{(5)}\\text{C}_5\\text{A}_{(\\infty)}\\underline{\\text{G}}_{(5\\text{-}\\infty)}$',
      },
    ],
    examTraps: [
      'Rhodophyceae (Red algae) have NO flagellated/motile stages at any point in their life cycle!',
      'Gymnosperms have HAPLOID ($n$) endosperm formed BEFORE fertilization, whereas Angiosperms have TRIPLOID ($3n$) endosperm formed AFTER triple fusion.',
    ],
  },
  {
    id: 'fs-bio-animal-kingdom',
    chapterId: 'neet-bio-animal-kingdom',
    subject: 'Biology',
    classLevel: '11',
    chapterName: 'Animal Kingdom',
    tracks: ['NEET'],
    highYieldTag: 'High Yield · 3-4 Qs',
    formulas: [
      {
        label: 'Symmetry, Coelom & Metamerism',
        expr: 'Radial: Coelenterates, Ctenophores, adult Echinoderms; Pseudocoelomate: Aschelminthes; True metamerism: Annelida, Arthropoda, Chordata',
      },
      {
        label: 'Phylum Signature Structures',
        expr: 'Porifera (Choanocytes, water canal system); Cnidaria (Cnidoblasts); Ctenophora (8 ciliated comb plates, bioluminescence); Echinodermata (Water vascular system)',
      },
      {
        label: 'Excretory & Special Organs',
        expr: 'Platyhelminthes (Flame cells); Annelida (Nephridia); Arthropoda (Malpighian tubules); Hemichordata (Proboscis gland); Mollusca (Radula)',
      },
      {
        label: 'Chordata Fundamental Triad',
        expr: 'Notochord + Dorsal hollow single nerve cord + Paired pharyngeal gill slits (present at least in embryo)',
      },
      {
        label: 'Chondrichthyes vs Osteichthyes',
        expr: 'Chondrichthyes: ventral mouth, placoid scales, NO operculum, NO air bladder (must swim constantly); Osteichthyes: terminal mouth, cycloid/ctenoid, operculum + air bladder',
      },
    ],
    examTraps: [
      'Porifera has a water CANAL (transport) system, whereas Echinodermata has a water VASCULAR system — never confuse the two!',
      'Cyclostomata (Petromyzon/Myxine) are jawless vertebrates with a circular sucking mouth and 6–15 pairs of gill slits.',
    ],
  },
  {
    id: 'fs-bio-structural-animals',
    chapterId: 'neet-bio-animal-kingdom',
    subject: 'Biology',
    classLevel: '11',
    chapterName: 'Structural Organisation in Animals (Tissues & Frog)',
    tracks: ['NEET'],
    highYieldTag: 'NCERT Direct · 3-4 Qs',
    formulas: [
      {
        label: 'Epithelial Tissue Types & Locations',
        expr: 'Squamous (diffusion: alveoli, Bowman’s capsule); Cuboidal (PCT, ducts); Columnar (stomach, intestine); Ciliated (bronchioles, fallopian tubes); Glandular (unicellular goblet vs multicellular salivary)',
      },
      {
        label: 'Connective Tissue: Loose, Dense & Specialized',
        expr: 'Loose: Areolar, Adipose; Dense regular: Tendon (muscle to bone), Ligament (bone to bone); Specialized: Cartilage (chondrocytes in lacunae, pliable), Bone (osteocytes, $\\mathrm{Ca^{2+}}$ salts), Blood',
      },
      {
        label: 'Muscular Tissue Comparison',
        expr: 'Skeletal: striated, voluntary, multinucleated; Smooth: non-striated, involuntary, fusiform; Cardiac: striated, involuntary, uninucleate, intercalated discs (communication junctions)',
      },
      {
        label: 'Frog (*Rana tigrina*): Respiration & Circulation',
        expr: 'Poikilothermic (aestivation & hibernation); Cutaneous (water/sleep), buccal & pulmonary respiration; 3-chambered heart (2 atria, 1 ventricle; sinus venosus + conus arteriosus); Nucleated oval RBCs',
      },
      {
        label: 'Frog: Excretion, Nervous & Reproduction',
        expr: 'Mesonephric kidneys, Ureotelic; 10 pairs cranial nerves; Tympanum (hearing + balance); Male: vocal sacs + copulatory pad on 1st forelimb digit; External fertilization, tadpole larva',
      },
    ],
    examTraps: [
      'Tendon connects MUSCLE to BONE (dense regular CT), whereas Ligament connects BONE to BONE.',
      'Frog has a 3-chambered heart, nucleated RBCs, renal + hepatic portal systems, and 10 pairs of cranial nerves (humans have 12 pairs).',
    ],
  },
  {
    id: 'fs-bio-cell',
    chapterId: 'neet-bio-cell',
    subject: 'Biology',
    classLevel: '11',
    chapterName: 'Cell: Structure, Cycle & Division',
    tracks: ['NEET'],
    highYieldTag: 'High Yield · 4-5 Qs',
    formulas: [
      {
        label: 'Ribosomes & Endomembrane System',
        expr: 'Prokaryotes: $70\\text{S}$ ($50\\text{S}+30\\text{S}$); Eukaryotes: $80\\text{S}$ ($60\\text{S}+40\\text{S}$); Endomembrane = ER + Golgi + Lysosomes + Vacuoles',
      },
      {
        label: 'Interphase Sub-phases & DNA Content',
        expr: '$G_1$ ($2n, 2C$) $\\to$ $S$ (DNA & centriole duplicate: $2n, 4C$) $\\to$ $G_2$ ($2n, 4C$, tubulin synthesis)',
      },
      {
        label: 'Prophase I Stages (Meiosis I)',
        expr: 'Leptotene (condense) $\\to$ Zygotene (synapsis, bivalent) $\\to$ Pachytene (crossing over via recombinase) $\\to$ Diplotene (chiasmata X) $\\to$ Diakinesis (terminalisation)',
      },
      {
        label: 'Anaphase I vs Anaphase II',
        expr: 'Anaphase I: homologous chromosomes separate (centromeres do NOT split); Anaphase II / Mitosis Anaphase: centromeres split & sister chromatids separate',
      },
      {
        label: 'Mitochondria & Chloroplast',
        expr: 'Semi-autonomous organelles with double membrane, circular dsDNA, and $70\\text{S}$ ribosomes',
      },
    ],
    examTraps: [
      'In S-phase, DNA quantity doubles ($2C \\to 4C$), but chromosome number ($2n$) stays CONSTANT!',
      'Peroxisomes, Mitochondria, and Chloroplasts are NOT part of the endomembrane system because their functions are not coordinated with ER/Golgi.',
    ],
  },
  {
    id: 'fs-bio-biomolecules',
    chapterId: 'neet-bio-biomolecules',
    subject: 'Biology',
    classLevel: '11',
    chapterName: 'Biomolecules & Enzymes',
    tracks: ['NEET'],
    highYieldTag: 'NCERT Direct · 3-4 Qs',
    formulas: [
      {
        label: 'Biopolymer Bonds',
        expr: 'Proteins: Peptide bond; Polysaccharides: Glycosidic bond; Nucleic acids: $3\'\\text{-}5\'$ Phosphodiester bond',
      },
      {
        label: 'Protein Structure Levels & Examples',
        expr: 'Primary (sequence); Secondary ($\\alpha$-helix / $\\beta$-sheet); Tertiary (hollow woolen ball, active enzyme); Quaternary (Haemoglobin: $2\\alpha + 2\\beta$)',
      },
      {
        label: 'Primary vs Secondary Metabolites',
        expr: 'Alkaloids (Morphine, Codeine), Lectins (Concanavalin A), Toxins (Abrin, Ricin), Drugs (Vinblastin, Curcumin), Polymeric (Rubber, Gums, Cellulose)',
      },
      {
        label: 'Enzyme Kinetics ($V_{\\max}$ & $K_m$)',
        expr: '$K_m = [S]$ at $v = \\frac{1}{2}V_{\\max}$; Competitive inhibitor (e.g. Malonate on Succinate DH): $V_{\\max}$ unchanged, $K_m$ INCREASES',
      },
      {
        label: 'Enzyme Classes (IUB 6 Classes)',
        expr: '1. Oxidoreductases 2. Transferases 3. Hydrolases 4. Lyases (non-hydrolytic double bond) 5. Isomerases 6. Ligases (ATP-linked joining)',
      },
    ],
    examTraps: [
      'Collagen is the most abundant protein in the ANIMAL world, while RuBisCO is the most abundant protein in the WHOLE BIOSPHERE.',
      'Competitive inhibition can be overcome by raising substrate concentration $[S]$ ($V_{\\max}$ remains same, apparent $K_m$ increases).',
    ],
  },
  {
    id: 'fs-bio-plant-phys',
    chapterId: 'neet-bio-plant',
    subject: 'Biology',
    classLevel: '11',
    chapterName: 'Plant Physiology (Photosynthesis, Respiration & PGRs)',
    tracks: ['NEET'],
    highYieldTag: 'High Yield · 5-6 Qs',
    formulas: [
      {
        label: 'Z-Scheme vs Cyclic Photophosphorylation',
        expr: 'Non-cyclic (PS II $P_{680}$ + PS I $P_{700}$): $\\text{ATP} + \\text{NADPH} + \\mathrm{O_2}$; Cyclic (PS I only in stroma lamellae): ATP only',
      },
      {
        label: 'Calvin ($C_3$) & Hatch-Slack ($C_4$) Stoichiometry',
        expr: '$1$ Glucose ($C_3$): $18\\text{ ATP} + 12\\text{ NADPH}$; $C_4$ (Kranz anatomy): $30\\text{ ATP} + 12\\text{ NADPH}$ (PEPcase in mesophyll, RuBisCO in bundle sheath)',
      },
      {
        label: 'Cellular Respiration ATP Accounting',
        expr: 'Glycolysis: $2\\text{ ATP} + 2\\text{ NADH}$; Link + Krebs ($\\times 2$): $2\\text{ GTP} + 8\\text{ NADH} + 2\\text{ FADH}_2$; Net aerobic $\\approx 38\\text{ ATP}$',
      },
      {
        label: 'Respiratory Quotient ($\\text{RQ} = \\text{CO}_2\\text{ evolved} / \\text{O}_2\\text{ consumed}$)',
        expr: 'Carbohydrates $= 1.0$; Proteins $\\approx 0.9$; Fats (Tripalmitin) $\\approx 0.7$; Organic acids $> 1$',
      },
      {
        label: 'Plant Growth Regulators (PGRs)',
        expr: 'Auxin (apical dominance, xylem diff.); Gibberellin (bolting, malting); Cytokinin (cell division, delays senescence); Ethylene (ripening, triple response); ABA (stress/stomatal closure)',
      },
      {
        label: 'Photorespiration ($C_2$ Cycle) & Limiting Factors',
        expr: 'Organelle sequence: Chloroplast $\\to$ Peroxisome $\\to$ Mitochondria (wasteful: no ATP/NADPH made, releases $\\mathrm{CO_2}$); Blackman’s Law: rate limited by factor nearest its minimal value ($\\mathrm{CO_2}$ in nature)',
      },
      {
        label: 'Mitochondrial ETS Complexes (I–V)',
        expr: 'I: NADH DH; II: Succinate DH; III: Cyt $bc_1$; IV: Cyt $c$ oxidase (Cyt $a, a_3$ + $2\\text{ Cu}$; $\\mathrm{O_2}$ terminal acceptor); V: ATP synthase ($F_0$ channel + $F_1$ catalytic head)',
      },
    ],
    examTraps: [
      'C4 plants lack photorespiration because Kranz anatomy concentrates $\\mathrm{CO_2}$ around RuBisCO in bundle sheath cells.',
      'Cytochrome $c$ is a small mobile protein attached to the OUTER surface of the inner mitochondrial membrane.',
    ],
  },
  {
    id: 'fs-bio-resp-circ',
    chapterId: 'neet-bio-human-digestion-respiration',
    subject: 'Biology',
    classLevel: '11',
    chapterName: 'Breathing & Body Fluids (Circulation)',
    tracks: ['NEET'],
    highYieldTag: 'High Yield · 4-5 Qs',
    formulas: [
      {
        label: 'Lung Volumes & Capacities',
        expr: '$\\text{TV} = 500\\text{ mL}$, $\\text{IRV} = 2500$–$3000$, $\\text{ERV} = 1000$–$1100$, $\\text{RV} = 1100$–$1200\\text{ mL}$; $\\text{VC} = \\text{TV} + \\text{IRV} + \\text{ERV}$, $\\text{TLC} = \\text{VC} + \\text{RV}$',
      },
      {
        label: 'Partial Pressures ($p\\mathrm{O_2} / p\\mathrm{CO_2}$ in mmHg)',
        expr: 'Alveoli: $104 / 40$; Oxy. blood: $95 / 40$; Deoxy. blood / Tissues: $40 / 45$',
      },
      {
        label: '$\\mathrm{O_2}$ & $\\mathrm{CO_2}$ Blood Transport',
        expr: '$\\mathrm{O_2}$: $97\\%$ Oxyhaemoglobin, $3\\%$ plasma; $\\mathrm{CO_2}$: $70\\%$ $\\mathrm{HCO_3^-}$, $20$–$25\\%$ carbamino-Hb, $7\\%$ dissolved',
      },
      {
        label: 'Cardiac Cycle ($0.8\\text{ s}$) & Cardiac Output',
        expr: '$\\text{CO} = \\text{SV } (70\\text{ mL}) \\times \\text{HR } (72/\\text{min}) \\approx 5\\text{ L/min}$; Sounds: Lub (AV close), Dub (Semilunar close)',
      },
      {
        label: 'ECG Waves & ABO Compatibility',
        expr: 'P (atrial depol.), QRS (ventricular depol.), T (ventricular repol.); Universal donor: $\\mathrm{O^-}$; Universal recipient: $\\mathrm{AB^+}$',
      },
    ],
    examTraps: [
      'Right shift of $\\mathrm{O_2}$-Hb dissociation curve (Bohr effect): High $p\\mathrm{CO_2}$, High $\\mathrm{H^+}$ (low pH), High Temp; Left shift favours $\\mathrm{O_2}$ loading at alveoli.',
      'Chloride shift (Hamburger phenomenon): $\\mathrm{HCO_3^-}$ exits RBCs into plasma in exchange for $\\mathrm{Cl^-}$ at tissues; reverse occurs at alveoli.',
    ],
  },
  {
    id: 'fs-bio-excr-neural',
    chapterId: 'neet-bio-human-excretion-neural',
    subject: 'Biology',
    classLevel: '11',
    chapterName: 'Excretion, Locomotion, Neural & Endocrine',
    tracks: ['NEET'],
    highYieldTag: 'High Weightage · 6-8 Qs',
    formulas: [
      {
        label: 'GFR & RAAS Regulation',
        expr: '$\\text{GFR} \\approx 125\\text{ mL/min}$ ($180\\text{ L/day}$); Low GFR $\\implies$ JG cells release Renin $\\to$ Angiotensin II (vasoconstrictor + Aldosterone); ANF opposes RAAS',
      },
      {
        label: 'Nephron Segment Reabsorption',
        expr: 'PCT: $70$–$80\\%$ electrolytes & water; Descending Loop: water only; Ascending Loop: electrolytes only; DCT: conditional $\\mathrm{Na^+}/\\mathrm{H_2O}$',
      },
      {
        label: 'Muscle Contraction & Sarcomere',
        expr: '$\\mathrm{Ca^{2+}}$ binds Troponin-C; During contraction: I-band & H-zone shorten, A-band length stays CONSTANT',
      },
      {
        label: 'Nerve Impulse & Synapse',
        expr: 'Resting potential $= -70\\text{ mV}$ ($3\\mathrm{Na^+}$ out / $2\\mathrm{K^+}$ in); Depolarization: $\\mathrm{Na^+}$ influx; Repolarization: $\\mathrm{K^+}$ efflux',
      },
      {
        label: 'Hormone Mechanism & Key Endocrine Pairs',
        expr: 'Peptide/Catecholamine: membrane receptor + 2nd messenger (cAMP, $\\mathrm{IP_3, Ca^{2+}}$); Steroid/Thyroid: nuclear receptor; Hypothalamus (synthesizes ADH/Oxytocin, stored in post. pituitary); Ant. Pituitary (GH, PRL, TSH, ACTH, LH, FSH)',
      },
      {
        label: 'Endocrine Glands: Ca²⁺, Stress, Sugar & Immunity',
        expr: 'Thyroid ($T_3/T_4$ BMR; TCT lowers $\\mathrm{Ca^{2+}}$) vs PTH (raises $\\mathrm{Ca^{2+}}$); Adrenal cortex (Aldosterone, Cortisol) & medulla (Adrenaline/NA); Pancreas ($\\alpha$: Glucagon, $\\beta$: Insulin); Pineal (Melatonin); Thymus (Thymosins: T-cells)',
      },
      {
        label: 'Joints Classification & Brain Parts',
        expr: 'Joints: Fibrous (sutures), Cartilaginous (intervertebral discs), Synovial (Ball & socket, Hinge, Pivot, Gliding, Saddle); Brain: Forebrain (Cerebrum, Thalamus, Hypothalamus, Limbic system), Midbrain (Corpora quadrigemina), Hindbrain (Pons, Cerebellum, Medulla)',
      },
    ],
    examTraps: [
      'A-band width NEVER changes during skeletal muscle contraction — only the I-band and H-zone shorten as actin slides over myosin.',
      'Counter-current mechanism: Henle’s loop and Vasa recta maintain medullary osmolarity gradient ($300 \\to 1200\\text{ mOsmol/L}$); Vasa recta carries blood in opposite direction to Henle’s loop.',
    ],
  },

  // ================= CLASS 12 BIOLOGY (NEET) =================
  {
    id: 'fs-bio-plant-repro',
    chapterId: 'neet-bio-reproduction-plants',
    subject: 'Biology',
    classLevel: '12',
    chapterName: 'Sexual Reproduction in Flowering Plants',
    tracks: ['NEET'],
    highYieldTag: 'High Yield · 3-4 Qs',
    formulas: [
      {
        label: 'Anther Wall & Pollen Structure',
        expr: '4 layers (outer to inner): Epidermis, Endothecium, Middle layers, Tapetum (nutritive, polyploid); Exine = Sporopollenin',
      },
      {
        label: 'Typical Embryo Sac (Polygonum Type)',
        expr: 'Monosporic, 7-celled & 8-nucleate mature embryo sac (3 antipodals, 1 central cell with 2 polar nuclei, 2 synergids + 1 egg)',
      },
      {
        label: 'Pollination Types',
        expr: 'Autogamy (same flower); Geitonogamy (genetically autogamy, functionally cross); Xenogamy (genetically distinct); Wind = feathery stigma, non-sticky pollen',
      },
      {
        label: 'Double Fertilization Ploidy',
        expr: 'Syngamy: $n + n \\to 2n$ Zygote; Triple fusion: $n + (n + n) \\to 3n$ Primary Endosperm Nucleus (PEN)',
      },
      {
        label: 'Seed Examples & Apomixis',
        expr: 'Albuminous: Wheat, Maize, Castor; Non-albuminous: Pea, Groundnut; Perisperm (persistent nucellus): Black pepper, Beet; Apomixis: Citrus, Mango (nucellar polyembryony)',
      },
    ],
    examTraps: [
      '1 meiotic division produces 4 microspores (pollen) in anther, whereas in ovule 3 megaspores degenerate leaving ONLY 1 functional megaspore.',
      'Geitonogamy requires a pollinating agent yet brings NO genetic variation.',
    ],
  },
  {
    id: 'fs-bio-human-repro',
    chapterId: 'neet-bio-human-reproduction',
    subject: 'Biology',
    classLevel: '12',
    chapterName: 'Human Reproduction & Reproductive Health',
    tracks: ['NEET'],
    highYieldTag: 'High Yield · 4-5 Qs',
    formulas: [
      {
        label: 'Spermatogenesis vs Oogenesis Output',
        expr: '1 Primary spermatocyte ($2n$) $\\to$ 4 haploid sperms ($n$); 1 Primary oocyte ($2n$, arrested in Diplotene) $\\to$ 1 ovum ($n$) + polar bodies',
      },
      {
        label: 'Hormonal Regulation & Menstrual Cycle',
        expr: 'Day 14 LH surge induces ovulation; Corpus luteum secretes Progesterone (maintains endometrium); Ovary secretes Relaxin (later phase of pregnancy); Placenta produces hCG, hPL, Estrogens, Progestogens',
      },
      {
        label: 'Male & Female Ploidy Checkpoints',
        expr: 'Spermatogonia & Primary spermatocyte $= 2n$; Secondary spermatocyte & Spermatid $= n$',
      },
      {
        label: 'Contraceptives Classification',
        expr: 'Non-medicated IUD: Lippes loop; Cu-releasing: CuT, Cu7, Multiload 375; Hormone-releasing: Progestasert, LNG-20; Oral pill Saheli = non-steroidal weekly',
      },
      {
        label: 'ART Procedures ($< 8$ vs $> 8$ Blastomeres)',
        expr: 'ZIFT: zygote/up to 8 blastomeres into fallopian tube; IUT: $> 8$ blastomeres into uterus; GIFT: ovum into fallopian tube',
      },
    ],
    examTraps: [
      'Secondary oocyte stays arrested at METAPHASE II until sperm entry triggers completion of Meiosis II!',
      'IUI vs GIFT vs ZIFT: ICSI directly injects sperm into ovum cytoplasm in vitro; GIFT transfers gametes for IN VIVO fertilization.',
    ],
  },
  {
    id: 'fs-bio-genetics',
    chapterId: 'neet-bio-genetics',
    subject: 'Biology',
    classLevel: '12',
    chapterName: 'Principles of Inheritance & Variation',
    tracks: ['NEET'],
    highYieldTag: 'Top Weightage · 5-6 Qs',
    formulas: [
      {
        label: 'Mendelian Monohybrid & Dihybrid Ratios',
        expr: 'Monohybrid $F_2$: $3:1$ (pheno), $1:2:1$ (geno); Dihybrid $F_2$: $9:3:3:1$ ($9$ genotypic classes); Dihybrid test cross: $1:1:1:1$',
      },
      {
        label: 'Gametes & Genotypes Formula ($n$ heterozygous loci)',
        expr: 'Types of gametes $= 2^n$; Total $F_2$ genotypes $= 3^n$; Phenotypes $= 2^n$ (complete dominance)',
      },
      {
        label: 'Sex Determination Systems',
        expr: 'XX-XY (Humans, Drosophila); XX-XO (Grasshopper — male heterogametic); ZZ-ZW (Birds — female heterogametic); Haplodiploidy (Honeybee)',
      },
      {
        label: 'Mendelian vs Chromosomal Disorders',
        expr: 'Autosomal Recessive: Sickle-cell, PKU, Thalassemia; X-linked Recessive: Haemophilia, Colour blindness; Trisomy 21: Down ($47$); XXY: Klinefelter ($47$); XO: Turner ($45$)',
      },
      {
        label: 'Linkage & Recombination Distance',
        expr: '$1\\%\\text{ recombination frequency} = 1\\text{ centiMorgan (cM)}$ (max $50\\%$ even when genes are far apart on same chromosome)',
      },
    ],
    examTraps: [
      'Both Phenotypic AND Genotypic $F_2$ ratio in Incomplete Dominance (Snapdragon) and Codominance (AB blood group) become $1:2:1$!',
      'In pedigree charts, if BOTH unaffected parents have an affected child, the trait MUST be RECESSIVE.',
    ],
  },
  {
    id: 'fs-bio-mol-basis',
    chapterId: 'neet-bio-mol',
    subject: 'Biology',
    classLevel: '12',
    chapterName: 'Molecular Basis of Inheritance',
    tracks: ['NEET'],
    highYieldTag: 'Top Weightage · 5-6 Qs',
    formulas: [
      {
        label: 'Chargaff’s Rule & DNA Dimensions (B-DNA)',
        expr: '$A = T$, $G = C$, $\\frac{A+G}{T+C} = 1$; Pitch $= 3.4\\text{ nm}$ ($10\\text{ bp/turn}$), Step $= 0.34\\text{ nm}$; Nucleosome $= 200\\text{ bp}$ around histone octamer',
      },
      {
        label: 'Eukaryotic RNA Polymerases',
        expr: 'RNA Pol I: rRNA ($28\\text{S}, 18\\text{S}, 5.8\\text{S}$); RNA Pol II: hnRNA / mRNA; RNA Pol III: tRNA, $5\\text{S rRNA}$, snRNA',
      },
      {
        label: 'Genetic Code Key Facts',
        expr: '$64$ codons ($61$ sense + $3$ stop: UAA, UAG, UGA); Start codon AUG (Methionine); UGG (Tryptophan) & AUG have only 1 codon',
      },
      {
        label: 'Lac Operon (Inducible Negative Regulation)',
        expr: 'Inducer = Lactose / Allolactose (binds $i$-gene repressor protein $\\to$ switches ON $z$ [$\\beta$-gal], $y$ [permease], $a$ [transacetylase])',
      },
      {
        label: 'Human Genome Project & VNTR',
        expr: '$3\\times 10^9\\text{ bp}$, $\\approx 30,000$ genes ($< 2\\%$ codes for proteins); Largest gene = Dystrophin ($2.4\\text{ Mb}$); DNA fingerprinting uses VNTR (mini-satellite)',
      },
    ],
    examTraps: [
      'In prokaryotes, transcription and translation are COUPLED in cytoplasm (no splicing); in eukaryotes, hnRNA undergoes $5\'$ methyl-guanosine capping, splicing, and $3\'$ poly-A tailing.',
      'In DNA replication, leading strand is synthesized continuously $5\'\\to 3\'$ and lagging strand discontinuously $5\'\\to 3\'$ via Okazaki fragments.',
    ],
  },
  {
    id: 'fs-bio-evolution',
    chapterId: 'neet-bio-evolution',
    subject: 'Biology',
    classLevel: '12',
    chapterName: 'Evolution',
    tracks: ['NEET'],
    highYieldTag: 'High Scoring · 2-3 Qs',
    formulas: [
      {
        label: 'Hardy-Weinberg Equilibrium',
        expr: '$p + q = 1$, $p^2 + 2pq + q^2 = 1$ (Disturbed by: gene migration, genetic drift, mutation, recombination, natural selection)',
      },
      {
        label: 'Homologous vs Analogous Organs',
        expr: 'Homologous = Divergent evolution (Whale/Bat/Human forelimbs, Bougainvillea thorn & Cucurbita tendril); Analogous = Convergent (Sweet potato & Potato, Eye of Octopus & Mammal)',
      },
      {
        label: 'Key Evolutionary Timelines (mya)',
        expr: 'Earth: $4.5\\text{ bya}$; First cellular life: $\\sim 2000\\text{ mya}$; Jawless fish: $350\\text{ mya}$; Dinosaurs extinct: $65\\text{ mya}$',
      },
      {
        label: 'Human Evolution Brain Capacities',
        expr: 'Homo habilis ($650$–$800\\text{ cc}$, no meat) $\\to$ Homo erectus ($900\\text{ cc}$, ate meat) $\\to$ Neanderthal ($1400\\text{ cc}$, buried dead)',
      },
      {
        label: 'Types of Natural Selection',
        expr: 'Stabilising (mean favoured, curve narrows); Directional (one extreme favoured, peak shifts); Disruptive (both extremes favoured, 2 peaks)',
      },
    ],
    examTraps: [
      'Hugo de Vries proposed mutations are random & directionless (saltation = single-step large mutation), whereas Darwin’s variations are small & directional.',
      'Always read Hardy-Weinberg questions carefully: "$q^2$" is frequency of homozygous recessive INDIVIDUALS, whereas "$q$" is frequency of the recessive ALLELE!',
    ],
  },
  {
    id: 'fs-bio-health',
    chapterId: 'neet-bio-health-disease',
    subject: 'Biology',
    classLevel: '12',
    chapterName: 'Human Health, Immunity & Microbes',
    tracks: ['NEET'],
    highYieldTag: 'NCERT Line-by-Line · 4-5 Qs',
    formulas: [
      {
        label: 'Key Disease Pathogens & Diagnostic Tests',
        expr: 'Typhoid ($\\text{Salmonella typhi}$, Widal); Malaria ($\\text{Plasmodium}$, sporozoite infective); Filariasis ($\\text{Wuchereria}$); Ringworm ($\\text{Microsporum/Trichophyton}$)',
      },
      {
        label: 'Antibodies (Immunoglobulins $H_2 L_2$)',
        expr: 'IgG (crosses placenta); IgA (colostrum — natural passive); IgE (allergy/mast cells); IgM (largest pentamer, first responder)',
      },
      {
        label: 'Active vs Passive & Primary vs Secondary Lymphoid',
        expr: 'Primary: Bone marrow & Thymus (maturation); Secondary: Spleen, Lymph nodes, Tonsils, Peyer’s patches, MALT ($50\\%$ lymphoid tissue)',
      },
      {
        label: 'Microbes: Industrial & Bioactive Molecules',
        expr: 'Citric acid ($\\text{Aspergillus niger}$); Cyclosporin A ($\\text{Trichoderma polysporum}$); Statins ($\\text{Monascus purpureus}$); Clot-buster Streptokinase ($\\text{Streptococcus}$)',
      },
      {
        label: 'Sewage Treatment (BOD) & Biofertilizers',
        expr: 'Primary (physical) $\\to$ Secondary (flocs reduce BOD) $\\to$ Anaerobic sludge digester (Biogas: $\\mathrm{CH_4, H_2S, CO_2}$); Biofertilizers: *Rhizobium* (symbiotic), *Azotobacter*/*Azospirillum* (free-living), *Glomus* (mycorrhiza, P), Cyanobacteria (*Nostoc, Anabaena*)',
      },
    ],
    examTraps: [
      'Organ graft rejection is mediated by CELL-MEDIATED immunity (T-lymphocytes), NOT humoral antibody response!',
      'Baculoviruses ($\\text{Nucleopolyhedrovirus}$) are species-specific narrow-spectrum insecticides harmless to plants, mammals, and non-target insects.',
    ],
  },
  {
    id: 'fs-bio-biotech',
    chapterId: 'neet-bio-biotech',
    subject: 'Biology',
    classLevel: '12',
    chapterName: 'Biotechnology: Principles & Applications',
    tracks: ['NEET'],
    highYieldTag: 'High Yield · 4-5 Qs',
    formulas: [
      {
        label: 'PCR 3 Steps & Cycle Amplification',
        expr: 'Denaturation ($94^\\circ\\text{C}$) $\\to$ Annealing ($50$–$60^\\circ\\text{C}$) $\\to$ Extension ($72^\\circ\\text{C}$, Taq polymerase); $n$ cycles $\\implies 2^n$ copies',
      },
      {
        label: 'pBR322 Vector Restriction Markers',
        expr: '$\\text{amp}^R$: PstI, PvuI; $\\text{tet}^R$: BamHI, SalI; $\\text{rop}$ (PvuII); EcoRI, ClaI, HindIII outside markers; Ori controls copy number',
      },
      {
        label: 'Gel Electrophoresis & Visualization',
        expr: 'Negatively charged DNA moves toward ANODE ($+$) through agarose matrix (sieving); stained with Ethidium bromide + UV $\\to$ bright orange bands',
      },
      {
        label: 'Bt Toxins & Gene Targets',
        expr: '$\\text{cryIAc}$ & $\\text{cryIIAb}$ control cotton bollworms; $\\text{cryIAb}$ controls corn borer (protoxin activated by alkaline insect gut pH)',
      },
      {
        label: 'Human Insulin, RNAi, Ti Plasmid & Transgenics',
        expr: 'Humulin: A & B chains in *E. coli* (no C-peptide); Gene therapy: ADA deficiency (1990); Ti plasmid (*Agrobacterium*): disarmed plant vector; RNAi: silences *Meloidogyne incognita* mRNA in tobacco; Rosie cow: human $\\alpha$-lactalbumin milk ($2.4\\text{ g/L}$)',
      },
    ],
    examTraps: [
      'Insertion of rDNA at BamHI in pBR322 causes insertional inactivation of $\\text{tet}^R$ — recombinants grow on Ampicillin but DIE on Tetracycline!',
      'Chilled ethanol precipitates purified DNA out of aqueous solution.',
    ],
  },
  {
    id: 'fs-bio-ecology',
    chapterId: 'neet-bio-eco',
    subject: 'Biology',
    classLevel: '12',
    chapterName: 'Ecology, Ecosystem & Biodiversity',
    tracks: ['NEET'],
    highYieldTag: 'High Scoring · 4-5 Qs',
    formulas: [
      {
        label: 'Population Growth Equations',
        expr: 'Exponential: $\\frac{dN}{dt} = rN$ ($N_t = N_0 e^{rt}$, J-curve); Logistic (Verhulst-Pearl): $\\frac{dN}{dt} = rN\\left(\\frac{K - N}{K}\\right)$ (S-curve)',
      },
      {
        label: 'Species Interactions Table',
        expr: 'Mutualism $(+,+)$, Competition $(-,-)$, Predation/Parasitism $(+,-)$, Commensalism $(+,0)$, Amensalism $(-,0)$',
      },
      {
        label: 'Ecosystem Productivity & Energy Law',
        expr: '$\\text{NPP} = \\text{GPP} - R$; Only $1$–$5\\%$ of incident solar or $2$–$10\\%$ PAR is captured; Lindeman $10\\%$ law $\\implies$ Pyramid of Energy is ALWAYS upright',
      },
      {
        label: 'Species-Area Relationship (von Humboldt)',
        expr: '$S = C A^Z$ or $\\log S = \\log C + Z\\log A$ ($Z = 0.1$–$0.2$ normally; $0.6$–$1.2$ for continents; $1.15$ for tropical frugivorous birds/mammals)',
      },
      {
        label: 'Biodiversity Loss & Conservation',
        expr: 'Evil Quartet: Habitat loss (most important), Over-exploitation, Alien species invasions, Co-extinctions; In-situ (Sacred groves, Hotspots) vs Ex-situ (Seed banks, Cryopreservation)',
      },
    ],
    examTraps: [
      'Pyramid of Biomass in the SEA is INVERTED (fishes far outweigh phytoplankton), whereas Pyramid of Energy is NEVER inverted!',
      'Lindeman’s $10\\%$ law: only $10\\%$ of energy transfers to the next trophic level ($90\\%$ lost as heat/respiration); a single species (e.g. Sparrow) can occupy $>1$ trophic level simultaneously.',
    ],
  },
];
