(function () {
  const S_ECON = IB.subjects.econ;
  if (S_ECON && !S_ECON.levels.includes("HL")) S_ECON.levels = ["SL", "HL"];
  const r = String.raw;
  const DS = [
    { f: (q) => 10 - q, color: "a", label: "D", domain: [0, 10] },
    { f: (q) => 2 + q, color: "b", label: "S", domain: [0, 8] },
  ];
  IB.setNotes("econ", {
    pages: [
      {
        id: "econ-1",
        code: "1", unit: "Unit 1: Introduction to economics",
        title: "Foundations: scarcity, choice and the economic system",
        summary: "Scarcity and opportunity cost, production possibility curves, economic systems and how economists build models.",
        keypoints: [
          "<strong>Scarcity</strong> means unlimited wants but limited resources. Every choice has an <strong>opportunity cost</strong>: the value of the next best alternative forgone.",
          "<strong>Production possibility curve (PPC):</strong> the maximum combinations of two goods an economy can produce with its resources. Points inside it show unemployment or inefficiency; points outside need growth. Opportunity cost is the slope.",
          "<strong>Shifts of the PPC</strong> come from changes in quantity or quality of factors of production or technology, not from changes in demand.",
          "<strong>Economic systems:</strong> market (price mechanism decides), command (state decides), mixed (most real economies). The circular flow shows money flowing between households and firms, and leakages (saving, tax, imports) and injections (investment, government spending, exports).",
          "<strong>Positive</strong> statements can be tested; <strong>normative</strong> statements contain value judgements. Economic models use <em>ceteris paribus</em> to isolate one relationship.",
        ],
        formulas: [],
        diagrams: [
          { title: "Production possibility curve", x: [0, 10], y: [0, 10], xLabel: "Consumer goods", yLabel: "Capital goods",
            curves: [{ f: (x) => Math.sqrt(100 - x * x), domain: [0, 10], color: "a", label: "PPC" }],
            points: [{ at: [6, 8], label: "attainable", color: "a" }, { at: [2, 4], label: "inefficient", color: "r" }] },
        ],
        terms: [["Opportunity cost", "The benefit of the next best alternative given up."], ["Ceteris paribus", "Other things remaining equal."]],
        examples: [
          { q: "A government builds a hospital instead of a motorway. Identify the opportunity cost.", a: "The motorway (or whatever the money would have bought next best). Opportunity cost is measured in the value of the best alternative, not the total cost." },
        ],
        practice: [
          { q: "Explain why a movement from a point inside the PPC to a point on it does not require any change in resources.", a: "It means using previously idle or underused resources more efficiently; output rises without new inputs.", m: 2 },
        ],
      },
      {
        id: "econ-2",
        code: "2.1–2.2", unit: "Unit 2: Microeconomics",
        title: "Demand and supply",
        summary: "The law of demand, the law of supply, the determinants of each, movements along and shifts of the curves.",
        keypoints: [
          "<strong>Law of demand:</strong> as price falls, quantity demanded rises (ceteris paribus). Demand curve slopes downwards. Income effect and substitution effect explain it.",
          "<strong>Law of supply:</strong> as price rises, quantity supplied rises. Supply curve slopes upwards.",
          "<strong>Movement along</strong> a curve is caused only by a change in the good’s own price. <strong>Shift</strong> of demand: income, tastes, prices of substitutes and complements, population, expectations. Shift of supply: costs, technology, taxes and subsidies, number of producers, prices of other goods produced.",
          "<strong>Normal goods</strong> see demand rise as income rises; <strong>inferior goods</strong> see demand fall.",
        ],
        formulas: [],
        diagrams: [
          { title: "A shift of demand versus a movement along it", x: [0, 10], y: [0, 10], xLabel: "Quantity", yLabel: "Price",
            lines: [{ from: [0, 10], to: [10, 0], color: "a", label: "D₁" }, { from: [1, 9], to: [11, -1], color: "b", label: "D₂ (increase)", dash: true }] },
        ],
        examples: [
          { q: "Explain the effect on the demand for bus travel of a rise in the price of cars.", a: "Cars and buses are substitutes. A higher car price increases demand for buses, shifting the demand curve for buses to the right (not a movement along it)." },
        ],
        practice: [
          { q: "Distinguish between a change in quantity demanded and a change in demand for coffee.", a: "A change in quantity demanded is a movement along the curve caused by a change in coffee’s own price. A change in demand is a shift caused by a non-price factor such as income or tastes.", m: 3 },
        ],
      },
      {
        id: "econ-3",
        code: "2.3, 2.5", unit: "Unit 2: Microeconomics",
        title: "Market equilibrium, surplus and efficiency",
        summary: "Equilibrium, disequilibrium, the functions of the price mechanism, consumer and producer surplus and allocative efficiency.",
        keypoints: [
          "<strong>Equilibrium</strong> is where demand equals supply; the price clears the market. Above equilibrium there is a surplus (excess supply) that pushes price down; below there is a shortage that pushes price up.",
          "<strong>Price mechanism functions:</strong> rationing (allocating scarce goods), signalling (changes in price show where resources are needed), and incentives (higher prices reward producers and make consumers economise).",
          "<strong>Consumer surplus</strong> is the difference between what consumers are willing to pay and what they actually pay (area above price, below demand). <strong>Producer surplus</strong> is the area below price, above supply.",
          "<strong>Allocative efficiency</strong> is reached where price equals marginal cost, equivalently where total surplus is maximised. <strong>Deadweight loss</strong> is lost total surplus when the market is not at this point.",
        ],
        formulas: [
          { n: "Total surplus", f: r`\(\text{Total surplus}=\text{CS}+\text{PS}\)`, w: "Maximised at the market equilibrium if there are no market failures." },
        ],
        diagrams: [
          { title: "Equilibrium with consumer and producer surplus", x: [0, 10], y: [0, 10], xLabel: "Quantity", yLabel: "Price",
            lines: [{ from: [0, 10], to: [10, 0], color: "a", label: "D" }, { from: [0, 2], to: [8, 10], color: "b", label: "S" }],
            areas: [{ pts: [[0, 10], [4, 6], [0, 6]], color: "a", opacity: 0.22, label: "CS", at: [1, 8.4] }, { pts: [[0, 2], [4, 6], [0, 6]], color: "b", opacity: 0.22, label: "PS", at: [1, 4.6] }],
            points: [{ at: [4, 6], label: "E (4, 6)", color: "r" }] },
        ],
        examples: [
          { q: "Using D: P = 10 − Q and S: P = 2 + Q, find the equilibrium, consumer surplus and producer surplus.", a: "10 − Q = 2 + Q gives Q = 4, P = 6. CS = ½ × 4 × (10 − 6) = 8. PS = ½ × 4 × (6 − 2) = 8." },
        ],
        practice: [
          { q: "Explain the effect of a price set above equilibrium on the market.", a: "There is excess supply (a surplus). Producers want to sell more than consumers want to buy, so unsold stock builds up and downward pressure on price arises unless the price is held by a floor.", m: 3 },
        ],
      },
      {
        id: "econ-4",
        code: "2.4", unit: "Unit 2: Microeconomics",
        title: "Rational choice and behavioural economics",
        summary: "The assumptions of rational consumer choice and the behavioural limitations that challenge them, with nudges and choice architecture.",
        keypoints: [
          "<strong>Rational consumer:</strong> chooses the option that gives maximum utility given income, preferences and information, and is consistent (transitive).",
          "<strong>Bounded rationality:</strong> limited time, information and cognitive ability mean people use rules of thumb (heuristics).",
          "<strong>Behavioural biases:</strong> loss aversion (losses hurt more than equal gains please), present bias (overvaluing the present), framing effects, anchoring, and default bias.",
          "<strong>Choice architecture and nudges:</strong> changing how options are presented (defaults, labels, ordering) to steer choices without banning options, e.g. opt-out pension enrolment or calorie labelling.",
        ],
        formulas: [],
        terms: [["Heuristic", "A mental shortcut used to make decisions quickly."], ["Nudge", "A change in the choice environment that predictably alters behaviour."]],
        examples: [
          { q: "Evaluate the use of default options to increase organ donation.", a: "Benefits: opt-out defaults exploit inertia and raise donation rates without restricting choice. Limitations: some people may not understand the default, and a state default raises ethical questions about consent." },
        ],
        practice: [
          { q: "Explain how loss aversion could explain why consumers continue to hold losing investments.", a: "Consumers feel the pain of realising a loss more strongly than the pleasure of an equal gain, so they delay selling and hope to break even.", m: 3 },
        ],
      },
      {
        id: "econ-5",
        code: "2.6–2.7", unit: "Unit 2: Microeconomics",
        title: "Elasticities: PED, YED and PES",
        summary: "Price elasticity of demand, its determinants and its link to total revenue, income elasticity and price elasticity of supply.",
        keypoints: [
          r`<strong>PED</strong> \(=\dfrac{\%\Delta Q_d}{\%\Delta P}\); the sign is negative. Elastic if \(|PED|\gt1\), inelastic if \(|PED|\lt1\), unit elastic if \(=1\).`,
          "<strong>Determinants of PED:</strong> availability of substitutes, proportion of income spent, necessity vs luxury, time period, and how narrowly the market is defined.",
          "<strong>PED and total revenue:</strong> if demand is elastic, a price cut raises revenue; if inelastic, a price rise raises revenue. Total revenue = P × Q.",
          r`<strong>YED</strong> \(=\dfrac{\%\Delta Q_d}{\%\Delta Y}\): positive for normal goods, negative for inferior goods; luxury goods have YED above 1.`,
          r`<strong>PES</strong> \(=\dfrac{\%\Delta Q_s}{\%\Delta P}\): depends on spare capacity, time to adjust, and mobility of factors of production.`,
          "<strong>Uses of elasticity:</strong> firms set prices, governments set taxes (taxes on inelastic goods raise more revenue, with less reduction in quantity), and producers judge the effect of supply shocks.",
        ],
        formulas: [
          { n: "Price elasticity of demand", f: r`\(PED=\dfrac{\%\Delta Q_d}{\%\Delta P}\)`, w: "Use the absolute value to compare sizes." },
          { n: "Income elasticity of demand", f: r`\(YED=\dfrac{\%\Delta Q_d}{\%\Delta Y}\)`, w: "Sign shows normal or inferior." },
          { n: "Price elasticity of supply", f: r`\(PES=\dfrac{\%\Delta Q_s}{\%\Delta P}\)`, w: "Usually positive." },
        ],
        examples: [
          { q: "The price of a good rises by 10% and quantity demanded falls by 15%. Find PED and say what happens to revenue.", a: "PED = −15/10 = −1.5, so demand is elastic (|PED| > 1). Revenue falls because the percentage fall in quantity is greater than the percentage rise in price." },
        ],
        practice: [
          { q: "Explain why the government can raise more tax revenue by taxing cigarettes than luxury holidays.", a: "Cigarettes are addictive and have few close substitutes, so demand is inelastic: quantity falls little and the tax is mostly paid by consumers in higher prices, raising revenue. Luxury holidays are elastic, so quantity falls sharply and revenue is lower.", m: 4 },
        ],
      },
      {
        id: "econ-h1",
        code: "2.5 (HL)", unit: "Unit 2: Microeconomics (HL)", hl: true,
        title: "Theory of the firm: costs, revenue and profit",
        summary: "HL: short-run and long-run costs, marginal and average curves, revenue concepts, profit maximisation and alternative objectives of firms.",
        keypoints: [
          { t: "<strong>Short run:</strong> at least one factor is fixed. Total cost = TFC + TVC. Marginal product eventually falls (diminishing marginal returns), so marginal cost rises after a point.", hl: true },
          { t: "<strong>Cost curves:</strong> the MC curve cuts the ATC and AVC curves at their minimum points. AFC falls continuously as output rises.", hl: true },
          { t: "<strong>Long run:</strong> all factors are variable. Economies of scale lower LRAC as output rises; diseconomies of scale raise it. The LRAC envelope is U-shaped.", hl: true },
          { t: "<strong>Revenue:</strong> TR = P × Q; AR = P; MR is the change in TR from one more unit. Profit is maximised where MC = MR.", hl: true },
          { t: "<strong>Alternative goals:</strong> sales (revenue) maximisation, where MR = 0, which gives more output and a lower price than profit maximisation; growth; and managerial or social objectives.", hl: true },
        ],
        formulas: [
          { n: "Profit maximisation", f: r`\(MC=MR\)`, w: "Second-order condition: MC cuts MR from below.", hl: true },
          { n: "Total cost", f: r`\(TC=TFC+TVC\)`, w: "Short run.", hl: true },
        ],
        diagrams: [
          { title: "Short-run cost curves (illustrative)", x: [0, 10], y: [0, 12], xLabel: "Output", yLabel: "£ per unit",
            curves: [{ f: (q) => 0.4 * q * q - 3 * q + 10, domain: [0.6, 10], color: "c", label: "ATC" }, { f: (q) => 0.3 * q * q - 2 * q + 6, domain: [0.2, 10], color: "r", label: "MC" }],
            hlines: [{ y: 0, label: "", dash: true }] },
        ],
        examples: [
          { q: "A firm faces P = 12 − Q and TC = Q² + 2Q. Find the profit-maximising output and price.", a: "TR = 12Q − Q², MR = 12 − 2Q. MC = 2Q + 2. MR = MC: 12 − 2Q = 2Q + 2 gives Q = 2.5, P = 9.5." },
        ],
        practice: [
          { q: "Explain why the firm’s MC curve intersects its average total cost curve at the minimum point of ATC.", a: "When MC is below ATC, the average is falling; when MC is above ATC, the average is rising. So MC must pass through the minimum point of ATC.", m: 3, hl: true },
        ],
      },
      {
        id: "econ-h2",
        code: "2.11 (HL)", unit: "Unit 2: Microeconomics (HL)", hl: true,
        title: "Market structures: perfect competition, monopoly and oligopoly",
        summary: "HL: the characteristics and outcomes of perfect competition, monopoly, monopolistic competition and oligopoly, with game theory and regulation.",
        keypoints: [
          { t: "<strong>Perfect competition:</strong> many firms, identical products, free entry and exit, perfect information. Firms are price takers; in the long run P = MC = min ATC and only normal profit.", hl: true },
          { t: "<strong>Monopoly:</strong> one seller with barriers to entry. MR lies below AR, so the firm sets P above MC at the output where MR = MC. This causes allocative inefficiency and a deadweight loss.", hl: true },
          { t: "<strong>Monopolistic competition:</strong> many firms selling differentiated products with some price-setting power; firms earn normal profit in the long run and have excess capacity.", hl: true },
          { t: "<strong>Oligopoly:</strong> few large firms that are interdependent. Game theory (e.g. the prisoner’s dilemma) explains collusion and price stability; a kinked demand curve explains sticky prices.", hl: true },
          { t: "<strong>Regulation:</strong> price caps, competition policy, breaking up firms, and encouraging contestable markets.", hl: true },
        ],
        formulas: [
          { n: "Monopoly output rule", f: r`\(MR=MC\), then \(P\) from the demand curve`, w: "Price is read from the demand curve, not from MC.", hl: true },
        ],
        diagrams: [
          { title: "Monopoly versus perfect competition", x: [0, 10], y: [0, 10], xLabel: "Quantity", yLabel: "Price",
            lines: [{ from: [0, 10], to: [10, 0], color: "a", label: "D = AR" }, { from: [0, 10], to: [5, 0], color: "b", label: "MR", dash: true }, { from: [0, 2], to: [8, 10], color: "c", label: "MC" }],
            points: [{ at: [2.67, 7.33], label: "monopoly P", color: "r" }, { at: [4, 6], label: "competitive P", color: "g" }] },
        ],
        examples: [
          { q: "Explain why a monopolist will not produce where the price equals marginal cost.", a: "Because MR is below price, it sets output where MR = MC and charges the higher price from the demand curve. At P = MC the firm would produce more, but its extra revenue would fall below its marginal cost." },
        ],
        practice: [
          { q: "Using the prisoner’s dilemma, explain why two oligopolists may end up in a price war even though both would prefer to collude.", a: "Each firm’s dominant strategy is to undercut its rival because it does better whatever the rival does. The Nash equilibrium is therefore a price war, even though collusion would give both higher profits.", m: 4, hl: true },
        ],
      },
      {
        id: "econ-6",
        code: "2.8", unit: "Unit 2: Microeconomics",
        title: "Government intervention in markets",
        summary: "Reasons for intervention, indirect taxes, subsidies, maximum and minimum prices, with the effects and evaluation of each.",
        keypoints: [
          "<strong>Why intervene:</strong> to correct market failure, protect consumers, redistribute income, raise revenue, or support producers.",
          "<strong>Indirect tax</strong> shifts the supply curve up by the tax per unit. The tax is shared between buyers and sellers; the side with the less elastic curve bears more of it (tax incidence).",
          "<strong>Subsidy</strong> shifts supply to the right; price received by producers rises or consumers pay less; quantity rises but the subsidy costs the government money.",
          "<strong>Maximum price (price ceiling)</strong> below equilibrium creates a shortage; <strong>minimum price (floor)</strong> above equilibrium creates a surplus (e.g. agricultural price support or minimum wage).",
          "<strong>Evaluation:</strong> consider elasticity, the size of the deadweight loss, black markets, administrative cost and whether the intervention targets the market failure correctly.",
        ],
        formulas: [],
        diagrams: [
          { title: "Indirect tax: D: P = 10 − Q, S: P = 2 + Q, tax = 2", x: [0, 10], y: [0, 10], xLabel: "Quantity", yLabel: "Price",
            lines: [{ from: [0, 10], to: [10, 0], color: "a", label: "D" }, { from: [0, 2], to: [8, 10], color: "b", label: "S" }, { from: [0, 4], to: [8, 12], color: "r", label: "S + tax", dash: true }],
            points: [{ at: [4, 6], label: "E₀", color: "g" }, { at: [3, 7], label: "buyers pay 7", color: "r" }, { at: [3, 5], label: "sellers keep 5", color: "r" }] },
        ],
        examples: [
          { q: "With D: P = 10 − Q and S: P = 2 + Q, a tax of 2 per unit is imposed. Find the new quantity and the deadweight loss.", a: "New S: P = 4 + Q. 10 − Q = 4 + Q gives Q = 3. Buyers pay 7, sellers keep 5. Deadweight loss = ½ × (4 − 3) × 2 = 1." },
        ],
        practice: [
          { q: "Explain why a maximum price below the equilibrium price may lead to lower quality rather than just a shortage.", a: "At a controlled price below equilibrium, suppliers have less incentive to maintain quality or supply, and buyers queue. Firms can reduce costs by cutting quality because they cannot raise price.", m: 3 },
        ],
      },
      {
        id: "econ-7",
        code: "2.9", unit: "Unit 2: Microeconomics",
        title: "Market failure: externalities and common pool resources",
        summary: "Market failure, negative and positive externalities, common pool resources and the policies that correct them.",
        keypoints: [
          "<strong>Market failure</strong> occurs when the free market does not allocate resources efficiently. Causes include externalities, public goods, information failures, and market power.",
          r`<strong>Externality:</strong> a cost or benefit to third parties not reflected in price. Social cost \(=\) private cost + external cost; social benefit \(=\) private benefit + external benefit.`,
          "<strong>Negative externality</strong> (e.g. pollution): the market overproduces, the output where MSC = MSB is lower than the market output. <strong>Positive externality</strong> (e.g. education): underproduction.",
          "<strong>Common pool resources</strong> are rival but non-excludable (fish stocks). Overuse leads to the tragedy of the commons.",
          "<strong>Policies:</strong> indirect taxes (Pigouvian tax) and tradable permits for negative externalities; subsidies for positive; regulation, property rights, quotas and sustainable management for common pool resources.",
        ],
        formulas: [
          { n: "Social cost", f: r`\(MSC=MPC+MEC\)`, w: "MEC = marginal external cost." },
          { n: "Social benefit", f: r`\(MSB=MPB+MEB\)`, w: "MEB = marginal external benefit." },
        ],
        diagrams: [
          { title: "Negative production externality (MPC = 2 + Q, MSC = 4 + Q, MPB = 10 − Q)", x: [0, 10], y: [0, 10], xLabel: "Quantity", yLabel: "£",
            lines: [{ from: [0, 10], to: [10, 0], color: "a", label: "MPB = D" }, { from: [0, 2], to: [8, 10], color: "b", label: "MPC = S" }, { from: [0, 4], to: [6, 10], color: "r", label: "MSC", dash: true }],
            points: [{ at: [4, 6], label: "market", color: "g" }, { at: [3, 7], label: "social optimum", color: "r" }] },
        ],
        examples: [
          { q: "Using the diagram values above, find the market quantity, the socially optimal quantity and the deadweight loss.", a: "Market Q = 4 (where 10 − Q = 2 + Q). Optimal Q = 3 (where 10 − Q = 4 + Q). The deadweight loss is ½ × (4 − 3) × (8 − 6) = 1 (the wedge between MSC and MPB over the excess output)." },
        ],
        practice: [
          { q: "Evaluate the use of tradable pollution permits compared with a pollution tax.", a: "Permits fix the total pollution level, so the environmental outcome is certain, and the market finds the cheapest abatement; however, prices can be volatile and the scheme needs monitoring. A tax gives a price signal and certain revenue, but the pollution outcome is less certain.", m: 6 },
        ],
      },
      {
        id: "econ-8",
        code: "2.10", unit: "Unit 2: Microeconomics",
        title: "Public goods",
        summary: "Characteristics of public goods, the free-rider problem, and government responses.",
        keypoints: [
          "<strong>Public goods</strong> are non-rival (one person’s use does not reduce another’s) and non-excludable (people cannot be prevented from using them). Examples: street lighting, national defence, clean air.",
          "<strong>Free-rider problem:</strong> people can enjoy the good without paying, so private firms cannot make a profit and will underprovide it.",
          "<strong>Government responses:</strong> direct provision funded through taxation; subsidies to private providers; regulation; and cost–benefit analysis to judge whether a project is worth doing.",
          "<strong>Quasi-public goods</strong> have some excludability (toll roads) but still cause positive externalities.",
        ],
        formulas: [],
        terms: [["Non-rival", "One person’s consumption does not reduce what is available to others."], ["Free rider", "Someone who benefits from a good without paying for it."]],
        examples: [
          { q: "Explain why a lighthouse is commonly cited as a public good.", a: "Once built, its light is available to all ships (non-excludable) and one ship’s use does not reduce its availability to others (non-rival). Private firms therefore struggle to charge for its use." },
        ],
        practice: [
          { q: "Distinguish between a public good and a common pool resource.", a: "A public good is non-rival and non-excludable. A common pool resource is rival but non-excludable, so use by one person reduces what is left for others.", m: 3 },
        ],
      },
    ],
    hide: [],
  });
})();
