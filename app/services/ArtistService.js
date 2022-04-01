import { Api, Routes } from "app/utils";

class ArtistService {
  async getArtist(id, language) {
    let request = await Api({ language }).get(Routes.URL_GET_ARTIST(id));
    return request?.data;
  }
  async getWorks(artistId, language, authorizationToken) {
    let request = await Api({ language, authorizationToken }).get(Routes.URL_GET_ARTIST_WORKS(artistId));
    return request?.data;
  }
}

export default new ArtistService();
