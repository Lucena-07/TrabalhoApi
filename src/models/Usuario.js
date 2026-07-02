const db = require('../config/database');

const Usuario = {
  // Retorna todos os usuários, já com o nome da permissão (JOIN)
  listarTodos() {
    return db
      .prepare(
        `SELECT u.id, u.nome, u.email, u.criado_em,
                p.id AS permissao_id, p.nome AS permissao
         FROM usuarios u
         JOIN permissoes p ON p.id = u.permissao_id
         ORDER BY u.id`
      )
      .all();
  },

  buscarPorId(id) {
    return db
      .prepare(
        `SELECT u.id, u.nome, u.email, u.criado_em,
                p.id AS permissao_id, p.nome AS permissao
         FROM usuarios u
         JOIN permissoes p ON p.id = u.permissao_id
         WHERE u.id = ?`
      )
      .get(id);
  },

  // Usada no login: precisa vir com a senha (hash) para comparação
  buscarPorEmailComSenha(email) {
    return db
      .prepare(
        `SELECT u.id, u.nome, u.email, u.senha,
                p.id AS permissao_id, p.nome AS permissao
         FROM usuarios u
         JOIN permissoes p ON p.id = u.permissao_id
         WHERE u.email = ?`
      )
      .get(email);
  },

  emailExiste(email) {
    return db
      .prepare('SELECT id FROM usuarios WHERE email = ?')
      .get(email);
  },

  criar({ nome, email, senhaHash, permissaoId }) {
    const info = db
      .prepare(
        `INSERT INTO usuarios (nome, email, senha, permissao_id)
         VALUES (?, ?, ?, ?)`
      )
      .run(nome, email, senhaHash, permissaoId);
    return this.buscarPorId(info.lastInsertRowid);
  },

  atualizar(id, campos) {
    const atual = this.buscarPorId(id);
    if (!atual) return null;

    const nome = campos.nome ?? atual.nome;
    const email = campos.email ?? atual.email;
    const permissaoId = campos.permissaoId ?? atual.permissao_id;
    const senhaHash = campos.senhaHash; // pode ser undefined (não altera)

    if (senhaHash) {
      db.prepare(
        `UPDATE usuarios SET nome = ?, email = ?, permissao_id = ?, senha = ?
         WHERE id = ?`
      ).run(nome, email, permissaoId, senhaHash, id);
    } else {
      db.prepare(
        `UPDATE usuarios SET nome = ?, email = ?, permissao_id = ?
         WHERE id = ?`
      ).run(nome, email, permissaoId, id);
    }

    return this.buscarPorId(id);
  },

  remover(id) {
    const info = db.prepare('DELETE FROM usuarios WHERE id = ?').run(id);
    return info.changes > 0;
  },
};

module.exports = Usuario;
