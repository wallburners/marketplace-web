import { Api, Constants, Routes } from "app/utils";

class UserService {
  constructor() {
    this.NO_COLLECTOR = "NO_COLLECTOR";
    this.NO_METAMASK = "NO_METAMASK";
  }

  isMetaMaskInstalled() {
    if (typeof window.ethereum === "undefined" || window.ethereum.isMetaMask !== true) {
      throw Error(this.NO_METAMASK);
    }
  }

  async getCollector(id) {
    let request = await Api().get(Routes.URL_GET_COLLECTOR(id));
    return request?.data;
  }

  async createCollector(data) {
    let request = await Api().post(Routes.URL_CREATE_COLLECTOR, data);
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
    }
  }

  async logout() {
    localStorage.clear();
  }
}

export default new UserService();
