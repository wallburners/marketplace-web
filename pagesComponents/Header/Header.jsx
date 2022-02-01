import Head from "next/head";

export default function Header({ children }) {
  return (
    <Head>
      <link rel="shortcut icon" href="/app/img/favicon.png" />
      {children}
    </Head>
  );
}
