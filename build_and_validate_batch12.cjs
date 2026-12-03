const fs = require('fs');

const inputList = [
  {"key": "insomeappropriateunitstimeandpositionrelationofamovingparticleisgivenbytheaccelerationoftheparticleis", "id": "paper-2025-NEET_2025_Question_Paper_with_Answer_Key_pdf-q146", "paper": "paper-2025-NEET_2025_Question_Paper_with_Answer_Key_pdf.json", "ans": "D"},
  {"key": "amodelforquantizedmotionofanelectroninauniformmagneticfieldstatesthatthefluxpassingthroughtheorbitoftheelectroniswhereisanintegerisplancksconstantandisthemagnitudeofelectronschargeaccordingtothemodelthemagneticmomentofanelectroninitslowestenergystatewillbeisthemassoftheelectron", "id": "paper-2025-NEET_2025_Question_Paper_with_Answer_Key_pdf-q147", "paper": "paper-2025-NEET_2025_Question_Paper_with_Answer_Key_pdf.json", "ans": "D"},
  {"key": "amicroscopehasanobjectiveoffocallength2cmeyepieceoffocallength4cmandthetubelengthof40cmifthedistanceofdistinctvisionofeyeis25cmthemagnificationinthemicroscopeis", "id": "paper-2025-NEET_2025_Question_Paper_with_Answer_Key_pdf-q148", "paper": "paper-2025-NEET_2025_Question_Paper_with_Answer_Key_pdf.json", "ans": "D"},
  {"key": "therearetwoinclinedsurfacesofequallengthandsameangleofinclinationwiththehorizontaloneofthemisroughandtheotherisperfectlysmoothagivenbodytakes2timesasmuchtimetoslidedownonroughsurfacethanonthesmoothsurfacethecoefficientofkineticfrictionbetweentheobjectandtheroughsurfaceiscloseto", "id": "paper-2025-NEET_2025_Question_Paper_with_Answer_Key_pdf-q149", "paper": "paper-2025-NEET_2025_Question_Paper_with_Answer_Key_pdf.json", "ans": "B"},
  {"key": "afullwaverectifiercircuitwithdiodesandisshowninthefigureifinputsupplyvoltageinvoltthenat", "id": "paper-2025-NEET_2025_Question_Paper_with_Answer_Key_pdf-q150", "paper": "paper-2025-NEET_2025_Question_Paper_with_Answer_Key_pdf.json", "ans": "D"},
  {"key": "twoidenticalchargedconductingspheresandhavetheircentresseparatedbyacertaindistancechargeoneachsphereisandtheforceofrepulsionbetweenthemisathirdidenticalunchargedconductingsphereisbroughtincontactwithspherefirstandthenwithandfinallyremovedfrombothnewforceofrepulsionbetweenspheresandradiiofandarenegligiblecomparedtothedistanceofseparationsothatforcalculatingforcebetweenthemtheycanbeconsideredaspointchargesisbestgivenas", "id": "paper-2025-NEET_2025_Question_Paper_with_Answer_Key_pdf-q152", "paper": "paper-2025-NEET_2025_Question_Paper_with_Answer_Key_pdf.json", "ans": "B"},
  {"key": "whichofthefollowingoptionsrepresentthevariationofphotoelectriccurrentwithpropertyoflightshownonthexaxis", "id": "paper-2025-NEET_2025_Question_Paper_with_Answer_Key_pdf-q157", "paper": "paper-2025-NEET_2025_Question_Paper_with_Answer_Key_pdf.json", "ans": "C"},
  {"key": "twoidenticalpointmassesandsuspendedfromtwoseparatemasslessspringsofspringconstantsandrespectivelyoscillateverticallyiftheirmaximumspeedsarethesametheratiooftheamplitudeofmasstotheamplitudeofmassis", "id": "paper-2025-NEET_2025_Question_Paper_with_Answer_Key_pdf-q159", "paper": "paper-2025-NEET_2025_Question_Paper_with_Answer_Key_pdf.json", "ans": "B"},
  {"key": "twogasesandarefilledatthesamepressureinseparatecylinderswithmovablepistonsofradiusandrespectivelyonsupplyinganequalamountofheattoboththesystemsreversiblyunderconstantpressurethepistonsofgasandaredisplacedby16cmand9cmrespectivelyifthechangeintheirinternalenergyisthesamethentheratioisequalto", "id": "paper-2025-NEET_2025_Question_Paper_with_Answer_Key_pdf-q163", "paper": "paper-2025-NEET_2025_Question_Paper_with_Answer_Key_pdf.json", "ans": "D"},
  {"key": "theradiusofmartianorbitaroundthesunisabout4timestheradiusoftheorbitofmercurythemartianyearis687earthdaysthenwhichofthefollowingisthelengthof1yearonmercury", "id": "paper-2025-NEET_2025_Question_Paper_with_Answer_Key_pdf-q168", "paper": "paper-2025-NEET_2025_Question_Paper_with_Answer_Key_pdf.json", "ans": "C"},
  {"key": "aphotonandanelectronmasshavethesameenergytheratiophotonelectronoftheirdebrogliewavelengthsisisthespeedoflight", "id": "paper-2025-NEET_2025_Question_Paper_with_Answer_Key_pdf-q170", "paper": "paper-2025-NEET_2025_Question_Paper_with_Answer_Key_pdf.json", "ans": "A"},
  {"key": "considerawatertankshowninthefigureithasonewallatandcanbetakentobeverywideinthedirectionwhenfilledwithaliquidofsurfacetensionanddensitytheliquidsurfacemakesanglewiththeaxisatifistheheightofthesurfacethentheequationforistakeistheaccelerationduetogravity", "id": "paper-2025-NEET_2025_Question_Paper_with_Answer_Key_pdf-q180", "paper": "paper-2025-NEET_2025_Question_Paper_with_Answer_Key_pdf.json", "ans": "D"},
  {"key": "thespeedoflightinvacuumistakenasunityiflighttakes6min40storeachtheearthfromthesunthedistancebetweenthesunandtheearthinnewunitis", "id": "paper-2026-NEET_2026_Question_Paper_with_Answer_Key_pdf-q136", "paper": "paper-2026-NEET_2026_Question_Paper_with_Answer_Key_pdf.json", "ans": "D"},
  {"key": "matchlistiwithlistiilistilistiiayoungsmodulusibcompressibilityiicbulkmodulusiiidpoissonsratioivchoosethecorrectanswerfromtheoptionsgivenbelow", "id": "paper-2026-NEET_2026_Question_Paper_with_Answer_Key_pdf-q137", "paper": "paper-2026-NEET_2026_Question_Paper_with_Answer_Key_pdf.json", "ans": "D"},
  {"key": "thecurrentinthecircuitshownbelowisalldiodesareidealandidentical", "id": "paper-2026-NEET_2026_Question_Paper_with_Answer_Key_pdf-q138", "paper": "paper-2026-NEET_2026_Question_Paper_with_Answer_Key_pdf.json", "ans": "D"},
  {"key": "theangularspeedofaflywheelisincreasedfrom600rpmto1200rpmin10sthenumberofrevolutionscompletedbytheflywheelduringthistimeis", "id": "paper-2026-NEET_2026_Question_Paper_with_Answer_Key_pdf-q139", "paper": "paper-2026-NEET_2026_Question_Paper_with_Answer_Key_pdf.json", "ans": "C"},
  {"key": "forasimplependulumhavingtimeperiodthevariationofkineticenergykewithtimeisrepresentedby", "id": "paper-2026-NEET_2026_Question_Paper_with_Answer_Key_pdf-q140", "paper": "paper-2026-NEET_2026_Question_Paper_with_Answer_Key_pdf.json", "ans": "C"},
  {"key": "aresistorisconnectedtoabatteryof12vemfandinternalresistanceifthecurrentinthecircuitis06atheterminalvoltageofthebatteryis", "id": "paper-2026-NEET_2026_Question_Paper_with_Answer_Key_pdf-q141", "paper": "paper-2026-NEET_2026_Question_Paper_with_Answer_Key_pdf.json", "ans": "D"},
  {"key": "aflaskcontainsargonandchlorineintheratioofbymassthetemperatureofthemixtureistheratioofrootmeansquarespeedofthemoleculesofthetwogasesisatomicmassofargonandmolecularmassofchlorine", "id": "paper-2026-NEET_2026_Question_Paper_with_Answer_Key_pdf-q142", "paper": "paper-2026-NEET_2026_Question_Paper_with_Answer_Key_pdf.json", "ans": "A"},
  {"key": "arayofmonochromaticlightispassingthroughanequilateralprismasshowninthefiguretherefractedrayisparalleltoitsbaseandtheangleofincidenceisthentheangleofdeviationis", "id": "paper-2026-NEET_2026_Question_Paper_with_Answer_Key_pdf-q143", "paper": "paper-2026-NEET_2026_Question_Paper_with_Answer_Key_pdf.json", "ans": "C"},
  {"key": "matchlistiwithlistiilistilistiiaidebrogliewavelengthbdiffractionandinterferenceiiparticlenatureoflightciiiwavenatureoflightdcomptoneffectivenergyofphoton", "id": "paper-2026-NEET_2026_Question_Paper_with_Answer_Key_pdf-q144", "paper": "paper-2026-NEET_2026_Question_Paper_with_Answer_Key_pdf.json", "ans": "D"},
  {"key": "inthefirstexcitedstateofhydrogenatomtheenergyofitselectronis34evtheradialdistanceoftheelectronfromthehydrogennucleusinthiscaseisapproximatelytakeand", "id": "paper-2026-NEET_2026_Question_Paper_with_Answer_Key_pdf-q145", "paper": "paper-2026-NEET_2026_Question_Paper_with_Answer_Key_pdf.json", "ans": "C"},
  {"key": "aboxofmass15kgiskeptonthefloorofastationarytrolleythecoefficientofstaticfrictionbetweentheboxandthetrolleyis012keepingtheboxinstationarystateoverthetrolleythemaximumaccelerationwithwhichthetrolleycanbemovedhorizontallyinis", "id": "paper-2026-NEET_2026_Question_Paper_with_Answer_Key_pdf-q146", "paper": "paper-2026-NEET_2026_Question_Paper_with_Answer_Key_pdf.json", "ans": "D"},
  {"key": "fivecapacitorsofcapacitancesandareconnectedasshownalongwithabatteryof50vtheequivalentcapacitanceandthechargesoneachcapacitorrespectivelyare", "id": "paper-2026-NEET_2026_Question_Paper_with_Answer_Key_pdf-q147", "paper": "paper-2026-NEET_2026_Question_Paper_with_Answer_Key_pdf.json", "ans": "B"},
  {"key": "theamountofworkdonetoraiseamassfromthesurfaceoftheearthtoaheightequaltotheradiusoftheearthwillbe", "id": "paper-2026-NEET_2026_Question_Paper_with_Answer_Key_pdf-q148", "paper": "paper-2026-NEET_2026_Question_Paper_with_Answer_Key_pdf.json", "ans": "D"}
];

