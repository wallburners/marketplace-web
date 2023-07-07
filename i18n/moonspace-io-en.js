const app = {
  cgv: "https://www.moonspace.io/terms-of-sales",
  iOSAppURL: "https://apps.apple.com/app/id6450519395?l=en",
  androidAppURL: "https://play.google.com/store/apps/details?id=io.moonspace.view",
  menu: [
    { url: "https://www.moonspace.io/", label: "Home" },
    { url: "https://www.moonspace.io/solution/", label: "Solution" },
    { url: "https://www.moonspace.io/contact-us/", label: "Contact us" },
  ],
  homeUrl: "https://www.moonspace.io",
  message: {
    noMetaMask: "You must install Metamask to use Moonspace",
  },
  modalSellBurn: {
    description:
      "<p>You set price in ETH without the gas fees. Once you put your NFT on sale any offer matching your price will be accepted.</p><p>Moonspace will take a 5% transaction fee that will be split with the Artist. You will thus only receive 95% of the sales price on your wallet.</p>",
  },
  modalTransferBurn: {
    step1: "Download the Moonspace application on the ",
    ifAppInstalled: "Requires Moonspace Reader application",
    appNotInstalled: "The Moonspace appllication is not installed. You can install it from the ",
  },
  modalBuyBurn: {
    titleLogin: "Connect to Moonspace",
  },
  modalShare: {
    emailSubject: artwork => `Moonspace - ${artwork.name}`,
    emailBody: work => `Hello,

I ran into this artwork by ${work.artists[0].name} at Moonspace (https://mp.moonspace.io/work/${work.id}) and thought you might be interested.

Cheers,`,
  },
  profileBurnTable: {
    preamble: {
      afterIcon: "menu and scan the QRcode with the Moonspace application available ",
    },
    noBurnsURL: "https://moonspace.io",
  },
  cgu: {
    text2: "Moonspace terms and conditions",
  },
  seo: {
    artwork: {
      title: (artwork, artist) => `Moonspace - NFTs - ${artwork}${artist ? ' by' : ''} ${artist}`,
      description: (artwork, artist, creationDate, gpsCoordinates) =>
        `This official NFT of ${artwork} by ${artist} was created on ${creationDate} and is available for sale on Moonspace only. Buy it now !`,
    },
    artist: {
      title: artist => `Moonspace - NFTs - ${artist}'s artworks`,
      description: artist =>
        `Discover all NFTs by ${artist} available for sale only at Moonspace. Buy one now !`,
    },
    collector: {
      title: collector => `Moonspace - NFTs - ${collector}'s collectibles`,
      description: collector =>
        `Discover all NFT collectibles bought by ${collector} on Moonspace. Buy one now !`,
    },
    curator: {
      title: curator => `Moonspace - NFTs presented by ${curator}`,
      description: curator =>
        `Discover all the NFTs presented by ${curator} and available only at Moonspace. Buy one now !`,
    },
    edition: {
      title: (artwork, rarenessCommaSeparated) =>
        `Moonspace - NFTs ${artwork} - ${rarenessCommaSeparated}`,
      description: (artwork, rarenessCommaSeparated, artist) =>
        `The ${rarenessCommaSeparated} NFTs of ${artwork} by ${artist} are for sale exclusively at Moonspace. Buy one now !`,
    },
    tag: {
      title: tagname => `Moonspace - NFTs ${tagname}`,
      description: tagname =>
        `${tagname} - NFTs for sale exclusively at Moonspace. Buy one now !`,
    },
  },
};

export default app;
