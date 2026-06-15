import express from 'express';
import { markAttendance, getAttendance, updateAttendance, deleteAttendance, getTodayAttendanceStats } from '../controllers/attendanceController.js';
import { protect, admin } from '../middleware/authMiddleware.js';

const router = express.Router();

router.get('/stats/today', protect, admin, getTodayAttendanceStats);
router.route('/')
  .post(protect, markAttendance)
  .get(protect, getAttendance);
router.route('/:id')
  .put(protect, admin, updateAttendance)
  .delete(protect, admin, deleteAttendance);

export default router;
