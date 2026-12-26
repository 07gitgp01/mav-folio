// TOUT LE CONTENU DU SITE EST ICI.
// Écrire entre les guillemets. Un champ laissé vide ("") s'affiche en gris souligné sur le site.
// Photos : les déposer dans le dossier "images", puis écrire par exemple "images/villa.jpg".
const CONTENU = {
  nom: "",
  metier: "Ingénieur BTP et entrepreneur",
  accroche: "Le bâtiment est son métier d'origine. Il y a ajouté d'autres activités.",
  presentation: "",
  portrait: "images/ferraillage.jpg",
  langues: "",
  valeurs: "",

  // Photos du diaporama d'accueil.
  accueil: ["images/grue.jpg", "images/coffrage.jpg", "images/bord-de-mer.jpg"],

  // Mettre un nombre, par exemple nombre: 12. Il défilera de 0 à 12.
  chiffres: [
    { nombre: "", texte: "années d'expérience" },
    { nombre: "", texte: "chantiers livrés" },
    { nombre: "", texte: "personnes dans l'équipe" },
    { nombre: "", texte: "entreprises" },
  ],

  // SES DOMAINES : un onglet par domaine. En ajouter, en retirer ou les renommer librement.
  // Les domaines et services ci-dessous sont des propositions. Une fois un domaine corrigé,
  // passer valide à true : il ne sera plus affiché en gris souligné.
  domaines: [
    { titre: "Ingénierie BTP", valide: true, servicesValides: false, photo: "images/coffrage.jpg", texte: "", entreprise: "", clients: "",
      services: ["Études, plans et devis", "Gros œuvre et second œuvre", "Suivi et contrôle de chantier", "Rénovation et réhabilitation", "Routes et réseaux"] },
    { titre: "Immobilier", valide: false, photo: "images/immobilier.jpg", texte: "", entreprise: "", clients: "",
      services: ["Promotion de logements", "Vente de terrains et de villas", "Location et gestion", "Recherche de biens"] },
    { titre: "Matériaux", valide: false, photo: "images/materiaux.jpg", texte: "", entreprise: "", clients: "",
      services: ["Ciment, fer et agrégats", "Carrelage et finitions", "Import et vente en gros", "Livraison sur chantier"] },
    { titre: "Transport", valide: false, photo: "images/transport.jpg", texte: "", entreprise: "", clients: "",
      services: ["Transport de marchandises", "Location de camions et d'engins", "Conteneurs et transit", "Entreposage"] },
    { titre: "Agriculture", valide: false, photo: "images/agriculture.jpg", texte: "", entreprise: "", clients: "",
      services: ["Exploitation agricole", "Location de matériel", "Achat et vente de récoltes", "Aménagement de terrains"] },
    { titre: "Énergie solaire", valide: false, photo: "images/solaire.jpg", texte: "", entreprise: "", clients: "",
      services: ["Étude des besoins", "Fourniture de panneaux", "Installation", "Entretien"] },
  ],

  // Ses entreprises et participations.
  entreprises: [
    { nom: "", domaine: "", role: "", siege: "", creation: "" },
    { nom: "", domaine: "", role: "", siege: "", creation: "" },
    { nom: "", domaine: "", role: "", siege: "", creation: "" },
  ],
  partenaires: [],

  // Demande guidée : le visiteur choisit un sujet, l'aide lui dit quoi écrire (textes à valider).
  affaires: [
    { titre: "Confier un projet", aide: "Le lieu, le type de travaux et la date souhaitée." },
    { titre: "Investir ou s'associer", aide: "Le projet, le montant recherché et le rôle de chacun." },
    { titre: "Fournir ou sous-traiter", aide: "Vos produits ou références, vos prix et vos délais." },
    { titre: "Acheter ou louer", aide: "Le bien ou le matériel, le lieu et la durée." },
  ],

  // Un clic sur une réalisation ouvre sa fiche. photos : la première sert d'image de carte.
  // Le filtre se crée tout seul à partir des domaines écrits ici.
  // exemple: true affiche la mention "photo d'exemple". La retirer avec ses vraies photos.
  realisations: [
    { titre: "", domaine: "BTP", lieu: "", annee: "", client: "", role: "", duree: "", surface: "", texte: "", photos: ["images/facade.jpg", "images/coffrage.jpg"], exemple: true },
    { titre: "", domaine: "BTP", lieu: "", annee: "", client: "", role: "", duree: "", surface: "", texte: "", photos: ["images/fondation.jpg", "images/dalle.jpg", "images/ferraillage-dalle.jpg"], exemple: true },
    { titre: "", domaine: "BTP", lieu: "", annee: "", client: "", role: "", duree: "", surface: "", texte: "", photos: ["images/route.jpg", "images/pont.jpg"], exemple: true },
    { titre: "", domaine: "Immobilier", lieu: "", annee: "", client: "", role: "", duree: "", surface: "", texte: "", photos: ["images/immobilier.jpg"], exemple: true },
    { titre: "", domaine: "Agriculture", lieu: "", annee: "", client: "", role: "", duree: "", surface: "", texte: "", photos: ["images/agriculture.jpg"], exemple: true },
    { titre: "", domaine: "Énergie solaire", lieu: "", annee: "", client: "", role: "", duree: "", surface: "", texte: "", photos: ["images/solaire.jpg"], exemple: true },
  ],

  parcours: [
    { annee: "", titre: "", aide: "Diplôme d'ingénieur" },
    { annee: "", titre: "", aide: "Premier chantier" },
    { annee: "", titre: "", aide: "Création de l'entreprise" },
    { annee: "", titre: "", aide: "Autres activités" },
  ],

  // Avec un numéro WhatsApp (indicatif compris) ou un e-mail, la demande guidée part directement.
  contact: { telephone: "", whatsapp: "", email: "", adresse: "", horaires: "", linkedin: "" },

  // Auteurs des photos d'exemple (licence CC BY 2.0, mention obligatoire). Retirer la ligne avec la photo.
  credits: [
    ["veggiefrog", "https://www.flickr.com/photos/veggiefrog/2343917330"],
    ["Talbot Troy", "https://www.flickr.com/photos/rustydarbonne/898023417"],
    ["John Greenfield", "https://www.flickr.com/photos/24858199@N00/19992485898"],
    ["U.S. Army Corps of Engineers Europe District", "https://www.flickr.com/photos/europedistrict/10134597236"],
    ["EIT+ Wroclaw", "https://www.flickr.com/photos/eit_wroclaw/10324732576"],
    ["@wreckandsalvage Salvage", "https://www.flickr.com/photos/wreck/3614289554"],
    ["NAVFAC", "https://www.flickr.com/photos/navfac/11699771984"],
    ["evan p. cordes", "https://www.flickr.com/photos/pheezy/55705382"],
    ["adonis1985", "https://www.flickr.com/photos/15776203@N08/4711648060"],
    ["Angus", "https://www.flickr.com/photos/52381548@N00/246414915"],
    ["Yuvakaew Chakrabandhu", "https://www.flickr.com/photos/26384931@N00/118120612"],
    ["Auburn Alumni Association", "https://www.flickr.com/photos/auburnalumniassociation/7875214118"],
    ["jacky ding", "https://www.flickr.com/photos/jackyding/8009119323"],
    ["DFID", "https://www.flickr.com/photos/dfid/10692696565"],
    ["Magharebia", "https://www.flickr.com/photos/magharebia/5263617050"],
  ],
};
