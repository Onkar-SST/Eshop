
import { useEffect, useState } from "react";
import { Link, useParams, useLocation } from "react-router-dom";

import Header from "../components/common/Header";
import Navbar from "../components/common/Navbar";
import Footer from "../components/common/Footer";

import { getOrderById } from "../services/orderService";

function OrderSuccess() {
  const { id } = useParams();
  const location = useLocation();

  const [order, setOrder] = useState(location.state?.order || null);
  const [loading, setLoading] = useState(!location.state?.order);

  useEffect(() => {
    if (order) return;

    getOrderById(id)
      .then((response) => setOrder(response.data))
      .catch(() => setOrder(null))
      .finally(() => setLoading(false));
  }, [id]);

  return (
    <>
      <Header />
      <Navbar />

      <div className="max-w-3xl mx-auto px-5 py-16 text-center">
        {loading ? (
          <p>Loading order details...</p>
        ) : order ? (
          <>
            <h1 className="text-3xl font-bold text-green-600 mb-4">
              Order Placed Successfully! 🎉
            </h1>

            <p className="text-gray-600 mb-6">
              Thank you for shopping with ShopEase.
            </p>

            <div className="border rounded-xl p-6 text-left">
              <p><strong>Order ID:</strong> {order.order_number}</p>
              <p><strong>Name:</strong> {order.customer_name}</p>
              <p><strong>Email:</strong> {order.email}</p>
              <p><strong>Status:</strong> {order.status}</p>
              <p><strong>Total:</strong> ₹{order.total_amount}</p>
            </div>

            <Link
              to="/products"
              className="inline-block mt-8 bg-purple-700 text-white px-6 py-3 rounded-lg"
            >
              Continue Shopping
            </Link>
          </>
        ) : (
          <p className="text-red-600">Unable to load order details.</p>
        )}
      </div>

      <Footer />
    </>
  );
}

export default OrderSuccess;
