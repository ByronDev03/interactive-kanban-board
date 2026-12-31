import { Router } from 'express';

import authRoutes from '../modules/auth/auth.routes.js';

const router = Router();

// Health check
router.get('/health', (req, res) => {
  res.status(200).json({
    success: true,
    message: 'Backend is running successfully',
  });
});

// Authentication routes
router.use('/auth', authRoutes);

export default router;