// ============================================================================
// ChemStudy v3 — Application Logic
// Liquid Glass design: glass only on nav/control layer, no blur on body text.
// ============================================================================
const STORAGE_PROGRESS = 'chemstudy_v3_progress';
const STORAGE_ERRORS = 'chemstudy_v3_errors';
const STORAGE_FLASHCARDS = 'chemstudy_v3_flashcards';
const WEEKS_TOTAL = 12;

// Generated mock exams, assembled from the course's own question bank.
const MOCK_EXAMS = [
  { id: 'mock-foundations', title: 'Foundations Mock', part: 1, icon: 'fa-atom', minutes: 15, desc: 'Atoms, matter, elements and the language of chemistry.' },
  { id: 'mock-core', title: 'Core Chemistry Mock', part: 2, icon: 'fa-flask-vial', minutes: 20, desc: 'Bonding, moles, acids, bases, redox and organic basics.' },
  { id: 'mock-olympiad', title: 'Olympiad Extension Mock', part: 3, icon: 'fa-microscope', minutes: 20, desc: 'Equilibrium, thermo, kinetics, spectroscopy and beyond.' },
  { id: 'mock-mastery', title: 'Mastery Mock', part: 4, icon: 'fa-graduation-cap', minutes: 25, desc: 'The final stretch: advanced topics, synthesis and past-paper thinking.' },
  { id: 'mock-full', title: 'Full Olympiad Mock', part: 'all', icon: 'fa-dice', minutes: 30, desc: 'A mixed paper drawn from all 40 units — the full test.' },
];

const STATE = {
  progress: {},
  errors: [],
  currentUnit: null,
  currentMicro: null,
  currentQuiz: null,
  currentExam: null,
  flashcards: {},
  currentFlashcard: null,
  notifications: [],
  examFilter: 'all',
};

function loadState() {
  try { STATE.progress = JSON.parse(localStorage.getItem(STORAGE_PROGRESS) || '{}'); } catch (e) { STATE.progress = {}; }
  // Normalise older/partial saved progress so every unit has the expected shape.
  Object.keys(STATE.progress || {}).forEach(id => {
    const p = STATE.progress[id];
    if (!p || typeof p !== 'object') {
      STATE.progress[id] = { completed: false, best: 0, attempts: 0, micro: {} };
    } else {
      p.micro = p.micro || {};
      p.best = p.best || 0;
      p.attempts = p.attempts || 0;
      p.completed = !!p.completed;
    }
  });
  try { STATE.errors = JSON.parse(localStorage.getItem(STORAGE_ERRORS) || '[]'); } catch (e) { STATE.errors = []; }
  try {
    const stored = localStorage.getItem(STORAGE_FLASHCARDS);
    STATE.flashcards = stored ? JSON.parse(stored) : initFlashcards();
  } catch (e) { STATE.flashcards = initFlashcards(); }
  // Guard against partial/old flashcard data.
  Object.keys(STATE.flashcards || {}).forEach(id => {
    const folder = STATE.flashcards[id];
    if (!folder || typeof folder !== 'object' || !folder.decks) { delete STATE.flashcards[id]; return; }
    folder.name = folder.name || id;
    Object.keys(folder.decks).forEach(deckId => {
      const deck = folder.decks[deckId];
      if (!deck || !Array.isArray(deck.cards)) { delete folder.decks[deckId]; return; }
      deck.name = deck.name || deckId;
    });
  });
  try { STATE.notifications = JSON.parse(localStorage.getItem('chemstudy_v3_notifications') || '[]'); } catch (e) { STATE.notifications = []; }
}
function saveProgress() { try { localStorage.setItem(STORAGE_PROGRESS, JSON.stringify(STATE.progress)); } catch (e) {} }
function saveErrors() { try { localStorage.setItem(STORAGE_ERRORS, JSON.stringify(STATE.errors)); } catch (e) {} }
function saveFlashcards() { try { localStorage.setItem(STORAGE_FLASHCARDS, JSON.stringify(STATE.flashcards)); } catch (e) {} }
function saveNotifications() { try { localStorage.setItem('chemstudy_v3_notifications', JSON.stringify(STATE.notifications)); } catch (e) {} }

function ensureUnitProgress(unitId) {
  if (!STATE.progress[unitId]) {
    STATE.progress[unitId] = { completed: false, best: 0, attempts: 0, micro: {} };
  }
}
function markMicro(unitId, microId, done) {
  ensureUnitProgress(unitId);
  STATE.progress[unitId].micro[microId] = done;
  const unit = UNIT_MAP[unitId];
  const micros = unit.microLessons || [];
  const allDone = micros.every(m => STATE.progress[unitId].micro[m.id]);
  STATE.progress[unitId].completed = allDone;
  if (allDone && !STATE.progress[unitId].best) STATE.progress[unitId].best = 100;
  saveProgress();
}
function addError(qId, unit, stem) {
  STATE.errors = STATE.errors.filter(e => e.qId !== qId);
  STATE.errors.unshift({ qId, unit, stem, wrongAt: Date.now() });
  if (STATE.errors.length > 200) STATE.errors = STATE.errors.slice(0, 200);
  saveErrors();
}
function toast(message, type = 'info') {
  try {
    const el = document.createElement('div');
    el.className = `toast ${type}`;
    el.textContent = message;
    document.body.appendChild(el);
    requestAnimationFrame(() => el.classList.add('show'));
    setTimeout(() => {
      el.classList.remove('show');
      setTimeout(() => el.remove(), 300);
    }, 3000);
  } catch (e) {}
}
function notify(week, message, type = 'warning', silent = false) {
  STATE.notifications.push({ id: Date.now(), week, message, type, read: false, at: Date.now() });
  saveNotifications();
  if (!silent) toast(message, type);
}

function initFlashcards() {
  const f = {};
  f['folder-1'] = { name: 'Part 1 — Foundations', decks: {} };
  f['folder-1'].decks['deck-1-1'] = { name: 'Atoms & Atomic Structure', cards: [
    { front: 'What is an atom?', back: 'The smallest piece of an element that still behaves like that element.' },
    { front: 'Proton charge', back: '+1' },
    { front: 'Neutron charge', back: '0 (neutral)' },
    { front: 'Electron charge', back: '-1' },
    { front: 'Where are protons and neutrons located?', back: 'In the nucleus (center) of the atom.' },
    { front: 'Where do electrons move?', back: 'In shells around the nucleus.' },
  ]};
  f['folder-1'].decks['deck-1-2'] = { name: 'Matter & Changes', cards: [
    { front: 'What is matter?', back: 'Anything that has mass and takes up space (volume).' },
    { front: 'Physical change', back: 'A change that does not make a new substance (e.g., melting ice).' },
    { front: 'Chemical change', back: 'A change that makes new substances (e.g., burning wood).' },
    { front: 'Three states of matter', back: 'Solid, liquid, gas.' },
  ]};
  f['folder-1'].decks['deck-1-3'] = { name: 'Elements & Symbols', cards: [
    { front: 'Symbol for oxygen', back: 'O' },
    { front: 'Symbol for carbon', back: 'C' },
    { front: 'Symbol for hydrogen', back: 'H' },
    { front: 'Symbol for gold', back: 'Au (from Latin aurum)' },
  ]};

  f['folder-2'] = { name: 'Part 2 — Core Chemistry', decks: {} };
  f['folder-2'].decks['deck-2-1'] = { name: 'Bonding & Formulas', cards: [
    { front: 'What is a molecule?', back: 'Two or more atoms joined together.' },
    { front: 'What is a compound?', back: 'A molecule made of atoms from different elements.' },
    { front: 'Water formula', back: 'H₂O' },
    { front: 'Carbon dioxide formula', back: 'CO₂' },
    { front: 'Ionic bond', back: 'Electrons transferred between atoms (metal + non-metal).' },
    { front: 'Covalent bond', back: 'Electrons shared between atoms (non-metal + non-metal).' },
  ]};
  f['folder-2'].decks['deck-2-2'] = { name: 'Moles & Equations', cards: [
    { front: 'Avogadro constant', back: '6.02 × 10²³ particles per mole' },
    { front: 'Moles = mass ÷ ?', back: 'Molar mass (M)' },
    { front: 'Balancing equations', back: 'Same number of each atom on both sides.' },
    { front: 'Molar volume at 25°C, 100 kPa', back: '24.8 L/mol' },
  ]};
  f['folder-2'].decks['deck-2-3'] = { name: 'Acids & Bases', cards: [
    { front: 'pH formula', back: 'pH = −log[H⁺]' },
    { front: 'Neutralisation', back: 'Acid + base → salt + water' },
    { front: 'pH of neutral solution at 25°C', back: '7' },
    { front: 'Kw', back: '1.0 × 10⁻¹⁴ at 25°C' },
  ]};

  f['folder-3'] = { name: 'Part 3 — Olympiad Extension', decks: {} };
  f['folder-3'].decks['deck-3-1'] = { name: 'Rates & Equilibrium', cards: [
    { front: 'Dynamic equilibrium', back: 'Forward and reverse rates are equal; concentrations constant.' },
    { front: 'Catalyst effect', back: 'Speeds up reaction; not consumed; does not change equilibrium position.' },
    { front: 'Le Châtelier principle', back: 'System shifts to oppose a change in conditions.' },
  ]};
  f['folder-3'].decks['deck-3-2'] = { name: 'Thermochemistry & Electrochem', cards: [
    { front: 'ΔG = ΔH − TΔS', back: 'Negative ΔG = spontaneous' },
    { front: 'E°cell formula', back: 'E°cathode − E°anode' },
    { front: 'Oxidation', back: 'Loss of electrons (OIL RIG)' },
    { front: 'Reduction', back: 'Gain of electrons (OIL RIG)' },
  ]};
  f['folder-3'].decks['deck-3-3'] = { name: 'Organic & Spectroscopy', cards: [
    { front: 'DBE formula', back: '(2C + 2 − H) ÷ 2' },
    { front: 'C=O IR stretch', back: '~1700 cm⁻¹, sharp' },
    { front: 'n+1 rule', back: 'n neighbouring H → n+1 peaks in ¹H NMR' },
  ]};

  f['folder-4'] = { name: 'Part 4 — Mastery & Olympiad', decks: {} };
  f['folder-4'].decks['deck-4-1'] = { name: 'Past Paper Concepts', cards: [
    { front: 'NZChO Stage 1', back: '1-hour MC exam, mid-September, NCEA Level 2 Chemistry' },
    { front: 'Limiting reagent', back: 'Reactant that runs out first and limits product' },
    { front: 'Percentage yield', back: 'Actual ÷ theoretical × 100' },
  ]};
  return f;
}

