import { Header } from "pagesComponents";
import { EditionScreen } from "app/screens";
import { editionService } from "../../app/services";

export async function getServerSideProps(context) {
  let work = {};
  let edition = {};

  try {
    let { id } = context.params;
    let language = context.locale;
    work = await editionService.getEdition(id, language);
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
      <Header>
        <title>Edition page </title>
      </Header>
      <EditionScreen edition={edition} work={work} />
    </>
  );
}
