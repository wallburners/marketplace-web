const app = {
  artworks: "artwork(s)",
  theArtworks: "Artworks",
  gettingStarted: "",
  login: "Sign in",
  logout: "Sign out",
  gallery: "Gallery",
  share: "Share",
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
  editionBuy: "View full content - Buy",
  transfer: "Transfer",
  sell: "Sell",
  burnAvailable: c => "available",
  burnNotAvailable: "Not available",
  burnsList: "Burn(s)",
  burnCount: c => "burn" + (c > 1 ? "s" : ""),
  backToWork: "Back to work",
  seeBurnsList: "View full content",
  whitelistPrice: "Whitelist price",
  mine: "Mine",
  onSale: "FOR SALE",
  rare: "Rare",
  ultrarare: "Hyper-rare",
  unique: "Unique",
  exclusiveContent: "Exclusive content",
  see: "See",
  actions: "Actions",
  total: "Total",
  burningIn: {
    text: "dropping in",
    days: "days",
    hours: "hours",
    minutes: "minutes",
    description: `<p>Burns in this collection are not yet on sale.
      Quantities, exclusive content & prices will be announced at the drop.</p>
      <p>Get early
      whitelist access on our
      <a href='https://discord.gg/wallburners'>Discord</a> channel.</p>`,
    emailSaved: "Thank you for providing your email.",
    badEmail: "Your email does not seem correct.",
    warn: "Alert me",
  },
  whitelisted: "in whitelist",
  menu: [
    { url: "/about_en/", label: "About" },
    { url: "/team_en/", label: "the team" },
    { url: "/backtothestreet_en/", label: "give back to the street" },
    { url: "/contact_en/", label: "contact" },
  ],
  homeUrl: "/home_en",
  message: {
    noMetaMask: "You must install Metamask to use Wall Burners",
    formEthInput: "Digits only, decimal separator is dot",
    formEmailInput: "The email entered is not valid",
    formPasswordSize: "12 characters minimum",
    invalidLogin: "Invalid email or password",
    emailAlreadyInUse: "This email is already in use. Use another one.",
  },
  modalEditProfile: {
    title: "Edit your profile",
    informationSaved: "Your profile has been udpated",
  },
  modalPassword: {
    title: "Additional security",
    text: "For additional security you must provide your password to complete this operation.",
  },
  modalSellBurn: {
    title: "Sell a burn",
    amountLabel: "Set a sell price",
    description:
      "<p>You set price in ETH without the gas fees. Once you put your Burn on sale any offer matching your price will be accepted.</p><p>Wall Burners will take a 5% transaction fee that will be split with the Artist. You will thus only receive 95% of the sales price on your wallet.</p>",
  },
  modalTransferBurn: {
    transferToAnyDevice: "Transfer on a device",
    transferToThisDevice: "Transfer on this device",
    transferToAnotherDevice: "To transfer to another device",
    step: "Step",
    step1: "Download the Wall Burners application on the Apple Store",
    step2: "Open the QR code scanner in the application",
    step3: "Scan this QR code",
    error: "There was an error, please try again.",
    ifAppInstalled: "Requires Wall Burners Reader application",
    appNotInstalled: "Application Wall Burners not installed. Please install.",
  },
  modalStopSellBurn: {
    title: "Do you wish to stop your burn sale ?",
    description:
      "As soon as you confirm, your burn will stop being available for sale. You can put it back on sale whenever you want.",
  },
  modalPrintBurn: {
    title: "Print",
    formatTitle: "Print size",
    addressTitle: "Delivery address",
    commentTitle: "Comment",
    commentPlaceholder: "Type your comment here",
    summary: "Order summary",
    buttonCancel: "Go back",
    buttonOrder: "Next",
    buttonConfirm: "Confirm order",
    success: "You successfully bought the print",
    orderStatus: "Order status",
  },
  modalBuyBurn: {
    title: "Complete the purchase",
    confirm: "Confirm purchase",
    createAccountAndConfirm: "Create account and confirm purchase",
    createAccount: "Create account",
    error: "There was an error : ",
    squareTokenizeError: "The credit card information provided is invalid. Please try again.",
    errors: {
      "-32000": "You do not have enough funds (price + gas) in your account to complete the transaction.",
    },
    priceChange: "You are in a whitelist and benefit from a better price. It is reflected below.",
    success: "You successfully bought the burn. Congratulations !",
    secondarySaleNotFiat: "This burn can only be bought in ETH. Please connect a wallet.",
  },
  modalMint: {
    title: "Mint your burn",
    error: "There was an error : ",
    errors: {
      "-32000": "You do not have enough funds in your account to pay the gas fees.",
    },
    success: "You successfully minted the burn. Congratulations !",
  },
  transactionStatus: {
    pending: "Waiting for MetaMask",
    running: "Waiting for the blockchain validation, please do not close this window...",
    runningCC: "Waiting for your bank's approval, please do not close this window...",
    confirm: value => `Transaction confirmation : ${value} nodes`,
    receipt: "The transaction has been accepted",
  },
  modalShare: {
    title: "Share",
    emailSubject: artwork => `Wall Burners - own the street - ${artwork.name}`,
    emailBody: work => `Hello,

I ran into this artwork by ${work.artists[0].name} at Wall Burners (https://wallburners.art/work/${work.id}) and thought you might be interested.

Cheers,`,
  },
  button: {
    editProfile: "Edit profile",
    cancel: "Cancel",
    close: "Close",
    validate: "Validate",
    confirm: "Confirm",
    confirmSell: "Confirm sale",
    attachWallet: "Attach your wallet",
  },
  profileBurnTable: {
    noBurns: "You do not have any burn",
    noBurnsButton: "Buy a burn",
    myBurns: "My burns",
    myBurnsOnSale: "My burns on sale",
    artwork: "Artwork",
    artist: "Artist",
    purchasePrice: "Buy price",
    salePrice: "Sell price",
    device: "Device",
    visibility: "Owner visible",
    dateSale: "On sale since",
    modifyPrice: "Change sell price",
    stopSale: "Stop sale",
  },
  explorer: {
    switchMap: "Map",
    switchList: "List",
    selectByNew: "New",
    selectByArtistNameAsc: "Artist A 🠢 Z",
    selectByArtistNameDesc: "Artist Z 🠢 A",
    selectByPriceAsc: "Cheapest first",
    selectByPriceDesc: "Most expensive first",
    selectByDateAsc: "Oldest first",
    selectByDateDesc: "Most recent first",
    artist: "Artist",
    collector: "Collector",
    curator: "Gallery",
  },
  userInformations: "Your information",
  profilePicture: "Profile picture",
  firstname: "Firstname",
  lastname: "Name",
  email: "Email",
  password: "Password",
  description: "Description",
  socials: "Social networks",
  cgu: {
    text1: "By clicking this box, I accept the ",
    text2: "Wall Burners terms and conditions",
  },
  loginForm: {
    signin: "Signin",
    signup: "Signup",
    installmmask: "Install Metamask",
  },
  copy: "Copy",
  copied: "Copied",
  notForSale: "Locked",
  seeMore: "See more ▼",
  seeLess: "See less ▲",
  seo: {
    artwork: {
      title: (artwork, artist) => `Wall Burners - street-art NFTs - burn ${artwork} by ${artist}`,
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
  fileIsNotAnImage: "The selected file is not an image",
  print: "Print",
  printStatus: "Print status",
  address: "Address",
  postalCode: "Postal code",
  city: "City",
  country: "Country",
  phone: "Phone",
};

export default app;
