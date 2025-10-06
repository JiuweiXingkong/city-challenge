import express from 'express';
import cors from 'cors';
import morgan from 'morgan';
import { config } from './config/env.js';
import { connectDatabase } from './config/db.js';

import authRoutes from './routes/authRoutes.js';
import taskRoutes from './routes/taskRoutes.js';
import adminRoutes from './routes/adminRoutes.js';
import initRoutes from './routes/initRoutes.js';

const app = express();

app.use(cors());
app.use(express.json());
app.use(morgan('dev'));

app.get('/health', (req, res) => res.json({ status: 'ok' }));

app.use('/api', initRoutes);
app.use('/api', authRoutes);
app.use('/api', taskRoutes);
app.use('/api/admin', adminRoutes);

app.use((req, res) => res.status(404).json({ message: 'Not Found' }));

app.use((err, req, res, next) => {
  // basic error handler
  console.error(err);
  res.status(500).json({ message: 'Internal Server Error' });
});

async function start() {
  try {
    await connectDatabase();
    app.listen(config.port, '0.0.0.0', () => {
      console.log(`Server listening on http://0.0.0.0:${config.port}`);
    });
  } catch (err) {
    console.error('Failed to start server', err);
    process.exit(1);
  }
}

start();
