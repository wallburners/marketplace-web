import { useRouter } from "next/router";
import { Constants } from "../utils";

export default function useMetaMask() {
  const router = useRouter();

  async function isMetaMaskInstalled() {
    if (typeof window.ethereum === "undefined" || window.ethereum.isMetaMask !== true) {
      await router.push(`https://metamask.app.link/dapp/${Constants.DAPP_URL}${router.asPath}`);
      throw Error("Meta mask is not installed");
    }
    return Promise.resolve();
  }

  return { isMetaMaskInstalled };
}
