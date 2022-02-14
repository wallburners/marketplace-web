import { BackgroundWithOverlay, Button, Container, Header, Text } from "app/components";
import style from "./ExploreScreen.module.scss";
import { ArtworkBloc, Filter, HeaderBloc, Map, TagHeaderBloc } from "./components";
import useTranslation from "i18n";
import { useEffect, useState } from "react";
import { useRouter } from "next/router";
import Background from "app/assets/img/img_background.png";

const DISPLAY = {
  LIST: "LIST",
  MAP: "MAP",
};

/*
const ExploreContainer = ({ tag, children }) => {
  /!* if (tag) {
    return <BackgroundWithOverlay image={tag.img}>{children}</BackgroundWithOverlay>;
  }*!/
  return <>{children}</>;
};
*/

export default function ExploreScreen({ artist, collector, curator, tag, tagName, _works, headless = false }) {
  const translation = useTranslation();

  const [activeWork, setActiveWork] = useState();
  const [works, setWorks] = useState(_works);
  const [display, setDisplay] = useState({
    type: DISPLAY.LIST,
    scroll: 0,
  });

  function handleOnClickSwitchButton() {
    let type = display.type === DISPLAY.LIST ? DISPLAY.MAP : DISPLAY.LIST;
    let scroll = display.type === DISPLAY.LIST ? window.scrollY : display.scroll;
    setDisplay({ type, scroll });
  }

  function onFilter(filter) {
    setWorks({
      ...works,
      works: works.works.sort((a, b) => (a[filter.value] < b[filter.value] ? filter.order : filter.order * -1)),
    });
  }

  function renderHeader() {
    if (headless) {
      return <></>;
    }
    if (tagName && !tag) {
      return (
        <Container>
          <Text type="h1">#{tagName}</Text>
        </Container>
      );
    }
    if (tag) {
      return <TagHeaderBloc tag={tag} />;
    }

    return <HeaderBloc curator={curator} artist={artist} collector={collector} />;
  }

  useEffect(() => {
    if (display.type === DISPLAY.LIST) {
      console.log(display);
      window.scrollTo(0, display.scroll);
    }
  }, [display]);

  return (
    <div
      className={`${style.container} ${display.type === DISPLAY.LIST && style.responsiveList} ${tag && style.tag}`}
      style={tag && { backgroundImage: `url(${tag.img})` }}
    >
      {!headless && <Header fade={!!tag} />}

      <div className={`${style.headerContainer} ${headless && style.headless} ${tag && style.tag}`}>
        {renderHeader()}
      </div>
      <div className={`${style.contentContainer} ${headless && style.headless}`}>
        <div className={`${style.listContainer} ${display.type === DISPLAY.LIST ? style.selected : ""}`}>
          <div className={style.listWrapper}>
            <div className={style.titleAndFilterContainer}>
              <Text type="h3">
                {translation.theArtworks}
                <Text type="h3" color="grey">
                  {" "}
                  ({works.works?.length})
                </Text>
              </Text>
              <div className={style.filterContainer}>
                <Filter onChange={onFilter} />
              </div>
            </div>
            <div className={style.artworkListContainer}>
              {works.works?.map(work => (
                <ArtworkBloc
                  key={"artworkbloc-" + work.id}
                  work={work}
                  onClick={setActiveWork}
                  activeWork={activeWork}
                />
              ))}
            </div>
          </div>
        </div>
        <div className={`${style.mapContainer} ${display.type === DISPLAY.MAP ? style.selected : ""}`}>
          <Map works={works} activeWork={activeWork} />
        </div>
        <div className={style.switchButtonContainer}>
          <Button onClick={handleOnClickSwitchButton} type="large">
            {translation.explorer[display.type === DISPLAY.MAP ? "switchList" : "switchMap"]}
          </Button>
        </div>
      </div>
    </div>
  );
}
