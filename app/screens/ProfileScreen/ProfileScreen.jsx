import { useMemo, useState } from "react";
import Image from "next/image";
import { userService } from "app/services";
import { ButtonWithIcon, Container, Header, Text } from "app/components";
import style from "./ProfileScreen.module.scss";
import { Utils } from "app/utils";
import Avatar from "app/assets/img/avatar_big.png";
import { BurnsTable, ModalEditProfile } from "./components";
import useTranslation from "i18n";

export default function ProfileScreen() {
  const [me, setMe] = useState();
  const translation = useTranslation();
  const [showModalEditProfile, setShowModalEditProfile] = useState(false);

  useMemo(() => {
    (async function () {
      let me = await userService.getMe();
      setMe(me);
    })();
  }, []);

  function renderEmpty() {
    if (!me) {
      return <></>;
    }
  }

  function renderDescriptionAndSocial() {
    return (
      <>
        <Text>
          <div dangerouslySetInnerHTML={{ __html: me.description || "" }} />
        </Text>
        <div className={style.socialContainer}>
          <ButtonWithIcon type="small-outlined-muted" icon="plus" iconSize={16}>
            <Text type="small">glafont</Text>
          </ButtonWithIcon>
          <ButtonWithIcon type="small-outlined-muted" icon="twitter" iconSize={16}>
            <Text type="small">glafont</Text>
          </ButtonWithIcon>
        </div>
      </>
    );
  }

  function renderProfile() {
    if (me) {
      return (
        <>
          {showModalEditProfile && <ModalEditProfile onClose={() => setShowModalEditProfile(false)} />}
          <div className={style.headerContainer}>
            <Container>
              <div className={style.headerWrapper}>
                <div className={style.avatarAndNameContainer}>
                  <div className={style.avatarContainer}>
                    <Image layout="fixed" src={Avatar} width={110} height={110} />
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
            <Container>
              <BurnsTable />
            </Container>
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
