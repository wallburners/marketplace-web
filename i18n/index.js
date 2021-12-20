import { useRouter } from "next/router";
import enLocale from "./en";
import frLocale from "./fr";

const resources = {
  en: enLocale,
  fr: frLocale,
};

export default function useTranslation() {
  const { locale } = useRouter();
  let translation = resources.en;

  if (locale) {
    translation = resources[locale];
  }
  return translation;
}
