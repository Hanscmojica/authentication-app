import { Router } from 'express';
import authRoutes from './auth.routes.js';
import userRoutes from './user.routes.js'; // <-- AÑADIR ESTA LÍNEA

const router = Router();

router.use('/auth', authRoutes);
router.use('/user', userRoutes); // <-- AÑADIR ESTA LÍNEA

export default router;