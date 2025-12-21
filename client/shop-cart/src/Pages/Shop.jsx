import image1 from "../assets/images/products/image1.webp";
import image2 from "../assets/images/products/image2.webp";
import image3 from "../assets/images/products/image3.webp";
import image4 from "../assets/images/products/image4.webp";
import image5 from "../assets/images/products/image5.webp";
import image7 from "../assets/images/products/image7.webp";
import image8 from "../assets/images/products/image8.webp";
import smartspeaker from "../assets/images/products/smartspeaker.webp";
import speaker from "../assets/images/products/speaker.webp";
import tablelamp from "../assets/images/products/tablelamp.webp";
import whitewatch from "../assets/images/products/whitewatch.webp";


const products = [
  { id: 1, name: "Smart Home Cleaner", price: "₹499", image: image1 },
  { id: 2, name: "Ergonomic Mouse", price: "₹2,999", image: image2 },
  { id: 3, name: "Apple Smart Watch", price: "₹19,999", image: image3 },
  { id: 4, name: "Apple Wireless Earbuds", price: "₹6,499", image: image4 },
  { id: 5, name: "Wireless Headphones", price: "₹6,999", image: image5 },
  { id: 6, name: "Portable Speaker", price: "₹3,499", image: speaker },
  { id: 7, name: "Smart Pen for iPad", price: "₹8,999", image: image7 },
  { id: 8, name: "Security Cameras", price: "₹999", image: image8 },
  { id: 9, name: "Home Theatre", price: "₹12,999", image: smartspeaker },
  { id: 10, name: "Table Lamp", price: "₹1,499", image: tablelamp },
  { id: 11, name: "White Smart Watch", price: "₹24,999", image: whitewatch },
  { id: 12, name: "Bluetooth Earbuds", price: "₹3,999", image: image4 },
];

const Shop = () => {
  return (
    <section className="w-full py-14 flex justify-center">
      <div className="w-full max-w-6xl px-6">
        {/* Heading */}
        <div className="text-center">
          <h1 className="text-3xl font-bold">All Products</h1>
          <p className="text-sm text-slate-600 mt-2">
            Explore our complete collection of quality products
          </p>
        </div>

        {/* Product Grid */}
        <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-4 gap-6 mt-12">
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

              {/* Product Info */}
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

export default Shop;
