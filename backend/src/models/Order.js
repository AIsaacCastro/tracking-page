const pool = require('../config/database');

class Order {
  // Get all active orders for a customer
  static async findByCustomerId(customerId) {
    try {
      const [rows] = await pool.query(
        `SELECT
          id,
          marca,
          status,
          data_expedicao as dataExpedicao,
          data_entrega as dataEntrega
        FROM orders
        WHERE customer_id = ? AND status != 'cancelled'
        ORDER BY data_expedicao DESC`,
        [customerId]
      );
      return rows;
    } catch (error) {
      console.error('Error fetching orders:', error);
      throw error;
    }
  }

  // Get order details by order ID
  static async findById(orderId, customerId) {
    try {
      const [rows] = await pool.query(
        `SELECT
          id,
          marca,
          status,
          data_expedicao as dataExpedicao,
          data_entrega as dataEntrega,
          customer_id as customerId
        FROM orders
        WHERE id = ? AND customer_id = ?`,
        [orderId, customerId]
      );
      return rows[0] || null;
    } catch (error) {
      console.error('Error fetching order:', error);
      throw error;
    }
  }

  // Get order items by order ID
  static async findOrderItems(orderId, customerId) {
    try {
      // First verify the order belongs to the customer
      const order = await this.findById(orderId, customerId);
      if (!order) {
        return null;
      }

      const [rows] = await pool.query(
        `SELECT
          id,
          order_id as orderId,
          product_name as productName,
          product_code as productCode,
          quantity,
          unit_price as unitPrice,
          total_price as totalPrice
        FROM order_items
        WHERE order_id = ?
        ORDER BY id`,
        [orderId]
      );
      return rows;
    } catch (error) {
      console.error('Error fetching order items:', error);
      throw error;
    }
  }

  // Verify if customer ID exists
  static async verifyCustomer(customerId) {
    try {
      const [rows] = await pool.query(
        `SELECT COUNT(*) as count FROM orders WHERE customer_id = ?`,
        [customerId]
      );
      return rows[0].count > 0;
    } catch (error) {
      console.error('Error verifying customer:', error);
      throw error;
    }
  }
}

module.exports = Order;
