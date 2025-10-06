import { Router } from 'express';
import { body } from 'express-validator';
import { authenticate, requireAdmin } from '../middleware/auth.js';
import { getAllTasks, createTask } from '../controllers/adminController.js';

const router = Router();

router.get('/tasks', authenticate, requireAdmin, getAllTasks);

router.post(
  '/tasks',
  authenticate,
  requireAdmin,
  [
    body('taskId').isInt(),
    body('title').isString().notEmpty(),
    body('description').isString().notEmpty(),
    body('question').isString().notEmpty(),
    body('answers').isArray({ min: 1 }),
    body('hints').isArray(),
    body('location').isObject(),
    body('location.name').isString().notEmpty(),
    body('location.coordinates').isObject(),
    body('location.coordinates.lat').isFloat(),
    body('location.coordinates.lng').isFloat(),
    body('nextTaskId').optional({ nullable: true }).isInt()
  ],
  createTask
);

export default router;
