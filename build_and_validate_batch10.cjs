const fs = require('fs');

const inputList = [{"key": "theamountofenergyrequiredtoformasoapbubbleofradiusfromasoapsolutionisnearlysurfacetensionofsoapsolution", "id": "paper-2023-NEET_2023_Question_Paper_with_Answer_Key_pdf-q140", "paper": "paper-2023-NEET_2023_Question_Paper_with_Answer_Key_pdf.json", "prompt": "The amount of energy required to form a soap bubble of radius from a soap solution is nearly:\n(surface tension of soap solution )", "options": ["", "", "", ""], "ans": "B", "correctIndex": 1}, {"key": "paper-2023-NEET_2023_Question_Paper_with_Answer_Key_pdf-q141_theventurimeterworkson", "id": "paper-2023-NEET_2023_Question_Paper_with_Answer_Key_pdf-q141", "paper": "paper-2023-NEET_2023_Question_Paper_with_Answer_Key_pdf.json", "prompt": "The venturi-meter works on :", "options": ["Bernoulli's principle", "The principle of parallel axes", "The principle of perpendicular axes", "Huygen's principle"], "ans": "A", "correctIndex": 0}, {"key": "inhydrogenspectrumtheshortestwavelengthinthebalmerseriesistheshortestwavelengthinthebrackettseriesis", "id": "paper-2023-NEET_2023_Question_Paper_with_Answer_Key_pdf-q142", "paper": "paper-2023-NEET_2023_Question_Paper_with_Answer_Key_pdf.json", "prompt": "In hydrogen spectrum, the shortest wavelength in the Balmer series is .The shortest wavelength in\nthe Brackett series is :", "options": ["", "", "", ""], "ans": "A", "correctIndex": 0}, {"key": "thepotentialenergyofalongspringwhenstretchedbyisuifthespringisstretchedbypotentialenergystoredinitwillbe", "id": "paper-2023-NEET_2023_Question_Paper_with_Answer_Key_pdf-q143", "paper": "paper-2023-NEET_2023_Question_Paper_with_Answer_Key_pdf.json", "prompt": "The potential energy of a long spring when stretched by is U. If the spring is stretched by ,\npotential energy stored in it will be :", "options": ["4U", "8U", "16U", "2U"], "ans": "C", "correctIndex": 2}, {"key": "afullwaverectifiercircuitconsistsoftwopnjunctiondiodesacentretappedtransformercapacitorandaloadresistancewhichofthesecomponentsremovetheacripplefromtherectifiedoutput", "id": "paper-2023-NEET_2023_Question_Paper_with_Answer_Key_pdf-q144", "paper": "paper-2023-NEET_2023_Question_Paper_with_Answer_Key_pdf.json", "prompt": "A full wave rectifier circuit consists of two p-n junction diodes, a centre-tapped transformer,\ncapacitor and a load resistance. Which of these components remove the ac ripple from the rectified\noutput?", "options": ["p-n junction diodes", "Capacitor", "Load resistance", "A centre-tapped transformer"], "ans": "B", "correctIndex": 1}, {"key": "themagneticenergystoredinaninductorofinductancecarryingacurrentofis", "id": "paper-2023-NEET_2023_Question_Paper_with_Answer_Key_pdf-q145", "paper": "paper-2023-NEET_2023_Question_Paper_with_Answer_Key_pdf.json", "prompt": "The magnetic energy stored in an inductor of inductance carrying a current of is :", "options": ["", "", "", ""], "ans": "C", "correctIndex": 2}, {"key": "paper-2023-NEET_2023_Question_Paper_with_Answer_Key_pdf-q146_ifoverasurfacethen", "id": "paper-2023-NEET_2023_Question_Paper_with_Answer_Key_pdf-q146", "paper": "paper-2023-NEET_2023_Question_Paper_with_Answer_Key_pdf.json", "prompt": "If over a surface, then:", "options": ["the magnitude of electric field on the surface is constant.", "all the charges must necessarily be inside the surface.", "the electric field inside the surface is necessarily uniform.", "the number of flux lines entering the surface must be equal to the number of flux lines leaving it."], "ans": "D", "correctIndex": 3}, {"key": "afootballplayerismovingsouthwardandsuddenlyturnseastwardwiththesamespeedtoavoidanopponenttheforcethatactsontheplayerwhileturningis", "id": "paper-2023-NEET_2023_Question_Paper_with_Answer_Key_pdf-q147", "paper": "paper-2023-NEET_2023_Question_Paper_with_Answer_Key_pdf.json", "prompt": "A football player is moving southward and suddenly turns eastward with the same speed to avoid\nan opponent. The force that acts on the player while turning is :", "options": ["along northward", "along north-east", "along south-west", "along eastward"], "ans": "B", "correctIndex": 1}, {"key": "letawirebesuspendedfromtheceilingrigidsupportandstretchedbyaweightattachedatitsfreeendthelongitudinalstressatanypointofcrosssectionalareaofthewireis", "id": "paper-2023-NEET_2023_Question_Paper_with_Answer_Key_pdf-q148", "paper": "paper-2023-NEET_2023_Question_Paper_with_Answer_Key_pdf.json", "prompt": "Let a wire be suspended from the ceiling (rigid support) and stretched by a weight attached at its\nfree end. The longitudinal stress at any point of cross-sectional area of the wire is :", "options": ["", "", "", ""], "ans": "A", "correctIndex": 0}, {"key": "theangularaccelerationofabodymovingalongthecircumferenceofacircleis", "id": "paper-2023-NEET_2023_Question_Paper_with_Answer_Key_pdf-q149", "paper": "paper-2023-NEET_2023_Question_Paper_with_Answer_Key_pdf.json", "prompt": "The angular acceleration of a body, moving along the circumference of a circle, is :", "options": ["along the radius towards the centre", "along the tangent to its position", "along the axis of rotation", "along the radius, away from centre"], "ans": "C", "correctIndex": 2}, {"key": "inaplaneelectromagneticwavetravellinginfreespacetheelectricfieldcomponentoscillatessinusoidallyatafrequencyofandamplitudethentheamplitudeofoscillatingmagneticfieldisspeedoflightinfreespace", "id": "paper-2023-NEET_2023_Question_Paper_with_Answer_Key_pdf-q150", "paper": "paper-2023-NEET_2023_Question_Paper_with_Answer_Key_pdf.json", "prompt": "In a plane electromagnetic wave travelling in free space, the electric field component oscillates\nsinusoidally at a frequency of and amplitude .Then the amplitude of\noscillating magnetic field is : (Speed of light in free space )", "options": ["", "", "", ""], "ans": "B", "correctIndex": 1}, {"key": "twobodiesofmassandareplacedatadistancethegravitationalpotentialonthelinejoiningthebodieswherethegravitationalfieldequalszerowillbegravitationalconstant", "id": "paper-2023-NEET_2023_Question_Paper_with_Answer_Key_pdf-q151", "paper": "paper-2023-NEET_2023_Question_Paper_with_Answer_Key_pdf.json", "prompt": "Two bodies of mass and are placed at a distance .The gravitational potential on the line\njoining the bodies where the gravitational field equals zero, will be( gravitational constant) :", "options": ["", "", "", ""], "ans": "B", "correctIndex": 1}, {"key": "inthefigureshownherewhatistheequivalentfocallengthofthecombinationoflensesassumethatalllayersarethin", "id": "paper-2023-NEET_2023_Question_Paper_with_Answer_Key_pdf-q152", "paper": "paper-2023-NEET_2023_Question_Paper_with_Answer_Key_pdf.json", "prompt": "In the figure shown here, what is the equivalent focal length of the combination of lenses (Assume\nthat all layers are thin) ?", "options": ["", "", "", ""], "ans": "B", "correctIndex": 1}, {"key": "asatelliteisorbitingjustabovethesurfaceoftheearthwithperiodifisthedensityoftheearthandistheuniversalconstantofgravitationthequantityrepresents", "id": "paper-2023-NEET_2023_Question_Paper_with_Answer_Key_pdf-q154", "paper": "paper-2023-NEET_2023_Question_Paper_with_Answer_Key_pdf.json", "prompt": "A satellite is orbiting just above the surface of the earth with period .If is the density of the earth\nand is the universal constant of gravitation, the quantity represents :", "options": ["", "", "", ""], "ans": "A", "correctIndex": 0}, {"key": "thegraphofaparticleperformingsimpleharmonicmotionisshowninthefiguretheaccelerationoftheparticleatis", "id": "paper-2023-NEET_2023_Question_Paper_with_Answer_Key_pdf-q155", "paper": "paper-2023-NEET_2023_Question_Paper_with_Answer_Key_pdf.json", "prompt": "The - graph of a particle performing simple harmonic motion is shown in the figure. The\nacceleration of the particle at is :", "options": ["", "", "", ""], "ans": "C", "correctIndex": 2}, {"key": "theresistanceofplatinumwireatisandatthetemperaturecoefficientofresistanceofthewireis", "id": "paper-2023-NEET_2023_Question_Paper_with_Answer_Key_pdf-q161", "paper": "paper-2023-NEET_2023_Question_Paper_with_Answer_Key_pdf.json", "prompt": "The resistance of platinum wire at is and at .The temperature coefficient of\nresistance of the wire is :", "options": ["", "", "", ""], "ans": "B", "correctIndex": 1}, {"key": "theradiusofinnermostorbitofhydrogenatomiswhatistheradiusofthirdallowedorbitofhydrogenatom", "id": "paper-2023-NEET_2023_Question_Paper_with_Answer_Key_pdf-q165", "paper": "paper-2023-NEET_2023_Question_Paper_with_Answer_Key_pdf.json", "prompt": "The radius of inner most orbit of hydrogen atom is .What is the radius of third allowed\norbit of hydrogen atom?", "options": ["1.06", "1.59", "4.77", "0.53"], "ans": "C", "correctIndex": 2}, {"key": "physicsthehalflifeofaradioactivesubstanceis20minutesinhowmuchtimetheactivityofsubstancethdropstoofitsinitialvalue", "id": "paper-2023-NEET_2023_Question_Paper_with_Answer_Key_pdf-q199", "paper": "paper-2023-NEET_2023_Question_Paper_with_Answer_Key_pdf.json", "prompt": "· Physics\nThe half life of a radioactive substance is 20 minutes. In how much time, the activity of substance\nth\ndrops to of its initial value?", "options": ["40 minutes", "60 minutes", "80 minutes", "20 minutes"], "ans": "C", "correctIndex": 2}, {"key": "physicsresistanceofacarbonresistordeterminedfromcolourcodesisthecolourofthirdbandmustbe", "id": "paper-2023-NEET_2023_Question_Paper_with_Answer_Key_pdf-q200", "paper": "paper-2023-NEET_2023_Question_Paper_with_Answer_Key_pdf.json", "prompt": "· Physics\nResistance of a carbon resistor determined from colour codes is .The colour of third\nband must be :", "options": ["Green", "Orange", "Yellow", "Red"], "ans": "B", "correctIndex": 1}, {"key": "atightlywound100turnscoilofradiuscarriesacurrentofthemagnitudeofthemagneticfieldatthecentreofthecoilistakepermeabilityoffreespaceasunits", "id": "paper-2024-NEET_2024_Question_Paper_with_Answer_Key_pdf-q158", "paper": "paper-2024-NEET_2024_Question_Paper_with_Answer_Key_pdf.json", "prompt": "A tightly wound 100 turns coil of radius carries a current of .The magnitude of the\nmagnetic field at the centre of the coil is (Take permeability of free space as units):", "options": ["44 mT", "4.4 T", "4.4 mT", "44 T"], "ans": "C", "correctIndex": 2}, {"key": "athinsphericalshellischargedbysomesourcethepotentialdifferencebetweenthetwopointsandinvshowninthefigureistakesiunits", "id": "paper-2024-NEET_2024_Question_Paper_with_Answer_Key_pdf-q165", "paper": "paper-2024-NEET_2024_Question_Paper_with_Answer_Key_pdf.json", "prompt": "A thin spherical shell is charged by some source. The potential difference between the two points\nand (in V) shown in the figure is:\n(Take SI units)", "options": ["", "", "", ""], "ans": "D", "correctIndex": 3}, {"key": "themomentofinertiaofathinrodaboutanaxispassingthroughitsmidpointandperpendiculartotherodisthelengthoftherodisnearly", "id": "paper-2024-NEET_2024_Question_Paper_with_Answer_Key_pdf-q166", "paper": "paper-2024-NEET_2024_Question_Paper_with_Answer_Key_pdf.json", "prompt": "The moment of inertia of a thin rod about an axis passing through its mid point and perpendicular to\nthe rod is .The length of the rod is nearly:", "options": ["8.5 cm", "17.5 cm", "20.7 cm", "72.0 cm"], "ans": "A", "correctIndex": 0}, {"key": "atanyinstantoftimethedisplacementofanyparticleisgivenbyunitundertheinfluenceofforceofthevalueofinstantaneouspowerisinunit", "id": "paper-2024-NEET_2024_Question_Paper_with_Answer_Key_pdf-q169", "paper": "paper-2024-NEET_2024_Question_Paper_with_Answer_Key_pdf.json", "prompt": "At any instant of time ,the displacement of any particle is given by ( unit) under the\ninfluence of force of .The value of instantaneous power is (in unit):", "options": ["10", "5", "7", "6"], "ans": "A", "correctIndex": 0}, {"key": "themaximumelongationofasteelwireoflengthiftheelasticlimitofsteelanditsyoungsmodulusrespectivelyareandis", "id": "paper-2024-NEET_2024_Question_Paper_with_Answer_Key_pdf-q173", "paper": "paper-2024-NEET_2024_Question_Paper_with_Answer_Key_pdf.json", "prompt": "The maximum elongation of a steel wire of length if the elastic limit of steel and its Young's\nmodulus, respectively, are and ,is:", "options": ["4 mm", "0.4 mm", "40 mm", "8 mm"], "ans": "A", "correctIndex": 0}, {"key": "themassofaplanetisththatoftheearthanditsdiameterishalfthatoftheearththeaccelerationduetogravityonthatplanetis", "id": "paper-2024-NEET_2024_Question_Paper_with_Answer_Key_pdf-q175", "paper": "paper-2024-NEET_2024_Question_Paper_with_Answer_Key_pdf.json", "prompt": "The mass of a planet is ththat of the earth and its diameter is half that of the earth. The\nacceleration due to gravity on that planet is:", "options": ["", "", "", ""], "ans": "D", "correctIndex": 3}];

