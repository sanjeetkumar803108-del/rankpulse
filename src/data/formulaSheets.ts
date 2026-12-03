import { ExamTrack, Subject } from '../types';

export interface FormulaItem {
  label: string;
  expr: string;
}

export interface FormulaSheet {
  id: string;
  chapterId: string;
  subject: Subject;
  classLevel: '11' | '12';
  chapterName: string;
  tracks: ExamTrack[];
  highYieldTag: string;
  formulas: FormulaItem[];
  examTraps: string[];
}

export const FORMULA_SHEETS: FormulaSheet[] = [
  // ================= PHYSICS =================
  {
    id: 'fs-phy-kinematics',
    chapterId: 'jee-phy-kinematics',
    subject: 'Physics',
    classLevel: '11',
    chapterName: 'Kinematics (1D & 2D Projectile)',
    tracks: ['JEE', 'NEET'],
    highYieldTag: 'High Yield · 2-3 Qs',
    formulas: [
      { label: 'Equations of Motion (Constant a)', expr: '$v = u + at$, $s = ut + \\frac{1}{2}at^2$, $v^2 - u^2 = 2as$' },
      { label: 'Distance in nth second', expr: '$s_n = u + \\frac{a}{2}(2n - 1)$' },
      { label: 'Projectile Time of Flight & Max Height', expr: '$T = \\frac{2u\\sin\\theta}{g}$, $H = \\frac{u^2\\sin^2\\theta}{2g}$' },
      { label: 'Horizontal Range & Trajectory', expr: '$R = \\frac{u^2\\sin 2\\theta}{g}$, $y = x\\tan\\theta - \\frac{gx^2}{2u^2\\cos^2\\theta}$' },
      { label: 'Relative Velocity', expr: '$\\vec{v}_{AB} = \\vec{v}_A - \\vec{v}_B$' },
    ],
    examTraps: [
      'Range is equal for complementary angles $\\theta$ and $(90^\\circ - \\theta)$; max range at $45^\\circ$ is $R_{\\max} = u^2/g$.',
      'At highest point of projectile, velocity is $u\\cos\\theta$ (horizontal), NOT zero; acceleration is still $g$ downwards.',
    ],
  },
  {
    id: 'fs-phy-laws-motion',
    chapterId: 'jee-phy-laws',
    subject: 'Physics',
    classLevel: '11',
    chapterName: 'Laws of Motion & Friction',
    tracks: ['JEE', 'NEET'],
    highYieldTag: 'Core Mechanics',
    formulas: [
      { label: 'Newton’s 2nd Law & Impulse', expr: '$\\vec{F}_{\\text{net}} = \\frac{d\\vec{p}}{dt}$, $\\vec{J} = \\Delta\\vec{p} = \\int \\vec{F}\\,dt$' },
      { label: 'Limiting & Kinetic Friction', expr: '$f_{s,\\max} = \\mu_s N$, $f_k = \\mu_k N$ ($\\mu_s > \\mu_k$)' },
      { label: 'Banking of Road (with friction)', expr: '$v_{\\max} = \\sqrt{Rg\\frac{\\mu + \\tan\\theta}{1 - \\mu\\tan\\theta}}$' },
      { label: 'Pseudo Force in Non-Inertial Frame', expr: '$\\vec{F}_{\\text{pseudo}} = -m\\vec{a}_{\\text{frame}}$' },
    ],
    examTraps: [
      'Static friction is self-adjusting: $f_s = F_{\\text{applied}}$ until $F_{\\text{applied}} \\le \\mu_s N$, NOT always $\\mu_s N$.',
      'Apparent weight in lift accelerating down with $a$: $N = m(g - a)$; free fall ($a = g$) gives $N = 0$.',
    ],
  },
  {
    id: 'fs-phy-rotational',
    chapterId: 'jee-phy-rot',
    subject: 'Physics',
    classLevel: '11',
    chapterName: 'Rotational Motion',
    tracks: ['JEE', 'NEET'],
    highYieldTag: 'Top Ranker · 2-3 Qs',
    formulas: [
      { label: 'Parallel & Perpendicular Axis Theorems', expr: '$I = I_{\\text{cm}} + Md^2$, $I_z = I_x + I_y$ (planar lamina only)' },
      { label: 'Torque & Angular Momentum', expr: '$\\vec{\\tau} = \\vec{r}\\times\\vec{F} = I\\vec{\\alpha}$, $\\vec{L} = \\vec{r}\\times\\vec{p} = I\\vec{\\omega}$' },
      { label: 'Rolling Kinetic Energy', expr: '$K_{\\text{total}} = \\frac{1}{2}mv_{\\text{cm}}^2\\left(1 + \\frac{k^2}{R^2}\\right)$' },
      { label: 'Acceleration on Incline (Pure Rolling)', expr: '$a = \\frac{g\\sin\\theta}{1 + k^2/R^2}$' },
    ],
    examTraps: [
      'Sphere ($k^2/R^2 = 2/5$) reaches bottom fastest, followed by disc/solid cylinder ($1/2$), then hollow cylinder/ring ($1$).',
      'Perpendicular axis theorem applies ONLY to flat 2D planar bodies, never 3D spheres/cylinders.',
    ],
  },
  {
    id: 'fs-phy-electrostatics',
    chapterId: 'jee-phy-electro',
    subject: 'Physics',
    classLevel: '12',
    chapterName: 'Electrostatics & Capacitance',
    tracks: ['JEE', 'NEET'],
    highYieldTag: 'High Yield · 3 Qs',
    formulas: [
      { label: 'Coulomb Force & Electric Field', expr: '$F = \\frac{1}{4\\pi\\varepsilon_0}\\frac{q_1 q_2}{r^2}$, $\\vec{E} = -\\nabla V$' },
      { label: 'Gauss’s Law', expr: '$\\Phi_E = \\oint \\vec{E}\\cdot d\\vec{A} = \\frac{q_{\\text{enc}}}{\\varepsilon_0}$' },
      { label: 'Electric Dipole (Axial & Equatorial)', expr: '$E_{\\text{axial}} = \\frac{2kp}{r^3}$, $E_{\\text{eq}} = \\frac{kp}{r^3}$, $\\vec{\\tau} = \\vec{p}\\times\\vec{E}$' },
      { label: 'Parallel Plate Capacitor & Energy', expr: '$C = \\frac{\\kappa\\varepsilon_0 A}{d}$, $U = \\frac{1}{2}CV^2 = \\frac{Q^2}{2C}$' },
    ],
    examTraps: [
      'If battery stays connected, $V$ is constant ($C \\to \\kappa C$, $Q \\to \\kappa Q$, $U \\to \\kappa U$); if disconnected, $Q$ is constant ($U \\to U/\\kappa$).',
      'Zero net flux $\\Phi_E = 0$ does NOT mean $\\vec{E} = 0$ everywhere on the Gaussian surface — only net enclosed charge is zero.',
    ],
  },
  {
    id: 'fs-phy-current',
    chapterId: 'jee-phy-curr',
    subject: 'Physics',
    classLevel: '12',
    chapterName: 'Current Electricity',
    tracks: ['JEE', 'NEET'],
    highYieldTag: 'Must Revise · 2-3 Qs',
    formulas: [
      { label: 'Drift Velocity & Current', expr: '$I = n e A v_d$, $v_d = \\frac{eE\\tau}{m}$, $J = \\sigma E$' },
      { label: 'Resistance & Temperature', expr: '$R = \\rho\\frac{L}{A}$, $R_T = R_0(1 + \\alpha\\Delta T)$' },
      { label: 'Cells in Series & Parallel', expr: '$\\varepsilon_{\\text{eq}} = \\frac{\\varepsilon_1/r_1 + \\varepsilon_2/r_2}{1/r_1 + 1/r_2}$, $\\frac{1}{r_{\\text{eq}}} = \\frac{1}{r_1} + \\frac{1}{r_2}$' },
      { label: 'Wheatstone Bridge Balance', expr: '$\\frac{P}{Q} = \\frac{R}{S}$ (zero current in galvanometer)' },
    ],
    examTraps: [
      'When a wire is stretched to $n$ times its length, volume is constant so $R_{\\text{new}} = n^2 R$.',
      'Note: Potentiometer & Resistor Colour Code are removed from the latest rationalized NTA syllabus.',
    ],
  },
  {
    id: 'fs-phy-optics',
    chapterId: 'jee-phy-optics',
    subject: 'Physics',
    classLevel: '12',
    chapterName: 'Ray & Wave Optics',
    tracks: ['JEE', 'NEET'],
    highYieldTag: 'High Yield · 3-4 Qs',
    formulas: [
      { label: 'Mirror & Lens Maker Formula', expr: '$\\frac{1}{f} = \\frac{1}{v} + \\frac{1}{u}$ (mirror), $\\frac{1}{f} = (\\mu - 1)\\left(\\frac{1}{R_1} - \\frac{1}{R_2}\\right)$' },
      { label: 'Prism Minimum Deviation', expr: '$\\mu = \\frac{\\sin\\left(\\frac{A + \\delta_m}{2}\\right)}{\\sin(A/2)}$, $\\delta = (\\mu - 1)A$ (thin prism)' },
      { label: 'YDSE Fringe Width', expr: '$\\beta = \\frac{\\lambda D}{d}$, $I = I_1 + I_2 + 2\\sqrt{I_1 I_2}\\cos\\phi$' },
      { label: 'Malus’s Law', expr: '$I = I_0 \\cos^2\\theta$' },
    ],
    examTraps: [
      'Always use Cartesian sign convention: distances measured opposite to incident light are negative.',
      'In YDSE immersed in liquid of refractive index $\\mu$, $\\lambda\' = \\lambda/\\mu$ so fringe width shrinks to $\\beta/\\mu$.',
    ],
  },
  {
    id: 'fs-phy-modern',
    chapterId: 'jee-phy-modern',
    subject: 'Physics',
    classLevel: '12',
    chapterName: 'Modern Physics (Dual Nature, Atoms & Nuclei)',
    tracks: ['JEE', 'NEET'],
    highYieldTag: 'Guaranteed 3-4 Qs',
    formulas: [
      { label: 'Einstein’s Photoelectric Equation', expr: '$K_{\\max} = eV_0 = h\\nu - \\phi_0 = \\frac{hc}{\\lambda} - \\phi_0$' },
      { label: 'de Broglie Wavelength', expr: '$\\lambda = \\frac{h}{p} = \\frac{h}{\\sqrt{2mK}}$, $\\lambda_e \\approx \\frac{12.27}{\\sqrt{V}}\\text{ \\AA}$' },
      { label: 'Bohr Radius & Energy', expr: '$r_n = 0.529\\frac{n^2}{Z}\\text{ \\AA}$, $E_n = -13.6\\frac{Z^2}{n^2}\\text{ eV}$' },
      { label: 'Mass Defect & Binding Energy', expr: '$\\Delta E = \\Delta m c^2 = [Zm_p + (A-Z)m_n - M]\\cdot 931.5\\text{ MeV}$' },
    ],
    examTraps: [
      'Stopping potential $V_0$ depends ONLY on frequency $\\nu$ (and work function), NEVER on intensity!',
      'Number of spectral lines from level $n$ to ground state: $\\frac{n(n-1)}{2}$.',
    ],
  },

  // ================= CHEMISTRY =================
  {
    id: 'fs-chem-mole',
    chapterId: 'jee-chem-mole',
    subject: 'Chemistry',
    classLevel: '11',
    chapterName: 'Mole Concept & Solutions',
    tracks: ['JEE', 'NEET'],
    highYieldTag: 'Foundation · 2 Qs',
    formulas: [
      { label: 'Molarity & Molality', expr: '$M = \\frac{n_{\\text{solute}}}{V_{\\text{sol (L)}}}$, $m = \\frac{n_{\\text{solute}}}{W_{\\text{solvent (kg)}}}$' },
      { label: 'Raoult’s Law & Relative Lowering', expr: '$\\frac{p^\\circ - p}{p^\\circ} = i \\cdot \\chi_{\\text{solute}}$' },
      { label: 'Colligative Properties (with van’t Hoff i)', expr: '$\\Delta T_b = i K_b m$, $\\Delta T_f = i K_f m$, $\\Pi = iCRT$' },
    ],
    examTraps: [
      'Molality ($m$) and mole fraction ($\\chi$) are temperature-independent; Molarity ($M$) decreases as temperature rises.',
      'Always include van’t Hoff factor $i$ for electrolytes (e.g., $\\mathrm{CaCl_2} \\implies i \\approx 3$).',
    ],
  },
  {
    id: 'fs-chem-thermo',
    chapterId: 'jee-chem-thermo',
    subject: 'Chemistry',
    classLevel: '11',
    chapterName: 'Chemical Thermodynamics & Equilibrium',
    tracks: ['JEE', 'NEET'],
    highYieldTag: 'High Yield · 3 Qs',
    formulas: [
      { label: 'First Law & Enthalpy', expr: '$\\Delta U = q + w$ (IUPAC), $\\Delta H = \\Delta U + \\Delta n_g RT$' },
      { label: 'Gibbs Free Energy & Spontaneity', expr: '$\\Delta G = \\Delta H - T\\Delta S$, $\\Delta G^\\circ = -RT\\ln K = -2.303 RT\\log_{10} K$' },
      { label: 'Kp and Kc Relation', expr: '$K_p = K_c (RT)^{\\Delta n_g}$' },
      { label: 'Henderson-Hasselbalch (Buffer)', expr: '$\\text{pH} = \\text{p}K_a + \\log_{10}\\frac{[\\text{Salt}]}{[\\text{Acid}]}$' },
    ],
    examTraps: [
      'IUPAC sign convention: work done ON system is positive ($w = -P_{\\text{ext}}\\Delta V$).',
      'For $\\mathrm{pH}$ of $10^{-8}\\text{ M HCl}$, always include water auto-ionization ($10^{-7}\\text{ M}$), giving $\\text{pH} \\approx 6.98$, NOT $8$!',
    ],
  },
  {
    id: 'fs-chem-electro',
    chapterId: 'jee-chem-electro',
    subject: 'Chemistry',
    classLevel: '12',
    chapterName: 'Electrochemistry & Kinetics',
    tracks: ['JEE', 'NEET'],
    highYieldTag: 'Guaranteed 3 Qs',
    formulas: [
      { label: 'Nernst Equation (at 298 K)', expr: '$E_{\\text{cell}} = E^\\circ_{\\text{cell}} - \\frac{0.0591}{n}\\log_{10} Q$' },
      { label: 'Gibbs Energy & Faraday’s Law', expr: '$\\Delta G^\\circ = -nFE^\\circ_{\\text{cell}}$, $w = ZIt = \\frac{E\\cdot I\\cdot t}{96500}$' },
      { label: 'First-Order Kinetics', expr: '$k = \\frac{2.303}{t}\\log_{10}\\frac{[R]_0}{[R]}$, $t_{1/2} = \\frac{0.693}{k}$' },
      { label: 'Arrhenius Equation', expr: '$k = A e^{-E_a / RT}$, $\\log_{10}\\frac{k_2}{k_1} = \\frac{E_a}{2.303 R}\\left(\\frac{1}{T_1} - \\frac{1}{T_2}\\right)$' },
    ],
    examTraps: [
      '$E^\\circ$ is an intensive property — NEVER multiply $E^\\circ$ when multiplying a half-reaction; always add $\\Delta G^\\circ$ instead!',
      'First-order $t_{1/2}$ is independent of initial concentration $[R]_0$, while zero-order $t_{1/2} = [R]_0 / 2k$.',
    ],
  },
  {
    id: 'fs-chem-goc',
    chapterId: 'jee-chem-goc',
    subject: 'Chemistry',
    classLevel: '11',
    chapterName: 'GOC & Organic Named Reactions',
    tracks: ['JEE', 'NEET'],
    highYieldTag: 'Organic Backbone',
    formulas: [
      { label: 'Hückel Aromaticity Rule', expr: 'Planar, cyclic, conjugated with $(4n + 2)\\pi$ electrons ($2, 6, 10, 14\\dots$)' },
      { label: 'Aldol & Cannizzaro Reactions', expr: 'Aldol needs $\\alpha$-H (dil. $\\mathrm{NaOH}$); Cannizzaro needs NO $\\alpha$-H (conc. $\\mathrm{NaOH}$)' },
      { label: 'Carbylamine & Hoffmann Bromamide', expr: '$\\mathrm{RNH_2} + \\mathrm{CHCl_3} + \\mathrm{KOH} \\to \\mathrm{RNC}$ (only $1^\\circ$ amines); $\\mathrm{RCONH_2} + \\mathrm{Br_2/KOH} \\to \\mathrm{RNH_2}$' },
      { label: 'Basicity of Amines in Aqueous Medium', expr: 'Methyl: $2^\\circ > 1^\\circ > 3^\\circ > \\mathrm{NH_3}$; Ethyl: $2^\\circ > 3^\\circ > 1^\\circ > \\mathrm{NH_3}$' },
    ],
    examTraps: [
      'Aniline does NOT undergo Friedel-Crafts reaction because $\\mathrm{AlCl_3}$ forms a salt with $\\mathrm{-NH_2}$ making it strongly deactivating.',
      'Reimer-Tiemann ($\mathrm{CHCl_3/NaOH}$) gives salicylaldehyde; Kolbe’s reaction ($\mathrm{CO_2/NaOH}$) gives salicylic acid.',
    ],
  },

  // ================= MATHEMATICS =================
  {
    id: 'fs-math-calculus',
    chapterId: 'jee-math-integrals',
    subject: 'Mathematics',
    classLevel: '12',
    chapterName: 'Limits, Derivatives & Integrals',
    tracks: ['JEE'],
    highYieldTag: 'Highest Weightage · 5-6 Qs',
    formulas: [
      { label: 'Standard $1^\\infty$ Limit', expr: '$\\lim_{x\\to a}[f(x)]^{g(x)} = e^{\\lim_{x\\to a} g(x)(f(x)-1)}$' },
      { label: 'King’s Property (Definite Integral)', expr: '$\\int_a^b f(x)\\,dx = \\int_a^b f(a+b-x)\\,dx$' },
      { label: 'Leibniz Rule (Differentiation under Integral)', expr: '$\\frac{d}{dx}\\int_{g(x)}^{h(x)} f(t)\\,dt = f(h(x))h\'(x) - f(g(x))g\'(x)$' },
      { label: 'Linear Differential Equation', expr: '$\\frac{dy}{dx} + Py = Q \\implies y\\cdot(\\text{IF}) = \\int Q\\cdot(\\text{IF})\\,dx$, $\\text{IF} = e^{\\int P\\,dx}$' },
    ],
    examTraps: [
      'Always check continuity & differentiability at piecewise boundaries and modulus points ($|x - a|$) before applying L’Hôpital’s rule.',
      'Remember $\\int_{-a}^a f(x)\\,dx = 0$ if $f(-x) = -f(x)$ (odd function) — saves huge calculation time!',
    ],
  },
  {
    id: 'fs-math-vectors-3d',
    chapterId: 'jee-math-vectors-3d',
    subject: 'Mathematics',
    classLevel: '12',
    chapterName: 'Vectors & 3D Geometry (Lines)',
    tracks: ['JEE'],
    highYieldTag: 'Guaranteed 3-4 Qs',
    formulas: [
      { label: 'Angle & Projection', expr: '$\\cos\\theta = \\frac{\\vec{a}\\cdot\\vec{b}}{|\\vec{a}||\\vec{b}|}$, Projection of $\\vec{a}$ on $\\vec{b} = \\frac{\\vec{a}\\cdot\\vec{b}}{|\\vec{b}|}$' },
      { label: 'Shortest Distance (Skew Lines)', expr: '$d = \\left|\\frac{(\\vec{a}_2 - \\vec{a}_1)\\cdot(\\vec{b}_1 \\times \\vec{b}_2)}{|\\vec{b}_1 \\times \\vec{b}_2|}\\right|$' },
      { label: 'Distance (Parallel Lines)', expr: '$d = \\frac{|(\\vec{a}_2 - \\vec{a}_1)\\times \\vec{b}|}{|\\vec{b}|}$' },
    ],
    examTraps: [
      'Planes in 3D and Scalar/Vector Triple Products are removed from the latest JEE Main syllabus — focus deeply on Skew Lines & Foot of Perpendicular.',
    ],
  },
  {
    id: 'fs-math-algebra',
    chapterId: 'jee-math-matrices-det',
    subject: 'Mathematics',
    classLevel: '12',
    chapterName: 'Matrices, Determinants & Quadratics',
    tracks: ['JEE'],
    highYieldTag: 'High Scoring · 3-4 Qs',
    formulas: [
      { label: 'Adjoint & Inverse Properties', expr: '$|\\text{adj}(A)| = |A|^{n-1}$, $\\text{adj}(\\text{adj}(A)) = |A|^{n-2}A$, $|kA| = k^n|A|$' },
      { label: 'Cramer’s Rule (System $AX=B$)', expr: 'Unique if $\\Delta \\neq 0$; No solution if $\\Delta = 0$ and any $\\Delta_i \\neq 0$' },
      { label: 'Quadratic Roots & Location', expr: '$\\alpha + \\beta = -\\frac{b}{a}$, $\\alpha\\beta = \\frac{c}{a}$, $D = b^2 - 4ac$' },
    ],
    examTraps: [
      'For $n\\times n$ matrix, $|\\text{adj}(A)| = |A|^{n-1}$ (for $3\\times 3$, it is $|A|^2$, NOT $|A|^3$!).',
      'Always verify $|A| \\neq 0$ before writing $A^{-1} = \\frac{\\text{adj}(A)}{|A|}$.',
    ],
  },

  // ================= BIOLOGY (NEET) =================
  {
    id: 'fs-bio-genetics',
    chapterId: 'neet-bio-inheritance',
    subject: 'Biology',
    classLevel: '12',
    chapterName: 'Genetics & Molecular Basis of Inheritance',
    tracks: ['NEET'],
    highYieldTag: 'Top Weightage · 8-10 Qs',
    formulas: [
      { label: 'Mendelian Ratios', expr: 'Monohybrid $F_2$: $3:1$ (phenotype), $1:2:1$ (genotype); Dihybrid: $9:3:3:1$' },
      { label: 'Chargaff’s Rule (dsDNA)', expr: '$A = T$, $G = C$, $\\frac{A + G}{T + C} = 1$' },
      { label: 'Lac Operon Regulation', expr: 'Inducer = Lactose/Allolactose (binds repressor to switch ON transcription)' },
      { label: 'Hardy-Weinberg Equilibrium', expr: '$p + q = 1$, $p^2 + 2pq + q^2 = 1$' },
    ],
    examTraps: [
      'In prokaryotes, transcription and translation are coupled (no splicing); in eukaryotes, hnRNA undergoes capping ($5\'$), tailing ($3\'$), and splicing.',
      'AUG is dual-purpose: start codon AND codes for Methionine; UAA, UAG, UGA are stop codons.',
    ],
  },
  {
    id: 'fs-bio-physiology',
    chapterId: 'neet-bio-breathing',
    subject: 'Biology',
    classLevel: '11',
    chapterName: 'Human Physiology (Respiration & Circulation)',
    tracks: ['NEET'],
    highYieldTag: 'High Yield · 6-8 Qs',
    formulas: [
      { label: 'Lung Capacities', expr: '$\\text{VC} = \\text{TV} + \\text{IRV} + \\text{ERV}$, $\\text{TLC} = \\text{VC} + \\text{RV}$' },
      { label: 'Cardiac Output', expr: '$\\text{CO} = \\text{Stroke Volume } (70\\text{ mL}) \\times \\text{Heart Rate } (72/\\text{min}) \\approx 5\\text{ L/min}$' },
      { label: 'Oxygen Dissociation Curve', expr: 'Right shift (dissociation): High $p\\mathrm{CO_2}$, High $\\mathrm{H^+}$ (low pH), High Temp' },
    ],
    examTraps: [
      'Right shift = Bohr effect (favours $\\mathrm{O_2}$ unloading in tissues); Left shift = high $p\\mathrm{O_2}$, low $p\\mathrm{CO_2}$, fetal Hb.',
      'Note: Digestion & Absorption, Reflex Action, and Eye/Ear are removed from the latest NMC NEET syllabus.',
    ],
  },
  {
    id: 'fs-bio-biotech',
    chapterId: 'neet-bio-biotech-principles',
    subject: 'Biology',
    classLevel: '12',
    chapterName: 'Biotechnology & Ecology',
    tracks: ['NEET'],
    highYieldTag: 'NCERT Line-by-Line · 6-7 Qs',
    formulas: [
      { label: 'PCR 3 Steps', expr: 'Denaturation ($94^\\circ\\text{C}$) $\\to$ Annealing ($50$–$60^\\circ\\text{C}$) $\\to$ Extension (Taq polymerase, $72^\\circ\\text{C}$)' },
      { label: 'pBR322 Antibiotic Markers', expr: '$\\text{amp}^R$ (PstI, PvuI) & $\\text{tet}^R$ (BamHI, SalI); Ori controls copy number' },
      { label: 'Logistic Growth (Verhulst-Pearl)', expr: '$\\frac{dN}{dt} = rN\\left(\\frac{K - N}{K}\\right)$ (S-shaped sigmoid curve)' },
    ],
    examTraps: [
      'DNA moves toward ANODE ($+$) in gel electrophoresis because phosphate backbone is negatively charged.',
      '10% Energy Law (Lindeman): only $10\\%$ energy transfers to next trophic level; Pyramid of Energy is ALWAYS upright.',
    ],
  },
];
