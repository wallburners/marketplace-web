import Head from "next/head";
import getConfig from 'next/config';
import { useSkin } from "app/context";

const SKIN_FAVICON = {
  'wallburners-art': {
    web: "https://wallburners.art/wp-content/uploads/2021/10/favicon.png",
    apple: "https://wallburners.art/wp-content/uploads/2021/10/apple-touch-icon.png",
  },
  'cameras-club': {
    web: "https://i0.wp.com/99cameras.club/wp-content/uploads/2022/09/cropped-99C_favicon.png?fit=32%2C32&ssl=1",
    apple: "https://i0.wp.com/99cameras.club/wp-content/uploads/2022/09/cropped-99C_favicon.png?fit=180%2C180&ssl=1",
  },
  'moonspace-io': {
    web: "/icon/moonspace-io-32.png",
    apple: "/icon/moonspace-io-180.png",
  },
  'papier3-be': {
    web: "https://papier3.be/wp-content/uploads/2025/05/cropped-Papier3.0_LogoPNG-1-32x32.png",
    apple: "https://papier3.be/wp-content/uploads/2025/05/cropped-Papier3.0_LogoPNG-1-180x180.png",
  },
  default: {
    web: "/icon/moonspace-io-32.png",
    apple: "/icon/moonspace-io-180.png",
  },
};

const ANALYTICS_ID = {
  default: "G-K29321BFM7",
  'cameras-club': "G-15MFFBC818",
};

const SITE_NAME = {
  default: "Wallburners",
  'cameras-club': "99 cameras club",
  'moonspace-io': "Moonspace",
  'papier3-be': "Papier3.0",
};

export default function Header(context) {
  const skin = useSkin();
  const favicon = SKIN_FAVICON[skin] ?? SKIN_FAVICON.default;
  const analytics = ANALYTICS_ID[skin] ?? ANALYTICS_ID.default;
  const siteName = SITE_NAME[skin] ?? SITE_NAME.default;
  const { title, description, imageUrl, pageUrl } = context;
  const { publicRuntimeConfig } = getConfig();
  const sqEnv = publicRuntimeConfig.APP_ENV === 'PROD' ? '' : 'sandbox.';
  return (
    <Head>
      <meta name="apple-mobile-web-app-status-bar-style" content="black-translucent" />
      <title>{title}</title>
      <meta name="description" content={description} />
      <meta property="og:title" content={title} />
      <meta property="og:type" content="website" />
      <meta property="og:image" content={imageUrl} />
      <meta name="twitter:card" content="summary_large_image" />
      <meta property="og:description" content={description} />
      <meta property="og:site_name" content={siteName} />
      <link rel="shortcut icon" href={favicon.web} type="image/x-icon" />
      <link rel="apple-touch-icon" sizes="152x152" href={favicon.apple} />
      <script async
              src={`https://www.googletagmanager.com/gtag/js?id=${analytics}`}
      />
      <script dangerouslySetInnerHTML={{
          __html: `window.dataLayer = window.dataLayer || [];
                   function gtag(){dataLayer.push(arguments);}
                   gtag('js', new Date());
                   gtag('config', '${analytics}');`,
        }}
      />
      <script async src={`https://${sqEnv}web.squarecdn.com/v1/square.js`} />
    </Head>
  );
}