const explanations = [
  {
    key: "insomeappropriateunitstimeandpositionrelationofamovingparticleisgivenbytheaccelerationoftheparticleis",
    steps: [
      "Differentiating the given position-time relation t = alpha*x^2 + beta*x with respect to time gives dt/dt = 1 = (2*alpha*x + beta)*(dx/dt) = (2*alpha*x + beta)*v.",
      "The velocity is v = (2*alpha*x + beta)^(-1).",
      "Differentiating velocity with respect to time gives acceleration a = dv/dt = -1*(2*alpha*x + beta)^(-2) * 2*alpha*(dx/dt) = -2*alpha*v^2 * v = -2*alpha*v^3."
    ],
    note: "Position relation t = alpha*x^2 + beta*x ko differentiate karke velocity v nikalte hain, fir a = dv/dt = -2*alpha*v^3 milta hai. Isliye Option (D) bilkul sahi hai.",
    trick: "t = alpha*x^2 + beta*x => v = 1/(2*alpha*x + beta) aur a = -2*alpha*v^3"
  },
  {
    key: "amodelforquantizedmotionofanelectroninauniformmagneticfieldstatesthatthefluxpassingthroughtheorbitoftheelectroniswhereisanintegerisplancksconstantandisthemagnitudeofelectronschargeaccordingtothemodelthemagneticmomentofanelectroninitslowestenergystatewillbeisthemassoftheelectron",
    steps: [
      "For an electron orbiting in magnetic field B, orbital time period is T = 2*pi*m / (e*B), giving orbital current I = e / T = e^2*B / (2*pi*m).",
      "The magnetic moment is M = I*A = [e^2 / (2*pi*m)] * (B*A), where the magnetic flux through the orbit is Phi = B*A = n*(h/e).",
      "Substituting flux gives M = [e^2 / (2*pi*m)] * [n*h/e] = n*e*h / (2*pi*m); for the lowest energy state (n = 1), M = e*h / (2*pi*m)."
    ],
    note: "Magnetic moment M = I*A ko flux Phi = n*h/e se relate karne par lowest state (n = 1) ke liye M = e*h / (2*pi*m) milta hai. Isliye Option (D) bilkul sahi hai.",
    trick: "M = (e^2 / 2*pi*m) * Phi = (e^2 / 2*pi*m) * (n*h/e) = n*e*h / (2*pi*m)"
  },
  {
    key: "amicroscopehasanobjectiveoffocallength2cmeyepieceoffocallength4cmandthetubelengthof40cmifthedistanceofdistinctvisionofeyeis25cmthemagnificationinthemicroscopeis",
    steps: [
      "For a compound microscope, the overall magnifying power is given by M = (L / f_o) * (D / f_e).",
      "Substitute tube length L = 40 cm, objective focal length f_o = 2 cm, near point distance D = 25 cm, and eyepiece focal length f_e = 4 cm.",
      "Calculating magnification: M = (40 / 2) * (25 / 4) = 20 * 6.25 = 125."
    ],
    note: "Compound microscope ka standard formula M = (L/f_o) * (D/f_e) lagane par (40/2) * (25/4) = 20 * 6.25 = 125 aata hai. Isliye Option (D) bilkul sahi hai.",
    trick: "Microscope M = (L / f_o) * (D / f_e) = 20 * 6.25 = 125"
  },
  {
    key: "therearetwoinclinedsurfacesofequallengthandsameangleofinclinationwiththehorizontaloneofthemisroughandtheotherisperfectlysmoothagivenbodytakes2timesasmuchtimetoslidedownonroughsurfacethanonthesmoothsurfacethecoefficientofkineticfrictionbetweentheobjectandtheroughsurfaceiscloseto",
    steps: [
      "For an inclined plane of inclination angle theta, acceleration on smooth surface is a_s = g*sin(theta), while on rough surface it is a_r = g*(sin(theta) - mu*cos(theta)).",
      "Since sliding distance s = (1/2)*a*t^2 is equal, time is inversely proportional to sqrt(a), giving a_s / a_r = (t_r / t_s)^2 = 2^2 = 4.",
      "Thus sin(theta) = 4*(sin(theta) - mu*cos(theta)) => mu = (3/4)*tan(theta); for theta = 45° where tan(theta) = 1, mu = 3/4 = 0.75."
    ],
    note: "Rough incline par samay n guna hone par mu = (1 - 1/n^2)*tan(theta) formula lagta hai, yahan n = 2 se mu = (1 - 1/4) = 0.75 milta hai. Isliye Option (B) bilkul sahi hai.",
    trick: "mu = tan(theta) * (1 - 1/n^2) => mu = 1 * (1 - 1/4) = 0.75"
  },
  {
    key: "afullwaverectifiercircuitwithdiodesandisshowninthefigureifinputsupplyvoltageinvoltthenat",
    steps: [
      "Given input AC voltage V_in = 220 sin(100*pi*t), the angular frequency is omega = 100*pi rad/s, giving time period T = 2*pi / omega = 20 ms.",
      "At time t = 15 ms, which lies between T/2 = 10 ms and T = 20 ms, sin(100*pi*0.015) = sin(1.5*pi) = -1, which corresponds to the negative half-cycle.",
      "During the negative half-cycle, the upper secondary terminal is negative making D1 reverse biased, while the lower terminal is positive making D2 forward biased."
    ],
    note: "t = 15 ms par AC cycle negative half-cycle me hoti hai, jisme upper diode D1 reverse biased aur lower diode D2 forward biased hota hai. Isliye Option (D) bilkul sahi hai.",
    trick: "T = 20 ms => t = 15 ms is negative half-cycle => D1 reverse biased, D2 forward biased"
  },
  {
    key: "twoidenticalchargedconductingspheresandhavetheircentresseparatedbyacertaindistancechargeoneachsphereisandtheforceofrepulsionbetweenthemisathirdidenticalunchargedconductingsphereisbroughtincontactwithspherefirstandthenwithandfinallyremovedfrombothnewforceofrepulsionbetweenspheresandradiiofandarenegligiblecomparedtothedistanceofseparationsothatforcalculatingforcebetweenthemtheycanbeconsideredaspointchargesisbestgivenas",
    steps: [
      "Initially, spheres A and B have charge q each, with repulsive electrostatic force F = k*q^2 / r^2.",
      "When uncharged sphere C touches A, charge divides equally so q_A = q_C = q/2; when C then touches B (charge q), total charge q/2 + q = 3q/2 divides equally, leaving q_B = 3q/4.",
      "The new electrostatic force between A and B is F' = k*(q_A * q_B) / r^2 = k*(q/2)*(3q/4) / r^2 = (3/8)*k*q^2 / r^2 = 3F / 8."
    ],
    note: "Sphere C ko pehle A se touch karane par A par q/2 bachta hai, fir B se touch karane par B par 3q/4 ho jata hai, jisse naya force (1/2)*(3/4)*F = 3F/8 ban jata hai. Isliye Option (B) bilkul sahi hai.",
    trick: "q_A = q/2, q_B = 3q/4 => F' = (1/2) * (3/4) * F = 3F/8"
  },
  {
    key: "whichofthefollowingoptionsrepresentthevariationofphotoelectriccurrentwithpropertyoflightshownonthexaxis",
    steps: [
      "According to the laws of photoelectric emission, photoelectric current is directly proportional to the intensity of incident light above threshold frequency, shown correctly by graph A.",
      "Photoelectric current is independent of the frequency of incident radiation (as long as frequency exceeds threshold frequency), making graph C incorrect.",
      "Therefore, only graph A correctly depicts the variation of photoelectric current with the property of light on the x-axis, matching option 'A only'."
    ],
    note: "Photoelectric current sirf light ki intensity ke directly proportional hoti hai aur frequency par depend nahi karti, isliye sirf graph A sahi hai. Isliye Option (C) bilkul sahi hai.",
    trick: "Photoelectric current is proportional to Intensity (Graph A only); independent of frequency"
  },
  {
    key: "twoidenticalpointmassesandsuspendedfromtwoseparatemasslessspringsofspringconstantsandrespectivelyoscillateverticallyiftheirmaximumspeedsarethesametheratiooftheamplitudeofmasstotheamplitudeofmassis",
    steps: [
      "For a point mass m on a spring of constant k, maximum speed in SHM is given by v_max = omega*A = sqrt(k/m)*A.",
      "Given identical masses m_P = m_Q = m and equal maximum speeds v_max,P = v_max,Q, we have sqrt(k1/m)*A_P = sqrt(k2/m)*A_Q.",
      "Rearranging gives the ratio of amplitudes A_Q / A_P = sqrt(k1 / k2)."
    ],
    note: "v_max = omega * A = sqrt(k/m) * A hota hai. Maximum speeds barabar hone se sqrt(k1)*A_P = sqrt(k2)*A_Q, jisse A_Q/A_P = sqrt(k1/k2) milta hai. Isliye Option (B) bilkul sahi hai.",
    trick: "v_max same => A proportional to 1/omega proportional to 1/sqrt(k) => A_Q / A_P = sqrt(k1 / k2)"
  },
  {
    key: "twogasesandarefilledatthesamepressureinseparatecylinderswithmovablepistonsofradiusandrespectivelyonsupplyinganequalamountofheattoboththesystemsreversiblyunderconstantpressurethepistonsofgasandaredisplacedby16cmand9cmrespectivelyifthechangeintheirinternalenergyisthesamethentheratioisequalto",
    steps: [
      "From the first law of thermodynamics, Q = Delta U + W; since heat supplied Q and change in internal energy Delta U are equal for both gases, work done W_A = W_B.",
      "At constant pressure P, work done is W = P*Delta V = P*(pi*r^2 * Delta x), where Delta x is piston displacement.",
      "Equating work done gives P*pi*r_A^2 * (16) = P*pi*r_B^2 * (9), which simplifies to r_A^2 / r_B^2 = 9/16, so r_A / r_B = 3/4."
    ],
    note: "Q aur Delta U same hone se dono ka work W = P*Delta V barabar hoga, jisse r_A^2 * 16 = r_B^2 * 9 aayega aur r_A/r_B = 3/4 banega. Isliye Option (D) bilkul sahi hai.",
    trick: "W same => r_A^2 * Delta x_A = r_B^2 * Delta x_B => r_A / r_B = sqrt(9/16) = 3/4"
  },
  {
    key: "theradiusofmartianorbitaroundthesunisabout4timestheradiusoftheorbitofmercurythemartianyearis687earthdaysthenwhichofthefollowingisthelengthof1yearonmercury",
    steps: [
      "According to Kepler's third law of planetary motion, T^2 is proportional to R^3, so (T_Mercury / T_Mars)^2 = (R_Mercury / R_Mars)^3.",
      "Given R_Mars = 4 * R_Mercury, we get (T_Mercury / T_Mars)^2 = (1/4)^3 = 1/64, which gives T_Mercury / T_Mars = 1/8.",
      "Thus T_Mercury = T_Mars / 8 = 687 / 8 = 85.875 Earth days, which is closest to the official value of 88 earth days."
    ],
    note: "Kepler ke teesre niyam se T_Mercury = T_Mars / (4^(3/2)) = 687 / 8 ≈ 86 days aata hai, jo 88 earth days ke sabse close hai. Isliye Option (C) bilkul sahi hai.",
    trick: "T proportional to R^(3/2) => R ratio 1/4 => T ratio (1/4)^(3/2) = 1/8 => 687/8 ≈ 88 days"
  },
  {
    key: "aphotonandanelectronmasshavethesameenergytheratiophotonelectronoftheirdebrogliewavelengthsisisthespeedoflight",
    steps: [
      "For a photon of energy E, momentum is p = E/c, so de Broglie wavelength is lambda_photon = h / p = h*c / E.",
      "For a non-relativistic electron of mass m and kinetic energy E, momentum is p = sqrt(2*m*E), so lambda_electron = h / sqrt(2*m*E).",
      "The ratio of their wavelengths is lambda_photon / lambda_electron = (h*c / E) / [h / sqrt(2*m*E)] = c * sqrt(2*m / E)."
    ],
    note: "Photon ke liye lambda = hc/E aur electron ke liye lambda = h/sqrt(2mE) hota hai. Dono ka ratio lene par c * sqrt(2m/E) prapt hota hai. Isliye Option (A) bilkul sahi hai.",
    trick: "lambda_ph / lambda_e = (hc/E) / (h/sqrt(2mE)) = c * sqrt(2m/E)"
  },
  {
    key: "considerawatertankshowninthefigureithasonewallatandcanbetakentobeverywideinthedirectionwhenfilledwithaliquidofsurfacetensionanddensitytheliquidsurfacemakesanglewiththeaxisatifistheheightofthesurfacethentheequationforistakeistheaccelerationduetogravity",
    steps: [
      "Across a curved cylindrical liquid surface of surface tension S, excess pressure for small slope is given by Delta P = S / R = S * (d^2y / dx^2).",
      "Hydrostatic pressure difference corresponding to surface height y above the flat liquid level is Delta P = rho * g * y.",
      "Equating surface tension pressure to hydrostatic pressure gives S * (d^2y / dx^2) = rho * g * y, which rearranges to d^2y / dx^2 = (rho*g / S) * y."
    ],
    note: "Curved liquid surface par surface tension ka excess pressure S*(d^2y/dx^2) hydrostatic pressure rho*g*y ke barabar hota hai, jisse d^2y/dx^2 = (rho*g/S)*y banta hai. Isliye Option (D) bilkul sahi hai.",
    trick: "S * (d^2y/dx^2) = rho * g * y => d^2y/dx^2 = (rho*g / S) * y"
  },
  {
    key: "thespeedoflightinvacuumistakenasunityiflighttakes6min40storeachtheearthfromthesunthedistancebetweenthesunandtheearthinnewunitis",
    steps: [
      "Convert the travel time into seconds: t = 6 min 40 s = (6 * 60 + 40) s = 400 s.",
      "In the new unit system, the speed of light in vacuum is taken as unity: c = 1 new unit/s.",
      "Distance between the Sun and Earth is d = c * t = 1 new unit/s * 400 s = 400 new units."
    ],
    note: "Time 6 min 40 s = 400 seconds hota hai, aur c = 1 unit/s lene par distance d = c * t = 400 new units aati hai. Isliye Option (D) bilkul sahi hai.",
    trick: "d = c * t = 1 * (6*60 + 40) = 400 new units"
  },
  {
    key: "matchlistiwithlistiilistilistiiayoungsmodulusibcompressibilityiicbulkmodulusiiidpoissonsratioivchoosethecorrectanswerfromtheoptionsgivenbelow",
    steps: [
      "Young's modulus is longitudinal stress over longitudinal strain: Y = (F*L) / (A*Delta L), matching A to II.",
      "Compressibility is the reciprocal of bulk modulus: k = -(1/Delta P) * (Delta V / V), matching B to III; Bulk modulus is B = -P * (V / Delta V), matching C to IV.",
      "Poisson's ratio is lateral strain over longitudinal strain: sigma = (Delta d / Delta L) * (L / d), matching D to I, yielding A-II, B-III, C-IV, D-I."
    ],
    note: "Young's modulus (II), Compressibility (III), Bulk modulus (IV), aur Poisson's ratio (I) ko match karne par A-II, B-III, C-IV, D-I banta hai. Isliye Option (D) bilkul sahi hai.",
    trick: "Y = FL/(A*Delta L) [II] | k = -(1/dP)*(dV/V) [III] | B = -P*(V/dV) [IV] | sigma = (Delta d/d)/(Delta L/L) [I]"
  },
  {
    key: "thecurrentinthecircuitshownbelowisalldiodesareidealandidentical",
    steps: [
      "With the 10 V battery positive terminal on the left, the top branch (4 ohm resistor and right-pointing diode) and the third branch (right-pointing diode and 2 ohm resistor) are forward biased.",
      "The second branch (3 ohm) and fourth branch (5 ohm) have left-pointing diodes which are reverse biased and act as open circuits carrying zero current.",
      "The total current drawn from the battery is I = 10/4 + 10/2 = 2.5 A + 5 A = 7.5 A = 15/2 A."
    ],
    note: "Positive terminal left me hone se sirf right-pointing diodes forward bias hote hain (4 ohm aur 2 ohm branches), jisse total current I = 10/4 + 10/2 = 15/2 A banta hai. Isliye Option (D) bilkul sahi hai.",
    trick: "Forward biased branches: 4 ohm and 2 ohm in parallel => I = 10/4 + 10/2 = 2.5 + 5 = 15/2 A"
  },
  {
    key: "theangularspeedofaflywheelisincreasedfrom600rpmto1200rpmin10sthenumberofrevolutionscompletedbytheflywheelduringthistimeis",
    steps: [
      "Convert rotational speeds into revolutions per second: n1 = 600 / 60 = 10 rev/s and n2 = 1200 / 60 = 20 rev/s.",
      "Under constant angular acceleration, average rotational speed is n_avg = (n1 + n2) / 2 = (10 + 20) / 2 = 15 rev/s.",
      "Total number of revolutions completed in t = 10 s is N = n_avg * t = 15 rev/s * 10 s = 150 revolutions."
    ],
    note: "Average speed n_avg = (10 + 20)/2 = 15 rev/s hoti hai, isliye 10 second me kul revolutions N = 15 * 10 = 150 honge. Isliye Option (C) bilkul sahi hai.",
    trick: "N = [(n1 + n2) / 2] * t = [(10 + 20) / 2] * 10 = 15 * 10 = 150 revolutions"
  },
  {
    key: "forasimplependulumhavingtimeperiodthevariationofkineticenergykewithtimeisrepresentedby",
    steps: [
      "For a simple pendulum oscillating with angular frequency omega = 2*pi/T, velocity varies as v(t) = v_0 * cos(omega*t).",
      "Kinetic energy is K.E. = (1/2)*m*v^2 = (1/2)*m*v_0^2 * cos^2(omega*t) = (1/4)*m*v_0^2 * [1 + cos(2*omega*t)].",
      "Because kinetic energy is proportional to cos^2(omega*t), it is always non-negative and repeats with time period T/2, matching graph C."
    ],
    note: "Kinetic energy hamesha positive (>= 0) hoti hai aur iska time period pendulum ke period T ka aadha (T/2) hota hai, jo graph C me dikhaya gaya hai. Isliye Option (C) bilkul sahi hai.",
    trick: "K.E. in SHM >= 0 always, and frequency is 2f (period is T/2)"
  },
  {
    key: "aresistorisconnectedtoabatteryof12vemfandinternalresistanceifthecurrentinthecircuitis06atheterminalvoltageofthebatteryis",
    steps: [
      "The battery is discharging with emf E = 12 V and internal resistance r = 2 ohm with circuit current I = 0.6 A.",
      "The internal voltage drop across the internal resistance is V_int = I*r = 0.6 A * 2 ohm = 1.2 V.",
      "Terminal voltage across the battery is V = E - I*r = 12 V - 1.2 V = 10.8 V."
    ],
    note: "Discharging battery ka terminal voltage V = E - I*r formula se 12 - (0.6 * 2) = 12 - 1.2 = 10.8 V aata hai. Isliye Option (D) bilkul sahi hai.",
    trick: "V = E - I*r = 12 - (0.6 * 2) = 10.8 V"
  },
  {
    key: "aflaskcontainsargonandchlorineintheratioofbymassthetemperatureofthemixtureistheratioofrootmeansquarespeedofthemoleculesofthetwogasesisatomicmassofargonandmolecularmassofchlorine",
    steps: [
      "The root mean square speed of gas molecules at absolute temperature T is given by v_rms = sqrt(3*R*T / M).",
      "At thermal equilibrium (same temperature T), v_rms is independent of mass ratio and depends only inversely on the square root of molar mass: v_rms is proportional to 1 / sqrt(M).",
      "Therefore, v_rms(Ar) / v_rms(Cl2) = sqrt(M_Cl2 / M_Ar) = sqrt(70.0 / 40.0) = sqrt(7/4) = sqrt(7) / 2."
    ],
    note: "Same temperature par v_rms sirf molar mass ke square root ke inversely proportional hota hai, jisse v_rms(Ar)/v_rms(Cl2) = sqrt(70/40) = sqrt(7)/2 aata hai. Isliye Option (A) bilkul sahi hai.",
    trick: "v_rms proportional to 1/sqrt(M) => ratio = sqrt(70/40) = sqrt(7)/2"
  },
  {
    key: "arayofmonochromaticlightispassingthroughanequilateralprismasshowninthefiguretherefractedrayisparalleltoitsbaseandtheangleofincidenceisthentheangleofdeviationis",
    steps: [
      "For an equilateral prism, the angle of the prism is A = 60°.",
      "When the refracted ray inside the equilateral prism is parallel to its base, the prism is in the condition of minimum deviation where angle of emergence equals angle of incidence: e = i = 50°.",
      "The angle of deviation is delta = i + e - A = 50° + 50° - 60° = 100° - 60° = 40°."
    ],
    note: "Equilateral prism me base ke parallel ray hone par minimum deviation hota hai jahan i = e = 50° hota hai, isliye delta = 2*i - A = 100° - 60° = 40° milta hai. Isliye Option (C) bilkul sahi hai.",
    trick: "Ray parallel to base => delta = 2*i - A = 2*(50°) - 60° = 40°"
  },
  {
    key: "matchlistiwithlistiilistilistiiaidebrogliewavelengthbdiffractionandinterferenceiiparticlenatureoflightciiiwavenatureoflightdcomptoneffectivenergyofphoton",
    steps: [
      "Planck's relation E = h*nu represents the energy of a photon, matching A to IV.",
      "Diffraction and interference phenomena prove the wave nature of light, matching B to III; de Broglie wavelength relation lambda = h/p matches C to I.",
      "Compton effect (scattering of photons by electrons) confirms the particle nature of light, matching D to II, giving A-IV, B-III, C-I, D-II."
    ],
    note: "E=h*nu photon energy (IV), diffraction wave nature (III), lambda=h/p de Broglie (I), aur Compton effect particle nature (II) ko match karta hai. Isliye Option (D) bilkul sahi hai.",
    trick: "E=h*nu [IV] | Diffraction [III] | lambda=h/p [I] | Compton [II] => A-IV, B-III, C-I, D-II"
  },
  {
    key: "inthefirstexcitedstateofhydrogenatomtheenergyofitselectronis34evtheradialdistanceoftheelectronfromthehydrogennucleusinthiscaseisapproximatelytakeand",
    steps: [
      "For a hydrogen atom, the first excited state corresponds to principal quantum number n = 2 (ground state is n = 1).",
      "The radius of the n-th Bohr orbit is r_n = r_1 * n^2, where first Bohr radius is r_1 ≈ 0.529 * 10^(-10) m.",
      "For n = 2, the radial distance is r_2 = 0.529 * 10^(-10) m * 2^2 = 0.529 * 4 * 10^(-10) m ≈ 2.12 * 10^(-10) m ≈ 2.1 * 10^(-10) m."
    ],
    note: "First excited state ka matlab n = 2 hota hai, aur Bohr orbit radius r = r_1 * n^2 = 0.53 * 4 * 10^(-10) ≈ 2.1 * 10^(-10) m aata hai. Isliye Option (C) bilkul sahi hai.",
    trick: "First excited state => n = 2 => r = 0.53 * 10^(-10) * 2^2 ≈ 2.1 * 10^(-10) m"
  },
  {
    key: "aboxofmass15kgiskeptonthefloorofastationarytrolleythecoefficientofstaticfrictionbetweentheboxandthetrolleyis012keepingtheboxinstationarystateoverthetrolleythemaximumaccelerationwithwhichthetrolleycanbemovedhorizontallyinis",
    steps: [
      "To keep the box stationary relative to the trolley, the horizontal accelerating force is provided entirely by static friction: f_s = m*a.",
      "The maximum static friction available is f_s,max = mu_s * N = mu_s * m * g.",
      "Equating forces gives m*a_max = mu_s * m * g, so maximum horizontal acceleration is a_max = mu_s * g = 0.12 * 10 m/s^2 = 1.2 m/s^2."
    ],
    note: "Trolley par box bina phisle chale iske liye maximum acceleration a_max = mu_s * g = 0.12 * 10 = 1.2 m/s^2 hota hai. Isliye Option (D) bilkul sahi hai.",
    trick: "a_max = mu_s * g = 0.12 * 10 = 1.2 m/s^2"
  },
  {
    key: "fivecapacitorsofcapacitancesandareconnectedasshownalongwithabatteryof50vtheequivalentcapacitanceandthechargesoneachcapacitorrespectivelyare",
    steps: [
      "Four capacitors C1 = C2 = C3 = C4 = 10 muF are connected in series; their equivalent capacitance is C_series = 10 / 4 = 2.5 muF.",
      "This series branch is in parallel with capacitor C5 = 2.5 muF across the 50 V battery, giving total equivalent capacitance C_eq = 2.5 muF + 2.5 muF = 5 muF.",
      "Charge on C5 is Q5 = C5 * V = 2.5 muF * 50 V = 125 muC; since C1 through C4 are in series across 50 V, each carries charge Q = C_series * V = 2.5 muF * 50 V = 125 muC, so charge is 125 muC on all capacitors."
    ],
    note: "Network me series branch 2.5 muF aur parallel C5 = 2.5 muF milkar C_eq = 5 muF banate hain, aur har capacitor par charge Q = 125 muC aata hai. Isliye Option (B) bilkul sahi hai.",
    trick: "C_series = 10/4 = 2.5 muF | C_eq = 2.5 + 2.5 = 5 muF | Charge on each = 2.5 * 50 = 125 muC"
  },
  {
    key: "theamountofworkdonetoraiseamassfromthesurfaceoftheearthtoaheightequaltotheradiusoftheearthwillbe",
    steps: [
      "Gravitational potential energy of mass m at Earth's surface (r1 = R) is U_i = -G*M*m / R.",
      "At height h = R above the surface, distance from Earth's center is r2 = R + R = 2R, so U_f = -G*M*m / (2R).",
      "Work done against gravity is W = U_f - U_i = -G*M*m / (2R) - (-G*M*m / R) = G*M*m / (2R); using g = G*M / R^2, W = (g*R^2)*m / (2R) = 1/2 * m*g*R = mg*(R/2)."
    ],
    note: "Height h = R par gravitational potential energy ka difference W = Delta U = GMm/(2R) hota hai, jo g = GM/R^2 rakhne par mg*(R/2) ban jata hai. Isliye Option (D) bilkul sahi hai.",
    trick: "W = Delta U = [m*g*h] / [1 + h/R] => h = R par W = m*g*R / (1 + 1) = 1/2 * m*g*R"
  }
];

