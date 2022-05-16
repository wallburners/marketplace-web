import style from "./ArtworkBloc.module.scss";
import { Icon, Text } from "app/components";
import { Utils } from "app/utils";
import useTranslation from "i18n";
import Link from "next/link";
import { ButtonLike } from "../../../WorkScreen/components";

export default function ArtworkBloc({ work, imageSize = 175, activeWork, hideLocate = false, onLocate = () => {} }) {
  const translation = useTranslation();

  function renderBottom() {
    if (work.whitelisted === true) {
      return (
        <div className={style.likeAndPriceContainer}>
          <div className={style.like}>
            <ButtonLike workId={work.id} likecount={work.likecount || 0}
                        userliked={work.userliked} border={false} />
          </div>
          <Text type="h4" color="fire" linkTo={`/work/${work.id}`}>
            {translation.whitelisted}
            &nbsp;<span className={style.angleRight}>&gt;&gt;</span>
          </Text>
        </div>
      );
    } else if (work.droptimestamp) {
      return (
        <div className={style.burningInContainer}>
          <Text type="h4" color="orange">
            {translation.burningIn.text}
          </Text>
          <Text type="h4">{Utils.countdownFromNowToDate(work.droptimestamp).fancyText}</Text>
        </div>
      );
    }
    return (
      <div className={style.likeAndPriceContainer}>
        <div className={style.like}>
          <ButtonLike workId={work.id} likecount={work.likecount || 0}
                      userliked={work.userliked} border={false} />
        </div>
        <Text type="h4">{work.pricetag}</Text>
      </div>
    );
  }

  return (
    <div className={`${style.container} ${activeWork && activeWork.id === work.id ? style.selected : ""}`}>
      <div className={style.artworkImageContainer}>
        <div>
          <Link href={`/work/${work.id}`}>
            <a>
              <img className={style.image} height={imageSize} width={imageSize} alt={work.name} src={work.img} />
            </a>
          </Link>
        </div>
        <div className={style.editionsLabel}>
          { work.editioncount && (
            <Text type="small">
              {translation.editionCount(work.editioncount)}
            </Text>
          )}
        </div>
      </div>
      <div className={style.informationContainer}>
        <div className={style.descriptionContainer}>
          <div onClick={e => e.stopPropagation()} className={style.linkAndLocateContainer}>
            <Text linkTo={`/work/${work.id}`} type="h4">
              <h3>{work.name}</h3>
            </Text>
            <div className={style.locateContainer}>
              {!hideLocate && (
                <div className={style.locate} onClick={() => onLocate(work)}>
                  <Icon size={24} name="map-pin" />
                </div>
              )}
            </div>
          </div>
          <div>
            <Text>
              {work.artists[0].name} - {Utils.toFullYear(work.timestamp)}
            </Text>
          </div>
          {work.left >0 && (
            <Text>
              {work.left}/{work.total} {translation.burnAvailable(work.left)} 
            </Text>
          )}
        </div>
        <div className={style.bottomContainer}>{renderBottom()}</div>
      </div>
    </div>
  );
}
