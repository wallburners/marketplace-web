import { translation } from "i18n";

function getSkin(
  host = globalThis?.window?.location?.host ?? 'wallburners.art',
) {
  const result = [
    { re: /99cameras\.club/, skin: 'cameras-club' },
    { re: /personalnft\.io/, skin: 'pnft-io' },
    { re: /moonspace\.io/, skin: 'moonspace-io' },
    { re: /papier3\.be/, skin: 'papier3-be' },
  ].find(({re}) => host.match(re));
  return result?.skin ?? 'wallburners-art';
}

// Domains with mp subdomain for marketplace in production.
const MP_DOMAINS = ['99cameras.club', 'moonspace.io', 'papier3.be'];
/**
 *  Returns domain target for the redirect if data is not for the req domain.
 *  Simply returns false if no redirect is needed;
 *  Server-side function.
 */
function redirectToDomain(dataDNS, host) {
  // To make things work even when using int or pp
  const cleanDomain = dataDNS.split('.').slice(-2).join('.');
  if (host.indexOf(cleanDomain) >= 0 || process.env.NO_REDIRECT) {
    return false;
  }
  // To redirect to dev even if data comes from int.
  const [hostname, port] = host.split(':');
  const prefix = hostname.split('.').slice(0, -2).join('.');
  let targetDNS;
  if (prefix === 'dev') {
    // Ports only in dev
    targetDNS = [[prefix, cleanDomain].join('.'), port].join(':');
  } else if (['int', 'pp'].includes(prefix)) {
    targetDNS = [prefix, cleanDomain].join('.');
  } else if (MP_DOMAINS.includes(cleanDomain)) {
    targetDNS = ['mp', cleanDomain].join('.');
  } else {
    targetDNS = cleanDomain;
  }
  console.log(`${dataDNS} on ${host} => ${targetDNS}`);
  return targetDNS;
}

const data = {
  CGV_URL: (host) => {
    return translation(getSkin(host)).cgv;
  },
  MMASK_DAPP_URL: (host) => `https://metamask.app.link/dapp/${host}`,
  API_URL: (host) => {
    if (host.indexOf('dev') === 0) {
      const cleanDomain = host.split('.').slice(-2).join('.')
        .replace(/:[0-9]+$/, '');
      if (cleanDomain === 'personalnft.io') {
        return 'https://int.wallburners.art/api/v2';
      }
      return `https://int.${cleanDomain}/api/v2`;
    } else if (host.indexOf('localhost') === 0) {
      return 'https://int.wallburners.art/api/v2';
    } else {
      return `https://${host}/api/v2`;
    }
  },
  APP_SCHEME: (host) => {
    const result = [
      { re: /99cameras\.club/, proto: 'ninetyninecameras' },
      { re: /moonspace\.io/, proto: 'moonspace' },
      { re: /wallburners\.art/, proto: 'wallburners' },
      { re: /papier3\.be/, proto: 'papiertrois' },
    ].find(({re}) => host.match(re));
    return result?.proto ?? 'personalnft';
  },
  SOCIAL: (host) => {
    const result = [
      { re: /99cameras\.club/, social: [
        { network: 'discord', url: 'https://discord.gg/rxmTFw4VWx' },
        { network: 'instagram', url: 'https://www.instagram.com/99_cameras_club' },
        { network: 'pinterest', url: 'https://www.pinterest.fr/99camerasclub/99-cameras-club/' },
        { network: 'twitter', url: 'https://twitter.com/99camerasclub' },
        { network: 'facebook', url: 'https://www.facebook.com/99CamerasClub' },
      ]},
      { re: /moonspace\.io/, social: [
        { network: 'discord', url: 'https://discord.gg/lcdlab' },
        { network: 'twitter', url: 'https://twitter.com/MoonSpaceLab' },
      ] },
      { re: /wallburners\.art/, social: [
        { network: 'instagram', url: 'https://www.instagram.com/wallburners' },
        { network: 'discord', url: 'https://discord.gg/wallburners' },
        { network: 'twitter', url: 'https://twitter.com/wallburnersart' },
      ]},
    ].find(({re}) => host.match(re));
    return result?.social ?? [];
  },
};

function getConstant(
  key,
  host = globalThis?.window?.location?.host ?? 'wallburners.art',
) {
  return data[key](host);
}

function getExplorerTokenUrl(
  contractAddr,
  token,
  host = globalThis?.window?.location?.host ?? 'wallburners.art',
) {
  console.debug(`Explorer URL for ${host}`);
  if (host.match(/papier3\.be/)) {
    return `https://base.nftscan.com/${contractAddr}/${token}`;
  } else {
    return `https://etherscan.io/nft/${contractAddr}/${token}`;
  }
}

export default { getSkin, redirectToDomain, getConstant, getExplorerTokenUrl };
