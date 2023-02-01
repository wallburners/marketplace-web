import Image from "next/image";
import { Text } from "app/components";
import PropTypes from "prop-types";
import Burn from "app/assets/img/rareness/burn.svg";
import Camera from "app/assets/img/rareness/camera.svg";
import PNFT from "app/assets/img/rareness/pnft.svg";
import style from "./EditionFlag.module.scss";
import useTranslation from "i18n";
import { useSkin } from "app/context";

export default function EditionFlag({ type, text, multiline }) {
  const translation = useTranslation();
  const skin = useSkin();
  const icon = {
    'cameras-club': Camera,
    'pnft-io': PNFT,
  }[skin] ?? Burn;

  function renderText(rareness) {
    return <Text color="orange"><h3>{text} {rareness}</h3></Text>;
  }

  function renderFlames(n) {
    return [...Array(n)].map((e, i) => 
      <div className={style.containerImage} key={i}>
        <Image src={icon} layout="fixed" width={20} height={20} />
      </div>
    );
  }

  const flames = { rare: 1, ultrarare: 2, unique: 3 }[type];
  const rareness = translation[type];
  const direction = multiline ? 'column' : 'row';

  return (
    <div className={style.container} style={{ flexDirection : direction }}>
      <div className={style.flameContainer}>
        { renderFlames(flames) }
      </div>
      <div>{ renderText(rareness) }</div>
    </div>
  );
}

EditionFlag.propTypes = {
  type: PropTypes.oneOf(["unique", "rare", "ultrarare"]),
};
