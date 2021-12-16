import React, { createContext, useContext, useEffect, useState } from "react";
import { Constants } from "app/utils";
import { userService } from "../services";

const authContext = createContext();

export function useAuth() {
  return useContext(authContext);
}

function useProvideAuth() {
  // The current user object
  const [user, setUser] = useState({});

  useEffect(() => {
    try {
      setUser(JSON.parse(localStorage.getItem(Constants.WB_USER)));
    } catch (error) {
      console.error("Can't retrieve user from local storage", error);
    }
    if (window.ethereum) {
      window.ethereum.on("accountsChanged", function (accounts) {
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
