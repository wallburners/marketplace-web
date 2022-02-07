import { Routes } from "app/utils";
import axios from "axios";

class TagService {
  async getTag(tagName) {
    let request = await axios.get(Routes.URL_GET_TAG(tagName));
    return request?.data;
  }

  async getWorks(tagName) {
    let request = await axios.get(Routes.URL_GET_TAG_WORKS(tagName));
    return request?.data;
  }
}

export default new TagService();
