import Head from "next/head";
import { ModalTransferBurn } from "app/components";

export async function getServerSideProps(context) {
  let { payload } = context.params;

  return {
    props: { payload },
  };
}

export default function Transfer({ payload }) {
  return (
    <>
      <Head>
        <title>Transfer</title>
        <meta name="apple-itunes-app" content={"app-id=606913976, app-argument=" + payload} />
      </Head>
      <ModalTransferBurn transferPage={true} payload={payload} />
    </>
  );
}
