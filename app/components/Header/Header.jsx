import style from "./Header.module.scss";
import Image from "next/image";
import Logo from "app/assets/img/logo_wallburner.png";
import { Icon, Text, UserWithIcon } from "app/components";
import { useState } from "react";
import { ModalCreateCollector } from "./components";
import { userService } from "app/services";
import { useAuth } from "app/context";

export default function Header() {
  const [showModalCreateCollector, setShowModalCreateCollector] = useState(false);
  const { user, setUser } = useAuth();

  async function handleLogin() {
    try {
      userService.isMetaMaskInstalled();
      let login = await userService.login();
      setUser(login);
    } catch (error) {
      if (error.message === userService.NO_COLLECTOR) {
        setShowModalCreateCollector(true);
      } else if (error.message === userService.NO_METAMASK) {
        alert("Vous devez installer Metamask pour utiliser Wallburners");
      }
    }
  }

  async function handleLogout() {
    await userService.logout();
    setUser({});
  }

  function renderConnexion() {
    if (user?.id) {
      return (
        <div
          className={style.containerUser}
          onClick={() => {
            if (confirm("Déconnexion")) {
              handleLogout();
            }
          }}
        >
          <UserWithIcon name={user.ethAddr} />
        </div>
      );
    }
    return (
      <div className={style.login} onClick={handleLogin}>
        <Icon name="user" />
        <Text>Se connecter</Text>
      </div>
    );
  }

  return (
    <>
      {showModalCreateCollector && <ModalCreateCollector onClose={() => setShowModalCreateCollector(false)} />}
      <div className={style.headerContainer}>
        <div>
          <Image src={Logo} />
        </div>
        {renderConnexion()}
      </div>
    </>
  );
}
