import { Text } from "app/components/index";
import Image from "next/image";
import style from "./UserWithIcon.module.scss";
import Avatar from "app/assets/img/avatar.png";

export default function UserWithIcon({ image, name }) {
  return (
    <div className={style.container}>
      <div className={style.containerImage}>
        <Image layout="fixed" src={image || Avatar} width={24} height={24} />
      </div>
      <Text type="small">{name}</Text>
    </div>
  );
}
