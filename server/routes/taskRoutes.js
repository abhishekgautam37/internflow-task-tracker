import express from 'express';
import { createTask, getTasks, getTaskById, updateTask, deleteTask, getTaskStats } from '../controllers/taskController.js';
import { protect, admin } from '../middleware/authMiddleware.js';

const router = express.Router();

router.get('/stats/counts', protect, admin, getTaskStats);
router.route('/')
  .post(protect, admin, createTask)
  .get(protect, getTasks);
router.route('/:id')
  .get(protect, getTaskById)
  .put(protect, updateTask)
  .delete(protect, admin, deleteTask);

export default router;
