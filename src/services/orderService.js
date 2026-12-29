
import api from "./api";

// Place a new order
export const placeOrder = (orderData) => {
  return api.post("/orders", orderData);
};

// Get orders belonging to a customer
export const getMyOrders = (email) => {
  return api.get("/orders", {
    params: { email },
  });
};

// Get one order by its database ID
export const getOrderById = (orderId) => {
  return api.get(`/orders/${orderId}`);
};
