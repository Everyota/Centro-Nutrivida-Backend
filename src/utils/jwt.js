import jwt from 'jsonwebtoken';

const JWT_SECRET = process.env.JWT_SECRET;
const JWT_EXPIRES_IN = process.env.JWT_EXPIRES_IN || '1h';

if (!JWT_SECRET) {
    throw new Error('Falta la variable JWT_SECRET en el archivo .env');
}

// Crea un token con el id y el rol (nunca la contraseña)
export const generarToken = (usuario) => {
    return jwt.sign(
        { id: usuario.id, rol: usuario.rol },
        JWT_SECRET,
        { expiresIn: JWT_EXPIRES_IN }
    );
};

// Revisa que el token sea auténtico y no esté vencido (lo usaremos en el paso 2)
export const verificarToken = (token) => {
    return jwt.verify(token, JWT_SECRET);
};