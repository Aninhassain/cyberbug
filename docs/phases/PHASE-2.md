# BugBounty Arena - Phase 2 Documentation

## 1. Phase Objective

Implement the first vulnerability lab: **Open Redirect**. This phase introduces an intentionally vulnerable endpoint to teach students about open redirect attacks, their impact, and how to remediate them.

**Phase 2 Scope:**
- Implement Open Redirect vulnerability lab
- Create both vulnerable and secure implementations for comparison
- Document the vulnerability with attack notes
- Provide comprehensive remediation guide
- Test the vulnerability safely
- Maintain security of the main application

## 2. Features Implemented

### Vulnerability Lab Features
- **Open Redirect Lab**: First vulnerability implementation
- **Vulnerable Endpoint**: `/api/labs/open-redirect/vulnerable` - demonstrates the vulnerability
- **Secure Endpoint**: `/api/labs/open-redirect/safe` - demonstrates proper remediation
- **Lab Info Endpoint**: `/api/labs/open-redirect` - provides lab information and guidance
- **Isolated Code**: Vulnerable code isolated to `server/src/labs/open-redirect/`
- **Comparison Learning**: Both vulnerable and secure implementations provided

### Documentation Features
- **Attack Notes**: Comprehensive documentation of open redirect vulnerability
- **Remediation Guide**: Step-by-step guide to fix the vulnerability
- **Multiple Remediation Options**: Allowlist, relative-only, token-based approaches
- **Testing Instructions**: How to test both vulnerable and secure implementations
- **Best Practices**: Security guidelines for redirect handling

### Backend Features
- **New Controller**: `openRedirectController.js` with vulnerable and secure endpoints
- **New Routes**: `openRedirectRoutes.js` for lab-specific routing
- **Updated App**: Integrated lab routes into main application
- **Modular Structure**: Lab code follows existing architecture patterns

## 3. Complete Technology Stack and Versions

No new dependencies added. Using existing Phase 1 stack:
- **React**: 19.3.1
- **Vite**: 8.4.0
- **Express**: 4.21.2
- **PostgreSQL**: 16-alpine
- **MongoDB**: 8
- **Node.js**: >=18.0.0

## 4. Project Folder Structure

### New Files Added

```
bugbounty-arena/
├── server/
│   ├── src/
│   │   ├── labs/
│   │   │   └── open-redirect/
│   │   │       └── redirect.js           # Vulnerable and secure implementations
│   │   ├── controllers/
│   │   │   └── openRedirectController.js # Lab controller logic
│   │   └── routes/
│   │       └── openRedirectRoutes.js     # Lab route definitions
│   └── src/
│       └── app.js                        # Updated to include lab routes
└── docs/
    ├── attack-notes/
    │   └── open-redirect.md              # Vulnerability documentation
    └── remediation/
        └── open-redirect.md              # Remediation guide
```

### Modified Files

- `server/src/app.js` - Added open redirect routes import and registration

## 5. Architecture Explanation

### Lab Architecture

Open Redirect lab follows the established Phase 1 architecture:

**Separation of Concerns**:
- **Lab Logic**: `server/src/labs/open-redirect/redirect.js` - Contains vulnerable and secure implementations
- **Controller**: `server/src/controllers/openRedirectController.js` - Handles HTTP requests
- **Routes**: `server/src/routes/openRedirectRoutes.js` - Defines API endpoints
- **Integration**: Routes registered in `server/src/app.js` under `/api/labs/open-redirect`

**Isolation Principle**:
- Vulnerable code is isolated to lab directory
- Main application remains secure
- Lab endpoints are clearly marked as vulnerable
- Secure implementation provided for comparison

### Security Architecture

**Localhost Binding**:
- All services bound to 127.0.0.1
- Lab endpoints accessible only locally
- No public exposure

**Clear Warnings**:
- Vulnerable endpoint includes warning in response
- Documentation clearly states educational purpose
- Never to be used in production

## 6. Frontend Implementation Details

No frontend changes in Phase 2. The Arena Store interface remains unchanged from Phase 1.

## 7. Backend Implementation Details

### Lab Implementation (redirect.js)

**Vulnerable Function**:
```javascript
export const vulnerableRedirect = (url) => {
  // VULNERABLE: No validation of the URL before redirecting
  return url;
};
```

**Secure Function**:
```javascript
export const safeRedirect = (url) => {
  const allowedDomains = ['127.0.0.1:3000', '127.0.0.1:5000', 'localhost'];
  
  try {
    const urlObj = new URL(url);
    
    if (!allowedDomains.includes(urlObj.hostname) && 
        !allowedDomains.includes(urlObj.host)) {
      throw new Error('Invalid redirect URL');
    }
    
    return url;
  } catch (error) {
    return '/';
  }
};
```

