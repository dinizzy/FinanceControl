# FinanceControl

Aplicação acadêmica para registrar contas, acompanhar vencimentos, receber lembretes dentro do dashboard e manter o histórico do que já foi pago.

## Tecnologias

- Next.js 16 App Router, React e TypeScript
- Tailwind CSS e componentes no padrão Shadcn/UI
- MongoDB Atlas e Mongoose
- Auth.js (NextAuth v5), credenciais e sessão JWT
- bcryptjs para armazenar senhas com hash
- Zustand para estado de interface (modal e data selecionada no calendário)

## Executar localmente

Requisitos: Node.js e uma conta/projeto MongoDB Atlas com um cluster e um usuário de banco.

```bash
npm install
```

Crie `.env.local` a partir de `.env.example` e informe as variáveis:

```env
MONGODB_URI="mongodb+srv://USUARIO:SENHA@SEU_CLUSTER.mongodb.net/financecontrol?retryWrites=true&w=majority"
AUTH_SECRET="gere-um-segredo-privado"
```

`MONGODB_URI` é a connection string do Atlas com a senha do usuário de banco. Autorize o IP de desenvolvimento em **Network Access**. `AUTH_SECRET` deve ser um valor aleatório, privado e diferente entre ambientes. Não envie `.env.local` ao Git.

Inicie a interface:

```bash
npm run dev
```

Abra [http://localhost:3000](http://localhost:3000), crie uma conta de acesso e faça login para entrar no dashboard.

## Funcionalidades

- Cadastro, login e logout com sessão JWT.
- Senhas protegidas com bcryptjs.
- Cadastro de contas com nome, vencimento, valor, descrição e antecedência do lembrete.
- Listagem horizontal de contas pendentes e pagas.
- Edição, exclusão e mudança do estado de pagamento.
- Calendário mensal com consulta do histórico de contas por dia.
- Aviso dentro do dashboard para contas cujo vencimento entrou no prazo de antecedência escolhido.

Os avisos aparecem quando o usuário acessa o dashboard dentro do prazo configurado. Envio por e-mail, SMS ou notificação push não está incluído.

## Organização do código

- `src/app/`: páginas, layout aninhado do dashboard, estados `loading.tsx`/`error.tsx` e Route Handlers.
- `src/app/api/accounts/route.ts`: leitura e criação das contas autenticadas.
- `src/app/api/accounts/[id]/route.ts`: edição, pagamento e exclusão de uma conta do usuário autenticado.
- `src/components/dashboard/`: quadro de contas, modal e calendário interativos.
- `src/lib/mongodb.ts`: conexão MongoDB reutilizada por cache global (Singleton para hot reload/serverless).
- `src/models/`: modelos Mongoose de usuário e conta.
- `src/store/dashboard-store.ts`: estado de UI com Zustand; os dados persistentes continuam no MongoDB.
- `auth.ts`: configuração de autenticação, JWT e callbacks de sessão.

Todas as consultas de conta são filtradas pelo ID do usuário da sessão. Os Route Handlers também verificam a sessão no servidor; a proteção visual do dashboard não é a única barreira.

## Publicar na Vercel

1. Envie o projeto ao GitHub sem `.env.local`.
2. Importe o repositório no painel da Vercel.
3. Em **Settings → Environment Variables**, cadastre `MONGODB_URI` e `AUTH_SECRET` nos ambientes necessários.
4. No Atlas, autorize conexões do deploy em **Network Access**. A Vercel usa endereços de saída que podem variar; configure uma regra adequada ao seu plano e às suas necessidades de segurança.
5. Faça o deploy e teste cadastro, login e CRUD no endereço publicado.

Não coloque credenciais diretamente no código ou no README. Na integração Auth.js v5, `AUTH_SECRET` é a variável usada para assinar a sessão.

## Roteiro de demonstração

1. Criar uma conta de usuário e entrar.
2. Cadastrar uma conta com vencimento próximo e antecedência de lembrete.
3. Mostrar o aviso no dashboard e o marcador no calendário.
4. Abrir o cartão, editar os dados e marcar a conta como paga.
5. Confirmar que ela sai das pendentes, aparece em pagas e continua no histórico do calendário.
6. Mostrar a edição e a exclusão de uma conta.

## Comandos

```bash
npm run dev    # servidor de desenvolvimento
npm run build  # build de produção
npm start      # servidor de produção após o build
npm run lint   # ESLint
```
