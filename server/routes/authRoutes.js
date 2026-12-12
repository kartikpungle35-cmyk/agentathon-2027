import express from 'express';
import { protect } from '../middleware/auth.js';
import { getMe, login, registerTeam } from '../controllers/authController.js';

const router = express.Router();

router.post('/register', registerTeam);
router.post('/login', login);
router.get('/me', protect, getMe);

export default router;
