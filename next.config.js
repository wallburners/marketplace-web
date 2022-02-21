module.exports = {
  images: {
    domains: ["wallburners.art", "int.wallburners.art", "pp.wallburners.art", "34.65.132.136"],
  },
  publicRuntimeConfig: {
    APP_ENV: process.env.APP_ENV,
  },
  i18n: {
    locales: ["en", "fr"],
    defaultLocale: "fr",
    localeDetection: true,
  },
};
