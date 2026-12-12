# Open Redirect Remediation Guide

## Vulnerability Summary

**Vulnerability**: Open Redirect (CWE-601)
**Severity**: Medium
**Location**: `/api/labs/open-redirect/vulnerable`
**Affected Code**: `server/src/labs/open-redirect/redirect.js`

## Vulnerable Code

```javascript
// VULNERABLE IMPLEMENTATION
export const vulnerableRedirect = (url) => {
  // VULNERABLE: No validation of the URL before redirecting
  return url;
};
```

## Remediation

### Option 1: Allowlist Validation (Recommended)

```javascript
// SECURE IMPLEMENTATION
export const safeRedirect = (url) => {
  const allowedDomains = ['127.0.0.1:3000', '127.0.0.1:5000', 'localhost'];
  
  try {
    const urlObj = new URL(url);
    
    // Check if the domain is in the allowlist
    if (!allowedDomains.includes(urlObj.hostname) && 
        !allowedDomains.includes(urlObj.host)) {
      throw new Error('Invalid redirect URL');
    }
    
    return url;
  } catch (error) {
    // If URL parsing fails or domain not allowed, redirect to home
    return '/';
  }
};
```

**How it works**:
1. Parse the URL using the URL constructor
2. Extract the hostname from the URL
3. Check if the hostname is in the allowlist
4. If not in allowlist, redirect to a safe default page
5. If URL parsing fails, redirect to safe default page

**Advantages**:
- Explicit control over allowed destinations
- Prevents redirects to any untrusted domain
- Easy to maintain and audit

**Disadvantages**:
- Requires maintaining an allowlist
- May be restrictive for some use cases

---

### Option 2: Relative Redirects Only

```javascript
export const safeRedirect = (url) => {
  // Only allow relative paths
  if (url.startsWith('/')) {
    return url;
  }
  
  // Reject absolute URLs
  return '/';
};
```

**How it works**:
1. Check if the URL starts with `/` (relative path)
2. If yes, allow the redirect
3. If no, redirect to safe default page

**Advantages**:
- Simple implementation
- No allowlist maintenance
- Prevents all external redirects

**Disadvantages**:
- Cannot redirect to external trusted sites
- May not work for all use cases

---

### Option 3: Token-Based Validation

```javascript
import crypto from 'crypto';

function generateRedirectToken(url) {
  const secret = process.env.REDIRECT_SECRET;
  const token = crypto
    .createHmac('sha256', secret)
    .update(url)
    .digest('hex');
  return token;
}

function validateRedirectToken(url, token) {
  const expectedToken = generateRedirectToken(url);
  return crypto.timingSafeEqual(
    Buffer.from(token),
    Buffer.from(expectedToken)
  );
}

export const safeRedirect = (url, token) => {
  if (validateRedirectToken(url, token)) {
    return url;
  }
  return '/';
};
```

**How it works**:
1. Generate a cryptographic token for each redirect URL
2. Include the token in the redirect request
3. Validate the token before performing redirect
4. Use timing-safe comparison to prevent timing attacks

**Advantages**:
- Cryptographically secure
- Prevents URL tampering
- Can allow external URLs with proper tokens

**Disadvantages**:
- More complex implementation
- Requires token generation and validation
- May impact user experience

---

### Option 4: Framework-Specific Solutions

#### Express.js with express-validator

```javascript
import { body, validationResult } from 'express-validator';

app.get('/redirect', 
  body('url').isURL().custom((value) => {
    const allowedDomains = ['example.com', 'trusted.com'];
    const urlObj = new URL(value);
    return allowedDomains.includes(urlObj.hostname);
  }),
  (req, res) => {
    const errors = validationResult(req);
    if (!errors.isEmpty()) {
      return res.redirect('/default');
    }
    res.redirect(req.body.url);
  }
);
```

#### React with Next.js

```javascript
import { useRouter } from 'next/navigation';

function RedirectButton({ url }) {
  const router = useRouter();
  
  const allowedDomains = ['example.com'];
  
  const handleClick = () => {
    try {
      const urlObj = new URL(url);
      if (allowedDomains.includes(urlObj.hostname)) {
        router.push(url);
      } else {
        router.push('/default');
      }
    } catch {
      router.push('/default');
    }
 };
  
  return <button onClick={handleClick}>Redirect</button>;
}
```

---

## Implementation Steps

### Step 1: Identify All Redirect Points

Search your codebase for redirect functionality:
- `res.redirect()`
- `window.location`
- `response.sendRedirect()`
- `header("Location: ...")`

### Step 2: Classify Redirect Types

- **Internal redirects**: Always safe (relative paths)
- **External redirects**: Require validation
- **User-controlled redirects**: Highest risk

### Step 3: Apply Appropriate Validation

