import { Api, Constants, Routes } from "app/utils";
import Cookies from "universal-cookie";
import { userService } from "./index";

function getChainFromURL() {
  if (
    window?.location?.host?.indexOf('dev.') === 0
    || window?.location?.host?.indexOf('int.') === 0
  ) {
    return '0x5'; // Goerli
  }
  if (window?.location?.host?.indexOf('pp.') === 0) {
    return '0xaa36a7'; // Sepolia
  }
  return '0x1'; // Mainnet
}

class UserService {

  constructor() {
    this.NO_COLLECTOR = "NO_COLLECTOR";
    this.NO_METAMASK = "NO_METAMASK";
    this.DUPLICATE_EMAIL = "DUPLICATE_EMAIL";
    this.DUPLICATE_WALLET = "DUPLICATE_WALLET";
    this.UNKNOWN_EMAIL = "UNKNOWN_EMAIL";
    this.INVALID_TOKEN = "INVALID_TOKEN";
    this.WALLET_ALREADY_SET = "WALLET_ALREADY_SET";
    this.INVALID_PASSWORD = "INVALID_PASSWORD";
  }

  async getCurrentWalletAddress() {
    console.log(window?.ethereum);
    console.log(window?.ethereum?.providers);
    console.log(window?.phantom);
    console.log(window?.phantom?.ethereum);
    try {
      // Always request it. If it's alreeady the right one, nothing happens.
      let wishedChainId = getChainFromURL();
      console.debug(`Forcing switch to ${wishedChainId}`);
      await window.ethereum.request({
        method: 'wallet_switchEthereumChain',
        params: [{ chainId: wishedChainId }],
      });
      const Web3 = (await import('app/utils/Web3')).default;
      await Web3.eth.requestAccounts();
      let accounts = await Web3.eth.getAccounts();
      console.log(`Available accounts: ${accounts}`);
      return accounts[0];
    } catch (error) {
      console.warn("Can't get current connected wallet address", error);
      return undefined;
    }
  }

  getStoredUser() {
    let user = {};
    try {
      user = JSON.parse(localStorage.getItem(Constants.WB_USER));
     } catch (error) {
      console.error("Can't retrieve user from localstorage", error);
    }
    return user;
  }

  async getCollector(id, language) {
    let request = await Api({ language }).get(Routes.URL_GET_COLLECTOR(id));
    return request?.data;
  }

  async getCollectorWorks(collectorId, authorizationToken, language) {
    let request = await Api({ authorizationToken, language }).get(Routes.URL_GET_COLLECTOR_WORKS(collectorId));
    return request?.data;
  }

  async getMe() {
    let user = this.getStoredUser();
    if (user?.id) {
      let request = await Api().get(Routes.URL_GET_COLLECTOR(user.id));
      return request?.data;
    }
    return Promise.resolve(undefined);
  }

  async getMeBurns() {
    let request = await Api().get(Routes.URL_GET_MY_BURNS());
    return request?.data?.works;
  }

  async createCollector(data) {
    try {
      const request = await Api().post(Routes.URL_CREATE_COLLECTOR(), data);
      return request?.data;
    } catch (err) {
      if (err.response?.status === 409
        && err.response?.data?.[0]?.message?.match(/Email .* in use/)
      ) {
        throw Error(this.DUPLICATE_EMAIL);
      }
    }
  }

  async updateCollector(collectorId, data) {
    let request = await Api().patch(Routes.URL_UPDATE_COLLECTOR(collectorId), data);
    return request?.data;
  }

  async updateCollectorProfilePicture(collectorId, data) {
    let request = await Api().put(Routes.URL_UPDATE_COLLECTOR(collectorId), data);
    return request?.data;
  }

  async updateCollectorSM(collectorId, value, media) {
    let request = await Api().put(Routes.URL_UPDATE_COLLECTOR_SM(collectorId, media), {
      profile: value,
      proof: "proof",
    });
    return request?.data;
  }

