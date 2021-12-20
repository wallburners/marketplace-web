import Head from "next/head";
import { workService } from "app/services";
import { WorkScreen } from "app/screens";

export async function getServerSideProps(context) {
  let work = {};

  try {
    let { id } = context.params;
    work = await workService.getWork(id);
    work.tags = ["Tag1", "Mural", "PARIS"];
  } catch (error) {
    console.error(error.response);
  }

  return {
    props: { work },
  };
}

export default function Work({ work, edition }) {
  return (
    <>
      <Head>
        <title>Work page</title>
      </Head>
      <WorkScreen work={work} />;
    </>
  );
}
