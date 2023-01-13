import "app/assets/style/_style.scss";
import "app/assets/style/_bootstrap-override.scss";
import "app/assets/style/_googlemap-override.scss";
import "react-toastify/dist/ReactToastify.min.css";

import { ProvideAuth, SkinContext } from "app/context";
import { ToastContainer } from "react-toastify";
import { useEffect } from "react";
import App from "next/app";
import { Domains, Routes } from "app/utils";

export default function Wallburners({ Component, pageProps, skin }) {
  useEffect(() => {
    Routes.API_URL(Domains.getConstant("API_URL"));
    document.getElementById("__next").className = skin;
  }, []);

  return (
    <ProvideAuth>
      <SkinContext.Provider value={skin}>
        <ToastContainer theme="colored" />
        <Component {...pageProps} />
      </SkinContext.Provider>
    </ProvideAuth>
  );
}

Wallburners.getInitialProps = async (context) => {
  const { host } = context.ctx.req.headers;
  const props = await App.getInitialProps(context);
  Routes.API_URL(Domains.getConstant("API_URL", host));
  return { skin: Domains.getSkin(host), ...props };
};
