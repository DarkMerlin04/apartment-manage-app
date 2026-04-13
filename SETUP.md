# Quick Start Guide

## Prerequisites
- Node.js (v16+)
- npm or yarn
- Two terminal windows

## Installation

### 1. Install Backend Dependencies
```bash
cd backend
npm install
```

### 2. Install Frontend Dependencies
```bash
cd ../frontend
npm install
```

## Running the Application

### Terminal 1 - Start Backend API
```bash
cd backend
npm run dev
```

Expected output:
```
Server running on port 5000
Connected to SQLite database
```

### Terminal 2 - Start React Frontend
```bash
cd frontend
npm start
```

The app will automatically open at `http://localhost:3000`

## Default Features (MVP)

### Authentication
- Register with email and password
- Login with credentials
- Automatic token storage in localStorage

### Tenant Features
- **Dashboard**: View property count, pending payments, next due date
- **Properties**: View all assigned rental properties with details
- **Property Details**: See lease information and dates
- **Payments**: Track payment history with status (pending, paid, overdue)
- **Maintenance Requests**: Submit and track maintenance issues
- **Profile**: View and edit tenant information

## Testing the App

### Test Data Creation

To test the app with some sample data, you can insert records into the SQLite database:

1. Install SQLite tools or use a GUI client (e.g., DB Browser for SQLite)
2. Connect to `backend/data.db`
3. Insert test data into tables:

**Sample SQL to create test data:**
```sql
-- Insert a test user (password is bcrypt hashed)
-- Note: In production, always use proper password hashing

-- Insert test property
INSERT INTO properties (id, address, city, state, zip_code, bedrooms, bathrooms, monthly_rent)
VALUES ('prop-001', '123 Main St', 'New York', 'NY', '10001', 2, 1, 1500);

-- Insert test lease (connect user to property)
INSERT INTO leases (id, tenant_id, property_id, start_date, end_date, monthly_rent)
VALUES ('lease-001', 'user-id-here', 'prop-001', '2024-01-01', '2025-12-31', 1500);

-- Insert test payment
INSERT INTO payments (id, lease_id, due_date, amount, status)
VALUES ('pay-001', 'lease-001', '2024-05-01', 1500, 'pending');
```

### Login Credentials
After registering a test account through the UI:
- Email: test@example.com
- Password: password123

## Project Structure

```
apartment-manage-app/
├── backend/
│   ├── src/
│   │   ├── server.js                    # Main server entry
│   │   ├── models/database.js           # DB initialization
│   │   ├── routes/                      # API route handlers
│   │   ├── controllers/                 # Business logic
│   │   └── middleware/auth.js           # JWT authentication
│   ├── package.json
│   ├── .env                             # Environment variables
│   └── data.db                          # SQLite database
│
├── frontend/
│   ├── src/
│   │   ├── pages/                       # Page components
│   │   ├── components/                  # Reusable components
│   │   ├── services/api.js              # API client
│   │   ├── App.js                       # Main app component
│   │   └── index.js                     # React entry point
│   ├── public/
│   │   └── index.html                   # HTML entry point
│   └── package.json
│
└── README.md
```

## API Endpoints (http://localhost:5000/api)

### Authentication
- `POST /auth/register` - Register new tenant
- `POST /auth/login` - Login tenant
- `POST /auth/logout` - Logout

### Properties
- `GET /properties` - Get assigned properties
- `GET /properties/:id` - Get property details

### Leases
- `GET /leases` - Get tenant's leases
- `GET /leases/:id` - Get lease details

### Payments
- `GET /payments` - Get payment history
- `GET /payments/:id` - Get payment details

### Maintenance
- `GET /maintenance-requests` - Get maintenance requests
- `POST /maintenance-requests` - Submit new request
- `GET /maintenance-requests/:id` - Get request details

## Environment Variables

Frontend (`.env` in frontend folder):
```
REACT_APP_API_URL=http://localhost:5000/api
```

Backend (`.env` in backend folder):
```
PORT=5000
NODE_ENV=development
DATABASE_URL=./data.db
JWT_SECRET=your_secret_key_here
JWT_EXPIRY=7d
```

## Troubleshooting

**Port 5000 already in use:**
```bash
# Kill process on port 5000 or change PORT in .env
```

**npm install fails:**
```bash
# Try clearing npm cache
npm cache clean --force
npm install
```

**CORS errors:**
Make sure backend is running and REACT_APP_API_URL is correct in frontend `.env`

## Next Steps

1. **Test all features** - Register, navigate through all pages, submit a maintenance request
2. **Add sample data** - Use SQL insert statements or admin panel (TODO)
3. **Connect to real database** - Replace SQLite with PostgreSQL for production
4. **Add payment processing** - Integrate Stripe or PayPal
5. **Deploy** - Use Docker, Heroku, AWS, or your preferred platform
