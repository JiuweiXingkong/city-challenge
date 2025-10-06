import { validationResult } from 'express-validator';
import { Task } from '../models/Task.js';

export async function getAllTasks(req, res) {
  try {
    const tasks = await Task.find({}).sort({ taskId: 1 }).lean();
    res.json(tasks);
  } catch (err) {
    res.status(500).json({ message: 'Failed to fetch tasks' });
  }
}

export async function createTask(req, res) {
  const errors = validationResult(req);
  if (!errors.isEmpty()) return res.status(400).json({ errors: errors.array() });

  try {
    const data = req.body;
    const exists = await Task.findOne({ taskId: data.taskId });
    if (exists) return res.status(409).json({ message: 'taskId already exists' });
    const created = await Task.create(data);
    res.status(201).json(created);
  } catch (err) {
    res.status(500).json({ message: 'Failed to create task' });
  }
}
