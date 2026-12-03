const fs = require('fs');

const batch6 = [
  {
    key: "theescapevelocityfromtheearthssurfaceisvtheescapevelocityfromthesurfaceofanotherplanethavingaradiusfourtimesthatofearthandsamemassdensityis",
    steps: [
      "Escape velocity in terms of uniform density rho is v = sqrt(2 * G * M / R) = sqrt(2 * G * (4/3 * pi * R^3 * rho) / R) = R * sqrt(8 * pi * G * rho / 3).",
      "For a constant mass density rho, escape velocity is directly proportional to radius (v is proportional to R).",
      "Given the new planet radius R' = 4 R, the new escape velocity becomes v' = 4 v."
    ],
    note: "Same mass density hone par escape velocity radius ke directly proportional (v proportional to R) hoti hai, isliye radius 4 guna hone par velocity 4v ho jayegi. Option (A) bilkul sahi hai.",
    trick: "Constant density: v proportional to R => R becomes 4 times so v becomes 4v."
  },
  {
    key: "anelectromagneticwaveofwavelengthisincidentonaphotosensitivesurfaceofnegligibleworkfunctionifmmassisofphotoelectronemittedfromthesurfacehasdebrogliewavelengthdthen",
    steps: [
      "Photon energy of incident light is E = h * c / lambda. With negligible work function, maximum kinetic energy of the emitted photoelectron is K = E = h * c / lambda.",
      "The de-Broglie wavelength of the photoelectron is lambda_d = h / sqrt(2 * m * K).",
      "Squaring both sides gives lambda_d^2 = h^2 / (2 * m * K) = h * lambda / (2 * m * c), which on rearranging yields lambda = (2 * m * c / h) * lambda_d^2."
    ],
    note: "Photoelectron ki kinetic energy photon energy h*c/lambda ke barabar hai, aur lambda_d formula mein rakh kar square karne par lambda = (2*m*c/h)*lambda_d^2 milta hai. Option (D) bilkul sahi hai.",
    trick: "lambda_d = h / sqrt(2*m*h*c/lambda) => square karne par lambda = (2*m*c/h) * lambda_d^2."
  },
  {
    key: "alensoflargefocallengthandlargeapertureisbestsuitedasanobjectiveofanastronomicaltelescopesince",
    steps: [
      "A large aperture objective collects more light from faint distant celestial objects, ensuring superior light-gathering power and brighter images.",
      "Resolving power of a telescope is directly proportional to aperture diameter (RP = D / (1.22 * lambda)), providing much better angular resolution.",
      "Large aperture also minimizes diffraction effects, significantly enhancing image visibility and quality."
    ],
    note: "Bada aperture zyada light gather karta hai, better resolution deta hai aur image quality behtar banata hai, isliye teeno statements sahi hain. Option (D) bilkul sahi hai.",
    trick: "Telescope objective: Bada aperture = High light gathering + High resolution + Sharp image = All the above."
  },
  {
    key: "twochargedsphericalconductorsofradiusr1andr2areconnectedbyawirethentheratioofsurfacechargedensitiesofthespheres12is",
    steps: [
      "When two charged conductors are connected by a wire, charges redistribute until both spheres reach the same electric potential: V1 = V2.",
      "Potential of a conducting sphere of radius R is V = (1 / (4 * pi * epsilon_0)) * (Q / R) = (sigma * R) / epsilon_0, where sigma is surface charge density.",
      "Equating potentials gives sigma1 * R1 = sigma2 * R2, which directly yields sigma1 / sigma2 = R2 / R1."
    ],
    note: "Connect karne par dono spheres common potential par aa jate hain, aur V = sigma * R / epsilon_0 se sigma radius ke inversely proportional hota hai, yani sigma1/sigma2 = R2/R1. Option (C) bilkul sahi hai.",
    trick: "Connected conductors: V = constant => sigma proportional to 1/R => sigma1 / sigma2 = R2 / R1."
  },
  {
    key: "foraplaneelectromagneticwavepropagatinginxdirectionwhichoneofthefollowingcombinationgivesthecorrectpossibledirectionsforelectricfieldeandmagneticfieldbrespectively",
    steps: [
      "In an electromagnetic wave, the direction of propagation is given by the Poynting vector, which points in the direction of the cross product E x B.",
      "For propagation along the +x direction (+i), E and B must be perpendicular to each other and their cross product E x B must point along +i.",
      "Testing option (C): E = (j + k) and B = (-j + k) gives E x B = (j + k) x (-j + k) = (j x k) - (k x j) = i - (-i) = 2 i, which points along +x."
    ],
    note: "Wave propagation direction E x B se nikalti hai, aur (j + k) x (-j + k) = 2 i positive x-direction mein aati hai. Option (C) bilkul sahi hai.",
    trick: "Direction of EM wave = E x B. Check cross product: (j + k) x (-j + k) = 2 i (+x direction)."
  },
  {
    key: "acupofcoffeecoolsfrom90cto80cintminuteswhentheroomtemperatureis20cthetimetakenbyasimilarcupofcoffeetocoolfrom80cto60cataroomtemperaturesameat20cis",
    steps: [
      "According to Newton's law of cooling: (T1 - T2) / t = K * ((T1 + T2)/2 - T0).",
      "For cooling from 90 C to 80 C: (90 - 80) / t = K * (85 - 20) => 10 / t = 65 * K, so K = 2 / (13 * t).",
      "For cooling from 80 C to 60 C in time t': (80 - 60) / t' = K * (70 - 20) => 20 / t' = 50 * (2 / (13 * t)) = 100 / (13 * t), which gives t' = (13/5) * t."
    ],
    note: "Newton's cooling law mein average temperature method use karke dono cases ko divide karne par time t' = (13/5) t nikal aata hai. Option (C) bilkul sahi hai.",
    trick: "(10 / t) / (20 / t') = (85 - 20) / (70 - 20) = 65 / 50 => t' = (13/5) t."
  },
  {
    key: "theequivalentcapacitanceofthecombinationshowninthefigureis",
    steps: [
      "In the given circuit, the middle capacitor is connected between two points that are joined by the same connecting wire.",
      "Since there is no potential difference across the plates of the middle capacitor, it is short-circuited and carries no charge.",
      "The remaining two capacitors are connected in parallel across the terminals, giving equivalent capacitance C_eq = C + C = 2C."
    ],
    note: "Bech wala capacitor short-circuit ho jata hai kyunki uske dono ends same wire se jude hain, aur bache do parallel capacitors milkar 2C banate hain. Option (C) bilkul sahi hai.",
    trick: "Middle capacitor shorted => bache 2 parallel capacitors: C_eq = C + C = 2C."
  },
  {
    key: "ifforcefaccelerationaandtimetarechosenasthefundamentalphysicalquantitiesfindthedimensionsofenergy",
    steps: [
      "Energy has the dimensions of work done: [Energy] = [Work] = [Force] * [Displacement] = [F] * [s].",
      "From kinematics, displacement under constant acceleration starting from rest is s = (1/2) * a * t^2, so [s] = [A] * [T^2].",
      "Substituting [s] into the energy equation gives [Energy] = [F] * [A] * [T^2]."
    ],
    note: "Work = Force x Displacement hota hai, aur displacement [A][T^2] hota hai, isliye energy ka dimensional formula [F][A][T^2] banta hai. Option (C) bilkul sahi hai.",
    trick: "Energy = F * s = F * (A * T^2) => [F A T^2]."
  },
  {
    key: "asmallblockslidesdownonasmoothinclinedplanestartingfromrestattimet0letsnbethedistancetravelledbytheblockintheintervaltn1totnthentheratiois",
    steps: [
      "Distance traveled by an object starting from rest (u = 0) in the n-th second is S_n = u + (a/2) * (2n - 1) = (a/2) * (2n - 1).",
      "Distance traveled in the next second, the (n+1)-th second, is S_(n+1) = (a/2) * [2(n + 1) - 1] = (a/2) * (2n + 1).",
      "Taking their ratio gives S_n / S_(n+1) = (2n - 1) / (2n + 1)."
    ],
    note: "Rest se start hone par n-th second ka formula S_n = (a/2)*(2n - 1) lagane par S_n / S_(n+1) ka ratio seedhe (2n - 1)/(2n + 1) milta hai. Option (C) bilkul sahi hai.",
    trick: "S_n proportional to (2n - 1) => S_n / S_(n+1) = (2n - 1) / (2n + 1)."
  },
  {
    key: "fromacircularringofmassmandradiusranarccorrespondingtoa90sectorisremovedthemomentofinertiaoftheremainingpartoftheringaboutanaxispassingthroughthecenteroftheringandperpendiculartotheplaneoftheringisktimesmr2thenthevalueofkis",
    steps: [
      "A 90 degree arc corresponds to 90 / 360 = 1/4 of the circular ring, so the removed mass is M / 4.",
      "The mass of the remaining 270 degree part of the ring is M' = M - M / 4 = (3/4) * M.",
      "Since every point of the remaining arc is still at a perpendicular distance R from the central axis, I = M' * R^2 = (3/4) * M * R^2, so K = 3/4."
    ],
    note: "Ring ka 90 degree arc hatane par (3/4)M mass bachta hai, aur sabhi points center se R doori par hain toh moment of inertia bhi (3/4)MR^2 hoga, yani K = 3/4. Option (B) bilkul sahi hai.",
    trick: "Remaining mass = (3/4) M => I = (3/4) M R^2 => K = 3/4."
  },
  {
    key: "threeresistorshavingresistancesr1r2andr3areconnectedasshowninthegivencircuittheratioofcurrentsintermsofresistancesusedinthecircuitis",
    steps: [
      "The total current i1 entering the junction splits into two parallel branches containing resistors r2 and r3.",
      "Since both resistors share the same parallel voltage drop: i2 * r2 = i3 * r3, with i1 = i2 + i3.",
      "Using the current divider formula, the current through branch r3 is i3 = i1 * [r2 / (r2 + r3)], which gives i3 / i1 = r2 / (r2 + r3)."
    ],
    note: "Parallel branch mein current divider rule lagane par i3 branch ka current i1 ka r2 / (r2 + r3) guna hota hai. Option (C) bilkul sahi hai.",
    trick: "Current divider rule: i3 / i1 = opposite resistance / total resistance = r2 / (r2 + r3)."
  },
  {
    key: "aballofmass015kgisdroppedfromaheight10mstrikesthegroundandreboundstothesameheightthemagnitudeofimpulseimpartedtotheballisg10ms2nearly",
    steps: [
      "Velocity of the ball just before striking the ground is v = sqrt(2 * g * h) = sqrt(2 * 10 * 10) = sqrt(200) = 14.14 m/s downward.",
      "Since it rebounds to the same height 10 m, its velocity just after impact is v' = 14.14 m/s upward.",
      "Magnitude of impulse is J = |delta p| = m * (v' - (-v)) = 2 * m * v = 2 * 0.15 * 14.14 = 4.24 kg m/s, approximately 4.2 kg m/s."
    ],
    note: "Ground se takra kar ball reverse direction mein same speed se rebound karti hai, isliye momentum change 2*m*v = 2 * 0.15 * 14.14 = 4.2 kg m/s banta hai. Option (C) bilkul sahi hai.",
    trick: "Rebound to same height => Impulse = 2 * m * sqrt(2*g*h) = 2 * 0.15 * 14.14 = 4.2 kg m/s."
  },
  {
    key: "aparticleofmassmisprojectedwithavelocitykvek1fromthesurfaceoftheearthveescapevelocitythemaximumheightabovethesurfacereachedbytheparticleis",
    steps: [
      "By conservation of mechanical energy: -G * M * m / R + (1/2) * m * v^2 = -G * M * m / (R + h).",
      "Using v = k * v_e with v_e^2 = 2 * G * M / R, kinetic energy is (1/2) * m * k^2 * (2 * G * M / R) = k^2 * G * M * m / R.",
      "Equating energies: -G * M * m / R * (1 - k^2) = -G * M * m / (R + h) => (1 - k^2) / R = 1 / (R + h), which solves to h = R * k^2 / (1 - k^2)."
    ],
    note: "Conservation of energy se surface aur maximum height ki total energy equate karne par h = R * k^2 / (1 - k^2) milta hai. Option (A) bilkul sahi hai.",
    trick: "h = R / [(v_e / v)^2 - 1] = R / [(1/k)^2 - 1] = R * k^2 / (1 - k^2)."
  },
  {
    key: "matchlistiwithlistiilistilistiielectromagneticwaveswavelengthaamradiowavesimbmicrowavesiimcinfraredradiationsiiimdxraysivmchoosethecorrectanswerfromtheoptionsgivenbelow",
    steps: [
      "In the electromagnetic spectrum: AM radio waves have typical wavelengths around 10^2 m (match ii).",
      "Microwaves have wavelengths in the millimeter-centimeter range, around 10^-2 m (match iii).",
      "Infrared radiations have wavelengths around 10^-4 m (match iv), and X-rays have atomic-scale wavelengths around 10^-10 m (match i)."
    ],
    note: "Standard EM spectrum wavelengths ke mutabiq AM radio ~ 10^2 m, Micro ~ 10^-2 m, IR ~ 10^-4 m aur X-rays ~ 10^-10 m match hote hain. Option (D) bilkul sahi hai.",
    trick: "Wavelength order: AM radio (10^2 m) > Micro (10^-2 m) > IR (10^-4 m) > X-rays (10^-10 m)."
  },
  {
    key: "anidealgasundergoesfourdifferentprocessesfromthesameinitialstateasshowninthefigurebelowthoseprocessesareadiabaticisothermalisobaricandisochoricthecurvewhichrepresentstheadiabaticprocessamong123and4is",
    steps: [
      "On a P-V indicator diagram during expansion, curve 1 is vertical (isochoric, V = constant) and curve 4 is horizontal (isobaric, P = constant).",
      "For gas expansion between the remaining two curves (2 and 3), adiabatic slope is steeper than isothermal slope: (dP/dV)_adiabatic = -gamma * (P/V) versus (dP/dV)_isothermal = -P/V.",
      "Because gamma > 1, the adiabatic curve drops more steeply below the isothermal curve, corresponding to curve 2."
    ],
    note: "Expansion ke dauran adiabatic process ka curve isothermal se zyada steep hota hai, isliye curve 2 adiabatic process ko darshata hai. Option (B) bilkul sahi hai.",
    trick: "P-V expansion steepness: Isobaric (flat 4) < Isothermal (3) < Adiabatic (steeper 2) < Isochoric (vertical 1)."
  },
  {
    key: "theangularspeedofaflywheelmovingwithuniformangularaccelerationchangesfrom1200rpmto3120rpmin16secondstheangularaccelerationinrads2is",
    steps: [
      "Initial angular speed is omega_1 = 2 * pi * 1200 / 60 = 40 * pi rad/s.",
      "Final angular speed is omega_2 = 2 * pi * 3120 / 60 = 104 * pi rad/s.",
      "Uniform angular acceleration is alpha = (omega_2 - omega_1) / t = (104 * pi - 40 * pi) / 16 = 64 * pi / 16 = 4 * pi rad/s^2."
    ],
    note: "Angular speeds ko rad/s mein convert karke alpha = (omega_2 - omega_1)/t lagane par (104*pi - 40*pi)/16 = 4*pi rad/s^2 milta hai. Option (B) bilkul sahi hai.",
    trick: "alpha = 2 * pi * (N2 - N1) / (60 * t) = 2 * pi * 1920 / 960 = 4 * pi rad/s^2."
  },
  {
    key: "inthegivencircuitsabandcthepotentialdropacrossthetwopnjunctionsareequalin",
    steps: [
      "In circuit (a), both p-n junctions are connected in series with forward bias, so each carries equal current and has an identical potential drop.",
      "In circuit (c), both p-n junctions are connected in series with reverse bias, maintaining identical symmetric conditions and equal potential drops.",
      "In circuit (b), one junction is forward biased while the other is reverse biased (asymmetric), so potential drops are unequal; thus drops are equal in both circuits (a) and (c)."
    ],
    note: "Circuit (a) mein dono diodes forward bias hain aur (c) mein dono reverse bias hain, isliye symmetric biasing ke karan dono mein drop equal hota hai. Option (D) bilkul sahi hai.",
    trick: "Symmetric biasing (dono forward ya dono reverse) => equal potential drop => Both circuits (a) and (c)."
  },
  {
    key: "abiconvexlenshasradiiofcurvature20cmeachiftherefractiveindexofthematerialofthelensis15thepowerofthelensis",
    steps: [
      "For a biconvex lens in air: R1 = +20 cm = +0.2 m and R2 = -20 cm = -0.2 m, with refractive index mu = 1.5.",
      "By Lens Maker's formula: 1/f = (mu - 1) * (1/R1 - 1/R2) = (1.5 - 1) * (1/0.2 - (-1/0.2)) = 0.5 * (10) = +5 m^-1.",
      "The optical power of the lens is P = 1 / f = +5 D."
    ],
    note: "Lens maker formula P = (mu - 1) * (2/R) mein mu = 1.5 aur R = 0.2 m rakhne par power P = 0.5 * 10 = +5 D aati hai. Option (C) bilkul sahi hai.",
    trick: "Equiconvex lens (mu = 1.5): f = R = 20 cm = 0.2 m => P = 1 / 0.2 = +5 D."
  },
  {
    key: "asthetemperatureincreasestheelectricalresistance",
    steps: [
      "In conductors (metals), temperature rise increases thermal amplitude of lattice vibrations, reducing electron relaxation time tau and increasing resistance.",
      "In semiconductors, temperature rise supplies thermal energy to break covalent bonds, causing charge carrier density n to increase exponentially, which sharply decreases resistance.",
      "Hence, electrical resistance increases for conductors but decreases for semiconductors."
    ],
    note: "Temperature badhne par metals mein electron collision badhne se resistance badhta hai, jabki semiconductors mein free charge carriers badhne se resistance ghatta hai. Option (C) bilkul sahi hai.",
    trick: "Temperature badhne par: Conductors ka resistance up (alpha > 0), Semiconductors ka resistance down (alpha < 0)."
  },
  {
    key: "asphericalballisdroppedinalongcolumnofahighlyviscousliquidthecurveinthegraphshownwhichrepresentsthespeedoftheballvasafunctionoftimetis",
    steps: [
      "When the sphere is released, the downward net driving force is gravity minus buoyant force: F_net = (m - m_disp) * g - 6 * pi * eta * r * v.",
      "As velocity v increases, opposing viscous force 6 * pi * eta * r * v grows, causing acceleration to continuously decrease toward zero.",
      "Velocity increases with decreasing slope and smoothly reaches a constant terminal velocity, which is correctly depicted by curve B."
    ],
    note: "Viscous liquid mein ball par drag badhne se acceleration kam hota jata hai aur speed terminal velocity par flat ho jaati hai (curve B). Option (B) bilkul sahi hai.",
    trick: "v increases with decreasing acceleration, flattening at constant terminal speed => Curve B."
  },
  {
    key: "thedimensionsmlt2a2belongtothe",
    steps: [
      "Magnetic force per unit length between two parallel conductors is F / L = (mu_0 / (2 * pi)) * (I1 * I2 / d).",
      "Rearranging for magnetic permeability: mu_0 = (2 * pi * d / (I1 * I2)) * (F / L).",
      "Substituting dimensions: [mu_0] = ([L] / [A^2]) * ([M L T^-2] / [L]) = [M L T^-2 A^-2], which belongs to magnetic permeability."
    ],
    note: "Formula F/L = (mu_0 / 2*pi)*(I^2 / d) se permeability mu_0 ki dimension Force / Current^2 = [M L T^-2 A^-2] aati hai. Option (C) bilkul sahi hai.",
    trick: "[mu_0] = [Force] / [Current^2] = [M L T^-2] / [A^2] = [M L T^-2 A^-2]."
  },
  {
    key: "inhalfwaverectificationiftheinputfrequencyis60hzthentheoutputfrequencywouldbe",
    steps: [
      "In a half-wave rectifier circuit, the diode conducts only during the positive half of each AC cycle and blocks the negative half.",
      "This produces one output ripple pulse for each complete cycle of the AC input, so the period of the output waveform equals the input period (T_out = T_in).",
      "Therefore, the ripple frequency of the output is equal to the input frequency: f_out = f_in = 60 Hz."
    ],
    note: "Half-wave rectifier mein output frequency input ke barabar (60 Hz) rehti hai, jabki full-wave rectifier mein double (120 Hz) hoti hai. Option (C) bilkul sahi hai.",
    trick: "Half-wave: f_out = f_in = 60 Hz (Full-wave: f_out = 2 * f_in = 120 Hz)."
  },
  {
    key: "iftheinitialtensiononastretchedstringisdoubledthentheratiooftheinitialandfinalspeedsofatransversewavealongthestringis",
    steps: [
      "The speed of a transverse wave on a stretched string is given by v = sqrt(T / mu), where T is tension and mu is mass per unit length.",
      "The wave speed is directly proportional to the square root of tension: v is proportional to sqrt(T).",
      "When tension is doubled (T2 = 2 * T1), the ratio of initial to final speed is v1 / v2 = sqrt(T1 / (2 * T1)) = 1 / sqrt(2) = 1 : sqrt(2)."
    ],
    note: "Transverse wave speed v = sqrt(T/mu) hoti hai, isliye tension double karne par speed ratio v1 / v2 = 1 : sqrt(2) banta hai. Option (C) bilkul sahi hai.",
    trick: "v proportional to sqrt(T) => v1 / v2 = sqrt(T / 2T) = 1 : sqrt(2)."
  },
  {
    key: "ashellofmassmisatrestinitiallyitexplodesintothreefragmentshavingmassintheratio221ifthefragmentshavingequalmassflyoffalongmutuallyperpendiculardirectionswithspeedvthespeedofthethirdlighterfragmentis",
    steps: [
      "Let the three fragments have masses 2m0, 2m0, and m0. Initially at rest, initial total momentum is zero.",
      "The two equal mass pieces fly perpendicularly along x and y axes with momentum vectors p1 = 2 * m0 * v * i and p2 = 2 * m0 * v * j, having resultant momentum magnitude p = sqrt((2 * m0 * v)^2 + (2 * m0 * v)^2) = 2 * sqrt(2) * m0 * v.",
      "By conservation of linear momentum, the third piece (mass m0) must have equal and opposite momentum: m0 * v3 = 2 * sqrt(2) * m0 * v, which gives v3 = 2 * sqrt(2) * v."
    ],
    note: "Dono 2m0 pieces ke perpendicular momentum ka resultant 2*sqrt(2)*m0*v hota hai, aur third fragment ka mass m0 hone par uski speed 2*sqrt(2)*v ho jayegi. Option (C) bilkul sahi hai.",
    trick: "m0 * v3 = sqrt((2*m0*v)^2 + (2*m0*v)^2) = 2*sqrt(2)*m0*v => v3 = 2*sqrt(2)*v."
  },
  {
    key: "twoobjectsofmass10kgand20kgrespectivelyareconnectedtothetwoendsofarigidrodoflength10mwithnegligiblemassthedistanceofthecenterofmassofthesystemfromthe10kgmassis",
    steps: [
      "Taking the location of the 10 kg mass (m1) at the origin (x = 0), the 20 kg mass (m2) is located at x = 10 m.",
      "The position of the center of mass from the origin is x_cm = (m1 * x1 + m2 * x2) / (m1 + m2).",
      "Substituting values: x_cm = (10 * 0 + 20 * 10) / (10 + 20) = 200 / 30 = 20 / 3 m."
    ],
    note: "10 kg mass ko origin lene par center of mass ka distance x_cm = (m2 * L) / (m1 + m2) = (20 * 10) / 30 = 20/3 m nikal aata hai. Option (B) bilkul sahi hai.",
    trick: "Distance from m1 = m2 * L / (m1 + m2) = 20 * 10 / 30 = 20/3 m."
  }
];

fs.writeFileSync('batch6_result.json', JSON.stringify(batch6, null, 2));
console.log('Successfully written batch6_result.json with', batch6.length, 'items');
