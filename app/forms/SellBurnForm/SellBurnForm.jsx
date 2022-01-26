import { InputText, Text } from "app/components";
import style from "./SellBurnForm.module.scss";
import { useEffect } from "react";
import useTranslation from "i18n";
import { useForm } from "app/hooks";
import { Constants, Regexp } from "app/utils";

export default function SellBurnForm({ onChange, onError }) {
  const translation = useTranslation();
  const { data, setData, getInputProps } = useForm();

  useEffect(() => {
    onChange(data);
  }, [data]);

  return (
    <div>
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
            <Text linkTo={Constants.CGV_URL} targetBlank color="orange">
              {translation.cgu.text2}
            </Text>
          </label>
        </Text>
      </div>
    </div>
  );
}
