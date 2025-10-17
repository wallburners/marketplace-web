import { useEffect, useRef, useState } from "react";
import style from "./WorkScreen.module.scss";
import Link from "next/link";
import {
  BackgroundWithOverlay,
  BurningIn,
  ButtonLike,
  ButtonWithIcon,
  Container,
  Description,
  Header,
  PurchaseUnrevealedBloc,
  Tag,
  Text,
} from "app/components";
import { EditionBloc, ModalShare } from "./components";
import { useSkin } from "app/context";
import { Utils, Redirect } from "app/utils";
import useTranslation from "i18n";

const STICKY_TOP = 110;

export default function WorkScreen({ work = {} }) {
  const [stickyTop, setStickyTop] = useState(STICKY_TOP);
  const [minIndexRightColumn, setMinIndexRightColumn] = useState(work.droptimestamp ? 0 : 1);
  const [showModalShare, setShowModalShare] = useState(false);
  const stickyColumnRef = useRef();
  const translation = useTranslation();
  const skin = useSkin();

  useEffect(() => {
    function onWindowResize() {
      const stickyColumnHeight = stickyColumnRef.current?.clientHeight;
      if (stickyColumnHeight) {
        let top = window.innerHeight - stickyColumnHeight;
        if (top < STICKY_TOP) {
          setStickyTop(top - STICKY_TOP);
        } else {
          setStickyTop(STICKY_TOP);
        }
      }
    }
    window.addEventListener("resize", onWindowResize);
    onWindowResize();
    return () => window.removeEventListener("resize", onWindowResize);
  }, []);

  function handleOnClickShare() {
    if (navigator.share) {
      navigator.share({
        title: document.title,
        url: window.location,
      });
    } else {
      setShowModalShare(true);
    }
  }

  function renderFirstEdition() {
    if (work.droptimestamp) {
      return <BurningIn type="work" id={work.id} timestamp={work.droptimestamp} />;
    }
    return <EditionBloc work={work} edition={work.editions[0]} />;
  }

  function renderCoordinates() {
    if (work.lat === undefined || work.long === undefined) {
      return <></>;
    }
    const lat = `${Math.abs(work.lat).toFixed(4)}° ${work.lat > 0 ? 'N' : 'S'}`;
    const lg = `${Math.abs(work.long).toFixed(4)}° ${work.long > 0 ? 'E' : 'W'}`;
    return (
      <div className={style.coordinates}>
        <h2><Text>{lat + ","}</Text> <Text>{lg}</Text></h2>
      </div>
    );
  }

  function renderBirth() {
    if (work.timestamp !== undefined) {
      return (
        <div>
          <h2><Text>{Utils.toFullYear(work.timestamp)}</Text></h2>
        </div>
      );
    }
    return <></>;
  }

  function renderTags() {
    if (work.tags?.length > 0) {
      return (
        <div className={style.tagsContainer}>
          {work.tags?.map((tag, index) => (
            <Tag key={"tag-work-" + tag + "-" + index} name={tag} />
          ))}
        </div>
      );
    }
    return <></>;
  }

  function renderTitle() {
    if (work.name) {
      return (
        <div className={style.titleContainer}>
          <h1><Text type="h1">{work.name}</Text></h1>
        </div>
      );
    }
    return <></>;
  }

  function renderArtists() {
    return (
      <div style={{ display: 'flex', gap: 10 }}>
        { work.artists.map(artist => (
          <div>
            <Link href={Redirect.canonical(`/artist/${artist.id}`, artist.name)} >
              <a className={style.artistLink}>
                <div className={style.artistContainer}>
                  <img src={artist.img} alt={artist.name} />
                  <div className={style.info}>
                    <div>
                      <h2><Text type="bold">{artist.name}</Text></h2>
                    </div>
                    <div>
                      <Text type="small">
                        {artist.workscount} {translation.artworks}
                      </Text>
                    </div>
                  </div>
                </div>
              </a>
            </Link>
          </div>
        ))}
      </div>
    );
  }


  function renderTop() {
    const hasArtist = work.artists?.length > 0;
    const direction = hasArtist ? 'column' : 'row';

    return  (<>
      <div className={style.taoContainer} style={{flexDirection: direction}} >
        { renderTitle() }
        <div className={style.artistAndOptionsContainer}>
          { hasArtist && renderArtists() }
          <div className={style.optionsContainer}>
            <ButtonLike likecount={work.likecount} workId={work.id}
                        userliked={work.userliked} />
            <ButtonWithIcon responsive icon="share"
                            onClick={handleOnClickShare}>
              {translation.share}
            </ButtonWithIcon>
          </div>
        </div>
      </div>
      <hr />
      <div className={style.informationsContainer}>
        { renderTags() }
        { renderCoordinates() }
        { renderBirth() }
      </div>
      <hr />
    </>);
  }

  function renderRevealedEditions() {
    if (work.revealtimestamp) {
      return <></>;
    }
    return (
      <div className={style.editionsContainer}>
        {work.editions?.length && (
          <div className={style.editionsWrapper}>
            <div>
              <div ref={stickyColumnRef} style={{ top: stickyTop + "px" }}
                   className={style.editionsStickyColumn}>
                <Text type="h3">
                  {translation.editions(work.editions.length)}
                </Text>
                {renderFirstEdition()}
              </div>
            </div>
            <div>
              <Text type="h3">&nbsp;</Text>
              {work.editions?.map((edition, index) => {
                if (index >= minIndexRightColumn) {
                  return <EditionBloc key={"editionbloc-" + edition.id}
                                      work={work} right edition={edition} />;
                }
              })}
            </div>
          </div>
        )}
      </div>
    );
  }

  const bgImg = work.revealtimestamp > 0 ? undefined : work.img;
  const hMode = skin === 'cameras-club' ? 'greyOnComputer' : 'fade';
  return (
    <>
      {showModalShare && <ModalShare work={work} onClose={() => setShowModalShare(false)} />}
      <BackgroundWithOverlay image={bgImg}>
        <Header mode={hMode} />
        <Container>
          { renderTop() }
          <div className={style.descriptionContainer}>
            <Description truncHeight={200} overlayColor="var(--pnft-background)">
              {work.description}
            </Description>
          </div>
          <hr />
          <PurchaseUnrevealedBloc work={ work } />
          { renderRevealedEditions() }
        </Container>
      </BackgroundWithOverlay>
    </>
  );
}
