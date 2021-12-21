import style from "./Icon.module.scss";
import Image from "next/image";

export default function Icon({ name, onClick = () => {}, size = 24 }) {
  return (
    <div className={style.icon} onClick={onClick} style={{ width: size + "px", height: size + "px" }}>
      <Image src={require(`app/assets/img/icon/${name}.svg`)} layout="fill" />
    </div>
  );
}
