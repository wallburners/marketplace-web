import { useEffect, useState } from "react";
import { userService } from "app/services";
import { ButtonWithIcon, Container, Description, Header, SocialButtons, Text } from "app/components";
import style from "./ProfileScreen.module.scss";
import { Utils } from "app/utils";
import { BurnsTable, ModalEditProfile } from "./components";
import useTranslation from "i18n";
import { useMetaMask } from "app/hooks";
import { useRouter } from "next/router";
import { useAuth } from "app/context";
import { ModalCreateCollector } from "app/components/Header/components";

export default function ProfileScreen() {
  const [me, setMe] = useState();
  const { setUser } = useAuth();
  const router = useRouter();
  const translation = useTranslation();
  const [showModalEditProfile, setShowModalEditProfile] = useState(false);
  const [showModalCreateCollector, setShowModalCreateCollector] = useState(false);
  const { isMetaMaskInstalled } = useMetaMask();

  async function load() {
    try {
      let me = await userService.getMe();
      if (!me) {
        try {
          await isMetaMaskInstalled();
          me = await userService.login();
        } catch (error) {
          console.error("error");
          if (error.message === userService.NO_COLLECTOR) {
            setShowModalCreateCollector(true);
          }
        }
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
        window.location.href = '/';
      });
    }
    load();
  }, []);

  async function handleOnEditSuccess() {
    setShowModalEditProfile(false);
    await load();
  }

  async function handleCollectorSaved() {
    setShowModalCreateCollector(false);
    await load();
  }

  function renderEmpty() {
    if (!me) {
      return (
        <>
          {showModalCreateCollector
            && <ModalCreateCollector
                 onClose={handleCollectorSaved} />}
        </>
      );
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
                    <img src={me.img} />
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
        {showModalCreateCollector && <ModalCreateCollector onClose={() => setShowModalCreateCollector(false)} />}
        {renderEmpty()}
        {renderProfile()}
      </div>
  );
}
