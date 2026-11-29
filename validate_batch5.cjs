const fs = require('fs');

const testBatch5 = [
  {
    key: "threeidenticalsphereseachofmassareplacedatthecornersofarightangletrianglewithmutuallyperpendicularsidesequalto2mseefiguretakingthepointofintersectionofthetwomutuallyperpendicularsidesastheoriginfindthepositionvectorofcentreofmass",
    steps: [
      "Let the three identical masses m be placed at (0, 0), (2, 0), and (0, 2) in the xy-plane.",
      "Position vector of center of mass: r_cm = (m*(0) + m*(2 i) + m*(2 j)) / (3m) = (2 i + 2 j) / 3.",
      "Simplifying gives r_cm = 2/3 (i + j) m."
    ],
    note: "Origin aur perpendicular axes par coordinates (0,0), (2,0) aur (0,2) hain, jinka average lene par (2/3)(i + j) m milta hai. Option (D) bilkul sahi hai.",
    trick: "Identical masses ke liye r_cm = (r1 + r2 + r3) / 3 = (2 i + 2 j) / 3."
  },
  {
    key: "thetotalenergyofanelectroninthethstationaryorbitofthehydrogenatomcanbeobtainedby",
    steps: [
      "In Bohr model, total energy of an electron in the n-th orbit is En = - (m * e^4) / (8 * epsilon_0^2 * h^2 * n^2).",
      "For hydrogen atom, this formula evaluates directly to En = -13.6 / n^2 eV."
    ],
    note: "Bohr orbit mein electron bound state mein hota hai, isliye total energy En = -13.6 / n^2 eV aati hai. Option (C) bilkul sahi hai.",
    trick: "En proportional to -1/n^2 (negative sign indicates bound system)."
  },
  {
    key: "awireoflengthmetrecarryingacurrentofampereisbentintheformofacircleitsmagneticmomentis",
    steps: [
      "A wire of length L is bent into a circle: 2 * pi * R = L, giving radius R = L / (2 * pi).",
      "Area enclosed by the loop: A = pi * R^2 = pi * (L / (2 * pi))^2 = L^2 / (4 * pi).",
      "Magnetic moment M = I * A = I * L^2 / (4 * pi)."
    ],
    note: "Circle ka area L^2 / (4*pi) hota hai, isliye magnetic moment M = I * L^2 / (4*pi) banta hai. Option (A) bilkul sahi hai.",
    trick: "M = I * A = I * (L^2 / (4 * pi))."
  },
  {
    key: "anobjectisplacedontheprincipalaxisofaconcavemirroratadistanceofisthefocallengththeimagewillbeat",
    steps: [
      "For a concave mirror, focal length is -f and object distance is u = -1.5 f = -3/2 f.",
      "Using mirror formula 1/v + 1/u = 1/f: 1/v = -1/f - 1/(-1.5 f) = -1/f + 2/(3 f) = -1/(3 f).",
      "Solving gives v = -3 f, so a real inverted image forms at distance 3 f in front of the mirror."
    ],
    note: "Object F aur C ke beech (1.5 f par) hai, isliye real image C ke peeche 3 f par banti hai. Option (B) bilkul sahi hai.",
    trick: "v = (u * f) / (u - f) = (-1.5 f * -f) / (-1.5 f - (-f)) = -3 f."
  },
  {
    key: "thepowerofabiconvexlensis10dioptreandtheradiusofcurvatureofeachsurfaceis10cmthentherefractiveindexofthematerialofthelensis",
    steps: [
      "Focal length of the lens is f = 1 / P = 1 / 10 m = 10 cm.",
      "For an equiconvex lens: 1/f = (mu - 1) * (1/R1 - 1/R2) = (mu - 1) * (2/R).",
      "Substituting f = 10 cm and R = 10 cm: 1/10 = (mu - 1) * (2/10), which gives 2 * (mu - 1) = 1, so mu = 1.5."
    ],
    note: "Lens Maker formula 1/f = 2*(mu-1)/R mein f = 10 aur R = 10 rakhne par mu = 1.5 aata hai. Option (A) bilkul sahi hai.",
    trick: "mu = 1 + R / (2 * f) = 1 + 10 / (2 * 10) = 1.5."
  },
  {
    key: "ifeandgrespectivelydenoteenergyandgravitationalconstantthenhasthedimensionsof",
    steps: [
      "Dimensional formula of Energy: [E] = [M L^2 T^-2].",
      "Dimensional formula of Gravitational constant: [G] = [M^-1 L^3 T^-2].",
      "Ratio [E / G] = [M L^2 T^-2] / [M^-1 L^3 T^-2] = [M^2 L^-1 T^0]."
    ],
    note: "E aur G ke dimensions ko divide karne par [M^2 L^-1 T^0] nikal kar aata hai. Option (B) bilkul sahi hai.",
    trick: "[E/G] mass power: 1 - (-1) = 2, toh seedha [M^2 L^-1 T^0] check karo."
  },
  {
    key: "aninductorofinductancelacapacitorofcapacitancecandaresistorofresistancerareconnectedinseriestoanacsourceofpotentialdifferencevvoltsasshowninfigurepotentialdifferenceacrosslcandris40v10vand40vrespectivelytheamplitudeofcurrentflowingthroughlcrseriescircuitis10atheimpedanceofthecircuitis",
    steps: [
      "Net voltage of series LCR circuit: V = sqrt(V_R^2 + (V_L - V_C)^2) = sqrt(40^2 + (40 - 10)^2) = sqrt(40^2 + 30^2) = 50 V.",
      "Given current amplitude I = 10 A.",
      "Circuit impedance Z = V / I = 50 V / 10 A = 5 ohm."
    ],
    note: "Phasor sum se total voltage 50 V aati hai, jisse Z = V / I = 50 / 10 = 5 ohm milta hai. Option (A) bilkul sahi hai.",
    trick: "Phasor triangle 30-40-50 se V = 50 V, toh Z = 50 / 10 = 5 ohm."
  },
  {
    key: "abodyisexecutingsimpleharmonicmotionwithfrequencynthefrequencyofitspotentialenergyis",
    steps: [
      "In SHM with displacement x = A * sin(2 * pi * n * t), potential energy is U = 1/2 * k * x^2.",
      "U = 1/2 * k * A^2 * sin^2(2 * pi * n * t) = 1/4 * k * A^2 * [1 - cos(4 * pi * n * t)].",
      "The time-dependent term oscillates with angular frequency 2 * (2 * pi * n), meaning frequency is 2n."
    ],
    note: "Ek SHM cycle mein potential energy do baar peak hoti hai, isliye iski frequency 2n hoti hai. Option (C) bilkul sahi hai.",
    trick: "Frequency of PE = Frequency of KE = 2 * (Frequency of SHM)."
  },
  {
    key: "athickcurrentcarryingcableofradiusrcarriescurrentiuniformlydistributedacrossitscrosssectionthevariationofmagneticfieldbrduetothecablewiththedistancerfromtheaxisofthecableisrepresentedby",
    steps: [
      "Inside the solid cable (r <= R): Ampere law gives B = (mu_0 * I * r) / (2 * pi * R^2), so B is proportional to r (linear).",
      "Outside the cable (r >= R): B = (mu_0 * I) / (2 * pi * r), so B is proportional to 1/r (hyperbolic decay).",
      "The graph starts from zero, rises linearly to maximum at r = R, and then falls as 1/r."
    ],
    note: "Cable ke andar B linear badhta hai aur surface ke bahar 1/r ke hisaab se kam hota hai. Option (D) bilkul sahi hai.",
    trick: "Inside: B proportional to r; Outside: B proportional to 1/r."
  },
  {
    key: "anucleuswithmassnumber240breaksintotwofragmentseachofmassnumber120thebindingpernucleonofunfragmentednucleiis76mevwhilethatoffragmentsis85mevthetotalgaininthebindingenergyintheprocessis",
    steps: [
      "Initial total binding energy = 240 * 7.6 MeV = 1824 MeV.",
      "Final total binding energy = 2 * (120 * 8.5 MeV) = 240 * 8.5 MeV = 2040 MeV.",
      "Total gain in binding energy = 2040 MeV - 1824 MeV = 216 MeV."
    ],
    note: "Har nucleon ki binding energy 0.9 MeV badhi hai, total 240 nucleons ke liye gain = 240 * 0.9 = 216 MeV. Option (A) bilkul sahi hai.",
    trick: "Gain in BE = A * (BE_final - BE_initial) = 240 * (8.5 - 7.6) = 216 MeV."
  },
  {
    key: "aparallelplatecapacitorhasauniformelectricfieldinthespacebetweentheplatesifthedistancebetweentheplatesisdandtheareaofeachplateisatheenergystoredinthecapacitoris0permittivityoffreespace",
    steps: [
      "Energy density of uniform electric field: u = 1/2 * epsilon_0 * E^2.",
      "Total volume between the plates is V = A * d.",
      "Total stored electrostatic energy: U = u * V = 1/2 * epsilon_0 * E^2 * A * d."
    ],
    note: "Energy density ko total plate volume (A*d) se multiply karne par stored energy milti hai. Option (D) bilkul sahi hai.",
    trick: "Stored Energy = Energy density * Volume = 1/2 * epsilon_0 * E^2 * A * d."
  },
  {
    key: "thenumberofphotonspersecondonanaverageemittedbythesourceofmonochromaticlightofwavelength600nmwhenitdeliversthepowerof33103wattwillbeh661034js",
    steps: [
      "Energy of each photon: E = (h * c) / lambda = (6.6 * 10^-34 * 3 * 10^8) / (600 * 10^-9) = 3.3 * 10^-19 J.",
      "Power delivered is P = 3.3 * 10^-3 W.",
      "Number of photons per second: n = P / E = (3.3 * 10^-3) / (3.3 * 10^-19) = 10^16 photons/s."
    ],
    note: "Ek photon ki energy 3.3 * 10^-19 J hai, power se divide karne par 10^16 photons/s milte hain. Option (D) bilkul sahi hai.",
    trick: "n = P / E = (3.3 * 10^-3) / (3.3 * 10^-19) = 10^16."
  },
  {
    key: "polarmoleculesarethemolecules",
    steps: [
      "In polar molecules, the centers of positive and negative charges do not coincide due to asymmetric structure.",
      "This asymmetry gives the molecule a permanent electric dipole moment even without an external electric field.",
      "Examples include water (H2O) and hydrogen chloride (HCl)."
    ],
    note: "Polar molecules mein charge centres separate rehte hain, jisse unme permanent dipole moment hota hai. Option (A) bilkul sahi hai.",
    trick: "Polar molecule = permanent electric dipole moment."
  },
  {
    key: "acapacitorofcapacitancecisconnectedacrossanacsourceofvoltagevgivenbyvv0sintthedisplacementcurrentbetweentheplatesofthecapacitorwouldthenbegivenby",
    steps: [
      "Instantaneous charge on the capacitor is q = C * V = C * V_0 * sin(omega * t).",
      "Displacement current between the plates equals conduction current: i_d = dq / dt.",
      "Differentiating gives i_d = d/dt [C * V_0 * sin(omega * t)] = V_0 * omega * C * cos(omega * t)."
    ],
    note: "Displacement current i_d = C * (dV/dt) hota hai, sin(omega*t) ka derivative cos(omega*t) banata hai. Option (B) bilkul sahi hai.",
    trick: "i_d = C * dV/dt = V_0 * omega * C * cos(omega * t)."
  },
  {
    key: "ascrewgaugegivesthefollowingreadingswhenusedtomeasurethediameterofawiremainscalereading0mmcircularscalereading52divisionsgiventhat1mmonmainscalecorrespondsto100divisionsonthecircularscalethediameterofthewirefromtheabovedatais",
    steps: [
      "Least count LC = 1 mm / 100 = 0.01 mm.",
      "Measured diameter = MSR + (CSR * LC) = 0 mm + (52 * 0.01 mm) = 0.52 mm.",
      "Converting to centimeters: 0.52 mm = 0.052 cm."
    ],
    note: "52 divisions ka matlab 0.52 mm hota hai, jise cm mein likhne par 0.052 cm aata hai. Option (A) bilkul sahi hai.",
    trick: "Diameter in cm = (52 * 0.01 mm) / 10 = 0.052 cm."
  },
  {
    key: "findthevalueoftheangleofemergencefromtheprismrefractiveindexoftheglassis",
    steps: [
      "Light enters normal to the first face, so angle of incidence i1 = 0 deg and angle of refraction r1 = 0 deg.",
      "At the second face, angle of incidence is r2 = A - r1 = 30 deg (prism angle A = 30 deg).",
      "Applying Snell law: 1 * sin(e) = mu * sin(r2) = sqrt(3) * sin(30 deg) = sqrt(3) * 1/2 = sqrt(3)/2, so emergence angle e = 60 deg."
    ],
    note: "Normal incidence par r1 = 0 hota hai, second surface par Snell law lagane se e = 60 deg milta hai. Option (B) bilkul sahi hai.",
    trick: "sin(e) = mu * sin(30 deg) = sqrt(3) / 2 => e = 60 deg."
  },
  {
    key: "aparticleisreleasedfromheightsfromthesurfaceoftheearthatacertainheightitskineticenergyisthreetimesitspotentialenergytheheightfromthesurfaceofearthandthespeedoftheparticleatthatinstantarerespectively",
    steps: [
      "Total mechanical energy is E = m * g * S. Given KE = 3 * PE, so E = KE + PE = 4 * PE = 4 * m * g * h.",
      "Equating gives 4 * m * g * h = m * g * S, so height h = S / 4.",
      "Kinetic energy is 1/2 * m * v^2 = 3 * m * g * (S / 4), which yields speed v = sqrt(3 * g * S / 2)."
    ],
    note: "Total energy conservation se height h = S/4 aur speed v = sqrt(3*g*S/2) aati hai. Option (A) bilkul sahi hai.",
    trick: "PE = E / 4 => h = S / 4; KE = 3/4 E => v = sqrt(2 * (3/4 g S)) = sqrt(3*g*S/2)."
  },
  {
    key: "theeffectiveresistanceofaparallelconnectionthatconsistsoffourwiresofequallengthequalareaofcrosssectionandsamematerialis025whatwillbetheeffectiveresistanceiftheyareconnectedinseries",
    steps: [
      "For 4 identical resistors in parallel: R_parallel = R / 4 = 0.25 ohm, giving individual resistance R = 1 ohm.",
      "When connected in series: R_series = 4 * R = 4 * 1 ohm = 4 ohm."
    ],
    note: "Parallel mein R/4 = 0.25 ohm se har wire 1 ohm ki milti hai, series mein judkar 4 ohm banati hain. Option (A) bilkul sahi hai.",
    trick: "R_series = n^2 * R_parallel = 4^2 * 0.25 = 16 * 0.25 = 4 ohm."
  },
  {
    key: "waterfallsfromaheightof60mattherateof15kgstooperateaturbinethelossesduetofrictionalforceare10oftheinputenergyhowmuchpowerisgeneratedbytheturbineg10ms2",
    steps: [
      "Total input power from falling water: P_in = (m / t) * g * h = 15 * 10 * 60 = 9000 W = 9.0 kW.",
      "With 10% frictional loss, efficiency is 90% (0.90).",
      "Generated output power: P_out = 0.90 * 9.0 kW = 8.1 kW."
    ],
    note: "Total 9.0 kW input power mein se 10% loss nikalne par 90% yaani 8.1 kW useful power bachti hai. Option (C) bilkul sahi hai.",
    trick: "P_out = 0.90 * (15 * 10 * 60) W = 8.1 kW."
  },
  {
    key: "aninfinitelylongstraightconductorcarriesacurrentof5aasshownanelectronismovingwithaspeedof105msparalleltotheconductortheperpendiculardistancebetweentheelectronandtheconductoris20cmataninstantcalculatethemagnitudeoftheforceexperiencedbytheelectronatthatinstant",
    steps: [
      "Magnetic field due to long wire at r = 0.20 m: B = (mu_0 * I) / (2 * pi * r) = (4 * pi * 10^-7 * 5) / (2 * pi * 0.20) = 5 * 10^-6 T.",
      "Velocity is parallel to the wire, so velocity is perpendicular to magnetic field (theta = 90 deg).",
      "Magnetic force: F = e * v * B = (1.6 * 10^-19) * (10^5) * (5 * 10^-6) = 8 * 10^-20 N."
    ],
    note: "Magnetic field 5 * 10^-6 T nikal kar F = q*v*B lagane par 8 * 10^-20 N force aata hai. Option (A) bilkul sahi hai.",
    trick: "F = e * v * (2 * 10^-7 * I / r) = 1.6*10^-19 * 10^5 * 5*10^-6 = 8 * 10^-20 N."
  },
  {
    key: "paper-2021-NEET_2021_Question_Paper_with_Answer_Key_pdf-q137_question137",
    steps: [
      "Statement (A) is correct: A Zener diode is operated in reverse breakdown region when used as a voltage regulator.",
      "Statement (B) is incorrect: The barrier potential of a p-n junction diode is typically 0.7 V for silicon and 0.3 V for germanium, not 0.1 V to 0.3 V."
    ],
    note: "Zener diode voltage regulator ke roop mein reverse bias mein kaam karta hai, aur barrier potential 0.7 V hota hai. Option (D) bilkul sahi hai.",
    trick: "Zener regulator = reverse bias; Si barrier = 0.7 V (not 0.1 to 0.3 V)."
  },
  {
    key: "aspringisstretchedby5cmbyaforce10nthetimeperiodoftheoscillationswhenamassof2kgissuspendedbyitis",
    steps: [
      "Spring constant: k = F / x = 10 N / (0.05 m) = 200 N/m.",
      "Time period of oscillation: T = 2 * pi * sqrt(m / k) = 2 * pi * sqrt(2 / 200) = 2 * pi * sqrt(1 / 100).",
      "T = (2 * 3.14) / 10 = 0.628 s."
    ],
    note: "k = 200 N/m nikalne ke baad T = 2*pi*sqrt(m/k) se time period 0.628 s milta hai. Option (A) bilkul sahi hai.",
    trick: "T = 2 * pi * sqrt(2 / 200) = 2 * pi / 10 = 0.628 s."
  },
  {
    key: "theelectronconcentrationinanntypesemiconductoristhesameasholeconcentrationinaptypesemiconductoranexternalfieldelectricisappliedacrosseachofthemcomparethecurrentsinthem",
    steps: [
      "Current is given by I = n * e * A * v_d = n * e * A * mu * E, which depends directly on mobility mu.",
      "Electron mobility in conduction band is significantly higher than hole mobility in valence band (mu_e > mu_h).",
      "Since carrier densities are equal, current in n-type is greater than current in p-type."
    ],
    note: "Electrons ki mobility holes se zyada hoti hai (mu_e > mu_h), isliye n-type mein current p-type se bada hoga. Option (D) bilkul sahi hai.",
    trick: "mu_e > mu_h implies current in n-type > current in p-type."
  },
  {
    key: "adipoleisplacedinanelectricfieldasshowninwhichdirectionwillitmove",
    steps: [
      "In the diagram, electric field lines are closer together towards the right, so electric field increases towards the right.",
      "The net force on the dipole acts toward the region of stronger field (to the right).",
      "Any natural motion under conservative electrostatic forces always moves toward decreasing potential energy."
    ],
    note: "Dipole par net force right direction mein lagega aur har spontaneous motion potential energy kam karta hai. Option (C) bilkul sahi hai.",
    trick: "Stable equilibrium ki taraf natural motion hamesha potential energy decrease karta hai."
  },
  {
    key: "aconvexlensaoffocallength20cmandaconcavelensboffocallength5cmarekeptalongthesameaxiswithadistancedbetweenthemifaparallelbeamoflightfallingonaleavesbasaparallelbeamthenthedistancedincmwillbe",
    steps: [
      "A parallel beam incident on convex lens A converges towards its focus at distance f_A = 20 cm.",
      "For rays to emerge parallel from concave lens B (focal length f_B = 5 cm), the virtual object must lie at the focal point of lens B.",
      "Distance between the two lenses: d = f_A - f_B = 20 cm - 5 cm = 15 cm."
    ],
    note: "Dono lenses ke focal points ek hi jagah overlap hone chahiye, isliye d = 20 - 5 = 15 cm banta hai. Option (C) bilkul sahi hai.",
    trick: "d = f_convex - |f_concave| = 20 - 5 = 15 cm."
  }
];

