import style from "./Menu.module.scss";
import { useEffect, useRef, useState } from "react";
import { useAuth } from "app/context";
import {
  Description,
  Icon,
  Loader, 
  ModalCreateCollector, 
  Text,
} from "app/components";
import Link from "next/link";
import { useRouter } from "next/router";
import useTranslation from "i18n";
import { userService } from "app/services";
import { useMetaMask } from "app/hooks";
import { Domains, Utils } from "app/utils";
import { LoginForm } from "app/forms";
import { LanguageSwitch } from "./components";

export default function Menu({ onClose, getPageForLn }) {
  const [menuStyle, setMenuStyle] = useState({});
  const [loading, setLoading] = useState(false);
  const [loginForm, setLoginForm] = useState(false);
  const [loginData, setLoginData] = useState({});
  const [loginMessage, setLoginMessage] = useState();
  const [overlayStyle, setOverlayStyle] = useState({});
  const [showModalCreateCollector, setShowModalCreateCollector] = useState(false);

  const overlayRef = useRef();
  const { user, setUser } = useAuth();
  const translation = useTranslation();
  const { isMetaMaskInstalled } = useMetaMask();
  const router = useRouter();

  useEffect(() => {
    setMenuStyle({ right: 0 });
    setOverlayStyle({ backgroundColor: "rgba(23, 23, 23, 0.5)" });
    if (!document.body.classList.contains("menuOpened")) {
      document.body.classList.add("menuOpened");
    }

    return () => {
      document.body.classList.remove("menuOpened");
    };
  }, []);

  function handleOnClose(event) {
    if (event.target === overlayRef.current) {
      close();
    }
  }

  function close() {
    setMenuStyle({ right: "-320px" });
    setOverlayStyle({ backgroundColor: "rgba(0, 0, 0, 0.0)" });
    setTimeout(() => {
      onClose();
    }, 300);
  }

  async function handleLogout() {
    setLoading(true);
    try {
      await userService.logout();
      setUser({});
    } catch (error) {
      console.error("Can't logout user", error);
    }
    setLoading(false);
  }

  async function handleLogin() {
    setLoading(true);
    if (loginForm && loginData.valid === true) {
      try {
        const user = await userService.loginWithPassword(
          loginData.email,
          loginData.password,
        );
        setUser(user);
        setLoginForm(false);
      } catch (error) {
        setLoginMessage(translation.message.invalidLogin);
      }
    } else {
      try {
        const user = await userService.login();
        setUser(user);
      } catch (error) {
        if (error.message === userService.NO_COLLECTOR) {
          console.log(userService.isWalletAuthentified());
          setShowModalCreateCollector(true);
        } else {
          console.log(
            "Could not authenticate with Metamask, try email/pwd",
            error,
          );
          setLoginForm(true);
        }
      }
    }
    setLoading(false);
  }

  function handleLoginDataChange(data) {
    setLoginData(data);
    //  This is called on reinit and we want to keep the message until the 
    // user types in something
    if (data.email || data.password) {
      setLoginMessage();
    }
  }

  function renderUserOrConnexion() {
    if (user?.id) {
      return (
        <>
          <a className={style.userContainer} href="/me">
            <div className={style.avatar}>
              <img src={user.img} />
            </div>
            <Text type="h4">{Utils.truncate(user.name, 30)}</Text>
            <div>
              <Text type="mute">{Utils.truncate(user.ethAddr, 12)}</Text>
            </div>
          </a>
          <div className={style.connexionContainer}>
            <div className={style.loginButtonContainer}>
              <span className={style.logout} onClick={handleLogout}>
                <Text type="bold">{translation.logout}</Text>
              </span>
            </div>
          </div>
        </>
      );
    }

    const lbStyle = loginData.valid === false ? style.loginButtonDisabled
      : style.loginButton;
    const lbTextColor = loginData.valid === false ? 'grey' : undefined;
    const mmaskUrl = Domains.getConstant("MMASK_DAPP_URL") + router.asPath;
    return (
      <>
        { loginForm
          ? <div className={style.noWalletDetected}>
            <Description>
              {translation.menuLogin.noWalletDetected(mmaskUrl)}
            </Description>
          </div>
          : <div className={style.emptyAvatar}>
            <Icon name="user" size={32} />
          </div>
        }
        <div className={style.connexionContainer}>
          {loading ? (
            <Loader />
          ) : (
            <>
              { loginForm ? (
                <>
                  <LoginForm onChange={handleLoginDataChange} />
                  { loginMessage ? (
                    <Text type="small" color="red">{loginMessage}</Text>
                  ) : (
                    <></>
                  )}
                </>
              ) : (
                <>
                </>
              )}
              <div className={style.loginButtonContainer}>
                <span className={lbStyle} onClick={handleLogin}>
                  <Text type="bold" color={lbTextColor}>{translation.login}</Text>
                </span>
              </div>
              { loginForm && (<div className={style.createAccount}>
                <Text>{translation.menuLogin.signupText}</Text>
                <Text onClick={() => setShowModalCreateCollector(true)}
                      color="orange">
                  {translation.menuLogin.signupLink}
                </Text>
              </div>)}
            </>
          )}
        </div>
      </>
    );
  }

  return (
    <>
      {showModalCreateCollector && <ModalCreateCollector onClose={() => setShowModalCreateCollector(false)} />}
      <div ref={overlayRef} className={style.overlay} style={overlayStyle} onClick={handleOnClose}>
        <div className={style.container} style={menuStyle}>
          <div>
            <div className={style.closeContainer}>
              <Icon name="close" pointer onClick={close} />
            </div>
            <div className={style.userContainer}>{renderUserOrConnexion()}</div>
          </div>
          <div className={style.midContainer}>
            {translation.menu.map((menuItem, i) => (
              <div key={i}>
                <a href={menuItem.url}>
                  <Text type="h4">{menuItem.label}</Text>
                </a>
              </div>
            ))}
          </div>
          <div className={style.bottomContainer}>
            <LanguageSwitch getPageForLn={getPageForLn} />
            <div className={style.socialContainer}>
              <Link href="https://www.instagram.com/wallburners/">
                <a target="_blank" rel="noreferrer">
                  <Icon name="instagram" size={18} pointer />
                </a>
              </Link>
              <Link href="https://discord.gg/wallburners">
                <a target="_blank" rel="noreferrer">
                  <Icon name="discord" size={18} pointer />
                </a>
              </Link>
              <Link href="https://twitter.com/wallburnersart">
                <a target="_blank" rel="noreferrer">
                  <Icon name="twitter" size={18} pointer />
                </a>
              </Link>
            </div>
          </div>
        </div>
      </div>
    </>
  );
}
