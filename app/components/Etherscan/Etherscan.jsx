import { Icon } from "app/components";

export default function Etherscan({burn}) {
  if (burn.id) {
    const token = BigInt(burn.id).toString();
    const url = `https://etherscan.io/nft/${burn.contractaddr}/${token}`;
    return <a href={url} style={{verticalAlign: "middle"}} target="_blank">
      <Icon name="etherscan" />
    </a>;
  }
  return <></>;
}
