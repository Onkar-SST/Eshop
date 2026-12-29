
import { useState, useEffect, useCallback } from "react";
import { useSearchParams } from "react-router-dom";

import Header from "../components/common/Header";
import Navbar from "../components/common/Navbar";
import Footer from "../components/common/Footer";

import ProductCard from "../components/product/ProductCard";
import {
  getProducts,
  getCategories,
} from "../services/productService";

function Products() {
  const [searchParams] = useSearchParams();

  const [products, setProducts] = useState([]);
  const [allProducts, setAllProducts] = useState([]);
  const [categories, setCategories] = useState([]);

  const [search, setSearch] = useState("");
  const [sort, setSort] = useState("default");
  const [category, setCategory] = useState(
    searchParams.get("category") || "All"
  );
  const [brand, setBrand] = useState("All");
  const [currentPage, setCurrentPage] = useState(1);

  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(false);

  const productsPerPage = 4;

  // Load categories and all products for brand options
  useEffect(() => {
    async function loadInitialData() {
      try {
        const [productResponse, categoryResponse] =
          await Promise.all([
            getProducts(),
            getCategories(),
          ]);

        const updatedProducts = productResponse.data.map(
          (product) => ({
            ...product,
            brand: product.specifications?.brand || "Other",
          })
        );

        setAllProducts(updatedProducts);
        setCategories(categoryResponse.data);
      } catch (err) {
        console.error("Unable to load initial data:", err);
        setError(true);
      }
    }

    loadInitialData();
  }, []);

  // Fetch products using backend search, category and sorting
  const loadProducts = useCallback(async () => {
    try {
      setLoading(true);
      setError(false);

      const sortValue =
        sort === "low"
          ? "price_low"
          : sort === "high"
          ? "price_high"
          : undefined;

      const response = await getProducts({
        search: search.trim() || undefined,
        category: category === "All" ? undefined : category,
        sort: sortValue,
      });

      const updatedProducts = response.data.map((product) => ({
        ...product,
        brand: product.specifications?.brand || "Other",
      }));

      setProducts(updatedProducts);
    } catch (err) {
      console.error("Unable to load products:", err);
      setError(true);
    } finally {
      setLoading(false);
    }
  }, [search, category, sort]);

  // Reload whenever search, category or sorting changes
  useEffect(() => {
    loadProducts();
  }, [loadProducts]);

  // Get unique brands from all products
  const brands = [
    "All",
    ...new Set(allProducts.map((product) => product.brand)),
  ];

  // Clear all filters
  function clearFilters() {
    setSearch("");
    setSort("default");
    setCategory("All");
    setBrand("All");
    setCurrentPage(1);
  }

  // Check active filters
  const hasActiveFilters =
    search !== "" ||
    sort !== "default" ||
    category !== "All" ||
    brand !== "All";

  // Brand filtering remains on frontend
  const filteredProducts = products.filter((product) => {
    return brand === "All" || product.brand === brand;
  });

  // Pagination
  const totalPages = Math.ceil(
    filteredProducts.length / productsPerPage
  );

  const startIndex = (currentPage - 1) * productsPerPage;

  const currentProducts = filteredProducts.slice(
    startIndex,
    startIndex + productsPerPage
  );

  return (
    <>
      <Header />
      <Navbar />

      <main className="p-6 md:p-8 bg-gray-50 min-h-screen">

        <h1 className="text-3xl font-bold mb-6">
          All Products
        </h1>

        {/* Category Filter */}
        <div className="mb-6">
          <h2 className="font-semibold mb-3">
            Filter by Category
          </h2>

          <div className="flex flex-wrap gap-3">
            {["All", ...categories].map((item) => (
              <button
                key={item}
                onClick={() => {
                  setCategory(item);
                  setCurrentPage(1);
                }}
                className={`px-5 py-2 rounded-lg border transition ${
                  category === item
                    ? "bg-purple-700 text-white"
                    : "bg-white text-gray-700 hover:bg-purple-100"
                }`}
              >
                {item}
              </button>
            ))}
          </div>
        </div>

        {/* Search */}
        <div className="mb-6">
          <label className="block font-semibold mb-2">
            Search Products
          </label>

          <input
            type="search"
            placeholder="🔍 Search by product name or category..."
            value={search}
            onChange={(e) => {
              setSearch(e.target.value);
              setCurrentPage(1);
            }}
            className="w-full border-2 border-purple-300 p-4 rounded-lg bg-white text-gray-900 shadow-sm focus:outline-none focus:border-purple-600"
          />
        </div>

        {/* Brand and Sorting */}
        <div className="grid grid-cols-1 md:grid-cols-2 gap-4 mb-4">

          <select
            value={brand}
            onChange={(e) => {
              setBrand(e.target.value);
              setCurrentPage(1);
            }}
            className="border p-3 rounded-lg bg-white"
          >
            {brands.map((item) => (
              <option key={item} value={item}>
                {item === "All" ? "All Brands" : item}
              </option>
            ))}
          </select>

          <select
            value={sort}
            onChange={(e) => {
              setSort(e.target.value);
              setCurrentPage(1);
            }}
            className="border p-3 rounded-lg bg-white"
          >
            <option value="default">Default Sorting</option>
            <option value="low">Price: Low to High</option>
            <option value="high">Price: High to Low</option>
          </select>

        </div>

        {/* Clear Filters */}
        <div className="flex justify-end mb-6">
          <button
            onClick={clearFilters}
            disabled={!hasActiveFilters}
            className="px-5 py-2 bg-red-600 text-white rounded-lg hover:bg-red-700 disabled:bg-gray-300 disabled:cursor-not-allowed"
          >
            Clear Filters ✕
          </button>
        </div>

        {/* Product Count */}
        <p className="text-gray-600 mb-4">
          Showing {loading || error ? 0 : currentProducts.length} of{" "}
          {loading || error ? 0 : filteredProducts.length} products
        </p>

        {/* Error State */}
        {error ? (
          <div className="text-center py-16 bg-white rounded-xl shadow">
            <h2 className="text-2xl font-bold text-red-600">
              Something went wrong!
            </h2>

            <p className="text-gray-500 mt-3">
              Unable to load products. Please try again.
            </p>

            <button
              onClick={loadProducts}
              className="mt-5 px-6 py-3 bg-purple-700 text-white rounded-lg hover:bg-purple-800"
            >
              Try Again
            </button>
          </div>
        ) : loading ? (
          /* Loading Skeleton */
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
            {[1, 2, 3, 4].map((item) => (
              <div
                key={item}
                className="bg-white rounded-xl p-4 shadow animate-pulse"
              >
                <div className="h-48 bg-gray-200 rounded-lg mb-4"></div>
                <div className="h-5 bg-gray-200 rounded mb-3"></div>
                <div className="h-4 bg-gray-200 rounded w-2/3 mb-3"></div>
                <div className="h-8 bg-gray-200 rounded w-1/2"></div>
              </div>
            ))}
          </div>
        ) : (
          <>
            {/* Product Grid */}
            <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">

              {currentProducts.length > 0 ? (
                currentProducts.map((product) => (
                  <ProductCard
                    key={product.id}
                    product={product}
                  />
                ))
              ) : (
                <div className="col-span-full text-center py-10">
                  <h2 className="text-xl font-semibold text-gray-700">
                    No products found!
                  </h2>

                  <p className="text-gray-500 mt-2">
                    Try changing your search or filters.
                  </p>

                  <button
                    onClick={clearFilters}
                    className="mt-4 px-5 py-2 bg-purple-700 text-white rounded-lg"
                  >
                    Show All Products
                  </button>
                </div>
              )}

            </div>

            {/* Pagination */}
            {totalPages > 1 && (
              <div className="flex justify-center items-center gap-4 mt-10">

                <button
                  onClick={() => setCurrentPage((page) => page - 1)}
                  disabled={currentPage === 1}
                  className="px-5 py-2 bg-purple-700 text-white rounded-lg disabled:bg-gray-300"
                >
                  Previous
                </button>

                <span className="font-semibold">
                  Page {currentPage} of {totalPages}
                </span>

                <button
                  onClick={() => setCurrentPage((page) => page + 1)}
                  disabled={currentPage === totalPages}
                  className="px-5 py-2 bg-purple-700 text-white rounded-lg disabled:bg-gray-300"
                >
                  Next
                </button>

              </div>
            )}
          </>
        )}

      </main>

      <Footer />
    </>
  );
}

export default Products;
