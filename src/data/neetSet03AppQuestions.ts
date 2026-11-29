import { Question } from '../types';

export const NEET_SET_03_APP_QUESTIONS: Question[] = 
[
  {
    "id": "neet-s3-phy-1",
    "track": "NEET",
    "subject": "Physics",
    "chapterId": "neet-set03-1",
    "chapterName": "Units & Measurements",
    "ncertRef": "NCERT 2026-27 (Units & Measurements)",
    "yearTag": "NEET 2020",
    "format": "MCQ",
    "difficulty": "Easy",
    "prompt": "A screw gauge has a pitch of 0.5 mm and there are 50 divisions on its circular scale. The least count of the screw gauge is:",
    "options": [
      "0.01 mm (0.001 cm)",
      "0.001 mm",
      "0.05 mm",
      "0.02 mm"
    ],
    "correctIndex": 0,
    "solutionSteps": [
      "Least Count (LC) = Pitch / (Total number of circular scale divisions).",
      "Given Pitch = 0.5 mm and Divisions = 50.",
      "LC = 0.5 mm / 50 = 0.01 mm = 0.001 cm."
    ],
    "hinglishMentorNote": "Pitch ko total circular divisions se divide karke Least Count 0.01 mm (ya 0.001 cm) milta hai. Isliye Option (A) bilkul sahi hai.",
    "shortcutTrick": "LC = Pitch / N. 0.5 / 50 seedhe 0.01 mm deta hai!"
  },
  {
    "id": "neet-s3-phy-2",
    "track": "NEET",
    "subject": "Physics",
    "chapterId": "neet-set03-2",
    "chapterName": "Dimensions of Constants",
    "ncertRef": "NCERT 2026-27 (Dimensions of Constants)",
    "yearTag": "NEET 2021",
    "format": "MCQ",
    "difficulty": "Moderate",
    "prompt": "The physical dimensions of Planck constant (h) are identical to the dimensions of:",
    "options": [
      "Angular momentum",
      "Linear momentum",
      "Energy",
      "Power"
    ],
    "correctIndex": 0,
    "solutionSteps": [
      "Energy of photon E = h * f => h = E / f. Dimensions of h = [M L^2 T^-2] / [T^-1] = [M L^2 T^-1].",
      "Angular momentum L = r x p = [L] * [M L T^-1] = [M L^2 T^-1].",
      "Both share identical dimensions."
    ],
    "hinglishMentorNote": "Planck constant h aur Angular momentum L dono ki dimension [M L^2 T^-1] hoti hai. Isliye Option (A) bilkul sahi answer hai.",
    "shortcutTrick": "Dimension of h = Dimension of Angular momentum."
  },
  {
    "id": "neet-s3-phy-3",
    "track": "NEET",
    "subject": "Physics",
    "chapterId": "neet-set03-3",
    "chapterName": "Kinematics - Distance vs Displacement",
    "ncertRef": "NCERT 2026-27 (Kinematics - Distance vs Displacement)",
    "yearTag": "NEET 2022",
    "format": "MCQ",
    "difficulty": "Tough",
    "prompt": "For a moving particle, the ratio of distance travelled to the magnitude of displacement is always:",
    "options": [
      "Greater than or equal to 1 (>= 1)",
      "Strictly equal to 1",
      "Less than 1",
      "Zero"
    ],
    "correctIndex": 0,
    "solutionSteps": [
      "Distance is actual path length (scalar), while displacement is shortest straight line distance between initial and final points.",
      "Distance >= |Displacement|, so the ratio is always >= 1 (equal only in rectilinear motion without turning back)."
    ],
    "hinglishMentorNote": "Distance hamesha displacement ke barabar ya usse bada hota hai. Isliye Option (A) bilkul sahi answer hai.",
    "shortcutTrick": "Distance / Displacement >= 1."
  },
  {
    "id": "neet-s3-phy-4",
    "track": "NEET",
    "subject": "Physics",
    "chapterId": "neet-set03-4",
    "chapterName": "Free Fall - Galileo Odd Numbers",
    "ncertRef": "NCERT 2026-27 (Free Fall - Galileo Odd Numbers)",
    "yearTag": "NEET 2023",
    "format": "MCQ",
    "difficulty": "Easy",
    "prompt": "A ball dropped from rest under gravity travels distances h1, h2, and h3 in the first, second, and third seconds of its fall respectively. The ratio h1 : h2 : h3 is:",
    "options": [
      "1 : 3 : 5",
      "1 : 2 : 3",
      "1 : 4 : 9",
      "1 : 1 : 1"
    ],
    "correctIndex": 0,
    "solutionSteps": [
      "Distance fallen in nth second for u = 0 is Sn = (1/2) g (2n - 1).",
      "For n = 1: S1 = 1/2 g (1). For n = 2: S2 = 1/2 g (3). For n = 3: S3 = 1/2 g (5).",
      "Ratio = 1 : 3 : 5 (Galileo law of odd numbers)."
    ],
    "hinglishMentorNote": "Rest se girte waqt consecutive equal time intervals me distances 1:3:5:7 ke ratio me hoti hain. Isliye Option (A) bilkul sahi answer hai.",
    "shortcutTrick": "Galileo odd numbers ratio = 1 : 3 : 5."
  },
  {
    "id": "neet-s3-phy-5",
    "track": "NEET",
    "subject": "Physics",
    "chapterId": "neet-set03-5",
    "chapterName": "Vectors - Dot vs Cross Product",
    "ncertRef": "NCERT 2026-27 (Vectors - Dot vs Cross Product)",
    "yearTag": "NEET 2021",
    "format": "MCQ",
    "difficulty": "Moderate",
    "prompt": "If for two vectors A and B, the scalar product A . B is equal to the magnitude of the vector product |A x B|, the angle theta between A and B is:",
    "options": [
      "45 deg (pi / 4 rad)",
      "90 deg",
      "60 deg",
      "30 deg"
    ],
    "correctIndex": 0,
    "solutionSteps": [
      "A . B = A B cos(theta). |A x B| = A B sin(theta).",
      "A B cos(theta) = A B sin(theta) => tan(theta) = 1 => theta = 45 deg."
    ],
    "hinglishMentorNote": "Dot product aur cross product magnitude tabhi equal hote hain jab angle 45 deg ho. Isliye Option (A) bilkul sahi answer hai.",
    "shortcutTrick": "sin(theta) = cos(theta) => theta = 45 deg."
  },
  {
    "id": "neet-s3-phy-6",
    "track": "NEET",
    "subject": "Physics",
    "chapterId": "neet-set03-6",
    "chapterName": "Projectile Motion - Trajectory",
    "ncertRef": "NCERT 2026-27 (Projectile Motion - Trajectory)",
    "yearTag": "NEET 2024",
    "format": "MCQ",
    "difficulty": "Tough",
    "prompt": "The equation of trajectory of a projectile is y = sqrt(3) x - (g x^2) / 2. The angle of projection with the horizontal is:",
    "options": [
      "60 deg",
      "30 deg",
      "45 deg",
      "90 deg"
    ],
    "correctIndex": 0,
    "solutionSteps": [
      "Standard trajectory equation: y = x tan(theta) - (g x^2) / (2 u^2 cos^2 theta).",
      "Comparing coefficient of x: tan(theta) = sqrt(3) => theta = 60 deg."
    ],
    "hinglishMentorNote": "Trajectory equation me x ka coefficient tan(theta) ke barabar hota hai. Isliye Option (A) bilkul sahi answer hai.",
    "shortcutTrick": "tan(theta) = sqrt(3) => theta = 60 deg."
  },
  {
    "id": "neet-s3-phy-7",
    "track": "NEET",
    "subject": "Physics",
    "chapterId": "neet-set03-7",
    "chapterName": "Laws of Motion - Impulse",
    "ncertRef": "NCERT 2026-27 (Laws of Motion - Impulse)",
    "yearTag": "NEET 2020",
    "format": "MCQ",
    "difficulty": "Easy",
    "prompt": "A cricket ball of mass 150 g moving at 20 m/s is caught by a fielder who brings it to rest in 0.1 s. The average impulse force exerted on the player hands is:",
    "options": [
      "30 N",
      "15 N",
      "300 N",
      "3 N"
    ],
    "correctIndex": 0,
    "solutionSteps": [
      "Change in momentum delta p = m (v - u) = 0.15 kg * (0 - 20) = - 3 N s.",
      "Impulse force F_avg = |delta p| / delta t = 3 / 0.1 = 30 N."
    ],
    "hinglishMentorNote": "Impulse = Change in momentum. Mass ko kg me convert karna mat bhoolna (150 g = 0.15 kg). Isliye Option (A) bilkul sahi answer hai.",
    "shortcutTrick": "F = m * delta v / delta t = 0.15 * 20 / 0.1 = 30 N."
  },
  {
    "id": "neet-s3-phy-8",
    "track": "NEET",
    "subject": "Physics",
    "chapterId": "neet-set03-8",
    "chapterName": "Friction - Lawn Mower",
    "ncertRef": "NCERT 2026-27 (Friction - Lawn Mower)",
    "yearTag": "NEET 2022",
    "format": "MCQ",
    "difficulty": "Moderate",
    "prompt": "Pulling a lawn mower is easier than pushing it on a level ground because:",
    "options": [
      "Pulling has an upward vertical force component that decreases normal reaction and friction",
      "Friction disappears while pulling",
      "Pulling increases the mass of the mower",
      "Pushing decreases normal reaction"
    ],
    "correctIndex": 0,
    "solutionSteps": [
      "When pulling at angle theta, the vertical component F sin(theta) acts upwards, making normal reaction N = m g - F sin(theta) (friction reduces).",
      "When pushing, F sin(theta) acts downwards, making N = m g + F sin(theta) (friction increases)."
    ],
    "hinglishMentorNote": "Pulling me normal force ghata hai, isliye friction kam hota hai. Isliye Option (A) bilkul sahi answer hai.",
    "shortcutTrick": "Pulling reduces normal reaction N = mg - F sin(theta)."
  },
  {
    "id": "neet-s3-phy-9",
    "track": "NEET",
    "subject": "Physics",
    "chapterId": "neet-set03-9",
    "chapterName": "Work - Conservative Forces",
    "ncertRef": "NCERT 2026-27 (Work - Conservative Forces)",
    "yearTag": "NEET 2021",
    "format": "MCQ",
    "difficulty": "Tough",
    "prompt": "Which of the following is a fundamental characteristic of a conservative force field (like gravity or electrostatics)?",
    "options": [
      "Work done around any closed loop is strictly zero",
      "Work done depends on the path taken",
      "Frictional force is an example",
      "Mechanical energy is never conserved"
    ],
    "correctIndex": 0,
    "solutionSteps": [
      "For any conservative force field (like gravity or electrostatics), the work done around any closed loop is strictly zero.",
      "Work done by a conservative force depends solely on initial and final positions, making it completely independent of the path taken."
    ],
    "hinglishMentorNote": "Conservative force ka sabse basic rule hai ki closed path mein net work zero hota hai. Isliye Option (A) bilkul sahi hai.",
    "shortcutTrick": "Conservative force = Closed loop work strictly zero and path-independent!"
  },
  {
    "id": "neet-s3-phy-10",
    "track": "NEET",
    "subject": "Physics",
    "chapterId": "neet-set03-10",
    "chapterName": "Vertical Circular Motion",
    "ncertRef": "NCERT 2026-27 (Vertical Circular Motion)",
    "yearTag": "NEET 2023",
    "format": "MCQ",
    "difficulty": "Easy",
    "prompt": "A stone of mass m tied to a string of length L is whirled in a vertical circle. The minimum speed required at the lowest point so that it can complete the vertical loop is:",
    "options": [
      "sqrt(5 g L)",
      "sqrt(g L)",
      "sqrt(3 g L)",
      "sqrt(2 g L)"
    ],
    "correctIndex": 0,
    "solutionSteps": [
      "At highest point, minimum speed for non-zero tension is v_top = sqrt(g L).",
      "By conservation of energy: (1/2) m v_bottom^2 = (1/2) m v_top^2 + m g (2L).",
      "v_bottom^2 = g L + 4 g L = 5 g L => v_bottom = sqrt(5 g L)."
    ],
    "hinglishMentorNote": "Vertical circle complete karne ke liye bottom speed kam se kam sqrt(5 g L) honi chahiye. Isliye Option (A) bilkul sahi answer hai.",
    "shortcutTrick": "Lowest point critical speed = sqrt(5 g L)."
  },
  {
    "id": "neet-s3-phy-11",
    "track": "NEET",
    "subject": "Physics",
    "chapterId": "neet-set03-11",
    "chapterName": "Vertical Circle Tension",
    "ncertRef": "NCERT 2026-27 (Vertical Circle Tension)",
    "yearTag": "NEET 2024",
    "format": "MCQ",
    "difficulty": "Moderate",
    "prompt": "In a vertical circle of radius R, the difference between the string tension at the lowest point and at the highest point (T_lowest - T_highest) is:",
    "options": [
      "6 m g",
      "3 m g",
      "2 m g",
      "4 m g"
    ],
    "correctIndex": 0,
    "solutionSteps": [
      "At bottom: T_low - m g = m v_low^2 / R => T_low = m g + m v_low^2 / R.",
      "At top: T_high + m g = m v_high^2 / R => T_high = m v_high^2 / R - m g.",
      "Using energy conservation v_low^2 - v_high^2 = 4 g R, the difference T_low - T_high = 6 m g."
    ],
    "hinglishMentorNote": "Vertical circle me bottom aur top ke tension ka difference hamesha 6 mg hota hai. Isliye Option (A) bilkul sahi answer hai.",
    "shortcutTrick": "T_bottom - T_top = 6 m g."
  },
  {
    "id": "neet-s3-phy-12",
    "track": "NEET",
    "subject": "Physics",
    "chapterId": "neet-set03-12",
    "chapterName": "Parallel Axis Theorem",
    "ncertRef": "NCERT 2026-27 (Parallel Axis Theorem)",
    "yearTag": "NEET 2022",
    "format": "MCQ",
    "difficulty": "Tough",
    "prompt": "According to the theorem of parallel axes, the moment of inertia I of a body of mass M about an axis at distance d from parallel centre of mass axis is:",
    "options": [
      "I = I_cm + M d^2",
      "I = I_cm - M d^2",
      "I = I_cm + M d",
      "I = I_cm / (M d^2)"
    ],
    "correctIndex": 0,
    "solutionSteps": [
      "According to the theorem of parallel axes, the moment of inertia about any axis equals the moment of inertia about a parallel axis passing through the centre of mass plus M d^2.",
      "Formula: I = I_cm + M d^2, where M is the total mass and d is the perpendicular distance between the two parallel axes."
    ],
    "hinglishMentorNote": "Theorem of parallel axes ke anusar kisi bhi parallel axis ke about MOI, I_cm mein M d^2 add karke milta hai. Isliye Option (A) bilkul sahi hai.",
    "shortcutTrick": "I = I_cm + M d^2 (axis door jane par MOI humesha badhta hai)."
  },
  {
    "id": "neet-s3-phy-13",
    "track": "NEET",
    "subject": "Physics",
    "chapterId": "neet-set03-13",
    "chapterName": "Rolling Velocities Comparison",
    "ncertRef": "NCERT 2026-27 (Rolling Velocities Comparison)",
    "yearTag": "NEET 2023",
    "format": "MCQ",
    "difficulty": "Easy",
    "prompt": "A ring, a solid disc, and a solid sphere of identical mass and radius roll down an inclined plane from the same height without slipping. The object that reaches the bottom first with the highest linear velocity is the:",
    "options": [
      "Solid sphere (v = sqrt(10/7 g h))",
      "Solid disc (v = sqrt(4/3 g h))",
      "Ring (v = sqrt(g h))",
      "All reach simultaneously"
    ],
    "correctIndex": 0,
    "solutionSteps": [
      "Linear velocity in pure rolling: v = sqrt(2 g h / (1 + k^2/R^2)).",
      "k^2/R^2 values: Solid sphere = 2/5 (0.4), Disc = 1/2 (0.5), Ring = 1 (1.0).",
      "Smallest k^2/R^2 gives maximum velocity: Solid sphere reaches first with v = sqrt(10/7 g h)."
    ],
    "hinglishMentorNote": "Jiska k^2/R^2 sabse chota hoga, wo sabse tezi se niche pahuchega (Solid sphere = 0.4). Isliye Option (A) bilkul sahi answer hai.",
    "shortcutTrick": "Solid sphere has lowest inertia ratio (2/5) => reaches first."
  },
  {
    "id": "neet-s3-phy-14",
    "track": "NEET",
    "subject": "Physics",
    "chapterId": "neet-set03-14",
    "chapterName": "Gravity Inside Earth",
    "ncertRef": "NCERT 2026-27 (Gravity Inside Earth)",
    "yearTag": "NEET 2024",
    "format": "MCQ",
    "difficulty": "Moderate",
    "prompt": "Assuming Earth to be a uniform solid sphere of radius R, the variation of acceleration due to gravity g with distance r from the centre for r < R is:",
    "options": [
      "Directly proportional to r (g proportional to r)",
      "Inversely proportional to r^2",
      "Inversely proportional to r",
      "Independent of r"
    ],
    "correctIndex": 0,
    "solutionSteps": [
      "Inside uniform sphere (r < R), mass enclosed M_in = M * (r/R)^3.",
      "g(r) = G M_in / r^2 = G (M r^3 / R^3) / r^2 = (G M / R^3) * r.",
      "Hence g is directly proportional to distance r from centre, reaching zero at centre."
    ],
    "hinglishMentorNote": "Earth ke andar gravity linearly increase karti hai centre se surface tak (g proportional to r). Isliye Option (A) bilkul sahi answer hai.",
    "shortcutTrick": "Inside earth: g proportional to r."
  },
  {
    "id": "neet-s3-phy-15",
    "track": "NEET",
    "subject": "Physics",
    "chapterId": "neet-set03-15",
    "chapterName": "Escape vs Orbital Velocity",
    "ncertRef": "NCERT 2026-27 (Escape vs Orbital Velocity)",
    "yearTag": "NEET 2021",
    "format": "MCQ",
    "difficulty": "Tough",
    "prompt": "The relation between escape velocity (ve) from the surface of a planet and the orbital speed (vo) of a satellite orbiting close to the surface is:",
    "options": [
      "ve = sqrt(2) * vo",
      "ve = vo / sqrt(2)",
      "ve = 2 vo",
      "ve = vo"
    ],
    "correctIndex": 0,
    "solutionSteps": [
      "Orbital speed near surface: vo = sqrt(G M / R).",
      "Escape speed: ve = sqrt(2 G M / R).",
      "Dividing gives ve / vo = sqrt(2) => ve = sqrt(2) * vo."
    ],
    "hinglishMentorNote": "Escape speed orbital speed se sqrt(2) guna (~1.414) badi hoti hai. Isliye Option (A) bilkul sahi answer hai.",
    "shortcutTrick": "ve = sqrt(2) * vo."
  },
  {
    "id": "neet-s3-phy-16",
    "track": "NEET",
    "subject": "Physics",
    "chapterId": "neet-set03-16",
    "chapterName": "Elastic Strain Energy",
    "ncertRef": "NCERT 2026-27 (Elastic Strain Energy)",
    "yearTag": "NEET 2023",
    "format": "MCQ",
    "difficulty": "Easy",
    "prompt": "A wire of length L and cross-sectional area A is stretched by an elongation delta L by force F. The elastic potential energy stored per unit volume of the wire is:",
    "options": [
      "(1/2) * Stress * Strain",
      "Stress * Strain",
      "(1/2) * Stress / Strain",
      "Stress * (Strain)^2"
    ],
    "correctIndex": 0,
    "solutionSteps": [
      "Total strain energy U = (1/2) * F * delta L.",
      "Energy density u = U / Volume = (1/2) * (F / A) * (delta L / L) = (1/2) * Stress * Strain."
    ],
    "hinglishMentorNote": "Energy per unit volume = 1/2 * stress * strain = 1/2 * Y * (strain)^2. Isliye Option (A) bilkul sahi answer hai.",
    "shortcutTrick": "Energy density = 1/2 * Stress * Strain."
  },
  {
    "id": "neet-s3-phy-17",
    "track": "NEET",
    "subject": "Physics",
    "chapterId": "neet-set03-17",
    "chapterName": "Fluids - Torricelli Law",
    "ncertRef": "NCERT 2026-27 (Fluids - Torricelli Law)",
    "yearTag": "NEET 2020",
    "format": "MCQ",
    "difficulty": "Moderate",
    "prompt": "An open water tank has a small orifice at depth h below the free water surface. The speed of efflux of water through the orifice is:",
    "options": [
      "sqrt(2 g h)",
      "2 g h",
      "sqrt(g h)",
      "sqrt(g h / 2)"
    ],
    "correctIndex": 0,
    "solutionSteps": [
      "By applying Bernoulli equation between free surface (P = P_atm, v ~ 0) and orifice (P = P_atm):",
      "P_atm + rho g h = P_atm + (1/2) rho v^2 => v = sqrt(2 g h) (Torricelli's Law)."
    ],
    "hinglishMentorNote": "Efflux speed freely falling body ke barabar hoti hai: v = sqrt(2 g h). Isliye Option (A) bilkul sahi answer hai.",
    "shortcutTrick": "Torricelli speed = sqrt(2 g h)."
  },
  {
    "id": "neet-s3-phy-18",
    "track": "NEET",
    "subject": "Physics",
    "chapterId": "neet-set03-18",
    "chapterName": "Fluids - Reynolds Number",
    "ncertRef": "NCERT 2026-27 (Fluids - Reynolds Number)",
    "yearTag": "NEET 2024",
    "format": "MCQ",
    "difficulty": "Tough",
    "prompt": "Reynolds number Re for a fluid flowing through a pipe determines whether flow is streamline or turbulent. The flow remains laminar when:",
    "options": [
      "Re < 1000",
      "Re > 2000",
      "Re > 5000",
      "Re = 10000"
    ],
    "correctIndex": 0,
    "solutionSteps": [
      "For Re < 1000, flow is steady and laminar.",
      "For Re between 1000 and 2000, flow is unsteady/transitional.",
      "For Re > 2000, flow becomes turbulent."
    ],
    "hinglishMentorNote": "Re < 1000 par flow laminar hota hai, Re > 2000 par turbulent. Isliye Option (A) bilkul sahi answer hai.",
    "shortcutTrick": "Laminar flow: Re < 1000."
  },
  {
    "id": "neet-s3-phy-19",
    "track": "NEET",
    "subject": "Physics",
    "chapterId": "neet-set03-19",
    "chapterName": "Thermal Physics - Latent Heat Burns",
    "ncertRef": "NCERT 2026-27 (Thermal Physics - Latent Heat Burns)",
    "yearTag": "NEET 2021",
    "format": "MCQ",
    "difficulty": "Easy",
    "prompt": "Burns caused by steam at 100 deg C are significantly more severe than burns caused by boiling water at 100 deg C because steam possesses:",
    "options": [
      "Extra latent heat of vaporization (540 cal/g or 2260 kJ/kg)",
      "Higher temperature than water",
      "Higher density than water",
      "Greater chemical reactivity"
    ],
    "correctIndex": 0,
    "solutionSteps": [
      "Boiling water at 100 deg C absorbs latent heat of vaporization (approximately 540 cal/g or 2260 kJ/kg) to turn into steam at 100 deg C.",
      "When steam touches skin, it releases this massive amount of latent heat upon condensing, causing much deeper and more severe burns than water at the same temperature."
    ],
    "hinglishMentorNote": "Steam ke paas 100 deg C par 540 cal/g ki extra latent heat of vaporization hoti hai jo condense hone par skin ko transfer hoti hai. Isliye Option (A) bilkul sahi hai.",
    "shortcutTrick": "Steam at 100 deg C carries 540 cal/g extra latent heat compared to water!"
  },
  {
    "id": "neet-s3-phy-20",
    "track": "NEET",
    "subject": "Physics",
    "chapterId": "neet-set03-20",
    "chapterName": "Thermodynamics - Cyclic Work",
    "ncertRef": "NCERT 2026-27 (Thermodynamics - Cyclic Work)",
    "yearTag": "NEET 2023",
    "format": "MCQ",
    "difficulty": "Moderate",
    "prompt": "The net work done during one complete cycle in an indicator (P-V) diagram is represented by:",
    "options": [
      "The area enclosed by the closed P-V cycle loop",
      "The slope of the curve",
      "The total volume under the loop",
      "Zero always"
    ],
    "correctIndex": 0,
    "solutionSteps": [
      "Work done during any thermodynamic process is given by the integral of P dV.",
      "For a complete closed cycle on an indicator (P-V) diagram, the net work done equals the area enclosed by the cycle loop.",
      "Clockwise cycles yield positive net work done by the gas, while anticlockwise cycles yield negative work."
    ],
    "hinglishMentorNote": "P-V diagram mein closed cycle ke andar ka enclosed area hi net work done represent karta hai. Isliye Option (A) bilkul sahi hai.",
    "shortcutTrick": "Enclosed area of P-V loop = Net work done!"
  },
  {
    "id": "neet-s3-phy-21",
    "track": "NEET",
    "subject": "Physics",
    "chapterId": "neet-set03-21",
    "chapterName": "Adiabatic Process Equation",
    "ncertRef": "NCERT 2026-27 (Adiabatic Process Equation)",
    "yearTag": "NEET 2020",
    "format": "MCQ",
    "difficulty": "Tough",
    "prompt": "During a quasi-static adiabatic process of an ideal gas, the relation connecting temperature T and volume V is:",
    "options": [
      "T * V^(gamma - 1) = constant",
      "T * V^gamma = constant",
      "T / V^(gamma - 1) = constant",
      "T^gamma * V = constant"
    ],
    "correctIndex": 0,
    "solutionSteps": [
      "For a quasi-static reversible adiabatic process of an ideal gas, P * V^gamma = constant.",
      "From ideal gas law, P = n R T / V. Substituting P gives (n R T / V) * V^gamma = constant.",
      "Simplifying gives T * V^(gamma - 1) = constant."
    ],
    "hinglishMentorNote": "Adiabatic process mein P V^gamma = constant se ideal gas equation put karke T V^(gamma - 1) = constant milta hai. Isliye Option (A) bilkul sahi hai.",
    "shortcutTrick": "Adiabatic trio: P V^gamma, T V^(gamma - 1), and T^gamma P^(1 - gamma) = constant."
  },
  {
    "id": "neet-s3-phy-22",
    "track": "NEET",
    "subject": "Physics",
    "chapterId": "neet-set03-22",
    "chapterName": "KTG - Internal Energy of Gas",
    "ncertRef": "NCERT 2026-27 (KTG - Internal Energy of Gas)",
    "yearTag": "NEET 2022",
    "format": "MCQ",
    "difficulty": "Easy",
    "prompt": "The total translational kinetic energy of 1 mole of any ideal monoatomic gas at absolute temperature T is:",
    "options": [
      "(3/2) R T",
      "(1/2) R T",
      "(5/2) R T",
      "3 R T"
    ],
    "correctIndex": 0,
    "solutionSteps": [
      "Monoatomic gas has f = 3 translational degrees of freedom.",
      "By equipartition of energy, internal energy U = (f / 2) n R T = (3/2) * 1 * R T = (3/2) R T."
    ],
    "hinglishMentorNote": "1 mole monoatomic gas ki translational KE = 3/2 R T hoti hai. Isliye Option (A) bilkul sahi answer hai.",
    "shortcutTrick": "Monoatomic KE = 3/2 R T."
  },
  {
    "id": "neet-s3-phy-23",
    "track": "NEET",
    "subject": "Physics",
    "chapterId": "neet-set03-23",
    "chapterName": "Springs in Parallel",
    "ncertRef": "NCERT 2026-27 (Springs in Parallel)",
    "yearTag": "NEET 2024",
    "format": "MCQ",
    "difficulty": "Moderate",
    "prompt": "Two springs of spring constants k1 and k2 are connected in parallel. The effective spring constant k_eq of the combination is:",
    "options": [
      "k1 + k2",
      "(k1 * k2) / (k1 + k2)",
      "k1 - k2",
      "sqrt(k1 * k2)"
    ],
    "correctIndex": 0,
    "solutionSteps": [
      "In parallel, both springs undergo identical displacement x. Restoring forces add up: F = F1 + F2 = k1 x + k2 x = (k1 + k2) x.",
      "Hence k_eq = k1 + k2."
    ],
    "hinglishMentorNote": "Springs parallel me capacitors jaise add hote hain: k_eq = k1 + k2. Isliye Option (A) bilkul sahi answer hai.",
    "shortcutTrick": "Parallel springs: k_eq = k1 + k2."
  },
  {
    "id": "neet-s3-phy-24",
    "track": "NEET",
    "subject": "Physics",
    "chapterId": "neet-set03-24",
    "chapterName": "Standing Waves Nodes",
    "ncertRef": "NCERT 2026-27 (Standing Waves Nodes)",
    "yearTag": "NEET 2021",
    "format": "MCQ",
    "difficulty": "Tough",
    "prompt": "In a standing acoustic wave, the distance between any consecutive node and its adjacent antinode is:",
    "options": [
      "lambda / 4",
      "lambda / 2",
      "lambda",
      "2 lambda"
    ],
    "correctIndex": 0,
    "solutionSteps": [
      "Distance between two consecutive nodes or two consecutive antinodes is lambda / 2.",
      "Distance between a node and adjacent antinode is half of that: (lambda / 2) / 2 = lambda / 4."
    ],
    "hinglishMentorNote": "Node se Node = lambda/2; Node se Antinode = lambda/4. Isliye Option (A) bilkul sahi answer hai.",
    "shortcutTrick": "Node to antinode = lambda / 4."
  },
  {
    "id": "neet-s3-phy-25",
    "track": "NEET",
    "subject": "Physics",
    "chapterId": "neet-set03-25",
    "chapterName": "Speed of Sound - Laplace Correction",
    "ncertRef": "NCERT 2026-27 (Speed of Sound - Laplace Correction)",
    "yearTag": "NEET 2022",
    "format": "MCQ",
    "difficulty": "Easy",
    "prompt": "According to Laplace correction, sound propagation in an ideal gas is an adiabatic process, and the speed of sound is given by:",
    "options": [
      "sqrt(gamma * P / rho)",
      "sqrt(P / rho)",
      "sqrt(gamma * rho / P)",
      "gamma * P / rho"
    ],
    "correctIndex": 0,
    "solutionSteps": [
      "Laplace argued that compressions and rarefactions happen so rapidly that heat exchange is zero (adiabatic).",
      "Bulk modulus B = gamma * P, giving v = sqrt(B / rho) = sqrt(gamma P / rho)."
    ],
    "hinglishMentorNote": "Newton ne isothermal maana tha (sqrt(P/rho)), Laplace ne adiabatic correct kiya (sqrt(gamma P/rho)). Isliye Option (A) bilkul sahi answer hai.",
    "shortcutTrick": "v = sqrt(gamma P / rho)."
  },
  {
    "id": "neet-s3-phy-26",
    "track": "NEET",
    "subject": "Physics",
    "chapterId": "neet-set03-26",
    "chapterName": "Electrostatics - Infinite Plane Sheet",
    "ncertRef": "NCERT 2026-27 (Electrostatics - Infinite Plane Sheet)",
    "yearTag": "NEET 2023",
    "format": "MCQ",
    "difficulty": "Moderate",
    "prompt": "The magnitude of electric field E produced by an infinite thin non-conducting plane sheet of uniform surface charge density sigma at distance r from the sheet is:",
    "options": [
      "sigma / (2 e0), independent of distance r",
      "sigma / e0",
      "sigma / (4 pi e0 r)",
      "sigma r / (2 e0)"
    ],
    "correctIndex": 0,
    "solutionSteps": [
      "By constructing a cylindrical Gaussian pillbox piercing the sheet: 2 E A = sigma A / e0 => E = sigma / (2 e0).",
      "Notice that r does not appear in formula; field is uniform everywhere."
    ],
    "hinglishMentorNote": "Infinite sheet ka electric field distance r par depend nahi karta (sigma / 2 e0). Isliye Option (A) bilkul sahi answer hai.",
    "shortcutTrick": "E = sigma / (2 e0) (independent of r)."
  },
  {
    "id": "neet-s3-phy-27",
    "track": "NEET",
    "subject": "Physics",
    "chapterId": "neet-set03-27",
    "chapterName": "Potential Difference in Uniform Field",
    "ncertRef": "NCERT 2026-27 (Potential Difference in Uniform Field)",
    "yearTag": "NEET 2024",
    "format": "MCQ",
    "difficulty": "Tough",
    "prompt": "In a uniform electric field E directed along the +x axis, two points A and B are located at x = 2 m and x = 5 m on the x-axis. The potential difference (VB - VA) is:",
    "options": [
      "- 3 E",
      "+ 3 E",
      "- 5 E",
      "+ 2 E"
    ],
    "correctIndex": 0,
    "solutionSteps": [
      "Relation between field and potential: delta V = - E * delta x.",
      "VB - VA = - E (xB - xA) = - E (5 - 2) = - 3 E."
    ],
    "hinglishMentorNote": "Electric field ki direction me potential hamesha decrease karta hai. Isliye Option (A) bilkul sahi answer hai.",
    "shortcutTrick": "VB - VA = - E * d = - 3 E."
  },
  {
    "id": "neet-s3-phy-28",
    "track": "NEET",
    "subject": "Physics",
    "chapterId": "neet-set03-28",
    "chapterName": "Capacitors in Series",
    "ncertRef": "NCERT 2026-27 (Capacitors in Series)",
    "yearTag": "NEET 2021",
    "format": "MCQ",
    "difficulty": "Easy",
    "prompt": "Three identical capacitors each of capacitance C are connected in series across a battery of voltage V. The equivalent capacitance of the combination is:",
    "options": [
      "C / 3",
      "3 C",
      "C / 9",
      "9 C"
    ],
    "correctIndex": 0,
    "solutionSteps": [
      "For capacitors connected in series: 1 / C_eq = 1 / C1 + 1 / C2 + 1 / C3.",
      "Since all three capacitors are identical: 1 / C_eq = 1 / C + 1 / C + 1 / C = 3 / C.",
      "Taking reciprocal: C_eq = C / 3."
    ],
    "hinglishMentorNote": "Series combination mein capacitors ka equivalent capacitance kam ho jata hai, 3 identical capacitors ke liye C/3 hoga. Isliye Option (A) bilkul sahi hai.",
    "shortcutTrick": "n identical capacitors in series: C_eq = C / n!"
  },
  {
    "id": "neet-s3-phy-29",
    "track": "NEET",
    "subject": "Physics",
    "chapterId": "neet-set03-29",
    "chapterName": "Ohm Law - Vector Form",
    "ncertRef": "NCERT 2026-27 (Ohm Law - Vector Form)",
    "yearTag": "NEET 2022",
    "format": "MCQ",
    "difficulty": "Moderate",
    "prompt": "The microscopic (vector) form of Ohm law relating current density J, electric conductivity sigma, and electric field E is:",
    "options": [
      "J = sigma * E",
      "J = E / sigma",
      "E = sigma * J",
      "J = sigma / E"
    ],
    "correctIndex": 0,
    "solutionSteps": [
      "Current I = n A e vd. Drift velocity vd = e E tau / m.",
      "J = I / A = (n e^2 tau / m) * E = sigma * E."
    ],
    "hinglishMentorNote": "Microscopic Ohm law: J = sigma * E. Isliye Option (A) bilkul sahi answer hai.",
    "shortcutTrick": "J = sigma * E."
  },
  {
    "id": "neet-s3-phy-30",
    "track": "NEET",
    "subject": "Physics",
    "chapterId": "neet-set03-30",
    "chapterName": "Maximum Power Transfer",
    "ncertRef": "NCERT 2026-27 (Maximum Power Transfer)",
    "yearTag": "NEET 2023",
    "format": "MCQ",
    "difficulty": "Tough",
    "prompt": "A battery of emf E and internal resistance r is connected to a variable external resistor R. The power dissipated in R is maximum when:",
    "options": [
      "R = r",
      "R = 2 r",
      "R = r / 2",
      "R = 0"
    ],
    "correctIndex": 0,
    "solutionSteps": [
      "Power P = I^2 R = [E / (R + r)]^2 * R.",
      "Differentiating dP/dR = 0 yields R = r (Maximum Power Transfer Theorem).",
      "P_max = E^2 / (4r)."
    ],
    "hinglishMentorNote": "Maximum power tab transfer hoti hai jab external resistance internal ke barabar ho (R = r). Isliye Option (A) bilkul sahi answer hai.",
    "shortcutTrick": "P_max condition: R = r."
  },
  {
    "id": "neet-s3-phy-31",
    "track": "NEET",
    "subject": "Physics",
    "chapterId": "neet-set03-31",
    "chapterName": "Magnetic Field of Straight Wire",
    "ncertRef": "NCERT 2026-27 (Magnetic Field of Straight Wire)",
    "yearTag": "NEET 2020",
    "format": "MCQ",
    "difficulty": "Easy",
    "prompt": "The magnetic field B at a perpendicular distance r from an infinitely long straight wire carrying electric current I is:",
    "options": [
      "u0 I / (2 pi r)",
      "u0 I / (4 pi r)",
      "u0 I / (2 r)",
      "u0 I r / (2 pi)"
    ],
    "correctIndex": 0,
    "solutionSteps": [
      "By Ampere's circuital law: integral B . dl = u0 * I_enclosed along a circular path of radius r.",
      "B * (2 * pi * r) = u0 * I.",
      "Solving for B: B = u0 * I / (2 * pi * r)."
    ],
    "hinglishMentorNote": "Ampere law se infinitely long straight current carrying wire ke liye field B = u0 I / (2 pi r) aati hai. Isliye Option (A) bilkul sahi hai.",
    "shortcutTrick": "Straight infinite wire: B = u0 I / (2 pi r); Circular loop centre: B = u0 I / (2 r)."
  },
  {
    "id": "neet-s3-phy-32",
    "track": "NEET",
    "subject": "Physics",
    "chapterId": "neet-set03-32",
    "chapterName": "Helical Motion Pitch",
    "ncertRef": "NCERT 2026-27 (Helical Motion Pitch)",
    "yearTag": "NEET 2024",
    "format": "MCQ",
    "difficulty": "Moderate",
    "prompt": "A charged particle enters a uniform magnetic field B with velocity v at an angle theta with the field lines. The pitch of the resulting helical path is:",
    "options": [
      "(2 pi m v cos theta) / (q B)",
      "(2 pi m v sin theta) / (q B)",
      "(pi m v) / (q B)",
      "(2 pi m v) / (q B)"
    ],
    "correctIndex": 0,
    "solutionSteps": [
      "Time period of circular orbit T = 2 pi m / (q B).",
      "Pitch is distance moved along field per period: pitch = v_parallel * T = (v cos theta) * (2 pi m / (q B))."
    ],
    "hinglishMentorNote": "Pitch = v_parallel * Time period = (v cos theta) * (2 pi m / q B). Isliye Option (A) bilkul sahi answer hai.",
    "shortcutTrick": "Pitch = (2 pi m v cos theta) / (q B)."
  },
  {
    "id": "neet-s3-phy-33",
    "track": "NEET",
    "subject": "Physics",
    "chapterId": "neet-set03-33",
    "chapterName": "Curie Law of Paramagnetism",
    "ncertRef": "NCERT 2026-27 (Curie Law of Paramagnetism)",
    "yearTag": "NEET 2022",
    "format": "MCQ",
    "difficulty": "Tough",
    "prompt": "According to Curie law, the magnetic susceptibility chi of a paramagnetic material varies with absolute temperature T as:",
    "options": [
      "chi is inversely proportional to T (chi proportional to 1/T)",
      "chi is directly proportional to T",
      "chi is independent of T",
      "chi is inversely proportional to T^2"
    ],
    "correctIndex": 0,
    "solutionSteps": [
      "Curie law states: chi = C / T, where C is Curie constant.",
      "Thermal agitation randomizes atomic magnetic dipoles at higher temperatures, reducing susceptibility."
    ],
    "hinglishMentorNote": "Paramagnetic susceptibility temperature ke inversely proportional hoti hai: chi = C / T. Isliye Option (A) bilkul sahi answer hai.",
    "shortcutTrick": "Paramagnet: chi proportional to 1/T."
  },
  {
    "id": "neet-s3-phy-34",
    "track": "NEET",
    "subject": "Physics",
    "chapterId": "neet-set03-34",
    "chapterName": "Motional EMF",
    "ncertRef": "NCERT 2026-27 (Motional EMF)",
    "yearTag": "NEET 2021",
    "format": "MCQ",
    "difficulty": "Easy",
    "prompt": "A conducting straight rod of length L moves with constant velocity v perpendicular to a uniform magnetic field B. The induced motional emf across its ends is:",
    "options": [
      "B v L",
      "(1/2) B v L",
      "B v^2 L",
      "Zero"
    ],
    "correctIndex": 0,
    "solutionSteps": [
      "Lorentz force on free electrons q (v x B) separates charges until electric force balances magnetic force: q E = q v B => E = v B.",
      "Emf e = E * L = B v L."
    ],
    "hinglishMentorNote": "Motional emf ka standard formula: e = B v L. Isliye Option (A) bilkul sahi answer hai.",
    "shortcutTrick": "e = B v L."
  },
  {
    "id": "neet-s3-phy-35",
    "track": "NEET",
    "subject": "Physics",
    "chapterId": "neet-set03-35",
    "chapterName": "Resonance Q-Factor",
    "ncertRef": "NCERT 2026-27 (Resonance Q-Factor)",
    "yearTag": "NEET 2023",
    "format": "MCQ",
    "difficulty": "Moderate",
    "prompt": "In a series LCR alternating circuit at resonance, the quality factor (Q-factor) representing sharpness of resonance is given by:",
    "options": [
      "(1 / R) * sqrt(L / C)",
      "R * sqrt(L / C)",
      "(1 / R) * sqrt(C / L)",
      "R * sqrt(C / L)"
    ],
    "correctIndex": 0,
    "solutionSteps": [
      "Q-factor = omega0 L / R. Resonant frequency omega0 = 1 / sqrt(LC).",
      "Q = (1 / sqrt(LC)) * (L / R) = (1 / R) * sqrt(L / C)."
    ],
    "hinglishMentorNote": "Q-factor = (1 / R) * sqrt(L / C). Resistor jitna chota hoga, resonance utna sharp hoga. Isliye Option (A) bilkul sahi answer hai.",
    "shortcutTrick": "Q = (1 / R) * sqrt(L / C)."
  },
  {
    "id": "neet-s3-phy-36",
    "track": "NEET",
    "subject": "Physics",
    "chapterId": "neet-set03-36",
    "chapterName": "Eddy Currents",
    "ncertRef": "NCERT 2026-27 (Eddy Currents)",
    "yearTag": "NEET 2023",
    "format": "MCQ",
    "difficulty": "Tough",
    "prompt": "Eddy currents induced in the solid metallic cores of transformers are minimized by:",
    "options": [
      "Using a laminated core made of thin insulated sheets",
      "Using thick copper blocks",
      "Increasing magnetic field",
      "Removing cooling oil"
    ],
    "correctIndex": 0,
    "solutionSteps": [
      "Alternating magnetic flux induces circulating currents (eddy currents) in solid metallic cores, causing significant I^2 R heat loss.",
      "Using a core laminated with thin sheets insulated from one another breaks large conductive loops and drastically increases electrical resistance across paths.",
      "This minimizes eddy current generation and energy wastage."
    ],
    "hinglishMentorNote": "Laminated sheets ke beech insulating varnish hone ki wajah se eddy current ke loops break ho jate hain aur heat loss minimize hota hai. Isliye Option (A) bilkul sahi hai.",
    "shortcutTrick": "Lamination breaks current paths -> reduces eddy current heat loss!"
  },
  {
    "id": "neet-s3-phy-37",
    "track": "NEET",
    "subject": "Physics",
    "chapterId": "neet-set03-37",
    "chapterName": "Mutual Inductance",
    "ncertRef": "NCERT 2026-27 (Mutual Inductance)",
    "yearTag": "NEET 2023",
    "format": "MCQ",
    "difficulty": "Easy",
    "prompt": "If two concentric coplanar circular coils have radii r and R (r << R), their mutual inductance M is proportional to:",
    "options": [
      "r^2 / R",
      "r / R^2",
      "r * R",
      "r^2 * R^2"
    ],
    "correctIndex": 0,
    "solutionSteps": [
      "Field of outer coil B = u0 I / (2R). Flux through inner coil Phi = B * (pi r^2) = (u0 pi r^2 / 2R) * I.",
      "Hence M = u0 pi r^2 / (2R), so M is proportional to r^2 / R."
    ],
    "hinglishMentorNote": "Mutual inductance M proportional to r^2 / R hota hai. Isliye Option (A) bilkul sahi answer hai.",
    "shortcutTrick": "M proportional to r^2 / R."
  },
  {
    "id": "neet-s3-phy-38",
    "track": "NEET",
    "subject": "Physics",
    "chapterId": "neet-set03-38",
    "chapterName": "Critical Angle & Refractive Index",
    "ncertRef": "NCERT 2026-27 (Critical Angle & Refractive Index)",
    "yearTag": "NEET 2023",
    "format": "MCQ",
    "difficulty": "Moderate",
    "prompt": "The critical angle for light passing from diamond into air is 24 deg. The refractive index of diamond is approximately (sin 24 deg = 0.407):",
    "options": [
      "2.46",
      "1.50",
      "1.33",
      "1.85"
    ],
    "correctIndex": 0,
    "solutionSteps": [
      "The relation connecting refractive index mu and critical angle C is mu = 1 / sin(C).",
      "Given C = 24 deg and sin(24 deg) = 0.407.",
      "mu = 1 / 0.407 = 2.457, which rounds approximately to 2.46."
    ],
    "hinglishMentorNote": "Critical angle ka formula mu = 1 / sin(C) lagane par 1 / 0.407 = 2.46 aata hai. Isliye Option (A) bilkul sahi hai.",
    "shortcutTrick": "mu = 1 / sin(C) -> 1 / 0.407 approx 2.46 (diamond refractive index)."
  },
  {
    "id": "neet-s3-phy-39",
    "track": "NEET",
    "subject": "Physics",
    "chapterId": "neet-set03-39",
    "chapterName": "Focal Length of Lens Combination",
    "ncertRef": "NCERT 2026-27 (Focal Length of Lens Combination)",
    "yearTag": "NEET 2023",
    "format": "MCQ",
    "difficulty": "Tough",
    "prompt": "Two thin convex lenses of focal lengths 20 cm and 30 cm are placed in contact. The power of the lens combination is:",
    "options": [
      "+8.33 D",
      "+5.0 D",
      "+2.5 D",
      "+1.2 D"
    ],
    "correctIndex": 0,
    "solutionSteps": [
      "1/F = 1/f1 + 1/f2 = 1/20 + 1/30 = 5/60 = 1/12 cm => F = 12 cm = 0.12 m.",
      "Power P = 1 / F(m) = 1 / 0.12 = +8.33 Diopters."
    ],
    "hinglishMentorNote": "P = P1 + P2 = 100/20 + 100/30 = 5 + 3.33 = +8.33 D. Isliye Option (A) bilkul sahi answer hai.",
    "shortcutTrick": "P = 5 + 3.33 = +8.33 D."
  },
  {
    "id": "neet-s3-phy-40",
    "track": "NEET",
    "subject": "Physics",
    "chapterId": "neet-set03-40",
    "chapterName": "YDSE Intensity",
    "ncertRef": "NCERT 2026-27 (YDSE Intensity)",
    "yearTag": "NEET 2023",
    "format": "MCQ",
    "difficulty": "Easy",
    "prompt": "In Young double slit experiment, if two interfering waves have equal intensity I0, the resultant intensity at a point where phase difference is 60 deg is:",
    "options": [
      "3 I0",
      "2 I0",
      "4 I0",
      "I0"
    ],
    "correctIndex": 0,
    "solutionSteps": [
      "Resultant intensity: I = 4 I0 cos^2(phi / 2). For phi = 60 deg, phi/2 = 30 deg.",
      "I = 4 I0 * cos^2(30 deg) = 4 I0 * (sqrt(3)/2)^2 = 4 I0 * (3/4) = 3 I0."
    ],
    "hinglishMentorNote": "Formula: I = 4 I0 cos^2(phi/2). cos(30)^2 = 3/4. Isliye Option (A) bilkul sahi answer hai.",
    "shortcutTrick": "4 I0 * (3/4) = 3 I0."
  },
  {
    "id": "neet-s3-phy-41",
    "track": "NEET",
    "subject": "Physics",
    "chapterId": "neet-set03-41",
    "chapterName": "Bohr Hydrogen Energy",
    "ncertRef": "NCERT 2026-27 (Bohr Hydrogen Energy)",
    "yearTag": "NEET 2023",
    "format": "MCQ",
    "difficulty": "Moderate",
    "prompt": "The energy of an electron in the first excited state (n = 2) of a hydrogen atom is:",
    "options": [
      "-3.4 eV",
      "-13.6 eV",
      "-1.51 eV",
      "-0.85 eV"
    ],
    "correctIndex": 0,
    "solutionSteps": [
      "En = -13.6 / n^2 eV. First excited state corresponds to n = 2.",
      "E2 = -13.6 / 2^2 = -13.6 / 4 = -3.4 eV."
    ],
    "hinglishMentorNote": "First excited state matlab n = 2 (-3.4 eV). Ground state n = 1 (-13.6 eV). Isliye Option (A) bilkul sahi answer hai.",
    "shortcutTrick": "First excited state = n = 2 => -13.6 / 4 = -3.4 eV."
  },
  {
    "id": "neet-s3-phy-42",
    "track": "NEET",
    "subject": "Physics",
    "chapterId": "neet-set03-42",
    "chapterName": "Nuclear Density",
    "ncertRef": "NCERT 2026-27 (Nuclear Density)",
    "yearTag": "NEET 2023",
    "format": "MCQ",
    "difficulty": "Tough",
    "prompt": "The nuclear matter density of a nucleus of mass number A = 216 compared to a nucleus of mass number A = 8 is:",
    "options": [
      "Equal (nuclear density is constant for all nuclei)",
      "27 times greater",
      "3 times greater",
      "9 times greater"
    ],
    "correctIndex": 0,
    "solutionSteps": [
      "Mass M proportional to A; Volume V proportional to R^3 proportional to (A^(1/3))^3 proportional to A.",
      "Density rho = M / V proportional to A / A = constant (~ 2.3 * 10^17 kg/m^3)."
    ],
    "hinglishMentorNote": "Nuclear density saare elements ke liye constant (~10^17 kg/m^3) hoti hai. Isliye Option (A) bilkul sahi answer hai.",
    "shortcutTrick": "Nuclear density is independent of mass number A."
  },
  {
    "id": "neet-s3-phy-43",
    "track": "NEET",
    "subject": "Physics",
    "chapterId": "neet-set03-43",
    "chapterName": "Photodiode Operation",
    "ncertRef": "NCERT 2026-27 (Photodiode Operation)",
    "yearTag": "NEET 2023",
    "format": "MCQ",
    "difficulty": "Easy",
    "prompt": "A photodiode used to detect optical signals is operated in:",
    "options": [
      "Reverse bias condition",
      "Forward bias condition",
      "Unbiased state",
      "Alternating bias"
    ],
    "correctIndex": 0,
    "solutionSteps": [
      "A photodiode is operated under reverse bias condition to detect optical signals.",
      "In reverse bias, minority carrier current is small, so illumination produces a significantly large fractional change (delta I / I) that is easily measurable."
    ],
    "hinglishMentorNote": "Photodiode ko hamesha reverse bias mein chalate hain taaki light padne par minority current ka fractional change aasani se detect ho sake. Isliye Option (A) bilkul sahi hai.",
    "shortcutTrick": "Photodiode = Reverse bias; LED = Forward bias!"
  },
  {
    "id": "neet-s3-phy-44",
    "track": "NEET",
    "subject": "Physics",
    "chapterId": "neet-set03-44",
    "chapterName": "LED Emission",
    "ncertRef": "NCERT 2026-27 (LED Emission)",
    "yearTag": "NEET 2023",
    "format": "MCQ",
    "difficulty": "Moderate",
    "prompt": "Light Emitting Diodes (LEDs) emit visible light primarily when:",
    "options": [
      "Forward biased, as electrons and holes recombine across junction releasing photons",
      "Reverse biased",
      "Operated at absolute zero",
      "Dielectric breakdown occurs"
    ],
    "correctIndex": 0,
    "solutionSteps": [
      "An LED is a heavily doped p-n junction diode operated in forward bias condition.",
      "Under forward bias, electrons and holes cross the junction and recombine near the depletion region.",
      "During recombination, energy is released in the form of photons of light corresponding to band gap Eg."
    ],
    "hinglishMentorNote": "LED forward bias mein operate hota hai jahan electron-hole recombination se photon (light) emit hoti hai. Isliye Option (A) bilkul sahi hai.",
    "shortcutTrick": "LED light emission = Forward bias + Electron-hole recombination!"
  },
  {
    "id": "neet-s3-phy-45",
    "track": "NEET",
    "subject": "Physics",
    "chapterId": "neet-set03-45",
    "chapterName": "Universal Logic Gates",
    "ncertRef": "NCERT 2026-27 (Universal Logic Gates)",
    "yearTag": "NEET 2023",
    "format": "MCQ",
    "difficulty": "Tough",
    "prompt": "Which pair of logic gates are known as \"Universal Gates\" because any digital logic circuit can be built entirely from them?",
    "options": [
      "NAND and NOR",
      "AND and OR",
      "NOT and XOR",
      "AND and NOT"
    ],
    "correctIndex": 0,
    "solutionSteps": [
      "A universal gate can implement all basic logic gates (AND, OR, NOT) without requiring any other type of gate.",
      "NAND and NOR gates each possess functional completeness in Boolean algebra.",
      "Hence, NAND and NOR are universally recognized as Universal Logic Gates."
    ],
    "hinglishMentorNote": "NAND aur NOR se hum basic gates (AND, OR, NOT) aur koi bhi complex circuit bana sakte hain, isliye inhen Universal gates kehte hain. Isliye Option (A) bilkul sahi hai.",
    "shortcutTrick": "Universal Gates = NAND & NOR!"
  },
  {
    "id": "neet-s3-phy-46",
    "track": "NEET",
    "subject": "Physics",
    "chapterId": "neet-set03-46",
    "chapterName": "Self Inductance Unit",
    "ncertRef": "NCERT 2026-27 (Self Inductance Unit)",
    "yearTag": "NEET 2023",
    "format": "MCQ",
    "difficulty": "Easy",
    "prompt": "One Henry of self-inductance is equivalent to:",
    "options": [
      "1 Volt second / Ampere (1 V s / A)",
      "1 Volt / (Ampere second)",
      "1 Ampere second / Volt",
      "1 Joule / Ampere"
    ],
    "correctIndex": 0,
    "solutionSteps": [
      "Self-induced emf is given by e = - L * (dI / dt).",
      "Rearranging for inductance: L = e / (dI / dt) = Volt / (Ampere / second).",
      "Therefore, 1 Henry = 1 Volt * second / Ampere (1 V s / A)."
    ],
    "hinglishMentorNote": "Formula L = e / (dI/dt) se unit nikalne par 1 Henry = 1 V s / A milta hai. Isliye Option (A) bilkul sahi hai.",
    "shortcutTrick": "L = e * dt / dI -> Unit: 1 Henry = 1 V s / A = 1 Wb / A."
  },
  {
    "id": "neet-s3-phy-47",
    "track": "NEET",
    "subject": "Physics",
    "chapterId": "neet-set03-47",
    "chapterName": "Galvanometer Sensitivity",
    "ncertRef": "NCERT 2026-27 (Galvanometer Sensitivity)",
    "yearTag": "NEET 2023",
    "format": "MCQ",
    "difficulty": "Moderate",
    "prompt": "The voltage sensitivity of a moving coil galvanometer is given by (where I_s is current sensitivity and R is resistance):",
    "options": [
      "I_s / R",
      "I_s * R",
      "R / I_s",
      "I_s^2 * R"
    ],
    "correctIndex": 0,
    "solutionSteps": [
      "Current sensitivity is defined as I_s = theta / I.",
      "Voltage sensitivity is defined as V_s = theta / V.",
      "Since V = I * R, substituting gives V_s = theta / (I * R) = I_s / R."
    ],
    "hinglishMentorNote": "Voltage sensitivity deflection per unit voltage hoti hai, jo Current sensitivity divided by resistance (I_s / R) ke barabar hoti hai. Isliye Option (A) bilkul sahi hai.",
    "shortcutTrick": "V_s = I_s / R (Galvanometer resistance se divide karo)."
  },
  {
    "id": "neet-s3-phy-48",
    "track": "NEET",
    "subject": "Physics",
    "chapterId": "neet-set03-48",
    "chapterName": "Torque on Magnetic Needle",
    "ncertRef": "NCERT 2026-27 (Torque on Magnetic Needle)",
    "yearTag": "NEET 2023",
    "format": "MCQ",
    "difficulty": "Tough",
    "prompt": "A magnetic needle of magnetic moment M is placed in uniform field B. The work done in turning it from theta = 0 deg to theta = 180 deg is:",
    "options": [
      "2 M B",
      "M B",
      "Zero",
      "- M B"
    ],
    "correctIndex": 0,
    "solutionSteps": [
      "Potential energy of a magnetic dipole in uniform field B is U = - M * B * cos(theta).",
      "At theta = 0 deg: U_initial = - M * B * cos(0 deg) = - M * B.",
      "At theta = 180 deg: U_final = - M * B * cos(180 deg) = + M * B. Net work W = U_final - U_initial = 2 M B."
    ],
    "hinglishMentorNote": "0 deg se 180 deg ghumaane par potential energy -MB se +MB badal jaati hai, toh work done 2MB hota hai. Isliye Option (A) bilkul sahi hai.",
    "shortcutTrick": "W = M B (cos theta1 - cos theta2) = M B (1 - (-1)) = 2 M B!"
  },
  {
    "id": "neet-s3-phy-49",
    "track": "NEET",
    "subject": "Physics",
    "chapterId": "neet-set03-49",
    "chapterName": "Doppler Effect in Light",
    "ncertRef": "NCERT 2026-27 (Doppler Effect in Light)",
    "yearTag": "NEET 2023",
    "format": "MCQ",
    "difficulty": "Easy",
    "prompt": "The fractional shift in wavelength (delta lambda / lambda) for a galaxy moving away from Earth with speed v is:",
    "options": [
      "v / c (Red shift)",
      "- v / c (Blue shift)",
      "2 v / c",
      "c / v"
    ],
    "correctIndex": 0,
    "solutionSteps": [
      "According to the Doppler effect for light (for v << c), the fractional wavelength shift is delta lambda / lambda = v / c.",
      "When a galaxy recedes (moves away from Earth), the observed wavelength increases towards the red end of the spectrum, which is called Red shift."
    ],
    "hinglishMentorNote": "Jab galaxy door jaati hai toh wavelength badhti hai (Red shift) aur fractional shift delta lambda / lambda = v / c hota hai. Isliye Option (A) bilkul sahi hai.",
    "shortcutTrick": "Receding galaxy = Red shift (delta lambda / lambda = v / c)!"
  },
  {
    "id": "neet-s3-phy-50",
    "track": "NEET",
    "subject": "Physics",
    "chapterId": "neet-set03-50",
    "chapterName": "De Broglie of Thermal Neutron",
    "ncertRef": "NCERT 2026-27 (De Broglie of Thermal Neutron)",
    "yearTag": "NEET 2023",
    "format": "MCQ",
    "difficulty": "Moderate",
    "prompt": "The de Broglie wavelength of a thermal neutron at absolute temperature T is inversely proportional to:",
    "options": [
      "sqrt(T)",
      "T",
      "T^2",
      "1 / T"
    ],
    "correctIndex": 0,
    "solutionSteps": [
      "Average kinetic energy of a thermal neutron at temperature T is E = (3 / 2) * k_B * T.",
      "Momentum p = sqrt(2 * m * E) = sqrt(3 * m * k_B * T).",
      "The de Broglie wavelength lambda = h / p = h / sqrt(3 * m * k_B * T), which is inversely proportional to sqrt(T)."
    ],
    "hinglishMentorNote": "Thermal neutron ki kinetic energy T ke proportional hoti hai aur momentum sqrt(T) ke, isliye lambda 1 / sqrt(T) ke proportional hota hai. Isliye Option (A) bilkul sahi hai.",
    "shortcutTrick": "lambda = h / sqrt(3 m k_B T) -> lambda is proportional to 1 / sqrt(T)."
  },
  {
    "id": "neet-s3-che-51",
    "track": "NEET",
    "subject": "Chemistry",
    "chapterId": "neet-set03-51",
    "chapterName": "Some Basic Concepts - Molality",
    "ncertRef": "NCERT 2026-27 (Some Basic Concepts - Molality)",
    "yearTag": "NEET 2023",
    "format": "MCQ",
    "difficulty": "Tough",
    "prompt": "Which of the following concentration units of a solution does NOT change with variation in temperature?",
    "options": [
      "Molality (and Mole fraction)",
      "Molarity",
      "Normality",
      "Volume percentage"
    ],
    "correctIndex": 0,
    "solutionSteps": [
      "Molality (moles of solute per kg of solvent) and mole fraction depend strictly on mass, not volume.",
      "Since mass is temperature-independent, molality does not change with temperature."
    ],
    "hinglishMentorNote": "Molality aur Mole fraction mass par depend karte hain, isliye temperature se independent hote hain. Isliye Option (A) bilkul sahi answer hai.",
    "shortcutTrick": "Molality & Mole fraction = Temperature Independent."
  },
  {
    "id": "neet-s3-che-52",
    "track": "NEET",
    "subject": "Chemistry",
    "chapterId": "neet-set03-52",
    "chapterName": "Atomic Structure - Radial and Angular Nodes",
    "ncertRef": "NCERT 2026-27 (Atomic Structure - Radial and Angular Nodes)",
    "yearTag": "NEET 2019",
    "format": "MCQ",
    "difficulty": "Easy",
    "prompt": "The number of angular nodes and radial nodes for a 4d orbital are respectively:",
    "options": [
      "2 and 1",
      "1 and 2",
      "2 and 2",
      "3 and 0"
    ],
    "correctIndex": 0,
    "solutionSteps": [
      "For any atomic orbital: Angular nodes = l, and Radial nodes = n - l - 1.",
      "For a 4d orbital, principal quantum number n = 4 and azimuthal quantum number l = 2.",
      "Angular nodes = l = 2, and Radial nodes = 4 - 2 - 1 = 1. (Total nodes = n - 1 = 3)."
    ],
    "hinglishMentorNote": "Nodes formula hamesha yaad rakho: Angular nodes = l, Radial nodes = n - l - 1, Total nodes = n - 1. Isliye Option (A) bilkul sahi answer hai.",
    "shortcutTrick": "4d orbital: Angular = 2, Radial = 4 - 2 - 1 = 1."
  },
  {
    "id": "neet-s3-che-53",
    "track": "NEET",
    "subject": "Chemistry",
    "chapterId": "neet-set03-53",
    "chapterName": "Periodic Properties - Isoelectronic Radii",
    "ncertRef": "NCERT 2026-27 (Periodic Properties - Isoelectronic Radii)",
    "yearTag": "NEET 2022",
    "format": "MCQ",
    "difficulty": "Moderate",
    "prompt": "The correct decreasing order of ionic radii among the isoelectronic species N^3-, O^2-, F^-, Na^+, Mg^2+, Al^3+ is:",
    "options": [
      "N^3- > O^2- > F^- > Na^+ > Mg^2+ > Al^3+",
      "Al^3+ > Mg^2+ > Na^+ > F^- > O^2- > N^3-",
      "F^- > O^2- > N^3- > Al^3+ > Mg^2+ > Na^+",
      "Na^+ > Mg^2+ > Al^3+ > N^3- > O^2- > F^-"
    ],
    "correctIndex": 0,
    "solutionSteps": [
      "All have 10 electrons. As nuclear charge Z increases (from Z=7 for N to Z=13 for Al), effective nuclear charge pulls electrons closer.",
      "Radius decreases as Z increases: N^3- (largest) > O^2- > F^- > Na^+ > Mg^2+ > Al^3+ (smallest)."
    ],
    "hinglishMentorNote": "Isoelectronic species me negative ion sabse bada aur high positive ion sabse chota hota hai. Isliye Option (A) bilkul sahi answer hai.",
    "shortcutTrick": "Higher negative charge = larger ionic radius."
  },
  {
    "id": "neet-s3-che-54",
    "track": "NEET",
    "subject": "Chemistry",
    "chapterId": "neet-set03-54",
    "chapterName": "Chemical Bonding - Formal Charge",
    "ncertRef": "NCERT 2026-27 (Chemical Bonding - Formal Charge)",
    "yearTag": "NEET 2023",
    "format": "MCQ",
    "difficulty": "Tough",
    "prompt": "The formal charge on the central oxygen atom in an ozone molecule (O3) is:",
    "options": [
      "+1",
      "-1",
      "0",
      "+2"
    ],
    "correctIndex": 0,
    "solutionSteps": [
      "Lewis structure of O3: central O has 1 lone pair, 1 single bond, and 1 double bond (3 bonding pairs).",
      "Formal Charge = Valence e- - Non-bonding e- - (1/2) Bonding e- = 6 - 2 - (1/2)(6) = 6 - 2 - 3 = +1."
    ],
    "hinglishMentorNote": "Ozone ke central oxygen par +1 formal charge aur terminal single-bonded oxygen par -1 charge hota hai. Isliye Option (A) bilkul sahi answer hai.",
    "shortcutTrick": "Central O in O3 has Formal Charge = +1."
  },
  {
    "id": "neet-s3-che-55",
    "track": "NEET",
    "subject": "Chemistry",
    "chapterId": "neet-set03-55",
    "chapterName": "Chemical Bonding - ClF3 Shape",
    "ncertRef": "NCERT 2026-27 (Chemical Bonding - ClF3 Shape)",
    "yearTag": "NEET 2021",
    "format": "MCQ",
    "difficulty": "Easy",
    "prompt": "The hybridization of chlorine and molecular geometry of chlorine trifluoride (ClF3) are:",
    "options": [
      "sp3d, T-shaped",
      "sp3, Trigonal planar",
      "sp3d2, Trigonal planar",
      "sp3d, Trigonal bipyramidal"
    ],
    "correctIndex": 0,
    "solutionSteps": [
      "Chlorine has 7 valence electrons, forming 3 single bonds with F and retaining 2 lone pairs.",
      "Steric number = 3 + 2 = 5 => sp3d hybridization.",
      "The two lone pairs occupy equatorial positions to minimize repulsions, producing a T-shaped geometry."
    ],
    "hinglishMentorNote": "ClF3 me 3 bond pairs + 2 lone pairs hote hain: sp3d, T-shaped. Isliye Option (A) bilkul sahi answer hai.",
    "shortcutTrick": "ClF3 = sp3d, T-shaped."
  },
  {
    "id": "neet-s3-che-56",
    "track": "NEET",
    "subject": "Chemistry",
    "chapterId": "neet-set03-56",
    "chapterName": "Chemical Bonding - Group 15 Hydrides Bond Angle",
    "ncertRef": "NCERT 2026-27 (Chemical Bonding - Group 15 Hydrides Bond Angle)",
    "yearTag": "NEET 2022",
    "format": "MCQ",
    "difficulty": "Moderate",
    "prompt": "The correct decreasing order of bond angles among Group 15 hydrides is:",
    "options": [
      "NH3 > PH3 > AsH3 > SbH3",
      "SbH3 > AsH3 > PH3 > NH3",
      "PH3 > NH3 > AsH3 > SbH3",
      "NH3 = PH3 = AsH3 = SbH3"
    ],
    "correctIndex": 0,
    "solutionSteps": [
      "Down Group 15, central atom size increases and electronegativity decreases.",
      "Bond pairs are pulled less tightly towards central atom, increasing bond pair-bond pair distance and allowing lone pair to squeeze bond angle: NH3 (107.8 deg) > PH3 (93.5 deg) > AsH3 (91.8 deg) > SbH3 (91.3 deg) (Drago rule)."
    ],
    "hinglishMentorNote": "Group 15 me down the group bond angle sharply drop hota hai: NH3 (107 deg) > PH3 (93 deg). Isliye Option (A) bilkul sahi answer hai.",
    "shortcutTrick": "Bond angle: NH3 > PH3 > AsH3 > SbH3."
  },
  {
    "id": "neet-s3-che-57",
    "track": "NEET",
    "subject": "Chemistry",
    "chapterId": "neet-set03-57",
    "chapterName": "Thermodynamics - Intensive Properties",
    "ncertRef": "NCERT 2026-27 (Thermodynamics - Intensive Properties)",
    "yearTag": "NEET 2021",
    "format": "MCQ",
    "difficulty": "Tough",
    "prompt": "Which of the following is an INTENSIVE thermodynamic property whose value does NOT depend on the mass or size of the system?",
    "options": [
      "Temperature and Density",
      "Enthalpy and Entropy",
      "Volume and Heat capacity",
      "Internal energy and Mass"
    ],
    "correctIndex": 0,
    "solutionSteps": [
      "Intensive properties are independent of system size (Temperature, Pressure, Density, Refractive index).",
      "Extensive properties depend directly on mass (Volume, Enthalpy, Heat capacity, Entropy)."
    ],
    "hinglishMentorNote": "Temperature aur Density intensive hain (kitna bhi sample lo, same rehte hain). Isliye Option (A) bilkul sahi answer hai.",
    "shortcutTrick": "Intensive = Temperature, Pressure, Density."
  },
  {
    "id": "neet-s3-che-58",
    "track": "NEET",
    "subject": "Chemistry",
    "chapterId": "neet-set03-58",
    "chapterName": "Thermodynamics - Delta G and Keq",
    "ncertRef": "NCERT 2026-27 (Thermodynamics - Delta G and Keq)",
    "yearTag": "NEET 2024",
    "format": "MCQ",
    "difficulty": "Easy",
    "prompt": "The relationship between standard Gibbs free energy change (delta G_deg) and equilibrium constant (K) at temperature T is:",
    "options": [
      "delta G_deg = - R T ln(K) = - 2.303 R T log(K)",
      "delta G_deg = + R T ln(K)",
      "delta G_deg = - R T / ln(K)",
      "delta G_deg = K / (R T)"
    ],
    "correctIndex": 0,
    "solutionSteps": [
      "Thermodynamic relationship is delta G = delta G_deg + R * T * ln(Q).",
      "At chemical equilibrium, delta G = 0 and reaction quotient Q = K.",
      "Substituting gives delta G_deg = - R * T * ln(K) = - 2.303 * R * T * log(K)."
    ],
    "hinglishMentorNote": "Equilibrium par delta G = 0 hone ki wajah se delta G_deg = - 2.303 R T log(K) ban jata hai. Isliye Option (A) bilkul sahi hai.",
    "shortcutTrick": "delta G_deg = - 2.303 R T log(K). K > 1 gives negative delta G_deg!"
  },
  {
    "id": "neet-s3-che-59",
    "track": "NEET",
    "subject": "Chemistry",
    "chapterId": "neet-set03-59",
    "chapterName": "Ionic Equilibrium - Ostwald Dilution",
    "ncertRef": "NCERT 2026-27 (Ionic Equilibrium - Ostwald Dilution)",
    "yearTag": "NEET 2020",
    "format": "MCQ",
    "difficulty": "Moderate",
    "prompt": "For a weak monobasic acid of dissociation constant Ka and concentration C, its degree of dissociation alpha is:",
    "options": [
      "alpha = sqrt(Ka / C)",
      "alpha = Ka * C",
      "alpha = sqrt(C / Ka)",
      "alpha = Ka / C^2"
    ],
    "correctIndex": 0,
    "solutionSteps": [
      "From Ostwald dilution law: Ka = C alpha^2 / (1 - alpha) ~ C alpha^2 (for alpha << 1).",
      "alpha = sqrt(Ka / C)."
    ],
    "hinglishMentorNote": "Weak acid degree of dissociation alpha = sqrt(Ka / C) hota hai. Isliye Option (A) bilkul sahi answer hai.",
    "shortcutTrick": "alpha = sqrt(Ka / C)."
  },
  {
    "id": "neet-s3-che-60",
    "track": "NEET",
    "subject": "Chemistry",
    "chapterId": "neet-set03-60",
    "chapterName": "Ionic Equilibrium - Salt Hydrolysis pH",
    "ncertRef": "NCERT 2026-27 (Ionic Equilibrium - Salt Hydrolysis pH)",
    "yearTag": "NEET 2023",
    "format": "MCQ",
    "difficulty": "Tough",
    "prompt": "The pH of an aqueous solution of sodium acetate (salt of weak acid and strong base) at 25 deg C is given by:",
    "options": [
      "pH = 7 + (1/2) pKa + (1/2) log C",
      "pH = 7 - (1/2) pKa - (1/2) log C",
      "pH = 7 + (1/2) pKa - (1/2) log C",
      "pH = 7 - (1/2) pKb - (1/2) log C"
    ],
    "correctIndex": 0,
    "solutionSteps": [
      "Sodium acetate hydrolyzes producing basic solution (pH > 7): CH3COO^- + H2O <=> CH3COOH + OH^-.",
      "pH = 7 + (1/2) pKa + (1/2) log C."
    ],
    "hinglishMentorNote": "Weak acid + Strong base ka salt basic hota hai (pH > 7, dono terms +ve). Isliye Option (A) bilkul sahi answer hai.",
    "shortcutTrick": "Weak acid + Strong base salt: pH = 7 + 1/2 pKa + 1/2 log C."
  },
  {
    "id": "neet-s3-che-61",
    "track": "NEET",
    "subject": "Chemistry",
    "chapterId": "neet-set03-61",
    "chapterName": "Solutions - Azeotropes",
    "ncertRef": "NCERT 2026-27 (Solutions - Azeotropes)",
    "yearTag": "NEET 2024",
    "format": "MCQ",
    "difficulty": "Easy",
    "prompt": "A binary liquid mixture exhibiting a LARGE POSITIVE deviation from Raoult law forms:",
    "options": [
      "Minimum boiling azeotrope (e.g. 95% ethanol + 5% water)",
      "Maximum boiling azeotrope",
      "Ideal solution",
      "Saturated solution without boiling point"
    ],
    "correctIndex": 0,
    "solutionSteps": [
      "In positive deviation from Raoult's law, A-B solute-solvent attractions are weaker than A-A and B-B interactions, increasing total vapor pressure.",
      "A higher vapor pressure means the mixture reaches atmospheric pressure at a lower temperature, forming a minimum boiling azeotrope.",
      "NCERT benchmark: Ethanol-water mixture (95.4% ethanol by volume) forms a minimum boiling azeotrope."
    ],
    "hinglishMentorNote": "Positive deviation mein vapor pressure badh jata hai, isliye boiling point kam ho kar minimum boiling azeotrope banta hai. Isliye Option (A) bilkul sahi hai.",
    "shortcutTrick": "Large Positive deviation = Minimum boiling azeotrope!"
  },
  {
    "id": "neet-s3-che-62",
    "track": "NEET",
    "subject": "Chemistry",
    "chapterId": "neet-set03-62",
    "chapterName": "Solutions - Henry Law",
    "ncertRef": "NCERT 2026-27 (Solutions - Henry Law)",
    "yearTag": "NEET 2022",
    "format": "MCQ",
    "difficulty": "Moderate",
    "prompt": "According to Henry law (P = KH * x), at a given constant pressure, the solubility of a gas in a liquid decreases when:",
    "options": [
      "Henry law constant KH increases (e.g. as temperature rises)",
      "KH decreases",
      "Temperature decreases",
      "Gas pressure increases"
    ],
    "correctIndex": 0,
    "solutionSteps": [
      "Solubility mole fraction x = P / KH. Higher KH results in lower gas solubility.",
      "Since KH increases with temperature, gases are less soluble in warm liquids."
    ],
    "hinglishMentorNote": "KH value jitni high hogi, gas ki solubility utni kam hogi. Isliye Option (A) bilkul sahi answer hai.",
    "shortcutTrick": "Higher KH => Lower gas solubility."
  },
  {
    "id": "neet-s3-che-63",
    "track": "NEET",
    "subject": "Chemistry",
    "chapterId": "neet-set03-63",
    "chapterName": "Electrochemistry - Dilution & Conductivity",
    "ncertRef": "NCERT 2026-27 (Electrochemistry - Dilution & Conductivity)",
    "yearTag": "NEET 2020",
    "format": "MCQ",
    "difficulty": "Tough",
    "prompt": "Upon diluting an electrolytic solution, specific conductivity (kappa) and molar conductivity (Lambda_m):",
    "options": [
      "kappa decreases while Lambda_m increases",
      "Both kappa and Lambda_m increase",
      "Both kappa and Lambda_m decrease",
      "kappa increases while Lambda_m decreases"
    ],
    "correctIndex": 0,
    "solutionSteps": [
      "Specific conductivity kappa decreases because the number of current-carrying ions per unit volume decreases upon dilution.",
      "Molar conductivity Lambda_m increases because total volume V containing 1 mole increases significantly, and interionic attractions decrease."
    ],
    "hinglishMentorNote": "Dilution par conductivity kappa ghati hai par molar conductivity Lambda_m badhti hai. Isliye Option (A) bilkul sahi answer hai.",
    "shortcutTrick": "Dilution: kappa decreases, Lambda_m increases."
  },
  {
    "id": "neet-s3-che-64",
    "track": "NEET",
    "subject": "Chemistry",
    "chapterId": "neet-set03-64",
    "chapterName": "Electrochemistry - Lead Storage Battery",
    "ncertRef": "NCERT 2026-27 (Electrochemistry - Lead Storage Battery)",
    "yearTag": "NEET 2021",
    "format": "MCQ",
    "difficulty": "Easy",
    "prompt": "During the discharging of a lead storage battery, which chemical reaction occurs at the electrodes?",
    "options": [
      "Both Pb (anode) and PbO2 (cathode) are converted into PbSO4, consuming H2SO4",
      "PbSO4 is converted into Pb and PbO2",
      "H2SO4 concentration increases",
      "Lead is reduced at anode"
    ],
    "correctIndex": 0,
    "solutionSteps": [
      "Discharging reaction: Pb(s) + PbO2(s) + 2 H2SO4(aq) -> 2 PbSO4(s) + 2 H2O(l).",
      "H2SO4 is consumed, density of electrolyte drops, and both electrodes form insoluble PbSO4."
    ],
    "hinglishMentorNote": "Discharge hote waqt dono electrodes par PbSO4 banta hai aur H2SO4 consume hoti hai. Isliye Option (A) bilkul sahi answer hai.",
    "shortcutTrick": "Discharging: Pb + PbO2 + 2 H2SO4 -> 2 PbSO4 + 2 H2O."
  },
  {
    "id": "neet-s3-che-65",
    "track": "NEET",
    "subject": "Chemistry",
    "chapterId": "neet-set03-65",
    "chapterName": "d-Block - Actinoid Oxidation States",
    "ncertRef": "NCERT 2026-27 (d-Block - Actinoid Oxidation States)",
    "yearTag": "NEET 2021",
    "format": "MCQ",
    "difficulty": "Moderate",
    "prompt": "Actinoids exhibit a much greater range of oxidation states (up to +7) compared to lanthanoids because:",
    "options": [
      "5f, 6d, and 7s energy levels in actinoids are of comparable energies",
      "4f orbitals have higher penetration",
      "Actinoids are non-radioactive",
      "Lanthanoids have smaller ionic radii"
    ],
    "correctIndex": 0,
    "solutionSteps": [
      "According to NCERT Class 12 Chemistry, the energy levels of 5f, 6d, and 7s orbitals in actinoids are of comparable energies.",
      "Due to this small energy gap, electrons from all three subshells can participate in bond formation.",
      "Consequently, actinoids show a much broader range of oxidation states (up to +7 in Np and Pu) compared to lanthanoids."
    ],
    "hinglishMentorNote": "Actinoids mein 5f, 6d aur 7s ke energy levels lagbhag barabar hote hain, isliye saare electrons bonding mein hissa le pate hain aur high oxidation states (+7 tak) milti hain. Isliye Option (A) bilkul sahi hai.",
    "shortcutTrick": "Actinoids broad oxidation states = 5f, 6d, 7s comparable energies!"
  },
  {
    "id": "neet-s3-che-66",
    "track": "NEET",
    "subject": "Chemistry",
    "chapterId": "neet-set03-66",
    "chapterName": "Coordination - Linkage Isomerism",
    "ncertRef": "NCERT 2026-27 (Coordination - Linkage Isomerism)",
    "yearTag": "NEET 2024",
    "format": "MCQ",
    "difficulty": "Tough",
    "prompt": "Linkage isomerism arises in coordination compounds due to the presence of:",
    "options": [
      "Ambidentate ligands (e.g. NO2^- and SCN^-)",
      "Polydentate chelating ligands",
      "Water molecules in crystal lattice",
      "Different coordination numbers"
    ],
    "correctIndex": 0,
    "solutionSteps": [
      "Linkage isomerism occurs in coordination complexes containing ambidentate ligands.",
      "An ambidentate ligand has two different donor atoms through which it can coordinate to the central metal atom.",
      "NCERT examples include NO2^- (coordinating via N as nitro or O as nitrito) and SCN^- (coordinating via S as thiocyanato or N as isothiocyanato)."
    ],
    "hinglishMentorNote": "Ambidentate ligands ke paas do alag donor atoms hote hain, isliye wo metal se alag-alag atoms ke through jud kar linkage isomerism show karte hain. Isliye Option (A) bilkul sahi hai.",
    "shortcutTrick": "Linkage isomerism = Ambidentate ligands (NO2, SCN, CN)!"
  },
  {
    "id": "neet-s3-che-67",
    "track": "NEET",
    "subject": "Chemistry",
    "chapterId": "neet-set03-67",
    "chapterName": "Coordination - Optical Isomerism",
    "ncertRef": "NCERT 2026-27 (Coordination - Optical Isomerism)",
    "yearTag": "NEET 2022",
    "format": "MCQ",
    "difficulty": "Easy",
    "prompt": "Which of the following octahedral coordination complexes exhibits optical isomerism (enantiomerism)?",
    "options": [
      "cis-[Co(en)2Cl2]^+ and [Co(en)3]^3+",
      "trans-[Co(en)2Cl2]^+",
      "[Co(NH3)6]^3+",
      "trans-[Pt(NH3)2Cl2]"
    ],
    "correctIndex": 0,
    "solutionSteps": [
      "[Co(en)3]^3+ and cis-[Co(en)2Cl2]^+ lack a plane of symmetry, forming non-superimposable mirror images (chiral complexes).",
      "trans-[Co(en)2Cl2]^+ has a plane of symmetry and is optically inactive."
    ],
    "hinglishMentorNote": "cis-[Co(en)2Cl2]^+ optical isomerism show karta hai kyunki isme plane of symmetry nahi hoti (trans me hoti hai). Isliye Option (A) bilkul sahi answer hai.",
    "shortcutTrick": "cis-[Co(en)2Cl2]^+ = Optically active."
  },
  {
    "id": "neet-s3-che-68",
    "track": "NEET",
    "subject": "Chemistry",
    "chapterId": "neet-set03-68",
    "chapterName": "Coordination - CFSE Calculation",
    "ncertRef": "NCERT 2026-27 (Coordination - CFSE Calculation)",
    "yearTag": "NEET 2020",
    "format": "MCQ",
    "difficulty": "Moderate",
    "prompt": "For a low-spin d^6 octahedral complex in strong field ligands (e.g. [Fe(CN)6]^4-), the electronic configuration and CFSE are:",
    "options": [
      "t2g^6 eg^0, CFSE = -2.4 delta_o + 2 P",
      "t2g^4 eg^2, CFSE = -0.4 delta_o",
      "t2g^3 eg^3, CFSE = 0",
      "t2g^5 eg^1, CFSE = -1.8 delta_o"
    ],
    "correctIndex": 0,
    "solutionSteps": [
      "In strong field, pairing occurs: all 6 electrons enter t2g orbitals (t2g^6 eg^0).",
      "CFSE = 6 * (-0.4 delta_o) = -2.4 delta_o (+ extra pairing energy 2P)."
    ],
    "hinglishMentorNote": "Low spin d6 me saare 6 electrons t2g me pair ho jaate hain: 6 * (-0.4) = -2.4 delta_o. Isliye Option (A) bilkul sahi answer hai.",
    "shortcutTrick": "d^6 low spin = t2g^6 eg^0, CFSE = -2.4 delta_o."
  },
  {
    "id": "neet-s3-che-69",
    "track": "NEET",
    "subject": "Chemistry",
    "chapterId": "neet-set03-69",
    "chapterName": "GOC - Priority in IUPAC",
    "ncertRef": "NCERT 2026-27 (GOC - Priority in IUPAC)",
    "yearTag": "NEET 2023",
    "format": "MCQ",
    "difficulty": "Tough",
    "prompt": "According to IUPAC nomenclature rules, which principal functional group has the HIGHEST priority among the following?",
    "options": [
      "-COOH (Carboxylic acid)",
      "-SO3H (Sulfonic acid)",
      "-CHO (Aldehyde)",
      "-OH (Alcohol)"
    ],
    "correctIndex": 0,
    "solutionSteps": [
      "IUPAC priority order: -COOH > -SO3H > -COOR > -COCl > -CONH2 > -CN > -CHO > >C=O > -OH > -NH2 > >C=C< > -C#C-.",
      "Carboxylic acid has the highest priority."
    ],
    "hinglishMentorNote": "-COOH group IUPAC priority table me sabse top par aata hai. Isliye Option (A) bilkul sahi answer hai.",
    "shortcutTrick": "Highest priority group = -COOH."
  },
  {
    "id": "neet-s3-che-70",
    "track": "NEET",
    "subject": "Chemistry",
    "chapterId": "neet-set03-70",
    "chapterName": "GOC - Aromaticity Huckel Rule",
    "ncertRef": "NCERT 2026-27 (GOC - Aromaticity Huckel Rule)",
    "yearTag": "NEET 2024",
    "format": "MCQ",
    "difficulty": "Easy",
    "prompt": "According to Huckel rule, a planar cyclic conjugated ring system is aromatic if it contains:",
    "options": [
      "(4n + 2) pi electrons (where n = 0, 1, 2, ...)",
      "4n pi electrons",
      "(2n + 1) pi electrons",
      "4n + 1 pi electrons"
    ],
    "correctIndex": 0,
    "solutionSteps": [
      "Huckel's rule states that a cyclic, planar, completely conjugated ring system is aromatic if it contains (4n + 2) pi electrons.",
      "Here, n is an integer (n = 0, 1, 2, 3...), corresponding to 2, 6, 10, 14... pi electrons.",
      "For example, benzene has 6 pi electrons (n = 1), fulfilling Huckel's rule."
    ],
    "hinglishMentorNote": "Huckel rule ke mutabik cyclic planar conjugated system mein (4n + 2) pi electrons hone par hi molecule aromatic hota hai. Isliye Option (A) bilkul sahi hai.",
    "shortcutTrick": "Aromatic = (4n + 2) pi electrons; Anti-aromatic = 4n pi electrons!"
  },
  {
    "id": "neet-s3-che-71",
    "track": "NEET",
    "subject": "Chemistry",
    "chapterId": "neet-set03-71",
    "chapterName": "Hydrocarbons - Decarboxylation",
    "ncertRef": "NCERT 2026-27 (Hydrocarbons - Decarboxylation)",
    "yearTag": "NEET 2022",
    "format": "MCQ",
    "difficulty": "Moderate",
    "prompt": "Heating sodium propanoate (CH3CH2COONa) with soda lime (NaOH + CaO) produces:",
    "options": [
      "Ethane (CH3-CH3)",
      "Propane",
      "Methane",
      "Ethene"
    ],
    "correctIndex": 0,
    "solutionSteps": [
      "Heating a sodium carboxylate salt with soda lime (NaOH + CaO in 3:1 ratio) undergoes decarboxylation, releasing CO2 as Na2CO3.",
      "Reaction: CH3CH2COONa + NaOH (CaO, heat) -> CH3-CH3 + Na2CO3.",
      "The resulting alkane (ethane) has one less carbon atom than the parent carboxylate salt."
    ],
    "hinglishMentorNote": "Soda lime decarboxylation se ek carbon kam ho jata hai, isliye sodium propanoate (3 carbons) se ethane (2 carbons) banta hai. Isliye Option (A) bilkul sahi hai.",
    "shortcutTrick": "Soda lime decarboxylation: R-COONa -> R-H (produces alkane with 1 less carbon)!"
  },
  {
    "id": "neet-s3-che-72",
    "track": "NEET",
    "subject": "Chemistry",
    "chapterId": "neet-set03-72",
    "chapterName": "Hydrocarbons - Alkyne Acidity",
    "ncertRef": "NCERT 2026-27 (Hydrocarbons - Alkyne Acidity)",
    "yearTag": "NEET 2020",
    "format": "MCQ",
    "difficulty": "Tough",
    "prompt": "The correct decreasing order of acidic strength among Ethyne, Ethene, and Ethane is:",
    "options": [
      "HC#CH > H2C=CH2 > H3C-CH3",
      "H3C-CH3 > H2C=CH2 > HC#CH",
      "H2C=CH2 > HC#CH > H3C-CH3",
      "HC#CH = H2C=CH2 = H3C-CH3"
    ],
    "correctIndex": 0,
    "solutionSteps": [
      "Ethyne has sp hybridized carbons (50% s-character), making C highly electronegative and stabilizing the acetylide conjugate base.",
      "Ethyne > Ethene (sp2, 33% s) > Ethane (sp3, 25% s)."
    ],
    "hinglishMentorNote": "sp carbon ki electronegativity sabse high hoti hai, isliye Ethyne sabse acidic alkyne hai. Isliye Option (A) bilkul sahi answer hai.",
    "shortcutTrick": "Acidity: Ethyne (sp) > Ethene (sp2) > Ethane (sp3)."
  },
  {
    "id": "neet-s3-che-73",
    "track": "NEET",
    "subject": "Chemistry",
    "chapterId": "neet-set03-73",
    "chapterName": "Haloalkanes - Cyanide vs Isocyanide",
    "ncertRef": "NCERT 2026-27 (Haloalkanes - Cyanide vs Isocyanide)",
    "yearTag": "NEET 2021",
    "format": "MCQ",
    "difficulty": "Easy",
    "prompt": "Reaction of ethyl bromide (CH3CH2Br) with alcoholic KCN yields ethyl cyanide, whereas with AgCN it predominantly yields ethyl isocyanide because:",
    "options": [
      "KCN is ionic, attacking via carbon, while AgCN is covalent, attacking via nitrogen lone pair",
      "AgCN is an ionic compound",
      "KCN is covalent",
      "Silver has lower atomic mass"
    ],
    "correctIndex": 0,
    "solutionSteps": [
      "KCN is predominantly ionic; cyanide ion is ambidentate, attacking via carbon to form more stable C-C bond (nitrile).",
      "AgCN is predominantly covalent; carbon is covalently bonded to Ag, so nitrogen lone pair attacks, yielding isocyanide."
    ],
    "hinglishMentorNote": "KCN ke sath Cyanide (R-CN) banta hai; AgCN ke sath Isocyanide (R-NC) banta hai. Isliye Option (A) bilkul sahi answer hai.",
    "shortcutTrick": "KCN -> R-CN; AgCN -> R-NC."
  },
  {
    "id": "neet-s3-che-74",
    "track": "NEET",
    "subject": "Chemistry",
    "chapterId": "neet-set03-74",
    "chapterName": "Ethers - Williamson Failure",
    "ncertRef": "NCERT 2026-27 (Ethers - Williamson Failure)",
    "yearTag": "NEET 2024",
    "format": "MCQ",
    "difficulty": "Moderate",
    "prompt": "Reaction of tert-butyl bromide (CH3)3C-Br with sodium methoxide (CH3ONa) predominantly yields:",
    "options": [
      "2-Methylpropene (isobutylene) via elimination (E2)",
      "tert-Butyl methyl ether via SN2",
      "tert-Butyl alcohol",
      "Methanol and butane"
    ],
    "correctIndex": 0,
    "solutionSteps": [
      "Tert-butyl bromide is a tertiary (3 deg) alkyl halide with strong steric hindrance, preventing backside SN2 attack.",
      "Sodium methoxide (CH3ONa) acts as a strong base, favoring elimination over substitution.",
      "An E2 elimination mechanism occurs predominantly, yielding 2-methylpropene (isobutylene) as the major product."
    ],
    "hinglishMentorNote": "3 deg alkyl halide par steric hindrance ki wajah se SN2 nahi hota, aur CH3ONa strong base hone ke karan E2 elimination karke 2-methylpropene banata hai. Isliye Option (A) bilkul sahi hai.",
    "shortcutTrick": "3 deg alkyl halide + strong alkoxide base = E2 alkene (Williamson ether synthesis fails)!"
  },
  {
    "id": "neet-s3-che-75",
    "track": "NEET",
    "subject": "Chemistry",
    "chapterId": "neet-set03-75",
    "chapterName": "Alcohols - Hydroboration Oxidation",
    "ncertRef": "NCERT 2026-27 (Alcohols - Hydroboration Oxidation)",
    "yearTag": "NEET 2022",
    "format": "MCQ",
    "difficulty": "Tough",
    "prompt": "Hydroboration-oxidation of propene with (i) B2H6/THF and (ii) H2O2/OH^- yields:",
    "options": [
      "Propan-1-ol",
      "Propan-2-ol",
      "Propane",
      "Propanoic acid"
    ],
    "correctIndex": 0,
    "solutionSteps": [
      "Hydroboration-oxidation of an alkene results in net addition of water according to anti-Markovnikov rule.",
      "Reaction: CH3-CH=CH2 + (i) B2H6/THF (ii) H2O2/OH^- -> CH3-CH2-CH2-OH (Propan-1-ol).",
      "The addition of H and OH across the double bond is syn-addition and produces a primary alcohol from a terminal alkene."
    ],
    "hinglishMentorNote": "Hydroboration-oxidation me water ka net anti-Markovnikov addition hota hai, isliye propene se propan-1-ol banta hai. Isliye Option (A) bilkul sahi hai.",
    "shortcutTrick": "Hydroboration-oxidation = Net Anti-Markovnikov addition of H2O (Terminal alkene -> 1-ol)."
  },
  {
    "id": "neet-s3-che-76",
    "track": "NEET",
    "subject": "Chemistry",
    "chapterId": "neet-set03-76",
    "chapterName": "Alcohols - PCC Oxidation",
    "ncertRef": "NCERT 2026-27 (Alcohols - PCC Oxidation)",
    "yearTag": "NEET 2020",
    "format": "MCQ",
    "difficulty": "Easy",
    "prompt": "Pyridinium Chlorochromate (PCC) in CH2Cl2 is the reagent of choice for oxidising primary alcohols to:",
    "options": [
      "Aldehydes, without further oxidation to carboxylic acids",
      "Carboxylic acids directly",
      "Ketones",
      "Alkanes"
    ],
    "correctIndex": 0,
    "solutionSteps": [
      "PCC (Pyridinium chlorochromate, CrO3.C5H5N.HCl) in CH2Cl2 is a mild selective oxidising agent.",
      "It cleanly converts primary alcohols (R-CH2OH) into aldehydes (R-CHO) without over-oxidation to carboxylic acids.",
      "Strong oxidants like KMnO4 or K2Cr2O7 in aqueous acid oxidize primary alcohols all the way to carboxylic acids."
    ],
    "hinglishMentorNote": "PCC non-aqueous medium me primary alcohol ko aldehyde stage par hi rok deta hai aur carboxylic acid nahi banne deta. Isliye Option (A) bilkul sahi hai.",
    "shortcutTrick": "PCC = Primary alcohol to Aldehyde stopper (No acid formed)."
  },
  {
    "id": "neet-s3-che-77",
    "track": "NEET",
    "subject": "Chemistry",
    "chapterId": "neet-set03-77",
    "chapterName": "Carbonyls - Clemmensen Reduction",
    "ncertRef": "NCERT 2026-27 (Carbonyls - Clemmensen Reduction)",
    "yearTag": "NEET 2023",
    "format": "MCQ",
    "difficulty": "Moderate",
    "prompt": "Clemmensen reduction converts an aldehyde or ketone into an alkane using:",
    "options": [
      "Zinc amalgam (Zn-Hg) and concentrated HCl",
      "Hydrazine and KOH in ethylene glycol",
      "LiAlH4 in ether",
      "H2 with palladium catalyst"
    ],
    "correctIndex": 0,
    "solutionSteps": [
      "Clemmensen reduction reduces carbonyl group (>C=O) to methylene (>CH2) using zinc amalgam and concentrated hydrochloric acid.",
      "Wolff-Kishner uses basic hydrazine."
    ],
    "hinglishMentorNote": "Clemmensen reduction = Zn-Hg / conc. HCl (Acidic medium). Wolff-Kishner basic medium hota hai. Isliye Option (A) bilkul sahi answer hai.",
    "shortcutTrick": "Clemmensen = Zn-Hg / conc. HCl."
  },
  {
    "id": "neet-s3-che-78",
    "track": "NEET",
    "subject": "Chemistry",
    "chapterId": "neet-set03-78",
    "chapterName": "Aldehydes - Fehlings Solution",
    "ncertRef": "NCERT 2026-27 (Aldehydes - Fehlings Solution)",
    "yearTag": "NEET 2021",
    "format": "MCQ",
    "difficulty": "Tough",
    "prompt": "Fehling solution is reduced by aliphatic aldehydes to produce a characteristic red precipitate of:",
    "options": [
      "Cuprous oxide (Cu2O)",
      "Cupric oxide (CuO)",
      "Copper metal (Cu)",
      "Copper hydroxide"
    ],
    "correctIndex": 0,
    "solutionSteps": [
      "Fehling solution consists of Fehling A (aqueous CuSO4) and Fehling B (alkaline sodium potassium tartrate).",
      "Aliphatic aldehydes reduce Cu2+ (deep blue) to Cu+ in alkaline medium, forming an insoluble red precipitate of cuprous oxide (Cu2O).",
      "Reaction: R-CHO + 2 Cu^2+ + 5 OH^- -> R-COO^- + Cu2O(s) (red ppt) + 3 H2O."
    ],
    "hinglishMentorNote": "Aliphatic aldehydes Cu2+ ions ko Cu+ me reduce kar dete hain, jisse red Cu2O precipitate banta hai. Isliye Option (A) bilkul sahi hai.",
    "shortcutTrick": "Fehling test red ppt = Cu2O (Copper is in +1 oxidation state)."
  },
  {
    "id": "neet-s3-che-79",
    "track": "NEET",
    "subject": "Chemistry",
    "chapterId": "neet-set03-79",
    "chapterName": "Amines - Aniline Basicity",
    "ncertRef": "NCERT 2026-27 (Amines - Aniline Basicity)",
    "yearTag": "NEET 2022",
    "format": "MCQ",
    "difficulty": "Easy",
    "prompt": "Aniline is a weaker base than aliphatic primary amines (like methylamine) because:",
    "options": [
      "The lone pair of electrons on nitrogen is delocalized over the aromatic ring by resonance",
      "Aniline is insoluble in water",
      "Benzene ring has +I effect",
      "Aniline lacks hydrogen atoms"
    ],
    "correctIndex": 0,
    "solutionSteps": [
      "In aniline, the unshared lone pair of electrons on nitrogen is conjugated with the aromatic pi-electron system.",
      "Resonance delocalizes this lone pair across the ortho and para positions of the benzene ring, decreasing electron density on nitrogen.",
      "In aliphatic amines, +I inductive effect of alkyl groups keeps the lone pair localized and readily available for protonation."
    ],
    "hinglishMentorNote": "Aniline me nitrogen ka lone pair benzene ring me resonance ki wajah se delocalize ho jata hai, jisse protonation ke liye kam available rehta hai. Isliye Option (A) bilkul sahi hai.",
    "shortcutTrick": "Lone pair delocalized in benzene ring = Basicity decreases dramatically."
  },
  {
    "id": "neet-s3-che-80",
    "track": "NEET",
    "subject": "Chemistry",
    "chapterId": "neet-set03-80",
    "chapterName": "Amines - Sandmeyer Reaction",
    "ncertRef": "NCERT 2026-27 (Amines - Sandmeyer Reaction)",
    "yearTag": "NEET 2023",
    "format": "MCQ",
    "difficulty": "Moderate",
    "prompt": "Reaction of benzene diazonium chloride with CuCl in presence of HCl to form chlorobenzene is called:",
    "options": [
      "Sandmeyer reaction",
      "Gattermann reaction",
      "Wurtz-Fittig reaction",
      "Finkelstein reaction"
    ],
    "correctIndex": 0,
    "solutionSteps": [
      "Benzene diazonium chloride reacts with cuprous chloride dissolved in HCl (Cu2Cl2/HCl or CuCl/HCl) to yield chlorobenzene and N2 gas.",
      "This nucleophilic substitution of the diazonium group catalyzed by cuprous salts is known as the Sandmeyer reaction.",
      "When copper powder and HCl are used instead of cuprous halide, the reaction is called the Gattermann reaction."
    ],
    "hinglishMentorNote": "Diazonium salt se CuCl/HCl ke presence me chlorobenzene banane ko Sandmeyer reaction kehte hain. Isliye Option (A) bilkul sahi hai.",
    "shortcutTrick": "CuCl / CuBr / CuCN = Sandmeyer reaction; Cu powder = Gattermann."
  },
  {
    "id": "neet-s3-che-81",
    "track": "NEET",
    "subject": "Chemistry",
    "chapterId": "neet-set03-81",
    "chapterName": "Biomolecules - Zwitterion",
    "ncertRef": "NCERT 2026-27 (Biomolecules - Zwitterion)",
    "yearTag": "NEET 2021",
    "format": "MCQ",
    "difficulty": "Tough",
    "prompt": "In neutral aqueous solution, an amino acid exists predominantly as a dipolar ion carrying both positive and negative charges, called a:",
    "options": [
      "Zwitterion",
      "Carbocation",
      "Carbanion",
      "Free radical"
    ],
    "correctIndex": 0,
    "solutionSteps": [
      "Amino acids contain both an acidic carboxyl group (-COOH) and a basic amino group (-NH2) in the same molecule.",
      "In aqueous solution, an intramolecular proton transfer occurs: -COOH loses H^+ to form -COO^- and -NH2 gains H^+ to form -NH3^+.",
      "The resulting dipolar, overall electrically neutral species is called a Zwitterion."
    ],
    "hinglishMentorNote": "Aqueous medium me internal proton transfer se positive aur negative charges dono aate hain, jise Zwitterion kehte hain. Isliye Option (A) bilkul sahi hai.",
    "shortcutTrick": "Dipolar neutral ion of amino acid = Zwitterion (isoelectric state)."
  },
  {
    "id": "neet-s3-che-82",
    "track": "NEET",
    "subject": "Chemistry",
    "chapterId": "neet-set03-82",
    "chapterName": "Biomolecules - Chargaff Rule",
    "ncertRef": "NCERT 2026-27 (Biomolecules - Chargaff Rule)",
    "yearTag": "NEET 2024",
    "format": "MCQ",
    "difficulty": "Easy",
    "prompt": "In double-stranded DNA, if Cytosine constitutes 20% of the total nitrogenous bases, the percentage of Adenine is:",
    "options": [
      "30%",
      "20%",
      "40%",
      "60%"
    ],
    "correctIndex": 0,
    "solutionSteps": [
      "By Chargaff rule: % Guanine = % Cytosine = 20%. Total G + C = 40%.",
      "Total A + T = 100% - 40% = 60%. Since % A = % T: % Adenine = 60% / 2 = 30%."
    ],
    "hinglishMentorNote": "Chargaff rule: A=T aur G=C. C = 20% => G = 20%. Bacha 60% A aur T me aadha-aadha divide hoga (30% each). Isliye Option (A) bilkul sahi answer hai.",
    "shortcutTrick": "C = 20% => G = 20% => A = (100 - 40) / 2 = 30%."
  },
  {
    "id": "neet-s3-che-83",
    "track": "NEET",
    "subject": "Chemistry",
    "chapterId": "neet-set03-83",
    "chapterName": "Structure of Atom - Bohr Radius",
    "ncertRef": "NCERT 2026-27 (Structure of Atom - Bohr Radius)",
    "yearTag": "NEET 2020",
    "format": "MCQ",
    "difficulty": "Moderate",
    "prompt": "The radius of the first stationary orbit of hydrogen atom is 0.529 A. The radius of the n = 3 orbit of He^+ ion is:",
    "options": [
      "2.38 A",
      "1.59 A",
      "0.529 A",
      "4.76 A"
    ],
    "correctIndex": 0,
    "solutionSteps": [
      "r = r0 * (n^2 / Z). For He^+: Z = 2, n = 3.",
      "r = 0.529 * (3^2 / 2) = 0.529 * (9 / 2) = 0.529 * 4.5 = 2.38 A."
    ],
    "hinglishMentorNote": "Formula: r = 0.529 * n^2 / Z. He+ ke liye Z = 2 hota hai. Isliye Option (A) bilkul sahi answer hai.",
    "shortcutTrick": "r = 0.529 * 9 / 2 = 2.38 A."
  },
  {
    "id": "neet-s3-che-84",
    "track": "NEET",
    "subject": "Chemistry",
    "chapterId": "neet-set03-84",
    "chapterName": "Redox - Disproportionation",
    "ncertRef": "NCERT 2026-27 (Redox - Disproportionation)",
    "yearTag": "NEET 2023",
    "format": "MCQ",
    "difficulty": "Tough",
    "prompt": "Which of the following redox reactions is an example of a DISPROPORTIONATION reaction?",
    "options": [
      "2 H2O2(aq) -> 2 H2O(l) + O2(g)",
      "2 KClO3 -> 2 KCl + 3 O2",
      "CH4 + 2 O2 -> CO2 + 2 H2O",
      "Zn + CuSO4 -> ZnSO4 + Cu"
    ],
    "correctIndex": 0,
    "solutionSteps": [
      "In H2O2, oxygen is in -1 oxidation state. In H2O it is reduced to -2, and in O2 it is oxidized to 0.",
      "Since the same element (Oxygen) is simultaneously oxidized and reduced, it is disproportionation."
    ],
    "hinglishMentorNote": "Jab ek hi element oxidize aur reduce dono ho, toh Disproportionation reaction hoti hai. Isliye Option (A) bilkul sahi answer hai.",
    "shortcutTrick": "H2O2 -> H2O (-2) + O2 (0) is Disproportionation."
  },
  {
    "id": "neet-s3-che-85",
    "track": "NEET",
    "subject": "Chemistry",
    "chapterId": "neet-set03-85",
    "chapterName": "Coordination - Bridging Ligand",
    "ncertRef": "NCERT 2026-27 (Coordination - Bridging Ligand)",
    "yearTag": "NEET 2022",
    "format": "MCQ",
    "difficulty": "Easy",
    "prompt": "A ligand that can bind simultaneously to more than one metal center, connecting them together, is termed a:",
    "options": [
      "Bridging ligand",
      "Ambidentate ligand",
      "Chelating ligand",
      "Monodentate ligand"
    ],
    "correctIndex": 0,
    "solutionSteps": [
      "A bridging ligand possesses two or more donor atoms or electron pairs capable of coordinating simultaneously to two distinct metal centers.",
      "This creates a bridge or link connecting the coordination spheres of the two metals (e.g., mu-OH, mu-Cl, mu-CO).",
      "Chelating ligands bind to the same metal ion forming a ring, whereas ambidentate ligands bind through either of two different atoms to a single metal."
    ],
    "hinglishMentorNote": "Jo ligand do alag-alag metal atoms ko simultaneously jod kar bridge banata hai, use bridging ligand kehte hain. Isliye Option (A) bilkul sahi hai.",
    "shortcutTrick": "Connecting two metal centers = Bridging ligand (mu-ligand)."
  },
  {
    "id": "neet-s3-che-86",
    "track": "NEET",
    "subject": "Chemistry",
    "chapterId": "neet-set03-86",
    "chapterName": "Avogadro Hypothesis",
    "ncertRef": "NCERT 2026-27 (Avogadro Hypothesis)",
    "yearTag": "NEET 2023",
    "format": "MCQ",
    "difficulty": "Moderate",
    "prompt": "Equal volumes of all gases under identical conditions of temperature and pressure contain:",
    "options": [
      "Equal number of molecules",
      "Equal number of atoms",
      "Equal mass",
      "Equal density"
    ],
    "correctIndex": 0,
    "solutionSteps": [
      "Avogadro's hypothesis states that equal volumes of all gases under identical conditions of temperature and pressure contain equal number of molecules.",
      "Mathematically, V is directly proportional to n (number of moles/molecules) at constant T and P.",
      "The number of atoms may differ because different gas molecules have different atomicity (e.g., He vs O2)."
    ],
    "hinglishMentorNote": "Avogadro Law ke anusaar same T aur P par equal volume me hamesha barabar molecules hote hain. Isliye Option (A) bilkul sahi hai.",
    "shortcutTrick": "Avogadro's Law: Equal V at same T & P -> Equal number of molecules (N)."
  },
  {
    "id": "neet-s3-che-87",
    "track": "NEET",
    "subject": "Chemistry",
    "chapterId": "neet-set03-87",
    "chapterName": "Hund Rule of Multiplicity",
    "ncertRef": "NCERT 2026-27 (Hund Rule of Multiplicity)",
    "yearTag": "NEET 2023",
    "format": "MCQ",
    "difficulty": "Tough",
    "prompt": "Hund rule states that electron pairing in degenerate orbitals does not occur until:",
    "options": [
      "Each degenerate orbital contains one electron with parallel spins",
      "All orbitals are empty",
      "Principal quantum number changes",
      "Energy is maximum"
    ],
    "correctIndex": 0,
    "solutionSteps": [
      "Degenerate orbitals are orbitals belonging to the same subshell that have identical energy (such as px, py, pz).",
      "Hund's rule of maximum multiplicity states that pairing of electrons in degenerate orbitals does not begin until each sub-orbital is singly filled with parallel spins.",
      "This configuration maximizes exchange energy and minimizes electron-electron repulsion."
    ],
    "hinglishMentorNote": "Hund rule ke mutabik degenerate orbitals me pairing tabhi shuru hoti hai jab sabhi me ek-ek electron parallel spin ke sath aa jaye. Isliye Option (A) bilkul sahi hai.",
    "shortcutTrick": "Hund's rule = Single occupancy with parallel spins first, pairing later!"
  },
  {
    "id": "neet-s3-che-88",
    "track": "NEET",
    "subject": "Chemistry",
    "chapterId": "neet-set03-88",
    "chapterName": "Modern Periodic Law",
    "ncertRef": "NCERT 2026-27 (Modern Periodic Law)",
    "yearTag": "NEET 2023",
    "format": "MCQ",
    "difficulty": "Easy",
    "prompt": "Mendeleev arranged elements by atomic weight, whereas the Modern Periodic Law arranges elements by:",
    "options": [
      "Atomic number (Z)",
      "Mass number (A)",
      "Neutron number",
      "Valency"
    ],
    "correctIndex": 0,
    "solutionSteps": [
      "Henry Moseley investigated characteristic X-ray spectra and showed that sqrt(frequency) is linearly proportional to atomic number Z, not atomic mass.",
      "The Modern Periodic Law states that the physical and chemical properties of the elements are periodic functions of their atomic numbers (Z).",
      "Mendeleev's earlier periodic law had used atomic weight (mass number) as the fundamental organizing property."
    ],
    "hinglishMentorNote": "Modern Periodic Law Henry Moseley ne diya tha, jisme elements ko unke atomic number (Z) ke basis par arrange kiya gaya hai. Isliye Option (A) bilkul sahi hai.",
    "shortcutTrick": "Mendeleev = Atomic weight; Modern Periodic Table = Atomic number (Z)."
  },
  {
    "id": "neet-s3-che-89",
    "track": "NEET",
    "subject": "Chemistry",
    "chapterId": "neet-set03-89",
    "chapterName": "Third Law of Thermodynamics",
    "ncertRef": "NCERT 2026-27 (Third Law of Thermodynamics)",
    "yearTag": "NEET 2023",
    "format": "MCQ",
    "difficulty": "Moderate",
    "prompt": "The Third Law of Thermodynamics states that the entropy of a perfectly crystalline substance at absolute zero (0 K) is:",
    "options": [
      "Zero",
      "Infinite",
      "Negative",
      "Positive"
    ],
    "correctIndex": 0,
    "solutionSteps": [
      "The Third Law of Thermodynamics states that the entropy of a pure, perfectly crystalline substance approaches zero as temperature approaches absolute zero (0 K).",
      "At 0 K, all thermal and molecular motions cease and there is only one accessible microstate (W = 1).",
      "Using Boltzmann formula: S = k * ln(W) = k * ln(1) = 0."
    ],
    "hinglishMentorNote": "Absolute zero (0 K) par perfectly crystalline substance me poori tarah se order hota hai, isliye entropy zero hoti hai. Isliye Option (A) bilkul sahi hai.",
    "shortcutTrick": "3rd Law of Thermodynamics: At 0 K, S = 0 for a perfect crystal."
  },
  {
    "id": "neet-s3-che-90",
    "track": "NEET",
    "subject": "Chemistry",
    "chapterId": "neet-set03-90",
    "chapterName": "Salt Hydrolysis Types",
    "ncertRef": "NCERT 2026-27 (Salt Hydrolysis Types)",
    "yearTag": "NEET 2023",
    "format": "MCQ",
    "difficulty": "Tough",
    "prompt": "An aqueous solution of ammonium chloride (NH4Cl, salt of strong acid and weak base) has a pH that is:",
    "options": [
      "Less than 7 (acidic solution)",
      "Greater than 7",
      "Exactly 7",
      "Zero"
    ],
    "correctIndex": 0,
    "solutionSteps": [
      "NH4Cl is formed by neutralization of a strong acid (HCl) and a weak base (NH4OH).",
      "In aqueous solution, the cation NH4^+ undergoes hydrolysis: NH4^+ + H2O <=> NH4OH + H^+, releasing excess H^+ ions.",
      "The pH of salt of SA + WB is given by pH = 7 - 0.5 * (pKb + log C), which is strictly less than 7 at 25 deg C."
    ],
    "hinglishMentorNote": "Strong acid (HCl) aur weak base (NH4OH) ke salt ka cationic hydrolysis hota hai, jisse H+ banta hai aur pH 7 se kam (acidic) hota hai. Isliye Option (A) bilkul sahi hai.",
    "shortcutTrick": "Salt of Strong Acid + Weak Base -> Hydrolysis produces acidic solution (pH < 7)."
  },
  {
    "id": "neet-s3-che-91",
    "track": "NEET",
    "subject": "Chemistry",
    "chapterId": "neet-set03-91",
    "chapterName": "Reverse Osmosis Application",
    "ncertRef": "NCERT 2026-27 (Reverse Osmosis Application)",
    "yearTag": "NEET 2023",
    "format": "MCQ",
    "difficulty": "Easy",
    "prompt": "Desalination of seawater is commercially carried out using reverse osmosis through semi-permeable membranes made of:",
    "options": [
      "Cellulose acetate",
      "Nylon",
      "PVC",
      "Polyethylene"
    ],
    "correctIndex": 0,
    "solutionSteps": [
      "In reverse osmosis, a pressure greater than the osmotic pressure is applied to the seawater/solution side.",
      "Pure water molecules flow across the semipermeable membrane leaving dissolved salts behind.",
      "NCERT states that commercially, reverse osmosis uses a semipermeable membrane made of cellulose acetate supported over a suitable porous base."
    ],
    "hinglishMentorNote": "NCERT ke anusaar seawater desalination me reverse osmosis ke liye cellulose acetate ki semipermeable membrane use hoti hai. Isliye Option (A) bilkul sahi hai.",
    "shortcutTrick": "Reverse Osmosis membrane = Cellulose acetate (NCERT direct fact)."
  },
  {
    "id": "neet-s3-che-92",
    "track": "NEET",
    "subject": "Chemistry",
    "chapterId": "neet-set03-92",
    "chapterName": "Rusting Mechanism",
    "ncertRef": "NCERT 2026-27 (Rusting Mechanism)",
    "yearTag": "NEET 2023",
    "format": "MCQ",
    "difficulty": "Moderate",
    "prompt": "During the electrochemical corrosion (rusting) of iron, the reaction occurring at the anode is:",
    "options": [
      "Fe(s) -> Fe^2+(aq) + 2 e^- (Oxidation)",
      "O2 + 4 H^+ + 4 e^- -> 2 H2O",
      "Fe^2+ + 2 e^- -> Fe",
      "H2 -> 2 H^+ + 2 e^-"
    ],
    "correctIndex": 0,
    "solutionSteps": [
      "Electrochemical rusting of iron involves oxidation at the anodic site: Fe(s) -> Fe^2+(aq) + 2 e^-.",
      "Electrons released at the anode migrate through metal to cathodic spots where oxygen reduction occurs: O2 + 4 H^+ + 4 e^- -> 2 H2O.",
      "Fe^2+ ions are subsequently further oxidised by atmospheric oxygen to hydrated ferric oxide (rust, Fe2O3.xH2O)."
    ],
    "hinglishMentorNote": "Corrosion ek electrochemical cell jaisa hai jisme anode par iron ka oxidation hokar Fe^2+ banta hai. Isliye Option (A) bilkul sahi hai.",
    "shortcutTrick": "Anode = Always Oxidation: Fe(s) -> Fe^2+ + 2 e^-."
  },
  {
    "id": "neet-s3-che-93",
    "track": "NEET",
    "subject": "Chemistry",
    "chapterId": "neet-set03-93",
    "chapterName": "Collision Theory Frequency",
    "ncertRef": "NCERT 2026-27 (Collision Theory Frequency)",
    "yearTag": "NEET 2023",
    "format": "MCQ",
    "difficulty": "Tough",
    "prompt": "In collision theory, the rate of reaction is given by Rate = Z_AB * exp(-Ea / RT). The factor Z_AB represents the:",
    "options": [
      "Collision frequency of reacting molecules",
      "Steric factor",
      "Activation energy",
      "Equilibrium constant"
    ],
    "correctIndex": 0,
    "solutionSteps": [
      "In collision theory, the reaction rate equation is expressed as Rate = Z_AB * exp(-Ea / RT).",
      "Z_AB represents the collision frequency, which is the total number of collisions per second per unit volume of the reaction mixture.",
      "The term exp(-Ea / RT) gives the fraction of collisions having kinetic energy greater than or equal to activation energy Ea."
    ],
    "hinglishMentorNote": "Collision theory equation me Z_AB reactant molecules A aur B ke collision frequency ko darshata hai. Isliye Option (A) bilkul sahi hai.",
    "shortcutTrick": "Z_AB = Collision frequency (collisions per second per unit volume)."
  },
  {
    "id": "neet-s3-che-94",
    "track": "NEET",
    "subject": "Chemistry",
    "chapterId": "neet-set03-94",
    "chapterName": "Wolf-Kishner Reduction",
    "ncertRef": "NCERT 2026-27 (Wolf-Kishner Reduction)",
    "yearTag": "NEET 2023",
    "format": "MCQ",
    "difficulty": "Easy",
    "prompt": "Wolff-Kishner reduction reduces carbonyl compounds to alkanes by heating with hydrazine in presence of:",
    "options": [
      "KOH in ethylene glycol",
      "Conc. HCl and Zn",
      "NaBH4",
      "LiAlH4"
    ],
    "correctIndex": 0,
    "solutionSteps": [
      "Wolff-Kishner reduction converts carbonyl groups (>C=O) of aldehydes and ketones into methylene groups (>CH2).",
      "The carbonyl compound is first treated with hydrazine (NH2NH2) to form a hydrazone intermediate.",
      "Subsequent heating of the hydrazone with a strong base (KOH) in a high-boiling solvent like ethylene glycol at 453-473 K releases N2 gas and forms the alkane."
    ],
    "hinglishMentorNote": "Wolff-Kishner reduction me carbonyl compound ko hydrazine ke sath react karke KOH aur ethylene glycol me heat karte hain. Isliye Option (A) bilkul sahi hai.",
    "shortcutTrick": "Wolff-Kishner = Hydrazine + KOH in ethylene glycol (Alkaline reduction to alkane)."
  },
  {
    "id": "neet-s3-che-95",
    "track": "NEET",
    "subject": "Chemistry",
    "chapterId": "neet-set03-95",
    "chapterName": "Hell-Volhard-Zelinsky Alpha Hydrogen",
    "ncertRef": "NCERT 2026-27 (Hell-Volhard-Zelinsky Alpha Hydrogen)",
    "yearTag": "NEET 2023",
    "format": "MCQ",
    "difficulty": "Moderate",
    "prompt": "Which of the following carboxylic acids CANNOT undergo Hell-Volhard-Zelinsky (HVZ) reaction?",
    "options": [
      "Trimethylacetic acid (pivalic acid)",
      "Propanoic acid",
      "Ethanoic acid",
      "2-Methylpropanoic acid"
    ],
    "correctIndex": 0,
    "solutionSteps": [
      "The Hell-Volhard-Zelinsky (HVZ) reaction substitutes an alpha-hydrogen of a carboxylic acid with a halogen using X2 and red phosphorus.",
      "The reaction strictly requires the presence of at least one alpha-hydrogen on the alpha-carbon atom adjacent to -COOH.",
      "Trimethylacetic acid (pivalic acid, (CH3)3C-COOH) has a quaternary alpha-carbon with zero alpha-hydrogens, making the reaction impossible."
    ],
    "hinglishMentorNote": "HVZ reaction ke liye alpha-hydrogen ka hona zaroori hai. Pivalic acid me koi alpha-H nahi hota, isliye yeh HVZ nahi deta. Isliye Option (A) bilkul sahi hai.",
    "shortcutTrick": "No alpha-H = No HVZ reaction (e.g., Pivalic acid, Benzoic acid, Formic acid)."
  },
  {
    "id": "neet-s3-che-96",
    "track": "NEET",
    "subject": "Chemistry",
    "chapterId": "neet-set03-96",
    "chapterName": "DNA Purines vs Pyrimidines",
    "ncertRef": "NCERT 2026-27 (DNA Purines vs Pyrimidines)",
    "yearTag": "NEET 2023",
    "format": "MCQ",
    "difficulty": "Tough",
    "prompt": "In DNA, which of the following bases are classified as PURINES containing a double-ring structure?",
    "options": [
      "Adenine and Guanine",
      "Cytosine and Thymine",
      "Uracil and Cytosine",
      "Thymine and Guanine"
    ],
    "correctIndex": 0,
    "solutionSteps": [
      "Nitrogenous bases are categorized into two structural classes: purines and pyrimidines.",
      "Purines possess a double-ring structure consisting of a six-membered pyrimidine ring fused to a five-membered imidazole ring.",
      "In DNA, the purine bases are Adenine (A) and Guanine (G), whereas Cytosine (C) and Thymine (T) are single-ring pyrimidines."
    ],
    "hinglishMentorNote": "DNA me do double-ring wale purines hote hain: Adenine aur Guanine. Isliye Option (A) bilkul sahi hai.",
    "shortcutTrick": "Pure As Gold = Purines are Adenine & Guanine (Double-ring)."
  },
  {
    "id": "neet-s3-che-97",
    "track": "NEET",
    "subject": "Chemistry",
    "chapterId": "neet-set03-97",
    "chapterName": "Acid Rain Component",
    "ncertRef": "NCERT 2026-27 (Acid Rain Component)",
    "yearTag": "NEET 2023",
    "format": "MCQ",
    "difficulty": "Easy",
    "prompt": "Acid rain has a pH typically below 5.6 and is primarily caused by atmospheric emissions of:",
    "options": [
      "SO2 and NO2 forming sulfuric and nitric acids",
      "CO2 and CO",
      "Ozone and methane",
      "Chlorofluorocarbons"
    ],
    "correctIndex": 0,
    "solutionSteps": [
      "Normal rain has a pH around 5.6 due to the dissolution of atmospheric CO2 forming weak carbonic acid (H2CO3).",
      "When rain pH drops below 5.6, it is classified as acid rain, caused by emissions of SO2 and NO2 from burning fossil fuels.",
      "Atmospheric oxidation and hydration convert these gases into strong acids: 2 SO2 + O2 + 2 H2O -> 2 H2SO4 and 4 NO2 + O2 + 2 H2O -> 4 HNO3."
    ],
    "hinglishMentorNote": "Acid rain ke mukhya kaaran SO2 aur NO2 hain, jo atmosphere me paani se react karke H2SO4 aur HNO3 banate hain. Isliye Option (A) bilkul sahi hai.",
    "shortcutTrick": "Acid rain precursors = SO2 and NO2 (Causes pH < 5.6)."
  },
  {
    "id": "neet-s3-che-98",
    "track": "NEET",
    "subject": "Chemistry",
    "chapterId": "neet-set03-98",
    "chapterName": "Haloalkanes - Finkelstein Reaction",
    "ncertRef": "NCERT 2026-27 (Haloalkanes - Finkelstein Reaction)",
    "yearTag": "NEET 2023",
    "format": "MCQ",
    "difficulty": "Moderate",
    "prompt": "The synthesis of alkyl iodides by reacting alkyl chlorides or bromides with NaI in dry acetone is called:",
    "options": [
      "Finkelstein reaction",
      "Swarts reaction",
      "Wurtz reaction",
      "Fittig reaction"
    ],
    "correctIndex": 0,
    "solutionSteps": [
      "Alkyl iodides are synthesized by reacting alkyl chlorides or alkyl bromides with sodium iodide (NaI) in dry acetone.",
      "Reaction: R-X + NaI (dry acetone) -> R-I + NaX(s) (where X = Cl or Br).",
      "NaCl and NaBr are insoluble and precipitate in dry acetone, driving the equilibrium forward according to Le Chatelier's principle."
    ],
    "hinglishMentorNote": "Alkyl chloride ya bromide ko NaI/dry acetone ke sath react karwa ke iodide banane ko Finkelstein reaction kehte hain. Isliye Option (A) bilkul sahi hai.",
    "shortcutTrick": "NaI in dry acetone = Finkelstein reaction (Halogen exchange to synthesize R-I)."
  },
  {
    "id": "neet-s3-che-99",
    "track": "NEET",
    "subject": "Chemistry",
    "chapterId": "neet-set03-99",
    "chapterName": "Swarts Reaction",
    "ncertRef": "NCERT 2026-27 (Swarts Reaction)",
    "yearTag": "NEET 2023",
    "format": "MCQ",
    "difficulty": "Tough",
    "prompt": "Alkyl fluorides are best synthesized by heating alkyl chlorides or bromides in presence of metallic fluorides (AgF, Hg2F2) in the:",
    "options": [
      "Swarts reaction",
      "Finkelstein reaction",
      "Frankland reaction",
      "Ullmann reaction"
    ],
    "correctIndex": 0,
    "solutionSteps": [
      "Synthesis of alkyl fluorides by direct fluorination is too violent to control.",
      "Heating alkyl chlorides or bromides in the presence of heavy metal fluorides (AgF, Hg2F2, CoF3, or SbF3) cleanly yields alkyl fluorides.",
      "Reaction: R-Br + AgF -> R-F + AgBr. This specific halogen exchange is known as the Swarts reaction."
    ],
    "hinglishMentorNote": "Metallic fluorides (jaise AgF) ke sath alkyl halides ko heat karke alkyl fluoride banana Swarts reaction kehlata hai. Isliye Option (A) bilkul sahi hai.",
    "shortcutTrick": "Swarts reaction = Synthesis of alkyl Fluorides using AgF / Hg2F2."
  },
  {
    "id": "neet-s3-che-100",
    "track": "NEET",
    "subject": "Chemistry",
    "chapterId": "neet-set03-100",
    "chapterName": "Polymer - Peptide Linkage Number",
    "ncertRef": "NCERT 2026-27 (Polymer - Peptide Linkage Number)",
    "yearTag": "NEET 2023",
    "format": "MCQ",
    "difficulty": "Easy",
    "prompt": "A tripeptide molecule formed by condensation of three amino acids contains how many peptide bonds?",
    "options": [
      "2 peptide bonds",
      "3 peptide bonds",
      "1 peptide bond",
      "4 peptide bonds"
    ],
    "correctIndex": 0,
    "solutionSteps": [
      "A peptide bond (-CO-NH-) forms through condensation between the alpha-carboxyl group of one amino acid and the alpha-amino group of another with loss of water.",
      "In any linear peptide chain containing n amino acid residues, the number of peptide bonds formed is always (n - 1).",
      "For a tripeptide, n = 3 amino acids, so the number of peptide bonds = 3 - 1 = 2 peptide bonds."
    ],
    "hinglishMentorNote": "Teen amino acids ke aapas me judne par 2 peptide (-CO-NH-) linkages banti hain. Isliye Option (A) bilkul sahi hai.",
    "shortcutTrick": "Linear peptide bonds = (Number of amino acid residues - 1) = 3 - 1 = 2."
  },
  {
    "id": "neet-s3-bot-101",
    "track": "NEET",
    "subject": "Biology",
    "chapterId": "neet-set03-101",
    "chapterName": "Taxonomic Hierarchy",
    "ncertRef": "NCERT 2026-27 (Taxonomic Hierarchy)",
    "yearTag": "NEET 2023",
    "format": "MCQ",
    "difficulty": "Moderate",
    "prompt": "The correct ascending hierarchical sequence of obligate taxonomic categories from lowest to highest is:",
    "options": [
      "Species -> Genus -> Family -> Order -> Class -> Division -> Kingdom",
      "Species -> Family -> Genus -> Order -> Class -> Kingdom",
      "Kingdom -> Division -> Class -> Order -> Family -> Genus -> Species",
      "Species -> Genus -> Order -> Family -> Class -> Kingdom"
    ],
    "correctIndex": 0,
    "solutionSteps": [
      "NCERT Chapter 'The Living World' defines 7 obligate taxonomic categories arranged in a hierarchical order.",
      "Ascending order (from lowest rank to highest rank) is: Species -> Genus -> Family -> Order -> Class -> Division (for plants) -> Kingdom.",
      "As we go from species to kingdom, the number of common characteristics decreases while generality increases."
    ],
    "hinglishMentorNote": "Taxonomic hierarchy ka sahi ascending order Species se shuru hokar Kingdom tak jata hai. Isliye Option (A) bilkul sahi hai.",
    "shortcutTrick": "Ascending hierarchy: Species -> Genus -> Family -> Order -> Class -> Division -> Kingdom."
  },
  {
    "id": "neet-s3-bot-102",
    "track": "NEET",
    "subject": "Biology",
    "chapterId": "neet-set03-102",
    "chapterName": "Binomial Nomenclature",
    "ncertRef": "NCERT 2026-27 (Binomial Nomenclature)",
    "yearTag": "NEET 2020",
    "format": "MCQ",
    "difficulty": "Tough",
    "prompt": "In binomial nomenclature introduced by Carolus Linnaeus, the scientific name of Mangifera indica L. indicates that:",
    "options": [
      "Mangifera is Genus, indica is specific epithet, and L. denotes Linnaeus who first described it",
      "indica is genus and Mangifera is species",
      "L. stands for Latin language",
      "Both words must be capitalized"
    ],
    "correctIndex": 0,
    "solutionSteps": [
      "In Linnaean binomial nomenclature, the first word denotes the Genus and starts with a capital letter (Mangifera).",
      "The second word denotes the specific epithet and begins with a small letter (indica).",
      "The abbreviated author name 'L.' appears in Roman type at the end, indicating that the species was first described by Carolus Linnaeus."
    ],
    "hinglishMentorNote": "NCERT ke niyamon ke mutabik pehla naam Genus, doosra species epithet aur end me 'L.' scientist Linnaeus ka abbreviated name hai. Isliye Option (A) bilkul sahi hai.",
    "shortcutTrick": "Binomial rule: Genus (Capital) + specific epithet (small) + Author citation (L. = Linnaeus)."
  },
  {
    "id": "neet-s3-bot-103",
    "track": "NEET",
    "subject": "Biology",
    "chapterId": "neet-set03-103",
    "chapterName": "Cyanobacteria - Heterocysts",
    "ncertRef": "NCERT 2026-27 (Cyanobacteria - Heterocysts)",
    "yearTag": "NEET 2021",
    "format": "MCQ",
    "difficulty": "Easy",
    "prompt": "Cyanobacteria (like Nostoc and Anabaena) fix atmospheric nitrogen in specialized thick-walled, anaerobic cells called:",
    "options": [
      "Heterocysts",
      "Akinetes",
      "Hormogonia",
      "Trichomes"
    ],
    "correctIndex": 0,
    "solutionSteps": [
      "Cyanobacteria like Nostoc and Anabaena fix atmospheric nitrogen in specialized, thick-walled cells known as heterocysts.",
      "The enzyme nitrogenase is extremely oxygen-sensitive and gets permanently inactivated in presence of O2.",
      "Heterocysts lack PS II (no O2 evolution) and possess thick walls impermeable to oxygen, creating an essential anaerobic microenvironment for N2 fixation."
    ],
    "hinglishMentorNote": "Nostoc aur Anabaena me nitrogen fixation ke liye oxygen-impermeable specialized cells hote hain jinhe heterocysts kehte hain. Isliye Option (A) bilkul sahi hai.",
    "shortcutTrick": "Nitrogen fixation in Nostoc/Anabaena = Heterocysts (thick-walled anaerobic cells)."
  },
  {
    "id": "neet-s3-bot-104",
    "track": "NEET",
    "subject": "Biology",
    "chapterId": "neet-set03-104",
    "chapterName": "Chrysophytes - Diatoms",
    "ncertRef": "NCERT 2026-27 (Chrysophytes - Diatoms)",
    "yearTag": "NEET 2024",
    "format": "MCQ",
    "difficulty": "Moderate",
    "prompt": "Diatomaceous earth, which is gritty and used in filtration of oils and syrups, is formed by accumulated siliceous walls of:",
    "options": [
      "Diatoms (Chrysophytes)",
      "Dinoflagellates",
      "Euglenoids",
      "Slime moulds"
    ],
    "correctIndex": 0,
    "solutionSteps": [
      "Diatoms are photosynthetic protists placed under Chrysophytes along with desmids (golden algae).",
      "Their cell walls contain silica and form two thin overlapping shells that fit together like a soapbox, making them indestructible.",
      "Accumulated siliceous walls over billions of years form diatomaceous earth, which is gritty and used for filtration of oils and syrups."
    ],
    "hinglishMentorNote": "Diatoms ki cell wall silica se bani indestructible hoti hai, jo jama hokar diatomaceous earth banati hai. Isliye Option (A) bilkul sahi hai.",
    "shortcutTrick": "Diatom = Silica Soapbox = Diatomaceous earth"
  },
  {
    "id": "neet-s3-bot-105",
    "track": "NEET",
    "subject": "Biology",
    "chapterId": "neet-set03-105",
    "chapterName": "Protozoans - Trypanosoma",
    "ncertRef": "NCERT 2026-27 (Protozoans - Trypanosoma)",
    "yearTag": "NEET 2022",
    "format": "MCQ",
    "difficulty": "Tough",
    "prompt": "Sleeping sickness (trypanosomiasis) in humans is caused by which flagellated parasitic protozoan transmitted by the tsetse fly?",
    "options": [
      "Trypanosoma gambiense",
      "Entamoeba histolytica",
      "Plasmodium vivax",
      "Leishmania donovani"
    ],
    "correctIndex": 0,
    "solutionSteps": [
      "Flagellated protozoans include parasitic forms with flagella that cause debilitating human diseases.",
      "Trypanosoma gambiense is an intercellular flagellated parasite transmitted through the bite of the tsetse fly (Glossina).",
      "It attacks the central nervous system, causing African sleeping sickness (trypanosomiasis)."
    ],
    "hinglishMentorNote": "Sleeping sickness flagellated protozoan Trypanosoma gambiense se hota hai jise tsetse fly transmit karti hai. Isliye Option (A) bilkul sahi hai.",
    "shortcutTrick": "Try to Sleep = Trypanosoma causes Sleeping sickness"
  },
  {
    "id": "neet-s3-bot-106",
    "track": "NEET",
    "subject": "Biology",
    "chapterId": "neet-set03-106",
    "chapterName": "Algae - Phycoerythrin",
    "ncertRef": "NCERT 2026-27 (Algae - Phycoerythrin)",
    "yearTag": "NEET 2023",
    "format": "MCQ",
    "difficulty": "Easy",
    "prompt": "Red algae (Rhodophyceae) are capable of thriving at great depths in oceans where very little light penetrates due to the abundance of pigment:",
    "options": [
      "r-Phycoerythrin",
      "Chlorophyll b",
      "Fucoxanthin",
      "Laminarin"
    ],
    "correctIndex": 0,
    "solutionSteps": [
      "Red algae (Rhodophyceae) contain chlorophyll a, d, and the predominant red accessory pigment r-phycoerythrin.",
      "r-Phycoerythrin effectively absorbs deep-penetrating short-wavelength blue-green light.",
      "This special adaptation allows red algae to thrive at profound oceanic depths where little light penetrates."
    ],
    "hinglishMentorNote": "Red algae me r-phycoerythrin pigment hota hai jo samundar ki gehrai me aane wali blue light ko absorb kar leta hai. Isliye Option (A) bilkul sahi hai.",
    "shortcutTrick": "Red algae = r-Phycoerythrin (Deep sea survivor)"
  },
  {
    "id": "neet-s3-bot-107",
    "track": "NEET",
    "subject": "Biology",
    "chapterId": "neet-set03-107",
    "chapterName": "Bryophytes - Gemma Cups",
    "ncertRef": "NCERT 2026-27 (Bryophytes - Gemma Cups)",
    "yearTag": "NEET 2021",
    "format": "MCQ",
    "difficulty": "Moderate",
    "prompt": "In the liverwort Marchantia, asexual reproduction occurs by specialized multicellular, green vegetative structures called:",
    "options": [
      "Gemmae (borne in gemma cups)",
      "Protonema",
      "Conidia",
      "Zoospores"
    ],
    "correctIndex": 0,
    "solutionSteps": [
      "In the liverwort Marchantia, asexual reproduction occurs via fragmentation and specialized vegetative buds called gemmae.",
      "Gemmae are green, multicellular, asexual buds produced inside gemma cups on the dorsal surface of the thallus.",
      "Upon detachment from the parent thallus, each gemma germinates directly into a new individual."
    ],
    "hinglishMentorNote": "Marchantia me asexual reproduction green aur multicellular gemmae se hota hai jo gemma cups me bante hain. Isliye Option (A) bilkul sahi hai.",
    "shortcutTrick": "Marchantia Gemma cups = Green Multicellular Gemmae"
  },
  {
    "id": "neet-s3-bot-108",
    "track": "NEET",
    "subject": "Biology",
    "chapterId": "neet-set03-108",
    "chapterName": "Pteridophytes - Vascular Tissues",
    "ncertRef": "NCERT 2026-27 (Pteridophytes - Vascular Tissues)",
    "yearTag": "NEET 2024",
    "format": "MCQ",
    "difficulty": "Tough",
    "prompt": "The first terrestrial plants to possess vascular tissues (xylem and phloem) are the:",
    "options": [
      "Pteridophytes (Ferns and Horsetails)",
      "Bryophytes",
      "Gymnosperms",
      "Algae"
    ],
    "correctIndex": 0,
    "solutionSteps": [
      "Algae and bryophytes are non-vascular plants lacking true conducting tissues.",
      "Evolutionarily, pteridophytes (ferns and horsetails) are the first terrestrial plants to possess vascular tissues (xylem and phloem).",
      "These vascular tissues provided the structural support and water conduction required for life on land."
    ],
    "hinglishMentorNote": "Evolution me sabse pehle vascular tissues (xylem aur phloem) pteridophytes ke paas develop hue the. Isliye Option (A) bilkul sahi hai.",
    "shortcutTrick": "First Vascular Land Plants = Pteridophytes"
  },
  {
    "id": "neet-s3-bot-109",
    "track": "NEET",
    "subject": "Biology",
    "chapterId": "neet-set03-109",
    "chapterName": "Root Regions",
    "ncertRef": "NCERT 2026-27 (Root Regions)",
    "yearTag": "NEET 2022",
    "format": "MCQ",
    "difficulty": "Easy",
    "prompt": "Root hairs that absorb water and mineral nutrients from soil arise exclusively from the epidermal cells of which root zone?",
    "options": [
      "Region of maturation",
      "Region of elongation",
      "Region of meristematic activity",
      "Root cap"
    ],
    "correctIndex": 0,
    "solutionSteps": [
      "The root tip is divided into the root cap, region of meristematic activity, region of elongation, and region of maturation.",
      "In the region of maturation, epidermal cells undergo differentiation and maturation.",
      "Certain epidermal cells in this zone extend outwards as fine, delicate, unicellular root hairs that absorb water and minerals."
    ],
    "hinglishMentorNote": "Root hairs epidermal cells se sirf region of maturation me bante hain aur water-mineral absorb karte hain. Isliye Option (A) bilkul sahi hai.",
    "shortcutTrick": "Maturation zone = Hair zone (Unicellular Root Hairs)"
  },
  {
    "id": "neet-s3-bot-110",
    "track": "NEET",
    "subject": "Biology",
    "chapterId": "neet-set03-110",
    "chapterName": "Stem Modifications - Underground",
    "ncertRef": "NCERT 2026-27 (Stem Modifications - Underground)",
    "yearTag": "NEET 2020",
    "format": "MCQ",
    "difficulty": "Moderate",
    "prompt": "In ginger and turmeric, the underground modified stem that stores food and functions as an organ of perennation is a:",
    "options": [
      "Rhizome",
      "Tuber",
      "Bulb",
      "Corm"
    ],
    "correctIndex": 0,
    "solutionSteps": [
      "Underground stems are modified for food storage and to act as perennating organs during unfavorable seasons.",
      "In ginger (Zingiber officinale) and turmeric (Curcuma longa), this modified underground stem is a rhizome.",
      "Rhizomes grow horizontally beneath the soil surface and possess distinct nodes, internodes, and scale leaves."
    ],
    "hinglishMentorNote": "Ginger aur turmeric me horizontal underground stem rhizome hota hai jo food store aur perennation karta hai. Isliye Option (A) bilkul sahi hai.",
    "shortcutTrick": "Ginger and Turmeric = Fleshy underground Rhizome"
  },
  {
    "id": "neet-s3-bot-111",
    "track": "NEET",
    "subject": "Biology",
    "chapterId": "neet-set03-111",
    "chapterName": "Phyllotaxy Types",
    "ncertRef": "NCERT 2026-27 (Phyllotaxy Types)",
    "yearTag": "NEET 2023",
    "format": "MCQ",
    "difficulty": "Tough",
    "prompt": "Whorled phyllotaxy, in which more than two leaves arise at a single node forming a whorl, is observed in:",
    "options": [
      "Alstonia",
      "Calotropis",
      "Mustard",
      "China rose"
    ],
    "correctIndex": 0,
    "solutionSteps": [
      "Phyllotaxy describes the pattern of arrangement of leaves on a stem or branch.",
      "In whorled phyllotaxy, more than two leaves arise at a single node and form a complete whorl (circle).",
      "NCERT highlights Alstonia (devil tree) as the classic botanical example of whorled phyllotaxy."
    ],
    "hinglishMentorNote": "Alstonia me ek hi node se do se zyada leaves nikal kar poora circle (whorl) banati hain. Isliye Option (A) bilkul sahi hai.",
    "shortcutTrick": "Whorled = Alstonia (All leaves in a Whorl)"
  },
  {
    "id": "neet-s3-bot-112",
    "track": "NEET",
    "subject": "Biology",
    "chapterId": "neet-set03-112",
    "chapterName": "Floral Formula - Solanaceae",
    "ncertRef": "NCERT 2026-27 (Floral Formula - Solanaceae)",
    "yearTag": "NEET 2021",
    "format": "MCQ",
    "difficulty": "Easy",
    "prompt": "Persistent calyx, bicarpellary syncarpous superior ovary with oblique septum and swollen placenta are hallmarks of family:",
    "options": [
      "Solanaceae (Potato/Tomato/Brinjal family)",
      "Fabaceae",
      "Liliaceae",
      "Malvaceae"
    ],
    "correctIndex": 0,
    "solutionSteps": [
      "Family Solanaceae (potato/tomato family) possesses a bicarpellary, syncarpous, superior ovary with axile placentation.",
      "Characteristic anatomical features include a distinctly swollen placenta and an oblique septum oriented at 45 degrees.",
      "The calyx is gamosepalous and persistent, remaining attached even in the mature fruit (e.g., brinjal and tomato)."
    ],
    "hinglishMentorNote": "Oblique septum, swollen placenta aur persistent calyx Solanaceae family ke sabse khaas features hain. Isliye Option (A) bilkul sahi hai.",
    "shortcutTrick": "Solanaceae = Swollen Placenta + Oblique Septum"
  },
  {
    "id": "neet-s3-bot-113",
    "track": "NEET",
    "subject": "Biology",
    "chapterId": "neet-set03-113",
    "chapterName": "Floral Morphology - Fabaceae",
    "ncertRef": "NCERT 2026-27 (Floral Morphology - Fabaceae)",
    "yearTag": "NEET 2024",
    "format": "MCQ",
    "difficulty": "Moderate",
    "prompt": "In the papilionaceous flower of Family Fabaceae (Pea/Bean), the corolla consists of 5 petals with vexillary aestivation arranged as:",
    "options": [
      "One large standard (vexillum), two lateral wings (alae), and two fused keel petals (carina)",
      "Five equal petals",
      "Valvate petals with twisted edges",
      "Four free petals and one spur"
    ],
    "correctIndex": 0,
    "solutionSteps": [
      "The papilionaceous corolla of Family Fabaceae exhibits vexillary (descending imbricate) aestivation with 5 distinct petals.",
      "The largest posterior petal is the standard (vexillum), which overlaps two lateral petals called wings (alae).",
      "The wings further overlap two smallest anterior petals fused together to form a boat-shaped keel (carina)."
    ],
    "hinglishMentorNote": "Fabaceae me 1 posterior standard (vexillum), 2 lateral wings (alae) aur 2 anterior fused keel (carina) hote hain. Isliye Option (A) bilkul sahi hai.",
    "shortcutTrick": "Vexillary arrangement: 1 Standard + 2 Wings + 2 Keel [1 + 2 + (2)]"
  },
  {
    "id": "neet-s3-bot-114",
    "track": "NEET",
    "subject": "Biology",
    "chapterId": "neet-set03-114",
    "chapterName": "Plant Anatomy - Dicot Stem Bundles",
    "ncertRef": "NCERT 2026-27 (Plant Anatomy - Dicot Stem Bundles)",
    "yearTag": "NEET 2022",
    "format": "MCQ",
    "difficulty": "Tough",
    "prompt": "Vascular bundles in a typical dicotyledonous stem are arranged in a ring and are described as:",
    "options": [
      "Conjoint, collateral, and open (with intrafascicular cambium)",
      "Conjoint, collateral, and closed",
      "Radial and exarch",
      "Concentric"
    ],
    "correctIndex": 0,
    "solutionSteps": [
      "In a dicotyledonous stem, vascular bundles are arranged in a characteristic ring surrounding the central pith.",
      "Each bundle is conjoint and collateral because xylem and phloem lie on the same radial line with phloem on the outside.",
      "The presence of intrafascicular cambium between xylem and phloem makes the bundle open for secondary growth."
    ],
    "hinglishMentorNote": "Dicot stem me cambium hone ki wajah se bundle 'open' hota hai aur xylem-phloem same radius par 'conjoint' hote hain. Isliye Option (A) bilkul sahi hai.",
    "shortcutTrick": "Dicot stem = Ring + Conjoint, Collateral, Open (Cambium Open for growth)"
  },
  {
    "id": "neet-s3-bot-115",
    "track": "NEET",
    "subject": "Biology",
    "chapterId": "neet-set03-115",
    "chapterName": "Plant Anatomy - Periderm Structure",
    "ncertRef": "NCERT 2026-27 (Plant Anatomy - Periderm Structure)",
    "yearTag": "NEET 2020",
    "format": "MCQ",
    "difficulty": "Easy",
    "prompt": "During secondary growth in dicot stems, the phellogen (cork cambium) cuts off phellem (cork) towards the outside and which tissue towards the inside?",
    "options": [
      "Phelloderm (secondary cortex)",
      "Secondary phloem",
      "Primary xylem",
      "Endodermis"
    ],
    "correctIndex": 0,
    "solutionSteps": [
      "During secondary growth in dicot stems, cork cambium (phellogen) develops in the outer cortex.",
      "Phellogen cuts off cells on both surfaces: cells towards the outside differentiate into suberized cork (phellem).",
      "Cells cut off towards the inside differentiate into parenchymatous secondary cortex, known as phelloderm."
    ],
    "hinglishMentorNote": "Phellogen bahar cork (phellem) aur andar secondary cortex (phelloderm) banata hai. Isliye Option (A) bilkul sahi hai.",
    "shortcutTrick": "Phellem (bahar) <-- Phellogen (cambium) --> Phelloderm (andar)"
  },
  {
    "id": "neet-s3-bot-116",
    "track": "NEET",
    "subject": "Biology",
    "chapterId": "neet-set03-116",
    "chapterName": "Cell Theory - Rudolf Virchow",
    "ncertRef": "NCERT 2026-27 (Cell Theory - Rudolf Virchow)",
    "yearTag": "NEET 2021",
    "format": "MCQ",
    "difficulty": "Moderate",
    "prompt": "The aphorism \"Omnis cellula-e cellula\" (all cells arise from pre-existing cells) which modified the classic Cell Theory was proposed by:",
    "options": [
      "Rudolf Virchow (1855)",
      "Theodor Schwann",
      "Matthias Schleiden",
      "Robert Hooke"
    ],
    "correctIndex": 0,
    "solutionSteps": [
      "Schleiden (1838) and Schwann (1839) proposed the cell theory but could not explain the origin of new cells.",
      "In 1855, Rudolf Virchow demonstrated that cells divide and new cells arise from pre-existing cells (Omnis cellula-e cellula).",
      "Virchow's contribution finalized and modernized the Cell Theory."
    ],
    "hinglishMentorNote": "Rudolf Virchow ne 1855 me bataya ki naye cells pehle se maujood cells ke division se bante hain. Isliye Option (A) bilkul sahi hai.",
    "shortcutTrick": "Virchow (1855) = Omnis cellula-e cellula"
  },
  {
    "id": "neet-s3-bot-117",
    "track": "NEET",
    "subject": "Biology",
    "chapterId": "neet-set03-117",
    "chapterName": "Bacterial Cell - Mesosomes",
    "ncertRef": "NCERT 2026-27 (Bacterial Cell - Mesosomes)",
    "yearTag": "NEET 2024",
    "format": "MCQ",
    "difficulty": "Tough",
    "prompt": "Mesosomes in prokaryotic bacteria are specialized membranous infoldings of the plasma membrane that function in:",
    "options": [
      "Cell wall synthesis, DNA replication, and cellular respiration",
      "Protein translation only",
      "Flagellar rotation only",
      "Photosynthesis in all bacteria"
    ],
    "correctIndex": 0,
    "solutionSteps": [
      "Mesosomes are complex invaginations of the bacterial plasma membrane in the form of vesicles, tubules, and lamellae.",
      "They bear respiratory enzymes and functionally perform cellular respiration analogous to eukaryotic mitochondria.",
      "Mesosomes also aid in cell wall material synthesis, DNA replication, and chromosome distribution during binary fission."
    ],
    "hinglishMentorNote": "Mesosomes bacterial plasma membrane ke folds hote hain jo respiration, DNA replication aur cell wall synthesis me help karte hain. Isliye Option (A) bilkul sahi hai.",
    "shortcutTrick": "Mesosome = Bacterial Powerhouse + DNA/Wall assistant"
  },
  {
    "id": "neet-s3-bot-118",
    "track": "NEET",
    "subject": "Biology",
    "chapterId": "neet-set03-118",
    "chapterName": "Cell - Cilia & Flagella Axoneme",
    "ncertRef": "NCERT 2026-27 (Cell - Cilia & Flagella Axoneme)",
    "yearTag": "NEET 2022",
    "format": "MCQ",
    "difficulty": "Easy",
    "prompt": "The core of eukaryotic cilia and flagella (axoneme) exhibits which specific microtubule arrangement?",
    "options": [
      "9 + 2 doublet arrangement",
      "9 + 0 triplet arrangement",
      "7 + 2 arrangement",
      "12 + 0 arrangement"
    ],
    "correctIndex": 0,
    "solutionSteps": [
      "The internal structural core of eukaryotic cilia and flagella is called the axoneme, enclosed by the plasma membrane.",
      "The axoneme contains 9 peripheral doublets of microtubules arranged radially around a central pair of single microtubules.",
      "This classic structural plan is designated as the 9 + 2 doublet microtubule arrangement."
    ],
    "hinglishMentorNote": "Eukaryotic cilia aur flagella ke axoneme me 9 peripheral doublets aur 2 central single microtubules hote hain (9 + 2 array). Isliye Option (A) bilkul sahi hai.",
    "shortcutTrick": "Axoneme = 9 + 2 doublets | Centriole = 9 + 0 triplets"
  },
  {
    "id": "neet-s3-bot-119",
    "track": "NEET",
    "subject": "Biology",
    "chapterId": "neet-set03-119",
    "chapterName": "Cell Cycle - Checkpoints",
    "ncertRef": "NCERT 2026-27 (Cell Cycle - Checkpoints)",
    "yearTag": "NEET 2020",
    "format": "MCQ",
    "difficulty": "Moderate",
    "prompt": "The critical cell cycle checkpoint that determines whether a cell will commit to DNA replication and division occurs at the transition between:",
    "options": [
      "G1 phase and S phase (G1/S restriction point)",
      "G2 and M phase",
      "Metaphase and Anaphase",
      "S and G2 phase"
    ],
    "correctIndex": 0,
    "solutionSteps": [
      "Cell division is regulated by strict checkpoints to verify DNA integrity and metabolic readiness.",
      "The G1/S restriction point (Start checkpoint) is the primary commitment point in the eukaryotic cell cycle.",
      "Once the cell clears the G1/S checkpoint, it becomes irreversibly committed to enter S phase, replicate DNA, and divide."
    ],
    "hinglishMentorNote": "G1/S transition par cell cycle ka main commitment checkpoint hota hai jiske baad cell division tay ho jata hai. Isliye Option (A) bilkul sahi hai.",
    "shortcutTrick": "G1/S point = Irreversible commitment to replicate and divide"
  },
  {
    "id": "neet-s3-bot-120",
    "track": "NEET",
    "subject": "Biology",
    "chapterId": "neet-set03-120",
    "chapterName": "Meiosis - Diplotene Chiasmata",
    "ncertRef": "NCERT 2026-27 (Meiosis - Diplotene Chiasmata)",
    "yearTag": "NEET 2023",
    "format": "MCQ",
    "difficulty": "Tough",
    "prompt": "The dissolution of the synaptonemal complex and appearance of X-shaped structures called chiasmata occurs during which stage of Prophase I?",
    "options": [
      "Diplotene",
      "Pachytene",
      "Zygotene",
      "Diakinesis"
    ],
    "correctIndex": 0,
    "solutionSteps": [
      "During pachytene of Prophase I, crossing over occurs between non-sister chromatids of homologous chromosomes.",
      "In the next stage, diplotene, the synaptonemal complex dissolves, causing homologous chromosomes to separate from each other.",
      "They remain joined only at crossing-over points, appearing as characteristic X-shaped structures called chiasmata."
    ],
    "hinglishMentorNote": "Synaptonemal complex ka tootna aur X-shaped chiasmata ka banna Diplotene stage me hota hai. Isliye Option (A) bilkul sahi hai.",
    "shortcutTrick": "Diplotene = Dissolution of synaptonemal complex + Di-chiasmata (X-shapes)"
  },
  {
    "id": "neet-s3-bot-121",
    "track": "NEET",
    "subject": "Biology",
    "chapterId": "neet-set03-121",
    "chapterName": "Photosynthesis - Engelmann Experiment",
    "ncertRef": "NCERT 2026-27 (Photosynthesis - Engelmann Experiment)",
    "yearTag": "NEET 2021",
    "format": "MCQ",
    "difficulty": "Easy",
    "prompt": "T.W. Engelmann (1888) split sunlight using a prism to illuminate green alga Cladophora in a suspension of aerobic bacteria, plotting the first action spectrum which peaked in:",
    "options": [
      "Blue and Red regions of visible light spectrum",
      "Green and Yellow regions",
      "Infrared region",
      "Ultraviolet region"
    ],
    "correctIndex": 0,
    "solutionSteps": [
      "T.W. Engelmann split white light with a prism to illuminate the green alga Cladophora in a suspension of aerobic bacteria.",
      "Aerobic bacteria served as living oxygen detectors and migrated to zones of highest photosynthetic oxygen evolution.",
      "Maximum bacterial accumulation occurred in the blue and red spectral regions, plotting the first photosynthetic action spectrum."
    ],
    "hinglishMentorNote": "Aerobic bacteria blue aur red light wale zones me jama hue the kyunki wahan maximum oxygen release ho rahi thi. Isliye Option (A) bilkul sahi hai.",
    "shortcutTrick": "Action spectrum peaks = Blue and Red light"
  },
  {
    "id": "neet-s3-bot-122",
    "track": "NEET",
    "subject": "Biology",
    "chapterId": "neet-set03-122",
    "chapterName": "Photosynthesis - Cyclic Photophosphorylation",
    "ncertRef": "NCERT 2026-27 (Photosynthesis - Cyclic Photophosphorylation)",
    "yearTag": "NEET 2024",
    "format": "MCQ",
    "difficulty": "Moderate",
    "prompt": "Cyclic photophosphorylation occurs in stroma lamellae membranes because they lack:",
    "options": [
      "PS II and NADP reductase enzyme",
      "PS I",
      "ATP synthase",
      "Plastocyanin"
    ],
    "correctIndex": 0,
    "solutionSteps": [
      "Thylakoid grana lamellae contain both PS I and PS II, supporting non-cyclic photophosphorylation (Z-scheme).",
      "Stroma lamellae (intergranal thylakoids) lack Photosystem II (PS II) and the enzyme NADP reductase.",
      "Without PS II and NADP reductase, excited electrons cycle back to PS I via cytochrome b6f, generating only ATP."
    ],
    "hinglishMentorNote": "Stroma lamellae me PS II aur NADP reductase dono absent hote hain, isiliye wahan sirf cyclic photophosphorylation hota hai. Isliye Option (A) bilkul sahi hai.",
    "shortcutTrick": "Stroma lamellae lacks 2: PS II and NADP reductase"
  },
  {
    "id": "neet-s3-bot-123",
    "track": "NEET",
    "subject": "Biology",
    "chapterId": "neet-set03-123",
    "chapterName": "Photosynthesis - Chemiosmosis",
    "ncertRef": "NCERT 2026-27 (Photosynthesis - Chemiosmosis)",
    "yearTag": "NEET 2022",
    "format": "MCQ",
    "difficulty": "Tough",
    "prompt": "According to the chemiosmotic hypothesis of ATP synthesis in chloroplasts, protons accumulate in high concentration in the:",
    "options": [
      "Thylakoid lumen",
      "Chloroplast stroma",
      "Intermembrane space",
      "Outer membrane"
    ],
    "correctIndex": 0,
    "solutionSteps": [
      "According to Mitchell's chemiosmotic hypothesis, ATP synthesis is coupled to a transmembrane proton gradient.",
      "During light reactions, photolysis of water releases protons directly into the thylakoid lumen.",
      "Plastoquinone pumps additional protons from the stroma into the lumen, building a high proton concentration in the thylakoid lumen."
    ],
    "hinglishMentorNote": "Chloroplast me protons thylakoid lumen ke andar accumulate hote hain jisse proton gradient banta hai. Isliye Option (A) bilkul sahi hai.",
    "shortcutTrick": "Chloroplast: Protons accumulate in the Lumen (Mitochondria: Intermembrane space)"
  },
  {
    "id": "neet-s3-bot-124",
    "track": "NEET",
    "subject": "Biology",
    "chapterId": "neet-set03-124",
    "chapterName": "Respiration - EMP Pathway",
    "ncertRef": "NCERT 2026-27 (Respiration - EMP Pathway)",
    "yearTag": "NEET 2020",
    "format": "MCQ",
    "difficulty": "Easy",
    "prompt": "Glycolysis is also known as the EMP pathway in honor of the scientists who elucidated it, namely:",
    "options": [
      "Embden, Meyerhof, and Parnas",
      "Engelmann, Mitchell, and Priestley",
      "Euler, Morgan, and Pasteur",
      "Edgar, Mendel, and Paul"
    ],
    "correctIndex": 0,
    "solutionSteps": [
      "Glycolysis is the universal cytoplasmic pathway that converts glucose into two molecules of pyruvic acid.",
      "The entire sequence of 10 enzymatic reactions was mapped by Gustav Embden, Otto Meyerhof, and Jakub Parnas.",
      "In honour of these three discoverers, glycolysis is universally designated as the EMP pathway."
    ],
    "hinglishMentorNote": "Glycolysis ki khoj Embden, Meyerhof aur Parnas ne ki thi, isiliye ise EMP pathway kehte hain. Isliye Option (A) bilkul sahi hai.",
    "shortcutTrick": "EMP = Embden, Meyerhof, Parnas"
  },
  {
    "id": "neet-s3-bot-125",
    "track": "NEET",
    "subject": "Biology",
    "chapterId": "neet-set03-125",
    "chapterName": "Respiration - Link Reaction",
    "ncertRef": "NCERT 2026-27 (Respiration - Link Reaction)",
    "yearTag": "NEET 2023",
    "format": "MCQ",
    "difficulty": "Moderate",
    "prompt": "The oxidative decarboxylation of pyruvate to Acetyl-CoA (link reaction) occurs in the:",
    "options": [
      "Mitochondrial matrix",
      "Cytoplasm",
      "Mitochondrial inner membrane",
      "Peroxisome"
    ],
    "correctIndex": 0,
    "solutionSteps": [
      "Pyruvate generated by cytosolic glycolysis is actively transported into the mitochondrial matrix.",
      "Inside the mitochondrial matrix, pyruvate undergoes oxidative decarboxylation catalyzed by pyruvate dehydrogenase complex.",
      "This link reaction produces Acetyl-CoA, NADH, and CO2, supplying substrate for the Krebs cycle."
    ],
    "hinglishMentorNote": "Pyruvate ka oxidative decarboxylation (link reaction) mitochondrial matrix ke andar hota hai. Isliye Option (A) bilkul sahi hai.",
    "shortcutTrick": "Link Reaction & Krebs Cycle = Mitochondrial Matrix"
  },
  {
    "id": "neet-s3-bot-126",
    "track": "NEET",
    "subject": "Biology",
    "chapterId": "neet-set03-126",
    "chapterName": "Plant Hormones - Gibberellin Bolting",
    "ncertRef": "NCERT 2026-27 (Plant Hormones - Gibberellin Bolting)",
    "yearTag": "NEET 2024",
    "format": "MCQ",
    "difficulty": "Tough",
    "prompt": "The plant growth regulator applied to induce sudden internodal elongation just prior to flowering (bolting) in rosette plants like beet and cabbage is:",
    "options": [
      "Gibberellins (GA3)",
      "Auxin",
      "Abscisic acid",
      "Ethylene"
    ],
    "correctIndex": 0,
    "solutionSteps": [
      "Rosette plants like beet and cabbage maintain highly compressed stems with very short internodes during vegetative growth.",
      "Gibberellins (such as GA3) stimulate rapid intercalary cell division and elongation in internodes just prior to flowering.",
      "This induced internodal elongation phenomenon is known as bolting."
    ],
    "hinglishMentorNote": "Beet aur cabbage jaise rosette plants me flowering se pehle sudden internodal elongation (bolting) Gibberellins karwate hain. Isliye Option (A) bilkul sahi hai.",
    "shortcutTrick": "Bolting in Rosette plants = Gibberellins (GA)"
  },
  {
    "id": "neet-s3-bot-127",
    "track": "NEET",
    "subject": "Biology",
    "chapterId": "neet-set03-127",
    "chapterName": "Reproduction - 7-Celled Embryo Sac",
    "ncertRef": "NCERT 2026-27 (Reproduction - 7-Celled Embryo Sac)",
    "yearTag": "NEET 2021",
    "format": "MCQ",
    "difficulty": "Easy",
    "prompt": "A typical mature female gametophyte (embryo sac) in angiosperms is organizationally:",
    "options": [
      "7-celled and 8-nucleate",
      "8-celled and 7-nucleate",
      "8-celled and 8-nucleate",
      "7-celled and 7-nucleate"
    ],
    "correctIndex": 0,
    "solutionSteps": [
      "A functional megaspore undergoes three successive free-nuclear mitotic divisions to produce an 8-nucleate stage.",
      "Cytokinesis organizes 3 cells at the micropylar end (egg apparatus) and 3 antipodal cells at the chalazal end.",
      "The remaining 2 polar nuclei reside in the large central cell, making the mature embryo sac 7-celled and 8-nucleate."
    ],
    "hinglishMentorNote": "Mature female gametophyte (embryo sac) 7-celled aur 8-nucleate hota hai (3 antipodal + 3 egg apparatus + 1 central cell with 2 nuclei). Isliye Option (A) bilkul sahi hai.",
    "shortcutTrick": "Angiosperm Embryo Sac = 7 Cells, 8 Nuclei"
  },
  {
    "id": "neet-s3-bot-128",
    "track": "NEET",
    "subject": "Biology",
    "chapterId": "neet-set03-128",
    "chapterName": "Reproduction - Anemophily",
    "ncertRef": "NCERT 2026-27 (Reproduction - Anemophily)",
    "yearTag": "NEET 2023",
    "format": "MCQ",
    "difficulty": "Moderate",
    "prompt": "Which of the following suites of floral characteristics is typical of wind-pollinated flowers (anemophilous, e.g. Grasses, Corn)?",
    "options": [
      "Small, non-colorful flowers, light non-sticky pollen, feathery stigmas, and single ovule in ovary",
      "Large colorful flowers with nectar",
      "Sticky pollen with strong fragrance",
      "Flowers opening only at night"
    ],
    "correctIndex": 0,
    "solutionSteps": [
      "Wind-pollinated (anemophilous) flowers are small, inconspicuous, and lack bright petals, scent, or nectar.",
      "They produce abundant, lightweight, dry, and non-sticky pollen grains easily transported by air currents.",
      "Their stigmas are large and feathery to trap airborne pollen, and ovaries typically contain a single ovule (e.g., corn, grasses)."
    ],
    "hinglishMentorNote": "Hawa se pollination ke liye phool bina color ke, pollen halka/non-sticky aur stigma feathery hota hai. Isliye Option (A) bilkul sahi hai.",
    "shortcutTrick": "Anemophily = Light non-sticky pollen + Feathery stigma + Single ovule"
  },
  {
    "id": "neet-s3-bot-129",
    "track": "NEET",
    "subject": "Biology",
    "chapterId": "neet-set03-129",
    "chapterName": "Reproduction - Outbreeding Devices",
    "ncertRef": "NCERT 2026-27 (Reproduction - Outbreeding Devices)",
    "yearTag": "NEET 2020",
    "format": "MCQ",
    "difficulty": "Tough",
    "prompt": "Which of the following floral mechanisms prevents self-pollination and encourages outcrossing in plants?",
    "options": [
      "Dichogamy, self-incompatibility, and dioecy",
      "Cleistogamy and homogamy",
      "Bisexuality and synchronous maturation",
      "Bud pollination"
    ],
    "correctIndex": 0,
    "solutionSteps": [
      "NCERT ke अनुसार flowering plants ne self-pollination discourage aur cross-pollination encourage karne ke liye outbreeding devices develop kiye hain.",
      "Dichogamy me pollen release aur stigma receptivity alag-alag samay par hoti hai, self-incompatibility ek genetic mechanism hai, aur dioecy me male aur female flowers alag plants par hote hain.",
      "Cleistogamy, homogamy aur bud pollination strictly self-pollination ko promote karte hain."
    ],
    "hinglishMentorNote": "Outbreeding devices jaise dichogamy aur self-incompatibility self-pollination ko rok kar outcrossing badhate hain. Isliye Option (A) bilkul sahi hai.",
    "shortcutTrick": "Cleisto = Closed (Self-pollination), Dioecy/Dichogamy = Outbreeding devices"
  },
  {
    "id": "neet-s3-bot-130",
    "track": "NEET",
    "subject": "Biology",
    "chapterId": "neet-set03-130",
    "chapterName": "Reproduction - Citrus Polyembryony",
    "ncertRef": "NCERT 2026-27 (Reproduction - Citrus Polyembryony)",
    "yearTag": "NEET 2022",
    "format": "MCQ",
    "difficulty": "Easy",
    "prompt": "Polyembryony frequently observed in Citrus and Mango seeds develops due to:",
    "options": [
      "Nucellar cells surrounding embryo sac dividing and protruding into embryo sac as multiple embryos",
      "Multiple pollen tubes",
      "Endosperm cells forming embryos",
      "Synergid fertilization"
    ],
    "correctIndex": 0,
    "solutionSteps": [
      "Citrus aur Mango ki kayi varieties me embryo sac ke chaaron taraf present nucellar cells divide karna shuru kar deti hain.",
      "Ye nucellar cells embryo sac ke andar protrude karke multiple embryos develop karti hain, jise polyembryony (adventive embryony) kehte hain.",
      "Kyunki ye somatic maternal cells se bante hain, isliye ye embryos genetically maternal parent ke identical hote hain."
    ],
    "hinglishMentorNote": "Citrus aur Mango me nucellus ki maternal cells divide hokar embryo sac me ghus jaati hain aur multiple embryos banati hain. Isliye Option (A) bilkul sahi hai.",
    "shortcutTrick": "Citrus & Mango me Nucellar polyembryony = Maternal clone embryos"
  },
  {
    "id": "neet-s3-bot-131",
    "track": "NEET",
    "subject": "Biology",
    "chapterId": "neet-set03-131",
    "chapterName": "Genetics - Morgan Linkage",
    "ncertRef": "NCERT 2026-27 (Genetics - Morgan Linkage)",
    "yearTag": "NEET 2024",
    "format": "MCQ",
    "difficulty": "Moderate",
    "prompt": "T.H. Morgan observed that the physical association of two genes on the same chromosome is termed linkage, and that the frequency of recombination depends upon:",
    "options": [
      "The physical distance between the linked genes on the chromosome",
      "The mass of the organism",
      "Temperature only",
      "Dominance of alleles"
    ],
    "correctIndex": 0,
    "solutionSteps": [
      "T.H. Morgan ne Drosophila par cross karke bataya ki same chromosome par present genes physical linkage show karte hain.",
      "Genes ke beech recombination frequency unke physical distance ke directly proportional hoti hai.",
      "Alfred Sturtevant ne isi recombination frequency ko gene distance ki tarah use karke chromosome genetic maps banaye."
    ],
    "hinglishMentorNote": "Linked genes ke beech jitni zyada distance hogi, crossing over aur recombination frequency utni hi badh jaati hai. Isliye Option (A) bilkul sahi hai.",
    "shortcutTrick": "Recombination frequency is directly proportional to distance between genes"
  },
  {
    "id": "neet-s3-bot-132",
    "track": "NEET",
    "subject": "Biology",
    "chapterId": "neet-set03-132",
    "chapterName": "Genetics - Sex Determination in Birds",
    "ncertRef": "NCERT 2026-27 (Genetics - Sex Determination in Birds)",
    "yearTag": "NEET 2021",
    "format": "MCQ",
    "difficulty": "Tough",
    "prompt": "In birds, sex determination is characterized by female heterogamety where the sex chromosomes are:",
    "options": [
      "ZW in females and ZZ in males",
      "XX in females and XY in males",
      "XO in females and XX in males",
      "ZW in males and ZZ in females"
    ],
    "correctIndex": 0,
    "solutionSteps": [
      "Birds me sex determination female heterogamety par based hota hai, jisme female do alag sex chromosomes (ZW) carry karti hai.",
      "Male birds homogametic hote hain aur unme identical sex chromosomes ka pair (ZZ) hota hai.",
      "Offspring ka sex female ke ovum par depend karta hai ki wo Z chromosome deliver karti hai ya W."
    ],
    "hinglishMentorNote": "Birds me female heterogametic hoti hai jisme ZW chromosomes hote hain aur male me ZZ hote hain. Isliye Option (A) bilkul sahi hai.",
    "shortcutTrick": "Birds me Female = ZW (Hetero), Male = ZZ (Homo)"
  },
  {
    "id": "neet-s3-bot-133",
    "track": "NEET",
    "subject": "Biology",
    "chapterId": "neet-set03-133",
    "chapterName": "Molecular Genetics - Nucleosome",
    "ncertRef": "NCERT 2026-27 (Molecular Genetics - Nucleosome)",
    "yearTag": "NEET 2023",
    "format": "MCQ",
    "difficulty": "Easy",
    "prompt": "A typical nucleosome in eukaryotic chromatin consists of approximately how many base pairs of DNA wrapped around the histone octamer?",
    "options": [
      "200 base pairs (bp)",
      "100 bp",
      "400 bp",
      "50 bp"
    ],
    "correctIndex": 0,
    "solutionSteps": [
      "Eukaryotic chromatin me negatively charged DNA positively charged basic histone octamer ke chaaron taraf wrap hota hai.",
      "Ek typical nucleosome lagbhag 200 base pairs (bp) DNA helix ko contain karta hai.",
      "Isme se lagbhag 146 bp core octamer par wrapped hote hain aur baaki bacha DNA linker DNA hota hai jo H1 histone se judta hai."
    ],
    "hinglishMentorNote": "NCERT ke clear data ke anusar ek typical nucleosome me lagbhag 200 base pairs DNA present hota hai. Isliye Option (A) bilkul sahi hai.",
    "shortcutTrick": "1 Nucleosome = 1 Histone Octamer + ~200 bp DNA"
  },
  {
    "id": "neet-s3-bot-134",
    "track": "NEET",
    "subject": "Biology",
    "chapterId": "neet-set03-134",
    "chapterName": "Molecular Genetics - RNA Splicing",
    "ncertRef": "NCERT 2026-27 (Molecular Genetics - RNA Splicing)",
    "yearTag": "NEET 2020",
    "format": "MCQ",
    "difficulty": "Moderate",
    "prompt": "During post-transcriptional splicing of eukaryotic hnRNA, the spliceosome complexes excise non-functional sequences called:",
    "options": [
      "Introns (intervening non-coding sequences), and ligate exons",
      "Exons, and ligate introns",
      "Promoters",
      "Poly-A tails"
    ],
    "correctIndex": 0,
    "solutionSteps": [
      "Eukaryotic primary hnRNA transcripts me coding sequences (exons) aur non-coding intervening sequences (introns) dono present hote hain.",
      "Post-transcriptional splicing me spliceosome complex non-functional introns ko cut karke remove kar deta hai.",
      "Iske baad functional exons ko ek specific definite sequence me ligate kiya jata hai taaki mature mRNA ban sake."
    ],
    "hinglishMentorNote": "Splicing ke dauran non-functional introns ko cut karke bahar nikaal diya jata hai aur useful exons ko joda jata hai. Isliye Option (A) bilkul sahi hai.",
    "shortcutTrick": "INtrons stay IN the nucleus (excised), EXons are EXpressed"
  },
  {
    "id": "neet-s3-bot-135",
    "track": "NEET",
    "subject": "Biology",
    "chapterId": "neet-set03-135",
    "chapterName": "Biotechnology - Blue White Screening",
    "ncertRef": "NCERT 2026-27 (Biotechnology - Blue White Screening)",
    "yearTag": "NEET 2022",
    "format": "MCQ",
    "difficulty": "Tough",
    "prompt": "In insertional inactivation used for selection of recombinant plasmids (e.g. pUC18), recombinant colonies appear white on X-gal media because:",
    "options": [
      "Insertion of foreign DNA into lacZ gene inactivates beta-galactosidase enzyme",
      "Beta-galactosidase is over-expressed",
      "Antibiotic destroys the blue color",
      "Bacteria lose cell wall"
    ],
    "correctIndex": 0,
    "solutionSteps": [
      "Insertional inactivation me foreign DNA ko plasmid ke lacZ gene (beta-galactosidase coding region) ke andar insert kiya jata hai.",
      "Gene disrupt hone ki wajah se functional beta-galactosidase enzyme synthesize nahi ho pata.",
      "Non-recombinants X-gal ko cleave karke blue colonies banate hain, jabki recombinants inactive enzyme ke chalte white colonies banate hain."
    ],
    "hinglishMentorNote": "Foreign DNA insert hone par lacZ gene break ho jati hai, jisse beta-galactosidase nahi banta aur colonies white dikhti hain. Isliye Option (A) bilkul sahi hai.",
    "shortcutTrick": "Blue = Non-recombinant (Active lacZ), White = Recombinant (Inactivated lacZ)"
  },
  {
    "id": "neet-s3-bot-136",
    "track": "NEET",
    "subject": "Biology",
    "chapterId": "neet-set03-136",
    "chapterName": "Biotechnology - Downstream Processing",
    "ncertRef": "NCERT 2026-27 (Biotechnology - Downstream Processing)",
    "yearTag": "NEET 2023",
    "format": "MCQ",
    "difficulty": "Easy",
    "prompt": "The separation, purification, and clinical quality testing of a biosynthesized product prior to commercial release is called:",
    "options": [
      "Downstream processing",
      "Upstream processing",
      "Bioreaction",
      "Transformation"
    ],
    "correctIndex": 0,
    "solutionSteps": [
      "Bioreactor me biosynthetic phase complete hone ke baad product direct market ready nahi hota.",
      "Product ko commercial use ke liye separation aur purification ke series of processes se gujara jata hai, jise downstream processing kehte hain.",
      "Isme strict quality control testing, preservative addition aur clinical trials bhi shamil hote hain."
    ],
    "hinglishMentorNote": "Biosynthesis ke baad product ko separate, purify aur clinically test karne ki process downstream processing kehlati hai. Isliye Option (A) bilkul sahi hai.",
    "shortcutTrick": "Synthesis in bioreactor = Upstream; Separation & Purification = Downstream"
  },
  {
    "id": "neet-s3-bot-137",
    "track": "NEET",
    "subject": "Biology",
    "chapterId": "neet-set03-137",
    "chapterName": "Biotechnology - Bioreactor Sparging",
    "ncertRef": "NCERT 2026-27 (Biotechnology - Bioreactor Sparging)",
    "yearTag": "NEET 2023",
    "format": "MCQ",
    "difficulty": "Moderate",
    "prompt": "A sparged stirred-tank bioreactor is superior to simple stirred tanks primarily because:",
    "options": [
      "Sterile air bubbles are sparged through culture, dramatically increasing surface area for oxygen transfer",
      "It uses no oxygen",
      "It operates without motor",
      "It prevents heat dissipation"
    ],
    "correctIndex": 0,
    "solutionSteps": [
      "Sparged stirred-tank bioreactor me sterile culture ke andar air bubbles ko continuously sparge kiya jata hai.",
      "Ye continuous bubbling oxygen transfer ke liye surface area ko kayi guna dramatically increase kar deti hai.",
      "Isse pure culture medium me oxygen evenly distribute hoti hai aur microbial growth aur product yield maximum milta hai."
    ],
    "hinglishMentorNote": "Sparged bioreactor me sterile air bubbles inject karne se oxygen transfer ke liye huge surface area milta hai. Isliye Option (A) bilkul sahi hai.",
    "shortcutTrick": "Sparging = Air bubbles = Maximum oxygen transfer surface area"
  },
  {
    "id": "neet-s3-bot-138",
    "track": "NEET",
    "subject": "Biology",
    "chapterId": "neet-set03-138",
    "chapterName": "Ecology - Tree Ecosystem Numbers",
    "ncertRef": "NCERT 2026-27 (Ecology - Tree Ecosystem Numbers)",
    "yearTag": "NEET 2023",
    "format": "MCQ",
    "difficulty": "Tough",
    "prompt": "The pyramid of numbers for an ecosystem consisting of a single large oak tree supporting thousands of herbivorous insects and birds is:",
    "options": [
      "Inverted",
      "Upright",
      "Bell-shaped",
      "Linear"
    ],
    "correctIndex": 0,
    "solutionSteps": [
      "Tree ecosystem me producer level par sirf 1 single large oak tree hota hai.",
      "Us akele tree par thousands of herbivorous insects aur unpar further parasite birds depend karte hain.",
      "Producer se consumer level ki taraf individuals ka number dramatically badhta hai, isliye pyramid of numbers inverted banta hai."
    ],
    "hinglishMentorNote": "Ek akele bade oak tree par hazaron herbivores depend karte hain, isliye number ka pyramid ulta (inverted) banta hai. Isliye Option (A) bilkul sahi hai.",
    "shortcutTrick": "Single tree ecosystem me Pyramid of Number = Inverted (1 tree to many insects)"
  },
  {
    "id": "neet-s3-bot-139",
    "track": "NEET",
    "subject": "Biology",
    "chapterId": "neet-set03-139",
    "chapterName": "Ecology - Costanza Valuation",
    "ncertRef": "NCERT 2026-27 (Ecology - Costanza Valuation)",
    "yearTag": "NEET 2023",
    "format": "MCQ",
    "difficulty": "Easy",
    "prompt": "According to Robert Costanza and colleagues, which ecosystem service accounts for approximately 50% of total global value?",
    "options": [
      "Soil formation",
      "Recreation",
      "Climate regulation",
      "Nutrient cycling"
    ],
    "correctIndex": 0,
    "solutionSteps": [
      "Robert Costanza aur unke sathiyo ne fundamental global ecosystem services ka annual average value 33 trillion US dollars estimate kiya tha.",
      "Total ecosystem services ke cost me se akele soil formation lagbhag 50 percent share account karta hai.",
      "Recreation aur nutrient cycling ka share less than 10 percent each hai, aur climate regulation lagbhag 6 percent hota hai."
    ],
    "hinglishMentorNote": "Robert Costanza ke valuation me akele soil formation ka hissa lagbhag 50% hota hai. Isliye Option (A) bilkul sahi hai.",
    "shortcutTrick": "Costanza breakdown: Soil formation = ~50%, Recreation/Nutrient = <10% each"
  },
  {
    "id": "neet-s3-bot-140",
    "track": "NEET",
    "subject": "Biology",
    "chapterId": "neet-set03-140",
    "chapterName": "Ecology - Alien Species Invasion",
    "ncertRef": "NCERT 2026-27 (Ecology - Alien Species Invasion)",
    "yearTag": "NEET 2023",
    "format": "MCQ",
    "difficulty": "Moderate",
    "prompt": "Which invasive weed introduced accidentally into India as a contaminant with imported wheat has become a major weed and pollen allergen?",
    "options": [
      "Parthenium hysterophorus (Carrot grass)",
      "Eichhornia crassipes",
      "Lantana camara",
      "Prosopis juliflora"
    ],
    "correctIndex": 0,
    "solutionSteps": [
      "Parthenium hysterophorus (carrot grass) India me imported wheat ke sath ek accidental contaminant bankar aayi thi.",
      "Ye invasive alien species pure desh me tezi se failkar native vegetation aur crops ko displace kar chuki hai.",
      "Iski pollen grains humans me severe respiratory allergies, asthma aur contact dermatitis cause karti hain."
    ],
    "hinglishMentorNote": "Imported wheat ke sath aayi carrot grass (Parthenium) India ki ek notorious invasive weed aur major allergen hai. Isliye Option (A) bilkul sahi hai.",
    "shortcutTrick": "Imported wheat contaminant + pollen allergy = Parthenium (Carrot grass)"
  },
  {
    "id": "neet-s3-bot-141",
    "track": "NEET",
    "subject": "Biology",
    "chapterId": "neet-set03-141",
    "chapterName": "Biomolecules - Cellulose Nature",
    "ncertRef": "NCERT 2026-27 (Biomolecules - Cellulose Nature)",
    "yearTag": "NEET 2023",
    "format": "MCQ",
    "difficulty": "Tough",
    "prompt": "Cellulose is a linear homopolysaccharide composed of repeating units of:",
    "options": [
      "beta-D-Glucose linked by beta-1,4-glycosidic bonds",
      "alpha-D-Glucose",
      "Fructose",
      "Galactose"
    ],
    "correctIndex": 0,
    "solutionSteps": [
      "Cellulose plant cell wall ka main structural component hai aur ye sirf glucose units ka bana homopolysaccharide hota hai.",
      "Isme beta-D-glucose units unbranched linear chains me beta-1,4-glycosidic bonds ke through linked rehte hain.",
      "Starch ki tarah isme helical secondary structure nahi hota, isliye cellulose iodine ke sath blue color nahi deta."
    ],
    "hinglishMentorNote": "Cellulose unbranched beta-D-glucose units se banta hai jisme beta-1,4-glycosidic bonds hote hain. Isliye Option (A) bilkul sahi hai.",
    "shortcutTrick": "Cellulose = Beta-D-glucose linear chain with beta-1,4 bonds (No helical coils)"
  },
  {
    "id": "neet-s3-bot-142",
    "track": "NEET",
    "subject": "Biology",
    "chapterId": "neet-set03-142",
    "chapterName": "Plant Anatomy - Sieve Tube Perforation",
    "ncertRef": "NCERT 2026-27 (Plant Anatomy - Sieve Tube Perforation)",
    "yearTag": "NEET 2023",
    "format": "MCQ",
    "difficulty": "Easy",
    "prompt": "Sieve plates are perforated end walls present between adjacent:",
    "options": [
      "Sieve tube elements in phloem",
      "Tracheids in xylem",
      "Vessels",
      "Parenchyma cells"
    ],
    "correctIndex": 0,
    "solutionSteps": [
      "Sieve tube elements phloem ke specialized conducting cells hote hain jo longitudinal rows me arrange rehte hain.",
      "Adjacent sieve tube elements ke beech ki end walls perforated (chhalni jaise chhidron wali) hoti hain, jinhe sieve plates kehte hain.",
      "Ye pores continuous cytoplasmic strands banate hain jo organic food materials ke conduction ko facilitate karte hain."
    ],
    "hinglishMentorNote": "Phloem ke sieve tube elements ki end walls perforated hokar sieve plates banati hain. Isliye Option (A) bilkul sahi hai.",
    "shortcutTrick": "Sieve plates = Perforated end walls of Sieve Tube elements in Phloem"
  },
  {
    "id": "neet-s3-bot-143",
    "track": "NEET",
    "subject": "Biology",
    "chapterId": "neet-set03-143",
    "chapterName": "Photosynthesis - Warburg Effect",
    "ncertRef": "NCERT 2026-27 (Photosynthesis - Warburg Effect)",
    "yearTag": "NEET 2023",
    "format": "MCQ",
    "difficulty": "Moderate",
    "prompt": "The inhibitory effect of high oxygen concentration on the rate of photosynthesis in C3 plants is termed:",
    "options": [
      "Warburg effect",
      "Emerson enhancement effect",
      "Bohr effect",
      "Pasteur effect"
    ],
    "correctIndex": 0,
    "solutionSteps": [
      "C3 plants me high oxygen concentration RuBisCO enzyme ke oxygenase activity ko stimulate karti hai aur carboxylase activity ko inhibit karti hai.",
      "Isse photorespiration (C2 cycle) initiate ho jata hai jisme carbon dioxide waste hoti hai aur sugar yield ghat jati hai.",
      "Photosynthesis ke is O2-mediated inhibition ko Otto Warburg ke naam par Warburg effect kaha jata hai."
    ],
    "hinglishMentorNote": "High oxygen concentration ki wajah se C3 plants me photosynthesis inhibit hone ko Warburg effect kehte hain. Isliye Option (A) bilkul sahi hai.",
    "shortcutTrick": "High O2 inhibits C3 photosynthesis = Warburg effect (triggers photorespiration)"
  },
  {
    "id": "neet-s3-bot-144",
    "track": "NEET",
    "subject": "Biology",
    "chapterId": "neet-set03-144",
    "chapterName": "Respiration - Cytochrome c Location",
    "ncertRef": "NCERT 2026-27 (Respiration - Cytochrome c Location)",
    "yearTag": "NEET 2023",
    "format": "MCQ",
    "difficulty": "Tough",
    "prompt": "Cytochrome c is a small mobile electron carrier protein located on the:",
    "options": [
      "Outer surface of the inner mitochondrial membrane",
      "Mitochondrial matrix",
      "Outer membrane",
      "Thylakoid lumen"
    ],
    "correctIndex": 0,
    "solutionSteps": [
      "Cytochrome c ek small, water-soluble mobile electron carrier protein hota hai.",
      "Ye inner mitochondrial membrane ke outer surface par loosely attached rehta hai.",
      "Ye electron transport chain me Complex III (cytochrome bc1) aur Complex IV (cytochrome c oxidase) ke beech electrons shuttling ka kaam karta hai."
    ],
    "hinglishMentorNote": "NCERT ke mutabiq Cytochrome c inner mitochondrial membrane ke outer surface par laga hota hai. Isliye Option (A) bilkul sahi hai.",
    "shortcutTrick": "Cytochrome c = Mobile carrier on outer surface of inner mitochondrial membrane"
  },
  {
    "id": "neet-s3-bot-145",
    "track": "NEET",
    "subject": "Biology",
    "chapterId": "neet-set03-145",
    "chapterName": "Plant Hormones - Alpha Amylase",
    "ncertRef": "NCERT 2026-27 (Plant Hormones - Alpha Amylase)",
    "yearTag": "NEET 2023",
    "format": "MCQ",
    "difficulty": "Easy",
    "prompt": "During seed germination in barley, the mobilization of endosperm reserves is triggered by gibberellins inducing the synthesis of:",
    "options": [
      "alpha-Amylase enzyme in aleurone layer",
      "Lipase",
      "Protease only",
      "Cellulase"
    ],
    "correctIndex": 0,
    "solutionSteps": [
      "Barley seed germination ke time embryo gibberellins (GA) release karta hai jo endosperm ke bahar present aleurone layer me diffuse hote hain.",
      "Gibberellins aleurone layer ki cells ko stimulate karke hydrolytic enzyme alpha-amylase ka de novo synthesis trigger karte hain.",
      "Alpha-amylase endosperm ke stored starch ko maltose aur glucose me hydrolyse karta hai taaki growing seedling ko energy mil sake."
    ],
    "hinglishMentorNote": "Barley seed germination me gibberellin aleurone layer me alpha-amylase synthesize karwata hai jo starch todta hai. Isliye Option (A) bilkul sahi hai.",
    "shortcutTrick": "GA -> Aleurone layer -> alpha-Amylase -> Starch hydrolysis"
  },
  {
    "id": "neet-s3-bot-146",
    "track": "NEET",
    "subject": "Biology",
    "chapterId": "neet-set03-146",
    "chapterName": "Reproduction - Synergid Fate",
    "ncertRef": "NCERT 2026-27 (Reproduction - Synergid Fate)",
    "yearTag": "NEET 2023",
    "format": "MCQ",
    "difficulty": "Moderate",
    "prompt": "Following double fertilization, the synergids and antipodal cells of the angiosperm embryo sac:",
    "options": [
      "Degenerate completely",
      "Form the seed coat",
      "Develop into endosperm",
      "Form the fruit pericarp"
    ],
    "correctIndex": 0,
    "solutionSteps": [
      "Angiosperms me double fertilization me syngamy (zygote formation) aur triple fusion (PEN formation) hoti hai.",
      "Fertilization complete hone ke baad dono synergids aur teeno antipodal cells ka function khatam ho jata hai aur wo completely degenerate ho jati hain.",
      "Zygote aage chalkar embryo banata hai aur primary endosperm nucleus (PEN) nutritive endosperm develop karta hai."
    ],
    "hinglishMentorNote": "Double fertilization ke baad synergids aur antipodal cells degenerate hokar dissolve ho jaate hain. Isliye Option (A) bilkul sahi hai.",
    "shortcutTrick": "Post-fertilization: Synergids & Antipodals = Degenerate completely"
  },
  {
    "id": "neet-s3-bot-147",
    "track": "NEET",
    "subject": "Biology",
    "chapterId": "neet-set03-147",
    "chapterName": "Genetics - Dihybrid Recombination",
    "ncertRef": "NCERT 2026-27 (Genetics - Dihybrid Recombination)",
    "yearTag": "NEET 2023",
    "format": "MCQ",
    "difficulty": "Tough",
    "prompt": "In Morgan dihybrid cross with Drosophila for body color and eye color (yellow-white), the percentage of parental types observed was:",
    "options": [
      "98.7% (recombination was 1.3%)",
      "62.8%",
      "50%",
      "37.2%"
    ],
    "correctIndex": 0,
    "solutionSteps": [
      "T.H. Morgan ne Drosophila me body color (yellow/brown) aur eye color (white/red) ke bich dihybrid cross (Cross A) perform kiya.",
      "Ye dono genes X-chromosome par closely linked the, isliye inme recombination sirf 1.3% dekhne ko mila.",
      "Recombination kam hone ki wajah se F2 generation me overwhelming 98.7% progeny parental combinations wali thi."
    ],
    "hinglishMentorNote": "Morgan ke yellow-white dihybrid cross me tight linkage ke chalte 98.7% parental types mile the. Isliye Option (A) bilkul sahi hai.",
    "shortcutTrick": "Morgan Cross A (yellow-white): Parental = 98.7%, Recombinant = 1.3%"
  },
  {
    "id": "neet-s3-bot-148",
    "track": "NEET",
    "subject": "Biology",
    "chapterId": "neet-set03-148",
    "chapterName": "Molecular Genetics - Wobble Base",
    "ncertRef": "NCERT 2026-27 (Molecular Genetics - Wobble Base)",
    "yearTag": "NEET 2023",
    "format": "MCQ",
    "difficulty": "Easy",
    "prompt": "According to Crick Wobble Hypothesis, non-Watson-Crick base pairing can occur between the 3rd base of mRNA codon and which position of tRNA anticodon?",
    "options": [
      "1st base (5' end) of tRNA anticodon",
      "3rd base of tRNA",
      "2nd base of tRNA",
      "Amino acid attachment site"
    ],
    "correctIndex": 0,
    "solutionSteps": [
      "Francis Crick ne Wobble Hypothesis propose kiya tha jisse explain hua ki 61 codons ko read karne ke liye fewer tRNAs kaise kafi hote hain.",
      "Wobble hypothesis ke according codon ka 3rd base (3' end par) anticodon ke 1st base (5' end par) ke sath non-standard pairing kar sakta hai.",
      "Is flexibility ki wajah se ek single tRNA anticodon multiple synonymous codons ko recognize kar pata hai."
    ],
    "hinglishMentorNote": "Wobble pairing mRNA codon ke 3rd base aur tRNA anticodon ke 1st base (5' end) ke bich hoti hai. Isliye Option (A) bilkul sahi hai.",
    "shortcutTrick": "Wobble position: 3rd base of codon (3' end) <-> 1st base of anticodon (5' end)"
  },
  {
    "id": "neet-s3-bot-149",
    "track": "NEET",
    "subject": "Biology",
    "chapterId": "neet-set03-149",
    "chapterName": "Ecology - Commensalism Example",
    "ncertRef": "NCERT 2026-27 (Ecology - Commensalism Example)",
    "yearTag": "NEET 2023",
    "format": "MCQ",
    "difficulty": "Moderate",
    "prompt": "An orchid growing as an epiphyte on the branch of a mango tree represents an ecological interaction of:",
    "options": [
      "Commensalism (+, 0)",
      "Mutualism (+, +)",
      "Parasitism (+, -)",
      "Amensalism (-, 0)"
    ],
    "correctIndex": 0,
    "solutionSteps": [
      "Commensalism ek aisi population interaction hai jisme ek species ko benefit hota hai jabki doosri species ko na koi fayda hota hai na nuksan (+, 0).",
      "Mango tree ki branch par grow karne wala epiphyte orchid space aur support hasil karta hai (+).",
      "Mango tree ko orchid ki presence se koi harm ya benefit nahi hota (0), isliye ye clear commensalism ka example hai."
    ],
    "hinglishMentorNote": "Orchid ko support aur light milti hai jabki mango tree unaffected rehta hai (+, 0 interaction). Isliye Option (A) bilkul sahi hai.",
    "shortcutTrick": "Orchid on Mango branch = Commensalism (+, 0)"
  },
  {
    "id": "neet-s3-bot-150",
    "track": "NEET",
    "subject": "Biology",
    "chapterId": "neet-set03-150",
    "chapterName": "Biodiversity - Extinct Species",
    "ncertRef": "NCERT 2026-27 (Biodiversity - Extinct Species)",
    "yearTag": "NEET 2023",
    "format": "MCQ",
    "difficulty": "Tough",
    "prompt": "Which of the following animal species became extinct in recent history from Mauritius due to human over-exploitation?",
    "options": [
      "Dodo (Raphus cucullatus)",
      "Quagga",
      "Thylacine",
      "Steller sea cow"
    ],
    "correctIndex": 0,
    "solutionSteps": [
      "IUCN Red List ke anusar human activities aur over-exploitation ke chalte recent past me kayi species extinct hui hain.",
      "Dodo (Raphus cucullatus) Mauritius ka ek flightless bird tha jo humans dwara hunting aur introduced animals ki wajah se extinct ho gaya.",
      "NCERT ke anusar baaki examples hain: Quagga (Africa), Thylacine (Australia), aur Steller's sea cow (Russia)."
    ],
    "hinglishMentorNote": "Mauritius se human hunting aur over-exploitation ki wajah se Dodo bird extinct hui thi. Isliye Option (A) bilkul sahi hai.",
    "shortcutTrick": "Recent extinctions (NCERT): Dodo (Mauritius), Quagga (Africa), Thylacine (Australia)"
  },
  {
    "id": "neet-s3-zoo-151",
    "track": "NEET",
    "subject": "Biology",
    "chapterId": "neet-set03-151",
    "chapterName": "Animal Kingdom - Choanocytes",
    "ncertRef": "NCERT 2026-27 (Animal Kingdom - Choanocytes)",
    "yearTag": "NEET 2023",
    "format": "MCQ",
    "difficulty": "Easy",
    "prompt": "In Phylum Porifera (sponges), the flagellated collar cells lining the spongocoel and radial canals are termed:",
    "options": [
      "Choanocytes",
      "Pinacocytes",
      "Amoebocytes",
      "Archaeocytes"
    ],
    "correctIndex": 0,
    "solutionSteps": [
      "Phylum Porifera (sponges) me water canal system ek characteristic diagnostic feature hota hai.",
      "Choanocytes ya collar cells spongocoel aur radial canals ko internally line karti hain.",
      "In cells ke flagella ke movement se water current generate hota hai aur collar microvilli microscopic food particles ko filter karti hain."
    ],
    "hinglishMentorNote": "Sponges me spongocoel aur canals ko line karne wali flagellated collar cells ko choanocytes kehte hain. Isliye Option (A) bilkul sahi hai.",
    "shortcutTrick": "Porifera collar cells = Choanocytes (filter feeding & water current)"
  },
  {
    "id": "neet-s3-zoo-152",
    "track": "NEET",
    "subject": "Biology",
    "chapterId": "neet-set03-152",
    "chapterName": "Animal Kingdom - Metagenesis",
    "ncertRef": "NCERT 2026-27 (Animal Kingdom - Metagenesis)",
    "yearTag": "NEET 2020",
    "format": "MCQ",
    "difficulty": "Moderate",
    "prompt": "Alternation of generation between an asexual sessile polyp and a sexual free-swimming medusa (Metagenesis) is demonstrated by:",
    "options": [
      "Obelia",
      "Hydra",
      "Aurelia (Jellyfish) only",
      "Physalia only"
    ],
    "correctIndex": 0,
    "solutionSteps": [
      "Cnidarians do basic morphological forms exhibit karte hain: polyp (sessile, cylindrical) aur medusa (free-swimming, umbrella-shaped).",
      "Cnidarians jaise Obelia me dono forms alternate karti hain, jise metagenesis (alternation of generation) kaha jata hai.",
      "Polyps asexually medusae produce karte hain, aur medusae gametes banakar sexually polyps form karte hain."
    ],
    "hinglishMentorNote": "Obelia me asexual sessile polyp aur sexual free-swimming medusa ke beech metagenesis dekha jata hai. Isliye Option (A) bilkul sahi hai.",
    "shortcutTrick": "Polyp to Medusa (Asexual), Medusa to Polyp (Sexual) = Metagenesis in Obelia"
  },
  {
    "id": "neet-s3-zoo-153",
    "track": "NEET",
    "subject": "Biology",
    "chapterId": "neet-set03-153",
    "chapterName": "Animal Kingdom - Parasitic Adaptations",
    "ncertRef": "NCERT 2026-27 (Animal Kingdom - Parasitic Adaptations)",
    "yearTag": "NEET 2021",
    "format": "MCQ",
    "difficulty": "Tough",
    "prompt": "Parasitic platyhelminths (like Taenia solium) anchor themselves firmly to the intestinal mucosa of the host using:",
    "options": [
      "Hooks and suckers on scolex",
      "Cilia all over body",
      "Parapodia",
      "Tentacles"
    ],
    "correctIndex": 0,
    "solutionSteps": [
      "Parasitic platyhelminths (jaise Taenia solium ya tapeworm) endoparasitic life ke liye highly adapted hote hain.",
      "Host ki intestinal mucosa se strongly attach hone ke liye unke anterior head region (scolex) par specialized hooks aur muscular suckers present hote hain.",
      "Ye structures host ke intestinal peristalsis ke against tapeworm ko firmly hold karke rakhte hain."
    ],
    "hinglishMentorNote": "Intestine ki wall se chipakne ke liye parasitic flatworms ke scolex par hooks aur suckers hote hain. Isliye Option (A) bilkul sahi hai.",
    "shortcutTrick": "Platyhelminthes parasite attachment = Hooks & suckers on scolex"
  },
  {
    "id": "neet-s3-zoo-154",
    "track": "NEET",
    "subject": "Biology",
    "chapterId": "neet-set03-154",
    "chapterName": "Animal Kingdom - Aschelminthes",
    "ncertRef": "NCERT 2026-27 (Animal Kingdom - Aschelminthes)",
    "yearTag": "NEET 2024",
    "format": "MCQ",
    "difficulty": "Easy",
    "prompt": "Which of the following characteristics is true for roundworms (Aschelminthes, e.g. Ascaris)?",
    "options": [
      "Pseudocoelomate body with muscular pharynx and sexual dimorphism (females longer than males)",
      "Acoelomate with true segmentation",
      "Hermaphrodite with blind sac body plan",
      "Possess chitinous parapodia"
    ],
    "correctIndex": 0,
    "solutionSteps": [
      "Aschelminthes (roundworms) possess a pseudocoelom, where the body cavity is not lined by mesoderm and lies in scattered pouches.",
      "Their alimentary canal is complete with a well-developed, characteristic muscular pharynx.",
      "They exhibit distinct sexual dimorphism with separate sexes (dioecious), where females are consistently longer than males."
    ],
    "hinglishMentorNote": "Aschelminthes mein pseudocoelom, muscular pharynx aur female ka male se lamba hona NCERT ke direct diagnostic features hain, isliye Option (A) bilkul sahi hai.",
    "shortcutTrick": "Roundworms = Pseudocoelom + Muscular pharynx + Lambi female."
  },
  {
    "id": "neet-s3-zoo-155",
    "track": "NEET",
    "subject": "Biology",
    "chapterId": "neet-set03-155",
    "chapterName": "Animal Kingdom - Malpighian Tubules",
    "ncertRef": "NCERT 2026-27 (Animal Kingdom - Malpighian Tubules)",
    "yearTag": "NEET 2022",
    "format": "MCQ",
    "difficulty": "Moderate",
    "prompt": "In insects (Phylum Arthropoda, e.g. Cockroach), excretion of nitrogenous wastes is carried out by:",
    "options": [
      "Malpighian tubules opening into hindgut",
      "Nephridia",
      "Flame cells",
      "Coxal glands only"
    ],
    "correctIndex": 0,
    "solutionSteps": [
      "In insects like cockroaches, excretion is carried out by 100 to 150 thin, yellow, filamentous Malpighian tubules.",
      "These tubules are situated at the junction of the midgut and hindgut, absorbing urates from hemolymph.",
      "They convert nitrogenous wastes into uric acid and discharge them into the hindgut, making insects uricotelic."
    ],
    "hinglishMentorNote": "Cockroach aur baaki insects mein Malpighian tubules hemolymph se uric acid nikaal kar hindgut mein daalte hain, isliye Option (A) bilkul sahi hai.",
    "shortcutTrick": "Insect Excretion = Malpighian tubules opening into the hindgut!"
  },
  {
    "id": "neet-s3-zoo-156",
    "track": "NEET",
    "subject": "Biology",
    "chapterId": "neet-set03-156",
    "chapterName": "Animal Kingdom - Water Vascular System",
    "ncertRef": "NCERT 2026-27 (Animal Kingdom - Water Vascular System)",
    "yearTag": "NEET 2020",
    "format": "MCQ",
    "difficulty": "Tough",
    "prompt": "The water vascular system (ambulacral system), unique to Phylum Echinodermata (e.g. Starfish), functions in:",
    "options": [
      "Locomotion, food capture and transport, and respiration",
      "Circulation of blood with hemoglobin",
      "Excretion via kidneys",
      "Direct reproduction"
    ],
    "correctIndex": 0,
    "solutionSteps": [
      "The water vascular (ambulacral) system is the most distinctive diagnostic hallmark of Phylum Echinodermata.",
      "Seawater circulates through a specialized network of canals and operates hydraulic tube feet (podia).",
      "According to NCERT, this system directly performs locomotion, capture and transport of food, and respiration."
    ],
    "hinglishMentorNote": "Echinoderms ka water vascular system chalne, bhojan pakadne aur respiration sabhi mein kaam karta hai, isliye Option (A) bilkul sahi hai.",
    "shortcutTrick": "Sponges = Water canal system; Echinoderms = Water vascular system!"
  },
  {
    "id": "neet-s3-zoo-157",
    "track": "NEET",
    "subject": "Biology",
    "chapterId": "neet-set03-157",
    "chapterName": "Animal Kingdom - Hemichordata",
    "ncertRef": "NCERT 2026-27 (Animal Kingdom - Hemichordata)",
    "yearTag": "NEET 2023",
    "format": "MCQ",
    "difficulty": "Easy",
    "prompt": "Balanoglossus (an acorn worm of Hemichordata) excretes metabolic wastes via a specialized organ called:",
    "options": [
      "Proboscis gland",
      "Neural gland",
      "Green gland",
      "Protonephridia"
    ],
    "correctIndex": 0,
    "solutionSteps": [
      "Hemichordates like Balanoglossus and Saccoglossus possess an open circulatory system with a body divided into proboscis, collar, and trunk.",
      "Their primary excretory organ is a specialized gland situated in the anterior proboscis region termed the proboscis gland.",
      "It filters metabolic waste products from the blood and releases them into the proboscis coelom for excretion."
    ],
    "hinglishMentorNote": "Balanoglossus (Hemichordata) ke anterior region mein excretion ke liye proboscis gland hota hai, isliye Option (A) bilkul sahi hai.",
    "shortcutTrick": "Balanoglossus = Proboscis gland (Hemichordata ka direct NCERT point)."
  },
  {
    "id": "neet-s3-zoo-158",
    "track": "NEET",
    "subject": "Biology",
    "chapterId": "neet-set03-158",
    "chapterName": "Animal Kingdom - Osteichthyes",
    "ncertRef": "NCERT 2026-27 (Animal Kingdom - Osteichthyes)",
    "yearTag": "NEET 2024",
    "format": "MCQ",
    "difficulty": "Moderate",
    "prompt": "Bony fishes (Osteichthyes, e.g. Labeo, Catla) possess which of the following combinations of features?",
    "options": [
      "Terminal mouth, 4 pairs of gills covered by an operculum, and air bladder for buoyancy",
      "Ventral mouth and placoid scales",
      "Cartilaginous skeleton without operculum",
      "Lack of swim bladder"
    ],
    "correctIndex": 0,
    "solutionSteps": [
      "Bony fishes (Class Osteichthyes, e.g., Labeo, Catla) are characterized by a terminal mouth and cycloid or ctenoid scales.",
      "They breathe through 4 pairs of gills that are covered and protected on each side by an operculum.",
      "They possess an air bladder (swim bladder) that regulates hydrostatic buoyancy, preventing them from sinking."
    ],
    "hinglishMentorNote": "Bony fishes mein terminal mouth, operculum se dhake 4 pairs gills aur tairne mein buoyancy ke liye air bladder hota hai, isliye Option (A) bilkul sahi hai.",
    "shortcutTrick": "Osteichthyes = Terminal mouth + Operculum + Air bladder!"
  },
  {
    "id": "neet-s3-zoo-159",
    "track": "NEET",
    "subject": "Biology",
    "chapterId": "neet-set03-159",
    "chapterName": "Animal Kingdom - Amphibia Characteristics",
    "ncertRef": "NCERT 2026-27 (Animal Kingdom - Amphibia Characteristics)",
    "yearTag": "NEET 2021",
    "format": "MCQ",
    "difficulty": "Tough",
    "prompt": "Amphibians are characterized by:",
    "options": [
      "Poikilothermy, moist scale-less skin, 3-chambered heart, and external fertilization in water",
      "Homeothermy with scales",
      "4-chambered heart and internal fertilization",
      "Dry cornified skin"
    ],
    "correctIndex": 0,
    "solutionSteps": [
      "Amphibians are cold-blooded vertebrates (poikilotherms) that live both on land and in fresh water.",
      "Their skin is moist, glandular, and devoid of scales, functioning actively in cutaneous respiration.",
      "They have a 3-chambered heart (two atria, one ventricle) and undergo external fertilization in an aquatic medium."
    ],
    "hinglishMentorNote": "Amphibians cold-blooded hote hain, unki skin bina scales ke moist hoti hai, 3-chambered heart aur external fertilization hoti hai, isliye Option (A) bilkul sahi hai.",
    "shortcutTrick": "Amphibia = Moist scaleless skin + 3 chambers + External fertilization."
  },
  {
    "id": "neet-s3-zoo-160",
    "track": "NEET",
    "subject": "Biology",
    "chapterId": "neet-set03-160",
    "chapterName": "Animal Kingdom - Reptilia Heart",
    "ncertRef": "NCERT 2026-27 (Animal Kingdom - Reptilia Heart)",
    "yearTag": "NEET 2022",
    "format": "MCQ",
    "difficulty": "Easy",
    "prompt": "While reptiles typically possess a 3-chambered heart with an incomplete ventricular septum, which reptile possesses a completely 4-chambered heart?",
    "options": [
      "Crocodile (Crocodilus)",
      "Chameleon",
      "Calotes (Garden lizard)",
      "Naja (Cobra)"
    ],
    "correctIndex": 0,
    "solutionSteps": [
      "Reptiles typically possess a 3-chambered heart with an incomplete interventricular septum separating the ventricle.",
      "Crocodilians (Crocodile, Alligator, Gavialis) are the notable reptilian exception possessing a fully 4-chambered heart.",
      "Their ventricles are completely divided into distinct right and left chambers by a complete muscular septum."
    ],
    "hinglishMentorNote": "Reptiles mein 3-chambered heart hota hai, par crocodile ek famous NCERT exception hai jisme complete 4-chambered heart hota hai, isliye Option (A) bilkul sahi hai.",
    "shortcutTrick": "Reptile heart exception = Crocodile (4 chambers: 2 atria + 2 ventricles)."
  },
  {
    "id": "neet-s3-zoo-161",
    "track": "NEET",
    "subject": "Biology",
    "chapterId": "neet-set03-161",
    "chapterName": "Animal Tissues - Simple Squamous",
    "ncertRef": "NCERT 2026-27 (Animal Tissues - Simple Squamous)",
    "yearTag": "NEET 2023",
    "format": "MCQ",
    "difficulty": "Moderate",
    "prompt": "Simple squamous epithelium composed of a single thin layer of flattened cells with irregular boundaries forms the diffusion membrane in:",
    "options": [
      "Alveoli of lungs and walls of blood capillaries (endothelium)",
      "Tubular parts of nephrons",
      "Stomach mucosa",
      "Skin surface"
    ],
    "correctIndex": 0,
    "solutionSteps": [
      "Simple squamous epithelium consists of a single delicate layer of flattened, polygonal cells with irregular boundaries.",
      "Its wafer-thin profile offers minimal resistance, making it uniquely adapted to form a diffusion and filtration boundary.",
      "NCERT identifies its major locations in the air sacs (alveoli) of lungs and the endothelial lining of blood capillaries."
    ],
    "hinglishMentorNote": "Alveoli aur blood capillaries mein gas aur substance exchange ke liye patli simple squamous epithelium hoti hai, isliye Option (A) bilkul sahi hai.",
    "shortcutTrick": "Squamous = Flat pavement cells = Gas/nutrient diffusion membrane!"
  },
  {
    "id": "neet-s3-zoo-162",
    "track": "NEET",
    "subject": "Biology",
    "chapterId": "neet-set03-162",
    "chapterName": "Animal Tissues - Osteocytes",
    "ncertRef": "NCERT 2026-27 (Animal Tissues - Osteocytes)",
    "yearTag": "NEET 2024",
    "format": "MCQ",
    "difficulty": "Tough",
    "prompt": "Bone cells (osteocytes) are embedded in fluid-filled cavities within the hard, non-pliable collagenous matrix called:",
    "options": [
      "Lacunae",
      "Canaliculi",
      "Haversian canals",
      "Chondrocytes"
    ],
    "correctIndex": 0,
    "solutionSteps": [
      "Bone is a specialized rigid connective tissue containing collagen fibers and calcium phosphate matrix.",
      "Mature bone cells known as osteocytes are housed within small fluid-filled cavities in the matrix termed lacunae.",
      "These lacunae communicate with each other and vascular channels through microscopic cytoplasmic canals called canaliculi."
    ],
    "hinglishMentorNote": "Bone matrix ke andar jin fluid-filled cavities mein osteocytes maujood hote hain unhe lacunae kehte hain, isliye Option (A) bilkul sahi hai.",
    "shortcutTrick": "Osteocytes live inside Lacunae!"
  },
  {
    "id": "neet-s3-zoo-163",
    "track": "NEET",
    "subject": "Biology",
    "chapterId": "neet-set03-163",
    "chapterName": "Blood - Erythrocyte Life Span",
    "ncertRef": "NCERT 2026-27 (Blood - Erythrocyte Life Span)",
    "yearTag": "NEET 2021",
    "format": "MCQ",
    "difficulty": "Easy",
    "prompt": "In healthy human adults, red blood cells (erythrocytes) have an average lifespan of about 120 days and are subsequently destroyed in the:",
    "options": [
      "Spleen (the \"graveyard of RBCs\")",
      "Liver only",
      "Kidneys",
      "Heart"
    ],
    "correctIndex": 0,
    "solutionSteps": [
      "Human erythrocytes (RBCs) lack a nucleus and organelles, functioning in oxygen transport with an average lifespan of 120 days.",
      "As RBCs age, their cell membranes become rigid, fragile, and vulnerable to mechanical shear.",
      "The spleen contains narrow vascular sinusoids where worn-out RBCs are trapped and destroyed by splenic macrophages, earning it the title 'graveyard of RBCs'."
    ],
    "hinglishMentorNote": "120 din ke baad purani aur kamzor RBCs ko spleen ke macrophages destroy karte hain, isliye spleen ko graveyard of RBCs kehte hain, isliye Option (A) bilkul sahi hai.",
    "shortcutTrick": "Spleen = Graveyard of RBCs (120 days lifespan)."
  },
  {
    "id": "neet-s3-zoo-164",
    "track": "NEET",
    "subject": "Biology",
    "chapterId": "neet-set03-164",
    "chapterName": "Frog - Nictitating Membrane",
    "ncertRef": "NCERT 2026-27 (Frog - Nictitating Membrane)",
    "yearTag": "NEET 2020",
    "format": "MCQ",
    "difficulty": "Moderate",
    "prompt": "The eyes of a frog are protected while swimming underwater by a transparent third eyelid called the:",
    "options": [
      "Nictitating membrane",
      "Tympanum",
      "Cornea",
      "Iris"
    ],
    "correctIndex": 0,
    "solutionSteps": [
      "The eyes of a frog are large, spherical, and situated in orbits on either side of the head.",
      "While swimming in water, a transparent third eyelid known as the nictitating membrane folds up over the eye.",
      "This specialized membrane shields the cornea from aquatic debris and irritation while maintaining full visual transparency."
    ],
    "hinglishMentorNote": "Frog jab paani mein swim karta hai to uski aankh ko nictitating membrane safely cover karke protect karti hai, isliye Option (A) bilkul sahi hai.",
    "shortcutTrick": "Frog's underwater transparent shield = Nictitating membrane!"
  },
  {
    "id": "neet-s3-zoo-165",
    "track": "NEET",
    "subject": "Biology",
    "chapterId": "neet-set03-165",
    "chapterName": "Breathing - Expiration Mechanism",
    "ncertRef": "NCERT 2026-27 (Breathing - Expiration Mechanism)",
    "yearTag": "NEET 2022",
    "format": "MCQ",
    "difficulty": "Tough",
    "prompt": "Normal quiet expiration in a resting human is primarily a passive process caused by:",
    "options": [
      "Relaxation of diaphragm and external intercostal muscles due to lung elastic recoil",
      "Active contraction of internal intercostals",
      "Contraction of abdominal muscles",
      "Expansion of ribs"
    ],
    "correctIndex": 0,
    "solutionSteps": [
      "Normal quiet breathing at rest does not require active muscular effort to exhale air.",
      "Expiration occurs passively when the diaphragm and external intercostal muscles relax back to their original resting positions.",
      "The elastic recoil of lung parenchyma reduces thoracic volume, increasing intra-pulmonary pressure above atmospheric pressure to drive air out."
    ],
    "hinglishMentorNote": "Quiet expiration bina kisi active contraction ke hoti hai kyunki diaphragm aur external intercostals relax hote hain aur lungs recoil karte hain, isliye Option (A) bilkul sahi hai.",
    "shortcutTrick": "Quiet breathing: Inspiration is active; Expiration is passive!"
  },
  {
    "id": "neet-s3-zoo-166",
    "track": "NEET",
    "subject": "Biology",
    "chapterId": "neet-set03-166",
    "chapterName": "Gas Transport - Carbon Monoxide Toxicity",
    "ncertRef": "NCERT 2026-27 (Gas Transport - Carbon Monoxide Toxicity)",
    "yearTag": "NEET 2024",
    "format": "MCQ",
    "difficulty": "Easy",
    "prompt": "Carbon monoxide (CO) is a fatal poison because its affinity for binding to hemoglobin is approximately:",
    "options": [
      "200 - 250 times greater than that of oxygen",
      "Equal to oxygen",
      "10 times lower than oxygen",
      "2 times greater"
    ],
    "correctIndex": 0,
    "solutionSteps": [
      "Carbon monoxide (CO) binds competitively to the ferrous heme iron of hemoglobin to form stable carboxyhemoglobin.",
      "Hemoglobin possesses an affinity for carbon monoxide that is roughly 200 to 250 times greater than that for oxygen (O2).",
      "This exceptionally tight binding displaces oxygen and prevents oxygen unloading at tissues, inducing lethal cellular hypoxia."
    ],
    "hinglishMentorNote": "Carbon monoxide ki hemoglobin se binding affinity oxygen se 200-250 guna zyada hoti hai jo oxygen delivery block kar deti hai, isliye Option (A) bilkul sahi hai.",
    "shortcutTrick": "CO-Hb affinity is 200-250x higher than O2-Hb affinity!"
  },
  {
    "id": "neet-s3-zoo-167",
    "track": "NEET",
    "subject": "Biology",
    "chapterId": "neet-set03-167",
    "chapterName": "Blood - ABO Codominance",
    "ncertRef": "NCERT 2026-27 (Blood - ABO Codominance)",
    "yearTag": "NEET 2020",
    "format": "MCQ",
    "difficulty": "Moderate",
    "prompt": "A person with blood group AB exhibits both A and B antigens on their red blood cells because the alleles I^A and I^B show:",
    "options": [
      "Codominance",
      "Incomplete dominance",
      "Pleiotropy",
      "Polygenic inheritance"
    ],
    "correctIndex": 0,
    "solutionSteps": [
      "The human ABO blood grouping system is governed by three alleles of the I gene: I^A, I^B, and i.",
      "Alleles I^A and I^B both produce distinct surface glycosyltransferase enzymes that add A and B sugar antigens onto RBCs.",
      "In an I^A I^B individual, both alleles are fully and independently expressed without blending or dominance over each other, exhibiting codominance."
    ],
    "hinglishMentorNote": "AB blood group mein I^A aur I^B dono alleles poori tarah apna antigen banate hain jo codominance ka best example hai, isliye Option (A) bilkul sahi hai.",
    "shortcutTrick": "AB blood type = Codominance (Both A and B antigens express simultaneously)."
  },
  {
    "id": "neet-s3-zoo-168",
    "track": "NEET",
    "subject": "Biology",
    "chapterId": "neet-set03-168",
    "chapterName": "Circulation - Cardiac Cycle Duration",
    "ncertRef": "NCERT 2026-27 (Circulation - Cardiac Cycle Duration)",
    "yearTag": "NEET 2023",
    "format": "MCQ",
    "difficulty": "Tough",
    "prompt": "In a normal healthy human heart beating at 75 beats per minute, the duration of one complete cardiac cycle is:",
    "options": [
      "0.8 seconds (Atrial systole 0.1s, Ventricular systole 0.3s, Joint diastole 0.4s)",
      "0.5 seconds",
      "1.0 second",
      "0.2 seconds"
    ],
    "correctIndex": 0,
    "solutionSteps": [
      "At a normal resting heart rate of 75 beats per minute, the time for one cardiac cycle is calculated as: 60 / 75 = 0.8 seconds.",
      "This 0.8-second duration is divided into atrial systole lasting 0.1 seconds and ventricular systole lasting 0.3 seconds.",
      "The remaining 0.4 seconds is joint diastole, during which all four cardiac chambers relax and ventricles passively fill."
    ],
    "hinglishMentorNote": "75 bpm par cardiac cycle duration 60/75 = 0.8s hoti hai (0.1s atrial + 0.3s ventricular + 0.4s joint diastole), isliye Option (A) bilkul sahi hai.",
    "shortcutTrick": "Cardiac cycle = 60 / HR = 0.8 s (0.1s + 0.3s + 0.4s)."
  },
  {
    "id": "neet-s3-zoo-169",
    "track": "NEET",
    "subject": "Biology",
    "chapterId": "neet-set03-169",
    "chapterName": "ECG - T Wave Meaning",
    "ncertRef": "NCERT 2026-27 (ECG - T Wave Meaning)",
    "yearTag": "NEET 2021",
    "format": "MCQ",
    "difficulty": "Easy",
    "prompt": "In a normal clinical electrocardiogram (ECG), the T wave represents:",
    "options": [
      "Ventricular repolarization (return of ventricles from excited to resting state)",
      "Atrial depolarization",
      "Ventricular depolarization",
      "Atrial repolarization"
    ],
    "correctIndex": 0,
    "solutionSteps": [
      "In a standard electrocardiogram (ECG), the P wave denotes atrial depolarization and the QRS complex marks ventricular depolarization.",
      "The T wave represents ventricular repolarization, which reflects the electrical recovery of ventricles from the excited to the resting state.",
      "The end of the T wave marks the completion of mechanical ventricular systole."
    ],
    "hinglishMentorNote": "ECG mein T wave ventricles ke wapas resting state mein aane yani ventricular repolarization ko represent karti hai, isliye Option (A) bilkul sahi hai.",
    "shortcutTrick": "ECG Wave Guide: P = Atrial Depol, QRS = Ventricular Depol, T = Ventricular Repol!"
  },
  {
    "id": "neet-s3-zoo-170",
    "track": "NEET",
    "subject": "Biology",
    "chapterId": "neet-set03-170",
    "chapterName": "Excretion - GFR Value",
    "ncertRef": "NCERT 2026-27 (Excretion - GFR Value)",
    "yearTag": "NEET 2022",
    "format": "MCQ",
    "difficulty": "Moderate",
    "prompt": "The Glomerular Filtration Rate (GFR) in a healthy human adult is approximately:",
    "options": [
      "125 mL/min (~180 Liters per day)",
      "125 L/min",
      "50 mL/min",
      "18 Liters per day"
    ],
    "correctIndex": 0,
    "solutionSteps": [
      "Glomerular Filtration Rate (GFR) is the volume of ultrafiltrate produced per minute by all nephrons of both kidneys combined.",
      "In a healthy human adult, GFR is approximately 125 mL per minute.",
      "On a daily basis, this equals: 125 mL/min x 1440 min/day = 180 Liters per day, of which ~99% is reabsorbed by renal tubules."
    ],
    "hinglishMentorNote": "Healthy human adult mein dono kidneys milkar 125 mL/min ya 180 Liters/day filtrate banati hain, isliye Option (A) bilkul sahi hai.",
    "shortcutTrick": "Normal GFR = 125 mL/min = 180 L/day (1.5 L urine output)."
  },
  {
    "id": "neet-s3-zoo-171",
    "track": "NEET",
    "subject": "Biology",
    "chapterId": "neet-set03-171",
    "chapterName": "Excretion - Micturition Reflex",
    "ncertRef": "NCERT 2026-27 (Excretion - Micturition Reflex)",
    "yearTag": "NEET 2024",
    "format": "MCQ",
    "difficulty": "Tough",
    "prompt": "The process of release of urine (micturition) is initiated when stretch receptors on the urinary bladder wall send impulses to the:",
    "options": [
      "Central Nervous System (CNS), triggering parasympathetic motor signals to contract bladder smooth muscles",
      "Adrenal cortex",
      "Heart",
      "Bone marrow"
    ],
    "correctIndex": 0,
    "solutionSteps": [
      "As the urinary bladder fills with urine, the expanding wall stimulates mechanosensory stretch receptors.",
      "These receptors transmit afferent nerve impulses to the Central Nervous System (micturition center in the spinal cord).",
      "The CNS responds by sending parasympathetic motor signals to contract the detrusor smooth muscle and relax the internal urethral sphincter."
    ],
    "hinglishMentorNote": "Bladder stretch hone par signals seedhe CNS jaate hain jahan se parasympathetic motor orders bladder ko contract karwake micturition karwate hain, isliye Option (A) bilkul sahi hai.",
    "shortcutTrick": "Micturition reflex: Stretch receptors -> CNS -> Bladder smooth muscle contraction!"
  },
  {
    "id": "neet-s3-zoo-172",
    "track": "NEET",
    "subject": "Biology",
    "chapterId": "neet-set03-172",
    "chapterName": "Excretion - Hemodialysis Heparin",
    "ncertRef": "NCERT 2026-27 (Excretion - Hemodialysis Heparin)",
    "yearTag": "NEET 2020",
    "format": "MCQ",
    "difficulty": "Easy",
    "prompt": "During hemodialysis of an uremic patient, blood pumped from an artery into the artificial kidney dialyzing unit is treated with:",
    "options": [
      "Heparin (as an anticoagulant)",
      "Anti-heparin",
      "Insulin",
      "Thrombin"
    ],
    "correctIndex": 0,
    "solutionSteps": [
      "In hemodialysis for kidney failure, arterial blood is channeled through an external dialyzer containing porous cellophane tubes.",
      "To prevent spontaneous coagulation when blood contacts artificial tubing, an anticoagulant such as heparin is added immediately.",
      "Before returning the purified blood back through a vein, anti-heparin is introduced to restore normal clotting ability."
    ],
    "hinglishMentorNote": "Artery se blood bahar nikalte hi artificial dialyzer mein clotting rokne ke liye heparin milaya jaata hai, isliye Option (A) bilkul sahi hai.",
    "shortcutTrick": "Artery to dialyzer = Add Heparin; Dialyzer to vein = Add Anti-heparin!"
  },
  {
    "id": "neet-s3-zoo-173",
    "track": "NEET",
    "subject": "Biology",
    "chapterId": "neet-set03-173",
    "chapterName": "Locomotion - Sarcomere Structure",
    "ncertRef": "NCERT 2026-27 (Locomotion - Sarcomere Structure)",
    "yearTag": "NEET 2023",
    "format": "MCQ",
    "difficulty": "Moderate",
    "prompt": "The functional contractile unit of a myofibril bounded between two successive Z-lines is the:",
    "options": [
      "Sarcomere",
      "A-band",
      "I-band",
      "H-zone"
    ],
    "correctIndex": 0,
    "solutionSteps": [
      "A striated muscle myofibril consists of repeating transverse light I-bands (actin) and dark A-bands (myosin).",
      "Each I-band is bisected centrally by a thin, dense proteinaceous partition called the Z-line.",
      "The anatomical and functional contractile unit of a muscle fiber bounded between two successive Z-lines is termed the sarcomere."
    ],
    "hinglishMentorNote": "Muscle myofibril mein do consecutive Z-lines ke beech ke functional unit ko sarcomere kehte hain, isliye Option (A) bilkul sahi hai.",
    "shortcutTrick": "Functional contractile unit = Distance between two Z-lines = Sarcomere!"
  },
  {
    "id": "neet-s3-zoo-174",
    "track": "NEET",
    "subject": "Biology",
    "chapterId": "neet-set03-174",
    "chapterName": "Locomotion - Sarcoplasmic Reticulum",
    "ncertRef": "NCERT 2026-27 (Locomotion - Sarcoplasmic Reticulum)",
    "yearTag": "NEET 2021",
    "format": "MCQ",
    "difficulty": "Tough",
    "prompt": "The intracellular storehouse of calcium ions (Ca2+) necessary for skeletal muscle contraction is the:",
    "options": [
      "Sarcoplasmic reticulum",
      "Mitochondria",
      "Golgi complex",
      "Ribosome"
    ],
    "correctIndex": 0,
    "solutionSteps": [
      "The sarcoplasmic reticulum is a specialized modified smooth endoplasmic reticulum forming a network around myofibrils.",
      "It actively sequesters and stores high concentrations of calcium ions (Ca2+) within its terminal cisternae.",
      "Upon action potential arrival via transverse (T) tubules, Ca2+ is released into the sarcoplasm to bind troponin C and trigger contraction."
    ],
    "hinglishMentorNote": "Skeletal muscle fiber ke andar calcium ions ka main storage house sarcoplasmic reticulum hota hai, isliye Option (A) bilkul sahi hai.",
    "shortcutTrick": "Intracellular Ca2+ reservoir in muscle = Sarcoplasmic reticulum!"
  },
  {
    "id": "neet-s3-zoo-175",
    "track": "NEET",
    "subject": "Biology",
    "chapterId": "neet-set03-175",
    "chapterName": "Locomotion - Tetany Cause",
    "ncertRef": "NCERT 2026-27 (Locomotion - Tetany Cause)",
    "yearTag": "NEET 2024",
    "format": "MCQ",
    "difficulty": "Easy",
    "prompt": "Rapid violent spasms in muscles (tetany) are caused physiologically by:",
    "options": [
      "Low calcium ion (Ca2+) concentration in body fluids (hypocalcemia)",
      "High sodium levels",
      "Lactic acid buildup only",
      "Hypercalcemia"
    ],
    "correctIndex": 0,
    "solutionSteps": [
      "Tetany is a neuromuscular disorder marked by rapid, violent involuntary spasms and sustained muscle contractions.",
      "It is physiologically triggered by hypocalcemia, which is a critically low calcium ion (Ca2+) level in extracellular body fluids.",
      "Low extracellular Ca2+ increases cell membrane permeability to sodium, causing spontaneous repetitive depolarizations of motor neurons."
    ],
    "hinglishMentorNote": "Body fluids mein calcium (Ca2+) ki kami hone se nerves aur muscles hyperactive ho jaati hain jisse tetany ke violent spasms aate hain, isliye Option (A) bilkul sahi hai.",
    "shortcutTrick": "Tetany = Low Ca2+ (hypocalcemia) causing wild muscle contractions!"
  },
  {
    "id": "neet-s3-zoo-176",
    "track": "NEET",
    "subject": "Biology",
    "chapterId": "neet-set03-176",
    "chapterName": "Endocrine - Pituitary Dwarfism",
    "ncertRef": "NCERT 2026-27 (Endocrine - Pituitary Dwarfism)",
    "yearTag": "NEET 2022",
    "format": "MCQ",
    "difficulty": "Moderate",
    "prompt": "Deficiency or hyposecretion of Growth Hormone (GH) during childhood prior to puberty results in:",
    "options": [
      "Pituitary dwarfism (proportionate stunted growth without mental retardation)",
      "Cretinism (with mental retardation)",
      "Acromegaly",
      "Addison disease"
    ],
    "correctIndex": 0,
    "solutionSteps": [
      "Growth Hormone (GH) secreted by the anterior pituitary regulates systemic body growth, protein anabolism, and bone elongation.",
      "Hyposecretion of GH during childhood prior to epiphyseal fusion results in stunted physical growth called pituitary dwarfism.",
      "Unlike cretinism (caused by congenital hypothyroidism), pituitary dwarfs show proportionate skeletal development and retain normal intelligence."
    ],
    "hinglishMentorNote": "Bachpan mein Growth Hormone ki kami se shareer ka vikas rukta hai jise pituitary dwarfism kehte hain aur isme intelligence bilkul normal rehti hai, isliye Option (A) bilkul sahi hai.",
    "shortcutTrick": "Childhood GH deficiency = Pituitary dwarfism (normal IQ, proportionate body)!"
  },
  {
    "id": "neet-s3-zoo-177",
    "track": "NEET",
    "subject": "Biology",
    "chapterId": "neet-set03-177",
    "chapterName": "Endocrine - Diabetes Insipidus",
    "ncertRef": "NCERT 2026-27 (Endocrine - Diabetes Insipidus)",
    "yearTag": "NEET 2020",
    "format": "MCQ",
    "difficulty": "Tough",
    "prompt": "Diabetes insipidus, characterized by excessive water loss in urine (polyuria) and intense thirst, is caused by:",
    "options": [
      "Hyposecretion of Antidiuretic Hormone (ADH / Vasopressin)",
      "Insulin deficiency",
      "Hypersecretion of aldosterone",
      "Thyroxine deficiency"
    ],
    "correctIndex": 0,
    "solutionSteps": [
      "Antidiuretic Hormone (ADH / Vasopressin) stimulates water reabsorption from distal convoluted tubules and collecting ducts.",
      "Hyposecretion or deficiency of ADH prevents water conservation by renal tubules, causing massive excretion of dilute urine (polyuria).",
      "This dehydration triggers extreme thirst (polydipsia), a clinical hallmark of the disorder known as diabetes insipidus."
    ],
    "hinglishMentorNote": "ADH ya vasopressin ki kami se kidney paani absorb nahi kar paati jisse excessive polyuria aur pyaas lagti hai jise diabetes insipidus kehte hain, isliye Option (A) bilkul sahi hai.",
    "shortcutTrick": "Deficiency of ADH = Diabetes Insipidus (insipid/tasteless urine due to water loss)!"
  },
  {
    "id": "neet-s3-zoo-178",
    "track": "NEET",
    "subject": "Biology",
    "chapterId": "neet-set03-178",
    "chapterName": "Endocrine - Diabetes Mellitus Ketone Bodies",
    "ncertRef": "NCERT 2026-27 (Endocrine - Diabetes Mellitus Ketone Bodies)",
    "yearTag": "NEET 2023",
    "format": "MCQ",
    "difficulty": "Easy",
    "prompt": "In clinical urine analysis, diabetes mellitus is diagnosed by the simultaneous presence of:",
    "options": [
      "Glucose (glycosuria) and Ketone bodies (ketonuria)",
      "Proteins and bile salts",
      "Uric acid crystals and RBCs",
      "Calcium oxalate"
    ],
    "correctIndex": 0,
    "solutionSteps": [
      "Diabetes mellitus is a chronic metabolic disorder marked by insulin deficiency or receptor insensitivity, resulting in severe hyperglycemia.",
      "When blood glucose surpasses the renal threshold (~180 mg/dL), glucose appears in the urine, termed glycosuria.",
      "Due to impaired glucose uptake, cells rapidly metabolize fatty acids, leading to accumulation and urinary excretion of ketone bodies (ketonuria)."
    ],
    "hinglishMentorNote": "Urine test mein glucose (glycosuria) aur ketone bodies (ketonuria) dono ka milna diabetes mellitus ka classic clinical indicator hai, isliye Option (A) bilkul sahi hai.",
    "shortcutTrick": "Urine hallmarks of Diabetes Mellitus = Glycosuria + Ketonuria!"
  },
  {
    "id": "neet-s3-zoo-179",
    "track": "NEET",
    "subject": "Biology",
    "chapterId": "neet-set03-179",
    "chapterName": "Endocrine - Addison Disease",
    "ncertRef": "NCERT 2026-27 (Endocrine - Addison Disease)",
    "yearTag": "NEET 2021",
    "format": "MCQ",
    "difficulty": "Moderate",
    "prompt": "Hyposecretion of mineralocorticoids and glucocorticoids from the adrenal cortex causes:",
    "options": [
      "Addison disease (hypoglycemia, weakness, nausea, and bronze pigmentation of skin)",
      "Cushing syndrome",
      "Grave disease",
      "Tetany"
    ],
    "correctIndex": 0,
    "solutionSteps": [
      "Hyposecretion of hormones (glucocorticoids and mineralocorticoids) by the adrenal cortex alters carbohydrate and electrolyte metabolism.",
      "This leads to Addison's disease, characterized by acute weakness, extreme fatigue, hypoglycemia, nausea, and bronze pigmentation of the skin."
    ],
    "hinglishMentorNote": "Adrenal cortex ke hormones ki kami (hyposecretion) se carbohydrate metabolism affect hota hai aur Addison disease hoti hai. Isliye Option (A) bilkul sahi hai.",
    "shortcutTrick": "Adrenal cortex deficiency = Addison disease (Addison = Add/kam hona)."
  },
  {
    "id": "neet-s3-zoo-180",
    "track": "NEET",
    "subject": "Biology",
    "chapterId": "neet-set03-180",
    "chapterName": "Human Reproduction - Sperm Head Acrosome",
    "ncertRef": "NCERT 2026-27 (Human Reproduction - Sperm Head Acrosome)",
    "yearTag": "NEET 2024",
    "format": "MCQ",
    "difficulty": "Tough",
    "prompt": "The cap-like acrosome covering the anterior half of the sperm nucleus is an enzymatic derivative of which cellular organelle?",
    "options": [
      "Golgi apparatus",
      "Lysosome",
      "Centrosome",
      "Endoplasmic reticulum"
    ],
    "correctIndex": 0,
    "solutionSteps": [
      "During spermiogenesis, the Golgi apparatus of the spermatid coalesces and transforms into the cap-like acrosome covering the anterior nucleus.",
      "The acrosome contains hydrolytic enzymes (sperm lysins like hyaluronidase and acrosin) required for penetrating the ovum envelopes."
    ],
    "hinglishMentorNote": "Sperm ka acrosome Golgi complex se derive hota hai jisme ovum penetrate karne wale enzymes hote hain. Isliye Option (A) bilkul sahi hai.",
    "shortcutTrick": "Acro-Golgi: Acrosome is a modified Golgi apparatus."
  },
  {
    "id": "neet-s3-zoo-181",
    "track": "NEET",
    "subject": "Biology",
    "chapterId": "neet-set03-181",
    "chapterName": "Human Reproduction - Fertilization Site",
    "ncertRef": "NCERT 2026-27 (Human Reproduction - Fertilization Site)",
    "yearTag": "NEET 2021",
    "format": "MCQ",
    "difficulty": "Easy",
    "prompt": "In the human female reproductive system, fertilization of the ovum by a spermatozoon normally occurs in the:",
    "options": [
      "Ampullary region of the fallopian tube",
      "Isthmus",
      "Infundibulum",
      "Uterine cavity"
    ],
    "correctIndex": 0,
    "solutionSteps": [
      "As stated in NCERT, the ovum released from the ovary is transported to the ampullary region of the fallopian tube.",
      "Fertilization takes place when sperm and ovum are simultaneously transported to the ampullary region."
    ],
    "hinglishMentorNote": "Human female me egg aur sperm ka fertilization fallopian tube ke ampullary region me hota hai. Isliye Option (A) bilkul sahi hai.",
    "shortcutTrick": "A for Ampulla = Actual site of fertilization."
  },
  {
    "id": "neet-s3-zoo-182",
    "track": "NEET",
    "subject": "Biology",
    "chapterId": "neet-set03-182",
    "chapterName": "Reproduction - Pregnancy Hormones",
    "ncertRef": "NCERT 2026-27 (Reproduction - Pregnancy Hormones)",
    "yearTag": "NEET 2023",
    "format": "MCQ",
    "difficulty": "Moderate",
    "prompt": "To loosen the pubic symphysis and pelvic ligaments for facilitating parturition (childbirth), which hormone is secreted during late pregnancy?",
    "options": [
      "Relaxin",
      "Progesterone",
      "Oxytocin",
      "Prolactin"
    ],
    "correctIndex": 0,
    "solutionSteps": [
      "Relaxin is secreted in the later phase of pregnancy by the ovary (corpus luteum and placenta).",
      "It softens and loosens the pubic symphysis and pelvic ligaments, widening the birth canal to facilitate smooth parturition."
    ],
    "hinglishMentorNote": "Childbirth ke samay pelvic ligaments aur pubic symphysis ko loosen karne ke liye relaxin hormone secrete hota hai. Isliye Option (A) bilkul sahi hai.",
    "shortcutTrick": "Relaxin relaxes pelvic ligaments for smooth delivery."
  },
  {
    "id": "neet-s3-zoo-183",
    "track": "NEET",
    "subject": "Biology",
    "chapterId": "neet-set03-183",
    "chapterName": "Reproductive Health - Amniocentesis",
    "ncertRef": "NCERT 2026-27 (Reproductive Health - Amniocentesis)",
    "yearTag": "NEET 2020",
    "format": "MCQ",
    "difficulty": "Tough",
    "prompt": "Amniocentesis is a medical diagnostic technique legally permitted in India solely for:",
    "options": [
      "Detecting chromosomal anomalies and fetal genetic disorders (e.g. Down syndrome)",
      "Determining the sex of the unborn fetus",
      "Inducing artificial abortion",
      "Checking maternal blood pressure"
    ],
    "correctIndex": 0,
    "solutionSteps": [
      "Amniocentesis analyzes fetal cells in amniotic fluid to check the chromosomal pattern of the developing fetus.",
      "To prevent female foeticide, sex determination is legally banned, and the procedure is strictly restricted to diagnosing genetic disorders such as Down syndrome and hemophilia."
    ],
    "hinglishMentorNote": "India me amniocentesis ka legal use sirf chromosomal abnormalities aur genetic defects detect karne ke liye hai. Isliye Option (A) bilkul sahi hai.",
    "shortcutTrick": "Amniocentesis: Legally ONLY for genetic disorders, sex determination is strictly banned."
  },
  {
    "id": "neet-s3-zoo-184",
    "track": "NEET",
    "subject": "Biology",
    "chapterId": "neet-set03-184",
    "chapterName": "Reproductive Health - Copper IUDs",
    "ncertRef": "NCERT 2026-27 (Reproductive Health - Copper IUDs)",
    "yearTag": "NEET 2022",
    "format": "MCQ",
    "difficulty": "Easy",
    "prompt": "Copper-releasing intrauterine devices (like CuT, Cu7, Multiload 375) prevent pregnancy primarily by:",
    "options": [
      "Releasing copper ions that suppress sperm motility and fertilizing capacity",
      "Inhibiting ovulation",
      "Blocking fallopian tubes surgically",
      "Acting as physical rubber barrier"
    ],
    "correctIndex": 0,
    "solutionSteps": [
      "Copper-releasing IUDs (CuT, Cu7, Multiload 375) release copper ions directly into the uterine cavity.",
      "The released Cu ions suppress sperm motility and fertilizing capacity while promoting phagocytosis of sperms within the uterus."
    ],
    "hinglishMentorNote": "Copper-releasing IUDs se nikalne wale Cu ions sperms ki motility aur fertilizing capacity ko suppress karte hain. Isliye Option (A) bilkul sahi hai.",
    "shortcutTrick": "Cu-IUDs = Copper suppresses motility and fertilizing capacity."
  },
  {
    "id": "neet-s3-zoo-185",
    "track": "NEET",
    "subject": "Biology",
    "chapterId": "neet-set03-185",
    "chapterName": "Reproductive Health - ICSI",
    "ncertRef": "NCERT 2026-27 (Reproductive Health - ICSI)",
    "yearTag": "NEET 2024",
    "format": "MCQ",
    "difficulty": "Moderate",
    "prompt": "Intra-Cytoplasmic Sperm Injection (ICSI) is a specialized assisted reproductive technology suited for cases of:",
    "options": [
      "Severe male infertility with extremely low sperm count (oligozoospermia)",
      "Blocked fallopian tubes with normal sperm",
      "Surrogate pregnancy only",
      "Rh-incompatibility"
    ],
    "correctIndex": 0,
    "solutionSteps": [
      "ICSI (Intra-Cytoplasmic Sperm Injection) is a specialized ART procedure where a single sperm is directly injected into the cytoplasm of an ovum.",
      "It is primarily employed in cases of severe male infertility, particularly severe oligozoospermia (extremely low sperm count) or poor sperm motility."
    ],
    "hinglishMentorNote": "ICSI me sperm ko directly egg ke cytoplasm me inject karte hain, jo low sperm count (oligozoospermia) me best solution hai. Isliye Option (A) bilkul sahi hai.",
    "shortcutTrick": "ICSI = Direct injection for severe male infertility / oligospermia."
  },
  {
    "id": "neet-s3-zoo-186",
    "track": "NEET",
    "subject": "Biology",
    "chapterId": "neet-set03-186",
    "chapterName": "Evolution - Analogous Examples",
    "ncertRef": "NCERT 2026-27 (Evolution - Analogous Examples)",
    "yearTag": "NEET 2023",
    "format": "MCQ",
    "difficulty": "Tough",
    "prompt": "Which of the following pairs of anatomical structures represents ANALOGOUS organs resulting from convergent evolution?",
    "options": [
      "Flippers of penguins and dolphins",
      "Forelimbs of cheetah and human",
      "Thorns of Bougainvillea and tendrils of Cucurbita",
      "Vertebrate hearts and brains"
    ],
    "correctIndex": 0,
    "solutionSteps": [
      "Analogous structures have different anatomical designs and evolutionary origins but perform similar functions due to adaptation to similar habitats (convergent evolution).",
      "Flippers of penguins (birds) and dolphins (mammals) serve the same swimming function through convergent evolution, representing analogous organs."
    ],
    "hinglishMentorNote": "Penguin aur dolphin ke flippers alag origin ke hain par dono swimming ka kaam karte hain, jo convergent evolution darshata hai. Isliye Option (A) bilkul sahi hai.",
    "shortcutTrick": "Flippers of penguin and dolphin = Analogous (Different origin, same function)."
  },
  {
    "id": "neet-s3-zoo-187",
    "track": "NEET",
    "subject": "Biology",
    "chapterId": "neet-set03-187",
    "chapterName": "Evolution - Founder Effect",
    "ncertRef": "NCERT 2026-27 (Evolution - Founder Effect)",
    "yearTag": "NEET 2023",
    "format": "MCQ",
    "difficulty": "Easy",
    "prompt": "When a small group of emigrant individuals establishes an isolated new population with gene frequencies drastically differing from original parent stock, it is called:",
    "options": [
      "Founder effect",
      "Natural selection",
      "Bottleneck effect only",
      "Industrial melanism"
    ],
    "correctIndex": 0,
    "solutionSteps": [
      "When a small emigrant group separates from the main population, genetic drift causes drastic shifts in allele frequencies in the isolated colony.",
      "The original drifted individuals become the founders, and this evolutionary phenomenon is called the Founder effect."
    ],
    "hinglishMentorNote": "Jab ek chhota emigrant group nayi jagah nayi population banata hai jinki gene frequencies original se alag hoti hain, to use Founder effect kehte hain. Isliye Option (A) bilkul sahi hai.",
    "shortcutTrick": "Small colonizing group = Founders of new population = Founder effect."
  },
  {
    "id": "neet-s3-zoo-188",
    "track": "NEET",
    "subject": "Biology",
    "chapterId": "neet-set03-188",
    "chapterName": "Human Health - Elephantiasis",
    "ncertRef": "NCERT 2026-27 (Human Health - Elephantiasis)",
    "yearTag": "NEET 2023",
    "format": "MCQ",
    "difficulty": "Moderate",
    "prompt": "Lymphatic filariasis (elephantiasis), causing chronic inflammation and swelling of lower limb lymphatics, is caused by:",
    "options": [
      "Wuchereria bancrofti and Wuchereria malayi",
      "Ascaris lumbricoides",
      "Trichophyton",
      "Entamoeba histolytica"
    ],
    "correctIndex": 0,
    "solutionSteps": [
      "Lymphatic filariasis (elephantiasis) is caused by the filarial nematodes Wuchereria bancrofti and Wuchereria malayi.",
      "These worms reside in the lymphatic vessels (commonly of lower limbs and genital organs), causing slowly developing chronic inflammation and massive swelling."
    ],
    "hinglishMentorNote": "Elephantiasis disease lymphatic vessels me Wuchereria bancrofti aur Wuchereria malayi ke infection se hoti hai. Isliye Option (A) bilkul sahi hai.",
    "shortcutTrick": "Wuchereria (bancrofti & malayi) = Elephantiasis / Filariasis (vector: Culex mosquito)."
  },
  {
    "id": "neet-s3-zoo-189",
    "track": "NEET",
    "subject": "Biology",
    "chapterId": "neet-set03-189",
    "chapterName": "Human Health - Ringworm Fungi",
    "ncertRef": "NCERT 2026-27 (Human Health - Ringworm Fungi)",
    "yearTag": "NEET 2023",
    "format": "MCQ",
    "difficulty": "Tough",
    "prompt": "Ringworm infection (tinea), characterized by dry scaly lesions with intense itching on skin and scalp, is caused by genera:",
    "options": [
      "Microsporum, Trichophyton, and Epidermophyton",
      "Entamoeba",
      "Rhizopus and Mucor",
      "Puccinia"
    ],
    "correctIndex": 0,
    "solutionSteps": [
      "Ringworm (tinea) is a common infectious disease of keratinized skin, hair, and nails characterized by dry, scaly, intensely itchy lesions.",
      "According to NCERT, ringworm is caused by fungi belonging to three genera: Microsporum, Trichophyton, and Epidermophyton."
    ],
    "hinglishMentorNote": "Ringworm infection Microsporum, Trichophyton aur Epidermophyton fungi ke karan hoti hai. Isliye Option (A) bilkul sahi hai.",
    "shortcutTrick": "M-T-E = Microsporum, Trichophyton, Epidermophyton cause ringworm."
  },
  {
    "id": "neet-s3-zoo-190",
    "track": "NEET",
    "subject": "Biology",
    "chapterId": "neet-set03-190",
    "chapterName": "Human Health - Innate Barriers",
    "ncertRef": "NCERT 2026-27 (Human Health - Innate Barriers)",
    "yearTag": "NEET 2023",
    "format": "MCQ",
    "difficulty": "Easy",
    "prompt": "Lysozyme present in human saliva and tears, and hydrochloric acid (HCl) in gastric juice, belong to which innate immunity barrier?",
    "options": [
      "Physiological barriers",
      "Physical barriers",
      "Cellular barriers",
      "Cytokine barriers"
    ],
    "correctIndex": 0,
    "solutionSteps": [
      "Innate immunity consists of four types of barriers: physical, physiological, cellular, and cytokine barriers.",
      "Secretions such as hydrochloric acid (HCl) in gastric juice, and lysozyme in tears and saliva, prevent microbial growth and represent physiological barriers."
    ],
    "hinglishMentorNote": "Saliva, tears ka lysozyme aur stomach ka acid secretions hain jo physiological barrier ka part hain. Isliye Option (A) bilkul sahi hai.",
    "shortcutTrick": "Chemical secretions (Acid, Tears, Saliva, Lysozyme) = Physiological barriers."
  },
  {
    "id": "neet-s3-zoo-191",
    "track": "NEET",
    "subject": "Biology",
    "chapterId": "neet-set03-191",
    "chapterName": "Blood - Granulocytes",
    "ncertRef": "NCERT 2026-27 (Blood - Granulocytes)",
    "yearTag": "NEET 2023",
    "format": "MCQ",
    "difficulty": "Moderate",
    "prompt": "Which of the following white blood cells are AGRANULOCYTES lacking visible cytoplasmic granules?",
    "options": [
      "Lymphocytes and Monocytes",
      "Neutrophils and Eosinophils",
      "Basophils and Neutrophils",
      "Eosinophils and Basophils"
    ],
    "correctIndex": 0,
    "solutionSteps": [
      "White blood cells are divided into granulocytes (possessing cytoplasmic granules) and agranulocytes (lacking visible granules).",
      "Neutrophils, eosinophils, and basophils are granulocytes, whereas lymphocytes and monocytes are agranulocytes."
    ],
    "hinglishMentorNote": "Lymphocytes aur monocytes ke cytoplasm me granules nahi hote, isliye ye agranulocytes hain. Isliye Option (A) bilkul sahi hai.",
    "shortcutTrick": "Agranulocytes = Lymphocytes + Monocytes; Granulocytes = Basophils + Eosinophils + Neutrophils."
  },
  {
    "id": "neet-s3-zoo-192",
    "track": "NEET",
    "subject": "Biology",
    "chapterId": "neet-set03-192",
    "chapterName": "Cardiac Output Stroke Volume",
    "ncertRef": "NCERT 2026-27 (Cardiac Output Stroke Volume)",
    "yearTag": "NEET 2023",
    "format": "MCQ",
    "difficulty": "Tough",
    "prompt": "During each cardiac cycle, each human ventricle pumps out approximately how much blood (Stroke Volume)?",
    "options": [
      "70 mL of blood",
      "500 mL of blood",
      "50 mL of blood",
      "100 mL of blood"
    ],
    "correctIndex": 0,
    "solutionSteps": [
      "Stroke volume (SV) is the volume of blood pumped out by each ventricle during one contraction/cardiac cycle.",
      "In a resting healthy human, stroke volume is approximately 70 mL, producing a cardiac output of ~5 L/min (70 mL x 72 beats/min)."
    ],
    "hinglishMentorNote": "Ek single cardiac cycle me har ventricle lagbhag 70 mL blood pump karta hai jise stroke volume kehte hain. Isliye Option (A) bilkul sahi hai.",
    "shortcutTrick": "Stroke Volume = 70 mL per beat; Cardiac Output ≈ 5 Litres/min."
  },
  {
    "id": "neet-s3-zoo-193",
    "track": "NEET",
    "subject": "Biology",
    "chapterId": "neet-set03-193",
    "chapterName": "Breathing - Residual Volume",
    "ncertRef": "NCERT 2026-27 (Breathing - Residual Volume)",
    "yearTag": "NEET 2023",
    "format": "MCQ",
    "difficulty": "Easy",
    "prompt": "The volume of air remaining in human lungs even after the most forceful expiration is termed:",
    "options": [
      "Residual Volume (RV, ~1100 to 1200 mL)",
      "Tidal Volume",
      "Inspiratory Reserve Volume",
      "Expiratory Reserve Volume"
    ],
    "correctIndex": 0,
    "solutionSteps": [
      "Residual Volume (RV) is the volume of air remaining inside the lungs even after the most forceful expiration.",
      "In a normal adult human, RV averages 1100 mL to 1200 mL and prevents alveolar collapse."
    ],
    "hinglishMentorNote": "Zabardast forced expiration ke baad bhi lungs me bacha rehne wala air volume Residual Volume (1100-1200 mL) hota hai. Isliye Option (A) bilkul sahi hai.",
    "shortcutTrick": "Residual = Remaining volume after maximum forceful expiration (1100-1200 mL)."
  },
  {
    "id": "neet-s3-zoo-194",
    "track": "NEET",
    "subject": "Biology",
    "chapterId": "neet-set03-194",
    "chapterName": "Joints - Hinge Joint",
    "ncertRef": "NCERT 2026-27 (Joints - Hinge Joint)",
    "yearTag": "NEET 2023",
    "format": "MCQ",
    "difficulty": "Moderate",
    "prompt": "The elbow joint and knee joint in the human skeleton are examples of:",
    "options": [
      "Hinge synovial joint",
      "Ball and socket joint",
      "Pivot joint",
      "Saddle joint"
    ],
    "correctIndex": 0,
    "solutionSteps": [
      "Hinge joints are synovial joints that restrict movement primarily to a single plane (flexion and extension).",
      "The elbow joint (between humerus and ulna) and knee joint are classic examples of hinge synovial joints in NCERT."
    ],
    "hinglishMentorNote": "Elbow aur knee joint darwaze ke kabze ki tarah single plane me move karte hain, isliye ye hinge joint hain. Isliye Option (A) bilkul sahi hai.",
    "shortcutTrick": "Hinge like a door hinge = Elbow and Knee joints."
  },
  {
    "id": "neet-s3-zoo-195",
    "track": "NEET",
    "subject": "Biology",
    "chapterId": "neet-set03-195",
    "chapterName": "Neuron - Saltatory Conduction",
    "ncertRef": "NCERT 2026-27 (Neuron - Saltatory Conduction)",
    "yearTag": "NEET 2023",
    "format": "MCQ",
    "difficulty": "Tough",
    "prompt": "In myelinated nerve fibers, the rapid jumping of action potentials from one node of Ranvier to the next is termed:",
    "options": [
      "Saltatory conduction",
      "Continuous conduction",
      "Electro-osmosis",
      "Synaptic delay"
    ],
    "correctIndex": 0,
    "solutionSteps": [
      "In myelinated neurons, the myelin sheath acts as an insulator, restricting ionic movement and depolarization to the unmyelinated nodes of Ranvier.",
      "The nerve impulse jumps rapidly from one node to the next, a process known as saltatory conduction, which greatly increases transmission speed."
    ],
    "hinglishMentorNote": "Myelinated nerve fibers me impulse nodes of Ranvier ke beech chhalang lagakar travel karti hai, jise saltatory conduction kehte hain. Isliye Option (A) bilkul sahi hai.",
    "shortcutTrick": "Saltatory = Saltare (to leap/jump) between Nodes of Ranvier."
  },
  {
    "id": "neet-s3-zoo-196",
    "track": "NEET",
    "subject": "Biology",
    "chapterId": "neet-set03-196",
    "chapterName": "Endocrine - Melatonin",
    "ncertRef": "NCERT 2026-27 (Endocrine - Melatonin)",
    "yearTag": "NEET 2023",
    "format": "MCQ",
    "difficulty": "Easy",
    "prompt": "The hormone Melatonin, responsible for maintaining the 24-hour diurnal rhythm (sleep-wake cycle) and body temperature, is secreted by the:",
    "options": [
      "Pineal gland",
      "Thymus gland",
      "Thyroid gland",
      "Adrenal cortex"
    ],
    "correctIndex": 0,
    "solutionSteps": [
      "The pineal gland is located on the dorsal side of the forebrain.",
      "It secretes melatonin, which regulates the 24-hour diurnal (circadian) rhythm, including the sleep-wake cycle, body temperature, and metabolism."
    ],
    "hinglishMentorNote": "Pineal gland se melatonin nikalta hai jo hamare body ka 24-hour sleep-wake cycle aur biological rhythm maintain karta hai. Isliye Option (A) bilkul sahi hai.",
    "shortcutTrick": "Pineal gland -> Melatonin -> 24-hour Diurnal / Sleep-wake cycle."
  },
  {
    "id": "neet-s3-zoo-197",
    "track": "NEET",
    "subject": "Biology",
    "chapterId": "neet-set03-197",
    "chapterName": "Immunity - Thymus Role",
    "ncertRef": "NCERT 2026-27 (Immunity - Thymus Role)",
    "yearTag": "NEET 2023",
    "format": "MCQ",
    "difficulty": "Moderate",
    "prompt": "The primary lymphoid organ where immature T-lymphocytes migrate to undergo maturation and immunocompetence training is the:",
    "options": [
      "Thymus gland",
      "Spleen",
      "Lymph nodes",
      "Peyer patches"
    ],
    "correctIndex": 0,
    "solutionSteps": [
      "Primary lymphoid organs (bone marrow and thymus) provide the microenvironment for immature lymphocytes to mature into antigen-sensitive cells.",
      "Immature T-lymphocytes migrate from bone marrow to the thymus gland to undergo maturation, differentiation, and immunocompetence training."
    ],
    "hinglishMentorNote": "T-lymphocytes bone marrow me bante hain par unka maturation aur training thymus gland me hota hai. Isliye Option (A) bilkul sahi hai.",
    "shortcutTrick": "T-cells mature in Thymus (Primary lymphoid organ)."
  },
  {
    "id": "neet-s3-zoo-198",
    "track": "NEET",
    "subject": "Biology",
    "chapterId": "neet-set03-198",
    "chapterName": "Animal Kingdom - Cyclostomes Jawless",
    "ncertRef": "NCERT 2026-27 (Animal Kingdom - Cyclostomes Jawless)",
    "yearTag": "NEET 2023",
    "format": "MCQ",
    "difficulty": "Tough",
    "prompt": "Which of the following living vertebrates lacks jaws and paired fins?",
    "options": [
      "Myxine (Hagfish) and Petromyzon (Lamprey)",
      "Scoliodon (Dogfish)",
      "Labeo (Rohu)",
      "Pristis (Sawfish)"
    ],
    "correctIndex": 0,
    "solutionSteps": [
      "Class Cyclostomata belongs to Agnatha, the group of jawless vertebrates.",
      "Myxine (Hagfish) and Petromyzon (Lamprey) possess a circular, sucking mouth without jaws, and their body lacks scales and paired fins."
    ],
    "hinglishMentorNote": "Cyclostomata ke members jaise Myxine aur Petromyzon jawless vertebrates hain jinme paired fins nahi hote. Isliye Option (A) bilkul sahi hai.",
    "shortcutTrick": "Agnatha / Cyclostomes = Jawless + Paired fins absent (Petromyzon & Myxine)."
  },
  {
    "id": "neet-s3-zoo-199",
    "track": "NEET",
    "subject": "Biology",
    "chapterId": "neet-set03-199",
    "chapterName": "Reproduction - Menstrual Proliferative Phase",
    "ncertRef": "NCERT 2026-27 (Reproduction - Menstrual Proliferative Phase)",
    "yearTag": "NEET 2023",
    "format": "MCQ",
    "difficulty": "Easy",
    "prompt": "During the proliferative (follicular) phase of the human menstrual cycle, repair and thickening of the uterine endometrium is stimulated by:",
    "options": [
      "Estrogen secreted by growing ovarian follicles",
      "Progesterone",
      "hCG",
      "Oxytocin"
    ],
    "correctIndex": 0,
    "solutionSteps": [
      "During the follicular (proliferative) phase, primary follicles develop into mature Graafian follicles under gonadotropin stimulation.",
      "These growing follicles secrete estrogen, which stimulates rapid proliferation, repair, and thickening of the uterine endometrium."
    ],
    "hinglishMentorNote": "Menstrual cycle ke proliferative phase me growing ovarian follicles se estrogen nikalta hai jo uterine endometrium ko rebuild karta hai. Isliye Option (A) bilkul sahi hai.",
    "shortcutTrick": "Proliferative phase = Estrogen repairs endometrium; Secretory phase = Progesterone maintains it."
  },
  {
    "id": "neet-s3-zoo-200",
    "track": "NEET",
    "subject": "Biology",
    "chapterId": "neet-set03-200",
    "chapterName": "Evolution - Hardy Weinberg Equation",
    "ncertRef": "NCERT 2026-27 (Evolution - Hardy Weinberg Equation)",
    "yearTag": "NEET 2023",
    "format": "MCQ",
    "difficulty": "Moderate",
    "prompt": "In a genetic population in Hardy-Weinberg equilibrium, if the frequency of homozygous dominant individuals (AA) is 0.49, the frequency of allele A (p) is:",
    "options": [
      "0.7",
      "0.49",
      "0.3",
      "0.21"
    ],
    "correctIndex": 0,
    "solutionSteps": [
      "In Hardy-Weinberg equilibrium, genotype frequencies are expressed as p^2 + 2pq + q^2 = 1, where p represents the dominant allele frequency.",
      "Given the homozygous dominant genotype frequency (AA) = p^2 = 0.49.",
      "Taking the square root gives p = sqrt(0.49) = 0.7."
    ],
    "hinglishMentorNote": "Hardy-Weinberg rule me p^2 = 0.49 diya hai, to allele A ki frequency p = sqrt(0.49) = 0.7 hogi. Isliye Option (A) bilkul sahi hai.",
    "shortcutTrick": "AA = p^2 = 0.49 -> p = 0.7 (dominant allele frequency)."
  }
];
