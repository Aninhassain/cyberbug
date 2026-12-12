# ADR 002: Dual Database Architecture

## Status
Accepted

## Context
BugBounty Arena needs to demonstrate multiple types of vulnerabilities, including:
- SQL injection (requires relational database)
- NoSQL injection (requires document database)
- Different data models for different vulnerability scenarios
- Future extensibility for additional vulnerability types

## Decision
Implement a dual database architecture:
- **PostgreSQL**: Primary relational database for application data
- **MongoDB**: Secondary NoSQL database for document-based vulnerability labs

### PostgreSQL Usage
- Users table (authentication and profiles)
- Products table (e-commerce data)
- Orders table (transaction data)
- Order items table (order details)
- All application-critical data requiring ACID compliance

### MongoDB Usage
- Future NoSQL injection labs
- Document-based vulnerability scenarios
- Flexible schema requirements for specific attack patterns
- Log data and analytics (future)

## Alternatives Considered

### Single Database Approach
1. **PostgreSQL only**: Rejected as cannot demonstrate NoSQL injection vulnerabilities
2. **MongoDB only**: Rejected as SQL injection requires relational database
3. **SQLite only**: Rejected due to limitations and lack of NoSQL capabilities

### Additional Databases
1. **Add Redis**: Rejected as not required for Phase 1 scope
2. **Add MySQL**: Rejected as PostgreSQL provides better JSON support
3. **Add Cassandra**: Rejected as overkill for current requirements

## Consequences

### Positive
- **Comprehensive vulnerability coverage**: Can demonstrate both SQL and NoSQL injection
- **Appropriate tool selection**: Each database used for its strengths
- **Industry relevance**: Both databases widely used in production
- **Learning value**: Students learn multiple database paradigms
- **Future flexibility**: Can add more databases if needed

### Negative
- **Increased complexity**: Two database systems to configure and maintain
- **Resource usage**: Running two databases increases memory/CPU requirements
- **Connection management**: Need to manage two connection pools
- **Backup complexity**: Need backup strategies for both databases

### Risks
- **Connection failures**: Application must handle both database connections gracefully
- **Data consistency**: No cross-database transactions
- **Learning curve**: Users must understand both SQL and NoSQL concepts

## Mitigation Strategies
- Centralized database connection management in `config/database.js`
- Graceful degradation if one database fails
- Clear documentation for each database's purpose
- Separate health checks for each database
- Seed data only for PostgreSQL (MongoDB unused in Phase 1)

## Implementation Details
- PostgreSQL connection via pg library with connection pooling
- MongoDB connection via official MongoDB driver
- Both connections established on application startup
- Graceful shutdown handling for both connections
- Environment-based configuration for connection strings

## References
- PostgreSQL documentation: https://www.postgresql.org/docs/
- MongoDB documentation: https://www.mongodb.com/docs/
