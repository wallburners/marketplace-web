import Head from "next/head";
import { useRouter } from "next/router";
import axios from "axios";
import { URL_BURN } from "../../app/utils/Routes";
import { isNumber } from "../../app/utils/Utils";

export async function getServerSideProps(context) {
  let burnId = context.params.id[0];

  if (!burnId || !isNumber(burnId)) {
    return {
      redirect: {
        destination: "/",
        permanent: false,
      },
    };
  }

  let request = await axios.get(URL_BURN(1, burnId));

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
