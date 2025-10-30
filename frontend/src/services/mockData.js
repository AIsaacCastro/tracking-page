// Mock data for development and design review

export const mockOrders = {
  'CLIENTE123': [
    {
      id: 1001,
      marca: 'Nike',
      status: 'delivered',
      dataExpedicao: '2024-01-15',
      dataEntrega: '2024-01-20'
    },
    {
      id: 1002,
      marca: 'Adidas',
      status: 'shipped',
      dataExpedicao: '2024-01-25',
      dataEntrega: '2024-01-30'
    },
    {
      id: 1003,
      marca: 'Puma',
      status: 'processing',
      dataExpedicao: '2024-02-01',
      dataEntrega: null
    },
    {
      id: 1004,
      marca: 'Reebok',
      status: 'pending',
      dataExpedicao: null,
      dataEntrega: null
    }
  ],
  'CLIENTE456': [
    {
      id: 2001,
      marca: 'New Balance',
      status: 'delivered',
      dataExpedicao: '2024-01-10',
      dataEntrega: '2024-01-15'
    },
    {
      id: 2002,
      marca: 'Under Armour',
      status: 'shipped',
      dataExpedicao: '2024-01-28',
      dataEntrega: '2024-02-02'
    }
  ]
};

export const mockOrderItems = {
  1001: {
    order: {
      id: 1001,
      marca: 'Nike',
      status: 'delivered',
      dataExpedicao: '2024-01-15',
      dataEntrega: '2024-01-20',
      customerId: 'CLIENTE123'
    },
    items: [
      {
        id: 1,
        customerId: 'CLIENTE123',
        orderId: 1001,
        productName: 'Tênis Nike Air Max 90',
        productCode: 'NIK-AM90-001',
        quantity: 50,
        unitPrice: 399.99,
        totalPrice: 19999.50
      },
      {
        id: 2,
        customerId: 'CLIENTE123',
        orderId: 1001,
        productName: 'Tênis Nike Revolution 6',
        productCode: 'NIK-REV6-002',
        quantity: 100,
        unitPrice: 249.99,
        totalPrice: 24999.00
      },
      {
        id: 3,
        customerId: 'CLIENTE123',
        orderId: 1001,
        productName: 'Meia Nike Everyday',
        productCode: 'NIK-SOCK-003',
        quantity: 200,
        unitPrice: 29.99,
        totalPrice: 5998.00
      }
    ]
  },
  1002: {
    order: {
      id: 1002,
      marca: 'Adidas',
      status: 'shipped',
      dataExpedicao: '2024-01-25',
      dataEntrega: '2024-01-30',
      customerId: 'CLIENTE123'
    },
    items: [
      {
        id: 4,
        customerId: 'CLIENTE123',
        orderId: 1002,
        productName: 'Tênis Adidas Ultraboost 22',
        productCode: 'ADI-UB22-001',
        quantity: 75,
        unitPrice: 699.99,
        totalPrice: 52499.25
      },
      {
        id: 5,
        customerId: 'CLIENTE123',
        orderId: 1002,
        productName: 'Camiseta Adidas Essentials',
        productCode: 'ADI-ESS-002',
        quantity: 150,
        unitPrice: 89.99,
        totalPrice: 13498.50
      }
    ]
  },
  1003: {
    order: {
      id: 1003,
      marca: 'Puma',
      status: 'processing',
      dataExpedicao: '2024-02-01',
      dataEntrega: null,
      customerId: 'CLIENTE123'
    },
    items: [
      {
        id: 6,
        customerId: 'CLIENTE123',
        orderId: 1003,
        productName: 'Tênis Puma RS-X',
        productCode: 'PUM-RSX-001',
        quantity: 60,
        unitPrice: 499.99,
        totalPrice: 29999.40
      },
      {
        id: 7,
        customerId: 'CLIENTE123',
        orderId: 1003,
        productName: 'Jaqueta Puma Essentials',
        productCode: 'PUM-JAC-002',
        quantity: 40,
        unitPrice: 299.99,
        totalPrice: 11999.60
      },
      {
        id: 8,
        customerId: 'CLIENTE123',
        orderId: 1003,
        productName: 'Boné Puma Classic',
        productCode: 'PUM-CAP-003',
        quantity: 100,
        unitPrice: 79.99,
        totalPrice: 7999.00
      }
    ]
  },
  1004: {
    order: {
      id: 1004,
      marca: 'Reebok',
      status: 'pending',
      dataExpedicao: null,
      dataEntrega: null,
      customerId: 'CLIENTE123'
    },
    items: [
      {
        id: 9,
        customerId: 'CLIENTE123',
        orderId: 1004,
        productName: 'Tênis Reebok Classic Leather',
        productCode: 'REE-CL-001',
        quantity: 80,
        unitPrice: 349.99,
        totalPrice: 27999.20
      }
    ]
  },
  2001: {
    order: {
      id: 2001,
      marca: 'New Balance',
      status: 'delivered',
      dataExpedicao: '2024-01-10',
      dataEntrega: '2024-01-15',
      customerId: 'CLIENTE456'
    },
    items: [
      {
        id: 10,
        customerId: 'CLIENTE456',
        orderId: 2001,
        productName: 'Tênis New Balance 574',
        productCode: 'NB-574-001',
        quantity: 90,
        unitPrice: 449.99,
        totalPrice: 40499.10
      },
      {
        id: 11,
        customerId: 'CLIENTE456',
        orderId: 2001,
        productName: 'Meia New Balance Performance',
        productCode: 'NB-SOCK-002',
        quantity: 180,
        unitPrice: 39.99,
        totalPrice: 7198.20
      }
    ]
  },
  2002: {
    order: {
      id: 2002,
      marca: 'Under Armour',
      status: 'shipped',
      dataExpedicao: '2024-01-28',
      dataEntrega: '2024-02-02',
      customerId: 'CLIENTE456'
    },
    items: [
      {
        id: 12,
        customerId: 'CLIENTE456',
        orderId: 2002,
        productName: 'Tênis Under Armour HOVR',
        productCode: 'UA-HOVR-001',
        quantity: 65,
        unitPrice: 599.99,
        totalPrice: 38999.35
      }
    ]
  }
};
