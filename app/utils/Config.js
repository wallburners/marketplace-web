import getConfig from "next/config";

const { serverRuntimeConfig } = getConfig();
const config = {
  dev: require("./../../config.dev.json"),
  int: require("./../../config.int.json"),
  preprod: require("./../../config.preprod.json"),
  prod: require("./../../config.prod.json"),
};

export default config[serverRuntimeConfig.APP_ENV];
