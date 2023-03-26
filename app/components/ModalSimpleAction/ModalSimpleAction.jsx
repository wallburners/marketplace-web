import { Loader, Modal, Text, Button } from "app/components";
import style from "./ModalSimpleAction.module.scss";
import { useState } from "react";
import { Routes } from "app/utils";
import useTranslation from "i18n";

const STATE = {
  BEFORE: 1,
  LOADING: 2,
  ERROR: 3,
  OK: 4,
};
export default function ModalSimpleAction({
  title,
  msgBefore,
  msgOK,
  actionButtonText,
  onAction,
  onClose,
}) {
  const [state, setState] = useState(STATE.BEFORE);
  const [error, setError] = useState();
  const translation = useTranslation();

  function handleOnClose() {
    if (typeof onClose === 'function') {
      return onClose();
    }
  }

  async function handleSendButton() {
    setState(STATE.LOADING);
    try {
      await onAction();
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
          ? <Text>{msgBefore}</Text>
          : state === STATE.OK
            ? <Text>{msgOK}</Text>
            : <Text color="red">{error}</Text>
        }
      </div>
      <div className={style.buttonContainer}>
        { state === STATE.LOADING
          ? <Loader size={24} />
          : state === STATE.BEFORE
            ? (<>
              <Button type="small" onClick={handleOnClose}>
                {translation.button.cancel}
              </Button>
              <Button type="small" onClick={handleSendButton}>
                {actionButtonText}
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
