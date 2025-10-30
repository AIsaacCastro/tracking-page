import axios from 'axios';

const API_URL = process.env.REACT_APP_API_URL || 'http://localhost:3001/api';

const api = axios.create({
  baseURL: API_URL,
  headers: {
    'Content-Type': 'application/json',
  },
});

export const getOrders = async (customerId, captchaToken) => {
  try {
    const response = await api.post('/orders/customer', {
      customerId,
      captchaToken,
    });
    return response.data;
  } catch (error) {
    throw error.response?.data || { message: 'Network error' };
  }
};

export const getOrderItems = async (orderId, customerId) => {
  try {
    const response = await api.get(`/orders/${orderId}/items`, {
      params: { customerId },
    });
    return response.data;
  } catch (error) {
    throw error.response?.data || { message: 'Network error' };
  }
};

export default api;
