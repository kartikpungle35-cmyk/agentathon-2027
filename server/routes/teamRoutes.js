import express from 'express';
import { protect } from '../middleware/auth.js';
import { getMyTeam, updateMyTeam } from '../controllers/teamController.js';

const router = express.Router();

router.get('/me', protect, getMyTeam);
router.put('/me', protect, updateMyTeam);

export default router;
