import { useEffect, useRef, useState } from "react";
import style from "./PurchaseUnrevealedBloc.module.scss";
import { Utils } from "app/utils";
import {
  Availability,
  Button,
  EditionFlag,
  ImageWithVisualizer,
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
      return (
        <div className={style.purchase}>
          <div className={style.imageContainer}>
            <ImageWithVisualizer src={work.img} border="true">
              <img src={work.img} />
            </ImageWithVisualizer>
          </div>
          <div className={style.purchaseInfo}>
            {work.left === 0 && (<Text>
              {translation.unrevealed.allSold(Utils.toFancyDate(work.revealtimestamp))}
            </Text>)}
            {work.left > 0 && (<>
              <div className={style.available} >
                <Text>
                  <Availability total={work.total} left={work.left} />
                </Text>
              </div>
              <div className={style.rareness} >
                { work.editions?.map((e) => (
                  <EditionFlag type={e.rarenesscode} text={e.total} key={e.id}/>
                )) }
              </div>
              <div className={style.buy} >
                <Button stretch type="small"
                        onClick={() => handleOnClickBuy()}>
                  {translation.unrevealed.buy} - {work.pricetag} / {work.pricetageuro}
                </Button>
              </div>
            </>)}
          </div>
        </div>
      );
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

