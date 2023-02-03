import { Button, InputText, Loader, Modal, Text } from "app/components";
import style from "./ModalLostPassword.module.scss";
import { useState, useEffect } from "react";
import { Regexp, Routes } from "app/utils";
import { useForm } from "app/hooks";
import useTranslation from "i18n";
import { userService } from "app/services";

export default function ModalLostPassword({ onClose }) {
  const [loading, setLoading] = useState(false);
  const [complete, setComplete] = useState(false);
  const [error, setError] = useState();
  const [disabled, setDisabled] = useState(true);
  const { data, setData, getInputProps } = useForm({ email: "" });
  const translation = useTranslation();

  useEffect(() => {
    setError();
  }, [data]);

  function handleOnClose() {
    if (typeof onClose === 'function') {
      return onClose();
    }
  }

  async function handleSendButton() {
    setLoading(true);
    try {
      await userService.sendLostPasswordEmail(data.email);
      setLoading(false);
      setComplete(true);
    } catch (err) {
      if (err.message = userService.UNKNOWN_EMAIL) {
        setError(translation.lostPassword.invalidEmail);
      } else {
        setError(err.message);
      }
      setLoading(false);
    }
  }

  return (<>
    <Modal onClose={handleOnClose} title={translation.lostPassword.modalTitle}>
      <div>
        { complete
          ? <Text>{translation.lostPassword.emailSent}</Text>
          : <Text>{translation.lostPassword.beforeToken}</Text>
        }
      </div>
      { !complete &&
        <InputText
          required
          label={translation.email}
          regexp={Regexp.email}
          onError={ (isError) => setDisabled(isError || data.email === "") }
          error={translation.message.formEmailInput}
          {...getInputProps("email")}
        />
      }
      { error && <Text color="red">{error}</Text> }
      <div className={style.buttonContainer}>
        { loading
          ? <Loader size={24} />
          : complete
            ? <Button type="small" onClick={handleOnClose}>
                {translation.button.close}
              </Button>
            : <Button type="small" onClick={handleSendButton}
                      disabled={disabled}>
                {translation.lostPassword.sendMail}
              </Button>
        }
      </div>
    </Modal>
  </>);
}
