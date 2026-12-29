
import { useEffect, useState } from "react";

import Header from "../components/common/Header";
import Navbar from "../components/common/Navbar";
import Footer from "../components/common/Footer";

import { getMyOrders } from "../services/orderService";

function MyOrders() {
  const [orders, setOrders] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState("");

  useEffect(() => {
    const email = localStorage.getItem("currentCustomerEmail");

    if (!email) {
      setError("Please place an order first to view your orders.");
      setLoading(false);
      return;
    }

    getMyOrders(email)
      .then((response) => setOrders(response.data))
      .catch((err) => {
        setError(
          err.response?.data?.detail || "Unable to load your orders."
        );
      })
      .finally(() => setLoading(false));
  }, []);

  return (
    <>
      <Header />
      <Navbar />

      <div className="max-w-6xl mx-auto px-5 py-10">
        <h1 className="text-3xl font-bold mb-8">
          My Orders 📦
        </h1>

        {loading && <p>Loading your orders...</p>}

        {error && <p className="text-red-600">{error}</p>}

        {!loading && !error && orders.length === 0 && (
          <p>You have no orders yet.</p>
        )}

        <div className="space-y-6">
          {orders.map((order) => (
            <div
              key={order.id}
              className="border rounded-xl p-6 shadow-sm"
            >
              <div className="flex flex-wrap justify-between gap-3 mb-4">
                <div>
                  <h2 className="font-bold text-lg">
                    Order: {order.order_number}
                  </h2>
                  <p className="text-gray-500 text-sm">
                    {new Date(order.order_date).toLocaleDateString("en-IN")}
                  </p>
                </div>

                <span className="text-green-600 font-semibold">
                  {order.status}
                </span>
              </div>

              <div className="space-y-2 mb-4">
                {order.items.map((item, index) => (
                  <div
                    key={index}
                    className="flex justify-between gap-3 text-sm"
                  >
                    <span>
                      {item.product_name} × {item.quantity}
                    </span>
                    <span>₹{item.line_total}</span>
                  </div>
                ))}
              </div>

              <hr className="my-4" />

              <div className="flex justify-between font-bold">
                <span>Total Amount</span>
                <span>₹{order.total_amount}</span>
              </div>
            </div>
          ))}
        </div>
      </div>

      <Footer />
    </>
  );
}

export default MyOrders;
