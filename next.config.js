module.exports = {
  images: {
    domains: [
      "int.wallburners.art", "pp.wallburners.art", "wallburners.art",
      "int.99cameras.club", "pp.99cameras.club", "mp.99cameras.club",
      "int.moonspace.io", "pp.moonspace.io", "mp.moonspace.io",
      "int.papier3.be", "pp.papier3.be", "mp.papier3.be",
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
  },
  webpack(config) {
    // Grab the existing rule that handles SVG imports
    const fileLoaderRule = config.module.rules.find((rule) =>
      rule.test?.test?.('.svg'),
    );

    config.module.rules.push(
      // Reapply the existing rule, but only for svg imports ending in ?url
      {
        ...fileLoaderRule,
        test: /\.svg$/i,
        resourceQuery: /url/, // *.svg?url
      },
      // Convert all other *.svg imports to React components
      {
        test: /\.svg$/i,
        issuer: /\.[jt]sx?$/,
        resourceQuery: { not: /url/ }, // exclude if *.svg?url
        use: ['@svgr/webpack'],
      },
    );
    // Modify the file loader rule to ignore *.svg, since we have it handled now
    fileLoaderRule.exclude = /\.svg$/i
    return config
  },
};
