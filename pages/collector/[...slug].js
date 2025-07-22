import { Header } from "pagesComponents";
import { ExploreScreen } from "app/screens";
import { userService } from "app/services";
import useTranslation from "../../i18n";
import { Constants, Domains, Redirect } from "app/utils";

export async function getServerSideProps(context) {
  let collector = {};
  let works = {};

  function curateName(name) {
    return name.toLowerCase().replace(/[^a-z0-9]/gi, "");
  }

  try {
    const { params: { slug }, req: { headers: { host } } } = context;
    let collectorId = slug[0];
    const { language, prefix } = Redirect.getLanguageFromContext(context);
    collector = await userService.getCollector(collectorId, language);
    const newUrl = Redirect.shouldRedirect(
      context,
      collector.dns,
      prefix,
      `/collector/${collectorId}`,
      collector.name,
    );
    if (newUrl) {
      return { redirect: { permanent: true, destination: newUrl } };
    }
    const authorizationToken = context.req.cookies?.Authorization;
    works = await userService.getCollectorWorks(
      collectorId,
      authorizationToken,
      language,
    );
  } catch (error) {
    if (error.response?.status === 404) {
      return { notFound: true };
    }
    console.error(error);
    throw error;
  }

  return {
    props: { collector, works },
  };
}

export default function Collector({ collector, works }) {
  const translation = useTranslation();
  return (
    <>
      <Header
        title={translation.seo.collector.title(collector.name)}
        description={translation.seo.collector.description(collector.name)}
        imageUrl={collector.img}
      />
      <ExploreScreen collector={collector} _works={works} />
    </>
  );
}
