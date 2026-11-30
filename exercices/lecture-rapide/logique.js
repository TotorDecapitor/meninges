// Lecture rapide : fonctions pures (sans DOM), testables avec node.
var LectureLogique = (function () {
  var NB_RECENTS = 10;

  // Compte les mots : morceaux séparés par des espaces qui contiennent au moins une lettre ou un chiffre
  // (« l'eau » = 1 mot ; « : », « ! » ou « « » isolés ne comptent pas).
  function compterMots(texte) {
    return String(texte).trim().split(/\s+/).filter(function (m) { return /[\p{L}\p{N}]/u.test(m); }).length;
  }

  // Choisit un texte absent des NB_RECENTS derniers joués. Si tout a été joué récemment
  // (banque trop petite), on évite au moins le tout dernier.
  function choisirTexte(textes, recents, hasard) {
    hasard = hasard || Math.random;
    var exclus = (recents || []).slice(-NB_RECENTS);
    var possibles = textes.filter(function (t) { return exclus.indexOf(t.id) === -1; });
    if (!possibles.length) {
      var dernier = exclus[exclus.length - 1];
      possibles = textes.filter(function (t) { return t.id !== dernier; });
      if (!possibles.length) possibles = textes;
    }
    return possibles[Math.floor(hasard() * possibles.length)];
  }

  // Réglages selon le niveau (1 à 10) : temps de lecture accordé par mot (ms).
  // Niveau 1 : 380 ms par mot (≈ 160 mots/min, 45 s pour un texte de 120 mots) ;
  // niveau 4 : 310 ms (≈ la version d'origine, 35 s) ; niveau 10 : 170 ms (≈ 350 mots/min, 20 s pour 120 mots).
  // À partir du niveau 7, on prend de préférence les textes les plus longs de la banque.
  function msParMot(niveau) {
    var n = Math.min(10, Math.max(1, Math.round(Number(niveau) || 1)));
    return Math.round(380 - (n - 1) * (210 / 9));
  }
  function dureeLecture(mots, niveau) {
    return Math.round(mots * msParMot(niveau) / 1000) * 1000; // arrondi à la seconde
  }

  // Comme choisirTexte, mais aux niveaux 7 et plus, on se limite aux textes au moins aussi longs que la médiane
  // (s'il en reste parmi les textes non joués récemment).
  function choisirTexteNiveau(textes, recents, niveau, hasard) {
    if ((Number(niveau) || 1) < 7) return choisirTexte(textes, recents, hasard);
    var tailles = textes.map(function (t) { return compterMots(t.texte); }).sort(function (a, b) { return a - b; });
    var mediane = tailles[Math.floor(tailles.length / 2)];
    var longs = textes.filter(function (t) { return compterMots(t.texte) >= mediane; });
    var exclus = (recents || []).slice(-NB_RECENTS);
    var dispo = longs.filter(function (t) { return exclus.indexOf(t.id) === -1; });
    return dispo.length ? choisirTexte(dispo, [], hasard) : choisirTexte(textes, recents, hasard);
  }

  // Part de réussite pour le niveau : bonnes réponses / 3.
  function reussite(bonnes, total) { total = total || 3; return bonnes / total; }

  // Ajoute un id à la liste des textes récents (sans doublon, NB_RECENTS au plus)
  function noterRecent(recents, id) {
    var l = (recents || []).filter(function (x) { return x !== id; });
    l.push(id);
    return l.slice(-NB_RECENTS);
  }

  // Prépare une question : propositions mélangées + index de la bonne
  function preparerQuestion(question, melanger) {
    var propositions = melanger([question.r].concat(question.f));
    return { q: question.q, propositions: propositions, bonne: propositions.indexOf(question.r) };
  }

  // Typographie française : espaces insécables avant ; : ! ? » et après « (évite « ! » seul en début de ligne)
  function insecables(texte) {
    return String(texte).replace(/ ([;:!?»])/g, " $1").replace(/« /g, "« ");
  }

  // Vitesse de lecture en mots par minute (arrondie)
  function vitesse(mots, ms) {
    if (!(ms > 0)) return 0;
    return Math.round(mots * 60000 / ms);
  }

  return { NB_RECENTS: NB_RECENTS, compterMots: compterMots, choisirTexte: choisirTexte,
           noterRecent: noterRecent, msParMot: msParMot, dureeLecture: dureeLecture,
           choisirTexteNiveau: choisirTexteNiveau, reussite: reussite, insecables: insecables, preparerQuestion: preparerQuestion, vitesse: vitesse };
})();

if (typeof module !== "undefined") module.exports = LectureLogique;
