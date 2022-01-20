import "app/assets/style/_style.scss";
import "app/assets/style/_bootstrap-override.scss";
import "app/assets/style/_googlemap-override.scss";

import { ProvideAuth } from "app/context";

export default function Wallburners({ Component, pageProps }) {
  return (
    <ProvideAuth>
      <Component {...pageProps} />
    </ProvideAuth>
  );
}
