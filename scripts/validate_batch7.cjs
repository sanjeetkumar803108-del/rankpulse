const fs = require("fs");

const results = [
  {
    "key": "aplankwithaboxonitatoneendisgraduallyraisedabouttheotherendastheangleofinclinationwiththehorizontalreaches30otheboxstartstoslipandslides40mdowntheplankin40sthecoefficientsofstaticandkineticfrictionbetweentheboxandtheplankwillberespectively",
    "steps": [
      "Angle of repose theta = 30 deg par slipping shuru hoti hai, isliye mu_s = tan(theta) = tan(30 deg) = 1/sqrt(3) approx 0.577 approx 0.6.",
      "Plank par 4.0 m slide 4.0 s me hoti hai (u = 0), so s = (1/2)*a*t^2 se a = 2*s / t^2 = 2*4.0 / 16 = 0.5 m/s^2.",
      "Inclined plane par acceleration a = g*(sin(theta) - mu_k*cos(theta)). Isse 0.5 = 10*(0.5 - mu_k*0.866) solve karne par mu_k approx 0.5 milta hai."
    ],
    "note": "Box 30 deg par slip hona start hota hai isliye mu_s = 0.6, aur slide acceleration se mu_k = 0.5 aata hai. Isliye Option (D) bilkul sahi hai.",
    "trick": "Angle of repose se mu_s = tan(theta); accelerating slide me a = g*(sin(theta) - mu_k*cos(theta)) lagao."
  },
  {
    "key": "twoparticlesaandbmovewithconstantvelocitiesandattheinitialmomenttheirpositionvectorsareandrespectivelytheconditionforparticlesaandbfortheircollisionis",
    "steps": [
      "Collision ke samay t par dono particles ka position vector same hoga: r1 + v1*t = r2 + v2*t.",
      "Rearrange karne par r1 - r2 = (v2 - v1)*t milta hai. Kyunki time t ek positive scalar hai, (r1 - r2) aur (v2 - v1) ki direction bilkul same honi chahiye.",
      "Dono taraf unit vectors equate karne par collision condition aati hai: (r1 - r2)/|r1 - r2| = (v2 - v1)/|v2 - v1|."
    ],
    "note": "Collision ke liye relative position vector aur relative velocity vector ek hi line ke along facing hone chahiye. Isliye Option (C) bilkul sahi hai.",
    "trick": "Collision condition: relative displacement ka unit vector = relative velocity ka unit vector."
  },
  {
    "key": "theheartofamanpumps5litresofbloodthroughthearteriesperminuteatapressureof150mmofmercuryifthedensityofmercurybe136103kgm3andg10ms2thenthepowerinwattis",
    "steps": [
      "Pressure P = rho*g*h = (13.6 * 10^3) * 10 * (150 * 10^-3) = 20,400 N/m^2.",
      "Volume flow rate dV/dt = 5 L/min = (5 * 10^-3 m^3) / 60 s.",
      "Power P_out = P * (dV/dt) = 20,400 * (5 * 10^-3) / 60 = 102 / 60 = 1.70 W."
    ],
    "note": "Pressure aur rate of volume flow ko SI units me convert karke multiply karne se power 1.70 W aati hai. Isliye Option (C) bilkul sahi hai.",
    "trick": "Fluid power P = Pressure * Volume flow rate = (rho*g*h) * (V/t)."
  },
  {
    "key": "aballisthrownverticallydownwardsfromaheightof20mwithaninitialvelocityv0itcollideswiththegroundlosses50percentofitsenergyincollisionandreboundstothesameheighttheinitialvelocityv0istakeg10ms2",
    "steps": [
      "Ground se takrane se pehle total mechanical energy E1 = m*g*h + (1/2)*m*v0^2 hoti hai.",
      "Collision me 50% energy lose hone ke baad bachi energy E2 = 0.5 * E1 hoti hai, aur yeh rebound hokar wapas same height h tak jaati hai: E2 = m*g*h.",
      "Equate karne par 0.5 * [m*g*h + (1/2)*m*v0^2] = m*g*h => (1/2)*m*v0^2 = m*g*h => v0 = sqrt(2*g*h) = sqrt(2 * 10 * 20) = 20 m/s."
    ],
    "note": "Rebound ke baad 50% energy m*g*h ke barabar bachti hai, iska matlab initial KE bhi m*g*h ke barabar thi. Isliye Option (D) bilkul sahi hai.",
    "trick": "Jab collision me 50% energy loss ke baad ball same height jaye, toh initial KE = initial PE = m*g*h hota hai."
  },
  {
    "key": "onafrictionlesssurfaceablockofmassmmovingatspeedvcollideselasticallywithanotherblockofsamemassmwhichisinitiallyatrestaftercollisionthefirstblockmovesatanangletoitsinitialdirectionandhasaspeedthesecondblocksspeedafterthecollisionis",
    "steps": [
      "Elastic collision me total kinetic energy conserve rehti hai, chahe motion 1D ho ya 2D.",
      "Initial KE = (1/2)*M*v^2 + 0. Collision ke baad first block ki speed v/3 hai, so Final KE = (1/2)*M*(v/3)^2 + (1/2)*M*(v')^2.",
      "Energy conservation se (1/2)*M*v^2 = (1/2)*M*(v^2/9) + (1/2)*M*(v')^2 => (v')^2 = v^2 - v^2/9 = 8*v^2/9 => v' = (2*sqrt(2)/3)*v."
    ],
    "note": "Elastic collision me directly kinetic energy conserve karo, angle theta ki zarurat hi nahi padti. Isliye Option (C) bilkul sahi hai.",
    "trick": "Elastic collision me speed finding ke liye directly KE conservation lagao: v2 = sqrt(v^2 - v1^2)."
  },
  {
    "key": "pointmassesm1andm2areplacedattheoppositeendsofarigidrodoflengthlandnegligiblemasstherodistobesetrotatingaboutanaxisperpendiculartoitthepositionofpointponthisrodthroughwhichtheaxisshouldpasssothattheworkrequiredtosettherodrotatingwithangularvelocity0isminimumisgivenby",
    "steps": [
      "Rod ko angular velocity omega0 se rotate karne me required work rotational kinetic energy ke barabar hota hai: W = (1/2)*I*omega0^2.",
      "W minimum hone ke liye moment of inertia I minimum hona chahiye, aur parallel axes theorem ke anusaar I hamesha Center of Mass (COM) ke about minimum hota hai.",
      "m1 se COM ki distance x = (m2 * L) / (m1 + m2) hoti hai, isliye axis isi point se pass honi chahiye."
    ],
    "note": "Rotational work tab minimum hota hai jab moment of inertia minimum ho, jo ki center of mass par hota hai. Isliye Option (B) bilkul sahi hai.",
    "trick": "Moment of inertia is always minimum about the center of mass axis!"
  },
  {
    "key": "anautomobilemovesonaroadwithaspeedof54kmh1theradiusofitswheelsis045mandthemomentofinertiaofthewheelaboutitsaxisofrotationis3kgm2ifthevehicleisbroughttorestin15sthemagnitudeofaveragetorquetransmittedbyitsbrakestothewheelis",
    "steps": [
      "Linear speed v = 54 km/h = 54 * (5/18) = 15 m/s. Initial angular velocity omega0 = v / R = 15 / 0.45 = 100/3 rad/s.",
      "Rest me aane ke liye angular retardation alpha = omega0 / t = (100/3) / 15 = 20/9 rad/s^2.",
      "Torque tau = I * alpha = 3 * (20/9) = 20/3 = 6.66 kg m^2 s^-2."
    ],
    "note": "Angular acceleration nikaal kar tau = I*alpha formula lagane par torque 6.66 kg m^2 s^-2 milta hai. Isliye Option (C) bilkul sahi hai.",
    "trick": "tau = I * alpha = I * (v / (R * t)) seedha calculate karo."
  },
  {
    "key": "aforceisactingatapointthevalueofforwhichangularmomentumaboutoriginisconservedis",
    "steps": [
      "Origin ke about angular momentum tab conserve hota hai jab net external torque zero ho: tau = r x F = 0.",
      "tau = 0 tab hota hai jab position vector r aur force F parallel hon, yaani unke components proportional hon.",
      "r = 2*i - 6*j - 12*k aur F = alpha*i + 3*j + 6*k ke liye: alpha / 2 = 3 / (-6) = 6 / (-12) = -1/2 => alpha = 2 * (-1/2) = -1."
    ],
    "note": "Torque zero hone ke liye r aur F parallel hone chahiye, jisse alpha/2 = -1/2 se alpha = -1 aata hai. Isliye Option (C) bilkul sahi hai.",
    "trick": "Cross product zero hone ka matlab components ratio same hona: a1/b1 = a2/b2 = a3/b3."
  },
  {
    "key": "aremotesensingsatelliteofearthrevolvesinacircularorbitataheightof025106mabovethesurfaceofearthifearthsradiusis638106mandg98ms2thentheorbitalspeedofthesatelliteis",
    "steps": [
      "Orbit ki total radius r = R + h = 6.38 * 10^6 + 0.25 * 10^6 = 6.63 * 10^6 m.",
      "Orbital speed ka formula v_o = sqrt(G*M / r) = sqrt(g * R^2 / r) hota hai.",
      "Values rakhne par: v_o = sqrt(9.8 * (6.38 * 10^6)^2 / (6.63 * 10^6)) = sqrt(60.17 * 10^6) approx 7.76 * 10^3 m/s = 7.76 km/s."
    ],
    "note": "Formula v_o = R*sqrt(g/r) me radius aur height ki values rakhne par speed 7.76 km/s aati hai. Isliye Option (C) bilkul sahi hai.",
    "trick": "Orbital velocity v_o = sqrt(g*R^2 / (R+h)); R=6400 km ke paas speed approx 7.8 km/s hoti hai."
  },
  {
    "key": "asatellitesismovinginanellipticalorbitaroundtheearththemassofthesatelliteisverysmallcomparedtothemassoftheearththen",
    "steps": [
      "Earth aur satellite ke beech gravitational force ek central force hai, jo hamesha Earth ke center ki taraf directed hota hai.",
      "Kyunki net force Earth ke center ki taraf act karta hai (F = m*a), isliye satellite ka acceleration bhi hamesha Earth ke center ki taraf directed hota hai.",
      "Central force me torque tau = 0 hone se angular momentum vector constant rehta hai, jabki speed continuous change hone se linear momentum constant nahi rehta."
    ],
    "note": "Gravitational force hamesha central hota hai, isliye acceleration hamesha Earth ke center ki aor hota hai. Isliye Option (B) bilkul sahi hai.",
    "trick": "Central force field me acceleration hamesha center ki taraf point karta hai."
  },
  {
    "key": "thecylindricaltubeofaspraypumphasradiusroneendofwhichhasnfineholeseachofradiusrifthespeedoftheliquidinthetubeisvthespeedoftheejectionoftheliquidthroughtheholesis",
    "steps": [
      "Equation of continuity ke anusaar incompressible fluid ke liye A1*v1 = A2*v2 hota hai.",
      "Tube ka cross-sectional area A1 = pi*R^2 aur speed v1 = V hai.",
      "n holes ka total area A2 = n*(pi*r^2) aur ejection speed v2 = v hai: pi*R^2*V = n*pi*r^2*v => v = (V * R^2) / (n * r^2)."
    ],
    "note": "Mass conservation (equation of continuity) lagane par speed v = V*R^2 / (n*r^2) milti hai. Isliye Option (D) bilkul sahi hai.",
    "trick": "Equation of continuity: A_tube * V = n * A_hole * v_ejection."
  },
  {
    "key": "waterrisestoaheighthincapillarytubeifthelengthofcapillarytubeabovethesurfaceofwaterismadelessthanhthen",
    "steps": [
      "Capillary rise me h * r_meniscus = constant hota hai, jahan r_meniscus liquid meniscus ka radius of curvature hai.",
      "Agar capillary tube ki length insufficient (L < h) ho, toh paani tube ke top tak pahunchta hai aur wahan meniscus ka radius of curvature badh jata hai (meniscus flatter ho jata hai).",
      "Hydrostatic balance L * R' = h * R maintain ho jata hai, isliye paani bina bahar gire (overflow huye) top par tika rehta hai."
    ],
    "note": "Insufficient length me meniscus ka radius of curvature adjust ho jata hai aur paani kabhi overflow nahi karta. Isliye Option (D) bilkul sahi hai.",
    "trick": "Capillary of insufficient length me paani top par rukta hai, fountain bankar overflow nahi hota (h*R = const)."
  },
  {
    "key": "thevalueofcoefficientofvolumeexpansionofglycerinis5104k1thefractionalchangeinthedensityofglycerinforariseof40ocinitstemperatureis",
    "steps": [
      "Temperature ke saath density ka relation rho = rho0 / (1 + gamma*Delta_T) hota hai.",
      "Small change ke liye fractional change in density |Delta_rho / rho| = gamma * Delta_T hota hai.",
      "Values rakhne par: |Delta_rho / rho| = (5 * 10^-4 K^-1) * 40 K = 200 * 10^-4 = 0.020."
    ],
    "note": "Fractional change in density seedha gamma * Delta_T ke barabar hota hai, jo calculate karne par 0.020 aata hai. Isliye Option (D) bilkul sahi hai.",
    "trick": "Fractional change in density = gamma * Delta_T."
  },
  {
    "key": "theyoungsmodulusofsteelistwicethatofbrasstwowiresofsamelengthandofsameareaofcrosssectiononeofsteelandanotherofbrassaresuspendedfromthesameroofifwewantthelowerendsofthewirestobeatthesamelevelthentheweightsaddedtothesteelandbrasswiresmustbeintheratioof",
    "steps": [
      "Elongation formula Delta_L = (W * L) / (A * Y) hota hai. Dono wires ke liye L aur A barabar diye gaye hain.",
      "Lower ends same level par rakhne ke liye dono wires me elongation barabar honi chahiye: Delta_L_steel = Delta_L_brass.",
      "(W_steel) / Y_steel = (W_brass) / Y_brass => W_steel / W_brass = Y_steel / Y_brass = 2 / 1 = 2 : 1."
    ],
    "note": "Same elongation ke liye weight Young's modulus ke directly proportional hona chahiye. Isliye Option (D) bilkul sahi hai.",
    "trick": "Same length and area ke liye Delta_L proportional to W/Y; equal Delta_L means W1/W2 = Y1/Y2."
  },
  {
    "key": "anidealgasiscompressedtohalfitsinitialvolumebymeansofseveralprocesseswhichoftheprocessresultsinthemaximumworkdoneonthegas",
    "steps": [
      "Compression me work done on the gas P-V diagram ke curve ke niche ka area hota hai: W = integral P dV.",
      "Same initial state se V/2 tak compress karne par, adiabatic process ka curve sabse steep hota hai kyunki (dP/dV)_adiabatic = gamma * (dP/dV)_isothermal.",
      "Adiabatic curve P-V diagram par sabse upar rehta hai, isliye iska area under curve sabse jyada hota hai aur maximum work isi me karna padta hai."
    ],
    "note": "Compression me adiabatic curve sabse upar hone ke karan maximum area cover karta hai. Isliye Option (C) bilkul sahi hai.",
    "trick": "Compression me work: W_adiabatic > W_isothermal > W_isobaric."
  },
  {
    "key": "twovesselsseparatelycontaintwoidealgasesaandbatthesametemperaturethepressureofabeingtwicethatofbundersuchconditionsthedensityofaisfoundtobe15timesthedensityofbtheratioofmolecularweightofaandbis",
    "steps": [
      "Ideal gas equation density ke terms me: P = (rho * R * T) / M hoti hai, isliye M = (rho * R * T) / P.",
      "Same temperature T par molar mass ka ratio: M_A / M_B = (rho_A / rho_B) * (P_B / P_A).",
      "Diye gaye values rakhne par: rho_A / rho_B = 1.5 = 3/2, aur P_A / P_B = 2 => P_B / P_A = 1/2. So M_A / M_B = (3/2) * (1/2) = 3/4."
    ],
    "note": "Formula M proportional to rho/P lagakar values substitute karne par ratio 3/4 milta hai. Isliye Option (D) bilkul sahi hai.",
    "trick": "Ideal gas law: PM = rho*R*T => M directly proportional to rho/P."
  },
  {
    "key": "aparticleisexecutingasimpleharmonicmotionitsmaximumaccelerationisandmaximumvelocityisthenitstimeperiodofvibrationwillbe",
    "steps": [
      "SHM me maximum acceleration a_max = alpha = omega^2 * A hota hai aur maximum velocity v_max = beta = omega * A hoti hai.",
      "Dono ko divide karne par: a_max / v_max = alpha / beta = omega milta hai.",
      "Time period T = 2*pi / omega hota hai, isliye T = 2*pi / (alpha / beta) = 2*pi*beta / alpha."
    ],
    "note": "Omega = alpha/beta nikaal kar T = 2*pi/omega me rakhne se time period 2*pi*beta/alpha aata hai. Isliye Option (B) bilkul sahi hai.",
    "trick": "SHM me omega = a_max / v_max; isliye T = 2*pi * (v_max / a_max)."
  },
  {
    "key": "astringisstretchedbetweenfixedpointsseparatedby750cmitisobservedtohaveresonantfrequenciesof420hzand315hztherearenootherresonantfrequenciesbetweenthesetwothelowestresonantfrequencyforthisstringis",
    "steps": [
      "Fixed ends wali string me resonant frequencies fundamental frequency f0 ke integer multiples hoti hain: f_n = n*f0.",
      "Consecutive resonant frequencies ke beech ka difference fundamental frequency ke barabar hota hai: f_(n+1) - f_n = f0.",
      "Diye gaye frequencies se: f0 = 420 Hz - 315 Hz = 105 Hz. Check: 315 = 3*105 aur 420 = 4*105."
    ],
    "note": "Do consecutive resonant frequencies ka difference hi string ki lowest resonant (fundamental) frequency hota hai. Isliye Option (B) bilkul sahi hai.",
    "trick": "Fixed string me fundamental frequency f0 = Delta_f = 420 - 315 = 105 Hz."
  },
  {
    "key": "40gofagasoccupies224litresatntpthespecificheatcapacityofthegasatconstantvolumeis50jk1mol1ifthespeedofsoundinthisgasatntpis952ms1thentheheatcapacityatconstantpressureistakegasconstantr83jk1mol1",
    "steps": [
      "22.4 L at NTP par 1 mole gas hoti hai, isliye molar mass M = 4.0 g/mol = 4 * 10^-3 kg/mol. Speed of sound v = sqrt(gamma * R * T / M).",
      "T = 273 K par: gamma = (v^2 * M) / (R * T) = ((952)^2 * 4 * 10^-3) / (8.3 * 273) = 3625.2 / 2265.9 approx 1.60.",
      "Molar heat capacity at constant pressure Cp = gamma * Cv = 1.60 * 5.0 = 8.0 J K^-1 mol^-1."
    ],
    "note": "Speed of sound se gamma = 1.6 nikal kar Cp = gamma*Cv karne par 8.0 J K^-1 mol^-1 milta hai. Isliye Option (C) bilkul sahi hai.",
    "trick": "gamma = v^2 * M / (R * T), fir Cp = gamma * Cv lagao."
  },
  {
    "key": "aparallelplateaircapacitorhascapacitycdistanceofseparationbetweenplatesisdandpotentialdifferenceisappliedbetweentheplatesforceofattractionbetweentheplatesoftheparallelplateaircapacitoris",
    "steps": [
      "Capacitor ki ek plate par charge Q dusri plate ki field E = sigma / (2*epsilon0) me force feel karta hai: F = Q * E = Q^2 / (2 * A * epsilon0).",
      "Capacitance C = epsilon0 * A / d se A * epsilon0 = C * d aur charge Q = C * V hota hai.",
      "Values substitute karne par: F = (C * V)^2 / (2 * C * d) = C * V^2 / (2 * d)."
    ],
    "note": "Ek plate par field dusri plate se V/(2d) hoti hai, isliye F = Q*(V/(2d)) = C*V^2 / (2d). Isliye Option (D) bilkul sahi hai.",
    "trick": "Capacitor plates ke beech attractive force F = Q^2 / (2*C*d) = C*V^2 / (2*d)."
  },
  {
    "key": "ifpotentialinvoltsinaregionisexpressedasvxyz6xyy2yztheelectricfieldinncatpoint110is",
    "steps": [
      "Electric field potential gradient ka negative hoti hai: E = - ( (del V/del x)*i + (del V/del y)*j + (del V/del z)*k ).",
      "Partial derivatives: del V/del x = 6y, del V/del y = 6x - 1 + 2z, del V/del z = 2y.",
      "Point (1, 1, 0) par: del V/del x = 6, del V/del y = 6(1) - 1 + 0 = 5, del V/del z = 2(1) = 2. So E = -(6*i + 5*j + 2*k) N/C."
    ],
    "note": "Negative gradient lekar (1, 1, 0) put karne par E = -(6i + 5j + 2k) milta hai. Isliye Option (D) bilkul sahi hai.",
    "trick": "E = - grad(V); partial differentiation karke minus sign lagana mat bhoolna."
  },
  {
    "key": "aphotoelectricsurfaceisilluminatedsuccessivelybymonochromaticlightofwavelengthandifthemaximumkineticenergyoftheemittedphotoelectronsinthesecondcaseis3timesthatinthefirstcasetheworkfunctionofthesurfaceofthematerialishplancksconstantcspeedoflight",
    "steps": [
      "Einstein photoelectric equation: K_max = h*c/lambda - phi. First case me K1 = h*c/lambda - phi.",
      "Second case me wavelength lambda/2 hai: K2 = h*c/(lambda/2) - phi = 2*h*c/lambda - phi.",
      "Diya hai K2 = 3*K1, isliye 2*h*c/lambda - phi = 3*(h*c/lambda - phi) => 2*phi = h*c/lambda => phi = h*c / (2*lambda)."
    ],
    "note": "Photoelectric equation me K2 = 3*K1 rakh kar simplify karne se work function hc/(2*lambda) aata hai. Isliye Option (C) bilkul sahi hai.",
    "trick": "K2 = 2*E - phi = 3*(E - phi) => phi = E / 2 = h*c / (2*lambda)."
  },
  {
    "key": "inthespectrumofhydrogentheratioofthelongestwavelengthinthelymanseriestothelongestwavelengthinthebalmerseriesis",
    "steps": [
      "Longest wavelength lowest energy transition par hoti hai. Rydberg formula: 1/lambda = R*(1/n1^2 - 1/n2^2).",
      "Lyman series longest wavelength (n = 2 to 1): 1/lambda_L = R*(1/1 - 1/4) = 3*R/4 => lambda_L = 4/(3*R).",
      "Balmer series longest wavelength (n = 3 to 2): 1/lambda_B = R*(1/4 - 1/9) = 5*R/36 => lambda_B = 36/(5*R). Ratio lambda_L / lambda_B = (4/3) * (5/36) = 5/27."
    ],
    "note": "Lyman aur Balmer ke first line ke wavelengths ka ratio directly calculate karne par 5/27 aata hai. Isliye Option (B) bilkul sahi hai.",
    "trick": "Lyman max = 4/(3R), Balmer max = 36/(5R); Ratio = (4/3) * (5/36) = 5/27."
  },
  {
    "key": "physicsthecoefficientofperformanceofarefrigeratoris5ifthetemperatureinsidefreezeris20octhetemperatureofthesurroundingstowhichitrejectsheatis",
    "steps": [
      "Freezer temperature T2 = -20 deg C = 273 - 20 = 253 K. Surrounding temperature T1 maan lete hain.",
      "Refrigerator ka coefficient of performance beta = T2 / (T1 - T2) = 5.",
      "5 = 253 / (T1 - 253) => 5*T1 - 1265 = 253 => 5*T1 = 1518 => T1 = 303.6 K approx 304 K => T1 = 304 - 273 = 31 deg C."
    ],
    "note": "COP = T2/(T1 - T2) me absolute temperatures rakhne par surroundings ka temperature 31 deg C milta hai. Isliye Option (C) bilkul sahi hai.",
    "trick": "COP formula beta = T2 / (T1 - T2) me temperature hamesha Kelvin me rakhna mandatory hai!"
  },
  {
    "key": "ifthevelocityofaparticleisvatbt2whereaandbareconstantsthenthedistancetravelledbyitbetween1sand2sis",
    "steps": [
      "Distance travelled s = integral from t1 to t2 of v dt = integral from 1 to 2 of (A*t + B*t^2) dt.",
      "Integration karne par: s = [ (1/2)*A*t^2 + (1/3)*B*t^3 ] from 1 to 2.",
      "Limits put karne par: s = (1/2)*A*(2^2 - 1^2) + (1/3)*B*(2^3 - 1^3) = (3/2)*A + (7/3)*B."
    ],
    "note": "Velocity ko t = 1 se t = 2 tak integrate karne par seedha (3/2)*A + (7/3)*B milta hai. Isliye Option (A) bilkul sahi hai.",
    "trick": "s = integral v dt; limits 1 to 2 lagakar Delta(t^2)/2 = 3/2 aur Delta(t^3)/3 = 7/3 banta hai."
  },
  {
    "key": "ifthemagnitudeofsumoftwovectorsisequaltothemagnitudeofdifferenceofthetwovectorstheanglebetweenthesevectorsis",
    "steps": [
      "Diya gaya hai: |A + B| = |A - B|.",
      "Dono taraf square karne par: A^2 + B^2 + 2*A*B*cos(theta) = A^2 + B^2 - 2*A*B*cos(theta).",
      "Simplify karne par: 4*A*B*cos(theta) = 0 => cos(theta) = 0 => theta = 90 deg."
    ],
    "note": "Jab do vectors ke sum aur difference ka magnitude barabar ho, toh woh dono aapas me perpendicular (90 deg) hote hain. Isliye Option (D) bilkul sahi hai.",
    "trick": "|A + B| = |A - B| implies A . B = 0, yaani dono vectors perpendicular (90 deg) hain."
  },
  {
    "key": "aparticlemovessothatitspositionvectorisgivenbywhereisaconstantwhichofthefollowingistrue",
    "steps": [
      "Position vector r = cos(omega*t)*i + sin(omega*t)*j circular path ko represent karta hai.",
      "Velocity v = dr/dt = -omega*sin(omega*t)*i + omega*cos(omega*t)*j. Dot product r . v = 0 hone ke karan velocity r ke perpendicular hai.",
      "Acceleration a = dv/dt = -omega^2*(cos(omega*t)*i + sin(omega*t)*j) = -omega^2 * r, jo ki directly origin ki taraf directed (centripetal) hai."
    ],
    "note": "Dot product zero hone se velocity r ke perpendicular hai aur acceleration -r ke along origin ki aor directed hai. Isliye Option (A) bilkul sahi hai.",
    "trick": "Uniform circular motion me velocity tangential (perpendicular to r) aur acceleration centripetal (towards origin) hota hai."
  },
  {
    "key": "acarisnegotiatingacurvedroadofradiusrtheroadisbankedatananglethecoefficientoffrictionbetweenthetyresofthecarandtheroadissthemaximumsafevelocityonthisroadis",
    "steps": [
      "Banked road par maximum safe speed ke liye friction force down the incline act karta hai.",
      "Horizontal aur vertical forces balance karne par: N*sin(theta) + f*cos(theta) = m*v^2 / R aur N*cos(theta) - f*sin(theta) = m*g.",
      "Maximum static friction f = mu_s * N substitute karke divide karne par standard formula v_max = sqrt( R * g * (mu_s + tan(theta)) / (1 - mu_s * tan(theta)) ) prapt hota hai."
    ],
    "note": "Frictional banking balance se maximum safe speed ka standard NCERT formula Option (D) me diya gaya hai. Isliye Option (D) bilkul sahi hai.",
    "trick": "Max speed me numerator me (+) aur denominator me (-) sign aata hai: sqrt(R*g*(mu + tan(theta))/(1 - mu*tan(theta)))."
  },
  {
    "key": "aparticleofmass10gmovesalongacircleofradius64cmwithaconstanttangentialaccelerationwhatisthemagnitudeofthisaccelerationifthekineticenergyoftheparticlebecomesequalto8104jbytheendofthesecondrevolutionafterthebeginningofthemotion",
    "steps": [
      "Kinetic energy KE = (1/2)*m*v^2 = 8 * 10^-4 J se (1/2)*(10 * 10^-3)*v^2 = 8 * 10^-4 => v^2 = 0.16 m^2/s^2.",
      "2 revolutions me distance travelled s = 2 * (2*pi*R) = 4*pi*(0.064 m) = 0.256*pi m.",
      "Third equation of motion v^2 = u^2 + 2*a_t*s (u = 0) se: a_t = v^2 / (2*s) = 0.16 / (2 * 0.256 * pi) = 0.16 / (0.512 * 3.1416) = 0.16 / 1.608 = 0.1 m/s^2."
    ],
    "note": "Work-energy theorem ya v^2 = 2*a_t*s lagane se tangential acceleration exactly 0.1 m/s^2 aata hai. Isliye Option (C) bilkul sahi hai.",
    "trick": "W = F_t * s = Delta_KE => (m * a_t) * (4*pi*R) = KE_final."
  },
  {
    "key": "abodyofmass1kgbeginstomoveundertheactionofatimedependentforcewhereandareunitvectorsalongxandyaxiswhatpowerwillbedevelopedbytheforceatthetimet",
    "steps": [
      "Mass m = 1 kg ke liye acceleration a = F / m = 2t*i + 3t^2*j.",
      "Rest se start hone par velocity v = integral a dt = integral (2t*i + 3t^2*j) dt = t^2*i + t^3*j.",
      "Instantaneous power P = F . v = (2t*i + 3t^2*j) . (t^2*i + t^3*j) = (2t)*(t^2) + (3t^2)*(t^3) = (2t^3 + 3t^5) W."
    ],
    "note": "Force aur velocity ka dot product lene par developed power (2t^3 + 3t^5) W aati hai. Isliye Option (B) bilkul sahi hai.",
    "trick": "Power P = F . v; velocity nikaalne ke liye force ko integrate karo, fir dot product lo."
  }
];

