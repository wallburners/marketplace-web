import { InputText, Text } from "app/components";
import style from "./CreateCollectorForm.module.scss";
import { useEffect, useState } from "react";

export default function CreateCollectorForm({ onChange }) {
  const [data, setData] = useState({
    name: undefined,
    description: undefined,
    email: undefined,
    cgu: false,
  });

  function handleOnInputChange(name, value) {
    setData({
      ...data,
      [name]: value,
    });
  }

  useEffect(() => {
    onChange(data);
  }, [data]);

  return (
    <div>
      <div className={style.container}>
        <Text type="h4">Vos coordonnées</Text>
        <div className={style.colContainer}>
          <InputText name="name" label="Prénom" onChange={handleOnInputChange} />
          <InputText name="description" label="Nom" onChange={handleOnInputChange} />
        </div>
        <div className={style.rowContainer}>
          <InputText required name="email" label="Email" onChange={handleOnInputChange} />
        </div>
      </div>
      <hr />
      <div className={style.cguContainer}>
        <input required id="cgu-checkbox" type="checkbox" onChange={() => setData({ ...data, cgu: true })} />
        <Text>
          <label htmlFor="cgu-checkbox">
            En cochant cette case, j’accepte les <Text color="orange">conditions de vente de Wallburners</Text>
          </label>
        </Text>
      </div>
    </div>
  );
}
