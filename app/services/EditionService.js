import { Api, Routes } from "app/utils";

class EditionService {
  async getEdition(id, language, authorization) {
    let request = await Api({
      language,
      authorizationToken: authorization,
    }).get(Routes.URL_GET_EDITION(id));
    return request?.data;
  }
}

export default new EditionService();
