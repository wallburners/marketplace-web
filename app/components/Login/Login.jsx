import style from "./Login.module.scss";
import { useEffect, useState } from "react";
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

//  Attempts a login with MM then login/pwd, giving
// also the option to create an account.
export default function Login({ onDone }) {
  const [loading, setLoading] = useState(false);
  const [loginForm, setLoginForm] = useState(false);
  const [loginData, setLoginData] = useState({});
  const [loginMessage, setLoginMessage] = useState();
  const [showModalCreateCollector, setShowModalCreateCollector] = useState(false);

  const { user, setUser } = useAuth();
  const translation = useTranslation();
  const { isMetaMaskInstalled } = useMetaMask();
  const router = useRouter();

  async function handleLogin(e) {
    // No event when invoked from useEffect to login with MM
    if (e) {
      e.preventDefault();
    }
    setLoading(true);
    if (loginForm) {
      if (loginData.valid === true) {
        try {
          const user = await userService.loginWithPassword(
            loginData.email,
            loginData.password,
          );
          setUser(user);
          onDone();
          setLoginForm(false);
        } catch (error) {
          setLoginMessage(translation.message.invalidLogin);
        }
      }
    } else {
      try {
        const user = await userService.login();
        setUser(user);
        onDone();
      } catch (error) {
        if (error.message === userService.NO_COLLECTOR) {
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

  useEffect(handleLogin, []);

  function handleLoginDataChange(data) {
    setLoginData(data);
    //  This is called on reinit and we want to keep the message until the 
    // user types in something
    if (data.email || data.password) {
      setLoginMessage();
    }
  }

  function handleCloseModalCreateCollector() {
    setShowModalCreateCollector(false);
    onDone();
  }

  const lbStyle = loginData.valid === false ? style.loginButtonDisabled
    : style.loginButton;
  const lbTextColor = loginData.valid === false ? 'grey' : undefined;
  const mmaskUrl = Domains.getConstant("MMASK_DAPP_URL") + router.asPath;
  return (
    <>
      {showModalCreateCollector &&
        <ModalCreateCollector onClose={handleCloseModalCreateCollector} />
      }
      { loginForm
        ? <div className={style.noWalletDetected}>
          <Description>
            {translation.loginComponent.noWalletDetected(mmaskUrl)}
          </Description>
        </div>
        : <></>
      }
      <div className={style.connexionContainer}>
      <form onSubmit={handleLogin}>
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
              <Text>{translation.loginComponent.signupText}</Text>
              <Text onClick={() => setShowModalCreateCollector(true)}
                    color="highlight">
                {translation.loginComponent.signupLink}
              </Text>
            </div>)}
          </>
        )}
      </form>
      </div>
    </>
  );
}
