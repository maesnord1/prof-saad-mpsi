/* ============================================================================
   Prof. Saad • CPGE MPSI Maroc — Informatique 1re année (Programme Officiel)
   3 Parties · 12 Chapitres complets (S1 Architecture/Python/Algo,
   S2 Structures/Fichiers/NumPy/Images, Algo Classique & Ingénierie Numérique)
   Schémas SVG, questions de colle & TD progressifs corrigés type CNC
   ============================================================================ */
window.INFO_META = (function () {
  const SVGS = {
    vonneumann: `<svg viewBox="0 0 440 140" class="diag"><rect x="18" y="18" width="132" height="88" rx="10" fill="rgba(139,92,246,.15)" stroke="#8b5cf6" stroke-width="1.8"/><text x="84" y="38" text-anchor="middle" fill="#c4b5fd" font-size="11" font-weight="700">CPU (Processeur)</text><text x="84" y="57" text-anchor="middle" fill="#e2e8f0" font-size="9.8">Unité de contrôle (UC)</text><text x="84" y="73" text-anchor="middle" fill="#22d3ee" font-size="9.8">UAL + Registres (PC, RI)</text><text x="84" y="92" text-anchor="middle" fill="#94a3b8" font-size="9">Fetch → Decode → Execute</text><line x1="150" y1="42" x2="212" y2="42" stroke="#22d3ee" stroke-width="2"/><line x1="212" y1="62" x2="150" y2="62" stroke="#34d399" stroke-width="2"/><line x1="150" y1="82" x2="212" y2="82" stroke="#fbbf24" stroke-width="1.6" stroke-dasharray="4,2"/><text x="181" y="36" text-anchor="middle" fill="#22d3ee" font-size="8.5">Bus Adresses</text><text x="181" y="56" text-anchor="middle" fill="#34d399" font-size="8.5">Bus Données</text><text x="181" y="95" text-anchor="middle" fill="#fbbf24" font-size="8.5">Bus Contrôle</text><rect x="212" y="18" width="112" height="88" rx="10" fill="rgba(34,211,238,.12)" stroke="#22d3ee" stroke-width="1.8"/><text x="268" y="42" text-anchor="middle" fill="#22d3ee" font-size="11" font-weight="700">Mémoire RAM</text><text x="268" y="63" text-anchor="middle" fill="#e2e8f0" font-size="10">Instructions</text><text x="268" y="80" text-anchor="middle" fill="#fbbf24" font-size="10">+ Données</text><text x="268" y="96" text-anchor="middle" fill="#94a3b8" font-size="8.8">Volatile (~50 ns)</text><line x1="324" y1="62" x2="350" y2="62" stroke="#94a3b8" stroke-width="2"/><rect x="350" y="28" width="74" height="68" rx="8" fill="rgba(16,185,129,.12)" stroke="#10b981" stroke-width="1.6"/><text x="387" y="57" text-anchor="middle" fill="#6ee7b7" font-size="10.5" font-weight="700">E / S</text><text x="387" y="74" text-anchor="middle" fill="#94a3b8" font-size="8.8">SSD, Clavier,</text><text x="387" y="86" text-anchor="middle" fill="#94a3b8" font-size="8.8">Écran, Réseau</text><text x="220" y="128" text-anchor="middle" fill="#94a3b8" font-size="9.2">Hiérarchie (vitesse ↘, capacité ↗) : Registres → Cache L1/L2/L3 → RAM → SSD / Disque</text></svg>`,

    ieee754: `<svg viewBox="0 0 440 135" class="diag"><text x="220" y="20" text-anchor="middle" fill="#e2e8f0" font-size="11" font-weight="700">Norme IEEE 754 — Double précision (float Python, 64 bits)</text><rect x="20" y="34" width="40" height="44" rx="5" fill="rgba(248,113,113,.22)" stroke="#f87171" stroke-width="1.8"/><text x="40" y="60" text-anchor="middle" fill="#fca5a5" font-size="12" font-weight="700">s</text><text x="40" y="94" text-anchor="middle" fill="#f87171" font-size="9.5">1 bit</text><rect x="66" y="34" width="130" height="44" rx="5" fill="rgba(251,191,36,.18)" stroke="#fbbf24" stroke-width="1.8"/><text x="131" y="60" text-anchor="middle" fill="#fde68a" font-size="11" font-weight="700">Exposant décalé e</text><text x="131" y="94" text-anchor="middle" fill="#fbbf24" font-size="9.5">11 bits (biais 1023)</text><rect x="202" y="34" width="218" height="44" rx="5" fill="rgba(34,211,238,.16)" stroke="#22d3ee" stroke-width="1.8"/><text x="311" y="60" text-anchor="middle" fill="#a5f3fc" font-size="11" font-weight="700">Mantisse fractionnaire m</text><text x="311" y="94" text-anchor="middle" fill="#22d3ee" font-size="9.5">52 bits (précision ≈ 15–16 chiffres)</text><text x="220" y="120" text-anchor="middle" fill="#94a3b8" font-size="9.8">x = (−1)^s × (1 + m) × 2^(e − 1023)   •   ε_mach = 2^(−52) ≈ 2,22 × 10^(−16)</text></svg>`,

    python_flux: `<svg viewBox="0 0 440 135" class="diag"><rect x="16" y="18" width="122" height="92" rx="9" fill="rgba(139,92,246,.14)" stroke="#8b5cf6" stroke-width="1.6"/><text x="77" y="38" text-anchor="middle" fill="#c4b5fd" font-size="10.8" font-weight="700">Types &amp; Opérateurs</text><text x="77" y="57" text-anchor="middle" fill="#e2e8f0" font-size="9.5">int · float · bool · str</text><text x="77" y="74" text-anchor="middle" fill="#22d3ee" font-size="9.5">/ (float) vs // et %</text><text x="77" y="91" text-anchor="middle" fill="#fbbf24" font-size="9.2">a = b*(a//b) + a%b</text><rect x="154" y="18" width="132" height="92" rx="9" fill="rgba(34,211,238,.12)" stroke="#22d3ee" stroke-width="1.6"/><text x="220" y="38" text-anchor="middle" fill="#a5f3fc" font-size="10.8" font-weight="700">Test &amp; Court-circuit</text><text x="220" y="57" text-anchor="middle" fill="#e2e8f0" font-size="9.5">if / elif / else</text><text x="220" y="74" text-anchor="middle" fill="#34d399" font-size="9.3">i &lt; n and L[i] == x</text><text x="220" y="91" text-anchor="middle" fill="#94a3b8" font-size="9">Évalue à gauche d'abord</text><rect x="302" y="18" width="122" height="92" rx="9" fill="rgba(16,185,129,.12)" stroke="#10b981" stroke-width="1.6"/><text x="363" y="38" text-anchor="middle" fill="#6ee7b7" font-size="10.8" font-weight="700">Itérations</text><text x="363" y="57" text-anchor="middle" fill="#e2e8f0" font-size="9.5">for k in range(n)</text><text x="363" y="73" text-anchor="middle" fill="#94a3b8" font-size="8.8">(nb tours connu)</text><text x="363" y="91" text-anchor="middle" fill="#fbbf24" font-size="9.5">while cond: (arrêt ?)</text><text x="220" y="128" text-anchor="middle" fill="#94a3b8" font-size="9.2">Spécification : Préconditions (entrées) → Traitement → Postconditions (sortie)</text></svg>`,

    python_legb: `<svg viewBox="0 0 440 140" class="diag"><rect x="18" y="14" width="218" height="112" rx="10" fill="rgba(148,163,184,.08)" stroke="#64748b" stroke-width="1.5"/><text x="30" y="30" fill="#94a3b8" font-size="9.5" font-weight="700">B · Built-in (len, range, sum…)</text><rect x="32" y="38" width="190" height="80" rx="8" fill="rgba(34,211,238,.10)" stroke="#22d3ee" stroke-width="1.5"/><text x="44" y="53" fill="#a5f3fc" font-size="9.5" font-weight="700">G · Global (module)</text><rect x="46" y="61" width="162" height="50" rx="7" fill="rgba(251,191,36,.12)" stroke="#fbbf24" stroke-width="1.5"/><text x="58" y="76" fill="#fde68a" font-size="9.5" font-weight="700">E · Enclosing (imbriquée)</text><rect x="60" y="83" width="134" height="22" rx="5" fill="rgba(139,92,246,.28)" stroke="#a78bfa" stroke-width="1.6"/><text x="127" y="98" text-anchor="middle" fill="#fff" font-size="9.8" font-weight="700">L · Local (fonction)</text><rect x="252" y="14" width="172" height="112" rx="10" fill="rgba(15,23,42,.55)" stroke="#334155" stroke-width="1.4"/><text x="338" y="35" text-anchor="middle" fill="#c4b5fd" font-size="10.8" font-weight="700">Contrat d'une fonction</text><text x="338" y="56" text-anchor="middle" fill="#34d399" font-size="9.6">1. Signature + Docstring</text><text x="338" y="74" text-anchor="middle" fill="#fbbf24" font-size="9.6">2. assert (préconditions)</text><text x="338" y="92" text-anchor="middle" fill="#22d3ee" font-size="9.6">3. return (≠ print !)</text><text x="338" y="112" text-anchor="middle" fill="#f87171" font-size="9.2">Éviter global &amp; défauts []</text></svg>`,

    complexite: `<svg viewBox="0 0 440 135" class="diag"><line x1="44" y1="108" x2="262" y2="108" stroke="#64748b" stroke-width="1.6"/><line x1="44" y1="108" x2="44" y2="16" stroke="#64748b" stroke-width="1.6"/><path d="M44 103 Q130 98 256 94" fill="none" stroke="#10b981" stroke-width="2.2"/><path d="M44 103 L256 54" fill="none" stroke="#22d3ee" stroke-width="2.2"/><path d="M44 103 Q150 74 236 22" fill="none" stroke="#fbbf24" stroke-width="2.2"/><path d="M44 103 Q108 92 152 18" fill="none" stroke="#f87171" stroke-width="2.3"/><text x="218" y="90" fill="#10b981" font-size="9.5" font-weight="700">O(log n)</text><text x="224" y="50" fill="#22d3ee" font-size="9.5" font-weight="700">O(n)</text><text x="172" y="28" fill="#fbbf24" font-size="9.5" font-weight="700">O(n log n)</text><text x="112" y="28" fill="#f87171" font-size="9.5" font-weight="700">O(n²)</text><text x="266" y="112" fill="#94a3b8" font-size="9.5">n</text><text x="16" y="24" fill="#94a3b8" font-size="9.5">T(n)</text><rect x="282" y="16" width="144" height="96" rx="10" fill="rgba(139,92,246,.12)" stroke="#8b5cf6" stroke-width="1.5"/><text x="354" y="36" text-anchor="middle" fill="#c4b5fd" font-size="10.5" font-weight="700">Preuve d'algorithme</text><text x="354" y="56" text-anchor="middle" fill="#34d399" font-size="9.4">Variant ∈ ℕ, strict. ↘</text><text x="354" y="70" text-anchor="middle" fill="#94a3b8" font-size="8.6">⇒ Terminaison garantie</text><text x="354" y="88" text-anchor="middle" fill="#22d3ee" font-size="9.4">Invariant : Init + Héréd.</text><text x="354" y="102" text-anchor="middle" fill="#94a3b8" font-size="8.6">⇒ Correction prouvée</text><text x="220" y="128" text-anchor="middle" fill="#94a3b8" font-size="9.2">O(1) ≪ O(log n) ≪ O(n) ≪ O(n log n) ≪ O(n²) ≪ O(2^n)</text></svg>`,

    recursivite: `<svg viewBox="0 0 440 135" class="diag"><rect x="24" y="16" width="166" height="24" rx="5" fill="rgba(139,92,246,.24)" stroke="#a78bfa" stroke-width="1.6"/><text x="107" y="32" text-anchor="middle" fill="#fff" font-size="10" font-weight="700">fact(0) → 1 (cas de base)</text><rect x="24" y="46" width="166" height="24" rx="5" fill="rgba(99,102,241,.16)" stroke="#818cf8" stroke-width="1.5"/><text x="107" y="62" text-anchor="middle" fill="#c7d2fe" font-size="10">fact(1) = 1 × fact(0)</text><rect x="24" y="76" width="166" height="24" rx="5" fill="rgba(34,211,238,.12)" stroke="#22d3ee" stroke-width="1.5"/><text x="107" y="92" text-anchor="middle" fill="#a5f3fc" font-size="10">fact(2) = 2 × fact(1)</text><text x="107" y="118" text-anchor="middle" fill="#94a3b8" font-size="9.2">Pile d'appels (LIFO, max ~1000)</text><rect x="214" y="16" width="206" height="102" rx="10" fill="rgba(15,23,42,.55)" stroke="#334155" stroke-width="1.4"/><text x="317" y="37" text-anchor="middle" fill="#fbbf24" font-size="10.8" font-weight="700">Diviser pour régner</text><text x="317" y="57" text-anchor="middle" fill="#34d399" font-size="9.8">1. Diviser : couper en sous-problèmes</text><text x="317" y="75" text-anchor="middle" fill="#22d3ee" font-size="9.8">2. Régner : appels récursifs</text><text x="317" y="93" text-anchor="middle" fill="#c4b5fd" font-size="9.8">3. Combiner : fusionner les résultats</text><text x="317" y="110" text-anchor="middle" fill="#94a3b8" font-size="9">T(n)=2T(n/2)+O(n) ⇒ O(n log n)</text></svg>`,

    aliasing: `<svg viewBox="0 0 440 135" class="diag"><rect x="16" y="16" width="198" height="96" rx="9" fill="rgba(248,113,113,.09)" stroke="#f87171" stroke-width="1.5"/><text x="115" y="34" text-anchor="middle" fill="#fca5a5" font-size="10.5" font-weight="700">Aliasing : b = a (Piège !)</text><rect x="30" y="46" width="32" height="22" rx="4" fill="#334155"/><text x="46" y="61" text-anchor="middle" fill="#e2e8f0" font-size="10" font-weight="700">a</text><rect x="30" y="78" width="32" height="22" rx="4" fill="#334155"/><text x="46" y="93" text-anchor="middle" fill="#e2e8f0" font-size="10" font-weight="700">b</text><line x1="62" y1="57" x2="108" y2="70" stroke="#f87171" stroke-width="2"/><line x1="62" y1="89" x2="108" y2="76" stroke="#f87171" stroke-width="2"/><rect x="108" y="56" width="94" height="34" rx="6" fill="rgba(248,113,113,.18)" stroke="#f87171" stroke-width="1.5"/><text x="155" y="77" text-anchor="middle" fill="#fff" font-size="10.5" font-weight="700">[99, 2, 3]</text><rect x="226" y="16" width="198" height="96" rx="9" fill="rgba(16,185,129,.09)" stroke="#10b981" stroke-width="1.5"/><text x="325" y="34" text-anchor="middle" fill="#6ee7b7" font-size="10.5" font-weight="700">Copie : c = a.copy()</text><rect x="240" y="46" width="32" height="22" rx="4" fill="#334155"/><text x="256" y="61" text-anchor="middle" fill="#e2e8f0" font-size="10" font-weight="700">a</text><rect x="240" y="78" width="32" height="22" rx="4" fill="#334155"/><text x="256" y="93" text-anchor="middle" fill="#e2e8f0" font-size="10" font-weight="700">c</text><line x1="272" y1="57" x2="314" y2="57" stroke="#22d3ee" stroke-width="2"/><line x1="272" y1="89" x2="314" y2="89" stroke="#10b981" stroke-width="2"/><rect x="314" y="45" width="96" height="24" rx="5" fill="rgba(34,211,238,.16)" stroke="#22d3ee" stroke-width="1.4"/><text x="362" y="61" text-anchor="middle" fill="#a5f3fc" font-size="10">[1, 2, 3]</text><rect x="314" y="77" width="96" height="24" rx="5" fill="rgba(16,185,129,.16)" stroke="#10b981" stroke-width="1.4"/><text x="362" y="93" text-anchor="middle" fill="#6ee7b7" font-size="10">[99, 2, 3]</text><text x="220" y="128" text-anchor="middle" fill="#94a3b8" font-size="9.2">Matrice sans aliasing : [[0]*m for _ in range(n)]  •  Clés dict/set : immuables uniquement</text></svg>`,

    pilefile: `<svg viewBox="0 0 440 135" class="diag"><rect x="18" y="14" width="182" height="104" rx="10" fill="rgba(139,92,246,.10)" stroke="#8b5cf6" stroke-width="1.6"/><text x="109" y="32" text-anchor="middle" fill="#c4b5fd" font-size="10.8" font-weight="700">PILE — LIFO (Sommet seul)</text><rect x="58" y="42" width="102" height="20" rx="4" fill="rgba(139,92,246,.28)" stroke="#a78bfa" stroke-width="1.4"/><text x="109" y="56" text-anchor="middle" fill="#fff" font-size="9.8" font-weight="700">z (sommet)</text><rect x="58" y="66" width="102" height="18" rx="4" fill="rgba(99,102,241,.16)" stroke="#818cf8" stroke-width="1.2"/><text x="109" y="79" text-anchor="middle" fill="#c7d2fe" font-size="9.5">y</text><rect x="58" y="88" width="102" height="18" rx="4" fill="rgba(99,102,241,.10)" stroke="#6366f1" stroke-width="1.2"/><text x="109" y="101" text-anchor="middle" fill="#94a3b8" font-size="9.5">x (fond)</text><text x="38" y="55" text-anchor="middle" fill="#34d399" font-size="8.5" font-weight="700">push↓</text><text x="180" y="55" text-anchor="middle" fill="#f87171" font-size="8.5" font-weight="700">pop↑</text><rect x="218" y="14" width="204" height="104" rx="10" fill="rgba(6,182,212,.10)" stroke="#06b6d4" stroke-width="1.6"/><text x="320" y="32" text-anchor="middle" fill="#67e8f9" font-size="10.8" font-weight="700">FILE — FIFO (Tête ⇄ Queue)</text><rect x="258" y="54" width="38" height="30" rx="4" fill="rgba(16,185,129,.22)" stroke="#10b981" stroke-width="1.5"/><text x="277" y="73" text-anchor="middle" fill="#6ee7b7" font-size="10" font-weight="700">x</text><rect x="301" y="54" width="38" height="30" rx="4" fill="rgba(6,182,212,.16)" stroke="#22d3ee" stroke-width="1.4"/><text x="320" y="73" text-anchor="middle" fill="#a5f3fc" font-size="10">y</text><rect x="344" y="54" width="38" height="30" rx="4" fill="rgba(6,182,212,.10)" stroke="#22d3ee" stroke-width="1.4"/><text x="363" y="73" text-anchor="middle" fill="#e2e8f0" font-size="10">z</text><text x="238" y="72" text-anchor="middle" fill="#f87171" font-size="8.8" font-weight="700">←Out</text><text x="401" y="72" text-anchor="middle" fill="#34d399" font-size="8.8" font-weight="700">←In</text><text x="320" y="104" text-anchor="middle" fill="#fbbf24" font-size="9">deque : popleft() &amp; append() en O(1)</text><text x="220" y="130" text-anchor="middle" fill="#94a3b8" font-size="9.2">Pile : list.append/pop O(1)   •   File : collections.deque ou 2 piles en O(1) amorti</text></svg>`,

    fichiers: `<svg viewBox="0 0 440 135" class="diag"><rect x="16" y="24" width="112" height="76" rx="8" fill="rgba(6,182,212,.14)" stroke="#06b6d4" stroke-width="1.7"/><text x="72" y="46" text-anchor="middle" fill="#67e8f9" font-size="10.8" font-weight="700">Fichier .txt / .csv</text><text x="72" y="65" text-anchor="middle" fill="#e2e8f0" font-size="9.2">nom;maths;info</text><text x="72" y="81" text-anchor="middle" fill="#94a3b8" font-size="9.2">Ali;16.5;18.0\n</text><line x1="128" y1="62" x2="162" y2="62" stroke="#22d3ee" stroke-width="2"/><rect x="162" y="18" width="126" height="88" rx="9" fill="rgba(139,92,246,.15)" stroke="#8b5cf6" stroke-width="1.7"/><text x="225" y="39" text-anchor="middle" fill="#c4b5fd" font-size="10.2" font-weight="700">with open(...) as f:</text><text x="225" y="58" text-anchor="middle" fill="#fbbf24" font-size="9.2">for ligne in f:</text><text x="225" y="75" text-anchor="middle" fill="#34d399" font-size="9.2">ligne.strip().split(';')</text><text x="225" y="93" text-anchor="middle" fill="#94a3b8" font-size="8.6">Fermeture auto garantie</text><line x1="288" y1="62" x2="320" y2="62" stroke="#34d399" stroke-width="2"/><rect x="320" y="24" width="104" height="76" rx="8" fill="rgba(16,185,129,.14)" stroke="#10b981" stroke-width="1.7"/><text x="372" y="46" text-anchor="middle" fill="#6ee7b7" font-size="10.5" font-weight="700">Données RAM</text><text x="372" y="65" text-anchor="middle" fill="#e2e8f0" font-size="9.2">['Ali', 16.5, 18.0]</text><text x="372" y="83" text-anchor="middle" fill="#fbbf24" font-size="9">cast int() / float()</text><text x="220" y="124" text-anchor="middle" fill="#94a3b8" font-size="9.2">Modes : 'r' (lecture) · 'w' (écrase) · 'a' (ajout fin)  •  Toujours préciser encoding='utf-8'</text></svg>`,

    numpy_mpl: `<svg viewBox="0 0 440 135" class="diag"><rect x="18" y="20" width="194" height="90" rx="9" fill="rgba(6,182,212,.11)" stroke="#06b6d4" stroke-width="1.6"/><text x="115" y="38" text-anchor="middle" fill="#67e8f9" font-size="10.5" font-weight="700">NumPy ndarray (shape = 3×4)</text><rect x="52" y="48" width="126" height="48" rx="4" fill="rgba(15,23,42,.55)" stroke="#38bdf8" stroke-width="1.3"/><line x1="84" y1="48" x2="84" y2="96" stroke="#334155"/><line x1="115" y1="48" x2="115" y2="96" stroke="#334155"/><line x1="146" y1="48" x2="146" y2="96" stroke="#334155"/><line x1="52" y1="64" x2="178" y2="64" stroke="#334155"/><line x1="52" y1="80" x2="178" y2="80" stroke="#334155"/><text x="35" y="76" text-anchor="middle" fill="#fbbf24" font-size="8.6" font-weight="700">axis=0↓</text><text x="115" y="106" text-anchor="middle" fill="#34d399" font-size="8.8" font-weight="700">axis=1 → (lignes)   •   A @ B ≠ A * B</text><rect x="228" y="20" width="194" height="90" rx="9" fill="rgba(139,92,246,.11)" stroke="#8b5cf6" stroke-width="1.6"/><text x="325" y="38" text-anchor="middle" fill="#c4b5fd" font-size="10.5" font-weight="700">Matplotlib (plt.plot)</text><line x1="252" y1="96" x2="404" y2="96" stroke="#64748b" stroke-width="1.4"/><line x1="252" y1="96" x2="252" y2="48" stroke="#64748b" stroke-width="1.4"/><path d="M254 88 Q284 46 314 72 T374 62 T402 52" fill="none" stroke="#22d3ee" stroke-width="2.2"/><path d="M254 52 Q314 64 402 74" fill="none" stroke="#fbbf24" stroke-width="1.5" stroke-dasharray="4,3"/><text x="330" y="107" text-anchor="middle" fill="#94a3b8" font-size="8.6">xlabel · ylabel · legend · grid</text><text x="220" y="128" text-anchor="middle" fill="#94a3b8" font-size="9.2">Vectorisation C (sans boucles)  •  Attention : slice NumPy = vue mémoire (pas copie !)</text></svg>`,

    numpy_img: `<svg viewBox="0 0 440 135" class="diag"><rect x="16" y="20" width="114" height="86" rx="8" fill="rgba(248,113,113,.10)" stroke="#f87171" stroke-width="1.5"/><rect x="24" y="28" width="98" height="70" rx="6" fill="rgba(16,185,129,.10)" stroke="#10b981" stroke-width="1.4"/><rect x="32" y="36" width="82" height="54" rx="5" fill="rgba(56,189,248,.14)" stroke="#38bdf8" stroke-width="1.4"/><text x="73" y="58" text-anchor="middle" fill="#e2e8f0" font-size="10.2" font-weight="700">Image RVB</text><text x="73" y="74" text-anchor="middle" fill="#a5f3fc" font-size="9.2">(H, L, 3) uint8</text><line x1="130" y1="63" x2="164" y2="63" stroke="#fbbf24" stroke-width="2"/><text x="147" y="55" text-anchor="middle" fill="#fbbf24" font-size="8.5">Gris</text><rect x="164" y="24" width="114" height="78" rx="8" fill="rgba(148,163,184,.12)" stroke="#94a3b8" stroke-width="1.5"/><text x="221" y="42" text-anchor="middle" fill="#e2e8f0" font-size="9.8" font-weight="700">Convolution 3×3</text><rect x="193" y="50" width="56" height="42" rx="4" fill="rgba(139,92,246,.22)" stroke="#a78bfa" stroke-width="1.4"/><text x="221" y="67" text-anchor="middle" fill="#fde68a" font-size="8.8">−1  0  +1</text><text x="221" y="79" text-anchor="middle" fill="#fde68a" font-size="8.8">−2  0  +2</text><text x="221" y="89" text-anchor="middle" fill="#fde68a" font-size="8.8">−1  0  +1</text><line x1="278" y1="63" x2="310" y2="63" stroke="#34d399" stroke-width="2"/><rect x="310" y="24" width="114" height="78" rx="8" fill="rgba(16,185,129,.12)" stroke="#10b981" stroke-width="1.6"/><text x="367" y="46" text-anchor="middle" fill="#6ee7b7" font-size="10.2" font-weight="700">Contours Sobel</text><text x="367" y="66" text-anchor="middle" fill="#e2e8f0" font-size="9.4">G = √(Gx² + Gy²)</text><text x="367" y="84" text-anchor="middle" fill="#fbbf24" font-size="9">+ Seuillage (0/255)</text><text x="220" y="124" text-anchor="middle" fill="#94a3b8" font-size="9.2">Luminance : L = 0,299 R + 0,587 V + 0,114 B  •  Toujours convertir uint8 → float avant calcul !</text></svg>`,

    tris: `<svg viewBox="0 0 440 140" class="diag"><rect x="18" y="12" width="404" height="44" rx="8" fill="rgba(16,185,129,.10)" stroke="#10b981" stroke-width="1.5"/><text x="220" y="29" text-anchor="middle" fill="#6ee7b7" font-size="10.2" font-weight="700">Dichotomie (tableau trié) : [g … m … d] → taille divisée par 2 → O(log₂ n)</text><text x="220" y="46" text-anchor="middle" fill="#94a3b8" font-size="9.2">m = (g + d) // 2   •   x &lt; T[m] ⇒ d = m − 1   •   x &gt; T[m] ⇒ g = m + 1</text><rect x="18" y="66" width="404" height="62" rx="8" fill="rgba(139,92,246,.10)" stroke="#8b5cf6" stroke-width="1.5"/><text x="220" y="83" text-anchor="middle" fill="#c4b5fd" font-size="10.2" font-weight="700">Tri Fusion (Diviser pour régner) : O(n log n) garanti &amp; stable</text><rect x="34" y="92" width="84" height="24" rx="4" fill="rgba(248,113,113,.16)" stroke="#f87171"/><text x="76" y="108" text-anchor="middle" fill="#fca5a5" font-size="9.5">[8, 3, 5, 1]</text><text x="132" y="108" text-anchor="middle" fill="#94a3b8" font-size="11">→</text><rect x="146" y="92" width="96" height="24" rx="4" fill="rgba(251,191,36,.16)" stroke="#fbbf24"/><text x="194" y="108" text-anchor="middle" fill="#fde68a" font-size="9.5">[3, 8] ⊕ [1, 5]</text><text x="256" y="108" text-anchor="middle" fill="#94a3b8" font-size="11">→</text><rect x="270" y="92" width="136" height="24" rx="4" fill="rgba(16,185,129,.20)" stroke="#10b981"/><text x="338" y="108" text-anchor="middle" fill="#6ee7b7" font-size="9.5" font-weight="700">[1, 3, 5, 8] (fusion O(n))</text></svg>`,

    numerique: `<svg viewBox="0 0 440 138" class="diag"><rect x="14" y="14" width="130" height="96" rx="8" fill="rgba(139,92,246,.11)" stroke="#8b5cf6" stroke-width="1.5"/><text x="79" y="31" text-anchor="middle" fill="#c4b5fd" font-size="10" font-weight="700">Newton : f(x) = 0</text><line x1="26" y1="86" x2="132" y2="86" stroke="#64748b" stroke-width="1.2"/><path d="M36 96 Q78 86 122 40" fill="none" stroke="#22d3ee" stroke-width="2"/><line x1="116" y1="47" x2="72" y2="86" stroke="#fbbf24" stroke-width="1.6" stroke-dasharray="3,2"/><circle cx="72" cy="86" r="3" fill="#fbbf24"/><text x="79" y="103" text-anchor="middle" fill="#94a3b8" font-size="8.6">Conv. quadratique</text><rect x="155" y="14" width="130" height="96" rx="8" fill="rgba(6,182,212,.11)" stroke="#06b6d4" stroke-width="1.5"/><text x="220" y="31" text-anchor="middle" fill="#67e8f9" font-size="10" font-weight="700">Trapèzes / Simpson</text><polygon points="172,90 172,66 204,54 204,90" fill="rgba(6,182,212,.22)" stroke="#22d3ee" stroke-width="1.2"/><polygon points="204,90 204,54 236,46 236,90" fill="rgba(16,185,129,.22)" stroke="#34d399" stroke-width="1.2"/><polygon points="236,90 236,46 268,58 268,90" fill="rgba(6,182,212,.22)" stroke="#22d3ee" stroke-width="1.2"/><text x="220" y="103" text-anchor="middle" fill="#94a3b8" font-size="8.6">Err. O(h²) / O(h⁴)</text><rect x="296" y="14" width="130" height="96" rx="8" fill="rgba(16,185,129,.11)" stroke="#10b981" stroke-width="1.5"/><text x="361" y="31" text-anchor="middle" fill="#6ee7b7" font-size="10" font-weight="700">Euler : y' = f(t, y)</text><path d="M312 88 Q356 80 410 46" fill="none" stroke="#64748b" stroke-width="1.5" stroke-dasharray="3,2"/><polyline points="312,88 344,82 376,70 408,52" fill="none" stroke="#34d399" stroke-width="2.1"/><circle cx="344" cy="82" r="2.8" fill="#fbbf24"/><circle cx="376" cy="70" r="2.8" fill="#fbbf24"/><text x="361" y="103" text-anchor="middle" fill="#94a3b8" font-size="8.6">y_{k+1}=y_k+h·f(t_k,y_k)</text><text x="220" y="128" text-anchor="middle" fill="#94a3b8" font-size="9.2">Pivot de Gauss (AX = B) : pivot partiel maximal |A_{i,k}| → triangularisation O(n³) + remontée O(n²)</text></svg>`
  };

  const PARTS = [
    { id: 'i1', num: 1, name: 'Semestre 1 — Architecture, Python & Algorithmique', short: 'S1 · Python & Algo', color: '#8B5CF6' },
    { id: 'i2', num: 2, name: 'Semestre 2 — Structures de Données, Fichiers & Images', short: 'S2 · Structures & Images', color: '#06B6D4' },
    { id: 'i3', num: 3, name: 'Algorithmique Classique & Ingénierie Numérique', short: 'Algo & Numérique', color: '#10B981' }
  ];

  const CHAPTERS = [
    { id: 'i1-1', part: 'i1', bibLesson: '', code: '1.1', title: 'Architecture des ordinateurs & Représentation des nombres', svg: 'vonneumann', hours: '4h', sources: ['Programme Officiel CPGE Maroc MPSI', 'Annales CNC'] },
    { id: 'i1-2', part: 'i1', bibLesson: '', code: '1.2', title: 'Bases du langage Python', svg: 'python_flux', hours: '4h', sources: ['Programme Officiel CPGE Maroc MPSI'] },
    { id: 'i1-3', part: 'i1', bibLesson: '', code: '1.3', title: 'Fonctions, portée des variables, modularité & assertions', svg: 'python_legb', hours: '4h', sources: ['Programme Officiel CPGE Maroc MPSI'] },
    { id: 'i1-4', part: 'i1', bibLesson: '', code: '1.4', title: 'Preuve d’algorithmes (Invariant, Variant) & Complexité', svg: 'complexite', hours: '5h', sources: ['Programme Officiel CPGE Maroc MPSI', 'Annales CNC'] },
    { id: 'i1-5', part: 'i1', bibLesson: '', code: '1.5', title: 'Récursivité, pile d’appels & « Diviser pour régner »', svg: 'recursivite', hours: '5h', sources: ['Programme Officiel CPGE Maroc MPSI', 'Annales CNC'] },
    { id: 'i2-1', part: 'i2', bibLesson: '', code: '2.1', title: 'Types composés Python & aliasing mémoire', svg: 'aliasing', hours: '5h', sources: ['Programme Officiel CPGE Maroc MPSI'] },
    { id: 'i2-2', part: 'i2', bibLesson: '', code: '2.2', title: 'Structures linéaires : Piles (LIFO) et Files (FIFO)', svg: 'pilefile', hours: '5h', sources: ['Programme Officiel CPGE Maroc MPSI', 'Annales CNC'] },
    { id: 'i2-3', part: 'i2', bibLesson: '', code: '2.3', title: 'Gestion des fichiers texte & CSV en Python', svg: 'fichiers', hours: '4h', sources: ['Programme Officiel CPGE Maroc MPSI', 'TP Informatique'] },
    { id: 'i2-4', part: 'i2', bibLesson: '', code: '2.4', title: 'Bibliothèques scientifiques : NumPy & Matplotlib', svg: 'numpy_mpl', hours: '5h', sources: ['Programme Officiel CPGE Maroc MPSI', 'TP Informatique'] },
    { id: 'i2-5', part: 'i2', bibLesson: '', code: '2.5', title: 'Traitement d’images numériques (RVB, seuillage, convolution)', svg: 'numpy_img', hours: '5h', sources: ['Programme Officiel CPGE Maroc MPSI', 'Annales CNC'] },
    { id: 'i3-1', part: 'i3', bibLesson: '', code: '3.1', title: 'Algorithmes de recherche & Tris classiques', svg: 'tris', hours: '6h', sources: ['Programme Officiel CPGE Maroc MPSI', 'Annales CNC'] },
    { id: 'i3-2', part: 'i3', bibLesson: '', code: '3.2', title: 'Ingénierie numérique (f(x)=0, Intégration, Euler, Gauss)', svg: 'numerique', hours: '8h', sources: ['Programme Officiel CPGE Maroc MPSI', 'Annales CNC'] }
  ];

  return { subj: 'info', subjName: 'Informatique', accent: '#8B5CF6', SVGS, PARTS, CHAPTERS };
})();

