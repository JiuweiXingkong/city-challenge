import { Router } from 'express';
import { initData } from '../controllers/initController.js';

const router = Router();

router.post('/init-data', initData);

export default router;
