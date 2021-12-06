import axios from "axios";
import { Constants, Web3 } from "app/utils";

const instance = axios.create();

instance.interceptors.response.use(
  function (response) {
    return response;
  },
  async function (error) {
    if (401 === error.response.status) {
      let authenticateHdr = error.response.headers[Constants.HEADER_AUTHENTICATE];
      let bearerStart = 'Bearer realm="wbr", challenge="';
      await Web3.eth.requestAccounts();
      let accounts = await Web3.eth.getAccounts();
      if (accounts.length) {
        let account = accounts[0];
        let challenge = authenticateHdr.slice(bearerStart.length, -1);
        let signed = await Web3.eth.personal.sign(challenge, account, "");
        let token = `Bearer wbr.${challenge}.${signed}`;
        localStorage.setItem(Constants.WB_AUTH_TOKEN, token);
        instance.defaults.headers.common["Authorization"] = token;
        error.config.headers["Authorization"] = token;
        return instance.request(error.config);
      } else {
        // TODO no account ?
      }
    } else {
      return Promise.reject(error);
    }
  }
);

export default function getInstance() {
  if (typeof window !== "undefined") {
    instance.defaults.headers.common["Authorization"] = localStorage.getItem(Constants.WB_AUTH_TOKEN);
  }
  return instance;
}
