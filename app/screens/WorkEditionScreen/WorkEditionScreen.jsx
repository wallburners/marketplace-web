import style from "./WorkEditionScreen.module.scss";
import { Header, Container, Text, Icon } from "app/components";
import Image from "next/image";
import Link from "next/link";

import Edition1 from "app/assets/img/img_edition_unique.png";
import { BurnListBloc } from "./components";

export default function WorkEditionScreen({}) {
  return (
    <>
      <div className={style.headerContainer}>
        <Header />
      </div>
      <div className={style.container}>
        <Container>
          <div className={style.containerLeft}>
            <Link href={"/work/1"}>
              <a className={style.containerBack}>
                <Icon name="back" />
                <Text type={"h4"}>L'édition</Text>
              </a>
            </Link>
            <div className={style.containerImage}>
              <Image src={Edition1} layout="fill" objectFit={"contain"} />
            </div>
          </div>
        </Container>
        <div className={style.containerRight}>
          <Text type="h2">LOREM IPSUM 01</Text>
          <div className={style.containerTextDescription}>
            <Text>
              Lorem ipsum dolor sit amet, consectetur adipiscing elit. Tellus lorem aliquet a mauris pulvinar at feugiat
              massa : Lorem ipsum Lorem ipsum Lorem ipsum
            </Text>
          </div>
          <Text type="h3">LISTE DES BURNS</Text>
          <hr />
          <BurnListBloc price={0.6} index={1} />
          <hr />
          <BurnListBloc price={0.6} index={1} />
          <hr />
          <BurnListBloc price={0.6} index={1} />
          <hr />
          <BurnListBloc price={0.6} index={1} />
          <hr />
          <BurnListBloc price={0.6} index={1} />
          <hr />
        </div>
      </div>
    </>
  );
}
