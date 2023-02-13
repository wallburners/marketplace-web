import { Button, Description, Modal } from "app/components";
import style from "./ModalCreateCollector.module.scss";
import { useState } from "react";
import { userService } from "app/services";
import { Constants } from "app/utils";
import { useAuth } from "app/context";
import { CreateCollectorForm } from "app/forms";
import useTranslation from "i18n";

export default function ModalCreateCollector({ onClose }) {
  const { setUser } = useAuth();
  const [data, setData] = useState();
  const translation = useTranslation();
  const hasWallet = userService.isWalletAuthentified();

  async function handleOnCreateCollector(event) {
    event.preventDefault();
    try {
      let collector = await userService.createCollector(data);
      localStorage.setItem(Constants.WB_USER, JSON.stringify(collector));
      setUser(collector);
      onClose();
    } catch (error) {
      console.error(error);
    }
  }

  return (
    <Modal onClose={onClose} title={translation.modalCreateCollector.title}>
      <Description>{hasWallet
        ? translation.modalCreateCollector.walletText
        : translation.modalCreateCollector.noWalletText
      }</Description>
      <form onSubmit={handleOnCreateCollector}>
        <CreateCollectorForm
          onChange={data => setData(data)}
          withPassword={!hasWallet}
        />
        <div className={style.buttonContainer}>
          <Button type="large" submit>
            {translation.modalCreateCollector.createAccountButton}
          </Button>
        </div>
      </form>
    </Modal>
  );
}
