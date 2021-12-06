import style from "./Header.module.scss";
import Image from "next/image";
import Logo from "app/assets/img/logo_wallburner.png";
import { Button, Icon, Text } from "app/components";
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
    const options = [
      { value: "chocolate", label: "Chocolate" },
      { value: "strawberry", label: "Strawberry" },
      { value: "vanilla", label: "Vanilla" },
    ];

    if (user?.id) {
      return (
        <div className={style.logout}>
          <Text type="small">{user.ethAddr}</Text>
          <Button onClick={handleLogout}>Déconnexion</Button>
          {/* <button
            onClick={async () => {
              await Api().get("http://34.65.132.136/cheat/sendburn/" + user.ethAddr);
            }}
          >
            GET CHEAT BURN
          </button>
          <button
            onClick={async () => {
              await Api().put(
                Routes.URL_TRANSFER_BURN("0x0000000000000000000000000000000000000000000000000000000200000004")
              );
            }}
          >
            transfer
          </button>*/}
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
