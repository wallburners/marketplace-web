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

    function getRandomPrice() {
      let price = parseFloat(Utils.randomFloatRange(0, 0.5));
      let pricewei = web3.utils.toWei(price.toString(), "ether");
      let re = {
        pricetag: price + " ETH",
        minprice: pricewei,
        maxprice: pricewei,
      };
      return re;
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
          timestamp: Utils.randomFloatRange(1000000000, 1034208000),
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
          ...getRandomPrice(),
        });
      });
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
