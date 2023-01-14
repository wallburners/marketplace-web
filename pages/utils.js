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
