# FinanceControl

O FinanceControl é um projeto acadêmico de controle financeiro pessoal. A primeira etapa foi dedicada à estrutura da aplicação, ao cadastro de usuários e à autenticação.

## Tecnologias

- Next.js com App Router e TypeScript
- Tailwind CSS e componentes Shadcn/UI
- MongoDB Atlas com Mongoose
- Auth.js v5 com login por email e senha
- bcryptjs para armazenar senhas com hash

## Como rodar

Você vai precisar do Node.js, do npm e de uma conexão com o MongoDB Atlas.

1. Instale as dependências:

   ```bash
   npm install
   ```

2. Copie o arquivo de exemplo para criar suas variáveis locais:

   ```bash
   cp .env.example .env.local
   ```

3. Abra `.env.local` e preencha `MONGODB_URI` com a conexão do seu banco Atlas e `AUTH_SECRET` com um segredo seu. Não envie esse arquivo ao GitHub.

4. Inicie o projeto:

   ```bash
   npm run dev
   ```

5. Acesse [http://localhost:3000](http://localhost:3000).

## O que já funciona

- Página inicial com acesso ao login e ao cadastro.
- Cadastro com validação dos campos, confirmação de senha e proteção contra email duplicado.
- Senha armazenada como hash com bcryptjs.
- Login e logout com sessão JWT.
- Página `/dashboard` protegida: sem uma sessão válida, o usuário é enviado para `/login`.

## Onde encontrar as partes principais

- `src/app/`: páginas e rotas da aplicação.
- `src/app/api/register/route.ts`: endpoint de cadastro.
- `src/app/api/auth/[...nextauth]/route.ts`: endpoints do Auth.js.
- `auth.ts`: configuração do login e da sessão.
- `src/lib/mongodb.ts`: conexão com o MongoDB.
- `src/models/user.ts`: model do usuário.
- `src/components/`: formulários e componentes de interface.

O gerenciamento de receitas e despesas, o dashboard financeiro, os gráficos e os filtros ainda serão feitos na próxima etapa do projeto.

## Comandos disponíveis

```bash
npm run dev    # inicia o servidor local
npm run build  # gera a versão de produção
npm start      # inicia a versão de produção após o build
npm run lint   # verifica o código com ESLint
```
