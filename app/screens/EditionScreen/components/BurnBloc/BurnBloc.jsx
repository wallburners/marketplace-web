import style from "./BurnBloc.module.scss";
import { Button, MineLabel, Text, UserWithIcon } from "app/components";
import { useAuth } from "app/context";
import useTranslation from "i18n";
import { burnService } from "app/services";

export default function BurnBloc({ burn, onClickBuy }) {
  const { user } = useAuth();
  const translation = useTranslation();

  function isBurnOwner() {
    if (burn.collector) {
      return burn.collector?.id === user?.id;
    }
    return false;
  }

  function renderBurnAction() {
    if (isBurnOwner()) {
      return (
        <Button stretch type="small-outlined-orange" onClick={() => setShowModal(true)}>
          {translation.see}
        </Button>
      );
    }
    if (burn.status === burnService.BURN_STATUS.forSale) {
      return (
        <Button stretch type="small" onClick={() => onClickBuy(burn)}>
          {translation.buy}
        </Button>
      );
    }
    return <UserWithIcon name={burn.collector?.name} />;
  }

  function renderBurnPrice() {
    if (isBurnOwner()) {
      return <MineLabel />;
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