const explanations = [
  {
    key: "theamountofenergyrequiredtoformasoapbubbleofradiusfromasoapsolutionisnearlysurfacetensionofsoapsolution",
    steps: [
      "A soap bubble has two free liquid surfaces (inner and outer), so the total increase in surface area to form a bubble of radius r is Delta A = 2 * (4 * pi * r^2) = 8 * pi * r^2.",
      "Given radius r = 2 cm = 0.02 m and surface tension T = 0.03 N/m, the area increase is Delta A = 8 * pi * (0.02)^2 = 32 * pi * 10^-4 m^2.",
      "Work done required is W = T * Delta A = 0.03 * 32 * 3.1416 * 10^-4 = 3.01 * 10^-4 J."
    ],
    note: "Soap bubble me do free liquid surfaces hoti hain, isliye surface area 8*pi*r^2 badhta hai. W = T * Delta A se energy 3.01 * 10^-4 J aati hai, isliye Option (B) bilkul sahi hai.",
    trick: "Soap bubble work = 8 * pi * r^2 * T (2 free surfaces)."
  },
  {
    key: "paper-2023-NEET_2023_Question_Paper_with_Answer_Key_pdf-q141_theventurimeterworkson",
    steps: [
      "A venturi-meter is a device used to measure the flow speed and rate of discharge of an incompressible fluid flowing through a pipeline.",
      "As fluid flows through the constricted throat, cross-sectional area decreases, causing velocity to increase according to the continuity equation A1 * v1 = A2 * v2.",
      "According to Bernoulli's principle (P + 1/2 * rho * v^2 = constant), the increased fluid speed causes a drop in pressure, creating a measurable pressure differential."
    ],
    note: "Venturi-meter pipeline me fluid ka flow rate measure karne ke liye Bernoulli's principle par kaam karta hai. Isliye Option (A) bilkul sahi hai.",
    trick: "Venturi-meter = Flow rate measurement using Bernoulli's principle."
  },
  {
    key: "inhydrogenspectrumtheshortestwavelengthinthebalmerseriesistheshortestwavelengthinthebrackettseriesis",
    steps: [
      "Shortest wavelength (series limit) occurs when transition is from n2 = infinity: 1/lambda = R * (1/n1^2 - 1/infinity^2) = R / n1^2, which gives lambda = n1^2 / R.",
      "For the Balmer series (n1 = 2), shortest wavelength is lambda_Balmer = 2^2 / R = 4/R = lambda.",
      "For the Brackett series (n1 = 4), shortest wavelength is lambda_Brackett = 4^2 / R = 16/R = 4 * (4/R) = 4*lambda."
    ],
    note: "Series limit par shortest wavelength lambda ∝ n1^2 hoti hai. Brackett (n1 = 4) ke liye wavelength Balmer (n1 = 2) se 4 guna hokar 4*lambda banegi. Isliye Option (A) bilkul sahi hai.",
    trick: "Shortest lambda ∝ n1^2 => Brackett / Balmer = 4^2 / 2^2 = 16 / 4 = 4."
  },
  {
    key: "thepotentialenergyofalongspringwhenstretchedbyisuifthespringisstretchedbypotentialenergystoredinitwillbe",
    steps: [
      "The elastic potential energy stored in a spring with spring constant k stretched by extension x is U = 1/2 * k * x^2.",
      "Since U is directly proportional to x^2, stretching the spring by 4 times the initial extension (from 2 cm to 8 cm) scales the stored energy by a factor of 4^2.",
      "New potential energy is U_new = 1/2 * k * (4x)^2 = 16 * (1/2 * k * x^2) = 16U."
    ],
    note: "Spring potential energy stretch ke square ke directly proportional hoti hai (U ∝ x^2). Extension 4 guna karne par energy 16U ho jaati hai, isliye Option (C) bilkul sahi hai.",
    trick: "U ∝ x^2 => U_new = (4)^2 * U = 16U."
  },
  {
    key: "afullwaverectifiercircuitconsistsoftwopnjunctiondiodesacentretappedtransformercapacitorandaloadresistancewhichofthesecomponentsremovetheacripplefromtherectifiedoutput",
    steps: [
      "The output obtained from the p-n junction diodes in a rectifier circuit consists of pulsating DC with alternating ripple voltage.",
      "A capacitor connected in parallel with the load resistance acts as a filter because its capacitive reactance (X_C = 1 / (2 * pi * f * C)) is very low for AC ripple.",
      "The capacitor charges to peak voltage during conduction and discharges slowly through the load between pulses, effectively removing the AC ripple to deliver smooth DC."
    ],
    note: "Rectifier ke output me se AC ripple ko bypass karke smooth DC dene ka kaam capacitor filter karta hai. Isliye Option (B) bilkul sahi hai.",
    trick: "Capacitor connected in parallel across load = AC ripple filter."
  },
  {
    key: "themagneticenergystoredinaninductorofinductancecarryingacurrentofis",
    steps: [
      "The magnetic energy stored in an inductor of inductance L carrying steady current I is given by U = 1/2 * L * I^2.",
      "Given inductance L = 4 microH = 4 * 10^-6 H and electric current I = 2 A.",
      "Substituting the values: U = 1/2 * (4 * 10^-6 H) * (2 A)^2 = 1/2 * 4 * 10^-6 * 4 = 8 * 10^-6 J = 8 microJ."
    ],
    note: "Inductor me stored magnetic energy direct formula U = 1/2 * L * I^2 se calculate karne par 8 microJ milti hai. Isliye Option (C) bilkul sahi hai.",
    trick: "U = 1/2 * L * I^2 = 1/2 * (4 * 10^-6) * 4 = 8 microJ."
  },
  {
    key: "paper-2023-NEET_2023_Question_Paper_with_Answer_Key_pdf-q146_ifoverasurfacethen",
    steps: [
      "According to Gauss's Law in electrostatics, the net electric flux through any closed surface is closed_integral(E . ds) = q_enclosed / epsilon_0.",
      "If the integral closed_integral(E . ds) = 0 over the surface, the total net electric charge enclosed inside the surface must be zero (q_enclosed = 0).",
      "Since net electric flux is zero, every electric field line entering the closed surface from outside must pass through and leave it, so flux lines entering equal flux lines leaving."
    ],
    note: "Surface integral zero hone ka matlab hai net enclosed charge zero hai, isliye jitni electric flux lines enter karengi utni hi bahar niklengi. Option (D) bilkul sahi hai.",
    trick: "closed_integral(E . ds) = 0 => Net Flux = 0 => Flux lines entering = Flux lines leaving."
  },
  {
    key: "afootballplayerismovingsouthwardandsuddenlyturnseastwardwiththesamespeedtoavoidanopponenttheforcethatactsontheplayerwhileturningis",
    steps: [
      "Let southward direction be along -j_hat and eastward direction be along +i_hat. The initial velocity is v_initial = -v j_hat and final velocity is v_final = v i_hat.",
      "The change in velocity vector is Delta v = v_final - v_initial = v i_hat - (-v j_hat) = v i_hat + v j_hat.",
      "According to Newton's second law (F = m * Delta v / Delta t), the turning force acts in the direction of Delta v, which lies in the positive x and y quadrant along North-East."
    ],
    note: "Turning force change in velocity Delta v = East - South = East + North ki taraf lagti hai, jo ki North-East direction banta hai. Isliye Option (B) bilkul sahi hai.",
    trick: "Delta v = v_final - v_initial = East - (-South) = East + North = North-East."
  },
  {
    key: "letawirebesuspendedfromtheceilingrigidsupportandstretchedbyaweightattachedatitsfreeendthelongitudinalstressatanypointofcrosssectionalareaofthewireis",
    steps: [
      "Longitudinal stress is defined as the internal restoring force developed per unit cross-sectional area: Stress = F_restoring / A.",
      "Under static equilibrium, at any transverse cross-section of the wire, the internal restoring force must exactly balance the vertically downward weight attached: F_restoring = W.",
      "Therefore, the longitudinal stress at any point across the uniform cross-sectional area A of the wire is W / A."
    ],
    note: "Equilibrium me wire ke kisi bhi cross-section par developed restoring force hanging weight W ke barabar hoti hai, isliye stress = W / A. Option (A) bilkul sahi hai.",
    trick: "Longitudinal stress = Tensile restoring force / Area = W / A."
  },
  {
    key: "theangularaccelerationofabodymovingalongthecircumferenceofacircleis",
    steps: [
      "Angular acceleration (alpha = d_omega / dt) describes the time rate of change of angular velocity for a body undergoing rotational or circular motion.",
      "Both angular velocity and angular acceleration are axial vectors whose direction is determined by the right-hand grip rule.",
      "Therefore, the vector of angular acceleration always points along the axis of rotation, perpendicular to the circular plane."
    ],
    note: "Angular acceleration ek axial vector hota hai, iski direction hamesha rotation axis ke along hoti hai. Isliye Option (C) bilkul sahi hai.",
    trick: "Rotational vector variables (omega, alpha, tau, L) = Along the axis of rotation."
  },
  {
    key: "inaplaneelectromagneticwavetravellinginfreespacetheelectricfieldcomponentoscillatessinusoidallyatafrequencyofandamplitudethentheamplitudeofoscillatingmagneticfieldisspeedoflightinfreespace",
    steps: [
      "In a plane electromagnetic wave propagating through vacuum or free space, the electric and magnetic field amplitudes are related by c = E0 / B0.",
      "Rearranging gives the amplitude of the oscillating magnetic field: B0 = E0 / c.",
      "Given electric field amplitude E0 = 48 V/m and speed of light c = 3 * 10^8 m/s, we compute B0 = 48 / (3 * 10^8) = 1.6 * 10^-7 T."
    ],
    note: "EM wave me E0 aur B0 ka relation E0 = c * B0 hota hai. B0 = 48 / (3 * 10^8) = 1.6 * 10^-7 T aane par Option (B) bilkul sahi hai.",
    trick: "B0 = E0 / c = 48 / (3 * 10^8) = 1.6 * 10^-7 T."
  },
  {
    key: "twobodiesofmassandareplacedatadistancethegravitationalpotentialonthelinejoiningthebodieswherethegravitationalfieldequalszerowillbegravitationalconstant",
    steps: [
      "At the neutral point where the gravitational field is zero: G * m / x^2 = G * (9m) / (R - x)^2 => 1/x = 3 / (R - x) => x = R / 4 from mass m.",
      "The distance from mass 9m is R - x = 3R / 4.",
      "Gravitational potential at this point is the scalar sum: V = -G * m / (R/4) - G * (9m) / (3R/4) = -4*G*m/R - 12*G*m/R = -16*G*m / R."
    ],
    note: "Neutral point par field zero karke distance x = R/4 aati hai. Dono masses ka potential add karne par -16*G*m / R banta hai, isliye Option (B) bilkul sahi hai.",
    trick: "Field = 0 at x = R / (1 + sqrt(9)) = R / 4 => V = -G*m/(R/4) - 9*G*m/(3R/4) = -16*G*m/R."
  },
  {
    key: "inthefigureshownherewhatistheequivalentfocallengthofthecombinationoflensesassumethatalllayersarethin",
    steps: [
      "By Lens Maker's formula, 1/f = (mu - 1) * (1/R1 - 1/R2). The two outer plano-concave glass lenses (mu = 1.6, R = 20 cm) each have 1/f1 = 1/f3 = (1.6 - 1) * (-1/20) = -3/100 cm^-1.",
      "The central biconvex liquid lens (mu = 1.5, R = 20 cm) has 1/f2 = (1.5 - 1) * (1/20 - (-1/20)) = 0.5 * (2/20) = +5/100 cm^-1.",
      "Equivalent focal length for thin lenses in contact is 1/F = 1/f1 + 1/f2 + 1/f3 = -3/100 + 5/100 - 3/100 = -1/100 cm^-1, giving F = -100 cm."
    ],
    note: "Teeno layers ke powers ka algebraic sum lene par net power -1/100 cm^-1 banti hai, jisse equivalent focal length -100 cm aati hai. Option (B) bilkul sahi hai.",
    trick: "1/F = -0.6/20 + 1.0/20 - 0.6/20 = -0.2/20 = -1/100 => F = -100 cm."
  },
  {
    key: "asatelliteisorbitingjustabovethesurfaceoftheearthwithperiodifisthedensityoftheearthandistheuniversalconstantofgravitationthequantityrepresents",
    steps: [
      "The orbital period of a satellite in low circular orbit just above Earth's surface of radius R is T = 2 * pi * sqrt(R^3 / (G * M)).",
      "Expressing the mass of the spherical Earth in terms of uniform density rho gives M = (4/3) * pi * R^3 * rho.",
      "Substituting M into T^2: T^2 = 4 * pi^2 * R^3 / [G * (4/3) * pi * R^3 * rho] = 3 * pi / (G * rho). Therefore, the quantity 3*pi / (G*rho) represents T^2."
    ],
    note: "Earth surface ke close satellite ka time period T = sqrt(3*pi / (G*rho)) hota hai, iska square karne par 3*pi / (G*rho) = T^2 milta hai. Option (A) bilkul sahi hai.",
    trick: "T = sqrt(3 * pi / (G * rho)) => 3 * pi / (G * rho) = T^2."
  },
  {
    key: "thegraphofaparticleperformingsimpleharmonicmotionisshowninthefiguretheaccelerationoftheparticleatis",
    steps: [
      "From the displacement-time graph, the amplitude is A = 1 m and the complete oscillation time period is T = 8 s, yielding angular frequency omega = 2 * pi / T = pi / 4 rad/s.",
      "At time t = 2 s, the particle's displacement is at its positive extreme: x(2) = 1 * sin((pi/4) * 2) = sin(pi/2) = 1 m.",
      "The acceleration in SHM is related to displacement by a = -omega^2 * x = -(pi/4)^2 * (1) = -pi^2 / 16 m/s^2."
    ],
    note: "t = 2 s par particle positive extreme (x = 1 m) par pahunchta hai, jahan acceleration a = -omega^2 * x = -pi^2 / 16 m/s^2 hota hai. Option (C) bilkul sahi hai.",
    trick: "At t = 2 s, x = +A => a = -omega^2 * A = -(pi / 4)^2 * 1 = -pi^2 / 16 m/s^2."
  },
  {
    key: "theresistanceofplatinumwireatisandatthetemperaturecoefficientofresistanceofthewireis",
    steps: [
      "The linear variation of resistance with temperature is given by R_T = R0 * (1 + alpha * Delta T), where alpha is the temperature coefficient of resistance.",
      "Rearranging gives alpha = (R_T - R0) / (R0 * Delta T).",
      "Given R0 = 2 ohm at 0 deg C, R_T = 6.8 ohm at 80 deg C, and Delta T = 80 deg C: alpha = (6.8 - 2) / (2 * 80) = 4.8 / 160 = 0.03 = 3 * 10^-2 per deg C."
    ],
    note: "Formula alpha = Delta R / (R0 * Delta T) me values rakhne par alpha = 4.8 / 160 = 3 * 10^-2 per deg C banta hai. Isliye Option (B) bilkul sahi hai.",
    trick: "alpha = (6.8 - 2) / (2 * 80) = 4.8 / 160 = 3 * 10^-2 per deg C."
  },
  {
    key: "theradiusofinnermostorbitofhydrogenatomiswhatistheradiusofthirdallowedorbitofhydrogenatom",
    steps: [
      "According to Bohr's postulate for the hydrogen atom, the radius of the n-th stationary orbit scales as r_n = n^2 * r_1.",
      "Given the innermost orbit radius (ground state, n = 1) is r_1 = 0.53 Angstrom.",
      "For the third allowed orbit (n = 3), the radius is r_3 = 3^2 * 0.53 Angstrom = 9 * 0.53 Angstrom = 4.77 Angstrom."
    ],
    note: "Bohr model me radius orbit number ke square ke proportional hoti hai (r_n ∝ n^2). n = 3 ke liye r_3 = 9 * 0.53 = 4.77 Angstrom aati hai, isliye Option (C) bilkul sahi hai.",
    trick: "r_n = n^2 * r_1 => r_3 = 3^2 * 0.53 = 9 * 0.53 = 4.77 Angstrom."
  },
  {
    key: "physicsthehalflifeofaradioactivesubstanceis20minutesinhowmuchtimetheactivityofsubstancethdropstoofitsinitialvalue",
    steps: [
      "The remaining activity of a radioactive sample after n half-lives follows the exponential decay law A = A0 * (1/2)^n.",
      "For the activity to drop to 1/16 of its initial value: (1/2)^n = 1/16 = (1/2)^4, which gives n = 4 half-lives.",
      "Given half-life T_half = 20 minutes, total time elapsed is t = n * T_half = 4 * 20 minutes = 80 minutes."
    ],
    note: "Activity 1/16 hone ke liye exact 4 half-lives ki zaroorat hoti hai: t = 4 * 20 min = 80 minutes. Isliye Option (C) bilkul sahi hai.",
    trick: "1/16 = (1/2)^4 => 4 half-lives => t = 4 * 20 min = 80 min."
  },
  {
    key: "physicsresistanceofacarbonresistordeterminedfromcolourcodesisthecolourofthirdbandmustbe",
    steps: [
      "A standard four-band carbon resistor code uses the first two bands for the first two significant digits and the third band as the decimal multiplier 10^n.",
      "For a resistance value of 22 * 10^3 ohm (or 47 * 10^3 ohm), the multiplier power is 10^3, which corresponds to the numerical value 3.",
      "Following the standard color mnemonic 'BBROY of Great Britain' (Black=0, Brown=1, Red=2, Orange=3), the third band must be Orange."
    ],
    note: "Multiplier 10^3 ka index 3 hota hai, jo color code mnemonic me Orange color ko denote karta hai. Isliye Option (B) bilkul sahi hai.",
    trick: "Multiplier 10^3 => Digit 3 = Orange (BBROY: 0, 1, 2, 3)."
  },
  {
    key: "atightlywound100turnscoilofradiuscarriesacurrentofthemagnitudeofthemagneticfieldatthecentreofthecoilistakepermeabilityoffreespaceasunits",
    steps: [
      "The magnetic field at the center of a circular coil of N turns carrying current I is given by B = (mu0 * N * I) / (2 * R).",
      "Given N = 100 turns, radius R = 10 cm = 0.1 m, current I = 7 A, and mu0 = 4 * pi * 10^-7 T*m/A.",
      "Substituting values: B = (4 * pi * 10^-7 * 100 * 7) / (2 * 0.1) = (28 * 3.1416 * 10^-5) / 0.2 = 4.4 * 10^-3 T = 4.4 mT."
    ],
    note: "Circular coil ke center par magnetic field B = mu0 * N * I / (2R) formula se sidhe 4.4 mT calculate hoti hai. Isliye Option (C) bilkul sahi hai.",
    trick: "B = (mu0 * N * I) / (2R) = (4*pi*10^-7 * 100 * 7) / 0.2 = 4.4 mT."
  },
  {
    key: "athinsphericalshellischargedbysomesourcethepotentialdifferencebetweenthetwopointsandinvshowninthefigureistakesiunits",
    steps: [
      "Inside a uniformly charged thin spherical conducting shell, the electrostatic field is zero at all interior points: E = 0 for r <= R.",
      "Since electric field is the negative spatial derivative of electric potential (E = -dV/dr = 0), the potential is uniform everywhere inside the shell and equals the surface potential: V_inside = V_surface = k * Q / R.",
      "Therefore, the potential difference between any internal point and the surface (or between any two points inside the shell) is Delta V = V_surface - V_inside = 0 V."
    ],
    note: "Charged spherical shell ke andar electric field zero hone ke karan potential sabhi jagah surface ke barabar rehta hai, isliye potential difference 0 V hota hai. Option (D) bilkul sahi hai.",
    trick: "Inside shell: E = 0 => V = constant => Delta V = 0 V."
  },
  {
    key: "themomentofinertiaofathinrodaboutanaxispassingthroughitsmidpointandperpendiculartotherodisthelengthoftherodisnearly",
    steps: [
      "The moment of inertia of a uniform thin rod of mass M and length L about an axis perpendicular to its length through the midpoint is I = (1/12) * M * L^2.",
      "Rearranging for the length of the rod gives L^2 = 12 * I / M.",
      "Given I = 2400 g*cm^2 and M = 400 g, substituting gives L^2 = (12 * 2400) / 400 = 12 * 6 = 72 cm^2, which gives L = sqrt(72) = 8.485 cm, nearly 8.5 cm."
    ],
    note: "Thin rod ke center se passing axis ke liye I = M * L^2 / 12 hota hai. Value rakhne par L = sqrt(72) = 8.5 cm milta hai, isliye Option (A) bilkul sahi hai.",
    trick: "L = sqrt(12 * I / M) = sqrt(12 * 2400 / 400) = sqrt(72) = 8.5 cm."
  },
  {
    key: "atanyinstantoftimethedisplacementofanyparticleisgivenbyunitundertheinfluenceofforceofthevalueofinstantaneouspowerisinunit",
    steps: [
      "Instantaneous velocity is the time derivative of displacement: v = ds/dt.",
      "For displacement s(t) = 2t - 1, differentiating gives constant velocity v = d(2t - 1)/dt = 2 units.",
      "Under the constant applied force F = 5 units, instantaneous power is P = F * v = 5 * 2 = 10 units."
    ],
    note: "Displacement ko time ke respect me differentiate karke velocity v = 2 units milti hai, jisse power P = F * v = 5 * 2 = 10 units aati hai. Option (A) bilkul sahi hai.",
    trick: "v = ds/dt = 2 => Power P = F * v = 5 * 2 = 10."
  },
  {
    key: "themaximumelongationofasteelwireoflengthiftheelasticlimitofsteelanditsyoungsmodulusrespectivelyareandis",
    steps: [
      "Young's modulus is defined as the ratio of tensile stress to tensile strain: Y = Stress / Strain = Stress / (Delta L / L).",
      "Rearranging gives maximum elongation within the elastic limit: Delta L = (Stress_max * L) / Y.",
      "Given maximum allowable stress Stress_max = 8 * 10^8 N/m^2, original length L = 1 m, and Young's modulus Y = 2 * 10^11 N/m^2, we compute Delta L = (8 * 10^8 * 1) / (2 * 10^11) = 4 * 10^-3 m = 4 mm."
    ],
    note: "Elastic limit tak wire ka maximum elongation Delta L = (Stress * L) / Y hota hai. Values put karne par 4 mm aata hai, isliye Option (A) bilkul sahi hai.",
    trick: "Delta L = (Stress * L) / Y = (8 * 10^8 * 1) / (2 * 10^11) = 4 * 10^-3 m = 4 mm."
  },
  {
    key: "themassofaplanetisththatoftheearthanditsdiameterishalfthatoftheearththeaccelerationduetogravityonthatplanetis",
    steps: [
      "Acceleration due to gravity on the surface of a celestial body of mass M and radius R is g = G * M / R^2.",
      "Given the planet's mass is M_p = M_e / 10 and diameter is half that of Earth, its radius is also half: R_p = R_e / 2.",
      "Comparing gravity: g_p = g_e * (M_p / M_e) / (R_p / R_e)^2 = 9.8 * (1/10) / (1/2)^2 = 9.8 * (4/10) = 3.92 m/s^2."
    ],
    note: "Planet par gravity g ∝ M / R^2 se g_p = 9.8 * (1/10) / (1/4) = 0.4 * 9.8 = 3.92 m/s^2 aati hai. Isliye Option (D) bilkul sahi hai.",
    trick: "g_planet = g_earth * (M_ratio / R_ratio^2) = 9.8 * (1/10) / (1/4) = 3.92 m/s^2."
  }
];

