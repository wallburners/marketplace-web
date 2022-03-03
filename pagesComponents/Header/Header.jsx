import Head from "next/head";

export default function Header({ children }) {
  return (
    <Head>
      <meta name="apple-mobile-web-app-status-bar-style" content="black-translucent" />
      <link rel="shortcut icon" href="/app/img/favicon.png" />
      {children}
    </Head>
  );
}
