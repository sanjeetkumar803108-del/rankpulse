const fs = require('fs');

const inputQuestions = [
  {"key": "lightwithanaveragefluxof20wcm2fallsonanonreflectingsurfaceatnormalincidencehavingsurfacearea20cm2theenergyreceivedbythesurfaceduringtimespanof1minuteis", "ans": "B"},
  {"key": "thequantitiesofheatrequiredtoraisethetemperatureoftwosolidcopperspheresofradiir1andr2r115r2through1kareintheratio", "ans": "D"},
  {"key": "a40fcapacitorisconnectedtoa200v50hzacsupplythermsvalueofthecurrentinthecircuitisnearly", "ans": "B"},
  {"key": "physicswhenauraniumisotopeisbombardedwithaneutronitgeneratesthreeneutronsand", "ans": "D"},
  {"key": "themeanfreepathforagasmoleculedependsupondiameterofthemoleculeas", "ans": "B"},
  {"key": "anintrinsicsemiconductorisconvertedintotypeextrinsicsemiconductorbydopingitwith", "ans": "B"},
  {"key": "theemwavewithshortestwavelengthamongthefollowingis", "ans": "D"},
  {"key": "forthecircuitshowninthefigurethecurrentwillbe", "ans": "C"},
  {"key": "theequivalentresistancebetweenandforthemeshshowninthefigureis", "ans": "C"},
  {"key": "awheelwith20metallicspokeseachlongisrotatedwithaspeedofinaplaneperpendiculartoamagneticfieldoftheinducedemfbetweentheaxleandrimofthewheelwillbe", "ans": "B"},
  {"key": "outofthefollowingwhichoneisaforwardbiaseddiode", "ans": "A"},
  {"key": "twosolidconductorsaremadeupofsamematerialhavesamelengthandsameresistanceoneofthemhasacircularcrosssectionofareaandtheotheronehasasquarecrosssectionofareatheratiois", "ans": "C"},
  {"key": "twocoherentsourcesoflightinterfereandproducefringepatternonascreenforcentralmaximumthephasedifferencebetweenthetwowaveswillbe", "ans": "B"},
  {"key": "timeintervalsmeasuredbyaclockgivethefollowingreadings125s124s127s121sand128swhatisthepercentagerelativeerroroftheobservations", "ans": "A"},
  {"key": "forthecircuitgivenbelowthekirchoffslooprulefortheloopisgivenbytheequation", "ans": "C"},
  {"key": "anidealgasequationcanbewrittenaswhereandarerespectively", "ans": "D"},
  {"key": "themagneticfluxlinkedwithacoilinwbisgivenbytheequationthemagnitudeofinducedemfinthecoilatthefourthsecondwillbe", "ans": "C"},
  {"key": "thelengthofthestringofamusicalinstrumentis90cmandhasafundamentalfrequencyof120hzwhereshoulditbepressedtoproducefundamentalfrequencyof180hz", "ans": "C"},
  {"key": "themagneticfieldinaplaneelectromagneticwaveisgivenbycalculatethewavelength", "ans": "C"},
  {"key": "abarometerisconstructedusingaliquiddensitywhatwouldbetheheightoftheliquidcolumnwhenamercurybarometerreads76cmdensityofmercury", "ans": "C"},
  {"key": "thediagramforanidealgasinapistoncylinderassemblyundergoingathermodynamicprocessisshowninthefiguretheprocessis", "ans": "D"},
  {"key": "theelectricfieldatapointontheequatorialplaneatadistancefromthecentreofadipolehavingdipolemomentisgivenbyseparationoftwochargesformingthedipolepermittivityoffreespace", "ans": "A"},
  {"key": "aliquiddoesnotwetthesolidsurfaceifangleofcontactis", "ans": "D"},
  {"key": "threestarshavesurfacetemperaturesrespectivelystarappearsbluishstarappearsreddishandstaryellowishhence", "ans": "A"},
  {"key": "alightbulbandaninductorcoilareconnectedtoanacsourcethroughakeyasshowninthefigurebelowthekeyisclosedandaftersometimeanironrodisinsertedintotheinterioroftheinductortheglowofthelightbulb", "ans": "B"}
];