For each redirect:
1. Determine if it's user-controlled
2. If yes, apply allowlist validation
3. If no, consider if validation is still needed
4. Implement the chosen remediation

### Step 4: Test Remediation

```bash
# Test with malicious URLs
curl "https://example.com/redirect?url=https://evil.com"
curl "https://example.com/redirect?url=//evil.com"
curl "https://example.com/redirect?url=javascript:alert(1)"

# Verify safe redirects still work
curl "https://example.com/redirect?url=/dashboard"
curl "https://example.com/redirect?url=https://trusted.com"
```

### Step 5: Deploy and Monitor

1. Deploy the fix to staging
2. Perform regression testing
3. Monitor for unexpected redirect failures
4. Deploy to production
5. Monitor logs for redirect attempts

---

## Testing the Fix

### Unit Tests

```javascript
describe('safeRedirect', () => {
  it('should allow redirects to allowed domains', () => {
    const result = safeRedirect('https://127.0.0.1:3000/dashboard');
    expect(result).toBe('https://127.0.0.1:3000/dashboard');
  });
  
  it('should block redirects to disallowed domains', () => {
    const result = safeRedirect('https://evil.com');
    expect(result).toBe('/');
  });
  
  it('should allow relative redirects', () => {
    const result = safeRedirect('/dashboard');
    expect(result).toBe('/dashboard');
  });
  
  it('should handle invalid URLs', () => {
    const result = safeRedirect('not-a-url');
    expect(result).toBe('/');
  });
});
```

### Integration Tests

```javascript
describe('Redirect API', () => {
  it('should reject malicious redirect', async () => {
    const response = await request(app)
      .get('/api/labs/open-redirect/safe')
      .query({ url: 'https://evil.com' });
    
    expect(response.body.redirectUrl).toBe('/');
  });
  
  it('should allow safe redirect', async () => {
    const response = await request(app)
      .get('/api/labs/open-redirect/safe')
      .query({ url: 'https://127.0.0.1:3000/dashboard' });
    
    expect(response.body.redirectUrl).toBe('https://127.0.0.1:3000/dashboard');
  });
});
```

---

## Best Practices

### 1. Default to Safe Behavior
- Always validate before redirecting
- Use safe defaults when validation fails
- Never trust user input implicitly

### 2. Use HTTP Status Codes Appropriately
- Use `302 Found` for temporary redirects
- Use `301 Moved Permanently` only for permanent redirects
- Avoid caching redirects that may change

### 3. Log Redirect Attempts
```javascript
app.get('/redirect', (req, res) => {
  const { url } = req.query;
  
  // Log the redirect attempt
  console.log(`Redirect attempt: ${url} from ${req.ip}`);
  
  // Validate and redirect
  const safeUrl = validateRedirect(url);
  res.redirect(safeUrl);
});
```

### 4. Rate Limit Redirect Endpoints
```javascript
import rateLimit from 'express-rate-limit';

const redirectLimiter = rateLimit({
  windowMs: 15 * 60 * 1000, // 15 minutes
  max: 100, // Limit each IP to 100 requests per windowMs
  message: 'Too many redirect attempts'
});

app.get('/redirect', redirectLimiter, (req, res) => {
  // Redirect logic
});
```

### 5. Educate Developers
- Document redirect security requirements
- Include security checks in code review
- Provide examples of vulnerable vs secure code

---

## Common Mistakes

### Mistake 1: Checking Protocol Only
```javascript
// WRONG: Only checks if URL starts with https://
if (url.startsWith('https://')) {
  res.redirect(url);
}
```
**Why it's wrong**: Attacker can use `https://evil.com`

### Mistake 2: Checking Domain Substring
```javascript
// WRONG: Checks if domain contains trusted string
if (url.includes('example.com')) {
  res.redirect(url);
}
```
**Why it's wrong**: Attacker can use `evil-example.com`

### Mistake 3: No Validation on Internal Redirects
```javascript
// WRONG: Assumes internal redirects are safe
if (url.startsWith('/')) {
  res.redirect(url);
}
```
**Why it's wrong**: Attacker can use `//evil.com` which is treated as relative

### Mistake 4: Client-Side Validation Only
```javascript
// WRONG: Only validates in browser
function validateUrl(url) {
  // Validation logic
}
```
**Why it's wrong**: Attacker can bypass client-side validation

---

## References

- [OWASP Open Redirect Prevention](https://cheatsheetseries.owasp.org/cheatsheets/Unvalidated_Redirects_and_Forwards_Cheat_Sheet.html)
- [CWE-601: URL Redirection to Untrusted Site](https://cwe.mitre.org/data/definitions/601.html)
- [PortSwigger: Open Redirect](https://portswigger.net/web-security/ssrf)
