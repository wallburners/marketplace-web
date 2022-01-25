import { InputText, Text } from "app/components";

import { useEffect } from "react";
import useTranslation from "i18n";
import { useForm } from "app/hooks";
import { Regexp } from "app/utils";
import style from "../CreateCollectorForm/CreateCollectorForm.module.scss";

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
            En cochant cette case, j’accepte les <Text color="orange">conditions de vente de Wallburners</Text>
          </label>
        </Text>
      </div>
    </div>
  );
}
