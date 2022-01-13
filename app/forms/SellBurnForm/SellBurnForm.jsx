import { InputText } from "app/components";

import { useEffect } from "react";
import useTranslation from "i18n";
import { useForm } from "../../hooks";

export default function SellBurnForm({ onChange, onError }) {
  const translation = useTranslation();
  const { data, getInputProps } = useForm();

  useEffect(() => {
    onChange(data);
  }, [data]);

  return (
    <div>
      <InputText
        required
        onError={onError}
        label={translation.modalSellBurn.amountLabel}
        regexp={/^[0-9]*\.?[0-9]*$/}
        error="La saisie doit être numérique, séparée par des points"
        {...getInputProps("amount")}
      />
    </div>
  );
}
