import { Button, Modal, Text } from "app/components";
import { SellBurnForm } from "app/forms";
import { useState } from "react";
import style from "./ModalSellBurn.module.scss";
import { burnService } from "app/services";
import useTranslation from "i18n";

export default function ModalSellBurn({ edition, burn, reload, onClose }) {
  const [data, setData] = useState({});
  const [formIsOnError, setFormIsOnError] = useState(false);
  const translation = useTranslation();

  async function handleOnPutOnSale(event) {
    event.preventDefault();
    try {
      await burnService.putOnSale(edition.id, burn.rank, data.amount);
      reload();
      onClose();
    } catch (error) {
      console.error("Can't put burn on sale", error.response);
    }
  }

  function computeFormDisabled() {
    return !data.amount || data.amount === "" || data.amount === 0 || formIsOnError;
  }

  return (
    <Modal onClose={onClose} title={translation.modalSellBurn.title}>
      <form onSubmit={handleOnPutOnSale}>
        <div className={style.container}>
          <div>
            <Text>{translation.modalSellBurn.description}</Text>
          </div>
          <div>
            <div className={style.sellFormContainer}>
              <SellBurnForm onChange={setData} onError={setFormIsOnError} />
              <div className={style.sellFormFooter}>
                <Text type="mute">{translation.total}</Text>
                <Text type="h3">{data.amount} ETH</Text>
              </div>
            </div>
          </div>
        </div>
        <div className={style.buttonContainer}>
          <Button type="large" disabled={computeFormDisabled()}>
            {translation.button.confirmSell}
          </Button>
        </div>
      </form>
    </Modal>
  );
}
