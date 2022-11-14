import { Button, Error, InputImage, Modal, Text } from "app/components";
import { EditProfileForm } from "app/forms";
import { useState } from "react";
import useTranslation from "i18n";
import { userService } from "app/services";
import style from "./ModalEditProfile.module.scss";

export default function ModalEditProfile({ user, onSuccess, onClose }) {
  const [data, setData] = useState();
  const [avatar, setAvatar] = useState();
  const [formIsOnError, setFormIsOnError] = useState(false);
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState();

  const translation = useTranslation();

  async function handleOnEditProfile(e) {
    e.preventDefault();
    setLoading(true);
    try {
      data.avatarb64 = avatar;
      await userService.updateCollector(user.id, data);
      await updateSocialMedia();
      // Toast.success(translation.modalEditProfile.informationSaved)
      onSuccess();
    } catch (error) {
      console.error("Can't update collector", error);
      if (error.response?.data?.length) {
        setError(error.response.data[0].message);
      }
    }
    setLoading(false);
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
      <form className={style.formContainer} onSubmit={handleOnEditProfile}>
        <Text type="h4">{translation.userInformations}</Text>
        <InputImage label={translation.profilePicture} initialImage={user.img} onLoad={setAvatar} />
        <EditProfileForm initialState={user} onChange={setData} onError={setFormIsOnError} />
        <div className={style.buttonContainer}>
          {error && <Error>{error}</Error>}
          <Button type="large" loading={loading} disabled={formIsOnError}
                  submit >
            {translation.button.validate}
          </Button>
        </div>
      </form>
    </Modal>
  );
}
