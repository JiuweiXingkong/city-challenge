import mongoose from 'mongoose';
import { config } from './env.js';

export async function connectDatabase() {
  const uri = config.mongoUri;
  const options = {
    autoIndex: true
  };
  await mongoose.connect(uri, options);
}
