import style from "./ArtworkBloc.module.scss";
import { Icon, Text } from "app/components";
import { Utils, Redirect } from "app/utils";
import useTranslation from "i18n";
import Link from "next/link";
import { ButtonLike } from "app/components";

export default function ArtworkBloc({ work, imageSize = 175, activeWork, hideLocate = false, onLocate = () => {} }) {
  const translation = useTranslation();
  const _hideLocate = hideLocate || work.revealtimestamp > 0
    || work.lat === undefined || work.long === undefined;

  function renderBottom() {
    if (work.whitelisted === true) {
      return (
        <div className={style.likeAndPriceContainer}>
          <div className={style.like}>
            <ButtonLike workId={work.id} likecount={work.likecount || 0}
                        userliked={work.userliked} border={false} />
          </div>
          <Text type="h4" color="whitelist" >
            {translation.whitelisted}
            &nbsp;<span className={style.angleRight}>&gt;&gt;</span>
          </Text>
        </div>
      );
    } else if (work.droptimestamp) {
      return (
        <div className={style.burningInContainer}>
          <Text type="h4" color="highlight">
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
        <div>
          <div><Text type="h4">{work.pricetag}</Text></div>
          <div><Text type="small">{work.pricetageuro}</Text></div>
        </div>
      </div>
    );
  }

  // Will not show if it returns undefined. If not will show what is returned
  const editionLabel = work.editioncount
    ? translation.editionCount(work.editioncount)
    : undefined;
  return (
    <Link href={Redirect.canonical(`/work/${work.id}`, work.name)}>
      <a>
        <div className={`${style.container} ${activeWork && activeWork.id === work.id ? style.selected : ""}`}>
          <div className={style.artworkImageContainer}>
            <div>
              <img className={style.image} height={imageSize} width={imageSize}
                   alt={work.name} src={work.img} />
            </div>
            { editionLabel && (
              <div className={style.editionsLabel}>
                <Text type="small">
                  {editionLabel}
                </Text>
              </div>
            )}
          </div>
          <div className={style.informationContainer}>
            <div className={style.descriptionContainer}>
              <div className={style.linkAndLocateContainer}>
                <Text type="h4">
                  <h3>{work.name}</h3>
                </Text>
                <div className={style.locateContainer}>
                  {!_hideLocate && (
                    <div className={style.locate} onClick={(e) => {
                      onLocate(work);
                      e.preventDefault();
                    }}>
                      <Icon size={24} name="map-pin" />
                    </div>
                  )}
                </div>
              </div>
              <div>
                <Text>
                  {work.artists[0]?.name}
                  {work.artists[0]?.name && work.timestamp ? ' - ' : ''}
                  {Utils.toFullYear(work.timestamp)}
                </Text>
              </div>
              {work.droptimestamp === undefined && (
                <Text>
                  {work.left}/{work.total} {translation.burnAvailable(work.left)} 
                </Text>
              )}
            </div>
            <div className={style.bottomContainer}>{renderBottom()}</div>
          </div>
        </div>
      </a>
    </Link>
  );
}
