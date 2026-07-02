# API de Gerenciamento de Usuários

API REST feita em **Node.js + Express**, para gerenciamento de usuários com
permissões, seguindo o enunciado do quadro:

- Banco de dados com as tabelas **Usuário** e **Permissão** (`Admin`, `Escrever`, `Ler`, `Editar`).
- Um usuário **Admin** já criado automaticamente.
- CRUD completo (criar, listar, listar por id, editar).
- **Extra:** autenticação via **JWT**.
- Sem uso de Prisma — o acesso ao banco é feito com `better-sqlite3` (SQLite puro).

## Estrutura do projeto

```
api-usuarios/
├── src/
│   ├── config/database.js       # conexão e criação das tabelas
│   ├── models/                  # Usuario.js e Permissao.js (queries SQL)
│   ├── middlewares/
│   │   ├── auth.js              # valida o token JWT
│   │   └── permissao.js         # valida se o usuário tem a permissão exigida
│   ├── controllers/             # regra de negócio (auth e usuários)
│   ├── routes/                  # definição das rotas
│   ├── utils/seed.js            # cria o usuário Admin inicial
│   └── server.js                # ponto de entrada da API
├── database/                    # arquivo app.db (SQLite) é criado aqui
├── .env.example
└── package.json
```

## Como rodar

1. Instale as dependências:
   ```bash
   npm install
   ```

2. Copie o arquivo de variáveis de ambiente:
   ```bash
   cp .env.example .env
   ```
   Ajuste `JWT_SECRET` e os dados do admin (`ADMIN_EMAIL`, `ADMIN_SENHA`) se quiser.

3. Crie o usuário Admin inicial (roda uma vez):
   ```bash
   npm run seed
   ```

4. Suba a API:
   ```bash
   npm start
   ```
   A API sobe em `http://localhost:3000`.

## Autenticação

### Login
```
POST /auth/login
Content-Type: application/json

{
  "email": "admin@empresa.com",
  "senha": "admin123"
}
```
Retorna um `token` JWT. Envie esse token em todas as rotas de `/usuarios` no header:
```
Authorization: Bearer <token>
```

## Regras de permissão

| Permissão  | Pode fazer                                   |
|------------|-----------------------------------------------|
| `Admin`    | Tudo (criar, listar, editar, remover)        |
| `Escrever` | Criar usuário (`POST`)                       |
| `Ler`      | Listar usuários (`GET`)                      |
| `Editar`   | Editar usuário (`PUT`)                       |

Apenas `Admin` pode remover usuários (`DELETE`).

## Rotas de usuários

| Método | Rota            | Permissão necessária | Descrição                  |
|--------|-----------------|-----------------------|-----------------------------|
| GET    | `/usuarios`     | Admin ou Ler          | Lista todos os usuários     |
| GET    | `/usuarios/:id` | Admin ou Ler          | Busca um usuário pelo id    |
| POST   | `/usuarios`     | Admin ou Escrever     | Cria um novo usuário        |
| PUT    | `/usuarios/:id` | Admin ou Editar       | Edita um usuário existente  |
| DELETE | `/usuarios/:id` | Admin                 | Remove um usuário           |

### Exemplo: criar usuário
```
POST /usuarios
Authorization: Bearer <token>
Content-Type: application/json

{
  "nome": "Maria Souza",
  "email": "maria@empresa.com",
  "senha": "123456",
  "permissao": "Ler"
}
```

### Exemplo: editar usuário
```
PUT /usuarios/2
Authorization: Bearer <token>
Content-Type: application/json

{
  "nome": "Maria Souza Lima",
  "permissao": "Editar"
}
```

## Naming conventions usadas

- Rotas: substantivos no plural, em minúsculo (`/usuarios`).
- Colunas do banco: `snake_case` (`permissao_id`, `criado_em`).
- Variáveis e funções JS: `camelCase`.
- Arquivos de model/controller: `PascalCase` para models (`Usuario.js`), `camelCase` para controllers (`usuarioController.js`).

## Entrega

Suba este projeto em um repositório no GitHub e envie o link, conforme pedido
no quadro ("Entregas pelo repo no GitHub").
