import express from 'express';
import { protect } from '../middleware/auth.js';
import { getMySubmission, upsertMySubmission } from '../controllers/submissionController.js';

const router = express.Router();

router.get('/me', protect, getMySubmission);
router.put('/me', protect, upsertMySubmission);

export default router;
