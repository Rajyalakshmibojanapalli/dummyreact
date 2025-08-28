// src/components/Navbar.jsx
import React, { useState } from "react";
import { Link } from "react-router-dom";
import { Menu, X } from "lucide-react";
import { useSelector } from "react-redux";

export default function Navbar() {
  const [isOpen, setIsOpen] = useState(false);

  // ✅ Get user info from Redux (make sure authSlice is added to store)
  const { user } = useSelector((state) => state.auth);

  const links = [
    { name: "Home", path: "/" },
    { name: "Products", path: "/products" },
    { name: "Cart", path: "/cart" },
    { name: "Checkout", path: "/checkout" },
    { name: "Login", path: "/login" },
    { name: "Register", path: "/register" },
  ];

  return (
    <nav className="bg-gray-900 text-white shadow-md">
      <div className="container mx-auto px-4 flex justify-between items-center h-16">
        {/* Logo */}
        <Link to="/" className="text-2xl font-bold">
          MyShop
        </Link>

        {/* Desktop Menu */}
        <ul className="hidden md:flex space-x-6">
          {links.map((link) => (
            <li key={link.name}>
              <Link
                to={link.path}
                className="hover:text-yellow-400 transition-colors"
              >
                {link.name}
              </Link>
            </li>
          ))}

          {/* ✅ Show Add Product link only if user is admin */}
          {user?.role === "admin" && (
            <li>
              <Link
                to="/admin/add-product"
                className="hover:text-yellow-400 transition-colors font-semibold"
              >
                Add Product
              </Link>
            </li>
          )}
        </ul>

        {/* Mobile Hamburger */}
        <button
          onClick={() => setIsOpen(!isOpen)}
          className="md:hidden p-2"
        >
          {isOpen ? <X size={24} /> : <Menu size={24} />}
        </button>
      </div>

      {/* Mobile Dropdown */}
      {isOpen && (
        <ul className="md:hidden flex flex-col bg-gray-800 px-4 pb-4 space-y-2">
          {links.map((link) => (
            <li key={link.name}>
              <Link
                to={link.path}
                className="block py-2 hover:text-yellow-400 transition-colors"
                onClick={() => setIsOpen(false)}
              >
                {link.name}
              </Link>
            </li>
          ))}

          {/* ✅ Add Product for admin on mobile menu */}
          {user?.role === "admin" && (
            <li>
              <Link
                to="/admin/add-product"
                className="block py-2 hover:text-yellow-400 transition-colors font-semibold"
                onClick={() => setIsOpen(false)}
              >
                Add Product
              </Link>
            </li>
          )}
        </ul>
      )}
    </nav>
  );
}
