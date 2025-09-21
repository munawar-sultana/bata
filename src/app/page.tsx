"use client";

import React from "react";

const HomePage: React.FC = () => {
  return (
    <main className="min-h-screen font-sans text-gray-900">
      {/* Header */}
      <header className="flex items-center justify-between px-6 py-4 border-b">
        <h1 className="text-xl font-bold">Tuck Shop</h1>
        <nav className="space-x-4">
          <a href="#menu" className="hover:underline">Menu</a>
          <a href="#tea" className="hover:underline">Tea Bar</a>
          <a href="#shoes" className="hover:underline">Shoes</a>
          <a href="#contact" className="hover:underline">Contact</a>
        </nav>
      </header>

      {/* Hero Section */}
      <section className="flex flex-col md:flex-row items-center gap-8 px-6 py-10">
        {/* tuck-shop.jpg کو public/ فولڈر میں رکھیں */}
        <img
          src="/tuck-shop.jpg"
          alt="Tuck Shop"
          className="w-full md:w-1/2 rounded-lg shadow object-cover"
        />

        <div className="md:w-1/2 max-w-xl">
          <h2 className="text-3xl font-bold">Welcome to Our Tuck Shop</h2>
          <p className="mt-3 text-gray-600">
            Fresh snacks, cold drinks, a Tea Bar and Shoes — all in one place!
          </p>
          <button className="mt-6 px-5 py-2 bg-green-600 text-white rounded-md hover:bg-green-700">
            Explore Now
          </button>
        </div>
      </section>

      {/* Tea Bar Section */}
      <section id="tea" className="px-6 py-10 bg-gray-50">
        <h2 className="text-2xl font-bold text-center">Our Tea Bar</h2>
        <p className="mt-2 text-center text-gray-600">
          Enjoy freshly brewed teas to refresh your day
        </p>

        <div className="mt-6 grid grid-cols-1 sm:grid-cols-3 gap-6">
          <div className="border rounded-lg p-4 shadow-sm text-center">
            <img
              src="/green-tea.jpg"
              alt="Green Tea"
              className="w-full h-40 object-cover rounded-md"
            />
            <h3 className="mt-3 font-medium">Green Tea</h3>
            <p className="text-sm text-gray-600">Healthy and refreshing</p>
            <p className="mt-2 font-semibold">Rs. 100</p>
          </div>

          <div className="border rounded-lg p-4 shadow-sm text-center">
            <img
              src="/milk-tea.jpg"
              alt="Milk Tea"
              className="w-full h-40 object-cover rounded-md"
            />
            <h3 className="mt-3 font-medium">Milk Tea</h3>
            <p className="text-sm text-gray-600">Classic and smooth</p>
            <p className="mt-2 font-semibold">Rs. 120</p>
          </div>

          <div className="border rounded-lg p-4 shadow-sm text-center">
            <img
              src="/lemon-tea.jpg"
              alt="Lemon Tea"
              className="w-full h-40 object-cover rounded-md"
            />
            <h3 className="mt-3 font-medium">Lemon Tea</h3>
            <p className="text-sm text-gray-600">Zesty and fresh</p>
            <p className="mt-2 font-semibold">Rs. 90</p>
          </div>
        </div>
      </section>

      {/* Shoes Section */}
      <section id="shoes" className="px-6 py-10">
        <h2 className="text-2xl font-bold text-center">Shoes Collection</h2>
        <p className="mt-2 text-center text-gray-600">
          Comfortable and stylish shoes available at our shop
        </p>

        <div className="mt-6 grid grid-cols-1 sm:grid-cols-3 gap-6">
          <div className="border rounded-lg p-4 shadow-sm text-center">
            <img
              src="/sneakers.jpg"
              alt="Sneakers"
              className="w-full h-40 object-cover rounded-md"
            />
            <h3 className="mt-3 font-medium">Sneakers</h3>
            <p className="text-sm text-gray-600">Perfect for casual wear</p>
            <p className="mt-2 font-semibold">Rs. 1500</p>
          </div>

          <div className="border rounded-lg p-4 shadow-sm text-center">
            <img
              src="/loafers.jpg"
              alt="Loafers"
              className="w-full h-40 object-cover rounded-md"
            />
            <h3 className="mt-3 font-medium">Loafers</h3>
            <p className="text-sm text-gray-600">Smart and stylish</p>
            <p className="mt-2 font-semibold">Rs. 2000</p>
          </div>

          <div className="border rounded-lg p-4 shadow-sm text-center">
            <img
              src="/sports-shoes.jpg"
              alt="Sports Shoes"
              className="w-full h-40 object-cover rounded-md"
            />
            <h3 className="mt-3 font-medium">Sports Shoes</h3>
            <p className="text-sm text-gray-600">For running and gym</p>
            <p className="mt-2 font-semibold">Rs. 2500</p>
          </div>
        </div>
      </section>

      {/* Footer */}
      <footer id="contact" className="px-6 py-6 text-center border-t">
        <p>
          Need help? Email{" "}
          <a className="underline" href="mailto:info@tuckshop.com">
            info@tuckshop.com
          </a>
        </p>
        <p className="mt-2">© {new Date().getFullYear()} Tuck Shop</p>
      </footer>
    </main>
  );
};

export default HomePage;
