import { Icon } from "app/components";
import { Domains } from "app/utils";

export default function Etherscan({burn}) {

  if (burn.id) {
    const token = BigInt(burn.id).toString();
    const url = Domains.getExplorerTokenUrl(burn.contractaddr, token);
    return <a href={url} style={{verticalAlign: "middle"}} target="_blank">
      <Icon name="etherscan" />
    </a>;
  }
  return <></>;
}
