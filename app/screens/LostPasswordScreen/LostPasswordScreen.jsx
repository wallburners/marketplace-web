import { useEffect, useState } from "react";
import { userService } from "app/services";
import Link from "next/link";
import {
  Button,
  Header,
  InputText,
  Loader,
  Modal,
  Text,
} from "app/components";
import { useForm } from "app/hooks";
import style from "./LostPasswordScreen.module.scss";
import { Regexp } from "app/utils";
import useTranslation from "i18n";

export default function LostPasswordScreen({ token }) {
  const [loading, setLoading] = useState(false);
  const [disabled, setDisabled] = useState(true);
  const [error, setError] = useState();
  const [complete, setComplete] = useState(false);
  const { data, setData, getInputProps } = useForm({ password: "" });
  const translation = useTranslation();

  async function handleReset() {
    setLoading(true);
    try {
      const { email } = await userService.resetPassword(token, data.password);
      const user = await userService.loginWithPassword(email, data.password);
      setComplete(true);
    } catch (err) {
      if (err.message = userService.INVALID_TOKEN) {
        setError(translation.lostPassword.invalidToken);
      } else {
        setError(err.message);
      }
    }
    setLoading(false);
  }

  return (<>
    <Header />
    <Modal title={translation.lostPassword.modalTitle} closable={false}>
      { complete 
        ? (<>
          <Text>{translation.lostPassword.newPasswordOK} </Text>
          <Link href="/me">
            <Text color="highlight">{translation.lostPassword.go2Profile}</Text>
          </Link>
        </>)
        : (<>
          <Text>{translation.lostPassword.withToken}</Text>
            <InputText
              required
              type="password"
              label={translation.password}
              regexp={Regexp.password}
              onError={ (isErr) => setDisabled(isErr || data.password === "") }
              error={translation.message.formPasswordSize}
              {...getInputProps("password")}
            />
          {error && <div><Text color="red">{error}</Text></div>}
          <div className={style.buttonContainer}>
            { loading
              ? <Loader size={24} />
              : <Button type="small" onClick={handleReset} disabled={disabled}>
                  {translation.lostPassword.resetAction}
                </Button>
            }
          </div>
        </>)
      }
    </Modal>
  </>);
}
