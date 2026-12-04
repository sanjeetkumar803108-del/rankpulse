import type { FormulaSheet } from './formulaSheets';

export const CHEMISTRY_FORMULA_SHEETS: FormulaSheet[] = [
  // ================= CLASS 11 CHEMISTRY =================
  {
    id: 'fs-chem-mole',
    chapterId: 'jee-chem-mole',
    subject: 'Chemistry',
    classLevel: '11',
    chapterName: 'Mole Concept & Stoichiometry',
    tracks: ['JEE', 'NEET'],
    highYieldTag: 'Foundation · 1-2 Qs',
    formulas: [
      {
        label: 'Mole Conversions',
        expr: '$n = \\frac{w(\\text{g})}{M} = \\frac{N}{N_A} = \\frac{V_{\\text{STP}}(\\text{L})}{22.7}$ (ideal gases only; $22.4\\text{ L}$ at $1\\text{ atm}, 273\\text{ K}$); $N_A = 6.022\\times 10^{23}$',
      },
      {
        label: 'Molarity ($M$), Molality ($m$) & Mole Fraction',
        expr: '$M = \\frac{n_{\\text{solute}}}{V_{\\text{sol (L)}}}$, $m = \\frac{n_{\\text{solute}}}{W_{\\text{solvent (kg)}}}$, $\\chi_A + \\chi_B = 1$',
      },
      {
        label: 'Molarity-Molality & Density Link',
        expr: '$m = \\frac{1000 M}{1000 d - M \\cdot M_{\\text{solute}}}$, $M = \\frac{10 \\cdot (\\%\\text{ w/w}) \\cdot d}{M_{\\text{solute}}}$',
      },
      {
        label: 'Dilution & Mixing Laws',
        expr: '$M_1 V_1 = M_2 V_2$, $M_{\\text{mix}} = \\frac{M_1 V_1 + M_2 V_2}{V_1 + V_2}$, Equivalents $N_1 V_1 = N_2 V_2$',
      },
      {
        label: 'Normality & $n$-Factor',
        expr: '$N = M \\times n_f$, Equivalent weight $E = \\frac{M}{n_f}$; Redox: $n_f = \\text{total } e^- \\text{ transferred per mole}$',
      },
      {
        label: 'Limiting Reagent & Percentage Yield',
        expr: 'Check smallest $\\frac{\\text{moles given}}{\\text{stoichiometric coeff.}}$; $\\%\\text{ yield} = \\frac{\\text{Actual}}{\\text{Theoretical}} \\times 100$',
      },
    ],
    examTraps: [
      'Molality ($m$), mole fraction ($\\chi$), and $\\text{w/w}\\%$ are temperature-independent; Molarity ($M$) and Normality ($N$) decrease as $T$ rises.',
      'Old STP ($1\\text{ atm}, 273\\text{ K}$) uses $22.4\\text{ L/mol}$, whereas IUPAC STP ($1\\text{ bar}, 273\\text{ K}$) uses $22.7\\text{ L/mol}$.',
    ],
  },
  {
    id: 'fs-chem-atom',
    chapterId: 'jee-chem-atom',
    neetChapterId: 'neet-chem-structure-atom',
    subject: 'Chemistry',
    classLevel: '11',
    chapterName: 'Atomic Structure',
    tracks: ['JEE', 'NEET'],
    highYieldTag: 'High Yield · 2 Qs',
    formulas: [
      {
        label: 'Bohr Orbits, Velocity & Energy',
        expr: '$mvr = \\frac{nh}{2\\pi}$, $r_n = 0.529\\frac{n^2}{Z}\\text{ \\AA}$, $v_n = 2.18\\times 10^6\\frac{Z}{n}\\text{ m/s}$, $E_n = -13.6\\frac{Z^2}{n^2}\\text{ eV/atom}$',
      },
      {
        label: 'Hydrogen Spectral Series ($\\bar{\\nu} = 1/\\lambda$)',
        expr: '$\\bar{\\nu} = R_H Z^2\\left(\\frac{1}{n_1^2} - \\frac{1}{n_2^2}\\right)$, $R_H \\approx 109677\\text{ cm}^{-1}$; Lyman ($n_1=1$, UV), Balmer ($n_1=2$, Vis); Max lines $= \\frac{n(n-1)}{2}$',
      },
      {
        label: 'de Broglie & Heisenberg Uncertainty Principle',
        expr: '$\\lambda = \\frac{h}{mv} = \\frac{h}{\\sqrt{2mK}}$, $\\lambda_{e^-} = \\frac{12.27}{\\sqrt{V}}\\text{ \\AA}$; $\\Delta x \\cdot \\Delta p \\ge \\frac{h}{4\\pi}$',
      },
      {
        label: 'Orbital & Spin Angular Momentum',
        expr: 'Orbital: $\\sqrt{\\ell(\\ell+1)}\\frac{h}{2\\pi}$; Spin: $\\sqrt{s(s+1)}\\frac{h}{2\\pi}$ ($s = 1/2$)',
      },
      {
        label: 'Radial, Angular & Total Nodes',
        expr: 'Radial nodes $= n - \\ell - 1$; Angular nodes $= \\ell$; Total nodes $= n - 1$',
      },
      {
        label: 'Quantum Numbers & Subshell Capacity',
        expr: 'Orbitals in shell $= n^2$ (max $2n^2\\,e^-$); Subshell $= 2\\ell + 1$ orbitals; Filling follows $(n + \\ell)$ rule',
      },
    ],
    examTraps: [
      'Be careful: $mvr = \\frac{nh}{2\\pi}$ is BOHR’s planar angular momentum, whereas quantum mechanics gives $\\sqrt{\\ell(\\ell+1)}\\frac{h}{2\\pi}$ ($0$ for $s$-orbitals!).',
      'Electronic configurations of $\\mathrm{Cr}$ ($[\\mathrm{Ar}]3d^5 4s^1$) and $\\mathrm{Cu}$ ($[\\mathrm{Ar}]3d^{10} 4s^1$) disobey simple $(n+\\ell)$ due to exchange & symmetry stability.',
    ],
  },
  {
    id: 'fs-chem-periodic',
    chapterId: 'jee-chem-periodic',
    subject: 'Chemistry',
    classLevel: '11',
    chapterName: 'Periodic Table & Periodicity',
    tracks: ['JEE', 'NEET'],
    highYieldTag: 'High Scoring · 1-2 Qs',
    formulas: [
      {
        label: 'Effective Nuclear Charge & Radius Trend',
        expr: '$Z_{\\text{eff}} = Z - \\sigma$; Isoelectronic radius $\\propto \\frac{1}{Z}$ ($\\mathrm{N^{3-} > O^{2-} > F^- > Na^+ > Mg^{2+} > Al^{3+}}$)',
      },
      {
        label: 'Ionization Enthalpy ($\\mathrm{IE_1}$) Period 2 Order',
        expr: '$\\mathrm{Li < B < Be < C < O < N < F < Ne}$ (half-filled $2p^3$ of $\\mathrm{N}$ & full $2s^2$ of $\\mathrm{Be}$ jump ahead)',
      },
      {
        label: 'Negative Electron Gain Enthalpy Order',
        expr: 'Halogens: $\\mathrm{Cl > F > Br > I}$; Chalcogens: $\\mathrm{S > Se > Te > Po > O}$ ($3p$ beats compact $2p$)',
      },
      {
        label: 'Electronegativity & Ionic Character',
        expr: 'Pauling scale: $\\mathrm{F}(4.0) > \\mathrm{O}(3.5) > \\mathrm{N}(3.0) \\approx \\mathrm{Cl}(3.0)$; $\\%\\text{ ionic} = 16|\\Delta\\chi| + 3.5(\\Delta\\chi)^2$',
      },
      {
        label: 'Nature of Oxides',
        expr: 'Acidic: $\\mathrm{SO_3, Cl_2O_7, N_2O_5}$; Basic: $\\mathrm{Na_2O, CaO}$; Amphoteric: $\\mathrm{Al_2O_3, ZnO, BeO, SnO_2, PbO_2}$; Neutral: $\\mathrm{CO, NO, N_2O}$',
      },
    ],
    examTraps: [
      'Fluorine has HIGHER electronegativity than $\\mathrm{Cl}$, but Chlorine has MORE negative electron gain enthalpy than $\\mathrm{F}$ due to compact $2p$-$2p$ repulsion.',
      'Ga has slightly SMALLER atomic radius than $\\mathrm{Al}$ ($d$-block contraction); similarly $\\mathrm{Zr} \\approx \\mathrm{Hf}$ ($4f$ lanthanoid contraction).',
    ],
  },
  {
    id: 'fs-chem-bonding',
    chapterId: 'jee-chem-bonding',
    neetChapterId: 'neet-chem-bond',
    subject: 'Chemistry',
    classLevel: '11',
    chapterName: 'Chemical Bonding & MOT',
    tracks: ['JEE', 'NEET'],
    highYieldTag: 'Guaranteed 2-3 Qs',
    formulas: [
      {
        label: 'Steric Number & Hybridization',
        expr: '$\\text{SN} = \\frac{1}{2}(V + M - C + A) = \\sigma\\text{-bonds} + \\text{LP}$; $\\text{SN}=4\\to sp^3$, $5\\to sp^3d$, $6\\to sp^3d^2$, $7\\to sp^3d^3$',
      },
      {
        label: 'Dipole Moment & Formal Charge',
        expr: '$\\mu = q\\times d$ ($1\\text{ D} = 3.336\\times 10^{-30}\\text{ C}\\cdot\\text{m}$); $\\text{FC} = V - L - \\frac{S}{2}$',
      },
      {
        label: 'Molecular Orbital Bond Order & Magnetism',
        expr: '$\\text{BO} = \\frac{N_b - N_a}{2}$; $14\\,e^-$ ($\\mathrm{N_2, CO, NO^+, CN^-}$): $\\text{BO} = 3$; Paramagnetic: $\\mathrm{O_2}$ ($\\text{BO}=2$), $\\mathrm{B_2}$ ($\\text{BO}=1$)',
      },
      {
        label: 'MOT Filling Crossover ($\\le 14\\,e^-$ vs $> 14\\,e^-$)',
        expr: '$\\le 14\\,e^-$: $\\pi 2p_x = \\pi 2p_y < \\sigma 2p_z$; $> 14\\,e^-$ ($\\mathrm{O_2, F_2}$): $\\sigma 2p_z < \\pi 2p_x = \\pi 2p_y$',
      },
      {
        label: 'Fajan’s Rules (Covalent Character in Ionic)',
        expr: 'Favoured by small cation, large anion, high charge, and pseudo-noble gas $18\\,e^-$ config ($\\mathrm{Cu^+, Ag^+}$)',
      },
      {
        label: 'VSEPR Lone-Pair Repulsion Order',
        expr: '$\\text{LP}-\\text{LP} > \\text{LP}-\\text{BP} > \\text{BP}-\\text{BP}$; Bond angle shrinks with more LP or less electronegative central atom',
      },
    ],
    examTraps: [
      '$\\mathrm{NH_3}$ ($\\mu = 1.47\\text{ D}$) has a LARGER dipole moment than $\\mathrm{NF_3}$ ($0.24\\text{ D}$) because $\\mathrm{N}$-$\\mathrm{F}$ bond dipoles oppose the lone pair!',
      '$\\mathrm{H_2O}$ has higher boiling point than $\\mathrm{HF}$ because $\\mathrm{H_2O}$ forms 4 H-bonds per molecule (3D cage) vs 2 in $\\mathrm{HF}$.',
    ],
  },
  {
    id: 'fs-chem-thermo',
    chapterId: 'jee-chem-thermo',
    subject: 'Chemistry',
    classLevel: '11',
    chapterName: 'Chemical Thermodynamics',
    tracks: ['JEE', 'NEET'],
    highYieldTag: 'High Yield · 2 Qs',
    formulas: [
      {
        label: 'First Law (IUPAC), Enthalpy & Heat Capacity',
        expr: '$\\Delta U = q + w$ ($w = -P_{\\text{ext}}\\Delta V$); $\\Delta H = \\Delta U + \\Delta n_g RT$; $C_P - C_V = R$; Adiabatic $w = \\frac{nR\\Delta T}{\\gamma - 1}$',
      },
      {
        label: 'Isothermal Reversible & Irreversible Work',
        expr: 'Reversible: $w_{\\text{rev}} = -2.303 nRT\\log_{10}\\frac{V_2}{V_1}$; Irreversible: $w_{\\text{irrev}} = -P_{\\text{ext}}(V_2 - V_1)$',
      },
      {
        label: 'Hess’s Law & Reaction Enthalpy',
        expr: '$\\Delta_r H^\\circ = \\sum \\nu_i\\Delta_f H^\\circ(\\text{prod}) - \\sum \\nu_i\\Delta_f H^\\circ(\\text{react}) = \\sum \\text{BE}(\\text{react}) - \\sum \\text{BE}(\\text{prod})$ (gaseous state only)',
      },
      {
        label: 'Entropy Changes',
        expr: '$\\Delta S = \\frac{q_{\\text{rev}}}{T}$; Ideal gas: $\\Delta S = nC_V\\ln\\frac{T_2}{T_1} + nR\\ln\\frac{V_2}{V_1}$',
      },
      {
        label: 'Gibbs Energy, Spontaneity & Equilibrium',
        expr: '$\\Delta G = \\Delta H - T\\Delta S$ ($< 0$ spontaneous); $\\Delta G^\\circ = -RT\\ln K = -2.303 RT\\log_{10} K$',
      },
    ],
    examTraps: [
      'IUPAC Chemistry sign: work done ON system is POSITIVE ($w = -P_{\\text{ext}}\\Delta V$), whereas Physics uses work done BY system ($W = +P\\Delta V$).',
      'Watch bond enthalpies carefully: $\\Delta_r H = \\text{BE}(\\text{reactants}) - \\text{BE}(\\text{products})$ (REVERSED from $\\Delta_f H$ products minus reactants)!',
    ],
  },
  {
    id: 'fs-chem-equilibrium',
    chapterId: 'jee-chem-equilibrium',
    neetChapterId: 'neet-chem-equil',
    subject: 'Chemistry',
    classLevel: '11',
    chapterName: 'Chemical & Ionic Equilibrium',
    tracks: ['JEE', 'NEET'],
    highYieldTag: 'High Yield · 2-3 Qs',
    formulas: [
      {
        label: '$K_p$, $K_c$ & van’t Hoff Temperature Dependence',
        expr: '$K_p = K_c (RT)^{\\Delta n_g}$; $\\log_{10}\\frac{K_2}{K_1} = \\frac{\\Delta H^\\circ}{2.303 R}\\left(\\frac{1}{T_1} - \\frac{1}{T_2}\\right)$',
      },
      {
        label: 'Ostwald Dilution Law & Water Ionic Product',
        expr: '$K_a = \\frac{c\\alpha^2}{1 - \\alpha} \\approx c\\alpha^2$ ($\\alpha \\ll 1$), $[\\mathrm{H^+}] = \\sqrt{K_a c}$; $K_w = [\\mathrm{H^+}][\\mathrm{OH^-}] = 10^{-14}$ ($298\\text{ K}$)',
      },
      {
        label: 'Henderson-Hasselbalch (Buffer pH)',
        expr: 'Acidic: $\\text{pH} = \\text{p}K_a + \\log_{10}\\frac{[\\text{Conjugate Base}]}{[\\text{Acid}]}$; Basic: $\\text{pOH} = \\text{p}K_b + \\log_{10}\\frac{[\\text{Conjugate Acid}]}{[\\text{Base}]}$',
      },
      {
        label: 'Salt Hydrolysis ($h$ and $\\text{pH}$ at $298\\text{ K}$)',
        expr: '$h = \\sqrt{K_h / c}$ ($K_h = \\frac{K_w}{K_a}$ WA+SB, $\\frac{K_w}{K_b}$ SA+WB, $\\frac{K_w}{K_a K_b}$ WA+WB); $\\text{pH}$: WA+SB $7 + \\frac{1}{2}(\\text{p}K_a + \\log c)$, SA+WB $7 - \\frac{1}{2}(\\text{p}K_b + \\log c)$, WA+WB $7 + \\frac{1}{2}(\\text{p}K_a - \\text{p}K_b)$',
      },
      {
        label: 'Solubility Product ($K_{sp}$) for $A_x B_y$',
        expr: '$K_{sp} = x^x y^y s^{x+y}$ ($AB: s^2$, $AB_2: 4s^3$, $A_2B_3: 108s^5$); Precipitation occurs if $Q_{sp} > K_{sp}$',
      },
    ],
    examTraps: [
      'For $\\text{pH}$ of $10^{-8}\\text{ M HCl}$, include water’s $[\\mathrm{H^+}] = 10^{-7}\\text{ M}$, giving $\\text{pH} \\approx 6.98$, NEVER $8$!',
      '$K_{\\text{eq}}$ depends ONLY on temperature, NOT on pressure, concentration, or catalyst.',
    ],
  },
  {
    id: 'fs-chem-goc',
    chapterId: 'jee-chem-goc',
    subject: 'Chemistry',
    classLevel: '11',
    chapterName: 'GOC & Isomerism',
    tracks: ['JEE', 'NEET'],
    highYieldTag: 'Organic Backbone · 3 Qs',
    formulas: [
      {
        label: 'Degree of Unsaturation (DBE)',
        expr: '$\\text{DBE} = C + 1 - \\frac{H + X - N}{2}$ (oxygen/sulfur do not affect count)',
      },
      {
        label: 'Hückel Aromaticity Criterion',
        expr: 'Cyclic, planar, fully conjugated, and $(4n + 2)\\pi$ electrons ($2, 6, 10\\dots$); $4n\\pi$ = Antiaromatic',
      },
      {
        label: 'Reactive Intermediate Stability Orders',
        expr: 'Carbocation/Radical: $\\text{Benzyl} \\approx \\text{Allyl} > 3^\\circ > 2^\\circ > 1^\\circ > \\mathrm{CH_3}$; Carbanion: $\\mathrm{CH_3^-} > 1^\\circ > 2^\\circ > 3^\\circ$',
      },
      {
        label: 'Acidity & Basicity Orders',
        expr: 'Acidity: $\\mathrm{RSO_3H > RCOOH > H_2CO_3 > PhOH > H_2O > ROH > RC\\equiv CH}$ ($\\mathrm{NaHCO_3}$ evolves $\\mathrm{CO_2}$ if $\\text{p}K_a < 6.3$); Basicity (aq.): $\\mathrm{R_2NH > RNH_2 > R_3N > NH_3 > PhNH_2}$; Ortho-effect: $o$-substituted benzoic acids $>$ benzoic acid, $o$-substituted anilines $<$ aniline',
      },
      {
        label: 'Optical Isomerism & Stereocenters',
        expr: 'Maximum stereoisomers $= 2^n$ (when asymmetric); Meso compounds are optically inactive via internal symmetry plane ($\\sigma$)',
      },
    ],
    examTraps: [
      '$\\mathrm{-NO_2}$ and $\\mathrm{-CN}$ are strong $-M, -I$ deactivating meta-directors, whereas halogens ($\\mathrm{-Cl, -Br}$) are $-I > +M$ deactivating yet ORTHO/PARA directors!',
      'Picric acid ($2,4,6$-trinitrophenol) reacts with $\\mathrm{NaHCO_3}$ to evolve $\\mathrm{CO_2}$ even though it is a phenol, because $\\text{p}K_a \\approx 0.4$.',
    ],
  },
  {
    id: 'fs-chem-hydrocarbons',
    chapterId: 'jee-chem-hydrocarbons',
    subject: 'Chemistry',
    classLevel: '11',
    chapterName: 'Hydrocarbons',
    tracks: ['JEE', 'NEET'],
    highYieldTag: 'High Yield · 2 Qs',
    formulas: [
      {
        label: 'Wurtz & Kolbe’s Electrolysis',
        expr: '$2\\mathrm{R{-}X} + 2\\mathrm{Na} \\xrightarrow{\\text{dry ether}} \\mathrm{R{-}R}$ (best for symmetrical alkanes); $\\mathrm{RCOONa}$ electrolysis gives $\\mathrm{R{-}R}$ at anode',
      },
      {
        label: 'Alkene Addition (Markovnikov & Kharasch Peroxide)',
        expr: '$\\mathrm{HX}$ adds via carbocation (rearranges!); $\\mathrm{HBr} + \\mathrm{ROOR}$ gives Anti-Markovnikov product via free radical',
      },
      {
        label: 'Ozonolysis & Hydroboration-Oxidation',
        expr: '$\\mathrm{O_3, Zn/H_2O}$ cleaves $\\mathrm{C=C}$ to $\\mathrm{C=O}$; $\\mathrm{BH_3/THF}, \\mathrm{H_2O_2/OH^-}$ gives syn Anti-Markovnikov alcohol',
      },
      {
        label: 'Partial Reduction of Alkynes',
        expr: 'Lindlar catalyst ($\\mathrm{Pd/BaSO_4}$) gives CIS-alkene; Birch ($\\mathrm{Na/liq. NH_3}$) gives TRANS-alkene',
      },
      {
        label: 'Alkyne Hydration (Kucherov) & Trimerization',
        expr: '$\\mathrm{RC\\equiv CH} \\xrightarrow{\\mathrm{Hg^{2+}/H^+}} \\mathrm{RCOCH_3}$ (Markovnikov ketone); $3\\mathrm{HC\\equiv CH} \\xrightarrow{\\text{Red hot Fe, } 873\\text{ K}} \\mathrm{C_6H_6}$',
      },
    ],
    examTraps: [
      'Kharasch peroxide effect (Anti-Markovnikov) works ONLY for $\\mathrm{HBr}$, NEVER for $\\mathrm{HCl}$ or $\\mathrm{HI}$ (thermodynamically unfavourable propagation step).',
      'Terminal alkynes give white precipitate with Tollens’ reagent ($[\\mathrm{Ag(NH_3)_2}]^+$) and red precipitate with $\\mathrm{Cu_2Cl_2/NH_4OH}$.',
    ],
  },

  // ================= CLASS 12 CHEMISTRY =================
  {
    id: 'fs-chem-solutions',
    chapterId: 'jee-chem-solutions',
    subject: 'Chemistry',
    classLevel: '12',
    chapterName: 'Solutions & Colligative Properties',
    tracks: ['JEE', 'NEET'],
    highYieldTag: 'Guaranteed 2 Qs',
    formulas: [
      {
        label: 'Henry’s Law & Raoult’s Law',
        expr: '$p = K_H\\chi$ (higher $K_H \\implies$ lower solubility); $P_{\\text{total}} = p_A^\\circ\\chi_A + p_B^\\circ\\chi_B$',
      },
      {
        label: 'Vapour Phase Composition ($y_A$)',
        expr: '$\\frac{1}{P_{\\text{total}}} = \\frac{y_A}{p_A^\\circ} + \\frac{y_B}{p_B^\\circ}$, where $p_A = y_A P_{\\text{total}}$',
      },
      {
        label: 'Relative Lowering of Vapour Pressure',
        expr: '$\\frac{p^\\circ - p}{p^\\circ} = i\\cdot\\chi_{\\text{solute}}$ (exact form: $\\frac{p^\\circ - p}{p} = \\frac{i\\,n_2}{n_1}$)',
      },
      {
        label: 'Boiling Elevation, Freezing Depression & Osmotic Pressure',
        expr: '$\\Delta T_b = i K_b m$, $\\Delta T_f = i K_f m$, $\\Pi = iCRT$ ($C$ in mol/L)',
      },
      {
        label: 'van’t Hoff Factor ($i$)',
        expr: 'Dissociation: $i = 1 + (n - 1)\\alpha$; Association ($n$ molecules $\\to 1$): $i = 1 - \\alpha\\left(1 - \\frac{1}{n}\\right)$',
      },
    ],
    examTraps: [
      'Positive deviation from Raoult’s law ($\\Delta H_{\\text{mix}} > 0, \\Delta V_{\\text{mix}} > 0$) forms MINIMUM-boiling azeotropes (e.g., Ethanol + Water).',
      'Always use Osmotic Pressure ($\\Pi = iCRT$) for molar mass of polymers/proteins because it has large measurable magnitude near room temperature.',
    ],
  },
  {
    id: 'fs-chem-electro',
    chapterId: 'jee-chem-redox-elec',
    neetChapterId: 'neet-chem-elec',
    subject: 'Chemistry',
    classLevel: '12',
    chapterName: 'Electrochemistry & Redox',
    tracks: ['JEE', 'NEET'],
    highYieldTag: 'Guaranteed 2-3 Qs',
    formulas: [
      {
        label: 'Nernst Equation (at $298\\text{ K}$) & Equilibrium',
        expr: '$E_{\\text{cell}} = E^\\circ_{\\text{cell}} - \\frac{0.0591}{n}\\log_{10} Q$; At equilibrium $E^\\circ_{\\text{cell}} = \\frac{0.0591}{n}\\log_{10} K_c$',
      },
      {
        label: 'Gibbs Energy & Intensive Mixing Rule',
        expr: '$\\Delta G^\\circ = -nFE^\\circ_{\\text{cell}}$; For $E^\\circ_3$ from two half-cells: $n_3 E^\\circ_3 = n_1 E^\\circ_1 + n_2 E^\\circ_2$',
      },
      {
        label: 'Faraday’s Laws of Electrolysis',
        expr: '$w = ZIt = \\frac{E_{\\text{eq}} I t}{96500}$, Charge of $1\\text{ mol } e^- = 1\\text{ F} \\approx 96500\\text{ C}$',
      },
      {
        label: 'Conductance, Cell Constant & Molar Conductivity',
        expr: '$\\kappa = \\frac{1}{R}\\cdot G^*$ ($G^* = \\frac{\\ell}{A}$), $\\Lambda_m = \\frac{\\kappa\\times 1000}{M}\\text{ S}\\cdot\\text{cm}^2\\text{mol}^{-1}$',
      },
      {
        label: 'Kohlrausch Law & Weak Electrolyte',
        expr: '$\\Lambda_m = \\Lambda_m^\\circ - A\\sqrt{c}$; $\\Lambda_m^\\circ(A_x B_y) = x\\lambda^\\circ_+ + y\\lambda^\\circ_-$; $\\alpha = \\frac{\\Lambda_m}{\\Lambda_m^\\circ}$',
      },
    ],
    examTraps: [
      'NEVER multiply $E^\\circ$ when scaling a half-reaction! $E^\\circ$ is intensive — always convert to $\\Delta G^\\circ = -nFE^\\circ$ before adding/subtracting half-cells.',
      'On dilution, specific conductivity $\\kappa$ ALWAYS DECREASES, whereas molar conductivity $\\Lambda_m$ ALWAYS INCREASES.',
    ],
  },
  {
    id: 'fs-chem-kinetics',
    chapterId: 'jee-chem-kinetics',
    subject: 'Chemistry',
    classLevel: '12',
    chapterName: 'Chemical Kinetics',
    tracks: ['JEE', 'NEET'],
    highYieldTag: 'High Scoring · 2 Qs',
    formulas: [
      {
        label: 'Rate & Order Units ($k$)',
        expr: 'Rate $= k[A]^x[B]^y$; Unit of $k$ for $n$-th order $= (\\text{mol L}^{-1})^{1-n}\\text{ s}^{-1}$',
      },
      {
        label: 'Zero-Order Kinetics',
        expr: '$[R] = [R]_0 - kt$, $t_{1/2} = \\frac{[R]_0}{2k}$, $t_{\\text{completion}} = \\frac{[R]_0}{k}$',
      },
      {
        label: 'First-Order Kinetics (Concentration & Pressure)',
        expr: '$k = \\frac{2.303}{t}\\log_{10}\\frac{[R]_0}{[R]}$, $t_{1/2} = \\frac{0.693}{k}$ (indep. of $[R]_0$); Gas $A\\to B+C$: $k = \\frac{2.303}{t}\\log_{10}\\frac{P_i}{2P_i - P_t}$',
      },
      {
        label: 'Shortcut Half-Life Fractions (First Order)',
        expr: '$t_{75\\%} = 2\\,t_{50\\%}$, $t_{87.5\\%} = 3\\,t_{50\\%}$, $t_{99.9\\%} \\approx 10\\,t_{50\\%}$',
      },
      {
        label: 'Arrhenius Equation',
        expr: '$k = A e^{-E_a / RT}$, $\\log_{10}\\frac{k_2}{k_1} = \\frac{E_a}{2.303 R}\\left(\\frac{1}{T_1} - \\frac{1}{T_2}\\right)$, $\\Delta H = E_{a,f} - E_{a,b}$',
      },
    ],
    examTraps: [
      'A catalyst lowers activation energy $E_a$ equally for forward and reverse reactions — it speeds up equilibrium attainment WITHOUT changing $\\Delta H, \\Delta G$, or $K_{\\text{eq}}$.',
      'Order of reaction is purely experimental (can be zero or fractional); Molecularity applies only to elementary steps and is always a positive integer ($1, 2, 3$).',
    ],
  },
  {
    id: 'fs-chem-df-block',
    chapterId: 'jee-chem-df-block',
    neetChapterId: 'neet-chem-d-f-block',
    subject: 'Chemistry',
    classLevel: '12',
    chapterName: 'd- & f-Block Elements',
    tracks: ['JEE', 'NEET'],
    highYieldTag: 'NCERT Direct · 2 Qs',
    formulas: [
      {
        label: 'Spin-Only Magnetic Moment',
        expr: '$\\mu = \\sqrt{n(n + 2)}\\text{ BM}$ ($n=$ unpaired $e^-$; $n=5 \\implies \\sqrt{35} \\approx 5.92\\text{ BM}$)',
      },
      {
        label: 'Exceptional $d$-Block Configurations',
        expr: '$\\mathrm{Cr}$: $[\\mathrm{Ar}]3d^5 4s^1$; $\\mathrm{Cu}$: $[\\mathrm{Ar}]3d^{10} 4s^1$; $\\mathrm{Pd}$: $[\\mathrm{Kr}]4d^{10} 5s^0$',
      },
      {
        label: 'Chromate-Dichromate pH Equilibrium',
        expr: '$2\\mathrm{CrO_4^{2-}} \\text{ (yellow)} + 2\\mathrm{H^+} \\rightleftharpoons \\mathrm{Cr_2O_7^{2-}} \\text{ (orange)} + \\mathrm{H_2O}$',
      },
      {
        label: '$\\mathrm{KMnO_4}$ Oxidizing Stoichiometry ($n$-factor)',
        expr: 'Acidic ($n_f=5$): $\\mathrm{MnO_4^-} \\to \\mathrm{Mn^{2+}}$; Neutral/Faint alkaline ($n_f=3$): $\\mathrm{MnO_2}$ ($\\mathrm{I^- \\to IO_3^-}$); Strong alkaline ($n_f=1$): $\\mathrm{MnO_4^{2-}}$',
      },
      {
        label: 'Lanthanoid Trends & Anomalies',
        expr: 'Common O.S. $= +3$; $\\mathrm{Ce^{4+}}$ (strong oxidant), $\\mathrm{Eu^{2+}}$ ($4f^7$, strong reductant); Basicity $\\mathrm{La(OH)_3 > Lu(OH)_3}$',
      },
    ],
    examTraps: [
      'In neutral/faintly alkaline medium, $\\mathrm{KMnO_4}$ oxidizes $\\mathrm{I^-}$ to $\\mathrm{IO_3^-}$ (iodate), whereas in ACIDIC medium it oxidizes $\\mathrm{I^-}$ to $\\mathrm{I_2}$!',
      '$\\mathrm{Zn, Cd, Hg}$ have completely filled $d^{10}$ ground and common oxidation states, so they are NOT considered transition metals.',
    ],
  },
  {
    id: 'fs-chem-coord',
    chapterId: 'jee-chem-coord',
    subject: 'Chemistry',
    classLevel: '12',
    chapterName: 'Coordination Compounds',
    tracks: ['JEE', 'NEET'],
    highYieldTag: 'Guaranteed 2-3 Qs',
    formulas: [
      {
        label: 'Crystal Field Splitting ($\\Delta_o$ vs $\\Delta_t$)',
        expr: '$\\Delta_t = \\frac{4}{9}\\Delta_o$; Octahedral CFSE $= (-0.4 n_{t_{2g}} + 0.6 n_{e_g})\\Delta_o + (\\text{pairing correction})$',
      },
      {
        label: 'Spectrochemical Series (Ligand Strength)',
        expr: '$\\mathrm{I^- < Br^- < SCN^- < Cl^- < F^- < OH^- < C_2O_4^{2-} < H_2O < NCS^- < edta^{4-} < NH_3 < en < CN^- < CO}$',
      },
      {
        label: 'Geometry by Coordination Number',
        expr: '$\\text{CN}=4$: $sp^3$ (tetrahedral, e.g. $[\\mathrm{NiCl_4}]^{2-}$) or $dsp^2$ (square planar, e.g. $[\\mathrm{Ni(CN)_4}]^{2-}$); $\\text{CN}=6$: $d^2sp^3$ (inner) / $sp^3d^2$ (outer)',
      },
      {
        label: 'Effective Atomic Number (EAN)',
        expr: '$\\text{EAN} = Z - \\text{O.S.} + 2\\times(\\text{CN})$ (Sidgwick rule: $36, 54, 86$)',
      },
      {
        label: 'Stereoisomer Count Benchmarks',
        expr: '$[Ma_2b_2]$ (sq. planar): 2 GI; $[Ma_4b_2]$: 2 GI; $[Ma_3b_3]$: 2 GI (fac/mer); $[M(AA)_3]$: 2 optical; $[M(AA)_2 a_2]$: 3 total (cis $d/l$ + trans)',
      },
    ],
    examTraps: [
      'Square planar $[Mabcd]$ shows THREE geometrical isomers, ZERO optical isomers (always has molecular plane of symmetry).',
      '$\\mathrm{C_2O_4^{2-}}$ and $\\mathrm{H_2O}$ act as strong-field ligands specifically with $\\mathrm{Co^{3+}}$ ($d^6$), making $[\\mathrm{Co(H_2O)_6}]^{3+}$ and $[\\mathrm{Co(C_2O_4)_3}]^{3-}$ diamagnetic!',
    ],
  },
  {
    id: 'fs-chem-haloalkanes',
    chapterId: 'jee-chem-haloalkanes',
    subject: 'Chemistry',
    classLevel: '12',
    chapterName: 'Haloalkanes & Haloarenes',
    tracks: ['JEE', 'NEET'],
    highYieldTag: 'High Yield · 2 Qs',
    formulas: [
      {
        label: '$\\mathrm{S_N1}$ vs $\\mathrm{S_N2}$ Kinetics & Substrate Order',
        expr: '$\\mathrm{S_N1}$: $\\text{Rate}=k[\\mathrm{RX}]$ ($3^\\circ > 2^\\circ > 1^\\circ$, racemization); $\\mathrm{S_N2}$: $\\text{Rate}=k[\\mathrm{RX}][\\mathrm{Nu^-}]$ ($1^\\circ > 2^\\circ > 3^\\circ$, Walden inversion)',
      },
      {
        label: 'Solvent & Leaving Group Order',
        expr: '$\\mathrm{S_N1}$ favoured by polar protic ($\\mathrm{H_2O, ROH}$); $\\mathrm{S_N2}$ by polar aprotic ($\\mathrm{DMSO, DMF, Acetone}$); $\\mathrm{RI > RBr > RCl \\gg RF}$',
      },
      {
        label: 'Finkelstein & Swarts Halogen Exchange',
        expr: 'Finkelstein: $\\mathrm{R{-}X} + \\mathrm{NaI} \\xrightarrow{\\text{acetone}} \\mathrm{R{-}I}$; Swarts: $\\mathrm{R{-}Br} + \\mathrm{AgF} \\to \\mathrm{R{-}F}$',
      },
      {
        label: 'Zaitsev vs Hofmann Elimination (E2)',
        expr: 'Small base ($\\mathrm{EtO^-}$) $\\to$ more substituted Zaitsev alkene; Bulky base ($\\text{t-BuO}^-$) $\\to$ less hindered Hofmann alkene',
      },
      {
        label: 'Sandmeyer & Wurtz-Fittig Reactions',
        expr: '$\\mathrm{ArN_2^+Cl^-} \\xrightarrow{\\mathrm{CuX/HX}} \\mathrm{ArX}$; $\\mathrm{ArX + RX + 2Na} \\xrightarrow{\\text{ether}} \\mathrm{Ar{-}R}$',
      },
    ],
    examTraps: [
      'Aryl and vinyl halides ($\\mathrm{C_{sp^2}-X}$) do NOT undergo $\\mathrm{S_N1}$ or $\\mathrm{S_N2}$ under ordinary conditions due to partial double-bond character ($\\mathrm{S_NAr}$ needs $\\mathrm{-NO_2}$ at $o/p$).',
      'Ambident nucleophiles: $\\mathrm{KCN}$ (ionic) gives alkyl cyanide ($\\mathrm{RCN}$), while $\\mathrm{AgCN}$ (covalent) gives isocyanide ($\\mathrm{RNC}$)!',
    ],
  },
  {
    id: 'fs-chem-alcohols',
    chapterId: 'jee-chem-oxygen1',
    neetChapterId: 'neet-chem-aldeh',
    subject: 'Chemistry',
    classLevel: '12',
    chapterName: 'Alcohols, Phenols & Ethers',
    tracks: ['JEE', 'NEET'],
    highYieldTag: 'High Yield · 2 Qs',
    formulas: [
      {
        label: 'Lucas Test ($\\mathrm{conc. HCl + anh. ZnCl_2}$)',
        expr: '$3^\\circ$ alcohol: immediate turbidity; $2^\\circ$: turbidity in $5\\text{ min}$; $1^\\circ$: no turbidity at room temp',
      },
      {
        label: 'Oxidation of Alcohols',
        expr: 'PCC / Cu at $573\\text{ K}$: $1^\\circ\\to\\text{RCHO}$, $2^\\circ\\to\\text{Ketone}$, $3^\\circ \\text{ (Cu)}$ $\\to$ alkene; $\\mathrm{KMnO_4}$ / Jones: $1^\\circ\\to\\mathrm{RCOOH}$',
      },
      {
        label: 'Kolbe’s & Reimer-Tiemann (Phenol)',
        expr: 'Kolbe ($\\mathrm{NaOH, CO_2, H^+}$) $\\to$ Salicylic acid; Reimer-Tiemann ($\\mathrm{CHCl_3, aq. NaOH}$) $\\to$ Salicylaldehyde',
      },
      {
        label: 'Williamson Ether Synthesis',
        expr: '$\\mathrm{R{-}O^-Na^+} + \\mathrm{R\'{-}X} \\to \\mathrm{R{-}O{-}R\'}$ ($\\mathrm{R\'{-}X}$ MUST be $1^\\circ$ to avoid E2 elimination!)',
      },
      {
        label: 'Cleavage of Ethers with $\\mathrm{HI}$',
        expr: 'Hot/conc. $\\mathrm{HI}$ follows $\\mathrm{S_N2}$ on smaller $1^\\circ/2^\\circ$ alkyl group, but $\\mathrm{S_N1}$ ($3^\\circ\\text{-I}$ forms) if any group is $3^\\circ$ or benzyl!',
      },
    ],
    examTraps: [
      'Phenol with $\\mathrm{Br_2/H_2O}$ gives white $2,4,6$-tribromophenol, whereas $\\mathrm{Br_2/CS_2}$ at $273\\text{ K}$ gives monobromophenol ($p$-major).',
      'To prepare tert-butyl methyl ether, react sodium tert-butoxide ($3^\\circ$) with methyl bromide ($1^\\circ$) — never the reverse!',
    ],
  },
  {
    id: 'fs-chem-aldehydes',
    chapterId: 'jee-chem-oxygen2',
    neetChapterId: 'neet-chem-aldeh',
    subject: 'Chemistry',
    classLevel: '12',
    chapterName: 'Aldehydes, Ketones & Carboxylic Acids',
    tracks: ['JEE', 'NEET'],
    highYieldTag: 'Top Weightage · 2-3 Qs',
    formulas: [
      {
        label: 'Nucleophilic Addition Reactivity Order',
        expr: '$\\mathrm{HCHO > CH_3CHO > RCHO > ArCHO > CH_3COCH_3}$ (less steric + higher $\\delta^+$)',
      },
      {
        label: 'Tollens’, Fehling’s & Iodoform Tests',
        expr: 'Tollens’ ($[\\mathrm{Ag(NH_3)_2}]^+$): all aldehydes + $\\mathrm{HCOOH}$; Fehling’s: aliphatic aldehydes only (NOT PhCHO); Iodoform ($\\mathrm{I_2/NaOH}$): $\\mathrm{CH_3CO-}$ or $\\mathrm{CH_3CH(OH)-}$',
      },
      {
        label: 'Clemmensen & Wolff-Kishner Reduction ($\\mathrm{C=O \\to CH_2}$)',
        expr: 'Clemmensen: $\\mathrm{Zn{-}Hg / conc. HCl}$ (acidic); Wolff-Kishner: $\\mathrm{NH_2NH_2 / KOH, ethylene\\,glycol}$ (basic)',
      },
      {
        label: 'Aldol vs Cannizzaro Reactions',
        expr: 'Aldol needs $\\alpha$-H (dil. $\\mathrm{NaOH}$) $\\to$ $\\beta$-hydroxy carbonyl; Cannizzaro needs NO $\\alpha$-H (conc. $\\mathrm{NaOH}$) $\\to$ alcohol + carboxylate',
      },
      {
        label: 'HVZ Reaction & Stephen Reduction',
        expr: 'HVZ ($\\mathrm{X_2 / red\\,P, H_2O}$): $\\alpha$-halogenation of $\\mathrm{RCH_2COOH}$; Stephen ($\\mathrm{SnCl_2/HCl, H_3O^+}$): $\\mathrm{RCN \\to RCHO}$',
      },
    ],
    examTraps: [
      'Benzaldehyde gives a POSITIVE Tollens’ test (silver mirror), a NEGATIVE Fehling’s test, and undergoes Cannizzaro instead of Aldol!',
      'Formic acid ($\\mathrm{HCOOH}$) reduces Tollens’ and Fehling’s reagents because it contains an aldehydic $\\text{-CHO}$ moiety.',
    ],
  },
  {
    id: 'fs-chem-amines-bio',
    chapterId: 'jee-chem-nitrogen-bio',
    neetChapterId: 'neet-chem-nitrogen-compounds',
    subject: 'Chemistry',
    classLevel: '12',
    chapterName: 'Amines & Biomolecules',
    tracks: ['JEE', 'NEET'],
    highYieldTag: 'High Scoring · 2-3 Qs',
    formulas: [
      {
        label: 'Aqueous Basicity Order of Aliphatic Amines',
        expr: 'Methyl: $2^\\circ > 1^\\circ > 3^\\circ > \\mathrm{NH_3}$; Ethyl: $2^\\circ > 3^\\circ > 1^\\circ > \\mathrm{NH_3}$; Gas phase: $3^\\circ > 2^\\circ > 1^\\circ > \\mathrm{NH_3}$',
      },
      {
        label: 'Hoffmann Bromamide & Gabriel Phthalimide',
        expr: 'Hoffmann ($\\mathrm{Br_2/KOH}$): $\\mathrm{RCONH_2 \\to RNH_2}$ (1 carbon less); Gabriel gives ONLY pure $1^\\circ$ aliphatic amines (NO aniline)',
      },
      {
        label: 'Carbylamine & Hinsberg ($\\mathrm{PhSO_2Cl}$) Tests',
        expr: 'Carbylamine ($\\mathrm{CHCl_3/KOH}$) $\\to$ foul $\\mathrm{RNC}$ (only $1^\\circ$); Hinsberg: $1^\\circ$ alkali-soluble, $2^\\circ$ alkali-insoluble, $3^\\circ$ no rxn',
      },
      {
        label: 'Carbohydrates & Reducing Sugars',
        expr: 'All monosaccharides + maltose + lactose are reducing; SUCROSE (Glu $\\alpha 1\\to 2\\beta$ Fru) is NON-reducing and does NOT show mutarotation',
      },
      {
        label: 'Amino Acids, Zwitterion & DNA/RNA Bases',
        expr: 'Isoelectric point (for neutral amino acids) $\\text{pI} = \\frac{\\text{p}K_{a1} + \\text{p}K_{a2}}{2}$; Nitrogenous bases: DNA = A, G, C, T; RNA = A, G, C, U',
      },
    ],
    examTraps: [
      'Aniline does NOT undergo Friedel-Crafts alkylation/acylation because Lewis acid $\\mathrm{AlCl_3}$ forms a salt with $\\mathrm{-NH_2}$ ($+ve$ charge on N).',
      'Direct nitration of aniline gives $47\\%$ meta-nitroaniline via anilinium ion ($\\mathrm{-NH_3^+}$); protect $\\mathrm{-NH_2}$ by acetylation first for para-major.',
    ],
  },
  {
    id: 'fs-chem-p-block',
    chapterId: 'jee-chem-p-block',
    neetChapterId: 'neet-chem-d-f-block',
    subject: 'Chemistry',
    classLevel: '12',
    chapterName: 'p-Block Elements (Groups 13–18)',
    tracks: ['JEE', 'NEET'],
    highYieldTag: 'NCERT Trends · 1-2 Qs',
    formulas: [
      {
        label: 'General Valence Configuration & Group Span',
        expr: 'Valence shell: $ns^2 np^{1\\text{–}6}$ (Group 13 $np^1$ to Group 18 $np^6$, except $\\mathrm{He}$: $1s^2$); Covers metals, metalloids ($\\mathrm{B, Si, Ge, As, Sb, Te}$) & non-metals',
      },
      {
        label: 'Inert Pair Effect & Oxidation State Stability',
        expr: 'Reluctance of $ns^2$ electrons to bond down the group: $\\mathrm{Tl^+ > Tl^{3+}}$, $\\mathrm{Pb^{2+} > Pb^{4+}}$, $\\mathrm{Bi^{3+} > Bi^{5+}}$ ($\\mathrm{Tl^{3+}, Pb^{4+}, Bi^{5+}}$ act as strong oxidants)',
      },
      {
        label: 'Atomic Radii, Ionization Enthalpy & EN Anomalies',
        expr: 'Group 13 radius: $\\mathrm{B < Ga < Al < In < Tl}$ ($3d$ poor shielding); $\\mathrm{IE_1}$: $\\mathrm{B > Tl > Ga > Al > In}$; Group 17 $\\Delta_{eg}H$: $\\mathrm{Cl > F > Br > I}$',
      },
      {
        label: 'Anomalous First-Element Behaviour',
        expr: '$\\mathrm{B, C, N, O, F}$ differ due to small size, high $\\chi$, high $\\mathrm{IE}$, and absence of vacant $d$-orbitals (max covalency $= 4$; form strong $p\\pi$-$p\\pi$ multiple bonds)',
      },
      {
        label: 'Periodic Trends in Hydrides, Oxides & Halides',
        expr: 'Thermal stability of hydrides $\\downarrow$ down group; Acidic strength of hydrides $\\uparrow$ down group ($\\mathrm{HF < HCl < HBr < HI}$, $\\mathrm{H_2O < H_2S < H_2Se < H_2Te}$); Oxide acidity $\\uparrow$ across period',
      },
    ],
    examTraps: [
      'Latest NTA/NMC Unit 10 covers ONLY general electronic configuration, periodic/group trends, and anomalous first-element behaviour — specific compounds ($\\mathrm{B_2H_6}$, oxoacids, $\\mathrm{XeF}_n$) are removed.',
      'Higher oxidation state halides (like $\\mathrm{PbCl_4}$, $\\mathrm{SnCl_4}$) are more COVALENT than lower oxidation state halides ($\\mathrm{PbCl_2}$, $\\mathrm{SnCl_2}$) by Fajan’s rules.',
    ],
  },
  {
    id: 'fs-chem-organic-analysis',
    chapterId: 'jee-chem-goc',
    neetChapterId: 'neet-chem-goc',
    subject: 'Chemistry',
    classLevel: '11',
    chapterName: 'Purification, Qualitative & Quantitative Analysis',
    tracks: ['JEE', 'NEET'],
    highYieldTag: 'Practical Organic · 1-2 Qs',
    formulas: [
      {
        label: 'Lassaigne’s Test (N, S, Halogens)',
        expr: '$\\mathrm{N}$: Prussian blue $\\mathrm{Fe_4[Fe(CN)_6]_3}$; $\\mathrm{S}$: violet $[\\mathrm{Fe(CN)_5NOS}]^{4-}$ / black $\\mathrm{PbS}$; $\\mathrm{N+S}$: blood-red $[\\mathrm{Fe(SCN)}]^{2+}$; $\\mathrm{X}$: boil with $\\mathrm{HNO_3} + \\mathrm{AgNO_3}$',
      },
      {
        label: 'Kjeldahl’s Method ($\\mathrm{\\%N}$)',
        expr: '$\\mathrm{\\%N} = \\frac{1.4 \\times N_{\\text{acid}} \\times V_{\\text{acid used (mL)}}}{w(\\text{g})}$; Fails for $-\\mathrm{NO_2}$, azo ($-\\mathrm{N=N}-$), and ring-N (pyridine)',
      },
      {
        label: 'Dumas Method ($\\mathrm{\\%N}$)',
        expr: '$\\mathrm{\\%N} = \\frac{28}{22400} \\times \\frac{V_{\\mathrm{N_2, STP}}\\text{ (mL)}}{w(\\text{g})} \\times 100$ (universal — works for ALL nitrogenous organics)',
      },
      {
        label: 'Carius Method ($\\mathrm{\\%X}$ & $\\mathrm{\\%S}$)',
        expr: '$\\mathrm{\\%X} = \\frac{M_X}{108 + M_X}\\times \\frac{m_{\\mathrm{AgX}}}{w}\\times 100$; $\\mathrm{\\%S} = \\frac{32}{233}\\times \\frac{m_{\\mathrm{BaSO_4}}}{w}\\times 100$',
      },
      {
        label: 'Liebig’s ($\\mathrm{\\%C, \\%H}$) & Chromatography ($R_f$)',
        expr: '$\\mathrm{\\%C} = \\frac{12}{44}\\frac{m_{\\mathrm{CO_2}}}{w}\\times 100$, $\\mathrm{\\%H} = \\frac{2}{18}\\frac{m_{\\mathrm{H_2O}}}{w}\\times 100$; $R_f = \\frac{\\text{Distance moved by solute}}{\\text{Distance moved by solvent front}}$',
      },
    ],
    examTraps: [
      'Always boil Lassaigne’s extract with conc. $\\mathrm{HNO_3}$ before adding $\\mathrm{AgNO_3}$ to expel $\\mathrm{HCN}$ and $\\mathrm{H_2S}$, otherwise $\\mathrm{AgCN}$ (white) or $\\mathrm{Ag_2S}$ (black) precipitates!',
      'Using excess $\\mathrm{Na}$ in Lassaigne’s fusion converts $\\mathrm{NaSCN}$ into $\\mathrm{NaCN + Na_2S}$ so individual $\\mathrm{N}$ and $\\mathrm{S}$ tests succeed.',
    ],
  },
];
