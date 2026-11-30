// La commande : univers et articles.
// Chaque article : id, s (singulier), p (pluriel), g (genre "m" ou "f"), proche (famille d'articles faciles à confondre, facultatif).
// L'ordre des articles est celui de l'affichage (comme un rayon).
(function (racine) {
  const UNIVERS = [
    {
      id: "boulangerie", nom: "À la boulangerie",
      debuts: ["Bonjour, je voudrais", "Bonjour, il me faudrait", "Pour moi, ce sera"],
      fins: [", s'il vous plaît.", ", merci.", "."],
      articles: [
        { id: "pain-gris", s: "pain gris", p: "pains gris", g: "m", proche: "pain" },
        { id: "pain-blanc", s: "pain blanc", p: "pains blancs", g: "m", proche: "pain" },
        { id: "pain-complet", s: "pain complet", p: "pains complets", g: "m", proche: "pain" },
        { id: "baguette", s: "baguette", p: "baguettes", g: "f", proche: "baguette" },
        { id: "baguette-cereales", s: "baguette aux céréales", p: "baguettes aux céréales", g: "f", proche: "baguette" },
        { id: "croissant", s: "croissant", p: "croissants", g: "m", proche: "croissant" },
        { id: "croissant-amandes", s: "croissant aux amandes", p: "croissants aux amandes", g: "m", proche: "croissant" },
        { id: "pain-chocolat", s: "pain au chocolat", p: "pains au chocolat", g: "m", proche: "viennoiserie" },
        { id: "pain-raisins", s: "pain aux raisins", p: "pains aux raisins", g: "m", proche: "viennoiserie" },
        { id: "eclair-chocolat", s: "éclair au chocolat", p: "éclairs au chocolat", g: "m", proche: "eclair" },
        { id: "eclair-cafe", s: "éclair au café", p: "éclairs au café", g: "m", proche: "eclair" },
        { id: "tarte-pommes", s: "tarte aux pommes", p: "tartes aux pommes", g: "f", proche: "tarte" },
        { id: "tarte-sucre", s: "tarte au sucre", p: "tartes au sucre", g: "f", proche: "tarte" },
        { id: "tarte-fraises", s: "tarte aux fraises", p: "tartes aux fraises", g: "f", proche: "tarte" },
        { id: "cramique", s: "cramique", p: "cramiques", g: "m", proche: "brioche" },
        { id: "craquelin", s: "craquelin", p: "craquelins", g: "m", proche: "brioche" }
      ]
    },
    {
      id: "cafe", nom: "Au café",
      debuts: ["Bonjour, pour notre table, ce sera", "Bonjour, nous allons prendre", "Pour nous, ce sera"],
      fins: [", s'il vous plaît.", ", merci.", "."],
      articles: [
        { id: "cafe", s: "café", p: "cafés", g: "m", proche: "cafe" },
        { id: "cafe-lait", s: "café au lait", p: "cafés au lait", g: "m", proche: "cafe" },
        { id: "cappuccino", s: "cappuccino", p: "cappuccinos", g: "m", proche: "cafe" },
        { id: "the-vert", s: "thé vert", p: "thés verts", g: "m", proche: "the" },
        { id: "the-menthe", s: "thé à la menthe", p: "thés à la menthe", g: "m", proche: "the" },
        { id: "chocolat-chaud", s: "chocolat chaud", p: "chocolats chauds", g: "m" },
        { id: "jus-orange", s: "jus d'orange", p: "jus d'orange", g: "m", proche: "jus" },
        { id: "jus-pomme", s: "jus de pomme", p: "jus de pomme", g: "m", proche: "jus" },
        { id: "eau-plate", s: "eau plate", p: "eaux plates", g: "f", proche: "eau" },
        { id: "eau-petillante", s: "eau pétillante", p: "eaux pétillantes", g: "f", proche: "eau" },
        { id: "limonade", s: "limonade", p: "limonades", g: "f" },
        { id: "croque", s: "croque-monsieur", p: "croque-monsieur", g: "m" },
        { id: "gaufre-sucre", s: "gaufre au sucre", p: "gaufres au sucre", g: "f", proche: "gaufre" },
        { id: "gaufre-chocolat", s: "gaufre au chocolat", p: "gaufres au chocolat", g: "f", proche: "gaufre" }
      ]
    },
    {
      id: "marche", nom: "Au marché",
      debuts: ["Bonjour, je vais prendre", "Bonjour, il me faudrait", "Mettez-moi"],
      fins: [", s'il vous plaît.", ", merci.", "."],
      articles: [
        { id: "melon", s: "melon", p: "melons", g: "m" },
        { id: "ananas", s: "ananas", p: "ananas", g: "m" },
        { id: "concombre", s: "concombre", p: "concombres", g: "m", proche: "long" },
        { id: "courgette", s: "courgette", p: "courgettes", g: "f", proche: "long" },
        { id: "salade", s: "salade", p: "salades", g: "f" },
        { id: "chou-fleur", s: "chou-fleur", p: "choux-fleurs", g: "m" },
        { id: "botte-radis", s: "botte de radis", p: "bottes de radis", g: "f", proche: "botte" },
        { id: "botte-carottes", s: "botte de carottes", p: "bottes de carottes", g: "f", proche: "botte" },
        { id: "barquette-fraises", s: "barquette de fraises", p: "barquettes de fraises", g: "f", proche: "barquette" },
        { id: "barquette-framboises", s: "barquette de framboises", p: "barquettes de framboises", g: "f", proche: "barquette" },
        { id: "poivron-rouge", s: "poivron rouge", p: "poivrons rouges", g: "m", proche: "poivron" },
        { id: "poivron-vert", s: "poivron vert", p: "poivrons verts", g: "m", proche: "poivron" },
        { id: "citron", s: "citron", p: "citrons", g: "m", proche: "citron" },
        { id: "citron-vert", s: "citron vert", p: "citrons verts", g: "m", proche: "citron" },
        { id: "avocat", s: "avocat", p: "avocats", g: "m" }
      ]
    },
    {
      id: "pharmacie", nom: "À la pharmacie",
      debuts: ["Bonjour, je voudrais", "Bonjour, il me faudrait", "Bonjour, je viens chercher"],
      fins: [", s'il vous plaît.", ", merci.", "."],
      articles: [
        { id: "paracetamol", s: "boîte de paracétamol", p: "boîtes de paracétamol", g: "f", proche: "douleur" },
        { id: "ibuprofene", s: "boîte d'ibuprofène", p: "boîtes d'ibuprofène", g: "f", proche: "douleur" },
        { id: "sirop", s: "flacon de sirop pour la toux", p: "flacons de sirop pour la toux", g: "m", proche: "flacon" },
        { id: "gel", s: "flacon de gel désinfectant", p: "flacons de gel désinfectant", g: "m", proche: "flacon" },
        { id: "creme-solaire", s: "tube de crème solaire", p: "tubes de crème solaire", g: "m", proche: "creme" },
        { id: "creme-hydratante", s: "tube de crème hydratante", p: "tubes de crème hydratante", g: "m", proche: "creme" },
        { id: "mouchoirs", s: "paquet de mouchoirs", p: "paquets de mouchoirs", g: "m", proche: "paquet" },
        { id: "lingettes", s: "paquet de lingettes", p: "paquets de lingettes", g: "m", proche: "paquet" },
        { id: "pansements", s: "boîte de pansements", p: "boîtes de pansements", g: "f", proche: "pansement" },
        { id: "sparadrap", s: "rouleau de sparadrap", p: "rouleaux de sparadrap", g: "m", proche: "pansement" },
        { id: "brosse-dents", s: "brosse à dents", p: "brosses à dents", g: "f", proche: "dents" },
        { id: "dentifrice", s: "tube de dentifrice", p: "tubes de dentifrice", g: "m", proche: "dents" },
        { id: "thermometre", s: "thermomètre", p: "thermomètres", g: "m" },
        { id: "spray-nez", s: "spray pour le nez", p: "sprays pour le nez", g: "m" }
      ]
    },
    {
      id: "papeterie", nom: "À la papeterie",
      debuts: ["Bonjour, je cherche", "Bonjour, il me faudrait", "Je vais prendre"],
      fins: [", s'il vous plaît.", ", merci.", "."],
      articles: [
        { id: "cahier-grands", s: "cahier à grands carreaux", p: "cahiers à grands carreaux", g: "m", proche: "cahier" },
        { id: "cahier-petits", s: "cahier à petits carreaux", p: "cahiers à petits carreaux", g: "m", proche: "cahier" },
        { id: "stylo-bleu", s: "stylo bleu", p: "stylos bleus", g: "m", proche: "stylo" },
        { id: "stylo-noir", s: "stylo noir", p: "stylos noirs", g: "m", proche: "stylo" },
        { id: "stylo-rouge", s: "stylo rouge", p: "stylos rouges", g: "m", proche: "stylo" },
        { id: "crayon", s: "crayon", p: "crayons", g: "m" },
        { id: "gomme", s: "gomme", p: "gommes", g: "f" },
        { id: "enveloppe", s: "enveloppe", p: "enveloppes", g: "f", proche: "courrier" },
        { id: "timbre", s: "timbre", p: "timbres", g: "m", proche: "courrier" },
        { id: "carte-anniv", s: "carte d'anniversaire", p: "cartes d'anniversaire", g: "f", proche: "carte" },
        { id: "carte-voeux", s: "carte de vœux", p: "cartes de vœux", g: "f", proche: "carte" },
        { id: "papier-cadeau", s: "rouleau de papier cadeau", p: "rouleaux de papier cadeau", g: "m" },
        { id: "journal", s: "journal", p: "journaux", g: "m", proche: "presse" },
        { id: "magazine", s: "magazine", p: "magazines", g: "m", proche: "presse" }
      ]
    }
  ];

  if (typeof module !== "undefined" && module.exports) module.exports = UNIVERS;
  else racine.UNIVERS_COMMANDE = UNIVERS;
})(typeof window !== "undefined" ? window : globalThis);
