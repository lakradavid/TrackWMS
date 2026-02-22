# Warehouse Management System (WMS)

A complete, professional warehouse management system built with React.js and Node.js featuring role-based access control, real-time inventory tracking, order fulfillment, and comprehensive analytics.

## ✨ Features

### Core Functionality
- **Role-Based Access Control (RBAC)**: SuperAdmin, Admin, and User roles with granular permissions
- **Real-time Inventory Tracking**: Track stock levels, bin locations, and product movements
- **Multi-Warehouse Management**: Manage multiple warehouse locations with capacity tracking
- **Stock Operations**: Stock-in and stock-out with automatic transaction logging
- **Order Management**: Complete order lifecycle from pending to delivered
- **Supplier Management**: Maintain supplier database with contact information
- **User Management**: Create and manage users with warehouse assignments
- **Low Stock Alerts**: Automatic monitoring of inventory levels
- **Analytics Dashboard**: Real-time statistics and performance metrics
- **Audit Trail**: Complete transaction history with user tracking
- **Search & Filter**: Quick product search and filtering capabilities

### Professional UI/UX
- Modern gradient design with smooth animations
- Responsive layout for all screen sizes
- Modal dialogs for forms
- Status badges with color coding
- Interactive data tables
- Real-time updates

## Tech Stack

**Frontend**: React.js, React Router, Axios, Vite
**Backend**: Node.js, Express, SQLite, JWT, bcrypt

## Installation

### Backend Setup

```bash
cd backend
npm install
npm start
```

Server runs on http://localhost:5000

### Frontend Setup

```bash
cd frontend
npm install
npm run dev
```

Frontend runs on http://localhost:3000

## Default Credentials

- Username: `superadmin`
- Password: `admin123`

## 📋 API Endpoints

### Authentication & Users
- `POST /api/auth/register` - Register new user (SuperAdmin only)
- `POST /api/auth/login` - Login and get JWT token
- `GET /api/auth/profile` - Get current user profile

### Warehouses (SuperAdmin)
- `POST /api/warehouses` - Create new warehouse
- `GET /api/warehouses` - List all warehouses

### Inventory Management
- `POST /api/inventory/products` - Create product (Admin+)
- `GET /api/inventory` - List all products with stock info
- `PUT /api/inventory/stock-in` - Add stock to warehouse
- `PUT /api/inventory/stock-out` - Remove stock from warehouse
- `GET /api/inventory/low-stock` - Get low stock alerts

### Order Management
- `POST /api/orders` - Create new order
- `GET /api/orders` - List all orders with items
- `PATCH /api/orders/:id/status` - Update order status

### Supplier Management (Admin+)
- `POST /api/suppliers` - Create supplier
- `GET /api/suppliers` - List all suppliers

### Analytics & Reports
- `GET /api/analytics/global` - Global statistics (SuperAdmin)
- `GET /api/analytics/warehouse/:id` - Warehouse-specific stats
- `GET /api/analytics/transactions` - Recent transaction history

## 🗄️ Database Schema

### Core Tables
- **users**: User accounts with roles and warehouse assignments
- **warehouses**: Warehouse locations with capacity
- **products**: Product catalog with SKU and descriptions
- **stock**: Inventory levels per warehouse with bin locations
- **transactions**: Audit log of all stock movements (in/out)
- **suppliers**: Supplier information and contacts
- **orders**: Customer orders with status tracking
- **order_items**: Line items for each order

## 🎨 User Interface

### Pages
1. **Login** - Secure authentication with demo credentials
2. **Dashboard** - Real-time statistics and recent transactions
3. **Inventory** - Product management with stock operations
4. **Orders** - Order creation and status management
5. **Suppliers** - Supplier database management
6. **Warehouses** - Warehouse location management (SuperAdmin)
7. **Users** - User creation and role assignment (SuperAdmin)

### Design Features
- Gradient backgrounds and cards
- Hover effects and animations
- Color-coded status badges
- Modal forms for data entry
- Responsive grid layouts
- Professional typography

## 🔒 Security

- JWT-based authentication with 24-hour expiration
- Password hashing with bcrypt (10 rounds)
- Role-based authorization middleware
- Protected API endpoints
- Input validation with schemas
- SQL injection prevention
- CORS configuration
- Secure password requirements (min 6 characters)

## ✅ Input Validation

All API endpoints validate input using schemas:

