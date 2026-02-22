import express from 'express';
import { authenticate, authorize } from '../middleware/auth.js';
import { 
  createSupplier, 
  getAllSuppliers, 
  getSupplierById,
  updateSupplier,
  deleteSupplier 
} from '../controllers/supplierController.js';

const router = express.Router();

router.post('/', authenticate, authorize('superadmin', 'admin'), createSupplier);
router.get('/', authenticate, getAllSuppliers);
router.get('/:id', authenticate, getSupplierById);
router.put('/:id', authenticate, authorize('superadmin', 'admin'), updateSupplier);
router.delete('/:id', authenticate, authorize('superadmin', 'admin'), deleteSupplier);

export default router;
