(function () {
  const F = IB.fig;
  const r = String.raw;
  IB.setNotes("math", {
    pages: [
      {
        id: "math-1",
        summary: "Arithmetic and geometric sequences and series, sigma notation, compound interest and depreciation.",
        keypoints: [
          r`A sequence is <strong>arithmetic</strong> if consecutive terms differ by a constant \(d\), and <strong>geometric</strong> if they share a constant ratio \(r\).`,
          r`Arithmetic: \(u_n=u_1+(n-1)d\) and \(S_n=\dfrac n2\bigl(2u_1+(n-1)d\bigr)=\dfrac n2(u_1+u_n)\).`,
          r`Geometric: \(u_n=u_1r^{\,n-1}\) and \(S_n=\dfrac{u_1(r^n-1)}{r-1}=\dfrac{u_1(1-r^n)}{1-r}\) for \(r\neq1\).`,
          r`An infinite geometric series converges only when \(|r|<1\); then \(S_\infty=\dfrac{u_1}{1-r}\).`,
          r`In \(\sum_{k=1}^{n}\) the number of terms is <strong>upper − lower + 1</strong>.`,
          r`Compound interest: \(FV=PV\left(1+\dfrac{r}{100k}\right)^{kn}\) with \(k\) periods a year, \(n\) years and nominal annual rate \(r\%\).`,
          r`Depreciation is compound interest with a negative rate: value \(\times\left(1-\dfrac{r}{100}\right)^{n}\).`,
          r`To identify the type, test \(u_2-u_1\) against \(u_3-u_2\) (difference) and \(u_2/u_1\) against \(u_3/u_2\) (ratio).`,
        ],
        formulas: [
          { n: "Arithmetic: nth term", f: r`\(u_n=u_1+(n-1)d\)`, w: "Start at the first term and add \\(d\\) a total of \\(n-1\\) times." },
          { n: "Arithmetic: sum", f: r`\(S_n=\dfrac n2\bigl(2u_1+(n-1)d\bigr)=\dfrac n2(u_1+u_n)\)`, w: "Use the second form when the last term is known." },
          { n: "Geometric: nth term", f: r`\(u_n=u_1r^{\,n-1}\)`, w: "Multiply by \\(r\\) a total of \\(n-1\\) times." },
          { n: "Geometric: sum", f: r`\(S_n=\dfrac{u_1(r^n-1)}{r-1}\)`, w: "Valid for \\(r\\neq1\\); the form with \\(1-r^n\\) is easier when \\(|r|<1\\)." },
          { n: "Sum to infinity", f: r`\(S_\infty=\dfrac{u_1}{1-r},\ |r|<1\)`, w: "The limit of \\(S_n\\) as \\(n\\to\\infty\\)." },
          { n: "Sigma rules", f: r`\(\sum(a_k+b_k)=\sum a_k+\sum b_k,\ \ \sum ca_k=c\sum a_k\)`, w: "Split a sum into simpler sums." },
          { n: "Compound interest", f: r`\(FV=PV\left(1+\dfrac{r}{100k}\right)^{kn}\)`, w: "In the formula booklet. Quarterly: \\(k=4\\); monthly: \\(k=12\\)." },
        ],
        proofs: [
          { h: "Sum of an arithmetic series (the pairing trick)", b: r`<p>Write the sum forwards and backwards:</p>\[S_n=u_1+(u_1+d)+\dots+u_n,\qquad S_n=u_n+(u_n-d)+\dots+u_1.\]<p>Add the two lines term by term. Every pair adds to \(u_1+u_n\) and there are \(n\) pairs:</p>\[2S_n=n(u_1+u_n)\ \Rightarrow\ S_n=\frac n2(u_1+u_n).\ \blacksquare\]` },
          { h: "Sum of a geometric series", b: r`<p>Let \(S_n=u_1+u_1r+\dots+u_1r^{n-1}\). Multiply by \(r\) and subtract:</p>\[rS_n=u_1r+u_1r^2+\dots+u_1r^{n}\]\[S_n-rS_n=u_1-u_1r^n\ \Rightarrow\ S_n=\frac{u_1(1-r^n)}{1-r}.\ \blacksquare\]` },
          { h: "Sum to infinity", b: r`<p>If \(|r|<1\) then \(r^n\to0\) as \(n\to\infty\), so \(S_n=\dfrac{u_1(1-r^n)}{1-r}\to\dfrac{u_1}{1-r}\). If \(|r|\ge1\) the powers do not shrink and the series has no finite sum.</p>` },
        ],
        practice: [
          { q: r`An arithmetic sequence has \(u_3=11\) and \(u_8=31\). Find \(u_1\), \(d\) and \(S_{20}\).`, a: r`\(5d=20\Rightarrow d=4\), \(u_1=11-2\times4=3\). \(S_{20}=10(6+19\times4)=820\).`, m: 4 },
          { q: r`A geometric sequence has \(u_1=5\) and \(r=0.8\). Find \(S_\infty\), and the smallest \(n\) with \(u_n<0.5\).`, a: r`\(S_\infty=\dfrac5{0.2}=25\). \(5(0.8)^{n-1}<0.5\Rightarrow n-1>\dfrac{\ln0.1}{\ln0.8}=10.3\), so \(n=12\).`, m: 5 },
          { q: r`\(\$8000\) is invested at \(3.6\%\) nominal annual interest, compounded quarterly. Find the value after 5 years.`, a: r`\(8000\left(1+\dfrac{3.6}{400}\right)^{20}=\$9570\) (to the nearest dollar).`, m: 3 },
          { q: r`Evaluate \(\displaystyle\sum_{k=1}^{10}(3k-2)\).`, a: r`Arithmetic with \(u_1=1\), \(u_{10}=28\): \(S=\dfrac{10}{2}(1+28)=145\).`, m: 3 },
        ],
      },
      {
        id: "math-2",
        summary: "Laws of exponents and logarithms, change of base, solving exponential equations and exponential models.",
        keypoints: [
          r`\(\log_a x=y\iff a^y=x\): a logarithm is the <strong>power</strong> to which the base is raised. It exists only for \(x>0\).`,
          r`Index laws: \(a^ma^n=a^{m+n}\), \(\dfrac{a^m}{a^n}=a^{m-n}\), \((a^m)^n=a^{mn}\), \(a^{-n}=\dfrac1{a^n}\), \(a^{1/n}=\sqrt[n]{a}\).`,
          r`Log laws mirror the index laws: \(\log_a xy=\log_a x+\log_a y\), \(\log_a\dfrac xy=\log_a x-\log_a y\), \(\log_a x^m=m\log_a x\).`,
          r`Change of base: \(\log_a x=\dfrac{\log_b x}{\log_b a}\); \(\ln x=\log_e x\).`,
          r`Special values: \(\log_a1=0\), \(\log_aa=1\), \(a^{\log_a x}=x\).`,
          r`To solve \(a^x=b\), take logs: \(x=\dfrac{\ln b}{\ln a}\). If the equation is quadratic in \(a^x\), substitute \(u=a^x\) (and reject \(u\le0\)).`,
          r`Exponential models: \(y=Ae^{kt}\) (growth if \(k>0\), decay if \(k<0\)); doubling time \(=\dfrac{\ln2}{k}\).`,
          "After solving a log equation, <strong>check every answer</strong> in the original: log arguments must be positive.",
        ],
        formulas: [
          { n: "Index laws", f: r`\(a^ma^n=a^{m+n},\ \ \dfrac{a^m}{a^n}=a^{m-n},\ \ (a^m)^n=a^{mn}\)`, w: "Same base only." },
          { n: "Negative and fractional powers", f: r`\(a^{-n}=\dfrac1{a^n},\ \ a^{m/n}=\sqrt[n]{a^m}\)`, w: "Convert roots to powers before simplifying." },
          { n: "Definition of a logarithm", f: r`\(a^y=x\iff y=\log_a x\)`, w: "Convert between the two forms to solve." },
          { n: "Log laws", f: r`\(\log_a(xy)=\log_ax+\log_ay,\ \ \log_a\dfrac xy=\log_ax-\log_ay,\ \ \log_ax^m=m\log_ax\)`, w: "Combine or split logs with the same base." },
          { n: "Change of base", f: r`\(\log_ax=\dfrac{\log_bx}{\log_ba}\)`, w: "Use when your calculator has only \\(\\ln\\) and \\(\\log_{10}\\)." },
          { n: "Exponential model", f: r`\(y=Ae^{kt}\)`, w: r`\(A\) is the initial value and \(k\) the continuous growth (or decay) rate.` },
        ],
        proofs: [
          { h: "The product law for logarithms", b: r`<p>Let \(\log_a x=m\) and \(\log_a y=n\), so \(x=a^m\) and \(y=a^n\). Then \(xy=a^ma^n=a^{m+n}\), so \(\log_a(xy)=m+n=\log_ax+\log_ay.\ \blacksquare\)</p>` },
          { h: "The power law", b: r`<p>Write \(x=a^{\log_a x}\). Then \(x^m=\bigl(a^{\log_a x}\bigr)^m=a^{m\log_ax}\), so \(\log_a x^m=m\log_a x.\ \blacksquare\)</p>` },
          { h: "Change of base", b: r`<p>Let \(y=\log_ax\), so \(a^y=x\). Take \(\log_b\) of both sides: \(y\log_ba=\log_bx\), so \(y=\dfrac{\log_bx}{\log_ba}.\ \blacksquare\)</p>` },
        ],
        practice: [
          { q: r`Simplify \(\dfrac{2^{3x}\cdot4^{x}}{8^{x-1}}\).`, a: r`\(\dfrac{2^{3x}\cdot2^{2x}}{2^{3x-3}}=2^{2x+3}\).`, m: 3 },
          { q: r`Solve \(\log_2(x+3)+\log_2(x-3)=4\).`, a: r`\((x+3)(x-3)=16\Rightarrow x^2=25\). \(x=-5\) is rejected (negative argument), so \(x=5\).`, m: 4 },
          { q: r`Solve \(3^{2x}-4\cdot3^{x}+3=0\).`, a: r`Let \(u=3^x\): \(u^2-4u+3=0\Rightarrow u=1\) or \(3\), so \(x=0\) or \(x=1\).`, m: 4 },
          { q: r`A population is modelled by \(P=200e^{0.03t}\). Find when it doubles.`, a: r`\(e^{0.03t}=2\Rightarrow t=\dfrac{\ln2}{0.03}=23.1\) years.`, m: 3 },
        ],
      },
      {
        id: "math-3",
        summary: "Binomial coefficients and expansion, and simple deductive proofs by algebra.",
        keypoints: [
          r`\(\dbinom nr=\dfrac{n!}{r!(n-r)!}\) counts the ways to choose \(r\) items from \(n\).`,
          r`\((a+b)^n=\sum_{r=0}^{n}\dbinom nr a^{\,n-r}b^{\,r}\): there are \(n+1\) terms, the power of \(a\) falls and the power of \(b\) rises, and the powers always add to \(n\).`,
          r`General term: \(T_{r+1}=\dbinom nr a^{\,n-r}b^{\,r}\). To find a coefficient, solve for \(r\) first, then substitute.`,
          r`Symmetry and Pascal: \(\dbinom nr=\dbinom n{n-r}\) and \(\dbinom nr+\dbinom n{r+1}=\dbinom{n+1}{r+1}\).`,
          "A <strong>proof</strong> shows a statement is true for all cases using algebra and reasons; one example never proves a rule, but one <strong>counterexample</strong> disproves it.",
          r`Typical algebraic proofs: even numbers are \(2k\), odd numbers are \(2k+1\); consecutive integers are \(n,\ n+1\); multiples of 3 are \(3k\).`,
          { t: r`Proof by contradiction: assume the opposite and reach an impossible statement (for example \(\sqrt2\) is irrational).`, hl: true },
        ],
        formulas: [
          { n: "Binomial coefficient", f: r`\(\dbinom nr=\dfrac{n!}{r!\,(n-r)!}\)`, w: "Use the GDC (nCr) to evaluate." },
          { n: "Binomial theorem", f: r`\((a+b)^n=\sum_{r=0}^{n}\dbinom nr a^{n-r}b^{r}\)`, w: "In the formula booklet." },
          { n: "General term", f: r`\(T_{r+1}=\dbinom nr a^{n-r}b^{r}\)`, w: "Finds a single term without expanding everything." },
          { n: "Pascal’s identity", f: r`\(\dbinom nr+\dbinom n{r+1}=\dbinom{n+1}{r+1}\)`, w: "Why each entry in Pascal’s triangle is the sum of the two above it." },
        ],
        proofs: [
          { h: "Pascal’s identity", b: r`<p>\(\dbinom nr+\dbinom n{r+1}=\dfrac{n!}{r!(n-r)!}+\dfrac{n!}{(r+1)!(n-r-1)!}\). Use the common denominator \((r+1)!(n-r)!\):</p>\[\frac{n!\,(r+1)+n!\,(n-r)}{(r+1)!(n-r)!}=\frac{n!\,(n+1)}{(r+1)!(n-r)!}=\binom{n+1}{r+1}.\ \blacksquare\]` },
          { h: "The sum of two consecutive integers squared is odd", b: r`<p>Let the integers be \(n\) and \(n+1\). Then \(n^2+(n+1)^2=2n^2+2n+1=2(n^2+n)+1\), which has the form \(2k+1\), so it is odd for every integer \(n.\ \blacksquare\)</p>` },
          { h: "\\(\\sqrt2\\) is irrational", hl: true, b: r`<p>Suppose \(\sqrt2=\dfrac pq\) in lowest terms. Then \(p^2=2q^2\), so \(p^2\) and hence \(p\) is even: \(p=2m\). Then \(4m^2=2q^2\Rightarrow q^2=2m^2\), so \(q\) is even too. Both are even, contradicting lowest terms. So \(\sqrt2\) is irrational. \(\blacksquare\)</p>` },
        ],
        practice: [
          { q: r`Expand \((2x-1)^4\).`, a: r`\(16x^4-32x^3+24x^2-8x+1\).`, m: 3 },
          { q: r`Find the coefficient of \(x^3\) in the expansion of \((1+2x)^7\).`, a: r`\(\dbinom73\cdot2^3=35\times8=280\).`, m: 3 },
          { q: r`Find the constant term in \(\left(x+\dfrac2x\right)^6\).`, a: r`\(T_{r+1}=\dbinom6r2^rx^{6-2r}\); constant when \(r=3\): \(\dbinom63\cdot8=160\).`, m: 4 },
          { q: "Prove that the product of two odd numbers is odd.", a: r`\((2a+1)(2b+1)=4ab+2a+2b+1=2(2ab+a+b)+1\), which is odd.`, m: 3 },
        ],
      },
      {
        id: "math-4",
        summary: "Straight lines, function notation, domain and range, composite and inverse functions.",
        keypoints: [
          r`Gradient \(m=\dfrac{y_2-y_1}{x_2-x_1}\); parallel lines have equal gradients and perpendicular lines satisfy \(m_1m_2=-1\).`,
          r`Equations of a line: \(y=mx+c\), \(y-y_1=m(x-x_1)\), \(ax+by+d=0\).`,
          r`Midpoint \(\left(\dfrac{x_1+x_2}2,\dfrac{y_1+y_2}2\right)\); distance \(\sqrt{(x_2-x_1)^2+(y_2-y_1)^2}\).`,
          "<strong>Domain</strong> = allowed inputs (x-values); <strong>range</strong> = outputs (y-values). Restrict the domain for \\(\\sqrt{\\ }\\) (non-negative inside) and \\(1/x\\) (no zero).",
          r`Composite: \((f\circ g)(x)=f\bigl(g(x)\bigr)\): apply \(g\) first. In general \(f\circ g\neq g\circ f\).`,
          r`Inverse \(f^{-1}\) undoes \(f\): \(f^{-1}(f(x))=x\). It exists only if \(f\) is one-to-one; its graph is the reflection of \(f\) in \(y=x\).`,
          r`To find \(f^{-1}\): write \(y=f(x)\), swap \(x\) and \(y\), solve for \(y\). Domain of \(f^{-1}\) = range of \(f\).`,
        ],
        formulas: [
          { n: "Gradient", f: r`\(m=\dfrac{y_2-y_1}{x_2-x_1}\)`, w: "Rise over run between two points." },
          { n: "Point–gradient form", f: r`\(y-y_1=m(x-x_1)\)`, w: "Quickest way to write a line from a point and gradient." },
          { n: "Perpendicular gradients", f: r`\(m_1m_2=-1\)`, w: r`The perpendicular gradient is \(-1/m\).` },
          { n: "Midpoint and distance", f: r`\(\left(\dfrac{x_1+x_2}{2},\dfrac{y_1+y_2}{2}\right),\ \ d=\sqrt{(x_2-x_1)^2+(y_2-y_1)^2}\)`, w: "In the formula booklet for 2D and 3D." },
          { n: "Composite function", f: r`\((f\circ g)(x)=f(g(x))\)`, w: "Substitute the whole of \\(g(x)\\) into \\(f\\)." },
          { n: "Inverse function", f: r`\(f\bigl(f^{-1}(x)\bigr)=x,\ \ f^{-1}\bigl(f(x)\bigr)=x\)`, w: "Use to check an inverse you have found." },
        ],
        diagrams: [
          { title: "A function, its inverse and the line y = x", x: [-2, 5], y: [-2, 5], xLabel: "x", yLabel: "y",
            curves: [{ f: (x) => Math.exp(x), color: "a", label: "f(x) = eˣ" }, { f: (x) => Math.log(x), color: "b", label: "f⁻¹(x) = ln x", domain: [0.02, 5] }, { f: (x) => x, color: "c", dash: true, label: "y = x" }] },
        ],
        proofs: [
          { h: "Why perpendicular gradients multiply to −1", b: r`<p>A line with gradient \(m\) has direction vector \((1,m)\). Rotating it through \(90^\circ\) gives \((-m,1)\), whose gradient is \(\dfrac{1}{-m}=-\dfrac1m\). So \(m_1m_2=m\times\left(-\dfrac1m\right)=-1.\ \blacksquare\)</p>` },
          { h: "Why the graph of an inverse is a reflection in y = x", b: r`<p>If \(f\) maps \(a\) to \(b\), the point \((a,b)\) is on \(y=f(x)\). The inverse maps \(b\) back to \(a\), so \((b,a)\) is on \(y=f^{-1}(x)\). Swapping the coordinates of every point is exactly a reflection in \(y=x.\ \blacksquare\)</p>` },
        ],
        practice: [
          { q: r`Find the equation of the perpendicular bisector of \(A(1,2)\) and \(B(5,10)\).`, a: r`Midpoint \((3,6)\); \(m_{AB}=2\), so perpendicular gradient \(-\tfrac12\). \(y-6=-\tfrac12(x-3)\Rightarrow y=-\tfrac12x+7.5\).`, m: 4 },
          { q: r`\(f(x)=2x+3\) and \(g(x)=x^2-1\). Find \((f\circ g)(x)\), \((g\circ f)(x)\) and \(f^{-1}(x)\).`, a: r`\((f\circ g)(x)=2(x^2-1)+3=2x^2+1\). \((g\circ f)(x)=(2x+3)^2-1=4x^2+12x+8\). \(f^{-1}(x)=\dfrac{x-3}2\).`, m: 5 },
          { q: r`For \(f(x)=\sqrt{x-2}+1\), state the domain and range, and find \(f^{-1}(x)\) with its domain.`, a: r`Domain \(x\ge2\); range \(y\ge1\). Swap and solve: \(x=\sqrt{y-2}+1\Rightarrow y=(x-1)^2+2\). So \(f^{-1}(x)=(x-1)^2+2\), \(x\ge1\).`, m: 5 },
        ],
      },
    {
      id: "math-5",
      code: "2.6-2.7", unit: "Topic 2: Functions",
      title: "Quadratic functions and equations",
      summary: "Three forms of a quadratic, solving by factorising, completing the square and the formula, the discriminant, and reading a parabola.",
      keypoints: [
        "A quadratic is \\(f(x)=ax^2+bx+c\\) with \\(a\\neq 0\\); its graph is a parabola that opens up if \\(a>0\\) and down if \\(a<0\\).",
        "Three forms, three jobs: standard \\(ax^2+bx+c\\) gives the y-intercept \\((0,c)\\); factorised \\(a(x-p)(x-q)\\) gives the roots; vertex \\(a(x-h)^2+k\\) gives the vertex \\((h,k)\\).",
        "Axis of symmetry: \\(x=-\\dfrac{b}{2a}\\). The vertex lies on it.",
        "Discriminant \\(\\Delta=b^2-4ac\\): \\(\\Delta>0\\) two real roots, \\(\\Delta=0\\) one repeated root (graph touches the x-axis), \\(\\Delta<0\\) no real roots.",
        { t: "Sum and product of roots: \\(\\alpha+\\beta=-\\dfrac{b}{a}\\) and \\(\\alpha\\beta=\\dfrac{c}{a}\\).", hl: true },
      ],
      formulas: [
        { n: "Quadratic formula", f: "\\(x=\\dfrac{-b\\pm\\sqrt{b^2-4ac}}{2a}\\)", w: "Solves \\(ax^2+bx+c=0\\). In the formula booklet." },
        { n: "Discriminant", f: "\\(\\Delta=b^2-4ac\\)", w: "Counts the real roots before you solve." },
        { n: "Axis of symmetry", f: "\\(x=-\\dfrac{b}{2a}\\)", w: "Halfway between the roots; gives the x-coordinate of the vertex." },
        { n: "Sum and product of roots", f: "\\(\\alpha+\\beta=-\\dfrac{b}{a},\\quad \\alpha\\beta=\\dfrac{c}{a}\\)", w: "Build or check a quadratic from its roots.", hl: true },
      ],
      concepts: [
        { h: "Choosing a method to solve", b: "<ol><li>Factorise if the numbers are friendly (check \\(\\Delta\\) is a perfect square).</li><li>Complete the square when you also need the vertex.</li><li>Use the formula (or the GDC) otherwise.</li></ol>" },
        { h: "Quadratic inequalities", hl: true, b: "<p>Sketch the parabola, mark the roots, then read off where the graph is above (&gt; 0) or below (&lt; 0) the x-axis.</p>" },
      ],
      figures: [
        { title: "Anatomy of a parabola", cap: "\\(f(x)=x^2-4x+3\\): roots at 1 and 3, vertex (2, −1), axis \\(x=2\\).",
          svg: F(320, 235,
            F.A(30, 150, 305, 150, "w2") + F.A(30, 225, 30, 18, "w2") + F.T(305, 168, "x", "te") + F.T(30, 12, "y", "tm") +
            F.L(160, 20, 160, 225, "g d") +
            F.P("M62 16.5 Q 160 377.5 258 16.5", "a w2") +
            F.C(110, 150, 4, "f b") + F.C(210, 150, 4, "f b") + F.C(160, 197, 4, "f r") +
            F.T(110, 140, "x = 1", "tm ts") + F.T(210, 140, "x = 3", "tm ts") +
            F.T(170, 216, "vertex (2, −1)", "ts r") + F.T(166, 32, "axis of symmetry", "ts g"), "Parabola with roots, vertex and axis"),
        },
      ],
      diagrams: [
        { title: "Discriminant and the number of roots", x: [-1, 5], y: [-2, 6], xLabel: "x", yLabel: "y",
          curves: [{ f: (x) => x * x - 4 * x + 3, color: "a", label: "Δ > 0" }, { f: (x) => x * x - 4 * x + 4, color: "b", label: "Δ = 0" }, { f: (x) => x * x - 4 * x + 5, color: "c", label: "Δ < 0" }] },
      ],
      proofs: [
        { h: "Where the quadratic formula comes from", b: "<p>Start with \\(ax^2+bx+c=0\\) and divide by \\(a\\):</p>\\[x^2+\\frac{b}{a}x+\\frac{c}{a}=0.\\]<p>Complete the square by adding \\(\\left(\\frac{b}{2a}\\right)^2\\) to both sides:</p>\\[\\left(x+\\frac{b}{2a}\\right)^2=\\frac{b^2-4ac}{4a^2}.\\]<p>Take square roots and rearrange:</p>\\[x=\\frac{-b\\pm\\sqrt{b^2-4ac}}{2a}.\\ \\blacksquare\\]" },
        { h: "Sum and product of roots", hl: true, b: "<p>If the roots are \\(\\alpha,\\beta\\) then \\(a(x-\\alpha)(x-\\beta)=ax^2-a(\\alpha+\\beta)x+a\\alpha\\beta\\). Compare coefficients with \\(ax^2+bx+c\\): \\(b=-a(\\alpha+\\beta)\\) and \\(c=a\\alpha\\beta\\).</p>" },
      ],
      methods: ["To find the vertex fast: \\(h=-b/(2a)\\), then \\(k=f(h)\\).", "To find where two graphs meet, set them equal and rearrange to \\(=0\\)."],
      traps: ["Forgetting \\(\\pm\\) in the formula gives only one root.", "Dividing both sides by \\(x\\) loses the root \\(x=0\\)."],
      tips: ["If a question says 'show that there are no real solutions', the expected line is \\(\\Delta<0\\)."],
      terms: [["Discriminant", "The expression \\(b^2-4ac\\) under the square root."], ["Vertex", "The turning point of the parabola."]],
      practice: [
        { q: "Solve \\(2x^2-5x-3=0\\).", a: "\\(\\Delta=25+24=49\\), so \\(x=\\dfrac{5\\pm7}{4}\\): \\(x=3\\) or \\(x=-\\tfrac12\\).", m: 3 },
        { q: "Find the values of \\(k\\) for which \\(x^2+kx+9=0\\) has equal roots.", a: "\\(\\Delta=k^2-36=0\\Rightarrow k=\\pm6\\).", m: 3 },
        { q: "The roots of \\(x^2-7x+c=0\\) differ by 3. Find \\(c\\).", a: "Let the roots be \\(\\alpha,\\alpha+3\\): sum \\(2\\alpha+3=7\\Rightarrow\\alpha=2\\), so \\(c=2\\times5=10\\).", m: 4, hl: true },
      ],
    },,
      {
        id: "math-6",
        summary: "Rational, exponential and logarithmic functions, asymptotes and graph transformations.",
        keypoints: [
          r`\(f(x)=\dfrac{ax+b}{cx+d}\) has a <strong>vertical asymptote</strong> \(x=-\dfrac dc\) and a <strong>horizontal asymptote</strong> \(y=\dfrac ac\).`,
          r`\(y=a^x\) (\(a>0\), \(a\neq1\)) passes through \((0,1)\) with horizontal asymptote \(y=0\); \(y=\log_ax\) is its reflection in \(y=x\), with vertical asymptote \(x=0\).`,
          r`<strong>Translations:</strong> \(y=f(x)+k\) moves the graph up \(k\); \(y=f(x-h)\) moves it right \(h\).`,
          r`<strong>Stretches:</strong> \(y=af(x)\) stretches vertically by factor \(a\); \(y=f(bx)\) stretches horizontally by factor \(\dfrac1b\).`,
          r`<strong>Reflections:</strong> \(y=-f(x)\) reflects in the x-axis; \(y=f(-x)\) reflects in the y-axis.`,
          "Changes <strong>inside</strong> the bracket act on x and do the <strong>opposite</strong> of what they appear to; changes <strong>outside</strong> act on y as expected.",
          "For several transformations, apply them in the order the operations would be done to \\(x\\) (inside first), and test with one point.",
          "Find intercepts: \\(x=0\\) for the y-intercept; \\(y=0\\) for the x-intercepts.",
        ],
        formulas: [
          { n: "Asymptotes of a rational function", f: r`\(x=-\dfrac dc,\ \ y=\dfrac ac\)`, w: r`For \(f(x)=\dfrac{ax+b}{cx+d}\), \(c\neq0\).` },
          { n: "Exponential and log", f: r`\(y=a^x\iff x=\log_ay\)`, w: "The graphs are mirror images in the line \\(y=x\\)." },
          { n: "Vertical translation", f: r`\(y=f(x)+k\)`, w: "Up for \\(k>0\\), down for \\(k<0\\)." },
          { n: "Horizontal translation", f: r`\(y=f(x-h)\)`, w: "Right for \\(h>0\\), left for \\(h<0\\)." },
          { n: "Vertical stretch", f: r`\(y=af(x)\)`, w: r`Multiplies every y-coordinate by \(a\); \(a<0\) also reflects in the x-axis.` },
          { n: "Horizontal stretch", f: r`\(y=f(bx)\)`, w: r`Multiplies every x-coordinate by \(\dfrac1b\); \(b<0\) also reflects in the y-axis.` },
        ],
        proofs: [
          { h: "Why y = f(x − h) shifts the graph to the right", b: r`<p>The new graph takes the value \(f(0)\) when \(x-h=0\), that is when \(x=h\). Every value that the old graph took at \(x\) is now taken at \(x+h\), so every point moves \(h\) units to the right.</p>` },
          { h: "Where the asymptotes come from", b: r`<p>Divide: \(\dfrac{ax+b}{cx+d}=\dfrac ac+\dfrac{b-\frac{ad}{c}}{cx+d}\). As \(x\to\pm\infty\) the fraction tends to \(0\), so \(y\to\dfrac ac\). The denominator is \(0\) at \(x=-\dfrac dc\), where \(y\to\pm\infty\).</p>` },
        ],
        practice: [
          { q: r`Find the asymptotes and intercepts of \(f(x)=\dfrac{2x+1}{x-3}\).`, a: r`Vertical \(x=3\); horizontal \(y=2\). y-intercept \((0,-\tfrac13)\); x-intercept \((-\tfrac12,0)\).`, m: 4 },
          { q: r`Describe how to transform \(y=x^2\) to \(y=3(x-2)^2+1\).`, a: r`Vertical stretch of factor 3, then a translation of \(\begin{pmatrix}2\\1\end{pmatrix}\) (right 2, up 1).`, m: 3 },
          { q: r`Solve \(\ln(x-1)=2\).`, a: r`\(x-1=e^2\Rightarrow x=e^2+1\approx8.39\).`, m: 2 },
        ],
      },
      {
        id: "math-7",
        summary: "3D coordinates, volumes and areas, the sine and cosine rules, radians, arc length and sector area.",
        keypoints: [
          r`3D distance: \(d=\sqrt{(x_2-x_1)^2+(y_2-y_1)^2+(z_2-z_1)^2}\); midpoint is the average of each coordinate.`,
          r`Volumes: pyramid \(\tfrac13Ah\); cone \(\tfrac13\pi r^2h\); sphere \(\tfrac43\pi r^3\). Surface: sphere \(4\pi r^2\); curved surface of a cone \(\pi rl\).`,
          r`<strong>Sine rule</strong> \(\dfrac a{\sin A}=\dfrac b{\sin B}=\dfrac c{\sin C}\): use with a side–angle pair (watch for the ambiguous case when given two sides and a non-included angle).`,
          r`<strong>Cosine rule</strong> \(c^2=a^2+b^2-2ab\cos C\): use with two sides and the included angle, or three sides.`,
          r`Area of a triangle \(=\tfrac12ab\sin C\).`,
          r`Radians: \(\pi\ \text{rad}=180^\circ\); arc length \(l=r\theta\); sector area \(A=\tfrac12r^2\theta\) (\(\theta\) in radians).`,
          "Set the GDC to the right angle mode (degrees or radians) before every question.",
          r`Angle between a line and a plane: use a right-angled triangle formed with the perpendicular to the plane.`,
        ],
        formulas: [
          { n: "Distance in 3D", f: r`\(d=\sqrt{(x_2-x_1)^2+(y_2-y_1)^2+(z_2-z_1)^2}\)`, w: "Pythagoras applied twice." },
          { n: "Volume of a pyramid / cone", f: r`\(V=\tfrac13Ah,\ \ V=\tfrac13\pi r^2h\)`, w: "Both are one third of base area × height." },
          { n: "Sphere", f: r`\(V=\tfrac43\pi r^3,\ \ A=4\pi r^2\)`, w: "In the formula booklet." },
          { n: "Sine rule", f: r`\(\dfrac a{\sin A}=\dfrac b{\sin B}=\dfrac c{\sin C}\)`, w: "Match each side with its opposite angle." },
          { n: "Cosine rule", f: r`\(c^2=a^2+b^2-2ab\cos C,\ \ \cos C=\dfrac{a^2+b^2-c^2}{2ab}\)`, w: "Second form finds an angle from three sides." },
          { n: "Area of a triangle", f: r`\(A=\tfrac12ab\sin C\)`, w: "\\(C\\) is the angle between sides \\(a\\) and \\(b\\)." },
          { n: "Arc length and sector area", f: r`\(l=r\theta,\ \ A=\tfrac12r^2\theta\)`, w: r`\(\theta\) in radians. In degrees: \(l=\dfrac\theta{360}\cdot2\pi r\).` },
        ],
        figures: [
          { title: "Arc and sector", cap: r`A sector of radius \(r\) and angle \(\theta\): arc \(l=r\theta\), area \(\tfrac12r^2\theta\).`,
            svg: F(260, 215,
              F.L(60, 180, 190, 180, "w2 a") + F.L(60, 180, 104.46, 57.84, "w2 a") +
              F.P("M190 180 A130 130 0 0 0 104.46 57.84", "r w2") +
              F.P("M90 180 A30 30 0 0 0 70.26 151.81", "b w2") +
              F.T(92, 165, "θ", "tm b") + F.T(125, 198, "r", "tm") + F.T(70, 112, "r", "tm") +
              F.T(205, 96, "l = rθ", "ts r") + F.T(118, 140, "A = ½r²θ", "ts g") +
              F.C(60, 180, 3, "f k"), "Sector with radius, angle, arc and area labelled"),
          },
        ],
        proofs: [
          { h: "Area = ½ab sin C", b: r`<p>Drop the perpendicular from \(A\) to side \(BC\), with height \(h\). In the right-angled triangle \(h=b\sin C\). Then area \(=\tfrac12\times a\times h=\tfrac12ab\sin C.\ \blacksquare\)</p>` },
          { h: "The sine rule", b: r`<p>With the same height \(h\): \(h=c\sin B\) and \(h=b\sin C\), so \(c\sin B=b\sin C\), giving \(\dfrac b{\sin B}=\dfrac c{\sin C}\). Repeating from another vertex gives the third ratio. \(\blacksquare\)</p>` },
          { h: "The cosine rule", b: r`<p>Split the triangle by the height \(h\) from \(A\). The foot divides \(a\) into \(b\cos C\) and \(a-b\cos C\). Pythagoras in the second right triangle: \(c^2=h^2+(a-b\cos C)^2\), with \(h=b\sin C\):</p>\[c^2=b^2\sin^2C+a^2-2ab\cos C+b^2\cos^2C=a^2+b^2-2ab\cos C.\ \blacksquare\]` },
          { h: "Arc length and sector area", b: r`<p>A sector is the fraction \(\dfrac\theta{2\pi}\) of the whole circle. Arc \(=\dfrac\theta{2\pi}\cdot2\pi r=r\theta\); area \(=\dfrac\theta{2\pi}\cdot\pi r^2=\tfrac12r^2\theta.\ \blacksquare\)</p>` },
        ],
        practice: [
          { q: r`In triangle \(ABC\), \(AB=7\), \(AC=9\) and angle \(A=50^\circ\). Find \(BC\) and the area.`, a: r`\(BC^2=49+81-2(63)\cos50^\circ=49.0\Rightarrow BC=7.00\). Area \(=\tfrac12(7)(9)\sin50^\circ=24.1\).`, m: 5 },
          { q: r`A sector has radius 6 cm and angle 2 rad. Find the arc length, the area and the perimeter.`, a: r`\(l=12\) cm; \(A=\tfrac12(36)(2)=36\) cm\(^2\); perimeter \(=12+12=24\) cm.`, m: 4 },
          { q: r`Find the distance between \((1,2,3)\) and \((4,-2,15)\), and their midpoint.`, a: r`\(\sqrt{9+16+144}=13\); midpoint \((2.5,0,9)\).`, m: 3 },
          { q: r`In triangle \(ABC\), \(A=40^\circ\), \(B=65^\circ\) and \(a=10\). Find \(b\).`, a: r`\(b=\dfrac{10\sin65^\circ}{\sin40^\circ}=14.1\).`, m: 3 },
        ],
      },
      {
        id: "math-8",
        table: null,
        summary: "The unit circle, trigonometric identities, graphs of sine, cosine and tangent, and solving trigonometric equations.",
        keypoints: [
          r`On the unit circle the point at angle \(\theta\) is \((\cos\theta,\sin\theta)\); \(\tan\theta=\dfrac{\sin\theta}{\cos\theta}\).`,
          r`Pythagorean identity: \(\sin^2\theta+\cos^2\theta=1\).`,
          r`Double angle: \(\sin2\theta=2\sin\theta\cos\theta\) and \(\cos2\theta=\cos^2\theta-\sin^2\theta=2\cos^2\theta-1=1-2\sin^2\theta\).`,
          r`Exact values at \(0,\ \tfrac\pi6,\ \tfrac\pi4,\ \tfrac\pi3,\ \tfrac\pi2\) must be known without a calculator (see the table).`,
          r`For \(y=a\sin\bigl(b(x-c)\bigr)+d\): amplitude \(|a|\), period \(\dfrac{2\pi}{b}\) (or \(\dfrac{360^\circ}{b}\)), phase shift \(c\), principal axis \(y=d\).`,
          r`Solving: find the principal value, then use symmetry: \(\sin x=k\Rightarrow x=\alpha\) or \(\pi-\alpha\); \(\cos x=k\Rightarrow x=\pm\alpha\); \(\tan x=k\Rightarrow x=\alpha+n\pi\). Add multiples of the period inside the domain.`,
          "If an equation mixes \\(\\sin^2\\) and \\(\\cos\\), replace using the Pythagorean identity so it contains one function, then solve like a quadratic.",
          "Check the domain: list <strong>all</strong> solutions, not just the first one on the calculator.",
        ],
        formulas: [
          { n: "Pythagorean identity", f: r`\(\sin^2\theta+\cos^2\theta=1\)`, w: r`Also \(\sin^2\theta=1-\cos^2\theta\) and \(\cos^2\theta=1-\sin^2\theta\).` },
          { n: "Tangent identity", f: r`\(\tan\theta=\dfrac{\sin\theta}{\cos\theta}\)`, w: "Turn a tangent equation into sines and cosines." },
          { n: "Double angle: sine", f: r`\(\sin2\theta=2\sin\theta\cos\theta\)`, w: "In the formula booklet." },
          { n: "Double angle: cosine", f: r`\(\cos2\theta=\cos^2\theta-\sin^2\theta=2\cos^2\theta-1=1-2\sin^2\theta\)`, w: "Choose the form that leaves one function." },
          { n: "Graph of a trig function", f: r`\(y=a\sin(b(x-c))+d\)`, w: r`Amplitude \(|a|\); period \(\dfrac{2\pi}b\); axis \(y=d\).` },
        ],
        concepts: [
          { h: "Exact values (radians)", b: "<div class='table-wrap'><table><tr><th>θ</th><th>0</th><th>π/6</th><th>π/4</th><th>π/3</th><th>π/2</th></tr><tr><td>sin θ</td><td>0</td><td>1/2</td><td>√2/2</td><td>√3/2</td><td>1</td></tr><tr><td>cos θ</td><td>1</td><td>√3/2</td><td>√2/2</td><td>1/2</td><td>0</td></tr><tr><td>tan θ</td><td>0</td><td>√3/3</td><td>1</td><td>√3</td><td>not defined</td></tr></table></div>" },
        ],
        figures: [
          { title: "The unit circle", cap: r`The point \(P=(\cos\theta,\sin\theta)\); the legs of the right-angled triangle give \(\cos\theta\) and \(\sin\theta\), and Pythagoras gives \(\sin^2\theta+\cos^2\theta=1\).`,
            svg: F(300, 260,
              F.A(30, 130, 280, 130, "w2") + F.A(150, 245, 150, 12, "w2") + F.T(280, 148, "x", "te") + F.T(160, 14, "y", "tm") +
              F.C(150, 130, 100, "s a w2") +
              F.L(150, 130, 214.28, 53.4, "r w2") + F.L(214.28, 130, 214.28, 53.4, "b d") + F.L(150, 130, 214.28, 130, "b w3") +
              F.P("M178 130 A28 28 0 0 0 168 108.55", "g w2") + F.T(186, 118, "θ", "tm g") +
              F.C(214.28, 53.4, 4, "f r") + F.T(236, 48, "P(cos θ, sin θ)", "ts r") +
              F.T(182, 147, "cos θ", "ts b") + F.T(232, 98, "sin θ", "ts b") + F.T(158, 76, "1", "ts r"), "Unit circle with angle theta, point P, sine and cosine legs"),
          },
        ],
        proofs: [
          { h: "The Pythagorean identity", b: r`<p>The point \(P(\cos\theta,\sin\theta)\) lies on the circle \(x^2+y^2=1\). Substituting the coordinates gives \(\cos^2\theta+\sin^2\theta=1.\ \blacksquare\)</p>` },
          { h: "The other forms of cos 2θ", b: r`<p>Start with \(\cos2\theta=\cos^2\theta-\sin^2\theta\). Replace \(\sin^2\theta\) by \(1-\cos^2\theta\) to get \(2\cos^2\theta-1\); replace \(\cos^2\theta\) by \(1-\sin^2\theta\) to get \(1-2\sin^2\theta.\ \blacksquare\)</p>` },
          { h: "Where tan θ = sin θ / cos θ comes from", b: r`<p>The gradient of the line \(OP\) is \(\dfrac{\sin\theta-0}{\cos\theta-0}\). That gradient is, by definition, \(\tan\theta.\ \blacksquare\)</p>` },
        ],
        practice: [
          { q: r`Solve \(2\sin x=1\) for \(0\le x\le2\pi\).`, a: r`\(\sin x=\tfrac12\Rightarrow x=\dfrac\pi6\) or \(\dfrac{5\pi}6\).`, m: 3 },
          { q: r`Solve \(2\cos^2x+3\sin x-3=0\) for \(0\le x\le2\pi\).`, a: r`Replace \(\cos^2x\): \(2s^2-3s+1=0\) with \(s=\sin x\), so \(s=\tfrac12\) or \(1\): \(x=\dfrac\pi6,\ \dfrac{5\pi}6,\ \dfrac\pi2\).`, m: 6 },
          { q: r`Given \(\sin\theta=\tfrac35\) with \(\theta\) acute, find \(\sin2\theta\) and \(\cos2\theta\).`, a: r`\(\cos\theta=\tfrac45\). \(\sin2\theta=2\cdot\tfrac35\cdot\tfrac45=\tfrac{24}{25}\); \(\cos2\theta=1-2\cdot\tfrac9{25}=\tfrac7{25}\).`, m: 4 },
          { q: r`State the amplitude, period and range of \(y=3\sin2x+1\).`, a: r`Amplitude 3; period \(\pi\); range \(-2\le y\le4\).`, m: 3 },
        ],
      },
    ],
    hide: [],
  });
})();
