import { Header } from "pagesComponents";
import { ExploreScreen } from "app/screens";
import { userService } from "app/services";

export async function getServerSideProps(context) {
  let collector = {};
  let works = {};

  function curateName(name) {
    return name.toLowerCase().replace(/[^a-z0-9]/gi, "");
  }

  try {
    let authorizationToken = context.req.cookies?.Authorization;
    let { slug } = context.params;
    let language = context.locale;
    let collectorId = slug[0];
    collector = await userService.getCollector(collectorId, language);
    works = await userService.getCollectorWorks(collectorId, authorizationToken, language);
    let collectorCuratedName = curateName(collector.name);

    if (slug.length === 1 || collectorCuratedName !== curateName(slug[1])) {
      return {
        redirect: {
          destination: `/collector/${collectorId}/${collectorCuratedName}`,
          permanent: false,
        },
      };
    }
  } catch (error) {
    console.error(error.response);
    return {
      notFound: true,
    };
  }

  return {
    props: { collector, works },
  };
}

export default function Collector({ collector, works }) {
  return (
    <>
      <Header>
        <title>Collector page </title>
      </Header>
      <ExploreScreen collector={collector} _works={works} />
    </>
  );
}
