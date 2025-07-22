import style from "./Header.module.scss";
import Image from "next/image";
import { Constants } from "app/utils";
import { Icon, Menu, Text } from "app/components";
import { useEffect, useState } from "react";
import getConfig from 'next/config';
import useTranslation from "i18n";
import { useSkin } from "app/context";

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
        setBackgroundColor(`rgba(var(--pnft-header-background, var(--pnft-background)), ${opacity})`);
      }
      window.addEventListener("scroll", onScroll);
      return () => window.removeEventListener("scroll", onScroll);
    }
  }, []);

  const { publicRuntimeConfig } = getConfig();
  const env = publicRuntimeConfig.APP_ENV;
  let Logo = require(`app/assets/img/logo/${skin}.png`);
  try {
    Logo = require(`app/assets/img/logo/${env}-${skin}.png`);
  } catch (err) {
    // Logo not redefined for environement.
  }
  let LogoMobile = Logo;
  try {
    LogoMobile = require(`app/assets/img/logo/${env}-${skin}_mobile.png`);
  } catch (err) {
    // Logo not redefined for environement.
  }
  try {
    LogoMobile = require(`app/assets/img/logo/${skin}_mobile.png`);
  } catch (err) {
    // No mobile specific logo. Generic one will be used
  }
  const styleMode = {
    grey: style.grey,
    greyOnComputer: style.greyOnComputer,
    fade: style.noFade,
  }[mode];
  const hdrClass = [
    style.container,
    styleMode,
    style[skin],
  ].join(" ");

  return (
    <>
      {showMenu && <Menu onClose={() => setShowMenu(false)} />}
      <header
        className={hdrClass}
        style={{ backgroundColor }}
      >
        <div className={style.inner}>
          <a className={style.containerLogo} href={translation.homeUrl}>
            <div className={style.logoDesktop}>
              <Image src={Logo} layout="fill" objectFit="contain"/>
            </div>
            <div className={style.logoMobile}>
              <Image src={LogoMobile} layout="fill" objectFit="contain"/>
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
