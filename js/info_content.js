/* ============================================================================
   Prof. Saad • CPGE MPSI — Informatique MPSI Complète (3 Parties, 9 Chapitres)
   Cours détaillés (Python, Algorithmique, Ingénierie numérique & SQL),
   schémas SVG, questions de colle & TD progressifs corrigés
   ============================================================================ */
window.INFO_META = (function () {
  const SVGS = {
    vonneumann: `<svg viewBox="0 0 440 135" class="diag"><rect x="24" y="24" width="126" height="86" rx="10" fill="rgba(139,92,246,.14)" stroke="#8b5cf6" stroke-width="1.8"/><text x="87" y="46" text-anchor="middle" fill="#c4b5fd" font-size="11" font-weight="700">CPU (Processeur)</text><text x="87" y="67" text-anchor="middle" fill="#e2e8f0" font-size="10">Unité de contrôle (UC)</text><text x="87" y="84" text-anchor="middle" fill="#22d3ee" font-size="10">UAL + Registres</text><text x="87" y="101" text-anchor="middle" fill="#94a3b8" font-size="9.5">Cycle Fetch→Decode→Exec</text><line x1="150" y1="54" x2="210" y2="54" stroke="#22d3ee" stroke-width="2"/><line x1="210" y1="80" x2="150" y2="80" stroke="#34d399" stroke-width="2"/><text x="180" y="46" text-anchor="middle" fill="#22d3ee" font-size="9">Bus Adresses</text><text x="180" y="95" text-anchor="middle" fill="#34d399" font-size="9">Bus Données</text><rect x="210" y="24" width="110" height="86" rx="10" fill="rgba(34,211,238,.12)" stroke="#22d3ee" stroke-width="1.8"/><text x="265" y="54" text-anchor="middle" fill="#22d3ee" font-size="11" font-weight="700">Mémoire RAM</text><text x="265" y="74" text-anchor="middle" fill="#e2e8f0" font-size="10">Programme</text><text x="265" y="91" text-anchor="middle" fill="#fbbf24" font-size="10">+ Données</text><line x1="320" y1="67" x2="348" y2="67" stroke="#94a3b8" stroke-width="2"/><rect x="348" y="34" width="72" height="66" rx="8" fill="rgba(16,185,129,.12)" stroke="#10b981" stroke-width="1.6"/><text x="384" y="64" text-anchor="middle" fill="#6ee7b7" font-size="10.5" font-weight="700">E / S</text><text x="384" y="81" text-anchor="middle" fill="#94a3b8" font-size="9">Disque, Écran</text></svg>`,
    recursivite: `<svg viewBox="0 0 440 135" class="diag"><rect x="30" y="18" width="160" height="24" rx="5" fill="rgba(139,92,246,.22)" stroke="#a78bfa" stroke-width="1.5"/><text x="110" y="34" text-anchor="middle" fill="#e2e8f0" font-size="10.5" font-weight="700">fact(1) → retourne 1 (base)</text><rect x="30" y="48" width="160" height="24" rx="5" fill="rgba(99,102,241,.16)" stroke="#818cf8" stroke-width="1.5"/><text x="110" y="64" text-anchor="middle" fill="#c7d2fe" font-size="10.5">fact(2) = 2 × fact(1)</text><rect x="30" y="78" width="160" height="24" rx="5" fill="rgba(34,211,238,.12)" stroke="#22d3ee" stroke-width="1.5"/><text x="110" y="94" text-anchor="middle" fill="#a5f3fc" font-size="10.5">fact(3) = 3 × fact(2)</text><text x="110" y="122" text-anchor="middle" fill="#94a3b8" font-size="9.5">Pile d'appels (LIFO)</text><rect x="220" y="20" width="198" height="92" rx="10" fill="rgba(15,23,42,.5)" stroke="#334155" stroke-width="1.4"/><text x="319" y="42" text-anchor="middle" fill="#a78bfa" font-size="11" font-weight="700">Preuve par récurrence</text><text x="319" y="62" text-anchor="middle" fill="#34d399" font-size="10">1. Cas de base (arrêt garanti)</text><text x="319" y="80" text-anchor="middle" fill="#22d3ee" font-size="10">2. Variant entier strictement ↘</text><text x="319" y="98" text-anchor="middle" fill="#fbbf24" font-size="10">3. Diviser pour régner : O(n log n)</text></svg>`,
    complexite: `<svg viewBox="0 0 440 135" class="diag"><line x1="48" y1="110" x2="395" y2="110" stroke="#64748b" stroke-width="1.6"/><line x1="48" y1="110" x2="48" y2="16" stroke="#64748b" stroke-width="1.6"/><path d="M48 106 Q160 100 385 95" fill="none" stroke="#10b981" stroke-width="2.2"/><path d="M48 106 L385 52" fill="none" stroke="#22d3ee" stroke-width="2.2"/><path d="M48 106 Q200 72 340 20" fill="none" stroke="#fbbf24" stroke-width="2.2"/><path d="M48 106 Q140 96 205 18" fill="none" stroke="#f87171" stroke-width="2.3"/><text x="348" y="90" fill="#10b981" font-size="10" font-weight="700">O(log n)</text><text x="348" y="48" fill="#22d3ee" font-size="10" font-weight="700">O(n)</text><text x="278" y="28" fill="#fbbf24" font-size="10" font-weight="700">O(n log n)</text><text x="155" y="28" fill="#f87171" font-size="10" font-weight="700">O(n²)</text><text x="398" y="114" fill="#94a3b8" font-size="10">n</text><text x="18" y="24" fill="#94a3b8" font-size="10">T(n)</text></svg>`,
    graphe: `<svg viewBox="0 0 440 135" class="diag"><line x1="72" y1="68" x2="155" y2="30" stroke="#94a3b8" stroke-width="2"/><line x1="72" y1="68" x2="155" y2="104" stroke="#94a3b8" stroke-width="2"/><line x1="155" y1="30" x2="255" y2="30" stroke="#10b981" stroke-width="2.5"/><line x1="155" y1="30" x2="155" y2="104" stroke="#94a3b8" stroke-width="1.8"/><line x1="155" y1="104" x2="255" y2="104" stroke="#94a3b8" stroke-width="2"/><line x1="255" y1="30" x2="345" y2="68" stroke="#10b981" stroke-width="2.5"/><line x1="72" y1="68" x2="155" y2="30" stroke="#10b981" stroke-width="2.5"/><circle cx="72" cy="68" r="14" fill="#6366f1"/><text x="72" y="72" text-anchor="middle" fill="#fff" font-size="11" font-weight="700">A</text><circle cx="155" cy="30" r="14" fill="#10b981"/><text x="155" y="34" text-anchor="middle" fill="#fff" font-size="11" font-weight="700">B</text><circle cx="155" cy="104" r="14" fill="#334155" stroke="#94a3b8" stroke-width="1.5"/><text x="155" y="108" text-anchor="middle" fill="#e2e8f0" font-size="11" font-weight="700">C</text><circle cx="255" cy="30" r="14" fill="#10b981"/><text x="255" y="34" text-anchor="middle" fill="#fff" font-size="11" font-weight="700">D</text><circle cx="255" cy="104" r="14" fill="#334155" stroke="#94a3b8" stroke-width="1.5"/><text x="255" y="108" text-anchor="middle" fill="#e2e8f0" font-size="11" font-weight="700">E</text><circle cx="345" cy="68" r="14" fill="#f59e0b"/><text x="345" y="72" text-anchor="middle" fill="#fff" font-size="11" font-weight="700">F</text><text x="108" y="42" fill="#34d399" font-size="10" font-weight="700">2</text><text x="205" y="23" fill="#34d399" font-size="10" font-weight="700">3</text><text x="305" y="42" fill="#34d399" font-size="10" font-weight="700">1</text><text x="108" y="96" fill="#94a3b8" font-size="10">5</text><text x="205" y="118" fill="#94a3b8" font-size="10">4</text><text x="220" y="131" text-anchor="middle" fill="#94a3b8" font-size="9.5">BFS (file) • DFS (pile) • Dijkstra (tas min, poids ≥ 0) : A→B→D→F (coût 6)</text></svg>`,
    ieee754: `<svg viewBox="0 0 440 135" class="diag"><rect x="24" y="34" width="38" height="44" rx="5" fill="rgba(248,113,113,.22)" stroke="#f87171" stroke-width="1.8"/><text x="43" y="60" text-anchor="middle" fill="#fca5a5" font-size="12" font-weight="700">s</text><text x="43" y="94" text-anchor="middle" fill="#f87171" font-size="9.5">1 bit</text><rect x="68" y="34" width="128" height="44" rx="5" fill="rgba(251,191,36,.18)" stroke="#fbbf24" stroke-width="1.8"/><text x="132" y="60" text-anchor="middle" fill="#fde68a" font-size="11.5" font-weight="700">Exposant décalé e</text><text x="132" y="94" text-anchor="middle" fill="#fbbf24" font-size="9.5">11 bits (biais 1023)</text><rect x="202" y="34" width="214" height="44" rx="5" fill="rgba(34,211,238,.16)" stroke="#22d3ee" stroke-width="1.8"/><text x="309" y="60" text-anchor="middle" fill="#a5f3fc" font-size="11.5" font-weight="700">Mantisse fractionnaire m</text><text x="309" y="94" text-anchor="middle" fill="#22d3ee" font-size="9.5">52 bits (précision ≈ 15–16 chiffres)</text><text x="220" y="22" text-anchor="middle" fill="#e2e8f0" font-size="11" font-weight="700">Norme IEEE 754 — Double précision (float Python, 64 bits)</text><text x="220" y="120" text-anchor="middle" fill="#94a3b8" font-size="10">x = (−1)^s × (1 + m) × 2^(e − 1023)   •   ε_mach = 2^(−52) ≈ 2,2 × 10^(−16)</text></svg>`,
    sql: `<svg viewBox="0 0 440 135" class="diag"><rect x="22" y="22" width="155" height="86" rx="8" fill="rgba(139,92,246,.12)" stroke="#8b5cf6" stroke-width="1.6"/><text x="99" y="42" text-anchor="middle" fill="#c4b5fd" font-size="11" font-weight="700">Table ELEVES</text><text x="99" y="62" text-anchor="middle" fill="#fbbf24" font-size="10">🔑 id_eleve (PK)</text><text x="99" y="79" text-anchor="middle" fill="#e2e8f0" font-size="10">nom, prenom</text><text x="99" y="96" text-anchor="middle" fill="#22d3ee" font-size="10">id_classe (FK)</text><line x1="177" y1="92" x2="263" y2="62" stroke="#22d3ee" stroke-width="2" stroke-dasharray="4,3"/><text x="220" y="70" text-anchor="middle" fill="#34d399" font-size="9.5" font-weight="700">JOIN ON</text><rect x="263" y="22" width="155" height="86" rx="8" fill="rgba(16,185,129,.12)" stroke="#10b981" stroke-width="1.6"/><text x="340" y="42" text-anchor="middle" fill="#6ee7b7" font-size="11" font-weight="700">Table CLASSES</text><text x="340" y="62" text-anchor="middle" fill="#fbbf24" font-size="10">🔑 id_classe (PK)</text><text x="340" y="79" text-anchor="middle" fill="#e2e8f0" font-size="10">filiere, lycee</text><text x="340" y="96" text-anchor="middle" fill="#94a3b8" font-size="10">annee</text><text x="220" y="126" text-anchor="middle" fill="#94a3b8" font-size="9.5">Ordre d'exécution SQL : FROM / JOIN → WHERE → GROUP BY → HAVING → SELECT → ORDER BY</text></svg>`
  };

  const PARTS = [
    { id: 'i1', num: 1, name: 'Programmation Python', short: 'Programmation', color: '#8B5CF6' },
    { id: 'i2', num: 2, name: 'Algorithmique & Graphes', short: 'Algorithmique', color: '#A78BFA' },
    { id: 'i3', num: 3, name: 'Ingénierie numérique & SQL', short: 'Numérique & SQL', color: '#C084FC' }
  ];

  const CHAPTERS = [
    { id: 'i1-1', part: 'i1', bibLesson: '', code: '1.1', title: 'Systèmes informatiques et environnement', svg: 'vonneumann', hours: '3h', sources: ['Programme Officiel ITC MPSI', 'CPGE Maroc & France'] },
    { id: 'i1-2', part: 'i1', bibLesson: '', code: '1.2', title: 'Bases de Python', svg: 'vonneumann', hours: '4h', sources: ['Programme Officiel ITC MPSI'] },
    { id: 'i1-3', part: 'i1', bibLesson: '', code: '1.3', title: 'Fonctions et structures de données', svg: 'recursivite', hours: '5h', sources: ['Programme Officiel ITC MPSI'] },
    { id: 'i1-4', part: 'i1', bibLesson: '', code: '1.4', title: 'Récursivité', svg: 'recursivite', hours: '5h', sources: ['Programme Officiel ITC MPSI'] },
    { id: 'i2-1', part: 'i2', bibLesson: '', code: '2.1', title: 'Complexité, terminaison, correction et tris', svg: 'complexite', hours: '6h', sources: ['Programme Officiel ITC MPSI', 'Annales CNC / CCINP'] },
    { id: 'i2-2', part: 'i2', bibLesson: '', code: '2.2', title: 'Graphes et plus courts chemins', svg: 'graphe', hours: '6h', sources: ['Programme Officiel ITC MPSI', 'Annales Mines / Centrale'] },
    { id: 'i3-1', part: 'i3', bibLesson: '', code: '3.1', title: 'Représentation des nombres (Binaire & IEEE 754)', svg: 'ieee754', hours: '4h', sources: ['Programme Officiel ITC MPSI'] },
    { id: 'i3-2', part: 'i3', bibLesson: '', code: '3.2', title: 'Méthodes numériques (Newton, Intégration, Euler, Gauss)', svg: 'complexite', hours: '6h', sources: ['Programme Officiel ITC MPSI', 'Annales CNC / CCINP'] },
    { id: 'i3-3', part: 'i3', bibLesson: '', code: '3.3', title: 'Bases de données relationnelles et SQL', svg: 'sql', hours: '5h', sources: ['Programme Officiel ITC MPSI', 'Annales Centrale / Mines'] }
  ];

  return { subj: 'info', subjName: 'Informatique', accent: '#8B5CF6', SVGS, PARTS, CHAPTERS };
})();

