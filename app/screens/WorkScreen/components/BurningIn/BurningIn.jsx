import style from "./BurningIn.module.scss";
import { Text } from "app/components";
import { Utils } from "app/utils";
import useTranslation from "i18n";

export default function BurningIn({ work }) {
  const translation = useTranslation();
  const date = Utils.countdownFromNowToDate(work.droptimestamp);
  return (
    <div className={style.container}>
      <div>
        <Text color="orange" type="h4">
          {translation.burningIn}
        </Text>
      </div>
      {date && (
        <div className={style.timeContainer}>
          <div>
            <Text type="h2">{date.days}</Text>
            <Text type="small">{translation.days}</Text>
          </div>
          <div>
            <Text type="h2">:</Text>
          </div>
          <div>
            <Text type="h2">{date.hours}</Text>
            <Text type="small">{translation.hours}</Text>
          </div>
          <div>
            <Text type="h2">:</Text>
          </div>
          <div>
            <Text type="h2">{date.minutes}</Text>
            <Text type="small">{translation.minutes}</Text>
          </div>
        </div>
      )}
      <div className={style.descriptionContainer}>
        <Text>Lorem ipsum dolor sit amet, consectetur adipiscing elit. In interdum dis ipsum nunc, dictum etiam. </Text>
      </div>
      <div className={style.inputContainer}>
        <input type="email" className={style.inputNewsletter} placeholder={"Email"} />
        <button>{translation.warn}</button>
      </div>
    </div>
  );
}
