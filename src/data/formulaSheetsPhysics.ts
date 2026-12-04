import type { FormulaSheet } from './formulaSheets';

export const PHYSICS_FORMULA_SHEETS: FormulaSheet[] = [
  // ================= CLASS 11 PHYSICS =================
  {
    id: 'fs-phy-units',
    chapterId: 'jee-phy-units',
    neetChapterId: 'neet-phy-kinematics',
    subject: 'Physics',
    classLevel: '11',
    chapterName: 'Units, Dimensions & Errors',
    tracks: ['JEE', 'NEET'],
    highYieldTag: 'Sure Shot · 1-2 Qs',
    formulas: [
      {
        label: 'Propagation of Errors (Power Rule)',
        expr: 'If $Z = \\frac{A^p B^q}{C^r}$, max fractional error $\\frac{\\Delta Z}{Z} = p\\frac{\\Delta A}{A} + q\\frac{\\Delta B}{B} + r\\frac{\\Delta C}{C}$',
      },
      {
        label: 'Mean & Percentage Error',
        expr: '$\\Delta a_{\\text{mean}} = \\frac{\\sum |a_i - \\bar{a}|}{n}$, Percentage error $= \\frac{\\Delta a_{\\text{mean}}}{\\bar{a}} \\times 100\\%$',
      },
      {
        label: 'Vernier Calipers Least Count & Reading',
        expr: '$\\text{LC} = 1\\text{ MSD} - 1\\text{ VSD}$, Reading $= \\text{MSR} + (\\text{VSR} \\times \\text{LC}) - \\text{Zero Error}$',
      },
      {
        label: 'Screw Gauge Least Count & Reading',
        expr: '$\\text{LC} = \\frac{\\text{Pitch}}{\\text{Total CSD}}$, Reading $= \\text{PSR} + (\\text{CSR} \\times \\text{LC}) - \\text{Zero Error}$',
      },
      {
        label: 'Key Dimensionless Constants & Pairs',
        expr: 'Angle, strain, $\\mu$ (refractive index, coeff. of friction), $\\varepsilon_r$, $e$ (coeff. of restitution, Euler’s number) are dimensionless; $[\\text{Torque}] = [\\text{Work}] = [ML^2T^{-2}]$; $[\\text{Planck } h] = [\\text{Angular Mom. } L] = [ML^2T^{-1}]$',
      },
      {
        label: 'High-Frequency Dimensions',
        expr: '$[G] = [M^{-1}L^3T^{-2}]$, $[\\varepsilon_0] = [M^{-1}L^{-3}T^4A^2]$, $[\\mu_0] = [MLT^{-2}A^{-2}]$, $[R] = [ML^2T^{-2}K^{-1}\\text{mol}^{-1}]$',
      },
    ],
    examTraps: [
      'Even in division or subtraction, absolute and fractional errors ALWAYS ADD — never subtract errors!',
      'Positive zero error is SUBTRACTED from observed reading; negative zero error becomes additive (subtracting a negative).',
    ],
  },
  {
    id: 'fs-phy-kinematics',
    chapterId: 'jee-phy-kinematics',
    subject: 'Physics',
    classLevel: '11',
    chapterName: 'Kinematics (1D & 2D Projectile)',
    tracks: ['JEE', 'NEET'],
    highYieldTag: 'High Yield · 2-3 Qs',
    formulas: [
      {
        label: 'Equations of Motion (Constant $a$)',
        expr: '$v = u + at$, $s = ut + \\frac{1}{2}at^2$, $v^2 - u^2 = 2as$',
      },
      {
        label: 'Displacement in $n$-th Second',
        expr: '$s_n = u + \\frac{a}{2}(2n - 1)$',
      },
      {
        label: 'Calculus Kinematics',
        expr: '$v = \\frac{dx}{dt}$, $a = \\frac{dv}{dt} = v\\frac{dv}{dx}$, $\\Delta x = \\int v\\,dt$, $\\Delta v = \\int a\\,dt$',
      },
      {
        label: 'Projectile Time of Flight & Max Height',
        expr: '$T = \\frac{2u\\sin\\theta}{g}$, $H = \\frac{u^2\\sin^2\\theta}{2g}$',
      },
      {
        label: 'Horizontal Range & Equation of Trajectory',
        expr: '$R = \\frac{u^2\\sin 2\\theta}{g}$, $y = x\\tan\\theta - \\frac{gx^2}{2u^2\\cos^2\\theta} = x\\tan\\theta\\left(1 - \\frac{x}{R}\\right)$',
      },
      {
        label: 'Relative Velocity & River-Boat',
        expr: '$\\vec{v}_{AB} = \\vec{v}_A - \\vec{v}_B$; Boat speed $v_b$ (still water), river speed $v_r$: shortest time $t_{\\min} = \\frac{d}{v_b}$ ($\\perp$ to flow), drift $x = v_r t$; shortest path ($v_b > v_r$): $\\sin\\theta = \\frac{v_r}{v_b}$ upstream',
      },
      {
        label: 'Circular Motion Kinematics',
        expr: '$v = \\omega r$; Centripetal $a_c = \\frac{v^2}{r} = \\omega^2 r$, Tangential $a_t = \\frac{dv}{dt} = \\alpha r$, $a_{\\text{net}} = \\sqrt{a_c^2 + a_t^2}$',
      },
    ],
    examTraps: [
      'Range is equal for complementary angles $\\theta$ and $(90^\\circ - \\theta)$; maximum range is $R_{\\max} = u^2/g$ at $45^\\circ$.',
      'At highest point of a projectile, velocity is $u\\cos\\theta$ (horizontal), NOT zero; acceleration remains $g$ downwards.',
    ],
  },
  {
    id: 'fs-phy-laws-motion',
    chapterId: 'jee-phy-nlom',
    subject: 'Physics',
    classLevel: '11',
    chapterName: 'Laws of Motion & Friction',
    tracks: ['JEE', 'NEET'],
    highYieldTag: 'Core Mechanics · 2 Qs',
    formulas: [
      {
        label: 'Newton’s 2nd Law & Impulse',
        expr: '$\\vec{F}_{\\text{net}} = \\frac{d\\vec{p}}{dt} = m\\vec{a}$ (constant $m$), $\\vec{J} = \\Delta\\vec{p} = \\int \\vec{F}\\,dt$',
      },
      {
        label: 'Pulley-Block System (Atwood Machine)',
        expr: '$a = \\frac{(m_1 - m_2)g}{m_1 + m_2}$, Tension $T = \\frac{2m_1 m_2 g}{m_1 + m_2}$',
      },
      {
        label: 'Limiting & Kinetic Friction',
        expr: '$f_{s,\\max} = \\mu_s N$, $f_k = \\mu_k N$ ($\\mu_s > \\mu_k$); Angle of repose $\\tan\\alpha = \\mu_s$',
      },
      {
        label: 'Minimum Force to Pull on Rough Surface',
        expr: '$F_{\\min} = \\frac{\\mu m g}{\\sqrt{1 + \\mu^2}}$ applied at angle $\\theta = \\tan^{-1}(\\mu)$ above horizontal',
      },
      {
        label: 'Circular Turning & Banked Road (with Friction)',
        expr: 'Flat: $v_{\\max} = \\sqrt{\\mu R g}$; Banked: $v_{\\max} = \\sqrt{Rg\\frac{\\mu + \\tan\\theta}{1 - \\mu\\tan\\theta}}$',
      },
      {
        label: 'Pseudo Force in Non-Inertial Frame',
        expr: '$\\vec{F}_{\\text{pseudo}} = -m\\vec{a}_{\\text{frame}}$; Conical pendulum $T = 2\\pi\\sqrt{\\frac{L\\cos\\theta}{g}}$',
      },
    ],
    examTraps: [
      'Static friction is self-adjusting: $f_s = F_{\\text{applied}}$ as long as $F_{\\text{applied}} \\le \\mu_s N$, NOT always $\\mu_s N$.',
      'Apparent weight in lift accelerating down with $a$ is $N = m(g - a)$; accelerating up is $N = m(g + a)$.',
    ],
  },
  {
    id: 'fs-phy-wep',
    chapterId: 'jee-phy-wep',
    subject: 'Physics',
    classLevel: '11',
    chapterName: 'Work, Energy, Power & Collisions',
    tracks: ['JEE', 'NEET'],
    highYieldTag: 'High Yield · 2-3 Qs',
    formulas: [
      {
        label: 'Work Done & Work-Energy Theorem',
        expr: '$W = \\int \\vec{F}\\cdot d\\vec{r}$, $W_{\\text{all}} = \\Delta K = K_f - K_i$',
      },
      {
        label: 'Spring Potential Energy & Conservative Force',
        expr: '$U_s = \\frac{1}{2}kx^2$, $\\vec{F} = -\\nabla U$ (stable equilibrium when $\\frac{dU}{dx} = 0$, $\\frac{d^2U}{dx^2} > 0$)',
      },
      {
        label: 'Instantaneous Power',
        expr: '$P = \\frac{dW}{dt} = \\vec{F}\\cdot\\vec{v}$, $\\eta = \\frac{P_{\\text{out}}}{P_{\\text{in}}}$',
      },
      {
        label: 'Vertical Circular Motion (Minimum Speeds)',
        expr: 'Looping the loop: $v_{\\text{bottom}} \\ge \\sqrt{5gR}$, $v_{\\text{mid}} \\ge \\sqrt{3gR}$, $v_{\\text{top}} \\ge \\sqrt{gR}$; $T_{\\text{bottom}} - T_{\\text{top}} = 6mg$',
      },
      {
        label: '1D Elastic Collision Velocities',
        expr: '$v_1 = \\frac{(m_1 - m_2)u_1 + 2m_2 u_2}{m_1 + m_2}$, $v_2 = \\frac{(m_2 - m_1)u_2 + 2m_1 u_1}{m_1 + m_2}$',
      },
      {
        label: 'Coefficient of Restitution & KE Loss',
        expr: '$e = \\frac{v_2 - v_1}{u_1 - u_2}$, $\\Delta K_{\\text{loss}} = \\frac{1}{2}\\frac{m_1 m_2}{m_1 + m_2}(u_1 - u_2)^2(1 - e^2)$',
      },
    ],
    examTraps: [
      'Work-Energy Theorem ($W_{\\text{all}} = \\Delta K$) holds for ALL forces (conservative, non-conservative, external, internal) in inertial frames.',
      'For two identical masses in 1D elastic collision ($e=1$), velocities simply exchange ($v_1 = u_2, v_2 = u_1$).',
    ],
  },
  {
    id: 'fs-phy-rotational',
    chapterId: 'jee-phy-rot',
    subject: 'Physics',
    classLevel: '11',
    chapterName: 'Rotational Motion & COM',
    tracks: ['JEE', 'NEET'],
    highYieldTag: 'Top Ranker · 2-3 Qs',
    formulas: [
      {
        label: 'Center of Mass & Linear Momentum',
        expr: '$\\vec{r}_{\\text{cm}} = \\frac{\\sum m_i \\vec{r}_i}{\\sum m_i}$, $\\vec{F}_{\\text{ext}} = M\\vec{a}_{\\text{cm}}$',
      },
      {
        label: 'COM of Standard Bodies (from Center/Base)',
        expr: 'Semicircular ring: $\\frac{2R}{\\pi}$; Semicircular disc: $\\frac{4R}{3\\pi}$; Hollow hemisphere: $\\frac{R}{2}$; Solid hemisphere: $\\frac{3R}{8}$',
      },
      {
        label: 'Standard Moments of Inertia',
        expr: 'Ring: $MR^2$; Disc/Solid Cyl.: $\\frac{1}{2}MR^2$; Solid Sphere: $\\frac{2}{5}MR^2$; Hollow Sphere: $\\frac{2}{3}MR^2$; Rod (center): $\\frac{1}{12}ML^2$',
      },
      {
        label: 'Parallel & Perpendicular Axis Theorems',
        expr: '$I = I_{\\text{cm}} + Md^2$, $I_z = I_x + I_y$ (planar 2D lamina only)',
      },
      {
        label: 'Torque & Angular Momentum',
        expr: '$\\vec{\\tau} = \\vec{r}\\times\\vec{F} = I\\vec{\\alpha}$, $\\vec{L} = \\vec{r}\\times\\vec{p} = I\\vec{\\omega}$, $\\vec{\\tau}_{\\text{ext}} = \\frac{d\\vec{L}}{dt}$',
      },
      {
        label: 'Pure Rolling Kinetic Energy ($v_{\\text{cm}} = \\omega R$)',
        expr: '$K_{\\text{total}} = \\frac{1}{2}mv_{\\text{cm}}^2\\left(1 + \\frac{k^2}{R^2}\\right)$, $K_{\\text{rot}}/K_{\\text{total}} = \\frac{k^2/R^2}{1 + k^2/R^2}$',
      },
      {
        label: 'Pure Rolling Down an Incline',
        expr: '$a = \\frac{g\\sin\\theta}{1 + k^2/R^2}$, $v_{\\text{bottom}} = \\sqrt{\\frac{2gh}{1 + k^2/R^2}}$, $f_{\\text{req}} = \\frac{mg\\sin\\theta}{1 + R^2/k^2}$, $\\mu_{\\min} = \\frac{\\tan\\theta}{1 + mR^2/I}$',
      },
    ],
    examTraps: [
      'Solid sphere ($k^2/R^2 = 2/5$) reaches incline bottom fastest, then disc ($1/2$), hollow sphere ($2/3$), then ring ($1$).',
      'Perpendicular axis theorem ($I_z = I_x + I_y$) applies ONLY to flat 2D planar bodies, never 3D spheres or cylinders.',
    ],
  },
  {
    id: 'fs-phy-gravitation',
    chapterId: 'jee-phy-gravitation',
    subject: 'Physics',
    classLevel: '11',
    chapterName: 'Gravitation',
    tracks: ['JEE', 'NEET'],
    highYieldTag: 'High Scoring · 1-2 Qs',
    formulas: [
      {
        label: 'Newton’s Law & Acceleration due to Gravity',
        expr: '$F = \\frac{GMm}{r^2}$, $g = \\frac{GM}{R^2} = \\frac{4}{3}\\pi G\\rho R$',
      },
      {
        label: 'Variation of $g$ with Altitude ($h$) & Depth ($d$)',
        expr: '$g_h = \\frac{g}{(1 + h/R)^2} \\approx g\\left(1 - \\frac{2h}{R}\\right)$ ($h \\ll R$); $g_d = g\\left(1 - \\frac{d}{R}\\right)$',
      },
      {
        label: 'Gravitational Potential & Field (Solid Sphere)',
        expr: 'Outside ($r \\ge R$): $V = -\\frac{GM}{r}$, $E = \\frac{GM}{r^2}$; Inside ($r < R$): $V = -\\frac{GM(3R^2 - r^2)}{2R^3}$, $E = \\frac{GMr}{R^3}$',
      },
      {
        label: 'Orbital & Escape Velocity',
        expr: '$v_o = \\sqrt{\\frac{GM}{r}}$, $v_e = \\sqrt{\\frac{2GM}{R}} = \\sqrt{2gR} \\approx 11.2\\text{ km/s}$ ($v_e = \\sqrt{2}\\,v_o$ near surface)',
      },
      {
        label: 'Satellite Energy & Binding Energy',
        expr: '$K = \\frac{GMm}{2r}$, $U = -\\frac{GMm}{r}$, $E_{\\text{total}} = -\\frac{GMm}{2r}$, $\\text{BE} = \\frac{GMm}{2r}$',
      },
      {
        label: 'Kepler’s 2nd & 3rd Laws',
        expr: 'Areal velocity $\\frac{dA}{dt} = \\frac{L}{2m} = \\text{const}$; $T^2 = \\frac{4\\pi^2}{GM}a^3$',
      },
    ],
    examTraps: [
      'Inside a uniform spherical shell, gravitational field $E = 0$, but potential $V = -GM/R$ (constant, NOT zero).',
      'For small $h \\ll R$, $g_h \\approx g(1 - 2h/R)$ equals $g_d = g(1 - d/R)$ at depth $d = 2h$ (NOT $d = h/2$).',
    ],
  },
  {
    id: 'fs-phy-solids-fluids',
    chapterId: 'jee-phy-solids-fluids',
    neetChapterId: 'neet-phy-properties-matter',
    subject: 'Physics',
    classLevel: '11',
    chapterName: 'Solids & Fluid Mechanics',
    tracks: ['JEE', 'NEET'],
    highYieldTag: 'High Yield · 2 Qs',
    formulas: [
      {
        label: 'Hooke’s Law & Elastic Potential Energy Density',
        expr: '$Y = \\frac{FL}{A\\Delta L}$, $\\Delta L_{\\text{self}} = \\frac{\\rho g L^2}{2Y}$, $u = \\frac{1}{2}\\times\\text{stress}\\times\\text{strain} = \\frac{\\sigma^2}{2Y}$',
      },
      {
        label: 'Bulk Modulus & Compressibility',
        expr: '$B = -\\frac{\\Delta P}{\\Delta V/V}$, Compressibility $\\kappa = \\frac{1}{B}$; $Y = 3B(1 - 2\\sigma) = 2\\eta(1 + \\sigma)$',
      },
      {
        label: 'Continuity, Bernoulli & Torricelli',
        expr: '$A_1 v_1 = A_2 v_2$; $P + \\frac{1}{2}\\rho v^2 + \\rho gh = \\text{const}$; Efflux speed $v = \\sqrt{2gh}$',
      },
      {
        label: 'Stokes’ Law & Terminal Velocity',
        expr: '$F_v = 6\\pi\\eta r v$, $v_T = \\frac{2r^2(\\rho - \\sigma)g}{9\\eta}$',
      },
      {
        label: 'Excess Pressure & Capillary Rise (Jurin’s Law)',
        expr: 'Drop: $\\Delta P = \\frac{2T}{R}$; Soap bubble: $\\Delta P = \\frac{4T}{R}$; $h = \\frac{2T\\cos\\theta}{r\\rho g}$',
      },
      {
        label: 'Poiseuille’s Formula (Laminar Flow)',
        expr: '$Q = \\frac{dV}{dt} = \\frac{\\pi \\Delta P\\,r^4}{8\\eta L}$',
      },
    ],
    examTraps: [
      'A soap bubble has TWO free surfaces, so surface energy is $2T\\cdot 4\\pi R^2$ and excess pressure is $4T/R$ (vs $2T/R$ for a liquid drop).',
      'Poisson’s ratio $\\sigma$ theoretically lies between $-1$ and $0.5$, practically $0$ to $0.5$ for real solids.',
    ],
  },
  {
    id: 'fs-phy-thermo',
    chapterId: 'jee-phy-thermo',
    subject: 'Physics',
    classLevel: '11',
    chapterName: 'Thermal Physics, KTG & Thermodynamics',
    tracks: ['JEE', 'NEET'],
    highYieldTag: 'Guaranteed 2-3 Qs',
    formulas: [
      {
        label: 'Ideal Gas, Pressure & Molecular Speeds',
        expr: '$PV = nRT$, $P = \\frac{1}{3}\\rho v_{\\text{rms}}^2$; $v_{\\text{rms}} = \\sqrt{\\frac{3RT}{M}}$, $v_{\\text{avg}} = \\sqrt{\\frac{8RT}{\\pi M}}$, $v_{\\text{mp}} = \\sqrt{\\frac{2RT}{M}}$',
      },
      {
        label: 'Degree of Freedom ($f$), $C_V$, $C_P$ & $\\gamma$',
        expr: '$U = \\frac{f}{2}nRT$, $C_V = \\frac{f}{2}R$, $C_P - C_V = R$, $\\gamma = 1 + \\frac{2}{f}$ ($5/3$ mono, $7/5$ diatomic at $300\\text{ K}$)',
      },
      {
        label: 'First Law & Work Done ($dQ = dU + dW_{\\text{by gas}}$)',
        expr: 'Isobaric: $W = nR\\Delta T$; Isothermal: $W = nRT\\ln\\frac{V_2}{V_1}$; Adiabatic: $PV^\\gamma = \\text{const}$, $W = \\frac{nR(T_1 - T_2)}{\\gamma - 1}$',
      },
      {
        label: 'Polytropic Process ($PV^x = \\text{const}$)',
        expr: '$C = C_V + \\frac{R}{1 - x}$, $W = \\frac{nR(T_1 - T_2)}{x - 1}$',
      },
      {
        label: 'Thermal Expansion',
        expr: '$\\Delta L = L\\alpha\\Delta T$, $\\Delta A = A\\beta\\Delta T$, $\\Delta V = V\\gamma\\Delta T$ ($\\alpha : \\beta : \\gamma = 1 : 2 : 3$, $\\gamma = 3\\alpha$)',
      },
      {
        label: 'Conduction, Wien’s & Stefan-Boltzmann',
        expr: '$\\frac{dQ}{dt} = \\frac{kA\\Delta T}{L}$, $\\lambda_m T = b$ ($2.898\\times 10^{-3}\\text{ m}\\cdot\\text{K}$), Net loss $P = e\\sigma A(T^4 - T_0^4)$',
      },
    ],
    examTraps: [
      'Physics uses $dQ = dU + dW_{\\text{by gas}}$ ($W = \\int P\\,dV$), opposite to IUPAC Chemistry ($\\Delta U = q + w$). Always check whose convention is asked!',
      'At the same temperature, slopes on a $P$-$V$ curve satisfy $\\left|\\frac{dP}{dV}\\right|_{\\text{adiabatic}} = \\gamma\\left|\\frac{dP}{dV}\\right|_{\\text{isothermal}}$ (adiabatic is steeper).',
    ],
  },
  {
    id: 'fs-phy-shm-waves',
    chapterId: 'jee-phy-ktg-shm',
    neetChapterId: 'neet-phy-waves-shm',
    subject: 'Physics',
    classLevel: '11',
    chapterName: 'Oscillations (SHM) & Waves',
    tracks: ['JEE', 'NEET'],
    highYieldTag: 'High Yield · 2 Qs',
    formulas: [
      {
        label: 'SHM Displacement, Velocity & Acceleration',
        expr: '$x = A\\sin(\\omega t + \\phi)$, $v = \\omega\\sqrt{A^2 - x^2}$, $a = -\\omega^2 x$, $v_{\\max} = \\omega A$',
      },
      {
        label: 'Time Periods (Spring & Pendulum)',
        expr: 'Spring: $T = 2\\pi\\sqrt{\\frac{m}{k}}$; Simple pendulum: $T = 2\\pi\\sqrt{\\frac{L}{g_{\\text{eff}}}}$; $k_{\\text{series}} = \\frac{k_1 k_2}{k_1 + k_2}$, $k_{\\text{parallel}} = k_1 + k_2$',
      },
      {
        label: 'SHM Energies',
        expr: '$U = \\frac{1}{2}m\\omega^2 x^2$, $K = \\frac{1}{2}m\\omega^2(A^2 - x^2)$, $E_{\\text{total}} = \\frac{1}{2}m\\omega^2 A^2$',
      },
      {
        label: 'Wave Speed & Progressive Wave Equation',
        expr: '$y(x,t) = A\\sin(\\omega t \\mp kx + \\phi)$; $v = f\\lambda = \\frac{\\omega}{k}$; String: $v = \\sqrt{\\frac{T}{\\mu}}$; Sound in gas: $v = \\sqrt{\\frac{\\gamma RT}{M}}$',
      },
      {
        label: 'Organ Pipes & String Harmonics',
        expr: 'String / Open pipe: $f_n = \\frac{nv}{2L}$ ($n = 1,2,3\\dots$); Closed pipe: $f_n = \\frac{(2n-1)v}{4L}$ (odd harmonics only)',
      },
      {
        label: 'Beats & Interference Intensity',
        expr: '$f_{\\text{beat}} = |f_1 - f_2|$; $I_{\\text{net}} = I_1 + I_2 + 2\\sqrt{I_1 I_2}\\cos\\phi$; $A_{\\text{net}} = \\sqrt{A_1^2 + A_2^2 + 2A_1 A_2\\cos\\phi}$',
      },
    ],
    examTraps: [
      'KE and PE in SHM oscillate at TWICE the frequency ($2f$) of displacement and become equal at $x = \\pm A/\\sqrt{2}$.',
      'Open organ pipe has all harmonics ($1:2:3$), while closed organ pipe has ONLY odd harmonics ($1:3:5$).',
    ],
  },

  // ================= CLASS 12 PHYSICS =================
  {
    id: 'fs-phy-electrostatics',
    chapterId: 'jee-phy-elec',
    subject: 'Physics',
    classLevel: '12',
    chapterName: 'Electrostatics & Capacitance',
    tracks: ['JEE', 'NEET'],
    highYieldTag: 'High Yield · 3 Qs',
    formulas: [
      {
        label: 'Coulomb Force & Electric Field / Potential',
        expr: '$F = \\frac{1}{4\\pi\\varepsilon_0}\\frac{q_1 q_2}{r^2}$, $V = \\frac{kq}{r}$, $\\vec{E} = -\\nabla V$, $U = \\frac{kq_1 q_2}{r}$',
      },
      {
        label: 'Gauss’s Law & Standard Fields',
        expr: '$\\Phi_E = \\oint \\vec{E}\\cdot d\\vec{A} = \\frac{q_{\\text{enc}}}{\\varepsilon_0}$; Infinite sheet: $E = \\frac{\\sigma}{2\\varepsilon_0}$; Line charge: $E = \\frac{\\lambda}{2\\pi\\varepsilon_0 r}$; Non-cond. solid sphere ($r < R$): $E_{\\text{in}} = \\frac{\\rho r}{3\\varepsilon_0}$',
      },
      {
        label: 'Electric Dipole (Field, Potential, Torque & Energy)',
        expr: '$E_{\\text{axial}} = \\frac{2kp}{r^3}$, $E_{\\text{eq}} = \\frac{kp}{r^3}$, $V = \\frac{kp\\cos\\theta}{r^2}$, $\\vec{\\tau} = \\vec{p}\\times\\vec{E}$, $U = -\\vec{p}\\cdot\\vec{E}$',
      },
      {
        label: 'Capacitor Geometries',
        expr: 'Parallel plate: $C = \\frac{\\kappa\\varepsilon_0 A}{d}$; Partial slab ($t$): $C = \\frac{\\varepsilon_0 A}{d - t + t/\\kappa}$; Sphere: $C = 4\\pi\\varepsilon_0 R$',
      },
      {
        label: 'Capacitor Energy, Density & Common Potential',
        expr: '$U = \\frac{1}{2}CV^2 = \\frac{Q^2}{2C}$; $u = \\frac{1}{2}\\varepsilon_0 E^2$; $V_{\\text{common}} = \\frac{C_1 V_1 + C_2 V_2}{C_1 + C_2}$ (same polarity); $\\Delta H_{\\text{loss}} = \\frac{1}{2}\\frac{C_1 C_2}{C_1 + C_2}(V_1 - V_2)^2$ (same) or $(V_1 + V_2)^2$ (opposite polarity)',
      },
      {
        label: 'Capacitor Combinations',
        expr: 'Series: $\\frac{1}{C_{\\text{eq}}} = \\frac{1}{C_1} + \\frac{1}{C_2}$ (same $Q$); Parallel: $C_{\\text{eq}} = C_1 + C_2$ (same $V$)',
      },
    ],
    examTraps: [
      'Battery connected $\\implies V$ const ($C \\to \\kappa C, Q \\to \\kappa Q, U \\to \\kappa U$); Battery disconnected $\\implies Q$ const ($V \\to V/\\kappa, U \\to U/\\kappa$).',
      'Zero net flux $\\Phi_E = 0$ does NOT imply $\\vec{E} = 0$ everywhere on a Gaussian surface — only net enclosed charge $q_{\\text{enc}} = 0$.',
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
      {
        label: 'Drift Velocity, Mobility & Current Density',
        expr: '$I = n e A v_d$, $v_d = \\frac{eE\\tau}{m}$, Mobility $\\mu = \\frac{v_d}{E} = \\frac{e\\tau}{m}$, $\\vec{J} = \\sigma\\vec{E} = \\frac{\\vec{E}}{\\rho}$',
      },
      {
        label: 'Resistance, Stretching & Temperature',
        expr: '$R = \\rho\\frac{L}{A}$, $R_{\\text{stretched}} = n^2 R_0$ (for $L \\to nL$), $R_T = R_0(1 + \\alpha\\Delta T)$',
      },
      {
        label: 'Terminal Voltage & Internal Resistance',
        expr: 'Discharging: $V = \\varepsilon - Ir$; Charging: $V = \\varepsilon + Ir$; $r = R\\left(\\frac{\\varepsilon}{V} - 1\\right)$',
      },
      {
        label: 'Cells in Series & Parallel',
        expr: 'Series: $\\varepsilon_{\\text{eq}} = \\varepsilon_1 + \\varepsilon_2$, $r_{\\text{eq}} = r_1 + r_2$; Parallel: $\\frac{\\varepsilon_{\\text{eq}}}{r_{\\text{eq}}} = \\frac{\\varepsilon_1}{r_1} + \\frac{\\varepsilon_2}{r_2}$, $\\frac{1}{r_{\\text{eq}}} = \\frac{1}{r_1} + \\frac{1}{r_2}$',
      },
      {
        label: 'Electric Power & Maximum Power Transfer',
        expr: '$P = VI = I^2 R = \\frac{V^2}{R}$; Power in external $R$ is max when $R = r_{\\text{eq}}$ ($P_{\\max} = \\frac{\\varepsilon^2}{4r}$)',
      },
      {
        label: 'Wheatstone & Meter Bridge',
        expr: 'Balanced when $\\frac{P}{Q} = \\frac{R}{S}$; Meter bridge: $\\frac{R}{S} = \\frac{\\ell}{100 - \\ell}$',
      },
      {
        label: 'Kirchhoff’s Laws & RC Charging / Discharging',
        expr: 'KCL: $\\sum I_{\\text{in}} = \\sum I_{\\text{out}}$; KVL: $\\sum \\Delta V = 0$; RC Charging: $q(t) = CV(1 - e^{-t/RC})$, Discharging: $q(t) = q_0 e^{-t/RC}$ ($\\tau = RC$)',
      },
    ],
    examTraps: [
      'In series, bulbs with LOWER rated power glow brighter ($P = I^2 R$); in parallel, bulbs with HIGHER rated power glow brighter ($P = V^2/R$).',
      'In an RC circuit, an uncharged capacitor acts as a short circuit at $t = 0$ and an open circuit at steady state ($t \\to \\infty$).',
    ],
  },
  {
    id: 'fs-phy-magnetism',
    chapterId: 'jee-phy-magnetism',
    subject: 'Physics',
    classLevel: '12',
    chapterName: 'Moving Charges & Magnetism',
    tracks: ['JEE', 'NEET'],
    highYieldTag: 'High Yield · 2-3 Qs',
    formulas: [
      {
        label: 'Biot-Savart Law & Standard Magnetic Fields',
        expr: 'Straight wire: $B = \\frac{\\mu_0 I}{4\\pi d}(\\sin\\theta_1 + \\sin\\theta_2)$; Circular arc: $B = \\frac{\\mu_0 I\\theta}{4\\pi R}$; Ring axis: $B = \\frac{\\mu_0 I R^2}{2(R^2 + x^2)^{3/2}}$; Solenoid: $B = \\mu_0 n I$',
      },
      {
        label: 'Ampere’s Circuital Law',
        expr: '$\\oint \\vec{B}\\cdot d\\vec{\\ell} = \\mu_0 I_{\\text{enc}}$',
      },
      {
        label: 'Lorentz Force & Circular Path',
        expr: '$\\vec{F} = q(\\vec{E} + \\vec{v}\\times\\vec{B})$, $R = \\frac{mv_\\perp}{qB}$, $T = \\frac{2\\pi m}{qB}$, Helical pitch $p = v_\\parallel T$',
      },
      {
        label: 'Force on Current & Parallel Wires',
        expr: '$\\vec{F} = I(\\vec{L}\\times\\vec{B})$, Force per unit length $\\frac{F}{\\ell} = \\frac{\\mu_0 I_1 I_2}{2\\pi d}$ (same dir $\\to$ attract)',
      },
      {
        label: 'Magnetic Dipole Moment & Galvanometer Conversion',
        expr: '$\\vec{M} = N I \\vec{A}$, $\\vec{\\tau} = \\vec{M}\\times\\vec{B}$; Ammeter shunt $S = \\frac{I_g G}{I - I_g}$; Voltmeter $R = \\frac{V}{I_g} - G$',
      },
      {
        label: 'Magnetic Materials Classification',
        expr: '$\\mu_r = 1 + \\chi$; Dia: $\\chi < 0$ (temp indep.); Para: $\\chi = \\frac{C}{T} > 0$ (Curie’s law); Ferro: $\\chi \\gg 1$',
      },
    ],
    examTraps: [
      'Magnetic force $q(\\vec{v}\\times\\vec{B})$ is always $\\perp$ to $\\vec{v}$, so it does ZERO work and NEVER changes speed or kinetic energy.',
      'Time period $T = 2\\pi m / (qB)$ of a charged particle in a uniform $B$ field is completely independent of speed and radius!',
    ],
  },
  {
    id: 'fs-phy-emi-ac',
    chapterId: 'jee-phy-emi-ac',
    subject: 'Physics',
    classLevel: '12',
    chapterName: 'EMI & Alternating Current',
    tracks: ['JEE', 'NEET'],
    highYieldTag: 'Guaranteed 2-3 Qs',
    formulas: [
      {
        label: 'Faraday-Lenz Law & Motional EMF',
        expr: '$\\varepsilon = -N\\frac{d\\Phi_B}{dt}$; Straight rod: $\\varepsilon = B\\ell v$; Rotating rod: $\\varepsilon = \\frac{1}{2}B\\omega L^2$',
      },
      {
        label: 'Self & Mutual Inductance',
        expr: '$\\varepsilon = -L\\frac{dI}{dt}$, $L_{\\text{sol}} = \\mu_0 n^2 A\\ell$, $U = \\frac{1}{2}LI^2$, $M = k\\sqrt{L_1 L_2}$',
      },
      {
        label: 'LR Circuit Growth/Decay & LC Oscillations',
        expr: 'LR Growth: $I = I_0(1 - e^{-Rt/L})$, Decay: $I = I_0 e^{-Rt/L}$ ($\\tau = L/R$); LC oscillation: $\\omega = \\frac{1}{\\sqrt{LC}}$',
      },
      {
        label: 'RMS Values & Reactances',
        expr: '$I_{\\text{rms}} = \\frac{I_0}{\\sqrt{2}}$, $X_L = \\omega L = 2\\pi f L$, $X_C = \\frac{1}{\\omega C} = \\frac{1}{2\\pi f C}$',
      },
      {
        label: 'Series LCR Impedance & Phase',
        expr: '$Z = \\sqrt{R^2 + (X_L - X_C)^2}$, $\\tan\\phi = \\frac{X_L - X_C}{R}$, $V = \\sqrt{V_R^2 + (V_L - V_C)^2}$',
      },
      {
        label: 'AC Power & Resonance',
        expr: '$P_{\\text{avg}} = V_{\\text{rms}}I_{\\text{rms}}\\cos\\phi$ ($\\cos\\phi = \\frac{R}{Z}$); Resonance: $\\omega_0 = \\frac{1}{\\sqrt{LC}}$, $Q = \\frac{1}{R}\\sqrt{\\frac{L}{C}}$',
      },
      {
        label: 'Ideal Transformer & Displacement Current',
        expr: '$\\frac{V_s}{V_p} = \\frac{N_s}{N_p} = \\frac{I_p}{I_s}$; $I_d = \\varepsilon_0\\frac{d\\Phi_E}{dt}$',
      },
    ],
    examTraps: [
      'In a series LCR circuit, instantaneous $V_R + V_L + V_C = V_{\\text{source}}$, but RMS voltages add as phasors ($V_L$ and $V_C$ are $180^\\circ$ out of phase)!',
      'At resonance, $X_L = X_C$, $Z = R$ (minimum), current is maximum, and power factor $\\cos\\phi = 1$.',
    ],
  },
  {
    id: 'fs-phy-ray-optics',
    chapterId: 'jee-phy-emw-optics',
    neetChapterId: 'neet-phy-opt',
    subject: 'Physics',
    classLevel: '12',
    chapterName: 'Ray Optics & EM Waves',
    tracks: ['JEE', 'NEET'],
    highYieldTag: 'High Yield · 2-3 Qs',
    formulas: [
      {
        label: 'Spherical Mirror & Magnification',
        expr: '$\\frac{1}{f} = \\frac{1}{v} + \\frac{1}{u}$, $f = \\frac{R}{2}$, $m = -\\frac{v}{u} = \\frac{f}{f - u}$',
      },
      {
        label: 'Refraction at Spherical Surface & Lens Maker’s Formula',
        expr: '$\\frac{\\mu_2}{v} - \\frac{\\mu_1}{u} = \\frac{\\mu_2 - \\mu_1}{R}$, $\\frac{1}{f} = \\left(\\frac{\\mu_L}{\\mu_m} - 1\\right)\\left(\\frac{1}{R_1} - \\frac{1}{R_2}\\right)$',
      },
      {
        label: 'Thin Lens Formula & Apparent Depth',
        expr: 'Thin lens (air medium): $\\frac{1}{f} = \\frac{1}{v} - \\frac{1}{u}$, $m = \\frac{v}{u} = \\frac{f}{f + u}$; Apparent depth: $d\' = \\frac{d}{\\mu}$ (normal viewing)',
      },
      {
        label: 'Lens Power, Combination & Silvering',
        expr: '$P = \\frac{1}{f(\\text{m})} = P_1 + P_2 - dP_1 P_2$ (in air); Silvered lens: $P_{\\text{eq}} = 2P_L + P_m$ with $P_m = -\\frac{1}{f_m}$, $f_{\\text{eq}} = -\\frac{1}{P_{\\text{eq}}}$',
      },
      {
        label: 'Total Internal Reflection & Prism Deviation',
        expr: '$\\sin i_c = \\frac{\\mu_r}{\\mu_d}$; Prism: $\\delta = i + e - A$, Thin prism: $\\delta = (\\mu - 1)A$; Min. deviation $\\mu = \\frac{\\sin\\left(\\frac{A + \\delta_m}{2}\\right)}{\\sin(A/2)}$',
      },
      {
        label: 'Microscope & Astronomical Telescope',
        expr: 'Compound ($\\infty$): $M = \\frac{L D}{f_o f_e}$; Telescope ($\\infty$): $M = \\frac{f_o}{f_e}$, Length $L = f_o + f_e$',
      },
      {
        label: 'EM Wave Speed, Fields & Energy',
        expr: '$c = \\frac{1}{\\sqrt{\\mu_0\\varepsilon_0}} = \\frac{E_0}{B_0}$, $\\hat{E}\\times\\hat{B} = \\hat{c}$, Average energy density $u_{\\text{avg}} = \\frac{1}{2}\\varepsilon_0 E_0^2 = \\frac{B_0^2}{2\\mu_0}$',
      },
    ],
    examTraps: [
      'Always use Cartesian sign convention: distances measured opposite to incident light are negative; converging lens $f > 0$ (in air).',
      'EM waves are transverse, uncharged, and their electric and magnetic fields oscillate IN PHASE ($u_E = u_B$ on average).',
    ],
  },
  {
    id: 'fs-phy-wave-optics',
    chapterId: 'jee-phy-wave-optics',
    neetChapterId: 'neet-phy-opt',
    subject: 'Physics',
    classLevel: '12',
    chapterName: 'Wave Optics',
    tracks: ['JEE', 'NEET'],
    highYieldTag: 'High Yield · 1-2 Qs',
    formulas: [
      {
        label: 'Resultant Intensity & Contrast',
        expr: '$I = I_1 + I_2 + 2\\sqrt{I_1 I_2}\\cos\\phi$; For $I_1 = I_2 = I_0$: $I = 4I_0\\cos^2(\\phi/2)$; $\\frac{I_{\\max}}{I_{\\min}} = \\left(\\frac{\\sqrt{I_1} + \\sqrt{I_2}}{\\sqrt{I_1} - \\sqrt{I_2}}\\right)^2$',
      },
      {
        label: 'YDSE Path Difference & Fringe Width',
        expr: '$\\Delta x = d\\sin\\theta \\approx \\frac{yd}{D}$, $\\beta = \\frac{\\lambda D}{d}$, Angular width $\\theta = \\frac{\\lambda}{d}$',
      },
      {
        label: 'YDSE Conditions & Slab Shift',
        expr: 'Bright: $\\Delta x = n\\lambda$; Dark: $\\Delta x = (2n - 1)\\frac{\\lambda}{2}$; Slab ($\\mu, t$) shift $\\Delta y = \\frac{(\\mu - 1)tD}{d}$',
      },
      {
        label: 'Single-Slit Diffraction',
        expr: 'Minima: $a\\sin\\theta = n\\lambda$ ($n \\ge 1$); Central maximum width $= \\frac{2\\lambda D}{a}$ (twice fringe width $\\frac{\\lambda D}{a}$)',
      },
      {
        label: 'Polarization: Malus’s Law & Brewster’s Angle',
        expr: '$I = I_0\\cos^2\\theta$ (unpolarized passing 1st polarizer becomes $I_{\\text{un}}/2$); $\\tan i_B = \\mu$',
      },
    ],
    examTraps: [
      'When YDSE is immersed in a liquid of refractive index $\\mu$, wavelength becomes $\\lambda/\\mu$, so fringe width shrinks to $\\beta/\\mu$.',
      'Watch out! Constructive condition $\\Delta x = n\\lambda$ holds for interference maxima, whereas $a\\sin\\theta = n\\lambda$ gives diffraction MINIMA!',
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
      {
        label: 'Photon Energy & Einstein Photoelectric Equation',
        expr: '$E = h\\nu = \\frac{hc}{\\lambda} \\approx \\frac{12400}{\\lambda(\\text{\\AA})}\\text{ eV}$, $K_{\\max} = eV_0 = h\\nu - \\phi_0$',
      },
      {
        label: 'de Broglie Wavelength',
        expr: '$\\lambda = \\frac{h}{p} = \\frac{h}{\\sqrt{2mK}} = \\frac{h}{\\sqrt{2mqV}}$; Electron: $\\lambda_e \\approx \\frac{12.27}{\\sqrt{V}}\\text{ \\AA}$',
      },
      {
        label: 'Bohr Model Radius, Speed & Energy ($Z$)',
        expr: '$r_n = 0.529\\frac{n^2}{Z}\\text{ \\AA}$, $v_n = 2.18\\times 10^6\\frac{Z}{n}\\text{ m/s}$, $E_n = -13.6\\frac{Z^2}{n^2}\\text{ eV}$ ($K = -E, U = 2E$)',
      },
      {
        label: 'Hydrogen Spectrum (Rydberg Formula)',
        expr: '$\\frac{1}{\\lambda} = R Z^2\\left(\\frac{1}{n_1^2} - \\frac{1}{n_2^2}\\right)$, Spectral lines $= \\frac{n(n-1)}{2}$',
      },
      {
        label: 'Nuclear Radius & Density',
        expr: '$R = R_0 A^{1/3}$ ($R_0 \\approx 1.2\\text{ fm}$), Nuclear density is independent of $A$ ($\\approx 2.3\\times 10^{17}\\text{ kg/m}^3$)',
      },
      {
        label: 'Mass Defect & Binding Energy',
        expr: '$\\Delta E = \\Delta m\\,c^2 = [Z m_p + (A - Z)m_n - M_{\\text{nuc}}]_{\\text{in amu (u)}}\\cdot 931.5\\text{ MeV}$',
      },
    ],
    examTraps: [
      'Stopping potential $V_0$ and $K_{\\max}$ depend ONLY on frequency $\\nu$, NEVER on light intensity (intensity only increases photocurrent).',
      'In Bohr atom, total energy $E_n = -K_n = U_n/2$: if $n$ increases, KE decreases while PE and Total Energy increase.',
    ],
  },
  {
    id: 'fs-phy-semiconductors',
    chapterId: 'jee-phy-semiconductors',
    neetChapterId: 'neet-phy-mod',
    subject: 'Physics',
    classLevel: '12',
    chapterName: 'Semiconductors & Logic Gates',
    tracks: ['JEE', 'NEET'],
    highYieldTag: 'Easy 4-8 Marks · 1-2 Qs',
    formulas: [
      {
        label: 'Mass Action Law & Conductivity',
        expr: '$n_e n_h = n_i^2$, $\\sigma = e(n_e \\mu_e + n_h \\mu_h)$',
      },
      {
        label: 'p-n Junction Biasing & Barrier',
        expr: 'Forward bias lowers depletion width & barrier; Reverse bias widens barrier (current $\\propto$ minority carriers); Dynamic resistance $r_d = \\frac{\\Delta V}{\\Delta I}$',
      },
      {
        label: 'Half-Wave & Full-Wave Rectifier',
        expr: 'Half-wave: $f_{\\text{out}} = f_{\\text{in}}$; Full-wave: $f_{\\text{out}} = 2f_{\\text{in}}$, $V_{\\text{dc}} = \\frac{2V_0}{\\pi}$',
      },
      {
        label: 'Zener Diode Voltage Regulator',
        expr: 'Operates in reverse breakdown: $I_S = I_Z + I_L$, $V_L = V_Z = \\text{const}$, $I_S = \\frac{V_{\\text{in}} - V_Z}{R_s}$',
      },
      {
        label: 'Basic & Universal Logic Gates',
        expr: 'AND: $A\\cdot B$; OR: $A+B$; NOT: $\\bar{A}$; NAND: $\\overline{A\\cdot B}$; NOR: $\\overline{A+B}$; XOR: $A\\bar{B} + \\bar{A}B$',
      },
      {
        label: 'De Morgan’s Theorems',
        expr: '$\\overline{A + B} = \\bar{A}\\cdot\\bar{B}$ (bubbled AND), $\\overline{A\\cdot B} = \\bar{A} + \\bar{B}$ (bubbled OR)',
      },
    ],
    examTraps: [
      'Junction Transistors (CE amplifier / $\\alpha, \\beta$) are removed from the latest rationalized JEE Main & NEET syllabus — focus on Diodes, Zener & Logic Gates.',
      'In a full-wave rectifier, output ripple frequency is $2f_{\\text{in}}$ ($100\\text{ Hz}$ for $50\\text{ Hz}$ mains).',
    ],
  },
];
