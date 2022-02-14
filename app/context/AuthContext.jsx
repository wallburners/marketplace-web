import React, { createContext, useContext, useEffect, useState } from "react";
import { userService } from "app/services";

const authContext = createContext();

export function useAuth() {
  return useContext(authContext);
}

function useProvideAuth() {
  // The current user object
  const [user, setUser] = useState({});

  useEffect(() => {
    (async function () {
      try {
        let _user = userService.getStoredUser();
        if (_user.ethAddr) {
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
  return <authContext.Provider value={auth}>{children}</authContext.Provider>;
}
