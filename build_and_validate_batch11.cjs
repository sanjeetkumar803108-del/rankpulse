const fs = require('fs');

const inputList = [
  {"key": "matchlistiwithlistiilistilistiispectrallinesofhydrogenfortransitionsfromwavelengthsnmatoi4102btoii4341ctoiii6563dtoiv4861choosethecorrectanswerfromtheoptionsgivenbelow", "id": "paper-2024-NEET_2024_Question_Paper_with_Answer_Key_pdf-q176", "paper": "paper-2024-NEET_2024_Question_Paper_with_Answer_Key_pdf.json", "prompt": "Match List I with List II:\nList I List II\n(Spectral Lines of Hydrogen for transitions from) (Wavelengths (nm))\nA. to I. 410.2\nB. to II. 434.1\nC. to III. 656.3\nD. to IV. 486.1\nChoose the correct answer from the options given below:", "options": ["A-II, B-I, C-IV, D-III", "A-III, B-IV, C-II, D-I", "A-IV, B-III, C-I, D-II", "A-I, B-II, C-III, D-IV"], "ans": "B", "correctIndex": 1},
  {"key": "matchlistiwithlistiilistilistiimaterialsusceptibilitychiadiamagneticibferromagneticiicparamagneticiiidnonmagneticivasmallpositivenumberchoosethecorrectanswerfromtheoptionsgivenbelow", "id": "paper-2024-NEET_2024_Question_Paper_with_Answer_Key_pdf-q178", "paper": "paper-2024-NEET_2024_Question_Paper_with_Answer_Key_pdf.json", "prompt": "Match List I with List II\nList I List II\n(Material) (Susceptibility ($$\\chi))\nA. Diamagnetic I.\nB. Ferromagnetic II.\nC. Paramagnetic III.\nD. Non-magnetic IV. (a small positive number)\nChoose the correct answer from the options given below.", "options": ["A-II, B-III, C-IV, D-I", "A-II, B-I, C-III, D-IV", "A-III, B-II, C-I, D-IV", "A-IV, B-III, C-II, D-I"], "ans": "A", "correctIndex": 0},
  {"key": "ifrepresentsthemotionofaparticleexecutingsimpleharmonicmotiontheamplitudeandtimeperiodofmotionrespectivelyare", "id": "paper-2024-NEET_2024_Question_Paper_with_Answer_Key_pdf-q181", "paper": "paper-2024-NEET_2024_Question_Paper_with_Answer_Key_pdf.json", "prompt": "If represents the motion of a particle executing simple harmonic motion, the\namplitude and time period of motion, respectively, are", "options": ["5 cm, 2 s", "5 m, 2 s", "5 cm, 1 s", "5 m, 1 s"], "ans": "B", "correctIndex": 1},
  {"key": "theoutputofthegivenlogicgateissimilartotheoutputofana", "id": "paper-2024-NEET_2024_Question_Paper_with_Answer_Key_pdf-q183", "paper": "paper-2024-NEET_2024_Question_Paper_with_Answer_Key_pdf.json", "prompt": "The output ( ) of the given logic gate is similar to the output of an/a", "options": ["NAND gate", "NOR gate", "OR gate", "AND gate"], "ans": "D", "correctIndex": 3},
  {"key": "theminimumenergyrequiredtolaunchasatelliteofmassfromthesurfaceofearthofmassandradiusinacircularorbitatanaltitudeoffromthesurfaceoftheearthis", "id": "paper-2024-NEET_2024_Question_Paper_with_Answer_Key_pdf-q194", "paper": "paper-2024-NEET_2024_Question_Paper_with_Answer_Key_pdf.json", "prompt": "The minimum energy required to launch a satellite of mass from the surface of earth of mass\nand radius in a circular orbit at an altitude of from the surface of the earth is:", "options": ["", "", "", ""], "ans": "A", "correctIndex": 0},
  {"key": "anironbaroflengthhasmagneticmomentitisbentatthemiddleofitslengthsuchthatthetwoarmsmakeananglewitheachotherthemagneticmomentofthisnewmagnetis", "id": "paper-2024-NEET_2024_Question_Paper_with_Answer_Key_pdf-q198", "paper": "paper-2024-NEET_2024_Question_Paper_with_Answer_Key_pdf.json", "prompt": "An iron bar of length has magnetic moment .It is bent at the middle of its length such that the\ntwo arms make an angle with each other. The magnetic moment of this new magnet is :", "options": ["", "", "", ""], "ans": "B", "correctIndex": 1},
  {"key": "aforcedefinedbyactsonaparticleatagiventimethefactorwhichisdimensionlessifandareconstantsis", "id": "paper-2024-NEET_2024_Question_Paper_with_Answer_Key_pdf-q200", "paper": "paper-2024-NEET_2024_Question_Paper_with_Answer_Key_pdf.json", "prompt": "A force defined by acts on a particle at a given time .The factor which is\ndimensionless, if and are constants, is:", "options": ["", "", "", ""], "ans": "B", "correctIndex": 1},
  {"key": "theincorrectrelationforadiamagneticmaterialallthesymbolscarrytheirusualmeaningandisasmallpositivenumberis", "id": "paper-2024-NEET_2024__Re_Examination__Question_Paper_with_Answer_Key_pdf-q154", "paper": "paper-2024-NEET_2024__Re_Examination__Question_Paper_with_Answer_Key_pdf.json", "prompt": "The incorrect relation for a diamagnetic material (all the symbols carry their usual meaning and is\na small positive number) is", "options": ["", "", "", ""], "ans": "D", "correctIndex": 3},
  {"key": "anobjectfallsfromaheightofabovethegroundafterstrikingthegrounditlosesofitskineticenergytheheightuptowhichtheobjectcanreboundfromthegroundis", "id": "paper-2024-NEET_2024__Re_Examination__Question_Paper_with_Answer_Key_pdf-q159", "paper": "paper-2024-NEET_2024__Re_Examination__Question_Paper_with_Answer_Key_pdf.json", "prompt": "An object falls from a height of above the ground. After striking the ground it loses of its\nkinetic energy. The height upto which the object can rebound from the ground is:", "options": ["", "", "", ""], "ans": "D", "correctIndex": 3},
  {"key": "astepuptransformerisconnectedtoanacmainssupplyoftooperateatwattthecurrentinthesecondarycircuitignoringthepowerlossinthetransformeris", "id": "paper-2024-NEET_2024__Re_Examination__Question_Paper_with_Answer_Key_pdf-q164", "paper": "paper-2024-NEET_2024__Re_Examination__Question_Paper_with_Answer_Key_pdf.json", "prompt": "A step up transformer is connected to an ac mains supply of to operate at watt.\nThe current in the secondary circuit, ignoring the power loss in the transformer, is", "options": ["8 mA", "4 mA", "0.4 A", "4 A"], "ans": "A", "correctIndex": 0},
  {"key": "auniformmetalwireoflengthhasresistancenowthiswireisstretchedtoalengthandthenbenttoformaperfectcircletheequivalentresistanceacrossanyarbitrarydiameterofthatcircleis", "id": "paper-2024-NEET_2024__Re_Examination__Question_Paper_with_Answer_Key_pdf-q171", "paper": "paper-2024-NEET_2024__Re_Examination__Question_Paper_with_Answer_Key_pdf.json", "prompt": "A uniform metal wire of length has resistance. Now this wire is stretched to a length and\nthen bent to form a perfect circle. The equivalent resistance across any arbitrary diameter of that\ncircle is", "options": ["", "", "", ""], "ans": "A", "correctIndex": 0},
  {"key": "thepitchofanerrorfreescrewgaugeisandthereare100divisionsonthecircularscalewhilemeasuringthediameterofathickwirethepitchscalereadsandrddivisiononthecircularscalecoincideswiththereferencelinethediameterofthewireis", "id": "paper-2024-NEET_2024__Re_Examination__Question_Paper_with_Answer_Key_pdf-q177", "paper": "paper-2024-NEET_2024__Re_Examination__Question_Paper_with_Answer_Key_pdf.json", "prompt": "The pitch of an error free screw gauge is and there are 100 divisions on the circular scale.\nWhile measuring the diameter of a thick wire, the pitch scale reads and rd division on the\ncircular scale coincides with the reference line. The diameter of the wire is:", "options": ["", "", "", ""], "ans": "B", "correctIndex": 1},
  {"key": "iftheratioofrelativepermeabilityandrelativepermittivityofauniformmediumistheratioofthemagnitudesofelectricfieldintensitytothemagneticfieldintensityofanemwavepropagatinginthatmediumisgiventhat", "id": "paper-2024-NEET_2024__Re_Examination__Question_Paper_with_Answer_Key_pdf-q186", "paper": "paper-2024-NEET_2024__Re_Examination__Question_Paper_with_Answer_Key_pdf.json", "prompt": "If the ratio of relative permeability and relative permittivity of a uniform medium is .The ratio of\nthe magnitudes of electric field intensity to the magnetic field intensity of an EM wave\npropagating in that medium is (Given that ):", "options": ["", "", "", ""], "ans": "C", "correctIndex": 2},
  {"key": "thevalueofelectricpotentialatadistanceoffromthepointchargeisgiven", "id": "paper-2024-NEET_2024__Re_Examination__Question_Paper_with_Answer_Key_pdf-q187", "paper": "paper-2024-NEET_2024__Re_Examination__Question_Paper_with_Answer_Key_pdf.json", "prompt": "The value of electric potential at a distance of from the point charge is [Given\n]:", "options": ["", "", "", ""], "ans": "D", "correctIndex": 3},
  {"key": "thepotentialenergyofaparticlemovingalongdirectionvariesasthedimensionsofare", "id": "paper-2024-NEET_2024__Re_Examination__Question_Paper_with_Answer_Key_pdf-q190", "paper": "paper-2024-NEET_2024__Re_Examination__Question_Paper_with_Answer_Key_pdf.json", "prompt": "The potential energy of a particle moving along -directionvaries as .The dimensions of\nare:", "options": ["", "", "", ""], "ans": "C", "correctIndex": 2},
  {"key": "aparallelplatecapacitormadeofcircularplatesisbeingchargedsuchthatthesurfacechargedensityonitsplatesisincreasingataconstantratewithtimethemagneticfieldarisingduetodisplacementcurrentis", "id": "paper-2025-NEET_2025_Question_Paper_with_Answer_Key_pdf-q136", "paper": "paper-2025-NEET_2025_Question_Paper_with_Answer_Key_pdf.json", "prompt": "A parallel plate capacitor made of circular plates is being charged such that the surface charge\ndensity on its plates is increasing at a constant rate with time. The magnetic field arising due to\ndisplacement current is:", "options": ["Non-zero everywhere with maximum at the imaginary cylindrical surface connecting peripheries of the plates", "Zero between the plates and non-zero outside", "Zero at all places", "Constant between the plates and zero outside the plates"], "ans": "A", "correctIndex": 0},
  {"key": "anelectricdipolewithdipolemomentisalignedwiththedirectionofauniformelectricfieldofmagnitudethedipoleisthenrotatedthroughanangleofwithrespecttotheelectricfieldthechangeinthepotentialenergyofthedipoleis", "id": "paper-2025-NEET_2025_Question_Paper_with_Answer_Key_pdf-q137", "paper": "paper-2025-NEET_2025_Question_Paper_with_Answer_Key_pdf.json", "prompt": "An electric dipole with dipole moment is aligned with the direction of a uniform electric\nfield of magnitude .The dipole is then rotated through an angle of with respect to\nthe electric field. The change in the potential energy of the dipole is:", "options": ["1.2 J", "1.5 J", "0.8 J", "1.0 J"], "ans": "D", "correctIndex": 3},
  {"key": "aballofmass05kgisdroppedfromaheightof40mtheballhitsthegroundandrisestoaheightof10mtheimpulseimpartedtotheballduringitscollisionwiththegroundistake", "id": "paper-2025-NEET_2025_Question_Paper_with_Answer_Key_pdf-q138", "paper": "paper-2025-NEET_2025_Question_Paper_with_Answer_Key_pdf.json", "prompt": "A ball of mass 0.5 kg is dropped from a height of 40 m . The ball hits the ground and rises to a\nheight of 10 m . The impulse imparted to the ball during its collision with the ground is (Take\n)", "options": ["0", "84 NS", "21 NS", "7 NS"], "ans": "C", "correctIndex": 2},
  {"key": "theintensityoftransmittedlightwhenapolaroidsheetplacedbetweentwocrossedpolaroidsatfromthepolarizationaxisofoneofthepolaroidsisistheintensityofpolarisedlightafterpassingthroughthefirstpolaroid", "id": "paper-2025-NEET_2025_Question_Paper_with_Answer_Key_pdf-q139", "paper": "paper-2025-NEET_2025_Question_Paper_with_Answer_Key_pdf.json", "prompt": "The intensity of transmitted light when a polaroid sheet, placed between two crossed polaroids at\nfrom the polarization axis of one of the polaroids, is ( is the intensity of polarised light\nafter passing through the first polaroid):", "options": ["", "", "", ""], "ans": "A", "correctIndex": 0},
  {"key": "thekineticenergiesoftwosimilarcarsandare100jand225jrespectivelyonapplyingbrakescarstopsafter1000mandcarstopsafter1500mifandaretheforcesappliedbythebrakesoncarsandrespectivelythentheratioofis", "id": "paper-2025-NEET_2025_Question_Paper_with_Answer_Key_pdf-q140", "paper": "paper-2025-NEET_2025_Question_Paper_with_Answer_Key_pdf.json", "prompt": "The kinetic energies of two similar cars and are 100 J and 225 J respectively. On applying\nbrakes, car stops after 1000 m and car stops after 1500 m . If and are the forces applied\nby the brakes on cars and respectively, then the ratio of is", "options": ["", "", "", ""], "ans": "D", "correctIndex": 3},
  {"key": "thecurrentpassingthroughthebatteryinthegivencircuitis", "id": "paper-2025-NEET_2025_Question_Paper_with_Answer_Key_pdf-q141", "paper": "paper-2025-NEET_2025_Question_Paper_with_Answer_Key_pdf.json", "prompt": "The current passing through the battery in the given circuit, is:", "options": ["2.5 A", "1.5 A", "2.0 A", "0.5 A"], "ans": "D", "correctIndex": 3},
  {"key": "threeidenticalheatconductingrodsareconnectedinseriesasshowninthefiguretherodsonthesideshavethermalconductivitywhilethatinthemiddlehasthermalconductivitytheleftendofthecombinationismaintainedattemperatureandtherightendattherodsarethermallyinsulatedfromoutsideinsteadystatetemperatureattheleftjunctionisandthatattherightjunctionistheratiois", "id": "paper-2025-NEET_2025_Question_Paper_with_Answer_Key_pdf-q142", "paper": "paper-2025-NEET_2025_Question_Paper_with_Answer_Key_pdf.json", "prompt": "Three identical heat conducting rods are connected in series as shown in the figure. The rods on the\nsides have thermal conductivity while that in the middle has thermal conductivity .The left end\nof the combination is maintained at temperature and the right end at .The rods are thermally\ninsulated from outside. In steady state, temperature at the left junction is and that at the right\njunction is .The ratio is", "options": ["", "", "", ""], "ans": "A", "correctIndex": 0},
  {"key": "inanoscillatingspringmasssystemaspringisconnectedtoaboxfilledwithsandastheboxoscillatessandleaksslowlyoutoftheboxverticallysothattheaveragefrequencyandaverageamplitudeofthesystemchangewithtimewhichoneofthefollowingoptionsschematicallydepictsthesechangescorrectly", "id": "paper-2025-NEET_2025_Question_Paper_with_Answer_Key_pdf-q143", "paper": "paper-2025-NEET_2025_Question_Paper_with_Answer_Key_pdf.json", "prompt": "In an oscillating spring mass system, a spring is connected to a box filled with sand. As the box\noscillates, sand leaks slowly out of the box vertically so that the average frequency and average\namplitude of the system change with time .Which one of the following options schematically\ndepicts these changes correctly?", "options": ["", "", "", ""], "ans": "D", "correctIndex": 3},
  {"key": "isapartofanelectricalcircuitseefigurethepotentialdifferenceattheinstantwhencurrentandisincreasingatarateofsecondis", "id": "paper-2025-NEET_2025_Question_Paper_with_Answer_Key_pdf-q144", "paper": "paper-2025-NEET_2025_Question_Paper_with_Answer_Key_pdf.json", "prompt": "is a part of an electrical circuit (see figure). The potential difference \" \", at the instant\nwhen current and is increasing at a rate of second is:", "options": ["9 volt", "10 volt", "5 volt", "6 volt"], "ans": "B", "correctIndex": 1},
  {"key": "aparticleofmassismovingaroundtheoriginwithaconstantforcepullingittowardstheoriginifbohrmodelisusedtodescribeitsmotiontheradiusofthethorbitandtheparticlesspeedintheorbitdependonas", "id": "paper-2025-NEET_2025_Question_Paper_with_Answer_Key_pdf-q145", "paper": "paper-2025-NEET_2025_Question_Paper_with_Answer_Key_pdf.json", "prompt": "A particle of mass is moving around the origin with a constant force pulling it towards the\norigin. If Bohr model is used to describe its motion, the radius of the th orbit and the particle's\nspeed in the orbit depend on as", "options": ["", "", "", ""], "ans": "A", "correctIndex": 0}
];

