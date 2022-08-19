import { Button, Description, Modal } from "app/components";
import style from "./ModalStopSellBurn.module.scss";
import { burnService } from "app/services";
import useTranslation from "i18n";

export default function ModalStopSellBurn({ myburn, onSuccess, onClose }) {
  const translation = useTranslation();

  async function handleOnClickStopSale() {
    try {
      await burnService.stopSale(myburn.editionid, myburn.rank);
      onSuccess();
    } catch (error) {
      console.error("Can't put burn out of sale", error.response);
    }
  }

  return (
    <Modal onClose={onClose} title={translation.modalStopSellBurn.title}>
      <div className={style.container}>
        <Description>{translation.modalStopSellBurn.description}</Description>
      </div>

      <div className={style.buttonContainer}>
        <Button type="large-outlined" onClick={onClose}>
          {translation.button.cancel}
        </Button>
        <Button type="large" onClick={handleOnClickStopSale}>
          {translation.button.confirm}
        </Button>
      </div>
    </Modal>
  );
}
