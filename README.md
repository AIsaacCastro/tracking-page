# B2B Order Tracking System

A complete order tracking application for B2B sales with customer authentication via CAPTCHA, order listing, and detailed order views.

## 🚀 Quick Start for Development

Want to quickly test the application with mock data? See **[DEV_SETUP.md](./DEV_SETUP.md)** for a 5-minute setup guide.

**TL;DR:**
```bash
# Windows
start-dev.bat

# Mac/Linux
./start-dev.sh
```

Then visit `http://localhost:3000` and use customer ID: `CLIENTE123`

## Features

- **Customer Authentication**: Secure login with Google reCAPTCHA v2
- **Order Listing**: Grid view showing all active orders with key information
- **Order Details**: Detailed view of order items with pricing
- **Responsive Design**: Works on desktop and mobile devices
- **Status Tracking**: Real-time order status updates
- **Portuguese Interface**: Complete UI in Brazilian Portuguese

## Tech Stack

### Backend
- Node.js with Express
- MySQL database
- Google reCAPTCHA verification
- In-memory caching with 2-hour TTL
- RESTful API architecture

### Frontend
- React 18
- React Router v6 for navigation
- Google reCAPTCHA v2 integration
- Axios for API calls
- CSS3 with modern styling

## Project Structure

```
tracking-page/
├── backend/
│   ├── src/
│   │   ├── config/
│   │   │   └── database.js          # Database connection
│   │   ├── middleware/
│   │   │   └── captcha.js           # CAPTCHA verification middleware
│   │   ├── models/
│   │   │   └── Order.js             # Order data model
│   │   ├── routes/
│   │   │   └── orders.js            # Order API routes
│   │   ├── utils/
│   │   │   └── cache.js             # In-memory cache utility
│   │   └── server.js                # Express server
│   ├── database_schema.sql          # Database schema with sample data
│   ├── package.json
│   └── .env.example
│
└── frontend/
    ├── public/
    │   └── index.html
    ├── src/
    │   ├── pages/
    │   │   ├── Login.js             # Login page with CAPTCHA
    │   │   ├── Login.css
    │   │   ├── Orders.js            # Orders list page
    │   │   ├── Orders.css
    │   │   ├── OrderDetails.js      # Order details page
    │   │   └── OrderDetails.css
    │   ├── services/
    │   │   ├── api.js               # API service
    │   │   └── mockData.js          # Mock data for design review
    │   ├── App.js
    │   ├── App.css
    │   ├── index.js
    │   └── index.css
    ├── package.json
    └── .env.example
```

## Setup Instructions

You can run this application using either **Docker** (recommended) or **manual setup**.

### Option 1: Docker Setup (Recommended)

#### Prerequisites

