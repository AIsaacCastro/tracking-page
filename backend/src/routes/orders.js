const express = require('express');
const router = express.Router();
const Order = require('../models/Order');
const { verifyCaptcha } = require('../middleware/captcha');
const cache = require('../utils/cache');

// Get orders by customer ID (with CAPTCHA verification and caching)
router.post('/customer', verifyCaptcha, async (req, res) => {
  try {
    const { customerId } = req.body;

    if (!customerId) {
      return res.status(400).json({
        success: false,
        message: 'Customer ID is required'
      });
    }

    // Check cache first
    const cacheKey = cache.generateKey(customerId);
    const cachedOrders = cache.get(cacheKey);

    if (cachedOrders) {
      console.log(`Cache hit for customer: ${customerId}`);
      return res.json({
        success: true,
        data: cachedOrders,
        cached: true
      });
    }

    console.log(`Cache miss for customer: ${customerId}`);

    // Verify customer exists
    const customerExists = await Order.verifyCustomer(customerId);
    if (!customerExists) {
      return res.status(404).json({
        success: false,
        message: 'No orders found for this customer ID'
      });
    }

    // Get customer orders from database
    const orders = await Order.findByCustomerId(customerId);

    // Store in cache
    cache.set(cacheKey, orders);

    res.json({
      success: true,
      data: orders,
      cached: false
    });
  } catch (error) {
    console.error('Error fetching customer orders:', error);
    res.status(500).json({
      success: false,
      message: 'Internal server error'
    });
  }
});

// Get order items by order ID
router.get('/:orderId/items', async (req, res) => {
  try {
    const { orderId } = req.params;
    const { customerId } = req.query;

    if (!customerId) {
      return res.status(400).json({
        success: false,
        message: 'Customer ID is required'
      });
    }

    // Get order items
    const items = await Order.findOrderItems(orderId, customerId);

    if (items === null) {
      return res.status(404).json({
        success: false,
        message: 'Order not found or access denied'
      });
    }

    // Get order details
    const order = await Order.findById(orderId, customerId);

    res.json({
      success: true,
      data: {
        order,
        items
      }
    });
  } catch (error) {
    console.error('Error fetching order items:', error);
    res.status(500).json({
      success: false,
      message: 'Internal server error'
    });
  }
});

module.exports = router;
