import { Router } from 'express';
import { createAuthController } from '../../controllers/auth.controller.js';
import { authService } from '../../services/auth.service.js';
import { protect } from '../../middlewares/auth.middleware.js';

const router = Router();
const authController = createAuthController(authService);

// Rutas públicas
router.post('/register', authController.register);
router.post('/login', authController.login);

// Rutas protegidas
// El middleware 'protect' se ejecuta antes del controlador.
// Si el token no es válido, la petición no llegará a 'getProfile'.
router.get('/profile', protect, authController.getProfile);

export default router;
