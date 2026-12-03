const fs = require('fs');

let code = fs.readFileSync('build_full_200q_set04.cjs', 'utf-8');

const replacements = [
  // 1. Physics replacements
  {
    target: /{ topic: 'Properties of Solids - Elongation Energy'[\s\S]*?trick: 'Stored Energy = \(1\/2\) F \* Delta L\.' }/,
    replacement: `{ topic: 'Properties of Solids - Young Modulus Graph', year: 'NEET 2021', q: 'In the stress-strain curve for a metallic wire within the linear elastic limit, the slope of the curve represents:', opts: ['Young modulus of elasticity', 'Bulk modulus', 'Modulus of rigidity', 'Poisson ratio'], ans: 1, steps: ['By Hooke law: Stress = Y * Strain.', 'Slope of Stress vs Strain curve = Stress / Strain = Young modulus (Y).'], note: 'Stress-strain graph ki slope linear region me Young modulus Y hoti hai.', trick: 'Slope of Stress-Strain = Young modulus.' }`
  },
  {
    target: /{ topic: 'Oscillations - Total Energy in SHM'[\s\S]*?trick: 'KE = PE at x = A \/ sqrt\(2\)\.' }/,
    replacement: `{ topic: 'Oscillations - Simple Pendulum in Lift', year: 'NEET 2022', q: 'A simple pendulum has time period T on Earth. If it is placed in an elevator accelerating vertically UPWARD with acceleration a = g, its new time period will be:', opts: ['T / sqrt(2)', 'T * sqrt(2)', '2 T', 'T / 2'], ans: 1, steps: ['Time period T = 2 pi sqrt(L / g_eff).', 'When elevator accelerates upward at a = g, effective gravity g_eff = g + a = 2 g.', 'New time period T_new = 2 pi sqrt(L / 2g) = T / sqrt(2).'], note: 'Lift upar accelerate kare toh g_eff = g + a ho jata hai, time period ghat jata hai.', trick: 'g_eff = 2g => T_new = T / sqrt(2).' }`
  },
  {
    target: /{ topic: 'Electrostatics - Dipole at Equatorial Point'[\s\S]*?trick: 'tau = 0, U = \+p E at 180 deg\.' }/,
    replacement: `{ topic: 'Electrostatics - Line Charge Electric Field', year: 'NEET 2020', q: 'The electric field magnitude E at a perpendicular distance r from an infinitely long straight wire carrying uniform linear charge density lambda is given by:', opts: ['lambda / (2 pi epsilon_0 r)', 'lambda / (4 pi epsilon_0 r^2)', 'lambda / (2 epsilon_0 r)', '2 lambda / (epsilon_0 r)'], ans: 1, steps: ['Applying Gauss law with a cylindrical Gaussian surface of radius r and length L:', 'E * (2 pi r L) = q_in / epsilon_0 = (lambda L) / epsilon_0.', 'E = lambda / (2 pi epsilon_0 r).'], note: 'Infinite straight wire ka field E = lambda / (2 pi eps0 r) distance r ke inversely proportional hota hai.', trick: 'Line charge = lambda / (2 pi eps_0 r).' }`
  },
  {
    target: /{ topic: 'Current Electricity - Internal Resistance by Voltmeter'[\s\S]*?trick: 'r = \(I1 R1 - I2 R2\) \/ \(I2 - I1\) = \(4 - 4\.5\) \/ \(0\.5 - 1\) = 1 ohm\.' }/,
    replacement: `{ topic: 'Current Electricity - Drift Velocity Formula', year: 'NEET 2021', q: 'The drift velocity (v_d) of electrons in a metallic conductor subjected to an electric field E with relaxation time tau is:', opts: ['(e * E * tau) / m', '(m * tau) / (e * E)', '(e * E) / (m * tau)', '(e * tau) / (m * E)'], ans: 1, steps: ['Electric force on electron F = -e E => acceleration a = -e E / m.', 'Average drift velocity v_d = a * tau = (e E tau) / m.'], note: 'Drift velocity v_d = e E tau / m direct NCERT formula hai.', trick: 'v_d = e E tau / m.' }`
  },
  {
    target: /{ topic: 'Magnetic Effects - Circular Coil Magnetic Field'[\s\S]*?trick: 'B = B0 \/ 8 => x = sqrt\(3\) R\.' }/,
    replacement: `{ topic: 'Magnetic Effects - Toroid Magnetic Field', year: 'NEET 2022', q: 'A toroid of mean radius r having N total turns carries a current I. The magnetic field B inside the empty space surrounded by the toroidal winding is:', opts: ['Zero', '(mu_0 N I) / (2 pi r)', '(mu_0 N I) / r', 'Infinite'], ans: 1, steps: ['Applying Ampere circuital law: inside the open space surrounded by the toroid (inner empty region), enclosed current I_enclosed = 0.', 'Hence, magnetic field B = 0 everywhere in the open interior and exterior space (field exists only inside the core of the toroid).'], note: 'Toroid ke empty inner space aur exterior space me B = 0 hota hai, sirf core ke andar B = mu_0 n I hota hai.', trick: 'Toroid empty interior = B is ZERO.' }`
  },
  {
    target: /{ topic: 'Work & Power - Variable Force Work'[\s\S]*?trick: 'W = \[x\^3 \+ x\^2\]_0\^2 = 8 \+ 4 = 12 J\.' }/,
    replacement: `{ topic: 'Work, Energy & Power - Centripetal Force Work', year: 'NEET 2020', q: 'The work done by the centripetal force on a body of mass m moving in a circular path of radius r with uniform speed v during one complete revolution is:', opts: ['Zero', '(m v^2 / r) * (2 pi r)', '(1/2) m v^2', '2 pi m v^2'], ans: 1, steps: ['Centripetal force is always directed radially towards the center of curvature.', 'Instantaneous displacement is tangential (perpendicular to centripetal force, theta = 90 deg).', 'Work done dW = F_c . ds = F_c * ds * cos(90 deg) = 0.'], note: 'Centripetal force displacement ke perpendicular hota hai, isliye work done hamesha ZERO hota hai.', trick: 'Centripetal work = ZERO.' }`
  },
  {
    target: /{ topic: 'Fluids - Excess Pressure inside Soap Bubble'[\s\S]*?trick: 'Soap bubble = 4T \/ r\.' }/,
    replacement: `{ topic: 'Properties of Fluids - Liquid Drop Excess Pressure', year: 'NEET 2021', q: 'The excess pressure (Delta P) inside a spherical liquid drop of mercury of radius R having surface tension T is:', opts: ['2 T / R', '4 T / R', 'T / (2 R)', 'T / R'], ans: 1, steps: ['A liquid drop has only ONE free liquid-air interface (its outer surface).', 'Excess pressure Delta P = 2 T / R. (In contrast, a soap bubble has two free interfaces, so Delta P = 4 T / R).'], note: 'Liquid drop me single surface hoti hai isliye 2T/R; soap bubble me 4T/R hota hai.', trick: 'Liquid drop = 2T / R.' }`
  },
  {
    target: /{ topic: 'Magnetic Effects - Solenoid Magnetic Field'[\s\S]*?trick: 'B = 4 pi e-7 \* 500 \* 4 = 2\.51 \* 10\^-3 T\.' }/,
    replacement: `{ topic: 'Magnetic Effects - Lorentz Force Radius', year: 'NEET 2023', q: 'A charged particle of mass m and charge q enters a uniform magnetic field B with velocity v perpendicular to the field lines. The radius of its circular orbit is:', opts: ['(m * v) / (q * B)', '(q * B) / (m * v)', '(q * v) / (m * B)', '(m * B) / (q * v)'], ans: 1, steps: ['Magnetic Lorentz force provides the necessary centripetal force: q v B = m v^2 / r.', 'Solving for radius: r = (m v) / (q B).'], note: 'Magnetic field me circular path ka radius r = mv / qB (momentum / qB) hota hai.', trick: 'r = m v / (q B).' }`
  },
  {
    target: /{ topic: 'Wave Optics - Central Bright Fringe Intensity'[\s\S]*?trick: 'I = 4 I0 \* \(3\/4\) = 3 I0\.' }/,
    replacement: `{ topic: 'Wave Optics - Fringe Width Proportionality', year: 'NEET 2022', q: 'In Young double slit experiment, if the wavelength of light lambda is doubled and the slit separation d is halved, the fringe width beta becomes:', opts: ['4 times', '2 times', 'Half (beta / 2)', 'Unchanged'], ans: 1, steps: ['Fringe width formula: beta = (lambda * D) / d.', 'New fringe width: beta_new = ((2 lambda) * D) / (d / 2) = 4 * (lambda D / d) = 4 beta.'], note: 'beta proportional to lambda / d. lambda 2x aur d 1/2x hone par beta 4 guna badh jayega.', trick: 'beta_new = 2 / (1/2) = 4 times.' }`
  },

  // 2. Chemistry replacements
  {
    target: /{ topic: 'Some Basic Concepts - Empirical Formula'[\s\S]*?trick: 'Mass 60 = 2 \* 30 => C2H4O2\.' }/,
    replacement: `{ topic: 'Some Basic Concepts - Limiting Reagent', year: 'NEET 2021', q: 'In the synthesis of ammonia: N2(g) + 3 H2(g) -> 2 NH3(g), if 28 g of N2 is reacted with 6 g of H2, the theoretical mass of NH3 formed is: (N = 14, H = 1)', opts: ['34 g', '17 g', '20 g', '28 g'], ans: 1, steps: ['Moles of N2 = 28 / 28 = 1.0 mol; Moles of H2 = 6 / 2 = 3.0 mol.', 'Stoichiometric ratio required: 1 mol N2 reacts with 3 mol H2.', 'Since both are present in exact stoichiometric proportions, neither is in excess.', 'Moles of NH3 formed = 2.0 mol => Mass = 2.0 * 17 = 34 g.'], note: '28g N2 aur 6g H2 exact ratio me hain, pura react karke 34g NH3 banate hain (Law of conservation of mass).', trick: '28 g + 6 g = 34 g NH3.' }`
  },
  {
    target: /{ topic: 'Chemical Bonding - Bond Order of O2\+ and O2-'[\s\S]*?trick: 'O2 = 2\.0, O2\+ = 2\.5, O2- = 1\.5\.' }/,
    replacement: `{ topic: 'Chemical Bonding - N2 Molecular Orbital', year: 'NEET 2022', q: 'According to Molecular Orbital Theory, the bond order and magnetic behavior of dinitrogen molecule (N2, 14 electrons) are:', opts: ['3.0 and Diamagnetic', '2.5 and Paramagnetic', '3.0 and Paramagnetic', '2.0 and Diamagnetic'], ans: 1, steps: ['Electronic configuration of N2 (14 e-): sigma1s^2 sigma*1s^2 sigma2s^2 sigma*2s^2 (pi2px^2 = pi2py^2) sigma2pz^2.', 'Bond order = (10 - 4) / 2 = 6 / 2 = 3.0.', 'All electrons are completely paired, so N2 is diamagnetic.'], note: 'N2 ka bond order 3.0 hota hai aur saare electrons paired hone ki wajah se diamagnetic hota hai.', trick: 'N2 = Bond order 3.0, Diamagnetic.' }`
  },
  {
    target: /{ topic: 'd-Block - Magnetic Moment of Fe2\+'[\s\S]*?trick: 'mu = sqrt\(n\(n\+2\)\) = sqrt\(24\) = 4\.90 BM\.' }/,
    replacement: `{ topic: 'd-Block - Magnetic Moment of Cr3+', year: 'NEET 2023', q: 'The spin-only magnetic moment of [Cr(H2O)6]^3+ ion is: (Atomic number of Cr = 24)', opts: ['3.87 BM', '4.90 BM', '2.84 BM', '1.73 BM'], ans: 1, steps: ['Cr: [Ar] 3d^5 4s^1 => Cr^3+: [Ar] 3d^3 (t2g^3 eg^0).', 'Number of unpaired electrons n = 3.', 'Spin-only magnetic moment mu = sqrt(n(n+2)) = sqrt(3 * 5) = sqrt(15) = 3.87 BM.'], note: 'Cr3+ me 3 unpaired electrons hote hain: mu = sqrt(15) = 3.87 BM.', trick: 'mu = sqrt(15) = 3.87 BM.' }`
  },
  {
    target: /{ topic: 'Organic Basics - Carbocation Stability'[\s\S]*?trick: 'Carbocation stability: 3 deg > 2 deg > 1 deg > methyl\.' }/,
    replacement: `{ topic: 'Organic Basics - Free Radical Stability', year: 'NEET 2021', q: 'The correct decreasing order of stability among alkyl free radicals is:', opts: ['(CH3)3C* > (CH3)2CH* > CH3CH2* > *CH3 (3 deg > 2 deg > 1 deg > methyl)', '*CH3 > CH3CH2* > (CH3)2CH* > (CH3)3C*', '(CH3)2CH* > (CH3)3C* > CH3CH2* > *CH3', '(CH3)3C* > *CH3 > (CH3)2CH* > CH3CH2*'], ans: 1, steps: ['Alkyl free radicals are electron-deficient and stabilized by hyperconjugation and +I effect of alkyl groups.', 'Tertiary (9 alpha-H) > Secondary (6 alpha-H) > Primary (3 alpha-H) > Methyl (0 alpha-H).'], note: 'Free radical stability order bhi carbocation jaisa 3 deg > 2 deg > 1 deg > methyl hota hai.', trick: 'Free radical = 3 deg > 2 deg > 1 deg > methyl.' }`
  },
  {
    target: /{ topic: 'Hydrocarbons - Anti-Markovnikov Peroxide Effect'[\s\S]*?trick: 'Propene \+ HBr \/ Peroxide = 1-bromopropane \(Free radical\)\.' }/,
    replacement: `{ topic: 'Hydrocarbons - Ethyne Ozonolysis', year: 'NEET 2022', q: 'Ozonolysis of ethyne (acetylene, HC#CH) followed by hydrolysis in the presence of zinc dust yields:', opts: ['Glyoxal (CHO-CHO)', 'Formic acid (HCOOH)', 'Oxalic acid', 'Formaldehyde'], ans: 1, steps: ['Ozonolysis of alkynes cleaves the triple bond partially under reductive conditions (Zn/H2O) to form 1,2-dicarbonyl compounds.', 'HC#CH + O3 -> Ozonide -> (with Zn/H2O) -> O=CH-CH=O (glyoxal / ethanedial).'], note: 'Acetylene ka ozonolysis reductive hydrolysis ke baad Glyoxal (CHO-CHO) deta hai.', trick: 'Ethyne ozonolysis = Glyoxal (CHO-CHO).' }`
  },
  {
    target: /{ topic: 'Aldehydes & Ketones - Cannizzaro Reaction'[\s\S]*?trick: 'No alpha-H = Cannizzaro \(Benzaldehyde, Formaldehyde\)\.' }/,
    replacement: `{ topic: 'Aldehydes & Ketones - Claisen-Schmidt Condensation', year: 'NEET 2021', q: 'Reaction between benzaldehyde (C6H5CHO) and acetophenone (C6H5COCH3) in the presence of dilute NaOH to form benzalacetophenone is an example of:', opts: ['Claisen-Schmidt (Cross-aldol) condensation', 'Cannizzaro reaction', 'Perkin reaction', 'Kolbe reaction'], ans: 1, steps: ['Benzaldehyde has no alpha-hydrogen; acetophenone has 3 alpha-hydrogens on the methyl group.', 'Acetophenone forms an enolate which attacks benzaldehyde, followed by dehydration to yield benzalacetophenone (chalcone).', 'This cross-aldol condensation between an aromatic aldehyde and a ketone is called Claisen-Schmidt condensation.'], note: 'Benzaldehyde + Acetophenone = Claisen-Schmidt condensation (Cross-aldol).', trick: 'Cross-aldol of aromatic aldehyde = Claisen-Schmidt.' }`
  },
  {
    target: /{ topic: 'Carboxylic Acids - HVZ Reaction Reagents'[\s\S]*?trick: 'HVZ = X2 \/ Red P, H2O\.' }/,
    replacement: `{ topic: 'Carboxylic Acids - Soda Lime Decarboxylation', year: 'NEET 2020', q: 'Heating sodium ethanoate (CH3COONa) with soda lime (NaOH + CaO in 3:1 ratio) produces:', opts: ['Methane (CH4) gas', 'Ethane (C2H6) gas', 'Carbon dioxide gas', 'Ethyne (C2H2) gas'], ans: 1, steps: ['Decarboxylation reaction: CH3COONa + NaOH -(CaO, heat)-> CH4 + Na2CO3.', 'The alkane formed contains ONE carbon less than the starting sodium carboxylate.', 'Hence, sodium ethanoate (2 carbons) produces methane (1 carbon).'], note: 'Soda lime decarboxylation me carboxyl group Na2CO3 banke nikal jata hai aur ek carbon kam alkane banta hai.', trick: 'CH3COONa + Soda lime = Methane (CH4).' }`
  },
  {
    target: /{ topic: 'Amines - Carbylamine Test'[\s\S]*?trick: '1 deg Amine \+ CHCl3 \+ KOH = Foul smelling isocyanide\.' }/,
    replacement: `{ topic: 'Amines - Diazotization of Aniline', year: 'NEET 2022', q: 'When aniline is treated with nitrous acid (NaNO2 + dilute HCl) at ice-cold temperature (273–278 K), the product obtained is:', opts: ['Benzenediazonium chloride (C6H5N2^+ Cl^-)', 'Phenol', 'Nitrobenzene', 'Chlorobenzene'], ans: 1, steps: ['Primary aromatic amine (aniline) reacts with nitrous acid at 0-5 deg C (273-278 K) to form stable arenediazonium salt: C6H5NH2 + NaNO2 + 2 HCl -> C6H5N2^+ Cl^- + NaCl + 2 H2O.', 'This process is called diazotization.'], note: 'Aniline ka ice-cold condition (0-5 deg C) par NaNO2+HCl se reaction Diazotization kehlata hai.', trick: 'Aniline + NaNO2/HCl (0-5 deg C) = Benzenediazonium chloride.' }`
  },
  {
    target: /{ topic: 'Amines - Basic Strength in Aqueous Phase'[\s\S]*?trick: 'Methyl = 213; Ethyl = 231\.' }/,
    replacement: `{ topic: 'Amines - Ethyl Amines Aqueous Basicity', year: 'NEET 2023', q: 'The correct order of basic strength of ethyl-substituted amines in aqueous solution is:', opts: ['(C2H5)2NH > (C2H5)3N > C2H5NH2 > NH3 (order: 2 deg > 3 deg > 1 deg > NH3)', '(C2H5)3N > (C2H5)2NH > C2H5NH2 > NH3', 'C2H5NH2 > (C2H5)2NH > (C2H5)3N > NH3', '(C2H5)2NH > C2H5NH2 > (C2H5)3N > NH3'], ans: 1, steps: ['In aqueous solution, basicity depends on inductive (+I), steric hindrance, and hydration effects.', 'For ethyl group, steric hindrance is moderate, giving the order: 2 deg (diethylamine) > 3 deg (triethylamine) > 1 deg (ethylamine) > NH3 (order 231).'], note: 'Ethyl substituted amines me aqueous order 231 hota hai: Diethyl (2 deg) > Triethyl (3 deg) > Ethyl (1 deg).', trick: 'Ethyl amines = 231 order.' }`
  },
  {
    target: /{ topic: 'Amines - Gabriel Phthalimide Synthesis'[\s\S]*?trick: 'Gabriel synthesis = Pure 1 deg aliphatic amines only\.' }/,
    replacement: `{ topic: 'Amines - Reduction of Nitrobenzene', year: 'NEET 2021', q: 'The most preferred laboratory method to reduce nitrobenzene (C6H5NO2) to aniline (C6H5NH2) uses:', opts: ['Fe / concentrated HCl', 'LiAlH4 in ether', 'H2 / Pt at room temperature', 'Na / ethanol'], ans: 1, steps: ['Reduction with iron scrap and hydrochloric acid (Fe + HCl) is preferred because FeCl2 formed gets hydrolyzed to release HCl during the reaction.', 'Thus, only a small amount of hydrochloric acid is required to initiate the reaction.'], note: 'Fe + conc. HCl sabse economical method hai nitrobenzene ko aniline me reduce karne ke liye.', trick: 'Nitrobenzene -> Aniline = Fe / conc. HCl.' }`
  },
  {
    target: /{ topic: 'Biomolecules - DNA vs RNA Nitrogenous Base'[\s\S]*?trick: 'RNA = Uracil; DNA = Thymine\.' }/,
    replacement: `{ topic: 'Biomolecules - Glucose Straight Chain Proof', year: 'NEET 2022', q: 'Prolonged heating of D-glucose with concentrated hydroiodic acid (HI) and red phosphorus yields:', opts: ['n-Hexane', 'Cyclohexane', 'Gluconic acid', 'Sorbitol'], ans: 1, steps: ['Heating glucose with HI and red P reduces all hydroxyl and carbonyl groups to hydrocarbons, yielding n-hexane (CH3-CH2-CH2-CH2-CH2-CH3).', 'This chemical reaction confirms that all six carbon atoms in glucose are linked in a continuous straight chain.'], note: 'Glucose ko HI ke sath heat karne par n-hexane banta hai jo straight chain structure prove karta hai.', trick: 'Glucose + HI -> n-Hexane.' }`
  },
  {
    target: /{ topic: 'Structure of Atom - Heisenberg Uncertainty'[\s\S]*?trick: 'Delta x = 0 => Delta p = infinity\.' }/,
    replacement: `{ topic: 'Structure of Atom - de Broglie Electron Wavelength', year: 'NEET 2020', q: 'The de Broglie wavelength associated with an electron accelerated from rest through a potential difference of 100 V is approximately:', opts: ['0.123 nm (1.23 Angstrom)', '1.23 nm', '0.0123 nm', '12.3 nm'], ans: 1, steps: ['De Broglie wavelength for accelerated electron: lambda = 1.227 / sqrt(V) nm.', 'For V = 100 V: lambda = 1.227 / sqrt(100) = 1.227 / 10 = 0.1227 nm ~= 0.123 nm.'], note: 'Electron ke liye direct formula: lambda = 12.27 / sqrt(V) Angstrom = 1.227 / sqrt(V) nm.', trick: 'lambda = 1.227 / sqrt(100) = 0.123 nm.' }`
  },
  {
    target: /{ topic: 'Equilibrium - Solubility Product of BaSO4'[\s\S]*?trick: 'Ksp = S\^2 = 1\.0 \* 10\^-10\.' }/,
    replacement: `{ topic: 'Equilibrium - Solubility Product of A2B Salt', year: 'NEET 2021', q: 'For a sparingly soluble salt of type A2B (such as Ag2CrO4) with molar solubility S, the solubility product Ksp is given by:', opts: ['4 S^3', '27 S^4', 'S^2', '2 S^2'], ans: 1, steps: ['Dissociation: A2B(s) <=> 2 A^+(aq) + B^2-(aq).', '[A^+] = 2 S and [B^2-] = S.', 'Ksp = [A^+]^2 * [B^2-] = (2 S)^2 * S = 4 S^2 * S = 4 S^3.'], note: 'A2B ya AB2 salt ke liye Ksp = 4 S^3 hota hai; AB ke liye S^2 aur AB3 ke liye 27 S^4 hota hai.', trick: 'A2B salt = 4 S^3.' }`
  },
  {
    target: /{ topic: 'Coordination - Primary vs Secondary Valency'[\s\S]*?trick: 'Secondary valency = Coordination number \(non-ionizable\)\.' }/,
    replacement: `{ topic: 'Coordination - Chelate Effect', year: 'NEET 2022', q: 'Coordination complexes containing polydentate chelating ligands (such as [Co(en)3]^3+) are exceptionally MORE stable than complexes containing monodentate ligands (like [Co(NH3)6]^3+). This phenomenon is called the:', opts: ['Chelate effect (driven by positive entropy change)', 'Trans effect', 'Jahn-Teller distortion', 'Inert pair effect'], ans: 1, steps: ['When a multidentate chelating ligand coordinates, it forms ring structures with the central metal ion.', 'Chelic displacement replaces multiple monodentate ligands, increasing the total number of free molecules and leading to a large positive entropy change (Delta S > 0, making Delta G more negative).', 'This thermodynamic stabilization is termed the chelate effect.'], note: 'Chelating ligands ring banate hain aur entropy badhate hain jisse complex super stable hota hai (Chelate effect).', trick: 'Chelate effect = High stability due to ring formation & +Delta S.' }`
  },
  {
    target: /{ topic: 'Hydrocarbons - Aromaticity Huckel Rule'[\s\S]*?trick: 'Aromatic = \(4n \+ 2\) pi electrons\.' }/,
    replacement: `{ topic: 'Hydrocarbons - Friedel-Crafts Catalyst Role', year: 'NEET 2020', q: 'In the Friedel-Crafts alkylation of benzene with chloromethane (CH3Cl), the role of anhydrous AlCl3 is to:', opts: ['Generate the methyl carbocation (CH3^+) electrophile', 'Act as a nucleophile', 'Reduce the benzene ring', 'Absorb moisture only'], ans: 1, steps: ['Anhydrous AlCl3 is an electron-deficient Lewis acid.', 'It coordinates with chlorine from CH3Cl to form the complex [AlCl4]^- while generating the strong methyl cation (CH3^+) electrophile to attack benzene.'], note: 'Anhydrous AlCl3 Lewis acid banke CH3+ electrophile generate karta hai.', trick: 'AlCl3 generates CH3+ electrophile.' }`
  },
  {
    target: /{ topic: 'Haloalkanes - Dow Process Chlorobenzene'[\s\S]*?trick: 'Chlorobenzene -> Phenol \(623 K, 300 atm\) = Dow process\.' }/,
    replacement: `{ topic: 'Haloalkanes - Wurtz-Fittig Reaction', year: 'NEET 2021', q: 'Reaction of a mixture of chlorobenzene and chloromethane with sodium metal in dry ether produces toluene. This reaction is called:', opts: ['Wurtz-Fittig reaction', 'Fittig reaction', 'Wurtz reaction', 'Sandmeyer reaction'], ans: 1, steps: ['Wurtz reaction: two alkyl halides + 2 Na -> alkane.', 'Fittig reaction: two aryl halides + 2 Na -> diphenyl.', 'Wurtz-Fittig reaction: an alkyl halide + an aryl halide + 2 Na -> alkylbenzene (toluene).'], note: 'Aryl halide + Alkyl halide + Na in ether = Wurtz-Fittig reaction.', trick: 'Aryl + Alkyl + Na = Wurtz-Fittig.' }`
  },
  {
    target: /{ topic: 'Amines - Hinsberg Reagent'[\s\S]*?trick: 'Hinsberg = Benzenesulfonyl chloride\.' }/,
    replacement: `{ topic: 'Amines - Carbylamine vs Mustard Oil Test', year: 'NEET 2022', q: 'When a primary amine is heated with carbon disulfide (CS2) followed by mercuric chloride (HgCl2), an alkyl isothiocyanate with the characteristic odor of mustard oil is formed. This test is called:', opts: ['Hofmann mustard oil reaction', 'Carbylamine test', 'Hinsberg test', 'Libermann nitroso reaction'], ans: 1, steps: ['R-NH2 + S=C=S -> R-NH-CS-SH -(HgCl2)-> R-N=C=S (alkyl isothiocyanate) + HgS + 2 HCl.', 'This reaction produces a pungent smell like mustard oil and is specific to primary amines (Hofmann mustard oil reaction).'], note: 'Primary amine + CS2 + HgCl2 se alkyl isothiocyanate banta hai jiski mustard oil jaisi smell hoti hai.', trick: 'Mustard oil test = Primary amines.' }`
  },
  {
    target: /{ topic: 'Amines - Hoffmann Bromamide Reaction'[\s\S]*?trick: 'Hoffmann bromamide = 1 carbon less amine\.' }/,
    replacement: `{ topic: 'Amines - Azo Dye Coupling Reaction', year: 'NEET 2023', q: 'Benzenediazonium chloride reacts with phenol in a mild alkaline medium (pH 9–10) to produce an orange colored precipitate of p-hydroxyazobenzene. This reaction is an example of an:', opts: ['Electrophilic aromatic substitution (Azo coupling)', 'Nucleophilic aromatic substitution', 'Free radical substitution', 'Electrophilic addition'], ans: 1, steps: ['The arenediazonium cation (C6H5-N#N^+) acts as a weak electrophile.', 'In alkaline medium, phenol is converted to the highly activated phenoxide ion.', 'Electrophilic attack occurs exclusively at the para position to form p-hydroxyazobenzene (orange azo dye).'], note: 'Benzenediazonium salt ka phenol ke sath coupling reaction Electrophilic aromatic substitution hota hai.', trick: 'Azo dye formation = Electrophilic aromatic substitution.' }`
  },
  {
    target: /{ topic: 'Coordination - Linkage Isomerism'[\s\S]*?trick: 'Ambidentate ligand = Linkage isomerism\.' }/,
    replacement: `{ topic: 'Coordination - Coordination Isomerism', year: 'NEET 2021', q: 'The pair of complex compounds [Co(NH3)6][Cr(CN)6] and [Cr(NH3)6][Co(CN)6] represents an example of:', opts: ['Coordination isomerism', 'Linkage isomerism', 'Ionization isomerism', 'Hydrate isomerism'], ans: 1, steps: ['Coordination isomerism occurs in compounds containing both complex cation and complex anion.', 'It arises from the interchange of ligands between the two coordination spheres: NH3 coordinated to Co and CN^- to Cr in one isomer, and vice versa in the other.'], note: 'Jab cation aur anion dono coordination complexes hon aur ligands interchange ho jayein, use Coordination Isomerism kehte hain.', trick: 'Interchange of ligands between complex ions = Coordination isomerism.' }`
  },
  {
    target: /{ topic: 'Biomolecules - Reducing vs Non-reducing Sugar'[\s\S]*?trick: 'Sucrose = Non-reducing sugar\.' }/,
    replacement: `{ topic: 'Biomolecules - Glycogen Animal Starch', year: 'NEET 2020', q: 'The major storage polysaccharide in animal cells, also known as "animal starch", stored predominantly in liver and muscles is:', opts: ['Glycogen', 'Amylose', 'Cellulose', 'Chitin'], ans: 1, steps: ['Glycogen is a branched polymer of alpha-D-glucose similar in structure to amylopectin, but more extensively branched.', 'It is stored in liver and skeletal muscles to supply glucose upon glucagon/epinephrine stimulation.'], note: 'Animals me glucose Glycogen (animal starch) ke roop me liver aur muscles me store hota hai.', trick: 'Animal starch = Glycogen.' }`
  },
  {
    target: /{ topic: 'Aldehydes - Aldol Condensation Condition'[\s\S]*?trick: 'Aldol = Requires alpha-hydrogen\.' }/,
    replacement: `{ topic: 'Aldehydes - Rosenmund Reduction', year: 'NEET 2021', q: 'Catalytic hydrogenation of benzoyl chloride using H2 gas over palladium catalyst supported on barium sulfate (Pd-BaSO4) poisoned with sulfur or quinoline yields benzaldehyde. This reaction is known as:', opts: ['Rosenmund reduction', 'Stephen reduction', 'Etard reaction', 'Gattermann-Koch reaction'], ans: 1, steps: ['Acyl chloride (R-COCl) is selectively reduced to aldehyde (R-CHO) by H2 over Pd-BaSO4.', 'BaSO4 poisoned with sulfur or quinoline partially deactivates the catalyst, preventing further reduction of aldehyde to alcohol (Rosenmund reduction).'], note: 'Acid chloride ko aldehyde me convert karne ke liye H2 / Pd-BaSO4 use hota hai jise Rosenmund reduction kehte hain.', trick: 'RCOCl -> RCHO (Pd-BaSO4) = Rosenmund reduction.' }`
  },

  // 3. Botany replacements
  {
    target: /{ topic: 'Morphology - Pneumatophores'[\s\S]*?trick: 'Pneumatophores = Rhizophora \(halophyte\)\.' }/,
    replacement: `{ topic: 'Morphology - Stilt Roots in Maize', year: 'NEET 2021', q: 'In maize and sugarcane, supportive roots that arise obliquely from the lower nodes of the stem to anchor the plant in soil are called:', opts: ['Stilt roots', 'Prop roots', 'Pneumatophores', 'Nodulated roots'], ans: 1, steps: ['Stilt roots arise from the basal nodes of the stem in tall grasses like maize (Zea mays) and sugarcane to provide mechanical support.', 'Prop roots arise from horizontal branches in banyan trees (Ficus).'], note: 'Maize aur sugarcane ke lower stem nodes se nikalne wali supporting roots Stilt roots kehlati hain.', trick: 'Maize lower nodes = Stilt roots.' }`
  },
  {
    target: /{ topic: 'Cell Cycle - Pachytene Crossing Over'[\s\S]*?trick: 'Crossing over = Pachytene\.' }/,
    replacement: `{ topic: 'Cell Cycle - Zygotene Synapsis', year: 'NEET 2022', q: 'During prophase I of meiosis, the pairing of homologous chromosomes (synapsis) accompanied by the formation of synaptonemal complex takes place during:', opts: ['Zygotene stage', 'Pachytene stage', 'Diplotene stage', 'Diakinesis stage'], ans: 1, steps: ['During zygotene stage of Prophase I, chromosomes start pairing together, a process called synapsis.', 'The complex structure formed by a pair of synapsed homologous chromosomes is called a synaptonemal complex (bivalent/tetrad).'], note: 'Synapsis aur synaptonemal complex Zygotene stage me banta hai.', trick: 'Synapsis = Zygotene.' }`
  },
  {
    target: /{ topic: 'Respiration - Respiratory Quotient of Fats'[\s\S]*?trick: 'RQ: Carbohydrates = 1\.0, Fats = 0\.7, Proteins = 0\.9\.' }/,
    replacement: `{ topic: 'Respiration - RQ of Organic Acids', year: 'NEET 2023', q: 'When organic acids like malic acid (C4H6O5) are broken down as respiratory substrates in succulents, the Respiratory Quotient (RQ) is:', opts: ['Greater than 1 (approx 1.33)', 'Less than 1 (approx 0.7)', 'Equal to 1.0', 'Zero'], ans: 1, steps: ['Equation: C4H6O5 + 3 O2 -> 4 CO2 + 3 H2O.', 'RQ = CO2 evolved / O2 consumed = 4 / 3 = 1.33.', 'Because organic acids contain high internal oxygen content, less external O2 is required, making RQ > 1.'], note: 'Organic acids ka RQ 1 se zyada (> 1) hota hai kyunki inme oxygen pehle se zyada hota hai.', trick: 'RQ of organic acids = > 1 (approx 1.33).' }`
  },
  {
    target: /{ topic: 'Molecular Genetics - Hershey-Chase Experiment'[\s\S]*?trick: 'DNA = 32P; Protein coat = 35S\.' }/,
    replacement: `{ topic: 'Molecular Genetics - Meselson-Stahl Heavy Isotope', year: 'NEET 2020', q: 'In their 1958 experiment proving the semiconservative replication of DNA, Matthew Meselson and Franklin Stahl grew E. coli in a culture medium containing the heavy isotope:', opts: ['15_N (as 15NH4Cl)', '32_P', '35_S', '14_C'], ans: 1, steps: ['Meselson and Stahl grew E. coli for many generations in a medium where the only nitrogen source was ^15NH4Cl (^15N is a stable heavy isotope, not radioactive).', 'DNA density was separated and analyzed using CsCl equilibrium density gradient centrifugation.'], note: 'Meselson aur Stahl ne ^15N heavy nitrogen isotope use kiya tha (ye radioactive nahi hota!).', trick: 'Meselson-Stahl = 15N heavy isotope (CsCl gradient).' }`
  },
  {
    target: /{ topic: 'Microbes - Statins Mechanism'[\s\S]*?trick: 'Statins = Inhibit HMG-CoA reductase \(Monascus purpureus\)\.' }/,
    replacement: `{ topic: 'Microbes - Streptokinase Clot Buster', year: 'NEET 2021', q: 'The enzyme streptokinase, widely used as a "clot buster" to remove clots from blood vessels of patients suffering from myocardial infarction, is produced by:', opts: ['Streptococcus bacteria', 'Clostridium butyricum', 'Aspergillus niger', 'Trichoderma polysporum'], ans: 1, steps: ['Streptokinase produced by the bacterium Streptococcus and modified by genetic engineering is used as a clot buster for clearing thrombi in myocardial infarction patients.'], note: 'Streptokinase clot-buster enzyme bacterium Streptococcus se banta hai.', trick: 'Clot buster = Streptokinase (Streptococcus).' }`
  },
  {
    target: /{ topic: 'Ecology - Gause Competitive Exclusion'[\s\S]*?trick: 'Competitive exclusion = Inferior eliminated\.' }/,
    replacement: `{ topic: 'Ecology - Resource Partitioning MacArthur', year: 'NEET 2022', q: 'Robert MacArthur showed that five closely related species of warblers living on the same spruce tree could avoid competition and coexist due to:', opts: ['Behavioral differences in foraging habits (Resource partitioning)', 'Different breeding seasons only', 'Predation pressure', 'Mutualistic interactions'], ans: 1, steps: ['MacArthur demonstrated that species competing for the same resource can avoid exclusion and coexist by choosing different times for feeding or different foraging patterns (Resource partitioning).'], note: 'Warbler birds ek hi tree par Resource Partitioning ke through competition avoid karke saath rehti hain.', trick: 'Warblers coexistence = Resource partitioning (MacArthur).' }`
  },
  {
    target: /{ topic: 'Photosynthesis - Calvin Cycle Primary CO2 Acceptor'[\s\S]*?trick: 'C3 acceptor = RuBP \(5C\)\.' }/,
    replacement: `{ topic: 'Photosynthesis - C4 Mesophyll Fixation', year: 'NEET 2023', q: 'In C4 plants, initial carbon dioxide fixation occurs in mesophyll cells catalyzed by the enzyme:', opts: ['PEP carboxylase (PEPcase)', 'RuBisCO', 'Pyruvate dehydrogenase', 'Carbonic anhydrase'], ans: 1, steps: ['In mesophyll cells of C4 plants, CO2 is fixed by combining with phosphoenolpyruvate (PEP, 3C) catalyzed by PEP carboxylase (PEPcase) to form oxaloacetic acid (OAA, 4C).', 'RuBisCO is completely absent in mesophyll cells of C4 plants and is localized exclusively in bundle sheath cells.'], note: 'C4 plants ke mesophyll cells me PEPcase hota hai aur RuBisCO bundle sheath cells me hota hai.', trick: 'C4 mesophyll = PEPcase; Bundle sheath = RuBisCO.' }`
  },
  {
    target: /{ topic: 'Respiration - Link Reaction Enzyme'[\s\S]*?trick: 'Link reaction = Pyruvate dehydrogenase\.' }/,
    replacement: `{ topic: 'Respiration - TCA Cycle First Step', year: 'NEET 2020', q: 'In the first reaction of the Krebs cycle (citric acid cycle), acetyl CoA condenses with oxaloacetate (OAA) and water to form citric acid, catalyzed by:', opts: ['Citrate synthase', 'Aconitase', 'Isocitrate dehydrogenase', 'Succinate thiokinase'], ans: 1, steps: ['Acetyl CoA (2C) + Oxaloacetic acid (4C) + H2O -(Citrate synthase)-> Citric acid (6C) + CoA-SH.', 'This is the initial condensation reaction of the citric acid cycle occurring in the mitochondrial matrix.'], note: 'Krebs cycle ka pehla step Acetyl CoA + OAA -> Citric acid enzyme Citrate synthase karwata hai.', trick: 'First step of TCA = Citrate synthase.' }`
  },
  {
    target: /{ topic: 'Genetics - Sickle Cell Anemia Mutation'[\s\S]*?trick: 'Sickle cell = Glutamic acid replaced by Valine at position 6\.' }/,
    replacement: `{ topic: 'Genetics - Phenylketonuria Inborn Error', year: 'NEET 2021', q: 'Phenylketonuria (PKU) is an autosomal recessive inborn error of metabolism caused by mutation in the gene coding for the liver enzyme:', opts: ['Phenylalanine hydroxylase', 'Tyrosinase', 'Homogentisate oxidase', 'Hexosaminidase A'], ans: 1, steps: ['Phenylketonuria is caused by deficiency of phenylalanine hydroxylase, which normally converts phenylalanine into tyrosine.', 'Accumulated phenylalanine is converted into phenylpyruvic acid and related derivatives, leading to severe mental retardation and hypopigmentation.'], note: 'Phenylketonuria Phenylalanine hydroxylase enzyme ki kami se hota hai.', trick: 'Phenylketonuria = Phenylalanine hydroxylase deficiency.' }`
  },
  {
    target: /{ topic: 'Biotechnology - Gel Electrophoresis DNA Staining'[\s\S]*?trick: 'DNA visualization = Ethidium bromide \+ UV light \(orange bands\)\.' }/,
    replacement: `{ topic: 'Biotechnology - Thermostable Taq Polymerase', year: 'NEET 2022', q: 'The thermostable DNA polymerase (Taq polymerase) used in the extension step of Polymerase Chain Reaction (PCR) is isolated from:', opts: ['Thermus aquaticus (a thermophilic bacterium)', 'Bacillus thuringiensis', 'Agrobacterium tumefaciens', 'Escherichia coli'], ans: 1, steps: ['Taq polymerase remains active during the high temperature denaturation step (94-96 deg C) of PCR.', 'It is isolated from the thermophilic bacterium Thermus aquaticus living in hot sulfur springs.'], note: 'PCR me use hone wala Taq polymerase thermophilic bacterium Thermus aquaticus se milta hai.', trick: 'Taq polymerase = Thermus aquaticus.' }`
  },
  {
    target: /{ topic: 'Ecology - In-situ vs Ex-situ Conservation'[\s\S]*?trick: 'Botanical garden \/ Zoo = Ex-situ conservation\.' }/,
    replacement: `{ topic: 'Ecology - Biodiversity Hotspots in India', year: 'NEET 2020', q: 'Which of the following globally recognized biodiversity hotspots covers parts of the Indian subcontinent?', opts: ['Western Ghats and Sri Lanka', 'Sahara Desert', 'Amazon Basin', 'Australian Outback'], ans: 1, steps: ['India contains 3 major global biodiversity hotspots with exceptionally high species richness and endemism: Western Ghats and Sri Lanka, Indo-Burma, and the Himalayas.'], note: 'India ke 3 key hotspots: Western Ghats, Indo-Burma, aur Himalayas.', trick: 'Hotspots in India = Western Ghats, Himalayas, Indo-Burma.' }`
  },

  // 4. Zoology replacements
  {
    target: /{ topic: 'Locomotion - Sliding Filament Theory Troponin'[\s\S]*?trick: 'Ca2\+ binds to Troponin -> uncovers actin sites\.' }/,
    replacement: `{ topic: 'Locomotion - Sarcomere Functional Unit', year: 'NEET 2021', q: 'In human skeletal muscle, the anatomical and functional unit of myofibril contraction located between two successive Z-lines is called a:', opts: ['Sarcomere', 'Sarcolemma', 'Sarcoplasmic reticulum', 'Fascia'], ans: 1, steps: ['The portion of the myofibril between two successive Z-lines is considered as the functional unit of contraction and is called a sarcomere.', 'During contraction, sarcomere shortens while A-band remains constant in length.'], note: 'Do successive Z-lines ke beech ka functional unit Sarcomere kehlata hai.', trick: 'Unit of contraction = Sarcomere (between 2 Z-lines).' }`
  },
  {
    target: /{ topic: 'Locomotion - Synovial Joint Knee'[\s\S]*?trick: 'Knee joint = Hinge joint\.' }/,
    replacement: `{ topic: 'Locomotion - Atlas and Axis Pivot Joint', year: 'NEET 2022', q: 'The joint between the first cervical vertebra (atlas) and the second cervical vertebra (axis) that allows rotational "no" movement of the head is a:', opts: ['Pivot synovial joint', 'Hinge joint', 'Saddle joint', 'Fibrous joint'], ans: 1, steps: ['The odontoid process of axis fits into the ring formed by atlas and transverse ligament.', 'This constitutes a pivot synovial joint allowing rotational movement of the head around a vertical axis.'], note: 'Atlas aur Axis ke beech ka joint Pivot joint hota hai.', trick: 'Atlas - Axis = Pivot joint.' }`
  },
  {
    target: /{ topic: 'Neural Control - Action Potential Depolarization'[\s\S]*?trick: 'Depolarization = Rapid Na\+ influx\.' }/,
    replacement: `{ topic: 'Neural Control - Resting Membrane Potential Na-K Pump', year: 'NEET 2020', q: 'The resting membrane potential (-70 mV) of an axon is actively maintained by the electrogenic Na+/K+ ATPase pump which transports:', opts: ['3 Na^+ outwards for every 2 K^+ inwards consuming 1 ATP', '2 Na^+ outwards for 3 K^+ inwards', '3 Na^+ inwards for 2 K^+ outwards', 'Equal numbers of Na^+ and K^+'], ans: 1, steps: ['The Na+/K+ pump expels 3 Na^+ ions to the extracellular fluid for every 2 K^+ ions imported into the axoplasm.', 'This generates a net outward current, keeping the axoplasm negative relative to extracellular fluid.'], note: 'Na-K pump: 3 Na+ bahar aur 2 K+ andar per ATP.', trick: 'Na-K Pump = 3 Na+ out, 2 K+ in.' }`
  },
  {
    target: /{ topic: 'Reproductive Health - Copper-T Contraceptive Mechanism'[\s\S]*?trick: 'Cu-IUD = Suppresses sperm motility\.' }/,
    replacement: `{ topic: 'Reproductive Health - Hormone Releasing IUDs', year: 'NEET 2021', q: 'Which of the following is a HORMONE-RELEASING Intrauterine Device (IUD) that makes the uterus unsuitable for implantation and the cervix hostile to sperms?', opts: ['LNG-20 (and Progestasert)', 'CuT 380A', 'Multiload 375', 'Lippes loop'], ans: 1, steps: ['Hormone-releasing IUDs (Progestasert, LNG-20) slowly release levonorgestrel (progesterone).', 'They make the uterus unsuitable for implantation and thicken cervical mucus to block sperm entry.'], note: 'Hormone releasing IUDs = LNG-20 aur Progestasert. Non-medicated = Lippes loop; Copper = CuT.', trick: 'Hormone IUD = LNG-20.' }`
  },
  {
    target: /{ topic: 'Evolution - Hardy-Weinberg Heterozygote Frequency'[\s\S]*?trick: 'Heterozygotes = 2 \* 0\.6 \* 0\.4 = 0\.48\.' }/,
    replacement: `{ topic: 'Evolution - Hardy-Weinberg Recessive Allele', year: 'NEET 2022', q: 'In a human population in Hardy-Weinberg equilibrium, 16% of individuals exhibit an autosomal recessive trait (q^2 = 0.16). The frequency of the dominant allele (p) in this population is:', opts: ['0.60 (60%)', '0.40 (40%)', '0.84 (84%)', '0.36 (36%)'], ans: 1, steps: ['q^2 = 0.16 => q = sqrt(0.16) = 0.40.', 'Since p + q = 1, frequency of dominant allele p = 1 - 0.40 = 0.60 (60%).'], note: 'q^2 = 0.16 => q = 0.4. Formula: p = 1 - q = 1 - 0.4 = 0.6.', trick: 'q^2 = 0.16 => q = 0.4 => p = 0.6.' }`
  },
  {
    target: /{ topic: 'Human Health - Typhoid Confirmation Test'[\s\S]*?trick: 'Typhoid = Widal test\.' }/,
    replacement: `{ topic: 'Human Health - Pneumonia Pathogens', year: 'NEET 2020', q: 'Pneumonia in humans, characterized by infection and fluid accumulation in the pulmonary alveoli leading to severe respiratory distress, is caused by:', opts: ['Streptococcus pneumoniae and Haemophilus influenzae', 'Salmonella typhi', 'Rhino viruses', 'Plasmodium falciparum'], ans: 1, steps: ['Pneumonia is an infectious disease of lungs caused by bacteria like Streptococcus pneumoniae and Haemophilus influenzae.', 'Alveoli get filled with inflammatory fluid leading to severe breathing problems, with fingernails turning bluish-gray in severe cases.'], note: 'Pneumonia Streptococcus pneumoniae aur Haemophilus influenzae se hota hai.', trick: 'Pneumonia = Streptococcus pneumoniae & H. influenzae.' }`
  },
  {
    target: /{ topic: 'Human Health - HIV Helper T Cells Target'[\s\S]*?trick: 'HIV destroys = T-helper \(CD4\+\) lymphocytes\.' }/,
    replacement: `{ topic: 'Human Health - ELISA Principle', year: 'NEET 2021', q: 'Enzyme-Linked Immunosorbent Assay (ELISA), widely used as a frontline diagnostic screening test for HIV infection, is based on the principle of:', opts: ['Antigen-Antibody interaction', 'DNA hybridization', 'Complementary base pairing', 'Reverse transcription'], ans: 1, steps: ['ELISA is a biochemical assay based on specific antigen-antibody interaction.', 'Infection by pathogens can be detected by the presence of antigens (proteins, glycoproteins) or by detecting antibodies synthesized against the pathogen.'], note: 'ELISA ka fundamental principle Antigen-Antibody interaction par based hota hai.', trick: 'ELISA = Antigen-Antibody interaction.' }`
  },
  {
    target: /{ topic: 'Biotech Applications - ADA Deficiency Gene Therapy'[\s\S]*?trick: 'First gene therapy = ADA deficiency \(1990\)\.' }/,
    replacement: `{ topic: 'Biotech Applications - Transgenic Cow Rosie', year: 'NEET 2022', q: 'In 1997, the first transgenic cow named "Rosie" was produced. Its milk was nutritionally superior to natural cow milk because it contained 2.4 g/L of:', opts: ['Human alpha-lactalbumin', 'Human insulin', 'Alpha-1-antitrypsin', 'Human growth hormone'], ans: 1, steps: ['The first transgenic cow, Rosie, produced human protein-enriched milk (2.4 grams per liter).', 'The milk contained the human gene for alpha-lactalbumin and was nutritionally a more balanced product for human babies than natural cow milk.'], note: 'Transgenic cow Rosie human alpha-lactalbumin (2.4 g/L) enriched milk deti thi.', trick: 'Rosie cow = Human alpha-lactalbumin (2.4 g/L).' }`
  },
  {
    target: /{ topic: 'Animal Kingdom - Chondrichthyes Placoid Scales'[\s\S]*?trick: 'Chondrichthyes = Placoid scales \+ Heterocercal fin\.' }/,
    replacement: `{ topic: 'Animal Kingdom - Cyclostomata Characteristics', year: 'NEET 2020', q: 'Living jawless vertebrates that have an elongated eel-like body with 6–15 pairs of gill slits, a circular sucking mouth without jaws, and lack scales and paired fins belong to:', opts: ['Cyclostomata (e.g. Petromyzon and Myxine)', 'Chondrichthyes', 'Osteichthyes', 'Urochordata'], ans: 1, steps: ['Class Cyclostomata comprises living jawless vertebrates (Agnatha).', 'They have a sucking circular mouth without jaws, 6-15 pairs of gill slits, body devoid of scales and paired fins, and cartilaginous cranium and vertebral column (e.g. Petromyzon / Lamprey, Myxine / Hagfish).'], note: 'Cyclostomes jawless hote hain, sucking circular mouth hota hai, scale aur paired fins nahi hote.', trick: 'Cyclostomes = Jawless, no scales, sucking mouth.' }`
  },
  {
    target: /{ topic: 'Structural Organisation - Mast Cells Secretion'[\s\S]*?trick: 'Mast cells = Histamine \+ Serotonin \+ Heparin\.' }/,
    replacement: `{ topic: 'Structural Organisation - Tendons vs Ligaments', year: 'NEET 2021', q: 'Tendons (which attach skeletal muscles to bones) and ligaments (which attach one bone to another) are categorized under which tissue type?', opts: ['Dense regular connective tissue', 'Dense irregular connective tissue', 'Loose areolar connective tissue', 'Specialized adipose tissue'], ans: 1, steps: ['In dense regular connective tissue, collagen fibers are present in rows between many parallel bundles of fibers.', 'Tendons (muscle to bone) and ligaments (bone to bone) are classic examples of dense regular connective tissue.'], note: 'Tendons aur Ligaments Dense regular connective tissue hote hain.', trick: 'Tendons & Ligaments = Dense regular connective tissue.' }`
  },
  {
    target: /{ topic: 'Animal Kingdom - Operculum and Air Bladder'[\s\S]*?trick: 'Bony fish = Operculum \+ Air bladder\.' }/,
    replacement: `{ topic: 'Animal Kingdom - Amphibia Cloaca', year: 'NEET 2022', q: 'In amphibians (such as frogs and toads), the alimentary canal, urinary and reproductive tracts all open into a single common chamber that opens to the exterior, known as the:', opts: ['Cloaca', 'Anus', 'Coelom', 'Urethra'], ans: 1, steps: ['In frogs and other amphibians, the alimentary canal, urinary system, and reproductive ducts discharge into a common posterior chamber called the cloaca, which opens to the exterior via the cloacal aperture.'], note: 'Amphibians me digestive, excretory aur reproductive tracts Cloaca me khulte hain.', trick: 'Common chamber in amphibians = Cloaca.' }`
  },
  {
    target: /{ topic: 'Locomotion - Myasthenia Gravis Autoimmune'[\s\S]*?trick: 'Myasthenia gravis = Antibodies against Acetylcholine receptors\.' }/,
    replacement: `{ topic: 'Locomotion - Gout Uric Acid Crystals', year: 'NEET 2020', q: 'Inflammation of joints accompanied by acute pain and swelling due to the accumulation and deposition of monosodium urate crystals in the synovial cavity is known as:', opts: ['Gout', 'Osteoarthritis', 'Rheumatoid arthritis', 'Osteoporosis'], ans: 1, steps: ['Gout is a metabolic disorder characterized by hyperuricemia and precipitation of sharp monosodium urate monohydrate crystals in synovial joints and periarticular tissues, triggering severe inflammation.'], note: 'Uric acid crystals ke jamne se hone wali joint inflammation Gout kehlata hai.', trick: 'Uric acid crystal deposition = Gout.' }`
  },
  {
    target: /{ topic: 'Reproductive Health - ZIFT vs GIFT'[\s\S]*?trick: '<= 8 blastomeres to tube = ZIFT; > 8 blastomeres to uterus = IUT\.' }/,
    replacement: `{ topic: 'Reproductive Health - ICSI Procedure', year: 'NEET 2021', q: 'A specialized laboratory Assisted Reproductive Technology (ART) procedure in which a single sperm is directly micro-injected into the cytoplasm of an ovum to achieve fertilization is called:', opts: ['ICSI (Intra-Cytoplasmic Sperm Injection)', 'IUI (Intra-Uterine Insemination)', 'GIFT (Gamete Intra-Fallopian Transfer)', 'ZIFT'], ans: 1, steps: ['Intra-Cytoplasmic Sperm Injection (ICSI) is a specialized in-vitro procedure to form an embryo in the laboratory in which a single viable spermatozoon is injected directly into the cytoplasm of a mature oocyte.'], note: 'Single sperm ko ovum ke cytoplasm me directly inject karna ICSI kehlata hai.', trick: 'Direct sperm injection into ovum = ICSI.' }`
  }
];

let replacedCount = 0;
for (const r of replacements) {
  if (r.target.test(code)) {
    code = code.replace(r.target, r.replacement);
    replacedCount++;
  } else {
    console.warn('Target regex not matched:', r.target);
  }
}

fs.writeFileSync('build_full_200q_set04.cjs', code, 'utf-8');
console.log('Successfully replaced ' + replacedCount + ' questions in build_full_200q_set04.cjs!');
