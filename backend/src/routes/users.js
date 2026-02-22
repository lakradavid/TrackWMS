import express from 'express';
import { authenticate, authorize } from '../middleware/auth.js';
import { getAllUsers, getUserById, updateUser, deleteUser } from '../controllers/userController.js';

const router = express.Router();

router.get('/', authenticate, authorize('superadmin'), getAllUsers);
router.get('/:id', authenticate, authorize('superadmin'), getUserById);
router.put('/:id', authenticate, authorize('superadmin'), updateUser);
router.delete('/:id', authenticate, authorize('superadmin'), deleteUser);

export default router;
