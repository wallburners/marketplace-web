import { InputSelect, InputText } from "app/components";
import style from "./AddressForm.module.scss";
import { useEffect } from "react";
import useTranslation from "i18n";
import { useForm } from "app/hooks";

const COUNTRIES = [
  {
    id: "FR",
    label: "France",
  },
];

export default function AddressForm({ initialState, onChange, onError }) {
  const translation = useTranslation();
  const { data, setData, getInputProps } = useForm(initialState);

  useEffect(() => {
    onChange(data);
  }, [data]);

  useEffect(() => {
    setData({ ...data, country: COUNTRIES[0].id });
  }, []);

  return (
    <div>
      <div className={style.container}>
        <div className={style.colContainer}>
          <InputText required label={translation.firstname} {...getInputProps("firstname")} />
          <InputText required label={translation.lastname} {...getInputProps("lastname")} />
        </div>
        <InputText required label={translation.address + " 1"} {...getInputProps("street1")} />
        <InputText label={translation.address + " 2"} {...getInputProps("street2")} />
        <div className={style.colContainer}>
          <InputText required label={translation.postalCode} {...getInputProps("postalcode")} />
          <InputText required label={translation.city} {...getInputProps("city")} />
        </div>
        <div className={style.colContainer}>
          <InputSelect
            required
            label={translation.country}
            onChange={(name, value) => setData({ ...data, country: value })}
          >
            {COUNTRIES.map(country => (
              <option value={country.id}>{country.label}</option>
            ))}
          </InputSelect>
        </div>
      </div>
    </div>
  );
}
