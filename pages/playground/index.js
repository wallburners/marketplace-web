import { useContext, useState } from "react";
import { Api, Routes, Web3 } from "../../app/utils";
import { useAuth } from "app/context";

export default function Playground() {
  const [result, setResult] = useState();
  const { user } = useAuth();

  return (
    <div style={{ padding: 40 }}>
      <button
        onClick={async () => {
          let response = await Api().get("http://int.wallburners.art/cheat/sendburn/" + user.ethAddr);
          setResult(response.data);
        }}
      >
        GET CHEAT BURN
      </button>
      <button
        onClick={async () => {
          let response = await Api().get(Routes.URL_GET_WORK(2));
          setResult(response.data);
        }}
      >
        GET OWN INFO
      </button>
      {/* <button
            onClick={async () => {
              let response = await Api().put(
                Routes.URL_TRANSFER_BURN("0x000000000000000000000000000000000000000000000000000000020000004c")
              );

              await Web3.eth.requestAccounts();
              let accounts = await Web3.eth.getAccounts();
              let signed = await Web3.eth.personal.sign(response.data.hostnonce, accounts[0], "");
              alert(response.data.hostnonce + "-" + signed);
            }}
          >
            TRANSFER
          </button>
*/}
      <button
        onClick={async () => {
          try {
            let response = await Api().put(Routes.URL_BURN_PUT_ON_SALE(2, 87), {
              price: Web3.utils.toWei("0.001", "ether"),
            });
            setResult(response.data);
          } catch (error) {
            console.log(error.response);
            setResult(error.response.data);
          }
        }}
      >
        PUT ON SALE
      </button>
      <div>{JSON.stringify(result)}</div>
    </div>
  );
}
