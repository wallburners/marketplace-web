import config from "./Config";

export default {
  API_URL: config.API_URL,
  URL_BURN: (editionId, burnRank) => config.API_URL + `/burn/${editionId}/${burnRank}`,
  URL_BURN_PURCHASE_TOKEN: (editionId, burnRank) => config.API_URL + `/burn/${editionId}/${burnRank}/purchasetoken`,
  URL_BURN_PUT_ON_SALE: (editionId, burnRank) => config.API_URL + `/burn/${editionId}/${burnRank}/putonsale`,
  URL_LOGIN: config.API_URL + `/login`,
  URL_CREATE_COLLECTOR: config.API_URL + `/collector`,
  URL_GET_COLLECTOR: collectorId => config.API_URL + `/collector/${collectorId}`,
  URL_GET_COLLECTOR_WORKS: collectorId => config.API_URL + `/collector/${collectorId}/works`,
  URL_GET_WORK: workId => config.API_URL + `/work/${workId}`,
  URL_GET_EDITION: editionId => config.API_URL + `/edition/${editionId}`,
  URL_TRANSFER_BURN: id => config.API_URL + `/burntransfer/${id}`,
};
