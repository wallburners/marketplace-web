import { useEffect, useRef, useState } from "react";
import Image from "next/image";
import style from "./WorkScreen.module.scss";
import Avatar from "app/assets/img/avatar.png";
import Background from "app/assets/img/img_background.png";
import Edition1 from "app/assets/img/img_edition_unique.png";
import Edition2 from "app/assets/img/img_edition_2.png";
import Edition3 from "app/assets/img/img_edition_3.png";
import { BackgroundWithOverlay, ButtonWithIcon, Container, Header, Text } from "app/components";
import { EditionBloc, WorkInformation } from "./components";

export default function WorkScreen({ work = {} }) {
  const [stickyTop, setStickyTop] = useState(20);
  const stickyColumnRef = useRef();

  console.debug(work);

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
                  <Text type="bold">Lady K</Text>
                </div>
                <div>
                  <Text type="small">28 oeuvres</Text>
                </div>
              </div>
            </div>
          </div>
          <div className={style.optionsContainer}>
            <ButtonWithIcon icon="heart_inactive">28</ButtonWithIcon>
            <ButtonWithIcon icon="share">Partager</ButtonWithIcon>
          </div>
        </div>
        <div className={style.informationsContainer}>
          <WorkInformation contentLeft="Lieu" contentRight={`44° 1' 19.651" N 1° 21' 10.656" E `} />
          <WorkInformation contentLeft="Date" contentRight="21 novembre 2021" />
          <WorkInformation contentLeft="Gallerie" contentRight="Stern Pissarro Gallery" />
          <div>
            <Text>
              Lorem ipsum dolor sit amet, consectetur adipiscing elit. Turpis vivamus velit faucibus non turpis
              vulputate. Mauris, viverra est aliquam hendrerit viverra mollis cras mi. Netus diam varius blandit egestas
              orci. A, facilisis facilisis in nulla nascetur sit maecenas porttitor. Aliquet bibendum pellentesque quis
              habitant neque mauris fermentum, laoreet ultricies. Ac netus interdum sagittis sed amet, purus. Bibendum
              leo eu commodo, mattis at aliquam libero, nisi.
            </Text>
          </div>
        </div>
        <div className={style.editionsContainer}>
          <div className={style.editionsWrapper}>
            <div>
              <div ref={stickyColumnRef} style={{ top: stickyTop + "px" }} className={style.editionsStickyColumn}>
                <Text type="h3">LES EDITIONS</Text>
                <EditionBloc image={Edition1} price="0.1" />
              </div>
            </div>
            <div>
              <Text type="h3">&nbsp;</Text>
              <EditionBloc right image={Edition2} price="0.1 - 0.5" />
              <EditionBloc right image={Edition3} price="0.08" />
              <EditionBloc right image={Edition3} price="0.08" />
              <EditionBloc right image={Edition3} price="0.08" />
            </div>
          </div>
        </div>
      </Container>
    </BackgroundWithOverlay>
  );
}
