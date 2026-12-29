
import { useParams, Link } from "react-router-dom";
import { useState, useEffect } from "react";

import Header from "../components/common/Header";
import Navbar from "../components/common/Navbar";
import Footer from "../components/common/Footer";
import { useCart } from "../context/CartContext";
import QuantityCounter from "../components/product/QuantityCounter";
import ProductCard from "../components/product/ProductCard";

import {
  getProductById,
  getProducts,
} from "../services/productService";

function ProductDetails() {
  const { id } = useParams();
  const { addToCart } = useCart();
  const [addedMessage, setAddedMessage] = useState("");
  const [product, setProduct] = useState(null);
  const [relatedProducts, setRelatedProducts] = useState([]);

  const [quantity, setQuantity] = useState(1);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(false);
  const [notFound, setNotFound] = useState(false);

  // Fetch product details from FastAPI
  useEffect(() => {
    async function loadProduct() {
      try {
        setLoading(true);
        setError(false);
        setNotFound(false);

        setProduct(null);
        setRelatedProducts([]);
        setQuantity(1);

        // Fetch selected product and all products
        const [productResponse, productsResponse] =
          await Promise.all([
            getProductById(id),
            getProducts(),
          ]);

        const selectedProduct = {
          ...productResponse.data,
          brand:
            productResponse.data.specifications?.brand || "Other",
        };

        const allProducts = productsResponse.data.map((item) => ({
          ...item,
          brand: item.specifications?.brand || "Other",
        }));

        setProduct(selectedProduct);

        // Find related products from same category
        const related = allProducts.filter(
          (item) =>
            item.category === selectedProduct.category &&
            item.id !== selectedProduct.id
        );

        setRelatedProducts(related);
      } catch (err) {
        console.error("Product loading error:", err);

        if (err.response?.status === 404) {
          setNotFound(true);
        } else {
          setError(true);
        }
      } finally {
        setLoading(false);
      }
    }

    loadProduct();
  }, [id]);

  // Loading state
  if (loading) {
    return (
      <>
        <Header />
        <Navbar />

        <main className="p-8 min-h-screen bg-gray-50">
          <div className="animate-pulse grid grid-cols-1 md:grid-cols-2 gap-10">
            <div className="h-80 bg-gray-200 rounded-xl"></div>

            <div className="space-y-5">
              <div className="h-8 bg-gray-200 rounded w-3/4"></div>
              <div className="h-6 bg-gray-200 rounded w-1/2"></div>
              <div className="h-20 bg-gray-200 rounded"></div>
            </div>
          </div>
        </main>

        <Footer />
      </>
    );
  }

  // Product not found
  if (notFound) {
    return (
      <>
        <Header />
        <Navbar />

        <main className="text-center py-20 min-h-screen bg-gray-50">
          <h1 className="text-3xl font-bold mb-5">
            Product Not Found
          </h1>

          <Link
            to="/products"
            className="text-purple-700 underline"
          >
            Back to Products
          </Link>
        </main>

        <Footer />
      </>
    );
  }

  // API error
  if (error) {
    return (
      <>
        <Header />
        <Navbar />

        <main className="text-center py-20 min-h-screen bg-gray-50">
          <h1 className="text-2xl font-bold text-red-600 mb-4">
            Something went wrong!
          </h1>

          <p className="text-gray-600 mb-5">
            Unable to load product details.
          </p>

          <button
            onClick={() => window.location.reload()}
            className="bg-purple-700 text-white px-6 py-3 rounded-lg"
          >
            Try Again
          </button>
        </main>

        <Footer />
      </>
    );
  }

  if (!product) return null;

  // Calculate discounted price
  const discountedPrice =
    product.price -
    (product.price * (product.discount || 0)) / 100;

  const totalPrice = discountedPrice * quantity;

  return (
    <>
      <Header />
      <Navbar />

      <main className="p-6 md:p-8 bg-gray-50 min-h-screen">

        <Link
          to="/products"
          className="text-purple-700 font-semibold hover:underline"
        >
          ← Back to Products
        </Link>

        <div className="grid grid-cols-1 md:grid-cols-2 gap-10 mt-8">

          {/* Product Image */}
          <div className="relative">
            <img
              src={product.image}
              alt={product.name}
              className="w-full h-80 md:h-96 object-cover rounded-xl shadow-md"
            />

            {product.discount > 0 && (
              <span className="absolute top-4 left-4 bg-red-600 text-white px-4 py-2 rounded-full font-bold">
                {product.discount}% OFF
              </span>
            )}

            {product.featured && (
              <span className="absolute top-4 right-4 bg-yellow-400 text-black px-4 py-2 rounded-full font-bold">
                Featured
              </span>
            )}
          </div>

          {/* Product Information */}
          <div className="bg-white p-6 md:p-8 rounded-xl shadow-md">

            <h1 className="text-3xl font-bold mb-2">
              {product.name}
            </h1>

            <p className="text-gray-500 mb-4">
              Brand: {product.brand}
            </p>

            {/* Price */}
            <div className="flex items-center gap-3 flex-wrap mb-4">
              <p className="text-3xl text-purple-700 font-bold">
                ₹{discountedPrice.toFixed(2)}
              </p>

              {product.discount > 0 && (
                <>
                  <p className="text-gray-400 line-through">
                    ₹{product.price.toLocaleString("en-IN")}
                  </p>

                  <span className="bg-red-100 text-red-600 px-3 py-1 rounded-full text-sm font-bold">
                    {product.discount}% OFF
                  </span>
                </>
              )}
            </div>

            {/* Rating */}
            <div className="flex items-center gap-2 mb-4">
              <span className="text-yellow-500 text-xl">
                {"★".repeat(Math.round(product.rating || 0))}
              </span>

              <span className="text-gray-600 text-sm">
                {product.rating}/5 ({product.reviews} reviews)
              </span>
            </div>

            <p className="text-gray-600 mb-3">
              Category: {product.category}
            </p>

            {/* Stock */}
            <div className="mb-5">
              <p className="text-gray-600">
                Available Stock: {product.stock}
              </p>

              <p
                className={`font-semibold mt-2 ${
                  product.stock > 0
                    ? "text-green-600"
                    : "text-red-600"
                }`}
              >
                {product.stock > 0 ? "In Stock" : "Out of Stock"}
              </p>
            </div>

            {/* Description */}
            <div className="mb-6">
              <h2 className="text-xl font-bold mb-2">
                Product Description
              </h2>

              <p className="text-gray-600 leading-relaxed">
                {product.description ||
                  `Enjoy quality and performance with our ${product.name}.`}
              </p>
            </div>

            {/* Specifications */}
            {product.specifications &&
              Object.keys(product.specifications).length > 0 && (
                <div className="mb-6">
                  <h2 className="text-xl font-bold mb-3">
                    Product Specifications
                  </h2>

                  <div className="border rounded-lg overflow-hidden">
                    {Object.entries(product.specifications).map(
                      ([key, value]) => (
                        <div
                          key={key}
                          className="flex justify-between gap-4 p-3 border-b last:border-b-0"
                        >
                          <span className="font-semibold">
                            {key}
                          </span>

                          <span className="text-gray-600 text-right">
                            {String(value)}
                          </span>
                        </div>
                      )
                    )}
                  </div>
                </div>
              )}

            {/* Quantity */}
            <div className="mb-4">
              <h2 className="font-bold mb-2">
                Select Quantity
              </h2>

              <QuantityCounter
                stock={product.stock}
                onQuantityChange={setQuantity}
              />

              <p className="text-gray-500 mt-3">
                Selected Quantity: {quantity}
              </p>
            </div>

            {/* Total Price */}
            <div className="mt-6 border-t pt-5">
              <p className="font-semibold text-gray-700">
                Total Price:
              </p>

              <p className="text-3xl font-bold text-purple-700 mt-2">
                ₹
                {totalPrice.toLocaleString("en-IN", {
                  minimumFractionDigits: 2,
                  maximumFractionDigits: 2,
                })}
              </p>

              {product.discount > 0 && (
                <p className="text-sm text-green-600 mt-2">
                  You save ₹
                  {(
                    (product.price - discountedPrice) * quantity
                  ).toLocaleString("en-IN", {
                    minimumFractionDigits: 2,
                    maximumFractionDigits: 2,
                  })}
                </p>
              )}
            </div>

            {/* Add to Cart */}
            <button
              disabled={product.stock === 0}
              onClick={() => {
                addToCart(product, quantity);
                setAddedMessage(`${quantity} item(s) added to cart!`);

                setTimeout(() => {
                setAddedMessage("");
               }, 2000);
             }}
            className="bg-purple-700 text-white px-8 py-3 rounded-lg mt-6 w-full font-semibold hover:bg-purple-800 transition disabled:bg-gray-400 disabled:cursor-not-allowed"
            >
             {product.stock === 0 ? "Out of Stock" : "Add to Cart"}
            </button>

            {addedMessage && (
            <p className="text-green-600 font-semibold mt-3 text-center">
             {addedMessage}
            </p>
        )}

          </div>
        </div>

        {/* Related Products */}
        <section className="mt-16">
          <h2 className="text-2xl font-bold mb-2">
            Related Products
          </h2>

          <p className="text-gray-500 mb-6">
            More products from {product.category}
          </p>

          {relatedProducts.length > 0 ? (
            <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6">
              {relatedProducts.map((item) => (
                <ProductCard
                  key={item.id}
                  product={item}
                />
              ))}
            </div>
          ) : (
            <p className="text-gray-500 text-center py-10 bg-white rounded-lg">
              No related products available.
            </p>
          )}
        </section>

      </main>

      <Footer />
    </>
  );
}

export default ProductDetails;
