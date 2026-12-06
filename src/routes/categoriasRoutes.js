import express from 'express';
import {
    obtenerCategorias,
    crearCategoria,
    actualizarCategoria,
    eliminarCategoria,
    obtenerServiciosDeCategoria
} from '../controllers/categoriasController.js';
import { verificarAutenticacion, verificarRol } from '../middlewares/authMiddleware.js';

const router = express.Router();

// Públicas (solo lectura)
router.get('/', obtenerCategorias);
router.get('/:id/servicios', obtenerServiciosDeCategoria);

// Solo ADMIN: primero revisa el token, después el rol
router.post('/', verificarAutenticacion, verificarRol('ADMIN'), crearCategoria);
router.put('/:id', verificarAutenticacion, verificarRol('ADMIN'), actualizarCategoria);
router.delete('/:id', verificarAutenticacion, verificarRol('ADMIN'), eliminarCategoria);

export default router;