const explanations = [
  {
    key: "matchlistiwithlistiilistilistiispectrallinesofhydrogenfortransitionsfromwavelengthsnmatoi4102btoii4341ctoiii6563dtoiv4861choosethecorrectanswerfromtheoptionsgivenbelow",
    steps: [
      "In hydrogen spectrum Balmer series (transitions to n = 2), wavelength is given by 1/lambda = R * (1/2^2 - 1/n^2), where higher energy transition corresponds to shorter wavelength.",
      "Matching initial energy levels with wavelengths: n = 3 to 2 gives 656.3 nm (H-alpha, III), n = 4 to 2 gives 486.1 nm (H-beta, IV), n = 5 to 2 gives 434.1 nm (H-gamma, II), and n = 6 to 2 gives 410.2 nm (H-delta, I).",
      "Thus, the correct matching between List I and List II is A-III, B-IV, C-II, D-I."
    ],
    note: "Balmer series me transitions n=3, 4, 5, 6 se n=2 aane par wavelengths sequentially 656.3 nm, 486.1 nm, 434.1 nm aur 410.2 nm banti hain. Isliye Option (B) bilkul sahi hai.",
    trick: "Balmer: 3->2 (656.3 nm) | 4->2 (486.1 nm) | 5->2 (434.1 nm) | 6->2 (410.2 nm)"
  },
  {
    key: "matchlistiwithlistiilistilistiimaterialsusceptibilitychiadiamagneticibferromagneticiicparamagneticiiidnonmagneticivasmallpositivenumberchoosethecorrectanswerfromtheoptionsgivenbelow",
    steps: [
      "Magnetic susceptibility chi is small and negative for diamagnetic materials (-1 <= chi < 0), matching A to II.",
      "For ferromagnetic materials, chi is very large and positive (chi >> 1000), matching B to III; for paramagnetic materials, chi is a small positive number (0 < chi < epsilon), matching C to IV.",
      "For non-magnetic materials or vacuum, magnetic susceptibility is zero (chi = 0), matching D to I, leading to A-II, B-III, C-IV, D-I."
    ],
    note: "Diamagnetic ki susceptibility negative, paramagnetic ki small positive, aur ferromagnetic ki huge positive hoti hai. Isliye Option (A) bilkul sahi hai.",
    trick: "Dia = Negative | Para = Small positive | Ferro = Huge positive | Non-mag = 0"
  },
  {
    key: "ifrepresentsthemotionofaparticleexecutingsimpleharmonicmotiontheamplitudeandtimeperiodofmotionrespectivelyare",
    steps: [
      "Comparing the given SHM equation x(t) = 5 sin(pi*t + pi/3) with standard form x(t) = A sin(omega*t + phi) gives amplitude A = 5 m.",
      "The angular frequency is omega = pi rad/s.",
      "Time period of oscillation is T = 2*pi / omega = 2*pi / pi = 2 s, giving amplitude 5 m and time period 2 s."
    ],
    note: "Standard SHM equation x = A sin(omega*t + phi) se compare karne par A = 5 m aur T = 2*pi/omega = 2 s aata hai. Isliye Option (B) bilkul sahi hai.",
    trick: "A = 5 m | T = 2*pi / omega = 2*pi / pi = 2 s"
  },
  {
    key: "theoutputofthegivenlogicgateissimilartotheoutputofana",
    steps: [
      "In the given logic circuit, inverted inputs A' and B' are fed into a NOR gate.",
      "The output Boolean expression is Y = (A' + B')'.",
      "Applying De Morgan's theorem, Y = (A')' * (B')' = A * B, which is the exact output of an AND gate."
    ],
    note: "De Morgan's law se (A' + B')' = A * B simplify hota hai, jo AND gate ka output deta hai. Isliye Option (D) bilkul sahi hai.",
    trick: "Inverted inputs into NOR gate = AND gate [ (A' + B')' = A . B ]"
  },
  {
    key: "theminimumenergyrequiredtolaunchasatelliteofmassfromthesurfaceofearthofmassandradiusinacircularorbitatanaltitudeoffromthesurfaceoftheearthis",
    steps: [
      "On Earth's surface, total initial mechanical energy of satellite of mass m is E_i = -G*M*m / R.",
      "At altitude h = 2R, orbital radius is r = R + 2R = 3R, where total mechanical energy in circular orbit is E_f = -G*M*m / (2*r) = -G*M*m / (6*R).",
      "Minimum launch energy required is Delta E = E_f - E_i = -G*M*m / (6*R) - (-G*M*m / R) = 5*G*M*m / (6*R)."
    ],
    note: "Surface se 2R altitude (orbit radius 3R) par bhejne ke liye required launch energy Delta E = E_final - E_initial = 5*G*M*m / (6*R) hoti hai. Isliye Option (A) bilkul sahi hai.",
    trick: "E_launch = E_orbit - E_surface = -GMm/(2*r) - (-GMm/R) = 5*GMm / (6*R)"
  },
  {
    key: "anironbaroflengthhasmagneticmomentitisbentatthemiddleofitslengthsuchthatthetwoarmsmakeananglewitheachotherthemagneticmomentofthisnewmagnetis",
    steps: [
      "Initial magnetic moment of straight bar of length L and pole strength m is M = m * L.",
      "When bent at the middle with angle 60 degrees between the two arms, each arm has length L/2, forming two sides of an equilateral triangle.",
      "The effective distance between the new pole positions is d = 2 * (L/2) * sin(60/2) = L * sin(30) = L/2, so new magnetic moment is M' = m * (L/2) = M / 2."
    ],
    note: "60 degree par bend karne par poles ke beech direct straight distance d = L/2 ho jata hai, jisse naya magnetic moment M' = M/2 banta hai. Isliye Option (B) bilkul sahi hai.",
    trick: "Bent at angle theta: M' = M * sin(theta / 2) => M * sin(30) = M / 2"
  },
  {
    key: "aforcedefinedbyactsonaparticleatagiventimethefactorwhichisdimensionlessifandareconstantsis",
    steps: [
      "By the Principle of Homogeneity, each term in force F = alpha*t^2 + beta*t must have dimensions of force [M L T^-2].",
      "Dimensions of constants are [alpha] = [F] / [t^2] = M L T^-4 and [beta] = [F] / [t] = M L T^-3.",
      "Checking the combination alpha*t / beta gives [alpha * t / beta] = (M L T^-4 * T) / (M L T^-3) = M^0 L^0 T^0, which is dimensionless."
    ],
    note: "Alpha aur beta ke dimensions nikal kar check karne par (alpha * t / beta) ke dimensions cancel hokar dimensionless banate hain. Isliye Option (B) bilkul sahi hai.",
    trick: "[alpha] = M L T^-4, [beta] = M L T^-3 => [alpha * t / beta] = 1 (Dimensionless)"
  },
  {
    key: "theincorrectrelationforadiamagneticmaterialallthesymbolscarrytheirusualmeaningandisasmallpositivenumberis",
    steps: [
      "For diamagnetic materials, magnetic susceptibility is small and negative (-1 <= chi < 0), which implies relative permeability mu_r = 1 + chi is slightly less than 1 (0 <= mu_r < 1).",
      "Because mu_r < 1, the permeability of a diamagnetic substance is less than free space: mu < mu_0.",
      "The relation 1 < mu_r < 1 + epsilon represents paramagnetic materials, making it incorrect for diamagnetic materials."
    ],
    note: "Diamagnetic materials ke liye mu_r < 1 hota hai. Relation 1 < mu_r < 1 + epsilon paramagnetic substances ke liye hota hai, isliye diamagnetic ke liye Option (D) bilkul sahi hai.",
    trick: "Diamagnetic: mu_r < 1 and chi < 0 | Paramagnetic: 1 < mu_r < 1 + epsilon"
  },
  {
    key: "anobjectfallsfromaheightofabovethegroundafterstrikingthegrounditlosesofitskineticenergytheheightuptowhichtheobjectcanreboundfromthegroundis",
    steps: [
      "When an object falls from initial height h = 10 m, its kinetic energy just before striking the ground is K = m * g * h.",
      "Upon impact, it loses 50% of its kinetic energy, so the remaining kinetic energy available for rebound is K' = 0.5 * K = 0.5 * m * g * h.",
      "Equating remaining kinetic energy to potential energy at rebound height h' gives m * g * h' = 0.5 * m * g * h, so h' = 0.5 * 10 m = 5 m."
    ],
    note: "Collision ke baad bachi hui 50% kinetic energy se object aadhi height tak rebound karega: h' = 0.5 * 10 = 5 m. Isliye Option (D) bilkul sahi hai.",
    trick: "h' = (Remaining fraction of K.E.) * h = 0.5 * 10 = 5 m"
  },
  {
    key: "astepuptransformerisconnectedtoanacmainssupplyoftooperateatwattthecurrentinthesecondarycircuitignoringthepowerlossinthetransformeris",
    steps: [
      "For an ideal step-up transformer ignoring power loss, electrical power in the secondary circuit is P_s = V_s * I_s.",
      "Secondary current is given by I_s = P_s / V_s.",
      "Substituting secondary power P_s = 88 W and secondary voltage V_s = 11000 V yields I_s = 88 / 11000 = 8 * 10^-3 A = 8 mA."
    ],
    note: "Secondary current formula I_s = P_s / V_s me values rakhne par 88 / 11000 = 8 mA prapt hota hai. Isliye Option (A) bilkul sahi hai.",
    trick: "I_s = P_s / V_s = 88 / 11000 = 8 * 10^-3 A = 8 mA"
  },
  {
    key: "auniformmetalwireoflengthhasresistancenowthiswireisstretchedtoalengthandthenbenttoformaperfectcircletheequivalentresistanceacrossanyarbitrarydiameterofthatcircleis",
    steps: [
      "When a wire of initial resistance R = 10 ohm is stretched to double its length (l' = 2l), volume conservation gives new resistance R' = n^2 * R = 2^2 * 10 = 40 ohm.",
      "Bending this stretched wire into a circle divides it across any diameter into two semicircular halves, each having resistance R' / 2 = 20 ohm.",
      "These two 20 ohm halves are in parallel across the diameter, giving equivalent resistance R_eq = (20 * 20) / (20 + 20) = 10 ohm."
    ],
    note: "Wire stretch karne par resistance 4 guna hokar 40 ohm hoti hai, fir circle ke diameter ke across do 20 ohm parallel me judkar 10 ohm banate hain. Isliye Option (A) bilkul sahi hai.",
    trick: "R' = n^2 * R = 4R => R_eq(diameter) = (R'/2) / 2 = R'/4 = R = 10 ohm"
  },
  {
    key: "thepitchofanerrorfreescrewgaugeisandthereare100divisionsonthecircularscalewhilemeasuringthediameterofathickwirethepitchscalereadsandrddivisiononthecircularscalecoincideswiththereferencelinethediameterofthewireis",
    steps: [
      "Least count of the screw gauge is LC = Pitch / (Total circular divisions) = 1 mm / 100 = 0.01 mm = 0.001 cm.",
      "Total reading is Diameter = Pitch Scale Reading (PSR) + Circular Scale Reading (CSR) * LC = 1 mm + (63 * 0.01 mm) = 1.63 mm.",
      "Converting millimeters to centimeters gives 1.63 mm / 10 = 0.163 cm."
    ],
    note: "Diameter = PSR + (CSR * LC) = 1 mm + 0.63 mm = 1.63 mm = 0.163 cm banta hai. Isliye Option (B) bilkul sahi hai.",
    trick: "Diameter = 1 mm + (63 * 0.01 mm) = 1.63 mm = 0.163 cm"
  },
  {
    key: "iftheratioofrelativepermeabilityandrelativepermittivityofauniformmediumistheratioofthemagnitudesofelectricfieldintensitytothemagneticfieldintensityofanemwavepropagatinginthatmediumisgiventhat",
    steps: [
      "The ratio of electric field to magnetic field intensity in a medium is wave impedance Z = E / H = sqrt(mu / epsilon) = sqrt((mu_0 * mu_r) / (epsilon_0 * epsilon_r)).",
      "Factoring constants gives E / H = sqrt(mu_0 / epsilon_0) * sqrt(mu_r / epsilon_r).",
      "Substituting sqrt(mu_0 / epsilon_0) = 120*pi and mu_r / epsilon_r = 1/4 gives E / H = 120*pi * sqrt(1/4) = 120*pi * (1/2) = 60*pi, or a ratio of 60*pi : 1."
    ],
    note: "Wave impedance formula E / H = sqrt(mu_0 / epsilon_0) * sqrt(mu_r / epsilon_r) = 120*pi * (1/2) = 60*pi : 1 deta hai. Isliye Option (C) bilkul sahi hai.",
    trick: "E / H = 120*pi * sqrt(1/4) = 60*pi : 1"
  },
  {
    key: "thevalueofelectricpotentialatadistanceoffromthepointchargeisgiven",
    steps: [
      "Electric potential at distance r from a point charge q is given by V = (1 / (4*pi*epsilon_0)) * (q / r).",
      "Given values are q = 4 * 10^-7 C, distance r = 9 cm = 9 * 10^-2 m, and 1 / (4*pi*epsilon_0) = 9 * 10^9 N m^2/C^2.",
      "Substituting these values gives V = (9 * 10^9 * 4 * 10^-7) / (9 * 10^-2) = 4 * 10^4 V."
    ],
    note: "Formula V = k*q/r me values rakhne par potential (9*10^9 * 4*10^-7) / 0.09 = 4*10^4 V nikalta hai. Isliye Option (D) bilkul sahi hai.",
    trick: "V = k*q / r = (9*10^9 * 4*10^-7) / 0.09 = 4 * 10^4 V"
  },
  {
    key: "thepotentialenergyofaparticlemovingalongdirectionvariesasthedimensionsofare",
    steps: [
      "In the potential energy expression V = (A * x^2) / (sqrt(x) + B), terms added in the denominator must have the same dimension: [B] = [sqrt(x)] = L^(1/2).",
      "Since [V] = M L^2 T^-2, equating dimensions gives [A] = [V] * [B] / [x^2] = (M L^2 T^-2 * L^(1/2)) / L^2 = M L^(1/2) T^-2.",
      "Evaluating dimensions of A^2 / B gives [A^2 / B] = [M L^(1/2) T^-2]^2 / L^(1/2) = (M^2 L T^-4) / L^(1/2) = M^2 L^(1/2) T^-4."
    ],
    note: "Principle of homogeneity se [B] = L^(1/2) aur [A] = M L^(1/2) T^-2 prapt hota hai, jisse [A^2 / B] = M^2 L^(1/2) T^-4 banega. Isliye Option (C) bilkul sahi hai.",
    trick: "[B] = L^(1/2) => [A] = M L^(1/2) T^-2 => [A^2 / B] = M^2 L^(1/2) T^-4"
  },
  {
    key: "aparallelplatecapacitormadeofcircularplatesisbeingchargedsuchthatthesurfacechargedensityonitsplatesisincreasingataconstantratewithtimethemagneticfieldarisingduetodisplacementcurrentis",
    steps: [
      "In a charging capacitor, electric field between circular plates increases with time, generating a displacement current density j_d = epsilon_0 * (dE/dt) = d(sigma)/dt.",
      "Inside the plates (r <= R), Ampere-Maxwell law gives B * (2*pi*r) = mu_0 * j_d * (pi*r^2), so magnetic field increases linearly with radial distance: B proportional to r.",
      "At radial distance r >= R, B * (2*pi*r) = mu_0 * I_d,total, so B decreases as 1/r; thus B is non-zero everywhere with a maximum at the plate periphery (r = R)."
    ],
    note: "Displacement current ke karan B-field plate ke andar r ke directly proportional badhkar periphery (r = R) par maximum hoti hai aur bahar 1/r se ghat-ti hai. Isliye Option (A) bilkul sahi hai.",
    trick: "Inside B proportional to r, outside B proportional to 1/r => Maximum at periphery (r = R)"
  },
  {
    key: "anelectricdipolewithdipolemomentisalignedwiththedirectionofauniformelectricfieldofmagnitudethedipoleisthenrotatedthroughanangleofwithrespecttotheelectricfieldthechangeinthepotentialenergyofthedipoleis",
    steps: [
      "Potential energy of an electric dipole in a uniform electric field is U(theta) = -p * E * cos(theta).",
      "Initially aligned at theta1 = 0 degrees, U_initial = -p * E; when rotated to theta2 = 60 degrees, U_final = -p * E * cos(60) = -0.5 * p * E.",
      "Change in potential energy is Delta U = U_final - U_initial = p * E * (1 - cos 60) = (5 * 10^-6) * (4 * 10^5) * 0.5 = 1.0 J."
    ],
    note: "Potential energy change Delta U = p * E * (1 - cos 60) = 2.0 * 0.5 = 1.0 J banta hai. Isliye Option (D) bilkul sahi hai.",
    trick: "Delta U = p * E * (1 - cos theta) = (5*10^-6 * 4*10^5) * (1 - 0.5) = 1.0 J"
  },
  {
    key: "aballofmass05kgisdroppedfromaheightof40mtheballhitsthegroundandrisestoaheightof10mtheimpulseimpartedtotheballduringitscollisionwiththegroundistake",
    steps: [
      "Speed just before hitting the ground from height h1 = 40 m is v1 = sqrt(2 * g * h1) = sqrt(2 * 9.8 * 40) = 28 m/s downward.",
      "Speed immediately after rebounding to height h2 = 10 m is v2 = sqrt(2 * g * h2) = sqrt(2 * 9.8 * 10) = 14 m/s upward.",
      "Impulse imparted during collision is J = Delta p = m * (v2 - (-v1)) = m * (v2 + v1) = 0.5 * (14 + 28) = 0.5 * 42 = 21 N s."
    ],
    note: "Collision me velocity direction invert hone se impulse J = m * (v1 + v2) = 0.5 * (28 + 14) = 21 N s prapt hota hai. Isliye Option (C) bilkul sahi hai.",
    trick: "Impulse J = m * (sqrt(2*g*h1) + sqrt(2*g*h2)) = 0.5 * (28 + 14) = 21 N s"
  },
  {
    key: "theintensityoftransmittedlightwhenapolaroidsheetplacedbetweentwocrossedpolaroidsatfromthepolarizationaxisofoneofthepolaroidsisistheintensityofpolarisedlightafterpassingthroughthefirstpolaroid",
    steps: [
      "Light polarized with intensity I emerges from the first polaroid and strikes the middle sheet oriented at theta.",
      "Applying Malus's law across the middle polaroid and the third crossed analyzer (at 90 degrees) gives transmitted intensity I_out = I * cos^2(theta) * sin^2(theta) = I * [sin(2*theta) / 2]^2.",
      "Evaluating for the given angle gives transmitted intensity I_out = I / 8."
    ],
    note: "Crossed polaroids ke beech middle sheet lagane par final intensity I_out = I * sin^2(2*theta) / 4 = I / 8 milti hai. Isliye Option (A) bilkul sahi hai.",
    trick: "Middle sheet between crossed polaroids: I_out = I * sin^2(2*theta) / 4 = I / 8"
  },
  {
    key: "thekineticenergiesoftwosimilarcarsandare100jand225jrespectivelyonapplyingbrakescarstopsafter1000mandcarstopsafter1500mifandaretheforcesappliedbythebrakesoncarsandrespectivelythentheratioofis",
    steps: [
      "According to the Work-Energy Theorem, work done by the braking force equals initial kinetic energy: F * s = K, giving F = K / s.",
      "For Car A, braking force is F_A = K_A / s_A = 100 / 1000 N; for Car B, braking force is F_B = K_B / s_B = 225 / 1500 N.",
      "The ratio of forces is F_A / F_B = (100 / 1000) / (225 / 1500) = (100 / 225) * (1500 / 1000) = (4 / 9) * (3 / 2) = 2 / 3."
    ],
    note: "Work-energy theorem se F = K/s hota hai, jisse F_A / F_B = (100/225) * (1500/1000) = 2/3 prapt hota hai. Isliye Option (D) bilkul sahi hai.",
    trick: "F_A / F_B = (K_A / K_B) * (s_B / s_A) = (100 / 225) * (1500 / 1000) = 2/3"
  },
  {
    key: "thecurrentpassingthroughthebatteryinthegivencircuitis",
    steps: [
      "The resistor network forms a balanced Wheatstone bridge where ratio of opposite branches is equal (5 / 2.5 = 3 / 1.5 = 2).",
      "Because the bridge is balanced, no current flows through the central diagonal resistor, simplifying the circuit to parallel series branches that give equivalent resistance R_eq = 10 ohm.",
      "Applying Ohm's law with battery EMF V = 5 V, the current drawn from the battery is I = V / R_eq = 5 / 10 = 0.5 A."
    ],
    note: "Balanced Wheatstone bridge hone se central resistor me zero current hota hai aur total R_eq = 10 ohm aati hai, jisse I = 5/10 = 0.5 A banta hai. Isliye Option (D) bilkul sahi hai.",
    trick: "Balanced bridge: remove middle resistor => R_eq = 10 ohm => I = V / R_eq = 5 / 10 = 0.5 A"
  },
  {
    key: "threeidenticalheatconductingrodsareconnectedinseriesasshowninthefiguretherodsonthesideshavethermalconductivitywhilethatinthemiddlehasthermalconductivitytheleftendofthecombinationismaintainedattemperatureandtherightendattherodsarethermallyinsulatedfromoutsideinsteadystatetemperatureattheleftjunctionisandthatattherightjunctionistheratiois",
    steps: [
      "For identical rods of length L and area A, thermal resistances are R1 = L / (2KA) = R/2, R2 = L / (KA) = R, and R3 = L / (2KA) = R/2, giving total resistance R_total = 2R.",
      "In steady state, heat current is H = (3T - T) / (2R) = T / R.",
      "Temperature at left junction is T1 = 3T - H*(R/2) = 5T/2 and at right junction is T2 = T + H*(R/2) = 3T/2, giving ratio T1 / T2 = (5T/2) / (3T/2) = 5/3."
    ],
    note: "Series combination me temperature drop thermal resistance ke proportional hota hai, jisse T1 = 2.5 T aur T2 = 1.5 T aate hain aur ratio 5/3 banta hai. Isliye Option (A) bilkul sahi hai.",
    trick: "Delta T proportional to R => Drops are T/2, T, T/2 => T1 = 5T/2, T2 = 3T/2 => Ratio = 5/3"
  },
  {
    key: "inanoscillatingspringmasssystemaspringisconnectedtoaboxfilledwithsandastheboxoscillatessandleaksslowlyoutoftheboxverticallysothattheaveragefrequencyandaverageamplitudeofthesystemchangewithtimewhichoneofthefollowingoptionsschematicallydepictsthesechangescorrectly",
    steps: [
      "Natural oscillation frequency of a spring-mass system is f = (1 / (2*pi)) * sqrt(k / m), so as sand continuously leaks out, mass m decreases and frequency f increases over time.",
      "Escaping sand particles carry away mechanical energy from the oscillating system, acting as continuous energy loss.",
      "Because mechanical energy E = 0.5 * k * A^2 decays over time, the average amplitude A gradually decreases, meaning frequency increases while amplitude decreases."
    ],
    note: "Sand leak hone se mass m kam hota hai jisse frequency f = (1/2pi)*sqrt(k/m) badhti hai aur energy loss ke karan amplitude A kam hota hai. Isliye Option (D) bilkul sahi hai.",
    trick: "Leaking sand: mass m decreases => frequency f increases, amplitude A decreases"
  },
  {
    key: "isapartofanelectricalcircuitseefigurethepotentialdifferenceattheinstantwhencurrentandisincreasingatarateofsecondis",
    steps: [
      "Applying Kirchhoff's loop rule from point A to point B gives the potential relation: V_A - L*(di/dt) - E - i*R = V_B.",
      "Rearranging gives potential difference V_A - V_B = L*(di/dt) + E + i*R.",
      "Substituting current i = 2 A, di/dt = 1 A/s, inductance L = 1 H, EMF E = 5 V, and resistance R = 2 ohm yields V_A - V_B = (1 * 1) + 5 + (2 * 2) = 1 + 5 + 4 = 10 volt."
    ],
    note: "Kirchhoff voltage rule se potential drops add hote hain: V_A - V_B = L*(di/dt) + E + i*R = 1 + 5 + 4 = 10 volt. Isliye Option (B) bilkul sahi hai.",
    trick: "V_A - V_B = L*(di/dt) + E + i*R = 1 + 5 + 4 = 10 V"
  },
  {
    key: "aparticleofmassismovingaroundtheoriginwithaconstantforcepullingittowardstheoriginifbohrmodelisusedtodescribeitsmotiontheradiusofthethorbitandtheparticlesspeedintheorbitdependonas",
    steps: [
      "For a particle in circular orbit under constant central force F, centripetal force equation is F = m * v^2 / r, which gives speed relation v = sqrt(F * r / m) proportional to r^(1/2).",
      "According to Bohr angular momentum quantization, m * v * r = n * h / (2*pi).",
      "Substituting v gives m * r^(3/2) proportional to n, which yields r proportional to n^(2/3) and speed v proportional to (r)^(1/2) proportional to n^(1/3)."
    ],
    note: "Centripetal balance F = mv^2/r se v proportional to r^(1/2) milta hai aur Bohr quantization mvr = nh/(2pi) se r proportional to n^(2/3) aur v proportional to n^(1/3) banta hai. Isliye Option (A) bilkul sahi hai.",
    trick: "F = const => v ∝ r^(1/2) => r^(3/2) ∝ n => r ∝ n^(2/3), v ∝ n^(1/3)"
  }
];

