import getConfig from "next/config";

const { publicRuntimeConfig } = getConfig();
const WB_WALLET_ADDRESS_PRINT_ORDERS = publicRuntimeConfig.WB_wallet_address_print_orders;

export default {
  PROTOCOL: publicRuntimeConfig.APP_ENV === 'dev' ? 'http' : 'https',
  HEADER_AUTHENTICATE: "www-authenticate",
  WB_AUTH_TOKEN: "WB_AUTH_TOKEN",
  WB_USER: "WB_USER",
  WB_LANGUAGE: "WB_LANGUAGE",
  WB_WALLET_ADDRESS_PRINT_ORDERS,
  MIN_CONFIRMATION_NODES: 3,
  GOOGLE_MAP_API_KEY: "AIzaSyApqWXqcArnkula0Z_zrjNjF5T65aSokqs",
  CGV_URL: "https://wallburners.art/cgu_fr",
  MMASK_DAPP_URL: 'https://metamask.app.link/dapp/wallburners.art',
};
