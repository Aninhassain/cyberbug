# ADR 001: Technology Stack Selection

## Status
Accepted

## Context
BugBounty Arena is a cybersecurity learning platform that requires:
- A modern web interface for user interaction
- A backend API for data management
- Multiple database types for different vulnerability scenarios
- Containerization for isolated testing environments
- Template engine support for SSTI vulnerabilities

## Decision
We selected the following technology stack:

### Frontend
- **React 19.3.1**: Modern, component-based UI library with strong ecosystem
- **Vite 8.4.0**: Fast build tool with excellent development experience
- **React Router DOM 7.1.1**: Client-side routing for SPA navigation
- **Axios 1.7.9**: Promise-based HTTP client for API communication

### Backend
- **Node.js >=18.0.0**: Modern JavaScript runtime with ES6+ support
- **Express 4.21.2**: Minimal, flexible web framework
- **PostgreSQL 16**: Robust relational database for application data
- **MongoDB 8**: NoSQL database for document-based vulnerability labs
- **EJS 3.1.10**: Template engine for SSTI and other template vulnerabilities

### Security & Utilities
- **bcryptjs**: Password hashing
- **jsonwebtoken**: JWT token authentication
- **helmet**: Security headers
- **express-rate-limit**: API rate limiting
- **cors**: CORS middleware

### Containerization
- **Docker**: Container runtime
- **Docker Compose**: Multi-container orchestration

## Alternatives Considered

### Frontend Alternatives
1. **Vue.js**: Rejected due to smaller ecosystem and less familiarity
2. **Angular**: Rejected due to complexity and steep learning curve
3. **Next.js**: Rejected as overkill for current requirements

### Backend Alternatives
1. **Python/Flask**: Rejected to maintain JavaScript consistency across stack
2. **NestJS**: Rejected as over-engineered for current needs
3. **Fastify**: Rejected due to smaller ecosystem compared to Express

### Database Alternatives
1. **MySQL instead of PostgreSQL**: Rejected due to PostgreSQL's superior JSON support and advanced features
2. **Redis instead of MongoDB**: Rejected as MongoDB better suits document-based vulnerability scenarios
3. **Single database approach**: Rejected as different vulnerability types require different database paradigms

### Containerization Alternatives
1. **Podman**: Rejected due to Docker's larger ecosystem and better Windows support
2. **Kubernetes**: Rejected as overkill for single-machine local testing

## Consequences

### Positive
- **Consistent JavaScript stack**: Frontend and backend both use JavaScript/TypeScript
- **Modern tooling**: Vite provides fast development experience
- **Flexible database support**: Both SQL and NoSQL for different vulnerability scenarios
- **Strong ecosystem**: Large community and extensive package availability
- **Container isolation**: Docker provides clean, reproducible environments
- **Template engine support**: EJS enables SSTI vulnerability implementation

### Negative
- **Learning curve**: Multiple technologies to learn for beginners
- **Resource usage**: Running multiple containers requires significant system resources
- **Complexity**: Dual database setup adds configuration complexity
- **Maintenance**: Multiple dependencies require ongoing updates

### Risks
- **Dependency updates**: Need to stay current with security patches
- **Docker requirements**: Users must install Docker Desktop manually
- **System resources**: May not run well on lower-spec machines

## Mitigation Strategies
- Provide comprehensive documentation for all technologies
- Use stable, well-maintained package versions
- Document Docker installation requirements clearly
- Provide alternative development mode without Docker
- Monitor for security updates and document upgrade procedures

## References
- React documentation: https://react.dev/
- Vite documentation: https://vite.dev/
- Express documentation: https://expressjs.com/
- PostgreSQL documentation: https://www.postgresql.org/docs/
- MongoDB documentation: https://www.mongodb.com/docs/
