import axios from "axios";
import { Routes } from "app/utils";
import { burnService } from "app/services";

class EditionService {
  async getEdition(id) {
    let request = await axios.get(Routes.URL_GET_EDITION(id));
    return request?.data;
  }

  getPriceRange(edition) {
    if (edition.burns?.length) {
      if (edition.burns.length == 1) {
        return edition.burns[0].pricetag;
      }
      let burns = [...edition.burns].filter(burn => burn.status === burnService.BURN_STATUS.forSale);
      if (!burns.length) {
        return "Indisponible";
      }
      burns?.sort((a, b) => a.price - b.price);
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
