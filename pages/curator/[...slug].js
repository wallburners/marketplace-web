import { Header } from "pagesComponents";
import { ExploreScreen } from "app/screens";
import { curatorService } from "app/services";
import useTranslation from "../../i18n";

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
    works = await curatorService.getCuratorWorks(curatorId, language, context?.req?.cookies?.Authorization);
    let curatorCuratedName = curateName(curator.name);

    if (slug.length === 1 || curatorCuratedName !== curateName(slug[1])) {
      return {
        redirect: {
          destination: `/${language}/curator/${curatorId}/${curatorCuratedName}`,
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
