import { Router } from 'express';
import { protect } from '../../middlewares/auth.middleware.js';
import { userControllerAsync } from '../../controllers/user.controller.js';

const router = Router();

// Todas las rutas aquí están protegidas, requieren un token válido.
router.use(protect);

router.get('/activity', userControllerAsync.getActivity);

export default router;