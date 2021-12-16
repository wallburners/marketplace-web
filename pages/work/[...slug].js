import Head from "next/head";
import { WorkEditionScreen, WorkScreen } from "app/screens";
import { workService } from "app/services";

export async function getServerSideProps(context) {
  let work = {};
  let edition = null;

  try {
    let { slug } = context.params;

    work = await workService.getWork(slug[0]);
    if (slug.length === 3 && slug[1] === "edition") {
      edition = work.editions?.find(obj => obj.id === slug[2]);
    }
  } catch (error) {
    console.error(error.response);
  }

  return {
    props: { work, edition },
  };
}

export default function Work({ work, edition }) {
  function renderWorkOrEdition() {
    if (edition) {
      return <WorkEditionScreen work={work} edition={edition} />;
    }
    return <WorkScreen work={work} />;
  }

  return (
    <>
      <Head>
        <title>Work page</title>
      </Head>
      {renderWorkOrEdition()}
    </>
  );
}
