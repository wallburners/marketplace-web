import Head from "next/head";
import axios from "axios";
import { Routes, Utils } from "app/utils";

export async function getServerSideProps(context) {
  let burnId = context.params.id[0];

  if (!burnId || !Utils.isNumber(burnId)) {
    return {
      redirect: {
        destination: "/",
        permanent: false,
      },
    };
  }

  let request = await axios.get(Routes.URL_BURN(1, burnId));

  return {
    props: { data: request.data },
  };
}

export default function Burn({ data }) {
  return (
    <>
      <Head>
        <title>Burn page </title>
      </Head>
      {JSON.stringify(data)}
    </>
  );
}
