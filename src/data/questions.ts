import { Question } from '../types';

export const BASE_QUESTIONS: Question[] = [
  // =========================================================
  // BASE NEET QUESTIONS (12)
  // =========================================================
  {
    id: 'nq1',
    track: 'NEET',
    subject: 'Physics',
    chapterId: 'neet-phy-elec',
    chapterName: 'Electrostatics & Capacitance',
    ncertRef: 'NCERT Class 12 Ch. 1, Sec 1.14.2',
    yearTag: 'NEET 2023',
    format: 'MCQ',
    difficulty: 'Easy',
    prompt:
      'A thin spherical shell of radius R carries a uniform surface charge Q. What is the magnitude of the electric field E at an interior point located at distance r (r < R) from the centre?',
    options: ['Q / (4πε₀R²)', 'Q / (4πε₀r²)', 'Zero', 'Qr / (4πε₀R³)'],
    correctIndex: 2,
    solutionSteps: [
      'Construct a concentric spherical Gaussian surface of radius r < R inside the thin shell.',
      'Since all charge Q resides purely on the outer surface at radius R, the enclosed charge q_in = 0.',
      'By Gauss’s Law, Φ = E × 4πr² = q_in / ε₀ = 0, which gives E = 0 everywhere inside the shell.',
    ],
    hinglishMentorNote:
      'Dekho bhai, thin hollow shell ke andar koi charge band (enclosed) nahi hota, isliye Gaussian surface mein q_in = 0. Exam mein "hollow shell" aur "solid non-conducting sphere" ke beech confuse mat hona — solid non-conducting mein Qr/(4πε₀R³) hota hai!',
    shortcutTrick: 'Hollow conducting / non-conducting shell ke andar E hamesha ZERO aur Potential V = constant (surface ke barabar) rehta hai.',
  },
  {
    id: 'nq2',
    track: 'NEET',
    subject: 'Physics',
    chapterId: 'neet-phy-curr',
    chapterName: 'Current Electricity',
    ncertRef: 'NCERT Class 12 Ch. 3, Sec 3.10',
    yearTag: 'NEET 2022',
    format: 'MCQ',
    difficulty: 'Easy',
    prompt:
      'Two resistors of resistance 4 Ω and 12 Ω are connected in parallel across a 6 V ideal battery. What is the total current drawn from the battery?',
    options: ['0.5 A', '1.5 A', '2.0 A', '4.0 A'],
    correctIndex: 2,
    solutionSteps: [
      'Equivalent resistance in parallel: R_eq = (R₁ × R₂) / (R₁ + R₂) = (4 × 12) / (4 + 12) = 48 / 16 = 3 Ω.',
      'By Ohm’s law, total current I = V / R_eq = 6 V / 3 Ω = 2.0 A.',
    ],
    hinglishMentorNote:
      'Parallel mein resistance hamesha sabse chhote resistor (4 Ω) se bhi chhota aata hai! Calculation check: 48/16 = 3 Ω, fir I = 6/3 = 2 A. Option (A) 0.5 A series wale trap ke liye diya hota hai, dhyan rakhna.',
    shortcutTrick: 'Direct branch currents add bhi kar sakte ho: I₁ = 6/4 = 1.5 A, I₂ = 6/12 = 0.5 A ➔ Total I = 1.5 + 0.5 = 2.0 A (bina R_eq nikale!).',
  },
  {
    id: 'nq3',
    track: 'NEET',
    subject: 'Physics',
    chapterId: 'neet-phy-mod',
    chapterName: 'Modern Physics & Semiconductors',
    ncertRef: 'NCERT Class 12 Ch. 11, Sec 11.4',
    yearTag: 'NEET 2024 Pattern',
    format: 'Assertion-Reason',
    difficulty: 'Moderate',
    prompt:
      'Assertion (A): In photoelectric emission from a clean metal surface, the stopping potential (V₀) increases linearly with the frequency (ν) of incident radiation above the threshold frequency.\n\nReason (R): According to Einstein’s photoelectric equation, eV₀ = hν − φ₀, where φ₀ is the constant work function of the metal.',
    options: [
      'Both (A) and (R) are true and (R) is the correct explanation of (A)',
      'Both (A) and (R) are true but (R) is NOT the correct explanation of (A)',
      '(A) is true but (R) is false',
      'Both (A) and (R) are false',
    ],
    correctIndex: 0,
    solutionSteps: [
      'Einstein’s equation gives K_max = eV₀ = hν − φ₀.',
      'Rewriting as V₀ = (h/e)ν − (φ₀/e) matches y = mx + c, showing a linear increase of V₀ with frequency ν (slope = h/e).',
      'Therefore, both (A) and (R) are true and (R) directly explains (A).',
    ],
    hinglishMentorNote:
      'A-R questions mein humesha Assertion ke baad "KYUNKI (because)" lagakar Reason padho. Stopping potential frequency par linear badhta hai KYUNKI eV₀ = hν − φ₀! Turant match ho gaya.',
    shortcutTrick: 'V₀ vs ν graph ki slope hamesha h/e (universal constant) hoti hai — metal par depend nahi karti!',
  },
  {
    id: 'nq4',
    track: 'NEET',
    subject: 'Physics',
    chapterId: 'neet-phy-opt',
    chapterName: 'Ray & Wave Optics',
    ncertRef: 'NCERT Class 12 Ch. 9, Eq. 9.22',
    yearTag: 'NEET 2024',
    format: 'Statement',
    difficulty: 'Moderate',
    prompt:
      'Given below are two statements:\n\nStatement I: When a glass convex lens (n = 1.5) is completely immersed in water (n = 1.33), its focal length increases compared to its focal length in air.\n\nStatement II: If a convex lens is immersed in a transparent liquid having refractive index exactly equal to that of the lens material, the lens behaves like a plane glass sheet of infinite focal length.',
    options: [
      'Both Statement I and Statement II are correct',
      'Both Statement I and Statement II are incorrect',
      'Statement I is correct but Statement II is incorrect',
      'Statement I is incorrect but Statement II is correct',
    ],
    correctIndex: 0,
    solutionSteps: [
      'By Lens Maker’s formula: 1/f = (n_lens / n_medium − 1)(1/R₁ − 1/R₂).',
      'In water, relative index 1.5 / 1.33 ≈ 1.128, so (1.128 − 1) = 0.128 is smaller than (1.5 − 1) = 0.5 in air. Thus focal length increases (~4 times). Statement I is correct.',
      'When n_lens = n_medium, (n_lens / n_medium − 1) = 0 ➔ f = ∞ (zero bending, lens becomes invisible). Statement II is also correct.',
    ],
    hinglishMentorNote:
      'Water mein dalne par glass lens ki power 4 guna kam ho jaati hai, isliye focal length lagbhag 4× badh jaati hai! Aur agar liquid ka refractive index glass ke barabar ho jaye toh light mudegi hi nahi.',
    shortcutTrick: 'Yaad rakho: Air se Water mein glass lens ki focal length ~4f ho jaati hai (Nature same rehti hai, bass power kam hoti hai).',
  },
  {
    id: 'nq5',
    track: 'NEET',
    subject: 'Chemistry',
    chapterId: 'neet-chem-bond',
    chapterName: 'Chemical Bonding & Molecular Structure',
    ncertRef: 'NCERT Class 11 Ch. 4, Sec 4.7.5',
    yearTag: 'NEET 2021',
    format: 'MCQ',
    difficulty: 'Moderate',
    prompt:
      'According to Molecular Orbital Theory (MOT), which of the following homonuclear diatomic molecules is paramagnetic and possesses a bond order of 2.0?',
    options: ['N₂', 'C₂', 'O₂', 'B₂'],
    correctIndex: 2,
    solutionSteps: [
      'O₂ (16 electrons): (σ1s)² (σ*1s)² (σ2s)² (σ*2s)² (σ2pz)² (π2px² = π2py²) (π*2px¹ = π*2py¹).',
      'Bond Order = (10 − 6) / 2 = 2.0, and presence of 2 unpaired electrons in degenerate π*2p orbitals makes it paramagnetic.',
      'C₂ also has bond order 2.0, but all electrons are paired (diamagnetic). B₂ is paramagnetic but has bond order 1.0.',
    ],
    hinglishMentorNote:
      'NEET ka favourite trap! Bache C₂ aur O₂ dono ka bond order 2 dekh kar confuse ho jaate hain. Yaad rakhna: O₂ paramagnetic hai (2 unpaired e⁻), jabki C₂ diamagnetic hai!',
    shortcutTrick: 'Total e⁻ 10 (B₂) aur 16 (O₂) aur koi bhi ODD electron species (15, 17, 19) hamesha PARAMAGNETIC hoti hai!',
  },
  {
    id: 'nq6',
    track: 'NEET',
    subject: 'Chemistry',
    chapterId: 'neet-chem-coord',
    chapterName: 'Coordination Compounds',
    ncertRef: 'NCERT Class 12 Ch. 5, Sec 5.5.1',
    yearTag: 'NEET 2023',
    format: 'Match',
    difficulty: 'Moderate',
    prompt:
      'Match List-I (Complex Ion) with List-II (Hybridisation & Geometry):\n\n(a) [Ni(CN)₄]²⁻    — (i) sp³, Tetrahedral\n(b) [NiCl₄]²⁻      — (ii) dsp², Square Planar\n(c) [Fe(CN)₆]³⁻    — (iii) sp³d², Outer Orbital Octahedral\n(d) [CoF₆]³⁻       — (iv) d²sp³, Inner Orbital Octahedral',
    options: [
      '(a)-(ii), (b)-(i), (c)-(iv), (d)-(iii)',
      '(a)-(i), (b)-(ii), (c)-(iv), (d)-(iii)',
      '(a)-(ii), (b)-(i), (c)-(iii), (d)-(iv)',
      '(a)-(iv), (b)-(iii), (c)-(ii), (d)-(i)',
    ],
    correctIndex: 0,
    solutionSteps: [
      'In [Ni(CN)₄]²⁻, CN⁻ is a strong field ligand pairing the two 3d⁸ electrons of Ni²⁺, leaving one 3d orbital empty ➔ dsp², Square Planar (a)-(ii).',
      'In [NiCl₄]²⁻, Cl⁻ is a weak field ligand (no pairing) ➔ sp³, Tetrahedral (b)-(i).',
      'In [Fe(CN)₆]³⁻, CN⁻ pairs 3d⁵ electrons of Fe³⁺ ➔ d²sp³ inner orbital octahedral (c)-(iv).',
      'In [CoF₆]³⁻, F⁻ is weak field on Co³⁺ (3d⁶) ➔ sp³d² outer orbital octahedral (d)-(iii).',
    ],
    hinglishMentorNote:
      'CN⁻ aur CO strong field ligands hain jo electrons ko pair karke andar wala d-orbital khali karate hain (dsp² ya d²sp³). Cl⁻ aur F⁻ weak field hain toh bahar wala orbital use hota hai!',
    shortcutTrick: 'Ni²⁺ + Strong Ligand (CN⁻/CO) = Square Planar (Diamagnetic); Ni²⁺ + Weak Ligand (Cl⁻/Br⁻) = Tetrahedral (Paramagnetic, n=2).',
  },
  {
    id: 'nq7',
    track: 'NEET',
    subject: 'Chemistry',
    chapterId: 'neet-chem-equil',
    chapterName: 'Chemical & Ionic Equilibrium',
    ncertRef: 'NCERT Class 11 Ch. 6, Sec 6.8',
    yearTag: 'NEET 2020',
    format: 'MCQ',
    difficulty: 'Easy',
    prompt:
      'For the Haber’s process equilibrium: N₂(g) + 3H₂(g) ⇌ 2NH₃(g), ΔH = −92.4 kJ mol⁻¹. According to Le Chatelier’s principle, maximum yield of NH₃ is favoured by:',
    options: [
      'Low pressure and high temperature',
      'High pressure and low temperature',
      'Low pressure and low temperature',
      'High pressure and high temperature',
    ],
    correctIndex: 1,
    solutionSteps: [
      'Reactants have 1 + 3 = 4 moles of gas while products have 2 moles of gas (Δn_g = −2 < 0). Increasing pressure shifts equilibrium towards fewer gas moles (forward).',
      'Since ΔH is negative (exothermic), lowering temperature favours the forward exothermic direction.',
    ],
    hinglishMentorNote:
      'Pressure badhane par reaction udhar bhagti hai jahan gas ke moles KAM hon (4 se 2 = forward). Aur exothermic (ΔH = −ve) matlab pehle se garmi nikal rahi hai, toh thanda (low temp) rakhne par aage badhegi.',
    shortcutTrick: 'Pressure ↑ → Fewer gas moles; Temperature ↓ → Exothermic side.',
  },
  {
    id: 'nq8',
    track: 'NEET',
    subject: 'Chemistry',
    chapterId: 'neet-chem-goc',
    chapterName: 'GOC & Hydrocarbons',
    ncertRef: 'NCERT Class 11 Ch. 8, Sec 8.7.4',
    yearTag: 'NEET 2024 Pattern',
    format: 'Assertion-Reason',
    difficulty: 'Easy',
    prompt:
      'Assertion (A): Tert-butyl carbocation (CH₃)₃C⁺ is significantly more stable than isopropyl carbocation (CH₃)₂CH⁺.\n\nReason (R): Tert-butyl carbocation is stabilised by 9 hyperconjugative α-hydrogen atoms and three electron-donating methyl (+I) groups, whereas isopropyl has only 6 α-hydrogen atoms.',
    options: [
      'Both (A) and (R) are true and (R) is the correct explanation of (A)',
      'Both (A) and (R) are true but (R) is NOT the correct explanation of (A)',
      '(A) is true but (R) is false',
      '(A) is false but (R) is true',
    ],
    correctIndex: 0,
    solutionSteps: [
      'Carbocation stability increases with number of α-H atoms (hyperconjugation) and +I alkyl groups.',
      '(CH₃)₃C⁺ has 3×3 = 9 α-H atoms, while (CH₃)₂CH⁺ has 2×3 = 6 α-H atoms.',
    ],
    hinglishMentorNote:
      'GOC mein carbocation ki stability check karne ka sabse pehla aur strong rule: α-Hydrogen gino! 3° mein 9 α-H hain aur 2° mein 6 α-H, isliye 3° zyada stable hai.',
    shortcutTrick: 'Carbocation Stability Order (without resonance): 3° (9 α-H) > 2° (6 α-H) > 1° (3 α-H) > CH₃⁺ (0 α-H).',
  },
  {
    id: 'nq9',
    track: 'NEET',
    subject: 'Biology',
    chapterId: 'neet-bio-mol',
    chapterName: 'Molecular Basis of Inheritance',
    ncertRef: 'NCERT Class 12 Ch. 5, Page 95',
    yearTag: 'NEET 2024',
    format: 'Statement',
    difficulty: 'Moderate',
    prompt:
      'Read the following two NCERT statements carefully:\n\nStatement I: In eukaryotic cells, RNA Polymerase III is responsible for the transcription of tRNA, 5srRNA, and snRNAs.\n\nStatement II: During post-transcriptional RNA splicing in eukaryotes, non-coding introns are removed and coding exons are joined in a defined order.',
    options: [
      'Both Statement I and Statement II are correct',
      'Both Statement I and Statement II are incorrect',
      'Statement I is correct but Statement II is incorrect',
      'Statement I is incorrect but Statement II is correct',
    ],
    correctIndex: 0,
    solutionSteps: [
      'NCERT clearly states division of labour in eukaryotes: RNA Pol I transcribes rRNAs (28S, 18S, 5.8S); RNA Pol II transcribes hnRNA (precursor of mRNA); RNA Pol III transcribes tRNA, 5srRNA and snRNAs.',
      'Splicing removes introns and joins exons to convert hnRNA into mature functional mRNA.',
    ],
    hinglishMentorNote:
      'Yeh sidhi NCERT page 95 ki line hai! NEET mein 5srRNA vs 5.8SrRNA ka trap baar-baar aata hai — 5.8S ko Pol I banata hai, lekin 5S ko Pol III banata hai!',
    shortcutTrick: 'R-M-T trick: Pol I = rRNA (28S,18S,5.8S), Pol II = mRNA (hnRNA), Pol III = tRNA + 5S rRNA + snRNA.',
  },
  {
    id: 'nq10',
    track: 'NEET',
    subject: 'Biology',
    chapterId: 'neet-bio-cell',
    chapterName: 'Cell Cycle & Cell Division',
    ncertRef: 'NCERT Class 11 Ch. 10, Sec 10.4.1',
    yearTag: 'NEET 2023',
    format: 'Match',
    difficulty: 'Easy',
    prompt:
      'Match the following stages of Prophase I of Meiosis I with their key chromosomal events:\n\n(a) Zygotene    — (i) Crossing over mediated by recombinase\n(b) Pachytene   — (ii) Synapsis of homologous chromosomes\n(c) Diplotene   — (iii) Terminalisation of chiasmata\n(d) Diakinesis  — (iv) Appearance of X-shaped chiasmata',
    options: [
      '(a)-(ii), (b)-(i), (c)-(iv), (d)-(iii)',
      '(a)-(i), (b)-(ii), (c)-(iv), (d)-(iii)',
      '(a)-(ii), (b)-(i), (c)-(iii), (d)-(iv)',
      '(a)-(iv), (b)-(iii), (c)-(ii), (d)-(i)',
    ],
    correctIndex: 0,
    solutionSteps: [
      'Zygotene: Homologous chromosomes pair (synapsis) forming synaptonemal complex ➔ (ii).',
      'Pachytene: Crossing over occurs at recombination nodules by recombinase enzyme ➔ (i).',
      'Diplotene: Dissolution of synaptonemal complex leaves X-shaped chiasmata visible ➔ (iv).',
      'Diakinesis: Terminalisation of chiasmata ➔ (iii).',
    ],
    hinglishMentorNote:
      'Meiosis I ke 5 substages (L-Z-P-D-D) se har saal 4 marks confirm aate hain! Ekdam rat lo: Zygotene = Pairing, Pachytene = Crossing over, Diplotene = X-chiasmata, Diakinesis = Terminalisation.',
    shortcutTrick: 'Lata Zara Pani De Do -> Leptotene (Condense), Zygotene (Pair), Pachytene (Cross), Diplotene (X-shape), Diakinesis (Terminal).',
  },
  {
    id: 'nq11',
    track: 'NEET',
    subject: 'Biology',
    chapterId: 'neet-bio-biotech',
    chapterName: 'Biotechnology: Principles & Processes',
    ncertRef: 'NCERT Class 12 Ch. 9, Page 171',
    yearTag: 'NEET 2022',
    format: 'MCQ',
    difficulty: 'Easy',
    prompt:
      'During the isolation of genetic material (DNA) in recombinant DNA technology, purified DNA is precipitated out as fine threads after adding:',
    options: ['Lysozyme enzyme', 'Chilled ethanol', 'Ethidium bromide', 'Ribonuclease'],
    correctIndex: 1,
    solutionSteps: [
      'After treating the cell extract with RNase and protease to remove RNA and proteins, chilled ethanol is poured.',
      'DNA is insoluble in cold ethanol and precipitates out as fine white threads that can be spooled out.',
    ],
    hinglishMentorNote:
      'Dhyan rakhna: Lysozyme bacteria ki cell wall todne ke liye hota hai, Ethidium bromide UV light mein DNA ko orange colour se dekhne ke liye hota hai, aur **Chilled Ethanol** DNA ko precipitate (spooling) karne ke liye!',
    shortcutTrick: 'Chilled Ethanol = DNA Precipitation; Ethidium Bromide + UV = Bright Orange DNA Bands.',
  },
  {
    id: 'nq12',
    track: 'NEET',
    subject: 'Biology',
    chapterId: 'neet-bio-human',
    chapterName: 'Human Reproduction',
    ncertRef: 'NCERT Class 12 Ch. 2, Page 27',
    yearTag: 'NEET 2024 Pattern',
    format: 'Assertion-Reason',
    difficulty: 'Easy',
    prompt:
      'Assertion (A): In human males, the testes are situated outside the abdominal cavity within a pouch called the scrotum.\n\nReason (R): The scrotum helps maintain the low temperature of the testes (2–2.5°C lower than normal internal body temperature) required for spermatogenesis.',
    options: [
      'Both (A) and (R) are true and (R) is the correct explanation of (A)',
      'Both (A) and (R) are true but (R) is NOT the correct explanation of (A)',
      '(A) is true but (R) is false',
      'Both (A) and (R) are false',
    ],
    correctIndex: 0,
    solutionSteps: [
      'Normal human body temperature (37°C) is too high for optimal sperm production.',
      'The scrotum keeps testicular temperature 2 to 2.5°C cooler, directly explaining why testes descend outside the abdomen.',
    ],
    hinglishMentorNote:
      'Exact number yaad rakhna: **2–2.5°C lower** than body temperature (37°C)! Kai baar option mein 5–6°C likh kar Reason ko galat kar dete hain.',
    shortcutTrick: 'NCERT Number Check: Scrotum = 2–2.5°C cooler than 37°C body temp.',
  },

  // =========================================================
  // JEE MAIN QUESTIONS (12)
  // =========================================================
  {
    id: 'jq1',
    track: 'JEE',
    subject: 'Physics',
    chapterId: 'jee-phy-rot',
    chapterName: 'Rotational Dynamics',
    ncertRef: 'NCERT Class 11 Ch. 6, Table 6.1',
    yearTag: 'JEE Main 2024',
    format: 'MCQ',
    difficulty: 'Easy',
    prompt:
      'Find the moment of inertia of a uniform solid sphere of mass M and radius R about an axis tangential to its surface.',
    options: ['(2/5)MR²', '(5/3)MR²', '(7/5)MR²', '(3/2)MR²'],
    correctIndex: 2,
    solutionSteps: [
      'Moment of inertia of a solid sphere about its diameter (centre of mass axis): I_cm = (2/5)MR².',
      'By Parallel Axis Theorem for a tangent at distance d = R: I = I_cm + Md² = (2/5)MR² + MR² = (7/5)MR².',
    ],
    hinglishMentorNote:
      'Solid sphere ka diameter ke about (2/5)MR² hota hai, bas Parallel Axis Theorem (+ MR²) lagana hai. Hollow sphere hota toh (2/3 + 1) = (5/3)MR² banta — option B wahi trap hai!',
    shortcutTrick: 'Diameter + MR² = Tangent! Solid sphere: 2/5 + 1 = 7/5 MR².',
  },
  {
    id: 'jq2',
    track: 'JEE',
    subject: 'Physics',
    chapterId: 'jee-phy-elec',
    chapterName: 'Electrostatics & Capacitors',
    ncertRef: 'NCERT Class 12 Ch. 2, Sec 2.13',
    yearTag: 'JEE Main 2023 Jan S1',
    format: 'Numerical',
    difficulty: 'Moderate',
    prompt:
      'Two capacitors of capacitances 3 µF and 5 µF are connected in parallel. This parallel combination is then connected in series with a third capacitor of capacitance 8 µF. Find the net equivalent capacitance (in µF) of the entire combination.',
    numericalAnswer: '4',
    solutionSteps: [
      'Parallel combination of 3 µF and 5 µF: C_p = 3 + 5 = 8 µF.',
      'Now C_p (8 µF) is in series with the third 8 µF capacitor: 1/C_eq = 1/8 + 1/8 = 2/8 = 1/4.',
      'Therefore, C_eq = 4 µF.',
    ],
    hinglishMentorNote:
      'Capacitor resistors ka ulta hota hai! Parallel mein seedha add (3 + 5 = 8 µF), fir do equal 8 µF series mein aa gaye toh seedha aadha (8/2 = 4 µF). Section-B numerical mein integer clean aate hain.',
    shortcutTrick: 'Do equal C capacitors series mein = C/2, parallel mein = 2C.',
  },
  {
    id: 'jq3',
    track: 'JEE',
    subject: 'Physics',
    chapterId: 'jee-phy-curr',
    chapterName: 'Current Electricity & Circuits',
    ncertRef: 'NCERT Class 12 Ch. 3',
    yearTag: 'JEE Main 2024 Feb',
    format: 'MCQ',
    difficulty: 'Easy',
    prompt:
      'A cell of constant emf E and internal resistance r is connected across a variable external resistor R. The power dissipated in R is maximum when:',
    options: ['R = r/2 and P_max = E²/(2r)', 'R = r and P_max = E²/(4r)', 'R = 2r and P_max = E²/(9r)', 'R = 0 and P_max = ∞'],
    correctIndex: 1,
    solutionSteps: [
      'Current I = E / (R + r), so power P = I²R = E²R / (R + r)².',
      'Setting dP/dR = 0 yields R = r.',
      'Substituting R = r gives P_max = E²r / (2r)² = E² / (4r).',
    ],
    hinglishMentorNote:
      'Maximum Power Transfer Theorem JEE Main ka evergreen sawal hai! Bina calculus lagaye bhi yaad rakho: Jab bahari resistance R andar wale internal resistance r ke barabar ho, tabhi max power E²/4r milti hai.',
    shortcutTrick: 'Max Power Condition: R_ext = r_int ➔ P_max = E² / (4r).',
  },
  {
    id: 'jq4',
    track: 'JEE',
    subject: 'Physics',
    chapterId: 'jee-phy-mod',
    chapterName: 'Modern Physics & Semiconductors',
    ncertRef: 'NCERT Class 12 Ch. 11, Sec 11.7',
    yearTag: 'JEE Main 2024 Apr S2',
    format: 'MCQ',
    difficulty: 'Moderate',
    prompt:
      'A proton and an α-particle are accelerated from rest through the same potential difference V. Find the ratio of their de Broglie wavelengths λ_p : λ_α.',
    options: ['2 : 1', '2√2 : 1', '√2 : 1', '4 : 1'],
    correctIndex: 1,
    solutionSteps: [
      'de Broglie wavelength for a charge q of mass m accelerated by potential V is λ = h / √(2mqV).',
      'Therefore, λ ∝ 1 / √(mq) since V is identical.',
      'For α-particle, m_α = 4 m_p and q_α = 2 q_p.',
      'λ_p / λ_α = √[(m_α q_α) / (m_p q_p)] = √(4 × 2) = √8 = 2√2 : 1.',
    ],
    hinglishMentorNote:
      'Alpha particle ka mass proton se 4 guna aur charge 2 guna hota hai! Toh denominator mein √(4 × 2) = √8 = 2√2 aayega. Bache aksar charge ko double karna bhool kar 2:1 tick kar dete hain!',
    shortcutTrick: 'λ ∝ 1/√(mq) under same potential V; under same Kinetic Energy λ ∝ 1/√m.',
  },
  {
    id: 'jq5',
    track: 'JEE',
    subject: 'Chemistry',
    chapterId: 'jee-chem-bond',
    chapterName: 'Chemical Bonding & MOT',
    ncertRef: 'NCERT Class 11 Ch. 4, Sec 4.7',
    yearTag: 'JEE Main 2023',
    format: 'MCQ',
    difficulty: 'Easy',
    prompt:
      'Using Molecular Orbital Theory, determine the bond order and magnetic character of the dioxygenyl cation O₂⁺.',
    options: [
      'Bond order = 2.0, Diamagnetic',
      'Bond order = 2.5, Paramagnetic',
      'Bond order = 1.5, Paramagnetic',
      'Bond order = 2.5, Diamagnetic',
    ],
    correctIndex: 1,
    solutionSteps: [
      'O₂⁺ has 16 − 1 = 15 electrons.',
      'One electron is removed from the antibonding π*2p orbital of O₂, leaving 10 bonding and 5 antibonding electrons.',
      'Bond order = (10 − 5) / 2 = 2.5, and 1 unpaired electron makes it paramagnetic.',
    ],
    hinglishMentorNote:
      '14 electrons (N₂) ka bond order = 3.0. Usse 1 electron zyada (15) ya 1 electron kam (13) hone par bond order 0.5 kam ho kar 2.5 ho jata hai! Aur odd electrons hamesha paramagnetic hote hain.',
    shortcutTrick: 'Total e⁻ Trick: 14 ➔ 3.0, 15/13 ➔ 2.5, 16/12 ➔ 2.0, 17/11 ➔ 1.5, 18/10 ➔ 1.0.',
  },
  {
    id: 'jq6',
    track: 'JEE',
    subject: 'Chemistry',
    chapterId: 'jee-chem-kinetics',
    chapterName: 'Chemical Kinetics',
    ncertRef: 'NCERT Class 12 Ch. 3, Sec 3.3.2',
    yearTag: 'JEE Main 2024',
    format: 'Numerical',
    difficulty: 'Easy',
    prompt:
      'For a first-order chemical reaction, the half-life period (t₁/₂) is 20 minutes. How much time (in minutes) will it take for 75% of the reaction to complete?',
    numericalAnswer: '40',
    solutionSteps: [
      'First-order half-life is independent of initial concentration: after 1 t₁/₂, 50% completes (50% remains).',
      'After 2 t₁/₂, half of the remaining 50% reacts, so total completion = 50% + 25% = 75%.',
      'Time required = 2 × t₁/₂ = 2 × 20 = 40 minutes.',
    ],
    hinglishMentorNote:
      'Isme ln ya log(2) = 0.693 lagane mein time waste mat karo! 75% complete matlab do half-life! Seedha 2 × 20 = 40 min. (87.5% = 3 half-life, 99.9% = 10 half-life).',
    shortcutTrick: 'First Order Fast Fractions: t_75% = 2 × t₁/₂, t_87.5% = 3 × t₁/₂, t_99.9% ≈ 10 × t₁/₂.',
  },
  {
    id: 'jq7',
    track: 'JEE',
    subject: 'Chemistry',
    chapterId: 'jee-chem-coord',
    chapterName: 'Coordination Compounds',
    ncertRef: 'NCERT Class 12 Ch. 5, Sec 5.5.2',
    yearTag: 'JEE Main 2024 Jan S2',
    format: 'Statement',
    difficulty: 'Moderate',
    prompt:
      'Evaluate the following statements regarding Crystal Field Theory (CFT) for octahedral d⁴ complexes:\n\nStatement I: For a high-spin d⁴ octahedral complex (Δ₀ < P), the electronic configuration is t₂g³ eg¹ with Crystal Field Stabilization Energy = −0.6 Δ₀.\n\nStatement II: For a low-spin d⁴ octahedral complex (Δ₀ > P), the configuration is t₂g⁴ eg⁰ with CFSE = −1.6 Δ₀ + P.',
    options: [
      'Both Statement I and Statement II are correct',
      'Both Statement I and Statement II are incorrect',
      'Statement I is correct but Statement II is incorrect',
      'Statement I is incorrect but Statement II is correct',
    ],
    correctIndex: 0,
    solutionSteps: [
      'CFSE = (−0.4 × n_t2g + 0.6 × n_eg) Δ₀ + mP.',
      'High-spin t₂g³ eg¹: 3(−0.4) + 1(+0.6) = −1.2 + 0.6 = −0.6 Δ₀ (no extra pairing). Statement I is correct.',
      'Low-spin t₂g⁴ eg⁰: 4(−0.4) + 0 = −1.6 Δ₀, plus 1 pairing energy P. Statement II is correct.',
    ],
    hinglishMentorNote:
      'JEE mein +P (pairing energy) galti se log bhool jaate hain! Low spin mein 4th electron pair hua hai, isliye ek extra (+P) add hoga!',
    shortcutTrick: 'Octahedral CFSE Formula: [−0.4(n_t2g) + 0.6(n_eg)] Δ₀ + (extra pairs)P.',
  },
  {
    id: 'jq8',
    track: 'JEE',
    subject: 'Chemistry',
    chapterId: 'jee-chem-goc',
    chapterName: 'GOC, Isomerism & Stereochemistry',
    ncertRef: 'NCERT Class 12 Ch. 6 / Stereochem',
    yearTag: 'JEE Main 2022',
    format: 'MCQ',
    difficulty: 'Moderate',
    prompt:
      'How many total stereoisomers exist for 2,3-dichlorobutane [CH₃−CH(Cl)−CH(Cl)−CH₃]?',
    options: ['2', '3', '4', '6'],
    correctIndex: 1,
    solutionSteps: [
      'The molecule has n = 2 chiral centres and possesses a plane of symmetry (both ends carry identical −CH(Cl)CH₃ groups).',
      'Number of optically active isomers (d & l pair) = 2^(n−1) = 2¹ = 2.',
      'Number of meso forms = 2^(n/2 − 1) = 2⁰ = 1. Total stereoisomers = 2 + 1 = 3.',
    ],
    hinglishMentorNote:
      'Classic JEE Trap! Bache 2² = 4 mark kar dete hain! Lekin 2,3-dichlorobutane symmetric hai (dono side same groups), isliye (2R,3S) aur (2S,3R) ek hi **meso** compound ban jaate hain. Total = 3!',
    shortcutTrick: 'Symmetric molecule with even chiral centers n: Total stereoisomers = 2^(n−1) + 2^(n/2 − 1).',
  },
  {
    id: 'jq9',
    track: 'JEE',
    subject: 'Mathematics',
    chapterId: 'jee-math-calc',
    chapterName: 'Definite Integration & Area',
    ncertRef: 'NCERT Class 12 Ch. 7, Prop P₄',
    yearTag: 'JEE Main 2024',
    format: 'MCQ',
    difficulty: 'Easy',
    prompt:
      'Evaluate the definite integral: I = ∫₀^(π/2) [ sin⁴x / (sin⁴x + cos⁴x) ] dx.',
    options: ['π / 2', 'π / 4', 'π / 8', 'π'],
    correctIndex: 1,
    solutionSteps: [
      'Apply King’s property: ∫₀^a f(x) dx = ∫₀^a f(a − x) dx with a = π/2.',
      'Since sin(π/2 − x) = cos x, I = ∫₀^(π/2) [ cos⁴x / (cos⁴x + sin⁴x) ] dx.',
      'Adding both expressions: 2I = ∫₀^(π/2) 1 dx = π/2 ➔ I = π/4.',
    ],
    hinglishMentorNote:
      'King Property lagte hi 2I = (upper limit − lower limit) aa jata hai! Yahan upper limit π/2, lower 0 hai, toh seedha (π/2 − 0)/2 = π/4!',
    shortcutTrick: '∫ₐᵇ f(x) / [f(x) + f(a + b − x)] dx = (b − a) / 2 ALWAYS!',
  },
  {
    id: 'jq10',
    track: 'JEE',
    subject: 'Mathematics',
    chapterId: 'jee-math-mat',
    chapterName: 'Matrices & Determinants',
    ncertRef: 'NCERT Class 12 Ch. 4, Sec 4.5',
    yearTag: 'JEE Main 2023 Apr',
    format: 'Numerical',
    difficulty: 'Easy',
    prompt:
      'If A is a 3 × 3 non-singular square matrix such that det(A) = 5, find the value of det(adj(A)).',
    numericalAnswer: '25',
    solutionSteps: [
      'For any n × n invertible matrix A, det(adj(A)) = [det(A)]^(n − 1).',
      'Here order n = 3 and det(A) = 5.',
      'Therefore, det(adj(A)) = 5^(3 − 1) = 5² = 25.',
    ],
    hinglishMentorNote:
      'JEE Main har saal adj(A) ke determinant property par 1 integer question zaroor puchta hai! Yaad rakhna: order n=3 hai toh power (n−1) = 2 hogi, yaani 5² = 25.',
    shortcutTrick: '|adj(A)| = |A|^(n−1), aur |adj(adj(A))| = |A|^((n−1)²).',
  },
  {
    id: 'jq11',
    track: 'JEE',
    subject: 'Mathematics',
    chapterId: 'jee-math-vec',
    chapterName: 'Vectors & 3D Geometry',
    ncertRef: 'NCERT Class 12 Ch. 10, Sec 10.6.3',
    yearTag: 'JEE Main 2024',
    format: 'MCQ',
    difficulty: 'Moderate',
    prompt:
      'Find a unit vector perpendicular to both vectors a = î + ĵ and b = ĵ + k̂.',
    options: [
      '(î + ĵ − k̂) / √3',
      '(î − ĵ + k̂) / √3',
      '(−î + ĵ + k̂) / √3',
      '(î − ĵ − k̂) / √3',
    ],
    correctIndex: 1,
    solutionSteps: [
      'Compute cross product a × b = (î + ĵ) × (ĵ + k̂).',
      'a × b = (î × ĵ) + (î × k̂) + (ĵ × ĵ) + (ĵ × k̂) = k̂ − ĵ + 0 + î = î − ĵ + k̂.',
      'Magnitude |a × b| = √(1² + (−1)² + 1²) = √3.',
      'Hence, unit vector = (î − ĵ + k̂) / √3.',
    ],
    hinglishMentorNote:
      'Exam mein determinant solve karne se fast hai dot-product check! Jis option ka dot product a=(1,1,0) aur b=(0,1,1) dono ke saath ZERO ho, wahi answer hai: (1 − 1 + 0) = 0 aur (0 − 1 + 1) = 0!',
    shortcutTrick: 'Reverse Check Trick: Answer option ka dot-product a aur b dono se 0 aana chahiye!',
  },
  {
    id: 'jq12',
    track: 'JEE',
    subject: 'Mathematics',
    chapterId: 'jee-math-prob',
    chapterName: 'Probability & Binomial Theorem',
    ncertRef: 'NCERT Class 12 Ch. 13',
    yearTag: 'JEE Main 2023',
    format: 'MCQ',
    difficulty: 'Easy',
    prompt:
      'A fair coin is tossed 4 times independently. What is the probability of getting at least one Head?',
    options: ['15 / 16', '7 / 8', '1 / 16', '3 / 4'],
    correctIndex: 0,
    solutionSteps: [
      'The complement event of "at least one Head" is "getting NO Heads" (all 4 Tails).',
      'Probability of 4 Tails in 4 independent tosses = (1/2)⁴ = 1/16.',
      'Therefore, P(at least 1 Head) = 1 − 1/16 = 15/16.',
    ],
    hinglishMentorNote:
      '"At least 1" sunte hi 4 cases (1H, 2H, 3H, 4H) add mat karne baithna! Hamesha "1 − P(Zero success)" lagao: 1 − (1/2)⁴ = 15/16 in 5 seconds!',
    shortcutTrick: 'P(At least 1) = 1 − P(None). Saves 90% calculation time!',
  },
];

