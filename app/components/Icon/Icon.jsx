import React from "react";
import style from "./Icon.module.scss";
import Image from "next/image";
import { useSkin } from "app/context";

export default React.forwardRef(({ name, pointer, onClick = () => {}, size = 24, children }, ref) => {
  const skin = useSkin();
  return (
    <div
      ref={ref}
      className={`${style.icon} ${pointer && style.pointer}`}
      onClick={onClick}
      style={{ width: size + "px", height: size + "px" }}
    >
      <Image src={require(`app/assets/img/icon/${skin}/${name}.svg`)} layout="fill" />
    </div>
  );
});
