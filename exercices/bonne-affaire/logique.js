// Bonne affaire : génération des petits problèmes d'argent (sans DOM, testable avec node).
// Tous les montants sont calculés en CENTIMES (entiers) pour éviter les erreurs d'arrondi.
// Chaque question : { type, cle, enonce, question, mode: "choix"|"pave", choix: [textes], bonne: index,
//                     reponse (centimes, ou index pour la comparaison), corrige: texte de correction }.
(function (racine) {
  const NB_QUESTIONS = 10;
  const alea = (min, max) => min + Math.floor(Math.random() * (max - min + 1));
  const parmi = t => t[Math.floor(Math.random() * t.length)];
  const melanger = tab => { const a = [...tab]; for (let i = a.length - 1; i > 0; i--) { const j = Math.floor(Math.random() * (i + 1)); [a[i], a[j]] = [a[j], a[i]]; } return a; };
  // Palier de difficulté : 1 (niveaux 1-3), 2 (niveaux 4-6), 3 (niveaux 7-10)
  const palier = n => n <= 3 ? 1 : n <= 6 ? 2 : 3;

  // Temps par question (s) : 25 s au niveau 1, 12 s au niveau 10
  const tempsQuestion = n => Math.round(25 - (Math.min(10, Math.max(1, n)) - 1) * 13 / 9);

  // ---- Format français -------------------------------------------------------------------
  const NBSP = " ", FINE = " ";
  function milliers(n) { return String(n).replace(/\B(?=(\d{3})+(?!\d))/g, FINE); }
  // 1250 -> « 12,50 € » ; 1200 -> « 12 € »
  function euros(c) {
    const neg = c < 0; c = Math.abs(Math.round(c));
    const e = Math.floor(c / 100), ct = c % 100;
    return (neg ? "−" : "") + milliers(e) + (ct ? "," + String(ct).padStart(2, "0") : "") + NBSP + "€";
  }
  // Toujours avec les centimes (pour un prix « 3,00 € » dans une comparaison)
  function euros2(c) { const e = Math.floor(c / 100), ct = c % 100; return milliers(e) + "," + String(ct).padStart(2, "0") + NBSP + "€"; }
  const pct = p => String(p).replace(".", ",") + NBSP + "%";
  function poids(g) { return g >= 1000 ? String(g / 1000).replace(".", ",") + NBSP + "kg" : g + NBSP + "g"; }

  // Complète la bonne réponse avec 3 distracteurs : d'abord les erreurs typiques (dans l'ordre donné),
  // puis des valeurs proches si besoin. Tous positifs, différents entre eux et de la bonne réponse.
  function avecDistracteurs(bonne, typiques) {
    const vus = new Set([euros(bonne)]), d = [];
    const ajouter = v => {
      if (d.length >= 3 || !Number.isFinite(v)) return;
      v = Math.round(v);
      if (v <= 0 || vus.has(euros(v))) return;
      vus.add(euros(v)); d.push(v);
    };
    typiques.forEach(ajouter);
    const pas = bonne % 100 === 0 ? (bonne >= 5000 ? 500 : 100) : bonne >= 2000 ? 100 : bonne >= 500 ? 50 : 10;
    [bonne + pas, bonne - pas, bonne + 2 * pas, bonne - 2 * pas, Math.round(bonne * 1.1), Math.round(bonne * 0.9)].forEach(ajouter);
    const valeurs = melanger([bonne, ...d]);
    return { choix: valeurs.map(euros), bonne: valeurs.indexOf(bonne) };
  }

  // Fabrique une question à réponse en centimes ; pavé possible si la réponse est en euros ronds.
  function question(type, cle, enonce, q, reponse, typiques, corrige, probaPave) {
    const r = { type, cle, enonce, question: q, reponse, corrige };
    if (reponse % 100 === 0 && reponse <= 99900 && Math.random() < probaPave) {
      r.mode = "pave";
    } else {
      r.mode = "choix";
      Object.assign(r, avecDistracteurs(reponse, typiques));
    }
    return r;
  }

  const PROBA_PAVE = [0, 0.5, 0.3, 0];

  // ---- Types de problèmes ----------------------------------------------------------------
  const ARTICLES = [
    { nom: "Un pull", f: false }, { nom: "Une veste", f: true }, { nom: "Un manteau", f: false }, { nom: "Une lampe", f: true },
    { nom: "Un sac", f: false }, { nom: "Une montre", f: true }, { nom: "Un jean", f: false }, { nom: "Une chemise", f: true },
    { nom: "Un grille-pain", f: false }, { nom: "Une valise", f: true }
  ];

  // Prix soldé : −d % (et, aux niveaux 9-10, une deuxième remise en caisse)
  function solde(n) {
    const p = palier(n), a = parmi(ARTICLES), pron = a.f ? "Elle" : "Il", e = a.f ? "e" : "";
    let P, d;
    if (p === 1) {
      d = parmi([50, 10, 20, 25]);
      do { P = alea(2, 12) * 10; } while ((P * (100 - d)) % 100 !== 0);
    } else if (p === 2) {
      d = parmi([20, 30, 40, 15, 25]);
      do { P = alea(12, 150); } while ((P * (100 - d)) % 50 !== 0);
    } else {
      d = parmi([15, 35, 45, 30, 40]);
      P = alea(21, 199);
      if (n >= 9 && Math.random() < 0.6) {
        const d2 = parmi([10, 20]);
        let essais = 0;
        while ((P * (100 - d) * (100 - d2)) % 100 !== 0 && essais++ < 200) P = alea(21, 199);
        if ((P * (100 - d) * (100 - d2)) % 100 === 0) {
          const c1 = P * (100 - d), c2 = c1 * (100 - d2) / 100;
          return question("solde", "solde2-" + P + "-" + d + "-" + d2,
            a.nom + " coûte " + euros(P * 100) + ". " + pron + " est soldé" + e + " à −" + pct(d) + ", puis −" + pct(d2) + " supplémentaires en caisse.",
            "Combien le paies-tu ?", c2,
            [P * (100 - d - d2), c1, P * 100 - c2, c1 - d2 * 100],
            euros(P * 100) + " − " + pct(d) + " = " + euros(c1) + ", puis − " + pct(d2) + " = " + euros(c2) + " (et non −" + pct(d + d2) + " d'un coup).", 0);
        }
      }
    }
    const c = P * (100 - d);
    return question("solde", "solde-" + P + "-" + d,
      a.nom + " coûte " + euros(P * 100) + ". " + pron + " est soldé" + e + " à −" + pct(d) + ".",
      "Combien le paies-tu ?", c,
      [P * d, P * (100 + d), (P - d) * 100],
      "Remise : " + pct(d) + " de " + euros(P * 100) + " = " + euros(P * d) + ", donc " + euros(P * 100) + " − " + euros(P * d) + " = " + euros(c) + ".",
      PROBA_PAVE[p]);
  }

  // Pourboire : montant du pourboire ou total à payer
  function pourboire(n) {
    const p = palier(n);
    let A, t, total;
    if (p === 1) { A = alea(2, 12) * 10; t = 10; total = false; }
    else if (p === 2) { t = parmi([10, 15, 20]); do { A = alea(20, 90); } while ((A * t) % 50 !== 0); total = Math.random() < 0.5; }
    else { t = parmi([15, 20, 10, 15]); A = alea(25, 160); total = true; }
    const T = A * t; // pourboire en centimes
    const debut = "Au restaurant, l'addition est de " + euros(A * 100) + ". Tu laisses " + pct(t) + " de pourboire.";
    if (!total) {
      return question("pourboire", "pb-" + A + "-" + t, debut, "Combien laisses-tu de pourboire ?", T,
        [T * 10, A * 100 + T, t * 100, Math.round(T / 10)],
        pct(t) + " de " + euros(A * 100) + " = " + euros(T) + ".", PROBA_PAVE[p]);
    }
    return question("pourboire", "pbt-" + A + "-" + t, debut, "Combien paies-tu en tout ?", A * 100 + T,
      [A * 100 + t * 100, A * 100 + Math.round(T / 10), A * 100 - T, T],
      pct(t) + " de " + euros(A * 100) + " = " + euros(T) + ", donc " + euros(A * 100) + " + " + euros(T) + " = " + euros(A * 100 + T) + ".", PROBA_PAVE[p]);
  }

  // Addition partagée entre N personnes (avec pourboire aux niveaux hauts)
  function partage(n) {
    const p = palier(n);
    let N, T, par;
    if (p === 1) { N = alea(2, 4); par = alea(1, 8) * 500; T = N * par; }
    else if (p === 2) { N = alea(3, 6); do { par = alea(16, 70) * 50; } while (par % 100 === 0); T = N * par; }
    else {
      N = alea(4, 8);
      let essais = 0;
      do { T = alea(40, 240) * 100; } while (((T * 110 / 100) % N !== 0 || (T * 110 / 100 / N) % 100 === 0) && essais++ < 500);
      const totalTip = T * 110 / 100;
      if (totalTip % N === 0) {
        par = totalTip / N;
        return question("partage", "pt2-" + T + "-" + N,
          "Vous êtes " + N + " au restaurant. L'addition est de " + euros(T) + " et vous ajoutez 10" + NBSP + "% de pourboire. Vous partagez en parts égales.",
          "Combien paie chacun ?", par,
          [T / N, totalTip / (N - 1), totalTip / (N + 1), (T + 1000) / N],
          euros(T) + " + 10" + NBSP + "% = " + euros(totalTip) + ", puis " + euros(totalTip) + " ÷ " + N + " = " + euros(par) + ".", 0);
      }
      N = 4; T = 8800; par = 2200;
    }
    return question("partage", "pt-" + T + "-" + N,
      "Vous êtes " + N + " au restaurant. L'addition est de " + euros(T) + " et vous partagez en parts égales.",
      "Combien paie chacun ?", par,
      [T / (N - 1), T / (N + 1), par + 100, par - 100],
      euros(T) + " ÷ " + N + " = " + euros(par) + ".", PROBA_PAVE[p]);
  }

  // Prix au kilo : quelle offre est la moins chère au kilo ?
  const PRODUITS = ["du café", "du riz", "des cerises", "du fromage râpé", "des pâtes", "du chocolat", "des noix", "du thé", "du miel", "des fraises"];
  function kilo(n) {
    const p = palier(n);
    const nb = p === 1 ? 2 : 3;
    const ecartMin = p === 1 ? 0.25 : p === 2 ? 0.12 : 0.06;            // écart minimal entre la meilleure et les autres
    const grammages = p === 1 ? [500, 1000, 250, 2000] : p === 2 ? [250, 500, 1000, 2000, 1500] : [250, 400, 500, 750, 1000, 1500, 600, 300];
    const pasPrix = p === 1 ? 50 : 10;                                    // prix arrondis à 50 ou 10 centimes
    for (let essai = 0; essai < 500; essai++) {
      const base = alea(p === 1 ? 4 : 3, 20) * 100;                        // prix au kilo de référence (centimes)
      const gs = melanger(grammages).slice(0, nb);
      const offres = gs.map(g => {
        const facteur = 0.75 + Math.random() * 0.6;
        const prix = Math.max(pasPrix, Math.round(base * facteur * g / 1000 / pasPrix) * pasPrix);
        return { g, prix, kilo: prix * 1000 / g };
      });
      const tri = [...offres].sort((a, b) => a.kilo - b.kilo);
      // La meilleure doit être nettement moins chère au kilo que la suivante (pas d'ambiguïté)
      if (tri[1].kilo < tri[0].kilo * (1 + ecartMin)) continue;
      if (p === 3 && tri[1].kilo > tri[0].kilo * 1.25) continue;            // aux niveaux hauts, des prix proches
      const meilleure = tri[0];
      const prod = parmi(PRODUITS);
      const lettres = ["A", "B", "C"];
      const choix = offres.map((o, i) => lettres[i] + " : " + poids(o.g) + " pour " + euros2(o.prix));
      const corrige = offres.map((o, i) => lettres[i] + (Number.isInteger(o.kilo) ? " = " : " ≈ ") + euros2(Math.round(o.kilo)) + "/kg").join(" ; ") + ".";
      return { type: "kilo", cle: "kg-" + offres.map(o => o.g + ":" + o.prix).join("-"), enonce: "Au marché, on vend " + prod + " en plusieurs formats.",
               question: "Quelle est la meilleure affaire ?", mode: "choix", choix, bonne: offres.indexOf(meilleure), reponse: offres.indexOf(meilleure), corrige };
    }
    return null;
  }

  // Monnaie à rendre
  const ACHATS = ["un livre", "un bouquet", "une place de cinéma", "un jouet", "une pizza", "un parapluie", "un t-shirt", "une boîte de chocolats"];
  function monnaie(n) {
    const p = palier(n);
    let prix, B, texte, cle;
    if (p === 1) {
      B = parmi([10, 20, 50]) * 100; prix = alea(2, B / 100 - 1) * 100;
      texte = "Tu achètes " + parmi(ACHATS) + " à " + euros(prix) + ". Tu paies avec un billet de " + euros(B) + ".";
      cle = "mn-" + prix + "-" + B;
    } else if (p === 2) {
      B = parmi([20, 50]) * 100;
      do { prix = alea(3, B / 100 - 2) * 100 + alea(1, 9) * 10; } while (prix % 100 === 0);
      texte = "Tu achètes " + parmi(ACHATS) + " à " + euros(prix) + ". Tu paies avec un billet de " + euros(B) + ".";
      cle = "mn-" + prix + "-" + B;
    } else {
      B = parmi([20, 50]) * 100;
      const k = n >= 9 ? 3 : 2;
      let items;
      do { items = Array.from({ length: k }, () => alea(1, B === 2000 ? 6 : 15) * 100 + alea(1, 19) * 5); prix = items.reduce((s, x) => s + x, 0); }
      while (prix >= B - 100 || prix % 100 === 0);
      texte = "Tes achats : " + items.map(euros).join(" + ") + ". Tu paies avec un billet de " + euros(B) + ".";
      cle = "mn-" + items.join("+") + "-" + B;
    }
    const r = B - prix, c = prix % 100;
    // Erreurs typiques : oublier la retenue (+1 €), prendre les centimes à l'envers, se tromper de 10 centimes
    const typiques = c ? [r + 100, (B - prix - (100 - c)) + c, r - 100, r + 10, r - 10] : [r + 100, r - 100, r + 500];
    return question("monnaie", cle, texte, "Combien doit-on te rendre ?", r, typiques,
      euros(B) + " − " + euros(prix) + " = " + euros(r) + ".", PROBA_PAVE[p]);
  }

  // TVA : prix hors taxes -> TTC (et TTC -> HT aux niveaux hauts)
  function tva(n) {
    const p = palier(n);
    if (p === 3 && Math.random() < 0.4) {
      const r = parmi([20, 10]);
      let H; do { H = alea(3, 40) * 5; } while ((H * (100 + r)) % 100 !== 0);
      const ttc = H * (100 + r);
      return question("tva", "tvar-" + H + "-" + r,
        "Un article coûte " + euros(ttc) + " TTC, avec une TVA de " + pct(r) + ".",
        "Quel est son prix hors taxes ?", H * 100,
        [ttc * (100 - r) / 100, ttc - r * 100, ttc * r / 100],
        "HT × " + (1 + r / 100).toFixed(2).replace(".", ",") + " = TTC, donc HT = " + euros(ttc) + " ÷ " + (1 + r / 100).toFixed(2).replace(".", ",") + " = " + euros(H * 100) + " (et non " + euros(ttc) + " − " + pct(r) + ").", 0);
    }
    let r, H;
    if (p === 1) { r = parmi([10, 20]); H = alea(2, 20) * 10; }
    else if (p === 2) { r = parmi([20, 10, 20]); H = alea(12, 150); }
    else { r = parmi([21, 6, 20, 21]); H = alea(15, 190); }
    const taxe = H * r, ttc = H * 100 + taxe;
    return question("tva", "tva-" + H + "-" + r,
      "Un artisan annonce " + euros(H * 100) + " hors taxes. Il faut ajouter la TVA à " + pct(r) + ".",
      "Quel est le prix TTC ?", ttc,
      [taxe, H * 100 - taxe, H * 100 + r * 100, H * 100 + taxe * 10],
      "TVA : " + pct(r) + " de " + euros(H * 100) + " = " + euros(taxe) + ", donc " + euros(H * 100) + " + " + euros(taxe) + " = " + euros(ttc) + ".", PROBA_PAVE[p]);
  }

  // « 2 achetés, le 3e offert »
  const LOTS = ["pots de confiture", "paquets de biscuits", "yaourts", "bouteilles de jus", "savons", "boîtes de thé", "carnets", "paquets de café"];
  function lot(n) {
    const p = palier(n);
    let q, u;
    if (p === 1) { q = 3; u = alea(2, 9) * 100; }
    else if (p === 2) { q = parmi([6, 3, 6]); u = alea(1, 5) * 100 + 50; }
    else { q = parmi([4, 5, 7, 8]); u = alea(12, 49) * 10; }
    const payes = q - Math.floor(q / 3), total = payes * u;
    const nom = parmi(LOTS);
    return question("lot", "lot-" + q + "-" + u,
      "Les " + nom + " coûtent " + euros(u) + " pièce. Promotion : 2 achetés, le 3e offert. Tu en prends " + q + ".",
      "Combien paies-tu ?", total,
      [q * u, (q - 1) * u, (payes - 1) * u, (payes + 1) * u, Math.round(q * u * 2 / 3)],
      "Sur " + q + ", " + Math.floor(q / 3) + " " + (Math.floor(q / 3) > 1 ? "sont offerts" : "est offert") + " : tu en paies " + payes + " × " + euros(u) + " = " + euros(total) + ".", PROBA_PAVE[p]);
  }

  const TYPES = { solde, pourboire, partage, kilo, monnaie, tva, lot };

  // Une partie : chaque type au moins une fois, puis des types au hasard ; pas deux questions identiques.
  function genererPartie(n, nb = NB_QUESTIONS) {
    n = Math.min(10, Math.max(1, n || 1));
    const noms = Object.keys(TYPES);
    let ordre = melanger(noms);
    while (ordre.length < nb) ordre.push(parmi(noms));
    ordre = melanger(ordre.slice(0, nb));
    const vues = new Set(), liste = [];
    for (const t of ordre) {
      let q = null;
      for (let essai = 0; essai < 200 && (!q || vues.has(q.cle)); essai++) q = TYPES[t](n);
      vues.add(q.cle);
      liste.push(q);
    }
    return liste;
  }

  const api = { NB_QUESTIONS, TYPES, genererPartie, tempsQuestion, euros, palier };
  if (typeof module !== "undefined" && module.exports) module.exports = api;
  else racine.BonneAffaire = api;
})(typeof window !== "undefined" ? window : globalThis);