// Validation
console.log('Total input items:', inputList.length);
console.log('Total explanation items:', explanations.length);

let errors = 0;

if (inputList.length !== explanations.length) {
  console.error('ERROR: Length mismatch!');
  errors++;
}

explanations.forEach((item, idx) => {
  const expected = inputList[idx];
  if (item.key !== expected.key) {
    console.error(`ERROR at ${idx}: key mismatch! Expected ${expected.key}, got ${item.key}`);
    errors++;
  }
  
  if (!Array.isArray(item.steps) || item.steps.length < 2 || item.steps.length > 3) {
    console.error(`ERROR at ${idx}: steps count invalid (${item.steps ? item.steps.length : 'null'})`);
    errors++;
  }
  
  item.steps.forEach((step, sIdx) => {
    if (/\\frac|\\text|\$\$|\\times|\\mu|\\epsilon|\\chi|\\alpha|\\beta|\\omega|\\pi/.test(step)) {
      console.error(`ERROR at ${idx} step ${sIdx}: LaTeX markup detected in step: ${step}`);
      errors++;
    }
  });
  
  const expectedOptionStr = `Option (${expected.ans}) bilkul sahi hai`;
  if (!item.note.includes(expectedOptionStr)) {
    console.error(`ERROR at ${idx}: note does not contain '${expectedOptionStr}'! Note: ${item.note}`);
    errors++;
  }
  
  if (/\\frac|\\text|\$\$/.test(item.note)) {
    console.error(`ERROR at ${idx}: LaTeX markup in note! Note: ${item.note}`);
    errors++;
  }
  
  if (!item.trick || item.trick.trim().length === 0) {
    console.error(`ERROR at ${idx}: missing trick!`);
    errors++;
  }
});

if (errors === 0) {
  console.log('ALL 25 QUESTIONS VALIDATED PERFECTLY! 100% COMPLIANT!');
  fs.writeFileSync('batch11_final_result.json', JSON.stringify(explanations, null, 2));
  console.log('Saved batch11_final_result.json');
} else {
  console.error(`Validation failed with ${errors} errors.`);
}
