import Head from "next/head";
import { WorksScreen } from "app/screens";

export default function Work({ data }) {
  return (
    <>
      <Head>
        <title>Work page</title>
      </Head>

      <WorksScreen />
    </>
  );
}
