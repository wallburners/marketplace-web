import style from "./Visualizer.module.scss";
import { useEffect, useRef } from "react";
import { Icon } from "app/components";

export default function Visualizer({ onClose, children }) {
  const visualizerRef = useRef();

  function handleOnClickOverlay(event) {
    if (event.target === visualizerRef.current) {
      onClose();
    }
  }

  useEffect(() => {
    if (!document.body.classList.contains("modalOpened")) {
      document.body.classList.add("modalOpened");
    }
    return () => document.body.classList.remove("modalOpened");
  }, []);

  return (
    <div ref={visualizerRef} className={style.overlay} onClick={handleOnClickOverlay}>
      <div className={style.container}>
        <div className={style.closeIcon}>
          <Icon name="close-rounded" onClick={onClose} />
        </div>
        {children}
      </div>
    </div>
  );
}
