<div style="display: flex; flex-wrap: wrap; justify-content: center;">
<img src='/public/print-home.png' alt='Página inicial' />
<img src='/public/print-home-2.png' alt='Página inicial alternativa' />
<img src='/public/print-category.png' alt='Página de categoria' />
<img src='/public/print-product.png' alt='Página de produto' />
<img src='/public/print-cart.png' alt='Carrinho de compras' />
<img src='/public/print-payment.png' alt='Página de pagamento' />
<img src='/public/print-payment-success.png' alt='Página de sucesso do pagamento' />
</div>

🛍️ BeWear - E-commerce Completo
Um e-commerce moderno e responsivo para venda de roupas, desenvolvido com as melhores tecnologias do mercado.

✨ Visão Geral
O BeWear é uma plataforma completa de e-commerce que oferece uma experiência de compra fluida e segura. Com sistema de autenticação robusto, carrinho de compras inteligente e integração com pagamentos via Stripe, é a solução ideal para lojas online modernas.

🌟 Funcionalidades
**Autenticação Completa:**
- Login e cadastro por credenciais
- Autenticação via Google OAuth
- Gerenciamento seguro de sessões

**Catálogo de Produtos:**
- Navegação por categorias
- Visualização detalhada de produtos
- Variações de produtos (cores, tamanhos)

**Carrinho de Compras:**
- Adição/remoção de produtos
- Controle de quantidades
- Persistência entre sessões
- Cálculo automático de totais

**Sistema de Pedidos:**
- Finalização de compras
- Gerenciamento de endereços de entrega
- Histórico de pedidos
- Acompanhamento de status

**Pagamentos Seguros:**
- Integração com Stripe
- Processamento seguro de cartões
- Webhooks para atualização automática de status
- Páginas de sucesso e cancelamento

**Design Responsivo:**
- Interface adaptável a todos os dispositivos
- Experiência otimizada para mobile
- Design moderno e intuitivo

🛠️ Tecnologias Utilizadas
**Frontend:**
- Next.js 15 (App Router): Framework React para aplicações web full-stack
- React 19: Biblioteca para construção de interfaces de usuário
- TypeScript: Superset do JavaScript com tipagem estática
- Tailwind CSS: Framework CSS utility-first para estilização
- Shadcn/ui: Componentes de UI modernos e acessíveis

**Backend:**
- Next.js API Routes: Endpoints serverless
- Better-auth: Solução de autenticação moderna e segura
- Drizzle ORM: ORM TypeScript-first para bancos de dados
- PostgreSQL: Sistema de gerenciamento de banco de dados

**Pagamentos:**
- Stripe: Plataforma de pagamentos online
- Webhooks: Processamento automático de eventos

**Validação e Formulários:**
- Zod: Biblioteca de validação de esquemas
- React Hook Form: Gerenciamento eficiente de formulários

**Outras Ferramentas:**
- React Query: Gerenciamento de estado servidor
- React Number Format: Formatação de números e máscaras
- Sonner: Sistema de notificações

🚀 Como Rodar Localmente
Siga os passos abaixo para configurar e rodar o projeto em sua máquina:

**1. Clone o repositório**
```bash
git clone git@github.com:code-front-braga/bewear-bootcamp-fullstack-club.git
cd bewear-bootcamp-fullstack-club
```

**2. Instale as dependências**
```bash
pnpm install
```

**3. Configurar Variáveis de Ambiente**
Crie um arquivo `.env.local` na raiz do projeto com as seguintes variáveis:

```env
# Database
DATABASE_URL="postgresql://username:password@localhost:5432/database_name"

# NextAuth.js
AUTH_SECRET="your-secret-key-here"

# Google OAuth
AUTH_GOOGLE_ID="your-google-client-id"
AUTH_GOOGLE_SECRET="your-google-client-secret"

# GitHub OAuth
AUTH_GITHUB_ID="your-github-client-id"
AUTH_GITHUB_SECRET="your-github-client-secret"

# Stripe Configuration
STRIPE_SECRET_KEY="sk_test_your-stripe-secret-key"
STRIPE_WEBHOOK_SECRET="whsec_your-webhook-secret"
NEXT_PUBLIC_STRIPE_PUBLISHABLE_KEY="pk_test_your-stripe-publishable-key"
NEXT_PUBLIC_APP_URL="http://localhost:3000"
```

**Configuração do OAuth:**
- **Google**: Configure no Google Cloud Console (APIs & Services > Credentials)
- **GitHub**: Configure no GitHub Developer Settings
- **Stripe**: Configure no Dashboard do Stripe

**4. Configurar o Banco de Dados**
Certifique-se de que seu banco PostgreSQL esteja rodando e execute:

```bash
pnpm drizzle-kit push
```

**5. Configurar Webhook do Stripe**
Para que os pagamentos funcionem corretamente:

1. Acesse o Dashboard do Stripe
2. Vá em Developers → Webhooks
3. Adicione endpoint: `http://localhost:3000/api/stripe/webhook`
4. Selecione o evento: `checkout.session.completed`
5. Copie o webhook secret para a variável `STRIPE_WEBHOOK_SECRET`

**6. Rodar a Aplicação**
```bash
pnpm dev
```

O aplicativo estará disponível em http://localhost:3000.

🔧 Scripts Disponíveis
```bash
pnpm dev          # Inicia o servidor de desenvolvimento
pnpm build        # Gera build de produção
pnpm start        # Inicia servidor de produção
pnpm lint         # Executa linting do código
pnpm db:push      # Aplica mudanças no schema do banco
pnpm db:studio    # Abre interface visual do banco
```

📁 Estrutura do Projeto
```
src/
├── actions/           # Server Actions
├── app/              # App Router (páginas e layouts)
├── components/       # Componentes reutilizáveis
├── db/              # Configuração e schema do banco
├── hooks/           # Custom hooks
├── lib/             # Utilitários e configurações
└── providers/       # Context providers
```

📄 Licença
Este projeto está licenciado sob a licença MIT License.

---

**Desenvolvido com ❤️ usando Next.js, TypeScript e as melhores práticas de desenvolvimento web.**
