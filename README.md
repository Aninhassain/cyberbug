# BugBounty Arena

A deliberately vulnerable web application and isolated security testing laboratory designed to teach practical web application security and bug bounty hunting.

**⚠️ IMPORTANT WARNING**: This application contains intentional security vulnerabilities for educational purposes only. Never deploy this application to a public server. Use only in an isolated local testing environment for authorized security education.

## 🎯 Learning Objectives

BugBounty Arena is designed to teach you how to identify, exploit, and remediate common web application vulnerabilities through hands-on practice. The project covers 11 vulnerability categories:

1. Bug Bounty Basics
2. Open Redirect
3. HTTP Parameter Pollution (HPP)
4. Cross-Site Request Forgery (CSRF)
5. HTML Injection and Content Spoofing
6. Carriage Return Line Feed (CRLF) Injection
7. Cross-Site Scripting (XSS)
8. Server-Side Template Injection (SSTI)
9. SQL Injection
10. Server-Side Request Forgery (SSRF)
11. XML External Entity (XXE)

## 🛠️ Technology Stack

### Frontend
- **React 19.3.1** - UI library
- **Vite 8.4.0** - Build tool and dev server
- **React Router DOM 7.1.1** - Client-side routing
- **Axios 1.7.9** - HTTP client

### Backend
- **Node.js** (>=18.0.0) - Runtime environment
- **Express 4.21.2** - Web framework
- **PostgreSQL 16** - Primary relational database
- **MongoDB 8** - Secondary NoSQL database
- **EJS 3.1.10** - Template engine (for future labs)
- **JWT** - Authentication
- **bcryptjs** - Password hashing

### Containerization
- **Docker** - Container runtime
- **Docker Compose** - Multi-container orchestration

## 📋 Prerequisites

### Required Software
- **Node.js** >= 18.0.0
- **npm** (comes with Node.js)
- **Docker Desktop** (for containerized deployment)
- **Git** (for version control)
- **Burp Suite Community Edition** (for manual security testing)

### Operating System
- Windows 10/11
- macOS
- Linux (Ubuntu/Debian recommended)

## 🚀 Installation

### Step 1: Clone the Repository

```bash
git clone <repository-url>
cd bugbounty-arena
```

### Step 2: Install Dependencies

#### Frontend Dependencies
```powershell
cd client
npm install
```

#### Backend Dependencies
```powershell
cd server
npm install
```

### Step 3: Configure Environment Variables

Copy the environment example files and configure them:

```powershell
# Root directory
copy .env.example .env

# Server directory
cd server
copy .env.example .env

# Client directory
cd client
copy .env.example .env
```

Edit the `.env` files to set your preferred configuration. For local development, the defaults should work fine.

**IMPORTANT**: Change the default passwords and JWT secrets before any production deployment (though this should never be deployed to production).

## 🐳 Docker Setup (Recommended)

### Start All Services

```powershell
docker-compose up -d
```

