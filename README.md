# TypeORM CRUD API

Este é um projeto de exemplo que demonstra como criar uma API REST usando Node.js, Express, TypeScript e TypeORM com MySQL.

## Estrutura do Projeto

```
typeORM/
├── src/
│   ├── entity/
│   │   └── Usuario.ts
│   ├── migration/
│   │   └── 1698519600000-CreateUsuarios.ts
│   ├── data-source.ts
│   └── index.ts
├── package.json
└── tsconfig.json
```

## Pré-requisitos

- Node.js instalado
- MySQL instalado e rodando
- Um editor de código (recomendado: VS Code)

## Configuração do Projeto

1. **Inicializar o projeto**

```bash
# Criar diretório do projeto
mkdir typeORM
cd typeORM

# Inicializar o projeto Node.js
npm init -y
```

2. **Instalar dependências**

```bash
# Instalar dependências principais
npm install typeorm reflect-metadata mysql2 express

# Instalar dependências de desenvolvimento
npm install --save-dev typescript @types/node @types/express ts-node
```

3. **Configurar TypeScript**

Criar arquivo `tsconfig.json`:

```json
{
  "compilerOptions": {
    "target": "ES2020",
    "module": "commonjs",
    "outDir": "./dist",
    "rootDir": "./src",
    "strict": true,
    "esModuleInterop": true,
    "experimentalDecorators": true,
    "emitDecoratorMetadata": true
  }
}
```

## Estrutura de Arquivos

1. **Configuração do Banco de Dados** (`src/data-source.ts`):

```typescript
import { Usuario } from "./entity/Usuario";
import { DataSource } from "typeorm";

export const AppDataSource = new DataSource({
  type: "mysql",
  host: "localhost",
  port: 3306,
  username: "root",
  password: "sua_senha",
  database: "typeORM",
  synchronize: false,
  logging: true,
  entities: [Usuario],
  subscribers: [],
  migrations: ["src/migration/*.ts"],
  migrationsTableName: "migrations",
});
```

2. **Modelo de Usuário** (`src/entity/Usuario.ts`):

```typescript
import { Entity, PrimaryGeneratedColumn, Column } from "typeorm";

@Entity()
export class Usuario {
  @PrimaryGeneratedColumn()
  id!: number;

  @Column()
  nome!: string;

  @Column()
  idade!: number;

  @Column()
  email!: string;

  @Column({ type: "date" })
  dataDeAniversario!: Date;
}
```

## Scripts do package.json

Adicione os seguintes scripts ao seu `package.json`:

```json
{
  "scripts": {
    "start": "ts-node src/index.ts",
    "typeorm": "typeorm-ts-node-commonjs",
    "migration:create": "npm run typeorm migration:create",
    "migration:generate": "npm run typeorm migration:generate -d ./src/data-source.ts",
    "migration:run": "npm run typeorm migration:run -d ./src/data-source.ts",
    "migration:revert": "npm run typeorm migration:revert -d ./src/data-source.ts"
  }
}
```

## Migrations

O projeto utiliza duas migrations principais:

1. **CreateUsuarios** - Cria a estrutura da tabela
2. **SeedUsuarios** - Insere dados iniciais para teste

### Arquivos de Migration

1. **Migration de Estrutura** (`src/migration/1698519600000-CreateUsuarios.ts`):

- Cria a tabela `usuario` com os campos:
  - id (auto-incremento)
  - nome (varchar)
  - idade (int)
  - email (varchar, único)
  - dataDeAniversario (date)

2. **Migration de Seed** (`src/migration/1698519700000-SeedUsuarios.ts`):

- Insere 5 usuários de teste:
  - João Silva (25 anos)
  - Maria Santos (30 anos)
  - Pedro Oliveira (28 anos)
  - Ana Costa (22 anos)
  - Lucas Souza (35 anos)

### Executando as Migrations

1. **Criar o banco de dados**

```sql
CREATE DATABASE typeORM;
```

2. **Executar todas as migrations**

```bash
npm run migration:run
```

3. **Reverter a última migration**

```bash
npm run migration:revert
```

### Dados de Teste

Após executar as migrations, o banco de dados terá 5 usuários pré-cadastrados para teste. Exemplo:

```json
{
  "nome": "João Silva",
  "idade": 25,
  "email": "joao@email.com",
  "dataDeAniversario": "1998-05-15"
}
```

## Endpoints da API

A API estará disponível em `http://localhost:3000` com os seguintes endpoints:

### Criar Usuário (POST /usuarios)

```bash
curl -X POST http://localhost:3000/usuarios \
-H "Content-Type: application/json" \
-d '{
  "nome": "João Silva",
  "idade": 25,
  "email": "joao@email.com",
  "dataDeAniversario": "1998-05-15"
}'
```

### Listar Usuários (GET /usuarios)

```bash
curl http://localhost:3000/usuarios
```

### Buscar Usuário por ID (GET /usuarios/:id)

```bash
curl http://localhost:3000/usuarios/1
```

### Atualizar Usuário (PUT /usuarios/:id)

```bash
curl -X PUT http://localhost:3000/usuarios/1 \
-H "Content-Type: application/json" \
-d '{
  "nome": "João Silva Atualizado",
  "idade": 26
}'
```

### Deletar Usuário (DELETE /usuarios/:id)

```bash
curl -X DELETE http://localhost:3000/usuarios/1
```

## Como Executar

1. **Configurar o banco de dados**

- Certifique-se de que o MySQL está rodando
- Crie o banco de dados: `CREATE DATABASE typeORM;`
- Ajuste as credenciais no arquivo `data-source.ts`

2. **Instalar dependências**

```bash
npm install
```

3. **Executar migrations**

```bash
npm run migration:run
```

4. **Iniciar o servidor**

```bash
npm start
```

## Comandos Úteis

- **Iniciar o servidor**: `npm start`
- **Criar nova migration**: `npm run migration:create src/migration/NomeDaMigration`
- **Gerar migration baseada nas entidades**: `npm run migration:generate src/migration/NomeDaMigration`
- **Executar migrations**: `npm run migration:run`
- **Reverter última migration**: `npm run migration:revert`

## Notas Importantes

1. Sempre use migrations para alterar a estrutura do banco de dados
2. O `synchronize` está desabilitado para evitar alterações automáticas no banco
3. Mantenha as migrations versionadas no controle de código
4. Nunca modifique uma migration que já foi executada em produção
5. Para fazer alterações no banco, sempre crie novas migrations

## Contribuindo

Sinta-se à vontade para enviar pull requests para melhorar este projeto.

## Licença

Este projeto está sob a licença ISC.
