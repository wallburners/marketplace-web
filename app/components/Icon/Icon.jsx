import React from "react";
import style from "./Icon.module.scss";
import Image from "next/image";

export default React.forwardRef(({ name, pointer, onClick = () => {}, size = 24, children }, ref) => {
  return (
    <div
      ref={ref}
      className={`${style.icon} ${pointer && style.pointer}`}
      onClick={onClick}
      style={{ width: size + "px", height: size + "px" }}
    >
      <Image src={require(`app/assets/img/icon/${name}.svg`)} layout="fill" />
    </div>
  );
});
