import "app/assets/style/_style.scss";
import "app/assets/style/_bootstrap-override.scss";
import "app/assets/style/_googlemap-override.scss";
import "react-toastify/dist/ReactToastify.min.css";

import { ProvideAuth, SkinContext } from "app/context";
import { ToastContainer } from "react-toastify";
import { createContext, useState, useEffect } from "react";
import App from "next/app";

export default function Wallburners({ Component, pageProps, skin }) {
  useEffect(() => {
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
  const props = await App.getInitialProps(context);
  let _skin = 'wallburners-art';
  if (context.ctx.req.headers.host.match(/99cameras\.club/)) {
    _skin = 'cameras-club';
  } else if (context.ctx.req.headers.host.match(/personalnft\.io/)) {
    _skin = 'pnft-io';
  }
  return { skin: _skin, ...props };
};
