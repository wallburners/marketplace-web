import { useMemo, useState } from "react";
import Image from "next/image";
import { userService } from "app/services";
import { ButtonWithIcon, Container, Header, Text, TextArea } from "app/components";
import style from "./ProfileScreen.module.scss";
import { Utils } from "app/utils";
import Avatar from "app/assets/img/avatar_big.png";
import { BurnsTable } from "./components";

export default function ProfileScreen() {
  const [me, setMe] = useState();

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

  function renderProfile() {
    if (me) {
      return (
        <>
          <div className={style.headerContainer}>
            <Container>
              <div className={style.headerWrapper}>
                <div className={style.avatarAndNameContainer}>
                  <div className={style.avatarContainer}>
                    <Image layout="fixed" src={Avatar} width={110} height={110} />
                  </div>
                  <div className={style.nameContainer}>
                    <Text type="h4">{me.name}</Text>
                    <Text>{me.email}</Text>
                    <Text type="mute">{Utils.truncate(me.ethAddr, 12)}</Text>
                  </div>
                </div>
                <div className={style.descriptionAndSocialContainer}>
                  <TextArea readOnly>{me.description}</TextArea>
                  <div className={style.socialContainer}>
                    <ButtonWithIcon type="small-outlined-muted" icon="plus" iconSize={16}>
                      <Text type="small"> glafont</Text>
                    </ButtonWithIcon>
                    <ButtonWithIcon type="small-outlined-muted" icon="twitter" iconSize={16}>
                      <Text type="small"> glafont</Text>
                    </ButtonWithIcon>
                  </div>
                </div>
                <div>
                  <ButtonWithIcon type="small-outlined" iconSize={18} responsive icon="pencil">
                    Editer le profil
                  </ButtonWithIcon>
                </div>
              </div>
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
