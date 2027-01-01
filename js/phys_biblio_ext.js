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

  /* Catalogue condensé & ordonné des Cours / Leçons par Matière et Grande Partie */
  const LESSON_GROUPS = {
    physique: [
      { id: 'p1', title: 'I · Électronique & Filtrage', color: '#06B6D4' },
      { id: 'p2', title: 'II · Optique Géométrique', color: '#6366F1' },
      { id: 'p3', title: 'III · Mécanique du Point & Solide', color: '#0EA5E9' },
      { id: 'p4', title: 'IV · Physique Quantique', color: '#A855F7' },
      { id: 'p5', title: 'V · Thermodynamique', color: '#F59E0B' },
      { id: 'p6', title: 'VI · Électromagnétisme', color: '#10B981' },
      { id: 'gen', title: 'VII · Annales DS & Approfondissements', color: '#EC4899' }
    ],
    maths: [
      { id: 'm1', title: 'I · Logique, Ensembles & Calcul Algébrique', color: '#6366F1' },
      { id: 'm2', title: 'II · Analyse, Fonctions, Suites & DL', color: '#06B6D4' },
      { id: 'm3', title: 'III · Arithmétique, Structures & Polynômes', color: '#8B5CF6' },
      { id: 'm4', title: 'IV · Algèbre Linéaire, Matrices & Préhilbertiens', color: '#10B981' },
      { id: 'm5', title: 'V · Séries, Intégration, Probas & Annales DS', color: '#F59E0B' }
    ],
    chimie: [
      { id: 'c1', title: 'I · Transformations & Cinétique', color: '#10B981' },
      { id: 'c2', title: 'II · Atomistique, Molécules & Cristaux', color: '#06B6D4' },
      { id: 'c3', title: 'III · Solutions Aqueuses, Thermochimie & DS', color: '#F59E0B' }
    ],
    si: [
      { id: 's1', title: 'I · Analyse & Modélisation des Systèmes', color: '#F59E0B' },
      { id: 's2', title: 'II · Mécanique des Solides & Mécanismes', color: '#0EA5E9' },
      { id: 's3', title: 'III · Automatique, SLCI, SED & Annales', color: '#8B5CF6' }
    ]
  };

  const LESSONS = {
    physique: [
      { id: 'p1-1', part: 'p1', code: '1.1', label: 'ARQS & Lois générales', chap: 'p1-1' },
      { id: 'p1-2', part: 'p1', code: '1.2', label: 'Dipôles & Circuits linéaires', chap: 'p1-2' },
      { id: 'p1-3', part: 'p1', code: '1.3', label: 'Régime transitoire (RC, RL, RLC)', chap: 'p1-3' },
      { id: 'p1-4', part: 'p1', code: '1.4', label: 'Régime sinusoïdal forcé (RSF)', chap: 'p1-4' },
      { id: 'p1-5', part: 'p1', code: '1.5', label: 'Filtrage linéaire & Bode', chap: 'p1-5' },
      { id: 'p1-6', part: 'p1', code: '1.6', label: 'Amplificateur Linéaire Intégré (ALI)', chap: 'p1-6' },
      { id: 'p1-0', part: 'p1', code: '1.★', label: 'Synthèses, Problèmes & DS Électronique' },
      { id: 'p2-1', part: 'p2', code: '2.1', label: 'Approximation géométrique & Rayon lumineux', chap: 'p2-1' },
      { id: 'p2-2', part: 'p2', code: '2.2', label: 'Formation des images (Gauss, Lentilles, Miroirs)', chap: 'p2-2' },
      { id: 'p2-3', part: 'p2', code: '2.3', label: 'Instruments & Dispositifs optiques', chap: 'p2-3' },
      { id: 'p2-0', part: 'p2', code: '2.★', label: 'Synthèses, Problèmes & DS Optique' },
      { id: 'p3-1', part: 'p3', code: '3.1', label: 'Cinématique & Paramétrage', chap: 'p3-1' },
      { id: 'p3-2', part: 'p3', code: '3.2', label: 'Dynamique en référentiel galiléen', chap: 'p3-2' },
      { id: 'p3-3', part: 'p3', code: '3.3', label: 'Travail, Puissance & Énergie (TEC)', chap: 'p3-3' },
      { id: 'p3-4', part: 'p3', code: '3.4', label: 'Particules chargées dans E et B', chap: 'p3-4' },
      { id: 'p3-5', part: 'p3', code: '3.5', label: 'Oscillateur linéaire 1 DDL', chap: 'p3-5' },
      { id: 'p3-6', part: 'p3', code: '3.6', label: 'Théorème du moment cinétique', chap: 'p3-6' },
      { id: 'p3-7', part: 'p3', code: '3.7', label: 'Forces centrales conservatives & Kepler', chap: 'p3-7' },
      { id: 'p3-8', part: 'p3', code: '3.8', label: 'Référentiels non galiléens & Coriolis', chap: 'p3-8' },
      { id: 'p3-0', part: 'p3', code: '3.★', label: 'Synthèses, Problèmes & DS Mécanique' },
      { id: 'p4-1', part: 'p4', code: '4.1', label: 'Introduction à la physique quantique', chap: 'p4-1' },
      { id: 'p5-1', part: 'p5', code: '5.1', label: 'Gaz parfait & Équilibre thermodynamique', chap: 'p5-1' },
      { id: 'p5-2', part: 'p5', code: '5.2', label: 'Statique des fluides', chap: 'p5-2' },
      { id: 'p5-3', part: 'p5', code: '5.3', label: 'Premier principe (système fermé)', chap: 'p5-3' },
      { id: 'p5-4', part: 'p5', code: '5.4', label: 'Second principe & Entropie', chap: 'p5-4' },
      { id: 'p5-5', part: 'p5', code: '5.5', label: 'Changements d’état du corps pur', chap: 'p5-5' },
      { id: 'p5-6', part: 'p5', code: '5.6', label: 'Machines thermiques & Carnot', chap: 'p5-6' },
      { id: 'p5-0', part: 'p5', code: '5.★', label: 'Synthèses, Problèmes & DS Thermodynamique' },
      { id: 'p6-1', part: 'p6', code: '6.1', label: 'Champ & Potentiel électrostatiques', chap: 'p6-1' },
      { id: 'p6-2', part: 'p6', code: '6.2', label: 'Dipôle électrostatique', chap: 'p6-2' },
      { id: 'p6-3', part: 'p6', code: '6.3', label: 'Champ magnétostatique', chap: 'p6-3' },
      { id: 'p6-4', part: 'p6', code: '6.4', label: 'Dipôle magnétique', chap: 'p6-4' },
      { id: 'p6-0', part: 'p6', code: '6.★', label: 'Synthèses & Problèmes Électromagnétisme' },
      { id: 'p-ds', part: 'gen', code: 'DS',  label: 'Annales DS, DM/DL & Résumés Physique' },
      { id: 'p-spe', part: 'gen', code: 'Spé', label: 'Approfondissement Concours / Spé' }
    ],
    maths: [
      { id: 'm-01', part: 'm1', code: '01', label: 'Logique, Raisonnements & Récurrence', mathsNum: 1 },
      { id: 'm-02', part: 'm1', code: '02', label: 'Ensembles, Relations & Applications', mathsNum: 9 },
      { id: 'm-03', part: 'm1', code: '03', label: 'Calculs algébriques, Sommes & Trigonométrie', mathsNum: 4 },
      { id: 'm-04', part: 'm1', code: '04', label: 'Nombres complexes', mathsNum: 3 },
      { id: 'm-05', part: 'm2', code: '05', label: 'Fonctions usuelles & Étude de fonctions', mathsNum: 5 },
      { id: 'm-06', part: 'm2', code: '06', label: 'Primitives & Équations différentielles', mathsNum: 8 },
      { id: 'm-07', part: 'm2', code: '07', label: 'Nombres réels', mathsNum: 12 },
      { id: 'm-08', part: 'm2', code: '08', label: 'Suites numériques', mathsNum: 13 },
      { id: 'm-09', part: 'm2', code: '09', label: 'Limite & Continuité', mathsNum: 15 },
      { id: 'm-10', part: 'm2', code: '10', label: 'Dérivabilité & Fonctions convexes', mathsNum: 17 },
      { id: 'm-11', part: 'm2', code: '11', label: 'Analyse asymptotique & Développements limités', mathsNum: 23 },
      { id: 'm-23', part: 'm2', code: '12', label: 'Courbes paramétrées & Fonctions de 2 variables' },
      { id: 'm-12', part: 'm3', code: '13', label: 'Arithmétique dans ℤ', mathsNum: 14 },
      { id: 'm-13', part: 'm3', code: '14', label: 'Structures algébriques (Groupes, Anneaux, Corps)', mathsNum: 19 },
      { id: 'm-14', part: 'm3', code: '15', label: 'Polynômes & Fractions rationnelles', mathsNum: 16 },
      { id: 'm-15', part: 'm4', code: '16', label: 'Calcul matriciel & Systèmes linéaires', mathsNum: 11 },
      { id: 'm-16', part: 'm4', code: '17', label: 'Espaces vectoriels & Applications linéaires', mathsNum: 20 },
      { id: 'm-17', part: 'm4', code: '18', label: 'Dimension finie & Représentation matricielle', mathsNum: 22 },
      { id: 'm-18', part: 'm4', code: '19', label: 'Groupe symétrique & Déterminants', mathsNum: 27 },
      { id: 'm-19', part: 'm4', code: '20', label: 'Espaces préhilbertiens réels & Géométrie', mathsNum: 26 },
      { id: 'm-20', part: 'm5', code: '21', label: 'Séries numériques & Familles sommables', mathsNum: 25 },
      { id: 'm-21', part: 'm5', code: '22', label: 'Intégration sur un segment', mathsNum: 31 },
      { id: 'm-22', part: 'm5', code: '23', label: 'Dénombrement, Probabilités & Variables aléatoires', mathsNum: 29 },
      { id: 'm-ds',  part: 'm5', code: 'DS',  label: 'DS, DM/DL, Problèmes, Colles & Livres Maths' },
      { id: 'm-spe', part: 'm5', code: 'Spé', label: 'Approfondissement Spé (EVN, Réduction, Séries)' }
    ],
    chimie: [
      { id: 'c-01', part: 'c1', code: '01', label: 'Transformation chimique & Cinétique', chap: 'c1-1' },
      { id: 'c-02', part: 'c2', code: '02', label: 'Atomistique (Atome H & Polyélectroniques)', chap: 'c2-1' },
      { id: 'c-03', part: 'c2', code: '03', label: 'Architecture moléculaire (Lewis, VSEPR)', chap: 'c2-2' },
      { id: 'c-04', part: 'c2', code: '04', label: 'Cristallographie & Solides cristallins', chap: 'c2-3' },
      { id: 'c-05', part: 'c3', code: '05', label: 'Réactions acido-basiques & Solutions aqueuses', chap: 'c3-1' },
      { id: 'c-06', part: 'c3', code: '06', label: 'Complexation & Précipitation', chap: 'c3-2' },
      { id: 'c-07', part: 'c3', code: '07', label: 'Oxydoréduction & Diagrammes E-pH', chap: 'c3-4' },
      { id: 'c-08', part: 'c3', code: '08', label: 'Thermochimie, Diagrammes binaires & Ellingham' },
      { id: 'c-ds', part: 'c3', code: 'DS', label: 'DS, DM & Problèmes généraux Chimie' }
    ],
    si: [
      { id: 's-01', part: 's1', code: '01', label: 'Étude des systèmes, Chaînes & Actionneurs', chap: 's1-1' },
      { id: 's-02', part: 's2', code: '02', label: 'Liaisons & Agencement des solides', chap: 's2-1' },
      { id: 's-03', part: 's2', code: '03', label: 'Cinématique du solide indéformable', chap: 's2-2' },
      { id: 's-04', part: 's2', code: '04', label: 'Statique des solides & PFS', chap: 's2-3' },
      { id: 's-05', part: 's2', code: '05', label: 'Cinétique, Dynamique & Énergétique' },
      { id: 's-06', part: 's2', code: '06', label: 'Théorie des mécanismes & Hyperstatisme', chap: 's2-1' },
      { id: 's-07', part: 's3', code: '07', label: 'Automatique & SLCI (Laplace, Bode, PID)', chap: 's3-4' },
      { id: 's-08', part: 's3', code: '08', label: 'Systèmes combinatoires, SED & Codeurs', chap: 's3-2' },
      { id: 's-ds', part: 's3', code: 'DS', label: 'DS, DM/DL, Cours complets & Annales SI' }
    ]
  };

  /* Annuaire visuel des Écoles CPGE Maroc & France (avec photos dédiées) */
  const SCHOOL_DIRECTORY = {
    'LYDEX Benguerir':             { photo: 'lydex',         city: 'Benguerir · Maroc',    badge: 'Lycée d’Excellence', accent: '#06B6D4' },
    'LYMED MPSI 1':                { photo: 'lymed',         city: 'Tétouan / M’diq',      badge: 'Lycée Méditerranéen · MPSI 1', accent: '#6366F1' },
    'LYMED MPSI 2':                { photo: 'lymed',         city: 'Tétouan / M’diq',      badge: 'Lycée Méditerranéen · MPSI 2', accent: '#3B82F6' },
    'Ibn Timiya Marrakech':        { photo: 'ibntimiya',     city: 'Marrakech · Maroc',    badge: 'CPGE Ibn Timiya', accent: '#F59E0B' },
    'Lycée Mohammed V Casablanca': { photo: 'med5',          city: 'Casablanca · Maroc',   badge: 'CPGE Mohammed V', accent: '#10B981', aliasOf: 'Synthèse CPGE Maroc' },
    'Lycée Ibn Ghazi Rabat':       { photo: 'ibnghazi',      city: 'Rabat · Maroc',        badge: 'CPGE Ibn Ghazi', accent: '#8B5CF6', aliasOf: 'Synthèse CPGE Maroc' },
    'Moulay Youssef Rabat':        { photo: 'moulayyoussef', city: 'Rabat · Maroc',        badge: 'CPGE Moulay Youssef', accent: '#EC4899' },
    'Lycée Louis-le-Grand (LLG)':  { photo: 'llg',           city: 'Paris · Quartier Latin', badge: 'CPGE Louis-le-Grand', accent: '#F43F5E' },
    'Banque IDIR':                 { photo: 'cpge_lib',      city: 'Concours Maroc',       badge: 'Banque IDIR · Cours & Pb', accent: '#0EA5E9' },
    'Banque Classiques CPGE':      { photo: 'cpge_lib',      city: 'CPGE Maroc & France',  badge: 'Classiques Concours', accent: '#6366F1' },
    'CPGE France':                 { photo: 'llg',           city: 'France',               badge: 'Lycées Préparatoires France', accent: '#818CF8' },
    'Klub Prépa SII':              { photo: 'cpge_lib',      city: 'Sciences Ingénieur',   badge: 'Spécialité SII', accent: '#F59E0B' },
    'CPGE Zahraoui':               { photo: 'ibnghazi',      city: 'Maroc',                badge: 'CPGE Zahraoui', accent: '#14B8A6' },
    'Synthèse CPGE Maroc':         { photo: 'med5',          city: 'Med V · Ibn Ghazi · Maroc', badge: 'CPGE Maroc (Med V & Ibn Ghazi)', accent: '#10B981' },
    'Livres CPGE':                 { photo: 'cpge_lib',      city: 'Bibliothèque',         badge: 'Ouvrages de référence', accent: '#94A3B8' }
  };

  function getSchoolPhotoSrc(schoolName) {
    const info = SCHOOL_DIRECTORY[schoolName] || { photo: 'cpge_lib' };
    const sp = window.SCHOOL_PHOTOS || {};
    return sp[info.photo] || sp.cpge_lib || (window.PHOTOS && window.PHOTOS.hero) || '';
  }

  function getSchoolMeta(schoolName) {
    return SCHOOL_DIRECTORY[schoolName] || { photo: 'cpge_lib', city: 'CPGE', badge: 'Établissement CPGE', accent: '#6366F1' };
  }

  const LESSON_LOOKUP = {};
  Object.keys(LESSONS).forEach(subj => {
    LESSONS[subj].forEach((l, idx) => {
      LESSON_LOOKUP[l.id] = { subj: subj, idx: idx, code: l.code || '', label: l.label, part: l.part, chap: l.chap || '', mathsNum: l.mathsNum || 0 };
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
    const _m = getPhysMetaById(chId);
    if (_m && typeof window.recordLastChapter === 'function') {
      window.recordLastChapter(`${b.name} · Ch. ${_m.code}`, _m.title, b.accent, `ouvrirChapitreCours('${chId}')`);
    }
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
            <div class="exo-head-strip flex flex-wrap items-center justify-between gap-2">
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
      bodyHtml = window.renderDriveDocsForLesson(b.subj, targetLesson, b.subj === 'physique' ? meta.part : null);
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

        <div class="chap-hero-card" style="--cy:${b.accent}">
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
     6. BIBLIOTHÈQUE SCIENTIFIQUE INDÉPENDANTE — PARCOURS GUIDÉ EN 3 ÉTAPES
        1. Matière -> 2. Cours condensés -> 3. École (avec photos) -> 4. PDFs
     ========================================================================== */
  const bibState = {
    subj: 'maths',    // 'maths' | 'physique' | 'chimie' | 'si'
    viewMode: 'flow', // 'flow' (Cours -> École -> Docs) | 'ecoles' (Annuaire Photo) | 'favs'
    lesson: '',       // '' = choix du cours | lessonId = choix de l'école ou documents
    school: '',       // '' = choix de l'école | '__ALL__' ou nom d'école = affichage docs
    typeCat: 'all',   // 'all' | 'cours' | 'td' | 'eval'
    search: '',
    expanded: {}
  };

  const chapterSchoolSel = {}; // { "subj:lessonId": schoolName | '__ALL__' | '' }

  window.openBiblioFiltered = function (subj, lessonOrPart) {
    bibState.subj = SUBJ_META[subj] ? subj : 'physique';
    if (lessonOrPart === 'ecoles') {
      bibState.viewMode = 'ecoles';
      bibState.lesson = '';
      bibState.school = '';
    } else {
      bibState.viewMode = 'flow';
      bibState.lesson = (lessonOrPart && LESSON_LOOKUP[lessonOrPart]) ? lessonOrPart : '';
      bibState.school = '';
    }
    bibState.typeCat = 'all';
    bibState.search = '';
    bibState.expanded = {};
    window.navigate('bibliographie');
  };

  function matchType(type, cat) {
    if (cat === 'all') return true;
    const c = (TYPE_META[type] || {}).cat || 'cours';
    if (cat === 'cours') return c === 'cours';
    if (cat === 'td') return c === 'td';
    if (cat === 'eval') return c === 'eval';
    return type === cat;
  }

  function renderDocCard(it, hideSchool) {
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
      <article class="bib-doc-card" style="border-color:${fav ? 'rgba(245,158,11,0.5)' : 'var(--border-subtle)'}">
        <div>
          <div class="flex flex-wrap items-center justify-between gap-2 mb-2">
            <div class="flex flex-wrap items-center gap-2">
              <span class="text-xs font-mono-code font-bold px-2.5 py-0.5 rounded-full" style="background:${tm.bg};color:${tm.color}">${tm.label}</span>
              ${!hideSchool ? `<span class="text-xs font-medium px-2.5 py-0.5 rounded-full border" style="background:var(--bg-elevated);border-color:var(--border-subtle);color:var(--text-secondary)">🏫 ${escHtml(it.school)}</span>` : ''}
              ${locUrl ? `<span class="text-xs font-mono-code px-2 py-0.5 rounded-full" style="background:rgba(16,185,129,0.14);color:#10B981">✓ Local</span>` : ''}
              <span class="text-xs font-mono-code" style="color:var(--text-muted)">${escHtml(ext)}${sz ? ' · ' + sz : ''}</span>
            </div>
            <button type="button" onclick="bibToggleFav('${idJs}')" title="${fav ? 'Retirer des favoris' : 'Ajouter aux favoris'}"
                    class="text-base px-2 py-0.5 rounded-lg transition-colors ${fav ? 'text-amber-400' : 'opacity-45 hover:opacity-100'}"
                    aria-pressed="${fav}">${fav ? '★' : '☆'}</button>
          </div>
          <h4 class="bib-doc-title break-words">${escHtml(it.title)}</h4>
        </div>
        <div class="flex flex-wrap items-center gap-2 pt-2 border-t" style="border-color:var(--border-subtle)">
          <button type="button" onclick="openDrivePreview('${idJs}')"
                  class="inline-flex items-center gap-1.5 px-3.5 py-1.5 rounded-xl text-xs font-bold text-white transition-all hover:brightness-110 shadow-sm"
                  style="background: linear-gradient(135deg, var(--accent-1), var(--accent-2));">👁 Lire le document</button>
          <a href="${openHref}" target="_blank" rel="noopener noreferrer"
             class="inline-flex items-center gap-1.5 px-3 py-1.5 rounded-xl text-xs font-semibold border hover:border-cyan-400 transition-colors"
             style="background:var(--bg-elevated);border-color:var(--border-strong);color:var(--text-primary)">${locUrl ? '↗ Ouvrir' : '↗ Drive'}</a>
          <a href="${dlHref}" ${dlAttr} target="_blank" rel="noopener noreferrer" title="Télécharger"
             class="inline-flex items-center gap-1 px-3 py-1.5 rounded-xl text-xs font-semibold border hover:border-emerald-400 transition-colors"
             style="background:var(--bg-elevated);border-color:var(--border-subtle);color:var(--text-secondary)">⬇ Télécharger</a>
        </div>
      </article>
    `;
  }

  function renderSchoolPhotoCard(schoolName, stats, onclickExpr, subtitleOverride) {
    const meta = getSchoolMeta(schoolName);
    const photoSrc = getSchoolPhotoSrc(schoolName);
    return `
      <button type="button" onclick="${onclickExpr}" class="bib-school-card group">
        <div class="bib-school-photo">
          <img src="${photoSrc}" alt="${escHtml(schoolName)}" loading="lazy" />
          <div class="bib-school-photo-fade"></div>
          <span class="absolute top-3 left-3 text-xs font-mono-code font-bold px-2.5 py-1 rounded-full backdrop-blur-md"
                style="background:${meta.accent}dd;color:#fff">${escHtml(meta.city)}</span>
          <span class="absolute top-3 right-3 text-xs font-mono-code font-bold px-2.5 py-1 rounded-full bg-black/60 text-white backdrop-blur-md">
            ${stats.total} PDF
          </span>
          <div class="absolute bottom-3 left-3.5 right-3.5">
            <span class="block text-base sm:text-lg font-bold text-white leading-tight drop-shadow">${escHtml(schoolName)}</span>
          </div>
        </div>
        <div class="p-4 flex-1 flex flex-col justify-between gap-3">
          <p class="text-xs sm:text-sm" style="color:var(--text-secondary)">${escHtml(subtitleOverride || meta.badge)}</p>
          <div class="flex flex-wrap items-center justify-between gap-2 pt-2.5 border-t" style="border-color:var(--border-subtle)">
            <div class="flex flex-wrap items-center gap-1.5 text-xs font-mono-code">
              <span class="px-2 py-0.5 rounded-md" style="background:rgba(6,182,212,0.14);color:#06B6D4">${stats.cours} Cours</span>
              <span class="px-2 py-0.5 rounded-md" style="background:rgba(99,102,241,0.15);color:#818CF8">${stats.td} TD</span>
              <span class="px-2 py-0.5 rounded-md" style="background:rgba(245,158,11,0.14);color:#F59E0B">${stats.eval} DS/Pb</span>
            </div>
            <span class="text-xs font-bold" style="color:${meta.accent}">Ouvrir →</span>
          </div>
        </div>
      </button>
    `;
  }

  function countCats(arr) {
    let cours = 0, td = 0, ev = 0;
    arr.forEach(x => {
      const c = (TYPE_META[x.type] || {}).cat || 'cours';
      if (c === 'cours') cours++;
      else if (c === 'td') td++;
      else ev++;
    });
    return { total: arr.length, cours, td, eval: ev };
  }

  function openCourseSiteAction(lInfo) {
    if (!lInfo) return '';
    if (lInfo.mathsNum) return `ouvrirChapitreMaths(${lInfo.mathsNum})`;
    if (lInfo.chap) {
      if (OPT_MAP[lInfo.chap]) return `ouvrirChapitre('${OPT_MAP[lInfo.chap]}')`;
      if (MEC_MAP[lInfo.chap]) return `ouvrirMecanique(${MEC_MAP[lInfo.chap]})`;
      return `ouvrirChapitreCours('${lInfo.chap}')`;
    }
    return '';
  }

  function getSubjItems() {
    const all = getBiblioData();
    return all.filter(it => it.subj === bibState.subj);
  }

  function renderBiblioBody() {
    const box = document.getElementById('biblio-results-container');
    if (!box) return;
    const allData = getBiblioData();
    if (!allData.length) {
      box.innerHTML = '<div class="obs-card rounded-2xl p-8 text-center text-sm text-rose-400">Données bibliographiques introuvables.</div>';
      return;
    }

    const sm = SUBJ_META[bibState.subj] || SUBJ_META.maths;
    const subjItems = getSubjItems();
    const q = normTxt((bibState.search || '').trim());

    /* --- 0. MODE FAVORIS --- */
    if (bibState.viewMode === 'favs') {
      const favIds = getBibFavs();
      const favItems = allData.filter(x => favIds.includes(x.id));
      if (!favItems.length) {
        box.innerHTML = `
          <div class="obs-card rounded-3xl p-10 text-center">
            <p class="text-lg font-bold mb-2">⭐ Votre liste de favoris est vide</p>
            <p class="text-sm mb-5" style="color:var(--text-secondary)">Cliquez sur l’étoile <strong>☆</strong> sur n’importe quel document pour le retrouver ici en un clic.</p>
            <button onclick="bibSetViewMode('flow')" class="puce">📖 Choisir un cours</button>
          </div>`;
        return;
      }
      box.innerHTML = `
        <div class="space-y-4">
          <div class="flex flex-wrap items-center justify-between gap-2">
            <h2 class="text-xl font-bold text-amber-400">⭐ Mes Documents Favoris (${favItems.length})</h2>
            <button onclick="bibClearFavs()" class="text-xs font-semibold text-rose-400 hover:underline">Tout vider</button>
          </div>
          <div class="grid grid-cols-1 md:grid-cols-2 gap-4">
            ${favItems.map(x => renderDocCard(x, false)).join('')}
          </div>
        </div>`;
      return;
    }

    /* --- 0B. MODE RECHERCHE INSTANTANÉE --- */
    if (q.length >= 2) {
      const hits = subjItems.filter(it => {
        const lInfo = LESSON_LOOKUP[it.lesson];
        const hay = normTxt(it.title + ' ' + (it.orig || '') + ' ' + it.school + ' ' + (it.folder || '') + ' ' + (lInfo ? lInfo.label : '') + ' ' + it.type);
        return hay.includes(q);
      });
      const shown = bibState.expanded.search ? hits : hits.slice(0, 24);
      const rest = hits.length - shown.length;
      box.innerHTML = `
        <div class="space-y-4">
          <div class="flex flex-wrap items-center justify-between gap-2">
            <h2 class="text-lg font-bold">🔍 ${hits.length} résultat${hits.length > 1 ? 's' : ''} en ${sm.label} pour « ${escHtml(bibState.search)} »</h2>
            <button onclick="bibClearSearch()" class="puce text-xs">✕ Effacer la recherche</button>
          </div>
          ${hits.length ? `
            <div class="grid grid-cols-1 md:grid-cols-2 gap-4">${shown.map(x => renderDocCard(x, false)).join('')}</div>
            ${rest > 0 ? `<div class="text-center pt-2"><button onclick="bibExpand('search')" class="puce">+ Afficher les ${rest} autres résultats</button></div>` : ''}
          ` : `<div class="obs-card rounded-2xl p-8 text-center text-sm" style="color:var(--text-secondary)">Aucun document trouvé pour cette recherche.</div>`}
        </div>`;
      return;
    }

    /* --- 0C. MODE ANNUAIRE PHOTO DES ÉCOLES CPGE MAROC & FRANCE --- */
    if (bibState.viewMode === 'ecoles') {
      const bySchool = new Map();
      subjItems.forEach(it => {
        if (!bySchool.has(it.school)) bySchool.set(it.school, []);
        bySchool.get(it.school).push(it);
      });

      // Si une école précise est sélectionnée dans l'annuaire -> afficher ses documents triés par leçon
      if (bibState.school) {
        const realSchool = (SCHOOL_DIRECTORY[bibState.school] && SCHOOL_DIRECTORY[bibState.school].aliasOf) || bibState.school;
        const arr = (bySchool.get(realSchool) || []).filter(x => matchType(x.type, bibState.typeCat));
        const meta = getSchoolMeta(bibState.school);
        const photoSrc = getSchoolPhotoSrc(bibState.school);
        const shown = bibState.expanded.ann ? arr : arr.slice(0, 30);
        const rest = arr.length - shown.length;

        box.innerHTML = `
          <div class="space-y-5">
            <div class="obs-card rounded-3xl overflow-hidden">
              <div class="relative h-44 sm:h-52">
                <img src="${photoSrc}" alt="${escHtml(bibState.school)}" class="w-full h-full object-cover" />
                <div class="bib-school-photo-fade"></div>
                <div class="absolute inset-0 p-5 sm:p-7 flex flex-col justify-between">
                  <div>
                    <button onclick="bibPickSchool('')" class="px-3.5 py-1.5 rounded-full text-xs font-bold bg-black/60 text-white backdrop-blur-md hover:bg-black/80">← Retour aux écoles</button>
                  </div>
                  <div>
                    <span class="text-xs font-mono-code uppercase font-bold px-2.5 py-0.5 rounded-full" style="background:${meta.accent};color:#fff">${escHtml(meta.city)}</span>
                    <h2 class="text-2xl sm:text-3xl font-bold text-white mt-2">${escHtml(bibState.school)}</h2>
                    <p class="text-xs sm:text-sm text-white/85">${sm.label} · ${arr.length} document${arr.length > 1 ? 's' : ''}</p>
                  </div>
                </div>
              </div>
              <div class="p-4 flex flex-wrap items-center justify-between gap-2 border-t" style="border-color:var(--border-subtle)">
                <div class="flex flex-wrap gap-1.5">
                  ${[['all','Tous'],['cours','📘 Cours & Résumés'],['td','✏️ TD & Corrigés'],['eval','📝 DS, DM & Problèmes']].map(([k,l]) => `
                    <button onclick="bibSetType('${k}')" class="puce text-xs" style="${bibState.typeCat === k ? `background:${sm.accent};border-color:${sm.accent};color:#fff` : ''}">${l}</button>
                  `).join('')}
                </div>
              </div>
            </div>
            ${arr.length ? `
              <div class="grid grid-cols-1 md:grid-cols-2 gap-4">${shown.map(x => renderDocCard(x, true)).join('')}</div>
              ${rest > 0 ? `<div class="text-center"><button onclick="bibExpand('ann')" class="puce">+ Afficher les ${rest} autres documents</button></div>` : ''}
            ` : `
              <div class="obs-card rounded-2xl p-8 text-center space-y-3">
                <p class="text-base font-bold">Supports CPGE Maroc (${escHtml(bibState.school)})</p>
                <p class="text-sm max-w-xl mx-auto" style="color:var(--text-secondary)">Les cours et TD officiels conformes au programme de <strong>${escHtml(bibState.school)}</strong> sont directement intégrés dans le portail ${sm.label} (et dans les synthèses CPGE Maroc).</p>
                <button onclick="openSubject('${bibState.subj}')" class="puce">📖 Ouvrir les cours ${sm.label} du portail →</button>
              </div>
            `}
          </div>`;
        return;
      }

      // Sinon : Galerie Photo de toutes les écoles (y compris Lycée Med V Casablanca & Lycée Ibn Ghazi Rabat !)
      const presentSchools = Array.from(bySchool.entries()).sort((a, b) => b[1].length - a[1].length).map(([sc, arr]) => ({ sc, arr }));
      const featuredMoroccan = [
        { sc: 'Lycée Mohammed V Casablanca', sub: 'CPGE Casablanca · Synthèses & Programme CPGE Maroc' },
        { sc: 'Lycée Ibn Ghazi Rabat',       sub: 'CPGE Rabat · Synthèses & Programme CPGE Maroc' }
      ];
      const synthArr = bySchool.get('Synthèse CPGE Maroc') || [];

      box.innerHTML = `
        <div class="space-y-6">
          <div>
            <h2 class="text-xl sm:text-2xl font-bold mb-1">🏫 Écoles &amp; Centres CPGE — ${sm.label}</h2>
            <p class="text-sm" style="color:var(--text-secondary)">Sélectionnez un établissement pour consulter directement ses cours, TD et DS.</p>
          </div>
          <div class="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-5">
            ${presentSchools.map(({ sc, arr }) => renderSchoolPhotoCard(sc, countCats(arr), `bibPickSchool('${escHtml(sc)}')`)).join('')}
            ${featuredMoroccan.map(fm => renderSchoolPhotoCard(fm.sc, countCats(synthArr), `bibPickSchool('${escHtml(fm.sc)}')`, fm.sub)).join('')}
          </div>
        </div>`;
      return;
    }

    /* ========================================================================
       PARCOURS GUIDÉ PRINCIPAL (bibState.viewMode === 'flow') :
       ÉTAPE 1 : Choisir le Cours (leçons condensées par grande partie)
       ÉTAPE 2 : Choisir l'École pour CE cours (Cartes Photo)
       ÉTAPE 3 : Documents de cette École pour CE cours
       ======================================================================== */
    const lInfo = bibState.lesson ? (LESSON_LOOKUP[bibState.lesson] || { label: bibState.lesson, code: '' }) : null;

    // Fil d'Ariane visuel en 3 étapes
    const stepperHtml = `
      <div class="bib-stepper mb-6">
        <button type="button" onclick="bibGoCourses()" class="bib-step-pill clickable ${!bibState.lesson ? 'active' : ''}">
          <span>1.</span><span>Choisir le cours (${sm.label})</span>
        </button>
        <span style="color:var(--text-muted)">›</span>
        <button type="button" ${bibState.lesson ? `onclick="bibGoSchools()"` : 'disabled'}
                class="bib-step-pill ${bibState.lesson && !bibState.school ? 'active' : ''} ${bibState.lesson ? 'clickable' : 'opacity-45'}">
          <span>2.</span><span class="truncate max-w-[200px]">${lInfo ? escHtml((lInfo.code ? lInfo.code + ' · ' : '') + lInfo.label) : 'Choisir l’école'}</span>
        </button>
        <span style="color:var(--text-muted)">›</span>
        <span class="bib-step-pill ${bibState.lesson && bibState.school ? 'active' : 'opacity-45'}">
          <span>3.</span><span class="truncate max-w-[200px]">${bibState.school ? (bibState.school === '__ALL__' ? 'Toutes les écoles' : escHtml(bibState.school)) : 'Documents PDF'}</span>
        </span>
      </div>`;

    /* --- ÉTAPE 1 : CHOISIR LE COURS (LEÇONS CONDENSÉES & ORDONNÉES) --- */
    if (!bibState.lesson) {
      const byLesson = new Map();
      subjItems.forEach(it => {
        const k = it.lesson || 'other';
        if (!byLesson.has(k)) byLesson.set(k, []);
        byLesson.get(k).push(it);
      });

      const groups = LESSON_GROUPS[bibState.subj] || [];
      const lessonsList = LESSONS[bibState.subj] || [];

      const groupsHtml = groups.map(grp => {
        const grpLessons = lessonsList.filter(l => l.part === grp.id && byLesson.has(l.id));
        if (!grpLessons.length) return '';
        return `
          <div class="space-y-3">
            <div class="flex items-center gap-3 pb-2 border-b" style="border-color:var(--border-subtle)">
              <span class="w-1.5 h-6 rounded-full" style="background:${grp.color}"></span>
              <h2 class="text-lg sm:text-xl font-bold" style="color:var(--text-primary)">${escHtml(grp.title)}</h2>
              <span class="text-xs font-mono-code px-2.5 py-0.5 rounded-full ml-auto" style="background:${grp.color}1a;color:${grp.color}">${grpLessons.length} cours</span>
            </div>
            <div class="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-3.5">
              ${grpLessons.map(l => {
                const arr = byLesson.get(l.id) || [];
                const scCount = new Set(arr.map(x => x.school)).size;
                const st = countCats(arr);
                return `
                  <button type="button" onclick="bibSelectLesson('${escHtml(l.id)}')" class="bib-lesson-card group">
                    <div>
                      <div class="flex items-center justify-between gap-2 mb-2">
                        <span class="text-xs font-mono-code font-bold px-2.5 py-0.5 rounded-lg" style="background:${grp.color}1f;color:${grp.color}">
                          ${escHtml(l.code || l.id)}
                        </span>
                        <span class="text-xs font-mono-code" style="color:var(--text-muted)">🏫 ${scCount} école${scCount > 1 ? 's' : ''}</span>
                      </div>
                      <h3 class="bib-lesson-title">${escHtml(l.label)}</h3>
                    </div>
                    <div class="flex items-center justify-between gap-2 pt-2.5 border-t text-xs" style="border-color:var(--border-subtle)">
                      <span class="font-mono-code" style="color:var(--text-secondary)">${st.cours}C · ${st.td}TD · ${st.eval}DS</span>
                      <span class="font-bold transition-transform group-hover:translate-x-0.5" style="color:${grp.color}">Choisir l’école →</span>
                    </div>
                  </button>`;
              }).join('')}
            </div>
          </div>`;
      }).join('');

      box.innerHTML = stepperHtml + `<div class="space-y-8">${groupsHtml}</div>`;
      return;
    }

    /* --- ÉTAPE 2 : CHOISIR L'ÉCOLE POUR CE COURS (CARTES PHOTO !) --- */
    const lessonItems = subjItems.filter(it => it.lesson === bibState.lesson);
    const openSiteFn = openCourseSiteAction(lInfo);

    if (!bibState.school) {
      const bySchool = new Map();
      lessonItems.forEach(it => {
        if (!bySchool.has(it.school)) bySchool.set(it.school, []);
        bySchool.get(it.school).push(it);
      });
      const schoolEntries = Array.from(bySchool.entries()).sort((a, b) => b[1].length - a[1].length);
      const totalSt = countCats(lessonItems);

      box.innerHTML = stepperHtml + `
        <div class="space-y-6">
          <!-- En-tête du cours sélectionné -->
          <div class="obs-card rounded-3xl p-5 sm:p-6 flex flex-wrap items-center justify-between gap-4">
            <div>
              <span class="text-xs font-mono-code uppercase font-bold" style="color:${sm.accent}">Étape 2 · Choisir l’établissement</span>
              <h2 class="text-xl sm:text-2xl font-bold mt-1">${escHtml((lInfo.code ? lInfo.code + ' · ' : '') + lInfo.label)}</h2>
              <p class="text-sm mt-1" style="color:var(--text-secondary)">
                <strong>${lessonItems.length} PDF</strong> disponibles dans <strong>${schoolEntries.length} école${schoolEntries.length > 1 ? 's' : ''}</strong> — choisissez une école ci-dessous.
              </p>
            </div>
            <div class="flex flex-wrap items-center gap-2">
              <button onclick="bibGoCourses()" class="puce text-xs">← Changer de cours</button>
              ${openSiteFn ? `<button onclick="${openSiteFn}" class="px-4 py-2 rounded-xl text-xs font-bold text-white shadow" style="background:${sm.accent}">📖 Ouvrir le cours du site →</button>` : ''}
            </div>
          </div>

          <!-- Grille Photo des Écoles pour ce cours -->
          <div class="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-5">
            ${schoolEntries.map(([sc, arr]) => renderSchoolPhotoCard(sc, countCats(arr), `bibSelectSchool('${escHtml(sc)}')`)).join('')}

            ${schoolEntries.length > 1 ? `
              <button type="button" onclick="bibSelectSchool('__ALL__')" class="bib-school-card group">
                <div class="bib-school-photo">
                  <img src="${getSchoolPhotoSrc('Banque Classiques CPGE')}" alt="Toutes les écoles" loading="lazy" />
                  <div class="bib-school-photo-fade"></div>
                  <span class="absolute top-3 left-3 text-xs font-mono-code font-bold px-2.5 py-1 rounded-full bg-indigo-500 text-white">Vue combinée</span>
                  <span class="absolute top-3 right-3 text-xs font-mono-code font-bold px-2.5 py-1 rounded-full bg-black/60 text-white">${totalSt.total} PDF</span>
                  <div class="absolute bottom-3 left-3.5 right-3.5">
                    <span class="block text-base sm:text-lg font-bold text-white">🌐 Toutes les écoles réunies</span>
                  </div>
                </div>
                <div class="p-4 flex-1 flex flex-col justify-between gap-3">
                  <p class="text-xs sm:text-sm" style="color:var(--text-secondary)">Comparer tous les Cours, TD et DS des ${schoolEntries.length} écoles sur une seule page.</p>
                  <div class="flex items-center justify-between pt-2.5 border-t text-xs font-bold" style="border-color:var(--border-subtle);color:var(--accent-1)">
                    <span>${totalSt.cours} Cours · ${totalSt.td} TD · ${totalSt.eval} DS</span>
                    <span>Tout voir →</span>
                  </div>
                </div>
              </button>` : ''}
          </div>
        </div>`;
      return;
    }

    /* --- ÉTAPE 3 : DOCUMENTS DE L'ÉCOLE POUR CE COURS --- */
    const isAll = bibState.school === '__ALL__';
    const baseDocs = isAll ? lessonItems : lessonItems.filter(x => x.school === bibState.school);
    const docs = baseDocs.filter(x => matchType(x.type, bibState.typeCat));
    const stBase = countCats(baseDocs);
    const photoSrc = isAll ? getSchoolPhotoSrc('Banque Classiques CPGE') : getSchoolPhotoSrc(bibState.school);
    const meta = isAll ? { city: 'Toutes les écoles', accent: sm.accent } : getSchoolMeta(bibState.school);

    box.innerHTML = stepperHtml + `
      <div class="space-y-5">
        <!-- Bandeau Photo École + Cours -->
        <div class="obs-card rounded-3xl overflow-hidden">
          <div class="relative h-36 sm:h-44">
            <img src="${photoSrc}" alt="${escHtml(isAll ? 'Toutes les écoles' : bibState.school)}" class="w-full h-full object-cover" />
            <div class="bib-school-photo-fade"></div>
            <div class="absolute inset-0 p-5 sm:p-6 flex flex-col justify-between">
              <div class="flex flex-wrap items-center gap-2">
                <button onclick="bibGoSchools()" class="px-3.5 py-1.5 rounded-full text-xs font-bold bg-black/60 text-white backdrop-blur-md hover:bg-black/80">← Changer d’école</button>
                <button onclick="bibGoCourses()" class="px-3.5 py-1.5 rounded-full text-xs font-semibold bg-black/45 text-white/90 backdrop-blur-md hover:bg-black/75">← Autre cours</button>
              </div>
              <div>
                <span class="text-xs font-mono-code font-bold px-2.5 py-0.5 rounded-full" style="background:${meta.accent};color:#fff">${escHtml(meta.city)}</span>
                <h2 class="text-xl sm:text-2xl font-bold text-white mt-1.5">${escHtml(isAll ? 'Toutes les écoles' : bibState.school)} — ${escHtml(lInfo.label)}</h2>
              </div>
            </div>
          </div>
          <div class="p-4 flex flex-wrap items-center justify-between gap-3 border-t" style="border-color:var(--border-subtle)">
            <div class="flex flex-wrap gap-2">
              ${[
                ['all', `Tous (${stBase.total})`],
                ['cours', `📘 Cours & Résumés (${stBase.cours})`],
                ['td', `✏️ TD & Corrigés (${stBase.td})`],
                ['eval', `📝 DS, DM & Problèmes (${stBase.eval})`]
              ].map(([k, lbl]) => `
                <button onclick="bibSetType('${k}')" class="puce text-xs"
                        style="${bibState.typeCat === k ? `background:${sm.accent};border-color:${sm.accent};color:#fff` : ''}">${lbl}</button>
              `).join('')}
            </div>
            ${openSiteFn ? `<button onclick="${openSiteFn}" class="puce text-xs" style="color:${sm.accent};border-color:${sm.accent}66">📖 Cours du site →</button>` : ''}
          </div>
        </div>

        ${docs.length ? `
          <div class="grid grid-cols-1 md:grid-cols-2 gap-4">
            ${docs.map(x => renderDocCard(x, !isAll)).join('')}
          </div>
        ` : `
          <div class="obs-card rounded-2xl p-8 text-center">
            <p class="text-base font-semibold mb-2">Aucun document dans cette catégorie</p>
            <button onclick="bibSetType('all')" class="puce text-xs">Afficher tous les documents (${stBase.total})</button>
          </div>
        `}
      </div>`;
  }

  /* Actions Bibliothèque */
  window.bibSetSubj = function (s) {
    bibState.subj = s;
    bibState.viewMode = 'flow';
    bibState.lesson = '';
    bibState.school = '';
    bibState.typeCat = 'all';
    bibState.search = '';
    bibState.expanded = {};
    window.render();
  };
  window.bibSetViewMode = function (vm) {
    bibState.viewMode = vm;
    if (vm !== 'flow') { bibState.school = ''; bibState.typeCat = 'all'; }
    bibState.search = '';
    bibState.expanded = {};
    window.render();
  };
  window.bibGoCourses = function () { bibState.lesson = ''; bibState.school = ''; bibState.typeCat = 'all'; renderBiblioBody(); window.scrollTo({ top: 0, behavior: 'smooth' }); };
  window.bibGoSchools = function () { bibState.school = ''; bibState.typeCat = 'all'; renderBiblioBody(); window.scrollTo({ top: 0, behavior: 'smooth' }); };
  window.bibSelectLesson = function (lid) { bibState.lesson = lid; bibState.school = ''; bibState.typeCat = 'all'; renderBiblioBody(); window.scrollTo({ top: 0, behavior: 'smooth' }); };
  window.bibSelectSchool = function (sc) { bibState.school = sc; bibState.typeCat = 'all'; renderBiblioBody(); window.scrollTo({ top: 0, behavior: 'smooth' }); };
  window.bibPickSchool = function (sc) { bibState.school = sc; bibState.typeCat = 'all'; bibState.expanded = {}; renderBiblioBody(); window.scrollTo({ top: 0, behavior: 'smooth' }); };
  window.bibSetType = function (t) { bibState.typeCat = t; renderBiblioBody(); };
  window.bibOnSearch = function (val) { bibState.search = val; renderBiblioBody(); };
  window.bibClearSearch = function () {
    bibState.search = '';
    const inp = document.getElementById('biblio-search-input');
    if (inp) inp.value = '';
    renderBiblioBody();
  };
  window.bibExpand = function (gk) { bibState.expanded[gk] = true; renderBiblioBody(); };
  window.bibToggleSchool = function (sc) { bibState.viewMode = 'ecoles'; bibState.school = sc; window.render(); };
  window.bibSetMode = function (m) { window.bibSetViewMode(m === 'favs' ? 'favs' : (m === 'ecole' ? 'ecoles' : 'flow')); };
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
      if (typeof window.showToast === 'function') window.showToast('⭐ Ajouté aux Favoris');
    }
    const y = window.scrollY;
    window.render();
    window.scrollTo({ top: y, behavior: 'instant' });
  };
  window.bibClearFavs = function () {
    saveBibFavs([]);
    if (typeof window.showToast === 'function') window.showToast('Favoris vidés');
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

  /* Sélecteur d'École avec Photos DANS les onglets PDF de chaque chapitre (Maths, Optique, Méca, Physique, Chimie, SI) */
  window.setChapterBibSchool = function (key, schoolName) {
    chapterSchoolSel[key] = schoolName || '';
    window.render();
  };

  window.renderDriveDocsForLesson = function (subj, lessonId, partId) {
    const all = getBiblioData().filter(it => it.subj === subj);
    const exact = all.filter(it => it.lesson === lessonId);
    const partExtra = partId ? all.filter(it => it.part === partId && it.lesson !== lessonId && String(it.lesson || '').endsWith('-0')) : [];
    const combined = exact.concat(partExtra);
    const key = subj + ':' + lessonId;
    const selectedSchool = chapterSchoolSel[key] || '';

    if (!combined.length) {
      return `
        <div class="cours">
          <div class="obs-card rounded-2xl p-8 text-center space-y-3">
            <p class="text-base font-bold">Aucun PDF externe rattaché directement à ce chapitre</p>
            <p class="text-sm" style="color:var(--text-secondary)">Explorez toute la Bibliothèque par cours et par école.</p>
            <button onclick="openBiblioFiltered('${escHtml(subj)}','')" class="puce">📚 Ouvrir la Bibliothèque →</button>
          </div>
        </div>`;
    }

    const bySchool = new Map();
    combined.forEach(it => {
      if (!bySchool.has(it.school)) bySchool.set(it.school, []);
      bySchool.get(it.school).push(it);
    });
    const schoolEntries = Array.from(bySchool.entries()).sort((a, b) => b[1].length - a[1].length);

    // Si aucune école choisie : afficher d'abord les Cartes Photo des Écoles !
    if (!selectedSchool) {
      const totalSt = countCats(combined);
      return `
        <div class="cours space-y-5">
          <div class="obs-card rounded-2xl p-5 flex flex-wrap items-center justify-between gap-3">
            <div>
              <p class="text-xs font-mono-code uppercase font-bold" style="color:var(--accent-1)">Choisissez votre école</p>
              <h2 class="text-xl font-bold mt-0.5" style="margin-bottom:0">PDF du chapitre par École (${combined.length} documents · ${schoolEntries.length} écoles)</h2>
            </div>
            <button onclick="openBiblioFiltered('${escHtml(subj)}', '${escHtml(lessonId)}')" class="puce text-xs">📚 Ouvrir en plein écran →</button>
          </div>
          <div class="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-4">
            ${schoolEntries.map(([sc, arr]) => renderSchoolPhotoCard(sc, countCats(arr), `setChapterBibSchool('${escHtml(key)}','${escHtml(sc)}')`)).join('')}
            ${schoolEntries.length > 1 ? renderSchoolPhotoCard('Banque Classiques CPGE', totalSt, `setChapterBibSchool('${escHtml(key)}','__ALL__')`, `Afficher les ${combined.length} documents de toutes les écoles`) : ''}
          </div>
        </div>`;
    }

    // École choisie : afficher les documents propres de cette école pour ce chapitre
    const isAll = selectedSchool === '__ALL__';
    const docs = isAll ? combined : (bySchool.get(selectedSchool) || []);
    const grpCours = docs.filter(it => (TYPE_META[it.type] || {}).cat === 'cours');
    const grpTd = docs.filter(it => (TYPE_META[it.type] || {}).cat === 'td');
    const grpEval = docs.filter(it => (TYPE_META[it.type] || {}).cat === 'eval');

    const renderBucket = (title, color, arr) => arr.length ? `
      <div class="bloc">
        <div class="flex items-center justify-between gap-2 mb-4">
          <h2 style="color:${color};margin:0">${title}</h2>
          <span class="text-xs font-mono-code font-bold px-2.5 py-0.5 rounded-full" style="background:${color}22;color:${color}">${arr.length}</span>
        </div>
        <div class="grid grid-cols-1 md:grid-cols-2 gap-3.5">${arr.map(x => renderDocCard(x, !isAll)).join('')}</div>
      </div>` : '';

    return `
      <div class="cours space-y-5">
        <div class="obs-card rounded-2xl p-4 sm:p-5 flex flex-wrap items-center justify-between gap-3">
          <div class="flex items-center gap-3">
            <img src="${getSchoolPhotoSrc(isAll ? 'Banque Classiques CPGE' : selectedSchool)}" alt="" class="w-14 h-10 rounded-xl object-cover shrink-0 border" style="border-color:var(--border-strong)" />
            <div>
              <p class="text-xs font-mono-code uppercase font-bold" style="color:var(--accent-1)">École sélectionnée</p>
              <h3 class="text-base sm:text-lg font-bold">${escHtml(isAll ? 'Toutes les écoles réunies' : selectedSchool)} <span class="text-xs font-mono-code opacity-70">(${docs.length} PDF)</span></h3>
            </div>
          </div>
          <button onclick="setChapterBibSchool('${escHtml(key)}','')" class="puce text-xs">← Changer d’école</button>
        </div>
        ${renderBucket('📘 Cours & Résumés', '#06B6D4', grpCours)}
        ${renderBucket('✏️ TD & Corrigés', '#6366F1', grpTd)}
        ${renderBucket('📝 DS, DM & Problèmes', '#F59E0B', grpEval)}
      </div>`;
  };

  window.renderBibliographiePage = function () {
    const all = getBiblioData();
    const sm = SUBJ_META[bibState.subj] || SUBJ_META.maths;
    const favCount = getBibFavs().length;
    const recentItems = getBibRecent().map(rid => all.find(x => x.id === rid)).filter(Boolean).slice(0, 4);

    return `
      <section class="fade-in space-y-6">
        <div class="flex flex-wrap items-center justify-between gap-2">
          <button onclick="navigate('home')" class="inline-flex items-center gap-2 text-sm font-medium hover:text-cyan-400 transition-colors" style="color:var(--text-secondary)">
            <span>←</span><span>Retour à l’accueil</span>
          </button>
          <span class="text-xs font-mono-code px-3 py-1 rounded-full border" style="background:var(--bg-surface);border-color:var(--border-subtle);color:#10B981">
            ✓ ${all.length} PDF classés · Cours → École
          </span>
        </div>

        <!-- En-tête épuré Bibliothèque -->
        <div class="obs-card rounded-3xl p-6 sm:p-8 flex flex-col lg:flex-row lg:items-end justify-between gap-6">
          <div class="max-w-2xl">
            <span class="inline-flex items-center gap-2 px-3 py-1 rounded-full border text-xs font-mono-code uppercase tracking-wider font-semibold mb-3"
                  style="background:var(--bg-elevated);border-color:var(--border-strong);color:var(--accent-1)">
              📚 Bibliothèque Scientifique CPGE
            </span>
            <h1 class="text-2xl sm:text-4xl font-bold tracking-tight mb-2">Choisissez votre Cours, puis votre École</h1>
            <p class="text-sm sm:text-base leading-relaxed" style="color:var(--text-secondary)">
              Toutes les leçons condensées et ordonnées par grande partie : sélectionnez un cours, puis choisissez l’établissement (<strong>LYDEX, LYMED, Lycée Med V, Ibn Ghazi, Ibn Timiya, Moulay Youssef, LLG…</strong>) pour lire ses Cours, TD et DS.
            </p>
          </div>
          <!-- Recherche directe -->
          <div class="w-full lg:w-96 shrink-0">
            <input id="biblio-search-input" type="search" value="${escHtml(bibState.search)}"
                   oninput="bibOnSearch(this.value)"
                   placeholder="Recherche directe (ex. : Gauss, Matrices, DS 2024…)"
                   class="w-full rounded-2xl px-4 py-3 text-sm border focus:outline-none focus:border-cyan-400"
                   style="background:var(--bg-elevated);border-color:var(--border-strong);color:var(--text-primary)" />
          </div>
        </div>

        <!-- Barre Matières + Écoles CPGE + Favoris -->
        <div class="flex flex-wrap items-center justify-between gap-3">
          <div class="flex flex-wrap items-center gap-2">
            ${['maths', 'physique', 'chimie', 'si'].map(k => {
              const m = SUBJ_META[k];
              const cnt = all.filter(x => x.subj === k).length;
              const active = bibState.viewMode === 'flow' && bibState.subj === k;
              return `
                <button onclick="bibSetSubj('${k}')"
                        class="px-4 py-2.5 rounded-2xl border text-sm font-bold transition-all flex items-center gap-2"
                        style="${active
                          ? `background:${m.accent};border-color:${m.accent};color:#fff;box-shadow:0 8px 20px -8px ${m.accent}aa`
                          : `background:var(--bg-surface);border-color:var(--border-subtle);color:var(--text-primary)`}">
                  <span>${m.icon} ${m.label}</span>
                  <span class="text-xs font-mono-code px-2 py-0.5 rounded-full" style="${active ? 'background:rgba(255,255,255,0.22);color:#fff' : `background:${m.accent}1f;color:${m.accent}`}">${cnt}</span>
                </button>`;
            }).join('')}
          </div>

          <div class="flex flex-wrap items-center gap-2">
            <button onclick="bibSetViewMode('ecoles')"
                    class="px-4 py-2.5 rounded-2xl border text-sm font-semibold transition-all"
                    style="${bibState.viewMode === 'ecoles' ? 'background:var(--accent-1);border-color:var(--accent-1);color:#fff' : 'background:var(--bg-surface);border-color:var(--border-strong);color:var(--text-primary)'}">
              🏫 Galerie Écoles CPGE
            </button>
            <button onclick="bibSetViewMode('favs')"
                    class="px-4 py-2.5 rounded-2xl border text-sm font-semibold transition-all"
                    style="${bibState.viewMode === 'favs' ? 'background:#F59E0B;border-color:#F59E0B;color:#fff' : 'background:var(--bg-surface);border-color:var(--border-strong);color:var(--text-primary)'}">
              ⭐ Favoris (${favCount})
            </button>
          </div>
        </div>

        ${recentItems.length && !bibState.lesson && bibState.viewMode === 'flow' ? `
          <div class="flex flex-wrap items-center gap-2 text-xs">
            <span class="font-mono-code uppercase font-semibold" style="color:var(--text-muted)">🕒 Récents :</span>
            ${recentItems.map(r => `
              <button onclick="openDrivePreview('${escHtml(r.id)}')" class="puce text-xs max-w-[230px]">
                <span class="truncate">📄 ${escHtml(r.title)}</span>
              </button>`).join('')}
          </div>` : ''}

        <!-- Contenu guidé (Cours -> Écoles -> Documents) -->
        <div id="biblio-results-container"></div>
      </section>
    `;
  };

  window.afterRenderBibliographie = function () {
    renderBiblioBody();
  };

  window.renderSubjectPdfTab = function (subj) {
    if (!SUBJ_META[subj]) {
      return `
        <div class="obs-card rounded-2xl p-6 text-center space-y-3">
          <h3 class="text-lg font-bold">Export PDF A4 intégré sur chaque chapitre</h3>
          <p class="text-sm" style="color:var(--text-secondary)">Ouvrez n’importe quel chapitre d’Informatique MPSI (onglet Cours) et cliquez sur <strong>⬇ PDF Cours</strong> ou <strong>✅ PDF TD + Corrigés</strong>.</p>
          <button onclick="state.subjectTab='cours'; render()" class="puce text-xs">Voir les 12 chapitres →</button>
        </div>`;
    }
    const sm = SUBJ_META[subj];
    const items = getBiblioData().filter(it => it.subj === subj);
    const byLesson = new Map();
    items.forEach(it => {
      if (!byLesson.has(it.lesson)) byLesson.set(it.lesson, []);
      byLesson.get(it.lesson).push(it);
    });
    const groups = LESSON_GROUPS[subj] || [];
    const lessonsList = LESSONS[subj] || [];
    return `
      <div class="space-y-6">
        <div class="obs-card rounded-2xl p-5 flex flex-wrap items-center justify-between gap-3">
          <div>
            <p class="text-xs font-mono-code uppercase font-bold" style="color:${sm.accent}">Bibliothèque ${sm.label} · ${items.length} PDF</p>
            <h2 class="text-xl font-bold mt-0.5">Choisissez un cours, puis votre école</h2>
          </div>
          <button onclick="openBiblioFiltered('${subj}','ecoles')" class="puce text-xs">🏫 Voir la galerie des écoles →</button>
        </div>
        ${groups.map(grp => {
          const grpLessons = lessonsList.filter(l => l.part === grp.id && byLesson.has(l.id));
          if (!grpLessons.length) return '';
          return `
            <div class="space-y-3">
              <div class="flex items-center gap-2.5 pb-1.5 border-b" style="border-color:var(--border-subtle)">
                <span class="w-1.5 h-5 rounded-full" style="background:${grp.color}"></span>
                <h3 class="text-base font-bold">${escHtml(grp.title)}</h3>
              </div>
              <div class="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-3">
                ${grpLessons.map(l => {
                  const arr = byLesson.get(l.id) || [];
                  const scCount = new Set(arr.map(x => x.school)).size;
                  return `
                    <button onclick="openBiblioFiltered('${subj}','${escHtml(l.id)}')" class="bib-lesson-card group">
                      <div>
                        <div class="flex items-center justify-between gap-2 mb-1.5">
                          <span class="text-xs font-mono-code font-bold px-2 py-0.5 rounded-md" style="background:${grp.color}1f;color:${grp.color}">${escHtml(l.code || l.id)}</span>
                          <span class="text-xs font-mono-code" style="color:var(--text-muted)">🏫 ${scCount} école${scCount > 1 ? 's' : ''} · ${arr.length} PDF</span>
                        </div>
                        <div class="bib-lesson-title">${escHtml(l.label)}</div>
                      </div>
                      <span class="text-xs font-bold pt-2 border-t" style="border-color:var(--border-subtle);color:${grp.color}">Choisir l’école →</span>
                    </button>`;
                }).join('')}
              </div>
            </div>`;
        }).join('')}
      </div>`;
  };

  window.renderSubjectDsArchive = function (subj) {
    const items = getBiblioData().filter(it => it.subj === subj && ((TYPE_META[it.type] || {}).cat === 'eval'));
    if (!items.length) {
      return `
        <div class="obs-card rounded-2xl p-8 text-center space-y-3">
          <h3 class="text-lg font-bold">Sujets types &amp; Préparation DS</h3>
          <p class="text-sm max-w-xl mx-auto" style="color:var(--text-secondary)">Entraînez-vous avec les exercices de niveau Palier 3 (Concours CNC) présents dans les feuilles TD de chaque chapitre, puis chronométrez-vous avec le Studio Pomodoro (Mode DS 2h).</p>
          <div class="flex flex-wrap justify-center gap-2">
            <button onclick="state.subjectTab='td'; render()" class="puce text-xs">Voir les feuilles TD →</button>
            <button onclick="navigate('pomodoro')" class="puce text-xs">⏱ Chrono DS (2h) →</button>
          </div>
        </div>`;
    }
    const shown = items.slice(0, 24);
    return `
      <div class="space-y-4">
        <div class="obs-card rounded-2xl p-5 flex flex-wrap items-center justify-between gap-3">
          <div>
            <p class="text-xs font-mono-code uppercase font-bold text-amber-400">Annales &amp; Évaluations</p>
            <h2 class="text-xl font-bold mt-0.5">${items.length} DS, DM &amp; Problèmes disponibles</h2>
          </div>
          <button onclick="openBiblioFiltered('${subj}','')" class="puce text-xs">📚 Ouvrir dans la Bibliothèque →</button>
        </div>
        <div class="grid grid-cols-1 md:grid-cols-2 gap-4">
          ${shown.map(x => renderDocCard(x, false)).join('')}
        </div>
      </div>`;
  };

  window.subjectGlobalStats = subjectGlobalStats;
  window.courseChapterStats = courseChapterStats;
  window.physGlobalStats = physGlobalStats;
  window.physChapterStats = physChapterStats;
  window.renderMathPhys = renderMathPhys;
  window.bibState = bibState;
})();
