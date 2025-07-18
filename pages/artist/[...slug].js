import { Header } from "pagesComponents";
import { ExploreScreen } from "app/screens";
import { artistService } from "app/services";
import useTranslation from "../../i18n";
import { Constants, Domains, Redirect } from "app/utils";

export async function getServerSideProps(context) {
  let artist = {};
  let works = {};

  try {
    const { params: { slug }, req: { headers: { host } } } = context;
    const [artistId] = slug;
    const { language, prefix } = Redirect.getLanguageFromContext(context);
    artist = await artistService.getArtist(artistId, language);
    const newUrl = Redirect.shouldRedirect(
      context,
      artist.dns,
      prefix,
      `/artist/${artistId}`,
      artist.name
    );
    if (newUrl) {
      return { redirect: { permanent: true, destination: newUrl } };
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
