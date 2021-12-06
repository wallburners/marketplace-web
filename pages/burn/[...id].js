import Head from "next/head";
import { WorkEditionScreen } from "app/screens";

/*export async function getServerSideProps(context) {}*/

export default function Burn({ data }) {
  return (
    <>
      <Head>
        <title>Burn page </title>
      </Head>
      <WorkEditionScreen />
    </>
  );
}
