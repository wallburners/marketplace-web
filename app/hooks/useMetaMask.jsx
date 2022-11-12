import { useRouter } from "next/router";
import { Constants } from "../utils";

export default function useMetaMask() {
  const router = useRouter();

  async function isMetaMaskInstalled(triggerInstall = true) {
    if (typeof window.ethereum === "undefined"
      || window.ethereum.isMetaMask !== true) {
      if (triggerInstall) {
        await router.push(`${Constants.MMASK_DAPP_URL}${router.asPath}`);
        throw Error('Failed to install Meta Mask');
      }
      return false;
    }
    return true;
  }

  return { isMetaMaskInstalled };
}
