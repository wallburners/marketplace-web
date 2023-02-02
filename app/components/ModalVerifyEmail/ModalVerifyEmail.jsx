import { Loader, Modal, Text, Button } from "app/components";
import style from "./ModalVerifyEmail.module.scss";
import { useEffect, useState } from "react";
import { userService } from "app/services";
import { Routes } from "app/utils";
import useTranslation from "i18n";

const STATE = {
  BEFORE: 1,
  LOADING: 2,
  ERROR: 3,
  OK: 4,
};
export default function ModalVerifyEmail({ myburn, onClose }) {
  const translation = useTranslation();
  const [state, setState] = useState(STATE.BEFORE);
  const [error, setError] = useState();
  const title = translation.modalVerifyEmail.title;

  function handleOnClose() {
    if (typeof onClose === 'function') {
      return onClose();
    }
  }

  async function handleSendButton() {
    setState(STATE.LOADING);
    try {
      await userService.sendValidationEmail();
      setState(STATE.OK);
    } catch (err) {
      setError(err.message);
      setState(STATE.ERROR);
    }
  }

  return (<>
    <Modal onClose={handleOnClose} title={title}>
      <div>
        { [STATE.BEFORE, STATE.LOADING].includes(state)
          ? <Text>{translation.modalVerifyEmail.before}</Text>
          : state === STATE.OK
            ? <Text>{translation.modalVerifyEmail.messageSent}</Text>
            : <Text color="red">{error}</Text>
        }
      </div>
      <div class={style.buttonContainer}>
        { state === STATE.LOADING
          ? <Loader size={24} />
          : state === STATE.BEFORE
            ? (<>
              <Button type="small" onClick={handleOnClose}>
                {translation.button.cancel}
              </Button>
              <Button type="small" onClick={handleSendButton}>
                {translation.modalVerifyEmail.sendEmail}
              </Button>
            </>)
            : <Button type="small" onClick={handleOnClose}>
              {translation.button.close}
            </Button>
        }
      </div>
    </Modal>
  </>);
}
