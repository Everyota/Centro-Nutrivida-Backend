import * as service from '../services/perfilService.js';

// req.usuario lo agrega el middleware verificarAutenticacion a partir del token.
// Así cada paciente solo puede ver y cambiar SUS propios datos.

export const obtener = (req, res) => {
    try {
        res.json(service.obtenerPerfilCompleto(req.usuario.id));
    } catch (error) {
        res.status(404).json({ mensaje: error.message });
    }
};

export const actualizarTratamiento = (req, res) => {
    try {
        res.json(service.actualizarTratamiento(req.usuario.id, req.body));
    } catch (error) {
        res.status(400).json({ mensaje: error.message });
    }
};

export const agregarControl = (req, res) => {
    try {
        res.status(201).json(service.agregarControl(req.usuario.id, req.body));
    } catch (error) {
        res.status(400).json({ mensaje: error.message });
    }
};

export const eliminarControl = (req, res) => {
    try {
        res.json(service.eliminarControl(req.usuario.id, req.params.id));
    } catch (error) {
        res.status(404).json({ mensaje: error.message });
    }
};
