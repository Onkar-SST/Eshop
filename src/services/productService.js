
import api from "./api";

export const getProducts = (params = {}) => {
  return api.get("/products", { params });
};

export const getProductById = (id) => {
  return api.get(`/products/${id}`);
};

export const getCategories = () => {
  return api.get("/categories");
};
