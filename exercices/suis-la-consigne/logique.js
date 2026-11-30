// Suis la consigne : règles, enchaînement des cartes et des changements de consigne, score (sans DOM, testable avec node).
(function (racine) {
  const DUREE_MS = 60000;
  const NOMBRES = [1, 2, 3, 4, 6, 7, 8, 9];          // jamais 5 (ni pair-grand ni petit-impair ambigu)
  const FORMES = ["rond", "carre"];

  // Les consignes possibles. reponse(carte) : 0 = bouton de gauche, 1 = bouton de droite.
  const REGLES = {
    parite:   { id: "parite",   consigne: "PAIR ou IMPAIR ?",                choix: ["Pair", "Impair"],             reponse: c => (c.n % 2 === 0 ? 0 : 1) },
    grandeur: { id: "grandeur", consigne: "PLUS PETIT ou PLUS GRAND que 5 ?", choix: ["Plus petit", "Plus grand"], reponse: c => (c.n < 5 ? 0 : 1) },
    forme:    { id: "forme",    consigne: "ROND ou CARRÉ ?",                 choix: ["Rond", "Carré"],              reponse: c => (c.forme === "rond" ? 0 : 1) }
  };

  // Réglages selon le niveau : consignes en jeu, longueur des séries entre deux changements, annonce (pause) du changement.
  function parametres(niv) {
    const n = Math.min(10, Math.max(1, Math.round(niv) || 1));
    const series = [[10, 12], [8, 10], [6, 9], [5, 8], [4, 7], [4, 6], [3, 6], [2, 5], [2, 4], [1, 4]][n - 1];
    return {
      niveau: n,
      regles: n >= 6 ? ["parite", "grandeur", "forme"] : ["parite", "grandeur"],
      serieMin: series[0], serieMax: series[1],
      premiereSerie: n <= 2 ? 14 : null,             // aux premiers niveaux, la première consigne reste longtemps
      annonce: n <= 2 ? 1400 : n <= 4 ? 1000 : 0     // pause « Nouvelle consigne » (ms), 0 = pas d'annonce
    };
  }

  const entre = (min, max, rand) => min + Math.floor(rand() * (max - min + 1));

  // Générateur de cartes : { regle, n, forme, change } (change = la consigne vient de changer)
  function creerSequence(niv, rand = Math.random) {
    const p = parametres(niv);
    let regle = "parite", reste = p.premiereSerie || entre(p.serieMin, p.serieMax, rand), derniere = null, premiere = true;
    function suivante() {
      let change = false;
      if (reste <= 0) {
        const autres = p.regles.filter(r => r !== regle);
        regle = autres[Math.floor(rand() * autres.length)];
        reste = entre(p.serieMin, p.serieMax, rand);
        change = true;
      }
      reste--;
      let carte;
      do { carte = { regle, n: NOMBRES[Math.floor(rand() * NOMBRES.length)], forme: FORMES[Math.floor(rand() * FORMES.length)] }; }
      while (derniere && carte.n === derniere.n && carte.forme === derniere.forme);
      carte.change = change;
      carte.premiere = premiere;
      premiere = false;
      derniere = carte;
      return carte;
    }
    return { parametres: p, suivante };
  }

  const bonneReponse = carte => REGLES[carte.regle].reponse(carte);

  function nouvellePartie() { return { points: 0, bons: 0, erreurs: 0, changements: 0, apresChangement: { bons: 0, total: 0 } }; }

  // Applique une réponse (0 ou 1) : +1 si juste, −1 si faux, jamais sous 0. Renvoie true si juste.
  function repondre(etat, carte, choix) {
    const juste = choix === bonneReponse(carte);
    if (juste) { etat.bons++; etat.points++; } else { etat.erreurs++; etat.points = Math.max(0, etat.points - 1); }
    if (carte.change) { etat.apresChangement.total++; if (juste) etat.apresChangement.bons++; }
    return juste;
  }

  const reussite = etat => (etat.bons + etat.erreurs ? etat.bons / (etat.bons + etat.erreurs) : 0);

  const api = { DUREE_MS, NOMBRES, REGLES, parametres, creerSequence, bonneReponse, nouvellePartie, repondre, reussite };
  if (typeof module !== "undefined" && module.exports) module.exports = api;
  else racine.ConsigneLogique = api;
})(typeof window !== "undefined" ? window : globalThis);
