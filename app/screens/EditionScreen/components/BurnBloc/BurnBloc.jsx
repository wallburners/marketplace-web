import style from "./BurnBloc.module.scss";
import { Button, Icon, MineLabel, Text, UserWithIcon } from "app/components";
import { useAuth } from "app/context";
import useTranslation from "i18n";
import { burnService } from "app/services";
import Link from "next/link";
import { Web3 } from "app/utils";

export default function BurnBloc({ burn, onClickBuy }) {
  const { user } = useAuth();
  const translation = useTranslation();

  function isBurnOwner() {
    if (burn.collector?.id) {
      return burn.collector?.id === user?.id;
    }
    return false;
  }

  function renderBurnAction() {
    if (isBurnOwner()) {
      return (
        <Link href="/me">
          <a>
            <MineLabel />
          </a>
        </Link>
      );
    }
    if (burn.status === burnService.BURN_STATUS.forSale) {
      const buyText = burn.id ? translation.buy : translation.mint;
      return (
        <Button stretch type="small" onClick={() => onClickBuy(burn)}>
          {buyText}
        </Button>
      );
    }

    if (burn.collector?.id) {
      return <Link href={`/collector/${burn.collector.id}`}><a>
        <UserWithIcon name={burn.collector?.name} image={burn.collector?.img} />
      </a></Link>;
    } else {
      // anonymous
      return <UserWithIcon name={burn.collector?.name}
                           image={burn.collector?.img} />;
    }
  }

  function renderBurnPrice() {
    if (burn.status === burnService.BURN_STATUS.notForSale) {
      return (
        <Text type="mute">{translation.notForSale}</Text>
      );
    }
    if (burn.price) {
      return (<>
        <div><Text type="bold">{burn.pricetag}</Text></div>
        <div><Text type="small">{burn.pricetageuro}</Text></div>
      </>);
    }
  }

  function renderBurnNumber() {
    if (isBurnOwner()) {
      return <Text color="orange">N°{burn.rank}</Text>;
    }
    return <Text>N°{burn.rank}</Text>;
  }

  function renderEtherscanIcon() {
    if (burn.id) {
      const token = Web3.utils.toBN(burn.id);
      const url = `https://etherscan.io/nft/${burn.contractaddr}/${token}`;
      return <a href={url} target="_blank">
        <Icon name="etherscan"></Icon>
      </a>;
    }
    return <></>;
  }

  return (
    <div className={`${style.container} ${isBurnOwner() ? style.mine : ""}`}>
      <div className={style.burnNumber}>
        {renderBurnNumber()}{renderEtherscanIcon()}
      </div>
      <div>{renderBurnPrice()}</div>
      <div className={style.burnAction}>{renderBurnAction()}</div>
    </div>
  );
}
