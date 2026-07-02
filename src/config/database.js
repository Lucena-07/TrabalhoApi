const path = require('path');
const fs = require('fs');
const Database = require('better-sqlite3');

const dbDir = path.join(__dirname, '..', '..', 'database');
if (!fs.existsSync(dbDir)) {
  fs.mkdirSync(dbDir, { recursive: true });
}

const dbPath = path.join(dbDir, 'app.db');
const db = new Database(dbPath);

db.pragma('journal_mode = WAL');
db.pragma('foreign_keys = ON');

// Cria as tabelas caso ainda não existam
db.exec(`
  CREATE TABLE IF NOT EXISTS permissoes (
    id INTEGER PRIMARY KEY AUTOINCREMENT,
    nome TEXT NOT NULL UNIQUE
  );

  CREATE TABLE IF NOT EXISTS usuarios (
    id INTEGER PRIMARY KEY AUTOINCREMENT,
    nome TEXT NOT NULL,
    email TEXT NOT NULL UNIQUE,
    senha TEXT NOT NULL,
    permissao_id INTEGER NOT NULL,
    criado_em TEXT NOT NULL DEFAULT (datetime('now')),
    FOREIGN KEY (permissao_id) REFERENCES permissoes(id)
  );
`);

// Garante que as 4 permissões do enunciado sempre existam
const permissoesPadrao = ['Admin', 'Escrever', 'Ler', 'Editar'];
const inserirPermissao = db.prepare(
  'INSERT OR IGNORE INTO permissoes (nome) VALUES (?)'
);
const inserirTodasPermissoes = db.transaction((lista) => {
  lista.forEach((nome) => inserirPermissao.run(nome));
});
inserirTodasPermissoes(permissoesPadrao);

module.exports = db;
