/**
 * Open Redirect Vulnerability Lab
 * 
 * VULNERABLE IMPLEMENTATION
 * 
 * This endpoint is intentionally vulnerable to open redirect attacks.
 * It accepts a URL parameter and redirects the user without validation.
 * 
 * Vulnerability: The 'url' parameter is not validated before redirecting,
 * allowing attackers to redirect users to malicious sites.
 * 
 * Remediation: Validate that the redirect URL is on an allowlist or
 * use relative redirects only.
 */

export const vulnerableRedirect = (url) => {
  // VULNERABLE: No validation of the URL before redirecting
  // An attacker can pass any URL including malicious ones
  return url;
};

export const safeRedirect = (url) => {
  // SAFE: Validate URL before redirecting
  // Only allow redirects to the same domain or relative paths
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
