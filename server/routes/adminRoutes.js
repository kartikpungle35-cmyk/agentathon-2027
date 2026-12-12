import express from 'express';
import { protect, requireAdmin } from '../middleware/auth.js';
import {
  createAnnouncement,
  deleteAnnouncement,
  evaluateSubmission,
  getSettings,
  getStats,
  listAnnouncements,
  listContacts,
  listSubmissions,
  listTeams,
  updateAnnouncement,
  updateContactStatus,
  updateSettings,
  updateTeamStatus
} from '../controllers/adminController.js';

const router = express.Router();

router.use(protect, requireAdmin);

router.get('/stats', getStats);
router.get('/teams', listTeams);
router.patch('/teams/:id/status', updateTeamStatus);
router.get('/submissions', listSubmissions);
router.put('/submissions/:id/evaluate', evaluateSubmission);
router.get('/announcements', listAnnouncements);
router.post('/announcements', createAnnouncement);
router.patch('/announcements/:id', updateAnnouncement);
router.delete('/announcements/:id', deleteAnnouncement);
router.get('/contacts', listContacts);
router.patch('/contacts/:id', updateContactStatus);
router.get('/settings', getSettings);
router.put('/settings', updateSettings);

export default router;
