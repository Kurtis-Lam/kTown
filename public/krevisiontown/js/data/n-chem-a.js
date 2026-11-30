(function () {
  const S_CHEM = IB.subjects.chem;
  if (S_CHEM && !S_CHEM.levels.includes("HL")) S_CHEM.levels = ["SL", "HL"];
  const r = String.raw;
  IB.setNotes("chem", {
    pages: [
      {
        id: "chem-1",
        code: "S1.1–1.2", unit: "Structure 1: Models of the particulate nature of matter",
        title: "Particulate nature of matter and the nuclear atom",
        summary: "Elements, compounds and mixtures; the kinetic molecular theory of states; the nuclear atom; isotopes and relative atomic mass from mass spectra.",
        keypoints: [
          "<strong>Pure substance</strong> = one element or one compound; a <strong>mixture</strong> is two or more substances not chemically combined. Separate mixtures by physical methods (filtration, distillation, chromatography).",
          "<strong>Kinetic molecular theory:</strong> particles of solids vibrate in fixed positions; liquids have particles in contact that slide past each other; gases have particles far apart moving randomly at high speed. Higher temperature means higher average kinetic energy.",
          r`<strong>Nuclear atom:</strong> a dense nucleus of protons and neutrons (mass number \(A\), proton number \(Z\)) surrounded by electrons. Atoms are neutral: electrons = protons.`,
          r`<strong>Isotopes</strong> have the same \(Z\) and different \(A\), so the same chemistry but different mass. Relative atomic mass \(A_r=\dfrac{\sum(\text{abundance}\times\text{mass})}{100}\) uses the mass spectrum peak abundances.`,
          "<strong>Mass spectrometry</strong> ionises the sample, accelerates the ions and separates them by mass-to-charge ratio (m/z); the peak heights give relative abundances.",
        ],
        formulas: [
          { n: "Relative atomic mass", f: r`\(A_r=\dfrac{\sum(\text{isotope abundance}\times\text{isotope mass})}{\sum\text{abundances}}\)`, w: "Use percentage abundances directly." },
          { n: "Charge on an ion", f: r`\(\text{charge}=Z-\text{electrons}\)`, w: "Positive ions have lost electrons." },
        ],
        terms: [["Isotope", "Atoms of the same element with different numbers of neutrons."], ["Mass number", "Protons plus neutrons."], ["Relative atomic mass", "Weighted average of isotope masses compared with 1/12 of carbon-12."]],
        methods: ["For Ar from a mass spectrum: multiply each m/z by its percentage abundance, add, divide by 100."],
        traps: ["Mixing up mass number and relative atomic mass.", "Saying 'molecules' for an ionic compound (use formula units)."],
        examples: [
          { q: r`Chlorine has isotopes \({}^{35}\text{Cl}\) (75%) and \({}^{37}\text{Cl}\) (25%). Find \(A_r\).`, a: r`\(A_r=\dfrac{35(75)+37(25)}{100}=35.5\).` },
        ],
        practice: [
          { q: r`Copper has \({}^{63}\text{Cu}\) at 69.2% and \({}^{65}\text{Cu}\) at 30.8%. Calculate \(A_r\).`, a: r`\(\dfrac{63(69.2)+65(30.8)}{100}=63.6\).`, m: 2 },
          { q: "Classify each as element, compound or mixture: seawater, sodium chloride, diamond, air.", a: "Seawater: mixture. Sodium chloride: compound. Diamond: element (carbon). Air: mixture.", m: 2 },
        ],
      },
      {
        id: "chem-2",
        code: "S1.3", unit: "Structure 1: Models of the particulate nature of matter",
        title: "Electron configurations",
        summary: "Emission spectra and energy levels, sublevels and orbitals, electron configurations and trends in ionisation energy.",
        keypoints: [
          "<strong>Energy levels:</strong> electrons occupy shells \\(n=1,2,3\\dots\\) and sublevels s, p, d, f. Within a shell, energy increases s < p < d < f.",
          "<strong>Emission spectra:</strong> electrons falling to lower levels emit photons with \\(\\Delta E=hf\\); each element gives a line spectrum, a fingerprint of its energy levels.",
          "<strong>Rules:</strong> Aufbau (fill lowest energy first); Pauli (at most two electrons per orbital, with opposite spins); Hund (single electrons fill each orbital in a sublevel before pairing).",
          r`Notation: \(1s^22s^22p^6\dots\). Exceptions for Cr (\([\text{Ar}]3d^54s^1\)) and Cu (\([\text{Ar}]3d^{10}4s^1\)) gain stability from half- or full-filled d sublevels.`,
          "<strong>Ionisation energy</strong> is the energy to remove one electron from a gaseous atom. It rises across a period (greater nuclear charge) and falls down a group (larger radius, more shielding). Jumps in successive ionisation energies reveal the number of outer electrons.",
        ],
        formulas: [
          { n: "Energy of a photon", f: r`\(E=hf=\dfrac{hc}{\lambda}\)`, w: "Emission line energies." },
        ],
        terms: [["Orbital", "A region of space that holds at most two electrons."], ["Ionisation energy", "Energy to remove one electron from one mole of gaseous atoms."]],
        methods: ["Write configurations in order of filling, then regroup by shell for the ion (remove electrons from the highest n first)."],
        traps: ["Writing 4s before 3d when it is an ion: for Fe²⁺ remove the 4s electrons first.", "Forgetting that ionisation energy is for gaseous atoms."],
        examples: [
          { q: "Write the electron configuration of Fe²⁺ (Z = 26).", a: r`Fe: \([\text{Ar}]3d^64s^2\); Fe²⁺: \([\text{Ar}]3d^6\).` },
        ],
        practice: [
          { q: "Write the full electron configuration of the Cl⁻ ion (Z = 17).", a: "1s²2s²2p⁶3s²3p⁶ (isoelectronic with argon).", m: 2 },
          { q: "Explain why the first ionisation energy of oxygen is lower than that of nitrogen.", a: "Oxygen’s electron is removed from a paired 2p orbital; the pairing repulsion makes it easier to remove than from the half-filled, more stable 2p³ of nitrogen.", m: 3 },
        ],
      },
      {
        id: "chem-3",
        code: "S1.4–1.5", unit: "Structure 1: Models of the particulate nature of matter",
        title: "The mole, formulae, solutions and ideal gases",
        summary: "Amount of substance, empirical and molecular formulae, concentration of solutions, and the ideal gas equation.",
        keypoints: [
          r`<strong>The mole</strong> is \(6.02\times10^{23}\) particles. \(n=\dfrac mM\) (mass ÷ molar mass in g mol⁻¹). Molar mass has the same number as \(A_r\) or \(M_r\).`,
          r`<strong>Empirical formula</strong> gives the simplest whole-number ratio of atoms; <strong>molecular formula</strong> = empirical × \(n\), where \(n=\dfrac{M_r}{M_\text{empirical}}\). From percentage composition assume 100 g.`,
          r`<strong>Concentration</strong> \(c=\dfrac nV\) (mol dm⁻³). Dilution: \(c_1V_1=c_2V_2\). Work in dm³ (1 dm³ = 1 L = 1000 cm³).`,
          r`<strong>Ideal gas:</strong> \(pV=nRT\), \(R=8.31\ \text{J mol}^{-1}\text{K}^{-1}\), T in kelvin, V in m³ (or use dm³ with \(R=8.31\)×10⁻³ and pressure in kPa). At STP molar volume is \(22.7\ \text{dm}^3\) (STP definitions vary: state your convention).`,
          "<strong>Limiting reactant</strong> and percentage yield belong to stoichiometry (R2.1), but the mole concept is needed for both.",
        ],
        formulas: [
          { n: "Amount", f: r`\(n=\dfrac mM=cV\)`, w: "For solutions use V in dm³." },
          { n: "Dilution", f: r`\(c_1V_1=c_2V_2\)`, w: "Moles are conserved." },
          { n: "Ideal gas", f: r`\(pV=nRT\)`, w: "Data booklet." },
          { n: "Percentage yield", f: r`\(\%\text{yield}=\dfrac{\text{actual}}{\text{theoretical}}\times100\)`, w: "Theoretical from limiting reactant." },
        ],
        terms: [["Molar mass", "Mass of one mole, in g mol⁻¹."], ["Empirical formula", "Simplest ratio of atoms in a compound."]],
        methods: ["Mole ratio route: convert everything to moles, divide by the smallest, multiply to whole numbers."],
        traps: ["Using cm³ without converting to dm³.", "Forgetting to convert °C to K in gas questions."],
        examples: [
          { q: "A compound is 40.0% C, 6.7% H and 53.3% O by mass. Find its empirical formula.", a: r`Per 100 g: C \(3.33\), H \(6.7\), O \(3.33\) mol. Divide by 3.33: CH₂O.` },
        ],
        practice: [
          { q: r`Find the mass of \(0.250\ \text{mol}\) of \(\text{CaCO}_3\) (\(M=100.1\)).`, a: "25.0 g.", m: 2 },
          { q: r`Find the concentration when \(5.00\ \text{g}\) of NaOH (\(M=40.0\)) is dissolved to make \(250\ \text{cm}^3\).`, a: r`\(n=0.125\ \text{mol}\); \(c=0.125/0.250=0.500\ \text{mol dm}^{-3}\).`, m: 3 },
          { q: r`A gas occupies \(2.0\ \text{dm}^3\) at \(100\ \text{kPa}\) and \(300\ \text{K}\). Find the amount of gas.`, a: r`\(n=\dfrac{pV}{RT}=\dfrac{(100\,000)(2.0\times10^{-3})}{8.31(300)}=0.080\ \text{mol}\).`, m: 3 },
        ],
      },
      {
        id: "chem-4",
        code: "S2.1–2.3", unit: "Structure 2: Models of bonding and structure",
        title: "Ionic, covalent and metallic bonding; intermolecular forces",
        summary: "Ionic lattices, covalent molecules and Lewis structures, VSEPR shapes, electronegativity and polarity, intermolecular forces and metallic bonding.",
        keypoints: [
          "<strong>Ionic bonding:</strong> electrostatic attraction between oppositely charged ions in a giant lattice. High melting points; conduct when molten or dissolved, not as solids.",
          "<strong>Covalent bonding:</strong> shared pair(s) of electrons. Single, double and triple bonds. Lewis structures show all bonding and lone pairs; each atom aims for an octet (H: 2).",
          "<strong>VSEPR:</strong> electron pairs repel and spread as far apart as possible. Lone pairs repel more than bonding pairs, so bond angles shrink (e.g. H₂O 104.5°, NH₃ 107°).",
          "<strong>Electronegativity</strong> is the ability of an atom to attract a shared pair. A difference in electronegativity makes a polar bond; a polar molecule needs polar bonds <em>and</em> an asymmetric shape.",
          "<strong>Intermolecular forces:</strong> London (instantaneous dipole, all molecules, grow with size); permanent dipole–dipole; hydrogen bonding (H bonded to N, O or F). They are much weaker than covalent bonds, so they set boiling points.",
          "<strong>Metallic bonding:</strong> positive ions in a sea of delocalised electrons. Good conductors, malleable and ductile because layers slide without breaking the bonding.",
        ],
        formulas: [
          { n: "Bond polarity", f: r`\(\Delta\chi\) (electronegativity difference)`, w: "Larger Δχ → more polar bond." },
        ],
        terms: [["VSEPR", "Valence shell electron pair repulsion theory."], ["Delocalised electrons", "Electrons not associated with one atom or bond."]],
        methods: ["Shape from Lewis structure: count bonding and lone pairs around the central atom, then name the shape."],
        traps: ["Saying hydrogen bonds are covalent bonds between molecules.", "Calling a molecule with polar bonds non-polar when it is symmetrical (CO₂, CCl₄)."],
        examples: [
          { q: "Explain why water has a higher boiling point than hydrogen sulfide.", a: "Both have dipole–dipole and London forces, but water also forms hydrogen bonds between molecules. More energy is needed to overcome these stronger intermolecular forces." },
        ],
        practice: [
          { q: "Predict the shape and polarity of PCl₃.", a: "Trigonal pyramidal (three bonding pairs, one lone pair); polar, since the bond dipoles do not cancel.", m: 3 },
          { q: "Which has the higher boiling point, propane or butane? Explain.", a: "Butane. It has a larger electron cloud and more London forces, so more energy is needed to separate its molecules.", m: 2 },
        ],
      },
      {
        id: "chem-h1",
        code: "S1.3, S2.2 (HL)", unit: "Structure 1–2 (HL)", hl: true,
        title: "Successive ionisation energies, hybridisation and expanded octets",
        summary: "HL: successive ionisation energies, sigma and pi bonds, hybridisation, expanded octets and formal charge.",
        keypoints: [
          { t: "<strong>Successive ionisation energies</strong> rise steadily, then jump sharply when the next electron comes from a new, inner shell. The position of the jump gives the group number.", hl: true },
          { t: r`<strong>Sigma (σ) bonds</strong> are head-on overlaps along the bond axis; <strong>pi (π) bonds</strong> are side-on overlaps above and below it. A double bond = 1σ + 1π; a triple bond = 1σ + 2π.`, hl: true },
          { t: r`<strong>Hybridisation:</strong> \(sp^3\) (4 domains, tetrahedral), \(sp^2\) (3, trigonal planar), \(sp\) (2, linear). Hybrid orbitals form the σ bonds; unhybridised p orbitals form π bonds.`, hl: true },
          { t: "<strong>Expanded octets</strong> are possible for period 3 and below (e.g. PCl₅ with 5 pairs, SF₆ with 6 pairs).", hl: true },
          { t: r`<strong>Formal charge</strong> = valence electrons − non-bonding electrons − ½ bonding electrons. The best Lewis structure has formal charges closest to zero.`, hl: true },
        ],
        formulas: [
          { n: "Formal charge", f: r`\(FC=V-N-\tfrac12B\)`, w: "V valence electrons, N non-bonding electrons, B bonding electrons.", hl: true },
        ],
        examples: [
          { q: r`Find the formal charge on the N atom in the ammonium ion, NH₄⁺, assuming four N–H single bonds.`, a: r`\(V=5,\ N=0,\ B=8\): \(FC=5-0-4=+1\).` },
        ],
        practice: [
          { q: "Describe the hybridisation of the central carbon in ethene and the number of σ and π bonds.", a: "sp² hybridised; 5 σ bonds and 1 π bond in total (C=C contributes 1σ + 1π).", m: 3, hl: true },
          { q: "Explain the large jump between the 4th and 5th ionisation energies of aluminium.", a: "The first three electrons are removed from the 3s and 3p sublevels of the outer shell; the 4th requires removing an electron from the second, inner shell, which is much closer to the nucleus and harder to remove.", m: 3, hl: true },
        ],
      },
      {
        id: "chem-5",
        code: "S2.4, S3.1", unit: "Structure 2–3: Materials and the periodic table",
        title: "Materials and periodic trends",
        summary: "From bonding models to materials, the organisation of the periodic table, periodic trends and oxides with their oxidation states.",
        keypoints: [
          "<strong>Structure determines properties:</strong> giant covalent (diamond, graphite, silica) are hard with high melting points; graphite conducts because of delocalised electrons between layers; simple molecular substances have low melting points.",
          "<strong>Periodic table:</strong> periods are rows of increasing shells; groups share the number of valence electrons; s-, p-, d- and f-blocks reflect the sublevel being filled.",
          "<strong>Atomic radius</strong> decreases across a period (more protons pull electrons in) and increases down a group (extra shells).",
          "<strong>Electronegativity</strong> increases across a period and up a group; fluorine is the most electronegative element. Metals on the left are electropositive.",
          "<strong>Oxides:</strong> metal oxides are basic or amphoteric (e.g. Al₂O₃); non-metal oxides are acidic (e.g. SO₃). Going across period 3, oxides change from basic to acidic.",
          "<strong>Oxidation numbers:</strong> sum to zero for a neutral compound and to the charge for an ion; fluorine is always −1 and oxygen is usually −2.",
        ],
        formulas: [
          { n: "Oxidation number rules", f: r`\(\sum\text{ox.no.}=\text{charge of species}\)`, w: "Use to name compounds (Roman numerals) and to track redox." },
        ],
        terms: [["Amphoteric", "Reacts with both acids and bases."], ["Giant lattice", "Continuous network of bonded atoms."]],
        methods: ["Oxidation state: assign fluorine −1, then oxygen −2 and hydrogen +1, then solve for the unknown."],
        traps: ["Using atomic radius trends for ions without considering the charge.", "Calling SiO₂ a molecule."],
        examples: [
          { q: r`Find the oxidation state of S in SO₄²⁻.`, a: r`\(x+4(-2)=-2\Rightarrow x=+6\).` },
        ],
        practice: [
          { q: "Explain why magnesium oxide has a higher melting point than sodium oxide.", a: "Mg²⁺ is smaller and more highly charged than Na⁺, so the electrostatic attraction in the MgO lattice is stronger.", m: 3 },
          { q: "Place Na₂O, MgO, Al₂O₃, SiO₂, P₄O₁₀ and SO₃ in order from most basic to most acidic.", a: "Na₂O > MgO > Al₂O₃ > SiO₂ > P₄O₁₀ > SO₃ (basic metal oxides to acidic non-metal oxides).", m: 3 },
        ],
      },
      {
        id: "chem-6",
        code: "S3.2", unit: "Structure 3: Classification of matter",
        title: "Organic chemistry: functional groups, isomers and spectroscopy",
        summary: "Homologous series, functional groups and naming, structural and stereoisomers, and identifying compounds from spectra.",
        keypoints: [
          "<strong>Homologous series:</strong> a family with the same functional group and a general formula, each member differing by CH₂.",
          "<strong>Functional groups:</strong> alkanes (C–C), alkenes (C=C), alkynes (C≡C), halogenoalkanes (C–X), alcohols (–OH), aldehydes (–CHO), ketones (C=O in the chain), carboxylic acids (–COOH), esters (–COO–), amines (–NH₂).",
          "<strong>Structural isomers</strong> have the same molecular formula but different connectivity (chain, position or functional-group isomers).",
          "<strong>Stereoisomers:</strong> same connectivity, different arrangement in space. E/Z isomerism needs restricted rotation (C=C) and two different groups on each carbon. Optical isomers are non-superimposable mirror images (a chiral centre).",
          "<strong>Infrared spectroscopy</strong> shows absorption at wavenumbers characteristic of bonds (O–H broad near 3200–3550 cm⁻¹; C=O near 1700 cm⁻¹). <strong>Mass spectrometry</strong> gives the molar mass from the molecular ion peak.",
        ],
        formulas: [
          { n: "Degree of unsaturation", f: r`\(\dfrac{2C+2+N-H-X}{2}\)`, w: "Rings plus π bonds; X = halogens." },
        ],
        terms: [["Homologous series", "Family of compounds with the same functional group."], ["Chiral", "Has a non-superimposable mirror image."]],
        methods: ["For isomers: count the carbons in the chain first, then move the functional group or branch."],
        traps: ["Saying a molecule has E/Z isomerism when one carbon has two identical groups.", "Forgetting that an IR O–H peak in a carboxylic acid is very broad."],
        examples: [
          { q: "Draw the E and Z isomers of but-2-ene and say which is more stable.", a: "E-but-2-ene has the two methyl groups on opposite sides; it is more stable because the methyl groups are further apart (less steric strain)." },
        ],
        practice: [
          { q: "Name the functional group and draw the structural isomers of C₃H₆O that are aldehydes or ketones.", a: "Propanal (CH₃CH₂CHO, aldehyde) and propanone (CH₃COCH₃, ketone).", m: 3 },
          { q: "Explain why 2-bromobutane has optical isomers.", a: "The second carbon is bonded to four different groups (H, Br, CH₃ and CH₂CH₃), so it is a chiral centre and the molecule has non-superimposable mirror images.", m: 3 },
        ],
      },
      {
        id: "chem-h2",
        code: "S3.1–3.2 (HL)", unit: "Structure 3 (HL)", hl: true,
        title: "Transition elements, colour and stereoisomers",
        summary: "HL: transition metal properties, complex ions and colour, and stereoisomerism in complexes.",
        keypoints: [
          { t: "<strong>Transition elements</strong> have partly filled d sublevels in at least one ion. They show variable oxidation states, coloured compounds, catalytic activity and form complex ions.", hl: true },
          { t: "<strong>Complex ion:</strong> a central metal ion surrounded by ligands (molecules or ions with a lone pair) bonded by coordinate (dative) bonds. Coordination number is the number of bonds to the metal.", hl: true },
          { t: "<strong>Colour:</strong> ligands split the d orbitals into two energy levels; electrons absorb a visible photon to move between them. The colour seen is the complementary colour of the absorbed light.", hl: true },
          { t: "<strong>Stereoisomers in complexes:</strong> cis–trans isomers (square planar and octahedral) and optical isomers for some octahedral complexes.", hl: true },
        ],
        formulas: [
          { n: "Energy of an absorbed photon", f: r`\(\Delta E=hf\)`, w: "Relates the d-orbital splitting to the colour absorbed.", hl: true },
        ],
        examples: [
          { q: "Explain why [Cu(H₂O)₆]²⁺ is blue.", a: "Water ligands split the copper d orbitals. The complex absorbs orange-red light to promote a d electron, so the transmitted and reflected light is blue." },
        ],
        practice: [
          { q: "Give the oxidation state of Fe in [Fe(CN)₆]⁴⁻ and the coordination number.", a: "+2; coordination number 6 (six cyanide ligands).", m: 2, hl: true },
          { q: "Draw the cis and trans isomers of [PtCl₂(NH₃)₂] (square planar) and state which is the anticancer drug cisplatin.", a: "Cis (both Cl on the same side) is cisplatin; trans is inactive.", m: 3, hl: true },
        ],
      },
    ],
    hide: [],
  });
})();
