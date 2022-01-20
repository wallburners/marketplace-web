import { Button, Modal } from "app/components";
import { EditProfileForm } from "app/forms";
import { useState } from "react";
import useTranslation from "i18n";
import { useAuth } from "app/context";
import { userService } from "app/services";
import style from "./ModalEditProfile.module.scss";

export default function ModalEditProfile({ onClose }) {
  const [data, setData] = useState();
  const translation = useTranslation();
  const { user } = useAuth();

  async function handleOnEditProfile(e) {
    e.preventDefault();
    try {
      await userService.updateCollector(user.id, data);
      await updateSocialMedia();
    } catch (error) {
      console.error("Can't update collector", error);
    }
  }

  async function updateSocialMedia() {
    if (data.social) {
      Object.keys(data.social)?.map(async key => {
        try {
          await userService.updateCollectorSM(user.id, data.social[key], key);
        } catch (error) {
          console.error("Can't update social media : " + data.social[key], error);
        }
      });
    }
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