### Controller Implementation (openRedirectController.js)

**vulnerableRedirectEndpoint**:
- Accepts `url` query parameter
- No validation before returning URL
- Returns JSON with warning about vulnerability
- In production, this would perform `res.redirect(url)`

**safeRedirectEndpoint**:
- Accepts `url` query parameter
- Validates URL using `safeRedirect()` function
- Returns validated URL or safe default
- Demonstrates proper implementation

**redirectInfo**:
- Provides lab information
- Explains vulnerability and remediation
- Lists available endpoints
- Includes OWASP classification

### Route Implementation (openRedirectRoutes.js)

```javascript
router.get('/', redirectInfo);                    // Lab info
router.get('/vulnerable', vulnerableRedirectEndpoint);  // Vulnerable
router.get('/safe', safeRedirectEndpoint);       // Secure
```

### App Integration (app.js)

**Import Added**:
```javascript
import openRedirectRoutes from './routes/openRedirectRoutes.js';
```

**Route Registration**:
```javascript
app.use('/api/labs/open-redirect', openRedirectRoutes);
```

## 8. API Endpoint Documentation

### Lab Information Endpoint

#### GET /api/labs/open-redirect
**Purpose**: Get lab information and available endpoints

**Response**:
```json
{
  "success": true,
  "lab": "Open Redirect",
  "description": "Learn about open redirect vulnerabilities and how to prevent them",
  "endpoints": {
    "vulnerable": {
      "path": "/api/labs/open-redirect/vulnerable",
      "method": "GET",
      "params": { "url": "The URL to redirect to" },
      "warning": "This endpoint is vulnerable - do not use in production"
    },
    "safe": {
      "path": "/api/labs/open-redirect/safe",
      "method": "GET",
      "params": { "url": "The URL to redirect to" },
      "note": "This endpoint is secure - validates URLs before redirecting"
    }
  },
  "vulnerability": {
    "name": "Open Redirect",
    "severity": "Medium",
    "owasp": "A01:2021 - Broken Access Control",
    "description": "...",
    "impact": "..."
  },
  "remediation": {
    "approach": "Allowlist validation",
    "description": "..."
  }
}
```

---

### Vulnerable Endpoint

#### GET /api/labs/open-redirect/vulnerable?url={url}
**Purpose**: Demonstrate open redirect vulnerability

**Query Parameters**:
- `url` (required): The URL to redirect to

**Success Response** (200):
```json
{
  "success": true,
  "message": "Vulnerable redirect endpoint",
  "warning": "This endpoint is vulnerable to open redirect attacks",
  "redirectUrl": "https://evil.com",
  "note": "In a real application, this would perform res.redirect(redirectUrl)"
}
```

**Error Response** (400):
```json
{
  "success": false,
  "error": "URL parameter is required",
  "example": "/api/labs/open-redirect/vulnerable?url=https://example.com"
}
```

**Example Vulnerable Requests**:
```
GET /api/labs/open-redirect/vulnerable?url=https://evil.com
GET /api/labs/open-redirect/vulnerable?url=//evil.com
GET /api/labs/open-redirect/vulnerable?url=javascript:alert(1)
```

---

### Secure Endpoint

#### GET /api/labs/open-redirect/safe?url={url}
**Purpose**: Demonstrate secure redirect implementation remediation

**Query Parameters**:
- `url` (required): The URL to redirect to

**Success Response** (200):
```json
{
  "success": true,
  "message": "Secure redirect endpoint",
  "redirectUrl": "https://127.0.0.1:3000/dashboard",
  "note": "This endpoint validates the redirect URL before use"
}
```

**Blocked Redirect Response** (200):
```json
{
  "success": true,
  "message": "Secure redirect endpoint",
  "redirectUrl": "/",
  "note": "This endpoint validates the redirect URL before use"
}
```

**Example Secure Requests**:
```
GET /api/labs/open-redirect/safe?url=https://127.0.0.1:3000/dashboard
GET /api/labs/open-redirect/safe?url=/dashboard
GET /api/labs/open-redirect/safe?url=https://evil.com  // Returns "/"
```

## 9. Database Schema and Relationships

No database changes in Phase 2. Using existing Phase 1 schema.

## 10. Database Connection Configuration

No database configuration changes in Phase 2. Using existing Phase 1 configuration.

## 11. Docker Architecture and Configuration

No Docker changes in Phase 2. Using existing Phase 1 Docker configuration.

