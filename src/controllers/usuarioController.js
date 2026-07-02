const bcrypt = require('bcryptjs');
const Usuario = require('../models/Usuario');
const Permissao = require('../models/Permissao');

const PERMISSOES_VALIDAS = ['Admin', 'Escrever', 'Ler', 'Editar'];

function validarPermissao(nome) {
  return PERMISSOES_VALIDAS.includes(nome);
}

// GET /usuarios  -> lista todos
function listar(req, res) {
  const usuarios = Usuario.listarTodos();
  return res.json(usuarios);
}

// GET /usuarios/:id -> busca por id
function buscarPorId(req, res) {
  const { id } = req.params;
  const usuario = Usuario.buscarPorId(id);

  if (!usuario) {
    return res.status(404).json({ erro: 'Usuário não encontrado.' });
  }

  return res.json(usuario);
}

// POST /usuarios -> cria um novo usuário
async function criar(req, res) {
  const { nome, email, senha, permissao } = req.body;

  if (!nome || !email || !senha || !permissao) {
    return res.status(400).json({
      erro: 'Campos obrigatórios: nome, email, senha, permissao.',
    });
  }

  if (!validarPermissao(permissao)) {
    return res.status(400).json({
      erro: `Permissão inválida. Use uma de: ${PERMISSOES_VALIDAS.join(', ')}.`,
    });
  }

  if (Usuario.emailExiste(email)) {
    return res.status(409).json({ erro: 'Já existe um usuário com este email.' });
  }

  const permissaoRegistro = Permissao.buscarPorNome(permissao);
  const senhaHash = await bcrypt.hash(senha, 10);

  const novoUsuario = Usuario.criar({
    nome,
    email,
    senhaHash,
    permissaoId: permissaoRegistro.id,
  });

  return res.status(201).json(novoUsuario);
}

// PUT /usuarios/:id -> edita um usuário existente
async function atualizar(req, res) {
  const { id } = req.params;
  const { nome, email, senha, permissao } = req.body;

  const usuarioExistente = Usuario.buscarPorId(id);
  if (!usuarioExistente) {
    return res.status(404).json({ erro: 'Usuário não encontrado.' });
  }

  let permissaoId;
  if (permissao) {
    if (!validarPermissao(permissao)) {
      return res.status(400).json({
        erro: `Permissão inválida. Use uma de: ${PERMISSOES_VALIDAS.join(', ')}.`,
      });
    }
    permissaoId = Permissao.buscarPorNome(permissao).id;
  }

  let senhaHash;
  if (senha) {
    senhaHash = await bcrypt.hash(senha, 10);
  }

  const usuarioAtualizado = Usuario.atualizar(id, {
    nome,
    email,
    permissaoId,
    senhaHash,
  });

  return res.json(usuarioAtualizado);
}

// DELETE /usuarios/:id -> remove um usuário
function remover(req, res) {
  const { id } = req.params;
  const usuarioExistente = Usuario.buscarPorId(id);

  if (!usuarioExistente) {
    return res.status(404).json({ erro: 'Usuário não encontrado.' });
  }

  Usuario.remover(id);
  return res.status(204).send();
}

module.exports = { listar, buscarPorId, criar, atualizar, remover };