window.INFO_CONTENT = {
"i1-1": {
  formula: "\\text{Architecture Von Neumann : CPU (UC + UAL + Registres)} \\longleftrightarrow \\text{Mémoire RAM} \\longleftrightarrow \\text{Entrées / Sorties}",
  sections: [
    { id: "s1", title: "I. Architecture de Von Neumann et hiérarchie mémoire", type: "def", mins: 15, html: `<p>Un ordinateur moderne suit l'<b>architecture de Von Neumann</b> : une même mémoire vive (RAM) stocke à la fois les <b>instructions du programme</b> et les <b>données</b>, reliée au processeur (CPU) par des bus d'adresses, de données et de contrôle.</p>
<div class="callout def"><b>Hiérarchie mémoire (du plus rapide/petit au plus lent/grand) :</b> Registres CPU ($\\sim 1\\,\\text{ns}$) → Cache L1/L2/L3 → RAM volatile ($\\sim 50\\,\\text{ns}$) → SSD / Disque dur non volatil ($\\sim 0{,}1\\,\\text{ms}$).</div>` },
    { id: "s2", title: "II. Modèle mémoire Python : références, mutabilité et aliasing", type: "thm", mins: 20, html: `<div class="callout thm"><b>Mutables vs Immuables en Python :</b>
<ul><li><b>Immuables :</b> <code>int</code>, <code>float</code>, <code>bool</code>, <code>str</code>, <code>tuple</code>. Modifier une variable crée un nouvel objet en mémoire.</li>
<li><b>Mutables :</b> <code>list</code>, <code>dict</code>, <code>set</code>. Deux variables peuvent référencer le <b>même objet</b> (<b>aliasing</b>) : modifier l'une modifie l'autre !</li></ul></div>
<pre class="code-block">a = [1, 2, 3]
b = a          # ALIASING : même liste en mémoire !
b[0] = 99      # a vaut maintenant [99, 2, 3] !
c = a.copy()   # Copie superficielle (1 niveau)
# PIÈGE MATRICE : M = [[0]*3]*3 crée 3 fois la MÊME ligne !
M = [[0]*3 for _ in range(3)]  # BONNE PRATIQUE : 3 listes distinctes</pre>` }
  ],
  colles: [
    { q: "Pourquoi `M = [[0]*3]*3` est-il un bug classique en Python ?", a: "L'opérateur `* 3` duplique 3 fois la référence vers la MÊME sous-liste : modifier `M[0][1] = 5` modifie simultanément `M[1][1]` et `M[2][1]` ! Il faut écrire `[[0]*3 for _ in range(3)]`." }
  ],
  tds: [
    { id: "e1", lvl: 1, src: "ITC MPSI · TD1", mins: 12, title: "Effet de bord, aliasing et copie profonde d'une matrice",
      statement: "Que vaut `A` après exécution de `A = [[1, 2], [3, 4]]; B = A.copy(); B[0][0] = 99` ? Comment réaliser une vraie copie indépendante d'une matrice $n\\times m$ sans module externe ?",
      hints: ["`A.copy()` copie la liste externe, mais les sous-listes internes restent partagées !"],
      solution: "`A` vaut `[[99, 2], [3, 4]]` car `copy()` est superficielle : `B[0]` et `A[0]` pointent vers la même sous-liste ! Pour une copie profonde d'une matrice : `B = [ligne.copy() for ligne in A]` (ou `copy.deepcopy(A)`).",
      tip: "En concours écrit, penser systématiquement aux effets de bord lorsqu'une fonction modifie une liste passée en argument !",
      result: "\\texttt{B = [ligne.copy() for ligne in A]}" }
  ]
},

"i1-2": {
  formula: "\\text{Contrôle de flux : } \\texttt{if / elif / else} \\;•\\; \\texttt{for i in range(n)} \\;•\\; \\texttt{while cond} \\;•\\; \\texttt{assert}",
  sections: [
    { id: "s1", title: "I. Types de base, opérateurs et structures de contrôle", type: "def", mins: 20, html: `<p>Python est typé dynamiquement. Attention aux divisions : <code>/</code> renvoie toujours un <code>float</code>, <code>//</code> réalise la <b>division euclidienne</b> (quotient entier $\\lfloor a/b \\rfloor$) et <code>%</code> le reste ($a = b(a//b) + a\\%b$ avec $0 \\le a\\%b \\lt b$ pour $b \\gt 0$).</p>
<div class="callout meth"><b>Évaluation paresseuse (court-circuit) :</b> dans <code>i &lt; len(L) and L[i] == x</code>, Python n'évalue <code>L[i] == x</code> que si <code>i &lt; len(L)</code> est vrai — toujours placer le test d'indice en <b>premier</b> pour éviter <code>IndexError</code> !</div>` }
  ],
  colles: [
    { q: "Pourquoi doit-on éviter `x == y` entre deux nombres flottants en Python ?", a: "À cause des erreurs d'arrondi binaires (ex. `0.1 + 0.2 == 0.3` renvoie `False` !). On teste `abs(x - y) &lt; 1e-9`." }
  ],
  tds: [
    { id: "e1", lvl: 1, src: "ITC MPSI · TD2", mins: 15, title: "Test de primalité en O(√n) et crible d'Ératosthène",
      statement: "Écrire une fonction Python `est_premier(n)` testant si $n \\ge 2$ est premier en complexité $O(\\sqrt{n})$, puis `crible(N)` renvoyant la liste des nombres premiers $\\le N$.",
      hints: ["Tester les diviseurs $d$ de $2$ tant que $d\\times d \\le n$ (sans `sqrt` flottant imprécis !)."],
      solution: `<pre class="code-block">def est_premier(n):
    if n &lt; 2:
        return False
    d = 2
    while d * d &lt;= n:
        if n % d == 0:
            return False
        d += 1
    return True

def crible(N):
    prem = [True] * (N + 1)
    if N &gt;= 0: prem[0] = False
    if N &gt;= 1: prem[1] = False
    d = 2
    while d * d &lt;= N:
        if prem[d]:
            for m in range(d * d, N + 1, d):
                prem[m] = False
        d += 1
    return [i for i in range(N + 1) if prem[i]]</pre>`,
      tip: "Écrire `d * d &lt;= n` en arithmétique entière exacte est toujours plus propre que `d &lt;= int(math.sqrt(n))` !",
      result: "\\text{Test : } O(\\sqrt{n}) \\quad ; \\quad \\text{Crible : } O(N\\log\\log N)" }
  ]
},

"i1-3": {
  formula: "\\text{Listes : accès } O(1),\\; \\texttt{append/pop()} \\; O(1) \\quad ; \\quad \\text{Dict / Set : recherche moyenne } O(1)",
  sections: [
    { id: "s1", title: "I. Structures de données fondamentales et coûts des opérations", type: "thm", mins: 25, html: `<div class="callout thm"><b>Complexités Python à connaître par cœur (concours) :</b>
<ul><li><b>Tableau dynamique (<code>list</code>) :</b> <code>L[i]</code> en $O(1)$ ; <code>L.append(x)</code> et <code>L.pop()</code> en $O(1)$ amorti ; <code>x in L</code>, <code>L.pop(0)</code>, <code>L.insert(0, x)</code> et tranche <code>L[a:b]</code> en <b>$O(n)$</b> !</li>
<li><b>Table de hachage (<code>dict</code> et <code>set</code>) :</b> <code>k in d</code>, <code>d[k]</code>, <code>s.add(x)</code> en <b>$O(1)$ moyen</b> (les clés doivent être <b>immuables</b> : <code>int, str, tuple</code>, jamais <code>list</code> !).</li>
<li><b>Pile (LIFO) :</b> <code>list</code> avec <code>append()</code> et <code>pop()</code> en $O(1)$. <b>File (FIFO) :</b> <code>collections.deque</code> avec <code>append()</code> et <code>popleft()</code> en $O(1)$ (JAMAIS <code>L.pop(0)</code> qui est $O(n)$ !).</li></ul></div>` }
  ],
  colles: [
    { q: "Pourquoi implémenter une file (BFS) avec `L.pop(0)` sur une liste Python dégrade-t-il la complexité ?", a: "Supprimer l'indice 0 d'un tableau dynamique décale tous les autres éléments d'une case, ce qui coûte $O(n)$ par défilement ! Avec `collections.deque`, `popleft()` coûte $O(1)$." }
  ],
  tds: [
    { id: "e1", lvl: 2, src: "Classique Concours · Piles & Dictionnaires", mins: 18, title: "Vérification de parenthésage bien formé par Pile",
      statement: "Écrire une fonction `est_bien_parenthese(s)` qui renvoie `True` si une chaîne `s` contenant `()`, `[]`, `{}` est correctement parenthésée, en complexité linéaire $O(|s|)$.",
      hints: ["Empiler chaque ouvrant sur une pile ; sur chaque fermant, vérifier que la pile est non vide et que son sommet correspond à l'ouvrant associé via un dictionnaire `corresp`."],
      solution: `<pre class="code-block">def est_bien_parenthese(s):
    pile = []
    ferm = {')': '(', ']': '[', '}': '{'}
    for c in s:
        if c in '([{':
            pile.append(c)
        elif c in ferm:
            if not pile or pile.pop() != ferm[c]:
                return False
    return len(pile) == 0</pre>`,
      tip: "Ne jamais oublier la vérification finale `len(pile) == 0` (sinon `'((()'` renverrait `True` à tort) !",
      result: "\\text{Complexité temporelle et spatiale : } O(n)" }
  ]
},

"i1-4": {
  formula: "a^n = \\begin{cases} (a^2)^{n/2} & \\text{si } n \\text{ pair} \\\\ a\\cdot(a^2)^{(n-1)/2} & \\text{si } n \\text{ impair} \\end{cases} \\quad \\Longrightarrow \\quad O(\\log n)",
  sections: [
    { id: "s1", title: "I. Principe de la récursivité, terminaison et mémoïsation", type: "def", mins: 25, html: `<p>Une fonction récursive s'appelle elle-même sur des sous-problèmes strictement plus petits jusqu'à atteindre un <b>cas de base</b>. En Python, la profondeur de pile est limitée par défaut à ~1000 appels (<code>RecursionError</code>).</p>
<div class="callout demo"><b>Piège classique — Fibonacci naïf ($O(\\varphi^n)$ exponentiel) vs Mémoïsation ($O(n)$) :</b>
Appeler <code>fib(n-1) + fib(n-2)</code> recalcule les mêmes valeurs un nombre exponentiel de fois ! Stocker les résultats déjà calculés dans un dictionnaire <code>memo</code> (<b>programmation dynamique descendante</b>) ramène le temps à $O(n)$.</div>` }
  ],
  colles: [
    { q: "Combien de multiplications réalise l'exponentiation rapide pour calculer $a^n$ ?", a: "Au plus $2\\lfloor\\log_2 n\\rfloor = O(\\log n)$ multiplications (au lieu de $n-1 = O(n)$ pour la boucle naïve)." }
  ],
  tds: [
    { id: "e1", lvl: 2, src: "ITC MPSI · TD Récursivité", mins: 18, title: "Exponentiation rapide récursive et preuve de terminaison / correction",
      statement: "1) Écrire `exp_rapide(a, n)` pour $n \\in \\mathbb{N}$. 2) Prouver sa terminaison et sa correction. 3) Calculer le nombre maximal de multiplications pour $n = 1024$.",
      hints: ["Variant de terminaison : $n \\in \\mathbb{N}$ qui décroît strictement car $\\lfloor n/2 \\rfloor \\lt n$ pour $n \\ge 1$."],
      solution: `<pre class="code-block">def exp_rapide(a, n):
    if n == 0:
        return 1
    demi = exp_rapide(a, n // 2)
    if n % 2 == 0:
        return demi * demi
    return a * demi * demi</pre>
<b>Terminaison :</b> $n \\in \\mathbb{N}$ décroît strictement ($n//2 \\lt n$ dès $n \\ge 1$) ⇒ atteint 0 en $\\lfloor\\log_2 n\\rfloor + 1$ appels. <b>Correction :</b> récurrence forte sur $n$. Pour $n = 1024 = 2^{10}$, seuls $10$ appels pairs + $1$ impair ($n=1$) ⇒ <b>12 multiplications</b> !`,
      tip: "Stocker `demi = exp_rapide(a, n // 2)` dans une variable locale est CAPITAL : écrire `exp_rapide(a, n//2) * exp_rapide(a, n//2)` ferait 2 appels et détruirait la complexité en $O(n)$ !",
      result: "\\text{Complexité } O(\\log n) \\quad ; \\quad 12 \\text{ mult. pour } n=1024" }
  ]
},

"i2-1": {
  formula: "\\text{Dichotomie : } O(\\log n) \\quad ; \\quad \\text{Insertion : } O(n^2) \\quad ; \\quad \\text{Tri Fusion : } T(n) = 2T(n/2) + O(n) \\implies O(n\\log n)",
  sections: [
    { id: "s1", title: "I. Preuves d'algorithmes (variant, invariant) et complexité asymptotique", type: "def", mins: 25, html: `<div class="callout def"><b>Les 3 piliers d'analyse d'un algorithme en concours :</b>
<ol><li><b>Terminaison (variant de boucle) :</b> quantité entière $\\ge 0$ qui décroît <b>strictement</b> à chaque itération (une suite strictement décroissante d'entiers naturels est finie).</li>
<li><b>Correction (invariant de boucle) :</b> propriété $P$ vraie avant la boucle, conservée par chaque itération, et impliquant le résultat voulu à la sortie.</li>
<li><b>Complexité :</b> nombre d'opérations élémentaires en fonction de la taille $n$ des données (pire cas, meilleur cas, moyenne).</li></ol></div>` },
    { id: "s2", title: "II. Recherche dichotomique et algorithmes de tri classiques", type: "thm", mins: 25, html: `<div class="callout thm"><b>Tableau récapitulatif des tris exigibles :</b>
<ul><li><b>Tri par insertion :</b> pire cas $O(n^2)$, meilleur cas (déjà trié) $O(n)$, en place $O(1)$, stable.</li>
<li><b>Tri fusion (Merge Sort — Diviser pour régner) :</b> <b>$O(n\\log n)$ dans TOUS les cas</b>, stable, espace auxiliaire $O(n)$.</li>
<li><b>Tri rapide (Quicksort) :</b> moyenne $O(n\\log n)$, pire cas $O(n^2)$ (pivot mal choisi), en place.</li>
<li><b>Théorème :</b> tout tri par comparaisons a un coût minimal $\\Omega(n\\log n)$ dans le pire cas (car $\\log_2(n!) \\sim n\\log_2 n$).</li></ul></div>` }
  ],
  colles: [
    { q: "Énoncer le variant et l'invariant de la recherche dichotomique dans un tableau trié `T`.", a: "Invariant : si $x \\in T$, alors $x \\in T[g..d]$. Variant : $d - g + 1 \\in \\mathbb{N}$ qui diminue strictement (environ divisé par 2) à chaque étape car $g \\le m \\le d$ et on pose soit $g \\leftarrow m+1$, soit $d \\leftarrow m-1$." }
  ],
  tds: [
    { id: "e1", lvl: 2, src: "Annales CCINP · Tri Fusion", mins: 20, title: "Implémentation complète du Tri Fusion et équation de récurrence",
      statement: "Écrire `fusion(L1, L2)` qui fusionne deux listes triées en $O(|L_1|+|L_2|)$ sans `pop(0)`, puis `tri_fusion(L)`. Montrer que sa complexité pour $n = 2^k$ vaut $O(n\\log n)$.",
      hints: ["Utiliser deux indices `i` et `j` qui avancent dans `L1` et `L2`."],
      solution: `<pre class="code-block">def fusion(L1, L2):
    res, i, j = [], 0, 0
    while i &lt; len(L1) and j &lt; len(L2):
        if L1[i] &lt;= L2[j]:
            res.append(L1[i]); i += 1
        else:
            res.append(L2[j]); j += 1
    return res + L1[i:] + L2[j:]

def tri_fusion(L):
    if len(L) &lt;= 1:
        return L.copy()
    m = len(L) // 2
    return fusion(tri_fusion(L[:m]), tri_fusion(L[m:]))</pre>
Pour $n = 2^k$ : $T(n) = 2T(n/2) + c\\,n \\implies \\frac{T(2^k)}{2^k} = \\frac{T(2^{k-1})}{2^{k-1}} + c = \\dots = T(1) + c\\,k \\implies T(n) = O(n\\log n)$.`,
      tip: "Utiliser `&lt;=` (et non `&lt;`) dans `fusion` garantit la <b>stabilité</b> du tri fusion !",
      result: "T(n) = 2T(n/2) + O(n) \\implies O(n\\log n)" }
  ]
},

"i2-2": {
  formula: "\\text{BFS / DFS : } O(|V| + |E|) \\quad ; \\quad \\text{Dijkstra (tas binaire, poids } \\ge 0\\text{) : } O((|V|+|E|)\\log|V|)",
  sections: [
    { id: "s1", title: "I. Représentations d'un graphe et parcours BFS / DFS", type: "def", mins: 25, html: `<p>Un graphe $G = (V, E)$ (orienté ou non, pondéré ou non) se représente en mémoire par :</p>
<div class="callout def"><ul><li><b>Matrice d'adjacence</b> $M \\in \\mathbb{R}^{n\\times n}$ : espace $O(|V|^2)$, test d'arête $(u,v)$ en $O(1)$, parcours des voisins en $O(|V|)$. Adaptée aux graphes denses.</li>
<li><b>Listes d'adjacence</b> (dict/liste de voisins) : espace $O(|V| + |E|)$, parcours BFS/DFS en <b>$O(|V| + |E|)$</b>. Adaptée aux graphes creux.</li></ul>
<b>Parcours en largeur (BFS — File FIFO <code>deque</code>) :</b> explore par distances croissantes en nombre d'arêtes ⇒ trouve le <b>plus court chemin dans un graphe non pondéré</b>.<br/>
<b>Parcours en profondeur (DFS — Pile LIFO ou récursif) :</b> détecte les <b>cycles</b>, calcule les <b>composantes connexes</b> et réalise le <b>tri topologique</b> d'un DAG.</div>` },
    { id: "s2", title: "II. Plus courts chemins pondérés : Algorithme de Dijkstra", type: "thm", mins: 25, html: `<div class="callout thm"><b>Algorithme de Dijkstra (EXIGE des poids positifs ou nuls $w(u,v) \\ge 0$ !) :</b><br/>
À chaque étape, on extrait de la file de priorité (tas binaire <code>heapq</code>) le sommet $u$ non traité de distance provisoire $d[u]$ <b>minimale</b>, puis on <b>relâche</b> chaque arête $(u,v)$ : si $d[u] + w(u,v) \\lt d[v]$, on met à jour $d[v]$ et son prédécesseur $p[v] = u$. Complexité : $O((|V|+|E|)\\log|V|)$.</div>` }
  ],
  colles: [
    { q: "Pourquoi l'algorithme de Dijkstra peut-il échouer en présence d'arêtes de poids négatif ?", a: "Dijkstra suppose qu'une fois un sommet $u$ extrait comme minimum de la file de priorité, aucun chemin passant par des sommets restants (de distance $\\ge d[u]$) ne peut raccourcir $d[u]$. Un poids négatif brise cette monotonie." }
  ],
  tds: [
    { id: "e1", lvl: 3, src: "Annales Mines / Centrale · Dijkstra", mins: 25, title: "Implémentation de Dijkstra en Python avec `heapq`",
      statement: "Un graphe orienté pondéré ($w \\ge 0$) est représenté par `adj[u] = [(v, w), ...]`. Écrire `dijkstra(adj, src)` renvoyant les dictionnaires `dist` et `pred` des plus courtes distances et prédécesseurs depuis `src`.",
      hints: ["Utiliser `heapq.heappush(tas, (d, u))` et `heapq.heappop(tas)` ; ignorer les entrées obsolètes `if d &gt; dist[u]: continue`."],
      solution: `<pre class="code-block">import heapq

def dijkstra(adj, src):
    dist = {u: float('inf') for u in adj}
    pred = {src: None}
    dist[src] = 0
    tas = [(0, src)]
    while tas:
        d, u = heapq.heappop(tas)
        if d &gt; dist[u]:
            continue
        for v, w in adj[u]:
            if d + w &lt; dist[v]:
                dist[v] = d + w
                pred[v] = u
                heapq.heappush(tas, (dist[v], v))
    return dist, pred</pre>`,
      tip: "Le test `if d &gt; dist[u]: continue` (suppression paresseuse) est la façon la plus propre et la plus rapide d'utiliser `heapq` en Python !",
      result: "\\text{Complexité : } O((|V|+|E|)\\log|V|)" }
  ]
},

"i3-1": {
  formula: "\\text{Complément à 2 (n bits) : } [-2^{n-1},\\; 2^{n-1}-1] \\quad ; \\quad \\text{IEEE 754 (64 bits) : } (-1)^s (1+m)\\,2^{e-1023}",
  sections: [
    { id: "s1", title: "I. Représentation des entiers (non signés & complément à 2)", type: "def", mins: 20, html: `<p>Sur $n$ bits : un entier non signé couvre $[0,\\; 2^n - 1]$. Pour les entiers signés, les processeurs utilisent le <b>complément à 2</b> sur $[-2^{n-1},\\; 2^{n-1}-1]$ : un entier négatif $-k$ est représenté comme $2^n - k$ (inverser tous les bits puis ajouter $1$). Avantage majeur : l'addition et la soustraction utilisent le <b>même circuit électronique</b> et $0$ a une écriture unique !</p>` },
    { id: "s2", title: "II. Nombres flottants IEEE 754 et erreurs numériques", type: "thm", mins: 20, html: `<div class="callout thm"><b>Double précision IEEE 754 (64 bits = <code>float</code> Python) :</b>
<ul><li>1 bit de signe $s$, 11 bits d'exposant biaisé $e$ (biais $1023$), 52 bits de mantisse $m$ ⇒ précision relative $\\varepsilon_{\\text{mach}} = 2^{-52} \\approx 2{,}22\\times 10^{-16}$.</li>
<li><b>Pièges numériques :</b> <b>non-associativité</b> ($(10^{16} + 1) - 10^{16} = 0$ par <i>absorption</i> !), <b>annulation catastrophique</b> (soustraction de deux nombres très proches qui détruit les chiffres significatifs), et nombres décimaux non dyadiques ($0{,}1_{10} = 0{,}000110011\\dots_2$ périodique !).</li></ul></div>` }
  ],
  colles: [
    { q: "Pourquoi `0.1 + 0.2` vaut-il `0.30000000000000004` en IEEE 754 ?", a: "Parce que $1/10 = 1/(2\\times 5)$ possède un facteur premier $5$ au dénominateur : son développement en base 2 est infini périodique et doit être arrondi au 53e bit de mantisse." }
  ],
  tds: [
    { id: "e1", lvl: 1, src: "ITC MPSI · Codage binaire", mins: 15, title: "Complément à 2 sur 8 bits et piège d'annulation quadratique",
      statement: "1) Coder $-42$ en complément à 2 sur 8 bits. 2) Pour résoudre $x^2 - 10^8 x + 1 = 0$ en flottants, quelle formule donne précisément la petite racine $x_1$ sans annulation catastrophique ?",
      hints: ["1) $42 = 32 + 8 + 2 = 00101010_2$ ; inverser et ajouter 1.", "2) Utiliser $x_1 x_2 = c/a = 1$ après avoir calculé la grande racine $x_2 = \\frac{b + \\sqrt{\\Delta}}{2}$ !"],
      solution: "1) $+42 = (0010\\,1010)_2$ → complément à 1 : $(1101\\,0101)_2$ → $+1$ : <b>$(1101\\,0110)_2$</b> (vérification : $-128 + 64 + 16 + 4 + 2 = -42$).<br/>2) Calculer $\\frac{10^8 - \\sqrt{10^{16}-4}}{2}$ souffre d'une annulation catastrophique ! On calcule d'abord $x_2 = \\frac{10^8 + \\sqrt{10^{16}-4}}{2} \\approx 10^8$ (aucune perte), puis <b>$x_1 = 1 / x_2 \\approx 10^{-8}$</b> avec 16 chiffres exacts !",
      tip: "Toujours éviter de soustraire deux quantités quasi égales en calcul scientifique : utiliser la quantité conjuguée ou les relations coefficients-racines !",
      result: "-42 = (11010110)_2 \\quad ; \\quad x_1 = \\frac{c}{a\\,x_2}" }
  ]
},

"i3-2": {
  formula: "\\text{Newton : } x_{n+1} = x_n - \\frac{f(x_n)}{f'(x_n)} \\quad ; \\quad \\text{Euler : } y_{k+1} = y_k + h\\,f(t_k, y_k)",
  sections: [
    { id: "s1", title: "I. Résolution de f(x) = 0 et intégration numérique", type: "thm", mins: 25, html: `<div class="callout thm"><b>1. Zéros d'une fonction $f(x) = 0$ :</b>
<ul><li><b>Dichotomie</b> ($f(a)f(b) \\le 0$) : convergence toujours garantie mais linéaire ($|e_n| \\le \\frac{b-a}{2^n}$, ~3,3 itérations par décimale).</li>
<li><b>Newton-Raphson :</b> $x_{n+1} = x_n - \\frac{f(x_n)}{f'(x_n)}$ : convergence <b>quadratique</b> (le nombre de chiffres exacts double à chaque étape !), mais nécessite $f'(x) \\neq 0$ et un bon point de départ $x_0$.</li></ul>
<b>2. Intégration numérique $\\int_a^b f(t)\\,\\mathrm{d}t$ (pas $h = (b-a)/n$) :</b>
<ul><li><b>Rectangles :</b> erreur $O(h)$ (exacte sur les constantes).</li>
<li><b>Trapèzes :</b> $T_n = h\\left(\\frac{f(a)+f(b)}{2} + \\sum_{k=1}^{n-1} f(a+kh)\\right)$, erreur <b>$O(h^2)$</b> (exacte sur degré $\\le 1$).</li>
<li><b>Simpson :</b> erreur <b>$O(h^4)$</b> (exacte sur degré $\\le 3$).</li></ul></div>` },
    { id: "s2", title: "II. Équations différentielles (Euler explicite) et pivot de Gauss", type: "demo", mins: 25, html: `<p>Pour un problème de Cauchy $y'(t) = f(t, y(t))$, $y(t_0) = y_0$, la <b>méthode d'Euler explicite</b> approche la dérivée par $\\frac{y_{k+1}-y_k}{h} \\approx f(t_k, y_k)$, soit $y_{k+1} = y_k + h\\,f(t_k, y_k)$ (schéma d'ordre 1 : erreur globale $O(h)$). Une EDO d'ordre 2 ($\\ddot{\\theta} = -\\omega_0^2\\sin\\theta$) se ramène à un système vectoriel d'ordre 1 sur $Y = (\\theta, \\dot{\\theta})$ !</p>
<div class="callout meth"><b>Résolution de $AX = B$ par pivot de Gauss :</b> triangularisation en <b>$O(n^3)$</b> (exactement $\\sim \\frac{2}{3}n^3$ opérations) puis remontée en $O(n^2)$. On choisit toujours le <b>pivot partiel maximal</b> $\\max_{i\\ge k} |A_{i,k}|$ dans la colonne $k$ pour éviter la division par un nombre minuscule (stabilité numérique !).</div>` }
  ],
  colles: [
    { q: "Comment ramener l'équation du pendule simple $\\ddot{\\theta} + \\omega_0^2\\sin\\theta = 0$ à un schéma d'Euler explicite ?", a: "On pose $Y = (\\theta, v)$ avec $v = \\dot{\\theta}$, d'où $Y' = (v,\\; -\\omega_0^2\\sin\\theta)$, soit $\\theta_{k+1} = \\theta_k + h\\,v_k$ et $v_{k+1} = v_k - h\\,\\omega_0^2\\sin\\theta_k$." }
  ],
  tds: [
    { id: "e1", lvl: 2, src: "Annales CCINP · Méthodes numériques", mins: 20, title: "Méthode des trapèzes et Euler explicite en Python",
      statement: "1) Écrire `trapezes(f, a, b, n)` calculant $\\int_a^b f(t)\\,\\mathrm{d}t$. 2) Écrire `euler(f, y0, t0, tf, n)` résolvant $y' = f(t, y)$ sur $[t_0, t_f]$ et renvoyant les listes `(T, Y)`.",
      hints: ["Éviter d'évaluer deux fois $f(a + k h)$ dans la boucle des trapèzes !"],
      solution: `<pre class="code-block">def trapezes(f, a, b, n):
    h = (b - a) / n
    s = 0.5 * (f(a) + f(b))
    for k in range(1, n):
        s += f(a + k * h)
    return h * s

def euler(f, y0, t0, tf, n):
    h = (tf - t0) / n
    T, Y = [t0], [y0]
    t, y = t0, y0
    for _ in range(n):
        y = y + h * f(t, y)
        t = t + h
        T.append(t); Y.append(y)
    return T, Y</pre>`,
      tip: "En concours, vérifiez bien que `len(T) == n + 1` (pour $n$ intervalles, il y a $n+1$ points) !",
      result: "\\text{Trapèzes : erreur } O(h^2) \\quad ; \\quad \\text{Euler : erreur } O(h)" }
  ]
},

"i3-3": {
  formula: "\\texttt{SELECT ... FROM T1 JOIN T2 ON ... WHERE ... GROUP BY ... HAVING ... ORDER BY ...}",
  sections: [
    { id: "s1", title: "I. Modèle relationnel : relations, clés et requêtes SQL", type: "def", mins: 25, html: `<p>Une <b>base de données relationnelle</b> organise les données en <b>tables (relations)</b> composées de lignes (enregistrements / tuples) et de colonnes (attributs typés). Chaque table possède une <b>clé primaire (PK)</b> unique et non nulle ; une <b>clé étrangère (FK)</b> référence la clé primaire d'une autre table (intégrité référentielle).</p>
<div class="callout def"><b>Ordre logique d'évaluation d'une requête SQL :</b>
<ol><li><code>FROM</code> / <code>JOIN ... ON</code> : construit les tables jointes.</li>
<li><code>WHERE</code> : filtre les lignes <b>avant</b> tout regroupement (interdit aux agrégats <code>COUNT, SUM, AVG, MAX, MIN</code> !).</li>
<li><code>GROUP BY</code> : regroupe les lignes par attribut(s).</li>
<li><code>HAVING</code> : filtre les <b>groupes</b> (autorise <code>COUNT(*) &gt; 5</code>, <code>AVG(note) &gt;= 12</code> !).</li>
<li><code>SELECT</code> (avec éventuel <code>DISTINCT</code>) → <code>ORDER BY ... ASC/DESC</code> → <code>LIMIT</code>.</li></ol></div>` },
    { id: "s2", title: "II. Jointures, agrégations et opérateurs ensemblistes", type: "meth", mins: 20, html: `<pre class="code-block">-- Moyenne par classe des élèves ayant eu au moins 10, classes avec &gt;= 20 élèves :
SELECT C.nom, AVG(N.valeur) AS moy
FROM CLASSES AS C
JOIN ELEVES AS E ON E.id_classe = C.id_classe
JOIN NOTES  AS N ON N.id_eleve  = E.id_eleve
WHERE N.valeur &gt;= 10
GROUP BY C.id_classe, C.nom
HAVING COUNT(DISTINCT E.id_eleve) &gt;= 20
ORDER BY moy DESC;</pre>
<div class="callout trap"><b>Pièges classiques SQL en concours :</b><ul><li>Mettre un agrégat (<code>AVG</code>, <code>COUNT</code>) dans <code>WHERE</code> au lieu de <code>HAVING</code> !</li><li>Oublier la condition <code>ON</code> sur une jointure (produit cartésien explosif !).</li><li>Confondre <code>COUNT(*)</code> (compte toutes les lignes, y compris <code>NULL</code>) et <code>COUNT(col)</code> (ignore les <code>NULL</code>).</li></ul></div>` }
  ],
  colles: [
    { q: "Quelle est la différence fondamentale entre `WHERE` et `HAVING` en SQL ?", a: "`WHERE` filtre les lignes individuelles AVANT le `GROUP BY` (ne peut pas utiliser de fonctions d'agrégation), alors que `HAVING` filtre les groupes APRÈS le `GROUP BY` (utilise `COUNT`, `AVG`, `SUM`, `MAX`, `MIN`)." },
    { q: "Quelle est la différence entre `INNER JOIN` et `LEFT JOIN` ?", a: "`INNER JOIN` ne conserve que les lignes qui ont une correspondance dans les deux tables ; `LEFT JOIN` conserve TOUTES les lignes de la table de gauche, en complétant par `NULL` à droite s'il n'y a pas de correspondance." }
  ],
  tds: [
    { id: "e1", lvl: 2, src: "Annales Centrale / Mines · SQL", mins: 18, title: "Requêtes multi-tables avec agrégation et `LEFT JOIN`",
      statement: "Soit le schéma `ETUDIANT(id_e, nom, filiere)` et `COLLES(id_c, id_e, matiere, note)`. Écrire en SQL : 1) le nom et la moyenne de chaque étudiant de MPSI ayant passé au moins 3 colles de Physique, classés par moyenne décroissante ; 2) les noms des étudiants n'ayant encore passé AUCUNE colle.",
      hints: ["1) `JOIN`, `WHERE filiere = 'MPSI' AND matiere = 'Physique'`, `GROUP BY`, `HAVING COUNT(*) &gt;= 3`.", "2) `LEFT JOIN` + `WHERE C.id_c IS NULL` (ou `NOT IN` / `EXCEPT`)."],
      solution: `<pre class="code-block">-- 1) Moyenne en Physique (MPSI, &gt;= 3 colles)
SELECT E.nom, AVG(C.note) AS moyenne
FROM ETUDIANT AS E
JOIN COLLES AS C ON C.id_e = E.id_e
WHERE E.filiere = 'MPSI' AND C.matiere = 'Physique'
GROUP BY E.id_e, E.nom
HAVING COUNT(*) &gt;= 3
ORDER BY moyenne DESC;

-- 2) Étudiants sans aucune colle
SELECT E.nom
FROM ETUDIANT AS E
LEFT JOIN COLLES AS C ON C.id_e = E.id_e
WHERE C.id_c IS NULL;</pre>`,
      tip: "Toujours inclure `E.id_e` dans le `GROUP BY` en plus de `E.nom` pour ne pas fusionner deux homonymes !",
      result: "\\texttt{GROUP BY E.id\\_e, E.nom HAVING COUNT(*) &gt;= 3}" }
  ]
}
};
