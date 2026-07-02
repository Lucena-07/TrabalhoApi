/**
 * Middleware de autorização.
 * Recebe uma lista de permissões que podem acessar a rota.
 * O usuário Admin sempre tem acesso a tudo.
 *
 * Uso: permitir('Ler', 'Editar')
 */
function permitir(...permissoesPermitidas) {
  return (req, res, next) => {
    const usuario = req.usuarioLogado;

    if (!usuario) {
      return res.status(401).json({ erro: 'Usuário não autenticado.' });
    }

    if (usuario.permissao === 'Admin') {
      return next();
    }

    if (permissoesPermitidas.includes(usuario.permissao)) {
      return next();
    }

    return res
      .status(403)
      .json({ erro: 'Você não tem permissão para executar esta ação.' });
  };
}

module.exports = permitir;