const userQuestions = [
  {"key": "aplankwithaboxonitatoneendisgraduallyraisedabouttheotherendastheangleofinclinationwiththehorizontalreaches30otheboxstartstoslipandslides40mdowntheplankin40sthecoefficientsofstaticandkineticfrictionbetweentheboxandtheplankwillberespectively", "ans": "D"},
  {"key": "twoparticlesaandbmovewithconstantvelocitiesandattheinitialmomenttheirpositionvectorsareandrespectivelytheconditionforparticlesaandbfortheircollisionis", "ans": "C"},
  {"key": "theheartofamanpumps5litresofbloodthroughthearteriesperminuteatapressureof150mmofmercuryifthedensityofmercurybe136103kgm3andg10ms2thenthepowerinwattis", "ans": "C"},
  {"key": "aballisthrownverticallydownwardsfromaheightof20mwithaninitialvelocityv0itcollideswiththegroundlosses50percentofitsenergyincollisionandreboundstothesameheighttheinitialvelocityv0istakeg10ms2", "ans": "D"},
  {"key": "onafrictionlesssurfaceablockofmassmmovingatspeedvcollideselasticallywithanotherblockofsamemassmwhichisinitiallyatrestaftercollisionthefirstblockmovesatanangletoitsinitialdirectionandhasaspeedthesecondblocksspeedafterthecollisionis", "ans": "C"},
  {"key": "pointmassesm1andm2areplacedattheoppositeendsofarigidrodoflengthlandnegligiblemasstherodistobesetrotatingaboutanaxisperpendiculartoitthepositionofpointponthisrodthroughwhichtheaxisshouldpasssothattheworkrequiredtosettherodrotatingwithangularvelocity0isminimumisgivenby", "ans": "B"},
  {"key": "anautomobilemovesonaroadwithaspeedof54kmh1theradiusofitswheelsis045mandthemomentofinertiaofthewheelaboutitsaxisofrotationis3kgm2ifthevehicleisbroughttorestin15sthemagnitudeofaveragetorquetransmittedbyitsbrakestothewheelis", "ans": "C"},
  {"key": "aforceisactingatapointthevalueofforwhichangularmomentumaboutoriginisconservedis", "ans": "C"},
  {"key": "aremotesensingsatelliteofearthrevolvesinacircularorbitataheightof025106mabovethesurfaceofearthifearthsradiusis638106mandg98ms2thentheorbitalspeedofthesatelliteis", "ans": "C"},
  {"key": "asatellitesismovinginanellipticalorbitaroundtheearththemassofthesatelliteisverysmallcomparedtothemassoftheearththen", "ans": "B"},
  {"key": "thecylindricaltubeofaspraypumphasradiusroneendofwhichhasnfineholeseachofradiusrifthespeedoftheliquidinthetubeisvthespeedoftheejectionoftheliquidthroughtheholesis", "ans": "D"},
  {"key": "waterrisestoaheighthincapillarytubeifthelengthofcapillarytubeabovethesurfaceofwaterismadelessthanhthen", "ans": "D"},
  {"key": "thevalueofcoefficientofvolumeexpansionofglycerinis5104k1thefractionalchangeinthedensityofglycerinforariseof40ocinitstemperatureis", "ans": "D"},
  {"key": "theyoungsmodulusofsteelistwicethatofbrasstwowiresofsamelengthandofsameareaofcrosssectiononeofsteelandanotherofbrassaresuspendedfromthesameroofifwewantthelowerendsofthewirestobeatthesamelevelthentheweightsaddedtothesteelandbrasswiresmustbeintheratioof", "ans": "D"},
  {"key": "anidealgasiscompressedtohalfitsinitialvolumebymeansofseveralprocesseswhichoftheprocessresultsinthemaximumworkdoneonthegas", "ans": "C"},
  {"key": "twovesselsseparatelycontaintwoidealgasesaandbatthesametemperaturethepressureofabeingtwicethatofbundersuchconditionsthedensityofaisfoundtobe15timesthedensityofbtheratioofmolecularweightofaandbis", "ans": "D"},
  {"key": "aparticleisexecutingasimpleharmonicmotionitsmaximumaccelerationisandmaximumvelocityisthenitstimeperiodofvibrationwillbe", "ans": "B"},
  {"key": "astringisstretchedbetweenfixedpointsseparatedby750cmitisobservedtohaveresonantfrequenciesof420hzand315hztherearenootherresonantfrequenciesbetweenthesetwothelowestresonantfrequencyforthisstringis", "ans": "B"},
  {"key": "40gofagasoccupies224litresatntpthespecificheatcapacityofthegasatconstantvolumeis50jk1mol1ifthespeedofsoundinthisgasatntpis952ms1thentheheatcapacityatconstantpressureistakegasconstantr83jk1mol1", "ans": "C"},
  {"key": "aparallelplateaircapacitorhascapacitycdistanceofseparationbetweenplatesisdandpotentialdifferenceisappliedbetweentheplatesforceofattractionbetweentheplatesoftheparallelplateaircapacitoris", "ans": "D"},
  {"key": "ifpotentialinvoltsinaregionisexpressedasvxyz6xyy2yztheelectricfieldinncatpoint110is", "ans": "D"},
  {"key": "aphotoelectricsurfaceisilluminatedsuccessivelybymonochromaticlightofwavelengthandifthemaximumkineticenergyoftheemittedphotoelectronsinthesecondcaseis3timesthatinthefirstcasetheworkfunctionofthesurfaceofthematerialishplancksconstantcspeedoflight", "ans": "C"},
  {"key": "inthespectrumofhydrogentheratioofthelongestwavelengthinthelymanseriestothelongestwavelengthinthebalmerseriesis", "ans": "B"},
  {"key": "physicsthecoefficientofperformanceofarefrigeratoris5ifthetemperatureinsidefreezeris20octhetemperatureofthesurroundingstowhichitrejectsheatis", "ans": "C"},
  {"key": "ifthevelocityofaparticleisvatbt2whereaandbareconstantsthenthedistancetravelledbyitbetween1sand2sis", "ans": "A"},
  {"key": "ifthemagnitudeofsumoftwovectorsisequaltothemagnitudeofdifferenceofthetwovectorstheanglebetweenthesevectorsis", "ans": "D"},
  {"key": "aparticlemovessothatitspositionvectorisgivenbywhereisaconstantwhichofthefollowingistrue", "ans": "A"},
  {"key": "acarisnegotiatingacurvedroadofradiusrtheroadisbankedatananglethecoefficientoffrictionbetweenthetyresofthecarandtheroadissthemaximumsafevelocityonthisroadis", "ans": "D"},
  {"key": "aparticleofmass10gmovesalongacircleofradius64cmwithaconstanttangentialaccelerationwhatisthemagnitudeofthisaccelerationifthekineticenergyoftheparticlebecomesequalto8104jbytheendofthesecondrevolutionafterthebeginningofthemotion", "ans": "C"},
  {"key": "abodyofmass1kgbeginstomoveundertheactionofatimedependentforcewhereandareunitvectorsalongxandyaxiswhatpowerwillbedevelopedbytheforceatthetimet", "ans": "B"}
];

