import axios from 'axios';

const API_URL = '/api';

// Products
export const getProducts = async (params = {}) => {
  const { data } = await axios.get(`${API_URL}/products`, { params });
  return data;
};

export const getProductById = async (id) => {
  const { data } = await axios.get(`${API_URL}/products/${id}`);
  return data;
};

export const getFeaturedProducts = async () => {
  const { data } = await axios.get(`${API_URL}/products/featured`);
  return data;
};

export const getBrands = async () => {
  const { data } = await axios.get(`${API_URL}/products/brands`);
  return data;
};

export const createProductReview = async (productId, review) => {
  const { data } = await axios.post(
    `${API_URL}/products/${productId}/reviews`,
    review
  );
  return data;
};

// Categories
export const getCategories = async () => {
  const { data } = await axios.get(`${API_URL}/categories`);
  return data;
};

// Orders
export const createOrder = async (orderData) => {
  const { data } = await axios.post(`${API_URL}/orders`, orderData);
  return data;
};

export const getMyOrders = async () => {
  const { data } = await axios.get(`${API_URL}/orders/myorders`);
  return data;
};

export const getOrderById = async (id) => {
  const { data } = await axios.get(`${API_URL}/orders/${id}`);
  return data;
};

export const updateOrderToPaid = async (id, paymentResult) => {
  const { data } = await axios.put(`${API_URL}/orders/${id}/pay`, paymentResult);
  return data;
};

// User
export const updateUserProfile = async (userData) => {
  const { data } = await axios.put(`${API_URL}/auth/profile`, userData);
  return data;
};