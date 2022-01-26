import style from "./ArtworkBloc.module.scss";
import { Text } from "app/components";
import Link from "next/link";
import { Utils } from "app/utils";
import useTranslation from "i18n";
import { useEffect, useState } from "react";

export default function ArtworkBloc({ work, imgWidth = 150, onClick = () => {}, activeWork }) {
  const translation = useTranslation();
  const [seconds, setSeconds] = useState(0);

  useEffect(() => {
    let interval;

    if (work.droptimestamp) {
      interval = setInterval(() => {
        setSeconds(seconds => seconds + 1);
      }, 1000);
    }

    return () => clearInterval(interval);
  }, []);

  function renderBottom() {
    if (work.droptimestamp) {
      return (
        <div>
          <div>
            <Text type="h5" color="orange">
              {translation.burningIn}
            </Text>
          </div>
          <Text type="h4">{Utils.countdownFromNowToDate(work.droptimestamp)}</Text>;
        </div>
      );
    }
    return <Text type="h4">{work.pricetag}</Text>;
  }

  return (
    <div
      className={`${style.container} ${activeWork && activeWork.id === work.id ? style.selected : ""}`}
      onClick={() => onClick(work)}
    >
      <img width={imgWidth} src={work.img} />
      <div className={style.informationContainer}>
        <div className={style.descriptionContainer}>
          <div onClick={e => e.stopPropagation()} className={style.linkContainer}>
            <Text linkTo={`/work/${work.id}`} type="h4">
              {work.name}
            </Text>
          </div>

          <Text type="mute">
            {work.artists[0].name} - {Utils.toFancyDate(work.timestamp)}
          </Text>
        </div>
        <div className={style.bottomContainer}>{renderBottom()}</div>
      </div>
    </div>
  );
}
