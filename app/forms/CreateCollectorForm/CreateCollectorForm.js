import { InputText, Text } from "app/components";
import style from "./CreateCollectorForm.module.scss";
import { useEffect } from "react";
import useTranslation from "i18n";
import { useForm } from "app/hooks";
import { Domains, Regexp } from "app/utils";

export default function CreateCollectorForm({ onChange, withPassword }) {
  const translation = useTranslation();
  const initForm = {
    name: "",
    description: "",
    email: "",
    cgvcheck: false,
  };
  if (withPassword) {
    initForm.password = "";
  }
  const { data, setData, getInputProps } = useForm(initForm);

  useEffect(() => {
    onChange(data);
  }, [data]);

  return (
    <div>
      <div className={style.container}>
        <Text type="h4">{translation.userInformations}</Text>
        <div className={style.rowContainer}>
          <InputText label={translation.lastname} {...getInputProps("name")} />
        </div>
        <div className={style.rowContainer}>
          <InputText
            required
            label={translation.email}
            regexp={Regexp.email}
            error={translation.message.formEmailInput}
            {...getInputProps("email")}
          />
        </div>
        { withPassword && (
          <div className={style.rowContainer}>
            <InputText
              required
              type="password"
              label={translation.password}
              regexp={Regexp.password}
              error={translation.message.formPasswordSize}
              {...getInputProps("password")}
            />
          </div>
        )}
        <div className={style.rowContainer}>
          <InputText
            type="textarea"
            label={translation.description}
            {...getInputProps("rawdescription")}
          />
        </div>
      </div>
      <hr className={style.hr} />
      <div className={style.cguContainer}>
        <input
          required
          id="cgu-checkbox"
          type="checkbox"
          onChange={() => setData({ ...data, cgvcheck: true })}
        />
        <Text>
          <label htmlFor="cgu-checkbox">
            {translation.cgu.text1}{" "}
            <Text linkTo={Domains.getConstant("CGV_URL")}
                  targetBlank color="orange">
              {translation.cgu.text2}
            </Text>
          </label>
        </Text>
      </div>
    </div>
  );
}
