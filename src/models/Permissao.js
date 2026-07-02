const db = require('../config/database');

const Permissao = {
  listarTodas() {
    return db.prepare('SELECT * FROM permissoes ORDER BY id').all();
  },

  buscarPorId(id) {
    return db.prepare('SELECT * FROM permissoes WHERE id = ?').get(id);
  },

  buscarPorNome(nome) {
    return db.prepare('SELECT * FROM permissoes WHERE nome = ?').get(nome);
  },
};

module.exports = Permissao;
