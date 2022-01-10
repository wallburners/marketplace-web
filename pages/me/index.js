import Head from "next/head";
import { ProfileScreen } from "app/screens";

export default function me() {
  return (
    <>
      <Head>
        <title>Wallburners</title>
        <link rel="icon" href="/favicon.ico" />
      </Head>
      <ProfileScreen />
    </>
  );
}
