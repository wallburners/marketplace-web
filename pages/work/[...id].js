import { workService } from "app/services";
import { WorkScreen } from "app/screens";
import { Header } from "pagesComponents";

export async function getServerSideProps(context) {
  let work = {};

  try {
    let { id } = context.params;
    let language = context.locale;
    work = await workService.getWork(id, language);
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
      <Header>
        <title>Work page</title>
      </Header>
      <WorkScreen work={work} />
    </>
  );
}
