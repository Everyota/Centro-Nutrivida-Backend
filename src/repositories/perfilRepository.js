import db from '../config/database.js';

// ========== DATOS DEL TRATAMIENTO ==========

export const obtenerPerfil = (usuarioId) => {
    return db.prepare(`
        SELECT * FROM perfiles_paciente WHERE usuario_id = ?
    `).get(usuarioId);
};

// Crea el perfil si no existe, o lo actualiza si ya existe ("upsert")
export const guardarPerfil = (usuarioId, datos) => {
    return db.prepare(`
        INSERT INTO perfiles_paciente
            (usuario_id, estatura_cm, peso_inicial, peso_meta, fecha_inicio, objetivo)
        VALUES
            (@usuario_id, @estatura_cm, @peso_inicial, @peso_meta, @fecha_inicio, @objetivo)
        ON CONFLICT(usuario_id) DO UPDATE SET
            estatura_cm = excluded.estatura_cm,
            peso_inicial = excluded.peso_inicial,
            peso_meta = excluded.peso_meta,
            fecha_inicio = excluded.fecha_inicio,
            objetivo = excluded.objetivo
    `).run({ ...datos, usuario_id: usuarioId });
};

// ========== CONTROLES DE PESO ==========

export const obtenerControles = (usuarioId) => {
    return db.prepare(`
        SELECT * FROM controles_peso
        WHERE usuario_id = ?
        ORDER BY fecha ASC, id ASC
    `).all(usuarioId);
};

export const crearControl = (usuarioId, control) => {
    return db.prepare(`
        INSERT INTO controles_peso (usuario_id, fecha, peso, grasa_corporal, notas)
        VALUES (@usuario_id, @fecha, @peso, @grasa_corporal, @notas)
    `).run({ ...control, usuario_id: usuarioId });
};

// Solo borra el control si pertenece a ese usuario
export const eliminarControl = (id, usuarioId) => {
    return db.prepare(`
        DELETE FROM controles_peso WHERE id = ? AND usuario_id = ?
    `).run(id, usuarioId);
};
