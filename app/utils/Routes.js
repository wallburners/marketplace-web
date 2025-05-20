let API_URL;

export default {
  API_URL: (url) => {
    if (url !== undefined) {
      API_URL = url;
    }
    return API_URL;
  },
  URL_BURN: (editionId, burnRank) => `${API_URL}/burn/${editionId}/${burnRank}`,
  URL_BURN_MINT: (editionId, rank) =>
    `${API_URL}/burn/${editionId}/${rank}/mint`,
  URL_BURN_SQUARE_PURCHASE_TOKEN: (editionId, rank) =>
    `${API_URL}/purchase/square/token/${editionId}/${rank}`,
  URL_UNREVEALED_BURN_SQUARE_PURCHASE_TOKEN: (workId) =>
    `${API_URL}/purchase/square/unrevealed/token/${workId}`,
  URL_SQUARE_PURCHASE_PAYMENT: () => `${API_URL}/purchase/square/payment`,
  URL_BURN_PURCHASE_TOKEN: (editionId, burnRank) =>
    `${API_URL}/burn/${editionId}/${burnRank}/purchasetoken`,
  URL_UNREVEALED_BURN_PURCHASE_TOKEN: (workId) =>
    `${API_URL}/burnpurchasetoken/${workId}`,
  URL_BURN_PUT_ON_SALE: (editionId, burnRank) =>
    `${API_URL}/burn/${editionId}/${burnRank}/putonsale`,
  URL_BURN_STOP_SALE: (editionId, burnRank) =>
    `${API_URL}/burn/${editionId}/${burnRank}/stopsale`,
  URL_LOGIN: () => `${API_URL}/login`,
  URL_GET_CHAIN: () => `${API_URL}/chain`,
  URL_CREATE_COLLECTOR: () => `${API_URL}/collector`,
  URL_EMAIL: () => `${API_URL}/email`,
  URL_ATTACH_WALLET: () => `${API_URL}/collector/attachwallet`,
  URL_ATTACH_WALLET_WITH_LOGIN: () =>
    `${API_URL}/collector/attachwalletwithlogin`,
  URL_GET_COLLECTOR: collectorId => `${API_URL}/collector/${collectorId}`,
  URL_UPDATE_COLLECTOR: collectorId => `${API_URL}/collector/${collectorId}`,
  URL_UPDATE_COLLECTOR_SM: (collectorId, media) =>
    `${API_URL}/collector/${collectorId}/social/${media}`,
  URL_GET_COLLECTOR_WORKS: collectorId =>
    `${API_URL}/collector/${collectorId}/works`,
  URL_GET_TAG: tagName => `${API_URL}/tags/${tagName}`,
  URL_GET_TAG_WORKS: tagName => `${API_URL}/tags/${tagName}/works`,
  URL_GET_WORK: workId => `${API_URL}/work/${workId}`,
  URL_GET_WORK_BY_EDITION: editionId => `${API_URL}/workbyedition/${editionId}`,
  URL_GET_EDITION: editionId => `${API_URL}/edition/${editionId}`,
  URL_GET_ARTIST: artistId => `${API_URL}/artist/${artistId}`,
  URL_GET_ARTIST_WORKS: artistId => `${API_URL}/artist/${artistId}/works`,
  URL_GET_CURATOR: curatorId => `${API_URL}/curator/${curatorId}`,
  URL_GET_CURATOR_WORKS: curatorId => `${API_URL}/curator/${curatorId}/works`,
  URL_GET_MY_BURNS: () => `${API_URL}/myburns`,
  URL_TRANSFER_BURN: (editionId, rank) =>
    `${API_URL}/burntransfer/${editionId}/${rank}`,
  URL_SHOWOWNER_BURN: (editionId, rank) =>
    `${API_URL}/burnshowowner/${editionId}/${rank}`,
  URL_LIKE_WORK: workId => `${API_URL}/work/${workId}/like`,
  URL_PRINT_FORMATS: (editionId, rank) =>
    `${API_URL}/signedcopy/${editionId}/${rank}`,
  URL_PRINT_ORDER: txHash => `${API_URL}/signedcopy/order/${txHash}`,
  URL_SEND_VALIDATION_EMAIL: () => `${API_URL}/collector/sendvalidationemail`,
  URL_SEND_LOST_PASSWORD_EMAIL: () => `${API_URL}/collector/lostpassword`,
  URL_RESET_PASSWORD: () => `${API_URL}/collector/resetpassword`,
};
