import style from "./Header.module.scss";
import Image from "next/image";
import Logo from "app/assets/img/logo_wallburner.png";
import { Text } from "app/components";
import axios from "axios";
import { Web3, Constants, Routes } from "../../utils";

export default function Header() {
  async function handleLogin() {
    try {
      let apiResponse = await axios.get(Routes.URL_LOGIN);
    } catch (error) {
      if (error.response) {
        let authenticateHdr = error.response.headers[Constants.HEADER_AUTHENTICATE];
        let bearerStart = 'Bearer realm="wbr", challenge="';
        await Web3.eth.requestAccounts();
        let accounts = await Web3.eth.getAccounts();
        if (accounts.length) {
          let account = accounts[0];
          console.log("Account", account);
          let challenge = authenticateHdr.slice(bearerStart.length, -1);
          console.log("Challenge", challenge);
          let signed = await Web3.eth.personal.sign(challenge, account, "");
          console.log("Signed", signed);
          let headers = {
            Authorization: `Bearer wbr.${challenge}.${signed}`,
          };
          console.log("Headers", headers);
          let apiResponse = await axios.get(Routes.URL_LOGIN, {
            headers,
          });
        }
      }
    }
  }

  return (
    <div className={style.headerContainer}>
      <div>
        <Image src={Logo} />
      </div>
      <div className={style.login} onClick={handleLogin}>
        <Text>Se connecter</Text>
      </div>
    </div>
  );
}
