import { Header } from "pagesComponents";
import { ExploreScreen } from "app/screens";
import { artistService } from "app/services";
import useTranslation from "../../i18n";
import { Constants, Domains } from "app/utils";
import { redirectToLanguage } from "pages/utils";

export async function getServerSideProps(context) {
  let artist = {};
  let works = {};

  function curateName(name) {
    return name.toLowerCase().replace(/[^a-z0-9]/gi, "");
  }

  try {
    const { params: { slug }, req: { headers: { host } } } = context;
    let artistId = slug[0];
    const {
      language,
      prefix,
      url,
    } = redirectToLanguage(context, `/artist/${artistId}`);
    artist = await artistService.getArtist(artistId, language);
    const newDNS = Domains.redirectToDomain(artist.dns, host);
    if (newDNS) {
      return { redirect: {
        permanent: true,
        destination: `${Constants.PROTOCOL}://${newDNS}/artist/${artistId}`,
      } };
    }
    if (url) {
      return { redirect: { permanent: true, destination: url } };
    }
    let artistCuratedName = curateName(artist.name);
    if (slug.length === 1 || artistCuratedName !== curateName(slug[1])) {
      return {
        redirect: {
          destination: `${prefix}/artist/${artistId}/${artistCuratedName}`,
          permanent: false,
        },
      };
    }
    works = await artistService.getWorks(
      artistId,
      language,
      context?.req?.cookies?.Authorization
    );
  } catch (error) {
    if (error.response?.status === 404) {
      return { notFound: true };
    }
    console.error(error);
    throw error;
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
