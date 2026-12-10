import Database from 'better-sqlite3';

const db = new Database('nutrivida.sqlite');

db.pragma('foreign_keys = ON');

// Tablas nuevas. "IF NOT EXISTS" hace que se creen solo la primera vez y NO borra nada.
db.exec(`
    -- Visitas a la página (panel de administración)
    CREATE TABLE IF NOT EXISTS visitas (
        id INTEGER PRIMARY KEY AUTOINCREMENT,
        pagina TEXT NOT NULL,
        fecha DATETIME NOT NULL DEFAULT (datetime('now', 'localtime'))
    );

    -- Datos del tratamiento de cada paciente (uno por paciente)
    CREATE TABLE IF NOT EXISTS perfiles_paciente (
        usuario_id INTEGER PRIMARY KEY,
        estatura_cm REAL,
        peso_inicial REAL,
        peso_meta REAL,
        fecha_inicio TEXT,
        objetivo TEXT,
        FOREIGN KEY (usuario_id) REFERENCES usuarios(id) ON DELETE CASCADE
    );

    -- Cada vez que el paciente se pesa, se guarda un "control"
    CREATE TABLE IF NOT EXISTS controles_peso (
        id INTEGER PRIMARY KEY AUTOINCREMENT,
        usuario_id INTEGER NOT NULL,
        fecha TEXT NOT NULL,
        peso REAL NOT NULL,
        grasa_corporal REAL,
        notas TEXT,
        FOREIGN KEY (usuario_id) REFERENCES usuarios(id) ON DELETE CASCADE
    );
`);

export default db;
