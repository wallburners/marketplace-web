import { BackgroundWithOverlay, Button, Container, Header, Text } from "app/components";
import style from "./ExploreScreen.module.scss";
import { ArtworkBloc, Filter, HeaderBloc, Map, TagHeaderBloc } from "./components";
import useTranslation from "i18n";
import { useEffect, useState } from "react";
import { useSkin } from "app/context";

const DISPLAY = {
  LIST: "LIST",
  MAP: "MAP",
};

export default function ExploreScreen({ artist, collector, curator, tag, tagName, _works, headless = false }) {
  const translation = useTranslation();
  const skin = useSkin();

  const [activeWork, setActiveWork] = useState();
  const [works, setWorks] = useState(_works);
  const mapNeeded = works.works.some((w) => w.lat && w.long);
  const [display, setDisplay] = useState({
    type: DISPLAY.LIST,
    scroll: 0,
  });

  function handleOnClickSwitchButton() {
    let type = display.type === DISPLAY.LIST ? DISPLAY.MAP : DISPLAY.LIST;
    let scroll = display.type === DISPLAY.LIST ? window.scrollY : display.scroll;
    setDisplay({ type, scroll });
  }

  function sortBy(fieldName, order) {
    if (fieldName === "timestamp") {
      return (a, b) => (a[fieldName] < b[fieldName] ? -order : order);
    } else {
      return (a, b) => {
        // Not for sale always come last (cheapest or most expensive first)
        if (a[fieldName] === undefined) {
          return 1;
        }
        if (b[fieldName] === undefined) {
          return -1;
        }
        // Cannot use Integer because wei can overflow it
        return a[fieldName].padStart(30, "0") < b[fieldName].padStart(30, "0")
          ? -order : order;
      };
    }
  }

  function onFilter(filter) {
    setWorks({
      ...works,
      works: works.works.sort(sortBy(filter.value, filter.order)),
    });
  }

  function renderHeader() {
    if (headless) {
      return <></>;
    }
    if (tagName && !tag) {
      return (
        <Container>
          <Text type="h1">
            <h1>#{tagName}</h1>
          </Text>
        </Container>
      );
    }
    if (tag) {
      return <TagHeaderBloc tag={tag} />;
    }

    return <HeaderBloc curator={curator} artist={artist} collector={collector} />;
  }

  function renderPage(headerContainerClass) {
    const mode = (tag && skin !== 'cameras-club') ? "fade" : "grey";
    return (<>
      {!headless && <Header mode={mode} />}

      <div className={headerContainerClass}>
        {renderHeader()}
      </div>
      <div className={`${style.contentContainer} ${headless && style.headless}`}>
        <div className={`${style.listContainer} ${display.type === DISPLAY.LIST ? style.selected : ""} ${mapNeeded ? style.withMap : ""}`}>
          <div className={style.listWrapper}>
            <div className={style.titleAndFilterContainer}>
              <Text type="h3">
                {works.works?.length || "0"} {translation.artworks}
              </Text>
              <div className={style.filterContainer}>
                <Filter onChange={onFilter} />
              </div>
            </div>
            <div className={`${style.artworkListContainer} ${mapNeeded ? style.withMap : ""}`}>
              {works.works?.map(work => (
                <ArtworkBloc
                  activeWork={activeWork}
                  key={"artworkbloc-" + work.id}
                  work={work}
                  onLocate={setActiveWork}
                />
              ))}
            </div>
          </div>
        </div>
        { mapNeeded && (<>
          <div className={`${style.mapContainer} ${display.type === DISPLAY.MAP ? style.selected : ""}`}>
            <Map works={works} activeWork={activeWork} />
          </div>
          <div className={style.switchButtonContainer}>
            <Button onClick={handleOnClickSwitchButton} type="large">
              {translation.explorer[display.type === DISPLAY.MAP ? "switchList" : "switchMap"]}
            </Button>
          </div>
        </>)}
      </div>
    </>);
  }

  useEffect(() => {
    onFilter({ value: "timestamp", order: -1 });
    if (display.type === DISPLAY.LIST) {
      window.scrollTo(0, display.scroll);
    }
  }, [display]);

  const headerContainerClass = [
    style.headerContainer,
    headless && style.headless,
    tag && style.tag,
    skin && style[skin],
  ].join(" ");
  return (
    <div className={`${style.container} ${display.type === DISPLAY.LIST && style.responsiveList} ${tag && style.tag}`}>
      {tag?.img ? (
        <BackgroundWithOverlay image={tag.img}>
          {renderPage(headerContainerClass)}
        </BackgroundWithOverlay>
      ) : (
        renderPage(headerContainerClass)
      )}
    </div>
  );
}