// Validation
console.log('Total input questions:', inputList.length);
console.log('Total explanations:', explanations.length);

if (inputList.length !== explanations.length) {
  console.error('ERROR: Length mismatch!');
  process.exit(1);
}

let errors = 0;
explanations.forEach((exp, i) => {
  const inp = inputList[i];
  if (exp.key !== inp.key) {
    console.error(`[Q${i+1}] Key mismatch: expected "${inp.key}", got "${exp.key}"`);
    errors++;
  }
  if (!exp.steps || !Array.isArray(exp.steps) || exp.steps.length < 2 || exp.steps.length > 3) {
    console.error(`[Q${i+1}] Steps must be 2 to 3 items, got ${exp.steps ? exp.steps.length : 'none'}`);
    errors++;
  }
  // Check for LaTeX markup
  const latexRegex = /(\\frac|\\text|\$\$|\\sqrt|\\alpha|\\beta|\\mu|\\theta|\\times|\\approx)/;
  exp.steps.forEach((s, sIdx) => {
    if (latexRegex.test(s)) {
      console.error(`[Q${i+1}] LaTeX found in step ${sIdx+1}: ${s}`);
      errors++;
    }
  });

  const expectedOptionStr = `Option (${inp.ans}) bilkul sahi hai`;
  if (!exp.note || !exp.note.includes(expectedOptionStr)) {
    console.error(`[Q${i+1}] Note missing "${expectedOptionStr}": ${exp.note}`);
    errors++;
  }
  if (latexRegex.test(exp.note)) {
    console.error(`[Q${i+1}] LaTeX found in note: ${exp.note}`);
    errors++;
  }

  if (!exp.trick || exp.trick.trim().length === 0) {
    console.error(`[Q${i+1}] Trick missing or empty`);
    errors++;
  }
  if (latexRegex.test(exp.trick)) {
    console.error(`[Q${i+1}] LaTeX found in trick: ${exp.trick}`);
    errors++;
  }
});

if (errors === 0) {
  console.log('ALL 25 QUESTIONS VALIDATED PERFECTLY! Zero errors.');
  fs.writeFileSync('batch12_final_result.json', JSON.stringify(explanations, null, 2));
} else {
  console.error(`Found ${errors} validation errors.`);
  process.exit(1);
}
