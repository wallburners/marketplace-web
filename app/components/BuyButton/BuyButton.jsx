import {
  Button,
  ModalBuyBurn,
  Text,
} from "app/components";
import { useState } from "react";
import { useAuth } from "app/context";
import useTranslation from "i18n";
import { burnService } from "app/services";

export default function BuyButton({
  work,
  edition,
  burn,
  onBought = () => {},
  withPrice = true,
}) {
  const { user } = useAuth();
  const translation = useTranslation();
  const [modalBuyBurn, setModalBuyBurn] = useState(false);

  function onClickBuy() {
    setModalBuyBurn(true);
  }

  function onModalSuccess() {
    setModalBuyBurn(false);
    onBought(burn);
  }

  function renderBuyButton() {
    if (burn.status === burnService.BURN_STATUS.forSale) {
      let buyText = burn.id ? translation.buy : translation.firstBuy;
      if (withPrice) {
        buyText += ` - ${burn.pricetag} / ${burn.pricetageuro}`
      }
      return (
        <Button stretch type="small" onClick={onClickBuy}>
          {buyText}
        </Button>
      );
    }
    return (
      <Text color="red">BUG: using BuyButton on a burn not for sale !</Text>
    );
  }
  return (
    <>
      {modalBuyBurn && (
        <ModalBuyBurn
          work={work}
          edition={edition}
          burn={burn}
          onClose={() => setModalBuyBurn(false)}
          onSuccess={onModalSuccess}
        />
      )}
      { renderBuyButton() }
    </>
  );
}
