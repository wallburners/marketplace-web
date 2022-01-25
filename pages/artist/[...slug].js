import Head from "next/head";
import { ExploreScreen } from "app/screens";
import { artistService } from "app/services";
import { Utils } from "../../app/utils";

export async function getServerSideProps(context) {
  let artist = {};
  let works = {};

  function curateArtistName(artistName) {
    return artistName.toLowerCase().replace(/[^a-z0-9]/gi, "");
  }

  try {
    let { slug } = context.params;
    let artistId = slug[0];
    artist = await artistService.getArtist(artistId);
    works = await artistService.getWorks(artistId);
    let artistCuratedName = curateArtistName(artist.name);

    if (slug.length === 1 || artistCuratedName !== curateArtistName(slug[1])) {
      return {
        redirect: {
          destination: `/artist/${artistId}/${artistCuratedName}`,
          permanent: false,
        },
      };
    }
    Array(10)
      .fill()
      .map((value, index) => {
        works.works.push({
          id: Utils.random(20),
          img: "http://int.wallburners.art/img/artwork/1.jpg",
          name: "Girl with Balloon " + index,
          lat: parseFloat(Utils.randomFloatRange(40.0021, 59.2331)),
          long: parseFloat(Utils.randomFloatRange(0, 10.9876)),
          timestamp: 1034208000,
          likeCount: 1,
          artists: [
            {
              id: 1,
              name: "Banksy",
              worksCount: 2,
              tags: ["anonymous", "england"],
            },
          ],
          curators: [
            {
              id: 1,
              name: "Pest control",
              tags: [],
            },
          ],
          tags: ["balloon", "red"],
          collectors: [
            {
              id: 1,
              name: "Antoine",
              tags: ["corsica", "founder", "geek"],
            },
          ],
          pricetag: "0.000002 ETH",
          minprice: "2000000000000",
          maxprice: "2000000000000",
        });
      });
  } catch (error) {
    console.error(error.response);
  }

  return {
    props: { artist, works },
  };
}

export default function Artist({ artist, works }) {
  return (
    <>
      <Head>
        <title>Artist page </title>
      </Head>
      <ExploreScreen artist={artist} _works={works} />
    </>
  );
}
