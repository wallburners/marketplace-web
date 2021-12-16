import style from "./EditionBloc.module.scss";
import Image from "next/image";
import { Button, Text } from "app/components";
import { editionService } from "app/services";

export default function EditionBloc({ right = false, work, edition }) {
  function computePrice() {
    return editionService.getPriceRange(edition);
  }
  function computeAvailability() {
    return editionService.getAvailability(edition);
  }
  return (
    <div className={`${right && style.containerRight}`}>
      <div className={style.imageContainer}>
        <Image src={edition.img} layout={"responsive"} objectFit={"cover"} width={120} height={120} />
      </div>
      <div className={style.infoContainer}>
        <Text type="h3">{computePrice()}</Text>
        <div className={style.info}>
          <Text>Unique</Text>
          <Text>{computeAvailability()}</Text>
        </div>
        <div className={style.button}>
          <Button linkTo={`/work/${work.id}/edition/${edition.id}`} type="large-outlined" stretch>
            ACHETER
          </Button>
        </div>
      </div>
    </div>
  );
}
