import express from 'express';
import {
    obtenerServicios,
    crearServicio,
    actualizarServicio,
    eliminarServicio
} from '../controllers/serviciosController.js';
import { verificarAutenticacion, verificarRol } from '../middlewares/authMiddleware.js';

const router = express.Router();

// Pública (solo lectura)
router.get('/', obtenerServicios);

// Solo ADMIN
router.post('/', verificarAutenticacion, verificarRol('ADMIN'), crearServicio);
router.put('/:id', verificarAutenticacion, verificarRol('ADMIN'), actualizarServicio);
router.delete('/:id', verificarAutenticacion, verificarRol('ADMIN'), eliminarServicio);

export default router;