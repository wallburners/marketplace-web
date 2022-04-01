import { Api, Routes } from "app/utils";

class CuratorService {
  async getCurator(id, language) {
    let request = await Api({ language }).get(Routes.URL_GET_CURATOR(id));
    return request?.data;
  }
  async getCuratorWorks(curatorId, language, authorizationToken) {
    let request = await Api({ language, authorizationToken }).get(Routes.URL_GET_CURATOR_WORKS(curatorId));
    return request?.data;
  }
}

export default new CuratorService();
