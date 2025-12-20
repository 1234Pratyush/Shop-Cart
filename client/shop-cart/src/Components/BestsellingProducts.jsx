import React from "react";
import { ArrowRight } from "lucide-react";
import { Link } from "react-router-dom";

// import images (1 to 8 only)
import image1 from "../assets/images/products/image1.webp";
import image2 from "../assets/images/products/image2.webp";
import image3 from "../assets/images/products/image3.webp";
import image4 from "../assets/images/products/image4.webp";
import image5 from "../assets/images/products/image5.webp";
import image6 from "../assets/images/products/image6.webp";
import image7 from "../assets/images/products/image7.webp";
import image8 from "../assets/images/products/image8.webp";
import image9 from "../assets/images/products/image9.webp";

const products = [
  {
    id: 1,
    name: "Smart Home Cleaner",
    price: "₹499",
    image: image1,
  },
  {
    id: 2,
    name: "Ergonomic Mouse",
    price: "₹29,99",
    image: image2,
  },
  {
    id: 3,
    name: "Apple Smart Watch",
    price: "₹19,999",
    image: image3,
  },
  {
    id: 4,
    name: "Apple Wireless Earbuds",
    price: "₹6,499",
    image: image4,
  },
  {
    id: 5,
    name: "Wireless Headphones",
    price: "₹69,99",
    image: image5,
  },
  {
    id: 6,
    name: "Home Theatre",
    price: "₹12,999",
    image: image9,
  },
  {
    id: 7,
    name: "Smart Pen for iPad",
    price: "₹89,99",
    image: image7,
  },
  {
    id: 8,
    name: "Security Cameras",
    price: "₹999",
    image: image8,
  },
];

const BestsellingProducts = () => {
  return (
    <section className="w-full my-14 flex justify-center mt-20">
      <div className="w-full max-w-6xl px-6 ">
        {/* Heading */}
        <div className="text-center">
          <h2 className="text-2xl font-semibold">Best Selling</h2>

          <p className="text-sm text-slate-600 mt-1 flex justify-center gap-2">
            Showing 8 of 12 products
            <Link to="/shop">
            <span className="text-green-500 cursor-pointer flex items-center gap-1 font-semibold">
              View more
              <ArrowRight size={16} strokeWidth={1.5} />
            </span>
            </Link>
          </p>
        </div>

        {/* Product Grid */}
        <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-4 gap-6 mt-15">
          {products.map((product) => (
            <div key={product.id} className="text-center">
              {/* Image Card */}
              <div className="rounded-xl overflow-hidden group cursor-pointer bg-[#f5f5f5]">
                <div className="aspect-square w-full flex items-center justify-center">
                  <img
                    src={product.image}
                    alt={product.name}
                    className="w-2/3 h-2/3 object-contain transition-transform duration-200 ease-in-out group-hover:scale-110"
                  />
                </div>
              </div>

              {/* Product Info (Outside Card) */}
              <div className="mt-3">
                <h3 className="text-sm font-medium text-gray-800">
                  {product.name}
                </h3>
                <p className="text-green-600 font-semibold">{product.price}</p>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
};

export default BestsellingProducts;
