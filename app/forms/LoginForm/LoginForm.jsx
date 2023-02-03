import { InputText, ModalLostPassword, Text } from "app/components";
import style from "./LoginForm.module.scss";
import { useEffect, useState } from "react";
import useTranslation from "i18n";
import { useForm } from "app/hooks";
import { Constants, Regexp } from "app/utils";

export default function LoginForm({ onChange, withEmail = true }) {
  const translation = useTranslation();
  const [showLostPassword, setShowLostPassword] = useState(false);
  const { data, setData, getInputProps } = useForm({
    email: "",
    password: "",
  });
  const [valid, setValid] = useState(false);

  useEffect(() => {
    onChange({valid, ...data});
  }, [valid, data]);

  return (<>
    { showLostPassword &&
      <ModalLostPassword onClose={ () => setShowLostPassword(false) } />
    }
    <div className={style.container}>
      <div className={style.rowContainer}>
        { withEmail &&
          <InputText
            required
            label={translation.email}
            regexp={Regexp.email}
            onError={ (isError) => setValid(!isError && data.email !== "") }
            error={translation.message.formEmailInput}
            {...getInputProps("email")}
          />
        }
      </div>
      <div className={style.rowContainer}>
        <InputText
          required
          type="password"
          label={translation.password}
          regexp={Regexp.password}
          onError={ (isError) => setValid(!isError && data.password !== "") }
          error={translation.message.formPasswordSize}
          {...getInputProps("password")}
        />
      </div>
      <Text onClick={ () => setShowLostPassword(true) } color="orange">
        {translation.loginForm.lostPassword}
      </Text>
    </div>
  </>);
}
