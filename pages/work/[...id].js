import Head from "next/head";
import { WorkScreen } from "app/screens";
import { workService } from "app/services";

export async function getServerSideProps(context) {
  let work = await workService.getWork(context.params.id);

  return {
    props: { work },
  };
}

export default function Work({ work }) {
  return (
    <>
      <Head>
        <title>Work page</title>
      </Head>

      <WorkScreen work={work} />
    </>
  );
}
