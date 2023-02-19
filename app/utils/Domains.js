import { translation } from "i18n";

function getSkin(
  host = globalThis?.window?.location?.host ?? 'wallburners.art',
) {
  if (host.match(/99cameras\.club/)) {
    return 'cameras-club';
  }
  if (host.match(/personalnft\.io/)) {
    return 'pnft-io';
  }
  return 'wallburners-art';
}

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
  } else if (cleanDomain === '99cameras.club') {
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
};

function getConstant(
  key,
  host = globalThis?.window?.location?.host ?? 'wallburners.art',
) {
  return data[key](host);
}

export default { getSkin, redirectToDomain, getConstant };
