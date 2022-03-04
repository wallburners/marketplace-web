import { Header } from "pagesComponents";
import { ExploreScreen } from "app/screens";
import { artistService } from "app/services";
import { Utils } from "../../app/utils";
import web3 from "../../app/utils/Web3";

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
    works = await artistService.getWorks(artistId, language);
    let artistCuratedName = curateName(artist.name);
    if (slug.length === 1 || artistCuratedName !== curateName(slug[1])) {
      return {
        redirect: {
          destination: `/artist/${artistId}/${artistCuratedName}`,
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
  return (
    <>
      <Header>
        <title>Artist page </title>
      </Header>
      <ExploreScreen artist={artist} _works={works} />
    </>
  );
}