  async login() {
    let userId;
    console.debug("Attempt login with wallet");
    const account = await this.getCurrentWalletAddress();
    if (!account) {
      // Don't bother
      throw Error("Unable to get MM account to authenticate.");
    }
    try {
      const loginRequest = await Api().get(Routes.URL_LOGIN());
      userId = loginRequest?.data?.collectorId;
    } catch (error) {
      console.debug(error);
      if (error.response && error.response.status === 403) {
        throw Error(this.NO_COLLECTOR);
      }
      if (error.response && error.response.status === 401) {
        //   401 on first attempt means we need to sign challenge
        //  and retry.
        const authenticateHdr =
          error.response.headers[Constants.HEADER_AUTHENTICATE];
        const bearerStart = 'Bearer realm="wbr", challenge="';
        const challenge = authenticateHdr.slice(bearerStart.length, -1);
        const Web3 = (await import('app/utils/Web3')).default;
        const signed = await Web3.eth.personal.sign(challenge, account, "");
        const token = `Bearer wbr.${challenge}.${signed}`;
        localStorage.setItem(Constants.WB_AUTH_TOKEN, token);
        const cookies = new Cookies();
        cookies.set("Authorization", token, { path: "/" });
        try {
          const loginRequest2 = await Api().get(Routes.URL_LOGIN());
          userId = loginRequest2?.data?.collectorId;
        } catch (error2) {
          if (error2.response && error2.response.status === 403) {
            throw Error(this.NO_COLLECTOR);
          }
          throw error2;
        }
      } else {
        throw error;
      }
    }
    const user = await this.getCollector(userId);
    localStorage.setItem(Constants.WB_USER, JSON.stringify(user));
    return user;
  }

  async loginWithPassword(email, password) {
    const loginResp = await Api().post(Routes.URL_LOGIN(), {email, password});
    localStorage.setItem(Constants.WB_AUTH_TOKEN, loginResp?.data?.header);
    const cookies = new Cookies();
    cookies.set("Authorization", loginResp?.data?.header, { path: "/" });
    const user = await this.getCollector(loginResp?.data?.collectorId);
    localStorage.setItem(Constants.WB_USER, JSON.stringify(user));
    return user;
  }

  isWalletAuthentified() {
    if (typeof localStorage === 'undefined') {
      return false;
    }
    const token = localStorage.getItem(Constants.WB_AUTH_TOKEN);
    return token && token.startsWith("Bearer wbr.");
  }

  logout() {
    localStorage.removeItem(Constants.WB_USER);
    localStorage.removeItem(Constants.WB_AUTH_TOKEN);
    const cookies = new Cookies();
    cookies.remove("Authorization", { path: "/" });
  }

  async attachWallet() {
    const { data: { challenge } } = await Api().get(Routes.URL_ATTACH_WALLET());
    const account = await this.getCurrentWalletAddress();
    if (!account) {
      throw new Error(this.NO_METAMASK);
    }
    const Web3 = (await import('app/utils/Web3')).default;
    const signature = await Web3.eth.personal.sign(challenge, account, "");
    try {
      const { data: user } = await Api().patch(Routes.URL_ATTACH_WALLET(), {
        challenge,
        signature,
      });
      return user;
    } catch (err) {
      if (err.response?.status === 409
        && err.response?.data?.[0]?.message?.match(/Address .* in use/)
      ) {
        throw Error(this.DUPLICATE_WALLET);
      }
    }
  }

  async attachWalletWithLogin(email, password) {
    try {
      const { data: user } = await Api().patch(
        Routes.URL_ATTACH_WALLET_WITH_LOGIN(),
        { email, password },
      );
      return user;
    } catch (err) {
      if (err.response?.status === 409) {
        if (err.response?.data?.[0]?.message?.match(/Address .* in use/)) {
          throw Error(this.DUPLICATE_WALLET);
        } else if (err.response?.data?.[0]?.message?.match(/already set/)) {
          throw Error(this.WALLET_ALREADY_SET);
        }
      } else if (err.response?.status === 403) {
        throw Error(this.INVALID_PASSWORD);
      }
      throw err
    }
  }

  async sendValidationEmail(email) {
    await Api().get(Routes.URL_SEND_VALIDATION_EMAIL());
  }

  async sendLostPasswordEmail(email) {
    try {
      await Api().post(Routes.URL_SEND_LOST_PASSWORD_EMAIL(), { email });
    } catch (err) {
      if (err.response?.status === 404) {
        throw Error(this.UNKNOWN_EMAIL);
      }
    }
  }

  async resetPassword(token, password) {
    try {
      const res = await Api().post(
        Routes.URL_RESET_PASSWORD(),
        { token, password },
      );
      return res.data;
    } catch (err) {
      if (err.response?.status === 403) {
        throw Error(this.INVALID_TOKEN);
      }
    }
  }
}

export default new UserService();
