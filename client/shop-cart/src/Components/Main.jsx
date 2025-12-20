import { ArrowRight } from "lucide-react";
import { Link } from "react-router-dom";
import girlimage from "../assets/images/girlimage.png";
import image3 from "../assets/images/products/image3.webp";
import image5 from "../assets/images/products/image5.webp";

const Main = () => {
  return (
    <main className="mt-8 px-4 md:px-6">
      <div className="max-w-6xl mx-auto flex flex-col md:flex-row gap-6">
        {/* Left Big Section - Main Banner */}
        <div className="w-full md:w-2/3 h-[300px] md:h-[420px] rounded-2xl bg-gradient-to-br from-green-100 to-green-200 relative overflow-hidden flex items-center">
          {/* Content */}
          <div className="pl-6 md:pl-10 z-10 max-w-[70%] md:max-w-[55%]">
            <p className="text-green-600 font-medium text-xs md:text-sm tracking-wide uppercase">
              New Arrival
            </p>
            <h1 className="text-2xl md:text-4xl font-bold text-gray-900 mt-2 leading-tight">
              Gadgets you'll love.
              <br />
              <span className="text-green-600">Prices you'll trust.</span>
            </h1>
            <p className="text-gray-600 mt-2 md:mt-3 text-sm md:text-base">
              Starting from <span className="text-xl md:text-2xl font-bold text-green-600">₹499</span>
            </p>
            <Link to="/shop">
              <button className="mt-4 md:mt-6 bg-green-500 hover:bg-green-600 text-white px-6 md:px-8 py-2 md:py-3 rounded-full font-medium flex items-center gap-2 transition-all cursor-pointer shadow-lg shadow-green-200 text-sm md:text-base">
                Shop Now
                <ArrowRight size={18} />
              </button>
            </Link>
          </div>

          {/* Girl Image */}
          <div className="absolute right-0 bottom-0 h-[70%] md:h-[75%] lg:h-full flex items-end">
            <img
              src={girlimage}
              alt="Shopping Girl"
              className="h-full object-contain opacity-80 md:opacity-90 lg:opacity-100"
            />
          </div>

          {/* Decorative circles */}
          <div className="absolute -top-20 -right-20 w-40 md:w-64 h-40 md:h-64 bg-green-300/30 rounded-full blur-3xl" />
          <div className="absolute -bottom-10 -left-10 w-28 md:w-40 h-28 md:h-40 bg-green-400/20 rounded-full blur-2xl" />
        </div>

        {/* Right Side Sections */}
        <div className="w-full md:w-1/3 flex flex-row md:flex-col gap-4 md:gap-6">
          {/* Top Card - Smart Watch */}
          <div className="flex-1 h-[180px] md:h-auto rounded-2xl bg-gradient-to-br from-orange-100 to-orange-200 p-4 md:p-6 relative overflow-hidden group cursor-pointer">
            <div className="relative z-10">
              <p className="text-orange-600 font-medium text-xs uppercase tracking-wide">
                Trending
              </p>
              <h3 className="text-lg md:text-xl font-bold text-gray-900 mt-1">
                Smart Watch
              </h3>
              <p className="text-gray-600 text-xs md:text-sm mt-1">Up to 30% off</p>
            </div>
            <img
              src={image3}
              alt="Smart Watch"
              className="absolute right-1 md:right-2 bottom-1 md:bottom-2 w-20 h-20 md:w-28 md:h-28 object-contain transition-transform duration-300 group-hover:scale-105"
            />
            <div className="absolute -bottom-8 -right-8 w-24 md:w-32 h-24 md:h-32 bg-orange-300/40 rounded-full blur-2xl" />
          </div>

          {/* Bottom Card - Headphones */}
          <div className="flex-1 h-[180px] md:h-auto rounded-2xl bg-gradient-to-br from-violet-100 to-violet-200 p-4 md:p-6 relative overflow-hidden group cursor-pointer">
            <div className="relative z-10">
              <p className="text-violet-600 font-medium text-xs uppercase tracking-wide">
                Best Seller
              </p>
              <h3 className="text-lg md:text-xl font-bold text-gray-900 mt-1">
                Headphones
              </h3>
              <p className="text-gray-600 text-xs md:text-sm mt-1">Premium Sound</p>
            </div>
            <img
              src={image5}
              alt="Headphones"
              className="absolute right-1 md:right-2 bottom-1 md:bottom-2 w-20 h-28 md:w-30 md:h-40 object-contain transition-transform duration-300 group-hover:scale-105"
            />
            <div className="absolute -bottom-8 -right-8 w-24 md:w-32 h-24 md:h-32 bg-violet-300/40 rounded-full blur-2xl" />
          </div>
        </div>
      </div>
    </main>
  );
};

export default Main;
