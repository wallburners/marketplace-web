import { Text } from "app/components";
import style from "./LanguageSwitch.module.scss";
import { useRouter } from "next/router";

export default function LanguageSwitch() {
  const router = useRouter();

  return (
    <div className={style.container}>
      <Text linkTo={router.asPath} locale="fr">
        FR
      </Text>
      <Text linkTo={router.asPath} locale="en">
        EN
      </Text>
    </div>
  );
}
