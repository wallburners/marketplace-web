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
  const targetDNS = [[prefix, cleanDomain].join('.'), port].join(':');
  console.log(`${dataDNS} on ${host} => ${targetDNS}`);
  return targetDNS;
}

export default { getSkin, redirectToDomain };
