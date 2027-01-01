/* ============================================================================
   Maestr CPGE — Sciences de l'Ingénieur (SI) Complète (3 Parties, 14 Chapitres)
   Cours détaillés, schémas SVG, questions de colle & TD progressifs corrigés
   Sources : LYMED MPSI 1 & 2, LYDEX Benguerir, Klub Prépa SII, Programme CPGE
   ============================================================================ */
window.SI_META = (function () {
  const SVGS = {
    chaine: `<svg viewBox="0 0 440 140" class="diag"><rect x="18" y="16" width="90" height="34" rx="7" fill="rgba(99,102,241,.14)" stroke="#818cf8" stroke-width="1.6"/><text x="63" y="37" text-anchor="middle" fill="#c7d2fe" font-size="10.5" font-weight="700">ACQUÉRIR</text><line x1="108" y1="33" x2="148" y2="33" stroke="#818cf8" stroke-width="1.8"/><rect x="148" y="16" width="110" height="34" rx="7" fill="rgba(99,102,241,.14)" stroke="#818cf8" stroke-width="1.6"/><text x="203" y="37" text-anchor="middle" fill="#c7d2fe" font-size="10.5" font-weight="700">TRAITER</text><line x1="258" y1="33" x2="298" y2="33" stroke="#818cf8" stroke-width="1.8"/><rect x="298" y="16" width="122" height="34" rx="7" fill="rgba(99,102,241,.14)" stroke="#818cf8" stroke-width="1.6"/><text x="359" y="37" text-anchor="middle" fill="#c7d2fe" font-size="10.5" font-weight="700">COMMUNIQUER</text><text x="220" y="64" text-anchor="middle" fill="#94a3b8" font-size="9.5">Chaîne d'information (ordres ↓)</text><line x1="203" y1="50" x2="203" y2="78" stroke="#f59e0b" stroke-width="1.8" stroke-dasharray="3,2"/><rect x="18" y="78" width="92" height="36" rx="7" fill="rgba(245,158,11,.14)" stroke="#f59e0b" stroke-width="1.6"/><text x="64" y="100" text-anchor="middle" fill="#fde68a" font-size="10" font-weight="700">ALIMENTER</text><line x1="110" y1="96" x2="124" y2="96" stroke="#f59e0b" stroke-width="1.8"/><rect x="124" y="78" width="94" height="36" rx="7" fill="rgba(245,158,11,.14)" stroke="#f59e0b" stroke-width="1.6"/><text x="171" y="100" text-anchor="middle" fill="#fde68a" font-size="10" font-weight="700">DISTRIBUER</text><line x1="218" y1="96" x2="232" y2="96" stroke="#f59e0b" stroke-width="1.8"/><rect x="232" y="78" width="90" height="36" rx="7" fill="rgba(245,158,11,.14)" stroke="#f59e0b" stroke-width="1.6"/><text x="277" y="100" text-anchor="middle" fill="#fde68a" font-size="10" font-weight="700">CONVERTIR</text><line x1="322" y1="96" x2="336" y2="96" stroke="#f59e0b" stroke-width="1.8"/><rect x="336" y="78" width="88" height="36" rx="7" fill="rgba(16,185,129,.14)" stroke="#10b981" stroke-width="1.6"/><text x="380" y="100" text-anchor="middle" fill="#6ee7b7" font-size="9.5" font-weight="700">TRANSMETTRE</text><text x="220" y="130" text-anchor="middle" fill="#94a3b8" font-size="9.5">Chaîne d'énergie : η_global = ∏ η_k   •   P = effort × flux</text></svg>`,
    ecarts: `<svg viewBox="0 0 440 135" class="diag"><rect x="148" y="12" width="144" height="32" rx="8" fill="rgba(99,102,241,.16)" stroke="#818cf8" stroke-width="1.8"/><text x="220" y="32" text-anchor="middle" fill="#c7d2fe" font-size="11" font-weight="700">Exigences (CdCF)</text><rect x="28" y="88" width="148" height="34" rx="8" fill="rgba(34,211,238,.14)" stroke="#22d3ee" stroke-width="1.8"/><text x="102" y="109" text-anchor="middle" fill="#a5f3fc" font-size="11" font-weight="700">Système simulé</text><rect x="264" y="88" width="148" height="34" rx="8" fill="rgba(16,185,129,.14)" stroke="#10b981" stroke-width="1.8"/><text x="338" y="109" text-anchor="middle" fill="#6ee7b7" font-size="11" font-weight="700">Système réel</text><line x1="175" y1="44" x2="115" y2="88" stroke="#fbbf24" stroke-width="2"/><text x="112" y="65" fill="#fbbf24" font-size="10" font-weight="700">Écart 1</text><line x1="265" y1="44" x2="325" y2="88" stroke="#f87171" stroke-width="2"/><text x="305" y="65" fill="#f87171" font-size="10" font-weight="700">Écart 3</text><line x1="176" y1="105" x2="264" y2="105" stroke="#34d399" stroke-width="2"/><text x="220" y="99" text-anchor="middle" fill="#34d399" font-size="10" font-weight="700">Écart 2 (Modèle)</text></svg>`,
    liaisons: `<svg viewBox="0 0 440 135" class="diag"><rect x="20" y="22" width="122" height="88" rx="10" fill="rgba(245,158,11,.09)" stroke="#f59e0b" stroke-width="1.6"/><text x="81" y="42" text-anchor="middle" fill="#fbbf24" font-size="11" font-weight="700">Pivot (1 ddl)</text><rect x="52" y="54" width="58" height="24" fill="none" stroke="#e2e8f0" stroke-width="2"/><line x1="36" y1="66" x2="126" y2="66" stroke="#22d3ee" stroke-width="2"/><text x="81" y="98" text-anchor="middle" fill="#94a3b8" font-size="9.5">ω_x ≠ 0 • L_x = 0</text><rect x="159" y="22" width="122" height="88" rx="10" fill="rgba(34,211,238,.09)" stroke="#22d3ee" stroke-width="1.6"/><text x="220" y="42" text-anchor="middle" fill="#22d3ee" font-size="11" font-weight="700">Glissière (1 ddl)</text><rect x="190" y="54" width="60" height="24" fill="none" stroke="#e2e8f0" stroke-width="2"/><line x1="176" y1="66" x2="264" y2="66" stroke="#34d399" stroke-width="2"/><line x1="198" y1="54" x2="212" y2="78" stroke="#e2e8f0" stroke-width="1.5"/><text x="220" y="98" text-anchor="middle" fill="#94a3b8" font-size="9.5">v_x ≠ 0 • X = 0</text><rect x="298" y="22" width="122" height="88" rx="10" fill="rgba(16,185,129,.09)" stroke="#10b981" stroke-width="1.6"/><text x="359" y="42" text-anchor="middle" fill="#34d399" font-size="11" font-weight="700">Rotule (3 ddl)</text><circle cx="359" cy="66" r="14" fill="none" stroke="#e2e8f0" stroke-width="2"/><circle cx="359" cy="66" r="5" fill="#10b981"/><text x="359" y="98" text-anchor="middle" fill="#94a3b8" font-size="9.5">Ω ≠ 0 • M_O = 0</text><text x="220" y="126" text-anchor="middle" fill="#94a3b8" font-size="9.5">Dualité liaison parfaite : P_int = {V} ⊗ {T} = 0   •   mobilité + inconnues statiques = 6</text></svg>`,
    engrenage: `<svg viewBox="0 0 440 135" class="diag"><circle cx="120" cy="68" r="30" fill="rgba(245,158,11,.12)" stroke="#f59e0b" stroke-width="2.4" stroke-dasharray="6,3"/><circle cx="120" cy="68" r="4" fill="#fbbf24"/><text x="120" y="64" text-anchor="middle" fill="#fbbf24" font-size="11" font-weight="700">Z₁</text><circle cx="204" cy="68" r="54" fill="rgba(34,211,238,.1)" stroke="#22d3ee" stroke-width="2.4" stroke-dasharray="7,3"/><circle cx="204" cy="68" r="4" fill="#22d3ee"/><text x="204" y="64" text-anchor="middle" fill="#22d3ee" font-size="11" font-weight="700">Z₂</text><circle cx="150" cy="68" r="4" fill="#f87171"/><text x="150" y="54" text-anchor="middle" fill="#f87171" font-size="10" font-weight="700">I</text><rect x="278" y="20" width="146" height="96" rx="10" fill="rgba(15,23,42,.5)" stroke="#334155" stroke-width="1.4"/><text x="351" y="42" text-anchor="middle" fill="#e2e8f0" font-size="11" font-weight="700">Engrenages &amp; Willis</text><text x="351" y="62" text-anchor="middle" fill="#fbbf24" font-size="10.5">r = ω₂/ω₁ = −Z₁/Z₂</text><text x="351" y="81" text-anchor="middle" fill="#22d3ee" font-size="10.5">a = m(Z₁ + Z₂)/2</text><text x="351" y="100" text-anchor="middle" fill="#34d399" font-size="10">(ω_s − ω_ps)/(ω_e − ω_ps) = λ</text></svg>`,
    boole: `<svg viewBox="0 0 440 135" class="diag"><rect x="24" y="20" width="185" height="94" rx="10" fill="rgba(99,102,241,.09)" stroke="#818cf8" stroke-width="1.6"/><text x="116" y="40" text-anchor="middle" fill="#a5b4fc" font-size="11" font-weight="700">Lois de De Morgan</text><text x="116" y="64" text-anchor="middle" fill="#e2e8f0" font-size="11.5" font-weight="600">¬(a · b) = ¬a + ¬b</text><text x="116" y="84" text-anchor="middle" fill="#e2e8f0" font-size="11.5" font-weight="600">¬(a + b) = ¬a · ¬b</text><text x="116" y="103" text-anchor="middle" fill="#94a3b8" font-size="9.5">a + ¬a·b = a + b</text><rect x="230" y="20" width="188" height="94" rx="10" fill="rgba(245,158,11,.09)" stroke="#f59e0b" stroke-width="1.6"/><text x="324" y="40" text-anchor="middle" fill="#fbbf24" font-size="11" font-weight="700">Tableau de Karnaugh</text><text x="324" y="62" text-anchor="middle" fill="#34d399" font-size="10.5">Code Gray : 00 · 01 · 11 · 10</text><text x="324" y="82" text-anchor="middle" fill="#22d3ee" font-size="10.5">Groupes de 2^k cases adjacentes</text><text x="324" y="102" text-anchor="middle" fill="#94a3b8" font-size="9.5">Simplification minimale garantie</text></svg>`,
    slci: `<svg viewBox="0 0 440 135" class="diag"><line x1="18" y1="54" x2="72" y2="54" stroke="#22d3ee" stroke-width="2"/><text x="36" y="44" fill="#22d3ee" font-size="10.5" font-weight="700">E(p)</text><circle cx="84" cy="54" r="12" fill="rgba(245,158,11,.15)" stroke="#f59e0b" stroke-width="2"/><text x="74" y="48" fill="#34d399" font-size="10">+</text><text x="89" y="74" fill="#f87171" font-size="11">−</text><line x1="96" y1="54" x2="152" y2="54" stroke="#94a3b8" stroke-width="2"/><text x="124" y="44" text-anchor="middle" fill="#fbbf24" font-size="10">ε(p)</text><rect x="152" y="34" width="118" height="40" rx="8" fill="rgba(99,102,241,.16)" stroke="#818cf8" stroke-width="2"/><text x="211" y="58" text-anchor="middle" fill="#c7d2fe" font-size="12" font-weight="700">G(p) (Chaîne dir.)</text><line x1="270" y1="54" x2="412" y2="54" stroke="#34d399" stroke-width="2"/><text x="386" y="44" fill="#34d399" font-size="10.5" font-weight="700">S(p)</text><path d="M342 54 L342 104 L265 104 M158 104 L84 104 L84 66" fill="none" stroke="#94a3b8" stroke-width="2"/><rect x="158" y="88" width="107" height="32" rx="7" fill="rgba(16,185,129,.14)" stroke="#10b981" stroke-width="1.8"/><text x="211" y="108" text-anchor="middle" fill="#6ee7b7" font-size="11" font-weight="700">H(p) (Retour)</text><text x="358" y="128" text-anchor="middle" fill="#fbbf24" font-size="10" font-weight="700">FTBF = G / (1 + G·H)</text></svg>`
  };


  const PARTS = [
    { id: 's1', num: 1, name: 'Analyse et modélisation des systèmes', short: 'Analyse Systèmes', color: '#F59E0B' },
    { id: 's2', num: 2, name: 'Mécanique des solides', short: 'Mécanique SI', color: '#FB923C' },
    { id: 's3', num: 3, name: 'Automatique & SLCI', short: 'Automatique', color: '#EAB308' }
  ];

  const CHAPTERS = [
    { id: 's1-1', part: 's1', bibLesson: 's-01', code: '1.1', title: 'Présentation des systèmes', svg: 'chaine', hours: '2h', sources: ['Klub Prépa SII', 'LYMED MPSI 2', 'LYDEX'] },
    { id: 's1-2', part: 's1', bibLesson: 's-01', code: '1.2', title: 'Besoin et exigences (SysML)', svg: 'ecarts', hours: '3h', sources: ['Klub Prépa SII', 'LYMED MPSI 2'] },
    { id: 's1-3', part: 's1', bibLesson: 's-01', code: '1.3', title: 'Frontières de l’analyse', svg: 'ecarts', hours: '2h', sources: ['Klub Prépa SII', 'LYDEX'] },
    { id: 's1-4', part: 's1', bibLesson: 's-01', code: '1.4', title: 'Chaînes d’information et d’énergie', svg: 'chaine', hours: '4h', sources: ['LYDEX Benguerir', 'LYMED MPSI 2', 'Klub Prépa SII'] },
    { id: 's1-5', part: 's1', bibLesson: 's-01', code: '1.5', title: 'Grandeurs physiques (Effort / Flux)', svg: 'chaine', hours: '3h', sources: ['LYDEX Benguerir', 'Klub Prépa SII'] },
    { id: 's1-6', part: 's1', bibLesson: 's-08', code: '1.6', title: 'Recherche et traitement de l’information', svg: 'boole', hours: '4h', sources: ['LYDEX Benguerir', 'LYMED MPSI 2'] },
    { id: 's1-7', part: 's1', bibLesson: 's-01', code: '1.7', title: 'Caractérisation des écarts', svg: 'ecarts', hours: '2h', sources: ['Klub Prépa SII', 'Programme CPGE'] },
    { id: 's2-1', part: 's2', bibLesson: 's-02', code: '2.1', title: 'Modélisation des liaisons', svg: 'liaisons', hours: '6h', sources: ['LYMED MPSI 2', 'LYDEX Benguerir', 'Klub Prépa SII'] },
    { id: 's2-2', part: 's2', bibLesson: 's-03', code: '2.2', title: 'Cinématique du solide indéformable', svg: 'engrenage', hours: '6h', sources: ['LYMED MPSI 2', 'Klub Prépa SII'] },
    { id: 's2-3', part: 's2', bibLesson: 's-04', code: '2.3', title: 'Statique des solides (PFS)', svg: 'liaisons', hours: '6h', sources: ['LYMED MPSI 2', 'LYDEX Benguerir', 'Klub Prépa SII'] },
    { id: 's3-1', part: 's3', bibLesson: 's-08', code: '3.1', title: 'Systèmes combinatoires', svg: 'boole', hours: '4h', sources: ['Klub Prépa SII', 'LYDEX'] },
    { id: 's3-2', part: 's3', bibLesson: 's-08', code: '3.2', title: 'Systèmes à événements discrets (SED & GRAFCET)', svg: 'boole', hours: '4h', sources: ['LYDEX Benguerir', 'Klub Prépa SII'] },
    { id: 's3-3', part: 's3', bibLesson: 's-08', code: '3.3', title: 'Structures algorithmiques de commande', svg: 'chaine', hours: '3h', sources: ['Klub Prépa SII', 'Programme CPGE'] },
    { id: 's3-4', part: 's3', bibLesson: 's-07', code: '3.4', title: 'Systèmes linéaires continus invariants (SLCI)', svg: 'slci', hours: '8h', sources: ['Klub Prépa SII', 'LYMED MPSI 1 & 2', 'LYDEX'] }
  ];

  return { subj: 'si', subjName: 'Sciences de l’Ingénieur', accent: '#F59E0B', SVGS, PARTS, CHAPTERS };

})();

