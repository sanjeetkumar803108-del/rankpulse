import type { FormulaSheet } from './formulaSheets';

export const MATHS_FORMULA_SHEETS: FormulaSheet[] = [
  // ================= CLASS 11 MATHEMATICS =================
  {
    id: 'fs-math-sets-relations',
    chapterId: 'jee-math-sets-relations',
    subject: 'Mathematics',
    classLevel: '11',
    chapterName: 'Sets, Relations & Functions',
    tracks: ['JEE'],
    highYieldTag: 'Foundation · 1-2 Qs',
    formulas: [
      {
        label: 'Set Inclusion-Exclusion & Subsets',
        expr: '$n(A \\cup B) = n(A) + n(B) - n(A \\cap B)$; $n(A \\cup B \\cup C) = \\sum n(A) - \\sum n(A \\cap B) + n(A \\cap B \\cap C)$; Subsets $= 2^n$, Non-empty $= 2^n - 1$',
      },
      {
        label: 'Relation Counts on a Set of Size $n$',
        expr: 'Total $= 2^{n^2}$; Reflexive $= 2^{n^2 - n}$; Symmetric $= 2^{n(n+1)/2}$; Reflexive & Symmetric $= 2^{n(n-1)/2}$',
      },
      {
        label: 'Function Counts ($|A|=m, |B|=n$)',
        expr: 'Total functions $= n^m$; One-one (injective) $= {}^nP_m$ ($n \\ge m$); Onto ($n=2$): $2^m - 2$',
      },
      {
        label: 'Even, Odd & Periodic Functions',
        expr: 'Even: $f(-x) = f(x)$; Odd: $f(-x) = -f(x)$; $\\sin^n x$ ($n \\in \\mathbb{N}$) period $= \\pi$ ($n$ even), $2\\pi$ ($n$ odd); $\\{x\\}$ period $= 1$',
      },
      {
        label: 'Domain Rules & Functional Equations',
        expr: 'Domain: $\\sqrt{f} \\implies f \\ge 0$; $\\log_g f \\implies f > 0, g > 0, g \\ne 1$; $\\frac{1}{f} \\implies f \\ne 0$. Continuous FE (excluding $f \\equiv 0$): $f(x)+f(y)=f(xy) \\implies f(x) = k\\ln x$ ($x > 0$); $f(x+y)=f(x)f(y) \\implies f(x) = a^x$; $f(xy)=f(x)f(y) \\implies f(x)=x^n$ ($x > 0$)',
      },
    ],
    examTraps: [
      'Antisymmetric means $(a,b)\\in R$ and $(b,a)\\in R \\implies a=b$ (an identity relation is BOTH symmetric and antisymmetric!).',
      'Always check if $f(x)$ is defined for both $f$ and $g$ when combining domains; $\\{x\\} = x - [x]$ is discontinuous at every integer.',
    ],
  },
  {
    id: 'fs-math-complex',
    chapterId: 'jee-math-complex',
    subject: 'Mathematics',
    classLevel: '11',
    chapterName: 'Complex Numbers',
    tracks: ['JEE'],
    highYieldTag: 'High Yield · 1-2 Qs',
    formulas: [
      {
        label: 'Modulus, Conjugate & Triangle Inequality',
        expr: '$z\\bar{z} = |z|^2$, $|z_1 + z_2|^2 + |z_1 - z_2|^2 = 2(|z_1|^2 + |z_2|^2)$, $||z_1| - |z_2|| \\le |z_1 + z_2| \\le |z_1| + |z_2|$',
      },
      {
        label: 'Euler & De Moivre’s Theorem',
        expr: '$z = r e^{i\\theta} = r(\\cos\\theta + i\\sin\\theta)$, $(\\cos\\theta + i\\sin\\theta)^n = \\cos n\\theta + i\\sin n\\theta$',
      },
      {
        label: 'Cube & $n$-th Roots of Unity',
        expr: '$1 + \\omega + \\omega^2 = 0$, $\\omega^3 = 1$, $\\omega = \\frac{-1 + i\\sqrt{3}}{2}$, $z^3 - 1 = (z-1)(z-\\omega)(z-\\omega^2)$; $n$-th roots of unity ($n \\ge 2$): sum $= 0$',
      },
      {
        label: 'Rotation (Coni Method) & Equilateral Triangle',
        expr: '$\\frac{z_3 - z_1}{z_2 - z_1} = \\frac{|z_3 - z_1|}{|z_2 - z_1|} e^{i\\theta}$ (angle $\\theta$ CCW at $z_1$); Equilateral $\\triangle$: $z_1^2 + z_2^2 + z_3^2 = z_1 z_2 + z_2 z_3 + z_3 z_1$',
      },
      {
        label: 'Standard Loci in Argand Plane',
        expr: '$|z - z_0| = r$ (Circle); $|z - z_1| = |z - z_2|$ ($\\perp$ bisector); $|z - z_1| + |z - z_2| = 2a$ (Ellipse if $2a > |z_1 - z_2|$)',
      },
    ],
    examTraps: [
      'Principal argument lies strictly in $(-\\pi, \\pi]$: for $-1 - i$, $\\arg(z) = -3\\pi/4$, NOT $5\\pi/4$!',
      '$\\arg(z_1 z_2) = \\arg(z_1) + \\arg(z_2) + 2k\\pi$ — adjust $k \\in \\{-1, 0, 1\\}$ to bring principal value back into $(-\\pi, \\pi]$.',
    ],
  },
  {
    id: 'fs-math-quadratic',
    chapterId: 'jee-math-quadratic',
    subject: 'Mathematics',
    classLevel: '11',
    chapterName: 'Quadratic Equations',
    tracks: ['JEE'],
    highYieldTag: 'High Scoring · 1-2 Qs',
    formulas: [
      {
        label: 'Roots & Vieta’s Relations ($ax^2 + bx + c = 0$)',
        expr: '$\\alpha + \\beta = -\\frac{b}{a}$, $\\alpha\\beta = \\frac{c}{a}$, $|\\alpha - \\beta| = \\frac{\\sqrt{D}}{|a|}$, $D = b^2 - 4ac$',
      },
      {
        label: 'Newton’s Method for $S_n = \\alpha^n + \\beta^n$',
        expr: '$a S_n + b S_{n-1} + c S_{n-2} = 0$ (gives rapid recurrence for $\\alpha^n + \\beta^n$)',
      },
      {
        label: 'Range of Quadratic & Sign Always Positive',
        expr: 'Vertex at $x = -\\frac{b}{2a}$ with value $-\\frac{D}{4a}$; $ax^2+bx+c > 0\\,\\forall x\\in\\mathbb{R} \\iff a > 0$ and $D < 0$',
      },
      {
        label: 'Common Roots Condition ($a_1x^2+b_1x+c_1=0$, $a_2x^2+b_2x+c_2=0$)',
        expr: 'Both common: $\\frac{a_1}{a_2} = \\frac{b_1}{b_2} = \\frac{c_1}{c_2}$; One common: $(c_1 a_2 - c_2 a_1)^2 = (b_1 c_2 - b_2 c_1)(a_1 b_2 - a_2 b_1)$',
      },
      {
        label: 'Location of Roots (Both $> k$)',
        expr: '$D \\ge 0$, $a\\cdot f(k) > 0$, and vertex $-\\frac{b}{2a} > k$ (for $k$ between roots: simply $a\\cdot f(k) < 0$)',
      },
    ],
    examTraps: [
      'When $a, b, c$ are complex or irrational, conjugate pairs do NOT automatically appear: rational coefficients guarantee $p \\pm \\sqrt{q}$; real coefficients guarantee $p \\pm iq$.',
      'Watch $x$ exponent edge cases like $(x^2 - 5x + 5)^{x^2 + 4x - 60} = 1$: check base $= 1$, base $= -1$ (even power), AND exponent $= 0$ (base $\\ne 0$).',
    ],
  },
  {
    id: 'fs-math-sequences',
    chapterId: 'jee-math-sequences',
    subject: 'Mathematics',
    classLevel: '11',
    chapterName: 'Sequences & Series',
    tracks: ['JEE'],
    highYieldTag: 'Sure Shot · 2 Qs',
    formulas: [
      {
        label: 'AP & GP General Terms and Sums',
        expr: 'AP: $T_n = a + (n-1)d$, $S_n = \\frac{n}{2}[2a + (n-1)d]$; GP: $T_n = ar^{n-1}$, $S_n = \\frac{a(1 - r^n)}{1 - r}$, $S_\\infty = \\frac{a}{1 - r}$ ($|r| < 1$)',
      },
      {
        label: 'AM-GM-HM Inequality',
        expr: 'For positive reals: $\\text{AM} \\ge \\text{GM} \\ge \\text{HM}$ (equality iff all terms equal); $\\text{GM}^2 = \\text{AM}\\cdot\\text{HM}$ holds for $n = 2$ positive numbers only',
      },
      {
        label: 'Telescoping $V_n$ Method',
        expr: '$\\sum_{r=1}^n \\frac{1}{r(r+k)} = \\frac{1}{k}\\sum_{r=1}^n\\left(\\frac{1}{r} - \\frac{1}{r+k}\\right)$',
      },
    ],
    examTraps: [
      'Never apply $\\text{AM} \\ge \\text{GM}$ when variables can be negative unless you restrict to positive values or use squares.',
      'For an AP, $S_n = An^2 + Bn$ ALWAYS has zero constant term; common difference $d = 2A$.',
    ],
  },
  {
    id: 'fs-math-pnc',
    chapterId: 'jee-math-pnc',
    subject: 'Mathematics',
    classLevel: '11',
    chapterName: 'Permutations & Combinations',
    tracks: ['JEE'],
    highYieldTag: 'High Yield · 1-2 Qs',
    formulas: [
      {
        label: 'Permutations & Combinations',
        expr: '${}^nP_r = \\frac{n!}{(n-r)!}$, ${}^nC_r = \\frac{n!}{r!(n-r)!}$, ${}^nC_r + {}^nC_{r-1} = {}^{n+1}C_r$',
      },
      {
        label: 'Circular Permutations & Necklace',
        expr: 'Distinct objects around circle $= (n - 1)!$; Necklace / Garland (flip equivalent) $= \\frac{(n - 1)!}{2}$ ($n \\ge 3$)',
      },
      {
        label: 'Beggar’s / Integral Solutions Method ($x_1 + \\dots + x_r = n$)',
        expr: 'Non-negative ($x_i \\ge 0$): ${}^{n + r - 1}C_{r - 1}$; Positive ($x_i \\ge 1$): ${}^{n - 1}C_{r - 1}$',
      },
      {
        label: 'Distribution to Distinct Boxes vs Groups',
        expr: '$n$ distinct balls into $r$ distinct boxes $= r^n$; Division of $(m+n)$ into unequal groups $= \\frac{(m+n)!}{m!n!}$ (divide by $k!$ for $k$ equal groups)',
      },
      {
        label: 'Derangements ($D_n$ — no object in original spot)',
        expr: '$D_n = n!\\left(1 - \\frac{1}{1!} + \\frac{1}{2!} - \\frac{1}{3!} + \\dots + \\frac{(-1)^n}{n!}\\right)$ ($D_2=1, D_3=2, D_4=9, D_5=44$)',
      },
    ],
    examTraps: [
      'When forming equal-sized groups WITHOUT labels (e.g. splitting 6 students into 3 pairs), divide by $3!$; WITH named teams/rooms, multiply by $3!$ back.',
      'Always check if 0 is allowed at the leading digit when counting $k$-digit numbers!',
    ],
  },
  {
    id: 'fs-math-binomial',
    chapterId: 'jee-math-binomial',
    subject: 'Mathematics',
    classLevel: '11',
    chapterName: 'Binomial Theorem',
    tracks: ['JEE'],
    highYieldTag: 'Sure Shot · 1-2 Qs',
    formulas: [
      {
        label: 'General Term in $(x + y)^n$',
        expr: '$T_{r+1} = {}^nC_r\\,x^{n-r}\\,y^r$, Total terms $= n + 1$',
      },
      {
        label: 'Binomial Coefficient Sums',
        expr: '$\\sum_{r=0}^n {}^nC_r = 2^n$; $\\sum \\text{even} = \\sum \\text{odd} = 2^{n-1}$; $\\sum_{r=0}^n ({}^nC_r)^2 = {}^{2n}C_n$',
      },
      {
        label: 'Weighted & Fractional Coefficient Identities',
        expr: '$\\sum_{r=0}^n r\\,{}^nC_r = n\\cdot 2^{n-1}$; $\\sum_{r=0}^n \\frac{{}^nC_r}{r+1} = \\frac{2^{n+1} - 1}{n + 1}$',
      },
      {
        label: 'Multinomial Expansion $(x_1 + x_2 + \\dots + x_k)^n$',
        expr: 'General term $= \\frac{n!}{r_1!r_2!\\dots r_k!}x_1^{r_1}\\dots x_k^{r_k}$ ($\\sum r_i = n$); Total terms $= {}^{n+k-1}C_{k-1}$',
      },
    ],
    examTraps: [
      'Numerically greatest term uses $|T_{r+1}| \\ge |T_r| \\implies r \\le \\frac{(n+1)|y/x|}{1 + |y/x|}$; remember if this value is an integer $m$, BOTH $T_m$ and $T_{m+1}$ tie as greatest.',
      'For remainder problems like $a^n$ mod $p$, write $a^n = (kp \\pm 1)^m$ so all terms except the last vanish mod $p$.',
    ],
  },
  {
    id: 'fs-math-trigo',
    chapterId: 'jee-math-trigo',
    subject: 'Mathematics',
    classLevel: '11',
    chapterName: 'Trigonometry & Inverse Trigonometry',
    tracks: ['JEE'],
    highYieldTag: 'Core Tool · 2 Qs',
    formulas: [
      {
        label: 'Multiple & Half-Angle Identities',
        expr: '$\\sin 2A = \\frac{2\\tan A}{1 + \\tan^2 A}$, $\\cos 2A = 1 - 2\\sin^2 A = 2\\cos^2 A - 1 = \\frac{1 - \\tan^2 A}{1 + \\tan^2 A}$',
      },
      {
        label: 'Triple Angle Identities',
        expr: '$\\sin 3A = 3\\sin A - 4\\sin^3 A$, $\\cos 3A = 4\\cos^3 A - 3\\cos A$, $\\tan 3A = \\frac{3\\tan A - \\tan^3 A}{1 - 3\\tan^2 A}$',
      },
      {
        label: 'Sum-to-Product (C-D) & $60^\\circ$ Identities',
        expr: '$\\sin C + \\sin D = 2\\sin\\frac{C+D}{2}\\cos\\frac{C-D}{2}$, $\\cos C + \\cos D = 2\\cos\\frac{C+D}{2}\\cos\\frac{C-D}{2}$, $\\cos C - \\cos D = 2\\sin\\frac{C+D}{2}\\sin\\frac{D-C}{2}$; $\\sin\\theta\\sin(60^\\circ-\\theta)\\sin(60^\\circ+\\theta) = \\frac{1}{4}\\sin 3\\theta$',
      },
      {
        label: 'Extreme Value of $a\\cos\\theta + b\\sin\\theta + c$',
        expr: '$c - \\sqrt{a^2 + b^2} \\le a\\cos\\theta + b\\sin\\theta + c \\le c + \\sqrt{a^2 + b^2}$',
      },
      {
        label: 'ITF Principal Ranges & Complementary Pairs',
        expr: '$\\sin^{-1}x \\in [-\\frac{\\pi}{2}, \\frac{\\pi}{2}]$, $\\cos^{-1}x \\in [0, \\pi]$, $\\tan^{-1}x \\in (-\\frac{\\pi}{2}, \\frac{\\pi}{2})$; $\\sin^{-1}x + \\cos^{-1}x = \\frac{\\pi}{2}$ ($x \\in [-1, 1]$)',
      },
      {
        label: '$\\tan^{-1}x + \\tan^{-1}y$ (Sign-Checked)',
        expr: '$\\tan^{-1}\\left(\\frac{x+y}{1-xy}\\right)$ if $xy < 1$; $+\\pi$ if $x,y>0, xy>1$; $-\\pi$ if $x,y<0, xy>1$; $\\frac{\\pi}{2}$ ($x>0, xy=1$) or $-\\frac{\\pi}{2}$ ($x<0, xy=1$)',
      },
    ],
    examTraps: [
      'Always check $xy$ before using $\\tan^{-1}x + \\tan^{-1}y = \\tan^{-1}\\frac{x+y}{1-xy}$: if $xy > 1$ and $x, y > 0$, you MUST add $+\\pi$!',
      '$\\sin^{-1}(\\sin x) = x$ ONLY for $x \\in [-\\pi/2, \\pi/2]$; outside it, reflect into principal range.',
    ],
  },
  {
    id: 'fs-math-lines-circles',
    chapterId: 'jee-math-lines-circles',
    subject: 'Mathematics',
    classLevel: '11',
    chapterName: 'Straight Lines & Circles',
    tracks: ['JEE'],
    highYieldTag: 'High Yield · 2-3 Qs',
    formulas: [
      {
        label: 'Angle, Distance & Image of Point $(x_1, y_1)$ in $ax + by + c = 0$',
        expr: '$d = \\frac{|ax_1 + by_1 + c|}{\\sqrt{a^2 + b^2}}$; Image: $\\frac{x - x_1}{a} = \\frac{y - y_1}{b} = -2\\frac{ax_1 + by_1 + c}{a^2 + b^2}$ (foot uses $-1$)',
      },
      {
        label: 'Triangle Centers & Area',
        expr: 'Circumcenter $O$, Centroid $G$, Orthocenter $H$ are collinear with $HG:GO = 2:1$; Area $= \\frac{1}{2}|x_1(y_2-y_3)+x_2(y_3-y_1)+x_3(y_1-y_2)|$',
      },
      {
        label: 'General Circle $x^2 + y^2 + 2gx + 2fy + c = 0$',
        expr: 'Center $(-g, -f)$, Radius $r = \\sqrt{g^2 + f^2 - c}$; Tangent at $(x_1, y_1)$: $T = 0$',
      },
      {
        label: 'Parametric Circle & Length of Tangent',
        expr: '$(h + r\\cos\\theta, k + r\\sin\\theta)$; Length of tangent $= \\sqrt{S_1}$; Chord of contact: $T = 0$; Chord with given midpoint $(x_1, y_1)$: $T = S_1$',
      },
      {
        label: 'Family of Circles & Radical Axis',
        expr: '$S_1 + \\lambda S_2 = 0$, $S + \\lambda L = 0$; Radical axis: $S_1 - S_2 = 0$; Orthogonal circles: $2g_1 g_2 + 2f_1 f_2 = c_1 + c_2$',
      },
    ],
    examTraps: [
      'In orthocenter/circumcenter problems, always check FIRST if the triangle is right-angled ($90^\\circ$ vertex is orthocenter, hypotenuse midpoint is circumcenter) or equilateral ($O=G=I=H$)!',
      'Tangent condition for $y = mx + c$ to $x^2 + y^2 = r^2$ is $c^2 = r^2(1 + m^2)$.',
    ],
  },
  {
    id: 'fs-math-conics',
    chapterId: 'jee-math-conics',
    subject: 'Mathematics',
    classLevel: '11',
    chapterName: 'Conic Sections',
    tracks: ['JEE'],
    highYieldTag: 'Guaranteed 2-3 Qs',
    formulas: [
      {
        label: 'Parabola ($y^2 = 4ax$)',
        expr: 'Focus $(a,0)$, Directrix $x = -a$, Latus rectum $= 4a$, Parametric $(at^2, 2at)$; Focal chord ends $t_1 t_2 = -1$',
      },
      {
        label: 'Tangent Conditions ($y = mx + c$)',
        expr: 'Parabola: $c = \\frac{a}{m}$; Ellipse $\\frac{x^2}{a^2}+\\frac{y^2}{b^2}=1$: $c^2 = a^2 m^2 + b^2$; Hyperbola $\\frac{x^2}{a^2}-\\frac{y^2}{b^2}=1$: $c^2 = a^2 m^2 - b^2$',
      },
      {
        label: 'Ellipse ($\\frac{x^2}{a^2} + \\frac{y^2}{b^2} = 1$, $a > b$)',
        expr: '$b^2 = a^2(1 - e^2)$, Foci $(\\pm ae, 0)$, Directrices $x = \\pm \\frac{a}{e}$, $\\text{LR} = \\frac{2b^2}{a}$, $PF_1 + PF_2 = 2a$; Parametric: $(a\\cos\\theta, b\\sin\\theta)$',
      },
      {
        label: 'Hyperbola ($\\frac{x^2}{a^2} - \\frac{y^2}{b^2} = 1$)',
        expr: '$b^2 = a^2(e^2 - 1)$, Foci $(\\pm ae, 0)$, $\\text{LR} = \\frac{2b^2}{a}$, $|PF_1 - PF_2| = 2a$; Parametric: $(a\\sec\\theta, b\\tan\\theta)$; Asymptotes: $\\frac{x^2}{a^2} - \\frac{y^2}{b^2} = 0$ ($y = \\pm\\frac{b}{a}x$); Rectangular ($a=b$): $e = \\sqrt{2}$',
      },
      {
        label: 'Director Circle Equations (Locus of $\\perp$ Tangents)',
        expr: 'Parabola: $x = -a$ (Directrix); Ellipse: $x^2 + y^2 = a^2 + b^2$; Hyperbola: $x^2 + y^2 = a^2 - b^2$ ($a > b$)',
      },
    ],
    examTraps: [
      'Optical reflection property: rays from one focus of an ellipse reflect through the OTHER focus; parallel rays reflect through the focus of a parabola.',
      'For vertical ellipse ($b > a$), swap $a$ and $b$: $a^2 = b^2(1 - e^2)$, foci $(0, \\pm be)$, and LR $= 2a^2/b$.',
    ],
  },

  // ================= CLASS 12 MATHEMATICS =================
  {
    id: 'fs-math-matrices',
    chapterId: 'jee-math-matrices',
    subject: 'Mathematics',
    classLevel: '12',
    chapterName: 'Matrices & Determinants',
    tracks: ['JEE'],
    highYieldTag: 'High Scoring · 2-3 Qs',
    formulas: [
      {
        label: 'Transpose & Symmetric Decomposition',
        expr: '$(AB)^T = B^T A^T$, $(AB)^{-1} = B^{-1}A^{-1}$; $A = \\frac{1}{2}(A + A^T) + \\frac{1}{2}(A - A^T)$',
      },
      {
        label: 'Determinant & Adjoint ($n \\times n$ Matrix)',
        expr: '$A\\cdot\\text{adj}(A) = |A|I_n$, $|kA| = k^n|A|$, $|\\text{adj}(A)| = |A|^{n-1}$, $\\text{adj}(\\text{adj}(A)) = |A|^{n-2}A$',
      },
      {
        label: 'Repeated Adjoint Power Rule',
        expr: '$|\\text{adj}(\\text{adj}(A))| = |A|^{(n-1)^2}$, $A^{-1} = \\frac{\\text{adj}(A)}{|A|}$ ($|A| \\ne 0$)',
      },
      {
        label: 'Cayley-Hamilton Theorem ($2 \\times 2$)',
        expr: '$A^2 - \\text{tr}(A)\\,A + |A|\\,I = 0$',
      },
      {
        label: 'Cramer’s Rule ($AX = B$)',
        expr: '$\\Delta \\ne 0 \\implies$ unique; $\\Delta = 0$ and any $\\Delta_i \\ne 0 \\implies$ no solution; $\\Delta = \\Delta_1 = \\Delta_2 = \\Delta_3 = 0 \\implies$ infinite or none (verify planes)',
      },
    ],
    examTraps: [
      'Determinant of EVERY odd-order skew-symmetric matrix ($n = 3, 5\\dots$) is ALWAYS zero; for even order, it is a perfect square.',
      'Remember $|\\text{adj}(A)| = |A|^{n-1}$: for a $3\\times 3$ matrix it is $|A|^2$, NOT $|A|^3$!',
    ],
  },
  {
    id: 'fs-math-limits',
    chapterId: 'jee-math-limits',
    subject: 'Mathematics',
    classLevel: '12',
    chapterName: 'Limits, Continuity & Differentiability',
    tracks: ['JEE'],
    highYieldTag: 'High Yield · 2 Qs',
    formulas: [
      {
        label: 'Standard Trigonometric & Exponential Limits',
        expr: '$\\lim_{x\\to 0}\\frac{\\sin x}{x} = \\lim_{x\\to 0}\\frac{\\tan x}{x} = 1$; $\\lim_{x\\to 0}\\frac{1 - \\cos x}{x^2} = \\frac{1}{2}$; $\\lim_{x\\to 0}\\frac{a^x - 1}{x} = \\ln a$',
      },
      {
        label: '$1^\\infty$ Indeterminate Form Shortcut',
        expr: '$\\lim_{x\\to a}[f(x)]^{g(x)} = e^{\\lim_{x\\to a} g(x)\\cdot(f(x) - 1)}$',
      },
      {
        label: 'Essential Maclaurin Expansions ($x \\to 0$)',
        expr: '$\\sin x = x - \\frac{x^3}{6} + \\dots$, $\\cos x = 1 - \\frac{x^2}{2} + \\frac{x^4}{24} - \\dots$, $\\ln(1+x) = x - \\frac{x^2}{2} + \\frac{x^3}{3} - \\dots$, $e^x = 1 + x + \\frac{x^2}{2} + \\dots$',
      },
      {
        label: 'Continuity & Differentiability Conditions',
        expr: 'Continuous: $\\text{LHL} = \\text{RHL} = f(a)$; Differentiable: continuous + $\\text{LHD} = \\text{RHD}$ finite',
      },
      {
        label: 'Derivative of Inverse & Parametric',
        expr: '$(f^{-1})\'(y) = \\frac{1}{f\'(x)}$ ($y = f(x)$); $\\frac{d^2y}{dx^2} = \\frac{d}{dt}\\left(\\frac{dy}{dx}\\right) \\Big/ \\frac{dx}{dt}$',
      },
    ],
    examTraps: [
      'A function $|g(x)|$ is non-differentiable at simple roots of $g(x) = 0$ ($g\'(a) \\ne 0$), but differentiable at repeated roots ($g(x) = (x-a)^2 h(x)$)!',
      'Check if indeterminate form is strictly $0/0$ or $\\infty/\\infty$ before applying L’Hôpital’s rule — never apply it blindly!',
    ],
  },
  {
    id: 'fs-math-aod',
    chapterId: 'jee-math-derivatives',
    subject: 'Mathematics',
    classLevel: '12',
    chapterName: 'Applications of Derivatives',
    tracks: ['JEE'],
    highYieldTag: 'High Yield · 2 Qs',
    formulas: [
      {
        label: 'Monotonicity Criteria',
        expr: 'Strictly increasing: $f\'(x) \\ge 0$ (equality only at discrete points); Strictly decreasing: $f\'(x) \\le 0$ (equality only at discrete points)',
      },
      {
        label: 'Local Extrema Tests',
        expr: 'Critical points: $f\'(c) = 0$ or $f\'(c)$ DNE; First-derivative sign change or $f\'\'(c) < 0$ (max) / $f\'\'(c) > 0$ (min)',
      },
      {
        label: 'Global Extrema on Closed $[a, b]$',
        expr: 'Compare $f(a), f(b)$, and $f(c)$ at all interior critical points $c \\in (a, b)$',
      },
    ],
    examTraps: [
      'Critical points include points where $f\'(x)$ DOES NOT EXIST (sharp corners like $|x|$), NOT just where $f\'(x) = 0$!',
      'Tangents & Normals are omitted from JEE Main rationalized syllabus, but Monotonicity & Maxima/Minima remain super high-weightage!',
    ],
  },
  {
    id: 'fs-math-integrals',
    chapterId: 'jee-math-definite',
    subject: 'Mathematics',
    classLevel: '12',
    chapterName: 'Integrals & Area Under Curves',
    tracks: ['JEE'],
    highYieldTag: 'Highest Weightage · 3-4 Qs',
    formulas: [
      {
        label: 'King’s & Queen’s Properties (Definite Integral)',
        expr: '$\\int_a^b f(x)\\,dx = \\int_a^b f(a+b-x)\\,dx$; $\\int_0^{2a} f(x)\\,dx = 2\\int_0^a f(x)\\,dx$ if $f(2a-x)=f(x)$',
      },
      {
        label: 'Even/Odd & Periodic Integrals',
        expr: '$\\int_{-a}^a f(x)\\,dx = 0$ (odd) or $2\\int_0^a f(x)\\,dx$ (even); If $f$ is periodic with period $T$ ($n \\in \\mathbb{Z}$): $\\int_0^{nT} f(x)\\,dx = n\\int_0^T f(x)\\,dx$',
      },
      {
        label: 'Leibniz Rule (Differentiation Under Integral)',
        expr: '$\\frac{d}{dx}\\int_{g(x)}^{h(x)} f(t)\\,dt = f(h(x))h\'(x) - f(g(x))g\'(x)$',
      },
      {
        label: 'Indefinite Key Forms',
        expr: '$\\int e^x[f(x) + f\'(x)]\\,dx = e^x f(x) + C$; $\\int \\frac{dx}{x^2 + a^2} = \\frac{1}{a}\\tan^{-1}\\frac{x}{a} + C$',
      },
      {
        label: 'Integration by Parts & Wallis’ Formula',
        expr: 'IBP: $\\int u\\,v\\,dx = u\\int v\\,dx - \\int u\'\\left(\\int v\\,dx\\right)dx$; Wallis’: $\\int_0^{\\pi/2} \\sin^n x\\,dx = \\int_0^{\\pi/2} \\cos^n x\\,dx = \\frac{(n-1)(n-3)\\cdots}{n(n-2)\\cdots}\\cdot K$ ($K = \\frac{\\pi}{2}$ if $n$ even, $1$ if $n$ odd)',
      },
      {
        label: 'Standard Area Formulas',
        expr: 'Between $y^2 = 4ax$ & $x^2 = 4by$: $\\frac{16|ab|}{3}$; Parabola $y^2=4ax$ & line $y=mx$: $\\frac{8a^2}{3|m|^3}$; Area of ellipse: $\\pi|ab|$',
      },
    ],
    examTraps: [
      'Always split area integrals where curves cross ($\\int_a^b |f(x) - g(x)|\\,dx$) — area is ALWAYS positive!',
      'Using King’s property $I = \\int_a^b f(a+b-x)\\,dx$ and adding $2I$ solves 70% of JEE trigonometric definite integrals cleanly.',
    ],
  },
  {
    id: 'fs-math-diff-eqn',
    chapterId: 'jee-math-diff-eqn',
    subject: 'Mathematics',
    classLevel: '12',
    chapterName: 'Differential Equations',
    tracks: ['JEE'],
    highYieldTag: 'Guaranteed 1-2 Qs',
    formulas: [
      {
        label: 'Order vs Degree',
        expr: 'Order = highest derivative order; Degree = power of highest-order derivative AFTER clearing radicals & fractions as a polynomial in derivatives',
      },
      {
        label: 'Variable Separable & Homogeneous',
        expr: 'Separable: $f(x)\\,dx + g(y)\\,dy = 0 \\implies \\int f(x)\\,dx + \\int g(y)\\,dy = C$; Homogeneous ($\\frac{dy}{dx} = f(y/x)$): substitute $y = vx \\implies v + x\\frac{dv}{dx} = f(v)$',
      },
      {
        label: 'Linear Differential Equation (Form 1)',
        expr: '$\\frac{dy}{dx} + P(x)y = Q(x) \\implies \\text{IF} = e^{\\int P\\,dx}$, Solution: $y\\cdot(\\text{IF}) = \\int Q\\cdot(\\text{IF})\\,dx + C$',
      },
      {
        label: 'Linear Differential Equation (Form 2 in $x$)',
        expr: '$\\frac{dx}{dy} + P(y)x = Q(y) \\implies \\text{IF} = e^{\\int P\\,dy}$, Solution: $x\\cdot(\\text{IF}) = \\int Q\\cdot(\\text{IF})\\,dy + C$',
      },
      {
        label: 'Bernoulli & Exact Differentials',
        expr: 'Bernoulli: $\\frac{dy}{dx} + Py = Qy^n \\implies$ substitute $v = y^{1-n}$ (linear in $v$); Exact: $d(xy) = x\\,dy + y\\,dx$; $d\\left(\\frac{y}{x}\\right) = \\frac{x\\,dy - y\\,dx}{x^2}$; $d\\left(\\tan^{-1}\\frac{y}{x}\\right) = \\frac{x\\,dy - y\\,dx}{x^2 + y^2}$',
      },
    ],
    examTraps: [
      'Degree is NOT defined if any derivative appears inside transcendental functions like $\\sin(y\')$ or $e^{y\'}$!',
      'Always convert $e^{\\int P\\,dx}$ carefully using $e^{k\\ln g(x)} = [g(x)]^k$ before integrating the RHS.',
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
      {
        label: 'Direction Cosines & Ratios',
        expr: 'DCs $(l,m,n) = (\\cos\\alpha, \\cos\\beta, \\cos\\gamma)$: $l^2+m^2+n^2 = 1$, $\\sin^2\\alpha+\\sin^2\\beta+\\sin^2\\gamma = 2$; DRs $(a,b,c) \\propto (l,m,n) \\implies l = \\frac{\\pm a}{\\sqrt{a^2+b^2+c^2}}$',
      },
      {
        label: 'Dot, Cross & Lagrange Identity',
        expr: '$\\vec{a}\\cdot\\vec{b} = |\\vec{a}||\\vec{b}|\\cos\\theta$; Projection of $\\vec{a}$ on $\\vec{b} = \\frac{\\vec{a}\\cdot\\vec{b}}{|\\vec{b}|}$; $|\\vec{a}\\times\\vec{b}|^2 + (\\vec{a}\\cdot\\vec{b})^2 = |\\vec{a}|^2|\\vec{b}|^2$',
      },
      {
        label: 'Line in 3D & Foot of Perpendicular',
        expr: 'Cartesian: $\\frac{x - x_1}{a} = \\frac{y - y_1}{b} = \\frac{z - z_1}{c} = \\lambda$; General point $(x_1+a\\lambda, y_1+b\\lambda, z_1+c\\lambda)$',
      },
      {
        label: 'Shortest Distance Between Skew Lines',
        expr: '$d = \\left|\\frac{(\\vec{a}_2 - \\vec{a}_1)\\cdot(\\vec{b}_1\\times\\vec{b}_2)}{|\\vec{b}_1\\times\\vec{b}_2|}\\right|$ ($\\vec{b}_1 \\times \\vec{b}_2 \\ne \\vec{0}$; coplanar/intersecting if numerator $= 0$)',
      },
      {
        label: 'Distance Between Parallel Lines',
        expr: '$d = \\frac{|(\\vec{a}_2 - \\vec{a}_1)\\times\\vec{b}|}{|\\vec{b}|}$',
      },
    ],
    examTraps: [
      'Planes in 3D and Scalar/Vector Triple Products are removed from the latest JEE Main syllabus — master Skew Lines, Angle Bisectors, and Foot of Perpendicular.',
      'To find foot of perpendicular $M$ from $P$ to a line, write $M(\\lambda)$ and enforce $\\vec{PM}\\cdot\\vec{b} = 0$.',
    ],
  },
  {
    id: 'fs-math-prob-stats',
    chapterId: 'jee-math-prob-stats',
    subject: 'Mathematics',
    classLevel: '12',
    chapterName: 'Probability & Statistics',
    tracks: ['JEE'],
    highYieldTag: 'High Scoring · 2-3 Qs',
    formulas: [
      {
        label: 'Conditional Probability & Independence',
        expr: '$P(A|B) = \\frac{P(A\\cap B)}{P(B)}$; Independent events: $P(A\\cap B) = P(A)P(B)$',
      },
      {
        label: 'Bayes’ Theorem',
        expr: '$P(E_i|A) = \\frac{P(E_i)P(A|E_i)}{\\sum_j P(E_j)P(A|E_j)}$',
      },
      {
        label: 'Random Variable Mean & Variance',
        expr: 'Mean $\\mu = \\sum x_i p_i$; $\\text{Var}(X) = \\sum x_i^2 p_i - \\mu^2$',
      },
      {
        label: 'Statistics: Mean, Variance & Standard Deviation',
        expr: '$\\sigma^2 = \\frac{1}{n}\\sum (x_i - \\bar{x})^2 = \\frac{1}{n}\\sum x_i^2 - \\bar{x}^2$; $\\text{MD}(\\bar{x}) = \\frac{1}{n}\\sum |x_i - \\bar{x}|$; First $n$ natural numbers: $\\sigma^2 = \\frac{n^2 - 1}{12}$',
      },
      {
        label: 'Scaling & Shifting Effect ($y_i = ax_i + b$)',
        expr: '$\\bar{y} = a\\bar{x} + b$, $\\sigma_y = |a|\\sigma_x$, $\\text{Var}(Y) = a^2\\text{Var}(X)$ (shift $b$ does NOT affect variance!)',
      },
    ],
    examTraps: [
      'Adding/subtracting a constant $b$ to all observations changes the Mean by $+b$, but Variance & SD stay COMPLETELY UNCHANGED!',
      'Mutually exclusive events ($P(A\\cap B)=0$) with non-zero probabilities are NEVER independent!',
    ],
  },
];
