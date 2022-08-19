const app = {
  artworks: "oeuvre(s)",
  gettingStarted: "",
  login: "Se connecter",
  logout: "Se déconnecter",
  gallery: "Gallerie",
  share: "Partager",
  // Work page
  editions: c => c + " Edition" + (c > 1 ? "s" : ""),
  // List page
  editionCount: c => c + " édition" + (c > 1 ? "s" : ""),
  buy: "Acheter",
  outOf: "parmi",
  unrevealed: {
    buy: "Acheter au sort",
  },
  editionBuy: "Voir tout le contenu - Acheter",
  transfer: "Transférer",
  sell: "Vendre",
  burnAvailable: c => "disponible" + (c > 1 ? "s" : ""),
  burnNotAvailable: "Indisponible",
  burnsList: "Burn(s)",
  burnCount: c => "burn" + (c > 1 ? "s" : ""),
  backToWork: "Retourner à l'oeuvre",
  seeBurnsList: "Voir tout le contenu",
  whitelistPrice: "Prix whitelist",
  mine: "Mine",
  onSale: "EN VENTE",
  rare: "Rare",
  ultrarare: "Hyper-rare",
  unique: "Unique",
  exclusiveContent: "Contenus exclusifs",
  see: "Voir",
  actions: "Actions",
  total: "Total",
  burningIn: {
    text: "drop dans",
    days: "jours",
    hours: "heures",
    minutes: "minutes",
    description: `<p>Ces Burns ne sont pas encore en vente.  Les prix, les quantités et les contenus exclusifs seront affichés lors du drop.</p>
      <p>Obtenez un accès prioritaire en whitelist sur notre
      <a href=' https://discord.gg/wallburners'>Discord</a>.</p>`,
    emailSaved: "Votre mail a bien été enregistré. Merci",
    badEmail: "Votre mail semble incorrect.",
    warn: "m'avertir",
  },
  whitelisted: "en whitelist",
  menu: [
    { url: "/collections_fr/", label: "collections" },
    { url: "/backtothestreet_fr/", label: "give back to the street" },
    { url: "/burnparis22_fr/", label: "#burnparis22" },
    { url: "/team_fr/", label: "equipe et roadmap" },
    { url: "/about_fr/", label: "A propos" },
    { url: "/contact_fr/", label: "contactez-nous" },
  ],
  homeUrl: "/",
  message: {
    noMetaMask: "Vous devez installer Metamask pour utiliser Wallburners",
    formEthInput: "La saisie doit être numérique, séparée par des points",
    formEmailInput: "L'adresse saisie n'est pas valide",
  },
  modalEditProfile: {
    title: "Editer le profil",
    informationSaved: "Votre profil a bien été mis à jour",
  },
  modalSellBurn: {
    title: "Vendre un burn",
    amountLabel: "Saisir le montant de la vente",
    description:
      "<p>Le prix saisi n'inclut pas les gas fees qui seront à la charge de l'acheteur.</p><p>Toute offre correspondant au prix de vente sera immédiatment acceptée.</p><p>Wall Burners prend une transaction de 5% dont une partie revient à l'artiste original. Ainsi vous ne recevrez que 95% du montant indiqué ici.</p>",
  },
  modalTransferBurn: {
    title: "Transférer sur un device",
    step: "Etape",
    step1: "Télécharger l’application Wall Burners sur l'Apple Store",
    step2: "Ouvrir le scanner de QR code sur votre application",
    step3: "Scanner le QR code ci-dessous",
    error: "Une erreur est survenue, veuillez réitérer la procédure de transfer.",
    ifAppInstalled: "Nécessite l'application Wall Burners",
    transferOnThisDevice: "Transférer sur ce device",
    ifAppNotInstalled: "Transférer sur un autre device",
    appNotInstalled: "L'application Wall Burners n'est pas installée. Merci de l'installer.",
  },
  modalStopSellBurn: {
    title: "Souhaitez vous Retirer votre burn de la vente ? ",
    description:
      "Votre burn sera retiré de la vente dès que vous aurez confirmé. Vous pourrez le remettre en vente à tout moment.",
  },
  modalPrintBurn: {
    title: "Impression",
    formatTitle: "Dimensions de l'impression",
    addressTitle: "Adresse de livraison",
    commentTitle: "Commentaire",
    commentPlaceholder: "Saisissez votre commentaire",
    summary: "Résumé commande",
    buttonCancel: "Modifier",
    buttonOrder: "Valider les informations",
    buttonConfirm: "Confirmer l'impression",
    success: "L'impression a bien été commandée !",
    orderStatus: "Statut de l'impression",
  },
  modalBuyBurn: {
    title: "Compléter l'achat",
    confirm: "Confirmer l'achat",
    createAccountAndConfirm: "Créer un compte et confirmer l'achat",
    error: "Une erreur est survenue : ",
    errors: {
      "-32000": "Vous n'avez pas assez de fonds sur votre portefeuille pour effectuer la transaction (prix + gas)",
    },
    success: "Le burn a bien été acheté !",
  },
  transactionStatus: {
    pending: "En attente de MetaMask",
    running: "En attente de validation par la blockchain, veuillez ne pas fermer la fenêtre ...",
    confirm: value => `Confirmation de la transaction : ${value} noeuds`,
    receipt: "La transaction a bien été acceptée.",
  },
  modalShare: {
    title: "Partager",
    emailSubject: artwork => `Wall Burners - own the street - ${artwork.name}`,
    emailBody: work => `Bonjour,

J'ai trouvé cette oeuvre de ${work.artists[0].name} sur Wall Burners (https://wallburners.art/work/${work.id}) et me suis dit que ça pourrait t'intéresser.

A bientôt,`,
  },
  button: {
    editProfile: "Editer le profil",
    cancel: "Annuler",
    close: "Fermer",
    validate: "Valider",
    confirm: "Confirmer",
    confirmSell: "Confirmer la mise en vente",
  },
  profileBurnTable: {
    noBurns: "Vous ne possédez aucun burn pour le moment",
    noBurnsButton: "Acheter un burn",
    myBurns: "Mes burns",
    myBurnsOnSale: "Mes burns en vente",
    artwork: "Oeuvre",
    artist: "Artiste",
    purchasePrice: "Prix d'achat",
    salePrice: "Prix de vente",
    device: "Device associé",
    visibility: "Visibilité du propriétaire",
    dateSale: "Date de mise en vente",
    modifyPrice: "Modifier le prix",
    stopSale: "Retirer de la vente",
  },
  explorer: {
    switchMap: "Carte",
    switchList: "Liste",
    selectByNew: "Nouveau",
    selectByArtistNameAsc: "Nom d'artiste A 🠢 Z",
    selectByArtistNameDesc: "Nom d'artiste Z 🠢 A",
    selectByPriceAsc: "Prix croissant",
    selectByPriceDesc: "Prix décroissant",
    selectByDateAsc: "Plus ancien en 1er",
    selectByDateDesc: "Plus récent en 1er",
    artist: "Artiste",
    collector: "Collectionneur",
    curator: "Gallerie",
  },
  userInformations: "Vos coordonnées",
  profilePicture: "Photo de profil",
  firstname: "Prénom",
  lastname: "Nom",
  email: "Email",
  description: "Description",
  socials: "Réseaux sociaux",
  cgu: {
    text1: "En cochant cette case, j’accepte les ",
    text2: "conditions de vente de Wallburners",
  },
  copy: "Copier",
  copied: "Copié",
  notForSale: "Locked",
  seeMore: "Voir plus ▼",
  seeLess: "Voir moins ▲",
  seo: {
    artwork: {
      title: (artwork, artist) => `Wall Burners - NFTs street-art - ${artwork} de ${artist}`,
      description: (artwork, artist, creationDate, gpsCoordinates) =>
        `Ce burn (NFT street-art officiel) de ${artwork} by ${artist} créé le ${creationDate} (localisation: ${gpsCoordinates}) est disponible à la vente uniquement sur Wall Burners. Achetez le maintenant !`,
    },
    artist: {
      title: artist => `Wall Burners - NFTs street-art - oeuvres de ${artist}`,
      description: artist =>
        `Retrouvez tous les burns (NFTs street-art officiels) de ${artist} disponibles à la vente uniquement sur Wall Burners. Achetez-en un maintenant !`,
    },
    collector: {
      title: collector => `Wall Burners - NFTs street-art - burns de ${collector}`,
      description: collector =>
        `Retrouvez tous les burns (NFTs street-art officiels) achetés par ${collector} sur Wall Burners. Achetez-en un maintenant !`,
    },
    curator: {
      title: curator => `Wall Burners - NFTs street-art - burns présentés par ${curator}`,
      description: curator =>
        `Retrouvez tous les burns (NFTs street-art officiels) présentés par ${curator} et disponibles uniquement sur Wall Burners. Achetez-en un maintenant !`,
    },
    edition: {
      title: (artwork, rarenessCommaSeparated) =>
        `Wall Burners - NFTs street-art - burns ${artwork} - ${rarenessCommaSeparated}`,
      description: (artwork, rarenessCommaSeparated, artist) =>
        `Les burns ${rarenessCommaSeparated} de ${artwork} by ${artist} sont à la vente exclusivement sur Wall Burners. Achetez-en un maintenant !`,
    },
    tag: {
      title: tagname => `Wall Burners - NFTs street-art - ${tagname} - burns`,
      description: tagname =>
        `${tagname} - des burns (NFT street-art officiels) à la vente exclusivement sur Wall Burners. Achetez-en un maintenant !`,
    },
  },
  fileIsNotAnImage: "Le fichier choisi n'est pas une image",
  print: "Imprimer",
  printStatus: "Commande d'impression",
  address: "Adresse",
  postalCode: "Code postal",
  city: "Ville",
  country: "Pays",
  phone: "Téléphone",
};

export default app;
