import { Text } from "app/components";
import style from "./Description.module.scss";
import { useEffect, useRef, useState } from "react";
import useTranslation from "../../../i18n";

export default function Description({ truncHeight, overlayColor = "#242525", children }) {
  const [trunc, setTrunc] = useState(!!truncHeight);
  const [truncable, setTruncable] = useState(!!truncHeight);

  const ghost = useRef();
  const translation = useTranslation();

  function renderTrunc() {
    if (trunc) {
      return (
        <div
          className={style.container}
          style={{
            height: truncHeight,
          }}
        >
          <div
            className={style.overlay}
            style={{
              height: truncHeight,
              background: `linear-gradient(to bottom, rgba(255,255,255, 0) 0%, ${overlayColor} 87%)`,
            }}
          />
          <Text>
            <div dangerouslySetInnerHTML={{ __html: children }} />
          </Text>

          <div className={style.moreButton} onClick={() => setTrunc(false)}>
            <Text type="bold">{translation.seeMore}</Text>
          </div>
        </div>
      );
    }
  }

  function renderFull() {
    if (!trunc) {
      return (
        <div className={style.container}>
          <Text>
            <div dangerouslySetInnerHTML={{ __html: children }} />
          </Text>
          {truncable && (
            <div className={style.lessButton} onClick={() => setTrunc(true)}>
              <Text type="bold">{translation.seeLess}</Text>
            </div>
          )}
        </div>
      );
    }
  }

  useEffect(() => {
    if (truncable && ghost.current) {
      if (ghost.current.offsetHeight < truncHeight) {
        setTruncable(false);
        setTrunc(false);
      }
    }
  }, [ghost]);

  return (
    <div className={style.relative}>
      {truncable && <div ref={ghost} className={style.ghost} dangerouslySetInnerHTML={{ __html: children }} />}
      {renderTrunc()}
      {renderFull()}
    </div>
  );
}
