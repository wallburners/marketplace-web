module.exports = {
  images: {
    domains: ["wallburners.art", "int.wallburners.art", "pp.wallburners.art", "34.65.132.136"],
  },
  publicRuntimeConfig: {
    APP_ENV: process.env.APP_ENV,
    WB_address: process.env.WB_ADDRESS ?? "0x104aEB2137c49ABD70fBed82F614DCF5AeFD6480",
    apiURL: process.env.API_URL ?? "https://int.wallburners.art/api/v2",
    WB_wallet_address_print_orders: "0x7c75F97FC8f19627e40bDFaB5E10DBaaD21b597c",
  },
  i18n: {
    locales: ["en", "fr"],
    defaultLocale: "fr",
    localeDetection: true,
  },
};
