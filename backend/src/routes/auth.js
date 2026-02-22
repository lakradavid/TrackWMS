import express from 'express';
import { authenticate, authorize } from '../middleware/auth.js';
import { register, login, getProfile } from '../controllers/authController.js';

const router = express.Router();

router.post('/register', authenticate, authorize('superadmin'), register);
router.post('/login', login);
router.get('/profile', authenticate, getProfile);

export default router;
