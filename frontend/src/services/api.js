import axios from 'axios';
import { mockOrders, mockOrderItems } from './mockData';

const API_URL = process.env.REACT_APP_API_URL || 'http://localhost:3001/api';
const USE_MOCK_DATA = process.env.REACT_APP_USE_MOCK_DATA === 'true';

const api = axios.create({
  baseURL: API_URL,
  headers: {
    'Content-Type': 'application/json',
  },
});

// Helper function to simulate API delay
const delay = (ms) => new Promise(resolve => setTimeout(resolve, ms));

export const getOrders = async (customerId, captchaToken) => {
  if (USE_MOCK_DATA) {
    await delay(500); // Simulate network delay
    const orders = mockOrders[customerId];
    if (orders && orders.length > 0) {
      return {
        success: true,
        data: orders,
        cached: false
      };
    }
    throw { message: 'Nenhum pedido encontrado para este ID' };
  }

  try {
    const response = await api.get(`/orders/customer/${customerId}`, {
      headers: {
        'X-Captcha-Token': captchaToken,
      },
    });
    return response.data;
  } catch (error) {
    throw error.response?.data || { message: 'Network error' };
  }
};

export const getOrderItems = async (orderId, customerId) => {
  if (USE_MOCK_DATA) {
    await delay(500); // Simulate network delay
    const orderData = mockOrderItems[orderId];
    if (orderData && orderData.order.customerId === customerId) {
      return {
        success: true,
        data: orderData,
        cached: false
      };
    }
    throw { message: 'Pedido não encontrado ou acesso negado' };
  }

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
