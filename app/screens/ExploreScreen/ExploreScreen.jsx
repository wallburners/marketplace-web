import { Header, Text } from "app/components";
import style from "./ExploreScreen.module.scss";
import { ArtworkBloc, Filter, HeaderBloc, Map } from "./components";
import useTranslation from "i18n";
import { useState } from "react";

const DISPLAY = {
  LIST: "LIST",
  MAP: "MAP",
};

export default function ExploreScreen({ artist, _works }) {
  const translation = useTranslation();
  const [activeWork, setActiveWork] = useState();
  const [works, setWorks] = useState(_works);
  const [display, setDisplay] = useState(DISPLAY.LIST);

  function computeProps() {
    return {
      type: "artist",
      data: artist,
    };
  }

  function onFilter(filter) {
    setWorks({ ...works, works: works.works.sort((a, b) => (a[filter] > b[filter] ? 1 : -1)) });
  }

  return (
    <div className={style.container}>
      <Header />
      <div className={style.headerContainer}>
        <HeaderBloc {...computeProps()} />
      </div>
      <div className={style.contentContainer}>
        <div className={`${style.listContainer} ${display === DISPLAY.LIST ? style.selected : ""}`}>
          <div className={style.listWrapper}>
            <div className={style.titleAndFilterContainer}>
              <Text type="h3">
                {translation.theArtworks}
                <Text type="h3" color="grey">
                  {" "}
                  ({3})
                </Text>
              </Text>
              <div className={style.filterContainer}>
                <Filter onChange={onFilter} />
              </div>
            </div>
            <div className={style.artworkListContainer}>
              {works.works?.map(work => (
                <ArtworkBloc
                  key={work.id}
                  artist={artist}
                  work={work}
                  onClick={setActiveWork}
                  activeWork={activeWork}
                />
              ))}
            </div>
          </div>
        </div>
        <div className={`${style.mapContainer} ${display === DISPLAY.MAP ? style.selected : ""}`}>
          <Map works={works} artist={artist} activeWork={activeWork} />
        </div>
      </div>
    </div>
  );
}