const result = [
  {
    key: "lightwithanaveragefluxof20wcm2fallsonanonreflectingsurfaceatnormalincidencehavingsurfacearea20cm2theenergyreceivedbythesurfaceduringtimespanof1minuteis",
    steps: [
      "Total incident radiant energy received is given by U = Intensity * Area * time = I * A * t.",
      "Given values: flux I = 20 W/cm^2, surface area A = 20 cm^2, and time t = 1 min = 60 s.",
      "U = 20 * 20 * 60 = 24000 J = 24 * 10^3 J."
    ],
    note: "Surface par aane wali total energy U = I * A * t hoti hai. Values rakhne par 20 * 20 * 60 = 24 * 10^3 J aata hai. Isliye Option (B) bilkul sahi hai.",
    trick: "U = I * A * t = 20 * 20 * 60 = 24 * 10^3 J"
  },
  {
    key: "thequantitiesofheatrequiredtoraisethetemperatureoftwosolidcopperspheresofradiir1andr2r115r2through1kareintheratio",
    steps: [
      "Heat required to raise the temperature is Q = m * s * Delta T, where mass m = density * Volume = rho * (4/3) * pi * r^3.",
      "Since both spheres are made of copper (same density and specific heat) and Delta T = 1 K is identical, heat required is proportional to radius cubed: Q proportional to r^3.",
      "Ratio of heat required: Q1 / Q2 = (r1 / r2)^3 = (1.5)^3 = (3/2)^3 = 27 / 8."
    ],
    note: "Copper spheres ke liye mass unke volume yaani r^3 ke proportional hota hai, isliye Q1 / Q2 = (1.5)^3 = 27/8 hoga. Isliye Option (D) bilkul sahi hai.",
    trick: "Q proportional to Volume proportional to r^3 => Q1 / Q2 = (3/2)^3 = 27/8"
  },
  {
    key: "a40fcapacitorisconnectedtoa200v50hzacsupplythermsvalueofthecurrentinthecircuitisnearly",
    steps: [
      "Capacitive reactance of the circuit is X_C = 1 / (2 * pi * f * C).",
      "The RMS current is given by I_rms = V_rms / X_C = V_rms * (2 * pi * f * C).",
      "Substituting values: I_rms = 200 * 2 * pi * 50 * (40 * 10^-6) = 0.8 * pi ≈ 2.51 A ≈ 2.5 A."
    ],
    note: "Pure capacitive AC circuit me I_rms = V_rms * 2*pi*f*C hota hai. Multiply karne par lagbhag 2.5 A current nikalta hai. Isliye Option (B) bilkul sahi hai.",
    trick: "I_rms = V * 2*pi*f*C = 200 * 100*pi * 40*10^-6 = 0.8*pi ≈ 2.5 A"
  },
  {
    key: "physicswhenauraniumisotopeisbombardedwithaneutronitgeneratesthreeneutronsand",
    steps: [
      "The nuclear fission reaction is 92_U^235 + 0_n^1 -> 36_Kr^89 + 3 (0_n^1) + Z_X^A.",
      "Conserving total mass number: 235 + 1 = 89 + 3(1) + A => A = 236 - 92 = 144.",
      "Conserving total atomic number: 92 + 0 = 36 + 3(0) + Z => Z = 92 - 36 = 56 (Barium, Ba), so the fragment is 56_Ba^144."
    ],
    note: "Fission reaction me mass number aur atomic number conserve rehte hain, jisse product 56_Ba^144 nikal kar aata hai. Isliye Option (D) bilkul sahi hai.",
    trick: "A = 236 - 89 - 3 = 144, Z = 92 - 36 = 56 => 56_Ba^144"
  },
  {
    key: "themeanfreepathforagasmoleculedependsupondiameterofthemoleculeas",
    steps: [
      "According to the kinetic theory of gases, mean free path is given by lambda = 1 / (sqrt(2) * n * pi * d^2).",
      "Here, n is the number density of molecules and d is the diameter of the molecule.",
      "Therefore, the mean free path is inversely proportional to the square of diameter: lambda proportional to 1 / d^2."
    ],
    note: "NCERT formula ke mutabiq mean free path lambda = 1 / (sqrt(2)*n*pi*d^2) hota hai, yaani lambda proportional to 1/d^2. Isliye Option (B) bilkul sahi hai.",
    trick: "lambda = 1 / (sqrt(2) * n * pi * d^2) => lambda proportional to 1/d^2"
  },
  {
    key: "anintrinsicsemiconductorisconvertedintotypeextrinsicsemiconductorbydopingitwith",
    steps: [
      "An intrinsic tetravalent semiconductor (such as Si or Ge) is converted into an n-type semiconductor by doping with pentavalent impurity atoms (valency 5).",
      "Phosphorous belongs to Group 15 and has 5 valence electrons, providing extra free conduction electrons."
    ],
    note: "n-type semiconductor banane ke liye Group 15 ki pentavalent impurity jaise Phosphorous se doping ki jaati hai. Isliye Option (B) bilkul sahi hai.",
    trick: "n-type = pentavalent donor (P, As, Sb); p-type = trivalent acceptor (B, Al, Ga, In)"
  },
  {
    key: "theemwavewithshortestwavelengthamongthefollowingis",
    steps: [
      "The electromagnetic spectrum arranged in order of increasing wavelength is: Gamma-rays < X-rays < Ultraviolet rays < Microwaves.",
      "Gamma-rays have the highest frequency and highest photon energy, and therefore possess the shortest wavelength (less than 10^-12 m)."
    ],
    note: "EM spectrum me Gamma rays ki frequency aur energy sabse zyada hoti hai, isliye inki wavelength sabse chhoti hoti hai. Isliye Option (D) bilkul sahi hai.",
    trick: "Wavelength order: Gamma-rays < X-rays < UV < Visible < IR < Microwaves < Radio waves"
  },
  {
    key: "forthecircuitshowninthefigurethecurrentwillbe",
    steps: [
      "The two DC sources of 2 V and 4 V are connected in series aiding each other, giving a net EMF of E_net = 2 V + 4 V = 6 V.",
      "The total resistance in the single loop circuit is R_total = 1 Ω + 1 Ω + 4 Ω = 6 Ω.",
      "By Ohm's law, the circuit current is I = E_net / R_total = 6 V / 6 Ω = 1 A."
    ],
    note: "Dono cells series me ek doosre ko support kar rahe hain toh total EMF 6 V hua aur resistance 6 Ω, isliye current 1 A hoga. Isliye Option (C) bilkul sahi hai.",
    trick: "I = E_net / R_total = (2 + 4) / (1 + 1 + 4) = 6 / 6 = 1 A"
  },
  {
    key: "theequivalentresistancebetweenandforthemeshshowninthefigureis",
    steps: [
      "In the central triangular loop, the upper two resistors of 4 Ω and 8 Ω are in series, giving R_top = 4 + 8 = 12 Ω.",
      "This 12 Ω combination is in parallel with the bottom 6 Ω resistor: R_parallel = (12 * 6) / (12 + 6) = 72 / 18 = 4 Ω.",
      "Total equivalent resistance between terminals A and B is R_AB = 4 Ω (entry) + 4 Ω (parallel loop) + 8 Ω (exit) = 16 Ω."
    ],
    note: "Triangle ke upar wale 4 Ω aur 8 Ω series me 12 Ω banate hain, jo 6 Ω ke parallel me 4 Ω dete hain. Phir 4 + 4 + 8 = 16 Ω. Isliye Option (C) bilkul sahi hai.",
    trick: "R_AB = 4 + (12 || 6) + 8 = 4 + 4 + 8 = 16 Ω"
  },
  {
    key: "awheelwith20metallicspokeseachlongisrotatedwithaspeedofinaplaneperpendiculartoamagneticfieldoftheinducedemfbetweentheaxleandrimofthewheelwillbe",
    steps: [
      "All 20 metallic spokes are connected in parallel between the axle and rim, so the net induced EMF equals the EMF across any single rotating spoke: e = (1/2) * B * omega * L^2.",
      "Angular velocity is omega = 120 rpm = 120 * (2 * pi / 60) = 4 * pi rad/s, with L = 1 m and B = 0.4 * 10^-4 T.",
      "Calculating EMF: e = 0.5 * (0.4 * 10^-4) * (4 * pi) * (1)^2 = 0.8 * pi * 10^-4 V ≈ 2.51 * 10^-4 V."
    ],
    note: "Saare spokes parallel me jude hote hain isliye number of spokes se EMF par farq nahi padta: e = 1/2 * B * omega * L^2 = 2.51 * 10^-4 V. Isliye Option (B) bilkul sahi hai.",
    trick: "e = 1/2 * B * omega * L^2 = 0.5 * (0.4 * 10^-4) * (4 * pi) * 1^2 ≈ 2.51 * 10^-4 V"
  },
  {
    key: "outofthefollowingwhichoneisaforwardbiaseddiode",
    steps: [
      "A p-n junction diode is forward biased when the potential at the p-side (anode) is greater than the potential at the n-side (cathode): V_p > V_n.",
      "In option (A), the p-side is connected to 0 V and the n-side is connected to -3 V through a resistor.",
      "Since V_p - V_n = 0 V - (-3 V) = +3 V > 0, the diode is forward biased."
    ],
    note: "Diode tabhi forward bias hota hai jab p-side ka potential n-side se zyada ho. Yahan 0 V > -3 V hai, isliye diode forward biased hai. Isliye Option (A) bilkul sahi hai.",
    trick: "Forward bias check: V_p > V_n (yahan 0 V > -3 V)"
  },
  {
    key: "twosolidconductorsaremadeupofsamematerialhavesamelengthandsameresistanceoneofthemhasacircularcrosssectionofareaandtheotheronehasasquarecrosssectionofareatheratiois",
    steps: [
      "Resistance of a uniform solid conductor is given by R = rho * L / A, which gives cross-sectional area A = rho * L / R.",
      "Because both conductors are made of the same material (same rho), have identical length L, and have equal resistance R, their cross-sectional areas must be equal regardless of shape.",
      "Thus, A1 = A2, which gives the ratio A1 / A2 = 1."
    ],
    note: "Resistance conductor ke shape par nahi balki area par depend karta hai: A = rho*L/R. Sabhi factors barabar hone par A1 = A2 yaani ratio 1 hoga. Isliye Option (C) bilkul sahi hai.",
    trick: "A = rho * L / R => Same material, length, & resistance gives A1 / A2 = 1"
  },
  {
    key: "twocoherentsourcesoflightinterfereandproducefringepatternonascreenforcentralmaximumthephasedifferencebetweenthetwowaveswillbe",
    steps: [
      "At the central maximum on the screen, waves from the two coherent sources travel identical path lengths, so path difference is Delta x = 0.",
      "Phase difference phi is related to path difference by phi = (2 * pi / lambda) * Delta x.",
      "Substituting Delta x = 0 gives a phase difference of phi = 0."
    ],
    note: "Central maximum par dono light waves bilkul barabar doori tay karti hain, isliye path difference aur phase difference dono zero hote hain. Isliye Option (B) bilkul sahi hai.",
    trick: "Central maximum => Delta x = 0 => Phase difference phi = 0"
  },
  {
    key: "timeintervalsmeasuredbyaclockgivethefollowingreadings125s124s127s121sand128swhatisthepercentagerelativeerroroftheobservations",
    steps: [
      "The mean time value is t_mean = (1.25 + 1.24 + 1.27 + 1.21 + 1.28) / 5 = 6.25 / 5 = 1.25 s.",
      "The mean absolute error is Delta t_mean = (0.00 + 0.01 + 0.02 + 0.04 + 0.03) / 5 = 0.10 / 5 = 0.02 s.",
      "Percentage relative error = (Delta t_mean / t_mean) * 100% = (0.02 / 1.25) * 100% = 1.6%."
    ],
    note: "Mean value 1.25 s aur mean absolute error 0.02 s nikalta hai. Percentage error = (0.02 / 1.25) * 100 = 1.6%. Isliye Option (A) bilkul sahi hai.",
    trick: "% Relative Error = (Delta t_mean / t_mean) * 100 = (0.02 / 1.25) * 100 = 1.6%"
  },
  {
    key: "forthecircuitgivenbelowthekirchoffslooprulefortheloopisgivenbytheequation",
    steps: [
      "Applying Kirchhoff's loop rule (sum of potential differences = 0) around closed loop BEDCB.",
      "Following the loop path: - i3 * R1 (in direction of i3) - E3 (from positive to negative plate) + E2 (from negative to positive plate) + i2 * R2 (against direction of i2) = 0.",
      "Rearranging terms yields: i2 * R2 + E2 - E3 - i3 * R1 = 0."
    ],
    note: "Closed loop me chalte hue potential drops aur gains ka algebraic sum zero hota hai, jisse i2*R2 + E2 - E3 - i3*R1 = 0 banta hai. Isliye Option (C) bilkul sahi hai.",
    trick: "Sum of Delta V = 0 in loop => i2 * R2 + E2 - E3 - i3 * R1 = 0"
  },
  {
    key: "anidealgasequationcanbewrittenaswhereandarerespectively",
    steps: [
      "From the ideal gas law: P * V = n * R * T = (m / M) * R * T, where m is gas mass and M is molar mass.",
      "Dividing both sides by volume V gives P = (m / V) * (R * T / M).",
      "Since mass density is defined as rho = m / V, the equation is P = (rho * R * T) / M, where rho is mass density and M is molar mass."
    ],
    note: "Ideal gas equation P = (rho*R*T)/M me rho mass density (m/V) ko aur M molar mass ko darshata hai. Isliye Option (D) bilkul sahi hai.",
    trick: "P = (m/V) * (RT/M) = (rho * R * T) / M (rho = mass density, M = molar mass)"
  },
  {
    key: "themagneticfluxlinkedwithacoilinwbisgivenbytheequationthemagnitudeofinducedemfinthecoilatthefourthsecondwillbe",
    steps: [
      "By Faraday's law of electromagnetic induction, the magnitude of induced EMF is |e| = d(phi) / dt.",
      "Differentiating the given flux equation: d(5 * t^2 + 3 * t + 16) / dt = 10 * t + 3.",
      "Evaluating at t = 4 s: |e| = 10 * (4) + 3 = 40 + 3 = 43 V."
    ],
    note: "Induced EMF flux ka time derivative hota hai: |e| = d(phi)/dt = 10t + 3. t = 4 s par |e| = 43 V aayega. Isliye Option (C) bilkul sahi hai.",
    trick: "|e| = d(phi)/dt = 10t + 3 => at t = 4 s: |e| = 43 V"
  },
  {
    key: "thelengthofthestringofamusicalinstrumentis90cmandhasafundamentalfrequencyof120hzwhereshoulditbepressedtoproducefundamentalfrequencyof180hz",
    steps: [
      "Fundamental frequency of a stretched string is f = v / (2 * L), so frequency is inversely proportional to vibrating length: f proportional to 1 / L.",
      "Using the relation f1 * L1 = f2 * L2: 120 * 90 = 180 * L2.",
      "Solving for new vibrating length: L2 = (120 * 90) / 180 = (2/3) * 90 = 60 cm."
    ],
    note: "String ki fundamental frequency length ke inversely proportional hoti hai (f ∝ 1/L). f1*L1 = f2*L2 se vibrating length 60 cm aati hai. Isliye Option (C) bilkul sahi hai.",
    trick: "f1 * L1 = f2 * L2 => L2 = (120 * 90) / 180 = 60 cm"
  },
  {
    key: "themagneticfieldinaplaneelectromagneticwaveisgivenbycalculatethewavelength",
    steps: [
      "Comparing B_y = 2 * 10^-7 sin(pi * 10^3 x + 3*pi * 10^11 t) with standard wave equation B_y = B_0 sin(k * x + omega * t), we find wave number k = pi * 10^3 m^-1.",
      "Wave number is related to wavelength by k = 2 * pi / lambda.",
      "Wavelength lambda = 2 * pi / k = 2 * pi / (pi * 10^3) = 2 * 10^-3 m."
    ],
    note: "Wave equation se wave vector k = pi * 10^3 m^-1 milta hai. lambda = 2*pi / k formula se wavelength 2 * 10^-3 m aayegi. Isliye Option (C) bilkul sahi hai.",
    trick: "lambda = 2 * pi / k = (2 * pi) / (pi * 10^3) = 2 * 10^-3 m"
  },
  {
    key: "abarometerisconstructedusingaliquiddensitywhatwouldbetheheightoftheliquidcolumnwhenamercurybarometerreads76cmdensityofmercury",
    steps: [
      "Hydrostatic pressure exerted by both liquid columns must be equal: P = rho_liquid * g * h_liquid = rho_Hg * g * h_Hg.",
      "Equating pressures gives h_liquid = (rho_Hg / rho_liquid) * h_Hg.",
      "Substituting values: h_liquid = (13600 / 760) * 0.76 m = 13600 * 10^-3 m = 13.6 m."
    ],
    note: "Barometer me atmospheric pressure same rehta hai: rho_liq * h_liq = rho_Hg * h_Hg. Solve karne par h = 13.6 m aayega. Isliye Option (C) bilkul sahi hai.",
    trick: "h_liquid = (rho_Hg / rho_liquid) * h_Hg = (13600 / 760) * 0.76 = 13.6 m"
  },
  {
    key: "thediagramforanidealgasinapistoncylinderassemblyundergoingathermodynamicprocessisshowninthefiguretheprocessis",
    steps: [
      "In the given P-V indicator diagram, the curve is a horizontal straight line parallel to the volume axis (V-axis).",
      "A horizontal line on a P-V diagram indicates that pressure P remains constant throughout the process (Delta P = 0).",
      "A thermodynamic process that occurs at constant pressure is called an isobaric process."
    ],
    note: "P-V diagram me horizontal line ka matlab hai pressure constant bana hua hai, aur constant pressure process ko isobaric process kehte hain. Isliye Option (D) bilkul sahi hai.",
    trick: "Horizontal line on P-V graph => P = constant => Isobaric process"
  },
  {
    key: "theelectricfieldatapointontheequatorialplaneatadistancefromthecentreofadipolehavingdipolemomentisgivenbyseparationoftwochargesformingthedipolepermittivityoffreespace",
    steps: [
      "For a short dipole (r >> separation 2a), the electric field magnitude at an equatorial point is E = p / (4 * pi * epsilon_0 * r^3).",
      "The direction of the electric field on the equatorial line is always opposite (antiparallel) to the electric dipole moment vector P_vec.",
      "In vector notation, this is expressed as E_vec = - P_vec / (4 * pi * epsilon_0 * r^3)."
    ],
    note: "Equatorial point par electric field dipole moment vector ke opposite direction me hoti hai, isliye vector form me minus sign aata hai: E = - P / (4*pi*epsilon_0*r^3). Isliye Option (A) bilkul sahi hai.",
    trick: "Equatorial field is antiparallel to P_vec => E_vec = - P_vec / (4 * pi * epsilon_0 * r^3)"
  },
  {
    key: "aliquiddoesnotwetthesolidsurfaceifangleofcontactis",
    steps: [
      "Wetting of a solid by a liquid is determined by the competition between adhesive forces (liquid-solid) and cohesive forces (liquid-liquid).",
      "When cohesive forces predominate over adhesive forces, the angle of contact is obtuse (greater than 90°).",
      "Consequently, the liquid minimizes its contact area with the solid surface and does not wet it (as observed with mercury on glass)."
    ],
    note: "Jab angle of contact obtuse (greater than 90°) hota hai, tab cohesive forces zyada hone ke karan liquid solid surface ko gila (wet) nahi karta. Isliye Option (D) bilkul sahi hai.",
    trick: "Angle of contact > 90° (obtuse) => Liquid does not wet solid"
  },
  {
    key: "threestarshavesurfacetemperaturesrespectivelystarappearsbluishstarappearsreddishandstaryellowishhence",
    steps: [
      "According to Wien's displacement law, lambda_max * T = constant, so surface temperature is inversely proportional to peak wavelength: T proportional to 1 / lambda_max.",
      "In the visible spectrum, the wavelengths of the observed colors follow: lambda_blue < lambda_yellow < lambda_red.",
      "Because shorter wavelength corresponds to higher temperature, we have T_A (blue) > T_C (yellow) > T_B (red)."
    ],
    note: "Wien's law ke mutabiq T proportional to 1/lambda hota hai. Blue ki wavelength sabse chhoti hoti hai toh temperature sabse zyada hoga: T_A > T_C > T_B. Isliye Option (A) bilkul sahi hai.",
    trick: "Wien's law: Shorter lambda means higher T => Blue (T_A) > Yellow (T_C) > Red (T_B)"
  },
  {
    key: "alightbulbandaninductorcoilareconnectedtoanacsourcethroughakeyasshowninthefigurebelowthekeyisclosedandaftersometimeanironrodisinsertedintotheinterioroftheinductortheglowofthelightbulb",
    steps: [
      "Inserting a ferromagnetic iron rod inside the inductor core significantly increases its magnetic permeability, thereby increasing its self-inductance L.",
      "Higher self-inductance increases inductive reactance X_L = omega * L and total circuit impedance Z = sqrt(R^2 + X_L^2).",
      "As impedance increases, the circuit current I = V / Z decreases, reducing the bulb's power dissipation and causing its glow to decrease."
    ],
    note: "Inductor me iron rod dalne se inductance L aur impedance Z badh jaate hain, jisse current kam ho jata hai aur bulb ka glow decrease ho jata hai. Isliye Option (B) bilkul sahi hai.",
    trick: "Iron core inserted => L increases => Z increases => Current decreases => Glow decreases"
  }
];

