import express from 'express';
import { authenticate, authorize } from '../middleware/auth.js';
import { 
  createProduct, 
  getAllProducts, 
  stockIn, 
  stockOut, 
  getLowStock,
  getProductById,
  updateProduct,
  updateQualityCheck
} from '../controllers/inventoryController.js';
import { deleteProduct } from '../controllers/productController.js';

const router = express.Router();

router.post('/products', authenticate, authorize('superadmin', 'admin'), createProduct);
router.get('/', authenticate, getAllProducts);
router.get('/products/:id', authenticate, getProductById);
router.put('/products/:id', authenticate, authorize('superadmin', 'admin'), updateProduct);
router.patch('/products/:id/quality', authenticate, updateQualityCheck);
router.delete('/products/:id', authenticate, authorize('superadmin', 'admin'), deleteProduct);
router.put('/stock-in', authenticate, stockIn);
router.put('/stock-out', authenticate, stockOut);
router.get('/low-stock', authenticate, authorize('superadmin', 'admin'), getLowStock);

export default router;
