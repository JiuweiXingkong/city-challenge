import mongoose from 'mongoose';

const userSchema = new mongoose.Schema(
  {
    username: { type: String, required: true, unique: true, index: true },
    passwordHash: { type: String, required: true },
    currentTask: { type: Number, default: 1 },
    createdAt: { type: Date, default: Date.now }
  },
  { versionKey: false }
);

export const User = mongoose.model('User', userSchema);
