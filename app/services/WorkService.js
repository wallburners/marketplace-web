import { Routes } from "app/utils";
import axios from "axios";

class WorkService {
  async getWork(id) {
    let request = await axios.get(Routes.URL_GET_WORK(id));
    return request?.data;
  }
}

export default new WorkService();
