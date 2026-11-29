/* Tiny SVG plotter for notes: function graphs (maths/chem) and line diagrams (economics).
   spec = { title, x:[min,max], y:[min,max], xLabel, yLabel, grid:true, origin:true,
            curves:[{ f: x => ..., color, dash, label, domain:[a,b] }],
            lines:[{ from:[x,y], to:[x,y], color, dash, label, labelAt:"end"|"start" }],
            points:[{ at:[x,y], label, color }], vlines:[{x, label, dash}], hlines:[{y, label, dash}],
            shade:{ from:a, to:b, color },
            areas:[{ pts:[[x,y],...], color, opacity, label, at:[x,y] }]        // shaded polygon (surpluses, deadweight loss, area under a graph)
            arrows:[{ from:[x,y], to:[x,y], color, label }]                      // shift arrows
            curves:[{ pts:[[x,y],...], smooth:true }]                            // a curve through given points (instead of f)
            points:[{ at:[x,y], label, guide:{ x:"Q*", y:"P*" } }]               // guide: dashed lines to the axes with labels
            ticks:true  (numbers on the axes) }  Colours are names: "a" (accent) "b" "c" "r" (red) "g" (gold) "muted". */
(function () {
  const IB = window.IB;
  const COL = { a: "var(--plot-a)", b: "var(--plot-b)", c: "var(--plot-c)", r: "var(--plot-r, #E03131)", g: "var(--plot-g, #E8A200)", muted: "var(--muted)" };
  const esc = (s) => String(s ?? "").replace(/[&<>"]/g, (c) => ({ "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;" })[c]);

  IB.plot = function (spec) {
    const W = 380, H = 260, P = 26, PR = 46;
    const [x0, x1] = spec.x || [-5, 5], [y0, y1] = spec.y || [-5, 5];
    const sx = (x) => P + ((x - x0) / (x1 - x0)) * (W - P - PR);
    const sy = (y) => H - P - ((y - y0) / (y1 - y0)) * (H - 2 * P);
    const inY = (y) => isFinite(y) && y >= y0 - (y1 - y0) && y <= y1 + (y1 - y0);
    let g = "";
    // grid
    if (spec.grid !== false) {
      const step = (a, b) => { const r = b - a; return r <= 12 ? 1 : r <= 30 ? 2 : r <= 60 ? 5 : 10; };
      const gx = step(x0, x1), gy = step(y0, y1);
      for (let x = Math.ceil(x0 / gx) * gx; x <= x1; x += gx) g += `<line x1="${sx(x)}" y1="${P}" x2="${sx(x)}" y2="${H - P}" class="pl-grid"/>`;
      for (let y = Math.ceil(y0 / gy) * gy; y <= y1; y += gy) g += `<line x1="${P}" y1="${sy(y)}" x2="${W - PR}" y2="${sy(y)}" class="pl-grid"/>`;
    }
    // shading between x values (e.g. inequality solution)
    if (spec.shade) g += `<rect x="${sx(spec.shade.from)}" y="${P}" width="${sx(spec.shade.to) - sx(spec.shade.from)}" height="${H - 2 * P}" fill="${COL[spec.shade.color] || COL.c}" opacity=".14"/>`;
    // shaded polygons
    (spec.areas || []).forEach((a) => {
      const pts = a.pts.map((p) => sx(p[0]).toFixed(1) + "," + sy(p[1]).toFixed(1)).join(" ");
      g += `<polygon points="${pts}" fill="${COL[a.color] || COL.a}" opacity="${a.opacity ?? 0.22}" stroke="none"/>`;
      if (a.label) {
        const at = a.at || [a.pts.reduce((t, p) => t + p[0], 0) / a.pts.length, a.pts.reduce((t, p) => t + p[1], 0) / a.pts.length];
        g += `<text x="${sx(at[0])}" y="${sy(at[1]) + 4}" class="pl-lab pl-area-lab" text-anchor="middle">${esc(a.label)}</text>`;
      }
    });
    // axes
    const ax = spec.origin === false ? x0 : Math.min(Math.max(0, x0), x1), ay = spec.origin === false ? y0 : Math.min(Math.max(0, y0), y1);
    g += `<line x1="${P}" y1="${sy(ay)}" x2="${W - PR + 10}" y2="${sy(ay)}" class="pl-axis" marker-end="url(#pl-arr)"/>`;
    g += `<line x1="${sx(ax)}" y1="${H - P}" x2="${sx(ax)}" y2="${P - 8}" class="pl-axis" marker-end="url(#pl-arr)"/>`;
    g += `<text x="${W - PR + 6}" y="${sy(ay) - 8}" class="pl-ax" text-anchor="end">${esc(spec.xLabel || "x")}</text>`;
    g += `<text x="${sx(ax) + 8}" y="${P - 6}" class="pl-ax">${esc(spec.yLabel || "y")}</text>`;
    if (spec.ticks) {
      const stp = (a, b) => { const r = b - a; return r <= 12 ? 1 : r <= 30 ? 2 : r <= 60 ? 5 : 10; };
      const tx = (spec.tickStep && spec.tickStep[0]) || stp(x0, x1), ty = (spec.tickStep && spec.tickStep[1]) || stp(y0, y1);
      const num = (v) => (Number.isInteger(v) ? String(v) : String(+v.toFixed(2)));
      for (let x = Math.ceil(x0 / tx) * tx; x <= x1 + 1e-9; x += tx) if (Math.abs(x) > 1e-9) g += `<text x="${sx(x)}" y="${sy(ay) + 12}" class="pl-ax pl-tick" text-anchor="middle">${num(x)}</text>`;
      for (let y = Math.ceil(y0 / ty) * ty; y <= y1 + 1e-9; y += ty) if (Math.abs(y) > 1e-9) g += `<text x="${sx(ax) - 4}" y="${sy(y) + 3.5}" class="pl-ax pl-tick" text-anchor="end">${num(y)}</text>`;
    }
    (spec.vlines || []).forEach((v) => {
      g += `<line x1="${sx(v.x)}" y1="${P}" x2="${sx(v.x)}" y2="${H - P}" class="pl-asym"/>`;
      if (v.label) g += `<text x="${sx(v.x) + 4}" y="${P + 12}" class="pl-lab">${esc(v.label)}</text>`;
    });
    (spec.hlines || []).forEach((h) => {
      g += `<line x1="${P}" y1="${sy(h.y)}" x2="${W - PR}" y2="${sy(h.y)}" class="pl-asym"/>`;
      if (h.label) g += `<text x="${W - PR - 2}" y="${sy(h.y) - 5}" class="pl-lab" text-anchor="end">${esc(h.label)}</text>`;
    });
    // curves
    (spec.curves || []).forEach((c, ci) => {
      const [a, b] = c.domain || [x0, x1];
      let d = "", pen = false;
      const N = 240;
      if (c.pts && c.pts.length > 1) {
        const P2 = c.pts.map((p) => [sx(p[0]), sy(p[1])]);
        d = "M" + P2[0][0].toFixed(1) + " " + P2[0][1].toFixed(1);
        for (let i = 0; i < P2.length - 1; i++) {
          if (c.smooth === false || P2.length === 2) { d += "L" + P2[i + 1][0].toFixed(1) + " " + P2[i + 1][1].toFixed(1); continue; }
          const p0 = P2[i - 1] || P2[i], p1 = P2[i], p2 = P2[i + 1], p3 = P2[i + 2] || P2[i + 1];
          const c1 = [p1[0] + (p2[0] - p0[0]) / 6, p1[1] + (p2[1] - p0[1]) / 6], c2 = [p2[0] - (p3[0] - p1[0]) / 6, p2[1] - (p3[1] - p1[1]) / 6];
          d += `C${c1[0].toFixed(1)} ${c1[1].toFixed(1)} ${c2[0].toFixed(1)} ${c2[1].toFixed(1)} ${p2[0].toFixed(1)} ${p2[1].toFixed(1)}`;
        }
        g += `<path d="${d}" fill="none" stroke="${COL[c.color] || COL.a}" stroke-width="2.4" ${c.dash ? 'stroke-dasharray="6 5"' : ""} class="pl-curve" style="--d:${ci * 0.25}s"/>`;
        if (c.label) {
          const at = c.labelAt || c.pts[c.pts.length - 1];
          g += `<text x="${sx(at[0]) + 4}" y="${sy(at[1]) - 6}" class="pl-lab" fill="${COL[c.color] || COL.a}">${esc(c.label)}</text>`;
        }
        return;
      }
      for (let i = 0; i <= N; i++) {
        const x = a + ((b - a) * i) / N;
        let y;
        try { y = c.f(x); } catch (e) { y = NaN; }
        if (!inY(y)) { pen = false; continue; }
        d += (pen ? "L" : "M") + sx(x).toFixed(1) + " " + sy(Math.max(y0 - (y1 - y0) * 0.2, Math.min(y1 + (y1 - y0) * 0.2, y))).toFixed(1);
        pen = true;
      }
      g += `<path d="${d}" fill="none" stroke="${COL[c.color] || COL.a}" stroke-width="2.4" ${c.dash ? 'stroke-dasharray="6 5"' : ""} class="pl-curve" style="--d:${ci * 0.25}s" clip-path="url(#pl-clip)"/>`;
      if (c.label) {
        const lx = c.labelX ?? (a + (b - a) * 0.85);
        let ly = c.f(lx);
        if (isFinite(ly)) g += `<text x="${sx(lx) + 4}" y="${Math.max(P + 10, Math.min(H - P - 4, sy(ly) - 6))}" class="pl-lab" fill="${COL[c.color] || COL.a}">${esc(c.label)}</text>`;
      }
    });
    (spec.lines || []).forEach((l, li) => {
      g += `<line x1="${sx(l.from[0])}" y1="${sy(l.from[1])}" x2="${sx(l.to[0])}" y2="${sy(l.to[1])}" stroke="${COL[l.color] || COL.a}" stroke-width="${l.dash ? 1.4 : 2.4}" ${l.dash ? 'stroke-dasharray="4 4"' : ""} class="${l.dash ? "" : "pl-curve"}" style="--d:${li * 0.15}s"/>`;
      if (l.label) {
        const at = l.labelAt === "start" ? l.from : l.to;
        g += `<text x="${sx(at[0]) + 5}" y="${sy(at[1]) + (l.labelAt === "start" ? 14 : -5)}" class="pl-lab" fill="${COL[l.color] || COL.a}">${esc(l.label)}</text>`;
      }
    });
    (spec.arrows || []).forEach((r) => {
      const key = COL[r.color] && r.color !== "muted" ? r.color : "t";
      g += `<line x1="${sx(r.from[0])}" y1="${sy(r.from[1])}" x2="${sx(r.to[0])}" y2="${sy(r.to[1])}" stroke="${COL[r.color] || "var(--text)"}" stroke-width="2" marker-end="url(#pl-arr-${key})"/>`;
      if (r.label) g += `<text x="${sx((r.from[0] + r.to[0]) / 2) + 6}" y="${sy((r.from[1] + r.to[1]) / 2) - 6}" class="pl-lab" fill="${COL[r.color] || "var(--text)"}">${esc(r.label)}</text>`;
    });
    (spec.points || []).forEach((p) => {
      if (p.guide) {
        if (p.guide.x !== undefined) { g += `<line x1="${sx(p.at[0])}" y1="${sy(p.at[1])}" x2="${sx(p.at[0])}" y2="${sy(ay)}" class="pl-asym"/>`; if (p.guide.x) g += `<text x="${sx(p.at[0])}" y="${sy(ay) + 13}" class="pl-lab" text-anchor="middle">${esc(p.guide.x)}</text>`; }
        if (p.guide.y !== undefined) { g += `<line x1="${sx(p.at[0])}" y1="${sy(p.at[1])}" x2="${sx(ax)}" y2="${sy(p.at[1])}" class="pl-asym"/>`; if (p.guide.y) g += `<text x="${sx(ax) - 4}" y="${sy(p.at[1]) + 4}" class="pl-lab" text-anchor="end">${esc(p.guide.y)}</text>`; }
      }
      g += `<circle cx="${sx(p.at[0])}" cy="${sy(p.at[1])}" r="4" fill="${COL[p.color] || COL.a}" class="pl-pt"/>`;
      if (p.label) g += `<text x="${sx(p.at[0]) + 6}" y="${sy(p.at[1]) - 7}" class="pl-lab pl-pt-lab">${esc(p.label)}</text>`;
    });
    (spec.texts || []).forEach((t) => (g += `<text x="${sx(t.at[0])}" y="${sy(t.at[1])}" class="pl-lab" ${t.anchor ? `text-anchor="${t.anchor}"` : ""}>${esc(t.text)}</text>`));
    return `<figure class="plot"><svg viewBox="0 0 ${W} ${H}" role="img" aria-label="${esc(spec.title || "graph")}">
      <defs><marker id="pl-arr" viewBox="0 0 10 10" refX="8" refY="5" markerWidth="7" markerHeight="7" orient="auto-start-reverse"><path d="M0 0L10 5L0 10z" fill="var(--text)"/></marker>
      ${[["t", "var(--text)"], ["a", COL.a], ["b", COL.b], ["c", COL.c], ["r", COL.r], ["g", COL.g]].map(([k, f]) => `<marker id="pl-arr-${k}" viewBox="0 0 10 10" refX="8" refY="5" markerWidth="7" markerHeight="7" orient="auto"><path d="M0 0L10 5L0 10z" fill="${f}"/></marker>`).join("")}
      <clipPath id="pl-clip"><rect x="${P}" y="${P - 4}" width="${W - P - PR}" height="${H - 2 * P + 8}"/></clipPath></defs>${g}</svg>
      ${spec.title ? `<figcaption>${spec.title}</figcaption>` : ""}</figure>`;
  };
})();
