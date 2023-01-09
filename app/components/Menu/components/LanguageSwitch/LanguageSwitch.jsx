import { Text } from "app/components";
import style from "./LanguageSwitch.module.scss";
import { useRouter } from "next/router";
import useTranslation from "i18n";

export default function LanguageSwitch({ getPageForLn }) {
  const router = useRouter();
  const translation = useTranslation();

  return (
    <div className={style.container}>
      {translation.availableLanguages.map( (ln) => {
        if (typeof getPageForLn === "function") {
          return (
            <a key={`swl-${ln}`} href={getPageForLn(ln, router.asPath)}>
              <Text>{ln.toUpperCase()}</Text>
            </a>
          );
        } else {
          return (
            <Text key={`swl-${ln}`} linkTo={router.asPath} locale={ln}>
              {ln.toUpperCase()}
            </Text>
          );
        }
      })}
    </div>
  );
}
