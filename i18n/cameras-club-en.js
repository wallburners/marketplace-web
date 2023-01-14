const app = {
  artworks: "artwork(s)",
  theArtworks: "Artworks",
  // Work page
  editions: c => c + " Edition" + (c > 1 ? "s" : ""),
  // List page
  editionCount: c => c + " edition" + (c > 1 ? "s" : ""),
  buy: "Buy",
  mint: "Mint",
  outOf: "out of",
  unrevealed: {
    buy: "Draw",
    allSold: d => `All burns sold. Reveal on ${d}`,
  },
  burnsList: "Burn(s)",
  burnCount: c => "burn" + (c > 1 ? "s" : ""),
  backToWork: "Back to work",
  burningIn: {
    description: `<p>Burns in this collection are not yet on sale.
      Quantities, exclusive content & prices will be announced at the drop.</p>
      <p>Get early
      whitelist access on our
      <a href='https://discord.gg/wallburners'>Discord</a> channel.</p>`,
  },
  menu: [
    { url: "/about_en/", label: "About" },
    { url: "/team_en/", label: "the team" },
    { url: "/contact_en/", label: "contact" },
  ],
  homeUrl: "/home_en",
  message: {
    noMetaMask: "You must install Metamask to access 99 Cameras Club",
  },
  modalSellBurn: {
    title: "Sell a burn",
    amountLabel: "Set a sell price",
    description:
      "<p>You set price in ETH without the gas fees. Once you put your Burn on sale any offer matching your price will be accepted.</p><p>Wall Burners will take a 5% transaction fee that will be split with the Artist. You will thus only receive 95% of the sales price on your wallet.</p>",
  },
  modalTransferBurn: {
    step: "Step",
    step1: "Download the 99 Cameras Club application on the Apple Store",
    step2: "Open the QR code scanner in the application",
    step3: "Scan this QR code",
    ifAppInstalled: "Requires 99 Cameras Club Reader application",
    appNotInstalled: "Application 99 Cameras Club not installed. Please install.",
  },
  modalStopSellBurn: {
    title: "Do you wish to stop your burn sale ?",
    description:
      "As soon as you confirm, your burn will stop being available for sale. You can put it back on sale whenever you want.",
  },
  modalBuyBurn: {
    success: "You successfully bought the burn. Congratulations !",
    secondarySaleNotFiat: "This burn can only be bought in ETH. Please connect a wallet.",
  },
  modalMint: {
    title: "Mint your burn",
    success: "You successfully minted the burn. Congratulations !",
  },
  modalShare: {
    emailSubject: artwork => `Wall Burners - own the street - ${artwork.name}`,
    emailBody: work => `Hello,

I ran into this artwork by ${work.artists[0].name} at Wall Burners (https://wallburners.art/work/${work.id}) and thought you might be interested.

Cheers,`,
  },
  profileBurnTable: {
    noBurns: "You do not have any burn",
    noBurnsButton: "Buy a burn",
    myBurns: "My burns",
    myBurnsOnSale: "My burns on sale",
    artwork: "Artwork",
    artist: "Artist",
  },
  explorer: {
    selectByArtistNameAsc: "Artist A 🠢 Z",
    selectByArtistNameDesc: "Artist Z 🠢 A",
    artist: "Artist",
    collector: "Collector",
    curator: "Gallery",
  },
  cgu: {
    text1: "By clicking this box, I accept the ",
    text2: "99 Cameras Club terms and conditions",
  },
  loginForm: {
    title: "Connect to 99 Cameras Club",
    note1: "If you connect/sign-up via Metamask, your purchase will be in ETH. Your burn will be minted on the Ethereum chain.",
    note2: "If you do not have a Metamask wallet, your purcahse will be in Euros. Your burn will be safely stored in your account and you will be able to mint it anytime.",
  },
  seo: {
    artwork: {
      title: (artwork, artist) => `99 Cameras Club - street-art NFTs - burn ${artwork} by ${artist}`,
      description: (artwork, artist, creationDate, gpsCoordinates) =>
        `This burn (official street-art NFT) of ${artwork} by ${artist} (location: ${gpsCoordinates}) was created on ${creationDate} and is available for sale on 99 Cameras Club only. Buy it now !`,
    },
    artist: {
      title: artist => `99 Cameras Club - street-art NFTs - ${artist}'s artworks`,
      description: artist =>
        `Discover all burns (official street-art NFTs) by ${artist} available for sale only at 99 Cameras Club. Buy one now !`,
    },
    collector: {
      title: collector => `99 Cameras Club - street-art NFTs - ${collector}'s burns`,
      description: collector =>
        `Discover all the burns (official street-art NFTs) bought by ${collector} on 99 Cameras Club. Buy one now !`,
    },
    curator: {
      title: curator => `99 Cameras Club - street-art NFTs - burns presented by ${curator}`,
      description: curator =>
        `Discover all the burns (official street-art NFTs) presented by ${curator} and available only at 99 Cameras Club. Buy one now !`,
    },
    edition: {
      title: (artwork, rarenessCommaSeparated) =>
        `99 Cameras Club - street-art NFTs - burns ${artwork} - ${rarenessCommaSeparated}`,
      description: (artwork, rarenessCommaSeparated, artist) =>
        `The ${rarenessCommaSeparated} burns of ${artwork} by ${artist} are for sale exclusively at 99 Cameras Club. Buy one now !`,
    },
    tag: {
      title: tagname => `99 Cameras Club - street-art NFTs - burns ${tagname}`,
      description: tagname =>
        `${tagname} - burns (official street-art NFTs) for sale exclusively at 99 Cameras Club. Buy one now !`,
    },
  },
};

export default app;
