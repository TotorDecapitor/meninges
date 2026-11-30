// Couleurs piégées : logique pure (sans DOM), testable avec node.
// Utilisée par index.html via window.CouleursPiegees.
(function (racine) {
  const TOUTES = ["rouge", "bleu", "vert", "jaune", "violet", "orange"];
  const COULEURS = TOUTES.slice(0, 4);   // couleurs du niveau 1 (compatibilité)
  const PART_CONFLIT = 0.75;   // ~75 % des mots écrits dans une autre encre (niveau 1)
  const DUREE_MS = 60000;      // partie de 60 secondes

  // Réglages selon le niveau (1 à 10) :
  //  nb      : nombre de couleurs en jeu (4, puis 5 avec le violet, puis 6 avec l'orange)
  //  conflit : part des mots écrits dans une autre encre que leur sens
  //  delai   : temps maximal pour répondre à un mot (ms) ; au-delà, le mot est « raté » (compte comme une erreur)
  const NIVEAUX = [
    null,
    { nb: 4, conflit: 0.70, delai: 4000 },
    { nb: 4, conflit: 0.75, delai: 3500 },
    { nb: 4, conflit: 0.80, delai: 3000 },
    { nb: 5, conflit: 0.80, delai: 2800 },
    { nb: 5, conflit: 0.85, delai: 2500 },
    { nb: 5, conflit: 0.85, delai: 2200 },
    { nb: 6, conflit: 0.85, delai: 2000 },
    { nb: 6, conflit: 0.90, delai: 1800 },
    { nb: 6, conflit: 0.90, delai: 1600 },
    { nb: 6, conflit: 0.95, delai: 1400 }
  ];
  const reglages = niveau => NIVEAUX[Math.min(10, Math.max(1, Math.round(Number(niveau) || 1)))];
  const couleursNiveau = niveau => TOUTES.slice(0, reglages(niveau).nb);

  // Tire un mot et une encre. Jamais deux fois de suite la même combinaison mot/encre.
  function generer(precedent, hasard = Math.random, niveau = 1) {
    const r = reglages(niveau), couleurs = TOUTES.slice(0, r.nb);
    const choix = tab => tab[Math.floor(hasard() * tab.length)];
    for (let essai = 0; essai < 50; essai++) {
      const mot = choix(couleurs);
      const encre = hasard() < r.conflit ? choix(couleurs.filter(c => c !== mot)) : mot;
      if (!precedent || precedent.mot !== mot || precedent.encre !== encre) return { mot, encre };
    }
    // Filet de sécurité (hasard truqué) : on décale le mot.
    const mot = couleurs[(couleurs.indexOf(precedent.mot) + 1) % couleurs.length];
    return { mot, encre: precedent.encre === mot ? couleurs[(couleurs.indexOf(mot) + 1) % couleurs.length] : precedent.encre };
  }

  // Suivi de partie : +1 si bonne réponse, -1 si erreur ou mot raté, le score ne descend jamais sous 0.
  function nouvellePartie() {
    return { points: 0, bons: 0, erreurs: 0, rates: 0, tempsBons: [] };
  }
  function repondre(etat, question, reponse, tempsMs) {
    const juste = reponse === question.encre;
    if (juste) { etat.bons++; etat.points++; etat.tempsBons.push(tempsMs); }
    else { etat.erreurs++; etat.points = Math.max(0, etat.points - 1); }
    return juste;
  }
  // Mot resté sans réponse pendant tout le délai du niveau
  function rater(etat) { etat.rates++; etat.points = Math.max(0, etat.points - 1); }
  function tempsMoyen(etat) {
    if (!etat.tempsBons.length) return null;
    return etat.tempsBons.reduce((a, b) => a + b, 0) / etat.tempsBons.length;
  }
  // Part de réussite pour le niveau : bonnes réponses / mots affichés (erreurs et mots ratés compris).
  // Comme chaque mot a un délai maximal, on ne peut pas « réussir » en allant très lentement.
  function reussite(etat) {
    const total = etat.bons + etat.erreurs + etat.rates;
    return total ? etat.bons / total : 0;
  }

  const api = { TOUTES, COULEURS, PART_CONFLIT, DUREE_MS, NIVEAUX, reglages, couleursNiveau, generer,
                nouvellePartie, repondre, rater, tempsMoyen, reussite };
  if (typeof module !== "undefined" && module.exports) module.exports = api;
  else racine.CouleursPiegees = api;
})(typeof window !== "undefined" ? window : globalThis);
