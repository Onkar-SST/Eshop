
import Header from "../components/common/Header";
import Navbar from "../components/common/Navbar";
import Footer from "../components/common/Footer";

import products from "../data/products";
import ProductCard from "../components/product/ProductCard";

function Home() {
  return (
    <>
      <Header />
      <Navbar />

      <main>

        {/* 1. Hero Section */}
        <section className="bg-purple-700 text-white px-8 py-20 text-center">

          <h1 className="text-4xl font-bold mb-4">
            Welcome to ShopEase
          </h1>

          <p className="text-lg mb-6">
            Discover amazing products at the best prices.
          </p>

          <button className="bg-white text-purple-700 px-8 py-3 rounded-lg font-semibold hover:bg-gray-100">
            Shop Now
          </button>

        </section>


        {/* 2. Featured Categories */}
        <section className="p-8">

          <h2 className="text-2xl font-bold mb-6">
            Featured Categories
          </h2>

          <div className="grid grid-cols-2 md:grid-cols-4 gap-6">

            {["Electronics", "Fashion", "Home", "Accessories"].map((category) => (
              <div
                key={category}
                className="bg-gray-100 p-8 text-center rounded-lg hover:shadow-lg cursor-pointer"
              >
                <h3 className="font-semibold">
                  {category}
                </h3>
              </div>
            ))}

          </div>

        </section>


        {/* 3. Featured Products */}
        <section className="p-8 bg-gray-50">

          <h2 className="text-2xl font-bold mb-6">
            Featured Products
          </h2>

          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">

            {products.slice(0, 4).map((product) => (
              <ProductCard
                key={product.id}
                product={product}
              />
            ))}

          </div>

        </section>

      </main>

      <Footer />
    </>
  );
}

export default Home;
