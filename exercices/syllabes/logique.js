// Compte les syllabes : logique pure (tirage des mots, vérification), utilisable aussi dans node pour les tests.
(function (racine) {
  const NB_MOTS = 15;

  // Nombres de syllabes possibles selon la position du mot dans la partie (difficulté croissante).
  // Chaque position tire au hasard parmi plusieurs nombres, pour que la réponse ne soit pas devinable par la position.
  const PALIERS = [
    [1, 2], [1, 2], [1, 2],
    [1, 2, 3], [2, 3], [2, 3],
    [2, 3, 4], [2, 3, 4], [3, 4],
    [3, 4, 5], [3, 4, 5], [3, 4, 5],
    [4, 5, 6], [4, 5, 6], [4, 5, 6]
  ];

  const hasard = n => Math.floor(Math.random() * n);
  const borne = n => Math.min(10, Math.max(1, Math.round(Number(n) || 1)));

  // Réglages selon le niveau (1 à 10) :
  //  decalage : décale les paliers de nombres de syllabes (-1 = mots plus courts, +1 = mots plus longs)
  //  pieges   : nombre de mots « pièges » (lettres muettes, « -ent » muet des verbes…) glissés dans la partie
  // Niveaux 1-2 : mots plus courts que la version d'origine ; 3 : version d'origine ;
  // 4-5 : 2 pièges ; 6-7 : mots plus longs + 3 pièges ; 8-10 : mots plus longs + 4 pièges.
  const NIVEAUX = [
    null,
    { decalage: -1, pieges: 0 }, { decalage: -1, pieges: 0 }, { decalage: 0, pieges: 0 },
    { decalage: 0, pieges: 2 },  { decalage: 0, pieges: 2 },  { decalage: 1, pieges: 3 },
    { decalage: 1, pieges: 3 },  { decalage: 1, pieges: 4 },  { decalage: 1, pieges: 4 }, { decalage: 1, pieges: 4 }
  ];
  const reglages = niveau => NIVEAUX[borne(niveau)];

  // Paliers de la partie pour un niveau : nombres possibles (1 à 6) pour chaque position
  function paliers(niveau) {
    const d = reglages(niveau).decalage;
    return PALIERS.map(p => [...new Set(p.map(v => Math.min(6, Math.max(1, v + d))))]);
  }

  // Renvoie 15 entrées [mot, n, découpage, explication?] sans doublon, de plus en plus longues.
  // pieges : liste de mots pièges (4e élément = explication), utilisée selon le niveau.
  function tirerPartie(mots, niveau = 3, pieges = []) {
    const PAL = paliers(niveau);
    const parNombre = {};
    mots.forEach(m => { (parNombre[m[1]] = parNombre[m[1]] || []).push(m); });
    const pris = new Set();
    const partie = [];
    for (let i = 0; i < NB_MOTS; i++) {
      const possibles = PAL[i].filter(n => (parNombre[n] || []).some(m => !pris.has(m[0])));
      const n = possibles[hasard(possibles.length)];
      const libres = parNombre[n].filter(m => !pris.has(m[0]));
      const choix = libres[hasard(libres.length)];
      pris.add(choix[0]);
      partie.push(choix);
    }
    // Mots pièges : remplacent des mots tirés au hasard (jamais les deux premiers)
    const nbPieges = Math.min(reglages(niveau).pieges, pieges.length);
    if (nbPieges) {
      const libres = pieges.filter(m => !pris.has(m[0]));
      const positions = [];
      for (let i = 2; i < NB_MOTS; i++) positions.push(i);
      for (let k = 0; k < nbPieges && libres.length && positions.length; k++) {
        const pos = positions.splice(hasard(positions.length), 1)[0];
        const p = libres.splice(hasard(libres.length), 1)[0];
        pris.add(p[0]);
        partie[pos] = p;
      }
    }
    return partie;
  }

  // Part de réussite pour le niveau : bonnes réponses / 15.
  const reussite = bonnes => bonnes / NB_MOTS;

  const verifier = (entree, reponse) => entree[1] === reponse;

  const api = { NB_MOTS, PALIERS, NIVEAUX, reglages, paliers, tirerPartie, verifier, reussite };
  if (typeof module !== "undefined" && module.exports) module.exports = api;
  else racine.SyllabesLogique = api;
})(typeof window !== "undefined" ? window : globalThis);
