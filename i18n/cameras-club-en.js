const app = {
  iOSAppURL: "https://apps.apple.com/gb/app/99-cameras-club-reader/id6446199709",
  androidAppURL: "https://play.google.com/store/apps/details?id=club.ninetyninecameras.view",
  cgv: "https://99cameras.club/terms",
  artworks: "collectible(s)",
  theArtworks: "Collectibles",
  // Work page
  editions: c => c + " Edition" + (c > 1 ? "s" : ""),
  // List page
  editionCount: c => c === 1 ? undefined : c + " editions",
  buy: "Buy",
  rareness: [
    { min: 1, max: 5, iconCount: 3, label: "Very rare" },
    { min: 6, max: 20, iconCount: 2, label: "Rare" },
    { min: 21, iconCount: 1, label: "Uncommon" },
  ],
  mint: "Mint",
  outOf: "out of",
  unrevealed: {
    buy: "Draw",
    allSold: d => `All collectibles sold. Reveal on ${d}`,
  },
  burnsList: "Collectible(s)",
  burnCount: c => "collectible" + (c > 1 ? "s" : ""),
  backToWork: "Back to collectible",
  editionBuy: "Select this edition",
  seeBurnsList: "Select this edition",
  burnNotAvailable: "",
  burningIn: {
    description: `<p>Collectibles in this collection are not yet on sale.
      Quantities, exclusive content & prices will be announced at the drop.</p>
      <p>Get early
      whitelist access on our
      <a href='https://discord.com/invite/rxmTFw4VWx'>Discord</a> channel.</p>`,
  },
  menu: [
    { url: "/en/edition/47", label: "Membership card" },
    { url: "https://99cameras.club/discover-the-99-cameras", label: "The collection" },
  ],
  homeUrl: "https://99cameras.club/patronage",
  modalSellBurn: {
    title: "Sell a collectible",
    amountLabel: "Set a sell price",
    description:
      "<p>You set price in ETH without the gas fees. Once you put your collectible on sale any offer matching your price will be accepted.</p><p>99 Cameras will take a 5% transaction fee. You will thus only receive 95% of the sales price on your wallet.</p>",
  },
  modalTransferBurn: {
    step1: "Download the 99 Cameras Club application on the ",
    ifAppInstalled: "Requires the 99 Cameras Club application",
    appNotInstalled: "The 99 Cameras Club application is not installed. You can install it from the ",
  },
  modalStopSellBurn: {
    title: "Do you wish to stop your sale ?",
    description:
      "Your collectible won't be on sale any more. You can put it back on sale whenever you want.",
  },
  modalBuyBurn: {
    success: "You successfully purchased a collectible. Congratulations !",
    secondarySaleNotFiat: "This collectible can only be purchased in ETH. Please connect a wallet.",
    titleLogin: "Connect to 99 Cameras",
    note1: "If you connect/sign-up  with your wallet, your purchase will be in ETH. Your collectible will be minted on the Ethereum chain.",
    note2: "If you do not have a wallet, your purcahse will be in Euros. Your collectible will be safely stored in your account and you will be able to mint it anytime.",
  },
  modalMint: {
    title: "Mint your collectible",
    success: "You successfully minted the collectible. Congratulations !",
  },
  createCollector: {
    noWalletText: "<p>Your account lets you manage Digital Collectibles without a Wallet.</p><p>Please note:<ul><li>You can connect a Wallet at any moment if you want to mint your Digital Collectibles as NFTs.</li><li><strong>Only validated email addresses are eligible to whitelists.</strong> You will soon receive an email with a link to validate your email address.</li></ul></p>",
  },
  modalShare: {
    emailSubject: artwork => `99 Cameras - ${artwork.name}`,
    emailBody: work => `Hello,

I ran into this collectible by ${work.artists[0].name} on 99 Cameras (https://mp.99cameras.club/work/${work.id}) and thought you might be interested.

Cheers,`,
  },
  profileBurnTable: {
    preamble: {
      afterIcon: "menu and scan the QRcode with the 99 Cameras Club application available ",
    },
    noBurns: "You do not have any collectible",
    noBurnsButton: "Buy a collectible",
    noBurnsURL: "/en/edition/47",
    myBurns: "My collectibles",
    myBurnsOnSale: "My collectibles on sale",
    artwork: "Camera",
    artist: "Brand",
  },
  explorer: {
    selectByArtistNameAsc: "Brand A 🠢 Z",
    selectByArtistNameDesc: "Brand Z 🠢 A",
    artist: "Brand",
    collector: "Collector",
    curator: "Expert",
  },
  cgu: {
    text1: "By clicking this box, I accept the ",
    text2: "99 Cameras terms and conditions",
  },
  seo: {
    artwork: {
      title: (artwork, artist) => `99 Cameras - ${artwork}${artist ? ' by' : ''} ${artist}`,
      description: (artwork, artist, creationDate, gpsCoordinates) =>
        `This NFT collectible of ${artwork} by ${artist} (location: ${gpsCoordinates}) was created on ${creationDate} and is available for sale on 99 Cameras only. Buy it now !`,
    },
    artist: {
      title: artist => `99 Cameras - ${artist} cameras`,
      description: artist =>
        `Discover all NFT collectibles of ${artist} cameras available for sale only at 99 Cameras Club. Buy one now !`,
    },
    collector: {
      title: collector => `99 Cameras Club - ${collector}'s collection`,
      description: collector =>
        `Discover all the collectibles owned by ${collector} on 99 Cameras Club. Buy one now !`,
    },
    curator: {
      title: curator => `99 Cameras - cameras presented by ${curator}`,
      description: curator =>
        `Discover all the NFT camera collectibles presented by ${curator} and available only at 99 Cameras Club. Buy one now !`,
    },
    edition: {
      title: (artwork, rarenessCommaSeparated) =>
        `99 Cameras - collectibles ${artwork} - ${rarenessCommaSeparated}`,
      description: (artwork, rarenessCommaSeparated, artist) =>
        `The ${rarenessCommaSeparated} collectibles of ${artwork} by ${artist} are for sale exclusively at 99 Cameras. Buy one now !`,
    },
    tag: {
      title: tagname => `99 Cameras -  ${tagname}`,
      description: tagname =>
        `${tagname} - NFT collectibles for sale exclusively at 99 Cameras Club. Buy one now !`,
    },
  },
};

export default app;
