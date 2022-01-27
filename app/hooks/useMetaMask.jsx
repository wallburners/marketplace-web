import { useRouter } from "next/router";

export default function useMetaMask() {
  const router = useRouter();

  async function isMetaMaskInstalled() {
    if (typeof window.ethereum === "undefined" || window.ethereum.isMetaMask !== true) {
      await router.push("https://metamask.app.link/dapp/int.wallburners.art/");
      throw Error("Meta mask is not installed");
    }
    return Promise.resolve();
  }

  return { isMetaMaskInstalled };
}
