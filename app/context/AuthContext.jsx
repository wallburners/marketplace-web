import React, { createContext, useContext, useEffect, useState } from "react";
import { userService } from "app/services";
import { useRouter } from "next/router";
import { Api, Constants, Regexp } from "app/utils";
import { LoginForm } from "app/forms";
import { Button, InputText, Loader, Modal, Text } from "app/components";
import useTranslation from "i18n";

const authContext = createContext();

export function useAuth() {
  return useContext(authContext);
}

function useProvideAuth() {
  // The current user object
  const [user, setAuthUser] = useState();
  const { locale } = useRouter();

  useEffect(() => {
    localStorage.setItem(Constants.WB_LANGUAGE, locale);
    (async function () {
      try {
        let _user = userService.getStoredUser();
        if (_user?.ethAddr) {
          let ethAddr = await userService.getCurrentWalletAddress();

          if (ethAddr && _user.ethAddr.toLowerCase() === ethAddr.toLowerCase()) {
            setAuthUser(_user);
          }
        } else if (_user?.id) {
          // This is an email/password user.
          setAuthUser(_user);
        }
      } catch (error) {
        console.error("Can't retrieve user from local storage", error);
      }
    })();

    if (window.ethereum) {
      function disconnectWallet() {
        if (userService.isWalletAuthentified()) {
          userService.logout();
          setUser({});
        }
      }
      window.ethereum.on("accountsChanged", disconnectWallet);
      window.ethereum.on("networkChanged", disconnectWallet);
    }
  }, []);

  function setUser(newUser) {
    if (user?.id === newUser?.id) {
      newUser.email = user.email;
    }
    setAuthUser(newUser);
  }

  return {
    user,
    setUser,
  };
}

export function ProvideAuth({ children }) {
  const auth = useProvideAuth();
  const translation = useTranslation();
  const [loginData, setLoginData] = useState({});
  const [showModal, setShowModal] = useState(false);
  const [disabled, setDisabled] = useState(false);
  const [loading, setLoading] = useState(false);
  const [promise, setPromise] = useState({});
  const [error, setError] = useState();

  Api().authCallback = () => new Promise((resolve, reject) => {
    setShowModal(true);
    setLoading(false);
    setDisabled(false);
    setLoginData({});
    setError();
    setPromise({resolve, reject});
  });

  function handleClose() {
    setShowModal(false);
    promise.reject(translation.message.invalidLogin);
  }

  async function handleLogin() {
    try {
      setDisabled(true);
      setLoading(true);
      const user = await userService.loginWithPassword(
        auth.user.email,
        loginData.password,
      );
      auth.setUser(user);
      promise.resolve();
      setShowModal(false);
    } catch (error) {
      console.error(error);
      setDisabled(false);
      setLoading(false);
      setLoginData({});
      setError(translation.message.invalidLogin);
    }
  }

  function handleLoginDataChange(data) {
    setLoginData(data);
    if (data.email || data.password) {
      setError();
    }
  }

  return (<authContext.Provider value={auth}>
    {children}
    {showModal &&
      <Modal title={translation.modalPassword.title} onClose={handleClose}>
        <Text>{translation.modalPassword.text}</Text>
        <LoginForm onChange={handleLoginDataChange} withEmail={false} />
        {error && <div><Text color="red">{error}</Text></div>}
        {loading ? <Loader /> : (
          <Button onClick={handleLogin} disabled={disabled} >
            {translation.button.confirm}
          </Button>
        )}
      </Modal>
    }
  </authContext.Provider>);
}
