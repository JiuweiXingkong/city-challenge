import { Router } from 'express';
import { body } from 'express-validator';
import { register, login } from '../controllers/authController.js';

const router = Router();

const usernamePasswordValidation = [
  body('username').isString().trim().notEmpty().withMessage('username is required'),
  body('password').isString().isLength({ min: 6 }).withMessage('password min length 6')
];

router.post('/register', usernamePasswordValidation, register);
router.post('/login', usernamePasswordValidation, login);

export default router;
