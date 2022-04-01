import { Api, Routes } from "app/utils";

class TagService {
  async getTag(tagName, language) {
    let request = await Api({ language }).get(Routes.URL_GET_TAG(tagName));
    return request?.data;
  }

  async getWorks(tagName, language, authorizationToken) {
    let request = await Api({ language, authorizationToken }).get(Routes.URL_GET_TAG_WORKS(tagName));
    return request?.data;
  }
}

export default new TagService();
