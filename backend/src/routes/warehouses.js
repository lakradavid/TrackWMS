import express from 'express';
import { authenticate, authorize } from '../middleware/auth.js';
import { 
  createWarehouse, 
  getAllWarehouses, 
  getWarehouseById,
  updateWarehouse,
  deleteWarehouse 
} from '../controllers/warehouseController.js';

const router = express.Router();

router.post('/', authenticate, authorize('superadmin'), createWarehouse);
router.get('/', authenticate, getAllWarehouses);
router.get('/:id', authenticate, getWarehouseById);
router.put('/:id', authenticate, authorize('superadmin'), updateWarehouse);
router.delete('/:id', authenticate, authorize('superadmin'), deleteWarehouse);

export default router;
