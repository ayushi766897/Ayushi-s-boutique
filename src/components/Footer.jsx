import { Link } from 'react-router-dom';
import { FiGithub, FiTwitter, FiFacebook, FiInstagram, FiMail, FiPhone, FiMapPin, FiTruck, FiShield, FiAward } from 'react-icons/fi';

const Footer = () => {
  const currentYear = new Date().getFullYear();

  return (
    <footer className="bg-gradient-to-br from-gray-900 to-gray-800 text-white">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 pt-16 pb-8">
        {/* Top Section - Features */}
        <div className="grid grid-cols-1 md:grid-cols-3 gap-8 mb-12">
          <div className="flex items-start space-x-4 p-4 bg-gray-800/50 rounded-xl hover:bg-gray-800 transition-all duration-300">
            <div className="bg-purple-600 p-3 rounded-lg">
              <FiTruck className="text-white" size={24} />
            </div>
            <div>
              <h3 className="font-bold text-lg mb-1">Free Shipping</h3>
              <p className="text-gray-400 text-sm">On orders over ₹500</p>
            </div>
          </div>
          
          <div className="flex items-start space-x-4 p-4 bg-gray-800/50 rounded-xl hover:bg-gray-800 transition-all duration-300">
            <div className="bg-green-600 p-3 rounded-lg">
              <FiShield className="text-white" size={24} />
            </div>
            <div>
              <h3 className="font-bold text-lg mb-1">Secure Payment</h3>
              <p className="text-gray-400 text-sm">100% secure payment</p>
            </div>
          </div>
          
          <div className="flex items-start space-x-4 p-4 bg-gray-800/50 rounded-xl hover:bg-gray-800 transition-all duration-300">
            <div className="bg-amber-600 p-3 rounded-lg">
              <FiAward className="text-white" size={24} />
            </div>
            <div>
              <h3 className="font-bold text-lg mb-1">Quality Guarantee</h3>
              <p className="text-gray-400 text-sm">Best quality products</p>
            </div>
          </div>
        </div>
        
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-5 gap-8">
          {/* About Company */}
          <div className="lg:col-span-2">
            <div className="flex items-center gap-2 mb-4">
              <span className="text-3xl">👗</span>
              <span className="text-2xl font-bold bg-gradient-to-r from-purple-400 to-pink-400 bg-clip-text text-transparent">
                Ayushi's Boutique
              </span>
            </div>
            <p className="text-gray-400 mb-6 max-w-md">
              Your premier destination for trendy fashion and exclusive collections. 
              We bring you the latest styles with quality and comfort in every piece.
            </p>
            <div className="flex space-x-4">
              <a href="#" className="text-gray-400 hover:text-white transition bg-gray-800 p-3 rounded-full transform hover:-translate-y-1 hover:shadow-lg">
                <FiFacebook size={20} />
              </a>
              <a href="#" className="text-gray-400 hover:text-white transition bg-gray-800 p-3 rounded-full transform hover:-translate-y-1 hover:shadow-lg">
                <FiInstagram size={20} />
              </a>
              <a href="#" className="text-gray-400 hover:text-white transition bg-gray-800 p-3 rounded-full transform hover:-translate-y-1 hover:shadow-lg">
                <FiTwitter size={20} />
              </a>
              <a href="#" className="text-gray-400 hover:text-white transition bg-gray-800 p-3 rounded-full transform hover:-translate-y-1 hover:shadow-lg">
                <FiGithub size={20} />
              </a>
            </div>
          </div>

          {/* Quick Links */}
          <div>
            <h4 className="text-lg font-semibold mb-6 relative inline-block">
              Quick Links
              <span className="absolute bottom-0 left-0 w-12 h-0.5 bg-purple-500"></span>
            </h4>
            <ul className="space-y-3">
              <li>
                <Link to="/" className="text-gray-400 hover:text-white transition flex items-center transform hover:translate-x-1">
                  <span className="w-1.5 h-1.5 bg-purple-500 rounded-full mr-2"></span>
                  Home
                </Link>
              </li>
              <li>
                <Link to="/products" className="text-gray-400 hover:text-white transition flex items-center transform hover:translate-x-1">
                  <span className="w-1.5 h-1.5 bg-purple-500 rounded-full mr-2"></span>
                  Products
                </Link>
              </li>
              <li>
                <Link to="/categories" className="text-gray-400 hover:text-white transition flex items-center transform hover:translate-x-1">
                  <span className="w-1.5 h-1.5 bg-purple-500 rounded-full mr-2"></span>
                  Categories
                </Link>
              </li>
              <li>
                <Link to="/about" className="text-gray-400 hover:text-white transition flex items-center transform hover:translate-x-1">
                  <span className="w-1.5 h-1.5 bg-purple-500 rounded-full mr-2"></span>
                  About Us
                </Link>
              </li>
              <li>
                <Link to="/contact" className="text-gray-400 hover:text-white transition flex items-center transform hover:translate-x-1">
                  <span className="w-1.5 h-1.5 bg-purple-500 rounded-full mr-2"></span>
                  Contact
                </Link>
              </li>
            </ul>
          </div>

          {/* Customer Service */}
          <div>
            <h4 className="text-lg font-semibold mb-6 relative inline-block">
              Customer Service
              <span className="absolute bottom-0 left-0 w-12 h-0.5 bg-purple-500"></span>
            </h4>
            <ul className="space-y-3">
              <li>
                <Link to="/faq" className="text-gray-400 hover:text-white transition flex items-center transform hover:translate-x-1">
                  <span className="w-1.5 h-1.5 bg-purple-500 rounded-full mr-2"></span>
                  FAQ
                </Link>
              </li>
              <li>
                <Link to="/shipping" className="text-gray-400 hover:text-white transition flex items-center transform hover:translate-x-1">
                  <span className="w-1.5 h-1.5 bg-purple-500 rounded-full mr-2"></span>
                  Shipping Policy
                </Link>
              </li>
              <li>
                <Link to="/returns" className="text-gray-400 hover:text-white transition flex items-center transform hover:translate-x-1">
                  <span className="w-1.5 h-1.5 bg-purple-500 rounded-full mr-2"></span>
                  Returns & Exchanges
                </Link>
              </li>
              <li>
                <Link to="/privacy" className="text-gray-400 hover:text-white transition flex items-center transform hover:translate-x-1">
                  <span className="w-1.5 h-1.5 bg-purple-500 rounded-full mr-2"></span>
                  Privacy Policy
                </Link>
              </li>
              <li>
                <Link to="/terms" className="text-gray-400 hover:text-white transition flex items-center transform hover:translate-x-1">
                  <span className="w-1.5 h-1.5 bg-purple-500 rounded-full mr-2"></span>
                  Terms & Conditions
                </Link>
              </li>
            </ul>
          </div>

          {/* Contact Info */}
          <div>
            <h4 className="text-lg font-semibold mb-6 relative inline-block">
              Contact Us
              <span className="absolute bottom-0 left-0 w-12 h-0.5 bg-purple-500"></span>
            </h4>
            <ul className="space-y-4">
              <li className="flex items-start">
                <FiMapPin className="text-purple-400 mt-1 mr-3 flex-shrink-0" />
                <span className="text-gray-400">
                  123 Fashion Street, Style District<br />
                  New York, NY 10001
                </span>
              </li>
              <li className="flex items-center">
                <FiPhone className="text-purple-400 mr-3 flex-shrink-0" />
                <span className="text-gray-400">+1 (555) 123-4567</span>
              </li>
              <li className="flex items-center">
                <FiMail className="text-purple-400 mr-3 flex-shrink-0" />
                <span className="text-gray-400">support@ayushisboutique.com</span>
              </li>
            </ul>
            
            {/* Newsletter */}
            <div className="mt-6">
              <h5 className="text-md font-semibold mb-3">Stay Updated</h5>
              <form className="flex">
                <input
                  type="email"
                  placeholder="Your email"
                  className="px-4 py-2 bg-gray-800 text-white rounded-l-lg focus:outline-none focus:ring-2 focus:ring-purple-500 w-full text-sm transition-all duration-300"
                />
                <button
                  type="submit"
                  className="bg-gradient-to-r from-purple-600 to-indigo-600 hover:from-purple-700 hover:to-indigo-700 px-4 py-2 rounded-r-lg text-sm font-medium transition-all duration-300 transform hover:scale-105"
                >
                  Join
                </button>
              </form>
            </div>
          </div>
        </div>

        <div className="border-t border-gray-800 mt-12 pt-8 flex flex-col md:flex-row justify-between items-center">
          <p className="text-gray-500 text-sm mb-4 md:mb-0">
            &copy; {currentYear} Ayushi's Boutique. All rights reserved.
          </p>
          <div className="flex space-x-6">
            <span className="text-gray-500 text-sm">Secure Payment</span>
            <div className="flex space-x-2">
              <div className="bg-gray-800 px-3 py-1 rounded text-xs transform hover:scale-105 transition-all duration-300">Visa</div>
              <div className="bg-gray-800 px-3 py-1 rounded text-xs transform hover:scale-105 transition-all duration-300">MasterCard</div>
              <div className="bg-gray-800 px-3 py-1 rounded text-xs transform hover:scale-105 transition-all duration-300">PayPal</div>
            </div>
          </div>
        </div>
      </div>
    </footer>
  );
};

export default Footer;