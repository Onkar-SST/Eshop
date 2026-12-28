
import { Link } from "react-router-dom";
import products from "../data/products.json";

function Home() {
  const featuredProducts = products.slice(0, 4);

  const categories = [
    "Electronics",
    "Fashion",
    "Accessories",
  ];

  return (
    <div className="bg-slate-50">

      {/* Hero Banner */}
      <section className="bg-blue-600 px-6 py-20 text-white">
        <div className="mx-auto max-w-7xl">
          <h1 className="mb-4 text-4xl font-bold md:text-5xl">
            Welcome to ShopEase
          </h1>

          <p className="mb-6 max-w-xl text-lg">
            Discover great products at amazing prices.
            Shop your favourites today!
          </p>

          <Link
            to="/products"
            className="inline-block rounded-lg bg-white px-6 py-3 font-semibold text-blue-600 hover:bg-slate-100"
          >
            Shop Now
          </Link>
        </div>
      </section>

      {/* Promotional Strip */}
      <section className="bg-yellow-400 px-4 py-4 text-center font-semibold text-slate-900">
        Special Offer — Find your favourite products at great prices!
      </section>

      {/* Categories */}
      <section className="mx-auto max-w-7xl px-6 py-12">
        <h2 className="mb-6 text-2xl font-bold text-slate-900">
          Shop by Category
        </h2>

        <div className="grid grid-cols-1 gap-5 sm:grid-cols-3">
          {categories.map((category) => (
            <Link
              key={category}
              to={`/products?category=${encodeURIComponent(category)}`}
              className="rounded-xl bg-white p-8 text-center font-semibold shadow-sm transition hover:-translate-y-1 hover:shadow-md"
            >
              {category}
            </Link>
          ))}
        </div>
      </section>

      {/* Featured Products */}
      <section className="mx-auto max-w-7xl px-6 pb-16">
        <div className="mb-6 flex items-center justify-between">
          <h2 className="text-2xl font-bold text-slate-900">
            Featured Products
          </h2>

          <Link
            to="/products"
            className="font-semibold text-blue-600 hover:underline"
          >
            View All
          </Link>
        </div>

        <div className="grid grid-cols-1 gap-6 sm:grid-cols-2 lg:grid-cols-4">
          {featuredProducts.map((product) => (
            <Link
              key={product.id}
              to={`/products/${product.id}`}
              className="overflow-hidden rounded-xl bg-white shadow-sm transition hover:shadow-md"
            >
              <img
                src={product.image}
                alt={product.name}
                className="h-48 w-full object-contain p-4"
              />

              <div className="p-4">
                <h3 className="font-semibold text-slate-900">
                  {product.name}
                </h3>

                <p className="mt-2 font-bold text-blue-600">
                  ₹{product.price.toLocaleString("en-IN")}
                </p>

                <p className="mt-1 text-sm text-slate-500">
                  {product.stock > 0 ? "In Stock" : "Out of Stock"}
                </p>
              </div>
            </Link>
          ))}
        </div>
      </section>

    </div>
  );
}

export default Home;