**Note**: Server was rebuilt to include new lab code:
```powershell
docker-compose up -d --build server
```

## 12. Environment Variables

No environment variable changes in Phase 2. Using existing Phase 1 configuration.

## 13. Dependencies Installed and Their Purposes

No new dependencies added in Phase 2. Using existing Phase 1 dependencies.

## 14. Important Files and Their Responsibilities

### New Files

| File | Purpose |
|------|---------|
| `server/src/labs/open-redirect/redirect.js` | Contains vulnerable and secure redirect implementations |
| `server/src/controllers/openRedirectController.js` | Handles HTTP requests for open redirect lab |
| `server/src/routes/openRedirectRoutes.js` | Defines API routes for open redirect lab |
| `docs/attack-notes/open-redirect.md` | Comprehensive vulnerability documentation |
| `docs/remediation/open-redirect.md` | Step-by-step remediation guide |

### Modified Files

| File | Changes |
|------|---------|
| `server/src/app.js` | Added open redirect routes import and registration |

## 15. Commands to Install, Start, Stop, and Reset

No new commands. Using existing Phase 1 commands.

**Rebuild Server (after code changes)**:
```powershell
docker-compose up -d --build server
```

## 16. Testing Performed and Results

### Vulnerability Testing

| Test | Status | Details |
|------|--------|---------|
| Lab Info Endpoint | PASS | Returns lab information correctly |
| Vulnerable Endpoint - Malicious URL | PASS | Accepts https://evil.com without validation |
| Vulnerable Endpoint - Protocol-Relative | PASS | Accepts //evil.com without validation |
| Secure Endpoint - Malicious URL | PASS | Blocks https://evil.com, returns "/" |
| Secure Endpoint - Safe URL | PASS | Allows https://127.0.0.1:3000/dashboard |
| Secure Endpoint - Relative Path | PASS | Allows /dashboard |

### Test Commands

```powershell
# Get lab info
curl -UseBasicParsing http://127.0.0.1:5000/api/labs/open-redirect

# Test vulnerable endpoint with malicious URL
curl -UseBasicParsing "http://127.0.0.1:5000/api/labs/open-redirect/vulnerable?url=https://evil.com"
# Result: Returns {"redirectUrl":"https://evil.com"} - VULNERABLE

# Test secure endpoint with malicious URL
curl -UseBasicParsing "http://127.0.0.1:5000/api/labs/open-redirect/safe?url=https://evil.com"
# Result: Returns {"redirectUrl":"/"} - SECURE

# Test secure endpoint with safe URL
curl -UseBasicParsing "http://127.0.0.1:5000/api/labs/open-redirect/safe?url=https://127.0.0.1:3000/dashboard"
# Result: Returns the safe URL - SECURE
```

## 17. Known Issues and Limitations

### Current Limitations

1. **No Frontend Integration**: Lab endpoints are API-only, no UI component yet
2. **No Actual Redirect**: Endpoints return JSON instead of actual HTTP redirects for safety
3. **No Authentication**: Lab endpoints don't require authentication (for easier testing)
4. **No Rate Limiting**: Lab endpoints bypass rate limiting for testing purposes

### Security Considerations

1. **Vulnerable Endpoint Isolated**: Vulnerable code is clearly marked and isolated
2. **Localhost Only**: All services bound to localhost, no public exposure
3. **Educational Purpose Only**: Clear warnings in code and documentation
4. **Never Deploy to Production**: Vulnerable endpoint must never be used in production

## 18. Security Considerations

### Phase 2 Security Stance

**IMPORTANT**: Phase 2 introduces the first intentional vulnerability. However:

- Vulnerability is isolated to lab directory
- Main application remains secure
- Vulnerable endpoint clearly marked
- Secure implementation provided for comparison
- Comprehensive documentation provided
- Never to be deployed to production

### Vulnerability Details

**Vulnerability**: Open Redirect (CWE-601)
**Severity**: Medium
**OWASP**: A01:2021 - Broken Access Control
**Impact**: Can redirect users to phishing sites, steal credentials

### Remediation

The secure endpoint demonstrates proper remediation using allowlist validation. See `docs/remediation/open-redirect.md` for comprehensive remediation guide.

## 19. Pending Tasks

### Immediate Tasks (Before Phase 3)

1. **Frontend Integration**: Add UI component to test the lab from the browser
2. **Authentication**: Consider adding authentication to lab endpoints
3. **Rate Limiting**: Add rate limiting to lab endpoints
4. **Actual Redirect**: Consider implementing actual HTTP redirects for realistic testing

### Future Phase Tasks

