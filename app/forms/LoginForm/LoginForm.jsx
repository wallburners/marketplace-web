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

  useEffect(() => {
    // Empty values are OK.
    const valid = ( Regexp.password.test(data.password))
      && ( !withEmail || Regexp.email.test(data.email) );
    onChange({valid, ...data});
  }, [data]);

  return (<>
    { showLostPassword &&
      <ModalLostPassword onClose={ () => setShowLostPassword(false) } />
    }
    <div className={style.container}>
      <div className={style.rowContainer}>
        { withEmail &&
          <InputText
            required
            autoComplete="email"
            label={translation.email}
            regexp={Regexp.email}
            error={translation.message.formEmailInput}
            {...getInputProps("email")}
          />
        }
      </div>
      <div className={style.rowContainer}>
        <InputText
          required
          type="password"
          autoComplete="current-password"
          label={translation.password}
          regexp={Regexp.password}
          error={translation.message.formPasswordSize}
          {...getInputProps("password")}
        />
      </div>
      <Text onClick={ () => setShowLostPassword(true) } color="highlight">
        {translation.loginForm.lostPassword}
      </Text>
      <button type="submit" style={{display: "none"}}/>
    </div>
  </>);
}
