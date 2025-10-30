# Development Environment Setup Guide

This guide will help you set up a local development environment with both backend and frontend running with mock data.

## Prerequisites

- Node.js 14+ and npm installed
- Git installed
- Two terminal windows/tabs

## Quick Setup (5 minutes)

### Step 1: Install Dependencies

Open a terminal in the project root and run:

```bash
# Install backend dependencies
cd backend
npm install

# Install frontend dependencies
cd ../frontend
npm install
```

### Step 2: Verify Environment Files

The environment files are already configured for development:

**Backend** (`backend/.env`):
```env
NODE_ENV=development
BYPASS_CAPTCHA_IN_DEV=true  # Allows mock CAPTCHA bypass
PORT=3001
```

**Frontend** (`frontend/.env.local`):
```env
REACT_APP_USE_MOCK_DATA=true  # Uses mock data instead of API
REACT_APP_API_URL=http://localhost:3001/api
```

### Step 3: Start Both Servers

#### Terminal 1 - Backend

```bash
cd backend
npm run dev
```

You should see:
```
⚡ Server running on port 3001
⚠️  Development mode: CAPTCHA bypass is ACTIVE
```

#### Terminal 2 - Frontend

```bash
cd frontend
npm start
```

The browser should automatically open to `http://localhost:3000`

## Testing the Application

### Test Customer IDs

Use these pre-configured customer IDs to test:

- **CLIENTE123** - 4 orders (Nike, Adidas, Puma, Reebok)
- **CLIENTE456** - 2 orders (New Balance, Under Armour)

### Test Flow

1. Enter a test customer ID (e.g., `CLIENTE123`)
2. Notice the orange banner: "🎨 Modo de design ativo - CAPTCHA desabilitado"
3. Click "Consultar Pedidos" (no CAPTCHA needed)
4. View the list of orders
5. Click on any order ID to see details with items and pricing

## Development Modes Explained

### Frontend-Only Mode (Current Setup)
- Frontend uses mock data from `frontend/src/services/mockData.js`
- No backend API calls are made
- CAPTCHA widget is hidden
- Perfect for UI/UX design review

### Full Stack Mode (Optional)
To test with the real backend (not needed for design review):

1. Set up MySQL database (see main README.md)
2. Update `frontend/.env.local`:
   ```env
   REACT_APP_USE_MOCK_DATA=false
   ```
3. The backend will accept `mock_token` due to `BYPASS_CAPTCHA_IN_DEV=true`

## Troubleshooting

### Backend won't start
- Check if port 3001 is already in use
- Run: `npx kill-port 3001` (Windows) or `lsof -ti:3001 | xargs kill` (Mac/Linux)

### Frontend won't start
- Check if port 3000 is already in use
- The browser will prompt you to use a different port

### Mock data not showing
- Verify `REACT_APP_USE_MOCK_DATA=true` in `frontend/.env.local`
- Restart the frontend server (changes to .env require restart)
- Clear browser cache/storage

### CAPTCHA bypass not working
- Check `backend/.env` has both:
  - `NODE_ENV=development`
  - `BYPASS_CAPTCHA_IN_DEV=true`
- Restart the backend server

## Making Changes

### Modifying Mock Data

Edit `frontend/src/services/mockData.js` to add/modify:
- Customer IDs
- Orders
- Order items
- Pricing

Changes take effect immediately (React hot-reload).

### Testing Real API

To test with real backend API but keep CAPTCHA bypassed:

1. Keep `backend/.env` as is (dev mode)
2. Update `frontend/.env.local`:
   ```env
   REACT_APP_USE_MOCK_DATA=false
   ```
3. Set up MySQL database with sample data
4. Restart frontend

## Security Notes

- ⚠️ **Development mode only**: Never deploy with these settings
- The mock/bypass features are for development convenience
- Production deployment will always enforce CAPTCHA validation
- Backend validates CAPTCHA server-side (cannot be bypassed by clients)

## Next Steps

After reviewing the design:
1. Disable mock mode: `REACT_APP_USE_MOCK_DATA=false`
2. Set up real database (see main README.md)
3. Configure real reCAPTCHA keys
4. Test with real data
5. Deploy with `NODE_ENV=production`

## Useful Commands

```bash
# Stop backend (Ctrl+C in terminal)

# Stop frontend (Ctrl+C in terminal)

# Restart with fresh install
cd backend && rm -rf node_modules && npm install
cd frontend && rm -rf node_modules && npm install

# Check what's running on ports
# Windows
netstat -ano | findstr :3000
netstat -ano | findstr :3001

# Mac/Linux
lsof -i :3000
lsof -i :3001
```

## Need Help?

- Check the main [README.md](./README.md) for more details
- Review the [Security section](./README.md#security-features) for CAPTCHA details
- Check browser console for frontend errors
- Check terminal for backend errors
