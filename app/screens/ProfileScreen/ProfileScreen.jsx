import { useEffect, useState } from "react";
import Image from "next/image";
import { userService } from "app/services";
import { ButtonWithIcon, Container, Description, Header, SocialButtons, Text } from "app/components";
import style from "./ProfileScreen.module.scss";
import { Utils } from "app/utils";
import Avatar from "app/assets/img/avatar_big.png";
import { BurnsTable, ModalEditProfile } from "./components";
import useTranslation from "i18n";
import { useRouter } from "next/router";
import { useAuth } from "app/context";

export default function ProfileScreen() {
  const [me, setMe] = useState();
  const { setUser } = useAuth();
  const router = useRouter();
  const translation = useTranslation();
  const [showModalEditProfile, setShowModalEditProfile] = useState(false);

  async function load() {
    try {
      let me = await userService.getMe();
      if (!me) {
        await router.push("/");
      }
      setMe(me);
      setUser(me);
    } catch (error) {
      console.error("Can't get current collector information", error);
    }
  }

  useEffect(() => {
    if (window.ethereum) {
      window.ethereum.on("accountsChanged", function () {
        router.replace("/");
      });
    }
    load();
  }, []);

  async function handleOnEditSuccess() {
    setShowModalEditProfile(false);
    await load();
  }

  function renderEmpty() {
    if (!me) {
      return <></>;
    }
  }

  function renderDescriptionAndSocial() {
    return (
      <>
        <Description key={Utils.random(4)} truncHeight={150}>
          {me.description || ""}
        </Description>
        <div className={style.socialContainer}>
          <SocialButtons socials={me.social} />
        </div>
      </>
    );
  }

  function renderProfile() {
    if (me) {
      return (
        <>
          {showModalEditProfile && (
            <ModalEditProfile
              user={me}
              onSuccess={handleOnEditSuccess}
              onClose={() => setShowModalEditProfile(false)}
            />
          )}
          <div className={style.headerContainer}>
            <Container>
              <div className={style.headerWrapper}>
                <div className={style.avatarAndNameContainer}>
                  <div className={style.avatarContainer}>
                    <Image layout="responsive" src={Avatar} />
                  </div>
                  <div className={style.nameContainer}>
                    <Text type="h4">{Utils.truncate(me.name, 30)}</Text>
                    <Text>{Utils.truncate(me.email, 30)}</Text>
                    <Text type="mute">{Utils.truncate(me.ethAddr, 12)}</Text>
                  </div>
                </div>
                <div className={style.descriptionAndSocialContainer}>{renderDescriptionAndSocial()}</div>
                <div>
                  <ButtonWithIcon
                    type="small-outlined"
                    iconSize={18}
                    responsive
                    icon="pencil"
                    onClick={() => setShowModalEditProfile(true)}
                  >
                    {translation.button.editProfile}
                  </ButtonWithIcon>
                </div>
              </div>
              <div className={style.descriptionAndSocialContainerSM}>{renderDescriptionAndSocial()}</div>
            </Container>
          </div>
          <div className={style.bodyContainer}>
            <BurnsTable />
          </div>
        </>
      );
    }
  }

  return (
    <div className={style.container}>
      <Header />
      {renderEmpty()}
      {renderProfile()}
    </div>
  );
}
