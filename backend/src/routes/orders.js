const express = require('express');
const router = express.Router();
const Order = require('../models/Order');
const { verifyCaptcha } = require('../middleware/captcha');
const cache = require('../utils/cache');

/**
 * Check if request should bypass cache based on Cache-Control header
 */
const shouldSkipCache = (req) => {
  const cacheControl = req.get('Cache-Control');
  return cacheControl && cacheControl.toLowerCase().includes('no-cache');
};

/**
 * Attempt to retrieve data from cache
 * Returns { hit: boolean, data: any }
 */
const tryGetFromCache = (req, cacheKey, logContext) => {
  if (shouldSkipCache(req)) {
    console.log(`Cache skipped (no-cache header) for ${logContext}`);
    return { hit: false, data: null };
  }

  const cachedData = cache.get(cacheKey);
  if (cachedData) {
    console.log(`Cache hit for ${logContext}`);
    return { hit: true, data: cachedData };
  }

  console.log(`Cache miss for ${logContext}`);
  return { hit: false, data: null };
};

// Get orders by customer ID (with CAPTCHA verification and caching)
router.get('/customer/:customerId', verifyCaptcha, async (req, res) => {
  try {
    const { customerId } = req.params;

    // Check cache first
    const cacheKey = cache.generateKey(customerId);
    const cacheResult = tryGetFromCache(req, cacheKey, `customer: ${customerId}`);

    if (cacheResult.hit) {
      return res.json({
        success: true,
        data: cacheResult.data,
        cached: true
      });
    }

    // Get customer orders from database
    const orders = await Order.findByCustomerId(customerId);

    // Return 204 if no orders found
    if (!orders || orders.length === 0) {
      return res.status(204).send();
    }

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

// Get order items by order ID (with caching)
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

    // Check cache first
    const cacheKey = cache.generateKey(`${customerId}:${orderId}:items`);
    const cacheResult = tryGetFromCache(req, cacheKey, `order items: ${orderId}, customer: ${customerId}`);

    if (cacheResult.hit) {
      return res.json({
        success: true,
        data: cacheResult.data,
        cached: true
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

    const responseData = {
      order,
      items
    };

    // Store in cache
    cache.set(cacheKey, responseData);

    res.json({
      success: true,
      data: responseData,
      cached: false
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