// Validation checks
console.log('Result length:', result.length);
if (result.length !== inputQuestions.length) {
  console.error('Length mismatch!');
}

let errors = 0;
inputQuestions.forEach((iq, idx) => {
  const r = result[idx];
  if (!r || r.key !== iq.key) {
    console.error(`Mismatch at index ${idx}: expected key ${iq.key}, got ${r ? r.key : 'missing'}`);
    errors++;
  }
  if (!r.steps || r.steps.length < 2 || r.steps.length > 3) {
    console.error(`Invalid steps length at index ${idx}: ${r.steps ? r.steps.length : 'none'}`);
    errors++;
  }
  const expectedOpt = `Option (${iq.ans}) bilkul sahi hai`;
  if (!r.note.includes(expectedOpt)) {
    console.error(`Missing '${expectedOpt}' in note at index ${idx}. Note: ${r.note}`);
    errors++;
  }
  // Check for LaTeX
  const latexRegex = /\\frac|\\text|\$\$|\\times|\\cdot|\\approx/;
  [...r.steps, r.note, r.trick].forEach(txt => {
    if (latexRegex.test(txt)) {
      console.warn(`Potential LaTeX pattern in index ${idx}: ${txt}`);
    }
  });
});

if (errors === 0) {
  console.log('ALL VALIDATION CHECKS PASSED PERFECTLY!');
} else {
  console.log('Total validation errors:', errors);
}
