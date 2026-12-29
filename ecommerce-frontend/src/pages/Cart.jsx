
import Header from "../components/common/Header";
import Navbar from "../components/common/Navbar";
import Footer from "../components/common/Footer";

import { Link } from "react-router-dom";
import { useCart } from "../context/CartContext";

function Cart() {
  const {
    cartItems,
    removeFromCart,
    updateQuantity,
  } = useCart();

  const subtotal = cartItems.reduce(
    (total, item) => total + item.price * item.quantity,
    0
  );

  if (cartItems.length === 0) {
    return (
      <>
        <Header />
        <Navbar />

        <div className="text-center py-20">
          <h1 className="text-3xl font-bold mb-4">
            Your Cart is Empty 🛒
          </h1>

          <p className="text-gray-600 mb-6">
            Add some products to your cart.
          </p>

          <Link
            to="/products"
            className="bg-purple-700 text-white px-6 py-3 rounded-lg"
          >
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

        <h1 className="text-3xl font-bold mb-8">
          My Shopping Cart 🛒
        </h1>

        <div className="grid md:grid-cols-3 gap-8">

          {/* Cart Products */}
          <div className="md:col-span-2 space-y-5">

            {cartItems.map((item) => (
              <div
                key={item.id}
                className="border rounded-lg p-5 flex flex-col sm:flex-row gap-5"
              >
                <img
                  src={item.image}
                  alt={item.name}
                  className="w-28 h-28 object-contain"
                />

                <div className="flex-1">

                  <h2 className="text-xl font-semibold">
                    {item.name}
                  </h2>

                  <p className="text-purple-700 font-bold mt-2">
                    ₹{item.price}
                  </p>

                  <div className="flex items-center gap-3 mt-4">

                    <button
                      onClick={() =>
                        updateQuantity(item.id, item.quantity - 1)
                      }
                      disabled={item.quantity <= 1}
                      className="border px-3 py-1 rounded disabled:opacity-40"
                    >
                      -
                    </button>

                    <span>{item.quantity}</span>

                    <button
                      onClick={() =>
                        updateQuantity(item.id, item.quantity + 1)
                      }
                      disabled={item.quantity >= item.stock}
                      className="border px-3 py-1 rounded disabled:opacity-40"
                    >
                      +
                    </button>

                  </div>

                  <button
                    onClick={() => removeFromCart(item.id)}
                    className="text-red-600 mt-4 hover:underline"
                  >
                    Remove
                  </button>

                </div>

                <div className="font-bold">
                  ₹{item.price * item.quantity}
                </div>

              </div>
            ))}

          </div>

          {/* Cart Summary */}
          <div className="border rounded-lg p-6 h-fit">

            <h2 className="text-xl font-bold mb-5">
              Order Summary
            </h2>

            <div className="flex justify-between mb-4">
              <span>Subtotal</span>
              <span>₹{subtotal}</span>
            </div>

            <div className="flex justify-between mb-4">
              <span>Delivery</span>
              <span>Free</span>
            </div>

            <hr className="my-4" />

            <div className="flex justify-between font-bold text-lg">
              <span>Total</span>
              <span>₹{subtotal}</span>
            </div>

           <Link
                to="/checkout"
                className="bg-purple-700 text-white w-full py-3 rounded-lg mt-6 block text-center hover:bg-purple-800"
            >
                Proceed to Checkout
            </Link>

          </div>

        </div>
      </div>

      <Footer />
    </>
  );
}

export default Cart;
