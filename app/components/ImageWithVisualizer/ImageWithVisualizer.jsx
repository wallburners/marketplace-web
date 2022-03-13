import { Icon, Text, Visualizer } from "app/components";
import { useState } from "react";
import Image from "next/image";
import style from "./ImageWithVisualizer.module.scss";
import useTranslation from "i18n";

export default function ImageWithVisualizer({
  src,
  type = "image",
  children,
  border,
}) {
  const translation = useTranslation();
  const [showVisualizer, setShowVisualizer] = useState(false);

  function renderImage() {
    if (type === "image") {
      return <img className={style.image} src={src} />;
    }
  }

  function renderVideo() {
    if (type === "video") {
      return (
        <video className={style.video} playsInline autoPlay muted loop controls={true}>
          <source src={src} type="video/mp4" />
        </video>
      );
    }
  }

  const containerClasses = `${style.container} ${border ? style.wbrder : ''}`;
  return (
    <>
      {showVisualizer && (
        <Visualizer onClose={() => setShowVisualizer(false)}>
          {renderImage()}
          {renderVideo()}
        </Visualizer>
      )}
      <div className={containerClasses} onClick={() => setShowVisualizer(true)}>
        <div className={style.overlayTitle}>
          <Icon name="eye" />
          <Text>{translation.see}</Text>
        </div>
        {children}
      </div>
    </>
  );
}
