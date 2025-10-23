import React, { useState, useEffect } from 'react';
import { useNavigate } from 'react-router-dom';
import { useCart } from '../context/CartContext';
import { useAuth } from '../context/AuthContext';
import { useToast } from '../context/ToastContext';
import axios from '../utils/axios';

const Checkout = () => {
  const navigate = useNavigate();
  const { cart, clearCart } = useCart();
  const { user } = useAuth();
  const { showSuccess, showError } = useToast();
  const [loading, setLoading] = useState(false);
  const [clientSecret, setClientSecret] = useState('');
  const [useCurrentLocation, setUseCurrentLocation] = useState(false);

  const [shippingAddress, setShippingAddress] = useState({
    fullName: user?.name || '',
    address: '',
    city: '',
    state: '',
    pincode: '',
    phone: '',
    country: 'India',
    coordinates: { lat: null, lng: null }
  });

  const [paymentMethod, setPaymentMethod] = useState('COD');

  const subtotal = cart.items?.reduce((acc, item) => {
    const price = item.product?.discount || item.product?.price || 0;
    return acc + price * item.quantity;
  }, 0) || 0;
  const shippingCharges = subtotal > 1000 ? 0 : 50;
  const total = subtotal + shippingCharges;

  // Get current location
  const getCurrentLocation = () => {
    if (navigator.geolocation) {
      navigator.geolocation.getCurrentPosition(
        (position) => {
          const { latitude, longitude } = position.coords;
          setShippingAddress(prev => ({
            ...prev,
            coordinates: { lat: latitude, lng: longitude }
          }));
          showSuccess('Location detected successfully!');
        },
        (error) => {
          console.error('Error getting location:', error);
          showError('Unable to get your location. Please enter manually.');
        }
      );
    } else {
      showError('Geolocation is not supported by this browser.');
    }
  };

  useEffect(() => {
    if (useCurrentLocation) {
      getCurrentLocation();
    }
  }, [useCurrentLocation]);

  const handleInputChange = (e) => {
    const { name, value } = e.target;
    setShippingAddress((prev) => ({ ...prev, [name]: value }));
  };

  const createPaymentIntent = async () => {
    try {
      const { data } = await axios.post('/api/orders-new/create-payment-intent', {
        amount: total,
      });
      return data.clientSecret;
    } catch (error) {
      showError(error.response?.data?.message || 'Failed to create payment intent');
      throw error;
    }
  };

  const handlePlaceOrder = async (e) => {
    e.preventDefault();

    if (!cart.items || cart.items.length === 0) {
      showError('Your cart is empty');
      return;
    }

    if (!user) {
      showError('Please login to place order');
      navigate('/login');
      return;
    }

    // Validate shipping address
    if (!shippingAddress.fullName || !shippingAddress.address || !shippingAddress.city || 
        !shippingAddress.state || !shippingAddress.pincode || !shippingAddress.phone) {
      showError('Please fill all shipping address fields');
      return;
    }

    setLoading(true);

    try {
      // If payment method is Card, create payment intent
      if (paymentMethod === 'Card') {
        const secret = await createPaymentIntent();
        setClientSecret(secret);
        // In a real implementation, you would redirect to a payment page here
        // For now, we'll proceed with the order creation
      }

      const orderData = {
        items: cart.items.map((item) => ({
          product: item.product._id,
          name: item.product.name,
          price: item.product.discount || item.product.price,
          quantity: item.quantity,
          image: item.product.images?.[0],
        })),
        shippingAddress,
        paymentMethod,
        totalAmount: subtotal,
        shippingCharges,
      };

      const { data } = await axios.post('/api/orders-new', orderData);
      
      showSuccess('Order placed successfully!');
      clearCart();
      navigate(`/order/${data._id}`);
    } catch (error) {
      showError(error.response?.data?.message || 'Failed to place order');
    } finally {
      setLoading(false);
    }
  };

  if (!cart.items || cart.items.length === 0) {
    return (
      <div className="container mx-auto px-4 py-12">
        <div className="text-center bg-white rounded-lg shadow-md p-12">
          <div className="text-6xl mb-4">🛒</div>
          <h2 className="text-2xl font-semibold text-gray-700 mb-2">Your cart is empty</h2>
          <p className="text-gray-500 mb-6">Add products to cart before checkout</p>
          <button onClick={() => navigate('/products')} className="btn-primary">
            Continue Shopping
          </button>
        </div>
      </div>
    );
  }

  return (
    <div className="container mx-auto px-4 py-8">
      <h1 className="text-3xl font-bold text-gray-800 mb-8">🛍️ Checkout</h1>

      <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
        {/* Left Side - Forms */}
        <div className="lg:col-span-2 space-y-6">
          {/* Shipping Address */}
          <div className="card">
            <h2 className="text-xl font-semibold text-gray-800 mb-4">📍 Shipping Address</h2>
            <div className="mb-4">
              <label className="flex items-center space-x-2 cursor-pointer">
                <input
                  type="checkbox"
                  checked={useCurrentLocation}
                  onChange={(e) => setUseCurrentLocation(e.target.checked)}
                  className="w-4 h-4 text-purple-600"
                />
                <span className="text-gray-700">Use my current location</span>
              </label>
              {useCurrentLocation && (
                <p className="text-sm text-gray-500 mt-1">
                  We'll try to detect your location to help with delivery
                </p>
              )}
            </div>
            <form className="space-y-4">
              <div>
                <label className="block text-sm font-medium text-gray-700 mb-1">Full Name *</label>
                <input
                  type="text"
                  name="fullName"
                  value={shippingAddress.fullName}
                  onChange={handleInputChange}
                  required
                  className="w-full px-4 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-purple-500 focus:border-transparent"
                />
              </div>

              <div>
                <label className="block text-sm font-medium text-gray-700 mb-1">Address *</label>
                <textarea
                  name="address"
                  value={shippingAddress.address}
                  onChange={handleInputChange}
                  required
                  rows="3"
                  className="w-full px-4 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-purple-500 focus:border-transparent"
                  placeholder="Street address, apartment, suite, etc."
                />
              </div>

              <div className="grid grid-cols-2 gap-4">
                <div>
                  <label className="block text-sm font-medium text-gray-700 mb-1">City *</label>
                  <input
                    type="text"
                    name="city"
                    value={shippingAddress.city}
                    onChange={handleInputChange}
                    required
                    className="w-full px-4 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-purple-500 focus:border-transparent"
                  />
                </div>

                <div>
                  <label className="block text-sm font-medium text-gray-700 mb-1">State *</label>
                  <input
                    type="text"
                    name="state"
                    value={shippingAddress.state}
                    onChange={handleInputChange}
                    required
                    className="w-full px-4 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-purple-500 focus:border-transparent"
                  />
                </div>
              </div>

              <div className="grid grid-cols-2 gap-4">
                <div>
                  <label className="block text-sm font-medium text-gray-700 mb-1">Pincode *</label>
                  <input
                    type="text"
                    name="pincode"
                    value={shippingAddress.pincode}
                    onChange={handleInputChange}
                    required
                    pattern="[0-9]{6}"
                    className="w-full px-4 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-purple-500 focus:border-transparent"
                  />
                </div>

                <div>
                  <label className="block text-sm font-medium text-gray-700 mb-1">Phone *</label>
                  <input
                    type="tel"
                    name="phone"
                    value={shippingAddress.phone}
                    onChange={handleInputChange}
                    required
                    pattern="[0-9]{10}"
                    className="w-full px-4 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-purple-500 focus:border-transparent"
                  />
                </div>
              </div>

              <div>
                <label className="block text-sm font-medium text-gray-700 mb-1">Country</label>
                <input
                  type="text"
                  name="country"
                  value={shippingAddress.country}
                  onChange={handleInputChange}
                  className="w-full px-4 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-purple-500 focus:border-transparent"
                  readOnly
                />
              </div>
            </form>
          </div>

          {/* Payment Method */}
          <div className="card">
            <h2 className="text-xl font-semibold text-gray-800 mb-4">💳 Payment Method</h2>
            <div className="space-y-3">
              {['COD', 'Card', 'UPI', 'Wallet'].map((method) => (
                <label key={method} className="flex items-center space-x-3 cursor-pointer">
                  <input
                    type="radio"
                    name="paymentMethod"
                    value={method}
                    checked={paymentMethod === method}
                    onChange={(e) => setPaymentMethod(e.target.value)}
                    className="w-4 h-4 text-purple-600"
                  />
                  <span className="text-gray-700">
                    {method === 'COD' && '💵 Cash on Delivery'}
                    {method === 'Card' && '💳 Credit/Debit Card'}
                    {method === 'UPI' && '📱 UPI'}
                    {method === 'Wallet' && '👛 Wallet'}
                  </span>
                </label>
              ))}
            </div>
            
            {paymentMethod === 'Card' && (
              <div className="mt-4 p-4 bg-blue-50 rounded-lg border border-blue-200">
                <p className="text-sm text-blue-800">
                  💳 You will be redirected to a secure payment page to complete your card payment.
                </p>
              </div>
            )}
            
            {paymentMethod === 'COD' && (
              <div className="mt-4 p-4 bg-green-50 rounded-lg border border-green-200">
                <p className="text-sm text-green-800">
                  💵 Pay with Cash on Delivery. Please keep exact change ready.
                </p>
              </div>
            )}
          </div>
        </div>

        {/* Right Side - Order Summary */}
        <div className="lg:col-span-1">
          <div className="card sticky top-4">
            <h2 className="text-xl font-semibold text-gray-800 mb-4">📦 Order Summary</h2>

            {/* Cart Items */}
            <div className="space-y-3 mb-4 max-h-60 overflow-y-auto">
              {cart.items?.map((item) => (
                <div key={item._id} className="flex items-center space-x-3 p-2 bg-gray-50 rounded">
                  <img
                    src={item.product?.images?.[0] || 'https://via.placeholder.com/60'}
                    alt={item.product?.name}
                    className="w-16 h-16 object-cover rounded"
                  />
                  <div className="flex-1">
                    <p className="text-sm font-medium text-gray-800 line-clamp-1">{item.product?.name}</p>
                    <p className="text-sm text-gray-500">
                      ₹{item.product?.discount || item.product?.price} × {item.quantity}
                    </p>
                  </div>
                  <p className="font-semibold text-gray-800">
                    ₹{(item.product?.discount || item.product?.price) * item.quantity}
                  </p>
                </div>
              ))}
            </div>

            {/* Price Breakdown */}
            <div className="border-t border-gray-200 pt-4 space-y-2">
              <div className="flex justify-between text-gray-600">
                <span>Subtotal</span>
                <span>₹{subtotal}</span>
              </div>
              <div className="flex justify-between text-gray-600">
                <span>Shipping</span>
                <span>{shippingCharges === 0 ? 'FREE' : `₹${shippingCharges}`}</span>
              </div>
              <div className="flex justify-between text-lg font-bold text-gray-800 pt-2 border-t border-gray-200">
                <span>Total</span>
                <span>₹{total}</span>
              </div>
            </div>

            {/* Place Order Button */}
            <button
              onClick={handlePlaceOrder}
              disabled={loading}
              className="w-full mt-6 btn-primary disabled:bg-gray-400 disabled:cursor-not-allowed"
            >
              {loading ? '⏳ Processing...' : '🎉 Place Order'}
            </button>

            {shippingCharges > 0 && (
              <p className="text-sm text-center text-gray-500 mt-3">
                💡 Add ₹{1000 - subtotal} more for FREE shipping!
              </p>
            )}
            
            <div className="mt-4 text-xs text-gray-500 text-center">
              <p>📍 Delivery to: {shippingAddress.city || 'Not specified'}</p>
              <p className="mt-1">💳 Secure payment guaranteed</p>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};

export default Checkout;