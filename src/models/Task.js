import mongoose from 'mongoose';

const coordinatesSchema = new mongoose.Schema(
  {
    lat: { type: Number, required: true },
    lng: { type: Number, required: true }
  },
  { _id: false }
);

const locationSchema = new mongoose.Schema(
  {
    name: { type: String, required: true },
    coordinates: { type: coordinatesSchema, required: true }
  },
  { _id: false }
);

const taskSchema = new mongoose.Schema(
  {
    taskId: { type: Number, required: true, unique: true, index: true },
    title: { type: String, required: true },
    description: { type: String, required: true },
    question: { type: String, required: true },
    answers: { type: [String], required: true },
    hints: { type: [String], default: [] },
    location: { type: locationSchema, required: true },
    nextTaskId: { type: Number },
    createdAt: { type: Date, default: Date.now }
  },
  { versionKey: false }
);

export const Task = mongoose.model('Task', taskSchema);