const inputQuestions = [
  {"key": "threeidenticalsphereseachofmassareplacedatthecornersofarightangletrianglewithmutuallyperpendicularsidesequalto2mseefiguretakingthepointofintersectionofthetwomutuallyperpendicularsidesastheoriginfindthepositionvectorofcentreofmass", "ans": "D"},
  {"key": "thetotalenergyofanelectroninthethstationaryorbitofthehydrogenatomcanbeobtainedby", "ans": "C"},
  {"key": "awireoflengthmetrecarryingacurrentofampereisbentintheformofacircleitsmagneticmomentis", "ans": "A"},
  {"key": "anobjectisplacedontheprincipalaxisofaconcavemirroratadistanceofisthefocallengththeimagewillbeat", "ans": "B"},
  {"key": "thepowerofabiconvexlensis10dioptreandtheradiusofcurvatureofeachsurfaceis10cmthentherefractiveindexofthematerialofthelensis", "ans": "A"},
  {"key": "ifeandgrespectivelydenoteenergyandgravitationalconstantthenhasthedimensionsof", "ans": "B"},
  {"key": "aninductorofinductancelacapacitorofcapacitancecandaresistorofresistancerareconnectedinseriestoanacsourceofpotentialdifferencevvoltsasshowninfigurepotentialdifferenceacrosslcandris40v10vand40vrespectivelytheamplitudeofcurrentflowingthroughlcrseriescircuitis10atheimpedanceofthecircuitis", "ans": "A"},
  {"key": "abodyisexecutingsimpleharmonicmotionwithfrequencynthefrequencyofitspotentialenergyis", "ans": "C"},
  {"key": "athickcurrentcarryingcableofradiusrcarriescurrentiuniformlydistributedacrossitscrosssectionthevariationofmagneticfieldbrduetothecablewiththedistancerfromtheaxisofthecableisrepresentedby", "ans": "D"},
  {"key": "anucleuswithmassnumber240breaksintotwofragmentseachofmassnumber120thebindingpernucleonofunfragmentednucleiis76mevwhilethatoffragmentsis85mevthetotalgaininthebindingenergyintheprocessis", "ans": "A"},
  {"key": "aparallelplatecapacitorhasauniformelectricfieldinthespacebetweentheplatesifthedistancebetweentheplatesisdandtheareaofeachplateisatheenergystoredinthecapacitoris0permittivityoffreespace", "ans": "D"},
  {"key": "thenumberofphotonspersecondonanaverageemittedbythesourceofmonochromaticlightofwavelength600nmwhenitdeliversthepowerof33103wattwillbeh661034js", "ans": "D"},
  {"key": "polarmoleculesarethemolecules", "ans": "A"},
  {"key": "acapacitorofcapacitancecisconnectedacrossanacsourceofvoltagevgivenbyvv0sintthedisplacementcurrentbetweentheplatesofthecapacitorwouldthenbegivenby", "ans": "B"},
  {"key": "ascrewgaugegivesthefollowingreadingswhenusedtomeasurethediameterofawiremainscalereading0mmcircularscalereading52divisionsgiventhat1mmonmainscalecorrespondsto100divisionsonthecircularscalethediameterofthewirefromtheabovedatais", "ans": "A"},
  {"key": "findthevalueoftheangleofemergencefromtheprismrefractiveindexoftheglassis", "ans": "B"},
  {"key": "aparticleisreleasedfromheightsfromthesurfaceoftheearthatacertainheightitskineticenergyisthreetimesitspotentialenergytheheightfromthesurfaceofearthandthespeedoftheparticleatthatinstantarerespectively", "ans": "A"},
  {"key": "theeffectiveresistanceofaparallelconnectionthatconsistsoffourwiresofequallengthequalareaofcrosssectionandsamematerialis025whatwillbetheeffectiveresistanceiftheyareconnectedinseries", "ans": "A"},
  {"key": "waterfallsfromaheightof60mattherateof15kgstooperateaturbinethelossesduetofrictionalforceare10oftheinputenergyhowmuchpowerisgeneratedbytheturbineg10ms2", "ans": "C"},
  {"key": "aninfinitelylongstraightconductorcarriesacurrentof5aasshownanelectronismovingwithaspeedof105msparalleltotheconductortheperpendiculardistancebetweentheelectronandtheconductoris20cmataninstantcalculatethemagnitudeoftheforceexperiencedbytheelectronatthatinstant", "ans": "A"},
  {"key": "paper-2021-NEET_2021_Question_Paper_with_Answer_Key_pdf-q137_question137", "ans": "D"},
  {"key": "aspringisstretchedby5cmbyaforce10nthetimeperiodoftheoscillationswhenamassof2kgissuspendedbyitis", "ans": "A"},
  {"key": "theelectronconcentrationinanntypesemiconductoristhesameasholeconcentrationinaptypesemiconductoranexternalfieldelectricisappliedacrosseachofthemcomparethecurrentsinthem", "ans": "D"},
  {"key": "adipoleisplacedinanelectricfieldasshowninwhichdirectionwillitmove", "ans": "C"},
  {"key": "aconvexlensaoffocallength20cmandaconcavelensboffocallength5cmarekeptalongthesameaxiswithadistancedbetweenthemifaparallelbeamoflightfallingonaleavesbasaparallelbeamthenthedistancedincmwillbe", "ans": "C"}
];

