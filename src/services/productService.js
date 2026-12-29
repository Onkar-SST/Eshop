
import axios from "axios";

const api = axios.create({
  baseURL: "http://127.0.0.1:8000/api",
  headers: {
    "Content-Type": "application/json",
  },
});

export const getProducts = async (params = {}) => {
  return await api.get("/products", { params });
};

export const getCategories = async () => {
  return await api.get("/categories");
};

export const getProductById = async (id) => {
  return await api.get(`/products/${id}`);
};

export const testBackend = async () => {
  const response = await api.get("/products");
  return response.data;
};

export default api;
