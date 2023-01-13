import { Api, Routes } from "app/utils";

class WorkService {
  async getWork(id, language, authorizationToken) {
    let request = await Api({
      language,
      authorizationToken,
    }).get(Routes.URL_GET_WORK(id));
    return request?.data;
  }
  async getWorkByEdition(editionId, language, authorizationToken) {
  console.log(Routes.URL_GET_WORK_BY_EDITION(editionId));
  console.log(`Will call at ${Routes.URL_GET_WORK_BY_EDITION(editionId)}`);
    let request = await Api({
      language,
      authorizationToken,
    }).get(Routes.URL_GET_WORK_BY_EDITION(editionId));
    return request?.data;
  }
  async getLike(workId) {
    let request = await Api().get(Routes.URL_LIKE_WORK(workId));
    return request?.data;
  }
  async likeWork(workId) {
    let request = await Api().put(Routes.URL_LIKE_WORK(workId));
    return request?.data;
  }
  async unlikeWork(workId) {
    let request = await Api().delete(Routes.URL_LIKE_WORK(workId));
    return request?.data;
  }
}

export default new WorkService();
