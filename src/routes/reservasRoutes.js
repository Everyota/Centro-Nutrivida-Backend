import { Router } from 'express';
import * as controller from '../controllers/reservasController.js';
import { verificarAutenticacion, verificarRol } from '../middlewares/authMiddleware.js';

const router = Router();

// Público: agendar como invitado
router.post('/', controller.crear);

// Con sesión: solo sus reservas
router.get('/mis-reservas', verificarAutenticacion, controller.obtenerMisReservas);

// Solo ADMIN
router.get('/', verificarAutenticacion, verificarRol('ADMIN'), controller.obtenerTodas);
router.get('/:id', verificarAutenticacion, verificarRol('ADMIN'), controller.obtenerPorId);
router.put('/:id', verificarAutenticacion, verificarRol('ADMIN'), controller.actualizar);
router.delete('/:id', verificarAutenticacion, verificarRol('ADMIN'), controller.eliminar);

export default router;