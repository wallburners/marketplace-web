import style from "./EditionBloc.module.scss";
import Image from "next/image";
import { Button, EditionFlag, Text } from "app/components";
import { editionService } from "app/services";
import useTranslation from "i18n";
import { Utils } from "app/utils";

export default function EditionBloc({ right = false, work, edition }) {
  const translation = useTranslation();

  function computePrice() {
    return editionService.getPriceRange(edition);
  }

  function renderAvailability() {
    let available = Utils.pad2(edition.left);
    let total = Utils.pad2(edition.total);
    return (
      <>
        <Text type="bold">{available}</Text>
        <Text>/{total}</Text> {translation.burnAvailable}
      </>
    );
  }

  return (
    <div className={`${right && style.containerRight}`}>
      <div className={style.imageContainer}>
        <Image src={edition.img} layout={"responsive"} objectFit={"cover"} width={120} height={120} />
      </div>
      <div className={style.infoContainer}>
        <Text type="h3">{computePrice()}</Text>
        <div className={style.info}>
          <EditionFlag />
          <Text>{renderAvailability()}</Text>
        </div>
        <div className={style.button}>
          <Button linkTo={`/edition/${edition.id}`} type="large-outlined" stretch>
            {translation.buy}
          </Button>
        </div>
      </div>
    </div>
  );
}
