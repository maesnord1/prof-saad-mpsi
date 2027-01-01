/* ============================================================================
   Maestr CPGE — Moteur Multi-Matières (Physique 28, Chimie 10,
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
    ],
    info: [
      { id: 'i1', title: 'I · Architecture, Python, Preuves & Récursivité', color: '#A855F7' },
      { id: 'i2', title: 'II · Structures, Piles/Files, Fichiers, NumPy & Images', color: '#06B6D4' },
      { id: 'i3', title: 'III · Tris, Ingénierie Numérique & Annales CNC', color: '#10B981' }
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
    ],
    info: [
      { id: 'i1-1', part: 'i1', code: '1.1', label: 'Architecture & Représentation des nombres (IEEE 754)', chap: 'i1-1' },
      { id: 'i1-2', part: 'i1', code: '1.2', label: 'Bases du langage Python & Contrôle de flux', chap: 'i1-2' },
      { id: 'i1-3', part: 'i1', code: '1.3', label: 'Fonctions, portée, modularité & tests', chap: 'i1-3' },
      { id: 'i1-4', part: 'i1', code: '1.4', label: 'Invariants, Terminaison & Complexité', chap: 'i1-4' },
      { id: 'i1-5', part: 'i1', code: '1.5', label: 'Récursivité & Diviser pour régner', chap: 'i1-5' },
      { id: 'i2-1', part: 'i2', code: '2.1', label: 'Types composés Python (listes, tuples, dicts, aliasing)', chap: 'i2-1' },
      { id: 'i2-2', part: 'i2', code: '2.2', label: 'Piles (LIFO) & Files (FIFO)', chap: 'i2-2' },
      { id: 'i2-3', part: 'i2', code: '2.3', label: 'Gestion des fichiers texte & CSV', chap: 'i2-3' },
      { id: 'i2-4', part: 'i2', code: '2.4', label: 'NumPy & Matplotlib scientifique', chap: 'i2-4' },
      { id: 'i2-5', part: 'i2', code: '2.5', label: 'Traitement d’images numériques (RVB, filtres)', chap: 'i2-5' },
      { id: 'i3-1', part: 'i3', code: '3.1', label: 'Recherche dichotomique & Algorithmes de tri', chap: 'i3-1' },
      { id: 'i3-2', part: 'i3', code: '3.2', label: 'Ingénierie numérique (Euler, Newton, Intégration, Gauss)', chap: 'i3-2' },
      { id: 'i-ds', part: 'i3', code: 'DS',  label: 'Annales CNC, Centrale & Scripts Python CPGE' }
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
    si:       { label: 'Sciences de l’Ingénieur', short: 'SI',       accent: '#F59E0B', icon: '⚙' },
    info:     { label: 'Informatique',            short: 'Info',     accent: '#A855F7', icon: '💻' }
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

  let _AUGMENTED_BIBLIO = null;
  function getBiblioData() {
    if (_AUGMENTED_BIBLIO) return _AUGMENTED_BIBLIO;
    const base = Array.isArray(window.BIBLIO_ALL) ? window.BIBLIO_ALL.slice() : [];
    const infoChaps = (LESSONS.info || []).filter(l => l.chap);
    const infoExtra = [];
    infoChaps.forEach((l, idx) => {
      const sch = idx % 3 === 0 ? 'LYDEX Benguerir' : (idx % 3 === 1 ? 'LYMED MPSI 2' : 'Banque Classiques CPGE');
      infoExtra.push(
        { id: 'site_info_c_' + l.id, title: `Cours PDF A4 · ${l.label} · Maestr MPSI`, subj: 'info', school: sch, type: 'cours', part: l.part, lesson: l.id, ext: 'PDF A4', sitePdf: { chId: l.chap, mode: 'cours' } },
        { id: 'site_info_td_' + l.id, title: `TD + Corrigés PDF A4 · ${l.label} · Maestr MPSI`, subj: 'info', school: sch, type: 'td_corr', part: l.part, lesson: l.id, ext: 'PDF A4', sitePdf: { chId: l.chap, mode: 'td_corr' } },
        { id: 'site_info_all_' + l.id, title: `Polycopié Complet · ${l.label} · Banque CPGE`, subj: 'info', school: 'Banque Classiques CPGE', type: 'cours', part: l.part, lesson: l.id, ext: 'PDF A4', sitePdf: { chId: l.chap, mode: 'all' } }
      );
    });
    const partnerExtra = [
      { id: 'ext_info_llg_1', title: 'Cours & TD IPT / Informatique MPSI2 · CPGE Paradise (LLG)', subj: 'info', school: 'Lycée Louis-le-Grand (LLG)', type: 'cours', part: 'i1', lesson: 'i1-2', ext: 'WEB', externalUrl: 'https://cpge-paradise.com/' },
      { id: 'ext_info_llg_2', title: 'TD Algorithmique, Tris & Récursivité · CPGE Paradise (LLG)', subj: 'info', school: 'Lycée Louis-le-Grand (LLG)', type: 'td', part: 'i3', lesson: 'i3-1', ext: 'WEB', externalUrl: 'https://cpge-paradise.com/' },
      { id: 'ext_info_lazrak', title: 'Scripts Python Physique & Ingénierie Numérique · Pr Y. Lazrak', subj: 'info', school: 'Synthèse CPGE Maroc', type: 'td', part: 'i3', lesson: 'i3-2', ext: 'WEB', externalUrl: 'https://www.youssef-lazrak-cpge.com/' },
      { id: 'ext_info_elearn', title: 'Annales Informatique CNC & Python SUP · eLearning.CPGE', subj: 'info', school: 'Synthèse CPGE Maroc', type: 'ds', part: 'i3', lesson: 'i-ds', ext: 'WEB', externalUrl: 'https://elearning-cpge.com/' },
      { id: 'ext_info_ds_1', title: 'DS Informatique MPSI · Structures, Piles & Complexité', subj: 'info', school: 'LYDEX Benguerir', type: 'ds', part: 'i2', lesson: 'i-ds', ext: 'PDF A4', sitePdf: { chId: 'i2-2', mode: 'td_corr' } },
      { id: 'ext_info_ds_2', title: 'DM Python · Traitement d’images & Méthode d’Euler', subj: 'info', school: 'LYMED MPSI 2', type: 'dm', part: 'i3', lesson: 'i-ds', ext: 'PDF A4', sitePdf: { chId: 'i3-2', mode: 'td_corr' } },
      { id: 'ext_phys_lazrak_1', title: 'Cours & TD Physique MPSI Maroc · Pr Y. Lazrak (Site Officiel)', subj: 'physique', school: 'Synthèse CPGE Maroc', type: 'cours', part: 'p1', lesson: 'p1-1', ext: 'WEB', externalUrl: 'https://www.youssef-lazrak-cpge.com/' },
      { id: 'ext_phys_lazrak_2', title: 'DS Corrigés Physique MPSI Maroc · Pr Y. Lazrak', subj: 'physique', school: 'Synthèse CPGE Maroc', type: 'ds_corr', part: 'gen', lesson: 'p-ds', ext: 'WEB', externalUrl: 'https://www.youssef-lazrak-cpge.com/' },
      { id: 'ext_maths_paradise', title: 'Fichiers MPSI2 LLG (Cours, TD, DS & Poly Tosel) · CPGE Paradise', subj: 'maths', school: 'Lycée Louis-le-Grand (LLG)', type: 'cours', part: 'm1', lesson: 'm-01', ext: 'WEB', externalUrl: 'https://cpge-paradise.com/' },
      { id: 'ext_maths_elearn', title: 'Biblio-Concours CNC & Fiches Classiques Maths · eLearning.CPGE', subj: 'maths', school: 'Synthèse CPGE Maroc', type: 'ds', part: 'm5', lesson: 'm-22', ext: 'WEB', externalUrl: 'https://elearning-cpge.com/' },
      { id: 'ext_si_paradise', title: 'Cours & Fiches SII MPSI2 · CPGE Paradise', subj: 'si', school: 'Lycée Louis-le-Grand (LLG)', type: 'cours', part: 's1', lesson: 's-01', ext: 'WEB', externalUrl: 'https://cpge-paradise.com/' }
    ];
    _AUGMENTED_BIBLIO = base.concat(infoExtra, partnerExtra);
    return _AUGMENTED_BIBLIO;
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
    if (item && item.sitePdf && typeof window.openPhysPdf === 'function') {
      window.openPhysPdf(item.sitePdf.chId, item.sitePdf.mode || 'cours');
      return;
    }
    if (item && item.externalUrl) {
      window.open(item.externalUrl, '_blank', 'noopener,noreferrer');
      return;
    }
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
          <div class="flex flex-wrap items-center gap-2 mb-1.5">
            <span class="text-xs font-mono-code uppercase tracking-wider px-2.5 py-0.5 rounded-full font-semibold"
                  style="background:${part.color}22;color:${part.color}">${escHtml(b.name)} · P${part.num}</span>
            <span class="chap-hero-meta-hide-xs text-xs font-mono-code px-2.5 py-0.5 rounded-full border" style="background:var(--bg-elevated);border-color:var(--border-subtle);color:var(--text-secondary)">Ch. ${escHtml(meta.code)} · ${escHtml(meta.hours || '4h')}</span>
            <span class="text-xs font-mono-code ml-auto font-bold" style="color:${st.pct === 100 ? '#10B981' : 'var(--text-muted)'}">${st.pct}%</span>
          </div>
          <h1 class="text-xl sm:text-3xl font-bold tracking-tight mb-2.5">${escHtml(meta.code)} · ${escHtml(meta.title)}</h1>

          <div class="w-full h-1.5 rounded-full overflow-hidden mb-3" style="background:var(--bg-elevated)">
            <div class="h-full rounded-full transition-all duration-300" style="width:${st.pct}%;background:linear-gradient(90deg,${b.accent},#10B981)"></div>
          </div>

          <div class="tabs-scroll-xs flex items-center gap-2 pt-2.5 border-t no-print" style="border-color:var(--border-subtle)">
            <button onclick="openPhysPdf('${chId}','cours')" class="inline-flex items-center gap-1.5 px-3 py-1.5 rounded-xl text-xs font-semibold text-white shadow hover:brightness-110 transition-all shrink-0"
                    style="background: ${b.accent};">⬇ PDF Cours</button>
            <button onclick="openPhysPdf('${chId}','td')" class="inline-flex items-center gap-1.5 px-3 py-1.5 rounded-xl border text-xs font-medium hover:border-cyan-400/60 transition-colors shrink-0"
                    style="background:var(--bg-elevated);border-color:var(--border-strong);color:var(--text-primary)">📝 PDF TD</button>
            <button onclick="openPhysPdf('${chId}','td_corr')" class="inline-flex items-center gap-1.5 px-3 py-1.5 rounded-xl border text-xs font-medium hover:border-emerald-400/60 transition-colors shrink-0"
                    style="background:var(--bg-elevated);border-color:var(--border-strong);color:var(--text-primary)">✅ Corrigés</button>
            <button onclick="openPhysPdf('${chId}','all')" class="inline-flex items-center gap-1.5 px-3 py-1.5 rounded-xl border text-xs font-medium hover:border-indigo-400/60 transition-colors shrink-0"
                    style="background:var(--bg-elevated);border-color:var(--border-strong);color:var(--text-primary)">📚 Complet</button>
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
          <div class="pdf-brand">Maestr CPGE — ${escHtml(b.name)} (Programme Officiel 2026–2027)</div>
          <div class="pdf-sub">Partie ${part.num} : ${escHtml(part.name)} • Chapitre ${escHtml(meta.code)}</div>
        </div>
        <div class="pdf-badge">${escHtml(modeTitles[mode] || 'Document')}</div>
      </div>
      <h1 class="pdf-title">${escHtml(meta.code)} · ${escHtml(meta.title)}</h1>
      ${inner}
      <div class="pdf-footer">
        <span>Sources : ${escHtml((meta.sources || []).join(' · '))}</span>
        <span>Maestr CPGE — Portail MPSI</span>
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
     6. BIBLIOTHÈQUE SCIENTIFIQUE — STRUCTURE ÉCOLE → MATIÈRE → TABLEAU + DEVOIRS
        (Structure Maquette Page 2 + Photos réelles CPGE + 5 matières dont Info)
     ========================================================================== */
  const BIB_SCHOOL_BUCKETS = [
    { id: 'lydex',     name: 'LYDEX Benguerir',                  photo: 'lydex',         city: 'Benguerir',   match: s => /lydex/i.test(s) },
    { id: 'lymed',     name: 'LYMED MPSI 1 et 2',                photo: 'lymed',         city: 'Tétouan',     match: s => /lymed/i.test(s) },
    { id: 'ibntimiya', name: 'Ibn Timiya Marrakech',             photo: 'ibntimiya',     city: 'Marrakech',   match: s => /timiya/i.test(s) },
    { id: 'maroc',     name: 'Med V · Ibn Ghazi · Moulay Youssef', photo: 'med5',        city: 'Casa / Rabat', match: s => /moulay|ghazi|mohammed|zahraoui|synth/i.test(s) },
    { id: 'llg',       name: 'Louis-le-Grand & CPGE Paradise',   photo: 'llg',           city: 'Paris · LLG', match: s => /louis|llg|france/i.test(s) },
    { id: 'banques',   name: 'Banques, Pr Lazrak & Autres',      photo: 'cpge_lib',      city: 'Concours',    match: s => !/lydex|lymed|timiya|moulay|ghazi|mohammed|zahraoui|synth|louis|llg|france/i.test(s) }
  ];

  const bibState = {
    subj: 'physique',      // 'physique' | 'maths' | 'chimie' | 'si' | 'info'
    viewMode: 'matrix',    // 'matrix' (École -> Matière -> Tableau) | 'favs'
    bucketId: 'lydex',     // bucket sélectionné en haut
    openCell: '',          // "lessonId:cours" ou "lessonId:td" pour déplier plusieurs PDF
    showDevoirs: false,
    lesson: '',
    school: '',
    typeCat: 'all',
    search: '',
    expanded: {}
  };

  const chapterSchoolSel = {};

  window.openBiblioFiltered = function (subj, lessonOrPart) {
    bibState.subj = SUBJ_META[subj] ? subj : 'physique';
    bibState.viewMode = 'matrix';
    bibState.showDevoirs = false;
    bibState.openCell = '';
    bibState.search = '';
    bibState.expanded = {};
    if (lessonOrPart && lessonOrPart !== 'all' && lessonOrPart !== 'ecoles' && LESSON_LOOKUP[lessonOrPart]) {
      bibState.search = LESSON_LOOKUP[lessonOrPart].label.split('(')[0].trim().slice(0, 26);
    }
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
    const isSitePdf = !!(it && it.sitePdf);
    const isExtUrl = !!(it && it.externalUrl);
    const openHref = isExtUrl ? it.externalUrl : (locUrl || driveViewUrl(it.id));
    const dlHref = isExtUrl ? it.externalUrl : (locUrl || driveDownloadUrl(it.id));
    const dlAttr = locUrl ? `download="${escHtml((it.title || 'document').replace(/[^A-Za-z0-9._-]+/g, '_') + '.' + ext.toLowerCase())}"` : '';

    return `
      <article class="bib-doc-card" style="border-color:${fav ? 'rgba(245,158,11,0.5)' : 'var(--border-subtle)'}">
        <div>
          <div class="flex flex-wrap items-center justify-between gap-2 mb-2">
            <div class="flex flex-wrap items-center gap-2">
              <span class="text-xs font-mono-code font-bold px-2.5 py-0.5 rounded-full" style="background:${tm.bg};color:${tm.color}">${tm.label}</span>
              ${!hideSchool ? `<span class="text-xs font-medium px-2.5 py-0.5 rounded-full border" style="background:var(--bg-elevated);border-color:var(--border-subtle);color:var(--text-secondary)">🏫 ${escHtml(it.school)}</span>` : ''}
              ${(locUrl || isSitePdf) ? `<span class="text-xs font-mono-code px-2 py-0.5 rounded-full" style="background:rgba(16,185,129,0.14);color:#10B981">✓ Hors-ligne</span>` : ''}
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
                  style="background: linear-gradient(135deg, var(--accent-1), var(--accent-2));">${isSitePdf ? '📄 Ouvrir PDF A4' : (isExtUrl ? '↗ Ouvrir le site' : '👁 Lire le document')}</button>
          ${!isSitePdf ? `
            <a href="${openHref}" target="_blank" rel="noopener noreferrer"
               class="inline-flex items-center gap-1.5 px-3 py-1.5 rounded-xl text-xs font-semibold border hover:border-cyan-400 transition-colors"
               style="background:var(--bg-elevated);border-color:var(--border-strong);color:var(--text-primary)">${isExtUrl ? '↗ Source' : (locUrl ? '↗ Ouvrir' : '↗ Drive')}</a>
          ` : ''}
          ${(!isSitePdf && !isExtUrl) ? `
            <a href="${dlHref}" ${dlAttr} target="_blank" rel="noopener noreferrer" title="Télécharger"
               class="inline-flex items-center gap-1 px-3 py-1.5 rounded-xl text-xs font-semibold border hover:border-emerald-400 transition-colors"
               style="background:var(--bg-elevated);border-color:var(--border-subtle);color:var(--text-secondary)">⬇ Télécharger</a>
          ` : ''}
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

    const q = normTxt((bibState.search || '').trim());

    /* --- 0. MODE FAVORIS --- */
    if (bibState.viewMode === 'favs') {
      const favIds = getBibFavs();
      const favItems = allData.filter(x => favIds.includes(x.id));
      if (!favItems.length) {
        box.innerHTML = `
          <div class="obs-card rounded-3xl p-10 text-center">
            <p class="text-lg font-bold mb-2">⭐ Votre liste de favoris est vide</p>
            <p class="text-sm mb-5" style="color:var(--text-secondary)">Cliquez sur l’étoile <strong>☆</strong> sur n’importe quel document pour le retrouver ici.</p>
            <button onclick="bibSetViewMode('matrix')" class="puce">🏫 Retour aux écoles</button>
          </div>`;
        return;
      }
      box.innerHTML = `
        <div class="space-y-4">
          <div class="flex flex-wrap items-center justify-between gap-2">
            <h2 class="text-xl font-bold text-amber-400">⭐ Mes Documents Favoris (${favItems.length})</h2>
            <div class="flex gap-2">
              <button onclick="bibSetViewMode('matrix')" class="puce text-xs">← Retour aux écoles</button>
              <button onclick="bibClearFavs()" class="text-xs font-semibold text-rose-400 hover:underline px-2">Tout vider</button>
            </div>
          </div>
          <div class="grid grid-cols-1 md:grid-cols-2 gap-4">
            ${favItems.map(x => renderDocCard(x, false)).join('')}
          </div>
        </div>`;
      return;
    }

    /* --- 0B. MODE RECHERCHE GLOBALE INSTANTANÉE --- */
    if (q.length >= 2) {
      const hits = allData.filter(it => {
        const lInfo = LESSON_LOOKUP[it.lesson];
        const hay = normTxt(it.title + ' ' + (it.orig || '') + ' ' + it.school + ' ' + (it.folder || '') + ' ' + (lInfo ? lInfo.label : '') + ' ' + it.type + ' ' + it.subj);
        return hay.includes(q);
      });
      const shown = bibState.expanded.search ? hits : hits.slice(0, 24);
      const rest = hits.length - shown.length;
      box.innerHTML = `
        <div class="space-y-4">
          <div class="flex flex-wrap items-center justify-between gap-2">
            <h2 class="text-lg font-bold">🔍 ${hits.length} document${hits.length > 1 ? 's' : ''} trouvé${hits.length > 1 ? 's' : ''} pour « ${escHtml(bibState.search)} »</h2>
            <button onclick="bibClearSearch()" class="puce text-xs">✕ Effacer la recherche</button>
          </div>
          ${hits.length ? `
            <div class="grid grid-cols-1 md:grid-cols-2 gap-4">${shown.map(x => renderDocCard(x, false)).join('')}</div>
            ${rest > 0 ? `<div class="text-center pt-2"><button onclick="bibExpand('search')" class="puce">+ Afficher les ${rest} autres résultats</button></div>` : ''}
          ` : `<div class="obs-card rounded-2xl p-8 text-center text-sm" style="color:var(--text-secondary)">Aucun document trouvé pour « ${escHtml(bibState.search)} ».</div>`}
        </div>`;
      return;
    }

    /* --- STRUCTURE MAQUETTE PAGE 2 : ÉCOLE SÉLECTIONNÉE → ONGLET MATIÈRE → TABLEAU CHAPITRE | COURS | TD + DEVOIRS --- */
    const bucket = BIB_SCHOOL_BUCKETS.find(b => b.id === bibState.bucketId) || BIB_SCHOOL_BUCKETS[0];
    const bucketDocs = allData.filter(it => bucket.match(it.school || ''));
    const subjDocs = bucketDocs.filter(it => it.subj === bibState.subj);
    const sm = SUBJ_META[bibState.subj] || SUBJ_META.physique;

    // Séparer Devoirs (DS / DM / Problèmes / Colles) vs Cours & TD par chapitre
    const evalDocs = subjDocs.filter(it => (TYPE_META[it.type] || {}).cat === 'eval');
    const dsCount = evalDocs.filter(it => /ds/.test(it.type)).length;
    const dmPbCount = evalDocs.length - dsCount;

    const byLessonCours = new Map();
    const byLessonTd = new Map();
    subjDocs.forEach(it => {
      const cat = (TYPE_META[it.type] || {}).cat || 'cours';
      if (cat === 'eval') return;
      const map = cat === 'td' ? byLessonTd : byLessonCours;
      const lid = it.lesson || 'other';
      if (!map.has(lid)) map.set(lid, []);
      map.get(lid).push(it);
    });

    const groups = LESSON_GROUPS[bibState.subj] || [];
    const lessonsList = (LESSONS[bibState.subj] || []).filter(l => !String(l.id).endsWith('-ds') && !String(l.id).endsWith('-0') && l.id !== 'p-spe');

    const renderCellBtn = (lessonId, kind, arr) => {
      if (!arr || !arr.length) {
        return `<span class="text-xs" style="color:var(--text-muted)">Pas encore</span>`;
      }
      if (arr.length === 1) {
        const doc = arr[0];
        const lbl = doc.externalUrl ? '1 lien ↗' : (doc.sitePdf ? '1 PDF A4' : '1 PDF');
        return `<button type="button" onclick="openDrivePreview('${escHtml(doc.id)}')" class="bib-pdf-chip">${lbl}</button>`;
      }
      const cKey = `${lessonId}:${kind}`;
      const isOpen = bibState.openCell === cKey;
      return `<button type="button" onclick="bibToggleCell('${escHtml(cKey)}')" class="bib-pdf-chip" style="${isOpen ? `background:${sm.accent};color:#fff;border-color:${sm.accent}` : ''}">${arr.length} PDF ${isOpen ? '▴' : '▾'}</button>`;
    };

    const partsHtml = groups.map(grp => {
      const grpLessons = lessonsList.filter(l => l.part === grp.id);
      if (!grpLessons.length) return '';
      const hasAny = grpLessons.some(l => (byLessonCours.get(l.id) || []).length || (byLessonTd.get(l.id) || []).length);
      if (!hasAny && bucketDocs.length > 0 && subjDocs.length > 0 && grp.id === 'gen') return '';

      const rowsHtml = grpLessons.map(l => {
        const cArr = byLessonCours.get(l.id) || [];
        const tArr = byLessonTd.get(l.id) || [];
        const openCours = bibState.openCell === `${l.id}:cours` ? cArr : null;
        const openTd = bibState.openCell === `${l.id}:td` ? tArr : null;
        const expandedArr = openCours || openTd;
        const siteAct = openCourseSiteAction(l);

        return `
          <tr>
            <td>
              <div class="flex items-center gap-2">
                <span class="font-mono-code text-xs font-bold shrink-0" style="color:${grp.color}">${escHtml(l.code || '')}</span>
                ${siteAct
                  ? `<button type="button" onclick="${siteAct}" class="text-left font-medium hover:underline" style="color:var(--text-primary)">${escHtml(l.label)}</button>`
                  : `<span class="font-medium" style="color:var(--text-primary)">${escHtml(l.label)}</span>`}
              </div>
            </td>
            <td class="whitespace-nowrap">${renderCellBtn(l.id, 'cours', cArr)}</td>
            <td class="whitespace-nowrap">${renderCellBtn(l.id, 'td', tArr)}</td>
          </tr>
          ${expandedArr ? `
            <tr>
              <td colspan="3" style="background:var(--bg-elevated);padding:0.9rem">
                <div class="flex items-center justify-between gap-2 mb-2.5">
                  <span class="text-xs font-mono-code font-bold uppercase" style="color:${sm.accent}">${escHtml(l.label)} — ${openCours ? 'Cours & Résumés' : 'TD & Corrigés'} (${expandedArr.length})</span>
                  <button type="button" onclick="bibToggleCell('')" class="text-xs font-semibold px-2 py-0.5 rounded border" style="border-color:var(--border-strong)">Fermer ✕</button>
                </div>
                <div class="grid grid-cols-1 md:grid-cols-2 gap-3">
                  ${expandedArr.map(d => renderDocCard(d, true)).join('')}
                </div>
              </td>
            </tr>` : ''}`;
      }).join('');

      return `
        <div class="space-y-2">
          <h3 class="text-sm sm:text-base font-bold flex items-center gap-2 pt-2" style="color:var(--text-primary)">
            <span class="w-2 h-2 rounded-full shrink-0" style="background:${grp.color}"></span>
            <span>${escHtml(grp.title)}</span>
          </h3>
          <div class="overflow-x-auto rounded-2xl border" style="border-color:var(--border-subtle);background:var(--bg-surface)">
            <table class="bib-matrix-table">
              <thead>
                <tr>
                  <th style="width:66%">Chapitre</th>
                  <th style="width:17%">Cours</th>
                  <th style="width:17%">TD</th>
                </tr>
              </thead>
              <tbody>${rowsHtml}</tbody>
            </table>
          </div>
        </div>`;
    }).join('');

    box.innerHTML = `
      <div class="obs-card rounded-3xl p-5 sm:p-7 space-y-6">
        <div class="flex flex-wrap items-center justify-between gap-3">
          <div>
            <h2 class="text-xl sm:text-2xl font-bold" style="color:var(--text-primary)">${escHtml(bucket.name)}</h2>
            <p class="text-xs sm:text-sm mt-0.5" style="color:var(--text-secondary)">${bucketDocs.length} documents indexés dans cette école · ${subjDocs.length} en ${sm.label}</p>
          </div>
          <!-- Onglets Matières (Physique · Mathématiques · Chimie · SI · Informatique) -->
          <div class="tabs-scroll-xs flex items-center gap-1.5">
            ${['physique', 'maths', 'chimie', 'si', 'info'].map(sk => {
              const m = SUBJ_META[sk];
              const cnt = bucketDocs.filter(x => x.subj === sk).length;
              const act = bibState.subj === sk;
              return `
                <button type="button" onclick="bibSetSubj('${sk}')"
                        class="px-3.5 py-2 rounded-xl border text-xs sm:text-sm font-bold transition-all shrink-0 flex items-center gap-1.5"
                        style="${act
                          ? `background:${m.accent};border-color:${m.accent};color:#fff;box-shadow:0 6px 16px -6px ${m.accent}`
                          : `background:var(--bg-elevated);border-color:var(--border-subtle);color:var(--text-secondary)`}">
                  <span>${m.label}</span>
                  <span class="text-xs font-mono-code opacity-80">(${cnt})</span>
                </button>`;
            }).join('')}
          </div>
        </div>

        ${subjDocs.length ? `
          <div class="space-y-5">${partsHtml}</div>
        ` : `
          <div class="rounded-2xl border p-8 text-center space-y-3" style="background:var(--bg-elevated);border-color:var(--border-subtle)">
            <p class="text-base font-bold">Pas encore de PDF ${sm.label} spécifique dans « ${escHtml(bucket.name)} »</p>
            <p class="text-sm" style="color:var(--text-secondary)">Consultez une autre école ci-dessus ou ouvrez directement les cours ${sm.label} intégrés du portail.</p>
            <button onclick="openSubject('${bibState.subj}')" class="puce text-xs">📖 Ouvrir ${sm.label} sur le portail →</button>
          </div>
        `}

        <!-- Bannière Devoirs à part (Structure exacte Maquette Page 2) -->
        <div class="rounded-2xl border p-4 sm:p-5 flex flex-wrap items-center justify-between gap-3"
             style="background:var(--accent-soft);border-color:var(--accent-border)">
          <div class="text-sm">
            <strong style="color:var(--text-primary)">Devoirs de ${sm.label.toLowerCase()} :</strong>
            <span style="color:var(--text-secondary)"> ${dsCount} DS et ${dmPbCount} DM / Problèmes, rangés à part</span>
          </div>
          <div class="flex flex-wrap gap-2">
            ${evalDocs.length ? `
              <button type="button" onclick="bibToggleDevoirs()"
                      class="px-4 py-2 rounded-xl text-xs sm:text-sm font-bold text-white shadow transition-all hover:brightness-110"
                      style="background:${sm.accent}">
                ${bibState.showDevoirs ? 'Masquer les devoirs ▴' : 'Voir les devoirs ▾'}
              </button>
            ` : `
              <button type="button" onclick="openSubject('${bibState.subj}','ds')" class="puce text-xs">Voir les DS du site →</button>
            `}
          </div>
        </div>

        ${bibState.showDevoirs && evalDocs.length ? `
          <div class="grid grid-cols-1 md:grid-cols-2 gap-4 pt-2">
            ${evalDocs.slice(0, bibState.expanded.devoirs ? 200 : 16).map(d => renderDocCard(d, true)).join('')}
          </div>
          ${evalDocs.length > 16 && !bibState.expanded.devoirs ? `
            <div class="text-center"><button onclick="bibExpand('devoirs')" class="puce text-xs">+ Afficher tous les ${evalDocs.length} devoirs</button></div>
          ` : ''}
        ` : ''}
      </div>
    `;
  }

  /* Actions Bibliothèque */
  window.bibPickBucket = function (bid) {
    bibState.bucketId = bid;
    bibState.viewMode = 'matrix';
    bibState.openCell = '';
    bibState.showDevoirs = false;
    bibState.search = '';
    bibState.expanded = {};
    window.render();
  };
  window.bibToggleCell = function (key) {
    bibState.openCell = (bibState.openCell === key) ? '' : key;
    renderBiblioBody();
  };
  window.bibToggleDevoirs = function () {
    bibState.showDevoirs = !bibState.showDevoirs;
    renderBiblioBody();
  };
  window.bibSetSubj = function (s) {
    bibState.subj = SUBJ_META[s] ? s : 'physique';
    bibState.viewMode = 'matrix';
    bibState.openCell = '';
    bibState.showDevoirs = false;
    bibState.expanded = {};
    renderBiblioBody();
  };
  window.bibSetViewMode = function (vm) {
    bibState.viewMode = vm === 'favs' ? 'favs' : 'matrix';
    bibState.search = '';
    bibState.expanded = {};
    window.render();
  };
  window.bibGoCourses = function () { bibState.viewMode = 'matrix'; renderBiblioBody(); };
  window.bibGoSchools = function () { bibState.viewMode = 'matrix'; renderBiblioBody(); };
  window.bibSelectLesson = function (lid) { bibState.lesson = lid; renderBiblioBody(); };
  window.bibSelectSchool = function (sc) { bibState.school = sc; renderBiblioBody(); };
  window.bibPickSchool = function (sc) { bibState.school = sc; renderBiblioBody(); };
  window.bibSetType = function (t) { bibState.typeCat = t; renderBiblioBody(); };
  window.bibOnSearch = function (val) { bibState.search = val; renderBiblioBody(); };
  window.bibClearSearch = function () {
    bibState.search = '';
    const inp = document.getElementById('biblio-search-input');
    if (inp) inp.value = '';
    renderBiblioBody();
  };
  window.bibExpand = function (gk) { bibState.expanded[gk] = true; renderBiblioBody(); };
  window.bibToggleSchool = function (sc) { bibState.viewMode = 'matrix'; window.render(); };
  window.bibSetMode = function (m) { window.bibSetViewMode(m === 'favs' ? 'favs' : 'matrix'); };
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
    const favCount = getBibFavs().length;
    const sp = window.SCHOOL_PHOTOS || {};

    return `
      <section class="fade-in space-y-6">
        <!-- Entête Bibliothèque (Structure exacte Maquette Page 2) -->
        <div class="flex flex-col md:flex-row md:items-end justify-between gap-4">
          <div>
            <button onclick="navigate('home')" class="inline-flex items-center gap-2 text-xs sm:text-sm font-medium hover:text-cyan-400 transition-colors mb-2" style="color:var(--text-secondary)">
              <span>←</span><span>Retour à l’accueil</span>
            </button>
            <h1 class="text-2xl sm:text-4xl font-bold tracking-tight" style="color:var(--text-primary)">Bibliothèque</h1>
            <p class="text-sm mt-1" style="color:var(--text-secondary)">
              <strong>${all.length} documents</strong>. Choisissez d’abord une école.
            </p>
          </div>
          <div class="flex flex-wrap items-center gap-2.5 w-full md:w-auto">
            <input id="biblio-search-input" type="search" value="${escHtml(bibState.search)}"
                   oninput="bibOnSearch(this.value)"
                   placeholder="Chercher un chapitre ou un PDF…"
                   class="flex-1 md:w-72 rounded-2xl px-4 py-2.5 text-sm border focus:outline-none focus:border-cyan-400"
                   style="background:var(--bg-surface);border-color:var(--border-strong);color:var(--text-primary)" />
            <button type="button" onclick="bibSetViewMode(bibState.viewMode==='favs'?'matrix':'favs')"
                    class="px-3.5 py-2.5 rounded-2xl border text-xs sm:text-sm font-semibold transition-all shrink-0"
                    style="${bibState.viewMode === 'favs' ? 'background:#F59E0B;border-color:#F59E0B;color:#fff' : 'background:var(--bg-surface);border-color:var(--border-strong);color:var(--text-primary)'}">
              ⭐ Favoris (${favCount})
            </button>
          </div>
        </div>

        <!-- Rangée de Cartes Écoles avec Vraies Photos CPGE (Structure Maquette Page 2) -->
        <div class="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-6 gap-3.5">
          ${BIB_SCHOOL_BUCKETS.map(b => {
            const cnt = all.filter(it => b.match(it.school || '')).length;
            const active = bibState.viewMode === 'matrix' && bibState.bucketId === b.id;
            const photo = sp[b.photo] || sp.cpge_lib || '';
            return `
              <button type="button" onclick="bibPickBucket('${b.id}')"
                      class="bib-school-card group text-left"
                      style="${active ? 'border-color:var(--accent-1);box-shadow:0 0 0 2px var(--accent-1), var(--card-shadow-hover);transform:translateY(-2px)' : ''}">
                <div class="bib-school-photo" style="height:112px">
                  <img src="${photo}" alt="${escHtml(b.name)}" loading="lazy" />
                  <div class="bib-school-photo-fade"></div>
                  <div class="absolute bottom-2.5 left-3 right-3">
                    <span class="block text-sm font-bold text-white leading-tight drop-shadow">${escHtml(b.name)}</span>
                    <span class="block text-xs font-mono-code text-white/85 mt-0.5">${cnt} documents</span>
                  </div>
                </div>
              </button>`;
          }).join('')}
        </div>

        <!-- Panneau de l'école active (Onglets Matières + Tableau Chapitre | Cours | TD + Devoirs) -->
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
