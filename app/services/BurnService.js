import { Api, Constants, Routes } from "app/utils";
import { userService } from "app/services";
import WB from "../Wallburners.json";

class BurnService {
  BURN_STATUS = {
    notForSale: "not-for-sale",
    forSale: "for-sale",
  };

  async prepareMint(editionId, rank) {
    try {
      const signer = await userService.getCurrentSigner();
      const buyer = await signer.getAddress();
      const response = await Api().get(Routes.URL_BURN_MINT(editionId, rank));
      const { params, contractaddr } = response.data;
      const { ethers } = (await import('ethers'));
      const provider = new ethers.BrowserProvider(window.ethereum);
      const contract = new ethers.Contract(contractaddr, WB.abi, signer);
      const call = contract.buyAtPrice(...params, { value: 0 });
      return {
        call,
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
      const signer = await userService.getCurrentSigner();
      let buyer = await signer.getAddress();
      let response = await Api().get(Routes.URL_BURN_PURCHASE_TOKEN(editionId, burnRank));
      const {
        price,
        pricetag,
        whitelisted,
        params,
        contractaddr,
      } = response.data;
      const { ethers } = await import('ethers');
      const provider = new ethers.BrowserProvider(window.ethereum);
      const balance = await provider.getBalance(buyer);
      //  On some chains(base), with 0 balance you cannot get a gas estimate
      // and the message is not explicit, so handle it sooner in the process
      console.info(`Balance for ${buyer}:`, balance);
      if (balance === undefined || balance === null || balance == 0) {
        const err = new Error('No balance on this account');
        err.code = -32000;
        throw err;
      }
      const contract = new ethers.Contract(contractaddr, WB.abi, signer);
      const buyCall = contract.buyAtPrice(...params, { value: price });
      return {
        buyCall,
        pricetag,
        whitelisted,
      };
    } catch (error) {
      console.error("Can't buy regular burn", error);
      throw error;
    }
  }

  async prepareUnrevealedBuy(workId, burnRank) {
    try {
      const signer = await userService.getCurrentSigner();
      const buyer = await signer.getAddress();
      const { data:
        { contractaddr, price, pricetag, whitelisted, params },
      } = await Api().get(
        Routes.URL_UNREVEALED_BURN_PURCHASE_TOKEN(workId),
      );
      const { ethers } = await import('ethers');
      const provider = new ethers.BrowserProvider(window.ethereum);
      const contract = new ethers.Contract(contractaddr, WB.abi, signer);
      const buyCall = contract.buyAtPrice(...params, { value: price });
      return {
        buyCall,
        pricetag,
        whitelisted,
      };
    } catch (error) {
      console.error("Can't buy unrevealed burn", error);
      throw error;
    }
  }

  async putOnSale(editionId, burnRank, price) {
    try {
      let response = await Api().put(
        Routes.URL_BURN_PUT_ON_SALE(editionId, burnRank),
        { price: (price * 1e18).toString() },
      );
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
    // Final dash used to separate from wallet signature.
    return response.data.hostnonce + "-";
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
