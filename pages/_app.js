import "app/assets/style/_style.scss";
import "app/assets/style/_bootstrap-override.scss";
import "app/assets/style/_googlemap-override.scss";
import "react-toastify/dist/ReactToastify.min.css";

import { ProvideAuth } from "app/context";
import { ToastContainer } from "react-toastify";

export default function Wallburners({ Component, pageProps }) {
  return (
    <ProvideAuth>
      <ToastContainer theme="colored" />
      <Component {...pageProps} />
    </ProvideAuth>
  );
}
