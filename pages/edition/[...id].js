import { Header } from "pagesComponents";
import { EditionScreen } from "app/screens";
import { editionService, workService } from "app/services";
import useTranslation from "i18n";
import { Constants, Domains } from "app/utils";
import { redirectToLanguage } from "pages/utils";

export async function getServerSideProps(context) {
  let work = {};
  let edition = {};
  try {
    const { params: { id }, req: { headers: { host } } } = context;
    const { language, url } = redirectToLanguage(context, `/edition/${id}`);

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
          destination: `${prefix}/work/${work.id}`,
          permanent: false,
        },
      }
    }
    const newDNS = Domains.redirectToDomain(work.dns, host);
    if (newDNS) {
      return { redirect: {
        permanent: true,
        destination: `${Constants.PROTOCOL}://${newDNS}/edition/${id}`,
      } };
    }
    if (url) {
      return { redirect: { permanent: true, destination: url } };
    }
    [edition] = work.editions.filter((e) => e.id === id.toString());
  } catch (error) {
    if (error.response?.status === 404) {
      return { notFound: true };
    }
    console.error(error);
    throw error;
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
