import { useEffect, useRef, useState } from "react";
import Image from "next/image";
import style from "./WorkScreen.module.scss";
import Link from "next/link";
import Avatar from "app/assets/img/avatar.png";
import Background from "app/assets/img/img_background.png";
import { BackgroundWithOverlay, ButtonWithIcon, Container, Header, Text, Tag } from "app/components";
import { EditionBloc } from "./components";
import { Utils } from "app/utils";
import useTranslation from "i18n";

const STICKY_TOP = 110;

export default function WorkScreen({ work = {} }) {
  const [stickyTop, setStickyTop] = useState(STICKY_TOP);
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

  return (
    <BackgroundWithOverlay image={Background}>
      <Header fade />
      <Container>
        <div className={style.titleContainer}>
          <Text type="h1">{work.name}</Text>
        </div>

        <div className={style.artistAndOptionsContainer}>
          <div>
            <Link href={`/artist/${work.artists[0].id}`}>
              <a className={style.artistLink}>
                <div className={style.artistContainer}>
                  <Image src={Avatar} objectFit="contain" />
                  <div className={style.info}>
                    <div>
                      <Text type="bold">{work.artists[0].name}</Text>
                    </div>
                    <div>
                      <Text type="small">
                        {work.artists[0].worksCount} {translation.artworks}
                      </Text>
                    </div>
                  </div>
                </div>
              </a>
            </Link>
          </div>
          <div className={style.galleryContainer}>
            <div>
              <Text type="bold">{translation.gallery}</Text>
            </div>
            <div>
              <Text type="small">-</Text>
            </div>
          </div>
          <div className={style.optionsContainer}>
            <ButtonWithIcon responsive icon="heart_inactive">
              {work.likeCount}
            </ButtonWithIcon>
            <ButtonWithIcon responsive icon="share">
              {translation.share}
            </ButtonWithIcon>
          </div>
        </div>
        <hr />
        <div className={style.informationsContainer}>
          <div>
            <Text>{Utils.toFancyDate(work.timestamp)}</Text>
          </div>
          <div>
            <Text>{work.lat + ", " + work.long}</Text>
          </div>
          <div className={style.tagsContainer}>
            {work.tags?.map(tag => (
              <Tag name={tag} />
            ))}
          </div>
        </div>
        <hr />
        <div className={style.descriptionContainer}>
          <Text>
            <div dangerouslySetInnerHTML={{ __html: work.description }} />
          </Text>
        </div>
        <hr />
        <div className={style.editionsContainer}>
          {work.editions?.length && (
            <div className={style.editionsWrapper}>
              <div>
                <div ref={stickyColumnRef} style={{ top: stickyTop + "px" }} className={style.editionsStickyColumn}>
                  <Text type="h3">
                    {translation.editions}{" "}
                    <Text type="h3" color="grey">
                      ({work.editions.length})
                    </Text>
                  </Text>
                  <EditionBloc work={work} edition={work.editions[0]} />
                </div>
              </div>
              <div>
                <Text type="h3">&nbsp;</Text>
                {work.editions?.map((edition, index) => {
                  if (index !== 0) {
                    return <EditionBloc work={work} right edition={edition} />;
                  }
                })}
              </div>
            </div>
          )}
        </div>
      </Container>
    </BackgroundWithOverlay>
  );
}