**Auth Schema**
- Username: 3-50 chars, alphanumeric + underscore
- Password: 6-100 chars
- Role: enum (superadmin, admin, user)

**Product Schema**
- SKU: 2-50 chars, uppercase alphanumeric + dash
- Name: 2-200 chars
- Quantity: min 1

**Order Schema**
- Customer name: 2-100 chars
- Email: valid email format
- Items: non-empty array

**Warehouse Schema**
- Name: 2-100 chars
- Location: 2-200 chars
- Capacity: min 1

**Supplier Schema**
- Name: 2-100 chars
- Email: valid email format
- Phone: max 20 chars

## 🚀 Quick Start

1. **Clone and Install Backend**
```bash
cd backend
npm install
```

2. **Start Backend Server**
```bash
npm start
# Server runs on http://localhost:5000
```

3. **Install Frontend**
```bash
cd frontend
npm install
```

4. **Start Frontend**
```bash
npm run dev
# Frontend runs on http://localhost:3000
```

5. **Login**
- Navigate to http://localhost:3000
- Use credentials: `superadmin` / `admin123`

## 📊 Role Permissions

### SuperAdmin
- Full system access
- Create/manage warehouses
- Create/manage users
- View global analytics
- All inventory and order operations

### Admin
- Manage products and inventory
- Create suppliers
- Process orders
- View warehouse-specific reports
- Stock operations

### User
- View inventory
- Process stock operations
- Update order status
- View assigned warehouse data

## 🛠️ Technology Stack

**Frontend**
- React 18 with Hooks
- React Router for navigation
- Axios for API calls
- Vite for fast development
- Modern CSS with gradients

**Backend**
- Node.js with Express
- SQLite database
- JWT for authentication
- bcrypt for password security
- CORS enabled

## 📦 Project Structure

```
wms-project/
├── backend/
│   ├── src/
│   │   ├── config/
│   │   │   └── database.js          # SQLite database configuration
│   │   ├── controllers/             # Business logic layer
│   │   │   ├── authController.js
│   │   │   ├── warehouseController.js
│   │   │   ├── inventoryController.js
│   │   │   ├── orderController.js
│   │   │   ├── supplierController.js
│   │   │   └── analyticsController.js
│   │   ├── schemas/                 # Validation schemas
│   │   │   ├── authSchema.js
│   │   │   ├── warehouseSchema.js
│   │   │   ├── productSchema.js
│   │   │   ├── orderSchema.js
│   │   │   └── supplierSchema.js
│   │   ├── middleware/
│   │   │   └── auth.js              # JWT authentication & authorization
│   │   ├── routes/                  # API route definitions
│   │   │   ├── auth.js
│   │   │   ├── warehouses.js
│   │   │   ├── inventory.js
│   │   │   ├── orders.js
│   │   │   ├── suppliers.js
│   │   │   └── analytics.js
│   │   └── server.js                # Express server entry point
│   ├── .env                         # Environment variables
│   ├── package.json
│   └── wms.db                       # SQLite database file (auto-generated)
└── frontend/
    ├── src/
    │   ├── components/
    │   │   └── EmptyState.jsx       # Reusable empty state component
    │   ├── pages/                   # Page components
    │   │   ├── Login.jsx
    │   │   ├── Dashboard.jsx
    │   │   ├── Inventory.jsx
    │   │   ├── Orders.jsx
    │   │   ├── Suppliers.jsx
    │   │   ├── Warehouses.jsx
    │   │   └── Users.jsx
    │   ├── services/
    │   │   └── api.js               # Axios API client
    │   ├── App.jsx                  # Main app component with routing
    │   ├── main.jsx                 # React entry point
    │   └── index.css                # Global styles
    ├── index.html
    ├── vite.config.js
    └── package.json
```

## 🏗️ Architecture

### Backend Architecture (MVC Pattern)

**Controllers**: Handle business logic and data processing
- Validate input using schemas
- Interact with database
- Return formatted responses

**Schemas**: Define validation rules for all inputs
- Type checking
- Required fields
- Min/max length
- Pattern matching (regex)
- Enum validation

**Routes**: Define API endpoints and map to controllers
- Apply authentication middleware
- Apply authorization middleware
- Route to appropriate controller

**Middleware**: Cross-cutting concerns
- JWT token verification
- Role-based access control
- Error handling

### Frontend Architecture

**Pages**: Full-page components with routing
**Components**: Reusable UI components
**Services**: API communication layer
**Styles**: Global CSS with animations