let errors = [];

if (results.length !== 30) {
  errors.push(`Expected 30 results, got ${results.length}`);
}

results.forEach((r, idx) => {
  const uq = userQuestions[idx];
  if (r.key !== uq.key) {
    errors.push(`Q${idx+1}: Key mismatch! Expected ${uq.key}, got ${r.key}`);
  }
  if (!Array.isArray(r.steps) || r.steps.length < 2 || r.steps.length > 3) {
    errors.push(`Q${idx+1}: Steps count should be 2 to 3, got ${r.steps ? r.steps.length : 0}`);
  }
  const expectedNoteMatch = `Option (${uq.ans}) bilkul sahi hai`;
  if (!r.note || !r.note.includes(expectedNoteMatch)) {
    errors.push(`Q${idx+1}: Note must explicitly state '${expectedNoteMatch}', got: ${r.note}`);
  }
  if (!r.trick || typeof r.trick !== 'string' || r.trick.trim().length === 0) {
    errors.push(`Q${idx+1}: Trick missing or empty`);
  }

  // Check for LaTeX in steps, note, trick
  const latexRegex = /(\\[a-zA-Z]+|\$\$|\$)/;
  r.steps.forEach((s, sIdx) => {
    if (latexRegex.test(s)) {
      errors.push(`Q${idx+1} Step ${sIdx+1} contains LaTeX: ${s}`);
    }
  });
  if (latexRegex.test(r.note)) {
    errors.push(`Q${idx+1} Note contains LaTeX: ${r.note}`);
  }
  if (latexRegex.test(r.trick)) {
    errors.push(`Q${idx+1} Trick contains LaTeX: ${r.trick}`);
  }
});

if (errors.length === 0) {
  console.log("ALL 30 QUESTIONS VALIDATED PERFECTLY! Zero errors found.");
} else {
  console.error("Validation failed with errors:", errors);
  process.exit(1);
}
