import React, { createContext, useContext, useEffect, useState } from "react";
import { userService } from "app/services";
import { useRouter } from "next/router";
import { Api, Constants, Regexp } from "app/utils";
import { Button, InputText, Loader, Modal, Text } from "app/components";
import useTranslation from "i18n";

const authContext = createContext();

export function useAuth() {
  return useContext(authContext);
}

function useProvideAuth() {
  // The current user object
  const [user, setUser] = useState({});
  const { locale } = useRouter();

  useEffect(() => {
    localStorage.setItem(Constants.WB_LANGUAGE, locale);
    (async function () {
      try {
        let _user = userService.getStoredUser();
        if (_user?.ethAddr) {
          let ethAddr = await userService.getCurrentWalletAddress();

          if (ethAddr && _user.ethAddr?.toLowerCase() === ethAddr.toLowerCase()) {
            setUser(userService.getStoredUser());
          }
        }
      } catch (error) {
        console.error("Can't retrieve user from local storage", error);
      }
    })();

    if (window.ethereum) {
      window.ethereum.on("accountsChanged", function () {
        userService.logout();
        setUser({});
      });
    }
  }, []);

  return {
    user,
    setUser,
  };
}

export function ProvideAuth({ children }) {
  const auth = useProvideAuth();
  const translation = useTranslation();
  const [password, setPassword] = useState();
  const [showModal, setShowModal] = useState(false);
  const [disabled, setDisabled] = useState(false);
  const [loading, setLoading] = useState(false);
  const [promise, setPromise] = useState({});
  const [error, setError] = useState();

  Api().authCallback = () => new Promise((resolve, reject) => {
    setShowModal(true);
    setLoading(false);
    setPassword();
    setError();
    setPromise({resolve, reject});
  });

  function handleClose() {
    setShowModal(false);
    setDisabled(false);
    promise.reject(translation.message.invalidLogin);
  }

  async function handlePassword() {
    try {
      setDisabled(true);
      setLoading(true);
      await userService.loginWithPassword(auth.user.email, password);
      promise.resolve();
      setShowModal(false);
    } catch (error) {
      setDisabled(false);
      setLoading(false);
      setPassword();
      setError(translation.message.invalidLogin);
    }
  }

  function handleToto(name, value) {
    setPassword(value);
    if (value && value.length > 0) {
      setError();
    }
  }

  return (<authContext.Provider value={auth}>
    {children}
    {showModal &&
      <Modal title={translation.modalPassword.title} onClose={handleClose}>
        <Text>{translation.modalPassword.text}</Text>
        <InputText
          required
          type="password"
          label={translation.password}
          regexp={Regexp.password}
          onError={ (isErr) => setDisabled(isErr) }
          onChange={handleToto}
          error={translation.message.formPasswordSize}
        />
        {error && <div><Text color="red">{error}</Text></div>}
        {loading ? <Loader /> : (
          <Button onClick={handlePassword} disabled={disabled} >
            {translation.button.confirm}
          </Button>
        )}
      </Modal>
    }
  </authContext.Provider>);
}
