import { Api, Routes } from "app/utils";

class WorkService {
  async getWork(id, language, authorization) {
    let request = await Api({
      language,
      authorizationToken: authorization,
    }).get(Routes.URL_GET_WORK(id));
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