window.INFO_CONTENT = {
/* ============================================================================
   PARTIE 1 · SEMESTRE 1 — ARCHITECTURE, PYTHON & ALGORITHMIQUE
   ============================================================================ */
"i1-1": {
  formula: "\\text{Complément à 2 (}n\\text{ bits)} : [-2^{n-1},\\; 2^{n-1}-1] \\quad ; \\quad \\text{IEEE 754 (64 bits)} : x = (-1)^s (1 + m)\\,2^{e - 1023}",
  sections: [
    { id: "s1", title: "I. Architecture de Von Neumann & hiérarchie mémoire", type: "def", mins: 20, html: `<p>Un ordinateur moderne repose sur l'<b>architecture de Von Neumann</b> (1945) : les <b>instructions du programme</b> et les <b>données</b> résident dans une <b>mémoire centrale unique (RAM)</b>, reliée au processeur (CPU) par trois bus : bus d'<b>adresses</b> (désigne la case mémoire), bus de <b>données</b> (transporte les octets) et bus de <b>contrôle</b> (lecture/écriture, horloge).</p>
<div class="callout def"><b>Les composants du CPU et le cycle d'instruction :</b>
<ul><li><b>Unité de Contrôle (UC) :</b> séquence le cycle <i>Fetch</i> (lecture de l'instruction pointée par le compteur ordinal <code>PC</code>) → <i>Decode</i> (décodage dans le registre d'instruction) → <i>Execute</i>.</li>
<li><b>Unité Arithmétique et Logique (UAL) :</b> effectue les calculs binaires (addition, décalages, ET/OU/NON) et les comparaisons.</li>
<li><b>Registres :</b> petites mémoires ultra-rapides internes au CPU ($\\sim 1\\,\\text{ns}$).</li></ul></div>
<div class="callout meth"><b>Hiérarchie mémoire (du plus rapide/coûteux au plus lent/capacitif) :</b><br/>
Registres CPU ($\\sim 1\\,\\text{ns}$, quelques octets) $\\rightarrow$ Caches L1/L2/L3 ($\\sim 2$–$15\\,\\text{ns}$, Ko–Mo) $\\rightarrow$ <b>RAM</b> volatile ($\\sim 50\\,\\text{ns}$, Go) $\\rightarrow$ <b>SSD / Disque dur</b> non volatil ($\\sim 0{,}1$–$10\\,\\text{ms}$, To).<br/>
<b>Unités binaires :</b> $1\\,\\text{octet} = 8\\,\\text{bits}$, $1\\,\\text{Kio} = 2^{10}\\,\\text{o} = 1024\\,\\text{o}$, $1\\,\\text{Mio} = 2^{20}\\,\\text{o}$, $1\\,\\text{Gio} = 2^{30}\\,\\text{o}$.</div>` },

    { id: "s2", title: "II. Systèmes de numération (Binaire, Hexadécimal) & Complément à 2", type: "thm", mins: 25, html: `<p>Un entier naturel $N$ s'écrit de manière unique en base $b \\ge 2$ sous la forme $N = \\sum_{k=0}^{p-1} c_k\\,b^k$ avec $0 \\le c_k \\lt b$. Pour convertir de la base 10 vers la base $b$, on effectue des <b>divisions euclidiennes successives par $b$</b> et on lit les restes de bas en haut. Comme $16 = 2^4$, chaque chiffre <b>hexadécimal</b> (<code>0..9, A..F</code>) correspond exactement à un paquet de <b>4 bits</b>.</p>
<div class="callout thm"><b>Codage des entiers sur $n$ bits :</b>
<ul><li><b>Entier non signé :</b> représente les $2^n$ valeurs de $[0,\\; 2^n - 1]$ (sur 8 bits : $[0, 255]$).</li>
<li><b>Entier signé en complément à 2 :</b> représente $[-2^{n-1},\\; 2^{n-1}-1]$ (sur 8 bits : $[-128, 127]$). Le bit de poids fort $b_{n-1}$ indique le signe ($0$ : positif, $1$ : négatif) et sa valeur est : $$x = -b_{n-1}\\,2^{n-1} + \\sum_{k=0}^{n-2} b_k\\,2^k$$</li>
<li><b>Méthode rapide pour coder $-k$ ($k \\gt 0$) sur $n$ bits :</b> écrire $+k$ en binaire sur $n$ bits, <b>inverser tous les bits</b> (complément à 1), puis <b>ajouter 1</b> (équivaut à $2^n - k$).</li></ul></div>
<pre class="code-block"># Outils natifs Python (int est en précision arbitraire en Python !)
bin(42)          # '0b101010'
hex(42)          # '0x2a'
int('101010', 2) # 42
int('2A', 16)    # 42

# Complément à 2 sur n bits : entier signé x -&gt; chaîne binaire
def vers_comp2(x, n):
    assert -(1 &lt;&lt; (n - 1)) &lt;= x &lt; (1 &lt;&lt; (n - 1)), "Débordement (overflow)"
    val = x if x &gt;= 0 else (1 &lt;&lt; n) + x
    return format(val, f'0{n}b')</pre>
<div class="callout trap"><b>Dépassement de capacité (overflow) :</b> en complément à 2 sur 8 bits, $127 + 1$ donne $(1000\\,0000)_2 = -128$ ! En Python, les <code>int</code> ne débordent pas (taille dynamique), mais en <b>NumPy</b> (<code>np.uint8</code>, <code>np.int32</code>) le débordement modulo $2^n$ existe réellement !</div>` },

    { id: "s3", title: "III. Représentation des flottants (Norme IEEE 754) & erreurs numériques", type: "meth", mins: 25, html: `<p>Les réels sont approchés en machine par des <b>nombres à virgule flottante</b> normalisés selon la norme <b>IEEE 754</b>. En Python, le type <code>float</code> correspond à la <b>double précision (64 bits)</b> : 1 bit de signe $s$, 11 bits d'exposant biaisé $e$ (biais $d = 1023$) et 52 bits de mantisse fractionnaire $m \\in [0, 1[$.</p>
<div class="phys-diag-wrap">${window.INFO_META.SVGS.ieee754}</div>
<div class="callout thm"><b>Caractéristiques IEEE 754 (Simple 32 bits / Double 64 bits) :</b>
<ul><li><b>Simple précision (32 bits) :</b> $1$ bit signe, $8$ bits exposant (biais $127$), $23$ bits mantisse ($\\approx 7$ chiffres décimaux).</li>
<li><b>Double précision (64 bits) :</b> $x = (-1)^s (1 + m)\\,2^{e - 1023}$ pour $1 \\le e \\le 2046$. Précision machine : $\\varepsilon_{\\text{mach}} = 2^{-52} \\approx 2{,}22\\times 10^{-16}$ (plus petit $\\varepsilon \\gt 0$ tel que $1 + \\varepsilon \\neq 1$).</li>
<li><b>Cas spéciaux :</b> $e = 0$ code $\\pm 0$ (si $m=0$) et les nombres dénormalisés ; $e = 2047$ code $\\pm\\infty$ (si $m=0$) et <code>NaN</code> (<i>Not a Number</i>, ex. $0/0$, si $m \\neq 0$).</li></ul></div>
<div class="callout trap"><b>Les 4 pièges numériques majeurs à maîtriser au CNC :</b>
<ol><li><b>Nombres non dyadiques :</b> $0{,}1 = 1/10$ a une écriture binaire infinie périodique $(0{,}000110011\\dots)_2$ $\\implies$ <code>0.1 + 0.2 == 0.3</code> renvoie <code>False</code> ! Toujours comparer par <code>abs(a - b) &lt;= 1e-9</code>.</li>
<li><b>Non-associativité :</b> <code>(1e16 + 1.0) - 1e16</code> vaut <code>0.0</code> alors que <code>1e16 + (1.0 - 1e16)</code> vaut <code>1.0</code>.</li>
<li><b>Absorption :</b> additionner un très petit nombre à un très grand ($10^{16} + 1$) perd le petit nombre si le décalage d'exposant dépasse 52 bits.</li>
<li><b>Annulation catastrophique :</b> soustraire deux flottants presque égaux détruit la quasi-totalité des chiffres significatifs.</li></ol></div>` }
  ],
  colles: [
    { q: "Quels sont les deux avantages décisifs du codage en complément à 2 par rapport au codage « signe + valeur absolue » ?", a: "1) Le nombre $0$ possède une <b>représentation unique</b> $(00\\dots0)_2$ (alors que signe+valeur absolue possède $+0$ et $-0$). 2) L'addition et la soustraction d'entiers signés ou non signés utilisent <b>exactement le même circuit additionneur binaire</b> modulo $2^n$." },
    { q: "Pourquoi l'expression <code>0.1 + 0.2 == 0.3</code> renvoie-t-elle <code>False</code> en Python ?", a: "Un réel $p/q$ irréductible n'a une écriture binaire finie que si $q$ est une puissance de $2$ (nombre dyadique). Or $1/10 = 1/(2\\times 5)$ possède un facteur premier $5$ : son développement binaire est infini périodique et doit être arrondi au 53<sup>e</sup> bit de mantisse, produisant <code>0.30000000000000004</code>." },
    { q: "Quelle est la différence entre l'erreur d'absorption et l'annulation catastrophique ?", a: "L'<b>absorption</b> survient lors de la somme $A + b$ avec $|b| \\ll |A|$ (quand $|b/A| \\lt 2^{-53}$, $b$ disparaît totalement dans l'alignement des exposants). L'<b>annulation catastrophique</b> survient lors de la différence $a - b$ de deux nombres très proches ($a \\approx b$) : les bits de poids fort exacts s'annulent et seules subsistent les erreurs d'arrondi de poids faible." }
  ],
  tds: [
    { id: "e1", lvl: 1, src: "CPGE Maroc MPSI · TD1", mins: 15, title: "Conversions de base et codage en complément à 2",
      statement: "1) Convertir $213_{10}$ en binaire et en hexadécimal à la main. 2) Coder $-54$ en complément à 2 sur 8 bits, puis décoder $(1011\\,0101)_2$ (signé sur 8 bits). 3) Écrire une fonction Python <code>dec_vers_base(n, b)</code> qui convertit un entier $n \\ge 0$ dans une base $2 \\le b \\le 16$ sans utiliser <code>bin</code> ni <code>hex</code>.",
      hints: ["1) Diviser successivement par 2 ou par 16, puis regrouper les bits par 4.", "2) Pour $-54$ : coder $+54$, inverser les 8 bits, ajouter $1$.", "3) Traiter le cas particulier $n = 0$ avant la boucle <code>while n &gt; 0</code>."],
      solution: `<p>1) $213 = 128 + 64 + 16 + 4 + 1 = (1101\\,0101)_2$. En regroupant par paquets de 4 bits : $1101_2 = 13 = \\text{D}_{16}$ et $0101_2 = 5_{16}$, donc $213_{10} = \\text{(D5)}_{16}$.<br/>
2) $+54 = 32 + 16 + 4 + 2 = (0011\\,0110)_2$ $\\xrightarrow{\\text{inversion}}$ $(1100\\,1001)_2$ $\\xrightarrow{+1}$ <b>$(1100\\,1010)_2$</b>. Vérification : $-128 + 64 + 8 + 2 = -54$.<br/>
Pour $(1011\\,0101)_2$ signé : $-128 + 32 + 16 + 4 + 1 = -75$.</p>
<pre class="code-block">def dec_vers_base(n, b):
    """Convertit un entier naturel n en base b (2 &lt;= b &lt;= 16)."""
    assert n &gt;= 0 and 2 &lt;= b &lt;= 16
    if n == 0:
        return "0"
    chiffres = "0123456789ABCDEF"
    res = []
    while n &gt; 0:
        res.append(chiffres[n % b])
        n //= b
    res.reverse()
    return "".join(res)</pre>`,
      tip: "Toujours penser au cas limite <code>n == 0</code> dans les algorithmes de conversion par divisions successives, sinon la boucle <code>while n &gt; 0</code> renvoie la chaîne vide !",
      result: "213_{10} = (\\text{D5})_{16} \\quad ; \\quad -54 = (1100\\,1010)_2 \\quad ; \\quad (1011\\,0101)_2 = -75" },

    { id: "e2", lvl: 2, src: "CPGE Maroc MPSI · IEEE 754", mins: 20, title: "Encodage IEEE 754 simple précision et partie fractionnaire binaire",
      statement: "1) Déterminer la représentation exacte de $x = -13{,}625$ en norme IEEE 754 simple précision (32 bits : 1 bit signe, 8 bits exposant biais $127$, 23 bits mantisse). 2) Écrire une fonction Python <code>frac_binaire(x, k)</code> qui calcule les $k$ premiers bits après la virgule d'un réel $x \\in [0, 1[$ par multiplications successives par 2.",
      hints: ["1) $13 = 1101_2$ et $0{,}625 = 1/2 + 1/8 = (0{,}101)_2$. Normaliser sous la forme $-1{,\\dots} \\times 2^p$.", "2) À chaque étape, si $2x \\ge 1$ le bit vaut 1 et on remplace $x$ par $2x - 1$, sinon le bit vaut 0 et $x \\leftarrow 2x$."],
      solution: `<p>1) Signe négatif $\\implies s = 1$. Partie entière : $13 = (1101)_2$. Partie fractionnaire : $0{,}625\\times 2 = 1{,}25$ (bit $1$), $0{,}25\\times 2 = 0{,}5$ (bit $0$), $0{,}5\\times 2 = 1{,}0$ (bit $1$) $\\implies 0{,}625 = (0{,}101)_2$.<br/>
Donc $13{,}625 = (1101{,}101)_2 = 1{,}101101_2 \\times 2^3$.<br/>
Exposant décalé : $e = 3 + 127 = 130 = (1000\\,0010)_2$. Mantisse (23 bits) : $10110100000000000000000$.<br/>
Mot de 32 bits : <code>1 10000010 10110100000000000000000</code> soit <code>0xC15A0000</code>.</p>
<pre class="code-block">def frac_binaire(x, k):
    """Renvoie les k premiers bits après la virgule de x in [0, 1[."""
    assert 0 &lt;= x &lt; 1 and k &gt;= 0
    bits = []
    for _ in range(k):
        x *= 2
        if x &gt;= 1.0:
            bits.append('1')
            x -= 1.0
        else:
            bits.append('0')
    return "0." + "".join(bits)</pre>`,
      tip: "En simple précision (biais 127) comme en double précision (biais 1023), le bit <code>1</code> devant la virgule est <b>implicite</b> et n'est pas stocké dans la mantisse !",
      result: "-13{,}625 = \\texttt{1 10000010 10110100\\dots0}_2 = \\texttt{0xC15A0000}" },

    { id: "e3", lvl: 3, src: "Classique CNC · Stabilité numérique", mins: 22, title: "Précision machine et résolution stable de ax² + bx + c = 0",
      statement: "1) Écrire une fonction <code>epsilon_machine()</code> qui détermine expérimentalement $\\varepsilon_{\\text{mach}}$ (le plus petit $2^{-k}$ tel que $1 + 2^{-k} \\neq 1$). 2) Pour $x^2 - 10^8 x + 1 = 0$, expliquer pourquoi la formule usuelle $x_1 = \\frac{-b - \\sqrt{\\Delta}}{2a}$ échoue numériquement, puis écrire <code>racines_stables(a, b, c)</code> évitant toute annulation catastrophique (pour $\\Delta \\ge 0$, $a \\neq 0$).",
      hints: ["1) Partir de <code>eps = 1.0</code> et diviser par 2 tant que <code>1.0 + eps / 2.0 != 1.0</code>.", "2) Calculer d'abord la racine de <b>plus grand module</b> en additionnant deux termes de même signe, puis utiliser la relation de Viète $x_1 x_2 = c / a$ !"],
      solution: `<p>Pour $x^2 - 10^8 x + 1 = 0$, $\\sqrt{\\Delta} = \\sqrt{10^{16} - 4} \\approx 10^8$ : dans $10^8 - \\sqrt{\\Delta}$, les 16 chiffres significatifs s'annulent et la petite racine est complètement fausse (erreur relative $\\sim 100\\%$). En calculant d'abord la grande racine $x_{\\text{grand}} = \\frac{-b - \\operatorname{signe}(b)\\sqrt{\\Delta}}{2a}$ (somme de deux termes de même signe, zéro annulation), on obtient l'autre racine avec 16 chiffres exacts par $x_{\\text{petit}} = \\frac{c}{a\\,x_{\\text{grand}}}$.</p>
<pre class="code-block">import math

def epsilon_machine():
    """Détermine la précision machine eps = 2^(-52) pour les float."""
    eps = 1.0
    while 1.0 + eps / 2.0 != 1.0:
        eps /= 2.0
    return eps

def racines_stables(a, b, c):
    """Renvoie (x1, x2) réelles de a*x^2 + b*x + c = 0 sans annulation."""
    assert a != 0
    delta = b * b - 4 * a * c
    assert delta &gt;= 0, "Pas de racine réelle"
    if b == 0:
        r = math.sqrt(-c / a)
        return (-r, r)
    s = 1.0 if b &gt; 0 else -1.0
    # Somme de deux termes de même signe : aucune annulation !
    x_grand = (-b - s * math.sqrt(delta)) / (2.0 * a)
    x_petit = c / (a * x_grand)
    return (x_petit, x_grand)</pre>`,
      tip: "En calcul scientifique (CNC), ne jamais soustraire deux quantités presque égales : utiliser les relations coefficients-racines ou la multiplication par la quantité conjuguée !",
      result: "\\varepsilon_{\\text{mach}} = 2^{-52} \\approx 2{,}22\\times 10^{-16} \\quad ; \\quad x_{\\text{petit}} = \\frac{c}{a\\,x_{\\text{grand}}}" }
  ]
},

"i1-2": {
  formula: "a = b\\,(a \\mathbin{//} b) + (a \\mathbin{\\%} b) \\quad (0 \\le a \\mathbin{\\%} b \\lt b) \\quad ; \\quad A \\;\\texttt{and}\\; B \\;\\text{(évaluation paresseuse)}",
  sections: [
    { id: "s1", title: "I. Types scalaires, variables et opérateurs Python", type: "def", mins: 20, html: `<p>Python est un langage à <b>typage dynamique et fort</b> : une variable est une étiquette associée à un objet typé en mémoire (<code>int</code>, <code>float</code>, <code>bool</code>, <code>str</code>, <code>NoneType</code>). L'affectation multiple <code>a, b = b, a</code> permet d'échanger deux variables sans variable temporaire.</p>
<div class="callout def"><b>Opérateurs arithmétiques essentiels :</b>
<ul><li><code>/</code> : division réelle, renvoie <b>toujours un <code>float</code></b> (<code>4 / 2</code> vaut <code>2.0</code>).</li>
<li><code>//</code> et <code>%</code> : quotient entier $\\lfloor a/b \\rfloor$ et reste de la <b>division euclidienne</b>. Attention pour $a \\lt 0$ et $b \\gt 0$ : Python garantit $0 \\le a \\mathbin{\\%} b \\lt b$ (ainsi <code>-7 // 3 == -3</code> et <code>-7 % 3 == 2</code>).</li>
<li><code>**</code> : puissance, prioritaire sur le signe unaire (<code>-2 ** 2</code> vaut <code>-4</code>, alors que <code>(-2) ** 2</code> vaut <code>4</code> !).</li></ul></div>
<pre class="code-block"># Affectation simultanée (utile pour Fibonacci ou Euclide)
a, b = 15, 25
a, b = b, a % b         # a = 25, b = 15

# Conversion de types &amp; affichage formaté (f-string)
n = int("42")
x = float("3.14")
print(f"n = {n}, x = {x:.2f}")   # n = 42, x = 3.14</pre>` },

    { id: "s2", title: "II. Expressions booléennes, court-circuit & branchements", type: "thm", mins: 20, html: `<p>Les comparaisons (<code>==</code>, <code>!=</code>, <code>&lt;</code>, <code>&lt;=</code>, <code>&gt;</code>, <code>&gt;=</code>) peuvent être <b>chaînées</b> en Python : <code>0 &lt;= x &lt; 10</code> équivaut à <code>(0 &lt;= x) and (x &lt; 10)</code>. Les lois de De Morgan s'appliquent : <code>not (A and B)</code> $\\equiv$ <code>(not A) or (not B)</code> et <code>not (A or B)</code> $\\equiv$ <code>(not A) and (not B)</code>.</p>
<div class="callout thm"><b>Évaluation paresseuse (court-circuit) de <code>and</code> et <code>or</code> :</b>
<ul><li>Dans <code>A and B</code> : si <code>A</code> est <code>False</code>, Python <b>n'évalue jamais <code>B</code></b> et renvoie <code>False</code> immédiatement.</li>
<li>Dans <code>A or B</code> : si <code>A</code> est <code>True</code>, Python <b>n'évalue jamais <code>B</code></b> et renvoie <code>True</code> immédiatement.</li></ul>
<b>Règle d'or :</b> toujours placer la <b>condition de garde</b> à gauche ! Ex. <code>i &lt; len(L) and L[i] == x</code> (évite <code>IndexError</code>) et <code>x != 0 and y / x &gt; 1</code> (évite <code>ZeroDivisionError</code>).</div>
<pre class="code-block">if note &gt;= 16:
    mention = "Très Bien"
elif note &gt;= 14:
    mention = "Bien"
elif note &gt;= 12:
    mention = "Assez Bien"
else:
    mention = "Passable ou Insuffisant"</pre>` },

    { id: "s3", title: "III. Boucles for / while, spécifications & pièges courants", type: "meth", mins: 20, html: `<p>Une boucle <b><code>for</code></b> (boucle bornée) est utilisée quand le nombre d'itérations est connu à l'avance (parcours de <code>range(debut, fin, pas)</code> ou d'un itérable). Une boucle <b><code>while</code></b> (boucle conditionnelle) est utilisée lorsque l'arrêt dépend d'une condition dynamique (ex. convergence numérique, recherche d'un seuil).</p>
<div class="callout meth"><b>Spécification rigoureuse d'un algorithme :</b>
<ul><li><b>Préconditions :</b> hypothèses sur les données d'entrée (ex. $n \\in \\mathbb{N}^*$, liste triée).</li>
<li><b>Postconditions :</b> relation exacte vérifiée par le résultat en sortie.</li></ul>
<b>Rappel sur <code>range</code> :</b> <code>range(a, b, p)</code> génère $a, a+p, \\dots$ en s'arrêtant <b>strictement avant $b$</b> (pour décroître de $n$ à $1$ inclus : <code>range(n, 0, -1)</code>).</div>
<div class="callout trap"><b>Pièges classiques des débutants :</b>
<ul><li>Oublier d'incrémenter la variable de contrôle dans un <code>while</code> $\\implies$ <b>boucle infinie</b>.</li>
<li>Confondre affectation <code>=</code> et test d'égalité <code>==</code>.</li>
<li>Modifier la variable <code>i</code> d'une boucle <code>for i in range(n)</code> : elle est écrasée au tour suivant !</li>
<li>Utiliser <code>range(1, n)</code> au lieu de <code>range(1, n + 1)</code> quand on veut inclure $n$.</li></ul></div>` }
  ],
  colles: [
    { q: "Que valent <code>-7 // 3</code> et <code>-7 % 3</code> en Python ? Justifier par la définition mathématique.", a: "<code>-7 // 3</code> vaut <code>-3</code> et <code>-7 % 3</code> vaut <code>2</code>, car Python impose $a = b(a\\mathbin{//}b) + (a\\mathbin{\\%}b)$ avec $0 \\le a\\mathbin{\\%}b \\lt b$ lorsque $b \\gt 0$ : $-7 = 3\\times(-3) + 2$." },
    { q: "Pourquoi écrire <code>while L[i] != x and i &lt; len(L):</code> provoque-t-il une erreur alors que <code>while i &lt; len(L) and L[i] != x:</code> fonctionne ?", a: "Grâce à l'évaluation en <b>court-circuit</b> de <code>and</code>, dans la seconde version si <code>i == len(L)</code> le test <code>i &lt; len(L)</code> est faux et Python n'évalue pas <code>L[i]</code>. Dans la première version, Python tente d'accéder à <code>L[len(L)]</code> et lève <code>IndexError</code>." },
    { q: "Dans quels cas privilégier une boucle <code>while</code> plutôt qu'une boucle <code>for</code> ?", a: "On utilise <code>while</code> lorsque le nombre d'itérations n'est pas connu à l'avance (arrêt sur critère de précision $|x_{n+1}-x_n| \\lt \\varepsilon$, recherche jusqu'à trouver un élément, algorithme d'Euclide). Si le nombre de tours est connu, <code>for</code> est plus clair et garantit la terminaison." }
  ],
  tds: [
    { id: "e1", lvl: 1, src: "CPGE Maroc MPSI · TD2", mins: 12, title: "Année bissextile et seuil de divergence de la série harmonique",
      statement: "1) Écrire une expression booléenne (sans <code>if</code>) testant si une année <code>a</code> est bissextile (divisible par 4 et non par 100, ou divisible par 400). 2) Écrire une fonction <code>seuil_harmonique(A)</code> renvoyant le plus petit entier $N \\ge 1$ tel que $H_N = \\sum_{k=1}^{N} \\frac{1}{k} \\ge A$.",
      hints: ["1) Combiner <code>a % 4 == 0</code>, <code>a % 100 != 0</code> et <code>a % 400 == 0</code> avec <code>and</code> / <code>or</code>.", "2) Utiliser une boucle <code>while s &lt; A:</code> car $N$ est inconnu a priori ($N \\approx e^{A - \\gamma}$)."],
      solution: `<pre class="code-block">def est_bissextile(a):
    """Renvoie True ssi l'année a est bissextile."""
    return (a % 4 == 0 and a % 100 != 0) or (a % 400 == 0)

def seuil_harmonique(A):
    """Plus petit N &gt;= 1 tel que H_N = sum_{k=1}^N (1/k) &gt;= A."""
    s = 0.0
    n = 0
    while s &lt; A:
        n += 1
        s += 1.0 / n
    return n</pre>`,
      tip: "Inutile d'écrire <code>if cond: return True else: return False</code> : renvoyer directement <code>return cond</code> est la signature d'un code propre en CPGE !",
      result: "\\text{bissextile}(a) \\iff (4 \\mid a \\land 100 \\nmid a) \\lor (400 \\mid a)" },

    { id: "e2", lvl: 2, src: "Classique MPSI · Arithmétique", mins: 18, title: "PGCD d'Euclide et test de primalité en O(√n)",
      statement: "1) Écrire <code>pgcd(a, b)</code> par l'algorithme d'Euclide itératif (précondition : $a, b \\in \\mathbb{N}$ non tous deux nuls). 2) Écrire <code>est_premier(n)</code> en complexité $\\mathcal{O}(\\sqrt{n})$ sans utiliser <code>math.sqrt</code>. 3) En déduire <code>crible_eratosthene(N)</code> renvoyant la liste des nombres premiers $\\le N$.",
      hints: ["1) Utiliser l'affectation simultanée <code>a, b = b, a % b</code> tant que <code>b != 0</code>.", "2) Tester $d = 2$, puis les diviseurs impairs $d = 3, 5, 7, \\dots$ tant que $d \\times d \\le n$."],
      solution: `<pre class="code-block">def pgcd(a, b):
    """Algorithme d'Euclide itératif."""
    assert a &gt;= 0 and b &gt;= 0 and (a != 0 or b != 0)
    while b != 0:
        a, b = b, a % b
    return a

def est_premier(n):
    """Teste si n &gt;= 2 est premier en O(sqrt(n)) en arithmétique exacte."""
    if n &lt; 2:
        return False
    if n == 2:
        return True
    if n % 2 == 0:
        return False
    d = 3
    while d * d &lt;= n:
        if n % d == 0:
            return False
        d += 2
    return True

def crible_eratosthene(N):
    """Renvoie la liste des nombres premiers &lt;= N."""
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
      tip: "Écrire <code>d * d &lt;= n</code> en entiers exacts évite tout risque d'imprécision flottante lié à <code>int(math.sqrt(n))</code> pour les grands entiers !",
      result: "\\text{est\\_premier} : \\mathcal{O}(\\sqrt{n}) \\quad ; \\quad \\text{Crible} : \\mathcal{O}(N\\log\\log N)" },

    { id: "e3", lvl: 3, src: "Annales CNC · Algorithmes de base", mins: 20, title: "Suite de Syracuse et schéma de Horner pour l'évaluation polynomiale",
      statement: "1) La suite de Syracuse partant de $u_0 = n \\ge 1$ est définie par $u_{k+1} = u_k/2$ si $u_k$ pair, $3u_k + 1$ sinon. Écrire <code>syracuse(n)</code> renvoyant le couple <code>(temps_vol, altitude_max)</code> où <code>temps_vol</code> est le plus petit $k$ tel que $u_k = 1$. 2) Écrire <code>horner(P, x)</code> évaluant $P(x) = \\sum_{k=0}^{d} a_k x^k$ (où <code>P = [a0, a1, ..., ad]</code>) en exactement $d$ multiplications.",
      hints: ["1) Mettre à jour <code>alt = max(alt, u)</code> à chaque itération ; ne pas oublier que l'altitude maximale peut être $u_0 = n$ !", "2) Factoriser : $P(x) = a_0 + x(a_1 + x(a_2 + \\dots + x\\,a_d))$ et parcourir <code>P</code> de la fin vers le début."],
      solution: `<pre class="code-block">def syracuse(n):
    """Renvoie (temps_de_vol, altitude_max) de la suite de Syracuse."""
    assert n &gt;= 1
    u = n
    k = 0
    alt_max = n
    while u != 1:
        if u % 2 == 0:
            u = u // 2      # Division entière exacte (jamais / !)
        else:
            u = 3 * u + 1
        k += 1
        if u &gt; alt_max:
            alt_max = u
    return k, alt_max

def horner(P, x):
    """Évalue P(x) = sum_{k=0}^d P[k]*x^k en O(d) (d multiplications)."""
    res = 0
    for k in range(len(P) - 1, -1, -1):
        res = res * x + P[k]
    return res</pre>`,
      tip: "Dans <code>syracuse</code>, utiliser impérativement <code>u // 2</code> et jamais <code>u / 2</code> qui transformerait l'entier en <code>float</code> imprécis ! Le schéma de Horner ramène l'évaluation polynomiale de $\\mathcal{O}(d^2)$ (naïf) à $\\mathcal{O}(d)$.",
      result: "\\text{Horner : } d \\text{ multiplications et } d \\text{ additions } \\implies \\mathcal{O}(d)" }
  ]
},

"i1-3": {
  formula: "\\text{Résolution des noms (LEGB) : } \\text{Local} \\longrightarrow \\text{Enclosing} \\longrightarrow \\text{Global} \\longrightarrow \\text{Built-in}",
  sections: [
    { id: "s1", title: "I. Définition de fonctions, paramètres et valeur de retour", type: "def", mins: 20, html: `<p>Une <b>fonction</b> encapsule un sous-problème réutilisable et indépendant. Elle prend des <b>paramètres formels</b> et communique son résultat au programme appelant via <code>return</code> (qui interrompt immédiatement l'exécution de la fonction). En l'absence de <code>return</code>, Python renvoie implicitement <code>None</code>.</p>
<div class="callout def"><b>Fonction pure vs procédure (effet de bord) :</b>
<ul><li>Une <b>fonction pure</b> calcule son résultat uniquement à partir de ses arguments sans modifier de données extérieures.</li>
<li><code>print(x)</code> <b>affiche</b> à l'écran et renvoie <code>None</code> ; <code>return x</code> <b>transmet</b> la valeur à l'appelant pour être réutilisée dans un calcul.</li>
<li><b>Retour multiple :</b> <code>return q, r</code> renvoie en réalité un <code>tuple</code> <code>(q, r)</code> déballable par <code>q, r = div_eucl(17, 5)</code>.</li></ul></div>
<div class="callout trap"><b>Piège célèbre — Valeur par défaut mutable :</b><br/>
Les valeurs par défaut sont évaluées <b>une seule fois</b> lors du <code>def</code> ! Écrire <code>def ajout(x, L=[]):</code> partage la même liste entre tous les appels ! La bonne pratique consiste à utiliser <code>None</code> :
<pre class="code-block">def ajout(x, L=None):
    if L is None:
        L = []
    L.append(x)
    return L</pre></div>` },

    { id: "s2", title: "II. Portée des variables (règle LEGB) et passage d'arguments", type: "thm", mins: 20, html: `<p>Lorsqu'un identifiant est lu dans une fonction, Python le recherche successivement dans 4 espaces de noms selon la <b>règle LEGB</b> : <b>L</b>ocal (corps de la fonction) $\\rightarrow$ <b>E</b>nclosing (fonction englobante) $\\rightarrow$ <b>G</b>lobal (script/module) $\\rightarrow$ <b>B</b>uilt-in (fonctions natives <code>len</code>, <code>abs</code>, <code>sum</code>…).</p>
<div class="callout thm"><b>Règle d'affectation &amp; <code>UnboundLocalError</code> :</b><br/>
Toute variable à laquelle on <b>affecte</b> une valeur (<code>x = ...</code> ou <code>x += 1</code>) dans le corps d'une fonction est considérée comme <b>locale</b> dès la compilation ! Tenter de lire une variable globale avant de la réaffecter localement lève <code>UnboundLocalError</code>. En programmation propre (et au CNC), on <b>proscrit <code>global</code></b> et on passe toutes les données en paramètres.</div>
<pre class="code-block">def f(a, L):
    a = a + 10      # Réaffectation locale : l'entier externe n'est PAS modifié
    L.append(99)    # Mutation en place : la liste externe EST modifiée !
    L = [0, 0]      # Réaffectation locale : rompt le lien sans écraser l'externe

x = 5
tab = [1, 2]
f(x, tab)
# Ici x == 5 (inchangé) et tab == [1, 2, 99] !</pre>` },

    { id: "s3", title: "III. Modularité, docstrings, assertions et tests unitaires", type: "meth", mins: 20, html: `<p>Décomposer un problème complexe en fonctions courtes, claires et spécialisées facilite la preuve, le débogage et la maintenance. On importe les bibliothèques standard (<code>math</code>, <code>random</code>) ou ses propres modules avec <code>import math</code> ou <code>from math import sqrt, pi</code> (éviter <code>from math import *</code> qui pollue l'espace de noms).</p>
<div class="callout meth"><b>Programmation défensive : Docstrings &amp; <code>assert</code> :</b>
<ul><li><b>Docstring :</b> chaîne triple guillemets <code>"""..."""</code> en première ligne de la fonction décrivant préconditions, rôle et valeur retournée.</li>
<li><b>Assertion :</b> <code>assert condition, "message d'erreur"</code> vérifie une précondition ou un invariant et lève <code>AssertionError</code> si la condition est fausse.</li>
<li><b>Jeu de tests :</b> tester les <b>cas nominaux</b> ET les <b>cas limites</b> ($n=0$, $n=1$, liste vide, valeurs négatives).</li></ul></div>
<pre class="code-block">def factorielle(n):
    """Calcule n! pour tout entier n &gt;= 0."""
    assert isinstance(n, int) and n &gt;= 0, "n doit être un entier naturel"
    p = 1
    for k in range(2, n + 1):
        p *= k
    return p

# Tests unitaires automatisés
assert factorielle(0) == 1
assert factorielle(1) == 1
assert factorielle(5) == 120</pre>` }
  ],
  colles: [
    { q: "Quelle est la différence fondamentale entre <code>print(res)</code> et <code>return res</code> dans une fonction Python ?", a: "<code>print(res)</code> affiche simplement une représentation textuelle sur la sortie standard et laisse la fonction renvoyer <code>None</code> (résultat inutilisable dans un calcul). <code>return res</code> termine l'exécution de la fonction et transmet l'objet <code>res</code> à l'appelant." },
    { q: "Pourquoi le code <code>x = 10</code> suivi de <code>def f(): x = x + 1</code> lève-t-il une erreur <code>UnboundLocalError</code> à l'appel <code>f()</code> ?", a: "Parce que la présence de l'affectation <code>x = ...</code> dans le corps de <code>f</code> déclare <code>x</code> comme variable <b>locale</b> sur toute la fonction. Lors de l'évaluation du membre droit <code>x + 1</code>, la variable locale <code>x</code> n'a encore reçu aucune valeur." },
    { q: "Une fonction reçoit une liste <code>L</code> en argument. Quelle différence y a-t-il entre <code>L.append(0)</code> et <code>L = L + [0]</code> dans le corps de la fonction ?", a: "<code>L.append(0)</code> <b>mute en place</b> la liste passée en argument (effet de bord visible à l'extérieur). En revanche, <code>L = L + [0]</code> crée une <b>nouvelle liste</b> et réaffecte la variable locale <code>L</code> : la liste de l'appelant n'est pas modifiée." }
  ],
  tds: [
    { id: "e1", lvl: 1, src: "CPGE Maroc MPSI · TD3", mins: 14, title: "Trace d'exécution, portée LEGB et piège du défaut mutable",
      statement: "1) Prédire sans ordinateur la sortie exacte de chacun des extraits suivants : (a) <code>x = 1; def g(x): x += 5; return x; print(g(x), x)</code> ; (b) <code>def h(v, acc=[]): acc.append(v); return acc; print(h(1), h(2))</code>. 2) Corriger <code>h</code> pour que chaque appel sans second argument crée une nouvelle liste.",
      hints: ["1a) Le paramètre <code>x</code> de <code>g</code> masque le <code>x</code> global.", "1b) La liste par défaut <code>acc=[]</code> est créée une seule fois lors du <code>def</code> !"],
      solution: `<p>1a) <code>g(x)</code> crée un paramètre local initialisé à 1, le porte à 6 et renvoie <code>6</code> ; le <code>x</code> global reste <code>1</code>. Sortie : <b><code>6 1</code></b>.<br/>
1b) Premier appel : <code>acc</code> devient <code>[1]</code>. Deuxième appel : on réutilise la <b>même liste</b> <code>acc</code> qui devient <code>[1, 2]</code> ! Comme <code>print</code> évalue <code>h(1)</code> puis <code>h(2)</code> qui renvoient tous deux une référence au même objet liste (maintenant <code>[1, 2]</code>), Python affiche <b><code>[1, 2] [1, 2]</code></b> !</p>
<pre class="code-block">def h_corrige(v, acc=None):
    """Ajoute v à acc (crée une liste vide par défaut)."""
    if acc is None:
        acc = []
    acc.append(v)
    return acc

assert h_corrige(1) == [1]
assert h_corrige(2) == [2]</pre>`,
      tip: "Le fait que <code>print(h(1), h(2))</code> affiche <code>[1, 2] [1, 2]</code> (et non <code>[1] [1, 2]</code>) vient de ce que les deux arguments de <code>print</code> pointent vers la <b>même liste mutée</b> avant l'affichage !",
      result: "\\text{(a) } 6\\;\\;1 \\quad ; \\quad \\text{(b) } [1, 2]\\;\\;[1, 2] \\;\\;\\text{(aliasing du défaut mutable)}" },

    { id: "e2", lvl: 2, src: "CPGE Maroc MPSI · Modularité", mins: 18, title: "Module d'arithmétique spécifié : décomposition et indicatrice d'Euler",
      statement: "Concevoir de manière modulaire (avec docstrings, assertions et tests unitaires) : 1) <code>decomp_premiers(n)</code> renvoyant la liste des couples <code>(p, alpha)</code> tels que $n = \\prod p^\\alpha$ pour $n \\ge 2$ ; 2) <code>phi_euler(n)</code> calculant l'indicatrice d'Euler $\\varphi(n) = n\\prod_{p \\mid n}\\left(1 - \\frac{1}{p}\\right)$ en réutilisant la première fonction.",
      hints: ["1) Diviser $n$ par chaque candidat $d$ tant que $d^2 \\le n$ ; si après la boucle $n \\gt 1$, le reste $n$ est un dernier facteur premier d'exposant 1 !", "2) Pour éviter tout flottant, remarquer que $\\varphi(n) = \\prod p^{\\alpha - 1}(p - 1)$."],
      solution: `<pre class="code-block">def decomp_premiers(n):
    """Renvoie la liste [(p, alpha), ...] de la décomposition de n &gt;= 2."""
    assert isinstance(n, int) and n &gt;= 2
    facteurs = []
    d = 2
    while d * d &lt;= n:
        if n % d == 0:
            alpha = 0
            while n % d == 0:
                n //= d
                alpha += 1
            facteurs.append((d, alpha))
        d += 1 if d == 2 else 2
    if n &gt; 1:
        facteurs.append((n, 1))
    return facteurs

def phi_euler(n):
    """Calcule l'indicatrice d'Euler phi(n) en arithmétique entière exacte."""
    assert isinstance(n, int) and n &gt;= 1
    if n == 1:
        return 1
    res = 1
    for p, alpha in decomp_premiers(n):
        res *= (p ** (alpha - 1)) * (p - 1)
    return res

assert decomp_premiers(360) == [(2, 3), (3, 2), (5, 1)]
assert phi_euler(12) == 4 and phi_euler(13) == 12</pre>`,
      tip: "Toujours préférer la formule entière <code>(p ** (alpha - 1)) * (p - 1)</code> à <code>n * (1 - 1/p)</code> qui introduirait des erreurs flottantes pour les grands entiers !",
      result: "\\varphi(n) = \\prod_{p^\\alpha \\parallel n} p^{\\alpha - 1}(p - 1) \\quad (\\text{calcul exact en } \\mathcal{O}(\\sqrt{n}))" },

    { id: "e3", lvl: 3, src: "Classique CNC · Simulation modulaire", mins: 22, title: "Estimation de π par méthode de Monte-Carlo et erreur statistique",
      statement: "On tire $N$ points aléatoires uniformes $(x, y) \\in [0, 1]^2$. 1) Écrire une fonction pure <code>dans_disque(x, y)</code> testant $x^2 + y^2 \\le 1$. 2) Écrire <code>estimer_pi(N)</code> estimant $\\pi$ par la proportion de points dans le quart de disque unité. 3) Écrire <code>etude_erreur(puissances)</code> renvoyant l'erreur $|\\hat{\\pi}_N - \\pi|$ pour $N = 10^k$ et commenter sa vitesse de décroissance.",
      hints: ["1) Utiliser <code>random.random()</code> qui tire uniformément dans $[0, 1[$.", "2) L'aire du quart de disque unité vaut $\\pi / 4$, donc $\\hat{\\pi}_N = 4 \\times \\text{compteur} / N$.", "3) Par l'inégalité de Bienaymé-Tchebychev / TCL, l'erreur décroît lentement en $\\mathcal{O}(1/\\sqrt{N})$."],
      solution: `<pre class="code-block">import random
import math

def dans_disque(x, y):
    """Teste si (x, y) appartient au disque unité."""
    return x * x + y * y &lt;= 1.0

def estimer_pi(N):
    """Estime pi par méthode de Monte-Carlo avec N tirages."""
    assert isinstance(N, int) and N &gt;= 1
    dedans = 0
    for _ in range(N):
        if dans_disque(random.random(), random.random()):
            dedans += 1
    return 4.0 * dedans / N

def etude_erreur(exposants):
    """Renvoie [(10^k, estimation, erreur_abs), ...]."""
    resultats = []
    for k in exposants:
        N = 10 ** k
        est = estimer_pi(N)
        resultats.append((N, est, abs(est - math.pi)))
    return resultats</pre>
<p><b>Analyse :</b> si $X_i \\sim \\mathcal{B}(\\pi/4)$, l'écart-type de $\\hat{\\pi}_N = 4\\bar{X}_N$ vaut $\\sigma_N = \\sqrt{\\frac{\\pi(4-\\pi)}{N}} \\approx \\frac{1{,}64}{\\sqrt{N}}$ : il faut multiplier $N$ par <b>100</b> pour gagner <b>1 seule décimale</b> !</p>`,
      tip: "La méthode de Monte-Carlo converge lentement en $\\mathcal{O}(1/\\sqrt{N})$ en dimension 1–2, mais son avantage majeur (à mentionner en colle) est que sa vitesse reste en $\\mathcal{O}(1/\\sqrt{N})$ quelle que soit la dimension $d$ !",
      result: "\\hat{\\pi}_N = 4\\,\\frac{S_N}{N} \\quad ; \\quad \\text{Erreur typique} = \\mathcal{O}\\!\\left(\\frac{1}{\\sqrt{N}}\\right)" }
  ]
},

"i1-4": {
  formula: "f(n) = \\mathcal{O}(g(n)) \\iff \\exists C \\gt 0,\\; \\exists n_0 \\in \\mathbb{N},\\; \\forall n \\ge n_0,\\; |f(n)| \\le C\\,g(n)",
  sections: [
    { id: "s1", title: "I. Preuve de terminaison (Variant) & Preuve de correction (Invariant)", type: "def", mins: 25, html: `<p>Tester un programme sur quelques exemples ne prouve jamais qu'il est juste pour toutes les entrées. En CPGE, la preuve rigoureuse d'un algorithme itératif comporte <b>deux volets indissociables</b> : la <b>terminaison</b> et la <b>correction partielle</b> (l'ensemble forme la <b>correction totale</b>).</p>
<div class="callout def"><b>1. Terminaison par variant de boucle :</b><br/>
Un <b>variant de boucle</b> est une expression entière $v$ dépendant des variables de la boucle telle que :
<ol><li>$v \\in \\mathbb{N}$ (entier positif ou nul) à chaque entrée dans la boucle ;</li>
<li>$v$ <b>décroît strictement</b> à chaque itération ($v_{k+1} \\le v_k - 1$).</li></ol>
Comme toute suite strictement décroissante d'entiers naturels est finie, la boucle <b>termine nécessairement</b> (en au plus $v_0$ tours).</div>
<div class="callout thm"><b>2. Correction par invariant de boucle :</b><br/>
Un <b>invariant de boucle</b> est une propriété $\\mathcal{I}$ dépendant des variables telle que :
<ol><li><b>Initialisation :</b> $\\mathcal{I}$ est vraie juste avant d'entrer dans la boucle ;</li>
<li><b>Conservation (Hérédité) :</b> si $\\mathcal{I}$ et la condition de boucle sont vraies au début d'un tour, alors $\\mathcal{I}$ reste vraie à la fin du tour ;</li>
<li><b>Conclusion :</b> à la sortie de la boucle, la conjonction « $\\mathcal{I}$ vraie <b>ET</b> condition de boucle fausse » implique la postcondition voulue !</li></ol></div>` },

    { id: "s2", title: "II. Analyse de complexité temporelle et spatiale (notation O)", type: "thm", mins: 25, html: `<p>La <b>complexité temporelle</b> $T(n)$ mesure le nombre d'<b>opérations élémentaires</b> (affectation, calcul arithmétique, comparaison, accès <code>T[i]</code>) en fonction de la taille $n$ des données ; la <b>complexité spatiale</b> mesure la mémoire auxiliaire utilisée. On distingue le <b>pire cas</b> (garantie maximale, toujours privilégié par défaut), le <b>meilleur cas</b> et le <b>cas moyen</b>.</p>
<div class="callout thm"><b>Hiérarchie des classes de complexité :</b><br/>
$$\\mathcal{O}(1) \\ll \\mathcal{O}(\\log n) \\ll \\mathcal{O}(\\sqrt{n}) \\ll \\mathcal{O}(n) \\ll \\mathcal{O}(n\\log n) \\ll \\mathcal{O}(n^2) \\ll \\mathcal{O}(n^3) \\ll \\mathcal{O}(2^n) \\ll \\mathcal{O}(n!)$$
<ul><li><b>Séquence de deux blocs :</b> $\\mathcal{O}(f(n)) + \\mathcal{O}(g(n)) = \\mathcal{O}(\\max(f(n), g(n)))$.</li>
<li><b>Boucles imbriquées indépendantes :</b> on multiplie les coûts. Pour une boucle triangulaire (<code>for i in range(n): for j in range(i, n):</code>), le nombre d'itérations vaut $\\sum_{i=0}^{n-1}(n-i) = \\frac{n(n+1)}{2} = \\mathcal{O}(n^2)$ !</li>
<li><b>Boucle géométrique :</b> si une variable est divisée ou multipliée par $2$ à chaque tour jusqu'à $n$, il y a $\\lfloor\\log_2 n\\rfloor + 1 = \\mathcal{O}(\\log n)$ tours.</li></ul></div>` },

    { id: "s3", title: "III. Méthode concours CNC : preuve rédigée & coûts cachés Python", type: "meth", mins: 20, html: `<p>Exemple modèle de preuve sur la recherche du maximum d'une liste non vide <code>L</code> de longueur $n \\ge 1$ :</p>
<pre class="code-block">def maximum(L):
    assert len(L) &gt; 0
    m = L[0]
    for i in range(1, len(L)):
        if L[i] &gt; m:
            m = L[i]
    return m</pre>
<div class="callout demo"><b>Preuve rédigée type concours :</b>
<ul><li><b>Terminaison :</b> boucle <code>for</code> sur l'ensemble fini <code>range(1, n)</code> ($n - 1$ tours).</li>
<li><b>Invariant $\\mathcal{I}_k$ :</b> après $k$ itérations ($0 \\le k \\le n-1$), <code>m</code> vaut $\\max(L[0..k])$. <i>Init ($k=0$) :</i> <code>m = L[0] = max(L[0..0])</code>. <i>Hérédité :</i> à l'itération $i = k+1$, <code>m</code> devient $\\max(m, L[k+1]) = \\max(\\max(L[0..k]), L[k+1]) = \\max(L[0..k+1])$. <i>Conclusion ($k=n-1$) :</i> <code>m = max(L[0..n-1])</code>.</li>
<li><b>Complexité :</b> $n - 1$ comparaisons $\\implies \\mathcal{O}(n)$ en temps, $\\mathcal{O}(1)$ en espace.</li></ul></div>
<div class="callout trap"><b>Piège fatal des coûts cachés en Python :</b> une ligne unique peut coûter $\\mathcal{O}(n)$ ! Dans une boucle de $n$ tours, écrire <code>x in L</code>, <code>L.pop(0)</code>, <code>L.insert(0, x)</code>, <code>L[a:b]</code> ou <code>s = s + c</code> transforme un algorithme $\\mathcal{O}(n)$ en $\\mathcal{O}(n^2)$ !</div>` }
  ],
  colles: [
    { q: "Pourquoi un variant de boucle doit-il être à valeurs dans $\\mathbb{N}$ (et pas simplement dans $\\mathbb{R}_+$ ou $\\mathbb{Z}$) ?", a: "Dans $\\mathbb{Z}$, la suite $-1, -2, -3, \\dots$ est strictement décroissante mais infinie. Dans $\\mathbb{R}_+$, la suite $1/2^k$ est strictement décroissante et positive mais infinie. Seul $\\mathbb{N}$ est <b>bien ordonné</b> : toute suite strictement décroissante d'entiers naturels est nécessairement finie." },
    { q: "Quelle est la complexité de la boucle <code>k = 1; while k &lt; n: k *= 2</code> ?", a: "À l'itération $j$, $k = 2^j$. La boucle s'arrête dès que $2^j \\ge n$, soit $j = \\lceil \\log_2 n \\rceil$ itérations : complexité temporelle <b>$\\mathcal{O}(\\log n)$</b>." },
    { q: "Quelle est la différence entre $\\mathcal{O}(f)$ et $\\Theta(f)$ ?", a: "$T(n) = \\mathcal{O}(f(n))$ signifie une <b>borne supérieure</b> asymptotique ($T(n) \\le C\\,f(n)$) ; $T(n) = \\Theta(f(n))$ signifie un <b>encadrement exact</b> ($c\\,f(n) \\le T(n) \\le C\\,f(n)$), c'est-à-dire le même ordre de grandeur." }
  ],
  tds: [
    { id: "e1", lvl: 1, src: "CPGE Maroc MPSI · Preuves", mins: 16, title: "Preuve complète (variant & invariant) de la division euclidienne",
      statement: "Soient $a \\in \\mathbb{N}$ et $b \\in \\mathbb{N}^*$. On considère l'algorithme : <code>q, r = 0, a; while r &gt;= b: r -= b; q += 1</code>. 1) Prouver la terminaison par un variant. 2) Prouver la correction par un invariant. 3) Donner sa complexité en fonction de $a$ et $b$ : est-il efficace pour $a = 10^{12}, b = 3$ ?",
      hints: ["1) Le variant est $r \\in \\mathbb{N}$ car $b \\ge 1 \\implies r - b \\le r - 1$.", "2) L'invariant est la relation $a = b\\,q + r$ accompagnée de $r \\ge 0$ !"],
      solution: `<pre class="code-block">def div_eucl_lente(a, b):
    """Division euclidienne par soustractions successives (a &gt;= 0, b &gt;= 1)."""
    assert a &gt;= 0 and b &gt;= 1
    q, r = 0, a
    while r &gt;= b:
        r -= b
        q += 1
    return q, r</pre>
<p><b>1) Terminaison :</b> $v = r$ est un entier qui reste $\\ge 0$ (car on n'entre dans la boucle que si $r \\ge b \\ge 1$, donc après soustraction $r' = r - b \\ge 0$) et décroît strictement ($r' = r - b \\le r - 1$). La boucle termine.<br/>
<b>2) Correction :</b> Invariant $\\mathcal{I} : (a = bq + r) \\land (r \\ge 0)$. <i>Initialisation :</i> $bq + r = 0 + a = a$ et $r = a \\ge 0$. <i>Conservation :</i> si $a = bq + r$ et $r \\ge b$, alors $b(q+1) + (r-b) = bq + r = a$ et $r - b \\ge 0$. <i>Conclusion :</i> à la sortie, $\\mathcal{I}$ est vraie et $r \\lt b$, donc $a = bq + r$ avec $0 \\le r \\lt b$, ce qui caractérise le couple quotient/reste.<br/>
<b>3) Complexité :</b> exactement $\\lfloor a/b \\rfloor = \\mathcal{O}(a/b)$ itérations — totalement inefficace si $a = 10^{12}, b = 3$ ($3\\times 10^{11}$ tours !).</p>`,
      tip: "Ne jamais oublier la condition $r \\ge 0$ dans l'invariant : sans elle, à la sortie on aurait seulement $r \\lt b$, ce qui ne garantit pas $0 \\le r \\lt b$ !",
      result: "\\text{Variant : } r \\in \\mathbb{N} \\quad ; \\quad \\text{Invariant : } a = bq + r \\land r \\ge 0 \\quad ; \\quad \\mathcal{O}(a/b)" },

    { id: "e2", lvl: 2, src: "CPGE Maroc MPSI · Analyse fine", mins: 18, title: "Détermination de complexités de boucles imbriquées et pièges Python",
      statement: "Déterminer la complexité temporelle pire cas en fonction de $n$ des 4 fragments suivants :<br/>(A) <code>for i in range(n): for j in range(i): s += 1</code><br/>(B) <code>for i in range(1, n + 1): j = 1; while j &lt; n: j *= 2</code><br/>(C) <code>for i in range(n): L.insert(0, i)</code><br/>(D) <code>k = 1; while k &lt; n: for i in range(k): s += 1; k *= 2</code>",
      hints: ["(B) Boucle externe en $n$, boucle interne logarithmique.", "(C) Attention au coût de <code>insert(0, i)</code> sur une liste de taille $i$ !", "(D) Somme géométrique $1 + 2 + 4 + \\dots + 2^p$ !"],
      solution: `<ul><li><b>(A)</b> $\\sum_{i=0}^{n-1} i = \\frac{n(n-1)}{2} = \\mathbf{\\mathcal{O}(n^2)}$.</li>
<li><b>(B)</b> Pour chaque $i \\in [1, n]$, la boucle <code>while</code> fait $\\lceil \\log_2 n \\rceil$ tours $\\implies \\mathbf{\\mathcal{O}(n\\log n)}$.</li>
<li><b>(C)</b> À l'étape $i$, <code>L</code> contient $i$ éléments et <code>L.insert(0, i)</code> les décale tous d'une case : coût $\\sum_{i=0}^{n-1} (i + 1) = \\mathbf{\\mathcal{O}(n^2)}$ (alors que <code>append</code> + <code>reverse</code> serait $\\mathcal{O}(n)$ !).</li>
<li><b>(D)</b> La boucle interne s'exécute pour $k = 1, 2, 4, \\dots, 2^p$ avec $2^p \\lt n \\le 2^{p+1}$. Le coût total vaut $\\sum_{j=0}^{p} 2^j = 2^{p+1} - 1 \\lt 2n \\implies \\mathbf{\\mathcal{O}(n)}$ (piège classique : ce n'est PAS $\\mathcal{O}(n\\log n)$ !).</li></ul>
<pre class="code-block"># Correction de (C) en O(n) au lieu de O(n^2) :
L = []
for i in range(n):
    L.append(i)   # O(1) amorti
L.reverse()       # O(n) une seule fois</pre>`,
      tip: "Le cas (D) tombe très souvent en colle : la somme géométrique $\\sum_{j=0}^{\\log_2 n} 2^j$ est dominée par son dernier terme $\\mathcal{O}(n)$, et non par $\\mathcal{O}(n\\log n)$ !",
      result: "\\text{(A) } \\mathcal{O}(n^2) \\;•\\; \\text{(B) } \\mathcal{O}(n\\log n) \\;•\\; \\text{(C) } \\mathcal{O}(n^2) \\;•\\; \\text{(D) } \\mathcal{O}(n)" },

    { id: "e3", lvl: 3, src: "Classique CNC · Optimisation", mins: 25, title: "Sous-tranche de somme maximale : de O(n³) à O(n) (Algorithme de Kadane)",
      statement: "Étant donnée une liste <code>L</code> de $n \\ge 1$ entiers relatifs, on cherche $M = \\max_{0 \\le i \\le j \\lt n} \\sum_{k=i}^{j} L[k]$. 1) Donner la complexité d'un algorithme naïf testant tous les couples $(i, j)$ avec <code>sum(L[i:j+1])</code>. 2) Proposer une amélioration en $\\mathcal{O}(n^2)$. 3) Écrire l'algorithme de Kadane en $\\mathcal{O}(n)$ et prouver sa correction par invariant de boucle.",
      hints: ["2) Maintenir la somme cumulée <code>s += L[j]</code> dans la boucle interne.", "3) Définir <code>courant</code> comme la somme maximale d'une tranche se terminant exactement à l'indice $k$ : <code>courant = max(L[k], courant + L[k])</code>."],
      solution: `<p>1) Il y a $\\frac{n(n+1)}{2}$ couples $(i, j)$ et chaque <code>sum(L[i:j+1])</code> coûte $\\mathcal{O}(j - i + 1) \\le n$, d'où une complexité $\\mathbf{\\mathcal{O}(n^3)}$.<br/>
2) En accumulant <code>s += L[j]</code>, on passe à $\\mathbf{\\mathcal{O}(n^2)}$.<br/>
3) <b>Algorithme de Kadane en $\\mathcal{O}(n)$ :</b> soit $c_k$ la somme maximale d'une sous-tranche finissant en $k$. Une telle tranche est soit réduite à $[L[k]]$, soit prolonge la meilleure tranche finissant en $k-1$, donc $c_k = \\max(L[k],\\; c_{k-1} + L[k])$.</p>
<pre class="code-block">def somme_max_kadane(L):
    """Somme maximale d'une sous-tranche non vide en O(n) temps, O(1) espace."""
    assert len(L) &gt; 0
    courant = L[0]
    meilleur = L[0]
    for k in range(1, len(L)):
        # Soit on prolonge la tranche précédente, soit on redémarre en k
        courant = max(L[k], courant + L[k])
        if courant &gt; meilleur:
            meilleur = courant
    return meilleur</pre>
<p><b>Invariant après l'indice $k$ :</b> <code>courant</code> $= \\max_{0 \\le i \\le k} \\sum_{t=i}^k L[t]$ et <code>meilleur</code> $= \\max_{0 \\le i \\le j \\le k} \\sum_{t=i}^j L[t]$. Initialisé vrai en $k=0$, conservé par la relation de récurrence, et donne exactement $M$ en $k = n - 1$.</p>`,
      tip: "Initialiser <code>courant = meilleur = L[0]</code> (et NON à <code>0</code> !) est essentiel pour que l'algorithme reste exact lorsque tous les éléments de <code>L</code> sont strictement négatifs !",
      result: "\\mathcal{O}(n^3) \\longrightarrow \\mathcal{O}(n^2) \\longrightarrow \\mathcal{O}(n) \\text{ temps, } \\mathcal{O}(1) \\text{ espace}" }
  ]
},

"i1-5": {
  formula: "T(n) = a\\,T\\!\\left(\\frac{n}{b}\\right) + \\mathcal{O}(n^d) \\quad ; \\quad a^n = \\begin{cases} (a^2)^{n/2} & \\text{si } n \\text{ pair} \\\\ a\\,(a^2)^{(n-1)/2} & \\text{si } n \\text{ impair} \\end{cases}",
  sections: [
    { id: "s1", title: "I. Principe de la récursivité et pile d'appels mémoire", type: "def", mins: 20, html: `<p>Une fonction est <b>récursive</b> lorsqu'elle s'appelle elle-même sur un ou plusieurs sous-problèmes de <b>taille strictement inférieure</b>, jusqu'à atteindre un <b>cas de base</b> (condition d'arrêt résolue directement sans appel récursif).</p>
<div class="callout def"><b>Fonctionnement de la pile d'appels (Call Stack) :</b><br/>
À chaque appel récursif, Python empile un <b>cadre d'exécution</b> (<i>stack frame</i>) contenant les paramètres locaux et l'adresse de retour. Les appels s'empilent en phase descendante puis se dépilent en ordre <b>LIFO</b> (dernier appelé, premier terminé) lors des <code>return</code>.<br/>
<b>Limite Python :</b> par défaut, la profondeur maximale est de ~1000 appels (<code>sys.getrecursionlimit()</code>) ; au-delà, Python lève <code>RecursionError</code> (débordement de pile / <i>stack overflow</i>). Même sans liste auxiliaire, la <b>complexité spatiale</b> vaut au moins $\\mathcal{O}(\\text{profondeur})$ !</div>
<pre class="code-block">def fact(n):
    """Factorielle récursive : terminaison par n in N décroissant."""
    assert n &gt;= 0
    if n == 0:                 # Cas de base
        return 1
    return n * fact(n - 1)     # Appel récursif sur n - 1 &lt; n</pre>` },

    { id: "s2", title: "II. Preuve par récurrence, équations de complexité & mémoïsation", type: "thm", mins: 25, html: `<p>La preuve d'une fonction récursive repose directement sur une <b>récurrence (simple ou forte)</b> sur le paramètre entier $n \\in \\mathbb{N}$ : le cas de base donne l'initialisation, et les appels sur des arguments strictement plus petits utilisent l'hypothèse de récurrence.</p>
<div class="callout thm"><b>Équations de récurrence fondamentales à connaître :</b>
<ul><li>$T(n) = T(n - 1) + \\mathcal{O}(1) \\implies T(n) = \\mathcal{O}(n)$ (ex. factorielle, somme d'une liste).</li>
<li>$T(n) = T(n / 2) + \\mathcal{O}(1) \\implies T(n) = \\mathcal{O}(\\log n)$ (ex. exponentiation rapide, dichotomie).</li>
<li>$T(n) = 2\\,T(n / 2) + \\mathcal{O}(n) \\implies T(n) = \\mathcal{O}(n\\log n)$ (ex. tri fusion).</li>
<li>$T(n) = 2\\,T(n - 1) + \\mathcal{O}(1) \\implies T(n) = \\mathcal{O}(2^n)$ (ex. Tours de Hanoï).</li></ul></div>
<div class="callout trap"><b>Piège classique — Récursivité multiple redondante (Fibonacci naïf) :</b><br/>
Écrire <code>return fib(n-1) + fib(n-2)</code> recalcule les mêmes valeurs un nombre exponentiel de fois : complexité $\\mathcal{O}(\\varphi^n)$ avec $\\varphi = \\frac{1+\\sqrt{5}}{2}$ ! En stockant chaque valeur calculée dans un dictionnaire <code>memo</code> (<b>mémoïsation</b>), chaque sous-problème n'est calculé qu'une fois $\\implies \\mathbf{\\mathcal{O}(n)}$ !</div>` },

    { id: "s3", title: "III. Paradigme « Diviser pour régner » (Divide and Conquer)", type: "meth", mins: 20, html: `<p>La stratégie algorithmique <b>Diviser pour régner</b> résout un problème de taille $n$ en trois étapes :</p>
<div class="callout meth"><ol><li><b>Diviser :</b> découper le problème en sous-problèmes indépendants de tailles strictement plus petites (souvent $n/2$).</li>
<li><b>Régner :</b> résoudre récursivement chaque sous-problème (ou directement s'il s'agit d'un cas de base).</li>
<li><b>Combiner :</b> reconstruire la solution globale à partir des solutions des sous-problèmes.</li></ol>
<b>Applications majeures du programme MPSI :</b> exponentiation rapide ($\\mathcal{O}(\\log n)$), recherche dichotomique ($\\mathcal{O}(\\log n)$), tri fusion et tri rapide ($\\mathcal{O}(n\\log n)$), recherche simultanée du minimum et maximum en $\\frac{3}{2}n$ comparaisons.</div>
<pre class="code-block">def exp_rapide(a, n):
    """Calcule a^n en O(log n) multiplications par Diviser pour régner."""
    assert n &gt;= 0
    if n == 0:
        return 1
    demi = exp_rapide(a, n // 2)   # 1 seul appel récursif !
    if n % 2 == 0:
        return demi * demi
    return a * demi * demi</pre>` }
  ],
  colles: [
    { q: "Dans <code>exp_rapide(a, n)</code>, que se passe-t-il si l'on écrit <code>return exp_rapide(a, n//2) * exp_rapide(a, n//2)</code> sans variable locale <code>demi</code> ?", a: "On fait <b>deux</b> appels récursifs identiques au lieu d'un seul ! L'équation devient $T(n) = 2\\,T(n/2) + 1$, ce qui donne une complexité linéaire $\\mathcal{O}(n)$ au lieu de $\\mathcal{O}(\\log n)$ : tout le bénéfice de l'algorithme est détruit !" },
    { q: "Quelle est la complexité spatiale de <code>fact(n)</code> récursive par rapport à sa version itérative ?", a: "La version itérative utilise $\\mathcal{O}(1)$ mémoire auxiliaire (deux variables), alors que la version récursive empile $n + 1$ cadres d'exécution simultanés sur la pile d'appels, donc une complexité spatiale en <b>$\\mathcal{O}(n)$</b> (et risque <code>RecursionError</code> pour $n \\ge 1000$)." },
    { q: "Comment prouver la terminaison et la correction de <code>exp_rapide(a, n)</code> ?", a: "<b>Terminaison :</b> le paramètre $n \\in \\mathbb{N}$ décroît strictement car pour tout $n \\ge 1$, $0 \\le \\lfloor n/2 \\rfloor \\lt n$. <b>Correction :</b> par récurrence forte sur $n \\in \\mathbb{N}$ en distinguant $n = 2q$ et $n = 2q + 1$." }
  ],
  tds: [
    { id: "e1", lvl: 1, src: "CPGE Maroc MPSI · Récursivité", mins: 15, title: "Somme des chiffres, palindrome et PGCD récursifs",
      statement: "Écrire de manière récursive (sans boucle) : 1) <code>somme_chiffres(n)</code> pour $n \\in \\mathbb{N}$ ; 2) <code>est_palindrome(s, g, d)</code> testant si la tranche <code>s[g..d]</code> est un palindrome sans copier la chaîne (en $\\mathcal{O}(n)$) ; 3) <code>pgcd_rec(a, b)</code>. Donner la complexité temporelle et spatiale de chacune.",
      hints: ["1) Cas de base $n \\lt 10$, sinon $(n \\mathbin{\\%} 10) + \\text{somme\\_chiffres}(n \\mathbin{//} 10)$.", "2) Passer des indices <code>g, d</code> évite les tranches <code>s[1:-1]</code> qui coûteraient $\\mathcal{O}(n^2)$ au total !"],
      solution: `<pre class="code-block">def somme_chiffres(n):
    """Complexité : O(log_10 n) en temps et espace."""
    assert n &gt;= 0
    if n &lt; 10:
        return n
    return (n % 10) + somme_chiffres(n // 10)

def est_palindrome(s, g, d):
    """Teste si s[g..d] est palindrome en O(d - g) sans slicing."""
    if g &gt;= d:
        return True
    if s[g] != s[d]:
        return False
    return est_palindrome(s, g + 1, d - 1)

def pgcd_rec(a, b):
    """Euclide récursif : O(log(min(a, b))) (théorème de Lamé)."""
    if b == 0:
        return a
    return pgcd_rec(b, a % b)</pre>`,
      tip: "Éviter les tranches <code>s[1:-1]</code> dans une fonction récursive : chaque tranche copie la chaîne en $\\mathcal{O}(k)$, faisant passer la complexité de $\\mathcal{O}(n)$ à $\\mathcal{O}(n^2)$ ! Toujours préférer des indices <code>(g, d)</code>.",
      result: "\\text{somme\\_chiffres} : \\mathcal{O}(\\log n) \\;•\\; \\text{palindrome} : \\mathcal{O}(n) \\;•\\; \\text{pgcd} : \\mathcal{O}(\\log b)" },

    { id: "e2", lvl: 2, src: "Classique CNC · Diviser pour régner", mins: 20, title: "Exponentiation rapide matricielle et calcul de Fibonacci en O(log n)",
      statement: "On rappelle que $\\begin{pmatrix} F_{n+1} & F_n \\\\ F_n & F_{n-1} \\end{pmatrix} = \\begin{pmatrix} 1 & 1 \\\\ 1 & 0 \\end{pmatrix}^n$. 1) Écrire <code>mult_mat2(A, B)</code> multipliant deux matrices $2\\times 2$. 2) Écrire <code>puiss_mat2(M, n)</code> par exponentiation rapide. 3) En déduire <code>fib_rapide(n)</code> calculant $F_n$ en $\\mathcal{O}(\\log n)$ opérations arithmétiques.",
      hints: ["2) Le cas de base $n = 0$ doit renvoyer la matrice identité $I_2 = [[1, 0], [0, 1]]$.", "3) Pour $n = 0$, $F_0 = 0$ ; pour $n \\ge 1$, extraire le coefficient $(0, 1)$ de $M^n$."],
      solution: `<pre class="code-block">def mult_mat2(A, B):
    """Produit de deux matrices 2x2 en O(1)."""
    return [
        [A[0][0]*B[0][0] + A[0][1]*B[1][0], A[0][0]*B[0][1] + A[0][1]*B[1][1]],
        [A[1][0]*B[0][0] + A[1][1]*B[1][0], A[1][0]*B[0][1] + A[1][1]*B[1][1]]
    ]

def puiss_mat2(M, n):
    """Calcule M^n en O(log n) produits matriciels."""
    if n == 0:
        return [[1, 0], [0, 1]]
    demi = puiss_mat2(M, n // 2)
    carre = mult_mat2(demi, demi)
    if n % 2 == 0:
        return carre
    return mult_mat2(M, carre)

def fib_rapide(n):
    """Calcule F_n en O(log n) opérations arithmétiques."""
    assert n &gt;= 0
    M = [[1, 1], [1, 0]]
    return puiss_mat2(M, n)[0][1]</pre>
<p><b>Preuve de complexité :</b> chaque appel divise $n$ par 2 et effectue au plus 2 produits $2\\times 2$ (coût constant $\\mathcal{O}(1)$). Le nombre d'appels vaut $\\lfloor\\log_2 n\\rfloor + 1$, soit au plus $2\\lfloor\\log_2 n\\rfloor$ multiplications matricielles.</p>`,
      tip: "L'exponentiation rapide s'applique à <b>n'importe quel monoïde associatif</b> (entiers, flottants, matrices carrées, permutations, polynômes) en remplaçant <code>1</code> par l'élément neutre et <code>*</code> par la loi interne !",
      result: "F_n = \\left(\\begin{pmatrix}1 & 1\\\\ 1 & 0\\end{pmatrix}^n\\right)_{0,1} \\quad \\text{en } \\mathcal{O}(\\log n) \\text{ opérations}" },

    { id: "e3", lvl: 3, src: "Annales CNC · Récursivité & Mémoïsation", mins: 24, title: "Tours de Hanoï et coefficients binomiaux mémoïsés",
      statement: "1) Écrire <code>hanoi(n, dep, aux, arr)</code> affichant la suite minimale des déplacements pour transférer $n$ disques de <code>dep</code> vers <code>arr</code> en utilisant <code>aux</code>. Prouver par récurrence que le nombre de déplacements vaut $u_n = 2^n - 1$. 2) Écrire <code>binom_memo(n, p, memo)</code> calculant $\\binom{n}{p}$ via la relation de Pascal avec mémoïsation, et donner sa complexité.",
      hints: ["1) Pour déplacer $n$ disques : déplacer $n-1$ disques vers <code>aux</code>, déplacer le plus grand disque vers <code>arr</code>, puis déplacer les $n-1$ disques de <code>aux</code> vers <code>arr</code>.", "2) Utiliser le couple <code>(n, p)</code> comme clé immuable du dictionnaire <code>memo</code>."],
      solution: `<pre class="code-block">def hanoi(n, dep='A', aux='B', arr='C'):
    """Résout les Tours de Hanoï en 2^n - 1 déplacements."""
    if n == 0:
        return
    hanoi(n - 1, dep, arr, aux)
    print(f"Déplacer disque {n} : {dep} -&gt; {arr}")
    hanoi(n - 1, aux, dep, arr)

def binom_memo(n, p, memo=None):
    """Calcule C(n, p) en O(n*p) par récursivité mémoïsée."""
    if memo is None:
        memo = {}
    if p &lt; 0 or p &gt; n:
        return 0
    if p == 0 or p == n:
        return 1
    if (n, p) not in memo:
        memo[(n, p)] = binom_memo(n - 1, p - 1, memo) + binom_memo(n - 1, p, memo)
    return memo[(n, p)]</pre>
<p><b>Preuve Hanoï :</b> $u_0 = 0 = 2^0 - 1$, et $u_n = 2u_{n-1} + 1$. Par récurrence : $u_n = 2(2^{n-1} - 1) + 1 = 2^n - 1$, donc complexité $\\Theta(2^n)$ (pour $n = 64$, il faudrait $1{,}8\\times 10^{19}$ coups !).<br/>
<b>Complexité <code>binom_memo</code> :</b> au plus $(n+1)(p+1)$ couples distincts $(i, j)$ sont calculés chacun en $\\mathcal{O}(1)$ grâce au dictionnaire $\\implies \\mathbf{\\mathcal{O}(np)}$ temps et espace (au lieu de $\\mathcal{O}(2^n)$ sans mémoïsation).</p>`,
      tip: "Toujours penser au <code>tuple</code> <code>(n, p)</code> comme clé de dictionnaire de mémoïsation : les tuples d'entiers sont immuables et hachables, contrairement aux listes !",
      result: "\\text{Hanoï : } u_n = 2^n - 1 = \\Theta(2^n) \\quad ; \\quad \\text{Pascal mémoïsé : } \\mathcal{O}(np)" }
  ]
},

/* ============================================================================
   PARTIE 2 · SEMESTRE 2 — STRUCTURES DE DONNÉES, FICHIERS & IMAGES
   ============================================================================ */
"i2-1": {
  formula: "\\texttt{list} : \\text{accès } \\mathcal{O}(1),\\; \\texttt{append/pop()} \\; \\mathcal{O}(1),\\; \\texttt{in / pop(0)} \\; \\mathcal{O}(n) \\quad ; \\quad \\texttt{dict / set} : \\mathcal{O}(1) \\text{ moyen}",
  sections: [
    { id: "s1", title: "I. Séquences Python : listes, tuples et chaînes de caractères", type: "def", mins: 20, html: `<p>Les séquences ordonnées sont indexées de $0$ à $n-1$ (ou de $-1$ à $-n$ en partant de la fin). On distingue les <b>séquences immuables</b> (<code>str</code>, <code>tuple</code> — non modifiables après création) et la <b>séquence mutable</b> (<code>list</code> — tableau dynamique redimensionnable).</p>
<div class="callout def"><b>Opérations et compréhensions sur séquences :</b>
<ul><li><b>Tranchage (<i>slicing</i>) :</b> <code>L[a:b:p]</code> extrait une <b>nouvelle liste</b> (copie superficielle en $\\mathcal{O}(k)$). Ex. <code>L[::-1]</code> renvoie une copie inversée ; <code>L[:]</code> crée une copie superficielle.</li>
<li><b>Compréhensions de listes :</b> <code>[x**2 for x in range(n) if x % 2 == 0]</code> (concis, lisible et plus rapide qu'une boucle avec <code>append</code>).</li>
<li><b>Itérateurs utiles :</b> <code>enumerate(L)</code> fournit les couples <code>(indice, valeur)</code> ; <code>zip(L1, L2)</code> parcourt deux séquences en parallèle.</li></ul></div>
<div class="callout trap"><b>Piège de complexité sur les chaînes <code>str</code> :</b><br/>
Comme <code>str</code> est immuable, construire une chaîne par <code>s = s + c</code> dans une boucle de $n$ tours recopie toute la chaîne à chaque étape $\\implies \\mathcal{O}(n^2)$ ! On stocke les morceaux dans une liste <code>morceaux.append(c)</code> puis on assemble en une passe via <code>"".join(morceaux)</code> en <b>$\\mathcal{O}(n)$</b>.</div>` },

    { id: "s2", title: "II. Tables de hachage : dictionnaires (dict) et ensembles (set)", type: "thm", mins: 25, html: `<p>Un <b>dictionnaire</b> (<code>dict</code>) associe des <b>clés uniques</b> à des valeurs ; un <b>ensemble</b> (<code>set</code>) stocke des éléments uniques sans ordre. Tous deux reposent en interne sur une <b>table de hachage</b>.</p>
<div class="callout thm"><b>Propriétés &amp; complexités à connaître par cœur au CNC :</b>
<ul><li><b>Test d'appartenance, lecture, insertion, suppression :</b> <code>k in d</code>, <code>d[k]</code>, <code>x in s</code>, <code>s.add(x)</code> s'exécutent en <b>$\\mathcal{O}(1)$ en moyenne</b> (contre $\\mathcal{O}(n)$ pour <code>x in L</code> sur une <code>list</code> !).</li>
<li><b>Condition sur les clés :</b> toute clé d'un <code>dict</code> ou élément d'un <code>set</code> doit être <b>immuable (hachable)</b> : <code>int</code>, <code>float</code>, <code>str</code>, <code>tuple</code> d'immuables. Mettre une <code>list</code> comme clé lève <code>TypeError: unhashable type</code> !</li>
<li><b>Opérations ensemblistes :</b> union <code>A | B</code>, intersection <code>A &amp; B</code>, différence <code>A - B</code>, différence symétrique <code>A ^ B</code>.</li></ul></div>
<pre class="code-block"># Comptage de fréquences en O(n) avec dict.get()
def frequences(texte):
    freq = {}
    for c in texte:
        freq[c] = freq.get(c, 0) + 1
    return freq

# Parcours propre d'un dictionnaire
for cle, val in frequences("mpsi maroc").items():
    if val &gt;= 2:
        print(cle, "-&gt;", val)</pre>` },

    { id: "s3", title: "III. Modèle mémoire : références, aliasing & copie superficielle / profonde", type: "meth", mins: 25, html: `<p>En Python, une variable ne contient pas l'objet lui-même mais une <b>référence</b> (adresse mémoire, consultable via <code>id(x)</code>). L'opérateur <code>==</code> teste l'<b>égalité des valeurs</b> tandis que <code>is</code> teste l'<b>identité mémoire</b> (même objet).</p>
<div class="callout trap"><b>Le piège mortel de l'aliasing sur les objets mutables (et matrices) :</b>
<ul><li><code>b = a</code> ne copie rien : <code>a</code> et <code>b</code> pointent vers la <b>même liste</b> (<b>aliasing</b>).</li>
<li><code>c = a.copy()</code> (ou <code>a[:]</code>) fait une <b>copie superficielle</b> (1 seul niveau) : si <code>a</code> est une liste de listes (matrice), les sous-listes restent <b>partagées</b> !</li>
<li><b>JAMAIS</b> écrire <code>M = [[0] * m] * n</code> : les $n$ lignes référencent la <b>même sous-liste</b> ! Modifier <code>M[0][1] = 7</code> modifie toute la colonne 1 !</li></ul></div>
<pre class="code-block"># Création correcte d'une matrice n x m (n sous-listes distinctes)
M = [[0] * m for _ in range(n)]

# Copie profonde d'une matrice (sans module externe)
M_copie = [ligne.copy() for ligne in M]

# Pour une structure arbitrairement imbriquée :
import copy
obj_profond = copy.deepcopy(obj)</pre>` }
  ],
  colles: [
    { q: "Pourquoi une <code>list</code> ne peut-elle pas être clé d'un dictionnaire alors qu'un <code>tuple</code> d'entiers le peut ?", a: "Une table de hachage place chaque clé à l'indice déterminé par sa valeur de hachage <code>hash(cle)</code>. Si la clé était mutable (comme une <code>list</code>), la modifier changerait son hash et la rendrait introuvable ! Seuls les objets immuables (<code>int, str, tuple</code> d'immuables) sont hachables." },
    { q: "Expliquer ce qu'affiche <code>M = [[0]*3]*3; M[0][1] = 5; print(M)</code> et comment corriger.", a: "Cela affiche <code>[[0, 5, 0], [0, 5, 0], [0, 5, 0]]</code> car <code>* 3</code> duplique 3 fois la référence vers la <b>même</b> sous-liste en mémoire. Il faut créer 3 sous-listes distinctes par compréhension : <code>M = [[0]*3 for _ in range(3)]</code>." },
    { q: "Pourquoi préférer un <code>set</code> à une <code>list</code> pour vérifier si un élément a déjà été vu dans une boucle de $n$ éléments ?", a: "Le test <code>x in L</code> sur une liste parcourt séquentiellement les éléments en $\\mathcal{O}(n)$ (total $\\mathcal{O}(n^2)$ dans la boucle), alors que <code>x in S</code> sur un <code>set</code> (table de hachage) s'effectue en <b>$\\mathcal{O}(1)$ en moyenne</b> (total $\\mathcal{O}(n)$)." }
  ],
  tds: [
    { id: "e1", lvl: 1, src: "CPGE Maroc MPSI · Matrices", mins: 16, title: "Opérations matricielles sans aliasing : transposée et produit matriciel",
      statement: "Une matrice $A \\in \\mathcal{M}_{n,p}(\\mathbb{R})$ est représentée par une liste de $n$ listes de $p$ flottants. 1) Écrire <code>transposee(A)</code> renvoyant $A^T \\in \\mathcal{M}_{p,n}(\\mathbb{R})$ sans modifier <code>A</code>. 2) Écrire <code>produit_mat(A, B)</code> calculant $C = A \\times B$ après avoir vérifié la compatibilité des dimensions par <code>assert</code>. Donner la complexité.",
      hints: ["1) Utiliser une double compréhension ou initialiser <code>[[0] * n for _ in range(p)]</code>.", "2) Si $A$ est $n\\times p$ et $B$ est $p\\times q$, alors $C_{i,j} = \\sum_{k=0}^{p-1} A_{i,k} B_{k,j}$."],
      solution: `<pre class="code-block">def transposee(A):
    """Renvoie la transposée A^T d'une matrice n x p en O(n*p)."""
    n, p = len(A), len(A[0])
    return [[A[i][j] for i in range(n)] for j in range(p)]

def produit_mat(A, B):
    """Calcule le produit matriciel A (n x p) * B (p x q) en O(n*p*q)."""
    n, p = len(A), len(A[0])
    p2, q = len(B), len(B[0])
    assert p == p2, "Dimensions incompatibles pour le produit matriciel"
    C = [[0.0] * q for _ in range(n)]
    for i in range(n):
        for j in range(q):
            s = 0.0
            for k in range(p):
                s += A[i][k] * B[k][j]
            C[i][j] = s
    return C</pre>`,
      tip: "Accumuler dans une variable locale <code>s</code> avant d'écrire <code>C[i][j] = s</code> est plus propre et plus rapide que de réindexer <code>C[i][j] += ...</code> à chaque tour !",
      result: "\\text{Transposée : } \\mathcal{O}(np) \\quad ; \\quad \\text{Produit } (n\\times p)\\cdot(p\\times q) : \\mathcal{O}(npq)" },

    { id: "e2", lvl: 2, src: "CPGE Maroc MPSI · Dict & Set", mins: 18, title: "Anagrammes et dédoublonnage ordonné en temps linéaire O(n)",
      statement: "1) Écrire <code>sont_anagrammes(s1, s2)</code> testant si deux chaînes sont anagrammes en $\\mathcal{O}(|s_1| + |s_2|)$ (sans trier, qui coûterait $\\mathcal{O}(n\\log n)$). 2) Écrire <code>sans_doublons(L)</code> renvoyant une nouvelle liste contenant les éléments uniques de <code>L</code> dans leur <b>ordre d'apparition initial</b>, en complexité moyenne $\\mathcal{O}(n)$.",
      hints: ["1) Vérifier d'abord <code>len(s1) == len(s2)</code>, puis compter les occurrences avec un <code>dict</code> (+1 pour <code>s1</code>, -1 pour <code>s2</code>).", "2) Maintenir simultanément un <code>set</code> <code>vus</code> (tests en $\\mathcal{O}(1)$) et une liste <code>res</code> (ordre préservé) !"],
      solution: `<pre class="code-block">def sont_anagrammes(s1, s2):
    """Teste si s1 et s2 sont anagrammes en O(n) par dictionnaire."""
    if len(s1) != len(s2):
        return False
    compteur = {}
    for c in s1:
        compteur[c] = compteur.get(c, 0) + 1
    for c in s2:
        if c not in compteur or compteur[c] == 0:
            return False
        compteur[c] -= 1
    return True

def sans_doublons(L):
    """Supprime les doublons en préservant l'ordre en O(n) moyen."""
    vus = set()
    res = []
    for x in L:
        if x not in vus:       # O(1) moyen grâce au set !
            vus.add(x)
            res.append(x)
    return res</pre>`,
      tip: "Le couple <code>(set vus, list res)</code> est un motif algorithmique classique de concours : le <code>set</code> offre l'appartenance en $\\mathcal{O}(1)$ et la <code>list</code> garantit l'ordre !",
      result: "\\text{Complexité moyenne temporelle et spatiale : } \\mathcal{O}(n)" },

    { id: "e3", lvl: 3, src: "Classique CNC · Tables de hachage", mins: 20, title: "Problème Two-Sum : passer de O(n²) à O(n) grâce à un dictionnaire",
      statement: "Étant donnés une liste <code>L</code> de $n$ entiers et une cible entière <code>S</code>, on cherche s'il existe deux indices distincts $0 \\le i \\lt j \\lt n$ tels que $L[i] + L[j] = S$. 1) Donner la complexité de la méthode par double boucle. 2) Écrire <code>deux_somme(L, S)</code> renvoyant un couple <code>(i, j)</code> (ou <code>None</code>) en complexité moyenne <b>$\\mathcal{O}(n)$</b>. 3) Expliquer comment éviter qu'un élément soit apparié avec lui-même si $2\\,L[i] = S$.",
      hints: ["2) Lorsqu'on lit $x = L[j]$, on cherche si le complémentaire $S - x$ a déjà été rencontré à un indice antérieur $i \\lt j$ stocké dans un dictionnaire <code>pos</code>.", "3) On teste <code>(S - x) in pos</code> <b>avant</b> d'insérer <code>pos[x] = j</code> : ainsi $i$ est garanti strictement inférieur à $j$ !"],
      solution: `<p>1) La double boucle <code>for i in range(n): for j in range(i+1, n):</code> effectue $\\frac{n(n-1)}{2}$ comparaisons $\\implies \\mathcal{O}(n^2)$.<br/>
2-3) En parcourant la liste en une seule passe avec un dictionnaire <code>pos</code> associant chaque valeur déjà rencontrée à son indice, tester <code>comp in pos</code> avant d'enregistrer <code>pos[x] = j</code> garantit $i \\lt j$ (donc $i \\neq j$) même si $x = S/2$ !</p>
<pre class="code-block">def deux_somme(L, S):
    """Renvoie (i, j) avec i &lt; j et L[i] + L[j] == S, ou None. O(n) moyen."""
    pos = {}
    for j, x in enumerate(L):
        comp = S - x
        if comp in pos:          # Recherche en O(1) moyen !
            return (pos[comp], j)
        pos[x] = j               # Insertion APRÈS le test =&gt; i != j
    return None

assert deux_somme([3, 8, 12, 3], 6) == (0, 3)
assert deux_somme([3, 5, 9], 6) is None</pre>`,
      tip: "En concours, dès qu'une double boucle cherche une paire $(i, j)$ vérifiant $L[i] + L[j] = S$ (ou $L[j] - L[i] = d$), pensez immédiatement à un dictionnaire de valeurs déjà vues pour diviser la complexité par $n$ !",
      result: "\\text{Double boucle : } \\mathcal{O}(n^2) \\longrightarrow \\text{Dictionnaire : } \\mathcal{O}(n) \\text{ moyen}" }
  ]
},

"i2-2": {
  formula: "\\text{Pile (LIFO) : } \\texttt{empiler/dépiler} \\; \\mathcal{O}(1) \\quad ; \\quad \\text{File (FIFO) : } \\texttt{enfiler/défiler} \\; \\mathcal{O}(1)",
  sections: [
    { id: "s1", title: "I. Type abstrait Pile (LIFO) : interface & implémentations", type: "def", mins: 20, html: `<p>Une <b>pile</b> (<i>Stack</i>) est une structure linéaire respectant la discipline <b>LIFO</b> (<i>Last In, First Out</i> — dernier entré, premier sorti). On n'accède qu'à son <b>sommet</b>.</p>
<div class="callout def"><b>Interface du type abstrait Pile (toutes primitives en $\\mathcal{O}(1)$) :</b>
<ul><li><code>creer_pile()</code> : renvoie une pile vide ; <code>est_vide(P)</code> : teste si <code>P</code> est vide ;</li>
<li><code>empiler(P, x)</code> (<i>push</i>) : ajoute <code>x</code> au sommet ;</li>
<li><code>depiler(P)</code> (<i>pop</i>) : retire et renvoie le sommet (précondition : pile non vide) ;</li>
<li><code>sommet(P)</code> (<i>peek</i>) : consulte le sommet sans le retirer.</li></ul></div>
<pre class="code-block"># Implémentation optimale en Python : fin de liste = sommet (O(1) amorti)
def creer_pile(): return []
def est_vide(P): return len(P) == 0
def empiler(P, x): P.append(x)        # O(1) amorti
def depiler(P):
    assert not est_vide(P), "Pile vide"
    return P.pop()                    # O(1) (JAMAIS P.pop(0) !)
def sommet(P):
    assert not est_vide(P), "Pile vide"
    return P[-1]                      # O(1)</pre>` },

    { id: "s2", title: "II. Type abstrait File (FIFO) : implémentations en O(1)", type: "thm", mins: 25, html: `<p>Une <b>file</b> (<i>Queue</i>) suit la discipline <b>FIFO</b> (<i>First In, First Out</i> — premier entré, premier sorti) : on ajoute les éléments en <b>queue</b> (<code>enfiler</code>) et on les retire en <b>tête</b> (<code>defiler</code>).</p>
<div class="callout trap"><b>Piège fatal :</b> implémenter une file avec une <code>list</code> Python en faisant <code>L.append(x)</code> et <code>L.pop(0)</code> est <b>proscrit</b> : chaque <code>L.pop(0)</code> décale tous les éléments et coûte $\\mathcal{O}(n)$ (soit $\\mathcal{O}(n^2)$ pour $n$ opérations) !</div>
<div class="callout thm"><b>Les 3 implémentations efficaces d'une file en $\\mathcal{O}(1)$ :</b>
<ol><li><b>Module standard <code>collections.deque</code> :</b> liste doublement chaînée de blocs avec <code>F.append(x)</code> et <code>F.popleft()</code> en <b>$\\mathcal{O}(1)$ exact</b>.</li>
<li><b>File implémentée avec 2 piles</b> <code>(entree, sortie)</code> : on empile dans <code>entree</code> ; pour défiler, si <code>sortie</code> est vide, on transvase toute <code>entree</code> dans <code>sortie</code> (inversion d'ordre !), puis on dépile <code>sortie</code> $\\implies$ <b>$\\mathcal{O}(1)$ amorti</b> !</li>
<li><b>Tampon circulaire (tableau fixe de taille $N$) :</b> indices <code>tete</code> et <code>queue</code> avancés modulo $N$ : <code>(tete + 1) % N</code>.</li></ol></div>
<pre class="code-block">from collections import deque

F = deque()
F.append("client_1")       # enfiler : O(1)
F.append("client_2")
premier = F.popleft()      # défiler : O(1) -&gt; "client_1"</pre>` },

    { id: "s3", title: "III. Applications classiques : parenthésage, NPI et simulation", type: "meth", mins: 20, html: `<p>Les piles et files sont au cœur de l'architecture logicielle et des sujets de concours :</p>
<div class="callout meth"><b>Applications phares de la Pile (LIFO) :</b>
<ul><li><b>Vérification syntaxique / parenthésage :</b> balises HTML, expressions <code>()[]{}</code>.</li>
<li><b>Évaluation en Notation Polonaise Inverse (NPI) :</b> <code>3 4 + 2 *</code> signifie $(3 + 4)\\times 2 = 14$ — sans aucune parenthèse ni priorité d'opérateurs ! On empile les nombres ; à chaque opérateur, on dépile <b>$b$ puis $a$</b> (attention à l'ordre pour <code>-</code> et <code>/</code> !) et on empile $a \\star b$.</li>
<li><b>Pile d'appels système</b> (récursivité), historique <i>Undo/Redo</i>, navigation navigateur.</li></ul>
<b>Applications phares de la File (FIFO) :</b> ordonnancement de tâches / imprimante, tampon de communication réseau (<i>buffer</i>), simulation de files d'attente, parcours par niveaux.</div>` }
  ],
  colles: [
    { q: "Prouver que la file implémentée à l'aide de deux piles <code>entree</code> et <code>sortie</code> a un coût amorti $\\mathcal{O}(1)$ par opération.", a: "Chaque élément inséré est : (1) empilé une seule fois dans <code>entree</code>, (2) dépilé d'<code>entree</code> et empilé dans <code>sortie</code> au plus une seule fois lors d'un transvasement, (3) dépilé une seule fois de <code>sortie</code>. Au total, chaque élément subit au plus <b>4 opérations de pile</b> $\\mathcal{O}(1)$ sur toute sa durée de vie : $m$ opérations coûtent $\\mathcal{O}(m)$, soit <b>$\\mathcal{O}(1)$ amorti</b> !" },
    { q: "Dans l'évaluation d'une expression NPI <code>10 3 -</code>, quel piège classique faut-il éviter lors du dépilement ?", a: "Le sommet de la pile est le <b>second opérande</b> $b = 3$, et le suivant est le premier opérande $a = 10$ ! Il faut donc faire <code>b = pile.pop(); a = pile.pop(); pile.append(a - b)</code> pour obtenir $10 - 3 = 7$ (et non $3 - 10 = -7$)." },
    { q: "Comment vérifier qu'une expression est bien parenthésée avec une pile, et quel cas limite oublie-t-on souvent ?", a: "On empile les ouvrants ; pour chaque fermant, on vérifie que la pile n'est pas vide et que son sommet correspond. Le cas limite souvent oublié est le test final <b><code>len(pile) == 0</code></b> : sans lui, <code>'((()'</code> renverrait <code>True</code> à tort !" }
  ],
  tds: [
    { id: "e1", lvl: 1, src: "Classique MPSI · Piles", mins: 15, title: "Vérification de parenthésage multi-délimiteurs et localisation d'erreur",
      statement: "Écrire <code>verifier_parentheses(expr)</code> qui vérifie le bon parenthésage d'une chaîne contenant <code>()</code>, <code>[]</code>, <code>{}</code> (en ignorant les autres caractères). Si la chaîne est valide, renvoyer <code>(True, -1)</code> ; sinon renvoyer <code>(False, idx)</code> où <code>idx</code> est l'indice du premier délimiteur fautif (fermant inattendu ou ouvrant non refermé).",
      hints: ["Empiler non pas seulement le caractère ouvrant <code>c</code>, mais le couple <code>(c, i)</code> !", "En fin de parcours, si la pile est non vide, son sommet (ou fond) donne l'indice d'un ouvrant non refermé."],
      solution: `<pre class="code-block">def verifier_parentheses(expr):
    """Vérifie () [] {} en O(n) et indique l'indice d'une erreur éventuelle."""
    pile = []
    assoc = {')': '(', ']': '[', '}': '{'}
    ouvrants = set(assoc.values())
    for i, c in enumerate(expr):
        if c in ouvrants:
            pile.append((c, i))
        elif c in assoc:
            if not pile or pile[-1][0] != assoc[c]:
                return (False, i)
            pile.pop()
    if pile:
        return (False, pile[-1][1])   # Ouvrant jamais refermé
    return (True, -1)

assert verifier_parentheses("a*(b+[c-{d}])") == (True, -1)
assert verifier_parentheses("([)]") == (False, 2)</pre>`,
      tip: "Stocker le couple <code>(caractere, indice)</code> dans la pile est une astuce élégante qui permet à la fois de valider la structure et de localiser précisément l'erreur en un seul parcours $\\mathcal{O}(n)$ !",
      result: "\\text{Complexité temporelle et spatiale : } \\mathcal{O}(|s|)" },

    { id: "e2", lvl: 2, src: "CPGE Maroc MPSI · NPI", mins: 18, title: "Évaluateur complet en Notation Polonaise Inverse (NPI)",
      statement: "Une expression NPI est donnée sous forme de chaîne de jetons séparés par des espaces (ex. <code>\"15 7 1 1 + - / 3 *\"</code>). Écrire <code>eval_npi(expr)</code> qui évalue l'expression avec une pile pour les opérateurs <code>+, -, *, /</code> et lève une exception explicite (<code>ValueError</code> ou <code>ZeroDivisionError</code>) si l'expression est mal formée.",
      hints: ["Découper avec <code>expr.split()</code>.", "Pour chaque opérateur, vérifier <code>len(pile) &gt;= 2</code> puis dépiler <code>b</code> puis <code>a</code>.", "À la fin, vérifier que la pile contient <b>exactement 1 élément</b> !"],
      solution: `<pre class="code-block">def eval_npi(expr):
    """Évalue une expression en Notation Polonaise Inverse en O(n)."""
    pile = []
    for jeton in expr.split():
        if jeton in ('+', '-', '*', '/'):
            if len(pile) &lt; 2:
                raise ValueError("Expression NPI invalide : manque d'opérandes")
            b = pile.pop()
            a = pile.pop()
            if jeton == '+': pile.append(a + b)
            elif jeton == '-': pile.append(a - b)
            elif jeton == '*': pile.append(a * b)
            elif jeton == '/':
                if b == 0:
                    raise ZeroDivisionError("Division par zéro")
                pile.append(a / b)
        else:
            pile.append(float(jeton))
    if len(pile) != 1:
        raise ValueError("Expression NPI invalide : opérandes excédentaires")
    return pile.pop()

assert eval_npi("15 7 1 1 + - / 3 *") == 9.0</pre>`,
      tip: "Les 3 vérifications qui font gagner tous les points au CNC : (1) ordre <code>b = pop()</code> puis <code>a = pop()</code>, (2) <code>len(pile) &gt;= 2</code> avant opérateur, (3) <code>len(pile) == 1</code> à la fin !",
      result: "\\texttt{\"15 7 1 1 + - / 3 *\"} = \\frac{15}{7 - (1+1)}\\times 3 = 9 \\quad (\\mathcal{O}(n))" },

    { id: "e3", lvl: 3, src: "Annales CNC · File par 2 piles", mins: 22, title: "Implémentation d'une File par deux piles et problème de Josèphe",
      statement: "1) Implémenter une file FIFO représentée par un couple de deux piles <code>(entree, sortie)</code> via les fonctions <code>creer_file()</code>, <code>est_vide_file(F)</code>, <code>enfiler(F, x)</code> et <code>defiler(F)</code>. 2) Utiliser cette file pour résoudre le <b>problème de Josèphe</b> <code>josephe(n, k)</code> : $n$ personnes numérotées $1, \\dots, n$ sont en cercle ; à chaque tour on élimine la $k$-ième personne jusqu'à n'en garder qu'une (le survivant).",
      hints: ["1) Dans <code>defiler(F)</code> : si <code>sortie</code> est vide, vider <code>entree</code> dans <code>sortie</code> par <code>while entree: sortie.append(entree.pop())</code>.", "2) Pour simuler le cercle : enfiler $1, \\dots, n$, puis répéter $n-1$ fois : défiler puis ré-enfiler $k-1$ personnes, et éliminer la $k$-ième !"],
      solution: `<pre class="code-block">def creer_file():
    return ([], [])   # (pile_entree, pile_sortie)

def est_vide_file(F):
    return len(F[0]) == 0 and len(F[1]) == 0

def enfiler(F, x):
    F[0].append(x)    # O(1)

def defiler(F):
    """Défile en O(1) amorti par transvasement paresseux."""
    entree, sortie = F
    assert not est_vide_file(F), "File vide"
    if not sortie:
        while entree:
            sortie.append(entree.pop())
    return sortie.pop()

def josephe(n, k):
    """Renvoie le numéro du survivant (1..n) en O(n*k)."""
    assert n &gt;= 1 and k &gt;= 1
    F = creer_file()
    for i in range(1, n + 1):
        enfiler(F, i)
    for _ in range(n - 1):
        for _ in range(k - 1):
            enfiler(F, defiler(F))   # Passe derrière la file
        defiler(F)                   # Élimination de la k-ième personne
    return defiler(F)

assert josephe(7, 3) == 4</pre>`,
      tip: "Ne transvaser <code>entree</code> dans <code>sortie</code> QUE lorsque <code>sortie</code> est vide : si l'on transvasait systématiquement, on briserait à la fois l'ordre FIFO et la complexité $\\mathcal{O}(1)$ amortie !",
      result: "\\text{File (2 piles) : } \\mathcal{O}(1) \\text{ amorti} \\quad ; \\quad \\text{Josèphe : } \\mathcal{O}(nk)" }
  ]
},

"i2-3": {
  formula: "\\texttt{with open(chemin, mode, encoding=\"utf-8\") as f:} \\quad \\text{modes : } \\texttt{'r'},\\; \\texttt{'w'},\\; \\texttt{'a'}",
  sections: [
    { id: "s1", title: "I. Ouverture, modes d'accès et gestionnaire de contexte with", type: "def", mins: 20, html: `<p>Un fichier stocke des données de manière <b>persistante</b> sur disque (mémoire secondaire). En Python, on ouvre un fichier avec <code>open(chemin, mode, encoding="utf-8")</code> et on utilise systématiquement le bloc <b><code>with ... as f:</code></b> qui garantit la <b>fermeture automatique</b> du fichier (libération du descripteur et vidage du tampon disque), même si une exception survient !</p>
<div class="callout def"><b>Modes d'ouverture essentiels :</b>
<ul><li><code>'r'</code> (<i>read</i>, défaut) : lecture seule ; lève <code>FileNotFoundError</code> si le fichier n'existe pas.</li>
<li><code>'w'</code> (<i>write</i>) : écriture ; crée le fichier ou <b>écrase totalement son contenu</b> s'il existe déjà !</li>
<li><code>'a'</code> (<i>append</i>) : ajout en fin de fichier sans effacer l'existant.</li>
<li><code>'x'</code> : création exclusive (échoue si le fichier existe déjà).</li></ul>
<b>Encodage :</b> toujours spécifier <code>encoding="utf-8"</code> pour lire et écrire correctement les caractères accentués (<code>é, è, à, ç</code>) sur Windows comme sur Linux !</div>` },

    { id: "s2", title: "II. Lecture et écriture de fichiers texte : méthodes & pièges", type: "meth", mins: 20, html: `<p>En lecture texte, tout contenu lu est de type <b><code>str</code></b> et conserve le caractère de fin de ligne <code>\\n</code> (ou <code>\\r\\n</code>). On nettoie chaque ligne avec <code>ligne.strip()</code>.</p>
<div class="callout meth"><b>Comparer les 4 modes de lecture :</b>
<ul><li><code>for ligne in f:</code> <b>(RECOMMANDÉ)</b> : lit ligne par ligne en mémoire constante <b>$\\mathcal{O}(1)$</b> (fonctionne même sur un fichier de plusieurs Go !).</li>
<li><code>f.read()</code> : charge tout le fichier en une seule chaîne (mémoire $\\mathcal{O}(\\text{taille})$).</li>
<li><code>f.readlines()</code> : charge toutes les lignes dans une liste de chaînes (avec leurs <code>\\n</code>).</li>
<li><code>f.readline()</code> : lit une unique ligne (utile pour consommer l'en-tête d'un CSV !).</li></ul></div>
<pre class="code-block"># Lecture paresseuse sécurisée et écriture formatée
with open("mesures.txt", "r", encoding="utf-8") as f:
    entete = f.readline().strip()   # Consomme la 1re ligne
    valeurs = []
    for ligne in f:
        s = ligne.strip()
        if s:                       # Ignore les lignes vides
            valeurs.append(float(s))

with open("resume.txt", "w", encoding="utf-8") as out:
    # ATTENTION : f.write() exige une str et n'ajoute PAS '\\n' !
    out.write(f"Nombre : {len(valeurs)}\\n")
    out.write(f"Moyenne : {sum(valeurs)/len(valeurs):.3f}\\n")</pre>` },

    { id: "s3", title: "III. Fichiers CSV : parsing manuel & module standard csv", type: "thm", mins: 20, html: `<p>Le format <b>CSV</b> (<i>Comma-Separated Values</i>) stocke des données tabulaires en texte brut : une ligne par enregistrement, champs séparés par un délimiteur (souvent <code>,</code> ou <code>;</code> en Europe/Maroc). La première ligne contient généralement les noms de colonnes (en-tête).</p>
<div class="callout thm"><b>Deux approches exigibles en MPSI :</b>
<ol><li><b>Parsing manuel :</b> <code>champs = ligne.strip().split(';')</code> puis conversion explicite <code>int(champs[1])</code>, <code>float(champs[2])</code>. Simple, rapide et autonome en concours écrit.</li>
<li><b>Module standard <code>csv</code> :</b> gère correctement les champs entre guillemets contenant des virgules. Utiliser <code>csv.reader(f, delimiter=';')</code> ou <code>csv.DictReader(f, delimiter=';')</code> (chaque ligne devient un dictionnaire <code>{'nom': ..., 'note': ...}</code>), et <code>newline=""</code> lors de l'ouverture avec <code>csv.writer</code> !</li></ol></div>
<pre class="code-block">import csv

# Lecture en liste de dictionnaires avec csv.DictReader
with open("notes.csv", "r", encoding="utf-8", newline="") as f:
    lecteur = csv.DictReader(f, delimiter=";")
    eleves = []
    for row in lecteur:
        eleves.append({
            "nom": row["nom"],
            "moy": (float(row["maths"]) + float(row["info"])) / 2.0
        })</pre>` }
  ],
  colles: [
    { q: "Pourquoi doit-on toujours utiliser <code>with open(...) as f:</code> plutôt que <code>f = open(...); ...; f.close()</code> ?", a: "Si une erreur (ex. <code>ValueError</code> lors d'un <code>float()</code>) interrompt le programme avant <code>f.close()</code>, le fichier reste ouvert et le tampon d'écriture peut ne pas être écrit sur disque. Le bloc <code>with</code> garantit la fermeture propre dans <b>tous</b> les cas (y compris en cas d'exception)." },
    { q: "Quels sont les deux pièges classiques de <code>f.write(...)</code> par rapport à <code>print(...)</code> ?", a: "1) <code>f.write(x)</code> n'accepte qu'une chaîne <code>str</code> (écrire <code>f.write(42)</code> lève <code>TypeError</code>). 2) <code>f.write</code> n'ajoute <b>pas</b> de saut de ligne automatiquement : il faut ajouter explicitement <code>\\n</code>." },
    { q: "Pourquoi faut-il convertir les champs lus dans un fichier CSV avant d'effectuer un tri numérique ou une somme ?", a: "Parce que toutes les données lues depuis un fichier texte sont de type <code>str</code> : sans <code>float()</code> ou <code>int()</code>, l'opérateur <code>+</code> concaténerait les chaînes (<code>\"12\" + \"8\" == \"128\"</code>) et le tri serait lexicographique (<code>\"9\" &gt; \"12\"</code> !)." }
  ],
  tds: [
    { id: "e1", lvl: 1, src: "CPGE Maroc MPSI · TP Fichiers", mins: 15, title: "Analyse statistique d'un fichier texte et export de rapport",
      statement: "Écrire une fonction <code>stats_fichier(src, dst)</code> qui lit un fichier texte UTF-8 <code>src</code> en une seule passe (mémoire $\\mathcal{O}(1)$ hors dictionnaire de mots), compte le nombre de lignes, de mots, de caractères (hors sauts de ligne) et le mot le plus fréquent (insensible à la casse), puis écrit ce bilan dans <code>dst</code>.",
      hints: ["Utiliser <code>ligne.strip().lower().split()</code> pour extraire les mots.", "Compter les fréquences dans un dictionnaire <code>freq</code> puis chercher le maximum."],
      solution: `<pre class="code-block">def stats_fichier(src, dst):
    """Calcule (nb_lignes, nb_mots, nb_cars, mot_freq) et écrit le rapport."""
    nb_lignes, nb_mots, nb_cars = 0, 0, 0
    freq = {}
    with open(src, "r", encoding="utf-8") as f:
        for ligne in f:
            nb_lignes += 1
            propre = ligne.rstrip("\\r\\n")
            nb_cars += len(propre)
            for mot in propre.lower().split():
                nb_mots += 1
                freq[mot] = freq.get(mot, 0) + 1
    mot_max = max(freq, key=freq.get) if freq else ""
    with open(dst, "w", encoding="utf-8") as out:
        out.write(f"Lignes : {nb_lignes}\\n")
        out.write(f"Mots : {nb_mots}\\n")
        out.write(f"Caractères : {nb_cars}\\n")
        if mot_max:
            out.write(f"Mot le plus fréquent : {mot_max} ({freq[mot_max]})\\n")
    return nb_lignes, nb_mots, nb_cars, mot_max</pre>`,
      tip: "L'idiome <code>max(freq, key=freq.get)</code> trouve la clé de valeur maximale d'un dictionnaire en une seule ligne $\\mathcal{O}(k)$ (toujours vérifier que <code>freq</code> est non vide avant) !",
      result: "\\text{Lecture ligne par ligne : } \\mathcal{O}(1) \\text{ mémoire tampon}" },

    { id: "e2", lvl: 2, src: "CPGE Maroc MPSI · Parsing CSV", mins: 20, title: "Exploitation d'un relevé CSV de notes MPSI et classement",
      statement: "Un fichier <code>mpsi.csv</code> a pour en-tête <code>nom;maths;physique;info</code> (coefficients respectifs 6, 5, 2). Écrire <code>classer_eleves(chemin_in, chemin_out)</code> qui lit le fichier sans le module <code>csv</code>, calcule la moyenne pondérée de chaque étudiant, trie la classe par moyenne décroissante, puis écrit un nouveau CSV <code>rang;nom;moyenne</code> arrondi à 2 décimales.",
      hints: ["Consommer la première ligne par <code>f.readline()</code> avant la boucle <code>for ligne in f</code>.", "Trier avec <code>eleves.sort(key=lambda e: e[1], reverse=True)</code>."],
      solution: `<pre class="code-block">def classer_eleves(chemin_in, chemin_out):
    """Lit mpsi.csv, calcule la moyenne pondérée et exporte le classement."""
    eleves = []
    with open(chemin_in, "r", encoding="utf-8") as f:
        f.readline()   # Ignore l'en-tête
        for ligne in f:
            s = ligne.strip()
            if not s:
                continue
            nom, m, p, inf = s.split(";")
            moy = (6 * float(m) + 5 * float(p) + 2 * float(inf)) / 13.0
            eleves.append((nom, moy))
    # Tri par moyenne décroissante en O(n log n)
    eleves.sort(key=lambda item: item[1], reverse=True)
    with open(chemin_out, "w", encoding="utf-8") as out:
        out.write("rang;nom;moyenne\\n")
        for rang, (nom, moy) in enumerate(eleves, start=1):
            out.write(f"{rang};{nom};{moy:.2f}\\n")
    return eleves</pre>`,
      tip: "Le paramètre <code>start=1</code> de <code>enumerate(eleves, start=1)</code> évite les erreurs de décalage de rang (0 vs 1) !",
      result: "\\text{moy} = \\frac{6\\,M + 5\\,P + 2\\,I}{13} \\quad ; \\quad \\text{Tri : } \\mathcal{O}(n\\log n)" },

    { id: "e3", lvl: 3, src: "Classique TP & CNC · Données capteur", mins: 22, title: "Nettoyage robuste de mesures CSV et lissage par moyenne glissante",
      statement: "Un fichier CSV de capteur <code>capteur.csv</code> contient des lignes <code>t,U</code>, mais certaines lignes sont commentées (<code>#</code>), vides ou corrompues (<code>ERR</code>, <code>NaN</code>). 1) Écrire <code>charger_mesures(chemin)</code> renvoyant deux listes propres <code>(T, U)</code> en ignorant les lignes invalides grâce à <code>try / except ValueError</code>. 2) Écrire <code>moyenne_glissante(U, k)</code> qui lisse le signal sur une fenêtre de largeur $k$ en complexité <b>$\\mathcal{O}(n)$</b> (et non $\\mathcal{O}(nk)$ !).",
      hints: ["1) Ignorer les lignes vides ou commençant par <code>'#'</code>, vérifier <code>len(parts) == 2</code> et utiliser <code>try: t, u = float(parts[0]), float(parts[1])</code> + <code>not math.isnan(u)</code>.", "2) Pour passer de $\\mathcal{O}(nk)$ à $\\mathcal{O}(n)$, maintenir la somme de la fenêtre courante : <code>somme += U[i] - U[i - k]</code> !"],
      solution: `<pre class="code-block">import math

def charger_mesures(chemin):
    """Charge (T, U) depuis un CSV bruité en filtrant lignes invalides."""
    T, U = [], []
    with open(chemin, "r", encoding="utf-8") as f:
        for ligne in f:
            s = ligne.strip()
            if not s or s.startswith("#"):
                continue
            parts = s.split(",")
            if len(parts) != 2:
                continue
            try:
                t, u = float(parts[0]), float(parts[1])
                if not (math.isnan(t) or math.isnan(u)):
                    T.append(t)
                    U.append(u)
            except ValueError:
                continue   # Ignore en-tête texte ou 'ERR'
    return T, U

def moyenne_glissante(U, k):
    """Moyenne glissante de fenêtre k en O(n) par fenêtre coulissante."""
    assert 1 &lt;= k &lt;= len(U)
    somme = sum(U[:k])
    res = [somme / k]
    for i in range(k, len(U)):
        somme += U[i] - U[i - k]    # Mise à jour en O(1) !
        res.append(somme / k)
    return res</pre>`,
      tip: "La technique de la <b>fenêtre glissante</b> (<code>somme += U[i] - U[i - k]</code>) est un grand classique CNC : elle ramène le calcul d'une moyenne mobile de $\\mathcal{O}(nk)$ à $\\mathcal{O}(n)$ !",
      result: "\\bar{U}_i = \\bar{U}_{i-1} + \\frac{U_i - U_{i-k}}{k} \\implies \\mathcal{O}(n)" }
  ]
},

"i2-4": {
  formula: "A \\in \\mathcal{M}_{n,p}(\\mathbb{R}) : \\texttt{A.shape} = (n, p) \\;•\\; \\texttt{A * B} \\;(\\text{terme à terme}) \\;\\neq\\; \\texttt{A @ B} \\;(\\text{produit matriciel})",
  sections: [
    { id: "s1", title: "I. Tableaux NumPy (ndarray) : création, attributs & typage", type: "def", mins: 20, html: `<p>La bibliothèque <b>NumPy</b> (<code>import numpy as np</code>) fournit le type <code>ndarray</code> : tableau multidimensionnel de <b>taille fixe</b> et de <b>type homogène</b> (<code>float64</code>, <code>int64</code>, <code>uint8</code>, <code>bool</code>) stocké de façon contiguë en mémoire, permettant des calculs vectorisés compilés en C (10 à 100 fois plus rapides que les boucles Python !).</p>
<div class="callout def"><b>Création et attributs indispensables :</b>
<ul><li><b>Création :</b> <code>np.array([[1, 2], [3, 4]])</code>, <code>np.zeros((n, p))</code>, <code>np.ones((n, p))</code>, <code>np.eye(n)</code> (identité $I_n$), <code>np.arange(a, b, pas)</code>, <code>np.linspace(a, b, N)</code> ($N$ points régulièrement espacés de $a$ à $b$ <b>inclus</b> !).</li>
<li><b>Attributs :</b> <code>A.shape</code> (tuple des dimensions), <code>A.ndim</code> (nb axes), <code>A.size</code> (nb total d'éléments), <code>A.dtype</code> (type des éléments), <code>A.T</code> (transposée).</li></ul></div>
<pre class="code-block">import numpy as np

x = np.linspace(0, 2 * np.pi, 1000)   # 1000 points sur [0, 2*pi]
y = np.sin(x) * np.exp(-0.2 * x)      # Vectorisé : AUCUNE boucle for !
M = np.arange(1, 13).reshape((3, 4))  # Matrice 3x4 de 1 à 12</pre>` },

    { id: "s2", title: "II. Slicing, vues mémoire, vectorisation & algèbre linéaire", type: "thm", mins: 25, html: `<p>Sur un tableau 2D <code>M</code> de forme <code>(n, p)</code>, on indexe par <code>M[i, j]</code> : <code>M[i, :]</code> extrait la ligne $i$, <code>M[:, j]</code> la colonne $j$, et <code>M[a:b, c:d]</code> une sous-matrice. Le <b>masquage booléen</b> <code>M[M &gt; 0]</code> sélectionne directement tous les éléments vérifiant une condition.</p>
<div class="callout trap"><b>Les 3 pièges NumPy les plus fréquents aux concours :</b>
<ol><li><b>Vue vs Copie :</b> contrairement aux listes Python, un slice NumPy <code>B = A[1:4]</code> est une <b>vue</b> partageant la même mémoire que <code>A</code> ! Modifier <code>B[0]</code> modifie <code>A[1]</code>. Écrire <code>B = A[1:4].copy()</code> pour une copie indépendante.</li>
<li><b>Produit terme à terme vs Produit matriciel :</b> <code>A * B</code> multiplie coefficient par coefficient (Hadamard) ; le vrai <b>produit matriciel</b> s'écrit <code>A @ B</code> (ou <code>np.dot(A, B)</code>), et la puissance matricielle <code>np.linalg.matrix_power(A, k)</code> (jamais <code>A ** k</code> !).</li>
<li><b>Convention des axes :</b> <code>axis=0</code> agrège <b>verticalement</b> (le long des lignes $\\implies$ résultat <b>par colonne</b>) ; <code>axis=1</code> agrège <b>horizontalement</b> ($\\implies$ résultat <b>par ligne</b>).</li></ol></div>
<pre class="code-block"># Algèbre linéaire avec numpy.linalg
A = np.array([[2.0, 1.0], [1.0, 3.0]])
b = np.array([5.0, 10.0])
X = np.linalg.solve(A, b)   # Résout AX = b (plus précis/rapide que inv(A) @ b !)
det_A = np.linalg.det(A)</pre>` },

    { id: "s3", title: "III. Visualisation scientifique avec Matplotlib (pyplot)", type: "meth", mins: 20, html: `<p>Le module <b><code>matplotlib.pyplot</code></b> (<code>import matplotlib.pyplot as plt</code>) permet de tracer courbes, nuages de points, histogrammes et images. En TP comme à l'écrit, un graphe scientifique doit toujours comporter titres d'axes, légende et grille.</p>
<div class="callout meth"><b>Fonctions essentielles de <code>pyplot</code> :</b>
<ul><li><code>plt.plot(x, y, 'r--', label="...")</code> : courbe continue/pointillée ; <code>plt.scatter(x, y)</code> : nuage de points ; <code>plt.hist(data, bins=20)</code> : histogramme.</li>
<li><b>Habillage :</b> <code>plt.xlabel(...)</code>, <code>plt.ylabel(...)</code>, <code>plt.title(...)</code>, <code>plt.legend()</code>, <code>plt.grid(True)</code>, <code>plt.axis('equal')</code> (repère orthonormé pour cercles/trajectoires).</li>
<li><b>Multi-graphes &amp; export :</b> <code>fig, axes = plt.subplots(1, 2)</code>, <code>plt.savefig("fig.png")</code>, <code>plt.show()</code>.</li></ul></div>
<pre class="code-block">import numpy as np
import matplotlib.pyplot as plt

t = np.linspace(0, 10, 500)
plt.figure(figsize=(7, 4))
plt.plot(t, np.exp(-0.3 * t) * np.cos(2 * np.pi * t), label="Oscillateur amorti")
plt.plot(t, np.exp(-0.3 * t), "--", label="Enveloppe sup.")
plt.xlabel("Temps t (s)")
plt.ylabel("Élongation x(t)")
plt.title("Régime pseudo-périodique")
plt.legend()
plt.grid(True)
plt.show()</pre>` }
  ],
  colles: [
    { q: "Quelle est la différence entre <code>np.arange(0, 1, 0.2)</code> et <code>np.linspace(0, 1, 6)</code> ?", a: "<code>np.arange(a, b, pas)</code> fixe le <b>pas</b> et exclut la borne supérieure <code>b</code> (attention aux erreurs d'arrondi flottant sur le pas !). <code>np.linspace(a, b, N)</code> fixe le <b>nombre exact $N$ de points</b> et <b>inclut</b> les deux bornes $a$ et $b$ (préféré en calcul numérique et tracé de courbes)." },
    { q: "Pourquoi préfère-t-on <code>np.linalg.solve(A, b)</code> à <code>np.linalg.inv(A) @ b</code> pour résoudre $AX = b$ ?", a: "Calculer l'inverse complet $A^{-1}$ coûte environ 3 fois plus d'opérations que la factorisation LU / Gauss utilisée par <code>solve</code> et amplifie davantage les erreurs d'arrondi flottant lorsque $A$ est mal conditionnée." },
    { q: "Pour une matrice <code>M</code> de forme <code>(4, 3)</code>, quelle est la forme de <code>np.mean(M, axis=0)</code> et de <code>np.mean(M, axis=1)</code> ?", a: "<code>axis=0</code> réduit le premier axe (les 4 lignes), donc renvoie un vecteur de forme <code>(3,)</code> contenant la <b>moyenne de chaque colonne</b>. <code>axis=1</code> réduit le second axe (les 3 colonnes), donc renvoie un vecteur de forme <code>(4,)</code> contenant la <b>moyenne de chaque ligne</b>." }
  ],
  tds: [
    { id: "e1", lvl: 1, src: "CPGE Maroc MPSI · TP NumPy", mins: 15, title: "Vectorisation d'expressions mathématiques et tracé d'un filtre passe-bas",
      statement: "La fonction de transfert d'un filtre RC passe-bas d'ordre 1 est $H(f) = \\frac{1}{1 + j\\,f/f_c}$ avec $f_c = 1000\\,\\text{Hz}$. Écrire un script NumPy/Matplotlib qui : 1) génère $500$ fréquences en échelle logarithmique de $10\\,\\text{Hz}$ à $10^5\\,\\text{Hz}$ via <code>np.logspace</code> ; 2) calcule vectoriellement le gain en décibels $G_{\\text{dB}} = 20\\log_{10}|H(f)|$ et la phase $\\varphi(f)$ en degrés ; 3) trace le diagramme de Bode sur deux sous-graphes superposés.",
      hints: ["1) <code>f = np.logspace(1, 5, 500)</code>.", "2) Utiliser <code>1j</code> pour le nombre complexe $j$, <code>np.abs(H)</code>, <code>np.log10</code> et <code>np.angle(H, deg=True)</code>.", "3) Utiliser <code>ax.semilogx(...)</code> pour l'axe des fréquences logarithmique."],
      solution: `<pre class="code-block">import numpy as np
import matplotlib.pyplot as plt

fc = 1000.0
f = np.logspace(1, 5, 500)            # 10^1 à 10^5 Hz
H = 1.0 / (1.0 + 1j * (f / fc))       # Calcul vectorisé complexe
G_dB = 20.0 * np.log10(np.abs(H))
phi_deg = np.angle(H, deg=True)

fig, (ax1, ax2) = plt.subplots(2, 1, sharex=True, figsize=(7, 5))
ax1.semilogx(f, G_dB, label="Gain (dB)")
ax1.axvline(fc, color="r", linestyle="--", label="f_c = 1 kHz")
ax1.set_ylabel("G_dB (dB)")
ax1.grid(True, which="both")
ax1.legend()

ax2.semilogx(f, phi_deg, color="orange")
ax2.set_xlabel("Fréquence f (Hz)")
ax2.set_ylabel("Phase (deg)")
ax2.grid(True, which="both")
plt.suptitle("Diagramme de Bode — Filtre RC passe-bas")
plt.show()</pre>`,
      tip: "En NumPy, l'unité imaginaire s'écrit <code>1j</code> (et non <code>j</code>), et <code>np.logspace(a, b, N)</code> répartit uniformément les points en échelle logarithmique de $10^a$ à $10^b$ !",
      result: "G_{\\text{dB}}(f_c) = -3{,}01\\,\\text{dB} \\quad ; \\quad \\varphi(f_c) = -45^\\circ" },

    { id: "e2", lvl: 2, src: "CPGE Maroc MPSI · Masquage & Algèbre", mins: 18, title: "Normalisation matricielle, filtrage booléen et résolution d'un réseau électrique",
      statement: "1) Soit un tableau 2D <code>X</code> de forme <code>(n, p)</code>. Écrire en une expression vectorisée (sans boucle) la matrice centrée-réduite par colonne $Z_{i,j} = \\frac{X_{i,j} - \\mu_j}{\\sigma_j}$, puis remplacer toutes les valeurs aberrantes $|Z_{i,j}| \\gt 3$ par <code>0.0</code>. 2) Résoudre avec <code>np.linalg.solve</code> le système des lois de Kirchhoff : $3I_1 - I_2 = 12$, $-I_1 + 4I_2 - I_3 = 0$, $-I_2 + 2I_3 = 6$.",
      hints: ["1) Utiliser <code>np.mean(X, axis=0)</code> et <code>np.std(X, axis=0)</code> (le <i>broadcasting</i> aligne automatiquement la forme <code>(p,)</code> sur <code>(n, p)</code> !), puis <code>Z[np.abs(Z) &gt; 3] = 0.0</code>.", "2) Vérifier le résidu <code>np.linalg.norm(A @ I - E)</code>."],
      solution: `<pre class="code-block">import numpy as np

def normaliser_et_filtrer(X):
    """Centre-réduit chaque colonne et met à 0 les valeurs |Z| &gt; 3."""
    mu = np.mean(X, axis=0)
    sigma = np.std(X, axis=0)
    Z = (X - mu) / sigma          # Broadcasting (n, p) avec (p,)
    Z[np.abs(Z) &gt; 3.0] = 0.0      # Masquage booléen en place
    return Z

# Système électrique A @ I = E
A = np.array([[ 3.0, -1.0,  0.0],
              [-1.0,  4.0, -1.0],
              [ 0.0, -1.0,  2.0]])
E = np.array([12.0, 0.0, 6.0])
I = np.linalg.solve(A, E)
print("Courants (A) :", I, " | Résidu :", np.linalg.norm(A @ I - E))</pre>
<p>Résolution exacte : $I_1 = \\frac{90}{19} \\approx 4{,}74\\,\\text{A}$, $I_2 = \\frac{42}{19} \\approx 2{,}21\\,\\text{A}$, $I_3 = \\frac{78}{19} \\approx 4{,}11\\,\\text{A}$.</p>`,
      tip: "Le <b>broadcasting</b> NumPy permet de soustraire un vecteur ligne de forme <code>(p,)</code> à une matrice <code>(n, p)</code> sans aucune boucle ni duplication mémoire !",
      result: "I = A^{-1}E = \\left(\\frac{90}{19},\\; \\frac{42}{19},\\; \\frac{78}{19}\\right) \\approx (4{,}74,\\; 2{,}21,\\; 4{,}11)\\,\\text{A}" },

    { id: "e3", lvl: 3, src: "Classique Physique-Info · Moindres carrés", mins: 22, title: "Régression linéaire vectorisée et coefficient de détermination R²",
      statement: "On dispose de deux tableaux NumPy <code>x</code> et <code>y</code> de taille $n$ issus d'une expérience de physique ($y \\approx a\\,x + b$). 1) Rappeler les formules des moindres carrés pour la pente $a$ et l'ordonnée à l'origine $b$ minimisant $S(a, b) = \\sum_{i=1}^n (y_i - a x_i - b)^2$. 2) Écrire <code>regression_lineaire(x, y)</code> (100 % vectorisée, sans <code>np.polyfit</code>) renvoyant <code>(a, b, R2)</code> où $R^2 = 1 - \\frac{\\sum (y_i - \\hat{y}_i)^2}{\\sum (y_i - \\bar{y})^2}$. 3) Tracer le nuage expérimental et la droite ajustée.",
      hints: ["1) Annuler $\\frac{\\partial S}{\\partial a} = 0$ et $\\frac{\\partial S}{\\partial b} = 0$ donne $a = \\frac{\\operatorname{Cov}(x, y)}{\\operatorname{Var}(x)}$ et $b = \\bar{y} - a\\,\\bar{x}$.", "2) En vectorisé : <code>dx = x - np.mean(x)</code>, <code>dy = y - np.mean(y)</code>, <code>a = np.sum(dx * dy) / np.sum(dx * dx)</code>."],
      solution: `<pre class="code-block">import numpy as np
import matplotlib.pyplot as plt

def regression_lineaire(x, y):
    """Régression linéaire par moindres carrés : renvoie (a, b, R2)."""
    x = np.asarray(x, dtype=float)
    y = np.asarray(y, dtype=float)
    xm, ym = np.mean(x), np.mean(y)
    dx, dy = x - xm, y - ym
    a = np.sum(dx * dy) / np.sum(dx * dx)
    b = ym - a * xm
    y_hat = a * x + b
    ss_res = np.sum((y - y_hat) ** 2)
    ss_tot = np.sum(dy ** 2)
    R2 = 1.0 - ss_res / ss_tot
    return a, b, R2

# Exemple d'utilisation et affichage
x_exp = np.array([1.0, 2.0, 3.0, 4.0, 5.0])
y_exp = np.array([2.1, 3.9, 6.2, 7.9, 10.1])
a, b, R2 = regression_lineaire(x_exp, y_exp)
plt.scatter(x_exp, y_exp, label="Mesures")
plt.plot(x_exp, a * x_exp + b, "r-", label=f"y = {a:.2f}x + {b:.2f} (R²={R2:.4f})")
plt.xlabel("x"); plt.ylabel("y"); plt.legend(); plt.grid(True); plt.show()</pre>`,
      tip: "Utiliser <code>np.sum((x - xm) * (y - ym))</code> est beaucoup plus <b>stable numériquement</b> que la formule développée $\\overline{xy} - \\bar{x}\\bar{y}$ qui peut subir une annulation catastrophique !",
      result: "a = \\frac{\\sum (x_i - \\bar{x})(y_i - \\bar{y})}{\\sum (x_i - \\bar{x})^2} \\quad ; \\quad b = \\bar{y} - a\\,\\bar{x}" }
  ]
},

"i2-5": {
  formula: "L = 0{,}299\\,R + 0{,}587\\,V + 0{,}114\\,B \\quad ; \\quad (I * K)_{i,j} = \\sum_{u=-r}^{r}\\sum_{v=-r}^{r} I_{i+u,\\,j+v}\\,K_{u+r,\\,v+r}",
  sections: [
    { id: "s1", title: "I. Représentation matricielle d'une image numérique & piège uint8", type: "def", mins: 20, html: `<p>Une <b>image numérique matricielle</b> est un tableau de <b>pixels</b> de hauteur $H$ (nb de lignes) et de largeur $L$ (nb de colonnes). Attention aux conventions : <code>img[i, j]</code> désigne le pixel de <b>ligne $i$</b> (vers le bas, $0 \\le i \\lt H$) et de <b>colonne $j$</b> (vers la droite, $0 \\le j \\lt L$).</p>
<div class="callout def"><b>Les 3 formats classiques d'images en NumPy :</b>
<ul><li><b>Image binaire (noir &amp; blanc pur) :</b> tableau 2D <code>(H, L)</code> de booléens ou d'entiers $\\{0, 1\\}$ (ou $\\{0, 255\\}$).</li>
<li><b>Image en niveaux de gris :</b> matrice 2D <code>(H, L)</code> d'entiers <code>uint8</code> dans $[0, 255]$ ($0$ = noir, $255$ = blanc). Taille mémoire non compressée : $H \\times L$ octets.</li>
<li><b>Image couleur RVB :</b> tableau 3D <code>(H, L, 3)</code> de type <code>uint8</code> (ou <code>float</code> dans $[0, 1]$), où <code>img[i, j, 0]</code> = Rouge, <code>1</code> = Vert, <code>2</code> = Bleu. Taille : $3\\,H\\,L$ octets.</li></ul></div>
<div class="callout trap"><b>PIÈGE N° 1 AU CNC — Débordement <code>uint8</code> (arithmétique modulo 256) :</b><br/>
Si <code>a = np.uint8(200)</code> et <code>b = np.uint8(100)</code>, alors <code>a + b</code> vaut <b><code>44</code></b> ($300 \\bmod 256$) et <code>b - a</code> vaut <b><code>156</code></b> ($-100 \\bmod 256$) ! Avant <b>tout calcul</b> (luminance, différence, convolution), convertir en <code>float</code> (<code>img.astype(float)</code>), puis borner et reconvertir à la fin : <code>np.clip(res, 0, 255).astype(np.uint8)</code> !</div>` },

    { id: "s2", title: "II. Opérations point à point, luminance, seuillage & géométrie", type: "meth", mins: 25, html: `<p>Les traitements <b>point à point</b> calculent chaque pixel de sortie uniquement à partir du pixel de même position $(i, j)$ dans l'image source :</p>
<div class="callout meth"><b>Traitements classiques exigibles en MPSI Maroc :</b>
<ul><li><b>Conversion RVB $\\to$ Niveaux de gris (luminance perceptuelle CCIR 601) :</b> l'œil humain étant bien plus sensible au vert qu'au bleu, on pondère par $L = 0{,}299\\,R + 0{,}587\\,V + 0{,}114\\,B$ (au lieu de la simple moyenne $(R+V+B)/3$).</li>
<li><b>Négatif :</b> $p' = 255 - p$. <b>Seuillage (binarisation) de seuil $s$ :</b> $p' = 255$ si $p \\ge s$, sinon $0$.</li>
<li><b>Transformations géométriques :</b> miroir horizontal <code>img[:, ::-1]</code> (colonne $j \\mapsto L - 1 - j$) ; miroir vertical <code>img[::-1, :]</code> (ligne $i \\mapsto H - 1 - i$) ; rotation $+90^\\circ$ horaire : nouvelle image $(L, H)$ telle que <code>rot[j, H - 1 - i] = img[i, j]</code> ; rotation $90^\\circ$ anti-horaire : <code>rot[L - 1 - j, i] = img[i, j]</code>.</li></ul></div>
<pre class="code-block">import numpy as np

def rvb_vers_gris(img):
    """Convertit une image RVB (H, L, 3) en niveaux de gris (H, L) uint8."""
    f = img.astype(float)
    gris = 0.299 * f[:, :, 0] + 0.587 * f[:, :, 1] + 0.114 * f[:, :, 2]
    return np.clip(np.round(gris), 0, 255).astype(np.uint8)

def seuillage(gris, s):
    """Binarise une image en niveaux de gris au seuil s."""
    return np.where(gris &gt;= s, 255, 0).astype(np.uint8)</pre>` },

    { id: "s3", title: "III. Filtres spatiaux par convolution 2D & détection de contours", type: "thm", mins: 25, html: `<p>Un <b>filtre spatial linéaire</b> remplace chaque pixel $(i, j)$ par une combinaison linéaire de son voisinage pondérée par une petite matrice appelée <b>noyau (ou masque) de convolution</b> $K$ de taille $(2r+1)\\times(2r+1)$ (souvent $3\\times 3$, soit $r = 1$).</p>
<div class="callout thm"><b>Noyaux fondamentaux à connaître par cœur :</b>
<ul><li><b>Filtre moyenneur (flou / débruitage) :</b> $K_{\\text{moy}} = \\frac{1}{9}\\begin{pmatrix}1 & 1 & 1\\\\ 1 & 1 & 1\\\\ 1 & 1 & 1\\end{pmatrix}$ (somme des coefficients $= 1$ pour préserver la luminosité moyenne !).</li>
<li><b>Filtre gaussien $3\\times 3$ :</b> $K_{\\text{gauss}} = \\frac{1}{16}\\begin{pmatrix}1 & 2 & 1\\\\ 2 & 4 & 2\\\\ 1 & 2 & 1\\end{pmatrix}$.</li>
<li><b>Détection de contours (Opérateur de Sobel) :</b> approxime le gradient spatial horizontal $G_x$ (contours verticaux) et vertical $G_y$ (contours horizontaux) :
$$K_x = \\begin{pmatrix}-1 & 0 & 1\\\\ -2 & 0 & 2\\\\ -1 & 0 & 1\\end{pmatrix}, \\quad K_y = \\begin{pmatrix}-1 & -2 & -1\\\\ 0 & 0 & 0\\\\ 1 & 2 & 1\\end{pmatrix}, \\quad G = \\sqrt{G_x^2 + G_y^2}$$
(somme des coefficients $= 0$ : réponse nulle dans les zones uniformes, forte sur les transitions nettes !).</li></ul></div>` }
  ],
  colles: [
    { q: "Pourquoi la somme des coefficients d'un noyau de flou vaut-elle $1$, alors que celle d'un noyau détecteur de contours (Sobel, Laplacien) vaut $0$ ?", a: "Pour un filtre passe-bas (flou), une image uniforme de niveau $c$ doit rester égale à $c$, ce qui impose $\\sum K_{u,v} = 1$. Pour un détecteur de contours (dérivée discrète), une zone uniforme sans contour doit donner une réponse <b>nulle</b> ($0$), ce qui impose $\\sum K_{u,v} = 0$." },
    { q: "Que se passe-t-il si l'on calcule <code>(img[:, :, 0] + img[:, :, 1] + img[:, :, 2]) // 3</code> directement sur un tableau <code>uint8</code> ?", a: "La somme des trois composantes <code>uint8</code> déborde modulo 256 dès que $R + V + B \\ge 256$ (par exemple un pixel blanc $(255, 255, 255)$ donne $(765 \\bmod 256) // 3 = 253 // 3 = 84$, gris foncé au lieu de blanc !). Il faut impérativement convertir en <code>int</code> ou <code>float</code> avant d'additionner." },
    { q: "Pourquoi le filtre médian est-il bien plus efficace que le filtre moyenneur face à un bruit « poivre et sel » (pixels isolés à 0 ou 255) ?", a: "Le filtre moyenneur étale la valeur aberrante $0$ ou $255$ sur les 9 pixels voisins (flou + tache grise), alors que la médiane d'un voisinage $3\\times 3$ ignore complètement les valeurs extrêmes isolées tout en préservant la netteté des contours !" }
  ],
  tds: [
    { id: "e1", lvl: 1, src: "CPGE Maroc MPSI · TP Images", mins: 15, title: "Histogramme des niveaux de gris et étirement de contraste",
      statement: "Soit une image en niveaux de gris <code>gris</code> de type <code>uint8</code> et de forme <code>(H, L)</code>. 1) Écrire <code>histogramme(gris)</code> renvoyant un tableau de 256 entiers donnant le nombre de pixels de chaque intensité (en $\\mathcal{O}(HL)$). 2) Écrire <code>etirer_contraste(gris)</code> qui applique la transformation affine $p' = 255\\,\\frac{p - p_{\\min}}{p_{\\max} - p_{\\min}}$ si $p_{\\max} \\gt p_{\\min}$.",
      hints: ["1) Parcourir les pixels et incrémenter <code>H[gris[i, j]] += 1</code>.", "2) Convertir en <code>float</code> avant la soustraction et la division, puis revenir en <code>uint8</code> !"],
      solution: `<pre class="code-block">import numpy as np

def histogramme(gris):
    """Calcule l'histogramme sur 256 niveaux en O(H*L)."""
    hist = np.zeros(256, dtype=int)
    H, L = gris.shape
    for i in range(H):
        for j in range(L):
            hist[gris[i, j]] += 1
    return hist

def etirer_contraste(gris):
    """Étire linéairement la dynamique de [p_min, p_max] vers [0, 255]."""
    f = gris.astype(float)
    pmin, pmax = np.min(f), np.max(f)
    if pmax == pmin:
        return gris.copy()
    etiree = 255.0 * (f - pmin) / (pmax - pmin)
    return np.clip(np.round(etiree), 0, 255).astype(np.uint8)</pre>`,
      tip: "Toujours gérer le cas limite d'une image uniforme (<code>pmax == pmin</code>) pour éviter une division par zéro lors de l'étirement de contraste !",
      result: "p' = \\operatorname{round}\\!\\left(255\\,\\frac{p - p_{\\min}}{p_{\\max} - p_{\\min}}\\right) \\quad (\\mathcal{O}(HL))" },

    { id: "e2", lvl: 2, src: "CPGE Maroc MPSI · Géométrie image", mins: 18, title: "Rotations de 90° (horaire / anti-horaire) et réduction par blocs 2×2",
      statement: "Soit une image couleur RVB <code>img</code> de forme <code>(H, L, 3)</code>. 1) Écrire sans <code>np.rot90</code> les fonctions <code>rotation_90_horaire(img)</code> et <code>rotation_90_antihoraire(img)</code>. 2) Écrire <code>reduire_moitie(img)</code> qui divise par 2 la hauteur et la largeur en remplaçant chaque bloc $2\\times 2$ par sa moyenne couleur (en évitant tout débordement <code>uint8</code>).",
      hints: ["1) Une image de forme <code>(H, L, 3)</code> tournée de $90^\\circ$ a pour nouvelle forme <code>(L, H, 3)</code> ! Vérifier sur le coin haut-gauche $(0, 0)$ : en horaire il va en haut-droite $(0, H-1)$.", "2) Slicing vectorisé sur les 4 coins de chaque bloc $2\\times 2$ : <code>f[0:2*h:2, 0:2*l:2]</code>, etc."],
      solution: `<pre class="code-block">import numpy as np

def rotation_90_horaire(img):
    """Tourne img (H, L, 3) de 90° sens horaire -&gt; forme (L, H, 3)."""
    H, L, C = img.shape
    res = np.zeros((L, H, C), dtype=img.dtype)
    for i in range(H):
        for j in range(L):
            res[j, H - 1 - i] = img[i, j]
    return res

def rotation_90_antihoraire(img):
    """Tourne img (H, L, 3) de 90° sens anti-horaire -&gt; forme (L, H, 3)."""
    H, L, C = img.shape
    res = np.zeros((L, H, C), dtype=img.dtype)
    for i in range(H):
        for j in range(L):
            res[L - 1 - j, i] = img[i, j]
    return res

def reduire_moitie(img):
    """Sous-échantillonne par moyenne de blocs 2x2 sans overflow uint8."""
    H, L = img.shape[0] // 2, img.shape[1] // 2
    f = img[:2*H, :2*L].astype(float)
    moy = (f[0::2, 0::2] + f[0::2, 1::2] + f[1::2, 0::2] + f[1::2, 1::2]) / 4.0
    return np.round(moy).astype(np.uint8)</pre>`,
      tip: "En examen écrit, vérifiez TOUJOURS votre formule d'indices de rotation sur les 2 coins $(0, 0)$ et $(0, L-1)$ : cela élimine 100 % des erreurs de sens horaire / anti-horaire !",
      result: "\\text{Horaire : } (i, j) \\mapsto (j,\\; H-1-i) \\quad ; \\quad \\text{Anti-horaire : } (i, j) \\mapsto (L-1-j,\\; i)" },

    { id: "e3", lvl: 3, src: "Annales CNC · Convolution & Sobel", mins: 25, title: "Convolution 2D générique et détecteur de contours de Sobel",
      statement: "1) Écrire <code>convoluer(gris, K)</code> appliquant un noyau carré $K$ de taille impaire $(2r+1)\\times(2r+1)$ sur les pixels intérieurs d'une image en niveaux de gris (les bords d'épaisseur $r$ sont laissés à $0$) et renvoyant un tableau de <code>float</code>. 2) En déduire <code>detecter_contours_sobel(gris, seuil)</code> qui calcule $G = \\sqrt{G_x^2 + G_y^2}$, normalise $G$ sur $[0, 255]$ puis applique un seuillage binaire. Donner la complexité.",
      hints: ["1) Utiliser une fenêtre vectorisée <code>gris_f[i-r:i+r+1, j-r:j+r+1] * K</code> puis <code>np.sum(...)</code> (ou double boucle interne).", "2) Attention : ne pas clipper $G_x$ et $G_y$ à $[0, 255]$ avant de calculer $\\sqrt{G_x^2 + G_y^2}$ car $G_x$ et $G_y$ peuvent être <b>négatifs</b> !"],
      solution: `<pre class="code-block">import numpy as np

def convoluer(gris, K):
    """Applique le noyau carré K (2r+1)x(2r+1) en float ; bords à 0."""
    H, L = gris.shape
    m = K.shape[0]
    assert m == K.shape[1] and m % 2 == 1
    r = m // 2
    img_f = gris.astype(float)
    out = np.zeros((H, L), dtype=float)
    for i in range(r, H - r):
        for j in range(r, L - r):
            fenetre = img_f[i - r : i + r + 1, j - r : j + r + 1]
            out[i, j] = np.sum(fenetre * K)
    return out

def detecter_contours_sobel(gris, seuil):
    """Détection de contours par gradient de Sobel puis seuillage."""
    Kx = np.array([[-1, 0, 1], [-2, 0, 2], [-1, 0, 1]], dtype=float)
    Ky = np.array([[-1, -2, -1], [0, 0, 0], [1, 2, 1]], dtype=float)
    Gx = convoluer(gris, Kx)
    Gy = convoluer(gris, Ky)
    G = np.sqrt(Gx * Gx + Gy * Gy)
    gmax = np.max(G)
    if gmax &gt; 0:
        G = 255.0 * G / gmax
    return np.where(G &gt;= seuil, 255, 0).astype(np.uint8)</pre>
<p><b>Complexité :</b> pour une image $H\\times L$ et un noyau $m\\times m$, la convolution effectue $\\mathcal{O}(H\\cdot L\\cdot m^2)$ opérations (pour Sobel $3\\times 3$, c'est linéaire $\\mathcal{O}(HL)$ en le nombre de pixels).</p>`,
      tip: "Ne JAMAIS reconvertir <code>Gx</code> ou <code>Gy</code> en <code>uint8</code> avant de calculer la norme $G = \\sqrt{G_x^2 + G_y^2}$ : les gradients négatifs (transitions clair $\\to$ sombre) seraient détruits !",
      result: "G_{i,j} = \\sqrt{(I * K_x)_{i,j}^2 + (I * K_y)_{i,j}^2} \\quad ; \\quad \\mathcal{O}(H\\,L\\,m^2)" }
  ]
},

/* ============================================================================
   PARTIE 3 · ALGORITHMIQUE CLASSIQUE & INGÉNIERIE NUMÉRIQUE
   ============================================================================ */
"i3-1": {
  formula: "\\text{Dichotomie : } \\mathcal{O}(\\log n) \\;•\\; \\text{Insertion / Sélection : } \\mathcal{O}(n^2) \\;•\\; \\text{Fusion / Rapide (moy.) : } \\mathcal{O}(n\\log n)",
  sections: [
    { id: "s1", title: "I. Recherche séquentielle & Recherche dichotomique", type: "def", mins: 20, html: `<p>Pour chercher une valeur $x$ dans un tableau <code>T</code> de taille $n$ :</p>
<div class="callout def"><ul><li><b>Recherche séquentielle (tableau quelconque) :</b> on parcourt les éléments de $0$ à $n-1$ $\\implies$ pire cas <b>$\\mathcal{O}(n)$</b> (optimal sans hypothèse d'ordre).</li>
<li><b>Recherche dichotomique (PRÉCONDITION : <code>T</code> trié par ordre croissant) :</b> on maintient un intervalle $[g, d]$ contenant $x$ s'il existe, on teste le milieu $m = (g + d) \\mathbin{//} 2$ et on élimine la moitié inutile à chaque tour !</li></ul></div>
<pre class="code-block">def recherche_dichotomique(T, x):
    """Renvoie un indice i tel que T[i] == x, ou -1 si absent (T trié). O(log n)."""
    g, d = 0, len(T) - 1
    while g &lt;= d:
        m = (g + d) // 2
        if T[m] == x:
            return m
        elif T[m] &lt; x:
            g = m + 1
        else:
            d = m - 1
    return -1</pre>
<div class="callout demo"><b>Preuve complète de la dichotomie :</b>
<ul><li><b>Variant :</b> $v = d - g + 1 \\in \\mathbb{N}$ diminue strictement (et est au moins divisé par 2) car $g \\le m \\le d$ et l'on pose $g \\leftarrow m + 1$ ou $d \\leftarrow m - 1$ $\\implies$ au plus $\\lfloor\\log_2 n\\rfloor + 1 = \\mathbf{\\mathcal{O}(\\log n)}$ tours (pour $n = 10^6$, au plus 20 comparaisons !).</li>
<li><b>Invariant :</b> si $x \\in T$, alors $x \\in T[g..d]$. À la sortie ($g \\gt d$), l'intervalle est vide donc $x \\notin T$.</li></ul></div>` },

    { id: "s2", title: "II. Tris quadratiques en place : Sélection & Insertion", type: "thm", mins: 25, html: `<p>Un tri est dit <b>en place</b> s'il utilise $\\mathcal{O}(1)$ mémoire auxiliaire (modifie <code>T</code> directement), et <b>stable</b> s'il conserve l'ordre relatif initial des éléments égaux.</p>
<div class="callout thm"><b>1. Tri par sélection (Selection Sort) :</b> à l'étape $i$, on cherche l'indice du minimum de $T[i..n-1]$ et on l'échange avec $T[i]$.
<ul><li><b>Invariant :</b> $T[0..i-1]$ est trié et tous ses éléments sont $\\le$ à ceux de $T[i..n-1]$.</li>
<li><b>Complexité :</b> exactement $\\frac{n(n-1)}{2}$ comparaisons $\\implies \\mathbf{\\Theta(n^2)}$ dans <b>tous</b> les cas (même si déjà trié !), en place $\\mathcal{O}(1)$, <b>instable</b>.</li></ul>
<b>2. Tri par insertion (Insertion Sort) :</b> à l'étape $i$, on insère $x = T[i]$ à sa place dans la partie déjà triée $T[0..i-1]$ par décalages vers la droite.
<ul><li><b>Invariant :</b> $T[0..i-1]$ est trié (permutation des $i$ premiers éléments initiaux).</li>
<li><b>Complexité :</b> pire cas (ordre décroissant) <b>$\\mathcal{O}(n^2)$</b>, <b>meilleur cas (déjà trié) $\\mathcal{O}(n)$</b> ! En place $\\mathcal{O}(1)$, <b>stable</b>. Très efficace sur petits tableaux ou tableaux presque triés.</li></ul></div>` },

    { id: "s3", title: "III. Tris « Diviser pour régner » : Fusion & Rapide + Bilan", type: "meth", mins: 25, html: `<p>Tout algorithme de tri fondé uniquement sur des comparaisons entre éléments nécessite au moins $\\Omega(n\\log n)$ comparaisons dans le pire cas (car $\\log_2(n!) \\sim n\\log_2 n$). Deux algorithmes atteignent cette borne optimale par <i>Diviser pour régner</i> :</p>
<div class="callout meth"><b>1. Tri fusion (Merge Sort) :</b> coupe la liste en deux moitiés, trie récursivement, puis fusionne deux listes triées en $\\mathcal{O}(n)$.
<ul><li>Récurrence : $T(n) = 2\\,T(n/2) + \\mathcal{O}(n) \\implies \\mathbf{\\mathcal{O}(n\\log n)}$ dans <b>TOUS les cas</b> (meilleur, moyen, pire) !</li>
<li><b>Stable</b> (en utilisant <code>&lt;=</code> dans la fusion), mais nécessite $\\mathcal{O}(n)$ d'espace auxiliaire.</li></ul>
<b>2. Tri rapide (Quicksort) :</b> choisit un <b>pivot</b> $p$, partitionne le tableau en $\\le p$ et $\\gt p$ en $\\mathcal{O}(n)$, puis trie récursivement chaque partie.
<ul><li><b>Complexité :</b> <b>$\\mathcal{O}(n\\log n)$ en moyenne</b>, en place (pile d'appels $\\mathcal{O}(\\log n)$ en moyenne), instable.</li>
<li><b>Piège pire cas :</b> si le pivot est toujours le min ou le max (ex. tableau déjà trié avec pivot = dernier élément), on a $T(n) = T(n-1) + \\mathcal{O}(n) \\implies \\mathbf{\\mathcal{O}(n^2)}$ ! Remède : <b>pivot aléatoire</b> ou médiane de trois.</li></ul>
<b>En Python :</b> <code>L.sort()</code> (en place) et <code>sorted(L)</code> (nouvelle liste) implémentent <b>Timsort</b> (hybride fusion + insertion), garanti $\\mathcal{O}(n\\log n)$ pire cas et stable.</div>` }
  ],
  colles: [
    { q: "Dans la recherche dichotomique, que se passe-t-il si l'on écrit <code>g = m</code> ou <code>d = m</code> au lieu de <code>g = m + 1</code> / <code>d = m - 1</code> ?", a: "Le variant $d - g + 1$ ne décroît plus strictement lorsque $d = g + 1$ (car $m = (g + g + 1)//2 = g$, donc <code>g = m</code> ne change rien) : cela provoque une <b>boucle infinie</b> !" },
    { q: "Comparer le comportement du tri par insertion et du tri rapide (avec pivot fixe en fin de tableau) sur un tableau <b>déjà trié</b>.", a: "C'est un contraste saisissant : le <b>tri par insertion</b> atteint son meilleur cas en <b>$\\mathcal{O}(n)$</b> (une seule comparaison par élément, aucun décalage), alors que le <b>tri rapide à pivot fixe</b> tombe dans son <b>pire cas $\\mathcal{O}(n^2)$</b> car chaque partition produit un côté de taille $n-1$ et un côté vide !" },
    { q: "Pourquoi dit-on qu'aucun tri par comparaisons ne peut être strictement meilleur que $\\mathcal{O}(n\\log n)$ dans le pire cas ?", a: "Il existe $n!$ permutations possibles de $n$ éléments distincts. Un arbre de décision binaire de hauteur $h$ (où chaque nœud est une comparaison binaire) possède au plus $2^h$ feuilles : pour distinguer toutes les permutations, il faut $2^h \\ge n!$, d'où $h \\ge \\log_2(n!) \\sim n\\log_2 n$ (formule de Stirling)." }
  ],
  tds: [
    { id: "e1", lvl: 1, src: "CPGE Maroc MPSI · Dichotomie", mins: 16, title: "Dichotomie : première occurrence et comptage d'un élément dans un tableau trié",
      statement: "Soit <code>T</code> un tableau trié pouvant contenir des doublons. 1) Écrire <code>premiere_occurrence(T, x)</code> renvoyant le <b>plus petit indice</b> $i$ tel que $T[i] = x$ (ou $-1$ si absent) en $\\mathcal{O}(\\log n)$. 2) De même pour <code>derniere_occurrence(T, x)</code> et en déduire le nombre d'occurrences de $x$ dans <code>T</code> en $\\mathcal{O}(\\log n)$.",
      hints: ["1) Lorsque <code>T[m] == x</code>, enregistrer <code>res = m</code> mais <b>continuer à chercher à gauche</b> en posant <code>d = m - 1</code> !", "2) Pour la dernière occurrence, continuer à droite (<code>g = m + 1</code>). Le nombre d'occurrences vaut alors <code>der - prem + 1</code>."],
      solution: `<pre class="code-block">def premiere_occurrence(T, x):
    """Plus petit indice i tel que T[i] == x, ou -1. Complexité O(log n)."""
    g, d = 0, len(T) - 1
    res = -1
    while g &lt;= d:
        m = (g + d) // 2
        if T[m] == x:
            res = m
            d = m - 1      # On cherche encore plus à gauche
        elif T[m] &lt; x:
            g = m + 1
        else:
            d = m - 1
    return res

def derniere_occurrence(T, x):
    """Plus grand indice i tel que T[i] == x, ou -1. Complexité O(log n)."""
    g, d = 0, len(T) - 1
    res = -1
    while g &lt;= d:
        m = (g + d) // 2
        if T[m] == x:
            res = m
            g = m + 1      # On cherche encore plus à droite
        elif T[m] &lt; x:
            g = m + 1
        else:
            d = m - 1
    return res

def nb_occurrences_trie(T, x):
    p = premiere_occurrence(T, x)
    return 0 if p == -1 else derniere_occurrence(T, x) - p + 1</pre>`,
      tip: "Faire une dichotomie standard puis reculer linéairement <code>while T[i] == x: i -= 1</code> dégraderait la complexité à $\\mathcal{O}(n)$ si tous les éléments valent $x$ ! Deux dichotomies garantissent $\\mathcal{O}(\\log n)$ même dans le pire cas.",
      result: "\\text{nb\\_occ} = i_{\\text{der}} - i_{\\text{prem}} + 1 \\quad \\text{en } \\mathcal{O}(\\log n) \\text{ garanti}" },

    { id: "e2", lvl: 2, src: "CPGE Maroc MPSI · Tris en place", mins: 20, title: "Implémentation et preuve par invariant des tris par sélection et par insertion",
      statement: "1) Écrire en place <code>tri_selection(T)</code> et <code>tri_insertion(T)</code>. 2) Formuler précisément l'invariant de boucle externe de <code>tri_insertion</code> et prouver sa conservation. 3) Sur une liste déjà triée de $n$ éléments, combien de comparaisons effectue chaque algorithme ?",
      hints: ["1) Dans le tri par insertion, sauvegarder <code>cle = T[i]</code> puis décaler les éléments strictement supérieurs avec <code>while j &gt;= 0 and T[j] &gt; cle:</code> (attention au court-circuit !).", "3) Sélection : toujours $\\frac{n(n-1)}{2}$ ; Insertion : exactement $n - 1$."],
      solution: `<pre class="code-block">def tri_selection(T):
    """Tri par sélection en place : Theta(n^2) dans tous les cas."""
    n = len(T)
    for i in range(n - 1):
        i_min = i
        for j in range(i + 1, n):
            if T[j] &lt; T[i_min]:
                i_min = j
        T[i], T[i_min] = T[i_min], T[i]

def tri_insertion(T):
    """Tri par insertion en place, stable : O(n^2) pire cas, O(n) meilleur cas."""
    for i in range(1, len(T)):
        cle = T[i]
        j = i - 1
        # Court-circuit : j &gt;= 0 TOUJOURS à gauche !
        # Stricte inégalité T[j] &gt; cle =&gt; garantit la stabilité !
        while j &gt;= 0 and T[j] &gt; cle:
            T[j + 1] = T[j]
            j -= 1
        T[j + 1] = cle</pre>
<p><b>Preuve de <code>tri_insertion</code> :</b> Invariant $\\mathcal{I}_i$ : au début du tour $i$, la sous-liste $T[0..i-1]$ est triée et contient les mêmes éléments (avec multiplicités) qu'initialement. <i>Init ($i=1$) :</i> $T[0..0]$ (1 élément) est trivialement trié. <i>Conservation :</i> la boucle <code>while</code> décale d'un cran vers la droite tous les éléments $\\gt \\text{cle}$ puis place <code>cle</code> en $j+1$ : $T[0..i]$ est alors trié. <i>Conclusion ($i=n$) :</i> $T[0..n-1]$ est trié.<br/>
<b>Tableau déjà trié :</b> Sélection fait $\\frac{n(n-1)}{2}$ comparaisons ; Insertion fait seulement $n - 1$ comparaisons (la boucle <code>while</code> ne s'exécute jamais).</p>`,
      tip: "Utiliser une inégalité stricte <code>T[j] &gt; cle</code> (et non <code>&gt;=</code>) dans le tri par insertion est ce qui assure sa <b>stabilité</b> (et évite des décalages inutiles sur les doublons) !",
      result: "\\text{Déjà trié : Sélection } \\frac{n(n-1)}{2} \\;\\text{vs}\\; \\text{Insertion } n-1" },

    { id: "e3", lvl: 3, src: "Annales CNC · Tri Fusion & Quicksort", mins: 25, title: "Implémentation complète du Tri Fusion et du Tri Rapide (pivot aléatoire)",
      statement: "1) Écrire <code>fusion(L1, L2)</code> en $\\mathcal{O}(|L_1| + |L_2|)$ (sans <code>pop(0)</code>) puis <code>tri_fusion(L)</code> ; prouver pour $n = 2^k$ que sa complexité vaut $\\mathcal{O}(n\\log n)$. 2) Écrire <code>partition(T, g, d)</code> (avec choix d'un pivot aléatoire placé en <code>T[d]</code>) puis <code>tri_rapide(T, g, d)</code> en place.",
      hints: ["1) Utiliser deux indices <code>i, j</code> dans <code>fusion</code> et comparer avec <code>&lt;=</code> pour préserver la stabilité.", "2) Tirer <code>p_idx = random.randint(g, d)</code>, échanger <code>T[p_idx]</code> avec <code>T[d]</code>, puis partitionner selon Lomuto."],
      solution: `<pre class="code-block">import random

def fusion(L1, L2):
    """Fusionne deux listes triées en O(n1 + n2), stable (&lt;=)."""
    res, i, j = [], 0, 0
    while i &lt; len(L1) and j &lt; len(L2):
        if L1[i] &lt;= L2[j]:
            res.append(L1[i]); i += 1
        else:
            res.append(L2[j]); j += 1
    res.extend(L1[i:])
    res.extend(L2[j:])
    return res

def tri_fusion(L):
    """Tri fusion en O(n log n) garanti dans tous les cas."""
    if len(L) &lt;= 1:
        return L.copy()
    m = len(L) // 2
    return fusion(tri_fusion(L[:m]), tri_fusion(L[m:]))

def partition(T, g, d):
    """Partition de Lomuto avec pivot aléatoire ; renvoie l'indice final du pivot."""
    p_idx = random.randint(g, d)
    T[p_idx], T[d] = T[d], T[p_idx]
    pivot = T[d]
    i = g
    for j in range(g, d):
        if T[j] &lt;= pivot:
            T[i], T[j] = T[j], T[i]
            i += 1
    T[i], T[d] = T[d], T[i]
    return i

def tri_rapide(T, g=0, d=None):
    """Tri rapide en place en O(n log n) en espérance."""
    if d is None:
        d = len(T) - 1
    if g &lt; d:
        p = partition(T, g, d)
        tri_rapide(T, g, p - 1)
        tri_rapide(T, p + 1, d)</pre>
<p><b>Preuve pour $n = 2^k$ (Tri fusion) :</b> $T(2^k) = 2\\,T(2^{k-1}) + c\\,2^k$. En divisant par $2^k$, on pose $u_k = T(2^k)/2^k$ : $u_k = u_{k-1} + c$, suite arithmétique donc $u_k = u_0 + c\\,k \\implies T(n) = n\\,T(1) + c\\,n\\log_2 n = \\mathbf{\\mathcal{O}(n\\log n)}$.</p>`,
      tip: "La démonstration par changement de suite $u_k = \\frac{T(2^k)}{2^k}$ (qui devient arithmétique de raison $c$) est la preuve exacte attendue au CNC pour $T(n) = 2T(n/2) + cn$ !",
      result: "T(2^k) = 2\\,T(2^{k-1}) + c\\,2^k \\implies T(n) = \\mathcal{O}(n\\log n)" }
  ]
},

"i3-2": {
  formula: "\\text{Newton : } x_{n+1} = x_n - \\frac{f(x_n)}{f'(x_n)} \\;•\\; \\text{Euler : } y_{k+1} = y_k + h\\,f(t_k, y_k) \\;•\\; \\text{Gauss : } \\mathcal{O}(n^3)",
  sections: [
    { id: "s1", title: "I. Résolution numérique de f(x) = 0 : Dichotomie, Newton & Sécante", type: "thm", mins: 25, html: `<p>Pour approcher une racine $\\alpha$ d'une équation non linéaire $f(x) = 0$ à la précision $\\varepsilon \\gt 0$ :</p>
<div class="callout thm"><b>Les 3 méthodes exigibles en CPGE Maroc MPSI :</b>
<ol><li><b>Dichotomie</b> ($f$ continue sur $[a, b]$, $f(a)f(b) \\le 0$) : par le TVI, l'intervalle est divisé par 2 à chaque étape. Convergence <b>toujours garantie</b>, mais <b>linéaire</b> : $|x_n - \\alpha| \\le \\frac{b-a}{2^n} \\le \\varepsilon \\iff n \\ge \\log_2\\!\\left(\\frac{b-a}{\\varepsilon}\\right)$ (~3,3 itérations par décimale).</li>
<li><b>Méthode de Newton-Raphson</b> ($f$ de classe $\\mathcal{C}^2$, $f'(\\alpha) \\neq 0$) : on remplace $f$ par sa tangente en $x_n$ :
$$x_{n+1} = x_n - \\frac{f(x_n)}{f'(x_n)}$$
Convergence locale <b>quadratique</b> ($|e_{n+1}| \\approx C\\,e_n^2$ : le nombre de décimales exactes <b>double</b> à chaque itération !). <i>Risques :</i> nécessite $f'$, peut diverger si $x_0$ est loin de $\\alpha$ ou si $f'(x_n) \\approx 0$ $\\implies$ toujours fixer un garde-fou <code>max_iter</code> !</li>
<li><b>Méthode de la sécante :</b> quand $f'$ est inconnue ou coûteuse, on remplace $f'(x_n)$ par le taux d'accroissement entre $x_{n-1}$ et $x_n$ :
$$x_{n+1} = x_n - f(x_n)\\,\\frac{x_n - x_{n-1}}{f(x_n) - f(x_{n-1})}$$
Convergence super-linéaire d'ordre $\\varphi = \\frac{1+\\sqrt{5}}{2} \\approx 1{,}618$.</li></ol></div>` },

    { id: "s2", title: "II. Intégration numérique : Rectangles, Trapèzes & Simpson", type: "thm", mins: 25, html: `<p>On approche $I = \\int_a^b f(t)\\,\\mathrm{d}t$ sur une subdivision régulière de $n$ sous-intervalles de pas $h = \\frac{b-a}{n}$ et de nœuds $x_k = a + k\\,h$ ($0 \\le k \\le n$) :</p>
<div class="callout thm"><b>Formules composites et ordres d'erreur (au pas $h = (b-a)/n$) :</b>
<ul><li><b>Rectangles (à gauche) :</b> $R_n = h\\sum_{k=0}^{n-1} f(x_k)$ — exacte sur degré $0$, erreur $\\le \\frac{(b-a)^2}{2n}\\|f'\\|_\\infty = \\mathbf{\\mathcal{O}(h)}$. (<i>Point milieu</i> $M_n = h\\sum f(x_k + h/2)$ : erreur $\\mathbf{\\mathcal{O}(h^2)}$.)</li>
<li><b>Trapèzes :</b> $T_n = h\\left(\\frac{f(a) + f(b)}{2} + \\sum_{k=1}^{n-1} f(x_k)\\right)$ — exacte sur degré $\\le 1$, erreur $\\le \\frac{(b-a)^3}{12\\,n^2}\\|f''\\|_\\infty = \\mathbf{\\mathcal{O}(h^2)}$.</li>
<li><b>Simpson (approximation parabolique) :</b>
$$S_n = \\frac{h}{6}\\sum_{k=0}^{n-1}\\left(f(x_k) + 4\\,f\\!\\left(x_k + \\frac{h}{2}\\right) + f(x_{k+1})\\right)$$
Exacte sur les polynômes de degré <b>$\\le 3$</b> ! Erreur $\\le \\frac{(b-a)^5}{2880\\,n^4}\\|f^{(4)}\\|_\\infty = \\mathbf{\\mathcal{O}(h^4)}$ (diviser $h$ par 2 divise l'erreur par <b>16</b> !).</li></ul></div>` },

    { id: "s3", title: "III. Équations différentielles (Euler explicite) & Pivot de Gauss", type: "meth", mins: 25, html: `<p><b>1. Méthode d'Euler explicite (Problème de Cauchy) :</b> pour résoudre $y'(t) = f(t, y(t))$ avec $y(t_0) = y_0$ sur $[t_0, t_f]$ en $n$ pas de largeur $h = \\frac{t_f - t_0}{n}$, on approche $y'(t_k) \\approx \\frac{y_{k+1} - y_k}{h}$, d'où le schéma récurrent d'<b>ordre 1</b> (erreur globale $\\mathcal{O}(h)$) :</p>
<div class="callout meth">$$t_{k+1} = t_k + h, \\qquad y_{k+1} = y_k + h\\,f(t_k, y_k)$$
<b>Réduction d'une EDO d'ordre 2 :</b> toute équation $\\ddot{\\theta} = g(t, \\theta, \\dot{\\theta})$ se ramène à un système d'ordre 1 sur le vecteur d'état $Y = \\begin{pmatrix}\\theta \\\\ v\\end{pmatrix}$ (avec $v = \\dot{\\theta}$) : $Y' = \\begin{pmatrix}v \\\\ g(t, \\theta, v)\\end{pmatrix}$ !</div>
<p><b>2. Résolution de systèmes linéaires $AX = B$ par Pivot de Gauss :</b></p>
<div class="callout thm"><ul><li><b>Phase 1 — Triangularisation supérieure ($\\sim \\frac{2}{3}n^3 = \\mathcal{O}(n^3)$) :</b> pour chaque colonne $k = 0 \\dots n-2$, on choisit le <b>pivot partiel maximal</b> $i_0 = \\arg\\max_{i \\ge k} |A_{i,k}|$, on échange $L_k \\leftrightarrow L_{i_0}$ (indispensable pour éviter la division par zéro ET limiter l'amplification des erreurs d'arrondi !), puis pour tout $i \\gt k$, on effectue $L_i \\leftarrow L_i - \\frac{A_{i,k}}{A_{k,k}} L_k$ (sur $A$ et sur $B$).</li>
<li><b>Phase 2 — Remontée ($\\mathcal{O}(n^2)$) :</b> on calcule $x_{n-1}, x_{n-2}, \\dots, x_0$ par $x_i = \\frac{1}{A_{i,i}}\\left(B_i - \\sum_{j=i+1}^{n-1} A_{i,j} x_j\\right)$.</li></ul></div>` }
  ],
  colles: [
    { q: "Comparer la dichotomie et la méthode de Newton pour résoudre $f(x) = 0$. Pourquoi combine-t-on parfois les deux en pratique ?", a: "La <b>dichotomie</b> converge <i>toujours</i> (si $f$ continue et $f(a)f(b) \\le 0$) mais lentement (ordre 1 : $\\sim 50$ tours pour $10^{-15}$). <b>Newton</b> converge de façon <i>quadratique</i> ($5$–$6$ tours pour $10^{-15}$) mais peut diverger si $x_0$ est mal choisi ou si $f'(x_n) \\approx 0$. On amorce souvent par quelques pas de dichotomie avant de conclure par Newton !" },
    { q: "Comment choisir le pas $h = (b-a)/n$ dans la méthode des trapèzes pour garantir une erreur $\\le 10^{-6}$ sur $\\int_0^1 e^t\\,\\mathrm{d}t$ ?", a: "On a $|I - T_n| \\le \\frac{(b-a)^3}{12\\,n^2}\\|f''\\|_\\infty$. Ici $b-a = 1$ et $\\|f''\\|_\\infty = e \\le 3$, donc il suffit que $\\frac{3}{12\\,n^2} = \\frac{1}{4n^2} \\le 10^{-6}$, soit $n \\ge \\frac{10^3}{2} = 500$ subdivisions." },
    { q: "Pourquoi la méthode du pivot partiel maximal est-elle indispensable dans le pivot de Gauss même si $A_{k,k} \\neq 0$ ?", a: "Diviser par un pivot très petit ($|A_{k,k}| = 10^{-15}$) produit des multiplicateurs $\\lambda = A_{i,k}/A_{k,k} \\sim 10^{15}$ qui détruisent la précision flottante par absorption/annulation. Choisir le plus grand $|A_{i,k}|$ garantit $|\\lambda| \\le 1$ et assure la stabilité numérique." }
  ],
  tds: [
    { id: "e1", lvl: 1, src: "CPGE Maroc MPSI · Zéros de f(x)", mins: 18, title: "Dichotomie, Newton-Raphson et Sécante : résolution de cos(x) = x",
      statement: "On cherche l'unique racine $\\alpha \\in [0, 1]$ de $f(x) = \\cos(x) - x = 0$. 1) Écrire <code>dichotomie(f, a, b, eps)</code>, <code>newton(f, df, x0, eps, max_iter=100)</code> et <code>secante(f, x0, x1, eps, max_iter=100)</code> renvoyant <code>(racine, nb_iter)</code>. 2) Comparer le nombre d'itérations nécessaires pour $\\varepsilon = 10^{-12}$.",
      hints: ["1) Pour Newton, vérifier <code>abs(df(x)) &lt; 1e-15</code> avant de diviser ; arrêter dès que <code>abs(x_suiv - x) &lt;= eps</code>.", "2) Avec $f(x) = \\cos x - x$ et $f'(x) = -\\sin x - 1$, Dichotomie demande $\\lceil \\log_2(10^{12}) \\rceil = 40$ itérations, Sécante ~7, Newton ~5 !"],
      solution: `<pre class="code-block">import math

def dichotomie(f, a, b, eps):
    """Résout f(x) = 0 sur [a, b] (f(a)*f(b) &lt;= 0) à eps près."""
    assert f(a) * f(b) &lt;= 0
    k = 0
    while (b - a) &gt; 2 * eps:
        m = 0.5 * (a + b)
        if f(a) * f(m) &lt;= 0:
            b = m
        else:
            a = m
        k += 1
    return 0.5 * (a + b), k

def newton(f, df, x0, eps, max_iter=100):
    """Méthode de Newton-Raphson (convergence quadratique)."""
    x = float(x0)
    for k in range(1, max_iter + 1):
        d = df(x)
        if abs(d) &lt; 1e-15:
            raise ZeroDivisionError("Dérivée quasi nulle dans Newton")
        x_suiv = x - f(x) / d
        if abs(x_suiv - x) &lt;= eps:
            return x_suiv, k
        x = x_suiv
    raise RuntimeError("Newton n'a pas convergé")

def secante(f, x0, x1, eps, max_iter=100):
    """Méthode de la sécante (sans dérivée, ordre phi ~ 1.618)."""
    x_prev, x = float(x0), float(x1)
    f_prev, fx = f(x_prev), f(x)
    for k in range(1, max_iter + 1):
        if abs(fx - f_prev) &lt; 1e-15:
            raise ZeroDivisionError("Dénominateur quasi nul dans Sécante")
        x_suiv = x - fx * (x - x_prev) / (fx - f_prev)
        if abs(x_suiv - x) &lt;= eps:
            return x_suiv, k
        x_prev, f_prev = x, fx
        x, fx = x_suiv, f(x_suiv)
    raise RuntimeError("Sécante n'a pas convergé")</pre>
<p>Pour $\\cos(x) - x = 0$ sur $[0, 1]$ à $\\varepsilon = 10^{-12}$ : $\\alpha \\approx 0{,}739085133215$ en <b>40 itérations</b> (dichotomie), <b>7</b> (sécante) et seulement <b>5</b> (Newton depuis $x_0 = 0{,}5$).</p>`,
      tip: "Dans <code>dichotomie</code>, s'arrêter lorsque <code>(b - a) &lt;= 2 * eps</code> puis renvoyer le milieu <code>(a + b)/2</code> garantit mathématiquement $|m - \\alpha| \\le \\frac{b - a}{2} \\le \\varepsilon$ !",
      result: "\\alpha \\approx 0{,}739085133215 \\quad (\\text{Dicho : } 40 \\;\\cdot\\; \\text{Sécante : } 7 \\;\\cdot\\; \\text{Newton : } 5)" },

    { id: "e2", lvl: 2, src: "Classique CNC · Quadratures", mins: 20, title: "Intégration numérique : Rectangles, Trapèzes et Simpson appliqués à π",
      statement: "On rappelle $\\int_0^1 \\frac{4}{1+t^2}\\,\\mathrm{d}t = \\pi$. 1) Écrire <code>rectangles(f, a, b, n)</code>, <code>trapezes(f, a, b, n)</code> et <code>simpson(f, a, b, n)</code> en évitant toute évaluation redondante de $f$. 2) Expliquer comment vérifier graphiquement les ordres de convergence ($1$, $2$ et $4$) en traçant $\\ln|I - I_n|$ en fonction de $\\ln(h)$.",
      hints: ["1) Dans <code>trapezes</code>, factoriser les points intérieurs pour n'évaluer $f$ que $n+1$ fois (et non $2n$ fois !). Dans <code>simpson</code>, chaque nœud $x_k$ intérieur compte avec le poids 2 et chaque milieu $x_k + h/2$ avec le poids 4.", "2) Si $|e(h)| \\approx C\\,h^p$, alors $\\ln|e(h)| \\approx p\\ln(h) + \\ln C$ est une droite de <b>pente $p$</b> !"],
      solution: `<pre class="code-block">def rectangles(f, a, b, n):
    """Méthode des rectangles à gauche : erreur O(h), n évaluations."""
    h = (b - a) / n
    return h * sum(f(a + k * h) for k in range(n))

def trapezes(f, a, b, n):
    """Méthode des trapèzes : erreur O(h^2), n + 1 évaluations."""
    h = (b - a) / n
    s = 0.5 * (f(a) + f(b))
    for k in range(1, n):
        s += f(a + k * h)
    return h * s

def simpson(f, a, b, n):
    """Méthode de Simpson composite : erreur O(h^4), 2n + 1 évaluations."""
    h = (b - a) / n
    s_ext = f(a) + f(b)
    s_int = sum(f(a + k * h) for k in range(1, n))
    s_mil = sum(f(a + (k + 0.5) * h) for k in range(n))
    return (h / 6.0) * (s_ext + 2.0 * s_int + 4.0 * s_mil)</pre>
<p>En échelle log-log (<code>plt.loglog(H, err)</code>), les courbes d'erreur sont des droites de pentes respectives <b>1</b> (rectangles), <b>2</b> (trapèzes) et <b>4</b> (Simpson) — jusqu'à atteindre le plancher d'arrondi machine $\\sim 10^{-15}$ !</p>`,
      tip: "Toujours éviter de calculer <code>a + k * h</code> par accumulation <code>x += h</code> dans la boucle : les erreurs d'arrondi sur <code>h</code> s'accumuleraient sur $n$ pas !",
      result: "\\text{Rectangles } \\mathcal{O}(h) \\;•\\; \\text{Trapèzes } \\mathcal{O}(h^2) \\;•\\; \\text{Simpson } \\mathcal{O}(h^4)" },

    { id: "e3", lvl: 3, src: "Annales CNC · Euler & Pivot de Gauss", mins: 28, title: "Pendule simple par Euler explicite vectoriel & Pivot de Gauss complet",
      statement: "1) Le pendule simple vérifie $\\ddot{\\theta} + \\omega_0^2\\sin\\theta = 0$ avec $\\theta(0) = \\theta_0$, $\\dot{\\theta}(0) = 0$. Écrire <code>euler_vect(F, Y0, t0, tf, n)</code> résolvant $Y' = F(t, Y)$ pour un vecteur NumPy $Y$, et l'appliquer au pendule. 2) Écrire <code>pivot_gauss(A, B)</code> résolvant $AX = B$ par élimination de Gauss avec <b>recherche du pivot partiel maximal</b> (sans modifier les matrices d'entrée <code>A, B</code>).",
      hints: ["1) Poser $Y = (\\theta, v)$ et $F(t, Y) = \\text{np.array}([Y[1],\\; -\\omega_0^2 \\sin(Y[0])])$.", "2) Copier <code>A</code> et <code>B</code> en <code>float</code> au début ! Pour chaque colonne $k$, chercher <code>i_piv</code> maximisant <code>abs(M[i, k])</code> pour $i \\ge k$, échanger les lignes $k$ et <code>i_piv</code>, éliminer sous le pivot, puis remonter de $n-1$ à $0$."],
      solution: `<pre class="code-block">import numpy as np

def euler_vect(F, Y0, t0, tf, n):
    """Schéma d'Euler explicite vectoriel sur [t0, tf] en n pas."""
    h = (tf - t0) / n
    T = np.linspace(t0, tf, n + 1)
    Y = np.zeros((n + 1, len(Y0)), dtype=float)
    Y[0] = Y0
    for k in range(n):
        Y[k + 1] = Y[k] + h * F(T[k], Y[k])
    return T, Y

# Application au pendule simple (omega0 = 3 rad/s, theta0 = 0.5 rad)
omega0 = 3.0
F_pendule = lambda t, Y: np.array([Y[1], -(omega0 ** 2) * np.sin(Y[0])])
T, Y = euler_vect(F_pendule, np.array([0.5, 0.0]), 0.0, 10.0, 5000)

def pivot_gauss(A, B):
    """Résout AX = B par pivot de Gauss avec pivot partiel maximal. O(n^3)."""
    M = np.array(A, dtype=float, copy=True)
    b = np.array(B, dtype=float, copy=True)
    n = len(b)
    # 1. Triangularisation supérieure : O(n^3)
    for k in range(n - 1):
        # Recherche du pivot partiel maximal dans la colonne k (i &gt;= k)
        i_piv = k + int(np.argmax(np.abs(M[k:, k])))
        if abs(M[i_piv, k]) &lt; 1e-14:
            raise ValueError("Matrice singulière (non inversible)")
        if i_piv != k:
            M[[k, i_piv]] = M[[i_piv, k]]
            b[[k, i_piv]] = b[[i_piv, k]]
        for i in range(k + 1, n):
            coef = M[i, k] / M[k, k]
            M[i, k:] -= coef * M[k, k:]
            b[i] -= coef * b[k]
    # 2. Remontée : O(n^2)
    X = np.zeros(n, dtype=float)
    for i in range(n - 1, -1, -1):
        if abs(M[i, i]) &lt; 1e-14:
            raise ValueError("Matrice singulière")
        X[i] = (b[i] - np.dot(M[i, i + 1:], X[i + 1:])) / M[i, i]
    return X</pre>`,
      tip: "Double vigilance au CNC : (1) Toujours travailler sur une <b>copie en <code>float</code></b> de <code>A</code> et <code>B</code> (sinon les divisions sur des tableaux d'entiers seraient tronquées et les arguments seraient écrasés !) ; (2) Pour l'oscillateur conservatif, Euler explicite fait croître l'énergie mécanique à chaque pas : il faut un pas $h$ très petit !",
      result: "\\text{Euler : erreur globale } \\mathcal{O}(h) \\quad ; \\quad \\text{Pivot de Gauss : } \\sim \\frac{2}{3}n^3 = \\mathcal{O}(n^3)" }
  ]
}
};
