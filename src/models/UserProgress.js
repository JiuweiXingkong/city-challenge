import mongoose from 'mongoose';

const userProgressSchema = new mongoose.Schema(
  {
    userId: { type: mongoose.Schema.Types.ObjectId, ref: 'User', required: true, index: true },
    taskId: { type: Number, required: true },
    completed: { type: Boolean, default: false },
    hintsUsed: { type: [Number], default: [] },
    completionTime: { type: Date },
    attempts: { type: Number, default: 0 }
  },
  { versionKey: false, timestamps: { createdAt: true, updatedAt: true } }
);

userProgressSchema.index({ userId: 1, taskId: 1 }, { unique: true });

export const UserProgress = mongoose.model('UserProgress', userProgressSchema);
