import db from '../config/database.js';

// ========== VISITAS ==========

export const registrarVisita = (pagina) => {
    return db.prepare(`
        INSERT INTO visitas (pagina) VALUES (?)
    `).run(pagina);
};

export const contarVisitasTotales = () => {
    return db.prepare(`SELECT COUNT(*) AS total FROM visitas`).get().total;
};

export const contarVisitasHoy = () => {
    return db.prepare(`
        SELECT COUNT(*) AS total
        FROM visitas
        WHERE date(fecha) = date('now', 'localtime')
    `).get().total;
};

// Visitas agrupadas por día de los últimos 7 días
export const visitasPorDia = () => {
    return db.prepare(`
        SELECT date(fecha) AS dia, COUNT(*) AS cantidad
        FROM visitas
        WHERE date(fecha) >= date('now', 'localtime', '-6 days')
        GROUP BY date(fecha)
        ORDER BY dia ASC
    `).all();
};

export const paginasMasVisitadas = () => {
    return db.prepare(`
        SELECT pagina, COUNT(*) AS cantidad
        FROM visitas
        GROUP BY pagina
        ORDER BY cantidad DESC
        LIMIT 5
    `).all();
};

// ========== PACIENTES ==========

export const contarPacientes = () => {
    return db.prepare(`
        SELECT COUNT(*) AS total FROM usuarios WHERE rol = 'PACIENTE'
    `).get().total;
};

export const contarPacientesNuevos = () => {
    return db.prepare(`
        SELECT COUNT(*) AS total
        FROM usuarios
        WHERE rol = 'PACIENTE'
          AND date(fecha_registro) >= date('now', 'localtime', '-30 days')
    `).get().total;
};

// ========== RESERVAS ==========

export const contarReservas = () => {
    return db.prepare(`SELECT COUNT(*) AS total FROM reservas`).get().total;
};

export const contarReservasProximas = () => {
    return db.prepare(`
        SELECT COUNT(*) AS total
        FROM reservas
        WHERE date(fecha_reserva) >= date('now', 'localtime')
    `).get().total;
};

// Suma de los precios de todos los servicios reservados
export const ingresosEstimados = () => {
    return db.prepare(`
        SELECT COALESCE(SUM(s.precio), 0) AS total
        FROM reservas r
        JOIN servicios s ON r.servicio_id = s.id
    `).get().total;
};

export const reservasPorServicio = () => {
    return db.prepare(`
        SELECT s.nombre AS nombre, COUNT(*) AS cantidad
        FROM reservas r
        JOIN servicios s ON r.servicio_id = s.id
        GROUP BY s.id
        ORDER BY cantidad DESC
        LIMIT 5
    `).all();
};

export const reservasPorProfesional = () => {
    return db.prepare(`
        SELECT nombre_profesional AS nombre, COUNT(*) AS cantidad
        FROM reservas
        GROUP BY nombre_profesional
        ORDER BY cantidad DESC
    `).all();
};

export const reservasPorPrevision = () => {
    return db.prepare(`
        SELECT prevision AS nombre, COUNT(*) AS cantidad
        FROM reservas
        GROUP BY prevision
        ORDER BY cantidad DESC
    `).all();
};

export const proximasReservas = () => {
    return db.prepare(`
        SELECT r.id, r.nombres, r.apellidos, r.fecha_reserva,
               r.nombre_profesional, s.nombre AS nombre_servicio
        FROM reservas r
        JOIN servicios s ON r.servicio_id = s.id
        WHERE date(r.fecha_reserva) >= date('now', 'localtime')
        ORDER BY r.fecha_reserva ASC
        LIMIT 5
    `).all();
};
