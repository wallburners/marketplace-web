import style from "./Header.module.scss";
import Image from "next/image";
import { Constants } from "app/utils";
import { Icon, Menu, Text } from "app/components";
import { useEffect, useState } from "react";
import useTranslation from "i18n";
import { useSkin } from "app/context";

const BG_COLOR = "rgba(0, 0, 0, 0)";

export default function Header({ mode = "" }) {
  const [showMenu, setShowMenu] = useState(false);
  const [backgroundColor, setBackgroundColor] = useState("");
  const translation = useTranslation();
  const skin = useSkin();

  useEffect(() => {
    const token = localStorage.getItem(Constants.WB_AUTH_TOKEN);
    if (token !== undefined) {
      document.cookie = `Authorization=${encodeURIComponent(token)};Path=/`;
    }
    if (mode === "fade") {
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

  const Logo = require(`app/assets/img/logo/${skin}.png`);
  const LogoMobile = require(`app/assets/img/logo/${skin}_mobile.png`);
  let modeClass = "";
  if (mode === "grey") {
    modeClass = style.grey.toString();
  } else if (mode == "greyOnComputer") {
    modeClass = style.greyOnComputer.toString();
  }

  return (
    <>
      {showMenu && <Menu onClose={() => setShowMenu(false)} />}
      <header
        className={`${style.container} ${mode === "fade" && style.noFade} ${modeClass}`}
        style={{ backgroundColor }}
      >
        <div className={style.inner}>
          <a className={style.containerLogo} href={translation.homeUrl}>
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
