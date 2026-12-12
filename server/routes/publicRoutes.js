import express from 'express';
import {
  createContact,
  getEvent,
  getResults,
  getShortlist
} from '../controllers/publicController.js';

const router = express.Router();

router.get('/event', getEvent);
router.get('/shortlist', getShortlist);
router.get('/results', getResults);
router.post('/contact', createContact);

export default router;
