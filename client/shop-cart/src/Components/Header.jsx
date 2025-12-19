import React from "react";
import { Search, ShoppingCart, LogIn } from "lucide-react";

const Header = () => {
  return (
    <header className="border h-20 flex items-center relative px-6">
      {/* Logo (Left) */}
      <div className="mx-8">
        <a href="/" className="text-4xl font-bold">
          <span className="text-green-600">shop</span>cart
          <span className="text-green-600">.</span>
        </a>
      </div>

      {/* Center Navigation */}
      <nav className="absolute left-1/2 -translate-x-1/2 flex items-center gap-6">
        <a href="/" className="text-gray-500 font-medium">
          Home
        </a>
        <a href="/shop" className="text-gray-500 font-medium">
          Shop
        </a>
        <a href="/seller" className="text-gray-500 font-medium">
          Seller
        </a>
        <a href="/admin" className="text-gray-500 font-medium">
          Admin
        </a>

        {/* Search Bar */}
        <div className="relative">
          <Search
            size={18}
            className="absolute left-3 top-1/2 -translate-y-1/2 text-gray-700"
          />
          <input
            type="text"
            placeholder="Search products"
            className="pl-10 pr-13 py-2  border rounded-4xl focus:outline-none "
          />
        </div>
      </nav>

      {/* Right Side (Cart + Login) */}
      <div className="ml-auto flex items-center gap-6">
        {/* Cart */}
        <a href="/cart" className="flex items-center gap-2 font-medium">
          <ShoppingCart size={20} />
          <span>Cart</span>
        </a>

        {/* Login Button */}
        <button className="flex items-center gap-2 bg-green-500 text-white px-7 py-2 rounded-4xl hover:bg-green-600 transition cursor-pointer">
          Login
        </button>
      </div>
    </header>
  );
};

export default Header;
