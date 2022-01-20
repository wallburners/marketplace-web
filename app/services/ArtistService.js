import { Routes } from "app/utils";
import axios from "axios";

class ArtistService {
  async getArtist(id) {
    let request = await axios.get(Routes.URL_GET_ARTIST(id));
    return request?.data;
  }
  async getWorks(artistId) {
    let request = await axios.get(Routes.URL_GET_ARTIST_WORKS(artistId));
    return request?.data;
  }
}

export default new ArtistService();
