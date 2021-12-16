import { useEffect, useRef, useState } from "react";
import Image from "next/image";
import style from "./WorkScreen.module.scss";
import Avatar from "app/assets/img/avatar.png";
import Background from "app/assets/img/img_background.png";
import { BackgroundWithOverlay, ButtonWithIcon, Container, Header, Text } from "app/components";
import { EditionBloc, WorkInformation } from "./components";
import { Utils } from "app/utils";

export default function WorkScreen({ work = {} }) {
  const [stickyTop, setStickyTop] = useState(20);
  const stickyColumnRef = useRef();

  function onWindowResize() {
    const stickyColumnHeight = stickyColumnRef.current?.clientHeight;
    if (stickyColumnHeight) {
      let top = window.innerHeight - stickyColumnHeight;
      if (top < 20) {
        setStickyTop(top - 20);
      } else {
        setStickyTop(20);
      }
    }
  }

  useEffect(() => {
    window.addEventListener("resize", onWindowResize);
    onWindowResize();
    return () => window.removeEventListener("resize", onWindowResize);
  }, []);

  return (
    <BackgroundWithOverlay image={Background}>
      <Header />
      <Container>
        <Text type="h1">{work.name}</Text>

        <div className={style.artistAndOptionsContainer}>
          <div>
            <div className={style.artistContainer}>
              <Image src={Avatar} objectFit="contain" />
              <div className={style.info}>
                <div>
                  <Text type="bold">{work.artists[0].name}</Text>
                </div>
                <div>
                  <Text type="small">{work.artists[0].worksCount} oeuvre(s)</Text>
                </div>
              </div>
            </div>
          </div>
          <div className={style.optionsContainer}>
            <ButtonWithIcon icon="heart_inactive">{work.likeCount}</ButtonWithIcon>
            <ButtonWithIcon icon="share">Partager</ButtonWithIcon>
          </div>
        </div>
        <div className={style.informationsContainer}>
          <WorkInformation contentLeft="Lieu" contentRight={`44° 1' 19.651" N 1° 21' 10.656" E `} />
          <WorkInformation contentLeft="Date" contentRight={Utils.toFancyDate(work.timestamp)} />
          <WorkInformation contentLeft="Gallerie" contentRight="Stern Pissarro Gallery" />
          <div>
            <Text>{work.description}</Text>
          </div>
        </div>
        <div className={style.editionsContainer}>
          {work.editions?.length && (
            <div className={style.editionsWrapper}>
              <div>
                <div ref={stickyColumnRef} style={{ top: stickyTop + "px" }} className={style.editionsStickyColumn}>
                  <Text type="h3">LES EDITIONS</Text>
                  <EditionBloc work={work} edition={work.editions[0]} />
                </div>
              </div>
              <div>
                <Text type="h3">&nbsp;</Text>
                {work.editions.map((edition, index) => {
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
