import { Api, Constants, Routes, Web3 } from "app/utils";
import { userService } from "app/services";
import WB from "../Wallburners.json";

class BurnService {
  BURN_STATUS = {
    notForSale: "not-for-sale",
    forSale: "for-sale",
  };

  async prepareBuy(editionId, burnRank) {
    try {
      let contract = new Web3.eth.Contract(WB.abi, Constants.WB_CONTRACT_ADDRESS);
      let buyer = await userService.getCurrentWalletAddress();
      let response = await Api().get(Routes.URL_BURN_PURCHASE_TOKEN(editionId, burnRank));
      const { price, pricetag, params } = response.data;
      const buyCall = contract.methods.buyAtPrice(...params);
      const gasEstimate = await buyCall.estimateGas({
        from: buyer,
        value: price,
      });
      return {
        buyCall,
        pricetag,
        payload: { from: buyer, value: price, gas: gasEstimate },
      };
    } catch (error) {
      console.error("Can't buy regular burn", error);
      throw error;
    }
  }

  async prepareUnrevealedBuy(workId, burnRank) {
    try {
      const contract = new Web3.eth.Contract(
        WB.abi,
        Constants.WB_CONTRACT_ADDRESS,
      );
      const buyer = await userService.getCurrentWalletAddress();
      const { data: { price, pricetag, params } } = await Api().get(
        Routes.URL_UNREVEALED_BURN_PURCHASE_TOKEN(workId),
      );
      const buyCall = contract.methods.buyAtPrice(...params);
      const gasEstimate = await buyCall.estimateGas({
        from: buyer,
        value: price,
      });
      return {
        buyCall,
        pricetag,
        payload: { from: buyer, value: price, gas: gasEstimate },
      };
    } catch (error) {
      console.error("Can't buy unrevealed burn", error);
      throw error;
    }
  }

  async putOnSale(editionId, burnRank, price) {
    try {
      let response = await Api().put(Routes.URL_BURN_PUT_ON_SALE(editionId, burnRank), {
        price: Web3.utils.toWei(price.toString(), "ether"),
      });
      return response.data?.price;
    } catch (error) {
      console.error("Can't put on sale", error);
      throw Error(error.message);
    }
  }

  async stopSale(editionId, burnRank) {
    try {
      let response = await Api().put(Routes.URL_BURN_STOP_SALE(editionId, burnRank));
      return response.data;
    } catch (error) {
      console.error(error);
      throw Error(error.message);
    }
  }

  async transfer(editionId, rank, nftId) {
    let response = await Api().put(Routes.URL_TRANSFER_BURN(editionId, rank));
    let account = await userService.getCurrentWalletAddress();
    let signed = await Web3.eth.personal.sign(response.data.hostnonce, account, "");
    return response.data.hostnonce + "-" + signed + "-" + nftId;
  }

  async removeAssociatedDevice(editionId, rank) {
    let response = await Api().delete(Routes.URL_TRANSFER_BURN(editionId, rank));
    return response?.data;
  }

  async getPrintFormats(editionId, rank) {
    let response = await Api().get(Routes.URL_PRINT_FORMATS(editionId, rank));
    return response?.data;
  }

  async toggleShowOwner(editionId, rank, visibility) {
    let response = await Api().put(Routes.URL_SHOWOWNER_BURN(editionId, rank), { showowner: visibility });
    return response?.data;
  }

  async orderSignedCopy(data, hash) {
    let response = await Api().put(Routes.URL_PRINT_ORDER(hash), data);
    return response?.data;
  }

  async getOrderStatus(hash) {
    let response = await Api().get(Routes.URL_PRINT_ORDER(hash));
    return response?.data;
  }
}

export default new BurnService();
