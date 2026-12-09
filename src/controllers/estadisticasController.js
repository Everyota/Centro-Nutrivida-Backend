import * as service from '../services/estadisticasService.js';

// POST /api/v1/estadisticas/visitas  (público: lo llama cualquier visitante)
export const registrarVisita = (req, res) => {
    try {
        service.registrarVisita(req.body.pagina);
        res.sendStatus(201);
    } catch (error) {
        res.status(400).json({ mensaje: error.message });
    }
};

// GET /api/v1/estadisticas/resumen  (solo ADMIN)
export const obtenerResumen = (req, res) => {
    try {
        res.json(service.obtenerResumen());
    } catch (error) {
        console.error(error);
        res.status(500).json({ mensaje: 'No se pudieron calcular las estadísticas' });
    }
};
