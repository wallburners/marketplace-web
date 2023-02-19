import style from "./EditionBloc.module.scss";
import {
  Availability,
  Button,
  EditionFlag,
  ImageWithVisualizer,
  Text,
} from "app/components";
import useTranslation from "i18n";
import { Utils } from "app/utils";
import Link from "next/link";

export default function EditionBloc({ right = false, work, edition }) {
  const translation = useTranslation();

  function renderFlag() {
    return <EditionFlag type={edition.rarenesscode?.toLowerCase()} />;
  }

  function renderAvailability() {
    if (work.revealtimestamp) {
      return <></>;
    }
    return <Availability left={edition.left} total={edition.total} />
  }

  function renderCTA() {
    if (work.revealtimestamp || work.droptimestamp || edition.left === 0) {
      return (
        <Button linkTo={`/edition/${edition.id}`} type="large-outlined" stretch>
          {translation.seeBurnsList}
        </Button>
      );
    }

    return (
      <Button linkTo={`/edition/${edition.id}`} type="large-outlined" stretch>
        {translation.editionBuy}
      </Button>
    );
  }
  
  function renderPrice() {
    const priceString = edition.pricetag
      ? [edition.pricetag, edition.pricetageuro].join("/")
      : "";
    if (work.revealtimestamp) {
      return <></>;
    }
    if (edition.burns.some((b) => b.whitelisted)) {
      return (<>
        <Text type="h3" color="fire">{priceString}</Text>
        <Text type="h4" color="fire">{translation.whitelistPrice}</Text>
      </>);
    }
    return <Text type="h3">{priceString}</Text>;
  }
  function renderInfo() {
    if (work.droptimestamp) {
      return (
        <div className={style.infoContainer}>
          <div className={style.button}>{renderCTA()}</div>
        </div>);
    }
    return (
      <div className={style.infoContainer}>
        <Link href={`/edition/${edition.id}`}>
          <a>
            {renderPrice()}
            <div className={style.info}>
              {renderFlag()}
              {renderAvailability()}
            </div>
          </a>
        </Link>
        <div className={style.button}>{renderCTA()}</div>
      </div>);
  }

  return (
    <div className={`${right && style.containerRight}`}>
      <div className={style.imageContainer}>
        <ImageWithVisualizer src={edition.img} border="true">
          <img src={edition.img} />
        </ImageWithVisualizer>
      </div>
      {renderInfo()}
    </div>
  );
}
