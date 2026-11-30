/* kRevisionTown dashboard: subject-first navigation and lightweight account sync. */
IB.page = function () {
  const app = IB.qs("#app");
  const signedIn = !!(IB.cloud && IB.cloud.user);
  if (signedIn) IB.applyPrefs();
  const prefs = signedIn ? IB.getPrefs() : null;

  app.innerHTML = `
    <section class="home-heading">
      <div><h1>Choose a subject</h1><p class="muted">Open notes, review topics, or practise questions.</p></div>
      <button class="btn" id="editSubs">Choose subjects</button>
    </section>
    <div class="home-account ${signedIn ? "is-signed-in" : ""}">
      <span>${signedIn ? "Progress syncs to your account." : "Progress saves in this browser."}</span>
      ${signedIn ? "" : '<button type="button" class="text-btn" id="homeSignIn">Sign in to sync</button>'}
    </div>
    <div class="subject-toolbar">
      <label class="subject-search-wrap"><span class="sr-only">Search subjects</span><input id="subjectSearch" class="subject-search" type="search" placeholder="Search subjects…" autocomplete="off"></label>
      <span class="muted small" id="subjectCount"></span>
    </div>
    <section class="subject-grid subject-grid-clean" id="subjects" aria-label="Subjects"></section>
    <p class="muted small subject-empty" id="subjectEmpty" hidden>No subjects match that search.</p>`;

  IB.qs("#editSubs").onclick = () => IB.chooseSubjects();
  const signIn = IB.qs("#homeSignIn");
  if (signIn) signIn.onclick = () => IB.cloud.signIn();

  const grid = IB.qs("#subjects");
  const search = IB.qs("#subjectSearch");
  const count = IB.qs("#subjectCount");
  const empty = IB.qs("#subjectEmpty");
  const subjects = IB.subjectList();
  const selected = new Set(prefs ? prefs.subjects : []);
  const cards = subjects.map((s) => {
    const isSelected = selected.has(s.id);
    const topics = s.topics.length;
    const questions = IB.allQuestions(s.id).length;
    const card = IB.el(`<a class="card subject-card subject-card-main" href="notes.html?subject=${s.id}" data-subject="${s.id}" data-search="${IB.esc((s.baseName + " " + s.baseShort).toLowerCase())}" style="--c:${s.color}">
      <span class="subject-icon">${IB.subjectIcon(s.id, 26)}</span>
      <span class="subject-copy"><strong>${IB.esc(s.baseName)}</strong><span class="subject-meta">${IB.levelOf(s.id)} · ${topics} topics</span></span>
      <span class="subject-questions">${questions} questions</span>
      ${isSelected ? '<span class="subject-picked">Selected</span>' : ""}
      <span class="subject-open" aria-hidden="true">→</span>
    </a>`);
    grid.appendChild(card);
    return card;
  });
  function filterSubjects() {
    const q = search.value.trim().toLocaleLowerCase();
    let visible = 0;
    cards.forEach((card) => {
      const show = !q || card.dataset.search.includes(q);
      card.hidden = !show;
      if (show) visible++;
    });
    count.textContent = `${visible} subject${visible === 1 ? "" : "s"}`;
    empty.hidden = visible !== 0;
  }
  search.addEventListener("input", filterSubjects);
  filterSubjects();
};
