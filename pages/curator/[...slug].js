import { Header } from "pagesComponents";
import { ExploreScreen } from "app/screens";
import { curatorService } from "app/services";
import useTranslation from "i18n";
import { Redirect } from "app/utils";

export async function getServerSideProps(context) {
  let curator = {};
  let works = {};

  function curateName(name) {
    return name.toLowerCase().replace(/[^a-z0-9]/gi, "");
  }

  try {
    const { params: { slug }, req: { headers: { host } } } = context;
    const curatorId = slug[0];
    const { language, prefix } = Redirect.getLanguageFromContext(context);
    curator = await curatorService.getCurator(curatorId, language);
    const newUrl = Redirect.shouldRedirect(
      context,
      curator.dns,
      prefix,
      `/curator/${curatorId}`,
      curator.name,
    );
    if (newUrl) {
      return { redirect: { permanent: true, destination: newUrl } };
    }
    works = await curatorService.getCuratorWorks(
      curatorId,
      language,
      context?.req?.cookies?.Authorization,
    );
  } catch (error) {
    if (error.response?.status === 404) {
      return { notFound: true };
    }
    console.error(error);
    throw error;
  }

  return {
    props: { curator, works },
  };
}

export default function Curator({ curator, works }) {
  const translation = useTranslation();
  return (
    <>
      <Header
        title={translation.seo.curator.title(curator.name)}
        description={translation.seo.curator.description(curator.name)}
        imageUrl={curator.img}
      />
      <ExploreScreen curator={curator} _works={works} />
    </>
  );
}