1. **Phase 3**: Implement second vulnerability lab (HTTP Parameter Pollution)
2. **Phase 4-11**: Implement remaining vulnerability labs
3. **Frontend Lab Interface**: Create dedicated UI for vulnerability labs
4. **Progress Tracking**: Track which labs have been completed
5. **Scoring System**: Add scoring for vulnerability discovery and remediation

## 20. Instructions for Continuing into Phase 3

### Pre-Phase 3 Checklist

Before starting Phase 3, ensure:

1. ✅ Open Redirect lab is tested and understood
2. ✅ Attack notes are reviewed
3. ✅ Remediation guide is understood
4. ✅ Vulnerable endpoint is tested with various payloads
5. ✅ Secure endpoint is tested and verified
6. ✅ Documentation is complete and accurate

### Phase 3 Starting Point

**Current State**:
- First vulnerability lab implemented
- Documentation complete
- Testing performed
- Pattern established for future labs

**Phase 3 Objective**:
- Implement HTTP Parameter Pollution (HPP) lab
- Follow the same pattern as Open Redirect lab
- Create vulnerable and secure implementations
- Document the vulnerability
- Provide remediation guide

### Implementation Steps for Phase 3

1. **Read This Documentation**: Review this PHASE-2.md to understand the pattern
2. **Choose Lab Directory**: Use `server/src/labs/parameter-pollution/`
3. **Implement Vulnerable Code**: Create vulnerable HPP implementation
4. **Implement Secure Code**: Create secure HPP implementation
5. **Create Controller**: Add HPP controller in `server/src/controllers/`
6. **Create Routes**: Add HPP routes in `server/src/routes/`
7. **Update App**: Register routes in `server/src/app.js`
8. **Document Vulnerability**: Create attack notes in `docs/attack-notes/`
9. **Create Remediation Guide**: Add remediation guide in `docs/remediation/`
10. **Test Vulnerability**: Test with various HPP payloads
11. **Create PHASE-3.md**: Document Phase 3 implementation
12. **Update README.md**: Add Phase 3 information
13. **Update CHANGELOG.md**: Record Phase 3 changes

### Code Reuse Guidelines

When implementing Phase 3:

1. **Follow Open Redirect Pattern**: Use the same structure as Open Redirect lab
2. **Reuse Middleware**: Use existing middleware where appropriate
3. **Maintain Isolation**: Keep vulnerable code in lab directory
4. **Provide Secure Version**: Always include secure implementation
5. **Document Everything**: Every vulnerability needs attack notes and remediation

### Architecture Decisions

Before making significant changes in Phase 3:

1. Consider if the change affects the main application
2. Keep vulnerable code isolated
3. Maintain security of non-lab endpoints
4. Document any new patterns or approaches
5. Create ADR if making architectural decisions

### Testing Requirements for Phase 3

1. **Vulnerability Verification**: Confirm HPP vulnerability exists
2. **Payload Testing**: Test with various HPP payloads
3. **Remediation Verification**: Confirm secure implementation prevents HPP
4. **Documentation Accuracy**: Verify documentation matches implementation

### File Modifications Expected in Phase 3

Likely files to modify:
- `server/src/labs/parameter-pollution/` - Add lab implementation
- `server/src/controllers/` - Add HPP controller
- `server/src/routes/` - Add HPP routes
- `server/src/app.js` - Register HPP routes
- `docs/attack-notes/` - Add HPP documentation
- `docs/remediation/` - Add HPP remediation guide
- `docs/phases/PHASE-3.md` - Create Phase 3 documentation
- `README.md` - Update with Phase 3 info
- `CHANGELOG.md` - Record Phase 3 changes

### Communication with Previous Phases

Phase 3 should:
1. Read `docs/phases/PHASE-1.md` for foundation understanding
2. Read `docs/phases/PHASE-2.md` for lab implementation pattern
3. Follow the Open Redirect lab pattern
4. Maintain consistency with existing architecture
5. Keep the main application secure
6. Document all changes

## Conclusion

Phase 2 of BugBounty Arena has successfully implemented the first vulnerability lab - Open Redirect. The lab includes:

- ✅ Vulnerable implementation demonstrating the vulnerability
- ✅ Secure implementation demonstrating proper remediation
- ✅ Comprehensive attack notes documentation
- ✅ Detailed remediation guide with multiple approaches
- ✅ Testing verification of both vulnerable and secure endpoints
- ✅ Clear isolation of vulnerable code
- ✅ Pattern established for future vulnerability labs

The application is ready for Phase 3, where HTTP Parameter Pollution will be implemented following the same pattern.

**Next Step**: Implement Phase 3 (HTTP Parameter Pollution) following the Open Redirect lab pattern.
