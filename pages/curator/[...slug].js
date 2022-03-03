import { Header } from "pagesComponents";
import { ExploreScreen } from "app/screens";
import { curatorService } from "app/services";

export async function getServerSideProps(context) {
  let curator = {};
  let works = {};

  function curateName(name) {
    return name.toLowerCase().replace(/[^a-z0-9]/gi, "");
  }

  try {
    let { slug } = context.params;
    let language = context.locale;
    let curatorId = slug[0];
    curator = await curatorService.getCurator(curatorId, language);
    works = await curatorService.getCuratorWorks(curatorId, language);
    let curatorCuratedName = curateName(curator.name);

    if (slug.length === 1 || curatorCuratedName !== curateName(slug[1])) {
      return {
        redirect: {
          destination: `/curator/${curatorId}/${curatorCuratedName}`,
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
    props: { curator, works },
  };
}

export default function Curator({ curator, works }) {
  return (
    <>
      <Header>
        <title>Curator page </title>
      </Header>
      <ExploreScreen curator={curator} _works={works} />
    </>
  );
}