- Docker and Docker Compose
- Google reCAPTCHA keys (get them from https://www.google.com/recaptcha/admin)

#### Steps

1. Clone the repository and navigate to the project directory

2. Create `.env` file from the example:
```bash
cp .env.docker .env
```

3. Configure the `.env` file with your values:
```env
# Node Environment
NODE_ENV=production

# Database Configuration
DB_USER=root
DB_PASSWORD=secure_password_here
DB_NAME=order_tracking

# Google reCAPTCHA
RECAPTCHA_SECRET_KEY=your_recaptcha_secret_key_here

# Frontend Configuration
REACT_APP_API_URL=http://localhost:3001/api
REACT_APP_RECAPTCHA_SITE_KEY=your_recaptcha_site_key_here
```

4. Start all services with Docker Compose:
```bash
docker-compose up -d
```

This will start:
- MySQL database on port 3306 (with persistent volume)
- Backend API on port 3001
- Frontend on port 80

5. Access the application at `http://localhost`

6. Stop the services:
```bash
docker-compose down
```

7. To stop and remove volumes (including database data):
```bash
docker-compose down -v
```

#### Docker Features

- **Persistent Database**: MySQL data is stored in a named volume (`mysql_data`) that persists across container restarts
- **Auto-initialization**: Database schema and sample data are automatically loaded on first startup
- **Health Checks**: Backend waits for database to be healthy before starting
- **Isolated Network**: All services communicate on a private Docker network
- **Production Ready**: Frontend is served via Nginx with optimized static file serving

---

### Option 2: Manual Setup

#### Prerequisites

- Node.js 14+ and npm
- MySQL 5.7+ or MariaDB
- Google reCAPTCHA keys (get them from https://www.google.com/recaptcha/admin)

#### Database Setup

1. Install and start MySQL

2. Create the database and tables:
```bash
mysql -u root -p < backend/database_schema.sql
```

This will create:
- Database: `order_tracking`
- Tables: `orders` and `order_items`
- Sample data with test orders for customer IDs: `CUST001` and `CUST002`

#### Backend Setup

1. Navigate to backend directory:
```bash
cd backend
```

2. Install dependencies:
```bash
npm install
```

3. Create `.env` file from example:
```bash
cp .env.example .env
```

4. Configure `.env` file:
```env
PORT=3001
NODE_ENV=development

# Database Configuration
DB_HOST=localhost
DB_USER=root
DB_PASSWORD=your_mysql_password
DB_NAME=order_tracking
DB_PORT=3306

# Google reCAPTCHA Secret Key
RECAPTCHA_SECRET_KEY=your_recaptcha_secret_key
```

5. Start the backend server:
```bash
npm start
# or for development with auto-reload:
npm run dev
```

The backend will run on `http://localhost:3001`

#### Frontend Setup

1. Navigate to frontend directory:
```bash
cd frontend
```

2. Install dependencies:
```bash
npm install
```

3. Create `.env` file from example:
```bash
cp .env.example .env
```

4. Configure `.env` file:
```env
REACT_APP_API_URL=http://localhost:3001/api
REACT_APP_RECAPTCHA_SITE_KEY=your_recaptcha_site_key
```

5. Start the frontend development server:
```bash
npm start
```

The frontend will run on `http://localhost:3000`

## Google reCAPTCHA Setup

1. Go to https://www.google.com/recaptcha/admin
2. Register a new site with reCAPTCHA v2 (checkbox)
3. Add `localhost` to the list of domains
4. Copy the **Site Key** to frontend `.env` as `REACT_APP_RECAPTCHA_SITE_KEY`
5. Copy the **Secret Key** to backend `.env` as `RECAPTCHA_SECRET_KEY`

## Testing the Application

### Using Mock Data (Design Review Mode)

For design review and frontend development without needing the backend or database, you can use mock data:

#### Option 1: Frontend-Only Mock Mode (No Backend Required)

1. Navigate to the frontend directory:
```bash
cd frontend
```

2. Ensure `.env.local` is configured with mock data enabled:
```bash
# The file should already exist with this content:
REACT_APP_USE_MOCK_DATA=true
REACT_APP_RECAPTCHA_SITE_KEY=mock_key
```

3. Start the frontend:
```bash
npm start
```

4. Use these test customer IDs:
   - **CLIENTE123** - 4 orders (Nike, Adidas, Puma, Reebok)
   - **CLIENTE456** - 2 orders (New Balance, Under Armour)

**Note**: Frontend mock mode hides the CAPTCHA widget but doesn't work with a real backend (backend will reject mock tokens in production).

#### Option 2: Full Stack Mock Mode (Frontend + Backend)

If you need to test the full stack with mock CAPTCHA bypass:

1. **Backend**: Create/update `backend/.env`:
```bash
NODE_ENV=development
BYPASS_CAPTCHA_IN_DEV=true
# ... other settings
```

2. **Frontend**: Ensure `frontend/.env.local` has:
```bash
REACT_APP_USE_MOCK_DATA=true
```

3. Start both servers and test with the customer IDs above

**Security Note**: The backend bypass ONLY works when `NODE_ENV=development`. In production, the backend ALWAYS validates CAPTCHA with Google, regardless of frontend settings.

### Sample Data (Database Mode)

When running with the real backend and database, use these customer IDs:

**Customer ID: CUST001**
- 3 orders with Nike, Adidas, and Puma brands

**Customer ID: CUST002**
- 2 orders with Reebok and New Balance brands

### Testing Flow

1. Open `http://localhost:3000`
2. Enter customer ID: `CUST001` (or `CLIENTE123` for mock data)
3. Complete the CAPTCHA (skipped in mock mode)
4. Click "Consultar Pedidos"
5. You'll see a list of orders
6. Click on any order ID to view its details

## API Endpoints

### GET `/api/orders/customer/:customerId`
Get all orders for a customer (requires CAPTCHA verification)

**Headers:**
- `X-Captcha-Token`: CAPTCHA token from Google reCAPTCHA
- `Cache-Control: no-cache` (optional): Bypass cache and fetch fresh data

**Path Parameters:**
- `customerId`: Customer identifier

**Response:**
```json
{
  "success": true,
  "data": [
    {
      "id": 1,
      "marca": "Nike",
      "status": "shipped",
      "dataExpedicao": "2025-01-15",
      "dataEntrega": "2025-01-20"
    }
  ],
  "cached": false
}
```

**Status Codes:**
- `200 OK`: Orders found and returned
- `204 No Content`: No orders found for this customer
- `400 Bad Request`: Missing CAPTCHA token
- `500 Internal Server Error`: Server error

**Note**: The `cached` field indicates whether the data was retrieved from cache (true) or database (false). Send `Cache-Control: no-cache` header to force fresh data from database.

### GET `/api/orders/:orderId/items`
Get order details and items (with caching)

**Headers:**
- `Cache-Control: no-cache` (optional): Bypass cache and fetch fresh data

**Path Parameters:**
- `orderId`: Order ID

**Query Parameters:**
- `customerId`: Customer ID

**Response:**
```json
{
  "success": true,
  "data": {
    "order": {
      "id": 1,
      "marca": "Nike",
      "status": "shipped",
      "dataExpedicao": "2025-01-15",
      "dataEntrega": "2025-01-20"
    },
    "items": [
      {
        "id": 1,
        "productName": "Tênis Nike Air Max",
        "productCode": "NK-AM-001",
        "quantity": 10,
        "unitPrice": "450.00",
        "totalPrice": "4500.00"
      }
    ]
  },
  "cached": false
}
```

**Status Codes:**
- `200 OK`: Order details and items returned
- `404 Not Found`: Order not found or access denied
- `400 Bad Request`: Missing customer ID
- `500 Internal Server Error`: Server error

**Note**: This endpoint also supports caching with `Cache-Control: no-cache` header to force fresh data.

## Database Schema

### orders table
- `id` - Primary key
- `customer_id` - Customer identifier
- `marca` - Brand name
- `status` - Order status (pending, processing, shipped, delivered, cancelled)
- `data_expedicao` - Shipping date
- `data_entrega` - Delivery date
- `created_at` - Creation timestamp
- `updated_at` - Last update timestamp

### order_items table
- `id` - Primary key
- `order_id` - Foreign key to orders
- `product_name` - Product name
- `product_code` - Product SKU
- `quantity` - Quantity ordered
- `unit_price` - Price per unit
- `total_price` - Total price (quantity × unit_price)
- `created_at` - Creation timestamp

## Building for Production

### Backend
```bash
cd backend
npm start
```

### Frontend
```bash
cd frontend
npm run build
```

The build folder will contain the optimized production build.

## Security Features

- **CAPTCHA verification**:
  - Frontend: UX-level check (can be bypassed by client for development)
  - Backend: SERVER-SIDE enforcement (cannot be bypassed by client)
  - Production: ALWAYS validates with Google reCAPTCHA API
  - Development: Optional bypass via server environment variables only
- **Customer ID validation**: Required for all order queries
- **Order access control**: Customers can only access their own orders
- **SQL injection protection**: Parameterized queries throughout
- **CORS configuration**: Controlled API access
- **Environment variable protection**: Sensitive keys stored securely

### CAPTCHA Security Model

The application uses a **defense-in-depth** approach for CAPTCHA:

1. **Frontend Mock Mode** (`REACT_APP_USE_MOCK_DATA=true`):
   - Only affects UI/UX (hides CAPTCHA widget)
   - Useful for design review and frontend development
   - **Cannot bypass backend security** - backend still validates

2. **Backend Validation** (ALWAYS ACTIVE in production):
   - Validates ALL requests with Google reCAPTCHA API
   - Cannot be bypassed by client-side manipulation
   - Development bypass requires BOTH:
     - `NODE_ENV=development` (server environment)
     - `BYPASS_CAPTCHA_IN_DEV=true` (server environment)
   - These are SERVER-SIDE settings controlled by deployment, not by users

**Important**: Even if a user modifies their browser to send `mock_token`, the backend will reject it in production mode. The frontend mock mode is purely for development convenience and does not compromise security.

## Performance Features

- **In-memory caching**: Order queries are cached for 2 hours to reduce database load
- **Automatic cache cleanup**: Expired entries are automatically removed every hour
- **Cache hit/miss logging**: Monitor cache performance in server logs
- **TTL management**: Cache entries expire after 2 hours and are automatically refreshed on next request

## Future Enhancements

- [ ] Email notifications for order status changes
- [ ] PDF invoice generation
- [ ] Real-time order tracking with maps
- [ ] Order search and filtering
- [ ] Multi-language support
- [ ] Admin dashboard
- [ ] Export orders to CSV/Excel

## License

ISC

## Support

For issues or questions, please contact your development team.
