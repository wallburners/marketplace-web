import getConfig from "next/config";

const { publicRuntimeConfig } = getConfig();

const WB_address = publicRuntimeConfig.WB_address;

export default {
  HEADER_AUTHENTICATE: "www-authenticate",
  WB_AUTH_TOKEN: "WB_AUTH_TOKEN",
  WB_USER: "WB_USER",
  WB_LANGUAGE: "WB_LANGUAGE",
  WB_CONTRACT_ADDRESS: WB_address,
  MIN_CONFIRMATION_NODES: 3,
  GOOGLE_MAP_API_KEY: "AIzaSyApqWXqcArnkula0Z_zrjNjF5T65aSokqs",
  CGV_URL: "http://int.wallburners.art/",
  DAPP_URL: "int.wallburners.art",
};
