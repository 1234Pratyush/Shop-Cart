import { Search, ShoppingCart } from "lucide-react";
import { Link } from "react-router-dom";

const Header = () => {
  
  return (
    <header className="border h-20 flex items-center relative px-6">
      {/* Logo (Left) */}
      <div className="mx-8">
        <Link to="/" className="text-4xl font-bold">
          <span className="text-green-600">shop</span>cart
          <span className="text-green-600">.</span>
        </Link>
      </div>

      {/* Center Navigation - Hidden on small screens */}
      <nav className="absolute left-1/2 -translate-x-1/2 hidden md:flex items-center gap-6">
        <Link
          to="/"
          className="text-gray-500 font-medium hover:text-green-600 transition"
        >
          Home
        </Link>
        <Link
          to="/shop"
          className="text-gray-500 font-medium hover:text-green-600 transition"
        >
          Shop
        </Link>
        <Link
          to="/seller"
          className="text-gray-500 font-medium hover:text-green-600 transition"
        >
          Seller
        </Link>
        <Link
          to="/admin"
          className="text-gray-500 font-medium hover:text-green-600 transition"
        >
          Admin
        </Link>

        {/* Search Bar - Hidden on medium, visible on large screens */}
        <div className="relative hidden lg:block">
          <Search
            size={18}
            className="absolute left-3 top-1/2 -translate-y-1/2 text-gray-700"
          />
          <input
            type="text"
            placeholder="Search products"
            className="pl-10 pr-13 py-2 border rounded-4xl focus:outline-none"
          />
        </div>
      </nav>

      {/* Right Side (Cart + Login) */}
      <div className="ml-auto flex items-center gap-6">
        {/* Cart - Hidden on small screens */}
        <Link
          to="/cart"
          className="hidden md:flex items-center gap-2 font-medium hover:text-green-600 transition"
        >
          <ShoppingCart size={20} />
          <span>Cart</span>
        </Link>

        {/* Login Button */}
        <Link to="/signup">
          <button className="flex items-center gap-2 bg-green-500 text-white px-7 py-2 rounded-4xl hover:bg-green-600 transition cursor-pointer">
            Login
          </button>
        </Link>
      </div>
    </header>
  );
};

export default Header;
