(function () {
  const r = String.raw;
  IB.setNotes("econ", {
    pages: [
      {
        id: "econ-9",
        code: "3.1", unit: "Unit 3: Macroeconomics",
        title: "Measuring economic activity",
        summary: "Measuring national output with the expenditure, income and output approaches, real and nominal GDP, the limitations of GDP and the business cycle.",
        keypoints: [
          r`<strong>Expenditure approach:</strong> \(Y=C+I+G+(X-M)\). Consumption, investment (including inventory changes), government spending, and net exports.`,
          "<strong>Income and output approaches</strong> give the same total in principle: incomes (wages, rent, interest, profit) equal the value added at each stage of production. Avoid double counting by counting only final goods.",
          "<strong>Real vs nominal GDP:</strong> nominal GDP uses current prices; real GDP adjusts for inflation (base year prices). Real GDP growth is the best measure of an increase in output.",
          "<strong>GDP per capita</strong> divides output by population, a rough measure of average living standards; GDP at PPP adjusts for price differences between countries.",
          "<strong>Limitations of GDP:</strong> ignores unpaid work and the informal economy, does not measure environmental damage or depletion, says nothing on distribution or quality of life, and is affected by changes in quality.",
          "<strong>Business cycle:</strong> boom, downturn, recession (two or more quarters of falling real GDP), recovery. The output gap measures how far real GDP is from potential output.",
        ],
        formulas: [
          { n: "Expenditure GDP", f: r`\(Y=C+I+G+(X-M)\)`, w: "Final expenditure at market prices." },
          { n: "Real GDP", f: r`\(\text{real GDP}=\dfrac{\text{nominal GDP}}{\text{price index}}\times100\)`, w: "Base year index = 100." },
        ],
        diagrams: [
          { title: "Business cycle (illustrative real GDP path)", x: [0, 12.6], y: [90, 110], xLabel: "time", yLabel: "real GDP",
            curves: [{ f: (t) => 100 + 6 * Math.sin(t), color: "a", label: "real GDP" }, { f: () => 100, color: "g", dash: true, label: "potential" }] },
        ],
        examples: [
          { q: r`Consumption is 600, investment 150, government spending 200, exports 180 and imports 170 (all in £bn). Find GDP.`, a: r`\(Y=600+150+200+(180-170)=960\).` },
        ],
        practice: [
          { q: "Explain why a country’s GDP can rise while its citizens become worse off.", a: "GDP ignores environmental damage, the value of unpaid work, the distribution of income and non-market factors such as leisure. Output may rise while these fall.", m: 3 },
        ],
      },
      {
        id: "econ-10",
        code: "3.2", unit: "Unit 3: Macroeconomics",
        title: "Aggregate demand and aggregate supply",
        summary: "The AD and AS curves, short-run and long-run equilibrium, output gaps, and the multiplier.",
        keypoints: [
          "<strong>Aggregate demand</strong> is the total planned spending in the economy at each price level; the AD curve slopes downwards because of the wealth effect, interest-rate effect and exchange-rate effect.",
          "<strong>AD shifts</strong> when C, I, G or (X − M) change, e.g. a rise in confidence, a tax cut or a rise in exports.",
          "<strong>Short-run aggregate supply (SRAS)</strong> slopes upwards: firms supply more at higher prices because some costs are sticky. <strong>Long-run aggregate supply (LRAS)</strong> is vertical at potential output.",
          "<strong>Equilibrium:</strong> AD meets SRAS. A <strong>negative output gap</strong> (recessionary) means real GDP below potential; a <strong>positive output gap</strong> (inflationary) means above potential.",
          "<strong>Multiplier (SL concept):</strong> an initial rise in spending leads to a larger rise in national income as income is re-spent. Leakages (saving, tax, imports) reduce the size of the multiplier.",
        ],
        formulas: [
          { n: "Simple multiplier", f: r`\(k=\dfrac1{1-MPC}=\dfrac1{MPW}\)`, w: "MPW = marginal propensity to withdraw.", hl: false },
        ],
        diagrams: [
          { title: "AD–AS equilibrium with LRAS", x: [0, 10], y: [0, 10], xLabel: "Real GDP", yLabel: "Price level",
            lines: [{ from: [0, 10], to: [10, 0], color: "a", label: "AD" }, { from: [0, 2], to: [10, 10], color: "b", label: "SRAS" }, { from: [8, 0], to: [8, 10], color: "g", label: "LRAS", dash: true }],
            points: [{ at: [6, 4], label: "E", color: "r" }] },
        ],
        examples: [
          { q: "AD: P = 10 − 0.5Q and SRAS: P = 2 + 0.5Q. Find the equilibrium price level and output.", a: "10 − 0.5Q = 2 + 0.5Q gives Q = 8, P = 6. If potential output is 6, there is a positive output gap of 2." },
        ],
        practice: [
          { q: "Explain the effect of an increase in government spending on the price level and output in the short run.", a: "AD shifts right. In the short run output rises and the price level rises, because the SRAS curve slopes upwards and some inputs are sticky. The output gap becomes positive if spending exceeds potential output.", m: 4 },
        ],
      },
      {
        id: "econ-11",
        code: "3.3", unit: "Unit 3: Macroeconomics",
        title: "Macroeconomic objectives",
        summary: "The main macroeconomic objectives, how they are measured, and the trade-offs between them.",
        keypoints: [
          "<strong>Low unemployment:</strong> unemployment is people of working age who are without work, actively seeking it and available to start. Types: cyclical, structural, frictional and seasonal.",
          "<strong>Low and stable inflation:</strong> a sustained rise in the general price level, measured by the consumer price index (CPI). Many central banks target around 2%.",
          "<strong>Economic growth:</strong> a sustained increase in real GDP, which raises living standards if population growth is lower.",
          "<strong>Other objectives:</strong> equitable distribution of income, a sustainable environment, and balance of payments equilibrium.",
          "<strong>Trade-offs:</strong> reducing unemployment through expansion can increase inflation (the short-run Phillips curve); growth can damage the environment. Policies usually aim for a balance.",
        ],
        formulas: [
          { n: "Inflation rate", f: r`\(\pi=\dfrac{CPI_t-CPI_{t-1}}{CPI_{t-1}}\times100\)`, w: "Percentage change in the price index." },
          { n: "Unemployment rate", f: r`\(\dfrac{\text{unemployed}}{\text{labour force}}\times100\)`, w: "Labour force = employed + unemployed." },
        ],
        examples: [
          { q: "The CPI rises from 120 to 126 in one year. Find the inflation rate.", a: "(126 − 120)/120 × 100 = 5%." },
        ],
        practice: [
          { q: "Explain why a fall in unemployment can coincide with a rise in inflation.", a: "When unemployment is low, firms compete for workers, pushing up wages and costs. Demand is high, so firms raise prices; the economy moves along the short-run Phillips curve.", m: 3 },
        ],
      },
      {
        id: "econ-12",
        code: "3.4", unit: "Unit 3: Macroeconomics",
        title: "Inequality and poverty",
        summary: "Equity and equality, the measurement of income inequality with the Lorenz curve and the Gini coefficient, poverty, and policies to reduce them.",
        keypoints: [
          "<strong>Equality</strong> means everyone receives the same; <strong>equity</strong> means fairness, which may require unequal treatment to achieve equal outcomes.",
          "<strong>Lorenz curve</strong> plots cumulative % of income against cumulative % of population. The further it bows from the diagonal, the greater the inequality.",
          r`<strong>Gini coefficient</strong> \(G\) = area between the diagonal and the Lorenz curve ÷ total area under the diagonal; it ranges from 0 (perfect equality) to 1 (one person has all income).`,
          "<strong>Poverty</strong> is measured as an absolute poverty line (a fixed income needed for basic needs) or a relative line (a percentage of median income).",
          "<strong>Policies:</strong> progressive taxation, welfare transfers, minimum wages, education and healthcare provision, and labour-market policies that improve access to jobs.",
        ],
        formulas: [
          { n: "Gini coefficient", f: r`\(G=\dfrac{A}{A+B}\)`, w: "A = area between diagonal and Lorenz curve, B = area under the Lorenz curve." },
        ],
        examples: [
          { q: "Explain why a progressive income tax can reduce income inequality.", a: "Higher earners pay a larger share of their income in tax, so post-tax income is more equal. Transfers to low earners raise their income proportionally more." },
        ],
        practice: [
          { q: "Evaluate a national minimum wage as a way to reduce poverty.", a: "Benefits: raises incomes of low-paid workers, may reduce benefit dependency. Limitations: may cause unemployment if set too high, may not help those without work, and effects depend on the elasticity of labour demand.", m: 6 },
        ],
      },
      {
        id: "econ-13",
        code: "3.5–3.6", unit: "Unit 3: Macroeconomics",
        title: "Monetary and fiscal policy",
        summary: "How central banks use interest rates and quantitative easing, how governments use spending and taxation, and the budget balance.",
        keypoints: [
          "<strong>Monetary policy</strong> is set by the central bank: raising interest rates reduces borrowing and spending (contractionary); cutting rates expands demand. Transmission runs through borrowing costs, asset prices, the exchange rate and confidence.",
          "<strong>Quantitative easing</strong> means the central bank buys financial assets to increase the money supply and lower long-term interest rates, used when rates are near zero.",
          "<strong>Fiscal policy</strong> changes government spending and taxation. Expansionary fiscal policy raises AD; contractionary reduces it. <strong>Automatic stabilisers</strong> (e.g. welfare payments and progressive tax) respond without a decision.",
          "<strong>Budget balance</strong> = tax revenue − government spending. A deficit adds to national debt; a surplus reduces it. The structural balance removes the cyclical effect.",
          "<strong>Evaluation:</strong> time lags, conflicting targets, crowding out, the independence of the central bank, and the effectiveness of policy at the zero lower bound.",
        ],
        formulas: [
          { n: "Budget balance", f: r`\(\text{budget balance}=T-G\)`, w: "Deficit when negative." },
        ],
        examples: [
          { q: "Explain why a central bank may keep interest rates unchanged even when inflation is above target.", a: "Monetary policy works with long and variable time lags. The bank may judge that inflation will fall on its own as temporary supply shocks pass, and that raising rates now would cause unnecessary unemployment." },
        ],
        practice: [
          { q: "Compare monetary and fiscal policy as methods of expanding demand in a recession.", a: "Monetary policy is set independently and can act quickly, but is less effective in a liquidity trap and works through interest rates. Fiscal policy can target specific groups and infrastructure, but takes longer to approve and may add to debt.", m: 5 },
        ],
      },
      {
        id: "econ-h3",
        code: "3.2–3.6 (HL)", unit: "Unit 3: Macroeconomics (HL)", hl: true,
        title: "HL macro: multiplier, Phillips curve and money creation",
        summary: "HL: the multiplier in detail, Keynesian and monetarist views of aggregate supply, the Phillips curve and the money creation process.",
        keypoints: [
          { t: r`<strong>Multiplier:</strong> \(k=\dfrac{1}{MPW}\), where MPW = MPS + MPT + MPM. The change in income \(\Delta Y=k\times\Delta G\), with a lower multiplier when leakages are larger.`, hl: true },
          { t: "<strong>Keynesian AS:</strong> horizontal when there is spare capacity (demand drives output with no price rise), upward sloping, and vertical at full employment. <strong>Monetarist/classical AS:</strong> vertical in the long run, so demand policy only changes the price level.", hl: true },
          { t: r`<strong>Phillips curve:</strong> the short-run trade-off between inflation and unemployment. In the long run the curve is vertical at the natural rate of unemployment; expectations shift the curve.`, hl: true },
          { t: r`<strong>Money creation:</strong> commercial banks hold a fraction of deposits (reserve ratio) and lend the rest. The maximum money multiplier is \(\dfrac1{\text{reserve ratio}}\).`, hl: true },
        ],
        formulas: [
          { n: "Multiplier", f: r`\(\Delta Y=\dfrac{1}{MPW}\Delta J\)`, w: "J = injections.", hl: true },
          { n: "Money multiplier", f: r`\(\Delta M=\dfrac{1}{r}\Delta D\)`, w: "r = reserve ratio, D = new deposit.", hl: true },
        ],
        examples: [
          { q: r`MPC = 0.75 and government spending rises by 100. Find the change in national income (no other leakages).`, a: r`\(k=\dfrac1{1-0.75}=4\); \(\Delta Y=4\times100=400\).` },
          { q: "The reserve ratio is 10% and a new deposit of 1000 enters the banking system. Find the maximum increase in money supply.", a: r`\(\Delta M=\dfrac{1}{0.10}\times1000=10\,000\).` },
        ],
        practice: [
          { q: "Explain why expansionary demand policy has a larger effect on output when there is spare capacity than at full employment.", a: "With spare capacity, firms can raise output without raising costs much, so the Keynesian AS is flat and real output rises substantially. At full employment, the AS is steep or vertical, so most of the increase in demand becomes higher prices.", m: 4, hl: true },
        ],
      },
      {
        id: "econ-14",
        code: "3.7", unit: "Unit 3: Macroeconomics",
        title: "Supply-side policies",
        summary: "Aims of supply-side policy, interventionist and market-based approaches, and their evaluation.",
        keypoints: [
          "<strong>Aim:</strong> to shift LRAS to the right, raising potential output, lowering the price level and increasing employment without inflation.",
          "<strong>Interventionist policies:</strong> government spending on education and training, infrastructure, research and development, and industrial policy.",
          "<strong>Market-based policies:</strong> deregulation, privatisation, lower taxes on income and profits, labour-market flexibility, and trade liberalisation to increase competition and incentives.",
          "<strong>Evaluation:</strong> effects take a long time to appear; costs may be high; benefits may be unequal (market-based policies may widen inequality); success depends on correctly identifying the cause of supply weakness.",
        ],
        formulas: [],
        diagrams: [
          { title: "A supply-side shift of LRAS to the right", x: [0, 10], y: [0, 10], xLabel: "Real GDP", yLabel: "Price level",
            lines: [{ from: [4, 0], to: [4, 10], color: "a", label: "LRAS₁" }, { from: [6, 0], to: [6, 10], color: "b", label: "LRAS₂" }] },
        ],
        examples: [
          { q: "Explain how privatisation may improve efficiency and why it could also reduce equity.", a: "Private firms face competition and profit incentives, which can lower costs and raise investment. But they may cut services to unprofitable areas, so access and fairness can suffer." },
        ],
        practice: [
          { q: "Evaluate the use of education spending as a supply-side policy.", a: "It raises human capital and productivity, shifting LRAS, and can reduce inequality. However, the effects are slow, the cost is high, and the benefits depend on the quality of education and the skills demanded by employers.", m: 5 },
        ],
      },
      {
        id: "econ-15",
        code: "4.1–4.3", unit: "Unit 4: The global economy",
        title: "International trade and protectionism",
        summary: "The benefits of trade, the types of protectionism and their effects, and the arguments for and against protection.",
        keypoints: [
          "<strong>Benefits of trade:</strong> specialisation according to comparative advantage, lower prices, more choice, economies of scale, and increased competition and innovation.",
          "<strong>Protectionism</strong> restricts trade: tariffs (a tax on imports), quotas (a limit on quantity), subsidies (support for domestic producers), and non-tariff barriers (regulations, standards and bureaucratic delays).",
          "<strong>Effects of a tariff:</strong> domestic price rises, domestic output rises, consumption falls, imports fall, and the government gains tax revenue. Consumer surplus falls, and a deadweight loss arises.",
          "<strong>Arguments for protection:</strong> infant industries, strategic industries, protecting jobs, correcting a trade deficit, anti-dumping and national security.",
          "<strong>Arguments against:</strong> higher prices for consumers, retaliation and trade wars, inefficiency for protected firms, and reduced global welfare.",
        ],
        formulas: [],
        diagrams: [
          { title: "A tariff on imports (world price 4, tariff 1)", x: [0, 10], y: [0, 10], xLabel: "Quantity", yLabel: "Price",
            lines: [{ from: [0, 10], to: [10, 0], color: "a", label: "D" }, { from: [0, 2], to: [8, 10], color: "b", label: "S" }, { from: [0, 4], to: [10, 4], color: "g", label: "world price", dash: true }, { from: [0, 5], to: [10, 5], color: "r", label: "price with tariff", dash: true }] },
        ],
        examples: [
          { q: "Using the diagram (D: P = 10 − Q, S: P = 2 + Q, world price 4), find imports before and after a tariff of 1 per unit.", a: "Free trade: Qd = 6, Qs = 2, imports 4. With tariff, price 5: Qd = 5, Qs = 3, imports 2. Government revenue = 1 × 2 = 2." },
        ],
        practice: [
          { q: "Evaluate the infant industry argument for tariffs.", a: "It may allow a young industry to achieve economies of scale and become competitive, which is a valid long-term gain. However, protected firms may never become competitive, consumers pay higher prices, and governments may find it hard to remove the tariff later.", m: 6 },
        ],
      },
      {
        id: "econ-16",
        code: "4.4", unit: "Unit 4: The global economy",
        title: "Economic integration",
        summary: "The levels of economic integration, trade creation and trade diversion, and the advantages and disadvantages of a monetary union.",
        keypoints: [
          "<strong>Levels of integration:</strong> preferential trade area (lower tariffs on some goods), free trade area (no tariffs among members), customs union (common external tariff), common market (free movement of factors), economic union (common policies), monetary union (common currency).",
          "<strong>Trade creation</strong> happens when members switch from high-cost domestic production to lower-cost imports from a partner. <strong>Trade diversion</strong> happens when imports shift from a lower-cost outside supplier to a higher-cost partner because of the tariff preference.",
          "<strong>Monetary union advantages:</strong> lower transaction costs, price transparency, reduced exchange-rate risk and greater confidence for investment.",
          "<strong>Monetary union disadvantages:</strong> loss of independent monetary and exchange-rate policy, and difficulties when countries face asymmetric shocks.",
        ],
        formulas: [],
        examples: [
          { q: "Explain why a customs union may improve welfare overall even though it causes trade diversion.", a: "If trade creation outweighs trade diversion, the gain from cheaper partner imports and greater specialisation can exceed the loss from switching away from the lowest-cost outside supplier." },
        ],
        practice: [
          { q: "Evaluate whether a country should join a monetary union.", a: "Joining reduces transaction costs and exchange-rate uncertainty and may encourage trade and investment. But the country loses control of interest rates and the exchange rate, so it is harder to respond to a country-specific recession. The decision depends on labour mobility, flexibility of wages and the similarity of the business cycles.", m: 6 },
        ],
      },
      {
        id: "econ-17",
        code: "4.5–4.6", unit: "Unit 4: The global economy",
        title: "Exchange rates and the balance of payments",
        summary: "Floating, fixed and managed exchange rates, the effects of depreciation and appreciation, and the components of the balance of payments.",
        keypoints: [
          "<strong>Floating exchange rate:</strong> determined by supply and demand for the currency. <strong>Fixed:</strong> the government pegs the rate to another currency. <strong>Managed:</strong> the government intervenes sometimes.",
          "<strong>Depreciation</strong> (fall in value) makes exports cheaper and imports dearer; <strong>appreciation</strong> does the reverse. Effects depend on the price elasticities of demand for exports and imports and the time lag.",
          "<strong>Current account</strong> = goods and services balance + primary income + secondary income. <strong>Capital and financial account</strong> records flows of capital and investment. Together they sum to zero: a current-account deficit is financed by a capital-account surplus.",
          "<strong>Causes of a current-account deficit:</strong> a strong currency, high domestic demand, low competitiveness or low productivity, and high inflation relative to trading partners.",
          "<strong>Policies:</strong> expenditure-switching (tariffs, devaluation) and expenditure-reducing (contractionary fiscal or monetary policy), and supply-side measures to improve competitiveness.",
        ],
        formulas: [
          { n: "Balance of payments identity", f: r`\(\text{current account}+\text{capital and financial account}=0\)`, w: "Ignoring errors and omissions." },
        ],
        examples: [
          { q: "Explain why a fall in the value of a currency might not immediately improve the current account.", a: "Import prices rise immediately while export volumes respond slowly because contracts and buyer habits take time to change. The current account may worsen first, which is the J-curve effect." },
        ],
        practice: [
          { q: "Evaluate the effect of a rise in interest rates on the exchange rate and the current account.", a: "Higher interest rates attract capital inflows, appreciating the currency. Exports become dearer and imports cheaper, which tends to worsen the current account, although reduced domestic demand may lower imports.", m: 5 },
        ],
      },
      {
        id: "econ-h4",
        code: "4.1–4.7 (HL)", unit: "Unit 4: The global economy (HL)", hl: true,
        title: "HL international: comparative advantage, terms of trade and Marshall–Lerner",
        summary: "HL: comparative advantage with opportunity costs, the terms of trade, the Marshall–Lerner condition and the J-curve, and tariff calculations.",
        keypoints: [
          { t: "<strong>Comparative advantage:</strong> a country has a comparative advantage in a good if its opportunity cost of producing it is lower than another country’s, even if it is not the absolute cheapest producer.", hl: true },
          { t: r`<strong>Terms of trade</strong> \(=\dfrac{\text{export price index}}{\text{import price index}}\times100\). A rise means each unit of exports buys more imports.`, hl: true },
          { t: r`<strong>Marshall–Lerner condition:</strong> a devaluation improves the current account if the sum of the price elasticities of demand for exports and imports is greater than 1 (in absolute value).`, hl: true },
          { t: "<strong>J-curve:</strong> after depreciation, the current account first worsens because prices adjust before volumes; it improves later as quantities respond.", hl: true },
        ],
        formulas: [
          { n: "Terms of trade", f: r`\(\text{ToT}=\dfrac{P_x}{P_m}\times100\)`, w: "Index numbers.", hl: true },
          { n: "Marshall–Lerner", f: r`\(|PED_x+PED_m|\gt1\)`, w: "Sum of elasticities of exports and imports.", hl: true },
        ],
        examples: [
          { q: "Country A has an opportunity cost of 2 units of wheat per unit of cloth; Country B has 0.5 units of wheat per unit of cloth. Which country has the comparative advantage in cloth?", a: "Country B. Its opportunity cost of cloth in wheat is lower (0.5 vs 2), so B should specialise in cloth." },
          { q: "Export prices rise from index 100 to 110 while import prices rise from 100 to 125. Find the new terms of trade.", a: r`\(\dfrac{110}{125}\times100=88\). The terms of trade have worsened.` },
        ],
        practice: [
          { q: "Given PED of exports = −0.4 and PED of imports = −0.5, will a devaluation improve the current account? Explain.", a: "No. The sum of the absolute elasticities is 0.9, which is below 1, so Marshall–Lerner is not satisfied and the current account is likely to worsen.", m: 4, hl: true },
          { q: "A good costs 50 abroad. A 20% tariff raises its price for domestic buyers to 60. Explain the effects on consumers, domestic producers and the government.", a: "Consumers pay 60 instead of 50, so their quantity demanded falls and their surplus shrinks. Domestic producers can raise prices and supply more because imports are less competitive. The government gains 10 per unit imported in tariff revenue.", m: 4, hl: true },
        ],
      },
      {
        id: "econ-18",
        code: "4.7–4.10", unit: "Unit 4: The global economy",
        title: "Sustainable development and growth strategies",
        summary: "Measuring development (HDI, GNI per capita, Gini), barriers to development and the strategies that governments and international bodies use.",
        keypoints: [
          "<strong>Development</strong> is more than income growth: it includes health, education, living standards, equality and environmental sustainability. The <strong>Human Development Index</strong> combines life expectancy, schooling and GNI per capita (PPP).",
          "<strong>Sustainable Development Goals</strong> (17 goals, 2015–2030) cover poverty, hunger, health, education, gender equality, clean energy, decent work, and climate action.",
          "<strong>Barriers to development:</strong> poverty trap, low savings and investment, weak institutions and corruption, debt, dependence on primary exports with volatile prices, and low human capital.",
          "<strong>Growth strategies:</strong> export-led growth, import substitution, foreign direct investment, foreign aid, microfinance, and investment in education and infrastructure.",
          "<strong>Evaluation:</strong> aid can create dependency; export-led growth may leave the economy vulnerable to external shocks; import substitution may protect inefficient industries; sustainable growth needs environmental protection.",
        ],
        formulas: [],
        terms: [["Poverty trap", "A situation where low income prevents saving and investment, so income stays low."], ["HDI", "Composite index of health, education and income."]],
        examples: [
          { q: "Explain why foreign direct investment may help growth but also bring costs to a host country.", a: "FDI brings capital, technology, jobs and access to export markets. But profits may leave the country, the investment may be concentrated in enclaves with few linkages, and the host may face environmental damage." },
        ],
        practice: [
          { q: "Evaluate whether foreign aid is effective in reducing poverty.", a: "Aid can fund health, education and infrastructure and relieve emergencies. However, it may be misdirected, create dependency, undermine local producers, and be less effective where institutions are weak. Its effectiveness depends on governance and how it is spent.", m: 6 },
        ],
      },
    ],
    hide: [],
  });
})();
