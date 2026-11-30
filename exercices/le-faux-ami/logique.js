// Le faux ami : logique pure (tirage des phrases selon le niveau, découpage, vérification), testable avec node.
(function (racine) {
  const NB_QUESTIONS = 12;
  const NIVEAU_MAX = 10;
  const TOUT_CORRECT = -1; // réponse « Tout est correct »
  const borne = n => Math.min(NIVEAU_MAX, Math.max(1, Math.round(Number(n) || 1)));
  const hasard = n => Math.floor(Math.random() * n);
  const melanger = tab => { const a = [...tab]; for (let i = a.length - 1; i > 0; i--) { const j = hasard(i + 1); [a[i], a[j]] = [a[j], a[i]]; } return a; };

  // Niveaux de contenu tirés pour un niveau de joueur : une fenêtre de 3 niveaux (1 → 1-3 ; 5 → 4-6 ; 10 → 8-10).
  function fenetre(niveau) {
    const n = borne(niveau);
    const bas = Math.min(NIVEAU_MAX - 2, Math.max(1, n - 1));
    return [bas, bas + 2];
  }

  // Découpe "Le [mot] est [là]." en morceaux : [{ texte, mot: false }, { texte: "mot", mot: true, i: 0 }, ...]
  function decouper(phrase) {
    const morceaux = [];
    const re = /\[([^\]]+)\]/g;
    let m, dernier = 0, i = 0;
    while ((m = re.exec(phrase))) {
      if (m.index > dernier) morceaux.push({ texte: phrase.slice(dernier, m.index), mot: false });
      morceaux.push({ texte: m[1], mot: true, i: i++ });
      dernier = re.lastIndex;
    }
    if (dernier < phrase.length) morceaux.push({ texte: phrase.slice(dernier), mot: false });
    return morceaux;
  }

  // Transforme une entrée du contenu en question prête à afficher.
  function question(entree) {
    const [niveau, phrase, faux, bon, explication] = entree;
    const morceaux = decouper(phrase);
    const mots = morceaux.filter(m => m.mot).map(m => m.texte);
    // Phrase corrigée (le mot juste à la place du mot fautif)
    const corrigee = morceaux.map(m => m.mot && m.i === faux ? bon : m.texte).join("");
    return { niveau, phrase, morceaux, mots, faux, bon, explication, corrigee };
  }

  // Nombre de phrases correctes dans une partie : 2, 3 ou 4 (environ une sur quatre), au hasard.
  const nbCorrectes = () => 2 + hasard(3);

  // Tire NB_QUESTIONS phrases différentes dans la fenêtre de niveau, de la plus facile à la plus dure.
  function tirerPartie(contenu, niveau, nCorrectes = nbCorrectes()) {
    const [bas, haut] = fenetre(niveau);
    const pool = contenu.filter(e => e[0] >= bas && e[0] <= haut);
    const correctes = melanger(pool.filter(e => e[2] === TOUT_CORRECT));
    const fautives = melanger(pool.filter(e => e[2] !== TOUT_CORRECT));
    const k = Math.min(nCorrectes, correctes.length, NB_QUESTIONS);
    const pris = correctes.slice(0, k).concat(fautives.slice(0, NB_QUESTIONS - k));
    // Mélange puis tri stable par niveau : les positions des phrases correctes restent imprévisibles.
    const partie = melanger(pris);
    partie.sort((a, b) => a[0] - b[0]);
    return partie.map(question);
  }

  // reponse : indice du mot touché (0, 1, 2…) ou TOUT_CORRECT
  const verifier = (q, reponse) => reponse === q.faux;
  const reussite = bonnes => bonnes / NB_QUESTIONS;

  // Typographie française à l'affichage : espace fine insécable avant : ; ? ! et dans les guillemets.
  const typo = s => String(s).replace(/ ([:;?!»])/g, " $1").replace(/« /g, "« ");

  const api = { NB_QUESTIONS, TOUT_CORRECT, fenetre, decouper, question, nbCorrectes, tirerPartie, verifier, reussite, typo };
  if (typeof module !== "undefined" && module.exports) module.exports = api;
  else racine.FauxAmiLogique = api;
})(typeof window !== "undefined" ? window : globalThis);
