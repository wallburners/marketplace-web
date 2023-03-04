import { Button, Description, Modal, Text } from "app/components";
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
  const [message, setMessage] = useState();
  const translation = useTranslation();
  const hasWallet = userService.isWalletAuthentified();

  async function handleOnCreateCollector(event) {
    event.preventDefault();
    try {
      let user = await userService.createCollector(data);
      if (!hasWallet) {
        // Make sure the user is logged.
        user = await userService.loginWithPassword(
          data.email,
          data.password,
        );
      }
      localStorage.setItem(Constants.WB_USER, JSON.stringify(user));
      setUser(user);
      onClose();
    } catch (error) {
      console.error(error);
      if (error.message === userService.DUPLICATE_EMAIL) {
        setMessage(translation.message.emailAlreadyInUse);
      } else {
        setMessage(error.message);
      }
    }
  }

  function handleDataChange(_data) {
    setMessage();
    setData(_data);
  }

  return (
    <Modal onClose={onClose} title={translation.modalCreateCollector.title}>
      <Description>{hasWallet
        ? translation.modalCreateCollector.walletText
        : translation.modalCreateCollector.noWalletText
      }</Description>
      <form onSubmit={handleOnCreateCollector}>
        <CreateCollectorForm
          onChange={handleDataChange}
          withPassword={!hasWallet}
        />
        {message && <Text color="red">{message}</Text>}
        <div className={style.buttonContainer}>
          <Button type="large" submit>
            {translation.modalCreateCollector.createAccountButton}
          </Button>
        </div>
      </form>
    </Modal>
  );
}
