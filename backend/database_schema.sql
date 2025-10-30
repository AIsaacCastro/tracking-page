-- Create database
CREATE DATABASE IF NOT EXISTS order_tracking;
USE order_tracking;

-- Orders table
CREATE TABLE IF NOT EXISTS orders (
  id INT PRIMARY KEY AUTO_INCREMENT,
  customer_id VARCHAR(100) NOT NULL,
  marca VARCHAR(100) NOT NULL,
  status ENUM('pending', 'processing', 'shipped', 'delivered', 'cancelled') DEFAULT 'pending',
  data_expedicao DATE,
  data_entrega DATE,
  created_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP,
  updated_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP ON UPDATE CURRENT_TIMESTAMP,
  INDEX idx_customer_id (customer_id),
  INDEX idx_status (status)
) ENGINE=InnoDB DEFAULT CHARSET=utf8mb4 COLLATE=utf8mb4_unicode_ci;

-- Order items table
CREATE TABLE IF NOT EXISTS order_items (
  id INT PRIMARY KEY AUTO_INCREMENT,
  order_id INT NOT NULL,
  product_name VARCHAR(255) NOT NULL,
  product_code VARCHAR(100),
  quantity INT NOT NULL DEFAULT 1,
  unit_price DECIMAL(10, 2) NOT NULL,
  total_price DECIMAL(10, 2) NOT NULL,
  created_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP,
  FOREIGN KEY (order_id) REFERENCES orders(id) ON DELETE CASCADE,
  INDEX idx_order_id (order_id)
) ENGINE=InnoDB DEFAULT CHARSET=utf8mb4 COLLATE=utf8mb4_unicode_ci;

-- Sample data for testing
INSERT INTO orders (customer_id, marca, status, data_expedicao, data_entrega) VALUES
('CUST001', 'Nike', 'shipped', '2025-01-15', '2025-01-20'),
('CUST001', 'Adidas', 'processing', '2025-01-18', '2025-01-25'),
('CUST001', 'Puma', 'delivered', '2025-01-10', '2025-01-15'),
('CUST002', 'Reebok', 'shipped', '2025-01-16', '2025-01-22'),
('CUST002', 'New Balance', 'pending', '2025-01-20', '2025-01-27');

INSERT INTO order_items (order_id, product_name, product_code, quantity, unit_price, total_price) VALUES
(1, 'Tênis Nike Air Max', 'NK-AM-001', 10, 450.00, 4500.00),
(1, 'Tênis Nike Revolution', 'NK-RV-002', 15, 350.00, 5250.00),
(1, 'Meias Nike Sport', 'NK-SK-003', 50, 25.00, 1250.00),
(2, 'Tênis Adidas Ultraboost', 'AD-UB-001', 8, 550.00, 4400.00),
(2, 'Camisa Adidas Training', 'AD-CT-002', 20, 120.00, 2400.00),
(3, 'Tênis Puma Suede', 'PM-SD-001', 12, 380.00, 4560.00),
(3, 'Jaqueta Puma Sport', 'PM-JK-002', 5, 280.00, 1400.00),
(4, 'Tênis Reebok Classic', 'RB-CL-001', 10, 320.00, 3200.00),
(5, 'Tênis New Balance 574', 'NB-574-001', 15, 420.00, 6300.00);
