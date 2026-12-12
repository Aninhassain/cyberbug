import express from 'express';
import { getAllOrders, getUserOrders } from '../controllers/orderController.js';
import { authenticate } from '../middleware/auth.js';

const router = express.Router();

router.get('/', authenticate, getUserOrders);
router.get('/all', authenticate, getAllOrders);

export default router;
