// Bien entendu : choix des messages selon le niveau, préparation des questions (sans DOM, testable avec node).
(function (racine) {
  const NB_MESSAGES = 6;

  // Paliers des 6 messages selon le niveau (1 = court, 3 = long avec pièges proches)
  const PALIERS = {
    1: [1, 1, 1, 1, 1, 1], 2: [1, 1, 1, 1, 1, 1], 3: [1, 1, 1, 1, 2, 2], 4: [1, 1, 1, 2, 2, 2],
    5: [2, 2, 2, 2, 2, 2], 6: [2, 2, 2, 2, 3, 3], 7: [2, 2, 2, 3, 3, 3], 8: [2, 2, 3, 3, 3, 3],
    9: [3, 3, 3, 3, 3, 3], 10: [3, 3, 3, 3, 3, 3]
  };
  const borne = niv => Math.min(10, Math.max(1, Math.round(niv) || 1));
  const paliers = niv => PALIERS[borne(niv)];
  // Vitesse de la voix : 0,9 au niveau 1, 1,1 au niveau 10
  const vitesse = niv => Math.round((0.9 + (borne(niv) - 1) * 0.2 / 9) * 100) / 100;

  const melanger = (tab, rand) => { const a = [...tab]; for (let i = a.length - 1; i > 0; i--) { const j = Math.floor(rand() * (i + 1)); [a[i], a[j]] = [a[j], a[i]]; } return a; };

  // Les messages d'une partie : sans doublon, en évitant si possible ceux entendus récemment (liste d'id)
  function choisirMessages(messages, niv, recents = [], rand = Math.random) {
    const dejaVu = new Set(recents), pris = new Set(), liste = [];
    for (const palier of paliers(niv)) {
      const pool = messages.filter(m => m.palier === palier && !pris.has(m.id));
      const frais = pool.filter(m => !dejaVu.has(m.id));
      const m = melanger(frais.length ? frais : pool, rand)[0];
      pris.add(m.id);
      liste.push(m);
    }
    return melanger(liste, rand).sort((a, b) => a.palier - b.palier); // du plus simple au plus long
  }

  // Garde les derniers messages entendus (pour varier d'une partie à l'autre)
  const noterRecents = (recents, ids, max = 40) => [...recents.filter(id => !ids.includes(id)), ...ids].slice(-max);

  // Une question tirée au hasard, choix mélangés : { q, propositions, bonne (index) }
  function preparerQuestion(message, rand = Math.random) {
    const q = message.questions[Math.floor(rand() * message.questions.length)];
    const propositions = melanger([q.bonne, ...q.faux], rand);
    return { q: q.q, propositions, bonne: propositions.indexOf(q.bonne) };
  }

  // Texte adapté à la synthèse vocale : « 14 h 30 » → « 14 heures 30 », « km/h » → « kilomètres à l'heure »
  function pourLaVoix(texte) {
    return texte
      .replace(/\b(\d{1,2}) h (\d{2})\b/g, (_, h, m) => h + (h === "1" ? " heure " : " heures ") + m)
      .replace(/\b(\d{1,2}) h\b/g, (_, h) => h + (h === "1" ? " heure" : " heures"))
      .replace(/km\/h/g, "kilomètres à l'heure");
  }

  // Espaces insécables de la typographie française (avant : ; ? ! % €, entre heures et minutes)
  const insecables = s => String(s)
    .replace(/ ([:;?!%€»])/g, " $1").replace(/« /g, "« ")
    .replace(/\b([A-Z]) (\d)/g, "$1 $2")   // porte A 22, porte B 14
    .replace(/(\d) h( \d{2})?/g, (_, d, m) => d + " h" + (m ? " " + m.trim() : ""));

  // Durée d'affichage du texte quand la voix n'est pas disponible (ms)
  const dureeSecours = texte => 2500 + texte.split(/\s+/).length * 420;

  const api = { NB_MESSAGES, PALIERS, paliers, vitesse, choisirMessages, noterRecents, preparerQuestion, pourLaVoix, insecables, dureeSecours };
  if (typeof module !== "undefined" && module.exports) module.exports = api;
  else racine.EcouteLogique = api;
})(typeof window !== "undefined" ? window : globalThis);
