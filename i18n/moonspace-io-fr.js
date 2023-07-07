const app = {
  cgv: "https://www.moonspace.io/terms-of-sales",
  iOSAppURL: "https://apps.apple.com/app/id6450519395?l=fr",
  androidAppURL: "https://play.google.com/store/apps/details?id=io.moonspace.view&hl=fr",
  menu: [
    { url: "https://www.moonspace.io/", label: "Home" },
    { url: "https://www.moonspace.io/solution/", label: "Solution" },
    { url: "https://www.moonspace.io/contact-us/", label: "Contactez-nous" },
  ],
  homeUrl: "https://www.moonspace.io",
  message: {
    noMetaMask: "Vous devez installer Metamask pour utiliser Moonspace",
  },
  modalSellBurn: {
    description:
      "<p>Le prix saisi n'inclut pas les gas fees qui seront à la charge de l'acheteur.</p><p>Toute offre correspondant au prix de vente sera immédiatment acceptée.</p><p>Moonspace prend une transaction de 5% dont une partie revient à l'artiste original. Ainsi vous ne recevrez que 95% du montant indiqué ici.</p>",
  },
  modalTransferBurn: {
    step1: "Télécharger l’application Moonspace sur l'",
    ifAppInstalled: "Nécessite l'application Moonspace",
    appNotInstalled: "L'application Moonspace n'est pas installée. Merci de l'installer sur l'",
  },
  modalBuyBurn: {
    titleLogin: "Se connecter à Moonspace",
  },
  modalShare: {
    emailSubject: artwork => `Moonspace - ${artwork.name}`,
    emailBody: work => `Bonjour,

J'ai trouvé cette oeuvre de ${work.artists[0].name} sur Moonspace (https://moonspace.io/work/${work.id}) et me suis dit que ça pourrait t'intéresser.

A bientôt,`,
  },
  profileBurnTable: {
    preamble: {
      afterIcon: " et scannez le QRcode avec l'application Moonspace disponible ",
    },
  },
  cgu: {
    text2: "conditions de vente de Moonspace",
  },
  seo: {
    artwork: {
      title: (artwork, artist) => `Moonspace - NFTs - ${artwork}${artist ? ' de' : ''} ${artist}`,
      description: (artwork, artist, creationDate, gpsCoordinates) =>
        `Ce NFT officiel de ${artwork} par ${artist} créé en ${creationDate} est disponible à la vente uniquement sur Moonspace. Achetez le maintenant !`,
    },
    artist: {
      title: artist => `Moonspace - NFTs - oeuvres de ${artist}`,
      description: artist =>
        `Retrouvez tous les NFTs officiels de ${artist} disponibles à la vente uniquement sur Moonspace. Achetez-en un maintenant !`,
    },
    collector: {
      title: collector => `Moonspace - NFTs officiels de ${collector}`,
      description: collector =>
        `Retrouvez tous les NFTs officiels achetés par ${collector} sur Moonspace. Achetez-en un maintenant !`,
    },
    curator: {
      title: curator => `Moonspace - NFTs officiels présentés par ${curator}`,
      description: curator =>
        `Retrouvez tous les NFTs officiels présentés par ${curator} et disponibles uniquement sur Moonspace. Achetez-en un maintenant !`,
    },
    edition: {
      title: (artwork, rarenessCommaSeparated) =>
        `Moonspace - NFTs officiels ${artwork} - ${rarenessCommaSeparated}`,
      description: (artwork, rarenessCommaSeparated, artist) =>
        `Les NFTs ${rarenessCommaSeparated} de ${artwork} par ${artist} sont à la vente exclusivement sur Moonspace. Achetez-en un maintenant !`,
    },
    tag: {
      title: tagname => `Moonspace - NFTs officiels - ${tagname}`,
      description: tagname =>
        `${tagname} - des NFT officiels à la vente exclusivement sur Moonspace. Achetez-en un maintenant !`,
    },
  },
};

export default app;
