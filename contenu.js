// TOUT LE CONTENU DU SITE EST ICI.
// Écrire entre les guillemets. Un champ vide ("") ou une liste vide ([]) ne s'affiche pas.
// Photos : les déposer dans le dossier "images", puis écrire par exemple "images/chantier.jpg".
const CONTENU = {
  nom: "DIO-YA GROUPE",
  forme: "SARL",
  metier: "Ingénierie, expertise immobilière agréée et conseil",
  accroche: "Un collectif d'ingénieurs experts pluridisciplinaires, basé à Ouagadougou.",

  // Photos du diaporama d'accueil.
  accueil: ["images/grue.jpg", "images/coffrage.jpg", "images/forage-pieux.jpg"],

  // Agréments et titres, dans le bandeau sous la photo.
  titres: [
    { titre: "Agrément technique", texte: "Ingénierie du bâtiment, suivi et contrôle" },
    { titre: "Expertise agréée", texte: "Missions d'expertise immobilière" },
    { titre: "CNEIM-BF n° 0061", texte: "Chambre nationale des experts immobiliers" },
    { titre: "Assermenté", texte: "Près les cours et tribunaux du Burkina Faso" },
  ],

  // Un onglet par domaine. mention : petite étiquette facultative.
  domaines: [
    { titre: "Suivi et contrôle", mention: "Sous agrément", photo: "images/ferraillage.jpg",
      texte: "Nous surveillons vos chantiers avec rigueur, pour tout type d'infrastructure, jusqu'à la maîtrise d'œuvre complète.",
      services: ["Surveillance de chantier", "Contrôle de la qualité des matériaux", "Vérification de la conformité des plans", "Validation des décomptes", "Maîtrise d'œuvre complète"] },
    { titre: "Études et conception", mention: "", photo: "images/pont.jpg",
      texte: "Des premiers plans au dossier d'appel d'offres, nous préparons des projets solides et conformes.",
      services: ["Plans architecturaux", "Structures en béton armé", "Charpentes métalliques", "Dossiers d'appel d'offres (DAO)", "Diagnostics techniques de bâtiments", "Assistance à maîtrise d'ouvrage (AMO)"] },
    { titre: "Expertise immobilière", mention: "Sous agrément", photo: "images/immobilier.jpg",
      texte: "Nous déterminons la valeur vénale, c'est-à-dire le prix du marché, et la valeur locative de tous types de biens.",
      services: ["Villas, immeubles et bureaux", "Commerces, entrepôts et usines", "Terrains nus et parcelles", "Terrains agricoles et miniers", "Stations-services", "Équipements BTP"] },
    { titre: "Routes et hydraulique", mention: "", photo: "images/route.jpg",
      texte: "Nous aménageons les voies et facilitons l'accès à l'eau potable en milieu urbain, périurbain et rural.",
      services: ["Travaux routiers", "Pistes de désenclavement", "Aménagements urbains", "Études de forages", "Supervision de forages", "Réalisation de forages"] },
    { titre: "Environnement et santé", mention: "", photo: "images/environnement.jpg",
      texte: "Nous mesurons l'impact des projets et aidons à gérer durablement les ressources et les déchets de soins.",
      services: ["Études d'impact environnemental et social (EIES)", "Notices d'impact", "Déchets de soins à risques infectieux (DASRI)", "Cartographie et SIG", "Télédétection", "Adaptation au changement climatique"] },
    { titre: "Conseil et logistique", mention: "", photo: "images/transport.jpg",
      texte: "Nous accompagnons les organisations, de l'idée de projet à l'équipement.",
      services: ["Diagnostics organisationnels", "Ingénierie de formation", "Rédaction de projets et plans d'action", "Études de faisabilité", "Équipements et consommables informatiques", "Maintenance technique"] },
  ],

  // Quand faire appel à un expert immobilier.
  besoins: [
    { titre: "Crédit et garantie bancaire", texte: "Évaluation pour un crédit hypothécaire, un refinancement ou une consolidation de sûretés." },
    { titre: "Achat, vente ou bail", texte: "Aide à la décision et à la négociation, y compris pour les baux commerciaux et professionnels." },
    { titre: "Litige ou arbitrage", texte: "Assistance, avis d'expert et rapports pour les expertises judiciaires et amiables." },
    { titre: "Succession et partage", texte: "Évaluation impartiale pour un règlement équitable ou une mise en copropriété." },
    { titre: "Bilan et patrimoine", texte: "Inventaire et réévaluation pour les entreprises, les institutions et les collectivités." },
    { titre: "Expropriation", texte: "Audit et évaluation pour les plans de réinstallation et les projets d'utilité publique." },
  ],

  // Réalisations : la section, son filtre et ses fiches apparaissent dès qu'il y a un projet. Modèle :
  // { titre: "", domaine: "", lieu: "", annee: "", client: "", role: "", duree: "", surface: "", texte: "", photos: ["images/x.jpg"] },
  realisations: [],

  presentation: "DIO-YA GROUPE accompagne les structures publiques, privées et institutionnelles dans la sécurisation technique, réglementaire, financière et patrimoniale de leurs projets. Le cabinet intervient sur l'ensemble du territoire du Burkina Faso.",
  photoPresentation: "images/facade.jpg",
  dirigeant: {
    nom: "DA Mâva Antoine",
    fonction: "Gérant",
    titres: ["Ingénieur de conception de génie civil (n° 637 OIGC-BF)", "Expert immobilier (n° 0061 CNEIM-BF)", "Expert en gestion des DASRI"],
  },

  engagements: [
    { titre: "Des rapports conformes", texte: "Rédigés selon les normes déontologiques et réglementaires en vigueur au Burkina Faso." },
    { titre: "Une vérification sur place", texte: "Visite systématique du site, relevés, géolocalisation et vérifications cadastrales." },
    { titre: "Une méthode croisée", texte: "Comparaison du marché, coût de remplacement et capitalisation du revenu." },
    { titre: "Indépendance et discrétion", texte: "Impartialité, absence de conflit d'intérêts et respect du secret professionnel." },
  ],

  // Demande guidée : le visiteur choisit un sujet, l'aide lui dit quoi écrire.
  demandes: [
    { titre: "Chantier ou étude", aide: "le lieu, le type d'ouvrage, l'avancement et la date souhaitée." },
    { titre: "Expertise immobilière", aide: "le type de bien, sa localisation et la raison de l'évaluation." },
    { titre: "Environnement ou eau", aide: "le projet, la zone concernée et le délai." },
    { titre: "Conseil ou fourniture", aide: "votre besoin, votre structure et le délai." },
  ],

  contact: {
    telephones: ["+226 74 56 48 75", "+226 71 01 62 85"],
    // Numéro WhatsApp avec l'indicatif. Une fois rempli, la demande guidée peut partir sur WhatsApp.
    whatsapp: "",
    emails: ["fdioya7@gmail.com", "damava083@gmail.com"],
    adresse: "Secteur 51, arrondissement 11, Ouagadougou, Burkina Faso",
    postale: "01 BP 30432 Ouagadougou 01",
    horaires: "",
  },
  mentions: "DIO-YA GROUPE SARL, au capital de 1 000 000 francs CFA. RCCM BFOUA012022B1304873.",

  // true tant que les photos viennent de la banque d'images.
  photosIllustration: true,
  // Auteurs de ces photos (licence CC BY 2.0, mention obligatoire). Retirer la ligne avec la photo.
  credits: [
    ["veggiefrog", "https://www.flickr.com/photos/veggiefrog/2343917330"],
    ["Talbot Troy", "https://www.flickr.com/photos/rustydarbonne/898023417"],
    ["EIT+ Wroclaw", "https://www.flickr.com/photos/eit_wroclaw/10324732576"],
    ["U.S. Army Corps of Engineers Europe District", "https://www.flickr.com/photos/europedistrict/10134597236"],
    ["evan p. cordes", "https://www.flickr.com/photos/pheezy/55705382"],
    ["Yuvakaew Chakrabandhu", "https://www.flickr.com/photos/26384931@N00/118120612"],
    ["NAVFAC", "https://www.flickr.com/photos/navfac/11699771984"],
    ["Institute for the Study of the Ancient World", "https://www.flickr.com/photos/isawnyu/5532410535"],
    ["jacky ding", "https://www.flickr.com/photos/jackyding/8009119323"],
    ["SuSanA Secretariat", "https://www.flickr.com/photos/gtzecosan/6897506567"],
  ],
};
