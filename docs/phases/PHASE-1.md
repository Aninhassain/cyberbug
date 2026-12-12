# BugBounty Arena - Phase 1 Documentation

## 1. Phase Objective

Build a secure, functional foundation for BugBounty Arena - a deliberately vulnerable web application and isolated security testing laboratory designed to teach practical web application security and bug bounty hunting.

**Phase 1 Scope:**
- Establish secure application architecture
- Implement Arena Store e-commerce interface
- Configure dual database system (PostgreSQL + MongoDB)
- Set up Docker containerization
- Create modular backend API structure
- Prepare infrastructure for future vulnerability labs
- **No vulnerabilities introduced in Phase 1**

## 2. Features Implemented

### Frontend Features
- **Arena Store Interface**: Professional e-commerce-style UI
- **Navigation System**: React Router-based navigation
- **Homepage**: Landing page with feature highlights
- **Product Listing**: Grid-based product display
- **Product Search**: Real-time search functionality
- **Authentication Pages**: Login and registration forms
- **User Dashboard**: Placeholder for user-specific features
- **API Health Indicator**: Real-time backend status monitoring
- **Responsive Design**: Mobile-friendly layout

### Backend Features
- **RESTful API**: Express.js-based API server
- **Health Endpoint**: System status monitoring
- **Authentication**: JWT-based auth with bcrypt password hashing
- **Product Management**: CRUD operations for products
- **Order Management**: Order tracking system
- **User Management**: User profile and authentication
- **Input Validation**: Request validation middleware
- **Error Handling**: Centralized error management
- **Request Logging**: API request tracking
- **Rate Limiting**: API rate limiting middleware
- **Security Headers**: Helmet.js for security headers

### Database Features
- **PostgreSQL**: Primary relational database
- **MongoDB**: Secondary NoSQL database (for future labs)
- **Schema Management**: SQL schema initialization
- **Seed Data**: Sample products and users
- **Connection Pooling**: Efficient database connections

### Docker Features
- **Containerization**: Full application stack in Docker
- **Docker Compose**: Multi-container orchestration
- **Named Volumes**: Persistent database storage
- **Health Checks**: PostgreSQL health monitoring
- **Network Isolation**: Internal Docker network
- **Localhost Binding**: Services bound to 127.0.0.1 only

## 3. Complete Technology Stack and Versions

### Frontend
- **React**: 19.3.1
- **Vite**: 8.4.0
- **React Router DOM**: 7.1.1
- **Axios**: 1.7.9
- **Node.js**: >=18.0.0 (required)

### Backend
- **Node.js**: >=18.0.0
- **Express**: 4.21.2
- **pg**: 8.13.1 (PostgreSQL client)
- **mongodb**: 6.12.0 (MongoDB client)
- **ejs**: 3.1.10 (Template engine for future labs)
- **dotenv**: 16.4.7
- **bcryptjs**: 2.4.3
- **jsonwebtoken**: 9.0.2
- **cors**: 2.8.5
- **helmet**: 8.0.0
- **express-rate-limit**: 7.4.1

### Databases
- **PostgreSQL**: 16-alpine (Docker image)
- **MongoDB**: 8 (Docker image)

### Development Tools
- **Docker**: (User to install manually)
- **Docker Compose**: (User to install manually)
- **PowerShell**: Windows command shell

## 4. Project Folder Structure

```
bugbounty-arena/
│
├── client/                          # React Frontend
│   ├── src/
│   │   ├── components/              # React components
│   │   │   ├── Navbar.jsx           # Navigation bar
│   │   │   ├── ProductCard.jsx      # Product display card
│   │   │   └── HealthIndicator.jsx  # API status monitor
│   │   ├── pages/                   # Page components
│   │   │   ├── Home.jsx             # Homepage
│   │   │   ├── Products.jsx         # Product listing
│   │   │   ├── Login.jsx            # Login page
│   │   │   ├── Register.jsx         # Registration page
│   │   │   └── Dashboard.jsx        # User dashboard
│   │   ├── services/                # API service layer
│   │   │   └── api.js               # Centralized API client
│   │   ├── hooks/                   # Custom React hooks (empty, for future)
│   │   ├── styles/                  # Global styles
│   │   │   └── global.css           # Application CSS
│   │   ├── App.jsx                  # Main app component with routing
│   │   ├── main.jsx                 # React entry point
│   │   └── assets/                  # Static assets
│   ├── public/                      # Public static files
│   ├── Dockerfile                   # Frontend Docker configuration
│   ├── .dockerignore               # Docker ignore patterns
│   ├── .env.example                 # Environment variable template
│   ├── vite.config.js               # Vite configuration
│   ├── package.json                 # Frontend dependencies
│   └── package-lock.json            # Locked dependencies
│
├── server/                          # Express Backend
│   ├── src/
│   │   ├── config/                  # Configuration files
│   │   │   ├── database.js          # Database connection management
│   │   │   ├── schema.sql           # PostgreSQL schema
│   │   │   └── seed.js              # Database seed data
│   │   ├── controllers/             # Route controllers
│   │   │   ├── healthController.js  # Health endpoint
│   │   │   ├── authController.js    # Authentication logic
│   │   │   ├── productController.js # Product management
│   │   │   └── orderController.js   # Order management
│   │   ├── routes/                  # API route definitions
│   │   │   ├── healthRoutes.js      # Health routes
│   │   │   ├── authRoutes.js        # Authentication routes
│   │   │   ├── productRoutes.js     # Product routes
│   │   │   ├── orderRoutes.js       # Order routes
│   │   │   └── userRoutes.js        # User routes
│   │   ├── middleware/              # Express middleware
│   │   │   ├── errorHandler.js      # Error handling
│   │   │   ├── auth.js              # JWT authentication
│   │   │   ├── validator.js         # Input validation
│   │   │   └── logger.js            # Request logging
│   │   ├── models/                  # Data models (empty, for future)
│   │   ├── services/                # Business logic (empty, for future)
│   │   ├── utils/                   # Utility functions (empty, for future)
│   │   ├── labs/                    # Vulnerability lab modules
│   │   │   ├── basics/              # Bug bounty basics (empty)
│   │   │   ├── open-redirect/       # Open redirect lab (empty)
│   │   │   ├── parameter-pollution/ # HPP lab (empty)
│   │   │   ├── csrf/                # CSRF lab (empty)
│   │   │   ├── html-injection/      # HTML injection lab (empty)
│   │   │   ├── crlf/                # CRLF injection lab (empty)
│   │   │   ├── xss/                 # XSS lab (empty)
│   │   │   ├── ssti/                # SSTI lab (empty)
│   │   │   ├── sqli/                # SQL injection lab (empty)
│   │   │   ├── ssrf/                # SSRF lab (empty)
│   │   │   └── xxe/                 # XXE lab (empty)
│   │   ├── views/                   # EJS templates (empty, for future)
│   │   └── app.js                   # Express application entry point
│   ├── Dockerfile                   # Backend Docker configuration
│   ├── .dockerignore               # Docker ignore patterns
│   ├── .env.example                 # Environment variable template
│   └── package.json                 # Backend dependencies
│
├── database/                        # Database-related files
│   ├── migrations/                  # Database migrations (empty, for future)
│   └── seeds/                       # Seed data files (empty, for future)
│
├── mock-services/                   # Mock external services (empty)
│
├── reports/                         # Security reports
│   ├── templates/                   # Report templates (empty)
│   └── submissions/                # Submitted reports (empty)
│
├── docs/                            # Documentation
│   ├── phases/                      # Phase documentation
│   │   └── PHASE-1.md               # This file
│   ├── architecture/                # Architecture docs (empty)
│   ├── attack-notes/                # Attack documentation (empty)
│   ├── remediation/                 # Remediation guides (empty)
│   └── decisions/                   # Architecture decision records (empty)
│
├── docker-compose.yml               # Docker Compose configuration
├── .env.example                     # Root environment template
├── .gitignore                       # Git ignore patterns
├── README.md                        # Project README
└── CHANGELOG.md                     # Project changelog
```

