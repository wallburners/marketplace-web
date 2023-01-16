function getSkin(host) {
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
  const targetDNS = [[prefix, cleanDomain].join('.'), port].filter(x =>x)
    .join(':');
  console.log(`${dataDNS} on ${host} => ${targetDNS}`);
  return targetDNS;
}

const data = {
  CGV_URL: (host) => {
    const cleanDomain = host.split('.').slice(-2).join('.');
    return `https://${cleanDomain}/cgu_fr`;
  },
  MMASK_DAPP_URL: (host) => `https://metamask.app.link/dapp/${host}`,
  API_URL: (host) => {
    if (host.indexOf('dev') === 0) {
      const cleanDomain = host.split('.').slice(-2).join('.')
        .replace(/:[0-9]+$/, '');
      return `https://int.${cleanDomain}/api/v2`;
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
