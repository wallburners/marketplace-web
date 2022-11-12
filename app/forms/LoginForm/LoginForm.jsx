import { InputText, Text } from "app/components";
import style from "./LoginForm.module.scss";
import { useEffect } from "react";
import useTranslation from "i18n";
import { useForm } from "app/hooks";
import { Constants } from "../../utils";

export default function LoginForm({ onChange }) {
  const translation = useTranslation();
  const { data, setData, getInputProps } = useForm({
    email: undefined,
    password: undefined,
  });

  useEffect(() => {
    onChange(data);
  }, [data]);

  return (
    <div>
      <div className={style.container}>
        <div className={style.rowContainer}>
          <InputText required label={translation.email} {...getInputProps("email")} />
        </div>
        <div className={style.rowContainer}>
          <InputText type="password" label={translation.password} {...getInputProps("password")} />
        </div>
      </div>
    </div>
  );
}
