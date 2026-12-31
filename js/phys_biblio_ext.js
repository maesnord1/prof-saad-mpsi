/* ============================================================================
   Prof. Saad • CPGE MPSI — Extension Physique Complète (28 Chapitres, PDF A4)
   & Espace Indépendant Bibliographie (PDF & Docs Google Drive par École / Leçon)
   ============================================================================ */
(function () {
  'use strict';

  const PHYS_PROG_KEY = 'profsaad_phys_prog_v1';

  // Correspondance Optique (Ch. 2.1, 2.2, 2.3) -> vues natives opt1, opt2, opt3
  const OPT_MAP = { 'p2-1': 'opt1', 'p2-2': 'opt2', 'p2-3': 'opt3' };
  const OPT_REV = { opt1: 'p2-1', opt2: 'p2-2', opt3: 'p2-3' };

  const PART_LABELS = {
    physique: {
      p1: 'Partie 1 · Électronique (ARQS, Dipôles, Transitoire, RSF, Filtres, ALI)',
      p2: 'Partie 2 · Optique géométrique & Instruments',
      p3: 'Partie 3 · Mécanique du point & Référentiels',
      p4: 'Partie 4 · Physique quantique',
      p5: 'Partie 5 · Thermodynamique',
      p6: 'Partie 6 · Électromagnétisme (Électrostatique & Magnétostatique)',
      gen: 'Général · Programme complet, Recueils & Synthèses',
      spe: 'Approfondissement · Concours & Spé (MP/PSI)'
    },
    maths: {
      m1: 'Bloc 1 · Logique, Complexes & Calcul algébrique',
      m2: 'Bloc 2 · Fonctions, Intégrales & Équations différentielles',
      m3: 'Bloc 3 · Ensembles, Matrices, Réels, Suites & Arithmétique',
      m4: 'Bloc 4 · Continuité, Polynômes, Dérivabilité & Convexité',
      m5: 'Bloc 5 · Algèbre linéaire, Déterminants, Préhilbertiens, DL & Séries',
      m6: 'Bloc 6 · Dénombrement, Probabilités & Intégration',
      gen: 'Général · Annales, Recueils & Livres Maths',
      spe: 'Approfondissement · Topologie, EVN, Réduction & Spé'
    },
    chimie: {
      c1: 'Partie 1 · Transformations chimiques & Cinétique',
      c2: 'Partie 2 · Architecture de la matière (Atomistique, VSEPR, Cristallographie)',
      c3: 'Partie 3 · Solutions aqueuses (Acide-Base, Complexation, Précipitation, Redox, E-pH)',
      gen: 'Général · Thermochimie, Diagrammes & Recueils Chimie'
    },
    si: {
      s1: 'Partie 1 · Analyse des systèmes & SysML',
      s2: 'Partie 2 · Mécanique (Liaisons, Cinématique, Statique, Dynamique)',
      s3: 'Partie 3 · Automatique (SLCI, Laplace, Bode, Asservissements)',
      gen: 'Général · Cours complets, DM & DS Sciences de l’Ingénieur'
    }
  };

  const TYPE_META = {
    cours:    { label: 'Cours',       cat: 'cours', color: '#06B6D4', bg: 'rgba(6,182,212,0.14)' },
    resume:   { label: 'Résumé',      cat: 'cours', color: '#38BDF8', bg: 'rgba(56,189,248,0.14)' },
    td:       { label: 'TD',          cat: 'td',    color: '#6366F1', bg: 'rgba(99,102,241,0.15)' },
    td_corr:  { label: 'Corrigé TD',  cat: 'td',    color: '#10B981', bg: 'rgba(16,185,129,0.14)' },
    ds:       { label: 'DS',          cat: 'eval',  color: '#F59E0B', bg: 'rgba(245,158,11,0.15)' },
    ds_corr:  { label: 'Corrigé DS',  cat: 'eval',  color: '#F97316', bg: 'rgba(249,115,22,0.15)' },
    dm:       { label: 'DM / DL',     cat: 'eval',  color: '#A855F7', bg: 'rgba(168,85,247,0.15)' },
    dm_corr:  { label: 'Corrigé DM',  cat: 'eval',  color: '#C084FC', bg: 'rgba(192,132,252,0.15)' },
    probleme: { label: 'Problème',    cat: 'eval',  color: '#EC4899', bg: 'rgba(236,72,153,0.14)' },
    classique:{ label: 'Classique',   cat: 'eval',  color: '#F43F5E', bg: 'rgba(244,63,94,0.14)' },
    colle:    { label: 'Colle',       cat: 'other', color: '#14B8A6', bg: 'rgba(20,184,166,0.14)' },
    livre:    { label: 'Livre / Ref', cat: 'other', color: '#94A3B8', bg: 'rgba(148,163,184,0.15)' }
  };

  const SUBJ_META = {
    all:      { label: 'Toutes matières', short: 'Toutes',   accent: '#6366F1' },
    physique: { label: 'Physique',        short: 'Physique', accent: '#06B6D4' },
    maths:    { label: 'Mathématiques',   short: 'Maths',    accent: '#6366F1' },
    chimie:   { label: 'Chimie',          short: 'Chimie',   accent: '#10B981' },
    si:       { label: 'Sciences Ing.',   short: 'SI',       accent: '#F59E0B' }
  };

  function escHtml(s) {
    return String(s == null ? '' : s)
      .replace(/&/g, '&amp;').replace(/</g, '&lt;').replace(/>/g, '&gt;')
      .replace(/"/g, '&quot;').replace(/'/g, '&#39;');
  }

  function normTxt(s) {
    return String(s || '').toLowerCase().normalize('NFD').replace(/[\u0300-\u036f]/g, '');
  }

  function fmtSize(bytes) {
    const b = Number(bytes) || 0;
    if (!b) return '';
    if (b >= 1048576) return (b / 1048576).toFixed(1).replace('.', ',') + ' Mo';
    if (b >= 1024) return Math.round(b / 1024) + ' Ko';
    return b + ' o';
  }

  /* ==========================================================================
     1. KATEX RENDERER (compatible $$...$$, $...$, \[...\], \(...\))
     ========================================================================== */
  function renderMathPhys(el) {
    if (!el || !window.renderMathInElement) return;
    try {
      window.renderMathInElement(el, {
        throwOnError: false,
        strict: false,
        delimiters: [
          { left: '$$', right: '$$', display: true },
          { left: '\\[', right: '\\]', display: true },
          { left: '$', right: '$', display: false },
          { left: '\\(', right: '\\)', display: false }
        ],
        ignoredTags: ['script', 'noscript', 'style', 'textarea', 'pre', 'code']
      });
    } catch (e) { /* ignore KaTeX parse issues */ }
  }

  function renderTexDisplay(tex) {
    if (!tex) return '';
    if (window.katex && typeof window.katex.renderToString === 'function') {
      try {
        return window.katex.renderToString(tex, { displayMode: true, throwOnError: false, strict: false });
      } catch (e) { /* fallback */ }
    }
    return '$$' + tex + '$$';
  }

  /* ==========================================================================
     2. SUIVI DE PROGRESSION PHYSIQUE (localStorage)
     ========================================================================== */
  function getPhysProg() {
    try {
      const raw = localStorage.getItem(PHYS_PROG_KEY);
      if (raw) {
        const p = JSON.parse(raw);
        return { sec: p.sec || {}, ex: p.ex || {} };
      }
    } catch (e) {}
    return { sec: {}, ex: {} };
  }

  function savePhysProg(p) {
    try { localStorage.setItem(PHYS_PROG_KEY, JSON.stringify(p)); } catch (e) {}
  }

  function physChapterStats(chId) {
    if (OPT_MAP[chId] && typeof window.getMasteryPercent === 'function') {
      const m = window.getMasteryPercent(OPT_MAP[chId]);
      return { done: m.done, total: m.total, pct: m.pct };
    }
    const content = (window.PHYS_CONTENT && window.PHYS_CONTENT[chId]) || null;
    if (!content) return { done: 0, total: 0, pct: 0 };
    const prog = getPhysProg();
    const secs = content.sections || [];
    const tds = content.tds || [];
    let done = 0;
    secs.forEach(s => { if (prog.sec[chId + ':' + s.id]) done++; });
    tds.forEach(t => { if (prog.ex[chId + ':' + t.id]) done++; });
    const total = secs.length + tds.length;
    return { done, total, pct: total ? Math.round((done / total) * 100) : 0 };
  }

  function physGlobalStats() {
    const chaps = (window.PHYS_META && window.PHYS_META.CHAPTERS) || [];
    let done = 0, total = 0, mastered = 0;
    chaps.forEach(c => {
      const st = physChapterStats(c.id);
      done += st.done;
      total += st.total;
      if (st.total > 0 && st.done === st.total) mastered++;
    });
    return { done, total, pct: total ? Math.round((done / total) * 100) : 0, mastered, totalChaps: chaps.length };
  }

  window.physToggleSec = function (chId, secId) {
    const p = getPhysProg();
    const k = chId + ':' + secId;
    p.sec[k] = !p.sec[k];
    savePhysProg(p);
    if (typeof window.showToast === 'function') {
      window.showToast(p.sec[k] ? '✓ Section validée comme maîtrisée' : 'Section décochée');
    }
    window.render();
  };

  window.physToggleEx = function (chId, exId) {
    const p = getPhysProg();
    const k = chId + ':' + exId;
    p.ex[k] = !p.ex[k];
    savePhysProg(p);
    if (typeof window.showToast === 'function') {
      window.showToast(p.ex[k] ? '✓ Exercice de TD validé' : 'Exercice décoché');
    }
    window.render();
  };

  /* ==========================================================================
     3. CHARGEMENT BIBLIOGRAPHIE JSON (lazy + cache mémoire)
     ========================================================================== */
  window.BIBLIO_ALL = null;
  let _biblioPromise = null;

  function loadBiblioAll() {
    if (Array.isArray(window.BIBLIO_ALL)) return Promise.resolve(window.BIBLIO_ALL);
    if (_biblioPromise) return _biblioPromise;
    _biblioPromise = fetch('data/biblio_all.json')
      .then(r => {
        if (!r.ok) throw new Error('HTTP ' + r.status);
        return r.json();
      })
      .then(data => {
        window.BIBLIO_ALL = Array.isArray(data) ? data : [];
        return window.BIBLIO_ALL;
      })
      .catch(err => {
        _biblioPromise = null;
        throw err;
      });
    return _biblioPromise;
  }

  /* ==========================================================================
     4. VUE CHAPITRE PHYSIQUE (25 NOUVEAUX CHAPITRES + PONT VERS OPTIQUE 1-3)
     ========================================================================== */
  window.ouvrirChapitrePhysique = function (chId, tab) {
    if (OPT_MAP[chId]) {
      window.ouvrirChapitre(OPT_MAP[chId], tab === 'td' ? 'exos' : 'cours');
      return;
    }
    if (!window.PHYS_CONTENT || !window.PHYS_CONTENT[chId]) {
      if (typeof window.showToast === 'function') window.showToast('Chapitre introuvable');
      return;
    }
    if (typeof window.stopLoops === 'function') window.stopLoops();
    window.state.view = 'phys_chapitre';
    window.state.subjectId = 'physique';
    window.state.physChapId = chId;
    window.state.physChapTab = tab || 'cours';
    window.state.physLvlFilter = 0;
    try { history.replaceState(null, '', '#phys/' + chId + '/' + window.state.physChapTab); } catch (e) {}
    window.scrollTo({ top: 0, behavior: 'instant' });
    window.render();
  };

  window.setPhysChapTab = function (tab) {
    window.state.physChapTab = tab;
    try { history.replaceState(null, '', '#phys/' + window.state.physChapId + '/' + tab); } catch (e) {}
    window.scrollTo({ top: 0, behavior: 'smooth' });
    window.render();
  };

  window.setPhysLvlFilter = function (lvl) {
    window.state.physLvlFilter = lvl;
    window.render();
  };

  window.toggleAllPhysDetails = function (openFlag) {
    document.querySelectorAll('#appRoot .phys-td-card details').forEach(d => { d.open = !!openFlag; });
  };

  function getPhysMetaById(chId) {
    const list = (window.PHYS_META && window.PHYS_META.CHAPTERS) || [];
    return list.find(c => c.id === chId) || null;
  }

  function getPhysPartById(partId) {
    const list = (window.PHYS_META && window.PHYS_META.PARTS) || [];
    return list.find(p => p.id === partId) || null;
  }

  const SEC_TYPE_LABELS = {
    def:  { label: 'Définition',     color: '#06B6D4', bg: 'rgba(6,182,212,0.14)' },
    thm:  { label: 'Théorème & Loi', color: '#10B981', bg: 'rgba(16,185,129,0.14)' },
    demo: { label: 'Démonstration',  color: '#6366F1', bg: 'rgba(99,102,241,0.14)' },
    meth: { label: 'Méthode & Pièges', color: '#A855F7', bg: 'rgba(168,85,247,0.14)' }
  };

  const LVL_LABELS = {
    1: { name: 'Palier 1 · Application',       color: '#10B981', bg: 'rgba(16,185,129,0.14)' },
    2: { name: 'Palier 2 · Classique',         color: '#06B6D4', bg: 'rgba(6,182,212,0.14)' },
    3: { name: 'Palier 3 · Approfondissement', color: '#F59E0B', bg: 'rgba(245,158,11,0.14)' },
    4: { name: 'Palier 4 · Concours',          color: '#EC4899', bg: 'rgba(236,72,153,0.14)' }
  };

  window.renderPhysChapitre = function () {
    const chId = window.state.physChapId || 'p1-1';
    const tab = window.state.physChapTab || 'cours';
    const meta = getPhysMetaById(chId);
    const content = window.PHYS_CONTENT && window.PHYS_CONTENT[chId];
    if (!meta || !content) {
      return '<div class="obs-card rounded-2xl p-8 text-center"><p>Chapitre indisponible.</p><button onclick="openSubject(\'physique\')" class="puce mt-4">← Retour à la Physique</button></div>';
    }
    const part = getPhysPartById(meta.part) || { num: 1, name: 'Physique', color: '#06B6D4' };
    const allChaps = window.PHYS_META.CHAPTERS;
    const idx = allChaps.findIndex(c => c.id === chId);
    const prevCh = idx > 0 ? allChaps[idx - 1] : null;
    const nextCh = idx >= 0 && idx < allChaps.length - 1 ? allChaps[idx + 1] : null;
    const prog = getPhysProg();
    const st = physChapterStats(chId);
    const svgHtml = (window.PHYS_META.SVGS && window.PHYS_META.SVGS[meta.svg]) || '';

    const navBtn = (c, dir) => {
      if (!c) return '';
      const onclick = OPT_MAP[c.id] ? `ouvrirChapitre('${OPT_MAP[c.id]}')` : `ouvrirChapitrePhysique('${c.id}')`;
      const txt = dir === 'prev' ? `← ${c.code} · ${c.title.slice(0, 26)}${c.title.length > 26 ? '…' : ''}` : `${c.code} · ${c.title.slice(0, 26)}${c.title.length > 26 ? '…' : ''} →`;
      return `<button onclick="${onclick}" class="puce text-xs">${escHtml(txt)}</button>`;
    };

    let bodyHtml = '';
    if (tab === 'cours') {
      const tocPills = (content.sections || []).map(s =>
        `<button class="puce text-xs" onclick="document.getElementById('psec-${s.id}').scrollIntoView({behavior:'smooth'})">${escHtml(s.title)}</button>`
      ).join('');

      const sectionsHtml = (content.sections || []).map(s => {
        const done = !!prog.sec[chId + ':' + s.id];
        const stMeta = SEC_TYPE_LABELS[s.type] || SEC_TYPE_LABELS.def;
        return `
          <article id="psec-${s.id}" class="bloc">
            <div class="flex flex-wrap items-center justify-between gap-2 mb-3 pb-2.5 border-b" style="border-color: var(--border-subtle);">
              <div class="flex flex-wrap items-center gap-2">
                <span class="text-[10px] font-mono-code font-semibold uppercase px-2 py-0.5 rounded-full" style="background:${stMeta.bg};color:${stMeta.color}">${stMeta.label}</span>
                ${s.mins ? `<span class="text-[11px] font-mono-code" style="color:var(--text-muted)">⏱ ${s.mins} min</span>` : ''}
              </div>
              <button onclick="physToggleSec('${chId}','${s.id}')" aria-pressed="${done}"
                      class="inline-flex items-center gap-1.5 px-3 py-1 rounded-full border text-xs font-medium transition-all no-print"
                      style="${done ? 'background:rgba(16,185,129,0.16);border-color:rgba(16,185,129,0.5);color:#10B981;' : 'background:var(--bg-elevated);border-color:var(--border-subtle);color:var(--text-secondary);'}">
                <span>${done ? '☑' : '☐'}</span><span>${done ? 'Maîtrisé' : 'Marquer maîtrisé'}</span>
              </button>
            </div>
            <h2>${escHtml(s.title)}</h2>
            <div class="phys-sec-body">${s.html}</div>
          </article>
        `;
      }).join('');

      bodyHtml = `
        <div class="cours">
          <!-- Formulaire essentiel -->
          <div class="bloc" style="border-left: 4px solid ${part.color};">
            <div class="flex flex-wrap items-center justify-between gap-2 mb-2">
              <span class="text-[11px] font-mono-code uppercase tracking-wider font-semibold" style="color:${part.color}">Formules fondamentales du chapitre</span>
              <span class="text-[11px] font-mono-code" style="color:var(--text-muted)">Programme officiel CPGE Maroc 2026–2027</span>
            </div>
            <div class="math-box rounded-xl p-4 overflow-x-auto text-center">${renderTexDisplay(content.formula)}</div>
          </div>

          <!-- Sommaire rapide -->
          <div class="barre justify-center no-print">${tocPills}</div>

          <!-- Schéma vectoriel de référence -->
          ${svgHtml ? `
            <div class="bloc">
              <div class="text-[11px] font-mono-code uppercase tracking-wider mb-2.5" style="color:var(--text-muted)">Schéma synthétique de référence</div>
              <div class="phys-diag-wrap">${svgHtml}</div>
            </div>
          ` : ''}

          <!-- Sections du cours -->
          ${sectionsHtml}

          <!-- Sources & passage au TD -->
          <div class="bloc flex flex-wrap items-center justify-between gap-3 no-print">
            <div class="text-xs" style="color:var(--text-secondary)">
              <strong style="color:var(--text-primary)">Sources utilisées :</strong> ${escHtml((meta.sources || []).join(' · '))}
            </div>
            <button onclick="setPhysChapTab('td')" class="px-4 py-2 rounded-xl text-xs font-semibold text-white transition-all hover:brightness-110"
                    style="background: linear-gradient(135deg, #0891B2, #06B6D4);">
              Passer au TD organisé (${(content.tds || []).length} exercices) →
            </button>
          </div>
        </div>
      `;
    } else if (tab === 'td') {
      const lvl = window.state.physLvlFilter || 0;
      const colles = content.colles || [];
      const tds = content.tds || [];
      const filteredTds = lvl ? tds.filter(e => e.lvl === lvl) : tds;

      const collesHtml = colles.length ? `
        <div class="bloc">
          <div class="flex items-center justify-between gap-2 mb-3">
            <div>
              <span class="text-[11px] font-mono-code uppercase tracking-wider text-amber-400">Échauffement · Questions de cours &amp; Pré-colle</span>
              <h2 style="margin-top:.2rem;margin-bottom:0">À savoir réciter et démontrer avant le TD</h2>
            </div>
            <span class="text-xs font-mono-code px-2.5 py-1 rounded-full" style="background:rgba(245,158,11,0.14);color:#F59E0B">${colles.length} questions</span>
          </div>
          <div class="space-y-2.5 mt-3">
            ${colles.map((c, i) => `
              <details>
                <summary class="text-sm"><span class="font-mono-code text-amber-400 mr-2">Q${i + 1}.</span>${c.q}</summary>
                <div class="mt-2.5 pt-2.5 border-t text-sm leading-relaxed" style="border-color:var(--border-subtle);color:var(--text-secondary)">${c.a}</div>
              </details>
            `).join('')}
          </div>
        </div>
      ` : '';

      const lvlCounts = [1, 2, 3, 4].map(l => ({ l, n: tds.filter(e => e.lvl === l).length }));
      const filterBar = `
        <div class="obs-card rounded-2xl p-3.5 flex flex-wrap items-center justify-between gap-2.5 no-print">
          <div class="flex flex-wrap items-center gap-1.5">
            <button onclick="setPhysLvlFilter(0)" class="puce text-xs" style="${lvl === 0 ? 'background:#06B6D4;border-color:#06B6D4;color:#04222a;font-weight:700' : ''}">Tous (${tds.length})</button>
            ${lvlCounts.filter(x => x.n > 0).map(x => {
              const lm = LVL_LABELS[x.l];
              return `<button onclick="setPhysLvlFilter(${x.l})" class="puce text-xs" style="${lvl === x.l ? `background:${lm.color};border-color:${lm.color};color:#fff;font-weight:700` : ''}">Palier ${x.l} (${x.n})</button>`;
            }).join('')}
          </div>
          <div class="flex items-center gap-1.5">
            <button onclick="toggleAllPhysDetails(true)" class="puce text-xs">Tout déplier</button>
            <button onclick="toggleAllPhysDetails(false)" class="puce text-xs">Tout replier</button>
          </div>
        </div>
      `;

      const exCardsHtml = filteredTds.map((ex, i) => {
        const done = !!prog.ex[chId + ':' + ex.id];
        const lm = LVL_LABELS[ex.lvl] || LVL_LABELS[1];
        const realIdx = tds.indexOf(ex) + 1;
        return `
          <article class="bloc phys-td-card">
            <div class="flex flex-wrap items-center justify-between gap-2 mb-3 pb-2.5 border-b" style="border-color: var(--border-subtle);">
              <div class="flex flex-wrap items-center gap-2">
                <span class="text-xs font-mono-code font-bold text-cyan-400">EXERCICE ${realIdx}</span>
                <span class="text-[11px] font-mono-code font-semibold px-2.5 py-0.5 rounded-full" style="background:${lm.bg};color:${lm.color}">${lm.name}</span>
                <span class="text-amber-400 text-xs" aria-label="Niveau ${ex.lvl} sur 4">${'★'.repeat(ex.lvl)}<span class="opacity-25">${'★'.repeat(Math.max(0, 4 - ex.lvl))}</span></span>
                ${ex.src ? `<span class="text-[11px] font-mono-code px-2 py-0.5 rounded border" style="background:var(--bg-elevated);border-color:var(--border-subtle);color:var(--text-secondary)">${escHtml(ex.src)}</span>` : ''}
                ${ex.mins ? `<span class="text-[11px] font-mono-code" style="color:var(--text-muted)">⏱ ${ex.mins} min</span>` : ''}
              </div>
              <button onclick="physToggleEx('${chId}','${ex.id}')" aria-pressed="${done}"
                      class="inline-flex items-center gap-1.5 px-3 py-1 rounded-full border text-xs font-medium transition-all no-print"
                      style="${done ? 'background:rgba(16,185,129,0.16);border-color:rgba(16,185,129,0.5);color:#10B981;' : 'background:var(--bg-elevated);border-color:var(--border-subtle);color:var(--text-secondary);'}">
                <span>${done ? '☑' : '☐'}</span><span>${done ? 'Exercice fait' : 'Marquer fait'}</span>
              </button>
            </div>
            <h2 style="margin-bottom:.5rem">${escHtml(ex.title)}</h2>
            <div class="text-sm leading-relaxed mb-3">${ex.statement}</div>

            ${(ex.hints && ex.hints.length) ? `
              <details class="aide">
                <summary>💡 Indices &amp; démarches (${ex.hints.length})</summary>
                <ol class="mt-2 space-y-1.5 text-sm">${ex.hints.map(h => `<li>${h}</li>`).join('')}</ol>
              </details>
            ` : ''}

            <details class="corr">
              <summary>✅ Corrigé détaillé &amp; résultat encadré</summary>
              <div class="mt-3 space-y-3 text-sm leading-relaxed">
                <div>${ex.solution}</div>
                ${ex.result ? `
                  <div class="rounded-xl p-3 border" style="background:rgba(6,182,212,0.08);border-color:rgba(6,182,212,0.45);">
                    <div class="text-[10px] font-mono-code uppercase tracking-wider text-cyan-400 mb-1">Résultat final à retenir</div>
                    <div class="overflow-x-auto text-center">${renderTexDisplay(ex.result)}</div>
                  </div>
                ` : ''}
                ${ex.tip ? `<div class="callout meth"><b>Conseil concours / colleur :</b> ${ex.tip}</div>` : ''}
              </div>
            </details>
          </article>
        `;
      }).join('');

      bodyHtml = `
        <div class="cours">
          ${collesHtml}
          ${filterBar}
          ${exCardsHtml || '<div class="bloc text-center text-sm" style="color:var(--text-secondary)">Aucun exercice pour ce palier.</div>'}
        </div>
      `;
    } else if (tab === 'biblio') {
      bodyHtml = `<div id="phys-chap-biblio-slot" class="cours"><div class="bloc text-center py-8 text-sm" style="color:var(--text-secondary)">Chargement des PDF &amp; Docs du chapitre…</div></div>`;
    }

    return `
      <section class="fade-in cy">
        <!-- Fil d'Ariane + Chapitre préc/suiv -->
        <div class="flex flex-wrap items-center justify-between gap-2 mb-4 no-print">
          <button onclick="openSubject('physique')" class="text-xs sm:text-sm font-medium hover:text-cyan-400 transition-colors" style="color:var(--text-secondary)">← Retour à la Physique (28 chapitres)</button>
          <div class="flex flex-wrap items-center gap-2">
            ${navBtn(prevCh, 'prev')}
            ${navBtn(nextCh, 'next')}
          </div>
        </div>

        <!-- En-tête Chapitre -->
        <div class="obs-card rounded-2xl p-5 sm:p-6 mb-4">
          <div class="flex flex-wrap items-center gap-2 mb-2">
            <span class="text-[11px] font-mono-code uppercase tracking-wider px-2.5 py-0.5 rounded-full font-semibold"
                  style="background:${part.color}22;color:${part.color}">Partie ${part.num} · ${escHtml(part.name)}</span>
            <span class="text-[11px] font-mono-code px-2.5 py-0.5 rounded-full border" style="background:var(--bg-elevated);border-color:var(--border-subtle);color:var(--text-secondary)">Chapitre ${escHtml(meta.code)} · ${escHtml(meta.hours || '5h')}</span>
            <span class="text-[11px] font-mono-code ml-auto" style="color:${st.pct === 100 ? '#10B981' : 'var(--text-muted)'}">Maîtrise : ${st.done}/${st.total} (${st.pct}%)</span>
          </div>
          <h1 class="text-2xl sm:text-3xl font-bold tracking-tight mb-3">${escHtml(meta.code)} · ${escHtml(meta.title)}</h1>

          <!-- Barre de progression -->
          <div class="w-full h-1.5 rounded-full overflow-hidden mb-4" style="background:var(--bg-elevated)">
            <div class="h-full rounded-full transition-all duration-300" style="width:${st.pct}%;background:linear-gradient(90deg,${part.color},#10B981)"></div>
          </div>

          <!-- Exports PDF (Cours, TD Énoncés, TD+Corrigés, Complet) -->
          <div class="flex flex-wrap items-center justify-between gap-2.5 pt-3 border-t no-print" style="border-color:var(--border-subtle)">
            <span class="text-[11px] font-mono-code uppercase tracking-wider text-cyan-400">📄 Versions PDF A4 (Cours &amp; TD)</span>
            <div class="flex flex-wrap items-center gap-2">
              <button onclick="openPhysPdf('${chId}','cours')" class="inline-flex items-center gap-1.5 px-3 py-1.5 rounded-xl text-xs font-semibold text-white shadow hover:brightness-110 transition-all"
                      style="background: linear-gradient(135deg, #0891B2, #06B6D4);">⬇ PDF Cours</button>
              <button onclick="openPhysPdf('${chId}','td')" class="inline-flex items-center gap-1.5 px-3 py-1.5 rounded-xl border text-xs font-medium hover:border-cyan-400/60 transition-colors"
                      style="background:var(--bg-elevated);border-color:var(--border-strong);color:var(--text-primary)">📝 PDF TD Énoncés</button>
              <button onclick="openPhysPdf('${chId}','td_corr')" class="inline-flex items-center gap-1.5 px-3 py-1.5 rounded-xl border text-xs font-medium hover:border-emerald-400/60 transition-colors"
                      style="background:var(--bg-elevated);border-color:var(--border-strong);color:var(--text-primary)">✅ PDF TD + Corrigés</button>
              <button onclick="openPhysPdf('${chId}','all')" class="inline-flex items-center gap-1.5 px-3 py-1.5 rounded-xl border text-xs font-medium hover:border-indigo-400/60 transition-colors"
                      style="background:var(--bg-elevated);border-color:var(--border-strong);color:var(--text-primary)">📚 PDF Complet</button>
            </div>
          </div>
        </div>

        <!-- Onglets collants -->
        <div class="barre barre-fixe no-print">
          <button class="puce" aria-pressed="${tab === 'cours'}" style="${tab === 'cours' ? 'background:#06B6D4;border-color:#06B6D4;color:#04222a;font-weight:700' : ''}" onclick="setPhysChapTab('cours')">1 · Cours détaillé (${(content.sections || []).length})</button>
          <button class="puce" aria-pressed="${tab === 'td'}" style="${tab === 'td' ? 'background:#06B6D4;border-color:#06B6D4;color:#04222a;font-weight:700' : ''}" onclick="setPhysChapTab('td')">2 · TD &amp; Pré-colle (${(content.tds || []).length} exos)</button>
          <button class="puce" aria-pressed="${tab === 'biblio'}" style="${tab === 'biblio' ? 'background:#06B6D4;border-color:#06B6D4;color:#04222a;font-weight:700' : ''}" onclick="setPhysChapTab('biblio')">3 · PDF &amp; Docs Drive</button>
        </div>

        ${bodyHtml}
      </section>
    `;
  };

  window.afterRenderPhysChapitre = function (root) {
    renderMathPhys(root);
    if (window.state.physChapTab === 'biblio') {
      const slot = document.getElementById('phys-chap-biblio-slot');
      const chId = window.state.physChapId;
      const meta = getPhysMetaById(chId);
      if (!slot || !meta) return;
      loadBiblioAll().then(all => {
        const phys = all.filter(it => it.subj === 'physique');
        const exact = phys.filter(it => it.ch === chId);
        const partWide = phys.filter(it => it.part === meta.part && (!it.ch || it.ch === ''));
        const combined = exact.concat(partWide);
        const grpCours = combined.filter(it => (TYPE_META[it.type] || {}).cat === 'cours');
        const grpTd = combined.filter(it => (TYPE_META[it.type] || {}).cat === 'td');
        const grpEval = combined.filter(it => (TYPE_META[it.type] || {}).cat === 'eval' || (TYPE_META[it.type] || {}).cat === 'other');

        const renderBucket = (title, color, arr) => `
          <div class="bloc">
            <div class="flex items-center justify-between gap-2 mb-3">
              <h2 style="color:${color};margin:0">${title}</h2>
              <span class="text-xs font-mono-code px-2.5 py-0.5 rounded-full" style="background:${color}22;color:${color}">${arr.length}</span>
            </div>
            ${arr.length ? `<div class="space-y-2">${arr.map(renderBiblioRow).join('')}</div>`
                         : `<p class="text-xs" style="color:var(--text-muted)">Aucune ressource spécifique dans cette catégorie.</p>`}
          </div>
        `;

        slot.innerHTML = `
          <div class="obs-card rounded-2xl p-4 flex flex-wrap items-center justify-between gap-3">
            <div class="text-xs sm:text-sm" style="color:var(--text-secondary)">
              <strong style="color:var(--text-primary)">${combined.length} PDF &amp; documents</strong> du Drive liés au chapitre <strong>${escHtml(meta.code)}</strong> et à sa partie (dont ${exact.length} ciblés sur ce chapitre).
            </div>
            <button onclick="openBiblioFiltered('physique', '${meta.part}')" class="puce text-xs">📚 Ouvrir dans la Bibliographie complète →</button>
          </div>
          ${renderBucket('Cours & Résumés (PDF / Docs)', '#06B6D4', grpCours)}
          ${renderBucket('TD & Corrigés (PDF / Docs)', '#6366F1', grpTd)}
          ${renderBucket('DS, DM, Problèmes & Concours (PDF / Docs)', '#F59E0B', grpEval)}
        `;
      }).catch(() => {
        slot.innerHTML = '<div class="bloc text-sm text-rose-400">Impossible de charger <code>data/biblio_all.json</code>. Lancez le site via un serveur HTTP ou GitHub Pages.</div>';
      });
    }
  };

  /* ==========================================================================
     5. MODALE A4 PDF EXPORT (Cours, TD Énoncés, TD+Corrigés, Complet)
     ========================================================================== */
  let _pdfChId = null;
  let _pdfMode = 'cours';

  function buildPdfSheetHtml(chId, mode) {
    const meta = getPhysMetaById(chId);
    const content = window.PHYS_CONTENT && window.PHYS_CONTENT[chId];
    if (!meta || !content) return '';
    const part = getPhysPartById(meta.part) || { num: 1, name: 'Physique' };
    const svgHtml = (window.PHYS_META.SVGS && window.PHYS_META.SVGS[meta.svg]) || '';
    const modeTitles = {
      cours: 'Cours détaillé & Méthodologie',
      td: 'Feuille de TD — Énoncés & Pré-colle',
      td_corr: 'Feuille de TD — Énoncés & Corrigés détaillés',
      all: 'Polycopié complet — Cours & TD corrigés'
    };

    let inner = '';
    if (mode === 'cours' || mode === 'all') {
      inner += `
        <div class="pdf-formula-box">
          <div class="pdf-kicker">Formules clés à maîtriser</div>
          <div class="pdf-math-center">${renderTexDisplay(content.formula)}</div>
        </div>
        ${svgHtml ? `<div class="pdf-svg-box">${svgHtml}</div>` : ''}
        ${(content.sections || []).map(s => `
          <div class="pdf-section">
            <h2>${escHtml(s.title)}</h2>
            ${s.html}
          </div>
        `).join('')}
      `;
    }

    if (mode === 'td' || mode === 'td_corr' || mode === 'all') {
      const showSol = (mode === 'td_corr' || mode === 'all');
      if (mode === 'all') inner += '<div class="pdf-page-break"></div>';
      if (content.colles && content.colles.length) {
        inner += `
          <div class="pdf-section">
            <h2>Questions de cours &amp; Pré-colle</h2>
            <ol class="pdf-colles">
              ${content.colles.map(c => `<li><strong>${c.q}</strong>${showSol ? `<div class="pdf-sol"><em>Réponse :</em> ${c.a}</div>` : ''}</li>`).join('')}
            </ol>
          </div>
        `;
      }
      inner += `
        <div class="pdf-section">
          <h2>Travaux Dirigés — Exercices progressifs</h2>
          ${(content.tds || []).map((ex, i) => `
            <div class="pdf-exo">
              <div class="pdf-exo-head">
                <strong>Exercice ${i + 1} — ${escHtml(ex.title)}</strong>
                <span>Palier ${ex.lvl}/4 · ${escHtml(ex.src || 'MPSI')} · ${ex.mins || 15} min</span>
              </div>
              <div class="pdf-exo-stmt">${ex.statement}</div>
              ${(!showSol && ex.hints && ex.hints.length) ? `<div class="pdf-hints"><em>Indications :</em> ${ex.hints.join(' • ')}</div>` : ''}
              ${showSol ? `
                <div class="pdf-sol">
                  <div class="pdf-sol-title">Corrigé détaillé</div>
                  <div>${ex.solution}</div>
                  ${ex.result ? `<div class="pdf-res-box">${renderTexDisplay(ex.result)}</div>` : ''}
                  ${ex.tip ? `<div class="pdf-tip"><strong>Méthode / Colleur :</strong> ${ex.tip}</div>` : ''}
                </div>
              ` : ''}
            </div>
          `).join('')}
        </div>
      `;
    }

    return `
      <div class="pdf-header">
        <div>
          <div class="pdf-brand">Prof. Saad • CPGE MPSI — Physique (Programme Officiel 2026–2027)</div>
          <div class="pdf-sub">Partie ${part.num} : ${escHtml(part.name)} • Chapitre ${escHtml(meta.code)}</div>
        </div>
        <div class="pdf-badge">${escHtml(modeTitles[mode] || 'Document')}</div>
      </div>
      <h1 class="pdf-title">${escHtml(meta.code)} · ${escHtml(meta.title)}</h1>
      ${inner}
      <div class="pdf-footer">
        <span>Sources : ${escHtml((meta.sources || []).join(' · '))}</span>
        <span>Portail Prof. Saad — CPGE MPSI</span>
      </div>
    `;
  }

  window.openPhysPdf = function (chId, mode) {
    _pdfChId = chId;
    _pdfMode = mode || 'cours';
    const modal = document.getElementById('phys-pdf-modal');
    const sheet = document.getElementById('phys-pdf-sheet');
    if (!modal || !sheet) return;
    sheet.innerHTML = buildPdfSheetHtml(_pdfChId, _pdfMode);
    renderMathPhys(sheet);
    document.querySelectorAll('#phys-pdf-modal [data-pdf-mode]').forEach(btn => {
      const active = btn.getAttribute('data-pdf-mode') === _pdfMode;
      btn.style.background = active ? '#06B6D4' : 'var(--bg-elevated)';
      btn.style.color = active ? '#04222a' : 'var(--text-primary)';
      btn.style.borderColor = active ? '#06B6D4' : 'var(--border-strong)';
      btn.style.fontWeight = active ? '700' : '500';
    });
    modal.classList.add('open');
    document.body.classList.add('pdf-modal-open');
  };

  window.switchPhysPdfMode = function (mode) {
    if (_pdfChId) window.openPhysPdf(_pdfChId, mode);
  };

  window.closePhysPdf = function () {
    const modal = document.getElementById('phys-pdf-modal');
    if (modal) modal.classList.remove('open');
    document.body.classList.remove('pdf-modal-open');
  };

  window.downloadPhysPdfFile = function () {
    const sheet = document.getElementById('phys-pdf-sheet');
    const btn = document.getElementById('phys-pdf-dl-btn');
    const meta = getPhysMetaById(_pdfChId);
    if (!sheet || !meta) return;
    if (typeof window.html2pdf !== 'function') {
      if (typeof window.showToast === 'function') window.showToast('Mode impression vectorielle ouvert (Enregistrer en PDF)');
      window.print();
      return;
    }
    const slug = meta.code.replace(/\./g, '_') + '_' + _pdfMode;
    const filename = 'MPSI_Physique_Ch' + slug + '.pdf';
    if (btn) { btn.disabled = true; btn.textContent = '⏳ Génération PDF…'; }
    const opt = {
      margin: [10, 10, 12, 10],
      filename: filename,
      image: { type: 'jpeg', quality: 0.96 },
      html2canvas: { scale: 2, useCORS: true, backgroundColor: '#ffffff', logging: false },
      jsPDF: { unit: 'mm', format: 'a4', orientation: 'portrait' },
      pagebreak: { mode: ['avoid-all', 'css', 'legacy'] }
    };
    window.html2pdf().set(opt).from(sheet).save()
      .then(() => {
        if (typeof window.showToast === 'function') window.showToast('⬇ PDF téléchargé : ' + filename);
      })
      .catch(() => {
        if (typeof window.showToast === 'function') window.showToast('Utilisez « Imprimer / PDF Vectoriel » en alternative');
      })
      .finally(() => {
        if (btn) { btn.disabled = false; btn.textContent = '⬇ Télécharger .pdf'; }
      });
  };

  /* ==========================================================================
     6. ESPACE INDÉPENDANT BIBLIOGRAPHIE (PDF & DOCS DRIVE · ÉCOLES · LEÇONS)
     ========================================================================== */
  const bibState = {
    subj: 'all',       // 'all' | 'physique' | 'maths' | 'chimie' | 'si'
    groupBy: 'lecon',  // 'lecon' | 'ecole' | 'type'
    school: 'all',
    typeCat: 'all',    // 'all' | 'cours' | 'td' | 'ds' | 'dm' | 'probleme' | 'other'
    part: 'all',
    search: '',
    expanded: {}
  };

  window.openBiblioFiltered = function (subj, part) {
    bibState.subj = subj || 'all';
    bibState.part = part || 'all';
    bibState.groupBy = 'lecon';
    bibState.school = 'all';
    bibState.typeCat = 'all';
    bibState.search = '';
    window.navigate('bibliographie');
  };

  function matchTypeFilter(itemType, filterCat) {
    if (filterCat === 'all') return true;
    if (filterCat === 'cours') return itemType === 'cours' || itemType === 'resume';
    if (filterCat === 'td') return itemType === 'td' || itemType === 'td_corr';
    if (filterCat === 'ds') return itemType === 'ds' || itemType === 'ds_corr';
    if (filterCat === 'dm') return itemType === 'dm' || itemType === 'dm_corr';
    if (filterCat === 'probleme') return itemType === 'probleme' || itemType === 'classique';
    if (filterCat === 'other') return itemType === 'colle' || itemType === 'livre';
    return itemType === filterCat;
  }

  function renderBiblioRow(it) {
    const tm = TYPE_META[it.type] || TYPE_META.cours;
    const sm = SUBJ_META[it.subj] || SUBJ_META.physique;
    const ext = (it.ext || 'PDF').toUpperCase();
    const sz = fmtSize(it.size);
    const chTag = it.ch ? `<span class="text-[10px] font-mono-code px-1.5 py-0.5 rounded border" style="border-color:var(--border-subtle);color:var(--text-muted)">${escHtml(it.ch.toUpperCase())}</span>` : '';

    return `
      <div class="bib-row flex flex-col sm:flex-row sm:items-center justify-between gap-2.5 p-3 rounded-xl border transition-colors"
           style="background:var(--bg-elevated);border-color:var(--border-subtle)">
        <div class="min-w-0 flex-1">
          <div class="flex flex-wrap items-center gap-1.5 mb-1">
            <span class="text-[10px] font-mono-code font-semibold px-2 py-0.5 rounded-full"
                  style="${ext === 'PDF' ? 'background:rgba(244,63,94,0.14);color:#FB7185' : 'background:rgba(56,189,248,0.14);color:#38BDF8'}">
              📄 ${escHtml(ext)}
            </span>
            <span class="text-[10px] font-mono-code font-semibold px-2 py-0.5 rounded-full"
                  style="background:${tm.bg};color:${tm.color}">${tm.label}</span>
            ${bibState.subj === 'all' ? `<span class="text-[10px] font-mono-code px-2 py-0.5 rounded-full" style="background:${sm.accent}20;color:${sm.accent}">${sm.short}</span>` : ''}
            <button type="button" onclick="bibQuickSchool('${escHtml(it.school)}')"
                    title="Filtrer sur cette école / source"
                    class="text-[10px] font-mono-code px-2 py-0.5 rounded-full border hover:border-cyan-400 transition-colors"
                    style="background:var(--bg-surface);border-color:var(--border-subtle);color:var(--text-secondary)">🏫 ${escHtml(it.school)}</button>
            ${chTag}
            ${sz ? `<span class="text-[10px] font-mono-code" style="color:var(--text-muted)">${sz}</span>` : ''}
          </div>
          <div class="text-xs sm:text-sm font-medium leading-snug break-words" style="color:var(--text-primary)">${escHtml(it.title)}</div>
          ${it.folder ? `<div class="text-[11px] font-mono-code truncate mt-0.5" style="color:var(--text-muted)">${escHtml(it.folder)}</div>` : ''}
        </div>
        <a href="${escHtml(it.url)}" target="_blank" rel="noopener noreferrer"
           class="shrink-0 inline-flex items-center justify-center gap-1.5 px-3 py-1.5 rounded-lg text-xs font-semibold border transition-all hover:border-cyan-400"
           style="background:var(--bg-surface);border-color:var(--border-strong);color:var(--text-primary)">
          <span>Ouvrir ${escHtml(ext)}</span><span>↗</span>
        </a>
      </div>
    `;
  }

  function renderBiblioSubColumn(title, color, items, grpKey) {
    if (!items.length) return '';
    const limit = bibState.expanded[grpKey] ? items.length : 12;
    const shown = items.slice(0, limit);
    const rest = items.length - shown.length;
    return `
      <div class="mt-3 pt-3 border-t" style="border-color:var(--border-subtle)">
        <div class="flex flex-wrap items-center justify-between gap-2 mb-2.5">
          <div class="flex items-center gap-2">
            <span class="w-2 h-2 rounded-full" style="background:${color}"></span>
            <h4 class="text-xs sm:text-sm font-semibold" style="color:${color}">${title}</h4>
          </div>
          <span class="text-[11px] font-mono-code" style="color:var(--text-muted)">${items.length} document${items.length > 1 ? 's' : ''}</span>
        </div>
        <div class="space-y-2">${shown.map(renderBiblioRow).join('')}</div>
        ${rest > 0 ? `<button onclick="bibExpandGroup('${escHtml(grpKey)}')" class="puce text-xs mt-2.5">+ Afficher les ${rest} autres documents</button>` : ''}
      </div>
    `;
  }

  function getFilteredBiblio() {
    const all = window.BIBLIO_ALL || [];
    const q = normTxt(bibState.search.trim());
    return all.filter(it => {
      if (bibState.subj !== 'all' && it.subj !== bibState.subj) return false;
      if (bibState.part !== 'all' && it.part !== bibState.part) return false;
      if (bibState.school !== 'all' && it.school !== bibState.school) return false;
      if (!matchTypeFilter(it.type, bibState.typeCat)) return false;
      if (q) {
        const hay = normTxt(it.title + ' ' + it.school + ' ' + (it.folder || '') + ' ' + (it.ch || '') + ' ' + it.type + ' ' + it.subj + ' ' + (it.ext || ''));
        if (!hay.includes(q)) return false;
      }
      return true;
    });
  }

  function getPartLabel(subj, part) {
    const m = PART_LABELS[subj] || {};
    if (m[part]) return m[part];
    return 'Autres documents · ' + (SUBJ_META[subj] ? SUBJ_META[subj].label : subj);
  }

  function renderBiblioResultsOnly() {
    const box = document.getElementById('biblio-results-container');
    const countEl = document.getElementById('biblio-filtered-count');
    if (!box) return;
    if (!Array.isArray(window.BIBLIO_ALL)) {
      box.innerHTML = '<div class="obs-card rounded-2xl p-8 text-center text-sm" style="color:var(--text-secondary)">Chargement de l’index PDF &amp; Docs…</div>';
      return;
    }

    const items = getFilteredBiblio();
    if (countEl) {
      const nCours = items.filter(x => (TYPE_META[x.type] || {}).cat === 'cours').length;
      const nTd = items.filter(x => (TYPE_META[x.type] || {}).cat === 'td').length;
      const nEval = items.length - nCours - nTd;
      countEl.textContent = `${items.length} PDF / document${items.length > 1 ? 's' : ''} affiché${items.length > 1 ? 's' : ''} (${nCours} Cours · ${nTd} TD · ${nEval} DS/DM/Pb/Colles)`;
    }

    if (!items.length) {
      box.innerHTML = `
        <div class="obs-card rounded-2xl p-10 text-center">
          <p class="text-base font-semibold mb-2">Aucun document ne correspond à ces filtres</p>
          <p class="text-xs mb-4" style="color:var(--text-secondary)">Essayez de réinitialiser l’école, le type ou la recherche.</p>
          <button onclick="bibResetFilters()" class="puce text-xs">↺ Réinitialiser tous les filtres</button>
        </div>
      `;
      return;
    }

    if (bibState.groupBy === 'lecon') {
      const map = new Map();
      const partOrder = ['p1','p2','p3','p4','p5','p6','m1','m2','m3','m4','m5','m6','c1','c2','c3','s1','s2','s3','gen','spe'];
      const subjOrder = ['physique','maths','chimie','si'];
      items.forEach(it => {
        const key = it.subj + '|' + (it.part || 'gen');
        if (!map.has(key)) map.set(key, { subj: it.subj, part: it.part || 'gen', items: [] });
        map.get(key).items.push(it);
      });
      const groups = Array.from(map.values()).sort((a, b) => {
        const sa = subjOrder.indexOf(a.subj), sb = subjOrder.indexOf(b.subj);
        if (sa !== sb) return sa - sb;
        const pa = partOrder.indexOf(a.part), pb = partOrder.indexOf(b.part);
        return (pa === -1 ? 99 : pa) - (pb === -1 ? 99 : pb);
      });

      box.innerHTML = groups.map((g, gi) => {
        const sm = SUBJ_META[g.subj] || SUBJ_META.physique;
        const label = getPartLabel(g.subj, g.part);
        const cours = g.items.filter(x => (TYPE_META[x.type] || {}).cat === 'cours');
        const td = g.items.filter(x => (TYPE_META[x.type] || {}).cat === 'td');
        const evals = g.items.filter(x => (TYPE_META[x.type] || {}).cat === 'eval' || (TYPE_META[x.type] || {}).cat === 'other');
        const gk = 'lec_' + g.subj + '_' + g.part;
        const isOpen = gi < 3 || bibState.search.trim().length > 0 || bibState.part !== 'all';

        let chQuickBar = '';
        if (g.subj === 'physique' && /^p[1-6]$/.test(g.part) && window.PHYS_META) {
          const chs = window.PHYS_META.CHAPTERS.filter(c => c.part === g.part);
          chQuickBar = `
            <div class="flex flex-wrap gap-1.5 mt-2 mb-1">
              ${chs.map(c => {
                const cnt = g.items.filter(x => x.ch === c.id).length;
                const fn = OPT_MAP[c.id] ? `ouvrirChapitre('${OPT_MAP[c.id]}')` : `ouvrirChapitrePhysique('${c.id}')`;
                return `<button onclick="${fn}" class="text-[11px] font-mono-code px-2 py-0.5 rounded-lg border hover:border-cyan-400 transition-colors"
                                style="background:var(--bg-surface);border-color:var(--border-subtle);color:var(--text-secondary)">
                          ${c.code} · ${escHtml(c.title.slice(0, 28))}${c.title.length > 28 ? '…' : ''}${cnt ? ` <strong style="color:${sm.accent}">(${cnt})</strong>` : ''}
                        </button>`;
              }).join('')}
            </div>
          `;
        }

        return `
          <details class="obs-card rounded-2xl p-4 sm:p-5 mb-4" ${isOpen ? 'open' : ''}>
            <summary class="cursor-pointer list-none flex flex-wrap items-center justify-between gap-2">
              <div class="flex flex-wrap items-center gap-2.5">
                <span class="text-[10px] font-mono-code uppercase font-semibold px-2.5 py-0.5 rounded-full" style="background:${sm.accent}22;color:${sm.accent}">${sm.label}</span>
                <h3 class="text-sm sm:text-base font-bold" style="color:var(--text-primary)">${escHtml(label)}</h3>
              </div>
              <div class="flex items-center gap-2 text-[11px] font-mono-code" style="color:var(--text-secondary)">
                ${cours.length ? `<span class="px-2 py-0.5 rounded" style="background:rgba(6,182,212,0.14);color:#06B6D4">${cours.length} Cours</span>` : ''}
                ${td.length ? `<span class="px-2 py-0.5 rounded" style="background:rgba(99,102,241,0.15);color:#818CF8">${td.length} TD</span>` : ''}
                ${evals.length ? `<span class="px-2 py-0.5 rounded" style="background:rgba(245,158,11,0.14);color:#F59E0B">${evals.length} DS/DM/Pb</span>` : ''}
              </div>
            </summary>
            ${chQuickBar}
            ${renderBiblioSubColumn('Cours & Résumés (PDF / Docs)', '#06B6D4', cours, gk + '_c')}
            ${renderBiblioSubColumn('TD & Corrigés de TD (PDF / Docs)', '#818CF8', td, gk + '_t')}
            ${renderBiblioSubColumn('DS, DM/DL, Problèmes, Classiques & Colles (PDF / Docs)', '#F59E0B', evals, gk + '_e')}
          </details>
        `;
      }).join('');

    } else if (bibState.groupBy === 'ecole') {
      const map = new Map();
      items.forEach(it => {
        const sc = it.school || 'Autre';
        if (!map.has(sc)) map.set(sc, []);
        map.get(sc).push(it);
      });
      const schools = Array.from(map.entries()).sort((a, b) => b[1].length - a[1].length);

      box.innerHTML = schools.map(([sc, arr], gi) => {
        const cours = arr.filter(x => (TYPE_META[x.type] || {}).cat === 'cours');
        const td = arr.filter(x => (TYPE_META[x.type] || {}).cat === 'td');
        const evals = arr.filter(x => (TYPE_META[x.type] || {}).cat === 'eval' || (TYPE_META[x.type] || {}).cat === 'other');
        const gk = 'sch_' + gi;
        const isOpen = gi < 3 || bibState.search.trim().length > 0 || bibState.school !== 'all';

        return `
          <details class="obs-card rounded-2xl p-4 sm:p-5 mb-4" ${isOpen ? 'open' : ''}>
            <summary class="cursor-pointer list-none flex flex-wrap items-center justify-between gap-2">
              <div class="flex flex-wrap items-center gap-2.5">
                <span class="text-base">🏫</span>
                <h3 class="text-sm sm:text-base font-bold" style="color:var(--text-primary)">${escHtml(sc)}</h3>
              </div>
              <div class="flex items-center gap-2 text-[11px] font-mono-code">
                <span class="px-2.5 py-0.5 rounded-full font-semibold" style="background:var(--bg-elevated);color:var(--text-primary)">${arr.length} docs</span>
                ${cours.length ? `<span style="color:#06B6D4">${cours.length} Cours</span>` : ''}
                ${td.length ? `<span style="color:#818CF8">${td.length} TD</span>` : ''}
                ${evals.length ? `<span style="color:#F59E0B">${evals.length} DS/Pb</span>` : ''}
              </div>
            </summary>
            ${renderBiblioSubColumn('Cours & Résumés', '#06B6D4', cours, gk + '_c')}
            ${renderBiblioSubColumn('TD & Corrigés', '#818CF8', td, gk + '_t')}
            ${renderBiblioSubColumn('DS, DM/DL, Problèmes, Classiques & Colles', '#F59E0B', evals, gk + '_e')}
          </details>
        `;
      }).join('');

    } else {
      const buckets = [
        { k: 'cours',    title: 'Cours complets',          color: '#06B6D4', types: ['cours'] },
        { k: 'resume',   title: 'Résumés & Fiches méthodes', color: '#38BDF8', types: ['resume'] },
        { k: 'td',       title: 'Travaux Dirigés (Énoncés)', color: '#6366F1', types: ['td'] },
        { k: 'td_corr',  title: 'Corrigés de TD',          color: '#10B981', types: ['td_corr'] },
        { k: 'ds',       title: 'Devoirs Surveillés (DS & Corrigés)', color: '#F59E0B', types: ['ds', 'ds_corr'] },
        { k: 'dm',       title: 'Devoirs Maison / Libres (DM & DL)', color: '#A855F7', types: ['dm', 'dm_corr'] },
        { k: 'probleme', title: 'Problèmes & Classiques Concours', color: '#EC4899', types: ['probleme', 'classique'] },
        { k: 'other',    title: 'Colles, Oraux & Livres',  color: '#14B8A6', types: ['colle', 'livre'] }
      ];

      box.innerHTML = buckets.map((b, bi) => {
        const arr = items.filter(x => b.types.includes(x.type));
        if (!arr.length) return '';
        const gk = 'typ_' + b.k;
        const limit = bibState.expanded[gk] ? arr.length : 18;
        const shown = arr.slice(0, limit);
        const rest = arr.length - shown.length;
        return `
          <details class="obs-card rounded-2xl p-4 sm:p-5 mb-4" ${bi < 2 || bibState.search.trim().length > 0 ? 'open' : ''}>
            <summary class="cursor-pointer list-none flex flex-wrap items-center justify-between gap-2">
              <div class="flex items-center gap-2.5">
                <span class="w-2.5 h-2.5 rounded-full" style="background:${b.color}"></span>
                <h3 class="text-sm sm:text-base font-bold" style="color:${b.color}">${b.title}</h3>
              </div>
              <span class="text-xs font-mono-code" style="color:var(--text-secondary)">${arr.length} document${arr.length > 1 ? 's' : ''}</span>
            </summary>
            <div class="space-y-2 mt-3">${shown.map(renderBiblioRow).join('')}</div>
            ${rest > 0 ? `<button onclick="bibExpandGroup('${gk}')" class="puce text-xs mt-3">+ Afficher les ${rest} autres</button>` : ''}
          </details>
        `;
      }).join('');
    }
  }

  function populateSchoolSelect() {
    const sel = document.getElementById('biblio-school-select');
    if (!sel || !Array.isArray(window.BIBLIO_ALL)) return;
    const pool = window.BIBLIO_ALL.filter(it => bibState.subj === 'all' || it.subj === bibState.subj);
    const counts = new Map();
    pool.forEach(it => counts.set(it.school, (counts.get(it.school) || 0) + 1));
    const list = Array.from(counts.entries()).sort((a, b) => b[1] - a[1]);
    if (bibState.school !== 'all' && !counts.has(bibState.school)) bibState.school = 'all';
    sel.innerHTML = `<option value="all">Toutes les écoles (${list.length})</option>` +
      list.map(([sc, n]) => `<option value="${escHtml(sc)}" ${bibState.school === sc ? 'selected' : ''}>${escHtml(sc)} (${n})</option>`).join('');
  }

  function updateBiblioKpisAndTabs() {
    const all = window.BIBLIO_ALL || [];
    const totalEl = document.getElementById('bib-kpi-total');
    const coursEl = document.getElementById('bib-kpi-cours');
    const tdEl = document.getElementById('bib-kpi-td');
    const schEl = document.getElementById('bib-kpi-schools');
    if (totalEl) totalEl.textContent = all.length;
    if (coursEl) coursEl.textContent = all.filter(x => (TYPE_META[x.type] || {}).cat === 'cours').length;
    if (tdEl) tdEl.textContent = all.filter(x => (TYPE_META[x.type] || {}).cat === 'td').length;
    if (schEl) schEl.textContent = new Set(all.map(x => x.school)).size;

    ['all', 'physique', 'maths', 'chimie', 'si'].forEach(k => {
      const b = document.getElementById('bib-subj-cnt-' + k);
      if (b) b.textContent = k === 'all' ? all.length : all.filter(x => x.subj === k).length;
    });
  }

  window.bibSetSubj = function (s) {
    bibState.subj = s;
    bibState.part = 'all';
    bibState.school = 'all';
    bibState.expanded = {};
    window.render();
  };
  window.bibSetGroup = function (g) { bibState.groupBy = g; bibState.expanded = {}; window.render(); };
  window.bibSetType = function (t) { bibState.typeCat = t; bibState.expanded = {}; window.render(); };
  window.bibSetSchool = function (sc) { bibState.school = sc; bibState.expanded = {}; renderBiblioResultsOnly(); };
  window.bibQuickSchool = function (sc) {
    bibState.school = (bibState.school === sc) ? 'all' : sc;
    const sel = document.getElementById('biblio-school-select');
    if (sel) sel.value = bibState.school;
    renderBiblioResultsOnly();
    window.scrollTo({ top: 180, behavior: 'smooth' });
  };
  window.bibOnSearch = function (val) { bibState.search = val; renderBiblioResultsOnly(); };
  window.bibExpandGroup = function (gk) { bibState.expanded[gk] = true; renderBiblioResultsOnly(); };
  window.bibResetFilters = function () {
    bibState.subj = 'all'; bibState.part = 'all'; bibState.school = 'all';
    bibState.typeCat = 'all'; bibState.search = '';
    bibState.expanded = {};
    window.render();
  };

  window.renderBibliographiePage = function () {
    const subjTabs = ['all', 'physique', 'maths', 'chimie', 'si'];
    const groupModes = [
      { id: 'lecon', label: '📚 Par Leçon / Cours' },
      { id: 'ecole', label: '🏫 Par École' },
      { id: 'type',  label: '📂 Par Type (Cours · TD · DS)' }
    ];
    const typePills = [
      { id: 'all', label: 'Tous types' },
      { id: 'cours', label: 'Cours & Résumés' },
      { id: 'td', label: 'TD & Corrigés' },
      { id: 'ds', label: 'DS' },
      { id: 'dm', label: 'DM / DL' },
      { id: 'probleme', label: 'Problèmes & Classiques' },
      { id: 'other', label: 'Colles & Livres' }
    ];

    const hasFilter = bibState.subj !== 'all' || bibState.part !== 'all' || bibState.school !== 'all' ||
                      bibState.typeCat !== 'all' || bibState.search.trim() !== '';

    return `
      <section class="fade-in">
        <!-- Retour -->
        <div class="flex items-center justify-between mb-5">
          <button onclick="navigate('home')" class="inline-flex items-center gap-2 text-xs sm:text-sm font-medium hover:text-indigo-400 transition-colors" style="color:var(--text-secondary)">
            <span>←</span><span>Retour à l’accueil</span>
          </button>
          <span class="text-[11px] font-mono-code px-2.5 py-1 rounded-full border" style="background:var(--bg-surface);border-color:var(--border-subtle);color:var(--text-secondary)">
            Espace indépendant · PDF &amp; Docs Drive
          </span>
        </div>

        <!-- Bannière Bibliographie -->
        <div class="obs-card rounded-3xl p-6 sm:p-8 mb-6 relative overflow-hidden">
          <div class="absolute -top-20 -right-16 w-72 h-72 rounded-full opacity-15 blur-3xl pointer-events-none" style="background: linear-gradient(135deg, #06B6D4, #6366F1);"></div>
          <div class="relative z-10">
            <div class="inline-flex items-center gap-2 px-3 py-1 rounded-full border text-[11px] font-mono-code uppercase tracking-wider mb-3"
                 style="background:var(--bg-elevated);border-color:var(--border-strong);color:#06B6D4">
              <span>📚 Bibliothèque PDF &amp; Docs CPGE MPSI</span>
            </div>
            <h1 class="text-2xl sm:text-4xl font-bold tracking-tight mb-2">Bibliographie PDF &amp; Documents — Drive</h1>
            <p class="text-xs sm:text-sm max-w-3xl leading-relaxed mb-5" style="color:var(--text-secondary)">
              Tous les <strong>PDF et documents</strong> de ton Google Drive <em>Resources</em> (LYMED MPSI 1 &amp; 2, LYDEX Benguerir, Ibn Timiya Marrakech, Moulay Youssef Rabat, LLG, CPGE France, Banque IDIR, Klub Prépa SII…), classés par <strong>Matière</strong>, par <strong>École</strong>, par <strong>Leçon / Cours</strong> et par <strong>Type</strong> (Cours, Résumés, TD, Corrigés, DS, DM/DL, Problèmes, Classiques, Colles &amp; Livres).
            </p>

            <!-- KPIs -->
            <div class="grid grid-cols-2 sm:grid-cols-4 gap-3">
              <div class="rounded-2xl p-3.5 border" style="background:var(--bg-elevated);border-color:var(--border-subtle)">
                <div id="bib-kpi-total" class="text-xl sm:text-2xl font-bold font-mono-code text-cyan-400">…</div>
                <div class="text-[11px]" style="color:var(--text-secondary)">PDF &amp; Docs indexés</div>
              </div>
              <div class="rounded-2xl p-3.5 border" style="background:var(--bg-elevated);border-color:var(--border-subtle)">
                <div id="bib-kpi-cours" class="text-xl sm:text-2xl font-bold font-mono-code text-indigo-400">…</div>
                <div class="text-[11px]" style="color:var(--text-secondary)">Cours &amp; Résumés</div>
              </div>
              <div class="rounded-2xl p-3.5 border" style="background:var(--bg-elevated);border-color:var(--border-subtle)">
                <div id="bib-kpi-td" class="text-xl sm:text-2xl font-bold font-mono-code text-emerald-400">…</div>
                <div class="text-[11px]" style="color:var(--text-secondary)">TD &amp; Corrigés</div>
              </div>
              <div class="rounded-2xl p-3.5 border" style="background:var(--bg-elevated);border-color:var(--border-subtle)">
                <div id="bib-kpi-schools" class="text-xl sm:text-2xl font-bold font-mono-code text-amber-400">…</div>
                <div class="text-[11px]" style="color:var(--text-secondary)">Écoles &amp; banques</div>
              </div>
            </div>
          </div>
        </div>

        <!-- Onglets Matières -->
        <div class="flex flex-wrap items-center gap-2 mb-4">
          ${subjTabs.map(k => {
            const sm = SUBJ_META[k];
            const active = bibState.subj === k;
            return `
              <button onclick="bibSetSubj('${k}')"
                      class="px-3.5 py-2 rounded-xl border text-xs sm:text-sm font-medium transition-all flex items-center gap-2"
                      style="${active
                        ? `background:${sm.accent};border-color:${sm.accent};color:#fff;font-weight:700;`
                        : `background:var(--bg-surface);border-color:var(--border-subtle);color:var(--text-primary);`}">
                <span>${sm.label}</span>
                <span id="bib-subj-cnt-${k}" class="text-[10px] font-mono-code px-1.5 py-0.5 rounded-full"
                      style="${active ? 'background:rgba(255,255,255,0.22);color:#fff' : 'background:var(--bg-elevated);color:var(--text-secondary)'}">…</span>
              </button>
            `;
          }).join('')}
        </div>

        <!-- Panneau de Contrôle (Mode d'organisation + Filtres) -->
        <div class="obs-card rounded-2xl p-4 sm:p-5 mb-6 space-y-4">
          <!-- Mode d'organisation -->
          <div class="flex flex-wrap items-center justify-between gap-3">
            <div class="flex flex-wrap items-center gap-1.5 p-1 rounded-xl border" style="background:var(--bg-main);border-color:var(--border-subtle)">
              ${groupModes.map(m => `
                <button onclick="bibSetGroup('${m.id}')"
                        class="px-3 py-1.5 rounded-lg text-xs font-medium transition-all"
                        style="${bibState.groupBy === m.id ? 'background:#06B6D4;color:#04222a;font-weight:700' : 'color:var(--text-secondary)'}">
                  ${m.label}
                </button>
              `).join('')}
            </div>
            <span class="text-[11px] font-mono-code" style="color:var(--text-muted)">100 % PDF &amp; Documents Google Drive</span>
          </div>

          <!-- Recherche + École -->
          <div class="grid grid-cols-1 md:grid-cols-3 gap-3">
            <div class="md:col-span-2 relative">
              <input id="biblio-search-input" type="search" value="${escHtml(bibState.search)}"
                     oninput="bibOnSearch(this.value)"
                     placeholder="Rechercher un PDF ou doc par leçon, école, type (ex. : Gauss, LYMED, LYDEX, Benkerroum, matrices, DS 2024…)"
                     class="w-full rounded-xl px-4 py-2.5 text-sm border focus:outline-none focus:border-cyan-400"
                     style="background:var(--bg-elevated);border-color:var(--border-strong);color:var(--text-primary)" />
            </div>
            <div>
              <select id="biblio-school-select" onchange="bibSetSchool(this.value)" aria-label="Filtrer par école"
                      class="w-full rounded-xl px-3.5 py-2.5 text-sm border focus:outline-none focus:border-cyan-400"
                      style="background:var(--bg-elevated);border-color:var(--border-strong);color:var(--text-primary)">
                <option value="all">Toutes les écoles</option>
              </select>
            </div>
          </div>

          <!-- Filtres par Type -->
          <div class="flex flex-wrap items-center justify-between gap-2">
            <div class="flex flex-wrap items-center gap-1.5">
              ${typePills.map(tp => `
                <button onclick="bibSetType('${tp.id}')" class="puce text-xs"
                        style="${bibState.typeCat === tp.id ? 'background:var(--text-primary);color:var(--bg-main);border-color:var(--text-primary);font-weight:700' : ''}">
                  ${tp.label}
                </button>
              `).join('')}
            </div>
            <div class="flex items-center gap-2">
              ${bibState.part !== 'all' ? `<button onclick="bibState.part='all'; window.render()" class="puce text-xs" style="border-color:#06B6D4;color:#06B6D4">Partie : ${escHtml(bibState.part.toUpperCase())} ✕</button>` : ''}
              ${hasFilter ? `<button onclick="bibResetFilters()" class="text-xs font-medium text-rose-400 hover:underline">↺ Réinitialiser</button>` : ''}
            </div>
          </div>

          <div class="text-xs font-mono-code pt-1 border-t" style="border-color:var(--border-subtle);color:var(--text-muted)" id="biblio-filtered-count">
            Chargement des documents…
          </div>
        </div>

        <!-- Résultats groupés -->
        <div id="biblio-results-container">
          <div class="obs-card rounded-2xl p-8 text-center text-sm" style="color:var(--text-secondary)">Chargement de l’index PDF &amp; Docs…</div>
        </div>
      </section>
    `;
  };

  window.afterRenderBibliographie = function () {
    loadBiblioAll().then(() => {
      updateBiblioKpisAndTabs();
      populateSchoolSelect();
      renderBiblioResultsOnly();
    }).catch(() => {
      const box = document.getElementById('biblio-results-container');
      if (box) {
        box.innerHTML = '<div class="obs-card rounded-2xl p-6 text-sm text-rose-400">Impossible de charger <code>data/biblio_all.json</code>. Si vous ouvrez le fichier directement en <code>file://</code>, utilisez le lien GitHub Pages ou le serveur local HTTP.</div>';
      }
    });
  };

  // Expose helper for global progress display on Physique subject page
  window.physGlobalStats = physGlobalStats;
  window.physChapterStats = physChapterStats;
  window.renderMathPhys = renderMathPhys;
  window.bibState = bibState;
})();
