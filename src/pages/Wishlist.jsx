
import Header from "../components/common/Header";
import Navbar from "../components/common/Navbar";
import Footer from "../components/common/Footer";

import ProductCard from "../components/product/ProductCard";
import { useWishlist } from "../context/WishlistContext";

import { Link } from "react-router-dom";

function Wishlist() {
  const { wishlist, toggleWishlist } = useWishlist();

  // Clear all wishlist products
  function clearWishlist() {
    wishlist.forEach((product) => {
      toggleWishlist(product);
    });
  }

  return (
    <>
      <Header />
      <Navbar />

      <main className="p-6 md:p-8 bg-gray-50 min-h-screen">

        {/* Page Heading */}
        <h1 className="text-3xl font-bold mb-2">
          My Wishlist ❤️
        </h1>

        <p className="text-gray-500 mb-8">
          Your favourite products in one place.
        </p>

        {/* Wishlist Products */}
        {wishlist.length > 0 ? (
          <>
            {/* Wishlist Count and Clear Button */}
            <div className="flex flex-col sm:flex-row justify-between items-start sm:items-center gap-4 mb-6">

              <p className="text-gray-600">
                You have {wishlist.length} saved products.
              </p>

              <button
                onClick={clearWishlist}
                className="bg-red-600 text-white px-4 py-2 rounded-lg hover:bg-red-700 transition"
              >
                Clear Wishlist
              </button>

            </div>

            {/* Product Grid */}
            <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">

              {wishlist.map((product) => (
                <div key={product.id}>

                  <ProductCard product={product} />

                  {/* Remove Individual Product */}
                  <button
                    onClick={() => toggleWishlist(product)}
                    className="w-full bg-red-600 text-white py-2 rounded-lg mt-2 hover:bg-red-700 transition"
                  >
                    Remove from Wishlist
                  </button>

                </div>
              ))}

            </div>
          </>
        ) : (

          /* Empty Wishlist */
          <div className="bg-white rounded-xl shadow-md p-10 text-center">

            <div className="text-6xl mb-4">
              ♡
            </div>

            <h2 className="text-2xl font-bold mb-3">
              Your Wishlist is Empty
            </h2>

            <p className="text-gray-500 mb-6">
              You haven't added any products to your wishlist yet.
            </p>

            <Link
              to="/products"
              className="inline-block bg-purple-700 text-white px-6 py-3 rounded-lg hover:bg-purple-800 transition"
            >
              Explore Products
            </Link>

          </div>
        )}

      </main>

      <Footer />
    </>
  );
}

export default Wishlist;
