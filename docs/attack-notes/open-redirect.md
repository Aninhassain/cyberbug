# Open Redirect Vulnerability

## Overview

An **Open Redirect** vulnerability occurs when a web application accepts user-controlled input that specifies a URL to which the user is redirected, without proper validation. This allows attackers to redirect users to malicious websites.

## OWASP Classification

- **OWASP Top 10 (2021)**: A01:2021 - Broken Access Control
- **Severity**: Medium
- **CWE**: CWE-601: URL Redirection to Untrusted Site ('Open Redirect')

## How It Works

### Vulnerable Pattern

```javascript
// VULNERABLE CODE
app.get('/redirect', (req, res) => {
  const { url } = req.query;
  res.redirect(url); // No validation!
});
```

### Attack Scenario

1. Attacker crafts a malicious URL:
   ```
   https://example.com/redirect?url=https://evil.com/phishing
   ```

2. Attacker sends this link to victims via email, social media, etc.

3. Victim clicks the link, trusting the legitimate domain (example.com)

4. Application redirects victim to evil.com without warning

5. Victim is presented with a phishing page that looks like the legitimate site

## Impact

### Phishing Attacks
- Attackers can create convincing phishing URLs using trusted domains
- Users are more likely to click links from trusted domains
- Can steal credentials, session tokens, or personal information

### Credential Theft
- Redirect users to fake login pages
- Capture usernames and passwords
- Use stolen credentials to compromise accounts

### Malware Distribution
- Redirect users to sites hosting malware
- Drive-by downloads
- Exploit kit delivery

### SEO Spam
- Use open redirects to boost malicious site rankings
- Redirect legitimate traffic to spam sites

## Real-World Examples

### Example 1: Login Redirect
```
https://example.com/login?redirect=https://evil.com
```
After login, user is redirected to evil.com instead of dashboard.

### Example 2: Language Selection
```
https://example.com/change-lang?lang=en&return=https://evil.com
```
After changing language, user is redirected to evil.com.

### Example 3: External Link Tracking
```
https://example.com/out?url=https://evil.com
```
Application redirects to external URL without validation.

## Testing for Open Redirect

### Manual Testing

1. **Identify redirect parameters**:
   - Look for parameters like: `url`, `redirect`, `return`, `next`, `goto`, `link`
   - Check login pages, logout pages, language selection

2. **Test with external domains**:
   ```
   /redirect?url=https://evil.com
   /redirect?url=//evil.com
   /redirect?url=\\evil.com
   ```

3. **Test with protocol-relative URLs**:
   ```
   /redirect?url=//evil.com
   /redirect?url=/\\/evil.com
   ```

4. **Test with data URLs**:
   ```
   /redirect?url=data:text/html,<script>alert(1)</script>
   ```

5. **Test with JavaScript URLs**:
   ```
   /redirect?url=javascript:alert(1)
   ```

### Automated Testing

```bash
# Using curl
curl -L "https://example.com/redirect?url=https://evil.com"

# Check if final URL is evil.com
```

## Exploitation Techniques

### Basic Open Redirect
```
https://example.com/redirect?url=https://evil.com
```

### Protocol-Relative
```
https://example.com/redirect?url=//evil.com
```

### Backslash Bypass
```
https://example.com/redirect?url=\evil.com
```

### URL Encoding
```
https://example.com/redirect?url=https%3A%2F%2Fevil.com
```

### Double Encoding
```
https://example.com/redirect?url=https%253A%252F%252Fevil.com
```

### CRLF Injection
```
https://example.com/redirect?url=https://evil.com%0d%0aLocation:%20evil.com
```

## Bug Bounty Context

### Common Targets
- Login/logout redirect parameters
- OAuth callback URLs
- Password reset links
- Email verification links
- Language selection pages
- External link tracking

### Report Format

```
**Vulnerability**: Open Redirect
**Endpoint**: /api/labs/open-redirect/vulnerable
**Parameter**: url
**Payload**: https://evil.com
**Impact**: Can redirect users to phishing sites
**Severity**: Medium
```

### Payout Ranges
- Low severity programs: $50 - $100
- Medium severity programs: $100 - $500
- High severity programs: $500 - $1,000+

## Prevention

### Allowlist Validation
```javascript
const allowedDomains = ['example.com', 'trusted-partner.com'];

function validateRedirect(url) {
  const urlObj = new URL(url);
  if (allowedDomains.includes(urlObj.hostname)) {
    return url;
  }
  return '/default-page';
}
```

### Relative Redirects Only
```javascript
// Only allow relative paths
function validateRedirect(url) {
  if (url.startsWith('/')) {
    return url;
  }
  return '/default-page';
}
```

### Use Redirect Codes
```javascript
// Use 302 Found instead of 301 Moved Permanently
// This prevents caching of malicious redirects
res.redirect(302, url);
```

### Token-Based Validation
```javascript
// Generate a token for each redirect
const redirectToken = generateToken(url);
// Validate token before redirecting
if (validateToken(req.query.token, url)) {
  res.redirect(url);
}
```

## References

- [OWASP Open Redirect](https://owasp.org/www-community/attacks/Open_redirect)
- [CWE-601: URL Redirection to Untrusted Site](https://cwe.mitre.org/data/definitions/601.html)
- [PortSwigger: Open Redirect](https://portswigger.net/web-security/ssrf)
