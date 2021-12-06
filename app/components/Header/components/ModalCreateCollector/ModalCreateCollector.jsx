import { Button, InputText, Modal, Text } from "app/components";
import style from "./ModalCreateCollector.module.scss";
import { useState } from "react";
import { userService } from "app/services";
import { Constants } from "app/utils";
import { useAuth } from "app/context";

export default function ModalCreateCollector({ onClose }) {
  const { user, setUser } = useAuth();

  const [data, setData] = useState({
    name: undefined,
    description: undefined,
    email: undefined,
  });

  function handleOnInputChange(name, value) {
    setData({
      ...data,
      [name]: value,
    });
  }

  async function handleOnCreateCollector(event) {
    event.preventDefault();
    try {
      let collector = await userService.createCollector(data);
      localStorage.setItem(Constants.WB_USER, JSON.stringify(collector));
      setUser(collector);
      onClose();
    } catch (error) {
      console.error(error);
    }
  }

  return (
    <Modal onClose={onClose} title="Création de compte Wallburners">
      <form onSubmit={handleOnCreateCollector}>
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
          <input id="cgu-checkbox" type="checkbox" />
          <Text>
            <label htmlFor="cgu-checkbox">
              En cochant cette case, j’accepte les <Text color="orange">conditions de vente de Wallburners</Text>
            </label>
          </Text>
        </div>
        <div className={style.buttonContainer}>
          <Button type="large">Créer un compte</Button>
        </div>
      </form>
    </Modal>
  );
}
