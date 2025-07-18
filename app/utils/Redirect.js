import { getAvailableLanguages } from "i18n";
import { Domains, Constants } from ".";

function getLanguageFromContext(context) {
  const {
    locale,
    defaultLocale,
    req: { headers: { host } },
  } = context;
  const availLang = getAvailableLanguages(host);
  const language = availLang.includes(locale) ? locale : availLang[0];
  const prefix = language !== defaultLocale ? `/${language}` : '';
  return { language, prefix };
}

function canonical(baseSlug, entityName) {
  const curatedName = entityName.normalize('NFKD')
    .replace(/[^A-Z0-9a-z_ -]/g, '')
    .replace(/ /g, '-');
  return `${baseSlug}/${curatedName}`;
}
 
/**
 * @param {string} entityDns - DNS of the entity. Ex: wallburners.art for 
 *              edition 1 (Lady K demo).
 * @param {string} languagePrefix - comes from getLanguageFromContext
 * @param {string} baseSlug - is the slug without the name. Ex: /artist/6
 * @param {string} entityName - uncurated name of entity. Ex: Bastin, Michèle
 * @returns {false|string} false if no redirection needed or the url to
 *        redirect to.
*/
function shouldRedirect(
  context,
  entityDns,
  languagePrefix,
  baseSlug,
  entityName,
) {
  const {
    resolvedUrl,
    req: { headers: { host } },
  } = context;
  const newDns = Domains.redirectToDomain(entityDns, host);
  let canonicalUrl = newDns ? `${Constants.PROTOCOL}://${newDns}` : '';
  canonicalUrl += `${languagePrefix}${canonical(baseSlug, entityName)}`;
  const currentUrl = languagePrefix + resolvedUrl.replace(/\?.*$/, '');
  //console.log(`Redirect ? ${currentUrl} vs. ${canonicalUrl}`);
  return currentUrl === canonicalUrl ? false : canonicalUrl;
}


export default { getLanguageFromContext, shouldRedirect, canonical };
