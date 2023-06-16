import { InputText, Text } from "app/components";
import style from "./SellBurnForm.module.scss";
import { useEffect } from "react";
import useTranslation from "i18n";
import { useForm } from "app/hooks";
import { Domains, Regexp } from "app/utils";

export default function SellBurnForm({ onChange, onError, initialState = {} }) {
  const translation = useTranslation();
  const { data, setData, getInputProps } = useForm(initialState);

  useEffect(() => {
    onChange(data);
  }, [data]);

  return (
    <div className={style.container}>
      <InputText
        required
        onError={onError}
        label={translation.modalSellBurn.amountLabel}
        regexp={Regexp.eth}
        error={translation.message.formEthInput}
        {...getInputProps("amount")}
      />
      <div className={style.cguContainer}>
        <input required id="cgu-checkbox" type="checkbox" onChange={() => setData({ ...data, cgvcheck: true })} />
        <Text>
          <label htmlFor="cgu-checkbox">
            {translation.cgu.text1}{" "}
            <Text linkTo={Domains.getConstant("CGV_URL")} targetBlank color="highlight">
              {translation.cgu.text2}
            </Text>
          </label>
        </Text>
      </div>
    </div>
  );
}
