import { useRouter } from "next/router";
import { useSkin } from "app/context";
import enLocale from "./en";
import frLocale from "./fr";
import pnftEnLocale from "./pnft-io-en";

function mergeLocale(fullLocale, localeOverride) {
  const res = fullLocale;
  Object.keys(localeOverride).forEach((k) => {
    if (typeof fullLocale[k] === 'object' && typeof localeOverride[k] === 'object') {
      res[k] = mergeLocale(fullLocale[k], localeOverride[k]);
    } else {
      res[k] = localeOverride[k];
    }
  });
  return res;
}

const resources = {
  en: enLocale,
  fr: frLocale,
  "pnft-io-en": mergeLocale(enLocale, pnftEnLocale),
};

export default function useTranslation() {
  const { locale } = useRouter() ?? 'en';
  const skin = useSkin();
  return resources[`${skin}-${locale}`] ?? resources[locale];
}
