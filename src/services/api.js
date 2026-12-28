
import axios from "axios";

const api = axios.create({
  baseURL: "http://127.0.0.1:8000/api",
});

export const testBackend = () => {
  return api.get("/products");
};

export default api;
