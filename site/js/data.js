// Donnees produits Luxe Shop Manager
const PRODUITS = [
  {
    "id": 75,
    "marque": "KuKirin",
    "gamme": "Electric Scooter",
    "modele": "G2",
    "prix_original": 380,
    "prix_remise": 380,
    "description": "La KuKirin G2 offre un excellent rapport puissance/autonomie avec une double suspension et un freinage a double disque.",
    "caracteristiques": {
      "moteur": "800W",
      "batterie": "48V 15Ah",
      "autonomie": "Jusqu'a 55km",
      "poids": "26kg",
      "roues": "10 pouces tubeless tout-terrain",
      "charge": "Env. 6-7h",
      "vitesse_max": "45km/h (25km/h en mode bride)",
      "freinage": "Doubles freins a disque avant/arriere",
      "pneus": "10\" tubeless tout-terrain, double suspension"
    },
    "categorie": "trottinette",
    "images": [
      "kukirin-g2/1.jpg",
      "kukirin-g2/2.jpg"
    ],
    "note": 4.8,
    "avis": [
      {
        "client": "Marc L.",
        "note": 5,
        "commentaire": "Tres bonne autonomie, conforme a la fiche produit."
      },
      {
        "client": "Sophie D.",
        "note": 4,
        "commentaire": "Livraison rapide, trottinette bien finie.",
        "photo": "assets/images/avis/avis-06.jpg"
      },
      {
        "client": "Romain L.",
        "note": 5,
        "commentaire": "Le freinage inspire vraiment confiance, meme sous la pluie."
      },
      {
        "client": "Nicolas F.",
        "note": 5,
        "commentaire": "Trottinette robuste et bien finie, exactement ce qui était affiché sur le site. Livraison suivie sans accroc."
      },
      {
        "client": "Aurélie M.",
        "note": 5,
        "commentaire": "Très satisfaite de mon achat, le contact WhatsApp a été réactif du début à la fin de la commande."
      },
      {
        "client": "Baptiste L.",
        "note": 4,
        "commentaire": "Bon rapport qualité-prix pour une utilisation urbaine quotidienne, je recommande ce modèle."
      },
      {
        "client": "Chloé R.",
        "note": 5,
        "commentaire": "Emballage soigné, trottinette conforme aux photos et performances au rendez-vous."
      },
      {
        "client": "Théo B.",
        "note": 5,
        "commentaire": "Reçue en Italie, testée tout de suite sur un chemin de campagne : très maniable et le look est top.",
        "photo": "assets/images/avis-clients/client-03.jpg"
      }
    ],
    "stock": 15,
    "disponible": true,
    "featured": true,
    "popularite": 79
  },
  {
    "id": 77,
    "marque": "KuKirin",
    "gamme": "Electric Scooter",
    "modele": "G3 PRO",
    "prix_original": 950,
    "prix_remise": 950,
    "description": "La KuKirin G3 PRO est le modele haut de gamme double moteur de la marque, taillee pour la performance et les longues distances.",
    "caracteristiques": {
      "moteur": "2 x 1200W (2400W cumules)",
      "batterie": "52V 23Ah amovible",
      "autonomie": "Jusqu'a 80km",
      "poids": "Env. 40kg",
      "roues": "10 pouces pneumatiques tout-terrain",
      "charge": "Env. 6-7h (double chargeur: ~3h)",
      "vitesse_max": "65km/h (25km/h en mode bride)",
      "freinage": "Freins a disque hydrauliques avant/arriere",
      "pneus": "10\" pneumatiques tout-terrain, suspension renforcee"
    },
    "categorie": "trottinette",
    "images": [
      "kukirin-g3-pro/1.jpg",
      "kukirin-g3-pro/2.jpg",
      "kukirin-g3-pro/3.jpg"
    ],
    "note": 4.6,
    "avis": [
      {
        "client": "Thomas V.",
        "note": 4,
        "commentaire": "Bonne tenue de route, freinage rassurant."
      },
      {
        "client": "Camille P.",
        "note": 5,
        "commentaire": "Exactement ce qu'il me fallait pour mes trajets quotidiens.",
        "photo": "assets/images/avis/avis-05.jpg"
      },
      {
        "client": "Mathieu V.",
        "note": 5,
        "commentaire": "Puissance et stabilité impressionnantes, on sent vraiment que c'est un modèle haut de gamme."
      },
      {
        "client": "Laura D.",
        "note": 5,
        "commentaire": "Freinage précis et autonomie confirmée sur mes trajets quotidiens, très contente de ce choix."
      },
      {
        "client": "Romain P.",
        "note": 4,
        "commentaire": "Très bon produit, un peu lourde à transporter mais les performances compensent largement."
      },
      {
        "client": "Emma S.",
        "note": 5,
        "commentaire": "Service client au top, la trottinette est arrivée parfaitement protégée et prête à l'emploi."
      },
      {
        "client": "Guillaume P.",
        "note": 5,
        "commentaire": "Sortie en forêt ce week-end, elle passe partout sans broncher, très content de cet achat.",
        "photo": "assets/images/avis-clients/client-05.jpg"
      },
      {
        "client": "Isabelle F.",
        "note": 4,
        "commentaire": "Pratique même en ville pour rejoindre la gare, écran bien lisible et prise en main rapide.",
        "photo": "assets/images/avis-clients/client-07.jpg"
      }
    ],
    "stock": 5,
    "disponible": true,
    "featured": true,
    "popularite": 93
  },
  {
    "id": 78,
    "marque": "KuKirin",
    "gamme": "Electric Scooter",
    "modele": "G4",
    "prix_original": 750,
    "prix_remise": 750,
    "description": "La KuKirin G4 mise sur un unique moteur 2000W et une large batterie 60V 20Ah pour une autonomie XXL et une conduite tout-terrain assumee. Chassis aluminium, pneus 11 pouces tubeless et double suspension pour avaler les irregularites en toute confiance.",
    "caracteristiques": {
      "moteur": "2000W (moteur brushless roue arriere)",
      "batterie": "60V 20Ah (1200Wh)",
      "autonomie": "Jusqu'a 75km",
      "poids": "37kg",
      "roues": "11 pouces",
      "charge": "Env. 10-12h",
      "vitesse_max": "70km/h (25km/h en mode bride)",
      "freinage": "Freins a disque avant/arriere",
      "pneus": "11\" tubeless tout-terrain, suspension avant/arriere"
    },
    "categorie": "trottinette",
    "images": [
      "kukirin-g4/1.jpg",
      "kukirin-g4/2.jpg",
      "kukirin-g4/3.jpg"
    ],
    "note": 4.7,
    "avis": [
      {
        "client": "Julien M.",
        "note": 5,
        "commentaire": "Impressionnant en pleine ville, l'acceleration surprend a chaque feu vert.",
        "photo": "assets/images/produits/kukirin-g4/1.jpg"
      },
      {
        "client": "Karim T.",
        "note": 4,
        "commentaire": "Autonomie vraiment au rendez-vous sur mes trajets du week-end, tres bonne surprise.",
        "photo": "assets/images/produits/kukirin-g4/2.jpg"
      },
      {
        "client": "Anthony B.",
        "note": 5,
        "commentaire": "Carton nickel a la reception, montage rapide, tout etait bien range et protege.",
        "photo": "assets/images/produits/kukirin-g4/3.jpg"
      },
      {
        "client": "Elodie R.",
        "note": 4,
        "commentaire": "Confortable meme sur pave, la suspension avant/arriere fait vraiment le job."
      },
      {
        "client": "Julien T.",
        "note": 5,
        "commentaire": "Conforme en tous points à la fiche produit, je recommande sans hésiter ce modèle."
      },
      {
        "client": "Manon C.",
        "note": 4,
        "commentaire": "Bonne trottinette pour la ville, confortable et bien équipée pour le prix."
      },
      {
        "client": "Antoine B.",
        "note": 5,
        "commentaire": "Livraison rapide en Europe et suivi WhatsApp très pratique tout au long de la commande."
      },
      {
        "client": "Sarah K.",
        "note": 5,
        "commentaire": "Qualité de fabrication au rendez-vous, aucune mauvaise surprise à la réception."
      },
      {
        "client": "Fabien R.",
        "note": 5,
        "commentaire": "Posée dans le jardin le temps d'une photo avant le premier tour, finitions noires vraiment classes.",
        "photo": "assets/images/avis-clients/client-01.jpg"
      },
      {
        "client": "Céline V.",
        "note": 5,
        "commentaire": "Livrée rapidement, montée en 10 minutes, exactement le modèle affiché sur le site.",
        "photo": "assets/images/avis-clients/client-04.jpg"
      }
    ],
    "stock": 12,
    "disponible": true,
    "featured": true,
    "popularite": 85
  },
  {
    "id": 79,
    "marque": "KuKirin",
    "gamme": "Electric Scooter",
    "modele": "G4 Max",
    "prix_original": 1890,
    "prix_remise": 1690,
    "description": "La KuKirin G4 Max est le haut de gamme absolu de la marque : double moteur 1600W, batterie 60V 35.2Ah amovible et pneus 12 pouces pour une conduite tout-terrain extreme. Freins hydrauliques 4 pistons et suspension integrale pour dompter la puissance en toute securite.",
    "caracteristiques": {
      "moteur": "2 x 1600W (3200W cumules)",
      "batterie": "60V 35.2Ah amovible (2112Wh)",
      "autonomie": "Jusqu'a 95km",
      "poids": "64kg",
      "roues": "12 pouces",
      "charge": "Env. 10-12h (double chargeur possible)",
      "vitesse_max": "86km/h (25km/h en mode bride)",
      "freinage": "Freins hydrauliques 4 pistons avant/arriere",
      "pneus": "12\" pneumatiques tout-terrain, suspension hydraulique integrale"
    },
    "categorie": "trottinette",
    "images": [
      "kukirin-g4-max/1.jpg",
      "kukirin-g4-max/2.jpg",
      "kukirin-g4-max/3.jpg"
    ],
    "note": 4.8,
    "avis": [
      {
        "client": "Nicolas P.",
        "note": 5,
        "commentaire": "Livraison parfaite, deballage nickel, hate de la tester ce week-end.",
        "photo": "assets/images/produits/kukirin-g4-max/1.jpg"
      },
      {
        "client": "Camille V.",
        "note": 5,
        "commentaire": "Finitions impeccables, tres content de cet achat, largement a la hauteur du prix.",
        "photo": "assets/images/avis/avis-02.jpg"
      },
      {
        "client": "Mathieu S.",
        "note": 4,
        "commentaire": "Emballage tres protecteur, rien n'a bouge pendant tout le transport."
      },
      {
        "client": "Laura D.",
        "note": 5,
        "commentaire": "Testee en exterieur ce week-end, tres agreable a conduire et bien plus silencieuse que prevu.",
        "photo": "assets/images/produits/kukirin-g4-max/2.jpg"
      },
      {
        "client": "Hugo F.",
        "note": 5,
        "commentaire": "Recue rapidement, tout est conforme a la description, service au top.",
        "photo": "assets/images/produits/kukirin-g4-max/3.jpg"
      },
      {
        "client": "Vincent H.",
        "note": 5,
        "commentaire": "Modèle vraiment premium, les finitions et la puissance sont impressionnantes au quotidien."
      },
      {
        "client": "Camille F.",
        "note": 4,
        "commentaire": "Très satisfaite, autonomie conforme aux annonces et confort de conduite agréable."
      },
      {
        "client": "Hugo N.",
        "note": 5,
        "commentaire": "Le meilleur achat que j'ai fait cette année, je recommande cette boutique sans hésiter."
      },
      {
        "client": "Léa M.",
        "note": 5,
        "commentaire": "Trottinette solide et bien pensée, parfaite pour mes trajets domicile-travail."
      },
      {
        "client": "Alexandre D.",
        "note": 5,
        "commentaire": "Testée sur route de campagne, les gros pneus encaissent tout, un vrai plaisir de conduite.",
        "photo": "assets/images/avis-clients/client-02.jpg"
      },
      {
        "client": "Pauline G.",
        "note": 5,
        "commentaire": "Petite pause au bord de l'eau pendant une balade, autonomie largement suffisante pour la journée.",
        "photo": "assets/images/avis-clients/client-08.jpg"
      }
    ],
    "stock": 8,
    "disponible": true,
    "featured": true,
    "popularite": 88
  },
  {
    "id": 80,
    "marque": "KuKirin",
    "gamme": "Electric Scooter",
    "modele": "G2 Master",
    "prix_original": 690,
    "prix_remise": 690,
    "description": "La KuKirin G2 Master associe un double moteur 1000W a une suspension hydraulique quatre points pour un controle superieur, meme sur terrain accidente. Ideale pour les riders qui veulent plus de puissance et de stabilite que la G2 standard.",
    "caracteristiques": {
      "moteur": "2 x 1000W (2000W cumules)",
      "batterie": "52V 20.8Ah (1081Wh)",
      "autonomie": "Jusqu'a 70km",
      "poids": "41.5kg",
      "roues": "10 pouces",
      "charge": "Env. 7-8h",
      "vitesse_max": "60km/h (25km/h en mode bride)",
      "freinage": "Doubles freins a disque hydrauliques avant/arriere",
      "pneus": "10\" tout-terrain, suspension hydraulique avant/arriere"
    },
    "categorie": "trottinette",
    "images": [
      "kukirin-g2-master/1.jpg",
      "kukirin-g2-master/2.jpg",
      "kukirin-g2-master/3.jpg"
    ],
    "note": 4.7,
    "avis": [
      {
        "client": "Yasmine K.",
        "note": 5,
        "commentaire": "Tres satisfaite, le double moteur est bluffant en cote, ca ne peine jamais.",
        "photo": "assets/images/produits/kukirin-g2-master/1.jpg"
      },
      {
        "client": "Damien L.",
        "note": 4,
        "commentaire": "Bonne autonomie, un peu lourde a porter une fois pliee mais tres stable en roulant."
      },
      {
        "client": "David R.",
        "note": 5,
        "commentaire": "Excellent produit, tout est arrivé en parfait état et bien emballé."
      },
      {
        "client": "Inès B.",
        "note": 4,
        "commentaire": "Bonne autonomie et confort de conduite correct pour un usage quotidien en ville."
      },
      {
        "client": "Maxime L.",
        "note": 5,
        "commentaire": "Commande simple via WhatsApp et livraison rapide, je suis pleinement satisfait."
      },
      {
        "client": "Élodie T.",
        "note": 5,
        "commentaire": "Très bonne surprise, la qualité dépasse largement le prix payé."
      },
      {
        "client": "Olivier N.",
        "note": 5,
        "commentaire": "Carton reçu impeccable avec le double emballage KuKirin, prête à rouler dès le déballage.",
        "photo": "assets/images/avis-clients/client-06.jpg"
      }
    ],
    "stock": 14,
    "disponible": true,
    "featured": true,
    "popularite": 82
  }
];

