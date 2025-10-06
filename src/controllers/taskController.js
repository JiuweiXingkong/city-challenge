import { validationResult } from 'express-validator';
import { Task } from '../models/Task.js';
import { User } from '../models/User.js';
import { UserProgress } from '../models/UserProgress.js';

export async function getCurrentTask(req, res) {
  try {
    const user = await User.findById(req.user.userId);
    if (!user) return res.status(404).json({ message: 'User not found' });
    const task = await Task.findOne({ taskId: user.currentTask }).lean();
    if (!task) return res.json({ message: 'No current task', task: null });
    const { answers, ...safeTask } = task;
    res.json(safeTask);
  } catch (err) {
    res.status(500).json({ message: 'Failed to fetch current task' });
  }
}

export async function verifyAnswer(req, res) {
  const errors = validationResult(req);
  if (!errors.isEmpty()) return res.status(400).json({ errors: errors.array() });
  const { taskId, answer } = req.body;
  try {
    const task = await Task.findOne({ taskId });
    if (!task) return res.status(404).json({ message: 'Task not found' });

    const normalizedAnswer = (answer || '').trim().toLowerCase();
    const isCorrect = task.answers.some((a) => a.trim().toLowerCase() === normalizedAnswer);

    const user = await User.findById(req.user.userId);
    if (!user) return res.status(404).json({ message: 'User not found' });

    const progress = await UserProgress.findOneAndUpdate(
      { userId: user._id, taskId },
      { $inc: { attempts: 1 } },
      { new: true, upsert: true }
    );

    if (!isCorrect) {
      return res.json({ correct: false, nextTask: null });
    }

    progress.completed = true;
    progress.completionTime = new Date();
    await progress.save();

    if (task.nextTaskId) {
      user.currentTask = task.nextTaskId;
      await user.save();
    }

    const nextTask = task.nextTaskId
      ? await Task.findOne({ taskId: task.nextTaskId }).lean()
      : null;
    const safeNextTask = nextTask ? (({ answers, ...rest }) => rest)(nextTask) : null;

    res.json({ correct: true, nextTask: safeNextTask });
  } catch (err) {
    res.status(500).json({ message: 'Failed to verify answer' });
  }
}

export async function requestHint(req, res) {
  const errors = validationResult(req);
  if (!errors.isEmpty()) return res.status(400).json({ errors: errors.array() });
  const { taskId, hintIndex } = req.body;
  try {
    const task = await Task.findOne({ taskId }).lean();
    if (!task) return res.status(404).json({ message: 'Task not found' });

    const user = await User.findById(req.user.userId);
    if (!user) return res.status(404).json({ message: 'User not found' });

    const progress = await UserProgress.findOneAndUpdate(
      { userId: user._id, taskId },
      { $setOnInsert: { attempts: 0, completed: false } },
      { new: true, upsert: true }
    );

    if (hintIndex < 0 || hintIndex >= task.hints.length) {
      return res.status(400).json({ message: 'Invalid hint index' });
    }

    if (!progress.hintsUsed.includes(hintIndex)) {
      progress.hintsUsed.push(hintIndex);
      await progress.save();
    }

    const remaining = Math.max(0, task.hints.length - progress.hintsUsed.length);
    res.json({ hint: task.hints[hintIndex], remainingHints: remaining });
  } catch (err) {
    res.status(500).json({ message: 'Failed to fetch hint' });
  }
}

export async function getCompletedTasks(req, res) {
  try {
    const user = await User.findById(req.user.userId);
    if (!user) return res.status(404).json({ message: 'User not found' });

    const completed = await UserProgress.find({ userId: user._id, completed: true })
      .sort({ completionTime: 1 })
      .lean();

    res.json(completed);
  } catch (err) {
    res.status(500).json({ message: 'Failed to fetch completed tasks' });
  }
}
