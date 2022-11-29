import { useEffect, useState } from "react";
import { userService } from "app/services";
import {
  Button,
  ButtonWithIcon,
  Container,
  Description,
  Header,
  Modal,
  SocialButtons,
  Text,
} from "app/components";
import style from "./ProfileScreen.module.scss";
import { Utils } from "app/utils";
import { BurnsTable, ModalEditProfile } from "./components";
import useTranslation from "i18n";
import { useMetaMask } from "app/hooks";
import { useAuth } from "app/context";
import { ModalCreateCollector } from "app/components/Menu/components";

export default function ProfileScreen() {
  const [me, setMe] = useState();
  const { setUser } = useAuth();
  const translation = useTranslation();
  const [showModalEditProfile, setShowModalEditProfile] = useState(false);
  const [showModalCreateCollector, setShowModalCreateCollector] = useState(false);
  const { isMetaMaskInstalled } = useMetaMask();
  const [error, setError] = useState();

  function goHome() {
    window.location.href = "/";
  }

  async function load() {
    try {
      let me = await userService.getMe();
      if (!me) {
        goHome();
        return;
      }
      me.img = me.img + "?v=" + Utils.random(8);
      setMe(me);
      setUser(me);
    } catch (error) {
      console.error("Can't get current collector information", error);
    }
  }

  useEffect(() => {
    load();
  }, []);

  useEffect(() => {
    if (window.ethereum && me?.ethAddr) {
      window.ethereum.on("accountsChanged", goHome);
      return () => window.ethereum.removeAllListeners("accountsChanged");
    }
  }, [me]);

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
      return <>{showModalCreateCollector && <ModalCreateCollector onClose={handleCollectorSaved} />}</>;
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

  async function attachWallet() {
    // This will trigger metamask install if not present
    const installed = await isMetaMaskInstalled();
    if (installed) {
      try {
        const newUser = await userService.attachWallet();
        setMe(newUser);
      } catch (err) {
        console.error(err);
        setError(err.message);
      }
    }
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
                <div className={style.descriptionAndSocialContainer}>
                  {renderDescriptionAndSocial()}
                </div>
                <div className={style.buttonContainer}>
                  <ButtonWithIcon
                    type="small-outlined"
                    iconSize={18}
                    responsive
                    icon="pencil"
                    onClick={() => setShowModalEditProfile(true)}
                  >
                    {translation.button.editProfile}
                  </ButtonWithIcon>
                  { !me.ethAddr &&
                    <Button
                      type="small-outlined"
                      onClick={() => attachWallet(me)}
                    >
                      {translation.button.attachWallet}
                    </Button>
                  }
                </div>
              </div>
              <div className={style.descriptionAndSocialContainerSM}>
                {renderDescriptionAndSocial()}
              </div>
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
      <Header mode="grey" />
      {showModalCreateCollector && <ModalCreateCollector onClose={() => setShowModalCreateCollector(false)} />}
      {error &&
        <Modal onClose={ () => setError() }>
          <Text>{error}</Text>
        </Modal>
      }
      {renderEmpty()}
      {renderProfile()}
    </div>
  );
}
