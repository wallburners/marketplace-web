import Image from "next/image";
import PropTypes from "prop-types";
import Burn from "app/assets/img/icon/burn.svg";
import style from "./EditionFlag.module.scss";
import useTranslation from "i18n";

export default function EditionFlag({ type }) {
  const translation = useTranslation();

  function renderRare() {
    if (type === "rare") {
      return (
        <>
          <div className={style.containerImage}>
            <Image src={Burn} layout="fixed" width={20} height={20} />
          </div>
          <span>
            <h3>{translation.rare}</h3>
          </span>
        </>
      );
    }
  }

  function renderHyperRare() {
    if (type === "ultrarare") {
      return (
        <>
          <div className={style.containerImage}>
            <Image src={Burn} layout="fixed" width={20} height={20} />
          </div>
          <div className={style.containerImage}>
            <Image src={Burn} layout="fixed" width={20} height={20} />
          </div>
          <span>
            <h3>{translation.ultrarare}</h3>
          </span>
        </>
      );
    }
  }
  function renderUnique() {
    if (type === "unique") {
      return (
        <>
          <div className={style.containerImage}>
            <Image src={Burn} layout="fixed" width={20} height={20} />
          </div>
          <div className={style.containerImage}>
            <Image src={Burn} layout="fixed" width={20} height={20} />
          </div>
          <div className={style.containerImage}>
            <Image src={Burn} layout="fixed" width={20} height={20} />
          </div>
          <span>
            <h3>{translation.unique}</h3>
          </span>
        </>
      );
    }
  }

  return (
    <div className={style.container}>
      {renderRare()}
      {renderHyperRare()}
      {renderUnique()}
    </div>
  );
}

EditionFlag.propTypes = {
  type: PropTypes.oneOf(["unique", "rare", "ultrarare"]),
};
