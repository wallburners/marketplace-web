import Image from "next/image";
import { Text } from "app/components";
import Burn from "app/assets/img/rareness/burn.svg?url";
import PNFT from "app/assets/img/rareness/pnft.svg?url";
import Moonspace from "app/assets/img/rareness/moonspace.svg?url";
import style from "./EditionFlag.module.scss";
import useTranslation from "i18n";
import { useSkin } from "app/context";

export default function EditionFlag({ total, text, multiline }) {
  const translation = useTranslation();
  const skin = useSkin();
  const icon = {
    'pnft-io': PNFT,
    'moonspace-io': Moonspace,
  }[skin] ?? Burn;

  function renderText(rareness) {
    return <h3><Text color="highlight">{text} {rareness}</Text></h3>;
  }

  function renderFlames(n) {
    return [...Array(n)].map((e, i) => 
      <div className={style.containerImage} key={i}>
        <Image src={icon} layout="fixed" width={20} height={20} />
      </div>
    );
  }

  const definition = translation.rareness.find(
    (d) => total >= ( d.min ?? 0 )
           && total <= ( d.max ?? Number.MAX_SAFE_INTEGER ),
  );
  const direction = multiline ? 'column' : 'row';

  return total > 0 ? (
    <div className={style.container} style={{ flexDirection : direction }}>
      <div className={style.flameContainer}>
        { renderFlames(definition.iconCount) }
      </div>
      <div>{ renderText(definition.label) }</div>
    </div>
  ) : <></>;
}
