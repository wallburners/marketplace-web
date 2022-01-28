import { Routes } from "app/utils";
import axios from "axios";

class CuratorService {
  async getCurator(id) {
    let request = await axios.get(Routes.URL_GET_CURATOR(id));
    return request?.data;
  }
  async getCuratorWorks(curatorId) {
    let request = await axios.get(Routes.URL_GET_CURATOR_WORKS(curatorId));
    return request?.data;
  }
}

export default new CuratorService();
