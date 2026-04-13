# Apartment Management App

A web application for tenants to manage their rental housing experience. View properties, track rent payments, submit maintenance requests, and access lease information.

## Features

- **Tenant Authentication**: Secure login/registration
- **Property Management**: View assigned properties and lease details
- **Payment Tracking**: Monitor rent payments and due dates
- **Maintenance Requests**: Submit and track maintenance issues
- **Dashboard**: Quick overview of key tenant information

## Tech Stack

- **Frontend**: React.js
- **Backend**: Node.js + Express.js
- **Database**: SQLite (MVP) / PostgreSQL (production)
- **Authentication**: JWT-based

## Project Structure

```
apartment-manage-app/
├── backend/          # Express.js API server
├── frontend/         # React application
├── .env.example      # Environment variables template
├── .gitignore        # Git ignore rules
└── README.md         # This file
```

## Getting Started

### Prerequisites

- Node.js (v16+)
- npm or yarn

### Installation

1. Clone the repository:
   ```bash
   git clone https://github.com/DarkMerlin04/apartment-manage-app.git
   cd apartment-manage-app
   ```

2. Set up environment variables:
   ```bash
   cp .env.example .env
   ```

3. Install backend dependencies:
   ```bash
   cd backend
   npm install
   ```

4. Install frontend dependencies:
   ```bash
   cd ../frontend
   npm install
   ```

### Running the Application

**Terminal 1 - Backend:**
```bash
cd backend
npm run dev
```

**Terminal 2 - Frontend:**
```bash
cd frontend
npm start
```

The app will be available at `http://localhost:3000`

## API Documentation

See backend API endpoints in the implementation plan for the full list of available endpoints.

## Contributing

Feel free to submit issues and enhancement requests.

## License

MIT