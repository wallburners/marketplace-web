import style from "./BurnBloc.module.scss";
import { Button, MineLabel, Text, UserWithIcon } from "app/components";
import { useAuth } from "app/context";
import useTranslation from "i18n";
import { burnService } from "app/services";
import Link from "next/link";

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

    return <UserWithIcon name={burn.collector?.name} image={burn.collector?.img} />;
  }

  function renderBurnPrice() {
    if (burn.status === burnService.BURN_STATUS.notForSale) {
      return (
        <Text type="small" color="grey">
          {translation.notForSale}
        </Text>
      );
    }
    if (burn.price) {
      return <Text type="bold">{burn.pricetag}</Text>;
    }
  }

  function renderBurnNumber() {
    if (isBurnOwner()) {
      return <Text color="orange">N°{burn.rank}</Text>;
    }
    return <Text>N°{burn.rank}</Text>;
  }

  return (
    <div className={`${style.container} ${isBurnOwner() ? style.mine : ""}`}>
      <div>{renderBurnNumber()}</div>
      <div>{renderBurnPrice()}</div>
      <div className={style.burnAction}>{renderBurnAction()}</div>
    </div>
  );
}
