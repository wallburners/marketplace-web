import { useEffect, useState } from "react";
import { userService } from "app/services";
import {
  Button,
  ButtonWithIcon,
  Container,
  Description,
  Header,
  Icon,
  Modal,
  ModalSimpleAction,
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
import Image from "next/image";

export default function ProfileScreen() {
  const { user, setUser } = useAuth();
  const [loaded, setLoaded] = useState(false);
  const translation = useTranslation();
  const [showModalEditProfile, setShowModalEditProfile] = useState(false);
  const [showModalCreateCollector, setShowModalCreateCollector] = useState(false);
  const [showModalVerifyEmail, setShowModalVerifyEmail] = useState(false);
  const { isMetaMaskInstalled } = useMetaMask();
  const [error, setError] = useState();

  function goHome() {
    window.location.href = translation.homeUrl;
  }

  useEffect(() => {
    if (user && Object.keys(user).length === 0) {
      // Changed metamask user resulting in a reset of user.
      goHome();
    }
    if (!loaded) {
      setLoaded(true);
      load();
    }
  }, [user]);

  async function load() {
    const me = await userService.getMe();
    if (me === undefined) {
      goHome();
    } else {
      setUser(me);
    }
  }
 
  async function handleOnEditSuccess() {
    setShowModalEditProfile(false);
    await load();
  }

  async function handleCollectorSaved() {
    setShowModalCreateCollector(false);
    await load();
  }

  async function triggerEmailVerif() {
    setShowModalVerifyEmail(true);
  }

  function renderEmpty() {
    return (<>{showModalCreateCollector &&
      <ModalCreateCollector onClose={handleCollectorSaved} />
    }</>);
  }

  function renderDescriptionAndSocial() {
    return (<>
      { user && Object.keys(user).length !== 0
        ? (
          <>
            <Description key={Utils.random(4)} truncHeight={150}>
              {user.description || ""}
            </Description>
            <div className={style.socialContainer}>
              <SocialButtons socials={user.social} />
            </div>
          </>
        ) : (
          <></>
        )
      }
    </>);
  }

  async function attachWallet() {
    // This will trigger metamask install if not present
    const installed = await isMetaMaskInstalled();
    if (installed) {
      try {
        const newUser = await userService.attachWallet();
        setUser(newUser);
      } catch (err) {
        console.error(err);
        if (err.message === userService.DUPLICATE_WALLET) {
          setError(translation.message.walletAlreadyInUse);
        } else {
          setError(err.message);
        }
      }
    }
  }

  function renderProfile() {
    if (user) {
      return (
        <>
          {showModalEditProfile && (
            <ModalEditProfile
              user={user}
              onSuccess={handleOnEditSuccess}
              onClose={() => setShowModalEditProfile(false)}
            />
          )}
          <div className={style.headerContainer}>
            <Container>
              <div className={style.headerWrapper}>
                <div className={style.avatarAndNameContainer}>
                  <div className={style.avatarContainer}>
                    <img src={user.img} alt={user.name} />
                  </div>
                  <div className={style.nameContainer}>
                    <Text type="h4">{Utils.truncate(user.name, 30)}</Text>
                    <Text>
                      {Utils.truncate(user.email, 30)}
                      { user.emailvalid
                        ? <Icon name="check" />
                        : <Icon name="unsafe-icon" pointer="true"
                                onClick={triggerEmailVerif}/>
                      }
                    </Text>
                    <Text type="mute">{Utils.truncate(user.ethAddr, 12)}</Text>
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
                  { !user.emailvalid &&
                    <Button type="small-outlined" onClick={triggerEmailVerif}>
                      {translation.button.verifEmail}
                    </Button>
                  }
                  { !user.ethAddr &&
                    <Button
                      type="small-outlined"
                      onClick={() => attachWallet(user)}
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
      {showModalCreateCollector && <ModalCreateCollector
        onClose={() => setShowModalCreateCollector(false)}
      />}
      {showModalVerifyEmail && <ModalSimpleAction
        title={translation.modalVerifyEmail.title}
        msgBefore={translation.modalVerifyEmail.before}
        msgOK={translation.modalVerifyEmail.messageSent}
        actionButtonText={translation.modalVerifyEmail.sendEmail}
        onAction={userService.sendValidationEmail}
        onClose={() => setShowModalVerifyEmail(false)}
      />}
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
