import style from "./Header.module.scss";
import Image from "next/image";
import { Constants } from "app/utils";
import Logo from "app/assets/img/logo_wallburner.png";
import LogoMobile from "app/assets/img/logo_wallburner_unowned.png";
import Link from "next/link";
import { Icon, Text } from "app/components";
import { useEffect, useState } from "react";
import { LanguageSwitch, Menu } from "./components";
import useTranslation from "i18n";

const BG_COLOR = "rgba(0, 0, 0, 0)";

export default function Header({ fade = false, background = BG_COLOR }) {
  const [showMenu, setShowMenu] = useState(false);
  const [backgroundColor, setBackgroundColor] = useState(fade ? "" : background);

  const translation = useTranslation();

  useEffect(() => {
    const token = localStorage.getItem(Constants.WB_AUTH_TOKEN);
    if (token !== undefined) {
      document.cookie = `Authorization=${encodeURIComponent(token)};Path=/`;
    }
    if (fade) {
      function onScroll() {
        let opacity = Math.min(window.scrollY / 100, 1);
        if (opacity > 0.3) {
          opacity = 0.3;
        }
        setBackgroundColor(`rgba(0, 0, 0, ${opacity})`);
      }
      window.addEventListener("scroll", onScroll);
      return () => window.removeEventListener("scroll", onScroll);
    }
  }, []);

  return (
    <>
      {showMenu && <Menu onClose={() => setShowMenu(false)} />}
      <header className={`${style.container} ${fade && style.noFade}`} style={{ backgroundColor }}>
        <div className={style.inner}>
          <a className={style.containerLogo} href="/">
            <div className={style.logoDesktop}>
              <Image src={Logo} layout="fill" objectFit="contain" objectPosition="bottom" />
            </div>
            <div className={style.logoMobile}>
              <Image src={LogoMobile} layout="fill" objectFit="contain" objectPosition="bottom" />
            </div>
          </a>
          <div className={style.containerRight}>
            <div className={style.options}>
              <Text type="bold">{translation.gettingStarted}</Text>
            </div>

            <Icon name="menu" pointer onClick={() => setShowMenu(true)} />
          </div>
        </div>
      </header>
    </>
  );
}
