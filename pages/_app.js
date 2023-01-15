import "app/assets/style/_style.scss";
import "app/assets/style/_bootstrap-override.scss";
import "app/assets/style/_googlemap-override.scss";
import "react-toastify/dist/ReactToastify.min.css";

import { ProvideAuth, SkinContext } from "app/context";
import { ToastContainer } from "react-toastify";
import { useEffect } from "react";
import App from "next/app";
import { Domains, Routes } from "app/utils";

export default function Wallburners({ Component, pageProps, wbr }) {
  Routes.API_URL(wbr.api);

  useEffect(() => {
    document.getElementById("__next").className = wbr.skin;
  }, []);

  return (
    <SkinContext.Provider value={wbr.skin}>
      <ProvideAuth>
        <ToastContainer theme="colored" />
        <Component {...pageProps} />
      </ProvideAuth>
    </SkinContext.Provider>
  );
}

Wallburners.getInitialProps = async (context) => {
  console.debug('Wallburners.getInitialProps');
  const host = context.ctx?.req?.headers?.host;
  const props = await App.getInitialProps(context);
  const apiURL = Routes.API_URL(Domains.getConstant("API_URL", host));
  return { wbr: { skin: Domains.getSkin(host), api: apiURL }, ...props };
};
