// La commande : génération des commandes et correction (sans dépendance au DOM, testable avec node).
(function (racine) {
  const NB_MANCHES = 6;
  const NOMBRES = ["", "un", "deux", "trois", "quatre", "cinq", "six", "sept", "huit", "neuf"];

  // Réglages selon le niveau (1 à 10)
  function parametres(niv) {
    const n = Math.min(10, Math.max(1, Math.round(niv) || 1));
    const nbArticles = [2, 2, 3, 3, 4, 4, 5, 5, 6, 6][n - 1];
    return {
      nbArticles,
      qteMax: [2, 2, 2, 3, 3, 3, 4, 4, 4, 4][n - 1],
      nbChoix: Math.min(10, nbArticles + 4),
      proches: n >= 5,            // les intrus sont choisis parmi les articles proches (pain gris / pain blanc)
      memeFamille: n >= 8,        // la commande peut contenir deux articles de la même famille
      vitesse: n <= 3 ? 0.9 : n <= 7 ? 1 : 1.05
    };
  }

  // « un pain gris », « une baguette », « trois éclairs au chocolat »
  const quantiteTexte = (article, qte) => (qte === 1 ? (article.g === "f" ? "une" : "un") : NOMBRES[qte]) + " " + (qte === 1 ? article.s : article.p);

  // « a », « a et b », « a, b et c »
  function enumerer(morceaux) {
    if (morceaux.length <= 1) return morceaux.join("");
    return morceaux.slice(0, -1).join(", ") + " et " + morceaux[morceaux.length - 1];
  }

  const melanger = (tab, rand) => { const a = [...tab]; for (let i = a.length - 1; i > 0; i--) { const j = Math.floor(rand() * (i + 1)); [a[i], a[j]] = [a[j], a[i]]; } return a; };
  const choisir = (tab, rand) => tab[Math.floor(rand() * tab.length)];

  // Une commande dans un univers : { univers, nom, lignes: [{ article, qte }], choix: [articles], attendu: {id: qte}, phrase, liste }
  function genererCommande(univers, niv, rand = Math.random) {
    const p = parametres(niv);
    const articles = univers.articles;
    // Articles commandés
    const commandes = [];
    const familles = new Set();
    for (const a of melanger(articles, rand)) {
      if (commandes.length >= p.nbArticles) break;
      if (!p.memeFamille && a.proche && familles.has(a.proche)) continue;
      commandes.push(a);
      if (a.proche) familles.add(a.proche);
    }
    // Quantités : au moins une quantité supérieure à 1 dès que c'est possible
    const qtes = commandes.map(() => 1 + Math.floor(rand() * p.qteMax));
    if (p.qteMax > 1 && qtes.every(q => q === 1)) qtes[Math.floor(rand() * qtes.length)] = 2;
    const lignes = commandes.map((article, i) => ({ article, qte: qtes[i] }));

    // Intrus : articles proches d'abord aux niveaux hauts ; aux niveaux faciles, on évite les articles proches
    const ids = new Set(commandes.map(a => a.id));
    const restants = articles.filter(a => !ids.has(a.id));
    const estProche = a => a.proche && familles.has(a.proche);
    let intrus;
    if (p.proches) intrus = [...melanger(restants.filter(estProche), rand), ...melanger(restants.filter(a => !estProche(a)), rand)];
    else intrus = [...melanger(restants.filter(a => !estProche(a)), rand), ...melanger(restants.filter(estProche), rand)];
    intrus = intrus.slice(0, p.nbChoix - commandes.length);
    const garde = new Set([...ids, ...intrus.map(a => a.id)]);
    const choix = articles.filter(a => garde.has(a.id)); // ordre du rayon

    const liste = enumerer(lignes.map(l => quantiteTexte(l.article, l.qte)));
    const phrase = choisir(univers.debuts, rand) + " " + liste + choisir(univers.fins, rand);
    const attendu = {};
    lignes.forEach(l => { attendu[l.article.id] = l.qte; });
    return { univers: univers.id, nom: univers.nom, lignes, choix, attendu, liste, phrase,
             cle: univers.id + ":" + lignes.map(l => l.article.id + "x" + l.qte).sort().join(",") };
  }

  // Les commandes d'une partie : univers variés (jamais deux fois de suite le même), pas de doublon
  function genererPartie(univers, niv, n = NB_MANCHES, rand = Math.random) {
    const ordre = [];
    while (ordre.length < n) {
      for (const u of melanger(univers, rand)) {
        if (ordre.length && ordre[ordre.length - 1].id === u.id) continue;
        ordre.push(u);
        if (ordre.length >= n) break;
      }
    }
    const vues = new Set(), partie = [];
    for (const u of ordre) {
      let c = null;
      for (let essai = 0; essai < 50 && (!c || vues.has(c.cle)); essai++) c = genererCommande(u, niv, rand);
      vues.add(c.cle);
      partie.push(c);
    }
    return partie;
  }

  // Correction : saisie = { id: qte }. Juste seulement si tous les articles ET toutes les quantités sont exacts.
  function verifier(commande, saisie) {
    const details = commande.choix.map(a => {
      const attendu = commande.attendu[a.id] || 0, donne = saisie[a.id] || 0;
      return { article: a, attendu, donne, ok: attendu === donne };
    });
    return { juste: details.every(d => d.ok), details };
  }

  // Durée d'affichage du texte quand la voix n'est pas disponible (ms)
  const dureeSecours = phrase => 2000 + phrase.split(/\s+/).length * 380;

  const api = { NB_MANCHES, parametres, quantiteTexte, enumerer, genererCommande, genererPartie, verifier, dureeSecours };
  if (typeof module !== "undefined" && module.exports) module.exports = api;
  else racine.CommandeLogique = api;
})(typeof window !== "undefined" ? window : globalThis);
