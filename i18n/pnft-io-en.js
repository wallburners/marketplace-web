const app = {
  menu: [],
  homeUrl: "/",
  modalSellBurn: {
    description:
      "<p>You set price in ETH without the gas fees. Once you put your NFT on sale any offer matching your price will be accepted.</p><p>Personal NFT will take a 5% transaction fee that will be split with the Artist. You will thus only receive 95% of the sales price on your wallet.</p>",
  },
  profileBurnTable: {
    noBurns: "You do not have any NFT",
    noBurnsButton: "Buy a NFT",
    myBurns: "My NFTs",
    myBurnsOnSale: "My NFTs on sale",
  },
  modalBuyBurn: {
    titleLogin: "Connect to Personal NFT",
  },
  seo: {
    artwork: {
      title: (artwork, artist) => `Personal NFT - ${artwork}${artist ? ' by' : ''} ${artist}`,
      description: (artwork, artist, creationDate, gpsCoordinates) =>
        `This Personal NFT of ${artwork} by ${artist} (location: ${gpsCoordinates}) was created on ${creationDate} and is available for sale on Personal NFT only. Buy it now !`,
    },
    artist: {
      title: artist => `Personal NFT - ${artist}'s artworks`,
      description: artist =>
        `Discover all Personal NFT by ${artist} available for sale. Buy one now !`,
    },
    collector: {
      title: collector => `Personal NFT - ${collector}'s personal NFTs`,
      description: collector =>
        `Discover all the Personal NFTs bought by ${collector} on Personal NFT. Buy one now !`,
    },
    curator: {
      title: curator => `Personal NFT - NFTs presented by ${curator}`,
      description: curator =>
        `Discover all the Personal NFTs presented by ${curator} and available only at Personal NFTs. Buy one now !`,
    },
    edition: {
      title: (artwork, rarenessCommaSeparated) =>
        `Personal NFT - NFTs ${artwork} - ${rarenessCommaSeparated}`,
      description: (artwork, rarenessCommaSeparated, artist) =>
        `The ${rarenessCommaSeparated} NFTs of ${artwork} by ${artist} are for sale exclusively at Personal NFT. Buy one now !`,
    },
    tag: {
      title: tagname => `Personal NFT - NFTs ${tagname}`,
      description: tagname =>
        `${tagname} - NFTs for sale exclusively at Personal NFT. Buy one now !`,
    },
  },
};

export default app;
