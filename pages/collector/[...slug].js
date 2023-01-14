import { Header } from "pagesComponents";
import { ExploreScreen } from "app/screens";
import { userService } from "app/services";
import useTranslation from "../../i18n";
import { Constants, Domains } from "app/utils";
import { redirectToLanguage } from "pages/utils";

export async function getServerSideProps(context) {
  let collector = {};
  let works = {};

  function curateName(name) {
    return name.toLowerCase().replace(/[^a-z0-9]/gi, "");
  }

  try {
    const { params: { slug }, req: { headers: { host } } } = context;
    let collectorId = slug[0];
    const {
      language,
      prefix,
      url,
    } = redirectToLanguage(context, `/collector/${collectorId}`);
    collector = await userService.getCollector(collectorId, language);
    const newDNS = Domains.redirectToDomain(collector.dns, host);
    if (newDNS) {
      return { redirect: {
        permanent: true,
        destination: `${Constants.PROTOCOL}://${newDNS}/collector/${collectorId}`,
      } };
    }
    if (url) {
      return { redirect: { permanent: true, destination: url } };
    }
    let collectorCuratedName = curateName(collector.name);
    if (slug.length === 1 || collectorCuratedName !== curateName(slug[1])) {
      return {
        redirect: {
          destination: `/${language}/collector/${collectorId}/${collectorCuratedName}`,
          permanent: false,
        },
      };
    }
    const authorizationToken = context.req.cookies?.Authorization;
    works = await userService.getCollectorWorks(collectorId, authorizationToken, language);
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
