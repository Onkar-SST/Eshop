
import { useState } from "react";
import { Link, useNavigate } from "react-router-dom";

import Header from "../components/common/Header";
import Navbar from "../components/common/Navbar";
import Footer from "../components/common/Footer";

import { useCart } from "../context/CartContext";
import { placeOrder } from "../services/orderService";

function Checkout() {
  const { cartItems, clearCart } = useCart();
  const navigate = useNavigate();

  const [formData, setFormData] = useState({
    customer_name: "",
    phone: "",
    email: "",
    delivery_address: "",
  });

  const [error, setError] = useState("");
  const [loading, setLoading] = useState(false);

  const subtotal = cartItems.reduce(
    (total, item) => total + Number(item.price) * item.quantity,
    0
  );

  const deliveryCharge = cartItems.length > 0 ? 50 : 0;

  const handleChange = (e) => {
    setFormData({
      ...formData,
      [e.target.name]: e.target.value,
    });
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    setError("");

    if (cartItems.length === 0) {
      setError("Your cart is empty.");
      return;
    }

    if (!/^\d{10}$/.test(formData.phone)) {
      setError("Enter a valid 10-digit phone number.");
      return;
    }

    try {
      setLoading(true);

      const orderData = {
        ...formData,
        items: cartItems.map((item) => ({
          product_id: Number(item.id),
          quantity: Number(item.quantity),
        })),
      };

      const response = await placeOrder(orderData);

      localStorage.setItem("currentCustomerEmail", formData.email);

      clearCart();

      navigate(`/order-success/${response.data.id}`, {
        state: { order: response.data },
      });
    } catch (err) {
      setError(
        err.response?.data?.detail || "Unable to place order. Please try again."
      );
    } finally {
      setLoading(false);
    }
  };

  if (cartItems.length === 0) {
    return (
      <>
        <Header />
        <Navbar />

        <div className="text-center py-20">
          <h1 className="text-3xl font-bold mb-4">
            Your Cart is Empty
          </h1>
          <Link to="/products" className="text-purple-700 underline">
            Continue Shopping
          </Link>
        </div>

        <Footer />
      </>
    );
  }

  return (
    <>
      <Header />
      <Navbar />

      <div className="max-w-6xl mx-auto px-5 py-10">
        <h1 className="text-3xl font-bold mb-8">Checkout</h1>

        <div className="grid md:grid-cols-3 gap-8">
          <form
            onSubmit={handleSubmit}
            className="md:col-span-2 border rounded-xl p-6 space-y-5"
          >
            <h2 className="text-xl font-bold">Customer Details</h2>

            <input
              name="customer_name"
              placeholder="Full Name"
              value={formData.customer_name}
              onChange={handleChange}
              required
              minLength={2}
              className="w-full border p-3 rounded-lg"
            />

            <input
              name="phone"
              placeholder="10-digit Phone Number"
              value={formData.phone}
              onChange={handleChange}
              required
              maxLength={10}
              className="w-full border p-3 rounded-lg"
            />

            <input
              type="email"
              name="email"
              placeholder="Email Address"
              value={formData.email}
              onChange={handleChange}
              required
              className="w-full border p-3 rounded-lg"
            />

            <textarea
              name="delivery_address"
              placeholder="Full Delivery Address"
              value={formData.delivery_address}
              onChange={handleChange}
              required
              minLength={10}
              rows={4}
              className="w-full border p-3 rounded-lg"
            />

            {error && (
              <p className="text-red-600">{error}</p>
            )}

            <button
              type="submit"
              disabled={loading}
              className="bg-purple-700 text-white px-6 py-3 rounded-lg hover:bg-purple-800 disabled:opacity-50"
            >
              {loading ? "Placing Order..." : "Place Order"}
            </button>
          </form>

          <div className="border rounded-xl p-6 h-fit">
            <h2 className="text-xl font-bold mb-5">Order Summary</h2>

            {cartItems.map((item) => (
              <div key={item.id} className="flex justify-between mb-3 gap-3">
                <span>{item.name} × {item.quantity}</span>
                <span>
                  ₹{(Number(item.price) * item.quantity).toFixed(2)}
                </span>
              </div>
            ))}

            <hr className="my-4" />

            <div className="flex justify-between mb-3">
              <span>Subtotal</span>
              <span>₹{subtotal.toFixed(2)}</span>
            </div>

            <div className="flex justify-between mb-3">
              <span>Delivery</span>
              <span>₹{deliveryCharge.toFixed(2)}</span>
            </div>

            <hr className="my-4" />

            <div className="flex justify-between font-bold text-lg">
              <span>Total</span>
              <span>₹{(subtotal + deliveryCharge).toFixed(2)}</span>
            </div>
          </div>
        </div>
      </div>

      <Footer />
    </>
  );
}

export default Checkout;
