import { Icon } from "app/components";
import { Web3 } from "app/utils";

export default function Etherscan({burn}) {
  if (burn.id) {
    const token = Web3.utils.toBN(burn.id);
    const url = `https://etherscan.io/nft/${burn.contractaddr}/${token}`;
    return <a href={url} style={{verticalAlign: "middle"}} target="_blank">
      <Icon name="etherscan" />
    </a>;
  }
  return <></>;
}
