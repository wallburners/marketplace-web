import style from "./BackgroundWithOverlay.module.scss";
import Image from "next/image";
import { useState } from "react";

export default function BackgroundWithOverlay({ height = "50vh", image, children }) {
  const [showOverlay, setShowOverlay] = useState(false);
  return (
    <div className={style.layout}>
      <div style={{ height }} className={style.backgroundContainer}>
        {showOverlay && <div className={style.overlay} />}
        { image &&
          <Image alt="Main background" src={image} layout="fill"
                 objectFit="cover" onLoad={() => setShowOverlay(true)}
          />
        }
      </div>
      <div className={style.content}>{children}</div>
    </div>
  );
}
