// Ordre de grandeur : génération des calculs à estimer (sans DOM, testable avec node).
// Chaque question : { cle, texte, valeur (résultat exact), choix: [nombres], bonne: index }.
(function (racine) {
  const NB_QUESTIONS = 12;
  const alea = (min, max) => min + Math.floor(Math.random() * (max - min + 1));
  const parmi = t => t[Math.floor(Math.random() * t.length)];
  const borne = n => Math.min(10, Math.max(1, n || 1));

  // Temps pour répondre : 6 s au niveau 1, 2,5 s au niveau 10
  const tempsQuestion = n => Math.round((6 - (borne(n) - 1) * 3.5 / 9) * 10) / 10;

  // Échelles de valeurs « rondes » proposées comme réponses.
  // facteur 10 : 1, 10, 100… ; facteur ~3 : 1, 3, 10, 30… ; facteur ~2 : 1, 2, 5, 10, 20, 50…
  const MANTISSES = { 10: [1], 3: [1, 3], 2: [1, 2, 5] };
  function echelle(f) {
    const v = [];
    for (let e = 0; e <= 7; e++) MANTISSES[f].forEach(m => v.push(m * Math.pow(10, e)));
    return v;
  }

  // Réglages par niveau : échelle, nombre de choix, formes de calcul possibles
  function reglage(n) {
    n = borne(n);
    if (n <= 2) return { f: 10, nb: 3, formes: ["2x1", "add3", "2x2r"] };
    if (n <= 4) return { f: 10, nb: 4, formes: ["2x1", "2x2", "add4", "3x1", "div3"] };
    if (n <= 6) return { f: 3, nb: 4, formes: ["2x2", "3x1", "add4", "div4", "3x2"] };
    if (n === 7) return { f: 3, nb: 4, formes: ["3x2", "div4", "3x3", "sub4", "div5"] };
    return { f: 2, nb: 4, formes: ["3x2", "div4", "3x3", "sub4", "div5", "4x2"] };
  }

  // Formes de calcul : renvoient { texte, valeur }
  const FINE = " ";
  const nb = x => String(x).replace(/\B(?=(\d{3})+(?!\d))/g, FINE);
  const FORMES = {
    "2x1": () => { const a = alea(12, 98), b = alea(3, 9); return { texte: nb(a) + " × " + b, valeur: a * b }; },
    "2x2r": () => { const a = alea(11, 99), b = parmi([19, 21, 29, 31, 39, 41, 49, 51, 11, 99]); return { texte: a + " × " + b, valeur: a * b }; },
    "2x2": () => { const a = alea(12, 98), b = alea(12, 98); return { texte: a + " × " + b, valeur: a * b }; },
    "3x1": () => { const a = alea(102, 989), b = alea(3, 9); return { texte: nb(a) + " × " + b, valeur: a * b }; },
    "3x2": () => { const a = alea(102, 989), b = alea(12, 98); return { texte: nb(a) + " × " + b, valeur: a * b }; },
    "3x3": () => { const a = alea(102, 989), b = alea(102, 989); return { texte: nb(a) + " × " + nb(b), valeur: a * b }; },
    "4x2": () => { const a = alea(1020, 9890), b = alea(12, 98); return { texte: nb(a) + " × " + b, valeur: a * b }; },
    "add3": () => { const a = alea(102, 989), b = alea(102, 989); return { texte: nb(a) + " + " + nb(b), valeur: a + b }; },
    "add4": () => { const a = alea(1002, 8990), b = alea(1002, 8990); return { texte: nb(a) + " + " + nb(b), valeur: a + b }; },
    "sub4": () => { const a = alea(20000, 98000), b = alea(1002, a - 1000); return { texte: nb(a) + " − " + nb(b), valeur: a - b }; },
    "div3": () => { const b = alea(3, 9), a = alea(120, 989); return { texte: nb(a) + " ÷ " + b, valeur: a / b }; },
    "div4": () => { const b = alea(12, 89), a = alea(1020, 9890); return { texte: nb(a) + " ÷ " + b, valeur: a / b }; },
    "div5": () => { const b = alea(12, 89), a = alea(10200, 98900); return { texte: nb(a) + " ÷ " + b, valeur: a / b }; }
  };

  // Choix de la bonne réponse : on compare en RAPPORT (écart logarithmique), pas en écart absolu.
  // Pourquoi : estimer un ordre de grandeur, c'est se tromper d'un facteur, pas d'un nombre d'unités.
  // 3 000 est « 3 fois » 1 000 et « 3,3 fois moins » que 10 000 : en rapport, c'est presque à mi-chemin,
  // alors qu'en écart absolu 1 000 paraît bien plus proche (2 000 contre 7 000). Pour qu'il n'y ait
  // AUCUNE ambiguïté, on n'accepte une question que si :
  //   1. la valeur la plus proche en rapport est nettement la meilleure : son écart logarithmique est
  //      au plus la moitié de celui de la 2e valeur la plus proche (MARGE = 0,5) ;
  //   2. cette même valeur est AUSSI la plus proche en écart absolu (quelle que soit la façon de
  //      raisonner du joueur, la réponse est la même).
  const MARGE = 0.5;
  function meilleurChoix(valeur, candidats) {
    const ecLog = c => Math.abs(Math.log(valeur / c));
    const parLog = [...candidats].sort((a, b) => ecLog(a) - ecLog(b));
    const parAbs = [...candidats].sort((a, b) => Math.abs(valeur - a) - Math.abs(valeur - b));
    const net = ecLog(parLog[0]) <= MARGE * ecLog(parLog[1]) && parAbs[0] === parLog[0]
      && Math.abs(valeur - parAbs[0]) < Math.abs(valeur - parAbs[1]);
    return net ? parLog[0] : null;
  }

  // Crée une question pour le niveau n (ou null si le tirage est ambigu : on recommence alors)
  function creer(n) {
    const rg = reglage(n);
    const calc = FORMES[parmi(rg.formes)]();
    const ech = echelle(rg.f);
    // Proche voisine sur l'échelle complète, puis fenêtre de nb valeurs consécutives qui la contient
    const ecLog = c => Math.abs(Math.log(calc.valeur / c));
    let iBest = 0;
    ech.forEach((c, i) => { if (ecLog(c) < ecLog(ech[iBest])) iBest = i; });
    const debutMin = Math.max(0, iBest - rg.nb + 1), debutMax = Math.min(iBest, ech.length - rg.nb);
    const debut = alea(debutMin, debutMax);
    const choix = ech.slice(debut, debut + rg.nb);
    if (choix[0] < 10 && rg.f === 10) return null;            // pas de « 1 » parmi les choix : peu crédible
    // La vérification se fait sur l'échelle complète (les voisines hors fenêtre comptent aussi)
    const voisines = ech.slice(Math.max(0, iBest - 1), iBest + 2);
    if (meilleurChoix(calc.valeur, voisines) !== ech[iBest]) return null;
    if (meilleurChoix(calc.valeur, choix) !== ech[iBest]) return null;
    return { cle: calc.texte, texte: calc.texte, valeur: calc.valeur, choix, bonne: choix.indexOf(ech[iBest]) };
  }

  function genererPartie(n, nbq = NB_QUESTIONS) {
    const vues = new Set(), liste = [];
    while (liste.length < nbq) {
      let q = null;
      for (let essai = 0; essai < 1000 && (!q || vues.has(q.cle)); essai++) q = creer(n);
      if (!q) continue;
      vues.add(q.cle);
      liste.push(q);
    }
    return liste;
  }

  // Affichage français : 10 000 (espace fine), valeur exacte avec virgule si besoin (≈ pour les divisions)
  const formatNombre = x => nb(x);
  function formatExact(v) {
    if (Number.isInteger(v)) return "= " + nb(v);
    const r = Math.round(v * 10) / 10;
    const [e, d] = String(r).split(".");
    return "≈ " + nb(e) + (d ? "," + d : "");
  }

  const api = { NB_QUESTIONS, tempsQuestion, reglage, echelle, meilleurChoix, creer, genererPartie, formatNombre, formatExact, MARGE };
  if (typeof module !== "undefined" && module.exports) module.exports = api;
  else racine.OrdreGrandeur = api;
})(typeof window !== "undefined" ? window : globalThis);
