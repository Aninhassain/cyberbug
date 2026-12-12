import express from 'express';
import { vulnerableRedirectEndpoint, safeRedirectEndpoint, redirectInfo } from '../controllers/openRedirectController.js';

const router = express.Router();

/**
 * Open Redirect Lab Routes
 * 
 * These endpoints demonstrate open redirect vulnerabilities.
 * WARNING: The vulnerable endpoint should never be used in production.
 */

// Get lab information
router.get('/', redirectInfo);

// Vulnerable redirect endpoint (for learning purposes only)
router.get('/vulnerable', vulnerableRedirectEndpoint);

// Secure redirect endpoint (demonstrates proper implementation)
router.get('/safe', safeRedirectEndpoint);

export default router;
