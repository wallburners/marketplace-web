const app = {
  cgv: "https://wallburners.art/cgu_fr",
  iOSAppURL: "https://apps.apple.com/fr/app/wall-burners-reader/id1606913976?l=en",
  androidAppURL: "https://play.google.com/store/apps/details?id=art.wallburners.view",
  unrevealed: {
    allSold: d => `All burns sold. Reveal on ${d}`,
  },
  burnsList: "Burn(s)",
  burnCount: c => "burn" + (c > 1 ? "s" : ""),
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
    { url: "/backtothestreet_en/", label: "give back to the street" },
    { url: "/contact_en/", label: "contact" },
  ],
  homeUrl: "/home_en",
  message: {
    noMetaMask: "You must install Metamask to use Wall Burners",
  },
  modalSellBurn: {
    title: "Sell a burn",
    description:
      "<p>You set price in ETH without the gas fees. Once you put your Burn on sale any offer matching your price will be accepted.</p><p>Wall Burners will take a 5% transaction fee that will be split with the Artist. You will thus only receive 95% of the sales price on your wallet.</p>",
  },
  modalTransferBurn: {
    step1: "Download the Wall Burners application on the ",
    ifAppInstalled: "Requires Wall Burners Reader application",
    appNotInstalled: "The Wall Burners appllication is not installed. You can install it from the ",
  },
  modalStopSellBurn: {
    title: "Do you wish to stop your burn sale ?",
    description:
      "As soon as you confirm, your burn will stop being available for sale. You can put it back on sale whenever you want.",
  },
  modalBuyBurn: {
    success: "You successfully bought the burn. Congratulations !",
    secondarySaleNotFiat: "This burn can only be bought in ETH. Please connect a wallet.",
    titleLogin: "Connect to Wallburners",
    note2: "If you do not have a Metamask wallet, your purcahse will be in Euros. Your burn will be safely stored in your account and you will be able to mint it anytime.",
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
  createCollector: {
    noWalletText: "<p>Your account lets you manage burns without a Wallet.</p><p>Please note:<ul><li>You can connect a Wallet at any moment if you want to mint your burns as NFTs.</li><li><strong>Only validated email addresses are eligible to whitelists.</strong> You will soon receive an email with a link to validate your email address.</li></ul></p>",
  },
  profileBurnTable: {
    preamble: {
      afterIcon: "menu and scan the QRcode with the Wall Burners application available ",
    },
    noBurns: "You do not have any burn",
    noBurnsButton: "Buy a burn",
    myBurns: "My burns",
    myBurnsOnSale: "My burns on sale",
  },
  cgu: {
    text2: "Wall Burners terms and conditions",
  },
  seo: {
    artwork: {
      title: (artwork, artist) => `Wall Burners - street-art NFTs - burn ${artwork}${artist ? ' by' : ''} ${artist}`,
      description: (artwork, artist, creationDate, gpsCoordinates) =>
        `This burn (official street-art NFT) of ${artwork} by ${artist} (location: ${gpsCoordinates}) was created on ${creationDate} and is available for sale on Wall Burners only. Buy it now !`,
    },
    artist: {
      title: artist => `Wall Burners - street-art NFTs - ${artist}'s artworks`,
      description: artist =>
        `Discover all burns (official street-art NFTs) by ${artist} available for sale only at Wall Burners. Buy one now !`,
    },
    collector: {
      title: collector => `Wall Burners - street-art NFTs - ${collector}'s burns`,
      description: collector =>
        `Discover all the burns (official street-art NFTs) bought by ${collector} on Wall Burners. Buy one now !`,
    },
    curator: {
      title: curator => `Wall Burners - street-art NFTs - burns presented by ${curator}`,
      description: curator =>
        `Discover all the burns (official street-art NFTs) presented by ${curator} and available only at Wall Burners. Buy one now !`,
    },
    edition: {
      title: (artwork, rarenessCommaSeparated) =>
        `Wall Burners - street-art NFTs - burns ${artwork} - ${rarenessCommaSeparated}`,
      description: (artwork, rarenessCommaSeparated, artist) =>
        `The ${rarenessCommaSeparated} burns of ${artwork} by ${artist} are for sale exclusively at Wall Burners. Buy one now !`,
    },
    tag: {
      title: tagname => `Wall Burners - street-art NFTs - burns ${tagname}`,
      description: tagname =>
        `${tagname} - burns (official street-art NFTs) for sale exclusively at Wall Burners. Buy one now !`,
    },
  },
};

export default app;
