// File: src/pages/HomePage.js
import React from "react";
import { Link } from "react-router-dom";
import ProductCard from "../components/ProductCard";
import { useProducts } from "../hooks/useProducts";
import main from "../assets/main.png";
import boys from "../assets/boys.png";
import boys1 from "../assets/boys1.png";
import girl from "../assets/girl.png";
import baby from "../assets/baby.png";
const HomePage = () => {
  const { products, loading, error } = useProducts("/api/products/featured");
  const payment="https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcTNMu4Zl6uyYLO1vK1IGdVOuE6H8Qydd-nWlQ&s";
  const quality="https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcSi_OC2S_ryTBGhgHXx3MaruoLsBfmZUYa43g&s";
  const returns="https://static.vecteezy.com/system/resources/thumbnails/025/262/355/small_2x/easy-returns-logo-trust-badges-easy-returns-icons-vector.jpg";
  return (
    <div>
      {/* Hero Section */}
      <section className="relative bg-gradient-to-r from-indigo-500 via-purple-500 to-pink-500 py-16 md:py-28 text-white overflow-hidden">
        <div className="absolute inset-0">
          <img
            src={boys}
            alt="Happy kids"
            className="w-full h-full object-cover opacity-30"
          />
        </div>
        <div className="relative z-10 max-w-7xl mx-auto px-6 md:px-12 lg:px-20 flex flex-col md:flex-row items-center justify-between">
          {/* Text */}
          <div className="md:w-1/2 text-center md:text-left">
            <h1 className="text-4xl md:text-6xl font-extrabold leading-tight mb-6">
              Cute & Comfortable <br /> Kids Clothing 👕
            </h1>
            <p className="text-lg md:text-xl text-gray-100 mb-8">
              Discover our premium collection of stylish, comfy & affordable
              children’s clothing made with love.
            </p>
            <Link
              to="/products"
              className="inline-block bg-white text-indigo-600 px-8 py-4 rounded-xl shadow-lg font-semibold hover:bg-gray-100 transition duration-300"
            >
              Shop Now
            </Link>
          </div>
        </div>
      </section>

      {/* Categories */}
      <section className="py-16 bg-gray-50">
        <div className="max-w-7xl mx-auto px-6 md:px-12 lg:px-20">
          <h2 className="text-3xl md:text-4xl font-extrabold text-center mb-14 text-gray-800">
            Shop by Category
          </h2>
          <div className="grid grid-cols-1 md:grid-cols-3 gap-10">
            {[
              { label: "Boys", img: boys1, slug: "boys" },
              { label: "Girls", img: girl, slug: "girls" },
              { label: "Babies", img: baby, slug: "babies" },
            ].map((cat) => (
              <Link
                key={cat.slug}
                to={`/products?category=${cat.slug}`}
                className="relative group overflow-hidden rounded-2xl shadow-lg"
              >
                <img
                  src={cat.img}
                  alt={`${cat.label} clothing`}
                  className="w-full h-72 object-cover transform group-hover:scale-110 transition duration-500"
                />
                <div className="absolute inset-0 bg-black bg-opacity-40 flex items-center justify-center opacity-0 group-hover:opacity-100 transition duration-500">
                  <h3 className="text-2xl font-bold text-white">{cat.label}</h3>
                </div>
              </Link>
            ))}
          </div>
        </div>
      </section>

      {/* Featured Products */}
      <section className="py-16 bg-white">
        <div className="max-w-7xl mx-auto px-6 md:px-12 lg:px-20">
          <h2 className="text-3xl md:text-4xl font-extrabold text-center mb-14 text-gray-800">
            Featured Products 🌟
          </h2>

          {loading && (
            <div className="flex justify-center">
              <div className="animate-spin rounded-full h-12 w-12 border-4 border-indigo-500 border-t-transparent"></div>
            </div>
          )}

          {error && (
            <p className="text-red-500 text-center">
              ⚠️ Failed to load products
            </p>
          )}

          {!loading && !error && (
            <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-8">
              {products?.map((product) => (
                <ProductCard key={product.id} product={product} />
              ))}
            </div>
          )}

          <div className="text-center mt-12">
            <Link
              to="/products"
              className="inline-block bg-indigo-600 text-white px-8 py-4 rounded-xl shadow-lg font-semibold hover:bg-indigo-700 transition duration-300"
            >
              View All Products
            </Link>
          </div>
        </div>
      </section>

      {/* Features */}
      <section className="py-20 bg-gradient-to-r from-indigo-50 to-pink-50">
        <div className="max-w-7xl mx-auto px-6 md:px-12 lg:px-20">
          <div className="grid grid-cols-1 md:grid-cols-3 gap-12 text-center">
            {[
              {
                title: "Secure Payment",
                desc: "Multiple payment options with a safe & secure checkout.",
                img: payment,
              },
              {
                title: "Premium Quality",
                desc: "Durable fabrics that are gentle & safe for your kids.",
                img: quality,
              },
              {
                title: "Easy Returns",
                desc: "Shop with confidence – free returns within 30 days.",
                img: returns,
              },
            ].map((feat, i) => (
              <div
                key={i}
                className="bg-white rounded-2xl shadow-lg overflow-hidden group hover:shadow-2xl transition duration-500"
              >
                <img
                  src={feat.img}
                  alt={feat.title}
                  className="h-48 w-full object-cover group-hover:scale-105 transition duration-500"
                />
                <div className="p-6">
                  <h3 className="text-xl font-bold mb-2 text-indigo-700">
                    {feat.title}
                  </h3>
                  <p className="text-gray-600">{feat.desc}</p>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>
    </div>
  );
};

export default HomePage;
