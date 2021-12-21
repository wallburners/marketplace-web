import style from "./EditionBloc.module.scss";
import Image from "next/image";
import { Button, EditionFlag, ImageWithVisualizer, Text } from "app/components";
import { editionService } from "app/services";
import useTranslation from "i18n";
import { Utils } from "app/utils";

export default function EditionBloc({ right = false, work, edition }) {
  const translation = useTranslation();

  function renderPrice() {
    let price = editionService.getPriceRange(edition);
    return <Text type="h3">{price}</Text>;
  }
  function renderFlag() {
    return <EditionFlag />;
  }

  function renderAvailability() {
    if (!edition.left) {
      return <Text>Indisponible</Text>;
    }
    let available = Utils.pad2(edition.left);
    let total = Utils.pad2(edition.total);

    return (
      <div>
        <Text type="bold">{available}</Text>
        <Text>/{total} </Text>
        <Text>{translation.burnAvailable}</Text>
      </div>
    );
  }

  function renderCTA() {
    if (!edition.left) {
      return (
        <Button linkTo={`/edition/${edition.id}`} type="large-outlined" stretch>
          {translation.seeBurnsList}
        </Button>
      );
    }
    return (
      <Button linkTo={`/edition/${edition.id}`} type="large-outlined" stretch>
        {translation.buy}
      </Button>
    );
  }

  return (
    <div className={`${right && style.containerRight}`}>
      <div className={style.imageContainer}>
        <ImageWithVisualizer src={edition.img}>
          <img src={edition.img} />
        </ImageWithVisualizer>
      </div>
      <div className={style.infoContainer}>
        {renderPrice()}
        <div className={style.info}>
          {renderFlag()}
          {renderAvailability()}
        </div>
        <div className={style.button}>{renderCTA()}</div>
      </div>
    </div>
  );
}
