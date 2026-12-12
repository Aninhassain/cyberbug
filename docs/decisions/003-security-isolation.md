# ADR 003: Security Isolation Strategy

## Status
Accepted

## Context
BugBounty Arena intentionally contains security vulnerabilities for educational purposes. This creates unique security requirements:
- Vulnerabilities must be isolated from production systems
- Application must never be exposed publicly
- Local testing environment must be secure
- Databases must not be accessible from external networks
- Future vulnerability labs must not compromise the main application

## Decision
Implement comprehensive security isolation:

### Network Isolation
- All services bound to localhost (127.0.0.1) only
- Docker internal bridge network for service communication
- Database ports not published to host
- No public exposure of any service

### Container Isolation
- Each service in separate Docker container
- Named Docker volumes for persistent storage
- Internal Docker network (bugbounty-network)
- Service-to-service communication via container names

### Code Isolation
- Vulnerable code isolated to `server/src/labs/` directory
- Main application code remains secure
- Separate routes for vulnerable endpoints
- Clear separation between secure and vulnerable code

### Access Control
- JWT-based authentication for protected endpoints
- Rate limiting on API endpoints
- Input validation on all endpoints
- Security headers via Helmet.js

## Alternatives Considered

### Less Strict Isolation
1. **Publish database ports**: Rejected as security risk
2. **Bind to 0.0.0.0**: Rejected as allows external access
3. **Single container for all services**: Rejected as reduces isolation

### More Strict Isolation
1. **Separate VM for each service**: Rejected as overkill for local testing
2. **Network-level firewall rules**: Rejected as Docker provides sufficient isolation
3. **VPN requirement**: Rejected as adds unnecessary complexity

## Consequences

### Positive
- **Secure by default**: No accidental public exposure
- **Clear boundary**: Vulnerable code clearly separated
- **Safe for local testing**: Can be run safely on developer machines
- **Production-ready foundation**: Secure base for future development
- **Educational value**: Demonstrates security best practices

### Negative
- **No remote access**: Cannot access from other machines on network
- **Docker dependency**: Requires Docker for full isolation
- **Development friction**: Must use Docker or configure local databases
- **Testing limitations**: Cannot test from external tools without port forwarding

### Risks
- **User misconfiguration**: User might change bindings to 0.0.0.0
- **Docker vulnerabilities**: Docker itself may have security issues
- **Container escape**: Theoretical container escape vulnerabilities
- **Local network exposure**: If user changes configuration

## Mitigation Strategies
- Clear documentation warning against changing bindings
- Default configuration enforces localhost binding
- Docker Compose configuration uses 127.0.0.1 explicitly
- Regular Docker updates recommended
- Documentation on security best practices
- Warning banners in application and documentation

## Implementation Details
- Docker Compose binds all ports to 127.0.0.1
- Database ports not published at all
- Internal network named "bugbounty-network"
- Service communication via container names (postgres, mongodb)
- Volumes named for persistence (postgres_data, mongodb_data)
- Lab directories in `server/src/labs/` remain empty in Phase 1

## References
- Docker security best practices: https://docs.docker.com/engine/security/
- OWASP Docker security: https://owasp.org/www-project-docker-security/
