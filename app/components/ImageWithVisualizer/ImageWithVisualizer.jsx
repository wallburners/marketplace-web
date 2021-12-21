import { Icon, Text, Visualizer } from "app/components";
import { useState } from "react";
import Image from "next/image";
import style from "./ImageWithVisualizer.module.scss";
import useTranslation from "i18n";

export default function ImageWithVisualizer({ src, type = "image", children }) {
  const translation = useTranslation();
  const [showVisualizer, setShowVisualizer] = useState(false);

  function renderImage() {
    if (type === "image") {
      return <Image src={src} layout="fill" objectFit="contain" />;
    }
  }
  function renderVideo() {
    if (type === "video") {
      return (
        <video playsInline autoPlay muted loop controls={true}>
          <source src={src} type="video/mp4" />
        </video>
      );
    }
  }

  return (
    <>
      {showVisualizer && (
        <Visualizer onClose={() => setShowVisualizer(false)}>
          <div className={style.containerVisualizedImage}>
            {renderImage()}
            {renderVideo()}
          </div>
        </Visualizer>
      )}
      <div className={style.container} onClick={() => setShowVisualizer(true)}>
        <div className={style.overlayTitle}>
          <Icon name="eye" />
          <Text>{translation.see}</Text>
        </div>
        {children}
      </div>
    </>
  );
}
