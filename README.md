# Hearthstone CRUD API

API REST para cadastro e gerenciamento de cartas inspiradas em Hearthstone, construída com `Node.js`, `Express`, `Prisma`, `PostgreSQL` e validação com `Zod`.

## Tecnologias

- `Node.js`
- `TypeScript`
- `Express`
- `Prisma`
- `PostgreSQL`
- `Zod`

## Funcionalidades

- Criar carta
- Listar todas as cartas
- Buscar carta por `id`
- Atualizar carta por `id`
- Remover carta por `id`
- Validar `body` e `params` com `Zod`

## Estrutura do projeto

```text
src/
  config/
  controller/
  midlleware/
  routes/
  schemas/
  services/
```

## Requisitos

- `Node.js` 18+
- Um banco PostgreSQL
- `npm`

## Configuração

1. Instale as dependências:

```bash
npm install
```

2. Crie um arquivo `.env` na raiz do projeto:

```env
DATABASE_URL="postgresql://USER:PASSWORD@HOST:PORT/DATABASE?sslmode=require"
```

3. Aplique as migrations do Prisma:

```bash
npx prisma migrate dev
```

4. Inicie o servidor:

```bash
npm run dev
```

A aplicação ficará disponível em `http://localhost:3000`.

## Modelo da carta

```ts
{
  id: number;
  nome: string;
  descricao: string;
  ataque: number;
  defesa: number;
  tipo: "MAGIA" | "CRIATURA";
  classe: "MAGO" | "PALADINO" | "CACADOR" | "DRUIDA" | "QUALQUER";
}
```

## Rotas

### Criar carta

`POST /create`

Body:

```json
{
  "nome": "Bola de Fogo",
  "descricao": "Causa 6 de dano.",
  "ataque": 0,
  "defesa": 0,
  "tipo": "MAGIA",
  "classe": "MAGO"
}
```

### Listar cartas

`GET /cards`

### Buscar carta por id

`GET /cards/:id`

Exemplo:

```bash
GET /cards/1
```

### Atualizar carta

`PUT /cards/:id`

Body:

```json
{
  "nome": "Bola de Fogo Suprema",
  "descricao": "Causa 8 de dano."
}
```

### Deletar carta

`DELETE /cards/:id`

## Validação

As rotas usam `Zod` para validar:

- campos obrigatórios na criação
- `id` numérico e maior que zero
- atualização parcial com pelo menos um campo no `body`
- valores permitidos para `tipo` e `classe`

Quando a validação falha, a API retorna `400 Bad Request`.

## Scripts

```bash
npm run dev
```

## Observações

- O projeto usa `PrismaPg` com conexão PostgreSQL.
- O cliente Prisma é gerado em `src/generated/prisma`.
- Existe uma migration inicial em `prisma/migrations`.
