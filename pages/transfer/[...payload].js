import Head from "next/head";
import { useState } from "react";
import { ModalTransferBurn } from "app/components";
import { Modal } from "app/components";
import useTranslation from "i18n";

export async function getServerSideProps(context) {
  let { payload } = context.params;

  return {
    props: { payload },
  };
}

export default function Transfer({ payload }) {
  const { appNotInstalled } = useTranslation().modalTransferBurn;
  const [ msg, setMsg ] = useState(appNotInstalled);
  return (
    <>
      <Head>
        <title>Transfer</title>
        <meta name="apple-itunes-app" content={"app-id=606913976, app-argument=" + payload} />
      </Head>
      { msg && (
        <Modal title={msg} onClose={() => setMsg(null)} />
      )}
      { msg === null && (
        <ModalTransferBurn transferPage={true} payload={payload} />
      )}
    </>
  );
}