const MARQUES = ["KuKirin"];
const CATEGORIES = ["trottinette"];

const LIVRAISONS = {
  "France": {
    "delai": "24h-48h",
    "prix": 0
  },
  "Allemagne": {
    "delai": "2-3 jours",
    "prix": 15
  },
  "Italie": {
    "delai": "2-3 jours",
    "prix": 15
  },
  "Espagne": {
    "delai": "3-4 jours",
    "prix": 20
  },
  "Pays-Bas": {
    "delai": "2-3 jours",
    "prix": 18
  },
  "Belgique": {
    "delai": "2-3 jours",
    "prix": 12
  },
  "Suisse": {
    "delai": "3-4 jours",
    "prix": 25
  },
  "Royaume-Uni": {
    "delai": "3-5 jours",
    "prix": 30
  },
  "Portugal": {
    "delai": "4-6 jours",
    "prix": 22
  },
  "Pologne": {
    "delai": "4-6 jours",
    "prix": 20
  },
  "Autriche": {
    "delai": "2-3 jours",
    "prix": 16
  },
  "Suede": {
    "delai": "4-5 jours",
    "prix": 24
  },
  "Danemark": {
    "delai": "3-4 jours",
    "prix": 20
  },
  "Irlande": {
    "delai": "4-5 jours",
    "prix": 26
  },
  "Luxembourg": {
    "delai": "24h-48h",
    "prix": 10
  }
};