window.SI_CONTENT = {
"s1-1": {
  formula: "\\text{Système pluritechnologique} : \\text{Matière d'œuvre entrante (MOE)} \\xrightarrow{\\text{Valeur Ajoutée}} \\text{Matière d'œuvre sortante (MOS)}",
  sections: [
    { id: "s1", title: "I. Qu'est-ce qu'un système pluritechnologique ?", type: "def", mins: 15, html: `<p>Un <b>système</b> est un ensemble d'éléments organisés (mécaniques, électriques, hydrauliques, numériques) interagissant pour répondre à un <b>besoin</b> en conférant une <b>valeur ajoutée</b> à une matière d'œuvre (matière, énergie ou information).</p>
<div class="callout def"><b>Les 3 flux fondamentaux :</b><ul><li><b>Flux de Matière :</b> objet déplacé, usiné ou transformé (ex : voiture levée par un pont, pièce percée).</li><li><b>Flux d'Énergie :</b> puissance alimentant le système (électrique, pneumatique, hydraulique, thermique).</li><li><b>Flux d'Information :</b> consignes utilisateur, mesures capteurs, comptes rendus IHM.</li></ul></div>` },
    { id: "s2", title: "II. Cycle de vie et démarche de l'ingénieur", type: "meth", mins: 15, html: `<p>La démarche de l'ingénieur confronte en permanence <b>trois pôles</b> : le <b>cahier des charges (souhaité)</b>, le <b>système réel (mesuré)</b> et le <b>modèle multiphysique (simulé)</b>. L'analyse du cycle de vie (conception → fabrication → utilisation → maintenance → recyclage) intègre l'<b>éco-conception</b> et le bilan énergétique global.</p>` }
  ],
  colles: [
    { q: "Définir la valeur ajoutée d'un système automatisé et donner un exemple.", a: "C'est la modification apportée à la matière d'œuvre entre l'entrée (MOE) et la sortie (MOS) : ex. pour un drone, la position/altitude et la capture d'images ; pour un bras robotisé, le déplacement et le positionnement précis d'une pièce." },
    { q: "Citer les trois types de flux qui traversent la frontière d'un système.", a: "Les flux de matière, d'énergie et d'information." }
  ],
  tds: [
    { id: "e1", lvl: 1, src: "Klub Prépa SII · TD1", mins: 12, title: "Identification de la matière d'œuvre et des flux d'un robot aspirateur",
      statement: "Pour un robot aspirateur autonome : 1) Identifier la MOE, la MOS et la valeur ajoutée. 2) Lister les flux d'énergie, de matière et d'information traversant sa frontière.",
      hints: ["La matière d'œuvre est le sol (ou la poussière au sol)."],
      solution: "1) <b>MOE :</b> sol poussiéreux ; <b>MOS :</b> sol propre ; <b>Valeur ajoutée :</b> élimination autonome de la poussière.<br/>2) <b>Énergie :</b> batterie électrique (recharge 230 V → DC). <b>Matière :</b> air chargé de poussières → air filtré + bac à poussières. <b>Information :</b> consigne utilisateur, détection d'obstacles (ultrasons/LiDAR), niveau de batterie.",
      tip: "Ne jamais confondre l'énergie d'alimentation avec la matière d'œuvre !",
      result: "\\text{MOE : sol sale} \\xrightarrow{\\text{aspiration autonome}} \\text{MOS : sol propre}" }
  ]
},

"s1-2": {
  formula: "\\text{SysML : } \\underbrace{\\text{req, uc}}_{\\text{Besoin}} \\;•\\; \\underbrace{\\text{bdd, ibd}}_{\\text{Structure}} \\;•\\; \\underbrace{\\text{stm, seq, act}}_{\\text{Comportement}}",
  sections: [
    { id: "s1", title: "I. Langage SysML : les 9 diagrammes essentiels", type: "def", mins: 20, html: `<div class="callout def"><b>Les 3 piliers SysML en CPGE :</b>
<ul><li><b>Exigences &amp; Besoin :</b> <code>req</code> (diagramme d'exigences : <code>id</code>, <code>text</code>, liens <code>«deriveReqt»</code>, <code>«refine»</code>, <code>«satisfy»</code>, <code>«verify»</code>) et <code>uc</code> (cas d'utilisation : acteurs + frontière système).</li>
<li><b>Structure :</b> <code>bdd</code> (Block Definition Diagram : décomposition hiérarchique, composition losange plein ◆) et <code>ibd</code> (Internal Block Diagram : ports et flux internes entre sous-blocs).</li>
<li><b>Comportement :</b> <code>stm</code> (machine à états), <code>seq</code> (séquence temporelle) et <code>act</code> (activité).</li></ul></div>` },
    { id: "s2", title: "II. Cahier des Charges Fonctionnel (CdCF)", type: "meth", mins: 15, html: `<p>Chaque exigence technique quantifiable du CdCF s'exprime par un <b>critère d'appréciation</b> (ex : erreur statique, temps de réponse à $5\\%$, couple utile), un <b>niveau</b> (valeur cible + unité) et une <b>flexibilité</b> (tolérance acceptable $\\pm 2\\%$).</p>` }
  ],
  colles: [
    { q: "Quelle est la différence entre un diagramme `bdd` et un diagramme `ibd` en SysML ?", a: "Le `bdd` décrit la hiérarchie et la composition des blocs (qui est composé de quoi), tandis que l'`ibd` décrit les connexions et les flux (matière, énergie, information) échangés entre les composants à l'intérieur d'un bloc." },
    { q: "Que signifient les relations SysML `«satisfy»` et `«verify»` ?", a: "`«satisfy»` relie un bloc matériel/logiciel à l'exigence qu'il réalise ; `«verify»` relie un cas de test (simulation ou essai) à l'exigence qu'il valide." }
  ],
  tds: [
    { id: "e1", lvl: 1, src: "LYMED MPSI 2 · TD SysML", mins: 15, title: "Lecture d'un diagramme d'exigences d'un portail motorisé",
      statement: "Un portail battant motorisé doit s'ouvrir en moins de $15\\,\\text{s}$, s'arrêter automatiquement en moins de $0{,}2\\,\\text{s}$ en cas d'obstacle (force max $150\\,\\text{N}$), et résister à un vent de $80\\,\\text{km/h}$. Classer ces spécifications en critères, niveaux et flexibilités, et indiquer quels diagrammes SysML permettent de représenter la sécurité obstacle.",
      hints: ["La réaction à un obstacle correspond à un changement d'état du système (`stm`) et à un échange chronologique capteur → contrôleur → moteur (`seq`)."],
      solution: "<b>Critères &amp; Niveaux :</b> Temps d'ouverture $\\le 15\\,\\text{s}$ ; Temps d'arrêt obstacle $\\le 0{,}2\\,\\text{s}$ ; Effort d'écrasement $\\le 150\\,\\text{N}$ (flexibilité F0 impérative) ; Tenue au vent $\\ge 80\\,\\text{km/h}$. <b>Diagrammes :</b> `req` (exigences sécurité), `stm` (transition État Ouverture → Arrêt d'urgence), `seq` (chronogramme capteur/carte/moteur).",
      tip: "En concours, citez toujours le nom exact des diagrammes SysML par leur trigramme (`req`, `uc`, `bdd`, `ibd`, `stm`, `seq`) !",
      result: "\\text{req (exigences)} \\;+\\; \\text{stm (états)} \\;+\\; \\text{seq (chronologie)}" }
  ]
},

"s1-3": {
  formula: "\\text{Frontière d'étude} \\implies \\text{Système isolé} \\;\\;\\text{vs}\\;\\; \\text{Milieu extérieur (Interacteurs)}",
  sections: [
    { id: "s1", title: "I. Délimiter la frontière d'étude et les interacteurs", type: "def", mins: 15, html: `<p>Définir la <b>frontière d'étude</b> (enveloppe matérielle ou logicielle) sépare rigoureusement ce qui appartient au <b>système étudié</b> de son <b>environnement extérieur</b> (acteurs principaux, acteurs secondaires, milieu ambiant, perturbations). Tout flux traversant cette frontière constitue une <b>entrée</b> ou une <b>sortie</b> du modèle.</p>
<div class="callout meth"><b>Application en mécanique et en automatique :</b> en mécanique, le choix de la frontière définit le <b>système isolé</b> pour appliquer le PFS (les efforts intérieurs s'annulent deux à deux) ; en automatique, il fixe les <b>grandeurs d'entrée</b> (consigne, perturbation) et de <b>sortie</b> (grandeur asservie).</div>` }
  ],
  colles: [
    { q: "Pourquoi le choix de la frontière d'isolement est-il crucial avant d'appliquer le PFS ?", a: "Parce que les actions mécaniques internes à l'ensemble isolé s'annulent par le principe des actions réciproques : bien choisir la frontière permet d'éliminer les inconnues de liaison non demandées." }
  ],
  tds: [
    { id: "e1", lvl: 1, src: "Klub Prépa SII", mins: 12, title: "Frontières et cas d'utilisation d'un drone de livraison",
      statement: "Définir deux frontières possibles pour l'étude d'un drone livreur : 1) frontière « Drone complet » ; 2) frontière « Groupe moto-propulseur ». Pour chacune, préciser les entrées/sorties et perturbations.",
      hints: ["Pour le moto-propulseur, la batterie et le contrôleur sont à l'extérieur (entrées : tension PWM), la sortie est la poussée."],
      solution: "1) <b>Drone complet :</b> entrées = consigne GPS, recharge électrique ; sorties = colis livré, télémétrie ; perturbations = vent, pluie.<br/>2) <b>Moto-propulseur :</b> entrée = tension/courant du variateur ESC ; sortie = force de poussée $\\vec{F}_p$ et couple résistant ; perturbation = densité de l'air / rafale.",
      tip: "Adapter toujours le niveau de granularité de la frontière à la question posée !",
      result: "\\text{Entrées/Sorties dépendent directement de la frontière choisie}" }
  ]
},

"s1-4": {
  formula: "\\eta_{\\text{global}} = \\frac{P_{\\text{utile}}}{P_{\\text{absorbée}}} = \\prod_{k=1}^{n} \\eta_k \\quad ; \\quad P_{\\text{pertes}} = P_{\\text{abs}}(1 - \\eta_{\\text{global}})",
  sections: [
    { id: "s1", title: "I. Architecture fonctionnelle : chaîne d'information et chaîne d'énergie", type: "def", mins: 20, html: `<div class="callout def"><b>Chaîne d'information :</b>
<ul><li><b>ACQUÉRIR :</b> capteurs (codeur, potentiomètre, gyromètre, capteur de courant/force) + interfaces homme-machine.</li>
<li><b>TRAITER :</b> microcontrôleur, automate programmable (API), FPGA, correcteur analogique/numérique.</li>
<li><b>COMMUNIQUER :</b> bus CAN, Ethernet, Wi-Fi, afficheurs, ordres de commande vers le pré-actionneur.</li></ul>
<b>Chaîne d'énergie :</b>
<ul><li><b>ALIMENTER :</b> réseau électrique, batterie, compresseur, centrale hydraulique.</li>
<li><b>DISTRIBUER (pré-actionneur) :</b> hacheur, onduleur, relais, distributeur pneumatique/hydraulique.</li>
<li><b>CONVERTIR (actionneur) :</b> moteur électrique (MCC, synchrone), vérin pneumatique/hydraulique.</li>
<li><b>TRANSMETTRE :</b> réducteur à engrenages, vis-écrou, poulie-courroie, bielle-manivelle.</li></ul></div>` },
    { id: "s2", title: "II. Bilan de puissance et rendement en cascade", type: "thm", mins: 20, html: `<div class="callout thm"><b>Rendement d'une chaîne en série :</b> lorsque $n$ blocs de rendements $\\eta_1, \\dots, \\eta_n$ sont placés en série sans dérivation : $$\\eta_{\\text{global}} = \\frac{P_{\\text{sortie}}}{P_{\\text{entrée}}} = \\eta_1 \\cdot \\eta_2 \\cdots \\eta_n$$ En <b>phase génératrice / réversible</b> (freinage récupératif), le flux de puissance s'inverse et le rendement s'applique dans le nouveau sens de transit !</div>` }
  ],
  colles: [
    { q: "Citer dans l'ordre les 4 fonctions génériques de la chaîne d'énergie et donner un composant pour chacune.", a: "Alimenter (batterie), Distribuer (hacheur/onduleur), Convertir (moteur à courant continu), Transmettre (réducteur à engrenages / système vis-écrou)." },
    { q: "Comment s'exprime le couple moteur $C_m$ en fonction du couple utile $C_u$, du rapport de réduction $r = \\omega_u/\\omega_m$ et du rendement $\\eta$ ?", a: "$P_u = \\eta P_m \\implies C_u \\omega_u = \\eta C_m \\omega_m \\implies C_m = \\frac{r}{\\eta} C_u$ (en mode moteur, $P_m \\gt P_u$)." }
  ],
  tds: [
    { id: "e1", lvl: 1, src: "LYDEX · TD Chaîne d'énergie", mins: 15, title: "Dimensionnement moteur d'un treuil électrique",
      statement: "Un treuil doit lever une charge $m = 200\\,\\text{kg}$ à vitesse constante $v = 0{,}50\\,\\text{m/s}$ ($g = 9{,}81\\,\\text{m/s}^2$). La chaîne comprend : un tambour de rayon $R = 0{,}10\\,\\text{m}$ ($\\eta_1 = 0{,}95$), un réducteur de rapport $r = \\omega_{\\text{tamb}}/\\omega_m = 1/30$ ($\\eta_2 = 0{,}85$), un moteur électrique ($\\eta_3 = 0{,}90$) et un variateur ($\\eta_4 = 0{,}96$). Calculer : 1) la puissance utile $P_u$ ; 2) le rendement global $\\eta_g$ et la puissance électrique absorbée $P_{\\text{abs}}$ ; 3) la vitesse de rotation $N_m$ (en tr/min) et le couple moteur $C_m$.",
      hints: ["$P_u = m g v$.", "$\\omega_{\\text{tamb}} = v/R$, puis $\\omega_m = \\omega_{\\text{tamb}}/r$ et $C_m = P_m / \\omega_m$ avec $P_m = P_u / (\\eta_1 \\eta_2)$."],
      solution: "1) $P_u = 200\\times 9{,}81\\times 0{,}50 = 981\\,\\text{W}$.<br/>2) $\\eta_g = 0{,}95\\times 0{,}85\\times 0{,}90\\times 0{,}96 = 0{,}698$ ($69{,}8\\%$), d'où $P_{\\text{abs}} = 981 / 0{,}698 \\approx 1406\\,\\text{W}$.<br/>3) $\\omega_{\\text{tamb}} = 0{,}50/0{,}10 = 5{,}0\\,\\text{rad/s} \\implies \\omega_m = 30\\times 5{,}0 = 150\\,\\text{rad/s}$ ($N_m = 150\\times 60/(2\\pi) \\approx 1432\\,\\text{tr/min}$). Puissance mécanique en sortie moteur : $P_m = 981/(0{,}95\\times 0{,}85) = 1215\\,\\text{W} \\implies C_m = 1215/150 = 8{,}10\\,\\text{N}\\cdot\\text{m}$.",
      tip: "Bien distinguer $P_m$ (puissance mécanique à l'arbre moteur) et $P_{\\text{abs}}$ (puissance électrique en amont du variateur) !",
      result: "P_u = 981\\,\\text{W} \\; ; \\; P_{\\text{abs}} = 1406\\,\\text{W} \\; ; \\; N_m = 1432\\,\\text{tr/min} \\; ; \\; C_m = 8{,}10\\,\\text{N}\\cdot\\text{m}" }
  ]
},

"s1-5": {
  formula: "P = e \\cdot f \\quad ; \\quad P_{\\text{trans}} = F\\,v \\quad ; \\quad P_{\\text{rot}} = C\\,\\omega \\quad ; \\quad P_{\\text{élec}} = u\\,i \\quad ; \\quad P_{\\text{hyd}} = \\Delta P\\,Q_v",
  sections: [
    { id: "s1", title: "I. Variables d'effort et de flux dans les domaines physiques", type: "def", mins: 20, html: `<p>Dans tout domaine physique, la puissance instantanée transférée s'écrit comme le produit d'une <b>variable d'effort $e$</b> et d'une <b>variable de flux $f$</b> : $P = e \\cdot f$.</p>
<div class="callout def"><b>Tableau de correspondance multiphysique :</b>
<ul><li><b>Mécanique translation :</b> effort = Force $F$ (N), flux = Vitesse $v$ ($\\text{m/s}$) ⇒ $P = F\\,v$.</li>
<li><b>Mécanique rotation :</b> effort = Couple $C$ ($\\text{N}\\cdot\\text{m}$), flux = Vitesse angulaire $\\omega$ ($\\text{rad/s}$) ⇒ $P = C\\,\\omega$.</li>
<li><b>Électricité :</b> effort = Tension $u$ (V), flux = Courant $i$ (A) ⇒ $P = u\\,i$.</li>
<li><b>Hydraulique / Pneumatique :</b> effort = Différence de pression $\\Delta P$ (Pa), flux = Débit volumique $Q_v$ ($\\text{m}^3/\\text{s}$) ⇒ $P = \\Delta P\\,Q_v$.</li></ul></div>` },
    { id: "s2", title: "II. Convertisseurs et loi entrée-sortie d'un moteur à courant continu (MCC)", type: "thm", mins: 20, html: `<div class="callout thm"><b>Équations électromécaniques du MCC (constante de couple / f.é.m. $K_e = K_t = K$ en $\\text{V}\\cdot\\text{s/rad} = \\text{N}\\cdot\\text{m/A}$) :</b>
$$u(t) = R\\,i(t) + L\\frac{\\mathrm{d}i}{\\mathrm{d}t} + e(t) \\quad ; \\quad e(t) = K\\,\\omega_m(t) \\quad ; \\quad C_m(t) = K\\,i(t)$$
Équation mécanique sur l'arbre : $J\\frac{\\mathrm{d}\\omega_m}{\\mathrm{d}t} = C_m(t) - C_r(t) - f\\,\\omega_m(t)$.</div>` }
  ],
  colles: [
    { q: "Pourquoi la constante de couple $K_t$ et la constante de f.é.m. $K_e$ d'un MCC parfait sont-elles égales en unités SI ?", a: "Par conservation de la puissance électromécanique : $e\\,i = C_m\\,\\omega_m \\implies (K_e\\omega_m) i = (K_t i)\\omega_m \\implies K_e = K_t$." }
  ],
  tds: [
    { id: "e1", lvl: 2, src: "LYDEX · Modèle MCC", mins: 18, title: "Point de fonctionnement en régime permanent d'un MCC",
      statement: "Un MCC a pour paramètres $R = 2{,}0\\,\\Omega$, $K = 0{,}10\\,\\text{N}\\cdot\\text{m/A}$ et est alimenté sous $U = 24\\,\\text{V}$. Il entraîne une charge opposant un couple résistant constant $C_r = 0{,}30\\,\\text{N}\\cdot\\text{m}$ (frottements visqueux négligés). Calculer en régime permanent : le courant $I$, la vitesse $\\omega_m$, la puissance utile et le rendement.",
      hints: ["En régime permanent, $C_m = C_r \\implies I = C_r/K$, puis $E = U - RI = K\\omega_m$."],
      solution: "$I = C_r / K = 0{,}30 / 0{,}10 = 3{,}0\\,\\text{A}$. $E = U - RI = 24 - 2{,}0\\times 3{,}0 = 18\\,\\text{V} \\implies \\omega_m = E / K = 180\\,\\text{rad/s}$ ($1719\\,\\text{tr/min}$). $P_u = C_r \\omega_m = 54\\,\\text{W}$, $P_{\\text{abs}} = U I = 72\\,\\text{W}$, rendement $\\eta = 54/72 = 75\\%$.",
      tip: "En régime permanent sans pertes fer, le rendement d'un MCC vaut simplement $\\eta = E/U = 1 - RI/U$ !",
      result: "I = 3{,}0\\,\\text{A} \\; ; \\; \\omega_m = 180\\,\\text{rad/s} \\; ; \\; \\eta = 75\\%" }
  ]
},

"s1-6": {
  formula: "q = \\frac{U_{\\text{PE}}}{2^n} \\quad ; \\quad \\text{Résolution codeur} = \\frac{360^\\circ}{N_{\\text{pts}}} \\quad ; \\quad f_e \\ge 2\\,f_{\\max}\\;(\\text{Shannon})",
  sections: [
    { id: "s1", title: "I. Capteurs, codeurs incrémentaux et absolus (Gray)", type: "def", mins: 20, html: `<p>Un capteur transforme une grandeur physique (position, vitesse, force, température) en signal électrique. En SI, les deux capteurs angulaires clés sont :</p>
<div class="callout def"><ul><li><b>Codeur incrémental :</b> disque à $N$ fentes + 2 voies $A$ et $B$ en quadrature ($90^\\circ$) pour détecter le <b>sens de rotation</b> (et multiplier la résolution par 4 en comptant tous les fronts !), plus une voie top tour $Z$. Inconvénient : perte de position en cas de coupure de courant.</li>
<li><b>Codeur absolu (code Gray / binaire réfléchi) :</b> $n$ pistes concentriques donnant $2^n$ positions uniques, avec <b>un seul bit qui change</b> entre deux secteurs adjacents (évite les erreurs transitoires de lecture).</li></ul></div>` },
    { id: "s2", title: "II. Conversion Analogique-Numérique (CAN) et échantillonnage", type: "thm", mins: 15, html: `<div class="callout thm"><b>Quantification sur $n$ bits (pleine échelle $U_{\\text{PE}}$) :</b> quantum $q = \\frac{U_{\\text{PE}}}{2^n}$ (ou $U_{\\text{PE}}/(2^n-1)$), erreur maximale de quantification $\\pm q/2$.<br/>
<b>Théorème de Shannon :</b> pour restituer sans repliement de spectre un signal de fréquence maximale $f_{\\max}$, la fréquence d'échantillonnage doit vérifier $f_e \\ge 2\\,f_{\\max}$ (en pratique $f_e \\ge 10\\,f_{\\max}$ en commande numérique).</div>` }
  ],
  colles: [
    { q: "Pourquoi utilise-t-on le code Gray plutôt que le binaire naturel sur un codeur absolu ?", a: "En code Gray, deux valeurs consécutives ne diffèrent que par un seul bit : si les capteurs optiques ne basculent pas exactement au même instant sur une frontière, l'erreur de lecture est au plus de 1 pas (alors qu'en binaire naturel 0111 → 1000 peut générer des valeurs aberrantes)." }
  ],
  tds: [
    { id: "e1", lvl: 1, src: "LYDEX · TD Codeurs", mins: 15, title: "Précision d'un axe linéaire équipé d'un codeur incrémental",
      statement: "Un chariot est entraîné par une vis à billes de pas $p = 5{,}0\\,\\text{mm/tour}$ couplée en direct à un moteur portant un codeur incrémental de $N = 500$ impulsions par tour. En utilisant un comptage par 4 (fronts montants et descendants de A et B), calculer la résolution linéaire $\\delta x$ du chariot. Combien de bits faudrait-il à un codeur absolu pour une précision au moins équivalente sur 1 tour ?",
      hints: ["En quadrature $\\times 4$, 1 tour donne $4N = 2000$ impulsions.", "Chercher le plus petit $n$ tel que $2^n \\ge 2000$."],
      solution: "Nombre de pas par tour : $4\\times 500 = 2000$. Résolution linéaire : $\\delta x = \\frac{5{,}0\\,\\text{mm}}{2000} = 2{,}5\\,\\mu\\text{m}$. Pour un codeur absolu : $2^{10} = 1024 \\lt 2000 \\le 2^{11} = 2048$ ⇒ il faut <b>$n = 11$ bits</b>.",
      tip: "Toujours penser au facteur $\\times 4$ quand l'énoncé mentionne les fronts montants et descendants des voies A et B !",
      result: "\\delta x = 2{,}5\\,\\mu\\text{m} \\quad ; \\quad n = 11\\text{ bits}" }
  ]
},

"s1-7": {
  formula: "\\text{Écart relatif} = \\frac{|X_{\\text{mes}} - X_{\\text{ref}}|}{|X_{\\text{ref}}|} \\times 100\\%",
  sections: [
    { id: "s1", title: "I. Les trois écarts de la démarche scientifique en SI", type: "def", mins: 15, html: `<div class="callout def"><b>Triptyque de validation :</b>
<ul><li><b>Écart 1 (Simulé vs Cahier des Charges) :</b> vérifie si le modèle respecte les exigences avant fabrication (permet de dimensionner les composants).</li>
<li><b>Écart 2 (Réel vs Simulé) :</b> valide la <b>pertinence du modèle</b> (si l'écart est trop grand, affiner les hypothèses : ajouter frottement sec, jeu, saturation, non-linéarités).</li>
<li><b>Écart 3 (Réel vs Cahier des Charges) :</b> valide la conformité finale du produit réel livré au client.</li></ul></div>` }
  ],
  colles: [
    { q: "Quelles causes physiques expliquent classiquement un écart 2 (modèle vs réel) sur un axe motorisé ?", a: "Frottements secs négligés, saturation du variateur/hacheur, jeux mécaniques dans le réducteur, élasticité d'une courroie ou incertitude sur le moment d'inertie équivalent." }
  ],
  tds: [
    { id: "e1", lvl: 1, src: "Concours CCINP · Analyse d'écarts", mins: 12, title: "Analyse des écarts de temps de réponse d'un bras robotisé",
      statement: "Le CdCF exige un temps de réponse $t_{5\\%} \\le 0{,}50\\,\\text{s}$. La simulation linéaire donne $t_{5\\%,\\text{sim}} = 0{,}42\\,\\text{s}$, et la mesure sur prototype réel donne $t_{5\\%,\\text{réel}} = 0{,}48\\,\\text{s}$. Calculer l'écart relatif modèle/réel (Écart 2) et conclure vis-à-vis du CdCF (Écart 3).",
      hints: ["Comparer $0{,}48$ à $0{,}42$ pour l'Écart 2, et $0{,}48$ à $0{,}50$ pour l'Écart 3."],
      solution: "<b>Écart 2 :</b> $\\frac{|0{,}48 - 0{,}42|}{0{,}48} = 12{,}5\\%$ (le prototype est un peu plus lent que le modèle linéaire, typiquement à cause d'une saturation en courant au démarrage). <b>Écart 3 :</b> $0{,}48\\,\\text{s} \\le 0{,}50\\,\\text{s}$ ⇒ le système réel <b>valide le cahier des charges</b> !",
      tip: "En synthèse concours, toujours conclure explicitement par « Exigence validée / non validée » + proposer une cause physique chiffrée.",
      result: "\\text{Écart 2} = 12{,}5\\% \\quad ; \\quad \\text{Exigence CdCF validée } (0{,}48 \\le 0{,}50\\,\\text{s})" }
  ]
},

"s2-1": {
  formula: "\\{\\mathcal{V}_{2/1}\\}_A = \\begin{Bmatrix} \\vec{\\Omega}_{2/1} \\\\ \\vec{V}(A \\in 2/1) \\end{Bmatrix}_A \\quad ; \\quad h = m - E_s + I_s",
  sections: [
    { id: "s1", title: "I. Les liaisons normalisées et leurs torseurs", type: "def", mins: 25, html: `<p>Une liaison entre deux solides $1$ et $2$ est caractérisée par ses <b>degrés de liberté (ddl)</b> (au plus 6 : 3 rotations + 3 translations). Pour une liaison <b>parfaite</b> (sans jeu ni frottement), la puissance dissipée est nulle : $\\{\\mathcal{V}_{2/1}\\} \\otimes \\{\\mathcal{T}_{1\\to 2}\\} = 0$, donc chaque ddl nul correspond à une inconnue statique transmissible non nulle !</p>
<div class="callout def"><b>Les 6 liaisons incontournables (au point caractéristique $A$, axe $\\vec{x}$) :</b>
<ul><li><b>Encastrement (0 ddl, 6 inc.) :</b> $\\{\\mathcal{V}\\} = \\{0\\}$.</li>
<li><b>Pivot d'axe $(A,\\vec{x})$ (1 ddl : $\\omega_x$, 5 inc.) :</b> $L_A = 0$.</li>
<li><b>Glissière d'axe $\\vec{x}$ (1 ddl : $v_x$, 5 inc.) :</b> $X = 0$.</li>
<li><b>Pivot glissant d'axe $(A,\\vec{x})$ (2 ddl : $\\omega_x, v_x$, 4 inc.) :</b> $X = L_A = 0$.</li>
<li><b>Rotule de centre $A$ (3 ddl : $\\omega_x, \\omega_y, \\omega_z$, 3 inc.) :</b> $\\vec{M}_A = \\vec{0}$.</li>
<li><b>Appui plan de normale $\\vec{z}$ (3 ddl : $v_x, v_y, \\omega_z$, 3 inc.) :</b> $X = Y = N_A = 0$.</li></ul></div>` },
    { id: "s2", title: "II. Liaisons équivalentes (série / parallèle) et hyperstatisme", type: "thm", mins: 25, html: `<div class="callout thm"><b>Associations de liaisons entre deux solides :</b>
<ul><li><b>En parallèle</b> (deux liaisons $L_1, L_2$ directement entre $1$ et $2$) : on <b>additionne les torseurs statiques</b> ($\\{\\mathcal{T}_{\\text{eq}}\\} = \\{\\mathcal{T}_1\\} + \\{\\mathcal{T}_2\\}$) et on prend l'<b>intersection</b> des torseurs cinématiques ($\\{\\mathcal{V}_{\\text{eq}}\\} = \\{\\mathcal{V}_1\\} = \\{\\mathcal{V}_2\\}$).</li>
<li><b>En série</b> ($1 - L_1 - 3 - L_2 - 2$) : on <b>additionne les torseurs cinématiques</b> ($\\{\\mathcal{V}_{2/1}\\} = \\{\\mathcal{V}_{2/3}\\} + \\{\\mathcal{V}_{3/1}\\}$) et on prend l'<b>égalité</b> statique ($\\{\\mathcal{T}_{\\text{eq}}\\} = \\{\\mathcal{T}_1\\} = \\{\\mathcal{T}_2\\}$).</li></ul>
<b>Degré d'hyperstatisme :</b> $h = m - E_s + I_s = m + I_s - 6(N_p - 1)$ (avec $N_p$ = nombre de pièces, $I_s$ = nombre total d'inconnues statiques, $m = m_u + m_i$ = mobilité totale). Si $h = 0$ : mécanisme <b>isostatique</b> ; si $h \\gt 0$ : hyperstatique d'ordre $h$ (nécessite des tolérances serrées mais plus rigide).</div>` }
  ],
  colles: [
    { q: "Quelle est la liaison équivalente à deux rotules de centres distincts $A$ et $B$ montées en parallèle ?", a: "Une liaison pivot d'axe $(AB)$ ! En effet $\\vec{V}(A) = \\vec{V}(B) = \\vec{0} \\implies \\vec{\\Omega} \\parallel \\overrightarrow{AB}$ (1 seule rotation autour de $AB$, et degré d'hyperstatisme $h = 1$ selon l'axe $AB$)." },
    { q: "Comment trouver facilement le degré d'hyperstatisme $h$ d'une association parallèle de deux liaisons ?", a: "On calcule $I_s = I_{s1} + I_{s2}$ et $I_{\\text{eq}}$ de la liaison équivalente : $h = I_s - I_{\\text{eq}}$ (car $N_p = 2$, $E_s = 6$, $m = 6 - I_{\\text{eq}}$)." }
  ],
  tds: [
    { id: "e1", lvl: 2, src: "LYDEX · Liaisons équivalentes", mins: 20, title: "Guidage en rotation d'un arbre par deux roulements (rotule + linéaire annulaire)",
      statement: "Un arbre $2$ est guidé par rapport à un bâti $1$ par deux liaisons en parallèle : en $A$, une rotule (3 inc.) ; en $B$ (tel que $\\overrightarrow{AB} = L\\vec{x}$), une linéaire annulaire d'axe $(B,\\vec{x})$ (2 inc. : $Y_B, Z_B$). 1) Déterminer la liaison équivalente. 2) Calculer le degré d'hyperstatisme $h$ et expliquer l'intérêt de ce montage.",
      hints: ["En parallèle, écrire l'égalité des torseurs cinématiques au point $A$ (utiliser Varignon pour transporter $\\vec{V}(B)$ en $A$ !)."],
      solution: "1) En $A$ : $\\vec{V}(A) = \\vec{0}$. En $B$ : $\\vec{V}(B) = \\vec{V}(A) + \\overrightarrow{BA}\\wedge\\vec{\\Omega} = -L\\vec{x}\\wedge(\\omega_x\\vec{x}+\\omega_y\\vec{y}+\\omega_z\\vec{z}) = L\\omega_z\\vec{y} - L\\omega_y\\vec{z}$. La linéaire annulaire impose $\\vec{V}(B)\\cdot\\vec{y} = 0$ et $\\vec{V}(B)\\cdot\\vec{z} = 0$, donc $\\omega_z = \\omega_y = 0$. Il ne reste que $\\omega_x$ : la liaison équivalente est un <b>pivot d'axe $(A,\\vec{x})$</b>.<br/>2) $I_s = 3 + 2 = 5$, $I_{\\text{eq}} = 5 \\implies h = 5 - 5 = 0$ : montage <b>strictement isostatique</b> (aucune contrainte de dilatation axiale) !",
      tip: "Rotule + Linéaire annulaire en parallèle = montage de roulements isostatique de référence en conception mécanique !",
      result: "\\text{Pivot d'axe } (A,\\vec{x}) \\quad ; \\quad h = 0 \\; (\\text{isostatique})" }
  ]
},

"s2-2": {
  formula: "\\vec{V}(B\\in S/R) = \\vec{V}(A\\in S/R) + \\overrightarrow{BA}\\wedge\\vec{\\Omega}_{S/R} \\quad ; \\quad \\frac{\\omega_s - \\omega_{ps}}{\\omega_e - \\omega_{ps}} = (-1)^k \\frac{\\prod Z_{\\text{menantes}}}{\\prod Z_{\\text{menées}}}",
  sections: [
    { id: "s1", title: "I. Champ des vitesses d'un solide indéformable (Varignon) & composition", type: "thm", mins: 25, html: `<div class="callout thm"><b>Relation de Varignon :</b> Pour tous points $A, B$ liés au solide indéformable $S$ : $$\\vec{V}(B\\in S/R) = \\vec{V}(A\\in S/R) + \\overrightarrow{BA}\\wedge\\vec{\\Omega}_{S/R}$$
<b>Composition des mouvements ($0, 1, 2$) :</b>
$$\\vec{\\Omega}_{2/0} = \\vec{\\Omega}_{2/1} + \\vec{\\Omega}_{1/0} \\quad ; \\quad \\vec{V}(M\\in 2/0) = \\vec{V}(M\\in 2/1) + \\vec{V}(M\\in 1/0)$$
<b>Condition de Roulement Sans Glissement (RSG) au point de contact $I$ :</b> $\\vec{V}(I \\in 2/1) = \\vec{0}$ !</div>` },
    { id: "s2", title: "II. Engrenages et trains épicycloïdaux (Formule de Willis)", type: "demo", mins: 25, html: `<p>Pour un train d'engrenages simple à axes fixes, le rapport de transmission vaut $r = \\frac{\\omega_s}{\\omega_e} = (-1)^k \\frac{\\prod Z_{\\text{menantes}}}{\\prod Z_{\\text{menées}}}$ où $k$ est le nombre de contacts <b>extérieurs</b>. L'entraxe vaut $a = \\frac{m(Z_1 + Z_2)}{2}$ (contact extérieur) ou $a = \\frac{m|Z_2 - Z_1|}{2}$ (contact intérieur).</p>
<div class="callout demo"><b>Formule de Willis (trains épicycloïdaux) :</b> Dans le référentiel du <b>porte-satellites ($ps$)</b>, les axes des satellites sont fixes ! On obtient donc la raison basique $\\lambda$ entre le planétaire d'entrée ($e$) et le planétaire de sortie ($s$) : $$\\lambda = \\frac{\\omega_{s/ps}}{\\omega_{e/ps}} = \\frac{\\omega_{s/0} - \\omega_{ps/0}}{\\omega_{e/0} - \\omega_{ps/0}} = (-1)^k \\frac{\\prod Z_{\\text{menantes}}}{\\prod Z_{\\text{menées}}}$$</div>` }
  ],
  colles: [
    { q: "Énoncer la relation de Varignon et la propriété d'équiprojectivité du champ des vitesses.", a: "$\\vec{V}(B\\in S/R) = \\vec{V}(A\\in S/R) + \\overrightarrow{BA}\\wedge\\vec{\\Omega}_{S/R}$. En projetant sur $\\overrightarrow{AB}$, on obtient $\\vec{V}(B)\\cdot\\overrightarrow{AB} = \\vec{V}(A)\\cdot\\overrightarrow{AB}$ (équiprojectivité)." },
    { q: "Comment s'écrit la formule de Willis lorsque la couronne $3$ est bloquée ($\\omega_{3/0} = 0$) ?", a: "$\\frac{0 - \\omega_{ps}}{\\omega_1 - \\omega_{ps}} = \\lambda \\implies \\frac{\\omega_{ps}}{\\omega_1} = \\frac{\\lambda}{\\lambda - 1} = \\frac{1}{1 - 1/\\lambda}$." }
  ],
  tds: [
    { id: "e1", lvl: 2, src: "LYMED MPSI 2 · TD Engrenages", mins: 20, title: "Train épicycloïdal de réducteur robotique (Formule de Willis)",
      statement: "Un train épicycloïdal comporte un pignon planétaire d'entrée $1$ ($Z_1 = 20$), un satellite $2$ ($Z_2 = 30$) monté sur le porte-satellites $4$ (sortie), et une couronne fixe $3$ ($\\omega_{3/0} = 0$). 1) Calculer le nombre de dents $Z_3$ de la couronne (condition de coaxialité). 2) Calculer la raison basique $\\lambda$ puis le rapport de réduction global $r = \\omega_{4/0} / \\omega_{1/0}$.",
      hints: ["Coaxialité : $R_3 = R_1 + 2R_2 \\implies Z_3 = Z_1 + 2Z_2$.", "Entre $1$ et $2$ : contact extérieur ($k=1$) ; entre $2$ et $3$ : contact intérieur ($k$ ne change pas !)."],
      solution: "1) Condition de coaxialité (même module $m$) : $Z_3 = Z_1 + 2Z_2 = 20 + 60 = 80$ dents.<br/>2) Dans le référentiel de $4$, $1$ engrène extérieurement avec $2$ ($k=1$) qui engrène intérieurement avec $3$ : $$\\lambda = \\frac{\\omega_{3/0} - \\omega_{4/0}}{\\omega_{1/0} - \\omega_{4/0}} = (-1)^1 \\frac{Z_1 Z_2}{Z_2 Z_3} = -\\frac{Z_1}{Z_3} = -\\frac{20}{80} = -\\frac{1}{4}$$ Comme $\\omega_{3/0} = 0$ : $\\frac{-\\omega_{4/0}}{\\omega_{1/0} - \\omega_{4/0}} = -\\frac{1}{4} \\implies 4\\omega_{4/0} = \\omega_{1/0} - \\omega_{4/0} \\implies r = \\frac{\\omega_{4/0}}{\\omega_{1/0}} = \\frac{1}{5} = 0{,}20$.",
      tip: "Le satellite $Z_2$ disparaît toujours de $\\lambda$ quand il est simple (un seul pignon) : il ne sert qu'à imposer l'entraxe et inverser le sens !",
      result: "Z_3 = 80 \\quad ; \\quad \\lambda = -\\frac{1}{4} \\quad ; \\quad r = \\frac{\\omega_4}{\\omega_1} = \\frac{1}{5}" },
    { id: "e2", lvl: 3, src: "Klub Prépa SII · Fermeture cinématique", mins: 25, title: "Loi entrée-sortie d'un mécanisme bielle-manivelle",
      statement: "Une manivelle $1$ de longueur $R$ tourne autour de $O$ (angle $\\theta$) et entraîne en $A$ une bielle $2$ de longueur $L \\gt R$ reliée en $B$ à un piston $3$ coulissant selon $\\vec{x}$ ($\\overrightarrow{OB} = x\\vec{x}$). 1) Écrire la fermeture géométrique et exprimer $x(\\theta)$. 2) Calculer la vitesse $\\dot{x}$ du piston en fonction de $\\dot{\\theta}$ lorsque $\\theta = \\pi/2$.",
      hints: ["$\\overrightarrow{OA} + \\overrightarrow{AB} = \\overrightarrow{OB}$ en projetant sur $\\vec{x}$ et $\\vec{y}$."],
      solution: "1) En notant $\\beta$ l'angle de la bielle avec $\\vec{x}$ : $R\\cos\\theta + L\\cos\\beta = x$ et $R\\sin\\theta + L\\sin\\beta = 0 \\implies \\sin\\beta = -\\frac{R}{L}\\sin\\theta$, d'où : $$x(\\theta) = R\\cos\\theta + \\sqrt{L^2 - R^2\\sin^2\\theta}$$ 2) En dérivant par rapport au temps : $\\dot{x} = -R\\dot{\\theta}\\sin\\theta - \\frac{R^2\\dot{\\theta}\\sin\\theta\\cos\\theta}{\\sqrt{L^2 - R^2\\sin^2\\theta}}$. À $\\theta = \\pi/2$ ($\\cos\\theta = 0, \\sin\\theta = 1$) : $\\dot{x} = -R\\dot{\\theta}$ !",
      tip: "À $\\theta = \\pi/2$, la vitesse du piston vaut exactement $-R\\dot{\\theta}$ indépendamment de la longueur $L$ de la bielle !",
      result: "x(\\theta) = R\\cos\\theta + \\sqrt{L^2 - R^2\\sin^2\\theta} \\quad ; \\quad \\dot{x}(\\pi/2) = -R\\dot{\\theta}" }
  ]
},

"s2-3": {
  formula: "\\sum \\{\\mathcal{T}_{\\text{ext}\\to S}\\} = \\{0\\} \\iff \\begin{cases} \\sum \\vec{F}_{\\text{ext}\\to S} = \\vec{0} \\\\ \\sum \\vec{M}_A(\\text{ext}\\to S) = \\vec{0} \\end{cases}",
  sections: [
    { id: "s1", title: "I. Torseur d'action mécanique et Principe Fondamental de la Statique (PFS)", type: "thm", mins: 25, html: `<p>Une action mécanique exercée sur un solide $S$ est modélisée par un torseur $\\{\\mathcal{T}_{1\\to 2}\\}_A = \\{\\vec{R}_{1\\to 2},\\; \\vec{M}_A(1\\to 2)\\}_A$, avec la formule de transport de Varignon : $\\vec{M}_B = \\vec{M}_A + \\overrightarrow{BA}\\wedge\\vec{R}$.</p>
<div class="callout thm"><b>Principe Fondamental de la Statique (PFS) :</b> Si un ensemble matériel $S$ est en équilibre par rapport à un référentiel galiléen $\\mathcal{R}_g$, la somme des torseurs des actions mécaniques <b>extérieures</b> à $S$ est nulle (6 équations scalaires en 3D, 3 en problème plan : $\\sum F_x = 0$, $\\sum F_y = 0$, $\\sum M_{Az} = 0$).<br/>
<b>Théorème des actions réciproques :</b> $\\{\\mathcal{T}_{1\\to 2}\\} = -\\{\\mathcal{T}_{2\\to 1}\\}$.</div>` },
    { id: "s2", title: "II. Cas particuliers puissants : solide soumis à 2 ou 3 glisseurs", type: "meth", mins: 20, html: `<div class="callout meth"><b>Raccourcis indispensables en DS &amp; Concours :</b>
<ul><li><b>Solide soumis à 2 glisseurs</b> (en $A$ et $B$, ex : bielle ou vérin de poids négligeable) : les deux forces ont la <b>même droite support $(AB)$</b> et sont directement opposées ($\\vec{F}_A = -\\vec{F}_B$).</li>
<li><b>Solide soumis à 3 glisseurs coplanaires :</b> leurs trois droites supports sont <b>concourantes</b> en un point $I$ (ou parallèles), et la somme vectorielle des trois forces forme un <b>triangle fermé</b> (statique graphique !).</li></ul></div>` }
  ],
  colles: [
    { q: "Que peut-on affirmer immédiatement d'une bielle de poids négligeable articulée par deux rotules en $A$ et $B$ ?", a: "Elle est soumise à exactement 2 glisseurs en $A$ et $B$ : à l'équilibre, les deux efforts sont obligatoirement portés par la droite $(AB)$ et directement opposés ($\\vec{F}_A = -\\vec{F}_B$)." },
    { q: "En quel point est-il le plus judicieux d'écrire le théorème du moment statique ?", a: "Au point d'application de la liaison comportant le plus d'inconnues de force afin d'annuler leurs bras de levier et d'obtenir directement une équation à une seule inconnue !" }
  ],
  tds: [
    { id: "e1", lvl: 2, src: "LYDEX · TD PFS", mins: 20, title: "Calcul de l'effort vérin d'une plateforme élévatrice",
      statement: "Un bras homogène $AB$ de longueur $L = 2{,}0\\,\\text{m}$ et masse négligeable est articulé en $A$ (pivot) avec le bâti, soutient en $B$ une charge verticale $P = 1000\\,\\text{N}$ ($\\vec{P} = -P\\vec{y}$), et est maintenu horizontal ($\\overrightarrow{AB} = L\\vec{x}$) par un vérin $CD$ articulé en $C$ sur le bâti ($\\overrightarrow{AC} = -0{,}5\\vec{y}$) et en $D$ sur le bras ($\\overrightarrow{AD} = 1{,}0\\vec{x}$). 1) Déterminer la direction de l'effort du vérin en $D$. 2) Calculer sa norme $F_v$ par le PFS en $A$.",
      hints: ["Le vérin est soumis à 2 glisseurs en $C$ et $D$ : $\\vec{F}_{v\\to bras}$ est porté par $\\overrightarrow{CD} = 1{,}0\\vec{x} + 0{,}5\\vec{y}$.", "Écrire le moment résultant en $A$ projeté sur $\\vec{z}$."],
      solution: "1) Le vérin (2 glisseurs) exerce en $D$ une force portée par $\\vec{u}_{CD} = \\frac{1{,}0\\vec{x} + 0{,}5\\vec{y}}{\\sqrt{1{,}25}}$, donc $\\sin\\alpha = \\frac{0{,}5}{\\sqrt{1{,}25}} = \\frac{1}{\\sqrt{5}}$.<br/>2) Moment en $A$ selon $\\vec{z}$ sur le bras isolé : $$\\overrightarrow{AD}\\wedge\\vec{F}_v + \\overrightarrow{AB}\\wedge\\vec{P} = \\vec{0} \\implies (1{,}0)\\,F_v\\sin\\alpha - (2{,}0)\\,P = 0 \\implies F_v = \\frac{2\\,P}{\\sin\\alpha} = 2\\sqrt{5}\\,P \\approx 4472\\,\\text{N}$$",
      tip: "Toujours isoler d'abord les pièces à 2 glisseurs (vérins, bielles) pour connaître gratuitement la direction de leur force avant d'isoler le bras !",
      result: "F_v = 2\\sqrt{5}\\,P \\approx 4{,}47\\,\\text{kN}" }
  ]
},

"s3-1": {
  formula: "\\overline{a\\cdot b} = \\bar{a} + \\bar{b} \\quad ; \\quad \\overline{a + b} = \\bar{a}\\cdot\\bar{b} \\quad ; \\quad a + \\bar{a}\\cdot b = a + b",
  sections: [
    { id: "s1", title: "I. Algèbre de Boole, codages binaires et tableaux de Karnaugh", type: "def", mins: 20, html: `<p>Un système <b>combinatoire</b> a une sortie $S$ qui dépend <b>uniquement de l'état présent</b> de ses entrées logiques (pas de mémoire). Les opérations de base sont ET ($\\cdot$), OU ($+$), NON ($\\bar{a}$), OU exclusif ($a\\oplus b = a\\bar{b} + \\bar{a}b$) et les portes universelles NAND / NOR.</p>
<div class="callout def"><b>Méthode de simplification par tableau de Karnaugh :</b>
<ol><li>Ordonner les lignes et colonnes en <b>code Gray</b> ($00, 01, 11, 10$) afin que deux cases adjacentes (y compris bords opposés !) ne diffèrent que d'une seule variable.</li>
<li>Former les plus grands groupements rectangulaires de $1$ de taille $2^k$ ($1, 2, 4, 8$).</li>
<li>Dans chaque groupement, ne conserver que les variables qui ne changent pas d'état, puis faire la somme (OU) des produits obtenus.</li></ol></div>` }
  ],
  colles: [
    { q: "Pourquoi une porte NAND (NON-ET) est-elle dite universelle ?", a: "Parce qu'on peut reconstruire les trois opérateurs de base avec des portes NAND uniquement : $\\bar{a} = \\overline{a\\cdot a}$, $a\\cdot b = \\overline{\\overline{a\\cdot b}}$, et $a + b = \\overline{\\bar{a}\\cdot\\bar{b}}$ (De Morgan)." }
  ],
  tds: [
    { id: "e1", lvl: 1, src: "Klub Prépa SII · TD Combinatoire", mins: 15, title: "Simplification par Karnaugh d'un vote majoritaire à 3 capteurs",
      statement: "Un système de sécurité déclenche une alarme $S = 1$ si au moins 2 des 3 capteurs $a, b, c$ valent $1$. 1) Écrire la table de vérité de $S$. 2) Déduire par tableau de Karnaugh l'équation logique minimale de $S$.",
      hints: ["$S = 1$ pour les 4 combinaisons $(a,b,c) \\in \\{(0,1,1), (1,0,1), (1,1,0), (1,1,1)\\}$."],
      solution: "Les 3 paires adjacentes centrées sur $(1,1,1)$ donnent respectivement $b\\cdot c$, $a\\cdot c$ et $a\\cdot b$, d'où l'expression minimale : $$S = a\\cdot b + b\\cdot c + a\\cdot c$$",
      tip: "En Karnaugh, une case `1` (ici `111`) peut et doit être réutilisée dans plusieurs groupements pour maximiser chaque taille de bloc !",
      result: "S = a\\cdot b + b\\cdot c + a\\cdot c" }
  ]
},

"s3-2": {
  formula: "\\text{Transition franchissable} \\iff (\\text{Toutes les étapes amont actives}) \\;\\land\\; (\\text{Réceptivité vraie})",
  sections: [
    { id: "s1", title: "I. Systèmes à événements discrets (SED), Diagramme d'états et GRAFCET", type: "def", mins: 25, html: `<p>Contrairement aux systèmes combinatoires, un <b>Système à Événements Discrets (SED)</b> possède une <b>mémoire</b> : ses sorties dépendent de son <b>état courant</b> (étape active) et des événements reçus.</p>
<div class="callout def"><b>Les 5 règles d'évolution du GRAFCET :</b>
<ol><li><b>Situation initiale :</b> étapes initiales (double carré) actives à $t = 0$.</li>
<li><b>Franchissement d'une transition :</b> une transition est <i>validée</i> si toutes ses étapes immédiatement amont sont actives ; elle est <i>franchie</i> dès qu'elle est validée ET que sa réceptivité est vraie.</li>
<li><b>Évolution des étapes :</b> le franchissement désactive simultanément toutes les étapes amont et active toutes les étapes aval.</li>
<li><b>Franchissements simultanés :</b> toutes les transitions simultanément franchissables sont franchies en même temps.</li>
<li><b>Activation et désactivation simultanées :</b> si une étape doit être à la fois activée et désactivée au même instant, elle <b>reste active</b>.</li></ol></div>
<p><b>Structures classiques :</b> aiguillage (divergence/convergence en OU — réceptivités mutuellement exclusives), parallélisme (divergence/convergence en ET — double trait horizontal), temporisation <code>t/X3/5s</code>.</p>` }
  ],
  colles: [
    { q: "Quelle est la différence entre une divergence en OU et une divergence en ET sur un GRAFCET ?", a: "Divergence en OU (sélection de séquence) : plusieurs transitions sous une même étape, une seule branche est choisie (réceptivités exclusives). Divergence en ET (séquences simultanées) : double barre après une unique transition, toutes les branches s'activent simultanément." }
  ],
  tds: [
    { id: "e1", lvl: 2, src: "LYDEX · TD SED", mins: 18, title: "GRAFCET d'un poste automatique de perçage avec temporisation",
      statement: "Un poste de perçage initialement en attente (étape 0) démarre sur appui `dcy` si pièce présente `p`. Il serre la pièce (étape 1, capteur `serre`), puis descend la broche en rotation (étape 2, fin de course bas `b`), maintient 2 s en fond de trou (étape 3), remonte la broche (étape 4, capteur haut `h`), puis desserre (étape 5, `desserre`) et revient en attente. Écrire les étapes, actions et réceptivités.",
      hints: ["La réceptivité de fin d'étape 3 s'écrit `t/X3/2s` (ou `2s/X3`)."],
      solution: "<b>Étape 0 (init) :</b> repos — trans `dcy · p` → <b>Étape 1 :</b> Serrer — trans `serre` → <b>Étape 2 :</b> Rotation + Descente — trans `b` → <b>Étape 3 :</b> Rotation (maintien) — trans `t/X3/2s` → <b>Étape 4 :</b> Rotation + Montée — trans `h` → <b>Étape 5 :</b> Desserrer — trans `desserre` → retour Étape 0.",
      tip: "Toujours vérifier l'alternance stricte Étape → Transition → Étape et maintenir la rotation de broche pendant la remontée pour ne pas casser le foret !",
      result: "0 \\xrightarrow{dcy\\cdot p} 1 \\xrightarrow{serre} 2 \\xrightarrow{b} 3 \\xrightarrow{t/X3/2s} 4 \\xrightarrow{h} 5 \\xrightarrow{desserre} 0" }
  ]
},

"s3-3": {
  formula: "\\text{Boucle temps réel : } \\text{Lecture capteurs} \\to \\text{Calcul commande } u_k \\to \\text{Écriture actionneurs (période } T_e\\text{)}",
  sections: [
    { id: "s1", title: "I. Algorithmes de contrôle-commande séquentiels et asservis", type: "def", mins: 20, html: `<p>Un microcontrôleur pilote un système physique par une <b>boucle périodique de scrutation</b> exécutée à la période d'échantillonnage $T_e$ : lecture des entrées (capteurs), mise à jour de l'automate d'états ou calcul de la loi de commande discrète (ex : correcteur PI numérique par méthode d'Euler : $I_k = I_{k-1} + T_e\\,\\varepsilon_k$), puis saturation et envoi de la commande PWM aux pré-actionneurs.</p>` }
  ],
  colles: [
    { q: "Comment discrétise-t-on une action intégrale $u_I(t) = K_i \\int_0^t \\varepsilon(\\tau)\\,\\mathrm{d}\\tau$ dans un microcontrôleur de période $T_e$ ?", a: "Par la méthode des rectangles (Euler) : $u_I[k] = u_I[k-1] + K_i\\,T_e\\,\\varepsilon[k]$ (avec mécanisme anti-saturation / anti-windup)." }
  ],
  tds: [
    { id: "e1", lvl: 1, src: "Programme CPGE · Commande numérique", mins: 15, title: "Implémentation discrète d'un correcteur PI avec saturation",
      statement: "Un correcteur PI calcule $u(t) = K_p\\,\\varepsilon(t) + K_i\\int_0^t \\varepsilon(\\tau)\\,\\mathrm{d}\\tau$ avec une période $T_e = 10\\,\\text{ms}$ et une tension moteur bornée dans $[-12\\,\\text{V}, +12\\,\\text{V}]$. Écrire la relation de récurrence de $u_k$ et expliquer le phénomène d'emballement de l'intégrateur (windup).",
      hints: ["Poser $S_k = S_{k-1} + T_e\\,\\varepsilon_k$ et borner $u_k = \\max(-12, \\min(12, K_p\\varepsilon_k + K_i S_k))$."],
      solution: "À chaque pas $k$ : $\\varepsilon_k = c_k - y_k$ ; $S_k = S_{k-1} + T_e\\,\\varepsilon_k$ ; $u_k = \\text{clip}(K_p\\varepsilon_k + K_i S_k,\\, -12,\\, 12)$. Si l'actionneur sature à $\\pm 12\\,\\text{V}$ alors que $S_k$ continue d'accumuler l'erreur, le système provoque un <b>dépassement important</b> au retour : on bloque l'intégration dès que la commande sature (anti-windup).",
      tip: "Relier l'informatique Python/C à l'automatique SLCI est un grand classique des sujets Centrale et Mines !",
      result: "S_k = S_{k-1} + T_e\\,\\varepsilon_k \\quad ; \\quad u_k = \\text{clip}(K_p\\varepsilon_k + K_i S_k, -12, 12)" }
  ]
},

"s3-4": {
  formula: "\\text{FTBF}(p) = \\frac{G(p)}{1 + G(p)H(p)} \\quad ; \\quad H_1(p) = \\frac{K}{1 + \\tau p} \\quad ; \\quad H_2(p) = \\frac{K}{1 + \\frac{2\\xi}{\\omega_0}p + \\frac{p^2}{\\omega_0^2}}",
  sections: [
    { id: "s1", title: "I. Transformée de Laplace, fonctions de transfert et schémas-blocs", type: "def", mins: 25, html: `<p>Un <b>SLCI</b> est régi par une équation différentielle linéaire à coefficients constants. Avec conditions initiales nulles (théorème de Heaviside), dériver revient à multiplier par $p$ et intégrer à diviser par $p$ :</p>
<div class="callout def"><b>Transformées usuelles :</b> Impulsion $\\delta(t) \\leftrightarrow 1$ ; Échelon $E_0 u(t) \\leftrightarrow \\frac{E_0}{p}$ ; Rampe $a t u(t) \\leftrightarrow \\frac{a}{p^2}$ ; Exponentielle $e^{-t/\\tau}u(t) \\leftrightarrow \\frac{1}{p + 1/\\tau}$.<br/>
<b>Théorèmes des valeurs initiale et finale (si pôles à partie réelle $\\lt 0$) :</b> $$f(0^+) = \\lim_{p\\to +\\infty} p F(p) \\quad ; \\quad f(\\infty) = \\lim_{p\\to 0} p F(p)$$
<b>Formule de Black :</b> Pour une chaîne directe $G(p)$ et un retour $H(p)$ (retour négatif) : $$\\text{FTBF}(p) = \\frac{S(p)}{E(p)} = \\frac{G(p)}{1 + G(p)H(p)} \\quad (\\text{FTBO}(p) = G(p)H(p))$$</div>` },
    { id: "s2", title: "II. Systèmes canoniques du 1er et 2nd ordres (Temporel & Bode)", type: "thm", mins: 30, html: `<div class="callout thm"><b>1er ordre $H(p) = \\frac{K}{1+\\tau p}$ :</b> réponse à un échelon $E_0$ : $s(t) = K E_0(1 - e^{-t/\\tau})$. Pente à l'origine $= K E_0/\\tau$ ; <b>$t_{5\\%} = 3\\tau$</b> ; aucun dépassement.<br/>
<b>2nd ordre $H(p) = \\frac{K}{1 + \\frac{2\\xi}{\\omega_0}p + \\frac{p^2}{\\omega_0^2}}$ :</b>
<ul><li><b>$\\xi \\gt 1$ (apériodique) :</b> pas de dépassement, deux pôles réels négatifs.</li>
<li><b>$\\xi = 1$ (critique) :</b> plus rapide sans dépassement ($t_{5\\%} \\approx 4{,}75/\\omega_0$).</li>
<li><b>$\\xi \\lt 1$ (pseudo-périodique) :</b> dépassements oscillatoires : $$D_1\\% = 100\\,\\exp\\!\\left(-\\frac{\\pi\\xi}{\\sqrt{1-\\xi^2}}\\right) \\quad ; \\quad \\omega_p = \\omega_0\\sqrt{1-\\xi^2}$$ <b>Minimum de $t_{5\\%}$</b> atteint à $\\xi \\approx 0{,}69$ ($t_{5\\%} \\approx 3/\\omega_0$, $D_1 \\approx 5\\%$). Résonance en Bode ssi $\\xi \\lt \\frac{1}{\\sqrt{2}} \\approx 0{,}707$ !</li></ul></div>` },
    { id: "s3", title: "III. Performances des asservissements : Stabilité, Précision, Rapidité", type: "meth", mins: 25, html: `<div class="two-col"><div class="callout meth"><b>Critères clés d'un système bouclé (retour unitaire) :</b>
<ul><li><b>Stabilité :</b> tous les pôles de la FTBF ont une partie réelle strictement négative (pour un ordre 2 : tous les coefficients de même signe ; en Bode de la FTBO : marges de gain $M_G \\gt 0$ et de phase $M_\\varphi \\gt 0$, typiquement $M_\\varphi \\ge 45^\\circ$).</li>
<li><b>Précision (erreur statique sur échelon $E_0$) :</b> si la FTBO possède $\\alpha$ intégrateurs ($1/p^\\alpha$) et gain statique $K_{\\text{BO}}$ :
  <ul><li>$\\alpha = 0$ : $\\varepsilon_s = \\frac{E_0}{1 + K_{\\text{BO}}}$ (non nulle !).</li>
  <li>$\\alpha \\ge 1$ : <b>$\\varepsilon_s = 0$</b> (erreur statique nulle !).</li></ul></li>
<li><b>Correcteurs :</b> <b>P</b> (améliore rapidité/précision mais dégrade la stabilité), <b>PI</b> (annule l'erreur statique en ajoutant $1/p$), <b>PD / avance de phase</b> (améliore stabilité et rapidité).</li></ul></div>
<div class="callout trap"><b>Pièges classiques :</b><ul><li>Appliquer le théorème de la valeur finale à un système <b>instable</b> (pôle à partie réelle $\\ge 0$) !</li><li>Confondre $\\text{FTBO}(p)$ (utilisée pour les marges de stabilité et la classe $\\alpha$) et $\\text{FTBF}(p)$ (utilisée pour la réponse indicielle $s(t)$).</li></ul></div></div>` }
  ],
  colles: [
    { q: "Quelle est la condition sur la FTBO pour annuler l'erreur statique en réponse à un échelon (retour unitaire) ?", a: "La FTBO doit posséder au moins un intégrateur pur (classe $\\alpha \\ge 1$, pôle en $p = 0$), à condition que le système bouclé reste stable." },
    { q: "Pour un 2nd ordre, à quelle condition sur $\\xi$ observe-t-on une résonance dans le diagramme de Bode ? Et un dépassement indiciel ?", a: "Dépassement indiciel dès $\\xi \\lt 1$ ; résonance fréquentielle en Bode uniquement si $\\xi \\lt \\frac{1}{\\sqrt{2}} \\approx 0{,}707$." },
    { q: "Rappeler les définitions de la marge de phase $M_\\varphi$ et de la marge de gain $M_G$ sur le diagramme de Bode de la FTBO.", a: "$M_\\varphi = 180^\\circ + \\varphi(\\omega_{0\\text{dB}})$ où $G_{\\text{dB}}(\\omega_{0\\text{dB}}) = 0\\,\\text{dB}$ ; $M_G = -G_{\\text{dB}}(\\omega_{-180^\\circ})$ où $\\varphi(\\omega_{-180^\\circ}) = -180^\\circ$." }
  ],
  tds: [
    { id: "e1", lvl: 1, src: "Klub Prépa SII · TD SLCI", mins: 15, title: "Asservissement de vitesse d'un 1er ordre avec correcteur proportionnel",
      statement: "Un moteur de fonction de transfert $G_0(p) = \\frac{K_0}{1 + \\tau_0 p}$ ($K_0 = 5$, $\\tau_0 = 0{,}20\\,\\text{s}$) est asservi en boucle fermée à retour unitaire avec un correcteur proportionnel $C(p) = K_p$. 1) Exprimer la FTBF sous forme canonique ($K_{\\text{BF}}, \\tau_{\\text{BF}}$). 2) Déterminer $K_p$ pour que l'erreur statique sur échelon soit inférieure à $5\\%$. Calculer alors $t_{5\\%,\\text{BF}}$.",
      hints: ["$\\text{FTBF}(p) = \\frac{K_p K_0}{1 + K_p K_0 + \\tau_0 p}$ — diviser numérateur et dénominateur par $(1 + K_p K_0)$ !"],
      solution: "1) $\\text{FTBF}(p) = \\frac{K_{\\text{BF}}}{1 + \\tau_{\\text{BF}} p}$ avec $K_{\\text{BF}} = \\frac{K_p K_0}{1 + K_p K_0}$ et $\\tau_{\\text{BF}} = \\frac{\\tau_0}{1 + K_p K_0}$.<br/>2) Erreur statique relative : $\\frac{\\varepsilon_s}{E_0} = \\frac{1}{1 + K_p K_0} \\le 0{,}05 \\implies 1 + 5 K_p \\ge 20 \\implies K_p \\ge 3{,}8$. Pour $K_p = 3{,}8$ : $\\tau_{\\text{BF}} = 0{,}20/20 = 0{,}010\\,\\text{s}$, donc $t_{5\\%,\\text{BF}} = 3\\tau_{\\text{BF}} = 0{,}030\\,\\text{s}$ (20 fois plus rapide qu'en boucle ouverte !).",
      tip: "Le bouclage proportionnel d'un 1er ordre divise à la fois l'erreur statique ET la constante de temps par $(1 + K_{\\text{BO}})$ !",
      result: "K_p \\ge 3{,}8 \\quad ; \\quad t_{5\\%,\\text{BF}} = 30\\,\\text{ms}" },
    { id: "e2", lvl: 2, src: "LYMED MPSI 2 · TD Asservissement", mins: 20, title: "Identification d'un 2nd ordre à partir du 1er dépassement",
      statement: "Un système du 2nd ordre soumis à un échelon unitaire converge vers $s(\\infty) = 2{,}0$ avec un premier pic $s_{\\max} = 2{,}326$ à l'instant $t_p = 0{,}35\\,\\text{s}$. Identifier le gain statique $K$, le facteur d'amortissement $\\xi$ et la pulsation propre $\\omega_0$.",
      hints: ["$D_1 = \\frac{s_{\\max} - s(\\infty)}{s(\\infty)} = \\exp(-\\pi\\xi/\\sqrt{1-\\xi^2})$.", "L'instant du premier pic vaut $t_p = \\frac{\\pi}{\\omega_0\\sqrt{1-\\xi^2}}$."],
      solution: "$K = s(\\infty)/1 = 2{,}0$. $D_1 = \\frac{2{,}326 - 2{,}0}{2{,}0} = 0{,}163 = 16{,}3\\%$. On en tire $\\frac{\\pi\\xi}{\\sqrt{1-\\xi^2}} = -\\ln(0{,}163) \\approx 1{,}814 \\implies \\frac{\\xi}{\\sqrt{1-\\xi^2}} = 0{,}577 \\implies \\xi = 0{,}50$. Puis $\\omega_0 = \\frac{\\pi}{t_p\\sqrt{1-\\xi^2}} = \\frac{\\pi}{0{,}35\\times \\frac{\\sqrt{3}}{2}} \\approx 10{,}4\\,\\text{rad/s}$.",
      tip: "Valeur repère en or à connaître : $\\xi = 0{,}5 \\iff D_1 \\approx 16{,}3\\%$ ; $\\xi = 0{,}7 \\iff D_1 \\approx 4{,}6\\%$ !",
      result: "K = 2{,}0 \\quad ; \\quad \\xi = 0{,}50 \\quad ; \\quad \\omega_0 \\approx 10{,}4\\,\\text{rad/s}" },
    { id: "e3", lvl: 3, src: "Classique Concours · Correcteur PI", mins: 25, title: "Synthèse d'un correcteur PI par compensation de pôle",
      statement: "Soit $G(p) = \\frac{2}{(1+0{,}5p)(1+0{,}1p)}$ en boucle fermée à retour unitaire. On choisit un correcteur PI : $C(p) = K_i\\frac{1 + T_i p}{p}$. 1) Comment choisir $T_i$ pour compenser le pôle dominant (le plus lent) de $G(p)$ ? 2) Calculer alors la FTBO puis déterminer $K_i$ pour obtenir en boucle fermée un 2nd ordre d'amortissement $\\xi = 0{,}707$.",
      hints: ["Compenser le pôle dominant $1+0{,}5p$ en posant $T_i = 0{,}5\\,\\text{s}$.", "La FTBO devient $\\frac{2 K_i}{p(1+0{,}1p)}$ ⇒ écrire la FTBF canonique et identifier $2\\xi/\\omega_0$ et $1/\\omega_0^2$."],
      solution: "1) On choisit $T_i = 0{,}5\\,\\text{s}$ (pôle le plus lent, donc dominant). La FTBO se simplifie en : $$\\text{FTBO}(p) = \\frac{2 K_i}{p(1 + 0{,}1 p)}$$ 2) Par Black : $\\text{FTBF}(p) = \\frac{1}{1 + \\frac{1}{2K_i}p + \\frac{0{,}1}{2K_i}p^2}$. On identifie $\\omega_0 = \\sqrt{20 K_i}$ et $\\frac{2\\xi}{\\omega_0} = \\frac{1}{2K_i} \\implies 4\\xi^2 = \\frac{\\omega_0^2}{4K_i^2} = \\frac{20}{4K_i} = \\frac{5}{K_i}$. Pour $\\xi = 1/\\sqrt{2}$ ($4\\xi^2 = 2$) : $K_i = 2{,}5\\,\\text{s}^{-1}$, avec erreur statique <b>strictement nulle</b> !",
      tip: "La compensation du pôle dominant par un PI est LA technique de synthèse la plus posée en SI MPSI/MP !",
      result: "T_i = 0{,}5\\,\\text{s} \\quad ; \\quad K_i = 2{,}5\\,\\text{s}^{-1} \\quad (\\varepsilon_s = 0,\\; \\xi = 0{,}707)" }
  ]
}
};
/* ============================================================================
   COMPLÉMENT TD SI MPSI (+28 EXERCICES GRADUÉS : FACILE ★ → TD ★★ → CNC ★★★)
   ============================================================================ */
