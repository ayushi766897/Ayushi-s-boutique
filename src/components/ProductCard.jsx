import { Link } from 'react-router-dom';
import { FiStar, FiHeart, FiShoppingCart, FiEye } from 'react-icons/fi';
import { useWishlist } from '../context/WishlistContext';
import { useAuth } from '../context/AuthContext';
import { useCart } from '../context/CartContext';
import { useToast } from '../context/ToastContext';

const ProductCard = ({ product }) => {
  const { _id, name, price, discountPrice, images, rating, numReviews } = product;
  const { addToWishlist, removeFromWishlist, isInWishlist } = useWishlist();
  const { isAuthenticated } = useAuth();
  const { addToCart } = useCart();
  const { showSuccess, showError } = useToast();

  const inWishlist = isInWishlist(_id);

  const handleWishlistClick = (e) => {
    e.preventDefault();
    e.stopPropagation();
    if (inWishlist) {
      removeFromWishlist(_id);
      showSuccess('Removed from wishlist!');
    } else {
      addToWishlist(_id);
      showSuccess('Added to wishlist!');
    }
  };

  const handleAddToCart = async (e) => {
    e.preventDefault();
    e.stopPropagation();
    try {
      await addToCart(_id);
      showSuccess('Added to cart!');
    } catch (error) {
      showError('Failed to add to cart');
    }
  };

  const handleQuickView = (e) => {
    e.preventDefault();
    e.stopPropagation();
    // Quick view functionality can be implemented here
    console.log('Quick view for product:', _id);
  };

  // Generate a placeholder image based on product name
  const getPlaceholderImage = () => {
    const colors = ['6366f1', '8b5cf6', 'a855f7', '7c3aed', '6d28d9'];
    const randomColor = colors[Math.floor(Math.random() * colors.length)];
    return `https://placehold.co/400x400/${randomColor}/white?text=${encodeURIComponent(name.substring(0, 20))}`;
  };

  // Calculate discount percentage
  const discountPercentage = discountPrice 
    ? Math.round(((price - discountPrice) / price) * 100)
    : 0;

  return (
    <div className="group relative">
      <Link to={`/product/${_id}`} className="card overflow-hidden hover:shadow-2xl transition-all duration-500 hover-lift h-full flex flex-col transform hover:-translate-y-2">
        {/* Product Image */}
        <div className="relative overflow-hidden h-64 bg-gradient-to-br from-gray-50 to-gray-100 rounded-lg">
          <img
            src={images?.[0] || getPlaceholderImage()}
            alt={name}
            className="w-full h-full object-cover group-hover:scale-110 transition-transform duration-700 product-card-image"
            onError={(e) => {
              e.target.src = getPlaceholderImage();
            }}
          />
          
          {/* Badges */}
          <div className="absolute top-3 left-3 flex flex-col gap-2">
            {discountPercentage > 0 && (
              <div className="bg-gradient-to-r from-red-500 to-orange-500 text-white px-3 py-1 rounded-full text-xs font-bold shadow-lg transform hover:scale-110 transition-transform">
                {discountPercentage}% OFF
              </div>
            )}
            {rating >= 4.5 && (
              <div className="bg-gradient-to-r from-green-500 to-emerald-500 text-white px-3 py-1 rounded-full text-xs font-bold shadow-lg transform hover:scale-110 transition-transform">
                Top Rated
              </div>
            )}
          </div>
          
          {/* Wishlist Button */}
          {isAuthenticated && (
            <button
              onClick={handleWishlistClick}
              className={`absolute top-3 right-3 p-2 rounded-full transition-all duration-300 transform hover:scale-110 ${
                inWishlist
                  ? 'bg-gradient-to-r from-red-500 to-pink-500 text-white shadow-lg'
                  : 'bg-white text-gray-600 hover:bg-gradient-to-r hover:from-red-50 hover:to-pink-50 hover:text-red-500 shadow-md'
              }`}
              title={inWishlist ? 'Remove from wishlist' : 'Add to wishlist'}
            >
              <FiHeart size={18} fill={inWishlist ? 'currentColor' : 'none'} />
            </button>
          )}
          
          {/* Quick Actions */}
          <div className="absolute bottom-0 left-0 right-0 bg-gradient-to-t from-black/80 to-transparent p-4 opacity-0 group-hover:opacity-100 transition-all duration-500 transform translate-y-2 group-hover:translate-y-0">
            <div className="flex justify-center gap-3">
              <button
                onClick={handleQuickView}
                className="bg-white text-gray-800 p-3 rounded-full hover:bg-gray-100 transition-all duration-300 shadow-lg transform hover:scale-110 hover:shadow-xl"
                title="Quick View"
              >
                <FiEye size={20} />
              </button>
              <button
                onClick={handleAddToCart}
                className="bg-gradient-to-r from-purple-600 to-indigo-600 text-white p-3 rounded-full hover:from-purple-700 hover:to-indigo-700 transition-all duration-300 shadow-lg transform hover:scale-110 hover:shadow-xl flex items-center"
                title="Add to Cart"
              >
                <FiShoppingCart size={20} />
              </button>
            </div>
          </div>
        </div>
        
        {/* Product Info */}
        <div className="p-5 flex-grow flex flex-col bg-white">
          <h3 className="text-lg font-semibold text-gray-800 mb-2 line-clamp-2 group-hover:text-purple-600 transition-colors duration-300">
            {name}
          </h3>
          
          {/* Rating */}
          <div className="flex items-center mb-3">
            <div className="flex items-center text-yellow-500">
              {[...Array(5)].map((_, i) => (
                <FiStar 
                  key={i} 
                  fill={i < Math.floor(rating || 0) ? "currentColor" : "none"} 
                  className="mr-1"
                />
              ))}
              <span className="ml-2 text-sm text-gray-600">
                {rating?.toFixed(1) || 0} ({numReviews || 0})
              </span>
            </div>
          </div>

          {/* Price */}
          <div className="flex items-center gap-3 mt-auto pt-2">
            <span className="text-2xl font-bold bg-gradient-to-r from-purple-600 to-indigo-600 bg-clip-text text-transparent">
              ₹{discountPrice || price}
            </span>
            {discountPrice && (
              <span className="text-sm text-gray-500 line-through">
                ₹{price}
              </span>
            )}
          </div>

          {/* Add to Cart Button - Always visible on cards */}
          <button
            onClick={handleAddToCart}
            className="mt-4 w-full bg-gradient-to-r from-purple-600 to-indigo-600 text-white px-4 py-3 rounded-lg hover:from-purple-700 hover:to-indigo-700 transition-all duration-300 font-medium flex items-center justify-center gap-2 shadow-md hover:shadow-lg transform hover:-translate-y-0.5 group-hover:shadow-lg"
          >
            <FiShoppingCart size={18} />
            Add to Cart
          </button>
        </div>
      </Link>
    </div>
  );
};

export default ProductCard;