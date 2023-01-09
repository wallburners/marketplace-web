import { useRouter } from "next/router";
import { useSkin } from "app/context";
import enLocale from "./en";
import frLocale from "./fr";
import pnftEnLocale from "./pnft-io-en";

function mergeLocale(fullLocale, localeOverride) {
  let res;
  if (Array.isArray(fullLocale)) {
    res = [];
  } else {
    res = {};
  }
  Object.keys(fullLocale).forEach((k) => {
    if (typeof localeOverride[k] === 'undefined') {
      res[k] = fullLocale[k];
    } else if (
      typeof fullLocale[k] === 'object'
      && typeof localeOverride[k] === 'object'
    ) {
      res[k] = mergeLocale(fullLocale[k], localeOverride[k]);
    } else {
      res[k] = localeOverride[k];
    }
  });
  return res;
}

function addLanguageAvailability(res) {
  const avail = [];
  Object.keys(res).forEach((k) => {
    if (k.length === 2) {
      avail.push(k);
    } else {
      addLanguageAvailability(res[k]);
    }
  });
  avail.forEach((k) => { res[k].availableLanguages = avail; });
  return res;
}

const resources = addLanguageAvailability({
  en: enLocale,
  fr: frLocale,
  "pnft-io": { en: mergeLocale(enLocale, pnftEnLocale) },
});

export default function useTranslation() {
  const { locale } = useRouter() ?? 'en';
  const skin = useSkin();
  const resrc = resources[skin] ?? resources;
  return resrc[locale] ?? resrc["en"];
}
