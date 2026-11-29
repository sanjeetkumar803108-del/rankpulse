const fs = require('fs');

let code = fs.readFileSync('build_full_200q_set05.cjs', 'utf-8');

const replacements = [
  // 1. Physics: Forward bias diode (Q50)
  {
    target: /{ topic: 'Semiconductors - Forward Bias Depletion Width'[\s\S]*?trick: 'Forward bias = Depletion width & Barrier height DECREASE\.' }/,
    replacement: `{ topic: 'Semiconductors - Reverse Bias Minority Drift', year: 'NEET 2021', q: 'In a reverse-biased p-n junction diode, the tiny reverse saturation current (in microamperes) is caused by the electric field-driven drift of:', opts: ['Thermally generated minority charge carriers', 'Majority electrons from n-side', 'Majority holes from p-side', 'Impurity donor ions'], ans: 1, steps: ['In reverse bias, majority carriers are pulled away from the junction.', 'However, thermally generated minority carriers (electrons in p-side and holes in n-side) are swept across the depletion layer by the junction electric field.', 'This creates a small, temperature-dependent reverse saturation current.'], note: 'Reverse bias me current thermally generated MINORITY carriers ke drift ki wajah se hoti hai.', trick: 'Reverse current = Minority carriers drift.' }`
  },

  // 2. Chemistry: Substituted acetic acid acidity (Q76)
  {
    target: /{ topic: 'Carboxylic Acids - Carboxylic Acid Acidity Substituent Effect'[\s\S]*?trick: 'More -I groups = Stronger acid \(CCl3COOH max\)\.' }/,
    replacement: `{ topic: 'Carboxylic Acids - Dimerization and Boiling Points', year: 'NEET 2022', q: 'Carboxylic acids have significantly higher boiling points than alcohols of comparable molecular mass because carboxylic acid molecules:', opts: ['Form extensive intermolecular hydrogen bonds and exist as stable cyclic dimers', 'Have higher dipole-dipole attractions only', 'Possess polar C-O bonds only', 'Ionize completely in liquid state'], ans: 1, steps: ['Carboxylic acids form two strong intermolecular hydrogen bonds per pair of molecules, forming stable cyclic dimers even in vapor phase.', 'This extensive H-bonding requires much higher thermal energy to separate molecules, leading to higher boiling points than alcohols.'], note: 'Carboxylic acids cyclic dimers banate hain double hydrogen bonding se, isliye boiling point alcohols se bhi zyada hota hai.', trick: 'Carboxylic acids = Cyclic dimers (higher b.p. than alcohols).' }`
  },

  // 3. Chemistry: Saytzeff elimination (Q71)
  {
    target: /{ topic: 'Haloalkanes - Elimination Saytzeff Rule'[\s\S]*?trick: 'Saytzeff rule = More substituted alkene\.' }/,
    replacement: `{ topic: 'Amines & Elimination - Hofmann Elimination Rule', year: 'NEET 2020', q: 'Thermal decomposition of quaternary ammonium hydroxides (e.g. sec-butyltrimethylammonium hydroxide) produces predominantly but-1-ene rather than but-2-ene. This follows:', opts: ['Hofmann elimination rule (less substituted alkene is major product)', 'Saytzeff rule', 'Markovnikov rule', 'Kharasch peroxide effect'], ans: 1, steps: ['Due to steric hindrance and strong electron-withdrawing nature of bulky -N+(CH3)3 group, the most acidic and least hindered beta-hydrogen is abstracted.', 'This preferentially produces the less substituted, less hindered terminal alkene (but-1-ene, Hofmann product).'], note: 'Bulky quaternary ammonium base ke sath Hofmann rule lagta hai aur less substituted alkene major banta hai.', trick: 'Bulky base / Quaternary ammonium = Hofmann rule (less substituted alkene).' }`
  },

  // 4. Chemistry: XeF4 shape (Q54)
  {
    target: /{ topic: 'Chemical Bonding - XeF4 Hybridization and Shape'[\s\S]*?trick: 'XeF4 = sp3d2, Square planar\.' }/,
    replacement: `{ topic: 'Chemical Bonding - XeF2 Linear Geometry', year: 'NEET 2021', q: 'The hybridization of xenon and molecular geometry of xenon difluoride (XeF2) are respectively:', opts: ['sp3d, Linear (with 3 equatorial lone pairs)', 'sp3, Bent', 'sp3d2, Linear', 'sp, Linear'], ans: 1, steps: ['Xenon has 8 valence electrons, forms 2 single bonds with F and has 3 lone pairs.', 'Steric number = 2 bond pairs + 3 lone pairs = 5 => sp3d hybridization.', 'The 3 lone pairs occupy equatorial positions at 120 deg to minimize repulsions, producing a linear F-Xe-F geometry (180 deg).'], note: 'XeF2 me 2 bond pairs + 3 lone pairs = steric number 5 (sp3d). Shape Linear hota hai.', trick: 'XeF2 = sp3d, Linear geometry.' }`
  },

  // 5. Chemistry: Hess Law (Q56)
  {
    target: /{ topic: 'Thermodynamics - Hess Law State Function'[\s\S]*?trick: 'Hess law = Enthalpy is a state function\.' }/,
    replacement: `{ topic: 'Thermodynamics - Enthalpy of Sublimation Relation', year: 'NEET 2022', q: 'The standard enthalpy of sublimation of a substance (Delta_sub H) is related to its standard enthalpy of fusion (Delta_fus H) and enthalpy of vaporization (Delta_vap H) by:', opts: ['Delta_sub H = Delta_fus H + Delta_vap H', 'Delta_sub H = Delta_fus H - Delta_vap H', 'Delta_sub H = Delta_vap H - Delta_fus H', 'Delta_sub H = sqrt(Delta_fus H * Delta_vap H)'], ans: 1, steps: ['Sublimation is direct transition: Solid -> Gas.', 'This can be considered a two-step path: Solid -> Liquid (Fusion) followed by Liquid -> Gas (Vaporization).', 'Since enthalpy is a state function: Delta_sub H = Delta_fus H + Delta_vap H.'], note: 'Sublimation = Fusion + Vaporization. Delta_sub H = Delta_fus H + Delta_vap H.', trick: 'Delta_sub H = Delta_fus H + Delta_vap H.' }`
  },

  // 6. Chemistry: Acidity of Alkynes (Q69)
  {
    target: /{ topic: 'Hydrocarbons - Acidity of Alkynes'[\s\S]*?trick: 'Acidity: sp \(50%\) > sp2 \(33%\) > sp3 \(25%\)\.' }/,
    replacement: `{ topic: 'Hydrocarbons - Kolbe Electrolytic Synthesis', year: 'NEET 2020', q: 'Electrolysis of a concentrated aqueous solution of sodium acetate (CH3COONa) in Kolbe electrolytic synthesis produces:', opts: ['Ethane (C2H6) and CO2 at the anode', 'Methane and O2 at the anode', 'Ethane and H2 at the cathode', 'Ethene at the anode'], ans: 1, steps: ['At Anode: 2 CH3COO^- -> 2 CH3COO* + 2 e^- -> 2 *CH3 + 2 CO2 -> CH3-CH3 (Ethane) + 2 CO2.', 'At Cathode: 2 H2O + 2 e^- -> H2 + 2 OH^- (Hydrogen gas evolved at cathode).'], note: 'Kolbe electrolysis me sodium acetate se Anode par Ethane aur CO2 banti hai, Cathode par H2.', trick: 'Kolbe synthesis of CH3COONa = Ethane + CO2 at anode.' }`
  },

  // 7. Chemistry: Third Law (Q88)
  {
    target: /{ topic: 'Thermodynamics - Third Law of Thermodynamics'[\s\S]*?trick: 'Entropy = 0 at 0 Kelvin\.' }/,
    replacement: `{ topic: 'Thermodynamics - Mayer Relation Cp minus Cv', year: 'NEET 2021', q: 'For one mole of an ideal gas, the difference between molar heat capacity at constant pressure (C_p) and at constant volume (C_v) is given by Mayer relation as:', opts: ['C_p - C_v = R', 'C_p - C_v = R / 2', 'C_p - C_v = gamma R', 'C_p + C_v = R'], ans: 1, steps: ['For an ideal gas, internal energy depends only on temperature (Delta U = C_v Delta T).', 'Enthalpy H = U + P V = U + R T => Delta H = Delta U + R Delta T => C_p Delta T = C_v Delta T + R Delta T.', 'Dividing by Delta T gives Mayer relation: C_p - C_v = R.'], note: 'Mayer relation: Cp - Cv = R (1 mole ideal gas ke liye).', trick: 'C_p - C_v = R.' }`
  },

  // 8. Botany: Ethylene fruit ripening (Q117)
  {
    target: /{ topic: 'Plant Growth - Ethylene Fruit Ripening'[\s\S]*?trick: 'Fruit ripening gas = Ethylene\.' }/,
    replacement: `{ topic: 'Plant Growth - Photoperiodism Florigen', year: 'NEET 2022', q: 'The site of perception of light and dark duration (photoperiod) for induction of flowering in angiosperms is the:', opts: ['Leaves (which synthesize the hypothetical flowering signal florigen)', 'Shoot apical meristem directly', 'Floral buds', 'Root tips'], ans: 1, steps: ['The site of perception of light/dark duration is the leaves.', 'Phytochromes in leaves perceive the photoperiodic stimulus, stimulating synthesis of a mobile flowering hormone (florigen / FT protein) that migrates to shoot apex to initiate flowering.'], note: 'Photoperiod ka perception Leaves karti hain aur Florigen shoot apex par bhejti hain.', trick: 'Site of light perception = Leaves.' }`
  },

  // 9. Botany: Cytochrome c / Complex IV (Q116)
  {
    target: /{ topic: 'Respiration - Cytochrome c Mobile Carrier'[\s\S]*?trick: 'Cytochrome c = Mobile carrier between Complex III and IV\.' }/,
    replacement: `{ topic: 'Respiration - Energy Efficiency in Fermentation', year: 'NEET 2021', q: 'In both lactic acid and alcoholic fermentation under anaerobic conditions, what percentage of the total energy trapped in glucose is released?', opts: ['Less than 7%', 'About 38%', 'About 45%', 'Zero'], ans: 1, steps: ['Fermentation accounts for only partial breakdown of glucose into lactate or ethanol + CO2.', 'Less than 7% of the total energy in glucose is released, and not all of it is trapped in the form of high-energy ATP bonds (net gain of only 2 ATP).'], note: 'Anaerobic fermentation me glucose ki 7% se bhi kam energy release hoti hai.', trick: 'Fermentation energy release = Less than 7%.' }`
  },

  // 10. Botany: Apomixis (Q121)
  {
    target: /{ topic: 'Reproduction in Plants - Apomixis Definition'[\s\S]*?trick: 'Apomixis = Seeds without fertilization\.' }/,
    replacement: `{ topic: 'Reproduction in Plants - Polyembryony in Citrus', year: 'NEET 2020', q: 'In many Citrus (orange, lemon) and Mango varieties, polyembryony (occurrence of more than one embryo in a seed) is predominantly caused by:', opts: ['Maternal nucellar cells surrounding the embryo sac dividing and protruding into the embryo sac', 'Fertilization of synergids by multiple pollen tubes', 'Cleavage of the primary endosperm nucleus', 'Fusion of antipodal cells'], ans: 1, steps: ['In Citrus and Mango, nucellar cells surrounding the embryo sac start dividing, protrude into the embryo sac and develop into additional diploid embryos.', 'In such species, each seed contains multiple embryos (Adventive polyembryony).'], note: 'Citrus aur Mango me nucellar cells embryo sac me ghus kar extra embryos banate hain (Polyembryony).', trick: 'Citrus polyembryony = Nucellar cells.' }`
  },

  // 11. Zoology: Tidal Volume (Q156)
  {
    target: /{ topic: 'Breathing - Tidal Volume Value'[\s\S]*?trick: 'TV = 500 mL\.' }/,
    replacement: `{ topic: 'Breathing - Inspiratory Capacity IC Formula', year: 'NEET 2021', q: 'The total volume of air a person can inspire after a normal quiet expiration (Inspiratory Capacity, IC) is given by:', opts: ['TV + IRV (Tidal Volume + Inspiratory Reserve Volume, approx 3000–3500 mL)', 'TV + ERV', 'IRV + ERV', 'TLC - RV'], ans: 1, steps: ['Inspiratory Capacity (IC) is the maximum volume of air inspired after a normal expiration.', 'IC = Tidal Volume (TV ~ 500 mL) + Inspiratory Reserve Volume (IRV ~ 2500-3000 mL) = 3000 to 3500 mL.'], note: 'Inspiratory Capacity (IC) = TV + IRV (lagbhag 3000-3500 mL).', trick: 'IC = TV + IRV.' }`
  },

  // 12. Zoology: ANF (Q161)
  {
    target: /{ topic: 'Excretion - ANF Antagonist to RAAS'[\s\S]*?trick: 'ANF = Vasodilation, lowers BP \(anti-RAAS\)\.' }/,
    replacement: `{ topic: 'Excretion - Micturition Reflex Stretch Receptors', year: 'NEET 2022', q: 'The process of release of urine (micturition) is initiated when stretch receptors on the urinary bladder wall send signals to the:', opts: ['Central Nervous System (CNS) causing motor contraction of bladder and sphincter relaxation', 'Hypothalamus directly', 'Juxtaglomerular apparatus', 'Adrenal medulla'], ans: 1, steps: ['As the urinary bladder fills with urine, its muscular wall is stretched.', 'Stretch receptors send impulses to the CNS, which initiates motor output causing contraction of smooth muscles of bladder and simultaneous relaxation of urethral sphincter (micturition reflex).'], note: 'Bladder bharne par stretch receptors CNS ko signal bhejte hain jisse bladder contract aur sphincter relax hota hai.', trick: 'Micturition = Stretch receptors -> CNS.' }`
  },

  // 13. Zoology: Acrosome (Q168)
  {
    target: /{ topic: 'Human Reproduction - Acrosome Origin and Enzymes'[\s\S]*?trick: 'Acrosome = Golgi apparatus \+ Sperm lysins\.' }/,
    replacement: `{ topic: 'Human Reproduction - Sperm Middle Piece Nebenkern', year: 'NEET 2020', q: 'The middle piece of a human spermatozoon contains numerous spiral mitochondria (Nebenkern) whose primary function is to:', opts: ['Produce ATP energy to power tail motility essential for fertilization', 'Digest the zona pellucida of the ovum', 'Provide genetic information to zygote', 'Guide the sperm towards chemical attractants'], ans: 1, steps: ['The middle piece of sperm possesses numerous mitochondria arranged spirally around the axial filament (Nebenkern).', 'They generate energy (ATP) for the movement of the tail that facilitates sperm motility essential for reaching and fertilizing the ovum.'], note: 'Sperm ke middle piece me spiral mitochondria hote hain jo sperm tail ko motility ke liye ATP dete hain.', trick: 'Sperm middle piece = Mitochondria producing ATP for motility.' }`
  }
];

let replaced = 0;
for (const r of replacements) {
  if (r.target.test(code)) {
    code = code.replace(r.target, r.replacement);
    replaced++;
  } else {
    console.warn('Target regex did not match in Set 05!');
  }
}

fs.writeFileSync('build_full_200q_set05.cjs', code, 'utf-8');
console.log('Successfully replaced ' + replaced + ' questions in build_full_200q_set05.cjs!');
