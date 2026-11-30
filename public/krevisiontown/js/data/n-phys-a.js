(function () {
  const F = IB.fig;
  const r = String.raw;
  IB.setNotes("phys", {
    pages: [
      {
        id: "phys-1",
        summary: "Scalars and vectors, motion graphs, the equations of uniform acceleration, projectile motion and terminal speed.",
        keypoints: [
          "<strong>Scalars</strong> have size only (distance, speed, time, energy); <strong>vectors</strong> have size and direction (displacement, velocity, acceleration, force). Always give a direction for a vector answer.",
          r`Velocity \(v=\dfrac{\Delta s}{\Delta t}\) is the rate of change of displacement; acceleration \(a=\dfrac{\Delta v}{\Delta t}\) is the rate of change of velocity. Speed is the size of the velocity. Slowing down means the acceleration points opposite to the velocity.`,
          "<strong>Graphs:</strong> the gradient of an s–t graph is velocity; the gradient of a v–t graph is acceleration and its <strong>area</strong> is displacement; the area under an a–t graph is the change in velocity.",
          r`<strong>Uniform acceleration (suvat)</strong> needs constant \(a\): \(v=u+at\), \(s=ut+\tfrac12at^2\), \(v^2=u^2+2as\), \(s=\tfrac12(u+v)t\). List the knowns, then pick the equation that does not contain the quantity you do not need.`,
          r`Free fall near Earth (no air resistance): \(a=g=9.81\ \text{m s}^{-2}\) downwards for every mass. Choose one direction as positive and keep the signs consistent.`,
          r`<strong>Projectiles:</strong> treat horizontal and vertical motion separately. Horizontally \(a=0\) so \(v_x=u\cos\theta\) is constant; vertically \(a=-g\) so \(v_y=u\sin\theta-gt\). The time of flight links the two.`,
          r`Launch and landing at the same height: range \(R=\dfrac{u^2\sin2\theta}{g}\), greatest at \(45^\circ\); angles that add to \(90^\circ\) give the same range.`,
          "<strong>Fluid resistance:</strong> drag grows with speed. A falling object accelerates until drag (plus upthrust) equals its weight; the net force is then zero and it falls at <strong>terminal speed</strong>. On a v–t graph the curve flattens to a horizontal line.",
        ],
        formulas: [
          { n: "Velocity and acceleration", f: r`\(v=\dfrac{\Delta s}{\Delta t},\ \ a=\dfrac{\Delta v}{\Delta t}\)`, w: "Averages over an interval; the instantaneous value is the gradient at a point." },
          { n: "Equations of uniform motion", f: r`\(v=u+at,\ \ s=ut+\tfrac12at^2,\ \ v^2=u^2+2as,\ \ s=\dfrac{(u+v)t}2\)`, w: "Only when the acceleration is constant. In the data booklet." },
          { n: "Components of launch velocity", f: r`\(u_x=u\cos\theta,\ \ u_y=u\sin\theta\)`, w: "Resolve first, then treat each direction on its own." },
          { n: "Time of flight and range", f: r`\(t=\dfrac{2u\sin\theta}{g},\ \ R=\dfrac{u^2\sin2\theta}{g}\)`, w: "Level ground, no air resistance." },
          { n: "Maximum height", f: r`\(h=\dfrac{u^2\sin^2\theta}{2g}\)`, w: r`Found from \(v_y=0\) at the top.` },
          { n: "Terminal speed", f: r`\(F_\text{drag}=mg\)`, w: "Net force and acceleration are both zero." },
        ],
        examples: [
          { q: r`A car accelerates uniformly from \(8.0\ \text{m s}^{-1}\) to \(20\ \text{m s}^{-1}\) in \(6.0\ \text{s}\). Find the acceleration and the distance travelled.`, a: r`\(a=\dfrac{20-8.0}{6.0}=2.0\ \text{m s}^{-2}\). \(s=\dfrac{(u+v)t}{2}=\dfrac{(8.0+20)(6.0)}{2}=84\ \text{m}\).` },
          { q: r`A ball is thrown vertically upwards at \(15\ \text{m s}^{-1}\). Find the maximum height and the time to return to the thrower’s hand.`, a: r`At the top \(v=0\): \(0=15^2-2(9.81)h\Rightarrow h=11.5\ \text{m}\). Back at the start \(s=0\): \(0=15t-\tfrac12(9.81)t^2\Rightarrow t=\dfrac{2(15)}{9.81}=3.06\ \text{s}\).` },
          { q: r`A ball is kicked from level ground at \(20\ \text{m s}^{-1}\), \(30^\circ\) above the horizontal. Find the time of flight, the range and the maximum height.`, a: r`\(u_x=17.3\ \text{m s}^{-1}\), \(u_y=10.0\ \text{m s}^{-1}\). \(t=\dfrac{2(10.0)}{9.81}=2.04\ \text{s}\). Range \(=17.3\times2.04=35.3\ \text{m}\). \(h=\dfrac{10.0^2}{2(9.81)}=5.10\ \text{m}\).` },
        ],
        diagrams: [
          { title: "v–t graph: gradient is acceleration, area is displacement", x: [0, 8], y: [0, 24], xLabel: "t / s", yLabel: "v / m s⁻¹",
            lines: [{ from: [0, 8], to: [6, 20], color: "a", label: "v–t" }],
            areas: [{ pts: [[0, 0], [0, 8], [6, 20], [6, 0]], color: "b", opacity: 0.2, label: "area = s = 84 m", at: [2.2, 5] }] },
          { title: "Projectile path (20 m/s at 30°)", x: [0, 40], y: [0, 8], xLabel: "x / m", yLabel: "y / m",
            curves: [{ f: (x) => x * Math.tan(Math.PI / 6) - 9.81 * x * x / (2 * 400 * Math.cos(Math.PI / 6) ** 2), color: "a", domain: [0, 35.3], label: "path" }] },
        ],
      },
      {
        id: "phys-2",
        summary: "Newton’s laws, free-body diagrams, friction, momentum and impulse, collisions and circular motion.",
        keypoints: [
          "<strong>Newton’s first law:</strong> with no resultant force an object stays at rest or moves at constant velocity. <strong>Second law:</strong> the resultant force equals the rate of change of momentum. <strong>Third law:</strong> forces come in equal and opposite pairs that act on <em>different</em> bodies and are of the same type.",
          r`\(F_\text{net}=ma\) when mass is constant; in general \(F_\text{net}=\dfrac{\Delta p}{\Delta t}\). Weight \(W=mg\). Equilibrium means \(\sum F=0\) in every direction.`,
          "<strong>Free-body diagram:</strong> draw one object only, with arrows starting on it for every force acting on it (weight, normal reaction, tension, friction, drag, thrust). Do not include forces the object exerts on others.",
          r`On a slope of angle \(\theta\) resolve the weight into \(mg\sin\theta\) <em>along</em> the slope and \(mg\cos\theta\) <em>perpendicular</em> to it; the normal reaction balances the perpendicular part.`,
          r`<strong>Friction</strong> opposes relative motion or its tendency. Static: \(f\le\mu_sN\). Dynamic (sliding): \(f=\mu_dN\), with \(\mu_d\) usually smaller than \(\mu_s\).`,
          r`<strong>Momentum</strong> \(p=mv\) (vector). <strong>Impulse</strong> \(J=F\Delta t=\Delta p\) equals the area under a force–time graph. Longer contact time means a smaller force for the same impulse (crumple zones, airbags).`,
          "<strong>Conservation of momentum:</strong> in an isolated system the total momentum is unchanged. Elastic collision: kinetic energy conserved (relative speed of approach = relative speed of separation). Inelastic: kinetic energy lost. Perfectly inelastic: the objects stick together.",
          r`<strong>Circular motion:</strong> the velocity is tangent to the circle and the acceleration \(a=\dfrac{v^2}{r}=\omega^2r\) points to the centre. The centripetal force is the <em>resultant</em> of the real forces towards the centre (tension, friction, gravity…), not an extra force.`,
        ],
        formulas: [
          { n: "Newton’s second law", f: r`\(F_\text{net}=ma=\dfrac{\Delta p}{\Delta t}\)`, w: "Resultant force; direction of a is the direction of F." },
          { n: "Momentum and impulse", f: r`\(p=mv,\ \ J=F\Delta t=\Delta p\)`, w: "Impulse is the area under F–t." },
          { n: "Kinetic energy from momentum", f: r`\(E_k=\dfrac{p^2}{2m}\)`, w: "Useful for collisions." },
          { n: "Friction", f: r`\(f\le\mu_sN,\ \ f=\mu_dN\)`, w: "N is the normal reaction, not always mg." },
          { n: "Circular motion", f: r`\(a=\dfrac{v^2}{r}=\omega^2r,\ \ F=\dfrac{mv^2}{r}=m\omega^2r\)`, w: r`\(\omega=\dfrac{2\pi}{T}=\dfrac vr\). In the data booklet.` },
        ],
        figures: [
          { title: "Free-body diagram: block on a rough slope", cap: "Weight resolves into mg sin θ down the slope and mg cos θ into it; friction acts up the slope when the block tends to slide down.",
            svg: F(300, 215,
              F.P("M30 190 L270 190 L270 51 Z", "fl g") +
              F.P("M122.7 136.5 L157.3 116.5 L139.3 85.3 L104.7 105.3 Z", "fs b") +
              F.A(131, 111, 131, 172, "r w2") + F.T(137, 178, "mg", "ts r") +
              F.A(131, 111, 103.5, 63.4, "a w2") + F.T(88, 62, "N", "ts a") +
              F.A(131, 111, 170, 88.5, "c w2") + F.T(174, 88, "f", "ts c") +
              F.A(131, 111, 105, 126, "g w1 d") + F.T(58, 138, "mg sin θ", "ts g") +
              F.A(131, 111, 157.4, 156.7, "g w1 d") + F.T(161, 168, "mg cos θ", "ts g") +
              F.P("M70 190 A40 40 0 0 0 64.6 170", "g w1") + F.T(76, 184, "θ", "ts g"), "Block on an incline with weight, normal reaction, friction and weight components") },
        ],
        examples: [
          { q: r`A \(1500\ \text{kg}\) car travelling at \(20\ \text{m s}^{-1}\) is brought to rest in \(5.0\ \text{s}\). Find the average braking force.`, a: r`\(F=\dfrac{\Delta p}{\Delta t}=\dfrac{1500\times20}{5.0}=6000\ \text{N}\).` },
          { q: r`A \(2.0\ \text{kg}\) trolley moving at \(3.0\ \text{m s}^{-1}\) hits a stationary \(1.0\ \text{kg}\) trolley and they stick together. Find the final speed and the kinetic energy lost.`, a: r`\(v=\dfrac{2.0\times3.0}{3.0}=2.0\ \text{m s}^{-1}\). \(E_k\) before \(=\tfrac12(2.0)(3.0)^2=9.0\ \text{J}\); after \(=\tfrac12(3.0)(2.0)^2=6.0\ \text{J}\); lost \(=3.0\ \text{J}\).` },
          { q: r`A \(0.50\ \text{kg}\) ball on a string moves in a horizontal circle of radius \(0.80\ \text{m}\) at \(4.0\ \text{m s}^{-1}\). Find the centripetal acceleration and the tension’s horizontal component.`, a: r`\(a=\dfrac{v^2}{r}=\dfrac{16}{0.80}=20\ \text{m s}^{-2}\). \(F=ma=0.50\times20=10\ \text{N}\) towards the centre.` },
          { q: r`A \(5.0\ \text{kg}\) box is on a \(30^\circ\) slope with \(\mu_d=0.20\). Find its acceleration down the slope.`, a: r`\(N=mg\cos30^\circ=42.5\ \text{N}\); \(f=0.20(42.5)=8.5\ \text{N}\). Down-slope component \(mg\sin30^\circ=24.5\ \text{N}\). \(a=\dfrac{24.5-8.5}{5.0}=3.2\ \text{m s}^{-2}\).` },
        ],
      },
      {
        id: "phys-3",
        summary: "Work, kinetic, gravitational and elastic energy, conservation of energy, power, efficiency and energy density.",
        keypoints: [
          r`<strong>Work</strong> \(W=Fs\cos\theta\) is the energy transferred by a force; \(\theta\) is the angle between the force and the displacement. Work is the area under a force–displacement graph. A force perpendicular to the motion does no work.`,
          r`Kinetic energy \(E_k=\tfrac12mv^2\). Gravitational potential energy near the surface \(\Delta E_p=mg\Delta h\). Elastic potential energy of a spring \(E_{el}=\tfrac12k\Delta x^2\), where Hooke’s law gives \(F=k\Delta x\).`,
          "<strong>Work–energy principle:</strong> the net work done on an object equals its change in kinetic energy.",
          "<strong>Conservation of energy:</strong> energy is never created or destroyed, only transferred between stores (kinetic, gravitational, elastic, thermal, chemical, nuclear). Friction and drag turn mechanical energy into thermal energy; the total is still conserved.",
          r`<strong>Power</strong> \(P=\dfrac{W}{\Delta t}=Fv\), measured in watts (J s⁻¹). <strong>Efficiency</strong> \(\eta=\dfrac{\text{useful output}}{\text{total input}}\) can be written with energy or with power and is never above 1 (100%).`,
          "<strong>Sankey diagram:</strong> arrow width represents energy; the useful output continues straight on and the wasted energy branches away. The widths of outputs must add up to the input.",
          r`<strong>Energy density</strong> is the energy released per unit mass (J kg⁻¹) or per unit volume (J m⁻³) of a fuel. Compare fuels on the same basis (petrol is roughly \(4.6\times10^7\ \text{J kg}^{-1}\)).`,
        ],
        formulas: [
          { n: "Work done", f: r`\(W=Fs\cos\theta\)`, w: "Joule; equals the energy transferred." },
          { n: "Kinetic energy", f: r`\(E_k=\tfrac12mv^2\)`, w: "Scalar; always positive." },
          { n: "Gravitational potential energy", f: r`\(\Delta E_p=mg\Delta h\)`, w: "Valid close to Earth’s surface where g is constant." },
          { n: "Elastic potential energy", f: r`\(E_{el}=\tfrac12k\Delta x^2\)`, w: "Area under the F–x graph for a spring." },
          { n: "Power", f: r`\(P=\dfrac{\Delta W}{\Delta t}=Fv\)`, w: "Rate of transferring energy; Fv for a steady speed." },
          { n: "Efficiency", f: r`\(\eta=\dfrac{E_\text{useful}}{E_\text{total}}=\dfrac{P_\text{useful}}{P_\text{total}}\)`, w: "Give as a ratio or a percentage." },
        ],
        diagrams: [
          { title: "Elastic energy is the area under the F–x graph", x: [0, 0.14], y: [0, 28], xLabel: "x / m", yLabel: "F / N",
            lines: [{ from: [0, 0], to: [0.12, 24], color: "a", label: "F = kx" }],
            areas: [{ pts: [[0, 0], [0.1, 20], [0.1, 0]], color: "b", opacity: 0.22, label: "½kx²", at: [0.05, 5] }] },
        ],
        examples: [
          { q: r`A force of \(12\ \text{N}\) pulls a crate \(5.0\ \text{m}\) along the floor at \(60^\circ\) above the horizontal. How much work does it do?`, a: r`\(W=Fs\cos\theta=12\times5.0\times\cos60^\circ=30\ \text{J}\).` },
          { q: r`A \(0.40\ \text{kg}\) ball is dropped from rest from \(5.0\ \text{m}\). Find its speed just before it hits the ground (ignore air resistance).`, a: r`\(mgh=\tfrac12mv^2\Rightarrow v=\sqrt{2gh}=\sqrt{2(9.81)(5.0)}=9.9\ \text{m s}^{-1}\), independent of the mass.` },
          { q: r`A pump raises \(600\ \text{kg}\) of water through \(12\ \text{m}\) in \(60\ \text{s}\). Its motor takes \(2.0\ \text{kW}\). Find the useful power and the efficiency.`, a: r`\(P_\text{out}=\dfrac{mgh}{t}=\dfrac{600(9.81)(12)}{60}=1.18\ \text{kW}\). \(\eta=\dfrac{1.18}{2.0}=0.59\) (59%).` },
          { q: r`A spring (\(k=200\ \text{N m}^{-1}\)) compressed by \(0.10\ \text{m}\) launches a \(0.050\ \text{kg}\) ball. Find the launch speed.`, a: r`\(\tfrac12kx^2=\tfrac12(200)(0.10)^2=1.0\ \text{J}\). \(\tfrac12mv^2=1.0\Rightarrow v=\sqrt{\dfrac{2.0}{0.050}}=6.3\ \text{m s}^{-1}\).` },
        ],
      },
      {
        id: "phys-4",
        summary: "Torque and rotational equilibrium, angular kinematics, moment of inertia, angular momentum and rotational kinetic energy.",
        keypoints: [
          r`<strong>Torque</strong> \(\tau=Fr\sin\theta\) is the turning effect of a force about an axis: force × perpendicular distance from the axis. Rotational equilibrium needs \(\sum\tau=0\) as well as \(\sum F=0\).`,
          r`Angular velocity \(\omega=\dfrac{\Delta\theta}{\Delta t}\); angular acceleration \(\alpha=\dfrac{\Delta\omega}{\Delta t}\). Link to linear motion: \(v=\omega r\), \(a_t=\alpha r\). Angles must be in radians.`,
          r`<strong>Rotational suvat</strong> (constant \(\alpha\)): \(\omega=\omega_0+\alpha t\), \(\theta=\omega_0t+\tfrac12\alpha t^2\), \(\omega^2=\omega_0^2+2\alpha\theta\), \(\theta=\tfrac12(\omega+\omega_0)t\).`,
          r`<strong>Moment of inertia</strong> \(I=\sum mr^2\): the rotational equivalent of mass. It depends on where the mass is relative to the axis; mass far from the axis gives a larger \(I\). Standard results: ring \(mR^2\), disc \(\tfrac12mR^2\), solid sphere \(\tfrac25mR^2\).`,
          r`<strong>Newton’s second law for rotation:</strong> \(\tau=I\alpha\); more generally \(\tau=\dfrac{\Delta L}{\Delta t}\).`,
          r`<strong>Angular momentum</strong> \(L=I\omega\) (point mass: \(L=mvr\)). It is conserved when no external torque acts, so \(I_1\omega_1=I_2\omega_2\) (skater pulling in her arms).`,
          r`Rotational kinetic energy \(E_k=\tfrac12I\omega^2=\dfrac{L^2}{2I}\). A body rolling without slipping has \(E_k=\tfrac12mv^2+\tfrac12I\omega^2\) with \(v=\omega r\).`,
        ],
        formulas: [
          { n: "Torque", f: r`\(\tau=Fr\sin\theta\)`, w: "Unit N m; r is measured from the axis." },
          { n: "Angular quantities", f: r`\(\omega=\dfrac{\Delta\theta}{\Delta t},\ \ \alpha=\dfrac{\Delta\omega}{\Delta t},\ \ v=\omega r\)`, w: "Radians." },
          { n: "Rotational equations", f: r`\(\omega=\omega_0+\alpha t,\ \ \theta=\omega_0t+\tfrac12\alpha t^2,\ \ \omega^2=\omega_0^2+2\alpha\theta\)`, w: "Constant angular acceleration." },
          { n: "Rotational dynamics", f: r`\(\tau=I\alpha,\ \ L=I\omega\)`, w: "In the data booklet." },
          { n: "Rotational kinetic energy", f: r`\(E_k=\tfrac12I\omega^2\)`, w: "Add to the translational term for rolling." },
        ],
        table: { head: ["Linear", "Rotational"], rows: [
          [r`displacement \(s\)`, r`angular displacement \(\theta\)`],
          [r`velocity \(v\)`, r`angular velocity \(\omega\)`],
          [r`acceleration \(a\)`, r`angular acceleration \(\alpha\)`],
          [r`mass \(m\)`, r`moment of inertia \(I\)`],
          [r`force \(F\)`, r`torque \(\tau\)`],
          [r`\(F=ma\)`, r`\(\tau=I\alpha\)`],
          [r`momentum \(p=mv\)`, r`angular momentum \(L=I\omega\)`],
          [r`\(E_k=\tfrac12mv^2\)`, r`\(E_k=\tfrac12I\omega^2\)`],
        ] },
        examples: [
          { q: r`A uniform plank of length \(1.2\ \text{m}\) is balanced at its centre. A \(30\ \text{N}\) force acts downwards \(0.50\ \text{m}\) from the pivot on one side. Where must a \(40\ \text{N}\) force act on the other side to balance it?`, a: r`Equal torques: \(30\times0.50=40\times d\Rightarrow d=0.375\ \text{m}\) from the pivot.` },
          { q: r`A uniform disc (\(M=2.0\ \text{kg}\), \(R=0.30\ \text{m}\)) is at rest. A torque of \(0.45\ \text{N m}\) acts for \(4.0\ \text{s}\). Find \(\alpha\), the final \(\omega\) and the kinetic energy.`, a: r`\(I=\tfrac12MR^2=0.090\ \text{kg m}^2\). \(\alpha=\dfrac{\tau}{I}=5.0\ \text{rad s}^{-2}\). \(\omega=\alpha t=20\ \text{rad s}^{-1}\). \(E_k=\tfrac12I\omega^2=\tfrac12(0.090)(400)=18\ \text{J}\).` },
          { q: r`A skater spins at \(2.0\ \text{rad s}^{-1}\) with \(I=4.0\ \text{kg m}^2\). She pulls her arms in so that \(I=1.6\ \text{kg m}^2\). Find the new angular speed and the change in kinetic energy.`, a: r`\(\omega_2=\dfrac{I_1\omega_1}{I_2}=\dfrac{4.0\times2.0}{1.6}=5.0\ \text{rad s}^{-1}\). \(E_k\) rises from \(\tfrac12(4.0)(2.0)^2=8.0\ \text{J}\) to \(\tfrac12(1.6)(5.0)^2=20\ \text{J}\): the skater does \(12\ \text{J}\) of work.` },
          { q: r`A solid sphere rolls without slipping from rest down a height of \(0.60\ \text{m}\). Find its speed at the bottom.`, a: r`\(mgh=\tfrac12mv^2+\tfrac12\left(\tfrac25mr^2\right)\left(\tfrac vr\right)^2=\tfrac7{10}mv^2\Rightarrow v=\sqrt{\dfrac{10gh}7}=\sqrt{\dfrac{10(9.81)(0.60)}7}=2.9\ \text{m s}^{-1}\).` },
        ],
      },
      {
        id: "phys-5",
        summary: "Inertial frames and Galilean relativity, the postulates of special relativity, time dilation, length contraction, velocity addition, Lorentz transformations and spacetime diagrams.",
        keypoints: [
          r`An <strong>inertial reference frame</strong> is one that is not accelerating, so Newton’s first law holds in it. <strong>Galilean transformation:</strong> \(x'=x-vt\), \(t'=t\); velocities simply subtract, \(u'=u-v\).`,
          "<strong>Postulates of special relativity:</strong> (1) the laws of physics are the same in all inertial frames; (2) the speed of light in a vacuum is the same, \\(c\\), for all inertial observers, whatever the motion of the source or observer.",
          r`<strong>Lorentz factor</strong> \(\gamma=\dfrac1{\sqrt{1-v^2/c^2}}\ge1\). It is close to 1 for everyday speeds and grows without limit as \(v\to c\).`,
          r`<strong>Time dilation:</strong> \(\Delta t=\gamma\Delta t_0\). The <em>proper time</em> \(\Delta t_0\) is measured by the clock present at both events (same place in that frame). Moving clocks run slow.`,
          r`<strong>Length contraction:</strong> \(L=\dfrac{L_0}{\gamma}\). The <em>proper length</em> \(L_0\) is measured in the rest frame of the object; contraction happens only along the direction of motion.`,
          "<strong>Simultaneity is relative:</strong> two events simultaneous in one frame are generally not simultaneous in another frame moving relative to it, unless they happen at the same place.",
          r`<strong>Velocity addition:</strong> \(u'=\dfrac{u-v}{1-uv/c^2}\). The result never exceeds \(c\).`,
          r`<strong>Spacetime interval</strong> \((\Delta s)^2=(c\Delta t)^2-(\Delta x)^2\) is the same in every frame. Timelike (\(\gt0\)): events can be causally linked. Lightlike (\(=0\)): joined by a light ray. Spacelike (\(\lt0\)): cannot be causally linked.`,
          "<strong>Spacetime diagram</strong> (ct against x): light travels along 45° lines; the worldline of a massive object is steeper than 45°; the moving frame’s axes tilt <em>towards</em> the light line by equal angles.",
        ],
        formulas: [
          { n: "Lorentz factor", f: r`\(\gamma=\dfrac1{\sqrt{1-\dfrac{v^2}{c^2}}}\)`, w: "In the data booklet." },
          { n: "Time dilation", f: r`\(\Delta t=\gamma\Delta t_0\)`, w: "Δt₀ is the proper time." },
          { n: "Length contraction", f: r`\(L=\dfrac{L_0}\gamma\)`, w: "L₀ is the proper length." },
          { n: "Lorentz transformations", f: r`\(x'=\gamma(x-vt),\ \ t'=\gamma\!\left(t-\dfrac{vx}{c^2}\right)\)`, w: "Frame S′ moves at v along +x relative to S." },
          { n: "Velocity addition", f: r`\(u'=\dfrac{u-v}{1-\dfrac{uv}{c^2}}\)`, w: "Replaces the Galilean u − v." },
          { n: "Spacetime interval", f: r`\((\Delta s)^2=(c\Delta t)^2-(\Delta x)^2\)`, w: "Invariant; proper time is Δs/c for timelike separations." },
          { n: "Relativistic energy and momentum", f: r`\(E=\gamma mc^2,\ \ p=\gamma mv,\ \ E^2=(pc)^2+(mc^2)^2\)`, w: r`Rest energy \(E_0=mc^2\); kinetic energy \((\gamma-1)mc^2\).` },
        ],
        figures: [
          { title: "Spacetime diagram (ct against x)", cap: "Light moves along the dashed 45° lines. A massive object’s worldline always stays inside the light cone (steeper than 45°).",
            svg: F(260, 245,
              F.A(15, 130, 250, 130, "w2") + F.A(130, 238, 130, 8, "w2") + F.T(248, 148, "x", "te ts") + F.T(138, 14, "ct", "ts") +
              F.L(40, 220, 220, 40, "y d w2") + F.L(40, 40, 220, 220, "y d w2") +
              F.P("M130 130 Q 147 90 158 42", "a w2") + F.C(130, 130, 3.5, "f b") +
              F.T(150, 30, "worldline", "ts a") + F.T(132, 70, "future", "ts g") + F.T(132, 200, "past", "ts g") + F.T(205, 112, "elsewhere", "ts g") + F.T(30, 112, "elsewhere", "ts g") + F.T(214, 34, "light", "ts y"), "Light cone and worldline on a spacetime diagram") },
        ],
        examples: [
          { q: r`A spacecraft moves at \(0.80c\). Find \(\gamma\). Two pulses are emitted \(3.0\ \text{s}\) apart by a clock on the spacecraft; what interval do observers on Earth measure?`, a: r`\(\gamma=\dfrac1{\sqrt{1-0.64}}=\dfrac1{0.60}=1.67\). The clock on the spacecraft records proper time, so \(\Delta t=\gamma\Delta t_0=1.67\times3.0=5.0\ \text{s}\).` },
          { q: r`Muons are created high in the atmosphere and travel at \(0.995c\); their proper mean lifetime is \(2.2\ \mu\text{s}\). How far do they travel in the Earth’s frame, and how far would they travel without time dilation?`, a: r`\(\gamma=\dfrac1{\sqrt{1-0.995^2}}=10.0\). Lifetime in the Earth’s frame \(=10.0\times2.2=22\ \mu\text{s}\). Distance \(=0.995(3.0\times10^8)(22\times10^{-6})=6.6\ \text{km}\). Without dilation: \(0.995(3.0\times10^8)(2.2\times10^{-6})=0.66\ \text{km}\), which is too short for many muons to reach the ground.` },
          { q: r`A rocket has proper length \(100\ \text{m}\) and passes Earth at \(0.60c\). What length is measured from Earth?`, a: r`\(\gamma=\dfrac1{\sqrt{1-0.36}}=1.25\). \(L=\dfrac{L_0}\gamma=\dfrac{100}{1.25}=80\ \text{m}\).` },
          { q: r`Spaceship A moves at \(0.80c\) relative to Earth and fires a missile at \(0.50c\) relative to A in the same direction. Find the missile’s speed relative to Earth.`, a: r`Use \(u=\dfrac{u'+v}{1+u'v/c^2}\): \(u=\dfrac{0.50+0.80}{1+0.50\times0.80}c=\dfrac{1.30}{1.40}c=0.93c\).` },
        ],
      },
      {
        id: "phys-6",
        summary: "Temperature and internal energy, specific heat capacity and latent heat, conduction, convection and radiation, black-body radiation and stellar luminosity.",
        keypoints: [
          r`<strong>Temperature</strong> measures the average random kinetic energy of the particles (\(T/\text{K}=\theta/^\circ\text{C}+273\)). <strong>Internal energy</strong> is the total of the random kinetic energy and the intermolecular potential energy of all particles.`,
          "<strong>Thermal energy (heat)</strong> is energy transferred because of a temperature difference. Two objects in thermal equilibrium have the same temperature and no net transfer.",
          r`<strong>Specific heat capacity</strong> \(c\): energy to raise 1 kg by 1 K, \(Q=mc\Delta T\). <strong>Specific latent heat</strong> \(L\): energy to change the phase of 1 kg at constant temperature, \(Q=mL\). During a change of phase the potential energy of the particles changes while the temperature stays constant.`,
          "<strong>Conduction:</strong> vibrating particles and free electrons pass energy on (best in metals); no bulk movement. <strong>Convection:</strong> warmer fluid becomes less dense and rises; needs a fluid. <strong>Radiation:</strong> electromagnetic waves, which need no medium.",
          r`<strong>Black body:</strong> a perfect absorber and emitter. Stefan–Boltzmann law \(P=\sigma AT^4\) (real surfaces: \(P=e\sigma AT^4\), emissivity \(e\le1\)); \(\sigma=5.67\times10^{-8}\ \text{W m}^{-2}\text{K}^{-4}\).`,
          r`<strong>Wien’s law:</strong> \(\lambda_\text{max}T=2.90\times10^{-3}\ \text{m K}\). Hotter objects emit more power at every wavelength and their peak shifts to shorter wavelengths.`,
          r`A star’s <strong>luminosity</strong> is the total power radiated: \(L=\sigma(4\pi R^2)T^4\). The <strong>apparent brightness</strong> at distance \(d\) is \(b=\dfrac{L}{4\pi d^2}\).`,
          "Measure specific heat capacity electrically: \\(VIt=mc\\Delta T\\); reduce heat loss by insulating the sample and use a graph of temperature against time.",
        ],
        formulas: [
          { n: "Thermal energy for a temperature change", f: r`\(Q=mc\Delta T\)`, w: "ΔT in K or °C (same size)." },
          { n: "Thermal energy for a phase change", f: r`\(Q=mL\)`, w: "Temperature constant." },
          { n: "Stefan–Boltzmann law", f: r`\(P=e\sigma AT^4\)`, w: "e = 1 for a black body. In the data booklet." },
          { n: "Wien’s displacement law", f: r`\(\lambda_\text{max}T=2.90\times10^{-3}\ \text{m K}\)`, w: "Peak wavelength of a black body." },
          { n: "Luminosity", f: r`\(L=4\pi R^2\sigma T^4\)`, w: "Total power of a spherical star." },
          { n: "Apparent brightness", f: r`\(b=\dfrac{L}{4\pi d^2}\)`, w: "Intensity received at distance d." },
        ],
        diagrams: [
          { title: "Black-body curves for three temperatures", x: [0, 3], y: [0, 1.2], xLabel: "λ / μm", yLabel: "relative intensity",
            curves: [4000, 5000, 6000].map((T, i) => ({ f: (x) => (1 / (Math.pow(x, 5) * (Math.exp(14388 / (x * T)) - 1))) / 0.2684, color: ["c", "b", "a"][i], domain: [0.2, 3], label: T + " K" })) },
        ],
        examples: [
          { q: r`How much energy is needed to heat \(0.50\ \text{kg}\) of water from \(20^\circ\text{C}\) to \(100^\circ\text{C}\) and then boil away \(0.10\ \text{kg}\) of it? (\(c=4180\ \text{J kg}^{-1}\text{K}^{-1}\), \(L_v=2.26\times10^6\ \text{J kg}^{-1}\))`, a: r`\(Q_1=mc\Delta T=0.50(4180)(80)=1.67\times10^5\ \text{J}\). \(Q_2=mL=0.10(2.26\times10^6)=2.26\times10^5\ \text{J}\). Total \(=3.9\times10^5\ \text{J}\).` },
          { q: r`A star has surface temperature \(5800\ \text{K}\) and radius \(7.0\times10^8\ \text{m}\). Find its luminosity and the apparent brightness at \(1.5\times10^{11}\ \text{m}\).`, a: r`\(L=4\pi R^2\sigma T^4=4\pi(7.0\times10^8)^2(5.67\times10^{-8})(5800)^4=3.95\times10^{26}\ \text{W}\). \(b=\dfrac{L}{4\pi d^2}=\dfrac{3.95\times10^{26}}{4\pi(1.5\times10^{11})^2}=1.4\times10^3\ \text{W m}^{-2}\).` },
          { q: r`The spectrum of a star peaks at \(500\ \text{nm}\). Estimate its surface temperature.`, a: r`\(T=\dfrac{2.90\times10^{-3}}{500\times10^{-9}}=5800\ \text{K}\).` },
        ],
      },
      {
        id: "phys-7",
        summary: "Solar constant and albedo, the energy balance of the Earth, the greenhouse mechanism and the enhanced greenhouse effect.",
        keypoints: [
          r`<strong>Solar constant</strong> \(S\approx1361\ \text{W m}^{-2}\): the intensity of sunlight at the top of the atmosphere on a surface facing the Sun. The Earth intercepts \(\pi R^2\) of it but has surface area \(4\pi R^2\), so the mean incoming intensity is \(\dfrac S4\approx340\ \text{W m}^{-2}\).`,
          r`<strong>Albedo</strong> \(\alpha=\dfrac{\text{power reflected}}{\text{power incident}}\) (between 0 and 1; Earth \(\approx0.30\); ice and cloud are high, ocean and forest low). The absorbed intensity is \((1-\alpha)\dfrac S4\).`,
          r`<strong>Energy balance:</strong> at a steady mean temperature the power absorbed equals the power radiated: \((1-\alpha)\dfrac S4=e\sigma T^4\). Without an atmosphere this gives \(T\approx255\ \text{K}\), but the observed mean is about \(288\ \text{K}\); the natural greenhouse effect adds about \(33\ \text{K}\).`,
          "<strong>Mechanism:</strong> sunlight (mostly visible, short wavelength) passes through the atmosphere and warms the surface. The surface emits infrared, which greenhouse gases (H₂O, CO₂, CH₄, N₂O) absorb and re-emit in all directions; part of it returns to the surface, raising the equilibrium temperature.",
          "<strong>Why those gases:</strong> infrared frequencies match the natural vibration frequencies of their molecular bonds, so they absorb strongly (resonance). The main gases N₂ and O₂ do not.",
          "<strong>Enhanced greenhouse effect:</strong> burning fossil fuels, deforestation and some farming raise greenhouse-gas concentrations, so more infrared is absorbed and returned and the mean surface temperature rises.",
          "<strong>Feedback:</strong> warming melts ice, lowering the albedo, so more sunlight is absorbed and warming increases (positive feedback). Consequences include sea-level rise (thermal expansion and melting land ice) and changes to weather patterns.",
        ],
        formulas: [
          { n: "Intensity", f: r`\(I=\dfrac PA\)`, w: "Unit W m⁻²." },
          { n: "Albedo", f: r`\(\alpha=\dfrac{P_\text{reflected}}{P_\text{incident}}\)`, w: "No unit." },
          { n: "Mean incoming intensity", f: r`\(\dfrac S4\)`, w: "Disc area πR² shared over sphere area 4πR²." },
          { n: "Energy balance", f: r`\((1-\alpha)\dfrac S4=e\sigma T^4\)`, w: "Solve for the equilibrium temperature T." },
          { n: "Effect of albedo on temperature", f: r`\(T\propto(1-\alpha)^{1/4}\)`, w: "Quick way to compare two albedos." },
        ],
        figures: [
          { title: "Energy flows in the greenhouse effect", cap: "Short-wavelength sunlight (yellow) heats the surface; infrared (red) is partly absorbed and re-emitted by the atmosphere, so some returns to the surface.",
            svg: F(320, 235,
              F.C(40, 36, 17, "f y") + F.T(66, 40, "Sun", "ts y") +
              F.R(20, 92, 285, 48, "fl c") + F.T(24, 108, "atmosphere with greenhouse gases", "ts c") +
              F.R(20, 190, 285, 30, "fl g") + F.T(24, 208, "Earth’s surface", "ts g") +
              F.A(60, 52, 108, 187, "y w2") + F.T(14, 78, "incoming sunlight", "ts y") +
              F.A(112, 187, 178, 56, "a w1") + F.T(180, 54, "reflected (albedo)", "ts a") +
              F.A(215, 187, 215, 145, "r w2") + F.T(220, 172, "infrared up", "ts r") +
              F.A(215, 88, 215, 18, "r w2") + F.T(220, 30, "infrared to space", "ts r") +
              F.A(160, 144, 160, 186, "r w1 d") + F.T(104, 170, "back-radiation", "ts r"), "Energy flows between the Sun, atmosphere, surface and space") },
        ],
        examples: [
          { q: r`Estimate the Earth’s mean surface temperature without an atmosphere. Take \(S=1361\ \text{W m}^{-2}\), \(\alpha=0.30\), \(e=1\).`, a: r`\((1-0.30)\dfrac{1361}{4}=238\ \text{W m}^{-2}=\sigma T^4\). \(T=\left(\dfrac{238}{5.67\times10^{-8}}\right)^{1/4}=255\ \text{K}\).` },
          { q: "Melting ice raises the albedo’s opposite: suppose the albedo rises from 0.30 to 0.35. Estimate the change in the equilibrium temperature.", a: r`\(T\propto(1-\alpha)^{1/4}\): \(\dfrac{T_2}{T_1}=\left(\dfrac{0.65}{0.70}\right)^{1/4}=0.982\). \(T_2=0.982\times255=250\ \text{K}\), a fall of about \(5\ \text{K}\).` },
          { q: r`A black surface at \(288\ \text{K}\) radiates \(\sigma T^4\). Compare this with the \(238\ \text{W m}^{-2}\) leaving the planet and explain the difference.`, a: r`\(\sigma(288)^4=390\ \text{W m}^{-2}\). Only \(238\ \text{W m}^{-2}\) escapes to space; the difference of about \(150\ \text{W m}^{-2}\) is absorbed by greenhouse gases and partly returned to the surface.` },
        ],
      },
      {
        id: "phys-8",
        summary: "Pressure and the mole, the ideal gas equation and the gas laws, the kinetic model of a gas and the limits of ideal behaviour.",
        keypoints: [
          r`<strong>Pressure</strong> \(p=\dfrac FA\) (pascal, N m⁻²). <strong>Mole:</strong> \(n=\dfrac N{N_A}\) with \(N_A=6.02\times10^{23}\ \text{mol}^{-1}\); also \(n=\dfrac mM\) (mass ÷ molar mass).`,
          r`<strong>Ideal gas equation</strong> \(pV=nRT=NkT\) with \(R=8.31\ \text{J mol}^{-1}\text{K}^{-1}\) and \(k=\dfrac R{N_A}=1.38\times10^{-23}\ \text{J K}^{-1}\). <strong>Temperature must be in kelvin</strong>, volume in m³, pressure in Pa.`,
          r`For a fixed amount of gas: Boyle \(pV=\text{constant}\) (T fixed); Charles \(\dfrac VT=\text{constant}\) (p fixed); pressure law \(\dfrac pT=\text{constant}\) (V fixed); combined \(\dfrac{p_1V_1}{T_1}=\dfrac{p_2V_2}{T_2}\).`,
          "<strong>Kinetic model:</strong> many identical particles in constant random motion; their volume is negligible compared with the container; there are no forces between them except during collisions; collisions are elastic and very short. Pressure comes from the change of momentum of particles hitting the walls.",
          r`Temperature is proportional to the mean kinetic energy: \(\overline{E_k}=\tfrac32kT\). For a monatomic ideal gas the internal energy is \(U=\tfrac32nRT\). Root-mean-square speed: \(v_\text{rms}=\sqrt{\dfrac{3kT}m}\).`,
          "<strong>Explaining behaviour with particles:</strong> heat at constant volume → faster particles → harder and more frequent collisions → higher pressure. Compress at constant temperature → more collisions per second on a smaller wall area → higher pressure.",
          r`<strong>Real gases</strong> follow \(pV=nRT\) well at low pressure and high temperature. At high pressure or low temperature the volume of the particles and the attraction between them matter, and the gas can liquefy.`,
        ],
        formulas: [
          { n: "Amount of substance", f: r`\(n=\dfrac N{N_A}=\dfrac mM\)`, w: "Number of moles." },
          { n: "Ideal gas equation", f: r`\(pV=nRT=NkT\)`, w: "In the data booklet." },
          { n: "Combined gas law", f: r`\(\dfrac{p_1V_1}{T_1}=\dfrac{p_2V_2}{T_2}\)`, w: "Fixed amount of gas; absolute temperature." },
          { n: "Mean kinetic energy", f: r`\(\overline{E_k}=\tfrac32kT\)`, w: "Per particle, monatomic ideal gas." },
          { n: "Internal energy", f: r`\(U=\tfrac32nRT\)`, w: "Monatomic ideal gas." },
          { n: "Root-mean-square speed", f: r`\(v_\text{rms}=\sqrt{\dfrac{3kT}m}\)`, w: "m is the mass of one particle." },
        ],
        diagrams: [
          { title: "Boyle’s law: isotherms on a p–V graph", x: [0, 5], y: [0, 6], xLabel: "V", yLabel: "p",
            curves: [{ f: (x) => 2 / x, color: "b", domain: [0.4, 5], label: "lower T" }, { f: (x) => 4 / x, color: "r", domain: [0.7, 5], label: "higher T" }] },
        ],
        examples: [
          { q: r`Find the pressure of \(0.50\ \text{mol}\) of an ideal gas at \(300\ \text{K}\) in a container of volume \(12\ \text{L}\).`, a: r`\(V=12\times10^{-3}\ \text{m}^3\). \(p=\dfrac{nRT}V=\dfrac{0.50(8.31)(300)}{12\times10^{-3}}=1.04\times10^5\ \text{Pa}\).` },
          { q: r`A gas at \(2.0\times10^5\ \text{Pa}\), \(27^\circ\text{C}\) and \(3.0\ \text{L}\) is compressed to \(1.0\ \text{L}\) and heated to \(127^\circ\text{C}\). Find the new pressure.`, a: r`\(T_1=300\ \text{K}\), \(T_2=400\ \text{K}\). \(p_2=\dfrac{p_1V_1T_2}{T_1V_2}=\dfrac{(2.0\times10^5)(3.0)(400)}{(300)(1.0)}=8.0\times10^5\ \text{Pa}\).` },
          { q: r`Find the rms speed of nitrogen molecules (\(m=4.65\times10^{-26}\ \text{kg}\)) at \(300\ \text{K}\).`, a: r`\(v_\text{rms}=\sqrt{\dfrac{3(1.38\times10^{-23})(300)}{4.65\times10^{-26}}}=5.2\times10^2\ \text{m s}^{-1}\).` },
        ],
      },
      {
        id: "phys-9",
        summary: "The first law of thermodynamics, work done by a gas, isothermal, isobaric, isovolumetric and adiabatic processes, entropy, the second law and heat engines.",
        keypoints: [
          r`<strong>First law:</strong> \(Q=\Delta U+W\). \(Q\) is the thermal energy added to the gas, \(\Delta U\) the increase in its internal energy and \(W\) the work done <em>by</em> the gas. It is energy conservation for a gas.`,
          r`Work done by a gas at constant pressure \(W=p\Delta V\). On a p–V diagram the work is the <strong>area under the curve</strong> (positive for expansion, negative for compression). For a cycle the net work is the enclosed area.`,
          r`<strong>Processes:</strong> isothermal (T constant, \(\Delta U=0\), \(Q=W\), \(pV=\text{const}\)); isobaric (p constant); isovolumetric (V constant, \(W=0\), \(Q=\Delta U\)); adiabatic (\(Q=0\), \(\Delta U=-W\)). For a monatomic ideal gas in an adiabatic change \(pV^{5/3}=\text{constant}\).`,
          r`<strong>Entropy</strong> \(S\) measures disorder (how many microstates \(\Omega\) correspond to a macrostate): \(S=k\ln\Omega\). For heat \(Q\) added reversibly at temperature \(T\): \(\Delta S=\dfrac QT\).`,
          "<strong>Second law:</strong> the total entropy of an isolated system never decreases; in real processes the entropy of the universe increases. Heat flows spontaneously from hot to cold, and no engine can turn heat completely into work.",
          r`<strong>Heat engine:</strong> takes \(Q_h\) from a hot reservoir, does work \(W\), rejects \(Q_c\) to a cold reservoir. Efficiency \(\eta=\dfrac{W}{Q_h}=1-\dfrac{Q_c}{Q_h}\). The maximum (Carnot) efficiency is \(\eta_C=1-\dfrac{T_c}{T_h}\), with temperatures in kelvin.`,
        ],
        formulas: [
          { n: "First law of thermodynamics", f: r`\(Q=\Delta U+W\)`, w: "W is work done by the gas." },
          { n: "Work at constant pressure", f: r`\(W=p\Delta V\)`, w: "Area under the p–V graph in general." },
          { n: "Internal energy of a monatomic ideal gas", f: r`\(\Delta U=\tfrac32nR\Delta T\)`, w: "Depends only on temperature." },
          { n: "Adiabatic change (monatomic)", f: r`\(pV^{5/3}=\text{constant}\)`, w: r`Also \(TV^{2/3}=\text{constant}\).` },
          { n: "Entropy", f: r`\(S=k\ln\Omega,\ \ \Delta S=\dfrac QT\)`, w: "Boltzmann’s relation and the heat form." },
          { n: "Efficiency of a heat engine", f: r`\(\eta=\dfrac{W}{Q_h},\ \ \eta_C=1-\dfrac{T_c}{T_h}\)`, w: "No real engine exceeds the Carnot value." },
        ],
        diagrams: [
          { title: "Isothermal and adiabatic expansions from the same state", x: [0.3, 3], y: [0, 3.5], xLabel: "V", yLabel: "p",
            curves: [{ f: (x) => 1 / x, color: "a", domain: [0.4, 3], label: "isothermal" }, { f: (x) => Math.pow(x, -5 / 3), color: "r", domain: [0.55, 3], label: "adiabatic" }] },
        ],
        examples: [
          { q: r`A gas expands at constant pressure \(2.0\times10^5\ \text{Pa}\) from \(1.0\times10^{-3}\ \text{m}^3\) to \(4.0\times10^{-3}\ \text{m}^3\) while absorbing \(900\ \text{J}\). Find the work done and the change in internal energy.`, a: r`\(W=p\Delta V=(2.0\times10^5)(3.0\times10^{-3})=600\ \text{J}\). \(\Delta U=Q-W=900-600=300\ \text{J}\).` },
          { q: r`\(2.0\ \text{mol}\) of a monatomic ideal gas is heated at constant volume from \(300\ \text{K}\) to \(400\ \text{K}\). Find \(\Delta U\), \(W\) and \(Q\).`, a: r`\(\Delta U=\tfrac32(2.0)(8.31)(100)=2.5\ \text{kJ}\). \(W=0\) (no volume change), so \(Q=2.5\ \text{kJ}\).` },
          { q: r`An engine operates between \(600\ \text{K}\) and \(300\ \text{K}\), takes \(2000\ \text{J}\) from the hot reservoir and does \(700\ \text{J}\) of work. Is this possible?`, a: r`\(\eta=\dfrac{700}{2000}=0.35\); \(\eta_C=1-\dfrac{300}{600}=0.50\). Since \(0.35\lt0.50\) it is allowed. Heat rejected \(=2000-700=1300\ \text{J}\).` },
          { q: r`A monatomic gas at \(1.0\times10^5\ \text{Pa}\) in \(4.0\ \text{L}\) is compressed adiabatically to \(1.0\ \text{L}\). Find the final pressure.`, a: r`\(p_2=p_1\left(\dfrac{V_1}{V_2}\right)^{5/3}=(1.0\times10^5)(4)^{5/3}=1.0\times10^6\ \text{Pa}\).` },
        ],
      },
      {
        id: "phys-10",
        summary: "Current, potential difference and emf, resistance and resistivity, series and parallel circuits, power, internal resistance, Kirchhoff’s laws and potential dividers.",
        keypoints: [
          r`<strong>Current</strong> \(I=\dfrac{\Delta q}{\Delta t}\) (ampere, C s⁻¹). <strong>Potential difference</strong> \(V=\dfrac Wq\): energy transferred per unit charge between two points. <strong>emf</strong> \(\varepsilon\): energy a source provides per unit charge that passes through it.`,
          r`<strong>Ohm’s law:</strong> \(V=IR\) for an ohmic conductor at constant temperature (straight line through the origin on a V–I graph). A filament lamp is non-ohmic: its resistance rises as it heats up.`,
          r`<strong>Resistivity:</strong> \(R=\dfrac{\rho L}{A}\). Longer wire → larger R; thicker wire → smaller R.`,
          r`<strong>Series:</strong> same current, p.d.s add, \(R=R_1+R_2+\cdots\). <strong>Parallel:</strong> same p.d., currents add, \(\dfrac1R=\dfrac1{R_1}+\dfrac1{R_2}+\cdots\) (smaller than the smallest branch).`,
          r`<strong>Power</strong> \(P=VI=I^2R=\dfrac{V^2}R\); energy transferred \(E=Pt=VIt\).`,
          r`<strong>Internal resistance</strong> \(r\): \(\varepsilon=I(R+r)\), terminal p.d. \(V=\varepsilon-Ir\). On a V–I graph for a cell the intercept is \(\varepsilon\) and the gradient is \(-r\). Terminal p.d. falls as more current is drawn.`,
          "<strong>Kirchhoff’s laws:</strong> (1) the sum of currents into a junction equals the sum out (conservation of charge); (2) around any closed loop the sum of emfs equals the sum of the p.d.s (conservation of energy).",
          r`<strong>Meters:</strong> ammeter in series (very low resistance); voltmeter in parallel (very high resistance). <strong>Potential divider:</strong> \(V_\text{out}=V_\text{in}\dfrac{R_2}{R_1+R_2}\); with an LDR or thermistor the output changes with light or temperature.`,
        ],
        formulas: [
          { n: "Current and p.d.", f: r`\(I=\dfrac{\Delta q}{\Delta t},\ \ V=\dfrac Wq\)`, w: "Definitions." },
          { n: "Resistance and resistivity", f: r`\(R=\dfrac VI,\ \ R=\dfrac{\rho L}A\)`, w: "ρ in Ω m. In the data booklet." },
          { n: "Resistors", f: r`\(R_s=\sum R,\ \ \dfrac1{R_p}=\sum\dfrac1R\)`, w: "Series and parallel." },
          { n: "Electrical power", f: r`\(P=VI=I^2R=\dfrac{V^2}R\)`, w: "Pick the form that uses the known quantities." },
          { n: "Cell with internal resistance", f: r`\(\varepsilon=I(R+r),\ \ V=\varepsilon-Ir\)`, w: "Terminal p.d. V." },
          { n: "Potential divider", f: r`\(V_\text{out}=V_\text{in}\dfrac{R_2}{R_1+R_2}\)`, w: "R₂ is the resistor across which V_out is taken." },
        ],
        diagrams: [
          { title: "I–V characteristics of three components", x: [-3, 3], y: [-1, 2.5], xLabel: "V / V", yLabel: "I / A",
            curves: [{ f: (x) => 0.4 * x, color: "a", label: "resistor" }, { f: (x) => Math.sign(x) * 0.9 * Math.pow(Math.abs(x), 0.6), color: "r", label: "lamp" }, { f: (x) => (x < 0.6 ? 0 : (x - 0.6) * 1.1), color: "c", label: "diode" }] },
          { title: "Terminal p.d. of a cell (ε = 12 V, r = 0.5 Ω)", x: [0, 10], y: [0, 14], xLabel: "I / A", yLabel: "V / V",
            lines: [{ from: [0, 12], to: [10, 7], color: "b", label: "V = ε − Ir" }], points: [{ at: [0, 12], label: "ε", color: "r" }] },
        ],
        examples: [
          { q: r`A \(12\ \text{V}\) battery of internal resistance \(0.50\ \Omega\) is connected to a \(5.5\ \Omega\) resistor. Find the current, the terminal p.d. and the power dissipated inside the battery.`, a: r`\(I=\dfrac{\varepsilon}{R+r}=\dfrac{12}{6.0}=2.0\ \text{A}\). \(V=\varepsilon-Ir=12-1.0=11\ \text{V}\). \(P_r=I^2r=4.0(0.50)=2.0\ \text{W}\).` },
          { q: r`A \(6.0\ \Omega\) and a \(3.0\ \Omega\) resistor in parallel are in series with a \(2.0\ \Omega\) resistor across a \(9.0\ \text{V}\) supply (no internal resistance). Find the current in each resistor.`, a: r`Parallel part: \(\dfrac{6.0\times3.0}{9.0}=2.0\ \Omega\). Total \(=4.0\ \Omega\), so \(I=\dfrac{9.0}{4.0}=2.25\ \text{A}\) in the series resistor. P.d. across the parallel part \(=2.25\times2.0=4.5\ \text{V}\), so \(0.75\ \text{A}\) in the \(6.0\ \Omega\) and \(1.5\ \text{A}\) in the \(3.0\ \Omega\).` },
          { q: r`Find the resistance of a copper wire of length \(2.0\ \text{m}\) and diameter \(0.50\ \text{mm}\) (\(\rho=1.7\times10^{-8}\ \Omega\,\text{m}\)).`, a: r`\(A=\pi(0.25\times10^{-3})^2=1.96\times10^{-7}\ \text{m}^2\). \(R=\dfrac{\rho L}A=\dfrac{(1.7\times10^{-8})(2.0)}{1.96\times10^{-7}}=0.17\ \Omega\).` },
          { q: r`A \(9.0\ \text{V}\) supply feeds a divider of \(2.0\ \text{k}\Omega\) (top) and a thermistor of \(1.0\ \text{k}\Omega\) (bottom). What is the output across the thermistor?`, a: r`\(V_\text{out}=9.0\times\dfrac{1.0}{2.0+1.0}=3.0\ \text{V}\).` },
        ],
      },
      {
        id: "phys-11",
        summary: "The conditions for simple harmonic motion, period, graphs of displacement, velocity and acceleration, and energy changes in SHM.",
        keypoints: [
          r`<strong>SHM:</strong> the acceleration is proportional to the displacement from equilibrium and directed towards it: \(a=-\omega^2x\) (equivalently a restoring force \(F=-kx\)). The motion is sinusoidal.`,
          r`Period \(T=\dfrac{2\pi}{\omega}=\dfrac1f\). Mass on a spring: \(T=2\pi\sqrt{\dfrac mk}\). Simple pendulum (small angles, below about \(10^\circ\)): \(T=2\pi\sqrt{\dfrac Lg}\). The period does not depend on amplitude.`,
          "<strong>Graphs:</strong> displacement, velocity and acceleration are all sinusoidal. Velocity leads displacement by a quarter of a cycle (π/2); acceleration is in antiphase with displacement (the opposite sign).",
          r`<strong>Energy:</strong> the total energy \(E_T=\tfrac12m\omega^2x_0^2\) stays constant. \(E_k\) is greatest at equilibrium, \(E_p\) is greatest at the extremes, and they exchange energy twice per cycle.`,
          { t: r`<strong>SHM equations:</strong> starting at equilibrium \(x=x_0\sin\omega t\), \(v=\omega x_0\cos\omega t\), \(a=-\omega^2x_0\sin\omega t\); starting at an extreme \(x=x_0\cos\omega t\). Maximum speed \(\omega x_0\), maximum acceleration \(\omega^2x_0\).`, hl: true },
          { t: r`Speed at displacement \(x\): \(v=\pm\omega\sqrt{x_0^2-x^2}\). Kinetic energy \(E_k=\tfrac12m\omega^2(x_0^2-x^2)\); potential energy \(E_p=\tfrac12m\omega^2x^2\).`, hl: true },
        ],
        formulas: [
          { n: "Defining equation of SHM", f: r`\(a=-\omega^2x\)`, w: "Negative sign: towards equilibrium." },
          { n: "Period and frequency", f: r`\(T=\dfrac{2\pi}\omega=\dfrac1f\)`, w: "ω in rad s⁻¹." },
          { n: "Spring and pendulum periods", f: r`\(T=2\pi\sqrt{\dfrac mk},\ \ T=2\pi\sqrt{\dfrac Lg}\)`, w: "In the data booklet." },
          { n: "Displacement and velocity", f: r`\(x=x_0\sin\omega t,\ \ v=\omega x_0\cos\omega t\)`, w: "Starting from equilibrium.", hl: true },
          { n: "Speed at displacement x", f: r`\(v=\pm\omega\sqrt{x_0^2-x^2}\)`, w: "Zero at the extremes, ωx₀ at the centre.", hl: true },
          { n: "Total energy", f: r`\(E_T=\tfrac12m\omega^2x_0^2\)`, w: "E_k = E_T − E_p.", hl: true },
        ],
        diagrams: [
          { title: "x, v and a against ωt", x: [0, 6.3], y: [-1.3, 1.3], xLabel: "ωt / rad", yLabel: "relative size",
            curves: [{ f: Math.sin, color: "a", label: "x" }, { f: Math.cos, color: "b", label: "v" }, { f: (t) => -Math.sin(t), color: "r", dash: true, label: "a" }] },
          { title: "Energy against displacement (x₀ = 1)", x: [-1, 1], y: [0, 1.2], xLabel: "x / x₀", yLabel: "E / E_T",
            curves: [{ f: (x) => x * x, color: "c", label: "E_p" }, { f: (x) => 1 - x * x, color: "b", label: "E_k" }, { f: () => 1, color: "a", label: "E_T" }] },
        ],
        examples: [
          { q: r`A \(0.40\ \text{kg}\) mass on a spring of constant \(40\ \text{N m}^{-1}\) oscillates. Find the period and angular frequency.`, a: r`\(T=2\pi\sqrt{\dfrac{0.40}{40}}=0.63\ \text{s}\). \(\omega=\dfrac{2\pi}T=10\ \text{rad s}^{-1}\).` },
          { q: r`The amplitude is \(0.050\ \text{m}\) and \(\omega=10\ \text{rad s}^{-1}\). Find the maximum speed, the maximum acceleration and the speed at \(x=0.030\ \text{m}\).`, a: r`\(v_\text{max}=\omega x_0=0.50\ \text{m s}^{-1}\). \(a_\text{max}=\omega^2x_0=5.0\ \text{m s}^{-2}\). \(v=10\sqrt{0.050^2-0.030^2}=0.40\ \text{m s}^{-1}\).` },
          { q: r`For the \(0.40\ \text{kg}\) mass above (\(\omega=10\ \text{rad s}^{-1}\), \(x_0=0.050\ \text{m}\)) find the total energy and the kinetic and potential energies at \(x=0.030\ \text{m}\).`, a: r`\(E_T=\tfrac12(0.40)(100)(0.050)^2=0.050\ \text{J}\). \(E_p=\tfrac12(0.40)(100)(0.030)^2=0.018\ \text{J}\). \(E_k=0.050-0.018=0.032\ \text{J}\).` },
          { q: r`What length of simple pendulum has a period of \(2.0\ \text{s}\)?`, a: r`\(L=\dfrac{gT^2}{4\pi^2}=\dfrac{9.81(4.0)}{39.5}=0.99\ \text{m}\).` },
        ],
      },
      {
        id: "phys-12",
        summary: "Travelling waves, transverse and longitudinal waves, wave quantities and graphs, intensity, and the electromagnetic spectrum.",
        keypoints: [
          "A <strong>wave</strong> transfers energy without a net transfer of matter. Mechanical waves need a medium; electromagnetic waves do not.",
          "<strong>Transverse</strong> waves oscillate perpendicular to the direction of travel (light, waves on a string, water surface). <strong>Longitudinal</strong> waves oscillate parallel to it, forming compressions and rarefactions (sound).",
          r`<strong>Quantities:</strong> amplitude \(A\) (maximum displacement), wavelength \(\lambda\) (distance between points in phase), period \(T\), frequency \(f=\dfrac1T\). <strong>Wave equation</strong> \(v=f\lambda\). The speed depends on the medium; the frequency is set by the source.`,
          "<strong>Reading graphs:</strong> a displacement–position graph is a snapshot and shows the wavelength; a displacement–time graph follows one point and shows the period.",
          r`<strong>Intensity</strong> \(I=\dfrac PA\) is proportional to amplitude squared. For a point source radiating uniformly \(I=\dfrac{P}{4\pi r^2}\) (inverse-square law).`,
          r`<strong>Electromagnetic spectrum</strong> (increasing frequency): radio, microwave, infrared, visible (about 400–700 nm), ultraviolet, X-ray, gamma. All travel at \(c=3.00\times10^8\ \text{m s}^{-1}\) in a vacuum and obey \(c=f\lambda\).`,
          "Higher frequency EM radiation has higher photon energy and is more penetrating or ionising (UV, X-rays, gamma rays are ionising).",
        ],
        formulas: [
          { n: "Wave speed", f: r`\(v=f\lambda\)`, w: "Also c = fλ for EM waves." },
          { n: "Period and frequency", f: r`\(T=\dfrac1f\)`, w: "T in seconds, f in hertz." },
          { n: "Intensity", f: r`\(I=\dfrac PA\)`, w: r`\(I\propto A^2\) (amplitude squared).` },
          { n: "Point source", f: r`\(I=\dfrac{P}{4\pi r^2}\)`, w: "Spreads over a sphere of area 4πr²." },
        ],
        diagrams: [
          { title: "A transverse wave at one instant", x: [0, 8], y: [-1.6, 1.6], xLabel: "position", yLabel: "displacement",
            curves: [{ f: Math.sin, color: "a", label: "y = A sin(kx − ωt)" }],
            points: [{ at: [Math.PI / 2, 1], label: "crest", color: "r" }, { at: [3 * Math.PI / 2, -1], label: "trough", color: "r" }],
            lines: [{ from: [Math.PI / 2, 1.3], to: [5 * Math.PI / 2, 1.3], color: "b", label: "λ" }] },
        ],
        examples: [
          { q: r`A wave on a string has frequency \(25\ \text{Hz}\) and wavelength \(0.80\ \text{m}\). Find its speed.`, a: r`\(v=f\lambda=25\times0.80=20\ \text{m s}^{-1}\).` },
          { q: r`A \(40\ \text{W}\) point source radiates uniformly. Find the intensity at \(2.0\ \text{m}\) and at \(4.0\ \text{m}\).`, a: r`\(I=\dfrac{40}{4\pi(2.0)^2}=0.80\ \text{W m}^{-2}\). At \(4.0\ \text{m}\) the distance doubles so the intensity falls to a quarter: \(0.20\ \text{W m}^{-2}\).` },
          { q: r`A radio station broadcasts at \(98.0\ \text{MHz}\). Find the wavelength.`, a: r`\(\lambda=\dfrac cf=\dfrac{3.00\times10^8}{98.0\times10^6}=3.06\ \text{m}\).` },
        ],
      },
      {
        id: "phys-13",
        summary: "Refraction and Snell’s law, superposition and interference, diffraction, single slits and diffraction gratings.",
        keypoints: [
          r`<strong>Refraction:</strong> light slows in a denser medium. Snell’s law \(n_1\sin\theta_1=n_2\sin\theta_2\), with refractive index \(n=\dfrac cv\). Bending is towards the normal when entering a slower medium.`,
          r`<strong>Total internal reflection</strong> occurs when light goes from a denser to a rarer medium at an angle greater than the critical angle \(\sin\theta_c=\dfrac{n_2}{n_1}\). Optical fibres use it.`,
          "<strong>Superposition:</strong> where two waves meet, displacements add. <strong>Constructive</strong> interference (path difference a whole number of wavelengths) gives maximum amplitude; <strong>destructive</strong> (half-integer) gives zero.",
          r`<strong>Double slit:</strong> fringe spacing \(\Delta x=\dfrac{\lambda D}{d}\) for slit separation \(d\) and screen distance \(D\) (small angles). Bright fringes at path difference \(n\lambda\).`,
          r`<strong>Diffraction</strong> spreads waves past an edge or through an aperture, most when the gap is comparable to \(\lambda\). Single slit: minima at \(a\sin\theta=m\lambda\); the central maximum is twice as wide as the others.`,
          r`<strong>Diffraction grating:</strong> \(d\sin\theta=m\lambda\) with \(d\) the spacing between lines. More lines give sharper, better-separated maxima.`,
        ],
        formulas: [
          { n: "Refractive index", f: r`\(n=\dfrac cv\)`, w: "No unit." },
          { n: "Snell’s law", f: r`\(n_1\sin\theta_1=n_2\sin\theta_2\)`, w: "Angles measured from the normal." },
          { n: "Critical angle", f: r`\(\sin\theta_c=\dfrac{n_2}{n_1}\)`, w: "Only when n₁ > n₂." },
          { n: "Double-slit fringe spacing", f: r`\(\Delta x=\dfrac{\lambda D}{d}\)`, w: "Small angles only." },
          { n: "Diffraction grating", f: r`\(d\sin\theta=m\lambda\)`, w: "m is the order of the maximum." },
        ],
        examples: [
          { q: r`Light of wavelength \(600\ \text{nm}\) passes through slits \(0.25\ \text{mm}\) apart onto a screen \(2.0\ \text{m}\) away. Find the fringe spacing.`, a: r`\(\Delta x=\dfrac{(600\times10^{-9})(2.0)}{0.25\times10^{-3}}=4.8\ \text{mm}\).` },
          { q: r`Light enters water (\(n=1.33\)) from air at \(40^\circ\). Find the refracted angle.`, a: r`\(\sin\theta_2=\dfrac{\sin40^\circ}{1.33}=0.483\Rightarrow\theta_2=28.9^\circ\).` },
          { q: r`A grating has \(500\) lines per mm. Find the angle of the second-order maximum for \(550\ \text{nm}\) light.`, a: r`\(d=\dfrac1{500\,000}=2.0\times10^{-6}\ \text{m}\). \(\sin\theta=\dfrac{2(550\times10^{-9})}{2.0\times10^{-6}}=0.55\Rightarrow\theta=33.4^\circ\).` },
        ],
      },
      {
        id: "phys-14",
        summary: "Standing waves on strings and in pipes, harmonics, resonance and damping.",
        keypoints: [
          r`<strong>Standing (stationary) waves</strong> form from two identical waves travelling in opposite directions. Nodes (zero displacement) are half a wavelength apart; antinodes (maximum) lie between them.`,
          r`<strong>Harmonics on a string</strong> fixed at both ends: \(f_n=\dfrac{n v}{2L}\), \(n=1,2,3,\dots\); the fundamental \(f_1\) has one antinode and length \(L=\dfrac\lambda2\).`,
          r`<strong>Pipes:</strong> open at both ends gives \(f_n=\dfrac{nv}{2L}\) (all harmonics); closed at one end gives \(f_n=\dfrac{nv}{4L}\), \(n=1,3,5,\dots\) (odd harmonics only).`,
          "<strong>Resonance:</strong> a driven system responds most strongly when the driving frequency equals its natural frequency. The amplitude peak becomes sharper and taller as damping decreases.",
          "<strong>Damping:</strong> light damping reduces amplitude gradually; critical damping returns to equilibrium fastest without oscillating; heavy damping is slow and does not oscillate.",
        ],
        formulas: [
          { n: "String harmonics", f: r`\(f_n=\dfrac{nv}{2L}\)`, w: "Both ends fixed; n = 1, 2, 3…" },
          { n: "Closed pipe", f: r`\(f_n=\dfrac{nv}{4L},\ n=1,3,5\dots\)`, w: "One end closed." },
          { n: "Open pipe", f: r`\(f_n=\dfrac{nv}{2L}\)`, w: "Both ends open." },
        ],
        figures: [
          { title: "Standing waves on a string (first three harmonics)", cap: "Nodes (●) stay still; antinodes oscillate with maximum amplitude.",
            svg: F(320, 200,
              F.L(20, 50, 300, 50, "g w1 d") + F.L(20, 110, 300, 110, "g w1 d") + F.L(20, 170, 300, 170, "g w1 d") +
              F.P("M20 50 Q 70 10 160 50 T 300 50", "a w2") + F.P("M20 110 Q 45 70 80 110 T 160 110 T 240 110 T 300 110", "b w2") + F.P("M20 170 Q 35 140 56 170 T 110 170 T 190 170 T 240 170 T 300 170", "c w2") +
              F.C(160, 50, 3.5, "f b") + F.C(80, 110, 3.5, "f c") + F.C(160, 110, 3.5, "f c") + F.C(240, 110, 3.5, "f c") + F.T(14, 46, "n=1", "ts a") + F.T(14, 106, "n=2", "ts b") + F.T(14, 166, "n=3", "ts c"), "Standing wave patterns for the first three harmonics") },
        ],
        examples: [
          { q: r`A string of length \(0.80\ \text{m}\) has wave speed \(120\ \text{m s}^{-1}\) and is fixed at both ends. Find the first two harmonics.`, a: r`\(f_1=\dfrac{120}{1.6}=75\ \text{Hz}\); \(f_2=150\ \text{Hz}\).` },
          { q: r`A pipe closed at one end is \(0.34\ \text{m}\) long (\(v=340\ \text{m s}^{-1}\)). Find its fundamental frequency.`, a: r`\(f_1=\dfrac{340}{4(0.34)}=250\ \text{Hz}\).` },
        ],
      },
      {
        id: "phys-15",
        summary: "The Doppler effect for sound and light, and the sound equations including the frequency change for a moving source or observer.",
        keypoints: [
          "<strong>Doppler effect:</strong> the observed frequency changes when the source and observer move relative to each other. Approaching: higher frequency; receding: lower frequency. The wave speed in the medium is unchanged.",
          r`<strong>Sound from a moving source</strong> (observer at rest): \(f_o=f_s\dfrac{v}{v\mp v_s}\), with the minus sign when the source approaches.`,
          r`<strong>Moving observer</strong> (source at rest): \(f_o=f_s\dfrac{v\pm v_o}{v}\), plus when the observer approaches.`,
          r`<strong>Light</strong> from a receding source is shifted to longer wavelength (red shift): \(\dfrac{\Delta\lambda}{\lambda}\approx\dfrac vc\) for \(v\ll c\). Galaxies show red shift, evidence for an expanding universe.`,
        ],
        formulas: [
          { n: "Moving source", f: r`\(f_o=f_s\dfrac{v}{v\mp v_s}\)`, w: "Minus when approaching." },
          { n: "Moving observer", f: r`\(f_o=f_s\dfrac{v\pm v_o}{v}\)`, w: "Plus when approaching." },
          { n: "Light (low speed)", f: r`\(\dfrac{\Delta\lambda}{\lambda}=\dfrac vc\)`, w: "Red shift when receding." },
        ],
        examples: [
          { q: r`An ambulance siren (\(700\ \text{Hz}\)) moves towards a stationary observer at \(25\ \text{m s}^{-1}\). Find the observed frequency (\(v=340\ \text{m s}^{-1}\)).`, a: r`\(f_o=700\times\dfrac{340}{340-25}=756\ \text{Hz}\).` },
          { q: r`A galaxy’s spectral line at \(656\ \text{nm}\) is observed at \(661\ \text{nm}\). Estimate its recession speed.`, a: r`\(\dfrac{\Delta\lambda}{\lambda}=\dfrac{5}{656}=0.00762\Rightarrow v=0.00762c=2.3\times10^6\ \text{m s}^{-1}\).` },
        ],
      },
      {
        id: "phys-16",
        summary: "Newton’s law of gravitation, gravitational field strength, circular orbits, gravitational potential and escape speed.",
        keypoints: [
          r`<strong>Newton’s law:</strong> \(F=\dfrac{Gm_1m_2}{r^2}\), attractive, along the line joining the centres. \(G=6.67\times10^{-11}\ \text{N m}^2\text{kg}^{-2}\).`,
          r`<strong>Gravitational field strength</strong> \(g=\dfrac{F}{m}=\dfrac{GM}{r^2}\) (N kg⁻¹ = m s⁻²). Field lines point towards the mass; the field is radial and falls off as \(1/r^2\).`,
          r`<strong>Orbits:</strong> gravity supplies the centripetal force: \(\dfrac{GMm}{r^2}=\dfrac{mv^2}{r}\), so \(v=\sqrt{\dfrac{GM}r}\) and \(T^2=\dfrac{4\pi^2r^3}{GM}\) (Kepler’s third law).`,
          r`<strong>Potential</strong> \(V_g=-\dfrac{GM}{r}\) (zero at infinity; always negative for bound systems). Work to move mass between points is \(\Delta E_p=m\Delta V_g\). Geostationary satellites orbit once per 24 h above the equator.`,
          r`<strong>Escape speed:</strong> total energy zero: \(\tfrac12mv^2=\dfrac{GMm}{r}\Rightarrow v_\text{esc}=\sqrt{\dfrac{2GM}r}\).`,
        ],
        formulas: [
          { n: "Newton’s law of gravitation", f: r`\(F=\dfrac{Gm_1m_2}{r^2}\)`, w: "In the data booklet." },
          { n: "Field strength", f: r`\(g=\dfrac{GM}{r^2}\)`, w: "Radial." },
          { n: "Orbital speed and period", f: r`\(v=\sqrt{\dfrac{GM}r},\ \ T=2\pi\sqrt{\dfrac{r^3}{GM}}\)`, w: "Circular orbit." },
          { n: "Gravitational potential", f: r`\(V_g=-\dfrac{GM}r\)`, w: "Joule per kg." },
          { n: "Escape speed", f: r`\(v_\text{esc}=\sqrt{\dfrac{2GM}r}\)`, w: "Escape from the surface: r = R." },
        ],
        examples: [
          { q: r`Find the orbital speed of a satellite \(400\ \text{km}\) above Earth (\(M=5.97\times10^{24}\ \text{kg}\), \(R=6.37\times10^6\ \text{m}\)).`, a: r`\(r=6.77\times10^6\ \text{m}\). \(v=\sqrt{\dfrac{(6.67\times10^{-11})(5.97\times10^{24})}{6.77\times10^6}}=7.67\times10^3\ \text{m s}^{-1}\).` },
          { q: r`Find the escape speed from the Earth’s surface.`, a: r`\(v=\sqrt{\dfrac{2GM}{R}}=\sqrt{\dfrac{2(6.67\times10^{-11})(5.97\times10^{24})}{6.37\times10^6}}=1.12\times10^4\ \text{m s}^{-1}\).` },
        ],
      },
      {
        id: "phys-17",
        summary: "Coulomb’s law and electric fields, the magnetic field of currents, forces on charges and currents, and electric potential.",
        keypoints: [
          r`<strong>Coulomb’s law:</strong> \(F=\dfrac{kQ_1Q_2}{r^2}\), \(k=\dfrac1{4\pi\varepsilon_0}=8.99\times10^9\ \text{N m}^2\text{C}^{-2}\). Like charges repel, unlike attract.`,
          r`<strong>Electric field strength</strong> \(E=\dfrac FQ=\dfrac{kQ}{r^2}\) (N C⁻¹); between parallel plates \(E=\dfrac Vd\), uniform. Field lines point away from positive charge.`,
          r`<strong>Electric potential</strong> \(V=\dfrac{kQ}{r}\); the work to move charge \(W=q\Delta V\). Equipotentials are perpendicular to field lines.`,
          r`<strong>Magnetic field</strong> around a long straight wire \(B=\dfrac{\mu_0I}{2\pi r}\), \(\mu_0=4\pi\times10^{-7}\ \text{T m A}^{-1}\). Field direction from the right-hand grip rule.`,
          r`<strong>Force on a current</strong> \(F=BIL\sin\theta\) (Fleming’s left-hand rule); force on a moving charge \(F=qvB\sin\theta\).`,
        ],
        formulas: [
          { n: "Coulomb’s law", f: r`\(F=\dfrac{kQ_1Q_2}{r^2}\)`, w: "In the data booklet." },
          { n: "Electric field", f: r`\(E=\dfrac{kQ}{r^2},\ \ E=\dfrac Vd\)`, w: "Uniform between plates." },
          { n: "Electric potential", f: r`\(V=\dfrac{kQ}{r}\)`, w: "Scalar." },
          { n: "Magnetic field of a wire", f: r`\(B=\dfrac{\mu_0I}{2\pi r}\)`, w: "Long straight wire." },
          { n: "Magnetic force", f: r`\(F=BIL\sin\theta,\ \ F=qvB\sin\theta\)`, w: "Perpendicular: maximum." },
        ],
        examples: [
          { q: r`Two charges \(+2.0\ \mu\text{C}\) and \(-3.0\ \mu\text{C}\) are \(0.30\ \text{m}\) apart. Find the force between them.`, a: r`\(F=\dfrac{(8.99\times10^9)(2.0\times10^{-6})(3.0\times10^{-6})}{0.30^2}=0.60\ \text{N}\), attractive.` },
          { q: r`A wire carries \(5.0\ \text{A}\). Find the field \(0.020\ \text{m}\) away.`, a: r`\(B=\dfrac{(4\pi\times10^{-7})(5.0)}{2\pi(0.020)}=5.0\times10^{-5}\ \text{T}\).` },
        ],
      },
      {
        id: "phys-18",
        summary: "The motion of charged particles in electric and magnetic fields, velocity selectors and the force on a current-carrying conductor.",
        keypoints: [
          r`A charge \(q\) accelerated through p.d. \(V\) gains \(E_k=qV=\tfrac12mv^2\), so \(v=\sqrt{\dfrac{2qV}m}\).`,
          r`<strong>Uniform electric field</strong> (e.g. between plates): force \(F=qE\) parallel to the field, so the particle moves like a projectile: constant horizontal velocity, uniform acceleration \(a=\dfrac{qE}m\) sideways.`,
          r`<strong>Magnetic field</strong> (perpendicular to velocity): the force is perpendicular to velocity, so the particle moves in a circle of radius \(r=\dfrac{mv}{qB}\) and period \(T=\dfrac{2\pi m}{qB}\) (independent of speed).`,
          r`<strong>Velocity selector:</strong> with crossed fields, undeflected particles have \(v=\dfrac EB\). Used in mass spectrometers, which separate ions by \(r=\dfrac{mv}{qB}\).`,
          "<strong>Current-carrying conductor</strong> in a field: \\(F=BIL\\sin\\theta\\); the force is maximum when the conductor is perpendicular to B. Two parallel wires attract when currents are in the same direction.",
        ],
        formulas: [
          { n: "Speed after acceleration", f: r`\(v=\sqrt{\dfrac{2qV}m}\)`, w: "From the work–energy theorem." },
          { n: "Radius in a magnetic field", f: r`\(r=\dfrac{mv}{qB}\)`, w: "Circular path." },
          { n: "Velocity selector", f: r`\(v=\dfrac EB\)`, w: "Crossed fields." },
        ],
        examples: [
          { q: r`An electron is accelerated from rest through \(500\ \text{V}\). Find its speed (\(m=9.11\times10^{-31}\ \text{kg}\), \(e=1.60\times10^{-19}\ \text{C}\)).`, a: r`\(v=\sqrt{\dfrac{2(1.60\times10^{-19})(500)}{9.11\times10^{-31}}}=1.33\times10^7\ \text{m s}^{-1}\).` },
          { q: r`That electron enters a field of \(2.0\times10^{-3}\ \text{T}\) perpendicular to it. Find the radius of its path.`, a: r`\(r=\dfrac{(9.11\times10^{-31})(1.33\times10^7)}{(1.60\times10^{-19})(2.0\times10^{-3})}=3.8\times10^{-2}\ \text{m}\).` },
        ],
      },
      {
        id: "phys-19",
        summary: "Magnetic flux and flux linkage, Faraday’s and Lenz’s laws, electromagnetic induction and the AC generator.",
        keypoints: [
          r`<strong>Magnetic flux</strong> \(\Phi=BA\cos\theta\) (Wb = T m²), where \(\theta\) is the angle between B and the normal to the coil. Flux linkage \(N\Phi\) for \(N\) turns.`,
          r`<strong>Faraday’s law:</strong> induced emf \(\varepsilon=-N\dfrac{\Delta\Phi}{\Delta t}\): the emf is the rate of change of flux linkage. Changing flux, not flux itself, induces the emf.`,
          "<strong>Lenz’s law:</strong> the induced current flows in the direction that opposes the change producing it. This is the minus sign and reflects conservation of energy.",
          r`<strong>AC generator:</strong> a coil rotating at angular speed \(\omega\) in a field gives \(\varepsilon=NBA\omega\sin\omega t\); peak emf \(\varepsilon_0=NBA\omega\). Slip rings give alternating output.`,
          "<strong>Transformers</strong> (AC only): \\(\\dfrac{V_s}{V_p}=\\dfrac{N_s}{N_p}\\) for an ideal transformer, so \\(V_sI_s=V_pI_p\\); step-up raises voltage and lowers current, reducing power loss in transmission.",
        ],
        formulas: [
          { n: "Magnetic flux", f: r`\(\Phi=BA\cos\theta\)`, w: "θ measured from the normal." },
          { n: "Faraday’s law", f: r`\(\varepsilon=-N\dfrac{\Delta\Phi}{\Delta t}\)`, w: "Magnitude used in calculations." },
          { n: "AC generator emf", f: r`\(\varepsilon=NBA\omega\sin\omega t\)`, w: "Peak emf NBAω." },
          { n: "Transformer", f: r`\(\dfrac{V_s}{V_p}=\dfrac{N_s}{N_p}\)`, w: "Ideal transformer." },
        ],
        examples: [
          { q: r`A \(200\)-turn coil of area \(0.010\ \text{m}^2\) is in a field that changes from \(0.10\ \text{T}\) to \(0.30\ \text{T}\) in \(0.20\ \text{s}\), perpendicular to the coil. Find the induced emf.`, a: r`\(\dfrac{\Delta\Phi}{\Delta t}=\dfrac{(0.20)(0.010)}{0.20}=0.010\ \text{Wb s}^{-1}\). \(\varepsilon=200\times0.010=2.0\ \text{V}\).` },
          { q: r`A transformer has \(100\) primary turns and \(1000\) secondary turns, with \(230\ \text{V}\) input. Find the output voltage and the current in the \(50\ \Omega\) load.`, a: r`\(V_s=230\times10=2300\ \text{V}\); \(I_s=\dfrac{2300}{50}=46\ \text{A}\).` },
        ],
      },
      {
        id: "phys-20",
        summary: "Rutherford scattering, atomic spectra and energy levels, the Bohr model and the nuclear radius.",
        keypoints: [
          "<strong>Rutherford scattering:</strong> most alpha particles pass through gold foil, but a few are deflected through large angles. This showed that the atom is mostly empty space with a small, dense, positively charged nucleus.",
          r`<strong>Spectra:</strong> an atom emits or absorbs photons only with energies equal to differences between its energy levels: \(hf=E_2-E_1\). Emission gives bright lines; absorption gives dark lines at the same wavelengths.`,
          r`<strong>Bohr model:</strong> electrons occupy stable orbits with angular momentum \(mvr=n\dfrac h{2\pi}\). The energy levels of hydrogen are \(E_n=-\dfrac{13.6}{n^2}\ \text{eV}\).`,
          r`<strong>Nuclear radius:</strong> \(R=R_0A^{1/3}\), \(R_0\approx1.2\times10^{-15}\ \text{m}\). Nuclear density is roughly constant for all nuclei (independent of A).`,
          "<strong>Limits of Bohr’s model:</strong> it works well for hydrogen-like atoms but not for multi-electron atoms; quantum mechanics replaces fixed orbits with probability distributions.",
        ],
        formulas: [
          { n: "Photon energy and transitions", f: r`\(hf=\dfrac{hc}\lambda=E_2-E_1\)`, w: "Electronvolt: 1 eV = 1.60×10⁻¹⁹ J." },
          { n: "Hydrogen energy levels", f: r`\(E_n=-\dfrac{13.6}{n^2}\ \text{eV}\)`, w: "Bohr model." },
          { n: "Nuclear radius", f: r`\(R=R_0A^{1/3}\)`, w: "R₀ ≈ 1.2 fm." },
        ],
        examples: [
          { q: r`Find the wavelength of the photon emitted when an electron falls from \(n=3\) to \(n=2\) in hydrogen.`, a: r`\(\Delta E=13.6\left(\dfrac14-\dfrac19\right)=1.89\ \text{eV}=3.03\times10^{-19}\ \text{J}\). \(\lambda=\dfrac{hc}{\Delta E}=\dfrac{(6.63\times10^{-34})(3.00\times10^8)}{3.03\times10^{-19}}=656\ \text{nm}\).` },
          { q: r`Estimate the radius of a gold nucleus (\(A=197\)).`, a: r`\(R=(1.2\times10^{-15})(197)^{1/3}=7.0\times10^{-15}\ \text{m}\).` },
        ],
      },
      {
        id: "phys-21",
        summary: "The photoelectric effect, the particle nature of light, matter waves and the de Broglie wavelength, and Compton scattering.",
        keypoints: [
          r`<strong>Photoelectric effect:</strong> electrons are emitted only if \(hf\ge\phi\) (work function). Emission is instantaneous; the maximum kinetic energy depends on frequency, not intensity; intensity controls the number of electrons.`,
          r`<strong>Einstein’s equation:</strong> \(hf=\phi+E_{k,\max}\), with \(\phi=hf_0\) the threshold frequency. The stopping potential gives \(eV_s=E_{k,\max}\).`,
          r`<strong>Photons:</strong> \(E=hf\), \(p=\dfrac{h}{\lambda}\). Light shows wave–particle duality.`,
          r`<strong>de Broglie wavelength</strong> \(\lambda=\dfrac hp=\dfrac h{mv}\) for matter. Electron diffraction confirms wave behaviour.`,
          r`<strong>Compton scattering:</strong> X-rays scattered by electrons lose energy and increase in wavelength: \(\Delta\lambda=\dfrac h{m_ec}(1-\cos\theta)\). It supports the photon model because the photon carries momentum.`,
        ],
        formulas: [
          { n: "Einstein’s photoelectric equation", f: r`\(hf=\phi+E_{k,\max}\)`, w: "In the data booklet." },
          { n: "Threshold frequency", f: r`\(f_0=\dfrac{\phi}h\)`, w: "Below f₀ no emission." },
          { n: "de Broglie wavelength", f: r`\(\lambda=\dfrac hp\)`, w: "Momentum p = mv (non-relativistic)." },
          { n: "Compton shift", f: r`\(\Delta\lambda=\dfrac h{m_ec}(1-\cos\theta)\)`, w: "θ is the scattering angle." },
        ],
        examples: [
          { q: r`Light of wavelength \(250\ \text{nm}\) falls on a metal with work function \(2.0\ \text{eV}\). Find the maximum kinetic energy of the electrons.`, a: r`\(E_\text{photon}=\dfrac{1240}{250}=4.96\ \text{eV}\). \(E_{k,\max}=4.96-2.0=2.96\ \text{eV}\).` },
          { q: r`Find the de Broglie wavelength of an electron at \(2.0\times10^6\ \text{m s}^{-1}\).`, a: r`\(\lambda=\dfrac{6.63\times10^{-34}}{(9.11\times10^{-31})(2.0\times10^6)}=3.6\times10^{-10}\ \text{m}\).` },
        ],
      },
      {
        id: "phys-22",
        summary: "Types of radiation and their properties, half-life, the decay law, binding energy and mass defect.",
        keypoints: [
          r`<strong>Radiation:</strong> alpha (\({}^4_2\text{He}\), strongly ionising, stopped by paper); beta-minus (electron, moderately ionising, stopped by aluminium); gamma (EM wave, weakly ionising, needs thick lead or concrete).`,
          r`<strong>Decay equations</strong> conserve nucleon number and charge: \({}^{A}_{Z}\text{X}\to{}^{A-4}_{Z-2}\text{Y}+{}^4_2\alpha\); \({}^{A}_{Z}\text{X}\to{}^{A}_{Z+1}\text{Y}+{}^0_{-1}e+\bar\nu\).`,
          r`<strong>Half-life</strong> \(t_{1/2}\): time for half the nuclei to decay. Activity \(A=\lambda N\) (becquerel, decays per second); decay law \(N=N_0e^{-\lambda t}\), \(\lambda=\dfrac{\ln2}{t_{1/2}}\).`,
          r`<strong>Mass defect:</strong> the mass of a nucleus is less than the sum of its nucleons; \(\Delta m=\text{(sum of masses)}-m_\text{nucleus}\). Binding energy \(E_b=\Delta mc^2\); binding energy per nucleon peaks near iron-56.`,
          "<strong>Random and spontaneous:</strong> decay of one nucleus cannot be predicted, but the decay of a large sample follows an exponential law with a constant half-life.",
        ],
        formulas: [
          { n: "Decay law", f: r`\(N=N_0e^{-\lambda t}\)`, w: "Also for activity: A = A₀e^(−λt)." },
          { n: "Half-life", f: r`\(\lambda=\dfrac{\ln2}{t_{1/2}}\)`, w: "In the data booklet." },
          { n: "Mass–energy", f: r`\(E=\Delta mc^2\)`, w: "Binding energy." },
        ],
        diagrams: [
          { title: "Exponential decay against half-lives", x: [0, 4], y: [0, 1.05], xLabel: "t / t½", yLabel: "N / N₀",
            curves: [{ f: (x) => Math.pow(0.5, x), color: "a", label: "N = N₀(½)^(t/t½)" }], points: [{ at: [1, 0.5], label: "½", color: "r" }, { at: [2, 0.25], label: "¼", color: "r" }] },
        ],
        examples: [
          { q: r`A sample has activity \(800\ \text{Bq}\) and half-life \(5.0\) days. Find the activity after \(15\) days.`, a: r`Three half-lives: \(800\times\tfrac18=100\ \text{Bq}\).` },
          { q: r`A nucleus has mass defect \(0.0305\ \text{u}\). Find its binding energy in MeV (\(1\ \text{u}\) ≈ 931.5 MeV).`, a: r`\(E_b=0.0305\times931.5=28.4\ \text{MeV}\).` },
        ],
      },
      {
        id: "phys-23",
        summary: "Nuclear fission, chain reactions and critical mass, and the main components of a nuclear reactor.",
        keypoints: [
          "<strong>Fission:</strong> a heavy nucleus (e.g. uranium-235) absorbs a neutron, splits into two smaller nuclei, releases 2–3 neutrons and a large amount of energy (about 200 MeV per fission), because the products are more tightly bound.",
          "<strong>Chain reaction:</strong> released neutrons can cause further fissions. If on average exactly one neutron per fission causes another, the reaction is steady; if more, it grows exponentially.",
          "<strong>Critical mass:</strong> the minimum mass of fissile material for a self-sustaining chain reaction; it depends on size, shape and purity.",
          "<strong>Reactor components:</strong> fuel rods (enriched uranium); moderator (graphite or water) slows neutrons to make them more likely to cause fission; control rods (boron or cadmium) absorb neutrons to control the rate; coolant carries heat to the generator; shielding stops radiation.",
          "<strong>Safety and waste:</strong> fission products are radioactive with long half-lives; waste must be stored safely. Reactors produce no CO₂ in operation but have risks of accidents and waste management.",
        ],
        formulas: [
          { n: "Energy released", f: r`\(E=\Delta mc^2\)`, w: "Mass defect between reactants and products." },
        ],
        examples: [
          { q: "Explain why a moderator is needed in a thermal reactor using uranium-235.", a: "Fission neutrons are fast; slow (thermal) neutrons are much more likely to be absorbed by uranium-235 and cause fission. The moderator collides with fast neutrons and slows them down without absorbing many." },
        ],
      },
      {
        id: "phys-24",
        summary: "Nuclear fusion in stars, the Hertzsprung–Russell diagram and stellar evolution, and stellar parallax and distance.",
        keypoints: [
          r`<strong>Fusion</strong> joins light nuclei (e.g. hydrogen to helium in the Sun: \(4\,{}^1_1\text{H}\to{}^4_2\text{He}+\) energy). The mass lost is released as energy (\(E=\Delta mc^2\)). Fusion needs very high temperature and pressure to overcome electrostatic repulsion.`,
          "<strong>Stellar life cycle:</strong> stars form from gas clouds, fuse hydrogen on the main sequence, then swell into red giants; low-mass stars become white dwarfs, massive stars can explode as supernovae.",
          "<strong>HR diagram:</strong> plots luminosity against surface temperature (hot stars on the left). Most stars lie on the main sequence; giants are above it and white dwarfs below it.",
          r`<strong>Parallax:</strong> nearby stars appear to shift against distant background as the Earth orbits the Sun. Distance \(d\,(\text{pc})=\dfrac1{p\,(\text{arcsec})}\); one parsec is about \(3.26\) light years.`,
          r`Brightness and luminosity: \(b=\dfrac{L}{4\pi d^2}\). Comparing apparent brightness with luminosity from the HR diagram gives distance.`,
        ],
        formulas: [
          { n: "Distance from parallax", f: r`\(d=\dfrac1p\)`, w: "d in parsecs, p in arcseconds." },
          { n: "Mass–energy in fusion", f: r`\(E=\Delta mc^2\)`, w: "Mass lost in fusion." },
          { n: "Apparent brightness", f: r`\(b=\dfrac L{4\pi d^2}\)`, w: "Inverse-square law." },
        ],
        examples: [
          { q: r`A star has a parallax of \(0.25''\). Find its distance in parsecs and light years.`, a: r`\(d=\dfrac1{0.25}=4.0\ \text{pc}=4.0\times3.26=13\ \text{ly}\).` },
          { q: r`In fusion \(4\,{}^1_1\text{H}\to{}^4_2\text{He}\), the mass difference is \(0.0287\ \text{u}\). Find the energy released (\(1\ \text{u}=931.5\ \text{MeV}\)).`, a: r`\(\Delta E=0.0287\times931.5=26.7\ \text{MeV}\) per helium nucleus formed.` },
        ],
      },
    ],
    hide: [],
  });
})();
