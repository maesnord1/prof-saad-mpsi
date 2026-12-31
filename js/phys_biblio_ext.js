/* ============================================================================
   Prof. Saad • CPGE MPSI — Moteur Multi-Matières (Physique 28, Chimie 10,
   SI 14, Info 9 · Export PDF A4) & Bibliothèque Scientifique Indépendante
   (PDFs locaux bibliotheque/ avec repli Google Drive, Favoris, Récents, Packs)
   ============================================================================ */
(function () {
  'use strict';

  const PHYS_PROG_KEY = 'profsaad_phys_prog_v1';
  const BIB_FAV_KEY   = 'profsaad_bib_favs_v1';
  const BIB_REC_KEY   = 'profsaad_bib_recent_v1';
  const OPT_MAP = { 'p2-1': 'opt1', 'p2-2': 'opt2', 'p2-3': 'opt3' };
  const MEC_MAP = { 'p3-1': 1, 'p3-2': 2, 'p3-3': 3, 'p3-4': 4, 'p3-5': 5, 'p3-6': 6, 'p3-7': 7, 'p3-8': 8 };

  function getBibFavs() {
    try {
      const a = JSON.parse(localStorage.getItem(BIB_FAV_KEY) || '[]');
      return Array.isArray(a) ? a : [];
    } catch (e) { return []; }
  }
  function saveBibFavs(arr) {
    try { localStorage.setItem(BIB_FAV_KEY, JSON.stringify(arr)); } catch (e) {}
  }
  function isBibFav(id) { return getBibFavs().includes(id); }

  function getBibRecent() {
    try {
      const a = JSON.parse(localStorage.getItem(BIB_REC_KEY) || '[]');
      return Array.isArray(a) ? a : [];
    } catch (e) { return []; }
  }
  function pushBibRecent(id) {
    const rec = getBibRecent().filter(x => x !== id);
    rec.unshift(id);
    try { localStorage.setItem(BIB_REC_KEY, JSON.stringify(rec.slice(0, 8))); } catch (e) {}
  }

  /* Catalogue ordonné des Cours / Leçons par Matière */
  const LESSONS = {
    physique: [
      { id: 'p1-1', part: 'p1', label: '1.1 · Électronique — ARQS & Lois générales', chap: 'p1-1' },
      { id: 'p1-2', part: 'p1', label: '1.2 · Électronique — Dipôles & Circuits linéaires', chap: 'p1-2' },
      { id: 'p1-3', part: 'p1', label: '1.3 · Électronique — Régime transitoire (RC, RL, RLC)', chap: 'p1-3' },
      { id: 'p1-4', part: 'p1', label: '1.4 · Électronique — Régime sinusoïdal forcé (RSF)', chap: 'p1-4' },
      { id: 'p1-5', part: 'p1', label: '1.5 · Électronique — Filtrage linéaire', chap: 'p1-5' },
      { id: 'p1-6', part: 'p1', label: '1.6 · Électronique — Amplificateur Linéaire Intégré (ALI)', chap: 'p1-6' },
      { id: 'p1-0', part: 'p1', label: 'Électronique — Problèmes, DS & Synthèses' },
      { id: 'p2-1', part: 'p2', label: '2.1 · Optique — Approximation géométrique & Rayon lumineux', chap: 'p2-1' },
      { id: 'p2-2', part: 'p2', label: '2.2 · Optique — Formation des images (Gauss, Lentilles, Miroirs)', chap: 'p2-2' },
      { id: 'p2-3', part: 'p2', label: '2.3 · Optique — Instruments & Dispositifs optiques', chap: 'p2-3' },
      { id: 'p2-0', part: 'p2', label: 'Optique — Problèmes, DS & Synthèses' },
      { id: 'p3-1', part: 'p3', label: '3.1 · Mécanique — Cinématique & Paramétrage du mouvement', chap: 'p3-1' },
      { id: 'p3-2', part: 'p3', label: '3.2 · Mécanique — Dynamique en référentiel galiléen', chap: 'p3-2' },
      { id: 'p3-3', part: 'p3', label: '3.3 · Mécanique — Puissance, Travail & Énergie (TEC)', chap: 'p3-3' },
      { id: 'p3-4', part: 'p3', label: '3.4 · Mécanique — Particules chargées dans E et B', chap: 'p3-4' },
      { id: 'p3-5', part: 'p3', label: '3.5 · Mécanique — Oscillateur linéaire 1 DDL', chap: 'p3-5' },
      { id: 'p3-6', part: 'p3', label: '3.6 · Mécanique — Théorème du moment cinétique', chap: 'p3-6' },
      { id: 'p3-7', part: 'p3', label: '3.7 · Mécanique — Forces centrales conservatives & Kepler', chap: 'p3-7' },
      { id: 'p3-8', part: 'p3', label: '3.8 · Mécanique — Dynamique en référentiel non galiléen', chap: 'p3-8' },
      { id: 'p3-0', part: 'p3', label: 'Mécanique — Problèmes, DS & Synthèses' },
      { id: 'p4-1', part: 'p4', label: '4.1 · Physique quantique — Introduction au monde quantique', chap: 'p4-1' },
      { id: 'p5-1', part: 'p5', label: '5.1 · Thermodynamique — Gaz parfait & Systèmes à l’équilibre', chap: 'p5-1' },
      { id: 'p5-2', part: 'p5', label: '5.2 · Thermodynamique — Statique des fluides', chap: 'p5-2' },
      { id: 'p5-3', part: 'p5', label: '5.3 · Thermodynamique — Premier principe (système fermé)', chap: 'p5-3' },
      { id: 'p5-4', part: 'p5', label: '5.4 · Thermodynamique — Second principe & Entropie', chap: 'p5-4' },
      { id: 'p5-5', part: 'p5', label: '5.5 · Thermodynamique — Changement d’état du corps pur', chap: 'p5-5' },
      { id: 'p5-6', part: 'p5', label: '5.6 · Thermodynamique — Machines thermiques', chap: 'p5-6' },
      { id: 'p5-0', part: 'p5', label: 'Thermodynamique — Problèmes, DS & Synthèses' },
      { id: 'p6-1', part: 'p6', label: '6.1 · Électromagnétisme — Champ & Potentiel électrostatiques', chap: 'p6-1' },
      { id: 'p6-2', part: 'p6', label: '6.2 · Électromagnétisme — Dipôle électrostatique', chap: 'p6-2' },
      { id: 'p6-3', part: 'p6', label: '6.3 · Électromagnétisme — Champ magnétostatique', chap: 'p6-3' },
      { id: 'p6-4', part: 'p6', label: '6.4 · Électromagnétisme — Dipôle magnétique', chap: 'p6-4' },
      { id: 'p6-0', part: 'p6', label: 'Électromagnétisme — Problèmes & Synthèses' },
      { id: 'p-ds', part: 'gen', label: 'DS, DM/DL & Résumés généraux Physique (toutes écoles)' },
      { id: 'p-spe', part: 'spe', label: 'Approfondissement Concours / Spé (Ondes, Induction, Solide, Thermique)' }
    ],
    maths: [
      { id: 'm-01', part: 'm1', label: '01 · Logique, Raisonnements & Récurrence' },
      { id: 'm-02', part: 'm3', label: '02 · Ensembles, Relations & Applications' },
      { id: 'm-03', part: 'm1', label: '03 · Calculs algébriques, Sommes, Produits & Trigonométrie' },
      { id: 'm-04', part: 'm1', label: '04 · Nombres complexes' },
      { id: 'm-05', part: 'm2', label: '05 · Fonctions usuelles & Étude de fonctions' },
      { id: 'm-06', part: 'm2', label: '06 · Primitives & Équations différentielles linéaires' },
      { id: 'm-07', part: 'm3', label: '07 · Nombres réels' },
      { id: 'm-08', part: 'm3', label: '08 · Suites numériques' },
      { id: 'm-09', part: 'm4', label: '09 · Limite & Continuité' },
      { id: 'm-10', part: 'm4', label: '10 · Dérivabilité & Fonctions convexes' },
      { id: 'm-11', part: 'm5', label: '11 · Analyse asymptotique & Développements limités' },
      { id: 'm-12', part: 'm3', label: '12 · Arithmétique dans ℤ' },
      { id: 'm-13', part: 'm5', label: '13 · Structures algébriques (Groupes, Anneaux, Corps)' },
      { id: 'm-14', part: 'm4', label: '14 · Polynômes & Fractions rationnelles' },
      { id: 'm-15', part: 'm3', label: '15 · Calcul matriciel & Systèmes linéaires' },
      { id: 'm-16', part: 'm5', label: '16 · Espaces vectoriels & Applications linéaires' },
      { id: 'm-17', part: 'm5', label: '17 · Dimension finie & Représentation matricielle' },
      { id: 'm-18', part: 'm5', label: '18 · Groupe symétrique & Déterminants' },
      { id: 'm-19', part: 'm5', label: '19 · Espaces préhilbertiens réels, Géométrie & Affines' },
      { id: 'm-20', part: 'm5', label: '20 · Séries numériques & Familles sommables' },
      { id: 'm-21', part: 'm6', label: '21 · Intégration sur un segment' },
      { id: 'm-22', part: 'm6', label: '22 · Dénombrement, Probabilités & Variables aléatoires' },
      { id: 'm-23', part: 'm4', label: '23 · Courbes paramétrées & Fonctions de 2 variables' },
      { id: 'm-spe', part: 'spe', label: 'Approfondissement Spé (EVN, Réduction, Séries de fonctions, Intégrales impropres)' },
      { id: 'm-ds', part: 'gen', label: 'DS, DM/DL, Problèmes, Colles & Livres Maths (toutes écoles)' }
    ],
    chimie: [
      { id: 'c-01', part: 'c1', label: '01 · Transformation chimique & Cinétique', chap: 'c1-1' },
      { id: 'c-02', part: 'c2', label: '02 · Atomistique (Atome H & Polyélectroniques)', chap: 'c2-1' },
      { id: 'c-03', part: 'c2', label: '03 · Architecture & Géométrie moléculaire (Lewis, VSEPR)', chap: 'c2-2' },
      { id: 'c-04', part: 'c2', label: '04 · Cristallographie & Solides cristallins', chap: 'c2-3' },
      { id: 'c-05', part: 'c3', label: '05 · Réactions acido-basiques & Solutions aqueuses', chap: 'c3-1' },
      { id: 'c-06', part: 'c3', label: '06 · Complexation & Précipitation', chap: 'c3-2' },
      { id: 'c-07', part: 'c3', label: '07 · Oxydoréduction & Diagrammes E-pH', chap: 'c3-4' },
      { id: 'c-08', part: 'gen', label: '08 · Thermochimie, Diagrammes binaires & Ellingham' },
      { id: 'c-ds', part: 'gen', label: 'DS, DM & Problèmes généraux Chimie' }
    ],
    si: [
      { id: 's-01', part: 's1', label: '01 · Étude des systèmes, Chaînes & Actionneurs', chap: 's1-1' },
      { id: 's-02', part: 's2', label: '02 · Liaisons & Agencement des solides', chap: 's2-1' },
      { id: 's-03', part: 's2', label: '03 · Cinématique du solide indéformable', chap: 's2-2' },
      { id: 's-04', part: 's2', label: '04 · Statique des solides & Actions mécaniques (PFS)', chap: 's2-3' },
      { id: 's-05', part: 's2', label: '05 · Cinétique, Dynamique & Énergétique' },
      { id: 's-06', part: 's2', label: '06 · Théorie des mécanismes, Mobilité & Hyperstatisme', chap: 's2-1' },
      { id: 's-07', part: 's3', label: '07 · Automatique & Asservissements (SLCI, Laplace, Bode)', chap: 's3-4' },
      { id: 's-08', part: 's3', label: '08 · Systèmes combinatoires, séquentiels (SED) & Codeurs', chap: 's3-2' },
      { id: 's-ds', part: 'gen', label: 'DS, DM/DL, Cours complets & Annales SI' }
    ]
  };

  const LESSON_LOOKUP = {};
  Object.keys(LESSONS).forEach(subj => {
    LESSONS[subj].forEach((l, idx) => {
      LESSON_LOOKUP[l.id] = { subj: subj, idx: idx, label: l.label, part: l.part, chap: l.chap || '' };
    });
  });

  const TYPE_META = {
    cours:     { label: 'Cours',       cat: 'cours', color: '#06B6D4', bg: 'rgba(6,182,212,0.15)' },
    resume:    { label: 'Résumé',      cat: 'cours', color: '#38BDF8', bg: 'rgba(56,189,248,0.15)' },
    td:        { label: 'TD',          cat: 'td',    color: '#6366F1', bg: 'rgba(99,102,241,0.16)' },
    td_corr:   { label: 'Corrigé TD',  cat: 'td',    color: '#10B981', bg: 'rgba(16,185,129,0.15)' },
    ds:        { label: 'DS',          cat: 'eval',  color: '#F59E0B', bg: 'rgba(245,158,11,0.16)' },
    ds_corr:   { label: 'Corrigé DS',  cat: 'eval',  color: '#F97316', bg: 'rgba(249,115,22,0.16)' },
    dm:        { label: 'DM / DL',     cat: 'eval',  color: '#A855F7', bg: 'rgba(168,85,247,0.16)' },
    dm_corr:   { label: 'Corrigé DM',  cat: 'eval',  color: '#C084FC', bg: 'rgba(192,132,252,0.16)' },
    probleme:  { label: 'Problème',    cat: 'eval',  color: '#EC4899', bg: 'rgba(236,72,153,0.15)' },
    classique: { label: 'Classique',   cat: 'eval',  color: '#F43F5E', bg: 'rgba(244,63,94,0.15)' },
    colle:     { label: 'Colle',       cat: 'eval',  color: '#14B8A6', bg: 'rgba(20,184,166,0.15)' },
    livre:     { label: 'Livre',       cat: 'cours', color: '#94A3B8', bg: 'rgba(148,163,184,0.16)' }
  };

  const SUBJ_META = {
    physique: { label: 'Physique',                short: 'Physique', accent: '#06B6D4', icon: '⚡' },
    maths:    { label: 'Mathématiques',           short: 'Maths',    accent: '#6366F1', icon: '📐' },
    chimie:   { label: 'Chimie',                  short: 'Chimie',   accent: '#10B981', icon: '🧪' },
    si:       { label: 'Sciences de l’Ingénieur', short: 'SI',       accent: '#F59E0B', icon: '⚙' }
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

  function localFileUrl(it) {
    if (it && it.local) return it.local.split('/').map(encodeURIComponent).join('/');
    return '';
  }
  function driveViewUrl(id) { return 'https://drive.google.com/file/d/' + encodeURIComponent(id) + '/view'; }
  function drivePreviewUrl(id) { return 'https://drive.google.com/file/d/' + encodeURIComponent(id) + '/preview'; }
  function driveDownloadUrl(id) { return 'https://drive.google.com/uc?export=download&id=' + encodeURIComponent(id); }

  function getBiblioData() {
    return Array.isArray(window.BIBLIO_ALL) ? window.BIBLIO_ALL : [];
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
    } catch (e) {}
  }

  function renderTexDisplay(tex) {
    if (!tex) return '';
    if (window.katex && typeof window.katex.renderToString === 'function') {
      try {
        return window.katex.renderToString(tex, { displayMode: true, throwOnError: false, strict: false });
      } catch (e) {}
    }
    return '$$' + tex + '$$';
  }

  /* ==========================================================================
     2. REGISTRE MULTI-MATIÈRES (Physique, Chimie, SI, Informatique) & PROGRESSION
     ========================================================================== */
  function getCourseBundleBySubj(subj) {
    if (subj === 'chimie') {
      return { subj: 'chimie', name: 'Chimie', backLabel: 'à la Chimie', accent: '#10B981', route: 'chimie', progKey: 'profsaad_chimie_prog_v1', meta: window.CHIMIE_META, content: window.CHIMIE_CONTENT, hasBib: true, labDisc: 'chimie', labLabel: '🧪 Labo Titrage pH' };
    }
    if (subj === 'si') {
      return { subj: 'si', name: 'Sciences de l’Ingénieur', backLabel: 'aux Sciences de l’Ingénieur', accent: '#F59E0B', route: 'si', progKey: 'profsaad_si_prog_v1', meta: window.SI_META, content: window.SI_CONTENT, hasBib: true, labDisc: 'si', labLabel: '⚙ Labo Engrenages' };
    }
    if (subj === 'info') {
      return { subj: 'info', name: 'Informatique', backLabel: 'à l’Informatique', accent: '#8B5CF6', route: 'info', progKey: 'profsaad_info_prog_v1', meta: window.INFO_META, content: window.INFO_CONTENT, hasBib: false, labDisc: '', labLabel: '' };
    }
    return { subj: 'physique', name: 'Physique', backLabel: 'à la Physique', accent: '#06B6D4', route: 'phys', progKey: PHYS_PROG_KEY, meta: window.PHYS_META, content: window.PHYS_CONTENT, hasBib: true, labDisc: 'physique', labLabel: '⚡ Labo RLC' };
  }

  function getCourseBundle(chId) {
    if (!chId) return getCourseBundleBySubj('physique');
    if (chId.startsWith('c')) return getCourseBundleBySubj('chimie');
    if (chId.startsWith('s')) return getCourseBundleBySubj('si');
    if (chId.startsWith('i')) return getCourseBundleBySubj('info');
    return getCourseBundleBySubj('physique');
  }

  function getProgStore(progKey) {
    try {
      const raw = localStorage.getItem(progKey);
      if (raw) {
        const p = JSON.parse(raw);
        return { sec: p.sec || {}, ex: p.ex || {} };
      }
    } catch (e) {}
    return { sec: {}, ex: {} };
  }

  function saveProgStore(progKey, p) {
    try { localStorage.setItem(progKey, JSON.stringify(p)); } catch (e) {}
  }

  function courseChapterStats(chId) {
    if (OPT_MAP[chId] && typeof window.getMasteryPercent === 'function') {
      const m = window.getMasteryPercent(OPT_MAP[chId]);
      return { done: m.done, total: m.total, pct: m.pct };
    }
    if (MEC_MAP[chId] && typeof window.getMecaChapMastery === 'function') {
      const m = window.getMecaChapMastery(MEC_MAP[chId]);
      return { done: m.done, total: m.total, pct: m.pct };
    }
    const b = getCourseBundle(chId);
    const content = (b.content && b.content[chId]) || null;
    if (!content) return { done: 0, total: 0, pct: 0 };
    const prog = getProgStore(b.progKey);
    const secs = content.sections || [];
    const tds = content.tds || [];
    let done = 0;
    secs.forEach(s => { if (prog.sec[chId + ':' + s.id]) done++; });
    tds.forEach(t => { if (prog.ex[chId + ':' + t.id]) done++; });
    const total = secs.length + tds.length;
    return { done, total, pct: total ? Math.round((done / total) * 100) : 0 };
  }

  function subjectGlobalStats(subj) {
    const b = getCourseBundleBySubj(subj);
    const chaps = (b.meta && b.meta.CHAPTERS) || [];
    let done = 0, total = 0, mastered = 0;
    chaps.forEach(c => {
      const st = courseChapterStats(c.id);
      done += st.done;
      total += st.total;
      if (st.total > 0 && st.done === st.total) mastered++;
    });
    return { done, total, pct: total ? Math.round((done / total) * 100) : 0, mastered, totalChaps: chaps.length };
  }

  function physChapterStats(chId) { return courseChapterStats(chId); }
  function physGlobalStats() { return subjectGlobalStats('physique'); }

  window.physToggleSec = function (chId, secId) {
    const b = getCourseBundle(chId);
    const p = getProgStore(b.progKey);
    const k = chId + ':' + secId;
    p.sec[k] = !p.sec[k];
    saveProgStore(b.progKey, p);
    if (typeof window.showToast === 'function') window.showToast(p.sec[k] ? '✓ Section validée comme maîtrisée' : 'Section décochée');
    window.render();
  };

  window.physToggleEx = function (chId, exId) {
    const b = getCourseBundle(chId);
    const p = getProgStore(b.progKey);
    const k = chId + ':' + exId;
    p.ex[k] = !p.ex[k];
    saveProgStore(b.progKey, p);
    if (typeof window.showToast === 'function') window.showToast(p.ex[k] ? '✓ Exercice de TD validé' : 'Exercice décoché');
    window.render();
  };

  window.getCourseContent = function (chId) {
    const b = getCourseBundle(chId);
    return (b.content && b.content[chId]) || null;
  };

  /* ==========================================================================
     3. VISIONNEUSE PDF / IMAGE INTÉGRÉE (LOCAUX SUR LE SITE + REPLI DRIVE)
     ========================================================================== */
  window.openDrivePreview = function (fileId) {
    pushBibRecent(fileId);
    const item = getBiblioData().find(x => x.id === fileId);
    const modal = document.getElementById('bib-pdf-modal');
    const frame = document.getElementById('bib-pdf-frame');
    const imgWrap = document.getElementById('bib-img-wrap');
    const imgEl = document.getElementById('bib-img-frame');
    const titleEl = document.getElementById('bib-pdf-title');
    const metaEl = document.getElementById('bib-pdf-meta');
    const openBtn = document.getElementById('bib-pdf-open-link');
    const dlBtn = document.getElementById('bib-pdf-dl-link');
    const locUrl = localFileUrl(item);
    const ext = item && item.ext ? item.ext.toUpperCase() : 'PDF';
    const isImg = ['JPG', 'JPEG', 'PNG', 'WEBP'].includes(ext);

    if (!modal || !frame) {
      window.open(locUrl || driveViewUrl(fileId), '_blank', 'noopener');
      return;
    }
    const title = item ? item.title : 'Document PDF';
    const tm = item ? (TYPE_META[item.type] || TYPE_META.cours) : TYPE_META.cours;
    const lessonTxt = item && LESSON_LOOKUP[item.lesson] ? LESSON_LOOKUP[item.lesson].label : '';
    if (titleEl) titleEl.textContent = title;
    if (metaEl) metaEl.textContent = item ? (`${item.school} · ${tm.label}` + (lessonTxt ? ' · ' + lessonTxt : '') + (locUrl ? ' · ✓ Hébergé sur le site' : '')) : '';

    if (openBtn) {
      openBtn.href = locUrl || driveViewUrl(fileId);
      openBtn.textContent = locUrl ? '↗ Ouvrir fichier' : '↗ Ouvrir Drive';
    }
    if (dlBtn) {
      dlBtn.href = locUrl || driveDownloadUrl(fileId);
      if (locUrl) dlBtn.setAttribute('download', (item.title || 'document').replace(/[^A-Za-z0-9._-]+/g, '_') + '.' + ext.toLowerCase());
      else dlBtn.removeAttribute('download');
    }

    if (locUrl && isImg && imgWrap && imgEl) {
      frame.style.display = 'none';
      frame.src = 'about:blank';
      imgWrap.style.display = 'flex';
      imgEl.src = locUrl;
      imgEl.alt = title;
    } else {
      if (imgWrap) imgWrap.style.display = 'none';
      if (imgEl) imgEl.src = '';
      frame.style.display = 'block';
      frame.src = locUrl ? locUrl : drivePreviewUrl(fileId);
    }
    modal.classList.add('open');
  };

  window.closeDrivePreview = function () {
    const modal = document.getElementById('bib-pdf-modal');
    const frame = document.getElementById('bib-pdf-frame');
    const imgWrap = document.getElementById('bib-img-wrap');
    const imgEl = document.getElementById('bib-img-frame');
    if (modal) modal.classList.remove('open');
    if (frame) frame.src = 'about:blank';
    if (imgWrap) imgWrap.style.display = 'none';
    if (imgEl) imgEl.src = '';
  };

  /* ==========================================================================
     4. VUE CHAPITRE MULTI-MATIÈRES (Physique 28 · Chimie 10 · SI 14 · Info 9)
     ========================================================================== */
  window.ouvrirChapitreCours = function (chId, tab) {
    if (OPT_MAP[chId]) {
      window.ouvrirChapitre(OPT_MAP[chId], tab === 'td' ? 'exos' : 'cours');
      return;
    }
    if (MEC_MAP[chId] && typeof window.ouvrirMecanique === 'function') {
      const mecTab = tab === 'td' ? 'exos' : (tab === 'biblio' ? 'biblio' : 'cours');
      window.ouvrirMecanique(MEC_MAP[chId], mecTab);
      return;
    }
    const b = getCourseBundle(chId);
    if (!b.content || !b.content[chId]) {
      if (typeof window.showToast === 'function') window.showToast('Chapitre introuvable');
      return;
    }
    if (typeof window.stopLoops === 'function') window.stopLoops();
    window.state.view = 'phys_chapitre';
    window.state.subjectId = b.subj;
    window.state.physChapId = chId;
    window.state.physChapTab = (tab === 'biblio' && !b.hasBib) ? 'cours' : (tab || 'cours');
    window.state.physLvlFilter = 0;
    try { history.replaceState(null, '', '#' + b.route + '/' + chId + '/' + window.state.physChapTab); } catch (e) {}
    window.scrollTo({ top: 0, behavior: 'instant' });
    window.render();
  };
  window.ouvrirChapitrePhysique = window.ouvrirChapitreCours;

  window.setPhysChapTab = function (tab) {
    const b = getCourseBundle(window.state.physChapId);
    window.state.physChapTab = tab;
    try { history.replaceState(null, '', '#' + b.route + '/' + window.state.physChapId + '/' + tab); } catch (e) {}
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
    const b = getCourseBundle(chId);
    const list = (b.meta && b.meta.CHAPTERS) || [];
    return list.find(c => c.id === chId) || null;
  }

  function getPhysPartById(chId, partId) {
    const b = getCourseBundle(chId);
    const list = (b.meta && b.meta.PARTS) || [];
    return list.find(p => p.id === partId) || null;
  }

  const SEC_TYPE_LABELS = {
    def:  { label: 'Définition',       color: '#06B6D4', bg: 'rgba(6,182,212,0.14)' },
    thm:  { label: 'Théorème & Loi',   color: '#10B981', bg: 'rgba(16,185,129,0.14)' },
    demo: { label: 'Démonstration',    color: '#6366F1', bg: 'rgba(99,102,241,0.14)' },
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
    const b = getCourseBundle(chId);
    const tab = (window.state.physChapTab === 'biblio' && !b.hasBib) ? 'cours' : (window.state.physChapTab || 'cours');
    const meta = getPhysMetaById(chId);
    const content = b.content && b.content[chId];
    if (!meta || !content) {
      return `<div class="obs-card rounded-2xl p-8 text-center"><p>Chapitre indisponible.</p><button onclick="openSubject('${b.subj}')" class="puce mt-4">← Retour ${b.backLabel}</button></div>`;
    }
    const part = getPhysPartById(chId, meta.part) || { num: 1, name: b.name, color: b.accent };
    const allChaps = (b.meta && b.meta.CHAPTERS) || [];
    const idx = allChaps.findIndex(c => c.id === chId);
    const prevCh = idx > 0 ? allChaps[idx - 1] : null;
    const nextCh = idx >= 0 && idx < allChaps.length - 1 ? allChaps[idx + 1] : null;
    const prog = getProgStore(b.progKey);
    const st = courseChapterStats(chId);
    const svgHtml = (b.meta && b.meta.SVGS && b.meta.SVGS[meta.svg]) || '';

    const navBtn = (c, dir) => {
      if (!c) return '';
      const onclick = OPT_MAP[c.id]
        ? `ouvrirChapitre('${OPT_MAP[c.id]}')`
        : (MEC_MAP[c.id] ? `ouvrirMecanique(${MEC_MAP[c.id]})` : `ouvrirChapitreCours('${c.id}')`);
      const txt = dir === 'prev'
        ? `← ${c.code} · ${c.title.slice(0, 26)}${c.title.length > 26 ? '…' : ''}`
        : `${c.code} · ${c.title.slice(0, 26)}${c.title.length > 26 ? '…' : ''} →`;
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
          <div class="bloc" style="border-left: 4px solid ${part.color};">
            <div class="flex flex-wrap items-center justify-between gap-2 mb-2">
              <span class="text-[11px] font-mono-code uppercase tracking-wider font-semibold" style="color:${part.color}">Formules fondamentales du chapitre</span>
              <span class="text-[11px] font-mono-code" style="color:var(--text-muted)">Programme officiel CPGE Maroc 2026–2027</span>
            </div>
            <div class="math-box rounded-xl p-4 overflow-x-auto text-center">${renderTexDisplay(content.formula)}</div>
          </div>
          <div class="barre justify-center no-print">${tocPills}</div>
          ${svgHtml ? `
            <div class="bloc">
              <div class="text-[11px] font-mono-code uppercase tracking-wider mb-2.5" style="color:var(--text-muted)">Schéma synthétique de référence</div>
              <div class="phys-diag-wrap">${svgHtml}</div>
            </div>
          ` : ''}
          ${sectionsHtml}
          <div class="bloc flex flex-wrap items-center justify-between gap-3 no-print">
            <div class="text-xs" style="color:var(--text-secondary)">
              <strong style="color:var(--text-primary)">Sources utilisées :</strong> ${escHtml((meta.sources || []).join(' · '))}
            </div>
            <button onclick="setPhysChapTab('td')" class="px-4 py-2 rounded-xl text-xs font-semibold text-white transition-all hover:brightness-110"
                    style="background: ${b.accent};">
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
            <button onclick="setPhysLvlFilter(0)" class="puce text-xs" style="${lvl === 0 ? `background:${b.accent};border-color:${b.accent};color:#fff;font-weight:700` : ''}">Tous (${tds.length})</button>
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

      const exCardsHtml = filteredTds.map(ex => {
        const done = !!prog.ex[chId + ':' + ex.id];
        const lm = LVL_LABELS[ex.lvl] || LVL_LABELS[1];
        const realIdx = tds.indexOf(ex) + 1;
        return `
          <article class="bloc phys-td-card">
            <div class="flex flex-wrap items-center justify-between gap-2 mb-3 pb-2.5 border-b" style="border-color: var(--border-subtle);">
              <div class="flex flex-wrap items-center gap-2">
                <span class="text-xs font-mono-code font-bold" style="color:${b.accent}">EXERCICE ${realIdx}</span>
                <span class="text-[11px] font-mono-code font-semibold px-2.5 py-0.5 rounded-full" style="background:${lm.bg};color:${lm.color}">${lm.name}</span>
                <span class="text-amber-400 text-xs">${'★'.repeat(ex.lvl)}<span class="opacity-25">${'★'.repeat(Math.max(0, 4 - ex.lvl))}</span></span>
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

      bodyHtml = `<div class="cours">${collesHtml}${filterBar}${exCardsHtml}</div>`;
    } else if (tab === 'biblio') {
      const targetLesson = meta.bibLesson || chId;
      const all = getBiblioData().filter(it => it.subj === b.subj);
      const exact = all.filter(it => it.lesson === targetLesson);
      const partExtra = (b.subj === 'physique') ? all.filter(it => it.part === meta.part && it.lesson !== chId && it.lesson.endsWith('-0')) : [];
      const combined = exact.concat(partExtra);
      const grpCours = combined.filter(it => (TYPE_META[it.type] || {}).cat === 'cours');
      const grpTd = combined.filter(it => (TYPE_META[it.type] || {}).cat === 'td');
      const grpEval = combined.filter(it => (TYPE_META[it.type] || {}).cat === 'eval');
      const hasLocal = combined.some(x => !!x.local);

      const renderBucket = (title, color, arr) => `
        <div class="bloc">
          <div class="flex items-center justify-between gap-2 mb-3">
            <h2 style="color:${color};margin:0">${title}</h2>
            <span class="text-xs font-mono-code px-2.5 py-0.5 rounded-full" style="background:${color}22;color:${color}">${arr.length}</span>
          </div>
          ${arr.length ? `<div class="grid grid-cols-1 md:grid-cols-2 gap-2.5">${arr.map(x => renderDocCompact(x, false)).join('')}</div>`
                       : `<p class="text-xs" style="color:var(--text-muted)">Aucun document dans cette catégorie pour ce chapitre.</p>`}
        </div>
      `;

      bodyHtml = `
        <div class="cours">
          <div class="obs-card rounded-2xl p-4 flex flex-wrap items-center justify-between gap-3">
            <div class="text-xs sm:text-sm" style="color:var(--text-secondary)">
              <strong style="color:var(--text-primary)">${combined.length} PDF &amp; documents${hasLocal ? ' locaux' : ' Drive'}</strong> pour ce chapitre de <strong>${escHtml(b.name)}</strong> (${exact.length} ciblés sur cette leçon).
            </div>
            <button onclick="openBiblioFiltered('${b.subj}', '${escHtml(targetLesson)}')" class="puce text-xs">📚 Ouvrir toute la Bibliothèque ${escHtml(b.name)} →</button>
          </div>
          ${renderBucket('📘 Cours & Résumés (par École)', '#06B6D4', grpCours)}
          ${renderBucket('✏️ TD & Corrigés (par École)', '#6366F1', grpTd)}
          ${renderBucket('📝 DS, DM & Problèmes (par École)', '#F59E0B', grpEval)}
        </div>
      `;
    }

    return `
      <section class="fade-in" style="--cy:${b.accent}">
        <div class="flex flex-wrap items-center justify-between gap-2 mb-4 no-print">
          <button onclick="openSubject('${b.subj}')" class="text-xs sm:text-sm font-medium transition-colors" style="color:var(--text-secondary)">← Retour ${b.backLabel} (${allChaps.length} chapitres)</button>
          <div class="flex flex-wrap items-center gap-2">
            ${b.labDisc ? `<button onclick="state.labDiscipline='${b.labDisc}'; navigate('labo')" class="puce text-xs">${b.labLabel}</button>` : ''}
            ${navBtn(prevCh, 'prev')}
            ${navBtn(nextCh, 'next')}
          </div>
        </div>

        <div class="obs-card rounded-2xl p-5 sm:p-6 mb-4">
          <div class="flex flex-wrap items-center gap-2 mb-2">
            <span class="text-[11px] font-mono-code uppercase tracking-wider px-2.5 py-0.5 rounded-full font-semibold"
                  style="background:${part.color}22;color:${part.color}">${escHtml(b.name)} · Partie ${part.num} : ${escHtml(part.name)}</span>
            <span class="text-[11px] font-mono-code px-2.5 py-0.5 rounded-full border" style="background:var(--bg-elevated);border-color:var(--border-subtle);color:var(--text-secondary)">Chapitre ${escHtml(meta.code)} · ${escHtml(meta.hours || '4h')}</span>
            <span class="text-[11px] font-mono-code ml-auto" style="color:${st.pct === 100 ? '#10B981' : 'var(--text-muted)'}">Maîtrise : ${st.done}/${st.total} (${st.pct}%)</span>
          </div>
          <h1 class="text-2xl sm:text-3xl font-bold tracking-tight mb-3">${escHtml(meta.code)} · ${escHtml(meta.title)}</h1>

          <div class="w-full h-1.5 rounded-full overflow-hidden mb-4" style="background:var(--bg-elevated)">
            <div class="h-full rounded-full transition-all duration-300" style="width:${st.pct}%;background:linear-gradient(90deg,${b.accent},#10B981)"></div>
          </div>

          <div class="flex flex-wrap items-center justify-between gap-2.5 pt-3 border-t no-print" style="border-color:var(--border-subtle)">
            <span class="text-[11px] font-mono-code uppercase tracking-wider" style="color:${b.accent}">📄 Versions PDF A4 (Cours &amp; TD)</span>
            <div class="flex flex-wrap items-center gap-2">
              <button onclick="openPhysPdf('${chId}','cours')" class="inline-flex items-center gap-1.5 px-3 py-1.5 rounded-xl text-xs font-semibold text-white shadow hover:brightness-110 transition-all"
                      style="background: ${b.accent};">⬇ PDF Cours</button>
              <button onclick="openPhysPdf('${chId}','td')" class="inline-flex items-center gap-1.5 px-3 py-1.5 rounded-xl border text-xs font-medium hover:border-cyan-400/60 transition-colors"
                      style="background:var(--bg-elevated);border-color:var(--border-strong);color:var(--text-primary)">📝 PDF TD Énoncés</button>
              <button onclick="openPhysPdf('${chId}','td_corr')" class="inline-flex items-center gap-1.5 px-3 py-1.5 rounded-xl border text-xs font-medium hover:border-emerald-400/60 transition-colors"
                      style="background:var(--bg-elevated);border-color:var(--border-strong);color:var(--text-primary)">✅ PDF TD + Corrigés</button>
              <button onclick="openPhysPdf('${chId}','all')" class="inline-flex items-center gap-1.5 px-3 py-1.5 rounded-xl border text-xs font-medium hover:border-indigo-400/60 transition-colors"
                      style="background:var(--bg-elevated);border-color:var(--border-strong);color:var(--text-primary)">📚 PDF Complet</button>
            </div>
          </div>
        </div>

        <div class="barre barre-fixe no-print">
          <button class="puce" aria-pressed="${tab === 'cours'}" style="${tab === 'cours' ? `background:${b.accent};border-color:${b.accent};color:#fff;font-weight:700` : ''}" onclick="setPhysChapTab('cours')">1 · Cours détaillé (${(content.sections || []).length})</button>
          <button class="puce" aria-pressed="${tab === 'td'}" style="${tab === 'td' ? `background:${b.accent};border-color:${b.accent};color:#fff;font-weight:700` : ''}" onclick="setPhysChapTab('td')">2 · TD &amp; Pré-colle (${(content.tds || []).length} exos)</button>
          ${b.hasBib ? `<button class="puce" aria-pressed="${tab === 'biblio'}" style="${tab === 'biblio' ? `background:${b.accent};border-color:${b.accent};color:#fff;font-weight:700` : ''}" onclick="setPhysChapTab('biblio')">3 · PDF &amp; Docs du chapitre</button>` : ''}
        </div>

        ${bodyHtml}
      </section>
    `;
  };

  window.afterRenderPhysChapitre = function (root) {
    renderMathPhys(root);
  };

  /* ==========================================================================
     5. MODALE A4 PDF EXPORT (Cours, TD Énoncés, TD+Corrigés, Complet)
     ========================================================================== */
  let _pdfChId = null;
  let _pdfMode = 'cours';

  function buildPdfSheetHtml(chId, mode) {
    const b = getCourseBundle(chId);
    const meta = getPhysMetaById(chId);
    const content = b.content && b.content[chId];
    if (!meta || !content) return '';
    const part = getPhysPartById(chId, meta.part) || { num: 1, name: b.name };
    const svgHtml = (b.meta && b.meta.SVGS && b.meta.SVGS[meta.svg]) || '';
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
        ${(content.sections || []).map(s => `<div class="pdf-section"><h2>${escHtml(s.title)}</h2>${s.html}</div>`).join('')}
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
          <div class="pdf-brand">Prof. Saad • CPGE MPSI — ${escHtml(b.name)} (Programme Officiel 2026–2027)</div>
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

  window.switchPhysPdfMode = function (mode) { if (_pdfChId) window.openPhysPdf(_pdfChId, mode); };
  window.closePhysPdf = function () {
    const modal = document.getElementById('phys-pdf-modal');
    if (modal) modal.classList.remove('open');
    document.body.classList.remove('pdf-modal-open');
  };

  window.downloadPhysPdfFile = function () {
    const sheet = document.getElementById('phys-pdf-sheet');
    const btn = document.getElementById('phys-pdf-dl-btn');
    const b = getCourseBundle(_pdfChId);
    const meta = getPhysMetaById(_pdfChId);
    if (!sheet || !meta) return;
    if (typeof window.html2pdf !== 'function') {
      if (typeof window.showToast === 'function') window.showToast('Mode impression vectorielle ouvert (Enregistrer en PDF)');
      window.print();
      return;
    }
    const slug = meta.code.replace(/\./g, '_') + '_' + _pdfMode;
    const subjSlug = b.subj.charAt(0).toUpperCase() + b.subj.slice(1);
    const filename = 'MPSI_' + subjSlug + '_Ch' + slug + '.pdf';
    if (btn) { btn.disabled = true; btn.textContent = '⏳ Génération PDF…'; }
    window.html2pdf().set({
      margin: [10, 10, 12, 10],
      filename: filename,
      image: { type: 'jpeg', quality: 0.96 },
      html2canvas: { scale: 2, useCORS: true, backgroundColor: '#ffffff', logging: false },
      jsPDF: { unit: 'mm', format: 'a4', orientation: 'portrait' },
      pagebreak: { mode: ['avoid-all', 'css', 'legacy'] }
    }).from(sheet).save()
      .then(() => { if (typeof window.showToast === 'function') window.showToast('⬇ PDF téléchargé : ' + filename); })
      .catch(() => { if (typeof window.showToast === 'function') window.showToast('Utilisez « Imprimer / PDF Vectoriel » en alternative'); })
      .finally(() => { if (btn) { btn.disabled = false; btn.textContent = '⬇ Télécharger .pdf'; } });
  };

  /* ==========================================================================
     6. BIBLIOTHÈQUE SCIENTIFIQUE INDÉPENDANTE (PDFs locaux + repli Drive)
        Triée par Matière -> Cours/Leçon -> École -> Cours / TD / DS + Favoris
     ========================================================================== */
  const bibState = {
    subj: 'physique', // 'physique' | 'maths' | 'chimie' | 'si'
    mode: 'cours',    // 'cours' | 'ecole' | 'type' | 'favs'
    school: 'all',
    typeCat: 'all',   // 'all' | 'cours' | 'td' | 'ds' | 'dm' | 'probleme' | 'colle'
    lesson: 'all',
    search: '',
    expanded: {}
  };

  window.openBiblioFiltered = function (subj, lessonOrPart) {
    bibState.subj = SUBJ_META[subj] ? subj : 'physique';
    bibState.mode = 'cours';
    bibState.school = 'all';
    bibState.typeCat = 'all';
    bibState.lesson = (lessonOrPart && LESSON_LOOKUP[lessonOrPart]) ? lessonOrPart : 'all';
    bibState.search = '';
    bibState.expanded = {};
    window.navigate('bibliographie');
  };

  function matchType(type, cat) {
    if (cat === 'all') return true;
    if (cat === 'cours') return type === 'cours' || type === 'resume' || type === 'livre';
    if (cat === 'td') return type === 'td' || type === 'td_corr';
    if (cat === 'ds') return type === 'ds' || type === 'ds_corr';
    if (cat === 'dm') return type === 'dm' || type === 'dm_corr';
    if (cat === 'probleme') return type === 'probleme' || type === 'classique';
    if (cat === 'colle') return type === 'colle';
    return type === cat;
  }

  function renderDocCompact(it, hideSchool) {
    const tm = TYPE_META[it.type] || TYPE_META.cours;
    const ext = (it.ext || 'PDF').toUpperCase();
    const sz = fmtSize(it.size);
    const idJs = escHtml(it.id);
    const fav = isBibFav(it.id);
    const locUrl = localFileUrl(it);
    const openHref = locUrl || driveViewUrl(it.id);
    const dlHref = locUrl || driveDownloadUrl(it.id);
    const dlAttr = locUrl ? `download="${escHtml((it.title || 'document').replace(/[^A-Za-z0-9._-]+/g, '_') + '.' + ext.toLowerCase())}"` : '';

    return `
      <div class="bib-row p-2.5 rounded-xl border transition-colors" style="background:var(--bg-elevated);border-color:${fav ? 'rgba(245,158,11,0.45)' : 'var(--border-subtle)'}">
        <div class="flex flex-wrap items-center justify-between gap-1.5 mb-1">
          <div class="flex flex-wrap items-center gap-1.5">
            <span class="text-[10px] font-mono-code font-semibold px-1.5 py-0.5 rounded" style="background:${tm.bg};color:${tm.color}">${tm.label}</span>
            ${!hideSchool ? `<button type="button" onclick="bibToggleSchool('${escHtml(it.school)}')" class="text-[10px] font-mono-code px-1.5 py-0.5 rounded border hover:border-cyan-400 transition-colors" style="background:var(--bg-surface);border-color:var(--border-subtle);color:var(--text-secondary)">🏫 ${escHtml(it.school)}</button>` : ''}
            ${locUrl ? `<span class="text-[10px] font-mono-code px-1.5 py-0.5 rounded" style="background:rgba(16,185,129,0.14);color:#10B981">✓ Local</span>` : ''}
            <span class="text-[10px] font-mono-code" style="color:var(--text-muted)">${escHtml(ext)}${sz ? ' · ' + sz : ''}</span>
          </div>
          <button type="button" onclick="bibToggleFav('${idJs}')" title="${fav ? 'Retirer des favoris' : 'Ajouter aux favoris'}"
                  class="bib-fav-btn text-xs px-1.5 py-0.5 rounded-md transition-colors ${fav ? 'text-amber-400' : 'opacity-45 hover:opacity-100'}"
                  aria-pressed="${fav}">${fav ? '★' : '☆'}</button>
        </div>
        <div class="text-xs font-medium leading-snug break-words mb-2" style="color:var(--text-primary)">${escHtml(it.title)}</div>
        <div class="flex flex-wrap items-center gap-1.5">
          <button type="button" onclick="openDrivePreview('${idJs}')"
                  class="inline-flex items-center gap-1 px-2.5 py-1 rounded-lg text-[11px] font-semibold text-white transition-all hover:brightness-110"
                  style="background: linear-gradient(135deg, #0891B2, #06B6D4);">${locUrl ? '👁 Lire sur le site' : '👁 Lire'}</button>
          <a href="${openHref}" target="_blank" rel="noopener noreferrer"
             class="inline-flex items-center gap-1 px-2.5 py-1 rounded-lg text-[11px] font-medium border hover:border-cyan-400 transition-colors"
             style="background:var(--bg-surface);border-color:var(--border-strong);color:var(--text-primary)">${locUrl ? '↗ Ouvrir ' + escHtml(ext) : '↗ Drive'}</a>
          <a href="${dlHref}" ${dlAttr} target="_blank" rel="noopener noreferrer" title="Télécharger directement"
             class="inline-flex items-center gap-1 px-2 py-1 rounded-lg text-[11px] font-medium border hover:border-emerald-400 transition-colors"
             style="background:var(--bg-surface);border-color:var(--border-subtle);color:var(--text-secondary)">⬇</a>
        </div>
      </div>
    `;
  }

  function renderColBox(title, accent, items, grpKey, hideSchool) {
    const limit = bibState.expanded[grpKey] ? items.length : 8;
    const shown = items.slice(0, limit);
    const rest = items.length - shown.length;
    return `
      <div class="rounded-2xl p-3 border flex flex-col" style="background:var(--bg-main);border-color:var(--border-subtle)">
        <div class="flex items-center justify-between gap-2 pb-2 mb-2.5 border-b" style="border-color:var(--border-subtle)">
          <span class="text-xs font-bold" style="color:${accent}">${title}</span>
          <span class="text-[10px] font-mono-code font-semibold px-2 py-0.5 rounded-full" style="background:${accent}22;color:${accent}">${items.length}</span>
        </div>
        ${items.length ? `
          <div class="space-y-2 flex-1">${shown.map(x => renderDocCompact(x, hideSchool)).join('')}</div>
          ${rest > 0 ? `<button type="button" onclick="bibExpand('${escHtml(grpKey)}')" class="mt-2.5 w-full py-1.5 rounded-lg border text-[11px] font-medium hover:border-cyan-400 transition-colors" style="background:var(--bg-surface);border-color:var(--border-subtle);color:var(--text-secondary)">+ Voir les ${rest} autres</button>` : ''}
        ` : `<p class="text-[11px] py-3 text-center" style="color:var(--text-muted)">Aucun document</p>`}
      </div>
    `;
  }

  function getSubjItems() {
    const all = getBiblioData();
    return all.filter(it => it.subj === bibState.subj);
  }

  function getFilteredItems() {
    const q = normTxt(bibState.search.trim());
    return getSubjItems().filter(it => {
      if (bibState.school !== 'all' && it.school !== bibState.school) return false;
      if (bibState.lesson !== 'all' && it.lesson !== bibState.lesson) return false;
      if (!matchType(it.type, bibState.typeCat)) return false;
      if (q) {
        const lInfo = LESSON_LOOKUP[it.lesson];
        const hay = normTxt(it.title + ' ' + it.school + ' ' + (it.folder || '') + ' ' + (lInfo ? lInfo.label : '') + ' ' + it.type);
        if (!hay.includes(q)) return false;
      }
      return true;
    });
  }

  function renderBiblioBody() {
    const box = document.getElementById('biblio-results-container');
    const countEl = document.getElementById('biblio-filtered-count');
    if (!box) return;

    const allData = getBiblioData();
    if (!allData.length) {
      box.innerHTML = '<div class="obs-card rounded-2xl p-8 text-center text-sm text-rose-400">Données bibliographiques introuvables (vérifiez la présence de <code>js/biblio_data.js</code>).</div>';
      return;
    }

    if (bibState.mode === 'favs') {
      const favIds = getBibFavs();
      const favItems = allData.filter(x => favIds.includes(x.id));
      if (countEl) countEl.textContent = `${favItems.length} document${favItems.length > 1 ? 's' : ''} dans vos Favoris (toutes matières)`;
      if (!favItems.length) {
        box.innerHTML = `
          <div class="obs-card rounded-2xl p-10 text-center">
            <p class="text-base font-semibold mb-2">⭐ Aucun document en favori pour le moment</p>
            <p class="text-xs mb-4" style="color:var(--text-secondary)">Cliquez sur l’étoile <strong>☆</strong> sur n’importe quel cours, TD ou DS pour construire votre liste de lecture personnelle.</p>
            <button onclick="bibSetMode('cours')" class="puce text-xs">📖 Parcourir la Bibliothèque</button>
          </div>
        `;
        return;
      }
      box.innerHTML = `
        <div class="obs-card rounded-2xl p-4 sm:p-5">
          <div class="flex items-center justify-between gap-2 mb-3.5">
            <h3 class="text-sm sm:text-base font-bold text-amber-400">⭐ Ma Liste de Lecture &amp; Favoris (${favItems.length})</h3>
            <button onclick="bibClearFavs()" class="text-xs text-rose-400 hover:underline">Tout vider</button>
          </div>
          <div class="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-2.5">
            ${favItems.map(x => renderDocCompact(x, false)).join('')}
          </div>
        </div>
      `;
      return;
    }

    const items = getFilteredItems();
    const sm = SUBJ_META[bibState.subj] || SUBJ_META.physique;
    const nCours = items.filter(x => (TYPE_META[x.type] || {}).cat === 'cours').length;
    const nTd = items.filter(x => (TYPE_META[x.type] || {}).cat === 'td').length;
    const nEval = items.filter(x => (TYPE_META[x.type] || {}).cat === 'eval').length;

    if (countEl) {
      countEl.textContent = `${items.length} document${items.length > 1 ? 's' : ''} en ${sm.label} — ${nCours} Cours/Résumés · ${nTd} TD/Corrigés · ${nEval} DS/DM/Problèmes/Colles`;
    }

    if (!items.length) {
      box.innerHTML = `
        <div class="obs-card rounded-2xl p-10 text-center">
          <p class="text-base font-semibold mb-2">Aucun PDF ne correspond à ces filtres</p>
          <p class="text-xs mb-4" style="color:var(--text-secondary)">Essayez une autre école, une autre leçon ou réinitialisez les filtres.</p>
          <button onclick="bibResetFilters()" class="puce text-xs">↺ Réinitialiser les filtres</button>
        </div>
      `;
      return;
    }

    if (bibState.mode === 'cours') {
      const lessonList = LESSONS[bibState.subj] || [];
      const byLesson = new Map();
      items.forEach(it => {
        const k = it.lesson || 'other';
        if (!byLesson.has(k)) byLesson.set(k, []);
        byLesson.get(k).push(it);
      });

      const orderedKeys = lessonList.map(l => l.id).filter(id => byLesson.has(id));
      Array.from(byLesson.keys()).forEach(k => { if (!orderedKeys.includes(k)) orderedKeys.push(k); });

      box.innerHTML = orderedKeys.map((lid, gi) => {
        const arr = byLesson.get(lid);
        const lInfo = LESSON_LOOKUP[lid] || { label: lid, chap: '' };
        const cours = arr.filter(x => (TYPE_META[x.type] || {}).cat === 'cours');
        const td = arr.filter(x => (TYPE_META[x.type] || {}).cat === 'td');
        const evals = arr.filter(x => (TYPE_META[x.type] || {}).cat === 'eval');
        const schools = Array.from(new Set(arr.map(x => x.school)));
        const isOpen = gi < 4 || bibState.search.trim().length > 0 || bibState.lesson !== 'all' || bibState.school !== 'all';
        const openChapBtn = lInfo.chap
          ? `<button type="button" onclick="event.stopPropagation(); ${OPT_MAP[lInfo.chap] ? `ouvrirChapitre('${OPT_MAP[lInfo.chap]}')` : (MEC_MAP[lInfo.chap] ? `ouvrirMecanique(${MEC_MAP[lInfo.chap]})` : `ouvrirChapitreCours('${lInfo.chap}')`)}"
                     class="text-[11px] font-medium px-2.5 py-1 rounded-lg border hover:border-cyan-400 transition-colors"
                     style="background:var(--bg-elevated);border-color:var(--border-strong);color:${sm.accent}">📖 Cours du site →</button>`
          : '';

        return `
          <details class="obs-card rounded-2xl p-4 sm:p-5 mb-4" ${isOpen ? 'open' : ''}>
            <summary class="cursor-pointer list-none flex flex-wrap items-center justify-between gap-2.5">
              <div class="min-w-0 flex-1">
                <div class="flex flex-wrap items-center gap-2">
                  <h3 class="text-sm sm:text-base font-bold" style="color:var(--text-primary)">${escHtml(lInfo.label)}</h3>
                  <span class="text-[11px] font-mono-code px-2 py-0.5 rounded-full font-semibold" style="background:${sm.accent}20;color:${sm.accent}">${arr.length} PDF</span>
                </div>
                <div class="flex flex-wrap items-center gap-1.5 mt-1.5">
                  ${schools.slice(0, 6).map(sc => `<span class="text-[10px] font-mono-code px-2 py-0.5 rounded-full border" style="background:var(--bg-elevated);border-color:var(--border-subtle);color:var(--text-secondary)">🏫 ${escHtml(sc)}</span>`).join('')}
                  ${schools.length > 6 ? `<span class="text-[10px] font-mono-code" style="color:var(--text-muted)">+${schools.length - 6}</span>` : ''}
                </div>
              </div>
              <div class="flex flex-wrap items-center gap-2">
                ${openChapBtn}
                <div class="flex items-center gap-1.5 text-[11px] font-mono-code">
                  <span class="px-2 py-0.5 rounded" style="background:rgba(6,182,212,0.14);color:#06B6D4">${cours.length} Cours</span>
                  <span class="px-2 py-0.5 rounded" style="background:rgba(99,102,241,0.15);color:#818CF8">${td.length} TD</span>
                  <span class="px-2 py-0.5 rounded" style="background:rgba(245,158,11,0.14);color:#F59E0B">${evals.length} DS/Pb</span>
                </div>
              </div>
            </summary>

            <div class="grid grid-cols-1 lg:grid-cols-3 gap-3 mt-4">
              ${renderColBox('📘 Cours & Résumés', '#06B6D4', cours, 'c_' + lid + '_c', false)}
              ${renderColBox('✏️ TD & Corrigés', '#818CF8', td, 'c_' + lid + '_t', false)}
              ${renderColBox('📝 DS, DM, Problèmes & Colles', '#F59E0B', evals, 'c_' + lid + '_e', false)}
            </div>
          </details>
        `;
      }).join('');

    } else if (bibState.mode === 'ecole') {
      const bySchool = new Map();
      items.forEach(it => {
        if (!bySchool.has(it.school)) bySchool.set(it.school, []);
        bySchool.get(it.school).push(it);
      });
      const schools = Array.from(bySchool.entries()).sort((a, b) => b[1].length - a[1].length);

      box.innerHTML = schools.map(([sc, arr], gi) => {
        const cours = arr.filter(x => (TYPE_META[x.type] || {}).cat === 'cours');
        const td = arr.filter(x => (TYPE_META[x.type] || {}).cat === 'td');
        const evals = arr.filter(x => (TYPE_META[x.type] || {}).cat === 'eval');
        const isOpen = gi < 2 || bibState.school !== 'all' || bibState.search.trim().length > 0;
        const sk = 'sc_' + gi;

        const sortByLesson = list => list.slice().sort((a, b) => {
          const ia = LESSON_LOOKUP[a.lesson] ? LESSON_LOOKUP[a.lesson].idx : 999;
          const ib = LESSON_LOOKUP[b.lesson] ? LESSON_LOOKUP[b.lesson].idx : 999;
          return ia !== ib ? ia - ib : a.title.localeCompare(b.title);
        });

        return `
          <details class="obs-card rounded-2xl p-4 sm:p-5 mb-4" ${isOpen ? 'open' : ''}>
            <summary class="cursor-pointer list-none flex flex-wrap items-center justify-between gap-2">
              <div class="flex items-center gap-2.5">
                <span class="text-lg">🏫</span>
                <h3 class="text-base font-bold" style="color:var(--text-primary)">${escHtml(sc)}</h3>
                <span class="text-[11px] font-mono-code px-2 py-0.5 rounded-full font-semibold" style="background:${sm.accent}20;color:${sm.accent}">${arr.length} PDF</span>
              </div>
              <div class="flex items-center gap-2 text-[11px] font-mono-code">
                <span style="color:#06B6D4">${cours.length} Cours</span>
                <span style="color:#818CF8">${td.length} TD</span>
                <span style="color:#F59E0B">${evals.length} DS/DM/Pb</span>
              </div>
            </summary>

            <div class="grid grid-cols-1 lg:grid-cols-3 gap-3 mt-4">
              ${renderColBox('📘 Cours & Résumés (triés par leçon)', '#06B6D4', sortByLesson(cours), sk + '_c', true)}
              ${renderColBox('✏️ TD & Corrigés (triés par leçon)', '#818CF8', sortByLesson(td), sk + '_t', true)}
              ${renderColBox('📝 DS, DM, Problèmes & Colles', '#F59E0B', sortByLesson(evals), sk + '_e', true)}
            </div>
          </details>
        `;
      }).join('');

    } else {
      const buckets = [
        { k: 'cours',    title: '📘 Cours complets & Livres',           color: '#06B6D4', types: ['cours', 'livre'] },
        { k: 'resume',   title: '📋 Résumés & Fiches',                  color: '#38BDF8', types: ['resume'] },
        { k: 'td',       title: '✏️ Travaux Dirigés (Énoncés)',          color: '#6366F1', types: ['td'] },
        { k: 'td_corr',  title: '✅ Corrigés de TD',                     color: '#10B981', types: ['td_corr'] },
        { k: 'ds',       title: '📝 Devoirs Surveillés (DS & Corrigés)', color: '#F59E0B', types: ['ds', 'ds_corr'] },
        { k: 'dm',       title: '📄 Devoirs Maison / Libres (DM & DL)', color: '#A855F7', types: ['dm', 'dm_corr'] },
        { k: 'probleme', title: '🏆 Problèmes & Classiques Concours',    color: '#EC4899', types: ['probleme', 'classique'] },
        { k: 'colle',    title: '🎤 Colles & Oraux',                     color: '#14B8A6', types: ['colle'] }
      ];

      box.innerHTML = buckets.map((b, bi) => {
        const arr = items.filter(x => b.types.includes(x.type));
        if (!arr.length) return '';
        const gk = 'tp_' + b.k;
        const limit = bibState.expanded[gk] ? arr.length : 18;
        const shown = arr.slice(0, limit);
        const rest = arr.length - shown.length;
        return `
          <details class="obs-card rounded-2xl p-4 sm:p-5 mb-4" ${bi < 2 || bibState.search.trim().length > 0 ? 'open' : ''}>
            <summary class="cursor-pointer list-none flex flex-wrap items-center justify-between gap-2">
              <h3 class="text-sm sm:text-base font-bold" style="color:${b.color}">${b.title}</h3>
              <span class="text-xs font-mono-code px-2.5 py-0.5 rounded-full" style="background:${b.color}22;color:${b.color}">${arr.length} docs</span>
            </summary>
            <div class="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-2.5 mt-3">
              ${shown.map(x => renderDocCompact(x, false)).join('')}
            </div>
            ${rest > 0 ? `<button onclick="bibExpand('${gk}')" class="puce text-xs mt-3">+ Afficher les ${rest} autres</button>` : ''}
          </details>
        `;
      }).join('');
    }
  }

  window.bibSetSubj = function (s) {
    bibState.subj = s;
    bibState.school = 'all';
    bibState.lesson = 'all';
    bibState.expanded = {};
    window.render();
  };
  window.bibSetMode = function (m) { bibState.mode = m; bibState.expanded = {}; window.render(); };
  window.bibSetType = function (t) { bibState.typeCat = t; bibState.expanded = {}; window.render(); };
  window.bibSetLesson = function (l) { bibState.lesson = l; bibState.expanded = {}; renderBiblioBody(); };
  window.bibToggleSchool = function (sc) {
    bibState.school = (bibState.school === sc) ? 'all' : sc;
    bibState.expanded = {};
    window.render();
  };
  window.bibOnSearch = function (val) { bibState.search = val; renderBiblioBody(); };
  window.bibExpand = function (gk) { bibState.expanded[gk] = true; renderBiblioBody(); };
  window.bibResetFilters = function () {
    bibState.school = 'all'; bibState.typeCat = 'all'; bibState.lesson = 'all'; bibState.search = '';
    bibState.expanded = {};
    window.render();
  };
  window.bibToggleFav = function (id) {
    const favs = getBibFavs();
    const idx = favs.indexOf(id);
    if (idx >= 0) {
      favs.splice(idx, 1);
      saveBibFavs(favs);
      if (typeof window.showToast === 'function') window.showToast('Retiré des favoris');
    } else {
      favs.unshift(id);
      saveBibFavs(favs);
      if (typeof window.showToast === 'function') window.showToast('⭐ Ajouté à votre Bibliothèque Favoris');
    }
    if (window.state && window.state.view === 'bibliographie') {
      const y = window.scrollY;
      window.render();
      window.scrollTo({ top: y, behavior: 'instant' });
    } else {
      window.render();
    }
  };
  window.bibClearFavs = function () {
    saveBibFavs([]);
    if (typeof window.showToast === 'function') window.showToast('Liste des favoris vidée');
    window.render();
  };
  window.bibQuickPack = function (subj, school, typeCat) {
    bibState.subj = subj || 'physique';
    bibState.mode = school && school !== 'all' ? 'ecole' : 'type';
    bibState.school = school || 'all';
    bibState.typeCat = typeCat || 'all';
    bibState.lesson = 'all';
    bibState.search = '';
    bibState.expanded = {};
    window.render();
  };
  window.bibGetStats = function () {
    const all = getBiblioData();
    return {
      total: all.length,
      localCount: all.filter(x => !!x.local).length,
      favsCount: getBibFavs().length,
      recentCount: getBibRecent().length,
      schoolsCount: new Set(all.map(x => x.school)).size
    };
  };
  window.renderDriveDocsForLesson = function (subj, lessonId, partId) {
    const all = getBiblioData().filter(it => it.subj === subj);
    const exact = all.filter(it => it.lesson === lessonId);
    const partExtra = partId ? all.filter(it => it.part === partId && it.lesson !== lessonId && String(it.lesson || '').endsWith('-0')) : [];
    const combined = exact.concat(partExtra);
    const grpCours = combined.filter(it => (TYPE_META[it.type] || {}).cat === 'cours');
    const grpTd = combined.filter(it => (TYPE_META[it.type] || {}).cat === 'td');
    const grpEval = combined.filter(it => (TYPE_META[it.type] || {}).cat === 'eval');
    const hasLocal = combined.some(x => !!x.local);

    const renderBucket = (title, color, arr) => `
      <div class="bloc">
        <div class="flex items-center justify-between gap-2 mb-3">
          <h2 style="color:${color};margin:0">${title}</h2>
          <span class="text-xs font-mono-code px-2.5 py-0.5 rounded-full" style="background:${color}22;color:${color}">${arr.length}</span>
        </div>
        ${arr.length ? `<div class="grid grid-cols-1 md:grid-cols-2 gap-2.5">${arr.map(x => renderDocCompact(x, false)).join('')}</div>`
                     : `<p class="text-xs" style="color:var(--text-muted)">Aucun document dans cette catégorie pour ce chapitre.</p>`}
      </div>
    `;

    return `
      <div class="cours">
        <div class="obs-card rounded-2xl p-4 flex flex-wrap items-center justify-between gap-3">
          <div class="text-xs sm:text-sm" style="color:var(--text-secondary)">
            <strong style="color:var(--text-primary)">${combined.length} PDF &amp; documents${hasLocal ? ' locaux' : ''}</strong> issus de votre Bibliothèque <em>Resources</em> (${exact.length} spécifiques à ce chapitre · LYDEX, LYMED, Ibn Timiya, IDIR…).
          </div>
          <button onclick="openBiblioFiltered('${escHtml(subj)}', '${escHtml(lessonId)}')" class="puce text-xs">📚 Ouvrir dans la Bibliothèque →</button>
        </div>
        ${renderBucket('📘 Cours & Résumés (par École)', '#06B6D4', grpCours)}
        ${renderBucket('✏️ TD & Corrigés (par École)', '#6366F1', grpTd)}
        ${renderBucket('📝 DS, DM & Problèmes (par École)', '#F59E0B', grpEval)}
      </div>
    `;
  };

  window.renderBibliographiePage = function () {
    const all = getBiblioData();
    const subjItems = getSubjItems();
    const sm = SUBJ_META[bibState.subj] || SUBJ_META.physique;

    const scMap = new Map();
    subjItems.forEach(it => scMap.set(it.school, (scMap.get(it.school) || 0) + 1));
    const schools = Array.from(scMap.entries()).sort((a, b) => b[1] - a[1]);

    const lMap = new Map();
    subjItems.forEach(it => lMap.set(it.lesson, (lMap.get(it.lesson) || 0) + 1));
    const lessons = (LESSONS[bibState.subj] || []).filter(l => lMap.has(l.id));

    const totalCours = all.filter(x => (TYPE_META[x.type] || {}).cat === 'cours').length;
    const totalTd = all.filter(x => (TYPE_META[x.type] || {}).cat === 'td').length;
    const totalEval = all.filter(x => (TYPE_META[x.type] || {}).cat === 'eval').length;
    const totalSchools = new Set(all.map(x => x.school)).size;
    const localCount = all.filter(x => !!x.local).length;
    const isLocalMode = localCount > 0;
    const favCount = getBibFavs().length;
    const recentItems = getBibRecent().map(rid => all.find(x => x.id === rid)).filter(Boolean).slice(0, 5);

    const modes = [
      { id: 'cours', label: '📖 Par Cours / Leçon' },
      { id: 'ecole', label: '🏫 Par École' },
      { id: 'type',  label: '📂 Par Type' },
      { id: 'favs',  label: `⭐ Mes Favoris (${favCount})` }
    ];
    const typePills = [
      { id: 'all', label: 'Tous' },
      { id: 'cours', label: 'Cours & Résumés' },
      { id: 'td', label: 'TD & Corrigés' },
      { id: 'ds', label: 'DS' },
      { id: 'dm', label: 'DM / DL' },
      { id: 'probleme', label: 'Problèmes & Classiques' },
      { id: 'colle', label: 'Colles' }
    ];
    const hasFilter = bibState.school !== 'all' || bibState.typeCat !== 'all' || bibState.lesson !== 'all' || bibState.search.trim() !== '';

    return `
      <section class="fade-in">
        <div class="flex flex-wrap items-center justify-between gap-2 mb-5">
          <button onclick="navigate('home')" class="inline-flex items-center gap-2 text-xs sm:text-sm font-medium hover:text-cyan-400 transition-colors" style="color:var(--text-secondary)">
            <span>←</span><span>Retour à l’accueil</span>
          </button>
          <span class="text-[11px] font-mono-code px-2.5 py-1 rounded-full border" style="background:var(--bg-surface);border-color:var(--border-subtle);color:#10B981">
            ${isLocalMode ? `✓ PDFs hébergés sur le site (${localCount}/${all.length} locaux)` : '✓ 100 % Drive Resources · Chargement instantané'}
          </span>
        </div>

        <!-- En-tête Bibliothèque -->
        <div class="obs-card rounded-3xl p-6 sm:p-8 mb-6 relative overflow-hidden">
          <div class="absolute -top-20 -right-16 w-72 h-72 rounded-full opacity-15 blur-3xl pointer-events-none" style="background: linear-gradient(135deg, #06B6D4, #6366F1);"></div>
          <div class="relative z-10">
            <div class="inline-flex items-center gap-2 px-3 py-1 rounded-full border text-[11px] font-mono-code uppercase tracking-wider mb-3"
                 style="background:var(--bg-elevated);border-color:var(--border-strong);color:#06B6D4">
              <span>${isLocalMode ? '📚 Bibliothèque Locale Intégrée · bibliotheque/' : '📚 Bibliothèque Scientifique CPGE · Drive Resources'}</span>
            </div>
            <h1 class="text-2xl sm:text-4xl font-bold tracking-tight mb-2">${isLocalMode ? 'PDF Cours, TD &amp; DS hébergés sur le site' : 'Bibliothèque MPSI — Manuels, Cours, TD &amp; DS'}</h1>
            <p class="text-xs sm:text-sm max-w-3xl leading-relaxed mb-5" style="color:var(--text-secondary)">
              ${isLocalMode
                ? `Tous les <strong>${all.length} PDF &amp; documents</strong> extraits de votre Drive <em>Resources</em> (<strong>LYDEX Benguerir, LYMED MPSI 1 &amp; 2, Ibn Timiya Marrakech, Banque IDIR, CPGE France, Klub Prépa SII, Moulay Youssef, LLG…</strong>) sont <strong>stockés et rangés directement sur le site</strong> dans <code>bibliotheque/&lt;matière&gt;/&lt;leçon&gt;/</code> — avec <strong>lecteur intégré</strong>, <strong>Favoris (⭐)</strong> et historique récent.`
                : `Accédez instantanément à vos <strong>${all.length} PDF &amp; documents</strong> (<strong>LYDEX Benguerir, LYMED MPSI 1 &amp; 2, Ibn Timiya Marrakech, Banque IDIR, CPGE France, Klub Prépa SII, Moulay Youssef, LLG…</strong>), triés par <strong>Matière</strong>, <strong>Cours / Leçon</strong> et <strong>École</strong> — avec <strong>lecteur PDF intégré (👁 Lire)</strong>, <strong>Favoris (⭐)</strong> et historique récent.`}
            </p>

            <div class="grid grid-cols-2 sm:grid-cols-4 gap-3">
              <div class="rounded-2xl p-3.5 border" style="background:var(--bg-elevated);border-color:var(--border-subtle)">
                <div class="text-xl sm:text-2xl font-bold font-mono-code text-cyan-400">${all.length}</div>
                <div class="text-[11px]" style="color:var(--text-secondary)">PDF &amp; Docs Resources</div>
              </div>
              <div class="rounded-2xl p-3.5 border" style="background:var(--bg-elevated);border-color:var(--border-subtle)">
                <div class="text-xl sm:text-2xl font-bold font-mono-code text-indigo-400">${totalCours}</div>
                <div class="text-[11px]" style="color:var(--text-secondary)">Cours, Résumés &amp; Livres</div>
              </div>
              <div class="rounded-2xl p-3.5 border" style="background:var(--bg-elevated);border-color:var(--border-subtle)">
                <div class="text-xl sm:text-2xl font-bold font-mono-code text-emerald-400">${totalTd}</div>
                <div class="text-[11px]" style="color:var(--text-secondary)">TD &amp; Corrigés de TD</div>
              </div>
              <div class="rounded-2xl p-3.5 border" style="background:var(--bg-elevated);border-color:var(--border-subtle)">
                <div class="text-xl sm:text-2xl font-bold font-mono-code text-amber-400">${totalEval} <span class="text-xs font-normal" style="color:var(--text-muted)">· ${totalSchools} écoles</span></div>
                <div class="text-[11px]" style="color:var(--text-secondary)">DS, DM, Problèmes &amp; Colles</div>
              </div>
            </div>
          </div>
        </div>

        <!-- 0. Récemment ouverts + Packs & Collections rapides -->
        ${recentItems.length ? `
          <div class="obs-card rounded-2xl p-4 mb-5">
            <div class="flex items-center justify-between gap-2 mb-2.5">
              <span class="text-[11px] font-mono-code uppercase tracking-wider text-cyan-400 font-semibold">🕒 Récemment consultés</span>
              <span class="text-[11px] font-mono-code" style="color:var(--text-muted)">Cliquez pour reprendre la lecture</span>
            </div>
            <div class="flex flex-wrap gap-2">
              ${recentItems.map(r => `
                <button onclick="openDrivePreview('${escHtml(r.id)}')"
                        class="inline-flex items-center gap-2 px-3 py-1.5 rounded-xl border text-xs font-medium hover:border-cyan-400 transition-colors max-w-xs"
                        style="background:var(--bg-elevated);border-color:var(--border-subtle);color:var(--text-primary)">
                  <span>📄</span>
                  <span class="truncate">${escHtml(r.title)}</span>
                  <span class="text-[10px] font-mono-code opacity-60 shrink-0">${escHtml(r.school)}</span>
                </button>
              `).join('')}
            </div>
          </div>
        ` : ''}

        <!-- Collections rapides CPGE Maroc -->
        <div class="grid grid-cols-2 sm:grid-cols-3 lg:grid-cols-6 gap-2.5 mb-5">
          ${[
            { icon: '🏛', title: 'Pack LYDEX', sub: 'Benguerir', fn: "bibQuickPack('physique','LYDEX Benguerir','all')", col: '#06B6D4' },
            { icon: '🎓', title: 'Pack LYMED', sub: 'MPSI 1 & 2', fn: "bibQuickPack('physique','LYMED MPSI 2','all')", col: '#6366F1' },
            { icon: '📋', title: 'Résumés Ibn Timiya', sub: 'Marrakech', fn: "bibQuickPack('physique','Ibn Timiya Marrakech','all')", col: '#10B981' },
            { icon: '🏆', title: 'Banque IDIR', sub: 'Problèmes', fn: "bibQuickPack('physique','Banque IDIR','probleme')", col: '#EC4899' },
            { icon: '📝', title: 'Annales DS', sub: 'Sujets & Corrigés', fn: "bibQuickPack(bibState.subj,'all','ds')", col: '#F59E0B' },
            { icon: '⭐', title: 'Mes Favoris', sub: favCount + ' sauvegardé' + (favCount > 1 ? 's' : ''), fn: "bibSetMode('favs')", col: '#FBBF24' }
          ].map(p => `
            <button onclick="${p.fn}"
                    class="obs-card obs-card-interactive rounded-xl p-3 text-left flex items-center gap-2.5"
                    style="--accent-color:${p.col}">
              <span class="text-lg shrink-0">${p.icon}</span>
              <div class="min-w-0">
                <div class="text-xs font-bold truncate" style="color:var(--text-primary)">${p.title}</div>
                <div class="text-[10px] font-mono-code truncate" style="color:var(--text-secondary)">${p.sub}</div>
              </div>
            </button>
          `).join('')}
        </div>

        <!-- 1. Choix de la Matière (4 cartes cliquables) -->
        <div class="grid grid-cols-2 lg:grid-cols-4 gap-3 mb-5">
          ${Object.keys(SUBJ_META).map(k => {
            const m = SUBJ_META[k];
            const cnt = all.filter(x => x.subj === k).length;
            const active = bibState.subj === k;
            return `
              <button onclick="bibSetSubj('${k}')"
                      class="rounded-2xl p-3.5 sm:p-4 border text-left transition-all flex items-center justify-between gap-2"
                      style="${active
                        ? `background:${m.accent};border-color:${m.accent};color:#fff;box-shadow:0 10px 24px -10px ${m.accent}aa;`
                        : `background:var(--bg-surface);border-color:var(--border-subtle);color:var(--text-primary);`}">
                <div class="min-w-0">
                  <div class="text-xs sm:text-sm font-bold truncate">${m.icon} ${m.label}</div>
                  <div class="text-[11px] font-mono-code mt-0.5" style="${active ? 'color:rgba(255,255,255,0.85)' : 'color:var(--text-secondary)'}">${cnt} PDF &amp; docs</div>
                </div>
                <span class="text-xs font-mono-code font-bold px-2 py-0.5 rounded-full"
                      style="${active ? 'background:rgba(255,255,255,0.22);color:#fff' : `background:${m.accent}20;color:${m.accent}`}">${cnt}</span>
              </button>
            `;
          }).join('')}
        </div>

        <!-- 2. Panneau de Tri & Filtres (Écoles en 1 clic + Cours + Recherche + Type) -->
        <div class="obs-card rounded-2xl p-4 sm:p-5 mb-6 space-y-4">
          <!-- Mode d'affichage -->
          <div class="flex flex-wrap items-center justify-between gap-2.5">
            <div class="flex flex-wrap items-center gap-1.5 p-1 rounded-xl border" style="background:var(--bg-main);border-color:var(--border-subtle)">
              ${modes.map(m => `
                <button onclick="bibSetMode('${m.id}')"
                        class="px-3 py-1.5 rounded-lg text-xs font-medium transition-all"
                        style="${bibState.mode === m.id ? `background:${sm.accent};color:#fff;font-weight:700` : 'color:var(--text-secondary)'}">
                  ${m.label}
                </button>
              `).join('')}
            </div>
            ${hasFilter ? `<button onclick="bibResetFilters()" class="text-xs font-semibold text-rose-400 hover:underline">↺ Tout réinitialiser</button>` : ''}
          </div>

          <!-- Pilules Écoles (1 clic pour filtrer par école !) -->
          <div>
            <div class="text-[11px] font-mono-code uppercase tracking-wider mb-2" style="color:var(--text-muted)">🏫 Filtrer par École (${sm.label})</div>
            <div class="flex flex-wrap gap-1.5">
              <button onclick="bibToggleSchool('all')" class="puce text-xs"
                      style="${bibState.school === 'all' ? `background:${sm.accent};border-color:${sm.accent};color:#fff;font-weight:700` : ''}">
                Toutes les écoles (${subjItems.length})
              </button>
              ${schools.map(([sc, n]) => `
                <button onclick="bibToggleSchool('${escHtml(sc)}')" class="puce text-xs"
                        style="${bibState.school === sc ? `background:${sm.accent};border-color:${sm.accent};color:#fff;font-weight:700` : ''}">
                  ${escHtml(sc)} <span class="opacity-75">(${n})</span>
                </button>
              `).join('')}
            </div>
          </div>

          <!-- Recherche + Sélecteur de Cours / Leçon -->
          <div class="grid grid-cols-1 md:grid-cols-3 gap-3">
            <div class="md:col-span-2">
              <input id="biblio-search-input" type="search" value="${escHtml(bibState.search)}"
                     oninput="bibOnSearch(this.value)"
                     placeholder="Rechercher un PDF, une leçon, un DS, une école (ex. : Gauss, transitoire, matrices, DS 2024, LYMED…)"
                     class="w-full rounded-xl px-4 py-2.5 text-sm border focus:outline-none focus:border-cyan-400"
                     style="background:var(--bg-elevated);border-color:var(--border-strong);color:var(--text-primary)" />
            </div>
            <div>
              <select id="biblio-lesson-select" onchange="bibSetLesson(this.value)" aria-label="Filtrer par cours / leçon"
                      class="w-full rounded-xl px-3.5 py-2.5 text-sm border focus:outline-none focus:border-cyan-400"
                      style="background:var(--bg-elevated);border-color:var(--border-strong);color:var(--text-primary)">
                <option value="all">Tous les cours / leçons (${lessons.length})</option>
                ${lessons.map(l => `<option value="${escHtml(l.id)}" ${bibState.lesson === l.id ? 'selected' : ''}>${escHtml(l.label)} (${lMap.get(l.id)})</option>`).join('')}
              </select>
            </div>
          </div>

          <!-- Filtre rapide par Type -->
          <div class="flex flex-wrap items-center gap-1.5">
            ${typePills.map(tp => `
              <button onclick="bibSetType('${tp.id}')" class="puce text-xs"
                      style="${bibState.typeCat === tp.id ? 'background:var(--text-primary);color:var(--bg-main);border-color:var(--text-primary);font-weight:700' : ''}">
                ${tp.label}
              </button>
            `).join('')}
          </div>

          <div class="text-xs font-mono-code pt-1 border-t" style="border-color:var(--border-subtle);color:var(--text-muted)" id="biblio-filtered-count"></div>
        </div>

        <!-- Résultats organisés par Cours / École / Type / Favoris -->
        <div id="biblio-results-container"></div>
      </section>
    `;
  };

  window.afterRenderBibliographie = function () {
    renderBiblioBody();
  };

  window.subjectGlobalStats = subjectGlobalStats;
  window.courseChapterStats = courseChapterStats;
  window.physGlobalStats = physGlobalStats;
  window.physChapterStats = physChapterStats;
  window.renderMathPhys = renderMathPhys;
  window.bibState = bibState;
})();
