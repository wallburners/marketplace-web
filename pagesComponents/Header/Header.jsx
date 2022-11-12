import Head from "next/head";
import getConfig from 'next/config';

export default function Header({ title, description, imageUrl, pageUrl }) {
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
      <meta property="og:site_name" content="Wallburners" />
      <link rel="shortcut icon" href="https://wallburners.art/wp-content/uploads/2021/10/favicon.png" type="image/x-icon" />
      <link rel="apple-touch-icon" sizes="152x152" href="https://wallburners.art/wp-content/uploads/2021/10/apple-touch-icon.png" />
      <script async
              src="https://www.googletagmanager.com/gtag/js?id=G-K29321BFM7" />
      <script dangerouslySetInnerHTML={{
          __html: `window.dataLayer = window.dataLayer || [];
                   function gtag(){dataLayer.push(arguments);}
                   gtag('js', new Date());
                   gtag('config', 'G-K29321BFM7');`,
        }}
      />
      <script async src={`https://${sqEnv}web.squarecdn.com/v1/square.js`} />
    </Head>
  );
}
