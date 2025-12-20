import { Link } from "react-router-dom";

const Footer = () => {
  return (
    <footer className="bg-gray-900 text-gray-300 mt-auto">
      <div className="max-w-6xl mx-auto px-6 py-12">
        <div className="grid grid-cols-1 md:grid-cols-4 gap-8">
          {/* Brand */}
          <div className="col-span-1 md:col-span-1">
            <Link to="/" className="text-2xl font-bold">
              <span className="text-green-500">shop</span>
              <span className="text-white">cart</span>
              <span className="text-green-500">.</span>
            </Link>
            <p className="text-sm mt-4 text-gray-400">
              Your one-stop destination for quality products at unbeatable prices.
            </p>
          </div>

          {/* Quick Links */}
          <div>
            <h3 className="text-white font-semibold mb-4">Quick Links</h3>
            <ul className="space-y-2 text-sm">
              <li><Link to="/" className="hover:text-green-500 transition">Home</Link></li>
              <li><Link to="/shop" className="hover:text-green-500 transition">Shop</Link></li>
              <li><Link to="/about" className="hover:text-green-500 transition">About Us</Link></li>
              <li><Link to="/contact" className="hover:text-green-500 transition">Contact</Link></li>
            </ul>
          </div>

          {/* Customer Service */}
          <div>
            <h3 className="text-white font-semibold mb-4">Customer Service</h3>
            <ul className="space-y-2 text-sm">
              <li><Link to="/faq" className="hover:text-green-500 transition">FAQ</Link></li>
              <li><Link to="/shipping" className="hover:text-green-500 transition">Shipping Info</Link></li>
              <li><Link to="/returns" className="hover:text-green-500 transition">Returns</Link></li>
              <li><Link to="/track-order" className="hover:text-green-500 transition">Track Order</Link></li>
            </ul>
          </div>

          {/* Contact */}
          <div>
            <h3 className="text-white font-semibold mb-4">Contact Us</h3>
            <ul className="space-y-2 text-sm">
              <li>support@shopcart.com</li>
              <li>+1 (555) 123-4567</li>
              <li>Mon - Fri: 9AM - 6PM</li>
            </ul>
          </div>
        </div>

        {/* Bottom Bar */}
        <div className="border-t border-gray-800 mt-10 pt-6 text-center text-sm text-gray-500">
          <p>&copy; {new Date().getFullYear()} ShopCart. All rights reserved.</p>
        </div>
      </div>
    </footer>
  );
};

export default Footer;
