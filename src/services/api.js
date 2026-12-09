import axios from "axios";

export const apiOrigin = import.meta.env.API_URL
  ? import.meta.env.API_URL.replace(/\/api\/?$/, "")
  : `${window.location.protocol}//${import.meta.env.DEV ? window.location.hostname : "localhost"}:5000`;

const api = axios.create({
  baseURL: `${apiOrigin}/api`,
  withCredentials: true
});

export default api;
