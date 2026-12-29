
import api from "./api";

// Place a new order
export const placeOrder = (orderData) => {
  return api.post("/orders", orderData);
};

// Get customer orders
export const getMyOrders = (email) => {
  return api.get("/orders", {
    params: { email },
  });
};

// Get one order by ID
export const getOrderById = (orderId) => {
  return api.get(`/orders/${orderId}`);
};
