// L'idée principale : banque de textes originaux.
// Chaque texte : id (unique), niveau (1 à 10 : longueur et richesse du vocabulaire), texte,
// et quatre résumés en une phrase :
//   bonne  : l'idée principale (résume tout le texte) ;
//   detail : un détail vrai du texte, mais secondaire ;
//   large  : une idée trop générale ;
//   faux   : une idée fausse ou contraire au texte.
// Longueur visée : environ 50 mots au niveau 1, 150 mots au niveau 10.

var TEXTES_IDEE = [
  // ---------- Niveau 1 (≈ 50 mots) ----------
  {
    id: "herisson", niveau: 1,
    texte: "Quand l'hiver arrive, le hérisson trouve beaucoup moins d'insectes et de vers à manger. Pour survivre, il se cache sous un tas de feuilles ou de bois et s'endort pendant plusieurs mois. Son cœur bat alors bien plus lentement et son corps se refroidit. Il vit sur les réserves de graisse accumulées pendant l'automne.",
    bonne: "Le hérisson s'endort tout l'hiver pour survivre au manque de nourriture.",
    detail: "Pour hiberner, le hérisson se cache sous un tas de feuilles ou de bois.",
    large: "Les animaux sauvages s'adaptent de bien des façons au rythme des saisons.",
    faux: "Le hérisson reste actif tout l'hiver et continue de chercher des insectes."
  },
  {
    id: "pollen", niveau: 1,
    texte: "En butinant, l'abeille se couvre de pollen. Quand elle passe à la fleur suivante, une partie de ce pollen y tombe. Ce transport permet aux fleurs d'être fécondées, puis de donner des fruits. Sans les abeilles et les autres insectes pollinisateurs, nous aurions beaucoup moins de pommes, de cerises ou de fraises.",
    bonne: "En transportant le pollen, les abeilles permettent à beaucoup de fruits de se former.",
    detail: "En passant d'une fleur à l'autre, l'abeille se couvre peu à peu de pollen.",
    large: "Les insectes, petits ou grands, jouent un rôle important dans la nature.",
    faux: "Les abeilles abîment les fleurs qu'elles visitent et les empêchent ainsi de donner des fruits."
  },
  {
    id: "tour-eiffel", niveau: 1,
    texte: "La tour Eiffel a été construite à Paris pour l'Exposition universelle de 1889. Beaucoup d'artistes la trouvaient laide, et elle ne devait rester que vingt ans. Mais elle s'est révélée utile pour la radio et pour des mesures scientifiques, alors on l'a gardée. Elle est aujourd'hui le symbole de la ville.",
    bonne: "Prévue pour être démontée, la tour Eiffel a été gardée et est devenue un symbole.",
    detail: "La tour Eiffel a été construite pour l'Exposition universelle organisée à Paris en 1889.",
    large: "Paris compte de nombreux monuments célèbres que l'on vient voir du monde entier.",
    faux: "La tour Eiffel a plu à tout le monde, artistes compris, dès sa construction."
  },
  {
    id: "velo", niveau: 1,
    texte: "Aller au travail à vélo présente plusieurs avantages. On fait de l'exercice sans y penser, ce qui est bon pour le cœur. On ne rejette aucun gaz polluant. En ville, on évite souvent les bouchons, et on n'a pas besoin de chercher une place pour se garer. On arrive même souvent plus détendu.",
    bonne: "Se rendre au travail à vélo présente de nombreux avantages.",
    detail: "À vélo, on n'a pas besoin de chercher une place pour se garer.",
    large: "Il existe aujourd'hui plusieurs moyens de se déplacer en ville.",
    faux: "En ville, le vélo est plus lent et plus stressant que la voiture."
  },
  {
    id: "ecureuil", niveau: 1,
    texte: "À l'automne, l'écureuil roux cache des noisettes et des glands dans le sol ou dans des trous d'arbres. Il en fait des dizaines de petites réserves. L'hiver venu, il en retrouve une partie grâce à son odorat et à sa mémoire. Les graines oubliées peuvent germer et donner de nouveaux arbres.",
    bonne: "L'écureuil roux cache de la nourriture à l'automne pour la retrouver en hiver.",
    detail: "Les graines que l'écureuil oublie peuvent germer et devenir des arbres.",
    large: "Beaucoup d'animaux se préparent d'une façon ou d'une autre à l'arrivée de l'hiver.",
    faux: "L'écureuil mange toutes ses noisettes dès qu'il les trouve, sans rien garder."
  },

  // ---------- Niveau 2 (≈ 60 mots) ----------
  {
    id: "praline", niveau: 2,
    texte: "En 1912, à Bruxelles, le chocolatier Jean Neuhaus a une idée nouvelle : remplir une petite coque de chocolat avec une crème, par exemple aux noisettes. Il appelle cette bouchée une « praline ». Le succès est immense. Aujourd'hui encore, les pralines sont l'une des grandes spécialités de la Belgique, et on en offre souvent pour les fêtes.",
    bonne: "La praline, inventée à Bruxelles en 1912, est devenue une grande spécialité belge.",
    detail: "Une praline est une petite coque de chocolat qui peut contenir une crème aux noisettes.",
    large: "La Belgique est connue dans le monde entier pour sa gastronomie.",
    faux: "La praline de Jean Neuhaus n'a eu presque aucun succès auprès du public."
  },
  {
    id: "manchots", niveau: 2,
    texte: "Les manchots sont des oiseaux, mais ils ne savent pas voler. Leurs ailes, courtes et raides, leur servent plutôt de nageoires. Sous l'eau, ils sont rapides et agiles pour attraper des poissons. Sur la terre ferme, en revanche, ils marchent en se dandinant ou glissent sur le ventre. Ils vivent presque tous dans l'hémisphère Sud.",
    bonne: "Les manchots ne volent pas, mais ce sont d'excellents nageurs.",
    detail: "Sur la terre ferme, les manchots glissent parfois sur le ventre.",
    large: "Il existe beaucoup d'espèces d'oiseaux, aux modes de vie très différents.",
    faux: "Les manchots volent au-dessus de la mer pour repérer les poissons."
  },
  {
    id: "glace", niveau: 2,
    texte: "Presque toutes les matières prennent moins de place quand elles passent de l'état liquide à l'état solide. L'eau fait exception : en gelant, elle gonfle d'environ un dixième. C'est pourquoi la glace flotte sur l'eau, et pourquoi une bouteille pleine oubliée au congélateur peut éclater. En hiver, ce phénomène peut aussi faire éclater des tuyaux et fendre des roches.",
    bonne: "Contrairement à la plupart des matières, l'eau prend plus de place en gelant.",
    detail: "Une bouteille pleine d'eau oubliée au congélateur risque d'éclater.",
    large: "L'eau peut exister sous plusieurs formes : liquide, glace ou vapeur.",
    faux: "Comme toutes les autres matières, l'eau se tasse et prend moins de place en gelant."
  },
  {
    id: "boire", niveau: 2,
    texte: "Notre corps est composé en grande partie d'eau. Chaque jour, nous en perdons en respirant, en transpirant et en allant aux toilettes. Il faut donc en boire régulièrement, sans attendre d'avoir très soif. Quand il fait chaud ou qu'on fait du sport, on en perd davantage : il faut alors boire encore plus. Les fruits et les soupes apportent aussi de l'eau.",
    bonne: "Comme notre corps perd de l'eau chaque jour, il faut boire régulièrement.",
    detail: "Les fruits et les soupes apportent eux aussi de l'eau à notre corps.",
    large: "Il est important de prendre soin de sa santé au quotidien.",
    faux: "Mieux vaut attendre d'avoir vraiment très soif avant de se décider à boire de l'eau."
  },

  // ---------- Niveau 3 (≈ 70 mots) ----------
  {
    id: "castor", niveau: 3,
    texte: "Le castor est un véritable ingénieur. Avec ses dents puissantes, il abat de jeunes arbres et en coupe les branches. Il les assemble ensuite avec de la boue et des pierres pour construire un barrage en travers d'un ruisseau. L'eau retenue forme un étang, où il bâtit sa hutte. L'entrée de celle-ci se trouve sous l'eau, ce qui le protège des prédateurs. Ces étangs profitent aussi aux grenouilles et aux oiseaux.",
    bonne: "Le castor construit des barrages qui créent des étangs où il s'abrite.",
    detail: "L'entrée de la hutte du castor se trouve sous l'eau, à l'abri des prédateurs.",
    large: "Certains animaux sont capables de transformer profondément le milieu où ils vivent.",
    faux: "Le castor vit dans des terriers creusés loin des ruisseaux et des étangs."
  },
  {
    id: "atomium", niveau: 3,
    texte: "L'Atomium a été construit à Bruxelles pour l'Exposition universelle de 1958. Il représente un cristal de fer agrandi 165 milliards de fois. Ses neuf grandes boules, reliées par des tubes, figurent les atomes. Il ne devait pas rester après l'exposition, mais il est devenu l'un des monuments les plus connus de Belgique. On peut aujourd'hui visiter plusieurs de ses sphères et profiter de la vue depuis le sommet.",
    bonne: "Construit pour une exposition, l'Atomium est devenu un symbole de la Belgique.",
    detail: "L'Atomium compte neuf grandes boules reliées entre elles par des tubes.",
    large: "Bruxelles a accueilli au cours de son histoire de nombreux grands événements internationaux.",
    faux: "L'Atomium a été construit il y a quelques années pour attirer les touristes."
  },
  {
    id: "lune", niveau: 3,
    texte: "Depuis la Terre, on voit toujours la même face de la Lune. Ce n'est pas parce qu'elle ne tourne pas sur elle-même. En réalité, elle fait un tour sur elle-même exactement dans le temps qu'elle met à faire le tour de la Terre, environ vingt-sept jours. Elle nous présente donc toujours le même côté. Sa face cachée n'a été photographiée qu'en 1959, par une sonde soviétique.",
    bonne: "La Lune nous montre toujours la même face, car sa rotation suit son tour de la Terre.",
    detail: "La face cachée de la Lune a été photographiée pour la première fois en 1959.",
    large: "Les astres se déplacent dans le ciel de façons très variées et parfois surprenantes.",
    faux: "On voit toujours la même face de la Lune tout simplement parce qu'elle ne tourne pas sur elle-même."
  },
  {
    id: "verre", niveau: 3,
    texte: "Une bouteille jetée dans le conteneur à verre peut renaître sous la forme d'une nouvelle bouteille. Le verre usagé est trié, nettoyé, broyé puis fondu dans un four. Ce matériau a un grand avantage : il peut être recyclé de nombreuses fois sans perdre sa qualité. Le recyclage permet d'économiser du sable et de l'énergie, car le verre broyé fond plus facilement que les matières premières.",
    bonne: "Le verre se recycle très bien, ce qui permet d'économiser des ressources.",
    detail: "Pour être recyclé, le verre usagé est d'abord trié, broyé puis fondu dans un four.",
    large: "Chacun peut agir à son échelle pour protéger l'environnement.",
    faux: "Le verre perd toute sa qualité dès qu'on le recycle une première fois."
  },
  {
    id: "balcon", niveau: 3,
    texte: "Pas besoin d'un jardin pour cultiver ses légumes. Sur un balcon bien ensoleillé, quelques bacs et un bon terreau suffisent. Les tomates cerises, les radis, les salades et les herbes aromatiques poussent très bien en pot. Il faut surtout penser à arroser souvent, car la terre sèche vite dans un contenant. Au bout de quelques semaines, on peut déjà récolter ses premières feuilles de salade.",
    bonne: "On peut cultiver des légumes sur un simple balcon, à condition de bien s'en occuper.",
    detail: "Les radis et les tomates cerises poussent très bien en pot.",
    large: "Le jardinage est un loisir apprécié par de nombreuses personnes.",
    faux: "Il est tout à fait impossible de faire pousser des légumes quand on n'a pas de jardin."
  },

  // ---------- Niveau 4 (≈ 85 mots) ----------
  {
    id: "automne", niveau: 4,
    texte: "En automne, les feuilles de nombreux arbres passent du vert au jaune, à l'orange ou au rouge. Pendant l'été, elles sont vertes grâce à la chlorophylle, qui leur sert à capter la lumière du soleil. Quand les jours raccourcissent, l'arbre cesse d'en fabriquer et elle disparaît peu à peu. D'autres pigments, jaunes et orangés, présents depuis le début, deviennent alors visibles. Certains arbres produisent aussi des pigments rouges. Puis les feuilles tombent, et l'arbre se met au repos jusqu'au printemps.",
    bonne: "Les feuilles changent de couleur en automne parce que la chlorophylle verte disparaît.",
    detail: "Certains arbres produisent en automne des pigments rouges dans leurs feuilles.",
    large: "Les saisons transforment les paysages tout au long de l'année.",
    faux: "Les feuilles jaunissent parce que l'arbre fabrique encore plus de chlorophylle en automne."
  },
  {
    id: "gutenberg", niveau: 4,
    texte: "Avant le milieu du XVe siècle, en Europe, les livres étaient le plus souvent copiés à la main, ce qui demandait des mois de travail. Vers 1450, à Mayence, Johannes Gutenberg met au point une technique d'imprimerie à caractères métalliques mobiles. On peut composer une page, l'imprimer en de nombreux exemplaires, puis réutiliser les lettres. Les livres deviennent moins chers et beaucoup plus nombreux. Les idées circulent plus vite, ce qui va transformer la science, la religion et l'éducation.",
    bonne: "L'imprimerie de Gutenberg a multiplié les livres et accéléré la diffusion des idées.",
    detail: "Gutenberg a mis au point sa technique d'imprimerie vers 1450, à Mayence.",
    large: "L'histoire de l'écrit est jalonnée de nombreuses inventions importantes.",
    faux: "Après l'invention de Gutenberg, les livres sont devenus bien plus rares et plus chers qu'avant."
  },
  {
    id: "dauphin", niveau: 4,
    texte: "Un dauphin ne peut pas dormir profondément comme nous. Contrairement aux humains, il doit décider de chaque respiration et remonter à la surface pour prendre de l'air. Pour se reposer, il laisse dormir une moitié de son cerveau pendant que l'autre reste éveillée. Il garde souvent un œil ouvert, celui qui est relié à la moitié éveillée. Ensuite, les deux côtés échangent leurs rôles. Ainsi, le dauphin récupère tout en continuant à respirer et à surveiller les dangers.",
    bonne: "Le dauphin dort une moitié du cerveau à la fois pour continuer à respirer.",
    detail: "Pendant son repos, le dauphin garde souvent un œil ouvert.",
    large: "Tous les animaux ont besoin de se reposer d'une manière ou d'une autre.",
    faux: "Le dauphin s'endort complètement au fond de l'eau pendant plusieurs heures."
  },
  {
    id: "tour-de-france", niveau: 4,
    texte: "Le Tour de France est né en 1903. Le journal L'Auto cherchait alors un moyen d'augmenter ses ventes, et son équipe a imaginé une course cycliste faisant le tour du pays. La première édition comptait six étapes très longues, parfois disputées de nuit. Le succès a été immédiat : les lecteurs suivaient la course dans le journal. Plus d'un siècle plus tard, le Tour est devenu l'un des événements sportifs les plus suivis au monde.",
    bonne: "Créé en 1903 par un journal, le Tour de France est devenu une course suivie partout.",
    detail: "La première édition du Tour comptait six étapes très longues, parfois disputées de nuit.",
    large: "Le cyclisme est un sport populaire qui attire de nombreux spectateurs.",
    faux: "Le Tour de France a d'abord été un échec que presque personne ne suivait."
  },
  {
    id: "lumiere", niveau: 4,
    texte: "La lumière va extrêmement vite : environ 300 000 kilomètres par seconde. Pourtant, les distances dans l'espace sont si grandes qu'elle met du temps à nous parvenir. La lumière du Soleil voyage environ huit minutes avant d'atteindre nos yeux. Celle des étoiles les plus proches a voyagé plusieurs années. Quand nous regardons le ciel, nous voyons donc les astres tels qu'ils étaient au moment où leur lumière est partie, et non tels qu'ils sont maintenant.",
    bonne: "La lumière mettant du temps à arriver, nous voyons les astres tels qu'ils étaient.",
    detail: "La lumière du Soleil met environ huit minutes à nous parvenir.",
    large: "L'univers est immense et cache encore beaucoup de mystères.",
    faux: "La lumière des étoiles nous parvient instantanément, quelle que soit leur distance à la Terre."
  },

  // ---------- Niveau 5 (≈ 95 mots) ----------
  {
    id: "schtroumpfs", niveau: 5,
    texte: "Les Schtroumpfs sont nés en 1958 sous le crayon de Peyo, un dessinateur belge. Ils apparaissent d'abord comme personnages secondaires dans une aventure de Johan et Pirlouit, publiée dans le journal Spirou. Ces petits êtres bleus, coiffés d'un bonnet blanc, plaisent tellement aux lecteurs qu'ils obtiennent rapidement leurs propres histoires. Leur langage, où le mot « schtroumpf » peut remplacer n'importe quel autre, amuse petits et grands. Des albums, des dessins animés puis des films ont ensuite fait connaître les Schtroumpfs dans le monde entier.",
    bonne: "D'abord simples personnages secondaires, les Schtroumpfs de Peyo ont conquis le monde.",
    detail: "Les Schtroumpfs sont de petits êtres bleus, coiffés d'un bonnet blanc, qui parlent un drôle de langage.",
    large: "La bande dessinée belge a donné naissance à de nombreux héros célèbres.",
    faux: "Les Schtroumpfs ont d'abord été inventés pour un dessin animé américain."
  },
  {
    id: "photosynthese", niveau: 5,
    texte: "Les plantes fabriquent elles-mêmes leur nourriture, tout comme les algues dans l'eau. Dans leurs feuilles, elles captent la lumière du soleil et l'utilisent comme source d'énergie. Grâce à elle, elles transforment l'eau puisée par les racines et le gaz carbonique présent dans l'air en sucres, qui leur permettent de grandir. Ce mécanisme s'appelle la photosynthèse. Il produit aussi un déchet précieux pour nous : l'oxygène, rejeté dans l'air. C'est pourquoi une plante privée de lumière finit par jaunir et dépérir, même si on l'arrose bien.",
    bonne: "Grâce à la lumière, les plantes fabriquent leur nourriture et rejettent de l'oxygène.",
    detail: "Ce sont les racines qui puisent l'eau dont la plante a besoin.",
    large: "Les plantes sont des êtres vivants aux mécanismes étonnants.",
    faux: "Les plantes tirent toute leur nourriture de la terre, sans jamais avoir besoin de lumière."
  },
  {
    id: "canal-midi", niveau: 5,
    texte: "Au XVIIe siècle, pour transporter des marchandises entre l'Atlantique et la Méditerranée, les navires devaient contourner l'Espagne, un voyage long et dangereux. Pierre-Paul Riquet propose alors de creuser un canal à travers le sud de la France. Le chantier, lancé en 1666, mobilise des milliers d'ouvriers pendant une quinzaine d'années. Le canal du Midi relie Toulouse à la Méditerranée et, avec la Garonne, permet de traverser le pays. Aujourd'hui, il sert surtout aux promenades en bateau et figure au patrimoine mondial de l'Unesco.",
    bonne: "Le canal du Midi a été creusé pour relier les deux mers sans contourner l'Espagne.",
    detail: "Le chantier du canal du Midi a commencé en 1666 et a duré une quinzaine d'années.",
    large: "La France possède de nombreuses voies navigables, comme des fleuves, des rivières et des canaux.",
    faux: "Le canal du Midi a été creusé récemment pour les promenades des touristes."
  },
  {
    id: "puys", niveau: 5,
    texte: "Au cœur de l'Auvergne, la chaîne des Puys aligne environ quatre-vingts volcans sur plus de trente kilomètres. Leurs formes arrondies, couvertes d'herbe et de forêts, cachent un passé agité : les dernières éruptions datent de quelques milliers d'années seulement, ce qui est très récent pour un géologue. Ces volcans ne sont donc pas considérés comme éteints, même si aucune éruption n'est attendue dans un avenir proche. Le plus célèbre, le puy de Dôme, culmine à 1 465 mètres. Depuis 2018, ce paysage est inscrit au patrimoine mondial de l'Unesco.",
    bonne: "Les volcans des Puys semblent paisibles, mais leur activité est récente pour un géologue.",
    detail: "La chaîne des Puys est inscrite au patrimoine mondial de l'Unesco depuis 2018.",
    large: "La France offre des paysages très variés, de la mer à la montagne.",
    faux: "Les volcans d'Auvergne sont tous définitivement éteints, et cela depuis des millions d'années."
  },
  {
    id: "procrastination", niveau: 5,
    texte: "Remettre à plus tard une tâche qu'on sait importante porte un nom : la procrastination. Contrairement à une idée reçue, ce n'est pas forcément de la paresse. Souvent, on repousse ce qui nous paraît ennuyeux, difficile ou angoissant, pour éviter un malaise immédiat. Pour s'en sortir, il peut être utile de découper la tâche en petites étapes, de commencer par cinq minutes seulement, ou d'éloigner les distractions comme le téléphone. Une fois lancé, on constate souvent que le plus dur était de commencer.",
    bonne: "On remet souvent à plus tard par malaise, et quelques astuces aident à s'y mettre.",
    detail: "Éloigner son téléphone peut aider à se mettre au travail.",
    large: "Chacun organise son temps et son travail à sa propre manière.",
    faux: "Ceux qui remettent sans cesse les choses à plus tard sont tout simplement paresseux."
  },

  // ---------- Niveau 6 (≈ 105 mots) ----------
  {
    id: "pasteur", niveau: 6,
    texte: "En juillet 1885, un garçon de neuf ans, Joseph Meister, est amené à Louis Pasteur. Il vient d'être mordu par un chien enragé, et la rage, une fois déclarée, est alors toujours mortelle. Pasteur, qui n'est pas médecin, a mis au point un vaccin qu'il n'a testé que sur des animaux. Après bien des hésitations, des médecins l'administrent à l'enfant en plusieurs injections. Joseph survit. La nouvelle fait le tour du monde, et des malades affluent de partout. Ce succès conduit à la création de l'Institut Pasteur, inauguré en 1888, qui se consacre encore aujourd'hui à la recherche sur les maladies infectieuses.",
    bonne: "Le premier vaccin contre la rage, essayé sur un enfant en 1885, a été un succès.",
    detail: "L'Institut Pasteur, né de ce succès, a été inauguré en 1888 et poursuit encore ses recherches.",
    large: "La médecine a fait d'immenses progrès au fil des siècles.",
    faux: "Le vaccin de Pasteur n'a pas réussi à sauver le jeune Joseph Meister."
  },
  {
    id: "tintin", niveau: 6,
    texte: "Tintin apparaît pour la première fois en 1929, dans Le Petit Vingtième, le supplément pour la jeunesse d'un journal bruxellois. Son créateur, Georges Remi, signe Hergé, d'après la prononciation de ses initiales inversées : R. G. Accompagné de son chien Milou, le jeune reporter parcourt le monde, et va même jusqu'à la Lune. Au fil des albums, Hergé perfectionne un style au trait net et aux couleurs franches, qu'on appellera plus tard la « ligne claire ». Traduites dans des dizaines de langues, ces aventures ont fait d'Hergé l'un des auteurs belges les plus célèbres.",
    bonne: "Créé par Hergé en 1929, Tintin est devenu un héros connu dans le monde entier.",
    detail: "Le nom d'Hergé vient des initiales de Georges Remi prononcées à l'envers.",
    large: "La bande dessinée est un art populaire auprès des petits comme des grands.",
    faux: "Les aventures de Tintin n'ont jamais été traduites ni publiées en dehors de la Belgique."
  },
  {
    id: "hirondelles", niveau: 6,
    texte: "Chaque automne, les hirondelles de nos régions quittent l'Europe pour passer l'hiver en Afrique, au sud du Sahara. Avant le départ, elles se rassemblent en grand nombre, souvent alignées sur les fils électriques. Ce n'est pas le froid qui les pousse à partir, mais le manque de nourriture : elles se nourrissent d'insectes attrapés en vol, qui deviennent rares quand les températures baissent. Le voyage dépasse souvent plusieurs milliers de kilomètres, au-dessus de la mer et du désert, et beaucoup d'oiseaux n'y survivent pas. Au printemps, les survivantes reviennent, et nombre d'entre elles retrouvent le nid qu'elles occupaient l'année précédente.",
    bonne: "Les hirondelles partent en Afrique à l'automne, car les insectes viennent à manquer.",
    detail: "Beaucoup d'hirondelles retrouvent au printemps le nid qu'elles occupaient l'année d'avant.",
    large: "Les oiseaux sont capables de voler sur de très longues distances.",
    faux: "Les hirondelles partent en automne parce qu'elles ne supportent pas le froid."
  },
  {
    id: "sieste", niveau: 6,
    texte: "Une courte sieste en début d'après-midi peut avoir de vrais bienfaits. Après le repas, beaucoup de personnes ressentent un coup de fatigue : il est en partie lié à notre horloge interne, qui provoque une baisse naturelle de vigilance à ce moment de la journée. Une sieste de dix à vingt minutes suffit pour retrouver de l'attention et de la bonne humeur. Mieux vaut éviter de dormir trop longtemps : au-delà d'une demi-heure, on risque d'entrer dans un sommeil profond et de se réveiller engourdi. Une sieste trop tardive peut aussi perturber la nuit suivante.",
    bonne: "Une courte sieste en début d'après-midi aide à récupérer, si on ne la prolonge pas.",
    detail: "Après le repas, notre horloge interne provoque une baisse naturelle de vigilance.",
    large: "Le sommeil est essentiel à la santé, à tous les âges de la vie.",
    faux: "Plus une sieste est longue, plus on se réveille en forme, attentif et de bonne humeur."
  },
  {
    id: "marees", niveau: 6,
    texte: "Sur les côtes de la Manche et de l'Atlantique, la mer monte et descend environ deux fois par jour : ce sont les marées. Elles sont surtout dues à la Lune. Son attraction tire légèrement sur les océans et forme un renflement d'eau du côté de la Terre qui lui fait face, et un autre du côté opposé. En tournant sur elle-même, la Terre passe sous ces renflements. Le Soleil joue aussi un rôle : quand il est aligné avec la Lune, à la nouvelle lune et à la pleine lune, les marées sont plus fortes. On parle alors de vives-eaux.",
    bonne: "Les marées sont surtout provoquées par l'attraction de la Lune sur les océans.",
    detail: "Les marées sont plus fortes à la pleine lune et à la nouvelle lune : ce sont les vives-eaux.",
    large: "La mer change constamment d'aspect au fil des heures et des saisons.",
    faux: "Les marées sont causées par le vent qui pousse la mer vers les côtes."
  },

  // ---------- Niveau 7 (≈ 115 mots) ----------
  {
    id: "marie-curie", niveau: 7,
    texte: "Née à Varsovie en 1867, Maria Skłodowska part étudier à Paris, car les universités de son pays sont alors fermées aux femmes. À la Sorbonne, elle obtient une licence de physique puis une de mathématiques. Avec son mari, Pierre Curie, elle étudie un phénomène mystérieux qu'elle baptise radioactivité. Ensemble, ils découvrent deux nouveaux éléments : le polonium, nommé en l'honneur de sa Pologne natale, et le radium. En 1903, elle partage le prix Nobel de physique ; en 1911, elle reçoit seule celui de chimie. Elle reste à ce jour la seule personne récompensée dans deux sciences différentes. Ses travaux ont ouvert la voie à de nombreux traitements médicaux.",
    bonne: "Marie Curie a mené des recherches pionnières sur la radioactivité, saluées par deux Nobel.",
    detail: "Le polonium, découvert par les Curie, doit son nom à la Pologne.",
    large: "Les femmes ont joué un rôle important dans l'histoire des sciences.",
    faux: "Faute de pouvoir étudier dans son pays, Marie Curie a dû renoncer à une carrière scientifique."
  },
  {
    id: "mont-saint-michel", niveau: 7,
    texte: "Le Mont-Saint-Michel est un îlot rocheux couronné d'une abbaye, au fond d'une baie où les marées sont parmi les plus fortes d'Europe. Au fil des siècles, la mer y a déposé du sable et de la vase. Au XIXe siècle, une digue-route a facilité l'accès au Mont, mais elle a accéléré l'ensablement : le rocher risquait de se retrouver définitivement entouré de prés. Pour lui rendre son caractère maritime, de grands travaux ont été menés. Un barrage sur le Couesnon relâche de l'eau pour chasser les sédiments, et la digue a été remplacée en 2014 par une passerelle sur pilotis, qui laisse circuler l'eau. Lors des grandes marées, le Mont redevient une île.",
    bonne: "De grands travaux protègent le Mont-Saint-Michel de l'ensablement pour qu'il reste une île.",
    detail: "En 2014, une passerelle sur pilotis a remplacé l'ancienne digue-route.",
    large: "La France possède un riche patrimoine historique, admiré par les visiteurs.",
    faux: "La digue construite au XIXe siècle a efficacement protégé le Mont-Saint-Michel de l'ensablement."
  },
  {
    id: "saxophone", niveau: 7,
    texte: "Adolphe Sax naît en 1814 à Dinant, en Belgique, dans une famille de fabricants d'instruments de musique. Très jeune, il travaille dans l'atelier de son père et cherche à améliorer les instruments existants. Installé à Paris, il invente un instrument nouveau, fait de cuivre mais joué avec une anche, comme une clarinette : le saxophone, breveté en 1846. Il espère ainsi créer un pont entre les bois et les cuivres de l'orchestre. Ses débuts sont difficiles : des concurrents l'attaquent en justice, et il fait plusieurs fois faillite. Mais son invention finit par s'imposer, d'abord dans les musiques militaires, puis dans le jazz, où elle devient incontournable.",
    bonne: "Le saxophone, inventé par le Belge Adolphe Sax, s'est imposé malgré des débuts difficiles.",
    detail: "Adolphe Sax est né à Dinant en 1814, dans une famille belge de fabricants d'instruments de musique.",
    large: "La musique et ses instruments ont beaucoup évolué au XIXe siècle.",
    faux: "Le saxophone a connu un succès immédiat, sans la moindre opposition."
  },
  {
    id: "microbiote", niveau: 7,
    texte: "Notre intestin abrite des dizaines de milliers de milliards de micro-organismes, surtout des bactéries. Cet ensemble, appelé microbiote intestinal, n'est pas un envahisseur : il nous rend de nombreux services. Il aide à digérer certaines fibres que notre corps seul ne sait pas décomposer, produit des vitamines et participe à nous défendre contre des microbes dangereux. Sa composition varie d'une personne à l'autre et dépend en partie de ce que nous mangeons. Une alimentation variée, riche en fruits, en légumes et en céréales complètes, favorise sa diversité. À l'inverse, certains antibiotiques peuvent le perturber pendant un moment, car ils ne font pas la différence entre bonnes et mauvaises bactéries.",
    bonne: "Les bactéries de notre intestin nous sont utiles, et notre alimentation influence leur équilibre.",
    detail: "Certains antibiotiques peuvent perturber le microbiote pendant un moment.",
    large: "Le corps humain est une machine complexe dont on découvre encore les secrets.",
    faux: "Les bactéries présentes dans notre intestin sont toutes nuisibles et il faudrait s'en débarrasser."
  },
  {
    id: "forets", niveau: 7,
    texte: "Les forêts jouent un rôle important face au réchauffement climatique. En grandissant, les arbres absorbent du dioxyde de carbone, un gaz qui retient la chaleur dans l'atmosphère, et stockent le carbone dans leur bois, leurs racines et le sol. Une forêt en bonne santé constitue donc un vaste réservoir de carbone. Mais ce réservoir est fragile : lorsqu'une forêt brûle ou est défrichée, une grande partie de ce carbone repart dans l'air. Protéger les forêts existantes est donc essentiel, d'autant qu'un jeune arbre met des décennies à stocker autant qu'un arbre adulte. Les forêts abritent en outre une grande partie des espèces animales et végétales terrestres.",
    bonne: "Les forêts stockent du carbone et freinent le réchauffement, à condition d'être préservées.",
    detail: "Un jeune arbre met des décennies à stocker autant de carbone qu'un arbre adulte.",
    large: "La nature rend de nombreux services aux humains, bien souvent sans qu'ils s'en rendent compte.",
    faux: "Quand une forêt brûle, tout son carbone reste enfermé dans le sol."
  },

  // ---------- Niveau 8 (≈ 125 mots) ----------
  {
    id: "waterloo", niveau: 8,
    texte: "Le 18 juin 1815, près du village de Waterloo, au sud de Bruxelles, se joue la dernière bataille de Napoléon. Revenu de son exil sur l'île d'Elbe quelques mois plus tôt, l'empereur espère vaincre séparément les armées qui se dressent contre lui. Face à lui, les troupes alliées commandées par le duc de Wellington résistent toute la journée sur leurs positions. En fin d'après-midi, l'arrivée de l'armée prussienne de Blücher fait basculer le combat, et les Français sont mis en déroute. Quelques jours plus tard, Napoléon abdique pour la seconde fois. Il est exilé à Sainte-Hélène, une île isolée de l'Atlantique Sud, où il meurt en 1821. Aujourd'hui, la butte du Lion domine le champ de bataille.",
    bonne: "À Waterloo, en 1815, Napoléon subit une défaite décisive qui met fin à son règne.",
    detail: "Après sa défaite, Napoléon est exilé à Sainte-Hélène, où il meurt en 1821.",
    large: "L'Europe a connu de nombreuses guerres et batailles au cours du XIXe siècle.",
    faux: "À Waterloo, l'arrivée de l'armée prussienne permet à Napoléon de remporter la victoire."
  },
  {
    id: "plasticite", niveau: 8,
    texte: "Longtemps, on a cru que le cerveau adulte était figé : on naissait avec un stock de neurones qui ne pouvait que diminuer. On sait aujourd'hui que c'est inexact. Le cerveau se transforme tout au long de la vie, une propriété appelée plasticité cérébrale. Chaque fois que nous apprenons quelque chose, des connexions entre neurones se renforcent ou se créent ; celles qu'on n'utilise plus s'affaiblissent. Des études ont ainsi montré que certaines zones du cerveau se développent chez les musiciens, ou chez les chauffeurs de taxi qui mémorisent le plan d'une grande ville. Apprendre une langue, un instrument ou une nouvelle activité reste donc utile à tout âge, même si l'apprentissage est souvent plus lent qu'à vingt ans.",
    bonne: "Le cerveau continue de se transformer toute la vie, ce qui permet d'apprendre à tout âge.",
    detail: "Certaines zones du cerveau se développent chez les chauffeurs de taxi qui mémorisent une ville.",
    large: "Le cerveau est un organe complexe que les chercheurs étudient depuis longtemps.",
    faux: "Une fois adulte, le cerveau ne peut plus créer de nouvelles connexions."
  },
  {
    id: "fourmis", niveau: 8,
    texte: "Une fourmi seule n'a rien d'un génie, mais une colonie accomplit des prodiges. Le secret tient en grande partie à la communication chimique. Quand une ouvrière trouve de la nourriture, elle rentre au nid en déposant sur le sol des phéromones, des substances odorantes. Ses congénères suivent cette piste et la renforcent à leur tour si la source en vaut la peine. Quand la nourriture s'épuise, plus personne ne renouvelle la trace, qui s'évapore peu à peu. Ce système simple permet à la colonie de trouver les chemins les plus courts sans qu'aucune fourmi ne dirige les autres. Des informaticiens s'en sont même inspirés pour résoudre des problèmes d'itinéraires, comme les tournées de livraison.",
    bonne: "Grâce à des pistes odorantes, les fourmis s'organisent collectivement, sans chef.",
    detail: "Des informaticiens se sont inspirés des fourmis pour calculer des tournées de livraison.",
    large: "Les insectes ont souvent des comportements surprenants et ingénieux.",
    faux: "Une fourmi cheffe guide les ouvrières jusqu'à la nourriture et donne les ordres."
  },
  {
    id: "metre", niveau: 8,
    texte: "Avant la Révolution française, chaque région, parfois chaque ville, avait ses propres unités de mesure. Un pied ou une livre n'avaient pas la même valeur à Paris et à Lyon, ce qui compliquait le commerce et favorisait les fraudes. En 1791, les savants proposent une unité universelle, tirée de la nature : le mètre, défini comme la dix-millionième partie de la distance entre le pôle Nord et l'équateur. Deux astronomes, Delambre et Méchain, passent environ sept ans à mesurer un arc de méridien entre Dunkerque et Barcelone. Le système métrique, avec ses multiples de dix, s'impose ensuite progressivement en France, puis dans la plupart des pays du monde. Le mot « mètre » vient d'ailleurs du grec metron, qui signifie « mesure ».",
    bonne: "Le mètre est né sous la Révolution pour remplacer des mesures qui variaient selon les lieux.",
    detail: "Les astronomes Delambre et Méchain ont mesuré un arc de méridien entre Dunkerque et Barcelone.",
    large: "La Révolution française a profondément changé la société et ses habitudes.",
    faux: "Avant la Révolution, toute la France utilisait déjà les mêmes unités de mesure."
  },

  // ---------- Niveau 9 (≈ 140 mots) ----------
  {
    id: "danse-abeilles", niveau: 9,
    texte: "Comment une abeille indique-t-elle à ses sœurs où se trouvent les fleurs ? Le zoologiste autrichien Karl von Frisch a percé ce mystère, ce qui lui a valu le prix Nobel en 1973. De retour à la ruche, l'abeille qui a découvert une source de nourriture exécute une danse sur les rayons. Si les fleurs sont proches, elle tourne en rond. Si elles sont plus lointaines, elle effectue une « danse frétillante » : elle parcourt une ligne droite en agitant l'abdomen, puis revient en décrivant un demi-cercle, alternativement à droite et à gauche. L'angle de la ligne droite par rapport à la verticale indique la direction des fleurs par rapport au soleil, et la durée du frétillement renseigne sur la distance. Dans l'obscurité de la ruche, les autres abeilles suivent la danseuse au contact pour décoder le message.",
    bonne: "Par une danse codée, l'abeille indique aux autres la direction et la distance des fleurs.",
    detail: "Le zoologiste Karl von Frisch a reçu le prix Nobel en 1973 pour avoir percé ce mystère.",
    large: "Les animaux ont développé de nombreux moyens de communiquer entre eux.",
    faux: "Les abeilles trouvent les fleurs au hasard, sans échanger la moindre information."
  },
  {
    id: "suez", niveau: 9,
    texte: "Pendant des siècles, les navires qui voulaient aller d'Europe vers l'Inde devaient contourner toute l'Afrique par le cap de Bonne-Espérance. Relier la Méditerranée à la mer Rouge à travers l'isthme de Suez était un vieux rêve. Le diplomate français Ferdinand de Lesseps obtient l'autorisation du vice-roi d'Égypte et lance le chantier en 1859. Les travaux, d'abord menés en grande partie par des paysans égyptiens soumis au travail forcé, durent dix ans et coûtent de nombreuses vies. Le canal, long d'environ 160 kilomètres à l'origine et sans écluses, est inauguré en grande pompe en 1869. Il raccourcit de plusieurs milliers de kilomètres la route entre l'Europe et l'Asie, et devient l'une des voies maritimes les plus importantes du monde. En 1875, le Royaume-Uni rachète d'ailleurs une grande partie des actions égyptiennes de la compagnie pour peser sur cette route stratégique.",
    bonne: "Le canal de Suez, ouvert en 1869, a fortement raccourci la route entre l'Europe et l'Asie.",
    detail: "À l'origine, le canal de Suez mesurait environ 160 kilomètres de long et ne comportait aucune écluse.",
    large: "Le commerce maritime a profondément façonné l'histoire du monde.",
    faux: "Le canal de Suez a allongé le trajet des navires entre l'Europe et l'Asie."
  },
  {
    id: "placebo", niveau: 9,
    texte: "Un placebo est un traitement sans substance active, comme une pilule de sucre. Pourtant, chez certains patients, il améliore réellement les symptômes : c'est l'effet placebo. Il ne s'agit pas d'une simple illusion. Le fait de croire qu'on reçoit un soin efficace peut modifier l'activité du cerveau et, par exemple, diminuer la perception de la douleur. Il existe même un effet inverse, l'effet nocebo : craindre des effets indésirables peut suffire à les ressentir. Le contexte compte aussi : la couleur du comprimé, son prix ou l'attitude rassurante du soignant influencent le résultat. C'est pour cette raison que les nouveaux médicaments sont comparés à un placebo lors des essais cliniques : on vérifie ainsi qu'ils font mieux que le simple fait d'être soigné. L'effet placebo a toutefois ses limites : il ne guérit pas une infection et ne fait pas disparaître une tumeur.",
    bonne: "Un traitement sans substance active peut soulager, car se croire soigné agit sur le cerveau.",
    detail: "La couleur ou le prix d'un comprimé peuvent influencer son effet.",
    large: "La médecine moderne repose sur de nombreuses découvertes scientifiques.",
    faux: "L'effet placebo n'est qu'une simple illusion, qui n'a aucun effet réel sur le corps ni sur la douleur."
  },
  {
    id: "pigeons", niveau: 9,
    texte: "Le pigeon voyageur est capable de retrouver son pigeonnier après avoir été lâché à des centaines de kilomètres, dans un lieu qu'il n'a jamais vu. Comment s'y prend-il ? Les scientifiques pensent qu'il combine plusieurs outils. Il utilise le soleil comme une boussole, en tenant compte de l'heure grâce à son horloge interne. Il semble aussi percevoir le champ magnétique terrestre, ce qui l'aide par temps couvert. Près de chez lui, il se repère aux paysages familiers : routes, rivières, bâtiments. Certaines études suggèrent même que les odeurs portées par le vent l'aident à s'orienter. Ces talents ont longtemps été mis au service des humains : pendant la Première Guerre mondiale, des pigeons ont transporté des messages lorsque les autres moyens de communication étaient coupés.",
    bonne: "Pour s'orienter, le pigeon voyageur combine plusieurs sens et plusieurs repères.",
    detail: "Pendant la Première Guerre mondiale, des pigeons ont transporté des messages.",
    large: "Les oiseaux sont des animaux remarquables aux capacités souvent étonnantes.",
    faux: "Le pigeon voyageur ne peut retrouver son chemin que s'il connaît déjà toute la route."
  },

  // ---------- Niveau 10 (≈ 150 mots) ----------
  {
    id: "lemaitre", niveau: 10,
    texte: "En 1927, un prêtre et physicien belge, Georges Lemaître, professeur à l'Université catholique de Louvain, publie un article audacieux. Rédigé en français dans une revue belge peu lue, ce texte passe d'abord presque inaperçu. En s'appuyant sur la relativité générale d'Einstein et sur des observations de galaxies, il montre que l'univers n'est pas immobile : il est en expansion, les galaxies s'éloignant les unes des autres d'autant plus vite qu'elles sont lointaines. Quelques années plus tard, il va plus loin et propose que l'univers soit né d'un état extrêmement dense, qu'il appelle « l'atome primitif ». Einstein se montre d'abord sceptique. Cette intuition est pourtant à l'origine de la théorie du Big Bang, confortée notamment par la découverte, en 1965, d'un rayonnement fossile venu de toutes les directions du ciel. En 2018, l'Union astronomique internationale a recommandé de parler de « loi de Hubble-Lemaître », pour reconnaître son rôle de pionnier.",
    bonne: "Lemaître a été l'un des premiers à imaginer un univers en expansion, né d'un état très dense.",
    detail: "En 1965, la découverte d'un rayonnement fossile venu de tout le ciel a conforté la théorie du Big Bang.",
    large: "L'astronomie a fait de grands progrès au XXe siècle grâce à de nombreux savants.",
    faux: "Lemaître soutenait que l'univers était immobile, éternel et sans commencement."
  },
  {
    id: "gothique", niveau: 10,
    texte: "Au XIIe siècle, en Île-de-France, les bâtisseurs inventent un nouveau style, qu'on appellera bien plus tard gothique. Leur ambition est de construire plus haut et de faire entrer davantage de lumière, perçue comme un symbole du divin. La basilique de Saint-Denis, reconstruite à partir des années 1140 à l'initiative de l'abbé Suger, est souvent considérée comme le premier grand chantier gothique. Plusieurs innovations techniques le permettent. La croisée d'ogives, formée de deux arcs qui se croisent sous la voûte, concentre le poids sur quelques points au lieu de le répartir sur toute la longueur des murs. À l'extérieur, des arcs-boutants épaulent l'édifice et reportent les poussées vers des piliers éloignés. Libérés d'une partie de leur rôle porteur, les murs peuvent alors s'ouvrir sur de vastes vitraux colorés. Chartres, Reims ou Amiens témoignent de cet art, qui s'est ensuite répandu dans toute l'Europe, jusqu'à la cathédrale Saints-Michel-et-Gudule de Bruxelles.",
    bonne: "Des innovations techniques ont rendu les églises gothiques plus hautes et plus lumineuses.",
    detail: "Les arcs-boutants reportent les poussées de l'édifice vers des piliers extérieurs.",
    large: "Le Moyen Âge a laissé un très grand nombre de monuments religieux en France et partout en Europe.",
    faux: "Dans le style gothique, des murs épais et peu percés soutiennent la voûte."
  },
  {
    id: "biais-confirmation", niveau: 10,
    texte: "Nous aimons penser que nos opinions reposent sur un examen objectif des faits. En réalité, notre esprit a tendance à privilégier les informations qui confirment ce que nous croyons déjà, et à négliger ou à critiquer plus sévèrement celles qui le contredisent. Les psychologues appellent ce penchant le biais de confirmation. Deux personnes aux opinions opposées peuvent ainsi lire le même article et y trouver chacune la preuve qu'elles avaient raison. Sur internet, il peut être renforcé par des algorithmes qui nous proposent surtout des contenus proches de nos goûts. Personne n'y échappe complètement, pas même les scientifiques ; c'est d'ailleurs pourquoi la méthode scientifique impose de mettre les hypothèses à l'épreuve en cherchant activement ce qui pourrait les réfuter. Au quotidien, pour s'en prémunir, on peut se demander quel argument nous ferait changer d'avis.",
    bonne: "Nous favorisons les informations qui confirment nos croyances, et il faut s'en méfier.",
    detail: "Sur internet, des algorithmes proposent surtout des contenus proches de nos goûts.",
    large: "Le cerveau humain commet parfois des erreurs de jugement, souvent sans même s'en rendre compte.",
    faux: "Seules les personnes peu instruites sont sujettes au biais de confirmation."
  },
  {
    id: "compost", niveau: 10,
    texte: "Près d'un tiers de ce que nous jetons dans nos poubelles ménagères pourrait être composté : épluchures, restes de fruits, marc de café, feuilles mortes ou tontes de gazon. Mis en tas ou dans un bac, ces déchets organiques se transforment en compost, un terreau riche qui nourrit le jardin. Ce sont des êtres vivants qui font tout le travail : des bactéries et des champignons microscopiques, mais aussi des vers de terre, des cloportes et d'autres petites bêtes décomposent la matière. Pour être efficaces, ces ouvriers ont besoin d'air et d'humidité. Il faut donc aérer le tas de temps en temps et équilibrer les déchets humides et verts, comme les épluchures, avec des déchets secs et bruns, comme les feuilles ou le carton. Au bout de quelques mois, on obtient un produit sombre et friable, qui sent le sous-bois. L'utiliser au jardin permet de se passer d'une partie des engrais.",
    bonne: "Grâce à de petits êtres vivants, nos déchets organiques deviennent un compost utile.",
    detail: "Le marc de café et les épluchures peuvent être mis au compost.",
    large: "Il est important de réduire la quantité de déchets que nous produisons.",
    faux: "Pour bien se former, le compost doit rester dans un bac fermé, privé d'air et d'humidité."
  }
];

if (typeof module !== "undefined") module.exports = TEXTES_IDEE;
