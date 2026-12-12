# Changelog

All notable changes to BugBounty Arena will be documented in this file.

The format is based on [Keep a Changelog](https://keepachangelog.com/en/1.0.0/),
and this project adheres to [Semantic Versioning](https://semver.org/spec/v2.0.0.html).

## [Unreleased]

### Planned
- Phase 3: HTTP Parameter Pollution lab implementation
- Automated testing suite
- Advanced reporting system

## [1.1.0] - 2024-11-28

### Added
- **Open Redirect Vulnerability Lab**
  - First vulnerability lab implementation
  - Vulnerable endpoint at `/api/labs/open-redirect/vulnerable`
  - Secure endpoint at `/api/labs/open-redirect/safe`
  - Lab information endpoint at `/api/labs/open-redirect`
  - Isolated vulnerable code in `server/src/labs/open-redirect/`
  - Both vulnerable and secure implementations for comparison

- **Open Redirect Controller**
  - `openRedirectController.js` with vulnerable and secure endpoints
  - Clear warning messages on vulnerable endpoint
  - Proper error handling

- **Open Redirect Routes**
  - `openRedirectRoutes.js` for lab-specific routing
  - Integrated into main application under `/api/labs/open-redirect`

- **Documentation**
  - `docs/attack-notes/open-redirect.md` - Comprehensive vulnerability documentation
  - `docs/remediation/open-redirect.md` - Detailed remediation guide with multiple approaches
  - `docs/phases/PHASE-2.md` - Complete Phase 2 implementation documentation

### Changed
- **Backend Application**
  - Updated `server/src/app.js` to include open redirect routes
  - Changed server binding from `127.0.0.1` to `0.0.0.0` for Docker compatibility
  - Fixed database seed script to establish connection before seeding

- **Documentation**
  - Updated README.md with Phase 2 status and lab endpoints
  - Added vulnerability lab section to API endpoints documentation

### Fixed
- **Server Binding**: Changed from `127.0.0.1` to `0.0.0.0` to allow Docker to route traffic properly
- **Database Seed Script**: Added database connection initialization before using connection pool

### Security
- **Phase 2 Security Stance**: First intentional vulnerability introduced
- Vulnerable code is isolated to lab directory
- Main application remains secure
- Clear warnings in code and documentation
- Vulnerable endpoint never to be used in production
- Secure implementation provided for comparison and learning

## [1.0.0] - 2024-11-28

### Added
- **Project Foundation**
  - Initial project structure with modular architecture
  - Complete folder structure for frontend, backend, databases, and documentation
  - Docker Compose configuration for containerized deployment
  - Environment variable configuration templates

- **Frontend (React + Vite)**
  - React 19.3.1 with Vite 8.4.0 build system
  - React Router DOM 7.1.1 for client-side routing
  - Axios 1.7.9 for API communication
  - Arena Store e-commerce interface
  - Homepage with feature highlights
  - Product listing page with grid layout
  - Product search functionality
  - Login page with form validation
  - Registration page with password confirmation
  - User dashboard placeholder
  - API health indicator component
  - Navigation bar component
  - Product card component
  - Global CSS styling with responsive design
  - Vite configuration with API proxy

- **Backend (Express + Node.js)**
  - Express 4.21.2 web framework
  - Modular route/controller architecture
  - Health check endpoint (`GET /api/health`)
  - Authentication endpoints (`POST /api/auth/register`, `POST /api/auth/login`, `GET /api/auth/me`)
  - Product endpoints (`GET /api/products`, `GET /api/products/search`, `GET /api/products/:id`)
  - Order endpoints (`GET /api/orders`, `GET /api/orders/all`)
  - User endpoints (`GET /api/users/me`)
  - JWT-based authentication with 24-hour expiration
  - bcrypt password hashing (10 salt rounds)
  - Input validation middleware
  - Centralized error handling middleware
  - Request logging middleware
  - Rate limiting (100 requests per 15 minutes per IP)
  - Helmet.js security headers (CSP disabled for development)
  - CORS configuration
  - EJS template engine setup (for future labs)

- **Database Configuration**
  - PostgreSQL 16-alpine Docker image
  - PostgreSQL schema with users, products, orders, and order_items tables
  - Foreign key relationships with CASCADE delete
  - Performance indexes on key columns
  - MongoDB 8 Docker image
  - MongoDB connection configuration
  - Database connection pooling with pg library
  - Database seed data script
  - 2 seeded users (testuser and admin)
  - 8 seeded products across Electronics and Accessories categories
  - 1 seeded sample order

- **Docker Configuration**
  - Dockerfile for frontend (client)
  - Dockerfile for backend (server)
  - Docker Compose orchestration
  - PostgreSQL service with health checks
  - MongoDB service
  - Server service with dependency management
  - Client service
  - Named Docker volumes for persistent storage
  - Internal Docker network for service communication
  - Localhost binding for all exposed ports (127.0.0.1)
  - Database ports not published to host

- **Security Features**
  - Localhost-only service binding
  - Docker network isolation
  - Database port security (not published)
  - Password hashing with bcrypt
  - JWT token authentication
  - API rate limiting
  - Security headers via Helmet.js
  - CORS restriction to frontend URL
  - Input validation
  - SQL injection prevention (parameterized queries)
  - Centralized error handling
  - Environment variable configuration

- **Documentation**
  - Comprehensive README.md with installation and usage instructions
  - Detailed PHASE-1.md documentation with:
    - Phase objective
    - Features implemented
    - Complete technology stack and versions
    - Project folder structure
    - Architecture explanation
    - Frontend implementation details
    - Backend implementation details
    - API endpoint documentation
    - Database schema and relationships
    - Database connection configuration
    - Docker architecture and configuration
    - Environment variables
    - Dependencies and purposes
    - Important files and responsibilities
    - Commands for installation, start, stop, reset
    - Testing results
    - Known issues and limitations
    - Security considerations
    - Pending tasks
    - Instructions for Phase 2
  - CHANGELOG.md (this file)
  - .gitignore configuration
  - .env.example templates for root, server, and client

- **Lab Structure**
  - Prepared directory structure for 11 vulnerability labs:
    - basics
    - open-redirect
    - parameter-pollution
    - csrf
    - html-injection
    - crlf
    - xss
    - ssti
    - sqli
    - ssrf
    - xxe
  - All lab directories empty (to be populated in future phases)

- **Development Tools**
  - ESLint configuration for frontend
  - .dockerignore files for client and server
  - Package.json scripts for both frontend and backend
  - Node.js --watch for development mode

### Changed
- N/A (initial release)

### Deprecated
- N/A

### Removed
- N/A

### Fixed
- N/A

### Security
- **Phase 1 Security Stance**: No vulnerabilities intentionally introduced
- All code follows security best practices
- Default credentials and secrets documented for production changes
- CSP disabled in development (to be enabled in production)
- HTTP used for local development (HTTPS required for production)

---

## Version History

### 1.0.0 (2024-11-28)
- Initial release
- Secure foundation established
- Infrastructure ready for vulnerability labs
- Complete documentation provided

---

## Future Versions

### 1.1.0 (Planned - Phase 2)
- First vulnerability lab implementation
- Attack notes documentation
- Remediation guides
- Updated phase documentation

### 1.2.0+ (Planned - Phases 3-11)
- Additional vulnerability labs
- Expanded documentation
- Enhanced testing
- Improved reporting system

---

## Notes

- Version 1.0.0 represents the secure foundation only
- Vulnerabilities will be introduced starting from Phase 2
- Each phase will have its own documentation in `docs/phases/`
- Always review phase documentation before making changes
- Never deploy vulnerable code to production
