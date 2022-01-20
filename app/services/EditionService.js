import axios from "axios";
import { Routes } from "app/utils";

class EditionService {
  async getEdition(id) {
    let request = await axios.get(Routes.URL_GET_EDITION(id));
    return request?.data;
  }
}

export default new EditionService();
