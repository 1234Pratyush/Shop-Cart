import React, { useState } from 'react'

const Header = () => {
  const [searchQuery, setSearchQuery] = useState('');

  return (
    <div className="relative bg-white border-b shadow-sm font-outfit">
      <div className="mx-6 py-4">
        <div className="flex items-center justify-between gap-8">
          {/* Logo */}
          <div className='text-4xl font-semibold text-slate-700 font-outfit shrink-0'>
            <span className="text-green-600">shop</span>
            <span>cart</span>
            <span className="text-green-600 text-5xl leading-0">.</span>
          </div>

          {/* Navigation Links */}
          <nav className="hidden md:flex items-center gap-8">
            <a href="/" className="text-slate-600 hover:text-green-600 font-medium transition-colors duration-200">
              Home
            </a>
            <a href="/shop" className="text-slate-600 hover:text-green-600 font-medium transition-colors duration-200">
              Shop
            </a>
            <a href="/seller" className="text-slate-600 hover:text-green-600 font-medium transition-colors duration-200">
              Seller
            </a>
            <a href="/admin" className="text-slate-600 hover:text-green-600 font-medium transition-colors duration-200">
              Admin
            </a>
          </nav>

          {/* Search Bar */}
          <div className="flex-1 max-w-md">
            <div className="relative">
              <input
                type="text"
                placeholder="Search products..."
                value={searchQuery}
                onChange={(e) => setSearchQuery(e.target.value)}
                className="w-full px-4 py-2.5 pl-11 bg-gray-50 border border-gray-200 rounded-full text-sm text-slate-700 placeholder-slate-400 focus:outline-none focus:border-green-500 focus:ring-2 focus:ring-green-100 transition-all duration-200"
              />
              <svg
                className="absolute left-4 top-1/2 -translate-y-1/2 w-4 h-4 text-slate-400"
                fill="none"
                stroke="currentColor"
                viewBox="0 0 24 24"
              >
                <path
                  strokeLinecap="round"
                  strokeLinejoin="round"
                  strokeWidth={2}
                  d="M21 21l-6-6m2-5a7 7 0 11-14 0 7 7 0 0114 0z"
                />
              </svg>
            </div>
          </div>

          {/* Cart Icon */}
          <button className="relative p-2.5 text-slate-600 hover:text-green-600 transition-colors duration-200">
            <svg
              className="w-6 h-6"
              fill="none"
              stroke="currentColor"
              viewBox="0 0 24 24"
            >
              <path
                strokeLinecap="round"
                strokeLinejoin="round"
                strokeWidth={2}
                d="M3 3h2l.4 2M7 13h10l4-8H5.4M7 13L5.4 5M7 13l-2.293 2.293c-.63.63-.184 1.707.707 1.707H17m0 0a2 2 0 100 4 2 2 0 000-4zm-8 2a2 2 0 11-4 0 2 2 0 014 0z"
              />
            </svg>
            {/* Cart badge */}
            <span className="absolute -top-1 -right-1 w-5 h-5 bg-green-600 text-white text-xs font-medium rounded-full flex items-center justify-center">
              0
            </span>

          </button>

          {/* Login Button */}
          <button className="shrink-0 px-6 py-2.5 bg-green-600 text-white font-medium rounded-full hover:bg-green-700 active:scale-95 transition-all duration-200 shadow-md hover:shadow-lg">
            Login
          </button>
        </div>
      </div>
    </div>
  );
}

export default Header
