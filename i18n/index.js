import { useRouter } from "next/router";
import { useSkin } from "app/context";
import { Domains } from "app/utils";
import enLocale from "./en";
import frLocale from "./fr";
import wbrEnLocale from "./wallburners-art-en";
import wbrFrLocale from "./wallburners-art-fr";
import pnftEnLocale from "./pnft-io-en";
import camsEnLocale from "./cameras-club-en";
import mnspcEnLocale from "./moonspace-io-en";
import mnspcFrLocale from "./moonspace-io-fr";
import papier3FrLocale from "./papier3-be-fr";

function mergeLocale(fullLocale, localeOverride) {
  const res = {};
  Object.keys(fullLocale).forEach((k) => {
    if (typeof localeOverride[k] === 'undefined') {
      res[k] = fullLocale[k];
    } else if (
      typeof fullLocale[k] === 'object'
      && typeof localeOverride[k] === 'object'
      && !Array.isArray(fullLocale[k])
    ) {
      res[k] = mergeLocale(fullLocale[k], localeOverride[k]);
    } else {
      res[k] = localeOverride[k];
    }
  });
  return res;
}

/**
 * Adds list of language availables for a translation.
 * This data is replicated for each language so that it is available whatever
 * the current lanugage is. For example, for Wallburners, it will be set on
 * both the en and fr resources. The idea is to make is available on the
 * translation object that is already available.
 *  The structure is therefore: resources.pnft-io.en.availableLanguages
 */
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
  "moonspace-io": {
    en: mergeLocale(enLocale, mnspcEnLocale),
    fr: mergeLocale(frLocale, mnspcFrLocale),
  },
  "wallburners-art": {
    en: mergeLocale(enLocale, wbrEnLocale),
    fr: mergeLocale(frLocale, wbrFrLocale),
  },
  "pnft-io": { en: mergeLocale(enLocale, pnftEnLocale) },
  "cameras-club": { en: mergeLocale(enLocale, camsEnLocale) },
  "papier3-be": { fr: mergeLocale(frLocale, papier3FrLocale) },
});

export default function useTranslation() {
  const { locale } = useRouter() ?? 'en';
  const skin = useSkin();
  const resrc = resources[skin] ?? resources;
  return resrc[locale] ?? resrc["en"];
}

export function getAvailableLanguages(host) {
  const res = resources[Domains.getSkin(host)] ?? resources;
  const [firstLang] = Object.keys(res).filter((k) => k.length === 2);
  return res[firstLang].availableLanguages;
}

export function translation(skin, locale) {
  const resrc = resources[skin] ?? resources;
  return resrc[locale ?? 'en'] ?? resrc["en"] ?? resrc["fr"];
}
