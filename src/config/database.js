import Database from 'better-sqlite3';

const db = new Database('nutrivida.sqlite');

db.pragma('foreign_keys = ON');

// Tabla para contar las visitas a la página.
// "IF NOT EXISTS" hace que se cree solo la primera vez y NO borra nada.
db.exec(`
    CREATE TABLE IF NOT EXISTS visitas (
        id INTEGER PRIMARY KEY AUTOINCREMENT,
        pagina TEXT NOT NULL,
        fecha DATETIME NOT NULL DEFAULT (datetime('now', 'localtime'))
    );
`);

export default db;
