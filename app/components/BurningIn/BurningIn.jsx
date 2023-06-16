import style from "./BurningIn.module.scss";
import { Description, InputWithCta, Error, Text } from "app/components";
import { Toast, Utils } from "app/utils";
import { useState } from "react";
import { emailService } from "app/services";
import useTranslation from "i18n";

export default function BurningIn({ timestamp, type, id }) {
  const translation = useTranslation();
  const date = Utils.countdownFromNowToDate(timestamp);

  const [loading, setLoading] = useState(false);
  const [error, setError] = useState();

  async function handleSendMail(e, data) {
    e.preventDefault();
    setLoading(true);
    try {
      await emailService.setEmail(type, id, data);
      Toast.success(translation.burningIn.emailSaved)
    } catch (error) {
      console.error("Can't set email", error);
      setError(translation.burningIn.badEmail);
      setTimeout(() => setError(undefined), 2000);
    }
    setLoading(false);
  }

  return (
    <div className={style.container}>
      <div>
        <Text color="highlight" type="h4">
          {translation.burningIn.text}
        </Text>
      </div>
      {date && (
        <div className={style.timeContainer}>
          <div>
            <Text type="h2">{date.days}</Text>
            <Text type="small">{translation.burningIn.days}</Text>
          </div>
          <div>
            <Text type="h2">:</Text>
          </div>
          <div>
            <Text type="h2">{date.hours}</Text>
            <Text type="small">{translation.burningIn.hours}</Text>
          </div>
          <div>
            <Text type="h2">:</Text>
          </div>
          <div>
            <Text type="h2">{date.minutes}</Text>
            <Text type="small">{translation.burningIn.minutes}</Text>
          </div>
        </div>
      )}
      {type === 'work' && (
        <div className={style.descriptionContainer}>
          <Description>{translation.burningIn.description}</Description>
        </div>
      )}
      <InputWithCta onClick={handleSendMail} inputType="email" buttonLabel={translation.burningIn.warn} inputPlaceHolder="Email" />
      {error && <Error>{error}</Error>}
    </div>
  );
}
