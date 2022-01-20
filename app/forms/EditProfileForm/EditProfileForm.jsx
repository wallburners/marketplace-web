import { InputText, Text } from "app/components";
import style from "./EditProfileForm.module.scss";
import { useEffect } from "react";
import useTranslation from "i18n";
import { useForm } from "app/hooks";
import { useRouter } from "next/router";

export default function EditProfileForm({ initialState, onChange }) {
  const translation = useTranslation();
  const { locale } = useRouter();
  const { data, getInputProps } = useForm(initialState);

  useEffect(() => {
    onChange(data);
  }, [data]);

  return (
    <div>
      <div className={style.container}>
        <Text type="h4">{translation.userInformations}</Text>
        <div className={style.rowContainer}>
          <InputText label={translation.firstname} {...getInputProps("name")} />
        </div>
        <div className={style.rowContainer}>
          <InputText required label={translation.email} {...getInputProps("email")} />
        </div>
        <div className={style.rowContainer}>
          <InputText type="textarea" label={translation.description} {...getInputProps(`rawdescription.${locale}`)} />
        </div>
        <div className={style.colContainer}>
          <InputText label={translation.socials} icon="instagram" {...getInputProps("social.instagram")} />
          <InputText label="&nbsp;" icon="twitter" {...getInputProps("social.twitter")} />
        </div>
      </div>
    </div>
  );
}
