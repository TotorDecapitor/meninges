// Le mot précis : logique pure (tirage des phrases selon le niveau, vérification), testable avec node.
(function (racine) {
  const NB_QUESTIONS = 12;
  const NIVEAU_MAX = 10;
  const borne = n => Math.min(NIVEAU_MAX, Math.max(1, Math.round(Number(n) || 1)));
  const hasard = n => Math.floor(Math.random() * n);
  const melanger = tab => { const a = [...tab]; for (let i = a.length - 1; i > 0; i--) { const j = hasard(i + 1); [a[i], a[j]] = [a[j], a[i]]; } return a; };

  // Niveaux de contenu tirés pour un niveau de joueur : une fenêtre de 3 niveaux autour du sien
  // (1 → 1 à 3 ; 5 → 4 à 6 ; 10 → 8 à 10).
  function fenetre(niveau) {
    const n = borne(niveau);
    const bas = Math.min(NIVEAU_MAX - 2, Math.max(1, n - 1));
    return [bas, bas + 2];
  }

  // Découpe "avant {vague} après" en morceaux.
  function decouper(phrase) {
    const m = /^(.*)\{([^}]+)\}(.*)$/.exec(phrase);
    if (!m) throw new Error("Phrase sans {mot vague} : " + phrase);
    return { avant: m[1], vague: m[2], apres: m[3] };
  }

  // Transforme une entrée du contenu en question prête à afficher (choix mélangés).
  function question(entree) {
    const [niveau, phrase, bon, ...pieges] = entree;
    const d = decouper(phrase);
    return { niveau, phrase, avant: d.avant, vague: d.vague, apres: d.apres, bon,
             choix: melanger([bon, ...pieges]), ameliore: d.avant + bon + d.apres };
  }

  // Tire NB_QUESTIONS phrases différentes dans la fenêtre de niveau, de la plus facile à la plus dure.
  function tirerPartie(contenu, niveau) {
    const [bas, haut] = fenetre(niveau);
    let pool = contenu.filter(e => e[0] >= bas && e[0] <= haut);
    if (pool.length < NB_QUESTIONS) pool = contenu.slice(); // sécurité (ne devrait pas arriver)
    const pris = melanger(pool).slice(0, NB_QUESTIONS);
    pris.sort((a, b) => a[0] - b[0]);
    return pris.map(question);
  }

  const verifier = (q, choix) => choix === q.bon;
  const reussite = bonnes => bonnes / NB_QUESTIONS;

  // Typographie française à l'affichage : espace fine insécable avant : ; ? ! et dans les guillemets.
  const typo = s => String(s).replace(/ ([:;?!»])/g, " $1").replace(/« /g, "« ");

  const api = { NB_QUESTIONS, fenetre, decouper, question, tirerPartie, verifier, reussite, typo };
  if (typeof module !== "undefined" && module.exports) module.exports = api;
  else racine.MotPrecisLogique = api;
})(typeof window !== "undefined" ? window : globalThis);
