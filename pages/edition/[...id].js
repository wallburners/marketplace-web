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

    //  This way work has all editions, which is needed for
    // purchasing unrevealed burns.
    work = await workService.getWorkByEdition(
      id,
      language,
      context?.req?.cookies?.Authorization,
    );
    if (work.revealtimestamp > 0) {
      return {
        redirect: {
          destination: `/work/${work.id}`,
          permanent: false,
        },
      }
    }
    [edition] = work.editions.filter((e) => e.id === id.toString());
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
