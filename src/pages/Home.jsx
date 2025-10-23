import { useState, useEffect } from 'react';
import { Link } from 'react-router-dom';
import ProductCard from '../components/ProductCard';
import Skeleton from '../components/Skeleton';
import Testimonials from '../components/Testimonials';
import Brands from '../components/Brands';
import { getFeaturedProducts } from '../api/api';
import { FiArrowRight, FiShoppingBag, FiTruck, FiStar, FiTag, FiAward, FiRefreshCw, FiShield } from 'react-icons/fi';

const Home = () => {
  const [featuredProducts, setFeaturedProducts] = useState([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    const loadFeaturedProducts = async () => {
      try {
        const data = await getFeaturedProducts();
        setFeaturedProducts(data);
      } catch (error) {
        console.error('Error loading featured products:', error);
      } finally {
        setLoading(false);
      }
    };
    loadFeaturedProducts();
  }, []);

  return (
    <div>
      {/* Enhanced Hero Section */}
      <section className="relative overflow-hidden bg-gradient-to-br from-purple-900 via-purple-800 to-indigo-900 text-white">
        {/* Animated background elements */}
        <div className="absolute inset-0 z-0">
          <div className="absolute top-20 left-10 w-72 h-72 bg-purple-500 rounded-full blur-3xl opacity-20 animate-pulse"></div>
          <div className="absolute top-40 right-10 w-72 h-72 bg-indigo-500 rounded-full blur-3xl opacity-20 animate-pulse animation-delay-2000"></div>
          <div className="absolute bottom-20 left-1/2 w-72 h-72 bg-pink-500 rounded-full blur-3xl opacity-20 animate-pulse animation-delay-4000"></div>
        </div>
        
        {/* Floating elements */}
        <div className="absolute inset-0 z-0">
          <div className="absolute top-1/4 left-1/4 w-4 h-4 bg-white rounded-full opacity-30 animate-bounce animation-delay-1000"></div>
          <div className="absolute top-3/4 right-1/4 w-6 h-6 bg-white rounded-full opacity-20 animate-bounce animation-delay-3000"></div>
          <div className="absolute top-1/2 left-3/4 w-3 h-3 bg-white rounded-full opacity-40 animate-bounce animation-delay-5000"></div>
        </div>
        
        <div className="relative z-10 max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-24 md:py-32">
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 items-center">
            <div className="text-center lg:text-left fade-in">
              <div className="inline-block px-4 py-1 bg-white/10 backdrop-blur-sm rounded-full mb-6 border border-white/20 animate-pulse">
                <span className="text-sm font-medium">✨ New Collection Available</span>
              </div>
              <h1 className="text-4xl md:text-5xl lg:text-6xl font-display font-bold mb-6 leading-tight animate-fade-in-up">
                Discover Your Perfect <span className="text-transparent bg-clip-text bg-gradient-to-r from-pink-400 to-purple-300">Style</span>
              </h1>
              <p className="text-xl md:text-2xl mb-4 text-purple-100 max-w-2xl animate-fade-in-up animation-delay-200">
                Premium fashion for the modern individual. Quality, comfort, and style in every piece.
              </p>
              <p className="text-lg md:text-xl mb-8 text-purple-200 animate-fade-in-up animation-delay-400">
                Women's Fashion • Men's Style • Kids Collection • Sports & More
              </p>
              <div className="flex flex-col sm:flex-row gap-4 justify-center lg:justify-start animate-fade-in-up animation-delay-600">
                <Link to="/products" className="btn-primary inline-flex items-center text-lg px-8 py-4 rounded-xl shadow-lg hover:shadow-xl transform hover:-translate-y-1 transition-all duration-300 group">
                  Shop Now
                  <FiArrowRight className="ml-2 group-hover:translate-x-1 transition-transform" />
                </Link>
                <Link to="/products" className="btn-secondary inline-flex items-center text-lg px-8 py-4 rounded-xl bg-white/10 backdrop-blur-sm border border-white/20 text-white hover:bg-white/20 transition-all duration-300">
                  <FiShoppingBag className="mr-2" />
                  View Collection
                </Link>
              </div>
            </div>
            
            {/* Hero Image/Visual */}
            <div className="relative slide-in-right">
              <div className="relative rounded-2xl overflow-hidden shadow-2xl border border-white/10 backdrop-blur-sm transform rotate-3 hover:rotate-0 transition-transform duration-500">
                <div className="bg-gradient-to-br from-purple-600/20 to-indigo-600/20 p-8 rounded-2xl">
                  <div className="grid grid-cols-2 gap-4">
                    <div className="bg-white/10 backdrop-blur-sm rounded-xl p-4 border border-white/10 transform rotate-3 hover:rotate-0 transition-transform duration-300 shadow-lg">
                      <div className="bg-gray-200 border-2 border-dashed rounded-xl w-16 h-16 mx-auto mb-3" />
                      <h3 className="font-semibold text-center">Women's Fashion</h3>
                    </div>
                    <div className="bg-white/10 backdrop-blur-sm rounded-xl p-4 border border-white/10 transform -rotate-2 hover:rotate-0 transition-transform duration-300 mt-8 shadow-lg">
                      <div className="bg-gray-200 border-2 border-dashed rounded-xl w-16 h-16 mx-auto mb-3" />
                      <h3 className="font-semibold text-center">Men's Style</h3>
                    </div>
                    <div className="bg-white/10 backdrop-blur-sm rounded-xl p-4 border border-white/10 transform rotate-2 hover:rotate-0 transition-transform duration-300 shadow-lg">
                      <div className="bg-gray-200 border-2 border-dashed rounded-xl w-16 h-16 mx-auto mb-3" />
                      <h3 className="font-semibold text-center">Kids Wear</h3>
                    </div>
                    <div className="bg-white/10 backdrop-blur-sm rounded-xl p-4 border border-white/10 transform -rotate-3 hover:rotate-0 transition-transform duration-300 -mt-4 shadow-lg">
                      <div className="bg-gray-200 border-2 border-dashed rounded-xl w-16 h-16 mx-auto mb-3" />
                      <h3 className="font-semibold text-center">Accessories</h3>
                    </div>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>
        
        {/* Stats Bar */}
        <div className="relative z-10 bg-white/5 backdrop-blur-sm border-t border-white/10">
          <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-6">
            <div className="grid grid-cols-2 md:grid-cols-4 gap-6 text-center">
              <div className="flex flex-col items-center animate-fade-in-up">
                <FiStar className="text-yellow-400 text-2xl mb-2" />
                <span className="text-2xl font-bold">4.9/5</span>
                <span className="text-purple-200 text-sm">Customer Rating</span>
              </div>
              <div className="flex flex-col items-center animate-fade-in-up animation-delay-200">
                <FiTruck className="text-green-400 text-2xl mb-2" />
                <span className="text-2xl font-bold">Free</span>
                <span className="text-purple-200 text-sm">Shipping Over $50</span>
              </div>
              <div className="flex flex-col items-center animate-fade-in-up animation-delay-400">
                <div className="text-2xl font-bold">10K+</div>
                <span className="text-purple-200 text-sm">Happy Customers</span>
              </div>
              <div className="flex flex-col items-center animate-fade-in-up animation-delay-600">
                <div className="text-2xl font-bold">100%</div>
                <span className="text-purple-200 text-sm">Authentic Products</span>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Featured Products */}
      <section className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-16">
        <div className="text-center mb-12">
          <h2 className="text-4xl font-display font-bold text-gray-900 mb-4 animate-fade-in-up">
            Featured Collections
          </h2>
          <p className="text-gray-600 text-lg animate-fade-in-up animation-delay-200">
            Handpicked products from our exclusive collection
          </p>
        </div>

        {loading ? (
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
            {[...Array(4)].map((_, index) => (
              <Skeleton key={index} type="product" />
            ))}
          </div>
        ) : (
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
            {featuredProducts.map((product) => (
              <ProductCard key={product._id} product={product} />
            ))}
          </div>
        )}
      </section>

      {/* Categories Preview */}
      <section className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-16 bg-gradient-to-br from-gray-50 to-gray-100">
        <div className="text-center mb-12">
          <h2 className="text-4xl font-display font-bold text-gray-900 mb-4 animate-fade-in-up">
            Shop by Category
          </h2>
          <p className="text-gray-600 text-lg animate-fade-in-up animation-delay-200">
            Explore our wide range of fashion categories
          </p>
        </div>

        <div className="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-6 gap-6">
          {[
            { name: 'Women', icon: '👗', color: 'from-pink-500 to-rose-500' },
            { name: 'Men', icon: '👔', color: 'from-blue-500 to-indigo-500' },
            { name: 'Kids', icon: '👶', color: 'from-green-500 to-emerald-500' },
            { name: 'Sports', icon: '⚽', color: 'from-orange-500 to-amber-500' },
            { name: 'Accessories', icon: '👜', color: 'from-purple-500 to-fuchsia-500' },
            { name: 'Sale', icon: '🔥', color: 'from-red-500 to-orange-500' }
          ].map((category, index) => (
            <div 
              key={index} 
              className="card text-center hover:shadow-xl transition-all duration-500 transform hover:-translate-y-2 group animate-fade-in-up"
              style={{ animationDelay: `${index * 100}ms` }}
            >
              <div className={`bg-gradient-to-br ${category.color} rounded-xl w-16 h-16 mx-auto mb-4 flex items-center justify-center text-white text-2xl transform group-hover:scale-110 transition-transform duration-300`}>
                {category.icon}
              </div>
              <h3 className="font-semibold text-gray-800 group-hover:text-purple-600 transition-colors duration-300">{category.name}</h3>
              <p className="text-sm text-gray-500 mt-1">Collection</p>
            </div>
          ))}
        </div>
      </section>

      {/* Features Section */}
      <section className="py-16">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
            <div className="text-center p-6 rounded-xl bg-gradient-to-br from-purple-50 to-indigo-50 hover:shadow-lg transition-shadow animate-fade-in-up">
              <div className="bg-purple-100 text-purple-600 w-16 h-16 rounded-full flex items-center justify-center mx-auto mb-4">
                <FiAward className="w-8 h-8" />
              </div>
              <h3 className="text-xl font-semibold mb-2">Premium Quality</h3>
              <p className="text-gray-600">
                We ensure all products meet our high quality standards with premium materials
              </p>
            </div>

            <div className="text-center p-6 rounded-xl bg-gradient-to-br from-blue-50 to-cyan-50 hover:shadow-lg transition-shadow animate-fade-in-up animation-delay-200">
              <div className="bg-blue-100 text-blue-600 w-16 h-16 rounded-full flex items-center justify-center mx-auto mb-4">
                <FiTruck className="w-8 h-8" />
              </div>
              <h3 className="text-xl font-semibold mb-2">Fast Shipping</h3>
              <p className="text-gray-600">
                Get your orders delivered quickly and safely with our reliable shipping partners
              </p>
            </div>

            <div className="text-center p-6 rounded-xl bg-gradient-to-br from-green-50 to-emerald-50 hover:shadow-lg transition-shadow animate-fade-in-up animation-delay-400">
              <div className="bg-green-100 text-green-600 w-16 h-16 rounded-full flex items-center justify-center mx-auto mb-4">
                <FiTag className="w-8 h-8" />
              </div>
              <h3 className="text-xl font-semibold mb-2">Best Prices</h3>
              <p className="text-gray-600">
                Competitive prices and amazing deals every day with our price match guarantee
              </p>
            </div>
          </div>
        </div>
      </section>

      {/* Additional Features */}
      <section className="py-16 bg-gradient-to-br from-gray-50 to-neutral-50">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-12">
            <h2 className="text-3xl md:text-4xl font-display font-bold text-gray-900 mb-4 animate-fade-in-up">
              Why Choose Ayushi's Boutique?
            </h2>
            <p className="text-gray-600 text-lg max-w-2xl mx-auto animate-fade-in-up animation-delay-200">
              We're committed to providing you with the best shopping experience
            </p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
            <div className="card text-center hover:shadow-lg transition-shadow animate-fade-in-up">
              <div className="bg-primary-100 text-primary-600 w-16 h-16 rounded-full flex items-center justify-center mx-auto mb-4">
                <FiRefreshCw className="w-8 h-8" />
              </div>
              <h3 className="text-lg font-semibold mb-2">Easy Returns</h3>
              <p className="text-gray-600 text-sm">
                30-day hassle-free return policy
              </p>
            </div>

            <div className="card text-center hover:shadow-lg transition-shadow animate-fade-in-up animation-delay-200">
              <div className="bg-secondary-100 text-secondary-600 w-16 h-16 rounded-full flex items-center justify-center mx-auto mb-4">
                <FiShield className="w-8 h-8" />
              </div>
              <h3 className="text-lg font-semibold mb-2">Secure Payment</h3>
              <p className="text-gray-600 text-sm">
                Your payment information is safe with us
              </p>
            </div>

            <div className="card text-center hover:shadow-lg transition-shadow animate-fade-in-up animation-delay-400">
              <div className="bg-accent-100 text-accent-600 w-16 h-16 rounded-full flex items-center justify-center mx-auto mb-4">
                <FiTruck className="w-8 h-8" />
              </div>
              <h3 className="text-lg font-semibold mb-2">Fast Delivery</h3>
              <p className="text-gray-600 text-sm">
                Express shipping available on all orders
              </p>
            </div>

            <div className="card text-center hover:shadow-lg transition-shadow animate-fade-in-up animation-delay-600">
              <div className="bg-green-100 text-green-600 w-16 h-16 rounded-full flex items-center justify-center mx-auto mb-4">
                <FiStar className="w-8 h-8" />
              </div>
              <h3 className="text-lg font-semibold mb-2">Quality Guarantee</h3>
              <p className="text-gray-600 text-sm">
                We stand behind the quality of our products
              </p>
            </div>
          </div>
        </div>
      </section>

      {/* Brands Section */}
      <Brands />

      {/* Testimonials */}
      <Testimonials />

      {/* CTA Section */}
      <section className="py-16 bg-gradient-to-r from-purple-600 to-indigo-700 text-white">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
          <h2 className="text-3xl md:text-4xl font-display font-bold mb-4 animate-fade-in-up">
            Ready to Upgrade Your Style?
          </h2>
          <p className="text-xl mb-8 text-purple-100 max-w-2xl mx-auto animate-fade-in-up animation-delay-200">
            Join thousands of satisfied customers who have transformed their wardrobe with our collections
          </p>
          <div className="flex flex-col sm:flex-row gap-4 justify-center animate-fade-in-up animation-delay-400">
            <Link to="/products" className="btn-primary inline-flex items-center text-lg px-8 py-4 rounded-xl">
              Shop Collection
              <FiArrowRight className="ml-2" />
            </Link>
            <Link to="/register" className="btn-secondary inline-flex items-center text-lg px-8 py-4 rounded-xl bg-white/10 backdrop-blur-sm border border-white/20 text-white hover:bg-white/20">
              Create Account
            </Link>
          </div>
        </div>
      </section>
    </div>
  );
};

export default Home;