// « Dans l'ordre » : logique pure de la partie (sans DOM), testable avec node.
// Utilisée par index.html via window.OrdreNombres.
(function (racine) {
  const TAILLE = 25;          // grille 5 × 5, quel que soit le niveau
  const PENALITE_MS = 1000;   // +1 s par mauvais toucher
  const LETTRES = "ABCDEFGHIJKL";

  // Réglages selon le niveau (1 à 10) :
  //  mode  : "croissant"  = 1, 2, 3 … 25 (niveaux 1 à 4)
  //          "decroissant" = 25, 24 … 1 (niveaux 5 et 6)
  //          "alterne"    = 1, A, 2, B, 3, C … 12, L, 13 (niveaux 7 à 10 : il faut suivre deux suites à la fois)
  //  cible : temps cible (ms, pénalités comprises) pour réussir le niveau, voir reussite()
  const NIVEAUX = [
    null,
    { mode: "croissant", cible: 42000 }, { mode: "croissant", cible: 38000 },
    { mode: "croissant", cible: 34000 }, { mode: "croissant", cible: 30000 },
    { mode: "decroissant", cible: 34000 }, { mode: "decroissant", cible: 30000 },
    { mode: "alterne", cible: 62000 }, { mode: "alterne", cible: 56000 },
    { mode: "alterne", cible: 50000 }, { mode: "alterne", cible: 45000 }
  ];
  const reglages = niveau => NIVEAUX[Math.min(10, Math.max(1, Math.round(Number(niveau) || 1)))];

  // Suite des étiquettes à toucher, dans l'ordre (25 chaînes, toutes différentes)
  function suite(mode) {
    const nombres = Array.from({ length: TAILLE }, (_, i) => String(i + 1));
    if (mode === "decroissant") return nombres.reverse();
    if (mode === "alterne") {
      const s = [];
      for (let i = 0; i < 13; i++) { s.push(String(i + 1)); if (i < 12) s.push(LETTRES[i]); }
      return s;
    }
    return nombres;
  }

  // melanger : fonction qui renvoie une copie mélangée d'un tableau (Meninges.melanger)
  // p.sequence : étiquettes dans l'ordre ; p.prochain : index (0 à 24) de la prochaine étiquette à toucher.
  function creerPartie(melanger, debut, niveau = 1) {
    const sequence = suite(reglages(niveau).mode);
    return { sequence, grille: melanger(sequence), prochain: 0, erreurs: 0, debut, fin: null, niveau };
  }

  const attendu = p => p.sequence[p.prochain];

  // Le joueur touche la case qui porte « etiquette » à l'instant t (ms).
  // Renvoie "bon", "fin" (dernier bon toucher), "faux" (pénalité) ou "ignore"
  // (case déjà trouvée, étiquette inconnue, ou partie finie : pas de pénalité).
  function toucher(p, etiquette, t) {
    const i = p.sequence.indexOf(String(etiquette));
    if (p.fin !== null || i < 0 || i < p.prochain) return "ignore";
    if (i !== p.prochain) { p.erreurs++; return "faux"; }
    p.prochain++;
    if (p.prochain >= p.sequence.length) { p.fin = t; return "fin"; }
    return "bon";
  }

  const tempsBrut = (p, t) => Math.max(0, Math.round((p.fin !== null ? p.fin : t) - p.debut));
  const penalites = p => p.erreurs * PENALITE_MS;
  const tempsTotal = (p, t) => tempsBrut(p, t) + penalites(p);

  // Part de réussite (0 à 1) pour le niveau, d'après le temps total (pénalités de 1 s par erreur comprises) :
  //  rapport = temps total / temps cible du niveau
  //  - rapport <= 1 (aussi vite ou plus vite que la cible) -> 1            (le niveau monte)
  //  - 1 < rapport <= 1,4 (un peu plus lent)              -> 0,79 à 0,5   (le niveau reste)
  //  - rapport > 1,4 (nettement plus lent)                -> 0,5 à 0 à 2 × la cible (le niveau descend)
  // En plus, chaque erreur retire 0,03 (5 erreurs = -0,15) : toucher au hasard ne paie pas.
  function reussite(tempsTotalMs, erreurs, niveau) {
    const rapport = tempsTotalMs / reglages(niveau).cible;
    let r;
    if (rapport <= 1) r = 1;
    else if (rapport <= 1.4) r = 0.79 - (rapport - 1) / 0.4 * 0.29;
    else r = Math.max(0, 0.5 - (rapport - 1.4) / 0.6 * 0.5);
    return Math.max(0, Math.min(1, r - 0.03 * (erreurs || 0)));
  }

  racine.OrdreNombres = { TAILLE, PENALITE_MS, NIVEAUX, reglages, suite, creerPartie, attendu, toucher,
                          tempsBrut, penalites, tempsTotal, reussite };
  if (typeof module !== "undefined" && module.exports) module.exports = racine.OrdreNombres;
})(typeof window !== "undefined" ? window : globalThis);