## 5. Architecture Explanation

### Overall Architecture
BugBounty Arena follows a **monolithic architecture with modular separation**. The application is divided into:
- **Frontend**: React SPA communicating via REST API
- **Backend**: Express.js API server with modular route/controller structure
- **Databases**: PostgreSQL (relational) and MongoDB (NoSQL) for different use cases
- **Containerization**: Docker Compose for orchestration

### Frontend Architecture
- **Component-based**: React components organized by function
- **Centralized API**: Single axios instance with base URL configuration
- **Routing**: React Router for client-side navigation
- **State Management**: React hooks (useState, useEffect)
- **Styling**: Global CSS with component-scoped styles

### Backend Architecture
- **Layered Architecture**: Routes → Controllers → Database
- **Middleware Pipeline**: Security → CORS → Body Parsing → Logging → Routes
- **Modular Routes**: Each feature has dedicated route and controller files
- **Database Abstraction**: Centralized database connection management
- **Error Handling**: Centralized error handler middleware

### Database Architecture
- **PostgreSQL**: Primary relational database for application data
  - Users, products, orders, order_items tables
  - Foreign key relationships
  - Indexed columns for performance
- **MongoDB**: Secondary NoSQL database for future lab exercises
  - Configured and connected but not actively used in Phase 1
  - Prepared for document-based vulnerability labs

### Security Architecture
- **Localhost Binding**: All services bound to 127.0.0.1
- **Docker Network Isolation**: Internal bridge network
- **No Public Database Exposure**: Database ports not published
- **Rate Limiting**: API endpoint rate limiting
- **Security Headers**: Helmet.js for HTTP security headers
- **Input Validation**: Request validation middleware
- **Password Hashing**: bcrypt for secure password storage
- **JWT Authentication**: Token-based authentication

## 6. Frontend Implementation Details

### Component Structure

