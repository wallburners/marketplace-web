const API_URL = "http://34.65.132.136/api/v2";

export default {
  API_URL,
  URL_BURN: (editionId, burnRank) => API_URL + `/burn/${editionId}/${burnRank}`,
  URL_LOGIN: API_URL + `/login`,
};
