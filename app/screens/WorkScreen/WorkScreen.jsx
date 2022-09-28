import { useEffect, useRef, useState } from "react";
import style from "./WorkScreen.module.scss";
import Link from "next/link";
import {
  BackgroundWithOverlay,
  BurningIn,
  Button,
  ButtonWithIcon,
  Container,
  Description,
  Header,
  PurchaseUnrevealedBloc,
  Tag,
  Text,
} from "app/components";
import { ButtonLike, EditionBloc, ModalShare } from "./components";
import { Utils } from "app/utils";
import useTranslation from "i18n";

const STICKY_TOP = 110;

export default function WorkScreen({ work = {} }) {
  const [stickyTop, setStickyTop] = useState(STICKY_TOP);
  const [minIndexRightColumn, setMinIndexRightColumn] = useState(work.droptimestamp ? 0 : 1);
  const [showModalShare, setShowModalShare] = useState(false);
  const stickyColumnRef = useRef();
  const translation = useTranslation();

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
    const lat = Math.abs(work.lat).toFixed(4) + "° " + (work.lat > 0 ? "N" : "S");
    const lg = Math.abs(work.long).toFixed(4) + "° " + (work.long > 0 ? "E" : "W");
    return (
      <Text>
        <h2>{lat + ", " + lg}</h2>
      </Text>
    );
  }

  function renderUnrevealedTop() {
    if (work.revealtimestamp) {
      return  (<>
        <div className={style.artistAndOptionsContainer}>
          { work.artists && work.artists.length > 0 && (<div>
            <Link href={`/artist/${work.artists[0].id}`}>
              <a className={style.artistLink}>
                <div className={style.artistContainer}>
                  <img src={work.artists[0].img} alt={work.artists[0].name} />
                  <div className={style.info}>
                    <div>
                      <Text type="bold">
                        <h2>{work.artists[0].name}</h2>
                      </Text>
                    </div>
                    <div>
                      <Text type="small">
                        {work.artists[0].workscount} {translation.artworks}
                      </Text>
                    </div>
                  </div>
                </div>
              </a>
            </Link>
          </div>)}

          <div className={style.optionsContainer}>
            <button className={style.buttonLike}>
              <ButtonLike likecount={work.likecount} workId={work.id}
                          userliked={work.userliked} />
            </button>
            <ButtonWithIcon responsive icon="share" onClick={handleOnClickShare}>
              {translation.share}
            </ButtonWithIcon>
          </div>
          <div className={style.tagsContainer}>
            {work.tags?.map((tag, index) => (
              <Tag key={"tag-work-" + tag + "-" + index} name={tag} />
            ))}
          </div>
        </div>
        <hr />
      </>);
    }
 }

  function renderRevealedTop() {
    if (work.revealtimestamp) {
      return <></>;
    }
    return  (<>
      <div className={style.titleContainer}>
        <Text type="h1">
          <h1>{work.name}</h1>
        </Text>
      </div>
      <div className={style.artistAndOptionsContainer}>
        { work.artists && work.artists.length > 0 && (<div>
          <Link href={`/artist/${work.artists[0].id}`}>
            <a className={style.artistLink}>
              <div className={style.artistContainer}>
                <img src={work.artists[0].img} alt={work.artists[0].name} />
                <div className={style.info}>
                  <div>
                    <Text type="bold">
                      <h2>{work.artists[0].name}</h2>
                    </Text>
                  </div>
                  <div>
                    <Text type="small">
                      {work.artists[0].workscount} {translation.artworks}
                    </Text>
                  </div>
                </div>
              </div>
            </a>
          </Link>
        </div>)}

        <div className={style.optionsContainer}>
          <button className={style.buttonLike}>
            <ButtonLike likecount={work.likecount} workId={work.id}
                        userliked={work.userliked} />
          </button>
          <ButtonWithIcon responsive icon="share" onClick={handleOnClickShare}>
            {translation.share}
          </ButtonWithIcon>
        </div>
      </div>
      <hr />
      <div className={style.informationsContainer}>
        <div>
          <Text>
            <h2>{Utils.toFancyDate(work.timestamp)}</h2>
          </Text>
        </div>
        <div>{renderCoordinates()}</div>
        <div className={style.tagsContainer}>
          {work.tags?.map((tag, index) => (
            <Tag key={"tag-work-" + tag + "-" + index} name={tag} />
          ))}
        </div>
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
  return (
    <>
      {showModalShare && <ModalShare work={work} onClose={() => setShowModalShare(false)} />}
      <BackgroundWithOverlay image={bgImg}>
        <Header mode="fade" />
        <Container>
          { renderRevealedTop() }
          { renderUnrevealedTop() }
          <div className={style.descriptionContainer}>
            <Description truncHeight={200} overlayColor="#121212">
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
