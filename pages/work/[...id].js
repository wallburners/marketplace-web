import { workService } from "app/services";
import { WorkScreen } from "app/screens";
import { Header } from "pagesComponents";
import useTranslation from "i18n";
import { Constants, Domains, Utils, Redirect } from "app/utils";

export async function getServerSideProps(context) {
  let work = {};
  const { params: { id }, req: { headers: { host } } } = context;
  const [workId] = id;
  try {
    const { language, prefix } = Redirect.getLanguageFromContext(context);
    work = await workService.getWork(
      workId,
      language,
      context?.req?.cookies?.Authorization,
    );
    const newUrl = Redirect.shouldRedirect(
      context,
      work.dns,
      prefix,
      `/work/${workId}`,
      work.name
    );
    if (newUrl) {
      return { redirect: { permanent: true, destination: newUrl } };
    }
  } catch (error) {
    if (error.response?.status === 404) {
      return {notFound: true};
    }
    console.error(error);
    throw error;
  }
  return { props: { work } };
}

export default function Work({ work }) {
  const translation = useTranslation();

  return (
    <>
      <Header
        title={translation.seo.artwork.title(
          work.name,
          work.artists?.[0]?.name ?? ''
        )}
        description={translation.seo.artwork.description(
          work.name,
          work.artists?.[0]?.name ?? '',
          Utils.toFancyDate(work.timestamp),
          work.lat + ", " + work.long
        )}
        imageUrl={work.img}
      />
      <WorkScreen work={work} />
    </>
  );
}
