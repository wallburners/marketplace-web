import axios from "axios";
import { Constants, Web3, Routes } from "app/utils";
import { userService } from "app/services";
import Cookies from "universal-cookie";

const instance = axios.create();

instance.interceptors.response.use(
  function (response) {
    return response;
  },
  async function (error) {
    const isLoginWithPassword = error.response?.config?.method === 'post'
      && error.response?.config?.url === Routes.URL_LOGIN;
    if (401 === error.response?.status && !isLoginWithPassword) {
      const currentToken = error.config.headers["Authorization"];
      console.debug(`401 with ${currentToken}, trying to log again.`);
      const account = await userService.getCurrentWalletAddress();
      // Priority to currently used method, then wallet, then alternate
      if (currentToken?.startsWith('Bearer wbs') || !account) {
        console.log('Using non-wallet connect method.');
        if (instance.authCallback) {
          await instance.authCallback();
        }
        const token = localStorage.getItem(Constants.WB_AUTH_TOKEN);
        error.config.headers["Authorization"] = token;
        instance.defaults.headers.common["Authorization"] = token;
        return instance.request(error.config);
      } else if (account) {
        let authenticateHdr =
          error.response.headers[Constants.HEADER_AUTHENTICATE];
        let bearerStart = 'Bearer realm="wbr", challenge="';
        let challenge = authenticateHdr.slice(bearerStart.length, -1);
        let signed = await Web3.eth.personal.sign(challenge, account, "");
        let token = `Bearer wbr.${challenge}.${signed}`;
        localStorage.setItem(Constants.WB_AUTH_TOKEN, token);
        const cookies = new Cookies();
        cookies.set("Authorization", token, { path: "/" });
        instance.defaults.headers.common["Authorization"] = token;
        error.config.headers["Authorization"] = token;
        return instance.request(error.config);
      }
      return Promise.reject(error);
    } else {
      return Promise.reject(error);
    }
  }
);

export default function getInstance({ authorizationToken, language } = {}) {
  delete instance.defaults.headers.common["Authorization"];
  delete instance.defaults.headers.common["Accept-Language"];
  if (authorizationToken) {
    instance.defaults.headers.common["Authorization"] = authorizationToken;
  }
  if (language) {
    instance.defaults.headers.common["Accept-Language"] = language;
  }
  if (typeof window !== "undefined") {
    const token = localStorage.getItem(Constants.WB_AUTH_TOKEN);
    instance.defaults.headers.common["Authorization"] = token;
    instance.defaults.headers.common["Accept-Language"] = localStorage.getItem(Constants.WB_LANGUAGE);
  }
  return instance;
}
