import { Api, Constants, Routes, Web3 } from "app/utils";
import Cookies from "universal-cookie";
import { userService } from "./index";

class UserService {

  constructor() {
    this.NO_COLLECTOR = "NO_COLLECTOR";
    this.NO_METAMASK = "NO_METAMASK";
  }

  async getCurrentWalletAddress() {
    try {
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
    let request = await Api().get(Routes.URL_GET_MY_BURNS);
    return request?.data?.works;
  }

  async createCollector(data) {
    let request = await Api().post(Routes.URL_CREATE_COLLECTOR, data);
    return request?.data;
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
    try {
      let loginRequest = await Api().get(Routes.URL_LOGIN);
      let user = await this.getCollector(loginRequest?.data?.collectorId);
      localStorage.setItem(Constants.WB_USER, JSON.stringify(user));
      return user;
    } catch (error) {
      if (error.response && error.response.status === 403) {
        throw Error(this.NO_COLLECTOR);
      }
      throw error;
    }
  }

  async loginWithPassword(email, password) {
    const loginResp = await Api().post(Routes.URL_LOGIN, {email, password});
    localStorage.setItem(Constants.WB_AUTH_TOKEN, loginResp?.data?.header);
    const cookies = new Cookies();
    cookies.set("Authorization", loginResp?.data?.header, { path: "/" });
    const user = await this.getCollector(loginResp?.data?.collectorId);
    localStorage.setItem(Constants.WB_USER, JSON.stringify(user));
    return user;
  }

  logout() {
    localStorage.removeItem(Constants.WB_USER);
    localStorage.removeItem(Constants.WB_AUTH_TOKEN);
    const cookies = new Cookies();
    cookies.remove("Authorization", { path: "/" });
  }

  async attachWallet() {
    const { data: { challenge } } = await Api().get(Routes.URL_ATTACH_WALLET);
    const account = await this.getCurrentWalletAddress();
    if (!account) {
      throw new Error(this.NO_METAMASK);
    }
    const signature = await Web3.eth.personal.sign(challenge, account, "");
    const { data: user } = await Api().patch(Routes.URL_ATTACH_WALLET, {
      challenge,
      signature,
    });
    return user;
  }

}

export default new UserService();
