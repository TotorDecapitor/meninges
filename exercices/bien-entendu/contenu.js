// Bien entendu : messages du quotidien lus à voix haute, avec leurs questions.
// palier 1 : une ou deux infos, phrase courte ; palier 2 : deux ou trois infos ; palier 3 : quatre ou cinq infos, pièges proches.
// Chaque question : q, bonne, faux (3 mauvaises réponses). Une question est tirée au hasard pour chaque message.
// Les heures sont écrites « 14 h 30 » : la logique les transforme pour la voix (« 14 heures 30 »).
(function (racine) {
  const MESSAGES = [
    // ───────── Palier 1 ─────────
    { id: "p1-01", palier: 1, type: "Annonce en gare",
      texte: "Mesdames et messieurs, le train pour Liège partira voie 6.",
      questions: [
        { q: "De quelle voie part le train ?", bonne: "Voie 6", faux: ["Voie 3", "Voie 8", "Voie 9"] },
        { q: "Où va le train ?", bonne: "À Liège", faux: ["À Lille", "À Mons", "À Gand"] }
      ] },
    { id: "p1-02", palier: 1, type: "Message vocal d'une amie",
      texte: "Salut, c'est Julie. Je serai en retard ce soir : commencez à manger sans moi !",
      questions: [
        { q: "Que demande Julie ?", bonne: "De commencer à manger sans elle", faux: ["De l'attendre pour manger", "De venir la chercher", "D'annuler le repas"] },
        { q: "Qui a laissé ce message ?", bonne: "Julie", faux: ["Sophie", "Claire", "Nadia"] }
      ] },
    { id: "p1-03", palier: 1, type: "Conseil du pharmacien",
      texte: "Prenez un comprimé le matin, pendant le petit-déjeuner.",
      questions: [
        { q: "Quand faut-il prendre le comprimé ?", bonne: "Le matin, au petit-déjeuner", faux: ["Le soir, au coucher", "À midi, avant le repas", "L'après-midi, au goûter"] },
        { q: "Combien de comprimés faut-il prendre ?", bonne: "Un", faux: ["Deux", "Trois", "Un demi"] }
      ] },
    { id: "p1-04", palier: 1, type: "Météo",
      texte: "Demain, il pleuvra toute la journée sur l'ensemble du pays.",
      questions: [
        { q: "Quel temps fera-t-il demain ?", bonne: "De la pluie toute la journée", faux: ["Du soleil toute la journée", "De la neige le matin", "Du vent sur la côte"] }
      ] },
    { id: "p1-05", palier: 1, type: "Message du dentiste",
      texte: "Bonjour, ici le cabinet du docteur Lambert. Votre rendez-vous de jeudi est déplacé à vendredi.",
      questions: [
        { q: "Quel jour a lieu le nouveau rendez-vous ?", bonne: "Vendredi", faux: ["Jeudi", "Mardi", "Samedi"] },
        { q: "Comment s'appelle le docteur ?", bonne: "Lambert", faux: ["Dubois", "Martin", "Lefèvre"] }
      ] },
    { id: "p1-06", palier: 1, type: "Annonce au supermarché",
      texte: "Chers clients, notre magasin fermera ses portes dans 15 minutes.",
      questions: [
        { q: "Dans combien de temps le magasin ferme-t-il ?", bonne: "15 minutes", faux: ["5 minutes", "30 minutes", "1 heure"] }
      ] },
    { id: "p1-07", palier: 1, type: "Annonce dans le bus",
      texte: "En raison de travaux, l'arrêt Place communale n'est pas desservi aujourd'hui.",
      questions: [
        { q: "Quel arrêt n'est pas desservi ?", bonne: "Place communale", faux: ["Gare centrale", "Hôtel de ville", "Place du marché"] },
        { q: "Pourquoi l'arrêt n'est-il pas desservi ?", bonne: "À cause de travaux", faux: ["À cause d'une grève", "À cause de la neige", "À cause d'un accident"] }
      ] },
    { id: "p1-08", palier: 1, type: "Message vocal de maman",
      texte: "Coucou, c'est maman. N'oublie pas d'acheter du pain en rentrant !",
      questions: [
        { q: "Que faut-il acheter ?", bonne: "Du pain", faux: ["Du lait", "Des œufs", "Du fromage"] }
      ] },
    { id: "p1-09", palier: 1, type: "Annonce à l'aéroport",
      texte: "Les passagers du vol pour Madrid sont attendus porte 12.",
      questions: [
        { q: "À quelle porte faut-il se rendre ?", bonne: "Porte 12", faux: ["Porte 4", "Porte 18", "Porte 25"] },
        { q: "Où va ce vol ?", bonne: "À Madrid", faux: ["À Rome", "À Lisbonne", "À Berlin"] }
      ] },
    { id: "p1-10", palier: 1, type: "Message du garage",
      texte: "Bonjour, ici le garage. Votre voiture est prête, vous pouvez venir la chercher.",
      questions: [
        { q: "Que dit le garage ?", bonne: "La voiture est prête", faux: ["La voiture sera prête demain", "Il manque une pièce", "Il faut rappeler le garage"] }
      ] },
    { id: "p1-11", palier: 1, type: "Annonce de la bibliothèque",
      texte: "La bibliothèque sera fermée lundi prochain, jour férié.",
      questions: [
        { q: "Quand la bibliothèque est-elle fermée ?", bonne: "Lundi prochain", faux: ["Mardi prochain", "Ce samedi", "Tout le mois"] },
        { q: "Pourquoi est-elle fermée ?", bonne: "C'est un jour férié", faux: ["Pour des travaux", "Pour un inventaire", "Le personnel est en formation"] }
      ] },
    { id: "p1-12", palier: 1, type: "Message vocal d'un ami",
      texte: "Salut, c'est Marc. Le match de tennis de samedi est annulé : il va pleuvoir.",
      questions: [
        { q: "Qu'est-ce qui est annulé ?", bonne: "Le match de tennis", faux: ["Le match de football", "Le repas de samedi", "La balade à vélo"] },
        { q: "Pourquoi est-ce annulé ?", bonne: "Il va pleuvoir", faux: ["Marc est malade", "Le terrain est fermé", "Il fera trop chaud"] }
      ] },
    { id: "p1-13", palier: 1, type: "Annonce de la commune",
      texte: "La piscine communale rouvre ses portes ce mercredi, après trois semaines de travaux.",
      questions: [
        { q: "Quel jour la piscine rouvre-t-elle ?", bonne: "Mercredi", faux: ["Lundi", "Vendredi", "Dimanche"] },
        { q: "Combien de temps ont duré les travaux ?", bonne: "Trois semaines", faux: ["Une semaine", "Deux mois", "Dix jours"] }
      ] },
    { id: "p1-14", palier: 1, type: "Conseil du médecin",
      texte: "Buvez au moins un litre et demi d'eau par jour.",
      questions: [
        { q: "Combien d'eau faut-il boire par jour ?", bonne: "Au moins un litre et demi", faux: ["Au moins un demi-litre", "Au moins trois litres", "Au moins un verre"] }
      ] },
    { id: "p1-15", palier: 1, type: "Annonce en gare",
      texte: "Le train à destination de Bruxelles a un retard d'environ 10 minutes.",
      questions: [
        { q: "Quel est le retard du train ?", bonne: "Environ 10 minutes", faux: ["Environ 5 minutes", "Environ 30 minutes", "Environ 1 heure"] },
        { q: "Où va le train ?", bonne: "À Bruxelles", faux: ["À Anvers", "À Charleroi", "À Namur"] }
      ] },
    { id: "p1-16", palier: 1, type: "Message du restaurant",
      texte: "Bonjour, nous confirmons votre réservation pour quatre personnes, ce samedi soir.",
      questions: [
        { q: "Pour combien de personnes est la réservation ?", bonne: "4", faux: ["2", "6", "8"] },
        { q: "Pour quand est la réservation ?", bonne: "Samedi soir", faux: ["Dimanche midi", "Vendredi soir", "Lundi soir"] }
      ] },
    { id: "p1-17", palier: 1, type: "Message de la poste",
      texte: "Bonjour, un colis vous attend au bureau de poste. Pensez à apporter votre carte d'identité.",
      questions: [
        { q: "Que faut-il apporter ?", bonne: "Sa carte d'identité", faux: ["Une facture", "Son permis de conduire", "Un grand sac"] },
        { q: "Où attend le colis ?", bonne: "Au bureau de poste", faux: ["Chez le voisin", "Devant la porte", "À la mairie"] }
      ] },
    { id: "p1-18", palier: 1, type: "Message de l'école",
      texte: "Rappel : demain, les enfants doivent apporter leur maillot pour la piscine.",
      questions: [
        { q: "Que doivent apporter les enfants ?", bonne: "Leur maillot", faux: ["Leur pique-nique", "Leurs bottes", "Un livre"] }
      ] },
    { id: "p1-19", palier: 1, type: "Météo",
      texte: "Attention, forte chaleur cet après-midi : jusqu'à 34 degrés.",
      questions: [
        { q: "Quelle température est annoncée ?", bonne: "Jusqu'à 34 degrés", faux: ["Jusqu'à 24 degrés", "Jusqu'à 30 degrés", "Jusqu'à 38 degrés"] }
      ] },
    { id: "p1-20", palier: 1, type: "Message vocal du plombier",
      texte: "Bonjour, c'est le plombier. Je passerai chez vous demain matin, vers 10 h.",
      questions: [
        { q: "Vers quelle heure passera le plombier ?", bonne: "Vers 10 h", faux: ["Vers 8 h", "Vers 14 h", "Vers 18 h"] },
        { q: "Qui a laissé ce message ?", bonne: "Le plombier", faux: ["L'électricien", "Le facteur", "Le peintre"] }
      ] },
    { id: "p1-21", palier: 1, type: "Annonce au magasin",
      texte: "Ce week-end, toutes les chaussures sont à moitié prix.",
      questions: [
        { q: "Qu'est-ce qui est en promotion ?", bonne: "Les chaussures", faux: ["Les manteaux", "Les sacs", "Les pulls"] },
        { q: "Quand a lieu la promotion ?", bonne: "Ce week-end", faux: ["Toute la semaine", "Ce lundi", "Le mois prochain"] }
      ] },
    { id: "p1-22", palier: 1, type: "Annonce au cinéma",
      texte: "La séance de 20 h est complète. Il reste des places pour celle de 22 h.",
      questions: [
        { q: "Quelle séance a encore des places ?", bonne: "Celle de 22 h", faux: ["Celle de 20 h", "Celle de 18 h", "Celle de 21 h"] }
      ] },

    // ───────── Palier 2 ─────────
    { id: "p2-01", palier: 2, type: "Annonce en gare",
      texte: "Le train de 9 h 42 à destination d'Ostende partira avec environ 15 minutes de retard, voie 3.",
      questions: [
        { q: "À quelle heure ce train devait-il partir ?", bonne: "9 h 42", faux: ["9 h 24", "8 h 42", "9 h 52"] },
        { q: "Quel est le retard annoncé ?", bonne: "Environ 15 minutes", faux: ["Environ 5 minutes", "Environ 10 minutes", "Environ 25 minutes"] },
        { q: "De quelle voie part le train ?", bonne: "Voie 3", faux: ["Voie 2", "Voie 5", "Voie 13"] }
      ] },
    { id: "p2-02", palier: 2, type: "Message vocal d'un ami",
      texte: "Salut, c'est Thomas. On se retrouve à 19 h devant le cinéma, et pas au restaurant comme prévu. Je réserve les places.",
      questions: [
        { q: "Où est le rendez-vous ?", bonne: "Devant le cinéma", faux: ["Au restaurant", "Devant la gare", "Chez Thomas"] },
        { q: "À quelle heure est le rendez-vous ?", bonne: "19 h", faux: ["17 h", "18 h", "20 h"] },
        { q: "De quoi Thomas s'occupe-t-il ?", bonne: "Il réserve les places", faux: ["Il réserve le restaurant", "Il achète le pop-corn", "Il vient en voiture"] }
      ] },
    { id: "p2-03", palier: 2, type: "Conseil du pharmacien",
      texte: "Ce sirop se prend trois fois par jour, après les repas. Agitez bien le flacon avant usage.",
      questions: [
        { q: "Combien de fois par jour faut-il prendre le sirop ?", bonne: "Trois fois", faux: ["Une fois", "Deux fois", "Quatre fois"] },
        { q: "Quand faut-il le prendre ?", bonne: "Après les repas", faux: ["Avant les repas", "Au coucher", "Entre les repas"] },
        { q: "Que faut-il faire avant usage ?", bonne: "Agiter le flacon", faux: ["Chauffer le flacon", "Mettre le flacon au frais", "Diluer le sirop dans l'eau"] }
      ] },
    { id: "p2-04", palier: 2, type: "Message du dentiste",
      texte: "Bonjour, ici le cabinet dentaire. Nous vous rappelons votre rendez-vous de mardi à 16 h 30. Merci d'apporter votre carte de mutuelle.",
      questions: [
        { q: "Quel jour a lieu le rendez-vous ?", bonne: "Mardi", faux: ["Lundi", "Mercredi", "Jeudi"] },
        { q: "À quelle heure est le rendez-vous ?", bonne: "16 h 30", faux: ["16 h", "17 h 30", "15 h 30"] },
        { q: "Que faut-il apporter ?", bonne: "Sa carte de mutuelle", faux: ["Sa carte bancaire", "Ses radios", "Une ordonnance"] }
      ] },
    { id: "p2-05", palier: 2, type: "Météo",
      texte: "Demain matin, du brouillard sur le nord du pays. L'après-midi, le soleil reviendra partout, avec 18 degrés.",
      questions: [
        { q: "Quel temps fera-t-il demain matin dans le nord ?", bonne: "Du brouillard", faux: ["De la pluie", "De la neige", "Du soleil"] },
        { q: "Quelle température est annoncée l'après-midi ?", bonne: "18 degrés", faux: ["8 degrés", "15 degrés", "21 degrés"] },
        { q: "Quand le soleil reviendra-t-il ?", bonne: "L'après-midi", faux: ["Le matin", "Le soir", "Après-demain"] }
      ] },
    { id: "p2-06", palier: 2, type: "Annonce à l'aéroport",
      texte: "Le vol pour Nice embarquera porte B 14, à partir de 11 h 10.",
      questions: [
        { q: "À quelle porte a lieu l'embarquement ?", bonne: "Porte B 14", faux: ["Porte B 4", "Porte D 14", "Porte B 40"] },
        { q: "Où va ce vol ?", bonne: "À Nice", faux: ["À Nantes", "À Naples", "À Nîmes"] },
        { q: "À partir de quelle heure embarque-t-on ?", bonne: "11 h 10", faux: ["10 h 10", "11 h 50", "12 h 10"] }
      ] },
    { id: "p2-07", palier: 2, type: "Message de l'école",
      texte: "Bonjour madame, c'est l'école. Votre fils Lucas a un peu de fièvre. Pouvez-vous venir le chercher avant midi ?",
      questions: [
        { q: "Qu'est-ce qui ne va pas pour Lucas ?", bonne: "Il a un peu de fièvre", faux: ["Il a mal au ventre", "Il a mal aux dents", "Il s'est blessé au genou"] },
        { q: "Avant quelle heure faut-il venir ?", bonne: "Avant midi", faux: ["Avant 10 h", "Avant 14 h", "Avant 16 h"] },
        { q: "Qui a laissé ce message ?", bonne: "L'école", faux: ["Le médecin", "La crèche", "Le club de sport"] }
      ] },
    { id: "p2-08", palier: 2, type: "Annonce au supermarché",
      texte: "Promotion au rayon boucherie : pour deux poulets achetés, le troisième est offert. Offre valable jusqu'à samedi.",
      questions: [
        { q: "Dans quel rayon est la promotion ?", bonne: "La boucherie", faux: ["La poissonnerie", "La boulangerie", "La fromagerie"] },
        { q: "Quelle est l'offre ?", bonne: "Le troisième poulet offert", faux: ["Le deuxième poulet offert", "Le deuxième poulet à moitié prix", "20 % sur tous les poulets"] },
        { q: "Jusqu'à quand l'offre est-elle valable ?", bonne: "Samedi", faux: ["Vendredi", "Dimanche", "Mercredi"] }
      ] },
    { id: "p2-09", palier: 2, type: "Annonce dans le bus",
      texte: "Suite à une manifestation, la ligne 12 est déviée par la rue de la Station. Les arrêts Hôtel de ville et Théâtre ne sont pas desservis.",
      questions: [
        { q: "Quelle ligne est déviée ?", bonne: "La ligne 12", faux: ["La ligne 2", "La ligne 20", "La ligne 21"] },
        { q: "Quel arrêt n'est pas desservi ?", bonne: "Théâtre", faux: ["Station", "Gare", "Église"] },
        { q: "Pourquoi la ligne est-elle déviée ?", bonne: "À cause d'une manifestation", faux: ["À cause de travaux", "À cause d'un accident", "À cause d'une panne"] }
      ] },
    { id: "p2-10", palier: 2, type: "Message vocal d'une sœur",
      texte: "Coucou, c'est Anne. Pour l'anniversaire de papa dimanche, j'apporte le gâteau. Toi, tu t'occupes des boissons ?",
      questions: [
        { q: "Qu'apporte Anne ?", bonne: "Le gâteau", faux: ["Les boissons", "Le cadeau", "Les fleurs"] },
        { q: "Que te demande-t-elle d'apporter ?", bonne: "Les boissons", faux: ["Le gâteau", "Le cadeau", "Les bougies"] },
        { q: "De qui fête-t-on l'anniversaire ?", bonne: "De papa", faux: ["De maman", "D'Anne", "De grand-mère"] }
      ] },
    { id: "p2-11", palier: 2, type: "Message du laboratoire",
      texte: "Votre prise de sang aura lieu jeudi à 7 h 30. Vous devez être à jeun : ne mangez rien après minuit.",
      questions: [
        { q: "Quel jour a lieu la prise de sang ?", bonne: "Jeudi", faux: ["Mardi", "Mercredi", "Vendredi"] },
        { q: "À quelle heure ?", bonne: "7 h 30", faux: ["8 h 30", "7 h", "6 h 30"] },
        { q: "Que faut-il faire avant la prise de sang ?", bonne: "Ne rien manger après minuit", faux: ["Boire beaucoup d'eau", "Prendre un petit-déjeuner léger", "Arriver une heure en avance"] }
      ] },
    { id: "p2-12", palier: 2, type: "Annonce de la commune",
      texte: "Attention : mardi, le marché s'installe sur la place. Le stationnement y sera interdit de 6 h à 14 h.",
      questions: [
        { q: "Quel jour le stationnement est-il interdit ?", bonne: "Mardi", faux: ["Lundi", "Mercredi", "Samedi"] },
        { q: "À quelles heures est-il interdit ?", bonne: "De 6 h à 14 h", faux: ["De 8 h à 12 h", "De 6 h à 12 h", "De 7 h à 14 h"] },
        { q: "Pourquoi est-il interdit ?", bonne: "À cause du marché", faux: ["À cause d'une brocante", "À cause de travaux", "À cause d'un concert"] }
      ] },
    { id: "p2-13", palier: 2, type: "Message du club de sport",
      texte: "Bonjour à tous, l'entraînement de basket de mercredi est avancé à 17 h. Prenez une gourde, il fait chaud dans la salle.",
      questions: [
        { q: "De quel sport s'agit-il ?", bonne: "Le basket", faux: ["Le volley", "Le handball", "Le badminton"] },
        { q: "À quelle heure est l'entraînement ?", bonne: "17 h", faux: ["16 h", "18 h", "19 h"] },
        { q: "Que faut-il prendre ?", bonne: "Une gourde", faux: ["Une serviette", "Un ballon", "Un coupe-vent"] }
      ] },
    { id: "p2-14", palier: 2, type: "Annonce au musée",
      texte: "Le musée ferme à 18 h. La dernière entrée est à 17 h. L'entrée est gratuite le premier dimanche du mois.",
      questions: [
        { q: "À quelle heure est la dernière entrée ?", bonne: "17 h", faux: ["16 h", "17 h 30", "18 h"] },
        { q: "Quand l'entrée est-elle gratuite ?", bonne: "Le premier dimanche du mois", faux: ["Tous les dimanches", "Le dernier dimanche du mois", "Le premier samedi du mois"] }
      ] },
    { id: "p2-15", palier: 2, type: "Message du livreur",
      texte: "Bonjour, votre colis sera livré demain entre 13 h et 17 h. En cas d'absence, il sera déposé chez votre voisin.",
      questions: [
        { q: "Entre quelles heures le colis sera-t-il livré ?", bonne: "Entre 13 h et 17 h", faux: ["Entre 8 h et 12 h", "Entre 13 h et 15 h", "Entre 15 h et 19 h"] },
        { q: "Que se passe-t-il en cas d'absence ?", bonne: "Le colis est déposé chez le voisin", faux: ["Le colis va au bureau de poste", "Le colis est laissé devant la porte", "Le colis est renvoyé"] }
      ] },
    { id: "p2-16", palier: 2, type: "Message de la pharmacie",
      texte: "Votre médicament n'est pas en stock. Nous l'aurons demain après 15 h. Inutile de repasser chez le médecin.",
      questions: [
        { q: "Quand le médicament sera-t-il disponible ?", bonne: "Demain après 15 h", faux: ["Ce soir après 18 h", "Demain matin", "Après-demain"] },
        { q: "Faut-il retourner chez le médecin ?", bonne: "Non, c'est inutile", faux: ["Oui, pour une nouvelle ordonnance", "Oui, avant 15 h", "Seulement si ça ne va pas mieux"] }
      ] },
    { id: "p2-17", palier: 2, type: "Annonce en gare",
      texte: "Le train pour Namur de 14 h 05 est supprimé. Prenez le train suivant, à 14 h 35, voie 2.",
      questions: [
        { q: "Qu'arrive-t-il au train de 14 h 05 ?", bonne: "Il est supprimé", faux: ["Il est en retard", "Il change de voie", "Il part plus tôt"] },
        { q: "À quelle heure part le train suivant ?", bonne: "14 h 35", faux: ["14 h 15", "14 h 45", "15 h 05"] },
        { q: "De quelle voie part le train suivant ?", bonne: "Voie 2", faux: ["Voie 1", "Voie 4", "Voie 12"] }
      ] },
    { id: "p2-18", palier: 2, type: "Message vocal d'un ami",
      texte: "Salut, c'est Karim. J'ai oublié mes clés chez toi hier soir. Je passe les récupérer vers 18 h, si ça te va.",
      questions: [
        { q: "Qu'a oublié Karim ?", bonne: "Ses clés", faux: ["Son téléphone", "Son portefeuille", "Sa veste"] },
        { q: "Vers quelle heure passera-t-il ?", bonne: "Vers 18 h", faux: ["Vers 17 h", "Vers 19 h", "Vers 20 h"] },
        { q: "Quand les a-t-il oubliées ?", bonne: "Hier soir", faux: ["Ce matin", "Avant-hier", "Hier midi"] }
      ] },
    { id: "p2-19", palier: 2, type: "Message de la commune",
      texte: "Bonjour, votre nouvelle carte d'identité est prête. Vous pouvez la retirer au guichet 3, du lundi au vendredi, de 9 h à 12 h.",
      questions: [
        { q: "À quel guichet faut-il aller ?", bonne: "Guichet 3", faux: ["Guichet 1", "Guichet 4", "Guichet 8"] },
        { q: "À quelles heures peut-on la retirer ?", bonne: "De 9 h à 12 h", faux: ["De 9 h à 16 h", "De 13 h à 16 h", "De 8 h à 12 h"] },
        { q: "Quels jours peut-on la retirer ?", bonne: "Du lundi au vendredi", faux: ["Du lundi au samedi", "Le mardi et le jeudi", "Tous les jours"] }
      ] },
    { id: "p2-20", palier: 2, type: "Info routière",
      texte: "Prudence sur l'autoroute : risque de verglas cette nuit. Les températures descendront jusqu'à moins 4 degrés.",
      questions: [
        { q: "Quel est le risque annoncé ?", bonne: "Du verglas", faux: ["Du brouillard", "Des inondations", "Des chutes d'arbres"] },
        { q: "Jusqu'où descendront les températures ?", bonne: "Moins 4 degrés", faux: ["Moins 1 degré", "Moins 8 degrés", "Plus 4 degrés"] },
        { q: "Quand faut-il être prudent ?", bonne: "Cette nuit", faux: ["Demain après-midi", "Ce soir vers 18 h", "Ce week-end"] }
      ] },
    { id: "p2-21", palier: 2, type: "Message du garage",
      texte: "Bonjour, c'est le garage Moreau. En plus de l'entretien, il faut changer les deux pneus avant. Rappelez-nous pour donner votre accord.",
      questions: [
        { q: "Que faut-il changer ?", bonne: "Les deux pneus avant", faux: ["Les deux pneus arrière", "Les quatre pneus", "Les freins avant"] },
        { q: "Que demande le garage ?", bonne: "De le rappeler pour donner son accord", faux: ["De passer au garage demain", "De payer en ligne", "Rien, tout est réglé"] }
      ] },
    { id: "p2-22", palier: 2, type: "Accueil à l'hôtel",
      texte: "Bienvenue ! Le petit-déjeuner est servi de 7 h à 10 h au rez-de-chaussée. Votre chambre est la 214, au deuxième étage.",
      questions: [
        { q: "Quel est le numéro de la chambre ?", bonne: "214", faux: ["241", "204", "124"] },
        { q: "À quel étage est la chambre ?", bonne: "Au deuxième étage", faux: ["Au premier étage", "Au troisième étage", "Au quatrième étage"] },
        { q: "Quand le petit-déjeuner est-il servi ?", bonne: "De 7 h à 10 h", faux: ["De 6 h 30 à 9 h 30", "De 7 h à 9 h", "De 8 h à 11 h"] }
      ] },

    // ───────── Palier 3 ─────────
    { id: "p3-01", palier: 3, type: "Annonce en gare",
      texte: "Votre attention, s'il vous plaît. Le train de 17 h 48 à destination d'Anvers, via Bruxelles-Central et Malines, partira voie 11 au lieu de voie 7. Les voitures de première classe se trouvent en tête du train.",
      questions: [
        { q: "À quelle heure part ce train ?", bonne: "17 h 48", faux: ["17 h 38", "18 h 48", "17 h 58"] },
        { q: "De quelle voie part finalement le train ?", bonne: "Voie 11", faux: ["Voie 7", "Voie 1", "Voie 17"] },
        { q: "Par où passe le train ?", bonne: "Bruxelles-Central et Malines", faux: ["Bruxelles-Midi et Malines", "Bruxelles-Central et Louvain", "Gand et Malines"] },
        { q: "Où se trouvent les voitures de première classe ?", bonne: "En tête du train", faux: ["En queue du train", "Au milieu du train", "Juste derrière le bar"] }
      ] },
    { id: "p3-02", palier: 3, type: "Message vocal d'une amie",
      texte: "Salut, c'est Élodie. Changement de programme pour samedi : on ne va plus au lac, ils annoncent de l'orage. On fait plutôt un bowling à 15 h, et on dîne ensuite chez Paul. Tu peux apporter le dessert ? Rappelle-moi avant jeudi.",
      questions: [
        { q: "Pourquoi ne va-t-on plus au lac ?", bonne: "On annonce de l'orage", faux: ["Le lac est fermé", "Paul est malade", "Il fera trop froid"] },
        { q: "Quelle activité est prévue à la place ?", bonne: "Un bowling", faux: ["Un cinéma", "Un musée", "Un minigolf"] },
        { q: "À quelle heure commence l'activité ?", bonne: "15 h", faux: ["14 h", "16 h", "15 h 30"] },
        { q: "Où dîne-t-on ensuite ?", bonne: "Chez Paul", faux: ["Chez Élodie", "Au restaurant", "Au bord du lac"] },
        { q: "Que te demande Élodie d'apporter ?", bonne: "Le dessert", faux: ["L'apéritif", "Le pain", "Les boissons"] },
        { q: "Avant quand faut-il la rappeler ?", bonne: "Avant jeudi", faux: ["Avant mercredi", "Avant vendredi", "Avant samedi"] }
      ] },
    { id: "p3-03", palier: 3, type: "Conseil du pharmacien",
      texte: "Voici votre antibiotique. Un comprimé matin et soir, pendant 7 jours, même si vous vous sentez mieux avant. Prenez-le au milieu du repas, et évitez l'alcool pendant tout le traitement.",
      questions: [
        { q: "Quand faut-il prendre les comprimés ?", bonne: "Matin et soir", faux: ["Matin, midi et soir", "Le matin seulement", "Le soir seulement"] },
        { q: "Combien de temps dure le traitement ?", bonne: "7 jours", faux: ["5 jours", "10 jours", "14 jours"] },
        { q: "À quel moment du repas faut-il le prendre ?", bonne: "Au milieu du repas", faux: ["Avant le repas", "Après le repas", "Loin des repas"] },
        { q: "Qu'est-ce qu'il faut éviter ?", bonne: "L'alcool", faux: ["Le café", "Les produits laitiers", "Le soleil"] },
        { q: "Que faire si on se sent mieux avant la fin ?", bonne: "Continuer jusqu'au bout", faux: ["Arrêter le traitement", "Ne prendre plus qu'un comprimé par jour", "Rappeler le médecin"] }
      ] },
    { id: "p3-04", palier: 3, type: "Message du dentiste",
      texte: "Bonjour, ici le cabinet du docteur Renard. Votre rendez-vous du mercredi 12 à 14 h est déplacé au jeudi 13 à 14 h 30, car le docteur sera en formation. Si cela ne vous convient pas, appelez le secrétariat avant mardi midi.",
      questions: [
        { q: "Quel est le nouveau rendez-vous ?", bonne: "Jeudi 13 à 14 h 30", faux: ["Mercredi 12 à 14 h 30", "Jeudi 13 à 14 h", "Jeudi 14 à 14 h 30"] },
        { q: "Quel était le rendez-vous de départ ?", bonne: "Mercredi 12 à 14 h", faux: ["Mercredi 12 à 14 h 30", "Mardi 12 à 14 h", "Mercredi 13 à 14 h"] },
        { q: "Pourquoi le rendez-vous est-il déplacé ?", bonne: "Le docteur sera en formation", faux: ["Le docteur sera en congé", "Le cabinet sera en travaux", "Le docteur sera malade"] },
        { q: "Avant quand faut-il appeler si cela ne convient pas ?", bonne: "Avant mardi midi", faux: ["Avant mardi soir", "Avant lundi midi", "Avant mercredi matin"] }
      ] },
    { id: "p3-05", palier: 3, type: "Météo",
      texte: "Pour demain : le matin, des averses sur la côte et du soleil dans le sud. L'après-midi, le vent se renforcera, avec des rafales jusqu'à 70 km/h. Températures maximales : 12 degrés à la côte, 15 degrés dans le sud.",
      questions: [
        { q: "Où pleut-il demain matin ?", bonne: "Sur la côte", faux: ["Dans le sud", "Dans l'est", "Partout"] },
        { q: "Jusqu'à quelle vitesse iront les rafales ?", bonne: "70 km/h", faux: ["50 km/h", "60 km/h", "80 km/h"] },
        { q: "Quelle température est attendue dans le sud ?", bonne: "15 degrés", faux: ["12 degrés", "13 degrés", "17 degrés"] },
        { q: "Quand le vent se renforcera-t-il ?", bonne: "L'après-midi", faux: ["Le matin", "Le soir", "Dans la nuit"] }
      ] },
    { id: "p3-06", palier: 3, type: "Annonce à l'aéroport",
      texte: "Les passagers du vol pour Lisbonne sont informés d'un changement de porte : l'embarquement aura lieu porte A 22, et non A 12. Il commencera à 10 h 35. Merci de préparer votre carte d'embarquement et votre pièce d'identité.",
      questions: [
        { q: "À quelle porte a lieu l'embarquement ?", bonne: "Porte A 22", faux: ["Porte A 12", "Porte A 2", "Porte B 22"] },
        { q: "À quelle heure commence l'embarquement ?", bonne: "10 h 35", faux: ["10 h 25", "10 h 45", "11 h 35"] },
        { q: "Où va ce vol ?", bonne: "À Lisbonne", faux: ["À Lyon", "À Londres", "À Lausanne"] },
        { q: "Que faut-il préparer ?", bonne: "Sa carte d'embarquement et sa pièce d'identité", faux: ["Sa carte d'embarquement et son ticket de bagage", "Son passeport et son billet de retour", "Sa pièce d'identité seulement"] }
      ] },
    { id: "p3-07", palier: 3, type: "Message de l'agence immobilière",
      texte: "Bonjour, c'est Nathalie, de l'agence. La visite de l'appartement de la rue des Tilleuls est confirmée pour vendredi à 17 h 15. C'est au troisième étage, sans ascenseur. Le loyer est de 780 euros, charges comprises. Pensez à apporter vos trois dernières fiches de paie.",
      questions: [
        { q: "Dans quelle rue est l'appartement ?", bonne: "Rue des Tilleuls", faux: ["Rue des Lilas", "Rue des Tanneurs", "Rue des Peupliers"] },
        { q: "Quand a lieu la visite ?", bonne: "Vendredi à 17 h 15", faux: ["Vendredi à 17 h 45", "Jeudi à 17 h 15", "Vendredi à 16 h 15"] },
        { q: "Quel est le loyer ?", bonne: "780 €, charges comprises", faux: ["870 €, charges comprises", "780 €, sans les charges", "708 €, charges comprises"] },
        { q: "Que faut-il apporter ?", bonne: "Ses 3 dernières fiches de paie", faux: ["Ses 2 dernières fiches de paie", "Ses 6 dernières fiches de paie", "Son dernier avis d'imposition"] },
        { q: "À quel étage est l'appartement ?", bonne: "Au 3e, sans ascenseur", faux: ["Au 3e, avec ascenseur", "Au 2e, sans ascenseur", "Au 4e, sans ascenseur"] }
      ] },
    { id: "p3-08", palier: 3, type: "Annonce au supermarché",
      texte: "Chers clients, aujourd'hui seulement : les fraises sont à 2 euros 99 la barquette, et la deuxième barquette est à moitié prix. Au rayon traiteur, les quiches lorraines sont à moins 30 %. Exceptionnellement, le magasin fermera à 19 h.",
      questions: [
        { q: "Quel est le prix d'une barquette de fraises ?", bonne: "2,99 €", faux: ["2,49 €", "3,99 €", "2,89 €"] },
        { q: "Quelle est l'offre sur les fraises ?", bonne: "La deuxième barquette à moitié prix", faux: ["La deuxième barquette offerte", "La troisième barquette offerte", "Moins 30 % sur les barquettes"] },
        { q: "Quelle est la réduction sur les quiches ?", bonne: "Moins 30 %", faux: ["Moins 20 %", "Moins 40 %", "Moins 50 %"] },
        { q: "À quelle heure le magasin fermera-t-il ?", bonne: "19 h", faux: ["18 h", "19 h 30", "20 h"] }
      ] },
    { id: "p3-09", palier: 3, type: "Info trafic",
      texte: "À partir de lundi, et pendant trois semaines, le tram 4 est remplacé par des bus entre les arrêts Gare du Nord et Parc. Les bus partent toutes les 10 minutes, depuis la rue Neuve.",
      questions: [
        { q: "Quelle ligne est remplacée par des bus ?", bonne: "Le tram 4", faux: ["Le tram 14", "Le bus 4", "Le tram 40"] },
        { q: "Pendant combien de temps ?", bonne: "Trois semaines", faux: ["Deux semaines", "Quatre semaines", "Trois jours"] },
        { q: "À quelle fréquence partent les bus ?", bonne: "Toutes les 10 minutes", faux: ["Toutes les 5 minutes", "Toutes les 15 minutes", "Toutes les 20 minutes"] },
        { q: "D'où partent les bus ?", bonne: "De la rue Neuve", faux: ["De la Gare du Nord", "De l'arrêt Parc", "De la place Neuve"] }
      ] },
    { id: "p3-10", palier: 3, type: "Message vocal d'un oncle",
      texte: "Allô, c'est tonton Jacques. On arrive dimanche par le train de 11 h 20, à la gare du Midi. On sera quatre, avec les deux petits. Tu peux venir nous chercher ? Ah, et Léa est allergique aux noix : attention pour le dessert !",
      questions: [
        { q: "À quelle heure arrive leur train ?", bonne: "11 h 20", faux: ["11 h 40", "12 h 20", "10 h 20"] },
        { q: "À quelle gare arrivent-ils ?", bonne: "La gare du Midi", faux: ["La gare du Nord", "La gare Centrale", "La gare de l'Ouest"] },
        { q: "Combien seront-ils ?", bonne: "4", faux: ["2", "3", "5"] },
        { q: "À quoi Léa est-elle allergique ?", bonne: "Aux noix", faux: ["Aux œufs", "Au lait", "Aux fraises"] },
        { q: "Quel jour arrivent-ils ?", bonne: "Dimanche", faux: ["Samedi", "Lundi", "Vendredi"] }
      ] },
    { id: "p3-11", palier: 3, type: "Message de la mutuelle",
      texte: "Bonjour, ici votre mutuelle. Pour être remboursé, envoyez-nous l'original de la facture, et non une copie, avant le 31 mars. Joignez aussi une vignette. Le remboursement arrivera sur votre compte dans un délai de 15 jours.",
      questions: [
        { q: "Que faut-il envoyer ?", bonne: "L'original de la facture", faux: ["Une copie de la facture", "Une photo de la facture", "Un devis"] },
        { q: "Avant quelle date ?", bonne: "Le 31 mars", faux: ["Le 31 mai", "Le 1er mars", "Le 30 avril"] },
        { q: "Que faut-il joindre ?", bonne: "Une vignette", faux: ["Une ordonnance", "Une photo d'identité", "Un relevé bancaire"] },
        { q: "Dans quel délai arrive le remboursement ?", bonne: "15 jours", faux: ["8 jours", "5 jours", "30 jours"] }
      ] },
    { id: "p3-12", palier: 3, type: "Message du club de sport",
      texte: "Bonjour à tous ! Le tournoi de badminton aura lieu le samedi 9, à la salle Jean Moulin. Accueil des joueurs à 8 h 45, premiers matchs à 9 h 15. L'inscription coûte 8 euros, à payer sur place. Prévoyez un pique-nique : la cafétéria sera fermée.",
      questions: [
        { q: "À quelle heure est l'accueil des joueurs ?", bonne: "8 h 45", faux: ["8 h 15", "9 h 15", "9 h 45"] },
        { q: "Combien coûte l'inscription ?", bonne: "8 €", faux: ["6 €", "9 €", "18 €"] },
        { q: "Pourquoi faut-il prévoir un pique-nique ?", bonne: "La cafétéria sera fermée", faux: ["La salle n'a pas de cuisine", "C'est une tradition du club", "Les repas sont trop chers"] },
        { q: "De quel sport est le tournoi ?", bonne: "Le badminton", faux: ["Le tennis de table", "Le squash", "Le volley"] }
      ] },
    { id: "p3-13", palier: 3, type: "Message du kiné",
      texte: "Bonjour, c'est le cabinet de kinésithérapie. Vos séances commenceront le lundi 6, à 8 h. Il y en aura deux par semaine, le lundi et le jeudi, pendant cinq semaines. Venez en tenue de sport et apportez une serviette.",
      questions: [
        { q: "Quand a lieu la première séance ?", bonne: "Lundi 6 à 8 h", faux: ["Lundi 6 à 9 h", "Jeudi 6 à 8 h", "Lundi 16 à 8 h"] },
        { q: "Quels jours ont lieu les séances ?", bonne: "Le lundi et le jeudi", faux: ["Le lundi et le mercredi", "Le mardi et le jeudi", "Le lundi et le vendredi"] },
        { q: "Pendant combien de temps ?", bonne: "Cinq semaines", faux: ["Quatre semaines", "Six semaines", "Dix semaines"] },
        { q: "Que faut-il apporter ?", bonne: "Une serviette", faux: ["Une bouteille d'eau", "Un cadenas", "Son ordonnance"] }
      ] },
    { id: "p3-14", palier: 3, type: "Annonce au parc d'attractions",
      texte: "Le parc ouvre à 10 h et ferme à 18 h 30. Le spectacle des otaries a lieu à 11 h 30 et à 16 h, près du grand lac. Les enfants de moins d'un mètre ne peuvent pas monter dans le grand huit.",
      questions: [
        { q: "À quelle heure ferme le parc ?", bonne: "18 h 30", faux: ["18 h", "17 h 30", "19 h 30"] },
        { q: "Quel animal fait le spectacle ?", bonne: "Les otaries", faux: ["Les dauphins", "Les perroquets", "Les phoques"] },
        { q: "À quelles heures a lieu le spectacle ?", bonne: "11 h 30 et 16 h", faux: ["11 h et 16 h", "11 h 30 et 16 h 30", "10 h 30 et 15 h"] },
        { q: "Où a lieu le spectacle ?", bonne: "Près du grand lac", faux: ["Près de l'entrée", "Près du grand huit", "Au centre du parc"] },
        { q: "Quelle taille faut-il pour le grand huit ?", bonne: "Au moins 1 mètre", faux: ["Au moins 1,20 mètre", "Au moins 1,10 mètre", "Au moins 90 centimètres"] }
      ] },
    { id: "p3-15", palier: 3, type: "Message vocal d'une collègue",
      texte: "Salut, c'est Sarah. Pour le covoiturage de demain, je passe te prendre à 7 h 40 au lieu de 7 h 15 : j'ai un rendez-vous avant. Attends-moi devant la boulangerie, pas devant chez toi, ta rue est en travaux. Et prévois 5 euros pour l'essence.",
      questions: [
        { q: "À quelle heure passe Sarah ?", bonne: "7 h 40", faux: ["7 h 15", "7 h 45", "7 h 30"] },
        { q: "Où faut-il l'attendre ?", bonne: "Devant la boulangerie", faux: ["Devant chez soi", "Devant la pharmacie", "Au coin de la rue"] },
        { q: "Pourquoi pas devant chez toi ?", bonne: "La rue est en travaux", faux: ["Sarah n'a pas l'adresse", "On ne peut pas s'y garer", "C'est trop loin pour elle"] },
        { q: "Combien faut-il prévoir pour l'essence ?", bonne: "5 €", faux: ["4 €", "10 €", "15 €"] },
        { q: "Pourquoi Sarah passe-t-elle plus tard ?", bonne: "Elle a un rendez-vous avant", faux: ["Elle dépose ses enfants", "Sa voiture est au garage", "Elle commence plus tard"] }
      ] },
    { id: "p3-16", palier: 3, type: "Message de l'hôpital",
      texte: "Madame, monsieur, votre opération est prévue le mardi 14 à 8 h 30. Présentez-vous à l'accueil du bâtiment C, au rez-de-chaussée, à 7 h. Ne mangez rien à partir de minuit la veille, et ne portez ni bijoux ni vernis à ongles.",
      questions: [
        { q: "À quelle heure faut-il se présenter ?", bonne: "7 h", faux: ["6 h 30", "7 h 30", "8 h 30"] },
        { q: "À quel bâtiment faut-il aller ?", bonne: "Bâtiment C", faux: ["Bâtiment B", "Bâtiment D", "Bâtiment E"] },
        { q: "À quelle heure est l'opération ?", bonne: "8 h 30", faux: ["7 h", "8 h", "9 h 30"] },
        { q: "Que ne faut-il pas porter ?", bonne: "Ni bijoux ni vernis à ongles", faux: ["Ni montre ni lunettes", "Ni bijoux ni maquillage", "Ni lentilles ni vernis à ongles"] }
      ] },
    { id: "p3-17", palier: 3, type: "Annonce en gare",
      texte: "Suite à un incident technique, le trafic est interrompu entre Mons et Charleroi. Des bus de remplacement partent de la gare de Mons toutes les 30 minutes. Le prochain partira à 15 h 50, devant l'entrée principale. Prévoyez environ 45 minutes de trajet en plus.",
      questions: [
        { q: "Entre quelles villes le trafic est-il interrompu ?", bonne: "Mons et Charleroi", faux: ["Mons et Namur", "Charleroi et Namur", "Mons et Tournai"] },
        { q: "À quelle fréquence partent les bus ?", bonne: "Toutes les 30 minutes", faux: ["Toutes les 15 minutes", "Toutes les 20 minutes", "Toutes les 45 minutes"] },
        { q: "À quelle heure part le prochain bus ?", bonne: "15 h 50", faux: ["15 h 15", "15 h 30", "16 h 50"] },
        { q: "Combien de temps de trajet faut-il prévoir en plus ?", bonne: "Environ 45 minutes", faux: ["Environ 15 minutes", "Environ 30 minutes", "Environ 1 heure"] },
        { q: "Pourquoi le trafic est-il interrompu ?", bonne: "Un incident technique", faux: ["Des travaux", "Une grève", "Un accident"] }
      ] },
    { id: "p3-18", palier: 3, type: "Message du restaurant",
      texte: "Bonsoir, ici le restaurant Le Bouchon. Nous confirmons votre réservation pour six personnes, vendredi à 20 h 15. Vous serez en terrasse, comme demandé. Le menu du jour est à 32 euros. Merci de nous prévenir en cas de retard de plus de 15 minutes.",
      questions: [
        { q: "Pour combien de personnes est la réservation ?", bonne: "6", faux: ["5", "7", "8"] },
        { q: "Quand est la réservation ?", bonne: "Vendredi à 20 h 15", faux: ["Vendredi à 20 h 45", "Samedi à 20 h 15", "Vendredi à 19 h 15"] },
        { q: "Où serez-vous placés ?", bonne: "En terrasse", faux: ["Près de la fenêtre", "Dans le salon privé", "Au fond de la salle"] },
        { q: "Combien coûte le menu du jour ?", bonne: "32 €", faux: ["23 €", "35 €", "42 €"] },
        { q: "Quand faut-il prévenir le restaurant ?", bonne: "En cas de retard de plus de 15 minutes", faux: ["En cas de retard de plus de 10 minutes", "En cas de retard de plus de 30 minutes", "La veille, pour confirmer"] }
      ] },
    { id: "p3-19", palier: 3, type: "Message vocal de la voisine",
      texte: "Bonjour, c'est Martine, la voisine. Je pars en vacances du 3 au 17 août. Pourrais-tu arroser mes plantes deux fois par semaine ? Je laisse la clé dans ta boîte aux lettres jeudi soir. Le chat, lui, va chez ma sœur.",
      questions: [
        { q: "Quand Martine part-elle en vacances ?", bonne: "Du 3 au 17 août", faux: ["Du 3 au 13 août", "Du 13 au 17 août", "Du 3 au 17 juillet"] },
        { q: "À quel rythme faut-il arroser les plantes ?", bonne: "Deux fois par semaine", faux: ["Tous les jours", "Une fois par semaine", "Trois fois par semaine"] },
        { q: "Où laissera-t-elle la clé ?", bonne: "Dans ta boîte aux lettres", faux: ["Sous le paillasson", "Chez sa sœur", "Chez le gardien"] },
        { q: "Quand laissera-t-elle la clé ?", bonne: "Jeudi soir", faux: ["Mercredi soir", "Jeudi matin", "Vendredi soir"] },
        { q: "Où va le chat ?", bonne: "Chez sa sœur", faux: ["Chez toi", "Dans une pension", "Chez sa fille"] }
      ] },
    { id: "p3-20", palier: 3, type: "Message du centre de stages",
      texte: "Rappel pour le stage de cirque : il commence lundi à 9 h, au gymnase de l'école. Les enfants peuvent être déposés dès 8 h 15. Ils doivent apporter un pique-nique, une gourde et des chaussures de sport. Le spectacle de fin de stage aura lieu vendredi à 16 h.",
      questions: [
        { q: "De quel stage s'agit-il ?", bonne: "Un stage de cirque", faux: ["Un stage de théâtre", "Un stage de danse", "Un stage de judo"] },
        { q: "Dès quelle heure peut-on déposer les enfants ?", bonne: "8 h 15", faux: ["8 h", "8 h 30", "8 h 45"] },
        { q: "Quand a lieu le spectacle ?", bonne: "Vendredi à 16 h", faux: ["Vendredi à 17 h", "Jeudi à 16 h", "Samedi à 16 h"] },
        { q: "Où a lieu le stage ?", bonne: "Au gymnase de l'école", faux: ["Au centre culturel", "Sous un chapiteau", "À la salle des fêtes"] }
      ] },
    { id: "p3-21", palier: 3, type: "Météo de la côte",
      texte: "Bulletin pour la côte : ce matin, mer agitée et baignade interdite jusqu'à 13 h. Cet après-midi, retour du soleil et 24 degrés. Marée haute à 16 h 20. Indice UV élevé : protégez-vous entre 12 h et 16 h.",
      questions: [
        { q: "Jusqu'à quelle heure la baignade est-elle interdite ?", bonne: "13 h", faux: ["12 h", "14 h", "16 h"] },
        { q: "Quelle température est annoncée l'après-midi ?", bonne: "24 degrés", faux: ["22 degrés", "26 degrés", "28 degrés"] },
        { q: "À quelle heure est la marée haute ?", bonne: "16 h 20", faux: ["16 h", "14 h 20", "18 h 20"] },
        { q: "Quand faut-il se protéger du soleil ?", bonne: "Entre 12 h et 16 h", faux: ["Entre 11 h et 15 h", "Entre 13 h et 16 h", "Entre 12 h et 18 h"] }
      ] },
    { id: "p3-22", palier: 3, type: "Message du magasin de meubles",
      texte: "Bonjour, c'est le magasin de meubles. Votre canapé sera livré le mercredi 22, entre 8 h et 12 h. Le livreur vous appellera 30 minutes avant. Vérifiez que la porte fait au moins 80 centimètres de large. Le solde de 450 euros sera à payer à la livraison.",
      questions: [
        { q: "Quel meuble sera livré ?", bonne: "Un canapé", faux: ["Un fauteuil", "Un lit", "Une armoire"] },
        { q: "Quand a lieu la livraison ?", bonne: "Mercredi 22", faux: ["Mercredi 23", "Mardi 22", "Jeudi 22"] },
        { q: "Entre quelles heures ?", bonne: "Entre 8 h et 12 h", faux: ["Entre 8 h et 10 h", "Entre 10 h et 12 h", "Entre 13 h et 17 h"] },
        { q: "Combien de temps avant le livreur appellera-t-il ?", bonne: "30 minutes avant", faux: ["15 minutes avant", "10 minutes avant", "1 heure avant"] },
        { q: "Quelle largeur doit faire la porte ?", bonne: "Au moins 80 cm", faux: ["Au moins 70 cm", "Au moins 85 cm", "Au moins 90 cm"] },
        { q: "Combien reste-t-il à payer ?", bonne: "450 €", faux: ["540 €", "405 €", "350 €"] }
      ] }
  ];

  if (typeof module !== "undefined" && module.exports) module.exports = MESSAGES;
  else racine.MESSAGES_ECOUTE = MESSAGES;
})(typeof window !== "undefined" ? window : globalThis);
