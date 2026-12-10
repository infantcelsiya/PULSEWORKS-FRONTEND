
import axios from "axios";

export const apiOrigin = import.meta.env.VITE_API_URL;

console.log("Backend URL:", apiOrigin);

const api = axios.create({
    baseURL: `${apiOrigin}/api`,
    withCredentials: true,
});

export default api;