// ============================================================================
// Navigation
// ============================================================================
window.app = {
  nav(view) {
    try {
      document.querySelectorAll('#app > section').forEach(s => s.classList.remove('active'));
      const target = document.getElementById('view-' + view);
      if (target) target.classList.add('active');
      document.querySelectorAll('.nav-link').forEach(a => {
        const dv = a.getAttribute('data-view');
        a.classList.toggle('active', dv === view);
      });
      this.updateChip();
      if (view === 'dashboard') this.renderDashboard();
      if (view === 'pathway') this.renderPathway();
      if (view === 'lessons') this.renderLessons();
      if (view === 'unit-detail') this.renderUnitDetail();
      if (view === 'mock') this.renderMockExams();
      if (view === 'cheat') this.renderCheatSheet();
      if (view === 'ptable') this.renderPeriodicTable();
      if (view === 'plan') this.renderStudyPlan();
      if (view === 'flashcards') this.renderFlashcards();
      if (view === 'notifications') this.renderNotifications();
      window.scrollTo(0, 0);
    } catch (e) {
      console.error('nav error:', e);
      toast('Something went wrong loading that page.', 'danger');
    }
  },

  updateChip() {
    try {
      const el = document.getElementById('progressChip');
      if (!el) return;
      const ids = UNITS.map(u => u.id);
      let total = 0, done = 0;
      ids.forEach(id => { total += 1; if (STATE.progress[id] && STATE.progress[id].completed) done += 1; });
      el.innerHTML = `<i class="fa-solid fa-circle-check"></i> ${total ? Math.round((done / total) * 100) : 0}%`;
    } catch (e) { console.error('updateChip error:', e); }
  },

  updateBell() {
    try {
      const unread = STATE.notifications.filter(n => !n.read).length;
      const notifBtn = document.getElementById('navNotifications');
      if (!notifBtn) return;
      notifBtn.innerHTML = `<i class="fa-solid fa-bell"></i>`;
      notifBtn.style.color = unread ? 'var(--danger)' : '';
      notifBtn.title = unread ? `${unread} unread notification${unread === 1 ? '' : 's'}` : 'Notifications';
    } catch (e) { console.error('updateBell error:', e); }
  },

  // ============================================================================
  // Dashboard
  // ============================================================================
  renderDashboard() {
    try {
      const units = UNITS.map(u => { const p = STATE.progress[u.id] || {}; return { u, p }; });
      const totalAttempts = units.reduce((s, x) => s + (x.p.attempts || 0), 0);
      const avgBest = units.reduce((s, x) => s + (x.p.best || 0), 0) / units.length;
      const completed = units.filter(x => x.p.completed).length;

      const elMastered = document.getElementById('statMastered');
      const elAvg = document.getElementById('statAvg');
      const elAttempts = document.getElementById('statAttempts');
      const elErrors = document.getElementById('statErrors');
      if (elMastered) this.animateCount(elMastered, completed);
      if (elAvg) this.animateCount(elAvg, Math.round(avgBest), '%');
      if (elAttempts) this.animateCount(elAttempts, totalAttempts);
      if (elErrors) this.animateCount(elErrors, STATE.errors.length);

      // Part radial rings
      const parts = {};
      units.forEach(({ u, p }) => { if (!parts[u.part]) parts[u.part] = []; parts[u.part].push(p.best || 0); });
      let ringsHtml = '';
      Object.entries(parts).forEach(([part, scores]) => {
        const avg = scores.reduce((a, b) => a + b, 0) / scores.length;
        const pct = Math.round(avg);
        // Circumference of the r=50 progress ring: 2 * PI * 50
        const circumference = 314.16;
        const offset = circumference - (circumference * pct) / 100;
        let color = '#64748b';
        if (part == 1) color = 'var(--part1)';
        if (part == 2) color = 'var(--part2)';
        if (part == 3) color = 'var(--part3)';
        if (part == 4) color = 'var(--part4)';
        ringsHtml += `
          <div class="ring-item">
            <svg class="ring-svg" viewBox="0 0 120 120">
              <circle class="bg" cx="60" cy="60" r="50"></circle>
              <circle class="ring" cx="60" cy="60" r="50" stroke="${color}" stroke-dasharray="314.16" stroke-dashoffset="${offset}"></circle>
            </svg>
            <div class="ring-val">${pct}%</div>
            <div class="ring-label">Part ${part} average</div>
          </div>`;
      });
      const elRings = document.getElementById('ringsWrap');
      if (elRings) elRings.innerHTML = ringsHtml;

      // Hex grid mastery
      const hexHtml = units.map(({ u, p }) => {
        const mastered = p.completed;
        return `<div class="hex ${mastered ? 'mastered' : ''}" onclick="app.openUnit(${u.id})">
          <div class="hex-num">${u.id}</div>
          <div class="hex-score">${p.best || 0}%</div>
          <div class="hex-label">${this.escapeHtml(u.short)}</div>
        </div>`;
      }).join('');
      const elHex = document.getElementById('hexGrid');
      if (elHex) elHex.innerHTML = hexHtml;

      // Weak topics
      const weakHtml = STATE.errors.slice().reverse().slice(0, 6).map(e => {
        const u = UNITS.find(x => x.id === e.unit);
        return `<div class="weak-item">
          <div>
            <div class="w-title">${this.escapeHtml(e.stem.slice(0, 60))}${e.stem.length > 60 ? '…' : ''}</div>
            <div class="w-note">Unit ${e.unit} · ${u ? this.escapeHtml(u.short) : ''}</div>
          </div>
          <i class="fa-solid fa-circle-exclamation"></i>
        </div>`;
      }).join('') || '<p style="font-size:0.9rem;color:var(--muted);text-align:center">No saved errors yet — mistakes you get wrong appear here automatically.</p>';
      const elWeak = document.getElementById('weakList');
      if (elWeak) elWeak.innerHTML = weakHtml;

      // Notifications on dashboard
      const recentNotifs = STATE.notifications.slice().reverse().slice(0, 3);
      const dashNotifHtml = recentNotifs.length
        ? recentNotifs.map(n => `<div style="display:flex;align-items:center;gap:var(--space-2);padding:var(--space-2) 0;border-bottom:1px solid var(--border-soft);font-size:0.85rem"><i class="fa-solid ${n.type === 'success' ? 'fa-circle-check' : 'fa-triangle-exclamation'}" style="color:${n.type === 'success' ? 'var(--part2)' : 'var(--warning)'}"></i><div style="flex:1">${this.escapeHtml(n.message)}</div></div>`).join('')
        : '<p style="font-size:0.875rem;color:var(--muted);text-align:center">No notifications yet.</p>';
      const elNotif = document.getElementById('dashNotifications');
      if (elNotif) elNotif.innerHTML = dashNotifHtml;

      this.updateBell();
    } catch (e) {
      console.error('renderDashboard error:', e);
      toast('Dashboard failed to load.', 'danger');
    }
  },

  // ============================================================================
  // Pathway
  // ============================================================================
  renderPathway() {
    try {
      const parts = {};
      UNITS.forEach(u => { if (!parts[u.part]) parts[u.part] = []; parts[u.part].push(u); });
      let html = '';
      Object.entries(parts).forEach(([part, us]) => {
        let color = '#64748b';
        if (part == 1) color = 'var(--part1)';
        if (part == 2) color = 'var(--part2)';
        if (part == 3) color = 'var(--part3)';
        if (part == 4) color = 'var(--part4)';
        const partNames = { '1': 'Foundations', '2': 'Core Chemistry', '3': 'Olympiad Extension', '4': 'Mastery & Olympiad' };
        html += `<div style="margin-bottom:var(--space-8)">
          <h2 style="display:flex;align-items:center;gap:var(--space-3);margin-bottom:var(--space-4);color:var(--ink);font-size:1.75rem">
            <i class="fa-solid fa-layer-group" style="color:${color}"></i> Part ${part} — ${partNames[part] || ''}
          </h2>
          <div class="pathway-units">`;
        us.forEach(u => {
          const p = STATE.progress[u.id] || { completed: false, best: 0, attempts: 0, micro: {} };
          const mastered = p.completed;
          const micros = (u.microLessons || []).map(m => {
            const done = !!((p.micro || {})[m.id]);
            const typeIcon = m.type === 'quiz' ? 'fa-circle-question' : m.type === 'practice' ? 'fa-pen' : 'fa-book';
            const typeColor = m.type === 'quiz' ? 'var(--part1)' : m.type === 'practice' ? 'var(--part3)' : 'var(--muted-2)';
            return `<div class="micro-item ${done ? 'done' : ''}" title="Open this micro-lesson" onclick="event.stopPropagation(); app.openMicro(${u.id}, '${m.id}')">
              <i class="fa-solid ${typeIcon}" style="color:${typeColor};font-size:0.9rem"></i>
              <span style="flex:1">${this.escapeHtml(m.title)}</span>
              <span class="micro-type ${m.type}">${m.type}</span>
              ${done ? '<i class="fa-solid fa-circle-check" style="color:var(--part2)"></i>' : '<i class="fa-solid fa-circle-play" style="color:var(--muted-2)"></i>'}
            </div>`;
          }).join('');
          const doneMicros = (u.microLessons || []).filter(m => !!((p.micro || {})[m.id])).length;
          const pct = micros.length ? Math.round((doneMicros / micros.length) * 100) : 0;
          html += `<div class="pathway-unit ${mastered ? 'done' : ''}" onclick="app.openUnit(${u.id})">
            <div class="pathway-unit-head">
              <div style="display:flex;align-items:center;gap:var(--space-3)">
                <div style="width:44px;height:44px;border-radius:12px;display:grid;place-items:center;font-size:1.25rem;background:var(--surface-2);color:${color};flex-shrink:0">
                  <i class="fa-solid ${u.icon}"></i>
                </div>
                <div>
                  <div style="font-weight:700;color:var(--ink)">Unit ${u.id} · ${this.escapeHtml(u.short)}</div>
                  <div style="font-size:0.8rem;color:var(--muted)">${this.escapeHtml(u.title)}</div>
                </div>
              </div>
              <div class="pathway-status ${mastered ? 'done' : 'pending'}">${mastered ? 'Mastered' : doneMicros + '/' + micros.length}</div>
            </div>
            <div style="font-size:0.85rem;color:var(--ink-2);margin-bottom:var(--space-3)">${this.escapeHtml(u.summary.slice(0, 120))}…</div>
            <div class="pathway-micro">${micros}</div>
            <div style="margin-top:auto;font-size:0.78rem;color:var(--muted)">${pct}% complete</div>
          </div>`;
        });
        html += `</div></div>`;
      });
      const el = document.getElementById('pathwayParts');
      if (el) el.innerHTML = html;
    } catch (e) {
      console.error('renderPathway error:', e);
      toast('Pathway failed to load.', 'danger');
    }
  },

  // ============================================================================
  // Lessons
  // ============================================================================
  renderLessons() {
    try {
      const filterHtml = `<button class="filter-chip active" data-filter="all" onclick="app.filterLessons('all', this)">All Units</button>
        ${[1,2,3,4].map(p => `<button class="filter-chip" data-filter="${p}" onclick="app.filterLessons(${p}, this)">Part ${p}</button>`).join('')}`;
      const elFilters = document.getElementById('lessonFilters');
      if (elFilters) elFilters.innerHTML = filterHtml;
      this.renderLessonCards(UNITS);
    } catch (e) {
      console.error('renderLessons error:', e);
      toast('Lessons failed to load.', 'danger');
    }
  },

  filterLessons(part, btn) {
    try {
      document.querySelectorAll('#lessonFilters .filter-chip').forEach(b => b.classList.remove('active'));
      if (btn) btn.classList.add('active');
      const filtered = part == 'all' ? UNITS : UNITS.filter(u => u.part == part);
      this.renderLessonCards(filtered);
    } catch (e) { console.error('filterLessons error:', e); }
  },

  renderLessonCards(units) {
    try {
      const html = units.map(u => {
        const p = STATE.progress[u.id] || {};
        const mastered = p.completed;
        const doneMicros = (u.microLessons || []).filter(m => !!((p.micro || {})[m.id])).length;
        const pct = (u.microLessons || []).length ? Math.round((doneMicros / (u.microLessons || []).length) * 100) : 0;
        const qTypes = this.getUnitQuestionTypes(u.id);
        return `<div class="lesson-card" onclick="app.openUnit(${u.id})">
          <div class="lesson-part part${u.part}">Part ${u.part} · Unit ${u.id}</div>
          <h3>${this.escapeHtml(u.short)}</h3>
          <p>${this.escapeHtml(u.title)}</p>
          <div class="questions-intro">
            <h4 style="margin:0 0 var(--space-2);font-size:0.9rem;color:var(--ink)">Practise questions</h4>
            <div class="question-types">
              ${qTypes.map(t => `<span class="q-type-chip ${t}">${this.qTypeLabel(t)}</span>`).join('')}
            </div>
          </div>
          <div class="lesson-meta">
            <span><i class="fa-solid fa-circle-play"></i> ${u.videos.length} videos</span>
            <span><i class="fa-solid ${mastered ? 'check-circle' : 'micro'}"></i> ${mastered ? 'Mastered' : doneMicros + '/' + (u.microLessons||[]).length}</span>
            <span style="margin-left:auto">${pct}%</span>
          </div>
        </div>`;
      }).join('');
      const el = document.getElementById('lessonGrid');
      if (el) el.innerHTML = html;
    } catch (e) {
      console.error('renderLessonCards error:', e);
      toast('Lesson cards failed to load.', 'danger');
    }
  },

  qTypeLabel(t) {
    const labels = { mcq: 'Multiple choice', fill: 'Fill in blank', tf: 'True/False', numeric: 'Numeric', match: 'Match', order: 'Order', categorize: 'Categorize', short: 'Short answer' };
    return labels[t] || t;
  },

  getUnitQuestionTypes(unitId) {
    const base = ['mcq', 'fill', 'tf'];
    if (unitId >= 16) base.push('numeric');
    if (unitId >= 13) base.push('match');
    if (unitId >= 21) base.push('order');
    if (unitId >= 18) base.push('categorize');
    if (unitId >= 10) base.push('short');
    return base;
  },

  openUnit(unitId) {
    STATE.currentUnit = unitId;
    STATE.currentMicro = null;
    this.nav('unit-detail');
  },

  openMicro(unitId, microId) {
    STATE.currentUnit = unitId;
    STATE.currentMicro = microId;
    this.nav('unit-detail');
    const focus = document.getElementById('microFocus');
    if (focus) focus.scrollIntoView({ behavior: 'smooth', block: 'center' });
  },

  renderUnitDetail() {
    try {
      if (!STATE.currentUnit || !UNIT_MAP[STATE.currentUnit]) {
        // Fallback: show dashboard if no unit selected
        this.nav('dashboard');
        return;
      }
      const u = UNIT_MAP[STATE.currentUnit];
      const p = STATE.progress[u.id] || {};
      const mastered = p.completed;
      const color = u.part == 1 ? 'var(--part1)' : u.part == 2 ? 'var(--part2)' : u.part == 3 ? 'var(--part3)' : 'var(--part4)';
      const doneMicros = (u.microLessons || []).filter(m => !!((p.micro || {})[m.id])).length;
      const pct = (u.microLessons || []).length ? Math.round((doneMicros / (u.microLessons || []).length) * 100) : 0;
      const qTypes = this.getUnitQuestionTypes(u.id);

      let html = `
        <div class="unit-head">
          <div>
            <div style="font-size:0.8rem;font-weight:700;text-transform:uppercase;letter-spacing:0.05em;color:${color}">Part ${u.part} · Unit ${u.id}</div>
            <h2>${this.escapeHtml(u.title)}</h2>
            <div class="unit-meta"><i class="fa-solid ${u.icon}"></i> ${mastered ? '✓ Mastered' : pct + '% complete'}</div>
          </div>
          <div style="display:flex;gap:var(--space-3)">
            <button class="btn btn-primary" onclick="app.startUnitQuiz(${u.id})">${mastered ? 'Re-practise' : 'Practise'} <i class="fa-solid fa-pen"></i></button>
            <button class="btn btn-outline btn-small" onclick="app.openFlashcardsForUnit(${u.id})"><i class="fa-solid fa-clone"></i> Flashcards</button>
          </div>
        </div>

        ${this.currentMicroHtml(u, p)}

        <div class="unit-section">
          <h3><i class="fa-solid fa-lightbulb"></i> What This Unit Is About</h3>
          <p style="line-height:1.7">${this.escapeHtml(u.summary)}</p>
          ${u.babyExplanation ? `<div style="background:var(--surface-2);border:1px solid var(--border);border-radius:var(--lg-radius-sm);padding:var(--space-4);margin-top:var(--space-3);font-size:0.9rem;color:var(--ink-2)"><i class="fa-solid fa-child"></i> <strong>In simple words:</strong> ${this.escapeHtml(u.babyExplanation)}</div>` : ''}
        </div>

        <div class="unit-section">
          <h3><i class="fa-solid fa-star"></i> Key Ideas</h3>
          ${(u.keyIdeas || []).map(k => `<div class="key-idea"><i class="fa-solid fa-check"></i>${this.escapeHtml(k)}</div>`).join('')}
        </div>`;

      if (u.watchOuts && u.watchOuts.length) {
        html += `<div class="unit-section">
          <h3><i class="fa-solid fa-triangle-exclamation"></i> Watch Out</h3>
          ${u.watchOuts.map(w => `<div class="watch-out"><i class="fa-solid fa-triangle-exclamation"></i>${this.escapeHtml(w)}</div>`).join('')}
        </div>`;
      }

      if (u.formulas && u.formulas.length) {
        html += `<div class="unit-section">
          <h3><i class="fa-solid fa-superscript"></i> Key Formulas</h3>
          ${u.formulas.map(f => `<div style="display:flex;justify-content:space-between;align-items:center;padding:12px 16px;border:1px solid var(--border-soft);border-radius:var(--lg-radius-sm);margin-bottom:var(--space-2);background:#fbfdff"><span style="font-size:0.9rem;color:var(--muted)">${this.escapeHtml(f.label)}</span><span class="formula">${f.eq}</span></div>`).join('')}
        </div>`;
      }

      // Micro-lessons
      html += `<div class="unit-section">
        <h3><i class="fa-solid fa-book-open"></i> Micro-Lessons (step by step)</h3>
        <div style="margin-bottom:var(--space-4);font-size:0.85rem;color:var(--muted)">${pct}% of micro-lessons complete</div>
        <div style="display:flex;flex-direction:column;gap:var(--space-2)">
          ${(u.microLessons || []).map(m => {
            const done = !!((p.micro || {})[m.id]);
            const typeIcon = m.type === 'quiz' ? 'fa-circle-question' : m.type === 'practice' ? 'fa-pen' : 'fa-book';
            const typeColor = m.type === 'quiz' ? 'var(--part1)' : m.type === 'practice' ? 'var(--part3)' : 'var(--muted-2)';
            return `<div class="micro-item ${done ? 'done' : ''}" onclick="app.markMicroDone(${u.id}, '${m.id}', ${!done})" style="cursor:pointer">
              <i class="fa-solid ${typeIcon}" style="color:${typeColor};font-size:0.9rem"></i>
              <span style="flex:1">${this.escapeHtml(m.title)}</span>
              <span class="micro-type ${m.type}">${m.type}</span>
              ${done ? '<i class="fa-solid fa-circle-check" style="color:var(--part2)"></i>' : '<i class="fa-solid fa-circle" style="color:var(--muted-2)"></i>'}
            </div>`;
          }).join('')}
        </div>
      </div>`;

      // Practice questions
      html += `<div class="unit-section">
        <h3><i class="fa-solid fa-circle-question"></i> Practise Questions</h3>
        <p style="font-size:0.875rem;color:var(--muted);margin-bottom:var(--space-3)">${qTypes.length} question styles available: ${qTypes.map(t => this.qTypeLabel(t)).join(', ')}.</p>
        <div style="display:flex;gap:var(--space-2);flex-wrap:wrap">
          ${qTypes.map(t => `<button class="q-type-chip ${t}" onclick="app.startUnitQuizType(${u.id}, '${t}')" style="cursor:pointer">${this.qTypeLabel(t)}</button>`).join('')}
        </div>
      </div>`;

      // Videos
      html += `<div class="unit-section">
        <h3><i class="fa-solid fa-circle-play"></i> Video Lessons</h3>
        <div class="video-grid">
          ${u.videos.map(v => `
            <div class="video-card">
              <iframe src="https://www.youtube-nocookie.com/embed/${v.id}?rel=0" title="${this.escapeHtml(v.title)}" allowfullscreen></iframe>
              <div class="v-info">
                <div class="v-title">${this.escapeHtml(v.title)}</div>
                <div class="v-channel">${this.escapeHtml(v.channel)} · ${v.duration}</div>
              </div>
              <div class="v-meta"><span><i class="fa-solid fa-clock"></i> ${v.duration}</span><span>Unit ${u.id}</span></div>
            </div>
          `).join('')}
        </div>
      </div>`;

      const elTitle = document.getElementById('unitDetailTitle');
      const elBody = document.getElementById('unitDetailBody');
      if (elTitle) elTitle.textContent = `Unit ${u.id} · ${u.short}`;
      if (elBody) elBody.innerHTML = html;
    } catch (e) {
      console.error('renderUnitDetail error:', e);
      toast('Unit detail failed to load.', 'danger');
    }
  },

  currentMicroHtml(u, p) {
    if (!STATE.currentMicro) return '';
    const m = (u.microLessons || []).find(x => x.id === STATE.currentMicro);
    if (!m) return '';
    const done = !!(p.micro && p.micro[m.id]);
    const typeIcon = m.type === 'quiz' ? 'fa-circle-question' : m.type === 'practice' ? 'fa-pen' : 'fa-book-open';
    return `<div class="micro-focus" id="microFocus">
      <div class="micro-focus-head">
        <span class="micro-focus-kicker"><i class="fa-solid ${typeIcon}"></i> Micro-lesson focus</span>
        <span class="micro-type ${m.type}">${m.type}</span>
      </div>
      <h3>${this.escapeHtml(m.title)}</h3>
      <p>Work through this step, then mark it complete. Completing every micro-lesson masters the unit.</p>
      <div class="micro-focus-actions">
        <button class="btn ${done ? 'btn-outline' : 'btn-primary'} btn-small" onclick="app.markMicroDone(${u.id}, '${m.id}', ${!done})">
          <i class="fa-solid ${done ? 'fa-rotate-left' : 'fa-check'}"></i> ${done ? 'Mark as not done' : 'Mark as done'}
        </button>
        <button class="btn-ghost btn-small" onclick="app.openUnitQuizForMicro(${u.id}, '${m.type}')">
          <i class="fa-solid fa-pen"></i> Practise this
        </button>
      </div>
    </div>`;
  },

  openUnitQuizForMicro(unitId, type) {
    const supported = ['mcq', 'fill', 'tf', 'numeric', 'match', 'order', 'categorize', 'short'];
    this.startUnitQuizType(unitId, supported.includes(type) ? type : 'mcq');
  },

  markMicroDone(unitId, microId, done) {
    try {
      markMicro(unitId, microId, done);
      this.renderUnitDetail();
      this.updateChip();
      const p = STATE.progress[unitId];
      if (done && p.completed) {
        toast(`Unit ${unitId} mastered! 🎉`, 'success');
      }
    } catch (e) { console.error('markMicroDone error:', e); }
  },

  openFlashcardsForUnit(unitId) {
    try {
      const u = UNIT_MAP[unitId];
      const partFolder = 'folder-' + u.part;
      const folder = STATE.flashcards[partFolder];
      if (!folder) { toast('No flashcards for this unit yet.'); return; }
      const firstDeck = Object.keys(folder.decks)[0];
      if (firstDeck) {
        STATE.currentFlashcard = { folderId: partFolder, deckId: firstDeck, cardIdx: 0, flipped: false };
        this.nav('flashcards');
      } else {
        toast('No flashcard decks available.');
      }
    } catch (e) { console.error('openFlashcardsForUnit error:', e); }
  },

  // ============================================================================
  // Quiz Engine — MCQ, fill, TF, numeric, match, order, categorize, short
  // ============================================================================
  startUnitQuiz(unitId) {
    this.startUnitQuizType(unitId, 'mcq');
  },

  startUnitQuizType(unitId, qType) {
    try {
      const questions = this.generateQuestions(unitId, qType);
      if (!questions.length) {
        toast('No questions available for this type yet.');
        return;
      }
      STATE.currentQuiz = {
        unitId, qType, questions,
        currentIdx: 0, answers: [], score: 0,
        startTime: Date.now()
      };
      this.nav('unit-detail');
      this.renderQuiz();
    } catch (e) {
      console.error('startUnitQuizType error:', e);
      toast('Quiz failed to start.', 'danger');
    }
  },

  // Fisher–Yates shuffle (returns a copy)
  shuffleList(list) {
    const a = (list || []).slice();
    for (let i = a.length - 1; i > 0; i--) {
      const j = Math.floor(Math.random() * (i + 1));
      [a[i], a[j]] = [a[j], a[i]];
    }
    return a;
  },

  // Build plausible wrong options from other units' real content.
  distractors(correct, pool, n = 3) {
    const seen = new Set([String(correct || '').trim().toLowerCase()]);
    const out = [];
    for (const raw of this.shuffleList(pool)) {
      const t = String(raw == null ? '' : raw).trim();
      if (!t || seen.has(t.toLowerCase())) continue;
      seen.add(t.toLowerCase());
      out.push(t);
      if (out.length === n) break;
    }
    let i = 1;
    while (out.length < n) out.push(`None of the above (${i++})`);
    return out;
  },

  mcq(id, stem, correct, wrongOptions, explanation) {
    return { id, type: 'mcq', stem, options: [correct, ...wrongOptions].slice(0, 4), answer: 0, explanation };
  },

  generateQuestions(unitId, qType) {
    const u = UNIT_MAP[unitId];
    const qs = [];
    const baseId = `q${unitId}-${qType}-`;
    const others = UNITS.filter(x => x.id !== unitId);
    const norm = t => String(t || '').trim().toLowerCase();
    const own = {
      ideas: (u.keyIdeas || []).map(norm),
      watches: (u.watchOuts || []).map(norm),
      formulas: (u.formulas || []).map(f => norm(`${f.label} ${f.eq}`)),
    };
    const otherTitles = others.map(x => x.title);
    const otherIdeas = others.flatMap(x => x.keyIdeas || []).filter(t => !own.ideas.includes(norm(t)));
    const otherWatches = others.flatMap(x => x.watchOuts || []).filter(t => !own.watches.includes(norm(t)));
    const otherFormulas = others.flatMap(x => (x.formulas || []).map(f => `${f.label} → ${f.eq}`));

    if (qType === 'mcq') {
      qs.push(this.mcq(baseId + '1', `What is the main focus of Unit ${unitId}?`, u.title, this.distractors(u.title, otherTitles), u.summary.slice(0, 160)));
      if (u.keyIdeas && u.keyIdeas[0]) {
        const k = u.keyIdeas[0];
        qs.push(this.mcq(baseId + '2', 'Which of these is a key idea in this unit?', k, this.distractors(k, otherIdeas), k));
      }
      if (u.watchOuts && u.watchOuts[0]) {
        const w = u.watchOuts[0];
        qs.push(this.mcq(baseId + '3', 'What should you watch out for in this unit?', w, this.distractors(w, [...otherWatches, ...otherIdeas]), w));
      }
      if (u.formulas && u.formulas[0]) {
        const f = u.formulas[0];
        const correct = `${f.label} → ${f.eq}`;
        qs.push(this.mcq(baseId + '4', 'Which formula pair belongs to this unit?', correct, this.distractors(correct, otherFormulas), correct));
      }
      if (u.keyIdeas && u.keyIdeas.length >= 3) {
        const good = this.shuffleList(u.keyIdeas).slice(0, 3);
        const bad = this.distractors('', otherIdeas, 1)[0];
        const options = [...good, bad];
        qs.push({ id: baseId + '5', type: 'mcq', stem: `Which of these is NOT a key idea in Unit ${unitId}?`, options, answer: options.indexOf(bad), explanation: `"${bad}" comes from a different unit.` });
      }
    }
    if (qType === 'fill') {
      if (u.keyIdeas && u.keyIdeas[0]) {
        const words = u.keyIdeas[0].trim().split(/\s+/);
        const last = words.pop();
        qs.push({ id: baseId + 'f1', type: 'fill', stem: `Complete this key idea: ${words.join(' ')} ____`, answer: last, explanation: u.keyIdeas[0] });
      }
      if (u.formulas && u.formulas[0]) qs.push({ id: baseId + 'f2', type: 'fill', stem: `The formula for ${u.formulas[0].label} is:`, answer: u.formulas[0].eq, explanation: u.formulas[0].eq });
    }
    if (qType === 'tf') {
      const wrongPart = this.shuffleList([1, 2, 3, 4].filter(p => p !== u.part))[0];
      qs.push({ id: baseId + 't1', type: 'tf', stem: `Unit ${unitId} is in Part ${u.part} of the course.`, answer: true, explanation: `Yes — Unit ${unitId} sits in Part ${u.part}.` });
      qs.push({ id: baseId + 't2', type: 'tf', stem: `Unit ${unitId} is in Part ${wrongPart} of the course.`, answer: false, explanation: `It is in Part ${u.part}, not Part ${wrongPart}.` });
    }
    if (qType === 'numeric') {
      const microCount = (u.microLessons || []).length;
      const partCount = UNITS.filter(x => x.part === u.part).length;
      qs.push({ id: baseId + 'n1', type: 'numeric', stem: 'How many micro-lessons are in this unit?', answer: String(microCount), explanation: `${microCount} micro-lessons.` });
      qs.push({ id: baseId + 'n2', type: 'numeric', stem: `How many units are in Part ${u.part} of the course?`, answer: String(partCount), explanation: `Part ${u.part} has ${partCount} units.` });
    }
    if (qType === 'match') {
      const pairs = (u.formulas || []).slice(0, 3).map(f => ({ left: f.label, right: f.eq }));
      if (pairs.length >= 2) {
        qs.push({ id: baseId + 'm1', type: 'match', stem: 'Match each formula name to its expression', pairs });
      } else if (u.keyIdeas && u.keyIdeas.length >= 2) {
        qs.push({ id: baseId + 'm1', type: 'match', stem: 'Match each concept to its meaning', pairs: u.keyIdeas.slice(0, 3).map((k, i) => ({ left: `Key idea ${i + 1}`, right: k })) });
      }
    }
    if (qType === 'order' && u.microLessons && u.microLessons.length >= 3) {
      const titles = u.microLessons.slice(0, 4).map(m => m.title);
      const shuffled = this.shuffleList(titles);
      const expected = titles.map(t => shuffled.indexOf(t) + 1).join(',');
      qs.push({ id: baseId + 'o1', type: 'order', stem: 'Type the numbers in the order these micro-lessons should be studied', items: shuffled, expected });
    }
    if (qType === 'categorize') {
      qs.push({ id: baseId + 'c1', type: 'categorize', stem: 'Categorize these items', buckets: ['Key idea', 'Watch out', 'Formula'], items: [
        { text: (u.keyIdeas && u.keyIdeas[0]) || 'Sample key idea', cat: 'Key idea' },
        { text: (u.watchOuts && u.watchOuts[0]) || 'Sample watch out', cat: 'Watch out' },
        { text: (u.formulas && u.formulas[0]) ? u.formulas[0].label : 'Sample formula', cat: 'Formula' },
      ] });
    }
    if (qType === 'short') {
      qs.push({ id: baseId + 's1', type: 'short', stem: `In your own words, what is "${u.short}" about?`, rubric: 'Should mention the unit title and at least one key concept.', answer: u.title });
    }

    qs.forEach(q => {
      q.unitId = unitId;
      // Shuffle MCQ options so the correct answer isn't always first.
      if (q.type === 'mcq' && q.options) {
        const correct = q.options[q.answer];
        q.options = this.shuffleList(q.options);
        q.answer = q.options.indexOf(correct);
      }
    });
    return qs;
  },

  renderQuiz() {
    try {
      const q = STATE.currentQuiz;
      if (!q) { toast('No quiz active.'); return; }
      const qi = q.questions[q.currentIdx];
      if (!qi) { this.showQuizResults(); return; }
      const answeredNow = q.answers[q.currentIdx] !== undefined;
      const pct = Math.round(((q.currentIdx) / q.questions.length) * 100);
      const qIcon = q.qType === 'mock' ? 'dice' : q.qType === 'mcq' ? 'circle-question' : q.qType === 'fill' ? 'pen' : q.qType === 'tf' ? 'circle-check' : 'hash';
      let html = `
        <div class="quiz-header">
          <div style="display:flex;align-items:center;gap:var(--space-2)">
            <i class="fa-solid fa-${qIcon}"></i>
            <span style="font-weight:600;color:var(--ink)">${q.examId ? 'Mock exam · ' : ''}Question ${q.currentIdx + 1} of ${q.questions.length}</span>
          </div>
          <div class="quiz-progress-wrap">
            <div class="quiz-progress"><span style="width:${pct}%"></span></div>
            <span class="plan-progress">${pct}%</span>
          </div>
        </div>
        <div class="quiz-card">
          <div class="quiz-stem">${this.escapeHtml(qi.stem)}</div>
          <div class="quiz-options">`;

      if (qi.type === 'mcq') {
        qi.options.forEach((opt, i) => {
          const answered = q.answers[q.currentIdx] !== undefined;
          const selected = answered && q.answers[q.currentIdx] === i;
          const correct = i === qi.answer;
          let cls = '';
          if (answered && selected) cls = correct ? 'correct' : 'wrong';
          else if (answered && correct) cls = 'correct';
          html += `<div class="option ${cls}" ${answered ? '' : `onclick="app.answerQuiz(${i})"`}><span>${this.escapeHtml(opt)}</span></div>`;
        });
        if (answeredNow) {
          const ok = q.answers[q.currentIdx] === qi.answer;
          html += `<div class="quiz-feedback ${ok ? 'feedback-ok' : 'feedback-bad'}">${ok ? '<i class="fa-solid fa-circle-check"></i> Correct!' : '<i class="fa-solid fa-circle-xmark"></i> Not quite.'} ${qi.explanation ? this.escapeHtml(qi.explanation) : ''}</div>`;
        }
      } else if (qi.type === 'tf') {
        ['True', 'False'].forEach((opt, i) => {
          const answered = q.answers[q.currentIdx] !== undefined;
          const selected = answered && q.answers[q.currentIdx] === i;
          const correct = i === (qi.answer ? 0 : 1);
          let cls = '';
          if (answered && selected) cls = correct ? 'correct' : 'wrong';
          else if (answered && correct) cls = 'correct';
          html += `<div class="option ${cls}" ${answered ? '' : `onclick="app.answerQuiz(${i})"`}><span>${opt}</span></div>`;
        });
        if (answeredNow) {
          const ok = q.answers[q.currentIdx] === (qi.answer ? 0 : 1);
          html += `<div class="quiz-feedback ${ok ? 'feedback-ok' : 'feedback-bad'}">${ok ? '<i class="fa-solid fa-circle-check"></i> Correct!' : '<i class="fa-solid fa-circle-xmark"></i> Not quite.'} ${qi.explanation ? this.escapeHtml(qi.explanation) : ''}</div>`;
        }
      } else if (qi.type === 'fill' || qi.type === 'numeric') {
        const answered = q.answers[q.currentIdx] !== undefined;
        const isCorrect = answered && String(q.answers[q.currentIdx]).toLowerCase().trim() === String(qi.answer).toLowerCase().trim();
        html += `<input type="text" class="${qi.type === 'numeric' ? 'num-input' : 'fill-input'}" id="quizInput" placeholder="Your answer" ${answered ? 'disabled' : ''} onkeydown="if(event.key==='Enter') app.answerQuizFill()">
          <button class="btn btn-primary btn-small" onclick="app.answerQuizFill()" ${answered ? 'disabled' : ''}>Submit</button>
          ${answered ? `<div class="quiz-feedback ${isCorrect ? 'feedback-ok' : 'feedback-bad'}">${isCorrect ? '<i class="fa-solid fa-circle-check"></i> Correct!' : '<i class="fa-solid fa-circle-xmark"></i> Incorrect. Answer: ' + this.escapeHtml(qi.answer)}</div>` : ''}`;
      } else if (qi.type === 'match') {
        html += `<p style="font-size:0.85rem;color:var(--muted);margin-bottom:var(--space-3)">Type the answer for each pair:</p>`;
        qi.pairs.forEach((pair, i) => {
          html += `<div style="margin-bottom:var(--space-2)"><strong>${this.escapeHtml(pair.left)}</strong> → <input type="text" class="fill-input" placeholder="Your answer" onchange="app.answerQuizMatch(${i}, this.value)"></div>`;
        });
        html += `<button class="btn btn-primary btn-small" onclick="app.answerQuizMatchDone()">Submit matches</button>`;
      } else if (qi.type === 'order') {
        html += `<p style="font-size:0.85rem;color:var(--muted);margin-bottom:var(--space-3)">Type the order numbers separated by commas (e.g. 2, 1, 4, 3)</p>`;
        qi.items.forEach((item, i) => {
          html += `<div style="margin-bottom:var(--space-1)">${i + 1}. ${this.escapeHtml(item)}</div>`;
        });
        html += `<input type="text" class="fill-input" id="quizOrderInput" placeholder="e.g. 1, 2, 3, 4" onkeydown="if(event.key==='Enter') app.answerQuizOrder()">
          <button class="btn btn-primary btn-small" onclick="app.answerQuizOrder()">Submit</button>`;
      } else if (qi.type === 'categorize') {
        html += `<p style="font-size:0.85rem;color:var(--muted);margin-bottom:var(--space-3)">Choose a category for each item:</p>`;
        qi.items.forEach((it, i) => {
          html += `<div class="cat-row">
            <span>${this.escapeHtml(it.text)}</span>
            <select class="fill-input cat-select" id="catSel${i}">
              ${qi.buckets.map(b => `<option value="${this.escapeHtml(b)}">${this.escapeHtml(b)}</option>`).join('')}
            </select>
          </div>`;
        });
        html += `<button class="btn btn-primary btn-small" style="margin-top:var(--space-2)" onclick="app.answerQuizCategorize()">Submit</button>`;
      } else if (qi.type === 'short') {
        html += `<textarea class="fill-input" id="quizShortInput" rows="3" placeholder="Your answer..." onkeydown="if(event.key==='Enter'&&!event.shiftKey){event.preventDefault();app.answerQuizShort()}"></textarea>
          <button class="btn btn-primary btn-small" onclick="app.answerQuizShort()">Submit</button>`;
      }

      html += `</div>
        <div class="quiz-footer">
          <button class="btn btn-outline btn-small" onclick="app.nav('${q.examId ? 'mock' : 'unit-detail'}')"><i class="fa-solid fa-arrow-left"></i> Back</button>
          ${answeredNow ? `<button class="btn btn-primary btn-small" onclick="app.nextQuiz()">Next <i class="fa-solid fa-arrow-right"></i></button>` : ''}
        </div>
      </div>`;
      const elBody = document.getElementById('unitDetailBody');
      if (elBody) elBody.innerHTML = html;
      // Ensure unit-detail view is active
      document.getElementById('view-unit-detail').classList.add('active');
      document.querySelectorAll('#app > section:not(#view-unit-detail)').forEach(s => s.classList.remove('active'));
      // Update nav to show unit-detail active
      document.querySelectorAll('.nav-link').forEach(a => {
        a.classList.remove('active');
      });
    } catch (e) {
      console.error('renderQuiz error:', e);
      toast('Quiz failed to render.', 'danger');
    }
  },

  addQuizError(qi) {
    try {
      const unitId = qi.unitId || (STATE.currentQuiz && STATE.currentQuiz.unitId);
      if (!unitId || !qi.stem) return;
      addError(qi.id, unitId, qi.stem);
    } catch (e) { console.error('addQuizError error:', e); }
  },
  answerQuiz(idx) {
    try {
      const q = STATE.currentQuiz;
      if (!q || q.answers[q.currentIdx] !== undefined) return;
      const qi = q.questions[q.currentIdx];
      q.answers[q.currentIdx] = idx;
      const isCorrect = qi.type === 'tf' ? idx === (qi.answer ? 0 : 1) : idx === qi.answer;
      if (isCorrect) q.score++; else this.addQuizError(qi);
      this.renderQuiz();
    } catch (e) { console.error('answerQuiz error:', e); }
  },
  answerQuizFill() {
    try {
      const q = STATE.currentQuiz;
      if (!q || q.answers[q.currentIdx] !== undefined) return;
      const input = document.getElementById('quizInput');
      if (!input) return;
      const val = input.value;
      const qi = q.questions[q.currentIdx];
      q.answers[q.currentIdx] = val;
      const isCorrect = String(val).toLowerCase().trim() === String(qi.answer).toLowerCase().trim();
      if (isCorrect) q.score++; else this.addQuizError(qi);
      this.renderQuiz();
    } catch (e) { console.error('answerQuizFill error:', e); }
  },
  answerQuizMatch(i, val) {
    try {
      const q = STATE.currentQuiz;
      if (!q.matchAnswers) q.matchAnswers = {};
      q.matchAnswers[i] = val;
    } catch (e) { console.error('answerQuizMatch error:', e); }
  },
  answerQuizMatchDone() {
    try {
      const q = STATE.currentQuiz;
      const qi = q.questions[q.currentIdx];
      const given = q.matchAnswers || {};
      let correct = 0;
      qi.pairs.forEach((pair, i) => {
        if (String(given[i] || '').toLowerCase().trim() === String(pair.right).toLowerCase().trim()) correct++;
      });
      q.score += correct;
      if (correct < qi.pairs.length) this.addQuizError(qi);
      q.matchAnswers = null;
      this.nextQuiz();
    } catch (e) { console.error('answerQuizMatchDone error:', e); }
  },
  answerQuizOrder() {
    try {
      const q = STATE.currentQuiz;
      const input = document.getElementById('quizOrderInput');
      if (!input) return;
      const val = input.value;
      const qi = q.questions[q.currentIdx];
      const isCorrect = val.replace(/\s/g, '') === String(qi.expected).replace(/\s/g, '');
      if (isCorrect) q.score++; else this.addQuizError(qi);
      this.nextQuiz();
    } catch (e) { console.error('answerQuizOrder error:', e); }
  },
  answerQuizCategorize() {
    try {
      const q = STATE.currentQuiz;
      const qi = q.questions[q.currentIdx];
      let correct = 0;
      qi.items.forEach((it, i) => {
        const sel = document.getElementById('catSel' + i);
        if (sel && sel.value === it.cat) correct++;
      });
      q.score += correct;
      if (correct < qi.items.length) this.addQuizError(qi);
      this.nextQuiz();
    } catch (e) { console.error('answerQuizCategorize error:', e); }
  },
  answerQuizShort() {
    try {
      const q = STATE.currentQuiz;
      const val = document.getElementById('quizShortInput').value;
      q.answers[q.currentIdx] = val;
      q.score += val.length > 5 ? 1 : 0;
      this.nextQuiz();
    } catch (e) { console.error('answerQuizShort error:', e); }
  },
  nextQuiz() {
    try {
      const q = STATE.currentQuiz;
      q.currentIdx++;
      if (q.currentIdx < q.questions.length) {
        this.renderQuiz();
      } else {
        this.showQuizResults();
      }
    } catch (e) { console.error('nextQuiz error:', e); }
  },
  showQuizResults() {
    try {
      const q = STATE.currentQuiz;
      const pct = Math.round((q.score / q.questions.length) * 100);
      const isMock = !!q.examId;
      if (!isMock && q.unitId) {
        ensureUnitProgress(q.unitId);
        STATE.progress[q.unitId].attempts = (STATE.progress[q.unitId].attempts || 0) + 1;
        if (pct > (STATE.progress[q.unitId].best || 0)) STATE.progress[q.unitId].best = pct;
        saveProgress();
        this.checkWeekProgress();
      }

      const elapsed = q.startTime ? Math.max(1, Math.round((Date.now() - q.startTime) / 60000)) : null;
      const retryCall = isMock ? `app.startMockExam('${q.examId}')` : `app.startUnitQuizType('${q.unitId}', '${q.qType}')`;
      const backView = isMock ? 'mock' : 'unit-detail';
      let html = `
        <div class="quiz-header">
          <div style="font-weight:700;color:var(--ink)">${isMock ? 'Mock Exam Complete' : 'Quiz Complete'}</div>
          <div class="plan-progress">${pct}%</div>
        </div>
        <div class="quiz-card" style="text-align:center">
          <div style="font-size:3rem;margin-bottom:var(--space-3)">${pct >= 80 ? '🎉' : pct >= 60 ? '👍' : '📚'}</div>
          <div style="font-size:2.5rem;font-weight:800;color:var(--ink);margin-bottom:var(--space-2)">${pct}%</div>
          <div style="color:var(--muted);margin-bottom:var(--space-6)">${q.score} of ${q.questions.length} correct${elapsed ? ` · ${elapsed} min` : ''}</div>
          <div style="display:flex;gap:var(--space-3);justify-content:center;flex-wrap:wrap">
            <button class="btn btn-primary" onclick="app.nav('${backView}')">Back</button>
            <button class="btn btn-outline" onclick="${retryCall}">Retry</button>
          </div>
        </div>`;
      const elBody = document.getElementById('unitDetailBody');
      if (elBody) elBody.innerHTML = html;
      document.getElementById('view-unit-detail').classList.add('active');
      document.querySelectorAll('#app > section:not(#view-unit-detail)').forEach(s => s.classList.remove('active'));
      document.querySelectorAll('.nav-link').forEach(a => a.classList.remove('active'));
      toast(`${isMock ? 'Mock exam' : 'Quiz'} complete: ${pct}%`, pct >= 80 ? 'success' : 'info');
    } catch (e) {
      console.error('showQuizResults error:', e);
      toast('Quiz results failed to show.', 'danger');
    }
  },

  // ============================================================================
  // Mock Exams
  // ============================================================================
  renderMockExams() {
    try {
      const filter = STATE.examFilter || 'all';
      const filters = [
        { id: 'all', label: 'All papers' },
        { id: 1, label: 'Part 1' },
        { id: 2, label: 'Part 2' },
        { id: 3, label: 'Part 3' },
        { id: 4, label: 'Part 4' },
      ];
      const elFilters = document.getElementById('examFilters');
      if (elFilters) {
        elFilters.innerHTML = filters.map(f =>
          `<button class="filter-chip ${String(filter) === String(f.id) ? 'active' : ''}" onclick="app.filterExams('${f.id}')">${f.label}</button>`
        ).join('');
      }
      const exams = MOCK_EXAMS.filter(e => filter === 'all' || String(e.part) === String(filter));
      const html = exams.map(e => `
        <div class="exam-card">
          <div class="exam-year"><i class="fa-solid ${e.icon}"></i> Part ${e.part === 'all' ? '1–4' : e.part} · generated paper</div>
          <h3>${this.escapeHtml(e.title)}</h3>
          <p>${this.escapeHtml(e.desc)}</p>
          <div class="exam-meta">
            <span><i class="fa-solid fa-list-check"></i> 10 questions</span>
            <span><i class="fa-solid fa-clock"></i> ~${e.minutes} min</span>
          </div>
          <button class="btn btn-primary btn-small" onclick="app.startMockExam('${e.id}')"><i class="fa-solid fa-play"></i> Start mock</button>
        </div>`).join('') || '<p class="section-note">No mock papers for this part yet.</p>';
      const elGrid = document.getElementById('examGrid');
      if (elGrid) elGrid.innerHTML = html;
    } catch (e) {
      console.error('renderMockExams error:', e);
      toast('Mock exams failed to load.', 'danger');
    }
  },

  filterExams(part) {
    STATE.examFilter = part;
    this.renderMockExams();
  },

  startMockExam(examId) {
    try {
      const exam = MOCK_EXAMS.find(e => e.id === examId);
      if (!exam) return;
      const units = exam.part === 'all' ? UNITS : UNITS.filter(u => u.part === exam.part);
      let pool = [];
      units.forEach(u => {
        this.generateQuestions(u.id, 'mcq').slice(0, 2).forEach(q => pool.push(q));
      });
      pool = pool.sort(() => Math.random() - 0.5).slice(0, 10);
      if (!pool.length) { toast('No questions available for this mock yet.'); return; }
      STATE.currentQuiz = {
        unitId: null, qType: 'mock', examId: exam.id, questions: pool,
        currentIdx: 0, answers: [], score: 0, startTime: Date.now()
      };
      this.nav('mock');
      this.renderQuiz();
    } catch (e) {
      console.error('startMockExam error:', e);
      toast('Mock exam failed to start.', 'danger');
    }
  },

  viewExam(examId) {
    this.startMockExam(examId);
  },

  // ============================================================================
  // Cheat Sheet
  // ============================================================================
  renderCheatSheet() {
    try {
      const constHtml = `<table class="constants-table">
        ${CONSTANTS.map(c => `<tr><td>${this.escapeHtml(c[0])}</td><td class="formula">${c[1]}</td><td>${this.escapeHtml(c[2])}</td></tr>`).join('')}
      </table>`;
      const elConst = document.getElementById('cheat-constants');
      if (elConst) elConst.innerHTML = constHtml;

      const ionHtml = IONS.map(i => `<div class="ion-chip">${i.charge} ${i.ions.map(ion => `<span style="color:var(--ink)">${ion}</span>`).join(' · ')}</div>`).join('');
      const elIons = document.getElementById('cheat-ions');
      if (elIons) elIons.innerHTML = ionHtml;

      const solHtml = SOLUBILITY.map(s => `<li><strong>${this.escapeHtml(s[0])}</strong>: ${this.escapeHtml(s[1])} ${s[2] ? `<span style="color:var(--part3)">— ${this.escapeHtml(s[2])}</span>` : ''}</li>`).join('');
      const elSol = document.getElementById('cheat-solubility');
      if (elSol) elSol.innerHTML = solHtml;

      const glossHtml = GLOSSARY.map(g => `<div class="glossary-item"><div class="term">${this.escapeHtml(g.term)}</div><div class="def">${this.escapeHtml(g.def)}</div></div>`).join('');
      const elGloss = document.getElementById('cheat-glossary');
      if (elGloss) elGloss.innerHTML = glossHtml;

      document.querySelectorAll('#cheatTabs .tab').forEach(t => {
        t.onclick = () => {
          document.querySelectorAll('#cheatTabs .tab').forEach(x => x.classList.remove('active'));
          document.querySelectorAll('.tab-panel').forEach(x => x.classList.remove('active'));
          t.classList.add('active');
          const tabId = t.getAttribute('data-tab');
          const el = document.getElementById('cheat-' + tabId);
          if (el) el.classList.add('active');
        };
      });
    } catch (e) {
      console.error('renderCheatSheet error:', e);
      toast('Cheat sheet failed to load.', 'danger');
    }
  },

  // ============================================================================
  // Periodic Table
  // ============================================================================
  renderPeriodicTable() {
    try {
      const grid = document.getElementById('ptableGrid');
      if (!grid) return;
      const cells = {};
      ELEMENTS.forEach(e => {
        let col = e.group;
        let row = e.period;
        if (e.cat === 'lanthanide') { col = e.z - 56; row = 8; }
        if (e.cat === 'actinide') { col = e.z - 88; row = 9; }
        cells[`${row}-${col}`] = e;
      });

      let html = '';
      for (let row = 1; row <= 9; row++) {
        let rowHtml = '';
        for (let col = 1; col <= 18; col++) {
          const e = cells[`${row}-${col}`];
          if (e) {
            rowHtml += `<div class="pel" data-z="${e.z}" onclick="app.selectElement(${e.z})" style="grid-column:${col};background:${e.color}22;border:1px solid ${e.color}44;color:${e.color}">
              <div class="z">${e.z}</div>
              <div class="sym">${e.sym}</div>
            </div>`;
          } else {
            rowHtml += `<div style="grid-column:${col}"></div>`;
          }
        }
        if (rowHtml.trim()) html += rowHtml;
      }
      grid.innerHTML = html;

      const cats = [
        { key: 'alkali', label: 'Alkali metal', color: '#ef4444' },
        { key: 'alkaline', label: 'Alkaline earth', color: '#f97316' },
        { key: 'transition', label: 'Transition metal', color: '#3b82f6' },
        { key: 'post-transition', label: 'Post-transition', color: '#8b5cf6' },
        { key: 'metalloid', label: 'Metalloid', color: '#10b981' },
        { key: 'nonmetal', label: 'Nonmetal', color: '#f59e0b' },
        { key: 'halogen', label: 'Halogen', color: '#a855f7' },
        { key: 'noble-gas', label: 'Noble gas', color: '#6366f1' },
        { key: 'lanthanide', label: 'Lanthanide', color: '#14b8a6' },
        { key: 'actinide', label: 'Actinide', color: '#ec4899' }
      ];
      const elLegend = document.getElementById('ptLegend');
      if (elLegend) elLegend.innerHTML = cats.map(c => `
        <div style="display:flex;align-items:center;gap:var(--space-2);font-size:0.8rem;margin-right:var(--space-4)">
          <div style="width:10px;height:10px;border-radius:50%;background:${c.color}"></div>
          ${c.label}
        </div>`).join('');
    } catch (e) {
      console.error('renderPeriodicTable error:', e);
      toast('Periodic table failed to load.', 'danger');
    }
  },

  selectElement(z) {
    try {
      const e = ELEMENT_MAP[z];
      if (!e) return;
      document.querySelectorAll('.pel.selected').forEach(el => el.classList.remove('selected'));
      const cell = document.querySelector(`.pel[data-z="${z}"]`);
      if (cell) cell.classList.add('selected');
      const elSym = document.getElementById('ptSym');
      const elName = document.getElementById('ptName');
      const elZ = document.getElementById('ptZ');
      const elAr = document.getElementById('ptAr');
      const elGroup = document.getElementById('ptGroup');
      const elPeriod = document.getElementById('ptPeriod');
      const elCat = document.getElementById('ptCat');
      const elFact = document.getElementById('ptFact');
      if (elSym) { elSym.textContent = e.sym; elSym.style.color = e.color; }
      if (elName) elName.textContent = e.name;
      if (elZ) elZ.textContent = e.z;
      if (elAr) elAr.textContent = e.ar;
      if (elGroup) elGroup.textContent = e.group;
      if (elPeriod) elPeriod.textContent = e.period;
      if (elCat) elCat.textContent = e.cat;
      if (elFact) elFact.textContent = e.fact;
      const empty = document.getElementById('ptSidebar').querySelector('.sidebar-empty');
      const content = document.getElementById('ptSidebarContent');
      if (empty) empty.classList.add('hidden');
      if (content) content.classList.remove('hidden');
    } catch (e) { console.error('selectElement error:', e); }
  },

  // ============================================================================
  // Study Plan — clickable units, percentages, notifications, tick animation
  // ============================================================================
  renderStudyPlan() {
    try {
      const now = new Date();
      let planStart;
      try {
        planStart = localStorage.getItem('chemstudy_v3_plan_start');
        if (!planStart) {
          planStart = now.toISOString().slice(0, 10);
          localStorage.setItem('chemstudy_v3_plan_start', planStart);
        }
      } catch (e) { planStart = now.toISOString().slice(0, 10); }
      const startDate = new Date(planStart + 'T00:00:00');
      const daysIn = Math.floor((now - startDate) / 86400000);
      const currentWeek = Math.min(Math.max(Math.floor(daysIn / 7) + 1, 1), WEEKS_TOTAL);
      const plan = [
        { week: 1, units: [1, 2], theme: 'Foundations — Atoms & Matter' },
        { week: 2, units: [3, 4, 5], theme: 'Elements, Molecules & States' },
        { week: 3, units: [6, 7, 8], theme: 'Measuring Matter & Periodic Table' },
        { week: 4, units: [9, 10, 11], theme: 'Metals, Mixtures & Atomic Number' },
        { week: 5, units: [12, 13, 14], theme: 'Ions, Bonding & Formulas' },
        { week: 6, units: [15, 16, 17], theme: 'Equations, Moles & Concentration' },
        { week: 7, units: [18, 19, 20], theme: 'Acids, Neutralisation & Redox' },
        { week: 8, units: [21, 22, 23], theme: 'Rates, Equilibrium & Thermochemistry' },
        { week: 9, units: [24, 25, 26], theme: 'Entropy, Electrochemistry & Organic' },
        { week: 10, units: [27, 28, 29], theme: 'Organic Reactions, Spectroscopy & Advanced Equilibrium' },
        { week: 11, units: [30, 31, 32], theme: 'Qualitative Analysis, Stoichiometry & Rate Laws' },
        { week: 12, units: [33, 34, 35, 36, 37, 38, 39, 40], theme: 'Mastery, Past Papers & Final Revision' }
      ];

      // Check behind schedule
      plan.forEach(w => {
        if (w.week < currentWeek) {
          const doneCount = w.units.filter(id => (STATE.progress[id] || {}).completed).length;
          if (doneCount < w.units.length) {
            const exists = STATE.notifications.find(n => n.week === w.week && n.type === 'behind');
            if (!exists) {
              notify(w.week, `You're behind on Week ${w.week} — only ${doneCount}/${w.units.length} units mastered.`, 'warning', true);
            }
          }
        }
      });

      const html = plan.map(w => {
        const doneCount = w.units.filter(id => (STATE.progress[id] || {}).completed).length;
        const pct = w.units.length ? Math.round((doneCount / w.units.length) * 100) : 0;
        const mastered = doneCount === w.units.length;
        const behind = w.week < currentWeek && !mastered;
        const unitChips = w.units.map(id => {
          const u = UNIT_MAP[id];
          const p = STATE.progress[id] || {};
          const done = p.completed;
          return `<span class="plan-unit ${done ? 'done' : ''} part${u.part}" title="${this.escapeHtml(u.short)}" onclick="event.stopPropagation(); app.openUnit(${id})">${id}</span>`;
        }).join('');
        const empty = w.units.length === 0 ? '<p style="font-size:0.85rem;color:var(--muted);margin-top:var(--space-3)">Use this week for past papers and weak-topic review.</p>' : '';
        return `<div class="plan-week ${mastered ? 'completed' : ''} ${behind ? 'behind' : ''}" onclick="event.stopPropagation()">
          <div class="plan-week-header">
            <div class="plan-week-info">
              <h3>Week ${w.week}</h3>
              <div class="theme">${w.theme}</div>
            </div>
            <div class="plan-progress-wrapper">
              <div class="plan-progress">${pct}% — ${doneCount}/${w.units.length} units</div>
              ${mastered ? '<div class="week-complete-badge"><i class="fa-solid fa-check"></i></div>' : ''}
            </div>
          </div>
          <div class="plan-units">${unitChips}</div>
          ${empty}
          <div class="plan-week-footer">
            <span style="font-weight:600;color:var(--ink)">${mastered ? 'Week complete 🎉' : 'In progress'}</span>
            ${behind ? '<span class="behind-note"><i class="fa-solid fa-triangle-exclamation"></i> Behind schedule</span>' : ''}
          </div>
        </div>`;
      }).join('');
      const el = document.getElementById('planGrid');
      if (el) el.innerHTML = html;
    } catch (e) {
      console.error('renderStudyPlan error:', e);
      toast('Study plan failed to load.', 'danger');
    }
  },

  checkWeekProgress() {
    try {
      const plan = [
        { week: 1, units: [1, 2] }, { week: 2, units: [3, 4, 5] }, { week: 3, units: [6, 7, 8] },
        { week: 4, units: [9, 10, 11] }, { week: 5, units: [12, 13, 14] }, { week: 6, units: [15, 16, 17] },
        { week: 7, units: [18, 19, 20] }, { week: 8, units: [21, 22, 23] }, { week: 9, units: [24, 25, 26] },
        { week: 10, units: [27, 28, 29] }, { week: 11, units: [30, 31, 32] }, { week: 12, units: [33, 34, 35, 36, 37, 38, 39, 40] }
      ];
      plan.forEach(w => {
        const doneCount = w.units.filter(id => (STATE.progress[id] || {}).completed).length;
        if (doneCount === w.units.length) {
          const exists = STATE.notifications.find(n => n.week === w.week && n.type === 'complete');
          if (!exists) {
            notify(w.week, `Week ${w.week} complete! All units mastered. 🎉`, 'success');
          }
        }
      });
    } catch (e) { console.error('checkWeekProgress error:', e); }
  },

  // ============================================================================
  // Flashcards — folders with decks
  // ============================================================================
  renderFlashcards() {
    try {
      const folderHtml = Object.entries(STATE.flashcards).map(([folderId, folder]) => {
        const deckCount = Object.keys(folder.decks).length;
        const isActive = STATE.currentFlashcard && STATE.currentFlashcard.folderId === folderId && STATE.currentFlashcard.deckId;
        return `<div class="fc-folder ${isActive ? 'active' : ''}" onclick="app.selectFolder('${folderId}')">
          ${this.escapeHtml(folder.name)}
          <span class="fc-folder-count">${deckCount} decks</span>
        </div>`;
      }).join('');
      const elFolders = document.getElementById('fcFolders');
      if (elFolders) elFolders.innerHTML = folderHtml;

      const studyView = document.getElementById('fcStudyView');
      const decksView = document.getElementById('fcDecks');
      const folderHeader = document.getElementById('fcFolderHeader');

      // If no deck selected, show decks view (auto-select the first folder)
      if (!STATE.currentFlashcard || !STATE.currentFlashcard.deckId) {
        if (!STATE.currentFlashcard) {
          const firstFolder = Object.keys(STATE.flashcards)[0];
          if (firstFolder) STATE.currentFlashcard = { folderId: firstFolder, deckId: null, cardIdx: 0, flipped: false };
        }
        studyView.classList.remove('active');
        decksView.classList.add('active');
        if (folderHeader) folderHeader.textContent = 'Flashcards';
        this.renderFlashcardDecks();
        return;
      }

      const folder = STATE.flashcards[STATE.currentFlashcard.folderId];
      if (!folder) {
        STATE.currentFlashcard = null;
        this.renderFlashcards();
        return;
      }
      const deck = folder.decks[STATE.currentFlashcard.deckId];
      if (!deck) {
        STATE.currentFlashcard.deckId = null;
        this.renderFlashcards();
        return;
      }

      studyView.classList.add('active');
      decksView.classList.remove('active');
      if (folderHeader) folderHeader.textContent = folder.name;
      this.renderFlashcardStudy();
    } catch (e) {
      console.error('renderFlashcards error:', e);
      toast('Flashcards failed to load.', 'danger');
    }
  },

  selectFolder(folderId) {
    try {
      STATE.currentFlashcard = { folderId, deckId: null, cardIdx: 0, flipped: false };
      this.renderFlashcards();
    } catch (e) { console.error('selectFolder error:', e); }
  },

  backToDecks() {
    try {
      if (STATE.currentFlashcard) STATE.currentFlashcard.deckId = null;
      this.renderFlashcards();
    } catch (e) { console.error('backToDecks error:', e); }
  },

  renderFlashcardDecks() {
    try {
      if (!STATE.currentFlashcard || !STATE.currentFlashcard.folderId) return;
      const folder = STATE.flashcards[STATE.currentFlashcard.folderId];
      if (!folder) return;
      const html = Object.entries(folder.decks).map(([deckId, deck]) => {
        const mastered = deck.mastered || 0;
        const total = deck.cards.length;
        const pct = total ? Math.round((mastered / total) * 100) : 0;
        return `<div class="fc-deck" onclick="app.selectDeck('${deckId}')">
          <h4>${this.escapeHtml(deck.name)}</h4>
          <div class="deck-count">${mastered}/${total} mastered · ${pct}%</div>
        </div>`;
      }).join('');
      const el = document.getElementById('fcDeckGrid');
      if (el) el.innerHTML = html;
    } catch (e) { console.error('renderFlashcardDecks error:', e); }
  },

  selectDeck(deckId) {
    try {
      if (!STATE.currentFlashcard) return;
      STATE.currentFlashcard.deckId = deckId;
      STATE.currentFlashcard.cardIdx = 0;
      STATE.currentFlashcard.flipped = false;
      this.renderFlashcards();
    } catch (e) { console.error('selectDeck error:', e); }
  },

  renderFlashcardStudy() {
    try {
      if (!STATE.currentFlashcard) return;
      const folder = STATE.flashcards[STATE.currentFlashcard.folderId];
      if (!folder) return;
      const deck = folder.decks[STATE.currentFlashcard.deckId];
      if (!deck) return;
      const card = deck.cards[STATE.currentFlashcard.cardIdx];
      if (!card) return;
      const total = deck.cards.length;
      const idx = STATE.currentFlashcard.cardIdx + 1;
      const flipped = STATE.currentFlashcard.flipped;

      const stage = document.getElementById('fcCardStage');
      if (stage) {
        stage.innerHTML = `
          <div class="fc-progress" role="progressbar" aria-valuemin="0" aria-valuemax="${total}" aria-valuenow="${idx}"><span style="width:${Math.round((idx / total) * 100)}%"></span></div>
          <div class="fc-card ${flipped ? 'flipped' : ''}" onclick="app.toggleFlashcard()">
            <div class="fc-card-face front">${this.escapeHtml(card.front)}</div>
            <div class="fc-card-face back">${this.escapeHtml(card.back)}</div>
          </div>
          <div class="fc-hint"><i class="fa-solid fa-hand-pointer"></i> Tap the card to flip · ${idx} / ${total}</div>
        `;
      }
      const deckProgress = document.getElementById('fcDeckProgress');
      if (deckProgress) deckProgress.textContent = `${idx} / ${total}`;
      const deckTitle = document.getElementById('fcDeckTitle');
      if (deckTitle) deckTitle.textContent = deck.name;
    } catch (e) { console.error('renderFlashcardStudy error:', e); }
  },

  toggleFlashcard() {
    try {
      if (!STATE.currentFlashcard) return;
      STATE.currentFlashcard.flipped = !STATE.currentFlashcard.flipped;
      this.renderFlashcardStudy();
    } catch (e) { console.error('toggleFlashcard error:', e); }
  },

  markFlashcard(known) {
    try {
      if (!STATE.currentFlashcard) return;
      const folder = STATE.flashcards[STATE.currentFlashcard.folderId];
      const deck = folder.decks[STATE.currentFlashcard.deckId];
      if (known) {
        if (!deck.mastered) deck.mastered = 0;
        deck.mastered = Math.min(deck.mastered + 1, deck.cards.length);
        saveFlashcards();
        toast('Card marked known ✓', 'success');
      }
      this.nextFlashcard();
    } catch (e) { console.error('markFlashcard error:', e); }
  },
  nextFlashcard() {
    try {
      if (!STATE.currentFlashcard) return;
      const folder = STATE.flashcards[STATE.currentFlashcard.folderId];
      const deck = folder.decks[STATE.currentFlashcard.deckId];
      STATE.currentFlashcard.cardIdx++;
      STATE.currentFlashcard.flipped = false;
      if (STATE.currentFlashcard.cardIdx >= deck.cards.length) {
        toast('Deck complete! 🎉', 'success');
        STATE.currentFlashcard = null;
        this.nav('flashcards');
      } else {
        this.renderFlashcardStudy();
      }
    } catch (e) { console.error('nextFlashcard error:', e); }
  },

  // ============================================================================
  // Notifications
  // ============================================================================
  renderNotifications() {
    try {
      const list = document.getElementById('notifList');
      if (!STATE.notifications.length) {
        if (list) list.innerHTML = '<p style="font-size:0.9rem;color:var(--muted);text-align:center;padding:2rem">No notifications yet.</p>';
        return;
      }
      list.innerHTML = STATE.notifications.map(n => `
        <div class="weak-item" style="background:var(--surface)">
          <div style="flex:1">
            <div style="font-weight:600;color:var(--ink)">${this.escapeHtml(n.message)}</div>
            <div style="font-size:0.78rem;color:var(--muted)">Week ${n.week} · ${new Date(n.at).toLocaleDateString()}</div>
          </div>
          <span style="font-size:0.7rem;padding:0.2rem 0.6rem;border-radius:10px;background:var(--surface-2);color:var(--${n.type === 'success' ? 'part2' : 'warning'})">${n.type}</span>
        </div>
      `).join('');
      STATE.notifications.forEach(n => n.read = true);
      saveNotifications();
      this.updateChip();
      this.updateBell();
    } catch (e) { console.error('renderNotifications error:', e); }
  },

  // ============================================================================
  // Utils
  // ============================================================================
  animateCount(el, to, suffix = '') {
    try {
      const target = Number(to) || 0;
      const from = Number(el.dataset.value || 0);
      el.dataset.value = target;
      if (from === target || window.matchMedia('(prefers-reduced-motion: reduce)').matches) {
        el.textContent = target + suffix;
        return;
      }
      const start = performance.now();
      const duration = 550;
      const tick = now => {
        const t = Math.min((now - start) / duration, 1);
        const eased = 1 - Math.pow(1 - t, 3);
        el.textContent = Math.round(from + (target - from) * eased) + suffix;
        if (t < 1) requestAnimationFrame(tick);
      };
      requestAnimationFrame(tick);
    } catch (e) { el.textContent = to + suffix; }
  },

  initChrome() {
    try {
      const band = document.querySelector('.header-band');
      const onScroll = () => { if (band) band.classList.toggle('scrolled', window.scrollY > 6); };
      window.addEventListener('scroll', onScroll, { passive: true });
      onScroll();
    } catch (e) { console.error('initChrome error:', e); }
  },

  escapeHtml(t) {
    if (t == null) return '';
    const d = document.createElement('div');
    d.textContent = String(t);
    return d.innerHTML;
  }
};

// ============================================================================
// Data (loaded via script tags)
// window.UNITS, window.UNIT_MAP, window.ELEMENTS, window.ELEMENT_MAP
// window.CONSTANTS, window.IONS, window.SOLUBILITY, window.GLOSSARY, window.MOCK_EXAMS
// ============================================================================

// Initialise with error handling
try {
  loadState();
  app.initChrome();
  app.nav('dashboard');
} catch (e) {
  console.error('Init error:', e);
  // Try to at least show dashboard
  try { app.nav('dashboard'); } catch (e2) { console.error('Fallback nav error:', e2); }
}

// Global error handler
window.addEventListener('error', function(e) {
  console.error('Global error:', e.error);
  toast('An error occurred. Please refresh the page.', 'danger');
});
