// Conjugue vite : logique pure (tirage des phrases selon le niveau, chrono par question, vérification), testable avec node.
(function (racine) {
  const NB_QUESTIONS = 15;
  const NB_RECENTS = 45; // phrases des dernières parties, évitées tant que possible

  // Temps de réponse par question selon le niveau (ms) : 15 s au niveau 1, 7 s au niveau 10. Sans réponse = faux.
  const DUREES = [15000, 14000, 13000, 12000, 11000, 10000, 9000, 8000, 7500, 7000];
  const duree = niveau => DUREES[Math.min(10, Math.max(1, Math.round(niveau) || 1)) - 1];

  // Item brut [niveau, phrase, bonne, [3 fausses], explication] → objet
  const normaliser = it => ({ niveau: it[0], phrase: it[1], bonne: it[2], formes: [it[2]].concat(it[3]), explication: it[4], cle: it[1] });

  // Répartition des 15 questions par niveau de contenu : [niveau, nombre].
  // Niveau 1 : tout au niveau 1 ; niveau 2 : 7 + 8 ; ensuite 5 questions de chacun des niveaux N-2, N-1 et N.
  function quotas(niveau) {
    const n = Math.min(10, Math.max(1, Math.round(niveau) || 1));
    if (n === 1) return [[1, NB_QUESTIONS]];
    if (n === 2) return [[1, 7], [2, 8]];
    return [[n - 2, 5], [n - 1, 5], [n, 5]];
  }

  function melanger(tab, hasard) {
    const a = tab.slice();
    for (let i = a.length - 1; i > 0; i--) { const j = Math.floor(hasard() * (i + 1)); [a[i], a[j]] = [a[j], a[i]]; }
    return a;
  }

  // Prend n items dans pool (non déjà pris), en évitant d'abord les récents
  function prendre(pool, n, pris, recents, hasard) {
    const libres = melanger(pool.filter(it => !pris.has(it.cle)), hasard);
    const frais = libres.filter(it => !recents.has(it.cle));
    const vus = libres.filter(it => recents.has(it.cle));
    const choix = frais.concat(vus).slice(0, n);
    choix.forEach(it => pris.add(it.cle));
    return choix;
  }

  // Prépare une question : formes mélangées et index de la bonne
  function preparer(it, hasard) {
    const choix = melanger(it.formes, hasard);
    return { niveau: it.niveau, phrase: it.phrase, choix, bonne: choix.indexOf(it.bonne), reponse: it.bonne, explication: it.explication, cle: it.cle };
  }

  // 15 questions sans doublon, de la plus facile à la plus dure.
  function tirerPartie(brut, niveau, recentsListe, hasard) {
    hasard = hasard || Math.random;
    const items = brut.map(normaliser);
    const recents = new Set(recentsListe || []);
    const pris = new Set();
    let liste = [];
    for (const [nv, nb] of quotas(niveau)) liste = liste.concat(prendre(items.filter(it => it.niveau === nv), nb, pris, recents, hasard));
    // Complément si un niveau manquait d'items : niveaux les plus proches d'abord
    const cible = quotas(niveau).slice(-1)[0][0];
    for (let d = 0; liste.length < NB_QUESTIONS && d <= 10; d++) {
      const pool = items.filter(it => Math.abs(it.niveau - cible) === d);
      liste = liste.concat(prendre(pool, NB_QUESTIONS - liste.length, pris, recents, hasard));
    }
    liste = melanger(liste, hasard).sort((a, b) => a.niveau - b.niveau);
    return liste.slice(0, NB_QUESTIONS).map(it => preparer(it, hasard));
  }

  const verifier = (question, index) => index === question.bonne;

  // Ajoute les clés d'une partie aux récents (NB_RECENTS au plus, sans doublon)
  function noterRecents(recents, cles) {
    const l = (recents || []).filter(c => !cles.includes(c)).concat(cles);
    return l.slice(-NB_RECENTS);
  }

  // Typographie française : espaces insécables avant ; : ! ? » et après «
  const insecables = t => String(t).replace(/ ([;:!?»])/g, "\u00a0$1").replace(/« /g, "«\u00a0");

  // Découpe la phrase autour du trou « _ (infinitif) » : { avant, infinitif, apres }
  function decouper(phrase) {
    const m = /_ \(([^)]+)\)/.exec(phrase);
    return { avant: phrase.slice(0, m.index), infinitif: m[1], apres: phrase.slice(m.index + m[0].length) };
  }

  const api = { NB_QUESTIONS, NB_RECENTS, DUREES, duree, quotas, normaliser, tirerPartie, verifier, noterRecents, insecables, decouper };
  if (typeof module !== "undefined" && module.exports) module.exports = api;
  else racine.ConjugueLogique = api;
})(typeof window !== "undefined" ? window : globalThis);
