import { Api, Constants, Routes, Web3 } from "app/utils";
import { userService } from "app/services";
import WB from "../Wallburners.json";

class BurnService {
  BURN_STATUS = {
    notForSale: "not-for-sale",
    forSale: "for-sale",
  };

  async prepareBuy(editionId, burnRank, price) {
    try {
      let contract = new Web3.eth.Contract(WB.abi, Constants.WB_CONTRACT_ADDRESS);
      let buyer = await userService.getCurrentWalletAddress();
      let response = await Api().get(Routes.URL_BURN_PURCHASE_TOKEN(editionId, burnRank));
      const { tokenId, owner, deadline, signature } = response.data;
      const buyCall = contract.methods.buyAtPrice(tokenId, price, owner, deadline, signature);
      const gasEstimate = await buyCall.estimateGas({
        from: buyer,
        value: price,
      });
      return { buyCall, payload: { from: buyer, value: price, gas: gasEstimate } };
    } catch (error) {
      if (error.code === -32000) {
        error.message =
          "vous n'avez pas assez de fonds sur votre portefeuille pour effectuer la transaction (prix + gas)";
      }
      throw Error(error.message);
    }
  }

  async putOnSale(editionId, burnRank, price) {
    try {
      let response = await Api().put(Routes.URL_BURN_PUT_ON_SALE(editionId, burnRank), {
        price: Web3.utils.toWei(price.toString(), "ether"),
      });
      return response.data?.price;
    } catch (error) {
      console.error(error);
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

  async transfer(burnId) {
    let response = await Api().put(Routes.URL_TRANSFER_BURN(burnId));
    await Web3.eth.requestAccounts();
    let accounts = await Web3.eth.getAccounts();
    let signed = await Web3.eth.personal.sign(response.data.hostnonce, accounts[0], "");
    return response.data.hostnonce + "-" + signed + "-" + burnId;
  }
}

export default new BurnService();
