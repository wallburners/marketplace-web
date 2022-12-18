import { ButtonWithIcon, Container, Description, SocialButtons, Tag, Text } from "app/components";
import Avatar from "app/assets/img/avatar_big.png";
import style from "./HeaderBloc.module.scss";
import Image from "next/image";
import { Utils } from "app/utils";
import useTranslation from "i18n";
import { useMemo } from "react";
import { useSkin } from "app/context";

export default function HeaderBloc({ artist, collector, curator }) {
  const translation = useTranslation();
  const skin = useSkin();

  /* ADAPTER - centralisation of entity specs. */
  const data = useMemo(() => {
    if (artist) {
      return artist;
    } else if (collector) {
      return collector;
    } else if (curator) {
      return curator;
    }
  }, [artist, collector, curator]);

  function computeType() {
    if (artist) {
      return translation.explorer.artist;
    } else if (collector) {
      return translation.explorer.collector;
    } else if (curator) {
      return translation.explorer.curator;
    }
  }

  function renderNbOfWorks() {
    return `${data.workscount || 0} ${translation.artworks}`;
  }

  return (
    <Container className={style.container}>
      <div className={style.avatarAndNameContainer}>
        <div className={style.avatarContainer}>
          <img src={data.img} />
        </div>
        <div className={style.nameContainer}>
          <div className={[style.typeTag, style[skin]].join(" ")}>
            <Text type="h5">{computeType()}</Text>
          </div>
          <Text type="h3">
            <h1>{Utils.truncate(data?.name, 30)}</h1>
          </Text>
          <Text type="mute">{renderNbOfWorks()}</Text>
        </div>
      </div>
      <div className={style.informationsContainer}>
        <Description
          truncHeight={150}
          overlayColor={skin === "pnft-io" ? "#FFFFFF" : undefined}
        >
          {data.description}
        </Description>
        <div className={style.tagsContainer}>
          {data.tags?.map((tag, index) => (
            <Tag key={"tag-explore-" + tag + "-" + index} name={tag} />
          ))}
        </div>
        <div className={style.socialContainer}>
          <SocialButtons socials={data.social} />
        </div>
      </div>
    </Container>
  );
}
