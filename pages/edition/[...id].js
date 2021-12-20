import Head from "next/head";
import { EditionScreen, WorkEditionScreen } from "app/screens";
import { editionService } from "../../app/services";

export async function getServerSideProps(context) {
  let work = {};
  let edition = {};

  try {
    let { id } = context.params;

    work = await editionService.getEdition(id);
    edition = work.editions[0];
  } catch (error) {
    console.error(error.response);
  }

  return {
    props: { work, edition },
  };
}

export default function Edition({ work, edition }) {
  return (
    <>
      <Head>
        <title>Edition page </title>
      </Head>
      <EditionScreen edition={edition} work={work} />
    </>
  );
}
