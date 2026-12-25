
import { useState } from "react";
import { Link } from "react-router-dom";
import { useCart } from "../context/CartContext";
import OrderSummary from "../components/checkout/OrderSummary";

function Checkout() {
  const { cartItems } = useCart();

  const [formData, setFormData] = useState({
    fullName: "",
    phone: "",
    email: "",
    address: "",
  });

  const [errors, setErrors] = useState({});
  const [message, setMessage] = useState("");

  const subtotal = cartItems.reduce(
    (total, product) =>
      total + product.price * product.quantity,
    0
  );

  const deliveryCharge = cartItems.length > 0 ? 50 : 0;

  const handleChange = (event) => {
    const { name, value } = event.target;

    setFormData((previousData) => ({
      ...previousData,
      [name]: value,
    }));

    setErrors((previousErrors) => ({
      ...previousErrors,
      [name]: "",
    }));

    setMessage("");
  };

  const handleSubmit = (event) => {
    event.preventDefault();

    const newErrors = {};

    if (!formData.fullName.trim()) {
      newErrors.fullName = "Full name is required.";
    }

    if (!/^\d{10}$/.test(formData.phone.trim())) {
      newErrors.phone = "Enter a valid 10-digit phone number.";
    }

    if (
      !/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(formData.email.trim())
    ) {
      newErrors.email = "Enter a valid email address.";
    }

    if (formData.address.trim().length < 10) {
      newErrors.address = "Enter a complete delivery address.";
    }

    setErrors(newErrors);

    if (Object.keys(newErrors).length === 0) {
      setMessage(
        "All details are valid. Order placement will be enabled after backend integration."
      );
    }
  };

  if (cartItems.length === 0) {
    return (
      <div className="min-h-screen bg-slate-50 px-4 py-20">
        <div className="mx-auto max-w-xl rounded-2xl border border-slate-200 bg-white p-10 text-center shadow-sm">
          <h2 className="text-2xl font-bold text-slate-900">
            Your cart is empty!
          </h2>

          <p className="mt-3 text-slate-500">
            Add products to your cart before proceeding to checkout.
          </p>

          <Link
            to="/"
            className="mt-6 inline-block rounded-lg bg-blue-600 px-6 py-3 font-semibold text-white hover:bg-blue-700"
          >
            Continue Shopping
          </Link>
        </div>
      </div>
    );
  }

  return (
    <div className="min-h-screen bg-slate-50 px-4 py-12">
      <div className="mx-auto max-w-6xl">

        <div className="mb-8">
          <p className="mb-2 text-sm font-semibold uppercase tracking-wider text-blue-600">
            Secure Checkout
          </p>

          <h1 className="text-3xl font-bold text-slate-900 md:text-4xl">
            Complete Your Order
          </h1>

          <p className="mt-2 text-slate-500">
            Enter your delivery details to continue.
          </p>
        </div>

        <div className="grid gap-8 lg:grid-cols-3">

          {/* Customer Details */}
          <div className="rounded-2xl border border-slate-200 bg-white p-6 shadow-sm lg:col-span-2">

            <h2 className="mb-6 text-xl font-bold text-slate-900">
              Delivery Information
            </h2>

            <form onSubmit={handleSubmit} className="space-y-5">

              {/* Full Name */}
              <div>
                <label className="mb-2 block text-sm font-medium text-slate-700">
                  Full Name
                </label>

                <input
                  type="text"
                  name="fullName"
                  value={formData.fullName}
                  onChange={handleChange}
                  placeholder="Enter your full name"
                  className="w-full rounded-lg border border-slate-300 px-4 py-3 outline-none focus:border-blue-500 focus:ring-2 focus:ring-blue-100"
                />

                {errors.fullName && (
                  <p className="mt-1 text-sm text-red-500">
                    {errors.fullName}
                  </p>
                )}
              </div>

              {/* Phone and Email */}
              <div className="grid gap-5 md:grid-cols-2">

                <div>
                  <label className="mb-2 block text-sm font-medium text-slate-700">
                    Phone Number
                  </label>

                  <input
                    type="tel"
                    name="phone"
                    value={formData.phone}
                    onChange={handleChange}
                    placeholder="Enter 10-digit phone number"
                    className="w-full rounded-lg border border-slate-300 px-4 py-3 outline-none focus:border-blue-500 focus:ring-2 focus:ring-blue-100"
                  />

                  {errors.phone && (
                    <p className="mt-1 text-sm text-red-500">
                      {errors.phone}
                    </p>
                  )}
                </div>

                <div>
                  <label className="mb-2 block text-sm font-medium text-slate-700">
                    Email Address
                  </label>

                  <input
                    type="email"
                    name="email"
                    value={formData.email}
                    onChange={handleChange}
                    placeholder="Enter email address"
                    className="w-full rounded-lg border border-slate-300 px-4 py-3 outline-none focus:border-blue-500 focus:ring-2 focus:ring-blue-100"
                  />

                  {errors.email && (
                    <p className="mt-1 text-sm text-red-500">
                      {errors.email}
                    </p>
                  )}
                </div>

              </div>

              {/* Address */}
              <div>
                <label className="mb-2 block text-sm font-medium text-slate-700">
                  Full Delivery Address
                </label>

                <textarea
                  name="address"
                  value={formData.address}
                  onChange={handleChange}
                  rows="4"
                  placeholder="House number, street, city, state and PIN code"
                  className="w-full rounded-lg border border-slate-300 px-4 py-3 outline-none focus:border-blue-500 focus:ring-2 focus:ring-blue-100"
                />

                {errors.address && (
                  <p className="mt-1 text-sm text-red-500">
                    {errors.address}
                  </p>
                )}
              </div>

              {message && (
                <p className="rounded-lg bg-green-50 p-3 text-sm text-green-700">
                  {message}
                </p>
              )}

              <button
                type="submit"
                className="w-full rounded-lg bg-blue-600 py-3 font-semibold text-white transition hover:bg-blue-700"
              >
                Validate Details
              </button>

            </form>
          </div>

          {/* Order Summary */}
          <div className="h-fit space-y-5">

            <div className="rounded-2xl border border-slate-200 bg-white p-6 shadow-sm">
              <h2 className="mb-4 text-xl font-bold text-slate-900">
                Your Items
              </h2>

              <div className="space-y-4">
                {cartItems.map((product) => (
                  <div
                    key={product.id}
                    className="flex justify-between gap-3 border-b border-slate-100 pb-3"
                  >
                    <div>
                      <p className="font-medium text-slate-800">
                        {product.name}
                      </p>

                      <p className="text-sm text-slate-500">
                        Quantity: {product.quantity}
                      </p>
                    </div>

                    <p className="font-semibold text-slate-800">
                      ₹{(product.price * product.quantity).toFixed(2)}
                    </p>
                  </div>
                ))}
              </div>
            </div>

            <OrderSummary
              subtotal={subtotal}
              deliveryCharge={deliveryCharge}
            />

          </div>

        </div>
      </div>
    </div>
  );
}

export default Checkout;
