import { Api, Routes } from "app/utils";

class EmailService {
  async setEmail(type, id, email) {
    const reqBody = { email };
    if (type === 'work') {
      reqBody.workid = id;
    } else {
      reqBody.tag = id;
    }
    let request = await Api().put(Routes.URL_EMAIL(), reqBody);
    return request?.data;
  }
}

export default new EmailService();
