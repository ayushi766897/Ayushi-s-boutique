import React, { createContext, useContext, useState, useEffect } from 'react';
import axios from '../utils/axios';
import { useAuth } from './AuthContext';
import { useToast } from './ToastContext';

const WishlistContext = createContext();

export const useWishlist = () => {
  const context = useContext(WishlistContext);
  if (!context) {
    throw new Error('useWishlist must be used within WishlistProvider');
  }
  return context;
};

export const WishlistProvider = ({ children }) => {
  const [wishlist, setWishlist] = useState([]);
  const [loading, setLoading] = useState(false);
  const { user } = useAuth();
  const { showSuccess, showError } = useToast();

  useEffect(() => {
    if (user) {
      fetchWishlist();
    } else {
      setWishlist([]);
    }
  }, [user]);

  const fetchWishlist = async () => {
    try {
      setLoading(true);
      const { data } = await axios.get('/api/wishlist');
      setWishlist(data.products || []);
    } catch (error) {
      console.error('Error fetching wishlist:', error);
    } finally {
      setLoading(false);
    }
  };

  const addToWishlist = async (productId) => {
    if (!user) {
      showError('Please login to add to wishlist');
      return;
    }

    try {
      const { data } = await axios.post(`/api/wishlist/add/${productId}`);
      setWishlist(data.products || []);
      showSuccess('Added to wishlist!');
    } catch (error) {
      showError(error.response?.data?.message || 'Failed to add to wishlist');
    }
  };

  const removeFromWishlist = async (productId) => {
    try {
      const { data } = await axios.delete(`/api/wishlist/remove/${productId}`);
      setWishlist(data.products || []);
      showSuccess('Removed from wishlist');
    } catch (error) {
      showError(error.response?.data?.message || 'Failed to remove from wishlist');
    }
  };

  const isInWishlist = (productId) => {
    return wishlist.some((item) => item._id === productId);
  };

  const clearWishlist = async () => {
    try {
      await axios.delete('/api/wishlist/clear');
      setWishlist([]);
      showSuccess('Wishlist cleared');
    } catch (error) {
      showError(error.response?.data?.message || 'Failed to clear wishlist');
    }
  };

  return (
    <WishlistContext.Provider
      value={{
        wishlist,
        loading,
        addToWishlist,
        removeFromWishlist,
        isInWishlist,
        clearWishlist,
      }}
    >
      {children}
    </WishlistContext.Provider>
  );
};
