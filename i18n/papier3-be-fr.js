const app = {
  firstBuy: "Acheter",
  homeUrl: "https://papier3.be/",
  cgv: "https://papier3.be/conditions-dutilisation/",
  iOSAppURL: "https://apps.apple.com/us/app/liseuse-papier3/id6752354128",
  androidAppURL: "https://play.google.com/store/apps/details?id=be.papier3.view&hl=fr",
  burnsList: "Livre(s)",
  burnCount: c => "livre" + (c > 1 ? "s" : ""),
  mine: "À moi",
  burningIn: {
    description: `<p>Ces livres ne sont pas encore en vente.  Les prix, les quantités et les contenus exclusifs seront affichés lors du drop.</p>
      <p>Obtenez un accès prioritaire en whitelist en nous contactant.</p>`,
  },
  menu: [
    { url: "/me", label: "MON COMPTE", ifConnected: true },
    { url: "https://papier3.be/", label: "ACCUEIL" },
    { url: "https://papier3.be/librairie", label: "LIBRAIRIE" },
    { url: "https://papier3.be/a-propos/", label: "A PROPOS" },
    { url: "https://papier3.be/contact/", label: "CONTACT" },
  ],
  modalSellBurn: {
    title: "Vendre un livre",
    description:
      "<p>Le prix saisi n'inclut pas les gas fees qui seront à la charge de l'acheteur.</p><p>Toute offre correspondant au prix de vente sera immédiatment acceptée.</p><p>Papier3.0 prend une comission de 5% dont une partie revient à l'auteur. Ainsi vous ne recevrez que 95% du montant indiqué ici.</p>",
  },
  modalTransferBurn: {
    step1: "Télécharger l’application Papier3.0 sur l'",
    ifAppInstalled: "Nécessite l'application Papier3.0",
    appNotInstalled: "L'application Papier3.0 n'est pas installée. Merci de l'installer sur l'",
  },
  modalStopSellBurn: {
    title: "Souhaitez vous retirer votre livre de la vente ? ",
    description:
      "Votre livre sera retiré de la vente dès que vous aurez confirmé. Vous pourrez le remettre en vente à tout moment.",
  },
  modalBuyBurn: {
    success: "Le livre a bien été acheté !",
    secondarySaleNotFiat: "Ce livre ne peut être acheté qu'en POL. Merci de connecter votre wallet.",
    titleLogin: "Se connecter à Papier3.0",
    note1: "Si vous vous connectez avec un wallet, votre achat se fera en POL. Votre livre sera minté sur la chaine Polygon.",
    note2: "Si vous n'avez pas de wallet, votre achat se fera en Euros. Votre livre sera conservé en toute sécurité dans votre compte et vous pourrez le minter plus tard quand vous le souhaitez.",
  },
  modalMint: {
    title: "Mint de votre livre",
  },
  modalShare: {
    emailSubject: artwork => `Papier3.0 - ${artwork.name}`,
    emailBody: work => `Bonjour,

J'ai trouvé ce livre de ${work.artists[0].name} sur Papier3.0 (https://papier3.be/work/${work.id}) et me suis dit que ça pourrait t'intéresser.

A bientôt,`,
  },
  createCollector: {
    noWalletText: "<p>Votre compte vous permet de gérer vos livres sans Wallet.</p><p>Important:<ul><li>Vous pourrez associer votre Wallet à votre compte à tout moment si vous souhaitez faire de vos livres des NFTs.</li><li><strong>Uniquement les adresses mail valides sont elligibles aux whitelists.</strong> Vous allez bientôt recevoir un mail contenant un lien vous permettant de valider votre adresse mail.</li></ul></p>",
  },
  profileBurnTable: {
    preamble: {
      afterIcon: " et scannez le QRcode avec l'application Papier3.0 disponible ",
    },
    noBurns: "Vous ne possédez aucun livre pour le moment",
    noBurnsButton: "Acheter un livre",
    noBurnsURL: "https://papier3.be/librairie",
    myBurns: "Mes livres",
    myBurnsOnSale: "Mes livres en vente",
  },
  cgu: {
    text2: "conditions de vente de Papier3.0",
  },
  seo: {
    artwork: {
      title: (artwork, artist) => `Papier3.0 - livres numériques - ${artwork}${artist ? ' de' : ''} ${artist}`,
      description: (artwork, artist, creationDate, gpsCoordinates) =>
        `Ce livre numérique "${artwork}" de ${artist} est disponible à la vente uniquement sur Papier3.0. Achetez le maintenant !`,
    },
    artist: {
      title: artist => `Papier3.0 - livres numériques de ${artist}`,
      description: artist =>
        `Retrouvez tous les livres numériques de ${artist} disponibles à la vente uniquement sur Papier3.0. Achetez-en un maintenant !`,
    },
    collector: {
      title: collector => `Papier3.0 - livres numériques de ${collector}`,
      description: collector =>
        `Retrouvez tous les livres numériques achetés par ${collector} sur Papier3.0. Achetez-en un maintenant !`,
    },
    curator: {
      title: curator => `Papier3.0 - livres numériques présentés par ${curator}`,
      description: curator =>
        `Retrouvez tous les livres numériques présentés par ${curator} et disponibles uniquement sur Papier3.0. Achetez-en un maintenant !`,
    },
    edition: {
      title: (artwork, rarenessCommaSeparated) =>
        `Papier3.0 - livres numériques ${artwork} - ${rarenessCommaSeparated}`,
      description: (artwork, rarenessCommaSeparated, artist) =>
        `Les livres numériques "${artwork}" de ${artist} en éditions ${rarenessCommaSeparated} sont à la vente exclusivement sur Papier3.0. Achetez-en un maintenant !`,
    },
    tag: {
      title: tagname => `Papier3.0 - livres numériques ${tagname}`,
      description: tagname =>
        `${tagname} - des livres numériques à la vente exclusivement sur Papier3.0. Achetez-en un maintenant !`,
    },
  },
};

export default app;
