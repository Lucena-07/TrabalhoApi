require('dotenv').config();
const bcrypt = require('bcryptjs');
const db = require('../config/database');
const Usuario = require('../models/Usuario');
const Permissao = require('../models/Permissao');

async function seed() {
  const nome = process.env.ADMIN_NOME || 'Administrador';
  const email = process.env.ADMIN_EMAIL || 'admin@empresa.com';
  const senha = process.env.ADMIN_SENHA || 'admin123';

  if (Usuario.emailExiste(email)) {
    console.log(`Usuário admin (${email}) já existe. Nada a fazer.`);
    return;
  }

  const permissaoAdmin = Permissao.buscarPorNome('Admin');
  const senhaHash = await bcrypt.hash(senha, 10);

  const admin = Usuario.criar({
    nome,
    email,
    senhaHash,
    permissaoId: permissaoAdmin.id,
  });

  console.log('Usuário Admin criado com sucesso:');
  console.log(`  id: ${admin.id}`);
  console.log(`  email: ${admin.email}`);
  console.log(`  senha: ${senha} (definida em .env)`);
}

seed()
  .catch((err) => {
    console.error('Erro ao rodar o seed:', err);
    process.exitCode = 1;
  })
  .finally(() => {
    db.close();
  });