export const QUESTIONS: Question[] = BASE_QUESTIONS;

let fullBankPromise: Promise<Question[]> | null = null;

/**
 * Lazily loads all 10 NEET sets + JEE question banks on demand so initial app boot stays tiny.
 */
export function loadFullQuestionBank(): Promise<Question[]> {
  if (!fullBankPromise) {
    fullBankPromise = Promise.all([
      import('./neetSet01AppQuestions'),
      import('./neetSet02AppQuestions'),
      import('./neetSet03AppQuestions'),
      import('./neetSet04AppQuestions'),
      import('./neetSet05AppQuestions'),
      import('./neetSet06AppQuestions'),
      import('./neetSet07AppQuestions'),
      import('./neetSet08AppQuestions'),
      import('./neetSet09AppQuestions'),
      import('./neetSet10AppQuestions'),
      import('./jeeInteractiveQuestions'),
      import('./jeePracticeSetsQuestions'),
    ]).then(([s1, s2, s3, s4, s5, s6, s7, s8, s9, s10, jeeInt, jeePrac]) => [
      ...s1.NEET_SET_01_APP_QUESTIONS,
      ...s2.NEET_SET_02_APP_QUESTIONS,
      ...s3.NEET_SET_03_APP_QUESTIONS,
      ...s4.NEET_SET_04_APP_QUESTIONS,
      ...s5.NEET_SET_05_APP_QUESTIONS,
      ...s6.NEET_SET_06_APP_QUESTIONS,
      ...s7.NEET_SET_07_APP_QUESTIONS,
      ...s8.NEET_SET_08_APP_QUESTIONS,
      ...s9.NEET_SET_09_APP_QUESTIONS,
      ...s10.NEET_SET_10_APP_QUESTIONS,
      ...jeeInt.JEE_INTERACTIVE_QUESTIONS,
      ...jeePrac.JEE_PRACTICE_SETS_QUESTIONS,
      ...BASE_QUESTIONS,
    ]);
  }
  return fullBankPromise;
}
