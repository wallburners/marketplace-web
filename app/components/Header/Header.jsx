import style from "./Header.module.scss";
import Image from "next/image";
import Logo from "app/assets/img/logo_wallburner.png";
import Link from "next/link";
import { Icon, Text, UserWithIcon } from "app/components";
import { useEffect, useState } from "react";
import { ModalCreateCollector } from "./components";
import { userService } from "app/services";
import { useAuth } from "app/context";
import useTranslation from "i18n";
import { useRouter } from "next/router";

const BG_COLOR = "rgba(36, 37, 37, 1)";

export default function Header({ fade = false }) {
  const [showModalCreateCollector, setShowModalCreateCollector] = useState(false);
  const [backgroundColor, setBackgroundColor] = useState(fade ? "" : BG_COLOR);
  const { user, setUser } = useAuth();
  const router = useRouter();
  const translation = useTranslation();

  async function handleLogin() {
    try {
      userService.isMetaMaskInstalled();
      let login = await userService.login();
      setUser(login);
    } catch (error) {
      if (error.message === userService.NO_COLLECTOR) {
        setShowModalCreateCollector(true);
      } else if (error.message === userService.NO_METAMASK) {
        alert(translation.message.noMetaMask);
      }
    }
  }

  function handleOnClickUsername() {
    router.push("/me");
    /*await userService.logout();
    setUser({});*/
  }

  function renderConnexion() {
    if (user?.id) {
      return (
        <div className={style.containerUser} onClick={handleOnClickUsername}>
          <UserWithIcon name={user.name} />
        </div>
      );
    }
    return (
      <div className={style.login} onClick={handleLogin}>
        <Icon name="user" />
        <Text type="bold">{translation.login}</Text>
      </div>
    );
  }

  useEffect(() => {
    if (fade) {
      function onScroll() {
        let opacity = Math.min(window.scrollY / 100, 1);
        setBackgroundColor(`rgba(36, 37, 37, ${opacity})`);
      }
      window.addEventListener("scroll", onScroll);
      return () => window.removeEventListener("scroll", onScroll);
    }
  }, []);

  return (
    <>
      {showModalCreateCollector && <ModalCreateCollector onClose={() => setShowModalCreateCollector(false)} />}
      <header className={`${style.container} ${fade && style.noFade}`} style={{ backgroundColor }}>
        <div className={style.inner}>
          <Link href="/">
            <a className={style.containerLogo}>
              <Image src={Logo} layout="fill" objectFit="contain" />
            </a>
          </Link>
          <div className={style.containerRight}>
            <div className={style.text}>
              <Text type="bold">{translation.gettingStarted}</Text>
            </div>
            {renderConnexion()}
          </div>
        </div>
      </header>
    </>
  );
}