This will start:
- PostgreSQL database
- MongoDB database
- Express backend server (http://127.0.0.1:5000)
- React frontend (http://127.0.0.1:3000)

### View Logs

```powershell
# All services
docker-compose logs -f

# Specific service
docker-compose logs -f server
docker-compose logs -f client
```

### Stop Services

```powershell
docker-compose down
```

### Complete Reset (Remove Volumes)

```powershell
docker-compose down -v
```

### Rebuild Services

```powershell
docker-compose build
docker-compose up -d
```

## 💻 Development Mode (Without Docker)

### Start PostgreSQL and MongoDB

You need to have PostgreSQL and MongoDB installed locally, or use Docker for just the databases:

```powershell
# Start only databases
docker-compose up -d postgres mongodb
```

### Start Backend

```powershell
cd server
npm start
# Or for development with auto-reload:
npm run dev
```

### Seed Database

```powershell
cd server
npm run seed
```

### Start Frontend

```powershell
cd client
npm run dev
```

## 🌐 Application URLs

Once running, access the application at:

- **Frontend**: http://127.0.0.1:3000
- **Backend API**: http://127.0.0.1:5000
- **API Health Check**: http://127.0.0.1:5000/api/health

## 📁 Project Architecture

```
bugbounty-arena/
├── client/                 # React Frontend
│   ├── src/
│   │   ├── components/     # Reusable components
│   │   ├── pages/          # Page components
│   │   ├── services/       # API service layer
│   │   ├── hooks/          # Custom React hooks
│   │   └── styles/         # Global styles
│   └── Dockerfile
│
├── server/                 # Express Backend
│   ├── src/
│   │   ├── config/         # Database configuration
│   │   ├── controllers/    # Route controllers
│   │   ├── routes/         # API routes
│   │   ├── middleware/     # Express middleware
│   │   ├── labs/           # Vulnerability labs
│   │   └── views/          # EJS templates
│   └── Dockerfile
│
├── database/              # Database files
├── docs/                   # Documentation
│   ├── phases/            # Phase documentation
│   ├── architecture/      # Architecture docs
│   ├── attack-notes/      # Vulnerability documentation
│   ├── remediation/       # Remediation guides
│   └── decisions/         # Architecture decision records
│
└── docker-compose.yml     # Docker orchestration
```

## 🔧 Development Workflow

### Adding a New Vulnerability Lab

1. Create lab directory in `server/src/labs/[vulnerability-name]/`
2. Implement vulnerable code following existing patterns
3. Add API routes in `server/src/routes/`
4. Add controllers in `server/src/controllers/`
5. Document the vulnerability in `docs/attack-notes/`
6. Create remediation guide in `docs/remediation/`
7. Update phase documentation in `docs/phases/`
8. Test the vulnerability safely
9. Update README.md and CHANGELOG.md

### Code Structure Guidelines

- **Routes**: Define API endpoints
- **Controllers**: Implement business logic
- **Middleware**: Handle cross-cutting concerns (auth, validation, logging)
- **Labs**: Isolate vulnerable code to lab directories
- **Documentation**: Document every vulnerability with attack notes and remediation

### Security Principles

- **Isolation**: Keep vulnerable code isolated in lab directories
- **Documentation**: Every vulnerability must be documented
- **Remediation**: Provide clear remediation guides
- **Local Only**: Never expose vulnerable services publicly
- **Responsible Use**: For authorized educational purposes only

## 📊 Current Phase Status

### Phase 1: Foundation ✅ (Complete)

**Status**: Complete

**Implemented**:
- ✅ React frontend with Arena Store interface
- ✅ Express backend with RESTful API
- ✅ PostgreSQL database with schema and seed data
- ✅ MongoDB connection for future labs
- ✅ Docker containerization
- ✅ Authentication system (JWT)
- ✅ Product management system
- ✅ Order management system
- ✅ Security best practices (no vulnerabilities introduced)

**Documentation**: See `docs/phases/PHASE-1.md` for complete details.

### Phase 2: Open Redirect Lab ✅ (Complete)

**Status**: Complete

**Implemented**:
- ✅ Open Redirect vulnerability lab
- ✅ Vulnerable endpoint (`/api/labs/open-redirect/vulnerable`)
- ✅ Secure endpoint (`/api/labs/open-redirect/safe`)
- ✅ Lab information endpoint (`/api/labs/open-redirect`)
- ✅ Comprehensive attack notes documentation
- ✅ Detailed remediation guide
- ✅ Testing verification

**Documentation**: See `docs/phases/PHASE-2.md` for complete details.

### Phase 3: HTTP Parameter Pollution Lab 🔄 (Next)

**Status**: Not started

**Planned**: Implement HTTP Parameter Pollution vulnerability lab

## 📚 Documentation

### Phase Documentation
- `docs/phases/PHASE-1.md` - Foundation phase details
- `docs/phases/PHASE-2.md` - Open Redirect lab details
- Future phases will be added as completed

### Architecture Documentation
- `docs/architecture/` - Architecture diagrams and explanations

### Vulnerability Documentation
- `docs/attack-notes/open-redirect.md` - Open Redirect vulnerability documentation
- `docs/remediation/open-redirect.md` - Open Redirect remediation guide
- Future vulnerability docs will be added as completed

### Decision Records
- `docs/decisions/` - Architecture Decision Records (ADRs)

## 🔍 API Endpoints

### Health
- `GET /api/health` - System health check

### Vulnerability Labs
- `GET /api/labs/open-redirect` - Open Redirect lab information
- `GET /api/labs/open-redirect/vulnerable?url={url}` - Vulnerable redirect endpoint
- `GET /api/labs/open-redirect/safe?url={url}` - Secure redirect endpoint

### Authentication
- `POST /api/auth/register` - User registration
- `POST /api/auth/login` - User login
- `GET /api/auth/me` - Get current user (authenticated)

### Products
- `GET /api/products` - Get all products
- `GET /api/products/search?q=query` - Search products
- `GET /api/products/:id` - Get specific product

### Orders
- `GET /api/orders` - Get user's orders (authenticated)
- `GET /api/orders/all` - Get all orders (authenticated)

### Users
- `GET /api/users/me` - Get user profile (authenticated)

For detailed API documentation, see `docs/phases/PHASE-1.md`.

## 🧪 Testing

### Manual Testing with Burp Suite

1. **Install Burp Suite Community Edition**
2. **Configure Browser Proxy**:
   - Set browser proxy to 127.0.0.1:8080
   - Install Burp CA certificate in browser
3. **Intercept Requests**:
   - Enable intercept in Burp Proxy
   - Make requests through the application
   - Analyze and modify requests
4. **Test Vulnerabilities**:
   - Follow attack notes in `docs/attack-notes/`
   - Attempt to exploit documented vulnerabilities
   - Verify remediation steps

### Automated Testing

Automated tests will be added in future phases. Currently, manual testing with Burp Suite is recommended.

## 🛡️ Security Considerations

### Phase 1 Security

**Phase 1 is a secure foundation** - no vulnerabilities have been intentionally introduced. All code follows security best practices:

- Password hashing with bcrypt
- JWT-based authentication
- Input validation
- SQL injection prevention (parameterized queries)
- Rate limiting
- Security headers (Helmet.js)
- Localhost-only binding
- Docker network isolation

### Future Phases

Starting from Phase 2, vulnerabilities will be intentionally introduced for educational purposes. These vulnerabilities:

- Are isolated to lab directories
- Are documented with attack notes
- Include remediation guides
- Must never be deployed publicly
- Are for authorized local testing only

### Production Deployment

**NEVER deploy this application to production with vulnerabilities active.**

If you wish to deploy a secure version based on this foundation:

1. Remove all vulnerable lab code
2. Change all default passwords and secrets
3. Enable Content Security Policy
4. Implement HTTPS
5. Add comprehensive testing
6. Follow OWASP guidelines

## 🤝 Contributing

This is a personal learning project. Contributions are not currently accepted.

## 📄 License

This project is for educational purposes only. See LICENSE file for details.

## ⚠️ Disclaimer

This application contains intentional security vulnerabilities for educational purposes only. The authors are not responsible for any misuse of this application. Use only in an isolated local testing environment for authorized security education.

## 📞 Support

For issues or questions:
1. Check the documentation in `docs/`
2. Review the phase documentation in `docs/phases/`
3. Consult the attack notes and remediation guides

## 🗺️ Roadmap

- [x] Phase 1: Secure Foundation
- [ ] Phase 2: First Vulnerability Lab
- [ ] Phase 3: Second Vulnerability Lab
- [ ] ... (continuing through all 11 vulnerabilities)
- [ ] Automated Testing Suite
- [ ] Advanced Reporting System

---

**Happy Learning! 🎓**
