import { Router } from 'express';
import * as controller from '../controllers/authController.js';
import { verificarAutenticacion } from '../middlewares/authMiddleware.js';

const router = Router();

router.post('/registro', controller.registrar);
router.post('/login', controller.login);
router.get('/perfil', verificarAutenticacion, controller.perfil);

export default router;