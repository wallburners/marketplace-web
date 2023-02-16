import { Api, Constants, Routes, Web3 } from "app/utils";
import { userService } from "app/services";
import WB from "../Wallburners.json";

class BurnService {
  BURN_STATUS = {
    notForSale: "not-for-sale",
    forSale: "for-sale",
  };

  async prepareMint(editionId, rank) {
    try {
      const buyer = await userService.getCurrentWalletAddress();
      const response = await Api().get(Routes.URL_BURN_MINT(editionId, rank));
      const { params, contractaddr } = response.data;
      const contract = new Web3.eth.Contract(WB.abi, contractaddr);
      const call = contract.methods.buyAtPrice(...params);
      const gasEstimate = await call.estimateGas({
        from: buyer,
        value: 0,
      });
      return {
        call,
        payload: { from: buyer, value: 0, gas: gasEstimate },
      };
    } catch (error) {
      console.error("Can't mint regular burn", error);
      throw error;
    }
  }

  async prepareCreditCardBuy(editionId, burnRank) {
    try {
      const url = Routes.URL_BURN_SQUARE_PURCHASE_TOKEN(editionId, burnRank);
      const response = await Api().get(url);
      return response.data;
    } catch (error) {
      console.error("Can't buy regular burn with credit card", error);
      throw error;
    }
  }

  async prepareCreditCardUnrevealedBuy(workId) {
    try {
      const url = Routes.URL_UNREVEALED_BURN_SQUARE_PURCHASE_TOKEN(workId);
      const response = await Api().get(url);
      return response.data;
    } catch (error) {
      console.error("Can't buy unrevealed burn with credit card", error);
      throw error;
    }
  }

  async completeCreditCardBuy(purchaseAndCardInfo) {
    try {
      const url = Routes.URL_SQUARE_PURCHASE_PAYMENT();
      const response = await Api().post(url, purchaseAndCardInfo);
      return response.data;
    } catch (error) {
      console.error("Can't record payment for burn", error);
      throw error;
    }
  }

  async prepareBuy(editionId, burnRank) {
    try {
      let buyer = await userService.getCurrentWalletAddress();
      let response = await Api().get(Routes.URL_BURN_PURCHASE_TOKEN(editionId, burnRank));
      const {
        price,
        pricetag,
        whitelisted,
        params,
        contractaddr,
      } = response.data;
      let contract = new Web3.eth.Contract(WB.abi, contractaddr);
      const buyCall = contract.methods.buyAtPrice(...params);
      const gasEstimate = await buyCall.estimateGas({
        from: buyer,
        value: price,
      });
      return {
        buyCall,
        pricetag,
        whitelisted,
        payload: { from: buyer, value: price, gas: gasEstimate },
      };
    } catch (error) {
      console.error("Can't buy regular burn", error);
      throw error;
    }
  }

  async prepareUnrevealedBuy(workId, burnRank) {
    try {
      const buyer = await userService.getCurrentWalletAddress();
      const { data:
        { contractaddr, price, pricetag, whitelisted, params },
      } = await Api().get(
        Routes.URL_UNREVEALED_BURN_PURCHASE_TOKEN(workId),
      );
      const contract = new Web3.eth.Contract(WB.abi, contractaddr);
      const buyCall = contract.methods.buyAtPrice(...params);
      const gasEstimate = await buyCall.estimateGas({
        from: buyer,
        value: price,
      });
      return {
        buyCall,
        pricetag,
        whitelisted,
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
    const response = await Api().put(Routes.URL_TRANSFER_BURN(editionId, rank));
    let signed = '';
    if (nftId) {
      const account = await userService.getCurrentWalletAddress();
      if (account) {
        signed = await Web3.eth.personal.sign(
          response.data.hostnonce,
          account,
          "",
        );
      }
    }
    return response.data.hostnonce + "-" + signed;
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
