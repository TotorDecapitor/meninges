// L'idée principale : fonctions pures (sans DOM), testables avec node.
(function (racine) {
  const NB_TEXTES = 5;
  const NB_RECENTS = 15;
  const ROLES = ["bonne", "detail", "large", "faux"];

  // Explication affichée après la réponse, selon le résumé choisi
  const EXPLICATIONS = {
    bonne: "C'est l'idée principale : elle résume l'ensemble du texte.",
    detail: "C'est vrai, mais ce n'est qu'un détail du texte.",
    large: "Trop général : le texte parle de quelque chose de plus précis.",
    faux: "Le texte ne dit pas cela : il dit même le contraire."
  };

  const melangerDefaut = tab => { const a = [...tab]; for (let i = a.length - 1; i > 0; i--) { const j = Math.floor(Math.random() * (i + 1)); [a[i], a[j]] = [a[j], a[i]]; } return a; };

  // Choisit nb textes différents, les plus proches du niveau, en évitant les textes joués récemment.
  // On trie par écart de niveau (avec un peu de hasard pour varier), puis on remet dans l'ordre
  // croissant de niveau pour que la partie monte doucement.
  function choisirTextes(textes, niveau, recents, nb = NB_TEXTES, hasard = Math.random) {
    const exclus = new Set((recents || []).slice(-NB_RECENTS));
    let pool = textes.filter(t => !exclus.has(t.id));
    if (pool.length < nb) pool = textes.slice();
    const notes = pool.map(t => ({ t, note: Math.abs(t.niveau - niveau) + hasard() * 1.5 }));
    notes.sort((a, b) => a.note - b.note);
    return notes.slice(0, nb).map(x => x.t).sort((a, b) => a.niveau - b.niveau);
  }

  // Ajoute des ids à la liste des textes récents (sans doublon, NB_RECENTS au plus)
  function noterRecents(recents, ids) {
    let l = (recents || []).filter(x => !ids.includes(x));
    l = l.concat(ids);
    return l.slice(-NB_RECENTS);
  }

  // Prépare une question : les 4 résumés mélangés, avec leur rôle, et l'index de la bonne réponse
  function preparer(texte, melanger = melangerDefaut) {
    const props = melanger(ROLES.map(role => ({ role, texte: texte[role] })));
    return { id: texte.id, texte: texte.texte, propositions: props, bonne: props.findIndex(p => p.role === "bonne") };
  }

  // Compte les mots (morceaux contenant au moins une lettre ou un chiffre)
  const compterMots = t => String(t).trim().split(/\s+/).filter(m => /[\p{L}\p{N}]/u.test(m)).length;

  // Typographie française : espaces insécables avant ; : ! ? » et après «
  const insecables = t => String(t).replace(/ ([;:!?»])/g, " $1").replace(/« /g, "« ");

  const api = { NB_TEXTES, NB_RECENTS, ROLES, EXPLICATIONS, choisirTextes, noterRecents, preparer, compterMots, insecables };
  if (typeof module !== "undefined" && module.exports) module.exports = api;
  else racine.IdeeLogique = api;
})(typeof window !== "undefined" ? window : globalThis);
