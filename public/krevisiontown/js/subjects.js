/* Subject and SL/HL picker, opened from the account menu. */
IB.chooseSubjects = function () {
  if (IB.qs("#subjModal")) return;
  const subs = IB.subjectList();
  const prefs = IB.getPrefs();
  const sel = new Set(prefs ? prefs.subjects : []);
  const lv = {};
  subs.forEach((s) => {
    lv[s.id] = (prefs && prefs.levels && prefs.levels[s.id]) || IB.levelOf(s.id);
    if (!s.levels.includes(lv[s.id])) lv[s.id] = s.levels[0];
  });
  const row = (s) => `<div class="pick-row" data-sid="${s.id}" style="--c:${s.color}">
    <label class="pick-main"><input type="checkbox" ${sel.has(s.id) ? "checked" : ""} aria-label="${IB.esc(s.baseName)}"><span class="sc-mono small">${IB.subjectIcon(s.id, 22)}</span><span class="pick-name">${IB.esc(s.baseName)}</span></label>
    ${IB.hasHL(s.id) ? `<div class="lvl-switch small" role="group" aria-label="${IB.esc(s.baseName)} level">${["SL", "HL"].map((x) => `<button type="button" data-pick-sid="${s.id}" data-pick-lv="${x}" class="${lv[s.id] === x ? "on" : ""}" aria-pressed="${lv[s.id] === x}">${x}</button>`).join("")}</div>` : `<span class="pill">${s.levels[0]} only</span>`}
  </div>`;
  const m = IB.el(`<div class="ib-modal" id="subjModal" role="dialog" aria-modal="true" aria-label="Choose subjects">
    <div class="ib-modal-box card">
      <h2 class="modal-heading">Choose subjects</h2>
      <p class="muted">Select the subjects you study and set SL or HL.</p>
      <div class="pick-list">${subs.map(row).join("")}</div>
      <div class="btn-row modal-actions"><button type="button" class="btn primary" id="saveSubs">Save</button><button type="button" class="btn" id="skipSubs">Cancel</button><span class="muted small" id="pickMsg"></span></div>
    </div></div>`);
  document.body.appendChild(m);
  const close = () => { m.remove(); document.removeEventListener("keydown", onKey); };
  const onKey = (e) => { if (e.key === "Escape") close(); };
  document.addEventListener("keydown", onKey);
  m.addEventListener("click", (e) => {
    if (e.target === m) return close();
    const b = e.target.closest("[data-pick-sid]");
    if (b) {
      lv[b.dataset.pickSid] = b.dataset.pickLv;
      IB.qsa(`[data-pick-sid="${b.dataset.pickSid}"]`, m).forEach((x) => {
        const on = x === b;
        x.classList.toggle("on", on);
        x.setAttribute("aria-pressed", String(on));
      });
    }
  });
  m.addEventListener("change", (e) => {
    const r = e.target.closest(".pick-row");
    if (!r || e.target.type !== "checkbox") return;
    if (e.target.checked) sel.add(r.dataset.sid); else sel.delete(r.dataset.sid);
    IB.qs("#pickMsg", m).textContent = "";
  });
  IB.qs("#skipSubs", m).onclick = close;
  IB.qs("#saveSubs", m).onclick = () => {
    if (!sel.size) { IB.qs("#pickMsg", m).textContent = "Choose at least one subject."; return; }
    const ids = IB.order.filter((id) => sel.has(id));
    IB.savePrefs(ids, lv);
    if (IB.cloud && IB.cloud.syncNow) IB.cloud.syncNow();
    close();
    IB.toast("Subjects saved.");
    IB.runPage();
  };
};
