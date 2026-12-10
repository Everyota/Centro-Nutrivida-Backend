import { Router } from 'express';
import * as controller from '../controllers/perfilController.js';
import { verificarAutenticacion } from '../middlewares/authMiddleware.js';

const router = Router();

// Todas las rutas del perfil necesitan haber iniciado sesión
router.use(verificarAutenticacion);

router.get('/', controller.obtener);                          // Ver mi perfil completo
router.put('/tratamiento', controller.actualizarTratamiento); // Guardar estatura, meta, etc.
router.post('/controles', controller.agregarControl);         // Registrar un peso
router.delete('/controles/:id', controller.eliminarControl);  // Borrar un peso

export default router;
