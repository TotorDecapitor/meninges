// Calcul éclair : génération des calculs (sans dépendance au DOM, testable avec node).
(function (racine) {
  const alea = (min, max) => min + Math.floor(Math.random() * (max - min + 1));
  const borne = n => Math.min(10, Math.max(1, Math.round(Number(n) || 1)));

  // Réglages selon le niveau (1 à 10).
  //  addMax   : plus grand terme d'une addition / d'une soustraction
  //  sommeMax : plus grand résultat d'une addition (99 → réponses à 2 chiffres ; 198 → jusqu'à 3 chiffres)
  //  retenue  : part des additions / soustractions forcées « avec retenue » (unités qui débordent)
  //  tableMax : multiplications de 2 × 2 à tableMax × tableMax
  //  gros×    : part des multiplications « nombre à 2 chiffres × 1 chiffre » (ex. 14 × 6)
  //  ops      : poids de +, −, × dans la partie
  //  cible    : temps cible par calcul (ms), sert à mesurer la réussite (voir reussite())
  // Niveau 1 : un peu plus facile que la version d'origine (termes ≤ 30, tables ≤ 6). Niveau 3 ≈ version d'origine.
  const NIVEAUX = [
    null,
    { addMax: 30, sommeMax: 99,  retenue: 0,    tableMax: 6,  gros: 0,    ops: [2, 2, 1], cible: 3500 },
    { addMax: 40, sommeMax: 99,  retenue: 0.15, tableMax: 7,  gros: 0,    ops: [2, 2, 1], cible: 3500 },
    { addMax: 50, sommeMax: 99,  retenue: 0.3,  tableMax: 9,  gros: 0,    ops: [1, 1, 1], cible: 3500 },
    { addMax: 60, sommeMax: 99,  retenue: 0.4,  tableMax: 9,  gros: 0,    ops: [1, 1, 1], cible: 3700 },
    { addMax: 75, sommeMax: 99,  retenue: 0.5,  tableMax: 9,  gros: 0.15, ops: [1, 1, 1], cible: 3900 },
    { addMax: 90, sommeMax: 150, retenue: 0.55, tableMax: 10, gros: 0.25, ops: [1, 1, 1], cible: 4100 },
    { addMax: 99, sommeMax: 198, retenue: 0.6,  tableMax: 12, gros: 0.3,  ops: [1, 1, 1.3], cible: 4300 },
    { addMax: 99, sommeMax: 198, retenue: 0.7,  tableMax: 12, gros: 0.4,  ops: [1, 1, 1.5], cible: 4500 },
    { addMax: 99, sommeMax: 198, retenue: 0.8,  tableMax: 12, gros: 0.5,  ops: [1, 1, 1.7], cible: 4700 },
    { addMax: 99, sommeMax: 198, retenue: 0.9,  tableMax: 12, gros: 0.6,  ops: [1, 1, 2], cible: 4900 }
  ];
  const reglages = niveau => NIVEAUX[borne(niveau)];

  // Un calcul selon l'opération : { texte, reponse, cle } (cle sert à éviter les doublons), ou null si refusé
  function creer(op, niveau = 3) {
    const r = reglages(niveau);
    if (op === "+") {
      const a = alea(2, r.addMax), b = alea(2, r.addMax);
      if (a + b > r.sommeMax) return null;
      const retenue = (a % 10) + (b % 10) >= 10;
      if (Math.random() < r.retenue && !retenue) return null;
      return { texte: a + " + " + b, reponse: a + b, cle: "+" + Math.min(a, b) + "," + Math.max(a, b) };
    }
    if (op === "-") {
      const a = alea(6, r.addMax + 1), b = alea(2, a - 1);
      const retenue = (a % 10) < (b % 10);
      if (Math.random() < r.retenue && !retenue) return null;
      return { texte: a + " − " + b, reponse: a - b, cle: "-" + a + "," + b };
    }
    if (Math.random() < r.gros) {
      const a = alea(11, 19), b = alea(3, 9);
      return { texte: a + " × " + b, reponse: a * b, cle: "x" + b + "," + a };
    }
    const a = alea(2, r.tableMax), b = alea(2, r.tableMax);
    // 7 × 8 et 8 × 7 comptent comme le même calcul
    return { texte: a + " × " + b, reponse: a * b, cle: "x" + Math.min(a, b) + "," + Math.max(a, b) };
  }

  // n calculs tous différents, opérations mélangées selon les poids du niveau
  function genererCalculs(n = 20, niveau = 3) {
    const r = reglages(niveau);
    const total = r.ops[0] + r.ops[1] + r.ops[2];
    const nb = r.ops.map(p => Math.round(n * p / total));
    while (nb[0] + nb[1] + nb[2] > n) nb[nb.indexOf(Math.max(...nb))]--;
    while (nb[0] + nb[1] + nb[2] < n) nb[2]++;
    const ops = [];
    ["+", "-", "×"].forEach((op, k) => { for (let i = 0; i < nb[k]; i++) ops.push(op); });
    for (let i = ops.length - 1; i > 0; i--) { const j = Math.floor(Math.random() * (i + 1)); [ops[i], ops[j]] = [ops[j], ops[i]]; }
    const vus = new Set(), liste = [];
    for (const op of ops) {
      let c = null;
      for (let essai = 0; essai < 2000 && (!c || vus.has(c.cle)); essai++) c = creer(op, niveau);
      if (!c) c = creer(op, 1) || { texte: "2 + 2", reponse: 4, cle: "secours" };
      vus.add(c.cle);
      liste.push(c);
    }
    return liste;
  }

  // Temps cible d'une partie de n calculs (ms)
  const tempsCible = (niveau, n = 20) => reglages(niveau).cible * n;

  // Part de réussite (0 à 1) pour le niveau, à partir du temps et des erreurs :
  //  - chaque erreur compte comme PENALITE_MS de plus (une erreur coûte cher, même si le temps est bon) ;
  //  - rapport = temps compté / temps cible ;
  //  - rapport <= 1 (au moins aussi vite que la cible)      -> 1     (le niveau monte)
  //  - 1 < rapport <= 1,4 (un peu plus lent que la cible)   -> de 0,79 à 0,5 (le niveau reste)
  //  - rapport > 1,4 (nettement plus lent)                  -> de 0,5 à 0 à 2 × la cible (le niveau descend)
  const PENALITE_MS = 3000;
  function reussite(tempsMs, erreurs, niveau, n = 20) {
    const rapport = (tempsMs + erreurs * PENALITE_MS) / tempsCible(niveau, n);
    if (rapport <= 1) return 1;
    if (rapport <= 1.4) return 0.79 - (rapport - 1) / 0.4 * 0.29;
    return Math.max(0, 0.5 - (rapport - 1.4) / 0.6 * 0.5);
  }

  const api = { NIVEAUX, reglages, genererCalculs, creer, tempsCible, reussite, PENALITE_MS };
  if (typeof module !== "undefined" && module.exports) module.exports = api;
  else racine.CalculEclair = api;
})(typeof window !== "undefined" ? window : globalThis);
