import { Button, Modal } from "app/components";
import style from "./ModalCreateCollector.module.scss";
import { useState } from "react";
import { userService } from "app/services";
import { Constants } from "app/utils";
import { useAuth } from "app/context";
import { CreateCollectorForm } from "app/forms";

export default function ModalCreateCollector({ onClose }) {
  const { setUser } = useAuth();
  const [data, setData] = useState();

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
        <CreateCollectorForm onChange={data => setData(data)} />
        <div className={style.buttonContainer}>
          <Button type="large" submit>Créer un compte</Button>
        </div>
      </form>
    </Modal>
  );
}
