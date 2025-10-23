import React from 'react';
import { Link } from 'react-router-dom';
import { useWishlist } from '../context/WishlistContext';
import { useCart } from '../context/CartContext';

const Wishlist = () => {
  const { wishlist, removeFromWishlist, loading } = useWishlist();
  const { addToCart } = useCart();

  const handleMoveToCart = (product) => {
    addToCart(product);
    removeFromWishlist(product._id);
  };

  if (loading) {
    return (
      <div className="container mx-auto px-4 py-12">
        <div className="flex justify-center items-center h-64">
          <div className="animate-spin rounded-full h-16 w-16 border-t-4 border-purple-600"></div>
        </div>
      </div>
    );
  }

  if (wishlist.length === 0) {
    return (
      <div className="container mx-auto px-4 py-12">
        <div className="text-center">
          <h1 className="text-3xl font-bold text-gray-800 mb-4">❤️ My Wishlist</h1>
          <div className="bg-white rounded-lg shadow-md p-12">
            <div className="text-6xl mb-4">💝</div>
            <h2 className="text-xl font-semibold text-gray-700 mb-2">Your wishlist is empty</h2>
            <p className="text-gray-500 mb-6">Add products you love to your wishlist!</p>
            <Link to="/products" className="btn-primary inline-block">
              Start Shopping
            </Link>
          </div>
        </div>
      </div>
    );
  }

  return (
    <div className="container mx-auto px-4 py-8">
      <h1 className="text-3xl font-bold text-gray-800 mb-6">❤️ My Wishlist ({wishlist.length})</h1>

      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-6">
        {wishlist.map((product) => (
          <div key={product._id} className="card group relative">
            {/* Remove Button */}
            <button
              onClick={() => removeFromWishlist(product._id)}
              className="absolute top-2 right-2 bg-red-500 text-white rounded-full w-8 h-8 flex items-center justify-center hover:bg-red-600 transition-colors z-10"
              title="Remove from wishlist"
            >
              ×
            </button>

            {/* Product Image */}
            <Link to={`/product/${product._id}`}>
              <div className="relative overflow-hidden rounded-lg mb-4">
                <img
                  src={product.images?.[0] || 'https://via.placeholder.com/400'}
                  alt={product.name}
                  className="w-full h-64 object-cover group-hover:scale-110 transition-transform duration-300"
                />
                {product.discount && (
                  <span className="absolute top-2 left-2 bg-red-500 text-white px-3 py-1 rounded-full text-sm font-semibold">
                    -{Math.round(((product.price - product.discount) / product.price) * 100)}% OFF
                  </span>
                )}
              </div>
            </Link>

            {/* Product Info */}
            <div className="space-y-2">
              <Link to={`/product/${product._id}`}>
                <h3 className="font-semibold text-gray-800 hover:text-purple-600 transition-colors line-clamp-2">
                  {product.name}
                </h3>
              </Link>

              {product.brand && (
                <p className="text-sm text-gray-500">{product.brand}</p>
              )}

              <div className="flex items-center space-x-2">
                {product.discount ? (
                  <>
                    <span className="text-xl font-bold text-purple-600">₹{product.discount}</span>
                    <span className="text-sm text-gray-500 line-through">₹{product.price}</span>
                  </>
                ) : (
                  <span className="text-xl font-bold text-purple-600">₹{product.price}</span>
                )}
              </div>

              {product.stock > 0 ? (
                <button
                  onClick={() => handleMoveToCart(product)}
                  className="w-full bg-purple-600 text-white px-4 py-2 rounded-lg hover:bg-purple-700 transition-colors font-medium"
                >
                  🛒 Move to Cart
                </button>
              ) : (
                <button disabled className="w-full bg-gray-300 text-gray-500 px-4 py-2 rounded-lg cursor-not-allowed">
                  Out of Stock
                </button>
              )}
            </div>
          </div>
        ))}
      </div>
    </div>
  );
};

export default Wishlist;