// Validation checks
console.log(`Total input questions: ${inputList.length}`);
console.log(`Total explanations: ${explanations.length}`);

if (inputList.length !== explanations.length) {
  throw new Error("Mismatch in count!");
}

inputList.forEach((item, idx) => {
  const exp = explanations[idx];
  if (item.key !== exp.key) {
    throw new Error(`Key mismatch at index ${idx}: expected ${item.key}, got ${exp.key}`);
  }
  if (!Array.isArray(exp.steps) || exp.steps.length < 2 || exp.steps.length > 3) {
    throw new Error(`Steps count invalid at index ${idx}`);
  }
  // Check no latex
  const latexRegex = /\\frac|\\text|\$\$|\\sqrt|\\alpha|\\lambda|\\mu|\\pi|\\times/;
  for (const s of exp.steps) {
    if (latexRegex.test(s)) {
      throw new Error(`LaTeX found in steps at index ${idx}: ${s}`);
    }
  }
  if (latexRegex.test(exp.note)) {
    throw new Error(`LaTeX found in note at index ${idx}: ${exp.note}`);
  }
  if (latexRegex.test(exp.trick)) {
    throw new Error(`LaTeX found in trick at index ${idx}: ${exp.trick}`);
  }
  // Check note contains 'Option (X) bilkul sahi hai'
  const expectedPhrase = `Option (${item.ans}) bilkul sahi hai`;
  if (!exp.note.includes(expectedPhrase)) {
    throw new Error(`Note does not contain '${expectedPhrase}' at index ${idx}: ${exp.note}`);
  }
});

console.log("All validations passed perfectly!");
fs.writeFileSync('batch10_final_result.json', JSON.stringify(explanations, null, 2), 'utf8');
console.log("Saved batch10_final_result.json successfully!");
