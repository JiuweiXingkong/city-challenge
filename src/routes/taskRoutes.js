import { Router } from 'express';
import { body } from 'express-validator';
import { authenticate } from '../middleware/auth.js';
import { getCurrentTask, verifyAnswer, requestHint, getCompletedTasks } from '../controllers/taskController.js';

const router = Router();

router.get('/current-task', authenticate, getCurrentTask);
router.get('/completed-tasks', authenticate, getCompletedTasks);
router.post(
  '/verify-answer',
  authenticate,
  [body('taskId').isInt(), body('answer').isString().trim().notEmpty()],
  verifyAnswer
);
router.post(
  '/request-hint',
  authenticate,
  [body('taskId').isInt(), body('hintIndex').isInt({ min: 0 })],
  requestHint
);

export default router;