console.log('Result count:', testBatch5.length);
let errors = 0;
inputQuestions.forEach((iq, idx) => {
  const r = testBatch5[idx];
  if (!r || r.key !== iq.key) {
    console.error(`Key mismatch at ${idx}: expected ${iq.key}, got ${r?.key}`);
    errors++;
  }
  if (!r.steps || r.steps.length < 2 || r.steps.length > 3) {
    console.error(`Steps length error at ${idx}: ${r?.steps?.length}`);
    errors++;
  }
  const noteExpected = `Option (${iq.ans}) bilkul sahi hai`;
  if (!r.note.includes(noteExpected)) {
    console.error(`Missing expected note phrase at ${idx}: expected '${noteExpected}'`);
    errors++;
  }
  const latexRegex = /\\frac|\\text|\$\$|\\times|\\cdot|\\approx|\\hat|\\sin|\\cos|\\sqrt|\\mu|\\epsilon|\\omega|\\pi/;
  [...r.steps, r.note, r.trick].forEach(txt => {
    if (latexRegex.test(txt)) {
      console.warn(`LaTeX detected at ${idx}: ${txt}`);
      errors++;
    }
  });
});

if (errors === 0) {
  console.log('ALL 25 QUESTIONS VALIDATED PERFECTLY WITH ZERO ERRORS!');
  fs.writeFileSync('batch5_result.json', JSON.stringify(testBatch5, null, 2), 'utf8');
} else {
  console.log('Total errors:', errors);
}
