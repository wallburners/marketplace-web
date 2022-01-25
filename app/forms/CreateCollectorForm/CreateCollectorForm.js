import { InputText, Text } from "app/components";
import style from "./CreateCollectorForm.module.scss";
import { useEffect } from "react";
import useTranslation from "i18n";
import { useForm } from "app/hooks";

export default function CreateCollectorForm({ onChange }) {
  const translation = useTranslation();
  const { data, setData, getInputProps } = useForm({
    name: undefined,
    description: undefined,
    email: undefined,
    cgvcheck: false,
  });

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
          <InputText required label={translation.email} {...getInputProps("email")} />
        </div>
        <div className={style.rowContainer}>
          <InputText type="textarea" label={translation.description} {...getInputProps("rawdescription")} />
        </div>
      </div>
      <hr />
      <div className={style.cguContainer}>
        <input required id="cgu-checkbox" type="checkbox" onChange={() => setData({ ...data, cgvcheck: true })} />
        <Text>
          <label htmlFor="cgu-checkbox">
            En cochant cette case, j’accepte les <Text color="orange">conditions de vente de Wallburners</Text>
          </label>
        </Text>
      </div>
    </div>
  );
}
