import { Header } from "pagesComponents";
import { ExploreScreen } from "app/screens";
import { artistService } from "app/services";
import useTranslation from "../../i18n";

export async function getServerSideProps(context) {
  let artist = {};
  let works = {};

  function curateName(name) {
    return name.toLowerCase().replace(/[^a-z0-9]/gi, "");
  }

  try {
    let { slug } = context.params;
    let language = context.locale;
    let artistId = slug[0];
    artist = await artistService.getArtist(artistId, language);
    works = await artistService.getWorks(artistId, language, context?.req?.cookies?.Authorization);
    let artistCuratedName = curateName(artist.name);
    if (slug.length === 1 || artistCuratedName !== curateName(slug[1])) {
      return {
        redirect: {
          destination: `/${language}/artist/${artistId}/${artistCuratedName}`,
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
    props: { artist, works },
  };
}

export default function Artist({ artist, works }) {
  const translation = useTranslation();

  return (
    <>
      <Header
        title={translation.seo.artist.title(artist.name)}
        description={translation.seo.artist.description(artist.name)}
        imageUrl={artist.img}
      />
      <ExploreScreen artist={artist} _works={works} />
    </>
  );
}
