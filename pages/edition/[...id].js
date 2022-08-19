import { Header } from "pagesComponents";
import { EditionScreen } from "app/screens";
import { editionService } from "../../app/services";
import { workService } from "../../app/services";
import useTranslation from "../../i18n";

export async function getServerSideProps(context) {
  let work = {};
  let edition = {};
  try {
    const { id } = context.params;
    const language = context.locale;

    work = await editionService.getEdition(id, language, context?.req?.cookies?.Authorization);
    edition = work.editions[0];
    //  This way work has all editions, which is needed for
    // purchasing unrevealed burns.
    //  TODO: change API to be able to retrieve full work from edition id
    work = await workService.getWork(work.id, language, context?.req?.cookies?.Authorization);
  } catch (error) {
    console.error(error.response);
  }

  return {
    props: { work, edition },
  };
}

export default function Edition({ work, edition }) {
  const translation = useTranslation();

  return (
    <>
      <Header
        title={translation.seo.edition.title(
          work.name,
          translation[edition.rarenesscode],
        )}
        description={translation.seo.edition.description(
          work.name,
          translation[edition.rarenesscode],
          work.artists?.[0]?.name ?? '',
        )}
        imageUrl={edition.img}
      />
      <EditionScreen edition={edition} work={work} />
    </>
  );
}
