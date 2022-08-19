import { useEffect, useRef, useState } from "react";
import style from "./PurchaseUnrevealedBloc.module.scss";
import {
  Button,
  ModalBuyBurn,
  Text,
} from "app/components";
import useTranslation from "i18n";

export default function PurchaseUnrevealedBloc({ work }) {
  const [showModalBuy, setShowModalBuy] = useState(false);
  const translation = useTranslation();

  function handleOnClickBuy() {
    setShowModalBuy(true);
  }

  function onUnrevealedBurnBought() {
    work.left -= 1;
    setShowModalBuy(false);
  }

  function renderPurchaseUnrevealed() {
    if (work.revealtimestamp > 0) {
      const countPerRareness = work.editions?.map((e) => (
       `${e.total}\u00A0${translation[e.rarenesscode?.toLowerCase()]}`
      )).join(', ');
      return (<div className={style.purchaseSummary}>
        <div className={style.available}>
          <Text>
            {work.left === 0 && (<>
              All burns sold. Reveal on {work.revealtimestamp}
            </>)}
            {work.left > 0 && (<span>
              {work.left}&nbsp;{translation.burnCount(work.left)}
              {}&nbsp;{translation.burnAvailable(work.left)}
              {} {translation.outOf} {}
              {countPerRareness}
            </span>)}
          </Text>
        </div>
        <div>
          <Button stretch type="small"
                  onClick={() => handleOnClickBuy()}>
            {translation.unrevealed.buy} - {work.pricetag}
          </Button>
        </div>
      </div>);
    } else {
      return <></>;
    }
  }

  return (
    <>
      {showModalBuy && (
        <ModalBuyBurn
          work={work}
          onClose={() => setShowModalBuy(false)}
          onSuccess={onUnrevealedBurnBought}
        />
      )}
      { renderPurchaseUnrevealed() }
    </>
  );
}

