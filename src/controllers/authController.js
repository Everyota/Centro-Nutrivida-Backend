import * as service from '../services/authService.js';

export const registrar = async (req, res) => {

    try {
        const usuario = await service.registrar(req.body);

        res.status(201).json(usuario);

    } catch (error) {
        res.status(400).json({
            mensaje: error.message || 'No se pudo registrar el usuario'
        });
    }
};


export const login = async (req, res) => {

    try {
        const { correo, password } = req.body;

           // El servicio ahora devuelve { token, usuario }
        const resultado = await service.iniciarSesion(correo, password);
        res.json(resultado);

    } catch (error) {
        res.status(401).json({
            mensaje: 'Credenciales incorrectas'
        });
    }
};
export const perfil = (req, res) => {
    // req.usuario lo dejó el middleware
    const usuario = service.obtenerPerfil(req.usuario.id);
    res.json(usuario);
};

