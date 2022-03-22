import { Header } from "pagesComponents";
import { EditionScreen } from "app/screens";
import { editionService } from "../../app/services";
import useTranslation from "../../i18n";

export async function getServerSideProps(context) {
  let work = {};
  let edition = {};
  try {
    let { id } = context.params;
    let language = context.locale;

    work = await editionService.getEdition(id, language, context?.req?.cookies?.Authorization || "no-auth");
    edition = work.editions[0];
  } catch (error) {
    console.error(error.response);
  }

  return {
    props: { work, edition },
  };
}

export default function Edition({ work, edition }) {
  console.log("ici");
  const translation = useTranslation();

  // TODO fetch edition's work to get multiple rareness codes.
  let rarenessCommaSeparated = work.editions.map(edition => {
    if (edition.rarenesscode === "rare") {
      return translation.rare;
    } else if (edition.rarenesscode === "ultrarare") {
      return translation.ultrarare;
    } else if (edition.rarenesscode === "unique") {
      return translation.unique;
    }
  });

  rarenessCommaSeparated = rarenessCommaSeparated.join(",");

  return (
    <>
      <Header
        title={translation.seo.edition.title(work.name, rarenessCommaSeparated)}
        description={translation.seo.edition.description(work.name, rarenessCommaSeparated, work.artists[0].name)}
        imageUrl={work.img}
      />
      <EditionScreen edition={edition} work={work} />
    </>
  );
}
