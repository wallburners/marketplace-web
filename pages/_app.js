import "app/assets/style/_style.scss";
import { ProvideAuth } from "app/context";

export default function Wallburners({ Component, pageProps }) {
  return (
    <ProvideAuth>
      <Component {...pageProps} />
    </ProvideAuth>
  );
}
