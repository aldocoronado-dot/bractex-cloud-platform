import { Router } from 'express';
import { authController } from '../controllers/auth.controller.js';
import { authenticate } from '../middleware/auth.js';
import { authLimiter, recoveryLimiter, registerLimiter } from '../middleware/rateLimiters.js';
import { validate } from '../middleware/validate.js';
import { loginSchema, recoverySchema, registerSchema, resetPasswordSchema } from '../validators/auth.schemas.js';

export const authRoutes = Router();

authRoutes.post('/login', authLimiter, validate(loginSchema), authController.login);
authRoutes.post('/register', registerLimiter, validate(registerSchema), authController.register);
authRoutes.post('/recover-password', recoveryLimiter, validate(recoverySchema), authController.recover);
authRoutes.post('/reset-password', recoveryLimiter, validate(resetPasswordSchema), authController.reset);
authRoutes.get('/me', authenticate, authController.me);
