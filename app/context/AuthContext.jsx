import React, { createContext, useContext, useEffect, useState } from "react";
import { Constants } from "app/utils";
import { userService } from "../services";
import { useRouter } from "next/router";

const authContext = createContext();

export function useAuth() {
  return useContext(authContext);
}

function useProvideAuth() {
  // The current user object
  const [user, setUser] = useState({});
  const router = useRouter();

  useEffect(() => {
    try {
      setUser(userService.getStoredUser());
    } catch (error) {
      console.error("Can't retrieve user from local storage", error);
    }
    if (window.ethereum) {
      window.ethereum.on("accountsChanged", function () {
        userService.logout();
        setUser({});
        if (router.pathname === "/me") {
          router.replace("/");
        }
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
