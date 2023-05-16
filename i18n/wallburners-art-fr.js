const app = {
  cgv: "https://wallburners.art/cgu_fr",
  iOSAppURL: "https://apps.apple.com/fr/app/wall-burners-reader/id1606913976?l=fr",
  androidAppURL: "https://play.google.com/store/apps/details?id=art.wallburners.view&hl=fr",
  burnsList: "Burn(s)",
  burnCount: c => "burn" + (c > 1 ? "s" : ""),
  burningIn: {
    description: `<p>Ces Burns ne sont pas encore en vente.  Les prix, les quantités et les contenus exclusifs seront affichés lors du drop.</p>
      <p>Obtenez un accès prioritaire en whitelist sur notre
      <a href='https://discord.gg/wallburners'>Discord</a>.</p>`,
  },
  menu: [
    { url: "/about_fr/", label: "A propos" },
    { url: "/team_fr/", label: "L'equipe" },
    { url: "/backtothestreet_fr/", label: "back to the street" },
    { url: "/contact_fr/", label: "contactez-nous" },
  ],
  message: {
    noMetaMask: "Vous devez installer Metamask pour utiliser Wallburners",
  },
  modalSellBurn: {
    title: "Vendre un burn",
    description:
      "<p>Le prix saisi n'inclut pas les gas fees qui seront à la charge de l'acheteur.</p><p>Toute offre correspondant au prix de vente sera immédiatment acceptée.</p><p>Wall Burners prend une transaction de 5% dont une partie revient à l'artiste original. Ainsi vous ne recevrez que 95% du montant indiqué ici.</p>",
  },
  modalTransferBurn: {
    step1: "Télécharger l’application Wall Burners sur l'",
    ifAppInstalled: "Nécessite l'application Wall Burners",
    appNotInstalled: "L'application Wall Burners n'est pas installée. Merci de l'installer sur l'",
  },
  modalStopSellBurn: {
    title: "Souhaitez vous retirer votre burn de la vente ? ",
    description:
      "Votre burn sera retiré de la vente dès que vous aurez confirmé. Vous pourrez le remettre en vente à tout moment.",
  },
  modalBuyBurn: {
    success: "Le burn a bien été acheté !",
    secondarySaleNotFiat: "Ce burn ne peut être acheté qu'en ETH. Merci de connecter votre wallet.",
    titleLogin: "Se connecter à Wallburners",
    note1: "Si vous vous connectez avec Metamask, votre achat se fera en ETH. Votre burn sera minté sur la chaine Ethereum.",
    note2: "Si vous n'avez pas de wallet Metamask, votre achat se fera en Euros. Votre burn sera conservé en toute sécurité dans votre compte et vous pourrez le minter plus tard quand vous le souhaitez.",
  },
  modalMint: {
    title: "Mint de votre burn",
  },
  modalShare: {
    emailSubject: artwork => `Wall Burners - own the street - ${artwork.name}`,
    emailBody: work => `Bonjour,

J'ai trouvé cette oeuvre de ${work.artists[0].name} sur Wall Burners (https://wallburners.art/work/${work.id}) et me suis dit que ça pourrait t'intéresser.

A bientôt,`,
  },
  createCollector: {
    noWalletText: "<p>Votre compte vous permet de gérer vos burns sans Wallet.</p><p>Important:<ul><li>Vous pourrez associer votre Wallet à votre compte à tout moment si vous souhaitez faire de vos burns des NFTs.</li><li><strong>Uniquement les adresses mail valides sont elligibles aux whitelists.</strong> Vous allez bientôt recevoir un mail contenant un lien vous permettant de valider votre adresse mail.</li></ul></p>",
  },
  profileBurnTable: {
    preamble: {
      afterIcon: " et scannez le QRcode avec l'application Wall Burners disponible ",
    },
    noBurns: "Vous ne possédez aucun burn pour le moment",
    noBurnsButton: "Acheter un burn",
    myBurns: "Mes burns",
    myBurnsOnSale: "Mes burns en vente",
  },
  cgu: {
    text2: "conditions de vente de Wallburners",
  },
  seo: {
    artwork: {
      title: (artwork, artist) => `Wall Burners - NFTs street-art - ${artwork}${artist ? ' de' : ''} ${artist}`,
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
};

export default app;
