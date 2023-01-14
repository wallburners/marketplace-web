import { getAvailableLanguages } from "i18n";

export function redirectToLanguage(context, path) {
  const {
    locale,
    defaultLocale,
    req: { headers: { host } },
  } = context;
  const availLang = getAvailableLanguages(host);
  const language = availLang.includes(locale) ? locale : availLang[0];
  const prefix = language !== defaultLocale ? `/${language}` : '';
  if (language !== locale) {
    return { language, prefix, url: `${prefix}${path}` };
  }
  return { language, prefix };
}

export { default as Api } from "./Api";
export { default as Web3 } from "./Web3";
export { default as Constants } from "./Constants";
export { default as Routes } from "./Routes";
export { default as Utils } from "./Utils";
export { default as Toast } from "./Toast";
export { default as Regexp } from "./Regexp";
export { default as Domains } from "./Domains";
