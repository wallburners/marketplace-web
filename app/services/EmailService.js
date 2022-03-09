import { Api, Routes } from "app/utils";

class EmailService {
  async setWorkEmail(workid, email) {
    let request = await Api().put(Routes.URL_EMAIL, {workid, email});
    return request?.data;
  }
}

export default new EmailService();
