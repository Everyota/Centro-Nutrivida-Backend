import { verificarToken } from '../utils/jwt.js';

// Exige un token válido en el header: Authorization: Bearer <token>
export const verificarAutenticacion = (req, res, next) => {
    const header = req.headers.authorization;

    if (!header || !header.startsWith('Bearer ')) {
        return res.status(401).json({ mensaje: 'Debe iniciar sesión' });
    }

    const token = header.split(' ')[1];

    try {
        const datos = verificarToken(token);
        req.usuario = { id: datos.id, rol: datos.rol };
        next(); // deja pasar la petición al controlador
    } catch (error) {
        return res.status(401).json({ mensaje: 'Token inválido o expirado' });
    }
};