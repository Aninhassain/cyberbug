import { vulnerableRedirect, safeRedirect } from '../labs/open-redirect/redirect.js';

/**
 * Open Redirect Vulnerability Controller
 * 
 * This controller demonstrates both vulnerable and secure redirect implementations.
 */

export const vulnerableRedirectEndpoint = (req, res, next) => {
  try {
    const { url } = req.query;
    
    if (!url) {
      return res.status(400).json({
        success: false,
        error: 'URL parameter is required',
        example: '/api/labs/open-redirect/vulnerable?url=https://example.com'
      });
    }
    
    // VULNERABLE: No validation before redirect
    const redirectUrl = vulnerableRedirect(url);
    
    res.json({
      success: true,
      message: 'Vulnerable redirect endpoint',
      warning: 'This endpoint is vulnerable to open redirect attacks',
      redirectUrl: redirectUrl,
      note: 'In a real application, this would perform res.redirect(redirectUrl)'
    });
  } catch (error) {
    next(error);
  }
};

export const safeRedirectEndpoint = (req, res, next) => {
  try {
    const { url } = req.query;
    
    if (!url) {
      return res.status(400).json({
        success: false,
        error: 'URL parameter is required',
        example: '/api/labs/open-redirect/safe?url=https://example.com'
      });
    }
    
    // SAFE: Validates URL before redirect
    const redirectUrl = safeRedirect(url);
    
    res.json({
      success: true,
      message: 'Secure redirect endpoint',
      redirectUrl: redirectUrl,
      note: 'This endpoint validates the redirect URL before use'
    });
  } catch (error) {
    next(error);
  }
};

export const redirectInfo = (req, res) => {
  res.json({
    success: true,
    lab: 'Open Redirect',
    description: 'Learn about open redirect vulnerabilities and how to prevent them',
    endpoints: {
      vulnerable: {
        path: '/api/labs/open-redirect/vulnerable',
        method: 'GET',
        params: { url: 'The URL to redirect to' },
        warning: 'This endpoint is vulnerable - do not use in production'
      },
      safe: {
        path: '/api/labs/open-redirect/safe',
        method: 'GET',
        actualParams: { url: 'The URL to redirect to' },
        note: 'This endpoint is secure - validates URLs before redirecting'
      }
    },
    vulnerability: {
      name: 'Open Redirect',
      severity: 'Medium',
      owasp: 'A01:2021 - Broken Access Control',
      description: 'An open redirect vulnerability occurs when an application accepts a user-controlled URL input and redirects the user to that URL without proper validation',
      impact: 'Attackers can redirect users to phishing sites, steal credentials, or perform other malicious activities'
    },
    remediation: {
      approach: 'Allowlist validation',
      description: 'Validate that redirect URLs belong to an allowlist of trusted domains or use relative redirects only'
    }
  });
};
