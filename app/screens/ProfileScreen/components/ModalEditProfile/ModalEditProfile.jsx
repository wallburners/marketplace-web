import { Button, Modal } from "app/components";
import { EditProfileForm } from "app/forms";
import { useState } from "react";
import style from "./ModalEditProfile.module.scss";
import useTranslation from "i18n";
import { useAuth } from "app/context";

export default function ModalEditProfile({ onClose }) {
  const [data, setData] = useState();
  const translation = useTranslation();
  const { user } = useAuth();

  function handleOnEditProfile(e) {
    e.preventDefault();
  }

  return (
    <Modal onClose={onClose} title={translation.modalEditProfile.title}>
      <form onSubmit={handleOnEditProfile}>
        <EditProfileForm initialState={user} onChange={data => setData(data)} />
        <div className={style.buttonContainer}>
          <Button type="large"> {translation.button.validate}</Button>
        </div>
      </form>
    </Modal>
  );
}