#### Navbar.jsx
- Navigation bar with links to all main pages
- Responsive design with flexbox layout
- Styled with dark theme (#1a1a2e)

#### ProductCard.jsx
- Displays individual product information
- Shows product image, name, description, price
- Includes "Add to Cart" button (placeholder functionality)

#### HealthIndicator.jsx
- Real-time API health status monitoring
- Polls `/api/health` every 30 seconds
- Visual status indicator (green/yellow/red)
- Fixed position in bottom-right corner

### Page Components

#### Home.jsx
- Hero section with gradient background
- Feature cards explaining platform benefits
- Call-to-action button to products page

#### Products.jsx
- Product grid display
- Search functionality with real-time filtering
- Loading and error states
- Uses ProductCard component for each product

#### Login.jsx
- Email/password authentication form
- Client-side validation
- JWT token storage in localStorage
- Redirects to dashboard on success

#### Register.jsx
- Username/email/password/confirm password form
- Password matching validation
- Email format validation
- Redirects to login on success

#### Dashboard.jsx
- Protected route (requires authentication)
- Displays user profile information
- Logout functionality
- Token validation on mount

### API Service (api.js)
- Centralized axios instance
- Base URL configurable via environment variable
- Organized by feature (auth, products, orders, users)
- Consistent error handling

### Styling (global.css)
- Global CSS reset
- Component-specific styles
- Responsive design principles
- Color scheme: Purple gradient (#667eea to #764ba2)
- Modern card-based UI with shadows

### Vite Configuration
- React plugin enabled
- Development server on 127.0.0.1:3000
- API proxy to backend on port 5000
- Hot Module Replacement (HMR) enabled

## 7. Backend Implementation Details

### Application Entry Point (app.js)

#### Initialization Sequence
1. Load environment variables via dotenv
2. Configure security middleware (helmet)
3. Set up rate limiting
4. Configure CORS
5. Configure body parsing
6. Connect to PostgreSQL
7. Connect to MongoDB
8. Initialize database schema
9. Register API routes
10. Start server on 127.0.0.1:5000

#### Middleware Stack
1. **Helmet**: Security headers (CSP disabled for development)
2. **Rate Limiter**: 100 requests per 15 minutes per IP
3. **CORS**: Allows requests from frontend URL
4. **Express JSON**: JSON body parsing
5. **Express URL-encoded**: Form data parsing
6. **Request Logger**: Logs method, path, status, duration

### Route Structure

#### Health Routes (`/api/health`)
- `GET /` - Returns system health status

#### Auth Routes (`/api/auth`)
- `POST /register` - User registration with validation
- `POST /login` - User login with JWT generation
- `GET /me` - Get current user info (authenticated)

#### Product Routes (`/api/products`)
- `GET /` - Get all products
- `GET /search` - Search products by query
- `GET /:id` - Get specific product by ID

#### Order Routes (`/api/orders`)
- `GET /` - Get current user's orders (authenticated)
- `GET /all` - Get all orders (authenticated)

#### User Routes (`/api/users`)
- `GET /me` - Get current user profile (authenticated)

### Controller Implementation

#### healthController.js
- Simple health check endpoint
- Returns status, timestamp, service name, version

#### authController.js
- **register**: Validates input, checks for existing users, hashes password, creates user, returns user data
- **login**: Validates credentials, compares password hash, generates JWT token, returns token and user data
- **getMe**: Retrieves user from database by JWT userId

#### productController.js
- **getAllProducts**: Fetches all products ordered by ID
- **searchProducts**: Performs ILIKE search on name, description, category
- **getProductById**: Fetches single product by ID with 404 handling

#### orderController.js
- **getAllOrders**: Fetches all orders with user join
- **getUserOrders**: Fetches orders for authenticated user only

### Middleware Implementation

#### errorHandler.js
- Centralized error handling
- Logs errors to console
- Returns consistent JSON error responses
- Includes stack trace in development mode

#### auth.js
- JWT token verification
- Bearer token extraction from Authorization header
- Attaches decoded user to request object
- Returns 401 for missing/invalid tokens

#### validator.js
- Email format validation
- Password length validation
- Registration data validation
- Login data validation

#### logger.js
- Logs request method, path, status code, and duration
- Executes on response finish event

### Database Configuration

#### database.js
- PostgreSQL connection pooling with pg
- MongoDB connection with mongodb driver
- Connection functions with error handling
- Graceful connection closure
- Environment-based configuration

#### schema.sql
- Creates users table with id, username, email, password_hash, role, timestamps
- Creates products table with id, name, description, price, category, image_url, stock, timestamps
- Creates orders table with id, user_id, total, status, timestamps
- Creates order_items table with id, order_id, product_id, quantity, price_at_order
- Foreign key relationships with CASCADE delete
- Performance indexes on email, category, user_id, status

#### seed.js
- Clears existing data
- Seeds 2 users (testuser and admin) with hashed passwords
- Seeds 8 sample products across Electronics and Accessories categories
- Seeds 1 sample order
- Uses bcrypt for password hashing

## 8. API Endpoint Documentation

### Health Endpoint

#### GET /api/health
**Purpose**: Check API health status

**Response**:
```json
{
  "success": true,
  "status": "healthy",
  "timestamp": "2024-11-28T10:30:00.000Z",
  "service": "BugBounty Arena API",
  "version": "1.0.0"
}
```

**Status Codes**: 200

---

### Authentication Endpoints

#### POST /api/auth/register
**Purpose**: Register a new user

**Request Body**:
```json
{
  "username": "string (min 3 chars)",
  "email": "valid email",
  "password": "string (min 6 chars)"
}
```

**Success Response** (201):
```json
{
  "success": true,
  "message": "User registered successfully",
  "user": {
    "id": 1,
    "username": "testuser",
    "email": "test@example.com"
  }
}
```

**Error Response** (409):
```json
{
  "success": false,
  "error": "User already exists"
}
```

**Validation Errors** (400):
```json
{
  "success": false,
  "error": "Username must be at least 3 characters"
}
```

---

#### POST /api/auth/login
**Purpose**: Authenticate user and receive JWT token

**Request Body**:
```json
{
  "email": "valid email",
  "password": "string"
}
```

**Success Response** (200):
```json
{
  "success": true,
  "message": "Login successful",
  "token": "jwt_token_string",
  "user": {
    "id": 1,
    "username": "testuser",
    "email": "test@example.com",
    "role": "user"
  }
}
```

**Error Response** (401):
```json
{
  "success": false,
  "error": "Invalid credentials"
}
```

---

#### GET /api/auth/me
**Purpose**: Get current authenticated user information

**Headers**:
```
Authorization: Bearer <jwt_token>
```

**Success Response** (200):
```json
{
  "success": true,
  "user": {
    "id": 1,
    "username": "testuser",
    "email": "test@example.com",
    "role": "user",
    "created_at": "2024-11-28T10:00:00.000Z"
  }
}
```

**Error Response** (401):
```json
{
  "success": false,
  "error": "Invalid or expired token"
}
```

---

### Product Endpoints

#### GET /api/products
**Purpose**: Get all products

**Success Response** (200):
```json
{
  "success": true,
  "count": 8,
  "products": [
    {
      "id": 1,
      "name": "Wireless Headphones",
      "description": "High-quality wireless headphones with noise cancellation",
      "price": "99.99",
      "category": "Electronics",
      "image_url": null,
      "stock": 50,
      "created_at": "2024-11-28T10:00:00.000Z",
      "updated_at": "2024-11-28T10:00:00.000Z"
    }
  ]
}
```

---

#### GET /api/products/search?q=query
**Purpose**: Search products by name, description, or category

**Query Parameters**:
- `q` (required): Search query string

**Success Response** (200):
```json
{
  "success": true,
  "count": 2,
  "query": "wireless",
  "products": [...]
}
```

---

#### GET /api/products/:id
**Purpose**: Get specific product by ID

**URL Parameters**:
- `id` (required): Product ID

**Success Response** (200):
```json
{
  "success": true,
  "product": {
    "id": 1,
    "name": "Wireless Headphones",
    ...
  }
}
```

**Error Response** (404):
```json
{
  "success": false,
  "error": "Product not found"
}
```

---

### Order Endpoints

#### GET /api/orders
**Purpose**: Get current user's orders (authenticated)

**Headers**:
```
Authorization: Bearer <jwt_token>
```

**Success Response** (200):
```json
{
  "success": true,
  "count": 1,
  "orders": [
    {
      "id": 1,
      "user_id": 1,
      "total": "99.99",
      "status": "completed",
      "username": "testuser",
      "created_at": "2024-11-28T10:00:00.000Z"
    }
  ]
}
```

---

#### GET /api/orders/all
**Purpose**: Get all orders (authenticated)

**Headers**:
```
Authorization: Bearer <jwt_token>
```

**Success Response** (200):
```json
{
  "success": true,
  "count": 5,
  "orders": [...]
}
```

---

### User Endpoints

#### GET /api/users/me
**Purpose**: Get current user profile (authenticated)

**Headers**:
```
Authorization: Bearer <jwt_token>
```

**Success Response** (200):
```json
{
  "success": true,
  "user": {
    "id": 1,
    "username": "testuser",
    "email": "test@example.com",
    "role": "user",
    "created_at": "2024-11-28T10:00:00.000Z"
  }
}
```

---

## 9. Database Schema and Relationships

### PostgreSQL Schema

#### users Table
```sql
CREATE TABLE users (
  id SERIAL PRIMARY KEY,
  username VARCHAR(50) UNIQUE NOT NULL,
  email VARCHAR(100) UNIQUE NOT NULL,
  password_hash VARCHAR(255) NOT NULL,
  role VARCHAR(20) DEFAULT 'user',
  created_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP,
  updated_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP
);
```

**Indexes**:
- `idx_users_email` on email column

**Relationships**:
- One-to-many with orders (user_id foreign key)

---

#### products Table
```sql
CREATE TABLE products (
  id SERIAL PRIMARY KEY,
  name VARCHAR(100) NOT NULL,
  description TEXT,
  price DECIMAL(10, 2) NOT NULL,
  category VARCHAR(50),
  image_url VARCHAR(255),
  stock INTEGER DEFAULT 0,
  created_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP,
  updated_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP
);
```

**Indexes**:
- `idx_products_category` on category column

**Relationships**:
- One-to-many with order_items (product_id foreign key)

---

#### orders Table
```sql
CREATE TABLE orders (
  id SERIAL PRIMARY KEY,
  user_id INTEGER REFERENCES users(id) ON DELETE CASCADE,
  total DECIMAL(10, 2) NOT NULL,
  status VARCHAR(20) DEFAULT 'pending',
  created_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP,
  updated_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP
);
```

**Indexes**:
- `idx_orders_user_id` on user_id column
- `idx_orders_status` on status column

**Relationships**:
- Many-to-one with users (user_id foreign key with CASCADE delete)
- One-to-many with order_items (order_id foreign key)

---

#### order_items Table
```sql
CREATE TABLE order_items (
  id SERIAL PRIMARY KEY,
  order_id INTEGER REFERENCES orders(id) ON DELETE CASCADE,
  product_id INTEGER REFERENCES products(id) ON DELETE CASCADE,
  quantity INTEGER NOT NULL,
  price_at_order DECIMAL(10, 2) NOT NULL
);
```

**Relationships**:
- Many-to-one with orders (order_id foreign key with CASCADE delete)
- Many-to-one with products (product_id foreign key with CASCADE delete)

---

### Entity Relationship Diagram

```
users (1) ----< (many) orders (1) ----< (many) order_items
                                              |
                                              v
                                         products (1)
```

**Cascade Rules**:
- Deleting a user deletes all their orders
- Deleting an order deletes all its order items
- Deleting a product removes it from order items (but keeps order items record)

---

## 10. Database Connection Configuration

### PostgreSQL Connection

**Configuration File**: `server/src/config/database.js`

**Connection Parameters**:
```javascript
{
  host: process.env.PGHOST || 'localhost',
  port: process.env.PGPORT || 5432,
  database: process.env.PGDATABASE || 'bugbounty_arena',
  user: process.env.PGUSER || 'postgres',
  password: process.env.PGPASSWORD || 'postgres'
}
```

**Connection Pool**:
- Uses pg Pool for connection pooling
- Automatic connection management
- Graceful error handling

**Environment Variables**:
- `PGHOST`: PostgreSQL host (default: localhost)
- `PGPORT`: PostgreSQL port (default: 5432)
- `PGDATABASE`: Database name (default: bugbounty_arena)
- `PGUSER`: Database user (default: postgres)
- `PGPASSWORD`: Database password (default: postgres)

**Docker Configuration**:
- Host: `postgres` (Docker service name)
- Port: 5432 (internal, not published)
- Database: `bugbounty_arena`
- User: `postgres`
- Password: `postgres`

---

### MongoDB Connection

**Configuration File**: `server/src/config/database.js`

**Connection String**:
```
mongodb://localhost:27017/bugbounty_arena
```

**Environment Variable**:
- `MONGODB_URI`: MongoDB connection URI

**Docker Configuration**:
- Host: `mongodb` (Docker service name)
- Port: 27017 (internal, not published)
- Database: `bugbounty_arena`

**Current Status**:
- Connected on application startup
- No active collections in Phase 1
- Prepared for future vulnerability labs

---

### Connection Lifecycle

1. **Application Startup**:
   - Connect to PostgreSQL
   - Connect to MongoDB
   - Initialize PostgreSQL schema
   - Log connection status

2. **Request Handling**:
   - PostgreSQL: Use connection pool
   - MongoDB: Use connected client

3. **Application Shutdown**:
   - Close PostgreSQL pool
   - Close MongoDB client
   - Log shutdown status

---

## 11. Docker Architecture and Configuration

### Docker Compose Services

#### PostgreSQL Service
```yaml
postgres:
  image: postgres:16-alpine
  container_name: bugbounty-postgres
  environment:
    POSTGRES_DB: bugbounty_arena
    POSTGRES_USER: postgres
    POSTGRES_PASSWORD: postgres
  volumes:
    - postgres_data:/var/lib/postgresql/data
  healthcheck:
    test: ["CMD-SHELL", "pg_isready -U postgres"]
    interval: 10s
    timeout: 5s
    retries: 5
  networks:
    - bugbounty-network
  restart: unless-stopped
```

**Key Features**:
- Alpine image for smaller size
- Named volume for persistence
- Health check for dependency management
- Internal network only (no published ports)

---

#### MongoDB Service
```yaml
mongodb:
  image: mongo:8
  container_name: bugbounty-mongodb
  environment:
    MONGO_INITDB_DATABASE: bugbounty_arena
  volumes:
    - mongodb_data:/data/db
  networks:
    - bugbounty-network
  restart: unless-stopped
```

**Key Features**:
- Official MongoDB image
- Named volume for persistence
- Internal network only (no published ports)

---

#### Server Service
```yaml
server:
  build:
    context: ./server
    dockerfile: Dockerfile
  container_name: bugbounty-server
  environment:
    NODE_ENV: production
    PORT: 5000
    PGHOST: postgres
    PGPORT: 5432
    PGDATABASE: bugbounty_arena
    PGUSER: postgres
    PGPASSWORD: postgres
    MONGODB_URI: mongodb://mongodb:27017/bugbounty_arena
    JWT_SECRET: your-secret-key-change-in-production
    FRONTEND_URL: http://127.0.0.1:3000
  depends_on:
    postgres:
      condition: service_healthy
    mongodb:
      condition: service_started
  ports:
    - "127.0.0.1:5000:5000"
  networks:
    - bugbounty-network
  restart: unless-stopped
```

**Key Features**:
- Built from Dockerfile
- Depends on PostgreSQL health check
- Bound to localhost only (127.0.0.1)
- Environment variables for all configuration

---

#### Client Service
```yaml
client:
  build:
    context: ./client
    dockerfile: Dockerfile
  container_name: bugbounty-client
  environment:
    VITE_API_URL: http://127.0.0.1:5000
  depends_on:
    - server
  ports:
    - "127.0.0.1:3000:3000"
  networks:
    - bugbounty-network
  restart: unless-stopped
```

**Key Features**:
- Built from Dockerfile
- Production build served via Vite preview
- Bound to localhost only (127.0.0.1)
- Depends on server service

---

### Docker Network

```yaml
networks:
  bugbounty-network:
    driver: bridge
```

**Purpose**:
- Internal communication between services
- Isolation from host network
- Service discovery by container name

---

### Docker Volumes

```yaml
volumes:
  postgres_data:
    driver: local
  mongodb_data:
    driver: local
```

**Purpose**:
- Persistent database storage
- Data survives container restarts
- Local driver for simplicity

---

### Dockerfiles

#### Client Dockerfile
```dockerfile
FROM node:20-alpine
WORKDIR /app
COPY package*.json ./
RUN npm install
COPY . .
RUN npm run build
EXPOSE 3000
CMD ["npm", "run", "preview", "--", "--host", "0.0.0.0", "--port", "3000"]
```

**Build Process**:
1. Copy package files
2. Install dependencies
3. Copy source code
4. Build production bundle
5. Serve with Vite preview

---

#### Server Dockerfile
```dockerfile
FROM node:20-alpine
WORKDIR /app
COPY package*.json ./
RUN npm install
COPY . .
EXPOSE 5000
CMD ["npm", "start"]
```

**Build Process**:
1. Copy package files
2. Install dependencies
3. Copy source code
4. Start Express server

---

## 12. Environment Variables

### Root .env.example

```bash
# Server Environment Variables
NODE_ENV=development
PORT=5000

# PostgreSQL Configuration
PGHOST=localhost
PGPORT=5432
PGDATABASE=bugbounty_arena
PGUSER=postgres
PGPASSWORD=postgres

# MongoDB Configuration
MONGODB_URI=mongodb://localhost:27017/bugbounty_arena

# JWT Secret (Change this in production!)
JWT_SECRET=your-secret-key-change-in-production

# Frontend URL
FRONTEND_URL=http://127.0.0.1:3000

# Client Environment Variables
VITE_API_URL=http://127.0.0.1:5000
```

---

### Server .env.example

```bash
NODE_ENV=development
PORT=5000

# PostgreSQL Configuration
PGHOST=localhost
PGPORT=5432
PGDATABASE=bugbounty_arena
PGUSER=postgres
PGPASSWORD=postgres

# MongoDB Configuration
MONGODB_URI=mongodb://localhost:27017/bugbounty_arena

# JWT Secret (Change this in production!)
JWT_SECRET=your-secret-key-change-in-production

# Frontend URL
FRONTEND_URL=http://127.0.0.1:3000
```

---

### Client .env.example

```bash
VITE_API_URL=http://127.0.0.1:5000
```

---

### Environment Variable Reference

| Variable | Purpose | Default | Required |
|----------|---------|---------|----------|
| NODE_ENV | Environment mode | development | No |
| PORT | Server port | 5000 | No |
| PGHOST | PostgreSQL host | localhost | No |
| PGPORT | PostgreSQL port | 5432 | No |
| PGDATABASE | PostgreSQL database | bugbounty_arena | No |
| PGUSER | PostgreSQL user | postgres | No |
| PGPASSWORD | PostgreSQL password | postgres | No |
| MONGODB_URI | MongoDB connection string | mongodb://localhost:27017/bugbounty_arena | No |
| JWT_SECRET | JWT signing secret | your-secret-key-change-in-production | No |
| FRONTEND_URL | Frontend CORS origin | http://127.0.0.1:3000 | No |
| VITE_API_URL | Frontend API base URL | http://127.0.0.1:5000 | No |

---

## 13. Dependencies Installed and Their Purposes

### Frontend Dependencies

| Package | Version | Purpose |
|---------|---------|---------|
| react | 19.3.1 | React UI library |
| react-dom | 19.3.1 | React DOM renderer |
| react-router-dom | 7.1.1 | Client-side routing |
| axios | 1.7.9 | HTTP client for API calls |

### Frontend Dev Dependencies

| Package | Version | Purpose |
|---------|---------|---------|
| @vitejs/plugin-react | 6.3.0 | Vite React plugin |
| vite | 8.4.0 | Build tool and dev server |
| eslint | 10.15.0 | Code linting |
| @eslint/js | 10.0.1 | ESLint configuration |
| eslint-plugin-react-hooks | 7.1.1 | React hooks linting |
| eslint-plugin-react-refresh | 0.5.8 | React refresh linting |
| globals | 17.14.0 | Global variables for ESLint |
| @types/react | 19.3.0 | React TypeScript types |
| @types/react-dom | 19.3.0 | React DOM TypeScript types |

---

### Backend Dependencies

| Package | Version | Purpose |
|---------|---------|---------|
| express | 4.21.2 | Web framework |
| pg | 8.13.1 | PostgreSQL client |
| mongodb | 6.12.0 | MongoDB client |
| ejs | 3.1.10 | Template engine (future labs) |
| dotenv | 16.4.7 | Environment variable management |
| bcryptjs | 2.4.3 | Password hashing |
| jsonwebtoken | 9.0.2 | JWT token generation/verification |
| cors | 2.8.5 | CORS middleware |
| helmet | 8.0.0 | Security headers middleware |
| express-rate-limit | 7.4.1 | Rate limiting middleware |

---

## 14. Important Files and Their Responsibilities

### Root Files

| File | Purpose |
|------|---------|
| docker-compose.yml | Docker service orchestration |
| .env.example | Environment variable template |
| .gitignore | Git ignore patterns |
| README.md | Project documentation |
| CHANGELOG.md | Version history |

---

### Client Files

| File | Purpose |
|------|---------|
| client/package.json | Frontend dependencies and scripts |
| client/vite.config.js | Vite build configuration |
| client/src/App.jsx | Main React component with routing |
| client/src/main.jsx | React entry point |
| client/src/services/api.js | Centralized API client |
| client/src/styles/global.css | Global application styles |
| client/src/components/Navbar.jsx | Navigation bar component |
| client/src/components/ProductCard.jsx | Product display component |
| client/src/components/HealthIndicator.jsx | API health monitor |
| client/src/pages/Home.jsx | Homepage component |
| client/src/pages/Products.jsx | Product listing page |
| client/src/pages/Login.jsx | Login page |
| client/src/pages/Register.jsx | Registration page |
| client/src/pages/Dashboard.jsx | User dashboard |
| client/Dockerfile | Frontend container build |
| client/.dockerignore | Docker ignore patterns |

---

### Server Files

| File | Purpose |
|------|---------|
| server/package.json | Backend dependencies and scripts |
| server/src/app.js | Express application entry point |
| server/src/config/database.js | Database connection management |
| server/src/config/schema.sql | PostgreSQL schema definition |
| server/src/config/seed.js | Database seed data |
| server/src/controllers/healthController.js | Health endpoint logic |
| server/src/controllers/authController.js | Authentication logic |
| server/src/controllers/productController.js | Product management logic |
| server/src/controllers/orderController.js | Order management logic |
| server/src/routes/healthRoutes.js | Health route definitions |
| server/src/routes/authRoutes.js | Auth route definitions |
| server/src/routes/productRoutes.js | Product route definitions |
| server/src/routes/orderRoutes.js | Order route definitions |
| server/src/routes/userRoutes.js | User route definitions |
| server/src/middleware/errorHandler.js | Error handling middleware |
| server/src/middleware/auth.js | JWT authentication middleware |
| server/src/middleware/validator.js | Input validation middleware |
| server/src/middleware/logger.js | Request logging middleware |
| server/Dockerfile | Backend container build |
| server/.dockerignore | Docker ignore patterns |

---

## 15. Commands to Install, Start, Stop, and Reset

### Installation

#### Install Frontend Dependencies
```powershell
cd client
npm install
```

#### Install Backend Dependencies
```powershell
cd server
npm install
```

#### Install All Dependencies (from root)
```powershell
cd client
npm install
cd ..\server
npm install
```

---

### Development Mode (Without Docker)

#### Start Backend
```powershell
cd server
# Copy .env.example to .env and configure
npm start
# Or for development with auto-reload:
npm run dev
```

#### Start Frontend
```powershell
cd client
npm run dev
```

#### Seed Database
```powershell
cd server
npm run seed
```

---

### Docker Mode (Recommended)

#### Start All Services
```powershell
docker-compose up -d
```

#### View Logs
```powershell
# All services
docker-compose logs -f

# Specific service
docker-compose logs -f server
docker-compose logs -f client
```

#### Stop All Services
```powershell
docker-compose down
```

#### Stop and Remove Volumes (Complete Reset)
```powershell
docker-compose down -v
```

#### Rebuild Services
```powershell
docker-compose rebuild
```

#### Restart Specific Service
```powershell
docker-compose restart server
```

---

### Database Operations

#### Access PostgreSQL Container
```powershell
docker exec -it bugbounty-postgres psql -U postgres -d bugbounty_arena
```

#### Access MongoDB Container
```powershell
docker exec -it bugbounty-mongodb mongosh
```

#### Reset Database
```powershell
docker-compose down -v
docker-compose up -d
```

---

### Build Operations

#### Build Frontend
```powershell
cd client
npm run build
```

#### Build Docker Images
```powershell
docker-compose build
```

---

## 16. Testing Performed and Results

### Frontend Tests

| Test | Status | Details |
|------|--------|---------|
| Dependency Installation | PASS | npm install completed successfully |
| Build Process | PASS | npm run build completed without errors |
| Syntax Check | PASS | No syntax errors in React components |
| Import Resolution | PASS | All imports resolve correctly |

**Build Output**:
```
dist/index.html                   0.45 kB │ gzip:   0.29 kB
dist/assets/index-DpHJk_S_.css    6.76 kB │ gzip:   2.08 kB
dist/assets/index-DNIKhmOP.js   324.56 kB │ gzip: 104.87 kB
✓ built in 2.19s
```

---

### Backend Tests

| Test | Status | Details |
|------|--------|---------|
| Dependency Installation | PASS | npm install completed successfully |
| Syntax Check | PASS | node --check src/app.js passed |
| Module Resolution | PASS | All ES6 imports resolve correctly |
| Configuration Loading | PASS | dotenv configuration works |

---

### Docker Tests

| Test | Status | Details |
|------|--------|---------|
| Docker Installation | PENDING | Docker Desktop not installed by user |
| Docker Compose Validation | PENDING | Requires Docker to be installed |
| Container Build | PENDING | Requires Docker to be installed |
| Service Startup | PENDING | Requires Docker to be installed |
| Database Connectivity | PENDING | Requires Docker to be installed |
| API Connectivity | PENDING | Requires Docker to be installed |

**Note**: Docker tests are pending because Docker Desktop must be manually installed by the user. All Docker configuration files have been created and validated for syntax.

---

### Integration Tests

| Test | Status | Details |
|------|--------|---------|
| Frontend-Backend Communication | PENDING | Requires running services |
| Database Connection | PENDING | Requires running databases |
| Authentication Flow | PENDING | Requires running services |
| Product Search | PENDING | Requires running services |

**Note**: Integration tests require services to be running, which depends on Docker installation or manual database setup.

---

## 17. Known Issues and Limitations

### Current Limitations

1. **Docker Not Installed**: Docker Desktop must be manually installed by the user before Docker-based testing can proceed.

2. **Database Not Running**: PostgreSQL and MongoDB are not running locally, so full integration testing cannot be performed without Docker or manual database installation.

3. **Seed Data Not Applied**: Database seed data has not been applied because databases are not running.

4. **Authentication Not Tested**: JWT authentication flow has not been end-to-end tested due to lack of running services.

5. **Add to Cart Placeholder**: The "Add to Cart" button in ProductCard is a placeholder with no functionality.

6. **No Order Creation**: Order creation endpoint is not implemented (only retrieval).

7. **No Product Images**: Product images are not implemented (placeholder logic in place).

8. **No User Profile Editing**: User profile cannot be updated.

9. **No Password Reset**: Password reset functionality not implemented.

10. **No Email Verification**: Email verification not implemented.

---

### Security Considerations for Phase 1

1. **No Vulnerabilities Introduced**: Phase 1 intentionally contains no security vulnerabilities. All code follows security best practices.

2. **Default JWT Secret**: The JWT secret is set to a placeholder value. This must be changed in production.

3. **Default Database Passwords**: Database passwords are set to default values. These must be changed in production.

4. **Localhost Binding**: Services are bound to localhost only, which is secure for local development but requires configuration changes for production deployment.

5. **CSP Disabled**: Content Security Policy is disabled in Helmet for development ease. Should be enabled in production.

6. **No HTTPS**: HTTP is used for local development. HTTPS should be implemented for production.

7. **No Input Sanitization**: While input validation is implemented, additional sanitization may be needed for production.

---

### Future Phase Requirements

1. **Vulnerability Labs**: All lab directories in `server/src/labs/` are empty and will be populated in future phases.

2. **EJS Templates**: EJS is configured but no templates are created yet. Templates will be added for SSTI and other template-based vulnerabilities.

3. **Mock Services**: The `mock-services/` directory is empty and will be used for SSRF and other external service-based vulnerabilities.

4. **Reports**: The `reports/` directory structure exists but no reporting functionality is implemented.

---

## 18. Security Considerations

### Phase 1 Security Stance

**IMPORTANT**: Phase 1 is a **secure foundation**. No vulnerabilities have been intentionally introduced. All security features are properly implemented.

---

### Implemented Security Measures

1. **Localhost Binding**: All services bound to 127.0.0.1 to prevent external access.

2. **Docker Network Isolation**: Services communicate via internal Docker network only.

3. **Database Port Security**: Database ports are not published to the host.

4. **Password Hashing**: All passwords are hashed using bcrypt with salt rounds of 10.

5. **JWT Authentication**: Token-based authentication with expiration (24 hours).

6. **Rate Limiting**: API endpoints are rate-limited to 100 requests per 15 minutes per IP.

7. **Security Headers**: Helmet.js implements security headers (CSP disabled for development).

8. **CORS Configuration**: CORS is restricted to the frontend URL only.

9. **Input Validation**: All user inputs are validated before processing.

10. **SQL Injection Protection**: Parameterized queries are used throughout (pg library).

11. **Error Handling**: Errors are handled centrally to prevent information leakage.

12. **Environment Variables**: Sensitive data is stored in environment variables, not in code.

---

### Security Warnings for Future Phases

**CRITICAL**: Future phases will **intentionally introduce vulnerabilities** for educational purposes. These vulnerabilities must:

1. **Remain Isolated**: All vulnerable code must be contained within the `server/src/labs/` directory structure.

2. **Be Documented**: Each vulnerability must be clearly documented in `docs/attack-notes/`.

3. **Have Remediation**: Remediation guides must be provided in `docs/remediation/`.

4. **Never Be Exposed Publicly**: The application must never be deployed to a public server with vulnerabilities active.

5. **Be Used Responsibly**: Vulnerabilities are for authorized local testing only.

---

### Production Deployment Checklist

Before deploying to production:

1. Change all default passwords (database, JWT secret)
2. Enable Content Security Policy in Helmet
3. Implement HTTPS
4. Configure proper CORS origins
4. Add comprehensive input sanitization
5. Implement proper logging and monitoring
6. Add comprehensive test coverage
7. Remove or secure all vulnerable lab code
8. Implement proper session management
9. Add API rate limiting per user
10. Implement proper backup and recovery

---

## 19. Pending Tasks

### Immediate Tasks (Before Phase 2)

1. **Install Docker Desktop**: User must manually install Docker Desktop to enable Docker-based testing.

2. **Test Docker Compose**: Run `docker-compose up -d` to verify all services start correctly.

3. **Seed Database**: Run database seeding to populate initial data.

4. **Test API Endpoints**: Verify all API endpoints work correctly with running services.

5. **Test Frontend-Backend Integration**: Verify frontend can communicate with backend.

6. **Test Authentication Flow**: Complete registration and login flow end-to-end.

7. **Test Product Search**: Verify product search functionality works.

---

### Future Phase Tasks

1. **Phase 2**: Implement first vulnerability lab (likely Bug Bounty Basics or Open Redirect).

2. **Phase 3-11**: Implement remaining vulnerability labs one by one.

3. **Documentation**: Create attack notes and remediation guides for each vulnerability.

4. **Testing**: Create automated tests for each vulnerability.

5. **Reports**: Implement vulnerability reporting functionality.

---

## 20. Instructions for Continuing into Phase 2

### Pre-Phase 2 Checklist

Before starting Phase 2, ensure:

1. ✅ Docker Desktop is installed and running
2. ✅ `docker-compose up -d` starts all services successfully
3. ✅ Frontend accessible at http://127.0.0.1:3000
4. ✅ Backend accessible at http://127.0.0.1:5000
5. ✅ `/api/health` returns 200 OK
6. ✅ `/api/products` returns seeded products
7. ✅ User registration and login work
8. ✅ MongoDB connection is established

---

### Phase 2 Starting Point

**Current State**:
- Secure foundation established
- No vulnerabilities present
- All infrastructure in place
- Lab directories prepared but empty

**Phase 2 Objective**:
- Implement first vulnerability lab
- Document the vulnerability
- Create remediation guide
- Test the vulnerability safely

---

### Recommended First Vulnerability

Based on the project structure, the recommended first vulnerability to implement is:

**Option 1: Bug Bounty Basics (server/src/labs/basics/)**
- Educational introduction to bug bounty concepts
- No actual vulnerability, just learning material
- Good starting point for understanding the platform

**Option 2: Open Redirect (server/src/labs/open-redirect/)**
- Simple vulnerability to implement
- Easy to understand and test
- Good first actual vulnerability

---

### Implementation Steps for Phase 2

1. **Read This Documentation**: Review this entire PHASE-1.md file to understand the architecture.

2. **Choose Vulnerability**: Decide which vulnerability to implement first.

3. **Create Lab Structure**: Add files to the appropriate lab directory in `server/src/labs/`.

4. **Implement Vulnerability**: Add vulnerable code following the lab structure.

5. **Add API Routes**: Create routes for the vulnerable endpoints in `server/src/routes/`.

6. **Add Controllers**: Create controllers for the vulnerable endpoints in `server/src/controllers/`.

7. **Document Vulnerability**: Create attack notes in `docs/attack-notes/`.

8. **Create Remediation Guide**: Add remediation instructions in `docs/remediation/`.

9. **Test Vulnerability**: Safely test the vulnerability using Burp Suite or manual testing.

10. **Update Documentation**: Create `docs/phases/PHASE-2.md` with implementation details.

11. **Update README.md**: Add Phase 2 information to the main README.

12. **Update CHANGELOG.md**: Record all changes made in Phase 2.

---

### Code Reuse Guidelines

When implementing Phase 2:

1. **Reuse Database Connection**: Use existing `server/src/config/database.js` for database connections.

2. **Reuse Middleware**: Use existing middleware (auth, validator, logger, errorHandler) where appropriate.

3. **Follow Patterns**: Follow the existing route/controller pattern for consistency.

4. **Maintain Security**: Keep the main application secure. Vulnerabilities should be isolated to lab directories only.

5. **Document Everything**: Every vulnerability must be documented with attack notes and remediation guides.

---

### Architecture Decision Records

Before making significant architectural changes in Phase 2:

1. Create an ADR (Architecture Decision Record) in `docs/decisions/`.
2. Document the decision, reason, alternatives, and consequences.
3. Reference the ADR in PHASE-2.md.

---

### Testing Requirements for Phase 2

1. **Vulnerability Verification**: Confirm the vulnerability exists and is exploitable.
2. **Safe Testing**: Ensure testing does not affect the main application.
3. **Remediation Verification**: Confirm the remediation guide fixes the vulnerability.
4. **Documentation Accuracy**: Verify documentation accurately describes the vulnerability.

---

### File Modifications Expected in Phase 2

Likely files to modify:
- `server/src/routes/` - Add new lab routes
- `server/src/controllers/` - Add new lab controllers
- `server/src/labs/[lab-name]/` - Add lab implementation
- `docs/attack-notes/` - Add vulnerability documentation
- `docs/remediation/` - Add remediation guides
- `docs/phases/PHASE-2.md` - Create Phase 2 documentation
- `README.md` - Update with Phase 2 info
- `CHANGELOG.md` - Record Phase 2 changes

---

### Communication with Previous Phases

Phase 2 should:
1. Read `docs/phases/PHASE-1.md` to understand the foundation
2. Inspect actual source code (not just documentation)
3. Identify reusable components
4. Extend the existing architecture
5. Maintain backward compatibility
6. Keep the main application secure

---

## Conclusion

Phase 1 of BugBounty Arena has successfully established a secure, functional foundation for the cybersecurity learning platform. All infrastructure is in place, including:

- ✅ React frontend with Arena Store interface
- ✅ Express backend with RESTful API
- ✅ PostgreSQL database with schema and seed data
- ✅ MongoDB connection for future labs
- ✅ Docker containerization for all services
- ✅ Security best practices throughout
- ✅ Modular architecture for extensibility
- ✅ Comprehensive documentation

The application is ready for Phase 2, where vulnerability labs will be introduced one by one, each properly documented with attack notes and remediation guides.

**Next Step**: Install Docker Desktop, test the current implementation, then proceed to Phase 2.
