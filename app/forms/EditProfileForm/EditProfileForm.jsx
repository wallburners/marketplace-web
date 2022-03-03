import { InputText, Text } from "app/components";
import style from "./EditProfileForm.module.scss";
import { useEffect } from "react";
import useTranslation from "i18n";
import { useForm } from "app/hooks";
import { Regexp } from "app/utils";

export default function EditProfileForm({ initialState, onChange, onError }) {
  const translation = useTranslation();
  const { data, getInputProps } = useForm(initialState);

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
            regexp={Regexp.email}
            error={translation.message.formEmailInput}
            onError={onError}
            required
            label={translation.email}
            {...getInputProps("email")}
          />
        </div>
        <div className={style.rowContainer}>
          <InputText type="textarea" label={translation.description} {...getInputProps("rawdescription")} />
        </div>

        <div className={style.socialLabel}>
          <Text>{translation.socials}</Text>
        </div>

        <div className={style.colContainer}>
          <InputText icon="instagram" {...getInputProps("social.instagram")} />
          <InputText icon="twitter" {...getInputProps("social.twitter")} />
        </div>
        <div className={style.colContainer}>
          <InputText icon="facebook" {...getInputProps("social.facebook")} />
          <InputText icon="linkedin" {...getInputProps("social.linkedin")} />
        </div>
        <div className={style.colContainer}>
          <InputText icon="discord" {...getInputProps("social.discord")} />
          <div style={{ visibility: "hidden" }}>
            <InputText icon="discord" {...getInputProps("social.discord")} />
          </div>
        </div>
      </div>
    </div>
  );
}
