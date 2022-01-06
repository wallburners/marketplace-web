import axios from "axios";
import { Routes } from "../utils";

class EditionService {
  async getEdition(id) {
    console.log(Routes.URL_GET_EDITION(id));
    let request = await axios.get(Routes.URL_GET_EDITION(id));
    return request?.data;
  }

  getPriceRange(edition) {
    if (edition.burns?.length) {
      if (edition.burns.length == 1) {
        return edition.burns[0].pricetag;
      }
      let burns = [...edition.burns].filter(burn => burn.status === "for-sale");
      if (!burns.length) {
        return "Indisponible";
      }
      burns?.sort((a, b) => a.price - b.price);
      console.log(burns);
      let firstBurn = burns[0];
      let lastBurn = burns[burns.length - 1];

      if (firstBurn.price === lastBurn.price) {
        return firstBurn.pricetag;
      }
      return `${firstBurn.pricetag} - ${lastBurn.pricetag} `;
    }
  }
}

export default new EditionService();
