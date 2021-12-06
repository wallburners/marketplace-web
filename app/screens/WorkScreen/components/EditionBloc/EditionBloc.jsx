import style from "./EditionBloc.module.scss";
import Image from "next/image";
import { Button, Text } from "app/components";

export default function EditionBloc({ right = false, image, price, label, availability }) {
  return (
    <div className={`${right && style.containerRight}`}>
      <div className={style.imageContainer}>
        <Image src={image} layout={"responsive"} objectFit={"cover"} />
      </div>
      <div className={style.infoContainer}>
        <Text type="h3">{price} ETH</Text>
        <div className={style.info}>
          <Text>Unique</Text>
          <Text>01/01 burn dispo</Text>
        </div>
        <div className={style.button}>
          <Button linkTo="/burn/1" type="large-outlined" stretch>
            ACHETER
          </Button>
        </div>
      </div>
    </div>
  );
}
