import axios from "axios";

const instance = axios.create();

instance.interceptors.response.use(function (response) {
  return response;
}, function (error) {
  if (401 === error.response.status) {
   console.log(401);
  } else {
    return Promise.reject(error);
  }
});

export default instance;