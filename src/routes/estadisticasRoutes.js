import { Router } from 'express';
import * as controller from '../controllers/estadisticasController.js';
import { verificarAutenticacion, verificarRol } from '../middlewares/authMiddleware.js';

const router = Router();

// Cualquier visitante puede registrar una visita (no necesita token)
router.post('/visitas', controller.registrarVisita);

// Solo un usuario con sesión iniciada y rol ADMIN puede ver las estadísticas
router.get(
    '/resumen',
    verificarAutenticacion,
    verificarRol('ADMIN'),
    controller.obtenerResumen
);

export default router;
