module.exports = {
  images: {
    domains: [
      "int.wallburners.art", "pp.wallburners.art", "wallburners.art",
      "int.99cameras.club", "pp.99cameras.club", "mp.99cameras.club",
    ],
  },
  publicRuntimeConfig: {
    APP_ENV: process.env.APP_ENV,
    WB_address: process.env.WB_ADDRESS ?? "0x104aEB2137c49ABD70fBed82F614DCF5AeFD6480",
    apiURL: process.env.API_URL ?? "/api/v2",
    WB_wallet_address_print_orders: "0x7c75F97FC8f19627e40bDFaB5E10DBaaD21b597c",
  },
  i18n: {
    locales: ["en", "fr"],
    defaultLocale: "fr",
    localeDetection: true,
    domains: [
      { domain: "int.99cameras.club", defaultLocale: "en", locales: "en" },
      { domain: "pp.99cameras.club", defaultLocale: "en", locales: "en" },
      { domain: "mp.99cameras.club", defaultLocale: "en", locales: "en" },
    ],
  },
};
