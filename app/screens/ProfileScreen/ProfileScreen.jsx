import { useEffect, useState } from "react";
import { userService } from "app/services";
import {
  Button,
  ButtonWithIcon,
  Container,
  Description,
  Header,
  Icon,
  Login,
  Modal,
  ModalSimpleAction,
  SocialButtons,
  Text,
} from "app/components";
import style from "./ProfileScreen.module.scss";
import { Utils, Domains } from "app/utils";
import { BurnsTable, ModalEditProfile } from "./components";
import useTranslation from "i18n";
import { useAuth } from "app/context";
import Image from "next/image";
import { useRouter } from "next/router";

export default function ProfileScreen() {
  const { user, setUser } = useAuth();
  const [loaded, setLoaded] = useState(false);
  const translation = useTranslation();
  const [showModalEditProfile, setShowModalEditProfile] = useState(false);
  const [showModalVerifyEmail, setShowModalVerifyEmail] = useState(false);
  const [error, setError] = useState();
  const router = useRouter();

  useEffect(() => {
    if (user && Object.keys(user).length === 0) {
      // Changed metamask user resulting in a reset of user.
      setUser(null);
    }
    if (!loaded) {
      setLoaded(true);
      load();
    }
  }, [user]);

  async function load() {
    const me = await userService.getMe();
    setUser(me);
  }
 
  async function handleOnEditSuccess() {
    setShowModalEditProfile(false);
    await load();
  }

  async function triggerEmailVerif() {
    setShowModalVerifyEmail(true);
  }

  function renderDescriptionAndSocial() {
    return (<>
      { user
        ? (
          <>
            <Description key={Utils.random(4)}>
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
    try {
      const newUser = await userService.attachWallet();
      setUser(newUser);
    } catch (err) {
      console.error(err);
      if (err.message === userService.DUPLICATE_WALLET) {
        setError(translation.message.walletAlreadyInUse);
      } else if (err.message === userService.NO_METAMASK) {
        const url = Domains.getConstant("MMASK_DAPP_URL") + router.asPath;
        setError(translation.profile.noWalletOnAttach(url));
      } else {
        setError(err.message);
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
                    <div style={{
                      display: "grid",
                      gridTemplateColumns:" auto auto",
                    }}>
                      <div style={{
                        textOverflow: "ellipsis",
                        overflow: "hidden",
                      }}>
                        <Text>
                          {Utils.truncate(user.email, 30)}
                        </Text>
                      </div>
                      { user.emailvalid
                        ? <Icon name="check" />
                        : <Icon name="unsafe" pointer="true"
                                onClick={triggerEmailVerif}/>
                      }
                    </div>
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

  function renderLogin() {
    return (
      <div style={{ justifyContent: "center", display: "flex" }}>
        <div className={style.loginContainer}>
          <Login />
        </div>
      </div>
    );
  }

  return (
    <div className={style.container}>
      <Header mode="grey" />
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
          <Description>{error}</Description>
        </Modal>
      }
      {user ? renderProfile() : renderLogin()}
    </div>
  );
}
