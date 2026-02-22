import express from 'express';
import { authenticate, authorize } from '../middleware/auth.js';
import { 
  getGlobalAnalytics, 
  getWarehouseAnalytics, 
  getTransactions,
  getOrderStatistics 
} from '../controllers/analyticsController.js';

const router = express.Router();

router.get('/global', authenticate, authorize('superadmin'), getGlobalAnalytics);
router.get('/warehouse/:id', authenticate, getWarehouseAnalytics);
router.get('/transactions', authenticate, getTransactions);
router.get('/orders', authenticate, getOrderStatistics);

export default router;
