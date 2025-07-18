import { Header } from "pagesComponents";
import { EditionScreen } from "app/screens";
import { editionService, workService } from "app/services";
import useTranslation from "i18n";
import { Constants, Domains, Utils, Redirect } from "app/utils";

export async function getServerSideProps(context) {
  let work = {};
  let edition = {};
  try {
    const { params: { id }, req: { headers: { host } } } = context;
    const { language, prefix } = Redirect.getLanguageFromContext(context);

    //  This way work has all editions, which is needed for
    // purchasing unrevealed burns.
    const [editionId] = id;
    work = await workService.getWorkByEdition(
      editionId,
      language,
      context?.req?.cookies?.Authorization,
    );
    let newUrl;
    let permanent;
    if (work.revealtimestamp > 0) {
      // We want to go to the work page anyway...
      newUrl = Redirect.shouldRedirect(
        context,
        work.dns,
        prefix,
        `/work/${work.id}`,
        work.name
      );
      permanent = false;
    } else {
      newUrl = Redirect.shouldRedirect(
        context,
        work.dns,
        prefix,
        `/edition/${editionId}`,
        work.name
      );
      permanent = true;
    }
    if (newUrl) {
      return { redirect: { permanent, destination: newUrl } };
    }
    [edition] = work.editions.filter((e) => e.id === editionId.toString());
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
          Utils.rareness(edition.total, translation)?.label ?? '',
        )}
        description={translation.seo.edition.description(
          work.name,
          Utils.rareness(edition.total, translation)?.label ?? '',
          work.artists?.[0]?.name ?? '',
        )}
        imageUrl={edition.img}
      />
      <EditionScreen edition={edition} work={work} />
    </>
  );
}
