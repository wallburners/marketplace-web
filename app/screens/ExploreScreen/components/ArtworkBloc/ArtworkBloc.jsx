import style from "./ArtworkBloc.module.scss";
import { Text } from "app/components";
import Link from "next/link";
import { Utils } from "app/utils";
import useTranslation from "i18n";
import { useEffect, useState } from "react";

export default function ArtworkBloc({ artist, work, imgWidth = 150, onClick = () => {}, activeWork }) {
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
      <div>
        <img width={imgWidth} src={work.img} />
      </div>
      <div className={style.descriptionContainer}>
        <div onClick={e => e.stopPropagation()} className={style.linkContainer}>
          <Link href={`/work/${work.id}`}>
            <a>
              <Text type="h4">{work.name}</Text>
            </a>
          </Link>
        </div>

        <Text type="mute">
          {artist.name} - {Utils.toFancyDate(work.timestamp)}
        </Text>
      </div>
      <div className={style.rightContainer}>{renderBottom()}</div>
    </div>
  );
}
