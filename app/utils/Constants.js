import getConfig from "next/config";

const { publicRuntimeConfig } = getConfig();

export default {
  PROTOCOL: publicRuntimeConfig.APP_ENV === 'dev' ? 'http' : 'https',
  HEADER_AUTHENTICATE: "www-authenticate",
  WB_AUTH_TOKEN: "WB_AUTH_TOKEN",
  WB_USER: "WB_USER",
  WB_LANGUAGE: "WB_LANGUAGE",
  MIN_CONFIRMATION_NODES: 3,
  GOOGLE_MAP_API_KEY: "AIzaSyApqWXqcArnkula0Z_zrjNjF5T65aSokqs",
};
