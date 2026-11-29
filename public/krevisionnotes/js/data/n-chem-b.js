(function () {
  const r = String.raw;
  IB.setNotes("chem", {
    pages: [
      {
        id: "chem-7",
        code: "R1.1–1.3", unit: "Reactivity 1: What drives chemical reactions?",
        title: "Energetics: enthalpy, calorimetry, Hess’s law and fuels",
        summary: "Enthalpy changes, calorimetry, bond enthalpies and Hess’s law, and the energy from fuels.",
        keypoints: [
          r`<strong>Enthalpy change</strong> \(\Delta H\): heat exchanged at constant pressure. <strong>Exothermic</strong> (\(\Delta H\lt0\)) releases heat to the surroundings; <strong>endothermic</strong> (\(\Delta H\gt0\)) takes in heat. Energy profile diagrams show reactants, products and \(\Delta H\).`,
          r`<strong>Calorimetry:</strong> \(q=mc\Delta T\) for the water (\(c=4.18\ \text{J g}^{-1}\text{K}^{-1}\)); \(\Delta H=-\dfrac{q}{n}\) for the fuel or reactant, with \(n\) in mol. Heat loss makes experimental values smaller than data-booklet values.`,
          r`<strong>Standard enthalpy</strong> conditions: 298 K, 100 kPa, substances in their standard states. Standard enthalpy of combustion is the heat released when one mole burns completely in oxygen.`,
          r`<strong>Bond enthalpy</strong> is the energy to break one mole of a bond in gaseous molecules. \(\Delta H=\sum\text{(bonds broken)}-\sum\text{(bonds formed)}\). Breaking bonds is endothermic; forming bonds is exothermic.`,
          r`<strong>Hess’s law:</strong> the overall \(\Delta H\) is the same whatever the route. Reverse an equation to change the sign of \(\Delta H\); multiply it to scale \(\Delta H\).`,
          "<strong>Fuels:</strong> hydrocarbons release large amounts of energy on combustion; the energy density per mole, per gram and per unit volume decide the choice. Incomplete combustion produces CO and soot; sulfur impurities give SO₂.",
        ],
        formulas: [
          { n: "Calorimetry", f: r`\(q=mc\Delta T,\ \ \Delta H=-\dfrac qn\)`, w: "q in J; ΔH in J mol⁻¹ (divide by 1000 for kJ)." },
          { n: "Enthalpy from bond enthalpies", f: r`\(\Delta H=\sum E_\text{(bonds broken)}-\sum E_\text{(bonds formed)}\)`, w: "Gas-phase, average values." },
          { n: "Hess’s law", f: r`\(\Delta H_\text{overall}=\sum\Delta H_\text{steps}\)`, w: "Route independent." },
        ],
        examples: [
          { q: r`\(0.200\ \text{g}\) of ethanol (\(M=46.0\)) heats \(100\ \text{g}\) of water by \(15.0\ \text{K}\). Find \(\Delta H_c\) in kJ mol⁻¹.`, a: r`\(q=100\times4.18\times15.0=6270\ \text{J}\). \(n=\dfrac{0.200}{46.0}=4.35\times10^{-3}\ \text{mol}\). \(\Delta H=-\dfrac{6270}{4.35\times10^{-3}}=-1440\ \text{kJ mol}^{-1}\) (large because heat is lost to the air).` },
          { q: r`Given \(\text{C(s)}+\text{O}_2\to\text{CO}_2\) \(\Delta H=-394\) and \(\text{CO}+\tfrac12\text{O}_2\to\text{CO}_2\) \(\Delta H=-283\) kJ, find \(\Delta H\) for \(\text{C(s)}+\tfrac12\text{O}_2\to\text{CO}\).`, a: r`Reverse the second equation (+283) and add the first: \(-394+283=-111\ \text{kJ mol}^{-1}\).` },
        ],
        practice: [
          { q: r`Use bond enthalpies (C–H 414, O=O 498, C=O 805, O–H 464 kJ mol⁻¹) to estimate \(\Delta H\) for \(\text{CH}_4+2\text{O}_2\to\text{CO}_2+2\text{H}_2\text{O}\) (gases).`, a: r`Broken: \(4(414)+2(498)=2652\). Formed: \(2(805)+4(464)=3466\). \(\Delta H=2652-3466=-814\ \text{kJ mol}^{-1}\).`, m: 4 },
          { q: "Explain why a bomb calorimeter gives a more accurate result than a simple spirit-burner experiment.", a: "The bomb is sealed and insulated, so less heat escapes to the surroundings and the measured temperature rise is closer to the true value.", m: 2 },
        ],
      },
      {
        id: "chem-h3",
        code: "R1.2–1.4 (HL)", unit: "Reactivity 1 (HL)", hl: true,
        title: "Born–Haber cycles, entropy and Gibbs energy",
        summary: "HL: lattice enthalpy from Born–Haber cycles, entropy changes and the Gibbs energy criterion for spontaneity.",
        keypoints: [
          { t: r`<strong>Born–Haber cycle</strong> links the lattice enthalpy to measurable steps: \(\Delta H_f=\Delta H_\text{at}+\text{IE}+\tfrac12\Delta H_\text{diss}+\text{EA}+\Delta H_\text{latt}\) (lattice term with sign from the cycle direction).`, hl: true },
          { t: r`<strong>Lattice enthalpy</strong> is the energy released when one mole of an ionic solid forms from gaseous ions. Theoretical values from electrostatics differ from Born–Haber values when the bonding is not purely ionic.`, hl: true },
          { t: r`<strong>Entropy</strong> \(S\) measures the number of ways energy can be distributed. Gases have higher entropy than liquids, which are higher than solids. \(\Delta S_\text{total}=\Delta S_\text{system}+\Delta S_\text{surroundings}\).`, hl: true },
          { t: r`<strong>Gibbs energy:</strong> \(\Delta G=\Delta H-T\Delta S\). A reaction is spontaneous when \(\Delta G\lt0\). Enthalpy and entropy can drive a reaction in the same or opposite directions; temperature decides when they oppose.`, hl: true },
        ],
        formulas: [
          { n: "Gibbs energy", f: r`\(\Delta G=\Delta H-T\Delta S\)`, w: "T in K; ΔS in J K⁻¹ (convert to kJ K⁻¹).", hl: true },
          { n: "Temperature at ΔG = 0", f: r`\(T=\dfrac{\Delta H}{\Delta S}\)`, w: "Boundary temperature for a change in spontaneity.", hl: true },
        ],
        examples: [
          { q: r`A reaction has \(\Delta H=+40\ \text{kJ mol}^{-1}\) and \(\Delta S=+120\ \text{J K}^{-1}\text{mol}^{-1}\). Find the temperature above which it is spontaneous.`, a: r`\(T=\dfrac{40\,000}{120}=333\ \text{K}\). Above 333 K, \(T\Delta S\) exceeds \(\Delta H\) so \(\Delta G\lt0\).` },
        ],
        practice: [
          { q: r`Explain why the dissolving of ammonium nitrate, which is endothermic, can still be spontaneous at 298 K.`, a: r`The entropy increases strongly as the ordered crystal breaks into mobile ions. So \(T\Delta S\) outweighs the positive \(\Delta H\) and \(\Delta G\lt0\).`, m: 3, hl: true },
        ],
      },
      {
        id: "chem-8",
        code: "R2.1", unit: "Reactivity 2: How much, how fast and how far?",
        title: "Stoichiometry: how much?",
        summary: "Equations and mole ratios, limiting reactants and percentage yield, and titration calculations.",
        keypoints: [
          "<strong>Balanced equations</strong> give mole ratios. Convert given masses or volumes to moles, use the ratio, then convert back to the required unit.",
          "<strong>Limiting reactant</strong> is used up first and limits the product. Find it by comparing the mole ratio of the available amounts with the equation.",
          "<strong>Percentage yield</strong> = actual ÷ theoretical × 100. Losses in purification lower the actual yield; atom economy measures how much of the reactants ends up in the desired product.",
          r`<strong>Titration:</strong> at the equivalence point \(\dfrac{c_aV_a}{n_a}=\dfrac{c_bV_b}{n_b}\) (from the mole ratio). Use an indicator whose colour change occurs at the equivalence point pH.`,
        ],
        formulas: [
          { n: "Titration", f: r`\(\dfrac{c_aV_a}{n_a}=\dfrac{c_bV_b}{n_b}\)`, w: "Volumes in dm³." },
          { n: "Atom economy", f: r`\(\%=\dfrac{M_r\text{ of desired product}}{\sum M_r\text{ of all reactants}}\times100\)`, w: "Uses balanced equation." },
        ],
        examples: [
          { q: r`\(\text{Mg}+2\text{HCl}\to\text{MgCl}_2+\text{H}_2\). \(2.4\ \text{g}\) Mg reacts with \(50\ \text{cm}^3\) of \(1.0\ \text{mol dm}^{-3}\) HCl. Find the limiting reactant and the volume of H₂ at STP (22.7 dm³ mol⁻¹).`, a: r`\(n_\text{Mg}=0.10\); \(n_\text{HCl}=0.050\), needing \(0.10\times2=0.20\) mol HCl for all Mg, so HCl is limiting. \(n_{H_2}=0.025\); \(V=0.025\times22.7=0.57\ \text{dm}^3\).` },
        ],
        practice: [
          { q: r`In a titration \(25.0\ \text{cm}^3\) of \(0.100\ \text{mol dm}^{-3}\) NaOH needs \(20.0\ \text{cm}^3\) of HCl. Find the concentration of the acid.`, a: r`\(n_\text{NaOH}=2.50\times10^{-3}\); \(n_\text{HCl}=2.50\times10^{-3}\); \(c=\dfrac{2.50\times10^{-3}}{0.0200}=0.125\ \text{mol dm}^{-3}\).`, m: 3 },
          { q: r`A reaction of \(10.0\ \text{g}\) of reactant gives \(7.2\ \text{g}\) of product (theoretical \(9.0\ \text{g}\)). Find the percentage yield.`, a: r`\(\dfrac{7.2}{9.0}\times100=80\%\).`, m: 2 },
        ],
      },
      {
        id: "chem-9",
        code: "R2.2", unit: "Reactivity 2: How much, how fast and how far?",
        title: "Rates of reaction: how fast?",
        summary: "Measuring rate, collision theory, the Maxwell–Boltzmann distribution and the effects of concentration, surface area, temperature and catalysts.",
        keypoints: [
          r`<strong>Rate</strong> = change in concentration per unit time, or the volume of gas or mass change per unit time. Use the steepest part of a graph for the initial rate, \(\text{rate}=\dfrac{\Delta y}{\Delta t}\) at \(t=0\).`,
          "<strong>Collision theory:</strong> reactions need particles to collide with enough energy (≥ the activation energy \\(E_a\\)) and the correct orientation. More frequent or more energetic collisions give a faster rate.",
          "<strong>Concentration and pressure:</strong> more particles per volume means more collisions per second. <strong>Surface area:</strong> a powder exposes more particles to collisions.",
          "<strong>Temperature:</strong> a rise of about 10 K roughly doubles the rate, because a much larger fraction of molecules now have energy ≥ \\(E_a\\).",
          r`<strong>Maxwell–Boltzmann distribution:</strong> the peak shifts right and flattens as temperature rises; the area under the curve is constant. The shaded area beyond \(E_a\) is the fraction of successful collisions.`,
          "<strong>Catalysts</strong> provide an alternative pathway with lower \\(E_a\\). More molecules then have enough energy, but the catalyst is not used up and the \\(\\Delta H\\) of the reaction does not change.",
        ],
        formulas: [
          { n: "Rate", f: r`\(\text{rate}=\dfrac{\Delta[\text{product}]}{\Delta t}\)`, w: "mol dm⁻³ s⁻¹." },
        ],
        diagrams: [
          { title: "Maxwell–Boltzmann distributions at two temperatures", x: [0, 4], y: [0, 1], xLabel: "kinetic energy", yLabel: "fraction of molecules",
            curves: [{ f: (x) => 2.2 * x * Math.exp(-x * x / 0.9), color: "b", label: "lower T" }, { f: (x) => 1.5 * x * Math.exp(-x * x / 2.6), color: "r", label: "higher T" }],
            vlines: [{ x: 2.2, label: "Eₐ", dash: true }] },
        ],
        terms: [["Activation energy", "Minimum energy for a collision to lead to reaction."], ["Catalyst", "Speeds up a reaction without being used up."]],
        traps: ["Saying the temperature rise increases the energy of each collision by the same amount.", "Saying a catalyst changes ΔH."],
        examples: [
          { q: "Explain why a higher temperature increases the rate even though the number of collisions only increases slightly.", a: "The main effect is that a much larger proportion of collisions now has energy at least equal to the activation energy, so more collisions are successful." },
        ],
        practice: [
          { q: "A reaction takes 60 s at 298 K. Estimate the time at 318 K using the rule that the rate doubles per 10 K.", a: "The rate doubles about 2 times (×4 over 20 K), so the time is about 15 s.", m: 3 },
          { q: "Describe an experiment to measure the rate of reaction between marble chips and acid.", a: "Measure the volume of CO₂ collected over time with a gas syringe (or the mass lost from an open flask on a balance); plot volume against time and take the initial gradient.", m: 4 },
        ],
      },
      {
        id: "chem-10",
        code: "R2.3", unit: "Reactivity 2: How much, how fast and how far?",
        title: "Equilibrium: how far?",
        summary: "Dynamic equilibrium, the equilibrium constant Kc, and Le Chatelier’s principle.",
        keypoints: [
          "<strong>Dynamic equilibrium:</strong> in a closed system the forward and reverse rates are equal and the macroscopic amounts stop changing. It is reached from either side.",
          r`<strong>Equilibrium constant</strong> for \(a\text{A}+b\text{B}\rightleftharpoons c\text{C}+d\text{D}\): \(K_c=\dfrac{[\text{C}]^c[\text{D}]^d}{[\text{A}]^a[\text{B}]^b}\). Only gases and aqueous species appear; solids and pure liquids are omitted.`,
          r`<strong>Size of \(K_c\):</strong> large means products are favoured; small means reactants are favoured. \(K_c\) depends only on temperature.`,
          "<strong>Le Chatelier:</strong> a system at equilibrium responds to a change by partly opposing it. Adding a reactant shifts the position towards products; increasing pressure favours the side with fewer gas molecules; a catalyst changes the rate but not the position.",
          r`<strong>Temperature:</strong> for an exothermic forward reaction, raising T shifts the position left and lowers \(K_c\); for an endothermic reaction the reverse is true.`,
        ],
        formulas: [
          { n: "Equilibrium constant", f: r`\(K_c=\dfrac{[\text{C}]^c[\text{D}]^d}{[\text{A}]^a[\text{B}]^b}\)`, w: "Units depend on the equation." },
        ],
        examples: [
          { q: r`For \(\text{N}_2+3\text{H}_2\rightleftharpoons2\text{NH}_3\), the equilibrium concentrations are \([\text{N}_2]=0.40\), \([\text{H}_2]=0.20\), \([\text{NH}_3]=0.10\ \text{mol dm}^{-3}\). Find \(K_c\).`, a: r`\(K_c=\dfrac{(0.10)^2}{(0.40)(0.20)^3}=\dfrac{0.010}{0.0032}=3.1\ \text{mol}^{-2}\text{dm}^6\).` },
        ],
        practice: [
          { q: r`Write \(K_c\) for \(\text{H}_2+\text{I}_2\rightleftharpoons2\text{HI}\) and state its units.`, a: r`\(K_c=\dfrac{[\text{HI}]^2}{[\text{H}_2][\text{I}_2]}\); the units cancel (no units).`, m: 2 },
          { q: "Explain why increasing pressure does not change K for the Haber process but does increase the yield.", a: "K depends only on temperature. Higher pressure shifts equilibrium to the side with fewer gas moles (NH₃), so more product forms.", m: 3 },
        ],
      },
      {
        id: "chem-h4",
        code: "R2.2–2.3 (HL)", unit: "Reactivity 2 (HL)", hl: true,
        title: "Rate equations, mechanisms, Arrhenius and Kc calculations",
        summary: "HL: rate equations and orders, reaction mechanisms, the Arrhenius equation and equilibrium calculations.",
        keypoints: [
          { t: r`<strong>Rate equation</strong> \(\text{rate}=k[\text{A}]^m[\text{B}]^n\). Orders \(m,n\) are found from initial-rate experiments and are not necessarily the stoichiometric coefficients. Overall order = \(m+n\).`, hl: true },
          { t: r`<strong>Mechanism:</strong> a series of elementary steps. The slowest step is the rate-determining step, and its species appear in the rate equation. Intermediates are formed and used up.`, hl: true },
          { t: r`<strong>Arrhenius equation:</strong> \(k=Ae^{-E_a/RT}\). A plot of \(\ln k\) against \(1/T\) has gradient \(-E_a/R\).`, hl: true },
          { t: r`<strong>ICE tables</strong> (Initial, Change, Equilibrium) organise Kc problems; when Kc is very small, the change in a reactant can often be neglected.`, hl: true },
        ],
        formulas: [
          { n: "Rate equation", f: r`\(\text{rate}=k[\text{A}]^m[\text{B}]^n\)`, w: "m and n from experiment.", hl: true },
          { n: "Arrhenius equation", f: r`\(k=Ae^{-E_a/RT}\),\quad \(\ln k=\ln A-\dfrac{E_a}{RT}\)`, w: "Linear form for graphs.", hl: true },
        ],
        examples: [
          { q: r`Experiments show that doubling [A] doubles the rate and doubling [B] quadruples the rate. Find the rate equation.`, a: r`\(\text{rate}=k[\text{A}][\text{B}]^2\).` },
        ],
        practice: [
          { q: r`For \(\text{PCl}_5\rightleftharpoons\text{PCl}_3+\text{Cl}_2\), initially \([\text{PCl}_5]=0.50\) and the system reaches equilibrium with \([\text{Cl}_2]=0.20\ \text{mol dm}^{-3}\). Find \(K_c\).`, a: r`At equilibrium \([\text{PCl}_3]=[\text{Cl}_2]=0.20\) and \([\text{PCl}_5]=0.30\). \(K_c=\dfrac{0.20\times0.20}{0.30}=0.13\ \text{mol dm}^{-3}\).`, m: 4, hl: true },
          { q: r`Explain why a plot of \(\ln k\) against \(1/T\) gives \(E_a\).`, a: r`\(\ln k=\ln A-\dfrac{E_a}{R}\cdot\dfrac1T\) is a straight line with gradient \(-E_a/R\); so \(E_a=-R\times\text{gradient}\).`, m: 3, hl: true },
        ],
      },
      {
        id: "chem-11",
        code: "R3.1", unit: "Reactivity 3: What are the mechanisms of chemical change?",
        title: "Acids and bases: proton transfer",
        summary: "Brønsted–Lowry acids and bases, pH and Kw, strong and weak acids, neutralisation and titration curves.",
        keypoints: [
          "<strong>Brønsted–Lowry:</strong> an acid donates a proton (H⁺) and a base accepts one. Conjugate pairs differ by one H⁺: HA/A⁻ and B/BH⁺.",
          r`<strong>pH</strong> = \(-\log_{10}[\text{H}^+]\). At 298 K pure water has \(K_w=[\text{H}^+][\text{OH}^-]=1.0\times10^{-14}\), so pH 7 is neutral. \(\text{pH}+\text{pOH}=14\).`,
          r`<strong>Strong acids</strong> (HCl, HNO₃) are fully dissociated, so \([\text{H}^+]=c\). <strong>Weak acids</strong> partly dissociate: \(K_a=\dfrac{[\text{H}^+][\text{A}^-]}{[\text{HA}]}\), with \([\text{H}^+]\approx\sqrt{K_ac}\).`,
          "<strong>Neutralisation</strong> of a strong acid and strong base gives pH 7 at equivalence. A weak acid with a strong base gives pH above 7 at equivalence; the half-equivalence point gives pH = pKa.",
          "<strong>Indicators</strong> change colour over a pH range near their pKa; choose one whose range includes the equivalence-point pH (e.g. phenolphthalein for a strong acid–strong base titration).",
        ],
        formulas: [
          { n: "pH", f: r`\(\text{pH}=-\log[\text{H}^+]\)`, w: "Data booklet." },
          { n: "Ionic product of water", f: r`\(K_w=[\text{H}^+][\text{OH}^-]=10^{-14}\)`, w: "At 298 K." },
          { n: "Weak acid", f: r`\(K_a=\dfrac{[\text{H}^+]^2}{c}\)`, w: "When dissociation is small." },
          { n: "pKa", f: r`\(\text{p}K_a=-\log K_a\)`, w: "Smaller pKa → stronger acid." },
        ],
        examples: [
          { q: r`Find the pH of \(0.010\ \text{mol dm}^{-3}\) HCl.`, a: r`\([\text{H}^+]=0.010\); pH \(=2.00\).` },
          { q: r`Find the pH of \(0.10\ \text{mol dm}^{-3}\) ethanoic acid (\(K_a=1.8\times10^{-5}\)).`, a: r`\([\text{H}^+]=\sqrt{1.8\times10^{-5}\times0.10}=1.34\times10^{-3}\); pH \(=2.87\).` },
        ],
        practice: [
          { q: r`Find the pH of \(0.050\ \text{mol dm}^{-3}\) NaOH.`, a: r`\([\text{OH}^-]=0.050\); pOH \(=1.30\); pH \(=12.70\).`, m: 2 },
          { q: "Explain why the pH at the equivalence point of ethanoic acid with NaOH is above 7.", a: "At equivalence the solution contains the ethanoate ion, a weak base that hydrolyses water to produce OH⁻, so the solution is alkaline.", m: 2 },
        ],
      },
      {
        id: "chem-12",
        code: "R3.2", unit: "Reactivity 3: What are the mechanisms of chemical change?",
        title: "Redox: electron transfer",
        summary: "Oxidation and reduction, the activity series, electrochemical cells, electrolysis and redox in organic chemistry.",
        keypoints: [
          "<strong>Oxidation</strong> is loss of electrons (oxidation number increases); <strong>reduction</strong> is gain of electrons (oxidation number decreases). OIL RIG: oxidation is loss, reduction is gain.",
          "<strong>Activity series:</strong> a more reactive metal displaces a less reactive metal from solution, because it is more readily oxidised.",
          r`<strong>Galvanic cell:</strong> electrons flow from the more negative electrode (anode, oxidation) to the more positive (cathode, reduction). \(E^\circ_\text{cell}=E^\circ_\text{cathode}-E^\circ_\text{anode}\). A positive \(E^\circ_\text{cell}\) means a spontaneous reaction.`,
          r`<strong>Electrolysis:</strong> an electric current drives a non-spontaneous reaction. Anode (+) oxidation; cathode (−) reduction. Quantity of charge \(Q=It\); moles of electrons \(=\dfrac{Q}{F}\), \(F=96\,500\ \text{C mol}^{-1}\).`,
          "<strong>Redox in organic chemistry:</strong> oxidation of primary alcohols gives aldehydes then carboxylic acids (with excess oxidant); secondary alcohols give ketones; tertiary alcohols do not oxidise easily.",
        ],
        formulas: [
          { n: "Cell potential", f: r`\(E^\circ_\text{cell}=E^\circ_\text{cathode}-E^\circ_\text{anode}\)`, w: "Standard electrode potentials, data booklet." },
          { n: "Charge and electrolysis", f: r`\(Q=It,\ \ n(e^-)=\dfrac{Q}F\)`, w: "Faraday constant F." },
        ],
        examples: [
          { q: r`Find \(E^\circ\) for a cell made from Zn (\(E^\circ=-0.76\ \text{V}\)) and Cu (\(E^\circ=+0.34\ \text{V}\)).`, a: r`Copper is the cathode: \(E^\circ=0.34-(-0.76)=1.10\ \text{V}\).` },
        ],
        practice: [
          { q: r`Find the mass of copper deposited when a current of \(2.0\ \text{A}\) passes for \(30\ \text{min}\) through \(\text{Cu}^{2+}\) (\(M=63.5\)).`, a: r`\(Q=2.0\times1800=3600\ \text{C}\); \(n(e^-)=\dfrac{3600}{96500}=0.0373\); \(n(\text{Cu})=0.0187\); \(m=0.0187\times63.5=1.19\ \text{g}\).`, m: 5 },
          { q: "Identify the oxidising agent in \\(\\text{Zn}+\\text{Cu}^{2+}\\to\\text{Zn}^{2+}+\\text{Cu}\\).", a: "Cu²⁺ (it is reduced, gaining electrons).", m: 1 },
        ],
      },
      {
        id: "chem-h5",
        code: "R3.1–3.2 (HL)", unit: "Reactivity 3 (HL)", hl: true,
        title: "pKa, buffers and electrochemical cells",
        summary: "HL: weak acid and base equilibria, buffer solutions, and the electrochemical cell calculations.",
        keypoints: [
          { t: r`<strong>Buffer</strong>: a weak acid and its conjugate base (or a weak base and its conjugate acid) in similar amounts resists pH change on adding small amounts of acid or base. \(\text{pH}=\text{p}K_a+\log\dfrac{[\text{A}^-]}{[\text{HA}]}\) (Henderson–Hasselbalch).`, hl: true },
          { t: "<strong>Buffer action:</strong> added H⁺ reacts with the conjugate base; added OH⁻ reacts with the weak acid. Dilution does not change the pH much because the ratio stays the same.", hl: true },
          { t: r`<strong>Electrochemical cells</strong>: \(\Delta G^\circ=-nFE^\circ\), linking cell potential to free energy (\(n\) = electrons transferred). A cell reaches equilibrium when \(E=0\).`, hl: true },
        ],
        formulas: [
          { n: "Henderson–Hasselbalch", f: r`\(\text{pH}=\text{p}K_a+\log\dfrac{[\text{A}^-]}{[\text{HA}]}\)`, w: "Valid when both concentrations are large.", hl: true },
          { n: "Free energy and cell potential", f: r`\(\Delta G^\circ=-nFE^\circ\)`, w: "Spontaneous when E° > 0.", hl: true },
        ],
        examples: [
          { q: r`A buffer contains \(0.10\) mol dm⁻³ ethanoic acid (pKa 4.74) and \(0.20\) mol dm⁻³ sodium ethanoate. Find its pH.`, a: r`\(\text{pH}=4.74+\log\dfrac{0.20}{0.10}=4.74+0.30=5.04\).` },
        ],
        practice: [
          { q: r`Calculate the mass of sodium ethanoate (\(M=82.0\)) to add to \(500\ \text{cm}^3\) of \(0.10\ \text{mol dm}^{-3}\) ethanoic acid to give a buffer of pH 5.00 (pKa 4.74).`, a: r`\(\log\dfrac{[\text{A}^-]}{[\text{HA}]}=0.26\Rightarrow\dfrac{[\text{A}^-]}{[\text{HA}]}=1.82\). \([\text{A}^-]=0.182\ \text{mol dm}^{-3}\), so \(n=0.0910\ \text{mol}\) and \(m=7.5\ \text{g}\).`, m: 5, hl: true },
        ],
      },
      {
        id: "chem-13",
        code: "R3.3–3.4", unit: "Reactivity 3: What are the mechanisms of chemical change?",
        title: "Radicals, nucleophiles and electrophiles",
        summary: "Radical substitution and its three stages, and nucleophiles and electrophiles in curly-arrow mechanisms.",
        keypoints: [
          r`<strong>Homolytic fission</strong> breaks a bond so each atom takes one electron, forming radicals (\(\bullet\)). <strong>Heterolytic fission</strong> gives both electrons to one atom, forming ions.`,
          r`<strong>Radical substitution</strong> (e.g. methane with chlorine in UV light) has three stages: <em>initiation</em> \(\text{Cl}_2\to2\text{Cl}\bullet\); <em>propagation</em> (chain steps regenerate radicals); <em>termination</em> (two radicals combine).`,
          "<strong>Nucleophile:</strong> electron-pair donor (has a lone pair or negative charge). <strong>Electrophile:</strong> electron-pair acceptor (electron-deficient). Curly arrows show the movement of an electron pair from the nucleophile to the electrophile.",
          "<strong>Curly-arrow rules:</strong> the arrow starts at a lone pair or a bond and points to where the electrons end up; show every intermediate charge.",
        ],
        formulas: [],
        terms: [["Radical", "Species with an unpaired electron."], ["Nucleophile", "Electron-pair donor."], ["Electrophile", "Electron-pair acceptor."]],
        traps: ["Drawing a single-headed arrow for a pair of electrons.", "Forgetting that radical propagation steps must regenerate a radical."],
        examples: [
          { q: "Write the two propagation steps for the formation of chloromethane from methane.", a: r`\(\text{CH}_4+\text{Cl}\bullet\to\text{CH}_3\bullet+\text{HCl}\); \(\text{CH}_3\bullet+\text{Cl}_2\to\text{CH}_3\text{Cl}+\text{Cl}\bullet\). (Two steps are the propagation; termination is \(\text{Cl}\bullet+\text{Cl}\bullet\to\text{Cl}_2\).)` },
        ],
        practice: [
          { q: "Identify the nucleophile and electrophile in CH₃Br + OH⁻ → CH₃OH + Br⁻.", a: "Nucleophile: OH⁻ (donates a lone pair). Electrophile: the carbon in CH₃Br bonded to Br (electron deficient).", m: 2 },
          { q: "Explain why the bromine atom in the termination step of radical chlorination is not a chain carrier.", a: "Termination joins two radicals into a stable molecule, so no radicals remain to propagate the chain.", m: 2 },
        ],
      },
      {
        id: "chem-h6",
        code: "R3.4 (HL)", unit: "Reactivity 3 (HL)", hl: true,
        title: "Organic mechanisms: SN1, SN2, electrophilic addition and substitution",
        summary: "HL: SN1 and SN2 nucleophilic substitution, electrophilic addition to alkenes and electrophilic substitution of benzene.",
        keypoints: [
          { t: "<strong>SN2</strong> (primary halogenoalkanes): one concerted step, rate depends on [halogenoalkane] and [nucleophile], inversion of configuration.", hl: true },
          { t: "<strong>SN1</strong> (tertiary halogenoalkanes): two steps via a planar carbocation; rate depends only on [halogenoalkane]; attack from either face gives a racemic mixture.", hl: true },
          { t: "<strong>Carbocation stability:</strong> tertiary > secondary > primary, because alkyl groups donate electron density inductively.", hl: true },
          { t: "<strong>Electrophilic addition</strong> of HBr to an alkene: the π bond attacks H⁺ to give the more stable carbocation (Markovnikov’s rule), then Br⁻ adds.", hl: true },
          { t: "<strong>Electrophilic substitution</strong> of benzene (e.g. nitration with HNO₃/H₂SO₄): the electrophile NO₂⁺ attacks the delocalised π ring, then a proton is lost to restore aromaticity.", hl: true },
        ],
        formulas: [],
        examples: [
          { q: "Predict the major product of adding HBr to propene.", a: "2-bromopropane: the H adds to the terminal CH₂ carbon to give the more stable secondary carbocation, then Br⁻ bonds to the central carbon." },
        ],
        practice: [
          { q: "Explain why 2-bromo-2-methylpropane reacts by SN1 but 1-bromobutane reacts by SN2.", a: "The tertiary halide forms a stable tertiary carbocation in a slow first step, so SN1 is favoured. The primary halide is sterically open, so the nucleophile can attack directly in a single SN2 step.", m: 4, hl: true },
          { q: "Explain why benzene undergoes substitution rather than addition.", a: "Addition would destroy the delocalised π system and the stabilisation (aromaticity). Substitution replaces an H and keeps the ring intact.", m: 3, hl: true },
        ],
      },
    ],
    hide: [],
  });
})();
