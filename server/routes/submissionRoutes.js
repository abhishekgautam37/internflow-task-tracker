import express from 'express';
import { createSubmission, getSubmissions, reviewSubmission, deleteSubmission, getPendingSubmissionsCount } from '../controllers/submissionController.js';
import { protect, admin } from '../middleware/authMiddleware.js';

const router = express.Router();

router.get('/stats/pending', protect, admin, getPendingSubmissionsCount);
router.route('/')
  .post(protect, createSubmission)
  .get(protect, getSubmissions);
router.route('/:id')
  .put(protect, admin, reviewSubmission)
  .delete(protect, admin, deleteSubmission);

export default router;
