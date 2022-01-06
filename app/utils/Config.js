const config = {
  dev: require("./../../config.dev.json"),
  int: require("./../../config.int.json"),
};

export default config[process.env.APP_ENV];
