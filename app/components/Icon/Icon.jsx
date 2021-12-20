import style from "./Icon.module.scss";
import Image from "next/image";

export default function Icon({ name, onClick = () => {} }) {
  return (
    <div className={style.icon} onClick={onClick}>
      <Image src={require(`app/assets/img/icon/${name}.svg`)} layout="fixed" />
    </div>
  );
}
