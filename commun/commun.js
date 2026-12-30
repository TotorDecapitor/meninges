// Méninges : outils partagés par l'accueil et tous les exercices.
// Chargé avec <script src="../../commun/commun.js"></script> (depuis un exercice) ou "commun/commun.js" (depuis l'accueil).
// Toutes les données du navigateur sont rangées sous le préfixe "meninges-" (le domaine est partagé avec d'autres jeux).

window.Meninges = (() => {
  // Thèmes (ce que les jeux font travailler). L'ordre est celui de l'accueil.
  const THEMES = [
    { id: "memoire",   nom: "Mémoire",               resume: "Retenir et retrouver des informations." , honnete: "tu progresseras surtout à ce jeu. Les études ne montrent pas d'effet sur la mémoire de tous les jours ; ce qui marche pour retenir, c'est se tester et réviser de façon espacée." },
    { id: "attention", nom: "Attention et contrôle", resume: "Rester concentré, résister aux pièges, changer de règle." , honnete: "tu progresseras surtout à ce jeu. Les études ne montrent pas d'effet sur l'attention ou le contrôle de soi au quotidien." },
    { id: "vitesse",   nom: "Vitesse",               resume: "Repérer et réagir vite." , honnete: "tu progresseras surtout à ce jeu. Une seule grande étude suggère un bénéfice à long terme de l'entraînement à la vitesse : c'est une piste, pas une preuve." },
    { id: "langage",   nom: "Langage",               resume: "Orthographe, vocabulaire, conjugaison." , honnete: "ici tu apprends un vrai savoir de la langue, et ce que tu apprends reste." },
    { id: "calcul",    nom: "Calcul",                resume: "Calcul mental et chiffres du quotidien." , honnete: "ici tu apprends un vrai savoir-faire avec les chiffres, utile au quotidien." },
    { id: "lecture",   nom: "Lecture et écoute",     resume: "Comprendre ce qu'on lit et ce qu'on entend." , honnete: "tu progresseras surtout à ce jeu. Pour mieux comprendre ce qu'on lit et entend, rien ne remplace le fait de lire et d'écouter beaucoup." }
  ];

  // Catalogue des exercices. sens : "haut" = un score plus grand est meilleur, "bas" = un score plus petit est meilleur (temps).
  // theme : id d'un THEMES.
  const EXERCICES = [
    { slug: "calcul-eclair",     nom: "Calcul éclair",        couleur: "#2c5bd6", sens: "bas",  unite: "s",       theme: "calcul",    resume: "20 calculs, le plus vite possible." , entraine: "la fluidité en calcul et la mémoire de travail (garder les retenues)." },
    { slug: "couleurs-piegees",  nom: "Couleurs piégées",     couleur: "#c8442f", sens: "haut", unite: "points",  theme: "attention", resume: "Touche la couleur de l'encre, pas celle du mot." , entraine: "l'inhibition : bloquer un réflexe pour donner la bonne réponse." },
    { slug: "memoire-mots",      nom: "Mémoire de mots",      couleur: "#7a4fb8", sens: "haut", unite: "mots",    theme: "memoire",   resume: "Retiens une liste de mots, puis retrouve-les." , entraine: "la mémoire des événements et l'effort de se rappeler." },
    { slug: "maison-qui-compte", nom: "La maison qui compte", couleur: "#b8772a", sens: "haut", unite: "/ 5",     theme: "memoire",   resume: "Des gens entrent et sortent : combien reste-t-il ?" , entraine: "la mémoire de travail : le bloc-notes mental qu'on corrige sans arrêt." },
    { slug: "ordre-nombres",     nom: "Dans l'ordre",         couleur: "#2f8f52", sens: "bas",  unite: "s",       theme: "vitesse",   resume: "Touche les nombres de 1 à 25 dans l'ordre." , entraine: "la recherche visuelle et la vitesse de traitement." },
    { slug: "syllabes",          nom: "Compte les syllabes",  couleur: "#1f8a8a", sens: "haut", unite: "/ 15",    theme: "langage",   resume: "Combien de syllabes dans chaque mot ?" , entraine: "l'écoute des sons de la langue." },
    { slug: "lecture-rapide",    nom: "Lecture rapide",       couleur: "#b23a7a", sens: "haut", unite: "/ 3",     theme: "lecture",   resume: "Lis un court texte en temps limité, puis réponds." , entraine: "la vitesse de lecture, en gardant la compréhension." },
    { slug: "le-bon-accord",     nom: "Le bon accord",        couleur: "#3d6fb3", sens: "haut", unite: "/ 15",    theme: "langage",   resume: "Choisis la bonne orthographe dans la phrase." , entraine: "l'orthographe grammaticale : homophones, accords, participes passés." },
    { slug: "le-mot-precis",     nom: "Le mot précis",        couleur: "#6a5acd", sens: "haut", unite: "/ 12",    theme: "langage",   resume: "Remplace le mot vague par le mot exact." , entraine: "le vocabulaire : choisir le mot juste au lieu d'un mot vague." },
    { slug: "le-faux-ami",       nom: "Le faux ami",          couleur: "#a0522d", sens: "haut", unite: "/ 12",    theme: "langage",   resume: "Repère le mot mal employé dans la phrase." , entraine: "le sens précis des mots qui se ressemblent." },
    { slug: "conjugue-vite",     nom: "Conjugue vite",        couleur: "#2e7d6b", sens: "haut", unite: "/ 15",    theme: "langage",   resume: "Mets le verbe au bon temps." , entraine: "la conjugaison : le bon temps, la bonne forme." },
    { slug: "bonne-affaire",     nom: "Bonne affaire",        couleur: "#c0392b", sens: "haut", unite: "/ 10",    theme: "calcul",    resume: "Soldes, pourcentages, addition à partager." , entraine: "l'aisance avec les chiffres du quotidien (soldes, pourcentages, partage)." },
    { slug: "ordre-de-grandeur", nom: "Ordre de grandeur",    couleur: "#8e6c1f", sens: "haut", unite: "/ 12",    theme: "calcul",    resume: "Estime vite, sans calculer exactement." , entraine: "l'estimation : avoir le bon ordre d'idée sans calculer exactement." },
    { slug: "idee-principale",   nom: "L'idée principale",    couleur: "#9c3d8f", sens: "haut", unite: "/ 5",     theme: "lecture",   resume: "Lis un court texte et choisis le bon résumé." , entraine: "la compréhension : séparer l'essentiel des détails." },
    { slug: "la-commande",       nom: "La commande",          couleur: "#5b7f1d", sens: "haut", unite: "/ 6",     theme: "memoire",   resume: "Écoute une commande, puis retrouve-la." , entraine: "la mémoire de travail auditive : retenir ce qu'on vient d'entendre." },
    { slug: "bien-entendu",      nom: "Bien entendu",         couleur: "#1c6e9c", sens: "haut", unite: "/ 6",     theme: "lecture",   resume: "Écoute un message et réponds à une question." , entraine: "l'écoute attentive et la mémoire de ce qu'on entend." },
    { slug: "suis-la-consigne",  nom: "Suis la consigne",     couleur: "#b5502a", sens: "haut", unite: "points",  theme: "attention", resume: "Applique la consigne, même quand elle change." , entraine: "la flexibilité mentale : passer d'une règle à l'autre." }
  ];

  const PREFIXE = "meninges-";
  const lire = (cle, defaut) => { try { const v = localStorage.getItem(PREFIXE + cle); return v === null ? defaut : JSON.parse(v); } catch { return defaut; } };
  const ecrire = (cle, val) => { try { localStorage.setItem(PREFIXE + cle, JSON.stringify(val)); } catch {} };

  const exercice = slug => EXERCICES.find(e => e.slug === slug);
  const meilleur = slug => lire("record-" + slug, null);

  // Niveau de difficulté par jeu, de 1 à NIVEAU_MAX. Il monte quand on réussit bien, descend quand c'est trop dur.
  const NIVEAU_MAX = 10;
  const niveau = slug => Math.min(NIVEAU_MAX, Math.max(1, lire("niveau-" + slug, 1)));
  const cleJour = d => d.getFullYear() + "-" + String(d.getMonth() + 1).padStart(2, "0") + "-" + String(d.getDate()).padStart(2, "0");
  const auj = () => cleJour(new Date());

  // Enregistre un résultat. reussite (facultatif) : part de réussite de la partie, entre 0 et 1.
  // reussite >= 0,8 -> niveau +1 ; reussite < 0,5 -> niveau -1.
  // Renvoie { record, premier, meilleur, precedent, niveau, ancienNiveau, monte, descend }.
  function enregistrer(slug, score, reussite) {
    const ex = exercice(slug);
    const precedent = meilleur(slug);
    const mieux = precedent === null || (ex && ex.sens === "bas" ? score < precedent : score > precedent);
    if (mieux) ecrire("record-" + slug, score);
    const ancienNiveau = niveau(slug);
    let nv = ancienNiveau;
    if (typeof reussite === "number" && isFinite(reussite)) {
      if (reussite >= 0.8) nv = Math.min(NIVEAU_MAX, nv + 1);
      else if (reussite < 0.5) nv = Math.max(1, nv - 1);
      ecrire("niveau-" + slug, nv);
    }
    const jour = auj();
    const hist = lire("historique-" + slug, []);
    const entree = { date: jour, score, niveau: ancienNiveau };
    if (typeof reussite === "number") entree.reussite = Math.round(reussite * 100) / 100;
    hist.push(entree);
    ecrire("historique-" + slug, hist.slice(-200));
    ecrire("dernier-jour", jour);
    const jours = lire("jours", []);
    if (!jours.includes(jour)) { jours.push(jour); ecrire("jours", jours.slice(-400)); }
    return { record: mieux && precedent !== null, premier: precedent === null, meilleur: mieux ? score : precedent, precedent,
             niveau: nv, ancienNiveau, monte: nv > ancienNiveau, descend: nv < ancienNiveau };
  }

  // Série : nombre de jours d'affilée joués, jusqu'à aujourd'hui (ou hier si on n'a pas encore joué aujourd'hui).
  function serie() {
    const jours = new Set(lire("jours", []));
    const d = new Date();
    if (!jours.has(cleJour(d))) d.setDate(d.getDate() - 1);
    let n = 0;
    while (jours.has(cleJour(d))) { n++; d.setDate(d.getDate() - 1); }
    return n;
  }

  // Niveau moyen d'un thème (jeux déjà joués seulement), ou null si aucun jeu joué.
  function niveauTheme(theme) {
    const joues = EXERCICES.filter(e => e.theme === theme && historique(e.slug).length);
    if (!joues.length) return null;
    return joues.reduce((s, e) => s + niveau(e.slug), 0) / joues.length;
  }

  // Texte « Niveau 3 / 10 » pour l'intro, et phrase de fin de partie sur l'évolution du niveau.
  const texteNiveau = slug => "Niveau " + niveau(slug) + " / " + NIVEAU_MAX;
  const texteEvolution = r => r.monte ? "Niveau " + r.niveau + " atteint : la prochaine partie sera un peu plus dure."
    : r.descend ? "On redescend au niveau " + r.niveau + " pour la prochaine partie."
    : "Tu restes au niveau " + r.niveau + ".";

  // Sauvegarde / restauration de toutes les données des jeux du site (Méninges, Le Mot Juste, Empilo, Klaxon).
  const PREFIXES_SAUVEGARDE = ["meninges-", "motjuste-", "empilo.", "klaxon.", "demineur.", "sudoku.", "rempart.", "comptoir.", "cuistot.", "echecs."];
  function sauvegarde() {
    const donnees = {};
    try {
      for (let i = 0; i < localStorage.length; i++) {
        const k = localStorage.key(i);
        if (PREFIXES_SAUVEGARDE.some(p => k.startsWith(p))) donnees[k] = localStorage.getItem(k);
      }
    } catch {}
    return JSON.stringify({ app: "meninges", version: 1, date: new Date().toISOString(), donnees });
  }
  // Renvoie le nombre d'éléments restaurés ; lance une erreur si le contenu n'est pas une sauvegarde valide.
  function restaurer(texte) {
    const obj = JSON.parse(texte);
    if (!obj || obj.app !== "meninges" || !obj.donnees || typeof obj.donnees !== "object") throw new Error("Ce n'est pas une sauvegarde Méninges.");
    let n = 0;
    for (const [k, v] of Object.entries(obj.donnees)) {
      if (typeof v === "string" && PREFIXES_SAUVEGARDE.some(p => k.startsWith(p))) { localStorage.setItem(k, v); n++; }
    }
    return n;
  }

  // Lecture à voix haute en français (voix du téléphone). Renvoie une promesse résolue à la fin de la phrase
  // (true si lu, false si la synthèse vocale n'est pas disponible ou a échoué). vitesse : 1 = normale.
  const voixDisponible = () => typeof speechSynthesis !== "undefined" && typeof SpeechSynthesisUtterance !== "undefined";
  function choisirVoix() {
    if (!voixDisponible()) return null;
    const voix = speechSynthesis.getVoices().filter(v => /^fr/i.test(v.lang));
    return voix.find(v => /fr-FR/i.test(v.lang) && /premium|enhanced|amélioré/i.test(v.name)) || voix.find(v => /fr-FR/i.test(v.lang)) || voix[0] || null;
  }
  function parler(texte, vitesse = 1) {
    return new Promise(resolve => {
      if (!voixDisponible()) { resolve(false); return; }
      try {
        speechSynthesis.cancel();
        const u = new SpeechSynthesisUtterance(texte);
        u.lang = "fr-FR"; u.rate = vitesse;
        const v = choisirVoix(); if (v) u.voice = v;
        let fini = false;
        const fin = ok => { if (!fini) { fini = true; resolve(ok); } };
        u.onend = () => fin(true); u.onerror = () => fin(false);
        // Filet de sécurité si onend n'arrive jamais (certains navigateurs)
        setTimeout(() => fin(true), 2000 + texte.length * 110 / vitesse);
        speechSynthesis.speak(u);
      } catch { resolve(false); }
    });
  }
  const taireVoix = () => { try { if (voixDisponible()) speechSynthesis.cancel(); } catch {} };

  const historique = slug => lire("historique-" + slug, []);

  // Affiche l'écran dont l'id est donné et masque les autres éléments .ecran
  function montrer(id) {
    document.querySelectorAll(".ecran").forEach(e => { e.hidden = e.id !== id; });
    const el = document.getElementById(id);
    const cible = el && el.querySelector("[autofocus], .btn.principal");
    if (cible) cible.focus({ preventScroll: true });
  }

  // Compte à rebours 3-2-1 dans l'élément donné, puis appelle suite()
  function compteARebours(el, suite, depart = 3) {
    let n = depart; el.textContent = n;
    const t = setInterval(() => {
      n--;
      if (n <= 0) { clearInterval(t); el.textContent = ""; suite(); }
      else el.textContent = n;
    }, 700);
  }

  const aleatoire = (min, max) => min + Math.floor(Math.random() * (max - min + 1));
  const melanger = tab => { const a = [...tab]; for (let i = a.length - 1; i > 0; i--) { const j = Math.floor(Math.random() * (i + 1)); [a[i], a[j]] = [a[j], a[i]]; } return a; };
  const tirer = (tab, n) => melanger(tab).slice(0, n);
  const maintenant = () => performance.now();
  const formatTemps = ms => (ms / 1000).toFixed(1).replace(".", ",");
  const vibrer = ms => { try { navigator.vibrate && navigator.vibrate(ms); } catch {} };
  const echap = s => String(s).replace(/[&<>"]/g, c => ({ "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;" })[c]);

  // Formate un score selon l'exercice (temps en secondes avec virgule, sinon nombre + unité)
  function formatScore(slug, score) {
    const ex = exercice(slug);
    if (!ex || score === null || score === undefined) return "–";
    if (ex.unite === "s") return formatTemps(score) + " s";
    // Singulier pour 0 et 1 (« 1 mot », « 0 point »)
    const unite = Math.abs(score) < 2 && /^[a-zé]+s$/i.test(ex.unite) ? ex.unite.slice(0, -1) : ex.unite;
    return score + " " + unite;
  }

  // Partie interrompue : si on quitte l'app (ou change d'onglet) pendant une partie, elle est annulée
  // pour que les records restent justes. Au retour, la page repart de l'intro avec un message.
  // « Au repos » = l'écran visible est l'intro ou le résultat (ou la page n'a pas d'écrans : l'accueil).
  function auRepos() {
    const visible = [...document.querySelectorAll(".ecran")].find(e => !e.hidden);
    return !visible || visible.id === "intro" || visible.id === "resultat";
  }
  let interrompu = false;
  document.addEventListener("visibilitychange", () => {
    if (document.hidden) { taireVoix(); if (!auRepos()) interrompu = true; }
    else if (interrompu) { try { sessionStorage.setItem(PREFIXE + "interrompu", "1"); } catch {} location.reload(); }
  });
  // Note honnête « ce que ce jeu entraîne » en bas de l'intro de chaque jeu (lien vers la page science).
  document.addEventListener("DOMContentLoaded", () => {
    const intro = document.getElementById("intro");
    const m = location.pathname.match(/\/exercices\/([^/]+)\//);
    const ex = m && exercice(m[1]);
    if (!intro || !ex || !ex.entraine) return;
    const th = THEMES.find(x => x.id === ex.theme);
    const p = document.createElement("p");
    p.className = "note-science";
    p.innerHTML = "<b>Entraîne :</b> " + echap(ex.entraine) + (th && th.honnete ? "<br><b>Honnêtement :</b> " + echap(th.honnete) : "") +
      ' <a href="../../science/#' + ex.slug + '">Ce que dit la science</a>';
    const actions = intro.querySelector(".actions");
    if (actions && actions.nextSibling) intro.insertBefore(p, actions.nextSibling); else intro.appendChild(p);
  });
  document.addEventListener("DOMContentLoaded", () => {
    let flag = null; try { flag = sessionStorage.getItem(PREFIXE + "interrompu"); sessionStorage.removeItem(PREFIXE + "interrompu"); } catch {}
    const intro = document.getElementById("intro");
    if (flag && intro) {
      const p = document.createElement("p");
      p.className = "interruption";
      p.textContent = "Ta partie a été interrompue quand tu as quitté l'app : elle ne compte pas. Tu peux recommencer.";
      intro.insertBefore(p, intro.firstChild);
    }
  });

  return { THEMES, EXERCICES, exercice, lire, ecrire, meilleur, enregistrer, historique, montrer, compteARebours,
           aleatoire, melanger, tirer, maintenant, formatTemps, formatScore, vibrer, echap,
           NIVEAU_MAX, niveau, serie, niveauTheme, texteNiveau, texteEvolution, sauvegarde, restaurer,
           voixDisponible, parler, taireVoix, aujourdhui: auj };
})();