(function () {
  const EXTRA_SI_TDS = {
    's1-1': [
      { id: 'e2', lvl: 2, src: 'LYDEX · TD Analyse', mins: 15, title: 'Chaîne de valeur ajoutée d’un drone de surveillance',
        statement: 'Un drone quadrirotor autonome embarque une caméra thermique alimentée par batterie LiPo. 1) Définir la frontière d’étude, la MOE, la MOS et les données de contrôle. 2) Identifier 2 nuisances/pertes en sortie.',
        hints: ['La matière d’œuvre est informationnelle (scène observée → flux vidéo géolocalisé).'],
        solution: '1) <b>MOE :</b> zone à surveiller (scène optique/thermique) ; <b>MOS :</b> flux vidéo stabilisé et géolocalisé ; <b>Contrôles :</b> plan de vol, consigne opérateur, réglementation. 2) <b>Pertes :</b> échauffement par effet Joule (moteurs/ESC), bruit aérodynamique des hélices.',
        tip: 'Un système peut avoir une matière d’œuvre purement informationnelle (capteur, drone caméra, radar).',
        result: '\\text{MOE : scène} \\xrightarrow{\\text{acquisition stabilisée}} \\text{MOS : vidéo géolocalisée}' },
      { id: 'e3', lvl: 3, src: 'CPGE Maroc · Synthèse', mins: 20, title: 'Bilan énergétique global d’une éolienne',
        statement: 'Une éolienne reçoit une puissance cinétique du vent $P_{\\text{vent}} = 2{,}5\\,\\text{MW}$. Le rotor capte $42\\%$ (limite de Betz $59{,}3\\%$), le multiplicateur a un rendement $\\eta_m = 0{,}94$ et l’alternateur $\\eta_a = 0{,}92$. Calculer la puissance électrique injectée sur le réseau et le rendement global.',
        hints: ['Les blocs sont en série : $\\eta_{\\text{glob}} = \\eta_1 \\eta_2 \\eta_3$.'],
        solution: '$\\eta_{\\text{glob}} = 0{,}42 \\times 0{,}94 \\times 0{,}92 \\approx 0{,}363$ ($36{,}3\\%$). La puissance injectée vaut $P_{\\text{élec}} = 0{,}363 \\times 2{,}5 \\approx 0{,}908\\,\\text{MW} = 908\\,\\text{kW}$.',
        tip: 'Toujours vérifier que $0 < \\eta_{\\text{glob}} < \\min(\\eta_k)$.',
        result: '\\eta_{\\text{glob}} \\approx 36{,}3\\% \\quad ; \\quad P_{\\text{élec}} \\approx 908\\,\\text{kW}' }
    ],
    's1-2': [
      { id: 'e2', lvl: 2, src: 'Klub Prépa SII', mins: 15, title: 'Architecture SysML d’un exosquelette d’assistance',
        statement: 'Associer chaque besoin au diagramme SysML approprié : (a) lister les sous-ensembles mécaniques et capteurs ; (b) vérifier le temps de réponse $< 40\\,\\text{ms}$ ; (c) tracer le flux d’énergie batterie → variateur → moteur ; (d) décrire les modes Veille / Assistance / Défaut.',
        hints: ['Distinguez structure (`bdd`/`ibd`), exigences (`req`) et comportement (`stm`).'],
        solution: '(a) <code>bdd</code> (Block Definition Diagram) ; (b) <code>req</code> (exigence de performance) ; (c) <code>ibd</code> (flux internes d’énergie) ; (d) <code>stm</code> (machine à états finis).',
        tip: 'Le `bdd` répond à « de quoi c’est fait ? », l’`ibd` répond à « comment circulent les flux entre blocs ? ».',
        result: '(a)\\,\\text{bdd} \\; ; \\; (b)\\,\\text{req} \\; ; \\; (c)\\,\\text{ibd} \\; ; \\; (d)\\,\\text{stm}' },
      { id: 'e3', lvl: 3, src: 'CNC SII · Type', mins: 20, title: 'Raffinement d’exigences sur un ascenseur',
        statement: 'Une exigence globale impose : « Transporter $8$ personnes ($640\\,\\text{kg}$) sur $30\\,\\text{m}$ à vitesse nominale $v = 1{,}5\\,\\text{m/s}$ avec accélération max $a_{\\max} = 1{,}0\\,\\text{m/s}^2$ ». Calculer le temps minimal de trajet (profil trapézoïdal) et la puissance mécanique de crête (hors contrepoids).',
        hints: ['Phase d’accélération $t_a = v/a_{\\max}$, distance $d_a = \\frac{1}{2}a_{\\max} t_a^2$.'],
        solution: '$t_a = 1{,}5\\,\\text{s}$ et $d_a = 1{,}125\\,\\text{m}$ (idem au freinage). Distance à vitesse constante : $30 - 2{,}25 = 27{,}75\\,\\text{m}$ soit $t_c = 18{,}5\\,\\text{s}$. Durée totale $T = 18{,}5 + 3 = 21{,}5\\,\\text{s}$. Effort max $F_{\\max} = m(g + a_{\\max}) \\approx 640 \\times 10{,}81 \\approx 6918\\,\\text{N}$, d’où $P_{\\max} = F_{\\max} v \\approx 10{,}4\\,\\text{kW}$.',
        tip: 'Toujours vérifier que $2 d_a \\le D_{\\text{tot}}$ avant d’utiliser un profil trapézoïdal (sinon profil triangulaire) !',
        result: 'T = 21{,}5\\,\\text{s} \\quad ; \\quad P_{\\max} \\approx 10{,}4\\,\\text{kW}' }
    ],
    's1-3': [
      { id: 'e2', lvl: 2, src: 'LYDEX · Frontières', mins: 15, title: 'Isolement et interacteurs d’une voiture électrique en montée',
        statement: 'On choisit comme frontière d’étude le véhicule complet roulant sur une pente de $8\\%$. 1) Lister tous les interacteurs extérieurs. 2) Si la frontière se réduit au seul moteur électrique, quels flux traversent désormais cette frontière ?',
        hints: ['Tout ce qui est hors de la frontière devient un interacteur ou un flux d’entrée/sortie.'],
        solution: '1) Interacteurs du véhicule : route (contact pneus), air (traînée aérodynamique), Terre (pesanteur), conducteur (consignes), réseau (à l’arrêt). 2) Pour le moteur seul : entrée électrique onduleur ($U, I$), sortie mécanique arbre ($C_m, \\omega_m$), flux thermique dissipé vers le liquide de refroidissement.',
        tip: 'Bien choisir sa frontière simplifie drastiquement le PFS ou le bilan de puissance.',
        result: '\\text{Moteur seul : } P_{\\text{élec}} \\to P_{\\text{méca}} + P_{\\text{th}}' },
      { id: 'e3', lvl: 2, src: 'CPGE Paradise SII', mins: 15, title: 'Distinction entrées de commande et perturbations',
        statement: 'Pour un système de maintien en température d’un incubateur néonatal, identifier la grandeur d’entrée (consigne), la grandeur de sortie, l’actionneur et deux perturbations extérieures.',
        hints: ['Une perturbation agit sur la sortie sans être commandée par le régulateur.'],
        solution: '<b>Consigne :</b> $T_{\\text{cons}} = 36{,}5^\\circ\\text{C}$ ; <b>Sortie :</b> température interne $T(t)$ ; <b>Actionneur :</b> résistance chauffante + ventilateur ; <b>Perturbations :</b> ouverture d’une trappe d’accès, variation de la température ambiante de la salle.',
        tip: 'En automatique, un bon asservissement doit à la fois suivre la consigne et rejeter les perturbations.',
        result: '\\text{Consigne } T_c \\; | \\; \\text{Perturbations : } T_{\\text{amb}},\\, \\text{ouverture trappe}' }
    ],
    's1-4': [
      { id: 'e2', lvl: 1, src: 'LYMED MPSI 2 · TD', mins: 12, title: 'Compléter la chaîne d’énergie d’un store automatique',
        statement: 'Un store banne est alimenté en $230\\,\\text{V}$ AC, commandé par un relais statique, entraîné par un moteur asynchrone suivi d’un réducteur épicycloïdal faisant tourner le tube d’enroulement. Associer chaque composant aux fonctions ALIMENTER / DISTRIBUER / CONVERTIR / TRANSMETTRE.',
        hints: ['Le relais laisse passer ou coupe l’énergie ; le moteur change la nature de l’énergie.'],
        solution: '<b>Alimenter :</b> réseau $230\\,\\text{V}$ ; <b>Distribuer :</b> relais statique ; <b>Convertir :</b> moteur asynchrone (élec → méca rotation) ; <b>Transmettre :</b> réducteur épicycloïdal + tube d’enroulement.',
        tip: 'Ne jamais confondre Distribuer (pré-actionneur : relais, hacheur, distributeur) et Convertir (actionneur : moteur, vérin).',
        result: '\\text{Réseau} \\to \\text{Relais} \\to \\text{Moteur} \\to \\text{Réducteur}' },
      { id: 'e3', lvl: 3, src: 'CNC SII · Classique', mins: 22, title: 'Dimensionnement d’un moteur de treuil avec rendements',
        statement: 'Un treuil lève une charge $m = 250\\,\\text{kg}$ à $v = 0{,}6\\,\\text{m/s}$ via un tambour de rayon $R = 0{,}12\\,\\text{m}$ et un réducteur de rapport $r = 1/25$ et rendement $\\eta_r = 0{,}85$. Calculer la vitesse de rotation moteur $N_m$ (en $\\text{tr/min}$) et le couple moteur $C_m$.',
        hints: ['$\\omega_{\\text{tamb}} = v/R$, $\\omega_m = \\omega_{\\text{tamb}}/r$, et $C_m \\omega_m \\eta_r = m g v$.'],
        solution: '$\\omega_{\\text{tamb}} = 0{,}6/0{,}12 = 5\\,\\text{rad/s}$, donc $\\omega_m = 5 \\times 25 = 125\\,\\text{rad/s}$, soit $N_m = \\frac{125 \\times 30}{\\pi} \\approx 1194\\,\\text{tr/min}$. Puissance utile $P_u = 250 \\times 9{,}81 \\times 0{,}6 = 1471{,}5\\,\\text{W}$. Puissance moteur $P_m = P_u/0{,}85 \\approx 1731\\,\\text{W}$, d’où $C_m = P_m/125 \\approx 13{,}85\\,\\text{N}\\cdot\\text{m}$.',
        tip: 'Dans un système récepteur (levage), on divise toujours par $\\eta$ pour remonter vers le moteur !',
        result: 'N_m \\approx 1194\\,\\text{tr/min} \\quad ; \\quad C_m \\approx 13{,}85\\,\\text{N}\\cdot\\text{m}' }
    ],
    's1-5': [
      { id: 'e2', lvl: 1, src: 'Klub Prépa SII', mins: 10, title: 'Puissance hydraulique et vérification d’un vérin',
        statement: 'Un vérin hydraulique de piston de diamètre $D = 80\\,\\text{mm}$ est alimenté sous une pression $P = 120\\,\\text{bar}$ avec un débit $Q = 18\\,\\text{L/min}$. Calculer la force poussée théorique $F$, la vitesse de sortie de tige $v$ et la puissance hydraulique $P_{\\text{hyd}}$.',
        hints: ['$S = \\pi D^2/4$, $1\\,\\text{bar} = 10^5\\,\\text{Pa}$, $1\\,\\text{L/min} = \\frac{10^{-3}}{60}\\,\\text{m}^3/\\text{s}$.'],
        solution: '$S = \\pi (0{,}08)^2/4 \\approx 5{,}027\\times 10^{-3}\\,\\text{m}^2$. Force $F = P S = 120\\times 10^5 \\times 5{,}027\\times 10^{-3} \\approx 60{,}3\\,\\text{kN}$. Débit $Q = 3{,}0\\times 10^{-4}\\,\\text{m}^3/\\text{s}$, donc $v = Q/S \\approx 0{,}060\\,\\text{m/s} = 6\\,\\text{cm/s}$. Puissance $P_{\\text{hyd}} = P Q = 12\\times 10^6 \\times 3\\times 10^{-4} = 3{,}6\\,\\text{kW} = F v$.',
        tip: 'Vérifiez toujours $P \\cdot Q = F \\cdot v$ : l’homogénéité effort × flux est un garde-fou infaillible !',
        result: 'F \\approx 60{,}3\\,\\text{kN} \\; ; \\; v \\approx 6{,}0\\,\\text{cm/s} \\; ; \\; P_{\\text{hyd}} = 3{,}6\\,\\text{kW}' },
      { id: 'e3', lvl: 2, src: 'LYDEX · Effort/Flux', mins: 15, title: 'Moteur à courant continu : couple, vitesse et rendement',
        statement: 'Un MCC ($R = 1{,}2\\,\\Omega$, $K_e = K_t = 0{,}15\\,\\text{V}\\cdot\\text{s/rad}$) est alimenté sous $U = 24\\,\\text{V}$ et absorbe $I = 4\\,\\text{A}$. Calculer la vitesse angulaire $\\omega$, le couple électromagnétique $C_{\\text{em}}$ et le rendement électromécanique $\\eta$.',
        hints: ['$E = U - R I = K_e \\omega$ et $C_{\\text{em}} = K_t I$.'],
        solution: '$E = 24 - 1{,}2\\times 4 = 19{,}2\\,\\text{V} \\implies \\omega = 19{,}2/0{,}15 = 128\\,\\text{rad/s}$ ($1222\\,\\text{tr/min}$). $C_{\\text{em}} = 0{,}15\\times 4 = 0{,}60\\,\\text{N}\\cdot\\text{m}$. Rendement $\\eta = E I / (U I) = E/U = 19{,}2/24 = 80\\%$.',
        tip: 'En SI, $K_e$ (en V·s/rad) et $K_t$ (en N·m/A) ont exactement la même valeur numérique en unités SI !',
        result: '\\omega = 128\\,\\text{rad/s} \\; ; \\; C_{\\text{em}} = 0{,}60\\,\\text{N}\\cdot\\text{m} \\; ; \\; \\eta = 80\\%' }
    ],
    's1-6': [
      { id: 'e2', lvl: 1, src: 'LYMED MPSI 2 · Capteurs', mins: 12, title: 'Résolution d’un codeur incrémental et d’un CAN',
        statement: '1) Un codeur incrémental comporte $500$ fentes par tour utilisé en quadrature (×4). Quelle est sa résolution angulaire en degrés ? 2) Un capteur délivre $0$–$5\\,\\text{V}$ sur un CAN $12$ bits. Calculer le quantum $q$.',
        hints: ['En quadrature, $N_{\\text{imp}} = 4 \\times N_{\\text{fentes}}$. Quantum $q = \\Delta U / (2^n - 1)$ (ou $/2^n$).'],
        solution: '1) $2000$ pas/tour $\\implies \\Delta\\theta = 360^\\circ/2000 = 0{,}18^\\circ$. 2) $q = 5 / 4096 \\approx 1{,}22\\,\\text{mV}$.',
        tip: 'Les voies A et B en quadrature permettent à la fois de multiplier la résolution par 4 et de connaître le sens de rotation !',
        result: '\\Delta\\theta = 0{,}18^\\circ \\quad ; \\quad q \\approx 1{,}22\\,\\text{mV}' },
      { id: 'e3', lvl: 2, src: 'CPGE Maroc · Info/SI', mins: 15, title: 'Théorème de Shannon et échantillonnage',
        statement: 'Un accéléromètre mesure des vibrations jusqu’à $f_{\\max} = 450\\,\\text{Hz}$. Quelle fréquence d’échantillonnage minimale $f_e$ impose le critère de Shannon ? Quelle valeur pratique choisit-on en ingénierie ?',
        hints: ['Condition théorique : $f_e > 2 f_{\\max}$ ; pratique : $5$ à $10\\,f_{\\max}$.'],
        solution: 'Critère de Shannon : $f_e > 2\\times 450 = 900\\,\\text{Hz}$ (sinon repliement spectral / aliasing). En pratique on filtre par un passe-bas anti-repliement et on échantillonne vers $f_e \\approx 2{,}5$ à $5\\,\\text{kHz}$.',
        tip: 'Un filtre analogique anti-repliement avant le CAN est indispensable si des parasites dépassent $f_e/2$.',
        result: 'f_{e,\\min} > 900\\,\\text{Hz} \\; (\\text{pratique } \\ge 2{,}5\\,\\text{kHz})' }
    ],
    's1-7': [
      { id: 'e2', lvl: 2, src: 'Klub Prépa SII · Écarts', mins: 12, title: 'Analyse des 3 écarts sur un drone stabilisé',
        statement: 'Le CdCF impose un dépassement $\\le 10\\%$. La simulation donne $7\\%$ et l’essai réel mesure $14\\%$. Identifier et qualifier les écarts 1, 2 et 3, puis proposer une cause physique probable de l’écart 2.',
        hints: ['Écart 1 : CdCF vs Simulé ; Écart 2 : Simulé vs Réel ; Écart 3 : CdCF vs Réel.'],
        solution: '<b>Écart 1 :</b> $7\\% \\le 10\\%$ (modèle conforme au CdCF). <b>Écart 2 :</b> $+7$ points ($100\\%$ relatif) entre simulé et réel — modèle incomplet (frottements secs, retard capteur ou saturation moteur non modélisés). <b>Écart 3 :</b> $14\\% > 10\\%$ (système réel non conforme au CdCF).',
        tip: 'Un grand écart 2 signifie qu’il faut affiner le modèle multiphysique avant de retoucher les gains du correcteur.',
        result: '\\text{Écart 1 OK} \\; | \\; \\text{Écart 2 élevé (modèle)} \\; | \\; \\text{Écart 3 non conforme}' }
    ],
    's2-1': [
      { id: 'e2', lvl: 2, src: 'LYMED MPSI 2 · Liaisons', mins: 15, title: 'Liaison équivalente en parallèle : deux pivots coaxiaux',
        statement: 'Un arbre $1$ est guidé par rapport au bâti $0$ par deux roulements à billes modélisés chacun par une rotule de centres $A$ et $B$ distants de $L$ sur l’axe $(Ox)$. Déterminer la liaison équivalente entre $1$ et $0$ et son degré d’hyperstatisme $h$.',
        hints: ['En parallèle, les torseurs d’efforts s’additionnent et les torseurs cinématiques sont égaux : $\\{\\mathcal{V}_{1/0}\\} = \\{\\mathcal{V}_A\\} \\cap \\{\\mathcal{V}_B\\}$.'],
        solution: 'En $A$, $\\vec{V}(A, 1/0) = \\vec{0}$ et en $B$, $\\vec{V}(B, 1/0) = \\vec{0}$. Comme $\\vec{V}(B) = \\vec{V}(A) + \\vec{\\Omega}\\wedge \\overrightarrow{AB} = \\vec{0}$, $\\vec{\\Omega}$ est colinéaire à $\\overrightarrow{AB} = L\\vec{x}$ : il reste uniquement $\\omega_x$. La liaison équivalente est une <b>liaison pivot d’axe $(A,\\vec{x})$</b> ($m = 1$, $I_s^{\\text{eq}} = 5$). Avec $I_s = 3 + 3 = 6$ inconnues, $h = I_s - I_s^{\\text{eq}} = 6 - 5 = 1$ (hyperstatisme d’ordre 1 selon $\\vec{x}$).',
        tip: 'Pour supprimer l’hyperstatisme axial $h=1$, on remplace l’une des deux rotules par une linéaire annulaire (roulement libre axialement) !',
        result: '\\text{Pivot d’axe } (A,\\vec{x}) \\quad ; \\quad h = 1' },
      { id: 'e3', lvl: 3, src: 'CNC SII · Liaisons', mins: 20, title: 'Liaison équivalente en série : glissière + pivot',
        statement: 'Un solide $2$ est en liaison pivot d’axe $(A, \\vec{z})$ avec $1$, lui-même en liaison glissière de direction $\\vec{z}$ avec $0$. Déterminer le torseur cinématique de la liaison équivalente $2/0$ et son nom normalisé.',
        hints: ['En série, les torseurs cinématiques s’additionnent : $\\{\\mathcal{V}_{2/0}\\} = \\{\\mathcal{V}_{2/1}\\} + \\{\\mathcal{V}_{1/0}\\}$.'],
        solution: '$\\vec{\\Omega}_{2/0} = \\omega_z \\vec{z}$ et $\\vec{V}(A, 2/0) = v_z \\vec{z}$. On obtient $2$ degrés de liberté indépendants selon le même axe $\\vec{z}$ : c’est une <b>liaison pivot glissant d’axe $(A, \\vec{z})$</b> (4 inconnues statiques : $X, Y, L, M$).',
        tip: 'Retenez la dualité : en SÉRIE on additionne les cinématiques (mobilités) ; en PARALLÈLE on additionne les statiques (efforts) !',
        result: '\\text{Pivot glissant d’axe } (A, \\vec{z}) \\; (2\\text{ ddl})' }
    ],
    's2-2': [
      { id: 'e3', lvl: 2, src: 'LYMED MPSI 2 · Willis', mins: 18, title: 'Train épicycloïdal simple (formule de Willis)',
        statement: 'Un train épicycloïdal comporte un planétaire d’entrée $1$ ($Z_1 = 20$), des satellites $2$ ($Z_2 = 30$) portés par le porte-satellite de sortie $PS$, et une couronne fixe $3$ ($Z_3 = 80$, $\\omega_{3/0} = 0$). Calculer le rapport de réduction $r = \\omega_{PS/0}/\\omega_{1/0}$.',
        hints: ['Formule de Willis : $\\frac{\\omega_{3/0} - \\omega_{PS/0}}{\\omega_{1/0} - \\omega_{PS/0}} = (-1)^1 \\frac{Z_1}{Z_3}$ (1 contact extérieur $1/2$ et 1 contact intérieur $2/3$).'],
        solution: 'Raison basique $\\lambda = -Z_1/Z_3 = -20/80 = -1/4$. Avec $\\omega_3 = 0$ : $\\frac{-\\omega_{PS}}{\\omega_1 - \\omega_{PS}} = -\\frac{1}{4} \\implies 4\\omega_{PS} = \\omega_1 - \\omega_{PS} \\implies 5\\omega_{PS} = \\omega_1$, d’où $r = \\frac{\\omega_{PS}}{\\omega_1} = \\frac{Z_1}{Z_1 + Z_3} = \\frac{20}{100} = +\\frac{1}{5}$.',
        tip: 'Vérifiez toujours la condition géométrique de coaxialité : $Z_3 = Z_1 + 2 Z_2$ (ici $20 + 60 = 80$, cohérent !).',
        result: 'r = \\frac{Z_1}{Z_1 + Z_3} = +0{,}20' },
      { id: 'e4', lvl: 3, src: 'CNC · Cinématique', mins: 22, title: 'Système bielle-manivelle et loi entrée-sortie',
        statement: 'Une manivelle $OA$ de longueur $R$ tourne à $\\omega = \\dot{\\theta}$ autour de $O$. La bielle $AB$ de longueur $L$ entraîne un piston $B$ en glissière selon $(Ox)$. 1) Écrire la fermeture géométrique et exprimer $x_B(\\theta)$ pour $R \\ll L$. 2) En déduire la vitesse $v_B(\\theta)$.',
        hints: ['$\\overrightarrow{OA} + \\overrightarrow{AB} = \\overrightarrow{OB}$, projetez sur $\\vec{x}$ et $\\vec{y}$.'],
        solution: '1) $x_B = R\\cos\\theta + L\\cos\\varphi$ et $R\\sin\\theta + L\\sin\\varphi = 0 \\implies \\sin\\varphi = -(R/L)\\sin\\theta$. Pour $R \\ll L$, $\\cos\\varphi \\approx 1 - \\frac{R^2}{2L^2}\\sin^2\\theta$, d’où $x_B(\\theta) \\approx L + R\\cos\\theta - \\frac{R^2}{2L}\\sin^2\\theta$. 2) $v_B = \\dot{x}_B \\approx -R\\omega\\sin\\theta\\left(1 + \\frac{R}{L}\\cos\\theta\\right)$.',
        tip: 'La fermeture géométrique $\\sum \\vec{u}_k = \\vec{0}$ est la méthode universelle pour les mécanismes plans !',
        result: 'v_B \\approx -R\\omega\\sin\\theta\\left(1 + \\frac{R}{L}\\cos\\theta\\right)' }
    ],
    's2-3': [
      { id: 'e2', lvl: 2, src: 'LYDEX · Statique PFS', mins: 18, title: 'Équilibre d’une potence soumise à une charge',
        statement: 'Une potence $OAB$ (poids négligé) est articulée en $O$ (pivot $\\vec{z}$), retenue par un câble horizontal $AC$ à la hauteur $h = 1{,}5\\,\\text{m}$ au-dessus de $O$, et porte une charge $P = 2000\\,\\text{N}$ en $B$ à la distance horizontale $L = 3{,}0\\,\\text{m}$ de $O$. Calculer la tension $T$ du câble et la norme de la réaction en $O$.',
        hints: ['Théorème du moment statique en $O$ projeté sur $\\vec{z}$ pour obtenir $T$ directement !'],
        solution: 'TMS en $O$ selon $\\vec{z}$ : $h\\,T - L\\,P = 0 \\implies T = P\\frac{L}{h} = 2000 \\times \\frac{3{,}0}{1{,}5} = 4000\\,\\text{N}$. TRS : $X_O - T = 0 \\implies X_O = 4000\\,\\text{N}$ et $Y_O - P = 0 \\implies Y_O = 2000\\,\\text{N}$, soit $\\|\\vec{R}_O\\| = \\sqrt{4000^2 + 2000^2} \\approx 4472\\,\\text{N}$.',
        tip: 'Choisissez toujours le point du TMS là où il y a le plus d’inconnues statiques (ici $O$) !',
        result: 'T = 4000\\,\\text{N} \\quad ; \\quad \\|\\vec{R}_O\\| \\approx 4472\\,\\text{N}' },
      { id: 'e3', lvl: 3, src: 'CNC SII · Coulomb', mins: 20, title: 'Arc-boutement d’un tiroir dans une glissière',
        statement: 'Un coulisseau de longueur $L$ guidé dans une glissière (coefficient de frottement $f = \\tan\\varphi$) est poussé par une force $\\vec{F}$ parallèle à l’axe mais décalée d’une distance $d$ de l’axe. Montrer que le coulisseau se bloque (arc-boutement) dès que $d > \\frac{L}{2f}$.',
        hints: ['Écrire le PFS avec deux appuis ponctuels opposés $A$ et $B$ à la limite du glissement ($T = f N$).'],
        solution: 'Équilibre transversal : $N_A = N_B = N$. Équilibre longitudinal à la limite du glissement : $F = T_A + T_B = 2 f N$. Moment en $A$ : $F\\,d = N_B L = N L \\implies 2 f N d = N L \\implies d_{\\text{lim}} = \\frac{L}{2f}$. Si $d > L/(2f)$, aucune intensité $F$ ne peut déplacer le coulisseau !',
        tip: 'Pour éviter l’arc-boutement, on augmente le guidage $L$ (douille longue) ou on réduit $f$ (roulements/billes).',
        result: 'd > \\frac{L}{2f} \\iff \\text{arc-boutement}' }
    ],
    's3-1': [
      { id: 'e2', lvl: 1, src: 'Klub Prépa SII · Boole', mins: 12, title: 'Simplification algébrique et portes NAND',
        statement: 'Simplifier $S = a\\bar{b} + ab + \\bar{a}b$ par les règles de Boole puis par un tableau de Karnaugh. Réaliser $S$ uniquement avec des portes NON-ET (NAND).',
        hints: ['$a\\bar{b} + ab = a$, puis utilisez $a + \\bar{a}b = a + b$.'],
        solution: '$S = a(\\bar{b} + b) + \\bar{a}b = a + \\bar{a}b = a + b$ (porte OU). Par De Morgan : $S = \\overline{\\bar{a}\\cdot\\bar{b}} = (a\\uparrow a)\\uparrow (b\\uparrow b)$ (3 portes NAND).',
        tip: 'La règle d’absorption $a + \\bar{a}b = a + b$ est la plus utile en algèbre de Boole.',
        result: 'S = a + b = \\overline{\\bar{a}\\cdot\\bar{b}}' },
      { id: 'e3', lvl: 2, src: 'LYDEX · Combinatoire', mins: 15, title: 'Détecteur de majorité sur 3 capteurs redondants',
        statement: 'Un système critique (avionique) possède 3 capteurs binaires $a, b, c$. Une alarme $M = 1$ se déclenche si au moins 2 capteurs valent $1$. Dresser la table de vérité et donner l’expression minimale de $M$.',
        hints: ['Regroupez 3 paires de 2 cases adjacentes dans le tableau de Karnaugh à 3 variables.'],
        solution: '$M = ab\\bar{c} + a\\bar{b}c + \\bar{a}bc + abc = ab(c+\\bar{c}) + ac(b+\\bar{b}) + bc(a+\\bar{a}) = ab + bc + ac$.',
        tip: 'Le vote majoritaire 2/3 tolère la panne d’un capteur unique sans déclencher de fausse alarme.',
        result: 'M = ab + bc + ac' }
    ],
    's3-2': [
      { id: 'e2', lvl: 2, src: 'LYDEX · GRAFCET', mins: 15, title: 'Règles d’évolution d’un GRAFCET à sélection de séquence',
        statement: 'À l’étape $10$, deux transitions divergent : $T_{10\\to 11}$ de réceptivité $a\\cdot m$ et $T_{10\\to 12}$ de réceptivité $\\bar{a}\\cdot m$. 1) Pourquoi les réceptivités doivent-elles être exclusives ? 2) Que se passe-t-il si $a=1$ et $m=1$ simultanément ?',
        hints: ['Dans un OU (sélection de séquence), une seule branche doit être activée à la fois.'],
        solution: '1) L’exclusivité ($a\\cdot m \\cdot \\bar{a}\\cdot m = 0$) garantit le déterminisme : les deux branches ne peuvent pas être lancées en même temps. 2) La transition $T_{10\\to 11}$ est franchie : étape $10$ désactivée, étape $11$ activée.',
        tip: 'Ne pas confondre divergence en OU (1 trait horizontal, choix exclusif) et divergence en ET (2 traits parallèles, simultanéité).',
        result: '\\text{OU : réceptivités exclusives} \\; | \\; \\text{ET : activation simultanée}' },
      { id: 'e3', lvl: 3, src: 'CNC SII · SED', mins: 18, title: 'Mise en équations d’une étape GRAFCET (Automate)',
        statement: 'Dans un GRAFCET linéaire $0 \\xrightarrow{dcy} 1 \\xrightarrow{a} 2 \\xrightarrow{b} 0$, écrire les équations logiques d’activation et de maintien de la variable d’étape $X_1$.',
        hints: ['$X_1^+ = (\\text{condition d’activation}) + X_1 \\cdot \\overline{(\\text{condition de désactivation})}$.'],
        solution: 'Activation de $1$ : $X_0 \\cdot dcy$. Désactivation de $1$ : $X_2$ (ou franchissement $X_1 \\cdot a$). D’où $X_1^+ = X_0 \\cdot dcy + X_1 \\cdot \\overline{a}$ (priorité à la désactivation : $X_1^+ = (X_0 \\cdot dcy + X_1)\\cdot \\overline{a}$).',
        tip: 'La règle de mémorisation Set/Reset permet de programmer n’importe quel GRAFCET en langage Ladder ou Python !',
        result: 'X_1^+ = X_0\\cdot dcy + X_1\\cdot\\bar{a}' }
    ],
    's3-3': [
      { id: 'e2', lvl: 2, src: 'Klub Prépa SII · Commande', mins: 15, title: 'Boucle de régulation PID numérique en Python',
        statement: 'Écrire l’expression discrète (pas d’échantillonnage $T_e$) d’un correcteur PI $u(t) = K_p\\,\\varepsilon(t) + K_i\\int_0^t \\varepsilon(\\tau)\\,\\mathrm{d}\\tau$ en utilisant la méthode des rectangles à gauche, et identifier le risque de saturation (windup).',
        hints: ['$I_k = I_{k-1} + T_e\\,\\varepsilon_k$.'],
        solution: 'À l’instant $t_k = k T_e$ : $I_k = I_{k-1} + T_e\\,\\varepsilon_k$ et $u_k = K_p\\,\\varepsilon_k + K_i I_k$. Si l’actionneur sature ($|u_k| > u_{\\max}$), l’intégrale continue d’accumuler l’erreur (phénomène d’<b>anti-windup</b> nécessaire : on borne $I_k$ dès que la commande sature).',
        tip: 'L’anti-windup est systématiquement mis en œuvre dans tout variateur industriel réel.',
        result: 'u_k = K_p\\varepsilon_k + K_i(I_{k-1} + T_e\\varepsilon_k)' }
    ],
    's3-4': [
      { id: 'e2', lvl: 1, src: 'LYMED MPSI 1 · SLCI', mins: 15, title: 'Identification d’un 1er ordre sur réponse indicielle',
        statement: 'Soumis à un échelon $e(t) = 5\\,u(t)$, un système du 1er ordre atteint en régime permanent $s(\\infty) = 15$ et passe par $s(t_1) = 9{,}45$ à $t_1 = 0{,}40\\,\\text{s}$. Déterminer le gain statique $K$, la constante de temps $\\tau$, le temps de réponse $t_{5\\%}$ et $H(p)$.',
        hints: ['$s(\\infty) = K E_0$ et $s(\\tau) = 0{,}63\\,s(\\infty)$.'],
        solution: '$K = 15/5 = 3$. Comme $0{,}63 \\times 15 = 9{,}45$, on lit directement $\\tau = 0{,}40\\,\\text{s}$. Ainsi $t_{5\\%} = 3\\tau = 1{,}20\\,\\text{s}$ et $H(p) = \\frac{3}{1 + 0{,}4\\,p}$.',
        tip: 'La tangente à l’origine coupe l’asymptote $s(\\infty)$ exactement à $t = \\tau$ !',
        result: 'H(p) = \\frac{3}{1 + 0{,}4\\,p} \\quad ; \\quad t_{5\\%} = 1{,}20\\,\\text{s}' },
      { id: 'e3', lvl: 2, src: 'LYDEX · SLCI 2e ordre', mins: 20, title: 'Dépassement et pseudo-période d’un 2e ordre',
        statement: 'Un asservissement de position a pour FTBF $H(p) = \\frac{1}{1 + 0{,}1\\,p + 0{,}01\\,p^2}$. 1) Calculer $\\omega_0$ et $\\xi$. 2) Déterminer le premier dépassement relatif $D_1\\%$ et l’instant du premier pic $t_p$.',
        hints: ['Identifier $1/\\omega_0^2 = 0{,}01$ et $2\\xi/\\omega_0 = 0{,}1$. Formule : $D_1 = \\exp\\left(-\\frac{\\pi\\xi}{\\sqrt{1-\\xi^2}}\\right)$.'],
        solution: '1) $\\omega_0 = 10\\,\\text{rad/s}$ et $2\\xi/10 = 0{,}1 \\implies \\xi = 0{,}5 < 1$ (régime pseudo-périodique). 2) $D_1 = \\exp(-\\pi\\cdot 0{,}5/\\sqrt{0{,}75}) = \\exp(-\\pi/\\sqrt{3}) \\approx 0{,}163 = 16{,}3\\%$, atteint à $t_p = \\frac{\\pi}{\\omega_0\\sqrt{1-\\xi^2}} \\approx 0{,}363\\,\\text{s}$.',
        tip: 'À retenir par cœur : $\\xi = 0{,}7 \\implies D_1 \\approx 4{,}6\\%$ (temps de réponse minimal) ; $\\xi = 0{,}5 \\implies D_1 \\approx 16\\%$.',
        result: '\\omega_0 = 10\\,\\text{rad/s} \\; ; \\; \\xi = 0{,}5 \\; ; \\; D_1 \\approx 16{,}3\\%' },
      { id: 'e4', lvl: 3, src: 'CNC SII · Formule de Black', mins: 25, title: 'Précision et stabilité d’un système bouclé à retour unitaire',
        statement: 'Soit un système à retour unitaire de FTBO $G(p) = \\frac{K}{p(1 + 0{,}5\\,p)}$ ($K > 0$). 1) Calculer la FTBF et ses paramètres canoniques $(\\omega_0, \\xi)$. 2) Calculer l’erreur statique $\\varepsilon_s$ (échelon unitaire) et l’erreur de traînage $\\varepsilon_v$ (rampe $e(t)=t$). 3) Choisir $K$ pour $\\xi = 0{,}7$.',
        hints: ['$\\text{FTBF} = G/(1+G)$. Théorème de la valeur finale sur $\\varepsilon(p) = \\frac{E(p)}{1+G(p)}$.'],
        solution: '1) $\\text{FTBF}(p) = \\frac{1}{1 + \\frac{1}{K}p + \\frac{0{,}5}{K}p^2}$, donc $\\omega_0 = \\sqrt{2K}$ et $\\xi = \\frac{1}{\\sqrt{2K}}$. 2) Classe $1$ (un intégrateur en BO) $\\implies \\varepsilon_s = 0$ (précision statique parfaite) et $\\varepsilon_v = \\lim_{p\\to 0} p\\frac{1/p^2}{1 + K/(p(1+0{,}5p))} = \\frac{1}{K}$. 3) $\\xi = 0{,}7 \\implies 2K = 1/0{,}49 \\implies K \\approx 1{,}02$.',
        tip: 'Un intégrateur ($1/p$) dans la chaîne directe annule l’erreur statique mais diminue la marge de phase !',
        result: '\\varepsilon_s = 0 \\; ; \\; \\varepsilon_v = \\frac{1}{K} \\; ; \\; K(\\xi=0{,}7) \\approx 1{,}02' }
    ]
  };
  Object.keys(EXTRA_SI_TDS).forEach(function (cid) {
    if (window.SI_CONTENT && window.SI_CONTENT[cid] && Array.isArray(window.SI_CONTENT[cid].tds)) {
      window.SI_CONTENT[cid].tds = window.SI_CONTENT[cid].tds.concat(EXTRA_SI_TDS[cid]);
    }
  });
})();
