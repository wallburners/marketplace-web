import style from "./Header.module.scss";
import Image from "next/image";
import Logo from "app/assets/img/logo_wallburner.png";
import { Text } from "app/components";

export default function Header() {
  return (
    <div className={style.headerContainer}>
      <div>
        <Image src={Logo} />
      </div>
      <div>
        <Text>Se connecter</Text>
      </div>
    </div>
  );
}
